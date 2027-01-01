// Temporary one-page site for a client at a trade fair. Russian only, noindex, not in the menu or sitemap.
// Fair data: wire-russia.ru, checked 1 January 2027. Product facts: avarkompozit.com.tr. Remove this page after the fair.
export const lp = {
  path: 'ru/lp-avarkompozit', last: '2027-01-28', mail: 'ismet@coskunpartners.com.tr', cc: 'export@avarkompozit.com.tr',
  title: 'AVAR Kompozit на Wire Russia 2027: запись на встречу',
  desc: 'Запишитесь на встречу с AVAR Kompozit на выставке Wire Russia, 26–28 января 2027 года, ВДНХ ЭКСПО: карбоновые роторные дуги и детали для крутильных машин.',
};
const days = [['26 января', 'вторник'], ['27 января', 'среда'], ['28 января', 'четверг']];
const products = [
  ['bows', 'Карбоновые роторные дуги', 'Для машин пучковой скрутки, с роликами, керамикой или втулками.', [480, 480]],
  ['roller', 'Ролики и держатели', 'Направляющие узлы для дуг и линий скрутки.', [480, 480]],
  ['ceramic', 'Керамические направляющие', 'Вставки разной формы под сечение проволоки.', [480, 480]],
  ['rings', 'Никелированные кольца и ленты', 'Расходные детали для волочильных машин.', [236, 356]],
];
const brands = ['NIEHOFF', 'SAMP', 'SETIC', 'LESMO', 'NORTHAMPTON', 'KINREI', 'CORTINOVIS', 'KABMAK', 'AYMAK', 'NOVA', 'PRATECH', 'CABELLA'];
const why = [['Меньше вес', 'Карбоновая дуга легче традиционной.'], ['Меньше энергии', 'Обтекаемая форма снижает потери на вращение.'], ['Выше обороты', 'Конструкция позволяет поднять скорость машины, если это допускает её изготовитель.'], ['Стойкость', 'Материал не боится коррозии и рассчитан на долгую работу.']];
const opt = (xs) => xs.map((x) => `<option>${x}</option>`).join('');

export function render({ cfg, css, js, ga }) {
  const url = `${cfg.url}/${lp.path}/`, wa = cfg.people.ismet.phone[0].slice(1), tel = cfg.people.ismet.phone;
  const img = (n, alt, [w, h], more = 'loading="lazy"') => `<img src="/assets/img/lp-avar-${n}.webp" width="${w}" height="${h}" alt="${alt}" ${more} decoding="async">`;
  return `<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${lp.title}</title><meta name="description" content="${lp.desc}"><meta name="robots" content="noindex,nofollow">
<link rel="canonical" href="${url}"><meta property="og:type" content="website"><meta property="og:title" content="${lp.title}"><meta property="og:description" content="${lp.desc}"><meta property="og:url" content="${url}"><meta property="og:image" content="${cfg.url}/assets/img/lp-avar-hero.webp">
<meta name="theme-color" content="#2b2a29"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/assets/lp-avar.css?v=${css}">
<script src="/assets/ga.js?v=${ga}" data-id="" data-ym="${cfg.metrika}" data-host="${new URL(cfg.url).hostname}" defer></script><script src="/assets/lp-avar.js?v=${js}" defer></script></head>
<body><header><div class="w"><a class="logo" href="https://www.avarkompozit.com.tr/" rel="noopener">${img('logo', 'AVAR Kompozit', [360, 126], '')}</a><p>Встречи в Москве организует <a href="/ru/">Coskun Partners</a></p></div></header>
<main>
<section class="hero"><picture><source media="(max-width:48rem)" srcset="/assets/img/lp-avar-hero-m.webp">${img('hero', 'Роторная дуга в крутильной машине', [1920, 600], 'fetchpriority="high"')}</picture>
<div class="w top"><div class="say"><h1>Встреча с AVAR Kompozit на Wire Russia 2027</h1><p class="lead">Карбоновые роторные дуги и детали для крутильных и волочильных машин от производителя из Турции. Выберите день и тему, время согласуем с вами.</p>
<dl><div><dt>Когда</dt><dd>26–28 января 2027</dd></div><div><dt>Где</dt><dd>Москва, ВДНХ ЭКСПО, павильон 69</dd></div><div><dt>Язык встречи</dt><dd>русский, турецкий</dd></div></dl></div>
<form id="meet" novalidate data-wa="${wa}" data-mail="${lp.mail}" data-cc="${lp.cc}" data-last="${lp.last}"><h2>Записаться на встречу</h2><p class="over" hidden>Выставка завершена. Оставьте запрос, и мы предложим онлайн-встречу.</p>
<fieldset class="days"><legend>День</legend>${days.map(([d, n], i) => `<label><input type="radio" name="day" value="${d}"${i ? '' : ' required'}><span><b>${d}</b>${n}</span></label>`).join('')}<label><input type="radio" name="day" value="Онлайн"><span><b>Онлайн</b>не приеду</span></label></fieldset>
<div class="two"><label>Удобное время<select name="time">${opt(['Любое', 'Утро', 'Середина дня', 'Вторая половина дня'])}</select></label><label>Тема<select name="topic">${opt(['Роторные дуги', 'Ролики и держатели', 'Керамические направляющие', 'Кольца и ленты для волочения', 'Дистрибуция в России', 'Другое'])}</select></label></div>
<label>Машина и модель, если знаете<input name="machine" placeholder="Например, NIEHOFF D631" autocomplete="off"></label>
<div class="two"><label>Имя<input name="name" autocomplete="name" required></label><label>Компания<input name="company" autocomplete="organization" required></label></div>
<label>Телефон или e-mail<input name="contact" required></label>
<label>Вопрос или задача<textarea name="note" rows="2"></textarea></label>
<p class="err" role="alert" hidden>Выберите день и заполните имя, компанию и контакт.</p>
<div class="go"><button value="wa">Отправить в WhatsApp</button><button value="mail" class="alt">Отправить по e-mail</button></div>
<p class="fine">Сайт не сохраняет данные: откроется ваше приложение с готовым сообщением. Его получит Coskun Partners и передаст AVAR Kompozit. <a href="/ru/konfidencialnost/">Конфиденциальность</a></p></form></div></section>
<section class="w"><h2>Что можно обсудить и заказать</h2><ul class="prod">${products.map(([n, t, p, s]) => `<li><div>${img(n, t, s)}</div><h3>${t}</h3><p>${p}</p></li>`).join('')}</ul></section>
<section class="why"><div class="w">${img('carbon', 'Карбоновая ткань и готовые роторные дуги', [700, 400])}<div><h2>Почему карбон</h2><dl>${why.map(([t, p]) => `<div><dt>${t}</dt><dd>${p}</dd></div>`).join('')}</dl><p class="fine">По данным производителя. Эффект зависит от машины и режима работы.</p></div></div></section>
<section class="w fit"><h2>Детали для машин этих марок</h2><ul class="brands">${brands.map((b) => `<li>${b}</li>`).join('')}</ul><p>Нет вашей марки? Возьмите на встречу чертёж, фото или старую деталь. Название и модель можно указать в форме.</p><p class="fine">Названия марок принадлежат их владельцам и указаны только для подбора деталей. AVAR Kompozit не представляет этих производителей.</p></section>
<section class="next"><div class="w"><h2>Что будет после заявки</h2><ol><li><b>Мы ответим</b>и согласуем точное время и место на выставке.</li><li><b>Вы пришлёте данные</b>о машине: модель, размеры, фото детали.</li><li><b>На встрече</b>обсудите решение, срок и цену с командой AVAR.</li></ol><a class="btn" href="#meet">Выбрать день</a></div></section>
</main>
<footer><div class="w"><div><b>AVAR Kompozit</b><p>Свободная экономическая зона Антальи, Турция. В кабельной отрасли с 2002 года.</p><a href="https://www.avarkompozit.com.tr/" rel="noopener">avarkompozit.com.tr</a></div><div><b>Запись и вопросы в Москве</b><p>Исмет Джошкун, Coskun Partners</p><a href="tel:${tel[0]}">${tel[1]}</a><a href="mailto:${lp.mail}">${lp.mail}</a></div><p class="fine">Даты и место: <a href="https://wire-russia.ru/" rel="noopener">wire-russia.ru</a>, проверено 1 января 2027 года. Wire Russia — название выставки её организатора. <button type="button" data-consent="open">Настройки cookie</button></p></div></footer>
<a class="stick" href="#meet">Записаться на встречу</a>
<section id="consent" aria-label="Настройки cookie" hidden><p>Мы хотели бы использовать cookie Яндекс Метрики, чтобы понимать, как используется страница. Они работают только с вашего согласия. <a href="/ru/konfidencialnost/">Конфиденциальность</a></p><div><button type="button" data-consent="no">Отклонить</button><button type="button" data-consent="yes">Принять</button></div></section>
</body></html>`;
}
