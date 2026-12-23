import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/img/logo.png";
import { logout } from "@/app/admin/actions";
import { ApplicationCard } from "@/components/admin/ApplicationCard";
import { CATEGORIES, STATUSES } from "@/lib/applications";
import { listApplications, PAGE_SIZE, type Filters } from "@/lib/db";
import { requireAdmin } from "@/lib/session";

const dateFormat = new Intl.DateTimeFormat("tr-TR", { dateStyle: "medium", timeStyle: "short", timeZone: "Europe/Istanbul" });

function href(filters: Filters, change: Partial<Filters>) {
  const next = { ...filters, page: 1, ...change };
  const params = new URLSearchParams();
  if (next.search) params.set("ara", next.search);
  if (next.category) params.set("kategori", next.category);
  if (next.status) params.set("durum", next.status);
  if (next.page > 1) params.set("sayfa", String(next.page));
  const query = params.toString();
  return query ? `/admin?${query}` : "/admin";
}

export default async function AdminPage({ searchParams }: PageProps<"/admin">) {
  await requireAdmin();
  const params = await searchParams;
  const read = (key: string) => (typeof params[key] === "string" ? params[key].trim() : "");
  const oneOf = (list: readonly string[], value: string) => (list.includes(value) ? value : "");
  const filters: Filters = {
    search: read("ara").slice(0, 100),
    category: oneOf(CATEGORIES, read("kategori")),
    status: oneOf(STATUSES, read("durum")),
    page: Math.min(Math.max(1, Math.trunc(Number(read("sayfa"))) || 1), 10_000),
  };
  const { items, byStatus, all, total } = await listApplications(filters);
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const filtered = filters.search || filters.category || filters.status;

  return (
    <>
      <div className="ad-bar">
        <div className="w">
          <Link href="/">
            <Image src={logo} alt="DOKUN sitesi" loading="eager" sizes="96px" />
          </Link>
          <form action={logout}>
            <button className="ad-text">Çıkış Yap</button>
          </form>
        </div>
      </div>
      <main className="w ad-main">
        <h1>Ön başvurular</h1>
        <form className="ad-filter" action="/admin" key={href(filters, {})}>
          <input
            type="search"
            name="ara"
            defaultValue={filters.search}
            placeholder="İsim, telefon ya da adres ara"
            aria-label="Başvurularda ara"
          />
          <select name="kategori" defaultValue={filters.category} aria-label="Kategori">
            <option value="">Tüm kategoriler</option>
            {CATEGORIES.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
          {filters.status && <input type="hidden" name="durum" value={filters.status} />}
          <button className="b p">Ara</button>
        </form>
        <nav className="ad-tabs" aria-label="Duruma göre filtrele">
          <Link href={href(filters, { status: "" })} aria-current={!filters.status ? "page" : undefined}>
            Tümü <span>{all}</span>
          </Link>
          {STATUSES.map((status) => (
            <Link key={status} href={href(filters, { status })} aria-current={filters.status === status ? "page" : undefined}>
              {status} <span>{byStatus[status]}</span>
            </Link>
          ))}
        </nav>
        {items.length === 0 ? (
          <div className="ad-empty">
            <p>{filtered ? "Bu filtreye uyan başvuru yok." : "Henüz başvuru yok. Sitedeki form doldurulduğunda burada görünür."}</p>
            {filtered && (
              <Link className="b s" href="/admin">
                Filtreleri Temizle
              </Link>
            )}
          </div>
        ) : (
          <div className="ad-list">
            {items.map((item) => (
              <ApplicationCard key={item.id} item={item} date={dateFormat.format(item.createdAt)} />
            ))}
          </div>
        )}
        {pages > 1 && (
          <nav className="ad-pages" aria-label="Sayfalar">
            {filters.page > 1 && (
              <Link className="b s" href={href(filters, { page: filters.page - 1 })}>
                Önceki
              </Link>
            )}
            <span>
              {filters.page} / {pages}
            </span>
            {filters.page < pages && (
              <Link className="b s" href={href(filters, { page: filters.page + 1 })}>
                Sonraki
              </Link>
            )}
          </nav>
        )}
      </main>
    </>
  );
}
