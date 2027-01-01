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
  // Codes from Yandex Webmaster and Google Search Console. Leave empty until you have them.
  yandexVerification: '',
  googleVerification: '',
  // Google Analytics 4 measurement ID. Empty it to remove analytics and the cookie notice from the site.
  ga4: 'G-8PNEZMFHNG',
  indexNowKey: '5f0c7b3e9a1d4c62b8e47a90d3f6112c',
  // Opens the building itself; the old short link (CXs2uB6O) opened a view shifted to the east of Moscow.
  map: 'https://yandex.com/maps/org/park_pobedy/101344541926/',
  postalCode: '121096', geo: [55.737527, 37.505166],
};
