/* Fe'lning «Сарф» havolasi 27.12.2026 dan shu yerda emas — so'z oynasidagi «Тури ›» kartasida (tarkib3.js felK, data/soz-kitob.json). */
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
