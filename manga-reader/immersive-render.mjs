import {geometry} from './text-placement.mjs?v=1';
import {assets} from './immersive-data.mjs';
import {immersiveAssetIds} from './immersive-project.mjs?v=reading-7';
import {cameraAt} from './immersive-camera.mjs';

const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const mix=(a,b,t)=>a+(b-a)*t;
const ease=t=>t*t*(3-2*t);
const palette={paper:'#faf7ec',ink:'#201e1b',black:'#151819'};

const interpolateRect=(a,b,t)=>Object.fromEntries(['x','y','w','h'].map(key=>[key,mix(a[key],b[key],t)]));
const fit=(page,w,h)=>{
  const scale=Math.min(w/page.width,h/page.height);
  return {x:(w-page.width*scale)/2,y:(h-page.height*scale)/2,w:page.width*scale,h:page.height*scale};
};
const episodeAssets=new Set(['classroom','school','boy','reika']);
const bubbleFont='"Yu Gothic","Hiragino Sans","Noto Sans CJK JP",sans-serif';

export class ImmersiveRender {
  constructor(canvas,project,resources=null){
    this.project=project;
    this.resources=resources;
    this.canvas=canvas;
    this.ctx=canvas.getContext('2d',{alpha:false,willReadFrequently:true});
    this.paper=document.createElement('canvas');
    this.images=new Map();
    this.unavailablePages=new Set();
  }
  setPage(page){
    this.page=page;
    this.planes=[...(page.space??[])].sort((a,b)=>(a.order??-a.z)-(b.order??-b.z));
    if(this.w) this.resize(this.w,this.h);
  }
  refreshPage(){
    this.setPage(this.page);
  }
  async load(){
    if(this.resources){
      await Promise.all([...immersiveAssetIds(this.project)].map(async id=>{
        const url=this.resources[id];
        if(!url)throw Error('漫画の素材がありません。 '+id);
        const img=new Image();
        img.crossOrigin='anonymous';img.src=url;
        try{await img.decode();}catch{throw Error(assets[id]+'の素材を読み込めませんでした');}
        this.images.set(id,img);
      }));
      return;
    }
    await Promise.all(Object.entries(assets).map(async ([id,title])=>{
      const img=new Image();
      const folder=this.project.assetSet==='episode1'&&episodeAssets.has(id)?'episode1/':'';
      const file=id==='schoolPanorama'?'episode1/school':folder+id;
      img.src=this.project.images?.[id]||'immersive-assets/'+file+'.webp';
      try{await img.decode();}catch{throw Error(title+'の素材を読み込めませんでした');}
      this.images.set(id,img);
    }));
  }
  resize(width,height){
    if(width<20||height<20)return;
    this.w=width;
    this.h=height;
    this.dpr=Math.min(devicePixelRatio||1,1.75,1800/Math.max(width,height));
    this.canvas.width=Math.round(width*this.dpr);
    this.canvas.height=Math.round(height*this.dpr);
    this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0);
    const {page}=this;
    this.pageRect=fit(page,width,height);
    const scale=this.pageRect.w/page.width;
    this.paper.width=Math.ceil(page.width*scale*this.dpr);
    this.paper.height=Math.ceil(page.height*scale*this.dpr);
    const p=this.paper.getContext('2d',{alpha:false,willReadFrequently:true});
    p.scale(this.paper.width/page.width,this.paper.height/page.height);
    this.drawPage(p);
  }
  windowFor(id){
    const {page}=this;
    const panel=page.panels.find(entry=>entry.id===id);
    const size=this.pageRect.w/page.width;
    return {x:this.pageRect.x+panel.x*size,y:this.pageRect.y+panel.y*size,w:panel.w*size,h:panel.h*size};
  }
  cover(ctx,id,rect,focusX=.5,focusY=.5,zoom=1){
    const img=this.images.get(id);
    const scale=Math.max(rect.w/img.width,rect.h/img.height)*zoom;
    const w=img.width*scale,h=img.height*scale;
    ctx.drawImage(img,rect.x+(rect.w-w)*focusX,rect.y+(rect.h-h)*focusY,w,h);
  }
  balloon(ctx,rect,config,scale){
    const lines=config.text.split('\n');
    const size=(config.size??15.5)*scale,pad=(config.padding??9)*scale,line=1.34*size;
    ctx.save();
    ctx.font='650 '+size+'px '+bubbleFont;
    ctx.textBaseline='top';
    const w=(config.vertical?line*lines.length:Math.max(...lines.map(text=>ctx.measureText(text).width)))+2*pad;
    const h=(config.vertical?size*1.12*Math.max(...lines.map(text=>[...text].length)):line*lines.length)+2*pad;
    const x=clamp(rect.x+rect.w*config.x-(config.align==='right'?w:0),rect.x+3*scale,rect.x+rect.w-w-3*scale);
    const y=clamp(rect.y+rect.h*config.y,rect.y+3*scale,rect.y+rect.h-h-3*scale);
    ctx.fillStyle='#fffef9';
    ctx.strokeStyle=palette.ink;
    ctx.lineWidth=1.55*scale;
    if(config.round) {
      ctx.beginPath();
      ctx.roundRect(x,y,w,h,Math.min(11*scale,h/3));
      ctx.fill();ctx.stroke();
    }else{
      ctx.fillRect(x,y,w,h);ctx.strokeRect(x,y,w,h);
    }
    ctx.fillStyle=palette.ink;
    lines.forEach((text,i)=>{
      if(config.vertical) [...text].forEach((glyph,j)=>ctx.fillText(glyph,x+w-pad-size-i*line,y+pad+j*size*1.12));
      else ctx.fillText(text,x+pad,y+pad+i*line);
    });
    ctx.restore();
  }
  world(ctx,rect,camera,whiteAmount=0,progress=null,panelId=null){
    ctx.save();
    ctx.beginPath();
    ctx.rect(rect.x,rect.y,rect.w,rect.h);
    ctx.clip();
    const background=this.planes.find(layer=>layer.asset&&!layer.exhibit);
    if(whiteAmount>0){
      ctx.fillStyle='#fff';
      ctx.fillRect(rect.x,rect.y,rect.w,rect.h);
    }
    if(background&&!background.coverViewport&&whiteAmount<1){
      ctx.save();
      ctx.globalAlpha*=1-whiteAmount;
      this.cover(ctx,background.asset,rect,.5,.48);
      ctx.restore();
    }
    const fov=camera.fov*Math.PI/180;
    const focal=Math.max(rect.w/920,rect.h/780)*395*camera.zoom/Math.tan(fov/2);
    const vz=Math.max(270,camera.aimZ-camera.z);
    const yaw=clamp(Math.atan2(camera.aimX-camera.x,vz),-.46,.46);
    const pitch=clamp(Math.atan2(camera.aimY-camera.y,vz),-.38,.38);
    const cosY=Math.cos(yaw),sinY=Math.sin(yaw),cosP=Math.cos(pitch),sinP=Math.sin(pitch);
    ctx.translate(rect.x+rect.w/2,rect.y+rect.h/2);
    ctx.rotate(camera.roll);
    for(const layer of this.planes){
      const [start,shown,leave,end]=layer.visibleDuring??[];
      if(panelId&&start!=null&&layer.staticPanel!==panelId)continue;
      const timing=start==null||progress==null?1:
        ease(clamp((progress-start)/(shown-start),0,1))*
        ease(clamp((end-progress)/(end-leave),0,1));
      const visibility=timing*(layer===background?1-whiteAmount:layer.exhibit?whiteAmount:1);
      if(layer.hidden||visibility===0)continue;
      const relX=layer.x-camera.x,relY=layer.y-camera.y,relZ=layer.z-camera.z;
      const x=relX*cosY-relZ*sinY,z=relX*sinY+relZ*cosY;
      const y=relY*cosP-z*sinP,depth=relY*sinP+z*cosP;
      if(depth<=45)continue;
      const k=focal/depth*(layer.scale??1);
      let w=layer.w*k*Math.max(.6,Math.cos((layer.rotateY??0)-yaw));
      let h=layer.h*k*Math.max(.65,Math.cos((layer.rotateX??0)-pitch));
      if(layer.coverViewport){
        const angle=camera.roll+(layer.rotation??0);
        const cos=Math.abs(Math.cos(angle)),sin=Math.abs(Math.sin(angle));
        const offsetX=(x*Math.cos(layer.rotation??0)+y*Math.sin(layer.rotation??0))*focal/depth;
        const offsetY=(y*Math.cos(layer.rotation??0)-x*Math.sin(layer.rotation??0))*focal/depth;
        const scale=Math.max(1,(rect.w*cos+rect.h*sin+2*Math.abs(offsetX)+2)/w,
          (rect.h*cos+rect.w*sin+2*Math.abs(offsetY)+2)/h);
        const expansion=layer.coverDuring&&progress!=null
          ?ease(clamp((progress-layer.coverDuring[0])/(layer.coverDuring[1]-layer.coverDuring[0]),0,1))
          :1;
        const coverScale=1+(scale-1)*expansion;
        w*=coverScale;
        h*=coverScale;
      }
      if(Math.abs(x*focal/depth)>rect.w/2+w || Math.abs(y*focal/depth)>rect.h/2+h)continue;
      ctx.save();
      ctx.globalAlpha*=(layer.opacity??1)*visibility;
      ctx.translate(x*focal/depth,y*focal/depth);
      ctx.rotate(layer.rotation??0);
      if(layer.shape==='desk')this.desk(ctx,w,h);
      else if(this.images.has(layer.asset)){
        const image=this.images.get(layer.asset);
        if(layer.exhibit&&!layer.unframed){
          ctx.fillStyle='#fff';
          ctx.shadowColor='rgba(64,74,91,.20)';
          ctx.shadowBlur=14;
          ctx.fillRect(-w/2-3,-h/2-3,w+6,h+6);
          ctx.shadowBlur=0;
          ctx.strokeStyle='#d2d7df';
          ctx.strokeRect(-w/2-3,-h/2-3,w+6,h+6);
        }
        ctx.drawImage(image,-w/2,-h/2,w,h);
      }
      ctx.restore();
    }
    ctx.restore();
  }
  desk(ctx,w,h){
    ctx.fillStyle='#aba79c';
    ctx.strokeStyle='#2e2b27';
    ctx.lineWidth=Math.max(1,w*.006);
    ctx.fillRect(-w*.43,-h*.24,w*.055,h*.74);
    ctx.strokeRect(-w*.43,-h*.24,w*.055,h*.74);
    ctx.fillRect(w*.37,-h*.24,w*.055,h*.74);
    ctx.strokeRect(w*.37,-h*.24,w*.055,h*.74);
    ctx.beginPath();
    ctx.moveTo(-w*.5,-h*.25);
    ctx.lineTo(-w*.36,-h*.46);
    ctx.lineTo(w*.39,-h*.46);
    ctx.lineTo(w*.5,-h*.25);
    ctx.closePath();
    ctx.fillStyle='#e4e0d6';
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle='#8b8881';
    ctx.fillRect(-w*.5,-h*.25,w,h*.085);
    ctx.strokeRect(-w*.5,-h*.25,w,h*.085);
  }
  drawPage(ctx){
    const {page}=this;
    ctx.fillStyle=palette.paper;
    ctx.fillRect(0,0,page.width,page.height);
    ctx.fillStyle=palette.ink;
    if(page.pageImage){
      const image=this.images.get(page.pageImage);
      if(image)ctx.drawImage(image,0,0,page.width,page.height);
      else{
        ctx.font='30px '+bubbleFont;
        ctx.textAlign='center';
        ctx.fillText(this.unavailablePages.has(page.pageImage)?'画像を読み込めませんでした':'ページを読み込んでいます…',page.width/2,page.height/2);
        ctx.textAlign='left';
      }
      return;
    }
    if(!page.panelHeader){
      const titleArt=this.images.get(page.titleArt);
      if(titleArt){
        const scale=Math.min((page.width-125)/titleArt.width,92/titleArt.height);
        ctx.drawImage(titleArt,30,10,titleArt.width*scale,titleArt.height*scale);
      }else{
        ctx.font='800 42px "Yu Mincho","Hiragino Mincho ProN",serif';
        ctx.fillText(this.project.title,30,66,page.width-60);
      }
      ctx.font='700 14px '+bubbleFont;
      if(!titleArt)ctx.fillText(page.title,32,94);
      ctx.textAlign='right';
      ctx.fillText('あ箱出版',page.width-31,94);
      ctx.textAlign='left';
    }
    for(const panel of page.panels){
      ctx.save();
      ctx.beginPath();
      ctx.rect(panel.x,panel.y,panel.w,panel.h);
      ctx.clip();
      if(panel.pose)this.world(ctx,panel,panel.camera,0,null,panel.id);
      else{
        if(panel.background)this.cover(ctx,panel.background,panel,.5,.5,1.28);
        else if(panel.asset!=='school'){
          ctx.fillStyle='#807b72';
          ctx.fillRect(panel.x,panel.y,panel.w,panel.h);
        }
        this.cover(ctx,panel.asset,panel,panel.focusX,panel.focusY);
      }
      const overlay=this.images.get(panel.overlay);
      if(overlay){
        const w=panel.w*.49;
        ctx.drawImage(overlay,panel.x+8,panel.y+5,w,w*overlay.height/overlay.width);
      }
      for(const line of panel.bubbles||[])this.balloon(ctx,panel,line,1.05);
      ctx.restore();
      ctx.strokeStyle=palette.ink;
      ctx.lineWidth=3;
      ctx.strokeRect(panel.x,panel.y,panel.w,panel.h);
    }
    ctx.textAlign='center';
    if(!page.panelHeader)ctx.fillText(String(this.project.pages.indexOf(page)+1),page.width/2,page.height-15);
    ctx.textAlign='left';
  }
  draw(progress,reduced=false,override=null){
    const {page}=this;
    const {route,narration}=page;
    this.textProjection=null;
    if(!this.pageRect)return;
    const ctx=this.ctx,full={x:0,y:0,w:this.w,h:this.h};
    if(page.pageImage){
      const {x,y,w,h}=this.pageRect;
      ctx.fillStyle=palette.black;
      ctx.fillRect(0,0,this.w,this.h);
      ctx.drawImage(this.paper,x,y,w,h);
      return;
    }
    const end=route.length-1;
    const p=reduced?Math.round(progress):progress;
    if(override){this.world(ctx,full,override,page.whiteSpace?1:0);return;}
    const outro=end-2;
    const dive=ease(clamp(p/2,0,1)),exit=ease(clamp((p-outro)/2,0,1));
    const blending=p<outro?dive:1-exit;
    ctx.fillStyle=palette.black;
    ctx.fillRect(0,0,this.w,this.h);
    if(blending<1){
      const r=this.pageRect;
      ctx.drawImage(this.paper,r.x,r.y,r.w,r.h);
    }
    if(blending<=0)return;
    const portal=this.windowFor(p<outro?page.entrance:page.exit);
    const rect=interpolateRect(portal,full,blending);
    ctx.save();
    if(blending<1){
      ctx.fillStyle='rgba(14,16,17,'+(.25*blending)+')';
      ctx.fillRect(0,0,this.w,this.h);
    }
    const currentCamera=cameraAt(route,p);
    this.textProjection=geometry(rect,currentCamera);
    this.world(ctx,rect,currentCamera,page.whiteSpace?blending:0,p);
    if(blending<1){
      const frame=page.panels.find(item=>item.id===(p<outro?page.entrance:page.exit));
      ctx.globalAlpha=1-ease(clamp(blending*2.8,0,1));
      const bubbleRect={...rect,h:rect.h+26*blending};
      for(const line of frame.bubbles||[])this.balloon(ctx,bubbleRect,line,this.pageRect.w/page.width);
      ctx.globalAlpha=Math.min(1,(1-blending)*2);
      ctx.lineWidth=2+Math.sin(blending*Math.PI)*7;
      ctx.strokeStyle='#27241f';
      ctx.strokeRect(rect.x,rect.y,rect.w,rect.h);
      ctx.lineWidth=1;
      ctx.strokeStyle='#fffbed';
      ctx.strokeRect(rect.x+2,rect.y+2,rect.w-4,rect.h-4);
    }else{
      if(page.inset){
        const at=route.findIndex(node=>node.id===page.inset.node);
        const alpha=1-ease(clamp(Math.abs(p-at)/.88,0,1));
        if(alpha>0)this.inset(ctx,rect,page.inset.asset,alpha);
      }
      for(const line of narration){
        const alpha=1-ease(clamp(Math.abs(p-line.at)/.72,0,1));
        if(alpha<=0)continue;
        ctx.globalAlpha=alpha;
        this.balloon(ctx,rect,{...line,align:'right'},clamp(this.w/460,.86,1.12));
      }
    }
    ctx.restore();
  }
  inset(ctx,rect,asset,alpha){
    const w=Math.min(rect.w*.72,rect.h*.68),h=w*.74;
    const x=rect.x+(rect.w-w)/2,y=rect.y+rect.h*.40-h/2+(1-alpha)*12;
    const image=this.images.get(asset);
    const scale=Math.min((w-16)/image.width,(h-16)/image.height);
    ctx.save();
    ctx.globalAlpha=alpha;
    ctx.fillStyle='#f8f5e9';
    ctx.strokeStyle='#201e1b';
    ctx.lineWidth=3;
    ctx.fillRect(x,y,w,h);
    ctx.strokeRect(x,y,w,h);
    ctx.drawImage(image,x+(w-image.width*scale)/2,y+(h-image.height*scale)/2,image.width*scale,image.height*scale);
    ctx.restore();
  }

}
