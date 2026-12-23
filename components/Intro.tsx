import Image from "next/image";
import n from "@/assets/img/n.png";
import w1 from "@/assets/img/w1.png";
import w2 from "@/assets/img/w2.png";
import w3 from "@/assets/img/w3.png";

// Açılış animasyonu her tarayıcı oturumunda bir kez gösterilir.
const SEEN_SCRIPT = `try{if(sessionStorage.getItem("dokun-intro"))document.documentElement.classList.add("seen");sessionStorage.setItem("dokun-intro","1")}catch(e){}`;

export function Intro() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SEEN_SCRIPT }} />
      <div id="load" aria-hidden="true">
        <div className="mark">
          <Image src={n} alt="" loading="eager" sizes="132px" />
          {[w1, w2, w3].map((wave) => (
            <Image key={wave.src} className="a" src={wave} alt="" loading="eager" sizes="132px" />
          ))}
        </div>
      </div>
    </>
  );
}
