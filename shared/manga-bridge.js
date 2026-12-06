(() => {
  const root = new URL('../', document.currentScript.src);
  const reader = new URL('manga-reader/immersive.html?v=reading-3', root);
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

  async function open(doc, {source, onClose} = {}) {
    const manga = doc?.extensions?.ahakoManga;
    if (!manga || (source && !source.startsWith(workAssets.href))) return false;
    if (manga.version !== 1) throw new Error('この漫画の形式には対応していません。');
    const resources = resourcesFor(manga.resources, source);
    const previousTitle = document.title;
    const dialog = document.createElement('dialog');
    dialog.className = 'ahako-manga-dialog';
    dialog.setAttribute('aria-label', doc.title || '漫画 Player');
    const frame = document.createElement('iframe');
    frame.allowFullscreen = true;
    frame.title = doc.title || '漫画 Player';

    return new Promise((resolve, reject) => {
      let opened = false;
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
            resolve(true);
            break;
          case 'ahako-manga-error':
            if (!opened) fail(event.data.message || '漫画を開けませんでした。');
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
      dialog.append(frame);
      document.body.append(dialog);
      dialog.showModal();
    });
  }

  window.AhakoMangaBridge = {open};
})();
