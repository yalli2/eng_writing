CH.push({
id:6, title:"관계절·부사절", en:"Relative & Adverbial Clauses",
units:[
{ id:1, title:"관계대명사절이 쓰인 문장 Ⅰ", en:"Relative Pronoun Clauses Ⅰ",
  points:[
    {t:"주격 관계대명사절 쓰기", f:"선행사 + who / which / that + 동사", d:"관계대명사가 관계절의 <b>주어</b> 역할을 합니다. 관계절의 동사는 <b>선행사의 수</b>에 일치시킵니다. 사람은 who, 사물·동물은 which, 둘 다 that을 쓸 수 있습니다.",
     ex:[["I have a friend *who can speak four languages*.","나는 4개 국어를 할 수 있는 친구가 있다."],["Look at the trees *that are covered with snow*.","눈으로 덮인 나무들을 봐."]]},
    {t:"목적격 관계대명사절 쓰기", f:"선행사 + (whom / which / that) + 주어 + 동사", d:"관계대명사가 관계절의 <b>목적어</b> 역할을 하며, 자주 <b>생략</b>됩니다. 관계절 안에 목적어를 또 쓰지 않도록 주의하세요.",
     ex:[["The cake *(that) my mom baked* was delicious.","엄마가 구운 케이크는 맛있었다."]]},
    {t:"소유격 관계대명사절 쓰기", f:"선행사 + whose + 명사 + 동사", d:"선행사와 관계절 속 명사가 <b>소유 관계</b>(~의)일 때 whose를 씁니다. whose 뒤에는 반드시 명사가 옵니다.",
     ex:[["This is the artist *whose paintings are in the museum*.","이 사람이 그림이 미술관에 있는 그 화가이다."]]}
  ],
  sets:[
    {t:"유형 연습 1 · 문장 분석 & 어구 배열", pq:"관계대명사절을 모두 탭하여 고르시오.", items:[
      P("I have a friend [[who can speak four languages]]."),
      P("The cake [[that my mom baked]] was delicious."),
      P("This is the artist [[whose paintings are in the museum]]."),
      P("The movie [[which we watched last night]] was too long."),
      O("나는 정원이 있는 집에서 살고 싶다.","a house / which / has / a garden","I want to live in","."),
      O("네가 어제 만난 그 남자는 나의 삼촌이다.","the man / you / met / yesterday / is","","my uncle."),
      O("나는 아버지가 소방관인 친구가 있다.","a friend / whose / father / is","I have","a firefighter."),
      O("이것은 내가 가장 좋아하는 노래이다.","the song / that / I / like / most","This is",".")
    ]},
    {t:"유형 연습 2 · 어법·문장 결합·영작", items:[
      F("The students who studies hard will pass the exam.","studies","study","주격 관계대명사절의 동사는 선행사 The students(복수)에 일치."),
      F("I met a girl whom father is a famous actor.","whom","whose","선행사와 father가 소유 관계 → whose"),
      W("관계대명사를 사용하여 두 문장을 한 문장으로 쓰시오.",null,"I know a boy who won the singing contest || I know a boy that won the singing contest","",".",{src:"I know a boy. He won the singing contest."}),
      W("관계대명사를 사용하여 두 문장을 한 문장으로 쓰시오.",null,"The bag whose color is bright yellow is very expensive","",".",{src:"The bag is very expensive. Its color is bright yellow."}),
      W("이것은 내가 지난주에 빌린 책이다.","(the book, borrow, last week)","This is the book that I borrowed last week || This is the book which I borrowed last week || This is the book I borrowed last week","",".")
    ]},
    {t:"서술형 실전 정복", items:[
      PS("Temple Grandin","Have you heard of Temple Grandin? She is a scientist (A) {{which|who*}} has changed the way farm animals are treated. As a child, she was diagnosed with autism, a condition (B) {{that*|what}} affected how she communicated. However, she had a mother (C) {{whom|whose*}} support never stopped. __그녀가 설계한 시설들은 오늘날 많은 농장에서 사용된다.__",[
        O("윗글의 밑줄 친 우리말과 같도록 주어진 어구를 배열하시오.","the facilities / that / she / designed / are used","","on many farms today."),
        W("관계대명사를 사용하여 두 문장을 한 문장으로 쓰시오.",null,"She wrote books that explain how she thinks in pictures || She wrote books which explain how she thinks in pictures","",".",{src:"She wrote books. The books explain how she thinks in pictures."})
      ],{selkind:"어법상",ex:"(A) 선행사가 사람 → who (B) 선행사 a condition + 주어가 빠진 절 → that (C) mother와 support가 소유 관계 → whose"})
    ]}
  ]
},
{ id:2, title:"관계대명사절이 쓰인 문장 Ⅱ", en:"Relative Pronoun Clauses Ⅱ",
  points:[
    {t:"관계대명사 what이 이끄는 절 쓰기", f:"what(= the thing(s) which) + 불완전한 절", d:"what은 선행사를 포함하여 ‘~하는 것’으로 해석합니다. 앞에 선행사가 있으면 what을 쓸 수 없습니다.",
     ex:[["This is *what I wanted* for my birthday.","이것이 내가 생일 선물로 원했던 것이다."]]},
    {t:"계속적 용법의 관계대명사절 쓰기", f:"선행사, who / which ~", d:"콤마(,) 뒤의 관계절은 선행사에 대한 <b>추가 정보</b>를 줍니다(‘그런데 그는/그것은’). <b>that과 what은 계속적 용법으로 쓸 수 없고</b>, which는 앞 절 전체를 받을 수 있습니다.",
     ex:[["I called Jisu, *who didn't answer the phone*.","나는 지수에게 전화했는데, 그녀는 받지 않았다."],["He failed the test, *which surprised everyone*.","그는 시험에 떨어졌는데, 그것은 모두를 놀라게 했다."]]},
    {t:"「전치사 + 관계대명사」 활용하여 관계절 쓰기", f:"선행사 + 전치사 + whom / which + 완전한 절", d:"관계절 속 전치사를 관계대명사 앞으로 보낼 수 있습니다. 이때 <b>that은 쓸 수 없고</b>, 뒤에는 완전한 절이 옵니다.",
     ex:[["This is the house *in which* Mozart was born.","이곳이 모차르트가 태어난 집이다."],["She is the person *with whom* I want to work.","그녀는 내가 함께 일하고 싶은 사람이다."]]}
  ],
  sets:[
    {t:"유형 연습 1 · 문장 분석 & 어구 배열", pq:"관계대명사가 이끄는 절을 모두 탭하여 고르시오.", items:[
      P("This is [[what I wanted for my birthday]]."),
      P("I called Jisu, [[who didn't answer the phone]]."),
      P("He failed the test, [[which surprised everyone]]."),
      P("This is the house [[in which Mozart was born]]."),
      O("그녀는 내가 말한 것을 이해하지 못했다.","didn't / understand / what / I / said","She","."),
      O("나는 Tom에게 전화했는데, 그는 나에게 그 좋은 소식을 전해 주었다.","called / Tom, / who / told / me","I","the good news."),
      O("그는 나를 도와주겠다고 제안했는데, 그것은 매우 친절했다.","offered / to help me, / which / was / very kind","He","."),
      O("그녀는 내가 함께 일하고 싶은 사람이다.","the person / with / whom / I / want / to work","She is",".")
    ]},
    {t:"유형 연습 2 · 어법·문장 결합·영작", items:[
      F("I lost my phone, that I had bought only a week ago.","that","which","관계대명사 that은 계속적 용법으로 쓸 수 없다."),
      F("That he showed me was a picture of his new puppy.","That","What","showed의 목적어가 빠진 불완전한 절 + 선행사 없음 → What"),
      W("「전치사 + 관계대명사」를 사용하여 두 문장을 한 문장으로 쓰시오.",null,"This is the chair on which I sat","",".",{src:"This is the chair. I sat on it."}),
      W("나의 형은 런던에 사는데, 다음 달에 집에 올 것이다.","(my brother, live in London, come home)","My brother, who lives in London, will come home","","next month.",{cond:"계속적 용법의 관계대명사를 사용하시오."}),
      W("내가 정말 필요한 것은 좋은 친구이다.","(what, really, need)","What I really need is","","a good friend.")
    ]},
    {t:"서술형 실전 정복", items:[
      PS("Grandma's Box","Last week, I visited my grandmother, (A) {{that|who*}} lives in a small fishing village. She showed me an old box (B) {{in which*|which}} she kept letters from my grandfather. (C) {{That|What*}} I found inside surprised me: a letter written on the day I was born. __그 편지에서 그는 나에게 항상 친절하라고 말했는데, 그것이 나를 울게 만들었다.__",[
        O("윗글의 밑줄 친 우리말과 같도록 주어진 어구를 배열하시오.","told me / to always be kind, / which / made / me / cry","In the letter, he","."),
        M("윗글의 (B)에 들어갈 알맞은 표현과 바꿔 쓸 수 있는 것을 고르시오.",["that","where","what","whose"],1,"장소 선행사 + in which = where")
      ],{selkind:"어법상",ex:"(A) 계속적 용법에는 that 불가 → who (B) 뒤에 완전한 절 → 전치사 + 관계대명사 in which (C) found의 목적어가 빠진 불완전한 절 + 선행사 없음 → What"})
    ]}
  ]
},
{ id:3, title:"관계부사절이 쓰인 문장", en:"Relative Adverb Clauses",
  points:[
    {t:"관계부사절 쓰기", f:"장소 where · 시간 when · 이유 why · 방법 how + 완전한 절", d:"관계부사는 「전치사 + which」를 대신하며 뒤에 <b>완전한 절</b>이 옵니다. 선행사가 the place, the time, the reason처럼 일반적이면 선행사나 관계부사 중 하나를 생략할 수 있습니다.",
     ex:[["This is the park *where we first met*. (= in which)","이곳이 우리가 처음 만난 공원이다."],["Nobody knows the reason *why she quit her job*.","아무도 그녀가 일을 그만둔 이유를 모른다."]],
     tip:"<b>the way와 how는 함께 쓰지 않습니다.</b> → the way he cooks / how he cooks (× the way how)"},
    {t:"계속적 용법의 관계부사절 쓰기", f:"선행사, where / when ~", d:"where와 when은 콤마 뒤에서 ‘그런데 거기서 / 그런데 그때’의 의미로 추가 정보를 줍니다. why와 how는 계속적 용법으로 쓰지 않습니다.",
     ex:[["We went to Busan, *where we ate fresh seafood*.","우리는 부산에 갔는데, 거기서 신선한 해산물을 먹었다."],["I love winter, *when it snows a lot*.","나는 겨울을 좋아하는데, 그때는 눈이 많이 온다."]]}
  ],
  sets:[
    {t:"유형 연습 1 · 문장 분석 & 어구 배열", pq:"관계부사절을 모두 탭하여 고르시오.", items:[
      P("This is the park [[where we first met]]."),
      P("I remember the day [[when I got my first bike]]."),
      P("Nobody knows the reason [[why she quit her job]]."),
      P("We went to Busan, [[where we ate fresh seafood]]."),
      O("이곳은 내가 어린 시절을 보낸 마을이다.","the town / where / I / spent / my childhood","This is","."),
      O("너는 그가 늦은 이유를 아니?","know / the reason / why / he / was late","Do you","?"),
      O("그것이 내가 이 문제를 푼 방법이다.","is / how / I / solved / this problem","That","."),
      O("나는 겨울을 좋아하는데, 그때는 눈이 많이 온다.","love / winter, / when / it / snows","I","a lot.")
    ]},
    {t:"유형 연습 2 · 어법·문장 결합·영작", items:[
      F("This is the way how he makes his famous pasta.","the way how","the way || how","the way와 how는 함께 쓸 수 없으므로 둘 중 하나만 쓴다."),
      F("I'll never forget the moment which I met my favorite singer.","which","when || at which","시간 선행사 + 완전한 절 → 관계부사 when"),
      W("관계부사를 사용하여 두 문장을 한 문장으로 쓰시오.",null,"That is the hospital where I was born || That is the hospital in which I was born","",".",{src:"That is the hospital. I was born there."}),
      W("월요일은 내가 가장 바쁜 날이다.","(the day, when, busy)","Monday is the day when I am the busiest || Monday is the day when I am busiest || Monday is the day when I'm the busiest || Monday is the day when I'm busiest","","."),
      W("우리는 파리에 갔는데, 거기서 에펠탑을 보았다.","(go to Paris, where, see, the Eiffel Tower)","We went to Paris, where we saw the Eiffel Tower","",".",{cond:"계속적 용법의 관계부사를 사용하시오."})
    ]},
    {t:"서술형 실전 정복", items:[
      PS("The Tiny Bookstore","Do you remember the moment (A) {{which|when*}} you first fell in love with a book? For me, it was in a tiny bookstore (B) {{where*|which}} my father often took me. The owner always knew (C) {{how*|the way how}} to find the perfect book for each child. __그것이 내가 작가가 되고 싶은 이유이다.__",[
        O("윗글의 밑줄 친 우리말과 같도록 주어진 어구를 배열하시오.","is / why / I / want / to become / a writer","That","."),
        W("윗글의 (B)를 「전치사 + 관계대명사」로 바꿔 쓰시오.",null,"to which","in a tiny bookstore","my father often took me.")
      ],{selkind:"어법상",ex:"(A) 시간 선행사 + 완전한 절 → when (B) 장소 선행사 + 완전한 절 → where (took me to the bookstore) (C) the way how는 불가 → how"})
    ]}
  ]
},
{ id:4, title:"복합관계사절이 쓰인 문장", en:"Compound Relatives (-ever)",
  points:[
    {t:"복합관계대명사가 이끄는 명사절 쓰기", f:"whoever · whatever · whichever + (주어) + 동사", d:"선행사를 포함하여 ‘~하는 누구든지/무엇이든지/어느 것이든지’의 뜻으로 명사절을 이끕니다. 부사절로 쓰이면 ‘누가/무엇을/어느 것을 ~하더라도’의 <b>양보</b> 의미가 됩니다(= no matter who/what/which).",
     ex:[["*Whoever wins the race* will get a medal.","경주에서 이기는 사람은 누구든 메달을 받을 것이다."],["You can take *whatever you want*.","너는 원하는 것은 무엇이든 가져가도 된다."],["*Whatever he says*, I won't change my mind.","그가 무슨 말을 하더라도 나는 마음을 바꾸지 않을 것이다."]]},
    {t:"복합관계부사가 이끄는 부사절 쓰기", f:"whenever · wherever · however + 형용사/부사 + 주어 + 동사", d:"whenever ‘~할 때마다/언제 ~하더라도’, wherever ‘~하는 곳마다/어디서 ~하더라도’, however ‘아무리 ~하더라도’. however 뒤에는 <b>형용사·부사가 바로</b> 옵니다.",
     ex:[["*Whenever I hear this song*, I think of you.","이 노래를 들을 때마다 나는 네가 생각난다."],["*However hard it is*, don't give up.","아무리 힘들더라도 포기하지 마."]]}
  ],
  sets:[
    {t:"유형 연습 1 · 문장 분석 & 어구 배열", pq:"복합관계사가 이끄는 절을 모두 탭하여 고르시오.", items:[
      P("[[Whoever finishes first]] can leave early."),
      P("You can eat [[whatever you like]] at the buffet."),
      P("[[Wherever you go]], I will support you."),
      P("[[However tired he is]], he always helps his mom."),
      O("나는 네가 고르는 것은 어느 것이든 살 것이다.","will buy / whichever / you / choose","I","."),
      O("나는 자유 시간이 있을 때마다 그림을 그린다.","whenever / I / have / free time","",", I draw pictures."),
      O("그 문을 두드리는 사람은 누구든 환영받을 것이다.","whoever / knocks / on the door / will be","","welcome."),
      O("그가 무슨 말을 하더라도 나는 그를 믿지 않을 것이다.","whatever / he / says","",", I won't believe him.")
    ]},
    {t:"유형 연습 2 · 어법·문장 전환·영작", items:[
      F("However the weather is bad, we will go hiking.","However the weather is bad","However bad the weather is","however 뒤에는 형용사가 바로 온다: However + 형용사 + 주어 + 동사"),
      F("You can invite whomever wants to come.","whomever","whoever","wants의 주어 역할 → 주격 whoever"),
      W("다음 문장을 복합관계사를 사용하여 바꿔 쓰시오.",null,"Whatever happens","",", I will be on your side.",{src:"No matter what happens, I will be on your side."}),
      W("네가 어디에 앉든 무대를 잘 볼 수 있다.","(wherever, sit)","Wherever you sit","",", you can see the stage well."),
      W("아무리 열심히 노력해도 나는 그 노래의 높은 음을 낼 수 없다.","(however, hard, try)","However hard I try","",", I can't reach the high notes of the song.")
    ]},
    {t:"서술형 실전 정복", items:[
      PS("Grandpa's Kitchen Rule","My grandfather has a simple rule: (A) {{Whatever|Whoever*}} visits his house must try his famous kimchi stew. (B) {{However|Whenever*}} I visit, the kitchen smells wonderful. He says I can add (C) {{whoever|whatever*}} vegetables I want. __아무리 바쁘더라도 그는 항상 가족을 위해 요리할 시간을 낸다.__",[
        O("윗글의 밑줄 친 우리말과 같도록 주어진 어구를 배열하시오.","however / busy / he / is","",", he always makes time to cook for his family."),
        W("윗글의 (A)가 포함된 부분을 anyone을 사용하여 바꿔 쓰시오.","(anyone, who)","Anyone who visits his house","","must try his famous kimchi stew.")
      ],{selkind:"어법상",ex:"(A) 집을 방문하는 ‘사람’ → Whoever (B) ‘~할 때마다’ → Whenever (C) 명사 vegetables를 수식하는 whatever(어떤 ~이든)"})
    ]}
  ]
},
{ id:5, title:"부사절이 쓰인 문장 Ⅰ", en:"Adverbial Clauses Ⅰ — Time, Condition, Concession",
  points:[
    {t:"시간을 나타내는 부사절 쓰기", f:"when · while · as · since · until · as soon as · by the time · once", d:"시간 부사절에서는 미래의 일이라도 <b>현재시제</b>로 씁니다. as soon as ‘~하자마자’, by the time ‘~할 때쯤에는’, until ‘~할 때까지’.",
     ex:[["*As soon as the bell rang*, the students rushed out.","종이 울리자마자 학생들은 뛰어나갔다."],["I will call you *when I arrive* at the station. (× will arrive)","역에 도착하면 너에게 전화할게."]]},
    {t:"조건을 나타내는 부사절 쓰기", f:"if · unless(= if ~ not) · as long as · in case · once", d:"조건 부사절도 미래 대신 현재시제를 씁니다. unless는 이미 부정의 뜻이 있으므로 not을 또 쓰지 않습니다.",
     ex:[["You can't enter *unless you have a ticket*.","표가 없으면 들어갈 수 없다."],["Take a jacket *in case it gets cold*.","추워질 경우에 대비해 재킷을 가져가."]]},
    {t:"양보를 나타내는 부사절 쓰기", f:"although · though · even though · even if · while", d:"‘비록 ~이지만, ~일지라도’의 뜻입니다. despite·in spite of는 <b>전치사</b>이므로 뒤에 명사(구)가 오고, although류는 <b>접속사</b>이므로 절이 옵니다.",
     ex:[["*Even though it was raining*, they kept playing soccer.","비가 오고 있었지만 그들은 계속 축구를 했다."]]}
  ],
  sets:[
    {t:"유형 연습 1 · 문장 분석 & 어구 배열", pq:"부사절을 모두 탭하여 고르시오.", items:[
      P("[[As soon as the bell rang]], the students rushed out."),
      P("You can't enter the concert hall [[unless you have a ticket]]."),
      P("[[Even though it was raining]], they kept playing soccer."),
      P("I will call you [[when I arrive at the station]]."),
      O("내가 돌아올 때까지 여기서 기다려 줘.","until / I / come back","Please wait here","."),
      O("네가 최선을 다하는 한 나는 결과에 신경 쓰지 않는다.","as long as / you / do / your best","I don't care about the result","."),
      O("비록 그는 부자였지만 매우 소박하게 살았다.","although / he / was / rich","",", he lived very simply."),
      O("비가 올 경우에 대비해 우산을 가져가라.","in case / it / rains","Take an umbrella",".")
    ]},
    {t:"유형 연습 2 · 어법·조건 영작", items:[
      F("If it will snow tomorrow, the school will close.","will snow","snows","조건 부사절에서는 미래 대신 현재시제를 쓴다."),
      F("Unless you don't hurry, you will miss the bus.","don't hurry","hurry","unless는 if ~ not의 뜻이므로 not을 중복해서 쓰지 않는다."),
      W("그녀는 집에 오자마자 샤워를 했다.","(as soon as, get home)","As soon as she got home","",", she took a shower."),
      W("우리가 그곳에 도착할 때쯤이면 영화는 시작했을 것이다.","(by the time, get there)","By the time we get there","",", the movie will have started."),
      W("비록 그 시험은 어려웠지만 모두가 통과했다.","(though, the test, difficult)","Though the test was difficult || Although the test was difficult || Even though the test was difficult","",", everyone passed.")
    ]},
    {t:"서술형 실전 정복", items:[
      PS("Lost Passport","(A) {{During|While*}} I was traveling in Peru, I lost my passport. I didn't know what to do (B) {{unless|until*}} a kind local helped me find the embassy. (C) {{Because|Although*}} the process took three days, I was able to get a new one in time for my flight. __다시 여행할 때 나는 여권을 안전한 곳에 보관할 것이다.__",[
        O("윗글의 밑줄 친 우리말과 같도록 주어진 어구를 배열하시오.","when / I / travel / again","",", I will keep my passport in a safe place."),
        F("If I will lose my passport again, I will go to the embassy right away.","will lose","lose","조건 부사절에서는 미래 대신 현재시제를 쓴다.",{q:"윗글을 읽고 쓴 다음 문장에서 어법상 틀린 부분을 고치시오."})
      ],{selkind:"문맥·어법상",ex:"(A) 뒤에 절 → 접속사 While (during은 전치사) (B) ‘~할 때까지’ → until (C) 3일이 걸렸지만 새 여권을 받았다 → 양보 Although"})
    ]}
  ]
},
{ id:6, title:"부사절이 쓰인 문장 Ⅱ", en:"Adverbial Clauses Ⅱ — Cause, Purpose, Result",
  points:[
    {t:"원인을 나타내는 부사절 쓰기", f:"because · since · as · now that", d:"‘~ 때문에’의 뜻입니다. now that은 ‘이제 ~이니까’. because of는 전치사이므로 뒤에 명사(구)가 옵니다.",
     ex:[["*Since it was a holiday*, all the banks were closed.","휴일이었기 때문에 모든 은행이 문을 닫았다."],["*Now that you are in high school*, you should be more responsible.","이제 고등학생이니까 너는 더 책임감을 가져야 한다."]]},
    {t:"목적을 나타내는 부사절 쓰기", f:"so that + S + can / will / may (과거: could / would / might)", d:"‘~하기 위해서, ~하도록’의 뜻입니다. 주절이 과거이면 조동사도 과거형으로 씁니다. = in order to-V",
     ex:[["Speak louder *so that everyone can hear you*.","모두가 들을 수 있도록 더 크게 말해."]]},
    {t:"결과를 나타내는 부사절 쓰기", f:"so + 형/부 + that ~ · such + (a/an) + 형 + 명 + that ~", d:"‘너무 …해서 ~하다’의 뜻입니다. so 뒤에는 형용사·부사, such 뒤에는 <b>(a/an +) 형용사 + 명사</b>가 옵니다. 콤마 뒤의 so (that)은 ‘그래서’의 결과를 나타냅니다.",
     ex:[["He was *so tired that* he fell asleep in class.","그는 너무 피곤해서 수업 중에 잠들었다."],["It was *such a hot day that* we stayed indoors.","너무 더운 날이어서 우리는 실내에 머물렀다."]]}
  ],
  sets:[
    {t:"유형 연습 1 · 문장 분석 & 어구 배열", pq:"부사절을 모두 탭하여 고르시오.", items:[
      P("[[Since it was a holiday]], all the banks were closed."),
      P("Speak louder [[so that everyone can hear you]]."),
      P("It was such a hot day [[that we stayed indoors]]."),
      P("[[Now that you are in high school]], you should be more responsible."),
      O("그는 너무 피곤해서 수업 중에 잠들었다.","was / so / tired / that / he / fell asleep","He","during class."),
      O("그것은 너무 쉬운 질문이어서 모두가 맞혔다.","was / such / an easy question / that","It","everyone got it right."),
      O("나는 늦지 않도록 알람을 맞췄다.","set / the alarm / so that / I / wouldn't be / late","I","."),
      O("눈이 많이 왔기 때문에 학교가 문을 닫았다.","because / it / snowed / heavily","The school was closed",".")
    ]},
    {t:"유형 연습 2 · 어법·문장 전환·영작", items:[
      F("It was so a beautiful day that we went on a picnic.","so a beautiful day","such a beautiful day","명사가 있을 때는 「such + a + 형용사 + 명사」"),
      F("He saved money so that he can buy a new phone.","can","could","주절이 과거시제(saved)이므로 could"),
      W("다음 문장을 so ~ that 구문으로 바꿔 쓰시오.",null,"She was so kind that everyone liked her","",".",{src:"She was very kind, so everyone liked her."}),
      W("너는 이제 18살이 되었으니 투표할 수 있다.","(now that, turn 18)","Now that you have turned 18 || Now that you are 18 || Now that you turned 18","",", you can vote."),
      W("그는 버스를 탈 수 있도록 일찍 떠났다.","(so that, catch, the bus)","so that he could catch the bus || so that he would catch the bus","He left early",".")
    ]},
    {t:"서술형 실전 정복", items:[
      PS("Slow but Smart","Sloths move (A) {{such|so*}} slowly that tiny green plants called algae grow on their fur. This might sound strange, but it helps them (B) {{because of|because*}} the green color hides them from predators. They sleep up to 15 hours a day (C) {{so that*|such that}} they can save energy. __그들은 너무 느긋한 동물이어서 사람들은 그들을 볼 때 미소 짓는다.__",[
        O("윗글의 밑줄 친 우리말과 같도록 주어진 어구를 배열하시오.","are / such / relaxed animals / that / people / smile","They","when they see them."),
        W("윗글의 첫 문장의 내용을 because를 사용하여 완성하시오.","(because, move, very slowly)","because they move very slowly || because sloths move very slowly || because they move so slowly || because sloths move so slowly","Algae grow on sloths' fur",".")
      ],{selkind:"어법상",ex:"(A) 부사 slowly 앞 → so (B) 뒤에 절 → 접속사 because (C) 목적 ‘~하기 위해’ → so that"})
    ]}
  ]
}
],
test:[
  O("나는 매일 아침 산책하는 남자를 안다.","know / a man / who / takes / a walk","I","every morning."),
  O("이곳이 그 축제가 열리는 장소이다.","is / the place / where / the festival / is held","This","."),
  O("네가 무엇을 하든 최선을 다해라.","whatever / you / do","",", do your best."),
  O("그는 너무 빨리 말해서 나는 그를 이해할 수 없었다.","spoke / so / fast / that / I / couldn't understand","He","him."),
  F("The house which roof is red belongs to my aunt.","which","whose","roof와 소유 관계 → whose"),
  F("I'll text you as soon as I will get home.","will get","get","시간 부사절에서는 미래 대신 현재시제"),
  F("He didn't come to school, that worried his teacher.","that","which","계속적 용법에는 that을 쓸 수 없다."),
  W("관계부사를 사용하여 두 문장을 한 문장으로 쓰시오.",null,"I remember the day when we first met || I remember the day on which we first met","",".",{src:"I remember the day. We first met on that day."}),
  W("비록 그는 다리를 다쳤지만 경기를 끝까지 마쳤다.","(although, hurt, his leg)","Although he hurt his leg || Though he hurt his leg || Even though he hurt his leg","",", he finished the race."),
  M("다음 중 어법상 올바른 문장을 고르시오.",["This is the way how I study.","I like the jacket what you are wearing.","However hard he tried, he failed.","She is the girl with that I went to the movies.","It was so a nice day that we went out."],2,"however + 부사 + S + V (O). ① the way 또는 how ② that/which ④ with whom ⑤ such a nice day"),
  PS("A Tree for Every Child","In a small town in Sweden, there is a tradition (A) {{what|that*}} began over a hundred years ago. (B) {{Whenever*|Whatever}} a baby is born, the family plants a tree in the town park. The trees grow up with the children, (C) {{who|which*}} makes the park a living record of the town's history. __그 공원은 너무 아름다운 장소가 되어서 매년 많은 관광객들이 방문한다.__",[
    O("윗글의 밑줄 친 우리말과 같도록 주어진 어구를 배열하시오.","has become / such / a beautiful place / that","The park","many tourists visit it every year.")
  ],{selkind:"어법상",ex:"(A) 선행사 a tradition + 주어가 빠진 절 → that (B) ‘~할 때마다’ → Whenever (C) 앞 절 전체를 받는 계속적 용법 → which"})
]
});
