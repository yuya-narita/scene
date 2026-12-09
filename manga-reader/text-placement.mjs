// Explicit, portable manga text coordinates. Screen/page are normalized;
// world coordinates use the same perspective projection as ImmersiveRender.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const finite=Number.isFinite;
// Authoring pixels are defined at a 360px-wide page, independent of device,
// original image resolution, or DPR. Keep the outer anchor in display pixels;
// scale its logical contents together, including line wrapping and frames.
export const MANGA_PAGE_REFERENCE_WIDTH=360;
export function pageTextMetrics(rect){
  if(!rect||![rect.w,rect.h].every(finite)||rect.w<=0||rect.h<=0)return null;
  const scale=rect.w/MANGA_PAGE_REFERENCE_WIDTH;
  return {scale,width:MANGA_PAGE_REFERENCE_WIDTH,height:rect.h/scale};
}
export function geometry(rect,camera){
  const focal=Math.max(rect.w/920,rect.h/780)*395*camera.zoom/Math.tan(camera.fov*Math.PI/360);
  const vz=Math.max(270,camera.aimZ-camera.z);
  const yaw=clamp(Math.atan2(camera.aimX-camera.x,vz),-.46,.46);
  const pitch=clamp(Math.atan2(camera.aimY-camera.y,vz),-.38,.38);
  return {rect,camera,focal,cy:Math.cos(yaw),sy:Math.sin(yaw),cp:Math.cos(pitch),sp:Math.sin(pitch),cr:Math.cos(camera.roll),sr:Math.sin(camera.roll)};
}
export function projectWorld(g,point){
  if(!g||![point?.x,point?.y,point?.z].every(finite))return null;
  const {rect:r,camera:c,focal:f,cy,sy,cp,sp,cr,sr}=g;
  const X=point.x-c.x,Y=point.y-c.y,Z=point.z-c.z;
  const x=X*cy-Z*sy,z=X*sy+Z*cy,y=Y*cp-z*sp,d=Y*sp+z*cp;
  if(d<=45)return null;
  return {x:r.x+r.w/2+(x*cr-y*sr)*f/d,y:r.y+r.h/2+(x*sr+y*cr)*f/d};
}
// Intersect the camera ray with a world-Z plane. Used when placing text.
export function unprojectWorld(g,point,z){
  if(!g||![point?.x,point?.y,z].every(finite))return null;
  const {rect:r,camera:c,focal:f,cy,sy,cp,sp,cr,sr}=g;
  const dx=point.x-r.x-r.w/2,dy=point.y-r.y-r.h/2;
  const x=(dx*cr+dy*sr)/f,y=(-dx*sr+dy*cr)/f;
  const Y=y*cp+sp,q=-y*sp+cp,X=x*cy+q*sy,Z=-x*sy+q*cy;
  if(Math.abs(Z)<1e-8)return null;
  const depth=(z-c.z)/Z;if(depth<=45)return null;
  const result={mode:'world',x:c.x+X*depth,y:c.y+Y*depth,z};
  return [result.x,result.y,result.z].every(finite)?result:null;
}
export function relativePoint(rect,point,mode){
  if(!rect||rect.w<=0||rect.h<=0)return null;
  return {mode,x:clamp((point.x-rect.x)/rect.w,0,1),y:clamp((point.y-rect.y)/rect.h,0,1)};
}
export function positionText(layer,placement,{screen,page,world,inside=false}={}){
  if(!layer||layer.hidden)return;
  layer.style.visibility='';
  if(!placement||!['screen','page','world'].includes(placement.mode)||![placement.x,placement.y].every(finite))return;
  let pt,rect;
  if(inside){layer.style.visibility='hidden';return;}
  if(placement.mode==='world'){return;}else{
    if(placement.mode==='page'&&inside){layer.style.visibility='hidden';return;}
    rect=placement.mode==='page'?page:screen;
    if(!rect)return;
    pt={x:rect.x+clamp(placement.x,0,1)*rect.w,y:rect.y+clamp(placement.y,0,1)*rect.h};
  }
  Object.assign(layer.style,{left:pt.x+'px',top:pt.y+'px',bottom:'auto',rotate:'none',transformOrigin:'50% 50%',transform:'translate(-50%,-50%) rotate(var(--manga-word-angle,0deg)) var(--manga-word-shape,scale(1))'});
  const metrics=placement.mode==='page'?pageTextMetrics(rect):null;
  if(metrics){
    // Distances are logical authoring pixels, scaled once by the outer word.
    const h=metrics.height;
    layer.style.setProperty('--manga-page-unit-x',metrics.width/100+'px');
    layer.style.setProperty('--manga-page-unit-y',h/100+'px');
    layer.style.setProperty('--manga-entry-distance-x',Math.max(48,Math.min(240,metrics.width*.28))+'px');
    layer.style.setProperty('--manga-entry-distance-y',Math.max(48,Math.min(240,h*.18))+'px');
    layer.style.setProperty('--manga-exit-distance-x',Math.max(60,Math.min(240,metrics.width*.3))+'px');
    layer.style.setProperty('--manga-exit-distance-y',Math.max(60,Math.min(240,h*.2))+'px');
    layer.style.maxWidth=layer.classList.contains('manga-image-layer')?'none':metrics.width*.88+'px';
    if(layer.style.writingMode==='vertical-rl')layer.style.maxHeight=metrics.height*.70+'px';
    // Translation is not scaled or rotated: the anchor remains exactly at pt.
    layer.style.rotate='none';
    layer.style.transformOrigin='50% 50%';
    layer.style.transform=`translate(-50%,-50%) rotate(var(--manga-word-angle,0deg)) scale(${metrics.scale}) var(--manga-word-shape,scale(1))`;
  }
}
