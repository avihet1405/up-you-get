// Pull each leg off in turn: does the old gait suffer, and does practice bring it back?
import load from '@mujoco/mujoco'; import {parse,build} from '../src/creature.js'; import {Sim,start,sample,update,rng} from '../src/learn.js'; import {ideas} from '../src/ideas.js';
const mj=await load(); const learn=(r,d,G)=>{const sim=new Sim(mj,r),R=rng(3); let b; for(let g=0;g<G;g++){const e=update(d,Array.from({length:48},()=>sim.run(sample(d,R))),8); if(!b||e.score>b.score) b=e;} sim.free(); return b;};
for(const i of [0,2,4]){const d=parse(ideas[i]),r=build(d),a=learn(r,start(r.joints),50),p=r.parts.filter(p=>p.leg).at(-1),r2=build(d,{lost:[p.id]}),s=new Sim(mj,r2),hurt=s.run(a.w); s.free();
 const z=start(r2.joints),b=learn(r2,{mean:Float64Array.from(a.w),std:z.std.map(v=>v*.7)},50); console.log(`idea${i} whole ${a.x.toFixed(2)}m | lost ${p.id}: ${hurt.x.toFixed(2)}m${hurt.fell?' fell':''} | after practice ${b.x.toFixed(2)}m${b.fell?' fell':''}`);}
