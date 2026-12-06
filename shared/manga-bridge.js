(() => {
  const root = new URL('../', document.currentScript.src);
  const reader = new URL('manga-reader/immersive.html?v=reading-4', root);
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
    const start = part(intro, 'publicStart');
    const hint = document.createElement('p');
    hint.className = 'manga-cover-hint';
    hint.textContent = '右へスワイプで読む';
    start.after(hint);

    const label = part(ending, 'publicEndingLabel');
    label.textContent = '読了';
    label.hidden = false;
    const toCover = part(ending, 'publicEndingCover');
    const reread = document.createElement('button');
    reread.type = 'button';
    reread.className = 'public-reread';
    reread.textContent = 'もう一度読む';
    part(ending, 'publicEndingActions').after(reread);
    ending.classList.add('is-visible');
    return {intro,ending,start,toCover,reread};
  }

  async function open(doc, {source, onClose} = {}) {
    const manga = doc?.extensions?.ahakoManga;
    if (!manga || (source && !source.startsWith(workAssets.href))) return false;
    if (manga.version !== 1) throw new Error('この漫画の形式には対応していません。');
    const resources = resourcesFor(manga.resources, source);
    const previousTitle = document.title;
    const dialog = document.createElement('dialog');
    dialog.className = 'ahako-manga-dialog';
    dialog.setAttribute('aria-label', doc.title || '漫画 Player');
    const screens = playerScreens(doc,source);
    const back = document.createElement('button');
    back.type = 'button';
    back.className = 'public-secondary manga-book-close';
    back.textContent = source?'漫画コーナーへ戻る':'ファイル選択へ戻る';
    back.hidden = true;
    const frame = document.createElement('iframe');
    frame.inert = true;
    frame.setAttribute('aria-hidden','true');
    frame.style.visibility = 'hidden';
    frame.allowFullscreen = true;
    frame.title = doc.title || '漫画 Player';

    return new Promise((resolve, reject) => {
      let opened = false, screen = 'loading', swipe = null;
      function show(next, rewind = false) {
        screen = next;
        screens.intro.hidden = next !== 'cover';
        screens.ending.hidden = next !== 'ending';
        back.hidden = next === 'page';
        frame.inert = next !== 'page';
        frame.setAttribute('aria-hidden', String(next !== 'page'));
        frame.style.visibility = next === 'page' ? '' : 'hidden';
        if (next === 'page') {
          frame.contentWindow.postMessage({kind:'ahako-manga-page',rewind},reader.origin);
        } else {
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
              kind:'ahako-manga-open', project:manga.project, resources, fromShelf:Boolean(source)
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
          case 'ahako-manga-front':
            if (screen === 'page') show('cover');
            break;
          case 'ahako-manga-finished':
            if (screen === 'page') show('ending');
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
      back.onclick = close;
      screens.intro.onclick = () => {if(screen === 'cover')show('page',true);};
      screens.toCover.onclick = () => show('cover');
      screens.reread.onclick = () => show('page',true);
      dialog.addEventListener('pointerdown',event=>{
        swipe=event.isPrimary&&event.button===0&&screen!=='page'
          ?{id:event.pointerId,x:event.clientX,y:event.clientY}:null;
      });
      dialog.addEventListener('pointercancel',()=>{swipe=null;});
      dialog.addEventListener('pointerup',event=>{
        if(swipe?.id!==event.pointerId)return;
        const dx=event.clientX-swipe.x,dy=event.clientY-swipe.y;
        swipe=null;
        if(Math.abs(dx)<45||Math.abs(dx)<Math.abs(dy)*1.35)return;
        if(screen==='cover'&&dx>0)show('page',true);
        else if(screen==='ending'&&dx<0)show('page');
      });
      dialog.addEventListener('keydown',event=>{
        if(screen==='cover'&&event.key==='ArrowLeft'){event.preventDefault();show('page',true);}
        if(screen==='ending'&&event.key==='ArrowRight'){event.preventDefault();show('page');}
      });
      dialog.append(frame,screens.intro,screens.ending,back);
      document.body.append(dialog);
      dialog.showModal();
    });
  }

  window.AhakoMangaBridge = {open};
})();
