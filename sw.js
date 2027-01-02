/* YUKLANISH (28.12.2026, docs/texnik/01-sayt-joylash.md «Yuklanish tartibi»): avval telefondagi nusxa.
   Ilova fayllari (FILES: sahifa, skript, shrift, ma'lumot) versiya bilan birga saqlanadi va internet kutilmasdan telefondan ochiladi.
   Yangi versiya (C) orqa fonda jim yuklanadi (faqat o'zgargan fayllar) va keyingi sahifaga o'tganda yoki ilova qayta ochilganda chiqadi —
   ochiq sahifa qayta yuklanmaydi. Audio (mp3) versiyaga kirmaydi: birinchi ochilganda yuklanadi va «arab-tili-audio» keshida doim qoladi. */
var C = 'arab-tili-v437';
/* 24.11.2026: ruscha darslar (ruN.html) oldindan yuklanmaydi — birinchi ochilganda keshga tushadi (o'zbekcha o'quvchi 3,5 MB ortiqcha yuklamasin) */
var FILES = ["./", "index.html", "tinglash.html", "yoriqnoma.html", "nahv.html", "soat.html", "soat-data.js", "takror.html", "takror.js", "baza.js", "yol.html", "sozlamalar.html", "yana.html", "qoidalar.html", "tatbiq.js", "reyting.html", "olov-h-7510007e.webp", "olov-o-26b2df9d.webp", "olov-k-0131b768.webp", "ball-tanga-70322c9d.webp", "ball-soz-562a81a1.webp", "ball-mus-33ede9cf.webp", "ball-dars-c5700c7a.webp", "ball-bob-99faa915.webp", "ball-kitob-6d41ce79.webp", "qobiq.js", "qollanma.js", "qol/mavzu.js", "qol/mavzu-ru.js", "data/lugat.json", "data/mashq.json", "data/darslar.json", "data/ikonka.json", "tg.js", "shell.js", "shell.css", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "1.html", "2.html", "3.html", "4.html", "5.html", "6.html", "7.html", "8.html", "9.html", "10.html", "11.html", "12.html", "13.html", "14.html", "15.html", "16.html", "17.html", "18.html", "70.html", "71.html", "72.html", "73.html", "74.html", "75.html", "76.html", "77.html", "78.html", "79.html", "80.html", "81.html", "82.html", "83.html", "84.html", "85.html", "86.html", "87.html", "88.html", "89.html", "90.html", "91.html", "92.html", "93.html", "94.html", "95.html", "96.html", "97.html", "98.html", "99.html", "100.html", "101.html", "102.html", "103.html", "104.html", "sarf.html", "fiqh.html", "fkitob.html", "f1.html", "data/soz-kitob.json", "sarflink.js", "tarkib.js", "tarkib2.js", "tarkib3.js", "tarjima3.js", "savol.js", "hdr.js", "naskh.woff", "ru.js", "ru-index.js"];
var H = {"./": "37567e63d7", "index.html": "37567e63d7", "tinglash.html": "396b99e991", "yoriqnoma.html": "92a42cb2bd", "nahv.html": "e8d6b717f7", "soat.html": "685c8334bf", "soat-data.js": "64320942f0", "takror.html": "1fc8326653", "takror.js": "3ab27a8195", "baza.js": "000ab73fe5", "yol.html": "22e32a46ae", "sozlamalar.html": "47b33d05f3", "yana.html": "45b64bbd4f", "qoidalar.html": "df86474555", "tatbiq.js": "d6916baaea", "reyting.html": "d0fa457778", "olov-h-7510007e.webp": "218e16eb23", "olov-o-26b2df9d.webp": "3ae5687217", "olov-k-0131b768.webp": "5c056b9f7f", "ball-tanga-70322c9d.webp": "001aaab956", "ball-soz-562a81a1.webp": "26d67e0faa", "ball-mus-33ede9cf.webp": "0fbae98a54", "ball-dars-c5700c7a.webp": "fe20e57822", "ball-bob-99faa915.webp": "41872e797b", "ball-kitob-6d41ce79.webp": "ff52500487", "qobiq.js": "33d5408943", "qollanma.js": "b7c74b9690", "qol/mavzu.js": "d2b2b3e92c", "qol/mavzu-ru.js": "9c37276663", "data/lugat.json": "646fa37916", "data/mashq.json": "90b03a971d", "data/darslar.json": "b41e2136c0", "data/ikonka.json": "01532cbf69", "tg.js": "885eb3788c", "shell.js": "e0dc27f61e", "shell.css": "3dc3459ed7", "manifest.webmanifest": "d3a45d859a", "icon-192.png": "0acd724f54", "icon-512.png": "59c156234d", "icon-maskable-512.png": "42e24558b4", "1.html": "515b38056f", "2.html": "f58f8f4a28", "3.html": "18124e85ec", "4.html": "abbf462d2a", "5.html": "1d26f2978c", "6.html": "b4dae642ff", "7.html": "47f49b1e4b", "8.html": "e0891c37f0", "9.html": "e96de64545", "10.html": "8113d8f793", "11.html": "f4c12fe7ee", "12.html": "172c2fe3de", "13.html": "64014d5b57", "14.html": "1c8f001146", "15.html": "0350bae553", "16.html": "69728041fe", "17.html": "8beb94b8f4", "18.html": "228f419dcb", "70.html": "b31a7a83cd", "71.html": "12d955c33b", "72.html": "8cabbd7f3f", "73.html": "0add6e1816", "74.html": "7275877e80", "75.html": "d592abd4bc", "76.html": "8a9a7b39d9", "77.html": "0dbde7be73", "78.html": "9c45ca6bea", "79.html": "189c8390e0", "80.html": "0018f696a3", "81.html": "000d0b08bf", "82.html": "4b462d3be3", "83.html": "9515dc1fa3", "84.html": "b4e2dd9000", "85.html": "e131296fc5", "86.html": "2366ab5e4e", "87.html": "8618af7efc", "88.html": "ae5874ac44", "89.html": "153a4ad023", "90.html": "6e551f4981", "91.html": "7c58f84c30", "92.html": "3b5f8b479a", "93.html": "27fc19175c", "94.html": "884034ddb0", "95.html": "8a09db9d6a", "96.html": "99a32c4dcc", "97.html": "5d556de303", "98.html": "61e06f47d8", "99.html": "ac5d6bcfb2", "100.html": "13040c43b8", "101.html": "8d03b24aac", "102.html": "f7b1afb21c", "103.html": "5320ae3ee9", "sarf.html": "b0848a3ce3", "fiqh.html": "772ef420fa", "fkitob.html": "0ece018785", "f1.html": "8d2c72aca0", "data/soz-kitob.json": "df18a20cfe", "sarflink.js": "30a03f7266", "tarkib.js": "3c8ae89c50", "tarkib2.js": "00876d71ed", "tarkib3.js": "314a9b9b31", "tarjima3.js": "dffc375b7e", "savol.js": "010286c71b", "hdr.js": "841ad2f877", "naskh.woff": "ba5a1b03b4", "ru.js": "fcf15d28b8", "ru-index.js": "7a3684af4e"};
var TG = 'https://telegram.org/js/telegram-web-app.js';

var AUD = 'arab-tili-audio', LOAD = {}, RASM = /\.(jpe?g|png|webp|svg)$/i;
function isMp3(u) { return /\.mp3$/i.test(new URL(u).pathname); }

/* 08.11.2026: yangilanish bo'lak-bo'lak — har fayl alohida; o'zgarmagani (H dagi xesh bir xil) eski keshdan ko'chiriladi,
   internetdan kelmagani ham eski nusxada qoladi — o'rnatish hech qachon butunlay bekor bo'lmaydi (sekin internetda ham).
   28.12.2026: (1) fayllar 3 tadan, FILES tartibida (avval qobiq, keyin darslar) — 98 tasi birdan so'ralsa ochiq sahifaga internet qolmasdi;
   (2) o'rnatish yarmida uzilsa (ilova yopildi) — keyingi safar davomidan; (3) HK (sw-hash.json) — kesh to'liq degan belgi, eng oxirida yoziladi:
   {fayl: xesh, _yoq: {kelmagan fayllar}, _t: vaqt, _jim: 1, _majbur: 1 — darhol almashgan}. */
var HK = 'sw-hash.json', YQ = 'sw-yoq.json';
var VN = /^arab-tili-v\d+$/;
function json(c, n) { return c.match(n).then(function (r) { return r ? r.json() : null; }).catch(function () { return null; }); }
function yozJ(c, n, o) { return c.put(n, new Response(JSON.stringify(o), { headers: { 'Content-Type': 'application/json' } })); }
function raqam(k) { return +k.split('-v')[1]; }
/* l ni k tadan bajarish */
function navbat(l, k, ish) {
  var i = 0, a = [];
  function bir() { return i < l.length ? ish(l[i++]).then(bir) : null; }
  while (k--) a.push(Promise.resolve().then(bir));
  return Promise.all(a);
}
/* eng yangi TO'LIQ eski kesh (yarim o'rnatilgani emas) */
function eskiKesh() {
  return caches.keys().then(function (ks) {
    var l = ks.filter(function (k) { return k !== C && VN.test(k); }).sort(function (x, y) { return raqam(y) - raqam(x); });
    function bir(i) {
      if (i >= l.length) return null;
      return caches.open(l[i]).then(function (o) { return json(o, HK).then(function (h) { return h ? { o: o, h: h } : bir(i + 1); }); });
    }
    return bir(0);
  });
}
self.addEventListener('install', function (e) {
  e.waitUntil(Promise.all([caches.open(C), eskiKesh()]).then(function (a) {
    var c = a[0], o = a[1] && a[1].o, oh = (a[1] && a[1].h) || {}, jim = !!oh._jim;
    return Promise.all([c.keys(), json(c, YQ)]).then(function (b) {
      var bor = {}, chala = b[1] || {}, got = {}, yoq = {}, jami = 0, bitdi = 0, xAt = 0;
      b[0].forEach(function (q) { var f = nomi(q.url); if (!chala[f]) bor[f] = 1; });   /* shu versiyaning uzilib qolgan o'rnatishidan */
      /* foiz — faqat 28.12.2026 dan oldingi ochiq sahifa uchun (eski tg.js pardasi); jim yangilanishda yuborilmaydi */
      function xabar(oxir) {
        if (jim || (!oxir && Date.now() - xAt < 300)) return; xAt = Date.now();
        self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (cs) {
          cs.forEach(function (cl) { cl.postMessage({ t: 'upd', k: bitdi, n: jami }); });
        }).catch(function () {});
      }
      function fromOld(f) {
        if (!o) return Promise.resolve(false);
        return o.match(f, { ignoreSearch: true }).then(function (r) { if (!r) return false; return c.put(f, r).then(function () { got[f] = oh[f] || ''; return true; }); });
      }
      function fromNet(f) {
        return fetch(new Request(f, { cache: 'no-cache' })).then(function (r) { if (!r.ok) throw new Error(r.status); return c.put(f, r); }).then(function () { got[f] = H[f] || ''; });
      }
      var fl = FILES.filter(function (f) { return !/\.mp3$/i.test(f); });
      function yangimi(f) { return !(H[f] && (oh[f] === H[f] && !(oh._yoq && oh._yoq[f]))); }
      jami = fl.filter(function (f) { return yangimi(f) && !bor[f]; }).length;
      return navbat(fl, 3, function (f) {
        if (bor[f]) { got[f] = H[f] || ''; return Promise.resolve(); }
        if (!yangimi(f)) return fromOld(f).then(function (ok) { if (!ok) return fromNet(f); }).catch(function () {});
        return fromNet(f).catch(function () {}).then(function () { bitdi++; xabar(bitdi === jami); });
      }).then(function () {
        /* internetdan kelmaganlari: ro'yxati avval yoziladi, keyin eski nusxasi qo'yiladi (fetch ularni ochilganda yangilab oladi) */
        fl.forEach(function (f) { if (!H[f] || got[f] !== H[f]) yoq[f] = 1; });
        var qol = Object.keys(yoq).filter(function (f) { return got[f] === undefined; });
        return yozJ(c, YQ, yoq).then(function () { return navbat(qol, 6, function (f) { return fromOld(f).catch(function () {}); }); });
      }).then(function () {
        if (!o) return;
        /* 19.12.2026 (foydalanuvchi: Telegram ichida ham «Telegram орқали киринг» chiqdi): telegram-web-app.js FILES da yo'q (boshqa sayt) —
           yangi versiyada eski keshdan ko'chiriladi, aks holda yangilanishdan keyingi birinchi ochilishda internetdan kech kelardi.
           28.12.2026: ko'rilgan rasmlar (fon/…) ham — har yangi versiyada qayta yuklanmasin (ochilganda orqa fonda yangilanib turadi) */
        return Promise.all([o.match(TG).then(function (r) { if (r) return c.put(TG, r); }).catch(function () {}),
          o.keys().then(function (qs) {
            return navbat(qs.filter(function (q) { return RASM.test(new URL(q.url).pathname) && FILES.indexOf(nomi(q.url)) < 0; }), 6, function (q) {
              return o.match(q).then(function (r) { if (r) return c.put(q, r); }).catch(function () {});
            });
          }).catch(function () {})]);
      }).then(function () {
        got._yoq = yoq; got._t = Date.now(); got._jim = 1; if (!jim) got._majbur = 1;
        return yozJ(c, HK, got);
      }).then(function () {
        /* jim: almashishni sahifa hal qiladi (pastda «ALMASHISH»). Eski (28.12.2026 dan oldingi) versiyadan yoki birinchi kirishda — darhol */
        if (!jim) return self.skipWaiting();
      });
    });
  }));
});

self.addEventListener('activate', function (e) {
  var upd = false;
  e.waitUntil(caches.keys().then(function (ks) {
    /* yana yangisi o'rnatilayotgan yoki kutayotgan bo'lsa — uning keshiga tegilmaydi */
    var kut = self.registration.installing || self.registration.waiting;
    var old = ks.filter(function (k) { return k !== C && k !== AUD && !(kut && VN.test(k) && raqam(k) > raqam(C)); }); upd = old.length > 0;
    /* eski versiyalardagi audioni yangi audio keshiga ko'chirish — qayta yuklanmasin */
    return caches.open(AUD).then(function (a) {
      return Promise.all(old.map(function (k) {
        return caches.open(k).then(function (oc) {
          return oc.keys().then(function (rs) {
            return Promise.all(rs.filter(function (q) { return isMp3(q.url); }).map(function (q) {
              return oc.match(q).then(function (res) { return res ? a.put(q.url.split('#')[0], res) : null; });
            }));
          });
        }).catch(function () {});
      }));
    }).then(function () { return Promise.all(old.map(function (k) { return caches.delete(k); })); });
  }).then(function () { return self.clients.claim(); }).then(function () {
    if (!upd) return;
    /* faqat eski (28.12.2026 dan oldingi) versiyadan o'tishda: tg.js siz fiqh sahifalari qayta ochiladi (tg.js lisini eski tg.js o'zi qiladi).
       Jim almashishda hech bir ochiq sahifa qayta yuklanmaydi */
    return hk(C).then(function (h) {
      if (!h || !h._majbur) return;
      return self.clients.matchAll({ type: 'window' }).then(function (cs) {
        cs.forEach(function (cl) { try { if (/\/(fiqh|fkitob|f\d+)\.html$/.test(new URL(cl.url).pathname)) cl.navigate(cl.url); } catch (x) {} });
      });
    });
  }));
});

/* ALMASHISH (28.12.2026; foydalanuvchi: «kerak bo'lsa qilamiz» → «Qil»). Yangi versiya o'rnatilib «kutadi» (waiting), ochiq sahifa eskisida qoladi.
   Keyingi sahifaga o'tilganda shu (eski) worker sahifani va uning hamma fayllarini YANGI keshdan beradi (JC) — bitta sahifada ikki versiya
   aralashmaydi; sahifa ochilib bo'lgach tg.js «almash» deb so'raydi va yangi worker ishga tushadi. Ilova yopib ochilsa — brauzer o'zi almashtiradi. */
var JC = C, HKT = {};
function hk(n) {
  if (!HKT[n]) HKT[n] = caches.open(n).then(function (c) { return json(c, HK); }).then(function (h) { if (!h) delete HKT[n]; return h; }, function () { delete HKT[n]; return null; });
  return HKT[n];
}
function kesh(r) {
  if (r.mode !== 'navigate' || !self.registration.waiting) return Promise.resolve(JC);
  return Promise.all([caches.keys(), hk(C)]).then(function (a) {
    var t0 = (a[1] && a[1]._t) || 0;
    return Promise.all(a[0].filter(function (k) { return k !== C && VN.test(k); }).map(function (k) {
      return hk(k).then(function (h) { return h && h._t > t0 ? { k: k, t: h._t } : null; });
    }));
  }).then(function (l) {
    l = l.filter(Boolean).sort(function (x, y) { return y.t - x.t; });
    if (l.length) JC = l[0].k;
    return JC;
  }).catch(function () { return JC; });
}
/* o'rnatishda internet uzilib kelmay qolgan fayllar (_yoq) — keyingi sahifa ochilishida orqa fonda to'ldiriladi (3 tadan, ko'pi bilan daqiqada bir) */
var toldi = 0;
function toldir() {
  if (JC !== C || Date.now() - toldi < 60000) return Promise.resolve();
  return Promise.all([caches.open(C), hk(C)]).then(function (a) {
    var c = a[0], h = a[1], l = h && h._yoq ? Object.keys(h._yoq).filter(function (f) { return H[f]; }) : [], n = 0;
    if (!l.length) return;
    toldi = Date.now();
    return navbat(l, 3, function (f) {
      return fetch(new Request(f, { cache: 'no-cache' })).then(function (r) { if (!r.ok) throw 0; return c.put(f, r); })
        .then(function () { h[f] = H[f]; delete h._yoq[f]; n++; }).catch(function () {});
    }).then(function () { if (n) return yozJ(c, HK, h); });
  }).catch(function () {});
}
/* fayl nomi FILES dagidek («./», «100.html», «data/lugat.json»); boshqa sayt — bo'sh */
function nomi(u) { var s = self.registration.scope; u = u.split('#')[0].split('?')[0]; return u.indexOf(s) ? '' : u.slice(s.length) || './'; }

/* audio: so'ralgan bo'lakni saqlangan fayldan kesib berish (orqaga-oldinga surish uchun) */
function ranged(req, res) {
  var m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
  if (!m) return synth(res);
  return res.arrayBuffer().then(function (buf) {
    var size = buf.byteLength, a = m[1] ? +m[1] : 0, b = m[2] ? Math.min(+m[2], size - 1) : size - 1;
    if (!m[1] && m[2]) { a = Math.max(0, size - +m[2]); b = size - 1; }
    if (a >= size) return new Response('', { status: 416, headers: { 'Content-Range': 'bytes */' + size } });
    return new Response(buf.slice(a, b + 1), {
      status: 206,
      headers: { 'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': 'bytes ' + a + '-' + b + '/' + size,
                 'Content-Length': String(b - a + 1), 'Accept-Ranges': 'bytes' }
    });
  });
}
/* AUDIO (12.11.2026). Uch qoida:
   1) Pleyerga beriladigan har javob — SW o'zi yasagan javob (synth). Sabab: Chrome bitta audio uchun javoblar manbasini
      solishtiradi; avval tarmoq javobi (URL bor), keyin keshdan yasalgan javob (URL yo'q) kelsa — media «seeking» da abadiy
      qotadi («Аудио юкланяпти… 35%» qotib turishi shundan edi: fayl orqa fonda keshga tushgach gap bosilsa).
   2) Fayl BIR marta yuklanadi (keep): o'sha yuklanishdan ham pleyer oqim oladi (feed), ham kesh yoziladi.
   3) Yuklanish holati haqqoniy: LOAD[url] = {got, total} — sahifa so'raydi (message 'aud'), foizni shundan ko'rsatadi. */
function synth(res) { return new Response(res.body, { status: res.status, statusText: res.statusText, headers: res.headers }); }
function net(r) { return fetch(r).then(synth); }
function wake(st) { var w = st.wait; st.wait = []; w.forEach(function (f) { f(); }); }
function keep(url) {
  if (LOAD[url]) return LOAD[url];
  var st = LOAD[url] = { chunks: [], got: 0, total: 0, done: false, fail: false, wait: [], type: 'audio/mpeg' };
  st.head = fetch(url).then(function (res) {
    if (!res || res.status !== 200 || !res.body) throw new Error('status');
    st.total = +res.headers.get('Content-Length') || 0; st.type = res.headers.get('Content-Type') || st.type;
    st.body = res.body.getReader();
  });
  st.all = st.head.then(function () {
    function rd() {
      return st.body.read().then(function (x) {
        if (x.done) return;
        st.chunks.push(x.value); st.got += x.value.byteLength; wake(st);
        return rd();
      });
    }
    return rd();
  }).then(function () {
    if (st.total && st.got !== st.total) throw new Error('short');
    var h = { 'Content-Type': st.type, 'Content-Length': String(st.got) };
    return caches.open(AUD).then(function (a) { return a.put(url, new Response(new Blob(st.chunks, { type: st.type }), { status: 200, headers: h })); });
  }).then(function () { st.done = true; }, function () { st.fail = true; }).then(function () { delete LOAD[url]; wake(st); });
  st.head.catch(function () {});
  return st;
}
/* davom etayotgan yuklanishdan a..b baytlarni oqim qilib berish (kelmagan qismini kutadi) */
function feed(st, a, b) {
  var pos = a, ci = 0, cs = 0; /* ci — bo'lak raqami, cs — shu bo'lak boshi (bayt) */
  var body = new ReadableStream({
    pull: function (c) {
      function next() {
        if (pos > b) { c.close(); return; }
        while (ci < st.chunks.length && cs + st.chunks[ci].byteLength <= pos) { cs += st.chunks[ci].byteLength; ci++; }
        if (ci < st.chunks.length) {
          var ch = st.chunks[ci], from = pos - cs, to = Math.min(ch.byteLength, b + 1 - cs);
          c.enqueue(ch.subarray(from, to).slice()); pos = cs + to; return;
        }
        if (st.fail) { c.error(new Error('net')); return; }
        if (st.done) { c.close(); return; }
        return new Promise(function (ok) { st.wait.push(ok); }).then(next);
      }
      return next();
    }
  });
  return new Response(body, { status: 206, headers: { 'Content-Type': st.type, 'Content-Range': 'bytes ' + a + '-' + b + '/' + st.total,
                                                       'Content-Length': String(b - a + 1), 'Accept-Ranges': 'bytes' } });
}
/* keshda yo'q audio so'rovi: yuklanish boshlangan/boshlanadi; so'ralgan joy yuklangan qismga yaqin bo'lsa — o'sha yuklanishdan,
   uzoq bo'lsa (oldinga surilgan) — tarmoqdan shu bo'lak (yuklanish orqa fonda davom etadi) */
var NEAR = 96 * 1024;
function audio(e, r, url) {
  var st = keep(url);
  e.waitUntil(st.all);
  var m = /bytes=(\d+)-(\d*)/.exec(r.headers.get('range') || '');
  if (r.headers.has('range') && !m) return net(r);
  var a = m ? +m[1] : 0;
  return st.head.then(function () {
    if (!st.total || st.fail || a > st.got + NEAR || a >= st.total) return net(r);
    var b = m && m[2] ? Math.min(+m[2], st.total - 1) : st.total - 1;
    if (!m) { /* Range'siz so'rov — to'liq javob (200) */
      var full = feed(st, 0, st.total - 1);
      return new Response(full.body, { status: 200, headers: { 'Content-Type': st.type, 'Content-Length': String(st.total), 'Accept-Ranges': 'bytes' } });
    }
    return feed(st, a, b);
  }, function () { return net(r); });
}
/* sahifa so'raydi: audio telefondami, yuklanyaptimi, necha foiz ({t:'aud', url, start}) */
self.addEventListener('message', function (e) {
  var d = e.data || {}, port = e.ports && e.ports[0];
  if (d.t === 'yangi') { self.skipWaiting(); return; }                              /* yangi (kutayotgan) workerga */
  if (d.t === 'almash') { if (port) port.postMessage({ ok: JC !== C }); return; }   /* eskisiga: sahifa yangi keshdan ochildimi */
  if (d.t !== 'aud' || !d.url || !port) return;
  var url = String(d.url).split('#')[0].split('?')[0];
  e.waitUntil(caches.match(url, { ignoreSearch: true }).then(function (hit) {
    var st = LOAD[url];
    if (!hit && !st && d.start) { st = keep(url); st.all.then(function () {}); }
    port.postMessage({ cached: !!hit, loading: !!st, got: st ? st.got : 0, total: st ? st.total : 0 });
    if (st && d.start) return st.all;
  }));
});

/* 25.11.2026: ilova ochilganda yangi versiyani darhol so'rash — brauzer o'zi sahifa fayllari yuklanib bo'lgach (bir necha soniya kechikib)
   so'raydi; shu kechikishda eski versiya ko'rinib turardi. Ko'pi bilan 30 s da bir (sw.js ≈15 KB) */
var soradi = 0;
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET') return;
  if (r.mode === 'navigate') e.waitUntil(new Promise(function (k) { setTimeout(k, 3000); }).then(toldir));   /* avval sahifaning o'zi ochilsin */
  if (r.mode === 'navigate' && Date.now() - soradi > 30000) { soradi = Date.now(); try { self.registration.update().catch(function () {}); } catch (x) {} }
  var same = new URL(r.url).origin === location.origin;
  if (!same && r.url !== TG) return;
  /* 21.11.2026: video (mp4) — keshlanmaydi, brauzer o'zi bo'laklab oladi (katta fayl) */
  if (same && /\.mp4$/i.test(new URL(r.url).pathname)) return;
  /* 06.11.2026: sinov sahifalari va ularning fayllari telefonda saqlanmaydi — doim internetdan (eski nusxa chiqmasin); 14.11: github.io /tayyor/ ham */
  if (same && /\/(sinov-[^/]*|shell-s\.(js|css))$|\/tayyor\//.test(new URL(r.url).pathname)) { e.respondWith(fetch(r, { cache: 'no-store' })); return; }
  var isRange = r.headers.has('range');
  if (same && isMp3(r.url)) {
    var url = r.url.split('#')[0].split('?')[0];
    e.respondWith(caches.match(url, { ignoreSearch: true }).then(function (hit) {
      if (hit) return isRange ? ranged(r, hit) : synth(hit);
      return audio(e, r, url);
    }));
    return;
  }
  e.respondWith(kesh(r).then(function (n) { return Promise.all([caches.open(n), hk(n), n]); }).then(function (a) {
    var c = a[0], h = a[1], n0 = a[2], f = same ? nomi(r.url) : '';
    var key = isRange ? r.url.split('#')[0] : r;
    return c.match(key, { ignoreSearch: same }).then(function (hit) {
      if (isRange) {
        if (hit) return ranged(r, hit);
        return fetch(r);
      }
      /* ilova fayli shu versiyaniki — internetga so'rov ham ketmaydi (yangisi versiya bilan keladi) */
      if (hit && h && h[f] && !(h._yoq && h._yoq[f])) return hit;
      /* qolgani (ruscha darslar, rasmlar, telegram-web-app.js, o'rnatishda kelmagan fayl): nusxa darhol, orqa fonda yangilanadi */
      var ilova = !!(h && (h[f] !== undefined || (h._yoq && h._yoq[f])));
      var net = fetch(r, { cache: 'no-cache' }).then(function (res) {
        if (res && (res.ok || res.type === 'opaque')) {
          var p = c.put(ilova ? f : r, res.clone());
          if (ilova && res.ok) p = p.then(function () { h[f] = (n0 === C && H[f]) || '?'; if (h._yoq) delete h._yoq[f]; return yozJ(c, HK, h); });
          p.catch(function () {});
        }
        return res;
      });
      if (hit) { e.waitUntil(net.catch(function () {})); return hit; }
      return net;
    });
  }));
});
