import {maxBytes,readArchive} from './archive.mjs';
import {makeStoreZip} from './zip-write.mjs';
import {inspectImage} from './image.mjs';

const el=id=>document.getElementById(id);
const compare=new Intl.Collator('ja',{numeric:true,sensitivity:'base'});
const isImage=name=>/\.(jpe?g|png|webp)$/i.test(name);
const text=new TextEncoder();
let pages=[], cover=null, busy=false, dragged=null, replacing=null;
function checkLimit(count,size){
  if(count>300||size>maxBytes-1024*1024)throw Error('1冊の原稿上限は300ページ・159 MiBです。');
}
function render(){
  const list=el('pages');
  list.replaceChildren();
  pages.forEach((page,i)=>{
    const card=document.createElement('article'),img=new Image(),label=document.createElement('p');
    img.src=page.thumb;img.alt='';img.draggable=false;label.textContent=(i+1)+'　'+page.name;
    card.draggable=true;
    card.ondragstart=e=>{dragged=page;e.dataTransfer.setData('text/plain',String(i));};
    card.ondragend=()=>{dragged=null;};
    card.ondragover=e=>{if(dragged)e.preventDefault();};
    card.ondrop=e=>{if(dragged&&!busy){e.preventDefault();move(pages.indexOf(dragged),i);dragged=null;}};
    card.append(img,label);
    function button(caption,action,disabled=false){
      const btn=document.createElement('button');btn.textContent=caption;btn.onclick=action;btn.disabled=disabled;card.append(btn);return btn;
    }
    button('表紙',()=>{cover=page;render();}).setAttribute('aria-pressed',String(page===cover));
    button('←',()=>move(i,i-1),i===0).ariaLabel='前へ移動';
    button('→',()=>move(i,i+1),i===pages.length-1).ariaLabel='後へ移動';
    button('差替',()=>{replacing=page;el('replace').click();},!!page.immersive);
    button('削除',()=>{pages.splice(i,1);if(cover===page)cover=pages[0];render();});
    list.append(card);
  });
  el('count').textContent=pages.length+'ページ';
  el('save').disabled=el('preview').disabled=!pages.length;
}
function move(from,to){if(from<0||to<0||to>=pages.length)return;pages.splice(to,0,pages.splice(from,1)[0]);render();}
async function run(action){
  if(busy)return;
  busy=true;el('editor').disabled=true;el('status').textContent='処理中…';
  try{el('status').textContent=await action()||'';}
  catch(error){el('status').textContent='処理を中止しました。 '+error.message;}
  finally{el('editor').disabled=false;busy=false;}
}
async function loadScene(file){
  const entries=await readArchive(file);
  async function json(path){if(!entries.has(path))throw Error('作品情報がありません。');return JSON.parse(new TextDecoder().decode(await entries.get(path)()));}
  const manifest=await json('manifest.json');
  if(manifest.package!=='scene-package'||manifest.packageVersion!=='1.0')throw Error('未対応の.scene形式です。');
  const doc=await json(manifest.entry),m=doc.extensions?.ahakoManga;
  const items=m?.project?.pages;
  if(!Array.isArray(items)||!items.length||!items.every(p=>p.pageImage)||doc.metadata?.packerVersion!==1)throw Error('Packerで保存した通常漫画を選択してください。');
  checkLimit(items.length,0);
  const loaded=[];
  for(const item of items){
    const path=m.resources[item.pageImage],read=entries.get(path);
    if(!read||!/^assets\/[a-z0-9_-]+\.(png|jpeg|webp)$/i.test(path))throw Error('ページ素材が不足しています。');
    const page=await inspectImage(path,await read());page.name=String(item.title);loaded.push(page);
  }
  const ci=items.findIndex(p=>m.resources[p.pageImage]===doc.cover?.src);
  if(ci<0)throw Error('表紙素材が不足しています。');
  pages=loaded;cover=loaded[ci];el('title').value=doc.title;el('author').value=doc.author||'';
  el('direction').value=['ltr','vertical','webtoon'].includes(m.project.readingDirection)?m.project.readingDirection:'rtl';render();
}
async function importFiles(files){
  if(!files.length)return '';
  if(files.some(f=>/\.scene$/i.test(f.name))){
    if(window.configureStudioPacker&&el('title').readOnly)throw Error('別の作品はStudioから開いてください。');
    if(files.length!==1)throw Error('.sceneは1冊ずつ開いてください。');
    if(pages.length&&!confirm('編集中の原稿を閉じて、この作品を開きますか？'))return '';
    await loadScene(files[0]);return '作品を開きました。';
  }
  const sources=[];
  checkLimit(pages.length,files.reduce((sum,f)=>sum+f.size,0));
  for(const file of files){
    if(/\.(zip|cbz)$/i.test(file.name)){
      for(const [name,read] of await readArchive(file)){
        if(isImage(name)&&!name.split('/').some(p=>p.startsWith('.')||p==='__MACOSX'))sources.push({name,read});
      }
    }else if(isImage(file.name))sources.push({name:file.name,read:async()=>new Uint8Array(await file.arrayBuffer())});
    else throw Error('未対応の形式です。 '+file.name);
  }
  if(!sources.length)throw Error('画像が見つかりません。');
  let size=pages.reduce((sum,p)=>sum+(p.blob?.size||0),0);
  checkLimit(pages.length+sources.length,size);
  const added=[];
  for(const {name,read} of sources.sort((a,b)=>compare.compare(a.name,b.name))){
    const bytes=await read();size+=bytes.length;checkLimit(pages.length+sources.length,size);
    added.push(await inspectImage(name,bytes));
  }
  pages.push(...added);if(!el('title').readOnly)cover??=pages[0];
  if(!el('title').value)el('title').value=files[0].name.replace(/\.[^.]+$/,'').slice(0,200);
  render();return added.length+'ページ追加しました。';
}
async function pack(){
  const title=el('title').value.trim()||'無題',author=el('author').value.trim();
  const entries=[],resources={},items=[],scenes=[];
  for(const [i,p] of pages.entries()){
    const id='pg'+(i+1),path='assets/'+id+'.'+p.type;
    entries.push({name:path,bytes:new Uint8Array(await p.blob.arrayBuffer())});
    resources[id]=path;items.push({id,title:p.name.slice(0,200),width:p.width,height:p.height,pageImage:id});
    scenes.push({id,type:'text',text:'',presentation:{display:'solo',background:{src:path,fit:'contain'}}});
  }
  const project={format:'ahako-immersive',version:1,title,readingDirection:el('direction').value,pages:items};
  const doc={format:'scene-format',version:'1.0',theme:'dark',language:'ja',title,author,metadata:{packerVersion:1},cover:{src:resources[items[pages.indexOf(cover)].id],fit:'contain'},scenes,extensions:{ahakoManga:{version:1,project,resources}}};
  const manifest={package:'scene-package',packageVersion:'1.0',entry:'scene.json',assets:Object.values(resources)};
  for(const [name,obj] of [['manifest.json',manifest],['scene.json',doc]])entries.push({name,bytes:text.encode(JSON.stringify(obj))});
  return new File([await makeStoreZip(entries)],title.replace(/[\\/:*?"<>|]/g,'_')+'.scene',{type:'application/zip'});
}
el('files').onchange=e=>{const files=[...e.target.files];e.target.value='';run(()=>importFiles(files));};
el('drop').ondragover=e=>e.preventDefault();
el('drop').ondrop=e=>{e.preventDefault();const files=[...e.dataTransfer.files];run(()=>importFiles(files));};
el('replace').onchange=e=>{
  const file=e.target.files[0];e.target.value='';if(!file)return;
  run(async()=>{
    const i=pages.indexOf(replacing);if(i<0)throw Error('ページを選び直してください。');
    checkLimit(pages.length,pages.reduce((n,p)=>n+(p.blob?.size||0),0)-(replacing.blob?.size||0)+file.size);
    const p=await inspectImage(file.name,new Uint8Array(await file.arrayBuffer()));
    p.originalId=replacing.originalId;if(cover===replacing)cover=p;pages[i]=p;render();return 'ページを差し替えました。';
  });
};
el('save').onclick=()=>run(async()=>{
  const file=await pack(),url=URL.createObjectURL(file),a=document.createElement('a');
  a.href=url;a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),15000);return '保存用ファイルを作成しました。';
});
const reader=el('reader'),frame=reader.querySelector('iframe');
el('preview').onclick=()=>run(async()=>{
  const file=await pack();
  frame.onload=()=>{
    const input=frame.contentDocument?.querySelector('#localFileInput');
    if(!input)return;
    const data=new DataTransfer();data.items.add(file);input.files=data.files;input.dispatchEvent(new Event('change',{bubbles:true}));
  };
  frame.src='../local-player/';reader.showModal();return '';
});
el('close').onclick=()=>reader.close();
reader.onclose=()=>{frame.onload=null;frame.src='about:blank';};
render();

if(parent!==window&&new URLSearchParams(location.search).has('studio')){
  window.configureStudioPacker=({items,doc,apply})=>{
    if(items){
      pages=items;cover=null;
      el('title').value=doc.title;el('author').value=doc.author||'';
      el('title').readOnly=el('author').readOnly=true;
      el('direction').value=doc.extensions.ahakoManga.project.readingDirection||'rtl';
      el('files').accept='.jpg,.jpeg,.png,.webp,.zip,.cbz';
    }
    el('preview').hidden=true;
    el('save').textContent=items?'ページ構成を反映':'漫画を編集';
    el('save').onclick=()=>run(async()=>{
      if(items)await apply(pages,cover,el('direction').value);
      else await apply(await pack());
    });
    render();
  };
}
