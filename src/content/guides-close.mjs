// Closing or repairing a Russian company. Checked on 2 January 2027 against law 129-FZ (articles 21.1, 21.3, 23), law 14-FZ (article 3) and FNS leaflets.
const G = (p) => ({ guide: true, date: '2027-01-02', src: ['https://www.consultant.ru/document/cons_doc_LAW_32881/a504707ec96fa89a6ce3cd33dcd76d97f0ae37a4', 'https://www.nalog.gov.ru/html/sites/www.rn54.nalog.ru/gosreg/upr_likvid_UL_MSP.pdf', 'https://www.consultant.ru/document/cons_doc_LAW_32881/0017a6361857fb364a367648cedcb5946ce49bf1', 'https://base.garant.ru/12123875/74d7c78a3a1e33cef2750a2b7b35d2ed', 'https://www.26-2.ru/art/356776-kak-bystro-zakryt-ooo-v-', 'https://marillion.ru/novosti/ekspertnoe-mnenie/reestr-msp-chto-eto-dlya-chego-nuzhen-i-kak-v-nego-popast'], related: ['company', 'consulting', 'bizinterp', 'permit'], ...p });
export default {
  tr: {
    gClose: G({ slug: 'rusyada-sirket-kapatma', nav: 'Şirket kapatma', short: 'Rusya’da şirket nasıl kapatılır?', blurb: 'Kapatma yolları, süreler ve bırakılan şirketin riskleri.',
      title: 'Rusya’da Şirket Kapatma 2027: Yollar, Süre, Riskler', desc: 'Rusya’daki OOO nasıl kapatılır? 3,5 aylık hızlı yol, normal tasfiye, pay devri ve bırakılıp gidilen şirketin yönetici ile ortağa getirdiği riskler.',
      h1: 'Rusya’da şirket nasıl kapatılır?', lead: 'Rusya’daki şirketinizi kullanmıyorsanız bırakıp gitmek onu kapatmaz. Borcu olmayan küçük şirket yaklaşık 3,5 ayda, diğerleri genellikle 6–12 ayda kapanır. Önce borç, beyan ve sicil durumunu öğrenin; doğru yol buna göre seçilir.',
      sections: [
        { h: 'Hangi yol size uygun?', type: 'table', p: 'Son kontrol: 2 Ocak 2027. Kararı, şirketin kayıtları incelendikten sonra avukat ve muhasebeciyle verin.', head: ['Yol', 'Ne zaman uygun?', 'Süre', 'Dikkat'], rows: [
          ['Eksikleri tamamlayıp devam', 'Rusya’da yeniden satış düşünüyorsanız', 'Eksiğe göre', 'Geçmiş beyan ve cezalar ödenir'],
          ['Payı devretmek', 'Şirketi almak isteyen biri varsa', 'Genellikle birkaç hafta', 'Noter gerekir; eski döneme ait sorumluluk sürebilir'],
          ['Hızlı kapatma', 'Borçsuz, KDV ödemeyen küçük şirket', 'Yaklaşık 3,5 ay', 'Bütün ortakların imzası gerekir'],
          ['Normal tasfiye', 'Borcunu ödeyebilen diğer şirketler', 'Genellikle 6–12 ay', 'Alacaklılara ilan ve tasfiye bilançosu gerekir'],
          ['İflas', 'Borç, varlıktan fazlaysa', 'Davaya göre', 'Mahkeme süreci; erken hukuki destek alın'] ] },
        { h: 'Hızlı kapatmanın şartları neler?', type: 'list', p: 'Şartların hepsi başvuru gününden sicilden silinmeye kadar sürmelidir.', items: [
          ['Küçük işletme kaydı', 'Şirket, küçük ve orta ölçekli işletmeler sicilinde olmalı. Ortağı büyük bir yabancı şirketse bu kayıt olmayabilir; önce kontrol edin.'],
          ['KDV yok', 'Şirket KDV ödemiyor veya KDV’den muaf olmalı.'],
          ['Borç yok', 'Vergi, çalışan ve tedarikçi borcu kapanmış olmalı.'],
          ['Taşınmaz ve araç yok', 'Şirket adına kayıtlı bina, arsa veya araç bulunmamalı.'],
          ['Sicil kaydı temiz', 'Adres veya müdür için “bilgi doğru değil” notu olmamalı.'],
          ['Oy birliği', 'Kararı bütün ortaklar almalı ve başvuruyu hepsi imzalamalı.'] ] },
        { h: 'Normal tasfiye adımları', type: 'steps', items: [
          ['Karar alın', 'Ortaklar tasfiyeye karar verir ve tasfiye memurunu seçer. Karar 3 iş günü içinde vergi idaresine bildirilir.'],
          ['Alacaklılara duyurun', 'Resmî ilan yayımlanır. Alacaklılara en az iki ay süre verilir.'],
          ['Çalışan ve sözleşmeleri kapatın', 'İş sözleşmeleri, kira, depo ve marka kullanım izni sonlandırılır.'],
          ['Borçları ödeyin', 'Ara bilanço hazırlanır; vergi, maaş ve ticari borçlar ödenir.'],
          ['Kalanı paylaşın', 'Kalan para ortaklara dağıtılır. Yurt dışına transfer için vergiyi önceden hesaplayın.'],
          ['Kaydı sildirin', 'Son bilanço ve başvuru verilir. Kapanış sicilde göründüğünde iş biter.'] ] },
        { h: 'Şirketi bırakıp giderseniz ne olur?', type: 'table', head: ['Durum', 'Sonuç'], rows: [
          ['12 ay beyan ve banka hareketi yok', 'Vergi idaresi şirketi sicilden silebilir'],
          ['Sicilde “bilgi doğru değil” notu', 'Not 6 aydan uzun sürerse şirket silinebilir'],
          ['Vergi borcuyla silinme', 'Müdür ve en az %50 paya sahip ortak 3 yıl boyunca yeni şirket kaydında ret alabilir'],
          ['Alacaklıya borç', 'Alacaklı, kötü niyeti veya özensizliği gösterirse borcu yönetici ve ortaktan kişisel olarak isteyebilir'],
          ['Verilmeyen beyanlar', 'Şirket silinene kadar ceza ve hesap blokesi birikebilir'] ] },
        { h: 'Bıraktığınız şirketi nasıl kontrol edersiniz?', type: 'steps', items: [
          ['Sicil kaydını alın', 'Şirketin vergi numarasıyla (INN) resmî siteden ücretsiz kayıt indirilir. Silinme kararı ve uyarılar orada görünür.'],
          ['Vergi durumunu sorun', 'Borç, ceza ve eksik beyan listesi istenir.'],
          ['Banka hesabına bakın', 'Hesap açık mı, bloke mi, içinde para var mı?'],
          ['Müdürün durumunu kontrol edin', 'Görev süresi, çalışma izni ve elektronik imza geçerli mi?'],
          ['Silinme kararı çıktıysa acele edin', 'İtiraz için karardan sonra üç ay süre vardır.'] ] },
        { h: 'Türkiye’deki ortak ne hazırlamalı?', type: 'text', p: ['Genellikle karar, pasaport veya Türk şirketinin sicil belgesi ve Rusya’daki temsilci için vekâletname gerekir. Türkiye’de düzenlenen belgeye apostil alınır, sonra Rusya’da [[bizinterp|noter onaylı tercüme]] yapılır. Her işlem vekâletle yapılamayabilir; başvurudan önce noterden teyit alın.', 'Biz kayıtları toplar, belgeleri ve tercümeyi düzenler, süreci Türkçe takip ederiz. Hukuki işlemi yetkili avukat, bilanço ve beyanları muhasebeci yapar. Yeni bir yapı düşünüyorsanız [[company|şirket kuruluşu]] sayfamıza bakın.'] },
      ],
      faq: [['Rusya’da şirket kapatma ne kadar sürer?', 'Hızlı yolun şartlarını karşılayan küçük şirkette yaklaşık 3,5 ay. Normal tasfiye genellikle 6–12 ay sürer; borç, vergi incelemesi veya eksik beyan süreyi uzatır.'], ['Şirketi kapatmak için Rusya’ya gitmem gerekir mi?', 'Her zaman değil. Birçok adım vekâletname ile yürütülebilir, ancak imza ve noter şartı seçilen yola göre değişir. Önce hangi imzaların gerektiğini netleştiririz.'], ['Şirketim çalışmıyor, sıfır beyan vermeli miyim?', 'Şirket sicilde kaldığı sürece muhasebe ve beyan yükümlülüğü sürer. Hangi beyanların gerektiğini Rusya’daki muhasebeci belirler.'], ['Vergi idaresi şirketi silerse borç da silinir mi?', 'Hayır. Alacaklı belirli şartlarda yöneticiye ve ortağa dava açabilir. Vergi borcuyla silinme, üç yıl boyunca yeni şirket kaydını da engelleyebilir.'], ['Payımı devredersem sorumluluğum biter mi?', 'Kendiliğinden bitmez. Eski döneme ait işlemler için sorumluluk doğabilir. Devirden önce borç ve beyan durumunu yazılı olarak tespit ettirin.'], ['Şirketi yeniden kullanabilir miyim?', 'Sicilden silinmediyse çoğu zaman evet. Eksik beyanlar, adres, müdür ve banka hesabı düzeltilir. Maliyetini yeni şirket kurmakla karşılaştırın.']] }),
  },
  en: {
    gClose: G({ slug: 'close-company-in-russia', nav: 'Closing a company', short: 'How to close a company in Russia', blurb: 'Ways to close, timing and the risks of an abandoned company.',
      title: 'How to Close a Company in Russia 2027: Steps and Risks', desc: 'How to close a Russian OOO: the 3.5-month fast route, standard liquidation, share transfer, and what an abandoned company means for its director and owner.',
      h1: 'How do you close a company in Russia?', lead: 'Walking away from a Russian company does not close it. A small company without debts can close in about 3.5 months; others usually take 6–12 months. Check debts, tax returns and the register entry first, because they decide the route.',
      sections: [
        { h: 'Which route fits you?', type: 'table', p: 'Last checked: 2 January 2027. Decide with a lawyer and an accountant once the company records have been reviewed.', head: ['Route', 'When does it fit?', 'Time', 'Note'], rows: [
          ['Repair and continue', 'You may sell in Russia again', 'Depends on what is missing', 'Past returns and penalties must be settled'],
          ['Transfer the shares', 'Someone wants to take the company over', 'Usually a few weeks', 'Needs a notary; liability for the past may remain'],
          ['Fast closure', 'Small company with no debts and no VAT', 'About 3.5 months', 'All owners must sign'],
          ['Standard liquidation', 'Other companies that can pay their debts', 'Usually 6–12 months', 'Needs creditor notices and liquidation balance sheets'],
          ['Bankruptcy', 'Debts exceed assets', 'Depends on the case', 'A court process; get legal help early'] ] },
        { h: 'What are the conditions for fast closure?', type: 'list', p: 'All conditions must hold from the application until the company is removed from the register.', items: [
          ['Small business status', 'The company must be in the register of small and medium-sized businesses. A company owned by a large foreign firm may not be; check first.'],
          ['No VAT', 'The company does not pay VAT or is exempt from it.'],
          ['No debts', 'Taxes, staff and suppliers must be paid in full.'],
          ['No property or vehicles', 'No building, land or vehicle may be registered to the company.'],
          ['Clean register entry', 'There must be no “inaccurate data” mark on the address or director.'],
          ['Unanimous decision', 'All owners must decide together and all must sign the application.'] ] },
        { h: 'Steps in a standard liquidation', type: 'steps', items: [
          ['Take the decision', 'The owners decide to liquidate and appoint a liquidator. The tax authority is notified within 3 working days.'],
          ['Notify creditors', 'An official notice is published. Creditors have at least two months to respond.'],
          ['End contracts', 'Employment, rent, storage and trademark licences are terminated.'],
          ['Pay the debts', 'An interim balance sheet is drawn up; taxes, wages and trade debts are paid.'],
          ['Distribute the rest', 'Remaining money goes to the owners. Work out the tax before you transfer it abroad.'],
          ['Remove the company', 'The final balance sheet and application are filed. The work ends when the closure shows in the register.'] ] },
        { h: 'What happens if you abandon the company?', type: 'table', head: ['Situation', 'Result'], rows: [
          ['No returns and no bank activity for 12 months', 'The tax authority may strike the company off'],
          ['“Inaccurate data” mark in the register', 'The company may be struck off if the mark stays for more than 6 months'],
          ['Struck off with tax debt', 'The director and any owner holding at least 50% can be refused a new registration for 3 years'],
          ['Debt to a creditor', 'A creditor who shows bad faith or negligence can claim the debt personally from the manager and owner'],
          ['Missing returns', 'Penalties and account blocks can build up until the company is removed'] ] },
        { h: 'How do you check a company you left behind?', type: 'steps', items: [
          ['Get the register extract', 'It is free on the official site with the company tax number (INN) and shows warnings and strike-off decisions.'],
          ['Ask for the tax position', 'Request a list of debts, penalties and missing returns.'],
          ['Check the bank account', 'Is it open or blocked, and is there money in it?'],
          ['Check the director', 'Are the term of office, work permit and electronic signature still valid?'],
          ['Move fast if a strike-off decision exists', 'Objections can be filed within three months of the decision.'] ] },
        { h: 'What should an owner abroad prepare?', type: 'text', p: ['You usually need the decision, a passport or the parent company’s register extract, and a power of attorney for a representative in Russia. Documents issued abroad need an apostille or legalisation and then a [[bizinterp|notarised translation]] in Russia. Not every step can be done by proxy, so confirm with the notary before you apply.', 'We collect the records, arrange the documents and translation, and keep you informed in your language. A licensed lawyer handles the legal work and an accountant the balance sheets and returns. If you are planning a new structure, see [[company|company formation]].'] },
      ],
      faq: [['How long does it take to close a company in Russia?', 'About 3.5 months for a small company that meets the fast-route conditions. Standard liquidation usually takes 6–12 months; debts, a tax audit or missing returns add time.'], ['Do I have to travel to Russia?', 'Not always. Many steps can be done under a power of attorney, but signature and notary rules depend on the route. We first establish which signatures are needed.'], ['My company is inactive. Do I still file returns?', 'Accounting and filing duties continue while the company is in the register. An accountant in Russia determines which returns are due.'], ['If the tax authority strikes the company off, do debts disappear?', 'No. Under certain conditions a creditor can sue the manager and owner. Being struck off with tax debt can also block a new registration for three years.'], ['Does my liability end if I transfer my shares?', 'Not automatically. You may still be liable for the earlier period. Have debts and returns established in writing before the transfer.'], ['Can I use the company again?', 'Often yes, if it has not been struck off. Missing returns, address, director and bank account need to be put right. Compare the cost with opening a new company.']] }),
  },
  ru: {
    gClose: G({ slug: 'likvidaciya-ooo-s-inostrannym-uchreditelem', nav: 'Закрытие компании', short: 'Ликвидация ООО с иностранным учредителем', blurb: 'Способы закрытия, сроки и риски брошенной компании.',
      title: 'Ликвидация ООО с иностранным учредителем 2027 | Coskun', desc: 'Как закрыть ООО с иностранным учредителем: упрощённый порядок за 3,5 месяца, обычная ликвидация, продажа доли, документы из Турции и риски брошенной фирмы.',
      h1: 'Как закрыть ООО с иностранным учредителем?', lead: 'Если просто перестать вести компанию, она не закроется. Малое предприятие без долгов можно закрыть примерно за 3,5 месяца, остальным обычно нужно 6–12 месяцев. Сначала проверьте долги, отчётность и запись в ЕГРЮЛ: от них зависит способ.',
      sections: [
        { h: 'Какой способ подходит?', type: 'table', p: 'Проверено 2 января 2027 года. Решение принимайте с юристом и бухгалтером после проверки документов.', head: ['Способ', 'Когда подходит', 'Срок', 'На что обратить внимание'], rows: [
          ['Исправить и продолжить', 'Планируете снова работать в России', 'Зависит от нарушений', 'Нужно закрыть прошлую отчётность и штрафы'],
          ['Продать долю', 'Есть покупатель на компанию', 'Обычно несколько недель', 'Сделка у нотариуса; ответственность за прошлое может сохраниться'],
          ['Упрощённая ликвидация', 'Малое предприятие без долгов и НДС', 'Около 3,5 месяца', 'Подписывают все участники'],
          ['Обычная ликвидация', 'Компания может рассчитаться с долгами', 'Обычно 6–12 месяцев', 'Публикация для кредиторов и балансы'],
          ['Банкротство', 'Долгов больше, чем имущества', 'Зависит от дела', 'Судебная процедура, юрист нужен сразу'] ] },
        { h: 'Условия упрощённой ликвидации', type: 'list', p: 'Все условия должны выполняться с подачи заявления и до исключения из реестра.', items: [
          ['Реестр МСП', 'Компания состоит в реестре малого и среднего бизнеса. Если участник — крупная иностранная фирма, её там может не быть, проверьте заранее.'],
          ['Без НДС', 'Компания не платит НДС или освобождена от него.'],
          ['Без долгов', 'Расчёты с бюджетом, работниками и поставщиками закрыты.'],
          ['Без недвижимости и транспорта', 'За компанией не числятся здания, земля и автомобили.'],
          ['Без отметок в ЕГРЮЛ', 'Нет записи о недостоверности адреса или директора.'],
          ['Единогласное решение', 'Решение принимают и заявление подписывают все участники.'] ] },
        { h: 'Этапы обычной ликвидации', type: 'steps', items: [
          ['Примите решение', 'Участники решают закрыть компанию и назначают ликвидатора. Налоговую уведомляют в течение 3 рабочих дней.'],
          ['Сообщите кредиторам', 'Публикуется официальное сообщение. На требования даётся не менее двух месяцев.'],
          ['Завершите договоры', 'Трудовые договоры, аренда, склад, лицензии на товарный знак.'],
          ['Погасите долги', 'Составляется промежуточный баланс, выплачиваются налоги, зарплаты и долги поставщикам.'],
          ['Распределите остаток', 'Остаток получают участники. Налог рассчитайте до перевода за рубеж.'],
          ['Завершите регистрацию', 'Подаются итоговый баланс и заявление. Процедура закончена, когда запись появилась в ЕГРЮЛ.'] ] },
        { h: 'Что будет, если бросить компанию?', type: 'table', head: ['Ситуация', 'Последствие'], rows: [
          ['12 месяцев без отчётности и операций по счёту', 'Налоговая может исключить компанию из реестра'],
          ['Запись о недостоверности в ЕГРЮЛ', 'Если она держится более 6 месяцев, компанию могут исключить'],
          ['Исключение с долгом перед бюджетом', 'Директору и участнику с долей от 50% могут 3 года отказывать в регистрации новых компаний'],
          ['Долг перед кредитором', 'При недобросовестности или неосмотрительности кредитор может взыскать долг лично с руководителя и участника'],
          ['Несданная отчётность', 'До исключения копятся штрафы и возможна блокировка счёта'] ] },
        { h: 'Как проверить оставленную компанию?', type: 'steps', items: [
          ['Возьмите выписку из ЕГРЮЛ', 'По ИНН её бесплатно выдаёт сайт ФНС. В ней видны отметки и решение о предстоящем исключении.'],
          ['Запросите данные о налогах', 'Нужен список долгов, штрафов и несданных отчётов.'],
          ['Проверьте счёт', 'Открыт ли он, заблокирован ли, есть ли остаток.'],
          ['Проверьте директора', 'Срок полномочий, разрешение на работу, электронная подпись.'],
          ['Действуйте быстро, если решение уже принято', 'Возражения подают в течение трёх месяцев.'] ] },
        { h: 'Что готовит учредитель из Турции?', type: 'text', p: ['Обычно нужны решение, паспорт или выписка турецкой компании и доверенность на представителя в России. На турецкие документы ставят апостиль, затем в России делают [[bizinterp|нотариальный перевод]]. Не всё можно подписать по доверенности, поэтому заранее уточните у нотариуса.', 'Мы собираем сведения, организуем документы и перевод и держим связь с турецкой стороной. Юридическую часть ведёт юрист, балансы и отчётность — бухгалтер. Если планируете новую структуру, посмотрите страницу о [[company|регистрации компании]].'] },
      ],
      faq: [['Сколько длится ликвидация ООО?', 'Около 3,5 месяца, если малое предприятие подходит под упрощённый порядок. Обычная ликвидация чаще занимает 6–12 месяцев; долги, проверка или несданные отчёты удлиняют срок.'], ['Нужно ли учредителю приезжать в Россию?', 'Не всегда. Многое можно сделать по доверенности, но требования к подписям зависят от способа. Сначала определяем, какие подписи нужны.'], ['Компания не работает. Нужно ли сдавать отчётность?', 'Пока компания есть в реестре, обязанность вести учёт и отчитываться сохраняется. Состав отчётов определит бухгалтер.'], ['Если налоговая исключит компанию, долги исчезнут?', 'Нет. При определённых условиях кредитор может предъявить иск руководителю и участнику. Исключение с налоговым долгом может на три года закрыть регистрацию новых компаний.'], ['Снимает ли продажа доли ответственность?', 'Автоматически нет: за прошлый период она может сохраниться. До сделки письменно зафиксируйте долги и отчётность.'], ['Можно ли снова работать через эту компанию?', 'Часто да, если её не исключили из реестра. Нужно исправить отчётность, адрес, данные директора и счёт. Сравните расходы с открытием новой компании.']] }),
  },
};
