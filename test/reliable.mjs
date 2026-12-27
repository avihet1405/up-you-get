// How often does a creature pass the 20-second exam? node test/reliable.mjs <drawing> <seed> [extra]
import load from '@mujoco/mujoco'; import {parse,build} from '../src/creature.js'; import {Sim,start,sample,update,rng} from '../src/learn.js'; import {ideas} from '../src/ideas.js';
const [,,n,seed,extra='0']=process.argv,mj=await load(),R=rng(+seed*101+5);
function learn(r,d,extra){const sim=new Sim(mj,r); let fin=[],b,ex,rounds=0; const go=(G,secs)=>{b=null;for(let g=0;g<G;g++){const runs=Array.from({length:48},(_,i)=>sim.run(i===0&&b?b.w:sample(d,R),secs(g))),e=update(d,runs,8);if(!b||secs(g)!==b.s||e.score>b.score)b={...e,s:secs(g)};if(secs(g)>5)fin.push(...runs.sort((a,b)=>b.score-a.score).slice(0,3).map(r=>r.w));rounds++;}
  ex=[b.w,...fin.slice(-79)].map(w=>sim.run(w,20)).sort((a,b)=>a.fell-b.fell||b.score-a.score)[0];};
  go(90,g=>g<50?5:8); for(let k=0;k<extra&&ex.fell;k++){d={mean:Float64Array.from(ex.w),std:start(r.joints).std.map(v=>v*.35)};fin=[];go(35,()=>12);} sim.free(); return {...ex,rounds};}
const d=parse(ideas[+n]),r=build(d),a=learn(r,start(r.joints),+extra),id=r.parts.filter(p=>p.leg).at(-1).id,r2=build(d,{lost:[id]}),b=learn(r2,{mean:Float64Array.from(a.w),std:start(r2.joints).std.map(v=>v*.7)},+extra);
console.log(`idea${n} seed${seed} extra${extra} | whole ${a.x.toFixed(1)}m ${a.fell?'FELL':'ok'} r${a.rounds} | minus ${id} ${b.x.toFixed(1)}m ${b.fell?'FELL':'ok'} r${b.rounds}`);
