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
     z — zanjir nomi (bir xil z li savollar ketma-ket, bir kirishda chiqadi).
     `QTUR._kir` bo'lsa (savol-tuzatish.json → "kir"): dars savollari — bank, har kirishda 10–12 tasi (avval oldingi xatolar,
     keyin hali chiqmaganlar qavat tartibida); javoblar tarixi S.q.k da ({«kalit:tur»: 1/0}); izoh to'g'ri javobda ham, o'zi o'tmaydi.
     _kir.qv — harakat savollarining qavati («qator-so'z»: 1–3).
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
  var KM = 12, KN = 10;                       /* kirish: 10–12 savol */
  var H = {}, TK = 0;                         /* H — javoblar tarixi; TK — «Такрорлаш» (hammasi aralash) */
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
      '.qo button b.qtx{font-family:inherit;font-size:16px;line-height:1.45;font-weight:500;padding:4px 2px}' +
      '.qs .qw{cursor:pointer;border-bottom:2px dashed var(--bd);border-radius:6px;padding:0 3px}' +
      '.qs .qw.ok{background:rgba(22,163,74,.2);border-bottom-color:#16a34a}.qs .qw.no{background:rgba(220,38,38,.18);border-bottom-color:#dc2626}' +
      '.qs .qbl{display:inline-block;min-width:3.2em;border-bottom:2px dashed var(--ac);border-radius:0}.qs .qbl.ok{min-width:0;border:0;color:#16a34a}' +
      '.qs .qt.qp{padding:0;border-radius:4px}' +
      '.qkz{flex:1;min-width:0;display:flex;gap:7px;justify-content:center}.qkr .qkz{margin:14px 0 6px}.qnv.qkn{gap:6px}.qnv.qkn button{width:32px;flex:none}' +
      '.qkb{flex:var(--n) 1 0;min-width:58px;display:flex;flex-direction:column;gap:4px}.qkb b{font-size:11px;letter-spacing:-.2px;font-weight:600;color:var(--mu,#8a877c);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.qkb.on b{color:#c76a1c}.qkb.ok b{color:#16a34a}.qkb span{display:flex;gap:2px}' +
      '.qkb i{flex:1;max-width:14px;min-width:3px;height:9px;border-radius:3px;background:var(--bd)}.qkb i.ok{background:#16a34a}.qkb i.no{background:#dc2626}' +
      '.qkb i.hz{box-shadow:0 0 0 2px #e8893a}.qkb i.hz:not(.ok):not(.no){background:var(--cd,#fff)}.qkb i[data-i]{cursor:pointer}' +
      '.qkm{text-align:center;font-size:12px;color:var(--mu,#8a877c);margin:-2px 0 8px}.qkm b{color:#c76a1c;font-weight:600}' +
      '.qkk{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px;font-size:13px;color:var(--mu,#8a877c);margin:2px 0 10px}' +
      '.qkk span{padding:2px 9px;border-radius:10px;border:1px solid var(--bd);color:var(--tx)}.qkk span.no{border-color:#dc2626;color:#dc2626}' +
      '.qktb{position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:9999;background:#16a34a;color:#fff;font-weight:600;font-size:15px;' +
      'padding:9px 18px;border-radius:22px;box-shadow:0 6px 18px rgba(0,0,0,.18);animation:qktb 2.6s ease forwards;pointer-events:none;white-space:nowrap}' +
      '@keyframes qktb{0%{opacity:0;transform:translate(-50%,-12px) scale(.9)}12%{opacity:1;transform:translate(-50%,0) scale(1.04)}20%{transform:translate(-50%,0) scale(1)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-8px)}}' +
      '.qkd{text-align:center;font-weight:700;color:#16a34a;margin:10px 0}';
    document.head.appendChild(st);
  }

  /* qism belgisi (28.11.2026): so'zning bir qismi (وَالِدِ | ي) — oraliqda harflar ulanishi uzilmasin (ZWJ) */
  var ULANMAS = 'اأإآٱدذرزوؤةء';
  function oxHarf(s) { s = s.replace(/[ً-ٰٟـ]/g, ''); return s.charAt(s.length - 1); }
  function boshHarf(s) { s = s.replace(/[ً-ٰٟـ]/g, ''); return s.charAt(0); }
  function ulanadi(a, b) { return !!a && !!b && /[ؠ-ي]/.test(a) && ULANMAS.indexOf(a) < 0 && /[ؠ-ي]/.test(b) && b !== 'ء'; }
  function qism(v, p) {
    var w = String(v).replace(/<[^>]*>/g, ''), i = w.lastIndexOf(p);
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
  /* kirish: avval oldingi xatolar, keyin hali chiqmaganlar (qavat tartibida; zanjir bo'linmaydi), 10–12 ta */
  function kirish(B) {
    var X = B.filter(function (q) { return H[hk(q)] === 0; }).slice(0, KM), out = X.slice(), yangi = [];
    var U = guruh(B.filter(function (q) { return H[hk(q)] == null; }));
    U = U.map(function (g, i) { return [qv(g[0]), i, g]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    for (var i = 0; i < U.length; i++) {
      var g = U[i][2];
      if (out.length >= KN && out.length + g.length > KM) break;
      out = out.concat(g); yangi = yangi.concat(g);
    }
    return X.concat(B.filter(function (q) { return yangi.indexOf(q) >= 0; }));
  }
  function aralash(G) {
    for (var a = G.length - 1; a > 0; a--) { var b = Math.floor(Math.random() * (a + 1)), x = G[a]; G[a] = G[b]; G[b] = x; }
    return [].concat.apply([], G);
  }
  function plan(Z) {
    var B = bank(Z);
    if (!kirmi()) return B;
    if (TK) { TK = 0; return aralash(guruh(B)); }
    return kirish(B);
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
    var B = hovuz(), tam = function () { return QAV.map(function (x, i) { var Q = B.filter(function (q) { return qv(q) === i + 1; });
      return Q.length > 0 && Q.every(function (q) { return H[hk(q)] === 1; }); }); }, old = tam();
    (Z || []).forEach(function (q) { if (q.ch != null) H[hk(q)] = q.ok ? 1 : 0; });
    tam().forEach(function (t, i) { if (t && !old[i]) tabrik(QAV[i] + ' тугади ✓'); });   /* bo'lim tugaganda tabrik (29.11.2026) */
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
  function qator(l, tw, cls, tap, alm, part) {
    var h = '';
    soz(l).forEach(function (w, j) {
      var x = info(w), k = l + '-' + j, i = tap ? tap.indexOf(k) : -1, v = alm && alm[j] != null ? alm[j] : x.v,
          qp = j === tw && part ? qism(v, part) : null;
      h += '<span data-q="' + k + '"' + (j === tw && !qp ? ' class="qt"' : (i >= 0 ? ' class="qw" data-x="' + i + '" onclick="qans(this)"' : '')) + '>' + (qp || v) + '</span>' + x.pu + ' ';
    });
    return '<div class="qs' + (cls ? ' ' + cls : '') + '">' + h + '</div>';
  }
  function show() {
    var q = QZ[qi], l = q.l, d = T()[kk(q)] || {}, tap = TAP[q.t] ? q.o.map(function (x) { return x.k; }) : null, ctx = '', tg = '', tw = q.w, alm = null;
    if (q.t === 'f' || q.t === 'x') tw = -1;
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
    var tr = TR[l].map(function (t) { return t[0]; }).join(' ');
    var nv = '<div class="qnv"><button onclick="qgo(-1)"' + (qi == 0 ? ' disabled' : '') + '>‹</button><span class="qhd"><span>Савол ' + (qi + 1) + ' / ' + QZ.length + '</span><span>Тўғри: ' + qsc + '</span></span><button onclick="qgo(1)">›</button></div>';
    document.getElementById('p3').innerHTML = '<div class="qbox">' + (kirmi() ? nav() : nv) + '<div class="qsv">' + savol(q) + '</div>' +
      ctx + qator(l, tw, '', tap, alm, q.t === 'b' || q.t === 'x' || q.t === 'f' ? null : d.p) + '<div class="qtr">' + tr + '</div>' + tg +
      '<div class="qf" id="qf"></div><div class="qb hide" id="qb"><button class="pr" onclick="qgo(1)">' + (qi == QZ.length - 1 ? 'Натижа' : 'Кейинги') + '</button></div></div>';
    if (q.ch != null) fb(q);
  }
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
  /* 3 bo'lim chizig'i (28.11.2026, foydalanuvchi: «mashq ichida 3 ta bo'lim borligini bildirib turadigan ko'rinish»): har savol — katak
     (yashil — to'g'ri, qizil — xato, keyingi kirishda qaytadi; ramka — hozirgisi); hozirgi bo'lim nomi to'q sariq, tugagani ✓ yashil */
  function zol(B, cur, cq, san) {   /* san — sonni ham yozish (natija oynasi; kartada joy tor — faqat nom) */
    var ix = {}; (QZ || []).forEach(function (q, i) { ix[hk(q)] = i; });   /* shu kirishdagi katak bosilsa — o'sha savolga (29.11.2026) */
    return QAV.map(function (nom, i) {
      var Q = B.filter(function (q) { return qv(q) === i + 1; });
      if (!Q.length) return '';
      var y = Q.filter(function (q) { return H[hk(q)] === 1; }).length, tam = y === Q.length;
      return '<div class="qkb' + (tam ? ' ok' : cq === i + 1 ? ' on' : '') + '" style="--n:' + Q.length + '"><b>' + nom + (tam ? ' ✓' : san ? ' ' + y + '/' + Q.length : '') + '</b><span>' +
        Q.map(function (q) { var k = hk(q), h = H[k]; return '<i class="' + (h === 1 ? 'ok' : h === 0 ? 'no' : '') + (k === cur ? ' hz' : '') + '"' + (k in ix ? ' data-i="' + ix[k] + '" onclick="qi=' + ix[k] + ';qshow()"' : '') + '></i>'; }).join('') + '</span></div>';
    }).join('');
  }
  /* kirishli darsda savol kartasining tepasi: «Савол N / M · Тўғри» o'rnida — 3 bo'lim chizig'i (sahifa qans uchun .qhd yashirin turadi) */
  function nav() {
    var q = QZ[qi];
    return '<div class="qnv qkn"><button onclick="qgo(-1)"' + (qi == 0 ? ' disabled' : '') + '>‹</button><div class="qkz" id="qkz">' + zol(hovuz(), q ? hk(q) : '', q ? qv(q) : 0) +
      '</div><button onclick="qgo(1)">›</button><span class="qhd" hidden><span></span><span></span></span></div>' +
      (q ? '<div class="qkm"><b>' + QAV[qv(q) - 1] + '</b> — <span>' + QAM[qv(q) - 1] + '</span></div>' : '');
  }
  function yangila() { var e = document.getElementById('qkz'), q = QZ[qi]; if (e && q && kirmi()) e.innerHTML = zol(hovuz(), hk(q), qv(q)); }
  /* kirishli dars natijasi: shu kirish, xatolar, qavatlar holati, «Давом этиш (N та)» yoki «Ҳаммаси ечилди» + «Такрорлаш» */
  function res() {
    kir(QZ);
    var B = hovuz(), mis = QZ.filter(function (q) { return q.ch != null && !q.ok; }), sc = QZ.filter(function (q) { return q.ok; }).length;
    /* dars natijasi (shell.js natija80, yol.html yigish) — «Асосий» qavatdan: data-asos «to'g'ri/jami», hali tugamagan bo'lsa «-» */
    var A = B.filter(function (q) { return qv(q) === 1; }), asos = A.every(function (q) { return H[hk(q)] != null; }) ?
        A.filter(function (q) { return H[hk(q)] === 1; }).length + '/' + A.length : '-';
    var h = '<div class="qbox"><div class="qhd"><span>Натижа</span></div>' + (QZ.length ? '<div class="qsc" data-asos="' + asos + '">' + sc + ' / ' + QZ.length + '</div>' : '');
    if (mis.length) {
      h += '<div class="qq">Хато қилинган сўзлар:</div>';
      mis.forEach(function (q) {
        var k = bz(kk(q)), o = get(k), d = T()[kk(q)] || {}, am = TRK[k];
        h += '<div class="g"><div class="hd"><span class="ar vw">' + (d.p || o.v) + '</span><div class="mn"><div>' + (q.t ? arw(iz(q)) : (am ? arw(am[1]) : mainLine(k))) + '</div></div></div></div>';
      });
    }
    h += '<div class="qkr"><div class="qkz">' + zol(B, '', 0, 1) + '</div></div>';
    var K = kirish(B), n = K.length;
    if (!n) h += '<div class="qkd">Ҳаммаси ечилди</div>';
    else {   /* keyingi kirishda nima bor (29.11.2026) */
      var xt = K.filter(function (q) { return H[hk(q)] === 0; }).length;
      h += '<div class="qkk"><b>Кейинги киришда:</b>' + (xt ? '<span class="no">Хатолар ' + xt + '</span>' : '') + QAV.map(function (nom, i) {
        var c = K.filter(function (q) { return H[hk(q)] == null && qv(q) === i + 1; }).length;
        return c ? '<span>' + nom + ' ' + c + '</span>' : '';
      }).join('') + '</div>';
    }
    h += '<div class="qb">' + (QZ.length ? '<button onclick="qi=QZ.length-1;qshow()">‹ Саволларга қайтиш</button>' : '') +
      (n ? '<button class="pr" onclick="qstart()">Давом этиш (' + n + ' та)</button>' : '<button class="pr" onclick="QTX.takror()">Такрорлаш</button>') + '</div></div>';
    document.getElementById('p3').innerHTML = h;
  }
  function takror() { TK = 1; qstart(); }
  window.QTX = { plan: plan, ops: ops, mos: mos, show: show, ans: ans, fb: fb, iz: iz, savol: savol, bq: bq, qv: qv, TUR: TUR,
                 kir: kir, kirYuk: kirYuk, kirmi: kirmi, res: res, takror: takror, nav: nav };
})();
