/* AHAKO R6A: foreground audio recovery. No authored SE is replayed here. */
(() => {
  'use strict';
  const g=window, doc=g.document, nav=g.navigator;
  if(g.AhakoAudioRecovery)return;
  const ios=/iPad|iPhone|iPod/.test(nav.userAgent)||(nav.platform==='MacIntel'&&nav.maxTouchPoints>1);
  const owners=new Set(), rows=[], started=performance.now();
  let epoch=0, pending=false, coldText=true, lastNudge=-1, probe=null, lastTrusted=-Infinity;
  let hidden=doc.visibilityState==='hidden', session;try{session=nav.audioSession;}catch{}
  const visible=()=>!doc.hidden&&doc.visibilityState!=='hidden';
  function log(name,data={}){
    rows.push(Math.round(performance.now()-started)+'ms '+name+' '+JSON.stringify(data));
    if(rows.length>400)rows.shift();
  }
  function call(o,k,otherwise){try{return o.spec[k]?.()??otherwise;}catch{return otherwise;}}
  function active(o){return owners.has(o)&&call(o,'active',false);}
  function current(m){try{return m.valid()&&!m.audio.ended&&!m.audio.error&&!m.audio.seeking&&!m.audio.muted;}catch{return false;}}
  function trusted(){return nav.userActivation?.isActive===true||nav.userActivation?.isActive===undefined&&performance.now()-lastTrusted<750;}
  function summarize(ctx){return ctx?{state:ctx.state,time:Math.round((Number(ctx.currentTime)||0)*1000)/1000}:null;}
  function capture(o){
    o.before=[];o.stalled=false;
    if(!active(o))return;
    for(const m of call(o,'persistent',[])){
      const a=m.audio;
      // A paused but already-progressed active track may have been paused by
      // the OS just before visibilitychange. Never retry a not-yet-started cue.
      if(current(m)&&(!a.paused||a.currentTime>.05))o.before.push({m,src:a.src,at:a.currentTime,attempts:new Set(),pending:false});
    }
    log('recovery.snapshot',{owner:o.label,context:summarize(call(o,'context',null)),persistent:o.before.map(x=>({channel:x.m.channel,time:x.at,paused:x.m.audio.paused}))});
  }
  function cleanupProbe(reason){
    const p=probe;if(!p)return;probe=null;clearTimeout(p.timer);
    try{p.a.removeEventListener('ended',p.ended);p.a.pause();p.a.removeAttribute('src');p.a.load();}catch{}
    log('recovery.mediaProbe.end',{reason});
  }
  function mark(reason){
    if(!ios)return;
    if(!pending){epoch++;pending=true;for(const o of owners)capture(o);}
    log('recovery.interruption',{reason,epoch,visibility:doc.visibilityState,session:session?.state});
    cleanupProbe('interruption');
  }
  function prime(ctx){
    // Silent single-sample render-path nudge only; no music, no oscillator,
    // and no persistent connection.
    try{
      const s=ctx.createBufferSource();s.buffer=ctx.createBuffer(1,1,Math.max(8000,ctx.sampleRate||44100));
      s.connect(ctx.destination);s.onended=()=>{try{s.disconnect();}catch{}};s.start(0);
    }catch{}
  }
  function resumeContext(o,reason,gesture){
    const ctx=call(o,'context',null);if(!ctx)return;
    if(o.contextJob?.ctx===ctx&&o.contextJob?.epoch===epoch){if(gesture)prime(ctx);return;}
    if(ctx.state==='closed'){log('recovery.context.closed',{owner:o.label,reason});return;}
    const token={ctx,epoch}, at=performance.now(), t=Number(ctx.currentTime)||0;
    o.contextJob=token;
    const live=()=>owners.has(o)&&visible()&&o.contextJob===token&&epoch===token.epoch&&call(o,'context',null)===ctx;
    let settled=false;
    log('recovery.context.begin',{owner:o.label,reason,gesture,...summarize(ctx)});
    if(gesture)prime(ctx);
    try{Promise.resolve(ctx.resume()).then(()=>{settled=true;if(live())log('recovery.context.resolved',{owner:o.label,state:ctx.state,ms:Math.round(performance.now()-at)});}).catch(e=>{settled=true;if(live())log('recovery.context.reject',{owner:o.label,name:e?.name});});}
    catch(e){settled=true;log('recovery.context.reject',{owner:o.label,name:e?.name});}
    // Clock movement is diagnostic only: advancing time does not prove the
    // hardware is actually audible. Never destroy a live audio graph.
    setTimeout(()=>{
      if(!live()){if(o.contextJob===token)o.contextJob=null;return;}
      const delta=(Number(ctx.currentTime)||0)-t;
      o.stalled=ctx.state!=='running'||delta<=.025;
      log('recovery.context.clock',{owner:o.label,reason,state:ctx.state,delta:Math.round(delta*1000)/1000,wallMs:Math.round(performance.now()-at),resumeSettled:settled,clockMoving:delta>.025});
      o.contextJob=null;
    },500);
  }
  function restoreMedia(o,phase){
    if(!active(o)||!visible())return;
    for(const r of o.before||[]){
      const {m}=r,a=m.audio;
      if(!current(m)||a.src!==r.src||!a.paused||r.pending||r.attempts.has(phase))continue;
      r.attempts.add(phase);r.pending=true;const ticket=epoch;
      log('recovery.track.resume',{owner:o.label,channel:m.channel,phase,time:a.currentTime});
      let timer=setTimeout(()=>{r.pending=false;if(owners.has(o)&&epoch===ticket)log('recovery.track.timeout',{owner:o.label,channel:m.channel});},700);
      const done=(e)=>{clearTimeout(timer);r.pending=false;if(owners.has(o)&&epoch===ticket)log(e?'recovery.track.reject':'recovery.track.resolved',{owner:o.label,channel:m.channel,paused:a.paused,name:e?.name,time:a.currentTime});};
      // Do not seek, change loop/volume/mute, or start a different cue.
      try{Promise.resolve(a.play()).then(()=>done()).catch(done);}catch(e){done(e);}
    }
  }
  // Zero-filled 80ms PCM WAV, unmuted at unity. It briefly requests the
  // native media route, as the existing manga authorization bank does.
  function silentWav(){
    const count=640, b=new ArrayBuffer(44+count*2), v=new DataView(b);
    const str=(off,s)=>{for(let i=0;i<s.length;i++)v.setUint8(off+i,s.charCodeAt(i));};
    str(0,'RIFF');v.setUint32(4,b.byteLength-8,true);str(8,'WAVE');str(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,16000,true);v.setUint16(32,2,true);v.setUint16(34,16,true);str(36,'data');v.setUint32(40,count*2,true);
    return 'data:audio/wav;base64,'+btoa(String.fromCharCode(...new Uint8Array(b)));
  }
  function nudge(reason,force=false,allowPlaying=false){
    if(!ios||!visible()||probe||!force&&lastNudge===epoch)return;
    if(!force&&!allowPlaying&&[...owners].some(o=>active(o)&&call(o,'playing',false))){log('recovery.mediaProbe.skip',{reason:'active-media'});return;}
    lastNudge=epoch;
    try{
      const a=new Audio(silentWav());a.preload='auto';a.muted=false;a.volume=1;a.loop=false;a.playsInline=true;
      const p={a,ended:()=>{if(probe===p)cleanupProbe('ended');},timer:0};probe=p;
      a.addEventListener('ended',p.ended);p.timer=setTimeout(()=>{if(probe===p)cleanupProbe('timeout');},600);
      log('recovery.mediaProbe.play',{reason,epoch});
      Promise.resolve(a.play()).then(()=>{if(probe===p)log('recovery.mediaProbe.resolved',{paused:a.paused});}).catch(e=>{if(probe===p){log('recovery.mediaProbe.reject',{name:e?.name});cleanupProbe('reject');}});
    }catch(e){cleanupProbe('error');log('recovery.mediaProbe.reject',{name:e?.name});}
  }
  function foreground(reason){
    if(!ios||!visible()||!pending)return;
    log('recovery.foreground',{reason,epoch,session:session?.state});
    for(const o of owners){
      if(!active(o)||o.foregroundEpoch===epoch)continue;
      o.foregroundEpoch=epoch;
      resumeContext(o,reason,false);restoreMedia(o,'foreground');
    }
  }
  function gesture(o,reason,options={}){
    if(!ios||!visible()||!owners.has(o)||!trusted()||(!active(o)&&!options.allowInactive))return false;
    const cold=options.cold&&coldText;
    if(cold)coldText=false;
    const retryStall=o.stalled&&o.gestureEpoch===epoch&&lastNudge!==epoch;
    if(!retryStall){
      // A routine manga gesture in a fresh, non-interrupted session changes
      // absolutely nothing; its proven 2D authorization path is sufficient.
      if(!cold&&!pending&&(epoch===0||o.foregroundEpoch!==epoch))return false;
      if(!cold&&o.gestureEpoch===epoch)return false;
    }
    o.gestureEpoch=epoch;
    log('recovery.gesture',{owner:o.label,reason,epoch,cold:!!cold});
    nudge(reason,false,!!o.stalled);
    resumeContext(o,reason,true);restoreMedia(o,'gesture');
    pending=false;
    return true;
  }
  function register(label,spec){
    const o={label,spec,before:[],foregroundEpoch:-1,gestureEpoch:-1,contextJob:null};
    if(ios){for(const old of owners)if(old.label===label){owners.delete(old);old.before=[];old.contextJob=null;}owners.add(o);}
    return {gesture:(reason,options)=>gesture(o,reason,options),dispose(){owners.delete(o);o.before=[];o.contextJob=null;if(!owners.size)cleanupProbe('reader-disposed');},observe(reason){if(!owners.has(o))return;const ctx=call(o,'context',null);log('recovery.context.snapshot',{owner:label,reason,context:summarize(ctx)});}};
  }
  function manual(event){
    if(!ios||!visible()||!(event?.isTrusted||trusted()))return false;
    const live=[...owners].filter(active);if(!live.length){log('recovery.manual.skip',{reason:'no-active-reader'});return false;}
    log('recovery.manual',{epoch,owners:live.map(o=>o.label)});
    nudge('manual',true);
    for(const o of live){resumeContext(o,'manual',true);restoreMedia(o,'manual');}
    return true;
  }
  g.AhakoAudioRecovery={register,manual,logs:()=>rows.slice(),ios};
  if(!ios)return;
  log('diagnostic R6A',{ua:nav.userAgent,standalone:!!nav.standalone,session:session?.state||'unavailable',visibility:doc.visibilityState});
  for(const type of ['pointerup','touchend','click','keydown'])doc.addEventListener(type,e=>{if(e.isTrusted)lastTrusted=performance.now();},{capture:true,passive:true});
  doc.addEventListener('visibilitychange',()=>{const next=!visible();if(next&&!hidden)mark('visibility.hidden');if(!next&&hidden)foreground('visibility.visible');hidden=next;});
  g.addEventListener('pagehide',()=>{mark('pagehide');});
  g.addEventListener('pageshow',e=>{if(e.persisted&&!pending)mark('pageshow.persisted');if(e.persisted||pending)foreground('pageshow');});
  g.addEventListener('focus',()=>foreground('focus'));
  try{session?.addEventListener('statechange',()=>{log('recovery.session',{state:session.state});if(session.state==='interrupted')mark('audioSession.interrupted');else foreground('audioSession.'+session.state);});}catch{}

  // Adapter is installed after the existing text core/diagnostic modules.
  // Only the stable public unlock/destroy methods are wrapped; do not replace
  // the user's current core or move media between AudioContexts.
  const core=g.ScenePlayerCore?.prototype, leases=new WeakMap();
  function textMedia(p){
    const result=[];
    for(const channel of ['bgm','ambient']){
      const state=p.audioState?.[channel],entry=p._iosPersistentEntry?.[channel];
      const a=entry?.audio||p.audioEls?.[channel], token=entry?.__spActivationToken;
      if(!state||!a||entry&&!entry.active||Number(state.volume)===0||entry?.targetVolume===0)continue;
      result.push({channel,audio:a,valid:()=>!p.destroyed&&!p.ended&&!p.muted&&p.audioPlaybackArmed&&p.audioState?.[channel]===state&&(entry?p._iosPersistentEntry?.[channel]===entry&&entry.active&&entry.__spActivationToken===token&&entry.targetVolume!==0:p.audioEls?.[channel]===a)});
    }
    return result;
  }
  if(core&&typeof core.unlockAudio==='function'&&typeof core.destroy==='function'){
    const oldUnlock=core.unlockAudio,oldDestroy=core.destroy;
    if(typeof core._ensureAudioContext==='function'){
      const oldEnsure=core._ensureAudioContext;
      core._ensureAudioContext=function(...args){
        if(this.audioContext?.state==='closed'){
          const attached=this.audioSourceNodes?.size||this.audioGainNodes?.size||[...(this._iosAudioBank?.values?.()||[])].some(e=>e.sourceNode||e.gainNode)||this._bufferOneShots?.size||Object.values(this._bufferPersistent||{}).some(Boolean);
          if(!attached){this.audioContext=null;log('recovery.context.recreate',{owner:'text',reason:'closed-no-graph'});}
          else if(!this._r6aClosedLogged){this._r6aClosedLogged=true;log('recovery.context.rebuildRequired',{owner:'text',reason:'closed-with-graph'});}
        }
        return oldEnsure.apply(this,args);
      };
    }
    core.unlockAudio=function(...args){
      let h=leases.get(this);
      if(!h){const p=this;h=register('text',{
        active:()=>!p.destroyed&&!p.ended&&p.audioPlaybackArmed&&!p.muted,
        context:()=>p.audioContext,
        persistent:()=>textMedia(p),
        playing:()=>textMedia(p).some(m=>current(m)&&!m.audio.paused)||[...(p._iosAudioBank?.values?.()||[])].some(e=>e.active&&!e.audio?.paused&&!e.audio?.muted)||[...(p.oneshots||[])].some(a=>!a.paused&&!a.muted)
      });leases.set(this,h);}
      const reading=!this.muted&&(args[0]===true||this.audioPlaybackArmed);
      const attempted=reading&&h.gesture('text.unlock',{cold:args[0]===true,allowInactive:args[0]===true});
      const result=oldUnlock.apply(this,args);if(attempted)h.observe('after-unlock');return result;
    };
    core.destroy=function(...args){leases.get(this)?.dispose();leases.delete(this);return oldDestroy.apply(this,args);};
    log('recovery.adapter',{owner:'text',installed:true});
  }else log('recovery.adapter',{owner:'text',installed:false});

  function mount(){
    if(!doc.body||doc.getElementById('ahakoRecoveryR6A'))return;
    const b=doc.createElement('button');b.id='ahakoRecoveryR6A';b.type='button';b.textContent='音復旧 R6A';
    b.style.cssText='position:fixed;right:8px;top:100px;z-index:2147483645;font:12px system-ui;padding:6px;color:#fff;background:#222;border:1px solid #888;border-radius:6px;';
    const p=doc.createElement('div');p.hidden=true;p.style.cssText='position:fixed;inset:10% 4%;z-index:2147483647;overflow:auto;padding:12px;background:#fff;color:#111;font:14px system-ui;border:1px solid #888;';
    const title=doc.createElement('p');title.textContent='音声復帰診断 R6A（文字・漫画共通）';
    const area=doc.createElement('textarea');area.readOnly=true;area.style.cssText='display:block;width:100%;height:60%;font:11px monospace;color:#111;background:#fff;';
    const btn=(label,fn)=>{const x=doc.createElement('button');x.type='button';x.textContent=label;x.style.margin='5px';x.addEventListener('click',fn);return x;};
    const refresh=()=>{area.value=rows.join('\n');};
    p.append(title,btn('復旧を試す',e=>{manual(e);refresh();setTimeout(()=>{if(!p.hidden)refresh();},750);}),btn('ログ更新',refresh),btn('コピー',async()=>{refresh();try{await nav.clipboard.writeText(area.value);}catch{area.focus();area.select();}}),btn('閉じる',()=>p.hidden=true),area);
    b.addEventListener('click',()=>{refresh();p.hidden=false;});for(const el of [b,p])for(const type of ['pointerdown','pointerup','touchstart','touchend','click','keydown'])el.addEventListener(type,e=>e.stopPropagation());doc.body.append(b,p);
  }
  if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
