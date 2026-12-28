/* YUKLANISH (28.12.2026, docs/texnik/01-sayt-joylash.md «Yuklanish tartibi»): avval telefondagi nusxa.
   Ilova fayllari (FILES: sahifa, skript, shrift, ma'lumot) versiya bilan birga saqlanadi va internet kutilmasdan telefondan ochiladi.
   Yangi versiya (C) orqa fonda jim yuklanadi (faqat o'zgargan fayllar) va keyingi sahifaga o'tganda yoki ilova qayta ochilganda chiqadi —
   ochiq sahifa qayta yuklanmaydi. Audio (mp3) versiyaga kirmaydi: birinchi ochilganda yuklanadi va «arab-tili-audio» keshida doim qoladi. */
var C = 'arab-tili-v__VER__';
/* 24.11.2026: ruscha darslar (ruN.html) oldindan yuklanmaydi — birinchi ochilganda keshga tushadi (o'zbekcha o'quvchi 3,5 MB ortiqcha yuklamasin) */
var FILES = __FILES__;
var H = {};
var TG = 'https://telegram.org/js/telegram-web-app.js';

var AUD = 'arab-tili-audio', LOAD = {}, RASM = /\.(jpe?g|png|webp|svg)$/i;
function isMp3(u) { return /\.mp3$/i.test(new URL(u).pathname); }

/* 08.11.2026: yangilanish bo'lak-bo'lak — har fayl alohida; o'zgarmagani (H dagi xesh bir xil) eski keshdan ko'chiriladi,
   internetdan kelmagani ham eski nusxada qoladi — o'rnatish hech qachon butunlay bekor bo'lmaydi (sekin internetda ham).
   28.12.2026: (1) fayllar 6 tadan, FILES tartibida (avval qobiq, keyin darslar) — 98 tasi birdan so'ralsa ochiq sahifaga internet qolmasdi;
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
      return navbat(fl, 6, function (f) {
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
