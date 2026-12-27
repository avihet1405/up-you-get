import load from '@mujoco/mujoco'; import {parse,build} from '../src/creature.js'; import {Sim,start,sample,update,rng} from '../src/learn.js'; import {shapes} from './shapes.mjs'; import {ideas} from '../src/ideas.js'; ideas.forEach((d,i)=>shapes['idea'+i]=d);
const mj=await load(),only=process.argv[2],G=+(process.argv[3]||40);
for(const [k,s] of Object.entries(shapes)){ if(only&&only!=='all'&&k!==only) continue;
  const d=parse(s); if(d.error){console.log(k,d);continue;} const r=build(d),sim=new Sim(mj,r),dist=start(r.joints),R=rng(7); let log=[],t=performance.now(),best;
  for(let g=0;g<G;g++){const runs=[]; for(let i=0;i<48;i++) runs.push(sim.run(sample(dist,R))); const e=update(dist,runs,8); if(!best||e.score>best.score) best=e; if(g%8===0||g===G-1) log.push(`${g}:${e.x.toFixed(1)}${e.fell?'F':''}`);}
  const dt=(performance.now()-t)/1000; console.log(k.padEnd(8),`limbs ${d.limbs.map(l=>l.leg?'leg':'limb')} mass ${r.mass.toFixed(1)}kg`,log.join(' '),`best ${best.x.toFixed(2)}m/5s fell=${best.fell}`,`${(G*48/dt).toFixed(0)} tries/s`); sim.free();}
