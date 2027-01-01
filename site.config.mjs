// Business details used across the whole site. Change them here once.
export default {
  // Main domain. Every address (canonical, hreflang, sitemap, llms.txt, schema) is built from this line.
  url: process.env.SITE_URL || 'https://coskunpartnersglobal.com',
  // Language shown to search engines for visitors whose language we do not have.
  defaultLang: 'en',
  brand: 'Coskun Partners',
  // Who receives WhatsApp messages and calls from each language. Change the rule here only.
  route: { tr: 'bora', en: 'bora', ru: 'ismet' },
  people: { bora: { phone: ['+905327939822', '+90 532 793 98 22'], email: 'bora@coskunpartners.com.tr' }, ismet: { phone: ['+79255894397', '+7 925 589 43 97'], email: 'ismet@coskunpartners.com.tr' } },
  // Where the forms go. `langs`: languages whose forms are sent to Formspree (servers in the USA).
  // Russian is left out on purpose: Russian law wants personal data of its citizens stored in Russia first.
  // Add 'ru' only after the client's lawyer approves. Without Formspree a form offers WhatsApp and email.
  formspree: { url: 'https://formspree.io/f/myejvqzk', langs: ['tr', 'en'] },
  // true = forms use our own /api/ and database instead, for every language without Formspree. Needs docs/KURULUM.md.
  formApi: false,
  // Codes from Yandex Webmaster and Google Search Console. Leave empty until you have them.
  yandexVerification: 'ba0f51af2fc8782c',
  googleVerification: '',
  // Google Analytics 4 measurement ID. Empty it to remove analytics and the cookie notice from the site.
  ga4: 'G-8PNEZMFHNG',
  // Google runs on these languages only. Russian pages use Yandex Metrica alone until a Russian lawyer confirms.
  ga4Langs: ['tr', 'en'],
  // Yandex Metrica counter number. Runs under the same cookie consent; empty it to remove the counter.
  metrika: '116749719',
  indexNowKey: '5f0c7b3e9a1d4c62b8e47a90d3f6112c',
  // Opens the building itself; the old short link (CXs2uB6O) opened a view shifted to the east of Moscow.
  map: 'https://yandex.com/maps/org/park_pobedy/101344541926/',
  postalCode: '121096', geo: [55.737527, 37.505166],
};
