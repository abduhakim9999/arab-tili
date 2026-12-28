/* github.io ko'rish manzili (tayyor/__NOM__/; src/build/korish.sh har sahifa boshiga qo'yadi, 14.11.2026; docs/texnik.md 1).
   Asosiy github.io natijalariga tegmaydi: localStorage va keshlar «korish:__NOM__:» oldi bilan alohida;
   server (window.Baza, /api, statistika) va service worker o'chiq — sinov sahifasi kabi («Синов саҳифасида уланмайди»).
   09.12.2026 (foydalanuvchi: «aynan shu to'g'irlangan oyna ochiladigan qilsa», «so'ralmaydigan bo'laversin», «har kirganimda yo'riqnomam
   chiqib kelyapti» → «Qil»): kirish kodi so'ralmaydi (tg.js KORISH + «kirish-ok» umumiy), yo'riqnomalar o'zi ochilmaydi («…-qol» belgisi
   bo'lmasa «1» — ⓘ bilan ochiladi), dars sahifasida #tN — N-yorliq (1 Матн, 2 Луғат, 3 Машқ), #gN — N-gapga siljitadi (N — ma'lumotdagi gap
   raqami: sinxron/N.json kaliti, so'z data-i «N-…»; chatlar «99/15» deb aytadigani). */
(function () {
  var P = 'korish:__NOM__:', api = /\/api\/|vercel\.app/;
  window.KORISH = 1;                                    /* ko'rish sahifasi: kirish talab qilinmaydi (tg.js Kirish) — server baribir o'chiq */
  try {
    var L = window.localStorage;
    var UM = { 'fe-tour': 1, 'kirish-ok': 1 };          /* umumiy kalit: dars turi hamma ko'rish sahifasida bir marta chiqadi (15.11.2026); kirish kodi — eski tg.js li tarmoqda ham bir marta */
    var pk = function (k) { return UM[k] ? k : P + k; };
    var gv = function (k) { var v = L.getItem(pk(k)); return v === null && /-qol$/.test(k) ? '1' : v; };   /* yo'riqnoma o'zi ochilmaydi (09.12.2026) */
    var ks = function () { var r = [], i, k; for (i = 0; i < L.length; i++) { k = L.key(i); if (k && k.indexOf(P) === 0) r.push(k.slice(P.length)); } return r; };
    var S = {
      getItem: function (k) { return gv(k); },
      setItem: function (k, v) { L.setItem(pk(k), String(v)); },
      removeItem: function (k) { L.removeItem(pk(k)); },
      clear: function () { ks().forEach(function (k) { L.removeItem(P + k); }); },
      key: function (i) { var a = ks(); return i < a.length ? a[i] : null; }
    };
    Object.defineProperty(S, 'length', { configurable: true, get: function () { return ks().length; } });
    var X = new Proxy(S, {
      get: function (t, k) { if (k in t) return t[k]; if (typeof k !== 'string') return undefined; var v = gv(k); return v === null ? undefined : v; },
      set: function (t, k, v) { if (!(k in t)) t.setItem(k, v); return true; },
      deleteProperty: function (t, k) { t.removeItem(k); return true; },
      has: function (t, k) { return k in t || gv(k) !== null; },
      ownKeys: function () { return ks(); },
      getOwnPropertyDescriptor: function (t, k) { var v = L.getItem(P + k); return v === null ? undefined : { value: v, writable: true, enumerable: true, configurable: true }; }
    });
    Object.defineProperty(window, 'localStorage', { configurable: true, get: function () { return X; } });
  } catch (e) {}
  try {
    if (window.caches) {
      var C = window.caches, co = C.open.bind(C), ch = C.has.bind(C), cd = C['delete'].bind(C), ck = C.keys.bind(C);
      C.open = function (n) { return co(P + n); };
      C.has = function (n) { return ch(P + n); };
      C['delete'] = function (n) { return cd(P + n); };
      C.keys = function () { return ck().then(function (a) { return a.filter(function (n) { return n.indexOf(P) === 0; }).map(function (n) { return n.slice(P.length); }); }); };
    }
  } catch (e) {}
  try { Object.defineProperty(window, 'Baza', { configurable: false, get: function () { return undefined; }, set: function () {} }); } catch (e) {}
  try { if (navigator.serviceWorker) navigator.serviceWorker.register = function () { return Promise.reject(new Error('korish')); }; } catch (e) {}
  try {
    var of = window.fetch;
    window.fetch = function (u) { var s = typeof u === 'string' ? u : (u && u.url) || String(u); return api.test(s) ? Promise.reject(new TypeError('korish: server yopiq')) : of.apply(this, arguments); };
  } catch (e) {}
  try { if (navigator.sendBeacon) { var sb = navigator.sendBeacon.bind(navigator); navigator.sendBeacon = function (u, d) { return api.test(String(u)) ? false : sb(u, d); }; } } catch (e) {}
  try { var xo = XMLHttpRequest.prototype.open; XMLHttpRequest.prototype.open = function (m, u) { if (api.test(String(u))) arguments[1] = 'data:,'; return xo.apply(this, arguments); }; } catch (e) {}
  /* sahifa.html?ball=1 (28.12.2026): ball belgilari ketma-ket ko'rsatiladi (tg.js Ball; natijalarga yozilmaydi) */
  try {
    if (/[?&]ball=1/.test(location.search)) addEventListener('load', function () {
      var B = function () { return window.Ball; }, n = 0, Q = [
        [1500, function () { B().uch(10); }], [1500, function () { B().uch(10); }],
        [3200, function () { B().toast(50, { i: 'soz', t: 'Сўз «Биламан»га чиқди' }); }], [3200, function () { B().toast(100, { i: 'mus', t: 'Сўз «Мустаҳкам» бўлди' }); }],
        [3400, function () { B().katta(100, { i: 'dars', t: 'Дарс ўтилди!', s: '98-дарс' }); }], [3400, function () { B().katta(150, { i: 'olov', t: 'Бугунги олов ёнди!', s: '🔥 3 кун кетма-кет' }); }],
        [3800, function () { B().katta(1000, { i: 'bob', t: '«Боб якуни» қабул қилинди!', s: '92% тўғри' }); }], [6500, function () { B().katta(5000, { i: 'kitob', t: '«Китоб якуни» қабул қилинди!', s: '88% тўғри' }); }]];
      (function yur() { if (B()) Q[n][1](); var k = Q[n][0]; n = (n + 1) % Q.length; setTimeout(yur, B() ? k : 500); })();
    });
  } catch (e) {}
  /* havoladagi joy (09.12.2026): dars sahifasida #t2 — «Луғат» yorlig'i, #g15 — 15-gapga siljitadi (data-i «15-…»; ish.py --ochish «99.html#g15») */
  try {
    var hm = /^#(t[1-3]|g\d+)$/.exec(location.hash);
    if (hm) addEventListener('load', function () {
      var x = hm[1], n = +x.slice(1), i = 0;
      if (x[0] === 't') { if (typeof window.tab === 'function') window.tab(n); return; }
      (function bor() {
        var e = document.querySelector('.ws span[data-i^="' + n + '-"]');
        if (!e && ++i < 40) return setTimeout(bor, 150);
        var r = e && (e.closest('.r1') || e);
        if (r) { r.scrollIntoView({ block: 'center' }); r.style.transition = 'background .6s'; r.style.background = 'rgba(255,200,0,.25)'; setTimeout(function () { r.style.background = ''; }, 2500); }
      })();
    });
  } catch (e) {}
})();
