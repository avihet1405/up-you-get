// The brain: one rhythm, and for every drawn limb an offset, a swing and a timing per joint, a left/right delay, and two reflexes.
// The learner: cross-entropy method. Try many, keep the best few, try near those.
export const PER=9;
export function layout(joints){const ids=[...new Set(joints.map(j=>j.limb))]; return {ids,n:1+ids.length*PER};}
export function start(joints){const {ids,n}=layout(joints),mean=new Float64Array(n),std=new Float64Array(n);
  mean[0]=1.7; std[0]=.45;
  ids.forEach((id,i)=>{const o=1+i*PER,leg=joints.find(j=>j.limb===id).leg;
    [[leg?Math.PI:0,1.2],[0,.25],[leg?.4:.2,.25],[0,1.8],[0,.3],[leg?.4:.2,.25],[1,1.8],[0,.35],[0,.35]].forEach(([m,s],k)=>{mean[o+k]=m;std[o+k]=s;});});
  return {mean,std};}
export function drive(w,joints,ids,t,pitch,roll,ctrl){const ramp=Math.min(1,t/.35),ph=2*Math.PI*Math.max(.5,Math.min(3.2,w[0]))*t;
  for(let j=0;j<joints.length;j++){const J=joints[j],o=1+ids.indexOf(J.limb)*PER,k=J.kind==='h'?1:4,lr=J.side<0?w[o]:0;
    ctrl[j]=Math.max(-1.1,Math.min(1.1,ramp*(w[o+k]+w[o+k+1]*Math.sin(ph+w[o+k+2]+lr)+(J.kind==='h'?w[o+7]*pitch+w[o+8]*roll*(J.side||0):0))));}}
export function sample(d,rand){const g=()=>Math.sqrt(-2*Math.log(1-rand()))*Math.cos(2*Math.PI*rand()); return d.mean.map((m,i)=>m+d.std[i]*g());}
export function update(d,runs,keep){const e=[...runs].sort((a,b)=>b.score-a.score).slice(0,keep);
  for(let i=0;i<d.mean.length;i++){const m=e.reduce((s,r)=>s+r.w[i],0)/keep,v=Math.sqrt(e.reduce((s,r)=>s+(r.w[i]-m)**2,0)/keep);
    d.mean[i]=.2*d.mean[i]+.8*m; d.std[i]=.25*d.std[i]+.75*v+.012;} return e[0];}
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}

export class Sim{
  constructor(mj,robot){this.mj=mj;this.r=robot;this.m=mj.MjModel.from_xml_string(robot.xml);this.d=new mj.MjData(this.m);this.ids=layout(robot.joints).ids;
    this.worm=robot.bends.length>0; this.tilt=this.worm?1.25:.85; this.low=this.worm?0:robot.rest*.6; if(this.worm) this.was=new Float64Array(this.m.nbody);}
  reset(){this.mj.mj_resetData(this.m,this.d);}
  step(w){const q=this.d.qpos,[a,b,c,e]=[q[3],q[4],q[5],q[6]];
    const pitch=Math.asin(Math.max(-1,Math.min(1,2*(a*c-e*b)))),roll=Math.atan2(2*(a*b+c*e),1-2*(b*b+c*c)); this.pitch=pitch;this.roll=roll;
    drive(w,this.r.joints,this.ids,this.d.time,pitch,roll,this.d.ctrl); if(this.worm) this.scales(); this.mj.mj_step(this.m,this.d);}
  // A legless body has scales on its belly: they slide forward easily and catch when pushed back.
  scales(){const x=this.d.xipos,b=this.m.geom_bodyid,f=this.m.geom_friction; for(let g=1;g<b.length;g++) f[g*3]=x[b[g]*3]<this.was[b[g]]-1e-6?1.5:.3; for(let i=0;i<this.was.length;i++) this.was[i]=x[i*3];}
  get down(){return Math.abs(this.roll)>1.15||Math.abs(this.pitch)>this.tilt+.1||this.d.qpos[2]<this.low;}
  // Distance walked, minus leaning, bobbing, drifting sideways and wasted effort. Falling over ends the try.
  run(w,secs=5,rec=null){this.reset(); const N=secs*200|0,up0=this.r.rest; let lean=0,bob=0,work=0,alive=N;
    for(let i=0;i<N;i++){this.step(w); const q=this.d.qpos;
      if(rec&&i%4===0) rec.push(Float32Array.from(q));
      if(i%10===0){lean+=Math.abs(this.pitch)+Math.abs(this.roll); bob+=Math.max(0,1-q[2]/up0); if(!isFinite(q[0])||Math.abs(q[0])>40) return {w,score:-9,x:0};
        const v=this.d.qvel; for(let j=6;j<v.length;j++) work+=Math.abs(v[j]);}
      if(Math.abs(this.roll)>1.15||Math.abs(this.pitch)>this.tilt||q[2]<this.low){alive=i;break;}}
    const k=N/10,q=this.d.qpos,x=q[0],fell=alive<N;
    return {w,x,y:q[1],fell,score:x-.5*Math.abs(q[1])-(this.worm?.03:.5)*lean/k-(this.worm?0:.6)*bob/k-(this.worm?.0005:.006)*work/k/Math.max(1,this.r.joints.length)-(fell?3*(1-alive/N)+1:0)};}
  free(){this.d.delete();this.m.delete();}
}
