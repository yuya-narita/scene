(() => {
  const root = new URL('../', document.currentScript.src);
  const reader = new URL('manga-reader/immersive.html?v=manga-audio-r5d2d-uihide1', root);
  const shelf = new URL('bookstore/manga/', root);
  const workAssets = new URL('works/', shelf);

  const apiOrigin='https://scene-studio-api.a-hako.workers.dev';
  function hostedWork(source){
    if(!source)return false;
    const u=new URL(source,root);
    return u.origin===apiOrigin && /^\/work\/[a-z0-9_-]+(?:\/access)?$/i.test(u.pathname);
  }
  function hostedImage(url){
    return url.origin===apiOrigin && /^\/asset\/[a-z0-9_-]+\.(?:png|webp|jpe?g)$/i.test(url.pathname) && !url.search && !url.hash;
  }
  function resourcesFor(resources, source, owned) {
    if (!resources || typeof resources !== 'object' || Array.isArray(resources)) {
      throw new Error('漫画の画像一覧がありません。');
    }
    const directory = source && new URL('assets/', source);
    return Object.fromEntries(Object.entries(resources).map(([id, path]) => {
      if (typeof path !== 'string') throw new Error('漫画の画像参照が無効です。');
      const url = new URL(path, source || location.href);
      const valid = hostedWork(source)||owned&&hostedImage(url) ? hostedImage(url) : source
        ? url.origin === directory.origin && url.pathname.startsWith(directory.pathname)
          && !url.search && !url.hash && /^assets\/[a-z0-9_-]+\.(?:webp|jpe?g)$/i.test(path)
        : url.protocol === 'blob:' && url.origin === location.origin;
      if (!valid) throw new Error('漫画の画像が作品に含まれていません。');
      return [id, url.href];
    }));
  }

  // Ending media is owned by the outer reader, not the page iframe. The
  // hosted reader removes its manga dialog before showing the commerce shell.
  const mangaBank={slots:[],ready:false,pending:false,busy:false,generation:0};
  const bankHistory=[];
  const iosBankDevice=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  function bankLog(name,data={}){bankHistory.push({name,data:{...data,parentTime:Math.round(performance.now())}});if(bankHistory.length>200)bankHistory.shift();}
  function refreshMangaBank(){mangaBank.ready=mangaBank.slots.some(s=>s.ready);mangaBank.pending=mangaBank.slots.some(s=>s.pending);mangaBank.busy=mangaBank.ready&&!mangaBank.slots.some(s=>s.ready&&!s.busy);}
  function resetMangaBank(){mangaBank.generation++;for(const slot of mangaBank.slots){slot.ready=false;slot.pending=false;slot.busy=false;const a=slot.media;a.onended=null;a.pause();a.removeAttribute('src');a.load();}mangaBank.slots=[];refreshMangaBank();}
  function prepareMangaBank(reason){
    if(!iosBankDevice||navigator.userActivation?.isActive===false)return;
    const token=mangaBank.generation;
    for(let id=0;id<4;id++){
      if(mangaBank.slots.some(s=>s.id===id&&(s.ready||s.pending)))continue;
      const a=new Audio(),slot={id,media:a,ready:false,pending:true,busy:false};mangaBank.slots=mangaBank.slots.filter(s=>s.id!==id);mangaBank.slots.push(slot);refreshMangaBank();a.preload='auto';a.muted=false;a.volume=1;
      a.src='data:audio/wav;base64,UklGRsQPAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YaAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA';
      bankLog('bank.parent.prepare',{reason,slot:id,activation:navigator.userActivation?.isActive});
      const reject=e=>{if(token!==mangaBank.generation)return;slot.pending=false;slot.ready=false;a.pause();a.removeAttribute('src');a.load();refreshMangaBank();bankLog('bank.parent.reject',{slot:id,name:e?.name,message:e?.message});};
      try{a.play().then(()=>{if(token!==mangaBank.generation)return;a.pause();slot.pending=false;slot.ready=true;refreshMangaBank();bankLog('bank.parent.ready',{slot:id,readyCount:mangaBank.slots.filter(s=>s.ready).length});}).catch(reject);}catch(e){reject(e);}
    }
  }
  const musicBank={slots:[],ready:false,pending:false,busy:false,generation:0};
  function refreshMusicBank(){musicBank.ready=musicBank.slots.some(s=>s.ready);musicBank.pending=musicBank.slots.some(s=>s.pending);musicBank.busy=musicBank.ready&&!musicBank.slots.some(s=>s.ready&&!s.busy);}
  function resetMusicBank(){musicBank.generation++;for(const slot of musicBank.slots){slot.ready=false;slot.pending=false;slot.busy=false;const a=slot.media;a.onended=null;a.pause();a.removeAttribute('src');a.load();}musicBank.slots=[];refreshMusicBank();}
  function prepareMusicBank(reason){
    if(!iosBankDevice||navigator.userActivation?.isActive===false)return;
    const token=musicBank.generation;
    for(let id=0;id<2;id++){
      if(musicBank.slots.some(s=>s.id===id&&(s.ready||s.pending)))continue;
      const a=new Audio(),slot={id,media:a,ready:false,pending:true,busy:false};musicBank.slots=musicBank.slots.filter(s=>s.id!==id);musicBank.slots.push(slot);refreshMusicBank();a.preload='auto';a.muted=false;a.volume=1;
      a.src='data:audio/wav;base64,UklGRsQPAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YaAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA';
      bankLog('music.parent.prepare',{reason,slot:id,activation:navigator.userActivation?.isActive});
      const reject=e=>{if(token!==musicBank.generation)return;slot.pending=false;slot.ready=false;a.pause();a.removeAttribute('src');a.load();refreshMusicBank();bankLog('music.parent.reject',{slot:id,name:e?.name,message:e?.message});};
      try{a.play().then(()=>{if(token!==musicBank.generation)return;a.pause();slot.pending=false;slot.ready=true;refreshMusicBank();bankLog('music.parent.ready',{slot:id,readyCount:musicBank.slots.filter(s=>s.ready).length});}).catch(reject);}catch(e){reject(e);}
    }
  }
  let mangaContext;
  function unlockAudio(){
    prepareMangaBank("parentUnlock");prepareMusicBank("parentUnlock");
    try{
      const C=window.AudioContext||window.webkitAudioContext;
      if(!C)return null;
      if(!mangaContext||mangaContext.state==='closed')mangaContext=new C();
      if(mangaContext.state!=='running')mangaContext.resume().catch(()=>{});
      return mangaContext;
    }catch{return null;}
  }
  let endingSession = null, retainedClose=null;
  function closeRetained(){const close=retainedClose;retainedClose=null;close?.();}
  function stopEndingAudio(){
    endingSession?.dispose();
    endingSession=null;
  }
  function prepareEndingAudio(doc){
    stopEndingAudio();
    const items=[];
    for(const cmd of doc?.ending?.audio||[]){
      if(cmd?.channel!=='oneshot'||!cmd.src||!['play','start'].includes(cmd.action||'play'))continue;
      let url;try{url=new URL(cmd.src,location.href);}catch{continue;}
      if(!((url.origin===location.origin&&['http:','https:','blob:'].includes(url.protocol))||
        (url.origin===apiOrigin&&url.pathname.startsWith('/asset/'))))continue;
      const audio=new Audio(url.href);audio.preload='auto';audio.loop=false;
      audio.volume=Math.max(0,Math.min(1,Number.isFinite(Number(cmd.volume))?Number(cmd.volume):1));
      items.push({audio,cmd,primed:false,priming:false});
    }
    let active=false,disposed=false,epoch=0,button=null,screenTarget=null;
    // Do not attempt a muted play/pause unlock: iOS may permit muted playback
    // without granting subsequent audible playback. Start on the final gesture.
    function prime(){
      const ctx=unlockAudio();if(!ctx)return;
      for(const item of items)if(!item.bufferPromise)item.bufferPromise=fetch(item.audio.src).then(r=>{if(!r.ok)throw Error('audio');return r.arrayBuffer();}).then(b=>ctx.decodeAudioData(b)).catch(()=>null);
    }
    function stop(){
      active=false;epoch++;button?.remove();button=null;screenTarget=null;
      for(const item of items){try{item.node?.stop();}catch{}item.node=null;const a=item.audio;item.blocked=false;a.pause();a.muted=false;try{a.currentTime=0;}catch{}}
    }
    function play(screen){
      if(disposed||!items.length)return;
      if(screen)screenTarget=screen;
      function offer(){
        if(!active||!screenTarget||!items.some(i=>i.blocked))return;
        if(!button){
          button=document.createElement('button');button.type='button';button.textContent='♪ エンディング曲を再生';
          button.style.cssText='position:absolute;top:16px;right:16px;z-index:100;padding:10px 14px;border-radius:20px;background:#222;color:#fff;border:1px solid #aaa;pointer-events:auto;';
          button.onclick=()=>{const token=epoch;Promise.all(items.filter(i=>i.blocked).map(i=>retry(i,token))).then(()=>{if(active&&token===epoch&&!items.some(i=>i.blocked)){button?.remove();button=null;}});};
          screenTarget.append(button);
        }
      }
      async function retry(item,token){
        if(mangaContext?.state==='running'&&item.bufferPromise){
          const buffer=await item.bufferPromise;
          if(!active||token!==epoch)return;
          if(buffer&&mangaContext.state==='running'){
            try{const n=mangaContext.createBufferSource(),g=mangaContext.createGain();n.buffer=buffer;g.gain.value=item.audio.volume;n.connect(g);g.connect(mangaContext.destination);item.node=n;n.onended=()=>{n.disconnect();g.disconnect();if(item.node===n)item.node=null;};n.start(0,Math.min(Math.max(0,Number(item.cmd.startAt)||0),buffer.duration));item.blocked=false;return;}catch{}
          }
        }
        const a=item.audio;a.muted=false;
        try{a.currentTime=Math.max(0,Number(item.cmd.startAt)||0);}catch{}
        let result;try{result=a.play();}catch{if(active&&token===epoch)item.blocked=true;return Promise.resolve();}
        return Promise.resolve(result).then(()=>{if(active&&token===epoch)item.blocked=false;}).catch(()=>{if(active&&token===epoch)item.blocked=true;});
      }
      if(active){offer();return;}
      active=true;const token=++epoch;
      Promise.all(items.map(i=>retry(i,token))).then(()=>{if(active&&token===epoch)offer();});
    }
    function dispose(){stop();disposed=true;for(const {audio:a} of items){a.removeAttribute('src');a.load();}}
    endingSession={source:doc?.ending,prime,play,stop,dispose};
    return endingSession;
  }
  window.addEventListener('pagehide',()=>{closeRetained();stopEndingAudio();resetMangaBank();resetMusicBank();});

  function clonePlayerSection(id) {
    const section = document.getElementById(id).cloneNode(true);
    section.removeAttribute('id');
    for (const node of section.querySelectorAll('[id]')) {
      node.dataset.playerPart = node.id;
      node.removeAttribute('id');
    }
    return section;
  }

  function playerScreens(doc, source, preserveCoverActions = false) {
    const intro = clonePlayerSection('publicIntro');
    const ending = clonePlayerSection('publicEnding');
    const part = (screen, id) => screen.querySelector(`[data-player-part="${id}"]`);
    const cover = part(intro, 'publicIntroCover');
    const url = doc.cover?.src && new URL(doc.cover.src, root);
    if (url && (hostedWork(source)&&hostedImage(url) || url.origin === location.origin && (source
      ? url.pathname.startsWith(workAssets.pathname)
      : url.protocol === 'blob:'))) {
      cover.style.backgroundImage = `url(${JSON.stringify(url.href)})`;
      cover.style.backgroundSize=doc.cover?.imageFit==='cover'?'cover':'contain';
      intro.classList.add('has-manga-cover');
    }
    part(intro, 'publicIntroTitle').textContent = doc.title || '漫画';
    part(intro, 'publicIntroAuthor').textContent = doc.author || '';
    if(!preserveCoverActions)intro.querySelector('.public-reading-privacy')?.remove();
    const actions = intro.querySelector('.public-intro-actions');
    const hint = document.createElement('button');
    hint.type='button';
    hint.className = 'manga-cover-hint';
    hint.setAttribute('aria-label','表紙を開く');
    hint.textContent='読む';
    const guide=document.createElement('button');
    guide.type='button';guide.className='public-primary manga-start-guide';guide.textContent='タップしてはじめる';
    if(!preserveCoverActions)intro.dataset.startTrigger='tap';
    // The original cover already provides sharing. Never copy its share control into the transition layer.
    intro.querySelectorAll('[data-public-share], [data-work-share-id], .public-share-work').forEach(node=>node.remove());
    const note=intro.querySelector('[data-player-part="publicFirstReadNote"]');
    if(preserveCoverActions){
      // The public cover is already visible when Continue/Start is tapped.
      // Keep its current actions during the outgoing slide instead of showing
      // the bridge's generic start guide for a single frame.
      intro.classList.add('manga-cover-transition-snapshot');
      const original=document.getElementById('publicIntro');
      const originalActions=original.querySelector('.public-intro-actions');
      const copyStyle=(from,to,properties)=>{
        if(!from||!to)return;
        const computed=getComputedStyle(from);
        for(const name of properties)to.style.setProperty(name,computed.getPropertyValue(name),'important');
      };
      copyStyle(originalActions,actions,['display','flex-direction','flex-wrap','justify-content','align-items','gap','width','max-width','bottom','top','left','right','transform']);
      for(const button of actions.querySelectorAll('[data-player-part]')){
        const originalButton=document.getElementById(button.dataset.playerPart);
        if(button.hidden||!originalButton||getComputedStyle(originalButton).display==='none'){button.remove();continue;}
        copyStyle(originalButton,button,['display','width','min-width','max-width','height','min-height','padding','border','border-radius','background','color','-webkit-text-fill-color','font-size','font-family','font-weight','line-height','box-shadow','white-space','flex-shrink','opacity']);
        button.style.pointerEvents='none';
      }
      actions.inert=true;
    }else{
      actions.replaceChildren(guide);
      if(hostedWork(source)&&note&&!note.hidden)actions.append(note);
    }
    intro.append(hint);

    const label = part(ending, 'publicEndingLabel');
    label.textContent = '読了';
    label.hidden = false;
    const toCover = part(ending, 'publicEndingCover');
    return {intro,ending,hint,guide,toCover};
  }

  async function open(doc, {source,onClose,onEnd,onFinished,onPage,startAt=0,skipCover=false,owned=false,allowEndingAudio=true,retainPublicEnding=false} = {}) {
    closeRetained();
    const manga = doc?.extensions?.ahakoManga;
    if (!manga || (source && !source.startsWith(workAssets.href) && !hostedWork(source))) return false;
    if (manga.version !== 1) throw new Error('この漫画の形式には対応していません。');
    prepareMangaBank("open");prepareMusicBank("open");
    const endingSound=allowEndingAudio&&doc?.commerce?.ownCopyGate?.access!=='preview_lock' ? (endingSession?.source===doc.ending ? endingSession : prepareEndingAudio(doc)) : null;
    if(!endingSound)stopEndingAudio();
    const vertical=['vertical','webtoon'].includes(manga.project.readingDirection);
    const forward = vertical||manga.project.readingDirection==='ltr'?-1:1;
    const resources = resourcesFor(manga.resources, source, owned);
    const {onTap, positionSlide, settleSlide} = await import(new URL('shared/manga-input.mjs?v=manga-media-3', root));
    const previousTitle = document.title;
    const dialog = document.createElement('dialog');
    dialog.className = 'ahako-manga-dialog'+(vertical?' vertical-reading':'');
    dialog.setAttribute('aria-label', doc.title || '漫画 Player');
    const screens = playerScreens(doc,source,skipCover);
    let resumeButton=null;
    if(startAt>0&&!skipCover){
      resumeButton=document.createElement('button');resumeButton.type='button';resumeButton.className='public-secondary manga-resume';resumeButton.textContent='続きから読む';
      screens.intro.querySelector('.public-intro-actions').append(resumeButton);
    }
    const back = document.createElement('button');
    back.type = 'button';
    back.className = 'public-shelf-return manga-book-close';
    back.textContent = owned?'← 本棚へ':source?'← あ箱書店へ':'← ファイル選択へ';
    const endBack = back.cloneNode(true);
    screens.intro.append(back);
    screens.ending.append(endBack);
    const frame = document.createElement('iframe');
    frame.inert = true;
    frame.setAttribute('aria-hidden','true');
    frame.style.visibility = 'hidden';
    frame.allowFullscreen = true;frame.allow='autoplay; fullscreen';
    frame.title = doc.title || '漫画 Player';

    return new Promise((resolve, reject) => {
      let opened = false, screen = 'loading', swipe = null, slide = null, settling = false, externalEnding=false, completed=false, disposed=false;
      const realEnding=retainPublicEnding?document.getElementById('publicEnding'):null;
      let externalTouch=null;
      function resumeFromEnding(){
        if(screen!=='ending'||settling||disposed)return;
        if(externalEnding){externalEnding=false;realEnding.hidden=true;dialog.showModal();clearDrag();screens.ending.inert=false;screens.ending.classList.remove('manga-ending-reset');screens.ending.classList.add('is-visible');}
        unlockAudio();try{frame.contentWindow.ahakoUnlockMangaAudio?.();}catch{}dragTo('page',0,-forward);releaseSlide('page',true);
      }
      function extStart(e){externalTouch=null;if(!externalEnding||e.touches.length!==1||e.target.closest('button,a,input,select,textarea,[role=button]')||(vertical&&realEnding.scrollTop>2))return;const t=e.touches[0];externalTouch={x:t.clientX,y:t.clientY};}
      function extEnd(e){const t=externalTouch;externalTouch=null;const q=e.changedTouches[0];if(!t||!q||!externalEnding)return;const dx=q.clientX-t.x,dy=q.clientY-t.y;const d=vertical?dy:dx,other=vertical?dx:dy;if(d*(-forward)>65&&Math.abs(other)<Math.abs(d)*.8)resumeFromEnding();}
      function extKey(e){if(externalEnding&&e.key===(vertical?'ArrowUp':forward===1?'ArrowRight':'ArrowLeft')&&!e.target.closest('button,a,input,textarea,select')){e.preventDefault();resumeFromEnding();}}
      function extWheel(e){if(externalEnding&&vertical&&e.deltaY<-35&&realEnding.scrollTop<=2){e.preventDefault();resumeFromEnding();}}
      let externalMouse=null;
      function extMouseStart(e){externalMouse=null;if(!externalEnding||e.pointerType!=='mouse'||e.button!==0||e.target.closest('button,a,input,select,textarea,[role=button]')||(vertical&&realEnding.scrollTop>2))return;externalMouse={id:e.pointerId,x:e.clientX,y:e.clientY};}
      function extMouseEnd(e){const t=externalMouse;externalMouse=null;if(!t||t.id!==e.pointerId||!externalEnding)return;const dx=e.clientX-t.x,dy=e.clientY-t.y;const d=vertical?dy:dx,other=vertical?dx:dy;if(d*(-forward)>65&&Math.abs(other)<Math.abs(d)*.8)resumeFromEnding();}
      realEnding?.addEventListener('pointerdown',extMouseStart);document.addEventListener('pointerup',extMouseEnd);
      realEnding?.addEventListener('wheel',extWheel,{passive:false});
      realEnding?.addEventListener('touchstart',extStart,{passive:true});realEnding?.addEventListener('touchend',extEnd,{passive:true});document.addEventListener('keydown',extKey);
      const reduced = matchMedia('(prefers-reduced-motion: reduce)');
      function send(kind, data = {}) {
        frame.contentWindow?.postMessage({kind,...data},reader.origin);
      }
      function clearDrag() {
        slide = null;
        dialog.classList.remove('manga-turning');
        for (const layer of [frame, screens.intro, screens.ending]) {
          layer.style.transform = '';
          layer.classList.remove('manga-outgoing', 'manga-incoming');
        }
        screens.intro.hidden = screen !== 'cover';
        screens.ending.hidden = screen !== 'ending';
        frame.style.visibility = screen === 'page' ? '' : 'hidden';
      }
      function dragTo(next, dx, direction) {
        const layers = {cover:screens.intro,page:frame,ending:screens.ending};
        const current = layers[screen], incoming = layers[next];
        if (slide && slide.incoming !== incoming) clearDrag();
        dialog.classList.add('manga-turning');
        current.classList.add('manga-outgoing');
        incoming.classList.add('manga-incoming');
        incoming.hidden = false;
        frame.style.visibility = '';
        const offset = direction * (vertical?dialog.clientHeight:dialog.clientWidth);
        slide = {current,incoming,dx,offset};
        positionSlide(current,incoming,dx,offset,vertical);
      }
      async function releaseSlide(next, commit) {
        if (!slide || settling) return;
        settling = true;
        const {current,incoming,dx,offset} = slide;
        let stop;
        try{stop=await settleSlide(current,incoming,dx,offset,commit,reduced.matches?0:230,vertical);}
        catch{clearDrag();settling=false;if(current===frame)send('ahako-manga-edge-done');return;}
        stop();
        if (disposed)return;
        if (commit) show(next);
        else clearDrag();
        settling = false;
        if (current === frame) send('ahako-manga-edge-done');
      }
      function show(next, rewind = false) {
        if(next==='ending'&&(!onEnd||retainPublicEnding)){
          const commands=allowEndingAudio?doc.ending?.audio||[]:[];
          let held=false;try{const hold=frame.contentWindow.ahakoHoldMangaAudio;if(hold){hold(commands);held=true;}}catch{}
          if(!held)send('ahako-manga-ending',{commands});
        }else if(next!=='page'){try{frame.contentWindow.ahakoStopMangaAudio?.(next==='cover');}catch{}send('ahako-manga-hidden',{retainBank:next==='cover'});}
        if(next==='ending'){if(!completed){onFinished?.();completed=true;}screens.hint.textContent='もう一度読む';}
        if(next==='ending' && onEnd&&!retainPublicEnding){cleanUp(true);onEnd();endingSound?.play(document.getElementById('publicEnding'));return;}

        if(next==='cover' && screen==='page' && skipCover){cleanUp();onClose?.();return;}
        const from=screen;
        if(from==='ending'&&next!=='ending')endingSound?.stop();
        screen = next;
        dialog.dataset.screen = next;
        clearDrag();
        screens.intro.inert = next !== 'cover';
        screens.ending.inert = next !== 'ending';
        screens.ending.classList.remove('is-visible');
        screens.ending.classList.toggle('manga-ending-reset',next === 'ending');
        frame.inert = next !== 'page';
        frame.setAttribute('aria-hidden', String(next !== 'page'));
        if (next === 'ending') {
          if(realEnding){externalEnding=true;retainedClose=()=>cleanUp();dialog.close();onEnd?.();endingSound?.play(realEnding);return;}
          endingSound?.play(screens.ending);
          requestAnimationFrame(() => requestAnimationFrame(() => {
            if (screen !== 'ending') return;
            screens.ending.classList.remove('manga-ending-reset');
            screens.ending.classList.add('is-visible');
          }));
        }
        if (next === 'page') {
          send('ahako-manga-page',{rewind,fromEnding:from==='ending'});
        } else {
          if (next === 'cover' && from!=='loading') send('ahako-manga-rewind');
          (next === 'cover' ? screens.hint : screens.toCover).focus({preventScroll:true});
        }
      }
      function cleanUp(keepEnding=false) {
        if(disposed)return;disposed=true;retainedClose=null;realEnding?.removeEventListener('pointerdown',extMouseStart);document.removeEventListener('pointerup',extMouseEnd);realEnding?.removeEventListener('wheel',extWheel);realEnding?.removeEventListener('touchstart',extStart);realEnding?.removeEventListener('touchend',extEnd);document.removeEventListener('keydown',extKey);
        try{frame.contentWindow.ahakoStopMangaAudio?.();}catch{}
        if(!keepEnding){endingSound?.dispose();if(endingSession===endingSound)endingSession=null;}
        clearTimeout(timeout);
        window.removeEventListener('message', receive);
        dialog.close();
        dialog.remove();
        document.title = previousTitle;
      }
      function fail(error) { cleanUp(); reject(new Error(error)); }
      function close() {
        if (!opened) { fail('漫画の読み込みを中止しました。'); return; }
        cleanUp();
        if (onClose) onClose();
        if (source && !onClose) location.assign(shelf.href);
      }
      function receive(event) {
        if (event.origin !== reader.origin || event.source !== frame.contentWindow) return;
        switch (event.data?.kind) {
          case 'ahako-manga-ready':
            frame.contentWindow.postMessage({
              kind:'ahako-manga-open', project:manga.project, scenes:doc.scenes, resources, startAt, skipCover, author:doc.author
            }, reader.origin);
            break;
          case 'ahako-manga-opened':
            if (opened) break;
            opened = true;
            clearTimeout(timeout);
            document.title = (doc.title || '漫画') + ' | あ箱 Player';
            show('cover');
            if(skipCover){dragTo('page',0,forward);releaseSlide('page',true);}
            resolve(true);
            break;
          case 'ahako-manga-position':
            if(opened && Number.isInteger(event.data.index))onPage?.(event.data.index);
            break;
          case 'ahako-manga-error':
            if (!opened) fail(event.data.message || '漫画を開けませんでした。');
            break;
          case 'ahako-manga-edge-drag':
            if (screen==='page'&&!settling) dragTo(event.data.edge,event.data.dx,event.data.edge==='ending'?forward:-forward);
            break;
          case 'ahako-manga-edge-reset':
            if (screen==='page'&&!settling) clearDrag();
            break;
          case 'ahako-manga-edge-settle':
            if (screen==='page') {
              const {edge,commit}=event.data;
              releaseSlide(edge,commit);
            }
            break;
          case 'ahako-manga-front':
            if (screen === 'page' && !slide&&!settling){dragTo('cover',0,-forward);releaseSlide('cover',true);}
            break;
          case 'ahako-manga-finished':
            if (screen === 'page' && !slide && !settling){dragTo('ending',0,forward);releaseSlide('ending',true);}
            break;
          case 'ahako-manga-close':
            close();
            break;
        }
      }
      const timeout = setTimeout(() => fail('漫画を開くのに時間がかかっています。'), 15000);
      window.addEventListener('message', receive);
      dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
      frame.addEventListener('load',()=>{
        // Synchronous same-origin callback: preserve the final tap/swipe activation.
        try{
          frame.contentWindow.ahakoStartEndingFromGesture=()=>{
            if(opened&&screen==='page'&&!settling&&endingSound)endingSound.play(null);
          };
        }catch{}
      });
      frame.src = reader.href;
      function startFromCover(rewind){
        if(screen!=='cover'||settling)return;
        unlockAudio();endingSound?.prime();try{frame.contentWindow.ahakoPrepareMangaPage?.(rewind);frame.contentWindow.ahakoUnlockMangaAudio?.();}catch{}
        if(rewind)send('ahako-manga-select',{index:0});
        dragTo('page',0,forward);releaseSlide('page',true);
      }
      for(const type of ["pointerup","touchend","click","keydown"])dialog.addEventListener(type,()=>{if(screen==='cover')prepareMangaBank("coverCapture:"+type);prepareMusicBank("coverCapture:"+type);},{capture:true,passive:true});
      onTap(screens.hint,()=>startFromCover(true));
      onTap(screens.guide,()=>startFromCover(true));
      if(resumeButton)onTap(resumeButton,()=>startFromCover(false));
      onTap(back,close);
      onTap(endBack,close);
      onTap(screens.toCover,()=>{if(skipCover){cleanUp();onClose?.();}else show('cover');});
      dialog.addEventListener('pointerdown',event=>{
        if(!event.isPrimary||event.button!==0||settling||screen!=='ending')return;
        if(event.target.closest('button,a,input,select,textarea'))return;
        swipe={id:event.pointerId,x:event.clientX,y:event.clientY};
      });
      dialog.addEventListener('pointermove',event=>{
        if(swipe?.id!==event.pointerId)return;
        const dx=event.clientX-swipe.x,dy=event.clientY-swipe.y;
        if(!swipe.axis&&Math.hypot(dx,dy)>9){
          swipe.axis=Math.abs(dx)>Math.abs(dy)*1.25?'horizontal':'vertical';
          if(swipe.axis===(vertical?'vertical':'horizontal'))dialog.setPointerCapture(event.pointerId);
        }
        if(swipe.axis!==(vertical?'vertical':'horizontal'))return;
        const direction=screen==='cover'?forward:-forward;
        const distance=Math.min(vertical?dialog.clientHeight:dialog.clientWidth,Math.max(0,direction*(vertical?dy:dx)));
        swipe.distance=distance;
        dragTo('page',direction*distance,direction);
      });
      function release(event){
        if(swipe?.id!==event.pointerId)return;
        const {axis,distance}=swipe;
        swipe=null;
        if(axis!==(vertical?'vertical':'horizontal'))return;
        const commit=event.type==='pointerup'&&distance>=Math.min(76,(vertical?dialog.clientHeight:dialog.clientWidth)*.20);
        releaseSlide('page',commit);
      }
      dialog.addEventListener('pointerup',release);
      dialog.addEventListener('pointercancel',release);
      dialog.addEventListener('lostpointercapture',event=>{if(event.target===dialog)release(event);});
      dialog.addEventListener('wheel',event=>{if(screen==='ending'&&vertical&&event.deltaY<-35&&!settling&&screens.ending.scrollTop<=2){event.preventDefault();resumeFromEnding();}},{passive:false});
      dialog.addEventListener('keydown',event=>{
        if(settling||swipe||!((screen==='cover'&&event.key===(vertical?'ArrowDown':forward===1?'ArrowLeft':'ArrowRight'))||(screen==='ending'&&event.key===(vertical?'ArrowUp':forward===1?'ArrowRight':'ArrowLeft'))))return;
        event.preventDefault();
        if(screen==='cover'){startFromCover(true);return;}
        dragTo('page',0,-forward);
        releaseSlide('page',true);
      });
      dialog.append(frame,screens.intro,screens.ending);
      document.body.append(dialog);
      dialog.showModal();
    });
  }

  // R6B: text-work boundary only. Keep the running/retained manga, including
  // its ending and Dive return path, untouched. No authorization/play here.
  function releaseIdleForTextReader(){
    if(!iosBankDevice||document.querySelector('.ahako-manga-dialog'))return false;
    if(!endingSession&&!mangaBank.slots.length&&!musicBank.slots.length&&!mangaContext)return false;
    stopEndingAudio();resetMangaBank();resetMusicBank();
    const ctx=mangaContext;mangaContext=null;
    if(ctx&&ctx.state!=='closed')try{ctx.close()?.catch?.(()=>{});}catch{}
    bankLog('text.handoff.release');return true;
  }
  window.AhakoMangaBridge = {open,prepareEndingAudio,stopEndingAudio,closeRetained,unlockAudio,releaseIdleForTextReader,getAudioContext:()=>mangaContext,getMangaBank:()=>mangaBank,getMusicBank:()=>musicBank,prepareMusicBank,prepareMangaBank,resetMangaBank,getMangaBankHistory:()=>bankHistory.slice()};
})();
