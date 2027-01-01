# Yandex kurulumu

Site canlı alan adına geçtikten sonra yapılır. Hepsi ücretsizdir.

## 1. Yandex Webmaster
1. webmaster.yandex.com adresinde hesap açın ve siteyi ekleyin.
2. Doğrulama için **Meta etiketi** seçeneğini seçin, `content="..."` içindeki kodu kopyalayın.
3. Kodu `site.config.mjs` içindeki `yandexVerification` alanına yazın ve siteyi yayınlayın.
4. Yandex'te **Doğrula** düğmesine basın.
5. Sitemap bölümüne `https://www.coskunpartners.com.tr/sitemap.xml` ekleyin.
6. Bölge (regionality) ayarında Moskova'yı seçin. Ofis adresi iletişim sayfasında bulunduğu için kanıt olarak o sayfayı gösterin.

## 2. Yandex Business (harita kaydı)
1. business.yandex.com adresinde firmayı ekleyin veya mevcut kaydı sahiplenin.
2. Ad, adres, telefon ve saatleri siteyle birebir aynı yazın.
3. Gerçek ofis ve ekip fotoğrafı ekleyin. Yorumları yalnızca gerçek müşterilerden isteyin.

## 3. Sayfaları bildirme
```bash
npm run build
```
```bash
npm run indexnow -- --send
```
Komut, yeni site canlı alan adında değilse kendisi durur.

## 4. Yandex Metrica
Şimdilik kurulu değildir. Ziyaretçi çerezi kullandığı için önce çerez onay penceresi ve gizlilik metni güncellemesi gerekir.

## 5. Yandex'te öne çıkmak için
- Rusça sayfaları ana dili Rusça olan biri okumalı.
- Her ay bir Rusça rehber eklemek, aynı metni çoğaltmaktan daha etkilidir.
- Rusça arama hacimleri için Yandex Wordstat kullanılır (wordstat.yandex.com).
