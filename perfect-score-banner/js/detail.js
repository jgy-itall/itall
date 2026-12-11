/* 상세 페이지: 가로 캐러셀(합격 후기 · 시설 사진) 내비 + 인덱스 */
(function () {
  'use strict';
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  document.querySelectorAll('[data-slider]').forEach(function (box) {
    var track = box.querySelector('[data-slider-track]');
    if (!track) return;
    var items = track.children;
    var prev = box.querySelector('[data-slider-prev]');
    var next = box.querySelector('[data-slider-next]');
    var cur = box.querySelector('[data-slider-cur]');
    var total = box.querySelector('[data-slider-total]');
    if (total) total.textContent = pad(items.length);

    function step() {
      if (items.length < 2) return track.clientWidth;
      return items[1].offsetLeft - items[0].offsetLeft;
    }
    function index() { return Math.round(track.scrollLeft / step()); }
    function update() {
      var i = index();
      var max = track.scrollWidth - track.clientWidth - 2;
      if (cur) cur.textContent = pad(Math.min(i + 1, items.length));
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft >= max;
    }
    function go(dir) {
      var i = Math.max(0, Math.min(items.length - 1, index() + dir));
      track.scrollTo({ left: items[i].offsetLeft - items[0].offsetLeft });
    }
    if (prev) prev.addEventListener('click', function () { go(-1); });
    if (next) next.addEventListener('click', function () { go(1); });
    var raf = 0;
    track.addEventListener('scroll', function () {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  });
})();
