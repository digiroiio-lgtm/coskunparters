// Reference work carried out by the two partners. Only what a partner stated: company, job, fair, year. No results, logos or quotes.
// `on` = pages that show the entry. To withdraw one (a company refuses to be named), delete its line here; every page follows.
// Sources (1 January 2027): the partners themselves; company activity and the Mebel 2026 dates from the companies' and organiser's sites.
export const refs = [
  { key: 'avar', name: 'AVAR Kompozit', who: 'bora', on: ['fairs', 'company', 'consulting', 'bora'],
    tr: ['Kablo makinesi parçaları', 'Rusya’daki şirketin kuruluşu ve iki fuar', 'Pazar araştırması, izinler, tedarik ve dağıtım düzeninin kurulması. Firmanın Rusya’daki iki fuar katılımının yönetimi.', '2024–2025, Bora’nın firmadaki yöneticilik döneminde'],
    en: ['Parts for cable machinery', 'Company set-up in Russia and two trade fairs', 'Market research, permits, supply and distribution. Management of the company’s participation in two fairs in Russia.', '2024–2025, while Bora held a management role at the company'],
    ru: ['Детали для кабельных машин', 'Запуск компании в России и две выставки', 'Анализ рынка, разрешения, организация поставок и сбыта. Руководство участием компании в двух выставках в России.', '2024–2025, когда Бора занимал руководящую должность в компании'] },
  { key: 'naturiga', name: 'Naturiga', who: 'bora', on: ['warehouse', 'b2b', 'bora'],
    tr: ['Glutensiz ve vegan gıda', 'Rusya’da dağıtım', 'Toptan satış, tedarik ve distribütör görüşmeleri.', '2025’ten beri'],
    en: ['Gluten-free and vegan food', 'Distribution in Russia', 'Wholesale, supply and talks with distributors.', 'Since 2025'],
    ru: ['Безглютеновые и веганские продукты', 'Дистрибуция в России', 'Оптовые продажи, поставки и переговоры с дистрибьюторами.', 'С 2025 года'] },
  { key: 'ditco', name: 'Ditco Food', who: 'ismet', on: ['fairs', 'worldfood', 'ismet'],
    tr: ['Gıda', 'Prodexpo, Moskova', 'Gıda fuarı katılımının Moskova’daki işleri.', ''],
    en: ['Food', 'Prodexpo, Moscow', 'Moscow side of the company’s food fair participation.', ''],
    ru: ['Продукты питания', 'Продэкспо, Москва', 'Работа в Москве по участию компании в продовольственной выставке.', ''] },
  { key: 'sadol', name: 'Şadol Boya', who: 'ismet', on: ['fairs', 'mosbuild', 'ismet'],
    tr: ['Sanayi boyası', 'Mebel 2026, Moskova', 'Mobilya fuarı katılımının Moskova’daki işleri.', '23–26 Kasım 2026, Crocus Expo'],
    en: ['Industrial paint', 'Mebel 2026, Moscow', 'Moscow side of the company’s participation in the furniture fair.', '23–26 November 2026, Crocus Expo'],
    ru: ['Промышленные краски', 'Мебель-2026, Москва', 'Работа в Москве по участию компании в мебельной выставке.', '23–26 ноября 2026, Крокус Экспо'] },
];
// [service heading, fair-page heading, profile heading, home/about heading, sentence, link text, "led by"]
export const refUi = {
  tr: ['Bu alanda yaptığımız işler', 'Benzer fuar deneyimimiz', 'Yürüttüğü işler', 'Yaptığımız işlerden örnekler', 'Ortaklarımızın bizzat yürüttüğü işler.', 'Tüm referans işler', 'Yürüten'],
  en: ['Our work in this field', 'Similar fair experience', 'Selected work', 'Selected work', 'Projects led in person by our partners.', 'All reference projects', 'Led by'],
  ru: ['Наши работы в этой области', 'Похожий опыт на выставках', 'Выполненные проекты', 'Наши проекты', 'Проекты, которые лично вели наши партнёры.', 'Все проекты', 'Вёл проект'],
};
const P = (p) => ({ date: '2027-01-01', related: ['fairs', 'company', 'warehouse', 'consulting'], ...p });
export default {
  tr: P({ slug: 'referanslar', nav: 'Referanslar', short: 'Referans işler', blurb: 'Fuar, şirket kuruluşu ve dağıtımda yürüttüğümüz işler.',
    title: 'Referanslar: Rusya’da Fuar ve Şirket İşleri | Coskun Partners', desc: 'Coskun Partners ortaklarının Rusya’da yürüttüğü işler: AVAR Kompozit, Naturiga, Ditco Food ve Şadol Boya için fuar, şirket kuruluşu ve dağıtım.',
    h1: 'Rusya’daki referans işlerimiz', lead: 'Y. Bora Coşkun ve İsmet Coşkun’un Rusya’da bizzat yürüttüğü işlerden örnekler: fuar katılımı, şirket kuruluşu ve ürün dağıtımı. Her kartta işi hangi ortağın yürüttüğünü görürsünüz.',
    sections: [
      { h: 'Firmalar ve yapılan işler', type: 'refs', items: [] },
      { h: 'Bu deneyim hangi hizmette işinize yarar?', type: 'list', items: [
        ['Fuara katılacaksanız', 'Gıda, boya ve kablo sektöründe Moskova fuarı deneyimimiz var. [[fairs|Fuar hizmetini inceleyin]].'],
        ['Şirket kuracaksanız', 'İzin, tedarik ve dağıtım düzenini kurmuş bir ekiple çalışırsınız. [[company|Kuruluş adımlarına bakın]].'],
        ['Ürününüzü satacaksanız', 'Dağıtımı kendi işimizden biliyoruz. [[warehouse|Depo ve online satış]] veya [[b2b|distribütör arama]].'],
        ['Henüz karar vermediyseniz', 'Önce pazarı ölçün. [[packages|Analiz paketlerini karşılaştırın]].'] ] },
      { h: 'Benzer bir işe nasıl başlarız?', type: 'steps', items: [
        ['Hedefinizi yazın', 'Ürününüz, düşündüğünüz fuar veya tarih yeterli.'],
        ['İlgili ortakla konuşun', 'Fuar ve pazara girişte Bora, sahadaki işlerde İsmet sizi dinler.'],
        ['Yazılı teklif alın', 'Kapsam, süre ve ücret tek belgede olur.'] ] },
    ],
    faq: [['Bu işleri Coskun Partners mı yaptı?', 'İşleri iki ortağımız bizzat yürüttü. Bir bölümü, ortağımızın o firmadaki görevi sırasında yapıldı; bu durum kartta yazar.'], ['Referans firmayla görüşebilir miyim?', 'Firma kabul ederse görüşme ayarlarız. Hangi konuda bilgi almak istediğinizi yazmanız yeterli.'], ['Yurt dışında da fuar deneyiminiz var mı?', 'Evet. Y. Bora Coşkun Dubai’de gıda, Hamburg’da lojistik ve İtalya’da beyaz eşya fuarlarında çalıştı. Bugünkü hizmetimiz Rusya’ya odaklıdır.']] }),
  en: P({ slug: 'references', nav: 'References', short: 'Reference projects', blurb: 'Trade fair, company set-up and distribution work we have led.',
    title: 'References: Fair and Company Projects in Russia | Coskun', desc: 'Projects led by the Coskun Partners team in Russia for AVAR Kompozit, Naturiga, Ditco Food and Şadol Boya: trade fairs, company set-up and distribution.',
    h1: 'Our reference projects in Russia', lead: 'Examples of work that Y. Bora Coşkun and İsmet Coşkun led in person in Russia: trade fair participation, company set-up and product distribution. Each card shows which partner led the work.',
    sections: [
      { h: 'Companies and work done', type: 'refs', items: [] },
      { h: 'Where does this experience help you?', type: 'list', items: [
        ['If you plan to exhibit', 'We have worked at Moscow fairs in food, paint and cable. [[fairs|See our fair services]].'],
        ['If you plan a company', 'You work with a team that has arranged permits, supply and distribution before. [[company|See the steps]].'],
        ['If you want to sell a product', 'We know distribution from our own business. [[warehouse|Warehouse and online sales]] or [[b2b|finding a distributor]].'],
        ['If you have not decided yet', 'Measure the market first. [[packages|Compare research packages]].'] ] },
      { h: 'How do we start a similar project?', type: 'steps', items: [
        ['Tell us your goal', 'Your product and the fair or date you have in mind are enough.'],
        ['Talk to the right partner', 'Bora handles fairs and market entry, İsmet handles work on the ground.'],
        ['Receive a written quotation', 'Scope, timing and fees in one document.'] ] },
    ],
    faq: [['Did Coskun Partners carry out these projects?', 'Our two partners led them in person. Some were done while the partner held a position at that company; the card says so.'], ['Can I speak to a reference company?', 'If the company agrees, we arrange a call. Tell us what you would like to ask about.'], ['Do you have fair experience outside Russia?', 'Yes. Y. Bora Coşkun has worked at food fairs in Dubai, logistics fairs in Hamburg and home appliance fairs in Italy. Our current service focuses on Russia.']] }),
  ru: P({ slug: 'nashi-proekty', nav: 'Проекты', short: 'Выполненные проекты', blurb: 'Выставки, запуск компании и дистрибуция, которые мы вели.',
    title: 'Проекты: выставки и запуск компаний в России | Coskun', desc: 'Проекты партнёров Coskun Partners в России для AVAR Kompozit, Naturiga, Ditco Food и Şadol Boya: выставки, запуск компании и дистрибуция.',
    h1: 'Наши проекты в России', lead: 'Примеры работ, которые Бора Джошкун и Исмет Джошкун лично вели в России: участие в выставках, запуск компании и дистрибуция товара. В каждой карточке указан партнёр, который вёл проект.',
    sections: [
      { h: 'Компании и выполненная работа', type: 'refs', items: [] },
      { h: 'Чем этот опыт полезен вам?', type: 'list', items: [
        ['Если планируете выставку', 'У нас есть опыт московских выставок для продуктов, красок и кабельной отрасли. [[fairs|Услуги на выставках]].'],
        ['Если открываете компанию', 'С вами работает команда, которая уже организовывала разрешения, поставки и сбыт. [[company|Посмотрите шаги]].'],
        ['Если хотите продавать товар', 'Мы знаем дистрибуцию по собственному бизнесу. [[warehouse|Склад и онлайн-продажи]] или [[b2b|поиск дистрибьютора]].'],
        ['Если ещё не решили', 'Сначала оцените рынок. [[packages|Сравните пакеты анализа]].'] ] },
      { h: 'Как начать похожий проект?', type: 'steps', items: [
        ['Опишите цель', 'Достаточно товара и выставки или даты, которую вы рассматриваете.'],
        ['Поговорите с нужным партнёром', 'Бора ведёт выставки и выход на рынок, Исмет — работу на месте.'],
        ['Получите письменное предложение', 'Объём, сроки и стоимость в одном документе.'] ] },
    ],
    faq: [['Эти проекты выполнила компания Coskun Partners?', 'Их лично вели два наших партнёра. Часть работ выполнена, когда партнёр занимал должность в этой компании; это указано в карточке.'], ['Можно поговорить с компанией из списка?', 'Если компания согласится, мы организуем разговор. Напишите, что вы хотите узнать.'], ['Есть ли опыт выставок за пределами России?', 'Да. Бора Джошкун работал на продовольственных выставках в Дубае, логистических в Гамбурге и выставках бытовой техники в Италии. Сейчас мы сосредоточены на России.']] }),
};
