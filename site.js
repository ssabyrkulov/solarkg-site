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

// Слайд-шоу на первом экране главной: листается само каждые 6 секунд, пауза при наведении и фокусе,
// без автопрокрутки при «уменьшить движение». Стрелки, точки и свайп на телефоне.
(() => {
  const box = document.querySelector('[data-slides]');
  if (!box) return;
  const slides = [...box.querySelectorAll('.slide')];
  const dots = [...box.querySelectorAll('[data-slide-to]')];
  const MS = 6000;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cur = 0, timer = null, hold = false;
  box.style.setProperty('--slide-ms', `${MS}ms`);
  function show(n) {
    cur = (n + slides.length) % slides.length;
    slides.forEach((s, i) => {
      const on = i === cur;
      s.classList.toggle('is-on', on);
      s.setAttribute('aria-hidden', on ? 'false' : 'true');
      for (const a of s.querySelectorAll('a')) { if (on) a.removeAttribute('tabindex'); else a.tabIndex = -1; }
      if (on) { const img = s.querySelector('img[loading="lazy"]'); if (img) img.loading = 'eager'; }
    });
    dots.forEach((d, i) => {
      d.classList.toggle('is-on', i === cur);
      if (i === cur) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
      const bar = d.querySelector('span'); bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = '';
    });
    plan();
  }
  function plan() {
    clearTimeout(timer);
    if (!still && !hold) timer = setTimeout(() => show(cur + 1), MS);
  }
  function pause(p) { hold = p; box.classList.toggle('is-paused', p); if (p) clearTimeout(timer); else plan(); }
  box.addEventListener('click', (e) => {
    const d = e.target.closest('[data-slide-to]'); if (d) show(+d.dataset.slideTo);
    if (e.target.closest('[data-slide-next]')) show(cur + 1);
    if (e.target.closest('[data-slide-prev]')) show(cur - 1);
  });
  box.addEventListener('mouseenter', () => pause(true));
  box.addEventListener('mouseleave', () => pause(false));
  box.addEventListener('focusin', () => pause(true));
  box.addEventListener('focusout', (e) => { if (!box.contains(e.relatedTarget)) pause(false); });
  let x0 = null;
  box.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', (e) => {
    if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) clearTimeout(timer); else plan(); });
  if (still) dots.forEach((d) => d.querySelector('span').style.animation = 'none');
  plan();
})();
