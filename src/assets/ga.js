// Google Analytics. Nothing is loaded from Google and no cookie is set until the visitor accepts.
(() => {
  const box = document.getElementById('consent'), tag = document.currentScript.dataset, KEY = 'cp_consent';
  const read = () => { try { return localStorage[KEY]; } catch { return undefined; } };
  const write = (v) => { try { localStorage[KEY] = v; } catch {} };
  // Preview and local copies never send data.
  const live = location.hostname.replace(/^www\./, '') === tag.host;
  let on = false;
  function gtag() { window.dataLayer.push(arguments); }
  function start() {
    if (on || !live) return;
    on = true; window.dataLayer = window.dataLayer || [];
    gtag('js', new Date());
    gtag('config', tag.id, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + tag.id; document.head.append(s);
  }
  // Used by the other scripts. Without consent the event is dropped. Never pass personal data.
  window.cpTrack = (event, data = {}) => { if (on) gtag('event', event, { site_lang: document.documentElement.lang, ...data }); };
  function stop() {
    const had = on; window['ga-disable-' + tag.id] = true; on = false;
    for (const c of document.cookie.split('; ')) {
      const n = c.split('=')[0]; if (!/^_ga/.test(n)) continue;
      for (const d of ['', `;domain=${location.hostname}`, `;domain=.${tag.host}`]) document.cookie = `${n}=;path=/;max-age=0${d}`;
    }
    if (had) location.reload();
  }
  if (read() === 'yes') start(); else if (read() !== 'no' && box) box.hidden = false;
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-consent]');
    if (b) {
      const v = b.dataset.consent;
      if (v === 'open') { box.hidden = false; box.querySelector('button').focus(); return; }
      write(v); box.hidden = true; if (v === 'yes') start(); else stop();
      return;
    }
    const a = e.target.closest('a'); if (!a) return;
    if (a.href.startsWith('https://wa.me/')) window.cpTrack('whatsapp_click', { contact: a.dataset.to, topic: a.dataset.topic });
    else if (a.href.startsWith('mailto:')) window.cpTrack('email_click');
    else if (a.href.startsWith('tel:')) window.cpTrack('phone_click');
  });
})();
