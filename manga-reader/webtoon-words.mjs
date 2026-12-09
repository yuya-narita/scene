import {mangaWordEntries,playMangaWords,stopMangaWords,exitWebtoonWord} from './page-effects.mjs?v=manga-page-visibility-1';

// All measurements use the stable placement wrapper, never the animated ink.
// The stage clips the zoomed scroller; intersect both and the page itself.
export function intersectRects(...rects){
  const r={left:Math.max(...rects.map(v=>v.left)),top:Math.max(...rects.map(v=>v.top)),right:Math.min(...rects.map(v=>v.right)),bottom:Math.min(...rects.map(v=>v.bottom))};
  return r.right>r.left&&r.bottom>r.top?r:null;
}
const visits=new WeakMap();
const pendingClass='manga-webtoon-waiting';
function cancelGlobal(visit){clearTimeout(visit.timer);visit.timer=0;visit.deadline=Infinity;}
function reset(layer,visit){
  if(visit){cancelGlobal(visit);if(visit.started.size||visit.closed)stopMangaWords(layer);}
  for(const word of layer.children)word.classList.remove(pendingClass);
  visits.delete(layer);
}
function needsEntrance(scene){
  const p=scene?.presentation||{};
  return Number(p.effectTiming?.delay)>0||p.typing?.enabled||Boolean(p.effect&&p.effect!=='none')||Boolean(p.text?.entryDirection&&p.text.entryDirection!=='none'&&p.text.entryDirection!=='stay');
}
function prepare(layer,scene){
  let visit=visits.get(layer);
  if(visit&&visit.key===layer.dataset.wordsKey&&visit.nodes.length===layer.children.length&&visit.nodes.every((word,i)=>word===layer.children[i]))return visit;
  reset(layer,visit);
  const entries=new Map(mangaWordEntries(scene).map(({id,scene:s})=>[id,s]));
  visit={key:layer.dataset.wordsKey,nodes:[...layer.children],entries,started:new Map(),deadline:Infinity,timer:0,closed:false,inView:false};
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
  cancelGlobal(visit);visit.closed=false;
  stopMangaWords(layer);
  for(const word of visit.nodes)word.classList.toggle(pendingClass,!visit.started.has(word)&&needsEntrance(visit.entries.get(word.dataset.wordId)));
}
export function updateWebtoonLayer(layer,scene,clip,reading,reduced=false){
  let visit=visits.get(layer);
  if(!reading||reduced||layer.hidden){reset(layer,visit);return;}
  visit=prepare(layer,scene);
  if(!clip){
    if(visit.inView){reset(layer,visit);prepare(layer,scene);}
    return;
  }
  visit.inView=true;if(visit.closed)return;
  for(const word of visit.nodes){
    if(visit.started.has(word))continue;
    const s=visit.entries.get(word.dataset.wordId);if(!s)continue;
    const rect=word.getBoundingClientRect();
    const overlap=intersectRects(rect,clip);
    // A meaningful intersection, not an edge touching the viewport. Small
    // words need only one pixel; large layers start after up to 8px enter.
    if(!overlap||overlap.bottom-overlap.top<Math.min(8,rect.height,clip.bottom-clip.top)||overlap.right-overlap.left<Math.min(2,rect.width,clip.right-clip.left))continue;
    const now=performance.now();visit.started.set(word,now);
    word.classList.remove(pendingClass);
    playMangaWords(layer,scene,word);
    scheduleGlobal(layer,visit,s.presentation?.disappear,now);
  }
}
