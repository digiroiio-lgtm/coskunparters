// Google Analytics and Yandex Metrica. Nothing is loaded from either and no cookie is set until the visitor accepts.
(() => {
  const box = document.getElementById('consent'), tag = document.currentScript.dataset, KEY = 'cp_consent';
  const read = () => { try { return localStorage[KEY]; } catch { return undefined; } };
  const write = (v) => { try { localStorage[KEY] = v; } catch {} };
  // Preview and local copies never send data.
  const live = location.hostname.replace(/^www\./, '') === tag.host;
  // 'yes2' = Google and Yandex, 'ym' = Yandex only (pages without Google), 'yes' = Google only, from before Yandex.
  // A page starts only when the stored answer covers everything it loads; otherwise it asks again. 'no' covers all.
  const YES = !tag.ym ? 'yes' : tag.id ? 'yes2' : 'ym';
  const agreed = (v) => v === YES || v === 'yes2';
  let on = false;
  function gtag() { window.dataLayer.push(arguments); }
  function start() {
    if (on || !live) return;
    on = true; if (tag.id) google(); if (tag.ym) yandex();
  }
  function google() {
    window.dataLayer = window.dataLayer || [];
    gtag('js', new Date());
    gtag('config', tag.id, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + tag.id; document.head.append(s);
  }
  // Link tracking stays off: a WhatsApp address can hold what a visitor typed. Goals below count those clicks instead.
  function yandex() {
    window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); }; window.ym.l = Date.now();
    const s = document.createElement('script');
    s.async = true; s.src = 'https://mc.yandex.ru/metrika/tag.js?id=' + tag.ym; document.head.append(s);
    window.ym(+tag.ym, 'init', { ssr: true, clickmap: true, accurateTrackBounce: true, trackLinks: false, webvisor: false, referrer: document.referrer, url: location.href });
  }
  // Used by the other scripts. Without consent the event is dropped. Never pass personal data.
  window.cpTrack = (event, data = {}) => { if (!on) return; const d = { site_lang: document.documentElement.lang, ...data }; if (tag.id) gtag('event', event, d); if (tag.ym) window.ym(+tag.ym, 'reachGoal', event, d); };
  function stop() {
    const had = on; window['ga-disable-' + tag.id] = true; on = false;
    for (const c of document.cookie.split('; ')) {
      const n = c.split('=')[0]; if (!/^_(ga|ym)/.test(n)) continue;
      for (const d of ['', `;domain=${location.hostname}`, `;domain=.${tag.host}`]) document.cookie = `${n}=;path=/;max-age=0${d}`;
    }
    try { for (const k of Object.keys(localStorage)) if (k.startsWith('_ym')) localStorage.removeItem(k); } catch {}
    if (had) location.reload();
  }
  if (agreed(read())) start(); else if (read() !== 'no' && box) box.hidden = false;
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-consent]');
    if (b) {
      const v = b.dataset.consent;
      if (v === 'open') { box.hidden = false; box.querySelector('button').focus(); return; }
      write(v !== 'yes' ? v : agreed(read()) ? read() : YES); box.hidden = true; if (v === 'yes') start(); else stop();
      return;
    }
    const a = e.target.closest('a'); if (!a) return;
    if (a.href.startsWith('https://wa.me/')) window.cpTrack('whatsapp_click', { contact: a.dataset.to, topic: a.dataset.topic });
    else if (a.href.startsWith('mailto:')) window.cpTrack('email_click');
    else if (a.href.startsWith('tel:')) window.cpTrack('phone_click');
  });
})();
