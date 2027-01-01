# SEO, GEO ve AEO planı

- **SEO:** Google ve Yandex sonuçlarında çıkmak
- **GEO:** ChatGPT, Gemini, Alice gibi araçların cevaplarında kaynak olmak
- **AEO:** Soruya doğrudan verilen kısa cevapta yer almak

## Öncelik sırası
1. **Fuar hizmetleri:** organizasyon, stant, tercüman, otel ve transfer (DMC), takvim
2. **Şirket kurma:** kuruluş, genel müdür, muhasebe, belge, Chestny Znak
3. **Global Trading:** korunur, menüde ve ana sayfada üçüncü sıradadır

## Hangi sayfa hangi aramayı hedefler?
Her arama için tek sayfa vardır. Aynı konuda ikinci sayfa açılmamalıdır.

| Sayfa (Türkçe) | Ana arama | İngilizce karşılığı |
|---|---|---|
| / | rusya fuar organizasyonu ve şirket kurma | moscow trade fairs and company formation |
| /fuarcilik/ | rusya fuar organizasyonu | russia trade fair services |
| /moskova-fuar-stant-kurulumu/ | moskova fuar standı | exhibition stand build moscow |
| /moskova-fuar-tercumani/ | moskova fuar tercümanı | trade fair interpreter moscow |
| /moskova-fuar-otel-transfer/ | moskova fuar otel transfer, moskova dmc | moscow dmc |
| /moskova-fuar-takvimi-2027/ | moskova fuarları 2027 | moscow trade fair calendar 2027 |
| /rusyada-sirket-kurma/ | rusya'da şirket kurma | company registration russia |
| /rusyada-sirket-muhasebe-vergi/ | rusya şirket muhasebe vergi | russian company accounting |
| /rusya-urun-sertifikasyonu/ | sgr belgesi, eac belgesi | eac sgr certification |
| /eylul-fuari-sgr-takvimi/ | sgr ne kadar sürer | sgr timeline |
| /chestny-znak/ | chestny znak nedir | chestny znak labelling |
| /sirket-kurmadan-rusyada-satis/ | şirket kurmadan rusya'da satış | sell in russia without a company |

Arama hacimleri ölçülmedi. Canlıya geçince Search Console ve Yandex Webmaster verisiyle güncellenecek.

## Yazım kuralları
- Sayfada tek H1 bulunur ve ana aramayı içerir.
- H2'ler müşterinin sorduğu soru gibi yazılır; cevap hemen altındaki ilk cümlededir.
- Giriş paragrafı tek başına okunduğunda soruyu yanıtlar.
- Tarih ve rakamın yanında son kontrol günü bulunur.
- Doğrulanmamış süre, fiyat, indirim ve referans yazılmaz.

## Teknik altyapı
| Parça | Amaç |
|---|---|
| Schema: Organization, Service, FAQ, Breadcrumb, Article, Event | Arama motorunun sayfayı doğru anlaması |
| hreflang ve canonical | Doğru ülkeye doğru dil |
| `/llms.txt`, `/llms-full.txt` | Yapay zekâ araçları için site özeti |
| `/md/{dil}/{sayfa}.md` | Kurumsal sayfaların sade metin kopyası. Arama sonuçlarına girmez |
| `check.mjs` | Tek H1, benzersiz başlık, kırık bağlantı, sitemap kontrolü |

`llms.txt` ve `.md` dosyaları yardımcıdır; sıralama veya alıntılanma garantisi vermez.

## Aylık bakım
1. Fuar tarihlerini organizatör sitelerinden kontrol edin: `src/content/fair-pages.mjs` (hem `fairs` listesi hem sayfa metni).
2. Search Console ve Webmaster'da gösterim alıp tıklanmayan sayfaların başlığını düzeltin.
3. Gelen gerçek müşteri sorularından ikisini ilgili sayfanın soru bölümüne ekleyin.
4. Yapay zekâ araçlarına beş ana soruyu sorup firmanın geçip geçmediğini not edin.
