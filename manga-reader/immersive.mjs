import {onTap} from '../shared/manga-input.mjs?v=reading-5';
import {parseImmersive} from './immersive-project.mjs';
import {ImmersiveRender} from './immersive-render.mjs?v=reading-3';

const el=id=>document.getElementById(id);
const stage=el('stage'),view=el('view'),surface=el('pageSurface'),behind=el('pageBehind');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let project, page, renderer, preview, end, pageIndex=0, holdUntil=0;
let active=false,progress=0,target=0,auto=false,raf=0,drag=null,lastFrame=0;
let readPhase=0;
let pageScroll={x:0,y:0};
const pointers=new Set();
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));

let pageSwipe=null, settling=false, skipPortalClick=false;

function draw() {
  renderer.draw(active?progress:readPhase,reduced.matches);
  stage.dataset.position=active?String(progress):'0';
  if(!active){
    const rect=renderer.windowFor(page.entrance);
    Object.assign(el('portal').style,{left:rect.x+'px',top:rect.y+'px',width:rect.w+'px',height:rect.h+'px'});
    Object.assign(el('cue').style,{left:(rect.x+rect.w-3)+'px',top:(rect.y+rect.h-3)+'px',transform:'translate(-100%,-100%)'});
    return;
  }
}
function setAuto(value){
  auto=value;
  holdUntil=0;
  el('auto').classList.toggle('is-on',value);
  el('auto').setAttribute('aria-pressed',String(value));
}
function activeUI(value) {
  active=value;
  stage.classList.toggle('spatial',value);
  el('routeControls').hidden=!value;
  el('pageControls').hidden=value;
  el('larger').hidden=value;
  el('closeBook').setAttribute('aria-label',value?'漫画ページに戻る':'表紙に戻る');
  el('portal').hidden=value;
  el('cue').hidden=value;
}
function goPage(which, focus=true) {
  clearAnimation();
  setAuto(false);
  drag=null;
  pointers.clear();
  readPhase=which;
  progress=target=which;
  activeUI(false);
  resize();
  stage.scrollTo(pageScroll.x,pageScroll.y);
  if(focus)el('closeBook').focus({preventScroll:true,focusVisible:false});
}
function clearAnimation(){
  if(raf)cancelAnimationFrame(raf);
  raf=0;
  lastFrame=0;
}
function schedule(){
  if(!raf)raf=requestAnimationFrame(tick);
}
function tick(now){
  raf=0;
  if(!active)return;
  const dt=lastFrame?Math.min(45,now-lastFrame):16;
  lastFrame=now;
  if(auto && now>=holdUntil){
    const index=Math.floor(target);
    const next=index+1;
    const duration=page.route[index]?.ms??1250;
    target=Math.min(end,next,target+dt/duration);
    if(target===next)holdUntil=now+(page.route[next]?.hold??0);
  }
  const remaining=target-progress;
  progress=reduced.matches||Math.abs(remaining)<.002?target:progress+remaining*(1-Math.exp(-dt/68));
  if(progress>=end){goPage(end);return;}
  if(progress<=0&&target===0&&!drag){goPage(0);return;}
  draw();
  if(auto||progress!==target)schedule();
  else lastFrame=0;
}
function enter(){
  clearAnimation();
  setAuto(false);
  pageScroll={x:stage.scrollLeft,y:stage.scrollTop};
  activeUI(true);
  progress=0;
  target=1;
  resize();
  el('tap').focus({preventScroll:true,focusVisible:false});
  schedule();
}
function shift(by){
  if(!active)return;
  setAuto(false);
  target=clamp(target+by,0,end);
  schedule();
}
function step(direction){
  shift(Math.round(target)+direction-target);
}

el('portal').onclick=event=>{
  if(active||(skipPortalClick&&event.detail!==0))return;
  enter();
};
function send(kind,data={}){
  parent.postMessage({kind,...data},location.origin);
}
function showDrag(dx){
  const index=pageIndex+(dx>0?1:-1);
  const edge=index<0?'cover':index>=project.pages.length?'ending':null;
  if(pageSwipe.edge&&pageSwipe.edge!==edge)send('ahako-manga-edge-reset');
  if(edge){
    surface.style.transform='';
    behind.hidden=true;
    send('ahako-manga-edge-drag',{edge,dx});
  }else{
    if(pageSwipe.index!==index){
      preview.setPage(project.pages[index]);
      if(preview.w!==renderer.w||preview.h!==renderer.h)preview.resize(renderer.w,renderer.h);
      preview.draw(0,reduced.matches);
    }
    behind.hidden=false;
    surface.style.transform='translateX('+dx+'px)';
  }
  Object.assign(pageSwipe,{dx,index,edge});
}
async function finishDrag(event){
  if(pageSwipe?.id!==event.pointerId)return;
  const {dx,index,edge,portal,axis}=pageSwipe;
  pageSwipe=null;
  if(axis!=='horizontal'){
    if(!axis&&portal&&event.type==='pointerup'&&event.pointerType!=='mouse'){
      skipPortalClick=true;
      enter();
    }
    return;
  }
  skipPortalClick=true;
  const width=stage.clientWidth;
  const commit=event.type==='pointerup'&&Math.abs(dx)>=Math.min(76,width*.20);
  const targetX=commit?Math.sign(dx)*width:0;
  settling=true;
  if(edge){
    send('ahako-manga-edge-settle',{edge,commit});
    return;
  }
  const animation=surface.animate(
    [{transform:'translateX('+dx+'px)'},{transform:'translateX('+targetX+'px)'}],
    {duration:reduced.matches?0:230,easing:'ease-out',fill:'forwards'}
  );
  await animation.finished;
  if(commit)changePage(index);
  surface.style.transform='';
  animation.cancel();
  behind.hidden=true;
  settling=false;
}
stage.addEventListener('pointerdown',event=>{
  if(active||settling||!page||event.button!==0)return;
  if(!event.isPrimary)return;
  skipPortalClick=false;
  pageSwipe={id:event.pointerId,x:event.screenX,y:event.screenY,portal:event.target===el('portal')};
});
stage.addEventListener('pointermove',event=>{
  if(pageSwipe?.id!==event.pointerId)return;
  // Screen coordinates stay stable when the parent slides this iframe.
  const dx=event.screenX-pageSwipe.x,dy=event.screenY-pageSwipe.y;
  if(!pageSwipe.axis&&Math.hypot(dx,dy)>9){
    pageSwipe.axis=Math.abs(dx)>Math.abs(dy)*1.25?'horizontal':'vertical';
    if(stage.classList.contains('larger'))pageSwipe.axis='vertical';
    if(pageSwipe.axis==='horizontal')stage.setPointerCapture(event.pointerId);
  }
  if(pageSwipe.axis==='horizontal')showDrag(clamp(dx,-stage.clientWidth,stage.clientWidth));
});
stage.addEventListener('pointerup',finishDrag);
stage.addEventListener('pointercancel',finishDrag);
stage.addEventListener('lostpointercapture',event=>{if(event.target===stage)finishDrag(event);});
onTap(el('tap'),()=>step(1));
onTap(el('auto'),()=>{setAuto(!auto);schedule();});
function toggleZoom(){
  const big=stage.classList.toggle('larger');
  el('larger').textContent=big?'−':'＋';
  el('larger').setAttribute('aria-label',big?'ページ全体に戻す':'ページを拡大');
  stage.scrollTo(0,0);
  resize();
  el('larger').setAttribute('aria-pressed',String(big));
}
onTap(el('larger'),toggleZoom);
reduced.addEventListener('change',()=>{if(renderer?.page)draw();});
const fullscreen=el('fullScreen');
fullscreen.hidden=!document.fullscreenEnabled;
onTap(fullscreen,async()=>{
  try{
    if(document.fullscreenElement)await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  }catch{fullscreen.hidden=true;}
});
document.addEventListener('fullscreenchange',()=>{
  const full=Boolean(document.fullscreenElement);
  fullscreen.setAttribute('aria-label',full?'全画面表示を終了':'全画面表示');
  fullscreen.setAttribute('aria-pressed',String(full));
});
stage.addEventListener('wheel',e=>{
  if(e.ctrlKey || !e.deltaY)return;
  if(!active)return;
  e.preventDefault();
  const px=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?stage.clientHeight:1);
  shift(px/230);
},{passive:false});
view.onpointerdown=e=>{
  if(!active||e.button!==0)return;
  pointers.add(e.pointerId);
  view.setPointerCapture(e.pointerId);
  drag=pointers.size===1?{id:e.pointerId,x:e.clientX,y:e.clientY,lastY:e.clientY,moved:false}:null;
};
view.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return;
  drag.moved ||= Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>9;
  if(drag.moved){
    shift((drag.lastY-e.clientY)/Math.max(112,stage.clientHeight*.25));
    drag.lastY=e.clientY;
  }
};
view.onpointerup=view.onpointercancel=view.onlostpointercapture=e=>{
  pointers.delete(e.pointerId);
  if(drag?.id!==e.pointerId)return;
  const tap=e.type==='pointerup'&&!drag.moved;
  drag=null;
  if(tap)step(1);
  else schedule();
};
document.addEventListener('keydown',e=>{
  if(!active){
    if(!page||!['ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();
    turnPage(e.key==='ArrowLeft'?1:-1);
    return;
  }
  if(e.key==='Escape'){goPage(0);return;}
  if(!['ArrowUp','ArrowDown'].includes(e.key))return;
  e.preventDefault();
  step(e.key==='ArrowDown'?1:-1);
});
function resize(){
  const zoomedWidth=Math.max(stage.clientWidth,Math.min(1120,Math.round(stage.clientWidth*1.5)));
  stage.style.setProperty('--zoomed-width',zoomedWidth+'px');
  stage.style.setProperty('--zoomed-height',Math.round(zoomedWidth*page.height/page.width)+'px');
  const w=view.clientWidth,h=view.clientHeight;
  if(w<20||h<20)return;
  if(renderer.w!==w||renderer.h!==h)renderer.resize(w,h);
  draw();
}
function updatePageUI(){
  end=page.route.length-1;
  el('workTitle').textContent=project.title;
  document.title=project.title+' | AHAKO Manga';
  el('pageNumber').textContent=(pageIndex+1)+' / '+project.pages.length;
  el('view').setAttribute('aria-label',project.title+' '+page.title);
  el('transcript').textContent=page.panels.flatMap(p=>[...p.bubbles.map(b=>b.text.replaceAll('\n','')),p.imageText]).filter(Boolean).join(' ');
  el('previousPage').setAttribute('aria-label',pageIndex===0?'表紙に戻る':'前のページ');
  el('nextPage').setAttribute('aria-label',pageIndex===project.pages.length-1?'読了画面へ':'次のページ');
}
function changePage(index,focus=true){
  if(!project.pages[index])return;
  pageIndex=index;
  if(stage.classList.contains('larger'))toggleZoom();
  page=project.pages[index];
  readPhase=0;
  pageScroll={x:0,y:0};
  renderer.setPage(page);
  updatePageUI();
  goPage(0,focus);
}


function turnPage(direction){
  if(active||!page||pageSwipe?.axis==='horizontal'||settling)return;
  const index=pageIndex+direction;
  if(index<0||index>=project.pages.length){
    parent.postMessage({kind:index<0?'ahako-manga-front':'ahako-manga-finished'},location.origin);
    return;
  }
  changePage(index);
}
onTap(el('previousPage'),()=>turnPage(-1));
onTap(el('nextPage'),()=>turnPage(1));
window.addEventListener('message',event=>{
  if(event.origin!==location.origin||event.source!==parent||!page)return;
  if(event.data?.kind==='ahako-manga-edge-done')settling=false;
  if(event.data?.kind==='ahako-manga-rewind')changePage(0,false);
  if(event.data?.kind!=='ahako-manga-page')return;
  if(event.data.rewind)changePage(0);
  resize();
  el('closeBook').focus({preventScroll:true,focusVisible:false});
});
onTap(el('closeBook'),()=>{
  if(active)goPage(0);
  else if(!settling)send('ahako-manga-front');
});

async function start(event){
  if(event.origin!==location.origin||event.source!==parent||event.data?.kind!=='ahako-manga-open')return;
  window.removeEventListener('message',start);
  try{
    project=parseImmersive(JSON.stringify(event.data.project));
    page=project.pages[0];
    renderer=new ImmersiveRender(view,project,event.data.resources);
    await renderer.load();
    preview=new ImmersiveRender(behind,project);
    preview.images=renderer.images;
    renderer.setPage(page);
    el('author').textContent=event.data.author||'';
    updatePageUI();
    activeUI(false);
    new ResizeObserver(resize).observe(view);
    resize();
    el('loading').hidden=true;
    el('closeBook').focus({preventScroll:true});
    parent.postMessage({kind:'ahako-manga-opened'},location.origin);
  }catch(error){
    parent.postMessage({kind:'ahako-manga-error',message:error.message},location.origin);
  }
}
if(parent!==window){
  window.addEventListener('message',start);
  parent.postMessage({kind:'ahako-manga-ready'},location.origin);
}else{
  el('closeBook').hidden=true;
  el('loading').textContent='あ箱 Playerから漫画を開いてください。';
}
