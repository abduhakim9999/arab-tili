// «Рейтинг» ro'yxati (15.11.2026; docs/texnik.md 19). Hisob — api/_rey.js (har saqlashda api/soz.js yangilaydi).
// So'rov:  POST /api/reyting  {"kod": "...", "til": "ru"}  (kod — ixtiyoriy; bo'lsa o'quvchining o'z o'rni ham beriladi;
//          til: "ru" — ruscha profil ro'yxati, 21.11.2026; bo'lmasa — o'zbekcha)
// Javob:   {"ok": true, "hb": <hafta boshi ms>, "h": {"top": [{"n", "b", "men"?}], "o", "b", "ol"}, "s": {...}, "b": {...}}
//          h — «Ҳафта», s — «Сўзлар · Мустаҳкам», b — «Сўзлар · Билган» (26.11.2026); top — 50 tagacha; o — o'quvchi o'rni (1 dan; 0 — ro'yxatda yo'q), b — bali, ol — bitta yuqoridagi kishining bali.
//          at — o'quvchi 50 dan pastda bo'lsa: uning atrofi — 2 ta yuqoridagi, o'zi, 2 ta pastdagi [{n, b, o, men?}] (06.12.2026, foydalanuvchi:
//          «reytingda ham o'zini turgan pozitsiyasini ko'rsatsin, tepadagilarni o'zi xohlasa ko'radi» → «Qil»; reyting.html kirganda shu bo'lakni ko'rsatadi).
//          «b» qatorlarida k — o'quvchining kutayotgan so'zlari (o'zi belgilagan, hali tekshirilmagan; 0 bo'lsa — yo'q; 08.12.2026 kech).
//          Ombor ulanmagan bo'lsa: {"ok": false, "xato": "ulanmagan"} — sahifa faqat o'quvchining o'zini ko'rsatadi.
// Kod hech qachon javobda qaytmaydi; boshqa o'quvchilardan faqat ism, ball va (28.12.2026 dan) haftalik ball tarkibi — t — ko'rinadi.
const crypto = require('crypto');
const Rey = require('./_rey.js');
const Ombor = require('./_ombor.js');                   // 24.11.2026: hujjat Redis'da (eski Blob — zaxira)
const RUXSAT = ['https://nurut-tolib.vercel.app', 'https://abduhakim9999.github.io'];
const KODRE = /^[a-z0-9]{20,64}$/;
const TOP = 50;

// hali hisoblanmagan o'quvchi (reyting ulanishidan oldin saqlagan) — hujjatini bir marta o'qib, ro'yxatga qo'shamiz
async function hujjat(kod) { return Ombor.ol('baza', kod); }

function juft(a) { const o = []; for (let i = 0; i + 1 < (a || []).length; i += 2) o.push([a[i], +a[i + 1]]); return o; }

module.exports = async (req, res) => {
  const o = req.headers.origin || '';
  if (RUXSAT.indexOf(o) > -1) { res.setHeader('Access-Control-Allow-Origin', o); res.setHeader('Vary', 'Origin'); }
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') { res.setHeader('Access-Control-Allow-Methods', 'POST'); res.setHeader('Access-Control-Allow-Headers', 'content-type'); return res.status(204).end(); }
  if (req.method !== 'POST') return res.status(405).json({ ok: false, xato: 'faqat POST' });
  if (!Rey.bor()) return res.status(200).json({ ok: false, xato: 'ulanmagan' });
  try { if (!(await Ombor.chegara('rey:' + Ombor.ip(req), 60))) return res.status(429).json({ ok: false, xato: 'kop' }); } catch (e) {}
  let b = req.body;
  try { if (typeof b === 'string') b = JSON.parse(b); } catch (e) { b = null; }
  const kod = b && typeof b.kod === 'string' && KODRE.test(b.kod) ? b.kod : '';
  const til = b && b.til === 'ru' ? 'ru' : '';
  try {
    const hb = Rey.hisob(null).hb, i = kod ? Rey.id(kod) : '';
    const K = { h: Rey.hk(hb, til), s: Rey.sk(til), b: Rey.bk(til) }, T = ['h', 's', 'b'];
    if (kod) {
      // Rey.VX (rey:vz; 28.12.2026 gacha rey:vy) — «Билган» ro'yxati yangi qoidaga o'tgandan beri (08.12.2026, rey:v + kutayotganlar rey:vk; avval rey:vx, rey:bx) bu o'quvchi
      // hisoblanganmi: yo'q bo'lsa, saqlashni kutmay bir marta hisoblaymiz (api/soz.js «ol» ham — ilova ochilganda)
      const [bor, bx] = await Rey.redis([['HEXISTS', 'rey:ism', i], ['HEXISTS', Rey.VX, i]]);
      if (!bor || !bx) {
        const d = await hujjat(kod).catch(function () { return null; });
        if (d && d.v === 1) await Rey.yangila(kod, d);
      }
    }
    const q = T.map(function (t) { return ['ZREVRANGE', K[t], 0, TOP - 1, 'WITHSCORES']; });
    if (kod) T.forEach(function (t) { q.push(['ZREVRANK', K[t], i], ['ZSCORE', K[t], i]); });
    const r = await Rey.redis(q);
    const L = {}, M = {};
    T.forEach(function (t, k) { L[t] = juft(r[k]); M[t] = { o: r[3 + 2 * k] == null ? 0 : +r[3 + 2 * k] + 1, b: +(r[4 + 2 * k] || 0) }; });
    // ro'yxatdan tashqaridagi o'quvchi: atrofi (2 yuqori + o'zi + 2 past) va bitta yuqoridagining bali
    const tash = [], A = {};
    if (kod) T.forEach(function (t) { if (M[t].o > TOP) tash.push(t); });
    const ra = tash.length ? await Rey.redis(tash.map(function (t) { return ['ZREVRANGE', K[t], Math.max(0, M[t].o - 3), M[t].o + 1, 'WITHSCORES']; })) : [];
    tash.forEach(function (t, k) {
      const s0 = Math.max(0, M[t].o - 3); A[t] = juft(ra[k]).map(function (x, j) { return [x[0], x[1], s0 + j + 1]; });
      const yu = A[t].filter(function (x) { return x[2] === M[t].o - 1; })[0]; M[t].ol = yu ? yu[1] : 0;
    });
    // ismlar
    const ids = {}; T.forEach(function (t) { L[t].forEach(function (x) { ids[x[0]] = 1; }); (A[t] || []).forEach(function (x) { ids[x[0]] = 1; }); });
    const ro = Object.keys(ids);
    const r2 = ro.length ? await Rey.redis([['HMGET', 'rey:ism'].concat(ro)]) : [];
    const ism = {}; if (ro.length) ro.forEach(function (x, k) { ism[x] = r2[0][k] || ''; });
    // «Билган»: kutayotgan so'zlar (o'zi belgilagan, hali tekshirilmagan; 08.12.2026 kech — reyting.html «+N кутяпти»)
    const bi = L.b.map(function (x) { return x[0]; }).concat((A.b || []).map(function (x) { return x[0]; }));
    const r3 = bi.length ? await Rey.redis([['HMGET', Rey.kk(til)].concat(bi)]) : [];
    const kut = {}; if (bi.length) bi.forEach(function (x, k) { const v = +(r3[0][k] || 0); if (v > 0) kut[x] = v; });
    // «Ҳафта»: har kimning ball tarkibi (28.12.2026; reyting.html — qator bosilganda) — e.t = [savol, lug'at, eshitish, bonus, olov, daqiqa]
    const hi = L.h.map(function (x) { return x[0]; }).concat((A.h || []).map(function (x) { return x[0]; }));
    const r4 = hi.length ? await Rey.redis([['HMGET', Rey.tk(hb, til)].concat(hi)]) : [];
    const tar = {}; if (hi.length) hi.forEach(function (x, k) { const v = String(r4[0][k] || '').split(',').map(Number); if (v.length === 6 && v.every(isFinite)) tar[x] = v; });
    tash.forEach(function (t) {
      M[t].at = A[t].map(function (x) { const e = { n: ism[x[0]] || '', b: x[1], o: x[2] }; if (x[0] === i) e.men = true; if (t === 'b' && kut[x[0]]) e.k = kut[x[0]]; if (t === 'h' && tar[x[0]]) e.t = tar[x[0]]; return e; });
    });
    const top = function (t) {
      return L[t].map(function (x, k) {
        const e = { n: ism[x[0]] || '', b: x[1] }; if (kod && x[0] === i) e.men = true; if (t === 'b' && kut[x[0]]) e.k = kut[x[0]]; if (t === 'h' && tar[x[0]]) e.t = tar[x[0]];
        if (kod && x[0] === i) M[t].o = k + 1;
        return e;
      });
    };
    return res.status(200).json({ ok: true, hb: hb, h: Object.assign({ top: top('h') }, M.h), s: Object.assign({ top: top('s') }, M.s), b: Object.assign({ top: top('b') }, M.b) });
  } catch (e) {
    return res.status(502).json({ ok: false, xato: 'ombor' });
  }
};
