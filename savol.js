/* savol.js — dars «Эъроб»ida yangi savol turlari (26.11.2026; docs/texnik/23-savollar.md).
   Sahifada `var QTUR = {kalit: {...}}` bo'lsa ishlaydi (src/build/savol-tuzatish.json → savol_tuzat.py yozadi):
     t: 'h' — «Ҳолати?»       (o — variantlar, sukut: Раф / Насб / Жар; j — to'g'ri variant matni)
        'v' — «Нима учун?»    (s — savol matni, o — variantlar, j — to'g'risi)
        's' — «Сабабчини топ» (j — ta'sir qilgan so'z kaliti, sukut: TRK dagi; variantlar — gapdagi qolgan so'zlar);
              «Жуфтини топ» ham shu tur: j — jufti (mavsuf, ma'tuf alayh…), s — savol matni
        'f' — «… ни топ»       (s — savol matni; belgilanmaydi, javob — shu kalitdagi so'zning o'zi; variantlar — gapdagi hamma so'z)
        'b' — «Бўш жойга …»    (so'z o'rni bo'sh; o — variantlar, j — to'g'risi)
        'x' — «Хатони топ»     (x — so'zning xato yozilgan shakli; javob — shu so'z; variantlar — gapdagi hamma so'z)
     iz — javobdan keyingi izoh (sukut: TRK dagi sabab); bq — qolip bosqichi 1–5 (sukut turdan: BQ).
   28.11.2026 («Zanjir, qism va kirishlar», docs/texnik/23-savollar.md):
     kalit «qator-so'z~n» — shu so'zga yana savol (bir so'zga bir necha savol, har biri boshqa narsani so'raydi);
     p — so'zning faqat shu qismi belgilanadi (وَالِدِي → «ي»); qv — qavat 1 «Асосий», 2 «Мустаҳкамлаш», 3 «Чуқур»;
     z — zanjir nomi (bir xil z li savollar ketma-ket, bir kirishda chiqadi);
     br — [[so'z, "qism"], …]: javob bir necha so'zniki bo'lsa (إِلَى أَيْنَ — «қаерга»), sherik so'zlar ham belgilanadi (31.12.2026).
     `QTUR._kir` bo'lsa (savol-tuzatish.json → "kir"): dars savollari — bitta yo'l (29.11.2026, foydalanuvchi tanlovi «B»):
     bo'limlar ketma-ket (Асосий → Мустаҳкамлаш → Чуқур), oxirida shu yo'lda xato qilinganlar bir marta qayta; istalgan joyda
     to'xtab, keyin davom etadi; tepada bitta 3 rangli chiziq; javoblar tarixi S.q.k da ({«kalit:tur»: 1/0}); izoh to'g'ri javobda ham, o'zi o'tmaydi.
     _kir.qv — harakat savollarining qavati («qator-so'z»: 1–3).
     29.11.2026 (foydalanuvchi: «Asosiy to'liq o'tiladigan qilsakchi?» → «qil»): dars — «Асосий»нинг hamma savoli yechilganda o'tiladi
     (80% emas). «Асосий» xatolari Мустаҳкамлашdan oldin, to'g'ri topilguncha qayta so'raladi (`oraliq`, sahifa `qgo` o'rami); oxirgisi
     to'g'rilanganda — «Асосий тугади ✓» kartasi (`asosKarta`; .qsc data-asos → shell.js natija80: «Дарс ўтилди», so'zlar «Машқ»ga); dars to'liq yechilsa — haftalik 500 ball (dtugadi);
     birinchi urinish natijasi H._b da saqlanadi (29.12.2026 dan ekranda ko'rsatilmaydi); H._t — «Такрорлаш» yo'li (aralash, xatolar avvalgidek oxirida).
   Dars «Эъроб»ida savollar bosqich tartibida chiqadi (26.11.2026, qolip — docs/texnik/23-savollar.md).
   Har savol qo'lda, alohida o'ylab yoziladi — bu fayl faqat ko'rsatadi va baholaydi.
   Sahifa kodidagi ilgaklar (qstart/qshow/qans/qfb/qres, saqlash/tiklash) — `savol_tuzat.py` qo'yadi.
   Saqlashda turli savol [qator, so'z, tur, kalit] bo'lib yoziladi; yol.html uni data/mashq.json dagi «t» bo'yicha baholaydi. */
(function () {
  var TUR = { h: 'Ҳолати?', v: 'Нима учун?', s: 'Сабабчини топ', f: 'Топинг', b: 'Бўш жой', x: 'Хатони топ' };
  var BQ = { h: 2, f: 2, v: 3, s: 4, b: 5, x: 5 };
  var TAP = { s: 1, f: 1, x: 1 };
  var HOL = ['Раф', 'Насб', 'Жар'];
  var HN = { R: 'раф', N: 'насб', J: 'жар', Z: 'жазм' };
  var QAV = ['Асосий', 'Мустаҳкамлаш', 'Чуқур'];
  var QAM = ['дарснинг янги мавзуси', 'сабаб ва боғланиш', 'нозик жойлар ва такрор'];   /* bo'lim ma'nosi (29.11.2026) */
  var QRANG = [['#16a34a', 'rgba(22,163,74,.18)'], ['#2563eb', 'rgba(37,99,235,.16)'], ['#7c3aed', 'rgba(124,58,237,.16)']];   /* bo'lim ranglari */
  var H = {}, TK = 0, BOSH = 0, ASY = 0;   /* BOSH — «Бошидан бошлаш» (hammasi tartib bilan, tarix o'chmaydi); ASY — «Асосий» hozirgina tugadi */
  var BIR = 0, DBT = 0;                /* BIR — dars birinchi marta to'liq tugadi; DBT — haftalik ball hozir yozildi, tabrik natija oynasida */
  var _H0 = 0;                         /* H — javoblar tarixi; TK — «Такрорлаш» (hammasi aralash) */
  function T() { return window.QTUR || {}; }
  function bz(k) { return String(k).split('~')[0]; }
  function kk(q) { return q.k || (q.l + '-' + q.w); }
  function hk(q) { return kk(q) + ':' + (q.t || 'r'); }
  function kirmi() { return !!T()._kir; }
  function soz(l) { return D[l][1].split('/'); }
  function kalitlar() { return Object.keys(T()).filter(function (k) { return k.charAt(0) !== '_'; }); }

  if (!document.getElementById('qtx-css')) {
    var st = document.createElement('style'); st.id = 'qtx-css';
    st.textContent = '.qtur{display:inline-block;font-size:12px;padding:2px 10px;border-radius:10px;border:1px solid var(--bd);color:var(--ac)}' +
      '.qsv{font-size:19px;font-weight:700;line-height:1.4;color:var(--tx);margin:6px 0 10px}' +
      '.qo.qk1{grid-template-columns:1fr}.qo.qk2{grid-template-columns:1fr 1fr}' +
      /* sig'magan variantlar — ustma-ust, to'liq kenglikda (sigdir, 28.12.2026); so'z va harakat nomi bir qatorda */
      '.qo.qks{grid-template-columns:1fr}.qo.qks button{display:flex;align-items:center;justify-content:center;gap:12px;padding:6px 12px}' +
      '.qo.qks button span{font-size:13px}.qo.qks button b:not(.qtx){position:relative;top:5px}' +
      '.qo button b.qtx{font-family:inherit;font-size:16px;line-height:1.45;font-weight:500;padding:4px 2px}' +
      '.qs .qw{cursor:pointer;border-bottom:2px dashed var(--bd);border-radius:6px;padding:0 3px}' +
      '.qs .qw.ok{background:rgba(22,163,74,.2);border-bottom-color:#16a34a}.qs .qw.no{background:rgba(220,38,38,.18);border-bottom-color:#dc2626}' +
      '.qs .qbl{display:inline-block;min-width:3.2em;border-bottom:2px dashed var(--ac);border-radius:0}.qs .qbl.ok{min-width:0;border:0;color:#16a34a}' +
      '.qs .qt.qp{padding:0;border-radius:4px}.qs .qt{-webkit-box-decoration-break:clone;box-decoration-break:clone}' +
      '.qkz{flex:1;min-width:0;display:flex;gap:0;justify-content:center}.qkb b{padding:0 3px}' +
      '.qkb .qkt,.qkb .qkf{border-radius:0}.qkb:first-child .qkt,.qkb:first-child .qkf{border-radius:5px 0 0 5px}.qkb:last-child .qkt{border-radius:0 5px 5px 0}' +
      '.qkb:last-child .qkf{border-radius:0 5px 5px 0}.qkb:first-child:last-child .qkt,.qkb:first-child:last-child .qkf{border-radius:5px}.qkb+.qkb .qkt{border-left:2px solid var(--cd,#fff)}' +
      '.qnv.qkn button.qkc{font-size:17px;color:var(--mu,#8a877c)}' +
      '.qnv.qkn{gap:6px}.qnv.qkn button{width:32px;flex:none}' +
      '.qkb{flex:var(--n) 1 0;min-width:58px;display:flex;flex-direction:column;gap:5px}.qkb b{font-size:11px;letter-spacing:-.2px;font-weight:600;color:var(--mu,#8a877c);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.qkb.on b,.qkb.ok b{color:var(--r)}.qkt{position:relative;display:block;height:10px;border-radius:5px;background:var(--rt)}' +
      '.qkf{position:absolute;left:0;top:0;bottom:0;border-radius:5px;background:var(--r);transition:width .35s}' +
      '.qkx{position:absolute;top:-2px;bottom:-2px;width:3px;margin-left:-1.5px;border-radius:2px;background:#dc2626}' +
      '.qkh{position:absolute;top:50%;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:var(--cd,#fff);box-shadow:0 0 0 2px #e8893a}' +
      '.qkm{text-align:center;font-size:12px;color:var(--mu,#8a877c);margin:-2px 0 8px}.qkm b{color:#c76a1c;font-weight:600}' +
      /* 30.11.2026: «Эъроб» yo'riqnomasi ⓘ — bo'lim yozuvi qatorining o'ng chetida (qollanma.js «erob») */
      '.qkm .qhb{position:absolute;left:0;top:50%;margin-top:-10px}.qkm{position:relative;padding:0 30px}.qkm:has(.qhb){padding:0 30px 0 62px}.nt .qhb{margin-top:1px}.qki{position:absolute;right:0;top:50%;transform:translateY(-50%);width:26px;height:26px;border:0;border-radius:50%;background:none;color:var(--mu,#8a877c);font:400 17px/26px system-ui,sans-serif;padding:0;cursor:pointer}' +
      '.qktb{position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:9999;background:#16a34a;color:#fff;font-weight:600;font-size:15px;' +
      'padding:9px 18px;border-radius:22px;box-shadow:0 6px 18px rgba(0,0,0,.18);animation:qktb 2.6s ease forwards;pointer-events:none;white-space:nowrap}' +
      '@keyframes qktb{0%{opacity:0;transform:translate(-50%,-12px) scale(.9)}12%{opacity:1;transform:translate(-50%,0) scale(1.04)}20%{transform:translate(-50%,0) scale(1)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-8px)}}' +
      /* 29.12.2026: natija oynasi — natV() */
      '.qbox.qnt{display:flex;flex-direction:column;gap:18px;min-height:min(calc(100vh - 140px),760px);min-height:min(calc(100dvh - 140px),760px);padding:18px 16px 16px;text-align:left}' +
      '.nh{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;text-align:center;padding:14px 0 10px;--nr:var(--ac)}.nh.sar{--nr:#d08a1d}' +
      '.nh>i{width:96px;height:96px;margin-bottom:12px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--nr) 14%,transparent);color:var(--nr);font:700 42px/1 system-ui,sans-serif}' +
      '.nh>i svg{width:50px;height:50px}.nh h3{margin:0;font-size:26px;line-height:1.25;font-weight:700;color:var(--tx)}.nh p{margin:0;font-size:16px;line-height:1.45;color:var(--mu)}' +
      '.nh p b,.nh .qsc{display:inline;margin:0;font-size:inherit;font-weight:700;color:var(--nr)}.nh em{margin-top:6px;padding:4px 12px;border-radius:12px;font-style:normal;font-size:13px;font-weight:600;color:var(--ac);background:color-mix(in srgb,var(--ac) 12%,transparent)}' +
      '.nq{display:flex;gap:8px}.nq>div{flex:1 1 0;min-width:0;text-align:center}.nq b{display:block;margin-bottom:6px;font-size:12.5px;font-weight:600;color:var(--r);white-space:nowrap}' +
      '.nq small{display:block;margin-top:5px;font-size:12.5px;color:var(--mu)}.nq .qkt{height:8px}.nq .qkt,.nq .qkf{border-radius:4px}' +
      '.nl{display:flex;align-items:center;gap:12px;min-height:68px;padding:10px 14px;border-radius:16px;background:color-mix(in srgb,var(--ac) 7%,transparent);color:var(--tx);text-decoration:none}' +
      '.nl>svg{flex:none;width:24px;height:24px;color:var(--ac)}.nl>svg:last-child{width:18px;height:18px;color:var(--mu)}.nl div{flex:1;min-width:0}.nl b{display:block;font-size:15.5px;line-height:1.35;text-wrap:balance}' +
      '.nl small{display:block;margin-top:2px;font-size:13.5px;color:var(--mu)}' +
      '.nl.ne{background:color-mix(in srgb,#f2b330 16%,transparent)}.nl.ne>svg:first-child{color:#d08a1d}.nl.ne small b{display:inline;font-size:inherit;white-space:nowrap;color:color-mix(in srgb,#dc8c00 78%,var(--tx))}' +
      '.na{display:flex;flex-direction:column;gap:10px}.nb{width:100%;min-height:58px;padding:8px 14px;border:1px solid var(--bd);border-radius:16px;background:var(--cd);color:var(--tx);font:inherit;font-size:16.5px;font-weight:600;line-height:1.3;cursor:pointer}' +
      '.nb.pr{border-color:var(--ac);background:var(--ac);color:var(--bg)}.nb small{display:block;font-size:13px;font-weight:400;opacity:.85}' +
      '.nt{display:flex;gap:8px}.nt>*{flex:1 1 0;min-width:0;min-height:72px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;padding:8px 4px;border:1px solid var(--bd);border-radius:16px;background:var(--cd);color:var(--tx);font:inherit;font-size:13.5px;line-height:1.2;text-align:center;text-decoration:none;cursor:pointer}' +
      '.nt svg{width:22px;height:22px;color:var(--ac)}.nt.bir>*{flex-direction:row;gap:9px;min-height:54px;font-size:15.5px}' +
      '.nx h4{margin:0 0 2px;font-size:14px;font-weight:600;color:var(--mu)}.nx>div{display:flex;align-items:flex-start;gap:14px;padding:10px 0;border-top:1px solid var(--bd)}.nx>h4+div{border-top:0}' +
      '.nx p{flex:1;min-width:0;margin:0;font-size:15px;line-height:1.55}.nx p .ar{unicode-bidi:isolate;font-size:1.25em}.nx>div>.ar{flex:none;max-width:42%;font-size:25px;line-height:1.5;text-align:right}.nx>.but{flex-direction:column-reverse;gap:2px}.nx>.but>.ar{max-width:none;width:100%}';
    document.head.appendChild(st);
  }

  /* qism belgisi (28.11.2026): so'zning bir qismi (وَالِدِ | ي) — oraliqda harflar ulanishi uzilmasin (ZWJ) */
  var ULANMAS = 'اأإآٱدذرزوؤةء';
  function oxHarf(s) { s = s.replace(/[ً-ٰٟـ]/g, ''); return s.charAt(s.length - 1); }
  function boshHarf(s) { s = s.replace(/[ً-ٰٟـ]/g, ''); return s.charAt(0); }
  function ulanadi(a, b) { return !!a && !!b && /[ؠ-ي]/.test(a) && ULANMAS.indexOf(a) < 0 && /[ؠ-ي]/.test(b) && b !== 'ء'; }
  /* qismning so'zdagi o'rni (27.12.2026): harf so'zda bir necha marta bo'lsa (لِلتَّعْلِيمِ — 2 ta لِ), o'rni so'z tahlilidagi (IRB k) bo'laklar
     tartibidan topiladi — oldingi bo'laklar nechta harf bo'lsa, qism o'shancha harfdan keyin. Avval doim oxirgisi olinardi (lastIndexOf) */
  function qismJoy(w, p, b) {
    var hf = function (s) { return s.replace(/[^ء-غف-يٱ]/g, ''); }, J = [], i = p ? w.indexOf(p) : -1;
    for (; i >= 0; i = w.indexOf(p, i + 1)) J.push(i);
    if (J.length < 2) return J.length ? J[0] : -1;
    var E = (typeof IRB !== 'undefined' && IRB[b]) || {}, K = (E.k || []).filter(function (x) { return x[0]; }).map(function (x) { return x[0]; });
    var n = K.indexOf(p), old = 0;
    if (n < 0) K.some(function (x, m) { if (hf(x) === hf(p)) { n = m; return true; } return false; });
    if (n < 0) return J[J.length - 1];
    K.slice(0, n).forEach(function (x) { old += hf(x).length; });
    return J.reduce(function (a, c) { return Math.abs(hf(w.slice(0, c)).length - old) < Math.abs(hf(w.slice(0, a)).length - old) ? c : a; });
  }
  function qism(v, p, b) {
    var w = String(v).replace(/<[^>]*>/g, ''), i = qismJoy(w, p, b);
    if (!p || i < 0) return null;
    var a = w.slice(0, i), c = w.slice(i + p.length), z = '‍';
    var j1 = ulanadi(oxHarf(a), boshHarf(p)), j2 = ulanadi(oxHarf(p), boshHarf(c));
    return a + (j1 ? z : '') + '<span class="qt qp">' + (j1 ? z : '') + p + (j2 ? z : '') + '</span>' + (j2 ? z : '') + c;
  }

  /* «Сабабчини топ»: bosiladigan so'zlar — gapdagi qolgan so'zlar (ta'sir qilgan so'z boshqa qatorda bo'lsa — o'sha qator ham, tepada) */
  function nomzod(k, j) {
    var p = bz(k).split('-'), l = +p[0], w = +p[1], hl = +j.split('-')[0], out = [];
    (hl !== l ? [hl, l] : [l]).forEach(function (L) {
      soz(L).forEach(function (x, i) { if (!(L === l && i === w)) out.push(L + '-' + i); });
    });
    return out;
  }
  function ops(k, t) {
    var d = T()[k], b = bz(k);
    if (!d || d.t !== t) return null;
    if (t === 's') {
      var j = d.j || (TRK[b] && TRK[b][0]);
      if (!j) return null;
      return nomzod(k, j).map(function (x) { return { w: get(x).v, k: x, ok: x === j }; });
    }
    if (t === 'f' || t === 'x') {
      if (t === 'x' && !d.x) return null;
      var l = +b.split('-')[0];
      return soz(l).map(function (w, i) { var x = l + '-' + i; return { w: (t === 'x' && x === b) ? d.x : get(x).v, k: x, ok: x === b }; });
    }
    return (d.o || HOL).map(function (x) { return { w: x, ok: x === d.j }; });
  }
  function bq(q) { var d = T()[kk(q)]; return (d && d.bq) || (q.t ? BQ[q.t] : 1) || 3; }
  function qv(q) {
    var t = T(), d = q.t ? t[kk(q)] : null, m = t._kir && t._kir.qv;
    return (d && d.qv) || (!q.t && m && m[q.l + '-' + q.w]) || 1;
  }
  /* bank tartibi: bosqich → matn; zanjir (z) — birinchi savoli o'rnida, ichida yozilgan tartibda */
  function tartib(Z) {
    var t = T(), ord = kalitlar(), bosh = {};
    Z.forEach(function (q) { var d = q.t && t[kk(q)], z = d && d.z; if (z && !bosh[z]) bosh[z] = q; });
    function sk(q) { var d = q.t && t[kk(q)], f = d && d.z ? bosh[d.z] : q; return [bq(f), f.l, f.w, q.t ? ord.indexOf(kk(q)) : -1]; }
    return Z.sort(function (a, b) { var x = sk(a), y = sk(b); for (var i = 0; i < 4; i++) if (x[i] !== y[i]) return x[i] - y[i]; return 0; });
  }
  /* hamma savollar: qo'lda yozilgan turli savol o'sha so'zning harakat savoli o'rnini oladi */
  function bank(Z) {
    var t = T(), asos = {};
    kalitlar().forEach(function (k) { asos[bz(k)] = 1; });
    Z = Z.filter(function (q) { return !asos[q.l + '-' + q.w]; });
    kalitlar().forEach(function (k) {
      var p = bz(k).split('-'), o = ops(k, t[k].t);
      if (o) Z.push({ l: +p[0], w: +p[1], k: k, t: t[k].t, o: o, ch: null, ok: false });
    });
    return tartib(Z);   /* qolip: bosqich tartibida, bosqich ichida — matn tartibida (26.11.2026) */
  }
  function guruh(B) {
    var t = T(), G = [], gz = {};
    B.forEach(function (q) {
      var d = q.t && t[kk(q)], z = d && d.z;
      if (z) { if (!gz[z]) { gz[z] = []; G.push(gz[z]); } gz[z].push(q); } else G.push([q]);
    });
    return G;
  }
  /* bitta yo'l (29.11.2026): hali chiqmaganlar — bo'lim tartibida (Асосий → Мустаҳкамлаш → Чуқур; bo'lim ichida bank tartibi,
     zanjir bo'linmaydi), keyin oldingi xatolar. «Асосий» xatolari — «Асосий»dan keyin darhol (Мустаҳкамлашdan oldin) */
  function navbat(B) {
    var U = guruh(B.filter(function (q) { return H[hk(q)] == null; }))
      .map(function (g, i) { return [qv(g[0]), i, g]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    var X = B.filter(function (q) { return H[hk(q)] === 0; }), yoy = function (L) { return [].concat.apply([], L.map(function (x) { return x[2]; })); };
    return yoy(U.filter(function (x) { return x[0] === 1; })).concat(X.filter(function (q) { return qv(q) === 1; }),
      yoy(U.filter(function (x) { return x[0] !== 1; })), X.filter(function (q) { return qv(q) !== 1; }));
  }
  function aralash(G) {
    for (var a = G.length - 1; a > 0; a--) { var b = Math.floor(Math.random() * (a + 1)), x = G[a]; G[a] = G[b]; G[b] = x; }
    return [].concat.apply([], G);
  }
  function plan(Z) {
    var B = bank(Z);
    if (!kirmi()) return B;
    ASY = 0; delete H._t;
    if (TK) { TK = 0; H._t = 1; return aralash(guruh(B)); }
    if (BOSH) { BOSH = 0; var G = guruh(B).map(function (g, i) { return [qv(g[0]), i, g]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
      return [].concat.apply([], G.map(function (x) { return x[2]; })); }
    return navbat(B);
  }
  function hovuz() { return bank(qpool().map(function (p) { return { l: p.l, w: p.w }; })); }
  /* tiklashda: saqlangan savollar to'plami hozirgi reja bilan bir xilmi (yangi savol qo'shilgan / tur o'zgargan bo'lsa — qaytadan);
     kirishli darsda — saqlangan har savol bankda bormi */
  function mos(Z) {
    var B = hovuz();
    if (kirmi()) {
      var bor = {}; B.forEach(function (q) { bor[hk(q)] = 1; });
      return Z.every(function (q) { return bor[hk(q)]; });
    }
    var a = Z.map(function (q) { return kk(q) + (q.t || ''); }).sort().join(),
        b = B.map(function (q) { return kk(q) + (q.t || ''); }).sort().join();
    return a === b;
  }
  /* javoblar tarixi (kirishli dars): sahifa saqlashda S.q.k = QTX.kir(QZ), tiklashda QTX.kirYuk(S.q.k) */
  function kir(Z) {
    if (!kirmi()) return undefined;
    var t0 = tola(), B = hovuz(), tam = function () { return QAV.map(function (x, i) { var Q = B.filter(function (q) { return qv(q) === i + 1; });
      return Q.length > 0 && Q.every(function (q) { return H[hk(q)] === 1; }); }); }, old = tam();
    var b1 = H._b = (H._b && typeof H._b === 'object') ? H._b : {};   /* birinchi urinish (29.11.2026) — bir marta yoziladi */
    (Z || []).forEach(function (q) { if (q.ch != null) { H[hk(q)] = q.ok ? 1 : 0; if (b1[hk(q)] == null) b1[hk(q)] = q.ok ? 1 : 0; } });
    /* bo'lim tugaganda tabrik (29.11.2026); «Асосий» tugasa (tartibli yo'lda) — «Кейинги» bosilganda karta (oraliq) */
    tam().forEach(function (t, i) { if (t && !old[i]) { if (i === 0 && !H._t) ASY = 1; else tabrik(QAV[i] + ' тугади ✓'); } });
    if (!t0 && !H._t && tola()) BIR = 1;
    yangila();
    return H;
  }
  function tabrik(m) {
    var e = document.createElement('div'); e.className = 'qktb'; e.textContent = m; document.body.appendChild(e);
    setTimeout(function () { if (e.parentNode) e.parentNode.removeChild(e); }, 2700);
  }
  function kirYuk(h) { H = (h && typeof h === 'object') ? h : {}; }
  function iz(q) { var k = kk(q), d = T()[k] || {}; return d.iz || (k.indexOf('~') < 0 && TRK[k] && TRK[k][1]) || ''; }
  function savol(q) {
    var d = T()[kk(q)] || {};
    if (d.s) return d.s;
    if (q.t === 'h') return 'Белгиланган сўз қайси ҳолатда?';
    if (q.t === 'b') return 'Бўш жойга мосини қўйинг';
    if (q.t === 'x') return 'Гапда битта сўзнинг ҳаракати хато. Ўша сўзни босинг';
    if (q.t === 's') {
      /* holat: so'z ma'lumotidan; olmoshli so'zda (M) yo'q bo'lsa — izohdagi «шунинг учун раф/насб/жар/жазм» dan */
      var hl = HN[qcase(get(bz(kk(q))))], m = !hl && iz(q).match(/(раф|насб|жар|жазм)/);
      return 'Белгиланган сўзни ' + (hl || (m && m[1]) || 'шундай') + ' қилган сўзни гапдан босинг';
    }
    return 'Белгиланган сўз нима учун шундай?';
  }
  /* belgilanadigan so'zlar: {so'z: "qism" | 1}. Javob bir necha so'zniki bo'lsa (d.br, 31.12.2026; foydalanuvchi, 16-dars إِلَى أَيْنَ — «қаерга»:
     faqat أَيْنَ belgilangan edi) — hammasi; yonma-yon turgan butun so'zlar bitta yaxlit belgi bo'ladi */
  function belgilar(tw, part, br) {
    var m = {};
    if (tw >= 0) { m[tw] = part || 1; (br || []).forEach(function (x) { m[x[0]] = x[1] || 1; }); }
    return m;
  }
  function qator(l, tw, cls, tap, alm, part, br) {
    var h = '', m = belgilar(tw, part, br), och = false;
    soz(l).forEach(function (w, j) {
      var x = info(w), k = l + '-' + j, i = tap ? tap.indexOf(k) : -1, v = alm && alm[j] != null ? alm[j] : x.v,
          qp = typeof m[j] === 'string' ? qism(v, m[j], k) : null, but = m[j] && !qp, yon = but && m[j + 1] === 1;
      if (but && yon && !och) { h += '<span class="qt">'; och = true; }
      h += '<span data-q="' + k + '"' + (but && !och ? ' class="qt"' : (i >= 0 ? ' class="qw" data-x="' + i + '" onclick="qans(this)"' : '')) + '>' + (qp || v) + '</span>';
      if (och && !yon) { h += '</span>'; och = false; }
      h += x.pu + ' ';
    });
    return '<div class="qs' + (cls ? ' ' + cls : '') + '">' + h + '</div>';
  }
  /* birga belgilangan so'zlar — natijadagi xatolar ro'yxati uchun: «إِلَى أَيْنَ», oralig'i bo'lsa «كَانَ … يَسْكُنُ» */
  function ibora(q, d) {
    var m = belgilar(q.w, d.p, d.br), ol = -1, s = '';
    soz(q.l).forEach(function (w, j) { if (!m[j]) return; s += (ol < 0 ? '' : j - ol > 1 ? ' … ' : ' ') + (m[j] === 1 ? info(w).v : m[j]); ol = j; });
    return s;
  }
  function show() {
    var q = QZ[qi], l = q.l, d = T()[kk(q)] || {}, tap = TAP[q.t] ? q.o.map(function (x) { return x.k; }) : null, ctx = '', tg = '', tw = q.w, alm = null;
    if (q.t === 'f' || q.t === 'x') tw = -1;
    if (d.gap) tw = -1;   /* 02.12.2026 «Гап таржимаси»: бутун гап сўралади — сўз белгиланмайди (23-savollar.md «Таржима йўналиши») */
    if (q.t === 'x') { alm = {}; alm[q.w] = d.x; }
    if (q.t === 'b') { tw = -1; alm = {}; alm[q.w] = '<span class="qbl" id="qbl"> </span>'; }
    if (q.t === 's') { var hl = +tap[0].split('-')[0]; if (hl !== l) ctx = qator(hl, -1, 'qc', tap); }
    if (!tap) {
      var uz = Math.max.apply(null, q.o.map(function (x) { return /[Ѐ-ӿ]/.test(x.w) ? x.w.length : 0; }));
      tg = '<div class="qo ' + (uz > 12 ? 'qk1' : (q.o.length % 2 ? '' : 'qk2')) + '">';
      q.o.forEach(function (x, i) {   /* arabcha variant (Бўш жой, «… қўйилса») — dars harfida; kirillcha — oddiy matn */
        var ar = /[؀-ۿ]/.test(x.w) && !/[Ѐ-ӿ]/.test(x.w);
        tg += '<button data-x="' + i + '" onclick="qans(this)"><b' + (ar ? '' : ' class="qtx"') + '>' + x.w + '</b></button>';
      });
      tg += '</div>';
    }
    var tr = d.yt ? '' : TR[l].map(function (t) { return t[0]; }).join(' ');   /* yt — таржима саволи: гап таржимаси жавобни очмасин */
    var nv = '<div class="qnv"><button onclick="qgo(-1)"' + (qi == 0 ? ' disabled' : '') + '>‹</button><span class="qhd"><span>Савол ' + (qi + 1) + ' / ' + QZ.length + '</span><span>Тўғри: ' + qsc + '</span></span><button onclick="qgo(1)">›</button></div>';
    document.getElementById('p3').innerHTML = '<div class="qbox">' + (kirmi() ? nav() : nv) + '<div class="qsv">' + savol(q) + '</div>' +
      ctx + qator(l, tw, '', tap, alm, q.t === 'b' || q.t === 'x' || q.t === 'f' ? null : d.p, d.br) + '<div class="qtr">' + tr + '</div>' + tg +
      '<div class="qf" id="qf"></div><div class="qb hide" id="qb"><button class="pr" onclick="qgo(1)">' + (qi == QZ.length - 1 ? 'Натижа' : 'Кейинги') + '</button></div></div>';
    if (q.ch != null) fb(q);
  }
  /* Variantlar yonma-yon sig'maydimi (28.12.2026, 18-dars «дастурхонда»: 3-tugma ekrandan chiqib, oxiri kesilardi) — haqiqiy
     kenglik o'lchanadi, harf soniga qaralmaydi: sig'masa `.qks` (ustma-ust). Sahifaning o'z harakat savoli ham (qshow), burilganda
     va shrift yuklangach ham — shuning uchun #p3 kuzatiladi. */
  function sigdir() {
    var o = document.querySelector('#p3 .qo'); if (!o) return;
    o.classList.remove('qks');
    if (!o.clientWidth) return;   /* yorliq yopiq */
    var r = o.getBoundingClientRect().right + 1;
    if ([].some.call(o.children, function (x) { return x.getBoundingClientRect().right > r || x.scrollWidth > x.clientWidth + 1; })) o.classList.add('qks');
  }
  (function () {
    var p = document.getElementById('p3'), en = 0; if (!p) return;
    if (window.MutationObserver) new MutationObserver(sigdir).observe(p, { childList: true });
    if (window.ResizeObserver) new ResizeObserver(function () { var w = p.clientWidth; if (w !== en) { en = w; sigdir(); } }).observe(p);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(sigdir);
  })();
  function ans(b) {
    var q = QZ[qi];
    if (q.ch != null) return;
    var i = +b.getAttribute('data-x');
    q.ch = i; q.ok = !!(q.o[i] && q.o[i].ok); if (q.ok) qsc++;
    var s = document.querySelector('.qhd span:last-child'); if (s) s.textContent = 'Тўғри: ' + qsc;
    fb(q);
    /* kirishli darsda izoh to'g'ri javobda ham o'qiladi — o'zi o'tmaydi (28.11.2026) */
    if (q.ok && !kirmi()) { var me = q; clearTimeout(qtm); qtm = setTimeout(function () { if (QZ[qi] === me && document.getElementById('qf')) qgo(1); }, 1500); }
  }
  function fb(q) {
    var k = bz(kk(q)), o = get(k), tj = q.o.filter(function (x) { return x.ok; })[0];
    if (q.t === 'b') { var bl = document.getElementById('qbl'); if (bl) { bl.textContent = tj.w; bl.classList.add('ok'); } }
    document.querySelectorAll(TAP[q.t] ? '.qs .qw' : '.qo button').forEach(function (x) {
      var j = +x.getAttribute('data-x');
      if (q.o[j].ok) { x.classList.add('ok'); if (q.t === 'x') x.innerHTML = o.v; } else if (j == q.ch) x.classList.add('no');
    });
    var h = '<div class="res" style="color:' + (q.ok ? '#16a34a' : '#dc2626') + '">' +
      (q.ok ? 'Тўғри!' : (q.t === 's' || q.t === 'f' ? 'Хато. Тўғриси: <span class="ar">' + tj.w + '</span>' :
        q.t === 'x' ? 'Хато. Хато сўз: <span class="ar">' + tj.w + '</span>' : 'Хато.')) +
      (q.t === 'x' && !q.ok ? '<div>Тўғриси: <span class="ar">' + o.v + '</span></div>' : '') + '</div>';
    var z = iz(q);
    if (z) h += '<div class="qam">' + arw(z) + '</div>';
    h += '<button class="qex" onclick="this.classList.toggle(\'on\');this.nextSibling.classList.toggle(\'hide\')">Изоҳ</button><div class="hide">' + irbRows(k, o, null, true) + '</div>';
    document.getElementById('qf').innerHTML = h;
    document.getElementById('qb').classList.remove('hide');
  }
  /* 3 bo'lim chizig'i (28.11.2026; 29.11.2026 dan — bitta chiziq, foydalanuvchi: «tepada bir chiziq bo'ladi va uchta bo'lim chiziq bilan
     yoki rang bilan ajralib turadi, bir chiziq to'laveradi, qaysi bo'lim to'lgani ko'rinib turadi»): bo'lim — o'z rangida, javob bergan sari
     to'ladi; xato — qizil belgi; hozirgi savol — doiracha; hozirgi bo'lim nomi o'z rangida, tugagani ✓ */
  function zol(B, cur, cq) {
    return QAV.map(function (nom, i) {
      var Q = B.filter(function (q) { return qv(q) === i + 1; }), n = Q.length;
      if (!n) return '';
      var y = Q.filter(function (q) { return H[hk(q)] === 1; }).length, j = Q.filter(function (q) { return H[hk(q)] != null; }).length, tam = y === n;
      var bel = Q.map(function (q, k) {
        var x = ((k + 0.5) * 100 / n).toFixed(1) + '%';
        return (H[hk(q)] === 0 ? '<i class="qkx" style="left:' + x + '"></i>' : '') + (hk(q) === cur ? '<i class="qkh" style="left:' + x + '"></i>' : '');
      }).join('');
      return '<div class="qkb' + (tam ? ' ok' : cq === i + 1 ? ' on' : '') + '" style="--n:' + n + ';--r:' + QRANG[i][0] + ';--rt:' + QRANG[i][1] + '"><b>' + nom +
        (tam ? ' ✓' : '') + '</b><span class="qkt"><span class="qkf" style="width:' + (j * 100 / n).toFixed(1) + '%"></span>' + bel + '</span></div>';
    }).join('');
  }
  /* kirishli darsda savol kartasining tepasi: «Савол N / M · Тўғри» o'rnida — 3 bo'lim chizig'i (sahifa qans uchun .qhd yashirin turadi).
     29.11.2026 (foydalanuvchi: «X bosishga noqulay joyda, eng tepa o'ng taraf yaxshi» → «qil»): ✕ — o'ng tepada, › o'rnida (› «Кейинги» bilan bir xil edi) */
  function nav() {
    var q = QZ[qi];
    return '<div class="qnv qkn"><button onclick="qgo(-1)"' + (qi == 0 ? ' disabled' : '') + '>‹</button><div class="qkz" id="qkz">' + zol(hovuz(), q ? hk(q) : '', q ? qv(q) : 0) +
      '</div><button class="qkc" onclick="tab(1)" aria-label="Чиқиш" title="Чиқиш">✕</button><span class="qhd" style="display:none"><span></span><span></span></span></div>' +
      (q ? '<div class="qkm">' + (qaytami(qi) ? '<b style="color:#dc2626">Хатолар</b> — <span>қайта ечиш</span>' :
        '<b style="color:' + QRANG[qv(q) - 1][0] + '">' + QAV[qv(q) - 1] + '</b> — <span>' + QAM[qv(q) - 1] + '</span>') + hbel() + eqTugma() + '</div>' : '');
  }
  /* «Эъроб» yo'riqnomasi (30.11.2026; foydalanuvchi: yo'riqnomalarni yangi o'zgarishlarga moslash → «Hammasini qil»): bo'lim yozuvi yonidagi ⓘ —
     qollanma.js «erob» ko'rsatmasi pastdan chiqadigan oynada; birinchi kirishda bir marta o'zi ochiladi. «erob-qol»: yo'q — ochilmagan, '1' — ochilgan,
     '2' — oxirigacha ko'rilgan (akkauntga ham — tg.js/baza.js GEN; birlashtirishda kattasi). docs/texnik/20-yoriqnoma.md */
  /* haftalik ball (02.01.2027, ish/ball-hafta; tg.js Ball.hBel): dars to'liq yechilsa +500, haftasiga bir marta; shu hafta olingan — «500 ✓» */
  function darsN() { var m = location.pathname.match(/(\d+)\.html$/); return m ? +m[1] : 0; }
  function hbel() { return darsN() && window.Ball && Ball.hBel ? Ball.hBel('xh' + darsN()) : ''; }
  function hqoldi() { return !!(darsN() && window.Ball && Ball.hft && Ball.hft() && !Ball.hafta('xh' + darsN())); }
  function tola() { var B = hovuz(); return B.length > 0 && B.every(function (q) { return H[hk(q)] === 1; }); }
  /* to'g'ri javobdan keyin (shell.js qans o'rami): yo'ldagi hamma savolga javob berilgan, darsning hamma savoli to'g'ri topilgan bo'lsa — ball shu
     zahoti yoziladi (natija oynasigacha yopilsa ham yo'qolmaydi), tabrik — natija oynasida (res) */
  function dtugadi(n) {
    if (!kirmi() || !window.Ball || !Ball.darsYech || QZ.some(function (q) { return q.ch == null; }) || !tola()) return;
    if (Ball.darsYech(n, hovuz().map(kk), BIR)) DBT = 1;
    BIR = 0;
  }
  var EQ = 'erob-qol';
  function eqL() { try { return localStorage.getItem(EQ); } catch (e) { return '2'; } }
  function eqOch() {
    try { if (eqL() !== '2') localStorage.setItem(EQ, '1'); } catch (e) {}
    if (!window.TIL && document.documentElement.lang === 'ru') window.TIL = 'ru';   /* ruscha dars sahifasi (ruN.html): qobiq.js yo'q — ruscha mavzu va rasmlar */
    var o = { varaq: true, tugadi: function () { try { localStorage.setItem(EQ, '2'); } catch (e) {} } };
    if (window.Qollanma) { Qollanma.och('erob', o); return; }
    var s = document.createElement('script'); s.src = 'qollanma.js'; s.onload = function () { Qollanma.och('erob', o); }; document.head.appendChild(s);
  }
  function eqTugma() {
    if (!eqL() && !navigator.webdriver && !window.__eqA) { window.__eqA = 1; setTimeout(function () { if (!document.querySelector('.qsl') && !document.getElementById('vo')) eqOch(); }, 800); }
    return '<button class="qki" type="button" data-erob-qol aria-label="Йўриқнома">ⓘ</button>';
  }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-erob-qol]'); if (b) { e.preventDefault(); e.stopPropagation(); eqOch(); } }, true);
  /* shu yo'lda oldinroq chiqqan savol qayta chiqyaptimi (xatolar oxirida qayta so'raladi) */
  function qaytami(i) {
    var k = QZ[i] ? hk(QZ[i]) : '';
    for (var j = 0; j < i; j++) if (hk(QZ[j]) === k) return true;
    return false;
  }
  function yangila() { var e = document.getElementById('qkz'), q = QZ[qi]; if (e && q && kirmi()) e.innerHTML = zol(hovuz(), hk(q), qv(q)); }
  /* kirishli dars natijasi (bitta yo'l, 29.11.2026): javobsiz savol qolgan bo'lsa (qayta yuklash) — o'sha savolga; shu yo'lda xato
     bo'lsa — oxiriga bir marta qayta qo'shiladi; keyin natija oynasi (29.12.2026, natV: son butun dars bo'yicha — «22 / 22»; foydalanuvchi:
     «g'alati knopkalar bor, bosh sahifa kichkina, bo'sh qolgan … yaxshi yechim ber» → maket → «ha qil»): hammasi to'g'ri — «Дарс тугади!»,
     so'zlar qatori, «Кейинги дарс», «Такрорлаш · Жавобларим · Бош саҳифа»; xato qolsa — avval «Хатоларни қайта ечиш», ostida xatolar */
  function res() {
    kir(QZ);
    for (var u = 0; u < QZ.length; u++) if (QZ[u].ch == null) { qi = u; qshow(); return; }
    /* oxirida qayta — shu yo'lda xato qilinib, hali to'g'rilanmaganlar (bir marta). Tartibli yo'lda «Асосий» takrorlari (oraliq) hisobga
       kirmaydi — ular Мустаҳкамлашdan oldin yechilgan (29.11.2026) */
    var bor = {}, qaytgan = QZ.some(function (q) { var k = hk(q); if (bor[k] && (H._t || qv(q) !== 1)) return true; bor[k] = 1; return false; });
    var bx = {}, X = QZ.filter(function (q) { var k = hk(q); if (q.ch == null || q.ok || H[k] !== 0 || bx[k]) return false; bx[k] = 1; return true; });
    if (!qaytgan && X.length) {
      var st = QZ.length;
      X.forEach(function (q) { QZ.push({ l: q.l, w: q.w, t: q.t, k: q.k, o: q.t ? (ops(kk(q), q.t) || q.o) : q.o, ch: null, ok: false }); });
      qi = st; qshow(); return;
    }
    var B = hovuz(), mis = B.filter(function (q) { return H[hk(q)] === 0; });   /* hali to'g'rilanmagan hamma xato */
    /* dars natijasi (shell.js natija80, yol.html yigish) — «Асосий» qavatdan: data-asos «yechilgan/jami», hali tugamagan bo'lsa «-»;
       29.11.2026 dan dars o'tilishi — «Асосий»нинг hammasi yechilsa (yechilgan = jami) */
    var A = B.filter(function (q) { return qv(q) === 1; }), asos = A.every(function (q) { return H[hk(q)] != null; }) ?
        A.filter(function (q) { return H[hk(q)] === 1; }).length + '/' + A.length : '-';
    var yoq = B.filter(function (q) { return H[hk(q)] == null; }).length, xato = mis.length,
        tog = B.length - yoq - xato, ma = asos.match(/^(\d+)\/(\d+)$/), otdi = !!ma && +ma[1] === +ma[2], ok = !yoq && !xato;
    var kd = otdi ? '<button class="nb qkn2' + (ok ? ' pr' : '') + '" onclick="location.href=this.getAttribute(\'data-u\')">Кейинги дарс →</button>' : '';
    natV('<div class="nh' + (ok ? '' : ' sar') + '"><i>' + (ok ? NI.ok : xato || yoq) + '</i><h3>' + (ok ? 'Дарс тугади!' : xato ? xato + ' та хато қолди' : yoq + ' та савол қолди') + '</h3>' +
        '<p><span class="qsc" data-asos="' + asos + '">' + tog + ' / ' + B.length + '</span> савол тўғри ечилди</p>' + (otdi && !ok ? '<em>Дарс ўтилди ✓</em>' : '') + '</div>' + natQ(B) +
      (ok ? '' : '<div class="na"><button class="nb pr" onclick="qstart()">' + (yoq ? 'Давом этиш' : 'Хатоларни қайта ечиш') + '</button>' + kd + '</div>') +
      (mis.length ? '<div class="nx"><h4>Хато қилинган сўзлар</h4>' + mis.map(function (q) {
        var k = bz(kk(q)), o = get(k), d = T()[kk(q)] || {}, am = TRK[k], but = !!d.gap, w = but ? soz(q.l).map(function (x) { x = info(x); return x.v + x.pu; }).join(' ') : d.br ? ibora(q, d) : d.p || o.v, t = q.t ? iz(q) : am ? am[1] : '';
        return '<div' + (but ? ' class="but"' : '') + joy(q, but) + '><p>' + (t ? arw(boshsiz(t, w)) : mainLine(k)) + (window.DarsJoy ? '<br>' + DarsJoy.belgi : '') + '</p><span class="ar" lang="ar">' + w + '</span></div>';
      }).join('') + '</div>' : '') +
      (otdi ? NL + eshL() : '') + (ok && kd ? '<div class="na">' + kd + '</div>' : '') +
      '<div class="nt">' + (ok ? '<button onclick="QTX.takror()">' + NI.qayta + 'Такрорлаш' + (hqoldi() ? hbel() : '') + '</button>' : '') +
        (QZ.length ? '<button onclick="qi=0;qshow()">' + NI.jav + 'Жавобларим</button>' : '') + '<a href="' + uy() + '">' + NI.uy + 'Бош саҳифа</a></div>');
    if (ok && DBT) {
      DBT = 0;
      setTimeout(function () { Ball.katta(Ball.hBal('xh' + darsN()), { i: 'dars', t: 'Дарс тўлиқ ечилди!', s: darsN() + '-дарс' }); Ball.olov(); }, 450);
    }
    if (otdi) keyingi(function (u, x) {
      var a = document.querySelector('#p3 .qkn2'); if (!a) return;
      if (!u) { a.parentNode.removeChild(a); return; }
      a.setAttribute('data-u', u); a.innerHTML = 'Кейинги дарс →<small>' + x.n + '-дарс · ' + x.uz + '</small>';
    });
  }
  /* ---- natija oynasi (29.12.2026): bitta qolip — to'liq tugadi / xato qoldi / «Асосий» tugadi / yarim qolgan ---- */
  function sv(p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
  var NI = { ok: sv('<path d="M5 12.5l4.5 4.5L19 7.5" stroke-width="3"/>'), qayta: sv('<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.6h4.6"/>'),
    jav: sv('<path d="M10 6h10M10 12h10M10 18h10"/><path d="M3.5 6l1.2 1.2L7 5M3.5 12l1.2 1.2L7 11M3.5 18l1.2 1.2L7 17"/>'), uy: sv('<path d="M4 11l8-7 8 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-6h4v6"/>'),
    esh: sv('<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="5" height="7" rx="2"/><rect x="16" y="14" width="5" height="7" rx="2"/>'),
    lug: sv('<path d="M12 6v14"/><path d="M12 6c-2-1.6-4.6-2-8-2v14c3.4 0 6 .4 8 2 2-1.6 4.6-2 8-2V4c-3.4 0-6 .4-8 2z"/>'), ong: sv('<path d="M9 5l7 7-7 7"/>') };
  var NL = '<a class="nl" href="takror.html">' + NI.lug + '<div><b>Дарс сўзлари «Луғат»га қўшилди</b></div>' + NI.ong + '</a>';
  /* «Энди эшитинг» qatori (30.12.2026, ish/eshitish-yozuv): dars o'tilgach — shu darsning «Эшитиш»iga; Эшитиш yo'q darsda (🎧 tugmasi yo'q) chiqmaydi. Narx — tg.js Ball.eNarx */
  function eshL() {
    var a = document.querySelector('.dh .lq'), n = window.Ball && Ball.eNarx && Ball.faol() ? Ball.eNarx(Date.now()) : 0;
    return a && n ? '<a class="nl ne" href="' + a.getAttribute('href') + '">' + NI.esh + '<div><b>Энди дарсни эшитинг</b><small>Ҳар дақиқасига <b>+' + n + ' балл</b></small></div>' + NI.ong + '</a>' : '';
  }
  function natV(h) { document.getElementById('p3').innerHTML = '<div class="qbox qnt">' + h + '</div>'; lugQoy(); }
  function natQ(B) {
    return '<div class="nq">' + QAV.map(function (nom, i) {
      var Q = B.filter(function (q) { return qv(q) === i + 1; }), n = Q.length, y = Q.filter(function (q) { return H[hk(q)] === 1; }).length;
      return n ? '<div style="--r:' + QRANG[i][0] + ';--rt:' + QRANG[i][1] + '"><b>' + nom + '</b><span class="qkt"><span class="qkf" style="width:' + (y * 100 / n).toFixed(1) + '%"></span></span><small>' + (y === n ? n + ' та ✓' : y + ' / ' + n) + '</small></div>' : '';
    }).join('') + '</div>';
  }
  /* xato bosilsa — darsning o'sha joyi (tg.js DarsJoy; 29.12.2026) */
  function joy(q, but) {
    var f = location.pathname.match(/[^\/]*$/)[0], h = document.querySelector('.dh .tt b'), n = (f.match(/(\d+)\.html$/) || [0, ''])[1];
    return window.DarsJoy && n ? ' role="button" tabindex="0" data-dj="' + f + '|' + (but ? q.l : bz(kk(q))) + '|' + n + '|' + (h ? h.textContent.replace(/["|<>]/g, '') : '') + '"' : '';
  }
  /* izoh boshidagi so'zning o'zi («الْمُصَلَّى — …») yonida yozilgan — takrorlanmaydi */
  function boshsiz(t, w) {
    var y = function (x) { return String(x).replace(/<[^>]*>/g, '').replace(/[^\u0621-\u064A]/g, ''); }, m = /^([\u0600-\u06FF\s]+?)\s+—\s+/.exec(t);
    if (!m || y(m[1]) !== y(w) || document.documentElement.lang === 'ru') return t;   /* ruscha — tarjima lug'ati izohni butun holda taniydi (ru.js) */
    t = t.slice(m[0].length); return t.charAt(0).toUpperCase() + t.slice(1);
  }
  /* dars so'zlari «Луғат»da qaysi darajada (takror.js holatlar — «Луғат» bilan bir xil hisob) */
  function lugQoy() {
    var e = document.querySelector('#p3 .nl:not(.ne)'); if (!e) return;
    var m = location.pathname.match(/(\d+)\.html$/), n = m ? +m[1] : 0, J = function (k) { try { return JSON.parse(localStorage.getItem(k) || 'null') || {}; } catch (x) { return {}; } };
    var T1 = window.Takror ? Promise.resolve() : new Promise(function (r) { var s = document.createElement('script'); s.src = 'takror.js'; s.onload = s.onerror = r; document.head.appendChild(s); });
    Promise.all([fetch('data/lugat.json').then(function (r) { return r.json(); }), T1]).then(function (a) {
      var ids = a[0].s.filter(function (r) { return r.d === n && r.tk; }).map(function (r) { return r.id; }); if (!ids.length) { e.parentNode.removeChild(e); return; }
      /* yangi so'z va avvaldan biladigani (29.12.2026, foydalanuvchi: «birinchi marta yechganda qanaqasiga ba'zilari bilamanga tushadi»): dars
         o'tilgan paytgacha «биламан» bo'lgan so'z — avvaldan ma'lum (boshqa darsda o'rganilgan yoki o'zi belgilagan); daraja nomlari — faqat «Луғат»da */
      var W = J('soz'), o = Takror.holatlar(J('takror-j').j || [], W, new Date().getTimezoneOffset(), ids), t0 = +(W.s || {})[n] || Infinity, bor = 0, yan;
      ids.forEach(function (id) { var x = o[id]; if ((x.st === 'g' || x.st === 'm') && x.g && x.g <= t0) bor++; });
      yan = ids.length - bor;
      e.querySelector('div').innerHTML = '<b>' + (yan ? yan + ' та янги сўз «Луғат»га қўшилди' : 'Дарс сўзларини аввалдан биласиз') + '</b>' +
        (yan && bor ? '<small>' + bor + ' тасини аввалдан биласиз</small>' : '');
    }).catch(function () {});
  }
  /* «Кейинги» bosilganda (sahifa qgo o'rami, 29.11.2026): tartibli yo'lda «Асосий» hozirgina tugagan bo'lsa — karta; «Асосий» savollari
     tugab, xatosi qolgan bo'lsa — o'sha xatolar shu joyga qo'yiladi (to'g'ri topilguncha). true — qgo to'xtaydi */
  function oraliq() {
    if (!kirmi() || H._t) { ASY = 0; return false; }
    if (ASY) { ASY = 0; asosKarta(); return true; }
    for (var j = qi + 1; j < QZ.length; j++) if (QZ[j].ch == null && qv(QZ[j]) === 1) return false;   /* «Асосий» hali davom etyapti */
    var X = hovuz().filter(function (q) { return qv(q) === 1 && H[hk(q)] === 0; });
    if (!X.length) return false;
    var Y = X.map(function (q) {
      var o = null;
      if (q.t) o = ops(kk(q), q.t);
      else { for (var i = QZ.length - 1; i >= 0; i--) if (hk(QZ[i]) === hk(q)) { o = QZ[i].o; break; } if (!o && window.qends) o = qends(q.l + '-' + q.w); }
      return o ? { l: q.l, w: q.w, t: q.t, k: q.k, o: o, ch: null, ok: false } : null;
    }).filter(function (x) { return x; });
    QZ.splice.apply(QZ, [qi + 1, 0].concat(Y));
    return false;
  }
  /* «Асосий тугади ✓» kartasi: .qsc data-asos → shell.js natija80 («Дарс ўтилди ✓», so'zlar «Машқ»ga) */
  function asosKarta() {
    var B = hovuz(), A = B.filter(function (q) { return qv(q) === 1; }), n = A.length, nx = QZ[qi + 1], nom = nx ? qv(nx) : 0;
    natV('<div class="nh" data-kart="asos"><i>' + NI.ok + '</i><h3>Асосий қисм тугади</h3><p><span class="qsc" data-asos="' + n + '/' + n + '">' + n + ' / ' + n + '</span> савол тўғри ечилди</p><em>Дарс ўтилди ✓</em></div>' +
      natQ(B) + NL + eshL() + '<div class="na"><button class="nb pr" onclick="QTX.oldinga()">' + (nom === 2 ? 'Мустаҳкамлашга ўтиш →' : nom === 3 ? 'Чуқурга ўтиш →' : nx ? 'Давом этиш' : 'Натижа') + (nx && hqoldi() ? '<small>Охиригача ечсангиз — +500 балл</small>' : '') + '</button></div>' +
      '<div class="nt bir"><a href="' + uy() + '">' + NI.uy + 'Бош саҳифа</a></div>');
    window.scrollTo(0, 0);
  }
  function oldinga() {
    if (qi >= QZ.length - 1) { qres(); return; }
    qi++; qshow(); document.getElementById('p3').scrollIntoView({ block: 'start' });
  }
  /* sahifaning qgo funksiyasini o'rash (savol.js sahifa kodidan oldin yuklanadi — DOMContentLoaded da) */
  function ulash() {
    var g = window.qgo;
    if (typeof g !== 'function' || g._qtx) return;
    var w = function (d) {
      if (d > 0 && kirmi() && QZ[qi] && QZ[qi].ch != null && document.getElementById('qf') && oraliq()) return;
      return g.apply(this, arguments);
    };
    w._qtx = 1; window.qgo = w;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ulash); else ulash();
  function takror() { TK = 1; qstart(); }
  /* bosh sahifa — sahifadagi «./…» havolasi (darslar xaritasi); keyingi dars — data/darslar.json tartibida, shu tilda bo'lsa */
  function uy() { var a = document.querySelector('a[href^="./"]'); return a ? a.getAttribute('href') : './'; }
  function keyingi(cb) {
    var m = location.pathname.match(/(ru)?(\d+)\.html$/), ru = m && m[1] ? 'ru' : '', n = m ? +m[2] : 0;
    fetch('data/darslar.json').then(function (r) { return r.json(); }).then(function (d) {
      var s = d.s || [], i = s.map(function (x) { return x.n; }).indexOf(n), x = s[i + 1];
      if (!x || i < 0) return cb(null);
      if (ru && x.kitob !== 1) return cb(null);   /* ruscha — faqat 1-kitob (29.12.2026: avval 12-darsda to'xtab qolardi) */
      cb(ru + x.sahifa, x);
    }).catch(function () { cb(null); });
  }
  /* kirishda tanlov (29.11.2026): yo'l yarim qolgan bo'lsa — «Давом этиш — N-савол» yoki «Бошидан бошлаш» (sahifa tiklashda chaqiradi) */
  function tanlov() {
    if (!kirmi() || !QZ.length) return false;
    var u = -1; for (var i = 0; i < QZ.length; i++) if (QZ[i].ch == null) { u = i; break; }
    if (u <= 0) return false;
    /* sonlar butun dars bo'yicha (29.12.2026): yo'l uzunligi xato qayta so'ralganda oshadi — «16-савол / 28» darsdagi 27 bilan mos kelmasdi */
    var B = hovuz(), y = B.filter(function (q) { return H[hk(q)] === 1; }).length;
    natV('<div class="nh sar"><i>' + (B.length - y) + '</i><h3>Яна ' + (B.length - y) + ' та савол қолди</h3><p><b>' + y + ' / ' + B.length + '</b> савол тўғри ечилди</p></div>' + natQ(B) +
      '<div class="na"><button class="nb pr" onclick="QTX.davom()">Давом этиш</button><button class="nb" onclick="QTX.boshdan()">Бошидан бошлаш</button></div>' +
      '<div class="nt bir"><a href="' + uy() + '">' + NI.uy + 'Бош саҳифа</a></div>');
    return true;
  }
  function davom() { for (var i = 0; i < QZ.length; i++) if (QZ[i].ch == null) { qi = i; break; } qshow(); }
  function boshdan() { BOSH = 1; qstart(); }
  window.QTX = { plan: plan, ops: ops, mos: mos, show: show, ans: ans, fb: fb, iz: iz, savol: savol, bq: bq, qv: qv, TUR: TUR,
                 kir: kir, kirYuk: kirYuk, kirmi: kirmi, res: res, takror: takror, nav: nav, tanlov: tanlov, davom: davom, boshdan: boshdan,
                 oldinga: oldinga, qismJoy: qismJoy, dtugadi: dtugadi };
})();
