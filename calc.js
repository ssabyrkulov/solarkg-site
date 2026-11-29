// Калькулятор подбора накопителя Marstek (главная, #podbor).
// Данные о моделях пишет tools/build.mjs в <script id="calc-data">. Расчёт примерный:
// доступно 90% ёмкости, все отмеченные приборы могут работать одновременно.
(() => {
  const root = document.querySelector('[data-calc]');
  const dataEl = document.getElementById('calc-data');
  if (!root || !dataEl) return;
  const D = JSON.parse(dataEl.textContent);
  const USABLE = 0.9;
  const form = root.querySelector('form');
  const $ = (s) => root.querySelector(s);
  const fmt = (n, d = 0) => n.toLocaleString('ru-RU', { maximumFractionDigits: d, minimumFractionDigits: 0 });
  const energy = (wh) => (wh >= 1000 ? `${fmt(wh / 1000, 1)} кВт·ч` : `${fmt(wh)} Вт·ч`);
  const power = (w) => (w >= 1000 ? `${fmt(w / 1000, 1)} кВт` : `${fmt(w)} Вт`);
  const plural = (n, a, b, c) => { const m10 = n % 10, m100 = n % 100; if (m10 === 1 && m100 !== 11) return a; if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return b; return c; };

  function scenario() { return D.scenarios.find((s) => s.id === form.elements.scenario.value) || D.scenarios[0]; }

  function setScenario(id) {
    const s = D.scenarios.find((x) => x.id === id); if (!s) return;
    form.querySelector(`input[name="scenario"][value="${id}"]`).checked = true;
    for (const box of form.querySelectorAll('input[name="ap"]')) box.checked = s.on.includes(box.value);
    update();
  }

  function selected() {
    return [...root.querySelectorAll('.calc__row')].filter((r) => r.querySelector('input[name="ap"]').checked).map((r) => {
      const ap = D.appliances.find((a) => a.id === r.dataset.ap);
      const w = Math.max(0, parseFloat(r.querySelector('[data-w]').value.replace(',', '.')) || 0);
      const h = Math.min(24, Math.max(0, parseFloat(r.querySelector('[data-h]').value.replace(',', '.')) || 0));
      return { name: ap.name, w, h };
    });
  }

  function update() {
    for (const r of root.querySelectorAll('.calc__row')) r.classList.toggle('is-on', r.querySelector('input[name="ap"]').checked);
    const s = scenario();
    const items = selected();
    const need = items.reduce((t, a) => t + a.w * a.h, 0);   // Вт·ч в сутки
    const peak = items.reduce((t, a) => t + a.w, 0);         // Вт, всё сразу
    const pool = D.models.filter((m) => s.lines.includes(m.line)).sort((a, b) => a.wh - b.wh);
    const fits = pool.filter((m) => m.w >= peak && m.wh * USABLE >= need);
    const best = fits[0] || null;
    const shown = best || pool.filter((m) => m.w >= peak).pop() || pool[pool.length - 1];

    $('[data-r-need]').textContent = need ? energy(need) : '—';
    $('[data-r-peak]').textContent = peak ? power(peak) : '—';
    const img = $('[data-r-img]');
    if (shown) {
      if (img.getAttribute('src') !== shown.img) { img.src = shown.img; img.alt = shown.alt; }
      $('[data-r-name]').innerHTML = `<a href="${shown.url}">${shown.name}</a>`;
      $('[data-r-model]').textContent = `${shown.capacity} · ${shown.power}`;
    }
    const hoursEl = $('[data-r-hours]');
    if (!items.length || !need) {
      $('[data-r-label]').textContent = 'Отметьте приборы';
      hoursEl.textContent = '—';
    } else if (best) {
      const hours = Math.floor((best.wh * USABLE) / (need / 24));
      $('[data-r-label]').textContent = best.upTo ? 'Подходит (в полной комплектации)' : 'Подходит';
      hoursEl.textContent = hours > 99 ? '99+' : fmt(hours);
      $('.calc__unit').textContent = `${plural(Math.min(hours, 99), 'час', 'часа', 'часов')} работы ваших приборов`;
    } else {
      $('[data-r-label]').textContent = 'Нужна система побольше';
      hoursEl.textContent = shown ? fmt(Math.floor((shown.wh * USABLE) / (need / 24))) : '—';
      $('.calc__unit').textContent = 'часов от самой большой модели. Соберём систему из нескольких блоков или с панелями';
    }
    const alts = fits.slice(1, 3);
    $('[data-r-more]').innerHTML = alts.length ? `Ещё подойдут: ${alts.map((m) => `<a href="${m.url}">${m.name}</a>`).join(', ')}` : '';

    const list = items.map((a) => `${a.name} ${fmt(a.w)} Вт × ${fmt(a.h, 1)} ч`).join('; ');
    const text = `Здравствуйте! Подбор на сайте Solar.kg. Где: ${s.word}. Приборы: ${list || 'не выбраны'}. ` +
      `В сутки ${need ? energy(need) : '—'}, всё сразу ${peak ? power(peak) : '—'}. ` +
      `${best ? `Подходит: ${best.name}.` : 'Нужна система побольше.'} Хочу узнать цену.`;
    $('[data-r-wa]').href = `${D.wa}?text=${encodeURIComponent(text)}`;
  }

  form.addEventListener('input', update);
  form.addEventListener('change', (e) => { if (e.target.name === 'scenario') setScenario(e.target.value); else update(); });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-scenario]');
    if (a) setScenario(a.dataset.scenario);
  });
  update();
})();
