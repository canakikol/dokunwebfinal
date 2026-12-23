import { z } from "zod";

export const CATEGORIES = [
  "Restoran",
  "Kafe",
  "Berber / Kuaför",
  "Otel",
  "Bar / Lounge",
  "Güzellik Merkezi",
  "Pastane / Fırın",
  "Diğer",
] as const;
export const STATUSES = ["Yeni", "İletişime Geçildi", "Demo Yapıldı", "Onaylandı", "İptal"] as const;

export type Category = (typeof CATEGORIES)[number];
export type Status = (typeof STATUSES)[number];

export type Application = {
  id: string;
  fullName: string;
  phone: string;
  category: string;
  address: string;
  note: string;
  status: Status;
  internalNote: string;
  createdAt: Date;
};

/** Türkiye cep numarasını 905XXXXXXXXX biçimine çevirir; geçersizse null döner. */
export function normalizeGsm(input: string): string | null {
  if (!/^[\d\s()+.-]+$/.test(input)) return null;
  const match = input.replace(/\D/g, "").match(/^(?:0090|90|0)?(5\d{9})$/);
  return match ? `90${match[1]}` : null;
}

/** 905301374716 -> 0530 137 47 16 */
export function formatGsm(phone: string) {
  const [, a, b, c, d] = phone.match(/^90(\d{3})(\d{3})(\d{2})(\d{2})$/) ?? [];
  return a ? `0${a} ${b} ${c} ${d}` : phone;
}

/** Aramada büyük/küçük harf ve Türkçe karakter farkını yok sayar. SQL karşılığı lib/db.ts içindedir. */
export const FOLD_FROM = "İIıŞşĞğÜüÖöÇç";
export const FOLD_TO = "iiissgguuoocc";
export function foldText(text: string) {
  return Array.from(text, (char) => {
    const index = FOLD_FROM.indexOf(char);
    return index === -1 ? char : FOLD_TO[index];
  })
    .join("")
    .toLowerCase();
}

/** Telefon aramasında baştaki 0 / 90 / +90 önekini atar. */
export function phoneQuery(text: string) {
  if (!/^[\d\s()+.-]+$/.test(text)) return null;
  const digits = text.replace(/\D/g, "").replace(/^(?:0090|90|0)(?=5)/, "");
  return digits.length >= 3 ? digits : null;
}

const oneLine = (value: string) => value.replace(/\s+/g, " ").trim();

export const applicationSchema = z.object({
  fullName: z
    .string()
    .transform(oneLine)
    .pipe(z.string().min(3, "Adınızı ve soyadınızı yazın.").max(120, "İsim en fazla 120 karakter olabilir.")),
  phone: z.string().transform((value, ctx) => {
    const phone = normalizeGsm(value.trim());
    if (phone) return phone;
    ctx.addIssue({ code: "custom", message: "Geçerli bir cep numarası yazın, örneğin 05XX XXX XX XX." });
    return z.NEVER;
  }),
  category: z.enum(CATEGORIES, { error: "Kategorinizi seçin." }),
  address: z
    .string()
    .transform(oneLine)
    .pipe(z.string().min(6, "Şehir, ilçe ve açık adresi yazın.").max(400, "Adres en fazla 400 karakter olabilir.")),
  note: z.string().trim().max(2000, "Not en fazla 2000 karakter olabilir."),
});

export type ApplicationInput = z.infer<typeof applicationSchema>;
export type FormValues = Record<keyof ApplicationInput, string>;
export type FormErrors = Partial<Record<keyof ApplicationInput, string>>;

export function readForm(formData: FormData): FormValues {
  const read = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value : "";
  };
  return { fullName: read("fullName"), phone: read("phone"), category: read("category"), address: read("address"), note: read("note") };
}

export function parseApplication(values: FormValues): { data: ApplicationInput } | { errors: FormErrors } {
  const result = applicationSchema.safeParse(values);
  if (result.success) return { data: result.data };
  const errors: FormErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as keyof ApplicationInput;
    errors[key] ??= issue.message;
  }
  return { errors };
}
