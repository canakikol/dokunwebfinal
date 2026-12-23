import Image from "next/image";
import logo from "@/assets/img/logo.png";
import { Icon } from "@/components/Icon";
import { CONTACT, LINKS, whatsappLink } from "@/lib/site";

const COLUMNS = [
  [
    "Site",
    [
      ["Özellikler", "#ozellikler"],
      ["Sektörler", "#sektorler"],
      ["Pleksi", "#pleksi"],
      ["Canlı Demo", LINKS.demo],
      ["Sık Sorulan Sorular", "#sss"],
      ["Ön Başvuru", "#basvuru"],
    ],
  ],
  [
    "Uygulama",
    [
      ["App Store", LINKS.appStore],
      ["Google Play", LINKS.googlePlay],
      ["Panel girişi", LINKS.panel],
    ],
  ],
  [
    "İletişim",
    [
      [CONTACT.phoneDisplay, whatsappLink()],
      [CONTACT.instagram, LINKS.instagram],
      ["KVKK ve Gizlilik", LINKS.privacy],
    ],
  ],
] as const;

export function SiteFooter() {
  return (
    <>
      <footer>
        <div className="w">
          <div>
            <Image src={logo} alt="DOKUN" sizes="112px" />
            <p>İşletmeler için dijital menü, adisyon, randevu ve sadakat sistemi.</p>
            <p>© {new Date().getFullYear()} DOKUN</p>
          </div>
          {COLUMNS.map(([title, items]) => (
            <div key={title}>
              <h4>{title}</h4>
              <ul>
                {items.map(([label, href]) => (
                  <li key={label}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </footer>
      <a className="b p wa" href={whatsappLink("Merhaba, DOKUN hakkında bilgi almak istiyorum.")} aria-label="WhatsApp'tan yazın">
        <Icon name="wa" />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
