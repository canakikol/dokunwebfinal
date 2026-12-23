import Image from "next/image";
import { ApplicationForm } from "@/components/ApplicationForm";
import { Icon } from "@/components/Icon";
import { Intro } from "@/components/Intro";
import { SectorTabs } from "@/components/SectorTabs";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { FAQ } from "@/lib/content";
import { CONTACT, LINKS, SITE_URL, whatsappLink } from "@/lib/site";
import aclub from "@/assets/img/aclub.webp";
import aekle from "@/assets/img/aekle.webp";
import aharita from "@/assets/img/aharita.webp";
import aodeme from "@/assets/img/aodeme.webp";
import appt from "@/assets/img/appt.webp";
import goat from "@/assets/img/goat.webp";
import kitchen from "@/assets/img/kitchen.webp";
import loyaltyCard from "@/assets/img/loyalty-card.webp";
import loyaltyPanel from "@/assets/img/loyalty-panel.webp";
import menu from "@/assets/img/menu.webp";
import n from "@/assets/img/n.png";
import pGoat from "@/assets/img/p-goat.webp";
import pLadinos from "@/assets/img/p-ladinos.webp";
import pLummi from "@/assets/img/p-lummi.webp";
import pMutlu from "@/assets/img/p-mutlu.webp";
import pOtantik from "@/assets/img/p-otantik.webp";
import pSadik from "@/assets/img/p-sadik.webp";
import pSantie from "@/assets/img/p-santie.webp";
import profile from "@/assets/img/profile.webp";
import slots from "@/assets/img/slots.webp";
import tables from "@/assets/img/tables.webp";
import w1 from "@/assets/img/w1.png";
import w2 from "@/assets/img/w2.png";
import w3 from "@/assets/img/w3.png";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "DOKUN",
  url: SITE_URL,
  telephone: CONTACT.phoneE164,
  sameAs: [LINKS.instagram, LINKS.appStore, LINKS.googlePlay],
};

export default function HomePage() {
  return (
    <>
      <Intro />
      <SiteHeader />
      <main id="ust">
        <section className="hero">
          <div className="w">
            <div className="hero-top">
              <div>
                <span className="eyebrow">NFC Pleksi · Adisyon · Dijital Menü · Sadakat</span>
                <h1>İşletmenizi tek panelden yönetin.</h1>
              </div>
              <div className="hero-side">
                <p className="sub">
                  Dijital menü, adisyon, randevu, rezervasyon ve sadakat kartı DOKUN&apos;da bir arada. Müşteriniz telefonunu dokundurur,
                  siz panelden takip edersiniz.
                </p>
                <div className="row">
                  <a className="b p" href={LINKS.demo} target="_blank" rel="noopener noreferrer">
                    Canlı Demoyu İncele
                  </a>
                  <a className="b s" href="#basvuru">
                    Ön Başvuru Yap
                  </a>
                </div>
              </div>
            </div>
            <div className="hero-meta">
              <div className="hero-pills">
                <span>Restoran &amp; Kafe</span>
                <span>·</span>
                <span>Otel</span>
                <span>·</span>
                <span>Berber &amp; Güzellik</span>
                <span>·</span>
                <span>Uygulama indirmeden NFC &amp; QR</span>
              </div>
              <div className="stores">
                <a href={LINKS.appStore} target="_blank" rel="noopener noreferrer">
                  <Icon name="apple" />
                  App Store&apos;dan indirin
                </a>
                <a href={LINKS.googlePlay} target="_blank" rel="noopener noreferrer">
                  <Icon name="play" />
                  Google Play&apos;den indirin
                </a>
              </div>
            </div>
            <div className="stage">
              <div className="lap">
                <Image
                  preload
                  src={tables}
                  alt="DOKUN panelinde masa haritası: dolu ve boş masalar, açık adisyon tutarları"
                  sizes="(max-width: 860px) 100vw, 1160px"
                />
              </div>
              <div className="ph">
                <Image
                  loading="eager"
                  src={profile}
                  alt="Müşterinin telefonunda açılan işletme sayfası"
                  sizes="(max-width: 860px) 50vw, 280px"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="how" id="nasil">
          <div className="w">
            <div className="head">
              <h2>Bir dokunuşla başlar.</h2>
            </div>
            <ol>
              <li>
                <i>1</i>
                <h3>Müşteriniz dokunur</h3>
                <p>Telefonunu pleksinize yaklaştırır ya da karekodu okutur. Uygulama indirmez.</p>
              </li>
              <li>
                <i>2</i>
                <h3>İşini telefondan görür</h3>
                <p>Menüye bakar, sipariş verir, randevu alır ya da Google&apos;da yorum bırakır.</p>
              </li>
              <li>
                <i>3</i>
                <h3>Tekrar gelir</h3>
                <p>Damgası birikir, kampanyanızdan haberdar olur. Siz de kimin ne sıklıkta geldiğini görürsünüz.</p>
              </li>
            </ol>
          </div>
        </section>

        <section id="sektorler" className="noT">
          <div className="w">
            <div className="head">
              <h2>İşiniz ne ise, ekranınız ona göre.</h2>
              <p className="sub">Sektörünüzü seçin, günlük işinizde ne değişeceğini görün.</p>
            </div>
            <SectorTabs />
          </div>
        </section>

        <section className="plx" id="pleksi">
          <div className="w">
            <div className="head">
              <span className="eyebrow">Akıllı Yorum Kalkanı · NFC &amp; Karekod Pleksi</span>
              <h2>Kötü sürpriz yorumlara son. Daha fazla 5 yıldız.</h2>
              <p className="sub">
                İşletmenize özel tasarlanan pleksi kasanızda ya da masanızda durur. Memnun müşteriniz tek dokunuşla Google&apos;da yorum
                bırakır; aksaklık yaşayan müşteriniz ise haritaya yansıtmadan önce doğrudan size ulaşır.
              </p>
            </div>
            <div className="split">
              <Image
                src={pSantie}
                alt="Santie Cafe & Restaurant için tasarlanan pleksi, ahşap ayağında işletmenin adı yazıyor"
                sizes="(max-width: 860px) 100vw, 580px"
              />
              <div>
                <ul className="list">
                  <li>
                    <b>Tek dokunuşla Google yorumu ve anında geri bildirim</b>
                    <span>
                      Hesap anında telefon yaklaşır, Google yorum sayfanız açılır. Memnun müşteriniz anında değerlendirir; aksaklık yaşayan
                      müşteriniz doğrudan size yazarak telafi şansı verir.
                    </span>
                  </li>
                  <li>
                    <b>Logonuz, renginiz, adınız</b>
                    <span>Tasarımı markanıza göre hazırlarız. Ahşap ayağında da işletmenizin adı yazar.</span>
                  </li>
                  <li>
                    <b>NFC ve karekod bir arada</b>
                    <span>Telefonunu dokunduran da kamerasını açan da aynı sayfaya ulaşır. Uygulama indirmek gerekmez.</span>
                  </li>
                  <li>
                    <b>Bir kez basılır, içeriği hep güncel</b>
                    <span>Menünüzü, fiyatınızı ya da kampanyanızı panelden değiştirirsiniz. Pleksiyi yeniden bastırmazsınız.</span>
                  </li>
                </ul>
                <div className="row" style={{ marginTop: 32 }}>
                  <a
                    className="b p"
                    href={whatsappLink("Merhaba, işletmem için özel pleksi tasarımı istiyorum.")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="wa" />
                    Pleksi Tasarımı İsteyin
                  </a>
                  <a className="b s" href="#basvuru">
                    Ön Başvuru Yap
                  </a>
                </div>
              </div>
            </div>
            <div className="gal">
              <h3>Her işletmeye kendi pleksisi</h3>
              <p className="sub">Otelden oyuncakçıya, hepsi sahadaki gerçek müşterilerimiz.</p>
              <ul>
                <li>
                  <Image src={pLadinos} alt="Ladinos Hotel pleksisi" sizes="(max-width: 860px) 50vw, 280px" />
                  <b>Ladinos Hotel</b>
                </li>
                <li>
                  <Image src={pLummi} alt="Lummi Restaurant pleksisi" sizes="(max-width: 860px) 50vw, 280px" />
                  <b>Lummi Restaurant</b>
                </li>
                <li>
                  <Image src={pMutlu} alt="Mutlu Oyuncak Dünyası pleksisi" sizes="(max-width: 860px) 50vw, 280px" />
                  <b>Mutlu Oyuncak Dünyası</b>
                </li>
                <li>
                  <Image src={pSadik} alt="Sadık Künefe pleksisi" sizes="(max-width: 860px) 50vw, 280px" />
                  <b>Sadık Künefe</b>
                </li>
              </ul>
            </div>
            <div className="split tbl">
              <div>
                <h3>Masalarınıza numaralı menü standı</h3>
                <p className="sub">
                  Her masanın kendi karekodu olur. Müşteriniz menüyü telefonunda açar, siparişin hangi masadan geldiğini panelde görürsünüz.
                </p>
                <a className="b s" href={LINKS.demo} target="_blank" rel="noopener noreferrer">
                  Canlı Demoyu İncele
                </a>
              </div>
              <Image
                src={pOtantik}
                alt="Otantik Cafe için masa numaralı menü standı ve değerlendirme pleksisi"
                sizes="(max-width: 860px) 100vw, 580px"
              />
            </div>
          </div>
        </section>

        <section className="soft" id="ozellikler">
          <div className="w">
            <div className="head">
              <h2>Müşterinin gördüğü ekran, sizin yönettiğiniz panel.</h2>
            </div>

            <div className="f side">
              <div className="t">
                <h3>Memnun müşteriniz Google&apos;da da konuşsun</h3>
                <p>
                  Yeni müşteriniz sizi seçmeden önce yorumlarınıza bakıyor. Memnun ayrılanların çoğu ise yorum yazmayı unutuyor. Pleksi,
                  doğru anı yakalar: hesap ödenirken telefon yaklaşır, Google yorum sayfanız tek dokunuşla açılır.
                </p>
                <ul className="list">
                  <li>
                    <b>İşletmenizi aratmadan yorum</b>
                    <span>Müşteriniz haritada sizi aramaz, doğrudan yorum sayfanıza gider.</span>
                  </li>
                  <li>
                    <b>Aksaklığı ilk siz duyun</b>
                    <span>
                      Sorun yaşayan müşteriniz dilerse size doğrudan yazar, siz de hızla telafi edersiniz. Google&apos;da yorum yapmak
                      herkese açık kalır.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="rev2">
                <Image src={pGoat} alt="Üzerinde Bizi Değerlendirin yazan pleksi" sizes="(max-width: 860px) 100vw, 580px" />
                <div className="ph">
                  <Image
                    src={goat}
                    alt="G.O.A.T PlayStation pleksisi okutulunca açılan ekran: Google yorumu, geri bildirim ve fırsat kulübü"
                    sizes="(max-width: 860px) 50vw, 280px"
                  />
                </div>
              </div>
            </div>

            <div className="f side rev">
              <div className="duo cut">
                <div className="ph">
                  <Image src={profile} alt="Vela Bistro işletme vitrini" sizes="(max-width: 860px) 50vw, 280px" />
                </div>
                <div className="ph">
                  <Image src={menu} alt="Vela Bistro dijital menü ekranı" sizes="(max-width: 860px) 50vw, 280px" />
                </div>
              </div>
              <div className="t">
                <h3>İşletme vitrininiz ve dijital menünüz</h3>
                <p>
                  Ayrı bir web sitesi yaptırmadan, işletmenizi anlatan tek bir sayfanız olur. Pleksiden açılır, Instagram profilinize de
                  eklenir.
                </p>
                <ul className="list">
                  <li>
                    <b>Sizi anlatan her şey tek sayfada</b>
                    <span>
                      Fotoğraflarınız, çalışma saatleriniz, yol tarifi, Wi-Fi, WhatsApp ve tek dokunuşla kopyalanan IBAN&apos;ınız.
                    </span>
                  </li>
                  <li>
                    <b>Bakan müşteri harekete geçer</b>
                    <span>Menüyü inceler, arar, randevu alır ya da masa ayırtır.</span>
                  </li>
                  <li>
                    <b>Fiyat değişikliği tek yerden</b>
                    <span>Panelden güncellersiniz, tüm masalarda değişir.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="f wide">
              <div className="t">
                <h3>Canlı masa, adisyon ve kasa takibi</h3>
                <p>
                  Garson siparişi telefondan girer, mutfak aynı anda görür. Hangi masada ne kadar açık hesap olduğunu ve gün sonunda nakit
                  ile kart toplamını tek yerden izlersiniz.
                </p>
              </div>
              <div className="lap">
                <Image
                  src={kitchen}
                  alt="Canlı mutfak akışı: masalardan gelen siparişler ve notlar"
                  sizes="(max-width: 860px) 100vw, 1160px"
                />
              </div>
            </div>

            <div className="f wide">
              <div className="t">
                <h3>Online randevu ve masa rezervasyonu</h3>
                <p>
                  Müşteriniz hizmeti, personeli ve boş saati kendisi seçer. Onay ve hatırlatma mesajları WhatsApp&apos;tan otomatik gider,
                  siz telefona bakmak zorunda kalmazsınız.
                </p>
              </div>
              <div className="combo">
                <div className="lap">
                  <Image
                    src={appt}
                    alt="Randevu takvimi: müşteri, saat, işlem ve personel listesi"
                    sizes="(max-width: 860px) 100vw, 1160px"
                  />
                </div>
                <div className="ph">
                  <Image src={slots} alt="Müşterinin gün ve saat seçtiği randevu ekranı" sizes="(max-width: 860px) 50vw, 280px" />
                </div>
              </div>
            </div>

            <div className="f side" id="sadakat">
              <div className="t">
                <span className="eyebrow">Dijital Damga &amp; Apple Wallet</span>
                <h3>Kayıp karton kartlar bitti. Müdaviminiz cebinde taşır.</h3>
                <p>
                  Müşteriniz kasa ya da masadaki pleksiye dokunur; işletmenize özel dijital damga kartı saniyeler içinde açılır ve tek
                  dokunuşla Apple Wallet&apos;a eklenir. 8 kahveye 1 hediye, 5 bakıma 1 ücretsiz işlem ya da size özel ikram — kuralı siz
                  belirlersiniz.
                </p>
                <ul className="list">
                  <li>
                    <b>Apple Wallet &amp; DOKUN Cüzdan</b>
                    <span>Uygulama indirme zorunluluğu yok. Müşteriniz kartını Apple Cüzdan&apos;a ekler, kaybolmaz, unutulmaz.</span>
                  </li>
                  <li>
                    <b>Sıfır zafiyet: süreli QR ve günlük limit</b>
                    <span>Damga yalnızca kasada veya masada süreli karekodla işlenir. &quot;Günde en fazla 1 damga&quot; kuralıyla kötüye kullanım engellenir.</span>
                  </li>
                  <li>
                    <b>Happy Hours ve anlık kampanyalar</b>
                    <span>Saatlik indirim ve özel ikili fırsatları saniyeler içinde yayına alın, dijital menüde öne çıkarın.</span>
                  </li>
                  <li>
                    <b>Otomatik geri kazanım ve WhatsApp duyuru</b>
                    <span>Ödüle yaklaşanları anlık izleyin. 30 gündür uğramayan müşterinize &quot;Sizi özledik&quot; mesajı otomatik gitsin.</span>
                  </li>
                </ul>
              </div>
              <div className="loyalty-stage">
                <div className="ph loyalty-phone">
                  <Image
                    src={loyaltyCard}
                    alt="DOKUN orijinal dijital damga kartı ve Apple Cüzdan'a ekleme ekranı: Vela Bistro & Cafe 8 kahveye 1 hediye"
                    sizes="(max-width: 860px) 80vw, 330px"
                  />
                </div>
              </div>
            </div>

            <div className="f wide">
              <div className="t">
                <h3>Sadakat paneli ve canlı müdavim takibi</h3>
                <p>
                  Aktif üye sayısını, işlenen toplam damgayı, ödüle çok yaklaşan müşterileri ve kazanılan ikramları tek ekranda izleyin.
                  Hedef damga sayısını, hediye ödülünü ve günlük güvenlik limitini dilediğiniz an değiştirin.
                </p>
              </div>
              <div className="lap loyalty-panel">
                <Image
                  src={loyaltyPanel}
                  alt="DOKUN Sadakat Programı ve Dijital Damga Kartı yönetim paneli: Vela Müdavim Kartı, hedef 8 damga, günlük limit ve canlı metrikler"
                  sizes="(max-width: 860px) 100vw, 1160px"
                />
              </div>
            </div>

            <div className="f side rev">
              <div className="duo">
                <div className="ph">
                  <Image src={aekle} alt="DOKUN uygulamasında masaya ürün ekleme ekranı" sizes="(max-width: 860px) 50vw, 280px" />
                </div>
                <div className="ph">
                  <Image src={aodeme} alt="DOKUN uygulamasında masa hesabı ve ödeme alma ekranı" sizes="(max-width: 860px) 50vw, 280px" />
                </div>
              </div>
              <div className="t">
                <div className="mark appmark">
                  <Image src={n} alt="" sizes="104px" />
                  <Image src={w1} alt="" sizes="104px" />
                  <Image src={w2} alt="" sizes="104px" />
                  <Image src={w3} alt="DOKUN App" sizes="104px" />
                </div>
                <h3>DOKUN cebinizde de çalışır</h3>
                <p>
                  Masaya ürünü telefondan ekleyin, hesabı telefondan kapatın. Masalarınız, rezervasyonlarınız ve günlük kasanız iOS ve
                  Android uygulamasında yanınızda.
                </p>
                <div className="row" style={{ marginTop: 26 }}>
                  <a className="store-btn" href={LINKS.appStore} target="_blank" rel="noopener noreferrer">
                    <Icon name="apple" />
                    <span>
                      <small>App Store&apos;dan</small>
                      <b>İndirin</b>
                    </span>
                  </a>
                  <a className="store-btn" href={LINKS.googlePlay} target="_blank" rel="noopener noreferrer">
                    <Icon name="play" />
                    <span>
                      <small>Google Play&apos;den</small>
                      <b>Edinin</b>
                    </span>
                  </a>
                </div>
                <div className="quick-links">
                  <a
                    className="ql ql-wa"
                    href={whatsappLink("Merhaba, DOKUN hakkında bilgi almak istiyorum.")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="wa" />
                    <span>WhatsApp</span>
                  </a>
                  <a className="ql ql-ig" href={LINKS.instagram} target="_blank" rel="noopener noreferrer">
                    <Icon name="ig" />
                    <span>Instagram</span>
                  </a>
                  <a className="ql" href={LINKS.privacy} target="_blank" rel="noopener noreferrer">
                    <Icon name="shield" />
                    <span>KVKK ve Gizlilik</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="f side">
              <div className="t">
                <h3>Müşteriniz için DOKUN Club</h3>
                <p>
                  Aynı uygulama müşterinizin cebinde bir sadakat cüzdanıdır. Damgalarını orada biriktirir, yakınındaki işletmeleri orada
                  bulur.
                </p>
                <ul className="list">
                  <li>
                    <b>Haritada yerinizi alın</b>
                    <span>Çevredeki müşteriler işletmenizi DOKUN haritasında görür.</span>
                  </li>
                  <li>
                    <b>Kartlar tek yerde</b>
                    <span>Damga kartı, kupon ve rezervasyonlar aynı hesapta durur, kaybolmaz.</span>
                  </li>
                </ul>
              </div>
              <div className="duo">
                <div className="ph">
                  <Image src={aharita} alt="DOKUN Club haritasında işletmeler" sizes="(max-width: 860px) 50vw, 280px" />
                </div>
                <div className="ph">
                  <Image src={aclub} alt="DOKUN Club giriş ekranı" sizes="(max-width: 860px) 50vw, 280px" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="price">
          <div className="w">
            <div>
              <h2>Kullandığınız kadarını ödeyin.</h2>
              <p>
                Her işletmenin ihtiyacı farklı olduğu için tek bir fiyat yazmıyoruz. Bize işletmenizi anlatın, yalnızca gereken modüllerle
                size özel bir teklif hazırlayalım.
              </p>
              <div className="row">
                <a
                  className="b s"
                  href={whatsappLink("Merhaba, DOKUN hakkında bilgi ve teklif almak istiyorum.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="wa" />
                  WhatsApp&apos;tan Teklif Al
                </a>
                <a className="b o" href="#basvuru">
                  Ön Başvuru Formu
                </a>
              </div>
            </div>
            <ul>
              <li>
                <b>İşletme türünüz</b>
                <span>Restoran, berber ya da otel farklı ekranlar kullanır.</span>
              </li>
              <li>
                <b>İşletmenizin büyüklüğü</b>
                <span>Şube, masa ve personel sayısı.</span>
              </li>
              <li>
                <b>İhtiyacınız olan modüller</b>
                <span>Yalnızca menü ya da sistemin tamamı.</span>
              </li>
            </ul>
          </div>
        </section>

        <section id="sss">
          <div className="w split top">
            <h2>Sık sorulan sorular</h2>
            <div className="faq">
              {FAQ.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section className="soft" id="basvuru">
          <div className="w apply">
            <div id="iletisim">
              <h2>Tanışalım.</h2>
              <p className="sub" style={{ marginTop: 16 }}>
                Formu doldurun, sizi arayalım. Beklemek istemezseniz doğrudan yazın.
              </p>
              <div className="con">
                <a href={whatsappLink("Merhaba, DOKUN hakkında bilgi almak istiyorum.")} target="_blank" rel="noopener noreferrer">
                  <Icon name="wa" />
                  <span>
                    <b>{CONTACT.phoneDisplay}</b>
                    <span>WhatsApp</span>
                  </span>
                </a>
                <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer">
                  <Icon name="ig" />
                  <span>
                    <b>{CONTACT.instagram}</b>
                    <span>Instagram</span>
                  </span>
                </a>
                <a href={LINKS.panel} target="_blank" rel="noopener noreferrer">
                  <Icon name="pc" />
                  <span>
                    <b>dokunapp.com</b>
                    <span>Panel girişi</span>
                  </span>
                </a>
              </div>
            </div>
            <ApplicationForm />
          </div>
        </section>
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
