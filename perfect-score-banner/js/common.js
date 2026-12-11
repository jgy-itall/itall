/* 공통: 리모컨 파라미터 반영 · 플로팅 닫기 · 세로 롤링 */
(function () {
  'use strict';
  var root = document.documentElement;
  var q = new URLSearchParams(location.search);
  var v = q.get('v'); if (v === 'a' || v === 'b') root.setAttribute('data-variant', v);
  var c = q.get('c'); if (c === '1' || c === '2') root.setAttribute('data-count', c);

  // 리모컨(부모 창)에서 새로고침 없이 바꾸기
  window.addEventListener('message', function (e) {
    var d = e.data || {};
    if (d.type !== 'itall-remote') return;
    if (d.v) root.setAttribute('data-variant', d.v);
    if (d.c) root.setAttribute('data-count', d.c);
    // 좌측 플로팅: 리모컨에서 '좌측 플로팅'을 누르면 닫았던 배너를 다시 보여 줌
    if (d.v === 'b') {
      var fc = document.getElementById('floatCard');
      if (fc) fc.classList.remove('is-closed');
    }
  });

  // 좌측 플로팅 닫기
  document.querySelectorAll('[data-close]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var t = document.getElementById(btn.getAttribute('data-close'));
      if (t) t.classList.add('is-closed');
    });
  });

  // 아래 → 위 세로 롤링: [data-roll] > .roll__track > .roll__item
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-roll]').forEach(function (box) {
    var track = box.querySelector('.roll__track');
    var items = track ? track.children : [];
    if (items.length < 2) return;
    var delay = parseInt(box.getAttribute('data-roll'), 10) || 3500;
    var down = box.getAttribute('data-dir') === 'down'; // 위 → 아래
    var speed = parseInt(box.getAttribute('data-speed'), 10) || 600; // 넘어가는 시간(ms)
    var first = items[0];
    // 끝없이 이어지도록 첫 항목 복제
    var clone = first.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.querySelectorAll('a,button').forEach(function (el) { el.tabIndex = -1; });
    if (down) {
      // 순서를 뒤집어 첫 항목이 맨 아래에 오게 하고, 맨 위에 복제본
      Array.prototype.slice.call(items).reverse().forEach(function (it) { track.appendChild(it); });
      track.insertBefore(clone, track.firstChild);
    } else {
      track.appendChild(clone);
    }
    var total = track.children.length; // 복제 포함
    var idx = down ? total - 1 : 0, timer = null, paused = false;
    var pauseBtn = box.querySelector('.roll__pause');

    function h() { return box.clientHeight; }
    function go(i, animate) {
      track.style.transition = animate ? 'transform ' + speed + 'ms cubic-bezier(.65,0,.35,1)' : 'none';
      track.style.transform = 'translateY(' + (-i * h()) + 'px)';
    }
    function next() {
      if (down) {
        idx--;
        go(idx, true);
        if (idx === 0) setTimeout(function () { idx = total - 1; go(idx, false); }, speed + 50);
        return;
      }
      idx++;
      go(idx, true);
      if (idx === total - 1) {
        setTimeout(function () { idx = 0; go(0, false); }, speed + 50);
      }
    }
    go(idx, false);
    function start() { stop(); if (!paused && !reduce) timer = setInterval(next, delay); }
    function stop() { if (timer) clearInterval(timer); timer = null; }

    box.addEventListener('focusin', stop);
    box.addEventListener('focusout', start);
    window.addEventListener('resize', function () { go(idx, false); });
    if (pauseBtn) {
      pauseBtn.addEventListener('click', function () {
        paused = !paused;
        pauseBtn.setAttribute('aria-pressed', String(paused));
        pauseBtn.setAttribute('aria-label', paused ? '롤링 재생' : '롤링 일시정지');
        paused ? stop() : start();
      });
    }
    if (reduce && pauseBtn) pauseBtn.hidden = true;
    start();
  });
  // 상단 띠배너: 문구와 메달 이미지가 겹치면 이미지 숨김
  function fitStripArt() {
    document.querySelectorAll('.strip--a').forEach(function (strip) {
      var art = strip.querySelector('.strip-a__art');
      if (!art) return;
      var textRight = 0;
      strip.querySelectorAll('.strip__title, .strip__note').forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.width) textRight = Math.max(textRight, r.right);
      });
      var a = art.getBoundingClientRect();
      if (!a.width) return;
      var artLeft = a.right;
      Array.prototype.forEach.call(art.children, function (el) {
        artLeft = Math.min(artLeft, Math.max(a.left, el.getBoundingClientRect().left));
      });
      strip.classList.toggle('is-art-hidden', textRight - 4 > artLeft); // 4px 이내 맞닿음은 허용
    });
  }
  fitStripArt();
  window.addEventListener('resize', fitStripArt);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitStripArt);
})();
