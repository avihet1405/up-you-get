import load from '@mujoco/mujoco'; import {Sim} from './learn.js';
let mj,sim; const ready=load({locateFile:f=>new URL(f,self.location.href).href}).then(m=>mj=m);
onmessage=async e=>{await ready; const q=e.data;
  if(q.robot){sim?.free(); sim=new Sim(mj,q.robot); return;}
  const out=q.ws.map(w=>{const rec=[],r=sim.run(w,q.secs,rec); const n=rec[0].length,buf=new Float32Array(n*rec.length); rec.forEach((f,i)=>buf.set(f,i*n)); return {...r,rec:buf,nq:n};});
  postMessage({id:q.id,out},out.map(o=>o.rec.buffer));};
postMessage({up:1});
