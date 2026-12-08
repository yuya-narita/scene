// Scene audio follows the committed page; camera-node music starts once and persists.
export function pageEffects(layer,soundButton){
  let scenes=[], index=-1, inside=false, visible=false, muted=false;
  const tracks=new Map(), effects=new Set(), retiring=new Set();
  const fired=new Set(), started=new Set();
  function valid(src){
    try{const url=new URL(src,location.href);
      return (url.origin===location.origin && ['blob:','http:','https:'].includes(url.protocol)) ||
        (url.origin==='https://scene-studio-api.a-hako.workers.dev' && url.pathname.startsWith('/asset/'));
    }catch{return false;}
  }
  function stop(item){item.audio.pause();cancelAnimationFrame(item.fade);item.audio.removeAttribute('src');item.audio.load();retiring.delete(item);}
  function ramp(item,to,seconds,done){
    cancelAnimationFrame(item.fade);
    const from=item.audio.volume,start=performance.now();
    const step=now=>{
      const t=seconds>0?Math.max(0,Math.min(1,(now-start)/(seconds*1000))):1;
      item.audio.volume=from+(to-from)*t;
      if(t<1)item.fade=requestAnimationFrame(step);else done?.();
    };step(start);
  }
  function play(cmd,fade=0){
    if(!cmd.src||!valid(cmd.src))return;
    const audio=new Audio(cmd.src),item={audio,cmd};audio.loop=!['se','oneshot'].includes(cmd.channel)&&cmd.loop!==false;
    audio.muted=muted;audio.volume=0;
    if(cmd.startAt>0)audio.currentTime=Number(cmd.startAt);
    audio.play().catch(e=>{if(e.name==='NotAllowedError'){item.blocked=true;soundButton.textContent='音を再生';}});ramp(item,Math.max(0,Math.min(1,cmd.volume??1)),fade);
    return item;
  }
  function once(cmd){const item=play(cmd);if(item){effects.add(item);item.audio.onended=()=>{effects.delete(item);stop(item);};}}
  function music(){
    for(const channel of ['bgm','ambient']){
      let desired=null;
      if(visible)for(let i=0;i<=index;i++)for(const cmd of scenes[i]?.audio||[]){
        if(cmd.channel!==channel)continue;
        if(cmd.action==='stop')desired=null;
        if(['start','play'].includes(cmd.action)){
          if(cmd.mangaScope==='dive-continue'&&!started.has(cmd)){if(i===index&&inside)started.add(cmd);else continue;}
          if(cmd.mangaScope==='node'&&!started.has(cmd))continue;
          desired=cmd;
        }
      }
      if(desired?.mangaScope==='dive'&&!inside)desired=null;
      const old=tracks.get(channel);if(old?.cmd===desired||(!old&&!desired))continue;
      if(old){tracks.delete(channel);retiring.add(old);ramp(old,0,visible?((old.cmd.fadeOut??(old.cmd.mangaScope==='dive'?300:0))/1000):0,()=>stop(old));}
      if(desired){const item=play(desired,(desired.fadeIn??(desired.mangaScope==='dive'?300:0))/1000);if(item)tracks.set(channel,item);}
    }
  }
  function render(trigger){
    music();const scene=scenes[index],show=visible&&scene?.text&&(!scene.mangaTextDive||inside);
    layer.hidden=!show;layer.textContent=show?scene.text:'';
    if(show&&trigger&&scene.mangaTextEffect!=='none')layer.animate([{opacity:0},{opacity:1}],{duration:400});
    if(visible&&trigger)for(const cmd of scene?.audio||[]){
      if(['se','oneshot'].includes(cmd.channel)&&cmd.action!=='stop'&&cmd.mangaScope!=='node'&&cmd.src&&((cmd.mangaScope==='dive')===(trigger==='dive')))once(cmd);
    }
  }
  soundButton.onclick=()=>{
    const blocked=[...tracks.values(),...effects].filter(i=>i.blocked);
    if(blocked.length){for(const i of blocked){i.blocked=false;i.audio.play().catch(()=>{i.blocked=true;});}soundButton.textContent='♪';return;}
    muted=!muted;soundButton.setAttribute('aria-pressed',String(muted));soundButton.textContent=muted?'音 OFF':'♪';for(const i of [...tracks.values(),...effects,...retiring])i.audio.muted=muted;};
  return {
    load(value){started.clear();scenes=value||[];soundButton.hidden=!scenes.some(s=>s?.audio?.some(a=>a.src));},
    words(scene){if(index>=0){Object.assign(scenes[index],scene);render(null);}},
    page(n){const change=n!==index||!visible;if(change){for(const e of effects)stop(e);effects.clear();inside=false;}index=n;visible=true;render(change?'page':null);},
    position(p){
      if(!visible||!inside)return;
      let updateMusic=false;
      for(const cmd of scenes[index]?.audio||[]){
        if(cmd.mangaScope!=='node'||!cmd.src||cmd.action==='stop'||!Number.isInteger(cmd.mangaNode)||p<cmd.mangaNode)continue;
        if(['se','oneshot'].includes(cmd.channel)){if(!fired.has(cmd)){fired.add(cmd);once(cmd);}}
        else if(['bgm','ambient'].includes(cmd.channel)&&!started.has(cmd)){started.add(cmd);updateMusic=true;}
      }
      if(updateMusic)music();
    },
    dive(v){if(v===inside)return;inside=v;fired.clear();if(!v){for(const e of effects)if(e.cmd.mangaScope==='node'||e.cmd.mangaScope==='dive'){stop(e);effects.delete(e);}}render(v?'dive':null);},
    hide(){visible=false;inside=false;started.clear();render(null);for(const i of [...effects,...retiring])stop(i);effects.clear();}
  };
}
