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
