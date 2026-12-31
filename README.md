# Coskun Partners web sitesi

Türkçe (varsayılan, `/`), İngilizce (`/en/`) ve Rusça (`/ru/`) statik web sitesi.

| Ne değişecek? | Dosya |
|---|---|
| Telefon, e-posta, WhatsApp, alan adı | `site.config.mjs` |
| Metinler, başlıklar, SEO başlık ve açıklamaları | `src/content/tr.mjs`, `en.mjs`, `ru.mjs` |
| Renk ve tasarım | `src/assets/site.css` |
| Sayfa iskeleti, schema, sitemap, llms.txt | `build.mjs` |

```bash
npm run build   # dist/ klasörünü üretir
npm run check   # bağlantı, başlık, hreflang ve dil eşitliği kontrolü
```

Kurulum gerektiren paket yoktur (Node 20+). Vercel ayarı `vercel.json` içindedir.
Farklı bir alan adı için `SITE_URL` ortam değişkeni kullanılır.

Yazı tipleri: Geologica ve Golos Text (SIL Open Font License).
