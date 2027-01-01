# coskunpartnersglobal.com kurulumu

Ana adres: `https://coskunpartnersglobal.com` (www'suz). `www` bu adrese yönlenir.
Bütün canonical, hreflang, sitemap, llms.txt ve yapılandırılmış veri adresleri `site.config.mjs` içindeki `url` satırından üretilir.

## Dizin yapısı

| Adres | İçerik |
|---|---|
| `/` | Ziyaretçinin diline göre `/tr/`, `/ru/` veya `/en/` sayfasına yönlenir |
| `/tr/`, `/en/`, `/ru/` | Her dil kendi klasöründe, aynı yapıda |
| `/tr/uluslararasi-ticaret/`, `/en/global-trading/`, `/ru/mezhdunarodnaya-torgovlya/` | Ticaret, ürün ve sektör sayfaları |
| `/tr/site-dizini/`, `/en/site-index/`, `/ru/karta-sajta/` | Bütün sayfaların listesi |
| `/sitemap.xml` | 18 alt dosya: dil × (services, guides, company, trade, industries, products) |
| `/llms.txt`, `/llms-full.txt`, `/md/{dil}/` | Yapay zekâ araçları için |

Dili bulunmayan ziyaretçiye İngilizce gösterilir (`x-default`). Yeni dil eklenirse yeni klasör açılır, eskiler değişmez.

## Canlıya geçiş sırası

1. Alan adını **şirket adına** satın alın. Otomatik yenilemeyi açın.
2. Vercel → `coskunpartners` projesi → Settings → Domains: `coskunpartnersglobal.com` ve `www.coskunpartnersglobal.com` ekleyin. `www` için "Redirect to coskunpartnersglobal.com" seçin.
3. Vercel'in gösterdiği DNS kayıtlarını alan adı panelinde girin.
4. Açıldığını kontrol edin. **Alan adı bağlanınca site herkese açılır ve aranabilir olur**; `noindex` yalnızca vercel.app adresindedir.
5. Google Search Console ve Yandex Webmaster'da yeni alan adını ekleyin, `https://coskunpartnersglobal.com/sitemap.xml` gönderin.
6. Eski siteyi yönlendirin (aşağıda).
7. `npm run indexnow -- --send`

## Eski site: coskunpartners.com.tr

**Alan adını ve e-posta hizmetini kapatmayın.** bora@ ve ismet@ adresleri bu alan adında çalışıyor.

Yeni site açıldıktan sonra eski hosting'de `.htaccess` dosyasının en üstüne ekleyin. E-postayı etkilemez:

```apache
RewriteEngine On
RewriteCond %{HTTP_HOST} ^(www\.)?coskunpartners\.com\.tr$ [NC]
RewriteRule ^hakkimizda/?$ https://coskunpartnersglobal.com/tr/hakkimizda/ [R=301,L]
RewriteCond %{HTTP_HOST} ^(www\.)?coskunpartners\.com\.tr$ [NC]
RewriteRule ^fuarcilik/?$ https://coskunpartnersglobal.com/tr/fuarcilik/ [R=301,L]
RewriteCond %{HTTP_HOST} ^(www\.)?coskunpartners\.com\.tr$ [NC]
RewriteRule ^rusya-danismanlik/?$ https://coskunpartnersglobal.com/tr/rusya-danismanlik/ [R=301,L]
RewriteCond %{HTTP_HOST} ^(www\.)?coskunpartners\.com\.tr$ [NC]
RewriteRule ^(iletisim|form)/?$ https://coskunpartnersglobal.com/tr/iletisim/ [R=301,L]
RewriteCond %{HTTP_HOST} ^(www\.)?coskunpartners\.com\.tr$ [NC]
RewriteCond %{REQUEST_URI} !^/(\.well-known|wp-admin|wp-login)
RewriteRule ^ https://coskunpartnersglobal.com/tr/ [R=301,L]
```

Google Search Console'da eski site için **Adres değişikliği** aracını kullanın. Yönlendirmeleri en az bir yıl açık tutun.
