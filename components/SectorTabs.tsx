"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import hotel from "@/assets/img/hotel.webp";
import mresv from "@/assets/img/mresv.webp";
import slots from "@/assets/img/slots.webp";
import { LINKS } from "@/lib/site";

const SECTORS = [
  {
    id: "restoran",
    name: "Restoran ve Kafe",
    image: mresv,
    heading: "Salon doluyken de kontrol sizde.",
    points: [
      ["QR menü ve masadan sipariş", "Misafir okutur, sipariş mutfağa düşer."],
      ["Masa ve adisyon takibi", "Dolu masalar ve açık hesaplar tek ekranda."],
      ["Masa rezervasyonu", "Dolu saatler seçilemez, onay otomatik gider."],
      ["Gün sonu kasa", "Nakit, kart ve veresiye ayrı ayrı."],
    ],
  },
  {
    id: "berber",
    name: "Berber ve Kuaför",
    image: slots,
    heading: "Eliniz işteyken telefon çalmasın.",
    points: [
      ["Online randevu", "Müşteri ustasını ve boş saati kendisi seçer."],
      ["WhatsApp hatırlatması", "Randevudan önce otomatik mesaj gider."],
      ["Usta takvimi", "Mesai ve izin günleri herkes için ayrı."],
      ["Damga kartı", "Her tıraşta damga, dolunca ödül."],
    ],
  },
  {
    id: "otel",
    name: "Otel ve Hizmet",
    image: hotel,
    heading: "Misafirin sorusu sormadan yanıtlansın.",
    points: [
      ["Odada tek dokunuş", "Wi-Fi, oda servisi ve hizmetler aynı sayfada."],
      ["Yol tarifi ve iletişim", "Misafir size tek tuşla ulaşır."],
      ["Farklı dillerde sayfa", "Yabancı misafir kendi dilinde okur."],
      ["Google yorumu", "Ayrılırken yorum sayfanız bir dokunuş uzakta."],
    ],
  },
];

export function SectorTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    const next = (active + step + SECTORS.length) % SECTORS.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <>
      <div className="tabs" role="tablist" aria-label="Sektörler" onKeyDown={onKeyDown}>
        {SECTORS.map((sector, index) => (
          <button
            key={sector.id}
            ref={(node) => {
              tabs.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`t-${sector.id}`}
            aria-controls={`p-${sector.id}`}
            aria-selected={index === active}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
          >
            {sector.name}
          </button>
        ))}
      </div>
      {SECTORS.map((sector, index) => (
        <div
          key={sector.id}
          className="pan"
          role="tabpanel"
          id={`p-${sector.id}`}
          aria-labelledby={`t-${sector.id}`}
          hidden={index !== active}
        >
          <div>
            <h3>{sector.heading}</h3>
            <ul className="list">
              {sector.points.map(([title, text]) => (
                <li key={title}>
                  <b>{title}</b>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
            <a className="b s" href={LINKS.demo} target="_blank" rel="noopener noreferrer">
              Canlı Demoyu İncele
            </a>
          </div>
          <div className="shot">
            <div className="ph">
              <Image src={sector.image} alt={`${sector.name} için DOKUN ekranı`} sizes="290px" />
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
