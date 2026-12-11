/* Literacy V3 family cloud sync. */
(function(root){
'use strict';
const KEY='heeyoon-literacy-board:v3';
const clone=x=>JSON.parse(JSON.stringify(x));
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const keyOf=id=>{const m=/^([1-8])([AB])$/.exec(id);return m?'week:'+m[1]+':'+m[2]:null;};
const idOf=key=>{const m=/^week:([1-8]):([AB])$/.exec(key);return m?m[1]+m[2]:null;};
function score(q){return q?(q.resolved?1000:0)+((q.attempts||[]).length*100)+(q.hintUsed?40:0)+((q.evidence||[]).length*4)+(q.final!==null&&q.final!==undefined?2:0):-1;}
function mergeQ(a,b){if(!a)return clone(b);if(!b)return clone(a);const ua=Date.parse(a.updatedAt||0)||0,ub=Date.parse(b.updatedAt||0)||0;if(!a.resolved&&!b.resolved&&ua!==ub)return clone(ua>ub?a:b);const sa=score(a),sb=score(b);if(sa!==sb)return clone(sa>sb?a:b);const ta=Date.parse(a.completedAt||a.attempts?.at(-1)?.at||a.updatedAt||0)||0,tb=Date.parse(b.completedAt||b.attempts?.at(-1)?.at||b.updatedAt||0)||0;return clone(tb>ta?b:a);}
function mergeSession(a,b){if(!a)return clone(b);if(!b)return clone(a);const out={...clone(a),...clone(b),questions:{}};for(const k of new Set([...Object.keys(a.questions||{}),...Object.keys(b.questions||{})]))out.questions[k]=mergeQ(a.questions?.[k],b.questions?.[k]);const dates=[a.completedAt,b.completedAt].filter(Boolean).sort();out.completedAt=dates.at(-1)||null;return out;}
function create({getState,onMerged=()=>{},onStatus=()=>{},online=()=>navigator.onLine}){
 let client=null,owner=null,busy=Promise.resolve();
 async function remote(){const r=await client.from('literacy_v3_progress').select('*').eq('user_id',owner);if(r.error)throw r.error;return Object.fromEntries((r.data||[]).map(x=>[x.session_key,x]));}
 async function write(key,value,row){if(row&&same(row.value,value))return row;let q=client.from('literacy_v3_progress');q=row?q.update({value,revision:row.revision+1}).eq('user_id',owner).eq('session_key',key).eq('revision',row.revision):q.insert({user_id:owner,session_key:key,value,revision:1});const r=await q.select();if(r.error)throw r.error;return r.data?.[0];}
 async function run(){
  if(!client||!owner||!online()){onStatus('이 기기에 저장됨 · 연결 대기');return;}
  try{
   const cloud=await remote(),local=getState().sessions||{};let changed=false;
   const keys=new Set([...Object.keys(cloud),...Object.keys(local).map(keyOf).filter(Boolean)]);
   for(const key of keys){const id=idOf(key);if(!id)continue;const row=cloud[key],merged=mergeSession(local[id]||null,row?.value||null);if(!merged)continue;
    if(!same(local[id],merged)){onMerged(id,merged);changed=true;}
    if(!row||!same(row.value,merged)){try{await write(key,merged,row);}catch{const latest=(await remote())[key],retry=mergeSession(merged,latest?.value||null);if(!same(getState().sessions?.[id],retry)){onMerged(id,retry);changed=true;}if(!latest||!same(latest.value,retry))await write(key,retry,latest||null);}}
   }
   onStatus('문해력 V3 기록 동기화됨');if(changed)onMerged(null,null,true);
  }catch{onStatus('이 기기에 저장됨 · 연결 후 다시 동기화');}
 }
 function sync(){busy=busy.then(run,run);return busy;}
 return {sync,commit(){onStatus('이 기기에 저장됨 · 동기화 중');void sync();},setConnection(c,id){client=c;owner=id;return sync();}};
}
function connect(engine){
 const cfg=root.HEEYOON_SUPABASE_CONFIG;if(!cfg||!root.supabase)return;
 const client=root.supabase.createClient(cfg.projectUrl,cfg.publishableKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false,storageKey:'heeyoon-today-board:auth:v1'}});
 let connecting=null;
 async function reconnect(){if(connecting)return connecting;connecting=(async()=>{try{let {data,error}=await client.auth.getSession();if(error)throw error;if(!data.session){({data,error}=await client.auth.signInAnonymously());if(error)throw error;}const r=await client.rpc('heeyoon_family_owner');if(r.error||!r.data)throw Error('family');await engine.setConnection(client,r.data);}catch{await engine.setConnection(null,null);}})();try{await connecting;}finally{connecting=null;}}
 client.auth.onAuthStateChange(()=>setTimeout(()=>void reconnect(),0));root.addEventListener('online',()=>void reconnect());root.document.addEventListener('visibilitychange',()=>{if(!root.document.hidden)void reconnect();});setInterval(()=>{if(!root.document.hidden)void reconnect();},60000);void reconnect();
}
root.LiteracyV3Cloud={create,connect};
})(window);