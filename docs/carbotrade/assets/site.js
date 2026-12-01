(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const fmt = n => n.toLocaleString('uk-UA').replace(/\s/g, '\u00a0');

  // повідомлення макета
  const toast = $('#toast'); let tt;
  const say = m => { if (!toast) return; toast.textContent = m; toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('on'), 4200); };
  document.addEventListener('click', e => { const d = e.target.closest('[data-demo]'); if (d && d.tagName !== 'FORM') { e.preventDefault(); say(d.dataset.demo); } });
  $$('form[data-demo]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); say(f.dataset.demo); }));

  // наочне мегаменю каталогу
  const mega = document.getElementById('mega');
  if (mega) {
    const btns = [...document.querySelectorAll('[data-mega]')], rails = [...mega.querySelectorAll('.mrail')];
    let cur = null;
    const show = id => { rails.forEach(r => { const on = r.dataset.mp === id; r.setAttribute('aria-selected', on); r.tabIndex = on ? 0 : -1; document.getElementById('mp-' + r.dataset.mp).hidden = !on; }); };
    const close = () => { mega.hidden = true; btns.forEach(b => b.setAttribute('aria-expanded', false)); cur = null; };
    btns.forEach(b => b.addEventListener('click', () => {
      if (cur === b && !mega.hidden) { close(); return; }
      show(b.dataset.open); mega.hidden = false; btns.forEach(x => x.setAttribute('aria-expanded', x === b)); cur = b;
    }));
    rails.forEach((r, i) => {
      r.addEventListener('click', () => show(r.dataset.mp));
      r.addEventListener('mouseenter', () => { if (matchMedia('(hover:hover)').matches) show(r.dataset.mp); });
      r.addEventListener('keydown', e => { const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0; if (d) { e.preventDefault(); const n = rails[(i + d + rails.length) % rails.length]; n.focus(); show(n.dataset.mp); } });
    });
    document.addEventListener('click', e => { if (!mega.hidden && !e.target.closest('.nav')) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !mega.hidden) { const c = cur; close(); c && c.focus(); } });
    mega.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  }

  // шапка: тінь з'являється лише коли під нею прокручується контент
  const hdr = $('.hdr');
  if (hdr) { const upd = () => hdr.classList.toggle('is-scrolled', scrollY > 8); addEventListener('scroll', upd, { passive: true }); upd(); }

  // мобільне меню
  const dr = $('#drawer'), db = $('[data-drawer]');
  if (dr && db) {
    // відкриття: показати, а в наступному кадрі запустити виїзд; закриття: той самий шлях назад, потім сховати
    let t;
    const open = (o, keepFocus) => {
      clearTimeout(t); db.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : '';
      if (o) { dr.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => dr.classList.add('on'))); $('[data-drawer-close].icobtn', dr).focus(); }
      else { dr.classList.remove('on'); t = setTimeout(() => { if (!dr.classList.contains('on')) dr.hidden = true; }, 360); if (!keepFocus) db.focus(); }
    };
    db.addEventListener('click', () => open(true));
    $$('[data-drawer-close]', dr).forEach(b => b.addEventListener('click', () => open(false)));
    $$('nav a', dr).forEach(a => a.addEventListener('click', () => open(false, true)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && dr.classList.contains('on')) open(false); });
  }

  // вкладки (вітрина)
  $$('[data-tabs]').forEach(tl => {
    const tabs = $$('[role=tab]', tl);
    const act = t => { tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.dataset.panel).hidden = !on; }); };
    tabs.forEach((t, i) => { t.tabIndex = t.getAttribute('aria-selected') === 'true' ? 0 : -1; t.addEventListener('click', () => act(t)); t.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); act(n); } }); });
  });

  // підбір теплиці за шириною
  $$('[data-picker]').forEach(tl => {
    const sec = tl.closest('section'), grid = $('[data-models]', sec), cnt = $('[data-picker-count]', sec), tabs = $$('.tab', tl);
    const act = t => {
      tabs.forEach(x => x.setAttribute('aria-selected', x === t));
      const w = t.dataset.w; let n = 0;
      $$('.model', grid).forEach(m => { if (m.classList.contains('model--help')) return; const on = w === 'all' || m.dataset.w === w; m.hidden = !on; if (on) n++; });
      if (cnt) cnt.textContent = `Моделей шириною ${t.textContent.replace('Ширина ', '')}: ${n}`;
    };
    tabs.forEach((t, i) => { t.addEventListener('click', () => act(t)); t.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); act(n); } }); });
  });

  // гортання вкладок і таблиці на мобільному: обрана вкладка видима, згасання справа зникає в кінці
  $$('.tabs, .tabs-pdp, .mx-wrap, .sc__tabs').forEach(el => {
    const end = () => el.classList.toggle('is-end', el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
    const sel = $('[aria-selected=true]', el);
    if (sel && el.scrollWidth > el.clientWidth) el.scrollLeft = Math.max(0, sel.offsetLeft - el.offsetLeft - 16);
    el.addEventListener('scroll', end, { passive: true }); addEventListener('resize', end); end();
  });

  // форми розрахунку
  $$('[data-form]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const bad = $$('[required]', f).filter(i => !i.value.trim());
    // помилки біля полів: текст під полем, aria-invalid і aria-describedby, фокус на першому
    $$('[required]', f).forEach((i, k) => {
      const err = !i.value.trim(), id = `${i.name}-err-${k}`; let m = document.getElementById(id);
      i.setAttribute('aria-invalid', err);
      if (err && !m) { m = document.createElement('span'); m.className = 'fld__err'; m.id = id; m.textContent = i.type === 'tel' ? 'Вкажіть телефон, щоб ми могли передзвонити' : "Вкажіть ім'я"; i.after(m); }
      if (m) m.hidden = !err;
      if (err) i.setAttribute('aria-describedby', id); else i.removeAttribute('aria-describedby');
    });
    if (bad.length) { bad[0].focus(); return; }
    $('.form__ok', f).hidden = false; $('.form__ok', f).setAttribute('tabindex', '-1'); $('.form__ok', f).focus();
  }));
  $$('[data-need]').forEach(a => a.addEventListener('click', () => { const r = $(`#rozrakhunok input[value="${a.dataset.need}"]`); if (r) r.checked = true; }));

  // фільтри лістингу
  const ff = $('[data-filter]'), grid = $('[data-grid]');
  if (ff && grid) {
    const cards = $$('.pc', grid), count = $('[data-count] b'), sort = $('[data-sort]');
    const apply = () => {
      const v = n => $$(`input[name=${n}]:checked`, ff).map(i => i.value);
      const L = v('len'), T = v('th'), Ln = v('line'); let n = 0;
      cards.forEach(c => { const on = (!L.length || L.includes(c.dataset.len)) && (!T.length || T.includes(c.dataset.th)) && (!Ln.length || Ln.includes(c.dataset.line)); c.hidden = !on; if (on) n++; });
      count.textContent = n;
      const s = sort.value, arr = [...cards];
      if (s !== 'size') arr.sort((a, b) => (s === 'asc' ? 1 : -1) * (a.dataset.price - b.dataset.price));
      arr.forEach(c => grid.appendChild(c));
    };
    ff.addEventListener('change', apply); sort.addEventListener('change', apply);
    ff.addEventListener('reset', () => setTimeout(apply));
    const ob = $('[data-flt-open]'), cb = $('[data-flt-close]');
    if (ob) ob.addEventListener('click', () => { ff.classList.add('on'); cb.focus(); });
    if (cb) cb.addEventListener('click', () => { ff.classList.remove('on'); ob.focus(); });
  }

  // картка товару
  if (window.D4) {
    const D = window.D4; let L = '6', C = 'СП 6 мм Standard';
    const q = new URLSearchParams(location.search);
    if (D[q.get('l')] || $(`[data-len="${q.get('l')}"]`)) L = q.get('l');
    if (q.get('c') && D[L] && D[L][q.get('c')]) C = q.get('c');
    const req = $('[data-req]'), buys = $$('[data-buy]');
    const render = () => {
      const has = !!D[L], p = has ? D[L][C] : null, name = `4×${L} м · ${C}`;
      const ptxt = has ? `${fmt(p)} <small>грн</small>` : '<small>ціна</small> за запитом';
      $('[data-price]').innerHTML = ptxt; $('[data-mprice]').innerHTML = ptxt;
      const qp = $('[data-qprice]'), qs = $('[data-qsel]'); if (qp) qp.innerHTML = ptxt; if (qs) qs.textContent = name;
      buys.forEach(b => b.hidden = !has); if (req) req.hidden = has;
      const sz = $('#rozrakhunok input[name=size]'); if (sz && (!sz.value || sz.dataset.auto)) { sz.value = `Дніпро-4, 4×${L} м, ${C}`; sz.dataset.auto = '1'; }
      $('[data-sel]').textContent = name; $('[data-msel]').textContent = name; $('[data-title-size]').textContent = `4×${L} м`;
      $('[data-len-cell]').textContent = `${L}000 мм`; $('[data-cov-cell]').textContent = C;
      $$('[data-len]').forEach(b => b.setAttribute('aria-pressed', b.dataset.len === L));
      $$('[data-cov]').forEach(b => { b.setAttribute('aria-pressed', b.dataset.cov === C); $('[data-cov-price]', b).textContent = has ? fmt(D[L][b.dataset.cov]) + ' грн' : 'за запитом'; });
    };
    $$('[data-len]').forEach(b => b.addEventListener('click', () => { L = b.dataset.len; render(); }));
    $$('[data-cov]').forEach(b => b.addEventListener('click', () => { C = b.dataset.cov; render(); }));
    render();
    const main = $('[data-gal-main]');
    $$('.gal__th button').forEach(b => b.addEventListener('click', () => { if (main.getAttribute('src') !== b.dataset.src) { main.classList.add('is-swap'); setTimeout(() => { main.src = b.dataset.src; main.onload = () => main.classList.remove('is-swap'); if (main.complete) main.classList.remove('is-swap'); }, 160); }$$('.gal__th button').forEach(x => x.setAttribute('aria-current', x === b)); }));
    document.body.classList.add('has-mbar');
    // мобільна панель з'являється лише коли блок ціни пішов з екрана вгору
    const mbar = $('.mbar'), box = $('.bb__price');
    if (mbar && box) { let raf = 0; const upd = () => { raf = 0; mbar.classList.toggle('is-on', box.getBoundingClientRect().bottom < 0); }; addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true }); upd(); }
  }

  // конструктор теплиці: схема в косокутній проєкції, перемальовується з кожним вибором
  const cfg = $('[data-cfg]');
  if (cfg && window.CFG) {
    const M = window.CFG.models, D = window.CFG.d4, svg = $('[data-cfg-svg]', cfg), f = $('[data-cfg-form]', cfg);
    const lenIn = $('[data-cfg-len]', cfg), lout = $('[data-cfg-lout]', cfg);
    const num = v => String(v).replace('.', ',');
    let m = M.find(x => x.id === 'd4'), L = 6, th = 6;
    const covName = () => `СП ${th} мм${m.film ? ' + плівка' : ''}`;
    const chip = (name, val, label, on) => `<label class="chip"><input type="radio" name="${name}" value="${val}"${on ? ' checked' : ''}><span>${label}</span></label>`;
    const fillModels = () => {
      const w = $('input[name=cfg-w]:checked', f).value, list = M.filter(x => x.w === w);
      if (!list.includes(m)) m = list[0];
      $('[data-cfg-models]', cfg).innerHTML = list.map(x => chip('cfg-m', x.id, `«${x.name}» <small>труба ${x.pipe}</small>`, x === m)).join('');
      fillRest();
    };
    const fillRest = () => {
      if (!m.lens.includes(L)) L = m.lens.reduce((a, b) => Math.abs(b - L) < Math.abs(a - L) ? b : a);
      if (!m.th.includes(th)) th = m.th.includes(6) ? 6 : m.th[0];
      lenIn.max = m.lens.length - 1; lenIn.value = m.lens.indexOf(L);
      $('[data-cfg-ticks]', cfg).innerHTML = m.lens.map(x => `<span>${x}</span>`).join('');
      $('[data-cfg-covs]', cfg).innerHTML = m.th.map(t => chip('cfg-c', t, `СП ${t} мм${m.film ? ' + плівка' : ''}`, t === th)).join('');
      render();
    };
    const fmtp = n => fmt(n) + ' <small>грн</small>';
    const render = () => {
      lout.textContent = `${L} м`; lenIn.setAttribute('aria-valuetext', `${L} метрів`);
      $('[data-cfg-name]', cfg).textContent = `«${m.name}» ${num(m.wn)}×${L} м`;
      $('[data-cfg-spec]', cfg).innerHTML = [`ширина <b>${num(m.wn)} м</b>`, `висота <b>${num(m.h)} м</b>`, `труба <b>${m.pipe}</b>`, `<b>${covName()}</b>`].map(s => `<span>${s}</span>`).join('');
      const exact = m.id === 'd4' && D[L];
      if (exact) {
        $('[data-cfg-price]', cfg).innerHTML = fmtp(D[L][`СП ${th} мм Standard`]);
        $('[data-cfg-sub]', cfg).textContent = `СП ${th} мм Standard. Premium: ${fmt(D[L][`СП ${th} мм Premium`])} грн`;
      } else {
        $('[data-cfg-price]', cfg).innerHTML = '<small>від</small> ' + fmtp(m.frm);
        $('[data-cfg-sub]', cfg).textContent = `Ціна «від» - за найменшу довжину. Точну ціну для ${num(m.wn)}×${L} м назве менеджер.`;
      }
      const go = $('[data-cfg-go]', cfg);
      go.href = m.id === 'd4' ? `teplytsia-dnipro-4.html?l=${L}${D[L] ? '&c=' + encodeURIComponent(`СП ${th} мм Standard`) : ''}` : m.href;
      sync(); draw();
    };
    // плитки ширин на фото: обрана ширина підсвічена, заголовок панелі оновлюється
    const sync = () => {
      const w = $('input[name=cfg-w]:checked', f).value, wt = $('[data-cfg-wtitle]', cfg);
      if (wt) wt.textContent = `Ширина ${w} м`;
      $$('[data-ght]', cfg).forEach(b => { const on = b.dataset.ght === w; b.setAttribute('aria-pressed', on); b.closest('.ght').classList.toggle('is-on', on); });
    };
    $$('[data-ght]', cfg).forEach(b => b.addEventListener('click', () => {
      const r = $(`input[name=cfg-w][value="${b.dataset.ght}"]`, f); if (!r) return;
      r.checked = true; fillModels();
      if (matchMedia('(max-width:1023px)').matches) $('#cfg-panel').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    }));
    const KX = .6, KY = .32, mq = matchMedia('(max-width:759px)');
    const draw = () => {
      if (!svg) return;
      const W = mq.matches ? 480 : 900, H = mq.matches ? 380 : 520;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const w = m.wn, h = m.h, n = 24, LP = mq.matches ? 80 : 110, M = 1.2;
      const s = Math.min((W - 60 - LP) / (w + L * KX + 2 * M), (H - 120) / (h + L * KY + M * KY + .6), 130);
      const ox = 30 + LP + M * s, oy = H - 70;
      const P = (x, z, d) => [+(ox + (x + d * KX) * s).toFixed(1), +(oy - (z + d * KY) * s).toFixed(1)];
      const arc = t => [w / 2 - w / 2 * Math.cos(t), h * Math.pow(Math.sin(t), .6)];
      const ts = Array.from({ length: n + 1 }, (_, i) => Math.PI * i / n);
      const J = ps => ps.map(q => q.join(',')).join(' ');
      const pl = (c, ps, st = '') => `<polyline class="${c}" points="${J(ps)}"${st}/>`;
      const pg = (c, ps, st = '') => `<polygon class="${c}" points="${J(ps)}"${st}/>`;
      const film = m.film, op = (.22 + th * .028).toFixed(3);
      let g = `<defs><linearGradient id="cg-grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C6E0A2"/><stop offset="1" stop-color="#93C26C"/></linearGradient>
        <linearGradient id="cg-skin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#EAF5FF"/><stop offset=".55" stop-color="#BFDDF7"/><stop offset="1" stop-color="#93BFE6"/></linearGradient>
        <linearGradient id="cg-film" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E4EBF2"/></linearGradient>
        <linearGradient id="cg-pipe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B9C3CF"/><stop offset="1" stop-color="#6E7B8B"/></linearGradient>
        <filter id="cg-blur"><feGaussianBlur stdDeviation="5"/></filter></defs>`;
      // ділянка й тінь
      g += pg('c-ground', [P(-M, 0, -M), P(w + M, 0, -M), P(w + M, 0, L + M), P(-M, 0, L + M)]);
      g += pg('c-ground-e', [P(-M, 0, -M), P(w + M, 0, -M), P(w + M, -.25, -M), P(-M, -.25, -M)]);
      g += pg('c-ground-e2', [P(w + M, 0, -M), P(w + M, 0, L + M), P(w + M, -.25, L + M), P(w + M, -.25, -M)]);
      g += pg('c-shadow2', [P(.3, 0, .2), P(w + .9, 0, .2), P(w + .9, 0, L + .4), P(.3, 0, L + .4)], ' filter="url(#cg-blur)"');
      // брус по периметру
      g += pg('c-base', [P(0, 0, 0), P(w, 0, 0), P(w, 0, L), P(0, 0, L)]) + pg('c-floor', [P(.12, .01, .12), P(w - .12, .01, .12), P(w - .12, .01, L - .12), P(.12, .01, L - .12)]);
      // грядки з рослинами всередині
      const bw = Math.min(1, w * .26);
      [[.25, .25 + bw], [w - .25 - bw, w - .25]].forEach(([a, b]) => {
        g += pg('c-bed-s', [P(a, 0, .4), P(b, 0, .4), P(b, .22, .4), P(a, .22, .4)]) + pg('c-bed', [P(a, .22, .4), P(b, .22, .4), P(b, .22, L - .4), P(a, .22, L - .4)]);
        for (let d = .8; d < L - .5; d += .55) { const [px, py] = P((a + b) / 2, .5, d); g += `<circle class="c-plant" cx="${px}" cy="${py}" r="${(s * .17).toFixed(1)}"/><circle class="c-plant-l" cx="${px - s * .05}" cy="${py - s * .06}" r="${(s * .08).toFixed(1)}"/>`; }
      });
      // задній торець
      g += pg('c-end-b', ts.map(t => P(...arc(t), L)));
      g += pl('c-rib', ts.map(t => P(...arc(t), L)));
      // покриття: сегменти з градієнтом і канали стільникового листа
      for (let i = 0; i < n; i++) { const a = arc(ts[i]), b = arc(ts[i + 1]); g += pg(film ? 'c-film' : 'c-skin', [P(...a, 0), P(...b, 0), P(...b, L), P(...a, L)], ` style="fill-opacity:${film ? .62 : op}"`); }
      if (!film) for (let d = .25; d < L; d += .25) g += pl('c-chan', ts.map(t => P(...arc(t), d)));
      // дуги каркаса кожен метр і поздовжні зв'язки
      for (let d = 1; d < L; d++) g += pl('c-rib', ts.map(t => P(...arc(t), d)));
      [4, 8, 12, 16, 20].forEach(i => g += pl('c-long', [P(...arc(ts[i]), 0), P(...arc(ts[i]), L)]));
      g += pl('c-long', [P(0, 0, 0), P(0, 0, L)]) + pl('c-long', [P(w, 0, 0), P(w, 0, L)]);
      // кватирки на даху з боку, видимому глядачу
      for (let d = 1.5; d < L - 1; d += 4) { const a = arc(ts[16]), b = arc(ts[19]); g += pg('c-vent', [P(...a, d), P(...b, d), P(...b, d + .9), P(...a, d + .9)]); }
      // передній торець: обшивка, рама, двері, кватирка
      g += pg(film ? 'c-film c-end' : 'c-skin c-end', ts.map(t => P(...arc(t), 0)), ` style="fill-opacity:${film ? .7 : (+op + .12).toFixed(2)}"`);
      const dw = Math.min(.9, w * .28), dh = Math.min(1.85, h - .4), dx = w / 2 - dw / 2;
      g += pg('c-door', [P(dx, 0, 0), P(dx + dw, 0, 0), P(dx + dw, dh, 0), P(dx, dh, 0)]);
      g += pl('c-frame', [P(dx, 0, 0), P(dx, dh, 0), P(dx + dw, dh, 0), P(dx + dw, 0, 0)]) + pl('c-frame-t', [P(dx, dh / 2, 0), P(dx + dw, dh / 2, 0)]);
      const [hx, hy] = P(dx + dw - .12, dh * .48, 0); g += `<rect class="c-handle" x="${hx - 2}" y="${hy - 7}" width="4" height="14" rx="2"/>`;
      const vw = Math.min(.8, w * .24), vz = dh + .12, vh = Math.min(.45, h - dh - .25);
      if (vh > .15) { g += pg('c-door', [P(w / 2 - vw / 2, vz, 0), P(w / 2 + vw / 2, vz, 0), P(w / 2 + vw / 2, vz + vh, 0), P(w / 2 - vw / 2, vz + vh, 0)]); g += pl('c-frame', [P(w / 2 - vw / 2, vz, 0), P(w / 2 - vw / 2, vz + vh, 0), P(w / 2 + vw / 2, vz + vh, 0), P(w / 2 + vw / 2, vz, 0), P(w / 2 - vw / 2, vz, 0)]); }
      g += pl('c-rib c-rib--front', ts.map(t => P(...arc(t), 0)));
      g += pl('c-frame', [P(dx, dh, 0), P(dx, arc(ts[8])[1] * .98, 0)]) + pl('c-frame', [P(dx + dw, dh, 0), P(dx + dw, arc(ts[16])[1] * .98, 0)]);
      // розміри
      const dim = (a, b, lab, side) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
        return pl('c-dim', [a, b]) + `<circle class="c-dot" cx="${a[0]}" cy="${a[1]}" r="3.5"/><circle class="c-dot" cx="${b[0]}" cy="${b[1]}" r="3.5"/><text class="c-lab" x="${mx}" y="${my}" dx="${side[0]}" dy="${side[1]}" text-anchor="${side[2]}">${lab}</text>`; };
      g += dim(P(0, -.55, 0), P(w, -.55, 0), `${num(w)} м`, [0, 24, 'middle']);
      g += dim(P(w + .5, 0, 0), P(w + .5, 0, L), `${L} м`, [14, 20, 'start']);
      g += dim(P(-.45, 0, 0), P(-.45, h, 0), `${num(h)} м`, [-12, 4, 'end']);
      // людина 1,75 м
      const u = s, [fx, fy] = P(-.9, 0, -.4).map(Number), fx2 = Math.max(22, ox - LP - M * s + 10);
      g += `<ellipse class="c-shadow" cx="${fx2 + u * .25}" cy="${fy + 3}" rx="${(u * .32).toFixed(1)}" ry="${(u * .08).toFixed(1)}"/>`;
      g += `<g class="c-man" transform="translate(${fx2} ${fy})"><circle class="c-man-h" cx="0" cy="${-1.62 * u}" r="${.115 * u}"/><path class="c-man-b" d="M${-.17 * u} ${-1.42 * u} h${.34 * u} l${.05 * u} ${.62 * u} h${-.44 * u} z"/><path class="c-man-l" d="M${-.1 * u} ${-.8 * u} L${-.12 * u} 0 M${.1 * u} ${-.8 * u} L${.12 * u} 0"/></g>`;
      g += `<text class="c-cap" x="${fx2}" y="${fy + 22}" text-anchor="middle">1,75 м</text>`;
      svg.innerHTML = g;
      $('[data-cfg-cap]', cfg).textContent = `Схема теплиці «${m.name}»: ширина ${num(w)} м, довжина ${L} м, висота ${num(h)} м, покриття ${covName()}`;
    };
    mq.addEventListener('change', draw);
    f.addEventListener('change', e => {
      const t = e.target;
      if (t.name === 'cfg-w') fillModels();
      else if (t.name === 'cfg-m') { m = M.find(x => x.id === t.value); fillRest(); }
      else if (t.name === 'cfg-c') { th = +t.value; render(); }
    });
    lenIn.addEventListener('input', () => { L = m.lens[+lenIn.value]; render(); });
    $('[data-cfg-calc]', cfg).addEventListener('click', () => {
      const sz = $('#rozrakhunok input[name=size]'), r = $('#rozrakhunok input[value=tep]');
      if (sz) sz.value = `«${m.name}», ${num(m.wn)}×${L} м, ${covName()}`; if (r) r.checked = true;
    });
    fillModels();
  }

  // полікарбонат під задачу: підпис на фото розкривається в картку, одна відкрита за раз
  const ug = $('[data-uses]');
  if (ug) {
    const btns = $$('[data-ub]', ug);
    const toggle = (b, open) => { b.setAttribute('aria-expanded', open); $('#' + b.getAttribute('aria-controls')).hidden = !open; b.closest('.ub').classList.toggle('is-open', open); };
    btns.forEach(b => b.addEventListener('click', () => { const open = b.getAttribute('aria-expanded') !== 'true'; btns.forEach(x => x !== b && toggle(x, false)); toggle(b, open); }));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') btns.forEach(b => { if (b.getAttribute('aria-expanded') === 'true') { toggle(b, false); b.focus(); } }); });
  }

  // сцена подвір'я: клік по підпису чи об'єкту підсвічує полікарбонат і показує картку
  const yd = $('[data-yard]');
  if (yd) {
    const set = k => {
      yd.classList.add('has-on');
      $$('.y-g[data-y]', yd).forEach(g => g.classList.toggle('is-on', g.dataset.y === k));
      $$('.yp', yd).forEach(b => { const on = b.dataset.yGo === k; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
      $$('.yt', yd).forEach(b => b.setAttribute('aria-pressed', b.dataset.yGo === k));
      $$('[data-y-card]', yd).forEach(c => c.hidden = c.dataset.yCard !== k);
      const st = $('.yard__stage', yd), pl = $(`.yp[data-y-go="${k}"]`, yd);
      if (st && pl && st.scrollWidth > st.clientWidth) st.scrollTo({ left: Math.max(0, pl.offsetLeft - st.clientWidth / 2), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    };
    yd.addEventListener('click', e => { const b = e.target.closest('[data-y-go]'); if (b) return set(b.dataset.yGo); const g = e.target.closest('.y-g[data-y]'); if (g) set(g.dataset.y); });
    const hov = k => $$('.y-g[data-y]', yd).forEach(g => g.classList.toggle('is-hover', g.dataset.y === k));
    $$('.yp', yd).forEach(b => { b.addEventListener('mouseenter', () => hov(b.dataset.yGo)); b.addEventListener('mouseleave', () => hov(null)); });
    $$('.y-g[data-y]', yd).forEach(g => { g.addEventListener('mouseenter', () => hov(g.dataset.y)); g.addEventListener('mouseleave', () => hov(null)); });
    set($('.yp', yd).dataset.yGo);
  }

  // перемикач кольорів: стримані (за замовчуванням) або яскраві кольори прапора; вибір запам'ятовується
  const toneBtns = $$('[data-tone-toggle]');
  const applyTone = t => {
    document.documentElement.dataset.tone = t;
    toneBtns.forEach(b => { b.setAttribute('aria-pressed', t === 'bright'); const l = $('[data-tone-label]', b); if (l) l.textContent = t === 'bright' ? 'Яскраві кольори' : 'Стримані кольори'; });
    try { localStorage.setItem('ct-tone', t); } catch (e) {}
  };
  toneBtns.forEach(b => b.addEventListener('click', () => applyTone(document.documentElement.dataset.tone === 'bright' ? 'calm' : 'bright')));
  applyTone(document.documentElement.dataset.tone || 'calm');

  // поява блоків і заголовків під час гортання; без руху, якщо користувач його вимкнув
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!still && 'IntersectionObserver' in window) {
    const split = el => {
      [...el.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) frag.append(t); else { const s = document.createElement('span'); s.className = 'w'; s.textContent = t; frag.append(s); } });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !n.matches('svg,br')) split(n);
      });
      $$('.w', el).forEach((w, i) => w.style.setProperty('--i', i));
    };
    $$('.sec__hd h2, .hero h1, .phead h1, .ahero h1').forEach(h => { split(h); h.classList.add('rv-t'); });
    const items = $$('.sec__hd, .cat, .ght, .ub, .model, .pc, .dlv__c, .step, .brand, .dir, .pt, .facts li, .ticket, .faq details, .eq, .cfg__panel');
    items.forEach(el => {
      const sib = [...el.parentElement.children].filter(x => items.includes(x));
      el.style.setProperty('--d', Math.min(sib.indexOf(el), 6) * 70 + 'ms'); el.classList.add('rv');
    });
    document.documentElement.classList.add('js-rv');
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    [...items, ...$$('.rv-t')].forEach(el => io.observe(el));
  }

})();

/* Висота шапки для повноекранного банера */
(() => {
  const h = document.querySelector('.hdr'); if (!h || !document.querySelector('.hero--full')) return;
  const set = () => document.documentElement.style.setProperty('--hdr-h', h.offsetHeight + 'px');
  set(); addEventListener('resize', set, { passive: true });
})();

/* Мобільна карусель фото в банері: автогортання + свайп */
(() => {
  const t = document.querySelector('[data-hx]'), dots = document.querySelector('[data-hx-dots]'); if (!t || !dots) return;
  const mq = matchMedia('(max-width:759px)'), rm = matchMedia('(prefers-reduced-motion: reduce)');
  const slides = () => [...t.children].sort((a, b) => a.offsetLeft - b.offsetLeft);
  const btns = [...dots.children];
  let i = 0, timer = 0, hold = 0, vis = true;
  const cur = () => Math.round(t.scrollLeft / t.clientWidth);
  const mark = () => { i = cur(); btns.forEach((b, k) => b.setAttribute('aria-current', k === i ? 'true' : 'false')); };
  const go = k => { const s = slides(); i = (k + s.length) % s.length; t.scrollTo({ left: s[i].offsetLeft, behavior: rm.matches ? 'auto' : 'smooth' }); };
  const stop = () => { clearInterval(timer); timer = 0; };
  const start = () => { stop(); if (!mq.matches || rm.matches || !vis || Date.now() < hold) return; timer = setInterval(() => go(cur() + 1), 4500); };
  const pause = () => { hold = Date.now() + 8000; stop(); setTimeout(start, 8100); };
  t.addEventListener('scroll', () => requestAnimationFrame(mark), { passive: true });
  ['pointerdown', 'touchstart', 'wheel'].forEach(e => t.addEventListener(e, pause, { passive: true }));
  btns.forEach((b, k) => b.addEventListener('click', () => { pause(); go(k); }));
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; vis ? start() : stop(); }).observe(t);
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  mq.addEventListener('change', start); start();
})();

/* Масштаб підписів на сцені подвір'я разом зі сценою */
(() => {
  const inn = document.querySelector('.yard__in'); if (!inn || !window.ResizeObserver) return;
  const BASE = 968;
  new ResizeObserver(() => { const w = inn.clientWidth; inn.style.setProperty('--ys', innerWidth > 1180 ? Math.max(.72, Math.min(1, w / BASE)).toFixed(3) : 1); }).observe(inn);
})();
