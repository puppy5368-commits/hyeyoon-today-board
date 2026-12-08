(() => {
'use strict';
const KEY='heeyoon-literacy-board:v3', lessons=window.LITERACY_V3, fresh=()=>({version:3,sessions:{}});
let warning='',state=load(),current=null,active=false,question=0,cloud=null,note='';
const labels={green:'🟢 처음부터 근거와 답을 해결했어요',yellow:'🟡 다시 읽고 해결했어요',blue:'🔵 도움을 받고 이해했어요'};
function load(){try{const raw=localStorage.getItem(KEY);if(!raw)return fresh();const s=JSON.parse(raw);if(s.version!==3||!s.sessions)throw Error();return s;}catch{warning='V3 기록을 읽지 못했어요. 기존 기록을 보호하기 위해 저장을 멈췄어요.';return fresh();}}
function rec(l){return state.sessions[l.id]||{week:l.week,session:l.session,questions:{},completedAt:null};}
function ensure(l){return state.sessions[l.id]||=rec(l);}
function nxt(){return lessons.find(l=>!rec(l).completedAt)||lessons[lessons.length-1];}
current=nxt().id;
function save(){if(warning)return;try{localStorage.setItem(KEY,JSON.stringify(state));cloud?.commit();}catch{warning='기록을 저장하지 못했어요. 브라우저 저장 공간을 확인해 주세요.';}}
function item(l,i){return ensure(l).questions[i]||={first:null,final:null,firstConfidence:null,confidence:null,attempts:[],evidence:[],firstEvidence:null,firstEvidenceStatus:null,evidenceStatus:null,retried:false,hintUsed:false,helpUsed:false,revealed:false,resolved:false,result:null,completedAt:null};}
function evidenceStatus(q,e){const chosen=new Set(e||[]),refs=new Set(q.refs);if(q.refs.every(x=>chosen.has(x))&&chosen.size===refs.size)return'exact';if(q.refs.some(x=>chosen.has(x)))return'partial';return'related';}
function evidenceText(v){return v==='exact'?'◎ 핵심 근거 정확':v==='partial'?'△ 핵심 근거 일부':'○ 관련은 있지만 핵심 아님';}
function render(){
 const l=lessons.find(x=>x.id===current),n=nxt(),done=lessons.filter(x=>rec(x).completedAt).length;
 document.getElementById('storageNotice').textContent=warning;document.getElementById('bar').style.width=(done/16*100)+'%';document.getElementById('progressText').textContent=done+' / 16회 · '+Math.floor(done/16*100)+'%';
 const weeksDone=Array.from({length:8},(_,i)=>lessons.filter(x=>x.week===i+1).every(x=>rec(x).completedAt)).filter(Boolean).length;
 document.getElementById('currentLabel').textContent='8주 중 '+weeksDone+'주 완료 · '+(done===16?'전체 완료':'이번 학습 '+n.week+'주 '+n.session)+' · 지금 보는 내용 '+l.week+'주 '+l.session;
 document.getElementById('weeks').innerHTML=Array.from({length:8},(_,i)=>{const pair=lessons.filter(x=>x.week===i+1);return '<section class="week '+(l.week===i+1?'active':'')+'"><span class="num">'+(i+1)+'주</span><h3>'+pair[0].icon+' '+pair[0].theme+'</h3>'+pair.map(x=>'<button class="btn" data-session="'+x.id+'" '+(x.id===current?'aria-current="true"':'')+'>'+x.session+' · '+(x.session==='A'?'기술 연습':'실전 적용')+'<small>'+(rec(x).completedAt?'✓ 완료':x.id===n.id?'▶ 이번 학습':'👀 미리보기')+'</small></button>').join('')+'</section>';}).join('');
 document.querySelectorAll('[data-session]').forEach(b=>b.onclick=()=>{current=b.dataset.session;active=false;question=0;note='';render();});
 renderParent();renderStudy(l);
}
function passage(l,s,q){
 return '<div class="passage">'+l.passage.map((p,i)=>{const ref=i+1,sel=s?.evidence?.includes(ref);return s?'<button class="evidence" data-ref="'+ref+'" aria-pressed="'+sel+'" '+(s.resolved||s.revealed?'disabled':'')+'><span>'+ref+'문단 · '+(sel?'✓ 선택됨 · 다시 누르면 해제':'근거로 선택')+'</span>'+p+'</button>':'<p><strong>'+ref+'문단</strong> '+p+'</p>';}).join('')+'</div>'+
 (l.table?'<div class="table-wrap"><table class="data-table"><caption>자료</caption><thead><tr>'+l.table.headers.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+l.table.rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'+(s?'<button class="evidence" data-ref="'+(l.passage.length+1)+'" aria-pressed="'+s.evidence.includes(l.passage.length+1)+'" '+(s.resolved||s.revealed?'disabled':'')+'>📊 '+(s.evidence.includes(l.passage.length+1)?'✓ 표 선택됨 · 다시 누르면 해제':'표를 근거로 선택')+'</button>':''):'');
}
function renderStudy(l){
 const root=document.getElementById('study'),r=rec(l),s=active?item(l,question):null,q=l.questions[question];root.classList.add('show');
 if(!active){root.innerHTML='<section class="card"><div class="head"><div><div class="qnum">'+l.week+'주 '+l.session+' · '+(l.session==='A'?'기술 연습':'실전 적용')+'</div><h2>'+l.title+'</h2></div><span class="skill">'+l.skill+'</span></div><p class="intro"><strong>이번 읽기 기술 · '+l.skill+'</strong><br>'+l.tip+'</p>'+passage(l,null,null)+'<button class="btn primary" id="begin">'+(r.completedAt?'완료한 풀이 돌아보기':Object.keys(r.questions).length?'이어서 학습하기':'학습 시작하기')+'</button></section>';document.getElementById('begin').onclick=()=>{active=true;question=Math.max(0,l.questions.findIndex((_,i)=>!r.questions[i]?.resolved));render();};return;}
 root.innerHTML='<section class="card"><div class="head"><div><div class="qnum">'+l.week+'주 '+l.session+' · '+(question+1)+' / '+l.questions.length+'</div><h2>'+l.title+'</h2></div><span class="skill">'+l.skill+'</span></div><div class="qcard"><h3>'+q.q+'</h3><div class="evidence-guide">① <strong>핵심 근거는 '+q.refs.length+'곳</strong>이에요. 답을 고르기 전에 가장 직접적인 근거부터 찾아요.</div>'+passage(l,s,q)+'<p class="mini">'+(note||'선택한 근거를 다시 누르면 해제할 수 있어요.')+'</p><p class="qnum">② 근거를 찾았다면 답을 골라요.</p><div class="options">'+q.options.map((o,j)=>'<button class="option '+(s.final===j?'selected':'')+'" data-answer="'+j+'" '+(s.resolved||s.revealed||s.evidence.length!==q.refs.length?'disabled':'')+'>'+(j+1)+'. '+o+'</button>').join('')+'</div><p class="qnum">③ 첫 답의 확신 정도를 골라요.</p><div class="actions"><button class="btn" data-confidence="sure" '+(s.final===null||s.resolved||s.attempts.length?'disabled':'')+'>🙂 확실해요</button><button class="btn" data-confidence="unsure" '+(s.final===null||s.resolved||s.attempts.length?'disabled':'')+'>🤔 조금 헷갈려요</button></div><div class="feedback '+(s.resolved?'ok':s.attempts.length?'retry':'')+'">'+feedback(q,s)+'</div><div class="actions">'+(!s.resolved&&!s.revealed?'<button class="btn primary" id="check" '+(s.evidence.length!==q.refs.length||s.final===null||!s.confidence?'disabled':'')+'>근거와 답 확인</button>'+(s.attempts.length>=2?'<button class="btn pink" id="hint">🔎 힌트 보기</button>':'')+(s.hintUsed?'<button class="btn" id="reveal">해설 함께 읽기</button>':''):'')+(s.revealed&&!s.resolved?'<button class="btn primary" id="understood">근거를 읽고 이해했어요</button>':'')+'</div><div class="actions"><button class="btn" id="prev" '+(question===0?'disabled':'')+'>← 이전</button><button class="btn" id="next" '+(!s.resolved||question===l.questions.length-1?'disabled':'')+'>다음 →</button></div></div><div class="finish"><button class="btn primary" id="finish" '+(r.completedAt||!l.questions.every((_,i)=>r.questions[i]?.resolved)?'disabled':'')+'>'+(r.completedAt?'✓ 회차 완료':'이번 회차 완료 ✓')+'</button></div>'+(r.completedAt?'<p>'+new Date(r.completedAt).toLocaleDateString('ko-KR')+' 완료</p><button class="btn" id="continue">다음 학습 →</button>':'')+'</section>';
 root.querySelectorAll('[data-ref]').forEach(b=>b.onclick=()=>{const v=+b.dataset.ref;if(s.evidence.includes(v)){s.evidence=s.evidence.filter(x=>x!==v);note='선택을 해제했어요.';}else if(s.evidence.length>=q.refs.length){note='핵심 근거는 '+q.refs.length+'곳이에요. 바꾸려면 선택된 근거를 먼저 해제해요.';}else{s.evidence=[...s.evidence,v];note='근거 '+s.evidence.length+'/'+q.refs.length+' 선택했어요.';}save();renderStudy(l);});
 root.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{s.final=+b.dataset.answer;save();renderStudy(l);});
 root.querySelectorAll('[data-confidence]').forEach(b=>b.onclick=()=>{s.confidence=b.dataset.confidence;save();renderStudy(l);});
 const on=(id,fn)=>{const e=document.getElementById(id);if(e)e.onclick=fn;};
 on('check',()=>{if(s.evidence.length!==q.refs.length||s.final===null||!s.confidence)return;const correct=s.final===q.answer,estatus=evidenceStatus(q,s.evidence);if(!s.attempts.length){s.first=s.final;s.firstConfidence=s.confidence;s.firstEvidence=[...s.evidence];s.firstEvidenceStatus=estatus;}s.attempts.push({choice:s.final,evidence:[...s.evidence],evidenceStatus:estatus,correct,at:new Date().toISOString()});s.evidenceStatus=estatus;if(correct){s.resolved=true;s.result=s.hintUsed?'blue':s.attempts.length===1?'green':'yellow';s.completedAt=new Date().toISOString();}else{s.retried=true;s.final=null;s.confidence=null;s.evidence=[];note='다시 읽고 핵심 근거부터 새로 골라요.';}save();render();});
 on('hint',()=>{s.hintUsed=true;s.helpUsed=true;save();render();});on('reveal',()=>{s.revealed=true;s.helpUsed=true;save();render();});
 on('understood',()=>{s.final=q.answer;s.evidence=[...q.refs];s.evidenceStatus='exact';s.resolved=true;s.result='blue';s.completedAt=new Date().toISOString();save();render();});
 on('prev',()=>{if(question>0){question--;note='';renderStudy(l);}});on('next',()=>{if(s.resolved&&question<l.questions.length-1){question++;note='';renderStudy(l);}});
 on('finish',()=>{if(l.questions.every((_,i)=>r.questions[i]?.resolved)){r.completedAt=new Date().toISOString();save();active=false;current=nxt().id;render();}});
 on('continue',()=>{current=nxt().id;active=false;question=0;render();});
}
function feedback(q,s){
 if(s.resolved||s.revealed)return (s.resolved?labels[s.result]:'해설을 함께 읽어요.')+'<br><strong>정답: '+(q.answer+1)+'. '+q.options[q.answer]+'</strong><br>'+q.evidence+'<br><strong>'+evidenceText(s.evidenceStatus||evidenceStatus(q,s.evidence))+'</strong> · 핵심 근거 '+q.refs.map(x=>x>3?'자료':x+'문단').join(', ');
 if(s.hintUsed)return '🔎 '+q.hint;
 if(s.attempts.length>=2)return '두 번 생각했어요. 필요하면 힌트를 열어도 괜찮아요.';
 if(s.attempts.length)return '첫 답은 아직 정답을 보여주지 않을게요. 글을 다시 읽고 핵심 근거부터 새로 찾아요.';
 return '';
}
function renderParent(){
 const qs=lessons.flatMap(l=>Object.values(rec(l).questions).filter(x=>x.attempts?.length)),resolved=qs.filter(x=>x.resolved),firstCorrect=qs.filter(x=>x.attempts[0]?.correct),firstExact=qs.filter(x=>x.firstEvidenceStatus==='exact'),recover=resolved.filter(x=>x.result==='yellow'),hints=qs.filter(x=>x.hintUsed);
 document.getElementById('parentStats').innerHTML='<div class="parent-grid"><p><b>V3 목표</b><br>첫 제출 전에 핵심 근거를 정확히 찾고 답을 검증해요.</p><p>첫 제출 정답: '+firstCorrect.length+'/'+qs.length+(qs.length?' ('+Math.round(firstCorrect.length/qs.length*100)+'%)':'')+'<br>첫 제출 핵심 근거 정확: '+firstExact.length+'/'+qs.length+(qs.length?' ('+Math.round(firstExact.length/qs.length*100)+'%)':'')+'<br>다시 읽고 해결: '+recover.length+'<br>힌트 사용: '+hints.length+'</p><details><summary>회차별 기록</summary>'+lessons.map(l=>'<p><b>'+l.week+'주 '+l.session+' · '+l.title+'</b> · '+(rec(l).completedAt?'완료':'미완료')+'<br>'+Object.entries(rec(l).questions).map(([i,s])=>(+i+1)+'번: 첫 답 '+(s.first===null?'—':s.first+1)+' · '+(s.firstEvidenceStatus?evidenceText(s.firstEvidenceStatus):'근거 기록 없음')+' · '+(s.result?labels[s.result]:'진행 중')).join('<br>')+'</p>').join('')+'</details></div>';
}
document.getElementById('reset').onclick=()=>alert('V3 기록은 가족 기기와 동기화되어 이 화면에서 전체 초기화하지 않아요.');
cloud=window.LiteracyV3Cloud?.create({getState:()=>state,onStatus:m=>{const e=document.getElementById('syncStatus');if(e)e.textContent=m;},onMerged:(id,value,batch)=>{if(id&&value){state.sessions[id]=value;try{localStorage.setItem(KEY,JSON.stringify(state));}catch{}}if(batch){if(!active)current=nxt().id;render();}}});
render();if(cloud)window.LiteracyV3Cloud.connect(cloud);
})();