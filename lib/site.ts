export const SITE_URL = process.env.SITE_URL || "https://www.dokuntr.net";

export const CONTACT = {
  phoneE164: "+905301374716",
  phoneDisplay: "+90 530 137 47 16",
  instagram: "@dokun_tr",
} as const;

export const LINKS = {
  panel: "https://www.dokunapp.com",
  demo: "https://www.dokunapp.com/demo",
  privacy: "https://www.dokunapp.com/privacy",
  instagram: "https://instagram.com/dokun_tr",
  appStore: "https://apps.apple.com/tr/app/dokun-app/id6833807710?l=tr",
  googlePlay: "https://play.google.com/store/apps/details?id=app.dokun.mobile",
} as const;

export function whatsappLink(message?: string, phone: string = CONTACT.phoneE164) {
  const base = `https://wa.me/${phone.replace(/\D/g, "")}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
