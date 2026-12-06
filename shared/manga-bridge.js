(() => {
  const root = new URL('../', document.currentScript.src);
  const reader = new URL('manga-reader/immersive.html?v=reading-5', root);
  const shelf = new URL('bookstore/manga/', root);
  const workAssets = new URL('works/', shelf);

  function resourcesFor(resources, source) {
    if (!resources || typeof resources !== 'object' || Array.isArray(resources)) {
      throw new Error('漫画の画像一覧がありません。');
    }
    const directory = source && new URL('assets/', source);
    return Object.fromEntries(Object.entries(resources).map(([id, path]) => {
      if (typeof path !== 'string') throw new Error('漫画の画像参照が無効です。');
      const url = new URL(path, source || location.href);
      const valid = source
        ? url.origin === directory.origin && url.pathname.startsWith(directory.pathname)
          && !url.search && !url.hash && /^assets\/[a-z0-9_-]+\.webp$/i.test(path)
        : url.protocol === 'blob:' && url.origin === location.origin;
      if (!valid) throw new Error('漫画の画像が作品に含まれていません。');
      return [id, url.href];
    }));
  }

  function clonePlayerSection(id) {
    const section = document.getElementById(id).cloneNode(true);
    section.removeAttribute('id');
    for (const node of section.querySelectorAll('[id]')) {
      node.dataset.playerPart = node.id;
      node.removeAttribute('id');
    }
    return section;
  }

  function playerScreens(doc, source) {
    const intro = clonePlayerSection('publicIntro');
    const ending = clonePlayerSection('publicEnding');
    const part = (screen, id) => screen.querySelector(`[data-player-part="${id}"]`);
    const cover = part(intro, 'publicIntroCover');
    const url = doc.cover?.src && new URL(doc.cover.src, root);
    if (url && url.origin === location.origin && (source
      ? url.pathname.startsWith(workAssets.pathname)
      : url.protocol === 'blob:')) {
      cover.style.backgroundImage = `url(${JSON.stringify(url.href)})`;
      intro.classList.add('has-manga-cover');
    }
    part(intro, 'publicIntroTitle').textContent = doc.title || '漫画';
    part(intro, 'publicIntroAuthor').textContent = doc.author || '';
    intro.querySelector('.public-reading-privacy')?.remove();
    intro.dataset.startTrigger = 'tap';
    const start = part(intro, 'publicStart');
    const hint = document.createElement('p');
    hint.className = 'manga-cover-hint';
    hint.textContent = '右へスワイプで読む';
    start.after(hint);

    const label = part(ending, 'publicEndingLabel');
    label.textContent = '読了';
    label.hidden = false;
    const toCover = part(ending, 'publicEndingCover');
    return {intro,ending,start,toCover};
  }

  async function open(doc, {source, onClose} = {}) {
    const manga = doc?.extensions?.ahakoManga;
    if (!manga || (source && !source.startsWith(workAssets.href))) return false;
    if (manga.version !== 1) throw new Error('この漫画の形式には対応していません。');
    const resources = resourcesFor(manga.resources, source);
    const {onTap} = await import(new URL('shared/manga-input.mjs?v=reading-5', root));
    const previousTitle = document.title;
    const dialog = document.createElement('dialog');
    dialog.className = 'ahako-manga-dialog';
    dialog.setAttribute('aria-label', doc.title || '漫画 Player');
    const screens = playerScreens(doc,source);
    const back = document.createElement('button');
    back.type = 'button';
    back.className = 'public-shelf-return manga-book-close';
    back.textContent = source?'← あ箱書店へ':'← ファイル選択へ';
    back.hidden = true;
    const frame = document.createElement('iframe');
    frame.inert = true;
    frame.setAttribute('aria-hidden','true');
    frame.style.visibility = 'hidden';
    frame.allowFullscreen = true;
    frame.title = doc.title || '漫画 Player';

    return new Promise((resolve, reject) => {
      let opened = false, screen = 'loading', swipe = null, swipeLayer = null, settling = false;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)');
      function send(kind, data = {}) {
        frame.contentWindow.postMessage({kind,...data},reader.origin);
      }
      function clearDrag() {
        swipeLayer = null;
        dialog.classList.remove('manga-turning', 'manga-edge-to-ending');
        for (const layer of [frame, screens.intro, screens.ending]) {
          layer.style.transform = '';
          layer.classList.remove('manga-outgoing');
        }
        screens.intro.hidden = screen !== 'cover';
        screens.ending.hidden = screen !== 'ending';
        frame.style.visibility = screen === 'page' ? '' : 'hidden';
      }
      function dragTo(front, next, dx) {
        swipeLayer = front;
        dialog.classList.add('manga-turning');
        dialog.classList.toggle('manga-edge-to-ending', next === 'ending');
        front.classList.add('manga-outgoing');
        screens.intro.hidden = screen !== 'cover' && next !== 'cover';
        screens.ending.hidden = screen !== 'ending' && next !== 'ending';
        frame.style.visibility = '';
        front.style.transform = 'translateX('+dx+'px)';
      }
      async function settleDrag(next, commit, direction) {
        const front = swipeLayer;
        if (!front || settling) return;
        settling = true;
        const dx = commit ? direction * dialog.clientWidth : 0;
        const animation = front.animate(
          [{transform:front.style.transform},{transform:'translateX('+dx+'px)'}],
          {duration:reduced.matches?0:230,easing:'ease-out',fill:'forwards'}
        );
        await animation.finished;
        if (commit) show(next);
        else clearDrag();
        animation.cancel();
        settling = false;
        if (front === frame) send('ahako-manga-edge-done');
      }
      function show(next, rewind = false) {
        screen = next;
        clearDrag();
        screens.intro.inert = next !== 'cover';
        screens.ending.inert = next !== 'ending';
        screens.ending.classList.remove('is-visible');
        if (next === 'ending') {
          requestAnimationFrame(() => requestAnimationFrame(() => {
            if (screen === 'ending') screens.ending.classList.add('is-visible');
          }));
        }
        back.hidden = next === 'page';
        frame.inert = next !== 'page';
        frame.setAttribute('aria-hidden', String(next !== 'page'));
        if (next === 'page') {
          send('ahako-manga-page',{rewind});
        } else {
          if (next === 'cover') send('ahako-manga-rewind');
          (next === 'cover' ? screens.start : screens.toCover).focus({preventScroll:true});
        }
      }
      function cleanUp() {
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
        if (source) location.assign(shelf.href);
      }
      function receive(event) {
        if (event.origin !== reader.origin || event.source !== frame.contentWindow) return;
        switch (event.data?.kind) {
          case 'ahako-manga-ready':
            frame.contentWindow.postMessage({
              kind:'ahako-manga-open', project:manga.project, resources, author:doc.author
            }, reader.origin);
            break;
          case 'ahako-manga-opened':
            if (opened) break;
            opened = true;
            clearTimeout(timeout);
            document.title = (doc.title || '漫画') + ' | あ箱 Player';
            show('cover');
            resolve(true);
            break;
          case 'ahako-manga-error':
            if (!opened) fail(event.data.message || '漫画を開けませんでした。');
            break;
          case 'ahako-manga-edge-drag':
            if (screen==='page'&&!settling) dragTo(frame,event.data.edge,event.data.dx);
            break;
          case 'ahako-manga-edge-reset':
            if (screen==='page'&&!settling) clearDrag();
            break;
          case 'ahako-manga-edge-settle':
            if (screen==='page') {
              const {edge,commit}=event.data;
              settleDrag(edge,commit,edge==='ending'?1:-1);
            }
            break;
          case 'ahako-manga-front':
            if (screen === 'page' && !swipeLayer) show('cover');
            break;
          case 'ahako-manga-finished':
            if (screen === 'page' && !swipeLayer) show('ending');
            break;
          case 'ahako-manga-close':
            close();
            break;
        }
      }
      const timeout = setTimeout(() => fail('漫画を開くのに時間がかかっています。'), 15000);
      window.addEventListener('message', receive);
      dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
      frame.src = reader.href;
      onTap(back,close);
      screens.intro.onclick = event => {if(screen === 'cover'&&!settling&&(!blockClick||event.detail===0))show('page',true);};
      onTap(screens.toCover,()=>show('cover'));
      let blockClick = false;
      dialog.addEventListener('pointerdown',event=>{
        if(!event.isPrimary||event.button!==0||settling||!['cover','ending'].includes(screen))return;
        blockClick=false;
        if(event.target===back)return;
        swipe={id:event.pointerId,x:event.clientX,y:event.clientY};
      });
      dialog.addEventListener('pointermove',event=>{
        if(swipe?.id!==event.pointerId)return;
        const dx=event.clientX-swipe.x,dy=event.clientY-swipe.y;
        if(!swipe.axis&&Math.hypot(dx,dy)>9){
          swipe.axis=Math.abs(dx)>Math.abs(dy)*1.25?'horizontal':'vertical';
          if(swipe.axis==='horizontal')dialog.setPointerCapture(event.pointerId);
        }
        if(swipe.axis!=='horizontal')return;
        const direction=screen==='cover'?1:-1;
        const distance=Math.min(dialog.clientWidth,Math.max(0,direction*dx));
        swipe.distance=distance;
        dragTo(screen==='cover'?screens.intro:screens.ending,'page',direction*distance);
      });
      function release(event){
        if(swipe?.id!==event.pointerId)return;
        const {axis,distance}=swipe;
        swipe=null;
        if(!axis){
          if(screen==='cover'&&event.type==='pointerup'&&event.pointerType!=='mouse'&&screens.intro.contains(event.target))show('page',true);
          return;
        }
        blockClick=true;
        if(axis!=='horizontal')return;
        const commit=event.type==='pointerup'&&distance>=Math.min(76,dialog.clientWidth*.20);
        settleDrag('page',commit,screen==='cover'?1:-1);
      }
      dialog.addEventListener('pointerup',release);
      dialog.addEventListener('pointercancel',release);
      dialog.addEventListener('lostpointercapture',event=>{if(event.target===dialog)release(event);});
      dialog.addEventListener('keydown',event=>{
        if(!settling&&screen==='cover'&&event.key==='ArrowLeft'){event.preventDefault();show('page',true);}
        if(!settling&&screen==='ending'&&event.key==='ArrowRight'){event.preventDefault();show('page');}
      });
      dialog.append(frame,screens.intro,screens.ending,back);
      document.body.append(dialog);
      dialog.showModal();
    });
  }

  window.AhakoMangaBridge = {open};
})();
