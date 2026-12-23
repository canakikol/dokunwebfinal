# DOKUN tanıtım sitesi

DOKUN'u anlatan tanıtım sitesi, ön başvuru formu ve başvuruların yönetildiği `/admin` paneli.
Ana uygulamadan (dokunapp.com) bağımsız bir Next.js projesidir; ana uygulamanın girişini ve `/admin` sayfasını etkilemez.

## Çalıştırma

```bash
cd website
npm install
cp .env.example .env.local   # değerleri doldurun
npm run dev
```

Denetim: `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`

## Yayına alma (Vercel)

1. Aynı depodan yeni bir Vercel projesi açın, **Root Directory** olarak `website` seçin.
2. `.env.example` içindeki değişkenleri tanımlayın. `DATABASE_URL`, `ADMIN_USERNAME`, `ADMIN_PASSWORD` ve `SESSION_SECRET` zorunludur.
3. Alan adını bu projeye bağlayın ve `SITE_URL` değerini aynı adres yapın.

Tablolar (`site_applications`, `site_rate_events`) ilk kullanımda kendiliğinden oluşur. Ana uygulamanın veritabanı kullanılırsa onun tablolarına dokunulmaz.

## E-posta bildirimi

`MAIL_TO` ve `MAIL_FROM` ile birlikte ya `RESEND_API_KEY` ya da `SMTP_*` tanımlandığında her yeni başvuru e-postayla bildirilir.
Tanımlı değilse ya da gönderim başarısız olursa başvuru yine kaydedilir; ziyaretçi hata görmez.

## Nerede ne var

- Metinler: `app/page.tsx`, `components/SectorTabs.tsx`, `lib/content.ts`
- Telefon, sosyal medya ve mağaza bağlantıları: `lib/site.ts`
- Görseller: `assets/img`
- Kategoriler ve başvuru durumları: `lib/applications.ts`
