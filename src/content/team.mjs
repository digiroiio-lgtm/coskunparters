// About page, team page and one profile per partner.
// Only facts the partners stated themselves or published on their own website. Left out on purpose: family details,
// citizenship, and companies not listed in refs.mjs. Add a certificate, degree or LinkedIn link here only after that person confirms it. A LinkedIn address in `sameAs` also shows a button on the profile.
// Portraits: put team-bora-{640,1000,1600}.{webp,avif} (4:3) and team-ismet-... into src/assets/img/; the pages pick them up.
// `portrait` is a small round photo for the profile header only; a team-... photo replaces it.
const D = '2027-01-01';
export const people = {
  bora: { email: 'bora@coskunpartners.com.tr', langs: ['tr'], sameAs: ['https://www.linkedin.com/in/yusuf-bora-coskun-92b3881b/'], credentials: ['Six Sigma Black Belt'], also: ['Bora Coşkun', 'Bora Coskun'], name: { tr: 'Y. Bora Coşkun', en: 'Y. Bora Coşkun', ru: 'Бора Джошкун' } },
  ismet: { email: 'ismet@coskunpartners.com.tr', langs: ['tr', 'ru'], sameAs: [], name: { tr: 'İsmet Coşkun', en: 'İsmet Coşkun', ru: 'Исмет Джошкун' } },
};
const related = { bora: ['fairs', 'heyet', 'consulting'], ismet: ['company', 'warehouse', 'stand'], about: ['fairs', 'consulting', 'company'] };
const build = (t) => ({
  about: { date: D, related: related.about, faq: [], people: true, ...t.about },
  team: { date: D, people: true, ...t.team },
  bora: { date: D, person: 'bora', parent: 'team', related: related.bora, ...t.bora },
  ismet: { date: D, person: 'ismet', parent: 'team', related: related.ismet, ...t.ismet },
});

export const ui = {
  tr: { h: 'Ortaklarımız', p: 'İşinizi baştan sona bu iki kişi takip eder.', more: 'Profili okuyun', write: 'E-posta gönderin', li: 'LinkedIn profili', by: 'Hazırlayan', byName: 'Coskun Partners ekibi' },
  en: { h: 'Our partners', p: 'These two people follow your project from start to finish.', more: 'Read the profile', write: 'Send an email', li: 'LinkedIn profile', by: 'Prepared by', byName: 'the Coskun Partners team' },
  ru: { h: 'Партнёры компании', p: 'Эти два человека ведут ваш проект от начала до конца.', more: 'Читать профиль', write: 'Написать письмо', li: 'Профиль в LinkedIn', by: 'Подготовила', byName: 'команда Coskun Partners' },
};

export default {
  tr: build({
    about: {
      slug: 'hakkimizda', nav: 'Hakkımızda', title: 'Hakkımızda: Moskova’daki Ekip | Coskun Partners',
      desc: 'Coskun Partners, Y. Bora Coşkun ve İsmet Coşkun’un yönettiği Moskova merkezli ekiptir. Rusya’da fuar, şirket kuruluşu, belge ve ticaret işlerini yürütür.',
      h1: 'Moskova’da yaşayan, sizin dilinizi konuşan ekip',
      lead: 'Coskun Partners, Türk ve uluslararası şirketlerin Rusya’daki fuar, kuruluş ve ticaret işlerini Moskova’dan yürütür. Şirketi iki ortak yönetir: Y. Bora Coşkun ve İsmet Coşkun.',
      sections: [
        { h: 'Deneyimimiz nereden geliyor?', type: 'list', items: [
          ['32 yıllık Rusya deneyimi', 'Ekibimizde Rusya’da 32 yıldır yaşayan, iş kültürünü ve kurumları içeriden bilen kişiler var. [[ismet|İsmet Coşkun]] ülkede inşaattan ithalata kadar farklı işler kurdu.'],
          ['15 yıldır işleyen şirketler', 'İthalat, gümrük, belgelendirme, perakende ve distribütör ağını kendi şirketlerimizde her gün yaşıyoruz.'],
          ['Kendi ticaretimiz', 'Rusya’da glutensiz ve vegan gıda satıyoruz. [[warehouse|Depomuzu ve online satış kanallarımızı]] kendimiz yönetiyoruz.'],
          ['Operasyon disiplini', '[[bora|Y. Bora Coşkun]] Six Sigma Black Belt sertifikasına sahip. Tedarik zinciri, kontrat lojistiği ve operasyonel verimlilik alanlarında uzman.'] ] },
        { h: 'Hangi işleri yürütüyoruz?', type: 'table', head: ['Alan', 'Yaptığımız iş', 'Sizde kalan'], rows: [
          ['Fuar ve heyet', 'Stant, tercüman, otel, transfer, alıcı görüşmeleri ve sonrasında takip', 'Ürün, fiyat ve satış kararı'],
          ['Şirket kuruluşu', 'Tescil, adres, muhasebe ve hukuk sürecinin koordinasyonu', 'Ortaklık yapısı ve sermaye kararı'],
          ['Ürün belgeleri', 'EAC, SGR ve Chestny Znak başvurularının takibi', 'Doğru ürün bilgisi ve numune'],
          ['Ticaret', 'Alıcı ve üretici araştırması, teklif ve sevkiyat koordinasyonu', 'Son onay ve sözleşme'] ] },
        { h: 'Nasıl çalışırız?', type: 'list', items: [
          ['Önce kontrol', 'Ürününüzün belge ve etiket şartlarını harcama yapmadan önce inceleriz.'],
          ['Yazılı teklif', 'Kapsamı, süreyi ve ücreti yazılı veririz. [[packages|Pazar analizi paketlerinin]] fiyatı sitede yazar; diğer işlerde fiyat ürüne göre değişir.'],
          ['Düzenli rapor', 'Ne yapıldığını ve sırada ne olduğunu size düzenli olarak bildiririz.'],
          ['Açık sınırlar', 'Belge ve tescil kararını resmi kurumlar verir; sonucu garanti etmeyiz. Hukuki ve mali görüşü yerel uzmanlar hazırlar.'] ] },
        { h: 'Çalıştığımız sektörler', type: 'text', p: ['Gıda, kozmetik, hızlı tüketim ürünleri, yapı malzemeleri, el aletleri, endüstriyel ürünler ve tüketici markalarıyla çalışıyoruz. Listede olmayan bir ürün için de belge ve pazar kontrolü yapabiliriz.', 'Sizinle Türkçe veya İngilizce konuşur, Rusya’daki kurum ve alıcılarla Rusça yazışırız.'] },
      ],
    },
    team: {
      slug: 'ekibimiz', nav: 'Ekibimiz', short: 'Ekibimiz', blurb: 'Şirketi yöneten iki ortak ve hangi konuda kime yazacağınız.',
      title: 'Ekibimiz: Y. Bora Coşkun ve İsmet Coşkun | Coskun Partners',
      desc: 'Coskun Partners’ı yöneten iki ortakla tanışın: müşteri tarafında Y. Bora Coşkun, Rusya operasyonunda İsmet Coşkun. Hangi konuda kime yazacağınızı görün.',
      h1: 'Ekibimiz: işinizi takip edecek iki isim',
      lead: 'Y. Bora Coşkun müşterilerle görüşür ve projeyi planlar. İsmet Coşkun Rusya’daki işi sahada yürütür. Soyadları aynı, ama akraba değiller; marka adımız da buradan geliyor.',
      sections: [
        { h: 'Kime yazmalısınız?', type: 'table', p: 'WhatsApp’ta Türkçe ve İngilizce mesajları Bora, Rusça mesajları İsmet yanıtlar. Konu diğerinin alanındaysa mesajınızı içeride aktarırız.', head: ['Konu', 'İlk muhatabınız', 'Ne sorabilirsiniz?'], rows: [
          ['Fuar ve ticaret heyeti', 'Y. Bora Coşkun', 'Hangi fuar uygun, program nasıl kurulur, teklif nasıl hazırlanır'],
          ['Pazara giriş planı', 'Y. Bora Coşkun', 'Fuarla mı, deneme satışıyla mı, şirketle mi başlamalısınız'],
          ['Şirket kuruluşu ve yerel işler', 'İsmet Coşkun', 'Adres, evrak, banka ve kurum süreçleri nasıl ilerler'],
          ['Depo, sevkiyat ve saha', 'İsmet Coşkun', 'Ürün nerede bekler, kim teslim alır, sahada kim bulunur'] ] },
        { h: 'İki ortak birlikte nasıl çalışır?', type: 'steps', items: [
          ['Bora sizi dinler', 'Ürününüzü, hedefinizi ve bugünkü durumunuzu konuşur, kapsamı netleştirir.'],
          ['İsmet sahayı kontrol eder', 'İşin Rusya’da nasıl yürüyeceğine ve nerede zorlanacağına bakar.'],
          ['Teklif birlikte hazırlanır', 'Kapsam, süre ve ücret tek bir yazılı teklifte toplanır.'],
          ['İş başlar', 'İsmet operasyonu yürütür, Bora sizi bilgilendirir.'] ] },
        { h: 'Sitedeki bilgileri nasıl hazırlıyoruz?', type: 'text', p: ['Rehberlerde resmi kurumların ve fuar organizatörlerinin yayınlarına dayanırız; kaynakları ve güncelleme tarihini sayfada gösteririz. Kesinleşmemiş tarihlere “teyit edilecek” notu koyarız.', 'Yanlış veya eskimiş bir bilgi görürseniz [[contact|bize yazın]]. Kontrol eder, gerekiyorsa düzeltiriz.'] },
      ],
      faq: [
        ['Y. Bora Coşkun ile İsmet Coşkun akraba mı?', 'Hayır. Soyadları aynı, ama akraba değiller. Coskun Partners adı bu soyadı benzerliğinden geliyor.'],
        ['Ekiple hangi dilde konuşabilirim?', 'Türkçe ve İngilizce yazabilirsiniz. Rusya’daki kurum, tedarikçi ve alıcılarla Rusça biz görüşürüz.'],
        ['Ekip gerçekten Moskova’da mı?', 'Evet. Ofisimiz Moskova’da, Park Pobedy iş merkezinde. Görüşmeden önce [[contact|iletişim sayfasından]] randevu almanızı öneririz.'] ],
      related: ['fairs', 'company', 'consulting'],
    },
    bora: {
      slug: 'ekibimiz/bora-coskun', nav: 'Y. Bora Coşkun', short: 'Y. Bora Coşkun', role: 'Ortak, müşteri ilişkileri ve iş geliştirme',
      blurb: 'Six Sigma Black Belt sertifikalı. Fuar, heyet ve pazara giriş projelerinde ilk muhatabınız; programı ve teklifi hazırlar.',
      title: 'Y. Bora Coşkun, Ortak | Coskun Partners Moskova',
      desc: 'Y. Bora Coşkun, Six Sigma Black Belt sertifikalı Coskun Partners ortağıdır. Rusya’da fuar, ticaret heyeti ve pazara giriş projelerini planlar.',
      h1: 'Y. Bora Coşkun', lead: 'Coskun Partners ortağı. Türkiye’den gelen firmaların fuar, heyet ve pazara giriş projelerini planlar. Six Sigma Black Belt sertifikalı; uzmanlığı tedarik zinciri ve operasyonel verimlilik.',
      sections: [
        { h: 'Bora sizin için ne yapar?', type: 'list', items: [
          ['İhtiyacı netleştirir', 'Ürününüzü ve hedefinizi dinler, [[fairs|fuar]], deneme satışı veya [[company|şirket kuruluşu]] arasından uygun başlangıcı konuşur.'],
          ['Programı kurar', 'Fuar ve [[heyet|heyet]] günlerini, görüşmeleri, otel ve transferi tek planda toplar.'],
          ['Teklifi hazırlar', 'Kapsamı ve sorumlulukları yazılı hale getirir.'],
          ['Sizi bilgilendirir', 'İş sürerken gelişmeleri ve karar bekleyen konuları aktarır.'] ] },
        { h: 'Deneyimi hangi konularda?', type: 'text', p: ['Bora’nın uzmanlığı uluslararası tedarik zinciri, kontrat lojistiği ve operasyonel verimlilik. Six Sigma Black Belt sertifikası var. Six Sigma, bir işteki hata ve gecikmeleri ölçerek azaltma yöntemidir; Black Belt ise bu yöntemle iyileştirme projelerini yöneten uzman seviyesidir.', '2018’den itibaren Türkiye, İngiltere ve Rusya’yı kapsayan depo, lojistik ve otomasyon projelerinde yöneticilik yaptı. 2024’te AVAR Kompozit’in Rusya’daki kuruluşunu yürüttü: pazar araştırması, izinler, tedarik, dağıtım ve fuar katılımı. Gulfood (Dubai, 2012–2014), transfairlog (Hamburg, 2012), EuroCucina (Milano) ve TransRussia (Moskova, 2021) fuarlarında da yer aldı. [[refs|Tüm işler]].', 'İsmet Coşkun ile birlikte Rusya’da gıda ticareti de yapıyor. Glutensiz ve vegan ürünlerin belgesini, depolanmasını ve online satışını kendi işinden biliyor; müşteriye önerdiği yolu bu deneyimle anlatıyor.', 'Fuar sonrasına özellikle önem verir. Ona göre en değerli hizmet, fuar bittikten sonra toplanan kişilerin aranmasıdır. Bu nedenle [[fairs|fuar hizmetimizde]] alıcı takibi ayrı bir aşamadır.'] },
        { h: 'Ona hangi durumda yazmalısınız?', type: 'table', head: ['Durumunuz', 'İlk adım'], rows: [
          ['Moskova’da bir fuara katılmak istiyorsunuz', 'Fuar adını ve ürün grubunuzu yazın'],
          ['Birlik veya oda olarak heyet planlıyorsunuz', 'Tarihi, sektörü ve firma sayısını yazın'],
          ['Rusya’ya nereden başlayacağınızı bilmiyorsunuz', 'Ürününüzü ve bugüne kadar yaptıklarınızı yazın'] ] },
      ],
      faq: [['Y. Bora Coşkun kimdir?', 'Y. Bora Coşkun, Moskova merkezli Coskun Partners’ın iki ortağından biridir ve Six Sigma Black Belt sertifikasına sahiptir. Müşteri ilişkilerini, fuar ve heyet planlamasını ve Rusya pazarına giriş projelerinin tekliflerini yürütür.'], ['Y. Bora Coşkun’a nasıl ulaşırım?', 'E-posta adresi bora@coskunpartners.com.tr. Hızlı yanıt için [[contact|iletişim sayfasındaki]] WhatsApp hattını da kullanabilirsiniz.']],
    },
    ismet: {
      slug: 'ekibimiz/ismet-coskun', nav: 'İsmet Coşkun', short: 'İsmet Coşkun', role: 'Ortak, Rusya operasyonları',
      blurb: '30 yılı aşkın süredir Rusya’da yaşıyor. Şirket, depo, sevkiyat ve saha işlerini yürütür.',
      title: 'İsmet Coşkun, Rusya Operasyonları | Coskun Partners',
      desc: 'İsmet Coşkun, 30 yılı aşkın süredir Rusya’da yaşayan Coskun Partners ortağıdır. İnşaat ve ithalat deneyimiyle Moskova’daki operasyonu yürütür.',
      h1: 'İsmet Coşkun', lead: 'Coskun Partners ortağı. 30 yılı aşkın süredir Rusya’da yaşıyor, inşaat ve ithalat alanlarında iş kurdu. Bugün Moskova’daki operasyonu yürütüyor.',
      sections: [
        { h: 'Rusya’da 30 yılı aşkın süre', type: 'steps', items: [
          ['Rusya’ya geliş', '1994’te ülkeye bir inşaat firmasıyla geldi ve burada yaşamaya başladı.'],
          ['İnşaat ve dış cephe', 'Kendi işini kurdu; inşaat ve dış cephe kaplama işleri yaptı.'],
          ['İthalat ve toptan satış', 'Türkiye’den yapı malzemesi ve el aleti getirdi, Rusya’daki Türk inşaat şirketlerine toptan sattı.'],
          ['Kendi girişimleri', 'Kendi başına farklı girişimler yürüttü; bir kısmı bugün de sürüyor.'],
          ['Coskun Partners', 'Bu deneyimi artık Rusya’ya giren firmaların operasyonu için kullanıyor.'] ] },
        { h: 'İsmet sizin için ne yapar?', type: 'list', items: [
          ['Yerel işleri yürütür', '[[company|Şirket kuruluşu]], adres, banka ve kurum süreçlerinde Moskova’daki adımları takip eder.'],
          ['Depo ve sevkiyatı yönetir', 'Ürünün teslim alınmasını, [[warehouse|depolanmasını]] ve çıkışını düzenler.'],
          ['Sahada bulunur', '[[stand|Stant kurulumunda]] ve fuar günlerinde yerel ekiplerle Rusça konuşur.'],
          ['Riski önceden söyler', 'Kâğıt üzerinde kolay görünen bir işin Rusya’da nerede takılabileceğini baştan anlatır.'] ] },
        { h: 'Bu deneyim size ne kazandırır?', type: 'text', p: ['İsmet, Türkiye’den Rusya’ya ürün getirip satan tarafta bulundu. Bu işi yalnızca danışman olarak değil, kendi malını satan biri olarak tanıyor. Hızlı tüketim ürünleri ve hazır giyimde Türk markalarının Rusya’daki dağıtımını da yönetti.', 'Rusçayı ana dili gibi konuşuyor ve iki ülkenin iş yapma biçimini de biliyor. Türk üreticinin beklentisi ile Rus alıcının alışkanlığı arasında doğru çeviri çoğu zaman kelimelerden fazlasını gerektirir.'] },
      ],
      faq: [['İsmet Coşkun kimdir?', 'İsmet Coşkun, Moskova merkezli Coskun Partners’ın iki ortağından biridir. 30 yılı aşkın süredir Rusya’da yaşar; inşaat, yapı malzemesi ithalatı ve toptan satış deneyimiyle şirketin Rusya operasyonunu yürütür.'], ['İsmet Coşkun’a nasıl ulaşırım?', 'E-posta adresi ismet@coskunpartners.com.tr. Türkçe veya Rusça yazabilirsiniz.']],
    },
  }),

  en: build({
    about: {
      slug: 'about', nav: 'About', title: 'About Us: The Team in Moscow | Coskun Partners',
      desc: 'Coskun Partners is a Moscow-based team led by Y. Bora Coşkun and İsmet Coşkun. We handle trade fairs, company formation, certification and trade in Russia.',
      h1: 'A team that lives in Moscow and speaks your language',
      lead: 'Coskun Partners handles trade fairs, company formation and trade in Russia for Turkish and international companies, from Moscow. Two partners run the firm: Y. Bora Coşkun and İsmet Coşkun.',
      sections: [
        { h: 'Where does our experience come from?', type: 'list', items: [
          ['32 years of experience in Russia', 'Our team includes people who have lived in Russia for 32 years and know its business culture and institutions from the inside. [[ismet|İsmet Coşkun]] built businesses there in fields from construction to import.'],
          ['Companies running for 15 years', 'We deal with import, customs, certification, retail and distributor networks every day in our own companies.'],
          ['Our own trade', 'We sell gluten-free and vegan food in Russia and run [[warehouse|our own warehouse and online channels]].'],
          ['Operational discipline', '[[bora|Y. Bora Coşkun]] is a certified Six Sigma Black Belt with expertise in supply chain, contract logistics and operational efficiency.'] ] },
        { h: 'What do we handle?', type: 'table', head: ['Area', 'What we do', 'What stays with you'], rows: [
          ['Fairs and delegations', 'Stand, interpreters, hotels, transfers, buyer meetings and follow-up', 'Product, price and sales decisions'],
          ['Company formation', 'Coordinating registration, address, accounting and legal work', 'Shareholding and capital decisions'],
          ['Product documents', 'Following EAC, SGR and Chestny Znak applications', 'Accurate product data and samples'],
          ['Trade', 'Buyer and producer research, quotations and shipment coordination', 'Final approval and the contract'] ] },
        { h: 'How do we work?', type: 'list', items: [
          ['Check first', 'We review certification and labelling requirements before you spend money.'],
          ['Written quotation', 'Scope, timing and fees come in writing. Prices for our [[packages|market research packages]] are on the site; other work is priced by product.'],
          ['Regular reports', 'We tell you regularly what has been done and what comes next.'],
          ['Clear limits', 'Authorities decide on certificates and registrations, so we do not guarantee outcomes. Local specialists prepare legal and tax opinions.'] ] },
        { h: 'Sectors we work with', type: 'text', p: ['We work with food, cosmetics, fast-moving consumer goods, building materials, hand tools, industrial products and consumer brands. If your product is not listed, we can still run a certification and market check.', 'We speak with you in English or Turkish and correspond with Russian authorities and buyers in Russian.'] },
      ],
    },
    team: {
      slug: 'team', nav: 'Our team', short: 'Our team', blurb: 'The two partners who run the firm, and whom to write to about what.',
      title: 'Our Team: Y. Bora Coşkun and İsmet Coşkun | Coskun Partners',
      desc: 'Meet the two partners behind Coskun Partners: Y. Bora Coşkun on the client side and İsmet Coşkun on Russian operations. See whom to contact about what.',
      h1: 'Our team: the two people who follow your project',
      lead: 'Y. Bora Coşkun talks with clients and plans the project. İsmet Coşkun runs the work on the ground in Russia. They share a surname but are not related, and that is where our name comes from.',
      sections: [
        { h: 'Whom should you write to?', type: 'table', p: 'On WhatsApp, Bora answers in English and Turkish and İsmet answers in Russian. If the topic belongs to the other partner, we pass your message on.', head: ['Topic', 'First contact', 'What you can ask'], rows: [
          ['Trade fairs and delegations', 'Y. Bora Coşkun', 'Which fair fits, how a programme is built, how a quotation is prepared'],
          ['Market entry plan', 'Y. Bora Coşkun', 'Whether to start with a fair, a trial sale or a company'],
          ['Company formation and local matters', 'İsmet Coşkun', 'How address, paperwork, banking and official procedures move forward'],
          ['Warehouse, shipping and site work', 'İsmet Coşkun', 'Where goods are kept, who receives them, who is on site'] ] },
        { h: 'How do the two partners work together?', type: 'steps', items: [
          ['Bora listens to you', 'He discusses your product, goal and current position, and settles the scope.'],
          ['İsmet checks the ground', 'He looks at how the work will run in Russia and where it may get stuck.'],
          ['They prepare one quotation', 'Scope, timing and fees go into a single written document.'],
          ['Work begins', 'İsmet runs operations and Bora keeps you informed.'] ] },
        { h: 'How do we prepare the information on this site?', type: 'text', p: ['Our guides rely on publications by official bodies and fair organisers. Each page shows its sources and the date it was updated. Dates that are not final are marked “to be confirmed”.', 'If you see something wrong or out of date, [[contact|write to us]]. We will check it and correct it where needed.'] },
      ],
      faq: [
        ['Are Y. Bora Coşkun and İsmet Coşkun related?', 'No. They share a surname but are not related. The name Coskun Partners comes from that coincidence.'],
        ['Which languages can I use with the team?', 'You can write in English or Turkish. We speak Russian with authorities, suppliers and buyers in Russia.'],
        ['Is the team really in Moscow?', 'Yes. Our office is at the Park Pobedy business centre in Moscow. Please arrange a visit in advance through the [[contact|contact page]].'] ],
      related: ['fairs', 'company', 'consulting'],
    },
    bora: {
      slug: 'team/bora-coskun', nav: 'Y. Bora Coşkun', short: 'Y. Bora Coşkun', role: 'Partner, Client Relations and Business Development',
      blurb: 'Certified Six Sigma Black Belt. Your first contact for fairs, delegations and market entry; he prepares the programme and quotation.',
      title: 'Y. Bora Coşkun, Partner | Coskun Partners Moscow',
      desc: 'Y. Bora Coşkun is a partner at Coskun Partners and a certified Six Sigma Black Belt. He plans trade fairs, trade delegations and market entry in Russia.',
      h1: 'Y. Bora Coşkun', lead: 'Partner at Coskun Partners. He plans trade fair, delegation and market entry projects for companies coming to Russia. A certified Six Sigma Black Belt, he specialises in supply chain and operational efficiency.',
      sections: [
        { h: 'What does Bora do for you?', type: 'list', items: [
          ['Settles the need', 'He listens to your product and goal and discusses the right start: a [[fairs|trade fair]], a trial sale or [[company|a company of your own]].'],
          ['Builds the programme', 'He brings fair and [[heyet|delegation]] days, meetings, hotels and transfers into one plan.'],
          ['Prepares the quotation', 'He puts scope and responsibilities in writing.'],
          ['Keeps you informed', 'He passes on progress and the points that need your decision.'] ] },
        { h: 'What is his experience based on?', type: 'text', p: ['Bora specialises in international supply chain, contract logistics and operational efficiency, and is a certified Six Sigma Black Belt. Six Sigma is a method for reducing errors and delays by measuring them; a Black Belt is the specialist who leads improvement projects with it.', 'Since 2018 he has held management roles in warehouse, logistics and automation projects covering Türkiye, the United Kingdom and Russia. In 2024 he led the set-up of AVAR Kompozit in Russia: market research, permits, supply, distribution and trade fair participation. He also took part in Gulfood (Dubai, 2012–2014), transfairlog (Hamburg, 2012), EuroCucina (Milan) and TransRussia (Moscow, 2021). [[refs|All projects]].', 'Together with İsmet Coşkun, he also trades food in Russia. He knows certification, storage and online sales of gluten-free and vegan products from his own business, and explains the options to clients with that experience.', 'He puts particular weight on what happens after a fair. In his view the most valuable service is calling the contacts once the fair is over. That is why buyer follow-up is a separate stage in [[fairs|our fair service]].'] },
        { h: 'When should you write to him?', type: 'table', head: ['Your situation', 'First step'], rows: [
          ['You want to exhibit at a fair in Moscow', 'Send the fair name and your product group'],
          ['You are planning a delegation as an association or chamber', 'Send the dates, sector and number of companies'],
          ['You do not know where to start in Russia', 'Describe your product and what you have tried so far'] ] },
      ],
      faq: [['Who is Y. Bora Coşkun?', 'Y. Bora Coşkun is one of the two partners of Moscow-based Coskun Partners and a certified Six Sigma Black Belt. He handles client relations, fair and delegation planning, and quotations for market entry projects in Russia.'], ['How can I reach Y. Bora Coşkun?', 'His email is bora@coskunpartners.com.tr. For a quick reply you can also use the WhatsApp line on the [[contact|contact page]].']],
    },
    ismet: {
      slug: 'team/ismet-coskun', nav: 'İsmet Coşkun', short: 'İsmet Coşkun', role: 'Partner, Russian Operations',
      blurb: 'Has lived in Russia for over 30 years. Runs company, warehouse, shipping and on-site work.',
      title: 'İsmet Coşkun, Russian Operations | Coskun Partners',
      desc: 'İsmet Coşkun is a partner at Coskun Partners who has lived in Russia for over 30 years. He runs Moscow operations with a construction and import background.',
      h1: 'İsmet Coşkun', lead: 'Partner at Coskun Partners. He has lived in Russia for over 30 years and built businesses in construction and import. Today he runs our operations in Moscow.',
      sections: [
        { h: 'Over 30 years in Russia', type: 'steps', items: [
          ['Arrival in Russia', 'He came with a construction company in 1994 and has lived here ever since.'],
          ['Construction and facades', 'He started his own business and carried out construction and facade cladding work.'],
          ['Import and wholesale', 'He brought building materials and hand tools from Türkiye and sold them wholesale to Turkish contractors in Russia.'],
          ['His own ventures', 'He ran several ventures on his own; some are still going.'],
          ['Coskun Partners', 'He now uses that experience to run operations for companies entering Russia.'] ] },
        { h: 'What does İsmet do for you?', type: 'list', items: [
          ['Handles local work', 'He follows the Moscow side of [[company|company formation]], address, banking and official procedures.'],
          ['Manages warehouse and shipping', 'He arranges how goods are received, [[warehouse|stored]] and sent out.'],
          ['Is present on site', 'He speaks Russian with local crews during [[stand|stand construction]] and fair days.'],
          ['Names the risk early', 'He tells you at the start where something that looks easy on paper can get stuck in Russia.'] ] },
        { h: 'What does this experience give you?', type: 'text', p: ['İsmet has been on the side that brings goods from Türkiye to Russia and sells them. He knows the work as someone who sold his own goods, not only as an adviser. He has also managed the distribution of Turkish consumer goods and clothing brands in Russia.', 'He speaks Russian like a native and knows how business is done in both countries. Bridging what a foreign producer expects and what a Russian buyer is used to often takes more than words.'] },
      ],
      faq: [['Who is İsmet Coşkun?', 'İsmet Coşkun is one of the two partners of Moscow-based Coskun Partners. He has lived in Russia for over 30 years and runs the firm’s Russian operations, with experience in construction, building material imports and wholesale.'], ['How can I reach İsmet Coşkun?', 'His email is ismet@coskunpartners.com.tr. You can write in Turkish or Russian.']],
    },
  }),

  ru: build({
    about: {
      slug: 'o-kompanii', nav: 'О компании', title: 'О компании: команда в Москве | Coskun Partners',
      desc: 'Coskun Partners — московская команда под руководством Боры и Исмета Джошкунов: выставки, регистрация компаний, сертификация и торговля в России.',
      h1: 'Команда в Москве, которая говорит на вашем языке',
      lead: 'Coskun Partners ведёт из Москвы выставочные проекты, регистрацию компаний и торговлю для турецких и международных фирм. Компанией управляют два партнёра: Бора Джошкун и Исмет Джошкун.',
      sections: [
        { h: 'На чём основан наш опыт?', type: 'list', items: [
          ['32 года опыта в России', 'В команде есть люди, которые живут в России 32 года и знают деловую культуру и ведомства изнутри. [[ismet|Исмет Джошкун]] открывал здесь бизнес в разных сферах, от строительства до импорта.'],
          ['Компании, которые работают 15 лет', 'Импорт, таможня, сертификация, розница и дистрибуция — ежедневная практика в наших собственных компаниях.'],
          ['Собственная торговля', 'Мы продаём в России безглютеновые и веганские продукты и сами управляем [[warehouse|складом и онлайн-каналами]].'],
          ['Операционная дисциплина', '[[bora|Бора Джошкун]] имеет сертификат Six Sigma Black Belt. Его специализация — цепочки поставок, контрактная логистика и операционная эффективность.'] ] },
        { h: 'Какие задачи мы ведём?', type: 'table', head: ['Направление', 'Что делаем мы', 'Что остаётся за вами'], rows: [
          ['Выставки и бизнес-миссии', 'Стенд, переводчики, гостиницы, трансферы, встречи с покупателями и работа с контактами', 'Товар, цена и решение о продаже'],
          ['Регистрация компании', 'Координация регистрации, адреса, бухгалтерии и юридических вопросов', 'Состав участников и размер капитала'],
          ['Документы на товар', 'Сопровождение заявок ЕАС, СГР и «Честный знак»', 'Точные данные о товаре и образцы'],
          ['Торговля', 'Поиск покупателей и производителей, предложения и координация отгрузки', 'Окончательное согласование и договор'] ] },
        { h: 'Как мы работаем?', type: 'list', items: [
          ['Сначала проверка', 'Изучаем требования к документам и маркировке до того, как вы потратите деньги.'],
          ['Письменное предложение', 'Объём, сроки и стоимость указываем письменно. Цены на [[packages|пакеты анализа рынка]] есть на сайте, остальные работы рассчитываем под товар.'],
          ['Регулярные отчёты', 'Регулярно сообщаем, что сделано и что дальше.'],
          ['Понятные границы', 'Решения о документах и регистрации принимают ведомства, поэтому результат мы не гарантируем. Юридические и налоговые заключения готовят местные специалисты.'] ] },
        { h: 'Отрасли, с которыми мы работаем', type: 'text', p: ['Продукты питания, косметика, товары повседневного спроса, стройматериалы, ручной инструмент, промышленная продукция и потребительские бренды. Если вашего товара нет в списке, мы также проверим требования и рынок.', 'С вами говорим по-русски, по-турецки или по-английски; с ведомствами и покупателями в России — по-русски.'] },
      ],
    },
    team: {
      slug: 'komanda', nav: 'Команда', short: 'Наша команда', blurb: 'Два партнёра, которые управляют компанией, и кому по какому вопросу писать.',
      title: 'Команда: Бора и Исмет Джошкун | Coskun Partners',
      desc: 'Познакомьтесь с партнёрами Coskun Partners: Бора Джошкун работает с клиентами, Исмет Джошкун ведёт операционную работу в России. Кому писать по вашему вопросу.',
      h1: 'Команда: два человека, которые ведут ваш проект',
      lead: 'Бора Джошкун общается с клиентами и планирует проект. Исмет Джошкун ведёт работу на месте, в России. Они однофамильцы, а не родственники; отсюда и название компании.',
      sections: [
        { h: 'Кому писать?', type: 'table', p: 'В WhatsApp на сообщения на русском отвечает Исмет, на турецком и английском — Бора. Если вопрос относится к другому партнёру, мы передадим ваше сообщение.', head: ['Тема', 'К кому обратиться', 'О чём спросить'], rows: [
          ['Выставки и бизнес-миссии', 'Бора Джошкун', 'Какая выставка подходит, как строится программа, как готовится предложение'],
          ['План выхода на рынок', 'Бора Джошкун', 'С чего начать: с выставки, пробных продаж или своей компании'],
          ['Регистрация компании и местные вопросы', 'Исмет Джошкун', 'Как идут вопросы с адресом, документами, банком и ведомствами'],
          ['Склад, отгрузка и работа на площадке', 'Исмет Джошкун', 'Где хранится товар, кто его принимает, кто находится на месте'] ] },
        { h: 'Как партнёры работают вместе?', type: 'steps', items: [
          ['Бора выслушивает вас', 'Обсуждает товар, цель и текущее положение, уточняет объём работ.'],
          ['Исмет проверяет условия на месте', 'Смотрит, как работа пойдёт в России и где возможны сложности.'],
          ['Готовится одно предложение', 'Объём, сроки и стоимость собраны в одном письменном документе.'],
          ['Работа начинается', 'Исмет ведёт операционную часть, Бора держит вас в курсе.'] ] },
        { h: 'Как мы готовим информацию на сайте?', type: 'text', p: ['В руководствах мы опираемся на публикации ведомств и организаторов выставок; на странице указаны источники и дата обновления. Неокончательные даты отмечены как «уточняется».', 'Если вы заметили ошибку или устаревшие сведения, [[contact|напишите нам]]. Мы проверим и при необходимости исправим.'] },
      ],
      faq: [
        ['Бора Джошкун и Исмет Джошкун — родственники?', 'Нет. Они однофамильцы. Название Coskun Partners появилось из-за этого совпадения.'],
        ['На каком языке можно общаться с командой?', 'На русском, турецком и английском.'],
        ['Команда действительно находится в Москве?', 'Да. Офис находится в Москве, в бизнес-центре «Парк Победы». О визите лучше договориться заранее через [[contact|страницу контактов]].'] ],
      related: ['fairs', 'company', 'consulting'],
    },
    bora: {
      slug: 'komanda/bora-coskun', nav: 'Бора Джошкун', short: 'Бора Джошкун', role: 'Партнёр, работа с клиентами и развитие бизнеса',
      blurb: 'Сертификат Six Sigma Black Belt. Первый контакт по выставкам, бизнес-миссиям и выходу на рынок; готовит программу и предложение.',
      title: 'Бора Джошкун, партнёр | Coskun Partners, Москва',
      desc: 'Бора Джошкун — партнёр Coskun Partners с сертификатом Six Sigma Black Belt. Планирует выставки, бизнес-миссии и выход на российский рынок.',
      h1: 'Бора Джошкун', lead: 'Партнёр Coskun Partners. Планирует выставки, бизнес-миссии и проекты выхода на рынок. Имеет сертификат Six Sigma Black Belt, специализируется на цепочках поставок и операционной эффективности.',
      sections: [
        { h: 'Что Бора делает для вас?', type: 'list', items: [
          ['Уточняет задачу', 'Выслушивает вас и обсуждает подходящее начало: [[fairs|выставка]], пробные продажи или [[company|своя компания]].'],
          ['Составляет программу', 'Сводит дни выставки или [[heyet|миссии]], встречи, гостиницы и трансферы в один план.'],
          ['Готовит предложение', 'Письменно фиксирует объём работ и ответственность сторон.'],
          ['Держит в курсе', 'Сообщает о ходе работы и вопросах, по которым нужно ваше решение.'] ] },
        { h: 'На чём основан его опыт?', type: 'text', p: ['Бора специализируется на международных цепочках поставок, контрактной логистике и операционной эффективности и имеет сертификат Six Sigma Black Belt. Six Sigma — это метод, который сокращает ошибки и задержки с помощью измерений, а Black Belt — уровень специалиста, который руководит такими проектами.', 'С 2018 года занимал руководящие должности в проектах по складам, логистике и автоматизации в Турции, Великобритании и России. В 2024 году руководил запуском AVAR Kompozit в России: анализ рынка, разрешения, поставки, сбыт и участие в выставках. Участвовал также в Gulfood (Дубай, 2012–2014), transfairlog (Гамбург, 2012), EuroCucina (Милан) и TransRussia (Москва, 2021). [[refs|Все проекты]].', 'Вместе с Исметом Джошкуном он также торгует продуктами питания в России. Сертификацию, хранение и онлайн-продажи безглютеновых и веганских товаров он знает по собственному бизнесу и с этим опытом объясняет клиентам варианты.', 'Особое внимание он уделяет работе после выставки. По его мнению, самая ценная услуга — связаться с собранными контактами, когда выставка закончилась. Поэтому работа с покупателями — отдельный этап [[fairs|нашей выставочной услуги]].'] },
        { h: 'Когда стоит ему написать?', type: 'table', head: ['Ваша ситуация', 'Первый шаг'], rows: [
          ['Вы хотите участвовать в выставке в Москве', 'Напишите название выставки и группу товаров'],
          ['Вы готовите миссию от союза или палаты', 'Напишите даты, отрасль и число компаний'],
          ['Вы не знаете, с чего начать в России', 'Опишите товар и то, что уже пробовали'] ] },
      ],
      faq: [['Кто такой Бора Джошкун?', 'Бора Джошкун — один из двух партнёров московской компании Coskun Partners, у него есть сертификат Six Sigma Black Belt. Он работает с клиентами, планирует выставки и бизнес-миссии и готовит предложения по выходу на российский рынок.'], ['Как связаться с Борой Джошкуном?', 'Электронная почта: bora@coskunpartners.com.tr. Телефон указан на [[contact|странице контактов]].']],
    },
    ismet: {
      slug: 'komanda/ismet-coskun', nav: 'Исмет Джошкун', short: 'Исмет Джошкун', role: 'Партнёр, операционная работа в России',
      blurb: 'Живёт в России более 30 лет. Ведёт вопросы компаний, склада, отгрузки и работы на площадке.',
      title: 'Исмет Джошкун, работа в России | Coskun Partners',
      desc: 'Исмет Джошкун — партнёр Coskun Partners, живёт в России более 30 лет. Опыт в строительстве и импорте, ведёт операционную работу в Москве.',
      h1: 'Исмет Джошкун', lead: 'Партнёр Coskun Partners. Живёт в России более 30 лет, открывал бизнес в строительстве и импорте. Сегодня ведёт операционную работу в Москве.',
      sections: [
        { h: 'Более 30 лет в России', type: 'steps', items: [
          ['Приезд в Россию', 'В 1994 году приехал со строительной компанией и с тех пор живёт здесь.'],
          ['Строительство и фасады', 'Открыл своё дело, выполнял строительные и фасадные работы.'],
          ['Импорт и опт', 'Привозил из Турции стройматериалы и ручной инструмент и продавал оптом турецким подрядчикам в России.'],
          ['Собственные проекты', 'Самостоятельно вёл несколько проектов; часть из них работает и сегодня.'],
          ['Coskun Partners', 'Теперь использует этот опыт в работе для компаний, которые выходят на российский рынок.'] ] },
        { h: 'Что Исмет делает для вас?', type: 'list', items: [
          ['Ведёт местные вопросы', 'Следит за московской частью [[company|регистрации компании]]: адрес, банк, ведомства.'],
          ['Управляет складом и отгрузкой', 'Организует приёмку, [[warehouse|хранение]] и отправку товара.'],
          ['Находится на площадке', 'Общается с местными бригадами при [[stand|монтаже стенда]] и в дни выставки.'],
          ['Заранее говорит о рисках', 'С самого начала объясняет, где простая на бумаге задача может застопориться.'] ] },
        { h: 'Что даёт вам этот опыт?', type: 'text', p: ['Исмет сам привозил товар из Турции в Россию и продавал его. Он знает эту работу не только как консультант, но и как продавец собственного товара. Кроме того, он руководил дистрибуцией турецких брендов одежды и товаров повседневного спроса в России.', 'Он говорит по-русски как на родном и знает, как ведут дела в обеих странах. Чтобы согласовать ожидания зарубежного производителя и привычки российского покупателя, часто нужен не только перевод.'] },
      ],
      faq: [['Кто такой Исмет Джошкун?', 'Исмет Джошкун — один из двух партнёров московской компании Coskun Partners. Он живёт в России более 30 лет, имеет опыт в строительстве, импорте стройматериалов и оптовой торговле и ведёт операционную работу компании.'], ['Как связаться с Исметом Джошкуном?', 'Электронная почта: ismet@coskunpartners.com.tr. Быстрее всего Исмет ответит в WhatsApp: номер есть на [[contact|странице контактов]].']],
    },
  }),
};
