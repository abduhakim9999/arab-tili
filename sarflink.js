/* Dars sahifasi: fe'l tarkibi ochilganda «Сарф» jadvaliga havola qo'shadi */
(function () {
  var IDX = null, sb = document.getElementById('sb');
  if (!sb || !window.MutationObserver) return;
  function bare(s) { return String(s).replace(/[ً-ْٰـ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').trim(); }
  function find(w) {
    var b = bare(w), c = [b];
    /* old qo'shimchalar (و، ف) va kishilik olmoshlari (ها، ه، هم …) olib tashlanib ham qidiriladi */
    [b].concat(/^[وف]/.test(b) ? [b.slice(1)] : []).forEach(function (x) {
      c.push(x);
      ['هما', 'هم', 'هن', 'ها', 'ه', 'كما', 'كم', 'كن', 'ك', 'ني', 'نا'].forEach(function (s) { if (x.length > s.length + 2 && x.slice(-s.length) == s) c.push(x.slice(0, -s.length)); });
    });
    for (var i = 0; i < c.length; i++) if (IDX[c[i]]) return IDX[c[i]];
    return null;
  }
  function add() {
    if (!IDX || sb.querySelector('.srfl')) return;
    var big = sb.querySelector('.big'); if (!big) return;
    var id = find(big.textContent); if (!id) return;
    var a = document.createElement('a');
    a.className = 'srfl'; a.href = 'sarf.html#' + id; a.textContent = '📘 Сарф: тўлиқ тусланиши ›';
    a.style.cssText = 'display:block;margin:10px 0 4px;padding:10px 12px;border-radius:12px;background:rgba(194,65,12,.10);color:#c2410c;font-weight:700;text-decoration:none;text-align:center';
    var x = sb.querySelector('button.x'); sb.insertBefore(a, x || null);
  }
  new MutationObserver(function () { if (IDX) add(); else load(); }).observe(sb, { childList: true });
  var ld = false;
  function load() { if (ld) return; ld = true; fetch('sarf-idx.json').then(function (r) { return r.json(); }).then(function (j) { IDX = j; add(); }).catch(function () {}); }
})();

/* «Соат» бўлимига ҳавола (08.12.2026; docs/texnik/27-soat.md): 14-дарс (тўлиқ соатлар) ва 15-дарс (куннинг қисмлари) матни остида */
(function () {
  var m = location.pathname.match(/(?:^|\/)(?:ru)?(14|15)\.html$/); if (!m) return;
  function qoy() {
    var tx = document.getElementById('tx'); if (!tx || document.getElementById('soatl')) return;
    var ru = window.TIL === 'ru', a = document.createElement('a');
    a.id = 'soatl'; a.href = 'soat.html#d' + (m[1] === '14' ? 1 : 2);
    a.innerHTML = '<span style="font-size:26px">🕐</span><span style="flex:1"><b style="display:block">' + (ru ? 'Часы по-арабски' : 'Соатни ўрганиш') + '</b><small style="opacity:.8">' +
      (ru ? (m[1] === '14' ? 'Полные часы · упражнения' : 'Части суток · упражнения') : (m[1] === '14' ? 'Тўлиқ соатлар · машқ' : 'Куннинг қисмлари · машқ')) + '</small></span><span style="font-size:22px">›</span>';
    a.style.cssText = 'display:flex;align-items:center;gap:12px;margin:16px 0 4px;padding:12px 14px;border-radius:14px;background:rgba(184,110,0,.10);color:#8A5200;text-decoration:none;line-height:1.35';
    tx.parentNode.insertBefore(a, tx.nextSibling);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', qoy); else qoy();
})();
