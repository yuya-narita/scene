/* AHAKO A-2R-6B | iOS reader resource budget. Based on 2D; no silent playback probe. */
(() => {
  'use strict';
  const g=window, doc=g.document, nav=g.navigator;
  const ios=/iPad|iPhone|iPod/.test(nav.userAgent)||(nav.platform==='MacIntel'&&nav.maxTouchPoints>1);
  if(!ios||g.AhakoAudioBankR6B)return;
  const C=g.ScenePlayerCore, P=C?.prototype;
  const LIMIT=Object.freeze({oneshot:8,bgm:2,ambient:2});
  const METHODS=['load','destroy','fadeOutAudio','unlockAudio','_render','_beginFromCover','_prepareIOSMediaBank','_primeIOSMediaBank','_disposeIOSMediaBank','_collectIOSMediaBankSpecs','_iosBankEntry','_createAudioElement','_ensureIOSBankGain','_clearIOSOneShotLifetime','_silenceIOSBankEntry','_activateIOSBankEntry','_playIOSBankOneShot','_startIOSBankPersistent','_resolveCoreAudioSrc','_isCorsWebAudioAsset'];
  const rows=[], states=new WeakMap(), live=new Set(), exits=new Set();
  const now=()=>performance.now(), started=now();let serial=0;
  function log(event,data={}){rows.push(Math.round(now()-started)+'ms '+event+' '+JSON.stringify(data));if(rows.length>360)rows.shift();}
  const visible=()=>!doc.hidden&&doc.visibilityState!=='hidden';
  const state=p=>states.get(p);
  const ctxInfo=p=>p.audioContext?{state:p.audioContext.state,time:Math.round((Number(p.audioContext.currentTime)||0)*1000)/1000}:null;
  const counts=p=>{const n={oneshot:0,bgm:0,ambient:0,active:0};for(const e of p._iosAudioBank?.values()||[]){if(e.channel in LIMIT)n[e.channel]++;if(e.active)n.active++;}return n;};
  function note(p,event,data={}){const s=state(p);log(event,{reader:s?.id??null,scene:Number.isFinite(p.index)?p.index+1:null,...data});}
  function stopWarm(s){if(!s)return;clearTimeout(s.warmTimer);s.warmTimer=0;s.warmEpoch++;}
  function cancelPending(e){clearTimeout(e?.__r6bStartTimer);if(e)e.__r6bStartTimer=0;}
  function hasSrc(a){try{return !!a?.getAttribute('src');}catch{return !!a?.src;}}
  function releaseElement(p,a){if(!a)return;try{a.pause();}catch{};try{p.audioSourceNodes?.get(a)?.disconnect();p.audioGainNodes?.get(a)?.disconnect();}catch{};p.audioSourceNodes?.delete(a);p.audioGainNodes?.delete(a);try{if(hasSrc(a)){a.removeAttribute('src');a.load();}}catch{}}
  // Release one source-stable member. A retired element is never assigned another source.
  function idle(p,e){return !!e&&!e.active&&(e.audio?.paused||e.audio?.ended)&&e!==p._iosPersistentEntry?.[e.channel];}
  function release(p,e,why,force=false){
    if(!e||!force&&!idle(p,e))return false;
    cancelPending(e);e.__r6bAwaiting=false;try{p._clearIOSOneShotLifetime(e);}catch{};clearTimeout(e.timer);e.timer=null;try{e.__ahStopWatch?.();}catch{}
    e.__spActivationToken=(e.__spActivationToken||0)+1;e.__spGainFadeToken=(e.__spGainFadeToken||0)+1;e.active=false;
    try{e.sourceNode?.disconnect();}catch{};try{e.gainNode?.disconnect();}catch{};e.sourceNode=null;e.gainNode=null;e.useGain=false;
    releaseElement(p,e.audio);p._iosAudioBank.delete(e.key);
    if(p._iosPersistentEntry?.[e.channel]===e)p._iosPersistentEntry[e.channel]=null;
    note(p,'bank.release',{channel:e.channel,why,...counts(p)});return true;
  }
  function candidate(p,channel,src){if(!LIMIT[channel]||!src)return null;const value=p._resolveCoreAudioSrc(src);return value?{key:channel+':'+value,channel,src:value}:null;}
  function occupied(p,channel){return [...p._iosAudioBank.values()].filter(e=>e.channel===channel);}
  function available(p,spec,reason,want){
    const s=state(p);if(!s?.managed||s.closing||p.destroyed||!spec)return null;
    const hit=old._iosBankEntry.call(p,spec.channel,spec.src);if(hit){hit.__r6bUsed=now();return hit;}
    const list=occupied(p,spec.channel);
    if(list.length>=LIMIT[spec.channel]){
      const spare=list.filter(e=>idle(p,e)&&(reason==='cue'||!want?.has(e.key))).sort((a,b)=>(a.__r6bUsed||0)-(b.__r6bUsed||0))[0];
      if(!spare||!release(p,spare,'window'))return null;
    }
    let a,entry;const t=now();
    try{
      const warm=spec.channel==='oneshot'&&C._coverSE?.src===spec.src?C._coverSE.audio:null;if(warm)C._coverSE=null;
      a=p._createAudioElement('ios-bank-'+spec.channel+'-r6b-'+(++s.created),warm);
      a.__spNativeOnly=true;a.__spTransportSrc=spec.src;a.__spLoadedSrc=spec.src;
      if(p._isCorsWebAudioAsset(spec.src)){try{a.crossOrigin='anonymous';}catch{}}else if(!warm){try{a.crossOrigin=null;}catch{}}
      a.preload='auto';a.playsInline=true;a.loop=false;a.muted=true;a.volume=1;
      if(!warm||a.error){a.src=spec.src;a.load();}
      entry={...spec,audio:a,active:false,targetVolume:1,timer:null,primed:false,sourceNode:null,gainNode:null,useGain:false,__r6bUsed:now()};
      p._iosAudioBank.set(spec.key,entry);p._audioDiagBindEntry?.(entry);
      // Prewarming loads only media. Graph attachment is delayed until the real cue.
      note(p,'bank.create',{channel:spec.channel,reason,ms:Math.round(now()-t),...counts(p)});return entry;
    }catch(e){if(entry)p._iosAudioBank.delete(entry.key);releaseElement(p,a);note(p,'bank.create.error',{channel:spec.channel,name:e?.name});return null;}
  }
  function forScene(p,idx){
    const sc=p.document?.scenes?.[idx], result=[];if(!sc)return result;
    for(const cmd of sc.audio||[])if(cmd?.src&&['start','play'].includes(cmd.action||'play')){const a=candidate(p,cmd.channel,cmd.src);if(a)result.push(a);}
    for(const img of sc.presentation?.additionalImages||[]){const a=candidate(p,'oneshot',img?.se?.src);if(a)result.push(a);}
    return result;
  }
  function targets(p){
    const scenes=p.document?.scenes||[],i=Math.max(0,Math.min(scenes.length-1,Math.trunc(p.index||0)));
    let start=i,end=i;try{const b=p._simultaneousBounds?.(i);if(b){start=b.start;end=b.end;}}catch{}
    const picks=[],seen=new Set(),n={oneshot:0,bgm:0,ambient:0};
    const add=a=>{if(!a||seen.has(a.key)||n[a.channel]>=LIMIT[a.channel])return;seen.add(a.key);n[a.channel]++;picks.push(a);};
    // The current reading unit, next four, then the previous unit. Never walk
    // the whole work or allocate from a far-away page. Ending is warmed nearby.
    for(const j of new Set([start,i,end+1,end+2,end+3,end+4,Math.max(0,start-1)]))for(const a of forScene(p,j))add(a);
    if(scenes.length-1-end<=4)for(const cmd of p.document?.ending?.audio||[])if(['start','play'].includes(cmd.action||'play'))add(candidate(p,cmd.channel,cmd.src));
    return picks;
  }
  function warm(p){
    const s=state(p);if(!s?.managed||s.closing||p.destroyed)return;
    stopWarm(s);if(!visible())return;
    const plan=targets(p),want=new Set(plan.map(x=>x.key)),epoch=s.warmEpoch;
    const tick=()=>{
      s.warmTimer=0;if(state(p)!==s||s.warmEpoch!==epoch||s.closing||p.destroyed||!visible())return;
      while(plan.length){const spec=plan.shift();if(old._iosBankEntry.call(p,spec.channel,spec.src))continue;available(p,spec,'ahead',want);break;}
      if(plan.length)s.warmTimer=setTimeout(tick,100);
    };
    // Yield to visual presentation and never wait on metadata/play/decode.
    if(plan.length)s.warmTimer=setTimeout(tick,110);
  }
  function flushExits(except){for(const p of [...exits]){if(p===except)continue;exits.delete(p);if(!p.destroyed){note(p,'reader.handoff');try{p.destroy({preserveHost:true});}catch(e){note(p,'reader.handoff.error',{name:e?.name});}}}}
  function passiveClock(p,reason){
    const s=state(p),ctx=p.audioContext;if(!s||!ctx||s.closing||!visible()||s.clockTimer)return;
    const t=Number(ctx.currentTime)||0, at=now();s.clockTimer=setTimeout(()=>{s.clockTimer=0;if(state(p)!==s||p.destroyed||s.closing||p.audioContext!==ctx||!visible())return;const delta=(Number(ctx.currentTime)||0)-t;note(p,'context.clock',{reason,state:ctx.state,delta:Math.round(delta*1000)/1000,wallMs:Math.round(now()-at),...counts(p)});},550);
  }
  function setup(){
    if(!P||METHODS.some(k=>typeof P[k]!=='function')){log('adapter.incompatible',{missing:METHODS.filter(k=>typeof P?.[k]!=='function')});return false;}
    for(const k of METHODS)old[k]=P[k];
    P._prepareIOSMediaBank=function(...args){
      if(!this._iosStableMediaBank||!this.document)return old._prepareIOSMediaBank.apply(this,args);
      const specs=this._collectIOSMediaBankSpecs(), totals={oneshot:0,bgm:0,ambient:0};for(const a of specs.values())if(a.channel in LIMIT)totals[a.channel]++;
      let s=state(this);if(!s){s={id:++serial,warmEpoch:0,warmTimer:0,clockTimer:0,created:0,closing:false,managed:false};states.set(this,s);live.add(this);}
      this._disposeIOSMediaBank();
      s.managed=Object.keys(LIMIT).some(k=>totals[k]>LIMIT[k]);s.closing=false;s.total=specs.size;s.created=0;
      note(this,'bank.plan',{total:specs.size,totals,limited:s.managed,limits:LIMIT});
      if(!s.managed)return old._prepareIOSMediaBank.apply(this,args);
      // Large work: only the catalog is scanned. No media per source is created here.
      // The constructor's unused fallback pool need not have a source in this mode.
      for(const a of this.oneshotPool||[])releaseElement(this,a);this.oneshotPool=[];
      this._iosBankPrimed=false;return true;
    };
    P._primeIOSMediaBank=function(...args){const s=state(this);if(!s?.managed)return old._primeIOSMediaBank.apply(this,args);warm(this);return Promise.resolve(true);};
    P._disposeIOSMediaBank=function(...args){const s=state(this);stopWarm(s);if(!s?.managed)return old._disposeIOSMediaBank.apply(this,args);const n=this._iosAudioBank.size;for(const e of [...this._iosAudioBank.values()])release(this,e,'dispose',true);this._iosAudioBank.clear();this._iosPersistentEntry={bgm:null,ambient:null};this._iosBankPrimed=false;note(this,'bank.disposed',{released:n,...counts(this)});};
    P._playIOSBankOneShot=function(command,...args){
      const s=state(this);if(!s?.managed)return old._playIOSBankOneShot.call(this,command,...args);
      if(s.closing||this.destroyed)return true;
      const spec=candidate(this,'oneshot',command?.src);if(!spec)return old._playIOSBankOneShot.call(this,command,...args);
      const e=available(this,spec,'cue');if(!e){note(this,'cue.limit',{channel:'oneshot',...counts(this)});return true;}
      const wasActive=e.active;try{this._ensureIOSBankGain(e);note(this,'cue.play',{channel:'oneshot',...counts(this)});const ok=old._playIOSBankOneShot.call(this,command,...args);if(ok===false){note(this,'cue.bank-miss',{channel:'oneshot'});if(!wasActive)release(this,e,'cue-miss',true);}return true;}catch(err){note(this,'cue.error',{channel:'oneshot',name:err?.name});if(!wasActive)release(this,e,'cue-error',true);return true;}
    };
    P._startIOSBankPersistent=function(channel,command,...args){
      const s=state(this);if(!s?.managed)return old._startIOSBankPersistent.call(this,channel,command,...args);
      if(s.closing||this.destroyed)return true;
      const spec=candidate(this,channel,command?.src);if(!spec)return old._startIOSBankPersistent.call(this,channel,command,...args);
      const e=available(this,spec,'cue');if(!e){note(this,'cue.limit',{channel,...counts(this)});return true;}
      const wasActive=e.active;try{this._ensureIOSBankGain(e);note(this,'cue.play',{channel,...counts(this)});const ok=old._startIOSBankPersistent.call(this,channel,command,...args);if(ok===false){note(this,'cue.bank-miss',{channel});if(!wasActive)release(this,e,'cue-miss',true);}return true;}catch(err){note(this,'cue.error',{channel,name:err?.name});if(!wasActive){if(this._iosPersistentEntry?.[channel]===e)this.audioState[channel]=null;release(this,e,'cue-error',true);}return true;}
    };
    P._activateIOSBankEntry=function(e,opts={}){
      const s=state(this);if(!s?.managed||!e)return old._activateIOSBankEntry.call(this,e,opts);
      cancelPending(e);e.__r6bAwaiting=true;let opened=false;const start=Number(e.audio?.currentTime)||0;
      const result=old._activateIOSBankEntry.call(this,e,{...opts,onOpened:()=>{opened=true;e.__r6bAwaiting=false;cancelPending(e);note(this,'cue.open',{channel:e.channel});opts.onOpened?.();}});
      // Only never-started short SEs may be abandoned. Never time out a running
      // SE, BGM, fade, or seeked cue whose actual media timeline is progressing.
      if(e.channel==='oneshot'&&!opened&&result&&e.active){const token=e.__spActivationToken;e.__r6bStartTimer=setTimeout(()=>{e.__r6bStartTimer=0;if(state(this)!==s||s.closing||this.destroyed||opened||!e.active||e.__spActivationToken!==token)return;const a=e.audio;const progress=Math.abs((Number(a.currentTime)||0)-start);if(!a.paused&&!a.seeking&&progress>.045){note(this,'cue.pending-moving',{channel:e.channel});return;}note(this,'cue.start-timeout',{channel:e.channel});release(this,e,'unopened-se',true);},5000);}
      return result;
    };
    P._silenceIOSBankEntry=function(e,...args){cancelPending(e);if(e)e.__r6bAwaiting=false;return old._silenceIOSBankEntry.call(this,e,...args);};
    P._render=function(...args){const t=now(), result=old._render.apply(this,args);const s=state(this);if(s&&!s.closing){const ms=Math.round(now()-t);if(s.lastIndex!==this.index||ms>80){note(this,'reader.render',{ms,...counts(this)});s.lastIndex=this.index;}warm(this);}return result;};
    P._beginFromCover=function(...args){if(!this._iosStableMediaBank)return old._beginFromCover.apply(this,args);const t=now();note(this,'reader.start');const result=old._beginFromCover.apply(this,args);note(this,'reader.start.return',{ms:Math.round(now()-t),...counts(this)});const s=state(this);requestAnimationFrame(()=>{if(state(this)===s&&!this.destroyed)note(this,'reader.start.frame',{ms:Math.round(now()-t)});});return result;};
    P.unlockAudio=function(...args){const t=now(),result=old.unlockAudio.apply(this,args);const s=state(this);if(s&&!s.closing&&(!s.clockChecked||s.checkOnGesture)){s.clockChecked=true;s.checkOnGesture=false;note(this,'context.unlock',{ms:Math.round(now()-t),context:ctxInfo(this)});passiveClock(this,'reading-gesture');}return result;};
    P.load=function(...args){if(!this._iosStableMediaBank)return old.load.apply(this,args);flushExits(this);try{if(g.AhakoMangaBridge?.releaseIdleForTextReader?.())log('manga.idle-released');}catch(e){log('manga.idle-release.error',{name:e?.name});}const prev=state(this);if(prev){stopWarm(prev);clearTimeout(prev.clockTimer);prev.clockTimer=0;}const s=prev||{id:++serial,warmEpoch:0,warmTimer:0,clockTimer:0,created:0,managed:false};s.closing=false;s.clockChecked=false;s.lastIndex=undefined;states.set(this,s);live.add(this);exits.delete(this);const t=now();note(this,'reader.load',{scenes:args[0]?.scenes?.length});const result=old.load.apply(this,args);note(this,'reader.load.return',{ms:Math.round(now()-t),...counts(this)});warm(this);return result;};
    P.fadeOutAudio=function(...args){if(!this._iosStableMediaBank)return old.fadeOutAudio.apply(this,args);const s=state(this);if(s){s.closing=true;stopWarm(s);clearTimeout(s.clockTimer);s.clockTimer=0;exits.add(this);if(s.managed)for(const e of [...this._iosAudioBank.values()]){if(e.__r6bAwaiting&&(e.audio.paused||e.audio.seeking))release(this,e,'exit-unopened',true);else if(!e.active)release(this,e,'exit-idle');}note(this,'reader.fade-exit',counts(this));}return old.fadeOutAudio.apply(this,args);};
    P.destroy=function(...args){const s=state(this);if(!s||this.destroyed)return old.destroy.apply(this,args);s.closing=true;stopWarm(s);clearTimeout(s.clockTimer);s.clockTimer=0;exits.delete(this);live.delete(this);const before=counts(this),ctx=this.audioContext;try{return old.destroy.apply(this,args);}finally{for(const a of Object.values(this.audioEls||{}))releaseElement(this,a);note(this,'reader.destroy',{before,after:counts(this),context:ctx?.state||null});states.delete(this);}};
    // Release only a text reader already exiting. Do not change the 2D manga
    // bank, preload, BGM, SE, Dive, or return-to-page logic.
    const bridge=g.AhakoMangaBridge;if(bridge)for(const k of ['open','unlockAudio'])if(typeof bridge[k]==='function'){const fn=bridge[k];bridge[k]=function(...args){flushExits();return fn.apply(this,args);};}
    doc.addEventListener('visibilitychange',()=>{for(const p of live){const s=state(p);if(!s||s.closing)continue;if(!visible()){stopWarm(s);s.checkOnGesture=true;note(p,'visibility.hidden',{context:ctxInfo(p)});}else{note(p,'visibility.visible',{context:ctxInfo(p)});warm(p);passiveClock(p,'foreground');}}});
    g.addEventListener('pagehide',e=>{for(const p of live){const s=state(p);stopWarm(s);if(s)s.checkOnGesture=true;}if(!e.persisted){flushExits();for(const p of [...live])if(!p.destroyed)try{p.destroy({preserveHost:true});}catch(err){note(p,'reader.pagehide.error',{name:err?.name});}}});
    g.addEventListener('pageshow',()=>{if(visible())for(const p of live)warm(p);});
    return true;
  }
  const old={};const installed=setup();g.AhakoAudioBankR6B={installed,logs:()=>rows.slice(),limits:LIMIT};
  log('diagnostic R6B',{installed,ua:nav.userAgent,limits:LIMIT});
  function mount(){if(!doc.body||doc.getElementById('ahakoAudioR6B'))return;const b=doc.createElement('button');b.id='ahakoAudioR6B';b.type='button';b.textContent='音診断 R6B';b.style.cssText='position:fixed;right:8px;top:100px;z-index:2147483645;font:12px system-ui;padding:6px;color:white;background:#222;border:1px solid #888;border-radius:6px';if(new URLSearchParams(window.location.search).get('audioDiag')!=='1'){b.hidden=true;b.style.display='none';}const p=doc.createElement('div');p.hidden=true;p.style.cssText='position:fixed;inset:10% 4%;z-index:2147483647;overflow:auto;padding:12px;background:white;color:#111;font:14px system-ui';const title=doc.createElement('p');title.textContent='R6B 音声枠・表示診断（再生処理は行いません）';const area=doc.createElement('textarea');area.readOnly=true;area.style.cssText='display:block;width:100%;height:66%;font:11px monospace;color:#111;background:white';const refresh=()=>{area.value=rows.join('\n');};const btn=(label,fn)=>{const x=doc.createElement('button');x.type='button';x.textContent=label;x.style.margin='5px';x.addEventListener('click',fn);return x;};p.append(title,btn('ログ更新',refresh),btn('コピー',async()=>{refresh();try{await nav.clipboard.writeText(area.value);}catch{area.focus();area.select();}}),btn('閉じる',()=>{p.hidden=true;}),area);b.addEventListener('click',()=>{refresh();p.hidden=false;});for(const el of [b,p])for(const type of ['pointerdown','pointerup','touchstart','touchend','click','keydown'])el.addEventListener(type,e=>e.stopPropagation());doc.body.append(b,p);}
  if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
