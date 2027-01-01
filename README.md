# Coskun Partners web sitesi

Türkçe (`/tr/`), İngilizce (`/en/`, varsayılan) ve Rusça (`/ru/`) statik web sitesi.

| Ne değişecek? | Dosya |
|---|---|
| Telefon, e-posta, WhatsApp, alan adı | `site.config.mjs` |
| Metinler, başlıklar, SEO başlık ve açıklamaları | `src/content/tr.mjs`, `en.mjs`, `ru.mjs` |
| Renk ve tasarım | `src/assets/site.css` |
| Global Trading ürün ve kategorileri | `src/gt/catalog.mjs` |
| Global Trading metinleri | `src/gt/text.mjs` |
| Sunucu, CRM ve uygunluk kuralları | `server/`, `db/schema.sql` |
| Sayfa iskeleti, schema, sitemap, llms.txt | `build.mjs` |

```bash
npm run build   # dist/ klasörünü üretir
npm run dev     # yerel önizleme (site + API)
npm test        # kurallar; TEST_DATABASE_URL verilirse API testleri de
npm run check   # bağlantı, başlık, hreflang ve dil eşitliği kontrolü
```

Veritabanı ve yönetim paneli kurulumu: `docs/KURULUM.md`. Vercel ayarı `vercel.json` içindedir.
Farklı bir alan adı için `SITE_URL` ortam değişkeni kullanılır.

Yazı tipleri: Geologica ve Golos Text (SIL Open Font License).

Fotoğraflar: Unsplash (Unsplash License), temsilî amaçlıdır. Harita: Natural Earth (kamu malı).
