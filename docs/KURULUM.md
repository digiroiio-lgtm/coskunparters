# Formlar nereye gidiyor?

Türkçe ve İngilizce sayfalardaki dört form (iletişim, kısa form, teklif, tedarikçi) **Formspree** ile e-posta olarak gelir. Ayar: `site.config.mjs`, `formspree`.

- Ücretsiz plan: bütün formlar için ayda 50 gönderim, 30 gün arşiv, en çok 2 bildirim adresi, dosya yok. Kota dolarsa form WhatsApp ve e-posta seçeneği gösterir.
- Rusça formlar bilerek kapalıdır: Rusya kişisel verinin önce Rusya'da saklanmasını ister. Avukat onaylarsa `langs` listesine `'ru'` ekleyin ve Rusça gizlilik metnini güncelleyin.
- Silme talebi gelirse Formspree panelindeki kaydı da silin.

Aşağıdaki kendi veri tabanımız şu an kullanılmıyor. Kurulursa `formApi: true` yapın ve `formspree.langs` listesini boşaltın.

# Global Trading kurulumu

Veritabanı bağlanana kadar teklif formu kayıt yapmaz; ziyaretçiye bunu açıkça söyler ve WhatsApp / e-posta seçeneği sunar.

## 1. Veritabanı (zorunlu)
1. Vercel'de `coskunpartners` projesini açın.
2. **Storage → Create Database → Neon (Postgres)** seçin. Bölge olarak Frankfurt önerilir.
3. Projeye bağlayın. Vercel `DATABASE_URL` değişkenini kendisi ekler.

## 2. Ortam değişkenleri
**Settings → Environment Variables** bölümüne ekleyin:

| Ad | Ne işe yarar? | Zorunlu mu? |
|---|---|---|
| `DATABASE_URL` | Veritabanı bağlantısı (1. adımda otomatik gelir) | Evet |
| `ADMIN_SETUP_TOKEN` | İlk yöneticiyi oluşturmak için en az 16 karakterlik gizli kod | Evet |
| `RESEND_API_KEY` | E-posta gönderimi | Bildirim için |
| `MAIL_FROM` | Gönderen, örn. `Coskun Partners <trade@coskunpartners.com.tr>` (alan adı Resend'de doğrulanmalı) | Bildirim için |
| `MAIL_TO` | Yeni taleplerin gideceği adresler, virgülle | Bildirim için |
| `DEPLOY_HOOK_URL` | Paneldeki "Siteyi güncelle" düğmesi (Settings → Git → Deploy Hooks) | Önerilir |

## 3. Yeniden yayınlama
**Deployments → Redeploy**. Tablolar ve 62 ürün kaydı otomatik oluşur; mevcut kayıtların üzerine yazılmaz.

## 4. İlk yönetici
1. `/admin/#kurulum` adresini açın.
2. Kurulum kodunu, adınızı, e-postanızı ve en az 12 karakterlik şifreyi girin.
3. Sonra `ADMIN_SETUP_TOKEN` değişkenini silebilirsiniz.

## Roller
| Rol | Yapabildikleri |
|---|---|
| Yönetici | Her şey, kullanıcı yönetimi, kişisel veri silme |
| Ticaret sorumlusu | Fırsat, üretici ve ürün bilgisi, kur |
| Uygunluk sorumlusu | Uygunluk onayı, üretici doğrulama, ürün yayını |
| İzleyici | Yalnızca görüntüleme |

## Sistemin zorladığı kurallar
- 16 uygunluk kontrolü onaylanmadan fırsat "Teklif hazırlığı" aşamasına geçmez. Onay için kanıt yazılması gerekir.
- Alıcı, tedarikçi, ürün, varış, menşe, transit veya ödeyen taraf değişirse onaylar sıfırlanır.
- Beyan edilen menşe üretim ülkesinden farklıysa fırsat ilerlemez; yönetici dahil kimse bu engeli aşamaz. Transit geçiş veya yeniden faturalama menşeyi değiştirmez.
- "Sözleşme" ve sonrası için tedarikçinin yazılı yetkisi kayıtlı olmalıdır.
- Kilitli ürünler (metal alt ürünleri, endüstriyel, medikal, petrol sahası) uygunluk rolü kilidi açmadan yayınlanamaz.
- "Doğrulanmış" ürün için yetkili tedarikçi gerekir.
- Farklı para birimleri kur girilmeden toplanmaz; kurun kaynağı ve tarihi saklanır.

## Yeni dil eklemek
1. `src/content/xx.mjs` dosyasını oluşturun (Arapça için `dir: 'rtl'`).
2. `src/gt/text.mjs` ve `src/gt/catalog.mjs` içine aynı dil anahtarını ekleyin.
3. `build.mjs` içindeki `langs` ve `check.mjs` içindeki dil klasörü kuralı ekleyin. Adresler, hreflang ve sitemap kendiliğinden oluşur.

## Kapsam dışında kalanlar
- Yaptırım taraması otomatik değildir; panelde elle kaydedilir.
- Yandex Metrica da aynı onaya bağlıdır (`metrika`). Hedef adları: `docs/YANDEX.md`.
- Google Analytics Rusça sayfalarda kapalıdır (`ga4Langs`). Avukat onaylarsa `'ru'` ekleyin ve `ru.mjs` içindeki onay ile gizlilik metnini geri alın.
- GA4 kuruludur (`site.config.mjs` içindeki `ga4`). Yalnızca ziyaretçi çerezleri kabul ederse ve canlı alan adında çalışır; kod `src/assets/ga.js` dosyasındadır.
- Rusya'daki kişilerin verisi için 152-FZ, Türkiye için KVKK değerlendirmesi hukukçuyla yapılmalıdır.

## WhatsApp: kime ve hangi mesajla?

- **Kime:** sitenin dili belirler. Türkçe ve İngilizce sayfalar Bora'ya, Rusça sayfalar İsmet'e gider. Kural `site.config.mjs` içindeki `route` satırındadır; numaralar hemen altındaki `people` satırındadır. "Arayın" butonu aynı kuralı kullanır.
- **Mesaj:** sayfa belirler. Hazır cümleler üç dilde `src/content/wa-messages.mjs` dosyasındadır. Mesajı olmayan yeni bir sayfa yayına çıkamaz; derleme hata verir.
- E-posta iki ortağa da gider; ilk sırada dilin sorumlusu olur.
