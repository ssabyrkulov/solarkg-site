// Генератор страниц SolarTech: catalog.html, models/<id>.html и общие блоки (навигация, форма, подвал)
// на index.html. Сайт по-прежнему статический: готовые HTML лежат в репозитории, этот скрипт нужен
// только когда меняются data/products.json, фото или общие блоки.
//   node tools/build.mjs
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// метка версии к site.css / site.js / calc.js: после правки браузер берёт свежий файл, а не старый из кэша
const SITE_URL = 'https://solartech.kg/'; // адрес сайта: превью ссылок, hreflang, sitemap.xml
// логотип SolarTech: знак (солнце + крыша) и надпись; цвет надписи берётся из шапки/подвала
const LOGO = `<svg class="logo-mark" viewBox="0,0,172,158" width="172" height="158" aria-hidden="true"><g fill="#f7d417"><rect x="73" y="0" width="26" height="50"/><rect x="0" y="68" width="56" height="27"/><rect x="116" y="68" width="56" height="27"/></g><g stroke="#f7d417" stroke-width="26"><path d="M16,14l42,42M156,14l-42,42"/></g><path d="M24,148l62-62,62,62" fill="none" stroke="#1f56c9" stroke-width="27" stroke-linejoin="miter"/></svg><span class="logo-word"><b>SOLAR</b>TECH</span>`;
const VER = (f) => crypto.createHash('sha1').update(fs.readFileSync(path.join(root, f))).digest('hex').slice(0, 8);
const data = JSON.parse(fs.readFileSync(path.join(root, 'data/products.json'), 'utf8'));
const products = data.products;

// Контакт владельца: WhatsApp.
const WA = '996551884455';
const WA_URL = `https://wa.me/${WA}`;
const WA_SHOWN = '+996 551 88 44 55';
// офис для встреч (Санжар, 08.12.2026); шоурума нет — оборудование в офисе не выставлено
const OFFICE = { addr: 'Бишкек, Жукеева-Пудовкина 87/2, блок 1, 3-й этаж, офис 1', hours: 'Пн–сб 10:00–18:00, встреча по записи', map: 'https://2gis.kg/bishkek/search/%D0%96%D1%83%D0%BA%D0%B5%D0%B5%D0%B2%D0%B0-%D0%9F%D1%83%D0%B4%D0%BE%D0%B2%D0%BA%D0%B8%D0%BD%D0%B0%2087%2F2' };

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
<meta property="og:image" content="${SITE_URL}share.jpg">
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
<link rel="stylesheet" href="${pre}site.css?v=${VER('site.css')}">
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
<header class="nav nav--tone">
  <div class="wrap nav__bar">
    <a class="skip-link" href="#top">Перейти к содержанию</a>
    <a class="nav__logo" href="${pre}index.html" aria-label="SolarTech, на главную">${LOGO}</a>
    <nav class="nav__links" aria-label="Основное меню">
      <div class="nav__item">
        <a class="nav__link" href="${pre}catalog.html"${cur('catalog')}>Marstek <svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
        <div class="nav__menu">
          <div class="wrap grid">
${cards}
          </div>
        </div>
      </div>
      <div class="nav__item">
        <a class="nav__link" href="${pre}ecoflow.html"${cur('ecoflow')}>EcoFlow <svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
        <div class="nav__menu">
          <div class="wrap grid">
${efMenuCards(pre)}
          </div>
        </div>
      </div>
      <div class="nav__item"><a class="nav__link" href="${pre}deye.html"${cur('deye')}>Deye</a></div>
      <div class="nav__item"><a class="nav__link" href="${pre}bluecarbon.html"${cur('bc')}>Blue Carbon</a></div>
      <div class="nav__item"><a class="nav__link" href="${pre}limit.html"${cur('limit')}>Лимит 3 кВт</a></div>
      <div class="nav__item"><a class="nav__link" href="${pre}podbor.html"${cur('podbor')}>Подбор</a></div>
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

// полоса наград над подвалом на всех страницах: оригинальные логотипы с сайтов Marstek и EcoFlow (img/awards)
const AW_MK = [['mk-if-2026', 'iF Design Award 2026, Marstek VENUS E'], ['mk-reddot-2025', 'Red Dot 2025, Marstek SATURN-C B2500'], ['mk-solarprosumer', 'SolarProsumer Award 2025/26, Германия'], ['mk-if-2023', 'iF Design Award 2023'], ['mk-epda-2023', 'European Product Design Award 2023'], ['mk-ida-2023', 'IDA Design Awards 2023, почётное упоминание']];
const AW_EF = [['ef-reddot', 'Red Dot', '×10'], ['ef-if', 'iF Design Award', '×9'], ['ef-ces', 'CES Innovation Awards', '×6'], ['ef-time', 'TIME Best Inventions', '×3'], ['ef-german', 'German Design Award', ''], ['ef-yanko', 'Yanko Design Award', '×2'], ['ef-ux', 'UX Design Award', '']];
function awardsBar(pre) {
  return `<section class="awbar" aria-labelledby="awbar-h">
  <div class="wrap">
    <h2 class="awbar__h" id="awbar-h">Награды брендов, которые мы продаём</h2>
    <div class="awbar__groups">
      <div class="awbar__group"><p class="awbar__brand">Marstek</p><ul class="awbar__list awbar__list--mk">${AW_MK.map(([f, a]) => `<li><img src="${pre}img/awards/${f}.webp" alt="${esc(a)}" title="${esc(a)}" loading="lazy" data-source="client" data-subject="${esc(a)}"></li>`).join('')}</ul></div>
      <div class="awbar__group"><p class="awbar__brand">EcoFlow</p><ul class="awbar__list awbar__list--ef">${AW_EF.map(([f, a, n]) => `<li><img src="${pre}img/awards/${f}.webp" alt="${esc(a)}${n ? ` ${n}` : ''}" title="${esc(a)}${n ? ` ${n}` : ''}" loading="lazy" data-source="client" data-subject="${esc(a)}">${n ? `<span>${n}</span>` : ''}</li>`).join('')}</ul></div>
    </div>
  </div>
</section>
`;
}

function footer({ pre, credits = '', bar = null }) {
  const B = bar || { wa: `${WA_URL}?text=${encodeURIComponent('Здравствуйте! Пишу с сайта SolarTech.')}`, alt: [`${pre}podbor.html`, 'Подобрать станцию'] };
  const lines = Object.values(LINES).map((L) => `<li><a href="${pre}catalog.html#${L.id}">${L.word}</a></li>`).join('');
  return `${awardsBar(pre)}<!-- @footer: общий блок, пишет tools/build.mjs -->
<footer class="footer closing footer--dark" id="contact" aria-labelledby="close-h">
  <div class="wrap">
    <div class="closing__cta">
      <div class="section-head--split">
        <div><h2 id="close-h">Цена на Marstek и EcoFlow</h2><p class="t-lead">Поставка в Бишкек, подбор и установка от SolarTech.</p></div>
        <a class="btn btn--primary" href="${WA_URL}" target="_blank" rel="noopener">Написать в WhatsApp${arrow}</a>
      </div>
    </div>
    <div class="closing__links">
      <div class="grid">
        <div class="span-4 stack-4">
          <a class="nav__logo" href="${pre}index.html" aria-label="SolarTech, на главную">${LOGO}</a>
          <p class="footer__lede">Официальный представитель Marstek и Blue Carbon, дистрибьютор Deye. Бишкек.</p>
        </div>
        <div class="span-2 start-7 footer__col"><h3>Разделы</h3><ul><li><a href="${pre}index.html">Главная</a></li><li><a href="${pre}catalog.html">Marstek</a></li><li><a href="${pre}ecoflow.html">EcoFlow</a></li><li><a href="${pre}deye.html">Deye</a></li><li><a href="${pre}bluecarbon.html">Blue Carbon</a></li><li><a href="${pre}limit.html">Лимит 3 кВт</a></li><li><a href="${pre}podbor.html">Подбор</a></li></ul></div>
        <div class="span-2 start-9 footer__col"><h3>Линейки</h3><ul>${lines}</ul></div>
        <div class="span-2 start-11 footer__col"><h3>Контакты</h3><ul><li><a href="${WA_URL}" target="_blank" rel="noopener">WhatsApp ${WA_SHOWN}</a></li><li><a href="${OFFICE.map}" target="_blank" rel="noopener">${OFFICE.addr}</a></li><li>${OFFICE.hours}</li></ul></div>
      </div>
      <div class="footer__legal">
        <span>&copy; 2026 SolarTech</span>
        <div class="socials"></div>
        <span class="credits">Фотографии продуктов: Marstek. ${credits}Названия и логотипы принадлежат их владельцам.</span>
      </div>
    </div>
  </div>
</footer>
<div class="mbar" aria-label="Быстрая связь">
  <a class="mbar__wa" href="${B.wa}" target="_blank" rel="noopener">${ICON('message-circle')}<span>WhatsApp</span></a>
  <a class="mbar__alt" href="${B.alt[0]}">${B.alt[1]}</a>
</div>
<!-- /@footer -->`;
}

const scripts = (pre) => `<script type="module" src="${pre}assets/system.js"></script>
<script type="module" src="${pre}assets/motion/motion.js"></script>
<script type="module" src="${pre}assets/layout/layout.js"></script>
<script src="${pre}site.js?v=${VER('site.js')}" defer></script>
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
  return `${head({ pre, title: 'Каталог накопителей Marstek: 13 моделей | SolarTech', desc: 'Каталог SolarTech: 13 накопителей энергии Marstek для дома, балкона и кемпинга. Ёмкость, мощность, сколько часов проработает техника, готовые комплекты с ценами.', moment: 'iris-opens' })}
<body class="page-catalog store">
<!-- type: product · site-kind tech · kind tech
     deal (как на главной): palette steel-orange, type geist, hero product, nav-cards, footer-dark, close-photo,
     rhythm dark-band, buttons solid, mark arc
     moments: iris-opens in #camp (the dark band) -->
${nav({ pre, current: 'catalog' })}

<main id="top">
  <section class="hero hero--product hero--banner ground-surface" data-enter aria-labelledby="hero-h">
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
  return `${head({ pre, title: `Marstek ${p.name}: ${L.noun.toLowerCase()} | SolarTech`, desc: `Marstek ${p.name}: ${[p.capacity, 'выход ' + p.power].filter(Boolean).join(', ')}. Сколько часов проработает техника, характеристики и цена по запросу в Бишкеке.`, moment: 'iris-opens' })}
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


// ---------- главная и подбор (плотная вёрстка магазина, решение владельца) ----------
// приборы для подбора: типовая мощность и часы в сутки (примерные, человек может поправить)
const APPLIANCES = [
  ['fridge', 'Холодильник', 150, 8], ['boiler', 'Котёл (насос)', 100, 24], ['light', 'Свет, 6 LED-ламп', 60, 6],
  ['router', 'Роутер и камеры', 30, 24], ['tv', 'Телевизор', 100, 4], ['laptop', 'Ноутбук', 60, 6],
  ['phones', 'Зарядка телефонов', 20, 3], ['pump', 'Насос для воды', 750, 1], ['freezer', 'Морозильник', 150, 8],
  ['ac', 'Кондиционер', 1000, 6], ['micro', 'Микроволновка', 1000, 0.5], ['showcase', 'Холодильная витрина', 300, 12],
  ['cash', 'Касса и терминал', 50, 12], ['carfridge', 'Автохолодильник', 60, 8], ['tools', 'Электроинструмент', 1000, 1],
];
const SCENARIOS = [
  { id: 'home', word: 'Дом', photo: 'v6000', line: 'Холодильник, котёл и роутер работают при отключениях.', lines: ['home', 'balcony', 'ef-delta', 'ef-pro', 'ef-stream', 'mk-kit', 'deye'], on: ['fridge', 'boiler', 'light', 'router', 'tv'] },
  { id: 'dacha', word: 'Дача', photo: 'venus-e-max', line: 'Свет, насос и зарядка там, где сеть слабая.', lines: ['balcony', 'camping', 'home', 'ef-portable', 'ef-delta'], on: ['fridge', 'light', 'pump', 'phones'] },
  { id: 'biz', word: 'Бизнес', photo: 'venus-g', line: 'Касса, витрина и камеры не встают.', lines: ['home', 'ef-delta', 'ef-pro', 'mk-kit', 'deye'], on: ['showcase', 'cash', 'light', 'router'] },
  { id: 'camp', word: 'Кемпинг', photo: 'm2200', line: 'Розетка на 2 400 Вт в багажнике.', lines: ['camping', 'ef-portable', 'ef-delta'], on: ['carfridge', 'phones', 'light', 'laptop'] },
];
const POPULAR = ['v6000', 'venus-x', 'venus-g', 'venus-e-4', 'venus-e-max', 'venus-d', 'm2200', 'm1200'];

function calcData(pre) {
  return {
    wa: WA_URL,
    scenarios: SCENARIOS.map(({ id, word, lines, on }) => ({ id, word, lines, on })),
    appliances: APPLIANCES.map(([id, name, w, h]) => ({ id, name, w, h })),
    models: products.filter((p) => capWh(p)).map((p) => ({
      id: p.id, name: `Marstek ${p.name}`, line: p.line, wh: capWh(p).wh, upTo: capWh(p).upTo, w: powW(p),
      capacity: p.capacity, power: p.power, url: modelUrl(pre, p), img: `${pre}img/${PHOTOS[p.id][0][0]}`, alt: PHOTOS[p.id][0][1], price: p.price ? `${p.price.toLocaleString('ru-RU')} сом` : undefined,
    })).concat(EF.filter((p) => !/DC/.test(p.power)).map((p) => ({
      id: p.id, name: efTitle(p), line: 'ef-' + p.line, wh: efBaseWh(p), upTo: false, w: p.w, capacity: p.capacity.split(',')[0], power: p.power,
      url: efUrl(pre, p), img: `${pre}img/ef/${efPack(p).file}`, alt: efAlt(p, efPack(p)), price: kgs(p.price_kgs),
    }))).concat(MKK.kits.filter((k) => k.id !== 'mk-6-15').map((k) => ({
      id: k.id, name: `Marstek: ${k.name}`, line: 'mk-kit', wh: k.wh, upTo: false, w: k.w, capacity: `${fmtKwh(k.wh)} кВт·ч`, power: k.spec.split(' · ').slice(1).join(', ') || `${k.w / 1000} кВт`,
      url: `${pre}catalog.html#${k.id}`, img: `${pre}img/${k.img}`, alt: `Комплект Marstek «${k.name}»`, price: `${k.price.toLocaleString('ru-RU')} сом`,
    }))).concat(DEYE.kits.map((k) => ({
      id: k.id, name: `Deye: ${k.name}`, line: 'deye', wh: k.wh, upTo: false, w: k.w, capacity: `${fmtKwh(k.wh)} кВт·ч`, power: `${k.w / 1000} кВт, 3 фазы`,
      url: `${pre}deye.html#${k.id}`, img: `${pre}img/deye/${deyeById(k.items[0][0]).img}.webp`, alt: `Комплект Deye «${k.name}»`, price: `${kitPrice(k).toLocaleString('ru-RU')} сом`,
    }))),
  };
}


// временные фото сценариев с Wikimedia Commons (data/stock.json): пока владелец не прислал свои
const STOCK = JSON.parse(fs.readFileSync(path.join(root, 'data/stock.json'), 'utf8'));
const STOCK_ALT = {
  home: 'Мужчина читает книгу на диване в уютной гостиной вечером',
  dacha: 'Деревянный домик с беседкой и цветами в саду',
  biz: 'Холодильные витрины с продуктами в магазине',
  camp: 'Юрта на берегу озера Сон-Куль',
  solar: 'Дом с солнечными панелями на крыше среди полей',
};
function stockImg(key, pre, cls, sizes = '(max-width: 639px) 100vw, 640px') {
  const m = STOCK[key];
  return `<img class="${cls}" src="${pre}img/stock/${key}.webp" srcset="${pre}img/sm/stock-${key}.webp 640w, ${pre}img/stock/${key}.webp ${m.w}w" sizes="${sizes}" width="${m.w}" height="${m.h}" alt="${STOCK_ALT[key]}" loading="lazy" data-source="stand-in" data-subject="${STOCK_ALT[key]}">`;
}
const stockCredits = (keys) => 'Фото сценариев с Wikimedia Commons: ' + [...new Set(keys)].map((k) => `${STOCK[k].by} (${STOCK[k].licence})`).join(', ') + '.';

// карточка модели в сетке магазина
function productTile(p, pre) {
  const [img, alt] = PHOTOS[p.id][0];
  return `        <a class="tile ptile span-3" href="${modelUrl(pre, p)}">
          <div class="tile__media"><img class="tile__cut" data-big src="${pre}img/${img}" alt="${esc(alt)}" loading="lazy" data-source="client" data-subject="${esc(alt)}"></div>
          <div class="tile__head"><h3>${title(p)}</h3></div>
          <p class="tile__facts">${metaLine(p)}</p>
          ${p.price ? `<p class="ptile__price">${p.price.toLocaleString('ru-RU')} сом</p>` : '<p class="ptile__price ptile__ask">Узнать цену →</p>'}
        </a>`;
}


// баннер модели во всю ширину, как у EcoFlow: название по центру, одна строка, две ссылки, продукт крупно
function banner(id, tone, scenario, line) {
  const p = products.find((x) => x.id === id);
  const [img, alt] = PHOTOS[id][PHOTOS[id].length > 1 ? 1 : 0];
  return `  <section class="banner studio studio--${tone}" aria-labelledby="b-${id}">
    <div class="wrap banner__in">
      <h2 id="b-${id}">${title(p)}</h2>
      <p class="banner__line">${line}</p>
      <div class="banner__links"><a class="link" href="${modelUrl('', p)}">Подробнее о ${p.name}</a><a class="link" href="podbor.html?s=${scenario}">Подобрать под себя</a></div>
      <div class="banner__pic m-zoom"><img class="frame__img" data-big src="img/${img}" alt="${esc(alt)}" loading="lazy" data-source="client" data-subject="${esc(alt)}"></div>
    </div>
  </section>`;
}


// история во всю ширину (как «TITAN Powers the World's Loneliest House»): своя сцена, не чужой кейс
function storyBlock({ id, h, line, cta, href, img }) {
  return `  <section class="story" id="${id}" aria-labelledby="${id}-h">
    ${img}
    <div class="wrap story__in">
      <h2 id="${id}-h">${h}</h2>
      <p>${line}</p>
      <a class="btn story__btn" href="${href}">${cta}</a>
    </div>
  </section>`;
}
// сетка 2×2 из фото-плиток моделей (как на главной EcoFlow)
function gridTiles(items) {
  return `  <section class="g4" aria-label="Модели EcoFlow">
${items.map(({ p, ph, sub }) => `    <a class="g4__tile m-zoom" href="${efUrl('', p)}">
      ${efImg(p, ph, '', 'g4__img frame__img', '(max-width: 639px) 100vw, 50vw').replace(/alt="[^"]*"/, `alt="${esc(efTitle(p))}"`)}
      <span class="g4__text"><span class="g4__h">${efTitle(p)}</span><span class="g4__sub">${sub}</span><span class="g4__more">Подробнее →</span></span>
    </a>`).join('\n')}
  </section>`;
}

// фото плиток задач: EcoFlow в жизни; для бизнеса у EcoFlow фото нет, там временное с Wikimedia
const USE_PHOTO = { home: ['delta-2', 0], dacha: ['delta-3-plus', 1], camp: ['delta-3-classic', 0] };
function useImg(id, sizes, cls = 'use__photo frame__img') {
  if (!USE_PHOTO[id]) return stockImg(id, '', cls, sizes);
  const [pid, k] = USE_PHOTO[id]; const p = EF.find((x) => x.id === pid);
  return efImg(p, efLife(p)[k], '', cls, sizes);
}

// первый экран главной: слайд-шоу из фото EcoFlow в жизни, у каждого слайда своя строка и кнопки (site.js листает)
function heroSlides(pre, efHero, dpu) {
  // фото баннеров с главной EcoFlow (img/hero): широкое для компьютера и отдельное для телефона
  const pic = (n, first) => `<picture><source media="(max-width: 639px)" srcset="${pre}img/hero/${n}-m.webp"><img class="banner__bg slide__bg" src="${pre}img/hero/${n}-2560.webp" alt="" aria-hidden="true"${first ? ' fetchpriority="high"' : ' loading="lazy"'} data-source="client" data-subject="баннер EcoFlow"></picture>`;
  const bg = (p, ph) => efImg(p, ph, pre, 'banner__bg slide__bg', '100vw', true).replace(/alt="[^"]*"/, 'alt=""').replace('<img ', '<img aria-hidden="true" ');
  const sux = EF.find((x) => x.id === 'stream-ultra-x'); const r260 = EF.find((x) => x.id === 'river-260-gen4');
  const slides = [
    { img: pic('kitchen', true), h: 'Marstek и EcoFlow: свет без перебоев', lead: 'Накопители и станции для дома, дачи и бизнеса в Бишкеке: 31 модель двух брендов, подбор под ваши приборы за минуту.', a: ['podbor.html', 'Подобрать станцию'], b: ['ecoflow.html', 'Смотреть EcoFlow'], tab: 'SolarTech' },
    { img: pic('marstek-line').replace('data-subject="баннер EcoFlow"', 'data-subject="линейка Marstek"'), h: 'Вся линейка Marstek в Бишкеке', lead: '13 моделей: от переносной V500 до домашнего V6000 на 15 кВт·ч. Подберём под ваш дом и установим под ключ.', a: ['catalog.html', 'Смотреть модели'], b: ['podbor.html?s=home', 'Подобрать для дома'], tab: 'Линейка Marstek', cls: 'slide--marstek' },
    { img: pic('stream'), h: 'Солнце днём, свет вечером', lead: 'EcoFlow STREAM Ultra X: 3,84 кВт·ч. Копит энергию солнечных панелей с балкона или крыши и отдаёт её дому вечером.', a: [efUrl(pre, sux), 'Подробнее'], b: ['podbor.html?s=dacha', 'Подобрать под себя'], tab: 'STREAM Ultra X' },
    { img: lifeImg('v6000-life', 'banner__bg slide__bg', '100vw').replace(/alt="[^"]*"/, 'alt=""').replace('<img ', '<img aria-hidden="true" '), h: 'Гроза отключила сеть, а дома светло', lead: 'Marstek V6000: 15 кВт·ч и 6 кВт в одном корпусе. Около 15 часов при нагрузке 1 кВт.', a: ['models/v6000.html', 'Подробнее'], b: ['podbor.html?s=home', 'Подобрать для дома'], tab: 'Marstek V6000' },
    { img: pic('river260'), h: 'Розетка, которая всегда с собой', lead: 'EcoFlow RIVER 260 Gen 4: 256 Вт·ч и 300 Вт. Телефоны, ноутбук и свет в поездке.', a: [efUrl(pre, r260), 'Подробнее'], b: ['podbor.html?s=camp', 'Подобрать для поездок'], tab: 'RIVER 260 Gen 4' },
    { img: pic('home-solar'), h: 'Дом на солнечной энергии', lead: 'Панели, накопитель и инвертор: соберём систему под ваш дом и установим под ключ.', a: [WA_URL, 'Обсудить в WhatsApp'], b: ['podbor.html?s=home', 'Подобрать накопитель'], tab: 'Солнечная станция' },
    { img: bg(dpu, efLife(dpu)[1]), h: 'Весь дом при отключениях', lead: 'EcoFlow DELTA Pro Ultra: 6 кВт·ч и 6 900 Вт. Котёл, холодильник и свет работают, пока нет сети.', a: [efUrl(pre, dpu), 'Подробнее'], b: ['podbor.html?s=home', 'Подобрать для дома'], tab: 'DELTA Pro Ultra' },
  ];
  return `  <section class="hero hero--banner hero--center hero--photo hero--slides" data-enter data-slides aria-roledescription="карусель" aria-labelledby="hero-h">
${slides.map((x, i) => `    <div class="slide${i === 0 ? ' is-on' : ''}${x.cls ? ' ' + x.cls : ''}" role="group" aria-roledescription="слайд" aria-label="${i + 1} из ${slides.length}"${i ? ' aria-hidden="true"' : ''}>
      ${x.img}
      <div class="wrap"><div class="hero-text hero__in">
        <div class="hero__head">
          <div>
            ${i === 0 ? `<h1 id="hero-h">${x.h}</h1>` : `<p class="slide__h">${x.h}</p>`}
            <p class="hero__lead">${x.lead}</p>
          </div>
          <div class="btn-row"><a class="btn btn--primary" href="${x.a[0]}"${x.a[0].startsWith('http') ? ' target="_blank" rel="noopener"' : ''}${i ? ' tabindex="-1"' : ''}>${x.a[1]}</a><a class="btn btn--secondary" href="${x.b[0]}"${i ? ' tabindex="-1"' : ''}>${x.b[1]}</a></div>
        </div>
      </div></div>
    </div>`).join('\n')}
    <div class="slides__nav">
      <div class="wrap slides__bar">
        <div class="slides__tabs" role="tablist" aria-label="Слайды">${slides.map((x, i) => `<button type="button" role="tab" class="slides__tab${i === 0 ? ' is-on' : ''}" data-slide-to="${i}" aria-selected="${i === 0}"><span class="slides__label">${x.tab}</span><span class="slides__line"></span></button>`).join('')}</div>
        <button class="slides__pause" type="button" data-slide-pause aria-label="Остановить слайд-шоу" aria-pressed="false"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path class="i-pause" d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor"/><path class="i-play" d="M8 5l11 7-11 7z" fill="currentColor"/></svg></button>
      </div>
    </div>
  </section>`;
}

// фото Marstek в интерьере с официального сайта marstekenergy.com (SolarTech — официальный представитель)
const MK_LIFE = {
  'v6000-life': 'Marstek V6000 у дома с солнечными панелями во время грозы',
  'v6000-life2': 'Marstek V6000 на кухне рядом с духовкой',
  'venus-e-max-life': 'Marstek VENUS E Max на стене кухни рядом с холодильником',
  'venus-e-max-life2': 'Marstek VENUS E Max на стене гостиной, рядом спит собака',
  'venus-x-life': 'Marstek VENUS X в гараже у дома с солнечными панелями',
  'm2200-life': 'Семья на пикнике у фургона, рядом станция Marstek MERCURY M2200',
};
function lifeImg(name, cls, sizes, lazy = true, pre = '') {
  return `<img class="${cls}" src="${pre}img/${name}.webp" srcset="${pre}img/sm/${name}.webp 640w, ${pre}img/${name}.webp 1600w" sizes="${sizes}" width="1600" height="1600" alt="${esc(MK_LIFE[name])}"${lazy ? ' loading="lazy"' : ' fetchpriority="low"'} data-source="client" data-subject="${esc(MK_LIFE[name])}">`;
}
// сетка 2×2 из моделей Marstek в интерьере (как плитки EcoFlow ниже)
function mkGrid(items) {
  return `  <section class="g4" aria-label="Модели Marstek">
${items.map(([id, photo, sub]) => {
    const p = products.find((x) => x.id === id);
    return `    <a class="g4__tile m-zoom" href="${modelUrl('', p)}">
      ${lifeImg(photo, 'g4__img frame__img', '(max-width: 639px) 100vw, 50vw')}
      <span class="g4__text"><span class="g4__h">${title(p)}</span><span class="g4__sub">${sub}</span><span class="g4__more">Подробнее →</span></span>
    </a>`;
  }).join('\n')}
  </section>`;
}

// ---- «Сколько проработает»: модели × приборы (как у Jackery), часы из нашей ёмкости, 90% доступно ----
const RUN_ITEMS = [
  ['fridge', 'Холодильник', 150], ['boiler', 'Котёл (насос)', 100], ['router', 'Роутер и камеры', 30],
  ['light', 'Свет, 6 LED-ламп', 60], ['tv', 'Телевизор', 100], ['laptop', 'Ноутбук', 60], ['heater', 'Обогреватель', 1000],
];
function runLong(wh, w, maxW) {
  if (w > maxW) return '<span class="run__no">мощности мало</span>';
  const h = (wh * 0.9) / w;
  if (h < 1) return `${Math.max(5, Math.round(h * 60 / 5) * 5)} мин`;
  if (h < 48) return `${(h < 10 ? Math.round(h * 10) / 10 : Math.round(h)).toLocaleString('ru-RU')} ч`;
  const d = h / 24; return `${(d < 10 ? Math.round(d * 10) / 10 : Math.round(d)).toLocaleString('ru-RU')} сут`;
}
function runtimeSection(pre, id = 'runtime') {
  const ef = (k) => { const q = EF.find((x) => x.id === k); return { name: q.name, brand: 'EcoFlow', url: efUrl(pre, q), wh: efBaseWh(q), w: q.w, img: efImg(q, efPack(q), pre, 'run__img', '120px'), cap: q.capacity.split(',')[0] }; };
  const v = products.find((x) => x.id === 'v6000');
  const cols = [ef('river-3-plus'), ef('delta-3-plus'), ef('delta-2-max'), ef('delta-pro-ultra'),
    { name: 'V6000', brand: 'Marstek', url: modelUrl(pre, v), wh: capWh(v).wh, w: powW(v), img: `<img class="run__img" src="${pre}img/${PHOTOS.v6000[0][0]}" alt="${esc(PHOTOS.v6000[0][1])}" loading="lazy" data-source="client" data-subject="${esc(PHOTOS.v6000[0][1])}">`, cap: v.capacity }];
  const fmtW = (w) => (w >= 1000 ? `${(w / 1000).toLocaleString('ru-RU')} кВт` : `${w} Вт`);
  return `  <section class="section run" id="${id}" aria-labelledby="${id}-h">
    <div class="wrap">
      <div class="section-head section-head--row"><h2 id="${id}-h">Сколько проработает станция</h2><a class="link" href="${pre}podbor.html">Посчитать для своих приборов</a></div>
      <div class="run__pick" role="group" aria-label="Модель">${cols.map((c, i) => `<button type="button" class="run__chip" data-run-col="${i + 1}" aria-pressed="${i === 1}">${c.name}</button>`).join('')}</div>
      <div class="run__scroll">
        <table class="run__table" data-col="2">
          <thead><tr><th scope="col"><span class="sr-only">Прибор</span></th>${cols.map((c) => `<th scope="col"><a href="${c.url}">${c.img}<span class="run__name">${c.brand} ${c.name}</span><span class="run__cap">${c.cap} · ${fmtW(c.w)}</span></a></th>`).join('')}</tr></thead>
          <tbody>
${RUN_ITEMS.map(([ic, n, w]) => `            <tr><th scope="row"><span class="run__ap">${ICON(ic)}<span>${n}</span><small>${w.toLocaleString('ru-RU')} Вт</small></span></th>${cols.map((c) => `<td>${runLong(c.wh, w, c.w)}</td>`).join('')}</tr>`).join('\n')}
          </tbody>
        </table>
      </div>
      <p class="run__note">Один прибор от полностью заряженной батареи без доп. блоков, доступно 90% ёмкости. Холодильник и котёл включаются циклами, поэтому на деле работают дольше.</p>
    </div>
  </section>`;
}

// ---- сравнение: станция против генератора и инвертора со свинцовыми АКБ (как у Jackery) ----
const VS = [
  ['Шум и выхлоп', ['ok', 'Тихо, без выхлопа: можно дома'], ['no', 'Шумит и дымит, только на улице'], ['ok', 'Тихо']],
  ['Когда пропал свет', ['ok', 'Переключается сама, за доли секунды'], ['no', 'Нужно выйти, завести и подключить'], ['ok', 'Переключается сам']],
  ['Батарея', ['ok', 'LiFePO4: тысячи циклов зарядки'], ['no', 'Батареи нет, работает, пока есть бензин'], ['no', 'Свинцовые АКБ: сотни циклов, боятся глубокого разряда']],
  ['Обслуживание', ['ok', 'Не нужно'], ['no', 'Бензин, масло, фильтры'], ['no', 'Следить за АКБ и менять их']],
  ['Солнечные панели', ['ok', 'Подключаются напрямую'], ['no', 'Нельзя'], ['no', 'Только с отдельным контроллером']],
  ['Установка', ['ok', 'Включили в розетку, и работает'], ['no', 'Место на улице и проводка'], ['no', 'Монтаж мастером, место под АКБ']],
  ['Перенести', ['ok', 'Переносные модели на ручках и колёсах'], ['no', 'Тяжёлый, вместе с канистрой'], ['no', 'Стоит на месте']],
];
function vsSection(pre) {
  const st = EF.find((x) => x.id === 'delta-3-plus');
  const mark = ([k, t]) => `<span class="vs__v vs__v--${k}">${ICON(k === 'ok' ? 'circle-check' : 'circle-alert')}<span>${t}</span></span>`;
  return `  <section class="section vs" id="vs" aria-labelledby="vs-h">
    <div class="wrap">
      <div class="section-head"><h2 id="vs-h">Станция, генератор или инвертор с АКБ</h2><p class="t-lead">Три способа пережить отключение света. Сравнили по тому, что важно дома.</p></div>
      <div class="vs__scroll">
        <table class="vs__table">
          <thead><tr><th scope="col"><span class="sr-only">Что сравниваем</span></th>
            <th scope="col" class="vs__best"><span class="vs__tag">Наш выбор</span>${efImg(st, efPack(st), pre, 'vs__img', '160px')}<span class="vs__h">Станция EcoFlow или Marstek</span></th>
            <th scope="col">${ICON('fuel')}<span class="vs__h">Бензиновый генератор</span></th>
            <th scope="col">${ICON('battery-charging')}<span class="vs__h">Инвертор со свинцовыми АКБ</span></th></tr></thead>
          <tbody>
${VS.map(([k, a, b, c]) => `            <tr><th scope="row">${k}</th><td class="vs__best">${mark(a)}</td><td>${mark(b)}</td><td>${mark(c)}</td></tr>`).join('\n')}
          </tbody>
        </table>
      </div>
      <div class="btn-row"><a class="btn btn--primary" href="${pre}podbor.html">Подобрать станцию</a><a class="btn btn--secondary" href="${WA_URL}" target="_blank" rel="noopener">Спросить в WhatsApp</a></div>
    </div>
  </section>`;
}

function homePage() {
  const pre = '';
  const uses = SCENARIOS.map((s, i) => {
    return `        <a class="use use--photo use--${i === 0 ? 'big' : 'small'} m-zoom" href="podbor.html?s=${s.id}">
          ${useImg(s.id, i === 0 ? '(max-width: 639px) 100vw, 720px' : '(max-width: 639px) 50vw, 360px')}
          <span class="use__text"><h3>${s.word}</h3><span>${s.line}</span></span>
          <span class="use__go" aria-hidden="true">→</span>
        </a>`;
  }).join('\n');
  const popular = ['v6000', 'venus-x', 'venus-e-max', 'm2200'].map((id) => productTile(products.find((p) => p.id === id), pre))
    .concat(['delta-2', 'delta-3-plus', 'river-3-plus', 'delta-pro-ultra'].map((id) => efTile(EF.find((p) => p.id === id), pre))).join('\n');
  const mk = (id) => productTile(products.find((p) => p.id === id), pre).replace('span-3', 'span-6');
  const ef = (id) => efTile(EF.find((p) => p.id === id), pre, 6);
  const efHero = EF.find((p) => p.id === 'delta-3-max-plus'); const dpu = EF.find((p) => p.id === 'delta-pro-ultra'); const sux = EF.find((p) => p.id === 'stream-ultra-x');
  return `${head({ pre, title: 'SolarTech: накопители Marstek и станции EcoFlow в Бишкеке', desc: 'Накопители Marstek и портативные станции EcoFlow для дома, дачи, бизнеса и кемпинга. Подбор модели под ваши приборы за минуту и расчёт в WhatsApp.', moment: 'iris-opens' })}
<body class="page-index store">
<!-- type: product · site-kind tech · kind tech
     deal: palette steel-orange, type geist, hero product (dark banner), nav-cards, footer-dark, rhythm dark-band, buttons solid, mark arc
     layout: плотная вёрстка магазина по образцу EcoFlow (решение владельца): секции по содержимому, не в экран
     moments: iris-opens in #pick (the dark band)
     client slots to come: photographs and videos of real installations (дом, дача, бизнес) -->
${nav({ pre, current: 'index', action: ['podbor.html', 'Подобрать <span class="nav-x">станцию</span>'] })}

<main id="top">
${heroSlides(pre, efHero, dpu)}

  <section class="limband" aria-labelledby="lb-h">
    <div class="wrap limband__in">
      <div><h2 id="lb-h">Вечером выбивает счётчик?</h2><p>Лимит 3 кВт с 18 до 22: отметьте приборы и узнайте, что поможет. <a href="limit-ky.html" hreflang="ky">Кыргызча</a></p></div>
      <a class="btn btn--primary" href="limit.html#check">Проверить мой дом${arrow}</a>
    </div>
  </section>

  <section class="section" id="use" aria-labelledby="use-h">
    <div class="wrap">
      <div class="section-head section-head--row"><h2 id="use-h">Накопитель для любой задачи</h2><a class="link" href="podbor.html">Подобрать за минуту</a></div>
      <div class="uses">
${uses}
      </div>
    </div>
  </section>

${storyBlock({ id: 'story', h: 'Свет там, где нет сети', line: 'Юрта на Сон-Куле, дача в горах, кошара на джайлоо: солнечные панели и накопитель дают свет за сотни километров от города.', cta: 'Смотреть, как это устроено →', href: 'story.html', img: '<img class="story__bg" src="img/story-songkol.webp" srcset="img/sm/story-songkol.webp 900w, img/story-songkol.webp 1276w" sizes="100vw" width="1276" height="768" alt="" aria-hidden="true" loading="lazy">' })}

${mkGrid([
  ['v6000', 'v6000-life2', '15 кВт·ч и 6 кВт: около 15 часов при нагрузке 1 кВт'],
  ['venus-e-max', 'venus-e-max-life', '10 кВт·ч для квартиры и дачи, в обычную розетку'],
  ['venus-x', 'venus-x-life', 'Резерв для дома и солнечных панелей'],
  ['m2200', 'm2200-life', 'Переносная станция для дачи и поездок'],
])}

  <section class="section ground-inverse" id="pick" aria-labelledby="pick-h" data-moment="iris-opens" data-moment-opts='{"from": "base"}'>
    <div class="wrap">
      <div class="grid grid--middle">
        <div class="span-6 stack-4">
          <h2 id="pick-h">Подбор станции за 3 шага</h2>
          <p class="t-lead">Отметьте, что должно работать без сети. Покажем подходящую модель и сколько часов она продержит ваши приборы.</p>
          <div class="btn-row"><a class="btn btn--primary" href="podbor.html">Подобрать станцию</a></div>
        </div>
        <ol class="pick__steps span-6 start-7">
          <li><span class="steps__n">1</span><b>Где</b><span>дом, дача, бизнес или кемпинг</span></li>
          <li><span class="steps__n">2</span><b>Приборы</b><span>холодильник, котёл, свет и другие</span></li>
          <li><span class="steps__n">3</span><b>Результат</b><span>модель, часы работы, расчёт в WhatsApp</span></li>
        </ol>
      </div>
    </div>
  </section>

${gridTiles([
  { p: dpu, ph: efLife(dpu)[0], sub: 'Весь дом при отключениях: 6 900 Вт' },
  { p: sux, ph: efLife(sux)[0], sub: 'Домашняя батарея для солнечных панелей' },
  { p: EF.find((x) => x.id === 'delta-2-max'), ph: efLife(EF.find((x) => x.id === 'delta-2-max'))[0], sub: '2 048 Вт·ч и 2 400 Вт для дома и дачи' },
  { p: EF.find((x) => x.id === 'delta-3-plus'), ph: efLife(EF.find((x) => x.id === 'delta-3-plus'))[0], sub: 'Станция для дома, растёт до 5 кВт·ч' },
])}


${collectionBlock({ id: 'c-home', h: 'Резерв для дома', line: 'Холодильник, котёл и свет при отключениях', link: 'podbor.html?s=home',
  photo: efImg(dpu, dpu.photos.find((x) => x.file === 'delta-pro-ultra-3.webp'), pre, 'coll__img frame__img', '(max-width: 639px) 100vw, 720px'),
  items: [mk('v6000'), mk('venus-x'), ef('delta-pro-3'), ef('delta-3-plus')] })}

${collectionBlock({ id: 'c-trip', h: 'Дача и поездки', line: 'Розетка там, где нет сети', link: 'podbor.html?s=camp',
  photo: (() => { const q = EF.find((x) => x.id === 'delta-2'); return efImg(q, efLife(q)[1], pre, 'coll__img frame__img', '(max-width: 639px) 100vw, 720px'); })(),
  items: [ef('river-3-plus'), ef('delta-3-classic'), mk('m2200'), mk('m1200')] })}

${collectionBlock({ id: 'c-flat', h: 'Квартира и балкон', line: 'Включаются в обычную розетку', link: 'podbor.html?s=dacha',
  photo: lifeImg('venus-e-max-life2', 'coll__img frame__img', '(max-width: 639px) 100vw, 720px'),
  items: [mk('venus-e-max'), mk('venus-e-4'), ef('stream-ultra-x'), ef('delta-2')] })}

  <section class="banner banner--photo" aria-labelledby="b-solar">
    ${efImg(sux, efLife(sux)[1] || efLife(sux)[0], pre, 'banner__bg', '100vw').replace(/alt="[^"]*"/, 'alt=""').replace('<img ', '<img aria-hidden="true" ')}
    <div class="wrap banner__in">
      <h2 id="b-solar">Солнечные станции под ключ</h2>
      <p class="banner__line">Панели, инверторы Deye, накопители Marstek и EcoFlow STREAM: ставим вместе, считаем под ваш дом.</p>
      <div class="banner__links"><a class="link" href="${WA_URL}" target="_blank" rel="noopener">Обсудить станцию в WhatsApp</a><a class="link" href="podbor.html">Подобрать накопитель</a></div>
    </div>
  </section>

${runtimeSection(pre)}

${vsSection(pre)}

  <section class="section" id="why" aria-labelledby="why-h">
    <div class="wrap">
      <div class="section-head"><h2 id="why-h">Почему SolarTech: 4 причины</h2></div>
      <ul class="why">
        <li><b>Официальный представитель</b><span>Marstek и Blue Carbon, партнёр EcoFlow</span></li>
        <li><b>Дистрибьютор Deye</b><span>инверторы для солнечных станций</span></li>
        <li><b>Установка под ключ</b><span>ставим накопители и солнечные станции</span></li>
        <li><b>Расчёт в WhatsApp</b><span>модель и цена под ваши приборы</span></li>
      </ul>
    </div>
  </section>

${requestSection({ pre, img: 'venus-e-gen3-2.webp', alt: 'Накопитель Marstek VENUS E GEN 3.0 на ножках', lead: 'Напишите, какая модель нужна и что от неё питать. Заявка откроется в WhatsApp, там же пришлём цену и срок поставки в Бишкек.' })}
</main>

${footer({ pre, credits: 'Фото EcoFlow: EcoFlow. Фото Marstek в интерьере: Marstek. ' + stockCredits(['biz']) + ' ' })}

${scripts(pre)}`;
}

function podborPage() {
  const pre = '';
  const sc = SCENARIOS.map((s, i) => {
    return `<label class="pk"><input type="radio" name="scenario" value="${s.id}"${i === 0 ? ' checked' : ''}><span class="pk__media">${useImg(s.id, '(max-width: 639px) 50vw, 320px', 'pk__photo')}</span><span class="pk__name">${s.word}</span><span class="pk__line">${s.line}</span></label>`;
  }).join('\n            ');
  const card = (id, name, w, h, on, icon) => `
              <li class="calc__row apl" data-ap="${id}"${id.startsWith('own') ? ` data-name="${esc(name)}"` : ''}>
                <label class="apl__top"><input type="checkbox" name="ap" value="${id}"${on ? ' checked' : ''}>${ICON(icon)}<span class="apl__name">${esc(name)}</span></label>
                <div class="apl__nums">
                  <label class="calc__num"><span class="apl__k">Мощность</span><span class="sr-only">${esc(name)}: мощность, Вт</span><input type="number" inputmode="numeric" min="1" max="10000" step="10" value="${w}" data-w><span aria-hidden="true">Вт</span></label>
                  <label class="calc__num"><span class="apl__k">Часов в сутки</span><span class="sr-only">${esc(name)}: часов в сутки</span><input type="number" inputmode="decimal" min="0" max="24" step="0.5" value="${h}" data-h><span aria-hidden="true">ч</span></label>
                </div>
              </li>`;
  const rows = APPLIANCES.map(([id, name, w, h]) => card(id, name, w, h, SCENARIOS[0].on.includes(id), id)).join('');
  return `${head({ pre, title: 'Подбор накопителя Marstek за 3 шага | SolarTech', desc: 'Отметьте приборы, которые должны работать без сети: подберём накопитель Marstek и посчитаем, на сколько часов его хватит. Расчёт в WhatsApp.', moment: 'iris-opens' })}
<body class="page-podbor store">
<!-- type: product · site-kind tech · kind tech
     deal: palette steel-orange, type geist, nav-cards, footer-dark, buttons solid, mark arc
     layout: пошаговый подбор по образцу EcoFlow (решение владельца)
     moments: iris-opens on the result (#result, the dark band) -->
${nav({ pre, current: 'podbor', action: ['#result', 'Мой результат'] })}

<main id="top">
  <section class="section calc-page" id="podbor" aria-labelledby="podbor-h">
    <div class="wrap">
      <div class="section-head"><h1 id="podbor-h">Подбор станции Marstek или EcoFlow</h1></div>
      <form class="wiz" data-calc aria-label="Подбор накопителя" onsubmit="return false">
        <ol class="wiz__bar" aria-label="Шаги"><li data-bar="1" class="is-on">Где</li><li data-bar="2">Приборы</li><li data-bar="3">Результат</li></ol>

        <fieldset class="wiz__step" data-step="1">
          <legend><h2>Где нужен свет?</h2></legend>
          <div class="pks">
            ${sc}
          </div>
          <div class="wiz__nav"><button class="btn btn--primary" type="button" data-next>Дальше: приборы</button></div>
        </fieldset>

        <fieldset class="wiz__step" data-step="2">
          <legend><h2>Что подключаете?</h2></legend>
          <p class="muted">Мощность и часы в сутки примерные, их можно поправить.</p>
          <div class="wiz__sum" aria-live="polite">Энергия в сутки: <b data-r-need>…</b><span>Всё сразу: <b data-r-peak>…</b></span></div>
          <ul class="calc__list apls">${rows}
              <li class="apl apl--own">
                <p class="apl__name">${ICON('custom')} Свой прибор</p>
                <label class="field"><span>Название</span><input type="text" data-own-name placeholder="Например, обогреватель"></label>
                <div class="apl__nums">
                  <label class="calc__num"><span class="apl__k">Мощность</span><input type="number" inputmode="numeric" min="1" max="10000" step="10" value="500" data-own-w aria-label="Свой прибор: мощность, Вт"><span aria-hidden="true">Вт</span></label>
                  <label class="calc__num"><span class="apl__k">Часов в сутки</span><input type="number" inputmode="decimal" min="0" max="24" step="0.5" value="2" data-own-h aria-label="Свой прибор: часов в сутки"><span aria-hidden="true">ч</span></label>
                </div>
                <button class="btn btn--secondary" type="button" data-own-add>Добавить прибор</button>
              </li>
          </ul>
          <div class="wiz__nav"><button class="btn btn--secondary" type="button" data-back>Назад</button><button class="btn btn--primary" type="button" data-next>Показать результат</button></div>
        </fieldset>
      </form>
    </div>
  </section>

  <section class="section ground-inverse" id="result" aria-labelledby="result-h" data-moment="iris-opens" data-moment-opts='{"from": "base"}'>
    <div class="wrap">
      <div class="grid grid--middle res" aria-live="polite">
        <div class="span-5 res__pic"><img data-r-img src="img/venus-x-1.webp" alt="Накопитель Marstek VENUS X: чёрная панель и серебристый торец" width="571" height="1200"></div>
        <div class="span-7 start-6 stack-4">
          <p class="t-label res__tag" data-r-label>Рекомендуем</p>
          <p class="res__h">Мы подобрали станцию под ваши приборы</p>
          <h2 id="result-h" data-r-name>Marstek VENUS X</h2>
          <p class="res__big"><span data-r-hours>…</span> <span class="calc__unit">часов работы ваших приборов</span></p>
          <div class="btn-row"><a class="btn btn--primary" data-r-wa href="${WA_URL}" target="_blank" rel="noopener">Получить расчёт в WhatsApp</a><a class="btn btn--secondary" data-r-url href="models/venus-x.html">О модели</a><a class="btn btn--secondary" href="#podbor" data-restart>Назад к приборам</a></div>
          <dl class="res__facts">
            <div><dt>Ёмкость</dt><dd data-r-cap>…</dd></div>
            <div><dt>Мощность</dt><dd data-r-pow>…</dd></div>
            <div><dt>Нужно в сутки</dt><dd data-r-need2>…</dd></div>
            <div><dt>Цена</dt><dd data-r-price>по запросу</dd></div>
          </dl>
          <p class="res__more" data-r-more></p>
          <p class="t-small muted">Расчёт примерный: 90% ёмкости, без пусковых токов.</p>
        </div>
      </div>
    </div>
  </section>

${accSection(pre, ['panel-110', 'panel-220', 'panel-400', 'alt-600'])}

${energySection(pre)}
</main>

${footer({ pre, credits: 'Фото EcoFlow: EcoFlow. Иконки: Lucide (ISC). ' + stockCredits(['biz']) + ' ', bar: { wa: WA_URL, alt: ['#result', 'Мой результат'] } })}

<script type="application/json" id="calc-data">${JSON.stringify(calcData(pre))}</script>
<script src="calc.js?v=${VER('calc.js')}" defer></script>
${scripts(pre)}`;
}
// ---------- EcoFlow (data/ecoflow.json): каталог, страницы моделей, фото EcoFlow по дилерскому договору ----------
const EF = JSON.parse(fs.readFileSync(path.join(root, 'data/ecoflow.json'), 'utf8')).products;
const EF_LINES = {
  portable: { id: 'river', word: 'RIVER и TRAIL', short: 'Портативные', h2: 'Портативные станции RIVER и TRAIL', menu: 'Лёгкие станции для поездок и дачи' },
  delta: { id: 'delta', word: 'DELTA', short: 'DELTA', h2: 'Станции DELTA для дома и дачи', menu: 'Мощные станции на 1–10 кВт·ч' },
  pro: { id: 'pro', word: 'DELTA Pro', short: 'Весь дом', h2: 'Резерв для всего дома: DELTA Pro', menu: 'Питание всего дома при отключениях' },
  stream: { id: 'stream', word: 'STREAM', short: 'STREAM', h2: 'Домашние батареи STREAM', menu: 'Батареи для солнечных панелей' },
};
const AW = JSON.parse(fs.readFileSync(path.join(root, 'data/awards.json'), 'utf8'));
// лента наград: только подтверждённые награды производителей, с подписью, какая модель её получила
function awardsStrip({ id, h, items }) {
  return `  <section class="section awards" id="${id}" aria-labelledby="${id}-h">
    <div class="wrap">
      <h2 class="awards__h" id="${id}-h">${h}</h2>
      <ul class="awards__list">${items.map((a) => `<li class="award"><a href="${a.src}" target="_blank" rel="noopener">${ICON('award')}<b>${a.name}</b><span>${a.for}</span></a></li>`).join('')}</ul>
    </div>
  </section>`;
}
const awardBadge = (id, brand) => (AW.models[id] || []).map((i) => { const a = AW[brand][i]; return `<p class="pdp__award">${ICON('award')}<span>${a.name}${/Series/.test(a.for) ? ` — серия ${a.for.replace(' Series', '')}` : ''}</span></p>`; }).join('');
const EFX = JSON.parse(fs.readFileSync(path.join(root, 'data/ecoflow-extra.json'), 'utf8'));
const efTitle = (p) => `EcoFlow ${p.name}`;
// базовая ёмкость одного блока (цена указана за него, без дополнительных батарей)
const efBaseWh = (p) => { const m = p.capacity.match(/^([\d\s,]+)\s*(кВт·ч|Вт·ч)/); return num(m[1]) * (m[2] === 'кВт·ч' ? 1000 : 1); };
const efUrl = (pre, p) => `${pre}ecoflow/${p.id}.html`;
const kgs = (n) => `≈ ${n.toLocaleString('ru-RU')} сом`;
const efLife = (p) => p.photos.filter((x) => x.role === 'life' && x.w >= 900);
function efAlt(p, ph) { return ph.role === 'pack' ? `Станция ${efTitle(p)}` : `${efTitle(p)} в работе`; }
function efImg(p, ph, pre, cls, sizes = '(max-width: 639px) 100vw, 640px', lazy = true) {
  return `<img class="${cls}" src="${pre}img/ef/${ph.file}" srcset="${pre}img/sm/ef-${ph.file} 640w, ${pre}img/ef/${ph.file} ${ph.w}w" sizes="${sizes}" width="${ph.w}" height="${ph.h}" alt="${esc(efAlt(p, ph))}"${lazy ? ' loading="lazy"' : ' fetchpriority="high"'} data-source="client" data-subject="${esc(efAlt(p, ph))}">`;
}
const efPack = (p) => p.photos.find((x) => x.role === 'pack');
function efTile(p, pre, span = 3) {
  return `        <a class="tile ptile span-${span}" href="${efUrl(pre, p)}">
          <div class="tile__media">${efImg(p, efPack(p), pre, 'tile__cut', '(max-width: 639px) 50vw, 320px')}</div>
          <div class="tile__head"><h3>${efTitle(p)}</h3></div>
          <p class="tile__facts">${p.capacity} · ${p.power}</p>
          <p class="ptile__price">${kgs(p.price_kgs)}</p>
        </a>`;
}
// фото во всю ширину с заголовком по центру (как баннеры EcoFlow)
function photoBanner({ p, ph, pre, id, h, line, links, eager = false }) {
  return `  <section class="banner banner--photo" aria-labelledby="${id}">
    ${efImg(p, ph, pre, 'banner__bg', '100vw', !eager).replace(/alt="[^"]*"/, 'alt=""').replace('<img ', '<img aria-hidden="true" ')}
    <div class="wrap banner__in">
      <h2 id="${id}">${h}</h2>
      <p class="banner__line">${line}</p>
      <div class="banner__links">${links}</div>
    </div>
  </section>`;
}
const efMenuCards = (pre) => Object.entries(EF_LINES).map(([k, L]) => {
  const first = EF.find((p) => p.line === k); const n = EF.filter((p) => p.line === k).length;
  return `            <a class="menu-card span-3" href="${pre}ecoflow.html#${L.id}">
              <div class="panel"><img class="frame__img" src="${pre}img/sm/ef-${efPack(first).file}" alt="" loading="lazy" width="640" height="640"></div>
              <span class="t-card">${L.word}: ${n} ${plural(n, 'модель', 'модели', 'моделей')}</span>
              <span class="t-small muted">${L.menu}</span>
            </a>`;
}).join('\n');

// ---------- Deye: прайс Blue Carbon (data/deye.json), страница deye.html ----------
const MKK = JSON.parse(fs.readFileSync(path.join(root, 'data/marstek-kits.json'), 'utf8'));
const DEYE = JSON.parse(fs.readFileSync(path.join(root, 'data/deye.json'), 'utf8'));
const deyeById = (id) => DEYE.models.find((m) => m.id === id);
const kitPrice = (k) => k.items.reduce((t, [id, n]) => t + deyeById(id).price * n, 0);
const fmtKwh = (wh) => (wh / 1000).toLocaleString('ru-RU', { maximumFractionDigits: 2 });
const som = (n) => `${n.toLocaleString('ru-RU')} сом`;
function deyeTile(m, pre) {
  const tag = m.kind === 'hybrid' ? '<span class="dtag dtag--ok">Работает при отключениях</span>' : m.kind === 'grid' ? '<span class="dtag dtag--no">Без АКБ: при отключении тоже выключается</span>' : '<span class="dtag">Аккумулятор LiFePO4</span>';
  const wa = `${WA_URL}?text=${encodeURIComponent(`Здравствуйте! Интересует Deye ${m.name} (на сайте ${som(m.price)}). Есть в наличии?`)}`;
  return `        <article class="tile ptile dtile span-3" id="${m.id}">
          <div class="tile__media"><img class="tile__cut" src="${pre}img/deye/${m.img}.webp" alt="Deye ${esc(m.name)}" loading="lazy" data-source="client" data-subject="Deye ${esc(m.name)}"></div>
          <div class="tile__head"><h3>Deye ${m.name}</h3></div>
          <p class="tile__facts">${m.desc}</p>
          ${tag}
          <p class="ptile__price">${som(m.price)}</p>
          <a class="link" href="${wa}" target="_blank" rel="noopener">Узнать о наличии</a>
        </article>`;
}
function deyePage() {
  const pre = '';
  const inv = DEYE.models.filter((m) => m.kind !== 'battery'); const bats = DEYE.models.filter((m) => m.kind === 'battery');
  const kits = DEYE.kits.map((k) => {
    const lines = k.items.map(([id, n]) => `<li>${n > 1 ? `${n} × ` : ''}Deye ${deyeById(id).name}<span>${som(deyeById(id).price * n)}</span></li>`).join('');
    const wa = `${WA_URL}?text=${encodeURIComponent(`Здравствуйте! Интересует комплект Deye «${k.name}» (на сайте ${som(kitPrice(k))}). Хочу расчёт с панелями и монтажом.`)}`;
    return `        <article class="kit span-4" id="${k.id}">
          <div class="kit__pic"><img class="cut" src="${pre}img/deye/${deyeById(k.items[0][0]).img}.webp" alt="" loading="lazy"><img class="cut kit__bat" src="${pre}img/deye/${deyeById(k.items[1][0]).img}.webp" alt="" loading="lazy"></div>
          <h3>${k.name}</h3>
          <p class="kit__for">${k.for}</p>
          <p class="kit__facts">${k.w / 1000} кВт · ${fmtKwh(k.wh)} кВт·ч</p>
          <ul class="kit__list">${lines}</ul>
          <p class="kit__price">${som(kitPrice(k))}</p>
          <a class="btn btn--primary" href="${wa}" target="_blank" rel="noopener">Расчёт под ключ в WhatsApp</a>
        </article>`;
  }).join('\n');
  const solarWa = `${WA_URL}?text=${encodeURIComponent('Здравствуйте! Хочу расчёт солнечной станции на Deye под ключ: панели, инвертор, аккумулятор и монтаж.')}`;
  return `${head({ pre, title: 'Инверторы и аккумуляторы Deye в Бишкеке: цены | SolarTech', desc: 'Гибридные и сетевые инверторы Deye 15–50 кВт и аккумуляторы LiFePO4 16 и 40 кВт·ч. Цены в сомах, гарантия 5 лет, расчёт солнечной станции под ключ в WhatsApp.' })}
<body class="page-deye store">
<!-- type: product · site-kind tech · kind tech
     layout: каталог-прайс Deye (дистрибьютор Blue Carbon); фото из прайса владельца -->
${nav({ pre, current: 'deye', action: [solarWa, 'Расчёт <span class="nav-x">станции</span>'] })}

<main id="top">
  <section class="hero hero--banner hero--center studio studio--dark" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text hero__in">
      <div class="hero__head">
        <div>
          <h1 id="hero-h">Deye: инверторы и аккумуляторы</h1>
          <p class="hero__lead">Трёхфазные системы 15–50 кВт для коттеджей, бизнеса и солнечных станций. Дистрибьютор Deye в Кыргызстане, гарантия 5 лет.</p>
        </div>
        <div class="btn-row"><a class="btn btn--primary" href="#kits">Готовые комплекты</a><a class="btn btn--secondary" href="${solarWa}" target="_blank" rel="noopener">Расчёт под ключ</a></div>
      </div>
    </div></div>
  </section>

  <section class="section dnote-sec" aria-labelledby="choose-h">
    <div class="wrap">
      <h2 id="choose-h" class="dnote__h">Гибридный или сетевой</h2>
      <div class="dnote">
        <div><b>Гибридный инвертор</b><span>работает с аккумулятором: при отключении дом или бизнес продолжает работать. Нужен для резерва.</span></div>
        <div><b>Сетевой инвертор</b><span>без аккумулятора: только экономит на счетах днём. Когда пропадает свет, он тоже отключается.</span></div>
        <div><b>Для частного дома с одной фазой</b><span>проще накопители <a href="catalog.html">Marstek</a>: V6000 или VENUS, включаются без проекта.</span></div>
      </div>
    </div>
  </section>

  <section class="section" id="kits" aria-labelledby="kits-h">
    <div class="wrap">
      <div class="section-head section-head--row"><h2 id="kits-h">Готовые комплекты</h2><a class="link" href="podbor.html?s=biz">Подобрать под приборы</a></div>
      <div class="grid grid--top">
${kits}
      </div>
      <p class="t-small muted kits__note">Цена комплекта — сумма по прайсу. Солнечные панели, монтаж и доставка по КР считаются отдельно.</p>
    </div>
  </section>

  <section class="section" id="inverters" aria-labelledby="inv-h">
    <div class="wrap">
      <div class="section-head"><h2 id="inv-h">Инверторы Deye</h2></div>
      <div class="grid grid--top">
${inv.map((m) => deyeTile(m, pre)).join('\n')}
      </div>
    </div>
  </section>

  <section class="section" id="batteries" aria-labelledby="bat-h">
    <div class="wrap">
      <div class="section-head"><h2 id="bat-h">Аккумуляторы Deye</h2></div>
      <div class="grid grid--top">
${bats.map((m) => deyeTile(m, pre)).join('\n')}
      </div>
      <p class="t-small muted kits__note">SE-F16 (48 В) подходит к SUN-15K и SUN-20K, GB-L40 Lite (высоковольтный) — к SUN-30K и SUN-50K-SG02HP3.</p>
    </div>
  </section>

${requestSection({ pre, img: 'venus-e-gen3-2.webp', alt: '', lead: 'Напишите, что нужно питать и сколько фаз в щите. Заявка откроется в WhatsApp: подберём инвертор, аккумулятор и панели, посчитаем монтаж.' }).replace(/<div class="request__pic">.*?<\/div>/s, `<div class="request__pic"><img class="cut" src="${pre}img/deye/sun-20k.webp" alt="Гибридные инверторы Deye" loading="lazy"></div>`)}
</main>

${footer({ pre, credits: 'Фото Deye: Deye. ' })}

${scripts(pre)}`;
}

// Blue Carbon: станции «всё в одном» и аккумуляторы со склада в Бишкеке (data/bluecarbon.json)
const BC = JSON.parse(fs.readFileSync(path.join(root, 'data/bluecarbon.json'), 'utf8'));
const stockLine = (n) => (n > 0 ? `<span class="dtag dtag--ok">В наличии в Бишкеке: ${n} шт.</span>` : '<span class="dtag">Под заказ</span>');
function bcPage() {
  const pre = '';
  const wa = (t) => `${WA_URL}?text=${encodeURIComponent(t)}`;
  const card = (x, span) => `        <article class="kit bckit span-${span}" id="${x.id}">
          <div class="kit__pic bckit__pic"><img class="cut" src="${pre}img/bc/${x.img}" alt="Blue Carbon ${esc(x.name)}" loading="lazy" data-source="client" data-subject="Blue Carbon ${esc(x.name)}"></div>
          <div class="bckit__body">
            <h3>${x.name}</h3>
            ${x.model ? `<p class="kit__facts">${x.model}</p>` : ''}
            <p class="kit__for">${x.for || x.desc}</p>
            <ul class="kit__list">${x.facts.map(([a, b]) => `<li>${a}<span>${b}</span></li>`).join('')}</ul>
            ${stockLine(x.stock)}
            <p class="kit__price">${som(x.price)}</p>
            <a class="btn btn--primary" href="${wa(`Здравствуйте! Интересует Blue Carbon ${x.name} (на сайте ${som(x.price)}). Хочу расчёт с монтажом.`)}" target="_blank" rel="noopener">Заказать в WhatsApp</a>
          </div>
        </article>`;
  const ask = wa('Здравствуйте! Хочу подобрать станцию Blue Carbon для дома.');
  return `${head({ pre, title: 'Станции Blue Carbon 6 и 12 кВт в Бишкеке: цены и наличие | SolarTech', desc: 'Smart Power Station Blue Carbon: инвертор и аккумулятор LiFePO4 15 или 30 кВт·ч в одном корпусе. При отключении дом переходит на батарею за 10 мс. В наличии в Бишкеке.' })}
<body class="page-bc store">
<!-- type: product · site-kind tech · kind tech
     layout: прайс Blue Carbon со склада; фото из каталога Blue Carbon -->
${nav({ pre, current: 'bc', action: [ask, 'Подобрать <span class="nav-x">станцию</span>'] })}

<main id="top">
  <section class="hero hero--banner hero--center studio studio--dark" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text hero__in">
      <div class="hero__head">
        <div>
          <h1 id="hero-h">Blue Carbon: свет в доме при отключениях</h1>
          <p class="hero__lead">Инвертор и аккумулятор в одном корпусе. Пропал свет — дом за 10 мс переходит на батарею, котёл и холодильник не выключаются. Станции на складе в Бишкеке.</p>
        </div>
        <div class="btn-row"><a class="btn btn--primary" href="#stations">Станции и цены</a><a class="btn btn--secondary" href="${ask}" target="_blank" rel="noopener">Спросить в WhatsApp</a></div>
      </div>
    </div></div>
  </section>

  <section class="section bc-scene" aria-label="Станция Blue Carbon в доме">
    <div class="wrap"><picture><source media="(max-width:639px)" srcset="${pre}img/bc/house-night-m.webp"><img class="bc-scene__img" src="${pre}img/bc/house-night.webp" alt="Дом с солнечными панелями ночью: свет горит от станции Blue Carbon" loading="lazy" data-source="client" data-subject="дом со станцией Blue Carbon"></picture></div>
  </section>

  <section class="section dnote-sec" aria-labelledby="how-h">
    <div class="wrap">
      <h2 id="how-h" class="dnote__h">Как работает станция</h2>
      <div class="dnote">
        <div><b>Есть свет</b><span>дом питается от сети, станция заряжает аккумулятор. Днём заряжать могут и солнечные панели.</span></div>
        <div><b>Свет пропал</b><span>за 10 мс станция переключает дом на аккумулятор. Компьютер и котёл не перезагружаются.</span></div>
        <div><b>Чего она не делает</b><span>не отдаёт энергию в сеть и не берёт одновременно из сети и батареи. Если вечером выбивает лимит 3 кВт, нужна система с датчиком тока: <a href="limit.html">как решить лимит</a>.</span></div>
      </div>
    </div>
  </section>

  <section class="section" id="stations" aria-labelledby="st-h">
    <div class="wrap">
      <div class="section-head"><h2 id="st-h">Станции Smart Power Station</h2></div>
      <div class="grid grid--top">
${BC.stations.map((x) => card(x, 6)).join('\n')}
      </div>
      <p class="t-small muted kits__note">Цена станции без солнечных панелей, монтажа и доставки по КР. Гарантия на аккумулятор — 10 лет или 6 000 циклов, на инвертор — 5 лет.</p>
    </div>
  </section>

  <section class="section" id="batteries" aria-labelledby="bat-h">
    <div class="wrap">
      <div class="section-head"><h2 id="bat-h">Аккумуляторы</h2></div>
      <div class="grid grid--top">
${BC.batteries.map((x) => card(x, 6)).join('\n')}
      </div>
    </div>
  </section>

${requestSection({ pre, img: 'venus-e-gen3-2.webp', alt: '', lead: 'Напишите, что должно работать при отключении: котёл, насос, холодильник, свет. Заявка откроется в WhatsApp, подберём станцию и посчитаем монтаж.' }).replace(/<div class="request__pic">.*?<\/div>/s, `<div class="request__pic"><img class="cut" src="${pre}img/bc/station-6-15.webp" alt="Станция Blue Carbon 6 кВт" loading="lazy"></div>`)}
</main>

${footer({ pre, credits: 'Фото Blue Carbon: каталог Blue Carbon. ' })}

${scripts(pre)}`;
}

// ---------- «Лимит 3 кВт» (limit.html и limit-ky.html) ----------
// Посадочная под ограничение НЭСК: в часы пик (07–09 и 18–22) частный дом берёт из сети не больше 3 кВт.
// Расчёт батареи честный (как в академии bcbot): перегруз держим все 4 вечерних часа, доступно 90% ёмкости.
// Не обещаем: «забудьте об отключениях», окупаемость, ставку и платёж кредита, вывод в сеть.
// Кыргызский текст — черновик, нужна проверка носителем языка.
const LIMIT_AP = [
  // id, ru, ky, Вт, вид: heavy — мощный прибор, base — работает всегда, heat — электроотопление
  ['kettle', 'Чайник', 'Чайнек', 2000, 'heavy'], ['heater', 'Обогреватель', 'Жылыткыч', 1500, 'heavy'],
  ['stove', 'Электроплита', 'Электр плита', 1500, 'heavy'], ['oven', 'Духовка', 'Духовка', 2000, 'heavy'],
  ['washer', 'Стиралка', 'Кир жуугуч', 2000, 'heavy'], ['water', 'Бойлер', 'Бойлер', 1500, 'heavy'],
  ['micro', 'Микроволновка', 'Микротолкун', 1000, 'heavy'], ['ac', 'Кондиционер', 'Кондиционер', 1000, 'heavy'],
  ['fridge', 'Холодильник', 'Муздаткыч', 150, 'base'], ['light', 'Свет и ТВ', 'Жарык, ТВ', 300, 'base'],
  ['pump', 'Котёл (насос)', 'Казан (насос)', 100, 'base'], ['eheat', 'Электрокотёл', 'Электр казан', 6000, 'heat'],
];
const LIMIT_ON = ['kettle', 'heater', 'fridge', 'light'];
// кредит «Тёплый дом» BAKAI Банка (условия подтвердил банк, 12.2026): 6% годовых, до 60 мес., до 1 млн сом,
// частные дома Бишкека и прилегающих районов, накопители входят. Решение о кредите принимает банк.
const LOAN = { rate: 6, months: 60 };
const loanPay = (sum) => { const r = LOAN.rate / 100 / 12; return Math.round(sum * r / (1 - (1 + r) ** -LOAN.months)); };
const LT = {
  ru: {
    file: 'limit.html', other: ['limit-ky.html', 'Кыргызча'], lang: 'ru',
    title: 'Лимит 3 кВт: почему вечером выбивает счётчик и что поможет | SolarTech',
    desc: 'Чайник и обогреватель вместе — 3,5 кВт, и счётчик отключает дом. Проверьте свой дом за минуту: отметьте приборы и узнайте, какая батарея удержит нагрузку в лимите.',
    h1: 'Чайник + обогреватель = 3,5&nbsp;кВт. Счётчик выключит дом.',
    lead: 'С 7 до 9 утра и с 18 до 22 вечера частный дом может брать из сети не больше 3 кВт. Отметьте, что у вас включено вечером, — покажем, выбьет ли счётчик и что поможет.',
    check: 'Проверить мой дом', how: 'Как это работает',
    q1: 'Что у вас работает вечером одновременно?', q1s: 'Нажмите на приборы, которые бывают включены вместе. Рядом мощность в кВт, примерно.',
    now: 'Сейчас', limit: 'лимит 3 кВт', q2: 'Сколько часов держать дом, если свет отключат?',
    hours: [['0', 'Не нужно'], ['4', '4 часа'], ['8', '8 часов'], ['12', '12 часов']],
    noscript: 'Калькулятор работает с включённым JavaScript. Напишите нам в WhatsApp — посчитаем вручную.',
    scenes_h: 'Знакомо?',
    scenes: [['19:00, ужин', 'Чайник, плита и обогреватель в детской. Щелчок — и весь дом в темноте.'], ['Суббота, стирка', 'Стиральная машина греет воду, кто-то включил духовку. Снова идёте к счётчику.'], ['Утро перед работой', 'Чайник и водонагреватель. Счётчик отключает, а через 10 минут выходить.']],
    steps_h: 'Как батарея держит лимит', steps: [['Заряд, когда лимита нет', 'Днём и ночью батарея набирает энергию из сети или от солнечных панелей.'], ['Датчик видит перегруз', 'Вечером датчик тока в щитке замечает, что дом берёт больше 3 кВт.'], ['Разницу даёт батарея', 'Батарея добавляет недостающее, счётчик видит меньше 3 кВт и не отключает.']],
    port_note: 'Переносная станция проще: заряжается днём, а вечером мощный прибор включаете в её розетку. Счётчик этот прибор не видит.',
    pick_h: 'Что выбрать',
    pick: [['Квартира', 'Переносная станция без монтажа: чайник или микроволновка вечером работают от неё.', 'delta-2-max'], ['Дом', 'Батарея у щитка с датчиком тока: добавляет до 1,1 кВт все 4 вечерних часа.', 'venus-e-4'], ['Весь дом', 'Гибридная система 15 кВт·ч: добавляет до 3,4 кВт вечером, держит дом при отключении, работает с панелями.', 'v6000']],
    from: 'от',
    types_h: 'Типы станций простым языком',
    types_cols: ['Тип', 'Свет пропал', 'Лимит 3 кВт', 'У нас'],
    types: [
      ['Сетевая', 'выключается вместе с сетью', 'днём помогает солнце, вечером нет', 'сетевые инверторы Deye'],
      ['Автономная с переключением', 'за 10 мс переходит на батарею', 'нет: берёт либо из сети, либо из батареи', '<a href="bluecarbon.html">Blue Carbon</a>'],
      ['Гибридная', 'держит дом от батареи', 'да: добавляет из батареи сверх сети', '<a href="models/v6000.html">Marstek V6000</a>, <a href="deye.html">Deye</a>'],
      ['Батарея с датчиком тока', 'держит выделенные розетки', 'да: ставится рядом с вашей сетью', '<a href="models/venus-e-4.html">Marstek VENUS E</a>'],
    ],
    math_h: 'Честная математика', math: 'Вечерний лимит длится 4 часа. Чтобы весь вечер добавлять к сети 1 кВт, батарея должна отдать около 4,4 кВт·ч. Поэтому 5 кВт·ч добавляют примерно 1,1 кВт, 10 кВт·ч — 2,2 кВт, 15 кВт·ч — 3,4 кВт. Чайник кипит три минуты, поэтому в жизни запас больше. А электрокотёл берёт 6 кВт часами: его батарея не вытянет, тут нужен тепловой насос.',
    faq_h: 'Вопросы',
    faq: [
      ['Это законно?', 'Да. Счётчик и пломбы мы не трогаем. В часы лимита дом просто берёт часть энергии из своей батареи, а из сети — не больше 3 кВт.'],
      ['Нужен ли монтаж?', 'Переносной станции — нет, она работает из розетки. Батарее у щитка нужен датчик тока, гибридной системе — подключение к щитку. Это делает наш электрик.'],
      ['Сколько ждать?', 'Часть станций на складе в Бишкеке. Срок поставки и монтажа менеджер назовёт сразу, когда посчитает ваш дом.'],
      ['А если лимит отменят?', 'Батарея останется резервом: при отключении света котёл, холодильник и свет продолжат работать. С солнечными панелями дом днём берёт энергию от солнца.'],
      ['Какая гарантия?', 'Официальная гарантия производителя. На Marstek V6000 — 5 лет на всю систему. Срок по другим моделям менеджер назовёт при заказе.'],
      ['Работаете в регионах?', 'Да, по всему Кыргызстану. Доставку и монтаж в регионах считаем отдельно.'],
      ['Можно оплатить частями?', 'Да. По программе «Тёплый дом» BAKAI Банка: 6% годовых на срок до 5 лет, до 1 млн сом, для частных домов Бишкека и прилегающих районов. Например, VENUS E 4.0 — около {pay4} сом в месяц. Решение о кредите и точные условия — у банка, менеджер поможет с заявкой.'],
    ],
    lead2: 'Отметьте приборы — покажем, выбьет ли счётчик в часы лимита (7–9 и 18–22) и что поможет.', loan_short: '— 6% на 5 лет, «Тёплый дом» BAKAI Банка.', more: 'Подробнее: типы станций и честная математика',
    loan_h: 'От {pay4} сом в месяц', loan: '6% годовых на 5 лет по программе «Тёплый дом» BAKAI Банка. Для частных домов Бишкека и прилегающих районов. Решение о кредите принимает банк.', per: 'или {x} сом/мес', loan_more: 'Подробнее о кредите',
    req: 'Напишите, что включено вечером и бывают ли отключения. Заявка откроется в WhatsApp, менеджер посчитает ваш дом.',
    bar: 'Проверить дом', wa0: 'Здравствуйте! Вечером выбивает счётчик (лимит 3 кВт). Хочу расчёт.',
    js: {
      kw: 'кВт', ok: 'В лимит укладываетесь', okL: 'Счётчик не должен отключать. Запас: {x}.',
      over: 'Перегруз {x}', overL: 'Счётчик отключит дом. Нужно убрать из сети {x} в часы лимита.',
      heat: 'Электрокотёл батареей не решить', heatL: 'Он берёт около 6 кВт часами. Тут поможет тепловой насос: тепла столько же, а из сети в 3–4 раза меньше. Нужен выезд специалиста.',
      port: 'Без монтажа', portL: 'Вечером включайте «{ap}» в розетку станции. Её хватит примерно на {h} работы этого прибора.', portS: 'Вечером включайте «{ap}» в розетку станции: он работает минуты, заряда хватит на весь вечер.',
      house: 'Батарея у щитка', houseL: 'Батарея с датчиком тока добавит до {x} все 4 вечерних часа.',
      hyb: 'Гибридная система', hybL: 'Добавит до {x} вечером, держит дом при отключении, работает с солнечными панелями. Нужен монтаж.',
      backup: 'Резерв при отключении', backupL: 'Подобрана по ёмкости: {h} для холодильника, котла и света.',
      venusNote: 'Как VENUS держит порог 3 кВт под ваш щиток, уточнит менеджер.',
      big: 'Нужен специалист', bigL: 'Перегруз больше 3,4 кВт: одной батареи мало. Менеджер предложит систему крупнее или перенос части нагрузки.',
      none: 'Станция не обязательна', noneL: 'Если свет отключают, отметьте часы ниже — подберём резерв.',
      order: 'Получить расчёт в WhatsApp', h: ['час', 'часа', 'часов'], about: 'около',
      msg: 'Здравствуйте! Проверил дом на лимит 3 кВт на сайте.\nВечером включено: {aps} — около {t}.\n{res}\nПри отключении держать: {hrs}.\nХочу расчёт. (с сайта: калькулятор лимита)',
      perMonth: 'или около {x} сом/мес в кредит: 6% на 5 лет, «Тёплый дом» BAKAI', msgOver: 'Перегруз {x}.', msgOk: 'В лимит укладываюсь.', msgRec: 'Подходит: {m}.', noHours: 'не нужно',
    },
  },
  ky: {
    file: 'limit-ky.html', other: ['limit.html', 'По-русски'], lang: 'ky',
    title: '3 кВт лимит: эмне үчүн кечинде эсептегич өчүрөт жана эмне жардам берет | SolarTech',
    desc: 'Чайнек менен жылыткыч бирге — 3,5 кВт, эсептегич үйдү өчүрөт. Үйүңүздү бир мүнөттө текшериңиз: приборлорду белгилеңиз, кайсы батарея лимитте кармап турарын билиңиз.',
    h1: 'Чайнек + жылыткыч = 3,5&nbsp;кВт. Эсептегич үйдү өчүрөт.',
    lead: 'Эртең мененки 7ден 9га чейин жана кечки 18ден 22ге чейин жеке үй тармактан 3 кВттан ашык ала албайт. Кечинде эмне күйүп турарын белгилеңиз — эсептегич өчүрөбү, эмне жардам берерин көрсөтөбүз.',
    check: 'Үйүмдү текшерүү', how: 'Кантип иштейт',
    q1: 'Кечинде эмнелер бир убакта иштейт?', q1s: 'Бирге күйүп калчу приборлорду басыңыз. Жанында кубаттуулугу кВт менен, болжол менен.',
    now: 'Азыр', limit: 'лимит 3 кВт', q2: 'Жарык өчсө, үйдү канча саат кармоо керек?',
    hours: [['0', 'Керек эмес'], ['4', '4 саат'], ['8', '8 саат'], ['12', '12 саат']],
    noscript: 'Калькулятор JavaScript менен иштейт. WhatsAppка жазыңыз — кол менен эсептеп беребиз.',
    scenes_h: 'Тааныш болуп жатабы?',
    scenes: [['19:00, кечки тамак', 'Чайнек, плита жана балдардын бөлмөсүндө жылыткыч. Шак — бүт үй караңгы.'], ['Ишемби, кир жуу', 'Кир жуучу машина суу ысытып жатат, бирөө духовканы күйгүздү. Кайра эсептегичке барасыз.'], ['Жумушка чейинки эртең', 'Чайнек жана суу ысыткыч. Эсептегич өчүрдү, 10 мүнөттөн кийин чыгыш керек.']],
    steps_h: 'Батарея лимитти кантип кармайт', steps: [['Лимит жокто заряддалат', 'Күндүз жана түнкүсүн батарея тармактан же күн панелдеринен энергия топтойт.'], ['Датчик ашыкчаны көрөт', 'Кечинде щиттеги ток датчиги үй 3 кВттан көп алып жатканын байкайт.'], ['Айырманы батарея берет', 'Батарея жетпегенин кошот, эсептегич 3 кВттан аз көрөт жана өчүрбөйт.']],
    port_note: 'Көчмө станция жөнөкөй: күндүз заряддалат, кечинде кубаттуу приборду анын розеткасына сайасыз. Эсептегич бул приборду көрбөйт.',
    pick_h: 'Эмнени тандоо керек',
    pick: [['Батир', 'Монтажсыз көчмө станция: кечинде чайнек же микротолкундуу меш андан иштейт.', 'delta-2-max'], ['Үй', 'Щиттин жанындагы ток датчиги бар батарея: кечки 4 саат бою 1,1 кВтка чейин кошот.', 'venus-e-4'], ['Бүт үй', '15 кВт·ч гибриддик система: кечинде 3,4 кВтка чейин кошот, жарык өчкөндө үйдү кармайт, панелдер менен иштейт.', 'v6000']],
    from: 'баасы',
    types_h: 'Станциялардын түрлөрү жөнөкөй тил менен',
    types_cols: ['Түрү', 'Жарык өчсө', '3 кВт лимит', 'Бизде'],
    types: [
      ['Тармактык', 'тармак менен кошо өчөт', 'күндүз күн жардам берет, кечинде жок', 'Deye тармактык инверторлору'],
      ['Которулуучу автономдук', '10 мс ичинде батареяга өтөт', 'жок: же тармактан, же батареядан алат', '<a href="bluecarbon.html">Blue Carbon</a>'],
      ['Гибриддик', 'үйдү батареядан кармайт', 'ооба: тармакка батареядан кошот', '<a href="models/v6000.html">Marstek V6000</a>, <a href="deye.html">Deye</a>'],
      ['Ток датчиги бар батарея', 'бөлүнгөн розеткаларды кармайт', 'ооба: тармагыңыздын жанына коюлат', '<a href="models/venus-e-4.html">Marstek VENUS E</a>'],
    ],
    math_h: 'Чынчыл эсеп', math: 'Кечки лимит 4 саатка созулат. Кечке тармакка 1 кВт кошуп туруш үчүн батарея болжол менен 4,4 кВт·ч бериши керек. Ошондуктан 5 кВт·ч болжол менен 1,1 кВт, 10 кВт·ч — 2,2 кВт, 15 кВт·ч — 3,4 кВт кошот. Чайнек үч мүнөт кайнайт, ошондуктан турмушта запас көбүрөөк. Ал эми электр казан сааттап 6 кВт алат: аны батарея тартпайт, бул жерде жылуулук насосу керек.',
    faq_h: 'Суроолор',
    faq: [
      ['Бул мыйзамдуубу?', 'Ооба. Эсептегичке жана пломбаларга тийбейбиз. Лимит саатында үй энергиянын бир бөлүгүн өз батареясынан алат, тармактан — 3 кВттан ашпайт.'],
      ['Монтаж керекпи?', 'Көчмө станцияга — жок, ал розеткадан иштейт. Щиттин жанындагы батареяга ток датчиги, гибриддик системага щитке туташтыруу керек. Муну биздин электрик жасайт.'],
      ['Канча күтөбүз?', 'Станциялардын бир бөлүгү Бишкектеги складда. Жеткирүү жана монтаж мөөнөтүн менеджер үйүңүздү эсептегенде дароо айтат.'],
      ['Лимит алынып салынсачы?', 'Батарея резерв болуп калат: жарык өчкөндө казан, муздаткыч жана жарык иштей берет. Күн панелдери менен үй күндүз энергияны күндөн алат.'],
      ['Кепилдик кандай?', 'Өндүрүүчүнүн расмий кепилдиги. Marstek V6000 — бүт системага 5 жыл. Башка моделдердин мөөнөтүн менеджер заказда айтат.'],
      ['Региондордо иштейсиздерби?', 'Ооба, бүт Кыргызстан боюнча. Региондордо жеткирүү жана монтаж өзүнчө эсептелет.'],
      ['Бөлүп төлөсө болобу?', 'Ооба. BAKAI Банктын «Тёплый дом» программасы боюнча: жылдык 6%, 5 жылга чейин, 1 млн сомго чейин, Бишкектин жана ага жакын райондордун жеке үйлөрү үчүн. Мисалы, VENUS E 4.0 — айына болжол менен {pay4} сом. Кредит боюнча чечимди жана так шарттарды банк берет, менеджер арызга жардам берет.'],
    ],
    lead2: 'Приборлорду белгилеңиз — лимит саатында (7–9 жана 18–22) эсептегич өчүрөбү жана эмне жардам берет, көрсөтөбүз.', loan_short: '— жылдык 6%, 5 жыл, BAKAI Банктын «Тёплый дом» программасы.', more: 'Кененирээк: станциялардын түрлөрү жана чынчыл эсеп',
    loan_h: 'Айына {pay4} сомдон', loan: 'BAKAI Банктын «Тёплый дом» программасы боюнча жылдык 6%, 5 жылга. Бишкектин жана ага жакын райондордун жеке үйлөрү үчүн. Кредит боюнча чечимди банк кабыл алат.', per: 'же айына {x} сом', loan_more: 'Кредит тууралуу',
    req: 'Кечинде эмне күйүп турарын жана жарык өчөбү, жазыңыз. Заявка WhatsAppта ачылат, менеджер үйүңүздү эсептейт.',
    bar: 'Үйдү текшерүү', wa0: 'Саламатсызбы! Кечинде эсептегич өчүрөт (3 кВт лимит). Эсеп керек.',
    js: {
      kw: 'кВт', ok: 'Лимитке батасыз', okL: 'Эсептегич өчүрбөшү керек. Запас: {x}.',
      over: 'Ашыкча {x}', overL: 'Эсептегич үйдү өчүрөт. Лимит саатында тармактан {x} алып салуу керек.',
      heat: 'Электр казанды батарея чечпейт', heatL: 'Ал сааттап 6 кВтка жакын алат. Жылуулук насосу жардам берет: жылуулук ошончо, тармактан 3–4 эсе аз. Адистин келиши керек.',
      port: 'Монтажсыз', portL: 'Кечинде «{ap}» станциянын розеткасына сайыңыз. Ал бул приборду болжол менен {h} иштетет.', portS: 'Кечинде «{ap}» станциянын розеткасына сайыңыз: ал бир нече мүнөт иштейт, заряд кечке жетет.',
      house: 'Щиттин жанындагы батарея', houseL: 'Ток датчиги бар батарея кечки 4 саат бою {x} чейин кошот.',
      hyb: 'Гибриддик система', hybL: 'Кечинде {x} чейин кошот, жарык өчкөндө үйдү кармайт, күн панелдери менен иштейт. Монтаж керек.',
      backup: 'Жарык өчкөндөгү резерв', backupL: 'Сыйымдуулугу боюнча тандалды: муздаткыч, казан жана жарык үчүн {h}.',
      venusNote: 'VENUS сиздин щитке 3 кВт босогону кантип кармаарын менеджер тактайт.',
      big: 'Адис керек', bigL: 'Ашыкча 3,4 кВттан көп: бир батарея аздык кылат. Менеджер чоңураак система же жүктүн бир бөлүгүн которууну сунуштайт.',
      none: 'Станция милдеттүү эмес', noneL: 'Жарык өчсө, төмөндө саатты белгилеңиз — резерв тандайбыз.',
      order: 'WhatsAppта эсеп алуу', h: ['саат', 'саат', 'саат'], about: 'болжол менен',
      msg: 'Саламатсызбы! Сайттан үйдү 3 кВт лимитке текшердим.\nКечинде күйүп турат: {aps} — болжол менен {t}.\n{res}\nЖарык өчсө кармоо: {hrs}.\nЭсеп керек. (сайттан: лимит калькулятору)',
      perMonth: 'же кредитке айына болжол менен {x} сом: жылдык 6%, 5 жыл, BAKAI «Тёплый дом»', msgOver: 'Ашыкча {x}.', msgOk: 'Лимитке батам.', msgRec: 'Туура келет: {m}.', noHours: 'керек эмес',
    },
  },
};

function limitData(L) {
  const mk = (id) => { const p = products.find((x) => x.id === id); const c = capWh(p); return { id, name: `Marstek ${p.name}`, wh: c.wh, w: powW(p), price: p.price, img: `img/${PHOTOS[id][0][0]}`, url: modelUrl('', p) }; };
  const ef = (id) => { const p = EF.find((x) => x.id === id); return { id, name: efTitle(p), wh: efBaseWh(p), w: p.w, price: p.price_kgs, img: `img/ef/${efPack(p).file}`, url: efUrl('', p) }; };
  return {
    wa: WA_URL, t: L.js, lang: L.lang, loan: LOAN,
    ap: LIMIT_AP.map(([id, ru, ky, w, kind]) => ({ id, name: L.lang === 'ky' ? ky : ru, w, kind })),
    port: ['delta-3-plus', 'delta-2-max', 'delta-3-max-plus'].map(ef),
    house: [Object.assign(mk('venus-e-4'), { kind: 'house' }), Object.assign(mk('venus-e-max'), { kind: 'house' }), Object.assign(mk('v6000'), { kind: 'hyb' })],
  };
}

function limitPage(lang) {
  const pay4 = loanPay(products.find((x) => x.id === 'venus-e-4').price).toLocaleString('ru-RU');
  const L = JSON.parse(JSON.stringify(LT[lang]).replace(/\{pay4\}/g, pay4)); const pre = '';
  const D = limitData(L);
  const wa = (t) => `${WA_URL}?text=${encodeURIComponent(t)}`;
  const priceOf = (id) => { const p = products.find((x) => x.id === id); if (p) return p.price; return EF.find((x) => x.id === id).price_kgs; };
  const imgOf = (id) => { const p = products.find((x) => x.id === id); if (p) return [`img/${PHOTOS[id][0][0]}`, `Marstek ${p.name}`]; const e = EF.find((x) => x.id === id); return [`img/ef/${efPack(e).file}`, efTitle(e)]; };
  const urlOf = (id) => { const p = products.find((x) => x.id === id); return p ? modelUrl('', p) : efUrl('', EF.find((x) => x.id === id)); };
  const aps = D.ap.map((a) => `          <button type="button" class="lchip${LIMIT_ON.includes(a.id) ? ' is-on' : ''}" data-ap="${a.id}" aria-pressed="${LIMIT_ON.includes(a.id)}"><b>${a.name}</b><span>${(a.w / 1000).toLocaleString('ru-RU')}</span></button>`).join('\n');
  const hrs = L.hours.map(([v, t], i) => `<button type="button" class="lchip lchip--h${i === 0 ? ' is-on' : ''}" data-hours="${v}" aria-pressed="${i === 0}"><b>${t}</b></button>`).join('');
  return `${head({ pre, title: L.title, desc: L.desc, moment: 'iris-opens' }).replace('<html lang="ru"', `<html lang="${lang}"`).replace('</head>', `<link rel="alternate" hreflang="ru" href="${SITE_URL}limit.html">\n<link rel="alternate" hreflang="ky" href="${SITE_URL}limit-ky.html">\n</head>`)}
<body class="page-limit store">
<!-- type: product · посадочная «Лимит 3 кВт» для рекламы; калькулятор в limit.js -->
${nav({ pre, current: 'limit', action: ['#check', L.check] })}

<main id="top">
  <section class="lhero" aria-labelledby="hero-h">
    <div class="wrap">
      <p class="lim__lang"><a href="${L.other[0]}" hreflang="${lang === 'ru' ? 'ky' : 'ru'}">${L.other[1]}</a></p>
      <h1 id="hero-h">${L.h1}</h1>
      <p class="lhero__lead">${L.lead2}</p>
      <p class="lhero__loan"><b>${L.loan_h}</b> ${L.loan_short} <a href="#faq">${L.loan_more}</a></p>
    </div>
  </section>

  <section class="section lim" id="check" aria-labelledby="q1-h">
    <div class="wrap">
      <div class="lim__box" data-limit>
        <h2 id="q1-h" class="lim__q"><span class="lim__n">1</span>${L.q1}</h2>
        <p class="t-small muted">${L.q1s}</p>
        <div class="lmeter" aria-live="polite">
          <div class="lmeter__top"><span>${L.now}: <b data-total>—</b></span><span class="lmeter__lim">${L.limit}</span></div>
          <div class="lmeter__bar"><i data-fill></i><em class="lmeter__line" aria-hidden="true"></em></div>
        </div>
        <div class="lchips">
${aps}
        </div>
        <h2 class="lim__q"><span class="lim__n">2</span>${L.q2}</h2>
        <div class="lchips lchips--h">${hrs}</div>
        <div class="lres" data-res aria-live="polite"></div>
        <noscript><p>${L.noscript}</p></noscript>
      </div>
    </div>
  </section>
  <script type="application/json" id="limit-data">${JSON.stringify(D).replace(/</g, '\\u003c')}</script>

  <section class="section" id="pick" aria-labelledby="pk-h">
    <div class="wrap">
      <div class="section-head"><h2 id="pk-h">${L.pick_h}</h2></div>
      <div class="grid grid--top">
${L.pick.map(([h, t, id]) => { const [img, alt] = imgOf(id); return `        <a class="kit lpick span-4" href="${urlOf(id)}">
          <div class="kit__pic"><img class="cut" src="${img}" alt="${esc(alt)}" loading="lazy"></div>
          <h3>${h}</h3><p class="kit__facts">${alt}</p><p class="kit__for">${t}</p>
          <p class="kit__price">${L.from} ${som(priceOf(id))}</p>
          ${products.some((x) => x.id === id) ? `<p class="t-small muted">${L.per.replace('{x}', loanPay(priceOf(id)).toLocaleString('ru-RU'))}</p>` : ''}
        </a>`; }).join('\n')}
      </div>
    </div>
  </section>

  <section class="section dnote-sec" id="how" aria-labelledby="how-h">
    <div class="wrap">
      <h2 id="how-h" class="dnote__h">${L.steps_h}</h2>
      <ol class="dnote lsteps">${L.steps.map(([a, b], i) => `<li><span class="steps__n">${i + 1}</span><b>${a}</b><span>${b}</span></li>`).join('')}</ol>
      <p class="t-small muted kits__note">${L.port_note}</p>
    </div>
  </section>

  <section class="section" id="types" aria-labelledby="ty-h">
    <div class="wrap">
      <details class="lmore"><summary>${L.more}</summary><h2 id="ty-h">${L.types_h}</h2>
      <div class="cmp"><table class="spec cmp__table ltypes">
        <thead><tr>${L.types_cols.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead>
        <tbody>${L.types.map(([a, b, c, d]) => `<tr><th scope="row">${a}</th><td>${b}</td><td>${c}</td><td>${d}</td></tr>`).join('')}</tbody>
      </table></div>
      <div class="lmath"><h3>${L.math_h}</h3><p>${L.math}</p></div></details>
    </div>
  </section>

${faqSection({ id: 'faq', h: L.faq_h, items: L.faq })}

</main>

${footer({ pre, bar: { wa: wa(L.wa0), alt: ['#check', L.bar] } })}
<script src="${pre}limit.js?v=${VER('limit.js')}" defer></script>
${scripts(pre)}`;
}

function ecoflowPage() {
  const pre = '';
  const hero = EF.find((p) => p.id === 'delta-pro-ultra');
  const secs = Object.entries(EF_LINES).map(([k, L]) => `  <section class="section" id="${L.id}" aria-labelledby="${L.id}-h">
    <div class="wrap">
      <div class="section-head section-head--row"><h2 id="${L.id}-h">${L.h2}</h2><a class="link" href="podbor.html">Подобрать под приборы</a></div>
      <div class="grid grid--top">
${EF.filter((p) => p.line === k).map((p) => efTile(p, pre)).join('\n')}
      </div>
    </div>
  </section>`);
  const d3 = EF.find((p) => p.id === 'delta-3-plus'); const r3 = EF.find((p) => p.id === 'river-3-plus');
  return `${head({ pre, title: 'EcoFlow в Бишкеке: 18 станций и домашних батарей | SolarTech', desc: 'Портативные станции EcoFlow RIVER, DELTA, DELTA Pro и домашние батареи STREAM в Бишкеке. Ориентировочные цены в сомах, подбор под ваши приборы, заказ в WhatsApp.', moment: 'iris-opens' })}
<body class="page-ecoflow store">
<!-- type: product · site-kind tech · kind tech
     deal: palette steel-orange, type geist, nav-cards, footer-dark, buttons solid, mark arc
     layout: каталог по образцу EcoFlow (решение владельца); фото EcoFlow по дилерскому договору владельца
     moments: iris-opens in #pick-ef (the dark band) -->
${nav({ pre, current: 'ecoflow', action: ['podbor.html', 'Подобрать <span class="nav-x">станцию</span>'] })}

<main id="top">
  <section class="hero hero--banner hero--center hero--photo" data-enter aria-labelledby="hero-h">
    ${efImg(hero, efLife(hero)[0], pre, 'banner__bg', '100vw', false).replace(/alt="[^"]*"/, 'alt=""').replace('<img ', '<img aria-hidden="true" ')}
    <div class="wrap"><div class="hero-text hero__in">
      <div class="hero__head">
        <div>
          <h1 id="hero-h">EcoFlow в Бишкеке: 18 моделей</h1>
          <p class="hero__lead">Портативные станции, резерв для всего дома и домашние батареи. Цены ориентировочные, наличие уточним в WhatsApp.</p>
        </div>
        <div class="btn-row"><a class="btn btn--primary" href="podbor.html">Подобрать станцию</a><a class="btn btn--secondary" href="#river">Смотреть модели</a></div>
      </div>
    </div></div>
  </section>


${secs[0]}

${photoBanner({ p: d3, ph: efLife(d3)[0], pre, id: 'b-d3', h: 'EcoFlow DELTA 3 Plus', line: '1 024 Вт·ч и 1 800 Вт, ёмкость растёт до 5 кВт·ч.', links: `<a class="link" href="${efUrl(pre, d3)}">Подробнее о DELTA 3 Plus</a><a class="link" href="podbor.html?s=home">Подобрать под себя</a>` })}

${secs[1]}

  <section class="section ground-inverse" id="pick-ef" aria-labelledby="pick-ef-h" data-moment="iris-opens" data-moment-opts='{"from": "base"}'>
    <div class="wrap">
      <div class="grid grid--middle">
        <div class="span-6 stack-4">
          <h2 id="pick-ef-h">Не знаете, какую EcoFlow выбрать?</h2>
          <p class="t-lead">Отметьте приборы, которые должны работать без сети. Подбор сравнит модели EcoFlow и Marstek и покажет, на сколько часов хватит.</p>
          <div class="btn-row"><a class="btn btn--primary" href="podbor.html">Подобрать станцию</a></div>
        </div>
        <div class="span-6 start-7 pic">${efImg(r3, efPack(r3), pre, 'cut', '(max-width: 639px) 100vw, 640px')}</div>
      </div>
    </div>
  </section>

${secs[2]}

${secs[3]}

${explainSection({ id: 'how', pre, imgHtml: (() => { const q = EF.find((x) => x.id === 'delta-3-max-plus'); return efImg(q, efLife(q)[1] || efLife(q)[0], pre, 'cut cut--cover'); })() })}

${compareTable({ id: 'compare', h: 'Сравнение 18 моделей EcoFlow', rows: efCompareRows(pre) })}

${runtimeSection(pre)}

${faqSection({ id: 'faq', h: 'Частые вопросы', items: FAQ_EF.concat(FAQ_COMMON.slice(0, 2)) })}

${requestSection({ pre, img: 'venus-e-gen3-2.webp', alt: 'Накопитель Marstek VENUS E GEN 3.0 на ножках', lead: 'Напишите, какая модель EcoFlow нужна. Заявка откроется в WhatsApp, там же подтвердим цену, наличие и срок поставки в Бишкек.' }).replace(/<div class="request__pic">.*?<\/div>/s, `<div class="request__pic">${efImg(EF.find((p) => p.id === 'delta-2'), efPack(EF.find((p) => p.id === 'delta-2')), pre, 'cut')}</div>`)}
</main>

${footer({ pre, credits: 'Фото EcoFlow: EcoFlow. ' })}

${scripts(pre)}`;
}

function efRuntimeRows(p) {
  return LOADS.map(([w, word]) => {
    const v = w > p.w ? `не потянет: выход ${p.power}` : hoursText(p.wh, w, p.upTo);
    return `<tr><th scope="row">${word}</th><td>${v}</td></tr>`;
  }).join('');
}

function efModel(p) {
  const pre = '../'; const L = EF_LINES[p.line]; const life = efLife(p);
  const sib = EF.filter((q) => q.line === p.line && q.id !== p.id).slice(0, 4);
  const wa = `${WA_URL}?text=${encodeURIComponent(`Здравствуйте! Хочу заказать ${efTitle(p)} (на сайте ${kgs(p.price_kgs)}). Есть в наличии?`)}`;
  const thumbs = [efPack(p), ...life].slice(0, 4);
  const X = EFX[p.id] || { benefits: [], bundles: [], specs: [] }; const bundles = X.bundles || []; const ben = X.benefits || [];
  const benPics = [...life.slice(1), efPack(p)];
  return `${head({ pre, title: `${efTitle(p)}: ${p.capacity}, ${p.power} | SolarTech`, desc: `${efTitle(p)}: ${p.capacity}, выход ${p.power}. Ориентировочная цена ${kgs(p.price_kgs)}, заказ в Бишкеке через WhatsApp.`, moment: 'iris-opens' })}
<body class="page-ef-model store">
<!-- type: product · site-kind tech · kind tech
     layout: карточка товара по образцу EcoFlow (решение владельца); фото EcoFlow по дилерскому договору владельца -->
${nav({ pre, current: 'ecoflow', action: [wa, 'Заказать'] })}

<main id="top">
  <section class="hero hero--banner pdp" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="grid grid--top">
      <div class="span-7 pdp__gallery">
        <div class="pdp__main">${efImg(p, efPack(p), pre, 'pdp__img', '(max-width: 639px) 100vw, 760px', false)}</div>
        ${thumbs.length > 1 ? `<div class="pdp__thumbs">${thumbs.slice(1).map((ph) => `<div class="pdp__thumb m-zoom">${efImg(p, ph, pre, 'frame__img', '(max-width: 639px) 33vw, 240px')}</div>`).join('')}</div>` : ''}
      </div>
      <div class="span-5 start-8 pdp__info stack-4">
        <p class="t-label"><a class="link" href="../ecoflow.html#${L.id}">EcoFlow · ${L.word}</a></p>
        <h1 id="hero-h">${efTitle(p)}</h1>${awardBadge(p.id, 'ecoflow')}
        <dl class="pdp__facts"><div><dt>Ёмкость</dt><dd>${p.capacity}</dd></div><div><dt>Мощность выхода</dt><dd>${p.power}</dd></div><div><dt>${p.upTo ? 'Один блок при 500 Вт' : 'При нагрузке 500 Вт'}</dt><dd>${500 > p.w ? 'не потянет' : hoursText(efBaseWh(p), 500, false)}</dd></div></dl>
        ${bundles.length > 1 ? `<fieldset class="pdp__bundles" data-bundles data-model="${esc(efTitle(p))}" data-wa="${WA_URL}"><legend class="t-label">Комплектация</legend>${bundles.map((b, i) => `<label class="pdp__bundle"><input type="radio" name="bundle" value="${i}" data-price="${kgs(b.price_kgs)}" data-name="${esc(b.name)}"${i === 0 ? ' checked' : ''}><span>${b.name}</span><b>${kgs(b.price_kgs)}</b></label>`).join('')}</fieldset>` : ''}
        <p class="pdp__price" data-bundle-price>${kgs(p.price_kgs)}</p>
        <p class="t-small muted">Цена ориентировочная, точную и наличие подтвердим в WhatsApp.</p>
        <div class="btn-row"><a class="btn btn--primary" data-bundle-wa href="${wa}" target="_blank" rel="noopener">Заказать в WhatsApp</a><a class="btn btn--secondary" href="../podbor.html">Подобрать под приборы</a></div>
      </div>
    </div></div>
  </section>

${life[0] ? photoBanner({ p, ph: life[0], pre, id: 'b-life', h: ben[0] ? ben[0].h : `${efTitle(p)} в деле`, line: ben[0] ? ben[0].p : `${p.capacity} и выход ${p.power}: дом, дача, поездки.`, links: `<a class="link" href="#rooms">Сколько проработает</a><a class="link" href="${wa}" target="_blank" rel="noopener">Заказать</a>` }) : ''}

${ben.length > 1 ? `  <section class="section" id="why" aria-labelledby="why-h">
    <div class="wrap">
      <div class="section-head"><h2 id="why-h">Чем хорош ${efTitle(p)}</h2></div>
      <div class="grid grid--top">
${(() => { const bl = ben.slice(life[0] ? 1 : 0).slice(0, 3); return bl.map((b, i) => { const ph = benPics[i % benPics.length]; return `        <div class="ben span-${bl.length === 2 ? 6 : 4}">
          <div class="ben__pic${ph.role === 'pack' ? ' ben__pic--pack' : ''}">${efImg(p, ph, pre, ph.role === 'pack' ? 'ben__cut' : 'ben__img', '(max-width: 639px) 100vw, 440px')}</div>
          <h3>${b.h}</h3><p>${b.p}</p>
        </div>`; }).join('\n'); })()}
      </div>
    </div>
  </section>` : ''}

${roomsSection({ title: efTitle(p), wh: efBaseWh(p), maxW: p.w, bgHtml: life[1] ? efImg(p, life[1], pre, 'rooms__bg', '100vw').replace(/alt="[^"]*"/, 'alt=""').replace('<img ', '<img aria-hidden="true" ') : '' })}

  <section class="section ground-inverse" id="specs" aria-labelledby="specs-h" data-moment="iris-opens" data-moment-opts='{"from": "base"}'>
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-6 stack-4"><h2 id="specs-h">Характеристики ${efTitle(p)}</h2>
          <table class="spec spec--big"><tbody>
            <tr><th scope="row">Производитель</th><td>EcoFlow</td></tr>
            <tr><th scope="row">Серия</th><td>${L.word}</td></tr>
            <tr><th scope="row">Ёмкость</th><td>${p.capacity}</td></tr>
            <tr><th scope="row">Мощность выхода</th><td>${p.power}</td></tr>
            ${(X.specs || []).map((s) => `<tr><th scope="row">${s.k}</th><td>${s.v}</td></tr>`).join('')}
            <tr><th scope="row">Сеть</th><td>230 В, европейская версия</td></tr>
            <tr><th scope="row">Цена</th><td>${kgs(p.price_kgs)}, ориентировочно</td></tr>
          </tbody></table>
        </div>
        <div class="span-6 start-7 pic">${efImg(p, efPack(p), pre, 'cut')}</div>
      </div>
    </div>
  </section>

${sib.length ? `  <section class="section" id="more" aria-labelledby="more-h">
    <div class="wrap">
      <div class="section-head section-head--row"><h2 id="more-h">Другие модели ${L.word}</h2><a class="link" href="../ecoflow.html">Весь каталог EcoFlow</a></div>
      <div class="grid grid--top">
${sib.map((q) => efTile(q, pre)).join('\n')}
      </div>
    </div>
  </section>` : ''}

${accSection(pre, ACC_BY_LINE[p.line], `Дополнения к ${efTitle(p)}`)}

${requestSection({ pre, model: efTitle(p), img: 'venus-e-gen3-2.webp', alt: '', lead: 'Модель уже вписана в форму. Заявка откроется в WhatsApp, там же подтвердим цену и срок поставки в Бишкек.', wide: true }).replace(/<div class="request__pic">.*?<\/div>/s, life[2] ? `<div class="request__pic">${efImg(p, life[2], pre, 'cut cut--cover')}</div>` : '')}
</main>

${footer({ pre, credits: 'Фото EcoFlow: EcoFlow. ', bar: { wa, alt: ['../podbor.html', 'Подобрать'] } })}

${scripts(pre)}`;
}

// ---------- сравнение и частые вопросы (как в категориях EcoFlow) ----------
function compareTable({ id, h, rows }) {
  return `  <section class="section" id="${id}" aria-labelledby="${id}-h">
    <div class="wrap">
      <div class="section-head"><h2 id="${id}-h">${h}</h2></div>
      <div class="cmp"><table class="spec cmp__table">
        <thead><tr><th scope="col">Модель</th><th scope="col">Ёмкость</th><th scope="col">Мощность</th><th scope="col" class="cmp__h">При 500 Вт</th><th scope="col">Цена</th></tr></thead>
        <tbody>${rows.map((r) => `<tr><th scope="row"><a href="${r.url}">${r.name}</a></th><td>${r.cap}</td><td>${r.pow}</td><td class="cmp__h">${r.h500}</td><td>${r.price}</td></tr>`).join('')}</tbody>
      </table></div>
    </div>
  </section>`;
}
function faqSection({ id, h, items }) {
  return `  <section class="section" id="${id}" aria-labelledby="${id}-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-4"><h2 id="${id}-h">${h}</h2></div>
        <div class="span-8 start-5 faq">${items.map(([q, a]) => `
          <details><summary>${q}</summary><p>${a}</p></details>`).join('')}
        </div>
      </div>
    </div>
  </section>`;
}
const h500 = (wh, w, upTo) => (500 > w ? 'не потянет' : hoursText(wh, 500, upTo));
const FAQ_COMMON = [
  ['Как узнать точную цену и наличие?', `Нажмите «Заказать» или напишите в WhatsApp ${WA_SHOWN}: подтвердим цену, наличие и срок поставки в Бишкек.`],
  ['Как понять, какая модель мне нужна?', 'Откройте подбор: отметьте приборы, которые должны работать без сети, и он покажет подходящую модель и сколько часов она их продержит.'],
  ['Можно ли подключить солнечные панели?', 'Да, это делают накопители для дома и станции DELTA и RIVER. SolarTech ставит солнечные станции под ключ: панели, инверторы Deye и накопители.'],
  ['Сколько часов проработает станция?', 'Примерно ёмкость, делённая на нагрузку: 1 024 Вт·ч при нагрузке 500 Вт — около 2 часов. На странице каждой модели есть таблица для 100 Вт, 500 Вт, 1 кВт и 2 кВт.'],
];


// «Что такое накопитель и как он работает» (как объяснение в категориях EcoFlow)
function explainSection({ id, pre, imgHtml }) {
  return `  <section class="section" id="${id}" aria-labelledby="${id}-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-6 stack-4">
          <h2 id="${id}-h">Что такое накопитель и как он работает</h2>
          <p class="t-lead">Это большая аккумуляторная батарея со встроенным инвертором: она запасает электричество и отдаёт его в обычные розетки 220 В.</p>
          <ol class="steps">
            <li><span class="steps__n">1</span><div><h3>Копит энергию</h3><p>Заряжается от сети, пока свет есть, от солнечных панелей или от автомобиля.</p></div></li>
            <li><span class="steps__n">2</span><div><h3>Отдаёт её приборам</h3><p>Когда сети нет, холодильник, свет, роутер и котёл работают от батареи.</p></div></li>
            <li><span class="steps__n">3</span><div><h3>Растёт вместе с вами</h3><p>У многих моделей можно добавить батареи и увеличить запас.</p></div></li>
          </ol>
        </div>
        <div class="span-6 start-7 pic">${imgHtml}</div>
      </div>
    </div>
  </section>`;
}

// подборка «большое фото + 4 модели» (как collection snapshots на главной EcoFlow)
function collectionBlock({ id, h, line, photo, items, link }) {
  return `  <section class="section coll" id="${id}" aria-labelledby="${id}-h">
    <div class="wrap">
      <div class="grid grid--top">
        <a class="coll__hero span-6 m-zoom" href="${link}">
          ${photo}
          <span class="coll__text"><h2 id="${id}-h">${h}</h2><span>${line}</span></span>
        </a>
        <div class="span-6 coll__grid">
${items.join('\n')}
        </div>
      </div>
    </div>
  </section>`;
}

// ---------- каталог Marstek в стиле магазина ----------
function mkCatalog() {
  const pre = '';
  const by = (l) => products.filter((p) => p.line === l);
  const sec = (l, lead) => { const L = LINES[l]; return `  <section class="section" id="${L.id}" aria-labelledby="${L.id}-h">
    <div class="wrap">
      <div class="section-head section-head--row"><h2 id="${L.id}-h">${L.h2}</h2><a class="link" href="podbor.html">Подобрать под приборы</a></div>
      <p class="t-lead cat__lead">${lead}</p>
      <div class="grid grid--top">
${by(l).map((p) => productTile(p, pre)).join('\n')}
      </div>
    </div>
  </section>`; };
  const rows = products.map((p) => { const c = capWh(p); return { name: title(p), url: modelUrl(pre, p), cap: p.capacity || 'уточним', pow: p.power, h500: c ? h500(c.wh, powW(p), c.upTo) : 'уточним', price: 'по запросу' }; });
  return `${head({ pre, title: 'Накопители Marstek в Бишкеке: 13 моделей | SolarTech', desc: 'Каталог накопителей Marstek для дома, балкона и кемпинга: ёмкость, мощность, сколько часов проработает техника. Официальный представитель в Кыргызстане.', moment: 'iris-opens' })}
<body class="page-catalog store">
<!-- type: product · site-kind tech · kind tech
     layout: каталог по образцу EcoFlow (решение владельца)
     moments: iris-opens in #pick-mk (the dark band) -->
${nav({ pre, current: 'catalog', action: ['podbor.html', 'Подобрать <span class="nav-x">станцию</span>'] })}

<main id="top">
  <section class="hero hero--product hero--banner hero--center studio studio--dark" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text hero__in">
      <div class="hero__head">
        <div>
          <h1 id="hero-h">Накопители Marstek: 13 моделей</h1>
          <p class="hero__lead">Официальный представитель Marstek в Кыргызстане. Для дома, балкона и кемпинга, от 1 030 Вт·ч до 30 кВт·ч.</p>
        </div>
        <div class="btn-row"><a class="btn btn--primary" href="podbor.html">Подобрать станцию</a><a class="btn btn--secondary" href="#compare">Сравнить модели</a></div>
      </div>
      <div class="hero__stage">
        <picture><source media="(max-width:639px)" srcset="img/lineup-s.webp"><img class="cut" src="img/lineup.webp" alt="Шесть накопителей Marstek в ряд: VENUS E Mini, VENUS E 4.0, VENUS E Max, V6000, MERCURY M2200 и V500" fetchpriority="high" data-source="client" data-subject="линейка накопителей Marstek"></picture>
      </div>
    </div></div>
  </section>


${(() => { const wa = (t) => `${WA_URL}?text=${encodeURIComponent(t)}`; return `  <section class="section" id="kits" aria-labelledby="kits-h">
    <div class="wrap">
      <div class="section-head section-head--row"><h2 id="kits-h">Готовые комплекты Marstek</h2><a class="link" href="podbor.html?s=home">Подобрать под приборы</a></div>
      <div class="grid grid--top">
${MKK.kits.map((k) => `        <article class="kit span-4" id="${k.id}">
          <div class="kit__pic"><img class="cut" src="img/${k.img}" alt="${esc(k.what)}" loading="lazy"></div>
          <h3>${k.name}</h3>
          <p class="kit__facts">${k.spec}</p>
          <p class="kit__for">${k.what}</p>
          <p class="kit__price">${k.price.toLocaleString('ru-RU')} сом</p>
          <a class="btn btn--primary" href="${wa(`Здравствуйте! Интересует комплект Marstek «${k.name}» (на сайте ${k.price.toLocaleString('ru-RU')} сом). Хочу расчёт с монтажом.`)}" target="_blank" rel="noopener">Заказать расчёт</a>
        </article>`).join('\n')}
      </div>
      <ul class="kits__parts">${MKK.parts.map((x) => `<li><b>${x.name}</b><span>${x.desc}</span><em>${x.price.toLocaleString('ru-RU')} сом</em></li>`).join('')}</ul>
      <p class="t-small muted kits__note">${MKK.note} Солнечные панели, монтаж и доставка по КР — отдельно.</p>
    </div>
  </section>`; })()}

${sec('home', 'Системы для частного дома: держат холодильник, котёл и свет при отключениях. Часы в карточках — при нагрузке 1 кВт.')}

${banner('v6000', 'dark', 'home', '15 кВт·ч и 6 кВт в одном корпусе: около 15 часов при нагрузке 1 кВт.')}

${sec('balcony', 'Батареи для квартиры и балкона: включаются в обычную розетку. Часы — при нагрузке 500 Вт.')}

  <section class="section ground-inverse" id="pick-mk" aria-labelledby="pick-mk-h" data-moment="iris-opens" data-moment-opts='{"from": "base"}'>
    <div class="wrap">
      <div class="grid grid--middle">
        <div class="span-6 stack-4">
          <h2 id="pick-mk-h">Какой Marstek выбрать?</h2>
          <p class="t-lead">Отметьте приборы, которые должны работать без сети: подбор покажет модель и сколько часов она их продержит.</p>
          <div class="btn-row"><a class="btn btn--primary" href="podbor.html">Подобрать станцию</a></div>
        </div>
        <div class="span-6 start-7 pic"><img class="cut" data-big src="img/venus-e-max-1.webp" alt="Настенный накопитель Marstek VENUS E Max" loading="lazy" data-source="client" data-subject="Marstek VENUS E Max"></div>
      </div>
    </div>
  </section>

${sec('camping', 'Переносные станции с розетками на корпусе для дачи и поездок. Часы — при нагрузке 100 Вт.')}

${explainSection({ id: 'how', pre, imgHtml: `<img class="cut" data-big src="img/v6000-1.webp" alt="Напольный накопитель Marstek V6000 с чёрной стеклянной панелью" loading="lazy" data-source="client" data-subject="Marstek V6000">` })}

${compareTable({ id: 'compare', h: 'Сравнение 13 моделей Marstek', rows })}

${faqSection({ id: 'faq', h: 'Частые вопросы', items: FAQ_COMMON })}

${requestSection({ pre, img: 'venus-e-gen3-2.webp', alt: 'Накопитель Marstek VENUS E GEN 3.0 на ножках', lead: 'Напишите, какая модель нужна и что от неё питать. Заявка откроется в WhatsApp, там же пришлём цену и срок поставки в Бишкек.' })}
</main>

${footer({ pre })}

${scripts(pre)}`;
}

// ---------- страница модели Marstek в стиле карточки товара ----------
function mkModel(p) {
  const pre = '../'; const L = LINES[p.line]; const c = capWh(p); const ph = PHOTOS[p.id];
  const sib = products.filter((q) => q.line === p.line && q.id !== p.id).slice(0, 4);
  const wa = `${WA_URL}?text=${encodeURIComponent(`Здравствуйте! Хочу узнать цену на ${title(p)}. Есть в наличии?`)}`;
  return `${head({ pre, title: `${title(p)}: ${L.noun.toLowerCase()} | SolarTech`, desc: `${title(p)}: ${[p.capacity, 'выход ' + p.power].filter(Boolean).join(', ')}. Сколько часов проработает техника, характеристики и цена по запросу в Бишкеке.`, moment: 'iris-opens' })}
<body class="page-model store">
<!-- type: product · site-kind tech · kind tech
     layout: карточка товара по образцу EcoFlow (решение владельца)
     фото: ${ph.map((x) => x[0]).join(', ')} -->
${nav({ pre, current: 'catalog', action: [wa, 'Запросить цену'] })}

<main id="top">
  <section class="hero hero--banner pdp" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="grid grid--top">
      <div class="span-7 pdp__gallery">
        <div class="pdp__main"><img class="pdp__img is-cutout" data-big src="../img/${ph[0][0]}" alt="${esc(ph[0][1])}" fetchpriority="high" data-source="client" data-subject="${esc(ph[0][1])}"></div>
        ${ph.length > 1 ? `<div class="pdp__thumbs">${ph.slice(1).map(([f, a]) => `<div class="pdp__thumb pdp__thumb--cut"><img data-big src="../img/${f}" alt="${esc(a)}" loading="lazy" data-source="client" data-subject="${esc(a)}"></div>`).join('')}</div>` : ''}
      </div>
      <div class="span-5 start-8 pdp__info stack-4">
        <p class="t-label"><a class="link" href="../catalog.html#${L.id}">Marstek · ${L.word}</a></p>
        <h1 id="hero-h">${title(p)}</h1>${awardBadge(p.id, 'marstek')}
        <dl class="pdp__facts"><div><dt>Ёмкость</dt><dd>${p.capacity || 'уточним по запросу'}</dd></div><div><dt>Мощность выхода</dt><dd>${p.power}</dd></div><div><dt>При нагрузке ${L.loadWord}</dt><dd>${c ? (L.load > powW(p) ? 'не потянет' : hoursText(c.wh, L.load, c.upTo)) : 'уточним'}</dd></div></dl>
        <p class="pdp__price">${p.price ? `${p.price.toLocaleString('ru-RU')} сом` : 'Цена по запросу'}</p>
        <p class="t-small muted">${p.price ? 'Официальная поставка Marstek в Бишкек. Наличие и срок подтвердим в WhatsApp.' : 'Официальная поставка Marstek в Бишкек. Цену и наличие пришлём в WhatsApp.'}</p>
        <div class="btn-row"><a class="btn btn--primary" href="${wa}" target="_blank" rel="noopener">Запросить цену в WhatsApp</a><a class="btn btn--secondary" href="../podbor.html">Подобрать под приборы</a></div>
      </div>
    </div></div>
  </section>

${c ? roomsSection({ title: title(p), wh: c.wh, maxW: powW(p) }).replace('studio studio--dark', 'studio studio--blue') : `  <section class="section" id="runtime" aria-labelledby="runtime-h">
    <div class="wrap"><div class="grid grid--top"><div class="span-6 stack-4">
      <h2 id="runtime-h">Какую нагрузку потянет ${title(p)}</h2>
      <p class="t-lead">Ёмкость этой модели уточним вместе с ценой. Выход ${p.power}.</p>
      <table class="spec spec--big"><thead><tr><th scope="col">Нагрузка</th><th scope="col">Время работы</th></tr></thead><tbody>${runtimeRows(p)}</tbody></table>
    </div></div></div>
  </section>`}

  <section class="section ground-inverse" id="specs" aria-labelledby="specs-h" data-moment="iris-opens" data-moment-opts='{"from": "base"}'>
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-6 stack-4"><h2 id="specs-h">Характеристики ${title(p)}</h2>
          <table class="spec spec--big"><tbody>
            <tr><th scope="row">Производитель</th><td>Marstek</td></tr>
            <tr><th scope="row">Линейка</th><td>${L.word.replace('Для ', 'для ')}</td></tr>
            <tr><th scope="row">Ёмкость</th><td>${p.capacity || 'уточним по запросу'}</td></tr>
            <tr><th scope="row">Мощность выхода</th><td>${p.power}</td></tr>
            <tr><th scope="row">Цена</th><td>по запросу</td></tr>
          </tbody></table>
        </div>
        <div class="span-6 start-7 pic"><img class="cut" data-big src="../img/${(ph[2] || ph[0])[0]}" alt="${esc((ph[2] || ph[0])[1])}" loading="lazy" data-source="client" data-subject="${esc((ph[2] || ph[0])[1])}"></div>
      </div>
    </div>
  </section>

  <section class="section" id="more" aria-labelledby="more-h">
    <div class="wrap">
      <div class="section-head section-head--row"><h2 id="more-h">Другие модели: ${L.word.toLowerCase()}</h2><a class="link" href="../catalog.html">Весь каталог Marstek</a></div>
      <div class="grid grid--top">
${sib.map((q) => productTile(q, pre)).join('\n')}
      </div>
    </div>
  </section>

${requestSection({ pre, model: title(p), img: (ph[1] || ph[0])[0], alt: (ph[1] || ph[0])[1], lead: 'Модель уже вписана в форму. Заявка откроется в WhatsApp, там же пришлём цену и срок поставки в Бишкек.', wide: true })}
</main>

${footer({ pre, bar: { wa, alt: ['../podbor.html', 'Подобрать'] } })}

${scripts(pre)}`;
}

// EcoFlow: сравнение и вопросы для каталога
function efCompareRows(pre) {
  return EF.map((p) => ({ name: efTitle(p), url: efUrl(pre, p), cap: p.capacity, pow: p.power, h500: h500(efBaseWh(p), p.w, false), price: kgs(p.price_kgs) }));
}
const FAQ_EF = [
  ['Это европейские версии EcoFlow?', 'Да, на сайте модели для сети 230 В с европейскими розетками: они подходят для Кыргызстана.'],
  ['Почему цена со знаком «≈»?', 'Цены ориентировочные. Точную цену и наличие подтвердим в WhatsApp перед заказом.'],
  ['Чем DELTA отличается от DELTA Pro?', 'DELTA — станции на 1–2 кВт·ч для дома, дачи и поездок. DELTA Pro рассчитаны на весь дом: от 3,6 до 6 кВт·ч в одном блоке и мощность 3,6–6,9 кВт.'],
  ['Как заряжаются станции EcoFlow?', 'От розетки, от солнечных панелей и от автомобиля. RIVER 3 Plus и DELTA 3 можно заряжать и от генератора.'],
];

// ---------- иконки приборов (Lucide, ISC: пакет @iconify-json/lucide 1.2.100, img/icons/) ----------
const ICON = (id) => { try { return fs.readFileSync(path.join(root, 'img/icons', `${id}.svg`), 'utf8').replace(/ width="\d+" height="\d+"/, '').replace('<svg ', '<svg class="ico" aria-hidden="true" focusable="false" '); } catch { return ''; } };
const ACC = JSON.parse(fs.readFileSync(path.join(root, 'data/ecoflow-acc.json'), 'utf8'));

// время работы одного прибора от батареи (90% ёмкости)
function runFor(wh, w, maxW) {
  if (w > maxW) return 'не потянет';
  const h = (wh * 0.9) / w;
  if (h < 1) return `${Math.max(5, Math.round(h * 60 / 5) * 5)} мин`;
  return `${(h < 10 ? Math.round(h * 10) / 10 : Math.round(h)).toLocaleString('ru-RU')} ч`;
}
const ROOMS = [
  { id: 'kitchen', name: 'Кухня', items: [['fridge', 'Холодильник', 150], ['kettle', 'Электрочайник', 2000], ['micro', 'Микроволновка', 1000], ['fan', 'Вытяжка', 50]] },
  { id: 'living', name: 'Гостиная', items: [['tv', 'Телевизор', 100], ['router', 'Роутер', 30], ['light', 'Свет, 6 LED-ламп', 60], ['laptop', 'Ноутбук', 60]] },
];
// комнаты: карточки приборов с часами поверх фото (или на тёмном студийном фоне)
function roomsSection({ title, wh, maxW, bgHtml = '' }) {
  return `  <section class="rooms${bgHtml ? ' rooms--photo' : ' studio studio--dark'}" id="rooms" aria-labelledby="rooms-h">
    ${bgHtml}
    <div class="wrap rooms__in">
      <h2 id="rooms-h">Сколько проработает ${title}</h2>
      <p class="rooms__lead">Один прибор от полностью заряженной батареи, мощность примерная.</p>
${ROOMS.map((r) => `      <div class="rooms__row"><p class="rooms__name">${r.name}</p><ul class="rooms__cards">${r.items.map(([ic, n, w]) => `<li class="rcard">${ICON(ic)}<span class="rcard__n">${n}</span><span class="rcard__w">${w.toLocaleString('ru-RU')} Вт</span><b>${runFor(wh, w, maxW)}</b></li>`).join('')}</ul></div>`).join('\n')}
    </div>
  </section>`;
}
// комплекты карточками: Базовый / Хит / Максимум
function bundleCards(p, pre) {
  const b = (EFX[p.id] || {}).bundles || [];
  if (b.length < 3) return '';
  const pick = [[b[0], 'Базовый'], [b[1], 'Хит'], [b[b.length - 1], 'Максимум']];
  const set = 150 + 30 + 60 + 20; const h = (efBaseWh(p) * 0.9) / set;
  const hh = h < 1 ? `${Math.round(h * 60)} мин` : `${Math.floor(h)} ч`;
  return `  <section class="section" id="bundles" aria-labelledby="bundles-h">
    <div class="wrap">
      <div class="section-head"><h2 id="bundles-h">Выберите комплект ${efTitle(p)}</h2></div>
      <div class="grid grid--top">
${pick.map(([x, tag]) => { const more = x.name !== 'Только станция'; const wa = `${WA_URL}?text=${encodeURIComponent(`Здравствуйте! Хочу заказать ${efTitle(p)}${more ? ' ' + x.name : ''} (на сайте ${kgs(x.price_kgs)}). Есть в наличии?`)}`;
  return `        <div class="bcard span-4">
          <span class="bcard__tag">${tag}</span>
          <div class="bcard__pic">${efImg(p, efPack(p), pre, 'bcard__img', '(max-width: 639px) 100vw, 400px')}</div>
          <h3>${efTitle(p)}${more ? `<span class="bcard__plus">${x.name}</span>` : ''}</h3>
          <p class="bcard__price">${kgs(x.price_kgs)}</p>
          <p class="bcard__run"><b>${hh}${more ? '+' : ''}</b> работы: ${ICON('fridge')}${ICON('router')}${ICON('light')}${ICON('phones')}<span class="sr-only">холодильник, роутер, свет и телефон</span></p>
          <a class="btn btn--secondary" href="${wa}" target="_blank" rel="noopener">Заказать комплект</a>
        </div>`; }).join('\n')}
      </div>
      <p class="t-small muted">Часы — для холодильника, роутера, света и зарядки телефона вместе (около 260 Вт) от одной станции. Солнечная панель подзаряжает её днём.</p>
    </div>
  </section>`;
}
// популярные дополнения EcoFlow
function accSection(pre, ids, h = 'Популярные дополнения') {
  const items = ids.map((id) => ACC.find((a) => a.id === id)).filter(Boolean);
  return `  <section class="section" id="addons" aria-labelledby="addons-h">
    <div class="wrap">
      <div class="section-head section-head--row"><h2 id="addons-h">${h}</h2><a class="link" href="${WA_URL}" target="_blank" rel="noopener">Спросить в WhatsApp</a></div>
      <div class="grid grid--top">
${items.map((a) => { const wa = `${WA_URL}?text=${encodeURIComponent(`Здравствуйте! Хочу заказать EcoFlow: ${a.name} (на сайте ${kgs(a.price_kgs)}).`)}`;
  return `        <a class="tile ptile span-3" href="${wa}" target="_blank" rel="noopener">
          <div class="tile__media"><img class="tile__cut" src="${pre}img/ef/${a.file}" srcset="${pre}img/sm/ef-${a.file} 640w, ${pre}img/ef/${a.file} ${a.w}w" sizes="(max-width: 639px) 50vw, 320px" width="${a.w}" height="${a.h}" alt="EcoFlow: ${esc(a.name)}" loading="lazy" data-source="client" data-subject="${esc(a.name)}"></div>
          <div class="tile__head"><h3>EcoFlow: ${a.name}</h3></div>
          <p class="tile__facts">${a.note}</p>
          <p class="ptile__price">${kgs(a.price_kgs)}</p>
        </a>`; }).join('\n')}
      </div>
    </div>
  </section>`;
}
const ACC_BY_LINE = { portable: ['panel-110', 'panel-220', 'eb-river3p', 'alt-600'], delta: ['panel-220', 'panel-400', 'eb-delta3', 'eb-delta2'], pro: ['panel-400', 'panel-175r', 'alt-600', 'panel-220'], stream: ['panel-175r', 'panel-400', 'panel-220', 'panel-110'] };

// «Сколько энергии вам нужно?» — разбор на примере
function energySection(pre) {
  const q = EF.find((x) => x.id === 'river-3-plus');
  return `  <section class="section" id="energy" aria-labelledby="energy-h">
    <div class="wrap">
      <div class="section-head"><h2 id="energy-h">Сколько энергии вам нужно?</h2></div>
      <div class="grid grid--top energy">
        <div class="span-6 energy__pic">${efImg(q, efLife(q)[0], pre, 'cut cut--cover')}</div>
        <div class="span-6 start-7 stack-4 energy__box">
          <h3>Пример: холодильник, свет и роутер ночью</h3>
          <ul class="energy__list">
            <li>${ICON('fridge')}<span>Холодильник: 150 Вт × 8 ч = <b>1 200 Вт·ч</b></span></li>
            <li>${ICON('light')}<span>Свет: 60 Вт × 6 ч = <b>360 Вт·ч</b></span></li>
            <li>${ICON('router')}<span>Роутер: 30 Вт × 12 ч = <b>360 Вт·ч</b></span></li>
          </ul>
          <p><b>240 Вт</b> — мощность, если всё включено сразу: станции нужен выход не меньше.</p>
          <p><b>1 920 Вт·ч</b> — энергия за ночь. Берите ёмкость с запасом 10–20%: часть энергии тратит сама станция.</p>
          <p class="muted">Холодильник работает циклами, поэтому 8 часов из 24. Насос и холодильник при включении берут больше на секунду: проверьте пиковую мощность станции.</p>
        </div>
      </div>
    </div>
  </section>`;
}

// ---------- страница-история «Свет в юрте на Сон-Куле» (сценарий, не кейс клиента) ----------
function storyPage() {
  const pre = '';
  const d3 = EF.find((x) => x.id === 'delta-3-plus'); const d2m = EF.find((x) => x.id === 'delta-2-max');
  const kit = (p, bundle, title, line) => { const b = EFX[p.id].bundles.find((x) => x.name.includes(bundle)) || EFX[p.id].bundles[0];
    const wa = `${WA_URL}?text=${encodeURIComponent(`Здравствуйте! Интересует комплект для дома без сети: ${efTitle(p)} ${b.name} (на сайте ${kgs(b.price_kgs)}).`)}`;
    return `        <div class="bcard span-6">
          <span class="bcard__tag">${title}</span>
          <div class="bcard__pic">${efImg(p, efPack(p), pre, 'bcard__img', '(max-width: 639px) 100vw, 600px')}</div>
          <h3>${efTitle(p)}<span class="bcard__plus">${b.name}</span></h3>
          <p>${line}</p>
          <p class="bcard__price">${kgs(b.price_kgs)}</p>
          <div class="btn-row"><a class="btn btn--primary" href="${wa}" target="_blank" rel="noopener">Обсудить комплект</a><a class="btn btn--secondary" href="${efUrl(pre, p)}">О модели</a></div>
        </div>`; };
  return `${head({ pre, title: 'Свет в юрте на Сон-Куле: как устроена станция без сети | SolarTech', desc: 'Как солнечная панель и накопитель дают свет в юрте или доме далеко от сети: сколько энергии нужно, что работает ночью, какой комплект выбрать.', moment: 'iris-opens' })}
<body class="page-story store">
<!-- type: product · site-kind tech · kind tech
     layout: страница-сценарий по образцу «историй» EcoFlow; кадр Сон-Куля сгенерирован владельцем как иллюстрация, это не кейс клиента -->
${nav({ pre, current: 'story', action: ['podbor.html?s=camp', 'Подобрать <span class="nav-x">станцию</span>'] })}

<main id="top">
  <section class="hero hero--banner hero--center hero--photo" data-enter aria-labelledby="hero-h">
    <img class="banner__bg story__bg" src="img/story-songkol.webp" srcset="img/sm/story-songkol.webp 900w, img/story-songkol.webp 1276w" sizes="100vw" width="1276" height="768" alt="" aria-hidden="true" fetchpriority="high">
    <div class="wrap"><div class="hero-text hero__in">
      <div class="hero__head">
        <div>
          <h1 id="hero-h">Свет в юрте на Сон-Куле</h1>
          <p class="hero__lead">3 000 метров над морем, ни одного столба вокруг. Как солнечная панель и накопитель дают свет, связь и холод в любой точке Кыргызстана.</p>
        </div>
        <div class="btn-row"><a class="btn btn--primary" href="#kits">Смотреть комплекты</a><a class="btn btn--secondary" href="#day">Как это работает</a></div>
      </div>
    </div></div>
  </section>

  <section class="section" id="day" aria-labelledby="day-h">
    <div class="wrap">
      <div class="section-head"><h2 id="day-h">Сутки на станции без сети</h2></div>
      <ol class="why day">
        <li><b>Днём</b><span>Солнечная панель заряжает накопитель. Пока светит солнце, станция копит энергию на вечер.</span></li>
        <li><b>Вечером</b><span>Накопитель отдаёт энергию в обычные розетки: свет в юрте, зарядка телефонов, автохолодильник.</span></li>
        <li><b>Ночью</b><span>Тишина: ни генератора, ни бензина. Работает только то, что вы оставили включённым.</span></li>
        <li><b>Утром</b><span>С первыми лучами панель снова заряжает батарею, и всё повторяется.</span></li>
      </ol>
    </div>
  </section>

  <section class="section" id="need" aria-labelledby="need-h">
    <div class="wrap">
      <div class="grid grid--top energy">
        <div class="span-6 stack-4">
          <h2 id="need-h">Сколько энергии нужно юрте за сутки</h2>
          <ul class="energy__list">
            <li>${ICON('light')}<span>Свет, 6 LED-ламп: 60 Вт × 6 ч = <b>360 Вт·ч</b></span></li>
            <li>${ICON('phones')}<span>Зарядка телефонов: 20 Вт × 3 ч = <b>60 Вт·ч</b></span></li>
            <li>${ICON('carfridge')}<span>Автохолодильник: 60 Вт × 8 ч = <b>480 Вт·ч</b></span></li>
            <li>${ICON('laptop')}<span>Ноутбук: 60 Вт × 2 ч = <b>120 Вт·ч</b></span></li>
          </ul>
          <p><b>1 020 Вт·ч</b> в сутки и <b>200 Вт</b>, если всё включено сразу.</p>
          <p class="muted">Панель на 220 Вт в ясный день даёт примерно 0,8–1 кВт·ч, в горах солнца много, но в пасмурную погоду меньше. Поэтому ёмкость берут с запасом.</p>
          <div class="btn-row"><a class="btn btn--secondary" href="podbor.html?s=camp">Посчитать для своих приборов</a></div>
        </div>
        <div class="span-6 start-7 energy__pic">${efImg(d3, efLife(d3)[1] || efLife(d3)[0], pre, 'cut cut--cover')}</div>
      </div>
    </div>
  </section>

  <section class="section" id="kits" aria-labelledby="kits-h">
    <div class="wrap">
      <div class="section-head"><h2 id="kits-h">Два комплекта для дома без сети</h2></div>
      <div class="grid grid--top">
${kit(d3, '220 Вт', 'На сутки', '1 024 Вт·ч: почти весь набор выше за ночь, днём панель 220 Вт подзаряжает станцию.')}
${kit(d2m, '400 Вт', 'С запасом', '2 048 Вт·ч: около двух суток без солнца, панель 400 Вт быстро возвращает заряд.')}
      </div>
      <p class="t-small muted">Цены ориентировочные. Комплект под ваш дом, юрту или кошару посчитаем в WhatsApp, SolarTech ставит и солнечные станции под ключ.</p>
    </div>
  </section>

${requestSection({ pre, model: 'Станция для дома без сети', img: 'venus-e-gen3-2.webp', alt: '', lead: 'Расскажите, где дом и что должно работать. Заявка откроется в WhatsApp, там же посчитаем комплект и цену.', wide: true }).replace(/<div class="request__pic">.*?<\/div>/s, '')}
</main>

${footer({ pre, credits: 'Фото EcoFlow: EcoFlow. Кадр Сон-Куля — иллюстрация. Иконки: Lucide (ISC). ' })}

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

write('catalog.html', mkCatalog());
const missing = [];
for (const p of products) {
  if (!PHOTOS[p.id] || !PHOTOS[p.id].every(([f]) => fs.existsSync(path.join(root, 'img', f)))) { missing.push(p.name); continue; }
  write(`models/${p.id}.html`, mkModel(p));
}
if (missing.length) console.log('нет фото, страница не сделана:', missing.join(', '));

// главная тоже собирается здесь целиком
write('index.html', homePage());
write('podbor.html', podborPage());
write('ecoflow.html', ecoflowPage());
write('deye.html', deyePage());
write('bluecarbon.html', bcPage());
write('limit.html', limitPage('ru'));
write('limit-ky.html', limitPage('ky'));
write('story.html', storyPage());
for (const p of EF) write(`ecoflow/${p.id}.html`, efModel(p));

// sitemap.xml и robots.txt для поисковиков: все собранные страницы, адрес из SITE_URL
const pages = ['index.html', 'catalog.html', 'podbor.html', 'ecoflow.html', 'deye.html', 'bluecarbon.html', 'limit.html', 'limit-ky.html', 'story.html',
  ...products.filter(p => !missing.includes(p.name)).map(p => `models/${p.id}.html`),
  ...EF.map(p => `ecoflow/${p.id}.html`)];
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(root, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  pages.map(p => `  <url><loc>${SITE_URL}${p === 'index.html' ? '' : p}</loc><lastmod>${today}</lastmod></url>`).join('\n') + '\n</urlset>\n');
fs.writeFileSync(path.join(root, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /shots/\nDisallow: /tools/\n\nSitemap: ${SITE_URL}sitemap.xml\n`);
console.log('wrote sitemap.xml (' + pages.length + ' стр.), robots.txt');
