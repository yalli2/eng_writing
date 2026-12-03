CH.push({
id:3, title:"목적어", en:"Objects",
units:[
{ id:1, title:"명사구가 목적어인 문장", en:"Noun Phrases as Objects",
  points:[
    {t:"동명사구 목적어 쓰기", f:"enjoy · finish · avoid · mind · consider · give up · keep · practice · deny · put off + V-ing", d:"위 동사들은 <b>동명사만</b> 목적어로 취합니다. 대체로 ‘이미 하고 있는 일, 실제 경험’과 관련된 동사들입니다.",
     ex:[["She *finished painting* the fence before noon.","그녀는 정오 전에 울타리 칠하기를 끝냈다."],["Would you mind *opening the window*?","창문 좀 열어 주시겠어요?"]]},
    {t:"to부정사구 목적어 쓰기", f:"want · hope · decide · plan · expect · agree · refuse · promise · learn · manage + to-V", d:"위 동사들은 <b>to부정사만</b> 목적어로 취합니다. 주로 ‘앞으로 할 일, 계획·결심’과 관련됩니다.",
     ex:[["We *decided to adopt* a rescue dog.","우리는 유기견을 입양하기로 결정했다."],["He *managed to fix* the bike by himself.","그는 혼자서 간신히 자전거를 고쳤다."]],
     tip:"remember/forget + to-V(~할 것을) vs V-ing(~한 것을) · try + to-V(~하려고 애쓰다) vs V-ing(시험 삼아 ~해 보다) · stop + V-ing(~하는 것을 멈추다) / stop + to-V(~하기 위해 멈추다)"},
    {t:"「의문사 + to부정사구」 목적어 쓰기", f:"know / decide / learn / show / tell + 의문사 + to-V", d:"‘무엇을/어떻게/어디로 ~할지’를 목적어로 쓸 때 사용합니다. 4형식 동사(show, tell, teach) 뒤에서는 간접목적어 다음에 옵니다.",
     ex:[["I don't know *what to wear* to the party.","나는 파티에 무엇을 입고 갈지 모르겠다."],["Can you show me *how to use* this app?","이 앱을 어떻게 사용하는지 나에게 보여 줄래?"]]}
  ],
  sets:[
    {t:"유형 연습 1 · 문장 분석 & 어구 배열", pq:"목적어의 의미 덩어리를 모두 탭하여 고르시오.", items:[
      P("My father finally gave up [[drinking soda]]."),
      P("We decided [[to take a cooking class together]]."),
      P("Nobody knew [[what to say to the crying child]]."),
      P("Would you mind [[turning down the music]]?"),
      O("그는 같은 실수를 다시 하는 것을 피하려고 노력했다.","tried / to avoid / making / the same mistake","He","again."),
      O("우리는 다음 달에 캠핑을 가기로 계획했다.","planned / to go / camping","We","next month."),
      O("그녀는 나에게 그 기계를 어떻게 작동시키는지 보여 주었다.","showed / me / how / to operate / the machine","She","."),
      O("나는 어제 그에게 문자 메시지를 보낸 것을 기억한다.","remember / sending / him / a text message","I","yesterday.")
    ]},
    {t:"유형 연습 2 · 어법·조건 영작", items:[
      F("I enjoy to read mystery novels on weekends.","to read","reading","enjoy는 동명사를 목적어로 취한다."),
      F("They refused accepting the company's offer.","accepting","to accept","refuse는 to부정사를 목적어로 취한다."),
      W("나가기 전에 불 끄는 것을 잊지 마라.","(forget, turn off, the lights)","Don't forget to turn off the lights || Do not forget to turn off the lights","","before you leave.",{cond:"forget을 사용하시오."}),
      W("나는 어느 대학에 지원할지 아직 결정하지 못했다.","(decide, which, university, apply to)","I haven't decided which university to apply to || I have not decided which university to apply to","","yet.",{cond:"「의문사 + to부정사」를 사용하시오."}),
      W("그는 매일 아침 영어 단어를 발음하는 것을 연습한다.","(practice, pronounce, English words)","He practices pronouncing English words","","every morning.")
    ]},
    {t:"서술형 실전 정복", items:[
      PS("Phone-Free Study","Do you keep (A) {{to check|checking*}} your phone while studying? Many students can't help it. Experts suggest a simple solution: put your phone in another room. One student said, “At first, I didn't know (B) {{what|how*}} to focus without my phone. But I soon learned (C) {{to enjoy*|enjoying}} the quiet time.” __원한다면 일주일 동안 이 방법을 시험 삼아 해 보라.__",[
        O("윗글의 밑줄 친 우리말과 같도록 주어진 어구를 배열하시오.","try / using / this method / for a week","If you want,","."),
        W("전문가들이 제안하는 해결책을 동명사구 목적어를 사용하여 완성하시오.","(put, your phone, in another room)","putting your phone in another room","Experts suggest",".")
      ],{selkind:"문맥·어법상",ex:"(A) keep + V-ing (B) 어떻게 집중할지 → how to focus (C) learn + to-V"})
    ]}
  ]
},
{ id:2, title:"명사절이 목적어인 문장", en:"Noun Clauses as Objects",
  points:[
    {t:"명사절 접속사가 이끄는 절을 목적어로 쓰기", f:"V + (that) S + V / V + whether(if) S + V", d:"that절 목적어는 ‘~라는 것을’, whether/if절 목적어는 ‘~인지 (아닌지)를’의 뜻입니다. 목적어 자리의 that은 자주 생략됩니다.",
     ex:[["I think *(that) she is right*.","나는 그녀가 옳다고 생각한다."],["I wonder *whether(if) he got my message*.","나는 그가 내 메시지를 받았는지 궁금하다."]]},
    {t:"의문사가 이끄는 절을 목적어로 쓰기", f:"V + 의문사 + S + V (간접의문문)", d:"의문문이 다른 문장의 목적어가 되면 <b>「의문사 + 주어 + 동사」</b> 어순(간접의문문)으로 바뀝니다.",
     ex:[["Do you know *where the library is*?","너는 도서관이 어디 있는지 아니?"],["Tell me *what happened* last night.","어젯밤에 무슨 일이 있었는지 나에게 말해 줘."]],
     tip:"주절의 동사가 think, believe, guess, imagine, suppose이면 의문사를 문장 맨 앞으로 보냅니다. → <b>Where</b> do you think he went?"},
    {t:"관계대명사 what이 이끄는 절을 목적어로 쓰기", f:"V + what + 불완전한 절", d:"‘~하는 것을’의 뜻으로, what 뒤에는 목적어나 주어가 빠진 절이 옵니다.",
     ex:[["I can't believe *what I just heard*.","나는 방금 들은 것을 믿을 수 없다."]]}
  ],
  sets:[
    {t:"유형 연습 1 · 문장 분석 & 어구 배열", pq:"목적어 역할을 하는 명사절을 모두 탭하여 고르시오.", items:[
      P("I hope [[that you feel better soon]]."),
      P("Can you tell me [[where the nearest bus stop is]]?"),
      P("She asked me [[if I could lend her my notes]]."),
      P("Please show me [[what you bought at the market]]."),
      O("나는 그가 왜 그렇게 화가 났었는지 이해할 수 없다.","can't / understand / why / he / was / so angry","I","."),
      O("너는 그 영화가 몇 시에 시작하는지 아니?","know / what time / the movie / starts","Do you","?"),
      O("우리는 그 소문이 사실인지 궁금했다.","wondered / whether / the rumor / was / true","We","."),
      O("그녀는 자신이 들은 것을 믿을 수 없었다.","couldn't / believe / what / she / heard","She",".")
    ]},
    {t:"유형 연습 2 · 어법·조건 영작", items:[
      F("I don't know where does she live.","does she live","she lives","간접의문문은 「의문사 + 주어 + 동사」 어순이다."),
      F("He couldn't decide that he should accept the job offer.","that","whether || if","‘~할지 말지’를 나타내므로 whether(if)가 알맞다."),
      W("너는 그가 어디에 갔다고 생각하니?","(think, where, go)","Where do you think he went","","?",{cond:"think가 쓰인 간접의문문의 어순에 유의하시오."}),
      W("나는 네가 나에게 말해 준 것을 절대 잊지 않을 것이다.","(never, forget, what, tell)","I will never forget what you told me || I'll never forget what you told me","","."),
      W("선생님은 우리에게 누가 그 그림을 그렸는지 물으셨다.","(ask, who, paint, the picture)","The teacher asked us who painted the picture || The teacher asked us who had painted the picture","",".")
    ]},
    {t:"서술형 실전 정복", items:[
      PS("Autumn Colors","Have you ever wondered (A) {{that|why*}} leaves change color in autumn? Scientists explain (B) {{that*|what}} leaves contain a green substance called chlorophyll. In autumn, trees stop producing it, and the hidden yellow and orange colors appear. Many people don't realize (C) {{what*|that}} trees are doing: preparing for winter. __당신은 왜 어떤 잎들은 빨갛게 변하는지 아는가?__",[
        O("윗글의 밑줄 친 우리말과 같도록 주어진 어구를 배열하시오.","know / why / some leaves / turn / red","Do you","?"),
        W("가을에 나무들이 실제로 하고 있는 일을 본문에서 찾아 쓰시오.","(prepare, winter)","preparing for winter","In autumn, trees are",".")
      ],{selkind:"어법상",ex:"(A) 뒤에 완전한 절 + ‘왜’ → why (B) 완전한 절을 이끄는 that (C) doing의 목적어가 빠진 불완전한 절 → what"})
    ]}
  ]
},
{ id:3, title:"간접 목적어와 직접 목적어가 쓰인 문장", en:"Indirect & Direct Objects",
  points:[
    {t:"목적어가 두 개인 4형식 문장 쓰기", f:"S + V + 간접목적어(~에게) + 직접목적어(~을)", d:"give, send, show, tell, teach, lend, bring, buy, make, cook, get, ask 등 <b>수여동사</b>는 ‘사람에게 + 사물을’ 순서로 목적어 두 개를 가질 수 있습니다.",
     ex:[["My aunt *sent me a postcard* from Paris.","이모는 파리에서 나에게 엽서를 보내 주셨다."]]},
    {t:"4형식 ↔ 3형식 바꿔 쓰기", f:"S + V + 직접목적어 + to / for / of + 간접목적어", d:"직접목적어를 앞으로 보내면 간접목적어 앞에 전치사가 필요합니다. <b>to</b>: give, send, show, tell, teach, lend, bring, pass · <b>for</b>: buy, make, cook, get, find · <b>of</b>: ask",
     ex:[["She *made her son a sandwich*. → She made a sandwich *for* her son.","그녀는 아들에게 샌드위치를 만들어 주었다."]],
     tip:"직접목적어가 it, them 같은 <b>대명사</b>이면 3형식으로만 씁니다(× give me it → ○ give it to me). explain, suggest, describe, introduce는 4형식으로 쓸 수 없습니다."}
  ],
  sets:[
    {t:"유형 연습 1 · 문장 분석 & 어구 배열", pq:"직접목적어(~을/를) 덩어리를 모두 탭하여 고르시오.", items:[
      P("My grandmother knitted me [[a warm wool scarf]]."),
      P("The guide showed the tourists [[the oldest building in town]]."),
      P("Could you lend me [[your phone charger]] for a minute?"),
      P("Mr. Kim teaches us [[history and geography]]."),
      O("그 웨이터는 우리에게 메뉴를 가져다주었다.","brought / us / the menu","The waiter","."),
      O("내 친구가 나에게 흥미로운 질문을 하나 했다.","asked / me / an interesting question","My friend","."),
      O("아빠는 우리를 위해 특별한 저녁 식사를 요리해 주셨다.","cooked / a special dinner / for us","Dad","."),
      O("그녀는 자신의 오래된 자전거를 남동생에게 주었다.","gave / her old bicycle / to her brother","She",".")
    ]},
    {t:"유형 연습 2 · 어법·문장 전환·영작", items:[
      F("Please pass the salt for me.","for","to","pass는 3형식으로 바꿀 때 간접목적어 앞에 to를 쓴다."),
      F("Can you give me it tomorrow?","give me it","give it to me","직접목적어가 대명사 it이면 4형식으로 쓸 수 없다."),
      W("다음 문장을 3형식으로 바꿔 쓰시오.",null,"Jenny bought some flowers for her mom","",".",{src:"Jenny bought her mom some flowers."}),
      W("다음 문장을 3형식으로 바꿔 쓰시오.",null,"The reporter asked a difficult question of the mayor","",".",{src:"The reporter asked the mayor a difficult question."}),
      W("그 코치는 선수들에게 경기 규칙을 설명해 주었다.","(explain, the rules of the game, the players)","The coach explained the rules of the game to the players","",".",{cond:"explain은 4형식으로 쓸 수 없음에 유의하시오."})
    ]},
    {t:"서술형 실전 정복", items:[
      PS("A Warm Winter Event","Last month, our school held a charity event. Students made (A) {{to the children|the children*}} at a local shelter colorful cards. Some parents donated books (B) {{for|to*}} the shelter's library. __A local bakery offered us free cookies__, and the local newspaper wrote a story about the event. At the end, the principal explained (C) {{us the purpose|the purpose*}} of the event to everyone. __그 행사는 모두에게 행복한 기억을 주었다.__",[
        W("윗글의 첫 번째 밑줄 친 문장을 3형식으로 바꿔 쓰시오.",null,"A local bakery offered free cookies to us","",".",{src:"A local bakery offered us free cookies."}),
        O("윗글의 두 번째 밑줄 친 우리말과 같도록 주어진 어구를 배열하시오.","gave / everyone / happy memories","The event",".")
      ],{selkind:"어법상",ex:"(A) make + 간접목적어 + 직접목적어 → the children (B) donate는 3형식 동사로 to를 쓴다 (C) explain은 4형식으로 쓸 수 없으므로 explain + 목적어 + to + 사람"})
    ]}
  ]
},
{ id:4, title:"가목적어 it이 쓰인 문장", en:"Dummy Object it",
  points:[
    {t:"「it(가목적어) - to부정사구(진목적어)」 쓰기", f:"make / find / think / consider / believe + it + 형용사·명사 + (for + 목적격) + to-V", d:"5형식 문장에서 목적어가 to부정사구로 길어지면 목적어 자리에 <b>가목적어 it</b>을 두고 진목적어는 목적격 보어 뒤로 보냅니다.",
     ex:[["I *found it* difficult *to sleep* in the noisy room.","나는 시끄러운 방에서 잠드는 것이 어렵다는 것을 알았다."],["Online maps make *it* easy *for travelers to find* their way.","온라인 지도는 여행자들이 길을 찾는 것을 쉽게 해 준다."]]},
    {t:"「it(가목적어) - 명사절(진목적어)」 쓰기", f:"make / find / think + it + 형용사·명사 + that절", d:"진목적어가 that절일 때도 같은 방식으로 씁니다.",
     ex:[["She *made it* clear *that* she wouldn't change her mind.","그녀는 마음을 바꾸지 않을 것임을 분명히 했다."]],
     tip:"5형식에서는 to부정사·that절이 목적어 자리에 바로 올 수 없으므로 가목적어 it을 <b>생략할 수 없습니다</b>. (× I found difficult to sleep.)"}
  ],
  sets:[
    {t:"유형 연습 1 · 문장 분석 & 어구 배열", pq:"진목적어를 모두 탭하여 고르시오.", items:[
      P("I find it relaxing [[to listen to the sound of rain]]."),
      P("The new app makes it easy [[to split the bill with friends]]."),
      P("We thought it strange [[that nobody answered the door]]."),
      P("She considers it her duty [[to take care of her younger brothers]]."),
      O("나는 매일 일기를 쓰는 것이 도움이 된다고 생각한다.","think / it / helpful / to keep / a diary","I","every day."),
      O("그 소음은 우리가 집중하는 것을 어렵게 만들었다.","made / it / hard / for us / to concentrate","The noise","."),
      O("그는 자신이 그 팀에 합류할 것이라는 것을 분명히 했다.","made / it / clear / that / he / would join","He","the team."),
      O("우리는 그가 그 상을 탄 것이 놀랍다고 생각했다.","found / it / surprising / that / he / won","We","the award.")
    ]},
    {t:"유형 연습 2 · 어법·조건 영작", items:[
      F("I found difficult to understand his accent.","found difficult","found it difficult","5형식 문장에서 진목적어 to부정사구를 뒤로 보낼 때 가목적어 it을 생략할 수 없다."),
      F("Smartphones make it convenient find information quickly.","find","to find","가목적어 it의 진목적어는 to부정사로 쓴다."),
      W("나는 아침에 일찍 일어나는 것이 쉽다는 것을 알게 되었다.","(find, easy, wake up, early)","I found it easy to wake up early","","in the morning.",{cond:"가목적어 it을 사용하시오."}),
      W("그녀는 매일 아침 산책하는 것을 규칙으로 삼는다.","(make, a rule, take a walk)","She makes it a rule to take a walk","","every morning.",{cond:"가목적어 it을 사용하시오."}),
      W("많은 사람들은 그가 그 경기에서 진 것을 이상하게 생각했다.","(think, strange, that, lose, the game)","Many people thought it strange that he lost the game || Many people thought it strange that he had lost the game","",".")
    ]},
    {t:"서술형 실전 정복", items:[
      PS("Sleep and Screens","Many people find (A) {{that|it*}} difficult to fall asleep at night. One reason is the blue light from screens. It makes (B) {{hard it|it hard*}} for our brains to feel sleepy. Doctors consider it important (C) {{turn|to turn*}} off devices an hour before bed. __나는 잠들기 전에 책을 읽는 것이 효과적이라는 것을 알게 되었다.__",[
        O("윗글의 밑줄 친 우리말과 같도록 주어진 어구를 배열하시오.","found / it / effective / to read / a book","I","before going to sleep."),
        W("의사들이 권하는 내용을 가목적어 it을 사용하여 완성하시오.","(consider, important, turn off, devices)","consider it important to turn off devices","Doctors","an hour before bed.")
      ],{selkind:"어법상",ex:"(A) 가목적어 it (B) make + it(가목적어) + hard(보어) (C) 진목적어 to부정사"})
    ]}
  ]
}
],
test:[
  O("나는 내일 무엇을 입을지 아직 결정하지 못했다.","haven't / decided / what / to wear","I","tomorrow yet."),
  O("너는 그 가게가 언제 문을 닫는지 아니?","know / when / the store / closes","Do you","?"),
  O("그 선생님은 우리에게 흥미로운 이야기를 하나 해 주셨다.","told / us / an interesting story","The teacher","."),
  O("나는 혼자서 여행하는 것이 신난다고 생각한다.","think / it / exciting / to travel / alone","I","."),
  F("He avoided to look at me during the meeting.","to look","looking","avoid는 동명사를 목적어로 취한다."),
  F("Can you tell me what is her name?","what is her name","what her name is","간접의문문은 「의문사 + 주어 + 동사」 어순."),
  W("다음 문장을 3형식으로 바꿔 쓰시오.",null,"My cousin made a paper crane for me","",".",{src:"My cousin made me a paper crane."}),
  W("나는 그가 그 사실을 알고 있는지 궁금하다.","(wonder, whether, know, the truth)","I wonder whether he knows the truth || I wonder if he knows the truth","","."),
  W("그 지도는 우리가 그 섬을 찾는 것을 가능하게 했다.","(make, possible, for us, find, the island)","The map made it possible for us to find the island","",".",{cond:"가목적어 it을 사용하시오."}),
  M("다음 중 어법상 올바른 문장을 고르시오.",["She promised calling me back.","I don't know how to fix it.","He explained me the problem.","Do you think who will win?","I found hard to say no."],1,"「의문사 + to부정사」 목적어 (O). ① to call ③ explained the problem to me ④ Who do you think will win? ⑤ found it hard"),
  PS("The Two-Minute Rule","Do you often put off (A) {{to start|starting*}} your homework? A productivity expert suggests (B) {{what|that*}} you follow the “two-minute rule.” If a task takes less than two minutes, do it right away. This rule makes (C) {{it*|that}} easier to build good habits. __많은 학생들은 작은 일을 먼저 끝내는 것이 동기를 부여한다는 것을 알게 된다.__",[
    O("윗글의 밑줄 친 우리말과 같도록 주어진 어구를 배열하시오.","find / it / motivating / to finish / small tasks","Many students","first.")
  ],{selkind:"어법상",ex:"(A) put off + V-ing (B) suggest의 목적어 that절 (C) 가목적어 it"})
]
});
