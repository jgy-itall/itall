/* 메인: 핫 클립 탭 인디케이터 · 목록 선택 · 스크롤 그라데이션 */
(function () {
  'use strict';
  document.querySelectorAll('.seg').forEach(function (seg) {
    var ind = seg.querySelector('.seg__ind');
    var tabs = seg.querySelectorAll('button');
    function move(btn) {
      ind.style.width = btn.offsetWidth + 'px';
      ind.style.transform = 'translateX(' + (btn.offsetLeft - 6) + 'px)';
    }
    tabs.forEach(function (b) {
      b.addEventListener('click', function () {
        tabs.forEach(function (t) { t.setAttribute('aria-selected', String(t === b)); });
        move(b);
      });
    });
    var cur = seg.querySelector('[aria-selected="true"]') || tabs[0];
    move(cur);
    window.addEventListener('resize', function () { move(seg.querySelector('[aria-selected="true"]')); });
    if (document.fonts) document.fonts.ready.then(function () { move(seg.querySelector('[aria-selected="true"]')); });
  });

  var main = document.querySelector('.clip-main');
  document.querySelectorAll('.clip-item a').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      document.querySelectorAll('.clip-item').forEach(function (li) { li.classList.remove('is-active'); });
      a.parentElement.classList.add('is-active');
      if (main) {
        var src = a.querySelector('img.t').getAttribute('src');
        main.querySelector('img.t').setAttribute('src', src.replace(/clip_0[1-5]/, function (m) { return m; }));
        main.querySelector('.clip-main__name').textContent = a.querySelector('.clip-item__name').textContent;
      }
    });
  });

  document.querySelectorAll('.clip-list').forEach(function (box) {
    var sc = box.querySelector('.clip-list__scroll');
    function chk() { box.classList.toggle('is-end', sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 2); }
    sc.addEventListener('scroll', chk, { passive: true });
    chk();
  });
})();
