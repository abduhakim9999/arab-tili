#!/usr/bin/env node
/* Ball qoidasi tekshiruvi (28.12.2026, `ish/soz-ball`): node src/build/ball_tekshir.js — takror.js REY / kunHisob, tg.js doimiylari, server api/_rey.js hisob().
   Qoida — docs/texnik/19-mashq-reyting.md «Teng ball». Qoida o'zgarsa — shu yerda ham. */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '../..');
process.env.KV_REST_API_URL = 'http://soxta'; process.env.KV_REST_API_TOKEN = 'x';   // soxta Redis (pastda) — tarmoqqa chiqmaydi
const T = require(path.join(R, 'takror.js')), Rey = require(path.join(R, 'api/_rey.js')), REY = T.REY, J4 = REY.TENG;
const D = (y, m, d, h, mi) => Date.UTC(y, m - 1, d, h - 5, mi || 0);          // Toshkent vaqti
let xato = 0;
function teng(nom, a, b) { const ok = JSON.stringify(a) === JSON.stringify(b); if (!ok) xato++; console.log((ok ? 'OK   ' : 'XATO ') + nom + (ok ? '' : ' — chiqdi ' + JSON.stringify(a) + ', kerak ' + JSON.stringify(b))); }
const J = q => q.map(e => [e[0], e[1], e[2] == null ? 3 : e[2], e[3] == null ? 2000 : e[3]]);
const P = (q, o, dan, gacha) => T.ball(J(q), dan || 0, gacha || Infinity, o || {});
teng('TENG — dushanba 28.12.2026 00:00', [T.haftaBoshi(J4), J4], [J4, D(2026, 12, 28, 0)]);
// savol
teng('savol: yangi 10 + ertasiga 10', P([['xd1:s1', J4 + 1e6], ['xd1:s1', J4 + 9e7]]), 20);
teng('savol: bir kunda bir marta', P([['xd1:s1', J4 + 1e6], ['xd1:s1', J4 + 2e6]]), 10);
teng('savol: xato qilingan kuni qayta — 0', P([['xd1:s1', J4 + 1e6, 1], ['xd1:s1', J4 + 2e6]]), 0);
teng('savol: TENG gacha 10 + 3, keyin 10', P([['xd1:s1', D(2026, 12, 15, 9)], ['xd1:s1', D(2026, 12, 16, 9)], ['xd1:s1', D(2027, 1, 2, 9)]]), 23);
// HAFTALIK BALL (04.01.2027 dan; 02.01.2027, `ish/ball-hafta`): dars to'liq — 500, yakunlar 2000 / 10 000 / 20 000, haftasiga bir marta; javobning o'zi — 0 (Сарф — 10)
const HF = REY.HFT, H7 = 7 * 864e5, hp = (q, o) => T.tafsil(J(q), HF, 0, o || {}), sof = x => x.jami - x.o;
teng('haftalik: HFT — dushanba 04.01.2027 00:00', [HF, T.haftaBoshi(HF)], [D(2027, 1, 4, 0), HF]);
teng("haftalik: «Эъроб» va yakun javobi — 0, Сарф — 10", sof(hp([['xd1:3-1', HF + 1e6], ['xi1:3-1', HF + 2e6], ['xs1', HF + 3e6]])), 10);
teng('haftalik: dars 500, shu hafta ikkinchisi — yo‘q, keyingi hafta — yana', [sof(hp([['xh7', HF + 1e6], ['xh7', HF + 2e8]])), sof(hp([['xh7', HF + 1e6], ['xh7', HF + H7 + 1e6]])), sof(hp([['xh7', HF + 1e6], ['xh8', HF + 2e6]]))], [500, 1000, 1000]);
teng("haftalik: 04.01 dan oldin xh — 0, «дарс ўтилди» +100 — keyin yo'q", [P([['xh7', HF - 1e6]]), P([['xo7', HF - 1e6]]), sof(hp([['xo7', HF + 1e6]]))], [0, 100, 0]);
teng("haftalik: dars o'tilmagan (serverda) — 0", sof(hp([['xh7', HF + 1e6]], { otgan: () => false })), 0);
teng('haftalik: bob 2000, 1-kitob 10 000, 2-kitob 20 000, 3-kitob 20 000', ['xyk1b1', 'xyK1', 'xyK2', 'xyK3'].map(k => hp([[k, HF + 1e6]]).b), [2000, 10000, 20000, 20000]);
teng('haftalik: yakun ham haftasiga bir marta', [hp([['xyK1', HF + 1e6], ['xyK1', HF + 3e8]]).b, hp([['xyK1', HF + 1e6], ['xyK1', HF + H7 + 1e6]]).b], [10000, 20000]);
teng('haftalik: turlar — dars «Эъроб»da, yakun «Якунлар»da', (x => [x.s, x.f, x.b])(hp([['xh7', HF + 1e6], ['xyk1b2', HF + 2e6], ['xs1', HF + 3e6]])), [500, 10, 2000]);
teng("haftalik: dars bali olov o'rtachasiga kiradi, yakunniki — yo'q", T.kunlik(J([['xh1', D(2027, 1, 5, 9)], ['xh2', D(2027, 1, 5, 10)], ['xyK1', D(2027, 1, 5, 11)]]), D(2027, 1, 12, 9)).orta, 1000);
// so'z
const uch = [['w1o', D(2026, 12, 15, 9)], ['w1o', D(2026, 12, 16, 9)], ['w1o', D(2026, 12, 17, 9)], ['w1u', D(2026, 12, 24, 9)]];
// DAR (04.01.2027) gacha: «Мустаҳкам» 100, o'z belgisi tekshiruvdan o'tsa +50; DAR dan — daraja oshsa bir xil 50 (29.12.2026, `ish/mustahkam-takror`)
const eski = [['w2o', D(2026, 12, 1, 9)], ['w2o', D(2026, 12, 2, 9)], ['w2o', D(2026, 12, 3, 9)], ['w2u', D(2026, 12, 10, 9)], ['w2u', D(2027, 1, 3, 9)]];
teng("so'z: DAR gacha «Мустаҳкам» +100", P(eski), 200);
teng("so'z: DAR dan 5 javob 50 + «Биламан» 50 + «Мустаҳкам» 50", P(uch.concat([['w1u', D(2027, 1, 14, 9)]])), 150);
teng("so'z: keyin xato qilsa ham +50 joyida", P(uch.concat([['w1u', D(2027, 1, 14, 9)], ['w1u', D(2027, 1, 20, 9), 1]])), 150);
const must = uch.concat([['w1u', D(2027, 1, 14, 9)]]);
teng("so'z: mustahkam takrori — faqat +10", P(must.concat([['w1a', D(2027, 2, 14, 9)]])), 160);
teng("so'z: unutib (2/3) ertasiga «Биламан» — +50 yo'q, qayta «Мустаҳкам» — +50", P(must.concat([['w1a', D(2027, 2, 14, 9), 1], ['w1u', D(2027, 2, 15, 9)], ['w1a', D(2027, 2, 22, 9)], ['w1u', D(2027, 3, 15, 9)]])), 230);
teng("so'z: DAR dan yangi so'z «Биламан»ga chiqsa — +50", P([['w3o', D(2027, 1, 5, 9)], ['w3o', D(2027, 1, 6, 9)], ['w3o', D(2027, 1, 7, 9)]]), 80);
teng("so'z: 28 dekabrgacha «Мустаҳкам» — +100 yo'q", P([['w1o', D(2026, 11, 26, 9)], ['w1o', D(2026, 11, 27, 9)], ['w1o', D(2026, 11, 28, 9)], ['w1u', D(2026, 12, 5, 9)], ['w1u', D(2026, 12, 27, 9)], ['w1u', D(2027, 1, 30, 9)]], {}, REY.DAN), 30);
const oz = { soz: { a: { 1: D(2027, 1, 5, 9) } } };
teng("o'zi belgilagan: belgining o'zi — 0", P([['w1b', D(2027, 1, 5, 9)]], oz), 0);
teng("o'zi belgilagan: DAR dan 7 kunlik faqat +10, 21 kunlik «Мустаҳкам» +50", P([['w1u', D(2027, 1, 12, 9)], ['w1u', D(2027, 2, 2, 9)]], oz), 70);
teng("o'zi belgilagan: tekshiruvda yiqilib qaytsa — «Биламан» +50 yo'q", P([['w1u', D(2027, 1, 12, 9), 1], ['w1o', D(2027, 1, 13, 9)]], oz), 10);
teng("o'zi belgilagan: yiqilib qaytgach takror — har javob +10", P([['w1u', D(2027, 1, 12, 9)], ['w1u', D(2027, 1, 13, 9), 1], ['w1o', D(2027, 1, 14, 9)], ['w1o', D(2027, 1, 15, 9)], ['w1o', D(2027, 1, 16, 9)]], oz), 40);
// imtihon (olov ham: 28.12 — eski +50, OLV dan — eng kam maqsadning yarmi)
const S = REY.SER_B, S2 = REY.OLV_MIN / 2;
teng('bob: haftada bir marta, keyingi hafta yana', P([['xyk1b1', J4 + 1e6], ['xyk1b1', J4 + 2e6], ['xyk1b1', J4 + 8 * 864e5]]), REY.BOB2 + REY.BOB3 + S + S2);
teng('bob: 28 dekabrgacha olgan — keyin ham oladi', P([['xyk1b1', D(2026, 12, 20, 9)], ['xyk1b1', J4 + 1e6]]), REY.BOB + S + REY.BOB2 + S);
teng('kitob: 5000', P([['xyK1', J4 + 1e6]]), REY.KITOB2 + S);
teng("bob: natija 80% dan past — yo'q", P([['xyk1b1', J4 + 1e6]], { yak: () => false }), 0);
// kunlik olov — shaxsiy maqsad (28.12.2026; takror.js olovM): n(kun, savol soni, tinglash daqiqasi)
const n = (y, m, k, s, e) => Array.from({ length: s }, (_, i) => ['xs9:' + y + m + k + '-' + i,   /* Сарф savoli — 04.01.2027 dan keyin ham har javobi 10 */ D(y, m, k, 9) + i * 4000]).concat(e ? [['xm', D(y, m, k, 12), 0, e]] : []);
const kl = (q, y, m, k) => { const x = T.kunlik(J(q), D(y, m, k, 22)); return [x.chegara, x.mukofot, x.orta, x.ok]; };
const birinchi = REY.OLV < REY.OLV_H;                                          // birinchi hafta 04.01.2027 gacha boshlansa
teng('olov: OLV va OLV_H — kun boshi, OLV_H — dushanba', [(REY.OLV + REY.TZ) % 864e5, T.haftaBoshi(REY.OLV_H)], [0, REY.OLV_H]);
teng('olov: OLV dan oldin 200 / +50', kl(n(2026, 12, 20, 25), 2026, 12, 20), [200, 50, 0, true]);
if (birinchi) teng('olov: birinchi hafta 300 / +150', [kl(n(2027, 1, 3, 29), 2027, 1, 3), kl(n(2027, 1, 3, 30), 2027, 1, 3)], [[300, 150, 0, false], [300, 150, 0, true]]);
teng("olov: o'rtacha 800 — 550 / +275", kl(n(2027, 1, 4, 90).concat(n(2027, 1, 6, 70), n(2027, 1, 11, 54)), 2027, 1, 11), [550, 275, 800, false]);
teng("olov: o'rtacha 350 — eng kami 300", kl(n(2027, 1, 5, 35), 2027, 1, 12), [300, 150, 350, false]);
teng("olov: o'rtacha 2200 — eng ko'pi 1000", kl(n(2027, 1, 5, 100, 12), 2027, 1, 12), [1000, 500, 2200, false]);
teng("olov: bonuslar o'rtachaga kirmaydi", kl(n(2027, 1, 5, 80).concat([['xyK1', D(2027, 1, 5, 20)], ['xyk1b1', D(2027, 1, 7, 9)], ['xo5', D(2027, 1, 8, 9)]]), 2027, 1, 12)[2], 800);
teng("olov: o'tgan hafta kirmagan — 300", kl(n(2027, 1, 5, 80), 2027, 1, 19), [300, 150, 0, false]);
teng('olov: faqat tinglash bilan ham yonadi (28.12.2026 dan)', [kl([['xm', D(2027, 1, 12, 9), 0, 3]], 2027, 1, 12)[3], kl([['xm', D(2027, 1, 12, 9), 0, 2]], 2027, 1, 12)[3], kl([['xm', D(2026, 12, 28, 9), 0, 10]], 2026, 12, 28)[3]], [true, false, true]);
teng("olov: 28.12.2026 dan oldingi kunlar — eski shart (100 bali «Эшитиш»dan boshqa)", [kl([['xm', D(2026, 12, 27, 9), 0, 60]], 2026, 12, 27)[3], kl(n(2026, 12, 27, 10, 20), 2026, 12, 27)[3]], [false, true]);
teng('olov: 7 kun qatori', (x => [x.hafta, x.bk])(T.kunlik(J(n(2027, 1, 11, 30).concat(n(2027, 1, 13, 30))), D(2027, 1, 13, 22))), [[1, 0, 1, 0, 0, 0, 0], 2]);
/* OLV — joylanadigan kunning ertasi: bugun yonib bo'lgan olovlar o'chmasin. main'da hali yo'q bo'lsa tekshiriladi (deploy.sh joylashdan oldin chaqiradi) */
let asl = ''; try { asl = require('child_process').execSync('git show origin/main:takror.js', { cwd: R, stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 26 }).toString(); } catch (e) {}
if (asl && !/\bOLV: \d/.test(asl)) {
  const er = Math.floor((Date.now() + REY.TZ) / 864e5 + 1) * 864e5 - REY.TZ;
  teng('olov: OLV — ertangi kun (takror.js REY.OLV: ' + er + ' qiling)', REY.OLV, er);
}
teng('tg.js: olov qatori', tgM().includes("'+" + REY.OLV_MIN / 2 + "'"), true); function tgM() { return fs.readFileSync(path.join(R, 'tg.js'), 'utf8'); }
const E3 = REY.ESH_DAN3;
teng('tinglash: 04.01.2027 (dushanba) gacha daqiqasi 20, shu kundan 100', [T.haftaBoshi(E3), P([['xm', J4 + 1e6, 0, 5]]), P([['xm', E3 - 1000, 0, 5]]), P([['xm', E3, 0, 5]], E3)].map((x, i) => i ? x : x === E3), [true, 100, 100, 500 + REY.OLV_MIN / 2]);
// jami = tarkib (tasodifiy jurnallar)
let s = 7; const rn = n => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s % n; }; let farq = 0;
for (let k = 0; k < 300; k++) {
  const q = []; for (let i = 0; i < 120; i++) q.push([['xd1:s' + rn(9), 'xs' + rn(9), 'w' + rn(6) + 'auos'[rn(4)], 'w' + rn(6) + 'b', 'q' + rn(5), 'xm', 'xo' + rn(3), 'xyk1b' + rn(2), 'xyK1', 'xh' + rn(3), 'xi1:s' + rn(9)][rn(11)], D(2026, 12, 1, 8) + rn(60 * 1440) * 6e4, rn(4) ? 3 : 1, 300 + rn(4000)]);
  const h = T.haftaBoshi(D(2026, 12, 1, 8) + rn(60) * 864e5), o = { soz: { a: { 1: D(2026, 12, 20, 9), 2: D(2027, 1, 1, 9) } } };
  const a = T.ball(q, h, h + 7 * 864e5, o), t = T.tafsil(q, h, h + 7 * 864e5, o);
  if (a !== t.jami || t.jami !== t.s + t.f + t.m + t.e + t.b + t.o) farq++;
}
teng('300 tasodifiy jurnal: jami = tarkib', farq, 0);
// ball turlari — bo'lim nomi bilan (28.12.2026, `ish/ball-nomlari`): Эъроб — xd + «дарс ўтилди», Сарф — xs, Якунлар — bob / kitob mukofoti, Луғат — so'z
teng('turlar: Эъроб 110, Сарф 20, Якунлар 6000, Луғат 10, Эшитиш 40', (x => [x.s, x.f, x.b, x.m, x.e, x.oxir[2]])(T.tafsil(J([['xd1:s1', J4 + 1e6], ['xo1', J4 + 2e6], ['xyk1b1', J4 + 3e6], ['xyK1', J4 + 4e6], ['w1o', J4 + 5e6], ['xm', J4 + 6e6, 0, 2], ['xs1', J4 + 7e6], ['xs2', J4 + 8e6]]), J4, 0, {})), [110, 20, 6000, 10, 40, 'f']);
const nomR = (/var TUR = (\[\[.*?\]\])/.exec(fs.readFileSync(path.join(R, 'reyting.html'), 'utf8')) || [])[1] || '', nomT = tgM(); let oi = -1;
teng('turlar: «Нимага қанча балл» guruhlari = ustun nomlari, tartibi bir xil', ['Эъроб', 'Сарф', 'Якунлар', 'Луғат', 'Эшитиш', 'Олов'].map(x => { const a = nomR.indexOf("'" + x + "'"), b = nomT.indexOf("    ['" + x + "'],"), ok = a > 0 && b > oi; oi = b; return ok; }), [true, true, true, true, true, true]);
// sahifa (tg.js) va server bilan bir xilligi
const tg = fs.readFileSync(path.join(R, 'tg.js'), 'utf8'), son = n => +(new RegExp('\\b' + n + ' = (\\d+)').exec(tg.slice(tg.indexOf('var DAN = '))) || [])[1];
teng('tg.js doimiylari = REY', ['DAN', 'B', 'ESH_DAQ2', 'ESH_DAN', 'ESH_DAQ3', 'ESH_DAN3', 'HFT', 'DARS', 'BOB3'].map(son), ['DAN', 'B', 'ESH_DAQ2', 'ESH_DAN', 'ESH_DAQ3', 'ESH_DAN3', 'HFT', 'DARS', 'BOB3'].map(n => REY[n]));
teng('tg.js KITOB3 = REY', new Function('return ' + (/KITOB3 = (\{[^}]*\})/.exec(tg) || [])[1])(), REY.KITOB3);
teng('tg.js oynasi: DAR kuni va daraja bali REY bilan bir xil', [tg.includes('Date.now() >= ' + REY.DAR), tg.includes("DAR_ ? '+" + REY.DARB + "' : '+" + REY.MUS + "'")], [true, true]);
teng('tg.js oynasi: +1000 / +5000 / +100', ["'+" + REY.BOB2 + "'", "'+" + REY.KITOB2 + "'", "'mus'"].every(x => tg.includes(x)), true);
const yol = fs.readFileSync(path.join(R, 'yol.html'), 'utf8');
teng('yol.html bonusi = REY', yol.includes("hft() ? Ball.hBal('xy' + kl) : b.kitob ? " + REY.KITOB2 + ' : ' + REY.BOB2 + ', null'), true);
const d = { j: J([['w1u', D(2027, 1, 12, 9)], ['xyk1b1', D(2027, 1, 12, 10)], ['xyk1b2', D(2027, 1, 12, 11)]]), soz: { a: { 1: D(2027, 1, 5, 9) } }, yol: { y: { k1b1: { b: 85 }, k1b2: { b: 60 } } } };
teng("server hisob(): o'z belgisi 10 + bob 2000 + olov 150", Rey.hisob(d, D(2027, 1, 13, 9)).h, 10 + REY.BOB3 + S2);
teng('server hisob(): dars 500 — faqat «Асосий»si yechilgan (yol.d b ≥ 80) darsga', [100, 0].map(b => Rey.hisob({ j: J([['xh7', HF + 1e6]]), yol: { d: { 7: { b: b } } } }, HF + 2e6).h), [REY.DARS + S2, 0]);
{ // yakun javobi (xi) savol statistikasida o'sha savolning o'zi bo'lib sanaladi (api/_stat.js)
  const st = fs.readFileSync(path.join(R, 'api/_stat.js'), 'utf8'), f = new Function('Ombor', 'require', st.replace(/^const \w+ = require.*$/gm, '').replace(/module\.exports[\s\S]*$/, '') + ';return hisobla;')({}, require);
  teng('statistika: xi → xd', Object.values(f([['xi7:5-4', HF + 1e6, 3, 2000], ['xd7:5-4', HF + 2e6, 1, 2000]], 0, HF + 3e6).Q)[0], { 'xd7:5-4|j': 2, 'xd7:5-4|t': 1, 'xd7:5-4|b': 1, 'xd7:5-4|bt': 1 });
}
// «Рейтинг»: har kimning ball tarkibi (28.12.2026, `ish/reyting-tarkib`) — saqlash (yangila) va ro'yxat (api/reyting.js), soxta Redis bilan
const DB = {}, H = k => (DB[k] = DB[k] || {}), sar = k => Object.keys(H(k)).sort((a, b) => H(k)[b] - H(k)[a] || (a < b ? 1 : -1));
const BUY = {
  ZADD: (k, s, m) => { H(k)[m] = +s; return 1; }, ZREM: (k, m) => { delete H(k)[m]; return 1; }, HSET: (k, m, v) => { H(k)[m] = String(v); return 1; }, HDEL: (k, m) => { delete H(k)[m]; return 1; },
  EXPIRE: () => 1, HEXISTS: (k, m) => (m in H(k) ? 1 : 0), HMGET: (k, ...m) => m.map(x => (x in H(k) ? H(k)[x] : null)), ZSCORE: (k, m) => (m in H(k) ? String(H(k)[m]) : null),
  ZREVRANK: (k, m) => { const i = sar(k).indexOf(m); return i < 0 ? null : i; }, ZREVRANGE: (k, a, b) => sar(k).slice(a, +b + 1).reduce((o, m) => o.concat(m, String(H(k)[m])), [])
};
global.fetch = async (u, o) => ({ ok: true, json: async () => JSON.parse(o.body).map(c => ({ result: BUY[c[0]] ? BUY[c[0]](...c.slice(1)) : 1 })) });
(async () => {
  const hb = T.haftaBoshi(Date.now()), t0 = Math.max(hb + 1000, Date.now() - 6e4), kod = n => ('oquvchi' + n + 'aaaaaaaaaaaaaaaaaaaaaaaa').slice(0, 26).toLowerCase(), hj = n => ({ v: 1, ism: { n: 'O' + n }, soz: {}, yol: {}, j: J(Array.from({ length: n }, (_, i) => ['xd1:s' + i, t0 + i]).concat([['xm', t0, 0, 2], ['w1o', t0]])) });
  for (let n = 1; n <= 60; n++) await Rey.yangila(kod(n), Object.assign(hj(n), n === 60 ? { ru: hj(3) } : {}));
  const reyting = require(path.join(R, 'api/reyting.js'));
  const sora = async b => { let j; const res = { setHeader() {}, status() { return this; }, json(x) { j = x; return this; }, end() { return this; } }; await reyting({ method: 'POST', headers: {}, body: b, socket: {} }, res); return j; };
  const a = await sora({ kod: kod(3) }), jami = r => r.t && r.t[0] + r.t[1] + r.t[2] + r.t[3] + r.t[4] + r.t[6] === r.b;
  teng("server: 50 ta qatorning hammasida tarkib, yig'indisi = ball", [a.h.top.length, a.h.top.filter(jami).length], [50, 50]);
  teng("server: 50 dan pastdagi o'quvchi atrofida ham", [a.h.at.length, a.h.at.filter(jami).length, a.h.at.filter(r => r.men).length], [5, 5, 1]);
  teng("server: tarkib turlari (60 savol, 1 so'z, 2 daqiqa, olov)", a.h.top[0].t, [600, 10, 2 * (hb >= E3 ? 100 : hb >= REY.ESH_DAN ? 20 : 5), 0, t0 < REY.OLV ? 50 : 150, 2, 0]);
  teng('server: «Сўзлар» qatorlarida tarkib yo‘q', a.b.top.concat(a.s.top).some(r => r.t), false);
  const r = await sora({ til: 'ru' }); teng('server: ruscha profil tarkibi alohida', r.h.top.map(x => x.t[0]), [30]);
  delete H(Rey.tk(hb))[Rey.id(kod(60))]; teng("server: hali hisoblanmagan o'quvchi — t yo'q, ro'yxat ishlaydi", (await sora({})).h.top[0].t, undefined);
  /* baza.js birlashtirishi (31.12.2026, ish/ball-sinx): ikki qurilma nusxasi birlashganda «Боб якуни» / «Китоб якуни» natijasi va bali yo'qolmaydi */
(function () {
  const s = fs.readFileSync(path.join(R, 'baza.js'), 'utf8'), q = (a, b) => s.slice(s.indexOf('  function ' + a + '('), s.indexOf('  function ' + b + '('));
  const m = new Function('GEN', 'PGEN', q('kanon', 'xabar') + q('bormiP', 'bormi') + q('sozQ', 'qoyP') + ';return { birlash: birlash, teng: teng };')(/^x$/, /^x$/);
  const C = o => JSON.parse(JSON.stringify(o)), H = o => C(Object.assign({ v: 1, r: 0, j: [], yol: null, yolT: 0, soz: null, xato: [], ls: {} }, o)), t = J4 + 36e5;
  const b = d => T.ball(d.j, J4, 0, { otgan: n => ((d.yol.d || {})[n] || {}).b >= 80, yak: k => ((d.yol.y || {})[k] || {}).b >= 80 });
  const j = [['xyK1', t, 0], ['xyk1b1', t + 1e3, 0]], y = { K1: { b: 85, s: 85, t: t, n: 300, tg: 255 }, k1b1: { b: 90, s: 90, t: t + 1e3, n: 50, tg: 45 } };
  const A = H({ j: j, yol: { v: 1, d: { 1: { b: 90 } }, e: {}, y: y, xb: { k1b1: [] } }, yolT: t }), B = H({ yol: { v: 1, d: { 2: { b: 81 } }, e: {} }, yolT: t + 9e5 });
  const jami = REY.KITOB2 + REY.BOB2 + REY.SER_B, o = m.birlash(C(B), C(A));
  teng("birlashtirish: ikkinchi qurilma yangiroq bo'lsa ham imtihon qoladi", [b(o), b(m.birlash(C(A), C(B))), o.yol.y, o.yol.d[2].b], [jami, jami, y, 81]);
  const q2 = m.birlash(H({ yol: { v: 1, d: {}, e: {}, y: { k1b1: { b: 60, s: 60, t: t + 5e6 } }, xb: { k1b1: ['s1'] } }, yolT: t + 9e6 }), C(A)).yol;
  teng('birlashtirish: natija — keyingi topshirilgani, foizi — eng yaxshisi', [q2.y.k1b1.b, q2.y.k1b1.s, q2.xb.k1b1], [90, 60, ['s1']]);
  const D0 = H({ j: j, yol: { v: 1, d: {}, e: {} }, yolT: t }), D1 = C(D0), d = m.birlash(C(D0), D1);
  teng("birlashtirish: yo'qolgan imtihon jurnaldan tiklanadi va serverga yoziladi", [b(D0), b(d), m.teng(d, D1), m.teng(m.birlash(C(d), C(d)), d)], [0, jami, false, true]);
  teng('birlashtirish: tozalangach qaytmaydi', (x => [x.j.length, !!(x.yol && x.yol.y)])(m.birlash(H({ r: t + 1e7 }), C(D0))), [0, false]);
})();
console.log(xato ? 'XATO: ' + xato : 'HAMMASI TO‘G‘RI'); process.exit(xato ? 1 : 0);
})().catch(e => { console.log('XATO', e); process.exit(1); });
