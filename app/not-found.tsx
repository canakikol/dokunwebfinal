import Link from "next/link";

export const metadata = { title: "Sayfa bulunamadı" };

export default function NotFound() {
  return (
    <main className="w" style={{ padding: "18vh 0", textAlign: "center" }}>
      <h1>Bu sayfa yok.</h1>
      <p className="sub" style={{ margin: "18px 0 28px" }}>
        Adres değişmiş ya da yanlış yazılmış olabilir.
      </p>
      <Link className="b p" href="/">
        Ana sayfaya dön
      </Link>
    </main>
  );
}
