// EAC price guide and export guide. Rules checked on 1 January 2027 against the sources in `src`.
// Market prices are starting prices published by Moscow certification firms, never our own quotation. Recheck before each update.
const date = '2027-01-01';
const MIN = 'https://ticaret.gov.tr/data/5f6207d113b8768acc56d2a9/Rusya%20Pazar%20Bilgileri%20-%202026.pdf';
const eacSrc = [MIN, 'https://fsa.gov.ru/', 'https://ca.kontur.ru/articles/82706-registraciya_deklaracii_o_sootvetstvii', 'https://www.sk-sertifikat.ru/oplata', 'https://garantiso.ru/deklaracziya-o-sootvetstvii-tr-ts', 'https://redico.ru/sertifikat-sootvetstviya', 'https://www.kto.org.tr/slider_detay?id=285', 'https://rostest.com/news/marketplejsy-podklyuchayutsya-k-servisu-rosakkreditaczii-dlya-proverki-sertifikatov']
  // Supported documents list (EAC is on it): ticaret.gov.tr, EK-1/B, 02.12.2026;
const expSrc = [MIN, 'https://policy.trade.ec.europa.eu/news/eu-and-partners-expand-list-common-high-priority-items-further-weaken-russias-war-effort-2024-02-23_en', 'https://www.idmib.org.tr/bilgi-merkezi/duyuru/detay/ihracat-bedellerinin-yurda-getirilmesi-rusya-1859', 'https://www.kommersant.ru/doc/8829227'];
const eac = (p) => ({ guide: true, date, src: eacSrc, related: ['cert', 'sgr', 'znak'], ...p });
const exp = (p) => ({ guide: true, date, src: expSrc, related: ['consulting', 'cert', 'b2b'], ...p });

export default {
  tr: {
    gEac: eac({ slug: 'eac-belgesi-fiyati', nav: 'EAC belgesi fiyatı', short: 'EAC belgesi fiyatı ve süresi', blurb: 'Fiyatı ne belirler, ne kadar sürer, devlet desteği var mı?',
      title: 'EAC Belgesi Fiyatı 2027: Ücret, Süre, Nasıl Alınır | Coskun', desc: 'EAC belgesi fiyatı ne kadar? Moskova’da yayımlanan başlangıç ücretleri, beyan ve sertifika farkı, süre, belge sorgulama ve %50 devlet desteği.',
      h1: 'EAC belgesi fiyatı: ücret, süre ve başvuru', lead: 'Moskova’daki belgelendirme firmaları EAC beyanı için 9.000–12.500 rubleden, EAC sertifikası için 25.900–110.000 rubleden başlayan fiyatlar yayımlıyor. Son tutarı ürününüz, test sayısı ve belgenin parti mi seri üretim için mi alınacağı belirler.',
      sections: [
        { h: 'EAC belgesi ne kadar?', type: 'table', p: 'Moskova’daki firmaların sitelerinde yayımladığı başlangıç fiyatlarıdır. Ocak 2027’de bakıldı; bizim teklifimiz değildir.', head: ['Belge', 'Başlangıç fiyatı', 'Yayımlanan süre'], rows: [
          ['EAC beyanı, test raporları hazırsa', '9.000–12.500 ruble', '1–3 iş günü'], ['EAC beyanı, test yapılacaksa', '18.000 ruble', '1 haftadan başlar'], ['EAC sertifikası', '25.900–110.000 ruble', '2 hafta ile 4 ay arası']] },
        { h: 'Fiyatı ne belirler?', type: 'list', items: [
          ['Belge türü', 'Beyan çoğu üründe daha ucuz ve hızlıdır. Oyuncak ve bebek ürünleri gibi gruplarda sertifika zorunlu olabilir.'],
          ['Test sayısı', 'Malzemesi veya formülü farklı her ürün ayrı test isteyebilir. Aynı malzemeden renk seçenekleri çoğu zaman tek belgede toplanır.'],
          ['Parti veya seri üretim', 'Tek sevkiyat için parti belgesi alınır. Düzenli satacaksanız seri üretim belgesi daha ekonomiktir.'],
          ['Fabrika denetimi', 'Ticaret Bakanlığı’na göre 3 ve 5 yıllık sertifikalar uzman ziyaretinden sonra verilir.'],
          ['Rusya’daki temsilci', 'Başvuru sahibi Avrasya Ekonomik Birliği’nde kayıtlı olmalıdır. Temsilci ücreti fiyata dahil mi, mutlaka sorun.'],
          ['Ek giderler', 'Tercüme, numune gönderimi ve Rusça etiket genellikle ayrıdır.'] ] },
        { h: 'EAC belgesi nasıl alınır?', type: 'steps', items: [
          ['Ürünü tanımlayın', 'GTİP kodu, içerik ve kullanım amacı hangi teknik düzenlemenin geçerli olduğunu gösterir.'],
          ['Belge türünü belirleyin', 'Ürün beyan, sertifika veya [[sgr|SGR]] isteyebilir. Zorunlu değilse muafiyet mektubu alınır.'],
          ['Başvuru sahibini seçin', 'İthalatçınız, yazılı sözleşmeyle yetkilendirdiğiniz temsilci veya [[company|Rusya’daki şirketiniz]].'],
          ['Testi yaptırın', 'Numuneler yetkili laboratuvara gider.'],
          ['Kaydı kontrol edin', 'Belge numarasını resmî sicilde kendiniz arayın, sonra sevkiyata başlayın.'] ] },
        { h: 'EAC belgesi nasıl sorgulanır?', type: 'text', p: ['Belgenin gerçek olup olmadığını Rus Akreditasyon Kurumu’nun (Rosakkreditatsiya) sitesinde, fsa.gov.ru adresindeki sicilden görürsünüz. Ürün adı, üretici adresi, başvuru sahibi ve geçerlilik durumu sizin bilgilerinizle aynı olmalıdır.', '1 Eylül 2026’dan beri Wildberries ve Ozon gibi sitelerde zorunlu belgesi olan her ürünün sayfasında bu sicile bağlantı verilmesi gerekiyor. Sicilde görünmeyen belgeyle online satış yapılamaz.'] },
        { h: 'Devlet EAC masrafını karşılıyor mu?', type: 'text', p: ['Evet, kısmen. EAC Gümrük Birliği sertifikası, Ticaret Bakanlığı’nın desteklediği pazara giriş belgeleri listesindedir. Destek oranı %50’dir ve başvuru belgenin düzenlenme tarihinden itibaren 6 ay içinde yapılır. 2026 üst limiti şirket başına 19.728.672 TL idi; 2027 rakamını birliğinizden öğrenin.', 'Danışmanlık ücreti desteklenmez. EAC beyanının kapsama girip girmediğini ve hangi faturaların kabul edildiğini işleme başlamadan ihracatçı birliğinize sorun.'] },
      ],
      faq: [
        ['EAC belgesi kaç yıl geçerlidir?', 'Seri üretim sertifikası 1, 3 veya 5 yıllık olabilir. Beyan 1 yıldan 5 yıla kadar düzenlenir. Parti belgesi yalnızca o sevkiyat için geçerlidir.'],
        ['Çok ucuz EAC teklifi güvenilir mi?', 'Test yapılmadan bir günde belge vaat eden teklife dikkat edin. Kurum usulsüz belgeleri iptal ediyor ve malınız gümrükte kalabilir. Ödemeden önce test raporunu ve başvuru sahibini görün.'],
        ['Belge ithalatçının adına olursa ne olur?', 'İthalatçıyı değiştirdiğinizde belgeyi kullanamayabilirsiniz. Uzun süre satacaksanız belgeyi kendi temsilciniz veya kendi şirketiniz adına almak daha güvenlidir.'],
        ['EAC için ürünü Rusya’ya göndermem gerekir mi?', 'Test gerekiyorsa çoğunlukla evet. Yalnızca numune gider; kaç adet gerektiğini laboratuvar belirler.'],
        ['GOST belgesi EAC yerine geçer mi?', 'Ürün bir Avrasya teknik düzenlemesine giriyorsa geçmez. GOST R, bu düzenlemelerin dışında kalan bazı ürünlerde zorunlu, bazılarında isteğe bağlıdır.'] ] }),
    gExport: exp({ slug: 'rusyaya-ihracat-nasil-yapilir', nav: 'Rusya’ya ihracat', short: 'Rusya’ya ihracat nasıl yapılır?', blurb: 'Yasaklar, belgeler, gümrük vergisi, KDV ve ödeme.',
      title: 'Rusya’ya İhracat 2027: Belgeler, Vergi, Yasaklar | Coskun', desc: 'Rusya’ya ihracat yasak mı, hangi ürünler kısıtlı, hangi belgeler gerekir? Gümrük vergisi, %22 KDV, ödeme ve ilk sevkiyat adımları.',
      h1: 'Rusya’ya ihracat nasıl yapılır? Yasaklar, belgeler ve vergiler', lead: 'Rusya’ya ihracat yasak değildir; Türkiye genel bir ambargo uygulamıyor. Ancak bazı ürünler kısıtlıdır ve çoğu ürün için EAC belgesi, Rusça etiket ve Rusya’da bir ithalatçı gerekir. Genel KDV 1 Ocak 2026’dan beri %22’dir.',
      sections: [
        { h: 'Hangi ürünler yasak veya kısıtlı?', type: 'table', p: 'Listeler sık değişir. Sevkiyattan önce GTİP kodunuzu gümrük müşavirinizle ve bankanızla kontrol edin.', head: ['Ürün grubu', 'Durum', 'Ne yapmalısınız?'], rows: [
          ['Giyim, mobilya, gıda, kozmetik gibi sıradan ürünler', 'Serbest', 'Belge ve etiket şartını tamamlayın'],
          ['Çip, rulman, bazı kameralar, CNC tezgâhı gibi 50 kodluk “yüksek öncelikli” liste', 'Yaptırım riski var', 'Hukukçu ve banka onayı olmadan göndermeyin'],
          ['Domates', 'Kota var', 'Alıcıdan güncel kota durumunu isteyin'],
          ['Yaş meyve ve sebze', 'Bitki sağlık sertifikası gerekir; bazı firmalara yasak var', 'İl veya ilçe tarım müdürlüğüne başvurun'],
          ['Kırmızı et', 'Rusya almıyor', 'Karar değişmeden plan yapmayın'],
          ['Diğer hayvansal ürünler', 'Yalnızca onaylı firmalar', 'Tarım Bakanlığı üzerinden onay listesine girin']] },
        { h: 'Rusya’ya ihracat adımları', type: 'steps', items: [
          ['GTİP kodunu kesinleştirin', 'Kısıtlama, vergi ve belge bu koda göre değişir.'],
          ['Belge ve etiketi kontrol edin', '[[cert|EAC veya SGR]] gerekip gerekmediğine ve [[znak|Chestny Znak]] kapsamına bakın.'],
          ['İthalatçıyı belirleyin', 'Rus alıcı, distribütör veya [[company|kendi şirketiniz]] ithalatçı olabilir.'],
          ['Maliyeti hesaplayın', 'Navlun, gümrük vergisi, KDV, belge ve depo giderini satış fiyatına ekleyin.'],
          ['Ödeme yolunu deneyin', 'Büyük siparişten önce küçük bir ödemeyle bankanızın işlemi kabul ettiğini görün.'],
          ['İlk sevkiyatı küçük tutun', 'Belgeyi, etiketi ve gümrük sürecini az malla sınayın.'] ] },
        { h: 'Hangi belgeler gerekir?', type: 'table', head: ['Belge', 'Kim hazırlar?', 'Ne zaman?'], rows: [
          ['Satış sözleşmesi, fatura, çeki listesi', 'İhracatçı ve alıcı', 'Her sevkiyatta'], ['Gümrük beyannamesi', 'Gümrük müşaviri', 'Her sevkiyatta'], ['CMR, konşimento veya uçuş belgesi', 'Taşıyıcı', 'Her sevkiyatta'],
          ['EAC beyanı, EAC sertifikası veya SGR', 'Rusya’daki başvuru sahibi', 'Ürün kapsamdaysa, sevkiyattan önce'], ['Bitki veya veteriner sağlık sertifikası', 'Tarım il veya ilçe müdürlüğü', 'Bitkisel ve hayvansal üründe'], ['Menşe belgesi', 'Ticaret veya sanayi odası', 'Alıcı ya da gümrük isterse']] },
        { h: 'Gümrük vergisi ve KDV nasıl hesaplanır?', type: 'table', p: 'Ortalama gümrük vergisi %7,8, nihai ürünlerde yaklaşık %15’tir. Aşağıdaki %10 yalnızca örnektir; oran GTİP koduna göre değişir.', head: ['Kalem', 'Hesap', 'Örnek'], rows: [
          ['Gümrük değeri', 'Malın sınırdaki değeri', '100.000 ruble'], ['Gümrük vergisi', '%10 kabul edildi', '10.000 ruble'], ['KDV', '(100.000 + 10.000) × %22', '24.200 ruble'], ['Toplam vergi', '10.000 + 24.200', '34.200 ruble']] },
        { h: 'Ödemeyi nasıl alırsınız?', type: 'text', p: ['Ticaret Bakanlığı, alıcıyla güven oluşana kadar akreditif veya peşin ödeme öneriyor. SWIFT kısıtları nedeniyle her banka Rusya ödemesini kabul etmez; sözleşmeyi imzalamadan bankanızdan yazılı bilgi alın.', 'İhracat bedeli 180 gün içinde Türkiye’ye gelmelidir. Mevzuata göre Rusya satışlarında beyanname dövizle açılsa bile bedel Türk lirası olarak kabul edilebilir. Ödeme gecikirse vergi dairesinden ek süre istenebilir. Kaynağı belirsiz aracılarla ödeme almayın.'] },
        { h: 'Satışa hangi yoldan başlamalısınız?', type: 'list', items: [
          ['Alıcınız yoksa', '[[b2b|B2B görüşme]] veya [[fairs|Moskova’da bir fuar]] ile başlayın.'], ['Ürün Rusya’da yeniyse', '[[gTry|Şirket kurmadan deneme satışı]] gerçek talebi gösterir.'],
          ['Düzenli satış varsa', '[[company|Rusya’da şirket]] fiyatı ve stoku size bırakır.'], ['Belge eksikse', 'Önce [[gEac|EAC belgesi fiyatını ve süresini]] öğrenin.'] ] },
      ],
      faq: [
        ['Gümrükte öncelikli hat var mı?', 'Türkiye ile Rusya arasında gönüllü Basitleştirilmiş Gümrük Hattı (BGH) bulunuyor. Sevkiyat bilgileri TİM üzerinden önceden iletilir ve öncelikli geçiş amaçlanır. Güncel koşulları TİM’den teyit edin.'], ['Markamı ihracattan önce tescil ettirmeli miyim?', 'Evet. Türkiye tescili Rusya’da korumaz ve distribütör markayı kendi adına alabilir. [[gBrand|Marka tescili rehberinde]] ücret ve destek var.'],
        ['Türk mallarına indirimli gümrük vergisi var mı?', 'Hayır. Türkiye 12 Ekim 2021’de Avrasya Ekonomik Birliği’nin indirimli vergi listesinden çıkarıldı. Genel oranlar uygulanıyor.'],
        ['Rusya’da KDV oranı kaç?', 'Genel oran %22’dir. Bazı gıdalar, çocuk ürünleri, kitaplar, ilaçlar ve tıbbi ürünlerde %10 uygulanır.'],
        ['Avrupa’dan aldığım malı Türkiye üzerinden Rusya’ya gönderebilir miyim?', 'Önce hukukçunuza sorun. AB menşeli birçok ürün yaptırım kapsamındadır ve Avrupalı satıcının sözleşmesinde Rusya’ya satış yasağı bulunabilir. Bu tür sevkiyatlara aracılık etmiyoruz.'],
        ['Gümrükte düşük fatura değeri sorun olur mu?', 'Evet. Rus gümrüğü birçok üründe referans fiyat kullanır ve bunun altındaki beyanı kabul etmeyebilir. Faturada gerçek değeri yazın.'],
        ['Rusya’ya ihracat için Rusya’da şirketim olmalı mı?', 'Hayır. Rus bir ithalatçı yeterlidir. Kendi şirketiniz, satış düzenli hâle geldiğinde avantaj sağlar.'] ] }),
  },

  en: {
    gEac: eac({ slug: 'eac-certificate-cost', nav: 'EAC certificate cost', short: 'EAC certificate cost and timing', blurb: 'What sets the price, how long it takes and how to verify it.',
      title: 'EAC Certificate Cost 2027: Price, Timing, Steps | Coskun', desc: 'How much does an EAC certificate cost? Starting prices published in Moscow, declaration or certificate, timing, how to apply and how to verify a document.',
      h1: 'EAC certificate cost: price, timing and application', lead: 'Certification firms in Moscow publish starting prices of RUB 9,000–12,500 for an EAC declaration and RUB 25,900–110,000 for an EAC certificate. The final amount depends on your product, the number of tests and whether the document covers one batch or serial production.',
      sections: [
        { h: 'How much does an EAC document cost?', type: 'table', p: 'These are starting prices published by firms in Moscow, checked in January 2027. They are not our quotation.', head: ['Document', 'Starting price', 'Published timing'], rows: [
          ['EAC declaration, test reports ready', 'RUB 9,000–12,500', '1–3 working days'], ['EAC declaration with testing', 'RUB 18,000', 'From 1 week'], ['EAC certificate', 'RUB 25,900–110,000', '2 weeks to 4 months']] },
        { h: 'What sets the price?', type: 'list', items: [
          ['Type of document', 'A declaration is cheaper and faster for most products. Groups such as toys and baby products may need a certificate.'],
          ['Number of tests', 'Each product with a different material or formula may need its own test. Colour variants of one material can often share a document.'],
          ['Batch or serial production', 'A batch document covers one shipment. If you sell regularly, a serial production document costs less over time.'],
          ['Factory audit', 'According to the Turkish Ministry of Trade, 3- and 5-year certificates follow a visit by an expert.'],
          ['Representative in the union', 'The applicant must be registered in the Eurasian Economic Union. Ask whether the representative’s fee is included.'],
          ['Extra costs', 'Translation, sample shipping and the Russian label are usually separate.'] ] },
        { h: 'How do you get an EAC certificate?', type: 'steps', items: [
          ['Describe the product', 'HS code, composition and intended use show which technical regulation applies.'],
          ['Settle the document type', 'The product may need a declaration, a certificate or an [[sgr|SGR]]. If none is mandatory, an exemption letter is obtained.'],
          ['Choose the applicant', 'Your importer, a representative authorised by written contract, or [[company|your own Russian company]].'],
          ['Have the product tested', 'Samples go to an authorised laboratory.'],
          ['Check the record', 'Look up the document number in the official register yourself before you ship.'] ] },
        { h: 'How do you verify an EAC certificate?', type: 'text', p: ['Search the register of the Russian accreditation agency (Rosakkreditatsiya) at fsa.gov.ru. The product name, manufacturer’s address, applicant and status should match your own details.', 'Since 1 September 2026, every product page on sites such as Wildberries and Ozon must link to this register if the product needs a mandatory document. Without a valid record you cannot sell online.'] },
        { h: 'Can you recover part of the cost?', type: 'text', p: ['Companies based in Türkiye can. The EAC customs union certificate is on the Ministry of Trade’s list of supported market entry documents. Support is 50% and the application is due within 6 months of the document’s issue date. Consulting fees are not covered.', 'If you export from another country, ask your export promotion agency about similar support before you start. Some programmes refuse costs paid before approval.'] },
      ],
      faq: [
        ['How long is an EAC certificate valid?', 'A serial production certificate can run for 1, 3 or 5 years. A declaration is issued for 1 to 5 years. A batch document covers only that shipment.'],
        ['Is a very cheap EAC offer safe?', 'Be careful with offers that promise a document in a day without testing. The agency cancels irregular documents and your goods can be held at customs. See the test report and the applicant’s name before you pay.'],
        ['What if the document is in the importer’s name?', 'You may not be able to use it after changing importers. For long-term sales it is safer to hold it through your own representative or company.'],
        ['Do I have to send products to Russia for EAC?', 'Usually yes if testing is required. Only samples are sent; the laboratory tells you how many.'],
        ['Does a GOST certificate replace EAC?', 'Not if the product falls under a Eurasian technical regulation. GOST R is mandatory for some products outside those regulations and voluntary for others.'] ] }),
    gExport: exp({ slug: 'how-to-export-to-russia', nav: 'Export to Russia', short: 'How to export to Russia', blurb: 'Restrictions, documents, customs duty, VAT and payment.',
      title: 'How to Export to Russia 2027: Documents and Duty | Coskun', desc: 'How to export to Russia: restricted products, required documents, customs duty, 22% VAT, payment and the steps for a first shipment.',
      h1: 'How to export to Russia: restrictions, documents and taxes', lead: 'Whether you can export to Russia depends first on the rules of your own country; many countries restrict some or most goods. Where trade is allowed, most products need an EAC document, a Russian label and an importer in Russia. Standard VAT has been 22% since 1 January 2026.',
      sections: [
        { h: 'Which products are banned or restricted?', type: 'table', p: 'Lists change often. Check your HS code with a customs broker and your bank before shipping.', head: ['Product group', 'Status', 'What to do'], rows: [
          ['Ordinary goods such as clothing, furniture, food and cosmetics', 'Depends on your country', 'Check home-country sanctions, then documents and labels'],
          ['The 50-code “high priority” list: chips, bearings, some cameras, CNC machine tools', 'Sanctions risk', 'Do not ship without legal and bank clearance'],
          ['Tomatoes from Türkiye', 'Quota applies', 'Ask the buyer for the current quota status'],
          ['Fresh fruit and vegetables', 'Plant health certificate needed; some exporters are barred', 'Apply to your plant health authority'],
          ['Red meat from Türkiye', 'Russia does not accept it', 'Do not plan until the decision changes'],
          ['Other animal products', 'Approved establishments only', 'Get on the approved list through your veterinary authority']] },
        { h: 'Steps to export to Russia', type: 'steps', items: [
          ['Confirm the HS code', 'Restrictions, duty and documents all follow this code.'],
          ['Check documents and labels', 'Find out whether you need [[cert|EAC or SGR]] and whether [[znak|Chestny Znak]] applies.'],
          ['Decide who imports', 'A Russian buyer, a distributor or [[company|your own company]] can be the importer.'],
          ['Calculate the landed cost', 'Add freight, duty, VAT, certification and storage to your selling price.'],
          ['Test the payment route', 'Before a large order, make sure your bank accepts a small payment.'],
          ['Keep the first shipment small', 'Test the document, label and customs process with few goods.'] ] },
        { h: 'Which documents do you need?', type: 'table', head: ['Document', 'Who prepares it', 'When'], rows: [
          ['Sales contract, invoice, packing list', 'Exporter and buyer', 'Every shipment'], ['Customs declaration', 'Customs broker', 'Every shipment'], ['CMR, bill of lading or air waybill', 'Carrier', 'Every shipment'],
          ['EAC declaration, EAC certificate or SGR', 'Applicant in Russia', 'If covered, before shipping'], ['Plant or veterinary health certificate', 'Competent authority', 'Plant and animal products'], ['Certificate of origin', 'Chamber of commerce', 'If the buyer or customs asks']] },
        { h: 'How are customs duty and VAT calculated?', type: 'table', p: 'The average duty is 7.8%, and about 15% on finished goods. The 10% below is only an example; the rate depends on the HS code.', head: ['Item', 'Calculation', 'Example'], rows: [
          ['Customs value', 'Value of the goods at the border', 'RUB 100,000'], ['Customs duty', '10% assumed', 'RUB 10,000'], ['VAT', '(100,000 + 10,000) × 22%', 'RUB 24,200'], ['Total tax', '10,000 + 24,200', 'RUB 34,200']] },
        { h: 'How do you get paid?', type: 'text', p: ['Until you trust the buyer, prefer a letter of credit or payment in advance. Because of SWIFT restrictions many banks do not accept payments from Russia, so ask your bank in writing before you sign the contract.', 'Make sure the payer named in the transfer matches the buyer in the contract. Do not accept payment from unknown third parties; it can cause problems with your bank and with Russian customs.'] },
        { h: 'Which route should you start with?', type: 'list', items: [
          ['You have no buyer yet', 'Start with [[b2b|B2B meetings]] or [[fairs|a trade fair in Moscow]].'], ['The product is new to Russia', 'A [[gTry|trial sale without a company]] shows real demand.'],
          ['Sales are regular', '[[company|Your own Russian company]] gives you control of price and stock.'], ['Documents are missing', 'First check [[gEac|EAC cost and timing]].'] ] },
      ],
      faq: [
        ['Should I register my trademark before exporting?', 'Yes. Protection at home does not cover Russia, and a distributor could register the brand first. See the [[gBrand|trademark guide]].'],
        ['Is there a reduced customs duty for my country?', 'It depends on origin. In October 2021 the Eurasian Economic Union removed 75 countries, including Türkiye and China, from its preference list. Ask your broker about your country and product.'],
        ['What is the VAT rate in Russia?', 'The standard rate is 22%. Some foods, children’s products, books, medicines and medical goods are taxed at 10%.'],
        ['Can I send EU goods to Russia through Türkiye?', 'Ask a lawyer first. Many EU products are under sanctions and the European seller’s contract may forbid resale to Russia. We do not handle such shipments.'],
        ['Is a low invoice value a problem at customs?', 'Yes. Russian customs uses reference prices for many products and may reject a lower value. State the real value on the invoice.'],
        ['Do I need a company in Russia to export there?', 'No. A Russian importer is enough. Your own company helps once sales become regular.'] ] }),
  },

  ru: {
    gEac: eac({ slug: 'stoimost-sertifikata-eac', nav: 'Стоимость ЕАС', short: 'Стоимость и сроки документов ЕАС', blurb: 'От чего зависит цена, сколько ждать и как проверить документ.',
      title: 'Сертификат ЕАС: стоимость и сроки в 2027 году | Coskun', desc: 'Сколько стоит декларация и сертификат ЕАС: опубликованные цены в Москве, сроки, кто может быть заявителем, как проверить документ в реестре.',
      h1: 'Сертификат ЕАС: стоимость, сроки и порядок оформления', lead: 'Московские центры публикуют цены от 9 000–12 500 рублей за декларацию ЕАС и от 25 900–110 000 рублей за сертификат. Итог зависит от товара, числа испытаний и от того, нужен документ на партию или на серийный выпуск.',
      sections: [
        { h: 'Сколько стоит документ ЕАС?', type: 'table', p: 'Это начальные цены с сайтов московских центров, проверены в январе 2027 года. Это не наше предложение.', head: ['Документ', 'Цена от', 'Заявленный срок'], rows: [
          ['Декларация ЕАС с готовыми протоколами', '9 000–12 500 рублей', '1–3 рабочих дня'], ['Декларация ЕАС с испытаниями', '18 000 рублей', 'от 1 недели'], ['Сертификат ЕАС', '25 900–110 000 рублей', 'от 2 недель до 4 месяцев']] },
        { h: 'От чего зависит цена?', type: 'list', items: [
          ['Вид документа', 'Для большинства товаров декларация дешевле и быстрее. Для игрушек и части детских товаров может быть обязателен сертификат.'],
          ['Число испытаний', 'Товары из разных материалов или с разным составом могут требовать отдельных испытаний. Цвета одного материала часто входят в один документ.'],
          ['Партия или серия', 'Документ на партию действует для одной поставки. При регулярных продажах выгоднее документ на серийный выпуск.'],
          ['Анализ производства', 'По данным Министерства торговли Турции, сертификаты на 3 и 5 лет выдают после визита эксперта на фабрику.'],
          ['Заявитель', 'Он должен быть зарегистрирован в ЕАЭС. Спросите, входит ли в цену договор уполномоченного лица.'],
          ['Дополнительные расходы', 'Перевод, доставка образцов и этикетка на русском языке обычно оплачиваются отдельно.'] ] },
        { h: 'Как получить сертификат ЕАС?', type: 'steps', items: [
          ['Опишите товар', 'Код ТН ВЭД, состав и назначение показывают, какой технический регламент применяется.'],
          ['Определите вид документа', 'Товару может понадобиться декларация, сертификат или [[sgr|СГР]]. Если подтверждение не обязательно, оформляют отказное письмо.'],
          ['Выберите заявителя', 'Это импортёр, уполномоченное по договору лицо или [[company|ваша компания в России]].'],
          ['Проведите испытания', 'Образцы направляют в аккредитованную лабораторию.'],
          ['Проверьте запись', 'До отгрузки сами найдите номер документа в официальном реестре.'] ] },
        { h: 'Как проверить сертификат ЕАС?', type: 'text', p: ['Найдите документ в реестре Росаккредитации на сайте fsa.gov.ru. Название товара, адрес изготовителя, заявитель и статус должны совпадать с вашими данными.', 'С 1 сентября 2026 года в карточке товара на Wildberries, Ozon и других площадках должна быть ссылка на запись в реестре, если для товара обязательно подтверждение соответствия. Без действующей записи продавать онлайн нельзя.'] },
        { h: 'Что важно для товара из Турции?', type: 'text', p: ['Турецкая фабрика сама заявителем быть не может. Она подписывает договор с уполномоченным лицом в ЕАЭС или работает через импортёра. Мы общаемся с фабрикой на турецком языке и собираем состав, фото, техническое описание и данные о производстве.', 'Турецкий экспортёр может вернуть 50% расходов на сертификат через Министерство торговли Турции. Об этом полезно напомнить поставщику, когда вы обсуждаете, кто платит за документы.'] },
      ],
      faq: [
        ['Сколько лет действует сертификат ЕАС?', 'Сертификат на серийный выпуск может действовать 1, 3 или 5 лет, декларация — от 1 года до 5 лет. Документ на партию действует только для этой поставки.'],
        ['Можно ли доверять очень дешёвому предложению?', 'Осторожно относитесь к обещанию оформить документ за день без испытаний. Росаккредитация прекращает действие документов с нарушениями, и товар может остановиться на таможне. До оплаты посмотрите протокол и данные заявителя.'],
        ['Что если документ оформлен на другого импортёра?', 'Вы, скорее всего, не сможете им пользоваться без договора с заявителем. Для своих поставок оформляйте документ на себя или на уполномоченное лицо фабрики.'],
        ['Нужно ли привозить образцы?', 'Если нужны испытания, обычно да. Количество образцов называет лаборатория.'],
        ['Заменяет ли ГОСТ Р документ ЕАС?', 'Нет, если на товар распространяется технический регламент ЕАЭС. ГОСТ Р применяют к части товаров вне этих регламентов.'] ] }),
    gExport: exp({ slug: 'kak-vvezti-tovar-v-rossiyu', nav: 'Ввоз товара в Россию', short: 'Как ввезти товар в Россию из Турции', blurb: 'Ограничения, документы, пошлина, НДС и оплата.',
      title: 'Как ввезти товар из Турции в Россию в 2027 году | Coskun', desc: 'Импорт из Турции в Россию: какие товары ограничены, какие документы нужны, как посчитать пошлину и НДС 22%, как организовать первую поставку.',
      h1: 'Как ввезти товар из Турции в Россию: документы и налоги', lead: 'Импорт из Турции в Россию разрешён, общего запрета нет. Для части товаров действуют ограничения, а большинству нужны документ ЕАС, этикетка на русском языке и импортёр в России. Общая ставка НДС с 1 января 2026 года — 22%.',
      sections: [
        { h: 'Какие товары запрещены или ограничены?', type: 'table', p: 'Списки часто меняются. До отгрузки проверьте код ТН ВЭД с таможенным представителем и банком.', head: ['Группа товаров', 'Статус', 'Что делать'], rows: [
          ['Обычные товары: одежда, мебель, продукты, косметика', 'Разрешены', 'Оформите документы и этикетку'],
          ['Список из 50 кодов «высокого приоритета»: чипы, подшипники, часть камер, станки с ЧПУ', 'Санкционный риск', 'Не заказывайте без проверки юриста и банка'],
          ['Томаты', 'Действует квота', 'Уточните остаток квоты'],
          ['Свежие овощи и фрукты', 'Нужен фитосанитарный сертификат; части поставщиков ввоз запрещён', 'Проверьте поставщика в списках Россельхознадзора'],
          ['Красное мясо', 'Не ввозится', 'Не планируйте до отмены ограничения'],
          ['Другая животная продукция', 'Только аттестованные предприятия', 'Проверьте предприятие в реестре Россельхознадзора']] },
        { h: 'Порядок импорта из Турции', type: 'steps', items: [
          ['Определите код ТН ВЭД', 'От него зависят ограничения, пошлина и документы.'],
          ['Проверьте документы и маркировку', 'Узнайте, нужны ли [[cert|ЕАС или СГР]] и распространяется ли [[znak|«Честный знак»]].'],
          ['Решите, кто импортёр', 'Это может быть ваша компания, дистрибьютор или [[company|российская компания поставщика]].'],
          ['Посчитайте полную стоимость', 'Добавьте доставку, пошлину, НДС, документы и склад.'],
          ['Проверьте путь оплаты', 'До крупного заказа проведите небольшой платёж и убедитесь, что банк его принимает.'],
          ['Начните с небольшой партии', 'На ней проверяют документы, этикетку и таможню.'] ] },
        { h: 'Какие документы нужны?', type: 'table', head: ['Документ', 'Кто готовит', 'Когда'], rows: [
          ['Контракт, инвойс, упаковочный лист', 'Экспортёр и покупатель', 'При каждой поставке'], ['Таможенная декларация', 'Таможенный представитель', 'При каждой поставке'], ['CMR, коносамент или авианакладная', 'Перевозчик', 'При каждой поставке'],
          ['Декларация ЕАС, сертификат ЕАС или СГР', 'Заявитель в ЕАЭС', 'Если требуется, до отгрузки'], ['Фитосанитарный или ветеринарный сертификат', 'Ведомство в Турции', 'Для растительной и животной продукции'], ['Сертификат происхождения', 'Торговая палата в Турции', 'По запросу покупателя или таможни']] },
        { h: 'Как посчитать пошлину и НДС?', type: 'table', p: 'Средняя пошлина — 7,8%, на готовые товары около 15%. Ставка 10% ниже взята для примера, она зависит от кода ТН ВЭД.', head: ['Показатель', 'Расчёт', 'Пример'], rows: [
          ['Таможенная стоимость', 'Стоимость товара на границе', '100 000 рублей'], ['Пошлина', 'принята 10%', '10 000 рублей'], ['НДС', '(100 000 + 10 000) × 22%', '24 200 рублей'], ['Всего налогов', '10 000 + 24 200', '34 200 рублей']] },
        { h: 'Как оплатить поставщику?', type: 'text', p: ['Способ оплаты согласуйте до подписания контракта: не каждый турецкий банк принимает платежи из России. Попросите поставщика получить ответ своего банка письменно.', 'Если платёж идёт через агента, сохраните агентский договор, контракт и платёжные документы. Таможня запрашивает их и проверяет, не нужно ли включить комиссию в таможенную стоимость.'] },
        { h: 'С чего начать?', type: 'list', items: [
          ['Поставщика ещё нет', 'Начните с [[b2b|B2B-встреч]] или [[fairs|выставки в Москве]], где бывают турецкие компании.'], ['Товар новый для рынка', '[[gTry|Пробные продажи]] покажут реальный спрос.'],
          ['Поставщик хочет работать сам', 'Ему может подойти [[company|своя компания в России]].'], ['Нет документов', 'Сначала узнайте [[gEac|стоимость и сроки ЕАС]].'] ] },
      ],
      faq: [
        ['Нужен ли товарный знак для импорта бренда?', 'Если товар продаётся под брендом фабрики, получите её письменное разрешение или лицензию. Подробнее — в [[gBrand|руководстве о товарном знаке]].'],
        ['Есть ли льготная пошлина на турецкие товары?', 'Нет. С 12 октября 2021 года Турция исключена из списка стран с тарифными преференциями ЕАЭС. Действуют общие ставки.'],
        ['Какой НДС при ввозе?', 'Общая ставка — 22%. Для части продуктов, детских товаров, книг, лекарств и медицинских изделий — 10%.'],
        ['Можно ли ввезти европейский товар через Турцию?', 'Сначала посоветуйтесь с юристом. Многие товары из ЕС попадают под санкции, а договор европейского продавца может запрещать продажу в Россию. Такими поставками мы не занимаемся.'],
        ['Можно ли занизить стоимость в инвойсе?', 'Нет. Таможня использует справочные цены и может не принять заниженную стоимость. Указывайте реальную цену.'],
        ['Кто отвечает за этикетку и маркировку?', 'Импортёр. Он передаёт фабрике текст этикетки и коды, а нанести их нужно до подачи таможенной декларации.'] ] }),
  },
};
