/* 모집안내: 필터 칩 선택 상태 전환 */
(function () {
  'use strict';
  document.querySelectorAll('.recruit-filter__group').forEach(function (group) {
    var btns = group.querySelectorAll('button');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        btns.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', String(on));
        });
      });
    });
  });
})();
