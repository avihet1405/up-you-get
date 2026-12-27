// Turns a drawing (strokes in canvas pixels, y down) into a robot: a list of parts and a MuJoCo model.
// The creature is drawn from the side and faces right. World axes: x forward, y to its left, z up.
const len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
export const arc=p=>p.reduce((s,q,i)=>i?s+len(p[i-1],q):0,0);
export function resample(p,n){
  const L=arc(p); if(!L) return Array.from({length:n},()=>[...p[0]]);
  const out=[[...p[0]]]; let want=L/(n-1), run=0, i=1, a=p[0];
  while(out.length<n-1&&i<p.length){
    const d=len(a,p[i]);
    if(run+d>=want){const t=(want-run)/d; a=[a[0]+(p[i][0]-a[0])*t,a[1]+(p[i][1]-a[1])*t]; out.push(a); run=0;}
    else{run+=d; a=p[i++];}
  }
  while(out.length<n) out.push([...p[p.length-1]]);
  return out;
}
export function area(p){let s=0; for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length]; s+=a[0]*b[1]-b[0]*a[1];} return Math.abs(s/2);}
export function inside(q,p){let c=false; for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];
  if((a[1]>q[1])!==(b[1]>q[1])&&q[0]<(b[0]-a[0])*(q[1]-a[1])/(b[1]-a[1])+a[0]) c=!c;} return c;}
function edge(q,p){let best=[1e9,null]; for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];
  const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((q[0]-a[0])*dx+(q[1]-a[1])*dy)/(dx*dx+dy*dy||1)));
  const c=[a[0]+dx*t,a[1]+dy*t],d=len(q,c); if(d<best[0]) best=[d,c];} return best;}

export function parse(strokes){
  const s=strokes.map(k=>({...k,pts:k.pts.filter((p,i,a)=>!i||len(p,a[i-1])>.5)})).filter(k=>k.pts.length>1);
  // The body is the closed stroke with the largest area.
  let bi=-1,ba=0; s.forEach((k,i)=>{const L=arc(k.pts),gap=len(k.pts[0],k.pts.at(-1)),A=area(k.pts); if(gap<L*.25&&A>ba){ba=A;bi=i;}});
  if(bi<0||ba<400) return {error:'body'};
  const poly=resample([...s[bi].pts,s[bi].pts[0]],65).slice(0,64);
  const limbs=[],marks=[];
  s.forEach((k,i)=>{ if(i===bi) return;
    let p=k.pts; const out=p.filter(q=>!inside(q,poly)).length/p.length;
    if(out<.35||arc(p)<18){marks.push({pts:p,color:k.color}); return;}
    if(edge(p[0],poly)[0]>edge(p.at(-1),poly)[0]&&!inside(p[0],poly)) p=[...p].reverse();
    while(p.length>2&&inside(p[1],poly)) p=p.slice(1);
    const [d,c]=edge(p[0],poly);
    if(d>arc(p)*.6+20){marks.push({pts:p,color:k.color,loose:true}); return;}
    limbs.push({pts:resample([c,...p.slice(1)],13),color:k.color});
  });
  const xs=poly.map(p=>p[0]),ys=poly.map(p=>p[1]),b={x0:Math.min(...xs),x1:Math.max(...xs),y0:Math.min(...ys),y1:Math.max(...ys)};
  const mid=b.y0+(b.y1-b.y0)*.45;
  // A leg is a limb whose far end is below the belly, or nearly so.
  limbs.forEach(l=>{const t=l.pts.at(-1); l.leg=t[1]>b.y1-(b.y1-b.y0)*.08&&t[1]-l.pts[0][1]>arc(l.pts)*.3&&l.pts[0][1]>mid-(b.y1-b.y0)*.3;});
  limbs.sort((a,c)=>(c.leg-a.leg)||a.pts[0][0]-c.pts[0][0]);
  const legs=limbs.filter(l=>l.leg);
  legs.forEach(l=>{let k=12; while(k>7&&Math.abs(l.pts[k][1]-l.pts[k-1][1])<.45*Math.abs(l.pts[k][0]-l.pts[k-1][0])) k--; if(k<12) l.pts=resample(l.pts.slice(0,k+1),13);});
  // Legs drawn close to the same length are meant to stand on the same floor.
  if(legs.length>1){const f=Math.max(...legs.map(l=>l.pts.at(-1)[1])); legs.forEach(l=>{const g=f-l.pts.at(-1)[1],L=arc(l.pts); if(g>0&&g<L*.35) l.pts=l.pts.map((p,i)=>[p[0],p[1]+g*(i/12)]);});}
  return {poly,limbs:limbs.slice(0,10),marks,box:b,color:s[bi].color};
}

export function build(d,{lost=[]}={}){
  const all=[...d.poly,...d.limbs.flatMap(l=>l.pts)],xs=all.map(p=>p[0]),ys=all.map(p=>p[1]);
  const size=Math.max(Math.max(...xs)-Math.min(...xs),(Math.max(...ys)-Math.min(...ys))),S=1/size;
  const cx=(d.box.x0+d.box.x1)/2,cy=(d.box.y0+d.box.y1)/2,m=p=>[(p[0]-cx)*S,-(p[1]-cy)*S];
  const poly=d.poly.map(m),W=(d.box.x1-d.box.x0)*S,H=(d.box.y1-d.box.y0)*S,D=Math.max(.16,Math.min(.42,.72*Math.min(W,H)));
  // Fill the body with overlapping ellipsoids cut along its long side.
  const n=5,blobs=[],along=W>=H?0:1,lo=along?-H/2:-W/2,L=along?H:W;
  for(let i=0;i<n;i++){const u=lo+L*(i+.5)/n,hit=[];
    for(let j=0;j<poly.length;j++){const a=poly[j],b=poly[(j+1)%poly.length]; if((a[along]>u)!==(b[along]>u)) hit.push(a[1-along]+(b[1-along]-a[1-along])*(u-a[along])/(b[along]-a[along]));}
    if(hit.length<2) continue; const h0=Math.min(...hit),h1=Math.max(...hit),r=Math.max(.02,(h1-h0)/2),c=(h0+h1)/2,t=L/n*.72;
    blobs.push(along?{x:c,z:u,sx:r,sz:t,sy:Math.min(D/2,r*1.1)}:{x:u,z:c,sx:t,sz:r,sy:Math.min(D/2,r*1.1)});}
  const legLen=Math.max(.12,...d.limbs.filter(l=>l.leg).map(l=>arc(l.pts)*S));
  const parts=[];
  d.limbs.forEach((l,i)=>{const p=l.pts.map(m),r=Math.max(.016,Math.min(.034,arc(l.pts)*S*.11));
    const sides=l.leg?[1,-1]:[0];
    sides.forEach(side=>{const id=`${l.leg?'leg':'limb'}${i}${side>0?'L':side<0?'R':''}`; if(lost.includes(id)) return;
      parts.push({id,limb:i,side,leg:l.leg,p,r:l.leg?r:r*.8,y:side*(D/2*.82+r*.5),color:l.color});});});
  const low=Math.min(...parts.flatMap(a=>[a.p[12][1]-(a.leg&&d.limbs.filter(l=>l.leg).length===1?.018:a.r*1.25),a.p[6][1]-a.r]),...blobs.map(b=>b.z-b.sz)),f=x=>x.toFixed(4);
  const bendy=!parts.some(a=>a.leg)&&W>=H&&blobs.length===5,at=bendy?[0,1,2,3].map(i=>(blobs[i].x+blobs[i+1].x)/2):[];
  const joints=[],hung=['','','','','']; let acts='';
  const pairs=new Set(parts.filter(a=>a.leg).map(a=>a.limb)).size, shoe=pairs===1?{x:Math.max(.075,legLen*.26,(H/2+legLen)*.17),y:.055,z:.018}:null,stiff=pairs===1?2.4:1;
  parts.forEach(a=>{if(a.leg) a.shoe=shoe;});
  const vol=blobs.reduce((s,b)=>s+b.sx*b.sy*b.sz,0),com=blobs.reduce((s,b)=>s+b.x*b.sx*b.sy*b.sz,0)/vol;
  parts.forEach(a=>{if(a.shoe) a.shoe={...a.shoe,dx:Math.max(-legLen*.4,Math.min(legLen*.4,com-a.p[12][0]))};});
  const mass=blobs.reduce((s,b)=>s+4/3*Math.PI*b.sx*b.sy*b.sz*300,0)+parts.reduce((s,a)=>s+arc(a.p)*Math.PI*a.r*a.r*600,0);
  const T=Math.max(1.2,mass*9.81*legLen*.9);
  for(const a of parts){const [h,k,t]=[a.p[0],a.p[6],a.p[12]],c=a.leg?1:.35,seg=bendy?at.filter(x=>h[0]>x).length:2,ox=seg<2?at[seg]:seg>2?at[seg-1]:0; a.seg=seg;
    const g=`type="capsule" size="${f(a.r)}" density="600"`;
    hung[seg]+=`<body name="${a.id}a" pos="${f(h[0]-ox)} ${f(a.y)} ${f(h[1])}"><joint name="${a.id}h" axis="0 1 0" range="-1.1 1.1" damping="${f(T*.035*c)}" armature="${f(T*.0012)}"/>
<geom ${g} fromto="0 0 0 ${f(k[0]-h[0])} 0 ${f(k[1]-h[1])}"/><body name="${a.id}b" pos="${f(k[0]-h[0])} 0 ${f(k[1]-h[1])}"><joint name="${a.id}k" axis="0 1 0" range="-1.2 1.2" damping="${f(T*.03*c)}" armature="${f(T*.001)}"/>
<geom ${g} fromto="0 0 0 ${f(t[0]-k[0])} 0 ${f(t[1]-k[1])}"/>${a.shoe?`<geom type="box" size="${f(a.shoe.x)} ${f(a.shoe.y)} ${f(a.shoe.z)}" pos="${f(t[0]-k[0]+a.shoe.dx)} 0 ${f(t[1]-k[1])}" friction="1.2 .02 .001" density="900"/>`:a.leg?`<geom type="sphere" size="${f(a.r*1.25)}" pos="${f(t[0]-k[0])} 0 ${f(t[1]-k[1])}" friction="1.3 .02 .001" density="600"/>`:''}</body></body>`;
    for(const j of ['h','k']){acts+=`<position joint="${a.id}${j}" kp="${f(T*2.2*c*stiff)}" forcerange="${f(-T*c*stiff)} ${f(T*c*stiff)}"/>`; joints.push({part:a.id,limb:a.limb,side:a.side,kind:j,leg:a.leg});}}
  const blob=(b,dx=0)=>`<geom type="ellipsoid" size="${f(b.sx)} ${f(b.sy)} ${f(b.sz)}" pos="${f(b.x-dx)} 0 ${f(b.z)}" density="300" friction="${bendy?'1.1':'.7'} .02 .001"${bendy?' priority="1"':''}/>`;
  let trunk=blobs.map(b=>blob(b)).join(''); const bends=[];
  if(bendy){ // five segments in a row, joined by four hinges, built outward from the middle one
    const F=Math.max(1,mass*9.81*W*.8),seg=(i,from)=>{const j=i<2?i:i-1,x=at[j],next=i===1?0:i===3?4:-1;
      return `<body name="seg${i}" pos="${f(x-from)} 0 0"><joint name="bend${j}h" axis="0 1 0" range="-1 1" damping="${f(F*.02)}" armature="${f(F*.0012)}"/>${blob(blobs[i],x)}${hung[i]}${next<0?'':seg(next,x)}</body>`;};
    trunk=blob(blobs[2])+seg(1,0)+seg(3,0);
    at.forEach((x,j)=>{acts+=`<position joint="bend${j}h" kp="${f(F*2)}" forcerange="${f(-F)} ${f(F)}"/>`; joints.push({part:`bend${j}`,limb:`bend${j}`,side:0,kind:'h',leg:true,bend:true}); bends.push(x);});
  }
  const xml=`<mujoco><option timestep="0.005" integrator="implicitfast" iterations="6" ls_iterations="8"/><default><geom friction="1 .02 .001" condim="3" contype="1" conaffinity="2" solref=".01 1"/></default>
<worldbody><geom type="plane" size="0 0 1" contype="2" conaffinity="1"/><body name="body" pos="0 0 ${f(-low+.004)}"><freejoint/>${trunk}${hung[2]}</body></worldbody><actuator>${acts}</actuator></mujoco>`;
  return {xml,bends,parts,joints,blobs,poly,D,W,H,S,cx,cy,mass,legLen,rest:-low+.004};
}
