// So'z kartasi variantlari tekshiruvi (09.12.2026, `ish/takror-variant`; docs/texnik/14-takror-malumot.md «Variantlar tekshiruvi»).
// Foydalanuvchi, 91-dars بِـ... kartasi skrinshoti («...дан» to'g'ri, variantda «...дан ирода қилинган нарса, ...дан мақсад»):
// «Nega bu hato» → «Hammasini tuzat bunday hato bo'lmasin». deploy.sh da majburiy (exit 11).
//
// Ishga tushirish (repo ildizidan): node src/build/variant_tekshir.js [--marta N] [--dars 91,98]
// takror.js variant() ni HAMMA kartada (a / o / u — «Маъноси?», «Эшитинг», «Арабчаси?»; 4 va 6 variant) N marta chaqiradi va natijani
// MUSTAQIL tekshiradi (takror.js ning yordamchilarisiz — xato o'sha yordamchida bo'lsa ham ushlansin). XATO bo'lsa — exit 1:
//   1. to'g'ri javob variantlar ichida aynan bitta, V.i to'g'ri ko'rsatadi;
//   2. ikki variant matni bir xil emas;
//   3. ma'no variantida chalg'ituvchining biror bo'lagi so'ralgan so'zning (butun oilasining) biror ma'no bo'lagi bilan bir xil emas,
//      uni o'z ichiga olmaydi va uning ichida emas (so'zlar ketma-ketligi bo'yicha: «дан» ⊂ «дан мақсад»);
//   4. variantlar o'zaro ham ichma-ich emas;
//   5. arabchada chalg'ituvchi so'ralgan so'zning iborasi emas va aksincha (بِـ ↔ مُرَادٌ بِـ; so'zlar to'plami ichida);
//   6. «Арабчаси?»da chalg'ituvchi so'z oilasining ma'nosi so'ralgan so'z ma'nosi bilan bir xil yoki ichma-ich emas.
//   7. (24.12.2026, `ish/mano-shakl`) fe'l kartasi matndagi shaklda: hamma variant — fe'l, shu shaklda («-моқ» qolmagan), o'zagi bo'yicha ham
//      so'ralgan so'z ma'nosi bilan ichma-ich emas; gapli fe'l — kodsiz emas (src/build/karta-shakl.json);
//   8. ma'nosi bir nechta harf / fe'l gapsiz so'ralmaydi; variantda harf turi yozuvi («(жар ҳарфи)») yo'q (docs/qoidalar/lugat.md 4b).
//   9. (29.12.2026, `ish/karta-gap`) fe'lning «Арабчаси?» / «Мозийсини йиғинг» kartasida ma'no moziyda: `mz` bor va «-моқ» / «-маслик» qolmagan (lugat.md 4b).
//  10. (31.12.2026, `ish/kopligi-karta`; 101-dars عِلْمٌ: savol «(кўплиги) табиий фанлар», javob birlikda — عِلْمٌ → «Hammasini tuzat»; lugat.md 4c) SON MOS:
//      savolda va variantda son izohi («(кўплиги)», «(бирлиги)») yo'q; ma'no ko'plikda bo'lsa («(кўплиги) …») — «Арабчаси?» javobi, hamma varianti va yig'iladigan
//      so'z ko'plik shakli, aks holda — birlik; ko'pligi bor so'zning ma'nosi belgisiz «…лар» bo'lib qolmagan (BIRLAR — istisno, sababi bilan);
//      so'zning o'zi boshqa so'zning ko'pligi bo'lsa — ma'nosi ham ko'plikda.
//  11. (31.12.2026, `ish/oxirgi-soz`; bitta so'z qolib, u oxirgi javob berilgani bo'lsa «Бошлаш» hech narsa ochmasdi) NAVBAT: «N та сўз» deb turgan ekan,
//      keyingi karta doim bor, xatolari ham shu kuni tugaydi — 1–3 so'z bilan 45 kunlik tasodifiy mashq × 180 marta.
// Ma'lumot uchun (exit ga ta'sir qilmaydi): varianti to'liq chiqmagan kartalar soni; gapida so'z biror ibora ichida turgan kartalar.
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const T = require(path.join(ROOT, 'takror.js'));
const L = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/lugat.json'), 'utf8')).s;
const DD = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/darslar.json'), 'utf8')).s;
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const MARTA = +arg('--marta', 12), DARS = arg('--dars', '') ? arg('--dars').split(',').map(Number) : null;

// --- mustaqil yordamchilar ---
let urug = 12345; const rnd = () => (urug = (urug * 1103515245 + 12345) % 2147483648) / 2147483648;   // takrorlanadigan tasodif
const ya = x => String(x || '').replace(/[ً-ٰٟـ.؟?…\-]/g, '').replace(/[أإآ]/g, 'ا').trim();
const arSoz = s => [...new Set(String(s || '').replace(/\([^()]*\)/g, ' ').split(/[\s،,]+/).map(ya).filter(p => p && p !== 'مؤ' && p !== 'ج'))];
const bolaklar = u => String(u || '').replace(/\([^()]*\)/g, ' ').split(/(?:^|\s)\d+\.\s*|[;,]/)
  .map(q => q.toLowerCase().replace(/\.{2,}|…|[«»"!?]/g, ' ').replace(/\s+/g, ' ').trim()).filter(q => q && !/^маъносиз/.test(q));
const sozlar = q => q.split(/[^a-zа-яёўқғҳ0-9-]+/).filter(Boolean);   // «91-» (tartib son) ≠ «91»
const ichida = (a, b) => a.length > 0 && a.length < b.length && b.some((_, i) => i + a.length <= b.length && a.every((w, j) => b[i + j] === w));
const ichmaIch = (a, b) => a.join(' ') === b.join(' ') || ichida(a, b) || ichida(b, a);
const arIchida = (a, b) => a.length > 0 && a.length < b.length && a.every(w => b.includes(w));
const FAM = {}, YA = {};
L.forEach(r => { (FAM[r.asl || r.id] = FAM[r.asl || r.id] || []).push(r); const y = ya(r.ar).replace(/\s/g, ''); (YA[y] = YA[y] || []).push(r); });
function oila(r) { const s = new Set(FAM[r.asl || r.id] || []); (YA[ya(r.ar).replace(/\s/g, '')] || []).forEach(x => s.add(x)); s.add(r); return [...s]; }
function manolar(rs) {   // oilaning hamma ma'no bo'laklari — so'zlarga
  const o = [];
  rs.forEach(z => [z.uz, z.uzA, z.km, z.mz, z.y ? [].concat(z.y) : null].forEach(a => (a || []).forEach(u => bolaklar(u).forEach(q => o.push(sozlar(q))))));
  return o.filter(x => x.length);
}
const olmosh = r => r.tur === 'zamir' || (r.tur === 'soz' && T.vMatn(r) && /^(мен|сен|у|биз|сиз|сизлар|улар|улар иккови|сиз иккингиз)\b/.test(T.vMatn(r).replace(/^\d+\.\s*/, '')));

const SONIZ = /\((кўплиги|бирлиги)\s*[):]/i, kopBosh = r => /^\s*(\d+\.\s*)?\(кўплиги\)/i.test(((r.uzA || r.km || r.uz) || [])[0] || '') && !!(r.jam && r.jam.length);
const BIRLAR = { 56: "أَهْلٌ «яқинлар» — jamlovchi ot: birligining o'zi shu ma'noda (ko'pligi أَهْلُونَ)", 1818: 'دُولَارٌ «доллар» — «-лар» so\'zning o\'zida' };

// --- kartalar ---
const faol = [...new Set(L.map(r => r.d))];
const E = T.yarat({ lugat: L, barcha: L, mashq: [], darslar: DD, faol, jurnal: [], ustun: [], ustunSoz: [], belgi: () => ({}) });
const K = E.kartalar.filter(c => c.n && c.n.r && c.tur !== 's' && (!DARS || DARS.includes(c.n.r.d)));
const xato = [], kam = {}; let jami = 0;
const yoz = (c, m) => { if (xato.length < 400) xato.push(c.n.r.d + '-dars ' + c.id + ' ' + c.n.r.ar + ' «' + T.vMatn(c.n.r) + '» — ' + m); };
K.forEach(c => {
  const r = c.n.r, arab = c.tur === 'u', OI = []; c.n.m.concat([r]).forEach(x => oila(x).forEach(z => { if (!OI.includes(z)) OI.push(z); }));
  const OM = manolar(OI), OA = OI.map(z => arSoz(z.ar)), olm = !arab && olmosh(r);
  if (!arab && (r.tur === 'harf' || r.tur === 'fel')) {
    const son = new Set((FAM[r.asl || r.id] || []).map(z => T.vMatn(z).replace(/\([^()]*\)|^\d+\./g, ' ').replace(/[\s.]+/g, ' ').trim().toLowerCase())).size;
    if (!r.g && son > 1) yoz(c, "ma'nosi bir nechta, gapi yo'q");
    if (r.g && r.tur === 'fel' && !r.sh) yoz(c, "matndagi shakl kodi yo'q (karta-shakl.json)");
    if (r.g && r.sh && c.tur === 'a' && !E.matnda(c.n)) yoz(c, "savol «Матндаги маъноси?» emas");
  }
  [4, 6].forEach(soni => {
    for (let m = 0; m < MARTA; m++) {
      const V = E.variant(c, soni, rnd); jami++;
      if (!V) { kam[c.id] = 'variant yo\'q'; return; }
      if (V.ops.length < soni) kam[c.id] = V.ops.length + '/' + soni;
      if (V.ops.filter(x => x === r).length !== 1 || V.ops[V.i] !== r) { yoz(c, "to'g'ri javob bitta emas"); return; }
      const mt = V.ops.map((x, i) => arab ? (V.ar ? V.ar[i] : x.ar) : (V.mt ? V.mt[i] : T.vMatn(x)));
      mt.forEach(t => { if (SONIZ.test(t)) yoz(c, "variantda son izohi: " + t); });
      if (arab) V.ops.forEach((x, i) => {
        if (kopBosh(r) ? !(x.jam || []).includes(mt[i]) : mt[i] !== x.ar) yoz(c, "«Арабчаси?»: variant soni savolga mos emas (" + (kopBosh(r) ? "ko'plik" : 'birlik') + ' kerak) — ' + mt[i]);
      });
      if (new Set(mt.map(t => t.replace(/\s+/g, ' ').trim())).size !== mt.length) yoz(c, 'ikki variant bir xil: ' + mt.join(' | '));
      const qs = mt.map(t => bolaklar(t).map(sozlar).filter(x => x.length));
      V.ops.forEach((x, i) => {
        if (!arab && c.tur === 'a' && r.tur === 'fel' && r.sh) {
          if (x.tur !== 'fel') yoz(c, "fe'l kartasida fe'l bo'lmagan variant: " + mt[i]);
          if (/моқ(?![а-яёўқғҳ])/i.test(mt[i])) yoz(c, 'variant matndagi shaklda emas: ' + mt[i]);
          if (x !== r && bolaklar(T.vMatn(x)).map(sozlar).some(a => a.length && OM.some(b => ichmaIch(a, b)))) yoz(c, 'ichma-ich (lug\'at shakli): ' + T.vMatn(x));
        }
        if (!arab && r.tur === 'harf' && /\((жар|атф|инкор|нафий|нидо|истифҳом|масдар|шарт|жавоб) ҳарфи\)/i.test(mt[i]) && !/^\s*(\(|маъносиз)/i.test(mt[i])) yoz(c, 'harf turi yozilgan: ' + mt[i]);
        if (x === r) return;
        const ax = arSoz(x.ar);
        if (OA.some(a => arIchida(a, ax) || arIchida(ax, a))) yoz(c, 'arabcha ibora: ' + x.ar);
        if (arab) {
          const xm = manolar(oila(x));
          if (xm.some(a => OM.some(b => ichmaIch(a, b)))) yoz(c, "«Арабчаси?»: ma'nosi bir xil yoki ichma-ich — " + x.ar + ' «' + T.vMatn(x) + '»');
        } else if (!olm) {
          if (qs[i].some(a => OM.some(b => ichmaIch(a, b)))) yoz(c, 'ichma-ich: «' + mt[i] + '»');
          for (let j = 0; j < i; j++) if (V.ops[j] !== r && qs[i].some(a => qs[j].some(b => ichmaIch(a, b)))) yoz(c, 'variantlar o\'zaro ichma-ich: «' + mt[i] + '» ↔ «' + mt[j] + '»');
        }
      });
    }
  });
});
// gapida so'z biror ibora ichida turgan kartalar — ma'lumot uchun (gap kitob lug'atidan; ibora variantga chiqmasligi yuqorida tekshirildi)
const IB = L.filter(r => arSoz(r.ar).length > 1), gapi = r => { const g = r.g; if (!g) return null; if (g.a) return g.a.join(' '); const e = (r.x || [])[g.k]; return e ? e[0] : null; };
const ibGap = new Set();
K.filter(c => c.tur === 'a').forEach(c => {
  const r = c.n.r, s = gapi(r), a = arSoz(r.ar); if (!s || a.length !== 1) return;
  const st = arSoz(s).join(' ');
  IB.forEach(p => { if ((p.asl || p.id) !== (r.asl || r.id) && arSoz(p.ar).includes(a[0]) && [...(p.x || []).map(e => e[0]), gapi(p)].filter(Boolean).some(z => arSoz(z).join(' ') === st)) ibGap.add(r.d + '-dars ' + r.ar + ' ⊂ ' + p.ar); });
});
// 9: «Арабчаси?» kartasi moziyni so'raydi — ma'nosi ham moziyda bo'lsin
K.filter(c => c.tur === 'u' && c.n.r.tur === 'fel').forEach(c => {
  const m = c.n.r.mz || [];
  if (!m.length) yoz(c, "«Арабчаси?»: moziy ma'nosi (mz) yo'q — src/build/lugat-moziy.json");
  else if (/(моқ|маслик)(?![\u0400-\u04FF])/i.test(m.join('; '))) yoz(c, "«Арабчаси?»: ma'no moziyda emas — " + m.join('; '));
});
// 10: son mosligi — savol matni, yig'iladigan so'z, belgilanmagan ko'plik ma'nosi
const JAMI = {}; L.forEach(r => (r.jam || []).forEach(j => { (JAMI[j] = JAMI[j] || []).push(r); }));
K.forEach(c => {
  const r = c.n.r, m0 = ((r.km || r.uz) || [])[0] || '', b = bolaklar(m0), kop = b.length > 0 && b.every(x => /лар$/.test(x));
  if (r.tur !== 'soz') return;
  if (SONIZ.test(T.vMatn(r)) || c.n.m.some(x => (x.km || x.mz || x.uz).some(u => SONIZ.test(T.sonM(u))))) yoz(c, "savolda son izohi qolgan");
  if (kop && r.jam && r.jam.length && !kopBosh(r) && !BIRLAR[r.id]) yoz(c, "ma'no ko'plikda, so'z birlikda — lug'atda «(кўплиги) …» deb belgilanmagan (yoki BIRLAR ga sababi bilan)");
  if (/^\s*(\d+\.\s*)?\(кўплиги\)/i.test(m0) && !(r.jam && r.jam.length)) yoz(c, "«(кўплиги)» — lekin ko'plik shakli (jam) yozilmagan");
  if (JAMI[r.ar] && !JAMI[r.ar].includes(r) && !kop) yoz(c, "so'z " + JAMI[r.ar][0].ar + " ning ko'pligi, ma'nosi birlikda");
  if (c.tur === 'u') {
    const jv = kopBosh(r) ? r.jam[0] : r.ar, y = E.yigish(c, rnd);
    if (T.arM(r) !== jv) yoz(c, "«Арабчаси?» javobi savol soniga mos emas: " + T.arM(r));
    if (y && y.soz !== T.yigSoz(jv)) yoz(c, "yig'iladigan so'z savol soniga mos emas: " + y.soz);
  }
});
// 9 (ruscha): ruschasi bor darsda (1-kitob) fe'lning ruscha o'tgan zamoni ham yozilgan — bo'lmasa karta ruschada infinitiv bilan chiqadi
const RUV = {};
L.filter(r => r.tur === 'fel' && r.d < 70).forEach(r => {
  if (!(r.d in RUV)) { const p = path.join(ROOT, 'src/ru/d' + String(r.d).padStart(2, '0') + '.json'); RUV[r.d] = fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')).voc || {} : null; }
  const v = RUV[r.d] && RUV[r.d][String(r.kn)];
  if (v && v.m && !(v.mz && v.mz.length)) xato.push(r.d + '-dars ' + r.ar + " — ruscha o'tgan zamon ma'nosi (mz) yo'q: src/ru/d" + String(r.d).padStart(2, '0') + '.json voc["' + r.kn + '"]');
});
// 11: navbat
const NV = new Set(), KUN = 864e5, T0 = Date.UTC(2026, 11, 1, 5), NS = L.filter(r => r.tur === 'soz' && !r.ay && !r.asl).slice(0, 200);
for (let m = 0; m < 180; m++) {
  const lug = Array.from({ length: m % 3 + 1 }, (_, i) => NS[(m * 7 + i * 31) % NS.length]);
  const Q = T.yarat({ lugat: lug, barcha: lug, mashq: [], darslar: DD, faol: [...new Set(lug.map(r => r.d))], jurnal: [], ustun: [], ustunSoz: [], belgi: () => ({}) });
  for (let k = 0; k < 45; k++) {
    if (rnd() < .2) continue;                                                       // kirmagan kuni
    let t = T0 + k * KUN, n = 0;
    while (Q.bugun(t).jami) {
      const x = Q.keyingi(t, 't') || Q.keyingi(t, 'o');
      if (!x) { NV.add("navbat: «" + Q.bugun(t).jami + " та сўз» bor, keyingi karta yo'q (" + lug.length + " so'z)"); break; }
      if (++n > 60) { NV.add("navbat tugamayapti (" + lug.length + " so'z)"); break; }
      Q.javob(x.k.id, n > 20 || rnd() < .75, 2000, t += 5000);
    }
  }
}
NV.forEach(x => xato.push(x));
xato.forEach(x => console.log('XATO  ' + x));
console.log('kartalar: ' + K.length + ', variant chaqiruvi: ' + jami + ' (har karta 4 va 6 variant × ' + MARTA + ')');
const kk = Object.keys(kam);
console.log("varianti to'liq emas: " + kk.length + ' karta' + (process.argv.includes('-v') ? ' ' + kk.map(k => k + ':' + kam[k]).join(', ') : '') + (kk.length ? ' (olmosh kartasida kamroq bo\'lishi mumkin — 14-takror-malumot.md)' : ''));
if (ibGap.size) console.log("ma'lumot: gapida so'z ibora ichida — " + [...ibGap].join('; ') + " (shu ma'no faqat shu iborada — gap qoldi, ibora variant emas)");
console.log(xato.length ? 'XATO: ' + xato.length : 'XATO: 0');
process.exit(xato.length ? 1 : 0);
