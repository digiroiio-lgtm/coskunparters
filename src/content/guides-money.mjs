// Profit transfer, import from Russia and trademark guides. Rules checked on 1 January 2027; several took effect that day.
// Recheck first: dividend rates (Law 363-FZ), sunflower duty cap after 31.12.2026, Turkish tariff quota after 31.05.2027.
const date = '2027-01-01';
const pSrc = ['https://www.buhgalteria.ru/article/dividendy-v-2027-godu-shkala-ndfl-13-22-uderzhanie-agentom-i-godovoy-pereraschet', 'https://base.spinform.ru/show_doc.fwx?rgn=99612', 'https://taxwellpartners.com/insights/russia-turkey-double-tax-treaty-guide.html', 'https://ppt.ru/art/viplati/dividendov-nerezidentu'];
const iSrc = ['https://www.interfax.ru/russia/1135447', 'https://www.sabah.com.tr/ekonomi/aycicegi-yagi-icin-kritik-karar-basvurular-e-devletten-yaglik-tohumda-yeni-tarife-belli-oldu-7615986', 'https://www.gazetemru.com/ekonomi/kereste-ihracatinda-artirilmis-vergiler-rusyada-uc-yil-daha-yururlukte', 'https://atconsult.ru/pilomaterialy-turciya.html', 'https://huskaplama.com/ru/rukovodstvo/eksport-shpona-v-turciyu', 'https://ticaret.gov.tr/data/5f6207d113b8768acc56d2a9/Rusya%20Pazar%20Bilgileri%20-%202026.pdf'];
const bSrc = ['https://rb.ru/reviews/tovarnyj-znak', 'https://mgutu.ru/media/business/registraciya-tovarnogo-znaka', 'https://onlinepatent.ru/faq/trademark/mozhet-li-inostrannoe-litso-zaregistrirovat-tovarniy-znak-v-rossii', 'https://expert.ru/ekonomika/brendy-proveryat-na-originalnost', 'https://www.ankaraka.org.tr/sites/default/files/article-documents/ticaret-bk-uluslararasi-rekabetciligin-gelistirilmesine-yonelik-devlet-destekleri_1.pdf'];
const P = (p) => ({ guide: true, date, src: pSrc, related: ['company', 'consulting'], ...p });
const I = (p) => ({ guide: true, date, src: iSrc, related: ['b2b', 'consulting', 'company'], ...p });
const B = (p) => ({ guide: true, date, src: bSrc, related: ['consulting', 'warehouse', 'company'], ...p });

export default {
  tr: {
    gProfit: P({ slug: 'rusyadan-kar-payi-transferi', nav: 'Kâr payı transferi', short: 'Rusya’dan kâr payı nasıl çıkarılır?', blurb: '2027’de %30’a çıkan vergi nasıl %10’a iner?',
      title: 'Rusya’dan Kâr Payı Transferi 2027: %30 mu %10 mu? | Coskun', desc: 'Rus şirketinizin kârını Türkiye’ye nasıl alırsınız? 2027’de yabancı kişilere %30’a çıkan vergi, Türkiye anlaşmasıyla %10. Belgeler ve adımlar.',
      h1: 'Rusya’daki şirketin kârı Türkiye’ye nasıl aktarılır?', lead: '1 Ocak 2027’den itibaren Rusya’da yaşamayan kişilere ödenen kâr payında vergi %15’ten %30’a çıktı. Türkiye’de vergi mükellefi olduğunuzu ödemeden önce belgelerseniz, iki ülke arasındaki anlaşma vergiyi %10 ile sınırlar.',
      sections: [
        { h: 'Kâr payından ne kadar vergi kesilir?', type: 'table', p: 'Örnek: 1.000.000 ruble kâr payı. Vergiyi ödemeyi yapan Rus şirketi keser.', head: ['Ortak', 'Belge yoksa', 'Mukimlik belgesi varsa'], rows: [
          ['Türkiye’de yaşayan kişi', '%30, yani 300.000 ruble', '%10, yani 100.000 ruble'], ['Türkiye’deki şirket', '%15, yani 150.000 ruble', '%10, yani 100.000 ruble']] },
        { h: 'Ortak siz mi olmalısınız, Türk şirketiniz mi?', type: 'table', p: 'Kuruluştan önce karar verin; sonradan değiştirmek noter ve tescil gerektirir.', head: ['Konu', 'Kişi ortak', 'Türk şirketi ortak'], rows: [
          ['Basitleştirilmiş vergi (USN)', 'Koşullar uygunsa kullanılabilir', 'Payı %25’i aşarsa kullanılamaz'], ['Belge eksikse kâr payı vergisi', '%30', '%15'], ['Anlaşmayla kâr payı vergisi', '%10', '%10'], ['Kuruluş belgeleri', 'Daha az', 'Sicil, ana sözleşme, karar ve apostil'], ['Türkiye’deki vergi', 'Kişisel beyan gerekebilir', 'İştirak kazancı kurallarını mali müşavirinize sorun']] },
        { h: 'Kâr payı nasıl transfer edilir?', type: 'steps', items: [
          ['Kârı ve şirketin durumunu kontrol edin', 'Sermaye tam ödenmiş, net varlıklar yeterli olmalıdır. Zarar eden veya ödeme güçlüğündeki şirket kâr dağıtamaz.'],
          ['Mukimlik belgesi alın', 'Gelir İdaresi’nden ödeme yapılan yıla ait belge alınır, apostil ve noterli Rusça tercüme yapılır.'],
          ['Ortaklar kararını alın', 'Üç ayda, altı ayda veya yılda bir alınabilir. Tutar ve ödeme tarihi yazılır.'],
          ['Bankadan ödeme yolunu teyit edin', 'Hangi para birimi ve hangi Türk bankasının kabul edildiğini karardan önce sorun.'],
          ['En geç 60 gün içinde ödeyin', 'Belge ödemeden önce Rus şirketinin elinde olmalıdır. Sonradan gelirse iade için ayrıca başvurmanız gerekir.'] ] },
        { h: 'Kâr payı dışında para çıkarılabilir mi?', type: 'list', items: [
          ['Mal satış bedeli', 'Türkiye’deki şirketiniz Rus şirketine gerçek fiyatla mal satar. Fiyat piyasaya uygun olmalıdır.'],
          ['Hizmet veya lisans bedeli', 'Yazılı sözleşme ve gerçek iş gerekir. Lisans bedelinde anlaşma üst sınırı %10’dur.'],
          ['Ortak borcunun geri ödemesi', 'Borç sözleşmesi ve banka kaydı başından itibaren düzgün olmalıdır.'],
          ['Uzak durmanız gerekenler', 'Sahte fatura ve nakit çıkışı ağır ceza ve hesap kapatma riski taşır. Bu yöntemlere aracılık etmiyoruz.'] ] },
        { h: 'En sık yapılan hata', type: 'text', p: ['Firmalar kârı önce ödüyor, belgeyi sonra arıyor. Bu durumda Rus şirketi yüksek oranda kesinti yapmak zorundadır. Mukimlik belgesini her yıl başında alın ve muhasebecinize verin.', 'İnternetteki birçok yazı hâlâ %15 oranını gösteriyor. Bu oran kişiler için 31 Aralık 2026’da sona erdi. Aylık düzen için [[gTax|vergi ve muhasebe rehberine]] bakın.'] },
      ],
      faq: [['Türkiye–Rusya vergi anlaşması hâlâ geçerli mi?', 'Evet. Rusya birçok Batı ülkesiyle anlaşmasını askıya aldı, Türkiye anlaşması yürürlükte.'], ['Mukimlik belgesi kaç yıl geçerlidir?', 'Kural olarak ödeme yapılan takvim yılı için geçerlidir. Her yıl yenisini almanızı öneririz.'], ['Kâr payını Rusya’da bırakabilir miyim?', 'Evet. Dağıtmadığınız kâr şirkette kalır ve büyümede kullanılabilir. Kâr payı vergisi yalnızca dağıtımda doğar.'], ['Kâr payı “C tipi” hesaba mı yatar?', 'Bu hesap Rusya’nın “dost olmayan” saydığı ülkelerin ortakları içindir. Türkiye bu listede değildir; yine de bankanızdan teyit edin.']] }),
    gImport: I({ slug: 'rusyadan-ithalat-nasil-yapilir', nav: 'Rusya’dan ithalat', short: 'Rusya’dan ithalat nasıl yapılır?', blurb: 'Rusya’nın ihracat vergisi, Türkiye’deki gümrük ve belgeler.',
      title: 'Rusya’dan İthalat 2027: Çifte Vergi, Belge, Ödeme | Coskun', desc: 'Rusya’dan ithalat nasıl yapılır? Ayçiçek yağı, buğday ve kerestede Rusya’nın ihracat vergisi, Türkiye’de gümrük, tarife kontenjanı ve belgeler.',
      h1: 'Rusya’dan ithalat nasıl yapılır? İki taraftaki vergi ve belgeler', lead: 'Rusya’dan mal alırken iki vergiyi birlikte hesaplamalısınız: Rusya’nın ihracat vergisi ve Türkiye’nin ithalat vergisi. Ayçiçek yağı, buğday ve kerestede bu iki rakam fiyatı doğrudan değiştirir ve sık güncellenir.',
      sections: [
        { h: 'Hangi üründe ne kadar vergi var?', type: 'table', p: 'Son kontrol: 1 Ocak 2027. Sipariş günündeki oranı gümrük müşavirinizden alın.', head: ['Ürün', 'Rusya çıkışında', 'Türkiye girişinde'], rows: [
          ['Ham ayçiçek yağı', 'Aylık değişir. 2026 sonuna kadar en çok 7.748 ruble/ton idi; ilk çeyrek için uzatma önerildi', 'Kontenjanda %20; kontenjan dışında daha yüksek'], ['Yağlık ayçiçeği tohumu', 'Ayrı ihracat vergisi var', '11 Ocak – 31 Mayıs 2027 kontenjanında %0'], ['Buğday, mısır, arpa', 'Haftalık değişir; taban fiyatı aşan kısmın %70’i', 'GTİP ve döneme göre değişir'], ['Biçilmiş iğne yapraklı kereste', 'Nemi %22’nin üzerindeki kalın kerestede %10, en az 13 avro/m³', 'Gümrük vergisi %0; KDV ödenir'], ['Kayın ve meşe kereste, nemli', '%10; kayında en az 50, meşede en az 15 avro/m³', 'GTİP koduna göre']] },
        { h: 'Fiyatı düşüren üç ayrıntı', type: 'list', items: [
          ['Kuru kereste isteyin', 'Nemi %22’nin altına inen kerestede Rusya’nın artırılmış ihracat vergisi uygulanmaz. Sözleşmeye nem oranını ve ölçüm yöntemini yazın.'],
          ['Peşin ödeme veya akreditif kullanın', 'Türkiye’ye vadeli ödemeli ithalatta çoğu üründe %6 KKDF doğabilir. Ödeme şeklini bankanız ve müşavirinizle seçin.'],
          ['Kontenjanı önceden sorun', 'Ayçiçeğinde düşük vergili kontenjan sanayiciye ayrılıyor ve lisansla kullanılıyor. 2027 başvuruları aralık 2026’da kapandı.'] ] },
        { h: 'Rusya’dan ithalat adımları', type: 'steps', items: [
          ['Ürünü tarif edin', 'GTİP kodu, kalite, nem, ambalaj ve miktarı yazın.'],
          ['Üreticiyi doğrulayın', 'Şirket kaydı, tesis, ihracat geçmişi ve yaptırım listeleri kontrol edilir. Yerinde ziyaret en güvenli yoldur.'],
          ['İki taraftaki vergiyi hesaplayın', 'Fiyatın ihracat vergisini içerip içermediğini açıkça sorun.'],
          ['Ödeme yolunu deneyin', 'Türk bankanızın bu satıcıya ödeme yapabildiğini sözleşmeden önce teyit edin.'],
          ['Belgeleri yükleme öncesi görün', 'Bitki sağlık sertifikası ve menşe belgesinin taslağını müşavirinize gönderin.'],
          ['Numune ve gözetim', 'İlk alımda bağımsız gözetim firması miktar ve kaliteyi yüklemede kontrol etsin.'] ] },
        { h: 'Hangi belgeler gerekir?', type: 'table', head: ['Belge', 'Kim hazırlar?', 'Dikkat'], rows: [
          ['Sözleşme, fatura, çeki listesi', 'Satıcı', 'GTİP ve teslim şekli aynı yazılmalı'], ['Menşe belgesi', 'Rusya Ticaret ve Sanayi Odası', 'A.TR ve EUR.1 Rusya için kullanılmaz; indirimli vergi sağlamaz'], ['Bitki sağlık sertifikası', 'Rosselhoznadzor', 'Tarım ve ağaç ürününde; aslı istenir'], ['İthalatçı kaydı ve varış bildirimi', 'Türkiye’deki alıcı', 'Bitkisel üründe ilk sevkiyattan önce Tarım Bakanlığı sistemine kaydolun'], ['Analiz ve gözetim raporu', 'Bağımsız laboratuvar', 'Kalite anlaşmazlığında dayanaktır']] },
        { h: 'Malı Avrupa’ya satacaksanız', type: 'text', p: ['Rus kerestesi, çeliği ve alüminyumu AB’de kısıtlıdır. Türkiye’de işlenmiş olması çoğu durumda bunu değiştirmez; AB’deki alıcı hammaddenin ülkesini sorar. Menşei gizleyen veya değiştiren belgeyle çalışmıyoruz.', 'Türkiye iç pazarı veya AB dışı ülkeler için alım yapıyorsanız satış ülkesini baştan yazın. Böylece doğru belge ve ödeme yolu seçilir.'] },
      ],
      faq: [['2027’de vergisi artan üründe eski oranı kullanabilir miyim?', 'Türkiye’nin ithalat listeleri 1 Ocak 2027’de yenilendi. Vergisi artan üründe gümrük beyannamesi 31 Ocak 2027’ye kadar tescil edilirse eski oran uygulanır. GTİP kodunuzu müşavirinizle kontrol edin.'], ['Rusya’dan ithalat yasak mı?', 'Genel bir yasak yok. Ürün, satıcı, banka ve malın sonraki satış ülkesi ayrı ayrı kontrol edilmelidir.'], ['Rusya’nın ihracat vergisini kim öder?', 'Genellikle Rus satıcı öder ve fiyata ekler. FOB veya CFR fiyatında vergi değişirse farkı kimin taşıyacağını sözleşmeye yazın.'], ['En az ne kadar ürün alabilirim?', 'Ürüne göre değişir. Kerestede bir tır veya konteyner, dökme yağda ve tahılda daha büyük miktarlar istenir.'], ['Rus üreticiyi siz bulabilir misiniz?', 'Evet. [[b2b|B2B görüşme hizmetimizle]] üreticiyi araştırır, yerinde görür ve görüşmeyi Rusça yürütürüz.']] }),
    gBrand: B({ slug: 'rusyada-marka-tescili', nav: 'Rusya’da marka tescili', short: 'Rusya’da marka tescili', blurb: 'Ücret, süre, Wildberries ve Ozon’da marka kontrolü.',
      title: 'Rusya’da Marka Tescili 2027: Ücret, Süre, Destek | Coskun', desc: 'Rusya’da marka tescili ne kadar? 35.000 rubleden başlayan harç, ortalama süre, 1 Mart 2027’de Wildberries ve Ozon’da marka kontrolü, %50 destek.',
      h1: 'Rusya’da marka tescili: ücret, süre ve pazaryeri kontrolü', lead: 'Rusya’da marka tescilinin devlet harcı tek sınıf için 35.000 rubleden başlar. Türkiye’deki tesciliniz Rusya’da koruma sağlamaz. 1 Mart 2027’den itibaren büyük pazaryerleri, marka sahibi olduğunu belirten satıcıyı resmî sicilden kontrol edecek.',
      sections: [
        { h: 'Rusya’da marka tescili ne kadar?', type: 'table', p: 'Tek sınıf ve en çok 10 ürün için devlet harçları. Vekil ücreti ayrıdır.', head: ['Aşama', 'Harç', 'Süre'], rows: [
          ['Başvuru ve ilk kontrol', '4.000 ruble', 'Yaklaşık 1 ay'], ['Markanın incelenmesi', '13.000 ruble', 'En çok 12 ay; Eylül 2026’da ortalama 5 ay açıklandı'], ['Tescil ve elektronik belge', '18.000 ruble', 'Ödemeden sonra 2 aya kadar'], ['Toplam', '35.000 ruble', 'Çoğu dosyada 6–12 ay hesaplayın']] },
        { h: 'Kimin adına tescil etmelisiniz?', type: 'table', head: ['Seçenek', 'Avantajı', 'Dikkat'], rows: [
          ['Türkiye’deki şirketiniz', 'Marka merkezde kalır', 'Rusya’da yetkili patent vekili zorunludur'], ['Rusya’daki kendi şirketiniz', 'Başvuruyu doğrudan yapabilir', 'Şirket satılırsa marka da gidebilir'], ['Uluslararası başvuru (Madrid)', 'Tek başvuruyla birkaç ülke', 'Rusya yine de inceler ve reddedebilir'], ['Distribütörünüz', 'Önermiyoruz', 'Ayrılırsanız markanızı geri almak dava gerektirebilir']] },
        { h: 'Marka tescili adımları', type: 'steps', items: [
          ['Benzer markaları arayın', 'Latin ve Kiril yazımı birlikte kontrol edilir.'],
          ['Sınıfları seçin', 'Yalnızca satacağınız ürünleri yazın. Kullanılmayan sınıf sonradan iptal edilebilir.'],
          ['Başvuruyu yapın', 'Öncelik hakkı başvuru günü başlar. Fuara çıkmadan başvurmak en güvenlisidir.'],
          ['Yazışmaya zamanında yanıt verin', 'Kurum itiraz ederse süresinde açıklama gönderilir.'],
          ['Belgeyi pazaryerine girin', 'Tescil numarası satıcı hesabındaki şirket bilgisiyle aynı olmalıdır.'] ] },
        { h: '1 Mart 2027’de Wildberries ve Ozon’da ne değişiyor?', type: 'text', p: ['Satıcı ürün sayfasında marka sahibi veya lisanslı kullanıcı olduğunu belirtirse platform tescil numarasını, sahibini ve lisansı resmî sicille karşılaştıracak. Bilgi tutmazsa ürün yayımlanmayabilir veya kaldırılabilir.', 'Ürününüzü başka bir firma satıyorsa aranızda Rusya’da kayıtlı bir lisans gerekir. [[warehouse|Online deneme satışı]] planlıyorsanız markayı önce başvuruya çıkarın.'] },
        { h: 'Marka tescili için devlet desteği var mı?', type: 'text', p: ['Evet. Ticaret Bakanlığı yurt dışı marka tescil giderlerini %50 oranında, en çok 4 yıl destekliyor. Hedef ülke ve sektörde oran artabilir. 2026 yıllık üst limiti 3.698.274 TL idi.', 'Markanızın Türkiye’de tescilli olması gerekir. 2027 tutarını ve başvuru süresini harcamadan önce ihracatçı birliğinizden teyit edin.'] },
      ],
      faq: [['Türk Patent tescilim Rusya’da geçerli mi?', 'Hayır. Marka hakkı ülke bazlıdır. Rusya’da ayrıca tescil ettirmeniz veya uluslararası başvuruda Rusya’yı seçmeniz gerekir.'], ['Markamı Rusya’da başkası almışsa ne yapabilirim?', 'Kötü niyet veya üç yıl kullanmama gerekçesiyle dava açılabilir. Sonuç garantili değildir; önce Rus marka hukukçusundan görüş alın.'], ['Tescil bitmeden satışa başlayabilir miyim?', 'Evet, ancak korumanız yoktur ve benzer bir marka sahibinin itirazı ürünü durdurabilir. En azından arama ve başvuruyu önce yapın.'], ['Marka tescili kaç yıl geçerlidir?', '10 yıl. Süre dolmadan yenilenebilir.']] }),
  },

  en: {
    gProfit: P({ slug: 'repatriate-profit-from-russia', nav: 'Dividends from Russia', short: 'How to take profit out of Russia', blurb: 'The 30% rate from 2027 and how a tax treaty lowers it.',
      title: 'Dividends From a Russian Company 2027: 30% or 10%? | Coskun', desc: 'How foreign owners take profit out of a Russian company. The 2027 dividend tax of 30% for individuals, treaty rates such as 10% for Türkiye, and the steps.',
      h1: 'How to transfer profit from a Russian company abroad', lead: 'Since 1 January 2027 Russia taxes dividends paid to individuals living abroad at 30%, up from 15%. A tax treaty can lower this; for residents of Türkiye the cap is 10%. The residence certificate must reach the Russian company before payment.',
      sections: [
        { h: 'How much tax is withheld from dividends?', type: 'table', p: 'Example: a dividend of RUB 1,000,000. The Russian company withholds the tax.', head: ['Owner', 'Without a certificate', 'With a treaty, example Türkiye'], rows: [
          ['Individual living abroad', '30%, or RUB 300,000', '10%, or RUB 100,000'], ['Foreign company', '15%, or RUB 150,000', '10%, or RUB 100,000']] },
        { h: 'Should you or your company be the owner?', type: 'table', p: 'Decide before registration; a later change needs a notary and a new filing.', head: ['Point', 'Individual owner', 'Corporate owner'], rows: [
          ['Simplified tax (USN)', 'Possible if the conditions are met', 'Not available above a 25% share'], ['Dividend tax without papers', '30%', '15%'], ['Dividend tax with a treaty', 'Depends on the treaty', 'Depends on the treaty'], ['Formation papers', 'Fewer', 'Register extract, articles, resolution and apostille'], ['Tax at home', 'A personal return may be due', 'Ask your adviser about participation rules']] },
        { h: 'How do you transfer the dividend?', type: 'steps', items: [
          ['Check profit and the company’s position', 'Capital must be fully paid and net assets sufficient. A company in financial difficulty cannot distribute.'],
          ['Get a tax residence certificate', 'It covers the year of payment and needs an apostille and a notarised Russian translation.'],
          ['Pass the owners’ resolution', 'Possible every quarter, half-year or year. State the amount and payment date.'],
          ['Confirm the payment route', 'Ask which currency and which receiving bank are accepted before the resolution.'],
          ['Pay within 60 days', 'The certificate must be with the Russian company before payment. If it arrives later you have to claim a refund.'] ] },
        { h: 'Are there other legal ways to receive money?', type: 'list', items: [
          ['Payment for goods', 'Your foreign company sells goods to the Russian company at a market price.'],
          ['Service or licence fee', 'Needs a written contract and real work. Check withholding tax under your treaty.'],
          ['Repayment of an owner’s loan', 'The loan contract and bank records must be correct from the start.'],
          ['What to avoid', 'False invoices and cash withdrawals risk heavy penalties and a closed account. We do not arrange them.'] ] },
        { h: 'The most common mistake', type: 'text', p: ['Companies pay first and look for the certificate later. The Russian company then has to withhold the full rate. Get the certificate at the start of each year and give it to your accountant.', 'Many articles online still show 15% for individuals. That rate ended on 31 December 2026. For monthly routines see the [[gTax|tax and accounting guide]].'] },
      ],
      faq: [['Does my country have a working tax treaty with Russia?', 'It depends. Russia has suspended the rates of treaties with many Western countries, while those with Türkiye, China and India, among others, remain in use. Ask your adviser for the current status.'], ['How long is a residence certificate valid?', 'As a rule for the calendar year of payment. We recommend a new one every year.'], ['Can I leave the profit in Russia?', 'Yes. Undistributed profit stays in the company and can fund growth. Dividend tax arises only on distribution.'], ['What is a type C account?', 'A restricted account for owners from countries Russia calls unfriendly. Dividends paid there are taxed at 35% from 2027.']] }),
    gImport: I({ slug: 'how-to-import-from-russia', nav: 'Import from Russia', short: 'How to import from Russia', blurb: 'Russian export duty, documents and payment.',
      title: 'How to Import From Russia 2027: Duty, Papers, Payment | Coskun', desc: 'How to import from Russia: export duty on sunflower oil, wheat and timber, required documents, payment checks and limits on resale to the EU.',
      h1: 'How to import from Russia: export duty and documents', lead: 'When you buy from Russia, calculate two taxes together: Russia’s export duty and your own country’s import duty. For sunflower oil, wheat and timber the export duty changes often and moves the price directly.',
      sections: [
        { h: 'Which products carry export duty?', type: 'table', p: 'Last checked: 1 January 2027. Türkiye is shown as an example of import duty.', head: ['Product', 'Leaving Russia', 'Entering Türkiye'], rows: [
          ['Crude sunflower oil', 'Changes monthly. Capped at RUB 7,748 per tonne until the end of 2026; an extension to the first quarter was proposed', '20% within the quota, higher outside it'], ['Sunflower seed for oil', 'Separate export duty', '0% in the quota from 11 January to 31 May 2027'], ['Wheat, maize, barley', 'Changes weekly; 70% of the price above a base level', 'Depends on code and season'], ['Sawn softwood', '10%, at least EUR 13/m³, if thick and above 22% moisture', '0% customs duty; VAT is due'], ['Beech and oak, wet', '10%; at least EUR 50/m³ for beech and EUR 15 for oak', 'Depends on the code']] },
        { h: 'Three details that lower the price', type: 'list', items: [
          ['Ask for dried timber', 'Russia’s raised export duty does not apply once moisture is below 22%. Write the moisture level and test method into the contract.'],
          ['Choose payment terms carefully', 'Some countries add a charge on deferred payment; Türkiye can add 6%. Check with your bank and broker.'],
          ['Ask about quotas early', 'Low-duty quotas are often reserved for manufacturers and need a licence.'] ] },
        { h: 'Steps to import from Russia', type: 'steps', items: [
          ['Describe the product', 'State the HS code, grade, moisture, packaging and quantity.'],
          ['Verify the producer', 'Check registration, plant, export history and sanctions lists. A site visit is the safest way.'],
          ['Calculate tax on both sides', 'Ask clearly whether the price includes export duty.'],
          ['Test the payment route', 'Confirm that your bank can pay this seller before you sign.'],
          ['See the documents before loading', 'Send drafts of the plant health and origin certificates to your broker.'],
          ['Use samples and inspection', 'For a first order an independent inspector should check quantity and quality at loading.'] ] },
        { h: 'Which documents do you need?', type: 'table', head: ['Document', 'Who prepares it', 'Note'], rows: [
          ['Contract, invoice, packing list', 'Seller', 'HS code and delivery term must match'], ['Certificate of origin', 'Russian Chamber of Commerce and Industry', 'It does not always give a lower duty'], ['Plant health certificate', 'Rosselkhoznadzor', 'For farm and wood products; the original is required'], ['Importer registration and arrival notice', 'Buyer', 'Check your plant health authority’s system before the first shipment'], ['Analysis and inspection report', 'Independent laboratory', 'Your evidence in a quality dispute']] },
        { h: 'If you plan to resell to Europe', type: 'text', p: ['Russian timber, steel and aluminium are restricted in the EU. Processing in a third country often does not change that; EU buyers ask where the raw material came from. We do not work with papers that hide or change origin.', 'If you buy for your home market or for countries outside the EU, tell us the destination first. It decides the right documents and payment route.'] },
      ],
      faq: [['Is it legal to import from Russia?', 'That depends on your country, product, seller and bank. Check home-country sanctions first; EU, UK and US rules are strict.'], ['Who pays Russia’s export duty?', 'Usually the Russian seller, who adds it to the price. Agree in the contract who carries a change in duty under FOB or CFR terms.'], ['What is the minimum order?', 'It varies. Timber usually starts at one truck or container, while bulk oil and grain need larger volumes.'], ['Can you find a Russian producer for us?', 'Yes. Through our [[b2b|B2B service]] we research producers, visit them and negotiate in Russian.']] }),
    gBrand: B({ slug: 'trademark-registration-russia', nav: 'Trademark in Russia', short: 'Trademark registration in Russia', blurb: 'Fees, timing and brand checks on Wildberries and Ozon.',
      title: 'Trademark Registration in Russia 2027: Fees and Time | Coskun', desc: 'Trademark registration in Russia: state fees from RUB 35,000, average timing, rules for foreign applicants and marketplace checks from 1 March 2027.',
      h1: 'Trademark registration in Russia: fees, timing and marketplaces', lead: 'State fees for a trademark in Russia start at RUB 35,000 for one class. A registration at home gives no protection in Russia. From 1 March 2027 large marketplaces will check sellers who claim to own a brand against the official register.',
      sections: [
        { h: 'How much does a trademark cost in Russia?', type: 'table', p: 'State fees for one class and up to 10 goods. Attorney fees are separate.', head: ['Stage', 'Fee', 'Timing'], rows: [
          ['Filing and formal check', 'RUB 4,000', 'About 1 month'], ['Examination of the mark', 'RUB 13,000', 'Up to 12 months; an average of 5 was reported in September 2026'], ['Registration and electronic certificate', 'RUB 18,000', 'Up to 2 months after payment'], ['Total', 'RUB 35,000', 'Allow 6–12 months in most cases']] },
        { h: 'In whose name should you register?', type: 'table', head: ['Option', 'Advantage', 'Watch out'], rows: [
          ['Your company abroad', 'The brand stays at head office', 'A Russian patent attorney is mandatory'], ['Your own Russian company', 'It can file directly', 'The brand may go with the company if you sell it'], ['International application (Madrid)', 'Several countries in one filing', 'Russia still examines it and can refuse'], ['Your distributor', 'Not recommended', 'Getting the brand back may need a lawsuit']] },
        { h: 'Steps to register a trademark', type: 'steps', items: [
          ['Search for similar marks', 'Check Latin and Cyrillic spelling together.'],
          ['Choose the classes', 'List only goods you will sell. Unused classes can be cancelled later.'],
          ['File the application', 'Priority starts on the filing date. It is safest to file before a trade fair.'],
          ['Answer on time', 'If the office objects, a reply is due within the deadline.'],
          ['Enter it on the marketplace', 'The registration must match the company in the seller account.'] ] },
        { h: 'What changes on Wildberries and Ozon on 1 March 2027?', type: 'text', p: ['If a seller states that it owns or licenses a brand, the platform will compare the number, owner and licence with the official register. If they do not match, the product may not be published or may be removed.', 'If another company sells your product, you need a licence recorded in Russia. If you plan an [[warehouse|online trial sale]], file the trademark first.'] },
        { h: 'Can you get support for the cost?', type: 'text', p: ['Many export agencies co-finance trademarks abroad. Ask before you file, because earlier costs are often refused.', 'Turkish companies can claim 50% from the Ministry of Trade for up to four years if the brand is registered in Türkiye.'] },
      ],
      faq: [['Does my EU or home trademark work in Russia?', 'No. Trademark rights are national. You need a Russian registration or an international application that covers Russia.'], ['What if someone else registered my brand?', 'You can sue for bad faith or for three years of non-use. The result is not guaranteed; ask a Russian trademark lawyer first.'], ['Can I sell before registration is complete?', 'Yes, but without protection, and the owner of a similar mark can stop your product. At least search and file first.'], ['How long is a trademark valid?', 'Ten years, and it can be renewed.']] }),
  },

  ru: {
    gProfit: P({ slug: 'dividendy-inostrannomu-uchastniku', nav: 'Дивиденды иностранцу', short: 'Дивиденды иностранному участнику ООО', blurb: 'Ставка 30% с 2027 года и 10% по соглашению с Турцией.',
      title: 'Дивиденды иностранному участнику ООО в 2027 году | Coskun', desc: 'Налог на дивиденды нерезидента с 2027 года — 30%. Как применить 10% по соглашению с Турцией: сертификат резидентства, сроки и порядок выплаты.',
      h1: 'Как выплатить дивиденды иностранному участнику ООО', lead: 'С 1 января 2027 года дивиденды физлиц-нерезидентов облагаются по ставке 30% вместо 15%. Для резидентов Турции соглашение ограничивает налог 10%. Сертификат резидентства нужно получить до выплаты.',
      sections: [
        { h: 'Сколько налога удержать с дивидендов?', type: 'table', p: 'Пример: дивиденды 1 000 000 рублей. Налог удерживает российская компания.', head: ['Участник', 'Без сертификата', 'С сертификатом резидента Турции'], rows: [
          ['Физлицо, живёт в Турции', '30%, то есть 300 000 рублей', '10%, то есть 100 000 рублей'], ['Турецкая компания', '15%, то есть 150 000 рублей', '10%, то есть 100 000 рублей']] },
        { h: 'Кто должен быть участником: человек или компания?', type: 'table', p: 'Решите до регистрации: позже понадобятся нотариус и внесение изменений.', head: ['Вопрос', 'Участник — физлицо', 'Участник — турецкая компания'], rows: [
          ['УСН', 'Возможна при соблюдении условий', 'Недоступна при доле выше 25%'], ['Налог на дивиденды без документов', '30%', '15%'], ['Налог по соглашению', '10%', '10%'], ['Документы для регистрации', 'Меньше', 'Выписка, устав, решение и апостиль'], ['Налог в Турции', 'Может понадобиться личная декларация', 'Правила уточните у налогового консультанта']] },
        { h: 'Порядок выплаты дивидендов', type: 'steps', items: [
          ['Проверьте прибыль и чистые активы', 'Уставный капитал оплачен, признаков банкротства нет, чистых активов достаточно.'],
          ['Получите сертификат резидентства', 'Его выдаёт налоговая служба Турции на год выплаты. Нужны апостиль и нотариальный перевод.'],
          ['Примите решение участников', 'Раз в квартал, полугодие или год. Укажите сумму и срок.'],
          ['Согласуйте путь платежа с банком', 'До решения уточните валюту и турецкий банк получателя.'],
          ['Выплатите в течение 60 дней', 'Сертификат должен быть у компании до платежа. Иначе переплату придётся возвращать отдельно.'] ] },
        { h: 'Какие ещё есть законные выплаты?', type: 'list', items: [
          ['Оплата товара', 'Турецкая компания продаёт товар российской по рыночной цене.'],
          ['Услуги и лицензия', 'Нужны договор и реальная работа. Для роялти предел по соглашению — 10%.'],
          ['Возврат займа участнику', 'Договор займа и банковские документы должны быть в порядке с самого начала.'],
          ['Чего избегать', 'Фиктивные счета и обналичивание ведут к штрафам и блокировке счёта. Мы этим не занимаемся.'] ] },
        { h: 'Самая частая ошибка', type: 'text', p: ['Компания сначала платит, а потом ищет сертификат. В этом случае налог нужно удержать по полной ставке. Запрашивайте сертификат в начале каждого года.', 'Во многих статьях до сих пор указана ставка 15%. Для физлиц она действовала до 31 декабря 2026 года. О ежемесячных обязанностях читайте в [[gTax|руководстве по налогам и учёту]].'] },
      ],
      faq: [['Действует ли соглашение России и Турции?', 'Да. Россия приостановила соглашения со многими западными странами, но соглашение с Турцией действует.'], ['На какой срок выдают сертификат?', 'Как правило, на календарный год выплаты. Советуем получать новый каждый год.'], ['Можно ли не распределять прибыль?', 'Да. Она остаётся в компании, а налог на дивиденды возникает только при выплате.'], ['Нужен ли счёт типа «С»?', 'Он предназначен для участников из «недружественных» стран. Турции в этом перечне нет, но порядок уточните в банке.']] }),
    gImport: I({ slug: 'eksport-iz-rossii-v-turciyu', nav: 'Экспорт в Турцию', short: 'Как экспортировать из России в Турцию', blurb: 'Вывозная пошлина, турецкая таможня и документы.',
      title: 'Экспорт из России в Турцию в 2027 году: пошлины | Coskun', desc: 'Как продавать российский товар в Турцию: вывозные пошлины на масло, зерно и лес, пошлины и квоты в Турции, документы и поиск покупателя.',
      h1: 'Как экспортировать из России в Турцию: пошлины и документы', lead: 'В цену для турецкого покупателя входят две пошлины: российская вывозная и турецкая ввозная. Для подсолнечного масла, зерна и пиломатериалов ставки часто меняются и сразу влияют на сделку.',
      sections: [
        { h: 'Какие пошлины действуют?', type: 'table', p: 'Проверено 1 января 2027 года. Ставку на день отгрузки уточните у таможенного представителя.', head: ['Товар', 'Вывоз из России', 'Ввоз в Турцию'], rows: [
          ['Подсолнечное масло', 'Меняется ежемесячно. До конца 2026 года не выше 7 748 руб./т; на I квартал предложено продление', '20% в рамках квоты, вне квоты выше'], ['Семена подсолнечника', 'Отдельная вывозная пошлина', '0% по квоте с 11 января по 31 мая 2027 года'], ['Пшеница, кукуруза, ячмень', 'Меняется еженедельно: 70% от превышения базовой цены', 'Зависит от кода и сезона'], ['Хвойные пиломатериалы', '10%, но не менее 13 евро/м³, для толстых влажностью выше 22%', 'Пошлина 0%, НДС платит импортёр'], ['Бук и дуб, сырые', '10%; не менее 50 евро/м³ для бука и 15 евро для дуба', 'Зависит от кода']] },
        { h: 'Три детали, которые снижают цену', type: 'list', items: [
          ['Сушите пиломатериал', 'При влажности ниже 22% повышенная вывозная пошлина не применяется. Укажите влажность и метод измерения в контракте.'],
          ['Обсудите условия оплаты', 'При отсрочке платежа турецкий импортёр может заплатить сбор KKDF 6%. Поэтому он предпочитает предоплату или аккредитив.'],
          ['Узнайте о квотах', 'Квота на подсолнечник распределяется между турецкими заводами по лицензиям. Ищите покупателя, у которого она есть.'] ] },
        { h: 'Порядок экспорта в Турцию', type: 'steps', items: [
          ['Опишите товар', 'Код ТН ВЭД, сорт, влажность, упаковка и объём.'],
          ['Проверьте покупателя', 'Регистрация, склад, опыт импорта и банк. Мы проверяем компанию в Турции на турецком языке.'],
          ['Посчитайте полную цену', 'Вывозная пошлина, фрахт, турецкая пошлина, НДС и сборы.'],
          ['Проверьте путь платежа', 'До контракта узнайте, принимает ли банк покупателя расчёты с вашим банком.'],
          ['Согласуйте черновики документов', 'Покупатель отправляет их своему таможенному представителю до погрузки.'],
          ['Организуйте инспекцию', 'Независимый сюрвейер подтверждает количество и качество.'] ] },
        { h: 'Какие документы нужны?', type: 'table', head: ['Документ', 'Кто готовит', 'Примечание'], rows: [
          ['Контракт, инвойс, упаковочный лист', 'Экспортёр', 'Код и условия поставки должны совпадать'], ['Сертификат происхождения', 'Торгово-промышленная палата', 'Общая форма; СТ-1 для Турции не применяется'], ['Фитосанитарный сертификат', 'Россельхознадзор', 'Для зерна, масличных и древесины; нужен оригинал'], ['Регистрация импортёра и уведомление', 'Турецкий покупатель', 'Оформляется до первой поставки'], ['Отчёт об анализе и инспекции', 'Независимая лаборатория', 'Поможет при споре о качестве']] },
        { h: 'Если покупатель перепродаёт в ЕС', type: 'text', p: ['Российские лес, сталь и алюминий ограничены в ЕС. Переработка в Турции обычно этого не меняет: покупатель в ЕС спросит о происхождении сырья. С документами, которые скрывают происхождение, мы не работаем.', 'Сразу уточните страну конечной продажи. От неё зависят документы, оговорки контракта и банк.'] },
      ],
      faq: [['Что изменилось в турецких пошлинах с 1 января 2027 года?', 'Турция обновила списки ввозных пошлин. Если ставка выросла, при регистрации декларации по 31 января 2027 года применяется прежняя. Уточните код у покупателя.'], ['Нужна ли компания в Турции для экспорта?', 'Нет. Достаточно турецкого импортёра. Он оформляет ввоз и платит пошлину и НДС.'], ['Кто платит вывозную пошлину?', 'Экспортёр. Запишите в контракте, что будет, если ставка изменится до отгрузки.'], ['Какой минимальный объём интересен покупателю?', 'По пиломатериалам обычно от машины или контейнера, по маслу и зерну — значительно больше.'], ['Поможете найти покупателя в Турции?', 'Да. В рамках [[b2b|B2B-встреч]] подбираем покупателей, проверяем их и ведём переговоры на турецком языке.']] }),
    gBrand: B({ slug: 'tovarnyj-znak-inostrannoj-kompanii', nav: 'Товарный знак', short: 'Товарный знак иностранной компании', blurb: 'Пошлины, сроки и проверка бренда на маркетплейсах.',
      title: 'Товарный знак иностранной компании в России 2027 | Coskun', desc: 'Регистрация товарного знака иностранной компанией в России: пошлины от 35 000 рублей, сроки, патентный поверенный, проверка бренда с 1 марта 2027 года.',
      h1: 'Товарный знак иностранной компании: пошлины, сроки, маркетплейсы', lead: 'Пошлины за товарный знак в одном классе начинаются от 35 000 рублей. Турецкая регистрация в России не действует. С 1 марта 2027 года крупные маркетплейсы будут сверять данные правообладателя с реестром Роспатента.',
      sections: [
        { h: 'Сколько стоит товарный знак?', type: 'table', p: 'Пошлины за один класс и до 10 товаров. Услуги поверенного оплачиваются отдельно.', head: ['Этап', 'Пошлина', 'Срок'], rows: [
          ['Заявка и формальная экспертиза', '4 000 рублей', 'Около месяца'], ['Экспертиза обозначения', '13 000 рублей', 'До 12 месяцев; в сентябре 2026 года в среднем 5'], ['Регистрация и электронное свидетельство', '18 000 рублей', 'До 2 месяцев после оплаты'], ['Итого', '35 000 рублей', 'Обычно закладывайте 6–12 месяцев']] },
        { h: 'На кого оформить знак?', type: 'table', head: ['Вариант', 'Плюс', 'На что обратить внимание'], rows: [
          ['Иностранная компания', 'Бренд остаётся в головной компании', 'Обязателен российский патентный поверенный'], ['Своя компания в России', 'Может подать заявку сама', 'При продаже компании можно потерять и знак'], ['Международная заявка (Мадрид)', 'Несколько стран в одной заявке', 'Роспатент проводит экспертизу и может отказать'], ['Дистрибьютор', 'Не рекомендуем', 'Вернуть знак при разрыве иногда можно только через суд']] },
        { h: 'Порядок регистрации', type: 'steps', items: [
          ['Проверьте похожие знаки', 'Ищите написание и латиницей, и кириллицей.'],
          ['Выберите классы', 'Указывайте только товары, которые будете продавать. Неиспользуемые классы могут оспорить.'],
          ['Подайте заявку', 'Приоритет начинается с даты подачи. Надёжнее сделать это до выставки.'],
          ['Отвечайте в срок', 'На возражения экспертизы нужен ответ в установленный срок.'],
          ['Внесите знак на маркетплейс', 'Данные правообладателя должны совпадать с аккаунтом продавца.'] ] },
        { h: 'Что изменится на Wildberries и Ozon с 1 марта 2027 года?', type: 'text', p: ['Если продавец указал, что он правообладатель или лицензиат, площадка сверит номер знака, владельца и договор с реестром Роспатента. При расхождении карточку могут не опубликовать или снять.', 'Если товар иностранного бренда продаёте вы, понадобится зарегистрированный лицензионный договор. До [[warehouse|пробных онлайн-продаж]] лучше подать заявку на знак.'] },
        { h: 'Что важно для турецкого бренда?', type: 'text', p: ['Договоритесь с фабрикой, на кого оформляется знак, до первой поставки. Это защищает обе стороны: фабрика сохраняет бренд, а вы получаете лицензию и понятные условия.', 'Турецкая компания может вернуть 50% расходов через Министерство торговли Турции, если знак уже зарегистрирован в Турции. Напомните об этом партнёру.'] },
      ],
      faq: [['Действует ли турецкий товарный знак в России?', 'Нет. Нужна регистрация в Роспатенте или международная заявка с указанием России.'], ['Что делать, если знак уже зарегистрировал другой?', 'Можно оспаривать из-за недобросовестности или неиспользования в течение трёх лет. Результат не гарантирован, сначала посоветуйтесь с юристом.'], ['Можно ли продавать до регистрации?', 'Да, но без защиты. Владелец похожего знака может остановить продажи. Сначала проведите поиск и подайте заявку.'], ['На какой срок регистрируют знак?', 'На 10 лет с возможностью продления.']] }),
  },
};
