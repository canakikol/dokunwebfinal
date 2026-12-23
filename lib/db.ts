import "server-only";
import { Pool, type PoolClient } from "pg";
import {
  FOLD_FROM,
  FOLD_TO,
  foldText,
  phoneQuery,
  STATUSES,
  type Application,
  type ApplicationInput,
  type Status,
} from "@/lib/applications";

const SCHEMA = `
  CREATE TABLE IF NOT EXISTS site_applications (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name text NOT NULL,
    phone text NOT NULL,
    category text NOT NULL,
    address text NOT NULL,
    note text NOT NULL DEFAULT '',
    status text NOT NULL DEFAULT 'Yeni',
    internal_note text NOT NULL DEFAULT '',
    created_at timestamptz NOT NULL DEFAULT now()
  );
  CREATE INDEX IF NOT EXISTS site_applications_created_at_idx ON site_applications (created_at DESC);
  CREATE TABLE IF NOT EXISTS site_rate_events (
    key text NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now()
  );
  CREATE INDEX IF NOT EXISTS site_rate_events_key_idx ON site_rate_events (key, created_at);
  -- Supabase'de tabloların herkese açık API'den okunmasını engeller. Tablo sahibi etkilenmez.
  ALTER TABLE site_applications ENABLE ROW LEVEL SECURITY;
  ALTER TABLE site_rate_events ENABLE ROW LEVEL SECURITY;
  CREATE TABLE IF NOT EXISTS business_applications (
    id TEXT PRIMARY KEY,
    business_name TEXT NOT NULL,
    contact_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    city TEXT,
    sector TEXT,
    maps_input TEXT,
    status TEXT DEFAULT 'PENDING',
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
  );
  CREATE INDEX IF NOT EXISTS idx_biz_apps_created ON business_applications (created_at DESC);
`;

const SECTOR_MAP: Record<string, string> = {
  Restoran: "RESTAURANT",
  Kafe: "CAFE",
  "Berber / Kuaför": "BARBER",
  Otel: "HOTEL",
  "Bar / Lounge": "RESTAURANT",
  "Güzellik Merkezi": "BEAUTY",
  "Pastane / Fırın": "CAFE",
  Diğer: "CAFE",
};

const globalForDb = globalThis as unknown as { sitePool?: Pool; siteReady?: Promise<void> };

function pool() {
  if (!globalForDb.sitePool) {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL tanımlı değil.");
    const connectionString = process.env.DATABASE_URL;
    const isSupabase = connectionString.includes("supabase.co") || connectionString.includes("supabase.com");
    const created = new Pool({
      connectionString,
      ssl: isSupabase ? { rejectUnauthorized: false } : undefined,
      max: 3,
      connectionTimeoutMillis: 10_000,
      idleTimeoutMillis: 10_000,
    });
    created.on("error", (error) => console.error("[db] boşta bağlantı hatası", error.message));
    globalForDb.sitePool = created;
  }
  return globalForDb.sitePool;
}

async function transaction(work: (client: PoolClient) => Promise<void>) {
  const client = await pool().connect();
  try {
    await client.query("BEGIN");
    await work(client);
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK").catch(() => {});
    throw error;
  } finally {
    client.release();
  }
}

/** Tablolar yoksa ilk kullanımda oluşturulur; ayrıca bir kurulum komutu gerekmez. */
function ready() {
  globalForDb.siteReady ??= (async () => {
    const { rows } = await pool().query(
      "SELECT to_regclass('site_applications') IS NOT NULL AND to_regclass('site_rate_events') IS NOT NULL AND to_regclass('business_applications') IS NOT NULL AS ok",
    );
    if (rows[0].ok) return;
    await transaction(async (client) => {
      await client.query("SELECT pg_advisory_xact_lock(905301374)");
      await client.query(SCHEMA);
    });
  })().catch((error) => {
    globalForDb.siteReady = undefined;
    throw error;
  });
  return globalForDb.siteReady;
}

async function query(text: string, values: unknown[] = []) {
  await ready();
  return pool().query(text, values);
}

export async function createApplication(input: ApplicationInput) {
  await ready();
  const appId = "app_" + Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
  const phone = `0${input.phone.slice(-10)}`;
  const sector = SECTOR_MAP[input.category] ?? "CAFE";
  const notes = [
    "Kaynak: dokuntr.net",
    `Kategori: ${input.category}`,
    input.note ? `Not: ${input.note}` : "",
  ]
    .filter(Boolean)
    .join(" | ");

  await transaction(async (client) => {
    await client.query(
      "INSERT INTO site_applications (full_name, phone, category, address, note) VALUES ($1, $2, $3, $4, $5)",
      [input.fullName, input.phone, input.category, input.address, input.note],
    );
    await client.query(
      `INSERT INTO business_applications (id, business_name, contact_name, phone, city, sector, maps_input, status, notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7, 'PENDING', $8)`,
      [appId, input.fullName, input.fullName, phone, input.address, sector, "", notes],
    );
  });
}

export const PAGE_SIZE = 25;
export type Filters = { search: string; category: string; status: string; page: number };

function where({ search, category, status }: Omit<Filters, "page">) {
  const clauses: string[] = [];
  const values: string[] = [];
  const add = (value: string) => `$${values.push(value)}`;

  if (search) {
    const like = add(`%${foldText(search).replace(/[\\%_]/g, "\\$&")}%`);
    const fold = (column: string) => `lower(translate(${column}, '${FOLD_FROM}', '${FOLD_TO}'))`;
    const parts = [`${fold("full_name")} LIKE ${like}`, `${fold("address")} LIKE ${like}`];
    const phone = phoneQuery(search);
    if (phone) parts.push(`phone LIKE ${add(`%${phone}%`)}`);
    clauses.push(`(${parts.join(" OR ")})`);
  }
  if (category) clauses.push(`category = ${add(category)}`);
  if (status) clauses.push(`status = ${add(status)}`);
  return { sql: clauses.length ? `WHERE ${clauses.join(" AND ")}` : "", values };
}

export async function listApplications(filters: Filters) {
  const list = where(filters);
  // Durum sayaçları, seçili durumdan bağımsız olarak diğer filtrelere uyar.
  const counts = where({ ...filters, status: "" });
  const limit = `LIMIT ${PAGE_SIZE} OFFSET ${(filters.page - 1) * PAGE_SIZE}`;

  const [rows, countRows] = await Promise.all([
    query(
      `SELECT id, full_name AS "fullName", phone, category, address, note, status, internal_note AS "internalNote", created_at AS "createdAt"
       FROM site_applications ${list.sql} ORDER BY created_at DESC, id ${limit}`,
      list.values,
    ),
    query(`SELECT status, count(*)::int AS count FROM site_applications ${counts.sql} GROUP BY status`, counts.values),
  ]);

  const byStatus = Object.fromEntries(STATUSES.map((status) => [status, 0])) as Record<Status, number>;
  for (const row of countRows.rows) byStatus[row.status as Status] = row.count;
  const all = Object.values(byStatus).reduce((sum, count) => sum + count, 0);
  return { items: rows.rows as Application[], byStatus, all, total: filters.status ? (byStatus[filters.status as Status] ?? 0) : all };
}

export async function setStatus(id: string, status: Status) {
  await query("UPDATE site_applications SET status = $2 WHERE id = $1", [id, status]);
}

export async function setInternalNote(id: string, note: string) {
  await query("UPDATE site_applications SET internal_note = $2 WHERE id = $1", [id, note]);
}

export async function deleteApplication(id: string) {
  await query("DELETE FROM site_applications WHERE id = $1", [id]);
}

export async function isRateLimited(key: string, max: number, minutes: number) {
  const { rows } = await query(
    "SELECT count(*)::int AS count FROM site_rate_events WHERE key = $1 AND created_at > now() - make_interval(mins => $2)",
    [key, minutes],
  );
  return rows[0].count >= max;
}

export async function recordRateEvent(key: string) {
  await query("DELETE FROM site_rate_events WHERE created_at < now() - interval '1 day'");
  await query("INSERT INTO site_rate_events (key) VALUES ($1)", [key]);
}
