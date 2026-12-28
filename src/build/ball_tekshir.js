#!/usr/bin/env node
/* Ball qoidasi tekshiruvi (28.12.2026, `ish/soz-ball`): node src/build/ball_tekshir.js — takror.js REY / kunHisob, tg.js doimiylari, server api/_rey.js hisob().
   Qoida — docs/texnik/19-mashq-reyting.md «Teng ball». Qoida o'zgarsa — shu yerda ham. */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '../..');
const T = require(path.join(R, 'takror.js')), Rey = require(path.join(R, 'api/_rey.js')), REY = T.REY, J4 = REY.TENG;
const D = (y, m, d, h, mi) => Date.UTC(y, m - 1, d, h - 5, mi || 0);          // Toshkent vaqti
let xato = 0;
function teng(nom, a, b) { const ok = JSON.stringify(a) === JSON.stringify(b); if (!ok) xato++; console.log((ok ? 'OK   ' : 'XATO ') + nom + (ok ? '' : ' — chiqdi ' + JSON.stringify(a) + ', kerak ' + JSON.stringify(b))); }
const J = q => q.map(e => [e[0], e[1], e[2] == null ? 3 : e[2], e[3] == null ? 2000 : e[3]]);
const P = (q, o, dan, gacha) => T.ball(J(q), dan || 0, gacha || Infinity, o || {});
teng('TENG — dushanba 04.01.2027 00:00', [T.haftaBoshi(J4), J4], [J4, D(2027, 1, 4, 0)]);
// savol
teng('savol: yangi 10 + ertasiga 10', P([['xd1:s1', J4 + 1e6], ['xd1:s1', J4 + 9e7]]), 20);
teng('savol: bir kunda bir marta', P([['xd1:s1', J4 + 1e6], ['xd1:s1', J4 + 2e6]]), 10);
teng('savol: xato qilingan kuni qayta — 0', P([['xd1:s1', J4 + 1e6, 1], ['xd1:s1', J4 + 2e6]]), 0);
teng('savol: TENG gacha 10 + 3, keyin 10', P([['xd1:s1', D(2026, 12, 15, 9)], ['xd1:s1', D(2026, 12, 16, 9)], ['xd1:s1', D(2027, 1, 5, 9)]]), 23);
// so'z
const uch = [['w1o', D(2026, 12, 15, 9)], ['w1o', D(2026, 12, 16, 9)], ['w1o', D(2026, 12, 17, 9)], ['w1u', D(2026, 12, 24, 9)]];
teng("so'z: 5 javob 50 + «Биламан» 50 + «Мустаҳкам» 100", P(uch.concat([['w1u', D(2027, 1, 14, 9)]])), 200);
teng("so'z: keyin xato qilsa ham +100 joyida", P(uch.concat([['w1u', D(2027, 1, 14, 9)], ['w1u', D(2027, 1, 20, 9), 1]])), 200);
teng("so'z: 4 yanvargacha «Мустаҳкам» — +100 yo'q", P([['w1o', D(2026, 12, 1, 9)], ['w1o', D(2026, 12, 2, 9)], ['w1o', D(2026, 12, 3, 9)], ['w1u', D(2026, 12, 10, 9)], ['w1u', D(2026, 12, 31, 9)], ['w1u', D(2027, 1, 30, 9)]]), 110);
const oz = { soz: { a: { 1: D(2027, 1, 5, 9) } } };
teng("o'zi belgilagan: belgining o'zi — 0", P([['w1b', D(2027, 1, 5, 9)]], oz), 0);
teng("o'zi belgilagan: 7 kunlik +50, 21 kunlik +100", P([['w1u', D(2027, 1, 12, 9)], ['w1u', D(2027, 2, 2, 9)]], oz), 170);
teng("o'zi belgilagan: «Биламан» +50 faqat bir marta", P([['w1u', D(2027, 1, 12, 9)], ['w1u', D(2027, 1, 13, 9), 1], ['w1o', D(2027, 1, 14, 9)], ['w1o', D(2027, 1, 15, 9)], ['w1o', D(2027, 1, 16, 9)]], oz), 90);
// imtihon (kuniga +50 olov ham)
const S = REY.SER_B;
teng('bob: haftada bir marta, keyingi hafta yana', P([['xyk1b1', J4 + 1e6], ['xyk1b1', J4 + 2e6], ['xyk1b1', J4 + 8 * 864e5]]), 2 * (REY.BOB2 + S));
teng('bob: 4 yanvargacha olgan — keyin ham oladi', P([['xyk1b1', D(2026, 12, 20, 9)], ['xyk1b1', J4 + 1e6]]), REY.BOB + S + REY.BOB2 + S);
teng('kitob: 5000', P([['xyK1', J4 + 1e6]]), REY.KITOB2 + S);
teng("bob: natija 80% dan past — yo'q", P([['xyk1b1', J4 + 1e6]], { yak: () => false }), 0);
teng('tinglash: daqiqasi 20', P([['xm', J4 + 1e6, 0, 5]]), 100);
// jami = tarkib (tasodifiy jurnallar)
let s = 7; const rn = n => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s % n; }; let farq = 0;
for (let k = 0; k < 300; k++) {
  const q = []; for (let i = 0; i < 120; i++) q.push([['xd1:s' + rn(9), 'xs' + rn(9), 'w' + rn(6) + 'auos'[rn(4)], 'w' + rn(6) + 'b', 'q' + rn(5), 'xm', 'xo' + rn(3), 'xyk1b' + rn(2), 'xyK1'][rn(9)], D(2026, 12, 1, 8) + rn(60 * 1440) * 6e4, rn(4) ? 3 : 1, 300 + rn(4000)]);
  const h = T.haftaBoshi(D(2026, 12, 1, 8) + rn(60) * 864e5), o = { soz: { a: { 1: D(2026, 12, 20, 9), 2: D(2027, 1, 1, 9) } } };
  const a = T.ball(q, h, h + 7 * 864e5, o), t = T.tafsil(q, h, h + 7 * 864e5, o);
  if (a !== t.jami || t.jami !== t.s + t.m + t.e + t.b + t.o) farq++;
}
teng('300 tasodifiy jurnal: jami = tarkib', farq, 0);
// sahifa (tg.js) va server bilan bir xilligi
const tg = fs.readFileSync(path.join(R, 'tg.js'), 'utf8'), son = n => +(new RegExp('\\b' + n + ' = (\\d+)').exec(tg.slice(tg.indexOf('var DAN = '))) || [])[1];
teng('tg.js doimiylari = REY', ['DAN', 'B', 'TAK', 'ESH_DAQ2', 'ESH_DAN', 'TENG'].map(son), ['DAN', 'B', 'TAK', 'ESH_DAQ2', 'ESH_DAN', 'TENG'].map(n => REY[n]));
teng('tg.js oynasi: +1000 / +5000 / +100', ["'+" + REY.BOB2 + "'", "'+" + REY.KITOB2 + "'", "'mus'"].every(x => tg.includes(x)), true);
const yol = fs.readFileSync(path.join(R, 'yol.html'), 'utf8');
teng('yol.html bonusi = REY', yol.includes('b.kitob ? (tng ? ' + REY.KITOB2 + ' : ' + REY.KITOB + ') : tng ? ' + REY.BOB2 + ' : ' + REY.BOB), true);
const d = { j: J([['w1u', D(2027, 1, 12, 9)], ['xyk1b1', D(2027, 1, 12, 10)], ['xyk1b2', D(2027, 1, 12, 11)]]), soz: { a: { 1: D(2027, 1, 5, 9) } }, yol: { y: { k1b1: { b: 85 }, k1b2: { b: 60 } } } };
teng("server hisob(): o'z belgisi 60 + bob 1000 + olov 50", Rey.hisob(d, D(2027, 1, 13, 9)).h, 60 + REY.BOB2 + S);
console.log(xato ? 'XATO: ' + xato : 'HAMMASI TO‘G‘RI'); process.exit(xato ? 1 : 0);
