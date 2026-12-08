(() => {
  'use strict';

  const host = document.getElementById('scenePlayer');
  const opening = document.getElementById('publicOpening');
  const openingImage = document.getElementById('publicOpeningImage');
  const openingDim = document.getElementById('publicOpeningDim');
  const intro = document.getElementById('publicIntro');
  const introLogo = document.getElementById('publicIntroLogo');
  const introTitle = document.getElementById('publicIntroTitle');
  const introAuthor = document.getElementById('publicIntroAuthor');
  const introEpisode = document.getElementById('publicIntroEpisode');
  const introEpisodeTitle = document.getElementById('publicIntroEpisodeTitle');
  const introDescription = document.getElementById('publicIntroDescription');
  const introCover = document.getElementById('publicIntroCover');
  const introCoverDim = document.getElementById('publicIntroCoverDim');
  const startButton = document.getElementById('publicStart');
  const continueButton = document.getElementById('publicContinue');
  const rereadCopyButton = document.getElementById('publicRereadCopy');
  const firstReadNote = document.getElementById('publicFirstReadNote');
  const shelfReturnLink = document.getElementById('publicShelfReturn');

  const ending = document.getElementById('publicEnding');
  const endingLabel = document.getElementById('publicEndingLabel');
  const endingLeft = document.getElementById('publicEndingLeft');
  const endingRight = document.getElementById('publicEndingRight');
  const endingCoverButton = document.getElementById('publicEndingCover');
  const restartButton = document.getElementById('publicRestart');
  const ownCopyWrap = document.getElementById('publicOwnCopyWrap');
  const ownCopyButton = document.getElementById('publicOwnCopy');
  const ownCopyStatus = document.getElementById('publicOwnCopyStatus');

  const errorPanel = document.getElementById('publicError');
  const errorTitle = document.getElementById('publicErrorTitle');
  const errorMessage = document.getElementById('publicErrorMessage');
  const retryButton = document.getElementById('publicRetry');

  let player = null;
  let documentData = null;
  let sceneReachTracker=null,sceneReachReady=false;
  let ownCopyReady=Promise.resolve(null),mangaOwned=false;
  let rereadPreview=false;
  let firstReadAmount=null;
  let shellBound = false;
  let muted = false;
  const reportButton=document.getElementById('publicReportButton');
  const reportDialog=document.getElementById('publicReportDialog');
  const reportWorkId=document.getElementById('publicReportWorkId');
  const reportUrl=document.getElementById('publicReportUrl');
  const reportCopy=document.getElementById('publicReportCopy');
  const reportStatus=document.getElementById('publicReportStatus');
  const reportSubject=document.getElementById('publicReportSubject');
  const reportEvidenceUrl=document.getElementById('publicReportEvidenceUrl');
  const reportDetails=document.getElementById('publicReportDetails');
  const reportContact=document.getElementById('publicReportContact');
  const reportConfirm=document.getElementById('publicReportConfirm');
  const reportEvidenceRequired=document.getElementById('publicReportEvidenceRequired');
  const reportContactRequired=document.getElementById('publicReportContactRequired');
  const reportContactHint=document.getElementById('publicReportContactHint');

  const params = new URLSearchParams(location.search);
  const requested = (params.get('src') || '').trim();
  const DEFAULT_SCENE = './works/ahako-guide/scene.json';
  const source = () => requested || DEFAULT_SCENE;
  const OPERATOR_GUIDE_COPY_KEY='ahako:operator-guide:copy:v1';
  const isOperatorGuide=()=>{try{return new URL(source(),location.href).href===new URL(DEFAULT_SCENE,location.href).href;}catch(_){return false;}};
  const guideReceive=document.getElementById('publicGuideReceive');
  const guideStatus=document.getElementById('publicGuideStatus');
  function mirrorGuideReceive(){
    if(!guideReceive)return;
    intro?.classList.toggle('is-operator-guide',isOperatorGuide());
    guideReceive.hidden=!isOperatorGuide();guideReceive.disabled=!!ownCopyButton?.disabled;
    guideReceive.textContent=ownCopyButton?.textContent||'説明書を本棚に入れる';
    if(guideStatus){guideStatus.textContent=ownCopyStatus?.textContent||'';guideStatus.hidden=!isOperatorGuide()||!guideStatus.textContent;}
  }
  guideReceive?.addEventListener('click',()=>ownCopyButton?.click());
  if(guideReceive&&ownCopyButton){
    const observer=new MutationObserver(mirrorGuideReceive);
    observer.observe(ownCopyButton,{childList:true,subtree:true,attributes:true,attributeFilter:['disabled']});
    if(ownCopyStatus)observer.observe(ownCopyStatus,{childList:true,subtree:true,characterData:true});
  }
  async function savedOperatorGuideCopy(){
    let id='';try{id=localStorage.getItem(OPERATOR_GUIDE_COPY_KEY)||'';}catch(_){}
    if(!/^copy_[a-f0-9]{32}$/.test(id)||!window.indexedDB)return '';
    return new Promise(resolve=>{
      let request;try{request=indexedDB.open('ahako-local-bookshelf');}catch(_){resolve('');return;}
      request.onupgradeneeded=()=>request.transaction.abort();
      request.onerror=()=>resolve('');
      request.onsuccess=()=>{
        const db=request.result;
        if(!db.objectStoreNames.contains('readerBooks')){db.close();resolve('');return;}
        try{const row=db.transaction('readerBooks','readonly').objectStore('readerBooks').get(id);
          row.onsuccess=()=>{const exists=row.result?.workId==='operator_guide_01';db.close();resolve(exists?id:'');};
          row.onerror=()=>{db.close();resolve('');};
        }catch(_){db.close();resolve('');}
      };
    });
  }
  const storageKey = () => `scene-public-progress:${source()}`;
  const PUBLIC_READER_ID_KEY='ahako:public-own-copy-reader-id';
  const BOOKSHELF_CLAIM_SOURCE_SESSION='ahako:bookshelf:claim-source';
  const BOOKSHELF_CLAIM_RETURN_PREFIX='ahako:bookshelf:claim-return:';
  const COMMERCE_ORDER_TOKEN_PREFIX='ahako:commerce-order-token:';
  const COMMERCE_CHECKOUT_RETURN_KEY='ahako:commerce-checkout-return:v157';

  function configureShelfReturn(){
    if(!shelfReturnLink)return;
    shelfReturnLink.href='https://yuya-narita.github.io/scene/bookstore/';
    shelfReturnLink.textContent='← あ箱書店へ';
    try{const back=new URL(params.get('returnTo')||'',location.href),store=new URL('./bookstore2/',location.href);if(back.origin===store.origin&&back.pathname===store.pathname)shelfReturnLink.href=back.href;else if(back.origin==='https://scene-studio-api.a-hako.workers.dev'&&back.pathname==='/book/'+encodeURIComponent(currentWorkId())&&/^[A-Za-z0-9_-]{6,80}$/.test(currentWorkId()||'')){shelfReturnLink.href=back.origin+back.pathname;shelfReturnLink.textContent='← 作品紹介へ';}}catch(_){}
    shelfReturnLink.hidden=false;
    if(window.matchMedia?.('(max-width:520px)').matches){
      shelfReturnLink.style.width='max-content';
      const fittedWidth=Math.ceil(shelfReturnLink.getBoundingClientRect().width);
      shelfReturnLink.style.removeProperty('width');
      if(fittedWidth)shelfReturnLink.style.setProperty('--shelf-return-expanded-width',`${fittedWidth}px`);
    }
  }

  function canRestoreShelfFromHistory(target){
    if(history.length<=1||!document.referrer)return false;
    try{
      const destination=new URL(target,location.href),previous=new URL(document.referrer);
      const clean=path=>path.replace(/\/+$/,'');
      const destinationPath=clean(destination.pathname),previousPath=clean(previous.pathname);
      if(destination.origin!==previous.origin||destinationPath!==previousPath)return false;
      if(/\/bookstore2$/.test(destinationPath))return destination.search===previous.search;
      if(/\/bookshelf$/.test(destinationPath))return true;
      if(!/\/author$/.test(destinationPath))return false;
      const authorReference=url=>String(url.searchParams.get('u')||url.searchParams.get('id')||url.searchParams.get('author')||'').trim().toLowerCase();
      return Boolean(authorReference(destination))&&authorReference(destination)===authorReference(previous);
    }catch(_){return false;}
  }
  shelfReturnLink?.addEventListener('click',event=>{if(!canRestoreShelfFromHistory(shelfReturnLink.href))return;event.preventDefault();history.back();});

  function setShelfReturnReading(reading){
    const active=Boolean(reading);
    shelfReturnLink?.classList.toggle('is-reading',active);
    if(shelfReturnLink)shelfReturnLink.hidden=active;
  }

  configureShelfReturn();

  function setReportVisible(visible){
    if(!reportButton)return;
    reportButton.hidden=!visible;
  }

  function publicAssetBase(){
    try{
      const u=new URL(source(),location.href);
      return u.pathname.includes('/work/') ? u.origin : 'https://scene-studio-api.a-hako.workers.dev';
    }catch(_){
      return 'https://scene-studio-api.a-hako.workers.dev';
    }
  }
  function resolvePublicAudioSrc(src){
    const value=String(src||'').trim();
    if(!value)return value;
    // Published Scene audio is normally hydrated to /asset/<id>, but the
    // ending-audio field could still arrive as the raw R2 asset id. Safari
    // then receives e.g. "58d0..." as a relative URL and rejects it with
    // NotSupportedError. Only hydrate bare asset ids; keep URLs/data/blob/local
    // paths untouched for Local Player / packaged Scene compatibility.
    if(/^[A-Za-z0-9_-]{20,}$/.test(value) && !value.includes('.') && !value.includes('/')){
      return `${publicAssetBase()}/asset/${encodeURIComponent(value)}`;
    }
    return value;
  }
  function hydratePublicAudio(doc){
    const fix=(commands)=>{
      if(!Array.isArray(commands))return;
      commands.forEach((command)=>{
        if(command&&typeof command==='object'&&command.src)command.src=resolvePublicAudioSrc(command.src);
      });
    };
    (Array.isArray(doc?.scenes)?doc.scenes:[]).forEach((scene)=>fix(scene?.audio));
    fix(doc?.ending?.audio);
    return doc;
  }

  // v0.3.64 — anonymous, work-level analytics.
  // One small R2 session record is overwritten as reading progresses, so
  // Scene taps do not create one object per tap. No account / personal ID is used.
  const analyticsSessionId = crypto.randomUUID().replaceAll('-', '').slice(0, 24);
  let analyticsSceneAdvances = 0;
  let analyticsCompleted = false;
  let analyticsViewSent = false;

  // Optional author/reader pacing resonance. No judgement is shown during reading;
  // the comparison appears only on the ending screen.
  let resonanceSession = null;

  function resonanceIsEnabled(){
    const resonance=documentData?.player?.resonance;
    // Strict, versioned opt-in.
    // Earlier development builds may already contain enabled/authorOptIn,
    // so only a fresh author action in the finalized v2 opt-in UI counts.
    return resonance?.enabled===true
      && resonance?.authorOptIn===true
      && Number(resonance?.authorOptInVersion)===2;
  }
  function resonanceHasCompleteAuthorTiming(){
    const scenes=documentData?.scenes;
    return Array.isArray(scenes)&&scenes.length>0&&scenes.every(scene=>Number.isFinite(Number(scene?.pause))&&Number(scene.pause)>0);
  }
  function resetResonanceSession(startAt=0){
    resonanceSession=(resonanceIsEnabled()&&resonanceHasCompleteAuthorTiming()&&Number(startAt)===0)
      ? {valid:true,startedAt:0,lastAt:0,samples:[]}
      : null;
    renderResonanceResult(null);
  }
  function beginResonanceClock(at=performance.now()){
    if(!resonanceSession?.valid)return;
    const zero=Number(at)||performance.now();
    resonanceSession.startedAt=zero;
    resonanceSession.lastAt=zero;
  }
  function invalidateResonance(){if(resonanceSession)resonanceSession.valid=false;}
  function recordResonanceBoundary(sceneIndex,at=performance.now()){
    const session=resonanceSession;if(!session?.valid||!session.lastAt)return;
    const expected=Number(documentData?.scenes?.[sceneIndex]?.pause);
    if(!Number.isFinite(expected)||expected<=0){invalidateResonance();return;}
    const now=Number(at)||performance.now();
    const actual=Math.max(0,now-session.lastAt);
    const elapsed=Math.max(0,now-session.startedAt);
    session.lastAt=now;
    session.samples.push({sceneIndex,expected,actual,elapsed});
  }
  function resonanceCurve(diff,tolerance){
    const ratio=Math.abs(Number(diff)||0)/Math.max(1,Number(tolerance)||1);
    return 1/(1+ratio*ratio);
  }
  function expectedResonanceCue(sceneIndex){
    const scenes=documentData?.scenes||[];
    const nextCue=Number(scenes[sceneIndex+1]?.cueAt);
    if(sceneIndex+1<scenes.length&&Number.isFinite(nextCue)&&nextCue>=0)return nextCue;
    const currentCue=Number(scenes[sceneIndex]?.cueAt);
    const currentPause=Number(scenes[sceneIndex]?.pause);
    if(Number.isFinite(currentCue)&&currentCue>=0&&Number.isFinite(currentPause)&&currentPause>0)return currentCue+currentPause;
    let total=0;
    for(let i=0;i<=sceneIndex;i++)total+=Math.max(0,Number(scenes[i]?.pause)||0);
    return total;
  }
  function resonanceScore(){
    const session=resonanceSession;
    if(!session?.valid||session.samples.length!==(documentData?.scenes?.length||0))return null;
    const values=session.samples.map(({sceneIndex,expected,actual,elapsed})=>{
      // Standard resonance: preserve human reading variance while making the
      // old 75% tolerance meaningfully more selective.
      const intervalTolerance=Math.max(800,expected*.35);
      const intervalScore=resonanceCurve(actual-expected,intervalTolerance);

      // Interval-only scoring forgave a reader who slipped against the work's
      // timeline once and then kept the same spacing. Include a restrained
      // absolute-phase component so cumulative drift remains visible without
      // turning reading into a rhythm game.
      const expectedCue=expectedResonanceCue(sceneIndex);
      const phaseTolerance=Math.max(1200,expected*.20);
      const phaseScore=resonanceCurve(elapsed-expectedCue,phaseTolerance);
      return intervalScore*.75+phaseScore*.25;
    });
    const mean=values.reduce((a,b)=>a+b,0)/values.length;
    const bottomCount=Math.max(1,Math.ceil(values.length*.20));
    const bottomMean=[...values].sort((a,b)=>a-b).slice(0,bottomCount).reduce((a,b)=>a+b,0)/bottomCount;
    // The lower-tail component prevents a handful of major misses from being
    // diluted into a near-perfect score in long works.
    return Math.max(0,Math.min(100,(mean*.70+bottomMean*.30)*100));
  }
  function resonanceDepth(score){
    const value=Number(score);
    if(!Number.isFinite(value))return '';
    if(value>=90)return '同期';
    if(value>=78)return '共鳴';
    if(value>=62)return '呼吸';
    return '余白';
  }
  function resonanceResultNode(){
    let node=document.getElementById('publicResonanceResult');
    if(node||!endingLabel?.parentElement)return node;
    node=document.createElement('div');
    node.id='publicResonanceResult';
    node.className='public-resonance-result';
    node.hidden=true;
    node.innerHTML='<small>RESONANCE</small><strong></strong><span class="public-resonance-depth"></span><p>あなたと作者の「間」の共鳴率</p>';
    endingLabel.insertAdjacentElement('afterend',node);
    return node;
  }
  function renderResonanceResult(score){
    const node=resonanceResultNode();
    if(!node)return;

    // IMPORTANT: Number(null) === 0.
    // v1.8 converted null before checking validity, so disabled / legacy works
    // were mistakenly rendered as RESONANCE 0.0%. Treat null/undefined as
    // "no result" before numeric conversion.
    const hasScore=score!==null && score!==undefined && score!=='';
    const value=hasScore ? Number(score) : NaN;
    node.hidden=!Number.isFinite(value);
    ending?.classList.toggle('has-resonance',!node.hidden);

    const strong=node.querySelector('strong');
    const depth=node.querySelector('.public-resonance-depth');
    if(!node.hidden){
      if(strong)strong.textContent=`${value.toFixed(1)}%`;
      if(depth)depth.textContent=`共鳴深度：${resonanceDepth(value)}`;
    }else if(strong){
      strong.textContent='';
      if(depth)depth.textContent='';
    }
  }

  function analyticsEndpoint(){
    try{
      const u=new URL(source(),location.href);
      return (u.pathname.includes('/work/')?u.origin:'https://scene-studio-api.a-hako.workers.dev') + '/analytics';
    }catch{
      return 'https://scene-studio-api.a-hako.workers.dev/analytics';
    }
  }

  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&sceneReachReady&&player&&!host.hidden){sceneReachTracker?.reach(player.index);observeReadingReturn();}});
  function observeReadingReturn(){try{if(isOperatorGuide()||document.hidden||!sceneReachReady||host.hidden)return;window.AhakoReadingReturn?.observe(currentWorkId(),documentData?.publication?.authorId,commercePreviewLocked(documentData)?'preview':'full');}catch(_){}}
  window.addEventListener('online',observeReadingReturn);
  function measureReading(event,index=0){
    window.AhakoWorkMeasurement?.track(currentWorkId(),event,{surface:'public-player',scope:commercePreviewLocked(documentData)?'preview':'full',readingSource:window.AhakoWorkMeasurement?.resolveReadingSource(),index,sceneCount:documentData?.scenes?.length||0,percent:100*Math.max(0,index)/Math.max(1,(documentData?.scenes?.length||1)-1)});
  }
  function sendAnalytics(event, extra={}){
    const workId=currentWorkId();
    if(!workId)return;
    const payload={
      event, workId, sessionId:analyticsSessionId,measurementVersion:2,readingScope:commercePreviewLocked(documentData)?'preview':'full',
      title:String(documentData?.title||'').slice(0,200),
      sceneCount:Array.isArray(documentData?.scenes)?documentData.scenes.length:0,
      sceneAdvances:analyticsSceneAdvances,
      completed:analyticsCompleted,
      ...extra
    };
    try{
      fetch(analyticsEndpoint(),{
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify(payload), keepalive:true, cache:'no-store'
      }).catch(()=>{});
    }catch(_){}
  }

  function firstReadEnabled(doc=documentData) {
    return !isOperatorGuide() && Boolean(currentWorkId()) && doc?.sharing?.firstReadFree===true &&
      doc?.sharing?.ownCopy?.enabled===true && ['copy','purchase'].includes(commerceGateMode(doc)) && !commercePreviewLocked(doc);
  }

  function firstReadKey() {return 'ahako:first-read:v1:'+currentWorkId();}

  function completedFirstRead() {
    try{return localStorage.getItem(firstReadKey())==='1';}catch(_){return false;}
  }

  function rereadSceneCount() {return Math.max(0,Math.min(3,(documentData?.scenes?.length||0)-1));}

  async function resolveRereadPreview(doc, ownershipRequest) {
    if(!firstReadEnabled(doc) || !completedFirstRead() || (!doc.extensions?.ahakoManga && params.get('payment')))return false;
    let timer;
    try {
      const state=await Promise.race([
        ownershipRequest,
        new Promise(resolve=>{timer=setTimeout(resolve,4500);})
      ]);
      if(doc.extensions?.ahakoManga)return state?.owned!==true;
      return state?.owned===false && state.commerce?.mode===commerceGateMode(doc);
    } finally {
      clearTimeout(timer);
    }
  }

  function syncFirstReadCover() {
    intro.toggleAttribute('data-first-read',firstReadEnabled());
    intro.toggleAttribute('data-reread-preview',rereadPreview);
    continueButton.hidden=rereadPreview || safeProgress()<=0;
    startButton.hidden = rereadPreview && rereadSceneCount() === 0;
    startButton.textContent = rereadPreview ? '冒頭を試し読み' : 'はじめる';
    rereadCopyButton.hidden = !rereadPreview;
    firstReadNote.hidden=!firstReadEnabled();
    const price=firstReadAmount===null?'':`（${formatJPY(firstReadAmount)}）`;
    firstReadNote.textContent=rereadPreview?`全文を読み返すには購入が必要です${price}`:`初回は最後まで無料。全文の再読は購入で${price}`;
    if(documentData?.extensions?.ahakoManga){
      intro.classList.add('manga-title-screen');
      const progress=safeProgress(),locked=commercePreviewLocked(documentData);
      intro.classList.toggle('manga-tap-cover',!locked&&!rereadPreview);
      intro.dataset.startTrigger=locked||rereadPreview?'button':'tap';
      startButton.hidden=rereadPreview&&rereadSceneCount()===0;
      startButton.textContent=rereadPreview?'冒頭を試し読み':locked?'試し読みする':localStorage.getItem(storageKey()+':finished')?'もう一度読む':'読む';
      continueButton.textContent='続きから読む';
      if(mangaOwned)firstReadNote.hidden=true;
      if(locked){firstReadNote.hidden=false;firstReadNote.textContent=documentData.scenes.length+'ページ目まで無料';}
      if(rereadPreview)rereadCopyButton.textContent=firstReadAmount==null?'購入して全文を読む':formatJPY(firstReadAmount)+'で全文を読む';
    }else intro.classList.remove('manga-title-screen','manga-tap-cover');

  }

  function safeProgress() {
    let n=0;
    try{n=Number(localStorage.getItem(storageKey()));}catch(_){}
    return Number.isInteger(n) && n > 0 && documentData?.scenes?.[n] ? n : 0;
  }

  function showError(error) {
    window.AhakoMangaBridge?.stopEndingAudio?.();
    document.documentElement.classList.remove('public-book-loading');
    setShelfReturnReading(false);
    console.error(error);
    host.hidden = true;
    intro.hidden = true;
    opening.hidden = true;
    ending.hidden = true;
    errorPanel.hidden = false;

    const status = Number(error?.status) || 0;

    if (status === 410) {
      errorTitle.textContent = '公開を停止しています';
      errorMessage.textContent = 'この作品は現在公開されていません。';
      retryButton.hidden = true;
      return;
    }

    if (status === 404) {
      errorTitle.textContent = '作品が見つかりません';
      errorMessage.textContent = 'この作品は削除されたか、URLが無効です。';
      retryButton.hidden = true;
      return;
    }

    errorTitle.textContent = 'Sceneを開けませんでした';
    errorMessage.textContent = `${error?.message || error}`;
    retryButton.hidden = false;
  }

  function setTheme(doc) {
    // Public chrome / ending must follow the same visual theme contract as
    // Scene Player Core. CINEMA can be authored with a light tone; treating
    // every CINEMA document as dark makes only the public ending flip to the
    // dark palette even while the work itself is visibly light.
    const light = doc.theme === 'light'
      || (doc.theme === 'cinema' && doc.appearance?.cinemaTone === 'light');
    const bg = light ? '#f7f6f1' : '#0b1016';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', bg);
    document.documentElement.style.setProperty('--public-bg', bg);
    document.documentElement.style.setProperty('--public-text', light ? '#211d18' : '#f5f5f2');
    document.documentElement.style.setProperty('--public-sub', light ? 'rgba(33,29,24,.48)' : 'rgba(245,245,242,.58)');
    document.documentElement.style.setProperty('--public-line', light ? 'rgba(33,29,24,.18)' : 'rgba(245,245,242,.16)');
  }

  // Phase 3.1 public shell: cover and ending are outside Player Core.
  const pageVideoStates=new Map();
  const iosPageLoop=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  function guardPublicPageVideo(page,root,state){
    if(!iosPageLoop||state.mode==='once')return;
    const v=state.video;
    v.loop=false;
    const active=()=>pageVideoStates.get(page)===state&&v.isConnected&&!root.hidden&&!document.hidden&&!root.classList.contains('is-shop-entry')&&!root.classList.contains('is-preview-lock');
    const play=()=>{if(active()&&!v.error)v.play()?.catch(()=>{});};
    const finish=()=>{if(!active()||v.seeking)return;try{v.currentTime=0;}catch(_){}play();};
    const time=()=>{if(Number.isFinite(v.duration)&&v.currentTime>=v.duration)finish();};
    const resume=()=>{if(active()&&v.paused)play();};
    v.addEventListener('ended',finish);v.addEventListener('timeupdate',time);v.addEventListener('seeked',resume);
    document.addEventListener('visibilitychange',resume);
    let last=-1,still=0,attempts=0;
    const timer=setInterval(()=>{
      if(!active()||v.seeking){still=0;return;}
      const t=v.currentTime,d=v.duration;
      if(Math.abs(t-last)>.02){still=0;attempts=0;}else still++;
      last=t;
      if(attempts>=3||still<3||!Number.isFinite(d))return;
      if(v.ended||t>=d-.15){attempts++;still=0;finish();}
      else if(v.paused&&v.readyState>=2){attempts++;still=0;play();}
    },250);
    state.dispose=()=>{clearInterval(timer);v.removeEventListener('ended',finish);v.removeEventListener('timeupdate',time);v.removeEventListener('seeked',resume);document.removeEventListener('visibilitychange',resume);};
  }
  function syncPublicPageVideos(){
    for(const [page,root,target] of [['cover',intro,introCover],['ending',ending,ending]]){
      if(!root||!target)continue;
      const cfg=documentData?.[page]?.backgroundVideo;
      const src=resolvePublicAudioSrc(cfg?.src);
      let state=pageVideoStates.get(page);
      const active=!!src&&!root.hidden&&!root.classList.contains('is-shop-entry')&&!root.classList.contains('is-preview-lock');
      if(!active){
        if(state){state.dispose?.();state.video.pause();state.video.removeAttribute('src');state.video.load();state.layer.remove();pageVideoStates.delete(page);}
        if(root.classList.contains('has-page-video'))root.classList.remove('has-page-video');continue;
      }
      const mode=cfg.playback==='once'?'once':'loop';
      if(state&&state.mode!==mode){state.dispose?.();state.video.pause();state.video.removeAttribute('src');state.video.load();state.layer.remove();pageVideoStates.delete(page);state=null;}
      if(!state){
        const layer=document.createElement('div');layer.className='public-page-video-layer';
        const video=document.createElement('video');video.muted=true;video.defaultMuted=true;video.playsInline=true;video.loop=true;video.autoplay=true;video.preload='metadata';video.setAttribute('playsinline','');video.setAttribute('muted','');video.setAttribute('aria-hidden','true');
        layer.append(video);target.prepend(layer);video.loop=mode==='loop';state={layer,video,mode};pageVideoStates.set(page,state);guardPublicPageVideo(page,root,state);
      }
      const v=state.video;
      v.style.objectFit=cfg.fit==='contain'?'contain':'cover';v.style.objectPosition=cfg.position||'center center';
      if(v.getAttribute('src')!==src){v.src=src;v.play()?.catch(()=>{});}
      if(!root.classList.contains('has-page-video'))root.classList.add('has-page-video');
    }
  }
  const pageVideoObserver=new MutationObserver(syncPublicPageVideos);
  for(const root of [intro,ending])if(root)pageVideoObserver.observe(root,{attributes:true,attributeFilter:['hidden','class']});
  window.addEventListener('pagehide',()=>{for(const {video} of pageVideoStates.values())video.pause();});
  window.addEventListener('pageshow',()=>{syncPublicPageVideos();for(const {video,mode} of pageVideoStates.values())if(mode!=='once'||!video.ended)video.play()?.catch(()=>{});});

  function coverSource(doc){
    return String(doc?.cover?.src || doc?.cover?.url || doc?.cover?.image || '').trim();
  }
  function applyCover(doc){
    const src=coverSource(doc);
    const families={serif:'"Yu Mincho","Hiragino Mincho ProN",serif',sans:'-apple-system,BlinkMacSystemFont,"Segoe UI","Hiragino Sans","Yu Gothic",sans-serif',mono:'ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'};
    intro?.style.setProperty('--public-cover-font',families[doc?.cover?.fontFamily]||families.serif);
    if(introCover){
      introCover.style.backgroundImage=src?`url("${src.replace(/"/g,'\\"')}")`:'none';
      introCover.style.backgroundSize=doc?.extensions?.ahakoManga ? (doc.cover?.imageFit==='cover'?'cover':'contain') : (doc?.cover?.fit==='contain'?'contain':'cover');
      introCover.style.backgroundPosition=doc?.cover?.position||'center';
    }
    if(introCoverDim)introCoverDim.style.opacity=src?'1':'0';
    intro.classList.toggle('has-cover',Boolean(src));
  }

  function normalizedExternalLinks(doc) {
    const raw = doc.ending?.links || doc.navigation?.links || doc.player?.navigation?.links || [];
    if (!Array.isArray(raw)) return [];
    return raw
      .map(item => {
        if (typeof item === 'string') return { label: item, url: item };
        return {
          label: String(item?.label || item?.title || '').trim(),
          url: String(item?.url || item?.href || '').trim()
        };
      })
      .filter(item => item.label && item.url);
  }

  function buildEnding(doc) {
    window.AhakoSceneLetter?.reset();
    const families={serif:'"Yu Mincho","Hiragino Mincho ProN",serif',sans:'-apple-system,BlinkMacSystemFont,"Segoe UI","Hiragino Sans","Yu Gothic",sans-serif',mono:'ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'};
    endingLabel.style.fontFamily=families[doc?.ending?.fontFamily]||families.serif;
    // Public shell owns the visible cover/ending DOM around Player Core, so it
    // must apply the same authored ending style as Studio/Player Core.
    const endingStyle=doc?.ending?.style||{};
    endingLabel.style.removeProperty('font-size');
    endingLabel.style.removeProperty('color');
    if(endingStyle.fontFamily&&endingStyle.fontFamily!=='inherit'&&families[endingStyle.fontFamily]){
      endingLabel.style.setProperty('font-family',families[endingStyle.fontFamily],'important');
    }
    if(endingStyle.color)endingLabel.style.setProperty('color',String(endingStyle.color),'important');
    if(endingStyle.size&&endingStyle.size!=='auto'){
      const sizeMap={small:'clamp(15px,3.5vw,22px)',normal:'clamp(18px,4.6vw,30px)',large:'clamp(24px,6.2vw,42px)',xl:'clamp(30px,8vw,56px)',xxl:'clamp(38px,10vw,72px)',fullscreen:'clamp(48px,13vw,96px)',giant:'clamp(60px,16vw,120px)',breakout:'clamp(72px,20vw,160px)'};
      const raw=endingStyle.size;
      const numeric=typeof raw==='number'?Number(raw):(/^\d+(?:\.\d+)?(?:px)?$/i.test(String(raw).trim())?parseFloat(String(raw)):NaN);
      const resolved=Number.isFinite(numeric)?`${numeric}px`:sizeMap[String(raw)];
      if(resolved)endingLabel.style.setProperty('font-size',resolved,'important');
    }
    const label=String(doc.ending?.label ?? doc.ending?.title ?? '').trim(); endingLabel.textContent=label; endingLabel.hidden=!label;
    // Keep image + authored copy together in the existing ending-copy slot.
    const endingImage=doc?.ending?.image;
    if(endingImage?.src){
      const stack=document.createElement('span');stack.style.cssText='display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;max-width:100%;min-width:0';
      const logo=document.createElement('img');logo.className='public-ending-logo';logo.src=endingImage.src;logo.alt='';logo.draggable=false;
      logo.style.cssText=`display:block;width:${Math.max(24,Math.min(720,Number(endingImage.width)||160))}px;max-width:100%;max-height:28vh;object-fit:contain;pointer-events:none;user-select:none;background:transparent;border:0;box-shadow:none`;
      stack.appendChild(logo);
      if(label){const text=document.createElement('span');text.textContent=label;stack.appendChild(text);}
      endingLabel.replaceChildren(stack);endingLabel.hidden=false;
    }

    const links=Array.isArray(doc.ending?.links)?doc.ending.links:[];
    const hasPositions=links.some(x=>x?.position==='left'||x?.position==='right'); const left=hasPositions?(links.find(x=>x?.position==='left')||null):(links[0]||null); const right=hasPositions?(links.find(x=>x?.position==='right')||null):(links.length>1?links[1]:null);
    const applyBox=(node,item,delay)=>{if(!node)return;const text=String(item?.label||item?.title||'').trim(),kicker=String(item?.kicker||'').trim(),url=String(item?.url||item?.href||'').trim();node.hidden=!(text&&url);if(node.hidden)return;const s=node.querySelector('small'),b=node.querySelector('strong');if(s){s.textContent=kicker;s.hidden=!kicker;}if(b)b.textContent=text;node.href=url;node.style.setProperty('--ending-delay',`${delay}ms`);};
    applyBox(endingLeft,left,3000); applyBox(endingRight,right,3200);
    const cs=endingCoverButton?.querySelector('small'),cb=endingCoverButton?.querySelector('strong'); if(cs)cs.textContent=doc.ending?.coverButton?.kicker||'COVER'; if(cb)cb.textContent=doc.ending?.coverButton?.label||'表紙に戻る'; endingCoverButton?.style.setProperty('--ending-delay','3100ms');
  }

  function firstSceneBackground(doc) {
    const scene = doc?.scenes?.[0];
    return scene?.presentation?.background || scene?.background || null;
  }

  function prepareOpening(doc) {
    const bg = firstSceneBackground(doc);
    const src = String(bg?.src || '').trim();

    openingImage.style.backgroundImage = src ? `url("${src.replace(/"/g, '\\"')}")` : 'none';
    openingImage.style.backgroundSize =
      bg?.fit === 'contain' ? 'contain' :
      bg?.fit === 'fill' ? '100% 100%' :
      'cover';
    // The opening layer is visible for a few hundred milliseconds before the
    // Player Core mounts Scene 1. Apply the authored crop here as well so the
    // image never flashes at center and then jumps to its saved position.
    openingImage.style.backgroundPosition = bg?.position || 'center center';
    openingImage.style.backgroundRepeat = 'no-repeat';

    const dim = Math.max(0, Math.min(1, Number(bg?.dim ?? 0)));
    openingDim.style.background = `rgba(0,0,0,${dim})`;
  }

  async function openingBreath() {
    prepareOpening(documentData);

    // Intro disappears first. The reader gets a short moment with only the
    // work's first background before Scene 1 begins.
    intro.classList.add('is-leaving');
    await new Promise(resolve => setTimeout(resolve, 240));

    intro.hidden = true;
    intro.classList.remove('is-leaving');

    opening.hidden = false;
    requestAnimationFrame(() => opening.classList.add('is-visible'));

    await new Promise(resolve => setTimeout(resolve, 450));

    opening.classList.remove('is-visible');
    opening.hidden = true;
  }

  function applyPublicCoverTypography(doc){
    const styles=doc?.cover?.styles||{};
    const baseFamily={
      serif:'"Yu Mincho","Hiragino Mincho ProN",serif',
      sans:'-apple-system,BlinkMacSystemFont,"Segoe UI","Hiragino Sans","Yu Gothic",sans-serif',
      mono:'ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'
    };
    const sizeScale={small:.78,normal:1,large:1.28,xl:1.6};
    const fields=[
      [introTitle,'title'],
      [introDescription,'subtitle'],
      [introAuthor,'author'],
      [introEpisode,'episode'],
      [introEpisodeTitle,'episodeTitle']
    ];

    for(const [el,key] of fields){
      if(!el)continue;
      const st=styles[key]||{};
      el.style.removeProperty('font-size');
      el.style.removeProperty('font-family');
      el.style.removeProperty('color');
      const baseSize=parseFloat(getComputedStyle(el).fontSize)||16;

      const family=st.fontFamily && st.fontFamily!=='inherit'
        ? baseFamily[st.fontFamily]
        : baseFamily[doc?.cover?.fontFamily];
      if(family)el.style.setProperty('font-family',family,'important');

      if(st.color)el.style.setProperty('color',String(st.color),'important');

      if(st.size && st.size!=='auto'){
        const raw=st.size;
        const numeric=typeof raw==='number'?Number(raw):(/^\d+(?:\.\d+)?(?:px)?$/i.test(String(raw).trim())?parseFloat(String(raw)):NaN);
        const resolved=Number.isFinite(numeric)
          ? numeric
          : baseSize*(sizeScale[String(raw)]||1);
        if(Number.isFinite(resolved))el.style.setProperty('font-size',`${resolved}px`,'important');
      }
    }
  }

  let syncCoverInk, syncEndingInk;
  function applyDocumentMeta(doc) {
    ScenePlayerCore.prepareCoverSE(doc.scenes?.[0]);
    syncCoverInk ||= window.AhakoDraw?.bindShellDrawing(intro,()=>documentData?.cover?.draw,'cover');
    syncEndingInk ||= window.AhakoDraw?.bindShellDrawing(ending,()=>documentData?.ending?.draw,'ending');
    syncCoverInk?.();syncEndingInk?.();
    intro.dataset.startTrigger=['center','bottom','tap'].includes(doc?.cover?.startTrigger)?doc.cover.startTrigger:'bottom';
    const cleanTitle=String(doc.title||'').trim()==='Untitled'?'':String(doc.title||'');
    document.title = cleanTitle || 'Scene';

    const legacyText=doc.cover?.text||{};
    const visibility=doc.cover?.visibility||{};
    const visible=(key,value)=>{
      if(Object.prototype.hasOwnProperty.call(visibility,key)){
        return visibility[key]!==false && Boolean(String(value||'').trim());
      }
      if(Object.prototype.hasOwnProperty.call(legacyText,key) && String(legacyText[key]??'')===''){
        return false;
      }
      return Boolean(String(value||'').trim());
    };

    const logoSrc=String(doc.cover?.logo?.src||'').trim();
    if(introLogo){introLogo.src=logoSrc;introLogo.hidden=!logoSrc;}

    const title=cleanTitle;
    const subtitle=String(doc.metadata?.subtitle||doc.subtitle||'');
    const author=String(doc.author||'');
    const ep=String(doc.metadata?.episode||doc.episode||'');
    const et=String(doc.metadata?.episodeTitle||doc.episodeTitle||'');

    introTitle.textContent=title;
    introTitle.hidden=Boolean(logoSrc)||!visible('title',title);

    introAuthor.textContent=author;
    introAuthor.hidden=!visible('author',author);

    if(introEpisode){
      introEpisode.textContent=ep;
      introEpisode.hidden=!visible('episode',ep);
    }
    if(introEpisodeTitle){
      introEpisodeTitle.textContent=et;
      introEpisodeTitle.hidden=!visible('episodeTitle',et);
    }

    // This node is the public cover's subtitle slot.
    // Do not substitute the long work description here.
    introDescription.textContent=subtitle;
    introDescription.hidden=!visible('subtitle',subtitle);

    setTheme(doc);
    applyCover(doc);
    applyPublicCoverTypography(doc);
    buildEnding(doc);
    firstReadAmount=null;
    ownCopyReady=syncPublicOwnCopy(doc);
    syncFirstReadCover();
  }

  function currentWorkId(){
    if(isOperatorGuide())return 'operator_guide_01';
    const src=source();
    const m=src.match(/\/work\/([^/?#]+)/i);
    return m?decodeURIComponent(m[1]):'';
  }

  function publicOwnCopyReaderId(){
    let id='';try{id=String(localStorage.getItem(PUBLIC_READER_ID_KEY)||'');}catch(_){}
    if(!/^reader_[a-f0-9]{32}$/i.test(id)){
      try{id=`reader_${crypto.randomUUID().replaceAll('-','')}`;}
      catch(_){const bytes=new Uint8Array(16);crypto.getRandomValues(bytes);id=`reader_${[...bytes].map(value=>value.toString(16).padStart(2,'0')).join('')}`;}
      try{localStorage.setItem(PUBLIC_READER_ID_KEY,id);}catch(_){}
    }
    return id;
  }
  function isIOSFamily(){
    const ua=String(navigator.userAgent||'');
    return /iPhone|iPad|iPod/i.test(ua)||(navigator.platform==='MacIntel'&&Number(navigator.maxTouchPoints||0)>1);
  }
  function isRealIOSSafari(){
    if(!isIOSFamily())return false;
    const ua=String(navigator.userAgent||'');
    return /Version\/[\d.]+/i.test(ua)&&/Safari\/[\d.]+/i.test(ua)&&!/(CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo|GSA)\//i.test(ua);
  }
  function needsExternalSafariHandoff(){return isIOSFamily()&&!isRealIOSSafari();}
  function newBookshelfHandoffId(){
    const bytes=new Uint8Array(12);crypto.getRandomValues(bytes);
    return `handoff_${[...bytes].map(value=>value.toString(16).padStart(2,'0')).join('')}`;
  }
  function rememberBookshelfClaimSource(handoffId,token){
    try{
      sessionStorage.setItem(BOOKSHELF_CLAIM_SOURCE_SESSION,`${handoffId}:${token}`);
      sessionStorage.setItem(`${BOOKSHELF_CLAIM_RETURN_PREFIX}${handoffId}`,location.href);
    }catch(_){}
  }
  function publicBookshelfClaimUrl(token,{handoffId='',external=false,paidPublicationId=''}={}){
    if(!/^[a-f0-9]{48}$/i.test(String(token||'')))return '';
    const url=new URL('./bookshelf/',location.href);
    url.searchParams.set('claim',String(token));
    try{const back=new URL(params.get('returnTo')||'',location.href);const store=new URL('./bookstore2/',location.href);if(back.origin===store.origin&&back.pathname===store.pathname)url.searchParams.set('afterClaim','bookstore2');}catch(_){}
    if(/^handoff_[a-f0-9]{24}$/i.test(handoffId))url.searchParams.set('handoff',handoffId);
    if(external)url.searchParams.set('openExternalBrowser','1');
    if(/^[A-Za-z0-9_-]{12,80}$/.test(String(paidPublicationId||'')))url.searchParams.set('paidPublicationId',String(paidPublicationId));
    return url.toString();
  }
  function pendingPaidClaimToken(publicationId=currentWorkId()){
    try{
      const token=String(sessionStorage.getItem(`ahako:paid-claim:${publicationId}`)||'');
      return /^[a-f0-9]{48}$/i.test(token)?token:'';
    }catch(_){return '';}
  }
  function publicOwnCopyApiBase(){
    try{const url=new URL(source(),location.href);return url.pathname.includes('/work/')?url.origin:'https://scene-studio-api.a-hako.workers.dev';}
    catch(_){return 'https://scene-studio-api.a-hako.workers.dev';}
  }
  function canonicalMasterWorkId(doc=documentData){
    return String(doc?.studio?.identity?.workId||doc?.workId||'').trim();
  }
  function commercePreviewLocked(doc=documentData){return doc?.commerce?.ownCopyGate?.access==='preview_lock';}
  function commerceGateMode(doc=documentData){
    const mode=String(doc?.commerce?.ownCopyGate?.mode||'free').trim().toLowerCase();
    return ['free','copy','purchase','reader_price','support'].includes(mode)?(mode==='support'?'reader_price':mode):'free';
  }
  function formatJPY(amount){return `¥${Math.max(0,Math.floor(Number(amount)||0)).toLocaleString('ja-JP')}`;}
  function cleanCommerceReturnUrl(){
    const url=new URL(location.href);
    url.searchParams.delete('payment');
    url.searchParams.delete('order_id');
    return url.toString();
  }
  function rememberCheckoutEndingReturn(){
    try{
      sessionStorage.setItem(COMMERCE_CHECKOUT_RETURN_KEY,JSON.stringify({
        source:source(),publicationId:currentWorkId(),returnUrl:cleanCommerceReturnUrl(),at:Date.now()
      }));
    }catch(_){}
  }
  function checkoutEndingReturnPending(){
    try{
      const raw=sessionStorage.getItem(COMMERCE_CHECKOUT_RETURN_KEY);
      if(!raw)return false;
      const value=JSON.parse(raw);
      if(!value||Date.now()-Number(value.at||0)>30*60*1000){sessionStorage.removeItem(COMMERCE_CHECKOUT_RETURN_KEY);return false;}
      const samePublication=!value.publicationId||!currentWorkId()||String(value.publicationId)===String(currentWorkId());
      const sameSource=!value.source||String(value.source)===String(source());
      return samePublication&&sameSource;
    }catch(_){return false;}
  }
  function clearCheckoutEndingReturn(){try{sessionStorage.removeItem(COMMERCE_CHECKOUT_RETURN_KEY);}catch(_){} }
  function forceCheckoutReturnToEnding(){
    if(!documentData||!checkoutEndingReturnPending())return false;
    intro.hidden=true;
    host.hidden=true;
    ending.hidden=false;
    ending.classList.add('is-visible');
    setReportVisible(false);
    clearCheckoutEndingReturn();
    syncPublicOwnCopy(documentData).catch(error=>console.warn('Commerce ending restore failed',error));
    return true;
  }
  function rememberCommerceOrderToken(orderId,token){
    try{sessionStorage.setItem(`${COMMERCE_ORDER_TOKEN_PREFIX}${orderId}`,String(token||''));}catch(_){}
  }
  function commerceOrderToken(orderId){
    try{return String(sessionStorage.getItem(`${COMMERCE_ORDER_TOKEN_PREFIX}${orderId}`)||'');}catch(_){return '';}
  }
  function forgetCommerceOrderToken(orderId){try{sessionStorage.removeItem(`${COMMERCE_ORDER_TOKEN_PREFIX}${orderId}`);}catch(_){}}
  async function fetchCanonicalCommerce(doc=documentData){
    const workId=canonicalMasterWorkId(doc);
    if(!workId)return null;
    const response=await fetch(`${publicOwnCopyApiBase()}/commerce/work/${encodeURIComponent(workId)}`,{cache:'no-store'});
    const payload=await response.json().catch(()=>null);
    if(!response.ok||!payload?.ok)return null;
    return payload.commerce||null;
  }
  async function fetchCommerceOwnership(){
    const publicationId=currentWorkId();
    if(!publicationId)return null;
    const response=await fetch(`${publicOwnCopyApiBase()}/commerce/ownership`,{
      method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',
      body:JSON.stringify({publicationId,readerId:publicOwnCopyReaderId()})
    });
    const payload=await response.json().catch(()=>null);
    if(!response.ok||!payload?.ok)return null;
    return payload;
  }
  async function freshOwnedBookshelfClaim(publicationId){
    const response=await fetch(`${publicOwnCopyApiBase()}/commerce/ownership/claim`,{
      method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',
      body:JSON.stringify({publicationId,readerId:publicOwnCopyReaderId()})
    });
    const payload=await response.json().catch(()=>null);
    if(!response.ok||!payload?.ok||!payload?.bookshelfClaim?.token){
      throw new Error(String(payload?.error||'購入済みの一冊を本棚へ用意できませんでした。'));
    }
    return String(payload.bookshelfClaim.token);
  }
  function showAlreadyPurchased(){
    if(!ownCopyButton)return;
    if(ending)ending.classList.add('is-purchased');
    ownCopyButton.disabled=false;
    ownCopyButton.textContent='購入済み・本棚で読む';
    const publicationId=currentWorkId();
    ownCopyButton.onclick=async()=>{
      ownCopyButton.disabled=true;
      if(ownCopyStatus)ownCopyStatus.textContent='購入済みのMY COPYを本棚へ用意しています…';
      try{
        let token=pendingPaidClaimToken(publicationId);
        if(!token)token=await freshOwnedBookshelfClaim(publicationId);
        const claimUrl=publicBookshelfClaimUrl(token,{paidPublicationId:publicationId});
        if(!claimUrl)throw new Error('本棚への受取リンクを作れませんでした。');
        location.href=claimUrl;
      }catch(error){
        console.error(error);
        ownCopyButton.disabled=false;
        if(ownCopyStatus)ownCopyStatus.textContent=String(error?.message||error);
      }
    };
    if(ownCopyStatus)ownCopyStatus.textContent='この作品は購入済みです。再購入はされません。';
  }
  async function syncPublicOwnCopy(doc){
    if(!ownCopyWrap||!ownCopyButton)return;
    const allowed=Boolean(currentWorkId())&&doc?.sharing?.ownCopy?.enabled===true;
    ownCopyWrap.hidden=!allowed;
    ownCopyButton.disabled=false;
    if(ending)ending.classList.remove('is-purchased');
    ownCopyButton.textContent='自分の一冊を受け取る';
    ownCopyButton.onclick=allowed?receivePublicOwnCopy:null;
    if(ownCopyStatus)ownCopyStatus.textContent='';
    if(!allowed)return;
    const gate=commerceGateMode(doc);
    if(gate==='free'){
      if(isOperatorGuide()){
        ownCopyButton.textContent='説明書を本棚に入れる';mirrorGuideReceive();
        const existing=await savedOperatorGuideCopy();
        if(existing&&!ownCopyButton.disabled){
          ownCopyButton.textContent='本棚で読む';
          ownCopyButton.onclick=()=>{location.href=`./local-player/?bookshelfCopy=${encodeURIComponent(existing)}`;};
        }
        mirrorGuideReceive();
      }
      return;
    }
    ownCopyButton.disabled=true;
    ownCopyButton.textContent='購入状態を確認しています…';
    try{
      const ownership=await fetchCommerceOwnership();
      if(ownership?.owned){if(documentData===doc&&doc.extensions?.ahakoManga){mangaOwned=true;rereadPreview=false;syncFirstReadCover();}showAlreadyPurchased();return {owned:true};}
      ownCopyButton.textContent='価格を確認しています…';
      const commerce=await fetchCanonicalCommerce(doc);
      if(!commerce||commerce.status!=='active'||!['copy','purchase','reader_price','support'].includes(String(commerce.mode||''))||!Number.isInteger(Number(commerce.amount))){
        throw new Error('販売価格を確認できませんでした。');
      }
      const amount=Number(commerce.amount);
      if(doc===documentData && firstReadEnabled(doc) && commerce.mode===gate){
        firstReadAmount=amount;
        syncFirstReadCover();
      }
      ownCopyButton.disabled=false;
      ownCopyButton.textContent=commercePreviewLocked(doc)?`${formatJPY(amount)}で続きを読む`:(commerce.mode==='copy'?`${formatJPY(amount)}でMY COPYを発行`:((commerce.mode==='reader_price'||commerce.mode==='support')?'価格を決めてMY COPYを受け取る':`${formatJPY(amount)}で購入して受け取る`));
      if (rereadPreview && commerce.mode === gate) ownCopyButton.textContent = `${formatJPY(amount)}で購入する`;
      ownCopyButton.onclick=()=>purchasePublicOwnCopy(commerce);
      if(ownCopyStatus)ownCopyStatus.textContent=commercePreviewLocked(doc)?'購入すると、この続きから再開します。MY COPYも本棚に届きます。':'決済後、この作品を自分の本棚に受け取れます。';
      return {commerce,owned:ownership?.owned};
    }catch(error){
      console.warn('Commerce price lookup failed',error);
      ownCopyButton.disabled=false;
      ownCopyButton.textContent='購入して受け取る';
      ownCopyButton.onclick=()=>purchasePublicOwnCopy(null);
      if(ownCopyStatus)ownCopyStatus.textContent='価格は決済前に確認できます。';
    }
  }
  function authorSessionTokenForPurchase(){
    try{return String(JSON.parse(localStorage.getItem('ahako-author-session-v1')||'null')?.token||'');}catch(_){return '';}
  }
  async function fetchAuthorPurchaseBalance(authorToken){
    if(!authorToken)return null;
    const response=await fetch(`${publicOwnCopyApiBase()}/stripe/connect/balance`,{
      headers:{'Accept':'application/json','Authorization':`Bearer ${authorToken}`},cache:'no-store'
    });
    const payload=await response.json().catch(()=>null);
    if(response.status===401||response.status===403)return null;
    if(!response.ok||!payload?.ok)throw new Error(String(payload?.error||'売上残高を確認できませんでした。'));
    return payload;
  }
  function ensureBalancePurchaseModalStyle(){
    if(document.getElementById('ahakoBalancePurchaseStyle'))return;
    const style=document.createElement('style');style.id='ahakoBalancePurchaseStyle';
    style.textContent=`
      .ahako-balance-modal{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(20,18,15,.48);font-family:inherit}
      .ahako-balance-card{width:min(420px,calc(100vw - 32px));box-sizing:border-box;background:#fff;color:#201d19;border:1px solid rgba(32,29,25,.14);border-radius:18px;padding:24px;box-shadow:0 18px 60px rgba(0,0,0,.22)}
      .ahako-balance-card h2{font-size:18px;line-height:1.5;margin:0 0 18px;font-weight:700}
      .ahako-balance-rows{border-top:1px solid rgba(32,29,25,.12);border-bottom:1px solid rgba(32,29,25,.12);padding:10px 0;margin-bottom:14px}
      .ahako-balance-row{display:flex;justify-content:space-between;gap:18px;padding:7px 0;font-size:14px}
      .ahako-balance-row strong{font-size:16px;white-space:nowrap}
      .ahako-balance-note{font-size:12px;line-height:1.7;color:#777067;margin:0 0 18px}
      .ahako-balance-actions{display:grid;gap:9px}
      .ahako-balance-actions button{appearance:none;width:100%;min-height:48px;border-radius:999px;border:1px solid #211e1a;background:#211e1a;color:#fff;font:inherit;font-weight:700;cursor:pointer}
      .ahako-balance-actions button.secondary{background:#fff;color:#211e1a}
      .ahako-balance-actions button.ghost{border-color:transparent;background:transparent;color:#777067;min-height:40px}
      @media(max-width:520px){.ahako-balance-card{padding:20px;border-radius:16px}.ahako-balance-modal{padding:16px}}
    `;
    document.head.appendChild(style);
  }
  function showBalancePurchaseModal({amount,available,mode='choice',after=null}){
    ensureBalancePurchaseModalStyle();
    return new Promise(resolve=>{
      const overlay=document.createElement('div');overlay.className='ahako-balance-modal';
      const enough=Number(available)>=Number(amount);
      const remaining=Math.max(0,Number(available)-Number(amount));
      const shortage=Math.max(0,Number(amount)-Number(available));
      const success=mode==='success';
      overlay.innerHTML=`<div class="ahako-balance-card" role="dialog" aria-modal="true" aria-label="${success?'購入完了':'購入方法'}">
        <h2>${success?'売上残高で購入しました':'購入方法を選ぶ'}</h2>
        <div class="ahako-balance-rows">
          ${success?`<div class="ahako-balance-row"><span>購入前残高</span><strong>${formatJPY(available)}</strong></div>
          <div class="ahako-balance-row"><span>作品価格</span><strong>${formatJPY(amount)}</strong></div>
          <div class="ahako-balance-row"><span>購入後残高</span><strong>${formatJPY(after==null?remaining:after)}</strong></div>`:
          `<div class="ahako-balance-row"><span>作品価格</span><strong>${formatJPY(amount)}</strong></div>
          <div class="ahako-balance-row"><span>利用可能残高</span><strong>${formatJPY(available)}</strong></div>
          <div class="ahako-balance-row"><span>${enough?'購入後残高':'不足額'}</span><strong>${formatJPY(enough?remaining:shortage)}</strong></div>`}
        </div>
        <p class="ahako-balance-note">${success?'MY COPYを本棚に受け取れます。':(enough?'売上残高はStripeで確認した利用可能額です。':'売上残高が足りないため、残高からは購入できません。')}</p>
        <div class="ahako-balance-actions">
          ${success?'<button data-choice="done">本棚で見る</button>':
            (enough?`<button data-choice="balance">${formatJPY(amount)}を売上残高から支払う</button><button class="secondary" data-choice="card">カードで支払う</button><button class="ghost" data-choice="cancel">キャンセル</button>`:
            `<button data-choice="card">カードで支払う</button><button class="ghost" data-choice="cancel">キャンセル</button>`)}
        </div></div>`;
      const finish=value=>{overlay.remove();resolve(value);};
      overlay.addEventListener('click',event=>{
        const button=event.target.closest('[data-choice]');
        if(button)finish(button.dataset.choice);
        else if(event.target===overlay)finish('cancel');
      });
      document.body.appendChild(overlay);
    });
  }

  function showBalanceDiagnosticModal(payload){
    ensureBalancePurchaseModalStyle();
    const d=payload?.diagnostic||{};
    const stage=String(d.stage||'unknown');
    const stageLabel=stage==='account_debit'?'Account Debit':stage==='transfer_or_finalize'?'Transfer / Order確定':stage==='self_purchase_guard'?'自作品チェック':stage;
    const yen=v=>Number.isFinite(Number(v))?formatJPY(Number(v)):'—';
    const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    return new Promise(resolve=>{
      const overlay=document.createElement('div');overlay.className='ahako-balance-modal';
      overlay.innerHTML=`<div class="ahako-balance-card" role="dialog" aria-modal="true" aria-label="残高購入エラー">
        <h2>残高購入エラー</h2>
        <div class="ahako-balance-rows">
          <div class="ahako-balance-row"><span>失敗した段階</span><strong>${esc(stageLabel)}</strong></div>
          <div class="ahako-balance-row"><span>利用可能残高</span><strong>${yen(d.availableBefore)}</strong></div>
          <div class="ahako-balance-row"><span>購入金額</span><strong>${yen(d.orderAmount)}</strong></div>
          <div class="ahako-balance-row"><span>Stripe code</span><strong>${esc(d.stripeCode||'—')}</strong></div>
          <div class="ahako-balance-row"><span>HTTP status</span><strong>${esc(d.stripeStatus||'—')}</strong></div>
        </div>
        <p class="ahako-balance-note" style="word-break:break-word"><strong>内容</strong><br>${esc(d.message||payload?.error||'不明なエラー')}</p>
        <p class="ahako-balance-note" style="word-break:break-all"><strong>Order</strong><br>${esc(d.orderId||'—')}</p>
        <div class="ahako-balance-actions"><button data-choice="close">閉じる</button></div>
      </div>`;
      const close=()=>{overlay.remove();resolve();};
      overlay.addEventListener('click',e=>{if(e.target.closest('[data-choice="close"]')||e.target===overlay)close();});
      document.body.appendChild(overlay);
    });
  }

  function chooseReaderPrice(){
    ensureBalancePurchaseModalStyle();
    return new Promise(resolve=>{
      const overlay=document.createElement('div');overlay.className='ahako-balance-modal';
      overlay.innerHTML=`<div class="ahako-balance-card" role="dialog" aria-modal="true" aria-label="MY COPYの価格">
        <h2>この一冊に、いくら付けますか？</h2>
        <p class="ahako-balance-note">100円以上・100円単位で、読者がMY COPYの価格を決められます。</p>
        <div class="ahako-balance-actions">
          <button data-price="100">¥100</button><button class="secondary" data-price="300">¥300</button>
          <button class="secondary" data-price="500">¥500</button><button class="secondary" data-price="1000">¥1,000</button>
        </div>
        <div class="ahako-balance-row" style="margin-top:12px"><span>自由入力</span><strong><input data-reader-price type="number" inputmode="numeric" min="100" max="100000" step="100" value="100" style="width:110px"> 円</strong></div>
        <p data-reader-price-error class="ahako-balance-note" style="min-height:1.4em"></p>
        <div class="ahako-balance-actions"><button data-choice="custom">この価格にする</button><button class="ghost" data-choice="cancel">キャンセル</button></div>
      </div>`;
      const finish=value=>{overlay.remove();resolve(value);};
      overlay.addEventListener('click',event=>{
        const preset=event.target.closest('[data-price]');
        if(preset){finish(Number(preset.dataset.price));return;}
        const choice=event.target.closest('[data-choice]')?.dataset.choice;
        if(choice==='cancel'||event.target===overlay){finish(null);return;}
        if(choice==='custom'){
          const value=Number(overlay.querySelector('[data-reader-price]')?.value);
          const error=overlay.querySelector('[data-reader-price-error]');
          if(!Number.isInteger(value)||value<100||value>100000||value%100!==0){if(error)error.textContent='100円〜100,000円の100円単位で入力してください。';return;}
          finish(value);
        }
      });
      document.body.appendChild(overlay);
    });
  }


  function confirmSalesConditions(order,title='MY COPY'){
    const amount=Number(order?.amount),currency=String(order?.currency||'JPY').toUpperCase();
    if(!Number.isInteger(amount)||amount<=0||currency!=='JPY')return Promise.reject(new Error('購入金額を確認できません。'));
    return new Promise(resolve=>{
      const previousFocus=document.activeElement,overlay=document.createElement('div');
      overlay.style.cssText='position:fixed;inset:0;z-index:2147483646;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:16px;padding-top:max(16px,env(safe-area-inset-top));padding-bottom:max(16px,env(safe-area-inset-bottom));';
      const card=document.createElement('section');card.setAttribute('role','dialog');card.setAttribute('aria-modal','true');card.setAttribute('aria-label','購入内容と販売条件');card.tabIndex=-1;
      card.style.cssText='width:min(100%,440px);max-height:85vh;overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;background:#fff;color:#171717;border-radius:16px;padding:20px;font-family:-apple-system,BlinkMacSystemFont,sans-serif;font-size:16px;line-height:1.7;text-align:left;';
      card.innerHTML='<h2 style="font-size:20px;margin:0 0 12px">購入内容を確認</h2><p data-title style="overflow-wrap:anywhere"></p><p data-price style="font-weight:bold"></p><p>MY COPY 1冊の単発購入です。有料ロック作品では、購入により続きを読めるようになります。決済成功の確認後に受け取れます。</p><p>正常に提供できている作品の購入者都合の返金は原則受け付けません。二重課金・提供不具合・法令上の対応は別に受け付けます。</p><p>本棚は端末・ブラウザに保存されます。端末変更や保存データ削除後の再受取は保証できません。</p><p><a href="https://yuya-narita.github.io/scene/sales/" target="_blank" rel="noopener noreferrer" style="color:#174b97">販売条件・販売者情報</a> ／ <a href="https://yuya-narita.github.io/scene/terms/" target="_blank" rel="noopener noreferrer" style="color:#174b97">利用規約</a> ／ <a href="https://yuya-narita.github.io/scene/privacy/" target="_blank" rel="noopener noreferrer" style="color:#174b97">プライバシー</a></p><label style="display:flex;gap:10px;align-items:flex-start;padding:12px 0"><input type="checkbox" data-consent style="width:22px;height:22px;flex-shrink:0;margin-top:3px"><span>購入内容・販売条件・利用規約を確認し、同意します。</span></label><button type="button" data-proceed disabled style="width:100%;min-height:48px;background:#171717;color:#fff;border:0;border-radius:10px;font-size:16px;opacity:.45">購入手続きへ進む</button><button type="button" data-cancel style="width:100%;min-height:44px;margin-top:8px;background:#fff;color:#171717;border:1px solid #bbb;border-radius:10px;font-size:16px">戻る・キャンセル</button>';
      card.querySelector('[data-title]').textContent=String(title||'MY COPY');card.querySelector('[data-price]').textContent='お支払総額 ¥'+amount.toLocaleString('ja-JP');
      const check=card.querySelector('[data-consent]'),proceed=card.querySelector('[data-proceed]');
      check.onchange=()=>{proceed.disabled=!check.checked;proceed.style.opacity=check.checked?'1':'.45';};
      const finish=value=>{document.removeEventListener('keydown',onKey);overlay.remove();previousFocus?.focus?.();resolve(value);};
      const onKey=event=>{if(event.key==='Escape'){event.preventDefault();finish(null);}else if(event.key==='Tab'){const items=[...card.querySelectorAll('a,input,button')].filter(x=>!x.disabled);const first=items[0],last=items[items.length-1];if(event.shiftKey&&(document.activeElement===first||document.activeElement===card)){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}}};
      card.querySelector('[data-cancel]').onclick=()=>finish(null);
      proceed.onclick=()=>{if(check.checked)finish({accepted:true,version:'ahako-sales-20261013-v1',amount,currency});};
      overlay.onclick=event=>{if(event.target===overlay)finish(null);};
      overlay.appendChild(card);document.body.appendChild(overlay);document.addEventListener('keydown',onKey);card.focus();
    });
  }

  async function purchasePublicOwnCopy(commerceHint=null){
    const publicationId=currentWorkId();if(!publicationId||!ownCopyButton)return;
    ownCopyButton.disabled=true;
    if(ownCopyStatus)ownCopyStatus.textContent='購入手続きを用意しています…';
    try{
      if(!commerceHint)commerceHint=await fetchCanonicalCommerce(documentData).catch(()=>null);
      const readerPriceMode=['reader_price','support'].includes(String(commerceHint?.mode||''));
      let readerAmount=null;
      if(readerPriceMode){
        readerAmount=await chooseReaderPrice();
        if(readerAmount==null){ownCopyButton.disabled=false;if(ownCopyStatus)ownCopyStatus.textContent='購入をキャンセルしました。';return;}
      }
      const orderResponse=await fetch(`${publicOwnCopyApiBase()}/commerce/order`,{
        method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',
        body:JSON.stringify({publicationId,readerId:publicOwnCopyReaderId(),...(readerAmount!=null?{readerAmount}:{})})
      });
      const orderPayload=await orderResponse.json().catch(()=>null);
      if(!orderResponse.ok||!orderPayload?.ok||!orderPayload?.order?.orderId||!orderPayload?.accessToken){
        if(String(orderPayload?.code||'')==='ALREADY_OWNED'){
          showAlreadyPurchased();
          return;
        }
        throw new Error(String(orderPayload?.error||'購入手続きを開始できませんでした。'));
      }
      const orderId=String(orderPayload.order.orderId);
      const accessToken=String(orderPayload.accessToken);
      rememberCommerceOrderToken(orderId,accessToken);
      const salesConsent=await confirmSalesConditions(orderPayload.order,String(documentData?.title||'MY COPY'));
      if(!salesConsent){ownCopyButton.disabled=false;if(ownCopyStatus)ownCopyStatus.textContent='購入をキャンセルしました。金額を変更する場合は、もう一度購入手続きを開いてください。';return;}

      const authorToken=authorSessionTokenForPurchase();
      let useAuthorBalance=false;
      let selectedPaymentMethod='card';
      let displayedBalance=null;
      if(authorToken){
        if(ownCopyStatus)ownCopyStatus.textContent='売上残高を確認しています…';
        const balance=await fetchAuthorPurchaseBalance(authorToken);
        if(balance?.connected&&balance.balancePurchaseEnabled!==false){
          displayedBalance=Math.max(0,Number(balance.available)||0);
          const choice=await showBalancePurchaseModal({amount:Number(orderPayload.order.amount),available:displayedBalance});
          if(choice==='cancel'){
            ownCopyButton.disabled=false;
            if(ownCopyStatus)ownCopyStatus.textContent='購入をキャンセルしました。';
            return;
          }
          selectedPaymentMethod=choice==='balance'?'author_balance':'card';
          useAuthorBalance=selectedPaymentMethod==='author_balance';
        }
      }
      const checkoutHeaders={'Content-Type':'application/json','X-Order-Token':accessToken};
      if(selectedPaymentMethod==='author_balance'){
        checkoutHeaders.Authorization=`Bearer ${authorToken}`;
      }
      const checkoutBody={
        returnUrl:cleanCommerceReturnUrl(),
        salesConsent,
        paymentMethod:selectedPaymentMethod,
        useAuthorBalance:selectedPaymentMethod==='author_balance'
      };
      const checkoutUrl=`${publicOwnCopyApiBase()}/commerce/order/${encodeURIComponent(orderId)}/checkout`;
      const checkoutInit={method:'POST',headers:checkoutHeaders,cache:'no-store',body:JSON.stringify(checkoutBody)};
      let checkoutResponse,checkoutPayload;
      // Sandbox-only regression harness: when ?ahakoDoublePurchaseRegression=1 is
      // present and author-balance payment is selected, fire the exact same
      // checkout request twice concurrently. Production behavior is unchanged.
      const doublePurchaseRegression=selectedPaymentMethod==='author_balance'
        &&orderPayload.paymentEnvironment==='test'
        &&new URLSearchParams(location.search).get('ahakoDoublePurchaseRegression')==='1';
      if(doublePurchaseRegression){
        const [a,b]=await Promise.all([fetch(checkoutUrl,checkoutInit),fetch(checkoutUrl,checkoutInit)]);
        const [pa,pb]=await Promise.all([a.json().catch(()=>null),b.json().catch(()=>null)]);
        const pairs=[[a,pa],[b,pb]];
        const success=pairs.find(([r,p])=>r.ok&&p?.ok&&p?.paid===true&&p?.paymentRail==='connected_balance');
        const blocked=pairs.find(([r,p])=>!r.ok&&['BALANCE_PURCHASE_BUSY','ORDER_ALREADY_PAID','ORDER_NOT_PAYABLE'].includes(String(p?.code||'')));
        console.info('[AHAKO double-purchase regression]',pairs.map(([r,p])=>({status:r.status,ok:p?.ok,code:p?.code,paid:p?.paid,orderId:p?.orderId})));
        if(success&&blocked){
          [checkoutResponse,checkoutPayload]=success;
          setTimeout(()=>alert(`二重決済回帰テスト PASS\n成功: 1件\nブロック: ${String(blocked[1]?.code||blocked[0]?.status)}\n\n決済監査でDebit/Transfer/MY COPYが各1件か確認してください。`),0);
        }else{
          const summary=pairs.map(([r,p],i)=>`#${i+1} HTTP ${r.status} / ${String(p?.code||'OK')} / paid=${String(p?.paid===true)}`).join('\n');
          throw new Error(`二重決済回帰テスト 要確認\n${summary}`);
        }
      }else{
        checkoutResponse=await fetch(checkoutUrl,checkoutInit);
        checkoutPayload=await checkoutResponse.json().catch(()=>null);
      }
      if(!checkoutResponse.ok||!checkoutPayload?.ok){
        if(checkoutPayload?.diagnostic){
          await showBalanceDiagnosticModal(checkoutPayload);
          ownCopyButton.disabled=false;
          if(ownCopyStatus)ownCopyStatus.textContent='残高購入の診断情報を表示しました。';
          return;
        }
        throw new Error(String(checkoutPayload?.error||'Stripe決済を開始できませんでした。'));
      }
      if(checkoutPayload?.paid===true&&checkoutPayload?.paymentRail==='connected_balance'){
        const before=Number.isFinite(Number(checkoutPayload.availableBefore))?Number(checkoutPayload.availableBefore):displayedBalance;
        const after=Number.isFinite(Number(checkoutPayload.availableAfter))?Number(checkoutPayload.availableAfter):Math.max(0,Number(before||0)-Number(checkoutPayload.amount||orderPayload.order.amount||0));
        if(ownCopyStatus)ownCopyStatus.textContent='売上残高から購入しました。';
        await showBalancePurchaseModal({mode:'success',amount:Number(checkoutPayload.amount||orderPayload.order.amount),available:Number(before||0),after});
        if(ownCopyStatus)ownCopyStatus.textContent='MY COPYを本棚へ用意しています…';
        await finishPaidOwnCopy(orderId,accessToken,{continueReading:commercePreviewLocked(documentData)});
        return;
      }
      if(selectedPaymentMethod==='author_balance'){
        await showBalanceDiagnosticModal({
          error:'売上残高を選択したのにカード決済URLが返されました。',
          diagnostic:{
            stage:'client_checkout_guard',
            message:`残高購入要求に対してWorkerが通常Checkoutを返しました。 paymentMethod=${selectedPaymentMethod}, useAuthorBalance=${String(useAuthorBalance)}`,
            stripeCode:'',
            stripeStatus:null,
            availableBefore:displayedBalance,
            orderAmount:Number(orderPayload.order.amount),
            orderId
          }
        });
        ownCopyButton.disabled=false;
        if(ownCopyStatus)ownCopyStatus.textContent='残高購入の診断情報を表示しました。';
        return;
      }
      if(!checkoutPayload?.checkoutUrl){
        throw new Error('Stripe決済を開始できませんでした。');
      }
      // Purchase exists only on the ending screen. Remember that exact UI state
      // before leaving for Stripe so browser Back/BFCache can never strand the
      // reader on the cover or a disabled pre-checkout snapshot.
      rememberCheckoutEndingReturn();
      location.href=String(checkoutPayload.checkoutUrl);
    }catch(error){
      console.error(error);
      const message=String(error?.message||error||'購入手続きを開始できませんでした。');
      // Keep the actual checkout error visible. Re-syncing here used to overwrite
      // it immediately with the normal price/status text, making failures look
      // like the button simply did nothing.
      ownCopyButton.disabled=false;
      if(ownCopyStatus)ownCopyStatus.textContent=message;
    }
  }
  async function finishPaidOwnCopy(orderId,accessToken,{continueReading=false}={}){
    const response=await fetch(`${publicOwnCopyApiBase()}/commerce/order/${encodeURIComponent(orderId)}/own-copy`,{
      method:'POST',headers:{'Content-Type':'application/json','X-Order-Token':accessToken},cache:'no-store',body:'{}'
    });
    const payload=await response.json().catch(()=>null);
    if(!response.ok||!payload?.ok)throw new Error(String(payload?.error||'購入した一冊を受け取れませんでした。'));
    const token=String(payload?.bookshelfClaim?.token||'');
    const claimUrl=publicBookshelfClaimUrl(token,{paidPublicationId:currentWorkId()});
    if(!claimUrl)throw new Error('本棚への受取リンクを作れませんでした。');
    forgetCommerceOrderToken(orderId);
    if(continueReading){
      try{sessionStorage.setItem(`ahako:paid-claim:${currentWorkId()}`,token);}catch(_){}
      const accessSrc=`${publicOwnCopyApiBase()}/work/${encodeURIComponent(currentWorkId())}/access?reader_id=${encodeURIComponent(publicOwnCopyReaderId())}`;
      const next=new URL(cleanCommerceReturnUrl());next.searchParams.set('src',accessSrc);next.searchParams.set('paid_continue','1');
      location.replace(next.toString());return;
    }
    location.href=claimUrl;
  }
  async function handleCommerceReturn(){
    const payment=String(params.get('payment')||'');
    const orderId=String(params.get('order_id')||'');
    if(!payment||!/^order_[a-f0-9]{32}$/i.test(orderId))return false;
    const accessToken=commerceOrderToken(orderId);
    if(payment==='cancel'){
      if(ownCopyStatus)ownCopyStatus.textContent='購入はキャンセルされました。';
      history.replaceState(null,'',cleanCommerceReturnUrl());
      return true;
    }
    if(payment!=='success'||!/^[a-f0-9]{48}$/i.test(accessToken)){
      if(ownCopyStatus)ownCopyStatus.textContent='購入状態を確認できませんでした。';
      return true;
    }
    if(ownCopyWrap)ownCopyWrap.hidden=false;
    if(ownCopyButton){ownCopyButton.disabled=true;ownCopyButton.textContent='決済を確認しています…';}
    if(ownCopyStatus)ownCopyStatus.textContent='Stripeからの決済完了を確認しています…';
    for(let i=0;i<12;i++){
      const response=await fetch(`${publicOwnCopyApiBase()}/commerce/order/${encodeURIComponent(orderId)}`,{
        headers:{'X-Order-Token':accessToken},cache:'no-store'
      });
      const payload=await response.json().catch(()=>null);
      if(response.ok&&payload?.ok&&payload?.order?.status==='paid'){
        if(ownCopyStatus)ownCopyStatus.textContent='決済を確認しました。本棚に一冊を用意しています…';
        await finishPaidOwnCopy(orderId,accessToken,{continueReading:commercePreviewLocked(documentData)});
        return true;
      }
      await new Promise(resolve=>setTimeout(resolve,1000));
    }
    if(ownCopyButton){ownCopyButton.disabled=false;ownCopyButton.textContent='決済確認をもう一度試す';ownCopyButton.onclick=()=>handleCommerceReturn();}
    if(ownCopyStatus)ownCopyStatus.textContent='決済確認に少し時間がかかっています。もう一度お試しください。';
    return true;
  }
  async function receivePublicOwnCopy(){
    const workId=currentWorkId();if(!workId||!ownCopyButton)return;
    ownCopyButton.disabled=true;
    if(ownCopyStatus)ownCopyStatus.textContent='自分の一冊を用意しています…';
    try{
      const endpoint=isOperatorGuide()?`${publicOwnCopyApiBase()}/operator-guide/own-copy`:`${publicOwnCopyApiBase()}/work/${encodeURIComponent(workId)}/own-copy`;
      const response=await fetch(endpoint,{
        method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',
        body:JSON.stringify({readerId:publicOwnCopyReaderId()})
      });
      const payload=await response.json().catch(()=>null);
      if(!response.ok||!payload?.ok){
        const code=String(payload?.code||'');
        if(code==='OWN_COPY_NOT_ALLOWED')throw new Error('作者がこの作品の受け取りを停止しました。');
        if(code==='OWN_COPY_GATE_REQUIRED')throw new Error('この作品の受け取りには購入が必要です。');
        if(code==='WORK_NOT_PUBLIC')throw new Error('この作品は現在公開されていません。');
        throw new Error(String(payload?.error||'自分の一冊を受け取れませんでした。'));
      }
      if(isOperatorGuide()&&/^copy_[a-f0-9]{32}$/.test(payload?.distribution?.copyId||'')){try{localStorage.setItem(OPERATOR_GUIDE_COPY_KEY,payload.distribution.copyId);}catch(_){}}
      const token=String(payload?.bookshelfClaim?.token||'');
      const external=needsExternalSafariHandoff();
      if(external){
        const handoffId=newBookshelfHandoffId();
        rememberBookshelfClaimSource(handoffId,token);
        const claimUrl=publicBookshelfClaimUrl(token,{handoffId,external:true});
        if(!claimUrl)throw new Error('本棚への受取リンクを作れませんでした。');
        ownCopyButton.disabled=false;
        ownCopyButton.textContent='Safariで本棚を開く';
        if(ownCopyStatus)ownCopyStatus.textContent='一冊を用意しました。Safariの本棚で受け取れます。';
        ownCopyButton.onclick=()=>{try{const target=new URL(claimUrl);location.href=`x-safari-https://${target.host}${target.pathname}${target.search}${target.hash}`;}catch(error){console.error(error);}};
        return;
      }
      const claimUrl=publicBookshelfClaimUrl(token);
      if(!claimUrl)throw new Error('本棚への受取リンクを作れませんでした。');
      if(ownCopyStatus)ownCopyStatus.textContent='本棚へ入れています…';
      location.href=claimUrl;
    }catch(error){
      console.error(error);
      ownCopyButton.disabled=false;
      ownCopyButton.textContent='もう一度試す';
      if(ownCopyStatus)ownCopyStatus.textContent=String(error?.message||error);
    }
  }

  function bindReportControls(){
    if(!reportButton||!reportDialog)return;
    const reason=()=>reportDialog.querySelector('input[name="reportReason"]:checked')?.value||'other';
    const rightsClaim=()=>reason()==='copyright'||reason()==='unauthorized';
    const updateRequirements=()=>{
      const required=rightsClaim();
      if(reportEvidenceRequired)reportEvidenceRequired.hidden=!required;
      if(reportContactRequired)reportContactRequired.hidden=!required;
      if(reportEvidenceUrl)reportEvidenceUrl.required=required;
      if(reportContact)reportContact.required=required;
      if(reportContactHint)reportContactHint.textContent=required
        ? '権利関係の確認が必要な場合に運営から連絡します。'
        : '「その他」の報告では任意です。';
    };
    const sync=()=>{
      const id=currentWorkId()||'不明';
      if(reportWorkId)reportWorkId.textContent=id;
      if(reportUrl)reportUrl.textContent=location.href;
      if(reportStatus)reportStatus.textContent='根拠を確認できる情報と一緒に運営へ送信します。';
      if(reportCopy){reportCopy.disabled=false;reportCopy.textContent='運営に申立てを送る';}
      updateRequirements();
    };
    reportDialog.querySelectorAll('input[name="reportReason"]').forEach(el=>el.addEventListener('change',updateRequirements));
    reportButton.addEventListener('click',()=>{sync();reportDialog.showModal();});

    // v0.3.61 — iOS Safari: the close control must never participate in
    // form validation, and the terminating touch must not fall through to
    // a field underneath the dialog after it closes.
    const reportClose=document.getElementById('publicReportClose');
    const closeReportDialog=(event)=>{
      if(event){
        event.preventDefault();
        event.stopPropagation();
        if(typeof event.stopImmediatePropagation==='function')event.stopImmediatePropagation();
      }
      const active=document.activeElement;
      if(active&&typeof active.blur==='function')active.blur();
      if(reportDialog.open)reportDialog.close('cancel');
    };
    if(reportClose){
      reportClose.addEventListener('pointerdown',(event)=>{
        event.preventDefault();
        event.stopPropagation();
      });
      reportClose.addEventListener('touchstart',(event)=>{
        event.preventDefault();
        event.stopPropagation();
      },{passive:false});
      reportClose.addEventListener('touchend',closeReportDialog,{passive:false});
      reportClose.addEventListener('click',closeReportDialog);
    }

    reportCopy?.addEventListener('click',async()=>{
      const workId=currentWorkId();
      const claimReason=reason();
      const subject=reportSubject?.value||'other';
      const evidenceUrl=(reportEvidenceUrl?.value||'').trim();
      const details=(reportDetails?.value||'').trim();
      const contact=(reportContact?.value||'').trim();
      const required=rightsClaim();
      if(!workId){if(reportStatus)reportStatus.textContent='公開作品IDを取得できませんでした。';return;}
      if(!details){if(reportStatus)reportStatus.textContent='詳しい内容を入力してください。';reportDetails?.focus();return;}
      if(required&&!evidenceUrl){if(reportStatus)reportStatus.textContent='元作品・権利を確認できるURLを入力してください。';reportEvidenceUrl?.focus();return;}
      if(evidenceUrl){try{const u=new URL(evidenceUrl);if(!/^https?:$/.test(u.protocol))throw new Error();}catch{if(reportStatus)reportStatus.textContent='元作品URLを http(s):// から入力してください。';reportEvidenceUrl?.focus();return;}}
      if(required&&!contact){if(reportStatus)reportStatus.textContent='連絡先メールを入力してください。';reportContact?.focus();return;}
      if(contact&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)){if(reportStatus)reportStatus.textContent='連絡先メールの形式を確認してください。';reportContact?.focus();return;}
      if(!reportConfirm?.checked){if(reportStatus)reportStatus.textContent='報告内容が正確であることを確認してください。';reportConfirm?.focus();return;}
      const originalText=reportCopy.textContent;
      reportCopy.disabled=true;reportCopy.textContent='送信中…';
      if(reportStatus)reportStatus.textContent='運営へ申立てを送信しています。';
      try{
        const srcUrl=new URL(source(),location.href);
        const apiBase=srcUrl.pathname.includes('/work/')?srcUrl.origin:'https://scene-studio-api.a-hako.workers.dev';
        const response=await fetch(`${apiBase}/report`,{
          method:'POST',headers:{'Content-Type':'application/json'},
          body:JSON.stringify({workId,reason:claimReason,subject,evidenceUrl,details,contact,confirmed:true,url:location.href,sourceUrl:srcUrl.toString()})
        });
        const data=await response.json().catch(()=>({}));
        if(!response.ok||!data.ok)throw new Error(data.error||`HTTP ${response.status}`);
        if(reportStatus)reportStatus.textContent='申立てを受け付けました。運営が内容を確認します。';
        reportCopy.textContent='送信済み';
      }catch(error){
        console.warn('Report submission failed',error);
        if(reportStatus)reportStatus.textContent='送信できませんでした。入力内容を確認してもう一度お試しください。';
        reportCopy.disabled=false;reportCopy.textContent=originalText;
      }
    });
  }

  async function fetchScene() {
    document.documentElement.classList.add('public-book-loading');
    setShelfReturnReading(false);
    errorPanel.hidden = true;
    const src = source();
    const response = await fetch(src, { cache: 'no-store' });
    if (!response.ok) {
      const error = new Error(`Scene JSONを取得できませんでした (${response.status})\n${src}`);
      error.status = response.status;
      error.source = src;
      throw error;
    }

    const doc = hydratePublicAudio(await response.json());
    ScenePlayerCore.validate(doc);
    if (!currentWorkId() && window.AhakoMangaBridge && await window.AhakoMangaBridge.open(doc,{source:response.url})) {
      document.documentElement.classList.remove('public-book-loading');
      return;
    }
    documentData = doc;
    mangaOwned=false;rereadPreview=false;
    syncPublicPageVideos();
    try{sceneReachTracker?.dispose();sceneReachTracker=window.AhakoSceneReach?.create(currentWorkId(),doc.readingMeasurement)||null;}catch(_){sceneReachTracker=null;}sceneReachReady=false;
    if(commercePreviewLocked(doc)&&!params.get('payment')){
      try{
        const ownership=await fetchCommerceOwnership();
        if(ownership?.owned){
          const accessSrc=`${publicOwnCopyApiBase()}/work/${encodeURIComponent(currentWorkId())}/access?reader_id=${encodeURIComponent(publicOwnCopyReaderId())}`;
          // V187: an ordinary revisit from あ箱の本 must still open on the cover.
          // paid_continue is reserved only for the immediate Stripe success path.
          const next=new URL(location.href);
          next.searchParams.set('src',accessSrc);
          next.searchParams.delete('paid_continue');
          location.replace(next.toString());return;
        }
      }catch(error){console.warn('Paid access probe failed',error);}
    }
    applyDocumentMeta(doc);
    if(firstReadEnabled(doc) && completedFirstRead() && !params.get('payment')){
      const preview=await resolveRereadPreview(doc,ownCopyReady);
      if(documentData!==doc)return;
      rereadPreview=preview;
      syncFirstReadCover();
    }
    if(!isOperatorGuide()&&/^[A-Za-z0-9_-]{6,80}$/.test(currentWorkId()||'')){let canonical=document.querySelector('link[rel="canonical"]');if(!canonical){canonical=document.createElement('link');canonical.rel='canonical';document.head.append(canonical);}canonical.href='https://scene-studio-api.a-hako.workers.dev/book/'+encodeURIComponent(currentWorkId());}
    for(const [key,target]of [['intro',intro],['ending',document.getElementById('publicEndingUtilities')||document.getElementById('publicEndingActions')]]){
      if(!target)continue;let share=target.querySelector('[data-public-share]');
      if(!share){share=document.createElement('button');share.type='button';share.dataset.publicShare=key;share.className='public-share-work';share.textContent='この作品を共有';target.append(share);}
      const id=currentWorkId();share.hidden=!id;share.dataset.workShareId=id||'';share.dataset.workShareTitle=doc.title||'作品を共有';
    }
    if(!analyticsViewSent && currentWorkId()){
      analyticsViewSent=true;
      sendAnalytics('view');
      window.AhakoWorkMeasurement?.track(currentWorkId(),params.get('shop')==='mycopy'?'copy_entry_open':'player_open',{surface:'public-player'});
    }

    intro.hidden = false;
    host.hidden = true;
    ending.hidden = true;
    setReportVisible(false);
    if(params.get('payment')){
      clearCheckoutEndingReturn();
      ending.hidden=false;
      intro.hidden=true;
      ending.classList.add('is-visible');
      handleCommerceReturn().catch(error=>{
        console.error(error);
        if(ownCopyStatus)ownCopyStatus.textContent=String(error?.message||error);
      });
    }else if(checkoutEndingReturnPending()){
      // A browser-level Back navigation may restore any older Ahako history entry
      // (cover, player, or ending). Checkout was launched only from ending, so
      // normalize every such return to ending instead of trusting browser history.
      forceCheckoutReturnToEnding();
    }else if(params.get('shop')==='mycopy'&&!shopEntryConsumed&&doc?.sharing?.ownCopy?.enabled===true){
      showShopEntry();
    
    }else if(params.get('paid_continue')==='1'){
      history.replaceState(null,'',(()=>{const u=new URL(location.href);u.searchParams.delete('paid_continue');return u.toString();})());
      const paidLockScene=Math.floor(Number(documentData?.commerce?.ownCopyGate?.lockScene||0));
      const paidStartIndex=paidLockScene>=2&&documentData?.scenes?.[paidLockScene-1]?paidLockScene-1:Math.max(0,safeProgress());
      localStorage.setItem(storageKey(),String(paidStartIndex));
      ensurePlayer(paidStartIndex);
    }
    document.documentElement.classList.remove('public-book-loading');
  }

  function bindPublicControls() {
    if (!player || shellBound) return;
    shellBound = true;

    const left = player.els?.prev;
    const right = player.els?.restart;

    if (left) {
      left.hidden = false;
      left.disabled = false;
      left.textContent = '‹';
      left.setAttribute('aria-label', '表紙に戻る');
      left.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();

        // Public Player: the left header control is always an exit to the cover.
        // Past Scenes remain available only through the author's navigation setting
        // and the downward swipe gesture.
        returnToCover();
      }, true);
    }

    if (right) {
      right.textContent = '♪';
      right.setAttribute('aria-label', '音声をオン・オフ');
      right.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();
        muted = player.toggleMuted();
        right.classList.toggle('is-muted', muted);
        right.setAttribute('aria-pressed', muted ? 'false' : 'true');
      }, true);
    }

    host.addEventListener('sceneplayer:scenechange', onSceneChange);
    host.addEventListener('sceneplayer:advanceintent', onAdvanceIntent);
    host.addEventListener('sceneplayer:end', onEnd);
    host.addEventListener('sceneplayer:autochange', onResonanceAutoChange);
    host.addEventListener('sceneplayer:historyopen', invalidateResonance);
  }

  // Phase 3.2.6: one bounded, silent look-ahead video. Never play it.
  let deliveryWarmVideo=null, deliveryWarmTimer=0;
  function clearDeliveryWarm(){
    clearTimeout(deliveryWarmTimer); deliveryWarmTimer=0;
    if(deliveryWarmVideo){const v=deliveryWarmVideo;deliveryWarmVideo=null;v.pause();v.removeAttribute('src');v.load();}
  }
  function takeDeliveryWarm(src){
    if(!deliveryWarmVideo || deliveryWarmVideo.getAttribute('src')!==src || deliveryWarmVideo.error)return null;
    const v=deliveryWarmVideo;deliveryWarmVideo=null;return v;
  }
  function scheduleDeliveryWarm(index){
    clearTimeout(deliveryWarmTimer);
    if(!player || document.hidden || !ending.hidden || host.hidden){clearDeliveryWarm();return;}
    const owner=player;
    deliveryWarmTimer=setTimeout(()=>{
      if(player!==owner || document.hidden || !ending.hidden || host.hidden)return;
      const scenes=documentData?.scenes||[];
      const current=owner._backgroundStateAt(index);
      const next=index+1<scenes.length?owner._backgroundStateAt(index+1):null;
      const src=next?.mediaType==='video' && next.src!==current.src?next.src:null;
      const conn=navigator.connection;
      if(!src || !/^https?:\/\//i.test(src) || conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType||'')){clearDeliveryWarm();return;}
      if(deliveryWarmVideo?.getAttribute('src')===src && !deliveryWarmVideo.error)return;
      clearDeliveryWarm();
      const v=document.createElement('video');v.muted=true;v.defaultMuted=true;v.playsInline=true;
      v.preload=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)?'metadata':'auto';
      v.src=src;deliveryWarmVideo=v;v.load();
    },400);
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)clearDeliveryWarm();else if(player&&!host.hidden&&ending.hidden)scheduleDeliveryWarm(player.index);});
  window.addEventListener('pagehide',clearDeliveryWarm);

  function onSceneChange(e) {
    if(rereadPreview)return;
    const index = Number(e.detail?.index);
    if(Number.isInteger(index))scheduleDeliveryWarm(index);
    if(sceneReachReady&&!host.hidden){sceneReachTracker?.reach(index);if(Number.isInteger(index))observeReadingReturn();}
    if (Number.isInteger(index) && index > 0) {
      try{localStorage.setItem(storageKey(), String(index));}catch(_){}
    }
    if(e.detail?.direction==='next'){
      analyticsSceneAdvances += 1;
      sendAnalytics('progress',{index});
      measureReading('read_progress',index);
      if(player?.auto)invalidateResonance();
    }

    // Core disables Previous on Scene 1 / when author history is disabled.
    // In Public Player this control is not Previous: it is the always-available cover exit.
    if (player?.els?.prev) {
      player.els.prev.hidden = false;
      player.els.prev.disabled = false;
    }
  }

  function onAdvanceIntent(e){
    if(player?.auto){invalidateResonance();return;}
    const index=Number(e.detail?.index);
    if(Number.isInteger(index)&&index>=0)recordResonanceBoundary(index,e.detail?.at);
  }

  function applyPreviewLockEnding(){
    if(!ending)return;
    // V191: keep purchased ending controls clear of the cover button while lifting them slightly from the toolbar.
    // Previously this style block was only injected while PREVIEW END was active,
    // so normal purchased endings never received the V188/V189 positioning rules.
    if(!document.getElementById('publicPreviewLockStyle')){
      const style=document.createElement('style');
      style.id='publicPreviewLockStyle';
      style.textContent=`
        .public-ending.is-preview-lock .public-ending-inner{justify-content:center!important;}
        .public-ending.is-preview-lock .public-ending-actions{display:none!important;}
        .public-preview-lock-marker{text-align:center;margin:0 auto 34px;max-width:520px;padding:0 24px;}
        .public-preview-lock-marker small{display:block;font:600 11px/1.4 system-ui,sans-serif;letter-spacing:.28em;color:#9b978f;margin-bottom:18px;}
        .public-preview-lock-marker strong{display:block;font:500 clamp(17px,4.5vw,22px)/1.75 system-ui,sans-serif;color:inherit;white-space:nowrap;}
        .public-ending.is-preview-lock .public-own-copy-wrap{width:min(680px,calc(100vw - 48px));margin-left:auto;margin-right:auto;transform:translateY(-32px);}
        .public-ending.is-preview-lock #publicOwnCopyStatus{white-space:nowrap;font-size:clamp(10px,2.8vw,12px);}
        .public-ending.is-purchased:not(.is-preview-lock) .public-ending-actions{transform:translateY(-8px)!important;}
        .public-ending.is-purchased:not(.is-preview-lock) .public-own-copy-wrap{transform:translateY(-24px)!important;}
      `;
      document.head.appendChild(style);
    }
    const locked=commercePreviewLocked(documentData);
    ending.classList.toggle('is-preview-lock',locked);
    let marker=document.getElementById('publicPreviewLockMarker');
    if(locked){
      if(!marker){
        marker=document.createElement('div');
        marker.id='publicPreviewLockMarker';
        marker.className='public-preview-lock-marker';
        marker.innerHTML='<small>PREVIEW END</small><strong>ここから先は、購入すると読めます。</strong>';
        const inner=ending.querySelector('.public-ending-inner')||ending;
        inner.insertBefore(marker,ownCopyWrap||inner.firstChild);
      }
      marker.hidden=false;
      if(endingLabel)endingLabel.hidden=true;
      if(endingLeft)endingLeft.hidden=true;
      if(endingRight)endingRight.hidden=true;
      if(endingCoverButton)endingCoverButton.hidden=true;
      if(ownCopyButton&&!ownCopyButton.disabled){
        const amount=String(ownCopyButton.textContent||'').match(/¥[\d,]+/)?.[0]||'';
        if(amount)ownCopyButton.textContent=`${amount}で続きを読む`;
      }
      if(ownCopyStatus)ownCopyStatus.textContent='購入すると、この続きから再開します。MY COPYも本棚に届きます。';
    }else if(marker){marker.hidden=true;}
  }

  function onEnd() {
    clearDeliveryWarm();
    if(rereadPreview){
      fadePublicAudio();
      showRereadOffer();
      return;
    }
    if(firstReadEnabled()){
      try{localStorage.setItem(firstReadKey(),'1');}catch(_){}
    }
    
    if(!commercePreviewLocked(documentData))void window.AhakoSceneLetter?.show(currentWorkId(),ending);
    setShelfReturnReading(false);
    if(!commercePreviewLocked(documentData)){try{localStorage.removeItem(storageKey());}catch(_){}}
    if(resonanceSession?.valid){
      if(player?.auto)invalidateResonance();
      else if(resonanceSession.samples.length===(documentData?.scenes?.length||1)-1)recordResonanceBoundary((documentData?.scenes?.length||1)-1);
    }
    renderResonanceResult(resonanceScore());
    applyPreviewLockEnding();
    if(!analyticsCompleted){
      analyticsCompleted=true;
      const locked=commercePreviewLocked(documentData),index=Array.isArray(documentData?.scenes)?documentData.scenes.length-1:0;
      sendAnalytics(locked?'preview_complete':'complete',{index,completed:!locked});
      measureReading(locked?'preview_complete':'full_complete',index);
    }

    // Keep player/audio alive underneath the ending screen.
    // This preserves BGM/Ambient as the work's afterglow unless the Scene itself
    // explicitly issued a stop command.
    showEndingWithFade();
  }

  function showEndingWithFade() {
    ending.classList.remove('is-visible');
    ending.hidden = false;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!ending.hidden) ending.classList.add('is-visible');
      });
    });
  }

  function onResonanceAutoChange(e){if(e.detail?.auto)invalidateResonance();}

  function removeShellListeners() {
    host.removeEventListener('sceneplayer:scenechange', onSceneChange);
    host.removeEventListener('sceneplayer:advanceintent', onAdvanceIntent);
    host.removeEventListener('sceneplayer:end', onEnd);
    host.removeEventListener('sceneplayer:autochange', onResonanceAutoChange);
    host.removeEventListener('sceneplayer:historyopen', invalidateResonance);
  }

  const PUBLIC_EXIT_FADE_MS = 850;

  function fadePublicAudio(duration = PUBLIC_EXIT_FADE_MS) {
    if (!player || typeof player.fadeOutAudio !== 'function') return 0;
    try { return player.fadeOutAudio(duration); } catch (_) { return 0; }
  }

  function destroyAfterFade(targetPlayer, duration = PUBLIC_EXIT_FADE_MS) {
    if (!targetPlayer) return;
    window.setTimeout(() => {
      try {
        // The old and new Player instances can share #scenePlayer.
        // Clean up the old instance without clearing the host used by the new one.
        targetPlayer.destroy({ preserveHost: true });
      } catch (_) {}
    }, Math.max(0, duration) + 80);
  }

  function destroyPlayer({ stopAudio = true } = {}) {
    if (!player) return;
    removeShellListeners();

    if (stopAudio) {
      try { player.destroy(); } catch (_) {}
    }
    player = null;
    shellBound = false;
  }

  function stopForExit() {
    window.AhakoMangaBridge?.stopEndingAudio?.();
    if (player) {
      const exitingPlayer = player;
      fadePublicAudio();
      player = null;
      shellBound = false;
      destroyAfterFade(exitingPlayer);
    }
  }

  let shopEntryActive=false,shopEntryConsumed=false;
  function leaveShopEntry() {
    if (!shopEntryActive) return;
    shopEntryActive = false;
    ending.classList.remove('is-shop-entry', 'is-shop-preparing');
    intro.inert = false;
    host.inert = false;
    buildEnding(documentData);
  }

  function showShopEntry({confirmPurchase=true, heading=null}={}) {
    if (shopEntryActive) return;
    shopEntryConsumed = true;
    shopEntryActive = true;
    setReportVisible(false);
    endingLabel.textContent = heading || String(documentData?.title || 'この一冊を、本棚へ');
    endingLabel.hidden = false;
    endingLeft.hidden = true;
    endingRight.hidden = true;
    const label = endingCoverButton?.querySelector('strong');
    if (label) label.textContent = confirmPurchase ? 'まず読んでみる' : '表紙に戻る';

    if (!confirmPurchase) {
      intro.inert = true;
      host.inert = true;
      setShelfReturnReading(false);
      showEndingWithFade();
      return;
    }

    intro.hidden = true;
    host.hidden = true;
    ending.hidden = false;
    ending.classList.add('is-visible', 'is-shop-entry', 'is-shop-preparing');
    const next = new URL(location.href);
    next.searchParams.delete('shop');
    history.replaceState(null, '', next.toString());
    // The bookstore purchase click is the explicit intent. Reuse the existing
    // confirmation and payment flow once; never auto-pay or bypass consent.
    ownCopyReady.then(async result=>{if(!shopEntryActive)return;if(!result?.commerce){ending.classList.remove('is-shop-preparing');return;}try{await purchasePublicOwnCopy(result.commerce);}finally{ending.classList.remove('is-shop-preparing');}}).catch(error=>{ending.classList.remove('is-shop-preparing');if(ownCopyStatus)ownCopyStatus.textContent=String(error?.message||error);});
  }
  function showRereadOffer() {
    if (firstReadAmount !== null && ownCopyButton && !ownCopyButton.disabled && !ending.classList.contains('is-purchased')) {
      ownCopyButton.textContent = `${formatJPY(firstReadAmount)}で購入する`;
    }
    showShopEntry({confirmPurchase:false, heading:'この本を本棚に'});
  }

  function returnToCover() {
    window.AhakoMangaBridge?.closeRetained?.();
    if(documentData?.extensions?.ahakoManga&&firstReadEnabled()&&completedFirstRead()){
      const doc=documentData;rereadPreview=true;
      resolveRereadPreview(doc,ownCopyReady).then(value=>{if(documentData===doc){rereadPreview=value;syncFirstReadCover();}});
    }
    clearDeliveryWarm();
    sceneReachReady=false;void sceneReachTracker?.flush();
    leaveShopEntry();
    if (player) {
      const exitingPlayer = player;
      fadePublicAudio();
      removeShellListeners();
      player = null;
      shellBound = false;
      destroyAfterFade(exitingPlayer);
    }

    ending.classList.remove('is-visible');
    ending.hidden = true;
    showIntro();
  }

  function closeToSource() {
    const ret = returnConfig(documentData || {});
    stopForExit();

    if (ret.url) {
      location.href = ret.url;
      return;
    }

    if (history.length > 1) {
      history.back();
      return;
    }

    // Direct-open fallback: return to the lightweight intro instead of trapping the reader.
    showIntro();
  }

  let mangaOpening=false;
  async function openHostedManga(startAt,skipCover){
    if(mangaOpening)return;
    mangaOpening=true;
    const doc=documentData;
    try{
      if(firstReadEnabled(doc)&&completedFirstRead())rereadPreview=await resolveRereadPreview(doc,ownCopyReady);
    }catch(error){mangaOpening=false;showError(error);return;}
    const manga=doc.extensions.ahakoManga;
    const limit=rereadPreview?rereadSceneCount():doc.scenes.length;
    const pages=manga.project.pages.slice(0,limit);
    startAt=Math.min(startAt,Math.max(0,pages.length-1));
    if(!pages.length){mangaOpening=false;showRereadOffer();return;}
    try{
      ending.hidden=true;
      const {immersiveAssetIds}=await import('./manga-reader/immersive-project.mjs');
      const used=immersiveAssetIds({pages});for(const p of pages)used.add(p.pageImage);
      const resources=Object.fromEntries(Object.entries(manga.resources).filter(([id])=>used.has(id)));
      const shown=await window.AhakoMangaBridge.open({...doc,scenes:doc.scenes.slice(0,limit),extensions:{ahakoManga:{...manga,resources,project:{...manga.project,pages}}}},{
        source:new URL(source(),location.href).href,startAt,skipCover,
        allowEndingAudio:!rereadPreview&&!commercePreviewLocked(doc),
        retainPublicEnding:!rereadPreview&&!commercePreviewLocked(doc),
        onPage(index){if(!rereadPreview)try{localStorage.setItem(storageKey(),String(index));}catch(_){}},
        onClose(){if(skipCover)returnToCover();else location.assign(new URL('./bookstore/manga/',location.href));},
        onEnd(){
          if(!rereadPreview&&!commercePreviewLocked(doc)){
            try{localStorage.setItem(storageKey()+':finished','1');}catch(_){}
            if(firstReadEnabled(doc))rereadPreview=false;
          }
          intro.hidden=true;onEnd();
        }
      });
      if(!shown)throw Error('漫画を開けませんでした。');
    }catch(error){showError(error);}finally{mangaOpening=false;}
  }
  async function ensurePlayer(startAt = 0) {
    if(documentData?.extensions?.ahakoManga){
      window.AhakoMangaBridge?.unlockAudio?.();
      if(!mangaOpening){
        window.AhakoMangaBridge?.stopEndingAudio?.();
        if(!rereadPreview&&!commercePreviewLocked(documentData))window.AhakoMangaBridge?.prepareEndingAudio?.(documentData)?.prime();
      }
      return openHostedManga(rereadPreview?0:startAt,true);
    }
    if(rereadPreview){
      const count=rereadSceneCount();
      if(count===0){showRereadOffer();return;}
      startAt=0;
    }
    clearDeliveryWarm();
    sceneReachReady=false;
    leaveShopEntry();
    setShelfReturnReading(true);
    if (player) {
      const previousPlayer = player;
      removeShellListeners();
      try { previousPlayer.fadeOutAudio(PUBLIC_EXIT_FADE_MS); } catch (_) {}
      destroyAfterFade(previousPlayer);
      player = null;
    }

    shellBound = false;
    muted = false;

    ending.hidden = true;
    ending.classList.remove('is-visible');
    ending.classList.remove('has-resonance');
    resetResonanceSession(startAt);

    /*
      Public Player owns the visible cover, but Core also has its own cover.
      Previously we did:
        openingBreath() -> Core.load() -> unlockAudio()
      That had two side effects:
      1) Core stayed in its internal cover state, so authored episode text leaked
         into the reading surface as a large "第9話" at the upper-left.
      2) The first Scene audio was never actually entered. On iPhone the later
         unlock also happened after ~690ms of awaits, outside the trusted START
         gesture. Scene 1 therefore became audible only after History restored it.

      Build/load/begin Core synchronously, before the first await. This lets
      Scene 1 audio receive the actual START/CONTINUE gesture and removes Core's
      internal cover immediately. Keep the reading surface visually hidden while
      the public opening breath plays, then replay presentation only.
    */
    host.hidden = false;
    setReportVisible(true);
    host.style.visibility = 'hidden';
    host.style.pointerEvents = 'none';

    player = new ScenePlayerCore(host, {
      allowPrevious: true,
      endOnNextAction: true,
      takePreloadedBackgroundVideo: takeDeliveryWarm
    });

    bindPublicControls();

    const playbackDoc=rereadPreview
      ? {...documentData,scenes:documentData.scenes.slice(0,rereadSceneCount()),ending:{}}
      : documentData;
    player.load(playbackDoc, { startAt });
    const ep=String(documentData?.metadata?.episode||documentData?.episode||'').trim();
    const epTitle=String(documentData?.metadata?.episodeTitle||documentData?.episodeTitle||'').trim();
    if(player.els?.title)player.els.title.textContent=[ep,epTitle].filter(Boolean).join(' ・ ') || documentData.title || '';
    if(player.els?.author)player.els.author.textContent=documentData.author||'';

    // Critical: no await before this call.
    // begin() unlocks audio and enters Scene 1/continue Scene from the same
    // trusted user gesture that pressed START / CONTINUE.
    const openingPlayer = player;
    openingPlayer.begin({ deferDelayedSE: true });
    if(!rereadPreview){
      sendAnalytics('read_start',{index:startAt});
      measureReading('read_start',startAt);
    }

    await openingBreath();
    if (player !== openingPlayer || openingPlayer.destroyed) return;

    // The Scene's audio has already started from the trusted gesture. Reveal the
    // Player now and replay only its visual presentation so the entrance effect
    // is not consumed while the host was invisible.
    if (player) {
      // Reset presentation while the Core is still hidden. Revealing first
      // exposed one frame of the background motion that had progressed during
      // openingBreath(), then refreshCurrent snapped it back to its start.
      player.refreshCurrent({ preserveAudio: true });
      if(player.els?.title)player.els.title.textContent=[ep,epTitle].filter(Boolean).join(' ・ ') || documentData.title || '';
      if(player.els?.author)player.els.author.textContent=documentData.author||'';
    }
    // Resonance measures readable time. The public opening breath is not
    // operable by the reader, so Scene 1 starts when the reading surface is
    // actually revealed rather than ~690ms earlier at audio unlock.
    if(!rereadPreview)scheduleDeliveryWarm(player?.index ?? startAt);
    beginResonanceClock(performance.now());
    host.style.visibility = '';
    openingPlayer.releaseOpeningSECues();
    host.style.pointerEvents = '';
    sceneReachReady=!rereadPreview&&Boolean(player)&&!host.hidden;
    if(sceneReachReady){sceneReachTracker?.reach(Number.isInteger(player?.index)?player.index:startAt);observeReadingReturn();}
    // V128 — Public Player has an outer cover/opening shell. Core focuses the
    // stage during begin(), but openingBreath() keeps the Player hidden and the
    // START button can retain focus. Re-focus once the readable surface is
    // actually revealed so Enter advances Scene 1 immediately, matching Studio.
    requestAnimationFrame(() => player?.els?.stage?.focus?.({ preventScroll: true }));
  }


  function showIntro() {
    window.AhakoMangaBridge?.closeRetained?.();
    window.AhakoMangaBridge?.stopEndingAudio?.();
    sceneReachReady=false;void sceneReachTracker?.flush();
    intro.dataset.startTrigger=['center','bottom','tap'].includes(documentData?.cover?.startTrigger)?documentData.cover.startTrigger:'bottom';
    setShelfReturnReading(false);
    ending.classList.remove('is-visible');
    ending.hidden = true;

    if (player) {
      const introPlayer = player;
      fadePublicAudio();
      player = null;
      shellBound = false;
      destroyAfterFade(introPlayer);
    }

    opening.hidden = true;
    opening.classList.remove('is-visible');
    host.hidden = true;
    intro.hidden = false;
    setReportVisible(false);
    applyDocumentMeta(documentData);
  }

  intro.addEventListener('click', event=>{
    if(intro.hidden||event.target.closest('button,a,input,select,textarea,[contenteditable]'))return;
    if(documentData?.extensions?.ahakoManga){if(!startButton.hidden&&!startButton.disabled)startButton.click();return;}
    if(documentData?.cover?.startTrigger!=='tap')return;
    (startButton.hidden ? rereadCopyButton : startButton).click();
  });
  startButton.addEventListener('click', () => {
    if(!rereadPreview){try{localStorage.removeItem(storageKey());}catch(_){}}
    ensurePlayer(0);
  });

  rereadCopyButton.addEventListener('click', () => {
    if (rereadPreview) showRereadOffer();
  });

  continueButton.addEventListener('click', () => {
    ensurePlayer(safeProgress());
  });

  endingCoverButton?.addEventListener('click', () => {
    returnToCover();
  });

  restartButton?.addEventListener('click', () => {
    if(!rereadPreview){try{localStorage.removeItem(storageKey());}catch(_){}}
    ending.classList.remove('is-visible');
    ending.hidden = true;
    ensurePlayer(0);
  });

  retryButton.addEventListener('click', () => fetchScene().catch(showError));

  // Best-effort graceful audio exit when the browser/app closes or replaces
  // the page. A browser may terminate the document immediately, so a full
  // fade cannot be guaranteed on a hard tab/app close.
  window.addEventListener('pagehide', () => {
    fadePublicAudio(PUBLIC_EXIT_FADE_MS);
  });

  // V157: Checkout can only start from the ending screen. Browser Back is not
  // guaranteed to return to the same history entry (Safari/Chrome BFCache may
  // revive cover/player snapshots), so normalize any pending checkout return to
  // the ending screen first, then re-read canonical ownership/price.
  window.addEventListener('pageshow', () => {
    const payment=String(new URL(location.href).searchParams.get('payment')||'');
    if(payment||!documentData)return;
    if(forceCheckoutReturnToEnding())return;
    if(!ownCopyWrap||ownCopyWrap.hidden)return;
    syncPublicOwnCopy(documentData).catch((error) => {
      console.warn('Commerce state restore failed', error);
      if (ownCopyButton) ownCopyButton.disabled = false;
    });
  });


  window.ScenePublicPlayer = {
    version: '0.3.30-public-own-copy-v189',
    get player(){ return player; },
    get document(){ return documentData; },
    get source(){ return source(); },
    reload(){ return fetchScene(); },
    start(index = 0){ return ensurePlayer(index); },
    close(){ return closeToSource(); }
  };

  fetchScene().catch(showError);
  bindReportControls();
})();
