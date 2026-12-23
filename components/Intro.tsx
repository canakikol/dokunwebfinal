import Image from "next/image";
import splashLogo from "@/assets/img/splash-logo.png";
import wave1 from "@/assets/img/splash-wave-1.png";
import wave2 from "@/assets/img/splash-wave-2.png";
import wave3 from "@/assets/img/splash-wave-3.png";

// Açılış animasyonu her tarayıcı oturumunda bir kez gösterilir.
const SEEN_SCRIPT = `try{if(sessionStorage.getItem("dokun-intro"))document.documentElement.classList.add("seen");sessionStorage.setItem("dokun-intro","1")}catch(e){}`;

export function Intro() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SEEN_SCRIPT }} />
      <div id="load" aria-hidden="true">
        <div className="splash-lockup">
          <div className="splash-logo">
            <Image src={splashLogo} alt="" loading="eager" sizes="240px" />
            {[wave1, wave2, wave3].map((wave) => (
              <Image key={wave.src} className="a" src={wave} alt="" loading="eager" sizes="240px" />
            ))}
          </div>
          <div className="splash-slogan-anchor">
            <span className="splash-slogan">Her dokunuş yeni bir bağ.</span>
          </div>
        </div>
      </div>
    </>
  );
}
