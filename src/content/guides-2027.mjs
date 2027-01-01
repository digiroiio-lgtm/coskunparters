// Chestny Znak 2027 calendar and cross-border parcels vs local stock. Checked on 1 January 2027.
// Recheck first: whether 22% VAT on parcels has started (Law 363-FZ depends on the EAEU protocol entering into force).
const date = '2027-01-01';
const zSrc = ['https://kontur.ru/markirovka/spravka/85205-markirovka_tovarov_dlya_doma_i_interera', 'https://kontur.ru/markirovka/spravka/54099-markirovka_otopitelnyh_priborov', 'https://ppt.ru/news/markirovka-tovarov/kabeli-i-provoda-nachnut-markirovat-s-1-iyunya-2027-goda', 'https://markznak.ru/blog/markirovka-polimernyh-trub-v-2027-godu-sroki-perechen-tovarov-i-poryad', 'https://www.nfcom.ru/news/obyazatelnaya-markirovka-ognetushitelei-pp-1629'];
const cSrc = ['https://ppt.ru/news/idea/nds-na-tovary-transgranichnoy-elektronnoy-torgovli', 'https://www.tks.ru/news/nearby/2026/12/30/0001/besposhlinnyij-porog-v-200-evro-sohranitsya-ne-dlya-vseh-pokupok-na-zarubezhnyih-marketplejsah', 'https://ticaret.gov.tr/haberler/ticaret-bakanligi-e-ihracat-desteklerinin-daha-etkin-kullanilmasi-amaciyla-yeni-duzenlemeler-hayata-gecirdi'];
const Z = (p) => ({ guide: true, date, src: zSrc, related: ['znak', 'cert', 'mosbuild', 'warehouse'], ...p });
const C = (p) => ({ guide: true, date, src: cSrc, related: ['warehouse', 'znak', 'company'], ...p });

export default {
  tr: {
    gZnak: Z({ slug: 'chestny-znak-2027-yeni-urunler', nav: 'Chestny Znak 2027', short: 'Chestny Znak 2027: yeni ürünler', blurb: 'Mutfak eşyası, radyatör, kablo ve boruda başlangıç tarihleri.',
      title: 'Chestny Znak 2027: Yeni Ürünler ve Son Tarihler | Coskun', desc: 'Chestny Znak 2027’de mutfak eşyası, radyatör, kablo, boru ve yangın söndürücüye geliyor. GTİP kodları, başlangıç tarihleri ve ihracatçının hazırlık adımları.',
      h1: 'Chestny Znak 2027: hangi ürünlere ne zaman geliyor?', lead: 'Mutfak ve ev eşyasında Chestny Znak kodu 1 Nisan 2027’de zorunlu oluyor. Radyatör, kazan, kablo, yangın söndürücü ve bazı plastik borular 1 Haziran’da, diğer plastik borular 1 Aralık’ta ekleniyor. Tüm bu gruplarda sistem kaydı 1 Mart’ta açılıyor.',
      sections: [
        { h: 'Ürünüm kapsamda mı, son tarih ne?', type: 'table', p: 'GTİP kodu tek başına yetmez; ürün tanımı da karardaki listeyle aynı olmalıdır. Son kontrol: 1 Ocak 2027.', head: ['Ürün', 'GTİP örnekleri', 'Kod zorunlu', 'Kodsuz eski stok'], rows: [
          ['Tabak, tencere, çatal-bıçak, saklama kabı', '3924, 4419, 6911, 6912, 7013, 7323, 7615, 8211, 8215', '1 Nisan 2027', '31 Mart’a kadar giren mal 1 Ekim 2027’ye kadar satılabilir'],
          ['Radyatör, konvektör, merkezî ısıtma kazanı', '7322 11, 7322 19, 7616 99, 8403 10', '1 Haziran 2027', '30 Kasım 2027’ye kadar satılabilir'],
          ['1.000 volta kadar bazı kablolar', '8544 49', '1 Haziran 2027', '29 Şubat 2028’e kadar kodlanabilir'],
          ['Yangın söndürücü', '8424 10', '1 Haziran 2027', '31 Mart 2028’e kadar satılabilir'],
          ['Basınçlı su ve gaz için PE boru', '3917 21, 3917 31', '1 Haziran 2027', '31 Ağustos 2028’e kadar kodlanabilir'],
          ['PP, PVC ve kanalizasyon borusu', '3917 22, 3917 23, 3917 29, 3917 32, 3917 33', '1 Aralık 2027', '31 Ağustos 2028’e kadar kodlanabilir']] },
        { h: 'Türkiye’deki fabrika ne yapmalı?', type: 'list', items: [
          ['Ürün listesini çıkarın', 'Model, renk ve boyut ayrı satır olmalı. Her birinin barkodu ve GTİP kodu yazılmalı.'],
          ['Etiketi deneyin', 'Kodu okutun. Radyatör ve metal yüzeyde kâğıt etiket düşebilir; dayanıklı etiket veya askılı kart gerekebilir.'],
          ['Ambalaj baskısını bekletin', 'Kod yeri belli olmadan büyük miktarda kutu bastırmayın.'],
          ['Koli düzenini kararlaştırın', 'Koli içindeki kodların koli koduna bağlanması depoda tek tek okutmayı azaltır.'] ] },
        { h: 'Rusya’daki ithalatçı ne yapmalı?', type: 'list', items: [
          ['Kayıt', '1 Mart 2027’den itibaren elektronik imzayla sisteme kaydolur.'],
          ['Belge', 'Ürünün geçerli [[cert|EAC veya Rusya’ya özgü belgesi]] sisteme girilir. Chestny Znak belgenin yerine geçmez.'],
          ['Kod siparişi', 'Kodları alır ve fabrikaya dijital olarak gönderir.'],
          ['Giriş bildirimi', 'Ürün Rusya’ya girince satıştan önce sisteme bildirir.'] ] },
        { h: 'Sevkiyat takvimi nasıl kurulur?', type: 'steps', p: 'Mutfak eşyası için en yakın tarih 1 Nisan’dır.', items: [
          ['Ocak: kapsam kontrolü', 'GTİP kodunu ve ürün tanımını kararla karşılaştırın.'],
          ['Şubat: ürün kartı ve etiket testi', 'Belge, barkod ve kod yerini hazırlayın.'],
          ['Mart: kayıt ve ilk kodlar', 'İthalatçı kaydolur, küçük bir parti denenir.'],
          ['Nisan: kodlu sevkiyat', '31 Mart’a kadar satın alınıp gümrükten sonra çıkan mutfak eşyası 30 Nisan’a kadar kodlanmalıdır.'],
          ['Haziran öncesi: yapı ve ısıtma ürünleri', 'Aynı adımları radyatör, kablo ve boru için tamamlayın.'] ] },
        { h: 'Koda hazırlık paketimizde neler var?', type: 'text', p: ['GTİP kontrolü, ithalatçı kaydı, ürün kartları, kod siparişi, fabrikaya etiket talimatı ve ilk partinin kontrolünü birlikte yürütüyoruz. Ürün listenizi gönderirseniz hangi satırların kapsamda olduğunu çıkarırız.', 'Zorunlu tarihten önce alınan kodlar ücretsiz olabilir. Koşul, kodun o tarihe kadar ürüne basılması ve ürünün sisteme girilmesidir. Bu yüzden erken başlamak maliyeti de düşürür. [[mosbuild|MosBuild 2027]] alıcıları ısıtma, kablo ve boru firmalarına bu hazırlığı sorabilir.'] },
      ],
      faq: [['Radyatör için yalnız Chestny Znak yeterli mi?', 'Hayır. Merkezî ısıtma radyatörlerinde Rusya’ya özgü zorunlu sertifika da istenir. Kod, geçerli belge olmadan alınamaz.'], ['Boru bağlantı parçaları da kapsamda mı?', 'Onaylanan listede 3917 40 kodlu bağlantı parçaları yok. Parça boruyla set olarak satılıyorsa ayrıca kontrol edin.'], ['Kodu Türkiye’de mi, Rusya’da mı basmalıyım?', 'Düzenli üretimde fabrikada basmak genellikle daha kolaydır. Az miktarda veya karışık üründe depoda etiketleme düşünülebilir.'], ['Elimdeki kodsuz ürünü ne zamana kadar satabilirim?', 'Tarih ürüne göre değişir ve üstteki tabloda yazar. Malın Rusya’ya giriş tarihi belirleyicidir; gümrük belgesini saklayın.']] }),
    gCross: C({ slug: 'ozon-wildberries-turkiyeden-satis-kdv', nav: 'Ozon ve Wildberries satışı', short: 'Ozon ve Wildberries: Türkiye’den mi, depodan mı?', blurb: 'Yeni %22 KDV ile iki satış modelinin karşılaştırması.',
      title: 'Türkiye’den Ozon ve Wildberries Satışı 2027: KDV | Coskun', desc: 'Türkiye’den Rusya’ya paketle satışta %22 KDV geliyor. Ozon ve Wildberries için yurt dışından gönderim ile Moskova’da stok modelini karşılaştırın.',
      h1: 'Ozon ve Wildberries’te satış: Türkiye’den paket mi, Rusya’da stok mu?', lead: 'Rusya, yurt dışından gönderilen online siparişlere %22 KDV getiren yasayı çıkardı. 200 avroya kadar olan paketler gümrük vergisinden muaf kalıyor, ama KDV muafiyeti bitiyor. Uygulama 1 Ocak 2027 için planlandı; başlaması Avrasya gümrük protokolünün yürürlüğe girmesine bağlı.',
      sections: [
        { h: 'Yeni KDV kuralı neyi değiştiriyor?', type: 'table', p: 'Son kontrol: 1 Ocak 2027. Fiilî başlangıcı doğrulayan resmî bir duyuru henüz görmedik; satıcı panelinizden teyit edin.', head: ['Paket', 'Önceki kural', 'Yeni kural'], rows: [
          ['200 avroya kadar', 'Gümrük vergisi ve KDV yok', 'Gümrük vergisi yok, %22 KDV var'],
          ['200 avronun üzerinde', 'Aşan kısma %15 gümrük vergisi', 'Çoğu üründe tüm tutara %5, üzerine %22 KDV'],
          ['KDV’yi kim öder?', '—', '200 avroya kadar pazaryeri veya satıcı; üzerinde gümrükte ödenir']] },
        { h: 'Hangi satış modeli size uygun?', type: 'table', head: ['Konu', 'Türkiye’den tek tek paket', 'Rusya’da stok'], rows: [
          ['Şirket', 'Rusya’da şirket gerekmeyebilir', 'Rus ithalatçı veya kendi şirketiniz gerekir'], ['KDV', 'Yeni kuralla %22', 'İthalatta genellikle %22'], ['Gümrük vergisi', '200 avroya kadar yok', 'Ürün koduna göre değişir'], ['Ürün belgesi', 'Kişisel kullanım kuralları uygulanır', 'EAC, SGR ve Chestny Znak gerekebilir'], ['Pazaryeri komisyonu', 'Ozon’da Türkiye için yaklaşık %5 duyuruldu', 'Birçok üründe %25–52'], ['Wildberries', 'Türk şirketi doğrudan kaydolamayabilir', 'Rus şirketi veya iş ortağıyla mümkün'], ['Teslim süresi', 'Daha uzun', 'Daha kısa'], ['İade', 'Zor ve pahalı', 'Depoda kontrol edilip yeniden satılabilir'], ['Risk', 'Düşük stok', 'Satılmayan mal Rusya’da kalabilir']] },
        { h: 'Ne zaman depoya geçmelisiniz?', type: 'list', items: [
          ['Aynı ürün düzenli satılıyorsa', 'Toplu nakliye birim maliyeti düşürebilir.'],
          ['Ürün ağır veya büyükse', 'Tek paket gönderimi kârı hızla azaltır.'],
          ['İade oranı yüksekse', 'Giyim ve ayakkabıda iadenin Rusya’da karşılanması önemlidir.'],
          ['Henüz talep belli değilse', 'Önce paketle veya küçük bir partiyle deneyin; büyük stok göndermeyin.'] ] },
        { h: 'Paketten depoya geçiş adımları', type: 'steps', items: [
          ['En çok satan ürünleri seçin', 'Son üç ayın satış, iade ve kâr verisine bakın.'],
          ['Belge ve kod kontrolü yapın', '[[cert|EAC]], SGR, [[gZnak|Chestny Znak]] ve [[gBrand|marka tescili]] durumunu çıkarın.'],
          ['İki modelin kârını hesaplayın', 'Nakliye, vergi, depo ve iadeyi ekleyin. En büyük fark [[gMarket|komisyonda]] çıkabilir.'],
          ['Küçük partiyi ithal edin', 'Ürünler [[warehouse|Moskova’daki depoya]] alınır ve satışa açılır.'],
          ['Sonucu ölçün', 'Hedef tutarsa düzenli sevkiyat veya kendi [[company|şirketinize]] geçiş planlanır.'] ] },
        { h: 'Türkiye’nin e-ihracat desteğinde ne değişti?', type: 'text', p: ['Yurt dışı pazaryeri mağaza desteği için önceki yılın ihracat eşiği 1 milyon dolardan 500 bin dolara indi. 1 Ocak 2027’den sonraki işlerde bir yılda alınan toplam destek, o yılki e-ihracatın %50’sini aşamaz.', 'Siparişlerinizin gümrük beyanında e-ticaret olarak gösterilmesi önemlidir; gösterilmeyen satış hesaba katılmaz. Şartları başvurudan önce ihracatçı birliğinizden teyit edin.'] },
      ],
      faq: [['Rusya’da stok tutarsam KDV ödemem mi?', 'Ödersiniz. Ticari ithalatta KDV gümrükte doğar. Fark, KDV’den kaçmak değil; toplu nakliye, hızlı teslimat ve kolay iadedir.'], ['Eski tarihte ödenen siparişe yeni KDV uygulanır mı?', '200 avroya kadar olan ve kural başlamadan önce ödenen siparişe uygulanmaz. Daha pahalı pakette gümrükten geçiş tarihi önemlidir.'], ['Rusya’da şirketim olmadan depoda ürün tutabilir miyim?', 'Evet, bir Rus ithalatçı üzerinden. Mülkiyet, ödeme ve iade koşulları sözleşmede açıkça yazılmalıdır.'], ['Ticari ürünü kişisel paket gibi gönderebilir miyim?', 'Hayır. Satış amaçlı parti ticari ithalat olarak beyan edilmelidir. Aksi durumda ceza ve el koyma riski doğar.']] }),
  },

  en: {
    gZnak: Z({ slug: 'chestny-znak-2027-new-products', nav: 'Chestny Znak 2027', short: 'Chestny Znak 2027: new products', blurb: 'Start dates for kitchenware, radiators, cable and pipes.',
      title: 'Chestny Znak 2027: New Products and Deadlines | Coskun', desc: 'Chestny Znak marking reaches kitchenware, radiators, cable, plastic pipes and fire extinguishers in 2027. HS codes, start dates and steps for exporters.',
      h1: 'Chestny Znak 2027: which products are added and when?', lead: 'Chestny Znak codes become mandatory for kitchen and household goods on 1 April 2027. Radiators, boilers, cable, fire extinguishers and some plastic pipes follow on 1 June, and other plastic pipes on 1 December. Registration for all these groups opens on 1 March.',
      sections: [
        { h: 'Is my product covered, and what is the deadline?', type: 'table', p: 'The HS code alone is not enough; the product description must also match the decree. Last checked: 1 January 2027.', head: ['Product', 'HS code examples', 'Code required from', 'Old stock without codes'], rows: [
          ['Plates, pans, cutlery, food containers', '3924, 4419, 6911, 6912, 7013, 7323, 7615, 8211, 8215', '1 April 2027', 'Goods imported by 31 March can be sold until 1 October 2027'],
          ['Radiators, convectors, central heating boilers', '7322 11, 7322 19, 7616 99, 8403 10', '1 June 2027', 'Can be sold until 30 November 2027'],
          ['Some cables up to 1,000 volts', '8544 49', '1 June 2027', 'Can be marked until 29 February 2028'],
          ['Fire extinguishers', '8424 10', '1 June 2027', 'Can be sold until 31 March 2028'],
          ['PE pipe for pressure water and gas', '3917 21, 3917 31', '1 June 2027', 'Can be marked until 31 August 2028'],
          ['PP, PVC and sewer pipe', '3917 22, 3917 23, 3917 29, 3917 32, 3917 33', '1 December 2027', 'Can be marked until 31 August 2028']] },
        { h: 'What should the factory do?', type: 'list', items: [
          ['Prepare a product list', 'Each model, colour and size needs its own line, barcode and HS code.'],
          ['Test the label', 'Scan the code. Paper labels can fall off radiators and metal; a durable label or hang tag may be needed.'],
          ['Hold packaging print runs', 'Do not print large volumes before the code position is agreed.'],
          ['Agree the carton structure', 'Linking item codes to a carton code reduces scanning at the warehouse.'] ] },
        { h: 'What should the Russian importer do?', type: 'list', items: [
          ['Register', 'From 1 March 2027, with an electronic signature.'],
          ['Enter documents', 'A valid [[cert|EAC or Russia-specific certificate]] is entered in the system. Chestny Znak does not replace it.'],
          ['Order codes', 'The importer orders the codes and sends them to the factory digitally.'],
          ['Report entry', 'The goods are reported to the system after import and before sale.'] ] },
        { h: 'How do you plan shipments?', type: 'steps', p: 'For kitchenware the nearest date is 1 April.', items: [
          ['January: check coverage', 'Compare the HS code and description with the decree.'],
          ['February: product cards and label test', 'Prepare documents, barcodes and the code position.'],
          ['March: registration and first codes', 'The importer registers and a small batch is tested.'],
          ['April: coded shipments', 'Kitchenware bought by 31 March but cleared later must be marked by 30 April.'],
          ['Before June: building and heating products', 'Complete the same steps for radiators, cable and pipes.'] ] },
        { h: 'What does our preparation package include?', type: 'text', p: ['We manage the HS code check, importer registration, product cards, code orders, label instructions for the factory and a check of the first batch. Send your product list and we will show which lines are covered.', 'Codes ordered before the mandatory date can be free if they are applied and the goods are entered in the system by that date. An early start can therefore lower the cost. Buyers at [[mosbuild|MosBuild 2027]] may ask heating, cable and pipe companies about this.'] },
      ],
      faq: [['Is Chestny Znak enough for radiators?', 'No. Central heating radiators also need a mandatory Russia-specific certificate. Codes are not issued without valid documents.'], ['Are pipe fittings covered?', 'Fittings under code 3917 40 are not on the approved list. Check again if they are sold as a set with pipe.'], ['Should codes be printed at the factory or in Russia?', 'For regular production the factory is usually easier. Warehouse labelling can suit small or mixed batches.'], ['How long can I sell stock without codes?', 'It depends on the product; see the table above. The date of entry into Russia decides, so keep the customs declaration.']] }),
    gCross: C({ slug: 'sell-on-ozon-wildberries-vat', nav: 'Selling on Ozon and Wildberries', short: 'Ozon and Wildberries: ship from abroad or stock?', blurb: 'Two sales models compared under the new 22% VAT.',
      title: 'Selling on Ozon and Wildberries From Abroad 2027: VAT', desc: 'Russia is adding 22% VAT to parcels from foreign online sellers. Compare shipping to Ozon and Wildberries buyers from abroad with holding stock in Moscow.',
      h1: 'Selling on Ozon and Wildberries: parcels from abroad or stock in Russia?', lead: 'Russia has passed a law adding 22% VAT to online orders shipped from abroad. Parcels up to EUR 200 stay free of customs duty but lose their VAT exemption. The start was planned for 1 January 2027 and depends on a Eurasian customs protocol entering into force.',
      sections: [
        { h: 'What does the new VAT rule change?', type: 'table', p: 'Last checked: 1 January 2027. We have not yet seen an official notice confirming the actual start; check your seller account.', head: ['Parcel', 'Previous rule', 'New rule'], rows: [
          ['Up to EUR 200', 'No duty and no VAT', 'No duty, 22% VAT'],
          ['Above EUR 200', '15% duty on the excess', '5% on the full value for most goods, plus 22% VAT'],
          ['Who pays the VAT?', '—', 'Marketplace or seller up to EUR 200; paid at customs above it']] },
        { h: 'Which sales model suits you?', type: 'table', head: ['Point', 'Single parcels from abroad', 'Stock in Russia'], rows: [
          ['Company', 'A Russian company may not be needed', 'A Russian importer or your own company is needed'], ['VAT', '22% under the new rule', 'Usually 22% at import'], ['Customs duty', 'None up to EUR 200', 'Depends on the product code'], ['Product documents', 'Personal-use rules apply', 'EAC, SGR and Chestny Znak may be needed'], ['Marketplace commission', 'Set by country; about 5% announced for Türkiye on Ozon', '25–52% for many products'], ['Wildberries', 'Direct registration is limited to listed countries', 'Possible with a Russian company or partner'], ['Delivery', 'Slower', 'Faster'], ['Returns', 'Difficult and costly', 'Can be checked and resold from the warehouse'], ['Risk', 'Little stock', 'Unsold goods may stay in Russia']] },
        { h: 'When should you move to a warehouse?', type: 'list', items: [
          ['The same product sells regularly', 'Bulk freight can lower the cost per unit.'],
          ['The product is heavy or large', 'Single parcels quickly reduce the margin.'],
          ['Returns are high', 'For clothing and footwear it helps to handle returns in Russia.'],
          ['Demand is still unclear', 'Test with parcels or one small batch first; do not send large stock.'] ] },
        { h: 'Steps from parcels to local stock', type: 'steps', items: [
          ['Choose your best sellers', 'Look at three months of sales, returns and margin.'],
          ['Check documents and codes', 'Review [[cert|EAC]], SGR, [[gZnak|Chestny Znak]] and [[gBrand|trademark]] status.'],
          ['Calculate both models', 'Include freight, tax, storage and returns. [[gMarket|Commission]] can be the biggest difference.'],
          ['Import a small batch', 'The goods go to our [[warehouse|Moscow warehouse]] and on sale.'],
          ['Measure the result', 'If the target is met, plan regular shipments or your own [[company|company]].'] ] },
        { h: 'Is there export support for online sellers?', type: 'text', p: ['Turkish exporters can claim support for foreign marketplace stores from USD 500,000 of exports in the previous year; the threshold used to be USD 1 million. From 2027 total yearly support cannot exceed 50% of e-export value.', 'In other countries ask your export agency before you start, because costs paid before approval are often refused.'] },
      ],
      faq: [['Do I avoid VAT if I hold stock in Russia?', 'No. VAT is due at customs on commercial imports. The advantages are bulk freight, faster delivery and easier returns.'], ['Does the new VAT apply to orders already paid?', 'Not to orders up to EUR 200 paid before the rule starts. For more expensive parcels the customs clearance date matters.'], ['Can I keep stock without a company in Russia?', 'Yes, through a Russian importer. The contract must clearly state ownership, payment and returns.'], ['Can I send commercial goods as personal parcels?', 'No. Goods meant for resale must be declared as a commercial import. Otherwise you risk fines and seizure.']] }),
  },

  ru: {
    gZnak: Z({ slug: 'markirovka-2027-import', nav: 'Маркировка 2027', short: 'Маркировка 2027: импорт из Турции', blurb: 'Сроки для посуды, радиаторов, кабеля и труб.',
      title: 'Маркировка 2027: посуда, радиаторы, кабель, трубы | Coskun', desc: 'Честный знак с 2027 года: посуда, радиаторы, котлы, кабель, трубы и огнетушители. Сроки, коды ТН ВЭД и подготовка поставок из Турции для импортёра.',
      h1: 'Честный знак в 2027 году: новые товары и сроки для импортёра', lead: 'С 1 апреля 2027 года импортёры обязаны маркировать посуду и товары для дома. С 1 июня добавятся радиаторы, котлы, кабель, огнетушители и часть полимерных труб, с 1 декабря — остальные трубы. Регистрация для всех этих групп открывается 1 марта.',
      sections: [
        { h: 'Какие товары и с какой даты?', type: 'table', p: 'Должны совпасть и код ТН ВЭД, и код ОКПД2, и описание товара. Проверено 1 января 2027 года.', head: ['Товар', 'Примеры кодов ТН ВЭД', 'Маркировка с', 'Остатки без кодов'], rows: [
          ['Посуда, столовые приборы, контейнеры', '3924, 4419, 6911, 6912, 7013, 7323, 7615, 8211, 8215', '1 апреля 2027', 'Ввезённые по 31 марта можно продавать до 1 октября 2027'],
          ['Радиаторы, конвекторы, котлы центрального отопления', '7322 11, 7322 19, 7616 99, 8403 10', '1 июня 2027', 'Можно продавать по 30 ноября 2027'],
          ['Отдельные кабели до 1000 В', '8544 49', '1 июня 2027', 'Можно промаркировать по 29 февраля 2028'],
          ['Огнетушители', '8424 10', '1 июня 2027', 'Можно продавать по 31 марта 2028'],
          ['Напорные и газовые трубы ПЭ', '3917 21, 3917 31', '1 июня 2027', 'Можно промаркировать по 31 августа 2028'],
          ['Трубы ПП, ПВХ и канализационные', '3917 22, 3917 23, 3917 29, 3917 32, 3917 33', '1 декабря 2027', 'Можно промаркировать по 31 августа 2028']] },
        { h: 'Что согласовать с турецкой фабрикой?', type: 'list', items: [
          ['Перечень товаров', 'Каждая модель, цвет и размер — отдельная строка со штрихкодом и кодом ТН ВЭД.'],
          ['Этикетку', 'Проверьте считывание. На радиаторах и металле бумажная этикетка может отклеиться; подойдёт стойкая этикетка или навесной ярлык.'],
          ['Печать упаковки', 'Не заказывайте большой тираж, пока не согласовано место кода.'],
          ['Сборку коробов', 'Связь кодов товара с кодом короба сокращает сканирование на складе.'] ] },
        { h: 'Что должен сделать импортёр?', type: 'list', items: [
          ['Зарегистрироваться', 'С 1 марта 2027 года по электронной подписи.'],
          ['Внести документы', 'Нужен действующий [[cert|сертификат или декларация]]. «Честный знак» их не заменяет.'],
          ['Заказать коды', 'Импортёр получает коды и отправляет их фабрике в электронном виде.'],
          ['Ввести товар в оборот', 'Сведения передаются после ввоза и до продажи.'] ] },
        { h: 'Как спланировать поставки?', type: 'steps', p: 'Для посуды ближайшая дата — 1 апреля.', items: [
          ['Январь: проверка перечня', 'Сравните коды и описание с постановлением.'],
          ['Февраль: карточки и тест этикетки', 'Подготовьте документы, штрихкоды и место кода.'],
          ['Март: регистрация и первые коды', 'Проведите пробную партию.'],
          ['Апрель: поставки с кодами', 'Посуду, купленную по 31 марта и выпущенную позже, нужно промаркировать по 30 апреля.'],
          ['До июня: стройматериалы и отопление', 'Повторите шаги для радиаторов, кабеля и труб.'] ] },
        { h: 'Чем мы поможем?', type: 'text', p: ['Проверяем коды, готовим карточки товаров, передаём фабрике инструкцию на турецком языке, контролируем печать и первую партию. Пришлите перечень товаров, и мы отметим, что подлежит маркировке.', 'До обязательной даты коды могут быть бесплатными, если успеть нанести их и ввести товар в оборот. Поэтому начать раньше выгоднее. Турецких производителей отопления, кабеля и труб можно встретить на [[mosbuild|MosBuild 2027]].'] },
      ],
      faq: [['Достаточно ли маркировки для радиаторов?', 'Нет. Для радиаторов центрального отопления обязателен сертификат. Без действующих документов коды не выдадут.'], ['Нужно ли маркировать фитинги?', 'В утверждённом перечне фитингов с кодом 3917 40 нет. Если они продаются в комплекте с трубой, проверьте отдельно.'], ['Где лучше наносить коды: в Турции или в России?', 'При регулярном производстве обычно удобнее на фабрике. Для небольших смешанных партий подойдёт склад.'], ['До какой даты можно продавать товар без кодов?', 'Срок зависит от товара и указан в таблице. Важна дата ввоза, поэтому сохраните таможенную декларацию.']] }),
    gCross: C({ slug: 'nds-transgranichnye-prodazhi-turciya', nav: 'Продажа турецких товаров онлайн', short: 'Посылки из Турции или склад в России', blurb: 'Две модели продаж при новом НДС 22%.',
      title: 'НДС 22% на посылки: Ozon и Wildberries, товар из Турции', desc: 'НДС 22% на трансграничные посылки: что выгоднее для турецкого товара на Ozon и Wildberries — доставка из Турции или партия на складе в Москве.',
      h1: 'Турецкий товар на Ozon и Wildberries: посылки или склад в России?', lead: 'Закон вводит НДС 22% на онлайн-заказы у продавцов за пределами ЕАЭС. Посылки до 200 евро остаются без пошлины, но не без НДС. Запуск планировался на 1 января 2027 года и зависит от вступления в силу протокола ЕАЭС.',
      sections: [
        { h: 'Что меняет новый НДС?', type: 'table', p: 'Проверено 1 января 2027 года. Официального подтверждения фактического запуска мы пока не нашли; уточните в кабинете продавца.', head: ['Посылка', 'Прежнее правило', 'Новое правило'], rows: [
          ['До 200 евро', 'Без пошлины и НДС', 'Без пошлины, НДС 22%'],
          ['Дороже 200 евро', 'Пошлина 15% с превышения', 'Для большинства товаров 5% со всей стоимости и НДС 22%'],
          ['Кто платит НДС?', '—', 'До 200 евро — площадка или продавец, дороже — при таможенном оформлении']] },
        { h: 'Какая модель подходит вам?', type: 'table', head: ['Вопрос', 'Посылки из Турции', 'Склад в России'], rows: [
          ['Продавец', 'Турецкая компания', 'Российский импортёр'], ['НДС', '22% по новому правилу', 'Обычно 22% при ввозе'], ['Пошлина', 'До 200 евро нет', 'Зависит от кода'], ['Документы', 'Правила для личного пользования', 'Могут понадобиться ЕАС, СГР и «Честный знак»'], ['Комиссия площадки', 'На Ozon для Турции сообщали около 5%', 'Для многих товаров 25–52%'], ['Wildberries', 'Турецкая компания может не пройти регистрацию', 'Нужен российский продавец'], ['Доставка', 'Дольше', 'Быстрее'], ['Возвраты', 'Сложно и дорого', 'Можно проверить и продать снова'], ['Риск', 'Небольшой запас', 'Непроданный товар остаётся на складе']] },
        { h: 'Когда пора переходить на склад?', type: 'list', items: [
          ['Товар продаётся стабильно', 'Доставка партией может снизить расходы на единицу.'],
          ['Товар тяжёлый или крупный', 'Отдельные посылки быстро съедают прибыль.'],
          ['Много возвратов', 'Для одежды и обуви удобнее принимать возврат в России.'],
          ['Спрос ещё неизвестен', 'Начните с посылок или небольшой партии.'] ] },
        { h: 'Как перейти от посылок к партиям?', type: 'steps', items: [
          ['Выберите самые продаваемые товары', 'Изучите продажи, возвраты и прибыль за три месяца.'],
          ['Проверьте документы', 'Посмотрите [[cert|ЕАС]], СГР, [[gZnak|маркировку]] и [[gBrand|товарный знак]].'],
          ['Сравните расчёты', 'Учтите доставку, налоги, склад и возвраты. Больше всего может отличаться [[gMarket|комиссия]].'],
          ['Ввезите небольшую партию', 'Товар поступает на [[warehouse|склад в Москве]] и в продажу.'],
          ['Оцените результат', 'После этого планируйте регулярные поставки.'] ] },
        { h: 'Что важно обсудить с турецким брендом?', type: 'text', p: ['Кто импортёр, кому принадлежит товар на складе, кто оплачивает возвраты и рекламу. Запишите это до первой поставки.', 'Турецкий экспортёр может получить поддержку магазина на маркетплейсе, если его экспорт за прошлый год превысил 500 тысяч долларов. Это помогает разделить расходы на запуск.'] },
      ],
      faq: [['Если товар на российском складе, НДС платить не нужно?', 'Нужно. При коммерческом импорте НДС платят на таможне. Преимущества склада — доставка партией, скорость и простые возвраты.'], ['Действует ли новый НДС на уже оплаченные заказы?', 'На заказы до 200 евро, оплаченные до запуска правила, — нет. Для дорогих посылок важна дата таможенного оформления.'], ['Можно ли ввезти товар для продажи как личную посылку?', 'Нет. Партию для продажи декларируют как коммерческий импорт. Иначе возможны штраф и изъятие.'], ['Поможете найти турецкого поставщика для маркетплейса?', 'Да. Мы подбираем и проверяем фабрики, ведём переговоры на турецком языке. Подробнее — [[b2b|B2B-встречи]].']] }),
  },
};
