import {immersiveAssetIds} from '../manga-reader/immersive-project.mjs';

function panel(label){
  const dialog=document.createElement('dialog');
  dialog.className='manga-workspace';dialog.setAttribute('aria-label',label);
  document.body.append(dialog);dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  dialog.showModal();return dialog;
}

export function openPacker(doc,apply){
  const dialog=panel('漫画原稿'), frame=document.createElement('iframe');
  const close=document.createElement('button');close.textContent='キャンセル';close.onclick=()=>dialog.close();
  dialog.append(close,frame);frame.title='漫画原稿のページ一覧';
  frame.onload=()=>{
    const m=doc?.extensions?.ahakoManga;
    const items=m?.project.pages.map((p,i)=>({originalId:p.id,name:p.title,immersive:!p.pageImage,
      thumb:m.resources[p.pageImage]||doc.scenes[i]?.presentation?.background?.src||doc.cover?.src}));
    if(!dialog.open)return;
    frame.contentWindow.configureStudioPacker({items,doc,apply:async(...args)=>{await apply(...args);dialog.close();}});
  };
  frame.src='../packer/?studio=1&v=manga-webtoon-1';
}

// Page and Scene are an atomic pair. Reordering must preserve audio, text,
// immersive routes and IDs on the original page, rather than rebuilding Scenes.
export function applyMangaPages(doc,index,items,cover,direction,api){
  const m=doc.extensions.ahakoManga;
  if(!Array.isArray(items)||!items.length||items.length>300)throw Error('1〜300ページを指定してください。');
  if(m.project.pages.length!==doc.scenes.length)throw Error('漫画ページとSceneの対応が崩れています。');
  const old=new Map(m.project.pages.map((p,i)=>[p.id,{page:p,scene:doc.scenes[i]}]));
  const active=m.project.pages[index]?.id;
  const resources={...m.resources},seen=new Set();
  const unique=()=> 'pg-'+(globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2));
  const rows=items.map(item=>{
    const prev=old.get(item.originalId);
    if(item.originalId&&(!prev||seen.has(item.originalId)))throw Error('ページの参照が無効です。');
    if(item.originalId)seen.add(item.originalId);
    if(prev&&!item.blob)return prev;
    if(!item.blob||!Number.isInteger(item.width)||!Number.isInteger(item.height)||item.width<1||item.height<1||item.width*item.height>20000000)throw Error('ページ画像が無効です。');
    if(prev&&!prev.page.pageImage)throw Error('没入ページは差し替えできません。');
    const id=prev?.page.id||unique(),asset=unique();
    const src=api.asset(new File([item.blob],item.name,{type:item.blob.type}));resources[asset]=src;
    const scene=prev?{...prev.scene,presentation:{...prev.scene.presentation}}:{id,type:'text',text:'',presentation:{display:'solo'}};
    scene.presentation.background={src,fit:'contain'};
    return {scene,page:{id,title:String(item.name||'ページ').slice(0,200),pageImage:asset,width:item.width,height:item.height}};
  });
  const pages=rows.map(r=>r.page),used=immersiveAssetIds({pages});
  for(const p of pages)if(p.pageImage)used.add(p.pageImage);
  for(const id of Object.keys(resources))if(!used.has(id))delete resources[id];
  m.project.pages=pages;doc.scenes=rows.map(r=>r.scene);m.project.readingDirection=['ltr','vertical','webtoon'].includes(direction)?direction:'rtl';m.resources=resources;
  if(cover){const row=rows[items.indexOf(cover)];if(row)api.cover(resources[row.page.pageImage]||row.scene.presentation?.background?.src);}
  return Math.max(0,pages.findIndex(p=>p.id===active));
}

export async function openReaderPreview(makeFile){
  const dialog=panel('漫画Player 読者プレビュー'),nav=document.createElement('nav'),back=document.createElement('button'),reader=document.createElement('iframe'),status=document.createElement('output');
  back.textContent='Studioに戻る';back.onclick=()=>dialog.close();status.textContent='プレビューを準備しています…';status.setAttribute('aria-live','polite');
  nav.append(back,status);reader.title='漫画Player 読者プレビュー';reader.allow='autoplay; fullscreen';dialog.append(nav,reader);
  dialog.addEventListener('close',()=>{reader.onload=null;reader.src='about:blank';},{once:true});
  try{
    const file=await makeFile();if(!dialog.open)return;
    reader.onload=()=>{
      if(!dialog.open)return;
      try{
        const input=reader.contentDocument?.getElementById('localFileInput');
        if(!input)throw Error('漫画Playerを読み込めませんでした。');
        reader.onload=null;
        const data=new DataTransfer();data.items.add(file);input.files=data.files;
        input.dispatchEvent(new Event('change',{bubbles:true}));status.textContent='';
      }catch(error){status.textContent=String(error?.message||error);}
    };
    reader.src='../local-player/';
  }catch(error){dialog.close();throw error;}
}

export function openMangaEditor(doc,initial,api){
  const dialog=panel('漫画詳細設定'),m=doc.extensions.ahakoManga;
  let index=Math.max(0,Math.min(initial||0,m.project.pages.length-1));
  dialog.innerHTML=`<nav><button data-settings>通常Studioに戻る</button><button data-pages>ページ一覧</button><button data-preview>表紙からプレビュー</button><button data-save>.sceneを保存</button></nav>
  <section class="manga-edit-body"><iframe title="漫画プレビュー" allow="autoplay; fullscreen"></iframe><aside>
  <label>ページ<select data-page></select></label>
  <label>BGM<select data-bgm><option value="inherit">前ページを継続</option><option value="page">ページで再生</option><option value="dive">漫画の中だけ再生</option><option value="dive-continue">漫画の中から開始・以降継続</option><option value="stop">停止</option></select></label>
  <label>BGMファイル<input data-bgm-file type="file" accept="audio/*"></label><div data-bgm-name></div><button type="button" data-bgm-remove>音源を外す（BGM）</button>
  <label>SE<select data-se><option value="off">なし</option><option value="page">ページを開いた時</option><option value="dive">漫画の中に入った時</option></select></label>
  <label>SEファイル<input data-se-file type="file" accept="audio/*"></label><div data-se-name></div><button type="button" data-se-remove>音源を外す（SE）</button><details><summary>全Sceneの音源一覧</summary><div data-audio-list></div></details>
  <label>テキスト<textarea data-words rows="3"></textarea></label>
  <label>表示タイミング<select data-scope><option value="page">ページ全景から</option><option value="dive">漫画の中だけ</option></select></label>
  <label>文字の出現<select data-effect><option value="fade">フェード</option><option value="none">即時</option></select></label>
  <output aria-live="polite"></output></aside></section>`;
  const get=k=>dialog.querySelector('[data-'+k+']'),frame=dialog.querySelector('iframe'),status=dialog.querySelector('output');
  const send=(kind,extra={})=>frame.contentWindow?.postMessage({kind,...extra},location.origin);
  const current=()=>doc.scenes[index];
  function refresh(){
    const scene=current(),page=m.project.pages[index],audio=scene.audio||[];
    const bgm=audio.find(a=>a.channel==='bgm'),se=audio.find(a=>['se','oneshot'].includes(a.channel));
    get('page').value=String(index);
    for(const [channel,base,cmd,empty] of [['bgm',5,bgm,'inherit'],['se',3,se,'off']]){
      const select=get(channel);while(select.options.length>base)select.remove(base);
      for(const [i,node] of (page.route||[]).entries())select.add(new Option(node.label,'node:'+i));
      select.value=cmd?.action==='stop'&&channel==='bgm'?'stop':cmd?.src?(cmd.mangaScope==='node'?'node:'+cmd.mangaNode:cmd.mangaScope||'page'):empty;
      if(select.selectedIndex<0)select.value=empty;
    }
    const scope=get('scope');while(scope.options.length>2)scope.remove(2);for(const [i,node] of (page.route||[]).entries())scope.add(new Option(node.label||'カメラ '+(i+1),'node:'+i));scope.value=Number.isInteger(scene.mangaTextNode)?'node:'+scene.mangaTextNode:scene.mangaTextDive?'dive':'page';get('words').value=scene.text||'';
    get('effect').value=scene.mangaTextEffect||'fade';
    get('bgm-file').value=get('se-file').value='';
    const name=a=>a?._editorFileName||(!a?.src?'未設定':a.src.startsWith('blob:')||a.src.startsWith('data:')?'保存済み音源（名称なし）':a.src.split('/').pop().split('?')[0]);
    for(const [ch,cmd] of [['bgm',bgm],['se',se]]){get(ch+'-name').textContent='Scene '+(index+1)+'：'+name(cmd);get(ch+'-remove').disabled=!cmd?.src;}
    get('audio-list').replaceChildren(...doc.scenes.map((s,i)=>{const row=document.createElement('div');row.textContent='Scene '+(i+1)+'：'+((s.audio||[]).filter(a=>a.src).map(a=>a.channel+' / '+name(a)).join('、')||'音源なし');return row;}));
  }
  function rebuild(){
    get('page').replaceChildren(...m.project.pages.map((p,i)=>new Option((i+1)+'　'+p.title,i)));
    refresh();frame.src='../manga-reader/immersive.html?v=manga-studio-integrated-1';
  }
  function changed(){api.changed(index);send('ahako-manga-effects',{scenes:doc.scenes});}
  function audio(channel,file){
    const scene=current();scene.audio||=[];
    let cmd=scene.audio.find(a=>a.channel===channel||(channel==='se'&&a.channel==='oneshot')),scope=get(channel).value;
    if(file&&(scope==='inherit'||scope==='stop'||scope==='off'))scope='page';
    if(!file&&!cmd?.src&&!['inherit','off','stop'].includes(scope)){status.textContent='音声ファイルを選んでください。';return;}
    api.beforeChange?.();
    if(scope==='inherit'||scope==='off'){if(cmd)scene.audio.splice(scene.audio.indexOf(cmd),1);}
    else{
      if(!cmd){cmd={channel:channel==='se'?'oneshot':channel,volume:1};scene.audio.push(cmd);}
      cmd.action=scope==='stop'?'stop':channel==='se'?'play':'start';
      cmd.mangaScope=scope.startsWith('node:')?'node':scope;
      if(cmd.mangaScope==='node')cmd.mangaNode=Number(scope.slice(5));else delete cmd.mangaNode;
      if(file){cmd.src=api.asset(file);cmd._editorFileName=file.name;}
      if(!cmd.src&&scope!=='stop'){status.textContent='音声ファイルを選んでください。';return;}
    }
    refresh();changed();status.textContent='';
  }
  for(const ch of ['bgm','se']){
    get(ch+'-remove').onclick=()=>{get(ch).value=ch==='bgm'?'inherit':'off';audio(ch);};
    get(ch).onchange=()=>audio(ch);get(ch+'-file').onchange=e=>{if(e.target.files[0])audio(ch,e.target.files[0]);};
  }
  function updateWords(){
    const scene=current();scene.text=get('words').value;scene.mangaTextEffect=get('effect').value;scene.mangaTextDive=get('scope').value!=='page';if(get('scope').value.startsWith('node:'))scene.mangaTextNode=Number(get('scope').value.slice(5));else delete scene.mangaTextNode;
    api.changed(index);send('ahako-manga-text',{scene:{text:scene.text,mangaTextEffect:scene.mangaTextEffect,mangaTextDive:scene.mangaTextDive,mangaTextNode:scene.mangaTextNode}});
  }
  get('words').onfocus=()=>api.beforeChange?.();
  get('words').oninput=updateWords;
  for(const k of ['effect','scope'])get(k).onchange=()=>{api.beforeChange?.();updateWords();};
  get('page').onchange=()=>{index=Number(get('page').value);refresh();send('ahako-manga-select',{index});api.select(index);};
  get('preview').onclick=async()=>{
    send('ahako-manga-hidden');
    try{await openReaderPreview(api.preview);}
    catch(error){status.textContent=String(error?.message||error);}
    const preview=[...document.querySelectorAll('dialog.manga-workspace[open]')].at(-1);
    if(preview&&preview!==dialog)preview.addEventListener('close',()=>send('ahako-manga-page'),{once:true});
    else send('ahako-manga-page');
  };
  get('save').onclick=api.save;get('settings').onclick=()=>dialog.close();
  get('pages').onclick=()=>{
    send('ahako-manga-hidden');
    openPacker(doc,(items,cover,direction)=>{
      api.beforeChange?.();index=applyMangaPages(doc,index,items,cover,direction,api);api.changed(index);rebuild();
    });
    const packer=[...document.querySelectorAll('dialog.manga-workspace[open]')].at(-1);
    packer?.addEventListener('close',()=>send('ahako-manga-page'),{once:true});
  };
  function message(e){
    if(e.source!==frame.contentWindow||e.origin!==location.origin)return;
    const d=e.data||{};
    switch(d.kind){
      case 'ahako-manga-ready':send('ahako-manga-open',{project:m.project,resources:m.resources,scenes:doc.scenes,startAt:index,author:doc.author});break;
      case 'ahako-manga-opened':send('ahako-manga-page');break;
      case 'ahako-manga-position':if(Number.isInteger(d.index)&&d.index>=0&&d.index<m.project.pages.length){index=d.index;refresh();api.select(index);}break;
      case 'ahako-manga-error':status.textContent=d.message;break;
      case 'ahako-manga-front':dialog.close();break;
      case 'ahako-manga-finished':status.textContent='読了';break;
      case 'ahako-manga-edge-settle':send('ahako-manga-edge-done');if(d.commit)status.textContent=d.edge==='ending'?'読了':'表紙';break;
    }
  }
  window.addEventListener('message',message);dialog.addEventListener('close',()=>{window.removeEventListener('message',message);api.select(index);api.closed?.(index);});
  rebuild();
}
