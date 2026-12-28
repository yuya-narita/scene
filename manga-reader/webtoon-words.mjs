import {audioDiag,mangaWordEntries,playMangaWords,stopMangaWords,exitWebtoonWord,startMangaParticles,stopMangaParticles} from './page-effects.mjs?v=manga-audio-r5d2d-uihide1';

// All measurements use the stable placement wrapper, never the animated ink.
// The stage clips the zoomed scroller; intersect both and the page itself.
export function intersectRects(...rects){
  const r={left:Math.max(...rects.map(v=>v.left)),top:Math.max(...rects.map(v=>v.top)),right:Math.min(...rects.map(v=>v.right)),bottom:Math.min(...rects.map(v=>v.bottom))};
  return r.right>r.left&&r.bottom>r.top?r:null;
}
// Trigger only after the word's stable center reaches the middle half of
// the actual viewport, not the portion of the page currently visible.
export function reachesWebtoonTrigger(rect,clip,viewport){
  if(!viewport||!clip||rect.width<=0||rect.height<=0)return false;
  const overlap=intersectRects(rect,clip);
  if(!overlap||overlap.right-overlap.left<Math.min(2,rect.width,clip.right-clip.left))return false;
  const inset=(viewport.bottom-viewport.top)*0.25;
  const center=(rect.top+rect.bottom)/2;
  return center>=viewport.top+inset&&center<=viewport.bottom-inset;
}
const visits=new WeakMap();
const pendingClass='manga-webtoon-waiting';
function cancelGlobal(visit){clearTimeout(visit.timer);visit.timer=0;visit.deadline=Infinity;}
function reset(layer,visit){
  if(visit){cancelGlobal(visit);if(visit.started.size||visit.closed||visit.particlesStarted)stopMangaWords(layer);}
  for(const word of layer.children)if(word.classList?.contains('manga-word'))word.classList.remove(pendingClass);
  visits.delete(layer);
}
function needsEntrance(scene){
  const p=scene?.presentation||{};
  return Number(p.effectTiming?.delay)>0||p.typing?.enabled||Boolean(p.effect&&p.effect!=='none')||Boolean(p.text?.entryDirection&&p.text.entryDirection!=='none'&&p.text.entryDirection!=='stay');
}
function prepare(layer,scene){
  let visit=visits.get(layer);
  const children=[...layer.children];
  // Include particle hosts in the identity check, but not in word playback.
  // A scroll event must not reset an unchanged visit.
  if(visit&&visit.key===layer.dataset.wordsKey&&visit.children.length===children.length&&visit.children.every((node,i)=>node===children[i]))return visit;
  reset(layer,visit);
  const entries=new Map(mangaWordEntries(scene).map(({id,scene:s})=>[id,s]));
  visit={key:layer.dataset.wordsKey,children,nodes:children.filter(word=>word.classList?.contains('manga-word')),entries,started:new Map(),deadline:Infinity,timer:0,closed:false,inView:false,particlesStarted:false};
  visits.set(layer,visit);
  for(const word of visit.nodes)word.classList.toggle(pendingClass,needsEntrance(entries.get(word.dataset.wordId)));
  return visit;
}
function scheduleGlobal(layer,visit,exit,startedAt){
  const after=Math.min(120000,Math.max(0,Number(exit?.after)||0));
  if(exit?.scope!=='visible'||!after||visit.closed)return;
  const deadline=startedAt+after;if(deadline>=visit.deadline)return;
  cancelGlobal(visit);visit.deadline=deadline;
  visit.timer=setTimeout(()=>{
    if(visits.get(layer)!==visit||!visit.inView)return;
    visit.timer=0;visit.closed=true;
    for(const word of visit.nodes){
      const start=visit.started.get(word),s=visit.entries.get(word.dataset.wordId);
      if(start===undefined){word.classList.add(pendingClass);continue;}
      const own=s?.presentation?.disappear;
      // An earlier individual exit must never be restarted or resurrected.
      if(own?.scope!=='visible'&&Number(own?.after)>0&&start+Number(own.after)<=deadline)continue;
      exitWebtoonWord(layer,s,word,exit);
    }
  },Math.max(0,deadline-performance.now()));
}
export function suspendWebtoonWords(layer){
  const visit=visits.get(layer);if(!visit)return;
  cancelGlobal(visit);visit.closed=false;visit.particlesStarted=false;
  stopMangaWords(layer);
  for(const word of visit.nodes)word.classList.toggle(pendingClass,!visit.started.has(word)&&needsEntrance(visit.entries.get(word.dataset.wordId)));
}
export function updateWebtoonLayer(layer,scene,clip,reading,reduced=false,viewport=clip){
  let visit=visits.get(layer);
  if(!reading||layer.hidden){reset(layer,visit);return;}
  // An already prepared, offscreen page has no active animation to update.
  // Keep the waiting classes intact; recheck identity when it enters view.
  if(!clip&&visit&&!visit.inView&&visit.key===layer.dataset.wordsKey&&visit.children.length===layer.children.length&&visit.children[0]===layer.children[0]&&visit.children.at(-1)===layer.children[layer.children.length-1])return;
  visit=prepare(layer,scene);
  if(reduced)for(const word of visit.nodes)word.classList.remove(pendingClass);
  if(!clip){
    if(visit.inView){reset(layer,visit);prepare(layer,scene);}
    return;
  }
  visit.inView=true;if(visit.closed)return;
  if(!visit.particlesStarted&&reachesWebtoonTrigger(layer.getBoundingClientRect(),clip,viewport)){
    visit.particlesStarted=true;
    startMangaParticles(layer,scene);
  }
  for(const word of visit.nodes){
    if(visit.started.has(word))continue;
    const s=visit.entries.get(word.dataset.wordId);if(!s)continue;
    const rect=word.getBoundingClientRect();
    if(s.mangaSE?.src)audioDiag("webtoon.gate",{id:word.dataset.wordId,reaches:reachesWebtoonTrigger(rect,clip,viewport),top:Math.round(rect.top),bottom:Math.round(rect.bottom)});
    if(!reachesWebtoonTrigger(rect,clip,viewport))continue;
    const now=performance.now();visit.started.set(word,now);
    word.classList.remove(pendingClass);
    playMangaWords(layer,scene,word);
    if(!reduced)scheduleGlobal(layer,visit,s.presentation?.disappear,now);
  }
}
