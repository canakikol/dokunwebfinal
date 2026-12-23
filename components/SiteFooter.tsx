import Image from "next/image";
import logo from "@/assets/img/logo.png";
import { Icon } from "@/components/Icon";
import { CONTACT, LINKS, whatsappLink } from "@/lib/site";

const COLUMNS = [
  [
    "Site",
    [
      ["Özellikler", "#ozellikler", null],
      ["Sektörler", "#sektorler", null],
      ["Pleksi", "#pleksi", null],
      ["Sadakat", "#sadakat", null],
      ["Canlı Demo", LINKS.demo, null],
      ["Sık Sorulan Sorular", "#sss", null],
      ["Ön Başvuru", "#basvuru", null],
    ],
  ],
  [
    "Uygulama",
    [
      ["App Store", LINKS.appStore, "apple"],
      ["Google Play", LINKS.googlePlay, "play"],
      ["Panel girişi", LINKS.panel, "pc"],
    ],
  ],
  [
    "İletişim",
    [
      [CONTACT.phoneDisplay, whatsappLink(), "wa"],
      [CONTACT.instagram, LINKS.instagram, "ig"],
      ["KVKK ve Gizlilik", LINKS.privacy, "shield"],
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
                {items.map(([label, href, icon]) => (
                  <li key={label}>
                    <a
                      href={href}
                      className={icon ? "f-ic" : undefined}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    >
                      {icon && <Icon name={icon} />}
                      <span>{label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </footer>
      <a
        className="b p wa"
        href={whatsappLink("Merhaba, DOKUN hakkında bilgi almak istiyorum.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp'tan yazın"
      >
        <Icon name="wa" />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
