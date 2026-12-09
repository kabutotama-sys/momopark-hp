/* 確認ページ専用：活動紹介の横送り（スワイプ・矢印・ページ点・キーボード） */
(function () {
  'use strict';
  document.querySelectorAll('[data-carousel]').forEach(function (root) {
    var track = root.querySelector('[data-track]');
    var prev = root.querySelector('[data-prev]');
    var next = root.querySelector('[data-next]');
    var dots = Array.prototype.slice.call(root.querySelectorAll('.lw-dot'));
    var cards = Array.prototype.slice.call(track.children);
    if (!track || !cards.length) return;

    function current() {
      var left = track.scrollLeft, best = 0, d = Infinity;
      cards.forEach(function (c, i) {
        var dist = Math.abs(c.offsetLeft - track.offsetLeft - left);
        if (dist < d) { d = dist; best = i; }
      });
      return best;
    }
    function go(i) {
      i = Math.max(0, Math.min(cards.length - 1, i));
      track.scrollTo({ left: cards[i].offsetLeft - track.offsetLeft });
    }
    function update() {
      var max = track.scrollWidth - track.clientWidth - 2;
      var i = (max > 0 && track.scrollLeft >= max) ? cards.length - 1 : current();
      dots.forEach(function (b, n) { if (n === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft >= max;
    }
    if (prev) prev.addEventListener('click', function () { go(current() - 1); });
    if (next) next.addEventListener('click', function () { go(current() + 1); });
    dots.forEach(function (b, n) { b.addEventListener('click', function () { go(n); }); });
    track.addEventListener('keydown', function (e) {
      if (track.scrollWidth <= track.clientWidth) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); go(current() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(current() - 1); }
    });
    var t;
    track.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(update, 60); }, { passive: true });
    window.addEventListener('resize', update);
    update();
  });

  /* 追従ヘッダーの実高さを見出しへの移動位置に反映 */
  var header = document.querySelector('.mp-header');
  function setOffset() {
    if (header) document.documentElement.style.setProperty('--lw-header', (header.offsetHeight + 12) + 'px');
  }
  setOffset();
  window.addEventListener('resize', setOffset);
})();
