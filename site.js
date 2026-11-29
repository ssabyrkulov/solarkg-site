// Форма заявки: собирает имя и задачу в одно сообщение и открывает WhatsApp Solar.kg.
// Проверку полей делает assets/system.js; здесь только текст сообщения перед отправкой.
document.addEventListener('submit', (e) => {
  const form = e.target.closest('form[data-wa]');
  if (!form) return;
  const name = (form.elements.name.value || '').trim();
  const model = (form.elements.model.value || '').trim();
  form.elements.text.value = `Здравствуйте! Меня зовут ${name}. Хочу узнать цену: ${model}`;
}, true);
