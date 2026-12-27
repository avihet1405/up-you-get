// Every edge of the puffed-up body must be shared by two triangles once matching points are joined.
import {parse,build} from '../src/creature.js'; import {puff} from '../src/mesh.js'; import {ideas} from '../src/ideas.js'; import {shapes} from './shapes.mjs';
let bad=0; for(const [n,s] of [...ideas.map((d,i)=>['idea'+i,d]),...Object.entries(shapes)]){const r=build(parse(s)),g=puff(r.poly,r.D,()=>[0,0]),P=g.attributes.position,I=g.index.array,k=i=>[P.getX(i),P.getY(i),P.getZ(i)].map(v=>Math.round(v*1e5)).join(),E=new Map();
 for(let i=0;i<I.length;i+=3){const t=[k(I[i]),k(I[i+1]),k(I[i+2])]; if(new Set(t).size<3) continue; for(let j=0;j<3;j++){const e=[t[j],t[(j+1)%3]].sort().join('|');E.set(e,(E.get(e)??0)+1);}}
 const open=[...E.values()].filter(c=>c===1).length; bad+=open; console.log(n,'open edges',open,'triangles',I.length/3);} process.exit(bad?1:0);
