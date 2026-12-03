/* Write Right — 고등 영어 서술형 쓰기 인터랙티브 학습 사이트 */
(function(){
"use strict";
const CH = window.CH || [], MOCK = window.MOCK || [], GUIDE = window.GUIDE || [];
CH.sort((a,b)=>a.id-b.id);
const COLORS = ["#1f3a5f","#2f6f62","#7a3e65","#a0522d","#3d5a99","#5b4b8a","#2c6e8f"];
const $ = (s,r=document)=>r.querySelector(s);
const h = (tag,attrs={},...kids)=>{const e=document.createElement(tag);for(const k in attrs){const v=attrs[k];if(k==="class")e.className=v;else if(k==="html")e.innerHTML=v;else if(k.startsWith("on"))e.addEventListener(k.slice(2),v);else if(v!==false&&v!=null)e.setAttribute(k,v===true?"":v);}for(const c of kids.flat()){if(c==null||c===false)continue;e.appendChild(typeof c==="string"||typeof c==="number"?document.createTextNode(String(c)):c);}return e;};
const esc = s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const app = $("#app");

/* ---------- storage ---------- */
const SKEY="wr_scores_v1";
function loadScores(){try{return JSON.parse(localStorage.getItem(SKEY)||"{}")}catch(e){return {}}}
function saveScore(key,s,m){try{const all=loadScores();const prev=all[key];all[key]={s,m,best:Math.max(s,prev?prev.best:0),t:Date.now()};localStorage.setItem(SKEY,JSON.stringify(all));}catch(e){}}
function getScore(key){return loadScores()[key]}

/* ---------- TTS ---------- */
const TTS={voice:null,rate:0.95,voices:[]};
const PREF=[/Ava.*(Natural|Online)/i,/Andrew.*(Natural|Online)/i,/Emma.*(Natural|Online)/i,/Brian.*(Natural|Online)/i,/Aria.*(Natural|Online)/i,/Jenny.*(Natural|Online)/i,/Guy.*(Natural|Online)/i,/Michelle.*(Natural|Online)/i,/Google US English/i,/Samantha/i,/Ava/i,/Allison/i,/Google UK English Female/i,/Serena/i,/Daniel/i,/Karen/i];
function loadVoices(){
  if(!("speechSynthesis" in window))return;
  const all=speechSynthesis.getVoices().filter(v=>/^en[-_]/i.test(v.lang));
  if(!all.length)return;
  TTS.voices=all;
  let saved=null;try{saved=localStorage.getItem("wr_voice");TTS.rate=parseFloat(localStorage.getItem("wr_rate"))||0.95}catch(e){}
  let pick=all.find(v=>v.name===saved);
  if(!pick){for(const re of PREF){pick=all.find(v=>re.test(v.name)&&/en[-_](US|GB)/i.test(v.lang));if(pick)break;}}
  if(!pick)pick=all.find(v=>/en[-_]US/i.test(v.lang))||all[0];
  TTS.voice=pick;
  const sel=$("#voiceSel");sel.innerHTML="";
  const ranked=[...all].sort((a,b)=>score(b)-score(a));
  for(const v of ranked){sel.appendChild(h("option",{value:v.name,selected:v===pick},`${v.name} (${v.lang})`));}
  $("#rateIn").value=TTS.rate;$("#rateVal").textContent=TTS.rate.toFixed(2);
  function score(v){const i=PREF.findIndex(re=>re.test(v.name));return (i<0?0:100-i)+(/US/i.test(v.lang)?1:0);}
}
if("speechSynthesis" in window){loadVoices();speechSynthesis.onvoiceschanged=loadVoices;}
let curBtn=null;
function speak(text,btn){
  if(!("speechSynthesis" in window)){toast("이 브라우저는 음성 재생을 지원하지 않습니다.");return;}
  const wasPlaying=curBtn===btn&&speechSynthesis.speaking;
  speechSynthesis.cancel();if(curBtn)curBtn.classList.remove("playing");curBtn=null;
  if(wasPlaying)return;
  const parts=String(text).replace(/\s+/g," ").match(/[^.!?]+[.!?]+["”’)]*|[^.!?]+$/g)||[text];
  if(btn){btn.classList.add("playing");curBtn=btn;}
  parts.forEach((p,i)=>{const u=new SpeechSynthesisUtterance(p.trim());u.lang=TTS.voice?TTS.voice.lang:"en-US";if(TTS.voice)u.voice=TTS.voice;u.rate=TTS.rate;u.pitch=1;
    if(i===parts.length-1)u.onend=u.onerror=()=>{if(btn){btn.classList.remove("playing");if(curBtn===btn)curBtn=null;}};speechSynthesis.speak(u);});
}
function spk(text){const b=h("button",{class:"spk",title:"원어민 발음 듣기","aria-label":"듣기"},"🔊");b.addEventListener("click",e=>{e.stopPropagation();speak(text,b)});return b;}
$("#voiceBtn").onclick=()=>{$("#voicePanel").hidden=!$("#voicePanel").hidden};
$("#voiceSel").onchange=e=>{TTS.voice=TTS.voices.find(v=>v.name===e.target.value)||TTS.voice;try{localStorage.setItem("wr_voice",TTS.voice.name)}catch(_){}};
$("#rateIn").oninput=e=>{TTS.rate=parseFloat(e.target.value);$("#rateVal").textContent=TTS.rate.toFixed(2);try{localStorage.setItem("wr_rate",TTS.rate)}catch(_){}};
$("#voiceTest").onclick=e=>speak("Hello, everyone! Let's practice writing clear and natural English sentences together.",e.target);
document.addEventListener("click",e=>{if(!e.target.closest(".voicebox"))$("#voicePanel").hidden=true});

function toast(msg){const t=$("#toast");t.textContent=msg;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,2200);}

/* ---------- answer normalisation ---------- */
function norm(s){
  s=String(s||"").toLowerCase().replace(/[‘’`´]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,"-");
  s=s.replace(/\bwon't\b/g,"will not").replace(/\bcan't\b/g,"cannot").replace(/\bshan't\b/g,"shall not").replace(/n't\b/g," not")
     .replace(/'re\b/g," are").replace(/'ve\b/g," have").replace(/'ll\b/g," will").replace(/\bi'm\b/g,"i am").replace(/\b(it|that|there|what|he|she|who)'s\b/g,"$1 is")
     .replace(/\bcan not\b/g,"cannot");
  s=s.replace(/[,;:!?."()]/g," ").replace(/\s+/g," ").trim();
  return s;
}
function tidy(s){return String(s).replace(/\s+/g," ").replace(/\s+([,.;:!?])/g,"$1").replace(/\(\s+/g,"(").trim();}
function seededShuffle(arr,seed){const a=arr.map((x,i)=>i);let s=seed||1;const rnd=()=>{s=(s*9301+49297)%233280;return s/233280};for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
  if(a.length>1&&a.every((x,i)=>x===i)){a.push(a.shift());}return a;}
function hashStr(s){let x=7;for(const c of s)x=(x*31+c.charCodeAt(0))%100003;return x+1;}
function stripMarks(s){return String(s).replace(/\[\[|\]\]/g,"").replace(/__/g,"").replace(/\{\{([^}]*)\}\}/g,(m,g)=>{const o=g.split("|");return (o.find(x=>x.endsWith("*"))||o[0]).replace(/\*$/,"")});}
function fullOf(it){
  if(it.say)return it.say;
  switch(it.k){
    case "pick":return stripMarks(it.s);
    case "order":return tidy(`${it.pre||""} ${(it.say_ans||it.w.join(" "))} ${it.post||""}`);
    case "write":return tidy(`${it.pre||""} ${it.a[0]} ${it.post||""}`);
    case "fix":{const r=Array.isArray(it.a[1])?it.a[1][0]:it.a[1];return it.full||tidy(it.s.replace(it.a[0],r));}
    case "passage":return stripMarks(it.text);
    default:return "";
  }
}
function capFirst(s){return s?s[0].toUpperCase()+s.slice(1):s}

/* ---------- item builders ---------- */
function buildItem(it,num,seedKey){
  const box=h("div",{class:it.sub?"subq":"q"});
  const ctl={el:box,max:1,graded:false,ok:false};
  const head=h("div",{class:"qhead"},h("span",{class:"qn"},it.sub?`(${num})`:String(num)+"."));
  box.appendChild(head);
  const reveal=h("div",{class:"reveal",hidden:true});
  const foot=h("div",{class:"qfoot"});
  let gradeFn,resetFn,ansText="";

  if(it.k==="pick"){
    head.appendChild(h("span",{class:"qko"},it.q||""));
    const raw=it.s.replace(/\[\[/g," \u0001 ").replace(/\]\]/g," \u0002 ").split(/\s+/).filter(Boolean);
    const toks=[];let inT=false;
    for(const r of raw){if(r==="\u0001"){inT=true;continue}if(r==="\u0002"){inT=false;continue}
      if(/^[,.;:!?)”"’]+$/.test(r)&&toks.length){toks[toks.length-1].w+=r;continue}
      toks.push({w:r,t:inT});}
    const sent=h("div",{class:"sent"});
    toks.forEach(t=>{t.el=h("span",{class:"tok"},t.w);t.el.onclick=()=>{if(ctl.graded)return;t.el.classList.toggle("sel")};sent.appendChild(t.el);sent.appendChild(document.createTextNode(" "));});
    box.appendChild(sent);
    ansText=toks.filter(t=>t.t).map(t=>t.w).join(" ").replace(/[,.;:!?]+$/,"");
    gradeFn=()=>{let ok=true;toks.forEach(t=>{const s=t.el.classList.contains("sel");if(s&&t.t)t.el.classList.add("right");else if(s&&!t.t){t.el.classList.add("wrong");ok=false}else if(!s&&t.t){t.el.classList.add("miss");ok=false}});return ok;};
    resetFn=()=>toks.forEach(t=>t.el.className="tok");
  }
  else if(it.k==="order"){
    if(it.ko)head.appendChild(h("span",{class:"qko"},it.ko));
    if(it.cond)box.appendChild(h("div",{class:"cond"},it.cond));
    const slot=h("div",{class:"slot empty"});
    const frame=h("div",{class:"frame"},h("span",{class:"eq"},"="));
    if(it.pre)frame.appendChild(h("span",{},it.pre));
    frame.appendChild(slot);
    if(it.post)frame.appendChild(h("span",{},it.post));
    box.appendChild(frame);
    const chips=h("div",{class:"chips"});
    const order=seededShuffle(it.w,hashStr(seedKey+it.w.join("|")));
    const picked=[];
    const bank=order.map(i=>{const c=h("span",{class:"chip"},it.w[i]);c.onclick=()=>{if(ctl.graded)return;c.classList.add("used");const sc=h("span",{class:"chip"},it.w[i]);const rec={i,src:c,el:sc};sc.onclick=()=>{if(ctl.graded)return;c.classList.remove("used");sc.remove();picked.splice(picked.indexOf(rec),1);slot.classList.toggle("empty",!picked.length)};picked.push(rec);slot.appendChild(sc);slot.classList.remove("empty")};chips.appendChild(c);return c;});
    box.appendChild(chips);
    ansText=it.pre?it.w.join(" "):capFirst(it.w.join(" "));
    const accepted=[ansText,...(it.alt||[])].map(norm);
    gradeFn=()=>accepted.includes(norm(picked.map(p=>it.w[p.i]).join(" ")));
    resetFn=()=>{picked.splice(0).forEach(p=>p.el.remove());bank.forEach(c=>c.classList.remove("used"));slot.classList.add("empty")};
  }
  else if(it.k==="write"){
    if(it.ko)head.appendChild(h("span",{class:"qko"},it.ko));
    if(it.src)box.appendChild(h("div",{class:"sent"},it.src));
    if(it.hint)box.appendChild(h("div",{class:"hint"},it.hint));
    if(it.cond)(Array.isArray(it.cond)?it.cond:[it.cond]).forEach(c=>box.appendChild(h("div",{class:"cond"},c)));
    const inp=h("input",{class:"inp",type:"text",placeholder:"정답을 입력하세요",autocomplete:"off",autocapitalize:"off",spellcheck:"false"});
    inp.addEventListener("keydown",e=>{if(e.key==="Enter")checkOne()});
    const frame=h("div",{class:"frame"},h("span",{class:"eq"},"="));
    if(it.pre)frame.appendChild(h("span",{},it.pre));
    frame.appendChild(inp);
    if(it.post)frame.appendChild(h("span",{},it.post));
    box.appendChild(frame);
    ansText=it.a[0];
    const acc=it.a.map(norm),accFull=it.a.map(a=>norm(`${it.pre||""} ${a} ${it.post||""}`));
    gradeFn=()=>{const v=norm(inp.value);return acc.includes(v)||accFull.includes(v)};
    resetFn=()=>{inp.value="";inp.disabled=false};
    ctl.lock=()=>inp.disabled=true;
  }
  else if(it.k==="fix"){
    head.appendChild(h("span",{class:"qko"},it.q||"어법상 틀린 부분을 찾아 바르게 고치시오."));
    if(it.ko)box.appendChild(h("div",{class:"muted tiny"},it.ko));
    box.appendChild(h("div",{class:"sent"},it.s));
    const w=h("input",{class:"inp small",placeholder:"틀린 부분",autocomplete:"off",spellcheck:"false"});
    const r=h("input",{class:"inp small",placeholder:"고친 표현",autocomplete:"off",spellcheck:"false"});
    box.appendChild(h("div",{class:"fixrow"},w,h("span",{},"→"),r));
    const rights=(Array.isArray(it.a[1])?it.a[1]:[it.a[1]]);
    ansText=`${it.a[0]} → ${rights[0]}`;
    gradeFn=()=>norm(w.value)===norm(it.a[0])&&rights.map(norm).includes(norm(r.value));
    resetFn=()=>{w.value="";r.value="";w.disabled=r.disabled=false};
    ctl.lock=()=>{w.disabled=r.disabled=true};
  }
  else if(it.k==="mc"){
    head.appendChild(h("span",{class:"qko"},it.q));
    if(it.src)box.appendChild(h("div",{class:"sent"},it.src));
    const wrap=h("div",{class:"mcopts"});let sel=-1;const L="①②③④⑤⑥";
    const btns=it.o.map((o,i)=>{const b=h("button",{class:"mco",type:"button"},h("span",{class:"lb"},L[i]),h("span",{},o));b.onclick=()=>{if(ctl.graded)return;sel=i;btns.forEach(x=>x.classList.remove("sel"));b.classList.add("sel")};wrap.appendChild(b);return b;});
    box.appendChild(wrap);
    ansText=`${L[it.a]} ${it.o[it.a]}`;
    gradeFn=()=>{btns[it.a].classList.add("right");if(sel>=0&&sel!==it.a)btns[sel].classList.add("wrong");return sel===it.a};
    resetFn=()=>{sel=-1;btns.forEach(b=>b.className="mco")};
  }
  else if(it.k==="passage"){
    head.appendChild(h("span",{class:"qko"},it.q||"다음 글을 읽고 물음에 답하시오."));
    const p=h("div",{class:"passage"});
    p.appendChild(h("div",{class:"ttl"},h("span",{},it.title||"Reading"),spk(fullOf(it))));
    const sels=[];
    let html=esc(it.text).replace(/__([^_]+)__/g,"<u>$1</u>").replace(/\n/g,"<br>");
    html=html.replace(/\{\{([^}]*)\}\}/g,(m,g)=>{const opts=g.split("|");const ci=opts.findIndex(x=>x.endsWith("*"));sels.push(ci);return `<select class="psel" data-i="${sels.length-1}"><option value="-1">  ▾ 선택  </option>${opts.map((o,i)=>`<option value="${i}">${o.replace(/\*$/,"")}</option>`).join("")}</select>`;});
    const body=h("div",{html});p.appendChild(body);
    if(it.gloss)p.appendChild(h("div",{class:"gloss"},it.gloss));
    box.appendChild(p);
    const selEls=[...body.querySelectorAll("select")];
    const subs=(it.qs||[]).map((q,i)=>buildItem(Object.assign({sub:true},q),i+1,seedKey+"s"+i));
    if(selEls.length){
      const lab=h("div",{class:"subq"},h("div",{class:"qhead"},h("span",{class:"qn"},"(▾)"),h("span",{class:"qko"},it.selq||`글의 각 ▾ 칸에서 ${it.selkind||"문맥·어법상"} 알맞은 것을 고르시오. (각 1점)`)));
      box.appendChild(lab);
    }
    subs.forEach(s=>box.appendChild(s.el));
    ctl.max=selEls.length+subs.reduce((a,s)=>a+s.max,0);
    ctl.subs=subs;
    ctl.grade=()=>{let sc=0;selEls.forEach((s,i)=>{const ok=parseInt(s.value)===sels[i];s.classList.add(ok?"right":"wrong");s.disabled=true;if(!ok){const o=s.options[sels[i]+1];s.title="정답: "+o.text}if(ok)sc++;else{s.insertAdjacentHTML("afterend",`<span class="tiny" style="color:var(--ok);font-weight:700"> → ${esc(s.options[sels[i]+1].text)}</span>`)}});subs.forEach(s=>{if(!s.graded)s.grade();sc+=s.score});ctl.graded=true;ctl.score=sc;ctl.ok=sc===ctl.max;box.classList.toggle("ok",ctl.ok);box.classList.toggle("bad",!ctl.ok);if(it.ex){reveal.hidden=false;reveal.innerHTML=`<div class="exp">💡 ${esc(it.ex)}</div>`;box.appendChild(reveal)}return sc;};
    ctl.reset=()=>{selEls.forEach(s=>{s.value="-1";s.disabled=false;s.className="psel";const n=s.nextElementSibling;if(n&&n.tagName==="SPAN"&&n.classList.contains("tiny"))n.remove()});subs.forEach(s=>s.reset());ctl.graded=false;box.classList.remove("ok","bad");reveal.hidden=true;};
    const fbtn=h("button",{class:"ghost sm",onclick:()=>{if(!ctl.graded){ctl.grade();onGraded()}}},"이 지문 채점");
    box.appendChild(h("div",{class:"qfoot"},h("span",{class:"sp"}),fbtn));
    return ctl;
  }

  function checkOne(){if(ctl.graded)return;ctl.grade();onGraded();}
  ctl.grade=()=>{
    const ok=!!gradeFn();ctl.graded=true;ctl.ok=ok;ctl.score=ok?1:0;
    box.classList.add(ok?"ok":"bad");if(ctl.lock)ctl.lock();
    const full=capFirst(fullOf(it));
    reveal.innerHTML="";
    reveal.appendChild(h("div",{},h("b",{},ok?"정답! ":"정답: "),h("span",{class:"ans"},ansText)));
    if(it.k==="write"&&it.a.length>1)reveal.appendChild(h("div",{class:"tiny muted"},"다른 정답: "+it.a.slice(1).join(" / ")));
    if(full&&it.k!=="mc")reveal.appendChild(h("div",{class:"full"},spk(full),h("span",{},full)));
    else if(full)reveal.appendChild(h("div",{class:"full"},spk(full),h("span",{},full)));
    if(it.ex)reveal.appendChild(h("div",{class:"exp"},"💡 "+it.ex));
    reveal.hidden=false;checkBtn.disabled=true;
    return ctl.score;
  };
  ctl.reset=()=>{ctl.graded=false;ctl.ok=false;ctl.score=0;box.classList.remove("ok","bad");reveal.hidden=true;resetFn();checkBtn.disabled=false;};
  const checkBtn=h("button",{class:"ghost sm",onclick:checkOne},"확인");
  if(it.k==="pick")foot.appendChild(spk(stripMarks(it.s)));
  foot.appendChild(h("span",{class:"sp"}));foot.appendChild(checkBtn);
  box.appendChild(foot);box.appendChild(reveal);
  return ctl;
}

/* ---------- page-level scoring ---------- */
let PAGE=null;
function onGraded(){if(!PAGE)return;updateLive();const done=PAGE.items.every(c=>c.graded);if(done)finish(false);}
function updateLive(){
  if(!PAGE)return;let s=0,m=0,g=0,gm=0;PAGE.items.forEach(c=>{m+=c.max;if(c.graded){s+=c.score;gm+=c.max;g++}});
  const el=$("#liveScore");if(el)el.textContent=`채점 ${g}/${PAGE.items.length} · ${s}/${gm}점`;
  // tab counters
  PAGE.sets.forEach(st=>{const t=st.tab;if(!t)return;const gr=st.items.filter(c=>c.graded);const sc=gr.reduce((a,c)=>a+c.score,0),mx=st.items.reduce((a,c)=>a+c.max,0);t.querySelector(".cnt").textContent=gr.length?`${sc}/${mx}`:`${mx}`;});
}
function finish(force){
  if(!PAGE)return;
  if(force)PAGE.items.forEach(c=>{if(!c.graded)c.grade()});
  let s=0,m=0;PAGE.items.forEach(c=>{s+=c.score||0;m+=c.max});
  updateLive();
  saveScore(PAGE.key,s,m);
  const pct=m?Math.round(s/m*100):0;
  const msg=pct>=90?"훌륭해요! 서술형 감각이 완벽합니다 🎉":pct>=70?"잘했어요! 틀린 문제의 해설을 다시 확인해 보세요.":pct>=50?"절반 이상 성공! 개념 정리를 복습하고 다시 도전해 보세요.":"개념 정리부터 차근차근 다시 살펴봐요 💪";
  const bd=PAGE.sets.map(st=>{const sc=st.items.reduce((a,c)=>a+(c.score||0),0),mx=st.items.reduce((a,c)=>a+c.max,0);return `${st.name} ${sc}/${mx}`}).join(" · ");
  const card=$("#resultCard");card.innerHTML="";card.hidden=false;
  card.append(h("div",{class:"ring",style:`--p:${pct}`},h("div",{},pct+"%")),
    h("div",{},h("h3",{},`총 ${s} / ${m}점`),h("div",{},msg),h("div",{class:"bd"},bd)),
    h("div",{class:"acts"},h("button",{class:"gold primary",onclick:resetPage},"↺ 다시 풀기"),h("a",{class:"ghost",href:"#/",style:"color:#fff;border-color:rgba(255,255,255,.3)"},"목록으로")));
  if(force)card.scrollIntoView({behavior:"smooth",block:"center"});
}
function resetPage(){if(!PAGE)return;PAGE.items.forEach(c=>c.reset());$("#resultCard").hidden=true;updateLive();window.scrollTo({top:0,behavior:"smooth"});toast("모든 답을 지웠어요. 다시 도전!");}

/* ---------- views ---------- */
function unitKey(c,u){return `u${c}-${u}`}
function pctOf(key){const s=getScore(key);return s?Math.round(s.best/s.m*100):null}

function home(){
  PAGE=null;app.innerHTML="";
  const nUnits=CH.reduce((a,c)=>a+c.units.length,0);
  const nQ=CH.reduce((a,c)=>a+c.units.reduce((b,u)=>b+u.sets.reduce((x,s)=>x+s.items.length,0),0)+(c.test?c.test.length:0),0)+MOCK.reduce((a,m)=>a+m.items.length,0);
  const keys=[];CH.forEach(c=>{c.units.forEach(u=>keys.push(unitKey(c.id,u.id)));keys.push("t"+c.id)});MOCK.forEach(m=>keys.push("m"+m.id));
  const done=keys.filter(k=>getScore(k)).length;
  app.appendChild(h("section",{class:"hero"},
    h("h1",{html:"문장을 <em>설계</em>하는 힘,<br>고등 영어 서술형 쓰기"}),
    h("p",{},"주어 · 서술어 · 목적어 · 보어 · 수식어 · 관계절 · 특수구문까지 — 문장 성분별로 개념을 익히고, 배열 · 영작 · 어법 · 지문형 서술형 문제를 바로 풀어 점수로 확인하세요. 모든 예문은 원어민 음성으로 들을 수 있습니다."),
    h("div",{class:"stats"},h("span",{class:"stat"},h("b",{},CH.length),"챕터"),h("span",{class:"stat"},h("b",{},nUnits),"유닛"),h("span",{class:"stat"},h("b",{},nQ),"문항"),h("span",{class:"stat"},h("b",{},MOCK.length),"회 실전 모의고사")),
    h("div",{class:"overall"},h("div",{class:"tiny",style:"margin-bottom:6px;color:#d5deeb"},`나의 진도 ${done} / ${keys.length}`),h("div",{class:"bar"},h("i",{style:`width:${keys.length?done/keys.length*100:0}%`})))
  ));
  if(GUIDE.length){
    app.appendChild(h("h2",{class:"sec"},"서술형 10대 유형",h("small",{},"카드를 눌러 유형별 공략법을 확인하세요")));
    const g=h("div",{class:"guide"});
    GUIDE.forEach((x,i)=>{const c=h("div",{class:"gitem"},h("b",{},h("span",{class:"n"},String(i+1).padStart(2,"0")),x.t),h("p",{},x.d));c.onclick=()=>c.classList.toggle("open");g.appendChild(c)});
    app.appendChild(g);
  }
  app.appendChild(h("h2",{class:"sec"},"챕터별 학습",h("small",{},"유닛 = 개념 정리 + 유형 연습 1·2 + 실전 정복")));
  const grid=h("div",{class:"chgrid"});
  CH.forEach((c,ci)=>{
    const col=COLORS[ci%COLORS.length];
    const body=h("div",{class:"chbody"});
    c.units.forEach(u=>{const p=pctOf(unitKey(c.id,u.id));body.appendChild(h("a",{class:"ulink",href:`#/u/${c.id}/${u.id}`},h("span",{class:"u"},"UNIT "+u.id),h("span",{class:"t"},u.title),h("span",{class:"sc"+(p!=null?" done":"")},p!=null?p+"%":"–")))});
    if(c.test){const p=pctOf("t"+c.id);body.appendChild(h("a",{class:"ulink test",href:`#/t/${c.id}`},h("span",{class:"u"},h("span",{class:"pill"},"TEST")),h("span",{class:"t"},"Chapter Test"),h("span",{class:"sc"+(p!=null?" done":"")},p!=null?p+"%":"–")));}
    grid.appendChild(h("div",{class:"chcard"},h("div",{class:"chhead",style:`background:${col}`},h("div",{},h("div",{class:"num"},"CHAPTER "+c.id),h("h3",{},c.title)),h("div",{class:"en"},c.en)),body));
  });
  app.appendChild(grid);
  if(MOCK.length){
    app.appendChild(h("h2",{class:"sec"},"서술형 실전 모의고사",h("small",{},"전 범위 종합 · 지문형 포함")));
    const mg=h("div",{class:"mockgrid"});
    MOCK.forEach(m=>{const p=pctOf("m"+m.id);mg.appendChild(h("a",{class:"mock",href:`#/m/${m.id}`},h("div",{class:"n"},m.id+"회"),h("div",{},"서술형 실전 모의고사"),h("div",{class:"sc"},p!=null?`최고 점수 ${p}%`:`${m.items.length}문항 · 미응시`)))});
    app.appendChild(mg);
  }
  window.scrollTo(0,0);
}

function renderSets(sets,key,headerEl,crumbEl,navEl,hasConcept,unit,color){
  app.innerHTML="";app.appendChild(crumbEl);app.appendChild(headerEl);
  const tabs=h("div",{class:"tabs"});const panels=[];
  PAGE={key,items:[],sets:[]};
  function show(i){panels.forEach((p,j)=>p.hidden=j!==i);[...tabs.querySelectorAll(".tab")].forEach((t,j)=>t.classList.toggle("on",j===i));window.scrollTo({top:headerEl.offsetTop-10,behavior:"smooth"});}
  let idx=0;
  if(hasConcept){
    const p=h("section",{});
    unit.points.forEach((pt,i)=>{
      const card=h("div",{class:"point"},h("h3",{},h("span",{class:"pn"},"POINT "+(i+1)),pt.t));
      if(pt.f)card.appendChild(h("div",{class:"form"},pt.f));
      card.appendChild(h("p",{class:"d",html:pt.d}));
      (pt.ex||[]).forEach(e=>{const en=e[0];card.appendChild(h("div",{class:"ex"},spk(en.replace(/\*/g,"")),h("div",{},h("div",{class:"en",html:esc(en).replace(/\*([^*]+)\*/g,"<mark>$1</mark>")}),h("div",{class:"ko"},e[1]))));});
      if(pt.tip)card.appendChild(h("div",{class:"tip",html:"<b>TIP</b> "+pt.tip}));
      p.appendChild(card);
    });
    p.appendChild(h("div",{style:"text-align:center;margin-top:16px"},h("button",{class:"primary",onclick:()=>show(1)},"개념 확인 완료 → 유형 연습 1 풀기")));
    const t=h("button",{class:"tab on"},"개념 정리",h("span",{class:"cnt"},""));t.onclick=(n=>()=>show(n))(idx);tabs.appendChild(t);panels.push(p);idx++;
  }
  sets.forEach((st,si)=>{
    const p=h("section",{hidden:hasConcept||si>0?true:false});
    p.appendChild(h("div",{class:"setintro"},h("div",{},h("h2",{},st.t),st.inst?h("div",{class:"inst"},st.inst):null)));
    const ctls=st.items.map((it,i)=>buildItem(it.k==="pick"&&!it.q&&st.pq?Object.assign({},it,{q:st.pq}):it,i+1,key+"-"+si+"-"+i));
    ctls.forEach(c=>p.appendChild(c.el));
    const isLast=si===sets.length-1;
    p.appendChild(h("div",{style:"text-align:center;margin-top:16px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap"},
      h("button",{class:"ghost",onclick:()=>{ctls.forEach(c=>{if(!c.graded)c.grade()});onGraded();updateLive();toast(`${st.t} 채점 완료!`)}},"이 세트 전체 채점"),
      !isLast?h("button",{class:"primary",onclick:()=>show(idx0+si+1)},"다음 세트 →"):h("button",{class:"primary gold",onclick:()=>finish(true)},"최종 점수 확인")));
    const t=h("button",{class:"tab"+(!hasConcept&&si===0?" on":"")},st.t,h("span",{class:"cnt"},""));
    t.onclick=(n=>()=>show(n))(idx);tabs.appendChild(t);panels.push(p);idx++;
    PAGE.items.push(...ctls);PAGE.sets.push({name:st.t.replace(/·.*/,"").trim(),items:ctls,tab:t});
  });
  const idx0=hasConcept?1:0;
  tabs.appendChild(h("div",{class:"scorebar"},h("span",{class:"live",id:"liveScore"},""),h("button",{class:"ghost sm",onclick:resetPage},"↺ 다시 풀기"),h("button",{class:"primary sm",onclick:()=>finish(true)},"전체 채점")));
  app.appendChild(tabs);panels.forEach(p=>app.appendChild(p));
  app.appendChild(h("div",{id:"resultCard",class:"resultcard",hidden:true}));
  if(navEl)app.appendChild(navEl);
  updateLive();
  const prev=getScore(key);if(prev)toast(`지난 최고 점수: ${prev.best}/${prev.m}점`);
  window.scrollTo(0,0);
}

function flatUnits(){const r=[];CH.forEach(c=>{c.units.forEach(u=>r.push({type:"u",c,u}));if(c.test)r.push({type:"t",c});});MOCK.forEach(m=>r.push({type:"m",m}));return r;}
function navFor(curKey){
  const all=flatUnits();const i=all.findIndex(x=>(x.type==="u"?unitKey(x.c.id,x.u.id):x.type==="t"?"t"+x.c.id:"m"+x.m.id)===curKey);
  const lab=x=>x.type==="u"?[`CH ${x.c.id} · UNIT ${x.u.id}`,x.u.title,`#/u/${x.c.id}/${x.u.id}`]:x.type==="t"?[`CH ${x.c.id}`,`Chapter Test — ${x.c.title}`,`#/t/${x.c.id}`]:["실전 모의고사",`${x.m.id}회`,`#/m/${x.m.id}`];
  const nav=h("div",{class:"unitnav"});
  if(i>0){const [a,b,c]=lab(all[i-1]);nav.appendChild(h("a",{href:c},h("small",{},"← 이전 · "+a),b));}else nav.appendChild(h("span",{style:"flex:1"}));
  if(i<all.length-1){const [a,b,c]=lab(all[i+1]);nav.appendChild(h("a",{class:"nx",href:c},h("small",{},"다음 · "+a+" →"),b));}else nav.appendChild(h("span",{style:"flex:1"}));
  return nav;
}

function unitView(cid,uid){
  const c=CH.find(x=>x.id===cid);const u=c&&c.units.find(x=>x.id===uid);if(!u)return home();
  const col=COLORS[(CH.indexOf(c))%COLORS.length];
  const crumb=h("div",{class:"crumb"},h("a",{href:"#/"},"홈")," › ",`CHAPTER ${c.id} ${c.title}`," › ",`UNIT ${u.id}`);
  const head=h("div",{class:"uhead",style:`background:${col}`},h("div",{class:"k"},`CHAPTER ${c.id} · ${c.title}  |  UNIT ${u.id}`),h("h1",{},u.title),h("div",{class:"en"},u.en||""));
  renderSets(u.sets,unitKey(c.id,u.id),head,crumb,navFor(unitKey(c.id,u.id)),true,u,col);
}
function testView(cid){
  const c=CH.find(x=>x.id===cid);if(!c||!c.test)return home();
  const col=COLORS[(CH.indexOf(c))%COLORS.length];
  const crumb=h("div",{class:"crumb"},h("a",{href:"#/"},"홈")," › ",`CHAPTER ${c.id} ${c.title}`," › Chapter Test");
  const head=h("div",{class:"uhead",style:`background:${col}`},h("div",{class:"k"},`CHAPTER ${c.id} · ${c.title}`),h("h1",{},"Chapter Test"),h("div",{class:"en"},"챕터 전체 문법 포인트 종합 서술형 평가"));
  const groups=c.testSets||[{t:"Chapter Test",items:c.test}];
  renderSets(groups,"t"+c.id,head,crumb,navFor("t"+c.id),false);
}
function mockView(mid){
  const m=MOCK.find(x=>x.id===mid);if(!m)return home();
  const crumb=h("div",{class:"crumb"},h("a",{href:"#/"},"홈")," › 서술형 실전 모의고사"," › ",m.id+"회");
  const head=h("div",{class:"uhead",style:"background:linear-gradient(120deg,#1b2433,#1f3a5f)"},h("div",{class:"k"},"FINAL CHALLENGE"),h("h1",{},`서술형 실전 모의고사 ${m.id}회`),h("div",{class:"en"},m.sub||"전 범위 종합 · 실제 내신 서술형 형식"));
  renderSets([{t:`${m.id}회 모의고사`,inst:"제한 시간 30분을 목표로 풀어 보세요. 모든 문항을 푼 뒤 ‘최종 점수 확인’을 누르세요.",items:m.items}],"m"+m.id,head,crumb,navFor("m"+m.id),false);
}

function route(){
  if("speechSynthesis" in window)speechSynthesis.cancel();
  const p=(location.hash||"#/").slice(2).split("/");
  if(p[0]==="u")unitView(+p[1],+p[2]);
  else if(p[0]==="t")testView(+p[1]);
  else if(p[0]==="m")mockView(+p[1]);
  else home();
}
window.addEventListener("hashchange",route);
route();
})();
