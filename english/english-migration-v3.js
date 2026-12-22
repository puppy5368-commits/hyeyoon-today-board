/* English V3 progress. V2 records remain untouched. */
(function(root){
  'use strict';
  const KEY='heeyoon-english-board:v3';
  const clone=value=>JSON.parse(JSON.stringify(value));
  function load(storage){
    const raw=storage.getItem(KEY);
    if(raw===null)return {version:3,currentWeek:1,weeks:{}};
    const value=JSON.parse(raw);
    if(value.version!==3||!value.weeks||typeof value.weeks!=='object')throw Error('영어 V3 기록 형식을 확인해주세요.');
    return value;
  }
  function complete(state,week){return ['A','B','C'].every(s=>!!state.weeks[String(week)]?.sessions?.[s]?.completedAt);}
  function firstIncomplete(state){for(let w=1;w<=12;w++)if(!complete(state,w))return w;return 12;}
  function rows(state){
    const out={};
    for(let w=1;w<=12;w++)for(const s of ['A','B','C']){
      const value=state.weeks[String(w)]?.sessions?.[s];
      if(value&&(value.completedAt||Object.keys(value.items||{}).length))out[`v3:week:${w}:${s}`]=clone(value);
    }
    return out;
  }
  function put(state,key,value){
    if(!/^v3:week:([1-9]|1[0-2]):[ABC]$/.test(key))throw Error('Invalid V3 session key');
    const [, , ,w,s]=key.split(':');
    (state.weeks[w]||={sessions:{}}).sessions[s]=clone(value);
  }
  root.EnglishMigrationV3={KEY,load,complete,firstIncomplete,rows,put,clone};
})(typeof window==='undefined'?globalThis:window);
