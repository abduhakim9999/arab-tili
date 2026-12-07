/* Таржима кўриниши: «Сўзма-сўз» / «Маъноси» / «Синхрон» (07.12.2026, sinov — 98-dars).
   Qoida: docs/qoidalar/tarjima.md 4; texnika: docs/texnik/26-tarjima-korinish.md.
   Ma'lumot: TR (ustoz tarjimasi), window.SX (sinxron bo'laklar) va window.SZ (har so'zning shu matndagi bitta ma'nosi) — src/build/sinxron/N.json;
   SZ yo'q so'zda — D ning 4-maydoni (lug'at ma'nosi). */
(function () {
  var tx = document.getElementById('tx');
  if (!tx || typeof D == 'undefined' || typeof TR == 'undefined') return;
  var SX = window.SX || {}, SZ = window.SZ || {}, K = 'tj-tur', tur = 'mano';
  try { tur = localStorage.getItem(K) || 'mano' } catch (e) { }
  if (['sz', 'mano', 'sx'].indexOf(tur) < 0) tur = 'mano';

  var st = document.createElement('style');
  st.textContent =
    '#tt{position:relative;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}' +
    '#tt .tj-l{position:absolute;top:-6px;left:50%;transform:translateX(-50%);padding:0 5px;border-radius:6px;background:var(--bg);color:var(--hl);font:600 10px/13px system-ui,-apple-system,sans-serif;white-space:nowrap;pointer-events:none}' +
    '#tt .tj-v{display:inline-block;margin:-9px -4px -9px 2px;padding:9px 6px;color:var(--mu);font-size:12px}' +
    '.tjp{position:fixed;z-index:60;min-width:170px;padding:6px;border:1px solid var(--bd);border-radius:12px;background:var(--cd);box-shadow:0 8px 24px rgba(0,0,0,.18)}' +
    '.tjp button{display:flex;align-items:center;gap:8px;width:100%;min-height:42px;padding:0 10px;border:0;border-radius:8px;background:none;color:var(--tx);font:inherit;font-size:15px;text-align:left;cursor:pointer}' +
    '.tjp button.on{color:var(--ac);font-weight:600;background:rgba(15,118,110,.1)}' +
    '.tjp button i{flex:0 0 14px;font-style:normal}' +
    '.tjp .tj-n{flex:0 0 20px;height:20px;border-radius:999px;background:var(--bd);color:var(--mu);font:600 11px/20px system-ui,-apple-system,sans-serif;text-align:center}' +
    '.tjp button.on .tj-n{background:var(--ac);color:var(--cd)}' +
    '#tx.tj-sz .tr,#tx.tj-sx .ln.tj-bor .tr{display:none}' +
    '.sz{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:8px;padding-top:8px;border-top:1px dashed var(--bd);direction:rtl}' +
    '.sz-w{display:flex;flex-direction:column;align-items:center;gap:1px;max-width:48%;padding:5px 9px 7px;border:1px solid var(--bd);border-radius:10px;background:none;font:inherit;color:var(--tx);cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.sz-a{font-family:var(--tj-af,inherit);font-size:calc(var(--fs,22px) * .8);line-height:1.55;direction:rtl}' +
    '.sz-g{font-size:12.5px;line-height:1.3;color:var(--mu);text-align:center;direction:ltr;unicode-bidi:isolate}' +
    '.sz-w.on,.sx-r.on{background:rgba(234,88,12,.13);border-color:rgba(234,88,12,.45)}' +
    '.sx{display:flex;flex-direction:column;margin-top:8px;padding-top:2px;border-top:1px dashed var(--bd)}' +
    '.sx-r{display:flex;gap:10px;align-items:flex-start;width:100%;padding:8px 6px;border:0;border-radius:10px;background:none;font:inherit;color:var(--tx);text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.sx-r+.sx-r{border-top:1px solid var(--bd);border-radius:0}' +
    '.sx-r.on{border-radius:10px}' +
    '.sx-n{flex:0 0 22px;height:22px;margin-top:2px;border-radius:999px;background:var(--bd);color:var(--mu);font:600 12px/22px system-ui,-apple-system,sans-serif;text-align:center}' +
    '.sx-m{flex:1;min-width:0}' +
    '.sx-u{font-size:calc(var(--fs,22px) * .68);line-height:1.5;font-weight:500}' +
    '.sx-v{margin-top:2px;font-size:12px;line-height:1.35;color:var(--mu)}' +
    /* bog'lovchi — faqat qalin (07.12.2026: rangli fon tarkib ranglari bilan adashmasin, «→ «чунки»» takrori olindi; ostida — arabcha harfi) */
    '.sx-b{font-weight:800}' +
    '.sx-h{font-family:var(--tj-af,inherit);font-size:1.25em;line-height:1;color:var(--tx);unicode-bidi:isolate}' +
    '.sx-q{color:var(--mu);font-weight:500}' +
    '.sx-i{color:var(--mu);font-weight:500;font-style:italic}' +
    '#tx.hidetr .sz:not(.rev) .sz-g,#tx.hidetr .sx:not(.rev) .sx-u{filter:blur(5px);user-select:none}';
  document.head.appendChild(st);

  /* «Таржима» tugmasi (07.12.2026, foydalanuvchi): oddiy bosish — yoqish/o'chirish (avvalgidek);
     bosib turish yoki «▾» — tur ro'yxati; tepasida qizil yozuv — hozirgi tur */
  /* tartib — o'rganish yo'li (07.12.2026, foydalanuvchi: «birinchi so'zma-so'z, keyin sinxron, oxirida to'liq tarjima») */
  var TUR = [['sz', 'Сўзма-сўз'], ['sx', 'Синхрон'], ['mano', 'Маъноси']];
  function nomi(t) { for (var i = 0; i < TUR.length; i++) if (TUR[i][0] == t) return TUR[i][1]; return '' }
  var tt = document.getElementById('tt'), lab = null, pop = null;
  if (tt) {
    tt.insertAdjacentHTML('beforeend', '<span class="tj-v" aria-label="Таржима тури">▾</span><span class="tj-l"></span>');
    lab = tt.querySelector('.tj-l');
    tt.onclick = null; tt.removeAttribute('onclick');
    var tm = null, lp = false, x0 = 0, y0 = 0;
    var bekor = function () { if (tm) { clearTimeout(tm); tm = null } };
    tt.addEventListener('pointerdown', function (e) { lp = false; x0 = e.clientX; y0 = e.clientY; bekor(); tm = setTimeout(function () { tm = null; lp = true; och() }, 450) });
    tt.addEventListener('pointermove', function (e) { if (tm && (Math.abs(e.clientX - x0) > 10 || Math.abs(e.clientY - y0) > 10)) bekor() });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { tt.addEventListener(n, bekor) });
    tt.addEventListener('contextmenu', function (e) { e.preventDefault() });
    tt.addEventListener('click', function (e) {
      if (lp) { lp = false; return }
      if (e.target.closest('.tj-v')) { pop ? yop() : och(); return }
      yop(); window.ttr();
    });
  }
  function och() {
    yop();
    pop = document.createElement('div'); pop.className = 'tjp'; pop.setAttribute('role', 'menu');
    TUR.forEach(function (b) {
      var e = document.createElement('button'); e.type = 'button'; e.setAttribute('role', 'menuitem');
      e.className = b[0] == tur ? 'on' : '';
      e.innerHTML = '<i>' + (b[0] == tur ? '✓' : '') + '</i><b class="tj-n">' + (TUR.indexOf(b) + 1) + '</b>' + b[1];
      e.onclick = function (ev) { ev.stopPropagation(); yop(); if (typeof hidetr != 'undefined' && hidetr) window.ttr(); qoy(b[0]) };
      pop.appendChild(e);
    });
    document.body.appendChild(pop);
    /* tugma pastda tursa (pastki panel) — ro'yxat tepaga ochiladi (07.12.2026, foydalanuvchi skrinshoti) */
    var r = tt.getBoundingClientRect(), w = pop.offsetWidth, ph = pop.offsetHeight;
    var tepa = r.top + r.height / 2 > window.innerHeight / 2;
    pop.style.top = Math.round(tepa ? Math.max(8, r.top - ph - 10) : r.bottom + 6) + 'px';
    pop.style.left = Math.round(Math.max(8, Math.min(window.innerWidth - w - 8, r.left + r.width / 2 - w / 2))) + 'px';
  }
  function yop() { if (pop) { pop.remove(); pop = null } }
  document.addEventListener('click', function (e) { if (pop && !e.target.closest('.tjp') && !e.target.closest('#tt')) yop() }, true);
  window.addEventListener('scroll', yop, { passive: true });

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') }
  function matn(s) {
    return esc(s).replace(/\{([^}]*)\}/g, '<b class="sx-b">$1</b>')
      .replace(/\[([^\]]*)\]/g, '<span class="sx-q">[$1]</span>')
      .replace(/\(([^)]*)\)/g, '<span class="sx-i">($1)</span>');
  }
  /* vazifa yozuvi: boshidagi arabcha harf («فَـ · сабаб») arabcha shriftda */
  function vaz(t) { var m = /^([\u0600-\u06FF]+)\s*·\s*(.*)$/.exec(t); return m ? '<span class="sx-h" dir="rtl">' + m[1] + '</span> · ' + esc(m[2]) : esc(t) }
  function soz(k) { var p = k.split('-'); return (D[+p[0]][1].split('/')[+p[1]] || '').split('|') }
  function harakatli() { return typeof show == 'undefined' || show }

  function chiz() {
    [].forEach.call(tx.querySelectorAll('.sz,.sx'), function (e) { e.remove() });
    [].forEach.call(tx.querySelectorAll('.ln.tj-bor'), function (e) { e.classList.remove('tj-bor') });
    var s0 = tx.querySelector('.ws span[data-i]');
    if (s0) tx.style.setProperty('--tj-af', getComputedStyle(s0).fontFamily);
    tx.classList.toggle('tj-sz', tur == 'sz');
    tx.classList.toggle('tj-sx', tur == 'sx');
    if (lab) lab.textContent = nomi(tur);
    if (tur == 'sz') {
      var s0 = tx.querySelector('.ws span[data-i]');
      [].forEach.call(tx.querySelectorAll('.ck'), function (ck) {
        var sp = ck.querySelectorAll('.ws span[data-i]'); if (!sp.length) return;
        var h = '<div class="sz">';
        /* SZ da «+» — jar harfi: keyingi so'z bilan bitta karta («فِي نَجَاحِي» — «муваффақиятимга»; 07.12.2026) */
        var qol = '', qk = [];
        [].forEach.call(sp, function (s) {
          var k = s.getAttribute('data-i'), p = k.split('-'), f = soz(k), v = (f[0] || '').split('~')[0], g = SZ[p[0]] && SZ[p[0]][+p[1]] != null ? SZ[p[0]][+p[1]] : (f[3] || '').replace(/^!/, '');
          var a = harakatli() ? v : plain(v);
          if (g == '+') { qol += a + ' '; qk.push(k); return }
          qk.push(k);
          h += '<button type="button" class="sz-w" data-k="' + qk.join(',') + '"><span class="sz-a">' + qol + a + '</span><span class="sz-g">' + esc(g) + '</span></button>';
          qol = ''; qk = [];
        });
        if (qol) h += '<button type="button" class="sz-w" data-k="' + qk.join(',') + '"><span class="sz-a">' + qol + '</span><span class="sz-g"></span></button>';
        ck.insertAdjacentHTML('beforeend', h + '</div>');
      });
    } else if (tur == 'sx') {
      [].forEach.call(tx.querySelectorAll('.ln'), function (ln, i) {
        var bl = SX[i]; if (!bl) return;
        ln.classList.add('tj-bor');
        var h = '<div class="sx">';
        bl.forEach(function (r, n) {
          h += '<button type="button" class="sx-r" data-l="' + i + '" data-w="' + r[0].join(',') + '"><span class="sx-n">' + (n + 1) + '</span><span class="sx-m"><span class="sx-u" style="display:block">' + matn(r[1]) + '</span><span class="sx-v" style="display:block">' + vaz(r[2]) + '</span></span></button>';
        });
        ln.insertAdjacentHTML('beforeend', h + '</div>');
      });
    }
    if (window.T3 && T3.relayout) requestAnimationFrame(T3.relayout);
  }
  function qoy(t) {
    tur = t; try { localStorage.setItem(K, t) } catch (e) { }
    [].forEach.call(document.querySelectorAll('.ws span.on,.ts.on'), function (x) { x.classList.remove('on') });
    chiz();
  }

  tx.addEventListener('click', function (ev) {
    var b = ev.target.closest('.sz-w,.sx-r'); if (!b) return;
    var blk = b.parentNode;
    if (tx.classList.contains('hidetr') && !blk.classList.contains('rev')) { blk.classList.add('rev'); return }
    var on = b.classList.contains('on');
    [].forEach.call(tx.querySelectorAll('.sz-w.on,.sx-r.on'), function (x) { x.classList.remove('on') });
    if (on) { [].forEach.call(document.querySelectorAll('.ws span.on,.ts.on'), function (x) { x.classList.remove('on') }); return }
    b.classList.add('on');
    if (b.classList.contains('sz-w')) { var ks = b.getAttribute('data-k').split(','); hl(+ks[0].split('-')[0], ks.map(function (k) { return +k.split('-')[1] })) }
    else hl(+b.getAttribute('data-l'), b.getAttribute('data-w').split(',').map(Number));
  });

  function wrap(n, f) { var o = window[n]; if (typeof o != 'function') return; window[n] = function () { var r = o.apply(this, arguments); f(); return r } }
  wrap('build', chiz);
  wrap('ttr', function () { [].forEach.call(tx.querySelectorAll('.sz.rev,.sx.rev'), function (x) { x.classList.remove('rev') }) });
  chiz();
})();
