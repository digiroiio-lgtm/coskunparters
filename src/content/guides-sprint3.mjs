// Supplier/buyer search, marking cost for imports, India–Russia trade. Checked on 1 January 2027.
// Recheck first: India–EAEU free trade talks, freight quotes, code price (RUB 0.50 + VAT), fines under Article 15.12.
const date = '2027-01-01';
const fSrc = ['https://egrul.nalog.ru/', 'https://mersis.ticaret.gov.tr/', 'https://www.ticaretsicil.gov.tr/', 'https://hanasolution.org/insights/how-to-verify-a-turkish-manufacturer', 'https://kontur.ru/articles/2433'];
const mSrc = ['https://kontur.ru/markirovka/spravka/86591-stoimost_markirovki_chestnyy_znak', 'https://kontur.ru/articles/6476', 'https://www.pro-goszakaz.ru/article/105257-import-markirovannyh-tovarov-kak-proyti-tamozhnyu-bez-zaderzhek', 'https://certification.vnesenie-v-reestr.ru/certification/markirovka-na-tamozhennom-sklade-i-svh-chestnyy-znak'];
const iSrc = ['https://sber.bank.in/media/publications/pathways-of-cooperation-russia-india-cargo-routes', 'https://belrus.ru/info/eek-obnovila-perechni-stran-polzovatelej-edinoj-sistemy-tarifnyx-preferencij-eaes', 'https://alfastar-spb.com/news/tarifnye-preferentsii', 'https://trade-war.org/articles/russia-india-eaeu-free-trade-talks', 'https://novoscivis.com/en/resources/blog/india-russia-economic-corridor-business-guide'];
const F = (p) => ({ guide: true, date, src: fSrc, related: ['b2b', 'interp', 'consulting'], ...p });
const M = (p) => ({ guide: true, date, src: mSrc, related: ['znak', 'cert', 'warehouse'], ...p });
const I = (p) => ({ guide: true, date, src: iSrc, related: ['consulting', 'cert', 'b2b'], ...p });

export default {
  tr: {
    gFind: F({ slug: 'rusyada-musteri-bulma', nav: 'Rusya’da müşteri bulma', short: 'Rusya’da müşteri nasıl bulunur?', blurb: 'Alıcı kanalları, INN ile firma kontrolü ve ilk teklif.',
      title: 'Rusya’da Müşteri Bulma 2027: INN ile Firma Sorgulama', desc: 'Rusya’da ithalatçı ve müşteri nasıl bulunur? Alıcı bulma kanalları, INN ile ücretsiz firma sorgulama, ilk teklif ve dolandırıcılık işaretleri.',
      h1: 'Rusya’da müşteri bulma ve firmayı INN ile sorgulama', lead: 'Rusya’da müşteri bulmanın en etkili yolu, doğru alıcı tipini seçip firmayı teklif vermeden önce kontrol etmektir. Her Rus şirketinin INN adlı vergi numarası vardır; bu numarayla resmî sicilden ücretsiz sorgu yapabilirsiniz.',
      sections: [
        { h: 'Rus alıcıyı nerede bulabilirsiniz?', type: 'table', head: ['Kanal', 'Ne zaman uygun?', 'Dikkat'], rows: [
          ['Moskova fuarları', 'Ürünü göstermek ve çok alıcı görmek için', 'Randevuları fuardan önce alın'], ['Ticaret heyeti ve B2B görüşme', 'Belirli firmalarla konuşmak için', 'Alıcı profilini baştan yazın'], ['Ticaret Müşavirliği', 'Ücretsiz ilk bilgi için', 'Liste güncelliğini kendiniz kontrol edin'], ['Gümrük veri tabanları', 'Aynı ürünü kimlerin aldığını görmek için', 'Rus verilerinin kapsamı sınırlı olabilir'], ['Pazaryerleri', 'Online satıcıyı ve fiyatı görmek için', 'Satıcının yasal adına ve INN’ine bakın']] },
        { h: 'INN sorgusunda neye bakılır?', type: 'list', items: [
          ['Şirket faal mi?', 'egrul.nalog.ru adresinde INN ile arayın. Kapatma veya iflas kaydı varsa durun.'],
          ['Ne zaman kuruldu?', 'Çok yeni şirketle büyük vadeli satış yapmayın.'],
          ['Yetkili kim?', 'Sözleşmeyi imzalayan kişi genel müdür mü, vekâleti var mı?'],
          ['Faaliyeti uyuyor mu?', 'Kayıtlı iş alanı ürününüzle hiç ilgili değilse nedenini sorun.'] ] },
        { h: 'İlk temastan siparişe', type: 'steps', items: [
          ['Alıcı tipini seçin', 'İthalatçı, distribütör, zincir veya online satıcı için ayrı teklif gerekir.'],
          ['Bir sayfalık Rusça teklif hazırlayın', 'Ürün, GTİP, asgari sipariş, fiyat, teslim yeri ve belge durumu yeterli.'],
          ['Yazın ve aynı hafta arayın', 'Yalnız e-posta çoğu zaman yanıtsız kalır. Rusça telefon görüşmesi ilgiyi doğrular.'],
          ['Firmayı kontrol edin', 'INN, referans, yaptırım listesi ve banka bilgisi birlikte incelenir.'],
          ['Numune gönderin', 'Numunenin bedelini ve geri bildirim tarihini baştan konuşun.'],
          ['Küçük siparişle başlayın', 'İlk işte peşinat veya başka bir ödeme güvencesi isteyin.'] ] },
        { h: 'Hangi durumda satışı durdurmalısınız?', type: 'table', head: ['İşaret', 'Ne yapmalı?'], rows: [
          ['Ödeme sözleşmedeki firmadan gelmiyor', 'Banka ve avukat onayı olmadan kabul etmeyin'], ['Alıcı düşük fatura istiyor', 'Reddedin; iki taraf için de suç olabilir'], ['Sizden ön ücret veya komisyon isteniyor', 'Hizmeti ve alıcıyı doğrulamadan ödemeyin'], ['Banka hesabı son anda değişiyor', 'Bilinen telefonla arayıp teyit edin'], ['Son kullanıcı açıklanmıyor', 'Yaptırım riski netleşmeden sevk etmeyin']] },
        { h: 'Biz nasıl yardımcı oluyoruz?', type: 'text', p: ['Alıcıları Rusça arar, INN kaydını kontrol eder ve ilgilenenlerle görüşme ayarlarız. Sonuçları firma, yetkili, ilgi düzeyi ve sonraki adımla raporlarız. Ayrıntılar [[b2b|B2B görüşme hizmetinde]].', 'Satış garantisi vermeyiz. Ürününüz pazara hazır değilse önce [[gExport|ihracat şartlarını]] ve [[gEac|belge durumunu]] tamamlamanızı öneririz.'] },
      ],
      faq: [['INN nedir?', 'Rusya’daki vergi numarasıdır. Şirketlerde 10, kişisel işletmelerde 12 hanelidir.'], ['Rusça bilmeden müşteri bulabilir miyim?', 'Fuarda ilk temas kurulabilir, ama fiyat ve takip görüşmesi için Rusça konuşan biri gerekir.'], ['Hazır firma listesi işe yarar mı?', 'Yalnız başlangıç için. Listeler eskir; telefonla doğrulanmamış bir adres satış getirmez.'], ['Rus alıcıya vadeli satış yapmalı mıyım?', 'İlk siparişte önermiyoruz. Ödeme geçmişi oluştuktan sonra küçük bir limitle başlayın.']] }),
    gMark: M({ slug: 'chestny-znak-kod-maliyeti', nav: 'Chestny Znak maliyeti', short: 'Chestny Znak kodu ne kadar?', blurb: 'Kod ücreti, etiketleme yeri, ceza ve gümrük adımları.',
      title: 'Chestny Znak Kodu Ne Kadar? 2027 Maliyet ve Cezalar', desc: 'Chestny Znak kod ücreti 2027’de KDV dahil 0,61 ruble. Etiketi fabrikada mı depoda mı basmalı, gümrükte ne kontrol edilir, kodsuz satışta ceza ne kadar?',
      h1: 'Chestny Znak kodu ne kadar ve nerede basılır?', lead: 'Bir Chestny Znak kodunun ücreti KDV dahil 0,61 rubledir. 10.000 ürün için kod bedeli 6.100 ruble eder. Asıl maliyeti etiket, işçilik, yazılım ve hatalı koddan doğan gecikme oluşturur.',
      sections: [
        { h: 'Toplam maliyet hangi kalemlerden oluşur?', type: 'table', head: ['Kalem', 'Tutar', 'Not'], rows: [
          ['Kod', '0,50 ruble + %22 KDV = 0,61 ruble', 'Her ürün için bir kod'], ['Elektronik imza', 'Hizmet verene göre', 'Rusya’daki ithalatçı alır'], ['Barkod (GTIN)', 'Üreticinin barkodu kullanılabilir', 'Bu durumda Rus barkod üyeliği gerekmez'], ['Etiket ve işçilik', 'Ürün ve adede göre', 'Fabrikada genellikle daha kolay'], ['Gümrük deposunda etiketleme', 'Yayımlanan bir örnek: 25.000 rubleden başlıyor', 'Bizim fiyatımız değildir; depo ücreti ayrıdır']] },
        { h: 'Fabrikada mı, depoda mı basmalısınız?', type: 'table', head: ['Konu', 'Türkiye’deki fabrika', 'Rusya’da gümrük deposu'], rows: [
          ['Uygun olduğu iş', 'Düzenli ve büyük üretim', 'Küçük veya karışık parti'], ['Hız', 'Gümrükte ek işlem azalır', 'Açma, etiketleme ve kontrol süresi eklenir'], ['Risk', 'Yanlış ürüne yanlış kod', 'Depo ücreti ve gecikme'], ['Kontrol', 'Her rulodan örnek okutun', 'Depo her ürünü okutabilir']] },
        { h: 'Koddan satışa yedi adım', type: 'steps', items: [
          ['Ürünün kapsamını kontrol edin', 'GTİP ve ürün tanımına bakın. Yeni ürünler için [[gZnak|2027 takvimi]].'],
          ['İthalatçıyı kaydedin', 'Kodları Rusya’daki ithalatçı sipariş eder.'],
          ['Ürün kartını açın', 'Barkod, marka, model ve geçerli [[cert|belge]] aynı ürüne ait olmalı.'],
          ['Kodları fabrikaya gönderin', 'Dosyayı değiştirmeyin; her kodu yalnız bir kez basın.'],
          ['Basımı bildirin', 'İthalatçı, kodların uygulandığını sisteme girer.'],
          ['Gümrük beyannamesine ekleyin', 'Kodlar veya koli kodları beyannamede gösterilir.'],
          ['Satışa açın', 'Giriş kaydı tamamlandıktan sonra ürün depodan çıkar.'] ] },
        { h: 'Kodsuz satışın cezası ne kadar?', type: 'text', p: ['Çoğu ürün grubunda şirkete 50.000–300.000 ruble, sorumlu yöneticiye 5.000–10.000 ruble ceza ve ürüne el koyma uygulanabilir. Büyük tutarlı işlemlerde cezai sorumluluk da doğabilir.', 'Ceza yalnız eksik etiket için değildir. Sisteme yanlış veya geç bilgi vermek şirkete 50.000–100.000 ruble ceza getirebilir.'] },
        { h: 'En sık yapılan hatalar', type: 'list', items: [
          ['Aynı kodu çoğaltmak', 'Her ürün farklı kod taşır. Fotokopi kod satışta reddedilir.'],
          ['Belgeyi sonra düşünmek', 'Sistem belgeyi resmî sicille karşılaştırır. Yanlış belgeyle ürün satışa açılmaz.'],
          ['Kodu dikişe veya kıvrıma basmak', 'Okutma başarısız olur ve ürün yeniden etiketlenir.'],
          ['Fazla kodu kontrolsüz bırakmak', 'Kullanılmayan kodları takip edin ve ithalatçıya bildirin.'] ] },
      ],
      faq: [['Türk firması Chestny Znak’a kendi adına kaydolabilir mi?', 'İthal üründe kod işlemlerini Rusya’daki ithalatçı yürütür. Kendi Rus şirketiniz varsa bu rolü o üstlenir.'], ['Kod dosyasının süresi var mı?', 'Basım ve bildirim süresi ürün grubuna göre değişir. Kodu üretimden çok önce sipariş etmeyin.'], ['Numune için kod gerekir mi?', 'Satılmayacak bazı numuneler muaf olabilir. Gümrük açıklaması ve kullanım amacı sevkiyattan önce netleşmelidir.'], ['Kodları siz yönetebilir misiniz?', 'Evet. Kayıt, ürün kartı, sipariş ve fabrika talimatını [[znak|Chestny Znak hizmetimizde]] birlikte yürütüyoruz.']] }),
    gIndia: I({ slug: 'hindistan-rusya-ticareti', nav: 'Hindistan–Rusya ticareti', short: 'Hindistan’dan Rusya’ya ürün satışı', blurb: 'Güzergâh, gümrük, ödeme ve belgeler.',
      title: 'Hindistan’dan Rusya’ya İhracat 2027: Yol, Gümrük, Ödeme', desc: 'Hindistan’dan Rusya’ya ürün satışı: deniz yolu süreleri, gümrük indirimi var mı, rupi ile ödeme, EAC belgesi ve Türk ticaret firmaları için riskler.',
      h1: 'Hindistan’dan Rusya’ya ürün satışı nasıl yapılır?', lead: 'Hindistan’dan Rusya’ya deniz yolu, Süveyş açıkken limandan limana yaklaşık 17–23 gün sürer. Hint ürünlerine genel bir gümrük indirimi yoktur. Ödeme için Hindistan’da rupi hesabı üzerinden çalışan resmî bir yöntem vardır.',
      sections: [
        { h: 'Hangi yol ne kadar sürer?', type: 'table', p: '2025 sonu ve 2026 kaynaklarına göre yaklaşık süreler. Liman beklemesi ve iç nakliye ayrıdır.', head: ['Güzergâh', 'Süre', 'Ne zaman uygun?'], rows: [
          ['Süveyş – Novorossiysk', 'Yaklaşık 17 gün', 'Güney Rusya ve Moskova'], ['Süveyş – St. Petersburg', 'Yaklaşık 23 gün', 'Kuzeybatı Rusya ve Moskova'], ['Afrika’nın güneyinden', '10–14 gün eklenir', 'Kızıldeniz kapalıysa'], ['Chennai – Vladivostok', '24–28 gün', 'Uzak Doğu; Moskova için tren de gerekir'], ['İran ve Hazar üzerinden', 'Yaklaşık 25–30 gün', 'Yaptırım ve sigorta onayı alınırsa'], ['Hava', '1–2 gün', 'Numune, ilaç ve acil parça']] },
        { h: 'Hint ürünlerine gümrük indirimi var mı?', type: 'text', p: ['Genel olarak hayır. Hindistan, Avrasya Ekonomik Birliği’nin indirimli ülkeler listesinden 2021’de çıkarıldı. İnternetteki bazı kaynaklar hâlâ %25 indirim olduğunu yazıyor; hesabınızı buna göre yapmayın.', 'Serbest ticaret görüşmeleri sürüyor. Kasım 2026’da iki tur tamamlanmış, üçüncü tur hazırlanıyordu. Anlaşma yürürlüğe girene kadar normal gümrük vergisi ve ithalat KDV’si uygulanır.'] },
        { h: 'Hangi belgeler gerekir?', type: 'table', head: ['Belge', 'Kim hazırlar?', 'Dikkat'], rows: [
          ['Sözleşme, fatura, çeki listesi', 'Satıcı', 'GTİP ve teslim yeri aynı olmalı'], ['Hindistan çıkış beyannamesi', 'İhracatçı veya gümrükçü', 'İhracatçı kodu (IEC) gerekir'], ['Menşe belgesi', 'Yetkili Hint kuruluşu', 'Tek başına vergi indirimi sağlamaz'], ['EAC veya SGR', 'Rusya’daki ithalatçı veya temsilci', 'Hint veya AB belgesi bunun yerine geçmez'], ['Sağlık veya bitki sağlığı belgesi', 'Hint resmî kurumu', 'Gıda, baharat, pirinç ve deniz ürünü için']] },
        { h: 'Ödeme nasıl alınır?', type: 'list', items: [
          ['Rupi hesabı', 'Rus bankasının Hindistan’daki özel rupi hesabından Hint ihracatçıya ödeme yapılabilir. İki bankadan da yazılı teyit alın.'],
          ['Türkiye’deki firma aracılık ediyorsa', 'Malı alan, satan, taşıyan ve ödeyen firmalar belgelerde açıkça görünmelidir.'],
          ['Yaptırım kontrolü', 'Ürün, son kullanıcı, gemi ve bankalar kontrol edilmelidir. Çift kullanımlı ürünlerde uzman görüşü alın.'],
          ['İlk sipariş', 'Küçük parti, numune onayı ve yükleme kontrolüyle başlayın.'] ] },
        { h: 'İlk sevkiyat nasıl planlanır?', type: 'steps', items: [
          ['Bir veya iki ürün seçin', 'Rusya’daki fiyatı ve rakipleri karşılaştırın.'],
          ['Rus ithalatçıyı doğrulayın', 'Şirket kaydı, deneyim ve ödeme gücüne bakın.'],
          ['Belgeyi numuneyle başlatın', 'EAC veya [[sgr|SGR]] testi sevkiyattan önce yapılır.'],
          ['Kapıdan kapıya fiyat alın', 'Navlun, liman, tren, gümrük ve sigorta dahil olmalı.'],
          ['Ödeme yolunu küçük tutarla deneyin', 'Büyük sevkiyatı ancak para ulaştıktan sonra planlayın.'] ] },
      ],
      faq: [['Hint malı Türkiye üzerinden satılabilir mi?', 'Evet, ama malın menşei Hindistan olarak kalır. Türkiye’de yeniden paketlemek ürünü Türk malı yapmaz.'], ['İran güzergâhı daha mı ucuz?', 'Her zaman değil. Navlun teklifleri değişken; ayrıca yaptırım, sigorta ve aktarma riski var.'], ['Hangi ürünlerde talep var?', 'İlaç, gıda, makine parçası, kimya ve tekstil öne çıkıyor. Kendi ürününüz için fiyat ve belge kontrolü yapın.'], ['Siz bu işte ne yaparsınız?', 'Rusya’daki alıcıyı, belgeyi, depoyu ve görüşmeleri yürütürüz. [[b2b|B2B hizmetimize]] bakın.']] }),
  },

  en: {
    gFind: F({ slug: 'find-turkish-suppliers', nav: 'Find Turkish suppliers', short: 'How to find and verify Turkish suppliers', blurb: 'Sourcing channels, official company checks and a first order.',
      title: 'How to Find Turkish Suppliers and Verify Them 2027', desc: 'How to find Turkish suppliers and manufacturers: sourcing channels, MERSIS and trade registry checks, capacity report, samples, payment and warning signs.',
      h1: 'How to find Turkish suppliers and verify a manufacturer', lead: 'You can find Turkish suppliers through trade fairs, exporters’ associations and production districts. Before paying, check three things: the company exists, it really operates the factory, and the bank account belongs to the same company.',
      sections: [
        { h: 'Where can you find Turkish suppliers?', type: 'table', head: ['Channel', 'When does it fit?', 'Watch out'], rows: [
          ['Trade fairs in Istanbul and Moscow', 'To see products and compare several makers', 'A stand does not prove factory ownership'], ['Exporters’ associations', 'To find active exporters by sector', 'Ask for current contacts'], ['Production districts', 'Textiles, furniture, food or machinery', 'Traders and factories are mixed'], ['B2B platforms', 'For a first long list', 'Profiles are not proof'], ['Local sourcing partner', 'For negotiation and factory visits', 'Agree who pays commission']] },
        { h: 'How do you verify a Turkish manufacturer?', type: 'list', items: [
          ['Legal company', 'Ask for the MERSIS number and compare it with the Trade Registry Gazette.'],
          ['Real factory', 'Request the industrial registry certificate and capacity report. Match address and product.'],
          ['Authority to sign', 'The signature circular shows who may sign the contract.'],
          ['Bank account', 'The account name must be the same as the contracting company.'] ] },
        { h: 'From first message to first order', type: 'steps', items: [
          ['Send a clear specification', 'Material, size, packaging, quantity, target price and destination.'],
          ['Compare at least three offers', 'Use the same quantity, delivery term and packaging.'],
          ['Order a sample', 'Keep one signed sample with each side.'],
          ['Visit or inspect the factory', 'Check production, subcontractors and quality control.'],
          ['Agree the contract', 'Include tolerance, delays, defects and payment stages.'],
          ['Inspect before shipment', 'Make the final payment after checking quantity and quality.'] ] },
        { h: 'Which warning signs should stop a payment?', type: 'table', head: ['Sign', 'What to do'], rows: [
          ['Account belongs to another person or company', 'Do not pay without a documented reason'], ['Supplier refuses basic company papers', 'Choose another supplier'], ['Price is far below the others', 'Ask about material, weight and origin'], ['Bank details change by email', 'Call a known number to confirm'], ['Supplier offers a false origin or invoice', 'Stop the deal']] },
        { h: 'If you buy for the Russian market', type: 'text', p: ['Check [[gEac|EAC documents]], [[gZnak|Chestny Znak]] and the payment route before the deposit. A Turkish or EU certificate does not replace Russian documents.', 'We search for factories in Turkish, visit them and prepare meetings in Türkiye or Moscow. See our [[b2b|B2B service]].'] },
      ],
      faq: [['Does MERSIS prove that a company is a manufacturer?', 'No. It shows that the company is registered. Ask for production documents and factory evidence too.'], ['What is a typical minimum order?', 'It depends on the product. Stock goods can start small, while your own design, colour or label needs a larger quantity.'], ['Do Turkish suppliers speak English?', 'Export teams often do. Price, technical and quality issues are usually faster in Turkish.'], ['Is Turkish origin enough for lower duty?', 'Not in every country. Check the trade agreement and origin certificate for your destination.']] }),
    gMark: M({ slug: 'chestny-znak-cost', nav: 'Chestny Znak cost', short: 'Chestny Znak cost and process for imports', blurb: 'Code price, where to label, customs steps and fines.',
      title: 'Chestny Znak Cost 2027: Code Price, Labels, Fines', desc: 'A Chestny Znak code costs RUB 0.61 with VAT. Learn the total cost for imports, whether to label at the factory or warehouse, customs checks and fines.',
      h1: 'Chestny Znak cost and process for imported goods', lead: 'One Chestny Znak code costs RUB 0.61 including VAT, so 10,000 items cost RUB 6,100. The real cost is in labels, labour, software and delays caused by wrong data.',
      sections: [
        { h: 'What makes up the total cost?', type: 'table', head: ['Item', 'Amount', 'Note'], rows: [
          ['Code', 'RUB 0.50 + 22% VAT = RUB 0.61', 'One code for each item'], ['Electronic signature', 'Depends on provider', 'Obtained by the Russian importer'], ['Barcode (GTIN)', 'The manufacturer’s barcode can be used', 'No Russian barcode membership is then needed'], ['Label and labour', 'Depends on product and volume', 'Usually easier at the factory'], ['Labelling at a customs warehouse', 'One published example starts at RUB 25,000', 'Not our price; storage is separate']] },
        { h: 'Should you label at the factory or the warehouse?', type: 'table', head: ['Point', 'Factory abroad', 'Customs warehouse in Russia'], rows: [
          ['Best for', 'Regular and large production', 'Small or mixed batches'], ['Speed', 'Less work at customs', 'Adds opening, labelling and checking'], ['Risk', 'Wrong code on the wrong product', 'Storage cost and delay'], ['Control', 'Scan samples from each roll', 'The warehouse can scan every item']] },
        { h: 'Seven steps from code to sale', type: 'steps', items: [
          ['Check whether the product is covered', 'Use the HS code and description. New products are in the [[gZnak|2027 calendar]].'],
          ['Register the importer', 'The Russian importer orders the codes.'],
          ['Create the product card', 'Barcode, brand, model and valid [[cert|document]] must match.'],
          ['Send codes to the factory', 'Do not change the file, and print each code once.'],
          ['Report application', 'The importer confirms that codes were applied.'],
          ['Add codes to the customs declaration', 'Item or carton codes are declared.'],
          ['Release for sale', 'Goods leave the warehouse after entry is recorded.'] ] },
        { h: 'What are the fines for missing codes?', type: 'text', p: ['For most products a company can be fined RUB 50,000–300,000 and a responsible manager RUB 5,000–10,000, with confiscation. Large cases can lead to criminal liability.', 'Late or wrong data is also an offence. A company can be fined RUB 50,000–100,000 for it.'] },
        { h: 'Common mistakes', type: 'list', items: [
          ['Copying one code', 'Every item needs a different code.'],
          ['Leaving certification until later', 'The system compares the document with the official register.'],
          ['Printing on a seam or fold', 'The code cannot be scanned and the item must be relabelled.'],
          ['Losing unused codes', 'Track them and report them to the importer.'] ] },
      ],
      faq: [['Can a foreign company register in its own name?', 'For imports the Russian importer handles the codes. Your own Russian company can take this role.'], ['Do codes expire?', 'Deadlines for application and reporting depend on the product group. Do not order long before production.'], ['Do samples need codes?', 'Some samples that will not be sold can be exempt. Clarify purpose and customs wording before shipment.'], ['Can you manage the process?', 'Yes. Our [[znak|Chestny Znak service]] covers registration, product cards, code orders and factory instructions.']] }),
    gIndia: I({ slug: 'export-from-india-to-russia', nav: 'Export from India', short: 'How to export from India to Russia', blurb: 'Routes, duty, rupee payment and certification.',
      title: 'How to Export From India to Russia 2027: Routes, Duty', desc: 'Export from India to Russia: sea transit times, whether Indian goods get lower duty, rupee payment, EAC certification, documents and first shipment steps.',
      h1: 'How to export from India to Russia', lead: 'Sea freight from India to Russia takes about 17–23 days port to port when the Suez route is open. Indian goods have no general duty reduction today. Exporters can be paid in rupees through special accounts held by Russian banks in India.',
      sections: [
        { h: 'How long does shipping take?', type: 'table', p: 'Approximate times from late-2025 and 2026 sources. Port waiting and inland transport are extra.', head: ['Route', 'Time', 'When does it fit?'], rows: [
          ['Suez – Novorossiysk', 'About 17 days', 'Southern Russia and Moscow'], ['Suez – St Petersburg', 'About 23 days', 'North-west Russia and Moscow'], ['Around southern Africa', 'Adds 10–14 days', 'If the Red Sea is closed'], ['Chennai – Vladivostok', '24–28 days', 'Far East; rail is needed for Moscow'], ['Through Iran and the Caspian', 'About 25–30 days', 'Only after sanctions and insurance approval'], ['Air', '1–2 days', 'Samples, medicines and urgent parts']] },
        { h: 'Do Indian goods get lower customs duty?', type: 'text', p: ['In general, no. India was removed from the Eurasian Economic Union’s list of developing countries with reduced duty in 2021. Some websites still promise a 25% reduction; do not use it in your price.', 'Free trade talks continue. By November 2026 two rounds were complete and a third was being prepared. Normal duty and import VAT apply until an agreement enters into force.'] },
        { h: 'Which documents are required?', type: 'table', head: ['Document', 'Who prepares it', 'Note'], rows: [
          ['Contract, invoice, packing list', 'Exporter', 'HS code and delivery place must match'], ['Shipping bill', 'Exporter or customs broker in India', 'An Importer Exporter Code (IEC) is needed'], ['Certificate of origin', 'Authorised Indian agency', 'Does not give a lower duty by itself'], ['EAC or SGR', 'Russian importer or representative', 'Indian or EU certificates do not replace it'], ['Health or plant health certificate', 'Indian authority', 'For food, spices, rice and seafood']] },
        { h: 'How can you receive payment?', type: 'list', items: [
          ['Rupee account', 'A Russian bank can pay you in rupees from its Special Rupee Vostro Account in India. Ask both banks for written confirmation.'],
          ['Advance or staged payment', 'Use it for a first order until the buyer has a payment history.'],
          ['Sanctions check', 'Check product, end user, vessel and banks. Dual-use goods need specialist advice.'],
          ['Your other markets', 'If you also sell to the US or EU, ask your bank about the effect before shipping.'] ] },
        { h: 'How do you plan the first shipment?', type: 'steps', items: [
          ['Choose one or two products', 'Compare the price in Russia and local competitors.'],
          ['Verify the Russian importer', 'Check registration, experience and ability to pay.'],
          ['Start certification with samples', 'EAC or [[sgr|SGR]] tests come before shipment.'],
          ['Request a door-to-door quote', 'Include freight, port, rail, customs and insurance.'],
          ['Test the payment route', 'Plan a large shipment only after a small payment arrives.'] ] },
      ],
      faq: [['Is it legal to export from India to Russia?', 'Most civilian trade is possible, but product, bank and end-user restrictions apply. Check each transaction.'], ['Is the route through Iran cheaper?', 'Not always. Quotes vary, and sanctions, insurance and transhipment risks must be included.'], ['Which Indian products sell in Russia?', 'Medicines, food, machinery parts, chemicals and textiles are often named. Check price and certification for your own product.'], ['How can you help us in Moscow?', 'We find and check buyers, organise meetings and coordinate certification and storage. See [[b2b|B2B meetings]].']] }),
  },

  ru: {
    gFind: F({ slug: 'kak-najti-postavshchika-v-turcii', nav: 'Поставщик в Турции', short: 'Как найти поставщика в Турции', blurb: 'Где искать фабрику, как проверить и как оплатить.',
      title: 'Как найти поставщика в Турции в 2027 году и проверить', desc: 'Как найти поставщика в Турции: выставки, фабрики, проверка по MERSIS и торговому реестру, образцы, минимальная партия, оплата и официальный импорт.',
      h1: 'Как найти поставщика в Турции и проверить фабрику', lead: 'Искать турецкого поставщика лучше на выставках, через союзы экспортёров и в производственных районах. До оплаты проверьте три вещи: компания существует, фабрика действительно её, а счёт открыт на ту же компанию.',
      sections: [
        { h: 'Где искать турецких производителей?', type: 'table', head: ['Канал', 'Когда подходит', 'На что обратить внимание'], rows: [
          ['Выставки в Стамбуле и Москве', 'Увидеть товар и сравнить фабрики', 'Стенд не доказывает, что фабрика своя'], ['Союзы экспортёров', 'Найти экспортёров по отрасли', 'Запросите актуальные контакты'], ['Производственные районы', 'Текстиль, мебель, продукты, оборудование', 'Рядом работают фабрики и посредники'], ['Онлайн-каталоги', 'Собрать первый список', 'Профиль не заменяет проверку'], ['Партнёр в Турции', 'Переговоры и визит на фабрику', 'Уточните, кто платит комиссию']] },
        { h: 'Как проверить турецкую компанию?', type: 'list', items: [
          ['Регистрация', 'Запросите номер MERSIS и сверьте компанию с Газетой торгового реестра.'],
          ['Производство', 'Попросите промышленный сертификат и отчёт о мощности. Адрес и товар должны совпасть.'],
          ['Право подписи', 'Циркуляр подписей показывает, кто может подписать контракт.'],
          ['Банковский счёт', 'Название владельца счёта должно совпадать со стороной контракта.'] ] },
        { h: 'От запроса до первой партии', type: 'steps', items: [
          ['Составьте точное задание', 'Материал, размер, упаковка, количество, цена и требования России.'],
          ['Сравните три предложения', 'Берите одинаковый объём, упаковку и условия поставки.'],
          ['Закажите образец', 'Один утверждённый образец оставьте себе, второй — фабрике.'],
          ['Проверьте документы на товар', 'До предоплаты уточните [[gEac|ЕАС]] и [[gMark|маркировку]].'],
          ['Подпишите контракт', 'Укажите допуски, брак, сроки и этапы оплаты.'],
          ['Проведите проверку до отгрузки', 'Остаток платите после контроля количества и качества.'] ] },
        { h: 'Когда лучше остановить сделку?', type: 'table', head: ['Признак', 'Что делать'], rows: [
          ['Счёт открыт на другую компанию', 'Не платить без документального объяснения'], ['Поставщик не показывает документы', 'Выбрать другого'], ['Цена намного ниже остальных', 'Проверить материал, вес и происхождение'], ['Реквизиты изменились в письме', 'Позвонить по известному номеру'], ['Предлагают занизить счёт или провезти карго без документов', 'Отказаться: товар нельзя будет легально продать']] },
        { h: 'Как организовать оплату и доставку?', type: 'text', p: ['Платежи в Турцию проходят не через каждый банк. До подписания контракта запросите подтверждение у своего банка и у банка поставщика: валюта, код товара, документы и срок. Универсального банка, который всегда принимает платёж, нет.', 'Ввозите товар официально на свою компанию. Тогда у вас будут декларация, подтверждённые расходы и документы для маркетплейсов. Мы ищем фабрики, проверяем их и ведём переговоры на турецком языке — [[b2b|подробнее о B2B-встречах]].'] },
      ],
      faq: [['Какая минимальная партия у турецких фабрик?', 'Складской товар часто продают небольшими партиями. Для своей модели, цвета или этикетки объём выше и зависит от ткани или материала.'], ['Как отличить фабрику от посредника?', 'Попросите отчёт о мощности, адрес цеха и видеозвонок с производства. Посредник тоже может быть полезен, если открыто называет свою роль.'], ['Нужно ли ехать в Турцию?', 'Для крупного первого заказа это желательно. Вместо вас фабрику может посетить местный представитель.'], ['Говорят ли поставщики по-русски?', 'В Лалели и Мертере часто говорят, на фабриках реже. Цену и качество надёжнее обсуждать на турецком.'], ['Что лучше: карго или белый импорт?', 'Для бизнеса — официальный импорт. При сером карго может не быть декларации, сертификатов и права на продажу.']] }),
    gMark: M({ slug: 'markirovka-importnyh-tovarov', nav: 'Маркировка импорта', short: 'Маркировка импортных товаров', blurb: 'Цена кода, где наносить, таможня и штрафы.',
      title: 'Маркировка импортных товаров 2027: цена, порядок, штраф', desc: 'Маркировка импортных товаров в Честном знаке: цена кода 0,61 рубля с НДС, нанесение на фабрике или складе, декларация, ввод в оборот и штрафы.',
      h1: 'Маркировка импортных товаров: стоимость и порядок', lead: 'Один код «Честного знака» стоит 0,61 рубля с НДС. Для партии 10 000 штук это 6 100 рублей. Основные расходы — этикетки, работа, программы и простой из-за ошибок в данных.',
      sections: [
        { h: 'Сколько стоит маркировка партии?', type: 'table', head: ['Расход', 'Сумма', 'Примечание'], rows: [
          ['Код', '0,50 рубля + НДС 22% = 0,61 рубля', 'По одному коду на единицу'], ['Электронная подпись', 'Зависит от оператора', 'Оформляет импортёр'], ['Штрихкод GTIN', 'Можно использовать код производителя', 'Тогда вступать в ГС1 РУС не нужно'], ['Этикетка и работа', 'Зависит от товара и тиража', 'На фабрике обычно проще'], ['Нанесение на таможенном складе', 'Опубликованный пример — от 25 000 рублей', 'Это не наша цена; хранение отдельно']] },
        { h: 'Где наносить коды: на фабрике или на складе?', type: 'table', head: ['Вопрос', 'Фабрика в Турции', 'Таможенный склад в России'], rows: [
          ['Когда подходит', 'Регулярные и крупные партии', 'Малые и смешанные партии'], ['Скорость', 'Меньше операций на таможне', 'Нужно время на вскрытие и наклейку'], ['Риск', 'Код попадёт не на тот товар', 'Хранение и задержка'], ['Контроль', 'Сканируйте образцы из каждого рулона', 'Склад может проверить каждую единицу']] },
        { h: 'Порядок: от заказа кода до продажи', type: 'steps', items: [
          ['Проверьте товар', 'Сверьте ТН ВЭД, ОКПД2 и описание. Новые группы — в [[gZnak|календаре 2027 года]].'],
          ['Зарегистрируйтесь', 'Импортёр подключает электронную подпись и товарную группу.'],
          ['Создайте карточку', 'Штрихкод, модель и [[cert|документ]] должны относиться к одному товару.'],
          ['Передайте коды фабрике', 'Файл нельзя менять, каждый код печатают один раз.'],
          ['Отправьте отчёт о нанесении', 'После этого меняется статус кодов.'],
          ['Укажите коды в декларации', 'Используют коды товаров или коробов.'],
          ['Введите товар в оборот', 'После этого его можно передавать на продажу.'] ] },
        { h: 'Какой штраф за товар без маркировки?', type: 'text', p: ['Для большинства товаров компании грозит штраф 50 000–300 000 рублей, должностному лицу — 5 000–10 000 рублей, с конфискацией. При крупном размере возможна уголовная ответственность.', 'Штрафуют и за ошибки в данных или опоздание: для компании это 50 000–100 000 рублей.'] },
        { h: 'Частые ошибки при импорте', type: 'list', items: [
          ['Один код на всю партию', 'У каждой единицы должен быть свой код.'],
          ['Документ на другую модель', 'Система сверяет сертификат или декларацию с реестром.'],
          ['Код на шве или сгибе', 'Он не считывается, товар придётся переклеивать.'],
          ['Нет инструкции на турецком языке', 'Фабрика путает размеры и рулоны. Мы готовим понятную схему для цеха.'] ] },
      ],
      faq: [['Может ли турецкая фабрика сама заказать коды?', 'При импорте коды заказывает российский импортёр и передаёт их фабрике.'], ['Сколько действует заказанный код?', 'Сроки зависят от товарной группы. Не заказывайте коды задолго до производства.'], ['Нужно ли маркировать образцы?', 'Образцы не для продажи могут быть исключением. До отправки уточните цель и описание для таможни.'], ['Можно ли маркировать товар уже на своём складе?', 'Обычно код нужен до выпуска на таможне. Для переходных партий действуют отдельные сроки.'], ['Можете организовать нанесение в Турции?', 'Да. Передаём инструкцию, проверяем печать и первую партию — [[znak|подробнее об услуге]].']] }),
    gIndia: I({ slug: 'import-iz-indii-v-rossiyu', nav: 'Импорт из Индии', short: 'Импорт из Индии в Россию', blurb: 'Маршруты, пошлина, оплата в рупиях и документы.',
      title: 'Импорт из Индии в Россию 2027: доставка, пошлина, оплата', desc: 'Импорт товаров из Индии в Россию: сроки доставки морем, есть ли льготная пошлина, расчёты в рупиях, документы ЕАС и проверка поставщика.',
      h1: 'Как организовать импорт из Индии в Россию', lead: 'Морская доставка из Индии занимает примерно 17–23 дня от порта до порта, если открыт Суэцкий канал. Общей льготы по пошлине для индийских товаров нет. Для оплаты есть официальный механизм расчётов в рупиях.',
      sections: [
        { h: 'Сколько времени занимает доставка?', type: 'table', p: 'Ориентиры по данным конца 2025 и 2026 года. Ожидание в порту и доставка по России считаются отдельно.', head: ['Маршрут', 'Срок', 'Когда подходит'], rows: [
          ['Суэц – Новороссийск', 'Около 17 дней', 'Юг России и Москва'], ['Суэц – Санкт-Петербург', 'Около 23 дней', 'Северо-Запад и Москва'], ['Вокруг Африки', 'Ещё 10–14 дней', 'Если закрыт проход через Красное море'], ['Ченнаи – Владивосток', '24–28 дней', 'Дальний Восток; до Москвы нужна железная дорога'], ['Через Иран и Каспий', 'Около 25–30 дней', 'После проверки санкций и страхования'], ['Самолёт', '1–2 дня', 'Образцы, лекарства и срочные детали']] },
        { h: 'Есть ли льготная пошлина для Индии?', type: 'text', p: ['По общему правилу нет. В 2021 году Индию исключили из перечня развивающихся стран с тарифными преференциями ЕАЭС. На некоторых сайтах до сих пор обещают ставку 75% по сертификату формы А — не закладывайте её в цену.', 'Переговоры о свободной торговле продолжаются. К ноябрю 2026 года прошли два раунда, третий готовился. До вступления соглашения в силу платят обычную пошлину и НДС.'] },
        { h: 'Какие документы нужны?', type: 'table', head: ['Документ', 'Кто готовит', 'Примечание'], rows: [
          ['Контракт, инвойс, упаковочный лист', 'Поставщик', 'Код и условия поставки должны совпадать'], ['Индийская экспортная декларация', 'Поставщик или брокер', 'Поставщику нужен код экспортёра IEC'], ['Сертификат происхождения', 'Уполномоченная организация Индии', 'Сам по себе пошлину не снижает'], ['ЕАС или СГР', 'Импортёр', 'Индийский сертификат их не заменяет'], ['Ветеринарный или фитосанитарный сертификат', 'Индийское ведомство', 'Для продуктов, специй, риса и рыбы']] },
        { h: 'Как оплатить индийскому поставщику?', type: 'list', items: [
          ['Расчёты в рупиях', 'Российский банк может платить со специального счёта в рупиях в Индии. Получите подтверждение обоих банков.'],
          ['Поэтапная оплата', 'Остаток платите после проверки партии перед отгрузкой.'],
          ['Проверка ограничений', 'Проверьте товар, конечного пользователя, судно и банки.'],
          ['Валютный контроль', 'Передайте банку контракт и сверьте срок поставки с датой платежа.'] ] },
        { h: 'Как подготовить первую партию?', type: 'steps', items: [
          ['Выберите один-два товара', 'Сравните цену с турецким, китайским и российским аналогом.'],
          ['Проверьте поставщика', 'Запросите регистрацию, IEC, фотографии производства и рекомендации.'],
          ['Закажите образцы и испытания', 'До отгрузки оформите ЕАС или [[sgr|СГР]].'],
          ['Посчитайте полную стоимость', 'Фрахт, порт, пошлина, НДС, железная дорога и страховка.'],
          ['Проведите пробный платёж', 'Крупную партию заказывайте после успешной оплаты и проверки качества.'] ] },
      ],
      faq: [['Что выгоднее: Индия или Турция?', 'Индия может быть дешевле по цене фабрики, Турция ближе и обычно быстрее. Сравните полную стоимость на складе в Москве.'], ['Дешевле ли маршрут через Иран?', 'Не всегда. Нужно учитывать перегрузки, страховку и санкционные риски.'], ['Какие товары чаще везут из Индии?', 'Лекарства, продукты, детали оборудования, химию и текстиль. Для каждого товара проверьте документы.'], ['Чем вы можете помочь?', 'Помогаем с документами, складом и переговорами, сравниваем с турецкими фабриками. [[gFind|Как найти поставщика в Турции]].']] }),
  },
};
