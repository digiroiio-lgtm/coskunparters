// Market analysis and five-year strategy service page. Checked on 1 January 2027.
// Recheck: regional shares (Kommersant, 6 September 2026) and marketplace logistics rules (Ozon changed them several times in 2026).
const src = ['https://www.kommersant.ru/doc/8937236', 'https://selsup.ru/blog/indeks-lokalizatsii-vse-chto-nado-znat-selleram-vajldberriz-i-ozon', 'https://postavleno.ru/blog/klastery-i-sklady-ozon-2026'];
const P = (p) => ({ date: '2027-01-01', src, related: ['packages', 'consulting', 'warehouse', 'fairs'], ...p });
export default {
  tr: P({ slug: 'rusya-pazar-arastirmasi-strateji', nav: 'Pazar analizi ve strateji', short: 'Rusya pazar araştırması ve 5 yıllık strateji', blurb: 'Rakip analizi, ilk üç şehir, kanal seçimi ve yıllık büyüme planı.',
    title: 'Rusya Pazar Araştırması ve 5 Yıllık Strateji | Coskun', desc: 'Rusya’ya gelmeden önce pazar araştırması: rakipler, fiyatlar, ilk üç şehir, Ozon ve Wildberries dağıtımı, reklam ve beş yıllık büyüme planı.',
    h1: 'Rusya pazar araştırması ve 5 yıllık giriş stratejisi', lead: 'Rusya’ya gelmeden önce ürününüzün burada satılıp satılmayacağını, hangi şehirden başlamanız gerektiğini ve her yıl ne yapacağınızı yazılı bir planda görürsünüz. Önce pazarı analiz eder, sonra adımları ve bütçe kalemlerini sıralarız.',
    sections: [
      { h: 'Pazar analizinde neleri öğrenirsiniz?', type: 'list', items: [
        ['Rakipler', 'Aynı ürünü satan yerli ve yabancı firmalar, satış kanalları ve açık kaynaklarda görülen büyüklükleri.'],
        ['Rakiplerin izlediği yol', 'Hangi şehirden başladıkları, distribütörle mi kendi şirketleriyle mi büyüdükleri.'],
        ['Fiyat', 'Raf ve pazaryeri fiyatları; gümrük, KDV ve komisyondan sonra size kalan pay.'],
        ['Belge ve etiket', 'Ürününüz için gereken [[cert|EAC veya SGR belgesi]] ve [[znak|Chestny Znak]] durumu.'],
        ['Talep', 'Yandex ve pazaryeri aramaları, müşteri yorumlarında öne çıkan şikâyetler.'],
        ['Karar', 'Açık bir öneri: girin, önce deneyin veya bekleyin.'] ] },
      { h: 'Hangi şehirlerden başlamalısınız?', type: 'table', p: 'Bütün ülkeye aynı anda açılmak stok ve reklam bütçesini böler. Aşağıdaki sıra bir örnektir; sizin sıranızı ürün, rakip ve depo maliyeti belirler.', head: ['Aşama', 'Bölge', 'Ne yapılır?', 'Ne zaman sonrakine geçilir?'], rows: [
        ['1', 'Moskova ve çevresi', 'Deneme stoğu, ilk alıcılar, fiyat ayarı', 'Ürün kâr bırakıyor ve tekrar sipariş geliyorsa'],
        ['2', 'İlk üç şehir; örneğin Moskova, St. Petersburg ve Kazan', 'Şehir bazında stok, bayi ve reklam', 'Üç şehirde satış düzenliyse'],
        ['3', 'Ural ve güney; örneğin Yekaterinburg ve Krasnodar', 'Bölge deposu, bölge distribütörü', 'Depo gideri satışla karşılanıyorsa'],
        ['4', 'Sibirya ve küçük şehirler', 'Novosibirsk gibi bir merkezden dağıtım', 'Yıllık plan hedefi tutuyorsa']] },
      { h: 'Ozon ve Wildberries’te dağıtım neden şehir planını etkiler?', type: 'text', p: ['Online satışın ağırlığı Moskova dışına kayıyor. Ozon, cirosunun %80’inden fazlasının bölgelerden geldiğini açıkladı. 2026’nın ilk yarısında her üç siparişten biri nüfusu 50 bine kadar olan yerlere gitti. Wildberries’te Moskova bölgesinin payı 2022’de %28 iken beşte birin altına indi.', 'Bu, ilk günden her yere stok göndermeniz gerektiği anlamına gelmez. Ürün önce bir dağıtım merkezine girer, küçük yerlere oradan gider. Wildberries’te stok alıcının bölgesine yakınsa teslimat ucuzlar; Ozon ülkeyi teslimat bölgelerine ayırır ve ücret kurallarını sık değiştirir. Hangi merkeze ne kadar göndereceğinizi [[warehouse|deneme satışının]] verisiyle belirleriz.'] },
      { h: 'Örnek beş yıllık plan', type: 'table', p: 'Hedef ve bütçe firmaya göre yazılır. Satış sonucu garanti edilmez; plan her yıl gerçek satış verisiyle güncellenir.', head: ['Yıl', 'Odak', 'Başlıca işler'], rows: [
        ['1. yıl', 'Deneme', 'Belgeler, marka tescili, ilk fuar, deneme satışı'],
        ['2. yıl', 'İlk üç şehir', 'Distribütör veya kendi şirketiniz, yerel stok, reklam'],
        ['3. yıl', 'Bölgeler', 'Yeni dağıtım merkezi, bölge bayileri, ürün yelpazesi'],
        ['4. yıl', 'Marka', 'Zincir mağazalar, kurumsal alıcılar, yerel satış ekibi'],
        ['5. yıl', 'Kalıcılık', 'Kendi deponuz, yerel paketleme veya üretim kararı']] },
      { h: 'Reklam ve tanıtım planına neler girer?', type: 'list', items: [
        ['Yandex reklamı', 'Ürününüzü arayan alıcıya Rusça metin ve açılış sayfası.'],
        ['Pazaryeri içi reklam', 'Ürün sayfası hazır ve stok yeterli olduğunda başlar.'],
        ['VK ve Telegram', 'Markanızı tanıtan Rusça içerik ve yerel iş birlikleri.'],
        ['Fuar', 'Toptan alıcı için [[calendar|2027 takviminden]] uygun fuarın seçilmesi.'],
        ['Destekler', 'Online reklam ve fuar giderinin bir bölümü için [[gSupport|devlet desteği]] imkânının kontrolü.'] ] },
      { h: 'Çalışma nasıl ilerler?', type: 'steps', items: [
        ['Ürününüzü ve hedefinizi yazın', 'Ürün, GTİP kodu, fabrika fiyatı ve aylık kapasite yeterlidir.'],
        ['Kapsamı onaylayın', '[[packages|Analiz paketini]] seçersiniz; stratejinin süresini ve ücretini başlamadan yazarız.'],
        ['Analizi okuyun', 'Veri, kaynak ve tahmin ayrı ayrı gösterilir.'],
        ['Planı birlikte seçin', 'Şehir, kanal ve bütçe seçeneklerini sizinle görüşürüz.'],
        ['Uygulayın ve ölçün', 'İsterseniz Moskova’daki işleri biz yürütür, sonucu düzenli raporlarız.'] ] },
    ],
    faq: [['Sadece pazar analizi alabilir miyim?', 'Evet. Üç hazır paket var; fiyatlar 2.000 eurodan başlar. [[packages|Paketleri ve fiyatları karşılaştırın]]. Strateji kararını sonra verebilirsiniz.'], ['Strateji neden beş yıllık?', 'Belge, marka tescili, distribütör ve şirket gibi kararlar birbirini etkiler. Beş yıllık çerçeve yönü gösterir; ayrıntılı iş ve bütçe planı ilk 12 ay için yazılır.'], ['Önce Moskova’da mı başlamalıyım?', 'Çoğu firma için evet; alıcılar, fuarlar ve depolar burada yoğundur. Rakibin az olduğu veya taşımanın pahalı olduğu ürünlerde başka bir şehir daha doğru olabilir.'], ['Rakip firmaların cirosunu görebilir miyiz?', 'Rus şirketlerinin yayımlanan kayıt ve mali tabloları incelenebilir. Her şirketin verisi açık değildir; bulunamayan rakamı tahmin olarak işaretleriz.'], ['Köylere ve küçük şehirlere satış mümkün mü?', 'Evet, büyük pazaryerlerinin teslim noktaları küçük yerlere kadar ulaşıyor. Ürünü tek tek göndermek yerine doğru dağıtım merkezine göndermek gerekir.'], ['Pazar araştırması için devlet desteği var mı?', 'Yurt dışı pazar araştırması gezisi için destek bulunuyor. Oranı ve limiti [[gSupport|destek rehberinde]] görebilirsiniz; rapor giderini önceden birliğinize sorun.']] }),
  en: P({ slug: 'russia-market-research-strategy', nav: 'Market analysis and strategy', short: 'Russia market research and 5-year strategy', blurb: 'Competitor analysis, first three cities, channels and a yearly growth plan.',
    title: 'Russia Market Research and Entry Strategy | Coskun', desc: 'Market research before you enter Russia: competitors, prices, the first three cities, Ozon and Wildberries distribution, advertising and a five-year plan.',
    h1: 'Russia market research and five-year entry strategy', lead: 'Before you come to Russia, see in writing whether your product can sell here, which city to start in and what to do each year. We analyse the market first, then set out the steps and budget items.',
    sections: [
      { h: 'What does the market analysis tell you?', type: 'list', items: [
        ['Competitors', 'Local and foreign companies selling the same product, their channels and their size as shown in open sources.'],
        ['How competitors grew', 'Which city they started in, and whether they used a distributor or their own company.'],
        ['Price', 'Shelf and marketplace prices, and what is left for you after duty, VAT and commission.'],
        ['Documents and labels', 'The [[cert|EAC or SGR document]] your product needs and its [[znak|Chestny Znak]] status.'],
        ['Demand', 'Yandex and marketplace searches, and the complaints that stand out in customer reviews.'],
        ['Decision', 'A clear recommendation: enter, test first or wait.'] ] },
      { h: 'Which cities should you start with?', type: 'table', p: 'Opening the whole country at once splits your stock and advertising budget. The order below is an example; product, competitors and storage cost decide yours.', head: ['Stage', 'Area', 'What happens?', 'When to move on'], rows: [
        ['1', 'Moscow and surroundings', 'Trial stock, first buyers, price adjustment', 'The product is profitable and repeat orders arrive'],
        ['2', 'First three cities, for example Moscow, St Petersburg and Kazan', 'Stock, dealers and advertising by city', 'Sales are steady in all three'],
        ['3', 'Urals and the south, for example Yekaterinburg and Krasnodar', 'Regional warehouse and distributor', 'Sales cover the storage cost'],
        ['4', 'Siberia and smaller towns', 'Distribution from a hub such as Novosibirsk', 'The yearly target is met']] },
      { h: 'Why does Ozon and Wildberries distribution shape the city plan?', type: 'text', p: ['Online sales are moving beyond Moscow. Ozon says the regions bring in more than 80% of its turnover. In the first half of 2026, one order in three went to places with up to 50,000 people. At Wildberries, the Moscow region’s share fell from 28% in 2022 to under one fifth.', 'This does not mean you need stock everywhere from day one. Goods enter a distribution centre first and travel to smaller places from there. At Wildberries, delivery costs less when stock sits close to the buyer’s region; Ozon divides the country into delivery zones and often changes its fee rules. We use data from a [[warehouse|sales trial]] to decide how much goes to which centre.'] },
      { h: 'Example five-year plan', type: 'table', p: 'Targets and budget are written for each company. Sales results are not guaranteed, and the plan is updated every year with real sales data.', head: ['Year', 'Focus', 'Main tasks'], rows: [
        ['Year 1', 'Trial', 'Documents, trademark registration, first fair, sales trial'],
        ['Year 2', 'First three cities', 'Distributor or own company, local stock, advertising'],
        ['Year 3', 'Regions', 'New distribution centre, regional dealers, wider range'],
        ['Year 4', 'Brand', 'Retail chains, corporate buyers, local sales team'],
        ['Year 5', 'Long-term presence', 'Own warehouse; decision on local packing or production']] },
      { h: 'What goes into the advertising plan?', type: 'list', items: [
        ['Yandex advertising', 'Russian copy and a landing page for buyers searching for your product.'],
        ['Marketplace advertising', 'Starts once product pages are ready and stock is sufficient.'],
        ['VK and Telegram', 'Russian content that introduces your brand, and local partnerships.'],
        ['Trade fairs', 'Choosing the right fair for wholesale buyers from the [[calendar|2027 calendar]].'],
        ['Public support', 'For Turkish companies, a check of [[gSupport|export support]] for part of online advertising and fair costs.'] ] },
      { h: 'How does the work run?', type: 'steps', items: [
        ['Tell us your product and goal', 'Product, HS code, factory price and monthly capacity are enough.'],
        ['Approve the scope', 'You choose a [[packages|research package]]; we put the time and fee for the strategy in writing before we start.'],
        ['Read the analysis', 'Data, sources and estimates are shown separately.'],
        ['Choose the plan with us', 'We discuss city, channel and budget options with you.'],
        ['Act and measure', 'If you wish, we run the work in Moscow and report regularly.'] ] },
    ],
    faq: [['Can I order only the market analysis?', 'Yes. There are three packages, starting at EUR 2,000. [[packages|Compare packages and prices]]. You can decide on strategy later.'], ['Why five years?', 'Certification, trademark, distributor and company decisions affect one another. The five-year frame gives direction; the detailed work and budget plan covers the first 12 months.'], ['Should I start in Moscow?', 'For most companies, yes: buyers, fairs and warehouses are concentrated here. Another city can be better where competition is lower or transport is expensive.'], ['Can we see competitors’ turnover?', 'Published registry records and accounts of Russian companies can be reviewed. Not every company’s data is public; we mark any missing figure as an estimate.'], ['Can we sell to villages and small towns?', 'Yes, pick-up points of the large marketplaces reach small places. Goods should go to the right distribution centre rather than being sent one by one.']] }),
  ru: P({ slug: 'analiz-rynka-i-strategiya', nav: 'Анализ рынка и стратегия', short: 'Анализ рынка России и стратегия на 5 лет', blurb: 'Конкуренты, первые три города, каналы продаж и план роста по годам.',
    title: 'Анализ рынка России и стратегия на 5 лет | Coskun', desc: 'Анализ рынка до выхода в Россию: конкуренты, цены, первые три города, распределение через Ozon и Wildberries, реклама и план на пять лет.',
    h1: 'Анализ рынка России и стратегия выхода на пять лет', lead: 'До приезда в Россию вы получите письменный план: будет ли товар продаваться, с какого города начать и что делать каждый год. Сначала анализируем рынок, затем расписываем шаги и статьи бюджета.',
    sections: [
      { h: 'Что покажет анализ рынка?', type: 'list', items: [
        ['Конкуренты', 'Российские и зарубежные компании с таким же товаром, их каналы и масштаб по открытым данным.'],
        ['Путь конкурентов', 'С какого города они начали, росли через дистрибьютора или через свою компанию.'],
        ['Цена', 'Цены в рознице и на маркетплейсах, ваш остаток после пошлины, НДС и комиссии.'],
        ['Документы и маркировка', 'Нужна ли [[cert|декларация ЕАС или СГР]] и подпадает ли товар под [[znak|«Честный знак»]].'],
        ['Спрос', 'Запросы в Яндексе и на маркетплейсах, частые жалобы в отзывах.'],
        ['Решение', 'Понятная рекомендация: выходить, сначала проверить или подождать.'] ] },
      { h: 'С каких городов начать?', type: 'table', p: 'Выход сразу на всю страну распыляет запасы и рекламный бюджет. Ниже пример; ваш порядок зависит от товара, конкурентов и стоимости склада.', head: ['Этап', 'Территория', 'Что делаем', 'Когда идти дальше'], rows: [
        ['1', 'Москва и область', 'Пробная партия, первые покупатели, настройка цены', 'Товар приносит прибыль, есть повторные заказы'],
        ['2', 'Первые три города, например Москва, Санкт-Петербург и Казань', 'Запас, дилеры и реклама по городам', 'Продажи стабильны во всех трёх'],
        ['3', 'Урал и юг, например Екатеринбург и Краснодар', 'Региональный склад и дистрибьютор', 'Продажи покрывают расходы на склад'],
        ['4', 'Сибирь и малые города', 'Распределение из центра, например из Новосибирска', 'Годовая цель выполнена']] },
      { h: 'Как распределение Ozon и Wildberries влияет на план по городам?', type: 'text', p: ['Онлайн-продажи смещаются за пределы Москвы. По данным Ozon, более 80% оборота дают регионы, а в первой половине 2026 года каждый третий заказ ушёл в населённые пункты до 50 тысяч жителей. Доля московского региона в Wildberries снизилась с 28% в 2022 году до менее чем одной пятой.', 'Это не значит, что запас нужен везде с первого дня. Товар сначала поступает в распределительный центр, а уже оттуда — в небольшие города. В Wildberries доставка дешевле, если запас лежит ближе к региону покупателя. Ozon делит страну на кластеры и часто меняет правила тарифов. Сколько и куда отправлять, определяем по данным [[warehouse|пробных продаж]].'] },
      { h: 'Пример плана на пять лет', type: 'table', p: 'Цели и бюджет пишутся под компанию. Результат продаж не гарантируется; каждый год план обновляется по фактическим данным.', head: ['Год', 'Фокус', 'Основные задачи'], rows: [
        ['1-й год', 'Проверка', 'Документы, товарный знак, первая выставка, пробные продажи'],
        ['2-й год', 'Первые три города', 'Дистрибьютор или своя компания, местный запас, реклама'],
        ['3-й год', 'Регионы', 'Новый распределительный центр, региональные дилеры, расширение ассортимента'],
        ['4-й год', 'Бренд', 'Торговые сети, корпоративные покупатели, местный отдел продаж'],
        ['5-й год', 'Закрепление', 'Свой склад, решение о местной фасовке или производстве']] },
      { h: 'Что входит в план рекламы?', type: 'list', items: [
        ['Реклама в Яндексе', 'Тексты и посадочная страница для тех, кто ищет ваш товар.'],
        ['Реклама на маркетплейсах', 'Начинается, когда карточки готовы и запаса достаточно.'],
        ['VK и Telegram', 'Контент о бренде на русском языке и местные партнёрства.'],
        ['Выставки', 'Выбор выставки для оптовых покупателей по [[calendar|календарю 2027 года]].'],
        ['Поддержка', 'Для турецких компаний — проверка [[gSupport|мер поддержки экспорта]] на рекламу и выставки.'] ] },
      { h: 'Как проходит работа?', type: 'steps', items: [
        ['Опишите товар и цель', 'Достаточно товара, кода ТН ВЭД, заводской цены и месячной мощности.'],
        ['Утвердите объём работ', 'Вы выбираете [[packages|пакет анализа]], а срок и стоимость стратегии мы письменно фиксируем до начала.'],
        ['Изучите анализ', 'Данные, источники и оценки показаны отдельно.'],
        ['Выберите план вместе с нами', 'Обсуждаем варианты по городам, каналам и бюджету.'],
        ['Действуйте и измеряйте', 'При желании мы ведём работу в Москве и регулярно отчитываемся.'] ] },
    ],
    faq: [['Можно заказать только анализ рынка?', 'Да. Есть три готовых пакета, цены начинаются от 2 000 евро. [[packages|Сравните пакеты и цены]]. О стратегии можно решить позже.'], ['Почему план на пять лет?', 'Документы, товарный знак, дистрибьютор и компания связаны между собой. Пять лет задают направление, а подробный план работ и бюджета пишется на первые 12 месяцев.'], ['Начинать с Москвы?', 'Для большинства компаний да: здесь больше покупателей, выставок и складов. Если конкуренция ниже в другом городе или перевозка дорогая, начать можно там.'], ['Можно ли узнать выручку конкурентов?', 'Можно изучить опубликованные данные реестров и отчётность российских компаний. Открыты не все данные; недостающую цифру помечаем как оценку.'], ['Можно продавать в сёла и малые города?', 'Да, пункты выдачи крупных маркетплейсов работают и там. Товар лучше отправлять в подходящий распределительный центр, а не поштучно.']] }),
};
