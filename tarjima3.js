/* Таржима кўриниши: «Сўзма-сўз» / «Маъноси» / «Синхрон» (07.12.2026, sinov — 98-dars).
   Qoida: docs/qoidalar/tarjima.md 4; texnika: docs/texnik/26-tarjima-korinish.md.
   Ma'lumot: D (so'z ma'nosi — 4-maydon), TR (ustoz tarjimasi), window.SX (sinxron bo'laklar, src/build/sinxron/N.json). */
(function () {
  var tx = document.getElementById('tx');
  if (!tx || typeof D == 'undefined' || typeof TR == 'undefined') return;
  var SX = window.SX || {}, K = 'tj-tur', tur = 'mano';
  try { tur = localStorage.getItem(K) || 'mano' } catch (e) { }
  if (['sz', 'mano', 'sx'].indexOf(tur) < 0) tur = 'mano';

  var st = document.createElement('style');
  st.textContent =
    '.tjm{display:flex;gap:4px;padding:4px;margin:0 0 10px;background:var(--bd);border-radius:12px}' +
    '.tjm button{flex:1;min-height:40px;border:0;border-radius:9px;background:transparent;color:var(--mu);font:inherit;font-size:13.5px;font-weight:500;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.tjm button.on{background:var(--cd);color:var(--ac);font-weight:600;box-shadow:0 1px 3px rgba(0,0,0,.12)}' +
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
    '.sx-u{font-size:calc(var(--fs,22px) * .68);line-height:1.5;font-weight:600}' +
    '.sx-v{margin-top:2px;font-size:12px;line-height:1.35;color:var(--mu)}' +
    '.sx-b{color:var(--ac);background:rgba(15,118,110,.13);border-radius:6px;padding:0 4px}' +
    '.sx-q{color:var(--mu);font-weight:500}' +
    '.sx-i{color:var(--mu);font-weight:500;font-style:italic}' +
    '#tx.hidetr .sz:not(.rev) .sz-g,#tx.hidetr .sx:not(.rev) .sx-u{filter:blur(5px);user-select:none}';
  document.head.appendChild(st);

  /* tugmalar — «Ҳаракат / Таржима / Таркиб» qatori ostida */
  var box = document.createElement('div');
  box.className = 'tjm';
  [['sz', 'Сўзма-сўз'], ['mano', 'Маъноси'], ['sx', 'Синхрон']].forEach(function (b) {
    var e = document.createElement('button'); e.type = 'button'; e.setAttribute('data-t', b[0]); e.textContent = b[1];
    e.onclick = function () { qoy(b[0]) }; box.appendChild(e);
  });
  var tt = document.getElementById('tt'), bar = tt && tt.parentNode;
  if (bar && bar.parentNode) bar.parentNode.insertBefore(box, bar.nextSibling); else tx.parentNode.insertBefore(box, tx);

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') }
  function matn(s) {
    return esc(s).replace(/\{([^}]*)\}/g, '<b class="sx-b">$1</b>')
      .replace(/\[([^\]]*)\]/g, '<span class="sx-q">[$1]</span>')
      .replace(/\(([^)]*)\)/g, '<span class="sx-i">($1)</span>');
  }
  function soz(k) { var p = k.split('-'); return (D[+p[0]][1].split('/')[+p[1]] || '').split('|') }
  function harakatli() { return typeof show == 'undefined' || show }

  function chiz() {
    [].forEach.call(tx.querySelectorAll('.sz,.sx'), function (e) { e.remove() });
    [].forEach.call(tx.querySelectorAll('.ln.tj-bor'), function (e) { e.classList.remove('tj-bor') });
    tx.classList.toggle('tj-sz', tur == 'sz');
    tx.classList.toggle('tj-sx', tur == 'sx');
    [].forEach.call(box.children, function (b) { b.classList.toggle('on', b.getAttribute('data-t') == tur) });
    if (tur == 'sz') {
      var s0 = tx.querySelector('.ws span[data-i]');
      if (s0) tx.style.setProperty('--tj-af', getComputedStyle(s0).fontFamily);
      [].forEach.call(tx.querySelectorAll('.ck'), function (ck) {
        var sp = ck.querySelectorAll('.ws span[data-i]'); if (!sp.length) return;
        var h = '<div class="sz">';
        [].forEach.call(sp, function (s) {
          var k = s.getAttribute('data-i'), f = soz(k), v = (f[0] || '').split('~')[0], g = (f[3] || '').replace(/^!/, '');
          h += '<button type="button" class="sz-w" data-k="' + k + '"><span class="sz-a">' + (harakatli() ? v : plain(v)) + '</span><span class="sz-g">' + esc(g) + '</span></button>';
        });
        ck.insertAdjacentHTML('beforeend', h + '</div>');
      });
    } else if (tur == 'sx') {
      [].forEach.call(tx.querySelectorAll('.ln'), function (ln, i) {
        var bl = SX[i]; if (!bl) return;
        ln.classList.add('tj-bor');
        var h = '<div class="sx">';
        bl.forEach(function (r, n) {
          h += '<button type="button" class="sx-r" data-l="' + i + '" data-w="' + r[0].join(',') + '"><span class="sx-n">' + (n + 1) + '</span><span class="sx-m"><span class="sx-u" style="display:block">' + matn(r[1]) + '</span><span class="sx-v" style="display:block">' + esc(r[2]) + '</span></span></button>';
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
    if (b.classList.contains('sz-w')) { var p = b.getAttribute('data-k').split('-'); hl(+p[0], [+p[1]]) }
    else hl(+b.getAttribute('data-l'), b.getAttribute('data-w').split(',').map(Number));
  });

  function wrap(n, f) { var o = window[n]; if (typeof o != 'function') return; window[n] = function () { var r = o.apply(this, arguments); f(); return r } }
  wrap('build', chiz);
  wrap('ttr', function () { [].forEach.call(tx.querySelectorAll('.sz.rev,.sx.rev'), function (x) { x.classList.remove('rev') }) });
  chiz();
})();
