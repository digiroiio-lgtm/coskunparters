// Work and residence permits, business interpreter, company visit programme. Checked on 1 January 2027.
// Rules behind the text:
// - Permits: law 115-FZ with 241-FZ (26 July 2026); HQS pay threshold changes on 1 March 2027; MVD quota-free list is a draft for 23 January 2027.
// - Visit: since 1 March 2026 (553-FZ) a hotel plus transport or guide sold together in Russia is a tour product and only a registered tour
//   operator may sell it. Keep the wording: the client books the hotel, or a registered operator signs that part. Never offer one all-in price.
const D = '2027-01-01';
const permit = (p) => ({ date: D, src: ['https://www.consultant.ru/document/cons_doc_LAW_37868/f7ce620521abf966e9e8dd086e9aee5ac2e11901', 'https://www.lidings.com/ru/media/legalupdates/novye-izmeneniya-v-migratsionnom-regulirovanii-v-rf', 'https://tass.ru/obschestvo/28450061', 'https://www.vedomosti.ru/society/news/2026/09/28/1232489-mvd-opredelilo', 'https://pravo.ru/news/244724', 'https://helpservices.ru/dokumenty/razreshenie-na-rabotu'], related: ['company', 'consulting', 'bizinterp', 'invest'], ...p });
const bizinterp = (p) => ({ date: D, src: ['https://notariat.ru/ru-ru/news/notariusy-razyasnili-novye-trebovaniya-zakonodatelstva-pri-svidetelstvovanii-podlinnosti-podpisi-perevodchikov-2509', 'https://perevodpravo.ru/services/na-vystavku-perevodchik', 'https://cdt-mos.ru/ustnyj-perevod-turetskij-yazyk/', 'https://perevod.one/document-translation/turkish', 'https://legalizuem.ru/pages/notarialnoe-udostoverenie-perevodov'], related: ['interp', 'visit', 'b2b', 'company'], ...p });
const visit = (p) => ({ date: D, src: ['https://www.economy.gov.ru/material/news/v_rossii_zakonodatelno_zakrepili_novoe_opredelenie_turistskogo_produkta.html', 'https://www.consultant.ru/document/cons_doc_LAW_522525/8864cc540681651d9d009d7d0739b3052a5c17d3', 'https://electronic-visa.kdmid.ru/pages/ru/faq.html'], related: ['b2b', 'bizinterp', 'heyet', 'dmc'], ...p });
export default {
  tr: {
    permit: permit({ slug: 'rusya-calisma-ve-oturum-izni', nav: 'Çalışma ve oturum izni', short: 'Rusya çalışma ve oturum izni', blurb: 'Yönetici ve çalışan için izin yolu, evrak planı ve 2027 kuralları.',
      title: 'Rusya Çalışma İzni ve Oturum İzni 2027 | Coskun Partners', desc: 'Türk vatandaşı Rusya’da nasıl çalışma ve oturum izni alır? VKS maaş şartı, normal izin, süreler, oturum yolları ve 2027’de değişen kurallar.',
      h1: 'Rusya çalışma izni ve oturum izni', lead: 'Türk vatandaşının Rusya’da çalışması için çalışma izni gerekir ve başvuruyu Rusya’daki işveren başlatır. Kendi şirketinizin ortağı olmanız tek başına çalışma hakkı vermez. Hangi izin yolunun size uyduğunu belirler, evrakı ve süreci yetkili göç uzmanıyla birlikte yürütürüz.',
      sections: [
        { h: 'Hangi çalışma izni size uygun?', type: 'table', p: 'Son kontrol: 1 Ocak 2027. Son karar Rusya İçişleri Bakanlığına (MVD) aittir.', head: ['İzin yolu', 'Kime uygun?', 'Ana şart', 'Süre'], rows: [
          ['Yüksek nitelikli uzman (VKS)', 'Genel müdür, üst yönetici, deneyimli uzman', 'Maaş alt sınırı; kota yok', 'En çok 3 yıl, uzatılabilir'],
          ['Normal çalışma izni', 'Kalifiye çalışan, ekip', 'İşveren izni ve çoğu meslekte kota', 'Genellikle 1 yıla kadar'],
          ['Türkiye’deki şirketten görevlendirme', 'Hizmet veren bağlı şirket veya şubenin yöneticisi', 'Türkiye’deki şirkette en az 1 yıl çalışmış olmak', 'En çok 3 yıl, uzatılabilir'],
          ['Oturum izni olan kişi', 'Rusya’da yerleşik Türk vatandaşı', 'Ayrı çalışma izni gerekmez', 'Oturum belgesine göre'] ] },
        { h: 'VKS maaş şartı 1 Mart 2027’de ne oluyor?', type: 'table', p: 'Çoğu meslek için geçerli tutarlardır. Bilim, eğitim, sağlık ve özel bölge gibi bazı alanlarda sınır daha düşüktür.', head: ['Tarih', 'En az maaş', 'Yıllık karşılığı'], rows: [
          ['28 Şubat 2027’ye kadar', '3 ayda 750.000 ruble', '3 milyon ruble'], ['1 Mart 2027’den itibaren', 'Ayda 717.000 ruble', 'Yaklaşık 8,6 milyon ruble'] ] },
        { h: 'Normal çalışma izni nasıl alınır?', type: 'steps', p: 'Hazırlıkla birlikte en az üç ay ayırın. Aşağıdaki süreler resmî işlem süreleridir; evrak hazırlığı eklenir.', items: [
          ['Görevi belirleyin', 'Unvan, şehir ve maaş yazılır. Mesleğin kotaya tabi olup olmadığına bakılır.'],
          ['İlanı verin', 'İşveren önce boş görevi Rusya’daki iş bulma sistemine bildirir.'],
          ['İşveren iznini alın', 'Şirket, yabancı çalıştırma iznine başvurur.'],
          ['Davetiye ve çalışma vizesini alın', 'Çalışan vizeyi Türkiye’deki konsolosluktan alır. E-vizeyle çalışılamaz.'],
          ['Rusya’da işlemleri tamamlayın', 'Sağlık kontrolü, parmak izi ve Rusça, tarih, hukuk bilgisi sınavı.'],
          ['Çalışma iznini alın', 'Tam evrakla 15 iş günü. Devlet harcı 26 Temmuz 2026’dan beri 5.000 rubledir.'],
          ['Sözleşmeyi bildirin', 'İşveren iş sözleşmesini 3 iş günü içinde MVD’ye bildirir.'] ] },
        { h: 'Rusya oturum izni hangi yollarla alınır?', type: 'table', head: ['Yol', 'Kısaca şart', 'Dikkat'], rows: [
          ['VKS çalışanı ve ailesi', 'VKS izniyle çalışmak', 'Oturum sözleşme süresiyle sınırlıdır. İki yıl VKS olarak çalışan, şartları sağlarsa süresiz oturuma başvurabilir'],
          ['Yatırımcı: kendi şirketi', 'Tek ortağı olduğunuz şirketin en az 2 yıl faaliyeti ve yılda 4 milyon ruble vergi ve prim', 'Yeni kurulan şirketle hemen alınamaz'],
          ['Yatırımcı: mevcut şirkete yatırım', '30 milyon ruble; şirket en az 3 yıllık olmalı ve vergi şartını sağlamalı', 'Ödeme belgeleri eksiksiz olmalı'],
          ['Yatırımcı: taşınmaz', 'Moskova’da kadastro değeri en az 50 milyon ruble, diğer bölgelerin çoğunda 25 milyon', 'Yalnızca inşaat hâlinde veya yeni teslim edilmiş bina'],
          ['Aile bağı', 'Rus vatandaşı eş, çocuk veya anne baba', 'Kişinin durumuna göre değişir'],
          ['Geçici oturum (RVP), kotayla', 'Bölgeye ayrılan yer', '2027’de ülke genelinde yalnızca 3.010 yer var'] ] },
        { h: 'Genel müdür olacaksanız', type: 'text', p: ['Şirketi kurmak için çalışma izni gerekmez, ama şirketi Rusya’da fiilen yönetmek için gerekir. Küçük şirketlerde izin süresi kuruluşu yavaşlatabilir. Bu yüzden [[company|şirket kuruluşu]] ile izni aynı takvimde planlarız.', 'Genel müdür kadrosu için kota muafiyeti de değişiyor. Yeni liste taslağı, küçük işletmelerin genel müdürünü muafiyetin dışında bırakıyor. Yürürlük tarihi olarak 23 Ocak 2027 öngörülüyor; başvurudan önce son metne bakılmalı.'] },
        { h: '2027’de başka neler değişti?', type: 'list', items: [
          ['Gelir kontrolü (1 Ocak)', 'Kayıtlı geliri bölgenin asgari geçim tutarının altında kalan yabancının çalışma veya oturum izni iptal edilebilir.'],
          ['Yıllık bildirim (1 Ocak)', 'Oturum sahibi, yıllık bildirimde gelirini ve kaynağını da belgelemek zorunda.'],
          ['Sabıka kaydı (1 Şubat)', 'Oturum ve benzeri başvurularda çoğu yabancıdan kendi ülkesinden sabıka belgesi istenecek.'],
          ['VKS’den normal izne geçiş', '1 Mart’tan önce VKS olan kişi, ülkeden çıkmadan normal çalışma iznine geçebilir.'] ] },
        { h: 'Süreci nasıl yürütüyoruz?', type: 'steps', items: [
          ['Durumunuzu yazın', 'Görev, maaş, şehir, şirketin durumu ve aile bilgisi yeterli.'],
          ['İzin yolunu seçin', 'Seçenekleri süre, maliyet ve riskle yan yana yazarız.'],
          ['Evrakı hazırlayın', 'Diploma, sözleşme ve pasaport için apostil ve [[bizinterp|noter onaylı Rusça tercüme]] planlanır.'],
          ['Başvurun ve takip edin', 'Hukuki değerlendirmeyi ve başvuruyu Rusya’daki yetkili uzman yapar; biz Türkçe takip eder, süreleri hatırlatırız.'] ] },
      ],
      faq: [['Türk vatandaşı Rusya’da çalışma iznini nasıl alır?', 'Rusya’daki işveren başvurur. Üst yönetici ve uzman için VKS izni, diğer çalışanlar için normal çalışma izni kullanılır. Çalışan, çalışma vizesiyle Rusya’ya girer.'], ['Rusya çalışma izni kaç günde çıkar?', 'Tam evrakla VKS başvurusu 14 iş gününde, normal çalışma izni 15 iş gününde sonuçlanır. Normal izinde ilan, işveren izni ve davetiyeyle birlikte en az üç ay planlayın.'], ['Rusya’da şirket açarsam oturum izni alır mıyım?', 'Hemen almazsınız. Şirket ortaklığı oturum izni vermez. Şirket en az iki yıl çalışır, yılda en az 4 milyon ruble vergi ve prim öderse ve tek ortağı sizseniz yatırımcı yolu açılabilir.'], ['E-vizeyle Rusya’da çalışabilir miyim?', 'Hayır. E-vize iş görüşmesi, fuar ve ziyaret içindir. Ücretli çalışma için çalışma izni gerekir. Ayrıntılar [[gVisa|iş ve fuar vizesi rehberinde]].'], ['İzin çıkacağını garanti ediyor musunuz?', 'Hayır. Kararı Rus makamları verir. Biz doğru yolu seçmenize, eksiksiz evrak hazırlamanıza ve süreleri kaçırmamanıza yardım ederiz.'], ['Çalışma izni için uydurma görev veya maaş gösterilebilir mi?', 'Böyle bir başvuruyu yapmayız. Görev ve maaş gerçek olmalı; ödeme vergi kayıtlarından kontrol edilir ve uyumsuzluk iznin iptaline yol açabilir.']] }),
    bizinterp: bizinterp({ slug: 'moskova-turkce-rusca-tercuman', nav: 'İş görüşmesi tercümanı', short: 'Moskova iş görüşmesi tercümanı', blurb: 'Toplantı, fabrika, banka ve noter için Türkçe–Rusça tercüman.',
      title: 'Moskova Tercüman: Türkçe–Rusça İş Görüşmesi | Coskun', desc: 'Moskova’da toplantı, fabrika ziyareti, banka ve noter için Türkçe–Rusça tercüman. Yeminli tercüme yerine ne geçer, fiyat aralığı ve hazırlık.',
      h1: 'Moskova’da iş görüşmesi için Türkçe–Rusça tercüman', lead: 'Alıcı toplantısı, fabrika ziyareti, banka veya noter işlemi için Moskova’da Türkçe–Rusça tercüman sağlarız. Tercüman konuyu önceden çalışır, görüşmeyi çevirir ve kararları yazılı teslim eder. Fuar standı için ayrı bir fuar tercümanı hizmetimiz var.',
      sections: [
        { h: 'Hangi iş için hangi tercüman?', type: 'table', head: ['İş', 'Tercüman ne yapar?', 'Önceden ne ister?'], rows: [
          ['Alıcı veya distribütör toplantısı', 'Fiyat, miktar, vade ve teslim konuşmasını çevirir; sonunda özet yazar', 'Katalog, teklif, gündem'],
          ['Fabrika veya depo ziyareti', 'Üretim, kalite ve kapasite sorularını çevirir', 'Teknik terimler, soru listesi'],
          ['Banka ve muhasebeci', 'Hesap, evrak ve ödeme konuşmasını çevirir', 'Şirket belgeleri'],
          ['Noter', 'İmzalayacağınız Rusça metni size çevirir', 'Pasaport, belge taslağı'],
          ['Avukat ve sözleşme görüşmesi', 'Maddeleri ve itirazları karşılıklı aktarır', 'Sözleşmenin iki dildeki taslağı'] ] },
        { h: 'Moskova’da yeminli tercüman var mı?', type: 'text', p: ['Rusya’da Türkiye’deki gibi bir yeminli tercüman sistemi yoktur. Resmî işlemde bunun yerine noter onaylı tercüme kullanılır: tercüman belgeyi çevirir, noter tercümanın imzasını onaylar.', '5 Şubat 2025’ten beri noter, tercümanın o dilde eğitimini gösteren belgeyi de kontrol eder. Yalnızca dili iyi bilmek yetmez. Pasaport, vekâletname ve şirket belgeleri için bu şartı karşılayan tercümanla noteri birlikte planlarız.'] },
        { h: 'Moskova’da tercüman fiyatı ne kadar?', type: 'table', p: 'Moskova’daki çeviri firmalarının ilan ettiği tarifelerdir; bizim fiyatımız değildir. Son kontrol: 1 Ocak 2027. Teklifimizi iş, süre ve konuya göre yazılı veririz.', head: ['Hizmet', 'İlan edilen piyasa aralığı', 'Not'], rows: [
          ['Sözlü tercüme, yarım gün (4 saat)', 'Yaklaşık 7.600–15.000 ruble', 'Çoğu firmada en kısa süre'],
          ['Sözlü tercüme, tam gün (8 saat)', 'Yaklaşık 15.200–24.000 ruble', 'Yol ve fazla mesai ayrı olabilir'],
          ['Pasaportun noter onaylı tercümesi', 'Yaklaşık 1.600–3.000 ruble', 'Ana sayfa'],
          ['Tek sayfalık belgenin noter onaylı tercümesi', 'Yaklaşık 2.800–3.000 ruble', 'Çok sayfalı belge ayrıca hesaplanır'] ] },
        { h: 'Görüşmeden önce neler hazırlanır?', type: 'steps', items: [
          ['Amacı yazın', 'Toplantıdan hangi kararla çıkmak istediğinizi tek cümleyle belirtin.'],
          ['Belgeleri gönderin', 'Katalog, teklif veya sözleşme taslağı en az üç gün önce gelsin.'],
          ['Terimleri netleştirin', 'Ürün, ölçü ve ödeme terimlerinin Rusça karşılığını birlikte seçeriz.'],
          ['Sınırları söyleyin', 'Açıklamak istemediğiniz fiyat veya bilgiyi tercüman önceden bilmeli.'],
          ['Özeti alın', 'Kararlar, sorumlular ve tarihler Türkçe yazılır; isterseniz Rus tarafa da gönderilir.'] ] },
        { h: 'Tercümandan fazlasına ne zaman ihtiyaç duyarsınız?', type: 'list', items: [
          ['Fuarda stant açıyorsanız', '[[interp|Fuar tercümanı]] ziyaretçiyi de karşılar ve kontak toplar.'],
          ['Alıcıyı henüz bulmadıysanız', '[[b2b|Alıcı araştırması ve randevu]] hizmetiyle başlayın.'],
          ['Birkaç firma göreceksiniz', '[[visit|Firma ziyareti programı]] randevu, ulaşım ve tercümanı birlikte planlar.'],
          ['Şirket kuracaksınız', '[[company|Şirket kuruluşunda]] noter ve banka adımlarına tercüman dahil edilir.'],
          ['Gizli bilgi paylaşacaksınız', 'Gizlilik sözleşmesini görüşmeden önce imzalayın.'] ] },
      ],
      faq: [['Moskova’da yeminli tercüman bulabilir miyim?', 'Rusya’da yeminli tercüman unvanı yoktur. Resmî işlemler için noter onaylı tercüme gerekir. Noter, tercümanın imzasını onaylar ve dil eğitimi belgesini kontrol eder.'], ['Türkiye’de yapılan tercüme Rusya’da geçer mi?', 'Her kurum kabul etmeyebilir. Belgenin apostilini Türkiye’de, tercümesini Rusya’da yaptırmak genellikle daha güvenlidir. Önce belgeyi isteyen kuruma sorun.'], ['Tercümanı kaç saatliğine tutabilirim?', 'Moskova’da yaygın alt sınır 4 saattir. Tek toplantı için yarım gün, fabrika ziyareti için genellikle tam gün gerekir.'], ['Çevrim içi toplantıya tercüman veriyor musunuz?', 'Evet. Rus alıcıyla görüntülü görüşmeye tercüman katılabilir. Saat farkı yoktur; Türkiye ve Moskova aynı saattedir.'], ['Turistik gezi için tercüman rehberlik yapabilir mi?', 'Hayır. Rusya’da turist rehberliği kayıtlı ve belgeli rehberin işidir. Tercümanımız iş görüşmesi için çalışır; şehir turu için kayıtlı yerel rehber ayarlanır.']] }),
    visit: visit({ slug: 'moskova-firma-ziyareti-programi', nav: 'Firma ziyareti programı', short: 'Moskova firma ziyareti programı', blurb: 'Küçük ekipler için 3 gece 4 günlük iş programı.',
      title: 'Moskova Firma Ziyareti Programı: 3 Gece 4 Gün | Coskun', desc: 'Firmanızın 2–10 kişilik ekibi için Moskova iş programı: alıcı ve mağaza ziyareti, tercüman, ulaşım ve örnek 4 günlük plan. Otel ve rehber kuralı.',
      h1: 'Moskova firma ziyareti programı: 3 gece 4 gün', lead: 'Firmanızın küçük bir ekibi Moskova’da alıcı, mağaza, depo ve danışman görüşmelerini dört günde tamamlayabilir. Randevuları, tercümanı ve günlük programı biz hazırlarız. Bu bir tatil paketi değil, sonucunda karar verebileceğiniz bir iş programıdır.',
      sections: [
        { h: 'Program kimler için uygun?', type: 'list', items: [
          ['Rusya’ya ilk kez bakan firma', 'Rafı, fiyatı ve rakibi yerinde görür, sonra karar verirsiniz.'],
          ['Alıcısı olan firma', 'Mevcut müşteriyi ziyaret eder, aynı gezide yenileriyle tanışırsınız.'],
          ['Şirket kurmayı düşünen firma', 'Avukat, muhasebeci, banka ve depo ile aynı hafta görüşürsünüz.'],
          ['Fuar öncesi ekip', 'Stant kiralamadan önce pazarı ve fuar alanını görürsünüz.'] ] },
        { h: 'Örnek 4 günlük Moskova iş programı', type: 'table', p: 'Beş kişilik bir ekip için örnektir. Günler uçuş saatine ve alıcının takvimine göre değişir.', head: ['Gün', 'Gündüz', 'Akşam'], rows: [
          ['1. gün', 'Varış, otele yerleşme, ekip toplantısı', 'Program ve görüşme hedeflerinin gözden geçirilmesi'],
          ['2. gün', 'Zincir mağaza ve pazar turu, rakip fiyatları, ilk alıcı görüşmesi', 'Alıcıyla iş yemeği'],
          ['3. gün', 'İki firma ziyareti; depo veya danışman görüşmesi', 'Serbest zaman'],
          ['4. gün', 'Sonuç toplantısı: kim, ne istedi, sıradaki adım ne', 'Dönüş'] ] },
        { h: 'Programda kim neyi yapar?', type: 'table', p: 'Rusya’da otel ile ulaşımı veya rehberi birlikte satmak 1 Mart 2026’dan beri tur operatörü kaydı gerektirir. Bu yüzden iş programını ve konaklamayı ayrı tutarız.', head: ['Konu', 'Kim yapar?', 'Nasıl ilerler?'], rows: [
          ['Randevu, firma seçimi, tercüman, özet', 'Coskun Partners', 'Yazılı iş programı ve teklif'],
          ['Otel', 'Siz doğrudan otelden ayırtırsınız', 'Görüşme adreslerine göre uygun bölgeyi öneririz'],
          ['Otel, araç ve rehber tek pakette olsun istenirse', 'Rusya’da kayıtlı tur operatörü', 'Bu bölümün sözleşmesi operatörle yapılır'],
          ['Şehir turu', 'Kayıtlı ve belgeli yerel rehber', 'İş programından ayrı, isteğe bağlı'],
          ['Uçak ve vize', 'Siz veya seyahat acenteniz', 'Hangi vizenin uyduğunu vize rehberimizde açıkladık'] ] },
        { h: 'Program nasıl hazırlanır?', type: 'steps', items: [
          ['Hedefi yazın', 'Alıcı bulmak, fiyat görmek veya şirket kurmak: tek bir öncelik seçin.'],
          ['Firmaları seçin', 'Uygun firmaların listesini onayınıza sunarız.'],
          ['Randevuları alırız', 'Rusça tanıtımınızı gönderir, kimin geleceğini ve saatini netleştiririz.'],
          ['Günlük planı alın', 'Adres, kişi, saat ve yol süresi yola çıkmadan size ulaşır.'],
          ['Sonuçları takip ederiz', 'Dönüşten sonra alıcıları Rusça arar, yanıtı size Türkçe bildiririz.'] ] },
        { h: 'Fiyatı ne belirler?', type: 'list', p: 'Hazır bir kişi başı fiyat vermiyoruz, çünkü maliyeti görüşme sayısı belirler. Yazılı teklif için şu bilgiler yeterli:', items: [
          ['Görüşme sayısı', 'Alıcı bulup randevu almak, programın en çok zaman alan kısmıdır.'],
          ['Gün ve tercüman', 'Ekip ikiye ayrılacaksa iki tercüman gerekir.'],
          ['Kişi sayısı', 'Toplantı için 2–5 kişi idealdir; kalabalık ekip alıcıyı yorabilir.'],
          ['Ziyaret yerleri', 'Moskova dışındaki fabrika yarım veya tam gün alır.'] ] },
        { h: 'Ne zaman gelmelisiniz?', type: 'text', p: ['Randevular için en az altı hafta ayırın. Ocak başında ve mayısın ilk yarısında uzun resmî tatiller olduğundan bu dönemlerde firma bulmak zordur.', 'Sektörünüzün fuarı varsa ziyareti fuar haftasına denk getirmek verimlidir, ama otel fiyatı yükselir. Tarihler [[calendar|2027 fuar takviminde]]. Birlik veya oda adına daha büyük bir grup getiriyorsanız [[heyet|ticaret heyeti]] hizmetine bakın.'] },
      ],
      faq: [['Moskova iş gezisi için 4 gün yeterli mi?', 'Dört ila altı görüşme ve bir mağaza turu için yeterlidir. Moskova dışında fabrika ziyareti veya şirket kuruluşu varsa bir iki gün ekleyin.'], ['Otel ve uçak dahil mi?', 'Hayır. Uçağı ve oteli siz ayırtırsınız; biz görüşme adreslerine uygun bölgeyi öneririz. Otel, araç ve rehberi tek pakette isterseniz bu bölümü Rusya’da kayıtlı tur operatörü üstlenir.'], ['Alıcı bulmayı garanti ediyor musunuz?', 'Hayır. Randevu alınan firmaları önceden yazılı gösteririz. Satın alma kararı alıcıya aittir. Ürününüze ilgi yoksa bunu siz gelmeden söyleriz.'], ['Ekip için hangi vize gerekir?', 'Bordo pasaportlu Türk vatandaşı iş görüşmesi için e-vizeyle gelebilir. Tek giriş ve en çok 30 gün geçerlidir. Ayrıntılar [[gVisa|vize rehberinde]].'], ['Şehir turu eklenebilir mi?', 'Evet, ayrı ve isteğe bağlı olarak. Turu Rusya’da kayıtlı yerel rehber yapar. Bizim ekibimiz turist rehberliği yapmaz.']] }),
  },
  en: {
    permit: permit({ slug: 'russia-work-and-residence-permit', nav: 'Work and residence permits', short: 'Russia work and residence permits', blurb: 'The right permit for managers and staff, document plan and 2027 rules.',
      title: 'Russia Work Permit and Residence Permit 2027 | Coskun', desc: 'How a foreign manager or employee gets a Russian work and residence permit: HQS salary rule, standard permit, timing, residence routes and 2027 changes.',
      h1: 'Russian work permit and residence permit', lead: 'A Turkish or other visa-country citizen needs a work permit to work in Russia, and the Russian employer starts the application. Owning a company does not by itself give you the right to work. We identify the route that fits you and run the documents and process together with a licensed migration specialist.',
      sections: [
        { h: 'Which work permit fits you?', type: 'table', p: 'Last checked: 1 January 2027. The final decision belongs to the Russian Ministry of Internal Affairs (MVD).', head: ['Route', 'Who is it for?', 'Main condition', 'Duration'], rows: [
          ['Highly qualified specialist (HQS)', 'General director, senior manager, experienced expert', 'Minimum salary; no quota', 'Up to 3 years, renewable'],
          ['Standard work permit', 'Skilled staff and teams', 'Employer permit and, for most jobs, a quota', 'Usually up to 1 year'],
          ['Transfer from a parent company in a WTO country', 'Head of a service subsidiary or branch', 'At least 1 year of work at the parent company', 'Up to 3 years, renewable'],
          ['Holder of a residence permit', 'Foreign citizen already living in Russia', 'No separate work permit', 'According to the residence document'] ] },
        { h: 'What happens to the HQS salary on 1 March 2027?', type: 'table', p: 'These amounts apply to most jobs. The threshold is lower in some fields such as science, education, medicine and special zones.', head: ['Date', 'Minimum salary', 'Per year'], rows: [
          ['Until 28 February 2027', 'RUB 750,000 per quarter', 'RUB 3 million'], ['From 1 March 2027', 'RUB 717,000 per month', 'About RUB 8.6 million'] ] },
        { h: 'How do you get a standard work permit?', type: 'steps', p: 'Allow at least three months including preparation. The times below are official processing times; document preparation comes on top.', items: [
          ['Define the job', 'Set the title, city and salary, and check whether the job falls under the quota.'],
          ['Advertise the vacancy', 'The employer first reports the vacancy to the Russian employment system.'],
          ['Get the employer permit', 'The company applies for permission to hire foreign staff.'],
          ['Get the invitation and work visa', 'The employee collects the visa from a Russian consulate. An e-visa does not allow work.'],
          ['Complete the steps in Russia', 'Medical check, fingerprints and a test on Russian language, history and law.'],
          ['Receive the work permit', '15 working days with complete documents. The state fee has been RUB 5,000 since 26 July 2026.'],
          ['Report the contract', 'The employer notifies the MVD of the employment contract within 3 working days.'] ] },
        { h: 'What are the routes to Russian residence?', type: 'table', head: ['Route', 'Condition in short', 'Note'], rows: [
          ['HQS employee and family', 'Working on an HQS permit', 'Residence lasts as long as the contract. After two years as an HQS you may apply for permanent residence if you meet the conditions'],
          ['Investor: own company', 'You are the sole owner; at least 2 years of activity and RUB 4 million a year in taxes and contributions', 'A newly opened company does not qualify'],
          ['Investor: existing company', 'RUB 30 million; the company must be at least 3 years old and meet the tax condition', 'Payment records must be complete'],
          ['Investor: property', 'Cadastral value of at least RUB 50 million in Moscow, 25 million in most other regions', 'Only buildings under construction or newly completed'],
          ['Family', 'Russian spouse, child or parent', 'Depends on the personal situation'],
          ['Temporary residence (RVP) by quota', 'A place allotted to the region', 'Only 3,010 places nationwide in 2027'] ] },
        { h: 'If you will be the general director', type: 'text', p: ['You do not need a work permit to set up a company, but you need one to run it in person in Russia. In a small company the permit can slow the launch, so we plan it on the same timeline as [[company|company formation]].', 'The quota exemption for general directors is also changing. The draft of the new list leaves out general directors of small businesses. It is planned to take effect on 23 January 2027, so check the final text before you apply.'] },
        { h: 'What else changed in 2027?', type: 'list', items: [
          ['Income check (1 January)', 'A work or residence permit can be cancelled if recorded income is below the regional subsistence level.'],
          ['Annual notice (1 January)', 'Residents must now document the amount and source of their income in the yearly notice.'],
          ['Criminal record (1 February)', 'Most foreigners will need a certificate from their own country for residence and similar applications.'],
          ['From HQS to a standard permit', 'Anyone who became an HQS before 1 March can move to a standard permit without leaving Russia.'] ] },
        { h: 'How do we run the process?', type: 'steps', items: [
          ['Describe your situation', 'Job, salary, city, company status and family details are enough.'],
          ['Choose the route', 'We set out the options side by side with time, cost and risk.'],
          ['Prepare the documents', 'We plan the apostille and [[bizinterp|notarised Russian translation]] for the diploma, contract and passport.'],
          ['Apply and follow up', 'A licensed specialist in Russia gives the legal assessment and files the application; we keep you informed and track the deadlines.'] ] },
      ],
      faq: [['How does a foreign citizen get a work permit in Russia?', 'The Russian employer applies. Senior managers and experts use the HQS permit, other staff the standard permit. The employee enters Russia on a work visa.'], ['How long does a Russian work permit take?', 'With complete documents an HQS application takes 14 working days and a standard permit 15. For the standard route allow at least three months, including the vacancy notice, employer permit and invitation.'], ['Do I get residence if I open a company in Russia?', 'Not straight away. Ownership alone does not give residence. The investor route may open once you are the sole owner of a company with at least two years of activity and RUB 4 million a year in taxes and contributions.'], ['Can I work in Russia on an e-visa?', 'No. An e-visa covers meetings, trade fairs and visits. Paid work requires a work permit. See our [[gVisa|visa guide]].'], ['Do you guarantee the permit?', 'No. The Russian authorities decide. We help you choose the right route, submit complete documents and meet the deadlines.'], ['Can the application state a job or salary that is not real?', 'We do not file such applications. Payments are checked against tax records, and a mismatch can lead to cancellation.']] }),
    bizinterp: bizinterp({ slug: 'business-interpreter-moscow', nav: 'Business interpreter', short: 'Business interpreter in Moscow', blurb: 'Interpreter for meetings, factory visits, banks and notaries.',
      title: 'Business Interpreter in Moscow: English, Turkish | Coskun', desc: 'Russian interpreter in Moscow for meetings, factory visits, banks and notaries. How notarised translation works, market rates and how to prepare.',
      h1: 'Business interpreter in Moscow for meetings and site visits', lead: 'We provide Russian interpreters working with Turkish and English for buyer meetings, factory visits, banks and notaries in Moscow. The interpreter studies the subject in advance, interprets the meeting and hands over the decisions in writing. For exhibition stands we have a separate trade fair interpreter service.',
      sections: [
        { h: 'Which interpreter for which job?', type: 'table', head: ['Job', 'What the interpreter does', 'What they need first'], rows: [
          ['Buyer or distributor meeting', 'Interprets price, quantity, payment and delivery talks; writes a summary', 'Catalogue, offer, agenda'],
          ['Factory or warehouse visit', 'Interprets questions on production, quality and capacity', 'Technical terms, list of questions'],
          ['Bank and accountant', 'Interprets talks on accounts, documents and payments', 'Company documents'],
          ['Notary', 'Translates the Russian text you are about to sign', 'Passport, draft document'],
          ['Lawyer and contract talks', 'Conveys clauses and objections both ways', 'Draft contract in both languages'] ] },
        { h: 'Are there sworn translators in Russia?', type: 'text', p: ['Russia has no sworn translator system like many other countries. Official procedures use notarised translation instead: a translator translates the document and a notary certifies the translator’s signature.', 'Since 5 February 2025 the notary must also check proof of the translator’s education in that language. Speaking it well is not enough. For passports, powers of attorney and company papers we arrange a qualifying translator together with the notary.'] },
        { h: 'How much does an interpreter cost in Moscow?', type: 'table', p: 'Turkish–Russian rates published by translation companies in Moscow; these are not our prices. Last checked: 1 January 2027. We quote in writing by task, time and subject.', head: ['Service', 'Published market range', 'Note'], rows: [
          ['Interpreting, half day (4 hours)', 'About RUB 7,600–15,000', 'Usually the minimum booking'],
          ['Interpreting, full day (8 hours)', 'About RUB 15,200–24,000', 'Travel and overtime may be extra'],
          ['Notarised passport translation', 'About RUB 1,600–3,000', 'Main page'],
          ['Notarised translation of a one-page document', 'About RUB 2,800–3,000', 'Longer documents are priced separately'] ] },
        { h: 'What should be ready before the meeting?', type: 'steps', items: [
          ['Write down the aim', 'Say in one sentence which decision you want from the meeting.'],
          ['Send the documents', 'We need the catalogue, offer or draft contract at least three days ahead.'],
          ['Agree the terms', 'We choose the Russian words for product, measurement and payment terms with you.'],
          ['State the limits', 'The interpreter should know in advance which prices or facts you do not want to disclose.'],
          ['Receive the summary', 'Decisions, names and dates are written up and can be sent to the Russian side as well.'] ] },
        { h: 'When do you need more than an interpreter?', type: 'list', items: [
          ['You have a stand at a fair', 'A [[interp|trade fair interpreter]] also welcomes visitors and collects contacts.'],
          ['You have no buyer yet', 'Start with [[b2b|buyer research and appointments]].'],
          ['You want to see several companies', 'The [[visit|company visit programme]] plans appointments, transport and interpreter together.'],
          ['You are opening a company', '[[company|Company formation]] includes an interpreter for the notary and bank steps.'],
          ['You will share confidential information', 'Sign a confidentiality agreement before the meeting.'] ] },
      ],
      faq: [['Can I find a sworn translator in Moscow?', 'Russia has no sworn translator title. Official procedures need a notarised translation: the notary certifies the translator’s signature and checks proof of language education.'], ['Is a translation made abroad accepted in Russia?', 'Not by every authority. It is usually safer to get the apostille in your own country and the translation in Russia. Ask the authority that requests the document first.'], ['What is the minimum booking?', 'Four hours is common in Moscow. One meeting takes half a day; a factory visit usually takes a full day.'], ['Do you provide interpreters for online meetings?', 'Yes. An interpreter can join a video call with your Russian buyer. Send the documents and agenda in advance.'], ['Can the interpreter guide us around the city?', 'No. In Russia tourist guiding is reserved for registered and certified guides. Our interpreter works at business meetings; a registered local guide is arranged for a city tour.']] }),
    visit: visit({ slug: 'moscow-company-visit-programme', nav: 'Company visit programme', short: 'Moscow company visit programme', blurb: 'A four-day business programme for small teams.',
      title: 'Moscow Company Visit Programme: 4-Day Plan | Coskun', desc: 'A Moscow business programme for teams of 2–10: buyer and store visits, interpreter, transport and a sample four-day plan. Who handles hotel and guide.',
      h1: 'Moscow company visit programme: four days, three nights', lead: 'A small team can meet buyers, see stores and warehouses and talk to advisers in Moscow in four days. We arrange the appointments, interpreter and daily schedule. This is not a holiday package but a business programme that should end with a decision.',
      sections: [
        { h: 'Who is the programme for?', type: 'list', items: [
          ['Companies new to Russia', 'See the shelf, the prices and the competition on site, then decide.'],
          ['Companies with a buyer', 'Visit your current customer and meet new ones on the same trip.'],
          ['Companies planning to open an office', 'Meet a lawyer, accountant, bank and warehouse in one week.'],
          ['Teams preparing for a fair', 'See the market and the venue before you rent a stand.'] ] },
        { h: 'Sample four-day business programme in Moscow', type: 'table', p: 'An example for a team of five. Days change with your flights and the buyers’ calendar.', head: ['Day', 'Daytime', 'Evening'], rows: [
          ['Day 1', 'Arrival, hotel check-in, team meeting', 'Review of the programme and meeting goals'],
          ['Day 2', 'Retail chain and market tour, competitor prices, first buyer meeting', 'Business dinner with the buyer'],
          ['Day 3', 'Two company visits; warehouse or adviser meeting', 'Free time'],
          ['Day 4', 'Wrap-up meeting: who asked for what and what comes next', 'Departure'] ] },
        { h: 'Who does what?', type: 'table', p: 'Since 1 March 2026 selling a hotel together with transport or a guide in Russia requires registration as a tour operator. That is why we keep the business programme and accommodation separate.', head: ['Item', 'Who handles it?', 'How it works'], rows: [
          ['Appointments, company selection, interpreter, summary', 'Coskun Partners', 'Written business programme and quotation'],
          ['Hotel', 'You book directly with the hotel', 'We suggest the right area for your meetings'],
          ['Hotel, car and guide in one package, if you want it', 'A tour operator registered in Russia', 'You sign that part with the operator'],
          ['City tour', 'A registered, certified local guide', 'Optional and separate from the business programme'],
          ['Flights and visa', 'You or your travel agency', 'Our visa guide explains which visa fits'] ] },
        { h: 'How is the programme prepared?', type: 'steps', items: [
          ['Set the goal', 'Find buyers, check prices or open a company: choose one priority.'],
          ['Choose the companies', 'We send you a list of suitable companies to approve.'],
          ['We make the appointments', 'We send your introduction in Russian and confirm who will attend and when.'],
          ['Get the daily plan', 'Address, contact, time and travel time reach you before departure.'],
          ['We follow up', 'After you return we call the buyers in Russian and report their answers.'] ] },
        { h: 'What determines the price?', type: 'list', p: 'We do not publish a price per person, because the number of meetings drives the cost. These details are enough for a written quotation:', items: [
          ['Number of meetings', 'Finding buyers and confirming appointments takes the most time.'],
          ['Days and interpreters', 'If the team splits up you need two interpreters.'],
          ['Team size', 'Two to five people work best in a meeting; a large team can tire the buyer.'],
          ['Places to visit', 'A factory outside Moscow takes half a day or a full day.'] ] },
        { h: 'When should you come?', type: 'text', p: ['Allow at least six weeks for appointments. Long public holidays at the start of January and in the first half of May make companies hard to reach.', 'If your sector has a fair, visiting that week is efficient but hotels cost more. Dates are in the [[calendar|2027 fair calendar]]. For a larger group from an association or chamber see our [[heyet|trade delegation]] service.'] },
      ],
      faq: [['Are four days enough for a business trip to Moscow?', 'Enough for four to six meetings and a store tour. Add a day or two for a factory outside Moscow or for company formation.'], ['Are flights and hotel included?', 'No. You book both; we suggest the right area for your meetings. If you want hotel, car and guide in one package, a tour operator registered in Russia takes on that part.'], ['Do you guarantee a buyer?', 'No. We show you in writing which companies agreed to meet. The buying decision is theirs. If nobody is interested in your product, we tell you before you travel.'], ['Which visa does the team need?', 'Citizens of countries on the e-visa list, including Türkiye, can attend business meetings on an e-visa: one entry, up to 30 days. See our [[gVisa|visa guide]].'], ['Can we add a city tour?', 'Yes, as a separate option. A local guide registered in Russia leads the tour. Our own team does not act as tourist guides.']] }),
  },
  ru: {
    permit: permit({ slug: 'razreshenie-na-rabotu-vnzh-dlya-turok', nav: 'Разрешение на работу и ВНЖ', short: 'Разрешение на работу и ВНЖ для граждан Турции', blurb: 'Подходящий статус для руководителя и сотрудников, документы и правила 2027 года.',
      title: 'Разрешение на работу для граждан Турции 2027, ВНЖ | Coskun', desc: 'Как нанять гражданина Турции в России: ВКС и новый порог зарплаты, обычное разрешение на работу, сроки, основания для ВНЖ и изменения 2027 года.',
      h1: 'Разрешение на работу и ВНЖ для граждан Турции', lead: 'Гражданину Турции для работы в России нужно разрешение, и оформление начинает российский работодатель. Доля в компании сама по себе права на работу не даёт. Мы помогаем выбрать подходящий статус и ведём документы вместе с профильным специалистом по миграционному праву.',
      sections: [
        { h: 'Какое разрешение вам подходит?', type: 'table', p: 'Проверено 1 января 2027 года. Решение принимает МВД России.', head: ['Вариант', 'Кому подходит', 'Главное условие', 'Срок'], rows: [
          ['Высококвалифицированный специалист (ВКС)', 'Генеральный директор, руководитель, опытный специалист', 'Минимальная зарплата; без квоты', 'До 3 лет, с продлением'],
          ['Обычное разрешение на работу', 'Квалифицированные сотрудники, бригада', 'Разрешение работодателю и для большинства профессий квота', 'Обычно до 1 года'],
          ['Перевод из турецкой компании (страна ВТО)', 'Руководитель дочерней компании или филиала в сфере услуг', 'Не менее года работы в направляющей компании', 'До 3 лет, с продлением'],
          ['Обладатель ВНЖ', 'Гражданин Турции, живущий в России', 'Отдельное разрешение не нужно', 'По документу о проживании'] ] },
        { h: 'Что изменится для ВКС с 1 марта 2027 года?', type: 'table', p: 'Суммы действуют для большинства специалистов. Для науки, образования, медицины, особых зон и некоторых других сфер порог ниже.', head: ['Период', 'Минимальная зарплата', 'За год'], rows: [
          ['До 28 февраля 2027 года', '750 000 ₽ за квартал', '3 млн ₽'], ['С 1 марта 2027 года', '717 000 ₽ в месяц', 'Около 8,6 млн ₽'] ] },
        { h: 'Как оформить обычное разрешение на работу?', type: 'steps', p: 'Закладывайте не менее трёх месяцев с подготовкой. Ниже указаны официальные сроки рассмотрения, сбор документов считается отдельно.', items: [
          ['Опишите должность', 'Должность, город и зарплата. Проверяем, распространяется ли на неё квота.'],
          ['Разместите вакансию', 'Работодатель сначала подаёт сведения о вакансии в службу занятости.'],
          ['Получите разрешение работодателю', 'Компания подаёт заявление на привлечение иностранных работников.'],
          ['Оформите приглашение и рабочую визу', 'Визу сотрудник получает в консульстве. По электронной визе работать нельзя.'],
          ['Пройдите процедуры в России', 'Медосмотр, отпечатки пальцев, экзамен по русскому языку, истории и праву.'],
          ['Получите разрешение на работу', '15 рабочих дней при полном комплекте. Госпошлина с 26 июля 2026 года составляет 5 000 ₽.'],
          ['Сообщите о договоре', 'Работодатель уведомляет МВД о трудовом договоре в течение 3 рабочих дней.'] ] },
        { h: 'На каких основаниях можно получить ВНЖ?', type: 'table', head: ['Основание', 'Условие кратко', 'На что обратить внимание'], rows: [
          ['ВКС и его семья', 'Работа в статусе ВКС', 'ВНЖ действует в пределах договора. После двух лет работы в статусе ВКС при соблюдении условий возможен бессрочный'],
          ['Инвестор: своя компания', 'Единственный участник; не менее 2 лет работы и 4 млн ₽ налогов и взносов в год', 'Новая компания под условие не подходит'],
          ['Инвестор: вложение в компанию', '30 млн ₽; компания работает не менее 3 лет и выполняет условие по налогам', 'Нужны полные платёжные документы'],
          ['Инвестор: недвижимость', 'Кадастровая стоимость от 50 млн ₽ в Москве и от 25 млн ₽ в большинстве регионов', 'Только строящееся или недавно сданное здание'],
          ['Семья', 'Супруг, ребёнок или родитель с гражданством РФ', 'Зависит от личной ситуации'],
          ['РВП по квоте', 'Место в региональной квоте', 'На 2027 год по всей стране всего 3 010 мест'] ] },
        { h: 'Если вы станете генеральным директором', type: 'text', p: ['Чтобы учредить компанию, разрешение на работу не нужно, а чтобы лично руководить ею в России, нужно. В небольшой компании оформление может задержать запуск, поэтому мы планируем его вместе с [[company|регистрацией компании]].', 'Меняется и освобождение от квоты для директоров. В проекте нового перечня директора малых предприятий под него не подпадают. Вступление в силу запланировано на 23 января 2027 года, перед подачей проверьте окончательный текст.'] },
        { h: 'Что ещё изменилось в 2027 году?', type: 'list', items: [
          ['Проверка дохода (с 1 января)', 'Разрешение или ВНЖ могут аннулировать, если официальный доход ниже регионального прожиточного минимума.'],
          ['Ежегодное уведомление (с 1 января)', 'Обладатели РВП и ВНЖ подтверждают сумму и источник дохода.'],
          ['Справка о судимости (с 1 февраля)', 'Большинству иностранцев понадобится справка из своей страны.'],
          ['Переход с ВКС', 'Получивший статус ВКС до 1 марта может оформить обычное разрешение без выезда из России.'] ] },
        { h: 'Как мы ведём процесс?', type: 'steps', items: [
          ['Опишите ситуацию', 'Должность, зарплата, город, состояние компании и состав семьи.'],
          ['Выберите вариант', 'Покажем варианты рядом: срок, расходы и риски.'],
          ['Подготовьте документы', 'Планируем апостиль и [[bizinterp|нотариальный перевод]] диплома, договора и паспорта.'],
          ['Подайте заявление', 'Правовую оценку и подачу ведёт профильный специалист в России, а мы держим связь с турецкой стороной и следим за сроками.'] ] },
      ],
      faq: [['Как принять на работу гражданина Турции?', 'Заявление подаёт российский работодатель. Для руководителей и экспертов обычно выбирают статус ВКС, для остальных обычное разрешение. Сотрудник въезжает по рабочей визе.'], ['Сколько оформляется разрешение на работу?', 'При полном комплекте документов ВКС рассматривают 14 рабочих дней, обычное разрешение 15. С вакансией, разрешением работодателю и приглашением закладывайте не менее трёх месяцев.'], ['Даёт ли открытие компании ВНЖ?', 'Сразу нет. Основание для инвестора может появиться, если вы единственный участник, компания работает не менее двух лет и платит от 4 млн ₽ налогов и взносов в год.'], ['Можно ли работать по электронной визе?', 'Нет. Она подходит для переговоров, выставок и визитов. Подробнее в [[gVisa|материале о визах]].'], ['Гарантируете ли вы результат?', 'Нет, решение принимают государственные органы. Мы помогаем выбрать верный вариант, собрать полный комплект и не пропустить сроки.'], ['Можно ли указать в заявлении фиктивную должность или зарплату?', 'Такие заявления мы не готовим. Выплаты сверяют с налоговыми данными, и расхождение может привести к аннулированию.']] }),
    bizinterp: bizinterp({ slug: 'perevodchik-tureckogo-peregovory-moskva', nav: 'Переводчик на переговоры', short: 'Переводчик турецкого на переговоры в Москве', blurb: 'Турецкий, русский, английский: встречи, заводы, банк и нотариус.',
      title: 'Переводчик турецкого на переговоры в Москве | Coskun', desc: 'Устный переводчик турецкого языка в Москве: переговоры, визит на завод, банк, нотариус. Требования к нотариальному переводу, цены рынка и подготовка.',
      h1: 'Переводчик турецкого языка на деловые переговоры в Москве', lead: 'Предоставляем переводчика с турецкого и на турецкий для переговоров, визитов на производство, банка и нотариуса. Переводчик заранее изучает тему, переводит встречу и передаёт договорённости письменно. Для работы на стенде есть отдельная услуга.',
      sections: [
        { h: 'Какой переводчик нужен для вашей задачи?', type: 'table', head: ['Задача', 'Что делает переводчик', 'Что нужно заранее'], rows: [
          ['Встреча с покупателем или поставщиком', 'Переводит разговор о цене, объёме, оплате и поставке, пишет итоги', 'Каталог, предложение, повестка'],
          ['Визит на завод или склад', 'Переводит вопросы о производстве, качестве и мощности', 'Технические термины, список вопросов'],
          ['Банк и бухгалтер', 'Переводит разговор о счёте, документах и платежах', 'Документы компании'],
          ['Нотариус', 'Переводит текст, который вы подписываете', 'Паспорт, проект документа'],
          ['Юрист и обсуждение договора', 'Передаёт условия и возражения обеих сторон', 'Проект договора на двух языках'] ] },
        { h: 'Есть ли в России присяжные переводчики?', type: 'text', p: ['Системы присяжных переводчиков, как в Турции, в России нет. Для официальных процедур используют нотариальный перевод: переводчик переводит документ, нотариус свидетельствует подлинность его подписи.', 'С 5 февраля 2025 года нотариус проверяет и документ об образовании переводчика по нужному языку. Просто хорошо знать турецкий недостаточно. Для паспортов, доверенностей и документов компании подбираем переводчика, который отвечает этому требованию, и согласуем время с нотариусом.'] },
        { h: 'Сколько стоит переводчик турецкого в Москве?', type: 'table', p: 'Это опубликованные тарифы московских бюро, а не наши цены. Проверено 1 января 2027 года. Наше предложение готовим письменно с учётом задачи, времени и темы.', head: ['Услуга', 'Опубликованный диапазон', 'Примечание'], rows: [
          ['Устный перевод, полдня (4 часа)', 'Около 7 600–15 000 ₽', 'Обычно минимальный заказ'],
          ['Устный перевод, день (8 часов)', 'Около 15 200–24 000 ₽', 'Дорога и переработка могут считаться отдельно'],
          ['Нотариальный перевод паспорта', 'Около 1 600–3 000 ₽', 'Основной разворот'],
          ['Нотариальный перевод документа на одну страницу', 'Около 2 800–3 000 ₽', 'Многостраничные документы считают отдельно'] ] },
        { h: 'Что подготовить до встречи?', type: 'steps', items: [
          ['Запишите цель', 'Одним предложением: с каким решением вы хотите уйти со встречи.'],
          ['Пришлите документы', 'Каталог, предложение или проект договора не позднее чем за три дня.'],
          ['Согласуйте термины', 'Вместе выберем перевод названий товара, единиц измерения и условий оплаты.'],
          ['Обозначьте границы', 'Переводчик должен знать, какие цены и сведения вы не раскрываете.'],
          ['Получите итоги', 'Решения, ответственные и даты фиксируются письменно, при желании и для второй стороны.'] ] },
        { h: 'Когда одного переводчика мало?', type: 'list', items: [
          ['У вас стенд на выставке', '[[interp|Переводчик на выставку]] также встречает посетителей и собирает контакты.'],
          ['Ещё нет партнёра', 'Начните с [[b2b|поиска компаний и назначения встреч]].'],
          ['Нужно посетить несколько компаний', '[[visit|Программа визитов]] объединяет встречи, транспорт и переводчика.'],
          ['Открываете компанию', 'При [[company|регистрации компании]] переводчик участвует у нотариуса и в банке.'],
          ['Передаёте закрытые сведения', 'Подпишите соглашение о конфиденциальности до встречи.'] ] },
      ],
      faq: [['Можно ли найти в Москве присяжного переводчика?', 'Такого статуса в России нет. Для официальных процедур нужен нотариальный перевод: нотариус свидетельствует подпись переводчика и проверяет его документ об образовании.'], ['Примут ли перевод, сделанный в Турции?', 'Не везде. Обычно надёжнее поставить апостиль в Турции, а перевод сделать в России. Сначала уточните в организации, которая запрашивает документ.'], ['На сколько часов можно заказать переводчика?', 'В Москве обычно от 4 часов. Для одной встречи хватает половины дня, для визита на завод чаще нужен целый день.'], ['Работаете ли вы на онлайн-встречах?', 'Да, переводчик может подключиться к видеозвонку с турецкой компанией. Москва и Турция живут по одному времени.'], ['Может ли переводчик провести экскурсию?', 'Нет. Экскурсии проводит аттестованный гид из государственного реестра. Наш переводчик работает на деловых встречах.']] }),
    visit: visit({ slug: 'delovaya-programma-vizita-v-moskvu', nav: 'Программа визита компании', short: 'Деловая программа визита в Москву', blurb: 'Деловая программа на 4 дня для небольшой команды.',
      title: 'Деловая программа визита в Москву на 4 дня | Coskun', desc: 'Деловая программа в Москве для команды из 2–10 человек: встречи с компаниями, магазины, переводчик и пример плана на 4 дня. Кто отвечает за отель и гида.',
      h1: 'Деловая программа визита в Москву: 4 дня, 3 ночи', lead: 'За четыре дня небольшая команда успевает встретиться с покупателями, посмотреть магазины и склады и поговорить с консультантами. Мы назначаем встречи, готовим переводчика и расписание. Это не тур, а деловая программа, после которой можно принять решение.',
      sections: [
        { h: 'Кому подходит программа?', type: 'list', items: [
          ['Компаниям, которые изучают рынок', 'Увидеть полку, цены и конкурентов на месте и затем решить.'],
          ['Компаниям с покупателем', 'Посетить действующего клиента и познакомиться с новыми.'],
          ['Тем, кто планирует открыть компанию', 'За одну поездку встретиться с юристом, бухгалтером, банком и складом.'],
          ['Командам перед выставкой', 'Посмотреть рынок и площадку до аренды стенда.'] ] },
        { h: 'Пример деловой программы на 4 дня', type: 'table', p: 'Пример для команды из пяти человек. Дни меняются в зависимости от рейса и графика покупателей.', head: ['День', 'Днём', 'Вечером'], rows: [
          ['День 1', 'Прилёт, заселение, встреча команды', 'Разбор программы и целей встреч'],
          ['День 2', 'Сетевые магазины и рынок, цены конкурентов, первая встреча с покупателем', 'Деловой ужин с покупателем'],
          ['День 3', 'Два визита в компании; склад или консультант', 'Свободное время'],
          ['День 4', 'Итоговая встреча: кто что запросил и какой следующий шаг', 'Вылет'] ] },
        { h: 'Кто за что отвечает?', type: 'table', p: 'С 1 марта 2026 года продажа проживания вместе с транспортом или гидом в России требует статуса туроператора. Поэтому деловую программу и проживание мы разделяем.', head: ['Вопрос', 'Кто отвечает', 'Как устроено'], rows: [
          ['Встречи, выбор компаний, переводчик, итоги', 'Coskun Partners', 'Письменная программа и предложение'],
          ['Отель', 'Вы бронируете напрямую в отеле', 'Подскажем удобный район с учётом адресов встреч'],
          ['Отель, машина и гид одним пакетом, если нужно', 'Туроператор из федерального реестра', 'Договор на эту часть вы заключаете с ним'],
          ['Экскурсия', 'Аттестованный гид из реестра', 'По желанию и отдельно от деловой программы'],
          ['Билеты и виза', 'Вы или ваше агентство', 'Какая виза подходит, описано в нашем материале'] ] },
        { h: 'Как готовится программа?', type: 'steps', items: [
          ['Назовите цель', 'Найти покупателей, проверить цены или открыть компанию: выберите главное.'],
          ['Выберите компании', 'Пришлём список подходящих компаний на согласование.'],
          ['Мы назначаем встречи', 'Отправляем презентацию на русском, уточняем участников и время.'],
          ['Получите план по дням', 'Адреса, контакты, время и дорога будут у вас до вылета.'],
          ['Мы продолжаем работу', 'После визита звоним компаниям и передаём вам ответы.'] ] },
        { h: 'От чего зависит цена?', type: 'list', p: 'Цену на человека не публикуем: расходы зависят от числа встреч. Для письменного предложения достаточно этих данных:', items: [
          ['Число встреч', 'Больше всего времени занимает поиск компаний и согласование.'],
          ['Дни и переводчики', 'Если команда делится, нужны два переводчика.'],
          ['Размер команды', 'На встрече удобнее всего 2–5 человек.'],
          ['Места визитов', 'Завод за пределами Москвы займёт полдня или день.'] ] },
        { h: 'Когда лучше приезжать?', type: 'text', p: ['На назначение встреч нужно не менее шести недель. В начале января и в первой половине мая из-за праздников застать компании трудно.', 'Если в вашей отрасли есть выставка, визит в эту неделю эффективен, но отели дороже. Даты в [[calendar|календаре выставок 2027]]. Для большой группы от союза или палаты подойдёт [[heyet|бизнес-миссия]].'] },
      ],
      faq: [['Хватит ли четырёх дней для деловой поездки в Москву?', 'Для четырёх–шести встреч и осмотра магазинов хватит. Для завода за городом или регистрации компании добавьте день или два.'], ['Входят ли билеты и отель?', 'Нет, вы бронируете их сами, а мы подсказываем район. Если нужен единый пакет с отелем, машиной и гидом, эту часть берёт туроператор из федерального реестра.'], ['Гарантируете ли вы покупателя?', 'Нет. Заранее письменно показываем, кто согласился на встречу. Решение о покупке принимает компания. Если интереса нет, скажем об этом до поездки.'], ['Какая виза нужна турецкой команде?', 'Граждане Турции с обычным паспортом могут приехать на переговоры по электронной визе: один въезд, до 30 дней. Подробнее в [[gVisa|материале о визах]].'], ['Можно ли добавить экскурсию?', 'Да, отдельно и по желанию. Её проводит аттестованный гид из реестра. Наша команда экскурсии не ведёт.']] }),
  },
};
