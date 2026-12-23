chrome.storage.local.get('ecrin',r=>{const d=r.ecrin;if(!d)return;const t=new Date(d.at);document.getElementById('st').textContent=d.n+' Pokémon et '+d.dex+' espèces du Pokédex, mis à jour le '+t.toLocaleDateString('fr-FR')+' à '+t.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})+'.'})
chrome.storage.local.get('watch',r=>{const w=r.watch;if(!w||!(w.g||[]).length&&!(w.r||[]).length)return;const now=Date.now(),el=document.getElementById('mw');el.textContent='';const ul=document.createElement('ul');
  const fdt=t=>new Date(t).toLocaleString('fr-FR',{weekday:'short',day:'numeric',hour:'2-digit',minute:'2-digit'});
  for(const g of w.g||[]){const ws=MC.windows(g.key,now-2*864e5,24*9),c=ws.find(x=>x.from<=now&&now<x.to),n=ws.find(x=>x.from>now);const li=document.createElement('li');
    li.textContent=g.mega+' : '+(c?'obtenable jusqu\'à '+MC.fh(c.to):n?'prochaine fois '+fdt(n.from):'pas cette semaine');ul.appendChild(li)}
  for(const x of w.r||[]){const li=document.createElement('li');li.textContent=x.name+' : raid du mardi, prévenu si c\'est son tour';ul.appendChild(li)}el.appendChild(ul)});
