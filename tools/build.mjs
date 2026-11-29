// Генератор страниц Solar.kg: catalog.html, models/<id>.html и общие блоки (навигация, форма, подвал)
// на index.html. Сайт по-прежнему статический: готовые HTML лежат в репозитории, этот скрипт нужен
// только когда меняются data/products.json, фото или общие блоки.
//   node tools/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'data/products.json'), 'utf8'));
const products = data.products;

// Контакт владельца: WhatsApp.
const WA = '996551884455';
const WA_URL = `https://wa.me/${WA}`;
const WA_SHOWN = '+996 551 88 44 55';

// ---------- линейки ----------
const LINES = {
  home: { id: 'home', word: 'Для дома', short: 'Дом', noun: 'Накопитель для дома', h2: 'Накопители для дома',
          load: 1000, loadWord: '1 кВт', menu: 'От 10 до 30 кВт·ч на весь дом' },
  balcony: { id: 'balcony', word: 'Для балкона', short: 'Балкон', noun: 'Батарея для балкона', h2: 'Батареи для балкона и квартиры',
          load: 500, loadWord: '500 Вт', menu: 'Включаются в обычную розетку' },
  camping: { id: 'camp', word: 'Для кемпинга', short: 'Кемпинг', noun: 'Станция для кемпинга и дачи', h2: 'Станции для кемпинга и дачи',
          load: 100, loadWord: '100 Вт', menu: 'Переносные, с розетками на корпусе' },
};

// ---------- фото: что есть в img/ ----------
const PHOTOS = {
  'v6000': [['v6000-1.webp', 'Напольный накопитель Marstek V6000 с чёрной стеклянной панелью'],
            ['v6000-4.webp', 'Marstek V6000 сбоку: стеклянная панель и алюминиевый корпус'],
            ['v6000-2.webp', 'Marstek V6000 спереди на регулируемых ножках']],
  'venus-x': [['venus-x-1.webp', 'Накопитель Marstek VENUS X: чёрная панель и серебристый торец']],
  'mars-i-se': [['mars-i-se-1.webp', 'Накопитель Marstek MARS I SE: высокий корпус с чёрной стеклянной панелью']],
  'venus-g': [['venus-g-1.webp', 'Модульная система Marstek VENUS G из нескольких блоков']],
  'venus-e-mini': [['venus-e-mini-2.webp', 'Настенная батарея Marstek VENUS E Mini']],
  'venus-e-4': [['venus-e-4-1.webp', 'Батарея Marstek VENUS E 4.0 с дисплеем на чёрной панели']],
  'venus-e-max': [['venus-e-max-1.webp', 'Настенный накопитель Marstek VENUS E Max'],
                  ['venus-e-max-3.webp', 'Marstek VENUS E Max вполоборота: стекло и серебристый торец']],
  'venus-e-gen3': [['venus-e-gen3-2.webp', 'Накопитель Marstek VENUS E GEN 3.0 на ножках']],
  'venus-d': [['venus-d-1.webp', 'Marstek VENUS D: два штабеля из батарейных блоков']],
  'jupiter-c-plus': [['jupiter-c-plus-1.webp', 'Marstek JUPITER C Plus из трёх блоков с экраном']],
  'm2200': [['m2200-4.webp', 'Переносная станция Marstek MERCURY M2200 с ручками'],
            ['m2200-3.webp', 'Marstek MERCURY M2200 с торца: четыре розетки и два вентилятора'],
            ['m2200-2.webp', 'Marstek MERCURY M2200: белый корпус, экран и разъёмы сбоку']],
  'm1200': [['m1200-2.webp', 'Marstek MERCURY M1200 с двумя розетками на торце']],
  'v500': [['v500-1.webp', 'Солнечный генератор Marstek V500 в чёрном корпусе'],
           ['v500-4.webp', 'Солнечный генератор Marstek V500 с радиатором и разъёмами']],
};
// три кадра на страницу модели; если фото меньше трёх, кадры повторяются (договорились до новых фото)
const frames = (id) => { const p = PHOTOS[id]; return [p[0], p[1 % p.length], p[2 % p.length]]; };

// ---------- числа ----------
const num = (s) => parseFloat(String(s).replace(/\s/g, '').replace(',', '.'));
function capWh(p) { // ёмкость в Вт·ч и признак «до»
  if (!p.capacity) return null;
  const m = p.capacity.match(/([\d\s,]+)\s*(кВт·ч|Вт·ч)/);
  const v = num(m[1]) * (m[2] === 'кВт·ч' ? 1000 : 1);
  return { wh: v, upTo: /^до/.test(p.capacity) };
}
function powW(p) { // наибольшая мощность выхода в Вт
  const all = [...p.power.matchAll(/([\d\s,]+?)\s*(кВт|Вт)(?!·)/g)].map((m) => num(m[1]) * (m[2] === 'кВт' ? 1000 : 1));
  const ors = p.power.match(/([\d,]+)\s*или\s*([\d,]+)\s*кВт/);
  if (ors) return Math.max(num(ors[1]), num(ors[2])) * 1000;
  return Math.max(...all);
}
const plural = (n, a, b, c) => { const m10 = n % 10, m100 = n % 100; if (m10 === 1 && m100 !== 11) return a; if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return b; return c; };
function hoursText(wh, load, upTo) {
  const h = wh / load;
  const n = h >= 1 ? Math.round(h) : null;
  if (n === null) return `около ${Math.round(h * 60)} минут`;
  return `${upTo ? 'до' : 'около'} ${n.toLocaleString('ru-RU')} ${plural(n, 'часа', 'часов', 'часов')}`.replace('около 1 часа', 'около часа');
}
const hoursWord = (wh, load, upTo) => hoursText(wh, load, upTo).replace(/^(\S+) /, (m, w) => (w === 'около' ? 'Около ' : 'До '));

// одна строка пользы для карточки каталога
function benefit(p) {
  const L = LINES[p.line]; const c = capWh(p);
  if (!c) return `Держит нагрузку ${p.power.replace(/^до /, 'до ')}. Ёмкость уточним по запросу.`;
  return `${hoursWord(c.wh, L.load, c.upTo)} при нагрузке ${L.loadWord}.`;
}

// ---------- общие блоки ----------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const arrow = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';

function head({ pre, title, desc, moment }) {
  return `<!doctype html>
<html lang="ru" data-type="product" data-radius="soft" data-buttons="solid" data-motion>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${pre}share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${pre}favicon.svg" type="image/svg+xml">
<meta name="theme-color" content="#eeeeeb">
<meta name="site-kind" content="tech">
<meta name="page-type" content="product">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400..700&family=Geist+Mono:wght@400..500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${pre}assets/system.css">
<link rel="stylesheet" href="${pre}assets/ui/cards.css">
<link rel="stylesheet" href="${pre}assets/motion/motion.css">
<link rel="stylesheet" href="${pre}assets/backgrounds/backgrounds.css">
<link rel="stylesheet" href="${pre}assets/layout/layout.css">
<link rel="stylesheet" href="${pre}assets/icons/icon.css">
<link rel="stylesheet" href="${pre}site.css">
<style>
:root {
  --p-bg: #eeeeeb; --p-surface: #e1e1dd; --p-ink: #1c1d1f; --p-muted: #5c5e62;
  --p-accent: #c2501b; --p-accent-ink: #ffffff; --p-action: #c2501b; --p-action-ink: #ffffff;
  --p-inv-bg: #1c1d1f; --p-inv-surface: #28292b; --p-inv-ink: #eeeeeb; --p-inv-muted: #969796;
  --p-inv-accent: #c2501b; --p-inv-accent-ink: #ffffff; --p-inv-action: #c2501b; --p-inv-action-ink: #ffffff;
  --font-display: "Geist", system-ui, sans-serif;
  --font-text: "Geist", system-ui, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 500;
  --display-tracking: -0.035em;
  --display-tracking-xl: -0.045em;
}
</style>

<script>document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)</script>
<script>document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)</script>
<link rel="modulepreload" href="${pre}assets/moments/moments.js">
<link rel="modulepreload" href="${pre}assets/moments/lib.js">
<link rel="modulepreload" href="${pre}assets/moments/${moment}/moment.js">
</head>`;
}

function nav({ pre, current, action = ['#request', 'Запросить цену'] }) {
  const cards = Object.values(LINES).map((L) => {
    const first = products.find((p) => LINES[p.line] === L);
    const [img] = PHOTOS[first.id][0];
    const n = products.filter((p) => LINES[p.line] === L).length;
    return `            <a class="menu-card span-4" href="${pre}catalog.html#${L.id}">
              <div class="panel"><img class="frame__img" src="${pre}img/${img}" alt="" loading="lazy"></div>
              <span class="t-card">${L.word}: ${n} ${plural(n, 'модель', 'модели', 'моделей')}</span>
              <span class="t-small muted">${L.menu}</span>
            </a>`;
  }).join('\n');
  const cur = (k) => (current === k ? ' aria-current="page"' : '');
  return `<!-- @nav: общий блок, пишет tools/build.mjs -->
<header class="nav">
  <div class="wrap nav__bar">
    <a class="skip-link" href="#top">Перейти к содержанию</a>
    <a class="nav__logo" href="${pre}index.html"><span class="mark" data-mark="arc" aria-hidden="true"></span>Solar.kg</a>
    <nav class="nav__links" aria-label="Основное меню">
      <div class="nav__item"><a class="nav__link" href="${pre}index.html"${cur('home')}>Главная</a></div>
      <div class="nav__item">
        <a class="nav__link" href="${pre}catalog.html"${cur('catalog')}>Каталог <svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
        <div class="nav__menu">
          <div class="wrap grid">
${cards}
          </div>
        </div>
      </div>
      <div class="nav__item"><a class="nav__link" href="${current === 'index' ? '' : pre + 'index.html'}#podbor">Подбор</a></div>
      <div class="nav__item"><a class="nav__link" href="#contact">Контакты</a></div>
    </nav>
    <div class="nav__actions">
      <a class="btn btn--primary" href="${action[0]}">${action[1]}</a>
    </div>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-label="Меню">
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>
  </div>
</header>
<!-- /@nav -->`;
}

// форма заявки: собирает сообщение и открывает WhatsApp владельца (site.js)
function requestSection({ pre, model = '', img, alt, lead, wide = false }) {
  return `<!-- @request: общий блок, пишет tools/build.mjs -->
  <section class="section" id="request" aria-labelledby="request-h" style="--h:1">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="${wide ? 'span-7' : 'span-6'} stack-4">
          <h2 id="request-h">Заявка на цену</h2>
          <p class="t-lead">${lead}</p>
          <div class="request__pic"><img class="cut" data-big src="${pre}img/${img}" alt="${esc(alt)}" loading="lazy" data-source="client" data-subject="${esc(alt)}"></div>
        </div>
        <form class="form ${wide ? 'span-5 start-8' : 'span-6 start-7'}" action="${WA_URL}" method="get" target="_blank" data-wa novalidate>
          <div class="field"><label for="f-name">Имя</label>
            <input id="f-name" name="name" type="text" autocomplete="name" required aria-describedby="f-name-err">
            <p class="field__error" id="f-name-err" hidden>Напишите, как к вам обращаться.</p></div>
          <div class="field"><label for="f-model">Модель и задача</label>
            <input id="f-model" name="model" type="text" autocomplete="off" required aria-describedby="f-model-err"${model ? ` value="${esc(model)}"` : ''}>
            <p class="field__error" id="f-model-err" hidden>Напишите модель или что нужно запитать.</p></div>
          <input type="hidden" name="text" value="">
          <div class="btn-row"><button class="btn btn--primary" type="submit">Отправить в WhatsApp</button></div>
          <p class="form__status" role="status" data-form-status></p>
        </form>
      </div>
    </div>
  </section>
  <!-- /@request -->`;
}

function footer({ pre }) {
  const lines = Object.values(LINES).map((L) => `<li><a href="${pre}catalog.html#${L.id}">${L.word}</a></li>`).join('');
  return `<!-- @footer: общий блок, пишет tools/build.mjs -->
<footer class="footer closing footer--dark" id="contact" aria-labelledby="close-h">
  <div class="wrap">
    <div class="closing__cta close--photo">
      <div class="section-head--split">
        <div><h2 id="close-h">Цена на накопитель Marstek</h2><p class="t-lead">Поставка в Бишкек от официального представителя.</p></div>
        <a class="btn btn--primary" href="#request">Запросить цену${arrow}</a>
      </div>
      <div class="close__media"><img src="${pre}img/m1200-inside.jpg" alt="Станция Marstek в разрезе: платы, конденсаторы и батарейные ячейки внутри корпуса" loading="lazy" data-source="client" data-subject="внутреннее устройство станции Marstek"></div>
    </div>
    <div class="closing__links">
      <div class="grid">
        <div class="span-4 stack-4">
          <a class="nav__logo" href="${pre}index.html"><span class="mark" data-mark="arc" aria-hidden="true"></span>Solar.kg</a>
          <p class="footer__lede">Официальный представитель Marstek и Blue Carbon, дистрибьютор Deye. Бишкек.</p>
        </div>
        <div class="span-2 start-7 footer__col"><h3>Разделы</h3><ul><li><a href="${pre}index.html">Главная</a></li><li><a href="${pre}catalog.html">Каталог</a></li></ul></div>
        <div class="span-2 start-9 footer__col"><h3>Линейки</h3><ul>${lines}</ul></div>
        <div class="span-2 start-11 footer__col"><h3>Контакты</h3><ul><li><a href="${WA_URL}" target="_blank" rel="noopener">WhatsApp ${WA_SHOWN}</a></li></ul></div>
      </div>
      <div class="footer__legal">
        <span>&copy; 2026 Solar.kg</span>
        <div class="socials"></div>
        <span class="credits">Фотографии продуктов: Marstek. Названия и логотипы принадлежат их владельцам.</span>
      </div>
    </div>
  </div>
</footer>
<!-- /@footer -->`;
}

const scripts = (pre) => `<script type="module" src="${pre}assets/system.js"></script>
<script type="module" src="${pre}assets/motion/motion.js"></script>
<script type="module" src="${pre}assets/layout/layout.js"></script>
<script src="${pre}site.js" defer></script>
</body>
</html>
`;

const modelUrl = (pre, p) => `${pre}models/${p.id}.html`;
const metaLine = (p) => [p.capacity, p.power].filter(Boolean).join(' · ');

// ---------- каталог ----------
// заголовок карточки и h1: тип товара и модель (copy-headings требует существительное)
const title = (p) => `Marstek ${p.name}`;

// плитка line-up (sections-library.md): вырезанное фото на панели, имя, факты, польза
function catalogTile(p, pre) {
  const [img, alt] = PHOTOS[p.id][0];
  return `        <a class="tile tile--portrait span-2" href="${modelUrl(pre, p)}">
          <div class="tile__media"><img class="tile__cut" src="${pre}img/${img}" alt="${esc(alt)}" loading="lazy" data-source="client" data-subject="${esc(alt)}"></div>
          <div class="tile__head"><h3>${title(p)}</h3></div>
          <p class="tile__facts">${metaLine(p)}</p>
          <p>${benefit(p)}</p>
        </a>`;
}
function catalogCard(p, pre) {
  const [img, alt] = PHOTOS[p.id][0];
  return `        <a class="card card--row card--open ${'span-' + (p.line === 'home' ? 3 : 4)}" href="${modelUrl(pre, p)}">
          <div class="m-zoom"><img class="cut frame__img" src="${pre}img/${img}" alt="${esc(alt)}" loading="lazy" data-source="client" data-subject="${esc(alt)}"></div>
          <h3>${title(p)}</h3>
          <p>${benefit(p)}</p>
          <p class="card__meta">${metaLine(p)}</p>
        </a>`;
}

// карточка «весь каталог»: добирает ряд до трёх, где в линейке всего две другие модели
function catalogLink(pre) {
  return `        <a class="card card--row card--open span-4" href="${pre}catalog.html">
          <div class="m-zoom"><img class="cut frame__img" src="${pre}img/lineup-s.webp" alt="Накопители Marstek разных линеек рядом: настенные, напольный и переносная станция" loading="lazy" data-source="client" data-subject="линейка накопителей Marstek"></div>
          <h3>Каталог Marstek: 13 моделей</h3>
          <p>Дом, балкон и кемпинг на одной странице.</p>
          <p class="card__meta">Цена по запросу</p>
        </a>`;
}

function catalog() {
  const pre = '';
  const by = (l) => products.filter((p) => p.line === l);
  const sec = (l, { cls = '', h = 1, hm = 2, attrs = '', lead, item = catalogCard, style = '' }) => {
    const L = LINES[l];
    return `  <section class="section${cls}" id="${L.id}" aria-labelledby="${L.id}-h"${attrs} style="--h:${h};--hm:${hm}${style}">
    <div class="wrap">
      <div class="section-head"><h2 id="${L.id}-h">${L.h2}. <span class="muted">${lead}</span></h2></div>
      <div class="grid grid--top">
${by(l).map((p) => item(p, pre)).join('\n')}
      </div>
    </div>
  </section>`;
  };
  return `${head({ pre, title: 'Каталог накопителей Marstek: 13 моделей | Solar.kg', desc: 'Каталог Solar.kg: 13 накопителей энергии Marstek для дома, балкона и кемпинга. Ёмкость, мощность и сколько часов проработает техника. Цена по запросу.', moment: 'iris-opens' })}
<body class="page-catalog">
<!-- type: product · site-kind tech · kind tech
     deal (как на главной): palette steel-orange, type geist, hero product, nav-cards, footer-dark, close-photo,
     rhythm dark-band, buttons solid, mark arc
     moments: iris-opens in #camp (the dark band) -->
${nav({ pre, current: 'catalog' })}

<main id="top">
  <section class="hero hero--product" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text hero__in">
      <div class="hero__head">
        <div>
          <h1 id="hero-h">Все накопители Marstek</h1>
          <p class="hero__lead">13 моделей в трёх линейках: для дома, балкона и кемпинга. Цена по запросу, поставка в Бишкек.</p>
        </div>
        <div class="btn-row"><a class="btn btn--primary" href="#request">Запросить цену</a><a class="btn btn--secondary" href="#home">Смотреть модели</a></div>
      </div>
      <div class="hero__stage">
        <picture><source media="(max-width:639px)" srcset="img/lineup-s.webp"><img class="cut" src="img/lineup.webp" alt="Шесть накопителей Marstek в ряд: VENUS E Mini, VENUS E 4.0, VENUS E Max, V6000, MERCURY M2200 и V500" fetchpriority="high" data-source="client" data-subject="линейка накопителей Marstek"></picture>
      </div>
    </div></div>
  </section>

${sec('home', { style: ';--home-cut:380px', lead: 'Часы указаны при нагрузке 1 кВт.' })}

${sec('balcony', { item: catalogTile, hm: 2, lead: 'Часы указаны при нагрузке 500 Вт.' })}

${sec('camping', { cls: ' ground-inverse', style: ';--camp-cut:350px', attrs: ` data-moment="iris-opens" data-moment-opts='{"from": "base"}'`, lead: 'Часы указаны при нагрузке 100 Вт.' })}

${requestSection({ pre, img: 'venus-e-gen3-2.webp', alt: 'Накопитель Marstek VENUS E GEN 3.0 на ножках', lead: 'Напишите, какая модель нужна и что от неё питать. Заявка откроется в WhatsApp, там же пришлём цену и срок поставки в Бишкек.' })}
</main>

${footer({ pre })}

${scripts(pre)}`;
}

// ---------- страница модели ----------
const LOADS = [[100, '100 Вт'], [500, '500 Вт'], [1000, '1 кВт'], [2000, '2 кВт']];

function runtimeRows(p) {
  const c = capWh(p); const max = powW(p);
  return LOADS.map(([w, word]) => {
    let v;
    if (w > max) v = `не потянет: выход до ${p.power.replace(/^до /, '')}`;
    else if (!c) v = 'потянет, время уточним по запросу';
    else v = hoursText(c.wh, w, c.upTo);
    return `<tr><th scope="row">${word}</th><td>${v}</td></tr>`;
  }).join('');
}

function siblings(p) {
  const same = products.filter((q) => q.line === p.line && q.id !== p.id);
  const i = products.filter((q) => q.line === p.line).findIndex((q) => q.id === p.id);
  const rot = same.slice(i % same.length).concat(same.slice(0, i % same.length));
  return rot.slice(0, 3);
}

function model(p) {
  const pre = '../';
  const L = LINES[p.line];
  const c = capWh(p);
  const [f1, f2, f3] = frames(p.id);
  const sib = siblings(p);
  const capShown = p.capacity || 'уточним по запросу';
  const lead = c
    ? `${L.noun} Marstek: ${p.capacity}, выход ${p.power}. ${hoursWord(c.wh, L.load, c.upTo)} при нагрузке ${L.loadWord}. Цена по запросу.`
    : `${L.noun} Marstek с выходом ${p.power}. Ёмкость и цену пришлём по запросу.`;
  const runLead = c
    ? `Время работы — это ёмкость, делённая на нагрузку, без учёта потерь. На деле выйдет немного меньше.`
    : `Ёмкость этой модели уточним вместе с ценой. Ниже видно, какую нагрузку выдержит выход ${p.power}.`;
  return `${head({ pre, title: `Marstek ${p.name}: ${L.noun.toLowerCase()} | Solar.kg`, desc: `Marstek ${p.name}: ${[p.capacity, 'выход ' + p.power].filter(Boolean).join(', ')}. Сколько часов проработает техника, характеристики и цена по запросу в Бишкеке.`, moment: 'iris-opens' })}
<body class="page-model">
<!-- type: product · site-kind tech · kind tech
     deal (как на главной): palette steel-orange, type geist, hero product, nav-cards, footer-dark, close-photo,
     rhythm dark-band, buttons solid, mark arc
     moments: iris-opens in #specs (the dark band)
     фото: ${[f1, f2, f3].map((f) => f[0]).join(', ')}${new Set([f1[0], f2[0], f3[0]]).size < 3 ? ' (повтор до новых фото от владельца)' : ''} -->
${nav({ pre, current: 'catalog' })}

<main id="top">
  <section class="hero hero--product hero--model" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text hero__in">
      <div class="hero__head">
        <div>
          <h1 id="hero-h">${title(p)}</h1>
          <p class="hero__lead">${lead}</p>
        </div>
        <div class="btn-row"><a class="btn btn--primary" href="#request">Запросить цену</a><a class="btn btn--secondary" href="#runtime">Сколько проработает</a></div>
      </div>
      <div class="hero__stage">
        <img class="is-cutout" src="../img/${f1[0]}" alt="${esc(f1[1])}" fetchpriority="high" data-source="client" data-subject="${esc(f1[1])}">
      </div>
    </div></div>
  </section>

  <section class="section" id="runtime" aria-labelledby="runtime-h" style="--h:1;--hm:1">
    <div class="wrap">
      <div class="section-head"><h2 id="runtime-h">Сколько часов проработает Marstek ${p.name}</h2></div>
      <div class="grid grid--top">
        <div class="span-6 stack-4">
          <p class="t-lead">${runLead}</p>
          <table class="spec spec--big">
            <thead><tr><th scope="col">Нагрузка</th><th scope="col">Время работы</th></tr></thead>
            <tbody>${runtimeRows(p)}</tbody>
          </table>
        </div>
        <div class="span-6 start-7 pic"><img class="cut" data-big src="../img/${f2[0]}" alt="${esc(f2[1])}" loading="lazy" data-source="client" data-subject="${esc(f2[1])}"></div>
      </div>
    </div>
  </section>

  <section class="section ground-inverse" id="specs" aria-labelledby="specs-h" data-moment="iris-opens" data-moment-opts='{"from": "base"}' style="--h:1;--hm:1">
    <div class="wrap">
      <div class="section-head"><h2 id="specs-h">Характеристики Marstek ${p.name}</h2></div>
      <div class="grid grid--top">
        <div class="span-6 pic"><img class="cut" data-big src="../img/${f3[0]}" alt="${esc(f3[1])}" loading="lazy" data-source="client" data-subject="${esc(f3[1])}"></div>
        <div class="span-6 start-7">
          <table class="spec spec--big">
            <tbody>
              <tr><th scope="row">Производитель</th><td>Marstek</td></tr>
              <tr><th scope="row">Линейка</th><td>${L.word.replace('Для ', 'для ')}</td></tr>
              <tr><th scope="row">Ёмкость</th><td>${capShown}</td></tr>
              <tr><th scope="row">Мощность выхода</th><td>${p.power}</td></tr>
              <tr><th scope="row">Цена</th><td>по запросу</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="more" aria-labelledby="more-h" style="--h:1;--hm:2">
    <div class="wrap">
      <div class="section-head"><h2 id="more-h">Другие модели линейки. <span class="muted">${L.word}: часы при нагрузке ${L.loadWord}.</span></h2></div>
      <div class="grid grid--top">
${sib.map((q) => catalogCard(q, pre).replace(/span-\d/, 'span-4')).join('\n')}${sib.length < 3 ? '\n' + catalogLink(pre) : ''}
      </div>
    </div>
  </section>

${requestSection({ pre, model: `Marstek ${p.name}`, img: (PHOTOS[p.id][1] || PHOTOS[p.id][0])[0], alt: (PHOTOS[p.id][1] || PHOTOS[p.id][0])[1], lead: `Модель уже вписана в форму. Добавьте, что хотите от неё питать: заявка откроется в WhatsApp, там же пришлём цену и срок поставки в Бишкек.` })}
</main>

${footer({ pre })}

${scripts(pre)}`;
}


// ---------- главная ----------
// приборы для калькулятора: типовая мощность и часы в сутки (примерные, человек может поправить)
const APPLIANCES = [
  ['fridge', 'Холодильник', 150, 8], ['boiler', 'Котёл (насос)', 100, 24], ['light', 'Свет, 6 LED-ламп', 60, 6],
  ['router', 'Роутер и камеры', 30, 24], ['tv', 'Телевизор', 100, 4], ['laptop', 'Ноутбук', 60, 6],
  ['phones', 'Зарядка телефонов', 20, 3], ['pump', 'Насос для воды', 750, 1], ['freezer', 'Морозильник', 150, 8],
  ['ac', 'Кондиционер', 1000, 6], ['micro', 'Микроволновка', 1000, 0.5], ['showcase', 'Холодильная витрина', 300, 12],
  ['cash', 'Касса и терминал', 50, 12], ['carfridge', 'Автохолодильник', 60, 8], ['tools', 'Электроинструмент', 1000, 1],
];
const SCENARIOS = [
  { id: 'home', word: 'Дом', lines: ['home', 'balcony'], on: ['fridge', 'boiler', 'light', 'router', 'tv'] },
  { id: 'dacha', word: 'Дача', lines: ['balcony', 'camping', 'home'], on: ['fridge', 'light', 'pump', 'phones'] },
  { id: 'biz', word: 'Бизнес', lines: ['home'], on: ['showcase', 'cash', 'light', 'router'] },
  { id: 'camp', word: 'Кемпинг', lines: ['camping'], on: ['carfridge', 'phones', 'light', 'laptop'] },
];

function calcData(pre) {
  return {
    wa: WA_URL,
    scenarios: SCENARIOS,
    appliances: APPLIANCES.map(([id, name, w, h]) => ({ id, name, w, h })),
    models: products.filter((p) => capWh(p)).map((p) => ({
      id: p.id, name: `Marstek ${p.name}`, line: p.line, wh: capWh(p).wh, upTo: capWh(p).upTo, w: powW(p),
      capacity: p.capacity, power: p.power, url: modelUrl(pre, p), img: `${pre}img/${(IMG[PHOTOS[p.id][0][0]].sm || {}).file || PHOTOS[p.id][0][0]}`,
      alt: PHOTOS[p.id][0][1],
    })),
  };
}

function calcSection() {
  const sc = SCENARIOS.map((s, i) => `<label class="calc__seg-item"><input type="radio" name="scenario" value="${s.id}"${i === 0 ? ' checked' : ''}><span>${s.word}</span></label>`).join('');
  const rows = APPLIANCES.map(([id, name, w, h]) => `
            <li class="calc__row" data-ap="${id}">
              <label class="calc__name"><input type="checkbox" name="ap" value="${id}"${SCENARIOS[0].on.includes(id) ? ' checked' : ''}><span>${name}</span></label>
              <label class="calc__num"><span class="sr-only">${name}: мощность, Вт</span><input type="number" inputmode="numeric" min="1" max="10000" step="10" value="${w}" data-w><span aria-hidden="true">Вт</span></label>
              <label class="calc__num"><span class="sr-only">${name}: часов в сутки</span><input type="number" inputmode="decimal" min="0" max="24" step="0.5" value="${h}" data-h><span aria-hidden="true">ч</span></label>
            </li>`).join('');
  return `  <section class="section" id="podbor" aria-labelledby="podbor-h" style="--h:1;--hm:2">
    <div class="wrap">
      <div class="section-head"><h2 id="podbor-h">Подберите накопитель Marstek за минуту</h2></div>
      <div class="grid grid--top calc" data-calc>
        <form class="calc__form span-7" aria-label="Подбор накопителя" onsubmit="return false">
          <fieldset class="calc__seg"><legend class="t-label">Где нужен свет</legend>${sc}</fieldset>
          <fieldset class="calc__aps"><legend class="t-label">Что подключаете <span class="muted">(мощность примерная, её можно поправить)</span></legend>
          <ul class="calc__list">${rows}
          </ul></fieldset>
        </form>
        <div class="calc__result span-5 start-8" aria-live="polite">
          <div class="calc__card">
            <div class="calc__top">
              <div class="calc__pic"><img data-r-img src="" alt="" width="420" height="420"></div>
              <div><p class="t-label" data-r-label>Подходит</p><p class="calc__model" data-r-name>—</p></div>
            </div>
            <p class="calc__big"><span data-r-hours>—</span> <span class="calc__unit">часов работы ваших приборов</span></p>
            <dl class="calc__facts">
              <div><dt>Нужно в сутки</dt><dd data-r-need>—</dd></div>
              <div><dt>Всё сразу</dt><dd data-r-peak>—</dd></div>
              <div><dt>У модели</dt><dd data-r-model>—</dd></div>
            </dl>
            <p class="calc__more" data-r-more></p>
            <div class="btn-row"><a class="btn btn--primary" data-r-wa href="${WA_URL}" target="_blank" rel="noopener">Получить расчёт в WhatsApp</a></div>
            <p class="t-small muted">Расчёт примерный: 90% ёмкости, без учёта пусковых токов. Цена по запросу.</p>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function homePage() {
  const pre = '';
  const sc = [
    ['home', 'v6000', 'Дом', 'Отключили свет, а холодильник, котёл и роутер работают дальше.', 'Подобрать для дома'],
    ['dacha', 'venus-e-max', 'Дача', 'Свет, насос и зарядка телефонов там, где сеть слабая или её нет.', 'Подобрать для дачи'],
    ['biz', 'venus-g', 'Бизнес', 'Касса, витрина с продуктами и камеры не встают при отключении.', 'Подобрать для бизнеса'],
    ['camp', 'm2200', 'Кемпинг', 'Розетка на 2 400 Вт в багажнике: свет, автохолодильник, ноутбук.', 'Подобрать для кемпинга'],
  ].map(([s, id, word, line, cta]) => {
    const [img, alt] = PHOTOS[id][0];
    return `        <a class="card card--row card--open span-3" href="#podbor" data-scenario="${s}">
          <div class="m-zoom"><img class="cut frame__img" src="img/${img}" alt="${esc(alt)}" loading="lazy" data-source="client" data-subject="${esc(alt)}"></div>
          <h3>${word}</h3>
          <p>${line}</p>
          <span class="link">${cta}</span>
        </a>`;
  }).join('\n');
  const lineCards = Object.values(LINES).map((L) => {
    const first = products.find((p) => LINES[p.line] === L);
    const n = products.filter((p) => LINES[p.line] === L).length;
    const [img, alt] = PHOTOS[first.id][PHOTOS[first.id].length > 1 ? 1 : 0];
    return `        <a class="tile tile--portrait span-4" href="catalog.html#${L.id}">
          <div class="tile__media"><img class="tile__cut" data-big src="img/${img}" alt="${esc(alt)}" loading="lazy" data-source="client" data-subject="${esc(alt)}"></div>
          <div class="tile__head"><h3>${L.h2}</h3></div>
          <p class="tile__facts">${n} ${plural(n, 'модель', 'модели', 'моделей')} · ${L.menu.toLowerCase()}</p>
        </a>`;
  }).join('\n');
  return `${head({ pre, title: 'Solar.kg: накопители энергии Marstek в Бишкеке', desc: 'Накопители Marstek для дома, дачи, бизнеса и кемпинга. Подберите модель под свои приборы за минуту и получите расчёт в WhatsApp. Официальный представитель в Кыргызстане.', moment: 'iris-opens' })
}
<body class="page-index">
<!-- type: product · site-kind tech · kind tech
     deal: palette steel-orange, type geist (the first pairing has no Cyrillic), hero product, nav-cards, footer-dark,
     close-photo, rhythm dark-band, buttons solid, mark arc
     moments: iris-opens in #flow (the dark band)
     client slots to come: photographs and videos of real installations (дом, дача, бизнес) -->
${nav({ pre, current: 'index', action: ['#podbor', 'Подобрать <span class="nav-x">станцию</span>'] })}

<main id="top">
  <section class="hero hero--product" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text hero__in">
      <div class="hero__head">
        <div>
          <h1 id="hero-h">Marstek: свет дома без перебоев</h1>
          <p class="hero__lead">Накопители энергии для дома, дачи и бизнеса в Бишкеке. 13 моделей от 1 030 Вт·ч до 30 кВт·ч: подберите свою за минуту.</p>
        </div>
        <div class="btn-row"><a class="btn btn--primary" href="#podbor">Подобрать станцию</a><a class="btn btn--secondary" href="catalog.html">Смотреть каталог</a></div>
      </div>
      <div class="hero__stage">
        <picture><source media="(max-width:639px)" srcset="img/lineup-s.webp"><img class="cut" src="img/lineup.webp" alt="Шесть накопителей Marstek в ряд: VENUS E Mini, VENUS E 4.0, VENUS E Max, V6000, MERCURY M2200 и V500" fetchpriority="high" data-source="client" data-subject="линейка накопителей Marstek"></picture>
      </div>
    </div></div>
  </section>

  <section class="section" id="scenarios" aria-labelledby="scenarios-h" style="--h:1;--hm:2">
    <div class="wrap">
      <div class="section-head"><h2 id="scenarios-h">Где пригодится накопитель Marstek. <span class="muted">Выберите свой случай, остальное посчитаем.</span></h2></div>
      <div class="grid grid--top">
${sc}
      </div>
    </div>
  </section>

${calcSection()}

  <section class="section ground-inverse" id="flow" aria-labelledby="flow-h" data-moment="iris-opens" data-moment-opts='{"from": "base"}' style="--h:1;--hm:1">
    <div class="wrap">
      <div class="section-head"><h2 id="flow-h">Как работает накопитель Marstek</h2></div>
      <div class="grid grid--top">
        <ol class="steps span-6">
          <li><span class="steps__n">1</span><div><h3>Копит энергию</h3><p>Заряжается от сети, пока свет есть, или от солнечных панелей.</p></div></li>
          <li><span class="steps__n">2</span><div><h3>Держит дом</h3><p>Когда сеть пропадает, приборы работают от батареи.</p></div></li>
          <li><span class="steps__n">3</span><div><h3>Растёт вместе с вами</h3><p>VENUS G и VENUS D наращиваются блоками: до 30 и 15,36 кВт·ч.</p></div></li>
        </ol>
        <div class="span-6 start-7 pic"><img class="cut" data-big src="img/v6000-2.webp" alt="Marstek V6000 спереди на регулируемых ножках" loading="lazy" data-source="client" data-subject="Marstek V6000 спереди"></div>
      </div>
    </div>
  </section>

  <section class="section" id="lines" aria-labelledby="lines-h" style="--h:1;--hm:2">
    <div class="wrap">
      <div class="section-head section-head--row"><h2 id="lines-h">Три линейки, 13 моделей Marstek</h2><a class="link" href="catalog.html">Весь каталог</a></div>
      <div class="grid grid--top">
${lineCards}
      </div>
    </div>
  </section>

  <section class="section" id="work" aria-labelledby="work-h" style="--h:1;--hm:1">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-7 stack-4">
          <h2 id="work-h">Как Solar.kg ставит накопитель за 4 шага</h2>
          <ol class="rows work__rows">
            <li><span class="rows__name">1. Подбор</span><p>В калькуляторе выше или в WhatsApp: что подключаете и на сколько часов.</p></li>
            <li><span class="rows__name">2. Расчёт</span><p>Модель, комплект и цена под вашу задачу.</p></li>
            <li><span class="rows__name">3. Установка</span><p>Привозим и подключаем. Ставим и солнечные станции.</p></li>
            <li><span class="rows__name">4. Связь</span><p>Остаёмся на связи в WhatsApp после установки.</p></li>
          </ol>
        </div>
        <div class="span-5 start-8 pic"><img class="cut" data-big src="img/v6000-4.webp" alt="Marstek V6000 сбоку: стеклянная панель и алюминиевый корпус" loading="lazy" data-source="client" data-subject="Marstek V6000 сбоку"></div>
      </div>
    </div>
  </section>

${requestSection({ pre, img: 'venus-e-gen3-2.webp', alt: 'Накопитель Marstek VENUS E GEN 3.0 на ножках', lead: 'Напишите, какая модель нужна и что от неё питать. Заявка откроется в WhatsApp, там же пришлём цену и срок поставки в Бишкек.', wide: true })}
</main>

${footer({ pre })}

<script type="application/json" id="calc-data">${JSON.stringify(calcData(pre))}</script>
<script src="calc.js" defer></script>
${scripts(pre)}`;
}

// ---------- фото: width/height и srcset (data/images.json пишет tools/images.py) ----------
const IMG = JSON.parse(fs.readFileSync(path.join(root, 'data/images.json'), 'utf8'));
function imgPass(html) {
  html = html.replace(/<img\b[^>]*>/g, (tag) => {
    const m = tag.match(/src="([^"]*?)img\/([^"\/]+)"/); if (!m) return tag;
    const [, pre, name] = m; const e = IMG[name]; if (!e) return tag;
    let t = tag;
    if (!/\swidth=/.test(t)) t = t.replace(/^<img/, `<img width="${e.w}" height="${e.h}"`);
    if (e.sm && !/\ssrcset=/.test(t)) {
      const wide = /is-cutout/.test(t) || /^lineup|inside/.test(name);
      const sizes = wide ? '100vw' : /data-big/.test(t) ? '(max-width: 639px) 100vw, 640px' : /tile__cut/.test(t) ? '(max-width: 639px) 50vw, 220px' : '(max-width: 639px) 100vw, 420px';
      t = t.replace(/^<img/, `<img srcset="${pre}img/${e.sm.file} ${e.sm.w}w, ${pre}img/${name} ${e.w}w" sizes="${sizes}"`);
    }
    return t;
  });
  return html.replace(/<source media="([^"]+)" srcset="([^"]*?)img\/([^" ,]+)">/g, (tag, media, pre, name) => {
    const e = IMG[name]; if (!e || !e.sm) return tag;
    return `<source media="${media}" srcset="${pre}img/${e.sm.file} ${e.sm.w}w, ${pre}img/${name} ${e.w}w" sizes="100vw">`;
  });
}

// ---------- запись ----------
const write = (rel, s) => { s = imgPass(s); s = s.replace(/(\d) (\d{3})(?!\d)/g, '$1\u00a0$2'); fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true }); fs.writeFileSync(path.join(root, rel), s); console.log('wrote', rel); };

write('catalog.html', catalog());
const missing = [];
for (const p of products) {
  if (!PHOTOS[p.id] || !PHOTOS[p.id].every(([f]) => fs.existsSync(path.join(root, 'img', f)))) { missing.push(p.name); continue; }
  write(`models/${p.id}.html`, model(p));
}
if (missing.length) console.log('нет фото, страница не сделана:', missing.join(', '));

// главная тоже собирается здесь целиком
write('index.html', homePage());
