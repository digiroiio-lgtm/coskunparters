// Meeting request: builds a message and opens WhatsApp or the email app. Nothing is sent to or stored on this site.
(() => {
  const f = document.getElementById('meet'), d = f.dataset, err = f.querySelector('.err'), days = f.querySelector('.days');
  // After the fair only the online option stays.
  if (new Date() > new Date(d.last + 'T23:59:59+03:00')) {
    f.querySelector('.over').hidden = false;
    for (const i of days.querySelectorAll('input')) if (i.value === 'Онлайн') i.checked = true; else i.closest('label').remove();
  }
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = Object.fromEntries([...new FormData(f)].map(([k, x]) => [k, x.trim()])), need = ['name', 'company', 'contact'].map((n) => f.elements[n]), bad = need.filter((i) => !i.value.trim());
    need.forEach((i) => i.setAttribute('aria-invalid', bad.includes(i))); days.classList.toggle('bad', !v.day); err.hidden = !!v.day && !bad.length;
    if (!err.hidden) { (v.day ? bad[0] : days.querySelector('input')).focus(); return; }
    const text = ['Здравствуйте! Хочу встретиться с AVAR Kompozit на Wire Russia 2027.', '', `День: ${v.day}`, `Время: ${v.time}`, `Тема: ${v.topic}`, v.machine && `Машина: ${v.machine}`, `Имя: ${v.name}`, `Компания: ${v.company}`, `Контакт: ${v.contact}`, v.note && `Вопрос: ${v.note}`].filter((x, i) => x || i === 1).join('\n');
    const mail = e.submitter?.value === 'mail';
    window.cpTrack?.('meeting_request', { method: mail ? 'email' : 'whatsapp', client: 'avar' });
    if (mail) location.href = `mailto:${d.mail}?cc=${d.cc}&subject=${encodeURIComponent(`AVAR, Wire Russia: ${v.day}, ${v.company}`)}&body=${encodeURIComponent(text.replace(/\n/g, '\r\n'))}`;
    else window.open(`https://wa.me/${d.wa}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });
  const s = document.querySelector('.stick');
  if ('IntersectionObserver' in window) new IntersectionObserver(([x]) => s.classList.toggle('off', x.isIntersecting)).observe(f);
})();
