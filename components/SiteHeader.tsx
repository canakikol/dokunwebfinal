"use client";

import Image from "next/image";
import { useState } from "react";
import logo from "@/assets/img/logo.png";
import { Icon } from "@/components/Icon";
import { LINKS, whatsappLink } from "@/lib/site";

const NAV = [
  ["Özellikler", "#ozellikler"],
  ["Sektörler", "#sektorler"],
  ["Pleksi", "#pleksi"],
  ["Sadakat", "#sadakat"],
  ["Canlı Demo", LINKS.demo],
  ["İletişim", "#iletisim"],
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header onKeyDown={(event) => event.key === "Escape" && close()}>
      <div className="w">
        <a href="#ust" aria-label="DOKUN ana sayfa" onClick={close}>
          <Image className="logo" src={logo} alt="DOKUN" loading="eager" sizes="112px" />
        </a>
        <nav aria-label="Ana menü">
          {NAV.map(([label, href]) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <a className="igl" href={LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <Icon name="ig" />
        </a>
        <a className="in" href={LINKS.panel} target="_blank" rel="noopener noreferrer">
          Giriş Yap
        </a>
        <a className="b p" href="#basvuru" onClick={close}>
          Ön Başvuru Yap
        </a>
        <button
          type="button"
          className="burger"
          aria-expanded={open}
          aria-controls="mobil-menu"
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
      <div id="mobil-menu" className={open ? "drawer open" : "drawer"} onClick={close}>
        {NAV.map(([label, href]) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          >
            {label}
          </a>
        ))}
        <a href={LINKS.panel} target="_blank" rel="noopener noreferrer">
          Giriş Yap
        </a>
        <a href={whatsappLink("Merhaba, DOKUN hakkında bilgi almak istiyorum.")} target="_blank" rel="noopener noreferrer">
          <Icon name="wa" />
          WhatsApp
        </a>
        <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer">
          <Icon name="ig" />
          Instagram
        </a>
      </div>
    </header>
  );
}
