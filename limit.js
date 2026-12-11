// Калькулятор «Лимит 3 кВт» (limit.html, limit-ky.html): приборы кнопками, полоса с линией 3 кВт,
// часы резерва, вывод и сообщение в WhatsApp. Данные и тексты пишет tools/build.mjs в <script id="limit-data">.
// Расчёт честный: перегруз держим все 4 вечерних часа, доступно 90% ёмкости батареи.
(() => {
  const box = document.querySelector('[data-limit]');
  const el = document.getElementById('limit-data');
  if (!box || !el) return;
  const D = JSON.parse(el.textContent);
  const T = D.t;
  const LIMIT = 3000, EVENING = 4, USABLE = 0.9, SCALE = 7000;
  const fmt = (n, d = 1) => n.toLocaleString('ru-RU', { maximumFractionDigits: d });
  const kw = (w) => `${fmt(w / 1000, 2)} ${T.kw}`;
  const som = (n) => `${n.toLocaleString('ru-RU')} сом`;
  const pay = (sum) => { const r = D.loan.rate / 100 / 12; return Math.round(sum * r / (1 - (1 + r) ** -D.loan.months)); };
  const fill = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => (k in o ? o[k] : m));
  const plural = (n, [a, b, c]) => { const m10 = n % 10, m100 = n % 100; if (m10 === 1 && m100 !== 11) return a; if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return b; return c; };
  const hoursText = (h) => { const r = Math.floor(h); return `${r} ${plural(r, T.h)}`; };
  const SHORT = ['kettle', 'micro']; // включаются на минуты: заряда хватает на весь вечер
  const addW = (m) => (m.wh / 1000) * USABLE / EVENING * 1000; // сколько Вт батарея добавляет весь вечер
  const add = (m) => Math.min(addW(m), m.w);
  const fillEl = box.querySelector('[data-fill]'), totalEl = box.querySelector('[data-total]'), res = box.querySelector('[data-res]');

  const on = () => [...box.querySelectorAll('[data-ap].is-on')].map((b) => D.ap.find((a) => a.id === b.dataset.ap));
  const hours = () => +(box.querySelector('[data-hours].is-on') || {}).dataset?.hours || 0;

  function card(kind, title, line, m, note) {
    return `<div class="lrec lrec--${kind}">
      ${m ? `<img src="${m.img}" alt="" loading="lazy">` : ''}
      <div><p class="lrec__k">${title}</p>${m ? `<h3><a href="${m.url}">${m.name}</a></h3>` : ''}<p>${line}</p>${note ? `<p class="t-small muted">${note}</p>` : ''}${m ? `<p class="lrec__p">${som(m.price)}</p>${m.kind ? `<p class="t-small muted">${fill(T.perMonth, { x: pay(m.price).toLocaleString('ru-RU') })}</p>` : ''}` : ''}</div>
    </div>`;
  }

  function render() {
    const list = on();
    const total = list.reduce((t, a) => t + a.w, 0);
    const over = total - LIMIT;
    const h = hours();
    totalEl.textContent = kw(total);
    fillEl.style.width = `${Math.min(100, total / SCALE * 100)}%`;
    box.dataset.state = total > LIMIT ? 'over' : total > LIMIT * 0.85 ? 'near' : 'ok';

    const out = []; const recs = [];
    const heat = list.some((a) => a.kind === 'heat');
    // резерв при отключении: холодильник, котёл, свет (минимум 300 Вт)
    const base = Math.max(300, list.filter((a) => a.kind === 'base').reduce((t, a) => t + a.w, 0));
    const needWh = h ? base * h / USABLE : 0;
    if (heat) {
      out.push(`<div class="lverdict lverdict--over"><b>${T.heat}</b><span>${T.heatL}</span></div>`);
    } else if (over > 0) {
      out.push(`<div class="lverdict lverdict--over"><b>${fill(T.over, { x: kw(over) })}</b><span>${fill(T.overL, { x: kw(over) })}</span></div>`);
      // без монтажа: один прибор, который снимает перегруз, — в розетку переносной станции
      // короткие приборы (чайник) — в первую очередь; долгим (обогреватель) нужно не меньше 2 часов работы
      const runs = (a, m) => m.w >= a.w && (SHORT.includes(a.id) || m.wh * USABLE / a.w >= 2);
      const heavy = list.filter((a) => a.kind === 'heavy' && a.w >= over && D.port.some((m) => runs(a, m)))
        .sort((a, b) => (SHORT.includes(b.id) - SHORT.includes(a.id)) || a.w - b.w)[0];
      const st = heavy && D.port.find((m) => runs(heavy, m));
      if (st) { out.push(card('port', T.port, fill(SHORT.includes(heavy.id) ? T.portS : T.portL, { ap: heavy.name, h: hoursText(st.wh * USABLE / heavy.w) }), st)); recs.push(st.name); }
      const m = D.house.find((x) => add(x) >= over && x.wh >= needWh);
      if (m) {
        out.push(card(m.kind, m.kind === 'hyb' ? T.hyb : T.house, fill(m.kind === 'hyb' ? T.hybL : T.houseL, { x: kw(add(m)) }), m, m.kind === 'house' ? T.venusNote : ''));
        recs.push(m.name);
      } else out.push(card('big', T.big, T.bigL));
    } else {
      out.push(`<div class="lverdict lverdict--ok"><b>${T.ok}</b><span>${fill(T.okL, { x: kw(-over) })}</span></div>`);
      if (h) {
        const m = D.house.find((x) => x.wh >= needWh);
        if (m) { out.push(card(m.kind, T.backup, fill(T.backupL, { h: `${h} ${plural(h, T.h)}` }), m)); recs.push(m.name); } else out.push(card('big', T.big, T.bigL));
      } else out.push(card('none', T.none, T.noneL));
    }
    const res1 = heat ? T.heat + '.' : over > 0 ? fill(T.msgOver, { x: kw(over) }) : T.msgOk;
    const msg = fill(T.msg, { aps: list.map((a) => a.name).join(', ') || '—', t: kw(total), res: res1 + (recs.length ? ' ' + fill(T.msgRec, { m: recs.join(' / ') }) : ''), hrs: h ? `${h} ${plural(h, T.h)}` : T.noHours });
    const href = `${D.wa}?text=${encodeURIComponent(msg)}`;
    out.push(`<a class="btn btn--primary lres__go" href="${href}" target="_blank" rel="noopener">${T.order}</a>`);
    res.innerHTML = out.join('');
    const bar = document.querySelector('.mbar__wa'); if (bar) bar.href = href;
  }

  box.addEventListener('click', (e) => {
    const a = e.target.closest('[data-ap]');
    if (a) { a.classList.toggle('is-on'); a.setAttribute('aria-pressed', a.classList.contains('is-on')); render(); }
    const hb = e.target.closest('[data-hours]');
    if (hb) { for (const b of box.querySelectorAll('[data-hours]')) { const s = b === hb; b.classList.toggle('is-on', s); b.setAttribute('aria-pressed', s); } render(); }
  });
  render();
})();
