/* 2026학년도 수능 만점자 인터뷰 랜딩 (보라 톤)
   문구는 Figma 시안(6216:12002) 그대로.
   {{ }} = 강조(보라·굵게) / 빈 줄 = 문단 나눔 / 마침표·물음표 뒤 줄바꿈 = 줄 나눔 / 그 밖의 줄바꿈 = 띄어쓰기 */
(function () {
  /* ── 아코디언 열 때 위치 보정 (운영 페이지 itall.com/glory_honor/perfect-story/2027 과 같은 방식) ──
        위에 열려 있던 문항이 닫히면서 새로 연 문항 머리가 화면 위(GNB·상단 고정 탭 뒤)로 밀려 올라가는 경우에만,
        그 머리가 GNB(+고정 탭) 아래 16px 에 오도록 부드럽게 스크롤. 600ms 뒤 한 번 더 맞추고, 그 사이 휠·터치·키 입력이 있으면 멈춤 */
  var accAnchorStop = null;
  var accTopOffset = function () {
    var head = document.querySelector('.site-head');
    var tabs = document.querySelector('[data-stabs-fixed]');
    var tabsOn = tabs && document.documentElement.classList.contains('is-two');
    return (head ? head.offsetHeight : 0) + (tabsOn ? 16 + tabs.offsetHeight : 0) + 16;
  };
  var accAnchor = function (item, headSel) {
    if (accAnchorStop) accAnchorStop();
    var prev = [].find.call(item.parentElement.children, function (el) { return el !== item && el.classList.contains('is-open'); });
    var above = prev && (prev.compareDocumentPosition(item) & Node.DOCUMENT_POSITION_FOLLOWING);
    var shrink = above ? prev.offsetHeight - prev.querySelector(headSel).offsetHeight : 0;
    var g = item.getBoundingClientRect().top - shrink - accTopOffset();
    if (g >= 0) return;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var behavior = reduce ? 'auto' : 'smooth';
    var evs = ['wheel', 'touchstart', 'keydown'];
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      window.scrollTo({ top: window.scrollY + g, behavior: behavior });
      var timer;
      var stop = function () { clearTimeout(timer); evs.forEach(function (ev) { window.removeEventListener(ev, stop); }); if (accAnchorStop === stop) accAnchorStop = null; };
      timer = setTimeout(function () {
        stop();
        if (!item.isConnected || !item.classList.contains('is-open')) return;
        var d = item.getBoundingClientRect().top - accTopOffset();
        if (Math.abs(d) > 5) window.scrollTo({ top: window.scrollY + d, behavior: behavior });
      }, 600);
      evs.forEach(function (ev) { window.addEventListener(ev, stop, { passive: true }); });
      accAnchorStop = stop;
    }); });
  };
  'use strict';

  var QA = [
    { q: '자연계 백분위 만점 전국 수석이 된 소감과 앞으로의 진로계획이 궁금합니다.',
      a: '현역 때는 6월, 9월 모의고사에 비해 수능 성적이 만족스럽지 않아 재수를 선택했고, 올해도 작년처럼 실수가\n많을까봐 걱정이 컸습니다.\n하지만 올해 수능에서는 열심히 노력한 만큼 좋은 결과가 나와서 뿌듯합니다. 아직까지 실감은 나지 않지만,\n1년 동안 응원해 주신 가족과 친구들, 주변 분들께 정말 감사한 마음이 큽니다.\n\n앞으로는 서울권 의대를 목표로 진로를 준비할 계획입니다.\n오래전부터 의사를 꿈꿔왔고, 이번 수험 생활을 통해 그 꿈에 한 걸음 더 가까워졌다고 느낍니다.' },
    { q: '표준점수 427점이라는 높은 성적을 받게 된 본인만의 공부 비결은 무엇인가요?',
      a: '{{작년 수능을 복기하면서 제 약점과 실수했던 부분을 하나하나 찾아내는 데 집중했습니다.}}\n이후 모의고사나 시험을 볼 때마다 같은 실수를 반복하지 않으려고 의식적으로 점검했고, 모르는 내용이 나오면\n그냥 넘기지 않고 완벽히 이해하고 넘어가려 노력했습니다. 이런 과정이 쌓여 점수로 이어졌다고 생각합니다.' },
    { q: '성적 정체나 슬럼프는 어떻게 극복했나요?',
      a: '공부하다 보면 성적이 정체되거나 오히려 떨어지는 시기도 있었고, 같은 실수를 반복하면서 의욕이 사라질 때도\n있었습니다.\n\n그럴수록 흐트러지지 않으려고 {{평소 루틴을 그대로 유지했습니다.}} 정말 힘들 때는 친구들과 축구를 하거나\n게임을\n하면서 잠깐씩 스트레스를 풀었고, 덕분에 슬럼프를 길게 끌지 않을 수 있었습니다.' },
    { q: '현역 때와 재수 때의 공부 방식에서 가장 크게 달라진 점은 무엇인가요?',
      a: '현역 때는 학교 수업과 일정 때문에 자습시간을 충분히 확보하기 어려웠습니다.\n{{재수를 하면서는 하루 일정이 공부 중심으로 설계되어 있어 공부 시간 자체가 크게 늘었고,\n풀 모의고사 연습도 훨씬 많이 할 수 있어}} 실력 향상에 도움이 되었습니다.' },
    { q: '독학재수학원 중에서 잇올을 선택한 이유는 무엇이었나요?',
      a: '우선 집과 가까웠습니다. 또 이전 겨울방학 때 잠깐 다녀본 경험이 있는데\n시설도 깔끔했고 출석 관리와 졸음 관리를 철저하게 이루어졌던 점이 인상깊어 선택하게 됐습니다.\n\n무엇보다 혼자 공부하는 게 잘 맞는 편인데, {{자습시간을 충분히 확보}}할 수 있는 잇올의 환경이 제 공부 스타일과\n잘\n맞았습니다.' },
    { q: '잇올에서 가장 도움이 되었던 부분은 무엇인가요?',
      a: '{{시간 관리와 지각 관리}}가 가장 도움이 됐습니다. {{엄격한 관리 덕분에 자기주도 학습 시간이 많이 확보됐고,\n정해진 시간표에 맞춰 학습 계획을 세우기도 수월}}했습니다.\n\n{{깔끔한 시설과 백색소음 환경도 집중에 도움}}이 됐고, {{‘잇올 팔레트’를 통해 대형 학원 오프라인 자료를 구매할 수\n있어 시간을 절약}}할 수 있었습니다.\n\n{{매달 진행되는 잇올 공식 모의고사를 통해 제 위치를 파악하고 실력을 점검할 수 있었던 것도 큰 장점}}이었습니다.' },
    { q: '잇올의 관리 시스템 중 성적 유지와 향상에 가장 크게 작용한 요소는 무엇이었나요?',
      a: '가장 도움이 됐던 부분은 {{체계적인 시간표와 엄격한 시간 관리}}였습니다.\n하루 공부 시간을 안정적으로 확보할 수 있었고, 공부 계획을 세우고 지키는 데 큰 도움이 됐습니다.\n\n특히 잇올의 {{실전 바이오리듬 시간표에 맞춰 실전 모의고사를 반복 연습하면서\n그 과정에서 집중력이 많이 길러졌고, 수능 당일에도 긴 시간동안 흔들림 없이 몰입할 수 있었던 것 같습니다.}}' },
    { q: '잇올의 장학 제도는 수험생활에 어떤 영향을 주었나요?',
      a: '재수를 결심하면서 비용적인 부담에 대한 걱정도 있었는데, 장학 제도를 알게 되면서 마음이 한결 편해졌습니다.\n\n{{잇올 장학혜택 유지를 위해 6월, 9월 평가원 모의고사 성적을 기준으로 승강심사를 통과해야 한다는 점이,\n공부에 대한 분명한 목표와 동기부여로 작용했습니다.}}\n잇올 장학혜택 덕분에 재수에 대한 부담을 덜 수 있었고,\n승강심사 제도 덕분에 매 시험마다 긴장감을 유지하며 꾸준히 공부할 수 있었던 것 같습니다.' },
    { q: '재수를 고민하거나, 잇올 장학 혜택에 관심 있는 학생들에게 해주고 싶은 말이 있다면?',
      a: '저를 포함한 제 주변 정말 많은 친구들이 재수를 하였습니다. 다들 재수를 하면 공부시간은 늘어나기 때문에\n실력은\n향상된다고 합니다.\n\n하지만 수능이라는 시험이 실력만으로 성적이 나오는 것이 아니라 그날의 컨디션, 운 등 여러 요소들이 많이\n작용하기 때문에 성적이 잘 나온다는 보장은 없다고 말합니다. {{따라서 수능장에서의 최악의 상황을 가정하며\n많은\n실전 연습을 하는 것이 중요하다고 생각합니다.}}\n저는 재수를 할 때 {{꾸준하게 공부하는 게 가장 중요하다}}고 생각합니다.\n{{노력은 배신하지 않는다 라는 말을 믿고 끝까지 열심히 노력하시면}} 모두 좋은 결과 얻을 수 있을 것이라고\n생각합니다.' },
    { q: '잇올에서의 1년을 한 문장으로 정리한다면?',
      a: '{{잇올 시간표에 맞춰 흔들림 없이 공부에만 몰입할 수 있었던 시간}}' }
  ];

  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  /* 줄바꿈 정리: 문장이 끝난 자리(. ? !)의 줄바꿈만 살리고, 시안 폭에 맞춘 줄바꿈은 띄어쓰기로 */
  function lines(s) {
    return s.replace(/([^.?!}])\n/g, '$1 ').replace(/([.?!])\n/g, '$1\v').replace(/\}\}\n/g, '}}\v');
  }
  function rich(s) {
    return esc(lines(s)).replace(/\{\{([\s\S]+?)\}\}/g, '<strong>$1</strong>').replace(/\v/g, '<br>');
  }
  function bodyHTML(a) {
    return a.split('\n\n').map(function (p) { return '<p>' + rich(p) + '</p>'; }).join('');
  }

  /* ── 아코디언: 첫 문항만 펼침, 한 번에 하나만 펼침 ── */
  var qa = document.getElementById('qa');
  if (qa) {
    qa.innerHTML = QA.map(function (item, i) {
      var open = i === 0;   /* 운영 페이지와 같게 첫 문항만 펼침 */
      return '<div class="qa__item' + (open ? ' is-open' : '') + '">' +
        '<h3 class="qa__h"><button class="qa__head" type="button" aria-expanded="' + open + '" aria-controls="qa-panel-' + i + '" id="qa-head-' + i + '">' +
          '<span class="qa__num">Q' + (i + 1) + '</span>' +
          '<span class="qa__q">' + esc(item.q) + '</span>' +
          '<img class="qa__chev" src="assets/ic_chevron_down_28.svg" width="28" height="28" alt="" aria-hidden="true">' +
        '</button></h3>' +
        '<div class="qa__panel" id="qa-panel-' + i + '" role="region" aria-labelledby="qa-head-' + i + '"' + (open ? '' : ' inert') + '>' +
          '<div class="qa__clip"><div class="qa__body">' + bodyHTML(item.a) + '</div></div>' +
        '</div></div>';
    }).join('');

    var setOpen = function (item, open) {
      item.classList.toggle('is-open', open);
      item.querySelector('.qa__head').setAttribute('aria-expanded', String(open));
      item.querySelector('.qa__panel').toggleAttribute('inert', !open);
    };
    qa.addEventListener('click', function (e) {
      var head = e.target.closest('.qa__head');
      if (!head) return;
      var item = head.closest('.qa__item');
      var willOpen = !item.classList.contains('is-open');
      if (willOpen) accAnchor(item, '.qa__head');
      qa.querySelectorAll('.qa__item.is-open').forEach(function (el) { setOpen(el, false); });
      if (willOpen) setOpen(item, true);
    });
  }

  /* ── 인터뷰 영상: 썸네일 클릭 시 그 자리에서 유튜브 재생 (자동 재생 안 함) ── */
  var vbtn = document.querySelector('[data-video]');
  if (vbtn) {
    vbtn.addEventListener('click', function (e) {
      e.preventDefault();
      var wrap = document.createElement('div');
      wrap.className = 'p26-video__frame';
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + vbtn.getAttribute('data-video') + '?playsinline=1&rel=0&autoplay=1';   /* 운영 페이지와 같은 주소 */
      f.title = '박정재 학생 인터뷰 영상';
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      f.allowFullscreen = true;
      wrap.appendChild(f);
      vbtn.replaceWith(wrap);
    });
  }

  /* ── 학년도 드롭다운: 버튼 아래로 겹쳐 열림, 바깥 클릭 / Esc 로 닫힘 ── */
  var year = document.querySelector('[data-year]');
  if (year) {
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
    yearMenu.querySelector('[aria-current="page"]').addEventListener('click', function (e) { e.preventDefault(); setYear(false); });
  }
})();
