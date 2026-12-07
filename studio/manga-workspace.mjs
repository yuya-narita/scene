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
    const m=doc?.extensions.ahakoManga;
    const items=m?.project.pages.map((p,i)=>({originalId:p.id,name:p.title,immersive:!p.pageImage,
      thumb:m.resources[p.pageImage]||doc.scenes[i]?.presentation?.background?.src||doc.cover?.src}));
    frame.contentWindow.configureStudioPacker({items,doc,apply:async(...args)=>{await apply(...args);dialog.close();}});
  };
  frame.src='../packer/?studio=1';
}

export function openMangaEditor(doc,initial,api){
  const dialog=panel('漫画 Live Editor'),m=doc.extensions.ahakoManga;
  let index=Math.max(0,Math.min(initial||0,m.project.pages.length-1));
  dialog.innerHTML=`<nav><button data-settings>作品情報・出版設定</button><button data-pages>ページ一覧</button><button data-preview>表紙からプレビュー</button><button data-save>.sceneを保存</button></nav>
  <section class="manga-edit-body"><iframe title="漫画プレビュー" allow="autoplay; fullscreen"></iframe><aside>
  <label>ページ<select data-page></select></label>
  <label>BGM<select data-bgm><option value="inherit">前ページを継続</option><option value="page">ページで再生</option><option value="dive">漫画の中だけ再生</option><option value="stop">停止</option></select></label>
  <label>BGMファイル<input data-bgm-file type="file" accept="audio/*"></label>
  <label>SE<select data-se><option value="off">なし</option><option value="page">ページを開いた時</option><option value="dive">漫画の中に入った時</option></select></label>
  <label>SEファイル<input data-se-file type="file" accept="audio/*"></label>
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
    get('bgm').value=bgm?.action==='stop'?'stop':bgm?.src?(bgm.mangaScope||'page'):'inherit';
    const select=get('se');while(select.options.length>3)select.remove(3);
    for(const [i,node] of (page.route||[]).entries())select.add(new Option(node.label,'node:'+i));
    select.value=se?.src?(se.mangaScope==='node'?'node:'+se.mangaNode:se.mangaScope||'page'):'off';
    get('scope').value=scene.mangaTextDive?'dive':'page';get('words').value=scene.text||'';
    get('effect').value=scene.mangaTextEffect||'fade';
    get('bgm-file').value=get('se-file').value='';
  }
  function rebuild(){
    get('page').replaceChildren(...m.project.pages.map((p,i)=>new Option((i+1)+'　'+p.title,i)));
    refresh();frame.src='../manga-reader/immersive.html?v=manga-studio-1';
  }
  function changed(){api.changed(index);send('ahako-manga-effects',{scenes:doc.scenes});}
  function audio(channel,file){
    const scene=current();scene.audio||=[];
    let cmd=scene.audio.find(a=>a.channel===channel||(channel==='se'&&a.channel==='oneshot')),scope=get(channel).value;
    if(file&&(scope==='inherit'||scope==='stop'||scope==='off'))scope='page';
    if(scope==='inherit'||scope==='off'){if(cmd)scene.audio.splice(scene.audio.indexOf(cmd),1);}
    else{
      if(!cmd){cmd={channel:channel==='se'?'oneshot':channel,volume:1};scene.audio.push(cmd);}
      cmd.action=scope==='stop'?'stop':channel==='se'?'play':'start';
      cmd.mangaScope=scope.startsWith('node:')?'node':scope;
      if(cmd.mangaScope==='node')cmd.mangaNode=Number(scope.slice(5));
      if(file){cmd.src=api.asset(file);cmd._editorFileName=file.name;}
      if(!cmd.src&&scope!=='stop'){status.textContent='音声ファイルを選んでください。';return;}
    }
    refresh();changed();status.textContent='';
  }
  for(const ch of ['bgm','se']){
    get(ch).onchange=()=>audio(ch);get(ch+'-file').onchange=e=>{if(e.target.files[0])audio(ch,e.target.files[0]);};
  }
  function updateWords(){
    const scene=current();scene.text=get('words').value;scene.mangaTextEffect=get('effect').value;scene.mangaTextDive=get('scope').value==='dive';
    api.changed(index);send('ahako-manga-text',{scene:{text:scene.text,mangaTextEffect:scene.mangaTextEffect,mangaTextDive:scene.mangaTextDive}});
  }
  get('words').oninput=updateWords;
  for(const k of ['effect','scope'])get(k).onchange=updateWords;
  get('page').onchange=()=>{index=Number(get('page').value);refresh();send('ahako-manga-select',{index});api.select(index);};
  get('preview').onclick=async()=>{
    const preview=panel('読者プレビュー'),back=document.createElement('button'),reader=document.createElement('iframe');
    back.textContent='編集に戻る';back.onclick=()=>preview.close();
    reader.title='読者プレビュー';reader.allow='autoplay; fullscreen';preview.append(back,reader);
    send('ahako-manga-hidden');preview.addEventListener('close',()=>send('ahako-manga-page'));
    try{
      const file=await api.preview();if(!preview.open)return;
      reader.onload=()=>{
        const input=reader.contentDocument.getElementById('localFileInput'),data=new DataTransfer();
        data.items.add(file);input.files=data.files;input.dispatchEvent(new Event('change',{bubbles:true}));
      };
      reader.src='../local-player/';
    }catch(e){preview.close();status.textContent=e.message;}
  };
  get('save').onclick=api.save;get('settings').onclick=()=>dialog.close();
  get('pages').onclick=()=>openPacker(doc,(items,cover,direction)=>{
    const old=new Map(m.project.pages.map((p,i)=>[p.id,{page:p,scene:doc.scenes[i]}]));
    const active=m.project.pages[index].id;
    const rows=items.map(item=>{
      const prev=old.get(item.originalId);
      if(prev&&!item.blob)return prev;
      const id=prev?.page.id||'pg-'+crypto.randomUUID(),asset='pg-'+crypto.randomUUID();
      const src=api.asset(new File([item.blob],item.name,{type:item.blob.type}));m.resources[asset]=src;
      const scene=prev?.scene||{id,type:'text',text:'',presentation:{display:'solo'}};
      scene.presentation||={};scene.presentation.background={src,fit:'contain'};
      return {scene,page:{id,title:item.name.slice(0,200),pageImage:asset,width:item.width,height:item.height}};
    });
    m.project.pages=rows.map(r=>r.page);doc.scenes=rows.map(r=>r.scene);m.project.readingDirection=direction;
    if(cover){const row=rows[items.indexOf(cover)];api.cover(m.resources[row.page.pageImage]||row.scene.presentation.background.src);}
    const used=immersiveAssetIds(m.project);for(const p of m.project.pages)used.add(p.pageImage);
    for(const id of Object.keys(m.resources))if(!used.has(id))delete m.resources[id];
    index=Math.max(0,m.project.pages.findIndex(p=>p.id===active));api.changed(index);rebuild();
  });
  function message(e){
    if(e.source!==frame.contentWindow||e.origin!==location.origin)return;
    const d=e.data||{};
    switch(d.kind){
      case 'ahako-manga-ready':send('ahako-manga-open',{project:m.project,resources:m.resources,scenes:doc.scenes,startAt:index,author:doc.author});break;
      case 'ahako-manga-opened':send('ahako-manga-page');break;
      case 'ahako-manga-position':index=d.index;refresh();api.select(index);break;
      case 'ahako-manga-error':status.textContent=d.message;break;
      case 'ahako-manga-front':dialog.close();break;
      case 'ahako-manga-edge-settle':send('ahako-manga-edge-done');if(d.commit)status.textContent=d.edge==='ending'?'読了':'表紙';break;
    }
  }
  window.addEventListener('message',message);dialog.addEventListener('close',()=>{window.removeEventListener('message',message);api.select(index);});
  rebuild();
}
