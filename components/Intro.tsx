import type { CSSProperties } from "react";
import Image from "next/image";
import splashLogo from "@/assets/img/splash-logo.png";
import wave1 from "@/assets/img/splash-wave-1.png";
import wave2 from "@/assets/img/splash-wave-2.png";
import wave3 from "@/assets/img/splash-wave-3.png";

// Açılış animasyonu her tarayıcı oturumunda bir kez gösterilir.
const SEEN_SCRIPT = `try{if(sessionStorage.getItem("dokun-intro"))document.documentElement.classList.add("seen");sessionStorage.setItem("dokun-intro","1")}catch(e){}`;

const SNOWFLAKES = [
  { left: "3%", startY: "-8vh", size: 5, delay: 0, dur: 3.1, drift: 18, opacity: 0.58 },
  { left: "7%", startY: "18vh", size: 4, delay: 0.1, dur: 3.6, drift: -14, opacity: 0.48 },
  { left: "11%", startY: "-14vh", size: 6, delay: 0.2, dur: 3.0, drift: 16, opacity: 0.52 },
  { left: "15%", startY: "6vh", size: 4, delay: 0.05, dur: 3.4, drift: -12, opacity: 0.44 },
  { left: "19%", startY: "28vh", size: 5, delay: 0, dur: 3.8, drift: 20, opacity: 0.5 },
  { left: "23%", startY: "-6vh", size: 4, delay: 0.3, dur: 3.3, drift: -10, opacity: 0.5 },
  { left: "27%", startY: "12vh", size: 7, delay: 0.08, dur: 2.9, drift: 15, opacity: 0.42 },
  { left: "31%", startY: "-12vh", size: 4, delay: 0.15, dur: 3.5, drift: -16, opacity: 0.54 },
  { left: "35%", startY: "22vh", size: 5, delay: 0, dur: 3.2, drift: 12, opacity: 0.48 },
  { left: "39%", startY: "-4vh", size: 4, delay: 0.25, dur: 3.7, drift: -14, opacity: 0.45 },
  { left: "43%", startY: "10vh", size: 6, delay: 0.12, dur: 3.0, drift: 18, opacity: 0.42 },
  { left: "47%", startY: "32vh", size: 4, delay: 0, dur: 3.4, drift: -12, opacity: 0.52 },
  { left: "51%", startY: "-10vh", size: 5, delay: 0.18, dur: 3.2, drift: 14, opacity: 0.5 },
  { left: "55%", startY: "14vh", size: 4, delay: 0.05, dur: 3.6, drift: -18, opacity: 0.46 },
  { left: "59%", startY: "-15vh", size: 6, delay: 0.22, dur: 2.9, drift: 16, opacity: 0.45 },
  { left: "63%", startY: "24vh", size: 5, delay: 0, dur: 3.5, drift: -15, opacity: 0.52 },
  { left: "67%", startY: "4vh", size: 5, delay: 0.14, dur: 3.1, drift: 20, opacity: 0.48 },
  { left: "71%", startY: "-8vh", size: 4, delay: 0.28, dur: 3.4, drift: -12, opacity: 0.54 },
  { left: "75%", startY: "20vh", size: 6.5, delay: 0.06, dur: 2.8, drift: 14, opacity: 0.42 },
  { left: "79%", startY: "-12vh", size: 4, delay: 0.2, dur: 3.6, drift: -16, opacity: 0.5 },
  { left: "83%", startY: "8vh", size: 5, delay: 0.1, dur: 3.2, drift: 18, opacity: 0.52 },
  { left: "87%", startY: "26vh", size: 4, delay: 0, dur: 3.5, drift: -14, opacity: 0.46 },
  { left: "91%", startY: "-6vh", size: 6, delay: 0.16, dur: 3.0, drift: 12, opacity: 0.46 },
  { left: "95%", startY: "16vh", size: 4.5, delay: 0.04, dur: 3.3, drift: -18, opacity: 0.52 },
  { left: "13%", startY: "38vh", size: 4, delay: 0, dur: 3.4, drift: 14, opacity: 0.44 },
  { left: "33%", startY: "42vh", size: 5, delay: 0, dur: 3.2, drift: -12, opacity: 0.42 },
  { left: "53%", startY: "36vh", size: 4, delay: 0, dur: 3.5, drift: 16, opacity: 0.46 },
  { left: "73%", startY: "40vh", size: 5, delay: 0, dur: 3.1, drift: -14, opacity: 0.42 },
  { left: "93%", startY: "34vh", size: 4, delay: 0, dur: 3.3, drift: 12, opacity: 0.48 },
] as const;

function CrispSnowflake({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
      <path d="M12 2l-2 2M12 2l2 2M12 22l-2-2M12 22l2-2M2 12l2-2M2 12l2 2M22 12l-2-2M22 12l-2 2" />
    </svg>
  );
}

function PineCorner({ mirror = false }: { mirror?: boolean }) {
  return (
    <svg viewBox="0 0 220 140" fill="none" aria-hidden="true" className={mirror ? "splash-pine splash-pine-r" : "splash-pine splash-pine-l"}>
      <path d="M-6 -4 C40 16, 98 30, 178 28" stroke="#14532D" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M22 8 L10 30 M28 10 L32 32 M44 14 L34 38 M52 16 L60 40 M70 20 L62 44 M78 21 L88 44 M98 24 L92 48 M108 25 L118 46 M128 27 L124 47 M142 28 L152 44 M158 28 L168 41"
        stroke="#166534"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M36 12 L48 -2 M66 19 L80 2 M100 24 L116 6 M132 27 L148 10 M162 28 L178 14"
        stroke="#15803D"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.8"
      />
      <line x1="60" y1="18" x2="60" y2="62" stroke="#B45309" strokeWidth="1" opacity="0.7" />
      <circle cx="60" cy="70" r="8.5" fill="#B91C1C" />
      <circle cx="57" cy="67" r="2.2" fill="#FFFFFF" opacity="0.45" />
      <rect x="57.5" y="59" width="5" height="3.5" rx="1" fill="#B45309" />
      <line x1="122" y1="26" x2="122" y2="80" stroke="#B45309" strokeWidth="1" opacity="0.7" />
      <circle cx="122" cy="87" r="7" fill="#D97706" />
      <circle cx="119.5" cy="84.5" r="1.8" fill="#FFFFFF" opacity="0.45" />
      <rect x="119.5" y="77.5" width="5" height="3" rx="1" fill="#92400E" />
      <line x1="164" y1="28" x2="164" y2="54" stroke="#166534" strokeWidth="0.9" opacity="0.65" />
      <circle cx="164" cy="59" r="5" fill="#15803D" />
      <circle cx="162.3" cy="57.3" r="1.3" fill="#FFFFFF" opacity="0.4" />
    </svg>
  );
}

export function Intro() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SEEN_SCRIPT }} />
      <div id="load" aria-hidden="true">
        <div className="splash-pines">
          <PineCorner />
          <PineCorner mirror />
        </div>

        <div className="splash-snow">
          {SNOWFLAKES.map((flake, i) => (
            <span
              key={i}
              className="splash-flake"
              style={
                {
                  left: flake.left,
                  width: flake.size,
                  height: flake.size,
                  "--start-y": flake.startY,
                  "--drift": `${flake.drift}px`,
                  "--dur": `${flake.dur}s`,
                  "--delay": `${flake.delay}s`,
                  "--op": flake.opacity,
                } as CSSProperties
              }
            />
          ))}
        </div>

        <div className="splash-lockup">
          <div className="splash-logo">
            <svg viewBox="0 0 72 56" fill="none" aria-hidden="true" className="splash-hat">
              <path
                d="M12 36C14 16 28 7 44 10C52 11.5 58 17 62 24C56 20.5 49 19.5 42 20.8C34 22 30 28 28 36H12Z"
                fill="#B91C1C"
              />
              <path
                d="M42 20.8C49 19.5 56 20.5 62 24C59 18.5 54 14.2 48 11.8C50 15.8 47.5 19.2 42 20.8Z"
                fill="#991B1B"
              />
              <circle cx="63" cy="25.5" r="5.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
              <rect x="7" y="33" width="35" height="9.5" rx="4.75" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            </svg>

            <svg viewBox="0 0 36 16" fill="none" aria-hidden="true" className="splash-snowcap">
              <path d="M4 11C4 6 10 2 18 3C26 4 32 7 32 11C32 13 28 13.5 18 13.5C8 13.5 4 13 4 11Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
            </svg>

            <CrispSnowflake className="splash-spark-flake-l" />

            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="splash-spark-star">
              <path d="M12 1.5L13.8 9.2L21.5 11L13.8 12.8L12 20.5L10.2 12.8L2.5 11L10.2 9.2L12 1.5Z" fill="currentColor" />
            </svg>

            <CrispSnowflake className="splash-spark-flake-r" />

            <Image src={splashLogo} alt="" loading="eager" sizes="300px" />
            {[wave1, wave2, wave3].map((wave) => (
              <Image key={wave.src} className="a" src={wave} alt="" loading="eager" sizes="300px" />
            ))}
          </div>

          <div className="splash-slogan-wrap">
            <span className="splash-slogan">Her dokunuş yeni bir bağ.</span>
          </div>

          <div className="splash-year">
            <span className="splash-year-line" />
            <span>Mutlu Yıllar · 2027</span>
            <span className="splash-year-line" />
          </div>
        </div>
      </div>
    </>
  );
}
