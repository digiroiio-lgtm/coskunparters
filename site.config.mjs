// Business details used across the whole site. Change them here once.
export default {
  // Main domain. Every address (canonical, hreflang, sitemap, llms.txt, schema) is built from this line.
  url: process.env.SITE_URL || 'https://coskunpartnersglobal.com',
  // Language shown to search engines for visitors whose language we do not have.
  defaultLang: 'en',
  brand: 'Coskun Partners',
  whatsapp: '905327939822',
  phones: { tr: ['+905327939822', '+90 532 793 98 22'], ru: ['+79255894397', '+7 925 589 43 97'] },
  emails: ['bora@coskunpartners.com.tr', 'ismet@coskunpartners.com.tr'],
  // Codes from Yandex Webmaster and Google Search Console. Leave empty until you have them.
  yandexVerification: '',
  googleVerification: '',
  indexNowKey: '5f0c7b3e9a1d4c62b8e47a90d3f6112c',
  // Opens the building itself; the old short link (CXs2uB6O) opened a view shifted to the east of Moscow.
  map: 'https://yandex.com/maps/org/park_pobedy/101344541926/',
  postalCode: '121096', geo: [55.737527, 37.505166],
};
