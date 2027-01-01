// Header menus: close on outside click or Escape.
const menus = document.querySelectorAll('.drop,.mob');
document.addEventListener('click', (e) => menus.forEach((m) => { if (!m.contains(e.target)) m.open = false; }));
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  menus.forEach((m) => { if (m.open) { m.open = false; m.querySelector('summary').focus(); } });
});

// Contact form. "Send" posts to Formspree where the page has an address for it (data-fs); the other buttons open WhatsApp or the email app.
const form = document.getElementById('lead');
form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const d = form.dataset, err = form.querySelector('.err'), ok = form.querySelector('.res'), via = e.submitter?.value ?? 'wa', web = via === 'web';
  const all = [...form.querySelectorAll('[required]')], bad = all.filter((i) => (web || !i.hasAttribute('data-web')) && (i.type === 'checkbox' ? !i.checked : !i.value.trim()));
  all.forEach((i) => i.setAttribute('aria-invalid', bad.includes(i)));
  err.hidden = !bad.length; if (ok) ok.hidden = true;
  if (bad.length) { err.textContent = web ? d.requiredWeb : d.required; bad[0].focus(); return; }
  const lines = [...form.querySelectorAll('[data-l]')].filter((i) => i.value.trim()).map((i) => `${i.dataset.l}: ${i.value.trim()}`);
  const text = [d.intro, '', ...lines].join('\n');
  if (web) {
    const b = e.submitter, label = b.textContent, c = form.contact.value.trim(), mail = /^\S+@\S+\.\S+$/.test(c);
    b.disabled = true; b.textContent = d.sending;
    let sent = false;
    try {
      const r = await fetch(d.fs, { method: 'POST', headers: { accept: 'application/json', 'content-type': 'application/json' }, body: JSON.stringify({ _subject: `İletişim formu: ${form.topic.value} – ${form.elements.name.value.trim()}`, _gotcha: form.fax.value, ...(mail ? { email: c } : {}), Form: 'İletişim formu', 'Ad soyad': form.elements.name.value.trim(), Firma: form.company.value.trim(), İletişim: c, Konu: form.topic.value, Mesaj: form.message.value.trim(), Dil: document.documentElement.lang, Sayfa: location.href.split('?')[0] }) });
      sent = r.ok;
    } catch {}
    b.disabled = false; b.textContent = label;
    if (sent) { window.cpTrack?.('contact_form', { method: 'form' }); form.reset(); ok.hidden = false; ok.focus(); } else { err.textContent = d.fail; err.hidden = false; form.querySelector('[value=mail]').hidden = false; }
  } else if (via === 'mail') {
    window.cpTrack?.('contact_form', { method: 'email' });
    location.href = `mailto:${d.mail}?subject=${encodeURIComponent('Coskun Partners – ' + form.topic.value)}&body=${encodeURIComponent(text.replace(/\n/g, '\r\n'))}`;
  } else {
    window.cpTrack?.('contact_form', { method: 'whatsapp' });
    window.open(`https://wa.me/${d.wa}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  }
});

// Mega menu opens on hover with a mouse; click and keyboard work everywhere.
if (matchMedia('(hover:hover) and (min-width:79.91rem)').matches) {
  document.querySelectorAll('.desk .drop').forEach((d) => {
    let t;
    d.addEventListener('mouseenter', () => { clearTimeout(t); document.querySelectorAll('.desk .drop').forEach((x) => { x.open = x === d; }); });
    d.addEventListener('mouseleave', () => { t = setTimeout(() => { d.open = false; }, 220); });
    d.querySelector('summary').addEventListener('click', (e) => { if (e.detail && d.open) e.preventDefault(); });
  });
}

// Delegation planner: turns the choices into a sample plan on the page and a ready message.
const plan = document.getElementById('plan');
plan?.addEventListener('submit', (e) => {
  e.preventDefault();
  const c = JSON.parse(plan.dataset.c), out = document.getElementById('plan-out'), err = plan.querySelector('.err');
  const picked = [...plan.querySelectorAll('[name=s]:checked')].map((i) => c.services[i.value]);
  err.hidden = picked.length > 0; err.textContent = c.none; out.hidden = !picked.length;
  if (!picked.length) return;
  const facts = [[c.org, plan.org.value], [c.sector, plan.sector.value.trim()], [c.size, plan.size.value], [c.support, plan.support.value], [c.when, plan.when.value.trim()]].filter(([, v]) => v);
  const el = (t, x, kids = []) => { const n = document.createElement(t); if (x) n.textContent = x; n.append(...kids); return n; };
  const groups = c.phases.map((h, i) => [h, picked.map((s) => s[i + 1])]);
  const text = [c.hi, '', c.title, ...facts.map(([a, b]) => `${a}: ${b}`), ...groups.flatMap(([h, xs]) => ['', h, ...xs.map((x) => `- ${x}`)])].join('\n');
  const btn = (t, href, cls) => { const a = el('a', t); a.href = href; a.className = 'btn ' + cls; a.rel = 'noopener'; return a; };
  const btns = el('div', '', [btn(c.wa, `https://wa.me/${c.waNo}?text=${encodeURIComponent(text)}`, 'gold'), btn(c.mail, `mailto:${c.to}?subject=${encodeURIComponent(c.title)}&body=${encodeURIComponent(text.replace(/\n/g, '\r\n'))}`, 'dark')]);
  btns.className = 'btns';
  const warn = plan.support.selectedIndex === 0 && c.warn[plan.size.selectedIndex];
  out.replaceChildren(el('h3', c.title), el('p', facts.map(([, v]) => v).join(' · ')), ...(warn ? [el('p', warn)] : []), ...groups.flatMap(([h, xs]) => [el('h4', h), el('ul', '', xs.map((x) => el('li', x)))]), btns, el('p', c.note));
  out.focus();
});

// A link from the question centre opens the matching answer.
const openQ = () => { const d = /^#q\d+$/.test(location.hash) && document.querySelector(location.hash); if (d) { d.open = true; d.scrollIntoView({ block: 'center' }); } };
addEventListener('hashchange', openQ); openQ();

// Question centre search: filters the list on the page, nothing is sent.
const hubq = document.getElementById('hubq');
hubq?.addEventListener('input', () => {
  const lang = document.documentElement.lang, n = (t) => t.toLocaleLowerCase(lang), words = n(hubq.value).split(/\s+/).filter((w) => w.length > 1);
  let hits = 0;
  document.querySelectorAll('.hub-g').forEach((g) => {
    let gh = 0;
    g.querySelectorAll('details').forEach((d) => {
      let dh = 0;
      const title = n(d.querySelector('h3').textContent);
      d.querySelectorAll('li').forEach((li) => { const t = title + ' ' + n(li.textContent), ok = words.every((w) => t.includes(w)); li.hidden = !ok; dh += ok; });
      d.hidden = !dh; d.open = !!words.length && !!dh; gh += dh;
    });
    g.hidden = !gh; hits += gh;
  });
  document.querySelector('.hub-none').hidden = !!hits;
});
