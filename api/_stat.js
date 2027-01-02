// Statistika hisobi (26.11.2026 — savol statistikasi; 08.12.2026 — ega uchun «Статистика» sahifasi: docs/texnik/28-statistika.md).
// «_» bilan boshlangan fayl Vercel'da alohida funksiya emas — api/soz.js (har saqlashda) va api/stat.js (ko'rish, tarixni yig'ish) ishlatadi.
//
// 1) SAVOLLAR. «Эъроб» savollariga (dars sahifasi, «Боб якуни», «Китоб якуни», «Хатолар устида ишлаш») har javob o'quvchining takror jurnalida bor:
//    [«xd<dars>:<qator>-<so'z>» yoki «…~<n>» (bir so'zga bir necha savol), vaqt, 3 (to'g'ri) | 1 (xato), ms] — tg.js Ball.yoz yozadi.
//    Hali sanalmagan yozuvlar kun bo'yicha yig'indiga qo'shiladi:
//      stat:x2:<YYYY-MM-DD> (HASH; kun — Toshkent vaqti), maydonlar: <kalit>|j — javoblar soni, <kalit>|t — to'g'ri, <kalit>|b — birinchi javob
//      (o'quvchi shu kalitga STAT_DAN dan beri birinchi marta javob berdi), <kalit>|bt — birinchi javobi to'g'ri;
//      stat:ox2 (HASH) — o'quvchi (sid) → sanalgan eng oxirgi yozuv vaqti (ruscha profil — sid + ':ru').
//    08.12.2026: kalitlar stat:xd:* / stat:oxir → stat:x2:* / stat:ox2. Eski filtr «~n» li kalitni (28.11.2026 dan savollarning ko'pi) o'tkazmasdi —
//    yangi kalitlarda hamma o'quvchi jurnalidan boshidan sanaladi (saqlashda yoki api/stat.js «tarix»da). Eski kalitlar o'qilmaydi.
//    Kalitda savol turi yo'q: savol o'zgargan kundan oldingi va keyingi kunlar alohida o'qiladi (o'zgarish sanasi — git, data/mashq.json).
// 2) O'QUVCHI XULOSASI (08.12.2026). stat:u (HASH): sid → JSON {n: ism, k: {<kun raqami>: bo'limlar}, o: [o'tilgan darslar], t: hisoblangan vaqt}.
//    Kun raqami — Toshkent kuni (takror.js tkun bilan bir xil); bo'limlar — bitlar: 1 «Луғат» (so'z kartasi), 2 «Эъроб» (xd), 4 «Сарф» (xs),
//    8 «Эшитиш» (xe / xm), 16 boshqa. Har saqlashda butun jurnaldan qaytadan hisoblanadi (bitta HSET) — jurnal to'liq, shuning uchun tarix ham chiqadi.
//    sid — sha256("baza:" + kod) boshidagi 20 belgi (hujjat kalitining boshi: tarixni yig'ishda kodsiz, kalitdan olinadi). Kod ko'rinmaydi.
// Ombor ulanmagan bo'lsa — hech narsa qilmaydi. Bilib qo'yish: bir o'quvchining ikki saqlashi bir vaqtda kelsa, savol yozuvlari ikki marta
// sanalishi mumkin (saqlash orasi daqiqalar — kam); boshqa qurilmadagi eski (oxirdan oldingi vaqtli) yozuv birlashganda sanalmay qolishi mumkin.
const Rey = require('./_rey.js');
const Ombor = require('./_ombor.js');

const STAT_DAN = Date.UTC(2026, 10, 26, 19);            // 27.11.2026 00:00 (Toshkent) — yangi savollar (yangi turlar, 2–4-tekshiruv) shundan
const BOSH = Date.UTC(2026, 9, 1);                      // bundan eski vaqtli yozuv — xato soat (sayt 10.2026 da ochilgan)
const TZ = 5 * 3600000;
const KALIT = /^x[di]\d{1,3}:\d{1,3}-\d{1,3}(~\d{1,2})?$/;
const KO_P = 4000;                                       // bitta saqlashda ko'pi bilan shuncha yozuv (qolgani — keyingi saqlashda)

function kun(t) { return new Date(t + TZ).toISOString().slice(0, 10); }
function tkun(t) { return Math.floor((t + TZ) / 86400000); }
function sid(kod) { return Ombor.xesh('baza', kod).slice(0, 20); }

// jurnal → hali sanalmagan (vaqti > oxir) xd yozuvlari: {Q: {kun: {maydon: son}}, oxir: yangi oxir}
function hisobla(j, oxir, hozir) {
  // xi — «Боб якуни» / «Китоб якуни» va xatolar ustida ishlash javobi (04.01.2027 dan alohida kalit, takror.js «HAFTALIK BALL») — savol hisobida o'sha savolning o'zi
  const xd = (Array.isArray(j) ? j : []).filter(function (e) {
    return Array.isArray(e) && typeof e[0] === 'string' && KALIT.test(e[0]) && typeof e[1] === 'number' &&
      e[1] >= STAT_DAN && e[1] <= hozir + 300000 && (e[2] === 3 || e[2] === 1);
  }).map(function (e) { return e[0].charAt(1) === 'i' ? ['xd' + e[0].slice(2), e[1], e[2]] : e; }).sort(function (a, b) { return a[1] - b[1]; });
  const kor = {}, Q = {};
  let yangi = oxir, n = 0;
  xd.forEach(function (e) {
    const birinchi = !kor[e[0]];
    kor[e[0]] = 1;
    if (e[1] <= oxir || n >= KO_P) return;
    n++; if (e[1] > yangi) yangi = e[1];
    const d = Q[kun(e[1])] = Q[kun(e[1])] || {}, ok = e[2] === 3;
    const q = function (f) { d[f] = (d[f] || 0) + 1; };
    q(e[0] + '|j'); if (ok) q(e[0] + '|t');
    if (birinchi) { q(e[0] + '|b'); if (ok) q(e[0] + '|bt'); }
  });
  return { Q: Q, oxir: yangi };
}

// jurnal kaliti → bo'lim biti (xo — dars o'tildi, xh — dars to'liq yechildi, xy — imtihon: javoblar bilan birga keladi, o'zi sanalmaydi)
function bit(k) {
  const a = k.slice(0, 2);
  if (a === 'xd' || a === 'xi') return 2;
  if (a === 'xs') return 4;
  if (k === 'xe' || k === 'xm') return 8;
  if (a === 'xo' || a === 'xh' || a === 'xy') return 0;
  return /^w\d+[auosb]$/.test(k) ? 1 : 16;   // b — belgi tekshiruvi (08.12.2026 kech; takror.js)
}
function otilgan(y) {                                    // yol.d → 80% dan o'tilgan darslar raqami
  const o = [], D = y && y.d && typeof y.d === 'object' ? y.d : {};
  Object.keys(D).forEach(function (n) { if (/^\d{1,3}$/.test(n) && D[n] && +D[n].b >= 80) o.push(+n); });
  return o;
}

// o'quvchi hujjati → xulosa (yuqorida 2). Ruscha profil ham shu o'quvchiga qo'shiladi.
function xulosa(d, hozir) {
  const k = {}, ru = d.ru && typeof d.ru === 'object' && !Array.isArray(d.ru) ? d.ru : null;
  [d.j, ru && ru.j].forEach(function (j) {
    (Array.isArray(j) ? j : []).forEach(function (e) {
      if (!Array.isArray(e) || typeof e[0] !== 'string' || typeof e[1] !== 'number' || !(e[1] >= BOSH && e[1] <= hozir + 300000)) return;
      const b = bit(e[0]); if (!b) return;
      const kn = tkun(e[1]); k[kn] = (k[kn] || 0) | b;
    });
  });
  const o = {};
  otilgan(d.yol).concat(otilgan(ru && ru.yol)).forEach(function (n) { o[n] = 1; });
  return { n: Rey.tozaIsm(d.ism && d.ism.n), k: k, o: Object.keys(o).map(Number).sort(function (a, b) { return a - b; }), t: hozir };
}

// bitta o'quvchi uchun buyruqlar: ox — stat:ox2 dagi [o'zbekcha, ruscha] oxirgi vaqtlar
function buyruqlar(i, d, ox, hozir) {
  const q = [], P = [['', d.j]];
  if (d.ru && typeof d.ru === 'object' && !Array.isArray(d.ru)) P.push([':ru', d.ru.j]);
  P.forEach(function (p, n) {
    const eski = +((ox || [])[n] || 0), r = hisobla(p[1], eski, hozir);
    Object.keys(r.Q).forEach(function (kn) {
      Object.keys(r.Q[kn]).forEach(function (f) { q.push(['HINCRBY', 'stat:x2:' + kn, f, r.Q[kn][f]]); });
    });
    if (r.oxir > eski) q.push(['HSET', 'stat:ox2', i + p[0], r.oxir]);
  });
  q.push(['HSET', 'stat:u', i, JSON.stringify(xulosa(d, hozir))]);
  return q;
}

// hujjat sanaladimi: zaxira nusxa («kod + eski», ichida «ar») va bo'sh hujjat — yo'q
function hujjatmi(d) { return !!d && typeof d === 'object' && !Array.isArray(d) && d.v === 1 && d.ar === undefined; }

// o'quvchi hujjati saqlanganda (api/soz.js)
async function yangila(kod, d) {
  if (!Rey.bor() || !hujjatmi(d)) return;
  const i = sid(kod);
  const [ox] = await Rey.redis([['HMGET', 'stat:ox2', i, i + ':ru']]);
  await Rey.redis(buyruqlar(i, d, ox, Date.now()));
}

module.exports = { yangila: yangila, hisobla: hisobla, xulosa: xulosa, buyruqlar: buyruqlar, hujjatmi: hujjatmi, sid: sid, tkun: tkun, kun: kun, bit: bit, STAT_DAN: STAT_DAN };
