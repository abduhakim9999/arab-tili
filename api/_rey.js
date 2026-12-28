// Reyting hisobi va ombori (15.11.2026; docs/texnik.md 19). «_» bilan boshlangan fayl Vercel'da alohida funksiya bo'lmaydi —
// api/soz.js (har saqlashda yangilaydi) va api/reyting.js (ro'yxatni beradi) ishlatadi.
// Ombor: Upstash Redis (Vercel Marketplace orqali «arab-tili» loyihasiga ulanadi; env KV_REST_API_URL / KV_REST_API_TOKEN
// yoki UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN — o'zi qo'yiladi). Ulanmagan bo'lsa — hech narsa qilmaydi (sayt ishlayveradi).
// Kalitlar: rey:h:<hafta boshi ms> — haftalik ball (ZSET, 3 hafta saqlanadi); rey:t:<hafta boshi ms> — shu ball nimadan (HASH, 28.12.2026; tk()); rey:m — мустаҳкам so'zlar (ZSET); rey:v — билган so'zlar
// (tekshirilgan биламан + мустаҳкам, ZSET; 08.12.2026); rey:ism — ism (HASH); rey:vx — rey:v uchun bir marta qayta hisoblangan o'quvchilar (HASH, api/reyting.js).
// rey:vk — «Билган»da kutayotgan so'zlar soni: o'zi «Биламан» deb belgilagan, hali tekshirilmagan (HASH; ruscha — rey:ru:vk; 08.12.2026 kech —
// reytingda «708 · +120 кутяпти»); rey:vz (28.12.2026 gacha rey:vy) — shu qoida bilan (vk va haftalik tarkib rey:t bilan) qayta hisoblangan o'quvchilar (HASH; yangila() qo'yadi; api/soz.js «ol» va
// api/reyting.js — yo'q bo'lsa, saqlashni kutmay bir marta hisoblaydi: ilovani ochgan har o'quvchi ro'yxatga qaytadi).
// 08.12.2026: «Билган» kaliti rey:b → rey:v (rey:ru:b → rey:ru:v), belgi rey:bx → rey:vx. Qoida o'zgardi (o'zi «Биламан» deb belgilagan so'z
// tekshiruvdan o'tgachgina sanaladi — pastda bilgan()); rey:b da eski qoida bilan yozilgan, o'shandan beri saqlamagan o'quvchilar raqami qolardi —
// yangi kalitda hamma 0 dan: har o'quvchi keyingi saqlashida yoki «Рейтинг»ni ochganida qayta hisoblanadi (24.11.2026 dagi rey:s → rey:m kabi). Eski kalitlar o'qilmaydi.
// 24.11.2026: «Сўзлар» kaliti rey:s → rey:m (rey:ru:s → rey:ru:m). rey:s da 23.11 gacha qoida (биламан ham) bilan yozilgan raqamlar
// qolib, o'shandan beri saqlamagan o'quvchilarda «219 сўз» kabi chiqib turardi; hozir hammaniki 0 — yangi kalit yo'qotishsiz. Eski kalit o'qilmaydi.
// Ruscha profil (21.11.2026, foydalanuvchi: ruschada reyting alohida — ruscha o'qiyotganlar o'zaro): hujjatning «ru» qismidan,
// kalitlar rey:ru:h:<hb>, rey:ru:m, rey:ru:b; ism umumiy (rey:ism). Ikkala tilda o'qigan o'quvchi ikkala ro'yxatda alohida ball bilan.
// O'quvchi raqami — sha256("rey:" + kod) boshidagi 20 belgi: koddan topib bo'lmaydi, kod ko'rinmaydi.
// Ball va so'z soni — serverda, o'quvchi hujjatidagi takror jurnalidan (takror.js Takror.ball — sahifa bilan bir xil qoida).
const crypto = require('crypto');
const Takror = require('../takror.js');
const LUG = require('../data/lugat.json').s.filter(function (r) { return r.tk; });

const RURL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '';
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
const HAFTA_SAQLA = 21 * 86400;                         // haftalik ro'yxat shuncha soniya turadi

function bor() { return !!(RURL && TOKEN); }
function id(kod) { return crypto.createHash('sha256').update('rey:' + kod).digest('hex').slice(0, 20); }
function hk(hb, til) { return (til === 'ru' ? 'rey:ru:h:' : 'rey:h:') + hb; }
function sk(til) { return til === 'ru' ? 'rey:ru:m' : 'rey:m'; }
function bk(til) { return til === 'ru' ? 'rey:ru:v' : 'rey:v'; }     // «Сўзлар» → «Билган» (26.11.2026; 08.12.2026 dan rey:v — faqat tekshirilgan so'zlar)
function kk(til) { return til === 'ru' ? 'rey:ru:vk' : 'rey:vk'; }   // «Билган»da kutayotgan (o'zi belgilagan, hali tekshirilmagan) so'zlar soni (08.12.2026 kech)
function tk(hb, til) { return (til === 'ru' ? 'rey:ru:t:' : 'rey:t:') + hb; }   // haftalik ball tarkibi: o'quvchi → «savol,lug'at,eshitish,bonus,olov,daqiqa» (HASH, 3 hafta; 28.12.2026)
const VX = 'rey:vz';                                     // qayta hisoblangan o'quvchilar belgisi (avval rey:vy — tarkibsiz, rey:vx — vk siz; yuqorida)

async function redis(cmds) {                            // pipeline: [[cmd, ...args], ...] → [natija, ...]
  const r = await fetch(RURL.replace(/\/$/, '') + '/pipeline', {
    method: 'POST', headers: { authorization: 'Bearer ' + TOKEN, 'content-type': 'application/json' }, body: JSON.stringify(cmds)
  });
  if (!r.ok) throw new Error('redis ' + r.status);
  const j = await r.json();
  return j.map(function (x) { if (x.error) throw new Error('redis ' + x.error); return x.result; });
}

// ism: boshqaruv va ko'rinmas belgilarsiz (o'ngdan-chapga o'giruvchilar ham), 30 belgigacha
function tozaIsm(n) {
  return String(n || '').replace(/[\u0000-\u001f\u007f-\u009f​-‏‪-‮⁠-⁯﻿]/g, '').replace(/\s+/g, ' ').trim().slice(0, 30);
}

// «Сўзлар» ichida ikki ro'yxat (26.11.2026, foydalanuvchi: «so'zlarni ichida 2 ta kategoriya», «7 kunlik kerakmas»):
//   m — «Мустаҳкам»: faqat мустаҳкам so'zlar (23.11.2026 qarori: «Такрор»da 7 + 21 kundan keyin ikki tekshiruvdan o'tgan);
//   b — «Билган»: биламан + мустаҳкам, faqat TEKSHIRILGANI (08.12.2026; takror.js tasdiq()): javoblari bilan «биламан»ga chiqqan yoki o'zi
//       «Биламан» deb belgilab, 7 kunlik tekshiruvdan o'tgan so'z. O'zi belgilagan, hali tekshirilmagan so'z sanalmaydi (26.11.2026 dagi
//       «darhol sanaladi» o'rniga — «Машқ» variantli bo'lishi bilan birga: belgi bilan reytingda ko'tarilib bo'lmasin). takror.html takror-xulosa.tb bilan bir xil.
// Holat — takror.js Takror.holatlar (sahifa bilan bir xil qoida; kun — Toshkent vaqti)
function bilgan(d) {
  const W = d.soz || {}, H = Takror.holatlar(Array.isArray(d.j) ? d.j : [], { a: W.a || {}, b: W.b || {} }, -Takror.REY.TZ / 60000, LUG.map(function (r) { return String(r.id); }));
  let m = 0, b = 0, k = 0;
  LUG.forEach(function (r) { const x = H[r.id]; if (!x) return; if (x.st === 'm') { m++; b++; } else if (Takror.tasdiq(x)) b++; else if (x.st === 'g') k++; });
  return { m: m, b: b, k: k };   // k — o'zi belgilagan, hali tekshirilmagan (belgi tekshiruvi yoki 7 kunlik tekshiruvdan o'tsa — b ga o'tadi)
}

// dars «Машқ»i 80% dan o'tilganmi (yol.d[n].b — yol.html yozadi) — «dars o'tildi» bonusi (xo<dars>) faqat shunda (26.11.2026; takror.js REY)
function otgan(d) {
  const y = d && d.yol && d.yol.d && typeof d.yol.d === 'object' ? d.yol.d : {};
  return function (n) { const x = y[n]; return !!(x && +x.b >= 80); };
}

// «Боб якуни» / «Китоб якуни» 80% dan o'tilganmi (yol.y[kalit].b — yol.html yakNatija yozadi) — imtihon bonusi (xy<kalit>) faqat shunda (28.11.2026; 04.01.2027 dan haftasiga bir marta; takror.js REY)
function yakOt(d) {
  const y = d && d.yol && d.yol.y && typeof d.yol.y === 'object' ? d.yol.y : {};
  return function (kl) { const x = y[kl]; return !!(x && +x.b >= 80); };
}
function hisob(d, t) {
  const hb = Takror.haftaBoshi(t || Date.now());
  const j = Array.isArray(d && d.j) ? d.j.filter(function (e) { return Array.isArray(e) && typeof e[0] === 'string' && typeof e[1] === 'number'; }) : [];
  const c = d ? bilgan(Object.assign({}, d, { j: j })) : { m: 0, b: 0, k: 0 };
  const x = Takror.tafsil(j, hb, 0, { otgan: otgan(d), yak: yakOt(d), soz: d && d.soz }, t || Date.now());   // jami = Takror.ball (ball_tekshir.js)
  return { hb: hb, h: x.jami, t: [x.s, x.m, x.e, x.b, x.o, x.daq].join(','), s: c.m, b: c.b, k: c.k, n: tozaIsm(d && d.ism && d.ism.n) };
}

// o'quvchi hujjati saqlanganda — ro'yxatlarni yangilash
async function yangila(kod, d) {
  if (!bor()) return;
  const x = hisob(d), i = id(kod), H = hk(x.hb);
  const q = [
    x.h > 0 ? ['ZADD', H, x.h, i] : ['ZREM', H, i],
    ['EXPIRE', H, HAFTA_SAQLA],
    x.h > 0 ? ['HSET', tk(x.hb), i, x.t] : ['HDEL', tk(x.hb), i],
    ['EXPIRE', tk(x.hb), HAFTA_SAQLA],
    x.s > 0 ? ['ZADD', sk(), x.s, i] : ['ZREM', sk(), i],
    x.b > 0 || x.k > 0 ? ['ZADD', bk(), x.b, i] : ['ZREM', bk(), i],   // kutayotgani bor o'quvchi 0 bilan ham ro'yxatda («0 сўз · +N кутяпти» — yo'qolib qolmasin)
    x.k > 0 ? ['HSET', kk(), i, x.k] : ['HDEL', kk(), i],
    ['HSET', 'rey:ism', i, x.n],                         // bo'sh ism ham yoziladi — «bu o'quvchi hisoblangan» belgisi
    ['HSET', VX, i, 1]
  ];
  const ru = d && d.ru && typeof d.ru === 'object' && !Array.isArray(d.ru) ? d.ru : null;   // ruscha profil — faqat ruschada o'qiganda
  if (ru) {
    const y = hisob(ru), HR = hk(y.hb, 'ru');
    q.push(y.h > 0 ? ['ZADD', HR, y.h, i] : ['ZREM', HR, i], ['EXPIRE', HR, HAFTA_SAQLA], y.h > 0 ? ['HSET', tk(y.hb, 'ru'), i, y.t] : ['HDEL', tk(y.hb, 'ru'), i], ['EXPIRE', tk(y.hb, 'ru'), HAFTA_SAQLA], y.s > 0 ? ['ZADD', sk('ru'), y.s, i] : ['ZREM', sk('ru'), i],
      y.b > 0 || y.k > 0 ? ['ZADD', bk('ru'), y.b, i] : ['ZREM', bk('ru'), i], y.k > 0 ? ['HSET', kk('ru'), i, y.k] : ['HDEL', kk('ru'), i]);
  }
  await redis(q);
}

// shu qoida bilan hali hisoblanmagan bo'lsa (VX yo'q) — hujjatdan bir marta hisoblash (api/soz.js «ol», api/reyting.js); zaxira nusxa — yo'q
async function birMarta(kod, d) {
  if (!bor() || !d || d.v !== 1 || d.ar !== undefined || (kod.length > 26 && /eski$/.test(kod))) return;
  const [bx] = await redis([['HEXISTS', VX, id(kod)]]);
  if (!bx) await yangila(kod, d);
}

module.exports = { bor: bor, id: id, hk: hk, sk: sk, bk: bk, kk: kk, tk: tk, VX: VX, redis: redis, hisob: hisob, yangila: yangila, birMarta: birMarta, tozaIsm: tozaIsm };
