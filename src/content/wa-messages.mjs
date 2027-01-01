// Ready WhatsApp messages. The language decides who receives the message (route in site.config.mjs),
// the page decides what it says. Each entry: [sentence, [lines the visitor fills in]]. {name} = product or sector.
const same = { about: 'home', team: 'home', bora: 'home', ismet: 'home', contact: 'home', privacy: 'home', index: 'home' };
const msg = {
  tr: {
    hi: { bora: 'Merhaba Bora Bey,', ismet: 'Merhaba İsmet Bey,' },
    home: ['Rusya pazarı için hizmetleriniz hakkında bilgi almak istiyorum.', ['Ürünümüz', 'Hedefimiz']],
    fairs: ['Rusya’da bir fuara katılmak istiyoruz. Fuar organizasyonu için teklif almak istiyorum.', ['Fuar adı', 'Ürünümüz', 'Stant alanı (m²)']],
    stand: ['Moskova’daki fuar için stant kurulumu teklifi almak istiyorum.', ['Fuar adı', 'Stant alanı (m²)', 'Tasarım hazır mı?']],
    interp: ['Moskova’daki fuar için tercüman talep ediyorum.', ['Fuar ve tarih', 'Kaç gün, kaç kişi', 'Diller']],
    dmc: ['Moskova için karşılama, otel ve transfer teklifi almak istiyorum.', ['Geliş ve dönüş tarihi', 'Kişi sayısı', 'Fuar veya program']],
    calendar: ['2027 fuarlarından hangisinin bize uygun olduğunu öğrenmek istiyorum.', ['Ürünümüz', 'Düşündüğümüz fuar']],
    mosbuild: ['MosBuild 2027 fuarı için destek almak istiyorum.', ['Ürünümüz', 'Katılım şekli (stant veya ziyaret)', 'İhtiyacımız']],
    worldfood: ['WorldFood Moscow 2027 fuarına hazırlanmak istiyoruz.', ['Ürünümüz', 'Katılım şekli (stant veya ziyaret)', 'Mevcut belgeler']],
    heyet: ['Rusya’ya ticaret heyeti düzenlemek istiyoruz. Moskova organizasyonu için teklif almak istiyorum.', ['Kurum', 'Sektör', 'Firma sayısı ve tarih']],
    urge: ['UR-GE projemizin Rusya faaliyeti için yerel hizmet teklifi almak istiyorum.', ['Kurum', 'Sektör', 'Firma sayısı ve tarih']],
    b2b: ['Rusya’da alıcı veya distribütör bulmak istiyoruz. B2B görüşme organizasyonu için bilgi almak istiyorum.', ['Ürünümüz', 'Aradığımız alıcı']],
    heyetcal: ['Rusya heyetleri hakkında bilgi almak istiyorum.', ['Kurum veya firma', 'Sektör']],
    company: ['Rusya’da şirket kurmak istiyoruz. Kuruluş için teklif almak istiyorum.', ['Faaliyet alanı', 'Ortak sayısı', 'Ne zaman başlamak istiyoruz']],
    consulting: ['Rusya pazarına giriş için danışmanlık almak istiyorum.', ['Ürünümüz', 'Bugüne kadar yaptıklarımız']],
    cert: ['Ürünümüz için hangi belgenin gerektiğini öğrenmek ve teklif almak istiyorum.', ['Ürünümüz', 'GTİP kodu', 'Mevcut belgeler']],
    sgr: ['Ürünümüz için SGR belgesi almak istiyorum.', ['Ürünümüz', 'Ürün sayısı', 'Hedef tarih']],
    znak: ['Chestny Znak kaydı ve ürün kodları için destek almak istiyorum.', ['Ürünümüz', 'Rusya’da şirketimiz var mı?']],
    warehouse: ['Moskova’da depolama ve online satış için teklif almak istiyorum.', ['Ürünümüz', 'Palet sayısı', 'Satış kanalı']],
    invest: ['Rusya’da üretim yatırımı ve teşvikler hakkında bilgi almak istiyorum.', ['Sektör', 'Yatırım planımız']],
    gDocs: ['Rusya’da şirket kuruluşu için gereken evrakları görüşmek istiyorum.', ['Faaliyet alanı', 'Ortak sayısı', 'Ne zaman başlamak istiyoruz']],
    gTax: ['Rusya’daki şirketimizin aylık muhasebe ve vergi işleri için teklif almak istiyorum.', ['Faaliyet alanı', 'Çalışan sayısı', 'Aylık işlem sayısı']],
    gTry: ['Şirket kurmadan Rusya’da deneme satışı yapmak istiyorum.', ['Ürünümüz', 'Palet sayısı', 'Satış kanalı']],
    gSgr: ['Eylül fuarına SGR belgesiyle yetişmek istiyoruz.', ['Ürünümüz', 'Ürün sayısı', 'Mevcut belgeler']],
    gEac: ['Ürünümüz için EAC belgesi fiyatı almak istiyorum.', ['Ürünümüz', 'GTİP kodu', 'Tek sevkiyat mı, düzenli satış mı?']],
    gExport: ['Rusya’ya ihracat yapmak istiyoruz. Ürünümüz için şartları öğrenmek istiyorum.', ['Ürünümüz', 'GTİP kodu', 'Rusya’da alıcımız var mı?']],
    trade: ['Ürün tedariki için ekibinizle görüşmek istiyorum.', ['Ürün', 'Miktar', 'Teslim ülkesi']],
    cat: ['{name} kategorisinde ürün tedariki için ekibinizle görüşmek istiyorum.', ['Ürün', 'Miktar', 'Teslim ülkesi']],
    product: ['{name} için fiyat ve tedarik teklifi almak istiyorum.', ['Miktar', 'Teslim ülkesi', 'Teslim şekli']],
    supplier: ['Üretici olarak ürünlerimizi sizinle pazarlamak istiyoruz.', ['Ürünümüz', 'Üretim ülkesi', 'Aylık kapasite']],
    raw: ['Hammadde ticareti ve belge şartları hakkında bilgi almak istiyorum.', ['Ürün', 'Menşe', 'Hedef pazar']],
  },
  en: {
    hi: { bora: 'Hello Bora,', ismet: 'Hello İsmet,' },
    home: ['I would like to know more about your services in Russia.', ['Our product', 'Our goal']],
    fairs: ['We want to exhibit at a trade fair in Russia and would like a quotation.', ['Fair name', 'Our product', 'Stand area (m²)']],
    stand: ['I need a quotation for building a stand in Moscow.', ['Fair name', 'Stand area (m²)', 'Is the design ready?']],
    interp: ['I need an interpreter for a trade fair in Moscow.', ['Fair and dates', 'Days and number of interpreters', 'Languages']],
    dmc: ['I need airport pick-up, hotel and transfers in Moscow.', ['Arrival and departure dates', 'Number of people', 'Fair or programme']],
    calendar: ['I would like to know which 2027 fair fits our product.', ['Our product', 'Fair we have in mind']],
    mosbuild: ['I would like support for MosBuild 2027.', ['Our product', 'Exhibiting or visiting', 'What we need']],
    worldfood: ['We want to prepare for WorldFood Moscow 2027.', ['Our product', 'Exhibiting or visiting', 'Documents we have']],
    heyet: ['We are planning a trade delegation to Russia and need a partner in Moscow.', ['Organisation', 'Sector', 'Number of companies and dates']],
    urge: ['We need a local service provider for our UR-GE activity in Russia.', ['Organisation', 'Sector', 'Number of companies and dates']],
    b2b: ['We are looking for buyers or a distributor in Russia and need B2B meetings.', ['Our product', 'Type of buyer we want']],
    heyetcal: ['I would like information about upcoming trade delegations.', ['Organisation or company', 'Sector']],
    company: ['We want to set up a company in Russia and would like a quotation.', ['Business activity', 'Number of shareholders', 'When we want to start']],
    consulting: ['I would like advice on entering the Russian market.', ['Our product', 'What we have done so far']],
    cert: ['I want to know which certificate our product needs and get a quotation.', ['Our product', 'HS code', 'Documents we have']],
    sgr: ['We need an SGR certificate for our product.', ['Our product', 'Number of products', 'Target date']],
    znak: ['I need help with Chestny Znak registration and product codes.', ['Our product', 'Do we have a company in Russia?']],
    warehouse: ['I need storage and online sales in Moscow and would like a quotation.', ['Our product', 'Number of pallets', 'Sales channel']],
    invest: ['I would like information about production investment and incentives in Russia.', ['Sector', 'Our investment plan']],
    gDocs: ['I would like to discuss the documents needed to set up a company in Russia.', ['Business activity', 'Number of shareholders', 'When we want to start']],
    gTax: ['I would like a quotation for monthly accounting and tax work for our company in Russia.', ['Business activity', 'Number of employees', 'Transactions per month']],
    gTry: ['We want to run a trial sale in Russia without setting up a company.', ['Our product', 'Number of pallets', 'Sales channel']],
    gSgr: ['We want to have our SGR certificate in time for the September fair.', ['Our product', 'Number of products', 'Documents we have']],
    gEac: ['I would like a price for the EAC document our product needs.', ['Our product', 'HS code', 'One shipment or regular sales?']],
    gExport: ['We want to export to Russia and would like to know the requirements for our product.', ['Our product and country', 'HS code', 'Do we have a buyer in Russia?']],
    trade: ['I would like to speak with your team about sourcing a product.', ['Product', 'Quantity', 'Delivery country']],
    cat: ['I would like to speak with your team about sourcing in this category: {name}.', ['Product', 'Quantity', 'Delivery country']],
    product: ['I would like a quotation for this product: {name}.', ['Quantity', 'Delivery country', 'Delivery terms']],
    supplier: ['We are a producer and want to sell through you.', ['Our product', 'Country of production', 'Monthly capacity']],
    raw: ['I would like information about raw material trade and document requirements.', ['Product', 'Origin', 'Target market']],
  },
  ru: {
    hi: { bora: 'Здравствуйте, Бора!', ismet: 'Здравствуйте, Исмет!' },
    home: ['Хочу узнать о ваших услугах на российском рынке.', ['Наш товар', 'Наша цель']],
    fairs: ['Мы хотим участвовать в выставке в России. Прошу подготовить предложение.', ['Название выставки', 'Наш товар', 'Площадь стенда (м²)']],
    stand: ['Нужен расчёт на застройку стенда в Москве.', ['Название выставки', 'Площадь стенда (м²)', 'Есть ли готовый дизайн?']],
    interp: ['Нужен переводчик на выставку в Москве.', ['Выставка и даты', 'Сколько дней и переводчиков', 'Языки']],
    dmc: ['Нужны встреча, гостиница и трансфер в Москве.', ['Даты приезда и отъезда', 'Количество человек', 'Выставка или программа']],
    calendar: ['Хочу понять, какая выставка 2027 года нам подходит.', ['Наш товар', 'Какую выставку рассматриваем']],
    mosbuild: ['Интересует выставка MosBuild 2027.', ['Наш товар или какой товар ищем', 'Участие или посещение', 'Что нужно']],
    worldfood: ['Интересует выставка WorldFood Moscow 2027.', ['Наш товар или какой товар ищем', 'Участие или посещение', 'Какие документы есть']],
    heyet: ['Мы планируем бизнес-миссию в Россию. Нужна организация в Москве.', ['Организация', 'Отрасль', 'Число компаний и даты']],
    urge: ['Нужен местный партнёр для программы UR-GE в России.', ['Организация', 'Отрасль', 'Число компаний и даты']],
    b2b: ['Ищем покупателей или дистрибьютора в России. Интересует организация встреч.', ['Наш товар', 'Какого покупателя ищем']],
    heyetcal: ['Хочу узнать о ближайших бизнес-миссиях.', ['Организация или компания', 'Отрасль']],
    company: ['Хотим открыть компанию в России. Прошу подготовить предложение.', ['Вид деятельности', 'Число участников', 'Когда хотим начать']],
    consulting: ['Нужна консультация по выходу на российский рынок.', ['Наш товар', 'Что уже сделали']],
    cert: ['Хочу узнать, какой документ нужен для нашего товара, и получить расчёт.', ['Наш товар', 'Код ТН ВЭД', 'Какие документы есть']],
    sgr: ['Нужно оформить СГР на наш товар.', ['Наш товар', 'Количество наименований', 'Желаемый срок']],
    znak: ['Нужна помощь с регистрацией и кодами «Честный знак».', ['Наш товар', 'Есть ли компания в России?']],
    warehouse: ['Нужны склад и онлайн-продажи в Москве. Прошу подготовить предложение.', ['Наш товар', 'Количество паллет', 'Канал продаж']],
    invest: ['Интересует производство в России и меры поддержки.', ['Отрасль', 'Наш инвестиционный план']],
    gDocs: ['Хочу обсудить документы для регистрации компании в России.', ['Вид деятельности', 'Число участников', 'Когда хотим начать']],
    gTax: ['Нужен расчёт на ежемесячную бухгалтерию и налоги для нашей компании в России.', ['Вид деятельности', 'Число сотрудников', 'Операций в месяц']],
    gTry: ['Хотим начать пробные продажи в России без открытия компании.', ['Наш товар', 'Количество паллет', 'Канал продаж']],
    gSgr: ['Хотим успеть оформить СГР к сентябрьской выставке.', ['Наш товар', 'Количество наименований', 'Какие документы есть']],
    gEac: ['Прошу рассчитать стоимость документа ЕАС на наш товар.', ['Наш товар', 'Код ТН ВЭД', 'Одна партия или регулярные поставки?']],
    gExport: ['Хотим ввозить товар из Турции. Какие требования к нашему товару?', ['Наш товар', 'Код ТН ВЭД', 'Есть ли уже поставщик?']],
    trade: ['Хочу обсудить с вашей командой поставку товара.', ['Товар', 'Количество', 'Страна доставки']],
    cat: ['Хочу обсудить с вашей командой поставку товаров категории «{name}».', ['Товар', 'Количество', 'Страна доставки']],
    product: ['Прошу предложение на товар: {name}.', ['Количество', 'Страна доставки', 'Условия поставки']],
    supplier: ['Мы производитель и хотим продавать через вас.', ['Наш товар', 'Страна производства', 'Мощность в месяц']],
    raw: ['Интересуют торговля сырьём и требования к документам.', ['Товар', 'Происхождение', 'Целевой рынок']],
  },
};

// Topic of a page key; an unknown page is a build error, so a new page cannot go live without its own message.
export const waTopic = (key) => {
  const k = same[key] ?? key, t = k.split(':')[0];
  if (t === 'p') return 'product';
  if (t === 'cat') return 'cat';
  if (t === 'g' || ['fit', 'markets', 'insights'].includes(t)) return 'raw';
  if (['hub', 'products', 'solutions', 'rfq'].includes(t)) return 'trade';
  if (!msg.tr[k]) throw new Error('no WhatsApp message for page ' + key);
  return k;
};
export const waHello = (lang, who) => msg[lang].hi[who];
export const waText = (lang, who, key, name = '') => {
  const [line, fields] = msg[lang][waTopic(key)];
  return [waHello(lang, who), line.replace('{name}', () => name), '', ...fields.map((f) => (f.endsWith('?') ? f : f + ':') + ' ')].join('\n');
};
export const waLangs = { tr: { bora: 'Türkçe, İngilizce', ismet: 'Rusça' }, en: { bora: 'English, Turkish', ismet: 'Russian' }, ru: { bora: 'турецкий, английский', ismet: 'русский' } };
export default msg;
