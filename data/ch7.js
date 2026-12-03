CH.push({
id:7, title:"기타 구문", en:"Special Structures",
units:[
{ id:1, title:"if가 있는 가정법 문장", en:"Conditionals with if",
  points:[
    {t:"가정법 과거 문장 쓰기", f:"If + S + 과거동사(be → were), S + would/could/might + 동사원형", d:"<b>현재 사실과 반대</b>되거나 실현 가능성이 낮은 일을 가정합니다. ‘(지금) ~라면 …할 텐데’. 형태는 과거지만 뜻은 현재입니다.",
     ex:[["If I *had* a time machine, I *would visit* ancient Egypt.","나에게 타임머신이 있다면 고대 이집트를 방문할 텐데."],["If I *were* you, I *would apologize* first.","내가 너라면 먼저 사과할 텐데."]]},
    {t:"가정법 과거완료 문장 쓰기", f:"If + S + had p.p., S + would/could/might + have p.p.", d:"<b>과거 사실과 반대</b>되는 일을 가정합니다. ‘(그때) ~했더라면 …했을 텐데’.",
     ex:[["If she *had left* earlier, she *would have caught* the train.","그녀가 더 일찍 떠났더라면 기차를 탔을 텐데."]]},
    {t:"혼합가정법 문장 쓰기", f:"If + S + had p.p., S + would/could + 동사원형 (+ now)", d:"<b>과거의 일</b>이 <b>현재</b>에 영향을 미치는 상황을 가정합니다. ‘(그때) ~했더라면 (지금) …할 텐데’. 주절에 now, today 같은 표현이 단서입니다.",
     ex:[["If we *had saved* more money, we *could buy* a bigger house now.","우리가 돈을 더 모았더라면 지금 더 큰 집을 살 수 있을 텐데."]]}
  ],
  sets:[
    {t:"유형 연습 1 · 문장 분석 & 어구 배열", pq:"가정법 주절의 동사 덩어리를 모두 탭하여 고르시오.", items:[
      P("If I had a time machine, I [[would visit]] ancient Egypt."),
      P("If she had left earlier, she [[would have caught]] the train."),
      P("If we had saved more money, we [[could buy]] a bigger house now."),
      P("If I were you, I [[would apologize]] to her first."),
      O("내가 새라면 하늘을 날 수 있을 텐데.","were / a bird, / I / could fly","If I","in the sky."),
      O("그가 나에게 사실을 말했더라면 나는 화나지 않았을 텐데.","had told / me / the truth, / I / wouldn't have been","If he","angry."),
      O("내가 어젯밤에 잘 잤더라면 지금 피곤하지 않을 텐데.","had slept / well / last night, / I / wouldn't be","If I","tired now."),
      O("네가 더 열심히 연습한다면 대회에서 이길 텐데.","practiced / harder, / you / would win","If you","the contest.")
    ]},
    {t:"유형 연습 2 · 어법·문장 전환·영작", items:[
      F("If I have enough money, I would buy a new laptop.","have","had","주절이 would + 동사원형인 가정법 과거 → if절은 과거시제"),
      F("If it hadn't rained, we would go to the beach yesterday.","would go","would have gone","yesterday의 과거 사실과 반대 → 가정법 과거완료"),
      W("다음 문장을 가정법 문장으로 바꿔 쓰시오.",null,"If I knew her phone number, I could call her","",".",{src:"As I don't know her phone number, I can't call her."}),
      W("다음 문장을 가정법 문장으로 바꿔 쓰시오.",null,"If he had worn a helmet, he wouldn't have gotten hurt || If he had worn a helmet, he would not have gotten hurt || If he had worn a helmet, he wouldn't have got hurt","",".",{src:"Because he didn't wear a helmet, he got hurt."}),
      W("그때 그 제안을 받아들였더라면 나는 지금 뉴욕에 살고 있을 텐데.","(accept, the offer, then, live in New York)","If I had accepted the offer then, I would live in New York now || If I had accepted the offer then, I would be living in New York now","",".",{cond:"혼합가정법을 사용하시오."})
    ]},
    {t:"서술형 실전 정복", items:[
      PS("A World Without Bees","Imagine a world without bees. If bees (A) {{disappear|disappeared*}}, many plants would not be able to produce fruit. In fact, if bees had not pollinated crops for thousands of years, early humans (B) {{wouldn't survive|would not have survived*}}. __만약 우리가 지금 행동하지 않는다면, 우리 아이들은 사과를 결코 맛보지 못할지도 모른다.__ That is why scientists say we (C) {{should*|would}} protect bees today.",[
        O("윗글의 밑줄 친 우리말과 같도록 주어진 어구를 배열하시오.","if / we / didn't act / now, / our children / might never taste","","apples."),
        W("다음 문장을 가정법 문장으로 바꿔 쓰시오.",null,"If people didn't use so many pesticides, many bees wouldn't die || If people did not use so many pesticides, many bees would not die","",".",{src:"Because people use so many pesticides, many bees die."})
      ],{selkind:"문맥·어법상",ex:"(A) 주절 would not be → 가정법 과거 disappeared (B) 과거 사실의 반대 → would not have survived (C) ‘~해야 한다’ → should"})
    ]}
  ]
},
{ id:2, title:"if가 없는 가정법 문장", en:"Conditionals without if",
  points:[
    {t:"if가 생략된 가정법 문장 쓰기", f:"Were + S ~ / Had + S + p.p. ~ / Should + S + V ~", d:"가정법의 if를 생략하면 <b>주어와 동사(조동사)가 도치</b>됩니다.",
     ex:[["*Had I known* the truth, I would have told you. (= If I had known)","내가 진실을 알았더라면 너에게 말했을 텐데."],["*Were I* rich, I would travel the world. (= If I were)","내가 부자라면 세계를 여행할 텐데."]]},
    {t:"Without 가정법 문장 쓰기", f:"Without(= But for) + 명사, 가정법 주절", d:"‘~이 없다면’은 If it were not for, ‘~이 없었다면’은 If it had not been for로 바꿔 쓸 수 있습니다.",
     ex:[["*Without your help*, I couldn't finish this project.","너의 도움이 없다면 나는 이 프로젝트를 끝낼 수 없을 텐데."],["*But for* the map, we would have gotten lost.","그 지도가 없었다면 우리는 길을 잃었을 텐데."]]},
    {t:"I wish 가정법 문장 쓰기", f:"I wish + S + 과거동사 / had p.p.", d:"현재 이룰 수 없는 소망은 I wish + 가정법 과거, 과거에 대한 아쉬움은 I wish + 가정법 과거완료로 씁니다.",
     ex:[["I wish I *could speak* Chinese fluently.","내가 중국어를 유창하게 할 수 있으면 좋을 텐데."],["I wish I *had studied* harder last year.","작년에 더 열심히 공부했더라면 좋을 텐데."]]},
    {t:"as if 가정법 문장 쓰기", f:"as if + S + 과거동사 / had p.p.", d:"‘마치 ~인 것처럼’(현재 사실 반대)은 as if + 과거, ‘마치 ~였던 것처럼’(과거 사실 반대)은 as if + 과거완료를 씁니다.",
     ex:[["He talks *as if he knew* everything.","그는 마치 모든 것을 아는 것처럼 말한다."],["She looked *as if she had seen* a ghost.","그녀는 마치 유령을 본 것처럼 보였다."]]}
  ],
  sets:[
    {t:"유형 연습 1 · 문장 분석 & 어구 배열", pq:"가정의 의미를 담은 부분(조건·소망·비유)을 모두 탭하여 고르시오.", items:[
      P("[[Had I known the truth]], I would have told you."),
      P("[[Without your help]], I couldn't finish this project."),
      P("I wish [[I could speak Chinese fluently]]."),
      P("He talks [[as if he knew everything]]."),
      O("내가 너라면 그 셔츠를 사지 않을 텐데.","were / I / you, / I / wouldn't buy","","that shirt."),
      O("물이 없다면 어떤 생명체도 살 수 없을 것이다.","without / water, / no living thing / could survive","","."),
      O("내가 어렸을 때 피아노를 배웠더라면 좋을 텐데.","wish / I / had learned / the piano","I","when I was young."),
      O("그녀는 마치 유령을 본 것처럼 보였다.","looked / as if / she / had seen / a ghost","She",".")
    ]},
    {t:"유형 연습 2 · 어법·문장 전환", items:[
      F("I wish I am taller than my brother.","am","were","현재 사실과 반대되는 소망 → I wish + 가정법 과거"),
      F("Had he not helped me, I would fail the exam last year.","would fail","would have failed","last year의 과거 사실 반대 → would have p.p."),
      W("Without을 사용하여 같은 뜻의 문장으로 바꿔 쓰시오.",null,"Without music, life would be boring || But for music, life would be boring","",".",{src:"If it were not for music, life would be boring."}),
      W("I wish 가정법을 사용하여 같은 뜻의 문장으로 바꿔 쓰시오.",null,"I wish I had gone to the party","",".",{src:"I'm sorry that I didn't go to the party."}),
      W("if를 생략하여 다음 문장을 바꿔 쓰시오.",null,"Had I known about the sale, I would have bought the shoes","",".",{src:"If I had known about the sale, I would have bought the shoes."})
    ]},
    {t:"서술형 실전 정복", items:[
      PS("If Only","Sometimes I wish I (A) {{can|could*}} go back in time. (B) {{I had|Had I*}} listened to my coach, I would have won the final match last year. My friends act as if nothing (C) {{has|had*}} happened, but I still remember it clearly. __그 실패가 없었다면, 나는 지금처럼 열심히 연습하지 않을 것이다.__",[
        O("윗글의 밑줄 친 우리말과 같도록 주어진 어구를 배열하시오.","without / that failure, / I / wouldn't practice / as hard as","","I do now."),
        W("윗글의 (B)가 포함된 문장을 if를 사용하여 바꿔 쓰시오.",null,"If I had listened to my coach","",", I would have won the final match last year.")
      ],{selkind:"어법상",ex:"(A) I wish + 가정법 과거 → could (B) if 생략 도치 → Had I (C) 과거 일에 대한 as if 가정법 → had happened"})
    ]}
  ]
},
{ id:3, title:"원급 · 비교급 비교가 쓰인 문장", en:"Comparisons: as ~ as & -er than",
  points:[
    {t:"원급 비교와 원급 관련 표현 쓰기", f:"as + 원급 + as · not as(so) ~ as · 배수사 + as ~ as · as ~ as possible", d:"‘…만큼 ~한’은 as ~ as, ‘…만큼 ~하지 않은’은 not as(so) ~ as. ‘…의 몇 배만큼 ~한’은 twice / three times / half + as ~ as. ‘가능한 한 ~하게’는 as ~ as possible = as ~ as + S + can(could).",
     ex:[["My bag is *twice as heavy as* yours.","내 가방은 네 것보다 두 배 무겁다."],["Please answer *as quickly as possible*.","가능한 한 빨리 대답해 주세요."]]},
    {t:"비교급 비교와 비교급 관련 표현 쓰기", f:"비교급 + than · much/even/far/still + 비교급 · the 비교급 ~, the 비교급 … · 비교급 and 비교급", d:"비교급을 강조할 때 very는 쓸 수 없습니다. ‘~할수록 더 …하다’는 the 비교급, the 비교급, ‘점점 더 ~한’은 비교급 and 비교급입니다.",
     ex:[["This phone is *much cheaper than* that one.","이 전화기는 저것보다 훨씬 더 싸다."],["*The more* you read, *the more* you learn.","더 많이 읽을수록 더 많이 배운다."],["It is getting *colder and colder*.","날씨가 점점 더 추워지고 있다."]]}
  ],
  sets:[
    {t:"유형 연습 1 · 문장 분석 & 어구 배열", pq:"비교 표현 덩어리를 모두 탭하여 고르시오.", items:[
      P("My bag is [[twice as heavy as yours]]."),
      P("Please answer [[as quickly as possible]]."),
      P("This phone is [[much cheaper than that one]]."),
      P("It is getting [[colder and colder]] these days."),
      O("이 강은 저 강보다 세 배 더 길다.","is / three times / as long as","This river","that one."),
      O("나는 가능한 한 빨리 달렸다.","ran / as fast as / I / could","I","."),
      O("네가 더 많이 웃을수록 너는 더 행복해질 것이다.","the more / you / smile, / the happier / you / will be","","."),
      O("오늘은 어제보다 훨씬 더 따뜻하다.","is / much / warmer / than","Today","yesterday.")
    ]},
    {t:"유형 연습 2 · 어법·문장 전환·영작", items:[
      F("Her new song is very better than her last one.","very","much || even || far || a lot || still","비교급 강조에는 very를 쓸 수 없다."),
      F("The higher we climbed, the cold it became.","the cold","the colder","「the 비교급, the 비교급」 구문"),
      W("not as ~ as를 사용하여 같은 뜻의 문장으로 바꿔 쓰시오.",null,"Minsu is not as tall as Jinho || Minsu is not so tall as Jinho || Minsu isn't as tall as Jinho","",".",{src:"Jinho is taller than Minsu."}),
      W("이 상자는 저 상자의 절반만큼 무겁다.","(half, heavy)","This box is half as heavy as that one || This box is half as heavy as that box","","."),
      W("기술은 점점 더 발전하고 있다.","(technology, advanced, become)","Technology is becoming more and more advanced","",".",{cond:"「비교급 and 비교급」을 사용하시오."})
    ]},
    {t:"서술형 실전 정복", items:[
      PS("Clever Giants","Elephants are (A) {{very|much*}} smarter than many people think. They can remember water holes (B) {{as farther as|as far as*}} 50 kilometers away. Also, an elephant's brain is about three times (C) {{heavier|as heavy*}} as a human brain. __코끼리는 나이가 들수록 더 현명해진다.__",[
        O("윗글의 밑줄 친 우리말과 같도록 주어진 어구를 배열하시오.","the older / elephants / get, / the wiser / they / become","","."),
        W("다음 문장을 not as ~ as를 사용하여 같은 뜻으로 바꿔 쓰시오.",null,"A human brain is not as heavy as an elephant's brain || A human brain is not so heavy as an elephant's brain || A human brain isn't as heavy as an elephant's brain","",".",{src:"A human brain is lighter than an elephant's brain."})
      ],{selkind:"어법상",ex:"(A) 비교급 강조 much (B) as + 원급 + as (C) 배수사 + as + 원급 + as"})
    ]}
  ]
},
{ id:4, title:"최상급 비교가 쓰인 문장", en:"Superlatives",
  points:[
    {t:"최상급 비교와 최상급 관련 표현 쓰기", f:"the + 최상급 (+ in/of) · one of the 최상급 + 복수명사 · the 최상급 + 명사 + (that) S have ever p.p.", d:"‘가장 ~한’은 the + 최상급, ‘가장 ~한 것들 중 하나’는 one of the + 최상급 + <b>복수명사</b>, ‘지금까지 ~한 것 중 가장 …한’은 현재완료 경험과 함께 씁니다.",
     ex:[["She is *one of the most talented singers* in Korea.","그녀는 한국에서 가장 재능 있는 가수 중 한 명이다."],["This is *the best pizza I have ever eaten*.","이것은 내가 지금까지 먹어 본 것 중 최고의 피자이다."]]},
    {t:"원급과 비교급을 이용한 최상급 표현 쓰기", f:"No (other) + 단수명사 ~ as(so) 원급 as / 비교급 than · 비교급 than any other + 단수명사 · 비교급 than all the other + 복수명사", d:"원급과 비교급으로도 최상급의 의미를 나타낼 수 있습니다. any other 뒤에는 <b>단수명사</b>, all the other 뒤에는 <b>복수명사</b>를 씁니다.",
     ex:[["*No other mountain* in the world is *as high as* Everest.","세계의 어떤 산도 에베레스트만큼 높지 않다."],["Everest is *higher than any other mountain* in the world.","에베레스트는 세계의 다른 어떤 산보다 높다."]]}
  ],
  sets:[
    {t:"유형 연습 1 · 문장 분석 & 어구 배열", pq:"최상급 의미를 나타내는 덩어리를 모두 탭하여 고르시오.", items:[
      P("Mount Everest is [[the highest mountain in the world]]."),
      P("She is [[one of the most talented singers]] in Korea."),
      P("This is [[the best pizza I have ever eaten]]."),
      P("Time is [[more precious than any other thing]]."),
      O("그것은 내가 본 영화 중 가장 무서운 영화였다.","was / the scariest movie / I / had / ever seen","It","."),
      O("러시아는 세계에서 가장 큰 나라들 중 하나이다.","is / one of / the largest countries","Russia","in the world."),
      O("우리 반의 어떤 학생도 Jake만큼 빠르지 않다.","no other / student / in my class / is / as fast as","","Jake."),
      O("서울은 한국의 다른 어떤 도시보다 더 크다.","is / bigger / than / any other city","Seoul","in Korea.")
    ]},
    {t:"유형 연습 2 · 어법·문장 전환·영작", items:[
      F("He is one of the smartest student in our school.","student","students","one of the + 최상급 + 복수명사"),
      F("Blue whales are bigger than any other animals on Earth.","animals","animal","any other + 단수명사"),
      W("Nothing을 사용하여 같은 뜻의 문장으로 바꿔 쓰시오.",null,"Nothing is more important than health in life || Nothing in life is more important than health || Nothing is as important as health in life || Nothing in life is as important as health || Nothing is so important as health in life","",".",{src:"Health is the most important thing in life."}),
      W("이것은 내가 지금까지 읽은 책 중에서 가장 재미있는 책이다.","(the most interesting, ever, read)","This is the most interesting book I have ever read || This is the most interesting book that I have ever read || This is the most interesting book I've ever read","","."),
      W("나일강은 세계의 다른 모든 강들보다 더 길다.","(the Nile, long, all the other rivers)","The Nile is longer than all the other rivers in the world","",".")
    ]},
    {t:"서술형 실전 정복", items:[
      PS("The Speed Champion","The cheetah is the (A) {{faster|fastest*}} land animal in the world. It can run faster than any other (B) {{animals|animal*}} on land, reaching speeds of 110 km per hour. However, it is not a good long-distance runner. (C) {{Any|No*}} other big cat gets tired as quickly as the cheetah. __그것은 내가 지금까지 배운 것 중 가장 놀라운 사실이다.__",[
        O("윗글의 밑줄 친 우리말과 같도록 주어진 어구를 배열하시오.","is / the most surprising fact / I / have / ever learned","That","."),
        W("No other를 사용하여 같은 뜻의 비교급 문장으로 바꿔 쓰시오.",null,"No other land animal in the world is faster than the cheetah || No other land animal is faster than the cheetah","",".",{src:"The cheetah is the fastest land animal in the world."})
      ],{selkind:"어법상",ex:"(A) the + 최상급 (B) any other + 단수명사 (C) No other + 단수명사 ~ as 원급 as"})
    ]}
  ]
},
{ id:5, title:"병렬구조가 쓰인 문장", en:"Parallel Structure",
  points:[
    {t:"등위접속사의 병렬구조 쓰기", f:"A and / but / or B (A와 B는 같은 문법 형태)", d:"등위접속사로 연결되는 요소는 품사와 형태가 같아야 합니다(명사-명사, to-V - to-V, V-ing - V-ing, 형용사-형용사).",
     ex:[["She likes *reading*, *painting*, and *hiking*.","그녀는 독서, 그림 그리기, 하이킹을 좋아한다."],["The plan was *simple* but *effective*.","그 계획은 단순했지만 효과적이었다."]]},
    {t:"상관접속사의 병렬구조 쓰기", f:"both A and B · either A or B · neither A nor B · not only A but also B(= B as well as A)", d:"짝을 이루는 접속사도 A와 B의 형태를 맞춥니다. 수일치: both A and B는 <b>복수</b>, 나머지는 <b>B에</b> 일치시킵니다(B as well as A는 B에 일치).",
     ex:[["He is *not only a singer but also an actor*.","그는 가수일 뿐만 아니라 배우이기도 하다."],["*Neither* my sister *nor* my parents *like* spicy food.","내 여동생도 부모님도 매운 음식을 좋아하지 않는다."]]}
  ],
  sets:[
    {t:"유형 연습 1 · 문장 분석 & 어구 배열", pq:"병렬로 연결된 요소들을 모두 탭하여 고르시오.", items:[
      P("She likes [[reading]], [[painting]], and [[hiking]]."),
      P("The plan was [[simple]] but [[effective]]."),
      P("You can [[call me]] or [[send me an email]]."),
      P("He is not only [[a singer]] but also [[an actor]]."),
      O("그는 노래를 부를 뿐만 아니라 춤도 춘다.","not only / sings / but also / dances","He","."),
      O("너와 나 둘 중 한 명은 그 회의에 참석해야 한다.","either / you / or / I / have to","","attend the meeting."),
      O("그녀는 영어와 스페인어 둘 다 말할 수 있다.","can speak / both / English / and / Spanish","She","."),
      O("나는 아침을 먹고, 이를 닦고, 학교에 갔다.","ate breakfast, / brushed my teeth, / and / went to school","I",".")
    ]},
    {t:"유형 연습 2 · 어법·문장 전환·영작", items:[
      F("She enjoys swimming, biking, and to run.","to run","running","동명사 swimming, biking과 병렬 → running"),
      F("Neither my sister nor my parents likes spicy food.","likes","like","neither A nor B는 B(my parents)에 수일치"),
      W("not only A but also B를 사용하여 한 문장으로 쓰시오.",null,"He is not only smart but also kind","",".",{src:"He is smart. He is also kind."}),
      W("그 방은 넓을 뿐만 아니라 밝기도 하다.","(bright, spacious, as well as)","The room is bright as well as spacious","",".",{cond:"B as well as A를 사용하시오."}),
      W("너는 지금 떠나거나 여기서 밤을 보낼 수 있다.","(either, leave now, spend the night here)","You can either leave now or spend the night here","",".")
    ]},
    {t:"서술형 실전 정복", items:[
      PS("The Power of Music","Learning a musical instrument is good for both the brain (A) {{or|and*}} the heart. It improves memory, focus, and (B) {{creative|creativity*}}. Not only children but also adults (C) {{benefits|benefit*}} from music lessons. __너는 노래를 부르거나 악기를 연주함으로써 음악을 즐길 수 있다.__",[
        O("윗글의 밑줄 친 우리말과 같도록 주어진 어구를 배열하시오.","either / singing / or / playing / an instrument","You can enjoy music by","."),
        F("Playing an instrument makes people calm and happily.","happily","happy","목적격 보어 calm(형용사)과 병렬 → happy",{q:"윗글을 바탕으로 쓴 다음 문장에서 어법상 틀린 부분을 고치시오."})
      ],{selkind:"어법상",ex:"(A) both A and B (B) 명사 memory, focus와 병렬 → creativity (C) not only A but also B는 B(adults)에 수일치 → benefit"})
    ]}
  ]
},
{ id:6, title:"강조 표현이 쓰인 문장", en:"Emphasis",
  points:[
    {t:"it-that 강조 구문 쓰기", f:"It is/was + 강조할 말 + that ~", d:"주어·목적어·부사(구)를 It is/was와 that 사이에 넣어 ‘~한 것은 바로 …이다’로 강조합니다. 강조 대상이 사람이면 who, 사물이면 which, 시간이면 when, 장소면 where도 쓸 수 있습니다. 동사는 강조할 수 없습니다.",
     ex:[["It was *my grandmother* that taught me how to knit.","나에게 뜨개질하는 법을 가르쳐 준 사람은 바로 할머니였다."],["It is *in this café* that I first met my best friend.","내가 가장 친한 친구를 처음 만난 곳은 바로 이 카페이다."]]},
    {t:"일반동사를 강조하는 do 쓰기", f:"do / does / did + 동사원형", d:"‘정말로 ~하다’라는 뜻으로 일반동사를 강조합니다. 수·시제는 do에 표시하고 뒤에는 <b>동사원형</b>을 씁니다.",
     ex:[["I *did finish* my homework, but I left it at home.","나는 정말로 숙제를 끝냈지만 집에 두고 왔다."]]},
    {t:"강조 용법의 재귀대명사 쓰기", f:"명사 + 재귀대명사 / 문장 끝 재귀대명사", d:"‘직접, 스스로’라는 의미로 주어·목적어를 강조하며, 생략해도 문장이 성립합니다.",
     ex:[["The president *himself* answered the letter.","대통령이 직접 그 편지에 답했다."]]}
  ],
  sets:[
    {t:"유형 연습 1 · 문장 분석 & 어구 배열", pq:"강조되고 있는 부분(또는 강조어)을 모두 탭하여 고르시오.", items:[
      P("It was [[my grandmother]] that taught me how to knit."),
      P("It is [[in this café]] that I first met my best friend."),
      P("I [[did]] finish my homework, but I left it at home."),
      P("The president [[himself]] answered the letter."),
      O("내가 길에서 발견한 것은 바로 지갑이었다.","it / was / a wallet / that / I / found","","on the street."),
      O("그 대회에서 우승한 사람은 바로 Mina였다.","it / was / Mina / who / won","","the contest."),
      O("나는 너의 도움에 정말로 감사한다.","do / appreciate / your help","I","."),
      O("그 아이들이 직접 그 일을 했다.","the children / themselves / did","","the work.")
    ]},
    {t:"유형 연습 2 · 어법·문장 전환·영작", items:[
      F("It was yesterday which I lost my umbrella.","which","that || when","시간 부사를 강조하는 It ~ that 구문 → that(when)"),
      F("She does looks tired today.","looks","look","강조의 does 뒤에는 동사원형"),
      W("Jake를 강조하는 It ~ that 강조 구문으로 바꿔 쓰시오.",null,"It was Jake that broke the window || It was Jake who broke the window","",".",{src:"Jake broke the window."}),
      W("at the library를 강조하는 It ~ that 강조 구문으로 바꿔 쓰시오.",null,"It was at the library that I met him last Sunday","",".",{src:"I met him at the library last Sunday."}),
      W("나는 그 영화를 정말 즐겼다.","(do, enjoy, the movie)","I did enjoy the movie || I really did enjoy the movie","",".",{cond:"조동사 do를 사용하여 동사를 강조하시오."})
    ]},
    {t:"서술형 실전 정복", items:[
      PS("Edison's Team","Many people think Thomas Edison invented the light bulb alone. However, it was a team of workers (A) {{what|that*}} helped him test thousands of materials. Edison (B) {{was|did*}} work extremely hard, but he also relied on others. In fact, he (C) {{him|himself*}} once said that he had many helpers. __세상을 바꾼 것은 바로 그들의 협력이었다.__",[
        O("윗글의 밑줄 친 우리말과 같도록 주어진 어구를 배열하시오.","it / was / their teamwork / that / changed","","the world."),
        W("in New Jersey를 강조하는 It ~ that 강조 구문으로 바꿔 쓰시오.",null,"It was in New Jersey that Edison's team tested the materials","",".",{src:"Edison's team tested the materials in New Jersey."})
      ],{selkind:"어법상",ex:"(A) It ~ that 강조 구문 (B) 일반동사 work를 강조하는 did (C) 주어를 강조하는 재귀대명사 himself"})
    ]}
  ]
},
{ id:7, title:"도치 구문이 쓰인 문장", en:"Inversion",
  points:[
    {t:"부사구 도치 구문 쓰기", f:"장소·방향 부사구 + 동사 + 주어", d:"장소나 방향의 부사구가 문장 앞으로 나오면 주어와 동사가 도치됩니다. 단, 주어가 <b>대명사</b>이면 도치하지 않습니다.",
     ex:[["On the hill *stood an old castle*.","언덕 위에 오래된 성 하나가 서 있었다."],["Here *comes the bus*! / Here *it comes*!","버스가 온다! / 그것이 온다!"]]},
    {t:"부정어구 도치 구문 쓰기", f:"Never · Hardly · Seldom · Little · Not until · Only + 부사(구/절) + 조동사 + S + V", d:"부정어(구)가 문장 앞에 오면 의문문 어순으로 도치됩니다. 일반동사는 do/does/did를 사용합니다.",
     ex:[["Never *have I seen* such a beautiful sunset.","나는 그렇게 아름다운 석양을 본 적이 없다."],["Little *did she know* about the party.","그녀는 파티에 대해 거의 알지 못했다."]]},
    {t:"보어 도치 구문 쓰기", f:"형용사 보어 + be동사 + 주어", d:"보어를 강조하려고 문장 앞으로 보내면 「보어 + 동사 + 주어」 순서가 됩니다.",
     ex:[["*Happy are* those who help others.","다른 사람을 돕는 사람들은 행복하다."]]},
    {t:"so / neither 도치 구문 쓰기", f:"so + 동사 + 주어(긍정) / neither + 동사 + 주어(부정)", d:"‘~도 그렇다’는 so, ‘~도 그렇지 않다’는 neither를 쓰며, 앞 문장의 동사 종류(be/조동사/do)와 시제에 맞춥니다.",
     ex:[["I liked the movie, and *so did my friend*.","나는 그 영화가 좋았고, 내 친구도 그랬다."],["I can't swim, and *neither can my brother*.","나는 수영을 못 하고, 내 남동생도 못 한다."]]}
  ],
  sets:[
    {t:"유형 연습 1 · 문장 분석 & 어구 배열", pq:"도치된 「동사 + 주어」 부분을 모두 탭하여 고르시오.", items:[
      P("On the hill [[stood an old castle]]."),
      P("Never [[have I seen]] such a beautiful sunset."),
      P("Little [[did she know]] about the surprise party."),
      P("I can't swim, and neither [[can my brother]]."),
      O("문 앞에 커다란 상자가 놓여 있었다.","lay / a huge box","In front of the door","."),
      O("나는 그렇게 맛있는 음식을 먹어 본 적이 거의 없다.","have / I / eaten / such delicious food","Seldom","."),
      O("그 소식을 듣고 나서야 비로소 그는 울기 시작했다.","did / he / start / to cry","Only after he heard the news","."),
      O("나는 그 영화가 좋았고, 내 친구도 그랬다.","and / so / did / my friend","I liked the movie,",".")
    ]},
    {t:"유형 연습 2 · 어법·문장 전환·영작", items:[
      F("Hardly I could believe my eyes.","I could","could I","부정어 Hardly가 문두에 오면 조동사와 주어가 도치된다."),
      F("Here the bus comes!","the bus comes","comes the bus","Here 뒤에 명사 주어가 오면 「동사 + 주어」로 도치"),
      W("Never로 시작하는 도치 문장으로 바꿔 쓰시오.",null,"Never have I felt so happy","",".",{src:"I have never felt so happy."}),
      W("나는 피자를 좋아하지 않고, 내 여동생도 그렇다.","(neither, my sister)","and neither does my sister","I don't like pizza,","."),
      W("Not until로 시작하는 도치 문장으로 바꿔 쓰시오.",null,"Not until yesterday did I know the truth","",".",{src:"I didn't know the truth until yesterday."})
    ]},
    {t:"서술형 실전 정복", items:[
      PS("The Mountain Temple","At the top of the mountain (A) {{a small temple stands|stands a small temple*}}. Rarely (B) {{visitors reach|do visitors reach*}} it in winter because the path is icy. I climbed it last spring, and so (C) {{was|did*}} my father. __그렇게 평화로운 장소를 나는 한 번도 본 적이 없었다.__",[
        O("윗글의 밑줄 친 우리말과 같도록 주어진 어구를 배열하시오.","had / I / seen / such a peaceful place","Never","."),
        W("Seldom으로 시작하는 도치 문장으로 바꿔 쓰시오.",null,"Seldom do people climb the mountain in winter","",".",{src:"People seldom climb the mountain in winter."})
      ],{selkind:"어법상",ex:"(A) 장소 부사구 도치 → stands a small temple (B) 부정어 Rarely 도치 → do visitors reach (C) 앞 동사 climbed(일반동사 과거) → so did"})
    ]}
  ]
},
{ id:8, title:"부정 · 동격 · 생략이 쓰인 문장", en:"Negation, Apposition & Ellipsis",
  points:[
    {t:"부분부정 · 전체부정을 나타내는 문장 쓰기", f:"not + all / every / always / both / necessarily (부분부정) · no / none / never / neither (전체부정)", d:"부분부정은 ‘모두(항상) ~인 것은 아니다’, 전체부정은 ‘아무도(결코) ~않다’입니다.",
     ex:[["*Not all* the students could answer the question.","모든 학생들이 그 질문에 답할 수 있었던 것은 아니다."],["*None of* my friends knew the answer.","내 친구들 중 아무도 답을 몰랐다."]]},
    {t:"동격을 나타내는 콤마(,), of, that 쓰기", f:"명사, 명사 · 명사 of 명사 · fact / news / idea / belief + that절", d:"명사를 다른 말로 보충 설명하는 것을 동격이라고 합니다. 동격의 that 뒤에는 <b>완전한 절</b>이 옵니다(관계대명사 that과의 차이).",
     ex:[["Mr. Park, *our new science teacher*, is very funny.","우리의 새 과학 선생님인 박 선생님은 매우 재미있다."],["The news *that he won the lottery* spread quickly.","그가 복권에 당첨되었다는 소식은 빠르게 퍼졌다."]]},
    {t:"반복되는 어구와 「주어 + be동사」 생략하기", f:"when / while / if / though + (S + be) + 형용사·분사·명사", d:"앞에 나온 어구의 반복을 피하거나, 부사절의 주어가 주절과 같을 때 「주어 + be동사」를 생략할 수 있습니다.",
     ex:[["*When (he was) young*, he lived near the beach.","어렸을 때 그는 바닷가 근처에 살았다."],["You can use my phone *if (it is) necessary*.","필요하면 내 전화기를 써도 된다."]]}
  ],
  sets:[
    {t:"유형 연습 1 · 문장 분석 & 어구 배열", pq:"앞의 명사를 보충 설명하는 동격 부분을 모두 탭하여 고르시오.", items:[
      P("Mr. Park, [[our new science teacher]], is very funny."),
      P("The news [[that he had won the lottery]] spread quickly."),
      P("I have always wanted to visit the city [[of Rome]]."),
      P("She came up with the idea [[that we should start a school band]]."),
      O("모든 학생들이 그 질문에 답할 수 있었던 것은 아니다.","not / all / the students / could answer","","the question."),
      O("부자들이 항상 행복한 것은 아니다.","the rich / are / not / always / happy","","."),
      O("어렸을 때 그는 바닷가 근처에 살았다.","when / young, / he / lived","","near the beach."),
      O("우리가 이길 수 있다는 믿음이 우리를 강하게 만들었다.","the belief / that / we / could win / made","","us strong.")
    ]},
    {t:"유형 연습 2 · 어법·조건 영작", items:[
      F("The fact which she lied made me angry.","which","that","뒤에 완전한 절 + fact의 내용 설명 → 동격의 that"),
      F("While walk in the park, I saw a squirrel.","walk","walking","While (I was) walking에서 「주어 + be동사」가 생략된 형태"),
      W("모든 사람이 그 계획에 동의하는 것은 아니다.","(not, everyone, agree with, the plan)","Not everyone agrees with the plan","",".",{cond:"부분부정을 사용하시오."}),
      W("그 학생들 중 아무도 숙제를 하지 않았다.","(none of, do, homework)","None of the students did their homework || None of the students did the homework || None of the students did homework","",".",{cond:"전체부정을 사용하시오."}),
      W("「주어 + be동사」를 생략하여 부사절을 바꿔 쓰시오.",null,"When a child","",", he wanted to be a pilot.",{src:"When he was a child, he wanted to be a pilot."})
    ]},
    {t:"서술형 실전 정복", items:[
      PS("Working in Teams","Not (A) {{no|every*}} student enjoys group projects. Some feel that others don't work as hard as they do. However, the idea (B) {{what|that*}} teamwork teaches important life skills is widely accepted. (C) {{Despite|When*}} working in teams, students learn to listen and compromise. __완벽한 팀을 만드는 것이 항상 쉬운 것은 아니다__, but every team can improve.",[
        O("윗글의 밑줄 친 우리말과 같도록 주어진 어구를 배열하시오.","building / a perfect team / is / not / always / easy","",", but every team can improve."),
        W("윗글의 (C)가 포함된 부분을 생략된 말을 살려 완전한 절로 쓰시오.",null,"When they are working in teams || When students are working in teams","",", students learn to listen and compromise.")
      ],{selkind:"어법상",ex:"(A) Not every ~: 부분부정 (B) idea의 내용을 설명하는 동격의 that (완전한 절) (C) When (they are) working ~: 「주어 + be동사」 생략"})
    ]}
  ]
}
],
test:[
  O("내가 더 키가 크다면 농구팀에 들어갈 수 있을 텐데.","were / taller, / I / could join","If I","the basketball team."),
  O("그는 마치 그 사고를 직접 본 것처럼 말한다.","talks / as if / he / had seen","He","the accident himself."),
  O("이것은 이 박물관에서 가장 오래된 그림들 중 하나이다.","is / one of / the oldest paintings","This","in this museum."),
  O("내가 그 진실을 알게 된 것은 바로 어제였다.","it / was / yesterday / that / I / learned","","the truth."),
  F("If I had woken up earlier, I wouldn't miss the bus this morning.","wouldn't miss","wouldn't have missed || would not have missed","this morning의 과거 사실 반대 → 가정법 과거완료"),
  F("Not only my friends but also my brother were at the party.","were","was","not only A but also B는 B(my brother)에 수일치"),
  F("Little I knew that she was planning a party for me.","I knew","did I know","부정어 Little 도치 → did I know"),
  W("Without을 사용하여 같은 뜻의 문장으로 바꿔 쓰시오.",null,"Without his advice, I would have made a big mistake || But for his advice, I would have made a big mistake","",".",{src:"If it had not been for his advice, I would have made a big mistake."}),
  W("네가 더 많이 연습할수록 너는 더 자신감이 생길 것이다.","(the more, practice, the more confident)","The more you practice, the more confident you will become || The more you practice, the more confident you will be || The more you practice, the more confident you'll become || The more you practice, the more confident you'll be","","."),
  M("다음 중 어법상 올바른 문장을 고르시오.",["I wish I can fly like a bird.","Never I have seen such a big dog.","She is taller than any other girls in her class.","He likes jogging, swimming, and to ski.","Not every story has a happy ending."],4,"부분부정 Not every + 단수명사 + 단수동사 (O). ① could ② have I seen ③ girl ④ skiing"),
  PS("The Island of Long Life","On a small Japanese island (A) {{lives|live*}} some of the oldest people in the world. Many of them are over 100, and not (B) {{every|all*}} of them have ever been seriously ill. Scientists believe it is their simple diet and active lifestyle (C) {{that*|what}} keep them healthy. __만약 우리가 그들처럼 산다면 우리도 더 오래 살 수 있을 텐데.__",[
    O("윗글의 밑줄 친 우리말과 같도록 주어진 어구를 배열하시오.","if / we / lived / like them, / we / could live","","longer, too.")
  ],{selkind:"어법상",ex:"(A) 장소 부사구 도치, 주어 some of the oldest people(복수) → live (B) all of them: 부분부정 not all (C) It ~ that 강조 구문"})
]
});
