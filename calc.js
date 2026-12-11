// Подбор накопителя Marstek или EcoFlow (podbor.html): шаг 1 — где, шаг 2 — приборы, результат ниже обновляется сразу.
// Данные о моделях пишет tools/build.mjs в <script id="calc-data">. Расчёт примерный:
// доступно 90% ёмкости, все отмеченные приборы могут работать одновременно.
(() => {
  const form = document.querySelector('[data-calc]');
  const dataEl = document.getElementById('calc-data');
  if (!form || !dataEl) return;
  const D = JSON.parse(dataEl.textContent);
  const USABLE = 0.9;
  const $ = (s) => document.querySelector(s);
  const set = (s, v) => { for (const el of document.querySelectorAll(s)) el.textContent = v; };
  const fmt = (n, d = 0) => n.toLocaleString('ru-RU', { maximumFractionDigits: d });
  const energy = (wh) => (wh >= 1000 ? `${fmt(wh / 1000, 1)} кВт·ч` : `${fmt(wh)} Вт·ч`);
  const power = (w) => (w >= 1000 ? `${fmt(w / 1000, 1)} кВт` : `${fmt(w)} Вт`);
  const plural = (n, a, b, c) => { const m10 = n % 10, m100 = n % 100; if (m10 === 1 && m100 !== 11) return a; if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return b; return c; };

  // ---- шаги: без скрипта видны все, со скриптом по одному
  const steps = [...form.querySelectorAll('[data-step]')];
  const bars = [...form.querySelectorAll('[data-bar]')];
  function go(n, focus) {
    steps.forEach((s) => { s.hidden = +s.dataset.step !== n; });
    bars.forEach((b) => b.classList.toggle('is-on', +b.dataset.bar <= n));
    if (focus) { const h = steps[n - 1].querySelector('h2'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } form.scrollIntoView({ block: 'start' }); }
  }
  form.addEventListener('click', (e) => {
    const cur = +(steps.find((s) => !s.hidden) || steps[0]).dataset.step;
    if (e.target.closest('[data-next]')) {
      if (cur < steps.length) go(cur + 1, true);
      else { bars.forEach((b) => b.classList.add('is-on')); document.getElementById('result').scrollIntoView({ block: 'start' }); }
    }
    if (e.target.closest('[data-back]')) go(Math.max(1, cur - 1), true);
  });
  const restart = $('[data-restart]');
  if (restart) restart.addEventListener('click', () => go(2, false));

  const scenario = () => D.scenarios.find((s) => s.id === form.elements.scenario.value) || D.scenarios[0];
  function setScenario(id) {
    const s = D.scenarios.find((x) => x.id === id); if (!s) return;
    form.querySelector(`input[name="scenario"][value="${id}"]`).checked = true;
    for (const box of form.querySelectorAll('input[name="ap"]')) box.checked = s.on.includes(box.value);
    update();
  }
  function selected() {
    return [...form.querySelectorAll('.calc__row')].filter((r) => r.querySelector('input[name="ap"]').checked).map((r) => {
      const ap = D.appliances.find((a) => a.id === r.dataset.ap) || { name: r.dataset.name || 'Свой прибор' };
      const w = Math.max(0, parseFloat(r.querySelector('[data-w]').value.replace(',', '.')) || 0);
      const h = Math.min(24, Math.max(0, parseFloat(r.querySelector('[data-h]').value.replace(',', '.')) || 0));
      return { name: ap.name, w, h };
    });
  }

  function update() {
    for (const r of form.querySelectorAll('.calc__row')) r.classList.toggle('is-on', r.querySelector('input[name="ap"]').checked);
    const s = scenario();
    const items = selected();
    const need = items.reduce((t, a) => t + a.w * a.h, 0);   // Вт·ч в сутки
    const peak = items.reduce((t, a) => t + a.w, 0);         // Вт, всё сразу
    const pool = D.models.filter((m) => s.lines.includes(m.line)).sort((a, b) => a.wh - b.wh);
    // резерв для всего дома (DELTA Pro, комплекты Deye) предлагаем, только когда остальные модели не тянут
    const allFits = pool.filter((m) => m.w >= peak && m.wh * USABLE >= need);
    const big = (m) => m.line === 'ef-pro' || m.line === 'deye' || m.line === 'mk-kit'; // большие системы — только если остальное не тянет
    const plain = allFits.filter((m) => !big(m));
    const fits = plain.length ? plain.concat(allFits.filter(big)) : allFits;
    const best = fits[0] || null;
    const shown = best || pool.filter((m) => m.w >= peak).pop() || pool[pool.length - 1];

    set('[data-r-need]', need ? energy(need) : '—');
    set('[data-r-need2]', need ? energy(need) : '—');
    set('[data-r-peak]', peak ? power(peak) : '—');
    if (shown) {
      const img = $('[data-r-img]');
      if (img && img.getAttribute('src') !== shown.img) { img.src = shown.img; img.alt = shown.alt; img.removeAttribute('width'); img.removeAttribute('height'); }
      set('[data-r-name]', shown.name);
      set('[data-r-cap]', shown.capacity);
      set('[data-r-pow]', shown.power);
      const u = $('[data-r-url]'); if (u) u.href = shown.url;
      set('[data-r-price]', shown.price || 'по запросу');
    }
    const unit = $('.calc__unit');
    if (!items.length || !need) {
      set('[data-r-label]', 'Отметьте приборы на шаге 2');
      set('[data-r-hours]', '—');
    } else if (best) {
      const hours = Math.floor((best.wh * USABLE) / (need / 24));
      set('[data-r-label]', best.upTo ? 'Рекомендуем, в полной комплектации' : 'Рекомендуем');
      set('[data-r-hours]', hours > 99 ? '99+' : fmt(hours));
      if (unit) unit.textContent = `${plural(Math.min(hours, 99), 'час', 'часа', 'часов')} работы ваших приборов`;
    } else {
      set('[data-r-label]', 'Нужна система побольше');
      set('[data-r-hours]', shown ? fmt(Math.floor((shown.wh * USABLE) / (need / 24))) : '—');
      if (unit) unit.textContent = 'часов от самой большой модели. Соберём систему из нескольких блоков или с панелями';
    }
    const alts = fits.slice(1, 3);
    const more = $('[data-r-more]');
    if (more) more.innerHTML = alts.length ? `Ещё подойдут: ${alts.map((m) => `<a href="${m.url}">${m.name}</a>`).join(', ')}` : '';

    const list = items.map((a) => `${a.name} ${fmt(a.w)} Вт × ${fmt(a.h, 1)} ч`).join('; ');
    const text = `Здравствуйте! Подбор на сайте SolarTech. Где: ${s.word}. Приборы: ${list || 'не выбраны'}. ` +
      `В сутки ${need ? energy(need) : '—'}, всё сразу ${peak ? power(peak) : '—'}. ` +
      `${best ? `Подходит: ${best.name}.` : 'Нужна система побольше.'} Хочу узнать цену.`;
    const wa = $('[data-r-wa]'); if (wa) wa.href = `${D.wa}?text=${encodeURIComponent(text)}`;
  }

  // свой прибор: новая карточка в списке, сразу отмечена
  let own = 0;
  const addBtn = form.querySelector('[data-own-add]');
  if (addBtn) addBtn.addEventListener('click', () => {
    const nameIn = form.querySelector('[data-own-name]');
    const name = (nameIn.value || '').trim() || 'Свой прибор';
    const w = form.querySelector('[data-own-w]').value || '500'; const h = form.querySelector('[data-own-h]').value || '1';
    const tpl = form.querySelector('.calc__row');
    const li = tpl.cloneNode(true); own += 1;
    li.dataset.ap = `own${own}`; li.dataset.name = name;
    const box = li.querySelector('input[name="ap"]'); box.value = `own${own}`; box.checked = true;
    li.querySelector('.apl__name').textContent = name;
    const ico = li.querySelector('.ico'); if (ico) ico.replaceWith(addBtn.closest('.apl--own').querySelector('.ico').cloneNode(true));
    li.querySelector('[data-w]').value = w; li.querySelector('[data-h]').value = h;
    for (const sr of li.querySelectorAll('.sr-only')) sr.textContent = sr.textContent.replace(/^[^:]+/, name);
    addBtn.closest('.apl--own').before(li); nameIn.value = '';
    update();
  });

  form.addEventListener('input', update);
  form.addEventListener('change', (e) => { if (e.target.name === 'scenario') setScenario(e.target.value); else update(); });

  const fromUrl = new URLSearchParams(location.search).get('s');
  if (fromUrl && D.scenarios.some((s) => s.id === fromUrl)) { setScenario(fromUrl); go(2, false); }
  else { update(); go(1, false); }
})();
