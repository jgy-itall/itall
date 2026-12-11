/* 리모컨: 페이지 · 화면 크기 · 메인 배너 안 · 만점자 문구 */
(function () {
  'use strict';
  var PAGES = { main: 'main.html', recruit: 'recruit.html', detail: 'detail.html' };
  var state = { page: 'main', device: 'pc', v: 'a', c: '2' };
  var view = document.getElementById('view');
  var stage = document.querySelector('.stage');
  var remote = document.getElementById('remote');

  // 해시에서 상태 읽기 (#page=main&device=pc&v=a&c=2)
  new URLSearchParams(location.hash.slice(1)).forEach(function (val, key) {
    if (key in state) state[key] = val;
  });
  state.v = 'a'; // 좌측 플로팅 안은 시안에서 빠져 상단 띠배너로 고정
  state.c = '2'; // 1명 문구는 예시에서 제외 (2명 고정)

  // 매번 새로 받아 오도록 시각값을 붙임 (브라우저에 저장된 예전 페이지가 보이지 않게)
  function src() { return PAGES[state.page] + '?v=' + state.v + '&c=' + state.c + '&t=' + Date.now(); }
  function saveHash() {
    history.replaceState(null, '', '#' + new URLSearchParams(state).toString());
  }
  function sync() {
    document.querySelectorAll('.seg').forEach(function (seg) {
      var key = seg.getAttribute('data-key');
      var btns = seg.querySelectorAll('button');
      var cur = null;
      btns.forEach(function (b) {
        var on = b.getAttribute('data-val') === state[key];
        b.setAttribute('aria-pressed', String(on));
        if (on) cur = b;
      });
      var ind = seg.querySelector('.seg__ind');
      if (cur) { ind.style.width = cur.offsetWidth + 'px'; ind.style.transform = 'translateX(' + (cur.offsetLeft - 3) + 'px)'; }
    });
    document.querySelectorAll('[data-only]').forEach(function (g) {
      g.classList.toggle('is-off', g.getAttribute('data-only') !== state.page);
    });
    stage.setAttribute('data-device', state.device);
    saveHash();
  }
  function send() {
    try { view.contentWindow.postMessage({ type: 'itall-remote', v: state.v, c: state.c }, '*'); } catch (e) {}
  }

  document.querySelectorAll('.seg').forEach(function (seg) {
    var key = seg.getAttribute('data-key');
    seg.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var val = b.getAttribute('data-val');
      if (state[key] === val) {
        if (key === 'v') send(); // 같은 안을 다시 눌러도 닫힌 플로팅을 다시 열기
        return;
      }
      state[key] = val;
      if (key === 'page') view.setAttribute('src', src());
      else if (key === 'v' || key === 'c') send();
      sync();
    });
  });

  view.addEventListener('load', send);
  remote.querySelector('.remote__fold').addEventListener('click', function () {
    var folded = remote.classList.toggle('is-folded');
    this.setAttribute('aria-expanded', String(!folded));
    this.setAttribute('aria-label', folded ? '리모컨 펼치기' : '리모컨 접기');
  });
  window.addEventListener('resize', sync);

  view.setAttribute('src', src());
  sync();
  if (document.fonts) document.fonts.ready.then(sync);
})();
