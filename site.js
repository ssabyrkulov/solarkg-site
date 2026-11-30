// Форма заявки: собирает имя и задачу в одно сообщение и открывает WhatsApp Solar.kg.
// Проверку полей делает assets/system.js; здесь только текст сообщения перед отправкой.
document.addEventListener('submit', (e) => {
  const form = e.target.closest('form[data-wa]');
  if (!form) return;
  const name = (form.elements.name.value || '').trim();
  const model = (form.elements.model.value || '').trim();
  form.elements.text.value = `Здравствуйте! Меня зовут ${name}. Хочу узнать цену: ${model}`;
}, true);

// Выбор комплектации на карточке EcoFlow: меняет цену и текст сообщения в WhatsApp.
document.addEventListener('change', (e) => {
  const box = e.target.closest('[data-bundles]');
  if (!box) return;
  const r = box.querySelector('input:checked');
  const price = document.querySelector('[data-bundle-price]');
  if (price) price.textContent = r.dataset.price;
  const extra = r.value === '0' ? '' : ` ${r.dataset.name}`;
  const text = `Здравствуйте! Хочу заказать ${box.dataset.model}${extra} (на сайте ${r.dataset.price}). Есть в наличии?`;
  for (const a of document.querySelectorAll('[data-bundle-wa]')) a.href = `${box.dataset.wa}?text=${encodeURIComponent(text)}`;
});

// Слайд-шоу на первом экране главной: вкладки с названиями внизу (как у EcoFlow), полоска отсчёта,
// кнопка паузы. Пауза при наведении и фокусе; при «уменьшить движение» само не листается. Свайп на телефоне.
(() => {
  const box = document.querySelector('[data-slides]');
  if (!box) return;
  const slides = [...box.querySelectorAll('.slide')];
  const tabs = [...box.querySelectorAll('[data-slide-to]')];
  const pauseBtn = box.querySelector('[data-slide-pause]');
  const MS = 6000;
  let stopped = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cur = 0, timer = null, hover = false;
  box.style.setProperty('--slide-ms', `${MS}ms`);
  function sync() {
    box.classList.toggle('is-stopped', stopped);
    box.classList.toggle('is-paused', hover && !stopped);
    if (pauseBtn) { pauseBtn.setAttribute('aria-pressed', String(stopped)); pauseBtn.setAttribute('aria-label', stopped ? 'Запустить слайд-шоу' : 'Остановить слайд-шоу'); }
  }
  function show(n) {
    cur = (n + slides.length) % slides.length;
    slides.forEach((s, i) => {
      const on = i === cur;
      s.classList.toggle('is-on', on);
      s.setAttribute('aria-hidden', String(!on));
      for (const a of s.querySelectorAll('a')) { if (on) a.removeAttribute('tabindex'); else a.tabIndex = -1; }
      if (on) for (const img of s.querySelectorAll('img[loading="lazy"]')) img.loading = 'eager';
    });
    tabs.forEach((t, i) => {
      t.classList.toggle('is-on', i === cur); t.setAttribute('aria-selected', String(i === cur));
      const bar = t.querySelector('.slides__line'); bar.style.display = 'none'; void bar.offsetWidth; bar.style.display = '';
    });
    plan();
  }
  function plan() { clearTimeout(timer); sync(); if (!stopped && !hover) timer = setTimeout(() => show(cur + 1), MS); }
  box.addEventListener('click', (e) => {
    const t = e.target.closest('[data-slide-to]'); if (t) show(+t.dataset.slideTo);
    if (e.target.closest('[data-slide-pause]')) { stopped = !stopped; if (!stopped) show(cur); else plan(); }
  });
  box.addEventListener('mouseenter', () => { hover = true; plan(); });
  box.addEventListener('mouseleave', () => { hover = false; show(cur); });
  box.addEventListener('focusin', () => { hover = true; plan(); });
  box.addEventListener('focusout', (e) => { if (!box.contains(e.relatedTarget)) { hover = false; plan(); } });
  let x0 = null;
  box.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', (e) => {
    if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) clearTimeout(timer); else plan(); });
  plan();
})();
