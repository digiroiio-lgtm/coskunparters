# Yandex görünürlük planı

Rusça sayfalarda öncelik Yandex, Türkçe ve İngilizce sayfalarda Google'dır.

## Sitede hazır olanlar

| Konu | Durum |
|---|---|
| Rusça adres, başlık, açıklama, H1 ve H2 | Her sayfada ayrı yazıldı, çeviri kopyası değil |
| Organizasyon bilgisi | Her sayfanın altında görünür adres, telefon ve e-posta; schema.org microdata ile işaretli. Ayrıca JSON-LD var |
| `robots.txt` | Yandex için ayrı bölüm ve `Clean-param`: reklam etiketli adresler kopya sayfa sayılmaz |
| Sitemap | Rusça sayfalar ayrı dosyalarda: `sitemap-ru-services.xml`, `-guides`, `-company`, `-trade`, `-industries`, `-products` |
| IndexNow | Anahtar ve gönderim komutu hazır |
| Doğrulama kodu alanı | `site.config.mjs` → `yandexVerification` |

## Canlıya geçince yapılacaklar

### 1. Yandex Webmaster
1. webmaster.yandex.com adresinde siteyi ekleyin.
2. **Meta etiketi** yöntemini seçin, kodu `site.config.mjs` içine yazın, siteyi yayınlayın, **Doğrula** düğmesine basın.
3. Sitemap olarak `https://coskunpartnersglobal.com/sitemap.xml` ekleyin.
4. Bölge ayarında Moskova'yı seçin, kanıt olarak `/ru/kontakty/` sayfasını gösterin.
5. GET parametreleri aracında uyarı olup olmadığına bakın. Çelişki varsa indekslemeyi yasaklayan kural geçerli olur.
6. **Alice AI görünürlüğü** aracını ayda bir kontrol edin. Yandex bu aracı Ocak 2026'da ekledi.

### 2. Yandex Business ve Haritalar
1. Firmayı ekleyin veya mevcut kaydı sahiplenin.
2. Ad, adres, telefon ve saatleri siteyle birebir aynı yazın.
3. Kategori olarak fuar organizasyonu ve iş danışmanlığı seçin.
4. Gerçek ofis ve ekip fotoğrafı ekleyin. Yorumları yalnızca gerçek müşterilerden isteyin.

### 3. Sayfaları bildirme
```bash
npm run build
```
```bash
npm run indexnow -- --send
```
Yeni site canlı alan adında değilse komut kendisi durur.

### 4. Yandex Metrica
Kuruludur (`site.config.mjs` → `metrika`). Yalnızca ziyaretçi çerezleri kabul ederse çalışır; kod `src/assets/ga.js` içindedir.
1. Hedefler → JavaScript olayı ile ekleyin: `whatsapp_click`, `phone_click`, `email_click`, `contact_form`.
2. Webvisor'u kapalı tutun: form alanlarına yazılanları kaydedebilir.
3. Yandex Webmaster'da sayacı siteye bağlayın.

### 5. Yandex Direct
Rusya'da internet reklamının işaretlenmesi ve kaydı zorunludur. Reklam başlamadan önce hesabı kimin açacağı ve kaydı kimin yapacağı netleşmelidir.

## Rusça hedef sorgular
Hacimler ölçülmedi. Wordstat'ta (wordstat.yandex.ru) Moskova bölgesi seçilerek doldurulmalı.

| Sayfa | Ana sorgu | Destek sorgular | Aylık arama |
|---|---|---|---|
| /ru/vystavki-v-rossii/ | участие в выставках в Москве | организация участия в выставке | ölçülecek |
| /ru/zastrojka-vystavochnyh-stendov-moskva/ | застройка выставочных стендов Москва | выставочный стенд под ключ | ölçülecek |
| /ru/perevodchik-na-vystavku-moskva/ | переводчик на выставку Москва | переводчик турецкого на выставку | ölçülecek |
| /ru/oteli-i-transfer-na-vystavku-moskva/ | отель рядом с Крокус Экспо | трансфер на выставку, приём делегации | ölçülecek |
| /ru/kalendar-vystavok-moskva-2027/ | выставки в Москве 2027 | календарь выставок Крокус Экспо | ölçülecek |
| /ru/registraciya-ooo/ | регистрация ООО с иностранным учредителем | открыть компанию в России иностранцу | ölçülecek |
| /ru/sertifikaciya-eac-sgr/ | СГР на импортный товар | декларация ЕАС для импорта | ölçülecek |
| /ru/markirovka-chestny-znak/ | маркировка импортных товаров | Честный знак для импортёра | ölçülecek |

## Yandex'te fark yaratanlar
1. **Ticari güven bilgisi:** Resmî unvan, INN ve OGRN iletişim sayfasında görünmeli. Bu bilgiler henüz elimizde yok.
2. **Kullanıcı davranışı:** Cevap sayfanın ilk paragrafında verilmeli; ziyaretçi aramaya geri dönmemeli.
3. **Yerel kanıt:** Moskova'daki gerçek fuar fotoğrafları ve örnek işler.
4. **Ana dil kontrolü:** Rusça sayfaları ana dili Rusça olan biri okumalı.
5. **Uzak durulacaklar:** Satın alınmış bağlantı, sahte yorum ve tıklama artırma.
