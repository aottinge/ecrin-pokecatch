// Lit la sauvegarde PokéCatch (lecture seule) et la garde pour Écrin.
function ecrinBuild(s){const ids=new Set(),best={},add=m=>{if(!m)return;let id,lv,rk,sh;if(Array.isArray(m)){id=m[1];lv=m[2];const x=m[7]||{};rk=x.rank;sh=x.shiny}else{id=m.id;lv=m.level;rk=m.rank;sh=m.shiny}if(!Number.isInteger(id))return;ids.add(id);const sc=(rk||0)*1000+(lv||0)+(sh?.5:0),b=best[id];if(!b||sc>b.sc)best[id]={sc,lv:lv||1,rk:rk||0,sh:sh?1:0}};(s.mons||[]).forEach(add);((s.mz&&s.mz.m)||[]).forEach(add);((s.pension&&s.pension.mons)||[]).forEach(x=>add(x&&x.mon));((s.under&&s.under.slots)||[]).forEach(z=>((z&&z.mons)||[]).forEach(add));const dx=[];for(const k in (s.dex||{})){const v=s.dex[k];const c=Array.isArray(v)?v[0]:(v&&typeof v==='object'?v.caught:v);if(c>0)dx.push(k)}const txt='PCATCH:'+[...ids].join(',')+';DEX:'+dx.join(',')+';MON:'+Object.entries(best).map(([i,b])=>i+'-'+b.lv+'-'+b.rk+(b.sh?'-s':'')).join(',')+(s.mega?';MEGA:'+Object.keys(s.mega.g||{}).filter(k=>[].concat(s.mega.g[k]).reduce((a,b)=>a+(+b||0),0)>0).join(',')+';MEGAS:'+Object.keys(s.mega.s||{}).filter(k=>[].concat(s.mega.s[k]).reduce((a,b)=>a+(+b||0),0)>0).join(','):'');return {txt,n:ids.size,dex:dx.length}}
let last='',lastRaw='';
/* Totalement passif : ne lit rien quand l'onglet est caché, ni pendant la veille, ni dans la minute qui suit le réveil ou le retour sur le jeu. */
const WAKE_WAIT=60000,VISIBLE_WAIT=30000;
let lastBeat=Date.now(),resumeAt=Date.now()+VISIBLE_WAIT,visibleSince=document.hidden?0:Date.now();
function ecrinTick(){try{const raw=localStorage.getItem('gachamon-save-v1');if(!raw||raw===lastRaw)return;lastRaw=raw;const s=JSON.parse(raw);if(!s)return;const r=ecrinBuild(s);if(!r.n||r.txt===last)return;last=r.txt;chrome.storage.local.set({ecrin:{txt:r.txt,n:r.n,dex:r.dex,at:Date.now()}})}catch(e){}}
function ecrinBeat(){const now=Date.now(),gap=now-lastBeat;lastBeat=now;
  if(gap>45000)resumeAt=now+WAKE_WAIT; /* l'ordinateur sortait de veille */
  if(document.hidden||!visibleSince||now<resumeAt||now-visibleSince<VISIBLE_WAIT)return;
  ecrinTick()}
setInterval(ecrinBeat,15000);
document.addEventListener('visibilitychange',()=>{visibleSince=document.hidden?0:Date.now()});
