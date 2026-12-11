/* 2027학년도 수능 만점자 배출 안내 랜딩 — 학년도 드롭다운 (현재 학년도만 노출, 다른 사이트로 이동하지 않음) */
(function () {
  'use strict';

  /* ── 학년도 드롭다운: 버튼 아래로 겹쳐 열림, 바깥 클릭 / Esc 로 닫힘 ── */
  var year = document.querySelector('[data-year]');
  if (!year) return;
  var yearBtn = year.querySelector('.year__btn');
  var yearMenu = year.querySelector('.year__menu');
  var setYear = function (open) {
    yearBtn.setAttribute('aria-expanded', String(open));
    if (open) {
      yearMenu.hidden = false;
      requestAnimationFrame(function () { yearMenu.classList.add('is-open'); });
    } else {
      yearMenu.classList.remove('is-open');
      setTimeout(function () { if (yearBtn.getAttribute('aria-expanded') === 'false') yearMenu.hidden = true; }, 200);
    }
  };
  yearBtn.addEventListener('click', function () { setYear(yearBtn.getAttribute('aria-expanded') !== 'true'); });
  document.addEventListener('click', function (e) { if (!year.contains(e.target)) setYear(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && yearBtn.getAttribute('aria-expanded') === 'true') { setYear(false); yearBtn.focus(); }
  });
  /* 현재 학년도 항목: 페이지 이동 없이 목록만 닫음 */
  yearMenu.querySelector('[aria-current="page"]').addEventListener('click', function (e) { e.preventDefault(); setYear(false); });
})();
