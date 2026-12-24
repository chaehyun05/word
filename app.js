{
const $=i=>document.getElementById(i),K='toeic-sheet-v1',calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// a 답, d 제출한 실전, e 실전 끝나는 시각, at 탭마다 보던 장
let s={tab:'g',at:{},a:{},d:{},e:{}},tm=0,tick=0,slow=false;
const save=()=>{try{localStorage.setItem(K,JSON.stringify(s))}catch(e){}};
const mix=(o,h)=>{o=[...o];for(let k=o.length-1;k>0;k--){h=(h*1103+12345)%65536;const j=(h>>4)%(k+1);[o[k],o[j]]=[o[j],o[k]]}return o};
const hash=t=>[...t].reduce((h,c)=>(h*31+c.charCodeAt())%65536,7);
const one=q=>{const o=q[1].split('|');return{s:q[0],a:o[0],o:mix(o,hash(q[0]+q[1])),x:q[2]}};
const old=q=>{const o=q[1].split('|');return{s:q[0],a:o[0],o:mix(o,hash(q[0])),x:q[2]}};
const words=x=>{
 const near=(i,k)=>mix(x.w.map((_,j)=>j).filter(j=>j!==i),hash(x.w[i][0])+k).slice(0,2).map(j=>x.w[j][k]);
 return[...x.w.map((w,i)=>({s:w[0]+'의 뜻은?',a:w[1],o:mix([w[1],...near(i,1)],hash(w[0]+'m')),x:w[0]+' = '+w[1]+'.'})),
  ...x.w.map((w,i)=>({s:w[2],a:w[0],o:mix([w[0],...near(i,0)],hash(w[2])),x:w[3]}))]};
const group=x=>x.items.flatMap((it,n)=>{
 const top={ps:it.ps,au:it.ps?null:`audio/${x.id}-${n+1}.mp3`},scr=it.v&&it.v.map(v=>v[1]).join('\n');
 if(it.o){const o=it.o.split('|');return[{...top,s:it.sc||'질문을 듣고 알맞은 대답을 고르세요. (Choice A, B, C 순서로 나와요)',ask:it.ask,h:1,a:o.find(z=>z[0]==='*').slice(1),o:o.map(z=>z.replace('*','')),x:it.x,n,last:1}]}
 return it.q.map((q,j)=>({...one(q),...(j?{}:top),scr,n,last:j===it.q.length-1}))});
// grammar1.js, grammar2.js의 글을 장으로 바꿉니다
const parse=t=>{const L=[];let ch='',x;for(const l of t.split('\n')){const c=l[0],v=l.slice(2),p=v.split('|').map(z=>z.trim());
 if(c==='#')ch=v;else if(c==='@')L.push(x={id:p[0],t:p[1],ch,e:[],q:[]});else if(c==='p')x.p=v;else if(c==='e')x.e.push(p);
 else if(c==='q'){const o=p[1].split('/');x.q.push({s:p[0],a:o[0],o:mix(o,hash(p[0]+p[1])),x:p[2]})}}return L};
// 내 단어장: [day, 단어, 뜻]. 같은 뜻이 겹치는 단어는 오답으로 쓰지 않습니다
const W='toeic-mywords-v1',toks=m=>m.replace(/[(~)]/g,' ').split(/[,\s/]+/).filter(z=>z.length>1);
const FIX={lagislation:'legislation',corporatiion:'corporation',epuipment:'equipment',curteous:'courteous',tighly:'tightly',conviniently:'conveniently',incrative:'lucrative',distributuion:'distribution',symtom:'symptom'};
// 뜻이 비슷해서 함께 보기에 나오면 헷갈리는 말들
const SYN=['급여 임금 월급','상품 물건 품목 제품','상품권 교환권 할인권','소포 배송 배달','업체 업자','정확한 정밀한','연구 조사 분석','개선 높이다 향상 강화','연회 연수회 세미나 강의 강좌','지출 비용 요금','수익 이익 매출 소득 수입','봉사료 팁','임대 대여 빌리다','추천 권하다 제안','적당한 적절한 적합한 알맞은 합리적인 이상적인 충분한','계약 합의','고장 오작동 결함 불량','거의 대략','서신 편지','후임 후계자','즉시 곧 신속','기술 기법 방법','등록 접수 신청','행사 의식 축제 축하','손님 고객 관객','통지 알리다 알림 안내','중요한 주요','창고 저장','경로 노선 지름길 우회','회사 기업 법인','판자 상자','의무 의무적','보수 수리 개조 수선','끝내다 마무리 완료 종료','조정 수정 바꾸다','상 상여금','예측 예상 예정','전문가 전문','어기다 위반','막다 방해','쓰레기 버리다','광고 홍보 판촉','이전 옮기다 전근','운송 화물','의사 의료','자주 가끔','공손한 예의','협력 공동 협동','목적 목표','휴게실 라운지','현재 지금 최근','성취 달성 이루다','시행 수행 실시 실행','필요 필수','답장 응답 답신 대답','최신 최첨단','긴급 즉각 급한','장애물 차질 문제','제한 규정 정책 방침 규칙','얻다 획득 습득','보여 나타내 드러내 증명','허락 허가 승인 가능하게','놀라 인상','줄이다 감소 하락','늘리다 증가 확장','보호 보존 유지','만들 제조 생산','가르치 교육 훈련','선택 고르 결정','다양한 많은 여러 다수','경유 들르는','건설 짓다','넓히 연장 늘이','견적 추정 예측 계산','성장 증가 인상','발견 발전','돕다 도움'].map(g=>g.split(' '));
const like=(a,b)=>b.some(t=>a.some(u=>u.includes(t)||t.includes(u)))||SYN.some(g=>g.some(w=>a.some(t=>t.includes(w)))&&g.some(w=>b.some(t=>t.includes(w))));
const mine=(list,pre='m',names)=>{const by=new Map;for(let[d,w,m]of list){w=FIX[w]||w;if(!by.has(d))by.set(d,[]);by.get(d).push([w,m])}
 return[...by].flatMap(([d,ws])=>{const n=Math.max(1,Math.round(ws.length/10)),z=Math.ceil(ws.length/n);
  return Array.from({length:n},(_,k)=>ws.slice(k*z,k*z+z)).filter(p=>p.length).map((p,k)=>{
   const far=(w,i)=>{const a=toks(w[1]),got=[];for(const y of mix(ws,hash(w[0]+i))){if(y[0]===w[0]||like(a,toks(y[1]))||got.some(g=>g[0]===y[0]||g[1]===y[1]))continue;got.push(y);if(got.length===3)break}return got};
   const nm=names?`${d}일`:/^\d+$/.test(d)?`Day ${d}`:d;
   return{id:`${pre}${d}-${k+1}`,own:!names,ch:names?names[d]:nm,t:`${nm}의 ${k+1}번째 묶음`,p:'소리 내어 두 번 읽고, 뜻을 손으로 가린 채 한 번 말해 본 다음 문제를 풀어요.',m:p,
    q:[...p.map(w=>({s:w[0],a:w[1],o:mix([w[1],...far(w,1).map(y=>y[1])],hash(w[0]+'m')),x:`${w[0]} = ${w[1]}`})),...p.map(w=>({s:w[1],a:w[0],o:mix([w[0],...far(w,2).map(y=>y[0])],hash(w[0]+'w')),x:`${w[0]} = ${w[1]}`}))]}})})};
let my=typeof MYWORDS!=='undefined'?MYWORDS:null;const packed=!!my;if(!my)try{my=JSON.parse(localStorage.getItem(W))}catch(e){}
const TALK=['술술 말했어요','더듬었어요','못 했어요'];
const NM={},theme=[];{let d=0;for(const l of WORDS.split('\n'))if(l[0]==='#')NM[++d]=l.slice(2);else if(l.includes('|'))theme.push([String(d),...l.split('|')])}
const T={
 g:{t:'문법',l:[...SHEETS.filter(x=>!x.w).map(x=>({...x,ch:'0. 먼저 할 16장',q:x.q.map(old)})),...parse(GRAMMAR1),...parse(GRAMMAR2)]},
 w:{t:'단어',l:[...SHEETS.filter(x=>x.w).map(x=>({...x,ch:'기본 단어',q:words(x)})),...mine(theme,'n',NM),...parse(VOCAB),...mine(my||[])]},
 l:{t:'듣기',l:LISTENING.map(x=>({...x,q:group(x)}))},
 r:{t:'읽기',l:READING.map(x=>({...x,q:group(x)}))},
 t:{t:'실전',l:TESTS.map(x=>({...x,q:x.items?group(x):x.q.map(one)}))},
 o:{t:'오픽',l:OPIC.map(x=>({...x,talk:1,q:x.items.map(it=>({s:it.k,a:TALK[0],o:TALK,x:''}))}))},
 p:{t:'계획',l:[]}};
const cur=()=>T[s.tab].l[s.at[s.tab]||0],key=(x,i)=>x.id+'-'+i,ans=(x,i)=>s.a[key(x,i)],good=(x,i)=>ans(x,i)===x.q[i].a;
const shown=(x,i)=>x.min?!!s.d[x.id]:!!ans(x,i);
const tally=x=>{let n=0,g=0;x.q.forEach((_,i)=>{if(ans(x,i)){n++;if(good(x,i))g++}});const t=x.q.length;return{n,g,t,done:x.min?!!s.d[x.id]:n===t,p:Math.round(g/t*100)}};
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const hi=t=>t.replace(/\*(.+?)\*/g,'<mark>$1</mark>');
const pen=ok=>`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="${ok?'M30 5C12 1 2 14 5 27c3 14 23 19 34 8C49 24 42 8 24 6':'M40 5L8 43'}"/></svg>`;

const A=new Audio();A.preload='none';let src='';
const mark=()=>document.querySelectorAll('.au').forEach(e=>{const on=e.dataset.au===src;{const b=e.querySelector('[data-p]');b.textContent=on&&!A.paused?'멈추기':b.dataset.l||'듣기'};e.querySelector('i').style.width=on&&A.duration?A.currentTime/A.duration*100+'%':0;const b=e.querySelector('[data-sl]');b.setAttribute('aria-pressed',slow);b.textContent=slow?'천천히 켜짐':'천천히'});
for(const e of['play','pause','timeupdate','ended'])A.addEventListener(e,mark);
A.addEventListener('error',()=>{if(src)document.querySelectorAll('.au').forEach(e=>{if(e.dataset.au===src)e.querySelector('[data-er]').textContent='음성을 불러오지 못했어요. 새로고침해 보세요.'})});
const hush=()=>{A.pause();src=''};
function play(u){if(src===u&&!A.paused){A.pause();return}if(src!==u){src=u;A.src=u}A.playbackRate=A.defaultPlaybackRate=slow?.75:1;A.play().catch(()=>{})}

function head(){
 const l=T[s.tab].l,ds=l.map(tally),d=ds.filter(t=>t.done).length,all=Object.values(T).flatMap(z=>z.l),ad=all.filter(x=>tally(x).done).length,p=ad/all.length;
 $('prog').textContent=l.length?`${T[s.tab].t} ${l.length}장 중 ${d}장, 전체 ${all.length}장 중 ${ad}장 끝냈어요.`:`전체 ${all.length}장 중 ${ad}장 끝냈어요.`;
 $('ln').style.width=p*92+'%';$('pc').style.left=`calc(${p*92}% - 4px)`;
 $('main').innerHTML=Object.entries(T).map(([k,v])=>`<button data-t="${k}" aria-current="${k===s.tab}">${v.t}</button>`).join('');
 const sl=$('tabs').scrollLeft;$('tabs').style.display=l.length?'':'none';
 const now=l[s.at[s.tab]||0],G=[];l.forEach((x,c)=>{let g=G.find(z=>z.n===x.ch);if(!g)G.push(g={n:x.ch,c,k:0,d:0});g.k++;if(ds[c].done)g.d++});
 $('chap').hidden=G.length<2;document.querySelector('[for=chap]').hidden=G.length<2;$('impb').hidden=s.tab!=='w'||packed;$('pick').style.display=G.length<2&&$('impb').hidden?'none':'';if(s.tab!=='w')$('imp').hidden=true;
 $('chap').innerHTML=G.map(g=>`<option value="${g.c}">${esc(g.n)} (${g.d}/${g.k})</option>`).join('');if(now)$('chap').value=G.find(g=>g.n===now.ch).c;
 $('tabs').innerHTML=l.map((x,c)=>now&&x.ch!==now.ch?'':`<button data-c="${c}" aria-current="${c===(s.at[s.tab]||0)}"><b>${c+1}장 <i>${ds[c].done?x.talk?'완료':ds[c].p+'점':''}</i></b>${esc(x.t)}</button>`).join('');$('tabs').scrollLeft=sl;
}
function qh(x,i){
 const q=x.q[i],v=ans(x,i),on=shown(x,i),ok=good(x,i),hid=q.h&&!on;
 const e=x.m?esc:t=>t,st=e(q.h&&q.ask&&on?q.ask:q.s).replace('___',`<u>${on?q.a:'&emsp;&emsp;&emsp;'}</u>`);
 return `<div class="no">${i+1}${on?pen(ok):''}</div><p class="s">${st}</p><div class="ops${q.h&&on||q.o.some(o=>o.length>22)?' col':''}">${q.o.map((o,k)=>`<button data-k="${k}" class="${on?o===q.a?'ok':o===v?'no2':'':o===v?'sel':''}">${q.h?'ABC'[k]+(hid?'':'. '+o):e(o)}</button>`).join('')}</div><p class="fb" aria-live="polite">${on?(ok?'맞았어요. ':v?`정답은 ${e(q.a).replace(/\.$/,'')}. `:`안 풀었어요. 정답은 ${q.a.replace(/\.$/,'')}. `)+e(q.x):''}</p>`;
}
const script=(x,n)=>{const g=x.q.map((q,i)=>[q,i]).filter(z=>z[0].n===n);return g[0][0].scr&&g.every(z=>shown(x,z[1]))?`<div class="scr"><b>대본</b><br>${g[0][0].scr.replace(/\n/g,'<br>')}</div>`:''};
// 녹음은 이 페이지를 브라우저에서 바로 열었을 때만 됩니다
const canRec=self===top&&!!navigator.mediaDevices?.getUserMedia&&!!window.MediaRecorder;let rec=null,left=0,tt=0;
const auB=(u,l,c)=>`<div class="au" data-au="${u}"><button data-p data-l="${l}"${c?' class="pri"':''} style="min-width:112px">${l}</button><button data-sl aria-pressed="false">천천히</button><span class="bar"><i></i></span><span data-er role="alert"></span></div>`;
const rate=(x,i)=>{const v=ans(x,i);return`<p style="margin:14px 0 8px">어땠나요?</p><div class="ops">${TALK.map((o,k)=>`<button data-r="${k}" aria-pressed="${o===v}" class="${o===v?'sel':''}">${o}</button>`).join('')}</div>`};
const talk=x=>x.items.map((it,i)=>`<section class="tk" data-i="${i}"><h3>질문 ${i+1}</h3>${auB(`audio/${x.id}-${i+1}q.mp3`,'질문 듣기',1)}
 <details><summary>질문 글로 보기</summary><p lang="en" style="font-size:18px">${it.k}</p><p style="color:var(--mut)">${it.h}</p></details>
 <p>이 순서로 말해 보세요.</p><ol>${it.st.map(z=>`<li>${z}</li>`).join('')}</ol>
 <div class="tools" style="align-items:center"><span class="big" data-tm>${mmss(it.sec)}</span><button data-go class="pri">말하기 시작</button>${canRec?'<button data-rec>녹음하며 시작</button>':''}</div><p data-tms aria-live="polite" style="color:var(--mut);margin-top:8px">${canRec?'녹음은 저장되거나 보내지지 않고, 다른 장으로 가면 지워져요.':'내 목소리를 다시 들으려면 휴대폰 녹음기를 켜고 말해 보세요.'}</p><div data-play></div>
 <details><summary>예시 답변 (먼저 말해 본 뒤에 여세요)</summary>${auB(`audio/${x.id}-${i+1}a.mp3`,'예시 듣기')}<p lang="en" style="font-size:18px">${it.s}</p></details>
 <div data-rate>${rate(x,i)}</div></section>`).join('');
const halt=()=>{clearInterval(tt);tt=0;if(rec){const r=rec;rec=null;if(r.state!=='inactive')r.stop()}document.querySelectorAll('.tk [data-go]').forEach(b=>b.textContent='말하기 시작')};
async function speak(el,withRec){
 if(tt||rec){halt();el.querySelector('[data-tms]').textContent='멈췄어요. 예시 답변과 비교해 보세요.';return}
 hush();const it=cur().items[+el.dataset.i],m=el.querySelector('[data-tms]'),c=el.querySelector('[data-tm]');
 if(withRec)try{const st=await navigator.mediaDevices.getUserMedia({audio:true}),r=new MediaRecorder(st),d=[];r.ondataavailable=e=>d.push(e.data);r.onstop=()=>{st.getTracks().forEach(z=>z.stop());const a=document.createElement('audio');a.controls=true;a.src=URL.createObjectURL(new Blob(d,{type:r.mimeType}));el.querySelector('[data-play]').replaceChildren(a)};if(!el.isConnected){st.getTracks().forEach(z=>z.stop());return}r.start();rec=r}catch(e){m.textContent='마이크를 쓸 수 없어요. 브라우저의 마이크 허용을 확인해 주세요.';return}
 const end=Date.now()+it.sec*1000;el.querySelector('[data-go]').textContent='멈추기';m.textContent=rec?'녹음 중이에요. 영어로 말하세요.':'영어로 말하세요.';
 const f=()=>{const n=Math.max(0,Math.ceil((end-Date.now())/1000));c.textContent=mmss(n);if(!n){halt();m.textContent='끝났어요. 예시 답변과 비교해 보세요.'}};f();tt=setInterval(f,250);
}
const body=x=>x.talk?talk(x):x.q.map((q,i)=>(q.au?`<div class="au" data-au="${q.au}"><button data-p class="pri" style="min-width:96px">듣기</button><button data-sl aria-pressed="false">천천히</button><span class="bar"><i></i></span><span data-er role="alert" style="flex-basis:auto"></span></div>`:'')+(q.ps?`<div class="ps" lang="en">${q.ps}</div>`:'')+`<section class="q" data-i="${i}">${qh(x,i)}</section>`+(q.last&&q.scr?`<div data-scr="${q.n}">${script(x,q.n)}</div>`:'')).join('');
function foot(){
 const x=cur(),t=tally(x),run=x.min&&s.e[x.id]&&!t.done;
 document.querySelector('.end').style.display=x.min&&!run&&!t.done?'none':'';
 $('st').innerHTML=x.talk?(t.done?'참<br>잘했어요':t.n+' / '+t.t):t.done?(t.p===100?'참<br>잘했어요':t.p+'점'):t.n+' / '+t.t;
 $('em').textContent=x.talk?(t.done?'끝까지 말했어요. 더듬은 질문은 내일 한 번 더 말해 보세요.':'말해 본 뒤 질문마다 "어땠나요?"를 눌러 주세요.'):run?'다 풀었으면 제출하세요. 답은 제출하기 전까지 바꿀 수 있어요.':!t.done?'다 풀면 여기에 점수가 찍혀요.':t.p===100?'다 맞았어요. 다음 장으로 넘어가세요.':x.min?`${t.t}문제 중 ${t.g}개 맞았어요. 해설을 읽고, 약한 규칙은 문법이나 읽기 탭에서 다시 보세요.`:t.p>=70?'틀린 문제만 고치고 다음 장으로 넘어가세요.':'위의 개념을 한 번 더 읽고 틀린 문제를 고쳐 보세요.';
 $('fix').style.display=!x.talk&&!x.min&&t.n>t.g?'':'none';$('nx').textContent=run?'제출하기':'다음 장';$('re').style.display=run?'none':'';$('cy').style.display=run?'none':'';
}
const mmss=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
function clock(){
 clearInterval(tick);const x=cur();if(!x||!x.min||s.d[x.id]||!s.e[x.id])return;
 const f=()=>{const n=Math.max(0,Math.ceil((s.e[x.id]-Date.now())/1000)),c=$('ck');if(!c)return;c.textContent=mmss(n);if(!n)submit()};f();tick=setInterval(f,500);
}
function submit(){clearInterval(tick);const x=cur();s.d[x.id]=1;delete s.e[x.id];save();draw();$('st').scrollIntoView({block:'center'})}
function plan(){
 const row=(n,h,a,b)=>`<div class="stage"><b>${n}</b><h3>${h}</h3><p>${a}</p><p style="color:var(--mut)">${b}</p></div>`;
 $('plan').innerHTML=`<h2>토익 950점과 오픽 AL까지</h2>
 <div class="goal" role="img" aria-label="990점 만점에서 출발 350점쯤, 목표 950점"><i></i><span style="left:35%">출발 350쯤</span><span style="left:92%">목표 950</span></div>
 <p>토익 네 단계를 차례로 밟고, 오픽은 2단계부터 함께 준비해요. 걸리는 시간은 사람마다 달라요. 날짜보다 "넘어가는 기준"을 보고 다음 단계로 가세요.</p>
 <div style="margin-top:20px">
 ${row('1단계<br>550점','뼈대 세우기','문법은 0번 묶음 16장부터, 그다음 1~8번 묶음. 단어는 1~15일. 듣기와 읽기 탭을 한 번씩 끝내요.','넘어가는 기준: 0번 묶음을 다시 풀어 90점 이상, 실전 1장 12개 이상.')}
 ${row('2단계<br>730점','문법과 단어 끝내기','문법 9~16번 묶음과 파트 5 어휘, 단어 16~30일. 외운 날은 일주일 뒤 다시 풀어요. 일주일에 한 번 Part 7을 시간 재고 읽어요.','넘어가는 기준: 단어는 어느 날을 골라도 90점, 실전 2장 12개 이상.')}
 ${row('3단계<br>860점','양과 속도','공식 문제집으로 넘어가요. 일주일에 200문제 한 세트를 2시간 재고 풀고, 틀린 이유를 단어, 문법, 못 들음, 시간 부족으로 나눠 적어요.','넘어가는 기준: 모의고사에서 읽기를 끝까지 풀고, 듣기와 읽기 각각 85개쯤.')}
 ${row('4단계<br>950점','실수 없애기','950점은 200문제에서 열 몇 개만 틀리는 점수예요. 듣기는 대본을 똑같은 속도로 따라 말하고, Part 5는 10분 안에 끝내서 Part 7 시간을 벌어요.','목표 감각: 듣기 95개 이상, 읽기 92개쯤. 점수 환산은 시험마다 조금씩 달라요.')}
 </div>
 <h2 style="margin:28px 0 6px">오픽 AL 준비</h2>
 <p>오픽은 컴퓨터가 묻고 영어로 말하는 시험이고, AL이 가장 높은 등급이에요. 외운 답보다 자기 경험을 시제에 맞게, 자세하게, 끊기지 않고 말하는 힘을 봐요. 토익 문제만 풀어서는 늘지 않아서 말하기 연습이 따로 필요해요.</p>
 <div style="margin-top:14px">
 ${row('지금','소리 내기','오픽 탭 1장부터 일주일에 두 장씩 말해 봐요. 듣기 대본도 세 번 따라 말하고, 문법 예문도 눈으로만 보지 말고 소리 내어 읽어요.','목표: 문장 하나를 멈추지 않고 말하기.')}
 ${row('토익<br>2단계','1분 말하기','오픽 탭 2~6장을 내 이야기로 바꿔 매일 1분 말하고 녹음해요. 특히 과거형으로 "그때 무슨 일이 있었는지"를 이야기해요.','목표: 주제 열 개를 1분씩, 과거 이야기 다섯 개.')}
 ${row('토익<br>3단계~','돌발과 상황극','오픽 탭 7~12장으로 문제 해결 전화, 처음 듣는 질문, 의견 말하기를 연습해요. 시험 난이도는 5나 6을 많이 골라요.','목표: 과거, 현재, 미래를 섞어 2분 동안 자세히 말하기.')}
 </div>
 <h2 style="margin:28px 0 14px">지금 하루 1시간</h2>
 <div class="con" style="margin-top:0">
 <div class="ex"><span><b>20분</b> 단어 두 묶음</span><span>어제 틀린 단어부터. 이틀이면 하루치 끝</span></div>
 <div class="ex"><span><b>20분</b> 문법 두 장</span><span>개념을 소리 내어 읽고 풀기</span></div>
 <div class="ex"><span><b>15분</b> 듣기 한 장</span><span>풀기 → 대본 보기 → 따라 말하기 3번</span></div>
 <div class="ex"><span><b>5분</b> 틀린 문제 고치기</span><span>100점이 될 때까지</span></div></div>
 <p>읽기 한 장은 이틀에 한 번이면 충분해요. 일요일에는 새 장을 풀지 말고, 일주일 동안 70점 아래였던 장을 다시 풀어요.</p>
 <h2 style="margin:28px 0 14px">지금까지</h2>
 <div class="con" style="margin:0">${Object.values(T).filter(v=>v.l.length).map(v=>{const d=v.l.map(tally).filter(t=>t.done);return`<div class="ex"><span>${v.t} ${v.l.length}장 중 ${d.length}장</span><span>${d.length?v.t==='오픽'?'말해 봤어요':'평균 '+Math.round(d.reduce((a,t)=>a+t.p,0)/d.length)+'점':'아직 시작 전'}</span></div>`}).join('')}</div>`;
}
function draw(){
 hush();halt();head();const pl=s.tab==='p';$('plan').hidden=!pl;$('sheet').hidden=pl;if(pl){plan();return}
 const x=cur(),wait=x.min&&!s.d[x.id]&&!s.e[x.id];
 $('ct').textContent=((s.at[s.tab]||0)+1)+'장. '+x.t;$('ch').textContent=x.talk?'이렇게 말해요':x.w||x.m?'오늘의 단어':x.min?'푸는 방법':'개념';$('cp').textContent=x.p;
 $('ce').innerHTML=x.m?x.m.map(w=>`<div class="ex"><b lang="en" style="font-size:19px">${esc(w[0])}</b><span>${esc(w[1])}</span></div>`).join(''):x.w?x.w.map(w=>`<div class="wd"><b lang="en">${w[0]}</b> ${w[1]}<p>${w[2].replace('___',`<mark>${w[0]}</mark>`)} ${w[3]}</p></div>`).join(''):(x.e||[]).map(e=>`<div class="ex"><span>${hi(e[0])}</span><span>${hi(e[1])}</span></div>`).join('')+(wait?`<button class="pri" id="go">${x.min}분 재고 시작하기</button>`:'');
 $('qh').style.display=wait?'none':'';$('qh').textContent=x.talk?'말하기':'문제';$('qs').innerHTML=wait?'':(x.min&&!s.d[x.id]?'<div class="clock"><span>남은 시간</span><span id="ck"></span></div>':'')+body(x);foot();clock();mark();
}
function near(){const b=$('tabs').querySelector('[aria-current=true]');if(b)$('tabs').scrollLeft=b.offsetLeft-$('tabs').offsetLeft-60}
function go(c){clearTimeout(tm);s.at[s.tab]=c;save();draw();near();$('ct').scrollIntoView();$('ct').focus({preventScroll:true})}
$('main').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;clearTimeout(tm);clearInterval(tick);s.tab=b.dataset.t;save();draw();near();$('main').querySelector('[aria-current=true]').focus({preventScroll:true})};
$('tabs').onclick=e=>{const b=e.target.closest('[data-c]');if(b)go(+b.dataset.c)};
$('chap').onchange=e=>go(+e.target.value);
const put=rows=>{
 const L=[];for(const r0 of rows){const r=r0.map(z=>String(z??'').replace(/\s+/g,' ').trim());for(let i=0;i+2<r.length;i++){const d=r[i].match(/^(?:day\s*)?(\d+)(?:일차)?$/i);if(d&&/[a-z]/i.test(r[i+1])&&r[i+2]){L.push([d[1],r[i+1],r[i+2]]);break}}}
 if(!L.length){$('impm').textContent='단어를 찾지 못했어요. 한 줄에 Day, 단어, 뜻 순서로 있는지 확인해 주세요.';return}
 try{localStorage.setItem(W,JSON.stringify(L))}catch(e){$('impm').textContent='이 브라우저에 저장하지 못했어요.'}
 T.w.l=T.w.l.filter(x=>!x.own).concat(mine(L));$('imp').hidden=true;go(T.w.l.findIndex(x=>x.own));$('cp').textContent=`${L.length}단어를 넣었어요. `+$('cp').textContent};
$('impb').onclick=()=>{$('imp').hidden=!$('imp').hidden;$('impm').textContent=''};$('impx').onclick=()=>{$('imp').hidden=true};
$('impgo').onclick=()=>put($('impt').value.split('\n').map(l=>l.split('\t')));
$('impf').onchange=async e=>{const f=e.target.files[0];if(!f)return;$('impm').textContent='읽는 중이에요.';
 try{if(!window.XLSX)await new Promise((ok,no)=>{const z=document.createElement('script');z.src='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';z.onload=ok;z.onerror=no;document.head.append(z)});
  const b=XLSX.read(await f.arrayBuffer());put(XLSX.utils.sheet_to_json(b.Sheets[b.SheetNames[0]],{header:1}))}catch(x){$('impm').textContent='파일을 읽지 못했어요. 엑셀에서 복사해 붙여 넣어 보세요.'}};
$('ce').onclick=e=>{if(e.target.id!=='go')return;const x=cur();s.e[x.id]=Date.now()+x.min*60000;save();draw();$('qh').scrollIntoView()};
$('qs').onclick=e=>{
 const au=e.target.closest('.au');
 if(au){if(e.target.closest('[data-p]'))play(au.dataset.au);else if(e.target.closest('[data-sl]')){slow=!slow;A.playbackRate=A.defaultPlaybackRate=slow?.75:1;mark()}return}
 const k=e.target.closest('.tk');
 if(k){const r=e.target.closest('[data-r]');if(e.target.closest('[data-go]'))speak(k);else if(e.target.closest('[data-rec]'))speak(k,true);else if(r){const x=cur(),i=+k.dataset.i;s.a[key(x,i)]=TALK[+r.dataset.r];save();k.querySelector('[data-rate]').innerHTML=rate(x,i);k.querySelector(`[data-r="${r.dataset.r}"]`).focus({preventScroll:true});const sl=$('tabs').scrollLeft;head();$('tabs').scrollLeft=sl;foot()}return}
 const b=e.target.closest('[data-k]');if(!b)return;const x=cur(),el=b.closest('.q'),i=+el.dataset.i;if(shown(x,i))return;
 s.a[key(x,i)]=x.q[i].o[+b.dataset.k];save();el.innerHTML=qh(x,i);head();foot();clearTimeout(tm);if(x.min)return;
 const q=x.q[i];if(q.scr){const z=document.querySelector(`[data-scr="${q.n}"]`);if(z)z.innerHTML=script(x,q.n)}
 const heard=q.au||q.scr;
 tm=setTimeout(()=>{const n=[...document.querySelectorAll('.q')].find(z=>+z.dataset.i>i&&!ans(x,+z.dataset.i)),t=n&&x.q[+n.dataset.i].au?n.previousElementSibling:n;(t||$('st')).scrollIntoView({behavior:calm?'auto':'smooth',block:'center'})},good(x,i)?(heard?2000:1000):(heard?5000:3500));
};
const clear=f=>{clearTimeout(tm);const x=cur();x.q.forEach((_,i)=>{if(f(i))delete s.a[key(x,i)]});delete s.d[x.id];delete s.e[x.id];save();draw();near();const n=[...document.querySelectorAll('.q')].find(z=>!ans(x,+z.dataset.i));(n||$('ct')).scrollIntoView({block:'center'})};
$('fix').onclick=()=>clear(i=>!good(cur(),i));$('re').onclick=()=>clear(()=>true);
$('nx').onclick=()=>{const x=cur();if(x.min&&s.e[x.id]&&!s.d[x.id])submit();else go(((s.at[s.tab]||0)+1)%T[s.tab].l.length)};
$('cy').onclick=async()=>{
 const w=[],l=[];Object.values(T).forEach(v=>v.l.forEach((x,c)=>{const t=tally(x);if(!t.n||x.min&&!t.done)return;if(x.talk){l.push(`오픽 ${c+1}장 ${x.t}: `+x.q.map((_,i)=>ans(x,i)||'아직').join(', '));return}l.push(`${v.t} ${c+1}장 ${x.t}: 푼 ${t.n}문제 중 ${t.g}개 정답`);x.q.forEach((q,i)=>{if(ans(x,i)&&!good(x,i))w.push(`${v.t} ${c+1}장 ${i+1}번 ${q.ask||q.s} (정답 ${q.a} / 내 답 ${ans(x,i)})`)})}));
 try{await navigator.clipboard.writeText('하루 한 장 토익 결과예요.\n'+(l.join('\n')||'아직 푼 문제 없음')+'\n\n틀린 문제:\n'+(w.join('\n')||'없음'));$('em').textContent='복사했어요. Claude 채팅에 붙여 넣으세요.'}catch(e){$('em').textContent='복사가 막혔어요. 화면을 캡처해 주세요.'}
};
const start=d=>{
 let v=d&&d.a?d:null;if(!v)try{v=JSON.parse(localStorage.getItem(K))}catch(e){}
 if(v&&v.a){s={tab:T[v.tab]?v.tab:'g',at:v.at||{},a:v.a,d:v.d||{},e:v.e||{}};
  if(!v.at&&SHEETS[v.c]){const x=SHEETS[v.c];s.tab=x.w?'w':'g';s.at[s.tab]=T[s.tab].l.findIndex(z=>z.id===x.id)}
  for(const k in s.at)if(!T[k]?.l[s.at[k]])delete s.at[k]}
 draw();near()};
const h=window.claude?.hot;h?.snapshot?.(()=>s);h?.ready?h.ready(start):start(h?.data);
}
