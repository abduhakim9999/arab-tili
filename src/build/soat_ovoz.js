/* «Соат» бўлими овози (08.12.2026; docs/texnik/27-soat.md). Репо илдизидан:
   node src/build/soat_ovoz.js tts   → align/tts/soat_<md5>.txt (Hamed, edge-tts; GitHub tts.yml ясайди → align/out/soat_<md5>.mp3)
   node src/build/soat_ovoz.js yig   → soat/<md5>.mp3 (жимлик кесилади, −18 LUFS, моно) + soat-data.js даги OV (матн → файл)
   Овоз — ar-SA-HamedNeural (Таркиб овози, бепул); гап охирида вақф (tkbuild.py waqf қоидаси). */
const fs = require('fs'), path = require('path'), crypto = require('crypto'), cp = require('child_process');
const ROOT = path.resolve(__dirname, '..', '..');
const S = require(path.join(ROOT, 'soat-data.js')).SOAT;
const VOICE = 'ar-SA-HamedNeural|-10%';

function royxat() {
  const T = new Set(), add = t => { if (t && !/ ج /.test(t)) T.add(t); };
  S.D.forEach(d => d.K.forEach(k => { if (Array.isArray(k.x)) k.x.forEach(x => add(x[0])); }));
  for (let s = 1; s <= 12; s++) {
    add(S.vaqt(s, 0).ar); add(S.vaqt(s, 0, { t: 1 }).ar);
    [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55].forEach(d => add(S.vaqt(s, d).ar));
  }
  for (let h = 0; h < 24; h++) { const q = S.qismi(h), s = h % 12 || 12; add(S.vaqt(s, 0, { q: q[0] }).ar); if (q[1] >= 0) add(S.vaqt(s, 0, { q: q[1] }).ar); }
  S.RAQ.forEach(a => add(S.vaqt(a[0], a[1], { raq: 1 }).ar));
  S.MUD.forEach(m => add(m[0]));
  S.KUN.forEach(k => add(k[0])); S.SUH.forEach(k => add(k[1])); S.NAMOZ.forEach(n => { add(n[0]); add(n[5]); });
  S.QISM.forEach(q => add(q[0]));
  return [...T];
}
const H = 'ًٌٍَُِْ';
function waqf(t) {                                   /* tkbuild.py waqf + tanvin fatha → «َا» */
  t = t.trim(); let end = '';
  const m = t.match(/[\s.:،,؛;؟?!…]+$/);
  if (m) { end = /[؟?]/.test(m[0]) ? '؟' : ''; t = t.slice(0, m.index); }
  const w = t.split(' '); let x = w[w.length - 1];
  if (/ًا$/.test(x)) x = x.replace(/ًا$/, 'َا');
  else if (/[^ة]ً$/.test(x)) x = x.replace(/ً$/, 'َا');
  else {
    const sh = /ّ[ًٌٍَُِْ]*$/.test(x);
    x = x.replace(/[ًٌٍَُِّْ]+$/, '') + (sh ? 'ّ' : '');
    if (x.endsWith('ة')) x = x.slice(0, -1) + 'هْ';
    else if (!/[اىوي]$/.test(x)) x += 'ْ';
  }
  w[w.length - 1] = x;
  return w.join(' ') + end;
}
const id = t => crypto.createHash('md5').update(t).digest('hex').slice(0, 10);

const cmd = process.argv[2];
const L = royxat();
if (cmd === 'tts') {
  const dir = path.join(ROOT, 'align/tts'); fs.mkdirSync(dir, { recursive: true });
  let n = 0;
  L.forEach(t => { const f = path.join(dir, 'soat_' + id(t) + '.txt'); if (!fs.existsSync(path.join(ROOT, 'soat', id(t) + '.mp3'))) { fs.writeFileSync(f, VOICE + '\n' + waqf(t)); n++; } });
  console.log(L.length, 'матн,', n, 'та янги → align/tts');
} else if (cmd === 'yig') {
  const out = path.join(ROOT, 'soat'); fs.mkdirSync(out, { recursive: true });
  const OV = {}; let yoq = 0;
  L.forEach(t => {
    const k = id(t), dst = path.join(out, k + '.mp3'), src = path.join(ROOT, 'align/out/soat_' + k + '.mp3');
    if (!fs.existsSync(dst)) {
      if (!fs.existsSync(src) || fs.statSync(src).size < 1000) { yoq++; console.log('yo`q:', t); return; }
      cp.execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', src, '-af',
        'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.1,areverse,loudnorm=I=-18:TP=-1.5:LRA=11',
        '-ar', '24000', '-ac', '1', '-b:a', '48k', dst]);
    }
    OV[t] = k;
  });
  const f = path.join(ROOT, 'soat-data.js');
  let s = fs.readFileSync(f, 'utf8');
  s = s.replace(/OV: \{[^\n]*?\}(?= \};\n)/, 'OV: ' + JSON.stringify(OV));
  fs.writeFileSync(f, s);
  console.log(Object.keys(OV).length, 'овоз;', yoq, 'йўқ');
} else if (cmd === 'waqf') {
  L.slice(0, +process.argv[3] || 20).forEach(t => console.log(waqf(t)));
} else console.log(L.length, 'матн');
