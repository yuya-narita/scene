const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const keys=['x','y','z','aimX','aimY','aimZ','zoom','roll','fov'];

function tangent(a,b){
  return a*b<=0?0:2*a*b/(a+b);
}

// Monotone Hermite segments share their endpoint velocities. Each coordinate
// stays between its node values, including the camera's safe depth interval.
export function cameraAt(route,progress){
  const p=clamp(progress,0,route.length-1);
  const index=Math.min(Math.floor(p),route.length-2), t=p-index;
  const a=route[index],b=route[index+1];
  const before=route[index-1],after=route[index+2];
  const t2=t*t,t3=t2*t;
  const result={};
  for(const key of keys){
    const v0=a.camera[key],v1=b.camera[key],delta=v1-v0;
    const m0=before&&!a.stop?tangent(v0-before.camera[key],delta):0;
    const m1=after&&!b.stop?tangent(delta,after.camera[key]-v1):0;
    result[key]=clamp((2*t3-3*t2+1)*v0+(t3-2*t2+t)*m0+(-2*t3+3*t2)*v1+(t3-t2)*m1,
      Math.min(v0,v1),Math.max(v0,v1));
  }
  return result;
}

export const cameraLimits={
  x:[-520,520],y:[-1100,310],z:[-720,220],aimX:[-580,580],aimY:[-1100,400],aimZ:[420,1300],
  zoom:[.55,1.65],roll:[-.13,.13],fov:[46,79]
};
export function adjustCamera(camera,key,value){
  const [min,max]=cameraLimits[key];
  camera[key]=clamp(value,min,max);
}
