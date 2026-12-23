import type { Metadata, Viewport } from "next";
import { Dancing_Script, Inter } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "latin-ext"], axes: ["opsz"], variable: "--font-inter", display: "swap" });
const script = Dancing_Script({ weight: "700", subsets: ["latin", "latin-ext"], variable: "--font-script", display: "swap" });

const title = "DOKUN | İşletmenizi tek panelden yönetin";
const description =
  "Restoran, kafe, berber ve oteller için dijital menü, adisyon, randevu, rezervasyon, sadakat kartı ve işletmenize özel NFC pleksi. Canlı demoyu inceleyin, ön başvuru yapın.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | DOKUN" },
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "DOKUN", locale: "tr_TR", type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // Açılış animasyonu betiği <html> sınıfını React'ten önce değiştirir.
    <html lang="tr" className={`${inter.variable} ${script.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
