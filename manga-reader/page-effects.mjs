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
function renderMangaImage(layer,scene){
  const a=scene.mangaImage,t=scene.presentation?.text||{};
  const width=shapeNumber(a.width,100,4,720),ratio=shapeNumber(a.ratio,1,.001,1000);
  layer.classList.add('manga-word-v4','manga-image-layer');
  Object.assign(layer.style,{width:width+'px',height:width/ratio+'px',maxWidth:'none',maxHeight:'none',opacity:String(shapeNumber(t.opacity,1,0,1)),textShadow:'none'});
  layer.style.setProperty('--manga-word-angle',shapeNumber(t.angle,0,-180,180)+'deg');
  const shape=t.mangaShape||{};
  layer.style.setProperty('--manga-word-shape',`scale(${shapeNumber(shape.scaleX,100,25,250)/100},${shapeNumber(shape.scaleY,100,25,250)/100})`);
  const shell=document.createElement('div'),motion=document.createElement('div'),ink=document.createElement('div'),img=document.createElement('img');
  shell.className='manga-word-shell';motion.className='manga-word-motion';ink.className='manga-word-ink';
  img.alt='';img.draggable=false;img.decoding='async';const src=imageSource(a.src);if(src)img.src=src;
  if(['horizontal','vertical','both'].includes(t.flip))img.style.scale=t.flip==='horizontal'?'-1 1':t.flip==='vertical'?'1 -1':'-1 -1';
  img.addEventListener('error',()=>{img.style.visibility='hidden';});
  ink.append(img);motion.append(ink);shell.append(motion);layer.replaceChildren(shell);
}
function hasMangaContent(s){return !!s?.mangaImage?.src||typeof s?.text==='string'&&Boolean(s.text.trim());}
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
export function mangaWordKey(scene){return JSON.stringify(mangaWordEntries(scene).map(({id,scene:s})=>[id,s.text,s.type,s.presentation?.text,s.presentation?.frame,s.presentation?.effect,s.presentation?.effectTiming,s.presentation?.typing,s.presentation?.disappear,s.mangaTextPlacement,s.mangaImage,s.mangaSE]));}
// The reader owns audio; each word owns its cancellable playback lifetime.
let linkedSEStart=null;
const linkedSEStops=new WeakMap();
function cancelLinkedSE(word){linkedSEStops.get(word)?.();linkedSEStops.delete(word);}
export function cancelMangaLinkedSE(layer,onlyWord=null){for(const word of layer.children)if(!onlyWord||word===onlyWord)cancelLinkedSE(word);}
function startLinkedSE(word,scene,delay,exit){
  if(!scene.mangaImage?.src||!scene.mangaSE?.src||!linkedSEStart)return;
  // An exit which precedes the entrance must not trigger an unseen sound.
  if(Number(exit?.after)>0&&Number(exit.after)<=delay)return;
  const stop=linkedSEStart(scene.mangaSE,delay);if(stop)linkedSEStops.set(word,stop);
}
export function renderMangaWords(layer,scene,show){
  const key=show?mangaWordKey(scene):'';
  if(layer.dataset.wordsKey===key)return;
  cancelMangaLinkedSE(layer);
  layer.dataset.wordsKey=key;
  layer.removeAttribute('style');
  layer.replaceChildren();
  const entries=show?mangaWordEntries(scene).filter(({scene:s})=>hasMangaContent(s)):[];
  layer.hidden=!entries.length;
  for(const {id,scene:s} of entries){
    const word=document.createElement('div');word.className='manga-word';word.dataset.wordId=id;
    if(s.mangaImage)renderMangaImage(word,s);else renderMangaWord(word,s,true);layer.append(word);fitMangaWordFrame(word);
  }
}
const mangaEntranceNames={"auto": "spAutoFadeRise13", "fade": "spOriginalFade", "pop": "spOriginalPop", "blur": "spOriginalBlur", "whisper": "spOriginalWhisperEnter", "loud": "spOriginalLoud", "pulse": "spOriginalPulse", "shake": "spOriginalShake", "tilt": "spOriginalTiltEnter", "slow": "spOriginalSlow", "slam": "spFxSlamV2", "burst": "spFxBurstV2", "glitchHit": "spFxGlitchHitV2", "glitchHitRight": "spFxGlitchHitRightV2", "rush": "spFxRushV2", "impact": "spFxImpactAhako", "scream": "spFxScreamAhako", "stretch": "spFxStretchAhako", "murmur": "spFxMurmurAhako", "flash": "spFxFlashAhako", "break": "spFxBreakAhako", "bounce": "spFxBounceAhako", "fadeRise": "spAutoFadeRise13", "softRise": "spAutoSoftRise13", "settle": "spAutoSettle13", "whisperIn": "spAutoWhisper13", "emphasis": "spAutoEmphasis13"};
const effectNumber=(value,fallback,min,max)=>Number.isFinite(Number(value))&&value!==null&&value!==''?Math.max(min,Math.min(max,Number(value))):fallback;
function resetMangaWordEffects(layer,onlyWord=null){
  cancelMangaLinkedSE(layer,onlyWord);
  for(const word of layer.children){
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
  resetMangaWordEffects(layer,onlyWord);
  if(layer.hidden)return;
  const reduced=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  const entries=new Map(mangaWordEntries(scene).map(({id,scene:s})=>[id,s]));
  const visible=[...layer.children].map(word=>({word,s:entries.get(word.dataset.wordId)})).filter(x=>x.s&&(!onlyWord||x.word===onlyWord));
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
export function stopMangaWords(layer){resetMangaWordEffects(layer);}

// Scene audio follows the committed page; camera-node music starts once and persists.
export function pageEffects(layer,soundButton){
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
  function stop(item){item.stopped=true;clearTimeout(item.delayTimer);item.audio.pause();cancelAnimationFrame(item.fade);item.audio.removeAttribute('src');item.audio.load();retiring.delete(item);}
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
  const buffers=new Map(),linkedBuffers=new Map();
  function loadBuffer(src,ctx,cache=buffers,limit=2){
    if(cache.has(src))return cache.get(src);
    const result=fetch(src).then(r=>{if(!r.ok)throw Error('audio fetch');return r.arrayBuffer();}).then(b=>ctx.decodeAudioData(b));
    result.catch(()=>{if(cache.get(src)===result)cache.delete(src);});
    cache.set(src,result);while(cache.size>limit)cache.delete(cache.keys().next().value);return result;
  }
  function warmMusic(){const ctx=context();if(!ctx||!visible)return;for(const c of scenes[index]?.audio||[])if(['bgm','ambient'].includes(c.channel)&&c.action!=='stop'&&c.src&&valid(c.src))loadBuffer(c.src,ctx).catch(()=>{});}
  // Keep short synchronized sounds separate from the two-track music cache.
  function warmLinked(){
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
  function bufferedAudio(src,ctx,linked=false){
    let node=null,removed=false,generation=0,volume=1,muted=false,offset=0;
    const gain=ctx.createGain();gain.connect(ctx.destination);
    const update=()=>{gain.gain.value=muted?0:volume;};
    const buffer=linked?loadBuffer(src,ctx,linkedBuffers,4):loadBuffer(src,ctx);
    buffer.catch(()=>{});
    const a={loop:false,onended:null,get volume(){return volume;},set volume(v){volume=v;update();},get muted(){return muted;},set muted(v){muted=v;update();},get currentTime(){return offset;},set currentTime(v){offset=v;},
      async play(){const token=++generation;const b=await buffer;if(removed||token!==generation)return;if(ctx.state!=='running')await ctx.resume();if(removed||token!==generation)return;if(ctx.state!=='running')throw new DOMException('Audio suspended','NotAllowedError');
        node=ctx.createBufferSource();node.buffer=b;node.loop=a.loop;node.connect(gain);node.onended=()=>{if(token===generation)a.onended?.();};node.start(0,Math.min(offset,b.duration));},
      pause(){generation++;if(node){try{node.stop();}catch{}node.disconnect();node=null;}},removeAttribute(){removed=true;a.pause();gain.disconnect();},load(){} };
    return a;
  }
  function play(cmd,fade=0){
    if(!cmd.src||!valid(cmd.src))return;
    const ctx=context();
    const audio=(ctx&&(!['se','oneshot'].includes(cmd.channel)||cmd.linkedSE&&ctx.state==='running'))?bufferedAudio(cmd.src,ctx,Boolean(cmd.linkedSE)):new Audio(cmd.src),item={audio,cmd};audio.loop=!['se','oneshot'].includes(cmd.channel)&&cmd.loop!==false;
    audio.muted=muted;audio.volume=0;
    if(cmd.startAt>0)audio.currentTime=Number(cmd.startAt);
    function failed(e){
      if(item.stopped)return;
      if(e?.name==='NotAllowedError'){item.blocked=true;soundButton.textContent='♪!';soundButton.setAttribute('aria-label','音声を再開');return;}
      if(item.audio===audio&&!(audio instanceof Audio)){
        // A remote asset may support media playback but not Web Audio CORS or decoding.
        const replacement=new Audio(cmd.src);replacement.loop=audio.loop;replacement.volume=audio.volume;replacement.muted=muted;if(cmd.linkedSE)replacement.onended=audio.onended;
        audio.removeAttribute('src');item.audio=replacement;try{replacement.currentTime=Number(cmd.startAt)||0;}catch{}
        replacement.play().catch(failed);return;
      }
      console.warn('漫画の音源を再生できませんでした',e);if(cmd.linkedSE)item.onFailure?.();
    }
    audio.play().catch(failed);ramp(item,Math.max(0,Math.min(1,cmd.volume??1)),fade);
    return item;
  }
  function stopLinked(item){if(item.cancelled)return;clearTimeout(item.timer);item.cancelled=true;if(item.playing)stop(item.playing);linkedEffects.delete(item);}
  function stopAllLinked(){for(const item of [...linkedEffects])stopLinked(item);}
  linkedSEStart=(spec,delay)=>{
    if(!visible||inside||!spec?.src||!valid(spec.src))return;
    const cmd={channel:'oneshot',action:'play',src:spec.src,volume:shapeNumber(spec.volume,1,0,1),linkedSE:true};
    const item={timer:0,cancelled:false,playing:null};linkedEffects.add(item);
    const ctx=context();if(ctx)loadBuffer(cmd.src,ctx,linkedBuffers,4).catch(()=>{});
    const launch=()=>{if(item.cancelled)return;item.playing=play(cmd);if(!item.playing){stopLinked(item);return;}item.playing.audio.onended=()=>stopLinked(item);item.playing.onFailure=()=>stopLinked(item);};
    if(delay>0)item.timer=setTimeout(launch,delay);else launch();
    return ()=>stopLinked(item);
  };
  function once(cmd){const launch=()=>{let remaining=Math.max(1,Math.min(30,Math.round(Number(cmd.repeat??cmd.count)||1)));const next=()=>{const item=play(cmd,(Number(cmd.fadeIn)||0)/1000);if(item){effects.add(item);item.audio.onended=()=>{effects.delete(item);stop(item);if(--remaining>0)next();};}};next();};if(Number(cmd.delay)>0){const pending={cmd,audio:{pause(){},removeAttribute(){},load(){}},delayTimer:0};effects.add(pending);pending.delayTimer=setTimeout(()=>{effects.delete(pending);if(!pending.stopped)launch();},Math.min(30000,Number(cmd.delay)));}else launch();}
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
      if(old){tracks.delete(channel);retiring.add(old);ramp(old,0,(visible||ending)?((stopCommand?.fadeOut??old.cmd.fadeOut??(old.cmd.mangaScope==='dive'?300:0))/1000):0,()=>stop(old));}
      if(desired){const item=play(desired,(desired.fadeIn??(desired.mangaScope==='dive'?300:0))/1000);if(item){item.targetVolume=Math.max(0,Math.min(1,desired.volume??1));tracks.set(channel,item);if(volumeCommand)applyVolume(item);}}
    }
  }
  function render(trigger){
    music();const scene=scenes[index],show=visible&&!inside&&mangaWordEntries(scene).some(({scene:s})=>hasMangaContent(s));
    const key=JSON.stringify([index,Boolean(show),mangaWordKey(scene)]);
    if(key!==lastTextKey){lastTextKey=key;renderMangaWords(layer,scene,show);if(show&&!editor&&!webtoonMode&&trigger==='page')playMangaWords(layer,scene);}
    if(visible&&trigger&&trigger!=='node')for(const cmd of scene?.audio||[]){
      if(['se','oneshot'].includes(cmd.channel)&&cmd.action!=='stop'&&cmd.mangaScope!=='node'&&cmd.src&&((cmd.mangaScope==='dive')===(trigger==='dive')))once(cmd);
    }
  }
  soundButton.onclick=()=>{
    context(true);
    const blocked=[...tracks.values(),...effects,...[...linkedEffects].map(x=>x.playing).filter(Boolean)].filter(i=>i.blocked);
    if(blocked.length){for(const i of blocked){i.blocked=false;i.audio.play().catch(()=>{i.blocked=true;});}soundButton.textContent='♪';soundButton.setAttribute('aria-label','音の切り替え');return;}
    muted=!muted;soundButton.setAttribute('aria-pressed',String(muted));soundButton.textContent=muted?'音 OFF':'♪';for(const i of [...tracks.values(),...effects,...retiring,...[...linkedEffects].map(x=>x.playing).filter(Boolean)])i.audio.muted=muted;};
  return {
    unlock(){const ctx=context(true);warmMusic();warmLinked();for(const item of tracks.values()){if(!item.blocked||item.retrying)continue;item.retrying=true;item.audio.play().then(()=>{item.blocked=false;if(![...tracks.values(),...effects].some(i=>i.blocked)){soundButton.textContent=muted?'音 OFF':'♪';soundButton.setAttribute('aria-label','音の切り替え');}}).catch(()=>{}).finally(()=>{item.retrying=false;});}},
    load(value){stopAllLinked();linkedBuffers.clear();started.clear();scenes=value||[];soundButton.hidden=!scenes.some(s=>s?.audio?.some(a=>a.src)||s?.mangaImageLayers?.some(a=>a.mangaSE?.src));},
    update(value){
      const next=value||[];
      const signature=c=>JSON.stringify([c.channel,c.action,c.src,c.mangaScope,c.mangaNode,c.loop,c.startAt]);
      scenes=next.map((scene,i)=>{const before=scenes[i]?.audio||[];const used=new Set();return {...scene,audio:(scene.audio||[]).map(cmd=>{const old=before.find(c=>!used.has(c)&&signature(c)===signature(cmd));if(!old)return cmd;used.add(old);for(const k of Object.keys(old))if(!(k in cmd))delete old[k];Object.assign(old,cmd);return old;})};});
      soundButton.hidden=!scenes.some(s=>s?.audio?.some(a=>a.src)||s?.mangaImageLayers?.some(a=>a.mangaSE?.src));render(null);
    },
    audition(cmd){if(!cmd?.src)return;if(['se','oneshot'].includes(cmd.channel)){once(cmd);return;}const old=tracks.get(cmd.channel);if(old){stop(old);tracks.delete(cmd.channel);}const actual=(scenes[index]?.audio||[]).find(c=>c.channel===cmd.channel&&c.src===cmd.src)||cmd;started.add(actual);const item=play(actual,(Number(actual.fadeIn)||0)/1000);if(item){item.targetVolume=actual.volume??1;tracks.set(cmd.channel,item);}},
    currentScene(){return scenes[index];},
    setEditorPreview(value){editor=!!value;},
    setWebtoonMode(value){webtoonMode=!!value;},
    stopLinkedSE(){stopAllLinked();},
    replayWords(){if(visible&&!inside)playMangaWords(layer,scenes[index]);},
    stopWords(){stopMangaWords(layer);},
    words(scene){if(index>=0&&scenes[index]){Object.assign(scenes[index],scene);soundButton.hidden=!scenes.some(s=>s?.audio?.some(a=>a.src)||s?.mangaImageLayers?.some(a=>a.mangaSE?.src));render(null);}},
    page(n){const returning=ending;ending=false;endingCommands=[];const change=n!==index||(!visible&&!returning);if(change){lastTextKey="";delete layer.dataset.wordsKey;routePosition=-1;for(const e of effects)stop(e);effects.clear();inside=false;}index=n;visible=true;warmMusic();warmLinked();render(change?'page':null);},
    position(p){
      if(!visible||!inside)return;
      const node=scenes[index]?.mangaTextNode,was=routePosition;routePosition=p;
      if(Number.isInteger(node)&&(was>=node)!==(p>=node))render('node');
      let updateMusic=false;
      for(const cmd of scenes[index]?.audio||[]){
        if(cmd.mangaScope!=='node'||!cmd.src||cmd.action==='stop'||!Number.isInteger(cmd.mangaNode)||p<cmd.mangaNode)continue;
        if(['se','oneshot'].includes(cmd.channel)){if(!fired.has(cmd)){fired.add(cmd);once(cmd);}}
        else if(['bgm','ambient'].includes(cmd.channel)&&!started.has(cmd)){started.add(cmd);updateMusic=true;}
      }
      if(updateMusic)music();
    },
    dive(v){if(v===inside)return;if(v)stopAllLinked();inside=v;routePosition=-1;fired.clear();if(!v){for(const e of effects)if(e.cmd.mangaScope==='node'||e.cmd.mangaScope==='dive'){stop(e);effects.delete(e);}}render(v?'dive':null);},
    end(commands=[]){stopAllLinked();ending=true;endingCommands=commands;visible=false;inside=false;for(const e of effects)stop(e);effects.clear();render(null);},
    hide(){stopAllLinked();ending=false;endingCommands=[];visible=false;inside=false;started.clear();buffers.clear();linkedBuffers.clear();render(null);for(const i of [...effects,...retiring])stop(i);effects.clear();}
  };
}
