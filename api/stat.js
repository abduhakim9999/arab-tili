// «Статистика» — ega (admin) uchun ko'rish sahifasi va kirishlarni sanash (08.12.2026; docs/texnik/28-statistika.md).
// Foydalanuvchi: «statistikani qanday takomillashtirish mumkin … Exceldan boshqa yaxshiroq yo'l bormi» → eskiz → «Qil».
// So'rov:  POST /api/stat {"amal": "kir", "kod": "..." | "u": "tg123…" | "web…", "tg": 1|0}   → {"ok": true}
//            sahifa ochilganda, qurilma kuniga bir marta (tg.js). stat:kir:<kun raqami> (HASH): o'quvchi → «t» (Telegram akkaunti) | «w» (brauzer).
//          POST /api/stat {"amal": "admin", "kod": "..."}                → {"ok": true, bugun, u, kir, x, sh, tarix}
//          POST /api/stat {"amal": "tarix", "kod": "...", "cur": "0"}    → {"ok": true, "cur": "<keyingi>" | "0", "n": <sanalgan hujjatlar>}
//            hamma o'quvchi hujjatlarini bo'lak-bo'lak o'qib, stat:u va stat:x2:* ni jurnaldan qayta hisoblaydi (sahifa «cur» 0 bo'lguncha chaqiradi).
//          POST /api/stat {"amal": "xato", "kod": "...", "k": "w362a", "v": [362, 395, …], "s": 395 | -1}   → {"ok": true}
//            «Савол хато?» (09.12.2026, `ish/takror-variant`): o'quvchi so'z kartasida xato ko'rsa bosadi. stat:xato (HASH): karta → {n: necha
//            o'quvchi, u: [sid…] (30 tagacha), t: oxirgi vaqt, v: oxirgi ko'rgan variantlari (lug'at id), s: tanlagani (-1 — «Билмадим»)}.
//            Bitta o'quvchi bitta kartani bir marta sanatadi. Baho o'zgarmaydi (takror.html). Ega «admin» javobida `xt` bilan ko'radi.
//          POST /api/stat {"amal": "xato-ol", "kod": "...", "k": "w362a"}   → {"ok": true}   ega «Ҳал қилинди» bosganda (HDEL)
// Kim admin: «kod»ga ulangan Telegram akkaunti (tg:<xesh>, faqat tekshirilgan initData bilan yoziladi — api/soz.js «tg») raqami = env ADMIN_ID.
// Boshqa hech kimga hech narsa qaytmaydi (403). Hisob — api/_stat.js; ism va kunlar faqat shu javobda, sahifa (statistika.html) o'zi sanaydi.
const crypto = require('crypto');
const Rey = require('./_rey.js');
const Ombor = require('./_ombor.js');
const Stat = require('./_stat.js');

const RUXSAT = ['https://nurut-tolib.vercel.app', 'https://abduhakim9999.github.io'];
const KODRE = /^[a-z0-9]{20,64}$/;
const URE = /^(tg\d{3,15}|web[a-z0-9]{4,12})$/;
const T = process.env.BOT_TOKEN || '', A = String(process.env.ADMIN_ID || '').trim();
// Google Sheets'dagi eski hisob (tg.js har ochilishda yozadi; «Ҳозир» va umumiy son shundan) — manzil va kalit api/tg.js dagi bilan bir xil
const SHEET = 'https://script.google.com/macros/s/AKfycbxksQz-jII6bVIWKgl63gfASBRDr4SGsScYJg0jogaulyzOoVluyGtf6pU1TIZV-ntRcA/exec';
const SKEY = crypto.createHash('sha256').update('stat:' + T).digest('hex').slice(0, 32);
const KIR_KUN = 30, SAVOL_KUN = 60, KIR_SAQLA = 400 * 86400, BOLAK = 25;
const KARTA_RE = /^w\d{1,6}[aous]$/, XATO_MAX = 300;      // «Савол хато?»: karta raqami (takror.js), ro'yxatda ko'pi bilan 300 karta

function juft(a) { const o = {}; for (let i = 0; i + 1 < (a || []).length; i += 2) o[a[i]] = a[i + 1]; return o; }

async function adminmi(kod) {
  if (!A || !kod) return false;
  const t = await Ombor.ol('tg', kod).catch(function () { return null; });
  return !!t && String(t.id) === A;
}

async function sheet() {
  if (!T) return null;
  try {
    const c = new AbortController(), tm = setTimeout(function () { c.abort(); }, 4500);
    const r = await fetch(SHEET + '?k=' + SKEY, { signal: c.signal });
    const d = JSON.parse(await r.text());
    clearTimeout(tm);
    if (!d || !d.ok) return null;
    return { jami: +d.total || 0, bugun: (d.today || []).length, hozir: (d.now || []).slice(0, 40).map(String) };
  } catch (e) { return null; }
}

async function korish(kod) {
  const hozir = Date.now(), bugun = Stat.tkun(hozir), men = Stat.sid(kod);
  const q = [['HGETALL', 'stat:u'], ['GET', 'stat:tarix'], ['HGETALL', 'stat:xato']];
  for (let i = 0; i < KIR_KUN; i++) q.push(['HGETALL', 'stat:kir:' + (bugun - i)]);
  for (let i = 0; i < SAVOL_KUN; i++) q.push(['HGETALL', 'stat:x2:' + Stat.kun(hozir - i * 86400000)]);
  const [r, sh] = await Promise.all([Rey.redis(q), sheet()]);
  const U = juft(r[0]), u = [];
  Object.keys(U).forEach(function (i) {
    let x; try { x = JSON.parse(U[i]); } catch (e) { return; }
    if (!x || typeof x !== 'object') return;
    const e = { n: x.n || '', k: x.k || {}, o: x.o || [] };
    if (i === men) e.m = 1;
    u.push(e);
  });
  const XH = juft(r[2]), xt = {};
  Object.keys(XH).forEach(function (k) {                    // «Савол хато?» — o'quvchilar sid lari qaytmaydi, faqat soni
    let v; try { v = JSON.parse(XH[k]); } catch (e) { return; }
    if (v && typeof v === 'object') xt[k] = { n: v.n || 1, t: v.t || 0, v: v.v || [], s: v.s == null ? null : v.s };
  });
  const kir = {};
  for (let i = 0; i < KIR_KUN; i++) {
    const h = juft(r[3 + i]); let t = 0, w = 0;
    Object.keys(h).forEach(function (id) { if (id === men) return; if (h[id] === 't') t++; else w++; });
    if (t || w) kir[bugun - i] = [t, w];
  }
  const x = {};
  for (let i = 0; i < SAVOL_KUN; i++) {
    const h = juft(r[3 + KIR_KUN + i]);
    Object.keys(h).forEach(function (f) {
      const p = f.lastIndexOf('|'), kl = f.slice(0, p), n = ['j', 't', 'b', 'bt'].indexOf(f.slice(p + 1));
      if (p < 1 || n < 0) return;
      (x[kl] = x[kl] || [0, 0, 0, 0])[n] += +h[f] || 0;
    });
  }
  return { ok: true, bugun: bugun, t: hozir, u: u, kir: kir, x: x, xt: xt, sh: sh, tarix: +r[1] || 0, savolKun: SAVOL_KUN };
}

// «Савол хато?» — o'quvchi xabari (09.12.2026): bitta o'quvchi bitta kartani bir marta sanatadi; oxirgi ko'rgan variantlari saqlanadi
async function xatoYoz(kod, b) {
  const k = typeof b.k === 'string' && KARTA_RE.test(b.k) ? b.k : '';
  if (!k) return { st: 400, j: { ok: false, xato: 'karta' } };
  const son = function (x) { return Number.isInteger(x) && x >= -1 && x < 1e6; };
  const v = Array.isArray(b.v) ? b.v.filter(son).slice(0, 6) : [], s = son(b.s) ? b.s : null, sid = Stat.sid(kod);
  const [eski, soni] = await Rey.redis([['HGET', 'stat:xato', k], ['HLEN', 'stat:xato']]);
  let e = null; try { e = JSON.parse(eski); } catch (er) {}
  if (!e || typeof e !== 'object') { if (+soni >= XATO_MAX) return { st: 200, j: { ok: true } }; e = { n: 0, u: [] }; }
  if (!Array.isArray(e.u)) e.u = [];
  if (e.u.indexOf(sid) < 0) { e.n = (e.n || 0) + 1; if (e.u.length < 30) e.u.push(sid); }
  e.t = Date.now(); e.v = v; e.s = s;
  await Rey.redis([['HSET', 'stat:xato', k, JSON.stringify(e)]]);
  return { st: 200, j: { ok: true } };
}

// tarixni yig'ish: kalitlar bo'lak-bo'lak (SCAN), har o'quvchi hujjati jurnalidan stat:u va savollar qayta hisoblanadi
async function tarix(cur) {
  const [sc] = await Rey.redis([['SCAN', cur, 'COUNT', BOLAK]]);
  const keyingi = String(sc[0]), K = sc[1] || [];
  const bz = K.filter(function (k) { return /^baza:[0-9a-f]{64}$/.test(k); });
  const eski = K.filter(function (k) { return k.indexOf('stat:xd:') === 0 || k === 'stat:oxir'; });   // 08.12.2026 gacha savol hisobi — endi o'qilmaydi
  let n = 0;
  if (bz.length) {
    const ids = bz.map(function (k) { return k.slice(5, 25); }), hozir = Date.now();
    const r = await Rey.redis(bz.map(function (k) { return ['GET', k]; }).concat(ids.map(function (i) { return ['HMGET', 'stat:ox2', i, i + ':ru']; })));
    let q = [];
    ids.forEach(function (i, x) {
      let d = null; try { d = JSON.parse(r[x]); } catch (e) {}
      if (!Stat.hujjatmi(d)) return;
      n++; q = q.concat(Stat.buyruqlar(i, d, r[bz.length + x], hozir));
    });
    for (let i = 0; i < q.length; i += 300) await Rey.redis(q.slice(i, i + 300));
  }
  const oxir = [];
  if (eski.length) oxir.push(['DEL'].concat(eski));
  if (keyingi === '0') oxir.push(['SET', 'stat:tarix', Date.now()]);
  if (oxir.length) await Rey.redis(oxir);
  return { ok: true, cur: keyingi, n: n };
}

module.exports = async (req, res) => {
  const o = req.headers.origin || '';
  if (RUXSAT.indexOf(o) > -1) { res.setHeader('Access-Control-Allow-Origin', o); res.setHeader('Vary', 'Origin'); }
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') { res.setHeader('Access-Control-Allow-Methods', 'POST'); res.setHeader('Access-Control-Allow-Headers', 'content-type'); return res.status(204).end(); }
  if (req.method !== 'POST') return res.status(405).json({ ok: false, xato: 'faqat POST' });
  if (!Rey.bor()) return res.status(200).json({ ok: false, xato: 'ulanmagan' });
  let b = req.body;
  try { if (typeof b === 'string') b = JSON.parse(b); } catch (e) { b = null; }
  if (!b || typeof b !== 'object') return res.status(400).json({ ok: false, xato: 'amal' });
  const kod = typeof b.kod === 'string' && KODRE.test(b.kod) ? b.kod : '';
  try {
    if (b.amal === 'kir') {
      if (!(await Ombor.chegara('kir:' + Ombor.ip(req), 30))) return res.status(429).json({ ok: false, xato: 'kop' });
      const u = typeof b.u === 'string' && URE.test(b.u) ? b.u : '';
      if (!kod && !u) return res.status(400).json({ ok: false, xato: 'kim' });
      const id = kod ? Stat.sid(kod) : crypto.createHash('sha256').update('kir:' + u).digest('hex').slice(0, 20);
      const k = 'stat:kir:' + Stat.tkun(Date.now());
      await Rey.redis([['HSET', k, id, b.tg ? 't' : 'w'], ['EXPIRE', k, KIR_SAQLA]]);
      return res.status(200).json({ ok: true });
    }
    if (b.amal === 'xato') {
      if (!(await Ombor.chegara('xt:' + Ombor.ip(req), 20))) return res.status(429).json({ ok: false, xato: 'kop' });
      if (!kod) return res.status(400).json({ ok: false, xato: 'kim' });
      const x = await xatoYoz(kod, b);
      return res.status(x.st).json(x.j);
    }
    if (b.amal === 'admin' || b.amal === 'tarix' || b.amal === 'xato-ol') {
      if (!(await Ombor.chegara('adm:' + Ombor.ip(req), 90))) return res.status(429).json({ ok: false, xato: 'kop' });
      if (!(await adminmi(kod))) return res.status(403).json({ ok: false, xato: 'admin' });
      if (b.amal === 'admin') return res.status(200).json(await korish(kod));
      if (b.amal === 'xato-ol') {
        if (typeof b.k !== 'string' || !KARTA_RE.test(b.k)) return res.status(400).json({ ok: false, xato: 'karta' });
        await Rey.redis([['HDEL', 'stat:xato', b.k]]);
        return res.status(200).json({ ok: true });
      }
      return res.status(200).json(await tarix(typeof b.cur === 'string' && /^\d{1,24}$/.test(b.cur) ? b.cur : '0'));
    }
    return res.status(400).json({ ok: false, xato: 'amal' });
  } catch (e) {
    return res.status(502).json({ ok: false, xato: 'ombor' });
  }
};
