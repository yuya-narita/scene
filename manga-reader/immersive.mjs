import {pageEffects,renderMangaWords,mangaWordEntries,fitMangaWordFrame,playMangaWords,stopMangaWords,setMangaImageResidency} from './page-effects.mjs?v=manga-audio-r5d2d-uihide1';
import {intersectRects,updateWebtoonLayer,suspendWebtoonWords} from './webtoon-words.mjs?v=manga-audio-r5d2d-uihide1';
import {positionText,relativePoint} from './text-placement.mjs?v=6-image-layers';
import {onTap,positionSlide,settleSlide} from '../shared/manga-input.mjs?v=manga-media-3';
import {parseImmersive} from './immersive-project.mjs?v=manga-publish-2';
import {ImmersiveRender} from './immersive-render.mjs?v=manga-overview-layers-4';

const el=id=>document.getElementById(id);
const fx=pageEffects(el('pageWords'),el('soundToggle'));
let bodyVisible=false,guideShown=false;
function beginReading(){
  bodyVisible=true;fx.page(pageIndex);if(webtoon)updateWebtoonWords();
  if(!guideShown&&pageIndex===0){
    guideShown=true;const guide=el('swipeGuide');
    guide.textContent=webtoon?'上下にスクロールして読む':(vertical?'上':forward===1?'右':'左')+'へスワイプで次のページ';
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
let editorPreview=false,placementMode=null,placementDrag=null,placementWord='primary';
function isPlacementTarget(node){return Boolean(editorPreview&&placementMode&&node?.closest?.('.manga-word.is-placement-selected'));}
function layoutWords(layer,scene,screen,page,inside=false,selected=false){
  const entries=new Map(mangaWordEntries(scene).map(entry=>[entry.id,entry.scene]));
  for(const word of layer.children){
    if(!word.classList?.contains('manga-word'))continue;
    const item=entries.get(word.dataset.wordId);
    word.classList.toggle('is-placement-selected',Boolean(selected&&placementMode&&word.dataset.wordId===placementWord));
    if(placementDrag?.layer!==word)positionText(word,item?.mangaTextPlacement,{screen,page,inside});
    fitMangaWordFrame(word);
  }
}
function positionCurrentWords(){
  if(!renderer)return;
  const screen={x:0,y:0,w:renderer.w,h:renderer.h};
  layoutWords(el('pageWords'),fx.currentScene(),screen,renderer.pageRect,active,!webtoon);
}
function setPlacementMode(mode,seek,wordId='primary'){
  placementMode=['screen','page'].includes(mode)&&(!active||seek)?mode:null;
  placementWord=typeof wordId==='string'?wordId:'primary';
  stage.classList.toggle('manga-placement-edit',Boolean(placementMode));
  if(placementMode){fx.stopWords();if(webtoon)for(const row of webtoonRows)stopMangaWords(row.querySelector('.webtoon-words'));resetZoom();if(seek&&active)goPage(0,false);}
  positionCurrentWords();if(webtoon)updateWebtoonWords();
}
function placementPoint(e,state){
  const r=state.host.getBoundingClientRect(),w=state.host.clientWidth,h=state.host.clientHeight;
  if(!r.width||!r.height)return null;
  const pt={x:(e.clientX-state.dx-r.left)*w/r.width,y:(e.clientY-state.dy-r.top)*h/r.height};
  const screen={x:0,y:0,w,h};
  return relativePoint(state.row||state.mode==='screen'?screen:renderer.pageRect,pt,state.mode);
}
function paintPlacement(state,placement){
  const screen={x:0,y:0,w:state.host.clientWidth,h:state.host.clientHeight};
  positionText(state.layer,placement,{screen,page:state.row?screen:renderer.pageRect,inside:active&&!state.row});
}
stage.addEventListener('pointerdown',e=>{
  if(!isPlacementTarget(e.target)||e.button!==0||!e.isPrimary||active)return;
  const layer=e.target.closest('.manga-word'),row=layer.closest('.webtoon-page');
  if(row&&Number(row.dataset.index)!==pageIndex)return;
  e.preventDefault();e.stopImmediatePropagation();clearTap();tapStart=null;cancelPageDrag();clearAnimation();setAuto(false);drag=null;
  const bounds=layer.getBoundingClientRect();
  placementDrag={id:e.pointerId,index:pageIndex,wordId:layer.dataset.wordId,layer,row,host:row||surface,mode:placementMode,dx:e.clientX-(bounds.left+bounds.width/2),dy:e.clientY-(bounds.top+bounds.height/2),value:null};
  layer.setPointerCapture(e.pointerId);
},true);
stage.addEventListener('pointermove',e=>{
  const state=placementDrag;if(!state||state.id!==e.pointerId)return;
  e.preventDefault();e.stopImmediatePropagation();const p=placementPoint(e,state);if(p){state.value=p;paintPlacement(state,p);}
},true);
function applyWordPosition(scene,id,placement){
  if(!scene)return null;
  if(id==='primary')return {mangaTextPlacement:placement};
  if(Array.isArray(scene.mangaImageLayers)&&scene.mangaImageLayers.some(item=>item?.id===id))return {mangaImageLayers:scene.mangaImageLayers.map(item=>item?.id===id?{...item,mangaTextPlacement:placement}:item)};
  if(!Array.isArray(scene.mangaTextLayers)||!scene.mangaTextLayers.some(item=>item?.id===id))return null;
  return {mangaTextLayers:scene.mangaTextLayers.map(item=>item?.id===id?{...item,mangaTextPlacement:placement}:item)};
}
function finishPlacement(e){
  const state=placementDrag;if(!state||state.id!==e.pointerId)return;
  e.preventDefault();e.stopImmediatePropagation();placementDrag=null;
  if(state.layer.hasPointerCapture(e.pointerId))state.layer.releasePointerCapture(e.pointerId);
  if(e.type==='pointerup'&&state.value&&state.index===pageIndex){
    const patch=applyWordPosition(fx.currentScene(),state.wordId,state.value);
    if(patch){fx.words(patch);if(state.row){Object.assign(webtoonScenes[pageIndex]||{},patch);updateWebtoonWords();}
      send('ahako-manga-placement',{index:state.index,wordId:state.wordId,placement:state.value});}
  }
  positionCurrentWords();if(webtoon)updateWebtoonWords();
}
stage.addEventListener('pointerup',finishPlacement,true);
stage.addEventListener('pointercancel',finishPlacement,true);
stage.addEventListener('lostpointercapture',finishPlacement,true);
stage.addEventListener('click',e=>{if(isPlacementTarget(e.target)){e.preventDefault();e.stopImmediatePropagation();}},true);

// Reader-local pinch zoom: never ask Safari to zoom the enclosing iframe.
// Keep the camera gesture and native Webtoon scrolling separate from magnification.
let zoomScale=1,zoomX=0,zoomY=0,zoomGesture=null,zoomConsumed=false,zoomClickUntil=0;
const zoomTarget=()=>webtoon?el('webtoonScroll'):surface;
// A single tap on a portal waits briefly for a possible second tap.
const doubleTapMs=300,doubleTapRadius=36;
let tapStart=null,lastTap=null,tapTimer=0,zoomAnimation=null;
function clearTap(){clearTimeout(tapTimer);tapTimer=0;lastTap=null;}
function stopZoomAnimation(){if(zoomAnimation){zoomAnimation.cancel();zoomAnimation=null;}}
function portalAction(node){
  if(active||settling||!page||zoomScale>1)return;
  if(webtoon){const row=node?.closest('.webtoon-page');if(!row)return;const i=Number(row.dataset.index);if(pageIndex!==i)changePage(i,false,false);}
  // The touch was already consumed; do not let its synthetic click enter twice.
  zoomClickUntil=0;zoomGesture=null;enter();
}
function toggleTapZoom(point){
  clearTap();stopZoomAnimation();cancelPageDrag();
  const node=zoomTarget(),before=node.style.transform||'translate(0px,0px) scale(1)';
  if(zoomScale>1){zoomScale=1;zoomX=zoomY=0;}
  else{zoomScale=2;zoomX=-point.x;zoomY=-point.y;}
  applyZoom();zoomGesture=null;zoomConsumed=true;zoomClickUntil=performance.now()+450;
  if(!reduced.matches&&node.animate){
    const animation=node.animate([{transform:before},{transform:node.style.transform||'translate(0px,0px) scale(1)'}],{duration:200,easing:'ease-out'});
    zoomAnimation=animation;animation.onfinish=()=>{if(zoomAnimation===animation){zoomAnimation=null;if(webtoon)updateWebtoonWordVisibility();}};
  }
}
function registerTap(point,node){
  const now=performance.now();
  if(lastTap&&now-lastTap.time<=doubleTapMs&&Math.hypot(point.x-lastTap.x,point.y-lastTap.y)<=doubleTapRadius){toggleTapZoom(point);return;}
  clearTap();lastTap={...point,time:now};
  if(node&&zoomScale===1){const current=page;tapTimer=setTimeout(()=>{clearTap();if(page===current&&node.isConnected)portalAction(node);},doubleTapMs);}
}

function applyZoom(){
  const w=stage.clientWidth,h=stage.clientHeight;
  zoomX=clamp(zoomX,w*(1-zoomScale),0);
  zoomY=clamp(zoomY,h*(1-zoomScale),0);
  stage.classList.toggle('reader-zoomed',zoomScale>1);
  zoomTarget().style.transform=zoomScale>1?`translate(${zoomX}px,${zoomY}px) scale(${zoomScale})`:'';
  if(webtoon)updateWebtoonWordVisibility();
}
function resetZoom(){
  clearTap();tapStart=null;stopZoomAnimation();
  zoomScale=1;zoomX=zoomY=0;zoomGesture=null;
  stage.classList.remove('reader-zoomed');
  surface.style.transform='';el('webtoonScroll').style.transform='';
}
function cancelPageDrag(){
  if(pageSwipe?.edge)send('ahako-manga-edge-reset');
  pageSwipe=null;previewCanvas.hidden=true;previewCanvas.style.transform='';
  if(zoomScale===1)surface.style.transform='';
  skipPortalClick=true;
}
function touchPoint(t){const r=stage.getBoundingClientRect();return {x:t.clientX-r.left,y:t.clientY-r.top};}
function touchPair(touches){const a=touchPoint(touches[0]),b=touchPoint(touches[1]);return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};}
function startZoomGesture(touches){
  if(touches.length>=2){const p=touchPair(touches);zoomGesture={kind:'pinch',...p,scale:zoomScale,tx:zoomX,ty:zoomY};}
  else if(touches.length===1){const p=touchPoint(touches[0]);zoomGesture={kind:'pan',...p,tx:zoomX,ty:zoomY};}
  else zoomGesture=null;
}
stage.addEventListener('touchstart',e=>{
  if(isPlacementTarget(e.target))return;
  if(active||settling||!page)return;
  stopZoomAnimation();
  if(e.touches.length===1){
    zoomConsumed=zoomScale>1;zoomClickUntil=0;
    const t=e.touches[0];tapStart={...touchPoint(t),id:t.identifier,time:performance.now(),node:e.target.closest?.('#portal,.webtoon-portal')};
  }else{tapStart=null;clearTap();}
  if(e.touches.length>=2||zoomScale>1||zoomConsumed){
    zoomConsumed=true;cancelPageDrag();startZoomGesture(e.touches);e.preventDefault();
  }
},{capture:true,passive:false});
stage.addEventListener('touchmove',e=>{
  if(placementDrag||isPlacementTarget(e.target))return;
  if(active||settling||!page)return;
  if(tapStart){const p=touchPoint(e.touches[0]);if(e.touches.length!==1||Math.hypot(p.x-tapStart.x,p.y-tapStart.y)>9){tapStart=null;clearTap();}}
  if(e.touches.length<2&&!zoomConsumed&&zoomScale===1)return;
  e.preventDefault();
  if(!zoomConsumed){zoomConsumed=true;cancelPageDrag();}
  if(!zoomGesture||(e.touches.length>=2)!==(zoomGesture.kind==='pinch'))startZoomGesture(e.touches);
  const g=zoomGesture;if(!g)return;
  if(g.kind==='pinch'){
    const p=touchPair(e.touches),scale=clamp(g.scale*p.d/g.d,1,4),ratio=scale/g.scale;
    zoomScale=scale;zoomX=p.x-(g.x-g.tx)*ratio;zoomY=p.y-(g.y-g.ty)*ratio;
  }else{const p=touchPoint(e.touches[0]);zoomX=g.tx+p.x-g.x;zoomY=g.ty+p.y-g.y;}
  applyZoom();
},{capture:true,passive:false});
function endZoomTouch(e){
  if(placementDrag||isPlacementTarget(e.target))return;
  const tap=tapStart;tapStart=null;
  if(!active&&!settling&&page&&e.type==='touchend'&&!e.touches.length&&tap){
    const t=Array.from(e.changedTouches).find(t=>t.identifier===tap.id);
    if(t&&performance.now()-tap.time<=280){
      const p=touchPoint(t);
      if(Math.hypot(p.x-tap.x,p.y-tap.y)<=9){
        e.preventDefault();e.stopImmediatePropagation();cancelPageDrag();zoomGesture=null;
        zoomClickUntil=performance.now()+450;registerTap(p,tap.node);return;
      }
    }
  }
  if(e.type==='touchcancel')clearTap();
  if(active||!zoomConsumed)return;
  e.preventDefault();zoomClickUntil=performance.now()+450;
  if(e.touches.length&&e.type!=='touchcancel')startZoomGesture(e.touches);
  else{zoomGesture=null;if(zoomScale<1.025)resetZoom();if(webtoon)updateWebtoonWordVisibility();}
}
stage.addEventListener('touchend',endZoomTouch,{capture:true,passive:false});
stage.addEventListener('touchcancel',endZoomTouch,{capture:true,passive:false});
stage.addEventListener('click',e=>{if(!active&&(zoomScale>1||performance.now()<zoomClickUntil)){e.preventDefault();e.stopImmediatePropagation();}},{capture:true});


function draw() {
  if(webtoon&&!active)return;
  if(active)fx.position(progress);
  renderer.draw(active?progress:readPhase,reduced.matches);
  positionCurrentWords();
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
  const returning=active&&!value;
  if(value)setPlacementMode(null);
  active=value;fx.dive(value);if(value)el('swipeGuide').hidden=true;
  stage.classList.toggle('spatial',value);
  if(webtoon){el('webtoonScroll').hidden=value;surface.hidden=!value;if(value){for(const row of webtoonRows){const words=row.querySelector('.webtoon-words');if(editorPreview)stopMangaWords(words);else suspendWebtoonWords(words);}}else{restoreWebtoonScroll(returning);updateWebtoonWords();}}
  el('routeControls').hidden=!value;
  el('pageControls').hidden=value;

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
  if(!active||!bodyVisible)return;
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
  if(progress>=end){fx.position(end);goPage(end);return;}
  if(progress<=0&&target===0&&!drag){goPage(0);return;}
  draw();
  if(auto||progress!==target)schedule();
  else lastFrame=0;
}
function enter(){
  if(page.pageImage||zoomScale>1||zoomGesture||performance.now()<zoomClickUntil)return;
  resetZoom();
  fx.unlock();
  if(webtoon){
    clearWebtoonReturn();
    if(webtoonFrame)cancelAnimationFrame(webtoonFrame);webtoonFrame=0;
    webtoonOffset=el('webtoonScroll').scrollTop;
  }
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
let forward=1,vertical=false,webtoon=false;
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
  if(pageSwipe?.id!==event.pointerId||zoomConsumed&&zoomGesture)return;
  const gesture=pageSwipe;
  const {dx,portal,axis}=gesture;
  pageSwipe=null;
  if(axis!==pageAxis()){
    // Touch taps are resolved by touchend, after double-tap detection.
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
  if(isPlacementTarget(event.target))return;
  if(active||webtoon||settling||!page||event.button!==0||zoomScale>1||zoomGesture)return;
  if(!event.isPrimary)return;
  skipPortalClick=false;
  pageSwipe={id:event.pointerId,x:event.screenX,y:event.screenY,portal:event.target===el('portal')};
});
stage.addEventListener('pointermove',event=>{
  if(pageSwipe?.id!==event.pointerId||zoomConsumed&&zoomGesture)return;
  // Screen coordinates stay stable when the parent slides this iframe.
  const dx=event.screenX-pageSwipe.x,dy=event.screenY-pageSwipe.y;
  if(!pageSwipe.axis&&Math.hypot(dx,dy)>9){
    clearTap();tapStart=null;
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
  if(zoomScale>1){e.preventDefault();return;}
  if(!active){if(webtoon)return;if(vertical){e.preventDefault();if(Math.abs(e.deltaY)>12&&performance.now()>wheelNext){wheelNext=performance.now()+450;turnPage(e.deltaY>0?1:-1);}}return;}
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
    if(webtoon&&e.target===el('webtoonScroll'))return;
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
  if(page===item&&(!webtoon||active)){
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
function changePage(index,focus=true,scroll=true){
  if(!project.pages[index])return;
  setPlacementMode(null,false);
  resetZoom();
  if(editorPreview&&index!==pageIndex){fx.stopLinkedSE();if(webtoon)for(const row of webtoonRows)stopMangaWords(row.querySelector('.webtoon-words'));}
  pageIndex=index;if(bodyVisible)fx.page(index);else fx.preparePage(index);el('swipeGuide').hidden=true;
  send('ahako-manga-position',{index});
  page=project.pages[index];
  if(!webtoon)preloadNeighbors();
  readPhase=0;
  renderer.setPage(page);
  updatePageUI();
  goPage(0,focus);
  if(webtoon){clearWebtoonReturn();if(scroll)scrollWebtoonTo(index);}
}


function turnPage(direction){
  if(active||!page||pageSwipe?.axis===pageAxis()||settling)return;
  if(zoomScale>1)resetZoom();
  if(webtoon){
    const next=pageIndex+direction;
    if(next>=project.pages.length){finishWebtoon();return;}
    if(next<0){send('ahako-manga-front');return;}
    changePage(next,false);return;
  }
  pageSwipe={};
  showDrag(0,direction);
  const gesture=pageSwipe;
  pageSwipe=null;
  settlePage(gesture,true);
}
onTap(el('previousPage'),()=>turnPage(-1));
onTap(el('nextPage'),()=>turnPage(1));
// Stop all page-local work on every exit path, including the synchronous
// bridge calls used by the retained ending. Keep ending music separate.
function stopReadingWork(){
  bodyVisible=false;
  clearWebtoonReturn();
  clearAnimation();setAuto(false);clearTap();stopZoomAnimation();
  if(webtoonFrame)cancelAnimationFrame(webtoonFrame);webtoonFrame=0;
  for(const row of webtoonRows){
    const words=row.querySelector('.webtoon-words');
    if(!words)continue;
    updateWebtoonLayer(words,null,null,false);
    // Editor preview may have started playback without a Webtoon visit.
    stopMangaWords(words);
  }
  fx.stopWords();
}
function leaveReading(commands=null,retainBank=false){
  stopReadingWork();
  if(commands===null)fx.hide(retainBank);else fx.end(commands);
}
window.addEventListener('message',event=>{
  if(event.origin!==location.origin||event.source!==parent||!page)return;
  if(event.data?.kind==='ahako-manga-select'&&Number.isInteger(event.data.index)){changePage(event.data.index,false);return;}
  if(event.data?.kind==='ahako-manga-hidden'){resetZoom();leaveReading(null,event.data.retainBank===true);return;}
  if(event.data?.kind==='ahako-manga-ending'){leaveReading(event.data.commands||[]);return;}
  if(event.data?.kind==='ahako-manga-text'){fx.words(event.data.scene);if(webtoon){Object.assign(webtoonScenes[pageIndex]||{},event.data.scene);updateWebtoonWords();}positionCurrentWords();return;}
  if(event.data?.kind==='ahako-manga-replay-words'&&editorPreview){fx.unlock();fx.stopLinkedSE();setPlacementMode(null);if(active)goPage(0,false);if(webtoon){const row=webtoonRows[pageIndex];if(row)playMangaWords(row.querySelector('.webtoon-words'),webtoonScenes[pageIndex]);}else fx.replayWords();return;}
  if(event.data?.kind==='ahako-manga-stop-words'&&editorPreview){fx.stopLinkedSE();fx.stopWords();if(webtoon)for(const row of webtoonRows)stopMangaWords(row.querySelector('.webtoon-words'));return;}
  if(event.data?.kind==='ahako-manga-placement-mode'&&editorPreview){setPlacementMode(event.data.mode,event.data.seek,event.data.wordId);return;}
  if(event.data?.kind==='ahako-manga-edit-update'){fx.update(event.data.scenes);if(webtoon){webtoonScenes=event.data.scenes||[];updateWebtoonWords();}positionCurrentWords();return;}
  if(event.data?.kind==='ahako-manga-audition'){fx.audition(event.data.cmd);return;}
  if(event.data?.kind==='ahako-manga-effects'){
    fx.hide();fx.load(event.data.scenes);if(webtoon){for(const row of webtoonRows)updateWebtoonLayer(row.querySelector('.webtoon-words'),null,null,false);webtoonScenes=event.data.scenes||[];updateWebtoonWords();}if(bodyVisible){fx.page(pageIndex);fx.dive(active);if(active)fx.position(progress);positionCurrentWords();}return;
  }
  if(event.data?.kind==='ahako-manga-edge-done')settling=false;
  if(event.data?.kind==='ahako-manga-rewind'){webtoonFinished=false;changePage(0,false);}
  if(event.data?.kind!=='ahako-manga-page')return;
  if(event.data.rewind){webtoonFinished=false;changePage(0);}
  if(event.data.fromEnding&&webtoon){
    const scroller=el('webtoonScroll');
    const last=webtoonRows.at(-1);
    webtoonOffset=Math.max(0,Math.min(last.offsetTop+Math.max(0,last.offsetHeight-scroller.clientHeight),scroller.scrollHeight-scroller.clientHeight-4));
    scroller.scrollTop=webtoonOffset;
  }
  webtoonFinished=false;
  beginReading();
  resize();
  el('closeBook').focus({preventScroll:true,focusVisible:false});
});
onTap(el('closeBook'),()=>{
  if(active)goPage(0);
  else if(!settling){resetZoom();send('ahako-manga-front');}
});

// Continuous pages retain their actual aspect ratio. Only nearby page pixels
// are mounted; immersive pages use the same static renderer as page mode.
let webtoonRows=[],webtoonScenes=[],webtoonOffset=0,webtoonFrame=0,webtoonObserver=null,webtoonFinished=false;
// A portal may belong to P02 even while the 35% viewport marker is in P01.
// Returning to that exact scroll position is not a new page visit.
let webtoonReturn=null;
function clearWebtoonReturn(){webtoonReturn=null;}
function armWebtoonReturn(){
  if(!webtoonReturn||active||!bodyVisible||webtoonReturn.armed)return;
  webtoonReturn.armed=true;
  webtoonReturn.offset=el('webtoonScroll').scrollTop;
}
function retainDivePage(next,offset){
  const state=webtoonReturn;
  if(!state)return false;
  if(!state.armed)return true;
  const delta=offset-state.offset;
  // Ignore restoration/layout events, tiny scroll jitter, and a marker
  // that is still catching up to the selected page in the scroll direction.
  if(Math.abs(delta)<4)return true;
  if((next<state.index&&delta>0)||(next>state.index&&delta<0))return true;
  clearWebtoonReturn();
  return false;
}
function webtoonImageBounds(){
  const scroller=el('webtoonScroll');if(!scroller||scroller.hidden)return null;
  const b=scroller.getBoundingClientRect(),h=b.bottom-b.top;
  if(h<=0)return null;
  return {left:b.left,right:b.right,top:b.top-h,bottom:b.bottom+h};
}
function updateWebtoonImageResidency(row,rect,bounds){
  // While DIVE hides the scroller keep its existing residency until return.
  if(active)return;
  setMangaImageResidency(row.querySelector('.webtoon-words'),Boolean(bounds&&intersectRects(bounds,rect)));
}
function updateWebtoonWordVisibility(){
  const scroller=el('webtoonScroll');if(!scroller)return;
  if(active&&bodyVisible)return; // DIVE suspends the current visit, not a new page.
  const reading=bodyVisible&&!scroller.hidden&&!active;
  const bounds=reading?intersectRects(stage.getBoundingClientRect(),scroller.getBoundingClientRect()):null;
  const imageBounds=webtoonImageBounds();
  for(const [i,row] of webtoonRows.entries()){
    const rect=row.getBoundingClientRect();
    updateWebtoonImageResidency(row,rect,imageBounds);
    if(editorPreview)continue;
    const clip=bounds?intersectRects(bounds,rect):null;
    updateWebtoonLayer(row.querySelector('.webtoon-words'),webtoonScenes[i],clip,reading,reduced.matches,bounds);
  }
}
function updateWebtoonWords(){
  const imageBounds=webtoonImageBounds();
  webtoonRows.forEach((row,i)=>{const scene=webtoonScenes[i];const words=row.querySelector('.webtoon-words');updateWebtoonImageResidency(row,row.getBoundingClientRect(),imageBounds);renderMangaWords(words,scene,Boolean(scene));const box={x:0,y:0,w:row.clientWidth,h:row.clientHeight};layoutWords(words,scene,box,box,false,i===pageIndex);});
  updateWebtoonWordVisibility();
}
function mountWebtoon(row,i){
  if(row.querySelector(':scope > .webtoon-original'))return;
  const item=project.pages[i];
  if(item.pageImage){
    const img=new Image();img.alt=item.title;img.decoding='async';img.draggable=false;
    img.className='webtoon-original';img.src=renderer.resources[item.pageImage];row.prepend(img);
  }else{
    const canvas=document.createElement('canvas');canvas.className='webtoon-original';canvas.setAttribute('role','img');canvas.setAttribute('aria-label',item.title);
    const width=Math.max(1,row.clientWidth),scale=Math.min(width*(devicePixelRatio||1)/item.width,1800/Math.max(item.width,item.height),1.75);
    canvas.width=Math.max(1,Math.round(item.width*scale));canvas.height=Math.max(1,Math.round(item.height*scale));
    const r=new ImmersiveRender(canvas,project);r.images=renderer.images;r.setPage(item);
    r.ctx.setTransform(canvas.width/item.width,0,0,canvas.height/item.height,0,0);r.drawPage(r.ctx);row.prepend(canvas);
  }
}
function scrollWebtoonTo(i){
  const scroller=el('webtoonScroll'),row=webtoonRows[i];if(!row)return;
  webtoonOffset=row.offsetTop;scroller.scrollTop=webtoonOffset;
}
function restoreWebtoonScroll(returning=false){
  const scroller=el('webtoonScroll');
  if(returning){
    // Set the guard before restoring scrollTop: Safari may deliver a scroll
    // event after the hidden scroller has been shown and laid out again.
    webtoonReturn={index:pageIndex,offset:webtoonOffset,armed:false};
  }
  scroller.scrollTop=webtoonOffset;
}
function finishWebtoon(){
  if(active||settling||webtoonFinished)return;
  webtoonFinished=true;
  try{window.ahakoStartEndingFromGesture?.();}catch{}
  send('ahako-manga-finished');
}
function setupWebtoon(scenes){
  const scroller=el('webtoonScroll');webtoonScenes=scenes||[];scroller.hidden=false;
  webtoonRows=project.pages.map((item,i)=>{
    const row=document.createElement('section');row.className='webtoon-page';row.dataset.index=String(i);
    row.style.aspectRatio=item.width+' / '+item.height;row.setAttribute('aria-label','ページ '+(i+1)+' '+item.title);
    if(!item.pageImage){
      const panel=item.panels.find(p=>p.id===item.entrance),button=document.createElement('button'),cue=document.createElement('span');
      button.type='button';button.className='webtoon-portal';button.setAttribute('aria-label','漫画の中に入る');
      Object.assign(button.style,{left:100*panel.x/item.width+'%',top:100*panel.y/item.height+'%',width:100*panel.w/item.width+'%',height:100*panel.h/item.height+'%'});
      cue.className='portal-cue';cue.textContent='中に入る ↗';button.append(cue);
      button.addEventListener('click',()=>{if(active||zoomScale>1||zoomGesture||performance.now()<zoomClickUntil)return;portalAction(button);});row.append(button);
    }
    const words=document.createElement('div');words.className='webtoon-words';words.hidden=true;row.append(words);return row;
  });
  const tail=document.createElement('div');tail.className='webtoon-tail';tail.setAttribute('aria-hidden','true');
  scroller.replaceChildren(...webtoonRows,tail);updateWebtoonWords();
  // Reserve enough scroll travel after even a short final page; reaching the
  // last page by an arrow/select is not itself a completed read.
  const sizeTail=()=>{const last=webtoonRows.at(-1);if(last&&scroller.clientHeight)tail.style.height=Math.max(72,scroller.clientHeight*.24,scroller.clientHeight-last.offsetHeight+scroller.clientHeight*.24)+'px';};
  sizeTail();new ResizeObserver(()=>{sizeTail();updateWebtoonWords();}).observe(scroller);
  webtoonObserver=new IntersectionObserver(entries=>{
    if(active)return;
    for(const entry of entries){const row=entry.target,i=Number(row.dataset.index);
      if(entry.isIntersecting)mountWebtoon(row,i);else if(!intersectRects(webtoonImageBounds()||{left:0,right:0,top:0,bottom:0},row.getBoundingClientRect())){const original=row.querySelector(':scope > .webtoon-original');if(original?.tagName==='CANVAS'){original.width=1;original.height=1;}original?.remove();}}
  },{root:scroller,rootMargin:'100% 0px'});
  webtoonRows.forEach(row=>webtoonObserver.observe(row));
  scroller.addEventListener('scroll',()=>{
    if(!bodyVisible||active||scroller.hidden||webtoonFrame)return;
    webtoonFrame=requestAnimationFrame(()=>{
      webtoonFrame=0;if(!bodyVisible||active||scroller.hidden)return;
      if(zoomScale>1||zoomGesture){updateWebtoonWordVisibility();return;}
      const offset=scroller.scrollTop;
      const at=scroller.getBoundingClientRect().top+scroller.clientHeight*.35;
      const i=webtoonRows.findIndex(row=>row.getBoundingClientRect().bottom>at);
      const next=i<0?webtoonRows.length-1:i;
      if(retainDivePage(next,offset)){updateWebtoonWordVisibility();return;}
      webtoonOffset=offset;
      if(next!==pageIndex)changePage(next,false,false);
      updateWebtoonWordVisibility();
      if(scroller.scrollTop>0&&scroller.scrollTop+scroller.clientHeight>=scroller.scrollHeight-3)finishWebtoon();
    });
  },{passive:true});
  // Only a new reading gesture releases the restore guard. Explicit
  // previous/next and page selection use changePage(), which clears it.
  scroller.addEventListener('wheel',armWebtoonReturn,{passive:true});
  scroller.addEventListener('touchstart',armWebtoonReturn,{passive:true});
  scroller.addEventListener('pointerdown',armWebtoonReturn,{passive:true});
  scroller.addEventListener('keydown',e=>{
    if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(e.key))armWebtoonReturn();
  });
  let topTouch=null,topWheel=0;
  scroller.addEventListener('touchstart',e=>{topTouch=!zoomConsumed&&zoomScale===1&&scroller.scrollTop<=2&&e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null;},{passive:true});
  scroller.addEventListener('touchcancel',()=>{topTouch=null;},{passive:true});
  scroller.addEventListener('touchend',e=>{const t=topTouch;topTouch=null;const p=e.changedTouches[0];if(!zoomConsumed&&zoomScale===1&&t&&p&&bodyVisible&&!active&&scroller.scrollTop<=2&&p.clientY-t.y>65&&Math.abs(p.clientX-t.x)<(p.clientY-t.y)*.8)send('ahako-manga-front');},{passive:true});
  scroller.addEventListener('wheel',e=>{if(!bodyVisible||active||zoomScale>1||scroller.scrollTop>2||e.deltaY>=0){topWheel=0;return;}topWheel+=-e.deltaY;if(topWheel>85){topWheel=0;send('ahako-manga-front');}},{passive:true});
  scrollWebtoonTo(pageIndex);updateWebtoonWordVisibility();
}

async function start(event){
  if(event.origin!==location.origin||event.source!==parent||event.data?.kind!=='ahako-manga-open')return;
  window.removeEventListener('message',start);
  try{
    project=parseImmersive(JSON.stringify(event.data.project));
    fx.load(event.data.scenes);
    editorPreview=event.data.editorPreview===true;fx.setEditorPreview(editorPreview);
    webtoon=project.readingDirection==='webtoon';fx.setWebtoonMode(webtoon);
    vertical=webtoon||project.readingDirection==='vertical';
    stage.classList.toggle('vertical-reading',vertical&&!webtoon);stage.classList.toggle('webtoon-reading',webtoon);
    forward=vertical||project.readingDirection==='ltr'?-1:1;
    if(forward===-1){
      const nav=el('pageControls');
      nav.insertBefore(el('previousPage'),el('nextPage'));
      nav.insertBefore(el('pageNumber'),el('nextPage'));
      el('previousPage').textContent=vertical?'↑':'‹';el('nextPage').textContent=vertical?'↓':'›';
    }
    pageIndex=clamp(Number.isInteger(event.data.startAt)?event.data.startAt:0,0,project.pages.length-1);
    fx.preparePage(event.data.skipCover===true?pageIndex:0,pageIndex);
    page=project.pages[pageIndex];
    renderer=new ImmersiveRender(view,project,event.data.resources);
    await renderer.load();
    preview=new ImmersiveRender(previewCanvas,project);
    preview.images=renderer.images;
    preview.unavailablePages=renderer.unavailablePages;
    if(!webtoon)preloadNeighbors();
    renderer.setPage(page);
    el('author').textContent=event.data.author||'';
    updatePageUI();
    if(webtoon)setupWebtoon(event.data.scenes);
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

document.addEventListener('pointerup',()=>fx.unlock(),{capture:true});
document.addEventListener('touchend',()=>fx.unlock(),{capture:true,passive:true});
document.addEventListener('keydown',()=>fx.unlock(),{capture:true});

window.ahakoPrepareMangaPage=(rewind=false)=>{if(!bodyVisible)fx.preparePage(rewind?0:pageIndex);};
window.ahakoUnlockMangaAudio=()=>fx.unlock("coverGesture");
window.ahakoStopMangaAudio=(retainBank=false)=>leaveReading(null,retainBank);
window.ahakoHoldMangaAudio=commands=>leaveReading(commands||[]);
window.addEventListener('pagehide',()=>leaveReading());
