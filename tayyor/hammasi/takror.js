/* «Машқ» hisobi: javoblar jurnali, so'z holati (4 pog'ona), ikki bo'lim navbati — «Ўрганиш» va «Такрор».
   Ekransiz modul — brauzerda window.Takror, Node'da require (server reytingi ham shu faylni ishlatadi — api/_rey.js).
   Haqiqat manbasi — jurnal: [kartaId, vaqt (ms), baho (1 — bilmadi, 3 — bildi), sarflangan ms] + so'z belgilari (W.a «Биламан»,
   W.b «Билмайман» — bosilgan vaqt). Holat har safar shulardan qayta hisoblanadi (serverda ham xuddi shunday — aldab bo'lmaydi).
   Karta raqamlari data/lugat.json va data/mashq.json dagi o'zgarmas id'dan: w12a (arabcha → ma'no),
   w12u (ma'no → arabcha), w12o (ovoz → ma'no), w12s (shakllari: ko'plik / fe'l shakllari / harf turi), q5 (so'z oxiri harakati). Batafsil: docs/texnik.md 14.

   23.11.2026 (foydalanuvchi: «mashqlar juda ko'payib ketyapti»; «o'rganayotgan so'zlarga alohida mashq, takror qiladiganlarga alohida»):
   FSRS jadvali o'rniga aniq yo'l — har so'z (va har mashq savoli) bitta «birlik»:
     билмайман / ўрганяпман → «Ўрганиш»: kuniga bir marta; turli kunlarda ketma-ket BILDI (3) marta to'g'ri → «биламан»;
     «Биламан» tugmasi → darhol «биламан»;
     биламан → KUTISH (7) kundan keyin «Такрор»da 1-tekshiruv, to'g'ri bo'lsa yana KUTISH2 (21) kundan keyin 2-tekshiruv:
     to'g'ri → «мустаҳкам» (boshqa hech qayerda so'ralmaydi); jami ~1 oy (xatosiz — 1, 2, 3, 10, 31-kun);
     «Билмайман» belgisi (istalgan pog'onada) → «билмайман», yo'l boshidan.
   23.11.2026 kech (foydalanuvchi: «bitta xato hammasini ortga qaytarishi to'g'rimi?» → taklif, «ha shunday qil»; Anki/Leitner'dagi kabi
   yumshoq): xato «билмайман»ga tushirmaydi — ўрганяпманda xato → 0/3 (ўрганяпманda qoladi); биламан (yoki мустаҳкам) da xato →
   ўрганяпман 2/3 (shu kun sanalmaydi — ertasi to'g'ri bo'lsa yana биламан, tekshiruvlar yana 7 + 21). «Билмайман» — faqat o'quvchi belgisi.

   08.12.2026 (foydalanuvchi: «hamma bosib yuborsa, bilmaganlarni ham bosib yuborish mumkinmi … har bir savol variantli bo'lgani yaxshi
   emasmi?» → taklif va chizma → «o'ylab eng yaxshisini topib qilaver»): so'z kartasida baho o'quvchining «Билдим / Билмадим»idan emas,
   tanlangan variantdan — to'g'ri variant = 3, xato variant yoki «Билмадим» tugmasi = 1 (jurnal va karta raqamlari o'zgarmadi).
   Variantlarni shu modul tanlaydi (yarat().variant — pastda «VARIANTLAR»); sahifa faqat chizadi. «Билган» reytingiga o'zi «Биламан» deb
   belgilagan so'z 1-tekshiruvdan o'tgachgina kiradi (birlik().oz, hisob().tasdiq).

   08.12.2026 kech (foydalanuvchi: «ba'zi odamlar statistikadan so'z yodlashdan chiqib qoldi … Qahramon 800 qanchadir» → «O'zi bilaman
   deganlarni ham qo'shish kerakmi yo shunday qolgani yaxshimi» → taklif → «Yaxshi»): BELGI TEKSHIRUVI — «Биламан» bosilganda (yoki
   «Бугунги машқ»da hali tekshirilmagan belgiga — 28.12.2026, avval «Луғат»dagi «Текшириш» tugmasi) shu so'zga bitta variantli savol (7 kunlik «Биламан текшируви» kartasi — karta(u, 't'), 6 variant).
   Javob jurnalga «w<id>b» kaliti bilan (bKalit — so'z birligi): to'g'ri → oz = 0, «Билган»da darhol sanaladi, 7 kunlik tekshiruv o'z
   kunida qoladi (h o'zgarmaydi); xato → sahifa belgini oladi, javob oddiy xato bo'lib so'z ўрганяпман 0/3 ga tushadi. Shu kuni shu so'zda
   xato bo'lgan bo'lsa (x.xk) — to'g'ri javob oz ni olmaydi (bir kunda qayta-qayta tavakkal bosib bo'lmasin). Ball bermaydi (kunHisob,
   ballEski — «w…b» o'tkaziladi): belgi avval ham ball bermasdi. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Takror = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var KUN = 86400000;
  var SOZ = {
    yangiQ: 5,        // kuniga yangi mashq savoli. Yangi SO'Z chegarasi yo'q (26.11.2026, foydalanuvchi: «konkretniy bo'laversin» — dars 80% bo'lgan
                      // kuni uning hamma yangi so'zi «Машқ»ga tushadi; avvalgi 10 / 15 / 20 va «Яна N та сўз» olib tashlandi)
    bildi: 3,         // «биламан»: turli kunlarda ketma-ket shuncha to'g'ri javob
    kutish: 7,        // «биламан»dan keyin «Такрор»da 1-tekshiruvgacha kun
    mtak: 30,         // «Мустаҳкамни такрорлаш»: oxirgi javobdan shuncha kun o'tgach so'z yana navbatda (ixtiyoriy mashq)
    kutish2: 21,      // 1-tekshiruvdan keyin 2-tekshiruvgacha kun (to'g'ri → «мустаҳкам»)
    qattiq: 1797188400000   // 14.12.2026 00:00 (Toshkent, dushanba) — shu vaqtdan: xato qilingan kuni qayta topilgan javob o'sha kunga sanalmaydi (pastda birlik())
  };
  /* 08.12.2026 — «KUNNING BIRINCHI JAVOBI HAL QILADI» so'z kartasida ham (variantli javob bilan birga; foydalanuvchi: «o'ylab eng yaxshisini
     topib qilaver»). Sabab: xato javobdan keyin to'g'ri javob ko'rsatiladi va so'z shu mashq oxirida yana so'raladi — endi u variantdan
     tanlanadi, ya'ni hozirgina ko'rilgan javobni bosish kifoya; shu «to'g'ri» kun sanalsa, so'zni bilmasdan ham uch kunda «биламан» qilib
     (va har kuni +10 olib) bo'lardi — variantli javobning ma'nosi qolmasdi. Foydalanuvchining 28.11.2026 dagi savollar qoidasi («xato qilingan
     kuni qayta to'g'ri topilsa — ball yo'q: to'g'ri javob ko'rsatilgan») so'z kartasiga ham: xato qilingan kuni qayta topilgan javob —
     takror (o'sha kungi mashqni tugatadi), lekin chiziq to'lmaydi (birlik: k = shu kun) va ball bermaydi (kunHisob). Ertasi birinchi urinishda
     topilsa — sanaladi. Tekshiruvlarda (7 / 21 kun) avval ham shunday edi. Hafta o'rtasida reyting aralashmasin deb — dushanbadan (SOZ.qattiq =
     REY.QAT); undan oldingi javoblar avvalgi qoida bilan qoladi (o'tgan natijalar o'zgarmaydi). */

  /* Birlik holati (so'z yoki mashq savoli). evs — shu birlik javoblari [kartaId, t, baho], a / b — «Биламан» / «Билмайман» bosilgan
     vaqt (eski yozuvlarda 1 — eng boshida), kun — vaqt → kun raqami. Natija:
     st — 'b' билмайман | 'o' ўрганяпман | 'g' биламан | 'm' мустаҳкам; d — ketma-ket to'g'ri kunlar (0..); g — «биламан» bo'lgan vaqt;
     h — 1-tekshiruvdan o'tgan vaqt (0 — hali); m — «мустаҳкам» bo'lgan vaqt; ok / no — to'g'ri / xato javoblar soni; n — javoblar soni;
     t0 — birinchi javob vaqti; lt / lb — oxirgi javob vaqti va bahosi; bl — «Билмайман» belgisi (to'g'ri javobgacha);
     oz — 1: «биламан» o'quvchining o'z belgisidan («Биламан» tugmasi), hali birorta tekshiruvdan o'tmagan (08.12.2026: «Билган» reytingiga
     kirmaydi — tasdiq() pastda; 1-tekshiruvdan o'tsa, javoblar bilan topilsa yoki belgi tekshiruvida («w…b», tepada) to'g'ri topsa — 0);
     m1 — birinchi marta «мустаҳкам» bo'lgan javob vaqti, o1 — o'z belgisi 1-tekshiruvda birinchi tasdiqlangan vaqt (keyingi xatodan o'zgarmaydi — ball uchun);
     mm — «мустаҳкам»ga har chiqqan vaqti (unutib, qayta chiqqani ham), mt — mustahkam bo'lgandan keyingi to'g'ri takrorlar soni;
     b1 — javoblari bilan (3 kun) birinchi marta «биламан»ga chiqqan vaqt; tekshiruvda yiqilib 2/3 dan qaytgani (tus) — chiqish emas (29.12.2026, ball uchun);
     xk — oxirgi xato javob kuni (belgi tekshiruvi shu kuni sanalmaydi). */
  function birlik(evs, a, b, kun, cfg) {
    cfg = cfg || SOZ;
    var x = { st: 'o', d: 0, k: null, g: 0, h: 0, m: 0, m1: 0, mm: [], mt: 0, b1: 0, tus: 0, o1: 0, oz: 0, xk: null, ok: 0, no: 0, n: 0, t0: 0, lt: 0, lb: 0, bl: false };
    var e = (evs || []).slice(), i;
    if (b) e.push([null, +b || 1, 'B']);
    if (a) e.push([null, +a || 1, 'A']);
    e.sort(function (p, q) { return p[1] - q[1]; });
    for (i = 0; i < e.length; i++) {
      var t = e[i][1], v = e[i][2];
      if (v === 'B') { x.tus = 0; x.d = 0; x.k = null; x.g = 0; x.h = 0; x.m = 0; x.oz = 0; x.bl = true; continue; }
      if (v === 'A') { if (!x.g && !x.m) { x.g = t; x.h = 0; x.oz = 1; x.bl = false; } continue; }
      x.n++; if (!x.t0) x.t0 = t; x.lt = t; x.lb = v;
      if (v === 1) {
        x.no++; x.xk = kun(t);
        if (x.g || x.m) { x.tus = 1; x.d = cfg.bildi - 1; x.k = kun(t); x.g = 0; x.h = 0; x.m = 0; x.oz = 0; }   // биламан/мустаҳкам → ўрганяпман 2/3
        else { x.tus = 0; x.d = 0; x.k = t >= (cfg.qattiq || Infinity) ? kun(t) : null; }              // ўрганяпман → 0/3 (belgi bo'lsa — билмайман); qattiq dan: shu kun sanalmaydi
        continue;
      }
      x.ok++; x.bl = false;
      if (x.m) { x.mt++; continue; }   /* mt — mustahkam bo'lgandan keyingi to'g'ri takrorlar soni (karta turi navbati uchun) */
      if (x.g) {
        if (!x.h) {
          if (kun(t) >= kun(x.g) + cfg.kutish) { if (e.some(function (q) { return q[2] === 'A' && q[1] === x.g; }) && !x.o1) x.o1 = t; x.h = t; x.oz = 0; }
          else if (x.oz && /[ab]$/.test(e[i][0] || '') && kun(t) !== x.xk) x.oz = 0;   /* belgi tekshiruvi (b — ✓ bosilganda, a — «Бугунги машқ»da; 28.12.2026) — «Билган»ga darhol */
        }
        else if (kun(t) >= kun(x.h) + cfg.kutish2) { x.m = t; x.mt = 0; x.mm.push(t); if (!x.m1) x.m1 = t; }   /* mm — «мустаҳкам»ga har chiqqan vaqti (qayta chiqqani ham — ball uchun) */
        continue;
      }
      var dk = kun(t); if (dk !== x.k) { x.k = dk; x.d++; }
      if (x.d >= cfg.bildi) { x.g = t; x.h = 0; x.oz = 0; if (!x.b1 && !x.tus) x.b1 = t; }
    }
    x.st = x.m ? 'm' : x.g ? 'g' : x.bl && !x.d ? 'b' : 'o';
    return x;
  }
  /* «Билган» reytingi uchun: so'z tekshirilganmi (08.12.2026, foydalanuvchi qarorni Claude'ga qoldirdi: «o'ylab eng yaxshisini topib
     qilaver» — variantli mashq bilan birga: reytingda faqat test bilan tasdiqlangan so'z). мустаҳкам — ha; биламан — javoblari bilan
     topilgan yoki o'zi belgilab 1-tekshiruvdan o'tgan bo'lsa. O'zi belgilagan, hali tekshirilmagan so'z o'quvchining o'z ko'rinishlarida
     avvalgidek «биламан» (zina, «Луғат», bosh sahifa) — faqat reyting sanamaydi. 26.11.2026 dagi «darhol sanaladi» o'rniga. */
  function tasdiq(x) { return !!x && (x.st === 'm' || x.st === 'g' && !x.oz); }
  /* «биламан» birlik «Такрор»da qaysi kuni so'raladi (kun raqami): 1-tekshiruv — g + kutish, 2-si — h + kutish2 */
  /* 28.12.2026 (ish/kutyapti): o'zi «Биламан» deb belgilagan, hali test bilan tasdiqlanmagan so'z (oz) — 7 kun kutmaydi, shu kunning o'zida
     «Бугунги машқ»da; belgilagan kuni o'sha so'zda xato qilgan bo'lsa — ertasi kuni (o'sha kungi to'g'ri javob tasdiqlamaydi — birlik()) */
  function muddat(x, kun, cfg) { cfg = cfg || SOZ; return x.h ? kun(x.h) + cfg.kutish2 : x.oz ? kun(x.g) + (x.xk === kun(x.g) ? 1 : 0) : kun(x.g) + cfg.kutish; }
  /* jurnal kartasi → birlik kaliti: w12a / w12u / w12o / w12s → w12; q5 → q5 */
  function bKalit(id) { var m = /^(w\d+)[auosb]$/.exec(id);   /* b — belgi tekshiruvi (08.12.2026) */ return m ? m[1] : /^q\d+$/.test(id) ? id : null; }
  /* butun jurnal → {birlik: [javoblar]} (vaqt tartibida) */
  function guruhla(jurnal) {
    var EV = {};
    (jurnal || []).forEach(function (e) { var u = e && bKalit(e[0]); if (u && typeof e[1] === 'number') (EV[u] = EV[u] || []).push(e); });
    for (var u in EV) EV[u].sort(function (p, q) { return p[1] - q[1]; });
    return EV;
  }
  /* so'z holatlari (server reytingi uchun ham): jurnal, so'z belgilari W ({a, b}), tz (daqiqa, getTimezoneOffset kabi) → id → holat */
  function holatlar(jurnal, W, tz, ids) {
    var EV = guruhla(jurnal), A = (W && W.a) || {}, B = (W && W.b) || {}, o = {}, kun = kunF(tz);
    (ids || Object.keys(EV).filter(function (u) { return u[0] === 'w'; }).map(function (u) { return u.slice(1); }).concat(Object.keys(A), Object.keys(B)))
      .forEach(function (id) { if (!o[id]) o[id] = birlik(EV['w' + id], A[id], B[id], kun); });
    return o;
  }
  function kunF(tz) { tz = +tz || 0; return function (t) { return Math.floor((t - tz * 60000) / KUN); }; }

  /* 19.11.2026 (foydalanuvchi): ma'nosi «маъносиз» harflar (ibtido وَ, zoida بِ) ham yodlanadi — karta «Вазифаси?» (takror.html),
   «Арабчаси?» kartasi yo'q. Ruschada asl o'zbekcha ma'no `uzA` da (ru.js). */
/* 08.12.2026: bog'lovchi harfning (وَ، فَـ) hamma ma'nosi bitta ro'yxatda (uz), kartaniki — `hm` raqami bilan (27.11.2026 dan);
   avval faqat uz[0] ga qaralgani uchun «маъносиз — янги гап бошланади (истиъноф вови)» kartasi «Маъноси?» deb chiqardi. */
function manosizR(r) { var u = (r.uzA || r.uz) || []; return /^\s*(\d+\.\s*)?маъносиз/i.test(u[r.hm || 0] || u[0] || ''); }
function manosiz(n) { return n.m.every(manosizR); }

/* 21.11.2026 (foydalanuvchi: «...га», «...ҳам» kabi ma'noga arabchasi ko'p — bilib bo'lmaydi): «Арабчаси?» kartasi faqat javobi bitta
   bo'lsa. Yo'q: harflar (`tur` harf) va biror ma'no qismi butun lug'atda boshqa so'zda ham bor so'zlar («келмоқ» — جَاءَ va أَتَى,
   muzakkar/muannas jufti ham). Ular faqat «Маъноси?» (gap bilan). Ma'no — o'zbekcha asli (ruschada `uzA`), qavs ichi hisobga olinmaydi. */
function qismlar(r) {
  var o = [];
  ((r.uzA || r.uz) || []).forEach(function (u) {
    u.replace(/\([^()]*\)/g, ' ').split(/(?:^|\s)\d+\.\s*|[;,]/).forEach(function (q) {
      q = q.toLowerCase().replace(/\.{2,}|…|[«»"!?]/g, ' ').replace(/\s+/g, ' ').trim();
      if (q && !/^маъносиз/.test(q)) o.push(q);
    });
  });
  return o;
}
function yalangA(x) { return String(x || '').replace(/[ً-ٰٟـ.\s؟?…-]/g, '').replace(/[أإآ]/g, 'ا'); }
function sinonim(lugat) {                                  /* → function(n): shu kartaning «Арабчаси?»si noaniqmi */
  var QM = {};
  lugat.forEach(function (r) { qismlar(r).forEach(function (q) { (QM[q] = QM[q] || []).push(r); }); });
  function bir(a, b) { return (a.asl || a.id) === (b.asl || b.id) || yalangA(a.ar) === yalangA(b.ar); }
  return function (n) {
    return manosiz(n) || n.m.some(function (r) {
      return r.tur === 'harf' || qismlar(r).some(function (q) { return QM[q].some(function (x) { return !bir(x, r); }); });
    });
  };
}

/* ---- HARFLARDAN YIG'ISH (08.12.2026; «Мустаҳкамга чиқади» tekshiruvi — tepada karta() izohi) ----
   yigSoz(ar) — so'zning harakatsiz yozilishi (yig'iladigan harflar) yoki null: bir necha so'zli yozuv («أَحَدَ عَشَرَ»), ikki yozilishli
   («مِائَةٌ، مِئَةٌ»), qo'shimcha olmosh («..كَ»), 2 harfdan qisqa yoki 10 dan uzun — yig'ilmaydi (o'rniga 6 variantli «Арабчаси?»).
   Harakat, shadda, sukun, tatvil, xanjar alif olinadi; ٱ → ا; savol so'zi oxiridagi «؟» ham. Hamza o'rni (أ إ ؤ ئ ء), ة / ه, ى / ي —
   harf sifatida qoladi (shular ham tekshiriladi). */
var YHAR = /[\u064B-\u065F\u0670\u0640]/g;
function yigSoz(ar) {
  var s = String(ar || '').normalize('NFC').replace(YHAR, '').replace(/\u0671/g, '\u0627').replace(/\s*\u061F$/, '');
  return /^[\u0621-\u064A]{2,10}$/.test(s) ? s : null;
}
/* chalg'ituvchi harflar — so'zdagi harflarga shakli yoki tovushi yaqinlari (so'zda bor harf chalg'ituvchi bo'lmaydi) */
var YOX = (function () {
  var M = {};
  ['\u0628\u062A\u062B\u0646\u064A', '\u062C\u062D\u062E', '\u062F\u0630', '\u0631\u0632', '\u0633\u0634', '\u0635\u0636', '\u0637\u0638',
   '\u0639\u063A', '\u0641\u0642', '\u0643\u0642', '\u0647\u0629', '\u0629\u062A', '\u0627\u0623\u0625\u0622\u0649', '\u0648\u0624',
   '\u064A\u0649\u0626', '\u0621\u0623\u0625\u0624\u0626', '\u0633\u0635', '\u062A\u0637', '\u062F\u0636', '\u0630\u0632\u0638', '\u062D\u0647', '\u0621\u0639']
    .forEach(function (g) { g.split('').forEach(function (a) { g.split('').forEach(function (b) { if (a !== b) (M[a] = M[a] || {})[b] = 1; }); }); });
  return M;
})();
var YKOP = '\u0627\u0644\u0645\u0646\u064A\u0648\u0647\u0631\u062A\u0628\u0633\u0639\u0642\u062F'.split('');   /* yetmasa — ko'p uchraydigan harflar */
function aralash(a, rnd) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
/* → { soz: harakatsiz so'z, harf: [harflari], tosh: [aralash toshlar: harflar + 2–3 chalg'ituvchi] } yoki null */
function yigTosh(ar, rnd) {
  var s = yigSoz(ar); if (!s) return null;
  rnd = rnd || Math.random;
  var h = s.split(''), bor = {}, ol = {}, nom = [], k = h.length <= 5 ? 3 : 2, i;
  h.forEach(function (x) { bor[x] = 1; });
  h.forEach(function (x) { for (var y in (YOX[x] || {})) if (!bor[y] && !ol[y]) { ol[y] = 1; nom.push(y); } });
  var ort = aralash(nom, rnd).slice(0, k);
  for (i = 0; ort.length < k && i < YKOP.length; i++) if (!bor[YKOP[i]] && ort.indexOf(YKOP[i]) < 0) ort.push(YKOP[i]);
  var tosh = h.concat(ort);
  for (i = 0; i < 12; i++) { aralash(tosh, rnd); if (tosh.join('').indexOf(s) < 0) break; }   /* so'z toshlar orasida to'g'ri tartibda yonma-yon chiqib qolmasin */
  return { soz: s, harf: h, tosh: tosh };
}

/* ---- VARIANTLAR uchun yordamchilar (08.12.2026; yarat().variant — pastda) ---- */
/* variantda ko'rinadigan ma'no: kartaning o'z ma'nosi (km — gapga mos, bog'lovchi harfda shu darsdagi ma'no), fe'lda «-моқ» (kartada
   uch shakl turadi — 26.11.2026 qoidasi). Raqam bitta bo'lsa olib tashlanadi (takror.html mano1 kabi). Ruschada uz/km — ruscha (ru.js). */
function vMatn(r) {
  var u = sonM(((r.tur === 'fel' ? r.uz : (r.km || r.uz)) || [])[0] || '');
  return (u.match(/(^|[\s;,])\d+\./g) || []).length > 1 ? u : u.replace(/^\d+\.\s*/, '');
}
/* ---- KO'PLIK MA'NOSI (31.12.2026, `ish/kopligi-karta`; foydalanuvchi, 101-dars عِلْمٌ kartasi skrinshoti: savol «(кўплиги) табиий фанлар», to'g'ri javob
   birlikda — عِلْمٌ → taklif → «Hammasini tuzat»; qoida — docs/qoidalar/lugat.md 4c) ----
   Lug'atda ma'no so'zning KO'PLIGIGA tegishli bo'lsa, «(кўплиги) …» bilan boshlanadi (kopM). Unda «Арабчаси?» va harflardan yig'ishning javobi —
   ko'plik shakli (arM: jam[0]), variantlari ham ko'plikda. sonM — son izohi savol va variantlarda yozilmaydi: «(кўплиги) табиий фанлар» → «табиий фанлар»,
   «бола, гўдак; (кўплиги) фарзандлар» → «бола, гўдак», «адабиёт (кўплиги: тил-адабиёт)» → «адабиёт». To'liq yozuvi — «Луғат»da va «Маъноси?» orqasida. */
function sonM(u) {
  return String(u || '').replace(/^(\s*(?:\d+\.\s*)?)\((?:кўплиги|бирлиги)\)\s*/i, '$1').replace(/\s*[;,]\s*\((?:кўплиги|бирлиги)\)[^;]*/gi, '').replace(/\s*\((?:кўплиги|бирлиги)\s*:[^()]*\)/gi, '');
}
function kopM(r) { return !!(r && r.jam && r.jam.length) && /^\s*(\d+\.\s*)?\(кўплиги\)/i.test(((r.uzA || r.km || r.uz) || [])[0] || ''); }
function arM(r) { return kopM(r) ? r.jam[0] : r.ar; }        /* «Арабчаси?» kartasining javobi */
function kopT(t) { return !/\.{2,}|^(\d+\.\s*)?(улар|сизлар|булар|шулар)(?![а-яёўқғҳ])/i.test(t) && bolak(t).some(function (x) { return /лар$/.test(x) && !/доллар$/.test(x); }); }   /* ma'nosi ko'plikda («сабзавотлар, кўкатлар»); olmosh emas */
/* ---- FE'L MATNDAGI SHAKLDA (24.12.2026, `ish/mano-shakl`; foydalanuvchi, 73-dars دَعَا kartasi: savol «Матндаги маъноси?», variantlar «чақирмоқ»:
   «chaqiradigan yoki chaqirgan … demayapti-da. Chaqirmoq deyapti» → «hamma darslar to'g'rilanadi») ----
   Karta ma'nosi matndagi shaklda («(...га) чақирди»), chalg'ituvchilar ham AYNAN shu shaklda — javob shaklidan bilinmaydi. Kod — lugat.json `sh`
   (src/build/karta-shakl.json, qo'lda): m o'tgan (-ди), g o'tgan (-ган), y davom (-япти), h hozirgi-kelasi, r o'tgan odat, a buyruq, s istak, c shart, i ish oti; raqam — shaxs; «-» inkor;
   «p» majhul (ma'no `mj` dan). Lug'at va «Арабчаси?»da «-моқ» o'zgarmaydi. Ruschada (`uzA`) — infinitiv, savol «Маъноси?». */
var FSH = {
  m: ['ди', ['м', 'нг', '', 'к', 'нгиз', 'лар']],
  r: ['рди', ['м', 'нг', '', 'к', 'нгиз', 'лар']],
  g: ['ган', ['ман', 'сан', '', 'миз', 'сиз', 'лар']],
  y: ['яп', ['ман', 'сан', 'ти', 'миз', 'сиз', 'тилар']],
  h: ['', ['ман', 'сан', 'ди', 'миз', 'сиз', 'дилар']],
  c: ['са', ['м', 'нг', '', 'к', 'нгиз', 'лар']]
};
var FEG = { 'ҳушига': ['ҳушимга', 'ҳушингга', 0, 'ҳушимизга', 'ҳушингизга', 'ҳушларига'], 'ўрнидан': ['ўрнимдан', 'ўрнингдан', 0, 'ўрнимиздан', 'ўрнингиздан', 'ўринларидан'],
  'ўзи': ['ўзим', 'ўзинг', 0, 'ўзимиз', 'ўзингиз', 'ўзлари'] };   /* egasiga qarab o'zgaradigan so'z: «ҳушига келмоқ» → «ҳушимга келдим» */
function feSoz(o, yoq, kod) {                              /* o — o'zak («чақир», «ўқи»), yoq — «-маслик» yozuvi → tuslangan so'z */
  var q = /^(-?)p?([mgyhrcasi])([1-6]?)$/.exec(kod), t = q[2], n = +q[3] - 1, inkor = (q[1] === '-') !== yoq, u = /[аеёиоуўэюя]$/i.test(o), O = inkor ? o + 'ма' : o;
  if (t === 'i') return inkor ? o + 'маслик' : /^(д|е)е?$/i.test(o) && u ? o + 'йиш' : o + (u ? 'ш' : 'иш');
  if (t === 'g') return (inkor ? O + 'ган' : /[кг]$/i.test(o) ? o.replace(/г$/, 'к') + 'кан' : /[қғ]$/i.test(o) ? o.replace(/ғ$/, 'қ') + 'қан' : o + 'ган') + FSH.g[1][n];   /* «тиккан», «чиққан» */
  if (t === 'a' && n === 3) return O + (inkor || u ? 'нг' : 'инг');
  if (t === 'a') return n === 1 ? O : O + (inkor || u ? 'нглар' : 'инглар');
  if (t === 's') return n === 3 ? O + (inkor || u ? 'йлик' : 'айлик') : O + 'син' + (n === 5 ? 'лар' : '');
  if (t === 'r') return (inkor ? o + 'мас' : u ? o : o + 'а') + (inkor ? 'ди' : 'рди') + FSH.r[1][n];
  if (t === 'h') return (inkor || u ? O + 'й' : /й$/i.test(o) ? o.slice(0, -1) + 'я' : o + 'а') + FSH.h[1][n];
  return O + FSH[t][0] + FSH[t][1][n];
}
function feShakl(m, kod) {                                 /* ma'no satri («(...га) олиб келмоқ (бормоқ), сабаб бўлмоқ») → shu shaklda */
  var n = +(/[1-6]$/.exec(kod) || [3])[0] - 1;
  if (n !== 2) m = m.replace(/[а-яёўқғҳ]+/gi, function (w) { var e = FEG[w]; return e && e[n] || w; });
  return m.replace(/([а-яёўқғҳ]+?)(моқ|маслик)(?![а-яёўқғҳ])/gi, function (z, o, q) { return feSoz(o, q === 'маслик', kod); });
}
function feManba(r, kod, oz) { return kod.indexOf('p') >= 0 ? (r.mj || '') : oz && r.sn ? String(r.uz[r.sn] || '').replace(/^\s*(\d+\.|кўч\.)\s*/, '') : vMatn(r); }   /* tuslanadigan «-моқ» matni; sn — matndagi ma'no birinchisi emas (кўч.); faqat kartaning o'zida (oz) */
function feMos(r, kod) {                                   /* shu shaklda variant bo'la oladimi */
  var m = r.tur === 'fel' && !r.uzA ? feManba(r, kod) : '';
  return !!m && /(моқ|маслик)(?![а-яёўқғҳ])/i.test(m) && !(/[124]$/.test(kod) && /бир-бир|^\s*шарт|содир|амалга ош/.test(m));
}
function shaklM(r) { return r.sh && r.tur === 'fel' && !r.uzA ? feShakl(feManba(r, r.sh, true), r.sh) : ''; }   /* kartaning matndagi ma'nosi yoki '' */
/* Harf turi yozuvi variantda ko'rinmaydi (24.12.2026): «...га (жар ҳарфи)» yonida «...ма(ди) (инкор ҳарфи)» — tur javobni aytib qo'yardi.
   Karta orqasida to'liq turadi. Butun ma'nosi qavsda bo'lsa («(нидо ва таажжуб ҳарфи)») yoki «маъносиз (зоида …)» — o'zgarmaydi. */
function harfM(t) {
  if (/^\s*(\d+\.\s*)?(маъносиз|без значения|без перевода|не переводится)/i.test(t)) return t;
  t = t.replace(/^(.*\S)\s*\(([^()]*(?:частица|союз)[^()]*)\)\s*$/i, function (z, m, q) { return /[а-я]/i.test(m.replace(/\([^()]*\)/g, '')) ? m : z; });   /* ruscha: «(частица джарр)» */
  var y = t.replace(/\s*\(([^()]*)\)/g, function (z, q) {
    if (!/(ҳарфи|вови|феъллари)(?![а-яёўқғҳ])|^(зарф|исм истифҳом|исм феъл)$/i.test(q)) return z;
    q = q.split(';').filter(function (p) { return !/(ҳарфи|вови|феъллари|^зарф|^исм истифҳом|^исм феъл)(?![а-яёўқғҳ])/i.test(p); }).join(';').trim();
    return q ? ' (' + q + ')' : '';
  }).replace(/^(.*\S)\s+-\s+[^()]*ҳарфи(?![а-яёўқғҳ]).*$/i, '$1').trim();
  return /[а-яёўқғҳ]/i.test(y.replace(/\([^()]*\)/g, '')) ? y : t;
}
/* ---- OLMOSH variantlari (08.12.2026, `ish/variant-aniq`; foydalanuvchi skrinshoti — «...هَا» kartasi, gapi «…أَدْرُسُ فِيهَا…», variantlar
   «у(нда)», «улар(нинг)», «сиз(га)», «улар иккови»: «shu yerni yaxshilash imkoni bormi» → taklif → «Mendagilardan kelib chiqib tuzat va ko'rsat»).
   Bog'langan olmosh kartasida ma'no gapga mos (26.11.2026: qavsdagi qo'shimcha matn bo'yicha — «у(нда)» ← فِيهَا). Chalg'ituvchilar esa o'z
   yozuvidagi qo'shimcha bilan chiqardi («улар(нинг)», «сиз(га)») — gapdagi jar harfiga qarab, olmoshni bilmasdan ham topsa bo'lardi. Endi:
     - chalg'ituvchi olmosh TO'G'RI JAVOBNING qo'shimchasi va uslubida ko'rsatiladi: «у(нда)» → «улар(да)», «сиз(да)», «улар иккови(да)»;
       «сенинг ...» → «менинг ...», «унинг ...»; qo'shimchasiz «мен» → «у», «улар». To'g'ri javob matni o'zgarmaydi (lug'atdagidek);
     - asosi bir xil olmosh («у» музаккар ـهُ va «у» муаннас ـهَا; ـكَ ↔ ـكِ; ـِي ↔ ـنِي) to'g'ri javob bilan ham, o'zaro ham birga chiqmaydi
       (foydalanuvchi, 08.12.2026: «ikkita bir xil javob bo'lib faqat muzakkar muannasligida farq qilyapti. Menimcha bu kerak emas.
       Asosiysi lug'atni o'rganish» — shu kuni qo'shilgan «egizak doim bor» qoidasi bekor);
     - olmosh kartasiga olmosh bo'lmagan «zamir» yozuvi («...مَا — зоида ҳарфи») variant bo'lmaydi.
   Ruscha rejimda (yozuvda `uzA` bor) ma'no tayyor ruscha («вы; вас, вам») — matn o'zgartirilmaydi; asosi bir olmoshlar birga chiqmasligi ishlaydi (asos —
   o'zbekcha asldan). Matn — yarat().variant natijasida `mt` (variantlar tartibida); sahifa shuni chizadi (takror.html sozV). */
var OLM = ['улар иккови', 'сиз иккингиз', 'сизлар', 'улар', 'мен', 'сен', 'биз', 'сиз', 'у'];
var OLK = { 'ни': 'n', 'и': 'n', 'нинг': 'g', 'инг': 'g', 'га': 'd', 'нга': 'd', 'да': 'l', 'нда': 'l', 'дан': 'c', 'ндан': 'c' };
var OLQ = { n: ['ни', 'ни', 'и'], g: ['нинг', 'нинг', 'инг'], d: ['га', 'нга', 'га'], l: ['да', 'нда', 'да'], c: ['дан', 'ндан', 'дан'] };   /* [odatdagi, «у», «мен» / «сен»] */
function olmQ(b, q) { return OLQ[q][b === 'у' ? 1 : b === 'мен' || b === 'сен' ? 2 : 0]; }
/* bitta bo'lak: «у(нда)», «унинг», «улар иккови», «менинг ...» → { b: asos, q: kelishik ('' | n | g | d | l | c), u: uslub ('q' — qavsli
   «у(нда)», 't' — to'liq «унинг», '' — qo'shimchasiz), oxir: « ...» } yoki null (olmosh emas) */
function olmBolak(x) {
  var bosh = String(x).replace(/\s+/g, ' ').trim().toLowerCase(), ox = /\s*(?:\.{2,}|…)$/.exec(bosh), b = '', q = '', u = '', i, k;
  if (ox) bosh = bosh.slice(0, ox.index);
  var m = /^(.+?)\s*\(([^()]+)\)$/.exec(bosh);
  if (m) { b = m[1]; q = OLK[m[2].trim()]; u = 'q'; if (!q || OLM.indexOf(b) < 0) return null; }
  else if (OLM.indexOf(bosh) >= 0) b = bosh;
  else {
    for (i = 0; i < OLM.length && !b; i++) for (k in OLQ) if (OLM[i] + olmQ(OLM[i], k) === bosh) { b = OLM[i]; q = k; u = 't'; break; }
    if (!b) return null;
  }
  return { b: b, q: q, u: u, oxir: ox ? ' ...' : '' };
}
/* ma'no satri → olmBolak (birinchi bo'lak, vergulgacha) + j: jins ('' | мз | мн | ik) + kop: keyingi bo'laklarda ham kelishik bor («уни, унга,
   унда» — bir necha kelishik sanab yozilgan: variantlarni bitta qo'shimchaga moslab bo'lmaydi); «, сиз иккингиз» kabi izoh — kop emas */
function vOlmosh(t) {
  var j = '', s = String(t || '').replace(/^\d+\.\s*/, '').replace(/\(([^()]*?)[\s.,…]*(мз|мн)(?:\s*,\s*(мн))?\)/g, function (z, p, a, b) {
    j = b || (j && j !== a) ? 'ik' : a;                    /* «(мз)», «(га.мз)», «(... .мз, мн)» — jins olinadi, qavsdagi qo'shimcha qoladi */
    return p ? '(' + p + ')' : '';
  });
  var qs = s.split(/[,;]/), o = olmBolak(qs[0]), i, z;
  if (!o) return null;
  o.j = j;
  for (i = 1; i < qs.length; i++) { z = olmBolak(qs[i]); if (z && z.q) o.kop = 1; }
  return o;
}
/* yozuvning HAMMA olmosh asoslari — har ma'no satri, har bo'lagi (uz, asl o'zbekchasi, km, y): «сен(инг), сиз (мз)» → {сен, сиз}.
   Ikki olmosh asoslari kesishsa — ikkalasi ham shu javobga to'g'ri kelishi mumkin («сиз» — ـكُمْ ham, hurmat bilan ـكَ ham): birga chiqmaydi */
function olmAsos(r) {
  var o = {};
  [r.uzA || r.uz, r.km, r.y ? [].concat(r.y) : null].forEach(function (a) {
    (a || []).forEach(function (u) {
      String(u).replace(/\(([^()]*?)[\s.,…]*(?:мз|мн)(?:\s*,\s*мн)?\)/g, function (z, p) { return p ? '(' + p + ')' : ''; })
        .split(/(?:^|\s)\d+\.\s*|[;,]/).forEach(function (q) { var b = olmBolak(q); if (b) o[b.b] = 1; });
    });
  });
  return o;
}
function olmR(r) {                                         /* lug'at yozuvi → olmosh (asos va jins o'zbekcha matndan: ruschada — `uzA`) */
  if (!r || (r.tur !== 'zamir' && r.tur !== 'soz')) return null;   /* soz — alohida olmosh (هُوَ «у», نَحْنُ «биз», هُمَا «улар иккови»; 08.12.2026: avval oddiy ot hisoblanib, chalg'ituvchisi «ширинликлар» kabi chiqardi) */
  var u = r.uzA ? r.uzA[0] : ((r.km || r.uz) || [])[0];
  return u ? vOlmosh((u.match(/(^|[\s;,])\d+\./g) || []).length > 1 ? u.replace(/^\d+\.\s*/, '').split(/\s\d+\./)[0] : u) : null;
}
function olmBir(a, b) { return a.b === b.b; }   /* bitta javob: asosi bir (jinsi bilan farqlanishi — alohida javob emas) */
function olmYoz(p, n) {                                    /* p olmoshi n (to'g'ri javob) ning kelishigi va uslubida; jinsi — o'ziniki */
  return p.b + (!n.q ? '' : n.u === 't' ? olmQ(p.b, n.q) : '(' + olmQ(p.b, n.q) + ')') + n.oxir + (p.j ? ' (' + (p.j === 'ik' ? 'мз, мн' : p.j) + ')' : '');
}
function bolak(u) {                                       /* bitta ma'no satri → solishtiriladigan bo'laklar (qismlar() bilan bir xil) */
  var o = [];
  String(u || '').replace(/\([^()]*\)/g, ' ').split(/(?:^|\s)\d+\.\s*|[;,]/).forEach(function (q) {
    q = q.toLowerCase().replace(/\.{2,}|…|[«»"!?]/g, ' ').replace(/\s+/g, ' ').trim();
    if (q && !/^маъносиз/.test(q)) o.push(q);
  });
  return o;
}
function hamQism(r) {                                     /* yozuvning HAMMA ma'no bo'laklari: uz, asl o'zbekchasi, karta ma'nosi, o'tgan zamon, boshqa ma'nolar (y) */
  var o = [];
  [r.uz, r.uzA, r.km, r.mz, r.y ? [].concat(r.y) : null].forEach(function (a) {
    (a || []).forEach(function (u) { bolak(u).forEach(function (q) { o.push(q); }); });
  });
  return o;
}
function vShakl(r) {                                      /* so'zning hamma shakllari, harakatsiz: bosh shakl, «ال»li, muannas, ko'plik, fe'l shakllari */
  var o = [];
  [r.ar, r.al, r.mn].concat(r.jam || [], r.fel || []).forEach(function (s) {
    String(s || '').replace(/\([^()]*\)/g, ' ').split(/[،,]/).forEach(function (p) { p = yalangA(p); if (p && o.indexOf(p) < 0) o.push(p); });
  });
  return o;
}
/* 08.12.2026 (ish/variant-aniq; foydalanuvchi: «hamma joyini savollar noto'g'ri bo'lsa to'g'rilab chiqish kerak»): son (r) — alohida tur.
   Avval «100», «70; 70-» kabi son ma'nolari oddiy otlarga chalg'ituvchi bo'lib chiqardi («китоб · 100 · телевизор») — bir qarashda chiqib
   ketadi, savol osonlashardi. Endi son so'zi faqat sonlar bilan, oddiy so'z — sonsiz. Son: ma'nosida «(7)», «7-», yolg'iz «60», «70; 70-»,
   «1/3» (raqamli ma'no belgisi «1.» va «1 та балиқ» kabi sanoq — son emas) */
function raqamM(t) { t = String(t || '').replace(/(^|\s)\d+\.\s*/g, ' '); return /\d+\/\d+|(^|[\s(])\d+(?=[)\-;]|\s*$)/.test(t); }
function vSinf(r) { return r.tur === 'fel' ? 'f' : r.tur === 'harf' ? 'h' : r.tur === 'zamir' || olmR(r) ? 'z' : raqamM(vMatn(r)) ? 'r' : 'i'; }
var VSINF = { f: ['f', 'i', 'z', 'h'], h: ['h', 'z', 'i', 'f'], z: ['z', 'h', 'i', 'f'], i: ['i', 'f', 'z', 'h'], r: ['r'] };   /* o'z turi yetmasa — shu tartibda; son va boshqa so'z aralashmaydi */
/* yozilishi o'xshashligi (0..1): harakatsiz harflarning eng uzun umumiy ketma-ketligi; boshi yoki oxiri bir xil bo'lsa biroz ko'proq */
function vOxsh(a, b) {
  if (!a || !b) return 0;
  var la = a.length, lb = b.length, p = [], q, i, j;
  for (j = 0; j <= lb; j++) p[j] = 0;
  for (i = 1; i <= la; i++) {
    q = [0];
    for (j = 1; j <= lb; j++) q[j] = a.charAt(i - 1) === b.charAt(j - 1) ? p[j - 1] + 1 : Math.max(p[j], q[j - 1]);
    p = q;
  }
  var s = 2 * p[lb] / (la + lb);
  if (a.charAt(0) === b.charAt(0)) s += 0.08;
  if (a.charAt(la - 1) === b.charAt(lb - 1)) s += 0.04;
  return Math.min(1, s);
}
function vNorm(t) { return String(t || '').toLowerCase().replace(/[^a-zа-яёўқғҳ0-9]+/g, ' ').trim(); }
/* ma'no bo'laklaridagi 5+ harfli so'zlar (yordamchi fe'llarsiz) — o'zakdosh ma'no («сўзламоқ» ↔ «сўзлашмоқ», «ёрдам» ↔ «ёрдам бермоқ»)
   chalg'ituvchi bo'lmasin: bahsli savol chiqmaydi. 5 harfdan qisqa umumiy bosh («ўқимоқ» ↔ «ўқитмоқ», «келмоқ» ↔ «келтирмоқ») — boshqa so'z. */
var VYORD = { 'бўлмоқ': 1, 'қилмоқ': 1, 'этмоқ': 1, 'бермоқ': 1, 'олмоқ': 1, 'бўлди': 1, 'қилди': 1, 'берди': 1 };
function vSoz(qs) {
  var o = [];
  qs.forEach(function (q) { q.split(/[^a-zа-яёўқғҳ]+/).forEach(function (w) { if (w.length >= 5 && !VYORD[w] && o.indexOf(w) < 0) o.push(w); }); });
  return o;
}
function vOzak(a, b) {                                    /* ikki so'z ro'yxatida boshi 5 harf bir xil juft bormi */
  for (var i = 0; i < a.length; i++) for (var j = 0; j < b.length; j++) if (a[i].slice(0, 5) === b[j].slice(0, 5)) return true;
  return false;
}
/* ---- ICHMA-ICH variantlar (09.12.2026, `ish/takror-variant`; foydalanuvchi skrinshoti — 91-dars بِـ... kartasi, to'g'ri javob «...дан»,
   variantlardan biri «...дан ирода қилинган (кўзланган) нарса, ...дан мақсад» — مُرَادٌ بِـ... iborasining ma'nosi, gapi ham o'sha
   «مَا الْمُرَادُ بِعَمَلِ الْمَرْأَةِ؟»: «Nega bu hato» → taklif → «Hammasini tuzat bunday hato bo'lmasin»). Avval faqat bo'lak TO'LIQ bir xil
   bo'lsa chiqarilardi; «...дан мақсад» ichidagi «...дан» o'tib ketardi — variant to'g'ri javobni o'z ichiga olib, u ham to'g'riga
   o'xshardi (yoki o'quvchi eng qisqasini tanlab, bilmasdan topardi). Endi chalg'ituvchi chiqmaydi, agar:
     - o'zbekchada: uning biror bo'lagi so'ralgan so'zning (butun oilasining) biror ma'no bo'lagini o'z ichiga olsa yoki uning ichida bo'lsa —
       so'zlari ketma-ket bo'yicha: «дан» ⊂ «дан кейин», «дан мақсад»; «бермоқ» ⊂ «ёрдам бермоқ»; variantlar o'zaro ham shunday;
     - arabchada: biri ikkinchisining iborasi bo'lsa — so'zlari to'plami ichida («ب» ⊂ «مراد ب», «من» ⊂ «خير من», «ما» ⊂ «ما شاء الله»;
       ibora so'ralganda uning bo'lagi ham variant emas). «مؤ.», «ج» belgilari sanalmaydi; faqat umumiy so'zi bor («أَحَدٌ وَتِسْعُونَ» ↔
       «ثَلَاثَةٌ وَتِسْعُونَ») — ichma-ich emas, variant bo'ladi. */
function vTok(q) { return String(q || '').split(/[^a-zа-яёўқғҳ0-9-]+/).filter(Boolean); }   /* «91-» (tartib son) ≠ «91» */
function vIchida(a, b) {                                   /* a so'zlari b ichida ketma-ket turadimi (a qisqaroq) */
  if (!a.length || a.length >= b.length) return false;
  for (var i = 0, j; i + a.length <= b.length; i++) { for (j = 0; j < a.length && b[i + j] === a[j]; j++); if (j === a.length) return true; }
  return false;
}
function vKesish(A, B) {                                   /* A, B — bo'laklar (so'zlar ro'yxati): biror juftda so'zlari bir xil yoki biri ikkinchisining ichida */
  for (var i = 0; i < A.length; i++) for (var j = 0; j < B.length; j++) if ((A[i].length && A[i].join(' ') === B[j].join(' ')) || vIchida(A[i], B[j]) || vIchida(B[j], A[i])) return true;
  return false;
}
var VARQ = { 'مؤ': 1, 'ج': 1 };
function vArTok(s) {                                       /* arabcha yozuv → harakatsiz so'zlar: «مُرَادٌ بِـ...» → [مراد, ب] */
  var o = [];
  String(s || '').replace(/\([^()]*\)/g, ' ').split(/[\s،,]+/).forEach(function (p) { p = yalangA(p); if (p && !VARQ[p] && o.indexOf(p) < 0) o.push(p); });
  return o;
}
function vArIchida(a, b) {                                 /* a ning hamma so'zi b da bor va b uzunroq — b a ning iborasi */
  if (!a.length || a.length >= b.length) return false;
  for (var i = 0; i < a.length; i++) if (b.indexOf(a[i]) < 0) return false;
  return true;
}
function vEll(t) { return /^\s*(\d+\.\s*)?(\.{2,}|…)/.test(String(t || '')); }   /* «...дан» kabi — oldida bo'sh joy (harf ma'nosi shakli) */

function yarat(o) {
    var soz = {}, k;
    for (k in SOZ) soz[k] = SOZ[k];
    for (k in (o.sozlama || {})) soz[k] = o.sozlama[k];
    var tz = o.tz != null ? o.tz : new Date().getTimezoneOffset();     // daqiqa; kun chegarasi — o'quvchi soati bo'yicha
    var faol = {}, lv = {};
    (o.faol || []).forEach(function (d) { faol[d] = 1; });
    (o.darslar || []).forEach(function (d) { if (d.lv) lv[d.n] = d.lv; });
    var ust = {};                                            // «Йўл»da xato qilingan mashq savollari (id) — faol bo'lmasa ham kiradi, yangilar ichida birinchi
    (o.ustun || []).forEach(function (id) { ust[id] = 1; });
    var usz = {};                                            // «Йўл»da xato qilingan so'zlar (lugat id) — darsi faol bo'lmasa ham kiradi, yangi so'zlar ichida birinchi
    (o.ustunSoz || []).forEach(function (id) { usz[id] = 1; });

    /* ---- kartalar ---- */
    var K = [], KM = {}, mano = {}, noaniq = sinonim(o.barcha || o.lugat);   /* barcha — «аниқ биламан»lar ham (takror.html) */
    function qoy(c) { K.push(c); KM[c.id] = c; }
    /* 19.11.2026 (foydalanuvchi: «qaysi ma'no so'ralayotgani gapdan bilinsin»): so'zning keyingi ma'nosi (`asl`) — o'z darsidagi gapi
       (lugat.json `g`) bilan alohida karta («Маъноси?», javobi bitta bo'lsa «Арабчаси?» ham; so'z sanog'iga kirmaydi — hisob() va takror.html sozlar()).
       Gapi bir xil ma'nolar (kitobda bitta misolning tarjima variantlari) yoki gapsizlari — bitta kartada, avvalgidek birga. */
    function gapM(r) { var g = r.g; return !g ? '' : g.k != null ? ((r.x || [])[g.k] || [''])[0] : g.a.join(' '); }
    function guruh(r) { return (r.asl || r.id) + '|' + gapM(r); }
    /* 22.11.2026 (foydalanuvchi: «har bitta darsda hamma lug'at»): darsdagi eski so'z — `ay` (aynan shu ma'noli yozuv id si): o'z kartasi yo'q,
       dars faol bo'lsa o'sha yozuv kartasi ochiladi (o'z darsi hali o'tilmagan bo'lsa ham) */
    var akt = {};
    o.lugat.forEach(function (r) { if (r.ay && faol[r.d]) akt[r.ay] = 1; });
    o.lugat.forEach(function (r) { if (faol[r.d] && !r.ay) { var a = guruh(r); (mano[a] = mano[a] || []).push(r); } });
    o.lugat.forEach(function (r) {
      if (r.ay) return;
      var qm = !r.tk && r.asl && r.tur !== 'atoqli' && (faol[r.d] || akt[r.id] || usz[r.id]);   // keyingi ma'no
      if (!qm && !(r.tk && (faol[r.d] || usz[r.id] || akt[r.id]))) return;
      var m = mano[guruh(r)] || [r];
      if (m[0] !== r) return;                                 // shu gap bilan oldingi kartaga qo'shilgan
      var nk = 'w' + r.id;
      var n = { id: r.id, r: r, m: m, q: qm ? 1 : 0, au: !qm && r.au && lv[r.d] ? { f: lv[r.d], s: r.au[0], e: r.au[1] } : null };
      qoy({ id: nk + 'a', tur: 'a', nk: nk, n: n, u: usz[r.id] ? 1 : 0 });
      var bitta = !noaniq(n);                                 /* «зоида жар ҳарфи → ?», «...га → ?» — noaniq (21.11.2026) */
      if (bitta) qoy({ id: nk + 'u', tur: 'u', nk: nk, n: n, old: nk + 'a' });
      if (qm) return;
      if (n.au && !manosiz(n)) qoy({ id: nk + 'o', tur: 'o', nk: nk, n: n, old: nk + (bitta ? 'u' : 'a') });
      /* shakl kartasi (13.11.2026: «Машқ» takrorga qo'shildi): ko'pligi (ism), muzore'-amr-masdari (fe'l), turi (harf).
         Qaysi so'zda nima so'ralishini sahifa aytadi (o.shakl(r) → 'j' | 'k' | 't' | ''). 23.11.2026 dan: so'zning kartalari
         «Ўрганиш»da kun sayin navbat bilan chiqadi (karta()). */
      var sh = o.shakl ? o.shakl(r) : '';
      if (sh) qoy({ id: nk + 's', tur: 's', nk: nk, n: n, old: nk + 'a', sh: sh });
    });
    o.mashq.forEach(function (q) { if (faol[q.d] || ust[q.id]) qoy({ id: 'q' + q.id, tur: 'q', nk: 'q' + q.id, s: q, u: ust[q.id] ? 1 : 0 }); });

    /* ---- birliklar: so'z (uning hamma kartalari) yoki mashq savoli ---- */
    var U = {}, UL = [];
    K.forEach(function (c) {
      var u = U[c.nk];
      if (!u) { u = U[c.nk] = { nk: c.nk, w: c.tur !== 'q', id: c.n ? c.n.id : c.s.id, n: c.n || null, k: {}, u: c.u || 0 }; UL.push(u); }
      u.k[c.tur] = c;
    });
    var bel = o.belgi || function () { return null; };   /* id → {a, b} — «Биламан» / «Билмайман» bosilgan vaqt (takror.html W) */

    /* ---- jurnal → holat ---- */
    var J = [], EV = {};
    function kun(t) { return Math.floor((t - tz * 60000) / KUN); }
    function kunBoshi(n) { return n * KUN + tz * 60000; }
    function qosh(e) {
      J.push(e);
      var u = bKalit(e[0]); if (!u) return;
      var a = EV[u] = EV[u] || [];
      if (a.length && a[a.length - 1][1] > e[1]) { a.push(e); a.sort(function (p, q) { return p[1] - q[1]; }); } else a.push(e);
    }
    (o.jurnal || []).forEach(qosh);
    function hol(nk) {                                       /* birlik holati (birlik() — yuqorida) */
      var b = nk[0] === 'w' ? bel(nk.slice(1)) : null;
      return birlik(EV[nk], b && b.a, b && b.b, kun, soz);
    }

    /* Bugungi ikki navbat. «Ўрганиш»: билмайман / ўрганяпман birliklari — bugun hali to'g'ri topilmaganlari (kuniga bir marta;
       bugun xato topilgani — oxirida yana), yangilari — hammasi, chegarasiz (26.11.2026; avval «Йўл»/belgi xatolari — u). «Такрор»: биламан
       bo'lganiga KUTISH kun (1-tekshiruv) yoki 1-tekshiruvga KUTISH2 kun (2-tekshiruv) to'lganlari. Мустаҳкам — hech qayerda. */
    function holat(t) {
      var bug = kun(t), L1 = [], L2 = [], YW = [], YQ = [], T = [], R = [], mJ = 0, nR = 0, yW = 0, yQ = 0, nT = 0;
      UL.forEach(function (u) {
        var x = hol(u.nk); u.x = x;
        /* bugun birinchi marta so'ralgan = bugungi yangi (savol chegarasi va «2 so'zga 1 savol» uchun). 26.11.2026: «Биламан» deb oldin belgilangan so'z (7 kunlik
           tekshiruvda birinchi marta so'raladi) yangi sanalmaydi — aks holda kartadagi «Янги сўзлар» soni mashq ichida kamayib qolardi */
        var bA = u.w ? bel(u.nk.slice(1)) : null;
        u.yb = !!(x.t0 && kun(x.t0) === bug && !(bA && bA.a && +bA.a < x.t0));   /* bugungi yangi — «Янги сўзлар» guruhida qoladi (guruhi()) */
        if (u.yb) { if (u.w) yW++; else yQ++; }
        if (x.st === 'm') {                                  /* «Мустаҳкамни такрорлаш» navbati: oxirgi javobidan mtak kun o'tganlari */
          if (!u.w || u.n.q) return;
          mJ++; var qr = kun(x.lt) + soz.mtak - bug;
          if (qr <= 0) R.push(u); else if (!nR || qr < nR) nR = qr;
          return;
        }
        if (x.st === 'g') { var q = muddat(x, kun, soz) - bug; if (q <= 0) T.push(u); else if (!nT || q < nT) nT = q; return; }
        if (!x.n) { (u.w ? YW : YQ).push(u); return; }
        if (kun(x.lt) < bug) L1.push(u);
        else if (x.lb === 1) L2.push(u);                    // bugun xato topilgan — navbat oxirida yana
      });
      var vq = function (a, b) { return a.x.lt - b.x.lt; };
      L1.sort(vq); L2.sort(vq); R.sort(vq);   /* R — eng uzoq so'ralmagani birinchi */
      /* 26.11.2026 (foydalanuvchi: «birinchi … mustahkamga chiqadigan so'zlar, keyin bilaman, oxiri o'rganyapman»): 2-tekshiruv (x.h —
         to'g'ri topilsa мустаҳкам) 1-tekshiruvdan (7 kunlik) oldin */
      T.sort(function (a, b) { return (b.x.h ? 1 : 0) - (a.x.h ? 1 : 0) || muddat(a.x, kun, soz) - muddat(b.x, kun, soz) || a.x.g - b.x.g; });
      YW.sort(function (a, b) { return b.u - a.u; }); YQ.sort(function (a, b) { return b.u - a.u; });   // xatolar birinchi (sort barqaror)
      /* yangi so'zlarga kunlik chegara yo'q (26.11.2026): darsi o'tilganlarning hammasi bugun — eng oxirida (L1 → YW → L2) */
      YQ = YQ.slice(0, Math.max(0, soz.yangiQ - yQ));
      return { bug: bug, L1: L1, L2: L2, YW: YW, YQ: YQ, T: T, yW: yW, yQ: yQ, nT: nT, R: R, mJ: mJ, nR: nR };   /* nT — keyingi «Такрор»gacha kun (0 — «биламан» so'z yo'q) */
    }

    /* birlikning bugungi kartasi: «Ўрганиш»da kun sayin almashadi (arabcha → ma'no, ma'no → arabcha, ovoz, shakl — borlari);
       xatodan keyin (d = 0) — arabcha → ma'no. «Такрор»da — ma'no → arabcha (bo'lsa), aks holda arabcha → ma'no. */
    /* 08.12.2026 (foydalanuvchi: «arabchasini ko'rib turib o'zbekchani topish judayam oson … o'zbekchasi deganda arabchasi xayoliga kelmaydi …
       ikki xil sinash usuli bo'lgani menimcha judayam yaxshi» → «umumiy holatni boshidan ko'rib chiq» → reja → «yana yaxshilab o'ylab boshla»):
       so'z osondan qiyinga, har pog'onada boshqa usul bilan so'raladi —
         ўрганяпман (3 kun): «Маъноси?» → «Эшитинг» → «Арабчаси?» (qiyini oxirida; avval «Маъноси?» → «Арабчаси?» → «Эшитинг»; so'z ovozi
         hozircha hech bir darsda yo'q — «Эшитинг»siz: «Маъноси?» → «Арабчаси?» → «Арабчаси?»), 4 variant;
         1-tekshiruv (7 kun) — «Маъноси?» (arabchadan o'zbekchaga, kitob o'qigandagi holat), 6 variant;
         2-tekshiruv (21 kun, «мустаҳкам»ga) — «Арабчаси?»: sahifa uni HARFLARDAN YIG'ISH qiladi (yarat().yigish — pastda; variantli
         «Арабчаси?»da arabcha so'z ko'z oldida — tanib olinadi, yoddan eslash tekshirilmaydi); yig'ib bo'lmasa — 6 variantli «Арабчаси?»;
         «Арабчаси?» kartasi yo'q so'z — «Эшитинг», u ham bo'lmasa «Маъноси?» (6 variant).
       Jurnal va karta raqamlari o'zgarmadi (yig'ish ham — w‹id›u). O'zi «Биламан» bosgan so'z ham shu bilan ikkala yo'nalishdan o'tadi. */
    function karta(u, rej) {
      if (!u.w) return u.k.q;
      if (rej === 'r') return u.x.mt % 2 ? (u.k.u || u.k.o || u.k.a) : u.k.a;   /* mustahkam takrori: bir gal «Маъноси?» (gapi bilan), keyingi gal «Арабчаси?» (harflardan) */
      if (rej === 't') return u.x.h ? (u.k.u || u.k.o || u.k.a) : u.k.a;
      var bor = ['a', 'o', 'u', 's'].filter(function (t) { return u.k[t]; });
      return u.k[bor[Math.min(u.x.d, bor.length - 1)]];   /* qiyini oxirida va undan keyin ham: kartasi ikkita (a, u) so'zda 3-kun ham «Арабчаси?»;
         tekshiruvda xato qilgan so'z (ўрганяпман 2/3) ham «Арабчаси?» bilan qaytadan «биламан»ga chiqadi (avval — «Маъноси?») */
    }
    /* hozirgina javob berilgan birlik ketma-ket chiqmasin (boshqasi bo'lsa) */
    function tanla(a, oxirgi) { for (var i = 0; i < a.length; i++) if (a[i].nk !== oxirgi) return a[i]; return null; }

    function navbatO(h) { return h.L1.concat(h.YW, h.YQ, h.L2); }
    function keyingi(t, rej) {
      var h = holat(t), oxirgi = J.length ? bKalit(J[J.length - 1][0]) : null, x = null;
      if (rej === 'r') x = h.R[0];
      else if (rej === 't') x = tanla(h.T, oxirgi) || h.T[0];
      else {
        x = tanla(h.L1, oxirgi);
        if (!x) {                                           // yangilar: ikki so'zdan keyin bitta mashq savoli
          if (h.YQ.length && (!h.YW.length || (h.yQ + 1) * 2 <= h.yW)) x = h.YQ[0];
          else x = h.YW[0];
        }
        if (!x) x = tanla(h.L2, oxirgi) || h.L2[0] || h.L1[0];   /* L1[0] — faqat o'sha oxirgi so'z qolgan bo'lsa ham chiqadi (31.12.2026, `ish/oxirgi-soz`: kecha eng oxirida javob berilgan bitta so'z qolsa, «Бошлаш» hech narsa ochmasdi) */
      }
      if (!x) return null;
      var o2 = rej === 'r' ? h.R : rej === 't' ? h.T : navbatO(h);
      return { k: karta(x, rej), u: x, yangi: !x.x.n && rej !== 't' && rej !== 'r', qayta: !!(x.x.n && x.x.lb === 1 && kun(x.x.lt) === h.bug), qoldi: o2.length, gr: guruhi(x, rej) };   /* qayta — bugun xato topilgan so'z yana so'ralyapti (08.12.2026: kartada «қайта» yorlig'i) */   /* «янги» belgisi — «Биламан» tekshiruvida emas (26.11.2026) */
    }

    /* «N та» — birliklar: so'zlar va savollar soni */
    function sanoq(a) { var s = 0, q = 0; a.forEach(function (u) { if (u.w) s++; else q++; }); return { soz: s, savol: q, jami: s + q }; }
    /* «Бугунги машқ» guruhlari (26.11.2026): m — мустаҳкамга чиқади (2-tekshiruv), g — биламан текшируви (7 kunlik), o — ўрганяпман
       (avval ko'rilgan, bugun xato topilgani ham), y — янги сўзлар. Navbat ham shu tartibda (T — m oldin; L1 → YW → L2) */
    /* 26.11.2026 (foydalanuvchi skrinshoti: tepada «5 / 20», guruhda «8 / 20»): bugun birinchi ko'rilgan so'z «Билмадим»dan keyin ham (L2 —
       oxirida yana) «Янги сўзлар»da qoladi — guruh sanog'i ham tepadagidek faqat tugagan so'zni sanaydi (avval xato topilgani 'o'ga o'tib,
       «Янги»dan bajarilgandek chiqib ketardi) */
    function guruhi(u, rej) { return rej === 'r' ? 'r' : rej === 't' ? (u.x.h ? 'm' : 'g') : u.x.n && !u.yb ? 'o' : 'y'; }
    function bugun(t) {
      var h = holat(t), o_ = sanoq(navbatO(h)), t_ = sanoq(h.T), gr = { m: 0, g: 0, o: h.L1.length, y: h.YW.length + h.YQ.length };
      h.L2.forEach(function (u) { gr[u.yb ? 'y' : 'o']++; });
      h.T.forEach(function (u) { gr[u.x.h ? 'm' : 'g']++; });
      return { o: o_, t: t_, jami: o_.jami + t_.jami, soz: o_.soz + t_.soz, savol: o_.savol + t_.savol, nT: h.nT, gr: gr };
    }

    /* bugungi ish tugagan deb: ertaga nechta («Ўрганиш»da bugun to'g'ri topilganlar ertaga yana chiqadi) */
    function ertaga(t) {
      var h = holat(kunBoshi(kun(t) + 1) + KUN / 2);
      return { o: sanoq(navbatO(h)).jami, t: sanoq(h.T).jami };
    }

    function hisob() {
      var r = { jami: 0, bilgan: 0, tasdiq: 0, mustahkam: 0, organilmoqda: 0 };   /* tasdiq — «Билган» reytingi: tekshirilgan so'zlar (08.12.2026) */
      UL.forEach(function (u) {
        if (!u.w || u.n.q) return;                            // keyingi ma'no kartasi so'z sanalmaydi
        r.jami++;
        var x = hol(u.nk);
        if (tasdiq(x)) r.tasdiq++;
        if (x.st === 'm') { r.mustahkam++; r.bilgan++; } else if (x.st === 'g') r.bilgan++; else if (x.n) r.organilmoqda++;
      });
      return r;
    }

    /* ---- VARIANTLAR (08.12.2026) ----
       variant(karta, soni) → { ops: [lug'at yozuvlari], i: to'g'risining o'rni, arab: variantlar arabchami, mt: [ko'rsatiladigan matnlar] — faqat
       olmosh kartasida (tepada «OLMOSH variantlari»; bo'lmasa — vMatn) } yoki null (variant topilmadi).
       Kartalar: a / o — variantlar ma'no (vMatn), u — arabcha so'z (r.ar; ma'no ko'plikda bo'lsa — ko'pligi, natijada `ar` — variantlar tartibida; 31.12.2026). Shakl kartasi (s — harf turi) variantlarini sahifa o'zi tuzadi.
       TO'G'RI JAVOB BITTA bo'lishi shart — shuning uchun chalg'ituvchi:
         - shu so'zning oilasidan emas (asl / ay bo'yicha bitta so'z, harakatsiz yozilishi bir xil yozuvlar) va shakllari kesishmaydi
           (ko'pligi, muannasi, fe'l shakllari — masalan fe'lga uning masdari bilan bir xil ot variant bo'lmaydi);
         - ma'no variantida: ko'rinadigan ma'nosining hech bir bo'lagi shu so'zning BIRORTA ma'nosida yo'q (boshqa darsdagi ma'nosi,
           o'tgan zamon shakli, lug'atdagi qo'shimcha ma'nosi `y` ham) — «so'zning boshqa ma'nosi» xato deb chiqmaydi;
         - arabcha variantda: o'sha so'zning (butun oilasining) hech bir ma'no bo'lagi so'ralgan so'z ma'nolarida yo'q;
         - variantlar o'zaro ham takrorlanmaydi (ma'no bo'lagi, matni yoki yozilishi bir xil ikki variant bo'lmaydi).
       CHALG'ITUVCHI KUCHLI bo'lsin (tasodifiy so'z osongina chiqarib tashlanadi): o'sha turdan (ism / fe'l / harf / olmosh), shu yoki
       yaqin darsdan (mavzusi bir), yozilishi o'xshash so'zlar ustun (مَكْتَبٌ ↔ مَكْتَبَةٌ); arabcha variantda — o'quvchi o'tgan
       darslar so'zlari ustun (ko'rmagan so'z o'zi chiqib ketadi); ma'no variantida uzunligi to'g'ri javobga yaqini ustun (uzun-qisqaligi
       sir bermasin). Har safar biroz tasodif — bir so'z qayta so'ralganda variantlar va o'rni boshqacha. */
    var VB = null, kitobD = {}, TEZ = {};
    (o.darslar || []).forEach(function (d) { kitobD[d.n] = d.kitob; if (d.tez) TEZ[d.n] = 1; });   /* tez — ruscha rejimda tarjimasi yo'q dars (08.12.2026: uning so'zi variant bo'lmaydi — ma'nosi o'zbekcha qolardi) */
    function vIndeks() {
      if (VB) return VB;
      var all = o.barcha || o.lugat, FAM = {}, YA = {};
      all.forEach(function (r) {
        var f = String(r.asl || r.id); (FAM[f] = FAM[f] || []).push(r);
        var y = yalangA(r.ar); if (y) (YA[y] = YA[y] || []).push(r);
      });
      VB = { FAM: FAM, YA: YA, OQ: {}, hov: [] };
      all.forEach(function (r) {
        if (!r.tk || r.tur === 'atoqli' || TEZ[r.d]) return;
        var t = vMatn(r), y = yalangA(r.ar);
        if (!t || !y) return;
        var q = bolak(t);
        VB.hov.push({ r: r, t: t, n: vNorm(t), q: q, qt: q.map(vTok), w: vSoz(q), y: y, at: vArTok(r.ar), sh: vShakl(r), s: vSinf(r), ms: manosizR(r), qv: /\(/.test(t), el: vEll(t), ol: olmR(r), kt: kopT(t), j: r.jam && /^[\u0621-\u065F\u0670\u0671]+$/.test(r.jam[0]) ? yalangA(r.jam[0]) : '' });
      });
      return VB;
    }
    function vOila(r) {                                     /* bitta so'zning hamma yozuvlari */
      var V = vIndeks(), a = (V.FAM[String(r.asl || r.id)] || []).slice();
      (V.YA[yalangA(r.ar)] || []).forEach(function (x) { if (a.indexOf(x) < 0) a.push(x); });
      if (a.indexOf(r) < 0) a.push(r);
      return a;
    }
    function vOilaQ(r) {                                    /* so'z oilasining hamma ma'no bo'laklari (kesh) */
      var V = vIndeks(), f = String(r.asl || r.id);
      if (!V.OQ[f]) { var q = {}; vOila(r).forEach(function (z) { hamQism(z).forEach(function (p) { q[p] = 1; }); }); V.OQ[f] = q; }
      return V.OQ[f];
    }
    function olmOila(r) {                                   /* so'z oilasining hamma olmosh asoslari (kesh) */
      var V = vIndeks(), f = 'a' + (r.asl || r.id);
      if (!V.OQ[f]) { var q = {}; vOila(r).forEach(function (z) { if (z.tur === 'zamir' || olmR(z)) { var a = olmAsos(z), k; for (k in a) q[k] = 1; } }); V.OQ[f] = q; }
      return V.OQ[f];
    }
    function vOilaW(r) { var V = vIndeks(), f = 'w' + (r.asl || r.id); if (!V.OQ[f]) V.OQ[f] = vSoz(Object.keys(vOilaQ(r))); return V.OQ[f]; }   /* oila ma'nolarining 5+ harfli so'zlari (kesh) */
    function vOilaT(r) { var V = vIndeks(), f = 't' + (r.asl || r.id); if (!V.OQ[f]) V.OQ[f] = Object.keys(vOilaQ(r)).map(vTok); return V.OQ[f]; }   /* oila ma'no bo'laklari — so'zlarga (kesh; ICHMA-ICH) */
    function olmKes(a, b) { for (var k in a) if (b[k]) return true; return false; }
    function variant(c, soni, rnd) {
      if (!c || !c.n || c.tur === 's') return null;
      rnd = rnd || Math.random; soni = soni || 4;
      var V = vIndeks(), r = c.n.r, arab = c.tur === 'u', s0 = vSinf(r), kop = kopM(r), arK = arab && kop, y0 = yalangA(arK ? arM(r) : r.ar), tart = VSINF[s0];   /* kop — ma'no so'zning ko'pligiga tegishli (KO'PLIK MA'NOSI) */
      var oz = {}, TQ = {}, SH = {}, AT = [];               /* so'zning o'z oilasi, hamma ma'no bo'laklari, hamma shakllari, arabcha so'zlari (ICHMA-ICH) */
      var P0 = arab ? null : olmR(r), A0 = P0 ? olmOila(r) : null, ZV0 = !olmR(r) && r.tur !== 'zamir' && /замир/i.test(String(r.uzA || r.uz || ''));   /* olmosh kartasi (tepada «OLMOSH variantlari»); A0 — so'z oilasining hamma asoslari */
      c.n.m.concat([r]).forEach(function (x) {
        var fx = String(x.asl || x.id);
        vOila(x).forEach(function (z) {
          if (oz[z.id]) return;
          if (P0 && String(z.asl || z.id) !== fx) { var pz = olmR(z); if (pz && !olmBir(P0, pz)) return; }   /* harakatsiz yozilishi bir xil, lekin asosi boshqa olmosh — oila emas (asosi bir — oila, chiqmaydi) */
          oz[z.id] = 1;
          hamQism(z).forEach(function (p) { TQ[p] = 1; });
          vShakl(z).forEach(function (f) { SH[f] = 1; });
          AT.push(vArTok(z.ar));
        });
      });
      var W0 = vSoz(Object.keys(TQ)), TQT = Object.keys(TQ).map(vTok);
      function arIbora(at) { for (var k = 0; k < AT.length; k++) if (vArIchida(AT[k], at) || vArIchida(at, AT[k])) return true; return false; }
      var t0 = vMatn(r), l0 = t0.length, qv0 = /\(/.test(t0), el0 = vEll(t0), ms0 = manosizR(r), sf0 = r.mn ? 1 : 0, jm0 = r.jam && r.jam.length ? 1 : 0;
      function yaqin(d, a1, a2, a3) { return d === r.d ? a1 : kitobD[d] === kitobD[r.d] ? (Math.abs(d - r.d) <= 2 ? a2 : a3) : 0; }
      var sh = arab || c.tur === 'o' ? '' : shaklM(r) && r.sh;                         /* fe'l matndagi shaklda — variantlar ham faqat shu shakldagi fe'llar (24.12.2026) */
      var nom = [];
      V.hov.forEach(function (h) {
        var x = h.r, i, b, po = P0 ? h.ol : null;
        if (oz[x.id]) return;
        if (sh && !feMos(x, sh)) return;
        if (arK && (h.s !== 'i' || !h.j)) return;                                    /* javob ko'plikda — variantlar ham faqat ko'pligi bor otlar */
        if (tart.indexOf(h.s) < 0) return;                                           /* son ↔ boshqa so'z — variant emas (VSINF) */
        if (arIbora(h.at)) return;                                                   /* ICHMA-ICH: biri ikkinchisining iborasi (بِـ ↔ مُرَادٌ بِـ) */
        if (po) { if (olmBir(P0, po) || olmKes(A0, olmOila(x))) return; }           /* olmosh ↔ olmosh: asosi bir yoki oilasining biror asosi umumiy — bir javob */
        else if (ZV0 && (h.s === 'z' || x.tur === 'zamir')) return;                  /* «фасл замири» kabi kartaga olmosh — u ham shu vazifada kelishi mumkin (هُمَا) */
        else if (P0) return;                                                         /* olmosh kartasiga faqat olmosh: «1.агар 2.пайтда», «...مَا — зоида ҳарфи» kabi
                                                                                        boshqa so'z bir qarashda chiqib ketadi — yetmasa variant kamroq (6 o'rniga 5) */
        else {
          for (i = 0; i < h.sh.length; i++) if (SH[h.sh[i]]) return;                 /* shakli kesishadi */
          if (arab) { var oq = vOilaQ(x); for (b in TQ) if (oq[b]) return; if (vOzak(vOilaW(x), W0) || vKesish(vOilaT(x), TQT)) return; }   /* bu so'z ham shu ma'noni beradi, ma'nosi o'zakdosh yoki ichma-ich
             (08.12.2026: مُهَنْدِسٌ ↔ مُهَنْدِسَةٌ «муҳандис» — faqat jinsi bilan farq qiladi; foydalanuvchi: «bu kerak emas. Asosiysi lug'atni o'rganish») */
          else { for (i = 0; i < h.q.length; i++) if (TQ[h.q[i]]) return; if (vOzak(h.w, W0) || vKesish(h.qt, TQT)) return; }   /* bu ma'no shu so'zning ma'nolaridan biri, o'zakdoshi
             yoki ichma-ich («...дан» ↔ «...дан мақсад», «...дан кейин») */
        }
        var si = tart.indexOf(h.s), b_ = si ? -30 - 5 * si : 0, ox = vOxsh(y0, arK ? h.j : h.y);
        if (arab) b_ += 6 * ox + (faol[x.d] || akt[x.id] ? 2.5 : 0) + yaqin(x.d, 2, 1.5, 0.5) + rnd() * 2.5;
        else b_ += 3 * ox + yaqin(x.d, 3, 2, 1) - Math.min(3, Math.abs(h.t.length - l0) / 6) + (h.qv === qv0 ? 0.5 : 0) + (h.el === el0 ? 1.5 : 0) + (ms0 && h.ms ? 10 : 0) + rnd() * 3;   /* el — «...X» shakli bir xil (harf ma'nosiga harf ma'nosi) */
        if (s0 === 'i' && h.s === 'i') b_ += ((x.mn ? 1 : 0) === sf0 ? 1 : 0) + ((x.jam && x.jam.length ? 1 : 0) === jm0 ? 0.5 : 0);
        if (kop && !arab && h.kt) b_ += 5;                                           /* ma'no variantlari orasida ham ko'plikdagisi bo'lsin — javob «-лар»idan bilinmasin */
        nom.push({ h: h, b: b_ });
      });
      nom.sort(function (p, q) { return q.b - p.b; });
      var ol = [], QQ = {}, NN = {}, YY = {}, PP = [], PA = [], QT = [], AA = [], i, j, ok;
      NN[vNorm(t0)] = 1; bolak(t0).forEach(function (p) { QQ[p] = 1; QT.push(vTok(p)); });
      for (i = 0; i < nom.length && ol.length < soni - 1; i++) {
        var h = nom[i].h, po = P0 ? h.ol : null;
        if (po) {                                              /* olmoshlar o'zaro: asosi bir ikkitasi birga chiqmaydi */
          var pa = olmOila(h.r);
          for (ok = true, j = 0; ok && j < PP.length; j++) if (olmBir(PP[j], po) || olmKes(PA[j], pa)) ok = false;
          if (!ok) continue;
          PP.push(po); PA.push(pa); ol.push(h.r);
          continue;
        }
        ok = arab || !NN[h.n];
        for (j = 0; ok && j < h.sh.length; j++) if (YY[h.sh[j]]) ok = false;
        if (!arab) for (j = 0; ok && j < h.q.length; j++) if (QQ[h.q[j]]) ok = false;
        if (ok && !arab && vKesish(h.qt, QT)) ok = false;                            /* variantlar o'zaro ham ichma-ich emas */
        for (j = 0; ok && j < AA.length; j++) if (vArIchida(AA[j], h.at) || vArIchida(h.at, AA[j])) ok = false;
        if (!ok) continue;
        NN[h.n] = 1; h.sh.forEach(function (f) { YY[f] = 1; }); h.q.forEach(function (p) { QQ[p] = 1; }); QT = QT.concat(h.qt); AA.push(h.at);
        ol.push(h.r);
      }
      if (!ol.length) return null;
      var ops = [r].concat(ol), t;
      for (i = ops.length - 1; i > 0; i--) { j = Math.floor(rnd() * (i + 1)); t = ops[i]; ops[i] = ops[j]; ops[j] = t; }
      var V1 = { ops: ops, i: ops.indexOf(r), arab: arab };
      if (arK) V1.ar = ops.map(function (x) { return x.jam[0]; });                    /* hammasi ko'plikda */
      if (sh) V1.mt = ops.map(function (x) { return feShakl(feManba(x, sh, x === r), sh); });
      else if (!arab && !P0) V1.mt = ops.map(function (x) { return harfM(vMatn(x)); });
      if (P0 && !P0.kop && !r.uzA) V1.mt = ops.map(function (x) { var p = x === r ? null : olmR(x); return p ? olmYoz(p, P0) : vMatn(x); });   /* chalg'ituvchi olmoshlar — to'g'ri javobning qo'shimchasida (ruschada — o'z matni) */
      return V1;
    }

    /* savol «Матндаги маъноси?» bo'ladimi (24.12.2026): gapi bor fe'l (ruschada emas — u yerda ma'no infinitiv) yoki ma'nosi bir nechta harf */
    function matnda(n) {
      var r = n.r, m = {}, k = 0;
      if (!r.g || manosiz(n) || r.tur === 'zamir' || olmR(r)) return false;
      if (r.tur === 'fel') return !!shaklM(r);
      if (r.tur !== 'harf') return false;
      vOila(r).forEach(function (z) { var t = (z.uzA ? (z.uzA[z.hm || 0] || z.uzA[0]) : vMatn(z)).replace(/\([^()]*\)|^\d+\./g, ' ').replace(/[\s.]+/g, ' ').trim().toLowerCase(); if (t && !m[t]) { m[t] = 1; k++; } });
      return k > 1;
    }

    return {
      matnda: matnda,
      kartalar: K, jurnal: J, sozlama: soz,
      javob: function (id, bildi, ms, t) { var e = [id, t, bildi ? 3 : 1, Math.max(0, Math.min(60000, Math.round(ms || 0)))]; qosh(e); return e; },
      /* «Мустаҳкамни такрорлаш»: n — navbatdagi so'zlar, j — jami mustahkam, nR — keyingisigacha kun */
      musTak: function (t) { var h = holat(t); return { n: h.R.length, j: h.mJ, nR: h.nR }; },
      keyingi: keyingi, bugun: bugun, ertaga: ertaga, hisob: hisob, variant: variant,
      /* belgi tekshiruvi kartasi (08.12.2026; tepada): o'zi belgilagan, hali tekshirilmagan (oz), bugun xato qilinmagan so'z — «Биламан текшируви»
         (7 kunlik) kartasi — karta(u, 't'), 6 variant; bo'lmasa (kartasi yoki varianti yo'q) — null (belgi avvalgidek 7 kunlik tekshiruvni kutadi) */
      tekshir: function (id, t) {
        var u = U['w' + id];
        if (!u || !u.w) return null;
        var x = hol(u.nk); u.x = x;
        if (x.st !== 'g' || !x.oz || x.xk === kun(t)) return null;
        var k = karta(u, 't'), V = k ? variant(k, 6) : null;
        return V ? { k: k, u: u, yangi: false, qayta: false, qoldi: 0, gr: 'b', V: V } : null;
      },
      /* «Арабчаси?» kartasi → harflardan yig'ish toshlari (tepada «HARFLARDAN YIG'ISH») yoki null — yig'ilmaydigan so'z / boshqa karta */
      yigish: function (c, rnd) { return c && c.tur === 'u' && c.n ? yigTosh(arM(c.n.r), rnd) : null; },   /* ma'no ko'plikda — ko'pligi yig'iladi */
      /* so'z holati — shu jurnal va belgilar bo'yicha (birlik() natijasi); id — lug'at id */
      soz: function (id) { var b = bel(String(id)); return birlik(EV['w' + id], b && b.a, b && b.b, kun, soz); },
      /* bosh sahifa kartasi uchun qisqa hisob (localStorage takror-xulosa) — bosh sahifa takror.js ni yuklamaydi */
      xulosa: function (t) { var b = bugun(t), h = hisob(), e = ertaga(t); return { v: 1, kun: kun(t), qoldi: b.jami, o: b.o.jami, t: b.t.jami, ertaga: e.o + e.t, bilgan: h.bilgan, tb: h.tasdiq, must: h.mustahkam, jami: h.jami }; },
      kun: kun
    };
  }

  /* REYTING BALLI (14.11.2026, foydalanuvchi qarori; docs/texnik.md 19). Ekransiz — server ham aynan shu funksiyalar bilan hisoblaydi (api/_rey.js).
     Kun va hafta — Toshkent vaqti (UTC+5) hamma uchun bir xil; hafta dushanba 00:00 dan.

     ESKI QOIDA (YANGI gacha bo'lgan haftalar, ballEski): to'g'ri javob — 1 ball (bitta karta kuniga bir marta); so'z «биламан»ga yetsa
     (turli kunlarda ketma-ket BILDI marta to'g'ri) — +5 (har so'zga bir marta); kuniga ko'pi bilan KUN_MAX (200); < TEZ ms javob — ball yo'q.

     YANGI QOIDA (26.11.2026, foydalanuvchi: «ball qancha ko'p foydalansa, shu ilovadan shug'ullansa, o'sha odam olishi kerak»; kunlik
     chegara — «1» (olib tashlash), ballar 10 baravar, kunlik seriya — «ha qil»; 30.11.2026 dushanbadan — hafta o'rtasida aralashmasin):
     - to'g'ri javob — B (10): «Машқ» kartalari (w…, q…), dars ichidagi «Машқ» (xd<dars>:<savol>), Сарф (xs<savol>),
       «Қўшимча такрор» (x + karta id — daraja va takror kuniga ta'sir qilmaydi, bKalit ularni tanimaydi; 26.11.2026 da olib tashlandi, eski yozuvlar hisoblanaveradi); bitta kalit kuniga bir marta;
       < TEZ ms javob va xato — ball yo'q, minus yo'q;
     - so'z «биламан»ga yetsa — BILAN (50), har so'zga bir marta (eskisidagi kabi hisob);
     - dars «Машқ»i birinchi marta 80% dan o'tsa — OTDI (100): yozuv xo<dars>, darsga bir marta (opt.otgan berilsa — faqat haqiqatan
       o'tilgan dars, serverda yol.d[n].b >= 80);
     - «Эшитиш» (tinglash.html va dars audiosi): 06.12.2026 gacha — har 5 daqiqa tinglash, yozuv xe, ESH (10), kuniga ESH_MAX (20 ta); endi — xm (pastda);
     - umumiy kunlik chegara YO'Q;
     - kunlik seriya: kunida kamida SER (200) ball yig'ilgan kun — +SER_B (50); ketma-ket shunday kunlar — «🔥 N кун» (seriya()).
     28.11.2026 QO'SHIMCHA (foydalanuvchi: «ballni ko'paytirmoqchi bo'luvchilar ishlab o'tiraversa bo'ladimi?» → «1 kundan keyin ball beradigan
     bo'laversin», oraliq yo'l — «qilinsin»; 30.11.2026 dan, ya'ni yangi qoida bilan birga):
     - SAVOL (xd… — «Эъроб», «Боб якуни», «Китоб якуни», «Хатолар устида ишлаш»; xs… — Сарф): kunning BIRINCHI javobi hal qiladi
       (xato qilingan kuni qayta to'g'ri topilsa — ball yo'q: to'g'ri javob ko'rsatilgan); umrida birinchi marta ball bergan to'g'ri javob — B (10),
       keyingi kunlarda qayta to'g'ri — TAK (3). DAN dan oldingi jurnal yozuvlari ham «ilgari topilgan» sanaladi (26.11.2026 dan yoziladi);
     - «Боб якуни» birinchi marta 80% — BOB (200), «Китоб якуни» — KITOB (500): yozuv xy<kalit> (bob kaliti yoki K<kitob>), bir marta;
       opt.yak(kalit) — serverda yol.y[kalit].b >= 80;
     - seriya kuni: kunlik olov maqsadiga (olovM()) yetgan kun, tinglash bilan ham (28.12.2026 dan; SER_JG gacha — SER (200) ball VA kamida SER_J (100) tasi «Эшитиш»dan boshqa).
     06.12.2026 «ЭШИТИШ» — HAR DAQIQA (foydalanuvchi: «har minutiga beradigan qilsak», «ball kam emasmi, biroz ko'tarsak» → taklif → «Qil»):
     - yozuv xm: [ 'xm', vaqt, 0, daqiqa ] — har to'liq daqiqa ESH_DAQ (5) ball, kunlik chegara YO'Q (foydalanuvchi: «300 lik limitni ol,
       ortiqcha narsa kerakmas, tushunarli bo'lsin»);
     - eski xe yozuvlari (har biri 5 daqiqa — ESH (10), kuniga ESH_MAX (20) ta) avvalgidek hisoblanadi.
     12.12.2026 «ЭШИТИШ» — HAR DAQIQA 20 (foydalanuvchi: «Eshitishga ko'proq bal bersin» → variantlar → «Daqiqasiga 20 ball» →
     himoyasiz variant «1» — takror tinglash ham, kunlik chegara ham yo'q): ESH_DAN (14.12.2026 00:00, dushanba) dan keyingi xm yozuvlari —
     har daqiqa ESH_DAQ2 (20); undan oldingilari — ESH_DAQ (5) (hafta o'rtasida reyting aralashmasin, REY.QAT kabi).
     30.12.2026 «ЭШИТИШ» — HAR DAQIQA 100 (ish/eshitish-100; foydalanuvchi: «Eshitishga 100 ball berish kere heckim eshitmayapti», «Baribir kopaytirish kerak
     eshitish muhim» → «Qil»): ESH_DAN3 (04.01.2027 00:00, dushanba) dan keyingi xm yozuvlari — ESH_DAQ3 (100); oldingilari — 20 / 5. Narx — eshNarx(t).
     28.12.2026 TENG BALL (foydalanuvchi: «hammasini bir xil qilgan yaxshi, chunki birinchi qilib olganlar hammadan o'tib ketyapti va oldin
     darslarni o'tib bo'lganlar qolib ketyapti», «Боб якуни va Китоб якуни juda qiyin … ko'proq ball berish kerak» → maket → «Ha»):
     TENG (28.12.2026 00:00, dushanba — shu hafta boshi; foydalanuvchi: «hozirdan yangi sistema ishlasin») dan —
     - takror savol ham B (10) (TAK faqat undan oldingi javoblarga);
     - «Боб якуни» — BOB2 (1000), «Китоб якуни» — KITOB2 (5000), har imtihon HAFTASIGA bir marta (oldin topshirganlar ham olsin);
     - so'z birinchi marta «мустаҳкам» bo'lsa — MUS (100) (birlik().m1; TENG dan oldin bo'lgani — yo'q);
     - o'zi «Биламан» deb belgilagan so'z 7 kunlik tekshiruvdan o'tsa — BILAN (50) (birlik().o1; so'zga bir marta). Buning uchun opt.soz — so'z
       belgilari {a, b} («soz»; serverda d.soz).
     28.12.2026 KUNLIK OLOV — SHAXSIY MAQSAD (foydalanuvchi: «olov o'rtacha balldan kelib chiqib qilsa bo'lmaydimi har hafta va ko'proq qilish kerak» →
     maket → «Hop»): OLV kunidan SER / SER_B o'rniga olovM() — birinchi haftada maqsad OLV_MIN (300), OLV_H (04.01.2027, dushanba) dan har dushanba
     o'tgan haftadagi kunlik o'rtachaning 70 foizi (300…1000), mukofot — maqsadning yarmi. OLV gacha bo'lgan kunlar eski qoidada qoladi
     (yongan olov o'chmaydi) — shuning uchun OLV doim JOYLANADIGAN kunning ertasi bo'lsin (src/build/ball_tekshir.js tekshiradi).
     Yozuvlar takror jurnalida (takror-j; baza.js bilan serverga — birlashtirish, tozalash, ruscha profil avvalgidek). */
  /* 04.01.2027 HAFTALIK BALL (02.01.2027, ish/ball-hafta; foydalanuvchi: «1 ta dars 200, 1 vahda yakuniga 1000, 1 kitob yakuniga 10 000, haftada 1 martaga»,
     «ballarni esa 100 bo'lganda beradigan qilsak-chi?», «unda 80 qoladi» → hisob va maket → «Hop»): HFT (04.01.2027 00:00, dushanba) dan —
     - «Эъроб» darsi: hamma savoli yechilib, xatolari ham tuzatilsa — DARS (500): yozuv xh<dars> (tg.js darsYech), har dars HAFTASIGA bir marta;
       har savolga +10 va «дарс ўтилди» +100 (xo) yo'q — oldin bitta darsni har kuni yodaki bosib, haftasiga o'n minglab ball yig'ish mumkin edi;
     - «Боб якуни» — BOB3 (2000), «Китоб якуни» — KITOB3 (1-kitob 10 000, 2-kitob 20 000 — 841 savol; keyingi kitoblar ham 20 000): 80% dan
       o'tsa, haftasiga bir marta; yakundagi javoblarga (xi…) alohida ball yo'q va ular dars balini ham bermaydi;
     - dars bali kunlik olov o'rtachasiga kiradi (oldingi savol ballari o'rnida), yakunlarniki — avvalgidek kirmaydi;
     - Сарф, «Луғат», «Эшитиш» — o'zgarmadi. */
  /* 04.01.2027 DARAJA BALI BIR XIL (29.12.2026, ish/mustahkam-takror; foydalanuvchi: «Mustahkamda ko'p beryapti, ba'zilar oshib ketyapti … darajasi
     oshganga alohida bir xil ball bo'lsa» → maket → «yaxshilab o'ylab qilaver»): DAR dan — «биламан»ga birinchi marta javoblari bilan chiqsa (b1) va
     «мустаҳкам»ga har chiqqanda (mm — unutib qayta chiqqani ham) DARB (50); o'zi belgilagan so'z tekshiruvdan o'tsa — faqat javob bali (B). DAR gacha —
     yuqoridagi TENG qoidasi (100 / 50). Mustahkam so'z takrorida (rejim 'r') daraja o'zgarmaydi — B. Tekshiruv — src/build/ball_tekshir.js */
  var REY = { TZ: 5 * 3600000, KUN_MAX: 200, TEZ: 700, BILDI: 3, YANGI: 5,
    DAN: 1795978800000,                                    /* 30.11.2026 00:00 (Toshkent) — yangi qoida shu haftadan */
    QAT: SOZ.qattiq,                                       /* 14.12.2026 00:00 (Toshkent) — «Машқ» kartasida ham kunning birinchi javobi hal qiladi (yuqorida SOZ.qattiq izohi) */
    B: 10, TAK: 3, BILAN: 50, OTDI: 100, BOB: 200, KITOB: 500, ESH: 10, ESH_MAX: 20, ESH_DAQ: 5, ESH_DAQ2: 20, ESH_DAN: 1797188400000, ESH_DAQ3: 100, ESH_DAN3: 1799002800000, SER: 200, SER_J: 100, SER_JG: 1798398000000, SER_B: 50,
    OLV: 1798484400000, OLV_H: 1799002800000, OLV_K: 0.7, OLV_MIN: 300, OLV_MAX: 1000,   /* kunlik olov maqsadi — o'quvchining o'tgan haftadagi o'rtachasidan (olovM()); OLV — boshlanish kuni (birinchi haftada hammaga OLV_MIN), OLV_H — shaxsiy maqsadli birinchi dushanba (04.01.2027) */
    DAR: 1799002800000, DARB: 50,   /* 04.01.2027 00:00 (dushanba) dan: daraja oshsa — bir xil 50: «Биламан»ga birinchi marta, «Мустаҳкам»ga har chiqqanda; o'zi belgilagan so'z tekshiruvdan o'tsa — faqat javob bali */
    HFT: 1799002800000, DARS: 500, BOB3: 2000, KITOB3: { 1: 10000, 2: 20000 },   /* 04.01.2027 00:00 (dushanba) dan: «Эъроб» — dars to'liq yechilsa (xh<dars>) 500, «Боб якуни» 2000, «Китоб якуни» 10 000 / 20 000, har biri haftasiga bir marta; har savolga alohida ball yo'q (yuqorida «HAFTALIK BALL») */
    TENG: 1798398000000, MUS: 100, BOB2: 1000, KITOB2: 5000 };                       /* 28.12.2026 00:00 (Toshkent, dushanba) dan: takror savol ham B (10); so'z birinchi marta «мустаҳкам» — MUS; o'zi «Биламан» deb belgilagan so'z 7 kunlik tekshiruvdan o'tsa — BILAN */
  if (typeof window !== 'undefined' && window.KORISH) REY.HFT = Math.min(REY.HFT, haftaBoshi(Date.now()));   /* github.io ko'rish sahifasi — yangi qoida hozirdan ko'rinsin (tg.js HFT bilan bir xil) */
  function kitobB(kl) { return REY.KITOB3[kl.slice(1)] || REY.KITOB3[2]; }
  function eshNarx(t) { return t >= REY.ESH_DAN3 ? REY.ESH_DAQ3 : t >= REY.ESH_DAN ? REY.ESH_DAQ2 : REY.ESH_DAQ; }   /* tinglash daqiqasi bali (tg.js eNarx bilan bir xil) */
  function tkun(t) { return Math.floor((t + REY.TZ) / 86400000); }
  function haftaBoshi(t) { var d = tkun(t); return (d - ((d + 3) % 7)) * 86400000 - REY.TZ; }   /* 01.01.1970 — payshanba */
  function saralangan(jurnal) {
    return (jurnal || []).filter(function (e) { return e && typeof e[0] === 'string' && typeof e[1] === 'number'; }).sort(function (a, b) { return a[1] - b[1]; });
  }
  function ballEski(jurnal, dan, gacha) {
    var j = saralangan(jurnal), kb = {}, kn = {}, W = {}, jami = 0;
    gacha = gacha || Infinity;
    j.forEach(function (e) {
      if (e[0].charAt(0) === 'x' || /^w\d+b$/.test(e[0])) return;   /* yangi qoida yozuvlari — eski haftalarga kirmaydi; w…b — belgi tekshiruvi, ball yo'q */
      var d = tkun(e[1]), ichida = e[1] >= dan && e[1] < gacha, b = 0, m = /^w(\d+)[auos]$/.exec(e[0]);
      if (m) {                                             /* so'z hisobi — ichida bo'lmasa ham yuritiladi (ketma-ketlik oldindan boshlangan bo'lishi mumkin) */
        var x = W[m[1]] = W[m[1]] || { d: 0, k: null, bor: false };
        if (e[2] === 1) { x.d = 0; x.k = null; }
        else { if (d !== x.k) { x.k = d; x.d++; } if (x.d >= REY.BILDI && !x.bor) { x.bor = true; if (ichida) b += REY.YANGI; } }
      }
      if (!ichida) return;
      if (e[2] === 3 && !(e[3] != null && e[3] > 0 && e[3] < REY.TEZ) && !kb[e[0] + '|' + d]) { kb[e[0] + '|' + d] = 1; b += 1; }
      if (!b) return;
      var q = Math.min(b, REY.KUN_MAX - (kn[d] || 0)); if (q <= 0) return;
      kn[d] = (kn[d] || 0) + q; jami += q;
    });
    return jami;
  }
  /* yangi qoida: har kun (Toshkent kun raqami) → ball (DAN dan boshlab; seriya bonusisiz). opt.otgan(n) — dars o'tilganmi, opt.yak(kalit) —
     bob/kitob imtihoni 80% dan o'tilganmi (ixtiyoriy); opt.dan — DAN o'rniga (faqat ko'rish/sinov sahifalarida «+10» va seriyani hozirdan
     ko'rsatish uchun; reyting — doim DAN). → { K: {kun: ball}, E: {kun: «Эшитиш» bali}, A: {kun: javob va tinglash bali, bonussiz}, C: {kun: {s|m|e|b: ball}}, M: {kun: tinglangan daqiqa},
     O: oxirgi ball bergan yozuv [vaqt, ball, tur] } (C, M, O — «Рейтинг»dagi o'z ball tarkibi uchun, 06.12.2026; tur: s — savol, m — «Машқ»,
     e — «Эшитиш», b — dars/bob/kitob bonusi) */
  function boshi(opt) { return opt && opt.dan != null ? opt.dan : REY.DAN; }
  function tez(e) { return e[3] != null && e[3] > 0 && e[3] < REY.TEZ; }
  function savolmi(k) { var c = k.charAt(1); return k.charAt(0) === 'x' && (c === 'd' || c === 'i' || c === 's'); }   /* xd — dars savoli (HFT gacha bob/kitob yakuniniki ham), xi — bob/kitob yakuni va «Хатолар устида ишлаш» savoli (HFT dan), xs — Сарф */
  function kunHisob(jurnal, opt) {
    var j = saralangan(jurnal), kb = {}, W = {}, xo = {}, xy = {}, ec = {}, K = {}, E = {}, C = {}, M = {}, A = {}, O = null, sb = {}, st = {},
      otg = opt && opt.otgan, yak = opt && opt.yak, dan = boshi(opt), sz = (opt && opt.soz) || {}, EV = guruhla(j), Q = {};
    for (var u in EV) if (u.charAt(0) === 'w') {           /* so'zning birinchi «мустаҳкам» (m1) va o'z belgisi tasdiqlangan (o1) javobi */
      var bz = birlik(EV[u], (sz.a || {})[u.slice(1)], (sz.b || {})[u.slice(1)], tkun);
      if (bz.o1 >= REY.TENG && bz.o1 < REY.DAR) Q[u + '|' + bz.o1] = 'o';
      if (bz.m1 >= REY.TENG && bz.m1 < REY.DAR) Q[u + '|' + bz.m1] = 'm';
      if (bz.b1 >= REY.DAR) Q[u + '|' + bz.b1] = 'G';
      bz.mm.forEach(function (v) { if (v >= REY.DAR) Q[u + '|' + v] = 'M'; });
    }
    j.forEach(function (e) {
      var k = e[0], t = e[1], d = tkun(t), b = 0, eb = 0, ab = 0, dq = 0, tr = 'm', m = /^w(\d+)[auos]$/.exec(k);
      if (/^w\d+b$/.test(k)) return;                       /* belgi tekshiruvi (08.12.2026) — ball bermaydi (belgi avval ham bermasdi) */
      if (m) {
        var x = W[m[1]] = W[m[1]] || { d: 0, k: null, bor: false };
        if (e[2] === 1) { x.d = 0; x.k = t >= REY.QAT ? d : null; }   /* QAT dan: xato qilingan kuni qayta topilgani kun sanalmaydi (birlik() kabi) */
        else { if (d !== x.k) { x.k = d; x.d++; } if (x.d >= REY.BILDI && !x.bor && t < REY.DAR) { x.bor = true; b += REY.BILAN; } }
        var qz = Q['w' + m[1] + '|' + t];
        if (qz === 'o' && !x.bor) { x.bor = true; b += REY.BILAN; }
        if (qz === 'm') b += REY.MUS;
        if (qz === 'M') b += REY.DARB;                     /* DAR dan: daraja oshsa bir xil ball */
        if (qz === 'G' && !x.bor) { x.bor = true; b += REY.DARB; }
      }
      var k2 = k.slice(0, 2);
      if (k2 === 'xo') {                                    /* dars birinchi marta o'tildi */
        var n = k.slice(2); tr = 's';
        if (!xo[n] && t < REY.HFT) { xo[n] = 1; if (!otg || otg(n)) b += REY.OTDI; }
      } else if (k2 === 'xh') {                             /* HFT dan: darsning hamma savoli yechildi, xatolari ham tuzatildi — har dars haftasiga bir marta (02.01.2027) */
        var hn = k.slice(2), hk = hn + '|' + haftaBoshi(t); tr = 's';
        if (!xo[hk] && t >= REY.HFT) { xo[hk] = 1; if (!otg || otg(hn)) { ab = REY.DARS; b += ab; } }
      } else if (k2 === 'xy') {                             /* «Боб якуни» / «Китоб якуни» birinchi marta o'tildi (28.11.2026) */
        var kl = k.slice(2); tr = 'b';
        var tn = t >= REY.TENG, kb2 = tn ? kl + '|' + haftaBoshi(t) : kl, ki = kl.charAt(0) === 'K';   /* TENG dan — har imtihon haftasiga bir marta */
        if (!xy[kb2]) { xy[kb2] = 1; if (!yak || yak(kl)) b += t >= REY.HFT ? (ki ? kitobB(kl) : REY.BOB3) : tn ? (ki ? REY.KITOB2 : REY.BOB2) : ki ? REY.KITOB : REY.BOB; }
      } else if (k === 'xe' || k === 'xm') {                /* tinglash: xe — eski 5 daqiqa (10, kuniga 20 ta), xm — N daqiqa (har biri eshNarx(t): 5 → 20 → 100; chegarasiz) */
        tr = 'e';
        if (k === 'xe') { if ((ec[d] || 0) < REY.ESH_MAX) { ec[d] = (ec[d] || 0) + 1; eb = REY.ESH; dq = 5; } }
        else { dq = Math.max(1, Math.min(60, Math.floor(+e[3]) || 1)); eb = eshNarx(t) * dq; }   /* 60 — bitta yozuvdagi daqiqa (odatda ≤ 5) */
        b += eb;
      } else if (savolmi(k)) {                              /* savol: kunning birinchi javobi; birinchi marta — B, keyin — TAK (28.11.2026); HFT dan faqat Сарф — «Эъроб» va yakun javobiga alohida ball yo'q */
        if (k2 !== 'xs' && t >= REY.HFT) return;
        tr = k2 === 'xs' ? 'f' : 's';
        if (!sb[k + '|' + d]) {
          sb[k + '|' + d] = 1;
          if (e[2] === 3 && !tez(e)) { ab = st[k] && t < REY.TENG ? REY.TAK : REY.B; b += ab; st[k] = 1; }
        }
      } else {                                              /* «Машқ» kartasi: QAT gacha — kartaning shu kundagi birinchi TO'G'RI javobi; QAT dan — so'zning shu kundagi BIRINCHI javobi (xatodan keyin qayta topilgani — ball yo'q) */
        var yq = t >= REY.QAT, kk = (yq && m ? 'w' + m[1] : k) + '|' + d, tg = e[2] === 3 && !tez(e);
        if (!kb[kk] && (yq || tg)) { kb[kk] = 1; if (tg) { ab = REY.B; b += ab; } }
      }
      if (b && t >= dan) {
        K[d] = (K[d] || 0) + b; if (ab || eb) A[d] = (A[d] || 0) + ab + eb; if (eb) { E[d] = (E[d] || 0) + eb; M[d] = (M[d] || 0) + dq; }
        var c = C[d] = C[d] || {}; c[tr] = (c[tr] || 0) + b;
        if (!O || t >= O[0]) O = [t, b, tr];
      }
    });
    return { K: K, E: E, C: C, M: M, A: A, O: O };
  }
  /* seriya kuni: kunlik olov maqsadiga (olovM()) yetgan kun — ball qayerdan kelgani farqsiz, tinglash bilan ham yonadi (28.12.2026, foydalanuvchi:
     «Eshitib ham bo'laversachi, oddiy, tushunarli»). SER_JG (28.12.2026 00:00) gacha bo'lgan kunlar — eski shart: kamida SER_J tasi «Эшитиш»dan boshqa */
  function serKun(H, d) { var k = H.K[d] || 0; return k >= olovM(H, d).m && (d >= tkun(REY.SER_JG) || k - (H.E[d] || 0) >= REY.SER_J); }
  /* d kunining olov maqsadi va mukofoti: OLV gacha — SER / SER_B; birinchi hafta — OLV_MIN; keyin har dushanba — o'tgan haftada shug'ullangan
     kunlarning o'rtacha bali × OLV_K (50 gacha yaxlit, OLV_MIN…OLV_MAX). O'rtachaga faqat javob va tinglash bali kiradi (A) — bir martalik
     bonuslar (dars, bob/kitob yakuni, «Биламан» +50, «Мустаҳкам» +100) va olovning o'zi kirmaydi. Mukofot — maqsadning yarmi.
     → { m: maqsad, b: mukofot, o: o'rtacha (0 — hisoblanmagan) } */
  function olovM(H, d) {
    if (d < tkun(REY.OLV)) return { m: REY.SER, b: REY.SER_B, o: 0 };
    var h = d - ((d + 3) % 7), Z = H.Z = H.Z || {}, s = 0, n = 0, i;
    if (Z[h]) return Z[h];
    if (h >= tkun(REY.OLV_H)) for (i = h - 7; i < h; i++) if (H.A[i]) { s += H.A[i]; n++; }
    var o = n ? Math.round(s / n) : 0, m = Math.max(REY.OLV_MIN, Math.min(REY.OLV_MAX, Math.round(o * REY.OLV_K / 50) * 50));
    return (Z[h] = { m: m, b: m / 2, o: o });
  }
  function yangiBall(H, dan, gacha) {
    var jami = 0, d0 = tkun(Math.max(dan, REY.DAN)), d1 = gacha === Infinity ? Infinity : tkun(gacha - 1);
    for (var d in H.K) { d = +d; if (d < d0 || d > d1) continue; jami += H.K[d] + (serKun(H, d) ? olovM(H, d).b : 0); }
    return jami;
  }
  /* hafta (yoki istalgan oraliq) bali: DAN dan oldingi qismi — eski qoida, keyingisi — yangi */
  function ball(jurnal, dan, gacha, opt) {
    dan = dan || 0; gacha = gacha || Infinity;
    var jami = 0;
    if (dan < REY.DAN) jami += ballEski(jurnal, dan, Math.min(gacha, REY.DAN));
    if (gacha > REY.DAN) jami += yangiBall(kunHisob(jurnal, opt ? { otgan: opt.otgan, yak: opt.yak, soz: opt.soz } : null), dan, gacha);
    return jami;
  }
  /* «Рейтинг» → «Ҳафта»dagi o'z ball tarkibi (06.12.2026, foydalanuvchi: «reytingga kirgan paytda nimadan qanaqa ball olgani ko'rinsin …
     oxirgi marta qancha olganini» → «Qil»): oraliq (DAN dan keyingi qismi) bo'yicha — ball() bilan bir xil hisob, turlarga bo'lingan.
     → { jami, s («Эъроб»: HFT dan xh — dars to'liq yechildi; oldin xd javoblari va «дарс ўтилди» +100), f (Сарф: xs), b («Якунлар»: bob/kitob yakuni mukofoti), m («Луғат»), e («Эшитиш»), o (olov), daq (tinglangan daqiqa), bugun (seriya bonusi bilan),
     oxir: [vaqt, ball, tur] | null — oxirgi ball (oraliqdan qat'i nazar) } */
  function tafsil(jurnal, dan, gacha, opt, t) {
    var H = kunHisob(jurnal, opt ? { otgan: opt.otgan, yak: opt.yak, soz: opt.soz } : null);
    gacha = gacha || Infinity;
    var d0 = tkun(Math.max(dan || 0, REY.DAN)), d1 = gacha === Infinity ? Infinity : tkun(gacha - 1), bd = tkun(t || Date.now()),
      r = { jami: 0, s: 0, f: 0, m: 0, e: 0, b: 0, o: 0, daq: 0, bugun: 0, oxir: H.O };
    for (var d in H.K) {
      d = +d; if (d < d0 || d > d1) continue;
      var c = H.C[d] || {}, sr = serKun(H, d) ? olovM(H, d).b : 0;
      r.s += c.s || 0; r.f += c.f || 0; r.m += c.m || 0; r.e += c.e || 0; r.b += c.b || 0; r.o += sr; r.daq += H.M[d] || 0;
      r.jami += H.K[d] + sr; if (d === bd) r.bugun = H.K[d] + sr;
    }
    return r;
  }
  /* bugungi ball (seriya bonusisiz) va seriya: shartga yetgan ketma-ket kunlar; bugun hali yetmagan bo'lsa — kechagacha.
     → { bugun, ok (bugun olov yondi), seriya, chegara (bugungi maqsad), mukofot, orta (o'tgan
     hafta o'rtachasi; 0 — hisoblanmagan), hafta (dushanbadan 7 kun: 1 — yongan), bk (bugun nechanchi) } (DAN dan oldin — 0) */
  function kunlik(jurnal, t, opt) {
    var H = kunHisob(jurnal, opt), d = tkun(t || Date.now()), bug = H.K[d] || 0, ok = serKun(H, d), n = 0, i = ok ? d : d - 1, d0 = tkun(boshi(opt)), mq = olovM(H, d);
    while (i >= d0 && serKun(H, i)) { n++; i--; }
    return { bugun: bug, ok: ok, seriya: n, chegara: mq.m, mukofot: mq.b, orta: mq.o,
      hafta: [0, 1, 2, 3, 4, 5, 6].map(function (q) { return serKun(H, d - ((d + 3) % 7) + q) ? 1 : 0; }), bk: (d + 3) % 7 };   /* hafta — dushanbadan 7 kun: olov yonganmi; bk — bugun nechanchisi (0 — dushanba) */
  }

  return { yarat: yarat, SOZ: SOZ, VER: 2, muddat: muddat, ball: ball, tafsil: tafsil, kunlik: kunlik, haftaBoshi: haftaBoshi, REY: REY, manosiz: manosiz, birlik: birlik, holatlar: holatlar, tasdiq: tasdiq, vMatn: vMatn, shaklM: shaklM, feShakl: feShakl, harfM: harfM, yigSoz: yigSoz, sonM: sonM, kopM: kopM, arM: arM };
});
