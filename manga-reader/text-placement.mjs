// Explicit, portable manga text coordinates. Screen/page are normalized;
// world coordinates use the same perspective projection as ImmersiveRender.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const finite=Number.isFinite;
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
  if(placement.mode==='world'){
    if(!inside||!world){layer.style.visibility='hidden';return;}
    pt=projectWorld(world,placement);rect=world.rect;
    if(!pt||pt.x<rect.x||pt.x>rect.x+rect.w||pt.y<rect.y||pt.y>rect.y+rect.h){layer.style.visibility='hidden';return;}
  }else{
    if(placement.mode==='page'&&inside){layer.style.visibility='hidden';return;}
    rect=placement.mode==='page'?page:screen;
    if(!rect)return;
    pt={x:rect.x+clamp(placement.x,0,1)*rect.w,y:rect.y+clamp(placement.y,0,1)*rect.h};
  }
  Object.assign(layer.style,{left:pt.x+'px',top:pt.y+'px',bottom:'auto',transform:'translate(-50%,-50%)'});
}
