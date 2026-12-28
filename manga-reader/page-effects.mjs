const diagRows=[],diagGates=new Map(); const diagStart=performance.now(); let diagView; let diagProbe=()=>{}; let diagPrepare=()=>{}; let diagBank=()=>{}; let diagMode="auto"; try{const m=sessionStorage.getItem("ahako-r6a-mode");if(["auto","web","html","reuse","bank"].includes(m))diagMode=m;}catch{}
function recoveryLog(){try{return parent.AhakoAudioRecovery?.logs?.()||[];}catch{return [];}}
function diagnosticText(){return diagRows.join('\n')+'\n\n--- 共通音声復帰 R6A ---\n'+recoveryLog().join('\n');}
export function audioDiag(event,data={}){try{if(event==='webtoon.gate'&&data.id){if(diagGates.get(data.id)===data.reaches)return;if(diagGates.size>=512&&!diagGates.has(data.id))diagGates.clear();diagGates.set(data.id,data.reaches);}diagRows.push(`${Math.round(performance.now()-diagStart)}ms ${event} ${JSON.stringify(data)}`);if(diagRows.length>1500)diagRows.shift();if(diagView&&!diagView.hidden)diagView.querySelector('textarea').value=diagnosticText();}catch{}}
function installAudioDiag(){if(diagView)return;const button=document.createElement('button');button.textContent='音診断 R6A';button.style.cssText='position:fixed;right:8px;top:65px;z-index:2147483646;font-size:12px;padding:5px';const panel=document.createElement('div');diagView=panel;panel.hidden=true;panel.style.cssText='position:fixed;inset:12% 4%;z-index:2147483647;background:#fff;color:#111;padding:10px;';const area=document.createElement('textarea');area.readOnly=true;area.style.cssText='width:100%;height:70%;font-size:12px';const close=document.createElement('button');close.textContent='閉じる';close.onclick=()=>panel.hidden=true;const copy=document.createElement('button');copy.textContent='コピー';copy.onclick=async()=>{area.value=diagnosticText();try{await navigator.clipboard.writeText(area.value);}catch{area.focus();area.select();}};const mode=document.createElement('select');for(const [v,t] of [['auto','自動（iOS Media Bank優先）'],['web','Web Audio 固定'],['html','HTML Audio 固定'],['reuse','許可済みAudio再利用'],['bank','Media Bank 固定']]){const o=document.createElement('option');o.value=v;o.textContent=t;mode.append(o);}mode.value=diagMode;mode.onchange=()=>{diagMode=mode.value;try{sessionStorage.setItem('ahako-r6a-mode',diagMode);}catch{}audioDiag('mode.change',{mode:diagMode});};const hint=document.createElement('div');hint.textContent='画像同期SEのみ。変更後は対象画像を画面外へ戻して再表示、または作品を開き直す。';const controls=document.createElement('div');for(const [kind,label] of [['web','Web直接再生'],['html','HTML直接再生'],['reuse','再利用Audio準備・再生']]){const b=document.createElement('button');b.textContent=label;b.onclick=()=>diagProbe(kind);controls.append(b);}const bankButton=document.createElement('button');bankButton.textContent='Media Bank準備';bankButton.onclick=()=>diagBank();controls.append(bankButton);const rec=document.createElement('button');rec.textContent='音復旧';rec.onclick=e=>{try{parent.AhakoAudioRecovery?.manual?.(e);}catch{}area.value=diagnosticText();setTimeout(()=>{if(!panel.hidden)area.value=diagnosticText();},750);};controls.append(rec);area.style.height='50%';const diveHint=document.createElement('div');diveHint.textContent='Dive BGM：自動（事前準備 → シーク完了待ち）。BGMの切替設定は不要。Dive SE：画像同期SEと共通の4枠。表紙・カメラルートの先読みを自動適用。';area.style.height='50%';panel.style.overflowY='auto';panel.append(mode,hint,controls,diveHint,area,copy,close);button.onclick=()=>{diagPrepare();area.value=diagnosticText();panel.hidden=false;};for(const node of [button,panel])for(const type of ['pointerdown','pointerup','touchstart','touchend','click'])node.addEventListener(type,e=>e.stopPropagation());document.body.append(button,panel);audioDiag('diagnostic R6A',{mode:diagMode,diveMusic:'hybrid',diveSE:'shared-se-bank',sePreload:'cover+route',recovery:'R6A'});}
const mangaFrameGeometry={
_handdrawnSeed(source) {
      let hash=2166136261;
      const value=String(source||'');
      for(let i=0;i<value.length;i++){hash^=value.charCodeAt(i);hash=Math.imul(hash,16777619);}
      return hash>>>0;
    },

    _handdrawnRandom(seed) {
      let state=seed>>>0;
      return ()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
    },

    _handdrawnPath(width,height,seed,trace=0,shapeLevel=0,frameType='handdrawn-voice') {
      const random=this._handdrawnRandom((seed+Math.imul(trace+1,2654435761))>>>0);
      const inset=5.5+trace*.35,rx=Math.max(8,(width-inset*2)/2),ry=Math.max(8,(height-inset*2)/2);
      const cx=width/2+(random()-.5)*1.8,cy=height/2+(random()-.5)*1.8,count=32,phase=random()*Math.PI*2,points=[];
      for(let i=0;i<count;i++){
        const angle=(Math.PI*2*i/count)-Math.PI/2,ca=Math.cos(angle),sa=Math.sin(angle),n=frameType==='handdrawn-voice'?2.05+Math.max(0,Math.min(1,shapeLevel))*2.35:(['handdrawn-rounded','handdrawn-panel'].includes(frameType)?4.7:8.5);
        const baseX=Math.sign(ca)*Math.pow(Math.abs(ca),2/n)*rx,baseY=Math.sign(sa)*Math.pow(Math.abs(sa),2/n)*ry;
        const wobble=1+Math.sin(angle*3+phase)*.010+Math.sin(angle*5-phase*.7)*.006+(random()-.5)*.018+(trace-1)*.0025;
        points.push({x:cx+baseX*wobble,y:cy+baseY*wobble});
      }
      let d=`M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
      for(let i=0;i<count;i++){
        const p0=points[(i-1+count)%count],p1=points[i],p2=points[(i+1)%count],p3=points[(i+2)%count];
        d+=` C ${(p1.x+(p2.x-p0.x)/6).toFixed(2)} ${(p1.y+(p2.y-p0.y)/6).toFixed(2)} ${(p2.x-(p3.x-p1.x)/6).toFixed(2)} ${(p2.y-(p3.y-p1.y)/6).toFixed(2)} ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
      }
      return `${d} Z`;
    }
};

let mangaFrameSerial=0;
function mountMangaFrame(motion,scene,frame,f){
  const ns='http://www.w3.org/2000/svg',make=(tag,attrs={})=>{const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));return n;};
  const dark=frame==='handdrawn-dark',panel=frame==='handdrawn-panel';
  motion.dataset.frameType=frame;
  motion.style.setProperty('--manga-frame-fill',f.fill||(dark?'rgba(23,21,18,.9)':panel?'rgba(255,253,248,.7)':'#fffdf8'));
  motion.style.setProperty('--manga-frame-stroke',f.stroke||(dark?'#fffdf8':'#171512'));
  const svg=make('svg',{'class':'manga-frame-svg','aria-hidden':'true',preserveAspectRatio:'none'});
  const filterId='manga-ink-'+(++mangaFrameSerial),defs=make('defs'),filter=make('filter',{id:filterId,x:'-5%',y:'-5%',width:'110%',height:'110%'});
  filter.append(make('feGaussianBlur',{stdDeviation:'.72'}));defs.append(filter);svg.append(defs);
  const paths=['fill','bleed','ghost','ink','scuff'].map(k=>make('path',{'class':'manga-frame-'+k}));paths[1].setAttribute('filter',`url(#${filterId})`);svg.append(...paths);motion.prepend(svg);
  let last='';
  motion._mangaDrawFrame=()=>{
    const w=motion.offsetWidth,h=motion.offsetHeight;if(!w||!h)return;
    const width=Math.max(24,w),height=Math.max(24,h),key=width+':'+height;if(key===last)return;last=key;
    const seed=mangaFrameGeometry._handdrawnSeed(`${scene.id||scene.text}|${scene.text}|${width}|${height}|${scene.presentation?.text?.writingMode||''}|${frame}`);
    const shape=Math.min(1,Math.max(0,(Math.max(width/height,height/width)-1)*.45));
    svg.setAttribute('viewBox',`0 0 ${width} ${height}`);
    [0,1,2,0,3].forEach((trace,i)=>paths[i].setAttribute('d',mangaFrameGeometry._handdrawnPath(width,height,seed,trace,shape,frame)));
    const a=26+seed%17,b=3+((seed>>>5)%5),c=8+((seed>>>9)%9);paths[4].setAttribute('stroke-dasharray',`${a} ${b} ${c} ${b+2}`);paths[4].setAttribute('stroke-dashoffset',String(seed%29));
  };
}
export function fitMangaWordFrame(word){word.querySelector('.manga-word-motion')?._mangaDrawFrame?.();}
// Manga-only authoring transforms, independent of the entrance/exit animations.
const shapeNumber=(value,fallback,min,max)=>typeof value==='number'&&Number.isFinite(value)?Math.max(min,Math.min(max,value)):fallback;
function applyMangaWordShape(layer,ink,t,baseShadow){
  const shape=t.mangaShape||{};
  const x=shapeNumber(shape.scaleX,100,25,250)/100,y=shapeNumber(shape.scaleY,100,25,250)/100;
  const skew=shapeNumber(shape.skew,0,-45,45);
  const transform=`skewX(${skew}deg) scale(${x},${y})`;
  layer.style.setProperty('--manga-word-shape',transform);
  if(x!==1||y!==1||skew!==0){
    const anchor=layer.style.transform||'translateX(-50%)';
    layer.style.transform=anchor+' '+transform;
  }
  // Multiple sharp text shadows form the outer outline, independently of
  // the native inner stroke. Keep the SVG frame and animated ink separate.
  const extra=shapeNumber(shape.outerWidth,0,0,8),depth=shapeNumber(shape.depth,0,0,12);
  const safeColor=(v,fallback)=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v)?v:fallback;
  const outer=safeColor(shape.outerColor,'#000000'),depthColor=safeColor(shape.depthColor,'#555555');
  const shadows=[];
  if(extra>0){
    const radius=shapeNumber(t.outlineWidth,0,0,12)/2+extra;
    // Three sampled rings, bounded to 64 shadows per word.
    for(let r=1;r<=3;r++){
      const distance=radius*r/3,count=r===3?32:16;
      for(let i=0;i<count;i++){const a=i*2*Math.PI/count;shadows.push(`${(Math.cos(a)*distance).toFixed(2)}px ${(Math.sin(a)*distance).toFixed(2)}px 0 ${outer}`);}
    }
  }
  for(let i=1;i<=Math.ceil(depth);i++){const d=Math.min(i,depth);shadows.push(`${d}px ${d}px 0 ${depthColor}`);}
  if(baseShadow&&baseShadow!=='none')shadows.push(baseShadow);
  if(extra||depth){layer.style.textShadow='none';ink.style.textShadow=shadows.join(', ')||'none';}
}
// Render the supported common Scene typography on the manga overlay.
function renderMangaWord(layer,scene,show){
  layer.hidden=!show;layer.textContent=show?scene.text:'';
  layer.removeAttribute('style');if(!show)return;
  const p=scene.presentation||{},t=p.text||{},f=p.frame||{},frame=String(f.type||(scene.type==='dialogue'?'handdrawn-voice':'none'));
  const bubble=frame.startsWith('handdrawn-');
  const sizes={small:17,normal:21,large:26,xl:32,xxl:42,fullscreen:58,giant:78,breakout:100};
  const pos=t.position||f.position||{},preset={'top-left':[.18,.18],top:[.5,.18],'top-right':[.82,.18],left:[.18,.5],center:[.5,.5],right:[.82,.5],'bottom-left':[.18,.82],bottom:[.5,.82],'bottom-right':[.82,.82]};
  const xy=pos.preset==='custom'?[Number(pos.x),Number(pos.y)]:preset[pos.preset];
  if(xy?.every(Number.isFinite)){layer.style.left=xy[0]*100+'%';layer.style.top=xy[1]*100+'%';layer.style.bottom='auto';layer.style.transform='translate(-50%,-50%)';}
  layer.style.fontFamily=t.fontFamily==='sans'?'sans-serif':t.fontFamily==='mono'?'monospace':'serif';
  if(typeof t.size==='number'&&t.size>0)layer.style.fontSize=Math.min(420,t.size)+'px';else if(sizes[t.size])layer.style.fontSize=sizes[t.size]+'px';else if(scene.mangaTextPlacement?.mode==='page')layer.style.fontSize='16.8px';
  if(t.color)layer.style.color=t.color;else if(bubble)layer.style.color='#171512';
  if(t.fontWeight)layer.style.fontWeight=t.fontWeight;if(t.fontStyle==='italic')layer.style.fontStyle='italic';
  if(t.writingMode==='vertical-rl'){layer.style.writingMode='vertical-rl';layer.style.maxHeight='70%';}
  if(['left','center','right'].includes(t.align))layer.style.textAlign=t.align;
  if(Number.isFinite(t.opacity))layer.style.opacity=t.opacity;
  if(Number.isFinite(t.lineHeight))layer.style.lineHeight=t.lineHeight;
  if(Number.isFinite(t.letterSpacing))layer.style.letterSpacing=t.letterSpacing+'em';
  if(Number.isFinite(t.angle)){layer.style.rotate=t.angle+'deg';layer.style.setProperty('--manga-word-angle',t.angle+'deg');}
  if(t.outlineWidth>0){layer.style.webkitTextStroke=t.outlineWidth+'px '+(t.outlineColor||'#000');layer.style.paintOrder='stroke fill';}
  if(bubble){
    layer.style.padding=`max(0px, calc(max(10px, .65em) + ${Math.max(-80,Math.min(180,Number(f.extraY)||0))}px)) max(0px, calc(max(14px, .9em) + ${Math.max(-80,Math.min(180,Number(f.extraX)||0))}px))`;
    if(frame==='handdrawn-dark'&&!t.color)layer.style.color='#fffdf8';
  }
  const shadows={none:'none',soft:'0 1px 4px rgba(0,0,0,.48)',strong:'0 2px 4px rgba(0,0,0,.86), 0 0 12px rgba(0,0,0,.48)'};
  layer.style.textShadow=shadows[t.shadow]||(!bubble?shadows.soft:'none');
  const shell=document.createElement('div'),motion=document.createElement('div'),ink=document.createElement('span');
  shell.className='manga-word-shell';motion.className='manga-word-motion';ink.className='manga-word-ink';
  layer._mangaText=scene.text;ink.textContent=scene.text;
  applyMangaWordShape(layer,ink,t,layer.style.textShadow);
  if(['horizontal','vertical','both'].includes(t.flip))ink.style.scale=t.flip==='horizontal'?'-1 1':t.flip==='vertical'?'1 -1':'-1 -1';
  for(const prop of ['background','border','borderRadius','padding']){if(layer.style[prop])motion.style[prop]=layer.style[prop];layer.style.removeProperty(prop.replace(/[A-Z]/g,c=>'-'+c.toLowerCase()));}
  layer.classList.add('manga-word-v4');motion.append(ink);if(bubble)mountMangaFrame(motion,scene,frame,f);shell.append(motion);layer.replaceChildren(shell);
}
// Images use the same placement and animation wrappers as text, but retain
// their intrinsic aspect ratio and have no text/frame styling.
function imageSource(value){
  if(typeof value!=='string'||!value)return '';
  try{const url=new URL(value,location.href);
    return ((url.origin===location.origin&&['blob:','http:','https:'].includes(url.protocol))||
      (url.origin==='https://scene-studio-api.a-hako.workers.dev'&&/^\/asset\/[a-z0-9_-]+\.(?:png|webp|jpe?g)$/i.test(url.pathname)))?url.href:'';
  }catch{return '';}
}
function renderMangaImage(layer,scene,resident=true){
  const a=scene.mangaImage,t=scene.presentation?.text||{};
  const width=shapeNumber(a.width,100,4,720),ratio=shapeNumber(a.ratio,1,.001,1000);
  layer.classList.add('manga-word-v4','manga-image-layer');
  Object.assign(layer.style,{width:width+'px',height:width/ratio+'px',maxWidth:'none',maxHeight:'none',opacity:String(shapeNumber(t.opacity,1,0,1)),textShadow:'none'});
  layer.style.setProperty('--manga-word-angle',shapeNumber(t.angle,0,-180,180)+'deg');
  const shape=t.mangaShape||{};
  layer.style.setProperty('--manga-word-shape',`scale(${shapeNumber(shape.scaleX,100,25,250)/100},${shapeNumber(shape.scaleY,100,25,250)/100})`);
  const shell=document.createElement('div'),motion=document.createElement('div'),ink=document.createElement('div'),img=document.createElement('img');
  shell.className='manga-word-shell';motion.className='manga-word-motion';ink.className='manga-word-ink';
  img.alt='';img.draggable=false;img.decoding='async';img._mangaImageSource=imageSource(a.src);if(resident&&img._mangaImageSource)img.src=img._mangaImageSource;
  if(['horizontal','vertical','both'].includes(t.flip))img.style.scale=t.flip==='horizontal'?'-1 1':t.flip==='vertical'?'1 -1':'-1 -1';
  img.addEventListener('error',()=>{if(img.hasAttribute('src'))img.style.visibility='hidden';});
  img.addEventListener('load',()=>{img.style.visibility='';});
  ink.append(img);motion.append(ink);shell.append(motion);layer.replaceChildren(shell);
}
// Keep the placement and animation nodes intact while dropping decoded-image
// references on distant pages. Never revoke the shared work asset URL.
export function setMangaImageResidency(layer,resident){
  resident=Boolean(resident);
  if(layer._mangaImagesResident===resident)return;
  layer._mangaImagesResident=resident;
  for(const img of layer.querySelectorAll('.manga-image-layer .manga-word-ink > img')){
    if(resident){if(img._mangaImageSource&&!img.hasAttribute('src')){img.style.visibility='';img.src=img._mangaImageSource;}}
    else if(img.hasAttribute('src'))img.removeAttribute('src');
  }
}
function mangaParticleEntries(scene){return Array.isArray(scene?.mangaParticles)?scene.mangaParticles.filter(item=>item&&typeof item.id==='string'&&item.id&&item.kind).slice(0,8):[];}
function hasMangaContent(s){return !!s?.mangaImage?.src||typeof s?.text==='string'&&Boolean(s.text.trim())||mangaParticleEntries(s).length>0;}
// The original Scene text is layer 0; additional layers have stable IDs.
export function mangaWordEntries(scene){
  if(!scene)return [];
  const extra=Array.isArray(scene.mangaTextLayers)?scene.mangaTextLayers:[];
  const seen=new Set(['primary']);
  const images=Array.isArray(scene.mangaImageLayers)?scene.mangaImageLayers:[];
  return [{id:'primary',scene},...[...extra.slice(0,49),...images.slice(0,30).filter(item=>item?.mangaImage?.src)].filter(item=>{
    if(!item||typeof item.id!=='string'||!item.id||seen.has(item.id))return false;
    seen.add(item.id);return true;
  }).map(item=>({id:item.id,scene:item}))];
}
export function mangaWordKey(scene){return JSON.stringify({layers:mangaWordEntries(scene).map(({id,scene:s})=>[id,s.text,s.type,s.presentation?.text,s.presentation?.frame,s.presentation?.effect,s.presentation?.effectTiming,s.presentation?.typing,s.presentation?.disappear,s.mangaTextPlacement,s.mangaImage,s.mangaSE]),particles:mangaParticleEntries(scene)});}
const particleStops=new WeakMap();
function particleSpec(item){
  const kind=String(item?.kind||'snow');
  const count=Math.round(shapeNumber(item?.count,kind==='rain'?70:kind==='sparkle'?26:kind==='sakura'?28:38,4,260));
  const size=shapeNumber(item?.size,100,20,300)/100;
  const speed=shapeNumber(item?.speed,100,20,300)/100;
  const opacity=shapeNumber(item?.opacity,55,0,100)/100;
  const drift=shapeNumber(item?.drift,kind==='rain'?-35:kind==='sakura'?28:kind==='snow'?10:0,-100,100)/100;
  const delay=Math.round(shapeNumber(item?.delay,0,0,30000));
  return {kind,count,size,speed,opacity,drift,delay,duration:Math.round(shapeNumber(item?.duration,0,0,120000)),src:imageSource(item?.image?.src),rotation:item?.rotation!==false,front:Boolean(item?.front)};
}
function drawStar(ctx,x,y,r,a){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.beginPath();for(let i=0;i<4;i++){ctx.moveTo(-r,0);ctx.lineTo(r,0);ctx.rotate(Math.PI/4);}ctx.stroke();ctx.restore();}
function createParticleParticle(spec,w,h){
  const resetY=()=>Math.random()*h, resetX=()=>Math.random()*w;
  const p={x:resetX(),y:resetY(),seed:Math.random()*Math.PI*2,spin:(Math.random()-.5)*0.06};
  if(spec.kind==='rain'){p.length=(8+Math.random()*16)*spec.size;p.vy=(420+Math.random()*380)*spec.speed;p.vx=spec.drift*220*spec.speed+(Math.random()-.5)*30;}
  else if(spec.kind==='sakura'||spec.kind==='custom'){p.size=(6+Math.random()*10)*spec.size*(spec.kind==='custom'?2:1);p.vy=(22+Math.random()*34)*spec.speed;p.vx=(spec.drift*90)+(Math.random()-.5)*38;p.rot=Math.random()*Math.PI*2;}
  else if(spec.kind==='sparkle'){p.size=(1.5+Math.random()*4.5)*spec.size;p.vy=(4+Math.random()*8)*spec.speed;p.vx=(Math.random()-.5)*8+spec.drift*10;p.phase=Math.random()*Math.PI*2;}
  else {p.size=(1.5+Math.random()*5.5)*spec.size;p.vy=(18+Math.random()*48)*spec.speed;p.vx=(Math.random()-.5)*12+spec.drift*28;p.phase=Math.random()*Math.PI*2;}
  return p;
}
function startParticleHost(host){
  if(particleStops.has(host))return;
  const spec=particleSpec(host._particleSpec||{}),canvas=host.querySelector('canvas');if(!canvas)return;
  const ctx=canvas.getContext('2d');if(!ctx)return;
  const state={spec,raf:0,timer:0,endTimer:0,last:0,started:0,particles:[],w:0,h:0,cancelled:false,finished:false,resizeDirty:true,observer:null};
  let sprite=spec.kind==='custom'&&spec.src?new Image():null;if(sprite)sprite.src=spec.src;
  const resize=()=>{const dpr=Math.max(1,Math.min(2,globalThis.devicePixelRatio||1));const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);if(w===state.w&&h===state.h)return;state.w=w;state.h=h;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0);state.particles=Array.from({length:spec.count},()=>createParticleParticle(spec,w,h));};
  const reset=(p,top=false)=>{p.x=Math.random()*Math.max(1,state.w);p.y=top?(-20-Math.random()*Math.max(40,state.h*.2)):state.h+20+Math.random()*40;if(spec.kind==='rain'){p.length=(8+Math.random()*16)*spec.size;p.vy=(420+Math.random()*380)*spec.speed;p.vx=spec.drift*220*spec.speed+(Math.random()-.5)*30;}else if(spec.kind==='sakura'||spec.kind==='custom'){p.size=(6+Math.random()*10)*spec.size*(spec.kind==='custom'?2:1);p.vy=(22+Math.random()*34)*spec.speed;p.vx=(spec.drift*90)+(Math.random()-.5)*38;p.rot=Math.random()*Math.PI*2;}else if(spec.kind==='sparkle'){p.size=(1.5+Math.random()*4.5)*spec.size;p.vy=(4+Math.random()*8)*spec.speed;p.vx=(Math.random()-.5)*8+spec.drift*10;p.phase=Math.random()*Math.PI*2;}else{p.size=(1.5+Math.random()*5.5)*spec.size;p.vy=(18+Math.random()*48)*spec.speed;p.vx=(Math.random()-.5)*12+spec.drift*28;p.phase=Math.random()*Math.PI*2;}};
  const draw=(now)=>{if(!state.observer||state.resizeDirty){resize();state.resizeDirty=false;}if(!state.w||!state.h)return;const last=state.last||now,dt=Math.min(40,Math.max(8,now-last));state.last=now;ctx.clearRect(0,0,state.w,state.h);ctx.globalCompositeOperation='source-over';for(const p of state.particles){if(spec.kind==='rain'){p.x+=p.vx*dt/1000;p.y+=p.vy*dt/1000;ctx.strokeStyle=`rgba(220,235,255,${0.18+spec.opacity*0.55})`;ctx.lineWidth=Math.max(.8,1.1*spec.size);ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*0.035,p.y-p.length);ctx.stroke();if(p.y-p.length>state.h||p.x<-80||p.x>state.w+80)reset(p,true);}else if(spec.kind==='custom'){p.x+=p.vx*dt/1000+Math.sin(now/1000+p.seed)*.18;p.y+=p.vy*dt/1000;p.rot=(p.rot||0)+p.spin*dt/16;if(sprite?.complete&&sprite.naturalWidth){const scale=p.size/Math.max(sprite.naturalWidth,sprite.naturalHeight),w=sprite.naturalWidth*scale,h=sprite.naturalHeight*scale;ctx.save();ctx.translate(p.x,p.y);if(spec.rotation)ctx.rotate(p.rot);ctx.globalAlpha=spec.opacity;ctx.drawImage(sprite,-w/2,-h/2,w,h);ctx.restore();}if(p.y-p.size>state.h+18||p.x<-80||p.x>state.w+80)reset(p,true);}else if(spec.kind==='sakura'){p.x+=p.vx*dt/1000+Math.sin((now/1000)+p.seed)*.18;p.y+=p.vy*dt/1000;p.rot=(p.rot||0)+p.spin;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot||0);ctx.globalAlpha=Math.min(1,spec.opacity*(0.45+Math.sin(now/700+p.seed)*0.08+0.62));ctx.fillStyle='rgba(255,182,193,0.92)';ctx.beginPath();ctx.ellipse(-p.size*.18,0,p.size*.38,p.size*.22,Math.PI/4,0,Math.PI*2);ctx.ellipse(p.size*.18,0,p.size*.38,p.size*.22,-Math.PI/4,0,Math.PI*2);ctx.fill();ctx.restore();if(p.y-p.size>state.h+18||p.x<-40||p.x>state.w+40)reset(p,true);}else if(spec.kind==='sparkle'){p.x+=p.vx*dt/1000;p.y+=p.vy*dt/1000;const tw=(Math.sin(now/280+p.phase)+1)/2;ctx.strokeStyle=`rgba(255,245,180,${spec.opacity*(0.18+tw*0.82)})`;ctx.lineWidth=1;drawStar(ctx,p.x,p.y,p.size*(0.7+tw*.8),now/900+p.phase);if(p.y-p.size>state.h+12||p.x<-20||p.x>state.w+20)reset(p,true);}else{p.x+=p.vx*dt/1000+Math.sin(now/900+p.phase)*0.12;p.y+=p.vy*dt/1000;ctx.fillStyle=`rgba(255,255,255,${spec.opacity*(0.35+0.25*Math.sin(now/800+p.phase)+0.45)})`;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();if(p.y-p.size>state.h+10||p.x<-20||p.x>state.w+20)reset(p,true);}}
  };
  const finish=()=>{if(state.finished)return;state.finished=true;clearTimeout(state.endTimer);cancelAnimationFrame(state.raf);state.raf=0;state.observer?.disconnect();state.observer=null;
    if(sprite){sprite.removeEventListener?.('load',start);sprite=null;}
    state.particles.length=0;state.w=0;state.h=0;
    // Shrink the backing store, not the CSS box. Safari otherwise retains
    // full-resolution canvas memory for every visited Webtoon page.
    canvas.width=1;canvas.height=1;
  };
  const loop=now=>{if(state.cancelled||state.finished)return;if(!host.isConnected){stopParticleHost(host);return;}if(spec.duration&&now-state.started>=spec.duration){finish();return;}draw(now);state.raf=requestAnimationFrame(loop);};
  const start=()=>{if(state.cancelled||state.finished)return;if(sprite&&!sprite.complete){sprite.addEventListener('load',start,{once:true});return;}if(sprite&&!sprite.naturalWidth){finish();return;}resize();state.resizeDirty=false;if(typeof ResizeObserver==='function'){state.observer=new ResizeObserver(()=>{state.resizeDirty=true;});state.observer.observe(host);}state.last=0;state.started=performance.now();if(spec.duration)state.endTimer=setTimeout(finish,spec.duration);state.raf=requestAnimationFrame(loop);};
  particleStops.set(host,()=>{state.cancelled=true;clearTimeout(state.timer);finish();particleStops.delete(host);});
  if(spec.kind==='custom'&&!sprite)return;
  if(spec.delay>0)state.timer=setTimeout(start,spec.delay);else start();
}
function stopParticleHost(host){particleStops.get(host)?.();}
export function startMangaParticles(layer,scene){for(const host of layer.querySelectorAll('.manga-particle-host')){startParticleHost(host);}}
export function stopMangaParticles(layer){for(const host of layer.querySelectorAll('.manga-particle-host'))stopParticleHost(host);}
function renderMangaParticles(layer,scene){
  const particles=mangaParticleEntries(scene);
  for(const item of particles){const host=document.createElement('div'),canvas=document.createElement('canvas');host.className='manga-particle-host';host.dataset.particleId=item.id;host._particleSpec=item;host._particleScene=scene;Object.assign(host.style,{position:'absolute',inset:'0',pointerEvents:'none',overflow:'hidden',zIndex:item.front?'3':'0'});Object.assign(canvas.style,{position:'absolute',inset:'0',width:'100%',height:'100%'});canvas.width=1;canvas.height=1;host.append(canvas);layer.append(host);}
}
// The reader owns audio; each word owns its cancellable playback lifetime.
let linkedSEStart=null;
const linkedSEStops=new WeakMap();
function cancelLinkedSE(word){linkedSEStops.get(word)?.();linkedSEStops.delete(word);}
export function cancelMangaLinkedSE(layer,onlyWord=null){for(const word of layer.children)if(!onlyWord||word===onlyWord)cancelLinkedSE(word);}
function startLinkedSE(word,scene,delay,exit){
  if(scene.mangaSE?.src)audioDiag("linked.check",{id:word.dataset.wordId,image:!!scene.mangaImage?.src,handler:!!linkedSEStart,delay,exit:exit?.after});
  if(!scene.mangaImage?.src||!scene.mangaSE?.src||!linkedSEStart)return;
  // An exit which precedes the entrance must not trigger an unseen sound.
  if(Number(exit?.after)>0&&Number(exit.after)<=delay){audioDiag("linked.skip.exit");return;}
  const stop=linkedSEStart(scene.mangaSE,delay);if(stop)linkedSEStops.set(word,stop);
}
export function renderMangaWords(layer,scene,show){
  const key=show?mangaWordKey(scene):'';
  if(mangaWordEntries(scene).some(({scene:s})=>s?.mangaSE?.src))audioDiag("words.render",{show,same:layer.dataset.wordsKey===key,children:layer.children.length});
  if(layer.dataset.wordsKey===key)return;
  cancelMangaLinkedSE(layer);stopMangaParticles(layer);
  layer.dataset.wordsKey=key;
  layer.removeAttribute('style');
  layer.replaceChildren();
  const entries=show?mangaWordEntries(scene).filter(({scene:s})=>!!s?.mangaImage?.src||typeof s?.text==='string'&&Boolean(s.text.trim())):[];
  const particles=show?mangaParticleEntries(scene):[];
  layer.hidden=!(entries.length||particles.length);
  if(layer.hidden)return;
  renderMangaParticles(layer,scene);
  for(const {id,scene:s} of entries){
    const word=document.createElement('div');word.className='manga-word';word.dataset.wordId=id;word.style.position='absolute';word.style.zIndex='2';
    if(s.mangaImage)renderMangaImage(word,s,layer._mangaImagesResident!==false);else renderMangaWord(word,s,true);layer.append(word);fitMangaWordFrame(word);
  }
}
const mangaEntranceNames={"auto": "spAutoFadeRise13", "fade": "spOriginalFade", "pop": "spOriginalPop", "blur": "spOriginalBlur", "whisper": "spOriginalWhisperEnter", "loud": "spOriginalLoud", "pulse": "spOriginalPulse", "shake": "spOriginalShake", "tilt": "spOriginalTiltEnter", "slow": "spOriginalSlow", "slam": "spFxSlamV2", "burst": "spFxBurstV2", "glitchHit": "spFxGlitchHitV2", "glitchHitRight": "spFxGlitchHitRightV2", "rush": "spFxRushV2", "impact": "spFxImpactAhako", "scream": "spFxScreamAhako", "stretch": "spFxStretchAhako", "murmur": "spFxMurmurAhako", "flash": "spFxFlashAhako", "break": "spFxBreakAhako", "bounce": "spFxBounceAhako", "fadeRise": "spAutoFadeRise13", "softRise": "spAutoSoftRise13", "settle": "spAutoSettle13", "whisperIn": "spAutoWhisper13", "emphasis": "spAutoEmphasis13"};
const effectNumber=(value,fallback,min,max)=>Number.isFinite(Number(value))&&value!==null&&value!==''?Math.max(min,Math.min(max,Number(value))):fallback;
function resetMangaWordEffects(layer,onlyWord=null){
  cancelMangaLinkedSE(layer,onlyWord);
  if(!onlyWord)stopMangaParticles(layer);
  for(const word of layer.children){
    if(!word.classList?.contains('manga-word'))continue;
    if(onlyWord&&word!==onlyWord)continue;
    const shell=word.querySelector('.manga-word-shell'),motion=word.querySelector('.manga-word-motion'),ink=word.querySelector('.manga-word-ink');
    if(!shell||!motion||!ink)continue;
    for(const node of [shell,motion,ink]){node.style.animation='';node.style.translate='';node.getAnimations?.().forEach(a=>a.cancel());}
    if(ink.querySelector('.manga-typing-glyph'))ink.textContent=word._mangaText;
  }
}
// Shared exit geometry: page-wide playback and viewport-triggered Webtoon use
// the same frame and distance calculations, with different clock origins.
function mangaWordExitAnimation(layer,scene,word,exit,after){
  const shell=word.querySelector('.manga-word-shell');
  const pageFixed=scene.mangaTextPlacement?.mode==='page';
  const fade=effectNumber(exit.fade,700,100,4000);
  const vectors={top:[0,-1],bottom:[0,1],left:[-1,0],right:[1,0],'top-left':[-1,-1],'top-right':[1,-1],'bottom-left':[-1,1],'bottom-right':[1,1]};
  const v=vectors[String(exit.motion||'').replace(/^up/,'top').replace(/^down/,'bottom')]||[0,0];
  shell.style.setProperty('--manga-exit-x',pageFixed?`calc(${v[0]} * var(--manga-exit-distance-x,108px))`:`${v[0]*Math.max(60,Math.min(240,layer.clientWidth*.3))}px`);
  shell.style.setProperty('--manga-exit-y',pageFixed?`calc(${v[1]} * var(--manga-exit-distance-y,100px))`:`${v[1]*Math.max(60,Math.min(240,layer.clientHeight*.2))}px`);
  const name=exit.motion==='shatter'?'spDisappearShatter':exit.motion==='explode'?'spDisappearExplode':'mangaExit';
  return `${name} ${fade}ms ease-out ${after}ms forwards`;
}
export function exitWebtoonWord(layer,scene,word,exit){
  cancelLinkedSE(word);
  const shell=word.querySelector('.manga-word-shell');if(!shell)return;
  // Remove a not-yet-started local exit, but retain the entrance wait so
  // a delayed layer cannot flash into view when the page-wide exit fires.
  const animations=shell.style.animation.split(/,(?![^()]*\))/).map(x=>x.trim()).filter(x=>x.includes('mangaWait'));
  animations.push(mangaWordExitAnimation(layer,scene,word,exit,0));
  shell.style.animation=animations.join(', ');
}
export function playMangaWords(layer,scene,onlyWord=null){
  audioDiag("words.play",{hidden:layer.hidden,children:layer.children.length,only:onlyWord?.dataset.wordId,linked:mangaWordEntries(scene).filter(({scene:s})=>s?.mangaSE?.src).map(x=>x.id)});
  resetMangaWordEffects(layer,onlyWord);
  if(layer.hidden)return;
  if(!onlyWord)startMangaParticles(layer,scene);
  const reduced=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  const entries=new Map(mangaWordEntries(scene).map(({id,scene:s})=>[id,s]));
  const visible=[...layer.children].map(word=>({word,s:entries.get(word.dataset.wordId)})).filter(x=>x.s&&(!onlyWord||x.word===onlyWord));
  audioDiag("words.matched",{ids:visible.map(x=>x.word.dataset.wordId)});
  const globalExit=onlyWord?null:visible.map(({s})=>s.presentation?.disappear).filter(d=>d?.scope==='visible'&&Number(d.after)>0).sort((a,b)=>Number(a.after)-Number(b.after))[0];
  const vectors={top:[0,-1],bottom:[0,1],left:[-1,0],right:[1,0],'top-left':[-1,-1],'top-right':[1,-1],'bottom-left':[-1,1],'bottom-right':[1,1]};
  for(const {word,s} of visible){
    const p=s.presentation||{},t=p.text||{},timing=p.effectTiming||{},shell=word.querySelector('.manga-word-shell'),motion=word.querySelector('.manga-word-motion'),ink=word.querySelector('.manga-word-ink');
    const duration=effectNumber(timing.duration,.8,.08,6)*1000,delay=effectNumber(timing.delay,0,0,30)*1000;
    const pageFixed=s.mangaTextPlacement?.mode==='page';
    const frameSync=p.frame?.motion==='sync',target=frameSync?motion:ink;
    const effect=p.effect||'none',typing=!s.mangaImage&&(p.typing?.enabled||effect==='typewriter');
    const wait=delay>0?`mangaWait 1ms step-end ${delay}ms backwards`:'';
    const own=onlyWord&&p.disappear?.scope==='visible'?null:p.disappear,exit=Number(own?.after)>0&&(!globalExit||Number(own.after)<=Number(globalExit.after))?own:globalExit;
    startLinkedSE(word,s,delay,exit);
    if(reduced)continue;
    const animations=wait?[wait]:[];
    if(exit){
      animations.push(mangaWordExitAnimation(layer,s,word,exit,effectNumber(exit.after,0,0,120000)));
    }
    shell.style.animation=animations.join(', ');
    const vector=vectors[t.entryDirection];
    let directional='';
    if(vector&&pageFixed){
      target.style.setProperty('--manga-entry-x',`calc(${vector[0]} * var(--manga-entry-distance-x,100.8px))`);
      target.style.setProperty('--manga-entry-y',`calc(${vector[1]} * var(--manga-entry-distance-y,90px))`);
      directional=`mangaPageEnterDirection ${duration}ms cubic-bezier(.18,.72,.24,1) ${delay}ms backwards`;
      target.style.animation=directional;
    }else if(vector&&target.animate){const dx=vector[0]*Math.max(48,Math.min(240,layer.clientWidth*.28)),dy=vector[1]*Math.max(48,Math.min(240,layer.clientHeight*.18));target.animate([{translate:`${dx}px ${dy}px`},{translate:'0px 0px'}],{duration,delay,fill:'backwards',easing:'cubic-bezier(.18,.72,.24,1)'});}
    if(typing){
      const chars=Array.from(word._mangaText||'');if(chars.length>2000)continue;
      const speed=effectNumber(p.typing?.speed,55,10,250),frag=document.createDocumentFragment();
      for(let i=0;i<chars.length;i++){
        const span=document.createElement('span');span.className='manga-typing-glyph';span.textContent=chars[i];span.style.animation=`mangaGlyph 1ms step-end ${delay+(i+1)*speed}ms backwards`;
        if(p.typing?.cursor!==false&&chars[i]!=='\n'){const cursor=document.createElement('span');cursor.className='manga-typing-cursor';cursor.setAttribute('aria-hidden','true');cursor.textContent='▍';cursor.style.animation=`mangaCursor ${speed}ms step-end ${delay+i*speed}ms`;span.append(cursor);}
        frag.append(span);
      }
      ink.replaceChildren(frag);
    }else if(Object.hasOwn(mangaEntranceNames,effect)){
      let name=effect==='stretch'&&t.writingMode==='vertical-rl'?'spFxStretchVerticalAhako':mangaEntranceNames[effect];
      if(pageFixed&&['slam','glitchHit','glitchHitRight','rush'].includes(effect))name+='MangaPage';
      const easing=effect.startsWith('glitchHit')?'steps(8,end)':'cubic-bezier(.18,.82,.2,1)';
      target.style.animation=[directional,`${name} ${duration}ms ${easing} ${delay}ms backwards`].filter(Boolean).join(', ');
      // The synchronized frame follows the same effect, while placement never moves.
    }
  }
}
export function stopMangaWords(layer){stopMangaParticles(layer);resetMangaWordEffects(layer);}

// Scene audio follows the committed page; camera-node music starts once and persists.
export function pageEffects(layer,soundButton){
  installAudioDiag();
  let scenes=[], index=-1, inside=false, visible=false, muted=false, ending=false, endingCommands=[];
  const tracks=new Map(), effects=new Set(), retiring=new Set();
  const fired=new Set(), started=new Set();
  let routePosition=-1,lastTextKey="",editor=false,webtoonMode=false;
  const linkedEffects=new Set();
  function valid(src){
    try{const url=new URL(src,location.href);
      return (url.origin===location.origin && ['blob:','http:','https:'].includes(url.protocol)) ||
        (url.origin==='https://scene-studio-api.a-hako.workers.dev' && url.pathname.startsWith('/asset/'));
    }catch{return false;}
  }
  function stop(item){if(item.stopped)return;if(item.diveSE)audioDiag('dive.se.release',{page:index+1,scope:item.cmd.mangaScope,node:item.cmd.mangaNode,pending:!!item.delayTimer});item.stopped=true;clearTimeout(item.delayTimer);cancelAnimationFrame(item.fade);item.audio.onended=null;item.onFailure=null;item.audio.pause();item.audio.removeAttribute('src');item.audio.load();retiring.delete(item);effects.delete(item);}
  function ramp(item,to,seconds,done){
    cancelAnimationFrame(item.fade);
    const from=item.audio.volume,start=performance.now();
    const step=now=>{
      const t=seconds>0?Math.max(0,Math.min(1,(now-start)/(seconds*1000))):1;
      item.audio.volume=from+(to-from)*t;
      if(t<1)item.fade=requestAnimationFrame(step);else done?.();
    };step(start);
  }
  let localContext;
  // Decoded PCM size, not compressed file size, determines cache residency.
  const buffers=new Map(),linkedBuffers=new Map(),inflight=new Map();
  const cacheBudgets=new Map([[buffers,32*1024*1024],[linkedBuffers,8*1024*1024]]);
  function trimBuffers(cache,limit){
    let bytes=0;for(const entry of cache.values())bytes+=entry.bytes;
    while(cache.size>limit||bytes>cacheBudgets.get(cache)){
      const [key,entry]=cache.entries().next().value;cache.delete(key);bytes-=entry.bytes;
    }
  }
  function loadBuffer(src,ctx,cache=buffers,limit=2){
    const hit=cache.get(src);
    if(hit&&hit.ctx===ctx){cache.delete(src);cache.set(src,hit);return hit.promise;}
    const other=(cache===buffers?linkedBuffers:buffers).get(src);
    let pending=inflight.get(ctx);if(!pending){pending=new Map();inflight.set(ctx,pending);}
    let result=other?.ctx===ctx?other.promise:pending.get(src);
    if(!result){
      result=fetch(src).then(r=>{if(!r.ok)throw Error('audio fetch');return r.arrayBuffer();}).then(b=>ctx.decodeAudioData(b));
      pending.set(src,result);
      const done=()=>{if(pending.get(src)===result)pending.delete(src);if(!pending.size&&inflight.get(ctx)===pending)inflight.delete(ctx);};
      result.then(done,done);
    }
    const entry={ctx,promise:result,bytes:0};cache.delete(src);cache.set(src,entry);trimBuffers(cache,limit);
    result.then(buffer=>{if(cache.get(src)!==entry)return;entry.bytes=buffer.length*buffer.numberOfChannels*4;trimBuffers(cache,limit);},()=>{if(cache.get(src)===entry)cache.delete(src);});
    return result;
  }
  function warmMusic(){if(iosDevice&&!editor&&parentBankBridge?.getMusicBank)return;const ctx=context();if(!ctx||!visible)return;for(const c of scenes[index]?.audio||[])if(['bgm','ambient'].includes(c.channel)&&c.action!=='stop'&&c.src&&valid(c.src))loadBuffer(c.src,ctx).catch(()=>{});}
  // Keep short synchronized sounds separate from the two-track music cache.
  function warmLinked(){
    if(bankPreloadEnabled()){scheduleBankWarm();if(iosBank.ready||iosBank.pending)return;}
    const ctx=context();if(!ctx||!visible)return;
    const srcs=new Set();
    for(const i of webtoonMode?[index,index+1,index-1]:[index,index+1]){
      for(const item of scenes[i]?.mangaImageLayers||[]){const src=item?.mangaSE?.src;if(src&&valid(src))srcs.add(src);if(srcs.size>=4)break;}
      if(srcs.size>=4)break;
    }
    for(const src of srcs)loadBuffer(src,ctx,linkedBuffers,4).catch(()=>{});
  }
  function context(unlock=false){
    try{const bridge=parent.AhakoMangaBridge;if(bridge){return unlock?bridge.unlockAudio():bridge.getAudioContext();}}catch{}
    if(unlock){try{const C=window.AudioContext||window.webkitAudioContext;if(C){localContext ||= new C();if(localContext.state!=='running')localContext.resume().catch(()=>{});}}catch{}}
    return localContext;
  }
  let probeSpec=null,probeBuffer=null,probeContext=null,probeAudio=null,probeNode=null,reuseAudio=null,reuseSrc=null;

  const localBank={media:null,ready:false,pending:false,busy:false,generation:0};
  let parentBankBridge=null;try{if(parent!==window&&parent.AhakoMangaBridge?.getMangaBank)parentBankBridge=parent.AhakoMangaBridge;}catch{}
  const iosBank=parentBankBridge?.getMangaBank()||localBank;
  let parentLogCount=0;function syncParentBank(){if(!parentBankBridge)return;const rows=parentBankBridge.getMangaBankHistory();for(const r of rows.slice(parentLogCount))audioDiag(r.name,r.data);parentLogCount=rows.length;}
  const iosDevice=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  let recoveryLease=null;
  function attachRecovery(){
    if(recoveryLease||!iosDevice||editor)return recoveryLease;
    try{
      recoveryLease=parent.AhakoAudioRecovery?.register('manga',{
        active:()=>visible&&!ending&&!muted&&!editor,
        context:()=>context(),
        persistent:()=>[...tracks].flatMap(([channel,item])=>{
          const audio=item.audio.mediaElement||(item.audio instanceof Audio?item.audio:null);
          if(!audio||item.stopped||item.blocked||item.audio.isSeekPending?.()||item.targetVolume===0)return [];
          return [{channel,audio,valid:()=>visible&&!ending&&!muted&&tracks.get(channel)===item&&!item.stopped&&!item.blocked&&!item.audio.isSeekPending?.()&&item.targetVolume!==0}];
        }),
        playing:()=>[...(iosBank.slots||[iosBank]),...(parentBankBridge?.getMusicBank?.()?.slots||[])].some(s=>s.busy&&s.media&&!s.media.paused&&!s.media.muted)
      })||null;
    }catch{}
    return recoveryLease;
  }
  function detachRecovery(){recoveryLease?.dispose();recoveryLease=null;}
  function clearBank(force=false){if(parentBankBridge){if(force)parentBankBridge.resetMangaBank();return;}iosBank.generation++;const a=iosBank.media;iosBank.media=null;iosBank.ready=false;iosBank.pending=false;iosBank.busy=false;if(a){a.onended=null;a.pause();a.removeAttribute('src');a.load();}}
  function prepareBank(reason="manual"){
    if(parentBankBridge){parentBankBridge.prepareMangaBank(reason);syncParentBank();return;}
    if(iosBank.ready||iosBank.pending){audioDiag('bank.status',{ready:iosBank.ready,pending:iosBank.pending});return;}
    const a=new Audio();const token=++iosBank.generation;iosBank.media=a;iosBank.pending=true;a.preload='auto';a.muted=false;a.volume=1;
    a.src='data:audio/wav;base64,UklGRsQPAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YaAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA';observeProbe(a,'bank');
    audioDiag('bank.prepare',{activation:navigator.userActivation?.isActive,ios:iosDevice,reason});
    a.play().then(()=>{if(token!==iosBank.generation)return;a.pause();iosBank.pending=false;iosBank.ready=true;audioDiag('bank.ready');if(reason!=='manual'&&soundButton.textContent==='♪!'&&![...tracks.values(),...effects].some(i=>i.blocked)){soundButton.textContent=muted?'音 OFF':'♪';soundButton.setAttribute('aria-label','音の切り替え');}}).catch(e=>{if(token!==iosBank.generation)return;clearBank();audioDiag('bank.reject',{name:e.name,message:e.message});});
  }
  function autoBank(reason){
    if(!iosDevice||editor||diagMode!=='auto'||muted||iosBank.ready||iosBank.pending||navigator.userActivation?.isActive===false)return;
    if(!scenes.some(s=>s?.mangaImageLayers?.some(a=>a.mangaSE?.src&&valid(a.mangaSE.src))||s?.audio?.some(c=>['se','oneshot'].includes(c.channel)&&['dive','node'].includes(c.mangaScope)&&c.action!=='stop'&&c.src&&valid(c.src))))return;
    prepareBank(reason);
  }
  // One shared four-slot SE pool: never reserve or play media during preloading.
  // The cover may prepare a target page before body visibility; Dive prepares
  // upcoming unfired cues and delayed cues. BGM has its own separate pool.
  let bankWarmTimer=0,bankWarmRetries=0,coverPage=-1,coverAlternate=-1,initialSEUntil=0;
  const bankWarmRanks=new Map();
  function bankPreloadEnabled(){return iosDevice&&!editor&&(diagMode==='auto'||diagMode==='bank');}
  function bankSource(src){try{return new URL(src,document.baseURI).href;}catch{return src;}}
  function canWarmBank(){return bankPreloadEnabled()&&!ending&&(visible||coverPage>=0);}
  function cancelBankWarm(){clearTimeout(bankWarmTimer);bankWarmTimer=0;bankWarmRetries=0;bankWarmRanks.clear();}
  function scheduleBankWarm(reset=true){
    if(reset)bankWarmRetries=0;
    if(bankWarmTimer||!canWarmBank())return;
    bankWarmTimer=setTimeout(()=>{bankWarmTimer=0;warmBankMedia();},0);
  }
  function prepareBankPage(n,alternate=-1){
    if(visible||ending||!Number.isInteger(n)||!scenes[n]||!bankPreloadEnabled())return;
    coverPage=n;coverAlternate=Number.isInteger(alternate)&&scenes[alternate]&&alternate!==n?alternate:-1;
    cancelBankWarm();
    audioDiag('bank.cover.prepare',{page:n+1,alternate:coverAlternate>=0?coverAlternate+1:null,ready:iosBank.ready,pending:iosBank.pending});
    warmBankMedia();
  }
  function routeSEs(i){
    return (scenes[i]?.audio||[]).filter(c=>['se','oneshot'].includes(c.channel)&&c.action!=='stop'&&c.src&&valid(c.src)&&(c.mangaScope==='dive'||c.mangaScope==='node'&&Number.isInteger(c.mangaNode))).sort((a,b)=>(a.mangaScope==='dive'?-1:a.mangaNode)-(b.mangaScope==='dive'?-1:b.mangaNode)||(Number(a.delay)||0)-(Number(b.delay)||0));
  }
  function warmBankMedia(){
    if(!canWarmBank())return;
    const slots=(iosBank.slots||[iosBank]).filter(s=>s.ready&&s.media);
    // Poll only during authorization; finite so a closed work cannot leave
    // an indefinite background task. New gestures can schedule another pass.
    if(iosBank.pending&&bankWarmRetries++<40&&!bankWarmTimer)bankWarmTimer=setTimeout(()=>{bankWarmTimer=0;warmBankMedia();},50);
    if(!slots.length)return;
    const idle=slots.filter(s=>!s.busy&&s.media.paused);
    const phase=!visible?'cover':inside?'dive':'page',at=visible?index:coverPage;
    const limit=inside?idle.length:slots.length,desired=[];
    if(!limit)return;
    const offer=(sources)=>{
      const counts=new Map();
      for(const c of sources){
        if(!c.src||!valid(c.src))continue;
        const src=bankSource(c.src),count=(counts.get(src)||0)+1;counts.set(src,count);
        if(desired.filter(x=>x.src===src).length<count&&desired.length<limit)desired.push({...c,src});
        if(desired.length>=limit)break;
      }
    };
    const imageCues=i=>(scenes[i]?.mangaImageLayers||[]).map(x=>({src:x?.mangaSE?.src,kind:'image',page:i+1}));
    const diveCue=(c,i)=>({src:c.src,kind:c.mangaScope==='dive'?'entry':'node',page:i+1,node:c.mangaNode});
    if(inside){
      // Already-triggered delayed cues are still upcoming. Busy slots do not
      // satisfy future requests during Dive, even if their source is identical.
      const pending=[...effects].filter(e=>e.diveSE&&e.delayTimer&&!e.stopped).sort((a,b)=>a.dueAt-b.dueAt).map(e=>diveCue(e.cmd,at));
      const upcoming=routeSEs(at).filter(c=>c.mangaScope==='node'&&!fired.has(c)).map(c=>diveCue(c,at));
      offer([...pending,...upcoming]);
    }else{
      // Keep current-page image precedence. On a cover also consider the
      // alternate entry (restart/resume); never preload the entire book.
      const pages=[...new Set([at,...(!visible&&coverAlternate>=0?[coverAlternate]:[]),at+1,at+2,at-1])].filter(i=>i>=0&&i<scenes.length);
      for(const i of pages){
        offer(imageCues(i));
        offer(routeSEs(i).map(c=>diveCue(c,i)));
        if(desired.length>=limit)break;
      }
    }
    const remaining=desired.map((c,rank)=>({...c,rank}));
    bankWarmRanks.clear();
    // Outside Dive, an active image SE already occupies one requested copy.
    // Do not count active media as satisfying an upcoming Dive request.
    if(!inside)for(const slot of slots.filter(s=>s.busy)){
      const i=remaining.findIndex(c=>c.src===slot.media.src&&c.kind==='image');if(i>=0)remaining.splice(i,1);
    }
    // If unrelated active slots reduce capacity, keep the earliest requests
    // rather than preserving lower-priority matching media at their expense.
    remaining.splice(idle.length);
    const free=[];
    for(const slot of idle){
      const i=remaining.findIndex(c=>c.src===slot.media.src);
      if(i>=0){const [c]=remaining.splice(i,1);bankWarmRanks.set(slot,c.rank);}
      else free.push(slot);
    }
    for(const c of remaining){
      const slot=free.shift();if(!slot||slot.busy)break;const a=slot.media;
      try{a.preload='auto';a.src=c.src;a.load();bankWarmRanks.set(slot,c.rank);audioDiag('bank.preload',{slot:slot.id??0,page:at+1,phase,kind:c.kind,targetPage:c.page,node:c.node,readyState:a.readyState});}
      catch(e){audioDiag('bank.preloadError',{slot:slot.id??0,name:e?.name});}
    }
  }
  function bankAudio(src,diveCmd=null){
    syncParentBank();
    const slots=iosBank.slots||[iosBank];
    const available=slots.filter(s=>s.ready&&s.media&&!s.busy);
    src=bankSource(src);
    const slot=available.find(s=>s.media.src===src&&s.media.readyState>=3)||available.find(s=>s.media.src===src)||available.slice().sort((a,b)=>(bankWarmRanks.get(b)??Infinity)-(bankWarmRanks.get(a)??Infinity))[0];
    if(!slot){audioDiag('bank.unavailable',{ready:iosBank.ready,busy:iosBank.busy});return null;}
    const a=slot.media;const hit=a.src===src,readyState=a.readyState,acquiredAt=performance.now();slot.busy=true;iosBank.busy=!slots.some(s=>s.ready&&!s.busy);let released=false;bankWarmRanks.delete(slot);a.pause();if(a.src!==src)a.src=src;if(!diveCmd&&(!hit||a.readyState<3||a.ended||a.seeking||Math.abs(a.currentTime)>.005)){try{a.currentTime=0;}catch{}}
    const detail=()=>({slot:slot.id??0,owner:parentBankBridge?'parent':'iframe',active:slots.filter(s=>s.busy).length});
    audioDiag('bank.acquire',{...detail(),activation:navigator.userActivation?.isActive,preloadHit:hit,readyState});
    if(diveCmd){
      const target=Math.max(0,Number(diveCmd.startAt)||0);
      const info=()=>({...detail(),scope:diveCmd.mangaScope,node:diveCmd.mangaNode,page:index+1});
      let cancelWait=null,waitPromise=null;
      const rawPlay=()=>a.play().then(()=>{if(!released)audioDiag('dive.se.bankPlaying',{...info(),preloadHit:hit,readyState:a.readyState,latencyMs:Math.round(performance.now()-acquiredAt)});});
      const playAtStart=()=>{
        if(released)return Promise.reject(new DOMException('Released SE','AbortError'));
        if(waitPromise)return waitPromise;
        // A new source at zero needs no synthetic seek; let native media load.
        const needSeek=()=>Math.abs((Number(a.currentTime)||0)-target)>.005||a.ended;
        if(!a.seeking&&!needSeek())return rawPlay();
        waitPromise=new Promise((resolve,reject)=>{
          let done=false,requested=false,timer=0;
          const cleanup=()=>{clearTimeout(timer);for(const e of ['loadedmetadata','seeked','canplay'])a.removeEventListener(e,check);cancelWait=null;};
          const finish=(reason)=>{if(done)return;done=true;cleanup();if(released){reject(new DOMException('Released SE','AbortError'));return;}audioDiag('dive.se.seekReady',{...info(),reason,time:a.currentTime,seeking:a.seeking});try{resolve(rawPlay());}catch(e){reject(e);}};
          const check=()=>{if(done||released||a.seeking)return;if(!requested&&needSeek()&&a.readyState>=1){requested=true;try{a.currentTime=target;}catch(e){audioDiag('dive.se.seekError',{...info(),name:e?.name});}if(a.seeking)return;}if(!needSeek()||requested)finish('ready');};
          cancelWait=()=>{if(done)return;done=true;cleanup();reject(new DOMException('Cancelled SE','AbortError'));};
          for(const e of ['loadedmetadata','seeked','canplay'])a.addEventListener(e,check);
          timer=setTimeout(()=>finish('timeout-fallback'),300);
          audioDiag('dive.se.seekWait',{...info(),target,time:a.currentTime,readyState:a.readyState});check();
        });
        return waitPromise.finally(()=>{waitPromise=null;});
      };
      return {handlesStartOffset:true,get volume(){return a.volume;},set volume(v){if(!released)a.volume=v;},get muted(){return a.muted;},set muted(v){if(!released)a.muted=v;},get loop(){return a.loop;},set loop(v){if(!released)a.loop=v;},get onended(){return a.onended;},set onended(v){if(!released)a.onended=v;},get currentTime(){return a.currentTime;},set currentTime(v){if(!released)a.currentTime=v;},play:playAtStart,pause(){if(!released){cancelWait?.();a.pause();}},invalidate(){if(!released){slot.ready=false;iosBank.ready=slots.some(s=>s.ready);audioDiag('dive.se.permissionLost',info());}},removeAttribute(){if(released)return;released=true;cancelWait?.();a.onended=null;a.pause();slot.busy=false;iosBank.busy=iosBank.ready&&!slots.some(s=>s.ready&&!s.busy);audioDiag('bank.release',detail());scheduleBankWarm();},load(){}};
    }
    return {get volume(){return a.volume;},set volume(v){if(!released)a.volume=v;},get muted(){return a.muted;},set muted(v){if(!released)a.muted=v;},get loop(){return a.loop;},set loop(v){if(!released)a.loop=v;},get onended(){return a.onended;},set onended(v){if(!released)a.onended=v;},get currentTime(){return a.currentTime;},set currentTime(v){if(!released)a.currentTime=v;},play(){return a.play().then(()=>{if(!released)audioDiag('bank.playing',{...detail(),time:a.currentTime,paused:a.paused,preloadHit:hit,readyState,latencyMs:Math.round(performance.now()-acquiredAt)});});},pause(){if(!released)a.pause();},removeAttribute(){if(released)return;released=true;a.onended=null;a.pause();slot.busy=false;iosBank.busy=iosBank.ready&&!slots.some(s=>s.ready&&!s.busy);audioDiag('bank.release',detail());scheduleBankWarm();},load(){}};
  }
  // Automatic iOS Dive BGM: prepared playback (D) or seek-wait (B).
  // Only the current page's Dive-triggered BGM uses the hybrid route.
  let divePrepared=null;
  const diveBgm=c=>c?.channel==='bgm'&&['start','play'].includes(c.action)&&['dive','dive-continue'].includes(c.mangaScope)&&!!c.src&&valid(c.src);
  const startOffset=c=>Math.max(0,Number(c.startAt)||0);
  const nearStart=(a,target)=>Number.isFinite(a.currentTime)&&Math.abs(a.currentTime-target)<=.05;
  const musicState=a=>({time:a.currentTime,paused:a.paused,readyState:a.readyState,seeking:a.seeking});
  function clearDivePrepared(reason){
    const p=divePrepared;if(!p)return;divePrepared=null;
    for(const [event,fn] of p.listeners)p.a.removeEventListener(event,fn);
    audioDiag('dive.prep.clear',{reason,page:p.page+1,slot:p.slot.id,ready:p.ready});
  }
  function preparationReady(p){
    return !!p&&p.slot.ready&&!p.slot.busy&&p.a.paused&&p.a.src===p.src&&p.a.readyState>=3&&!p.a.seeking&&nearStart(p.a,p.target);
  }
  function warmDiveMusic(){
    if(!iosDevice||editor||!visible||inside||ending)return;
    // Follow the current page's BGM command order; a later stop or normal
    // start supersedes a Dive candidate. Unreached node commands are ignored.
    let cmd=null;
    for(const c of scenes[index]?.audio||[]){
      if(c.channel!=='bgm')continue;
      if(c.action==='stop'){cmd=null;continue;}
      if(!['start','play'].includes(c.action)||c.mangaScope==='node'&&!started.has(c))continue;
      cmd=diveBgm(c)&&!(c.mangaScope==='dive-continue'&&started.has(c))?c:null;
    }
    if(!cmd||tracks.get('bgm')?.cmd===cmd){clearDivePrepared('no-new-dive-bgm');return;}
    const pool=parentBankBridge?.getMusicBank?.(),src=bankSource(cmd.src),target=startOffset(cmd);
    if(divePrepared?.cmd===cmd&&divePrepared.page===index&&divePrepared.src===src&&divePrepared.target===target&&pool?.slots.includes(divePrepared.slot)&&divePrepared.slot.ready&&!divePrepared.slot.busy&&divePrepared.a.paused&&divePrepared.a.src===src&&!divePrepared.a.error)return;
    clearDivePrepared('replace');
    const free=pool?.slots.filter(s=>s.ready&&!s.busy)||[];
    const slot=free.find(s=>s.media.src===src)||free[0];
    if(!slot){audioDiag('dive.prep.skip',{reason:'no-ready-slot',page:index+1});return;}
    const a=slot.media;
    const p={cmd,page:index,slot,a,src,target,ready:false,requested:false,listeners:[]};divePrepared=p;
    const check=()=>{
      if(divePrepared!==p||p.slot.busy||a.src!==src||!a.paused)return;
      if(a.readyState>=1&&!p.requested&&!nearStart(a,target)&&!a.seeking){
        p.requested=true;try{a.currentTime=target;}catch(e){p.requested=false;audioDiag('dive.prep.seekError',{name:e?.name});}
      }
      if(!p.ready&&preparationReady(p)){p.ready=true;audioDiag('dive.prep.ready',{page:p.page+1,slot:slot.id,target,...musicState(a)});}
    };
    for(const event of ['loadedmetadata','loadeddata','canplay','seeked','error']){
      const fn=()=>{if(event==='error')audioDiag('dive.prep.error',{page:index+1,slot:slot.id,error:a.error?.code});else check();};
      a.addEventListener(event,fn);p.listeners.push([event,fn]);
    }
    audioDiag('dive.prep.begin',{page:index+1,slot:slot.id,target,sameSource:a.src===src,...musicState(a)});
    // Never start playback or reserve a slot here. Only load/seek an idle
    // authorized media element; normal page BGM always takes precedence.
    try{a.preload='auto';if(a.src!==src)a.src=src;check();}catch(e){audioDiag('dive.prep.error',{name:e?.name});clearDivePrepared('error');}
  }
  function musicBankAudio(cmd){
    const pool=parentBankBridge?.getMusicBank?.();if(!pool)return null;
    const src=bankSource(cmd.src),available=pool.slots.filter(s=>s.ready&&!s.busy);
    const diagnostic=inside&&visible&&!ending&&!editor&&diveBgm(cmd)&&(scenes[index]?.audio||[]).includes(cmd);
    const requestedMode=diagnostic?'hybrid':'A';
    let effectiveMode=diagnostic?'B':'A',preparedHit=false,preparedAdopted=false;
    let slot=available.find(s=>s.media.src===src)||available[0];
    if(diagnostic){
      const p=divePrepared;
      const match=p?.cmd===cmd&&p.page===index&&p.src===src&&p.target===startOffset(cmd)&&available.includes(p.slot)&&p.a.paused&&p.a.src===src&&!p.a.error;
      if(match){
        slot=p.slot;preparedAdopted=true;
        preparedHit=preparationReady(p);
        if(preparedHit)effectiveMode='D';
      }
      if(!preparedHit)audioDiag('dive.prep.miss',{page:index+1,reason:match?'preparation-in-progress':p?'mismatch':'not-prepared',state:p?musicState(p.a):null,preparedAdopted});
    }
    if(divePrepared)clearDivePrepared(preparedAdopted?'consumed':'music-acquire');
    if(!slot){if(diagnostic)audioDiag('dive.prep.fallback',{mode:requestedMode,reason:'no-ready-slot'});return null;}
    const a=slot.media,before={sameSource:a.src===src,...musicState(a)};
    slot.busy=true;let released=false;const t=performance.now();
    if(!preparedAdopted){
      a.pause();if(a.src!==src)a.src=src;
      // Preserve normal page BGM exactly. For Dive fallback, only set a
      // necessary offset and let playAfterSeek finish an outstanding seek.
      try{
        if(!diagnostic)a.currentTime=0;
        else if(a.readyState>=1&&!a.seeking&&!nearStart(a,startOffset(cmd)))a.currentTime=startOffset(cmd);
      }catch{}
    }
    if(diagnostic)audioDiag('dive.prep.route',{page:index+1,requestedMode,effectiveMode,slot:slot.id,preparedHit,preparedAdopted,before,after:musicState(a)});

    const detail=()=>({slot:slot.id,channel:cmd.channel,scope:cmd.mangaScope,time:a.currentTime,paused:a.paused,readyState:a.readyState,volume:a.volume,muted:a.muted});
    const listeners=[];for(const event of ['playing','waiting','stalled','error','ended',...(diagnostic?['seeking','seeked','loadedmetadata','canplay']:[])]){
      const fn=()=>audioDiag('music.media.'+event,{...detail(),seeking:a.seeking,error:a.error?.code});a.addEventListener(event,fn);listeners.push([event,fn]);
    }
    audioDiag('music.acquire',{...detail(),before,seeking:a.seeking,preparedHit});
    let waitCancel=null,waitPromise=null,clockTimer=0;
    const rawPlay=()=>{
      if(released)return Promise.reject(new DOMException('Music released','AbortError'));
      if(diagnostic)audioDiag('dive.prep.play',{page:index+1,requestedMode,effectiveMode,slot:slot.id,...musicState(a)});
      return a.play().then(()=>{if(!released){audioDiag('music.playing',{...detail(),latencyMs:Math.round(performance.now()-t)});clearTimeout(clockTimer);clockTimer=setTimeout(()=>{if(!released)audioDiag('music.clock',detail());},1000);}});
    };
    const playAfterSeek=()=>{
      if(waitPromise)return waitPromise;
      const target=startOffset(cmd),ready=()=>a.readyState>=1&&!a.seeking&&nearStart(a,target);
      if(ready()){audioDiag('dive.prep.seekReady',{slot:slot.id,waitMs:0,...musicState(a)});return rawPlay();}
      const at=performance.now();
      let requested=false;
      const waiting=new Promise((resolve,reject)=>{
        let timer=0,done=false;
        const events=['loadedmetadata','loadeddata','canplay','seeked','error'];
        const finish=(reason,error)=>{
          if(done)return;done=true;clearTimeout(timer);for(const event of events)a.removeEventListener(event,check);waitCancel=null;
          audioDiag('dive.prep.seekWait',{slot:slot.id,reason,waitMs:Math.round(performance.now()-at),...musicState(a)});
          if(error)reject(error);else resolve();
        };
        const check=event=>{
          if(event?.type==='error'){finish('media-error',new Error('BGM media error'));return;}
          if(released){finish('released',new DOMException('Music released','AbortError'));return;}
          if(a.readyState>=1&&!a.seeking&&!nearStart(a,target)&&!requested){
            requested=true;try{a.currentTime=target;}catch{}
          }
          if(ready())finish('seek-ready');
        };
        waitCancel=()=>finish('cancelled',new DOMException('Music cancelled','AbortError'));
        for(const event of events)a.addEventListener(event,check);
        // A bounded fallback prevents an unsupported seek event from
        // permanently suppressing music. The log distinguishes this case.
        timer=setTimeout(()=>finish('timeout-fallback'),1200);
        check();
      });
      waitPromise=waiting.then(rawPlay).finally(()=>{waitPromise=null;});
      return waitPromise;
    };
    return {preparedHit,handlesStartOffset:diagnostic,get mediaElement(){return released?null:a;},isSeekPending(){return effectiveMode==="B"&&!!waitPromise;},get volume(){return a.volume;},set volume(v){if(!released)a.volume=v;},get muted(){return a.muted;},set muted(v){if(!released)a.muted=v;},get loop(){return a.loop;},set loop(v){if(!released)a.loop=v;},get onended(){return a.onended;},set onended(v){if(!released)a.onended=v;},get currentTime(){return a.currentTime;},set currentTime(v){if(!released)a.currentTime=v;},play(){return effectiveMode==='B'?playAfterSeek():rawPlay();},pause(){if(!released){waitCancel?.();a.pause();}},removeAttribute(){if(released)return;released=true;waitCancel?.();clearTimeout(clockTimer);for(const [event,fn] of listeners)a.removeEventListener(event,fn);a.onended=null;a.pause();slot.busy=false;audioDiag('music.release',detail());queueMicrotask(warmDiveMusic);},load(){}};

  }
  function clockProbe(ctx,label){if(!ctx)return;const t=ctx.currentTime,wall=performance.now();for(const ms of [100,500,1000,2600])setTimeout(()=>audioDiag('clock.sample',{label,ms,elapsed:Math.round(performance.now()-wall),state:ctx.state,time:ctx.currentTime,delta:ctx.currentTime-t}),ms);}
  function clearProbe(){if(probeNode){try{probeNode.stop();probeNode.disconnect();}catch{}probeNode=null;}if(probeAudio){probeAudio.pause();probeAudio.removeAttribute('src');probeAudio.load();probeAudio=null;}}
  function clearReuse(){if(reuseAudio){reuseAudio.pause();reuseAudio.removeAttribute('src');reuseAudio.load();}reuseAudio=null;reuseSrc=null;}
  diagBank=prepareBank;
  diagPrepare=()=>{const spec=scenes.flatMap(s=>s?.mangaImageLayers||[]).map(x=>x.mangaSE).find(x=>x?.src&&valid(x.src));if(!spec){audioDiag('probe.noSource');return;}probeSpec=spec;const ctx=context();audioDiag('probe.prepare',{context:ctx?.state,time:ctx?.currentTime,activation:navigator.userActivation?.isActive});if(ctx){probeBuffer=null;probeContext=ctx;loadBuffer(spec.src,ctx,linkedBuffers,4).then(b=>{if(probeSpec===spec&&probeContext===ctx){probeBuffer=b;audioDiag('probe.ready',{duration:b.duration});}}).catch(e=>audioDiag('probe.decodeError',{name:e.name,message:e.message}));}};
  function observeProbe(a,label){for(const event of ['playing','ended','error','waiting','stalled'])a.addEventListener(event,()=>audioDiag('probe.media.'+event,{label,time:a.currentTime,paused:a.paused,ready:a.readyState,error:a.error?.code}));}
  diagProbe=kind=>{if(!probeSpec){audioDiag('probe.noSource');return;}clearProbe();const ctx=context(true);audioDiag('probe.tap',{kind,activation:navigator.userActivation?.isActive,context:ctx?.state,time:ctx?.currentTime,muted});clockProbe(ctx,'tap.'+kind);if(kind==='web'){if(!ctx||!probeBuffer||probeContext!==ctx){diagPrepare();audioDiag('probe.waitBuffer');return;}try{const n=ctx.createBufferSource(),g=ctx.createGain();n.buffer=probeBuffer;g.gain.value=muted?0:shapeNumber(probeSpec.volume,1,0,1);n.connect(g);g.connect(ctx.destination);probeNode=n;n.onended=()=>{n.disconnect();g.disconnect();if(probeNode===n)probeNode=null;audioDiag('probe.web.ended',{time:ctx.currentTime});};n.start();audioDiag('probe.web.started',{time:ctx.currentTime,gain:g.gain.value});}catch(e){audioDiag('probe.reject',{kind,name:e.name,message:e.message});}return;}let a;if(kind==='reuse'){clearReuse();a=reuseAudio=new Audio(probeSpec.src);reuseSrc=probeSpec.src;}else a=probeAudio=new Audio(probeSpec.src);a.volume=shapeNumber(probeSpec.volume,1,0,1);a.muted=muted;observeProbe(a,kind);a.play().then(()=>audioDiag('probe.resolved',{kind,time:a.currentTime})).catch(e=>audioDiag('probe.reject',{kind,name:e.name,message:e.message}));};
  function bufferedAudio(src,ctx,linked=false){
    let node=null,removed=false,generation=0,volume=1,muted=false,offset=0;
    const gain=ctx.createGain();gain.connect(ctx.destination);
    const update=()=>{gain.gain.value=muted?0:volume;};
    let buffer=linked?loadBuffer(src,ctx,linkedBuffers,4):loadBuffer(src,ctx);
    buffer.catch(()=>{});
    const a={loop:false,onended:null,get volume(){return volume;},set volume(v){volume=v;update();},get muted(){return muted;},set muted(v){muted=v;update();},get currentTime(){return offset;},set currentTime(v){offset=v;},
      async play(){if(removed)return;const token=++generation;const b=await buffer;if(removed||token!==generation)return;if(ctx.state!=='running')await ctx.resume();if(removed||token!==generation)return;if(ctx.state!=='running')throw new DOMException('Audio suspended','NotAllowedError');
        node=ctx.createBufferSource();node.buffer=b;node.loop=a.loop;node.connect(gain);node.onended=()=>{if(token!==generation)return;const ended=node;node=null;ended.onended=null;ended.disconnect();if(linked)audioDiag("web.ended",{time:ctx.currentTime,state:ctx.state});a.onended?.();};node.start(0,Math.min(offset,b.duration));if(linked){audioDiag("web.started",{state:ctx.state,time:ctx.currentTime,duration:b.duration,gain:gain.gain.value});clockProbe(ctx,"scroll.web");}},
      pause(){generation++;if(node){node.onended=null;try{node.stop();}catch{}node.disconnect();node=null;}},removeAttribute(){if(removed)return;removed=true;a.pause();a.onended=null;buffer=null;gain.disconnect();},load(){} };
    return a;
  }
  function play(cmd,fade=0,diveSE=false){
    if(!cmd.src||!valid(cmd.src))return;
    const ctx=context();
    if(cmd.linkedSE||cmd.channel==='bgm'||diveSE)syncParentBank();
    const musicRoute=cmd.channel==='bgm'&&iosDevice&&!editor&&!!parentBankBridge?.getMusicBank;
    const musicMedia=musicRoute?musicBankAudio(cmd):null;
    if(musicRoute)audioDiag('music.route',{backend:musicMedia?'bank':'legacy',scope:cmd.mangaScope,ready:parentBankBridge.getMusicBank().ready,volume:cmd.volume});
    const diveRoute=diveSE&&iosDevice&&!editor;
    const mode=cmd.linkedSE?(diagMode==='auto'&&iosDevice&&!editor&&iosBank.ready?'bank':diagMode):diveRoute&&iosBank.ready?'bank':'auto';
    if(diveSE)audioDiag('dive.se.route',{page:index+1,scope:cmd.mangaScope,node:cmd.mangaNode,backend:mode==='bank'?'bank':'legacy',ready:iosBank.ready,pending:iosBank.pending});
    if(cmd.linkedSE&&diagMode==='auto'&&iosDevice&&!editor&&mode!=='bank')audioDiag('bank.autoFallback',{ready:iosBank.ready,pending:iosBank.pending,busy:iosBank.busy});
    const useWeb=!musicMedia&&(mode==='web'?!!ctx:(mode==='html'||mode==='reuse'||mode==='bank')?false:!!(ctx&&(!['se','oneshot'].includes(cmd.channel)||cmd.linkedSE&&ctx.state==='running')));
    if(cmd.linkedSE)audioDiag('route.select',{mode,backend:useWeb?'web':'html',context:ctx?.state||'none',activation:navigator.userActivation?.isActive,muted,volume:cmd.volume});
    if(mode==='web'&&!ctx){audioDiag('route.error',{name:'NoAudioContext'});return;}
    if(mode==='reuse'&&(!reuseAudio||reuseSrc!==cmd.src)){audioDiag('reuse.notReady');return;}
    const reused=mode==='reuse';const media=reused?reuseAudio:null;if(reused){media.pause();try{media.currentTime=0;}catch{}}
    const bank=mode==='bank'?bankAudio(cmd.src,diveSE?cmd:null):null;if(mode==='bank'&&!bank){audioDiag(diveSE?'dive.se.capacityDrop':'bank.capacityDrop',{page:index+1,scope:cmd.mangaScope,node:cmd.mangaNode});return;}
    const audio=musicMedia||bank|| (reused?{get volume(){return media.volume;},set volume(v){media.volume=v;},get muted(){return media.muted;},set muted(v){media.muted=v;},get loop(){return media.loop;},set loop(v){media.loop=v;},get onended(){return media.onended;},set onended(v){media.onended=v;},get currentTime(){return media.currentTime;},set currentTime(v){media.currentTime=v;},play(){return media.play();},pause(){media.pause();},removeAttribute(){},load(){}}:useWeb?bufferedAudio(cmd.src,ctx,Boolean(cmd.linkedSE)):new Audio(cmd.src)),item={audio,cmd,diveSE};
    if(cmd.linkedSE&&audio instanceof Audio){for(const event of ['playing','ended','error','waiting','stalled'])audio.addEventListener(event,()=>audioDiag('html.'+event,{time:audio.currentTime,ready:audio.readyState,paused:audio.paused,muted:audio.muted,volume:audio.volume,error:audio.error?.code}));} audio.loop=!['se','oneshot'].includes(cmd.channel)&&cmd.loop!==false;
    audio.muted=muted;audio.volume=0;
    if(cmd.startAt>0&&!musicMedia?.handlesStartOffset&&!bank?.handlesStartOffset)audio.currentTime=Number(cmd.startAt);
    function failed(e){
      if(item.stopped)return;
      if(musicMedia){audioDiag('music.reject',{name:e?.name,message:e?.message});item.blocked=true;soundButton.textContent='♪!';soundButton.setAttribute('aria-label','音声を再開');return;}
      if(cmd.linkedSE)audioDiag('route.reject',{mode,name:e?.name,message:e?.message,context:ctx?.state});
      if(diveRoute){audioDiag('dive.se.reject',{page:index+1,scope:cmd.mangaScope,node:cmd.mangaNode,name:e?.name,message:e?.message});if(e?.name==='NotAllowedError')bank?.invalidate?.();item.onFailure?.();return;}
      if(mode==='bank'){if(e?.name==='NotAllowedError'){item.onFailure?.();stopAllLinked();clearBank(true);audioDiag('bank.permissionLost');soundButton.textContent='♪!';soundButton.setAttribute('aria-label','音声を再開');}else item.onFailure?.();return;}
      if(e?.name==='NotAllowedError'){item.blocked=true;soundButton.textContent='♪!';soundButton.setAttribute('aria-label','音声を再開');return;}
      if(mode==='auto'&&item.audio===audio&&!(audio instanceof Audio)){
        // A remote asset may support media playback but not Web Audio CORS or decoding.
        const replacement=new Audio(cmd.src);replacement.loop=audio.loop;replacement.volume=audio.volume;replacement.muted=muted;replacement.onended=audio.onended;
        audio.removeAttribute('src');item.audio=replacement;try{replacement.currentTime=Number(cmd.startAt)||0;}catch{}
        replacement.play().catch(failed);return;
      }
      console.warn('漫画の音源を再生できませんでした',e);item.onFailure?.();
    }
    audio.play().then(()=>{if(diveSE&&!item.stopped)audioDiag('dive.se.playing',{page:index+1,scope:cmd.mangaScope,node:cmd.mangaNode});if(cmd.linkedSE)audioDiag('route.resolved',{mode,backend:useWeb?'web':'html',context:ctx?.state,muted:audio.muted,volume:audio.volume});}).catch(failed);ramp(item,Math.max(0,Math.min(1,cmd.volume??1)),fade);
    return item;
  }
  function stopLinked(item){if(item.cancelled)return;audioDiag("linked.cancel",{playing:!!item.playing});clearTimeout(item.timer);item.cancelled=true;if(item.playing)stop(item.playing);linkedEffects.delete(item);}
  function stopAllLinked(){for(const item of [...linkedEffects])stopLinked(item);}
  linkedSEStart=(spec,delay)=>{
    audioDiag("linked.request",{visible,inside,src:!!spec?.src,delay});
    if(!visible||inside||!spec?.src||!valid(spec.src)){audioDiag("linked.skip");return;}
    const cmd={channel:'oneshot',action:'play',src:spec.src,volume:shapeNumber(spec.volume,1,0,1),linkedSE:true};
    const item={timer:0,cancelled:false,playing:null};linkedEffects.add(item);
    const ctx=context();if(ctx&&!(bankPreloadEnabled()&&(iosBank.ready||iosBank.pending))&&!['html','reuse','bank'].includes(diagMode))loadBuffer(cmd.src,ctx,linkedBuffers,4).catch(()=>{});
    let waitAt=0;
    const launch=()=>{
      if(item.cancelled)return;
      // Only initial reading with an in-flight authorization gets a short
      // bounded grace period. Never queue an SE behind a full authorized pool.
      if(bankPreloadEnabled()&&diagMode==='auto'&&!iosBank.ready&&iosBank.pending&&(waitAt||performance.now()<initialSEUntil)){
        if(!waitAt){waitAt=performance.now()||.001;audioDiag('bank.coldWait',{page:index+1,maxMs:240});}
        if(performance.now()-waitAt<240){item.timer=setTimeout(launch,25);return;}
      }
      if(waitAt)audioDiag('bank.coldResume',{page:index+1,ready:iosBank.ready,reason:iosBank.ready?'ready':iosBank.pending?'timeout-fallback':'authorization-ended',waitMs:Math.round(performance.now()-waitAt)});
      audioDiag("linked.launch",{cancelled:item.cancelled});item.playing=play(cmd);if(!item.playing){stopLinked(item);return;}item.playing.audio.onended=()=>stopLinked(item);item.playing.onFailure=()=>stopLinked(item);
    };
    if(delay>0)item.timer=setTimeout(launch,delay);else launch();
    return ()=>stopLinked(item);
  };
  function once(cmd,diveSE=false){
    const info=()=>({page:index+1,scope:cmd.mangaScope,node:cmd.mangaNode});
    if(diveSE)audioDiag('dive.se.trigger',{...info(),delay:Number(cmd.delay)||0,repeat:Number(cmd.repeat??cmd.count)||1});
    const launch=()=>{
      let remaining=Math.max(1,Math.min(30,Math.round(Number(cmd.repeat??cmd.count)||1)));
      const next=()=>{
        const item=play(cmd,(Number(cmd.fadeIn)||0)/1000,diveSE);
        if(item){effects.add(item);item.onFailure=()=>stop(item);item.audio.onended=()=>{if(item.stopped)return;if(diveSE)audioDiag('dive.se.ended',{...info(),remaining:remaining-1});stop(item);if(--remaining>0)next();};}
      };next();
    };
    if(Number(cmd.delay)>0){
      const delay=Math.min(30000,Number(cmd.delay));const pending={cmd,diveSE,audio:{pause(){},removeAttribute(){},load(){}},delayTimer:0,dueAt:performance.now()+delay};effects.add(pending);
      pending.delayTimer=setTimeout(()=>{effects.delete(pending);if(!pending.stopped)launch();if(diveSE)scheduleBankWarm();},delay);
    }else launch();
  }
  function music(){
    for(const channel of ['bgm','ambient']){
      let desired=null,volumeCommand=null,stopCommand=null;
      if(visible||ending)for(let i=0;i<=index;i++)for(const cmd of scenes[i]?.audio||[]){
        if(cmd.channel!==channel)continue;
        if(cmd.action==='stop'){desired=null;volumeCommand=null;stopCommand=cmd;}
        if(cmd.action==='volume'&&desired)volumeCommand=cmd;
        if(['start','play'].includes(cmd.action)){
          if(cmd.mangaScope==='dive-continue'&&!started.has(cmd)){if(i===index&&inside)started.add(cmd);else continue;}
          if(cmd.mangaScope==='node'&&!started.has(cmd))continue;
          desired=cmd;volumeCommand=null;stopCommand=null;
        }
      }
      if(desired?.mangaScope==='dive'&&!inside)desired=null;
      if(ending)for(const cmd of endingCommands){if(cmd.channel!==channel)continue;if(cmd.action==='stop'){desired=null;volumeCommand=null;stopCommand=cmd;}else if(cmd.action==='volume'&&desired)volumeCommand=cmd;else if(cmd.src&&['start','play'].includes(cmd.action)){desired=cmd;volumeCommand=null;stopCommand=null;}}
      const old=tracks.get(channel);
      const applyVolume=item=>{if(!item||!desired)return;const v=Math.max(0,Math.min(1,volumeCommand?.volume??desired.volume??1));if(item.targetVolume!==v){item.targetVolume=v;ramp(item,v,(volumeCommand?.fade??0)/1000);}};
      if(old?.cmd===desired||(!old&&!desired)){applyVolume(old);continue;}
      if(old){tracks.delete(channel);if(old.audio.isSeekPending?.()){audioDiag('dive.prep.pendingStop',{channel,scope:old.cmd.mangaScope});stop(old);}else{retiring.add(old);ramp(old,0,(visible||ending)?((stopCommand?.fadeOut??old.cmd.fadeOut??(old.cmd.mangaScope==='dive'?300:0))/1000):0,()=>stop(old));}}
      if(desired){const item=play(desired,(desired.fadeIn??(desired.mangaScope==='dive'?300:0))/1000);if(item){item.targetVolume=Math.max(0,Math.min(1,desired.volume??1));tracks.set(channel,item);if(volumeCommand)applyVolume(item);}}
    }
  }
  function render(trigger){
    music();const scene=scenes[index],show=visible&&!inside&&(mangaWordEntries(scene).some(({scene:s})=>!!s?.mangaImage?.src||typeof s?.text==='string'&&Boolean(s.text.trim()))||mangaParticleEntries(scene).length>0);
    const key=JSON.stringify([index,Boolean(show),mangaWordKey(scene)]);
    audioDiag("render.gate",{page:index+1,trigger,show,visible,inside,editor,webtoonMode,same:key===lastTextKey,linked:mangaWordEntries(scene).filter(({scene:s})=>s?.mangaSE?.src).map(x=>x.id)});
    if(key!==lastTextKey){lastTextKey=key;renderMangaWords(layer,scene,show);if(show&&!editor&&!webtoonMode&&trigger==='page')playMangaWords(layer,scene);}
    else if(show&&!editor&&!webtoonMode&&trigger==='page'&&!mangaWordEntries(scene).some(({scene:s})=>!!s?.mangaImage?.src||typeof s?.text==='string'&&Boolean(s.text.trim()))&&mangaParticleEntries(scene).length){startMangaParticles(layer,scene);}
    if(visible&&trigger&&trigger!=='node')for(const cmd of scene?.audio||[]){
      if(['se','oneshot'].includes(cmd.channel)&&cmd.action!=='stop'&&cmd.mangaScope!=='node'&&cmd.src&&((cmd.mangaScope==='dive')===(trigger==='dive')))once(cmd,trigger==='dive');
    }
  }
  soundButton.onclick=()=>{
    if(iosDevice&&!editor&&diagMode==='auto'&&!iosBank.ready&&!muted&&soundButton.textContent==='♪!'){autoBank("soundButton");context(true);return;}
    context(true);
    const blocked=[...tracks.values(),...effects,...[...linkedEffects].map(x=>x.playing).filter(Boolean)].filter(i=>i.blocked);
    if(blocked.length){for(const i of blocked){i.blocked=false;i.audio.play().catch(()=>{i.blocked=true;});}soundButton.textContent='♪';soundButton.setAttribute('aria-label','音の切り替え');return;}
    muted=!muted;soundButton.setAttribute('aria-pressed',String(muted));soundButton.textContent=muted?'音 OFF':'♪';for(const i of [...tracks.values(),...effects,...retiring,...[...linkedEffects].map(x=>x.playing).filter(Boolean)])i.audio.muted=muted;};
  return {
    unlock(reason="readerGesture"){autoBank(reason);if(iosDevice&&!editor)parentBankBridge?.prepareMusicBank?.(reason);const ctx=context(true);if(!muted)attachRecovery()?.gesture(reason,{allowInactive:!visible&&coverPage>=0});warmMusic();warmLinked();warmDiveMusic();for(const item of tracks.values()){if(!item.blocked||item.retrying)continue;item.retrying=true;item.audio.play().then(()=>{item.blocked=false;if(![...tracks.values(),...effects].some(i=>i.blocked)){soundButton.textContent=muted?'音 OFF':'♪';soundButton.setAttribute('aria-label','音の切り替え');}}).catch(()=>{}).finally(()=>{item.retrying=false;});}},
    preparePage(n,alternate=-1){attachRecovery();prepareBankPage(n,alternate);},
    load(value){detachRecovery();diagGates.clear();coverPage=coverAlternate=-1;initialSEUntil=0;clearDivePrepared("load");for(const e of [...effects])if(e.diveSE)stop(e);stopAllLinked();cancelBankWarm();clearBank();syncParentBank();clearProbe();clearReuse();probeSpec=null;probeBuffer=null;linkedBuffers.clear();started.clear();fired.clear();scenes=value||[];soundButton.hidden=!scenes.some(s=>s?.audio?.some(a=>a.src)||s?.mangaImageLayers?.some(a=>a.mangaSE?.src));},
    update(value){
      clearDivePrepared("update");const next=value||[];
      const signature=c=>JSON.stringify([c.channel,c.action,c.src,c.mangaScope,c.mangaNode,c.loop,c.startAt]);
      scenes=next.map((scene,i)=>{const before=scenes[i]?.audio||[];const used=new Set();return {...scene,audio:(scene.audio||[]).map(cmd=>{const old=before.find(c=>!used.has(c)&&signature(c)===signature(cmd));if(!old)return cmd;used.add(old);for(const k of Object.keys(old))if(!(k in cmd))delete old[k];Object.assign(old,cmd);return old;})};});
      soundButton.hidden=!scenes.some(s=>s?.audio?.some(a=>a.src)||s?.mangaImageLayers?.some(a=>a.mangaSE?.src));render(null);warmDiveMusic();
    },
    audition(cmd){if(!cmd?.src)return;if(['se','oneshot'].includes(cmd.channel)){once(cmd);return;}const old=tracks.get(cmd.channel);if(old){stop(old);tracks.delete(cmd.channel);}const actual=(scenes[index]?.audio||[]).find(c=>c.channel===cmd.channel&&c.src===cmd.src)||cmd;started.add(actual);const item=play(actual,(Number(actual.fadeIn)||0)/1000);if(item){item.targetVolume=actual.volume??1;tracks.set(cmd.channel,item);}},
    currentScene(){return scenes[index];},
    setEditorPreview(value){editor=!!value;if(editor){detachRecovery();coverPage=coverAlternate=-1;cancelBankWarm();clearDivePrepared("editor");}},
    setWebtoonMode(value){webtoonMode=!!value;},
    stopLinkedSE(){stopAllLinked();},
    replayWords(){if(visible&&!inside)playMangaWords(layer,scenes[index]);},
    stopWords(){stopMangaWords(layer);},
    words(scene){if(index>=0&&scenes[index]){Object.assign(scenes[index],scene);soundButton.hidden=!scenes.some(s=>s?.audio?.some(a=>a.src)||s?.mangaImageLayers?.some(a=>a.mangaSE?.src));render(null);}},
    page(n){const returning=ending,fromCover=!visible&&!returning,preparedCover=coverPage>=0;coverPage=coverAlternate=-1;ending=false;endingCommands=[];if(fromCover)initialSEUntil=performance.now()+1500;const change=n!==index||(!visible&&!returning);if(change){clearDivePrepared("page-change");lastTextKey="";delete layer.dataset.wordsKey;routePosition=-1;for(const e of effects)stop(e);effects.clear();inside=false;}index=n;visible=true;attachRecovery();if(preparedCover){cancelBankWarm();warmBankMedia();}if(change||returning){warmMusic();warmLinked();}render(change?'page':null);warmDiveMusic();},
    position(p){
      if(!visible||!inside)return;
      const node=scenes[index]?.mangaTextNode,was=routePosition;routePosition=p;
      if(Number.isInteger(node)&&(was>=node)!==(p>=node))render('node');
      let updateMusic=false,updateSE=false;
      for(const cmd of scenes[index]?.audio||[]){
        if(cmd.mangaScope!=='node'||!cmd.src||cmd.action==='stop'||!Number.isInteger(cmd.mangaNode)||p<cmd.mangaNode)continue;
        if(['se','oneshot'].includes(cmd.channel)){if(!fired.has(cmd)){fired.add(cmd);once(cmd,true);updateSE=true;}}
        else if(['bgm','ambient'].includes(cmd.channel)&&!started.has(cmd)){started.add(cmd);updateMusic=true;}
      }
      if(updateMusic)music();if(updateSE)scheduleBankWarm();
    },
    dive(v){if(v===inside)return;if(v){stopAllLinked();audioDiag('dive.prep.enter',{page:index+1,mode:'hybrid',prepared:preparationReady(divePrepared)});}else clearDivePrepared("exit");inside=v;routePosition=-1;fired.clear();if(!v){for(const e of effects)if(e.cmd.mangaScope==='node'||e.cmd.mangaScope==='dive'){stop(e);effects.delete(e);}}render(v?'dive':null);if(v)clearDivePrepared('entry-finished');else warmDiveMusic();scheduleBankWarm();},
    end(commands=[]){detachRecovery();coverPage=coverAlternate=-1;initialSEUntil=0;clearDivePrepared("end");stopAllLinked();cancelBankWarm();ending=true;endingCommands=commands;visible=false;inside=false;for(const e of effects)stop(e);effects.clear();render(null);},
    hide(retainBank=false){detachRecovery();diagGates.clear();coverPage=coverAlternate=-1;initialSEUntil=0;clearDivePrepared("hide");stopAllLinked();cancelBankWarm();if(!retainBank)clearBank();clearProbe();clearReuse();probeSpec=null;probeBuffer=null;ending=false;endingCommands=[];visible=false;inside=false;started.clear();fired.clear();buffers.clear();linkedBuffers.clear();render(null);for(const i of [...effects,...retiring])stop(i);effects.clear();}
  };
}
