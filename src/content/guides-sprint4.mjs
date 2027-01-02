// Customs cost, payment and visa guides. Checked on 1 January 2027.
// Recheck first: 35% sale of export proceeds (rule runs to 31 January 2027), e-visa length (a 45-day bill was proposed),
// temporary 15% clothing duty (to 30 September 2027), customs fee scale.
const date = '2027-01-01';
const cSrc = ['https://www.tks.ru/news/nearby/2026/10/23/0001/eaes-povyisit-poshlinyi-na-odezhdu-i-otdelnyie-vidyi-oborudovaniya-do-sentyabrya-2027-goda', 'https://alfastar-spb.com/news/tamozhennye-sbory-2027', 'https://www.alta.ru/ett/gruppa64.html', 'https://tnved-spravochnik.ru/blog/vvoz-kosmetiki-i-parfyumerii', 'https://silentium-trade.com/blog/poshlina-na-tovary-iz-kitaya'];
const pSrc = ['https://www.idmib.org.tr/bilgi-merkezi/duyuru/detay/ihracat-bedellerinin-yurda-getirilmesi-rusya-1859', 'https://tesvikakademi.com/duyurular/ihracat-bedellerinin-tcmbye-satisinda-yuzde-35-orani-31-ocak-2027ye-kadar-uzatildi', 'https://mgutu.ru/media/buhuchet/valyutnyj-kontrol', 'https://www.sostav.ru/blogs/288076/90550'];
const vSrc = ['https://electronic-visa.kdmid.ru/', 'https://uslugi.tpprf.ru/ru/services/131952', 'https://www.taksimvize.net/ulke/rusya-vizesi', 'https://rusyada.net/rusya-vize'];
const C = (p) => ({ guide: true, date, src: cSrc, related: ['consulting', 'cert', 'warehouse'], ...p });
const P = (p) => ({ guide: true, date, src: pSrc, related: ['consulting', 'company', 'b2b'], ...p });
const V = (p) => ({ guide: true, date, src: vSrc, related: ['fairs', 'dmc', 'interp', 'stand'], ...p });

export default {
  tr: {
    gCustoms: C({ slug: 'rusya-gumruk-vergisi-kdv', nav: 'Gümrük vergisi ve KDV', short: 'Rusya gümrük vergisi ve KDV hesabı', blurb: 'Ürüne göre vergi, gümrük harcı ve örnek hesap.',
      title: 'Rusya Gümrük Vergisi 2027: Oranlar, KDV ve Hesaplama', desc: 'Rusya’ya ithalatta gümrük vergisi, %22 KDV ve gümrük harcı nasıl hesaplanır? Giyim, ayakkabı, mobilya ve kozmetikte oranlar, rakamlı örnek.',
      h1: 'Rusya gümrük vergisi ve KDV nasıl hesaplanır?', lead: 'Rusya’ya giren malda önce gümrük vergisi, sonra malın değeri ile verginin toplamı üzerinden %22 KDV hesaplanır. Buna 1.231–73.860 ruble arasında gümrük harcı eklenir. Oranı ürünün 10 haneli kodu belirler.',
      sections: [
        { h: 'Hangi üründe gümrük vergisi ne kadar?', type: 'table', p: 'Türk ürünlerine genel indirim yok. Örnek oranlardır; kendi 10 haneli kodunuzu sevkiyattan önce kontrol edin. Son kontrol: 1 Ocak 2027.', head: ['Ürün', 'Örnek oran', 'Dikkat'], rows: [
          ['Giyim', 'Çoğu kodda %10', 'Bazı palto, takım, pantolon ve eteklerde 30 Eylül 2027’ye kadar %15 ve kg başına en az 1,5–2,25 avro'], ['Deri ayakkabı', 'Çift başına 0,8–1,5 avro', 'Model, taban ve iç uzunluğa göre değişir'], ['Ahşap mobilya', '%10', 'Bazı kodlarda kg başına ek tutar var'], ['Döşemeli koltuk', '%12,5; kg başına en az 0,44 avro', 'Ağır ve ucuz üründe asgari tutar geçerli olur'], ['Porselen sofra eşyası', 'Yaklaşık %12–12,5', '1 Nisan’dan itibaren kod da gerekir'], ['Seramik karo', '%7,5–12', 'Su emme ve boyuta göre'], ['Kozmetik', 'Çoğunlukla %6,5', 'EAC veya SGR ayrıca gerekir']] },
        { h: 'Örnek hesap: 1 milyon rublelik kozmetik', type: 'table', p: 'Gümrük değerine sınıra kadar nakliye de girer.', head: ['Kalem', 'Hesap', 'Tutar'], rows: [
          ['Gümrük değeri', 'Mal + sınıra kadar nakliye', '1.000.000 ruble'], ['Gümrük vergisi', '%6,5', '65.000 ruble'], ['KDV', '1.065.000 × %22', '234.300 ruble'], ['Gümrük harcı', '450 bin – 1,2 milyon aralığı', '4.924 ruble'], ['Toplam', 'Gümrükte ödenecek', '304.224 ruble']] },
        { h: 'Gümrük harcı ne kadar?', type: 'table', p: '2026 tarifesi. Aralık 2026 sonuna kadar 2027 için yeni tarife yayımlanmamıştı.', head: ['Beyannamedeki mal değeri', 'Harç'], rows: [
          ['200.000 rubleye kadar', '1.231 ruble'], ['200.000 – 450.000', '2.462 ruble'], ['450.000 – 1.200.000', '4.924 ruble'], ['1.200.000 – 2.700.000', '13.541 ruble'], ['2.700.000 – 4.200.000', '18.465 ruble'], ['4.200.000 – 5.500.000', '21.344 ruble'], ['5.500.000 – 10.000.000', '49.240 ruble'], ['10.000.000 üzeri', '73.860 ruble']] },
        { h: 'Maliyeti artıran hatalar', type: 'list', items: [
          ['Yanlış GTİP', 'Vergi farkı, ceza ve gecikme doğurur. Rusya’daki 10 haneli kodu ithalatçının gümrükçüsü doğrulasın.'],
          ['Düşük fatura', 'Gümrük değeri yükseltebilir ve ceza uygulayabilir. Bu yöntemle çalışmıyoruz.'],
          ['Eski oranı kullanmak', 'Vergi, beyannamenin tescil edildiği gündeki orana göre ödenir.'],
          ['Elektronik parça', 'Listedeki bazı elektroniklerde harç, değer düşük olsa da 73.860 ruble olabilir.'] ] },
        { h: 'Vergiyi kim öder?', type: 'text', p: ['FCA, FOB veya CPT satışta vergiyi genellikle Rus ithalatçı öder. DDP satışta satıcı üstlenir, ama Rusya’da bunu yapacak yasal yapı gerekir. Teslim şeklini fiyat vermeden önce seçin.', 'İthalatçı genel KDV sistemindeyse gümrükte ödediği KDV’yi sonradan indirebilir. Ayrıntılar [[gTax|vergi rehberinde]], belgeler [[gExport|ihracat rehberinde]].'] },
      ],
      faq: [['Türk malına Rusya’da gümrük indirimi var mı?', 'Genel bir indirim yok. Türkiye, 2021’de indirimli ülkeler listesinden çıkarıldı. Bazı ürünlerde normal oran zaten düşüktür.'], ['Gıda ürününde KDV %10 mu?', 'Listede yer alan bazı gıda ürünlerinde %10 uygulanır. Ürünün kodu listede değilse %22 ödenir.'], ['Numune için vergi ödenir mi?', 'Ticari numunede de gümrük işlemi gerekebilir. Değeri ve kullanım amacını gerçeğe uygun yazın.'], ['Ayakkabıda vergi neden avro olarak?', 'Bazı kodlarda oran yerine çift başına tutar belirlenmiştir. Ucuz ayakkabıda bu tutar yüzdeye göre daha ağır gelebilir.'], ['Hesabı siz yapabilir misiniz?', 'Ürün kodu, fiyat, miktar ve teslim şeklini gönderin; gümrükçüyle birlikte yaklaşık maliyeti çıkaralım.']] }),
    gPay: P({ slug: 'rusyadan-odeme-alma', nav: 'Rusya’dan ödeme alma', short: 'Rusya’dan ödeme nasıl alınır?', blurb: '180 gün kuralı, ruble ve lira, belgeler ve riskler.',
      title: 'Rusya’dan Ödeme Alma 2027: Banka, Ruble, 180 Gün', desc: 'Rusya’ya ihracatta ödeme nasıl alınır? Banka onayı, ruble ve lira seçeneği, 180 gün kuralı, %35 döviz satışı ve ödeme gelmezse yapılacaklar.',
      h1: 'Rusya’ya ihracatta ödeme nasıl alınır?', lead: 'Ödeme yolu sözleşmeden önce iki bankayla yazılı olarak doğrulanmalıdır. İhracat bedeli Türkiye’ye genel kural olarak 180 gün içinde gelmelidir. Rusya’ya ihracatta beyan dövizle yapılsa da bedelin Türk lirası olarak kabulü mümkündür.',
      sections: [
        { h: 'Hangi ödeme yöntemini seçmelisiniz?', type: 'table', head: ['Yöntem', 'Ne zaman uygun?', 'Risk'], rows: [
          ['Peşin banka havalesi', 'İlk sipariş', 'Alıcı peşin ödemek istemeyebilir'], ['Aşamalı ödeme', 'Üretimli siparişler', 'Son ödeme sevkten önce alınmalı'], ['Ruble', 'Alıcı rubleyle çalışıyorsa', 'Kur kaybı ve sınırlı banka seçeneği'], ['Türk lirası', 'Bankanız kabul ediyorsa', 'Fiyatın kura karşı korunması gerekir'], ['Akreditif', 'Büyük siparişler', 'Bu işlemi kabul eden iki banka bulmak zor olabilir'], ['Kendi Rus şirketiniz', 'Düzenli satış', 'Transfer, sözleşme ve vergi düzeni gerekir']] },
        { h: 'Sözleşmeden önce yapılacaklar', type: 'steps', items: [
          ['Bankanıza yazın', 'Alıcının adı, bankası, para birimi, ürün ve GTİP ile yazılı görüş isteyin.'],
          ['Alıcının bankasını doğrulayın', 'Rus bankanın bu ödemeyi yapabildiğini alıcı da yazılı teyit etsin.'],
          ['Belgeleri eşleştirin', 'Sözleşme, fatura ve ödeme açıklamasında ürün, firma ve tutar aynı olmalı.'],
          ['Küçük bir ödeme deneyin', 'Üretime başlamadan önce paranın hesabınıza geçtiğini görün.'],
          ['Yedek plan yazın', 'Para geri dönerse hangi bankanın ve kurun kullanılacağını sözleşmeye ekleyin.'] ] },
        { h: 'Türkiye’de ihracat bedeli kuralları', type: 'table', p: 'Son kontrol: 1 Ocak 2027. %35 kuralının süresi 31 Ocak’ta doluyor; yeni duyuruyu bankanızdan sorun.', head: ['Konu', 'Kural'], rows: [
          ['Süre', 'Fiilî ihracattan sonra en çok 180 gün'], ['Uzun vadeli satış', 'Vade bitiminden sonra en çok 90 gün; sözleşme bankaya verilir'], ['Banka belgesi', 'İhracat Bedeli Kabul Belgesi (İBKB)'], ['Döviz satışı', 'En az %35’i, 31 Ocak 2027’ye kadar'], ['Rusya’ya özel kolaylık', 'Dövizle beyan edilen bedel Türk lirası olarak kabul edilebilir']] },
        { h: 'Ödeme gelmezse veya geri dönerse', type: 'list', items: [
          ['Nedenini yazılı isteyin', 'Bankanın ret yazısı ihracat hesabını kapatmak için gerekebilir.'],
          ['Vergi dairesine zamanında başvurun', 'Rusya’ya ihracatta ek süre istenebilir; birliklerin duyurusuna göre toplam 24 aya kadar çıkabilir.'],
          ['Sevkiyatı durdurun', 'İlk bedel gelmeden ikinci malı göndermeyin.'],
          ['Hesap değişikliğini doğrulayın', 'Yeni IBAN e-postayla gelirse bilinen telefondan arayın.'] ] },
        { h: 'Üçüncü firmadan gelen ödeme kabul edilir mi?', type: 'text', p: ['Kendiliğinden kabul etmeyin. Ödeyen firma, alıcıyla ilişkisi ve paranın kaynağı belgelenmeli; bankanız da işlemi önceden onaylamalıdır. Aksi durumda para bloke olabilir veya ihracat hesabı kapanmayabilir.', 'Nakit, kripto para veya belgesiz aracıyla ödeme önermiyoruz. Yaptırım veya banka kuralını aşmaya yönelik işlemde yer almayız.'] },
      ],
      faq: [['Hangi Türk bankası Rusya’dan ödeme kabul ediyor?', 'Herkes için geçerli bir liste yok. Karar; ürüne, alıcıya, Rus bankasına ve para birimine göre değişir. Şubeden yazılı görüş isteyin.'], ['Para neden geri dönüyor?', 'En sık nedenler yaptırım listesindeki banka, riskli ürün kodu, eksik belge ve uyuşmayan ödeme açıklamasıdır.'], ['Rubleyi nasıl liraya çeviririm?', 'Ruble hesabı açan bankanız çevirebilir. Alış kurunu ve kesintiyi fiyat vermeden önce öğrenin.'], ['Eximbank sigortası işe yarar mı?', 'Alıcı ve ülke limiti varsa alacak riskini azaltabilir. Güncel Rusya koşulunu sevkiyattan önce Eximbank’a sorun.'], ['Rusya’daki alıcı ne hazırlamalı?', 'Sözleşme ve faturayı bankasına verir. 3 milyon ruble ve üzeri ithalat sözleşmesini bankaya kaydettirir.']] }),
    gVisa: V({ slug: 'rusya-is-vizesi-fuar', nav: 'İş ve fuar vizesi', short: 'Fuar ve iş seyahati için Rusya vizesi', blurb: 'E-vize, ticari vize ve stant ekibi için doğru seçenek.',
      title: 'Rusya İş Vizesi 2027: Fuar, E-Vize ve Ticari Vize', desc: 'Moskova’daki fuar veya iş görüşmesi için hangi Rusya vizesi gerekir? 30 günlük e-vize, ticari vize, yeşil pasaport, stant ekibi ve adres kaydı.',
      h1: 'Fuar ve iş seyahati için hangi Rusya vizesi gerekir?', lead: 'Bordo pasaportlu Türk vatandaşı fuar veya iş görüşmesi için e-vize alabilir. E-vize tek girişlidir, 30 güne kadar kalış sağlar ve davetiye istemez. Çalışma, stant kurma veya uzun kalış için bu vize uygun olmayabilir.',
      sections: [
        { h: 'Kim hangi vizeyi almalı?', type: 'table', p: 'Son karar Rus makamlarına aittir. Uçak bileti almadan önce resmî siteyi kontrol edin.', head: ['Durum', 'Uygun seçenek', 'Dikkat'], rows: [
          ['Fuar ziyareti veya alıcı görüşmesi, 30 güne kadar', 'E-vize', 'Tek giriş'], ['Yılda birkaç kez gelecek yönetici', 'Çok girişli ticari vize', 'Rus firmasından resmî davetiye gerekir'], ['Yeşil veya gri pasaport', '30 güne kadar vizesiz', '180 günde en çok 90 gün'], ['Stant kuran işçi veya teknisyen', 'Konsolosluğa yazılı sorun', 'E-vizeyle çalışılamaz'], ['Rus şirketinde çalışacak müdür', 'Çalışma izni ve vizesi', 'Şirket kuruluşuyla birlikte planlayın']] },
        { h: 'E-vize nasıl alınır?', type: 'steps', items: [
          ['Resmî siteyi açın', 'electronic-visa.kdmid.ru adresini kullanın; benzer görünen aracı sitelere dikkat edin.'],
          ['Seyahat amacını doğru seçin', 'Fuar ve görüşme için iş ziyareti veya etkinlik seçeneğini kullanın.'],
          ['Bilgileri pasaporttan aynen yazın', 'Bir harf hatası sınırda sorun çıkarabilir.'],
          ['Fotoğraf ve konaklama bilgisini ekleyin', 'Otel adı, adresi ve telefonu istenir.'],
          ['En geç dört gün önce başvurun', 'Sonuç en çok 4 takvim gününde çıkar. Fuar için bir ay önce başvurmanızı öneririz.'],
          ['Giriş noktasını kontrol edin', 'E-vize her sınır kapısında geçmez; havalimanınızın listede olduğuna bakın.'] ] },
        { h: 'E-vize ile ticari vize farkı', type: 'table', head: ['Konu', 'E-vize', 'Ticari vize'], rows: [
          ['Davetiye', 'Gerekmez', 'Rusya’dan resmî davetiye gerekir'], ['Giriş', 'Bir kez', 'Bir, iki veya çok giriş'], ['Kalış', 'En çok 30 gün', 'Vizeye göre; çok girişlide 180 günde 90 gün'], ['Geçerlilik', 'Düzenlendikten sonra 120 gün', '1 yıla kadar'], ['Hazırlık', '4 takvim günü', 'Davetiyeyle birlikte birkaç hafta ayırın'], ['Uzatma', 'Yok', 'Sınırlı durumlarda']] },
        { h: 'Rusya’ya vardıktan sonra', type: 'list', items: [
          ['Adres kaydı', '7 iş gününden uzun kalışta gerekir. Otel genellikle yapar; kiralık dairede ev sahibiyle konuşun.'],
          ['Göç kartı', 'Girişte verilen kartı ve kayıt belgesini çıkışa kadar saklayın.'],
          ['Para', 'Türkiye’de verilen Visa ve Mastercard çalışmaz. Nakit ve önceden ödenmiş otel planlayın.'],
          ['Sigorta', 'Rusya’da geçerli seyahat sağlık sigortası yaptırın.'] ] },
        { h: 'Fuar ekibini nasıl planlamalısınız?', type: 'text', p: ['Satış ekibi için vize işlemini fuardan en az bir ay önce bitirin. Stant kurulumu ve sökümü için Moskova’daki yetkili ekibi kullanmak vize riskini azaltır. Ayrıntılar [[stand|stant hizmetinde]].', 'Biz davet, transfer ve görüşme programını düzenler, otel öneririz; vize kararı veremeyiz. [[dmc|Karşılama ve otel]] sayfamızdan planlamaya başlayabilirsiniz.'] },
      ],
      faq: [['E-vizeyle fuarda kendi standımda durabilir miyim?', 'E-vize iş ziyareti ve ekonomik etkinliği kapsar. Yaptığınız iş çalışma sayılabilecekse, örneğin kurulum veya yerinde satış, konsolosluktan yazılı görüş alın.'], ['E-vize ücreti ne kadar?', 'Tutar başvuru sırasında resmî sitede görünür. 2026 sonbaharında arttı; aracı sitelerin yüksek bedelini resmî ücretle karıştırmayın.'], ['30 gün yetmezse uzatabilir miyim?', 'Hayır. Çıkış yapmanız ve uygun başka bir vize almanız gerekir. Süreyi 45 güne çıkaran bir öneri var, ama yürürlükte değil.'], ['Davetiyeyi siz verebilir misiniz?', 'Ticari ziyaretin amacı ve programı uygunsa süreci Rusya’daki yetkili kuruluşla yürütürüz. Önce tarih ve ziyaret nedenini gönderin.'], ['Crocus Expo’ya gelen her çalışan ayrı başvurmalı mı?', 'Evet. Vize kişiye özeldir; aynı firmadan gelen herkes ayrı başvurur.']] }),
  },

  en: {
    gCustoms: C({ slug: 'russia-import-duty-vat', nav: 'Import duty and VAT', short: 'Russian import duty and VAT calculation', blurb: 'Duty by product, customs fee and a worked example.',
      title: 'Russia Import Duty and VAT 2027: Rates, Calculation', desc: 'How to calculate Russian import duty, 22% VAT and the customs fee. Example rates for clothing, footwear, furniture, tiles and cosmetics, with numbers.',
      h1: 'How to calculate Russian import duty and VAT', lead: 'Russia first charges customs duty and then 22% VAT on the goods value plus duty. A customs fee of RUB 1,231–73,860 is added. The 10-digit product code decides the rate.',
      sections: [
        { h: 'How much duty applies to each product?', type: 'table', p: 'Example rates without a country preference. Check your own 10-digit code before shipment. Last checked: 1 January 2027.', head: ['Product', 'Example rate', 'Note'], rows: [
          ['Clothing', '10% for many codes', 'Some coats, suits, trousers and skirts: 15% and at least EUR 1.5–2.25/kg until 30 September 2027'], ['Leather footwear', 'EUR 0.8–1.5 per pair', 'Depends on model, sole and size'], ['Wooden furniture', '10%', 'Some codes add an amount per kg'], ['Upholstered seats', '12.5%, at least EUR 0.44/kg', 'The minimum applies to heavy, low-priced goods'], ['Porcelain tableware', 'About 12–12.5%', 'Codes are also needed from 1 April'], ['Ceramic tiles', '7.5–12%', 'Depends on absorption and size'], ['Cosmetics', 'Mostly 6.5%', 'EAC or SGR is also needed']] },
        { h: 'Example: cosmetics worth RUB 1 million', type: 'table', p: 'Customs value also includes freight to the border.', head: ['Item', 'Calculation', 'Amount'], rows: [
          ['Customs value', 'Goods + freight to the border', 'RUB 1,000,000'], ['Customs duty', '6.5%', 'RUB 65,000'], ['VAT', '1,065,000 × 22%', 'RUB 234,300'], ['Customs fee', 'Band from 450,000 to 1.2 million', 'RUB 4,924'], ['Total', 'Payable at customs', 'RUB 304,224']] },
        { h: 'How much is the customs fee?', type: 'table', p: 'The 2026 scale. No new scale for 2027 had been published by late December 2026.', head: ['Goods value in the declaration', 'Fee'], rows: [
          ['Up to RUB 200,000', 'RUB 1,231'], ['200,000 – 450,000', 'RUB 2,462'], ['450,000 – 1,200,000', 'RUB 4,924'], ['1,200,000 – 2,700,000', 'RUB 13,541'], ['2,700,000 – 4,200,000', 'RUB 18,465'], ['4,200,000 – 5,500,000', 'RUB 21,344'], ['5,500,000 – 10,000,000', 'RUB 49,240'], ['Above 10,000,000', 'RUB 73,860']] },
        { h: 'Mistakes that increase the cost', type: 'list', items: [
          ['Wrong product code', 'It causes extra duty, fines and delay. Ask the importer’s broker to confirm it.'],
          ['Undervalued invoice', 'Customs can raise the value and impose a fine. We do not work this way.'],
          ['Using an old rate', 'The rate on the day the declaration is registered applies.'],
          ['Electronics on a special list', 'The fee can be RUB 73,860 even for a low-value shipment.'] ] },
        { h: 'Who pays the tax?', type: 'text', p: ['Under FCA, FOB or CPT the Russian importer usually pays. Under DDP the seller takes it on, but needs a legal structure in Russia. Choose the delivery term before you quote.', 'An importer under the general VAT regime can usually deduct import VAT later. See the [[gTax|tax guide]] and the [[gExport|export guide]].'] },
      ],
      faq: [['Does my country get a lower duty?', 'It depends on origin and agreements. Türkiye, China and India have no general reduction today; some developing countries do.'], ['When is VAT 10%?', 'For listed foods, children’s goods and medical products. If the code is not listed, 22% applies.'], ['Do samples attract duty?', 'Commercial samples can need customs clearance. Declare the real value and purpose.'], ['Why is footwear duty in euros?', 'Some codes use an amount per pair instead of a percentage. This weighs more on low-priced shoes.'], ['Can you prepare an estimate?', 'Yes. Send the code, price, quantity and delivery term, and we will work out an approximate cost with a broker.']] }),
    gPay: P({ slug: 'receive-payment-from-russia', nav: 'Payment from Russia', short: 'How to receive payment from Russia', blurb: 'Bank approval, currencies, documents and risks.',
      title: 'How to Receive Payment From Russia 2027: Banks, Rules', desc: 'How exporters receive payment from Russia: bank confirmation, currency choice, documents, returned transfers and third-party payments, with safe steps.',
      h1: 'How to receive payment from a Russian buyer', lead: 'Confirm the payment route in writing with both banks before you sign. There is no bank that accepts every payment from Russia: the decision depends on the product, buyer, sending bank and currency.',
      sections: [
        { h: 'Which payment method should you choose?', type: 'table', head: ['Method', 'When does it fit?', 'Risk'], rows: [
          ['Advance bank transfer', 'First order', 'The buyer may not agree'], ['Staged payment', 'Made-to-order goods', 'Collect the last part before shipment'], ['Roubles', 'If your bank accepts them', 'Exchange loss and fewer banks'], ['Your local currency', 'If both banks support it', 'The price needs protection'], ['Letter of credit', 'Large orders', 'It can be hard to find two willing banks'], ['Your own Russian company', 'Regular sales', 'Transfers need contracts and tax planning']] },
        { h: 'What should you do before signing?', type: 'steps', items: [
          ['Write to your bank', 'Give the buyer, its bank, currency, product and HS code, and ask for a written answer.'],
          ['Confirm the buyer’s bank', 'The buyer should confirm that its bank can send this payment.'],
          ['Match the documents', 'Product, company and amount must be the same in contract, invoice and payment details.'],
          ['Test a small payment', 'See the money in your account before production starts.'],
          ['Agree a backup', 'Write what happens to price and deadline if a transfer is returned.'] ] },
        { h: 'Which rules should you check?', type: 'table', p: 'Rules differ by country. The Turkish figures are an example checked on 1 January 2027.', head: ['Point', 'Rule'], rows: [
          ['Sanctions', 'Check buyer, owners, banks, product and end user under your home-country law'], ['Deadline in Türkiye', 'Export proceeds normally arrive within 180 days'], ['Long credit in Türkiye', 'Within 90 days after the agreed due date'], ['Currency sale in Türkiye', 'At least 35%, rule valid to 31 January 2027'], ['Registration in Russia', 'Import contracts of RUB 3 million or more are registered with the buyer’s bank']] },
        { h: 'If a payment is late or returned', type: 'list', items: [
          ['Ask for the reason in writing', 'You may need it for your bank or tax office.'],
          ['Stop the next shipment', 'Do not send more goods before the first payment arrives.'],
          ['Correct the documents', 'A wrong description or company name is a common reason.'],
          ['Verify new bank details', 'If a new account arrives by email, call a known number.'] ] },
        { h: 'Can another company pay for the buyer?', type: 'text', p: ['Do not accept this automatically. The payer, its link to the buyer and the source of funds must be documented, and your bank must approve in advance. Otherwise the money may be blocked.', 'We do not recommend cash, crypto or undocumented intermediaries, and we do not take part in transactions meant to avoid sanctions or bank rules.'] },
      ],
      faq: [['Which banks accept payments from Russia?', 'There is no list that works for everyone. Ask your bank about the exact buyer, product and sending bank.'], ['Why are transfers returned?', 'Common reasons are a sanctioned bank, a sensitive product code, missing papers or mismatched details.'], ['Should I accept roubles?', 'Only if your bank can receive and convert them. Ask for the rate and fee before you quote.'], ['How much advance payment should I ask for?', 'For a first custom order, at least enough to cover production and return risk. The rest should arrive before shipment.'], ['What does the Russian buyer prepare?', 'The contract and invoice for its bank, and contract registration at RUB 3 million or more.']] }),
    gVisa: V({ slug: 'russia-business-visa-trade-fair', nav: 'Business and fair visa', short: 'Russian visa for a fair or business trip', blurb: 'E-visa, business visa and the right option for stand staff.',
      title: 'Russia Business Visa 2027: Trade Fairs and E-Visa', desc: 'Which Russian visa do you need for a Moscow trade fair or meeting? The 30-day e-visa, business visa, stand builders, registration and travel steps.',
      h1: 'Which Russian visa do you need for a trade fair or business trip?', lead: 'Citizens of more than 60 countries can use an e-visa for a fair visit or meeting. It allows one entry and up to 30 days, without an invitation. It is not suitable for employment, and building a stand may count as work.',
      sections: [
        { h: 'Who needs which visa?', type: 'table', p: 'The Russian authorities decide. Check the official site before buying a ticket.', head: ['Situation', 'Suitable option', 'Note'], rows: [
          ['Fair visit or buyer meeting, up to 30 days', 'E-visa, if your country is listed', 'One entry'], ['Manager visiting several times a year', 'Multiple-entry business visa', 'Official invitation from Russia needed'], ['Citizen of a country not on the e-visa list', 'Consular visa', 'For example USA, UK and Canada'], ['Stand builder or technician', 'Ask the consulate in writing', 'You cannot work on an e-visa'], ['Director employed by a Russian company', 'Work permit and work visa', 'Plan together with company formation']] },
        { h: 'How do you apply for an e-visa?', type: 'steps', items: [
          ['Open the official site', 'Use electronic-visa.kdmid.ru and watch out for lookalike sites.'],
          ['Choose the right purpose', 'Select business visit or event for a fair or meeting.'],
          ['Copy passport data exactly', 'One wrong letter can cause a problem at the border.'],
          ['Add a photo and accommodation', 'The hotel name, address and phone are requested.'],
          ['Apply at least four days ahead', 'The decision takes up to 4 calendar days. For a fair we suggest a month.'],
          ['Check the border point', 'E-visas are valid only at listed crossing points.'] ] },
        { h: 'E-visa or business visa?', type: 'table', head: ['Point', 'E-visa', 'Business visa'], rows: [
          ['Invitation', 'Not needed', 'Official invitation from Russia'], ['Entries', 'One', 'One, two or multiple'], ['Stay', 'Up to 30 days', 'As stated; 90 in 180 days for multiple entry'], ['Validity', '120 days from issue', 'Up to 1 year'], ['Preparation', '4 calendar days', 'Allow several weeks with the invitation'], ['Extension', 'No', 'Only in limited cases']] },
        { h: 'After you arrive', type: 'list', items: [
          ['Address registration', 'Needed for stays over 7 working days. Hotels usually do it; ask the owner if you rent a flat.'],
          ['Migration card', 'Keep the card and registration slip until departure.'],
          ['Money', 'Visa and Mastercard issued abroad do not work. Plan cash and a prepaid hotel.'],
          ['Insurance', 'Buy travel medical insurance valid in Russia.'] ] },
        { h: 'How should you plan a fair team?', type: 'text', p: ['Complete visas for the sales team at least a month before the fair. Using an approved Moscow crew to build the stand reduces visa risk. See our [[stand|stand service]].', 'We arrange transfers and the meeting programme and suggest hotels, but cannot decide visas. Start with [[dmc|reception and hotel advice]].'] },
      ],
      faq: [['Can I staff my own stand on an e-visa?', 'It covers business visits and economic events. If your activity may count as work, such as building or selling on site, ask the consulate in writing.'], ['How much is an e-visa?', 'The official site shows the amount during application. It rose in autumn 2026, and intermediaries charge extra.'], ['Can I extend the 30 days?', 'No. A proposal for 45 days exists but is not in force.'], ['Can you provide a business invitation?', 'If the purpose and programme fit, we work with an authorised organisation in Russia. Send dates and reason first.'], ['Does each team member apply separately?', 'Yes. A visa is personal.']] }),
  },

  ru: {
    gCustoms: C({ slug: 'rastamozhka-tovarov-iz-turcii', nav: 'Растаможка из Турции', short: 'Растаможка товаров из Турции', blurb: 'Пошлина по товарам, НДС, сбор и пример расчёта.',
      title: 'Растаможка товаров из Турции 2027: пошлина, НДС, расчёт', desc: 'Растаможка товаров из Турции: пошлины на одежду, обувь, мебель, посуду и косметику, НДС 22%, таможенный сбор 2027 года и пример расчёта.',
      h1: 'Растаможка товаров из Турции: пошлина, НДС и расчёт', lead: 'При ввозе из Турции платят пошлину, затем НДС 22% с суммы стоимости и пошлины. Таможенный сбор составляет от 1 231 до 73 860 рублей. Ставку определяет десятизначный код ТН ВЭД.',
      sections: [
        { h: 'Какая пошлина на турецкие товары?', type: 'table', p: 'Общей льготы для Турции нет. Это примеры ставок; проверьте свой код до отгрузки. Проверено 1 января 2027 года.', head: ['Товар', 'Пример ставки', 'На что обратить внимание'], rows: [
          ['Одежда', '10% по многим кодам', 'Для части пальто, костюмов, брюк и юбок до 30 сентября 2027 года 15%, но не менее 1,5–2,25 евро/кг'], ['Кожаная обувь', '0,8–1,5 евро за пару', 'Зависит от модели, подошвы и размера'], ['Деревянная мебель', '10%', 'По некоторым кодам есть доплата за кг'], ['Мягкие сиденья', '12,5%, не менее 0,44 евро/кг', 'Минимум важен для тяжёлой недорогой мебели'], ['Фарфоровая посуда', 'Около 12–12,5%', 'С 1 апреля нужна маркировка'], ['Керамическая плитка', '7,5–12%', 'Зависит от водопоглощения и размера'], ['Косметика', 'В основном 6,5%', 'Нужны ЕАС или СГР']] },
        { h: 'Пример: косметика на 1 миллион рублей', type: 'table', p: 'В таможенную стоимость входит доставка до границы.', head: ['Платёж', 'Расчёт', 'Сумма'], rows: [
          ['Таможенная стоимость', 'Товар + доставка до границы', '1 000 000 рублей'], ['Пошлина', '6,5%', '65 000 рублей'], ['НДС', '1 065 000 × 22%', '234 300 рублей'], ['Таможенный сбор', 'Диапазон 450 тыс. – 1,2 млн', '4 924 рубля'], ['Итого', 'К оплате на таможне', '304 224 рубля']] },
        { h: 'Таможенный сбор в 2027 году', type: 'table', p: 'Шкала 2026 года. До конца декабря 2026 года новых ставок не публиковали.', head: ['Стоимость товаров в декларации', 'Сбор'], rows: [
          ['До 200 000 рублей', '1 231 рубль'], ['200 000 – 450 000', '2 462 рубля'], ['450 000 – 1 200 000', '4 924 рубля'], ['1 200 000 – 2 700 000', '13 541 рубль'], ['2 700 000 – 4 200 000', '18 465 рублей'], ['4 200 000 – 5 500 000', '21 344 рубля'], ['5 500 000 – 10 000 000', '49 240 рублей'], ['Свыше 10 000 000', '73 860 рублей']] },
        { h: 'Ошибки, которые увеличивают расходы', type: 'list', items: [
          ['Неверный код ТН ВЭД', 'Доплата, штраф и задержка. Подтвердите код у таможенного представителя до производства.'],
          ['Заниженный инвойс', 'Таможня скорректирует стоимость и может оштрафовать. Мы так не работаем.'],
          ['Старая ставка', 'Важна дата регистрации декларации, а не контракта.'],
          ['Радиоэлектроника из перечня', 'Сбор может составить 73 860 рублей даже для небольшой партии.'] ] },
        { h: 'Кто платит: импортёр или турецкий поставщик?', type: 'text', p: ['При FCA, FOB или CPT платежи обычно вносит российский импортёр. При DDP их берёт на себя поставщик, но ему нужна законная схема в России. Договоритесь об условиях до цены.', 'На общей системе налогообложения ввозной НДС обычно можно принять к вычету. Подробнее — [[gTax|налоги ООО]], документы — [[gExport|импорт из Турции]].'] },
      ],
      faq: [['Есть ли льготная пошлина для Турции?', 'Общей льготы нет: Турцию исключили из перечня преференций в 2021 году.'], ['Когда применяется НДС 10%?', 'Для продуктов, детских и медицинских товаров из утверждённых перечней. Проверьте код.'], ['Можно ли оформить образцы без пошлины?', 'Зависит от стоимости и назначения. Укажите реальные данные и заранее спросите таможенного представителя.'], ['Почему пошлина на обувь в евро?', 'Для части кодов установлена сумма за пару. Для дешёвой обуви она может оказаться существенной.'], ['Поможете посчитать партию?', 'Да. Пришлите код, цену, количество и условия поставки. Расчёт подготовим вместе с таможенным представителем.']] }),
    gPay: P({ slug: 'oplata-postavshchiku-v-turciyu', nav: 'Оплата в Турцию', short: 'Как оплатить поставщику в Турции', blurb: 'Банки, документы, валютный контроль и возврат платежа.',
      title: 'Оплата поставщику в Турцию 2027: банк, документы, риски', desc: 'Как оплатить товар поставщику в Турции: подтверждение двух банков, документы, валютный контроль от 3 млн рублей, возврат платежа и платёжный агент.',
      h1: 'Как оплатить товар поставщику в Турции', lead: 'До контракта получите письменное подтверждение двух банков: своего и турецкого. Банка, который принимает любой платёж, нет. Импортный контракт от 3 миллионов рублей нужно поставить на учёт.',
      sections: [
        { h: 'Какой способ оплаты выбрать?', type: 'table', head: ['Способ', 'Когда подходит', 'Риск'], rows: [
          ['Прямой перевод', 'Оба банка подтвердили платёж', 'Возврат или долгая проверка'], ['Оплата частями', 'Товар производят под заказ', 'Остаток платите после проверки партии'], ['Рубли', 'Поставщик и его банк согласны', 'Банков мало, курс может быть невыгодным'], ['Турецкие лиры', 'Банки работают с этой валютой', 'Цена меняется вместе с курсом'], ['Аккредитив', 'Крупная сделка', 'Трудно найти два готовых банка'], ['Платёжный агент', 'Прямой платёж невозможен', 'Нужны проверка агента, договор и согласие вашего банка']] },
        { h: 'Что сделать до первого платежа?', type: 'steps', items: [
          ['Запросите свой банк', 'Укажите поставщика, его банк, валюту, товар и код ТН ВЭД.'],
          ['Попросите подтверждение поставщика', 'Турецкий банк должен знать отправителя и назначение.'],
          ['Сверьте документы', 'Название товара, компания и сумма совпадают в контракте, инвойсе и платеже.'],
          ['Сделайте небольшой перевод', 'Дождитесь зачисления до запуска производства.'],
          ['Запишите план на случай возврата', 'Кто несёт комиссию и курсовую разницу, как меняется срок.'] ] },
        { h: 'Что проверяет валютный контроль?', type: 'table', p: 'Проверено 1 января 2027 года. Требования своего банка уточните отдельно.', head: ['Вопрос', 'Правило'], rows: [
          ['Постановка на учёт', 'Импортный контракт от 3 млн рублей'], ['Валюта', 'Правило действует и при оплате в рублях'], ['Документы', 'Контракт, инвойс, декларация и подтверждающие документы'], ['Срок поставки', 'Укажите его в контракте; при изменении оформите соглашение'], ['Справка о документах', 'Обычно 15 рабочих дней; срок сверьте с банком']] },
        { h: 'Если платёж завис или вернулся', type: 'list', items: [
          ['Запросите причину письменно', 'Так проще исправить документы и доказать срок.'],
          ['Предупредите поставщика', 'Покажите подтверждение отправки и согласуйте новую дату.'],
          ['Исправьте расхождения', 'Часто мешают код товара, описание или адрес.'],
          ['Проверьте новые реквизиты', 'Если счёт изменился, позвоните по известному номеру.'] ] },
        { h: 'Можно ли платить через другую компанию?', type: 'text', p: ['Только после проверки банком и бухгалтером. Нужны договор, документы о полномочиях и отчёт агента. Иначе таможня может пересчитать стоимость, а банк — не принять документы.', 'Наличные, криптовалюту и посредников без договора мы не рекомендуем. Не участвуем в схемах для обхода санкций и банковских правил.'] },
      ],
      faq: [['Какой банк точно отправит деньги в Турцию?', 'Гарантии нет. Решение зависит от товара, поставщика, банка-получателя и валюты. Спрашивайте по конкретной сделке.'], ['Сколько идёт перевод?', 'Иногда 1–3 дня, но проверка может занять недели. Оставьте запас в графике.'], ['Сколько предоплаты просит фабрика?', 'Часто 30–50%, остальное до отгрузки. Условия зависят от заказа и истории отношений.'], ['Входит ли комиссия агента в таможенную стоимость?', 'Это зависит от договора и роли агента. До платежа спросите таможенного представителя.'], ['Поможете договориться с фабрикой об оплате?', 'Да. Обсуждаем этапы, документы и банк на турецком языке. Сами деньги не принимаем и не переводим.']] }),
    gVisa: V({ slug: 'delovaya-viza-v-rossiyu-vystavka', nav: 'Виза для партнёров', short: 'Виза для иностранных партнёров и участников выставок', blurb: 'Электронная виза, деловое приглашение и регистрация.',
      title: 'Деловая виза в Россию 2027: выставка, партнёр из Турции', desc: 'Какая виза нужна иностранному партнёру для выставки или переговоров в Москве: электронная на 30 дней, деловая, приглашение, монтаж стенда и учёт.',
      h1: 'Какая виза нужна иностранному партнёру для выставки или переговоров?', lead: 'Гражданин Турции с обычным паспортом может приехать на выставку или переговоры по электронной визе: один въезд, до 30 дней, без приглашения. Для работы, монтажа стенда и долгого пребывания нужен другой порядок.',
      sections: [
        { h: 'Кому какая виза подходит?', type: 'table', p: 'Решение принимают российские органы. До покупки билета проверьте официальный сайт.', head: ['Ситуация', 'Вариант', 'Примечание'], rows: [
          ['Выставка или переговоры до 30 дней', 'Электронная виза', 'Один въезд'], ['Партнёр приезжает несколько раз в год', 'Многократная деловая виза', 'Нужно приглашение'], ['Служебный или специальный паспорт Турции', 'До 30 дней без визы', 'Не более 90 дней за 180'], ['Монтажник стенда или техник', 'Письменно спросить консульство', 'По электронной визе работать нельзя'], ['Директор российской компании', 'Разрешение на работу и рабочая виза', 'Планируйте вместе с регистрацией ООО']] },
        { h: 'Как получить электронную визу?', type: 'steps', items: [
          ['Откройте официальный сайт', 'Используйте electronic-visa.kdmid.ru, остерегайтесь похожих сайтов.'],
          ['Выберите цель', 'Для выставки и переговоров — деловой визит или мероприятие.'],
          ['Перенесите данные паспорта', 'Даже одна буква важна на границе.'],
          ['Добавьте фото и адрес', 'Понадобятся название, адрес и телефон отеля.'],
          ['Подайте заявление заранее', 'Решение принимают до 4 календарных дней. Перед выставкой лучше заложить месяц.'],
          ['Проверьте пункт пропуска', 'Виза действует только в пунктах из списка.'] ] },
        { h: 'Чем отличаются электронная и деловая виза?', type: 'table', head: ['Вопрос', 'Электронная', 'Деловая'], rows: [
          ['Приглашение', 'Не нужно', 'Нужно официальное'], ['Въезд', 'Один', 'Один, два или много'], ['Пребывание', 'До 30 дней', 'По визе; при многократной — 90 дней из 180'], ['Срок действия', '120 дней с выдачи', 'До 1 года'], ['Подготовка', '4 календарных дня', 'С приглашением заложите несколько недель'], ['Продление', 'Нет', 'В отдельных случаях']] },
        { h: 'Что сделать принимающей стороне?', type: 'list', items: [
          ['Миграционный учёт', 'Не позднее 7 рабочих дней после прибытия. Отель обычно делает это сам.'],
          ['Документы', 'Гость хранит миграционную карту и отрывную часть до выезда.'],
          ['Оплата', 'Зарубежные Visa и Mastercard не работают. Заранее оплатите отель и трансфер.'],
          ['Программа', 'Отправьте гостю адреса, время и телефон встречающего.'] ] },
        { h: 'Как подготовить визит турецкой делегации?', type: 'text', p: ['Соберите паспортные данные и цели визита за месяц. Монтаж стенда лучше поручить аккредитованной московской команде — [[stand|подробнее о стендах]].', 'Мы организуем трансфер, переводчика и программу встреч и подсказываем отель. Визу не выдаём и решение не гарантируем. Начните с [[dmc|приёма гостей в Москве]].'] },
      ],
      faq: [['Может ли гость работать на своём стенде по электронной визе?', 'Она подходит для деловых визитов и экономических мероприятий. Если это монтаж или продажа на месте, получите письменный ответ консульства.'], ['Сколько стоит электронная виза?', 'Сумму показывает официальный сайт. Осенью 2026 года она выросла; посредники берут отдельную плату.'], ['Можно ли продлить 30 дней?', 'Нет. Есть предложение о 45 днях, но оно ещё не действует.'], ['Нужен ли туркам ruID?', 'Он связан с безвизовым въездом. Владельцам визы не нужен. Для служебных и специальных паспортов уточните правило до поездки.'], ['Кто может пригласить по деловой визе?', 'Российская компания, которая имеет право оформлять приглашения, или уполномоченная организация.']] }),
  },
};
