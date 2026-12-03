CH.push({
id:2, title:"서술어", en:"Verbs & Predicates",
units:[
{ id:1, title:"다양한 시제의 문장", en:"Perfect & Perfect Progressive Tenses",
  points:[
    {t:"현재완료시제 쓰기", f:"have/has + p.p.", d:"과거에 시작된 일이 현재와 연결될 때 씁니다. 의미는 <b>경험</b>(~한 적 있다), <b>계속</b>(~해 왔다), <b>완료</b>(막 ~했다), <b>결과</b>(~해 버렸다) 네 가지입니다.",
     ex:[["I *have lived* in Seoul since 2018.","나는 2018년부터 서울에 살아 왔다. (계속)"],["She *has* just *finished* her essay.","그녀는 방금 에세이를 끝냈다. (완료)"]],
     tip:"yesterday, ago, last ~, in 2020, When ~? 처럼 <b>명확한 과거 시점</b>을 나타내는 표현은 현재완료와 함께 쓸 수 없습니다."},
    {t:"과거완료시제 쓰기", f:"had + p.p.", d:"과거의 어느 시점보다 <b>더 먼저</b> 일어난 일이나 그 시점까지 이어진 일을 나타냅니다(대과거).",
     ex:[["When we arrived, the movie *had* already *started*.","우리가 도착했을 때 영화는 이미 시작했었다."]]},
    {t:"미래완료시제 쓰기", f:"will have + p.p.", d:"미래의 특정 시점까지 완료되거나 계속될 일을 나타냅니다. <b>by ~, by the time ~</b> 같은 표현과 자주 쓰입니다.",
     ex:[["By next June, I *will have graduated* from high school.","내년 6월쯤이면 나는 고등학교를 졸업했을 것이다."]]},
    {t:"완료진행시제 쓰기", f:"have been V-ing / had been V-ing", d:"어떤 기준 시점까지 동작이 <b>계속 진행 중</b>이었음을 강조합니다. 현재완료진행은 지금도 계속되는 동작, 과거완료진행은 과거 기준 시점까지 이어진 동작입니다.",
     ex:[["It *has been raining* for three days.","3일째 비가 내리고 있다."],["He *had been waiting* for an hour before the bus came.","버스가 오기 전까지 그는 한 시간 동안 기다리고 있었다."]]}
  ],
  sets:[
    {t:"유형 연습 1 · 문장 분석 & 어구 배열", pq:"동사(서술어) 덩어리를 모두 탭하여 고르시오.", items:[
      P("My grandparents [[have been married]] for fifty years."),
      P("By the time the firefighters arrived, the fire [[had spread]] to the next building."),
      P("By the end of this month, we [[will have saved]] enough money for the trip."),
      P("The children [[have been playing]] outside since lunch."),
      O("나는 전에 오로라를 본 적이 한 번도 없다.","have / never / seen / the northern lights","I","before."),
      O("그녀가 공항에 도착했을 때 비행기는 이미 떠났었다.","the plane / had / already / left","When she reached the airport,","."),
      O("다음 주쯤이면 그들은 새 도서관을 다 지었을 것이다.","will / have / finished / building","By next week, they","the new library."),
      O("그는 두 시간째 그 수학 문제를 풀고 있다.","has / been / working on / the math problem","He","for two hours.")
    ]},
    {t:"유형 연습 2 · 어법·조건 영작", items:[
      F("I have visited the science museum last weekend.","have visited","visited","last weekend는 명확한 과거 시점이므로 현재완료가 아닌 과거시제를 쓴다."),
      F("She realized that she has left her umbrella on the bus.","has left","had left","우산을 두고 내린 일은 깨달은(realized) 시점보다 먼저 일어났으므로 과거완료."),
      W("우리는 초등학교 때부터 서로 알고 지내 왔다.","(know, each other, since)","We have known each other since","","elementary school.",{cond:"현재완료시제를 사용하시오."}),
      W("내년이면 나는 이 학교에서 3년 동안 공부한 셈이 될 것이다.","(study, at this school, for three years)","I will have studied at this school for three years","By next year,",".",{cond:"미래완료시제를 사용하시오."}),
      W("그 선수는 부상을 당하기 전까지 10년 동안 축구를 해 오고 있었다.","(play, soccer, for ten years)","had been playing soccer for ten years","The player","before he got injured.",{cond:"과거완료진행시제를 사용하시오."})
    ]},
    {t:"서술형 실전 정복", items:[
      PS("Saving Coral Reefs","Coral reefs (A) {{existed|have existed*}} for millions of years, but they are now in danger. Since the 1980s, ocean temperatures (B) {{rose|have been rising*}} steadily. Last year, scientists reported that half of the reefs they studied (C) {{have|had*}} turned white. __2050년쯤이면 우리는 대부분의 산호초를 잃었을 것이다__ unless we act now.",[
        O("윗글의 밑줄 친 우리말과 같도록 주어진 어구를 배열하시오.","we / will / have / lost / most coral reefs","By 2050,",""),
        W("윗글을 요약한 문장을 완성하시오.","(warm, steadily)","have been warming steadily || have been warming","Since the 1980s, the oceans",", which threatens coral reefs.",{cond:"현재완료진행시제를 사용하시오."})
      ],{selkind:"어법상",ex:"(A) 수백만 년 동안 존재해 온 계속 → 현재완료 (B) Since the 1980s부터 지금까지 진행 → 현재완료진행 (C) 보고한(reported) 과거보다 먼저 → 과거완료"})
    ]}
  ]
},
{ id:2, title:"조동사가 있는 문장", en:"Modal Verbs",
  points:[
    {t:"「조동사 + have p.p.」 쓰기", f:"must / can't / may / should / could + have p.p.", d:"과거 일에 대한 <b>추측</b>이나 <b>후회</b>를 나타냅니다.<br>must have p.p. ~했음에 틀림없다 · can't have p.p. ~했을 리 없다 · may(might) have p.p. ~했을지도 모른다 · should have p.p. ~했어야 했는데 · shouldn't have p.p. ~하지 말았어야 했는데 · could have p.p. ~할 수도 있었는데",
     ex:[["He *must have forgotten* our appointment.","그는 우리의 약속을 잊었음에 틀림없다."],["I *should have brought* an umbrella.","나는 우산을 가져왔어야 했는데."]]},
    {t:"조동사 관용 표현 쓰기", f:"cannot help V-ing · would rather A than B · had better · used to", d:"cannot help V-ing(= cannot but V) ~하지 않을 수 없다 · would rather A than B: B하느니 차라리 A하겠다 · had better (not) V: ~하는(하지 않는) 게 좋겠다 · used to V: ~하곤 했다 · may as well V: ~하는 편이 낫다",
     ex:[["I *couldn't help laughing* at his joke.","나는 그의 농담에 웃지 않을 수 없었다."],["I *would rather stay* home *than go* out in this storm.","이런 폭풍 속에 나가느니 차라리 집에 있겠다."],["You *had better not* skip breakfast.","너는 아침을 거르지 않는 게 좋겠다."]]},
    {t:"당위성을 나타내는 that절의 「(should) + 동사원형」 쓰기", f:"insist / suggest / demand / recommend / require + that + S + (should) V", d:"주장·제안·요구·명령을 나타내는 동사나 important, necessary, essential 같은 형용사 뒤의 that절이 ‘~해야 한다’는 <b>당위</b>를 나타내면 주어의 인칭·시제와 관계없이 <b>(should) + 동사원형</b>을 씁니다.",
     ex:[["The doctor *suggested* that he *(should) get* more rest.","의사는 그가 더 많이 쉬어야 한다고 제안했다."]],
     tip:"that절이 당위가 아니라 <b>사실</b>을 전달하면 시제를 일치시킵니다. → He insisted that he <b>had seen</b> a ghost. (유령을 봤다고 주장했다)"}
  ],
  sets:[
    {t:"유형 연습 1 · 문장 분석 & 어구 배열", pq:"조동사가 포함된 동사 덩어리를 모두 탭하여 고르시오.", items:[
      P("You [[must have been]] tired after the long hike."),
      P("She [[can't have written]] this essay by herself."),
      P("We [[would rather walk]] than wait for the next bus."),
      P("The coach insisted that every player [[should arrive]] by 7 a.m."),
      O("나는 어젯밤에 그 영화를 봤어야 했는데.","should / have / watched / that movie","I","last night."),
      O("그는 그 소식을 들었을 때 울지 않을 수 없었다.","could not / help / crying","He","when he heard the news."),
      O("선생님은 우리가 매일 소리 내어 책을 읽어야 한다고 권하셨다.","recommended / that / we / read / aloud","The teacher","every day."),
      O("그녀는 열쇠를 차 안에 두고 왔을지도 모른다.","may / have / left / her keys","She","in the car.")
    ]},
    {t:"유형 연습 2 · 어법·조건 영작", items:[
      F("Jake looks upset. He must have fail the driving test.","fail","failed","「must have + p.p.」 형태여야 하므로 과거분사 failed."),
      F("The law requires that every driver wears a seat belt.","wears","wear || should wear","require처럼 요구를 나타내는 동사 뒤 that절이 당위를 나타내면 (should) + 동사원형."),
      W("너는 밤늦게 혼자 걷지 않는 게 좋겠다.","(had better, walk alone)","You had better not walk alone","","late at night."),
      W("그가 그렇게 짧은 시간에 그 책을 다 읽었을 리가 없다.","(can't, finish, the book)","He can't have finished the book || He cannot have finished the book || He couldn't have finished the book","","in such a short time."),
      W("나는 어렸을 때 매일 공원에서 자전거를 타곤 했다.","(used to, ride, my bike)","I used to ride my bike","","in the park every day when I was young.")
    ]},
    {t:"서술형 실전 정복", items:[
      PS("A Rainy Saturday","Last Saturday, Mina planned a picnic, but it rained all day. She thought, “I (A) {{must have checked|should have checked*}} the weather forecast.” Her friend Jiho said, “It's okay. You couldn't help (B) {{feel|feeling*}} disappointed. But I suggest that we (C) {{go*|went}} to the indoor botanical garden instead. __나는 비 오는 날 집에 있느니 차라리 거기에 가겠어.__”",[
        O("윗글의 밑줄 친 우리말과 같도록 주어진 어구를 배열하시오.","would / rather / go there / than / stay home","I","on a rainy day."),
        W("Jiho가 제안한 내용을 본문에서 찾아 문장을 완성하시오.","(go, the indoor botanical garden)","go to the indoor botanical garden || should go to the indoor botanical garden","Jiho suggests that they","instead.")
      ],{selkind:"문맥·어법상",ex:"(A) 일기예보를 확인하지 않은 것에 대한 후회 → should have checked (B) cannot help + V-ing (C) suggest + that + S + (should) 동사원형 → go"})
    ]}
  ]
},
{ id:3, title:"수동태 동사가 쓰인 문장 Ⅰ", en:"The Passive Voice Ⅰ",
  points:[
    {t:"주어와 동사의 관계로 알맞은 태 쓰기", f:"주어가 동작을 하면 능동 / 받으면 be + p.p.", d:"주어가 동작의 <b>대상</b>이 될 때 수동태(be + p.p.)를 씁니다. 행위자는 필요할 때만 <b>by + 행위자</b>로 나타냅니다. 우리말 ‘~되다, ~받다, ~당하다’가 보이면 수동태를 떠올리세요.",
     ex:[["The bridge *was built* in 1990.","그 다리는 1990년에 지어졌다."],["Smartphones *are used* by billions of people.","스마트폰은 수십억 명의 사람들에 의해 사용된다."]]},
    {t:"다양한 형태의 수동태 쓰기", f:"조동사 be p.p. · be being p.p. · have been p.p.", d:"조동사가 있으면 <b>조동사 + be + p.p.</b>, 진행형이면 <b>be being + p.p.</b>, 완료형이면 <b>have(has/had) been + p.p.</b>로 씁니다.",
     ex:[["Plastic bottles *can be recycled*.","플라스틱 병은 재활용될 수 있다."],["The classroom *is being painted* now.","교실은 지금 페인트칠되고 있다."],["The results *have* just *been announced*.","결과가 방금 발표되었다."]]},
    {t:"수동태로 쓸 수 없는 동사", f:"happen · occur · appear · disappear · arrive · exist · remain · seem / have · resemble · lack · cost · fit", d:"목적어가 없는 <b>자동사</b>와 소유·상태를 나타내는 일부 <b>타동사</b>는 수동태로 쓸 수 없습니다.",
     ex:[["The accident *happened* at midnight. (× was happened)","그 사고는 자정에 일어났다."],["She *resembles* her grandmother. (× is resembled by)","그녀는 할머니를 닮았다."]]}
  ],
  sets:[
    {t:"유형 연습 1 · 문장 분석 & 어구 배열", pq:"문장의 동사 덩어리를 모두 탭하여 고르시오.", items:[
      P("The ancient temple [[was discovered]] by a local farmer."),
      P("Your package [[is being delivered]] right now."),
      P("Over a hundred trees [[have been planted]] in the park this year."),
      P("Strange lights [[appeared]] in the night sky last week."),
      O("이 노래는 전 세계 사람들에 의해 불린다.","is / sung / by people","This song","all over the world."),
      O("새 체육관이 지금 지어지고 있다.","is / being / built","A new gym","now."),
      O("그 대회의 우승자가 이미 발표되었다.","has / already / been / announced","The winner of the contest","."),
      O("이 문제는 쉽게 해결될 수 있다.","can / be / solved / easily","This problem",".")
    ]},
    {t:"유형 연습 2 · 어법·조건 영작", items:[
      F("The accident was happened on a rainy night.","was happened","happened","happen은 자동사이므로 수동태로 쓸 수 없다."),
      F("The windows are cleaning by the staff every Friday.","are cleaning","are cleaned","창문은 청소되는 대상이므로 수동태 are cleaned."),
      W("그 편지는 100년 전에 쓰였다.","(the letter, write, 100 years ago)","The letter was written 100 years ago","",".",{cond:"수동태를 사용하시오."}),
      W("그 회의는 다음 주까지 연기되어야 한다.","(the meeting, must, postpone, until next week)","The meeting must be postponed until next week","",".",{cond:"조동사가 있는 수동태를 사용하시오."}),
      W("그 오래된 성은 여러 번 보수되었다.","(the old castle, repair, many times)","The old castle has been repaired many times","",".",{cond:"현재완료 수동태를 사용하시오."})
    ]},
    {t:"서술형 실전 정복", items:[
      PS("The Great Wall","The Great Wall of China (A) {{built|was built*}} over many centuries. Millions of workers took part in the project, and many of them lost their lives. Today, the wall (B) {{visits|is visited*}} by about ten million tourists every year, and it still (C) {{remains*|is remained}} a symbol of China. __그 성벽의 일부는 바람과 비에 의해 손상되어 왔다.__ Therefore, protecting it has become an important task.",[
        O("윗글의 밑줄 친 우리말과 같도록 주어진 어구를 배열하시오.","parts of the wall / have / been / damaged / by wind and rain","","."),
        M("다음 중 수동태로 바꿀 수 없는 문장을 고르시오.",["Workers built the wall.","Tourists visit the wall every year.","The wall remains strong.","Rain damaged the wall."],2,"remain은 자동사이므로 수동태로 쓸 수 없다.")
      ],{selkind:"어법상",ex:"(A) 성벽은 지어지는 대상 → was built (B) 관광객에 의해 방문되는 대상 → is visited (C) remain은 자동사 → remains"})
    ]}
  ]
},
{ id:4, title:"수동태 동사가 쓰인 문장 Ⅱ", en:"The Passive Voice Ⅱ",
  points:[
    {t:"4형식 문장의 수동태 쓰기", f:"간접목적어 주어: S + be p.p. + 직접목적어 / 직접목적어 주어: S + be p.p. + to/for/of + 사람", d:"목적어가 두 개인 문장은 각각을 주어로 하는 수동태가 가능합니다. 직접목적어를 주어로 쓸 때는 남은 간접목적어 앞에 동사에 따라 <b>to</b>(give, send, show, teach, write), <b>for</b>(buy, make, cook, get), <b>of</b>(ask)를 씁니다.",
     ex:[["Mina *was given* a special prize.","미나는 특별상을 받았다."],["A special prize *was given to* Mina.","특별상이 미나에게 주어졌다."]],
     tip:"buy, make, cook 같은 동사는 보통 간접목적어(사람)를 주어로 한 수동태를 쓰지 않습니다."},
    {t:"5형식 문장의 수동태 쓰기", f:"S + be p.p. + 목적격 보어", d:"목적격 보어(명사·형용사·to부정사·분사)는 수동태 동사 뒤에 그대로 남습니다.",
     ex:[["He *was elected* class president.","그는 반장으로 선출되었다."],["We *were asked to wait* outside.","우리는 밖에서 기다리라는 요청을 받았다."],["The door *was left open*.","문은 열린 채로 두어졌다."]]},
    {t:"사역동사·지각동사가 쓰인 5형식 문장의 수동태 쓰기", f:"be made to-V · be seen/heard to-V 또는 V-ing", d:"사역동사 make와 지각동사의 목적격 보어로 쓰인 <b>원형부정사는 수동태에서 to부정사</b>로 바뀝니다. 지각동사의 보어가 현재분사이면 그대로 둡니다. let은 be allowed to, have는 be asked to로 바꿔 씁니다.",
     ex:[["The students *were made to rewrite* their essays.","학생들은 에세이를 다시 쓰게 되었다."],["He *was seen entering* the building.","그가 건물로 들어가는 것이 목격되었다."]]}
  ],
  sets:[
    {t:"유형 연습 1 · 문장 분석 & 어구 배열", pq:"수동태 동사 덩어리를 모두 탭하여 고르시오.", items:[
      P("The winner [[was given]] a gold medal and flowers."),
      P("A birthday cake [[was made]] for me by my sister."),
      P("Jisu [[was elected]] captain of the soccer team."),
      P("The thief [[was seen]] climbing over the wall."),
      O("그 아이들은 매일 피아노를 연습하도록 시켜졌다.","were / made / to practice / the piano","The children","every day."),
      O("그 질문은 한 기자에 의해 그 배우에게 물어졌다.","was / asked / of the actor","The question","by a reporter."),
      O("그 창문은 밤새 열린 채로 두어졌다.","was / left / open","The window","all night."),
      O("나는 일주일에 한 번 내 방을 청소하라는 요청을 받는다.","am / asked / to clean / my room","I","once a week.")
    ]},
    {t:"유형 연습 2 · 어법·문장 전환·영작", items:[
      F("The kids were made clean the classroom after school.","clean","to clean","사역동사 make의 수동태에서 원형부정사 보어는 to부정사로 바뀐다."),
      F("A long letter was written for me by my pen pal.","for","to","write는 직접목적어를 주어로 한 수동태에서 사람 앞에 to를 쓴다."),
      W("다음 문장을 수동태로 바꿔 쓰시오.",null,"Tom was heard singing in the shower by his neighbors || Tom was heard singing in the shower","",".",{src:"His neighbors heard Tom singing in the shower."}),
      W("직접목적어를 주어로 하여 다음 문장을 수동태로 바꿔 쓰시오.",null,"A new backpack was bought for me by my uncle","",".",{src:"My uncle bought me a new backpack."}),
      W("그 가수는 ‘아시아의 별’이라고 불린다.","(the singer, call, the Star of Asia)","The singer is called the Star of Asia","",".",{cond:"5형식 수동태를 사용하시오."})
    ]},
    {t:"서술형 실전 정복", items:[
      PS("A Gift That Changed a Life","When she was a little girl, Jane (A) {{gave|was given*}} a toy chimpanzee by her father. She loved it so much that she later became a scientist who studied chimpanzees in Africa. At first, __other scientists considered her an amateur__ because she (B) {{had*|was had}} no university degree. However, she (C) {{was seen|saw*}} chimpanzees making and using tools, and this discovery surprised the world. __그녀의 연구 덕분에 침팬지는 사람처럼 생각할 수 있는 동물로 여겨지게 되었다.__",[
        W("윗글의 첫 번째 밑줄 친 부분을 수동태로 바꿔 쓰시오.",null,"she was considered an amateur by other scientists || she was considered an amateur","","",{src:"other scientists considered her an amateur"}),
        O("윗글의 두 번째 밑줄 친 우리말과 같도록 주어진 어구를 배열하시오.","chimpanzees / came to / be / regarded / as animals","Thanks to her work,","that can think like humans.")
      ],{selkind:"어법상",ex:"(A) 장난감을 받은 대상 → was given (B) have는 소유를 나타내므로 수동태 불가 → had (C) 그녀가 침팬지를 직접 관찰한 것 → 능동 saw"})
    ]}
  ]
}
],
test:[
  O("나는 그 책을 이미 세 번 읽었다.","have / already / read / the book","I","three times."),
  O("그 회의는 내일까지 연기되어야 한다.","must / be / put off","The meeting","until tomorrow."),
  O("그는 시험 전날 밤새 공부했음에 틀림없다.","must / have / studied / all night","He","before the exam."),
  F("When I got home, my brother has already eaten all the pizza.","has","had","집에 도착한 과거 시점보다 먼저 일어난 일 → 과거완료 had eaten."),
  F("Dinosaurs were disappeared about 66 million years ago.","were disappeared","disappeared","disappear는 자동사이므로 수동태로 쓸 수 없다."),
  F("The manager demanded that the report is rewritten.","is","be || should be","demand 뒤 당위의 that절 → (should) be rewritten."),
  W("다음 문장을 수동태로 바꿔 쓰시오.",null,"The boy was made to apologize by his mother","",".",{src:"His mother made the boy apologize."}),
  W("그 박물관은 지금 수리되고 있다.","(the museum, repair, now)","The museum is being repaired now","",".",{cond:"진행형 수동태를 사용하시오."}),
  W("너는 더 일찍 출발했어야 했는데.","(should, leave, earlier)","You should have left earlier","",".",{cond:"「조동사 + have p.p.」를 사용하시오."}),
  M("다음 중 어법상 올바른 문장을 고르시오.",["I have met him two days ago.","A doll was made to me by my grandma.","She was heard to sing a song.","The phone is belonged to Jiwon.","He used to walking to school."],2,"지각동사 수동태 → was heard to sing (O). ① met ② for me ④ belongs to ⑤ walk"),
  PS("The First Photograph","The oldest surviving photograph (A) {{took|was taken*}} in 1826 by a French inventor. He pointed his camera out of a window, and it (B) {{has|had*}} been left open for about eight hours before the image finally appeared. Since then, photography (C) {{has changed*|changed}} dramatically. __오늘날 매일 수십억 장의 사진이 스마트폰으로 찍힌다.__",[
    O("윗글의 밑줄 친 우리말과 같도록 주어진 어구를 배열하시오.","billions of photos / are / taken / with smartphones","Today,","every day.")
  ],{selkind:"어법상",ex:"(A) 사진은 찍히는 대상 → was taken (B) 이미지가 나타난(appeared) 과거보다 먼저 → had been left (C) Since then ~ 지금까지 → 현재완료"})
]
});
