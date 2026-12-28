/* 2027학년도 수능 만점자 인터뷰 랜딩 (최종 시안 1안 · 트로피)
   문구는 기획안(261202_27 수능 만점 랜딩_마케팅운영팀) · Figma 시안 그대로.
   ** ** = 원고의 볼드(강조) / \n = 문단 나눔 / \v = 문단 안 줄바꿈 / 질문의 \n = PC에서만 줄바꿈, \r = 모바일에서만 줄바꿈 */
(function () {
  'use strict';

  /* 성적표 (표형). 머리글·과목은 [윗말, 아랫말] — PC는 한 줄, 모바일은 두 줄로 나뉨 */
  var SCORE = {
    note: '※ 원점수 기준',
    cols: [['26학년도', '수능'], ['27학년도', '6평'], ['27학년도', '9평'], ['27학년도', '수능']],
    rows: [
      [['국어', '(언매)'], ['98', '97', '90', '100']],
      [['수학', '(미적)'], ['96', '100', '100', '100']],
      [['탐구1', '(화Ⅱ)'], ['41', '50', '48', '50']],
      [['탐구2', '(생Ⅱ)'], ['34', '50', '50', '50']]
    ]
  };

  var QA = [
    { q: '세 번째 도전 끝에 **수능 만점**을 받았습니다.\r그 순간 어떤 **기분**이 들었나요?', b: [['p', '처음 국어, 수학, 영어 만점을 확인했을 때는 방방 뛰면서 기뻐했습니다. 그런데 4교시까지 채점을 마치고 보니 오히려 아무 생각이 들지 않았습니다. 평소 사설 모의고사에서 고득점을 받았을 때보다 더 덤덤했던 것 같습니다.\v**‘이게 뭐지?’라는 말만 계속 반복했던 기억이 납니다.**']] },
    { q: '3수를 준비하면서 **잇올 스파르타**를 **선택한 이유**는 무엇인가요?\n가장 도움이 된 관리 시스템도 궁금합니다.', b: [['p', '저는 누군가 시키는 대로 공부하거나 정해진 스케줄에 얽매이면 스트레스를 많이 받고, 학습 효율도 떨어지는 편입니다. 그래서 올해는 되도록이면 독학재수학원에서 승부를 보려 했고, **여러 독학재수학원 중에서 관리가 가장 체계적인 잇올 스파르타를 선택했습니다.**\n잇올의 관리 시스템 중 가장 큰 효과를 본 건 **휴대폰 관리**였던 것 같습니다.\n스터디카페나 집에서 혼자 공부하다 보면 아무리 몰입하더라도 쉬는 시간에 자연스럽게 휴대폰을 보게 돼 집중이 깨지곤 하는데, **잇올에서는 휴대폰을 제출해 사용이 제한되기 때문에 집중력을 오래 유지할 수 있었습니다.**']] },
    { q: '작년 수능부터 올해 수능까지 **성적**은 어떻게 달라졌나요?\n**성적 향상 비결**과 실전에서 실수를 줄이기 위한 본인만의 **전략**도 궁금합니다.', b: [['scores'], ['p', '성적을 끌어올리는 데에는 공부하면서 **‘내가 안주하고 있지는 않은가?’를 스스로에게 물었던 것이 크게 작용한 것 같습니다.**\n재수 때의 제 실패 요인은 ‘찍어도 문제만 맞히면 됐지’와 같은 안일한 생각이었던 것 같습니다. 올해는 풀어서 맞힌 문제라도 겨울에 배웠던 내용을 좀 더 정확하게 적용할 방법은 없는지, 한 단계 더 발전한 문제가 나온다면 어떻게 대처해야 할지를 **거의 모든 문제에서 점검했습니다.**\n반면 **실전에서는 ‘다 맞혀야 한다’라는 생각을 최대한 버리려 노력했습니다**. 예상 점수나 진학할 대학보다는 당장 앞에 놓인 문제를 어떻게 정확하게 풀지에 집중했고, **최대한 시험지 안으로 시야를 좁히려 했던 것 같습니다.**']] },
    { q: '재수 수능에서 화학Ⅱ와 생명과학Ⅱ가 각각 3, 4등급이었는데,\n3수 때도 **두 과목을 선택한 이유**가 있나요?', b: [['p', '현역 때는 평소에 자신 있던 화학Ⅰ과 표준점수에서 이득을 얻기 위해 생명과학Ⅱ에 응시했습니다. 당시 화학Ⅰ에서 만점을 받았음에도 표준점수가 많이 낮아 재수 때는 화학Ⅱ로 변경했습니다. 그렇게 치른 재수 수능에서 두 과목 모두 기대에 미치지 못하는 성적을 받았고, 자신 있던 탐구에서 오히려 약점이 드러났습니다.\n**하지만 여기서 뒤로 물러서면 이후에 어떤 일을 하더라도 물러서는 습관이 생길까 두려웠습니다.** 그래서 이번에는 완벽하게 대비해 극복하겠다는 마음가짐으로 두 과목을 다시 선택했습니다.']] },
    { q: '현역과 재수 때 드러난 수학·탐구 과목의 **약점**을 어떻게 **극복**했나요?', b: [
      ['h', '수학'], ['p', '현역 수능을 치르고 나서 드러난 제 가장 큰 약점은 수학이었습니다.\n재수 상반기에는 이를 보완하기 위해 개념과 기출 강의를 수강하며 주제별로 제가 가져야 할 행동강령을 정리했습니다. 정리본을 매일 들여다보며 **각 행동강령을 단순히 암기하기보다 왜 필요한지 이해하려 노력했습니다.** 배운 내용을 체화하기 위해 최대한 많은 N제를 풀며 실제 문제에 적용하는 연습을 했습니다.\n재수 하반기에는 재수종합반에서 강의를 수강하며 **사소한 행동강령보다는 문제를 정확하게 이해하는 능력이 중요하다는 것을 깨달았습니다.** 문제를 많이 풀기보다는 주어진 조건을 제가 다루기 쉬우면서도 정확한 형태로 바꾸는 연습에 집중했습니다.'],
      ['h', '화학Ⅱ'], ['p', '재수 수능을 치르면서 화학Ⅱ의 개념을 ‘어느 정도’ 알고는 있었지만, 그 원리까지 깊이 이해하지 못했다는 점을 확인했습니다.\n이를 보완하기 위해 겨울부터 개념을 다시 공부하며 원리를 최대한 이해하려 노력했습니다. **그 과정에서 문제의 전체 상황을 먼저 파악하고 필요한 계산만 하는 것이 최선의 전략이라는 것을 깨달았습니다.**\n이후 많은 N제와 수능특강, 수능완성을 풀면서 개념을 충분히 이해했는지, 필요한 계산만 했는지를 점검해 나갔습니다.'],
      ['h', '생명과학Ⅱ'], ['p', '생명과학Ⅱ에서는 추론형 문제에 접근하는 일관된 관점이 없다는 점이 약점이었습니다. 이를 보완하기 위해 겨울에 특강을 수강하며 **자잘한 스킬보다는 추론형 문제의 유형별 핵심을 파악하고 이를 체화하려 노력했습니다.**\n이후 문제를 풀면서는 각 유형에서 중요한 부분을 제대로 짚어냈는지, 아니면 직관에 의존해 때려 맞혔는지를 스스로 점검했습니다.']] },
    { q: '잇올에서의 **하루 일과**는 어땠나요?\n**상·하반기 학습 루틴**과 **평균 순공시간**을 알려주세요.', b: [
      ['h', '상반기 (평균 순공시간: 약 11시간 30분)'], ['p', '상반기는 1년 동안 가져야 할 기본적인 태도와 개념을 익히는 시기라고 생각했습니다.\n5시 30분에서 7시 사이에 일어나 가볍게 운동한 뒤, **7시 50분쯤 잇올에 도착해 공부를 시작했습니다.**\n매 교시가 끝날 때마다 휴식을 취하기보다는 두 교시에 한 번 정도 쉬었고, 점심시간과 저녁 시간에는 밖에 나가 산책했습니다. 그렇게 **22시 30분까지 공부한 뒤 귀가했습니다.**'],
      ['h', '하반기 (평균 순공시간: 약 7시간)'], ['p', '반면 하반기에는 스트레스 관리와 공부의 효율성을 중시했습니다.\n**8시 40분쯤 등원해 18시쯤 귀가했습니다.** 대신 고난도 실전 모의고사를 연달아 치르는 등 **상반기보다 밀도를 높여서 공부했습니다.**']] },
    { q: '**학교프로젝트**에 참여한 경험이 있나요?\n실제 수능을 대비하는 데 어떤 **도움**을 받았나요?', b: [['p', '**올해 7월과 10월 학교프로젝트에 모두 참여했습니다.**\n실제 학교에서 시험을 치르다 보니 현역과 재수 때 느꼈던 학교 분위기를 다시 경험할 수 있었습니다.\n**이를 통해 실제 시험장에서 행동 요령을 정립할 수 있었습니다.** 이번 수능에서도 이미 여러 번 접해 본 환경이었기에 **분위기에 말리지 않고 온전히 시험에만 집중할 수 있었던 것 같습니다.**']] },
    { q: '올해 새롭게 도입된 잇올의 **‘티처스’**를 이용해 보셨나요?\n주로 어떻게 **활용**했나요?', b: [['p', '네, 이용해 봤습니다. 공부하면서 생기는 궁금증은 웬만하면 스스로 해결했기에 **잇올 티처스에서는 학습 상담 위주로 질문했습니다.**\n평소 불안이 많은 성격이라 걱정이 섞인 질문을 많이 했는데, **이미 이 과정을 겪어보신 분들이 제3자의 시선에서 제 공부 방법과 성과에 확신을 심어 주셨습니다.** 덕분에 하반기에는 제 공부의 주도권을 잡는 데 많은 도움을 받았던 것 같습니다.']] },
    { q: '잇올의 **장학제도**는 수험생활에 어떤 **영향**을 주었나요?', b: [['p', '3수를 준비하면서는 스스로 학습 비용을 충당해야 하는 상황이었는데, **잇올 올키 프리미엄 장학** 혜택을 받은 덕분에 **금전적인 부담을 많이 덜고 공부에 온전히 집중할 수 있었습니다.**']] },
    { q: '수능을 3일 앞두고 **AI 관련 이슈**가 있었습니다.\n당시 수험생으로서 어떤 **심정**이었나요?', b: [['p', '첫날에는 마음이 많이 싱숭생숭했습니다. ‘드디어 과탐, 국어, 수학 모두 제가 목표로 했던 곳에 다다를 궤도에 도달한 것 같은데, 부정행위자들 때문에 내가 못 가면 어떡하지?’, ‘내가 노력한 건 뭐가 되지?’라는 생각이 많이 들었던 것 같습니다.\n그런데 그런 생각을 해도 결국 현실에서 바뀌는 건 없다고 느꼈습니다. **남은 기간 동안 후회 없게만 하자는 생각으로 오히려 더 초연해졌던 것 같습니다.** 이런 마음가짐으로 시험장에 들어간 게 제가 만점을 받을 수 있었던 이유가 아닌가 싶습니다.']] },
    { q: '2027학년도 수능의 **과목별 체감 난이도**는 어땠나요?', b: [
      ['h', '국어'], ['p', '**일단 저는 국어가 제일 까다로웠던 것 같습니다.** 특히 언어와 매체 장지문이 어려워 시간을 많이 썼고, 평소 독서 지문을 완벽하게 이해하고 넘어가는 습관 때문에 법 지문과 기술 지문에서도 시간이 꽤 걸렸습니다. 결과적으로 13분 정도가 남아 두 차례 검토했습니다. 지문의 난이도에 비해 답은 꽤 쉽게 나왔지만, 언어와 매체 및 독서 지문의 난이도만 놓고 보면 작년 수능 못지않았다고 생각합니다.'],
      ['h', '수학'], ['p', '수학은 **많은 분들이 느낀 것보다는 쉽다고 생각했습니다.**\n**공통과목 21번은** 삼차함수가 (-1, 0)을 지나는 경우와 (2, 0)을 지나는 경우를 고려하는 과정에서 계산이 다소 있었지만, 나머지는 최근 평가원의 출제 경향과 비슷했습니다.\n**미적분 28번에서는** 계산을 조금 절었고, 29번은 평소와 다른 정수론 형태의 문제라 두 문제 모두 첫 시도에 완벽하게 풀지 못했습니다. 이후 계산만 하면 끝나는 30번을 **먼저 해결한 뒤 28번과 29번으로 돌아와 차분하게 다시 풀었습니다.**\n모든 문제를 풀었을 때는 40분 정도 남았고, 그 시간 동안 계속 검토했습니다.'],
      ['h', '영어·한국사'], ['p', '절대평가 과목은 평소에도 시간을 많이 남기면서 풀었고, 이번에도 1등급을 받는 데 초점을 맞춰 접근했기에 정확한 난이도는 잘 모르겠습니다.'],
      ['h', '화학Ⅱ'], ['p', '평소와 다른 형태의 문제가 많이 나와 당황하기 쉬웠던 것 같습니다. 특히 7번, 14번, 16번, 17번은 손을 먼저 대는 습관이 있었다면 시험 운영이 매우 힘들었을 것 같습니다.\n저는 작년 수능처럼 개념을 깊게 물어보는 시험에도 대비해 왔기에 무작정 손을 대기보다 **문제의 전체 상황을 파악하고 필요한 계산만 하는 방식으로 풀어갈 수 있었습니다.**\n평소 실전 모의고사를 풀 때는 많으면 17분 정도 남았지만, 이번에는 5분밖에 남기지 못했습니다. 그만큼 난이도가 상당했던 시험이라고 생각합니다.'],
      ['h', '생명과학Ⅱ'], ['p', '전체적인 난이도는 작년 수능에 비해 꽤 쉬워진 것 같습니다. 직관으로 풀리는 추론형 문제도 많아 시간 관리가 수월했습니다. 실수를 했느냐, 안 했느냐에 따라 등급이 크게 갈릴 것 같습니다.']] },
    { q: '지난 수험생활을 한 단어로 표현한다면 무엇인가요?\n**2028학년도 수험생**들에게도 **한마디** 부탁드립니다.', b: [['p', '**‘버팀’이었던 것 같습니다.**\n수험생활 중간중간 실전 모의고사 결과와 정답률을 보며 많이 좌절하기도 했고, 그만두고 원래 학교로 돌아갈까 고민하기도 했습니다. 그때마다 정말 버텨 보자는 마음으로 공부했습니다.\n물론 의미 없는 일을 하면서 무작정 버틴 게 아니라, **힘들더라도 저에게 의미가 큰 것을 꾸준히 해나간 덕분에 성적을 끌어올릴 수 있었던 것 같습니다.**\n2028학년도 수험생분들은 교육과정이 뒤바뀌어 혼란스러울 텐데, 이럴 때일수록 **주변 말에 휘둘리지 않고 스스로 고민하며 자기 주관을 세우고, 필요한 부분은 수정해 가면서 쭉 밀고 나가셨으면 좋겠습니다.**\n**수험생 여러분, 좀만 더 버텨 봅시다!**']] }
  ];

  /* 박준혁 학생 인터뷰 — 기획안 261221_27 수능 만점자_박준혁 랜딩 수정 인터뷰 · Figma v1.6 (질문 ** = 핵심어 빨강 · Figma 강조와 동일, 답변 ** = 원고 볼드)
     '@table' = 연습 시간 표(PTABLE) 자리 */
  var PTABLE = {
    cols: ['과목', '실제 수능 시간', '개인 연습 시간'],
    rows: [['국어', '80분', '70분'], ['수학', '100분', '60분'], ['과탐', '과목당 30분', '과목당 25분']]
  };

  var QA_PARK = [
    { q: '현역 고등학생으로 **수능 만점**을 받았습니다. 그 순간 어떤 **기분**이 들었나요?', b: [['p', '처음 가채점을 했을 때는 국어가 98점이었습니다. 국어는 가채점표에 답을 적어 오지 못해 시험지를 보면서 답을 복원했는데, 그 과정에서 한 문제에 착오가 있었습니다. 그래도 예상보다 시험을 잘 봤다는 생각에 만족스러웠습니다.\n그날 저녁 다시 가채점을 하면서 만점일 수도 있겠다는 생각이 들었습니다. 친구들에게는 한 문제 틀렸다고 이야기했지만, 속으로는 만점을 기대하고 있었습니다. 실제로 만점을 받으니 기쁘기도 하고 안심도 됐습니다.\n가장 먼저 어머니께 소식을 전했는데, 전화를 받자마자 제가 만점을 받았다는 것을 직감하셨다고 합니다. **정말 뿌듯해하시고 좋아해 주셔서 저도 기분이 좋았습니다.**']] },
    { q: '수능을 준비하면서 **잇올 스파르타**를 **선택한 이유**는 무엇인가요?\n가장 도움이 된 관리 시스템도 궁금합니다.', b: [['p', '저는 제 방식대로 공부를 밀고 나가는 편이라, **스스로 정한 공부법을 온전히 실천할 수 있는 시간이 필요했습니다.**\n학교에서 모의고사를 풀다 보면 종이 울리는 시각과 모의고사 시간표가 맞지 않는 경우가 있었습니다. 특히 수능이 가까워지면서 실전 감각을 끌어올리는 것이 무엇보다 중요했습니다. **모의고사 한 회를 중간에 끊지 않고 풀 수 있는 환경이 필요했기 때문에 학기 중에도 잇올 스파르타에서 공부했습니다.**\n잇올의 관리 시스템 중에서는 **시간표와 학습 관리 규정이 마음에 들었습니다.** 모의고사는 한 번 시작하면 오랜 시간 집중해야 하는데, **교시 중 학습실을 나가면 다시 들어갈 수 없는 잇올의 규정 덕분에 집중력을 유지하는 데 많은 도움을 받았습니다.**']] },
    { q: '수능을 준비하면서 **어려움**을 겪었던 과목이 있나요?\n이를 어떻게 **극복**했는지도 궁금합니다.', b: [['p', '9월 모의평가를 치르면서 국어 과목에서 보완해야 할 부분을 발견했습니다. 독서 문제는 모두 맞혔지만, 문제를 푸는 데 너무 많은 시간이 걸렸습니다. 그러다 보니 마음이 급해진 상태에서 문학과 언어와 매체를 풀게 됐고, 중요한 부분을 놓치면서 오히려 시간은 더 오래 걸리고 정답률도 떨어졌습니다.\n이를 극복하기 위해 **시간이 부족한 상황에서도 평정심을 유지하는 연습을 했고, 독해력을 기르기 위해 글을 읽는 양도 크게 늘렸습니다.** 평가원 기출문제뿐만 아니라 사설 주간지와 모의고사도 많이 풀었습니다.\n글을 읽을 때는 핵심이 무엇인지, 어떤 구조로 이루어져 있는지를 살폈습니다. 각 부분이 논리적으로 어떻게 이어지는지 파악하고, **그 내용이 문제로 어떻게 출제될 수 있을지 생각하면서 읽었습니다.**']] },
    { q: '고등학교 **내신 성적**도 1.00이었다고 들었습니다.\n**내신과 수능**은 각각 어떻게 준비했나요?', b: [
      ['h', '내신'], ['p', '**시험 범위 내의 내용을 빠짐없이 익힐 수 있도록 여러 번 회독하는 데 중점을 두었습니다.** 아는 문제는 최대한 빠르게 풀고 낯선 문제에 더 많은 시간을 쓰기 위해서였습니다. 학교 탐구 활동에서는 유튜브 등에서 접한 내용을 **수업에서 배운 개념과 연결해 어떻게 설명할 수 있을지 고민했습니다.**'],
      ['h', '수능'], ['p', '수능을 준비할 때는 따로 오답 노트를 만들지 않았습니다. 대신 수험생 커뮤니티에 제가 어떤 공부를 했는지 기록하기도 했고, **모의고사를 풀고 나서는 틀린 문제를 확인하는 데 그치지 않고 제가 문제를 풀어 나갔던 과정까지 돌아보며 분석했습니다.**']] },
    { q: '수능 만점자만의 **과목별 학습 노하우**가 궁금합니다.', b: [
      ['h', '국어·영어'], ['p', '국어는 **독해력을 기르기 위해 텍스트 접하는 양을 늘렸습니다.** 영어의 경우 국어와 사용하는 언어는 다르지만 글을 읽는 방식에서는 비슷한 점이 많다고 생각했습니다. 그래서 영어 단어를 꾸준히 외우면서 국어와 마찬가지로 **글 자체를 잘 읽는 힘을 기르려고 노력했습니다.**'],
      ['h', '수학·과탐'], ['p', '교육과정에서 배우는 개념의 양은 한정되어 있기 때문에 우선 개념을 꼼꼼하게 익히고, 그 개념이 어떻게 문제로 이어지는지 생각했습니다. 특히 여러 조건이 복잡하게 얽혀 있는 문제를 만나면 **어떻게 하면 하나의 어려운 문제를 여러 개의 쉬운 문제로 나눌 수 있을지 많이 고민했습니다.**']] },
    { q: '학교생활과 수능 준비를 어떻게 **병행**했나요?\n평일과 주말의 **학습 루틴** 및 **평균 공부시간**도 궁금합니다.', b: [
      ['h', '평일 (학교 수업 외 평균 4~5시간)'], ['p', '매일 일정한 시간을 정해 놓고 공부한 것은 아니지만, 평일에는 학교 수업을 제외하고도 평균 네다섯 시간 정도 공부했습니다.'],
      ['h', '주말 및 방학 (하루 10시간 이상)'], ['p', '주말이나 방학에는 거의 매일 열 시간 이상 공부했던 것 같습니다. 학습 계획은 그날 공부하고 싶은 내용을 중심으로 세웠습니다. 하루 날을 잡고 한 단원을 끝내겠다고 마음먹으면 그 단원에 몰두했습니다. **그렇게 한 가지에 집중해서 공부하다 보면 실력이 계단을 오르듯 한꺼번에 늘었다는 느낌을 받을 때가 있었는데, 저는 그게 좋았습니다.**']] },
    { q: '잇올의 **‘실전바이오리듬’**을 활용한 경험이 있나요?\n실제 수능을 대비하는 데 어떤 **도움**을 받았나요?', b: [['p', '**주말마다 잇올에서 모의고사 시간표에 맞춰 하루를 운영했습니다.** 따로 모의고사를 구해 와서 시간표에 맞춰 문제를 풀었고, 시험을 마친 뒤 남은 시간에는 제가 풀었던 문제들을 다시 분석했습니다.\n수능이 가까워질수록 실전 감각을 끌어올리는 것이 중요하다고 생각했는데, **매주 잇올에서 실제 시험처럼 연습했던 시간이 수능을 준비하는 데 큰 도움이 됐습니다.**']] },
    { q: '동생에게도 **잇올 스파르타**를 **추천**했다고 들었습니다. 어떤 점에서 추천하게 되었나요?', b: [['p', '잇올에서는 공부하다 졸면 깨워 주시고, 휴대폰도 철저하게 관리해 주셨습니다. 특히 저는 평소 비염이 있었는데 **잇올에서는 다른 곳에 비해 공기 중 오염 물질이 적다고 느꼈으며 코가 편해질 정도로 공기도 쾌적했습니다. 학습실의 쾌적함이 유지될 수 있도록 지속적으로 환기를 해 주시는 등 최상의 공기질 관리 덕분에 오랜 시간 편안하게 공부할 수 있었습니다.** 학습 공간도 흰색 위주로 구성되어 있어 눈이 편했습니다.\n학교에서는 친구들과 장난도 치면서 공부했는데, **잇올 스파르타에서는 N수생분들과 함께 공부하다 보니 저도 좀 더 진지하게 공부**하게 됐습니다.\n무엇보다 **공부할 때 눈에 들어오는 것부터 냄새나 소리까지 사소한 부분 하나하나에 신경 써 주시는 것이 좋았습니다.** 이처럼 잇올의 세심한 관리와 학습 환경이 공부에 집중하는 데 큰 도움이 되었기에 동생에게도 잇올을 추천할 수 있었습니다.']] },
    { q: '실전에서 발생할 수 있는 **변수에 대비**하기 위한 본인만의 **전략**이 있었나요?', b: [['p', '9월 모의평가 이후에는 거의 매일 국어, 수학, 과학탐구 두 과목의 모의고사를 풀었습니다. 틀린 문제를 확인하고 풀이 과정을 돌아보는 것까지 마친 뒤 귀가했습니다.\n수능 당일에는 어떤 변수가 생길지 모르기 때문에 **평소에는 실제 시험보다 더 어려운 조건에서 연습하자고 생각했습니다.** 그래서 실제 수능 시간보다 짧게 시간을 설정해 모의고사를 풀었습니다.\n@table\n실제 수능에서도 평소 연습하던 시간에 맞춰 문제를 풀려고 했습니다. **이처럼 평소에 시간을 줄여 연습해 둔 것이 시험장에서 예상치 못한 상황에 대처하고 좋은 결과를 얻는 데 도움이 됐던 것 같습니다.**']] },
    { q: '수험생활 동안 **스트레스**와 **컨디션**은 어떻게 관리했나요?', b: [['p', '일요일에는 잇올에서 공부한 뒤 저녁에 조금 일찍 나와 혼자 노래방에 가거나 친구들과 농구를 하기도 했습니다. **일요일 저녁만큼은 제가 쉴 수 있는 시간으로 남겨 두었습니다.**\n수능을 앞두고는 시험 당일에 맞춰 생활 리듬을 조절했습니다. 평소에는 밤 12시에서 새벽 1시 사이에 잠들고 아침 7시 30분에서 8시쯤 일어났지만, 수능 직전에는 밤 12시에 잠들고 **아침 6시 50분에서 7시 사이에 일어나도록 기상 시간을 맞췄습니다.**']] },
    { q: '2027학년도 수능에서 과목별로 **까다로웠던 문제**는 무엇이었나요?\n실제 시험장에서 어떻게 **대처**했는지도 궁금합니다.', b: [
      ['h', '국어'], ['p', '언어와 매체 36번에서 다섯 개의 선지 중 정답을 도저히 찾지 못했습니다. 그래서 이 문제에서 정답이 나오려면 평가원이 어느 부분을 건드렸을지 생각했습니다. 끝까지 완벽하게 풀지는 못했지만, **나름대로 논리를 세워 답을 선택했습니다.**'],
      ['h', '수학'], ['p', '21번은 처음에 고려해야 할 경우가 많아 보였습니다. 하지만 조건을 차례대로 바꿔 생각해 보니 두 가지 경우로 좁혀졌고, 양수라는 조건을 적용하니 하나의 경우만 남았습니다. **실수하지 않기 위해 일부러 천천히 풀었습니다.**\n28번은 여러 변수가 얽혀 있었기 때문에 변수 사이의 관계를 파악하는 것이 중요했습니다.'],
      ['h', '영어'], ['p', '34번 빈칸 추론 문제에서는 빈칸에 들어갈 말이 비유적으로 표현되어 있어 처음부터 정답을 확신하기 어려웠습니다. 그래서 명백히 정답이 아닌 **선지들을 하나씩 지워 가면서 답을 선택**했습니다.'],
      ['h', '화학Ⅱ'], ['p', '화학Ⅱ에서는 오히려 마지막 장에 익숙한 유형의 문제들이 있었고, 2쪽과 3쪽에 낯선 문제가 많이 나왔습니다.\n평소에 한 번에 풀리지 않는 문제는 바로 넘기는 연습을 많이 했기 때문에 **실제 수능에서도 2쪽과 3쪽의 네 문제를 남겨 놓고 4쪽을 먼저 풀었습니다.** 이후 다시 돌아와 남겨 두었던 네 문제를 마저 풀었습니다.'],
      ['h', '생명과학Ⅱ'], ['p', '18번에서 생각을 잘못해 예상보다 많은 시간을 사용했습니다. 다행히 **평소에 시험 시간을 줄여 연습해 둔 덕분**에 이러한 상황에도 대처할 수 있었던 것 같습니다.']] },
    { q: '**의대 진학**을 꿈꾸게 된 **계기**는 무엇인가요?', b: [['p', '어릴 때부터 수학에 흥미가 많았습니다. 혼자 문제집을 풀거나 수학 경시대회에 참가하면서 생각의 폭을 넓혀 갔고, 초등학교 3학년 때는 수학 경시대회에서 전국 최고점을 받기도 했습니다.\n수학과 과학에서 답을 찾아가는 과정은 즐거웠지만, 이를 직업으로 삼게 된다면 답이 정해져 있지 않은 어려운 문제를 계속 고민해야 한다는 부담 때문에 오히려 흥미를 잃지 않을까 걱정했습니다.\n다른 분야를 고민하다 보니 제가 사람 만나는 것을 좋아한다는 점을 깨달았습니다. 다양한 사람을 만날 수 있는 병원에서 일하고 싶다는 생각이 들었고, **중학교 3학년 때부터 의대 진학을 꿈꾸게 됐습니다.**']] },
    { q: '**서울대학교 의과대학**에 수시로 합격했습니다.\n면접 준비 과정과 **합격 소감**, 앞으로의 **포부**도 궁금합니다.', b: [['p', '서울대학교의 선행학습 영향평가 보고서를 통해 기출문제를 많이 찾아보며 면접을 준비했습니다.\n실제 면접에서 인성에 관한 질문이나 딜레마 상황에 대한 질문을 받아 보니 면접 준비만으로는 대응하기 어려운 부분도 있었습니다. **평소 다양한 사람들과 어울리며 어려운 상황을 헤쳐 나갔던 경험과 자신의 의견을 분명하게 전달하는 능력이 중요하다고 느꼈습니다.**\n특히 정답이 정해져 있지 않은 질문에서는 자신의 의견을 얼마나 소신 있고 논리적으로 전달할 수 있는지가 중요하다고 생각합니다. 어느 한쪽의 입장을 선택했다면 그 입장을 끝까지 논리적으로 설명할 수 있어야 합니다.\n면접장을 나오고 나서야 더 좋은 답변들이 떠올라 합격을 확신하지는 못했습니다. 합격 발표 당일에는 서버 접속이 원활하지 않아 아버지께서 먼저 합격 소식을 알려 주셨는데, 합격 화면을 보고도 실감이 나지 않았습니다.\n앞으로는 **많은 분들이 편하게 다가올 수 있고, 실력과 인성을 함께 갖춘 의사가 되고 싶습니다.**']] },
    { q: '지난 수험생활을 한 단어로 표현한다면 무엇인가요?\n**2028학년도 수험생**들에게도 **한마디** 부탁드립니다.', b: [['p', '**‘성실’이었던 것 같습니다.**\n고등학교 3년 동안 여행을 갈 때를 제외하고는 하루도 빠짐없이 펜을 잡았던 것 같습니다. 그 시간들이 이렇게 좋은 결과로 돌아오지 않았나 싶습니다.\n올겨울부터 수능을 준비하는 학생들은 시간에 얽매이지 말고 평가원 기출문제를 깊이 들여다봤으면 좋겠습니다. 한 문제도 여러 가지 방법으로 풀 수 있기 때문에 **그 방법들을 하나씩 알아 가는 과정에서 실력이 많이 늘 수 있다고 생각합니다.** 또한 **잇올 윈터스쿨에서 익힌 생활 리듬을 수능 당일까지 이어 간다면 컨디션을 관리하는 데에도 도움이 될 것 같습니다.**\n수험생활 동안 매번 시험 결과에 일희일비하지 않고 꾸준히 공부하다 보면 어느새 자신이 목표로 했던 대학에 합격해 있을 것이라고 생각합니다. **수험생 여러분, 마지막까지 파이팅!**']] }
  ];

  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function rich(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\v/g, '<br>'); }
  function ptableHTML() {
    return '<div class="ptable"><table><thead><tr>' + PTABLE.cols.map(function (c) { return '<th scope="col">' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      PTABLE.rows.map(function (r) { return '<tr><th scope="row">' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td><td class="is-point">' + esc(r[2]) + '</td></tr>'; }).join('') + '</tbody></table></div>';
  }
  function paras(s) { return '<div class="acc__text">' + s.split('\n').map(function (p) { return p === '@table' ? ptableHTML() : '<p>' + rich(p) + '</p>'; }).join('') + '</div>'; }
  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function scoresHTML() {
    var last = SCORE.cols.length - 1;
    var two = function (pair) { return esc(pair[0]) + ' <br class="mo-only">' + esc(pair[1]); };
    var head = SCORE.cols.map(function (col, c) {
      /* 마지막 열: PC 「2027학년도 수능」 / 모바일 「27학년도 수능」 */
      return '<th scope="col"' + (c === last ? ' class="is-final"><span class="pc-only">20</span>' : '>') + two(col) + '</th>';
    }).join('');
    var rows = SCORE.rows.map(function (row) {
      return '<tr><th scope="row">' + two(row[0]) + '</th>' + row[1].map(function (v, c) {
        return '<td' + (c === last ? ' class="is-final"' : '') + '>' + v + '</td>';
      }).join('') + '</tr>';
    }).join('');
    return '<div class="scores"><p class="scores__note">' + esc(SCORE.note) + '</p>' +
      '<div class="stable"><table><colgroup><col><col><col><col><col></colgroup>' +
      '<thead><tr><th scope="col">과목</th>' + head + '</tr></thead><tbody>' + rows + '</tbody></table></div></div>';
  }

  function bodyHTML(blocks) {
    var html = '', open = false;
    blocks.forEach(function (b) {
      if (b[0] === 'scores') { html += scoresHTML(); return; }
      if (b[0] === 'h') { if (open) html += '</div>'; html += '<div class="subject"><h4 class="subject__name">' + esc(b[1]) + '</h4>'; open = true; return; }
      html += paras(b[1]);
    });
    if (open) html += '</div>';
    return html;
  }

  /* ── 아코디언: 학생별로 하나씩 (data-qa 0 = 최민서, 1 = 박준혁). 첫 문항만 펼침, 한 번에 하나만 펼침 ── */
  var DATA = [QA, QA_PARK];
  var accs = [].slice.call(document.querySelectorAll('.acc[data-qa]'));
  var setOpen = function (item, open) {
    item.classList.toggle('is-open', open);
    item.querySelector('.acc__head').setAttribute('aria-expanded', String(open));
    item.querySelector('.acc__panel').toggleAttribute('inert', !open);
  };
  accs.forEach(function (acc) {
    var k = acc.getAttribute('data-qa');
    acc.innerHTML = DATA[k].map(function (item, i) {
      var open = i === 0, id = k + '-' + i;
      return '<div class="acc__item' + (open ? ' is-open' : '') + '">' +
        '<h3 class="acc__h"><button class="acc__head" type="button" aria-expanded="' + open + '" aria-controls="acc-panel-' + id + '" id="acc-head-' + id + '">' +
          '<span class="acc__num">' + pad(i + 1) + '</span>' +
          '<span class="acc__q">' + esc(item.q).replace(/\*\*(.+?)\*\*/g, '<em>$1</em>').replace(/\n/g, ' <br class="pc-only">').replace(/\r/g, ' <br class="mo-only">') + '</span>' +
          '<img class="acc__chev" src="assets/ic_chevron_down_28.svg" width="28" height="28" alt="" aria-hidden="true">' +
        '</button></h3>' +
        '<div class="acc__panel" id="acc-panel-' + id + '" role="region" aria-labelledby="acc-head-' + id + '"' + (open ? '' : ' inert') + '>' +
          '<div class="acc__clip"><div class="acc__body">' + bodyHTML(item.b) + '</div></div>' +
        '</div></div>';
    }).join('');
    acc.addEventListener('click', function (e) {
      var head = e.target.closest('.acc__head');
      if (!head) return;
      var item = head.closest('.acc__item');
      var willOpen = !item.classList.contains('is-open');
      if (willOpen) accAnchor(item, '.acc__head');
      acc.querySelectorAll('.acc__item.is-open').forEach(function (el) { setOpen(el, false); });
      if (willOpen) setOpen(item, true);
    });
  });

  /* ── 안내 모달 (영상 공개 예정): 확인 / 딤 클릭 / Esc 로 닫힘 ──
        여는 버튼의 data-modal-open 값이 모달 id. 준비 전인 예시 학생 탭도 같은 방식으로 안내 모달을 엶 */
  [].forEach.call(document.querySelectorAll('dialog.modal'), function (modal) {
    if (typeof modal.showModal !== 'function') return;
    var closeModal = function () {
      modal.classList.remove('is-open');
      setTimeout(function () { modal.close(); }, 200);
    };
    [].forEach.call(document.querySelectorAll('[data-modal-open="' + modal.id + '"]'), function (opener) {
      opener.addEventListener('click', function () {
        modal.showModal();
        requestAnimationFrame(function () { modal.classList.add('is-open'); });
      });
    });
    modal.querySelector('[data-modal-close]').addEventListener('click', closeModal);
    modal.addEventListener('cancel', function (e) { e.preventDefault(); closeModal(); });
    modal.addEventListener('click', function (e) {
      var r = modal.getBoundingClientRect();
      var inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (e.target === modal && !inside) closeModal();
    });
  });

  /* ── 만점 기준 안내 툴팁: 버튼 바로 아래에 겹쳐서 노출 (딤 없음) ──
        PC(마우스): 버튼에 마우스를 올리면 열리고, 버튼·툴팁을 벗어나면 닫힘 (키보드는 포커스로 열림)
        모바일(터치): 버튼을 누르면 열리고, 다시 누르거나 바깥을 누르면 닫힘. Esc 는 공통
        KV 는 넘치는 부분을 잘라내므로 툴팁은 .page 바로 아래에 있고, 열 때와 창 크기가 바뀔 때 버튼 아래로 위치를 맞춤 */
  var tip = document.getElementById('note-tip');
  var tipBtn = document.querySelector('[data-tip-open]');
  if (tip && tipBtn) {
    var pageEl = document.querySelector('.page');
    var placeTip = function () {
      var pr = pageEl.getBoundingClientRect(), br = tipBtn.getBoundingClientRect();
      var mo = window.matchMedia('(max-width: 1023px)').matches;
      var u = mo ? Math.min(pr.width, 600) / 390 : pr.width / 1216;
      var left;
      if (mo) {                                   /* 모바일: 화면 가운데, 꼬리는 버튼 가운데를 가리킴 */
        left = (pr.width - tip.offsetWidth) / 2;
        tip.style.setProperty('--tail-x', (br.left + br.width / 2 - pr.left - left - 7 * u) + 'px');
      } else {                                    /* PC: 버튼 왼쪽에 맞춤, 꼬리는 아이콘 아래 */
        left = br.left - pr.left - 16 * u;
        tip.style.removeProperty('--tail-x');
      }
      tip.style.left = left + 'px';
      tip.style.top = (br.bottom - pr.top + 4 * u) + 'px';
    };
    var setTip = function (open) {
      tipBtn.setAttribute('aria-expanded', String(open));
      if (open) {
        tip.hidden = false;
        placeTip();
        requestAnimationFrame(function () { tip.classList.add('is-open'); });
      } else {
        tip.classList.remove('is-open');
        setTimeout(function () { if (tipBtn.getAttribute('aria-expanded') === 'false') tip.hidden = true; }, 200);
      }
    };
    var tipOpen = function () { return tipBtn.getAttribute('aria-expanded') === 'true'; };
    var hoverMq = window.matchMedia('(hover: hover) and (min-width: 1024px)');
    var leaveTimer = 0;
    var hoverOpen = function () { clearTimeout(leaveTimer); if (!tipOpen()) setTip(true); };
    var hoverClose = function () { clearTimeout(leaveTimer); leaveTimer = setTimeout(function () { if (tipOpen()) setTip(false); }, 150); };   /* 버튼 → 툴팁으로 옮겨 가는 틈을 기다림 */
    [tipBtn, tip].forEach(function (el) {
      el.addEventListener('mouseenter', function () { if (hoverMq.matches) hoverOpen(); });
      el.addEventListener('mouseleave', function () { if (hoverMq.matches) hoverClose(); });
    });
    tipBtn.addEventListener('focus', function () { if (hoverMq.matches) hoverOpen(); });
    tipBtn.addEventListener('blur', function () { if (hoverMq.matches) hoverClose(); });
    /* 클릭: PC는 마우스를 올린 순간 이미 열려 있으므로 닫지 않고 열린 상태를 유지, 모바일은 여닫기 */
    tipBtn.addEventListener('click', function () { if (hoverMq.matches) hoverOpen(); else setTip(!tipOpen()); });
    document.addEventListener('click', function (e) { if (tipOpen() && !tip.contains(e.target) && !tipBtn.contains(e.target)) setTip(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && tipOpen()) { setTip(false); tipBtn.focus(); } });
    window.addEventListener('resize', function () { if (tipOpen()) placeTip(); });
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
  /* ── 학생 탭: 탭을 누르면 같은 화면에서 내용이 바뀜 ──
     두 학생 모두 영상 → 재원 기간 → 인터뷰 (박준혁 = html.is-park). 탭을 바꾸면 아코디언은 첫 문항만 펼친 상태로 초기화 */
  var root = document.documentElement;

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
  var tabSets = [].slice.call(document.querySelectorAll('[data-stabs], [data-stabs-fixed]'));
  var mainTabs = document.querySelector('[data-stabs]');
  var fixedTabs = document.querySelector('[data-stabs-fixed]');
  var selectStudent = function (i) {
    tabSets.forEach(function (set) {
      [].forEach.call(set.querySelectorAll('.stabs__tab'), function (tab, n) {
        tab.classList.toggle('is-on', n === i);
        tab.setAttribute('aria-selected', String(n === i));
      });
    });
    root.classList.toggle('is-park', i === 1);
    accs.forEach(function (acc) {
      [].forEach.call(acc.querySelectorAll('.acc__item'), function (item, n) { setOpen(item, n === 0); });
    });
  };
  tabSets.forEach(function (set) {
    set.addEventListener('click', function (e) {
      var tab = e.target.closest('.stabs__tab');
      if (!tab) return;
      selectStudent(Number(tab.getAttribute('data-student')));
      document.dispatchEvent(new CustomEvent('student:change'));
      /* 상단 고정 탭에서 바꾸면 해당 학생 내용의 처음(탭 위치)으로 이동 */
      if (set === fixedTabs && mainTabs) {
        var y = mainTabs.getBoundingClientRect().top + window.scrollY - headBottom() - 16;
        window.scrollTo({ top: y, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      }
    });
  });

  /* ── 상단 고정 탭: 원래 탭이 GNB 위로 지나간 뒤에는 스크롤 방향과 관계없이 계속 노출.
        탭의 원래 위치로 돌아오면 고정 탭은 사라지고 원래 위치의 탭이 그대로 보임 ── */
  var siteHead = document.querySelector('.site-head');
  function headBottom() { return siteHead ? Math.max(0, siteHead.getBoundingClientRect().bottom) : 0; }
  if (mainTabs && fixedTabs) {
    var updateFixed = function () {
      var hb = headBottom();
      var passed = mainTabs.getBoundingClientRect().bottom < hb;      /* 원래 탭이 GNB 위로 지나감 */
      fixedTabs.style.setProperty('--stabs-top', (hb + 16) + 'px');
      /* 고정 탭을 본문 탭과 같은 폭·같은 가로 위치로 맞추고, 글자·높이도 본문 탭과 같은 비율로 맞춤
         (본문 탭 높이 = 시안 PC 64 · MO 40). 본문 탭이 숨겨진 상태(만점자 1명)에서는 건드리지 않음 */
      var mr = mainTabs.getBoundingClientRect();
      if (mr.width > 0) {
        var baseH = window.matchMedia('(max-width: 1023px)').matches ? 40 : 64;
        fixedTabs.style.setProperty('--u', (mr.height / baseH) + 'px');
        fixedTabs.style.width = mr.width + 'px';
        fixedTabs.style.maxWidth = 'none';
        fixedTabs.style.left = (mr.left + mr.width / 2) + 'px';
      }
      fixedTabs.classList.toggle('is-show', root.classList.contains('is-two') && passed);
    };
    window.addEventListener('scroll', updateFixed, { passive: true });
    window.addEventListener('resize', updateFixed);
    document.addEventListener('student:change', updateFixed);
  }

  /* ── 인터뷰 영상: 썸네일 클릭 시 유튜브 iframe 으로 교체해 재생 (페이지 열 때는 유튜브를 불러오지 않음) ── */
  [].forEach.call(document.querySelectorAll('[data-yt]'), function (box) {
    var poster = box.querySelector('.video__poster');
    poster.addEventListener('click', function () {
      /* 영상이 2개인 탭(박준혁): 다른 영상이 재생 중이면 멈추고 썸네일로 되돌림 (소리가 겹치지 않게) */
      document.dispatchEvent(new CustomEvent('video:play', { detail: box }));
      var f = document.createElement('iframe');
      f.className = 'video__frame';
      f.src = 'https://www.youtube-nocookie.com/embed/' + box.getAttribute('data-yt') + '?playsinline=1&rel=0&autoplay=1';
      f.title = box.getAttribute('data-yt-title') || '인터뷰 영상';
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      f.allowFullscreen = true;
      box.replaceChild(f, poster);
      f.focus();
    });
    /* 다른 학생 탭으로 바꾸면 재생 중인 영상을 멈추고 썸네일로 되돌림 */
    var restore = function () {
      var f = box.querySelector('.video__frame');
      if (f) box.replaceChild(poster, f);
    };
    document.addEventListener('student:change', restore);
    document.addEventListener('video:play', function (e) { if (e.detail !== box) restore(); });
  });
})();
