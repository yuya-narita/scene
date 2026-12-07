import {assets,camera} from './immersive-data.mjs';
import {cameraLimits} from './immersive-camera.mjs';

const finite=(v,min,max)=>Number.isFinite(v)&&v>=min&&v<=max;
const text=(v,n=200)=>typeof v==='string'&&v.length<=n;
const asset=id=>Object.hasOwn(assets,id);
const validCamera=c=>!!c&&Object.entries(cameraLimits).every(([key,[a,b]])=>finite(c[key],a,b));
const validArray=(value,min,max,fn)=>Array.isArray(value)&&value.length>=min&&value.length<=max&&value.every(fn);

export function connectWindows(page){
  const entrance=page.panels.find(panel=>panel.id===page.entrance);
  const exit=page.panels.find(panel=>panel.id===page.exit);
  entrance.pose='room';
  exit.pose='exit';
  const limit=page.route.length;
  for(const i of [0,1])page.route[i].camera={...entrance.camera};
  for(const i of [limit-3,limit-2,limit-1])page.route[i].camera={...exit.camera};
}

export function draftRoute(page){
  const entry=page.panels.find(p=>p.id===page.entrance);
  const exit=page.panels.find(p=>p.id===page.exit);
  const other=page.panels.filter(p=>p!==entry&&p!==exit);
  const node=(id,label,c)=>({id,label,camera:{...c}});
  const near={...entry.camera,z:Math.min(90,entry.camera.z+135)};
  page.route=[
    node('A','ページ全景',entry.camera),node('B','入口のコマへ',entry.camera),node('C','枠を通過',near),
    ...other.map((p,i)=>node('panel-'+i,'コマ '+(page.panels.indexOf(p)+1),p.camera)),
    node('J','出口の構図',exit.camera),node('K','出口の枠を通過',exit.camera),node('L','元のページ',exit.camera)
  ];
  page.narration=[];
  page.inset=null;
}

export function parseImmersive(data){
  const p=JSON.parse(data);
  const validBubble=b=>b&&text(b.text,300)&&finite(b.x,0,1)&&finite(b.y,0,1);
  const validPanel=(v,page)=>v&&text(v.id)&&finite(v.x,0,page.width-16)&&finite(v.y,0,page.height-16)
    &&finite(v.w,16,page.width-v.x)&&finite(v.h,16,page.height-v.y)&&(v.pose||asset(v.asset))
    &&(v.imageText==null||text(v.imageText))&&(!v.overlay||asset(v.overlay))&&(!v.background||asset(v.background))&&validCamera(v.camera)&&validArray(v.bubbles,0,10,validBubble);
  const validLayer=v=>v&&(asset(v.asset)||v.shape==='desk')&&finite(v.x,-2500,2500)&&finite(v.y,-2500,2500)
    &&finite(v.z,240,2500)&&finite(v.w,20,5000)&&finite(v.h,20,5000)
    &&['rotation','rotateX','rotateY','scale','opacity','order'].every(k=>v[k]==null||finite(v[k],-5000,5000))
    &&(v.coverDuring==null||validArray(v.coverDuring,2,2,at=>finite(at,0,60))&&v.coverDuring[0]<v.coverDuring[1])
    &&(v.staticPanel==null||text(v.staticPanel))
    &&(v.visibleDuring==null||validArray(v.visibleDuring,4,4,(at)=>finite(at,0,60))
      &&v.visibleDuring.every((at,i,list)=>i===0||at>list[i-1]))
    &&(v.scale==null||v.scale>=.1&&v.scale<=4)&&(v.opacity==null||v.opacity>=0&&v.opacity<=1);
  const validNode=n=>n&&text(n.id)&&text(n.label)&&validCamera(n.camera)
    &&(n.hold==null||finite(n.hold,0,5000))&&(n.ms==null||finite(n.ms,250,6000));
  const validPage=q=>q&&text(q.id)&&text(q.title)
    &&(q.pageImage!=null ? Number.isInteger(q.width)&&Number.isInteger(q.height)&&finite(q.width,1,16384)&&finite(q.height,1,16384)&&q.width*q.height<=20000000&&typeof q.pageImage==='string'&&/^[a-z0-9_-]+$/i.test(q.pageImage)&&!asset(q.pageImage) : finite(q.width,320,2400)&&finite(q.height,320,3200)&&validImmersivePage(q));
  const validImmersivePage=q=>(!q.titleArt||asset(q.titleArt))&&validArray(q.panels,2,40,v=>validPanel(v,q))&&new Set(q.panels.map(v=>v.id)).size===q.panels.length
    &&q.entrance!==q.exit&&q.panels.some(v=>v.id===q.entrance)&&q.panels.some(v=>v.id===q.exit)
    &&validArray(q.space,1,40,validLayer)&&validArray(q.route,6,60,validNode)
    &&new Set(q.route.map(v=>v.id)).size===q.route.length
    &&validArray(q.narration,0,40,v=>validBubble(v)&&finite(v.at,0,q.route.length-1))
    &&(!q.inset||asset(q.inset.asset)&&q.route.some(n=>n.id===q.inset.node));
  if(!p||p.format!=='ahako-immersive'||p.version!==1||(p.assetSet!=null&&p.assetSet!=='episode1')||!text(p.title)||!validArray(p.pages,1,300,validPage))
    throw Error('ページ没入プロジェクトの形式が違うか、設定値が範囲外です。');
  if(p.images&&(!Object.entries(p.images).every(([id,url])=>asset(id)&&typeof url==='string'&&
    url.length<6_000_000&&/^data:image\/(png|jpeg|webp);base64,[\w+/]+=*$/i.test(url))))
    throw Error('差し替え素材に対応していない画像が含まれています。');
  p.pages.filter(page=>!page.pageImage).forEach(connectWindows);
  return p;
}

export function addPanel(page){
  const id=globalThis.crypto?.randomUUID?.()||('panel-'+Date.now());
  const original=page.panels[0];
  const panel={id,x:20,y:115,w:Math.min(200,page.width-20),h:120,pose:'room',
    camera:{...(original.camera||camera(0,0,-440))},bubbles:[]};
  page.panels.push(panel);
  return panel;
}

export function immersiveAssetIds(project){
  const ids=new Set();
  for(const page of project.pages){
    if(page.pageImage)continue;
    for(const id of [page.titleArt,page.inset?.asset])if(id)ids.add(id);
    for(const layer of page.space)if(layer.asset)ids.add(layer.asset);
    for(const panel of page.panels){
      for(const id of [panel.asset,panel.background,panel.overlay])if(id)ids.add(id);
    }
  }
  return ids;
}
