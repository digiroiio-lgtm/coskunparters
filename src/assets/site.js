// Header menus: close on outside click or Escape.
const menus = document.querySelectorAll('.drop,.mob');
document.addEventListener('click', (e) => menus.forEach((m) => { if (!m.contains(e.target)) m.open = false; }));
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  menus.forEach((m) => { if (m.open) { m.open = false; m.querySelector('summary').focus(); } });
});

// Enquiry form: composes a message and opens WhatsApp or the email app. Nothing is sent to a server.
const form = document.getElementById('lead');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const err = form.querySelector('.err');
  const bad = [...form.querySelectorAll('[required]')].filter((i) => !i.value.trim());
  form.querySelectorAll('[required]').forEach((i) => i.setAttribute('aria-invalid', bad.includes(i)));
  err.hidden = !bad.length;
  if (bad.length) { err.textContent = form.dataset.required; bad[0].focus(); return; }
  const lines = [...form.querySelectorAll('[data-l]')].filter((i) => i.value.trim()).map((i) => `${i.dataset.l}: ${i.value.trim()}`);
  const text = [form.dataset.intro, '', ...lines].join('\n');
  window.cpTrack?.('contact_form', { method: e.submitter?.value === 'mail' ? 'email' : 'whatsapp' });
  if (e.submitter?.value === 'mail') {
    location.href = `mailto:${form.dataset.mail}?subject=${encodeURIComponent('Coskun Partners – ' + form.topic.value)}&body=${encodeURIComponent(text.replace(/\n/g, '\r\n'))}`;
  } else {
    window.open(`https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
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
