/* ---------- Horloge Méga : quand chaque Méga-Gemme est obtenable (calcul du jeu : WEATHER, MegaChapters, Mega.drop/spot, MegaRaid) ---------- */
const MC=(()=>{
const SLOT=36e5,CHANCE=.54,EVENT=.075,DAYL={sun:1},TR={rain:['snow'],storm:['rain','snow'],snow:['rain','blizzard'],blizzard:['snow','rain']},CALM={storm:'rain',blizzard:'snow'};
const K=s=>{let g=2166136261;for(const c of s)g=Math.imul(g^c.charCodeAt(0),16777619);g^=g>>>16;g=Math.imul(g,2246822507);g^=g>>>13;g=Math.imul(g,3266489909);g^=g>>>16;return(g>>>0)/4294967296};
const night=t=>{const h=new Date(t).getHours();return h>=20||h<8};
/* événements Méga des chapitres : [gemme, Méga, chapitre, lieux, météo imposée] */
const EV=[['slowbronite',70801,4,['Route 12-13'],'rain'],['gyaradosite',71301,20,['Lac Colère'],'storm'],['absolite',73591,37,['Route 120'],'storm'],['abomasite',74601,55,['Route 216','Route 217'],'blizzard'],['pidgeotite',70181,0,['Route 1','Route 2'],'gale'],['manectite',73101,33,['Route 110'],'storm'],['altarianite',73341,35,['Route 114'],'gale'],['glalitite',73621,38,['Sommet du Mont Mémoria'],'snow'],['sharpedonite',73191,39,['Route 124'],'rain'],['lucarionite',74481,89,['Tour Maîtrise'],null]];
const EVCH={4:'Kanto : Badge Âme',20:'Johto : Lac Colère',37:'Hoenn : Badge Plume',55:'Sinnoh : Badge Glaçon',0:'Kanto : Badge Roche',33:'Hoenn : Badge Dynamo',35:'Hoenn : Mont Chimnée',38:'Hoenn : Mont Mémoria',39:'Hoenn : Badge Esprit',89:'Kalos : Badge Végétal'};
const evOn=(key,j)=>{let g=0;while(g<16&&K('mraid:'+key+'|'+(j-g))<EVENT)g++;return g%2===1};
/* lieux à météo : [chapitre, lieu, climat du lieu, climat du chapitre] */
const WX={blastoisinite:[[0,'Route 1',{rain:2,storm:.5},{rain:7,storm:1.5}],[7,'Route 1',{rain:2,storm:.5},{rain:10,storm:2.5}],[1,'Pont Pépite',{rain:3,storm:1},{rain:7,snow:1,storm:2}]],
 swampertite:[[31,'Route 104',{sun:3,rain:1,storm:.5},{rain:8,sun:8,storm:2}],[36,'Route 104',{sun:3,rain:1,storm:.5},{sand:6,sun:7,rain:1,storm:.5}]],
 medichamite:[[38,'Sommet du Mont Mémoria',{fog:3,rain:1,snow:1},{rain:8,sun:5,storm:2,fog:3,snow:1}]],
 cameruptite:[[34,'Route 112',{sun:2,rain:1,storm:.5},{rain:4,sun:7,storm:1.5,ash:4}]]};
function baseWx(ch,D,P,j){let h=0;while(h<64&&K('ch'+ch+'|'+(j-h))<CHANCE)h++;if(h%2===0)return null;const R=night(j*SLOT);
  const G=Object.entries(P).filter(([w])=>!(R&&DAYL[w]));if(!G.length)return null;const tot=G.reduce((s,[,v])=>s+v,0);let O=K(j+'|ch'+ch)*tot,c=G[0][0];for(const[w,v]of G)if((O-=v)<=0){c=w;break}
  const ok=w=>D[w]&&!(R&&DAYL[w]);return ok(c)?c:(TR[c]||[]).find(ok)||null}
function wxAt(ch,place,D,P,j){const ev=EV.find(e=>e[2]===ch&&e[4]&&e[3].includes(place));if(ev&&evOn(ev[0],j))return ev[4];const w=baseWx(ch,D,P,j);return ev&&w===ev[4]&&CALM[w]?CALM[w]:w}
const CH={blastoisinite:['Kanto : Badge Roche · Route 1','Kanto : Badge Terre · Route 1','Kanto : Badge Cascade · Pont Pépite'],swampertite:['Hoenn : Badge Roche · Route 104','Hoenn : Badge Balance · Route 104'],medichamite:['Hoenn : Mont Mémoria · Sommet du Mont Mémoria'],cameruptite:['Hoenn : Badge Chaleur · Route 112']};
const TIMEAT={charizardite:'Kanto : Route 3 (Badge Cascade) ou Route 9 (Badge Prisme)',banettite:'Hoenn : Mont Mémoria · Sommet (avec Polichombr dans l\'équipe)',blazikenite:'Hoenn : Badge Roche · Routes 102-103',houndoominite:'partout où vivent Malosse et Démolosse',beedrillite:'Kanto : Forêt de Jade (Badge Roche ou Badge Terre)',pinsirite:'Johto : Parc Naturel (Badge Brume) ou Parc Safari',scizorite:'Johto : Parc Naturel (Badge Brume)',heracronite:'Johto : Route 33 (Badge Essaim) ou Route 42 (Lac Colère)'};
/* gemmes liées à l'heure : jour = 8 h-20 h, nuit = 20 h-8 h */
const TIME={charizardite:'night',banettite:'night',blazikenite:'night',houndoominite:'night',beedrillite:'day',pinsirite:'day',scizorite:'day',heracronite:'day'};
const WXN={rain:'pluie',storm:'orage',fog:'brouillard',sun:'soleil',snow:'neige',blizzard:'blizzard',gale:'bourrasque'};
const WXW={blastoisinite:'rain',swampertite:'rain',medichamite:'fog',cameruptite:'sun'};
/* fenêtres de [from,to) sur les "hours" prochaines heures pour une gemme */
function windows(key,from=Date.now(),hours=24*7){key=tag(key);const j0=Math.floor(from/SLOT),out=[];let cur=null;
  const push=(a,b,where)=>{if(cur&&cur.to===a){cur.to=b;for(const w of where.split(' / '))if(!cur.ws.includes(w))cur.ws.push(w);cur.where=cur.ws.join(' / ')}else{cur={from:a,to:b,where,ws:where.split(' / ')};out.push(cur)}};
  const ev=EV.find(e=>e[0]===key);
  for(let j=j0;j<j0+hours;j++){const a=Math.max(from,j*SLOT),b=(j+1)*SLOT;
    if(ev){if(evOn(key,j))push(a,b,(EVCH[ev[2]].endsWith(ev[3][0])?EVCH[ev[2]]:EVCH[ev[2]]+' · '+ev[3].join(' ou ')))}
    else if(WX[key]){const ws=WX[key].map((x,i)=>wxAt(x[0],x[1],x[2],x[3],j)===WXW[key]?CH[key][i]:null).filter(Boolean);if(ws.length)push(a,b,ws.join(' / '))}
    else if(TIME[key]){for(let t=j*SLOT;t<b;t+=15*6e4){const n=night(t);if(n===(TIME[key]==='night'))push(Math.max(from,t),t+15*6e4,TIMEAT[key])}}}
  return out}
const tag=k=>String(k).replace(/-[xy]$/,'');
const kind=k=>{const key=tag(k);return EV.some(e=>e[0]===key)?'event':WX[key]?'weather':TIME[key]?'time':null};
/* raid Méga légendaire : le mardi (heure de Paris), boss de la semaine dans le fichier du jour du jeu */
const paris=t=>new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit'}).format(t);
const isTue=t=>new Date(paris(t)+'T12:00:00Z').getUTCDay()===2;
const fh=t=>new Date(t).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
const DAYURL='https://qglircqqrtgdvxawisoz.supabase.co/storage/v1/object/public/day/';
/* notifications à envoyer : un seul envoi par fenêtre, jusqu'à 10 min avant le début */
function due(watch,now,sent,day){const out=[];
  for(const g of (watch&&watch.g)||[]){const k=kind(g.key);if(!k)continue;const w=windows(g.key,now-2*864e5,24*3).find(w=>w.from-6e5<=now&&now<w.to);if(!w)continue;const id=g.key+'@'+w.from;if(sent[id])continue;
    const soon=now<w.from,when=(soon?'De '+fh(w.from)+' à ':'Jusqu\'à ')+fh(w.to);
    const body=k==='event'?`${g.mega} est sur la route : ${w.where}. ${when}. Chaque victoire a 3 % de chances de donner la ${g.name}.`
      :k==='weather'?`${WXN[WXW[g.key]][0].toUpperCase()+WXN[WXW[g.key]].slice(1)} sur ${w.where}. ${when}. La ${g.name} peut tomber sur les sauvages de la famille.`
      :`${TIME[tag(g.key)]==='night'?'C\'est la nuit':'C\'est le jour'} : ${w.where}. ${when}. La ${g.name} peut tomber.`;
    out.push({id,title:(soon?'Dans '+Math.max(1,Math.ceil((w.from-now)/6e4))+' min : ':'')+(k==='event'?g.mega+' apparaît':g.name+' obtenable'),body})}
  if(day&&day.mega&&isTue(now)){const b=+day.mega.boss,r=((watch&&watch.r)||[]).find(x=>+x.id===b),id='raid@'+day.mega.week;if(r&&!sent[id])out.push({id,title:r.name+' en raid aujourd\'hui',body:'Le raid Méga légendaire est ouvert aujourd\'hui, mardi, avec '+r.name+'.'})}
  return out}
return{DAYURL,due,fh,K,EV,evOn,wxAt,windows,kind,TIME,WXW,WXN,isTue,paris,SLOT}})();
