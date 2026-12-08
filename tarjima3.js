/* Таржима кўриниши: «Сўзма-сўз» / «Маъноси» / «Синхрон» (07.12.2026, sinov — 98-dars).
   Qoida: docs/qoidalar/tarjima.md 4; texnika: docs/texnik/26-tarjima-korinish.md.
   Ma'lumot: TR (ustoz tarjimasi), window.SX (sinxron bo'laklar) va window.SZ (har so'zning shu matndagi bitta ma'nosi) — src/build/sinxron/N.json;
   SZ yo'q so'zda — D ning 4-maydoni (lug'at ma'nosi). */
(function () {
  var tx = document.getElementById('tx');
  if (!tx || typeof D == 'undefined' || typeof TR == 'undefined') return;
  var SX = window.SX || {}, SZ = window.SZ || {}, K = 'tj-tur', tur = 'mano';
  try { tur = localStorage.getItem(K) || 'mano' } catch (e) { }
  if (['mano', 'sx'].indexOf(tur) < 0) tur = 'mano';   /* «sz» (Сўзма-сўз) 07.12.2026 dan alohida tur emas — «Таркиб» ichida */

  var st = document.createElement('style');
  st.textContent =
    '#tt{position:relative;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}' +
    '#tt .tj-l{position:absolute;top:-6px;left:50%;transform:translateX(-50%);padding:0 5px;border-radius:6px;background:var(--bg);color:var(--hl);font:600 10px/13px system-ui,-apple-system,sans-serif;white-space:nowrap;pointer-events:none}' +
    '#tt .tj-l:empty{display:none}' +
    '.tjp{position:fixed;z-index:60;min-width:170px;padding:6px;border:1px solid var(--bd);border-radius:12px;background:var(--cd);box-shadow:0 8px 24px rgba(0,0,0,.18)}' +
    '.tjp button{display:flex;align-items:center;gap:8px;width:100%;min-height:42px;padding:0 10px;border:0;border-radius:8px;background:none;color:var(--tx);font:inherit;font-size:15px;text-align:left;cursor:pointer}' +
    '.tjp button.on{color:var(--ac);font-weight:600;background:rgba(15,118,110,.1)}' +
    '.tjp button i{flex:0 0 14px;font-style:normal}' +
    '.tjp .tj-n{flex:0 0 20px;height:20px;border-radius:999px;background:var(--bd);color:var(--mu);font:600 11px/20px system-ui,-apple-system,sans-serif;text-align:center}' +
    '.tjp button.on .tj-n{background:var(--ac);color:var(--cd)}' +
    /* «Синхрон»da bo'laklar ostida to'liq tarjima — kichikroq, xiraroq (07.12.2026, foydalanuvchi: «har bitta sinxronda gapni tagiga ma'nosini qo'ysa» → «Qil»;
       ЎЗ ovozi o'qiydigan matn ekranda tursin, o'zbekcha so'z yonishi ham shunda) */
    '#tx.tj-sx .ln.tj-bor .tr{font-size:calc(var(--fs,22px) * .6);opacity:.8}' +
    /* so'zma-so'z ma'no — «Таркиб» ichida (07.12.2026, foydalanuvchi: «so'zma-so'z tarjimani tarkibni ichiga tiqib qo'ysak … tarjima yoqilgan paytda»):
       «Таркиб» + «Таржима» yoqiq — har so'z tagida: arabcha → ma'no (.tjg) → vazifa (data-s) */
    '.ws span[data-i]>.tjg{display:none}' +
    '#tx.tartib:not(.hidetr) .ws{column-gap:10px}' +
    '#tx.tartib:not(.hidetr) .ws span[data-i]>.tjg{display:block!important;margin:-6px auto 1px!important;padding:0!important;border:0!important;border-radius:0!important;background:none!important;font:500 13px/1.25 system-ui,-apple-system,sans-serif!important;color:var(--tx)!important;opacity:.82;text-align:center;direction:ltr;unicode-bidi:isolate;white-space:nowrap;cursor:inherit}' +
    /* jar harfi + majrur — bitta guruh, tagida bitta ma'no, qo'shimcha harf rangida (.tjj/.tjw/.tjg2/.tjs); yashirin so'z — «(бу)» (.tjh) */
    '.tjj,.tjw{display:contents}.tjj>.tjg2{display:none}' +
    '#tx.tartib:not(.hidetr) .tjj:not(.tjh),#tx.tartib.nv:not(.hidetr) .tjj.tjh{display:flex;flex-direction:column;align-items:center}' +
    '#tx.tartib:not(.hidetr) .tjj:not(.tjh)>.tjw,#tx.tartib.nv:not(.hidetr) .tjj.tjh>.tjw{display:flex;align-items:center;gap:4px}' +
    '#tx.tartib:not(.hidetr) .tjj:not(.tjh)>.tjg2,#tx.tartib.nv:not(.hidetr) .tjj.tjh>.tjg2{display:block;margin:-6px auto 1px;font:500 13px/1.25 system-ui,-apple-system,sans-serif;color:var(--tx);opacity:.82;text-align:center;direction:ltr;unicode-bidi:isolate;white-space:nowrap}' +
    /* uzun ma'no bir qatorda — ustun kengayadi (07.12.2026, foydalanuvchi skrinshoti: «чунки яхшилигингиз» ikki qatorga bo'lingan edi) */
    /* yashirin so'z arabcha qatorda, ma'nosi pastki ma'nolar qatorida (07.12.2026) */
    '#tx.tartib.nv:not(.hidetr) .tjj.tjh{align-self:stretch;justify-content:flex-end}#tx.tartib.nv:not(.hidetr) .tjj.tjh>.tjw{flex:1;justify-content:center}' +
    /* «Таркиб»da gap tarjimasi umuman chiqmaydi (xirasi ham) — «Таржима» u yerda faqat so'zlar ma'nosini yoqadi (07.12.2026, foydalanuvchi:
       «tarkibda shundoqham pastida ma'no bo'lsa tarjimani qo'shmasakchi» → «tarkibga kirganda tarjima chiqmasligi kerak» → «Qil») */
    '#tx.tartib .ln .tr,#tx.tartib .sx{display:none!important}' +
    /* tugmalar: o'ngdan chapga — Ҳаракат · Таржима ‖ Таркиб; «Таркиб» oldida ajratgich (07.12.2026, foydalanuvchi: «faqat o'ngdan chapga») */
    '.tgbar #bl{position:relative;margin-right:10px!important;overflow:visible}.tgbar #bl::after{content:"";position:absolute;top:20%;bottom:20%;right:-9px;width:2px;border-radius:1px;background:var(--bd);pointer-events:none}' +
    '.tjp-iz{max-width:220px;padding:6px 10px 8px;font-size:12.5px;line-height:1.4;color:var(--mu)}' +
    '.tjj.tjh>.tjg2{color:var(--mu)!important;font-style:italic}.tjs{font-weight:800}' +
    '.sx-r.on{background:rgba(234,88,12,.13)}' +
    '.sx{display:flex;flex-direction:column;margin:0 0 2px}' +
    '.r1.sxr1{margin-top:4px;padding-top:8px;border-top:1px solid var(--bd)}' +
    '.sx-r{display:flex;gap:10px;align-items:flex-start;width:100%;padding:2px 6px 8px;border:0;border-radius:10px;background:none;font:inherit;color:var(--tx);text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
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
    '#tx.hidetr .sx:not(.rev) .sx-u{filter:blur(5px);user-select:none}';
  document.head.appendChild(st);

  /* «Таржима» tugmasi (07.12.2026, foydalanuvchi): oddiy bosish — yoqish/o'chirish (avvalgidek);
     bosib turish — tur ro'yxati; tepasida qizil yozuv — «Синхрон», «Таркиб»da «Сўзма-сўз» */
  /* tartib — o'rganish yo'li (07.12.2026, foydalanuvchi: «birinchi so'zma-so'z, keyin sinxron, oxirida to'liq tarjima») */
  var TUR = [['sx', 'Синхрон'], ['mano', 'Маъноси']];
  function nomi(t) { for (var i = 0; i < TUR.length; i++) if (TUR[i][0] == t) return TUR[i][1]; return '' }
  var tt = document.getElementById('tt'), lab = null, pop = null;
  if (tt) {
    tt.insertAdjacentHTML('beforeend', '<span class="tj-l"></span>');   /* «▾» olib tashlandi (07.12.2026, foydalanuvchi: «bosib turadigan bo'lsin») */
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
      yop(); window.ttr();
    });
  }
  function och() {
    yop();
    pop = document.createElement('div'); pop.className = 'tjp'; pop.setAttribute('role', 'menu');
    if (tx.classList.contains('tartib')) pop.insertAdjacentHTML('beforeend', '<div class="tjp-iz">«Таркиб» ёқиқ: таржима сўзлар тагида. Гап таржимаси — «Таркиб» ўчганда.</div>');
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
  /* vazifa yozuvi: boshidagi arabcha harf («فَـ · сабаб») arabcha shriftda; faqat bog'lovchida chiqadi — «мубтадо ва хабар» kabilar «Таркиб»da bor (07.12.2026) */
  function vaz(t) { var m = /^([\u0600-\u06FF]+)\s*·\s*(.*)$/.exec(t); return m ? '<span class="sx-h" dir="rtl">' + m[1] + '</span> · ' + esc(m[2]) : esc(t) }
  function soz(k) { var p = k.split('-'); return (D[+p[0]][1].split('/')[+p[1]] || '').split('|') }
  /* qizil yozuv: «Таркиб»da — «Сўзма-сўз», aks holda faqat «Синхрон»da; to'liq tarjimada yozilmaydi */
  function yozuv() { if (lab) lab.textContent = tx.classList.contains('tartib') ? 'Сўзма-сўз' : tur == 'sx' ? nomi(tur) : '' }
  function harakatli() { return typeof show == 'undefined' || show }

  /* yashirin (maҳzuf) so'zlar ma'nosi — harakatsiz yozuv bo'yicha; faqat o'zbekchada aytiladiganlari */
  var YASH = { 'هذا': '(бу)', 'هذه': '(бу)', 'هو': '(у)', 'هي': '(у)', 'انا': '(мен)', 'أنا': '(мен)', 'انت': '(сен)', 'أنت': '(сен)', 'نحن': '(биз)', 'هم': '(улар)' };
  /* o'zbekchada aytilmaydigan yashirin so'z (كَائِنٌ، مَوْجُودٌ، اِسْتَقَرَّ…) — tagida ma'no yo'q, faqat o'rni (07.12.2026, foydalanuvchi: A;
     qoida — docs/qoidalar/tarjima.md 4: ma'no faqat o'zbekcha tarjimada o'sha so'z bo'lsa) */
  /* guruh tagidagi qo'shimcha — o'sha jar harfining rangida */
  /* rangli qo'shimcha: data-q — m (asosiy bo'lak, .q3m), b (boshdagi bo'lak — jar harfi), o (oxirgi bo'lak — olmosh) */
  function rang() {
    [].forEach.call(tx.querySelectorAll('.tjs'), function (b) {
      var h = tx.querySelector('.ws span[data-i="' + b.getAttribute('data-hk') + '"]'); if (!h) return;
      var qs = h.querySelectorAll('.q3'), sel = b.getAttribute('data-q');
      var q = sel == 'o' ? qs[qs.length - 1] : sel == 'b' ? qs[0] : (h.querySelector('.q3m') || qs[0]);
      b.style.color = getComputedStyle(q || h).color;
    });
  }
  /* ma'nodagi {…} — arabcha holatni bildiradigan o'zbekcha qo'shimcha, so'z rangida (08.12.2026, foydalanuvchi: «o'zbekcha so'zlarni ham tarkib
     bo'yicha ranglariga moslashsa» → faqat qo'shimcha → «o'zbekcha ifodalasa bo'ladiganlarini qilamiz»): {ни} — asosiy bo'lak rangi,
     {дан<} — boshdagi jar harfi (بِ، لِ، مِنْ…), {им>} — oxiridagi olmosh; jar guruhida oddiy {га} — jar harfi so'zining rangi */
  function bez(g, k, kh) {
    var o = '', re = /\{([^}]*)\}/g, m, i = 0;
    while ((m = re.exec(g))) {
      o += esc(g.slice(i, m.index)); i = re.lastIndex;
      var t = m[1], z = t.slice(-1), sel = 'm', key = k;
      if (z == '<' || z == '>') { t = t.slice(0, -1); sel = z == '<' ? 'b' : 'o' } else if (kh) { key = kh; sel = 'b' }
      o += '<b class="tjs" data-hk="' + key + '" data-q="' + sel + '">' + esc(t) + '</b>';
    }
    return o + esc(g.slice(i));
  }
  /* «Синхрон»: arabcha bo'lak — tagida o'zbekchasi, keyingi bo'lak — tagida o'zbekchasi …, oxirida to'liq tarjima (.tr)
     (07.12.2026, foydalanuvchi: «har gapni tagida bo'lgan yaxshimasmi sinxron tarjima?» → «Qil»; raqamlar olib tashlandi).
     «Таркиб»da matn yaxlit (ramka va chiziqlar butun gapga). Joylash DOM ni o'zgartiradi — tur yoki «Таркиб» almashsa build() qayta chizadi. */
  function sxJoy() {
    var tb = tx.classList.contains('tartib');
    [].forEach.call(tx.querySelectorAll('.ln'), function (ln, i) {
      var bl = SX[i]; if (!bl) return;
      ln.classList.add('tj-bor');
      if (tb || ln.querySelector('.sxr1')) return;
      var r0 = ln.querySelector('.r1'), ws0 = r0 && r0.querySelector('.ws'); if (!ws0) return;
      var sp = {}, bor = {}, oxir = r0, wsL = ws0;
      [].forEach.call(ln.querySelectorAll('.ws span[data-i]'), function (e) { sp[+e.getAttribute('data-i').split('-')[1]] = e });
      bl.forEach(function (r, n) {
        var ws = ws0;
        if (n) { var rr = document.createElement('div'); rr.className = 'r1 sxr1'; ws = document.createElement('div'); ws.className = 'ws'; rr.appendChild(ws); oxir.parentNode.insertBefore(rr, oxir.nextSibling); oxir = rr }
        r[0].forEach(function (j) { if (sp[j]) { ws.appendChild(sp[j]); bor[j] = 1 } });
        wsL = ws;
        var d = document.createElement('div'); d.className = 'sx';
        d.innerHTML = '<button type="button" class="sx-r" data-l="' + i + '" data-w="' + r[0].join(',') + '"><span class="sx-m"><span class="sx-u" style="display:block">' + matn(r[1]) + '</span>' + (/^[\u0600-\u06FF]/.test(r[2] || '') ? '<span class="sx-v" style="display:block">' + vaz(r[2]) + '</span>' : '') + '</span></button>';
        oxir.parentNode.insertBefore(d, oxir.nextSibling); oxir = d;
      });
      Object.keys(sp).forEach(function (j) { if (!bor[j]) wsL.appendChild(sp[j]) });   /* bo'lakka kirmay qolgan so'z bo'lsa — oxirgisiga */
      [].forEach.call(ln.querySelectorAll('.r1'), function (r) { if (r !== r0 && !r.classList.contains('sxr1') && !r.querySelector('.ws span[data-i]')) r.remove() });
    });
  }
  function chiz() {
    /* oldingi guruhlarni yechish: so'zlar o'z joyiga, keyin qo'shilganlar o'chadi */
    [].forEach.call(tx.querySelectorAll('.tjj'), function (g) { var w = g.querySelector('.tjw'); while (w && w.firstChild) g.parentNode.insertBefore(w.firstChild, g); g.remove() });
    [].forEach.call(tx.querySelectorAll('.tjg'), function (e) { e.remove() });   /* .sx — sxJoy joylashi bilan; yangisi build() dan keyin */
    [].forEach.call(tx.querySelectorAll('.ln.tj-bor'), function (e) { e.classList.remove('tj-bor') });
    var s0 = tx.querySelector('.ws span[data-i]');
    if (s0) tx.style.setProperty('--tj-af', getComputedStyle(s0).fontFamily);
    tx.classList.toggle('tj-sx', tur == 'sx');
    yozuv();
    /* har so'z tagida ma'no (.tjg; ko'rinishi CSS da — «Таркиб» + «Таржима»; tarkib3 so'z matnini q3 dan oladi).
       SZ «+» — jar harfi: keyingi so'z bilan bitta guruh, ma'no guruh tagida, {…} — harf bergan qo'shimcha (harf rangida) */
    function guruh(nodes, html, cls) {
      var g = document.createElement('div'); g.className = 'tjj' + (cls ? ' ' + cls : '');
      var w = document.createElement('div'); w.className = 'tjw'; nodes[0].parentNode.insertBefore(g, nodes[0]);
      nodes.forEach(function (n) { w.appendChild(n) }); g.appendChild(w);
      var t = document.createElement('div'); t.className = 'tjg2'; t.innerHTML = html; g.appendChild(t); return g;
    }
    if (tur == 'sx') sxJoy();   /* guruhlashdan oldin — jar harfi va majrur bir bo'lakda qoladi */
    var sp = [].slice.call(tx.querySelectorAll('.ws span[data-i]')), olingan = {};
    sp.forEach(function (s, n) {
      var k = s.getAttribute('data-i'); if (olingan[k]) return;
      var p = k.split('-'), f = soz(k), g = SZ[p[0]] && SZ[p[0]][+p[1]] != null ? SZ[p[0]][+p[1]] : (f[3] || '').replace(/^!/, '');
      if (g == '+') {
        var nx = sp[n + 1], nk = nx && nx.getAttribute('data-i'), np = nk && nk.split('-');
        if (!nx || np[0] != p[0] || nx.parentNode != s.parentNode) return;
        var ng = SZ[np[0]] && SZ[np[0]][+np[1]] != null ? SZ[np[0]][+np[1]] : (soz(nk)[3] || '').replace(/^!/, '');
        olingan[nk] = 1;
        guruh([s, nx], bez(ng, nk, k));
        return;
      }
      if (!g) return;
      var e = document.createElement('span'); e.className = 'tjg'; e.innerHTML = bez(g, k); s.appendChild(e);
    });
    /* yashirin so'z (tarkib3 .t3h) — tagida qavsda ma'nosi; ma'nosiz bo'lsa ham guruh (bo'sh qator) — arabcha qatorda tursin */
    [].forEach.call(tx.querySelectorAll('.ws span.t3h'), function (h) {
      var m = YASH[plain(h.textContent).replace(/[ًٌٍَُِّْ]/g, '')]; guruh([h], m ? esc(m) : '&nbsp;', 'tjh');
    });
    rang();
    if (window.T3 && T3.relayout) requestAnimationFrame(T3.relayout);
  }
  function qoy(t) {
    tur = t; try { localStorage.setItem(K, t) } catch (e) { }
    [].forEach.call(document.querySelectorAll('.ws span.on,.ts.on'), function (x) { x.classList.remove('on') });
    if (typeof window.build == 'function') window.build(); else chiz();   /* joylash o'zgaradi — toza chizish */
  }

  tx.addEventListener('click', function (ev) {
    var b = ev.target.closest('.sx-r'); if (!b) return;
    var blk = b.parentNode;
    if (tx.classList.contains('hidetr') && !blk.classList.contains('rev')) { blk.classList.add('rev'); return }
    var on = b.classList.contains('on');
    [].forEach.call(tx.querySelectorAll('.sx-r.on'), function (x) { x.classList.remove('on') });
    if (on) { [].forEach.call(document.querySelectorAll('.ws span.on,.ts.on'), function (x) { x.classList.remove('on') }); return }
    b.classList.add('on');
    hl(+b.getAttribute('data-l'), b.getAttribute('data-w').split(',').map(Number));
  });

  function wrap(n, f) { var o = window[n]; if (typeof o != 'function') return; window[n] = function () { var r = o.apply(this, arguments); f(); return r } }
  wrap('build', chiz);
  wrap('ttr', function () { [].forEach.call(tx.querySelectorAll('.sx.rev'), function (x) { x.classList.remove('rev') }); if (window.T3 && T3.relayout) requestAnimationFrame(T3.relayout) });
  wrap('bol', function () { yozuv(); if (tur == 'sx' && Object.keys(SX).length && typeof window.build == 'function') window.build(); requestAnimationFrame(function () { rang(); if (window.T3 && T3.relayout) T3.relayout() }) });
  chiz();
})();
