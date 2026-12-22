(function(){
'use strict';
var DAY=864e5, OPEN0=Date.parse('2027-01-04T00:00:00+09:00'), OPEN=OPEN0+14*36e5, END=OPEN0+14*DAY;
var URL_APP='https://leagueofteachers.com/app', URL_NOTICE='https://leagueofteachers.com/cs/notices';
var H='홈 화면에서 {질문하기 누르기}', W='제목·질문 {내용을 쓰고 등록하기}', W2='질문 {내용을 쓰고 등록하기}';
/* 14일치 미션: [제목, 설명, 순서 3개, 달력 표기] */
var M=[
[['가입하고 첫 질문','티처스리그에 가입하고 궁금한 문제를 처음으로 올려 보세요. 과목은 자유예요.',['티처스리그에 {가입하기}',H,W],'가입하고\n첫 질문']],
[['국어 질문 1개','읽다가 막힌 지문이나 헷갈리는 선지를 골라 질문해 보세요. 과목은 국어로 선택해요.',[H,'과목에서 {국어 고르기}',W]]],
[['수학 질문 1개','풀다가 멈춘 수학 문제를 그대로 올려 질문해 보세요. 과목은 수학으로 선택해요.',[H,'과목에서 {수학 고르기}',W]]],
[['영어 질문 1개','해석이 안 되는 문장이나 헷갈리는 문법을 질문해 보세요. 과목은 영어로 선택해요.',[H,'과목에서 {영어 고르기}',W]]],
[['탐구 질문 1개','탐구 과목에서 막힌 개념이나 문제를 질문해 보세요. 과목은 사회나 과학으로 선택해요.',[H,'과목에서 {사회나 과학 고르기}',W]]],
[['[오답] 질문','제목에 [오답]을 넣고 틀린 문제를 왜 틀렸는지 물어보세요.',[H,'제목 맨 앞에 {[오답] 쓰기}',W2]],['티처 지정 질문','티처에게 질문하기로 원하는 티처를 지정해 질문해 보세요. 지정 질문은 포인트가 더 들어요.',['리그 탭에서 {티처 프로필 열기}','티처에게 {질문하기 누르기}',W]]],
[['[약점] 질문','제목에 [약점]을 넣고 가장 약한 과목을 어떻게 채울지 물어보세요.',[H,'제목 맨 앞에 {[약점] 쓰기}',W2]],['[막힌문제] 질문','제목에 [막힌문제]를 넣고 혼자서는 풀지 못한 문제를 올려 보세요.',[H,'제목 맨 앞에 {[막힌문제] 쓰기}',W2]]],
[['세부 과목 골라 질문','과목에 이어 세부 과목까지 골라 질문해 보세요. 질문이 더 또렷해져요.',[H,'과목과 {세부 과목 고르기}',W],'세부 과목\n골라 질문']],
[['개념 질문','헷갈리는 개념 하나를 골라 난이도 개념으로 질문해 보세요.',[H,'난이도에서 {개념 고르기}',W]]],
[['유형 질문','자주 틀리는 유형의 문제를 난이도 유형으로 질문해 보세요.',[H,'난이도에서 {유형 고르기}',W]],['준킬러·킬러 질문','끝까지 풀리지 않던 문제를 난이도 준킬러나 킬러로 질문해 보세요.',[H,'난이도에서 {준킬러나 킬러 고르기}',W]]],
[['심화 질문','한 단계 어려운 문제에 도전하고 난이도 심화로 질문해 보세요.',[H,'난이도에서 {심화 고르기}',W]]],
[['[새해목표] 질문','제목에 [새해목표]를 넣고 목표 대학과 성적을 티처와 상담해 보세요.',[H,'제목 맨 앞에 {[새해목표] 쓰기}',W2]]],
[['[윈터계획] 질문','제목에 [윈터계획]을 넣고 남은 윈터스쿨 계획을 티처와 점검해 보세요.',[H,'제목 맨 앞에 {[윈터계획] 쓰기}',W2]],['답변 채택하기','받은 답변 가운데 도움이 된 답변에 답변 채택하기를 눌러 보세요.',['질문 탭에서 {답변받은 질문 열기}','받은 {답변 읽기}','답변 {채택하기 누르기}']]],
[['자유 질문 1개','과목과 관계없이 지금 가장 궁금한 것 하나를 질문해 보세요.',[H,'과목을 {자유롭게 고르기}',W]],['학습 방향 질문','공부법이나 계획이 고민이라면 유형을 학습 방향으로 골라 물어보세요.',[H,'질문 유형에서 {학습 방향 고르기}',W]]]
];
var CATE=[
['티처스리그 시작하기','가입하고 첫 질문|본인인증 하기|프로모션 코드 등록'],
['다양한 과목으로 질문하기','국어 질문 1개|수학 질문 1개|영어 질문 1개|사회 질문 1개|과학 질문 1개|한국사 질문 1개|탐구 질문 1개|자유 질문 1개'],
['세부 과목을 골라 질문하기','세부 과목 골라 질문|국어 문학 질문|수학 수학Ⅰ 질문|영어 독해 질문'],
['유형·난이도를 골라 질문하기','학습 방향 질문|개념 질문|유형 질문|심화 질문|준킬러·킬러 질문'],
['말머리를 달아 질문하기','[윈터계획] 질문|[오답] 질문|[약점] 질문|[막힌문제] 질문|[새해목표] 질문'],
['질문 여러 개 올리기','오늘 질문 2개|서로 다른 과목 2개'],
['답변받고 평가하기','답변 채택하기|별점 남기기|후기 글 쓰기'],
['포인트를 더 써서 질문하기','티처 지정 질문']];
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var p2=function(n){return (n<10?'0':'')+n};
var YO='월화수목금토일';

/* 기준 시각: 미리보기에서는 ?now= 또는 WS.setNow()로 바꾼다. 실서비스는 서버 시각 사용 */
var base=Date.now(),mark=performance.now();
function setNow(t){base=t;mark=performance.now();last='';picked=null;render();}
function now(){return base+(performance.now()-mark);}
var q=new URLSearchParams(location.search).get('now');
if(q&&!isNaN(Date.parse(q)))base=Date.parse(q);

function phase(t){return t<OPEN?'pre':t<END?'on':'end';}
function dayIdx(t){return Math.max(0,Math.min(13,Math.floor((t-OPEN0)/DAY)));}
function stat(i,t){
  var ph=phase(t),d=dayIdx(t);
  if(ph==='end')return 'done';
  if(ph==='pre')return 'wait';
  if(i<d)return 'done'; if(i===d)return 'now';
  return i===d+1&&t>=OPEN0+d*DAY+14*36e5?'next':'wait';
}
function btn(label,href,cls){return href?'<a class="btn '+(cls||'')+'" href="'+href+'" target="_blank" rel="noopener">'+label+'<span class="sr">(새 창)</span></a>':'<button class="btn is-lock '+(cls||'')+'" type="button" disabled>'+label+'</button>';}
var CK='<svg class="clock" width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="#EFF0FF"/><circle cx="24" cy="24" r="8.5" stroke="#5158D7" stroke-width="2"/><path d="M24 19.5V24L27 26" stroke="#5158D7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
var CKM='<svg class="clock--mo" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#7A7A7C" stroke-width="1.33" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="5.67"/><path d="M8 5V8L10 9.33"/></svg>';
/* PC는 문장마다 줄을 바꾸고, 「…해 보세요」는 줄 사이에서 나뉘지 않게 한다 */
function desc(s){return s.replace('. ','. <br class="pc">').replace(/ 보세요/g,'&nbsp;보세요');}
function mission(m){return '<div class="mi"><h4>'+m[0]+'</h4><p class="d">'+desc(m[1])+'</p><ol>'+m[2].map(function(s,i){return '<li><i aria-hidden="true">'+(i+1)+'</i><span>'+s.replace('{','<em>').replace('}','</em>')+'</span></li>';}).join('')+'</ol></div>';}

function drawToday(t){
  var ph=phase(t),d=dayIdx(t),ms=M[d],two=ms.length>1,el=$('#today');
  var label='<p class="eyebrow f14">'+(d+1)+'일차 · 1월 '+(d+4)+'일('+YO[d%7]+') 오늘의 미션</p>';
  el.className='today'+(ph==='pre'?' is-soon':'')+(two&&ph!=='pre'?' is-two':'');
  if(ph==='pre'){el.innerHTML='<div class="today__list">'+label+'<div class="mi"><h4>미션 COMING SOON</h4><p class="d">첫 미션은 오픈과 함께 공개됩니다</p></div></div><div class="today__side">'+btn('1월 4일(월) 오후 2시 오픈')+'</div>';return;}
  var due=ph==='on'
    ?'<div class="due">'+CKM+'<p>미션 마감까지</p><div><strong id="count" role="timer">00:00:00</strong><span>남음</span></div></div>'
    :'<div class="due is-date">'+CKM+'<p>미션 마감</p><div><strong>1월 17일(일) 23시 59분</strong></div></div>';
  var b=ph==='on'?btn('미션 참여하기',URL_APP):winOpen(WIN[2],t)?btn('당첨자 보기',URL_NOTICE):btn('1월 18일(월) 오후 4시 발표');
  el.innerHTML='<div class="today__list">'+label+ms.map(mission).join('<p class="or">또는</p>')+'</div><div class="today__side">'+CK+due+(two?'<p class="pick">둘 중 하나만 골라 참여하면 됩니다</p>':'')+b+'</div>';
}
function stamp(done){
  var c=done?'#5158D7':'#7A849E';
  return '<span class="stamp"><svg width="66" height="66" viewBox="0 0 66 66" fill="none" aria-hidden="true"><circle cx="33" cy="33" r="28.9" fill="'+(done?'#EFF0FF':'#EEF0F7')+'" fill-opacity="'+(done?.72:.55)+'" stroke="'+c+'" stroke-width="2.06"/><circle cx="33" cy="33" r="24.34" stroke="'+c+'" stroke-width=".83" stroke-dasharray="2.12 2.13" opacity=".7"/>'
  +(done?'<path d="M26 25.2 30.8 30 40 20" stroke="'+c+'" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/>':'')
  +'<g fill="'+c+'" font-family="Pretendard" font-weight="700" text-anchor="middle" font-size="'+(done?15.7:14.85)+'">'+(done?'<text x="33" y="48.2">완료</text>':'<text x="33" y="30">공개</text><text x="33" y="46.5">예정</text>')+'</g></svg></span>';
}
var picked=null;
function drawCal(t){
  var html='',d=phase(t)==='on'?dayIdx(t):-1;
  M.forEach(function(ms,i){
    var s=stat(i,t),n=ms.map(function(m){return (m[3]||m[0]).replace('\n','<br>');}).join('<br>'),name={done:'완료',now:'오늘',next:'다음 미션',wait:'공개 예정'}[s];
    html+='<li><button type="button" class="day '+s+(i+1===d?' is-before':'')+(s==='next'&&i%7?' is-after':'')+'" data-i="'+i+'" aria-label="1월 '+(i+4)+'일 '+name+(s==='wait'?'':' '+ms.map(function(m){return m[0];}).join(', '))+'"><span class="day__d">'+(i+4)+'</span><span class="day__b">'
    +(s==='done'?'<span class="n">'+n+'</span>'+stamp(true):s==='wait'?stamp(false):'<span class="l">'+name+'</span><span class="n">'+n+'</span>')
    +'</span><span class="day__m">'+(i+4)+(s==='done'?'<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2.9 7.3 5.5 9.9 11.1 4.4" stroke="#5158D7" stroke-width="1.28" stroke-linecap="round" stroke-linejoin="round"/></svg>':s==='wait'?'':'<i></i>')+'</span></button></li>';
  });
  $('#days').innerHTML=html;drawPicked(t);
}
function drawPicked(t){
  if(picked===null&&phase(t)==='pre'){$('#picked').innerHTML='<p class="f13">첫 미션은 오픈과 함께 공개됩니다</p>';return;}
  var i=picked===null?dayIdx(t):picked;
  $('#picked').innerHTML='<h4>1월 '+(i+4)+'일 미션</h4>'+(stat(i,t)==='wait'?'<p class="f13">공개 예정</p>':M[i].map(function(m){return '<p class="f13">'+m[0]+'</p>';}).join(''));
}
var WIN=[['11','1주차','매일 선착순·행운 번호','1/4 ~ 1/10 당첨자',7],['18','2주차','매일 선착순·행운 번호','1/11 ~ 1/17 당첨자',14],['18','달성 추첨','14일 중 10일 이상 참여','',14]];
function winOpen(w,t){return t>=OPEN0+w[4]*DAY+16*36e5;}
function drawWin(t){$('#wins').innerHTML=WIN.map(function(w){return '<li class="win"><div class="win__in"><p class="date"><b>1월</b><strong>'+w[0]+'</strong><span>월요일</span></p><div><h3>'+w[1]+'</h3><p class="t">'+w[2]+'</p>'+(w[3]?'<p class="s">'+w[3]+'</p>':'')+'</div></div>'+(winOpen(w,t)?btn('당첨자 보기',URL_NOTICE):btn('1월 '+w[0]+'일(월) 오후 4시 발표'))+'</li>';}).join('');}

/* 상태가 바뀔 때만 다시 그리고, 카운트다운 숫자는 매번 계산 */
var last='',lastDay='';
function render(soft){
  var t=now(),key=[phase(t),dayIdx(t),stat(Math.min(13,dayIdx(t)+1),t),WIN.map(function(w){return winOpen(w,t);})].join();
  if(key!==last){
    var go=function(){drawToday(t);drawCal(t);drawWin(t);tick();$('#today').classList.remove('swap');};
    var first=!last,day=phase(t)+dayIdx(t),moved=day!==lastDay;last=key;lastDay=day;
    if(soft&&!first){if(moved)picked=null;$('#today').classList.add('swap');setTimeout(go,250);}else go();
  }
  tick();
}
function tick(){
  var c=$('#count');if(!c)return;
  var t=now(),left=Math.max(0,Math.ceil((OPEN0+(dayIdx(t)+1)*DAY-t)/1000));
  var v=p2(Math.floor(left/3600))+':'+p2(Math.floor(left/60)%60)+':'+p2(left%60);
  if(c.textContent!==v)c.textContent=v;
}
$('#days').addEventListener('click',function(e){var b=e.target.closest('.day');if(b){picked=+b.dataset.i;drawPicked(now());}});
$('#cates').innerHTML=CATE.map(function(c,i){var l=c[1].split('|');return '<li class="cate"><p class="eyebrow f13">0'+(i+1)+'</p><h3>'+c[0]+'<i>'+l.length+'</i></h3><ul>'+l.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul></li>';}).join('');

/* 캐러셀 */
$$('[data-car]').forEach(function(root){
  var v=$('.car__view',root),car=$('.car',root),no=$('.pager b',root),bs=$$('.arrow',root),items=$('.car__track',root).children;
  var step=function(){return items.length>1?items[1].offsetLeft-items[0].offsetLeft:1;},max=function(){return v.scrollWidth-v.clientWidth;};
  /* 이동 중에 버튼을 연속으로 눌러도 목표 위치(goal) 기준으로 한 장씩 움직인다 */
  var goal=null,gt;
  var stops=function(){var a=[],m=max(),x=0;for(;x<m-24;x+=step())a.push(x);a.push(Math.max(0,m));return a;};
  var near=function(){var a=stops(),k=0;a.forEach(function(x,i){if(Math.abs(x-v.scrollLeft)<Math.abs(a[k]-v.scrollLeft))k=i;});return k;};
  function sync(){var a=stops(),k=goal===null?near():Math.min(goal,a.length-1),end=k===a.length-1;no.textContent=p2(end&&k>0?items.length:k+1);bs[0].disabled=k===0;bs[1].disabled=end;car.classList.toggle('is-end',end);}
  function free(){goal=null;sync();}
  function move(n){var a=stops();goal=Math.max(0,Math.min(a.length-1,(goal===null?near():goal)+n));sync();v.scrollTo({left:a[goal],behavior:'smooth'});clearTimeout(gt);gt=setTimeout(free,1500);}
  v.addEventListener('scrollend',free);v.addEventListener('pointerdown',function(){goal=null;});
  bs[0].addEventListener('click',function(){move(-1);});bs[1].addEventListener('click',function(){move(1);});
  v.addEventListener('scroll',sync,{passive:true});addEventListener('resize',sync);sync();
});

/* 무한 롤링 캐러셀: 같은 카드 묶음을 앞뒤로 하나씩 더 두고, 멈출 때마다 가운데 묶음으로 옮긴다 */
$$('[data-loop]').forEach(function(root){
  var v=$('.car__view',root),track=$('.car__track',root),no=$('.pager b',root),bs=$$('.arrow',root);
  var own=[].slice.call(track.children),N=own.length;
  function copy(before){own.forEach(function(el){var c=el.cloneNode(true);c.setAttribute('aria-hidden','true');track.insertBefore(c,before);});}
  copy(own[0]);copy(null);
  var goal=null,touch=false,timer,cur=N;
  var step=function(){return track.children[1].offsetLeft-track.children[0].offsetLeft;};
  var at=function(){return Math.round(v.scrollLeft/step());};
  function jump(x){v.scrollTo({left:x,behavior:'instant'});}
  function label(k){no.textContent=p2(((k%N)+N)%N+1);}
  function settle(){
    if(touch)return;
    goal=null;cur=at();
    var k=cur<N?N:cur>=2*N?-N:0;
    if(k){jump(v.scrollLeft+k*step());cur+=k;}
    label(cur);
  }
  function move(n){
    if(goal===null)goal=at();
    if(goal+n<1||goal+n>2*N+2){var k=goal+n<1?N:-N;jump(v.scrollLeft+k*step());goal+=k;}
    goal+=n;label(goal);
    v.scrollTo({left:goal*step(),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
  }
  /* 3초마다 한 칸씩 자동으로 넘긴다. 화면 밖·마우스 올림·키보드 초점·터치 중에는 멈추고, 직접 넘기면 3초를 다시 센다 */
  var auto,seen=false;
  function play(){clearInterval(auto);if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;auto=setInterval(function(){if(seen&&!touch&&!document.hidden&&!root.querySelector('.car__view:hover,.arrow:hover,:focus-visible'))move(1);},3000);}
  new IntersectionObserver(function(e){seen=e[e.length-1].isIntersecting;if(seen)play();},{threshold:.4}).observe(v);
  bs[0].addEventListener('click',function(){move(-1);play();});bs[1].addEventListener('click',function(){move(1);play();});
  v.addEventListener('touchstart',function(){touch=true;goal=null;},{passive:true});
  ['touchend','touchcancel'].forEach(function(e){v.addEventListener(e,function(){touch=false;clearTimeout(timer);timer=setTimeout(settle,160);play();},{passive:true});});
  v.addEventListener('wheel',function(e){if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){goal=null;play();}},{passive:true});
  v.addEventListener('scroll',function(){if(goal===null)label(at());clearTimeout(timer);timer=setTimeout(settle,160);},{passive:true});
  addEventListener('resize',function(){goal=null;jump(cur*step());});
  jump(N*step());
});

/* 상단 고정 탭 */
var gnb=$('.site-head'),kv=$('.kv'),tabs=$('.tabs'),pill=$('.tabs__pill'),tb=$$('.tabs__btn'),secs=tb.map(function(b){return document.getElementById(b.dataset.to);}),lock=null,lockT;
function mark2(i){tb.forEach(function(b,k){b.setAttribute('aria-current',k===i);});pill.style.width=tb[i].offsetWidth+'px';pill.style.transform='translateX('+tb[i].offsetLeft+'px)';}
function spy(){
  tabs.classList.toggle('is-stuck',kv.getBoundingClientRect().bottom<gnb.offsetHeight-1);
  if(lock!==null)return;
  var i=0;secs.forEach(function(s,k){if(s.getBoundingClientRect().top<=innerHeight*.3)i=k;});
  if(scrollY>0&&innerHeight+scrollY>=document.documentElement.scrollHeight-2)i=secs.length-1;
  mark2(i);
}
tb.forEach(function(b,i){b.addEventListener('click',function(){
  lock=i;mark2(i);clearTimeout(lockT);lockT=setTimeout(function(){lock=null;},1200);
  var y=secs[i].getBoundingClientRect().top+scrollY-gnb.offsetHeight-(i===0?tabs.offsetHeight:innerWidth<1024?24:0);
  scrollTo({top:y,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
});});
addEventListener('scroll',spy,{passive:true});addEventListener('scrollend',function(){lock=null;});addEventListener('resize',spy);
document.fonts&&document.fonts.ready.then(spy);

render();spy();
setInterval(function(){render(true);},200);
document.addEventListener('visibilitychange',function(){if(!document.hidden)render(true);});
window.WS={setNow:setNow,now:now};
})();
