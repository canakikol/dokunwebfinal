import "server-only";
import nodemailer from "nodemailer";
import { formatGsm, type ApplicationInput } from "@/lib/applications";
import { SITE_URL } from "@/lib/site";

/**
 * Yeni başvuruyu e-postayla bildirir. Bilgiler tanımlı değilse hiçbir şey yapmaz,
 * gönderim başarısız olursa yalnızca sunucu kaydına yazar. Asla hata fırlatmaz.
 */
export async function notifyNewApplication(input: ApplicationInput) {
  const { MAIL_TO, MAIL_FROM, RESEND_API_KEY, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD } = process.env;
  if (!MAIL_TO || !MAIL_FROM || (!RESEND_API_KEY && !SMTP_HOST)) return;

  const to = MAIL_TO.split(",")
    .map((address) => address.trim())
    .filter(Boolean);
  const subject = `Yeni ön başvuru: ${input.fullName} (${input.category})`;
  const text = [
    `İsim Soyisim: ${input.fullName}`,
    `GSM: ${formatGsm(input.phone)}`,
    `Kategori: ${input.category}`,
    `Adres: ${input.address}`,
    `Not: ${input.note || "-"}`,
    "",
    `WhatsApp: https://wa.me/${input.phone}`,
    `Yönetim paneli: ${SITE_URL}/admin`,
  ].join("\n");

  try {
    if (RESEND_API_KEY) {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: MAIL_FROM, to, subject, text }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!response.ok) throw new Error(`Resend ${response.status}`);
      return;
    }
    const port = Number(SMTP_PORT) || 587;
    await nodemailer
      .createTransport({
        host: SMTP_HOST,
        port,
        secure: port === 465,
        auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASSWORD } : undefined,
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 10_000,
      })
      .sendMail({ from: MAIL_FROM, to, subject, text });
  } catch (error) {
    console.error("[mail] bildirim gönderilemedi:", error instanceof Error ? error.message : error);
  }
}
