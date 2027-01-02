// Question centre: one page listing every question on the site by topic. Answers stay on their own pages.
const p = (slug, nav, title, desc, h1, lead, ui, names) => ({ slug, nav, short: nav, title, desc, h1, lead, hub: ui, names, sections: [], faq: [] });
// Topic -> pages whose questions are listed. Order matters.
export const hubGroups = {
  company: ['company', 'permit', 'gDocs', 'gTax', 'gProfit', 'gClose', 'invest'],
  export: ['consulting', 'packages', 'strategy', 'gExport', 'gCustoms', 'gPay', 'gTry', 'b2b', 'gFind'],
  docs: ['cert', 'gEac', 'sgr', 'gSgr', 'znak', 'gZnak', 'gMark', 'gBrand'],
  online: ['warehouse', 'gMarket', 'gCross'],
  fairs: ['fairs', 'refs', 'stand', 'interp', 'bizinterp', 'dmc', 'gVisa', 'calendar', 'mosbuild', 'worldfood'],
  delegation: ['heyet', 'visit', 'urge', 'heyetcal', 'gSupport'],
  import: ['gImport', 'gIndia'],
};
export default {
  tr: p('sss', 'Sık sorulan sorular', 'Rusya ile Ticaret: Sık Sorulan Sorular | Coskun Partners', 'Rusya’da şirket, ihracat, gümrük, EAC belgesi, Chestny Znak, online satış, fuar ve vize hakkında en çok sorulan sorular, konu başlığına göre.', 'Rusya ile iş yapmak: sık sorulan sorular', 'Sorunuzu yazın veya konusunu seçin. Her soru, ayrıntılı yanıtın bulunduğu sayfaya götürür.',
    { search: 'Soru arayın', ph: 'Örnek: gümrük, e-vize, komisyon', none: 'Bu kelimeyle soru bulamadık. WhatsApp’tan bize yazın.', count: 'soru' },
    { company: 'Şirket ve vergi', export: 'İhracat, gümrük ve ödeme', docs: 'Belge, etiket ve marka', online: 'Online satış ve depo', fairs: 'Fuar, vize ve seyahat', delegation: 'Heyet ve devlet destekleri', import: 'Rusya’dan ithalat ve diğer ülkeler' }),
  en: p('faq', 'Questions and answers', 'Doing Business With Russia: FAQ | Coskun Partners', 'Common questions about company formation, export, customs, EAC, Chestny Znak, online sales, trade fairs and visas for Russia, arranged by topic.', 'Doing business with Russia: frequently asked questions', 'Type your question or choose a topic. Each question opens the page with the full answer.',
    { search: 'Search questions', ph: 'For example: customs, e-visa, commission', none: 'No question found for this word. Write to us on WhatsApp.', count: 'questions' },
    { company: 'Company and tax', export: 'Export, customs and payment', docs: 'Certificates, labels and trademarks', online: 'Online sales and storage', fairs: 'Fairs, visas and travel', delegation: 'Delegations and export support', import: 'Import from Russia and other countries' }),
  ru: p('voprosy-i-otvety', 'Вопросы и ответы', 'Торговля с Турцией и Россией: вопросы и ответы | Coskun', 'Частые вопросы о регистрации компании, импорте из Турции, таможне, ЕАС, маркировке, маркетплейсах, выставках и визах. Ответы по темам.', 'Бизнес с Турцией и Россией: вопросы и ответы', 'Введите слово или выберите тему. Вопрос откроет страницу с подробным ответом.',
    { search: 'Поиск по вопросам', ph: 'Например: таможня, виза, комиссия', none: 'По этому слову вопросов нет. Напишите нам в WhatsApp.', count: 'вопр.' },
    { company: 'Компания и налоги', export: 'Импорт, таможня и оплата', docs: 'Документы, маркировка и бренд', online: 'Маркетплейсы и склад', fairs: 'Выставки, визы и поездки', delegation: 'Делегации и поддержка экспорта', import: 'Экспорт в Турцию и другие страны' }),
};
