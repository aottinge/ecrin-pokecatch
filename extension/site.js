// Envoie la collection gardée par l'extension à la page Écrin PokéCatch, et garde la liste des Méga suivies pour les alertes.
function ecrinSend(d){if(d&&d.txt)window.postMessage({ecrinExt:'sync',txt:d.txt,at:d.at},location.origin)}
const ecrinHere=()=>window.postMessage({ecrinExt:'here',v:chrome.runtime.getManifest().version},location.origin);
chrome.storage.local.get('ecrin',r=>ecrinSend(r.ecrin));ecrinHere();
chrome.storage.onChanged.addListener((c,a)=>{if(a==='local'&&c.ecrin)ecrinSend(c.ecrin.newValue)});
window.addEventListener('message',e=>{if(e.source!==window||!e.data)return;const d=e.data;
  if(d.ecrinExt==='hello'){ecrinHere();chrome.storage.local.get('ecrin',r=>ecrinSend(r.ecrin))}
  if(d.ecrinExt==='watch'&&d.watch&&typeof d.watch==='object'){const w={g:(d.watch.g||[]).slice(0,60).map(x=>({key:String(x.key),name:String(x.name),mega:String(x.mega)})),r:(d.watch.r||[]).slice(0,12).map(x=>({id:+x.id,name:String(x.name)}))};chrome.storage.local.set({watch:w})}});
