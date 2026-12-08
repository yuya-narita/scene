import {pageEffects} from './page-effects.mjs?v=manga-media-3';
import {onTap,positionSlide,settleSlide} from '../shared/manga-input.mjs?v=manga-media-3';
import {parseImmersive} from './immersive-project.mjs?v=manga-publish-2';
import {ImmersiveRender} from './immersive-render.mjs?v=manga-publish-2';

const el=id=>document.getElementById(id);
const fx=pageEffects(el('pageWords'),el('soundToggle'));
let bodyVisible=false,guideShown=false;
function beginReading(){
  bodyVisible=true;fx.page(pageIndex);
  if(!guideShown&&pageIndex===0){
    guideShown=true;const guide=el('swipeGuide');
    guide.textContent=(vertical?'上':forward===1?'右':'左')+'へスワイプで次のページ';
    guide.hidden=false;setTimeout(()=>guide.hidden=true,2200);
  }
}
const stage=el('stage'),view=el('view'),surface=el('pageSurface'),previewCanvas=el('pagePreview');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let project, page, renderer, preview, end, pageIndex=0, holdUntil=0;
let active=false,progress=0,target=0,auto=false,raf=0,drag=null,lastFrame=0;
let readPhase=0;
const pointers=new Set();
const pendingPages=new Set();
let nearbyPages=new Set();
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));

let pageSwipe=null, settling=false, skipPortalClick=false;

function draw() {
  if(active)fx.position(progress);
  renderer.draw(active?progress:readPhase,reduced.matches);
  stage.dataset.position=active?String(progress):'0';
  if(!active&&!page.pageImage){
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
  active=value;fx.dive(value);if(value)el('swipeGuide').hidden=true;
  stage.classList.toggle('spatial',value);
  el('routeControls').hidden=!value;
  el('pageControls').hidden=value;
  el('magnify').hidden=value||!page.pageImage;
  el('closeBook').setAttribute('aria-label',value?'漫画ページに戻る':'表紙に戻る');
  el('portal').hidden=value||Boolean(page.pageImage);
  el('cue').hidden=el('portal').hidden;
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
  if(page.pageImage)return;
  clearAnimation();
  setAuto(false);
  activeUI(true);
  progress=0;
  target=1;
  resize();
  el('auto').focus({preventScroll:true,focusVisible:false});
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
let forward=1,vertical=false;
const pageAxis=()=>vertical?'vertical':'horizontal';
const pageExtent=()=>vertical?stage.clientHeight:stage.clientWidth;
function showDrag(dx,direction=(dx<0?-1:1)*forward){
  const index=pageIndex+direction;
  const edge=index<0?'cover':index>=project.pages.length?'ending':null;
  if(pageSwipe.edge&&pageSwipe.edge!==edge)send('ahako-manga-edge-reset');
  if(edge){
    surface.style.transform='';
    previewCanvas.hidden=true;
    send('ahako-manga-edge-drag',{edge,dx});
  }else{
    if(pageSwipe.index!==index){
      preview.setPage(project.pages[index]);
      preloadPage(project.pages[index]);
      if(preview.w!==renderer.w||preview.h!==renderer.h)preview.resize(renderer.w,renderer.h);
      preview.draw(0,reduced.matches);
    }
    previewCanvas.hidden=false;
    positionSlide(surface,previewCanvas,dx,direction*forward*pageExtent(),vertical);
  }
  Object.assign(pageSwipe,{dx,index,edge,direction});
}
function finishDrag(event){
  if(pageSwipe?.id!==event.pointerId)return;
  const gesture=pageSwipe;
  const {dx,portal,axis}=gesture;
  pageSwipe=null;
  if(axis!==pageAxis()){
    if(!axis&&portal&&event.type==='pointerup'&&event.pointerType!=='mouse'){
      skipPortalClick=true;
      enter();
    }
    return;
  }
  skipPortalClick=true;
  const commit=event.type==='pointerup'&&Math.abs(dx)>=Math.min(76,pageExtent()*.20);
  settlePage(gesture,commit);
}
async function settlePage({dx,index,edge,direction},commit){
  settling=true;
  if(edge){
    // Invoke the outer audio synchronously before postMessage/animation.
    if(edge==='ending'&&commit){try{window.ahakoStartEndingFromGesture?.();}catch{}}
    send('ahako-manga-edge-settle',{edge,commit});
    return;
  }
  const stop=await settleSlide(surface,previewCanvas,dx,direction*forward*pageExtent(),commit,reduced.matches?0:230,vertical);
  if(commit)changePage(index);
  surface.style.transform='';
  previewCanvas.style.transform='';
  previewCanvas.hidden=true;
  stop();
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
    if(pageSwipe.axis===pageAxis())stage.setPointerCapture(event.pointerId);
  }
  if(pageSwipe.axis===pageAxis())showDrag(clamp(vertical?dy:dx,-pageExtent(),pageExtent()));
});
stage.addEventListener('pointerup',finishDrag);
stage.addEventListener('pointercancel',finishDrag);
stage.addEventListener('lostpointercapture',event=>{if(event.target===stage)finishDrag(event);});
onTap(el('auto'),()=>{setAuto(!auto);schedule();});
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
let wheelNext=0;
stage.addEventListener('wheel',e=>{
  if(e.ctrlKey || !e.deltaY)return;
  if(!active){if(vertical){e.preventDefault();if(Math.abs(e.deltaY)>12&&performance.now()>wheelNext){wheelNext=performance.now()+450;turnPage(e.deltaY>0?1:-1);}}return;}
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
    if(!page||!(vertical?['ArrowUp','ArrowDown']:['ArrowLeft','ArrowRight']).includes(e.key))return;
    e.preventDefault();
    turnPage(vertical?(e.key==='ArrowDown'?1:-1):(e.key==='ArrowLeft'?1:-1)*forward);
    return;
  }
  if(e.key==='Escape'){goPage(0);return;}
  if(!['ArrowUp','ArrowDown'].includes(e.key))return;
  e.preventDefault();
  step(e.key==='ArrowDown'?1:-1);
});
function resize(){
  const w=view.clientWidth,h=view.clientHeight;
  if(w<20||h<20)return;
  if(renderer.w!==w||renderer.h!==h)renderer.resize(w,h);
  draw();
}
function updatePageUI(){
  end=page.route?page.route.length-1:0;
  el('workTitle').textContent=project.title;
  document.title=project.title+' | AHAKO Manga';
  el('pageNumber').textContent=(pageIndex+1)+' / '+project.pages.length;
  el('view').setAttribute('aria-label',project.title+' '+page.title);
  el('transcript').textContent=(page.panels??[]).flatMap(p=>[...p.bubbles.map(b=>b.text.replaceAll('\n','')),p.imageText]).filter(Boolean).join(' ');
  el('previousPage').setAttribute('aria-label',pageIndex===0?'表紙に戻る':'前のページ');
  el('nextPage').setAttribute('aria-label',pageIndex===project.pages.length-1?'読了画面へ':'次のページ');
}
async function preloadPage(item){
  const id=item?.pageImage;
  if(!id||renderer.images.has(id)||pendingPages.has(id))return;
  pendingPages.add(id);
  const image=new Image();
  try{
    image.crossOrigin='anonymous';
    image.src=renderer.resources[id];
    await image.decode();
    if(nearbyPages.has(id))renderer.images.set(id,image);
    renderer.unavailablePages.delete(id);
  }catch{
    renderer.unavailablePages.add(id);
  }finally{
    pendingPages.delete(id);
  }
  if(page===item){
    renderer.refreshPage();
    draw();
  }
  if(preview.page===item&&!previewCanvas.hidden){
    preview.refreshPage();
    preview.draw(0,reduced.matches);
  }
}
function preloadNeighbors(){
  const nearby=project.pages.slice(Math.max(0,pageIndex-1),pageIndex+2);
  const previous=nearbyPages;
  nearbyPages=new Set(nearby.map(item=>item.pageImage).filter(Boolean));
  for(const id of previous){
    if(!nearbyPages.has(id))renderer.images.delete(id);
  }
  for(const item of nearby)preloadPage(item);
}
function changePage(index,focus=true){
  if(!project.pages[index])return;
  pageIndex=index;if(bodyVisible)fx.page(index);el('swipeGuide').hidden=true;
  send('ahako-manga-position',{index});
  page=project.pages[index];
  preloadNeighbors();
  readPhase=0;
  renderer.setPage(page);
  updatePageUI();
  goPage(0,focus);
}


function turnPage(direction){
  if(active||!page||pageSwipe?.axis===pageAxis()||settling)return;
  pageSwipe={};
  showDrag(0,direction);
  const gesture=pageSwipe;
  pageSwipe=null;
  settlePage(gesture,true);
}
onTap(el('previousPage'),()=>turnPage(-1));
onTap(el('nextPage'),()=>turnPage(1));
window.addEventListener('message',event=>{
  if(event.origin!==location.origin||event.source!==parent||!page)return;
  if(event.data?.kind==='ahako-manga-select'&&Number.isInteger(event.data.index)){changePage(event.data.index,false);return;}
  if(event.data?.kind==='ahako-manga-hidden'){fx.hide();bodyVisible=false;return;}
  if(event.data?.kind==='ahako-manga-text'){fx.words(event.data.scene);return;}
  if(event.data?.kind==='ahako-manga-effects'){
    fx.hide();fx.load(event.data.scenes);if(bodyVisible){fx.page(pageIndex);fx.dive(active);}return;
  }
  if(event.data?.kind==='ahako-manga-edge-done')settling=false;
  if(event.data?.kind==='ahako-manga-rewind')changePage(0,false);
  if(event.data?.kind!=='ahako-manga-page')return;
  if(event.data.rewind)changePage(0);
  beginReading();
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
    fx.load(event.data.scenes);
    vertical=project.readingDirection==='vertical';
    stage.classList.toggle('vertical-reading',vertical);
    forward=vertical||project.readingDirection==='ltr'?-1:1;
    if(forward===-1){
      const nav=el('pageControls');
      nav.insertBefore(el('previousPage'),el('nextPage'));
      nav.insertBefore(el('pageNumber'),el('nextPage'));
      el('previousPage').textContent=vertical?'↑':'‹';el('nextPage').textContent=vertical?'↓':'›';
    }
    pageIndex=clamp(Number.isInteger(event.data.startAt)?event.data.startAt:0,0,project.pages.length-1);
    page=project.pages[pageIndex];
    renderer=new ImmersiveRender(view,project,event.data.resources);
    await renderer.load();
    preview=new ImmersiveRender(previewCanvas,project);
    preview.images=renderer.images;
    preview.unavailablePages=renderer.unavailablePages;
    preloadNeighbors();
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

const zoom=el('zoom');
onTap(el('magnify'),()=>{
  if(!page?.pageImage)return;
  const img=zoom.querySelector('img');
  img.src=renderer.resources[page.pageImage];img.alt=page.title;
  img.style.width=Math.max(page.width,stage.clientWidth*1.75)+'px';
  zoom.showModal();
});
zoom.querySelector('button').onclick=()=>zoom.close();
zoom.onclose=()=>zoom.querySelector('img').removeAttribute('src');

window.addEventListener('pagehide',()=>fx.hide());
