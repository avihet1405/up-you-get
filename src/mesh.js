import * as T from 'three'; import {inside} from './creature.js';
// Puffs a flat outline up like a paper cushion. Every vertex keeps its place on the drawing, so the crayon marks stay put.
export function puff(poly,D,uvOf){
  const xs=poly.map(p=>p[0]),ys=poly.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const step=Math.max(x1-x0,y1-y0)/46,pts=poly.map(p=>new T.Vector2(...p)),near=(x,y)=>{let b=1e9;for(let i=0;i<poly.length;i++){const a=poly[i],c=poly[(i+1)%poly.length],dx=c[0]-a[0],dy=c[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));b=Math.min(b,Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t));}return b;};
  // Rings shrink toward the middle: grid points inside, stitched to the outline by ear clipping on cells.
  const nx=Math.ceil((x1-x0)/step)+1,ny=Math.ceil((y1-y0)/step)+1,id=new Int32Array(nx*ny).fill(-1),V=[]; let far=0;
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=x0+i*step,y=y0+j*step;
    let ok=inside([x,y],poly),d=near(x,y); if(ok||d<step*1.45){id[j*nx+i]=V.length;V.push(ok?[x,y,d]:[...snap(x,y),0]);far=Math.max(far,ok?d:0);}}
  function snap(x,y){let b=1e9,o=[x,y];for(let i=0;i<poly.length;i++){const a=poly[i],c=poly[(i+1)%poly.length],dx=c[0]-a[0],dy=c[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1))),q=[a[0]+dx*t,a[1]+dy*t],d=Math.hypot(x-q[0],y-q[1]);if(d<b){b=d;o=q;}}return o;}
  const R=Math.min(far,D*.62),pos=[],uv=[],idx=[],n=V.length;
  for(const s of [1,-1]) for(const [x,y,d] of V){const k=1-Math.min(1,d/R),h=D/2*Math.sqrt(Math.max(0,1-k*k)); pos.push(x,-s*h,y); uv.push(...uvOf(x,y));}
  for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const a=id[j*nx+i],b=id[j*nx+i+1],c=id[(j+1)*nx+i+1],d=id[(j+1)*nx+i];
    for(const t of [[a,b,c],[a,c,d],[a,b,d],[b,c,d]].slice(0,(a<0||c<0)?4:2)){ if(t.some(v=>v<0)) continue; idx.push(...t); idx.push(t[0]+n,t[2]+n,t[1]+n);}}
  const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(pos,3)); g.setAttribute('uv',new T.Float32BufferAttribute(uv,2)); g.setIndex(idx); g.computeVertexNormals();
  // Smooth the seam where front meets back.
  const N=g.attributes.normal; for(let i=0;i<n;i++) if(V[i][2]===0){const a=new T.Vector3().fromBufferAttribute(N,i),b=new T.Vector3().fromBufferAttribute(N,i+n); a.add(b).normalize(); N.setXYZ(i,a.x,a.y,a.z);N.setXYZ(i+n,a.x,a.y,a.z);}
  return g;
}
// A round, slightly tapering stick that follows the drawn line. from/to pick the part above or below the knee.
export function tube(p,r0,r1,origin){const c=new T.CatmullRomCurve3(p.map(q=>new T.Vector3(q[0]-origin[0],0,q[1]-origin[1]))),g=new T.TubeGeometry(c,14,1,12,false),P=g.attributes.position,q=new T.Vector3(),v=new T.Vector3();
  for(let i=0;i<=14;i++){const r=r0+(r1-r0)*i/14;c.getPointAt(i/14,q);for(let j=0;j<=12;j++){const k=i*13+j;v.fromBufferAttribute(P,k).sub(q).multiplyScalar(r).add(q);P.setXYZ(k,v.x,v.y,v.z);}} g.computeVertexNormals(); return g;}
