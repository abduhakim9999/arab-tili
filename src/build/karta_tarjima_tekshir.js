// Takror kartasi: gap tarjimasida so'z ma'nosi belgilanadimi? (08.12.2026; docs/qoidalar/lugat.md 4a)
// Ishga tushirish (repo ildizidan): node src/build/karta_tarjima_tekshir.js [dars ...]
// Kartaning o'z funksiyalari (takror.html trBelgi / trAniq) bilan tekshiradi. Chiqqan karta uchun — src/build/karta-gap.json ga
// so'zma-so'zroq tarjima ({…} — so'z ma'nosi), keyin ajrat.py. «Вазифаси?» kartalari (маъносиз) tekshirilmaydi.
const fs = require('fs'), path = require('path'), os = require('os');
const H = fs.readFileSync('takror.html', 'utf8'), D = JSON.parse(fs.readFileSync('data/lugat.json', 'utf8')).s;
const L = H.split('\n'), n = s => L.findIndex(l => l.includes(s)) + 1, pick = (a, b) => L.slice(a - 1, b).join('\n');
const a = n('function trAniq(r, tr, xm, p)');
let src = pick(n('function esc(s)'), n('function esc(s)')) + '\n' + pick(n('var RAQ = /'), n('function trQism(r, tr)') - 1) + '\n';
let b = a; while (!/^  }\s*$/.test(L[b - 1])) b++;
src += pick(a, b) + '\nmodule.exports = { trBelgi, trAniq };';
const tmp = path.join(os.tmpdir(), 'karta_tr_' + process.pid + '.js'); fs.writeFileSync(tmp, src);
const { trBelgi, trAniq } = require(tmp); fs.unlinkSync(tmp);
const DR = process.argv.slice(2).map(Number), out = [];
D.forEach(r => {
  if (!(r.tk === 1 || (r.asl != null && r.ay == null)) || !r.g || r.tur === 'atoqli') return;   // o'z kartasi bor yozuvlar
  if (DR.length && DR.indexOf(r.d) < 0) return;
  const u = ((r.km || r.mz || r.uz || [])[0] || '');
  if (/^\s*(\d+\.\s*)?маъносиз/i.test(u) || /зоида/.test(u)) return;   // «Вазифаси?» va zoida harf — tarjimada so'zi yo'q
  const g = r.g; let tr, xm;
  if (g.k != null) { const e = (r.x || [])[g.k]; if (!e) return; tr = g.tm ? g.tr : e[1]; xm = g.tm || (r.xm || [])[g.k]; }
  else { tr = g.tr; xm = g.tm; }
  if (!tr) return;
  const h = xm && xm.length ? trAniq(r, tr, xm, 0) : trBelgi(r, tr, 0);
  if (!/tq-th/.test(h)) out.push(r.d + '-dars  id ' + r.id + '  ' + r.ar + '  «' + u + '»  →  ' + tr);
});
out.forEach(x => console.log(x));
console.log(out.length ? 'BELGISIZ: ' + out.length + ' karta (karta-gap.json ga tarjima yozing)' : 'BELGISIZ: 0');
process.exit(out.length ? 1 : 0);
