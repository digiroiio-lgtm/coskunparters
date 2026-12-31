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
  if (e.submitter?.value === 'mail') {
    location.href = `mailto:${form.dataset.mail}?subject=${encodeURIComponent('Coskun Partners – ' + form.topic.value)}&body=${encodeURIComponent(text.replace(/\n/g, '\r\n'))}`;
  } else {
    window.open(`https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  }
});

// Mega menu opens on hover with a mouse; click and keyboard work everywhere.
if (matchMedia('(hover:hover) and (min-width:78.01rem)').matches) {
  document.querySelectorAll('.desk .drop').forEach((d) => {
    let t;
    d.addEventListener('mouseenter', () => { clearTimeout(t); document.querySelectorAll('.desk .drop').forEach((x) => { x.open = x === d; }); });
    d.addEventListener('mouseleave', () => { t = setTimeout(() => { d.open = false; }, 220); });
    d.querySelector('summary').addEventListener('click', (e) => { if (e.detail && d.open) e.preventDefault(); });
  });
}
