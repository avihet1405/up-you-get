import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import load from '@mujoco/mujoco';
import {parse,build,arc} from './creature.js';
import {Sim,start,sample,update,rng} from './learn.js';
import {puff,tube} from './mesh.js';
import {ideas} from './ideas.js';

const $=q=>document.querySelector(q),INK=['#2b2a33','#e4572e','#f2a71b','#4a9d5b','#2e7dd1','#8b5fbf','#e58fb1'];
const LANES=matchMedia('(max-width:700px)').matches?11:19, POP=48, KEEP=8, ROUNDS=90;
const mjReady=load({locateFile:f=>new URL(f,import.meta.url).href}); let mj;

/* ---------- the drawing sheet ---------- */
const pad=$('#pad'),pc=pad.getContext('2d'); let strokes=[],ink=INK[1],live=null;
function fit(){const r=1200/760,w=Math.min(innerWidth-28,(innerHeight-300)*r,900);pad.style.width=w+'px';pad.style.height=w/r+'px';}
function crayon(c,p,color,w,wax=.35){c.strokeStyle=color;c.lineCap=c.lineJoin='round';c.lineWidth=w;c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke();
  c.save();c.globalAlpha=wax;c.lineWidth=w*.35;c.strokeStyle='#fff';c.setLineDash([2,7,5,9]);c.stroke();c.restore();}
function wash(c,p,color){c.save();c.globalAlpha=.32;c.fillStyle=color;c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.fill();c.restore();}
function drawPad(){pc.clearRect(0,0,1200,760);pc.strokeStyle='#dbe8f3';pc.lineWidth=2;for(let y=70;y<760;y+=46){pc.beginPath();pc.moveTo(0,y);pc.lineTo(1200,y);pc.stroke();}
  pc.strokeStyle='#f0b7ae';pc.beginPath();pc.moveTo(90,0);pc.lineTo(90,760);pc.stroke();
  const all=live?[...strokes,live]:strokes,d=parse(strokes); if(d.poly) wash(pc,d.poly,d.color); all.forEach(s=>crayon(pc,s.pts,s.color,11));
  if(!all.length){pc.fillStyle='#9a96a3';pc.font='500 34px ui-rounded,"Trebuchet MS",sans-serif';pc.textAlign='center';pc.fillText('1. a round body   2. some legs   3. an eye',600,390);}
  $('#undo').disabled=$('#clear').disabled=!strokes.length;}
const at=e=>{const r=pad.getBoundingClientRect();return[+((e.clientX-r.left)*1200/r.width).toFixed(1),+((e.clientY-r.top)*760/r.height).toFixed(1)];};
pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);live={pts:[at(e)],color:ink};$('#err').textContent='';};
pad.onpointermove=e=>{if(!live)return;for(const q of e.getCoalescedEvents?.()??[e]){const p=at(q),l=live.pts.at(-1);if(Math.hypot(p[0]-l[0],p[1]-l[1])>4)live.pts.push(p);}drawPad();};
pad.onpointerup=pad.onpointercancel=()=>{if(!live)return;if(live.pts.length<3){const [x,y]=live.pts[0];live.pts=Array.from({length:13},(_,i)=>[x+7*Math.cos(i/12*6.283),y+7*Math.sin(i/12*6.283)]);}
  // Close a body that was nearly closed.
  const p=live.pts,g=Math.hypot(p[0][0]-p.at(-1)[0],p[0][1]-p.at(-1)[1]);if(p.length>8&&g<arc(p)*.2)p.push([...p[0]]);strokes.push(live);live=null;drawPad();};
INK.forEach((c,i)=>{const b=document.createElement('button');b.className='dot';b.style.background=c;b.setAttribute('aria-label',['Black','Red','Yellow','Green','Blue','Purple','Pink'][i]);b.setAttribute('aria-pressed',c===ink);
  b.onclick=()=>{ink=c;document.querySelectorAll('.dot').forEach(d=>d.setAttribute('aria-pressed',d===b));};$('#inks').append(b);});
$('#undo').onclick=()=>{strokes.pop();drawPad();};$('#clear').onclick=()=>{strokes=[];drawPad();};
let pick=0;$('#idea').onclick=()=>{strokes=structuredClone(ideas[pick++%ideas.length]);$('#err').textContent='';drawPad();};

/* ---------- the paper world ---------- */
const R=new T.WebGLRenderer({canvas:$('#gl'),antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.NoToneMapping;
const S=new T.Scene();S.background=new T.Color('#fbf7ec');S.fog=new T.Fog('#fbf7ec',9,24);
const cam=new T.PerspectiveCamera(38,1,.05,60);cam.up.set(0,0,1);const orb=new OrbitControls(cam,$('#gl'));orb.enableDamping=true;orb.enablePan=false;orb.minDistance=1.4;orb.maxDistance=12;orb.maxPolarAngle=1.52;
S.add(new T.HemisphereLight('#ffffff','#ead9bd',1.75));const sun=new T.DirectionalLight('#fff6e6',1.75);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.5,far:22});sun.shadow.normalBias=.02;sun.shadow.radius=5;S.add(sun,sun.target);
function paperTex(){const c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d');g.fillStyle='#fbf7ec';g.fillRect(0,0,1024,1024);
  g.strokeStyle='#c9deee';g.lineWidth=3;for(let i=0;i<=4;i++){const v=i*256;g.beginPath();g.moveTo(v,0);g.lineTo(v,1024);g.moveTo(0,v);g.lineTo(1024,v);g.stroke();}
  g.globalAlpha=.05;for(let i=0;i<5000;i++){g.fillStyle=i%2?'#a08050':'#fff';g.fillRect(Math.random()*1024,Math.random()*1024,2,1+Math.random()*3);}
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(60,60);t.anisotropy=8;t.colorSpace=T.SRGBColorSpace;return t;}
const floor=new T.Mesh(new T.PlaneGeometry(60,60),new T.MeshBasicMaterial({map:paperTex()}));S.add(floor);const shade=new T.Mesh(new T.PlaneGeometry(60,60),new T.ShadowMaterial({color:'#5b4630',opacity:.26}));shade.position.z=.004;shade.receiveShadow=true;S.add(shade);
function label(txt,color='#2b2a33'){const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');g.fillStyle=color;g.font='700 84px ui-rounded,"Arial Rounded MT Bold","Trebuchet MS",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,128,64);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;
  return new T.Mesh(new T.PlaneGeometry(.7,.35),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));}
const marks=new T.Group();S.add(marks);
for(let i=0;i<=20;i++){const l=new T.Mesh(new T.PlaneGeometry(i?.014:.05,16),new T.MeshBasicMaterial({color:i?'#8fb6d6':'#e4572e',transparent:true,opacity:i?.8:1}));l.position.set(i,0,.002);marks.add(l);
  const t=label(i?i+' m':'Start',i?'#5d89ad':'#e4572e');t.position.set(i+(i?.34:.45),-1.25,.003);marks.add(t);}

/* ---------- one creature: meshes that follow the physics bodies ---------- */
let D,robot,kit,champ,ghosts=[],sim,shadowSim,best=null,dist=null,lost=[],hist=[],mode='draw',token=0;
function skin(d){const c=document.createElement('canvas'),b=d.box,m=16,k=Math.min(3,1000/Math.max(b.x1-b.x0,b.y1-b.y0));c.width=(b.x1-b.x0+2*m)*k;c.height=(b.y1-b.y0+2*m)*k;const g=c.getContext('2d');g.scale(k,k);g.translate(m-b.x0,m-b.y0);
  g.fillStyle='#fffdf6';g.fillRect(b.x0-m,b.y0-m,5e3,5e3);wash(g,d.poly,d.color);g.save();g.beginPath();d.poly.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.clip();g.lineCap='round';g.strokeStyle=d.color;const w=b.x1-b.x0,h=b.y1-b.y0;for(let i=0;i<(w+h)/3.2;i++){g.globalAlpha=.1+Math.random()*.2;g.lineWidth=3+Math.random()*6;const x=b.x0-h*.6+(w+h*1.2)*Math.random(),y=b.y0+h*Math.random(),L=50+Math.random()*90;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+L*.4,y-L*.3+Math.random()*10,x+L*.75,y-L*.75);g.stroke();}g.restore();
  crayon(g,[...d.poly,d.poly[0]],d.color,14,.12);d.marks.forEach(s=>{if(!s.eye)crayon(g,s.pts,s.color,10,.15);});const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
  return{t,uv:(x,y)=>[(x/robot.S+robot.cx-b.x0+m)/(c.width/k),1-(-y/robot.S+robot.cy-b.y0+m)/(c.height/k)]};}
function findEyes(d){d.marks.forEach(s=>{const x=s.pts.map(p=>p[0]),y=s.pts.map(p=>p[1]),w=Math.max(...x)-Math.min(...x),h=Math.max(...y)-Math.min(...y);s.eye=!s.loose&&Math.max(w,h)<Math.max(d.box.x1-d.box.x0,d.box.y1-d.box.y0)*.22&&w<h*2.2&&h<w*2.2;if(s.eye)s.at=[(Math.max(...x)+Math.min(...x))/2,(Math.max(...y)+Math.min(...y))/2,Math.max(w,h)/2];});
  // The eye is the round mark nearest the top front. One beside it can be the other eye. The rest are spots.
  const e=d.marks.filter(s=>s.eye).sort((a,b)=>(b.at[0]-b.at[1])-(a.at[0]-a.at[1]));e.slice(1).forEach(s=>{if(Math.hypot(s.at[0]-e[0].at[0],s.at[1]-e[0].at[1])>4.5*Math.max(s.at[2],e[0].at[2]))s.eye=false;});}
const brass=new T.MeshStandardMaterial({color:'#d9a441',metalness:.55,roughness:.35}),white=new T.MeshStandardMaterial({color:'#fff',roughness:.25}),black=new T.MeshStandardMaterial({color:'#1d1c24',roughness:.15});
// A kit is a list of {body, geo, mat}: which physics body each piece rides on.
function makeKit(){const items=[],sk=skin(D),names=['body'];const add=(name,geo,mat,extra={})=>{let i=names.indexOf(name);if(i<0)i=names.push(name)-1;items.push({b:i,geo,mat,...extra});};
  const paper=new T.MeshStandardMaterial({map:sk.t,roughness:.85}),g=puff(robot.poly,robot.D,sk.uv),bends=robot.bends;
  if(bends.length){const P=g.attributes.position,I=g.index.array,bin=[[],[],[],[],[]];for(let i=0;i<I.length;i+=3){const x=(P.getX(I[i])+P.getX(I[i+1])+P.getX(I[i+2]))/3;bin[bends.filter(b=>x>b).length].push(I[i],I[i+1],I[i+2]);}
    bin.forEach((ix,s)=>{const q=g.clone();q.setIndex(ix);const ox=s<2?bends[s]:s>2?bends[s-1]:0;q.translate(-ox,0,0);add(s===2?'body':'seg'+s,q,paper);
      if(s<4){const cap=new T.SphereGeometry(1,18,12),b0=robot.blobs[s],b1=robot.blobs[s+1],h=Math.min(b0.sz,b1.sz)*.93;cap.scale(h*.8,Math.min(b0.sy,b1.sy)*.93,h);cap.translate(bends[s]-ox,0,(b0.z+b1.z)/2);add(s===2?'body':'seg'+s,cap,new T.MeshStandardMaterial({color:new T.Color(D.color).lerp(new T.Color('#fff'),.5),roughness:.85}));}});
  }else add('body',g,paper);
  for(const a of robot.parts){const col=new T.MeshStandardMaterial({color:new T.Color(a.color).lerp(new T.Color('#fff'),.04),roughness:.8}),r=a.r;
    add(a.id+'a',tube(a.p.slice(0,7),r*1.12,r,a.p[0]),col,{limb:a.id});add(a.id+'b',tube(a.p.slice(6),r,r*(a.leg?1:.55),a.p[6]),col,{limb:a.id});
    const ball=(n,k)=>add(n,new T.SphereGeometry(r*k,14,10),col,{limb:a.id});ball(a.id+'a',1.12);ball(a.id+'b',1.02);
    const side=a.side||1;for(const [n,k] of [[a.id+'a',1],[a.id+'b',.8]]){for(const s of a.side?[side]:[1,-1]){const p=new T.SphereGeometry(r*.85*k,14,8);p.scale(1,.42,1);p.translate(0,s*r*1.02,0);add(n,p,brass,{limb:a.id});}}
    const tip=[a.p[12][0]-a.p[6][0],a.p[12][1]-a.p[6][1]];
    if(a.shoe){const s=new T.SphereGeometry(1,20,14);s.scale(a.shoe.x*1.08,a.shoe.y*1.05,.05);const P=s.attributes.position;for(let i=0;i<P.count;i++)if(P.getZ(i)<-a.shoe.z)P.setZ(i,-a.shoe.z);s.computeVertexNormals();s.translate(tip[0]+a.shoe.dx,0,tip[1]);add(a.id+'b',s,col,{limb:a.id});}
    else{const s=new T.SphereGeometry(r*(a.leg?1.25:.6),14,10);s.translate(tip[0],0,tip[1]);add(a.id+'b',s,col,{limb:a.id});}}
  // Eyes where they were drawn, on both sides. If none were drawn it still gets a pair.
  let eyes=D.marks.filter(m=>m.eye).map(m=>[(m.at[0]-robot.cx)*robot.S,-(m.at[1]-robot.cy)*robot.S,Math.max(.022,Math.min(.05,m.at[2]*robot.S))]);if(!eyes.length)eyes=[[robot.W*.3,robot.H*.18,.034]];
  const P=g.attributes.position;for(const [x,z,r] of eyes)for(const s of [1,-1]){let y=robot.D*.3,bd=1e9;for(let i=0;i<P.count;i++){if(P.getY(i)*s<=0)continue;const d=(P.getX(i)-x)**2+(P.getZ(i)-z)**2;if(d<bd){bd=d;y=Math.abs(P.getY(i));}}
    const seg=bends.length?bends.filter(b=>x>b).length:2,ox=seg<2?bends[seg]:seg>2?bends[seg-1]:0,n=seg===2?'body':'seg'+seg,w=new T.SphereGeometry(r,18,14);w.scale(1,.6,1);w.translate(x-ox,s*y,z);add(n,w,white);const p=new T.SphereGeometry(r*.55,14,10);p.scale(1,.6,1);p.translate(x-ox+r*.3,s*(y+r*.36),z);add(n,p,black);}
  return{items,names};}
function bodyIds(k,m){return k.names.map(n=>mj.mj_name2id(m,1,n));}
function makeGroup(k){const g=new T.Group();k.items.forEach(it=>{const m=new T.Mesh(it.geo,it.mat);m.castShadow=m.receiveShadow=true;m.userData=it;m.matrixAutoUpdate=false;g.add(m);});g.children.forEach(c=>c.frustumCulled=false);return g;}
const M=new T.Matrix4(),Q=new T.Quaternion(),V=new T.Vector3(),ONE=new T.Vector3(1,1,1);
function bodyMat(d,b,dy=0,dx=0){const p=d.xpos,q=d.xquat;return M.compose(V.set(p[b*3]+dx,p[b*3+1]+dy,p[b*3+2]),Q.set(q[b*4+1],q[b*4+2],q[b*4+3],q[b*4]),ONE);}
function pose(g,d,ids,squash=1){g.children.forEach(m=>{m.matrix.copy(bodyMat(d,ids[m.userData.b]));if(squash<1){m.matrix.elements[1]*=squash;m.matrix.elements[5]*=squash;m.matrix.elements[9]*=squash;m.matrix.elements[13]*=squash;}m.matrixWorldNeedsUpdate=true;});}

/* ---------- workers and learning ---------- */
const NW=Math.max(1,Math.min(8,(navigator.hardwareConcurrency||4)-1)),W=Array.from({length:NW},()=>new Worker(new URL('worker.js',import.meta.url),{type:'module'}));let job=0;const wait=new Map();
W.forEach(w=>w.onmessage=e=>{if(e.data.id!==undefined){wait.get(e.data.id)?.(e.data.out);wait.delete(e.data.id);}});
async function tryAll(ws,secs){const n=Math.ceil(ws.length/NW);const r=await Promise.all(W.map((w,i)=>{const part=ws.slice(i*n,(i+1)*n);if(!part.length)return[];return new Promise(ok=>{const id=job++;wait.set(id,ok);w.postMessage({id,ws:part,secs});});}));return r.flat();}
async function practise(from){const me=++token,rand=rng(Date.now()&0xffff);W.forEach(w=>w.postMessage({robot:robot}));dist=from??start(robot.joints);best=null;tries=0;hist=[];const rounds=[],finals=[];let shown=-1;mode='learn';buttons();
  const train=(async()=>{for(let g=0;g<ROUNDS&&me===token;g++){const secs=g<50?5:8;if(g===50&&best)best.score=-1e9;const runs=await tryAll(Array.from({length:POP},(_,i)=>i===0&&best?best.w:sample(dist,rand)),secs);if(me!==token)return;tries+=POP;const e=update(dist,runs,KEEP);if(!best||e.score>best.score)best=e;
      if(g>=50)finals.push(...runs.sort((a,b)=>b.score-a.score).slice(0,3).map(r=>r.w));hist.push(Math.max(0,best.x/(secs/5)));rounds.push({g,runs:[...runs].sort((a,b)=>b.score-a.score).slice(0,LANES)});if(rounds.length>1&&shown<rounds.length-2)rounds[rounds.length-2]=null;graph();}
    // Final exam: the best of the late rounds walk for 20 seconds. Staying up counts first, then distance.
    const exam=async()=>{const ex=await tryAll([best.w,...finals.slice(-79)],20);tries+=80;ex.sort((a,b)=>a.fell-b.fell||b.score-a.score);if(me===token)best=ex[0];};
    say('Last exam: 20 seconds on its feet.');await exam();
    for(let k=0;k<2&&best.fell&&me===token;k++){say('It fell in the exam. Back to practice.',`${tries.toLocaleString()} tries so far.`);finals.length=0;dist={mean:Float64Array.from(best.w),std:start(robot.joints).std.map(v=>v*.35)};let top=null;
      for(let g=0;g<35&&me===token;g++){const runs=await tryAll(Array.from({length:POP},(_,i)=>i===0&&top?top.w:sample(dist,rand)),12);if(me!==token)return;tries+=POP;const e=update(dist,runs,KEEP);if(!top||e.score>top.score)top=e;finals.push(...runs.sort((a,b)=>b.score-a.score).slice(0,3).map(r=>r.w));}
      if(me!==token)return;best=top;await exam();}})();
  // Show whole rounds of tries as they come in: the first one, then the newest each time the floor is free.
  for(let k=0;k<4&&me===token;k++){let r;while(me===token&&!(r=rounds.at(-1)))await tick(60);if(me!==token)return;if(k===0)r=rounds.find(Boolean)??r;
    const near=k===0?(from?'Round 1. Still walking like nothing’s missing.':robot.bends.length?'Round 1. No idea how to move.':'Round 1. No idea what legs are for.'):`Round ${r.g+1}. ${best.x>1.2?'Now we’re getting somewhere.':best.x>.4?'It’s starting to get it.':'Still working it out.'}`;
    say(near,`${((r.g+1)*POP).toLocaleString()} tries so far. The best went ${Math.max(0,r.runs[0].x).toFixed(1)} m.`);await race(r.runs,me,k===0?3.6:4.4);if(k&&r.g>=ROUNDS-1)break;}
  await train;if(me!==token)return;clearGhosts();begin();}
const tick=ms=>new Promise(r=>setTimeout(r,ms));
let play=null;function clearGhosts(){play=null;ghosts.forEach(g=>{S.remove(g);g.dispose();});ghosts=[];}
function race(runs,me,secs){clearGhosts();if(champ)champ.visible=false;const gap=Math.max(.62,robot.D*2.1);
  kit.items.forEach(it=>{const m=new T.InstancedMesh(it.geo,it.mat,runs.length);m.frustumCulled=false;m.castShadow=true;m.receiveShadow=true;m.userData=it;S.add(m);ghosts.push(m);});
  return new Promise(ok=>{play={runs,t:0,secs,ok,lane:i=>((i+1)>>1)*(i%2?-1:1)*gap};if(me!==token)ok();});}
function stepRace(dt){if(!play)return;play.t+=dt;const f=play.t*50,d=shadowSim.d,q=d.qpos;play.runs.forEach((r,i)=>{const n=r.nq,last=r.rec.length/n-1,k=Math.min(last,f|0);for(let j=0;j<n;j++)q[j]=r.rec[k*n+j];mj.mj_kinematics(shadowSim.m,d);const y=play.lane(i);ghosts.forEach(m=>m.setMatrixAt(i,bodyMat(d,shadowIds[m.userData.b],y)));});ghosts.forEach(m=>m.instanceMatrix.needsUpdate=true);
  if(play.t>play.secs){const ok=play.ok;play.ok=()=>{};ok();}}

/* ---------- the finished walker ---------- */
let tries=0,ids,shadowIds,falls=0,down=0,acc=0,home=0;
function begin(){mode='walk';sim.reset();falls=0;down=0;home=0;if(champ){champ.visible=true;pose(champ,sim.d,ids);}
  const v=best.x/20;const worm=robot.bends.length>0,n=tries.toLocaleString();say(best.fell?'It keeps falling over.':v<.05?'It’s doing its best.':worm?'Off it goes!':'Up you get!',best.fell||v<.05?`That was ${n} tries. Some bodies are hard to ${worm?'crawl':'walk'} in.`:worm?`No legs, so it learned to ripple. ${n} tries, and nobody showed it how.`:`It worked this out by itself in ${n} tries. Nobody showed it how.`);buttons();}
function buttons(){const legs=robot.parts.filter(p=>p.leg||p.id.startsWith('limb')).length;$('#pull').disabled=!legs||mode!=='walk'&&mode!=='hurt';$('#pull').textContent=robot.parts.some(p=>p.leg)?'Pull off a leg':'Pull something off';$('#shove').disabled=mode==='learn';$('#more').hidden=mode!=='hurt';$('#acts').classList.toggle('busy',mode==='learn'||mode==='rise');}
function stepWalk(dt){if(!sim||!best)return;acc=Math.min(acc+dt,.05);while(acc>=.005){sim.step(best.w);acc-=.005;}const q=sim.d.qpos;
  if(sim.down)down+=dt;else down=0;if(down>1.3){falls++;down=0;home+=q[0];sim.reset();}
  if(Math.hypot(q[0],q[1])>14){home+=q[0];sim.reset();}pose(champ,sim.d,ids);}
function fresh(){sim?.free();shadowSim?.free();sim=new Sim(mj,robot);shadowSim=new Sim(mj,robot);if(champ)S.remove(champ);kit=makeKit();champ=makeGroup(kit);S.add(champ);ids=bodyIds(kit,sim.m);shadowIds=ids;mj.mj_forward(sim.m,sim.d);pose(champ,sim.d,ids);}
async function wake(){const d=parse(strokes);if(d.error){$('#err').textContent='It needs a body first. Draw one big closed shape.';return;}
  mj=await mjReady;$('#wake').disabled=true;D=d;findEyes(D);lost=[];robot=build(D);fresh();$('#sheet').classList.add('off');$('#hud').classList.add('on');mode='rise';buttons();say('Let’s see what we’ve got.','The brass pins are its motors.');graph();
  cam.position.set(.2,-3.4,.75);orb.target.set(0,0,.4);history.replaceState(null,'','#'+pack(strokes));const me=++token;
  for(let i=0;i<=45;i++){if(me!==token)return;const k=i/45,e=1-Math.pow(1-k,3);pose(champ,sim.d,ids,.03+.97*Math.min(1,e*1.0));await new Promise(requestAnimationFrame);}
  pose(champ,sim.d,ids);await tick(900);$('#wake').disabled=false;if(me===token)practise();}
function pull(){const c=robot.parts.filter(p=>p.leg).length?robot.parts.filter(p=>p.leg):robot.parts;if(!c.length)return;const p=c[c.length-1],ix=robot.joints.map(j=>j.part!==p.id);
  // The piece that came off falls to the floor and stays there.
  champ.children.filter(m=>m.userData.limb===p.id).forEach(m=>{const f=new T.Mesh(m.geometry,m.material);f.matrixAutoUpdate=false;f.matrix.copy(m.matrix);f.castShadow=true;S.add(f);bits.push({m:f,v:0,z:m.matrix.elements[14]});});
  lost.push(p.id);const w=best.w,old=robot.joints;robot=build(D,{lost});const keepIds=[...new Set(old.map(j=>j.limb))],now=[...new Set(robot.joints.map(j=>j.limb))];const nw=new Float64Array(1+now.length*9);nw[0]=w[0];now.forEach((id,i)=>{const k=keepIds.indexOf(id);if(k>=0)for(let j=0;j<9;j++)nw[1+i*9+j]=w[1+k*9+j];});
  best={...best,w:nw};const x=home;fresh();home=x;mode='hurt';down=0;say('Sorry about that.','Its walk was made for the body it had. Same brain, one piece fewer.');buttons();}
const bits=[];function stepBits(dt){bits.forEach(b=>{if(b.z>.03){b.v+=9.8*dt;b.z=Math.max(.03,b.z-b.v*dt);b.m.matrix.elements[14]=b.z;b.m.matrixWorldNeedsUpdate=true;}});}
function sweep(){bits.splice(0).forEach(b=>S.remove(b.m));}

/* ---------- words, graph, buttons ---------- */
function say(a,b=''){const e=$('#say');e.textContent=a;const s=document.createElement('small');s.textContent=b;e.append(s);}
function graph(){const c=$('#graph'),g=c.getContext('2d');g.clearRect(0,0,440,240);if(hist.length<2)return;const top=Math.max(1,...hist)*1.15;g.strokeStyle='#2b2a33';g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(10,20);g.lineTo(10,196);g.lineTo(430,196);g.stroke();
  g.strokeStyle='#e4572e';g.lineWidth=7;g.lineJoin='round';g.beginPath();hist.forEach((h,i)=>{const x=14+i/(ROUNDS-1)*412,y=192-h/top*165;i?g.lineTo(x,y):g.moveTo(x,y);});g.stroke();g.fillStyle='#2b2a33';g.font='500 26px ui-rounded,"Trebuchet MS",sans-serif';g.fillText(`Best in 5 s: ${hist.at(-1).toFixed(1)} m`,22,228);}
$('#wake').onclick=wake;$('#pull').onclick=pull;$('#more').onclick=()=>{const s=start(robot.joints),w=best.w;practise({mean:Float64Array.from(w),std:s.std.map(v=>v*.7)});sweep();buttons();};
$('#shove').onclick=()=>{if(!sim)return;const v=sim.d.qvel,s=Math.random()<.5?-1:1;v[1]+=s*.65;v[0]-=.3;v[2]+=.35;};
$('#again').onclick=()=>{token++;clearGhosts();sweep();mode='draw';if(champ)S.remove(champ);champ=null;sim?.free();shadowSim?.free();sim=shadowSim=null;$('#sheet').classList.remove('off');$('#hud').classList.remove('on');history.replaceState(null,'',location.pathname);drawPad();};
$('#share').onclick=async()=>{const b=$('#share');try{await navigator.clipboard.writeText(location.href);b.textContent='Copied';}catch{b.textContent='Copy it from the address bar';}setTimeout(()=>b.textContent='Copy link',1800);};
$('#glb').onclick=()=>{const g=new T.Group();mj.mj_resetData(shadowSim.m,shadowSim.d);mj.mj_kinematics(shadowSim.m,shadowSim.d);const c=makeGroup(kit);pose(c,shadowSim.d,shadowIds);c.children.slice().forEach(m=>{m.matrixAutoUpdate=true;m.matrix.decompose(m.position,m.quaternion,m.scale);g.add(m);});g.rotation.x=-Math.PI/2;g.updateMatrixWorld(true);
  new GLTFExporter().parse(g,b=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([b],{type:'model/gltf-binary'}));a.download='creature.glb';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3);},e=>say('The 3D model could not be saved.',String(e.message||e)),{binary:true});};
// A drawing fits in a link: colour number, then points in steps of two pixels.
function pack(s){return s.map(k=>{const p=k.pts.filter((_,i,a)=>i%Math.ceil(a.length/60)===0||i===a.length-1);return INK.indexOf(k.color)+p.map(q=>Math.max(0,Math.min(1295,q[0]/2|0)).toString(36).padStart(2,'0')+Math.max(0,Math.min(1295,q[1]/2|0)).toString(36).padStart(2,'0')).join('');}).join('.');}
function unpack(h){try{return h.split('.').slice(0,40).map(k=>({color:INK[+k[0]]??INK[0],pts:(k.slice(1).match(/.{4}/g)??[]).map(q=>[parseInt(q.slice(0,2),36)*2,parseInt(q.slice(2),36)*2])})).filter(k=>k.pts.length>1&&k.pts.flat().every(Number.isFinite));}catch{return[];}}

/* ---------- frame loop ---------- */
let then=performance.now();function size(){R.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();fit();}addEventListener('resize',size);
const goal=new T.Vector3(),want=new T.Vector3();
function frame(t){const dt=Math.min(.05,(t-then)/1000);then=t;if(mode==='learn')stepRace(dt);else if(mode==='walk'||mode==='hurt')stepWalk(dt);stepBits(dt);
  if(mode==='learn'&&play){const lead=Math.max(0,...play.runs.slice(0,3).map(r=>r.rec[Math.min(r.rec.length/r.nq-1,play.t*50|0)*r.nq]));goal.set(lead*.5+.2,-.2,.55);want.set(goal.x-1.5-lead*.1,-6-lead*.2,3.5);cam.position.lerp(want,1-Math.exp(-dt*1.6));orb.target.lerp(goal,1-Math.exp(-dt*3));}
  else if(sim&&champ&&mode!=='rise'){const q=sim.d.qpos;goal.set(q[0],q[1],robot.rest*.8);V.copy(goal).sub(orb.target);const k=1-Math.exp(-dt*4);orb.target.addScaledVector(V,k);cam.position.addScaledVector(V,k);const r=cam.position.distanceTo(orb.target);if(entered!==token){want.set(goal.x+1.0,goal.y-2.9,goal.z+.75);cam.position.lerp(want,1-Math.exp(-dt*2));if(mode==='walk'&&cam.position.distanceTo(want)<.15)entered=token;}}
  if(shot&&sim){const q=sim.d.qpos;orb.target.set(q[0]+shot.t[0],q[1]+shot.t[1],shot.t[2]);cam.position.set(q[0]+shot.c[0],q[1]+shot.c[1],shot.c[2]);}
  sun.position.set(orb.target.x-3,orb.target.y-4,8);sun.target.position.copy(orb.target);orb.update();R.render(S,cam);requestAnimationFrame(frame);}
let entered=-1,shot=null;$('#gl').addEventListener('pointerdown',()=>entered=token);
size();const given=unpack(location.hash.slice(1));if(given.length)strokes=given;drawPad();requestAnimationFrame(frame);
window.__app={get mode(){return mode;},get best(){return best;},get hist(){return hist;},get falls(){return falls;},set strokes(s){strokes=s;drawPad();},wake,get sim(){return sim;},set shot(v){shot=v;},ideas};
