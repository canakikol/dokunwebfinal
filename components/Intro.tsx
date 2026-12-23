import Image from "next/image";
import splashLogo from "@/assets/img/splash-logo.png";
import wave1 from "@/assets/img/splash-wave-1.png";
import wave2 from "@/assets/img/splash-wave-2.png";
import wave3 from "@/assets/img/splash-wave-3.png";

export function Intro() {
  return (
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
  );
}
