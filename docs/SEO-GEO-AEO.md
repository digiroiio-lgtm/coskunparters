# SEO, GEO ve AEO planı

- **SEO:** Google ve Yandex sonuçlarında çıkmak
- **GEO:** ChatGPT, Gemini, Alice gibi araçların cevaplarında kaynak olmak
- **AEO:** Soruya doğrudan verilen kısa cevapta yer almak

## Öncelik sırası
1. **Fuar hizmetleri:** organizasyon, stant, tercüman, transfer ve otel önerisi (DMC; otel satılmaz), takvim
2. **Şirket kurma:** kuruluş, genel müdür, muhasebe, belge, Chestny Znak
3. **Global Trading:** korunur, menüde ve ana sayfada üçüncü sıradadır

## Hangi sayfa hangi aramayı hedefler?
Her arama için tek sayfa vardır. Aynı konuda ikinci sayfa açılmamalıdır.

| Sayfa (Türkçe) | Ana arama | İngilizce karşılığı |
|---|---|---|
| / | rusya fuar organizasyonu ve şirket kurma | moscow trade fairs and company formation |
| /tr/fuarcilik/ | rusya fuar organizasyonu | russia trade fair services |
| /tr/moskova-fuar-stant-kurulumu/ | moskova fuar standı | exhibition stand build moscow |
| /tr/moskova-fuar-tercumani/ | moskova fuar tercümanı | trade fair interpreter moscow |
| /tr/moskova-fuar-otel-transfer/ | moskova fuar otel transfer, moskova dmc | moscow dmc |
| /tr/moskova-fuar-takvimi-2027/ | moskova fuarları 2027 | moscow trade fair calendar 2027 |
| /tr/rusyada-sirket-kurma/ | rusya'da şirket kurma | company registration russia |
| /tr/rusyada-sirket-muhasebe-vergi/ | rusya şirket muhasebe vergi | russian company accounting |
| /tr/rusya-urun-sertifikasyonu/ | sgr belgesi, eac belgesi | eac sgr certification |
| /tr/eylul-fuari-sgr-takvimi/ | sgr ne kadar sürer | sgr timeline |
| /tr/chestny-znak/ | chestny znak nedir | chestny znak labelling |
| /tr/sirket-kurmadan-rusyada-satis/ | şirket kurmadan rusya'da satış | sell in russia without a company |

Arama hacimleri ölçülmedi. Canlıya geçince Search Console ve Yandex Webmaster verisiyle güncellenecek.

## Yazım kuralları
- Sayfada tek H1 bulunur ve ana aramayı içerir.
- H2'ler müşterinin sorduğu soru gibi yazılır; cevap hemen altındaki ilk cümlededir.
- Giriş paragrafı tek başına okunduğunda soruyu yanıtlar.
- Tarih ve rakamın yanında son kontrol günü bulunur.
- Doğrulanmamış süre, fiyat ve indirim yazılmaz. Referans olarak yalnızca ortağın beyan ettiği iş yazılır (`src/content/refs.mjs`); sonuç rakamı ve yorum eklenmez.

## Teknik altyapı
| Parça | Amaç |
|---|---|
| Schema: Organization, Service, FAQ, Breadcrumb, Article, Event | Arama motorunun sayfayı doğru anlaması. Event yalnızca tek fuar sayfasında kullanılır, takvimde değil; bilet satmadığımız için offers yazılmaz |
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

## "Rusya'da şirket kurma" arama analizi (1 Ocak 2027, Google Türkiye, Antalya, kişiselleştirilmiş sonuç)

Aynı niyetli aramalar: rusyada şirket kurma, rusya'da şirket açma, rusya'da firma kurma. Hepsi tek sayfada karşılanır.

| Google'ın öne çıkardığı konu | Sitedeki karşılığı |
|---|---|
| OOO, AO, şube, temsilcilik farkı | Şirket kurma sayfası, yapı tablosu |
| 10.000 ruble sermaye, %100 yabancı ortak | Özet tablo |
| Adımlar ve süre | Süreli adım listesi |
| Kâr vergisi %25, KDV %22 | Vergi tablosu |
| Banka ve yaptırım kontrolü | Banka bölümü |
| Hazır şirket riski | Sık sorulan sorular |
| "Gerekli evraklar" (ilgili arama) | Ayrı rehber: /tr/rusyada-sirket-kurma-gerekli-evraklar/ |

**Farkımız:** Sonuçlarda görülen "sermayenin %50'si kayıtta, kalanı 12 ayda" bilgisi OOO için geçerli değildir. 14-FZ sayılı yasanın 16. maddesine göre tamamı en geç 4 ayda ödenir. "Rus pasaportlu müdür şart" bilgisi de genel kural değildir. Sayfada ikisi de doğru yazıldı.

**Hedeflenmeyen arama:** "Rusya'da para kazandıran işler". Arayan kişi genellikle firma değil, iş fikri arıyor.

**Reklam:** İlk sıralarda dört reklamveren var. Organik sonuç için rehber ve dış kaynaklardan gerçek bağlantı gerekir; yeni bir sitenin ilk sayfaya çıkması aylar sürebilir.

## "Moskova fuar tercümanı" arama analizi (1 Ocak 2027)

Kaynak: araç üzerinden web araması. Google Türkiye ekranı değildir; gerçek sonuç sayfası gelince güncellenmeli.

- Türkçe sonuçlarda tek bir tercüman ajansı (moskovatercuman.ru) birçok sektör yazısıyla baskın.
- Öne çıkan sorular: günlük fiyat, en az kaç saat, hostes-tercüman farkı, sektör terimleri, Crocus Expo.
- Rusça sonuçlarda çeviri büroları fiyat tablosu yayınlıyor.
- Sayfaya piyasa aralığı, en kısa süre, sektör listesi ve rezervasyon adımları eklendi. Aralık iki ajansın ilan ettiği tarifedir; müşteri kendi fiyatını verince değiştirilmeli.
- Rakibin açığı: fuar sonrası takip ve görüşme notu. Bizim ana farkımız budur.

## "Rusya fuar organizasyonu" arama analizi (1 Ocak 2027)

Kaynak: araç üzerinden web araması. Google Türkiye ekranıyla doğrulanmalı.

- Türkçe sonuçlarda ihracatçı birliklerinin **milli katılım** duyuruları ve fuar sitelerinin Türkçe sayfaları öne çıkıyor. Birlikler rakip değil, tamamlayıcıdır: stant ve nakliye onlarda, tercüman, otel ve fuar sonrası takip bizde.
- Öne çıkan sorular: milli veya bireysel katılım, maliyet, devlet desteği, hazırlık süresi.
- Rusça aramada ana ifade "участие в выставке под ключ"; ajanslar etap ve bütçe bilgisi yayınlıyor.
- Prodexpo 2027 bedeli (1.200 dolar/m² ve 540 dolar kayıt) DAİB 2026-708 sayılı sirkülerinden alındı. Her yıl güncellenmeli.
- Fırsat: milli katılım listesi açıklanan her fuar için birlik üyelerine yönelik takip ve tercüman hizmeti.

## "SGR belgesi" arama analizi (1 Ocak 2027)

Kaynak: araç üzerinden web araması ve resmî metinler (ТР ТС 021/2011 madde 24, ТР ТС 009/2011). Google Türkiye ekranıyla doğrulanmalı.

- SGR ve EAC farklı arama niyetleridir; iki ayrı sayfa var: /tr/rusya-sgr-belgesi/ ve /tr/rusya-urun-sertifikasyonu/ (EAC).
- Türkçe sonuçlarda belgelendirme firmaları baskın; "hijyen belgesi" ifadesi de aranıyor.
- **Süre düzeltildi:** resmî inceleme en çok 30 takvim günü, test 2–6 hafta. "6–8 ay" yalnızca eksik dosya veya formül değişikliği olan işler için kullanılır.
- Yabancı üretici kendi adına başvuramaz. Rakiplerin çoğu bunu açık yazmıyor.
- Kozmetik listesi (ТР ТС 009/2011 ek 12) 2024 ve 2025 kararlarıyla değişti; yayından önce belgelendirme uzmanı teyit etmeli.

## "Moskova fuar oteli / transfer" arama analizi (1 Ocak 2027)

Kaynak: araç üzerinden web araması. Google Türkiye ekranıyla doğrulanmalı.

- Türkçe sonuçlarda Türkiye merkezli **fuar turu** acenteleri baskın (uçak, otel, vize paketi). "DMC" kelimesi sonuçlarda geçmiyor; bu yüzden H1 "fuar oteli, transfer, karşılama", DMC yalnızca açıklamada.
- Ayrışma: Moskova'daki yerel ekip, kalem kalem teklif, fuar içi destek.
- E-vize bilgisi Rusya Dışişleri sitesinden doğrulandı (30/120 gün, 4 takvim günü). Ücret kaynaklarda çelişkili olduğu için yazılmadı.
- Kontrol listesi her fuar döneminden önce güncellenmeli: vize, kart, SIM kart.
- Paket tur satışı Türkiye'de seyahat acentesi belgesi gerektirebilir; satış modeli netleşmeden sitede "tur paketi" ifadesi kullanılmamalı.

## UR-GE ve ticaret heyetleri kümesi (1 Ocak 2027)

Dört sayfa, dört ayrı arama niyeti. Aynı niyete ikinci sayfa açılmaz.

| Sayfa | Hedef ifade | Bu sayfaya bağlanan diğer ifadeler |
|---|---|---|
| /tr/rusya-ticaret-heyeti-organizasyonu/ | Rusya ticaret heyeti organizasyonu | iş heyeti, sektörel heyet, alım heyeti, Moskova iş gezisi |
| /tr/rusya-urge-organizasyonu/ | Rusya UR-GE organizasyonu | UR-GE destekleri 2027, desteklenen giderler |
| /tr/moskova-b2b-gorusme-distributor-bulma/ | Rusya'da distribütör bulma | B2B, müşteri, ithalatçı, bayi bulma |
| /tr/rusya-ticaret-heyetleri-takvimi-2027/ | Rusya ticaret heyetleri 2027 | sektör + Moskova heyeti |

- Önerilen diğer konular mevcut sayfalarda: fuar, stant, tercüman, takvim, otel ve transfer, pazara giriş.
- UR-GE ile sektörel ticaret heyeti ayrı desteklerdir; metinlerde karıştırılmaz.
- Heyet takvimi haftalık kontrol edilmeli: İTHİB, İHKİB, İDMİB, BAİB, GAİB, AKİB, OAİB, UİB, İMMİB, EİB, DKİB, DAİB ve TİM duyuruları.
- UR-GE tutarları 2026 değeridir. 2027 tablosu yayımlanınca güncellenir.
- Yazılmayanlar: kaynağı doğrulanamayan heyet sonuç rakamları, hizmet fiyatı, referans ve birlik ortaklığı.

## EUDR ve hammadde menşei (1 Ocak 2027)

- Rehber: /tr/uluslararasi-ticaret/ altında "EUDR: AB'ye ahşap ve kağıt". Hedef aramalar: EUDR nedir, EUDR ahşap, EUDR kağıt ihracatı, EUDR Türkiye, Rus kerestesi AB'ye satılır mı.
- EUDR mineral veya metal kapsamaz. Metalde ayrı AB yaptırım kuralları geçerlidir: çelik (833/2014 madde 3g, girdi menşei dahil) ve işlenmemiş alüminyum (madde 3i, 7601).
- **30 Haziran 2027'de** küçük firma tarihi, **30 Aralık 2027'de** yeni eklenen ürünler için rehberi güncelleyin.

## Hammadde ön kontrolü ve ithalatçı ülkeler (1 Ocak 2027)

- Araç: `src/assets/fit.js` (kurallar), `src/gt/fit-copy.mjs` (metin ve veriler). Hedef aramalar: hammadde ithalat kuralları, commodity import regulations, Russian origin goods restrictions, aluminium importers by country.
- Kurallar 833/2014 (18 Aralık 2026) ve 765/2006 (15 Ekim 2026) metinlerinden okundu. **Her yeni AB yaptırım paketinden sonra iki metni yeniden oku, testleri çalıştır.**
- Araç hiçbir zaman "uygun" demez. Okunmamış kural "Doğrulanmadı" döner; yeni ürün veya ülke ancak yasa metni okununca eklenir.
- İthalat verisi yılda bir, UN Comtrade yeni yılı yayımlayınca güncellenir. Puan veya kârlılık tahmini eklenmez.
