// Envoie la collection gardée par l'extension à la page Écrin PokéCatch.
function ecrinSend(d){if(d&&d.txt)window.postMessage({ecrinExt:'sync',txt:d.txt,at:d.at},location.origin)}
chrome.storage.local.get('ecrin',r=>ecrinSend(r.ecrin));
chrome.storage.onChanged.addListener((c,a)=>{if(a==='local'&&c.ecrin)ecrinSend(c.ecrin.newValue)});
window.addEventListener('message',e=>{if(e.source===window&&e.data&&e.data.ecrinExt==='hello')chrome.storage.local.get('ecrin',r=>ecrinSend(r.ecrin))});
