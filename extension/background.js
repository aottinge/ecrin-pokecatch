// Écrin PokéCatch : alertes Méga. Calcule, à partir de l'heure, quand les Méga suivies sur le site sont obtenables (même calcul que le jeu) et envoie une notification.
importScripts('megaclock.js');
const SITE='https://aottinge.github.io/ecrin-pokecatch/#mega';
const start=()=>chrome.alarms.create('ecrin-mega',{periodInMinutes:5,delayInMinutes:.1});
chrome.runtime.onInstalled.addListener(start);chrome.runtime.onStartup.addListener(start);
chrome.alarms.onAlarm.addListener(a=>{if(a.name==='ecrin-mega')check()});
chrome.storage.onChanged.addListener((c,a)=>{if(a==='local'&&c.watch)check()});
async function day(now){const d=MC.paris(now);const {dayf}=await chrome.storage.local.get('dayf');if(dayf&&dayf.day===d&&now-dayf.at<6*36e5)return dayf;
  try{const r=await fetch(MC.DAYURL+d+'.json',{cache:'no-store'});if(!r.ok)return dayf||null;const j=await r.json();const v={day:d,at:now,mega:j.mega,megaNext:j.megaNext};await chrome.storage.local.set({dayf:v});return v}catch(e){return dayf||null}}
async function check(){const now=Date.now();const {watch,sent={}}=await chrome.storage.local.get(['watch','sent']);if(!watch||(!(watch.g||[]).length&&!(watch.r||[]).length))return;
  const dy=(watch.r||[]).length&&MC.isTue(now)?await day(now):null;
  for(const n of MC.due(watch,now,sent,dy)){sent[n.id]=now;chrome.notifications.create(n.id,{type:'basic',iconUrl:'icon128.png',title:n.title,message:n.body,priority:2})}
  for(const k in sent)if(now-sent[k]>9*864e5)delete sent[k];await chrome.storage.local.set({sent})}
chrome.notifications.onClicked.addListener(id=>{chrome.tabs.create({url:SITE});chrome.notifications.clear(id)});
