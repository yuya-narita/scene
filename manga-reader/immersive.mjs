import {parseImmersive} from './immersive-project.mjs';
import {ImmersiveRender} from './immersive-render.mjs?v=reading-3';

const el=id=>document.getElementById(id);
const stage=el('stage'),view=el('view'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
let project, page, renderer, end, pageIndex=0, holdUntil=0;
let active=false,progress=0,target=0,auto=false,raf=0,drag=null,lastFrame=0;
let readPhase=0;
let pageScroll={x:0,y:0};
const pointers=new Set();
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));

let pageSwipe=null, skipPortalClick=false;

function draw() {
  renderer.draw(active?progress:readPhase,reduced.matches);
  stage.dataset.position=active?String(progress):'0';
  if(!active){
    const rect=renderer.windowFor(page.entrance);
    Object.assign(el('portal').style,{left:rect.x+'px',top:rect.y+'px',width:rect.w+'px',height:rect.h+'px'});
    Object.assign(el('cue').style,{left:(rect.x+rect.w-3)+'px',top:(rect.y+rect.h-3)+'px',transform:'translate(-100%,-100%)'});
    return;
  }
  const node=page.route[Math.min(end-1,Math.round(progress))];
  if(el('position').value!==node.id+' · '+node.label)el('position').value=node.id+' · '+node.label;
  el('scrub').value=target;
}
function setAuto(value){
  auto=value;
  holdUntil=0;
  el('auto').textContent=value?'自動を停止':'自動再生';
  el('auto').setAttribute('aria-pressed',String(value));
}
function activeUI(value) {
  active=value;
  stage.classList.toggle('spatial',value);
  el('routeControls').hidden=!value;
  el('pageControls').hidden=value;
  el('larger').hidden=value;
  el('portal').hidden=value;
  el('cue').hidden=value;
}
function goPage(which) {
  clearAnimation();
  setAuto(false);
  drag=null;
  pointers.clear();
  readPhase=which;
  progress=target=which;
  activeUI(false);
  resize();
  stage.scrollTo(pageScroll.x,pageScroll.y);
  el('portal').focus({preventScroll:true,focusVisible:false});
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
  el('next').focus({preventScroll:true});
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
stage.addEventListener('pointerdown',event=>{
  if(active)return;
  if(!event.isPrimary){pageSwipe=null;return;}
  skipPortalClick=false;
  if(event.button===0&&page){
    pageSwipe={id:event.pointerId,x:event.clientX,y:event.clientY,portal:event.target===el('portal')};
  }
});
stage.addEventListener('pointercancel',()=>{pageSwipe=null;});
stage.addEventListener('pointerup',event=>{
  if(pageSwipe?.id!==event.pointerId)return;
  const {x,y,portal}=pageSwipe;
  const dx=event.clientX-x,dy=event.clientY-y;
  pageSwipe=null;
  if(portal&&event.pointerType!=='mouse'&&Math.abs(dx)<=9&&Math.abs(dy)<=9){
    skipPortalClick=true;
    enter();
    return;
  }
  if(stage.classList.contains('larger')||Math.abs(dx)<45||Math.abs(dx)<Math.abs(dy)*1.35)return;
  skipPortalClick=true;
  turnPage(dx>0?1:-1);
});
el('leave').onclick=()=>goPage(0);
el('back').onclick=()=>step(-1);
el('next').onclick=()=>step(1);
el('auto').onclick=()=>{setAuto(!auto);schedule();};
el('larger').onclick=()=>{
  const big=stage.classList.toggle('larger');
  el('larger').textContent=big?'−':'＋';
  el('larger').setAttribute('aria-label',big?'ページ全体に戻す':'ページを拡大');
  stage.scrollTo(0,0);
  resize();
  el('larger').setAttribute('aria-pressed',String(big));
};
el('scrub').oninput=e=>{
  setAuto(false);
  target=Number(e.target.value);
  schedule();
};
reduced.addEventListener('change',()=>{if(renderer?.page)draw();});
const fullscreen=el('fullScreen');
fullscreen.hidden=!document.fullscreenEnabled;
fullscreen.onclick=async()=>{
  try{
    if(document.fullscreenElement)await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  }catch{fullscreen.hidden=true;}
};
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
  drag=pointers.size===1?{id:e.pointerId,y:e.clientY}:null;
};
view.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return;
  shift((drag.y-e.clientY)/Math.max(112,stage.clientHeight*.25));
  drag.y=e.clientY;
};
view.onpointerup=view.onpointercancel=view.onlostpointercapture=e=>{
  pointers.delete(e.pointerId);
  if(drag?.id!==e.pointerId)return;
  drag=null;
  schedule();
};
document.addEventListener('keydown',e=>{
  if(!active){
    if(!page||e.target.closest('button,input')||!['ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();
    turnPage(e.key==='ArrowLeft'?1:-1);
    return;
  }
  if(e.key==='Escape'){goPage(0);return;}
  if(e.target===el('scrub')||!['ArrowUp','ArrowDown'].includes(e.key))return;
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
  el('scrub').max=end;
  el('workTitle').textContent=project.title;
  document.title=project.title+' | AHAKO Manga';
  el('pageNumber').textContent=(pageIndex+1)+' / '+project.pages.length;
  el('view').setAttribute('aria-label',project.title+' '+page.title);
  el('transcript').textContent=page.panels.flatMap(p=>[...p.bubbles.map(b=>b.text.replaceAll('\n','')),p.imageText]).filter(Boolean).join(' ');
  el('previousPage').setAttribute('aria-label',pageIndex===0?'表紙に戻る':'前のページ');
  el('nextPage').setAttribute('aria-label',pageIndex===project.pages.length-1?'読了画面へ':'次のページ');
}
function changePage(index){
  if(!project.pages[index])return;
  pageIndex=index;
  if(stage.classList.contains('larger'))el('larger').click();
  page=project.pages[index];
  readPhase=0;
  pageScroll={x:0,y:0};
  renderer.setPage(page);
  updatePageUI();
  goPage(0);
}


function turnPage(direction){
  if(active||!page)return;
  const index=pageIndex+direction;
  if(index<0||index>=project.pages.length){
    parent.postMessage({kind:index<0?'ahako-manga-front':'ahako-manga-finished'},location.origin);
    return;
  }
  changePage(index);
}
el('previousPage').onclick=()=>turnPage(-1);
el('nextPage').onclick=()=>turnPage(1);
window.addEventListener('message',event=>{
  if(event.origin!==location.origin||event.source!==parent||event.data?.kind!=='ahako-manga-page'||!page)return;
  if(event.data.rewind)changePage(0);
  resize();
  el('portal').focus({preventScroll:true,focusVisible:false});
});
el('closeBook').onclick=()=>parent.postMessage({kind:'ahako-manga-close'},location.origin);

async function start(event){
  if(event.origin!==location.origin||event.source!==parent||event.data?.kind!=='ahako-manga-open')return;
  window.removeEventListener('message',start);
  try{
    project=parseImmersive(JSON.stringify(event.data.project));
    page=project.pages[0];
    renderer=new ImmersiveRender(view,project,event.data.resources);
    await renderer.load();
    renderer.setPage(page);
    updatePageUI();
    activeUI(false);
    new ResizeObserver(resize).observe(view);
    resize();
    el('closeBook').textContent=event.data.fromShelf?'漫画コーナーへ戻る':'ファイル選択へ戻る';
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
