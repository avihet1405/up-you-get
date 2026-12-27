var gr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},_r={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yf=0,Sh=1,xf=2;var kr=1,Sf=2,As=3,vr=0,Cn=1,ei=2,zr=0,Rs=1,Mh=2,bh=3,wh=4,Mf=5;var Vr=100,bf=101,wf=102,Ef=103,Tf=104,Af=200,Rf=201,Cf=202,Pf=203,Eh=204,Th=205,If=206,Lf=207,Df=208,Nf=209,Ff=210,Uf=211,Of=212,Bf=213,kf=214,Ja=0,Ka=1,ja=2,ps=3,Qa=4,el=5,tl=6,nl=7,Ah=0,zf=1,Vf=2,ti=0,Rh=1,Ch=2,Ph=3,Ih=4,Lh=5,Dh=6,Nh=7;var Fh=300,Yi=301,yr=302,No=303,Fo=304,ar=1e3,Jn=1001,ms=1002,Xt=1003,Cs=1004;var Uo=1005;var xn=1006,Rl=1007;var Zi=1008;var Dn=1009,Uh=1010,Oh=1011,Ps=1012,Cl=1013,fi=1014,Hn=1015,pi=1016,Pl=1017,Il=1018,Gr=1020,Bh=35902,kh=35899,zh=1021,Vh=1022,Wn=1023,Ai=1026,Li=1027,Ll=1028,Dl=1029,xr=1030,Nl=1031;var Fl=1033,Oo=33776,Bo=33777,ko=33778,zo=33779,Ul=35840,Ol=35841,Bl=35842,kl=35843,zl=36196,Vl=37492,Gl=37496,Hl=37488,Wl=37489,Vo=37490,Xl=37491,$l=37808,ql=37809,Yl=37810,Zl=37811,Jl=37812,Kl=37813,jl=37814,Ql=37815,ec=37816,tc=37817,nc=37818,ic=37819,rc=37820,sc=37821,oc=36492,ac=36494,lc=36495,cc=36283,hc=36284,Go=36285,uc=36286;var Or=2300,gs=2301,Ya=2302,ph=2303,mh=2400,gh=2401,_h=2402;var Gf=3200;var dc=0,Hf=1,mi="",sn="srgb",ao="srgb-linear",lo="linear",Lt="srgb";var Za=7680;var Wf=519,Xf=512,$f=513,qf=514,Gh=515,Yf=516,Zf=517,Hh=518,Wh=519,Jf=35044;var Xh="300 es",Kn=2e3,_s=2001;function xv(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Sv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Sv.Float16Array=Float16Array);function Mv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kf(){let i=co("canvas");return i.style.display="block",i}var zd={},vs=null;function $h(...i){let e="THREE."+i.shift();vs?vs("log",e,...i):console.log(e,...i)}function jf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function tt(...i){i=jf(i);let e="THREE."+i.shift();if(vs)vs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=jf(i);let e="THREE."+i.shift();if(vs)vs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ti(...i){let e=i.join(" ");e in zd||(zd[e]=!0,tt(...i))}function Qf(i,e,t){return new Promise(function(n,r){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}var ep={[Ja]:Ja,[ja]:tl,[Qa]:Qa,[ps]:el,[Ka]:Ka,[tl]:ja,[nl]:nl,[el]:ps},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let o=r.indexOf(t);o!==-1&&r.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let o=0,l=r.length;o<l;o++)r[o].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vd=1234567,io=Math.PI/180,ys=180/Math.PI;function Is(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function qh(i,e){return(i%e+e)%e}function bv(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function wv(i,e,t){return i!==e?(t-i)/(e-i):0}function ro(i,e,t){return(1-t)*i+t*e}function Ev(i,e,t,n){return ro(i,e,1-Math.exp(-t*n))}function Tv(i,e=1){return e-Math.abs(qh(i,e*2)-e)}function Av(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Rv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Cv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Pv(i,e){return i+Math.random()*(e-i)}function Iv(i){return i*(.5-Math.random())}function Lv(i){i!==void 0&&(Vd=i);let e=Vd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Dv(i){return i*io}function Nv(i){return i*ys}function Fv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Uv(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ho(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ov(i,e,t,n,r){let o=Math.cos,l=Math.sin,c=o(t/2),u=l(t/2),d=o((e+n)/2),p=l((e+n)/2),_=o((e-n)/2),m=l((e-n)/2),v=o((n-e)/2),x=l((n-e)/2);switch(r){case"XYX":i.set(c*p,u*_,u*m,c*d);break;case"YZY":i.set(u*m,c*p,u*_,c*d);break;case"ZXZ":i.set(u*_,u*m,c*p,c*d);break;case"XZX":i.set(c*p,u*x,u*v,c*d);break;case"YXY":i.set(u*v,c*p,u*x,c*d);break;case"ZYZ":i.set(u*x,u*v,c*p,c*d);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Yh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function np(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Hr={DEG2RAD:io,RAD2DEG:ys,generateUUID:Is,clamp:ct,euclideanModulo:qh,mapLinear:bv,inverseLerp:wv,lerp:ro,damp:Ev,pingpong:Tv,smoothstep:Av,smootherstep:Rv,randInt:Cv,randFloat:Pv,randFloatSpread:Iv,seededRandom:Lv,degToRad:Dv,radToDeg:Nv,isPowerOfTwo:Fv,ceilPowerOfTwo:Uv,floorPowerOfTwo:Ho,setQuaternionFromProperEuler:Ov,normalize:np,denormalize:tp},ze=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),o=this.x-e.x,l=this.y-e.y;return this.x=o*n-l*r+e.x,this.y=o*r+l*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,o,l,c){let u=n[r+0],d=n[r+1],p=n[r+2],_=n[r+3],m=o[l+0],v=o[l+1],x=o[l+2],E=o[l+3];if(_!==E||u!==m||d!==v||p!==x){let y=u*m+d*v+p*x+_*E;y<0&&(m=-m,v=-v,x=-x,E=-E,y=-y);let b=1-c;if(y<.9995){let D=Math.acos(y),B=Math.sin(D);b=Math.sin(b*D)/B,c=Math.sin(c*D)/B,u=u*b+m*c,d=d*b+v*c,p=p*b+x*c,_=_*b+E*c}else{u=u*b+m*c,d=d*b+v*c,p=p*b+x*c,_=_*b+E*c;let D=1/Math.sqrt(u*u+d*d+p*p+_*_);u*=D,d*=D,p*=D,_*=D}}e[t]=u,e[t+1]=d,e[t+2]=p,e[t+3]=_}static multiplyQuaternionsFlat(e,t,n,r,o,l){let c=n[r],u=n[r+1],d=n[r+2],p=n[r+3],_=o[l],m=o[l+1],v=o[l+2],x=o[l+3];return e[t]=c*x+p*_+u*v-d*m,e[t+1]=u*x+p*m+d*_-c*v,e[t+2]=d*x+p*v+c*m-u*_,e[t+3]=p*x-c*_-u*m-d*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,o=e._z,l=e._order,c=Math.cos,u=Math.sin,d=c(n/2),p=c(r/2),_=c(o/2),m=u(n/2),v=u(r/2),x=u(o/2);switch(l){case"XYZ":this._x=m*p*_+d*v*x,this._y=d*v*_-m*p*x,this._z=d*p*x+m*v*_,this._w=d*p*_-m*v*x;break;case"YXZ":this._x=m*p*_+d*v*x,this._y=d*v*_-m*p*x,this._z=d*p*x-m*v*_,this._w=d*p*_+m*v*x;break;case"ZXY":this._x=m*p*_-d*v*x,this._y=d*v*_+m*p*x,this._z=d*p*x+m*v*_,this._w=d*p*_-m*v*x;break;case"ZYX":this._x=m*p*_-d*v*x,this._y=d*v*_+m*p*x,this._z=d*p*x-m*v*_,this._w=d*p*_+m*v*x;break;case"YZX":this._x=m*p*_+d*v*x,this._y=d*v*_+m*p*x,this._z=d*p*x-m*v*_,this._w=d*p*_-m*v*x;break;case"XZY":this._x=m*p*_-d*v*x,this._y=d*v*_-m*p*x,this._z=d*p*x+m*v*_,this._w=d*p*_+m*v*x;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],o=t[8],l=t[1],c=t[5],u=t[9],d=t[2],p=t[6],_=t[10],m=n+c+_;if(m>0){let v=.5/Math.sqrt(m+1);this._w=.25/v,this._x=(p-u)*v,this._y=(o-d)*v,this._z=(l-r)*v}else if(n>c&&n>_){let v=2*Math.sqrt(1+n-c-_);this._w=(p-u)/v,this._x=.25*v,this._y=(r+l)/v,this._z=(o+d)/v}else if(c>_){let v=2*Math.sqrt(1+c-n-_);this._w=(o-d)/v,this._x=(r+l)/v,this._y=.25*v,this._z=(u+p)/v}else{let v=2*Math.sqrt(1+_-n-c);this._w=(l-r)/v,this._x=(o+d)/v,this._y=(u+p)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,o=e._z,l=e._w,c=t._x,u=t._y,d=t._z,p=t._w;return this._x=n*p+l*c+r*d-o*u,this._y=r*p+l*u+o*c-n*d,this._z=o*p+l*d+n*u-r*c,this._w=l*p-n*c-r*u-o*d,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,o=e._z,l=e._w,c=this.dot(e);c<0&&(n=-n,r=-r,o=-o,l=-l,c=-c);let u=1-t;if(c<.9995){let d=Math.acos(c),p=Math.sin(d);u=Math.sin(u*d)/p,t=Math.sin(t*d)/p,this._x=this._x*u+n*t,this._y=this._y*u+r*t,this._z=this._z*u+o*t,this._w=this._w*u+l*t,this._onChangeCallback()}else this._x=this._x*u+n*t,this._y=this._y*u+r*t,this._z=this._z*u+o*t,this._w=this._w*u+l*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*r,this.y=o[1]*t+o[4]*n+o[7]*r,this.z=o[2]*t+o[5]*n+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,o=e.elements,l=1/(o[3]*t+o[7]*n+o[11]*r+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*r+o[12])*l,this.y=(o[1]*t+o[5]*n+o[9]*r+o[13])*l,this.z=(o[2]*t+o[6]*n+o[10]*r+o[14])*l,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,o=e.x,l=e.y,c=e.z,u=e.w,d=2*(l*r-c*n),p=2*(c*t-o*r),_=2*(o*n-l*t);return this.x=t+u*d+l*_-c*p,this.y=n+u*p+c*d-o*_,this.z=r+u*_+o*p-l*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r,this.y=o[1]*t+o[5]*n+o[9]*r,this.z=o[2]*t+o[6]*n+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,o=e.z,l=t.x,c=t.y,u=t.z;return this.x=r*u-o*c,this.y=o*l-n*u,this.z=n*c-r*l,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hc.copy(this).projectOnVector(e),this.sub(Hc)}reflect(e){return this.sub(Hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hc=new W,Gd=new Sn,st=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,o,l,c,u,d){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,o,l,c,u,d)}set(e,t,n,r,o,l,c,u,d){let p=this.elements;return p[0]=e,p[1]=r,p[2]=c,p[3]=t,p[4]=o,p[5]=u,p[6]=n,p[7]=l,p[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,o=this.elements,l=n[0],c=n[3],u=n[6],d=n[1],p=n[4],_=n[7],m=n[2],v=n[5],x=n[8],E=r[0],y=r[3],b=r[6],D=r[1],B=r[4],L=r[7],U=r[2],I=r[5],M=r[8];return o[0]=l*E+c*D+u*U,o[3]=l*y+c*B+u*I,o[6]=l*b+c*L+u*M,o[1]=d*E+p*D+_*U,o[4]=d*y+p*B+_*I,o[7]=d*b+p*L+_*M,o[2]=m*E+v*D+x*U,o[5]=m*y+v*B+x*I,o[8]=m*b+v*L+x*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],o=e[3],l=e[4],c=e[5],u=e[6],d=e[7],p=e[8];return t*l*p-t*c*d-n*o*p+n*c*u+r*o*d-r*l*u}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],o=e[3],l=e[4],c=e[5],u=e[6],d=e[7],p=e[8],_=p*l-c*d,m=c*u-p*o,v=d*o-l*u,x=t*_+n*m+r*v;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/x;return e[0]=_*E,e[1]=(r*d-p*n)*E,e[2]=(c*n-r*l)*E,e[3]=m*E,e[4]=(p*t-r*u)*E,e[5]=(r*o-c*t)*E,e[6]=v*E,e[7]=(n*u-d*t)*E,e[8]=(l*t-n*o)*E,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,o,l,c){let u=Math.cos(o),d=Math.sin(o);return this.set(n*u,n*d,-n*(u*l+d*c)+l+e,-r*d,r*u,-r*(-d*l+u*c)+c+t,0,0,1),this}scale(e,t){return Ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wc.makeScale(e,t)),this}rotate(e){return Ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wc.makeRotation(-e)),this}translate(e,t){return Ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wc=new st,Hd=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wd=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bv(){let i={enabled:!0,workingColorSpace:ao,spaces:{},convert:function(r,o,l){return this.enabled===!1||o===l||!o||!l||(this.spaces[o].transfer===Lt&&(r.r=Hi(r.r),r.g=Hi(r.g),r.b=Hi(r.b)),this.spaces[o].primaries!==this.spaces[l].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===Lt&&(r.r=fs(r.r),r.g=fs(r.g),r.b=fs(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===mi?lo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,l){return r.copy(this.spaces[l].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ao]:{primaries:e,whitePoint:n,transfer:lo,toXYZ:Hd,fromXYZ:Wd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:Hd,fromXYZ:Wd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var _t=Bv();function Hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qr,xs=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qr===void 0&&(Qr=co("canvas")),Qr.width=e.width,Qr.height=e.height;let r=Qr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Qr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=co("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),o=r.data;for(let l=0;l<o.length;l++)o[l]=Hi(o[l]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hi(t[n]/255)*255):t[n]=Hi(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kv=0,Wi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kv++}),this.uuid=Is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let l=0,c=r.length;l<c;l++)r[l].isDataTexture?o.push(Xc(r[l].image)):o.push(Xc(r[l]))}else o=Xc(r);n.url=o}return t||(e.images[this.uuid]=n),n}};function Xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xs.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var zv=0,$c=new W,wn=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Jn,r=Jn,o=xn,l=Zi,c=Wn,u=Dn,d=i.DEFAULT_ANISOTROPY,p=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zv++}),this.uuid=Is(),this.name="",this.source=new Wi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=o,this.minFilter=l,this.anisotropy=d,this.format=c,this.internalFormat=null,this.type=u,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($c).x}get height(){return this.source.getSize($c).y}get depth(){return this.source.getSize($c).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ar:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case ms:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ar:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case ms:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Fh;wn.DEFAULT_ANISOTROPY=1;var zt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,o=this.w,l=e.elements;return this.x=l[0]*t+l[4]*n+l[8]*r+l[12]*o,this.y=l[1]*t+l[5]*n+l[9]*r+l[13]*o,this.z=l[2]*t+l[6]*n+l[10]*r+l[14]*o,this.w=l[3]*t+l[7]*n+l[11]*r+l[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,o,u=e.elements,d=u[0],p=u[4],_=u[8],m=u[1],v=u[5],x=u[9],E=u[2],y=u[6],b=u[10];if(Math.abs(p-m)<.01&&Math.abs(_-E)<.01&&Math.abs(x-y)<.01){if(Math.abs(p+m)<.1&&Math.abs(_+E)<.1&&Math.abs(x+y)<.1&&Math.abs(d+v+b-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let B=(d+1)/2,L=(v+1)/2,U=(b+1)/2,I=(p+m)/4,M=(_+E)/4,A=(x+y)/4;return B>L&&B>U?B<.01?(n=0,r=.707106781,o=.707106781):(n=Math.sqrt(B),r=I/n,o=M/n):L>U?L<.01?(n=.707106781,r=0,o=.707106781):(r=Math.sqrt(L),n=I/r,o=A/r):U<.01?(n=.707106781,r=.707106781,o=0):(o=Math.sqrt(U),n=M/o,r=A/o),this.set(n,r,o,t),this}let D=Math.sqrt((y-x)*(y-x)+(_-E)*(_-E)+(m-p)*(m-p));return Math.abs(D)<.001&&(D=1),this.x=(y-x)/D,this.y=(_-E)/D,this.z=(m-p)/D,this.w=Math.acos((d+v+b-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},il=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];let r=n.count;for(let o=0;o<r;o++)this.textures[o]=new wn({width:e,height:t,depth:n.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let o=0,l=this.textures.length;o<l;o++){let c=this.textures[o],u=c.images?c.images[0]:c.image;u.width=e,u.height=t,u.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=u.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Wi(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends il{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ho=class extends wn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var rl=class extends wn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var wt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,o,l,c,u,d,p,_,m,v,x,E,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,o,l,c,u,d,p,_,m,v,x,E,y)}set(e,t,n,r,o,l,c,u,d,p,_,m,v,x,E,y){let b=this.elements;return b[0]=e,b[4]=t,b[8]=n,b[12]=r,b[1]=o,b[5]=l,b[9]=c,b[13]=u,b[2]=d,b[6]=p,b[10]=_,b[14]=m,b[3]=v,b[7]=x,b[11]=E,b[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/es.setFromMatrixColumn(e,0).length(),o=1/es.setFromMatrixColumn(e,1).length(),l=1/es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*l,t[9]=n[9]*l,t[10]=n[10]*l,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,o=e.z,l=Math.cos(n),c=Math.sin(n),u=Math.cos(r),d=Math.sin(r),p=Math.cos(o),_=Math.sin(o);if(e.order==="XYZ"){let m=l*p,v=l*_,x=c*p,E=c*_;t[0]=u*p,t[4]=-u*_,t[8]=d,t[1]=v+x*d,t[5]=m-E*d,t[9]=-c*u,t[2]=E-m*d,t[6]=x+v*d,t[10]=l*u}else if(e.order==="YXZ"){let m=u*p,v=u*_,x=d*p,E=d*_;t[0]=m+E*c,t[4]=x*c-v,t[8]=l*d,t[1]=l*_,t[5]=l*p,t[9]=-c,t[2]=v*c-x,t[6]=E+m*c,t[10]=l*u}else if(e.order==="ZXY"){let m=u*p,v=u*_,x=d*p,E=d*_;t[0]=m-E*c,t[4]=-l*_,t[8]=x+v*c,t[1]=v+x*c,t[5]=l*p,t[9]=E-m*c,t[2]=-l*d,t[6]=c,t[10]=l*u}else if(e.order==="ZYX"){let m=l*p,v=l*_,x=c*p,E=c*_;t[0]=u*p,t[4]=x*d-v,t[8]=m*d+E,t[1]=u*_,t[5]=E*d+m,t[9]=v*d-x,t[2]=-d,t[6]=c*u,t[10]=l*u}else if(e.order==="YZX"){let m=l*u,v=l*d,x=c*u,E=c*d;t[0]=u*p,t[4]=E-m*_,t[8]=x*_+v,t[1]=_,t[5]=l*p,t[9]=-c*p,t[2]=-d*p,t[6]=v*_+x,t[10]=m-E*_}else if(e.order==="XZY"){let m=l*u,v=l*d,x=c*u,E=c*d;t[0]=u*p,t[4]=-_,t[8]=d*p,t[1]=m*_+E,t[5]=l*p,t[9]=v*_-x,t[2]=x*_-v,t[6]=c*p,t[10]=E*_+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vv,e,Gv)}lookAt(e,t,n){let r=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),ir.crossVectors(n,Bn),ir.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),ir.crossVectors(n,Bn)),ir.normalize(),Ma.crossVectors(Bn,ir),r[0]=ir.x,r[4]=Ma.x,r[8]=Bn.x,r[1]=ir.y,r[5]=Ma.y,r[9]=Bn.y,r[2]=ir.z,r[6]=Ma.z,r[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,o=this.elements,l=n[0],c=n[4],u=n[8],d=n[12],p=n[1],_=n[5],m=n[9],v=n[13],x=n[2],E=n[6],y=n[10],b=n[14],D=n[3],B=n[7],L=n[11],U=n[15],I=r[0],M=r[4],A=r[8],V=r[12],k=r[1],X=r[5],O=r[9],G=r[13],j=r[2],ne=r[6],le=r[10],J=r[14],pe=r[3],se=r[7],_e=r[11],Oe=r[15];return o[0]=l*I+c*k+u*j+d*pe,o[4]=l*M+c*X+u*ne+d*se,o[8]=l*A+c*O+u*le+d*_e,o[12]=l*V+c*G+u*J+d*Oe,o[1]=p*I+_*k+m*j+v*pe,o[5]=p*M+_*X+m*ne+v*se,o[9]=p*A+_*O+m*le+v*_e,o[13]=p*V+_*G+m*J+v*Oe,o[2]=x*I+E*k+y*j+b*pe,o[6]=x*M+E*X+y*ne+b*se,o[10]=x*A+E*O+y*le+b*_e,o[14]=x*V+E*G+y*J+b*Oe,o[3]=D*I+B*k+L*j+U*pe,o[7]=D*M+B*X+L*ne+U*se,o[11]=D*A+B*O+L*le+U*_e,o[15]=D*V+B*G+L*J+U*Oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],o=e[12],l=e[1],c=e[5],u=e[9],d=e[13],p=e[2],_=e[6],m=e[10],v=e[14],x=e[3],E=e[7],y=e[11],b=e[15],D=u*v-d*m,B=c*v-d*_,L=c*m-u*_,U=l*v-d*p,I=l*m-u*p,M=l*_-c*p;return t*(E*D-y*B+b*L)-n*(x*D-y*U+b*I)+r*(x*B-E*U+b*M)-o*(x*L-E*I+y*M)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],o=e[1],l=e[5],c=e[9],u=e[2],d=e[6],p=e[10];return t*(l*p-c*d)-n*(o*p-c*u)+r*(o*d-l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],o=e[3],l=e[4],c=e[5],u=e[6],d=e[7],p=e[8],_=e[9],m=e[10],v=e[11],x=e[12],E=e[13],y=e[14],b=e[15],D=t*c-n*l,B=t*u-r*l,L=t*d-o*l,U=n*u-r*c,I=n*d-o*c,M=r*d-o*u,A=p*E-_*x,V=p*y-m*x,k=p*b-v*x,X=_*y-m*E,O=_*b-v*E,G=m*b-v*y,j=D*G-B*O+L*X+U*k-I*V+M*A;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ne=1/j;return e[0]=(c*G-u*O+d*X)*ne,e[1]=(r*O-n*G-o*X)*ne,e[2]=(E*M-y*I+b*U)*ne,e[3]=(m*I-_*M-v*U)*ne,e[4]=(u*k-l*G-d*V)*ne,e[5]=(t*G-r*k+o*V)*ne,e[6]=(y*L-x*M-b*B)*ne,e[7]=(p*M-m*L+v*B)*ne,e[8]=(l*O-c*k+d*A)*ne,e[9]=(n*k-t*O-o*A)*ne,e[10]=(x*I-E*L+b*D)*ne,e[11]=(_*L-p*I-v*D)*ne,e[12]=(c*V-l*X-u*A)*ne,e[13]=(t*X-n*V+r*A)*ne,e[14]=(E*B-x*U-y*D)*ne,e[15]=(p*U-_*B+m*D)*ne,this}scale(e){let t=this.elements,n=e.x,r=e.y,o=e.z;return t[0]*=n,t[4]*=r,t[8]*=o,t[1]*=n,t[5]*=r,t[9]*=o,t[2]*=n,t[6]*=r,t[10]*=o,t[3]*=n,t[7]*=r,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),o=1-n,l=e.x,c=e.y,u=e.z,d=o*l,p=o*c;return this.set(d*l+n,d*c-r*u,d*u+r*c,0,d*c+r*u,p*c+n,p*u-r*l,0,d*u-r*c,p*u+r*l,o*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,o,l){return this.set(1,n,o,0,e,1,l,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,o=t._x,l=t._y,c=t._z,u=t._w,d=o+o,p=l+l,_=c+c,m=o*d,v=o*p,x=o*_,E=l*p,y=l*_,b=c*_,D=u*d,B=u*p,L=u*_,U=n.x,I=n.y,M=n.z;return r[0]=(1-(E+b))*U,r[1]=(v+L)*U,r[2]=(x-B)*U,r[3]=0,r[4]=(v-L)*I,r[5]=(1-(m+b))*I,r[6]=(y+D)*I,r[7]=0,r[8]=(x+B)*M,r[9]=(y-D)*M,r[10]=(1-(m+E))*M,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let o=this.determinantAffine();if(o===0)return n.set(1,1,1),t.identity(),this;let l=es.set(r[0],r[1],r[2]).length(),c=es.set(r[4],r[5],r[6]).length(),u=es.set(r[8],r[9],r[10]).length();o<0&&(l=-l),oi.copy(this);let d=1/l,p=1/c,_=1/u;return oi.elements[0]*=d,oi.elements[1]*=d,oi.elements[2]*=d,oi.elements[4]*=p,oi.elements[5]*=p,oi.elements[6]*=p,oi.elements[8]*=_,oi.elements[9]*=_,oi.elements[10]*=_,t.setFromRotationMatrix(oi),n.x=l,n.y=c,n.z=u,this}makePerspective(e,t,n,r,o,l,c=Kn,u=!1){let d=this.elements,p=2*o/(t-e),_=2*o/(n-r),m=(t+e)/(t-e),v=(n+r)/(n-r),x,E;if(u)x=o/(l-o),E=l*o/(l-o);else if(c===Kn)x=-(l+o)/(l-o),E=-2*l*o/(l-o);else if(c===_s)x=-l/(l-o),E=-l*o/(l-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return d[0]=p,d[4]=0,d[8]=m,d[12]=0,d[1]=0,d[5]=_,d[9]=v,d[13]=0,d[2]=0,d[6]=0,d[10]=x,d[14]=E,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,n,r,o,l,c=Kn,u=!1){let d=this.elements,p=2/(t-e),_=2/(n-r),m=-(t+e)/(t-e),v=-(n+r)/(n-r),x,E;if(u)x=1/(l-o),E=l/(l-o);else if(c===Kn)x=-2/(l-o),E=-(l+o)/(l-o);else if(c===_s)x=-1/(l-o),E=-o/(l-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return d[0]=p,d[4]=0,d[8]=0,d[12]=m,d[1]=0,d[5]=_,d[9]=0,d[13]=v,d[2]=0,d[6]=0,d[10]=x,d[14]=E,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},es=new W,oi=new wt,Vv=new W(0,0,0),Gv=new W(1,1,1),ir=new W,Ma=new W,Bn=new W,Xd=new wt,$d=new Sn,Xi=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,o=r[0],l=r[4],c=r[8],u=r[1],d=r[5],p=r[9],_=r[2],m=r[6],v=r[10];switch(t){case"XYZ":this._y=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,v),this._z=Math.atan2(-l,o)):(this._x=Math.atan2(m,d),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(c,v),this._z=Math.atan2(u,d)):(this._y=Math.atan2(-_,o),this._z=0);break;case"ZXY":this._x=Math.asin(ct(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-_,v),this._z=Math.atan2(-l,d)):(this._y=0,this._z=Math.atan2(u,o));break;case"ZYX":this._y=Math.asin(-ct(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(m,v),this._z=Math.atan2(u,o)):(this._x=0,this._z=Math.atan2(-l,d));break;case"YZX":this._z=Math.asin(ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,d),this._y=Math.atan2(-_,o)):(this._x=0,this._y=Math.atan2(c,v));break;case"XZY":this._z=Math.asin(-ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(m,d),this._y=Math.atan2(c,o)):(this._x=Math.atan2(-p,v),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $d.setFromEuler(this),this.setFromQuaternion($d,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xi.DEFAULT_ORDER="XYZ";var uo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hv=0,qd=new W,ts=new Sn,Bi=new wt,ba=new W,Ks=new W,Wv=new W,Xv=new Sn,Yd=new W(1,0,0),Zd=new W(0,1,0),Jd=new W(0,0,1),Kd={type:"added"},$v={type:"removed"},ns={type:"childadded",child:null},qc={type:"childremoved",child:null},Yc=!0,Zc=!0,Ln=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hv++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new Xi,n=new Sn,r=new W(1,1,1);function o(){n.setFromEuler(t,!1)}function l(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new wt},normalMatrix:{value:new st}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=Yc,this.matrixWorldAutoUpdate=Zc,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.multiply(ts),this}rotateOnWorldAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.premultiply(ts),this}rotateX(e){return this.rotateOnAxis(Yd,e)}rotateY(e){return this.rotateOnAxis(Zd,e)}rotateZ(e){return this.rotateOnAxis(Jd,e)}translateOnAxis(e,t){return qd.copy(e).applyQuaternion(this.quaternion),this.position.add(qd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yd,e)}translateY(e){return this.translateOnAxis(Zd,e)}translateZ(e){return this.translateOnAxis(Jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ba.copy(e):ba.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Ks,ba,this.up):Bi.lookAt(ba,Ks,this.up),this.quaternion.setFromRotationMatrix(Bi),r&&(Bi.extractRotation(r.matrixWorld),ts.setFromRotationMatrix(Bi),this.quaternion.premultiply(ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kd),ns.child=e,this.dispatchEvent(ns),ns.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($v),qc.child=e,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kd),ns.child=e,this.dispatchEvent(ns),ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let l=this.children[n].getObjectByProperty(e,t);if(l!==void 0)return l}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,e,Wv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,Xv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*n-o[8]*r,o[13]+=n-o[1]*t-o[5]*n-o[9]*r,o[14]+=r-o[2]*t-o[6]*n-o[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(c,u){return c[u.uuid]===void 0&&(c[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let u=c.shapes;if(Array.isArray(u))for(let d=0,p=u.length;d<p;d++){let _=u[d];o(e.shapes,_)}else o(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let u=0,d=this.material.length;u<d;u++)c.push(o(e.materials,this.material[u]));r.material=c}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let u=this.animations[c];r.animations.push(o(e.animations,u))}}if(t){let c=l(e.geometries),u=l(e.materials),d=l(e.textures),p=l(e.images),_=l(e.shapes),m=l(e.skeletons),v=l(e.animations),x=l(e.nodes);c.length>0&&(n.geometries=c),u.length>0&&(n.materials=u),d.length>0&&(n.textures=d),p.length>0&&(n.images=p),_.length>0&&(n.shapes=_),m.length>0&&(n.skeletons=m),v.length>0&&(n.animations=v),x.length>0&&(n.nodes=x)}return n.object=r,n;function l(c){let u=[];for(let d in c){let p=c[d];delete p.metadata,u.push(p)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zc=e}};Ln.DEFAULT_UP=new W(0,1,0);var hi=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},qv={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,o=null,l=null,c=this._targetRay,u=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){l=!0;for(let E of e.hand.values()){let y=t.getJointPose(E,n),b=this._getHandJoint(d,E);y!==null&&(b.matrix.fromArray(y.transform.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale),b.matrixWorldNeedsUpdate=!0,b.jointRadius=y.radius),b.visible=y!==null}let p=d.joints["index-finger-tip"],_=d.joints["thumb-tip"],m=p.position.distanceTo(_.position),v=.02,x=.005;d.inputState.pinching&&m>v+x?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&m<=v-x&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(u.matrix.fromArray(o.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,o.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(o.linearVelocity)):u.hasLinearVelocity=!1,o.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(o.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&o!==null&&(r=o),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(qv)))}return c!==null&&(c.visible=r!==null),u!==null&&(u.visible=o!==null),d!==null&&(d.visible=l!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new hi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Lr={h:0,s:0,l:0};function Jc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var it=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=_t.workingColorSpace){if(e=qh(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,l=2*n-o;this.r=Jc(l,o,e+1/3),this.g=Jc(l,o,e),this.b=Jc(l,o,e-1/3)}return _t.colorSpaceToWorking(this,r),this}setStyle(e,t=sn){function n(o){o!==void 0&&parseFloat(o)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,l=r[1],c=r[2];switch(l){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=r[1],l=o.length;if(l===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(l===6)return this.setHex(parseInt(o,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let n=ip[e.toLowerCase()];return n!==void 0?this.setHex(n,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}copyLinearToSRGB(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return _t.workingToColorSpace(bn.copy(this),e),Math.round(ct(bn.r*255,0,255))*65536+Math.round(ct(bn.g*255,0,255))*256+Math.round(ct(bn.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(bn.copy(this),t);let n=bn.r,r=bn.g,o=bn.b,l=Math.max(n,r,o),c=Math.min(n,r,o),u,d,p=(c+l)/2;if(c===l)u=0,d=0;else{let _=l-c;switch(d=p<=.5?_/(l+c):_/(2-l-c),l){case n:u=(r-o)/_+(r<o?6:0);break;case r:u=(o-n)/_+2;break;case o:u=(n-r)/_+4;break}u/=6}return e.h=u,e.s=d,e.l=p,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=sn){_t.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,r=bn.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(Lr),ai.s===0&&(ai.h=Lr.h),Lr.s===0&&(Lr.h=ai.h);let n=ro(ai.h,Lr.h,t),r=ro(ai.s,Lr.s,t),o=ro(ai.l,Lr.l,t);return this.setHSL(n,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*r,this.g=o[1]*t+o[4]*n+o[7]*r,this.b=o[2]*t+o[5]*n+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new it;it.NAMES=ip;var fo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new it(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},lr=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentIntensity=1,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},li=new W,ki=new W,Kc=new W,zi=new W,is=new W,rs=new W,jd=new W,jc=new W,Qc=new W,eh=new W,th=new zt,nh=new zt,ih=new zt,po=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),li.subVectors(e,t),r.cross(li);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,t,n,r,o){li.subVectors(r,t),ki.subVectors(n,t),Kc.subVectors(e,t);let l=li.dot(li),c=li.dot(ki),u=li.dot(Kc),d=ki.dot(ki),p=ki.dot(Kc),_=l*d-c*c;if(_===0)return o.set(0,0,0),null;let m=1/_,v=(d*u-c*p)*m,x=(l*p-c*u)*m;return o.set(1-v-x,x,v)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,n,r,o,l,c,u){return this.getBarycoord(e,t,n,r,zi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(o,zi.x),u.addScaledVector(l,zi.y),u.addScaledVector(c,zi.z),u)}static getInterpolatedAttribute(e,t,n,r,o,l){return th.setScalar(0),nh.setScalar(0),ih.setScalar(0),th.fromBufferAttribute(e,t),nh.fromBufferAttribute(e,n),ih.fromBufferAttribute(e,r),l.setScalar(0),l.addScaledVector(th,o.x),l.addScaledVector(nh,o.y),l.addScaledVector(ih,o.z),l}static isFrontFacing(e,t,n,r){return li.subVectors(n,t),ki.subVectors(e,t),li.cross(ki).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),li.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,o){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,o=this.c,l,c;is.subVectors(r,n),rs.subVectors(o,n),jc.subVectors(e,n);let u=is.dot(jc),d=rs.dot(jc);if(u<=0&&d<=0)return t.copy(n);Qc.subVectors(e,r);let p=is.dot(Qc),_=rs.dot(Qc);if(p>=0&&_<=p)return t.copy(r);let m=u*_-p*d;if(m<=0&&u>=0&&p<=0&&u-p>0)return l=u/(u-p),t.copy(n).addScaledVector(is,l);eh.subVectors(e,o);let v=is.dot(eh),x=rs.dot(eh);if(x>=0&&v<=x)return t.copy(o);let E=v*d-u*x;if(E<=0&&d>=0&&x<=0)return c=d/(d-x),t.copy(n).addScaledVector(rs,c);let y=p*x-v*_;if(y<=0&&_-p>=0&&v-x>=0)return jd.subVectors(o,r),c=(_-p)/(_-p+(v-x)),t.copy(r).addScaledVector(jd,c);let b=1/(y+E+m);return l=E*b,c=m*b,t.copy(n).addScaledVector(is,l).addScaledVector(rs,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ri=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let l=0,c=o.count;l<c;l++)e.isMesh===!0?e.getVertexPosition(l,ci):ci.fromBufferAttribute(o,l),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wa.copy(n.boundingBox)),wa.applyMatrix4(e.matrixWorld),this.union(wa)}let r=e.children;for(let o=0,l=r.length;o<l;o++)this.expandByObject(r[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(js),Ea.subVectors(this.max,js),ss.subVectors(e.a,js),os.subVectors(e.b,js),as.subVectors(e.c,js),!rh(Yv,ss,os,as,Ea)))return!1;rr.subVectors(os,ss),sr.subVectors(as,os),Dr.subVectors(ss,as);let t=[0,-rr.z,rr.y,0,-sr.z,sr.y,0,-Dr.z,Dr.y,rr.z,0,-rr.x,sr.z,0,-sr.x,Dr.z,0,-Dr.x,-rr.y,rr.x,0,-sr.y,sr.x,0,-Dr.y,Dr.x,0];return rh(t,ss,os,as,Ea)?(Ta.crossVectors(rr,sr),t=[Ta.x,Ta.y,Ta.z],rh(t,ss,os,as,Ea)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vi=[new W,new W,new W,new W,new W,new W,new W,new W],ci=new W,wa=new Ri,ss=new W,os=new W,as=new W,rr=new W,sr=new W,Dr=new W,js=new W,Ea=new W,Ta=new W,Nr=new W,Yv=[1,0,0,0,1,0,0,0,1];function rh(i,e,t,n,r){for(let o=0,l=i.length-3;o<=l;o+=3){Nr.fromArray(i,o);let c=r.x*Math.abs(Nr.x)+r.y*Math.abs(Nr.y)+r.z*Math.abs(Nr.z),u=e.dot(Nr),d=t.dot(Nr),p=n.dot(Nr);if(Math.max(-Math.max(u,d,p),Math.min(u,d,p))>c)return!1}return!0}var en=new W,Aa=new ze,Zv=0,tn=class extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jf,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=e!==void 0?Yh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Aa.fromBufferAttribute(this,t),Aa.applyMatrix3(e),this.setXY(t,Aa.x,Aa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):tp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):np(e,this.array)}};var mo=class extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var go=class extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Zt=class extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Jv=new Ri,Qs=new W,sh=new W,cr=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Jv.setFromPoints(e).getCenter(n);let r=0;for(let o=0,l=e.length;o<l;o++)r=Math.max(r,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qs.subVectors(e,this.center);let t=Qs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Qs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qs.copy(e.center).add(sh)),this.expandByPoint(Qs.copy(e.center).sub(sh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kv=0,Zn=new wt,oh=new Ln,ls=new W,kn=new Ri,eo=new Ri,wi=new W,Ra=new W,Ca=new W,jn=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kv++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xv(e)?go:mo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new st().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return oh.lookAt(e),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,o=e.length;r<o;r++){let l=e[r];n.push(l.x,l.y,l.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let o=e[r];t.setXYZ(r,o.x,o.y,o.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let o=t[n];kn.setFromBufferAttribute(o),this.morphTargetsRelative?(Ra.addVectors(this.boundingBox.min,kn.min),Ca.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(Ra),this.boundingBox.expandByPoint(Ca)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let o=0,l=t.length;o<l;o++){let c=t[o];eo.setFromBufferAttribute(c),this.morphTargetsRelative?(Ra.addVectors(kn.min,eo.min),Ca.addVectors(kn.max,eo.max),kn.expandByPoint(Ra),kn.expandByPoint(Ca)):(kn.expandByPoint(eo.min),kn.expandByPoint(eo.max))}kn.getCenter(n);let r=0;for(let o=0,l=e.count;o<l;o++)wi.fromBufferAttribute(e,o),r=Math.max(r,n.distanceToSquared(wi));if(t)for(let o=0,l=t.length;o<l;o++){let c=t[o],u=this.morphTargetsRelative;for(let d=0,p=c.count;d<p;d++)wi.fromBufferAttribute(c,d),u&&(ls.fromBufferAttribute(e,d),wi.add(ls)),r=Math.max(r,n.distanceToSquared(wi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,o=t.uv,l=this.getAttribute("tangent");(l===void 0||l.count!==n.count)&&(l=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",l));let c=[],u=[],d=new Uint8Array(n.count);for(let V=0;V<n.count;V++)c[V]=new W,u[V]=new W;let p=new W,_=new W,m=new W,v=new ze,x=new ze,E=new ze,y=new W,b=new W;function D(V,k,X){d[V]=d[k]=d[X]=1,p.fromBufferAttribute(n,V),_.fromBufferAttribute(n,k),m.fromBufferAttribute(n,X),v.fromBufferAttribute(o,V),x.fromBufferAttribute(o,k),E.fromBufferAttribute(o,X),_.sub(p),m.sub(p),x.sub(v),E.sub(v);let O=1/(x.x*E.y-E.x*x.y);isFinite(O)&&(y.copy(_).multiplyScalar(E.y).addScaledVector(m,-x.y).multiplyScalar(O),b.copy(m).multiplyScalar(x.x).addScaledVector(_,-E.x).multiplyScalar(O),c[V].add(y),c[k].add(y),c[X].add(y),u[V].add(b),u[k].add(b),u[X].add(b))}let B=this.groups;B.length===0&&(B=[{start:0,count:e.count}]);for(let V=0,k=B.length;V<k;++V){let X=B[V],O=X.start,G=X.count;for(let j=O,ne=Math.min(e.count,O+G);j<ne;j+=3)D(e.getX(j+0),e.getX(j+1),e.getX(j+2))}let L=new W,U=new W,I=new W,M=new W;function A(V){I.fromBufferAttribute(r,V),M.copy(I);let k=c[V];L.copy(k),L.sub(I.multiplyScalar(I.dot(k))).normalize(),L.lengthSq()===0&&(Math.abs(M.x)<.9?L.set(1,0,0):L.set(0,1,0),L.crossVectors(M,L).normalize()),U.crossVectors(M,k);let O=U.dot(u[V])<0?-1:1;l.setXYZW(V,L.x,L.y,L.z,O)}for(let V=0,k=n.count;V<k;++V)d[V]&&A(V);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,v=n.count;m<v;m++)n.setXYZ(m,0,0,0);let r=new W,o=new W,l=new W,c=new W,u=new W,d=new W,p=new W,_=new W;if(e)for(let m=0,v=e.count;m<v;m+=3){let x=e.getX(m+0),E=e.getX(m+1),y=e.getX(m+2);r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,E),l.fromBufferAttribute(t,y),p.subVectors(l,o),_.subVectors(r,o),p.cross(_),c.fromBufferAttribute(n,x),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,y),c.add(p),u.add(p),d.add(p),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(E,u.x,u.y,u.z),n.setXYZ(y,d.x,d.y,d.z)}else for(let m=0,v=t.count;m<v;m+=3)r.fromBufferAttribute(t,m+0),o.fromBufferAttribute(t,m+1),l.fromBufferAttribute(t,m+2),p.subVectors(l,o),_.subVectors(r,o),p.cross(_),n.setXYZ(m+0,p.x,p.y,p.z),n.setXYZ(m+1,p.x,p.y,p.z),n.setXYZ(m+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wi.fromBufferAttribute(e,t),wi.normalize(),e.setXYZ(t,wi.x,wi.y,wi.z)}toNonIndexed(){function e(c,u){let d=c.array,p=c.itemSize,_=c.normalized,m=new d.constructor(u.length*p),v=0,x=0;for(let E=0,y=u.length;E<y;E++){c.isInterleavedBufferAttribute?v=u[E]*c.data.stride+c.offset:v=u[E]*p;for(let b=0;b<p;b++)m[x++]=d[v++]}return new tn(m,p,_)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let c in r){let u=r[c],d=e(u,n);t.setAttribute(c,d)}let o=this.morphAttributes;for(let c in o){let u=[],d=o[c];for(let p=0,_=d.length;p<_;p++){let m=d[p],v=e(m,n);u.push(v)}t.morphAttributes[c]=u}t.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let c=0,u=l.length;c<u;c++){let d=l[c];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let d in u)u[d]!==void 0&&(e[d]=u[d]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let d=n[u];e.data.attributes[u]=d.toJSON(e.data)}let r={},o=!1;for(let u in this.morphAttributes){let d=this.morphAttributes[u],p=[];for(let _=0,m=d.length;_<m;_++){let v=d[_];p.push(v.toJSON(e.data))}p.length>0&&(r[u]=p,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(e.data.groups=JSON.parse(JSON.stringify(l)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let d in r){let p=r[d];this.setAttribute(d,p.clone(t))}let o=e.morphAttributes;for(let d in o){let p=[],_=o[d];for(let m=0,v=_.length;m<v;m++)p.push(_[m].clone(t));this.morphAttributes[d]=p}this.morphTargetsRelative=e.morphTargetsRelative;let l=e.groups;for(let d=0,p=l.length;d<p;d++){let _=l[d];this.addGroup(_.start,_.count,_.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ah=new W,jv=new W,Qv=new st,zn=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ah.subVectors(n,t).cross(jv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ah),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let l=-(e.start.dot(this.normal)+this.constant)/o;return n===!0&&(l<0||l>1)?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qv.getNormalMatrix(e),r=this.coplanarPoint(ah).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ey=0,$i=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ey++}),this.uuid=Is(),this.name="",this.type="Material",this.blending=Rs,this.side=vr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eh,this.blendDst=Th,this.blendEquation=Vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Za,this.stencilZFail=Za,this.stencilZPass=Za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}if(t){let o=r(e.textures),l=r(e.images);o.length>0&&(n.textures=o),l.length>0&&(n.images=l)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ze().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let o=0;o!==r;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Gi=new W,lh=new W,Pa=new W,Ia=new W,Ms=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,t),Gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){lh.copy(e).add(t).multiplyScalar(.5),Pa.copy(t).sub(e).normalize(),Ia.copy(this.origin).sub(lh);let o=e.distanceTo(t)*.5,l=-this.direction.dot(Pa),c=Ia.dot(this.direction),u=-Ia.dot(Pa),d=Ia.lengthSq(),p=Math.abs(1-l*l),_,m,v,x;if(p>0)if(_=l*u-c,m=l*c-u,x=o*p,_>=0)if(m>=-x)if(m<=x){let E=1/p;_*=E,m*=E,v=_*(_+l*m+2*c)+m*(l*_+m+2*u)+d}else m=o,_=Math.max(0,-(l*m+c)),v=-_*_+m*(m+2*u)+d;else m=-o,_=Math.max(0,-(l*m+c)),v=-_*_+m*(m+2*u)+d;else m<=-x?(_=Math.max(0,-(-l*o+c)),m=_>0?-o:Math.min(Math.max(-o,-u),o),v=-_*_+m*(m+2*u)+d):m<=x?(_=0,m=Math.min(Math.max(-o,-u),o),v=m*(m+2*u)+d):(_=Math.max(0,-(l*o+c)),m=_>0?o:Math.min(Math.max(-o,-u),o),v=-_*_+m*(m+2*u)+d);else m=l>0?-o:o,_=Math.max(0,-(l*m+c)),v=-_*_+m*(m+2*u)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,_),r&&r.copy(lh).addScaledVector(Pa,m),v}intersectSphere(e,t){if(e.radius<0)return null;Gi.subVectors(e.center,this.origin);let n=Gi.dot(this.direction),r=Gi.dot(Gi)-n*n,o=e.radius*e.radius;if(r>o)return null;let l=Math.sqrt(o-r),c=n-l,u=n+l;return u<0?null:c<0?this.at(u,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,o,l,c,u,d=1/this.direction.x,p=1/this.direction.y,_=1/this.direction.z,m=this.origin;return d>=0?(n=(e.min.x-m.x)*d,r=(e.max.x-m.x)*d):(n=(e.max.x-m.x)*d,r=(e.min.x-m.x)*d),p>=0?(o=(e.min.y-m.y)*p,l=(e.max.y-m.y)*p):(o=(e.max.y-m.y)*p,l=(e.min.y-m.y)*p),n>l||o>r||((o>n||isNaN(n))&&(n=o),(l<r||isNaN(r))&&(r=l),_>=0?(c=(e.min.z-m.z)*_,u=(e.max.z-m.z)*_):(c=(e.max.z-m.z)*_,u=(e.min.z-m.z)*_),n>u||c>r)||((c>n||n!==n)&&(n=c),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,t,n,r,o){let l=this.origin,c=this.direction,u=c.x,d=c.y,p=c.z,_=e.x-l.x,m=e.y-l.y,v=e.z-l.z,x=t.x-l.x,E=t.y-l.y,y=t.z-l.z,b=n.x-l.x,D=n.y-l.y,B=n.z-l.z,L=Math.abs(u),U=Math.abs(d),I=Math.abs(p),M,A,V,k,X,O,G,j,ne,le,J,pe;if(L>=U&&L>=I?(V=u,O=_,ne=x,pe=b,u>=0?(M=d,A=p,k=m,X=v,G=E,j=y,le=D,J=B):(M=p,A=d,k=v,X=m,G=y,j=E,le=B,J=D)):U>=I?(V=d,O=m,ne=E,pe=D,d>=0?(M=p,A=u,k=v,X=_,G=y,j=x,le=B,J=b):(M=u,A=p,k=_,X=v,G=x,j=y,le=b,J=B)):(V=p,O=v,ne=y,pe=B,p>=0?(M=u,A=d,k=_,X=m,G=x,j=E,le=b,J=D):(M=d,A=u,k=m,X=_,G=E,j=x,le=D,J=b)),V===0)return null;let se=M/V,_e=A/V,Oe=1/V,Ge=k-se*O,ae=X-_e*O,ee=G-se*ne,Se=j-_e*ne,Ae=le-se*pe,Fe=J-_e*pe,ve=Ae*Se-Fe*ee,$e=Ge*Fe-ae*Ae,xt=ee*ae-Se*Ge;if(r){if(ve<0||$e<0||xt<0)return null}else if((ve<0||$e<0||xt<0)&&(ve>0||$e>0||xt>0))return null;let me=ve+$e+xt;if(me===0)return null;let Ue=Oe*(ve*O+$e*ne+xt*pe);return(me>0?Ue<0:Ue>0)?null:this.at(Ue/me,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hr=class extends $i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qd=new wt,Fr=new Ms,La=new cr,ef=new W,Da=new W,Na=new W,Fa=new W,tf=new W,nf=new W,rf=new W,Ua=new ze,Oa=new ze,Ba=new ze,ch=new zt,ka=new zt,sf=new W,za=new W,on=class extends Ln{constructor(e=new jn,t=new hr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=r.length;o<l;o++){let c=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,o=r.attributes[e],l=r.morphAttributes[e],c=r.morphTargetsRelative;n.fromBufferAttribute(o,t);let u=this.morphTargetInfluences;if(l&&u){ka.setScalar(0);for(let d=0,p=l.length;d<p;d++){let _=u[d];_!==0&&(ch.fromBufferAttribute(l[d],t),c?ka.addScaledVector(ch,_):ka.addScaledVector(ch.sub(n),_))}n.add(ka)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(o),Fr.copy(e.ray).recast(e.near),!(La.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(La,ef)===null||Fr.origin.distanceToSquared(ef)>(e.far-e.near)**2))&&(Qd.copy(o).invert(),Fr.copy(e.ray).applyMatrix4(Qd),!(n.boundingBox!==null&&Fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fr)))}_computeIntersections(e,t,n){let r,o=this.geometry,l=this.material,c=o.index,u=o.attributes.position,d=o.attributes.uv,p=o.attributes.uv1,_=o.attributes.normal,m=o.groups,v=o.drawRange;if(c!==null)if(Array.isArray(l))for(let x=0,E=m.length;x<E;x++){let y=m[x],b=l[y.materialIndex],D=Math.max(y.start,v.start),B=Math.min(c.count,Math.min(y.start+y.count,v.start+v.count));for(let L=D,U=B;L<U;L+=3){let I=c.getX(L),M=c.getX(L+1),A=c.getX(L+2);r=Va(this,b,e,n,d,p,_,I,M,A),r&&(r.faceIndex=Math.floor(L/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{let x=Math.max(0,v.start),E=Math.min(c.count,v.start+v.count);for(let y=x,b=E;y<b;y+=3){let D=c.getX(y),B=c.getX(y+1),L=c.getX(y+2);r=Va(this,l,e,n,d,p,_,D,B,L),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(l))for(let x=0,E=m.length;x<E;x++){let y=m[x],b=l[y.materialIndex],D=Math.max(y.start,v.start),B=Math.min(u.count,Math.min(y.start+y.count,v.start+v.count));for(let L=D,U=B;L<U;L+=3){let I=L,M=L+1,A=L+2;r=Va(this,b,e,n,d,p,_,I,M,A),r&&(r.faceIndex=Math.floor(L/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{let x=Math.max(0,v.start),E=Math.min(u.count,v.start+v.count);for(let y=x,b=E;y<b;y+=3){let D=y,B=y+1,L=y+2;r=Va(this,l,e,n,d,p,_,D,B,L),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}}};function ty(i,e,t,n,r,o,l,c){let u;if(e.side===Cn?u=n.intersectTriangle(l,o,r,!0,c):u=n.intersectTriangle(r,o,l,e.side===vr,c),u===null)return null;za.copy(c),za.applyMatrix4(i.matrixWorld);let d=t.ray.origin.distanceTo(za);return d<t.near||d>t.far?null:{distance:d,point:za.clone(),object:i}}function Va(i,e,t,n,r,o,l,c,u,d){i.getVertexAttribute("position",c,Da),i.getVertexAttribute("position",u,Na),i.getVertexAttribute("position",d,Fa);let p=ty(i,e,t,n,Da,Na,Fa,sf);if(p){let _=new W;po.getBarycoord(sf,Da,Na,Fa,_),r&&(i.getVertexAttribute("uv",c,Ua),i.getVertexAttribute("uv",u,Oa),i.getVertexAttribute("uv",d,Ba),p.uv=new ze().addScaledVector(Ua,_.x).addScaledVector(Oa,_.y).addScaledVector(Ba,_.z)),o&&(i.getVertexAttribute("uv1",c,Ua),i.getVertexAttribute("uv1",u,Oa),i.getVertexAttribute("uv1",d,Ba),p.uv1=new ze().addScaledVector(Ua,_.x).addScaledVector(Oa,_.y).addScaledVector(Ba,_.z)),l&&(i.getVertexAttribute("normal",c,tf),i.getVertexAttribute("normal",u,nf),i.getVertexAttribute("normal",d,rf),p.normal=new W().addScaledVector(tf,_.x).addScaledVector(nf,_.y).addScaledVector(rf,_.z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let m={a:c,b:u,c:d,normal:new W,materialIndex:0};po.getNormal(Da,Na,Fa,m.normal),p.face=m,p.barycoord=_}return p}var _o=class extends wn{constructor(e=null,t=1,n=1,r,o,l,c,u,d=Xt,p=Xt,_,m){super(null,l,c,u,d,p,r,o,_,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vo=class extends tn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cs=new wt,of=new wt,Ga=[],af=new Ri,ny=new wt,to=new on,no=new cr,yo=class extends on{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,ny)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),af.copy(e.boundingBox).applyMatrix4(cs),this.boundingBox.union(af)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),no.copy(e.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(no)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,o=n.length+1,l=e*o+1;for(let c=0;c<n.length;c++)n[c]=r[l+c]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(to.geometry=this.geometry,to.material=this.material,to.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),no.copy(this.boundingSphere),no.applyMatrix4(n),e.ray.intersectsSphere(no)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,cs),of.multiplyMatrices(n,cs),to.matrixWorld=of,to.raycast(e,Ga);for(let l=0,c=Ga.length;l<c;l++){let u=Ga[l];u.instanceId=o,u.object=this,t.push(u)}Ga.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new _o(new Float32Array(r*this.count),r,this.count,Ll,Hn));let o=this.morphTexture.source.data.data,l=0;for(let d=0;d<n.length;d++)l+=n[d];let c=this.geometry.morphTargetsRelative?1:1-l,u=r*e;return o[u]=c,o.set(n,u+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ur=new cr,iy=new ze(.5,.5),Ha=new W,ur=class{constructor(e=new zn,t=new zn,n=new zn,r=new zn,o=new zn,l=new zn){this.planes=[e,t,n,r,o,l]}set(e,t,n,r,o,l){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(r),c[4].copy(o),c[5].copy(l),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kn,n=!1){let r=this.planes,o=e.elements,l=o[0],c=o[1],u=o[2],d=o[3],p=o[4],_=o[5],m=o[6],v=o[7],x=o[8],E=o[9],y=o[10],b=o[11],D=o[12],B=o[13],L=o[14],U=o[15];if(r[0].setComponents(d-l,v-p,b-x,U-D).normalize(),r[1].setComponents(d+l,v+p,b+x,U+D).normalize(),r[2].setComponents(d+c,v+_,b+E,U+B).normalize(),r[3].setComponents(d-c,v-_,b-E,U-B).normalize(),n)r[4].setComponents(u,m,y,L).normalize(),r[5].setComponents(d-u,v-m,b-y,U-L).normalize();else if(r[4].setComponents(d-u,v-m,b-y,U-L).normalize(),t===Kn)r[5].setComponents(d+u,v+m,b+y,U+L).normalize();else if(t===_s)r[5].setComponents(u,m,y,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ur)}intersectsSprite(e){Ur.center.set(0,0,0);let t=iy.distanceTo(e.center);return Ur.radius=.7071067811865476+t,Ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ur)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ha.x=r.normal.x>0?e.max.x:e.min.x,Ha.y=r.normal.y>0?e.max.y:e.min.y,Ha.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ha)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lf=new wt,sl=class i{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let o=t[r];lf.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n[r]===void 0&&(n[r]=new ur),n[r].setFromProjectionMatrix(lf,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ur),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var dr=class extends wn{constructor(e=[],t,n,r,o,l,c,u,d,p,_,m){super(null,l,c,u,d,p,r,o,_,m),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var xo=class extends wn{constructor(e=[],t=Yi,n,r,o,l,c,u,d,p){super(e,t,n,r,o,l,c,u,d,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Br=class extends wn{constructor(e,t,n,r,o,l,c,u,d){super(e,t,n,r,o,l,c,u,d),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qi=class extends wn{constructor(e,t,n=fi,r,o,l,c=Xt,u=Xt,d,p=Ai,_=1){if(p!==Ai&&p!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:_};super(m,r,o,l,c,u,p,n,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},So=class extends qi{constructor(e,t=fi,n=Yi,r,o,l=Xt,c=Xt,u,d=Ai){let p={width:e,height:e,depth:1},_=[p,p,p,p,p,p];super(e,e,t,n,r,o,l,c,u,d),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Mo=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bs=class i extends jn{constructor(e=1,t=1,n=1,r=1,o=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:o,depthSegments:l};let c=this;r=Math.floor(r),o=Math.floor(o),l=Math.floor(l);let u=[],d=[],p=[],_=[],m=0,v=0;x("z","y","x",-1,-1,n,t,e,l,o,0),x("z","y","x",1,-1,n,t,-e,l,o,1),x("x","z","y",1,1,e,n,t,r,l,2),x("x","z","y",1,-1,e,n,-t,r,l,3),x("x","y","z",1,-1,e,t,n,r,o,4),x("x","y","z",-1,-1,e,t,-n,r,o,5),this.setIndex(u),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(p,3)),this.setAttribute("uv",new Zt(_,2));function x(E,y,b,D,B,L,U,I,M,A,V){let k=L/M,X=U/A,O=L/2,G=U/2,j=I/2,ne=M+1,le=A+1,J=0,pe=0,se=new W;for(let _e=0;_e<le;_e++){let Oe=_e*X-G;for(let Ge=0;Ge<ne;Ge++){let ae=Ge*k-O;se[E]=ae*D,se[y]=Oe*B,se[b]=j,d.push(se.x,se.y,se.z),se[E]=0,se[y]=0,se[b]=I>0?1:-1,p.push(se.x,se.y,se.z),_.push(Ge/M),_.push(1-_e/A),J+=1}}for(let _e=0;_e<A;_e++)for(let Oe=0;Oe<M;Oe++){let Ge=m+Oe+ne*_e,ae=m+Oe+ne*(_e+1),ee=m+(Oe+1)+ne*(_e+1),Se=m+(Oe+1)+ne*_e;u.push(Ge,ae,Se),u.push(ae,ee,Se),pe+=6}c.addGroup(v,pe,V),v+=pe,m+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),o=0;t.push(0);for(let l=1;l<=e;l++)n=this.getPoint(l/e),o+=n.distanceTo(r),t.push(o),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,o=n.length,l;t?l=t:l=e*n[o-1];let c=0,u=o-1,d;for(;c<=u;)if(r=Math.floor(c+(u-c)/2),d=n[r]-l,d<0)c=r+1;else if(d>0)u=r-1;else{u=r;break}if(r=u,n[r]===l)return r/(o-1);let p=n[r],m=n[r+1]-p,v=(l-p)/m;return(r+v)/(o-1)}getTangent(e,t){let r=e-1e-4,o=e+1e-4;r<0&&(r=0),o>1&&(o=1);let l=this.getPoint(r),c=this.getPoint(o),u=t||(l.isVector2?new ze:new W);return u.copy(c).sub(l).normalize(),u}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],o=[],l=[],c=new W,u=new wt;for(let v=0;v<=e;v++){let x=v/e;r[v]=this.getTangentAt(x,new W)}o[0]=new W,l[0]=new W;let d=Number.MAX_VALUE,p=Math.abs(r[0].x),_=Math.abs(r[0].y),m=Math.abs(r[0].z);p<=d&&(d=p,n.set(1,0,0)),_<=d&&(d=_,n.set(0,1,0)),m<=d&&n.set(0,0,1),c.crossVectors(r[0],n).normalize(),o[0].crossVectors(r[0],c),l[0].crossVectors(r[0],o[0]);for(let v=1;v<=e;v++){if(o[v]=o[v-1].clone(),l[v]=l[v-1].clone(),c.crossVectors(r[v-1],r[v]),c.length()>Number.EPSILON){c.normalize();let x=Math.acos(ct(r[v-1].dot(r[v]),-1,1));o[v].applyMatrix4(u.makeRotationAxis(c,x))}l[v].crossVectors(r[v],o[v])}if(t===!0){let v=Math.acos(ct(o[0].dot(o[e]),-1,1));v/=e,r[0].dot(c.crossVectors(o[0],o[e]))>0&&(v=-v);for(let x=1;x<=e;x++)o[x].applyMatrix4(u.makeRotationAxis(r[x],v*x)),l[x].crossVectors(r[x],o[x])}return{tangents:r,normals:o,binormals:l}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},bo=class extends Qn{constructor(e=0,t=0,n=1,r=1,o=0,l=Math.PI*2,c=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=l,this.aClockwise=c,this.aRotation=u}getPoint(e,t=new ze){let n=t,r=Math.PI*2,o=this.aEndAngle-this.aStartAngle,l=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(l?o=0:o=r),this.aClockwise===!0&&!l&&(o===r?o=-r:o=o-r);let c=this.aStartAngle+e*o,u=this.aX+this.xRadius*Math.cos(c),d=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let p=Math.cos(this.aRotation),_=Math.sin(this.aRotation),m=u-this.aX,v=d-this.aY;u=m*p-v*_+this.aX,d=m*_+v*p+this.aY}return n.set(u,d)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ol=class extends bo{constructor(e,t,n,r,o,l){super(e,t,n,n,r,o,l),this.isArcCurve=!0,this.type="ArcCurve"}};function Zh(){let i=0,e=0,t=0,n=0;function r(o,l,c,u){i=o,e=c,t=-3*o+3*l-2*c-u,n=2*o-2*l+c+u}return{initCatmullRom:function(o,l,c,u,d){r(l,c,d*(c-o),d*(u-l))},initNonuniformCatmullRom:function(o,l,c,u,d,p,_){let m=(l-o)/d-(c-o)/(d+p)+(c-l)/p,v=(c-l)/p-(u-l)/(p+_)+(u-c)/_;m*=p,v*=p,r(l,c,m,v)},calc:function(o){let l=o*o,c=l*o;return i+e*o+t*l+n*c}}}var cf=new W,hf=new W,hh=new Zh,uh=new Zh,dh=new Zh,ws=class extends Qn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,o=r.length,l=(o-(this.closed?0:1))*e,c=Math.floor(l),u=l-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/o)+1)*o:u===0&&c===o-1&&(c=o-2,u=1);let d,p;this.closed||c>0?d=r[(c-1)%o]:(hf.subVectors(r[0],r[1]).add(r[0]),d=hf);let _=r[c%o],m=r[(c+1)%o];if(this.closed||c+2<o?p=r[(c+2)%o]:(cf.subVectors(r[o-1],r[o-2]).add(r[o-1]),p=cf),this.curveType==="centripetal"||this.curveType==="chordal"){let v=this.curveType==="chordal"?.5:.25,x=Math.pow(d.distanceToSquared(_),v),E=Math.pow(_.distanceToSquared(m),v),y=Math.pow(m.distanceToSquared(p),v);E<1e-4&&(E=1),x<1e-4&&(x=E),y<1e-4&&(y=E),hh.initNonuniformCatmullRom(d.x,_.x,m.x,p.x,x,E,y),uh.initNonuniformCatmullRom(d.y,_.y,m.y,p.y,x,E,y),dh.initNonuniformCatmullRom(d.z,_.z,m.z,p.z,x,E,y)}else this.curveType==="catmullrom"&&(hh.initCatmullRom(d.x,_.x,m.x,p.x,this.tension),uh.initCatmullRom(d.y,_.y,m.y,p.y,this.tension),dh.initCatmullRom(d.z,_.z,m.z,p.z,this.tension));return n.set(hh.calc(u),uh.calc(u),dh.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new W().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function uf(i,e,t,n,r){let o=(n-e)*.5,l=(r-t)*.5,c=i*i,u=i*c;return(2*t-2*n+o+l)*u+(-3*t+3*n-2*o-l)*c+o*i+t}function ry(i,e){let t=1-i;return t*t*e}function sy(i,e){return 2*(1-i)*i*e}function oy(i,e){return i*i*e}function so(i,e,t,n){return ry(i,e)+sy(i,t)+oy(i,n)}function ay(i,e){let t=1-i;return t*t*t*e}function ly(i,e){let t=1-i;return 3*t*t*i*e}function cy(i,e){return 3*(1-i)*i*i*e}function hy(i,e){return i*i*i*e}function oo(i,e,t,n,r){return ay(i,e)+ly(i,t)+cy(i,n)+hy(i,r)}var al=class extends Qn{constructor(e=new ze,t=new ze,n=new ze,r=new ze){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ze){let n=t,r=this.v0,o=this.v1,l=this.v2,c=this.v3;return n.set(oo(e,r.x,o.x,l.x,c.x),oo(e,r.y,o.y,l.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ll=class extends Qn{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,o=this.v1,l=this.v2,c=this.v3;return n.set(oo(e,r.x,o.x,l.x,c.x),oo(e,r.y,o.y,l.y,c.y),oo(e,r.z,o.z,l.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cl=class extends Qn{constructor(e=new ze,t=new ze){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ze){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ze){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends Qn{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends Qn{constructor(e=new ze,t=new ze,n=new ze){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ze){let n=t,r=this.v0,o=this.v1,l=this.v2;return n.set(so(e,r.x,o.x,l.x),so(e,r.y,o.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends Qn{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,o=this.v1,l=this.v2;return n.set(so(e,r.x,o.x,l.x),so(e,r.y,o.y,l.y),so(e,r.z,o.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dl=class extends Qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ze){let n=t,r=this.points,o=(r.length-1)*e,l=Math.floor(o),c=o-l,u=r[l===0?l:l-1],d=r[l],p=r[l>r.length-2?r.length-1:l+1],_=r[l>r.length-3?r.length-1:l+2];return n.set(uf(c,u.x,d.x,p.x,_.x),uf(c,u.y,d.y,p.y,_.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ze().fromArray(r))}return this}},uy=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:ws,CubicBezierCurve:al,CubicBezierCurve3:ll,EllipseCurve:bo,LineCurve:cl,LineCurve3:hl,QuadraticBezierCurve:ul,QuadraticBezierCurve3:wo,SplineCurve:dl});var Ci=class i extends jn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let o=e/2,l=t/2,c=Math.floor(n),u=Math.floor(r),d=c+1,p=u+1,_=e/c,m=t/u,v=[],x=[],E=[],y=[];for(let b=0;b<p;b++){let D=b*m-l;for(let B=0;B<d;B++){let L=B*_-o;x.push(L,-D,0),E.push(0,0,1),y.push(B/c),y.push(1-b/u)}}for(let b=0;b<u;b++)for(let D=0;D<c;D++){let B=D+d*b,L=D+d*(b+1),U=D+1+d*(b+1),I=D+1+d*b;v.push(B,L,I),v.push(L,U,I)}this.setIndex(v),this.setAttribute("position",new Zt(x,3)),this.setAttribute("normal",new Zt(E,3)),this.setAttribute("uv",new Zt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var di=class i extends jn{constructor(e=1,t=32,n=16,r=0,o=Math.PI*2,l=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:o,thetaStart:l,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(l+c,Math.PI),d=0,p=[],_=new W,m=new W,v=[],x=[],E=[],y=[];for(let b=0;b<=n;b++){let D=[],B=b/n,L=l+B*c,U=e*Math.cos(L),I=Math.sqrt(e*e-U*U),M=0;b===0&&l===0?M=.5/t:b===n&&u===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){let V=A/t,k=r+V*o;_.x=-I*Math.cos(k),_.y=U,_.z=I*Math.sin(k),x.push(_.x,_.y,_.z),m.copy(_).normalize(),E.push(m.x,m.y,m.z),y.push(V+M,1-B),D.push(d++)}p.push(D)}for(let b=0;b<n;b++)for(let D=0;D<t;D++){let B=p[b][D+1],L=p[b][D],U=p[b+1][D],I=p[b+1][D+1];(b!==0||l>0)&&v.push(B,L,I),(b!==n-1||u<Math.PI)&&v.push(L,U,I)}this.setIndex(v),this.setAttribute("position",new Zt(x,3)),this.setAttribute("normal",new Zt(E,3)),this.setAttribute("uv",new Zt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Eo=class i extends jn{constructor(e=new wo(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,r=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:o};let l=e.computeFrenetFrames(t,o);this.tangents=l.tangents,this.normals=l.normals,this.binormals=l.binormals;let c=new W,u=new W,d=new ze,p=new W,_=[],m=[],v=[],x=[];E(),this.setIndex(x),this.setAttribute("position",new Zt(_,3)),this.setAttribute("normal",new Zt(m,3)),this.setAttribute("uv",new Zt(v,2));function E(){for(let B=0;B<t;B++)y(B);y(o===!1?t:0),D(),b()}function y(B){p=e.getPointAt(B/t,p);let L=l.normals[B],U=l.binormals[B];for(let I=0;I<=r;I++){let M=I/r*Math.PI*2,A=Math.sin(M),V=-Math.cos(M);u.x=V*L.x+A*U.x,u.y=V*L.y+A*U.y,u.z=V*L.z+A*U.z,u.normalize(),m.push(u.x,u.y,u.z),c.x=p.x+n*u.x,c.y=p.y+n*u.y,c.z=p.z+n*u.z,_.push(c.x,c.y,c.z)}}function b(){for(let B=1;B<=t;B++)for(let L=1;L<=r;L++){let U=(r+1)*(B-1)+(L-1),I=(r+1)*B+(L-1),M=(r+1)*B+L,A=(r+1)*(B-1)+L;x.push(U,I,A),x.push(I,M,A)}}function D(){for(let B=0;B<=t;B++)for(let L=0;L<=r;L++)d.x=B/t,d.y=L/r,v.push(d.x,d.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new uy[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var To=class extends $i{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new it(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Wr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(df(r))r.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(df(r[0])){let o=[];for(let l=0,c=r.length;l<c;l++)o[l]=r[l].clone();e[t][n]=o}else e[t][n]=r.slice();else e[t][n]=r}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=Wr(i[t]);for(let r in n)e[r]=n[r]}return e}function df(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function dy(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Jh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var rp={clone:Wr,merge:En},fy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,py=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pi=class extends $i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fy,this.fragmentShader=py,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wr(e.uniforms),this.uniformsGroups=dy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let l=this.uniforms[r].value;l&&l.isTexture?t.uniforms[r]={type:"t",value:l.toJSON(e).uuid}:l&&l.isColor?t.uniforms[r]={type:"c",value:l.getHex()}:l&&l.isVector2?t.uniforms[r]={type:"v2",value:l.toArray()}:l&&l.isVector3?t.uniforms[r]={type:"v3",value:l.toArray()}:l&&l.isVector4?t.uniforms[r]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?t.uniforms[r]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?t.uniforms[r]={type:"m4",value:l.toArray()}:t.uniforms[r]={value:l}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new it().setHex(r.value);break;case"v2":this.uniforms[n].value=new ze().fromArray(r.value);break;case"v3":this.uniforms[n].value=new W().fromArray(r.value);break;case"v4":this.uniforms[n].value=new zt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new st().fromArray(r.value);break;case"m4":this.uniforms[n].value=new wt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fl=class extends Pi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ii=class extends $i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var pl=class extends $i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ml=class extends $i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Wa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var fr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],o=t[n-1];e:{t:{let l;n:{i:if(!(e<r)){for(let c=n+2;;){if(r===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(o=r,r=t[++n],e<r)break t}l=t.length;break n}if(!(e>=o)){let c=t[1];e<c&&(n=2,o=c);for(let u=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(r=o,o=t[--n-1],e>=o)break t}l=n,n=0;break n}break e}for(;n<l;){let c=n+l>>>1;e<t[c]?l=c:n=c+1}if(r=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,r)}return this.interpolate_(n,o,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,o=e*r;for(let l=0;l!==r;++l)t[l]=n[o+l];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gl=class extends fr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mh,endingEnd:mh}}intervalChanged_(e,t,n){let r=this.parameterPositions,o=e-2,l=e+1,c=r[o],u=r[l];if(c===void 0)switch(this.getSettings_().endingStart){case gh:o=e,c=2*t-n;break;case _h:o=r.length-2,c=t+r[o]-r[o+1];break;default:o=e,c=n}if(u===void 0)switch(this.getSettings_().endingEnd){case gh:l=e,u=2*n-t;break;case _h:l=1,u=n+r[1]-r[0];break;default:l=e-1,u=t}let d=(n-t)*.5,p=this.valueSize;this._weightPrev=d/(t-c),this._weightNext=d/(u-n),this._offsetPrev=o*p,this._offsetNext=l*p}interpolate_(e,t,n,r){let o=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=e*c,d=u-c,p=this._offsetPrev,_=this._offsetNext,m=this._weightPrev,v=this._weightNext,x=(n-t)/(r-t),E=x*x,y=E*x,b=-m*y+2*m*E-m*x,D=(1+m)*y+(-1.5-2*m)*E+(-.5+m)*x+1,B=(-1-v)*y+(1.5+v)*E+.5*x,L=v*y-v*E;for(let U=0;U!==c;++U)o[U]=b*l[p+U]+D*l[d+U]+B*l[u+U]+L*l[_+U];return o}},_l=class extends fr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let o=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=e*c,d=u-c,p=(n-t)/(r-t),_=1-p;for(let m=0;m!==c;++m)o[m]=l[d+m]*_+l[u+m]*p;return o}},vl=class extends fr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yl=class extends fr{interpolate_(e,t,n,r){let o=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=e*c,d=u-c,p=this.inTangents,_=this.outTangents;if(!p||!_){let x=(n-t)/(r-t),E=1-x;for(let y=0;y!==c;++y)o[y]=l[d+y]*E+l[u+y]*x;return o}let m=c*2,v=e-1;for(let x=0;x!==c;++x){let E=l[d+x],y=l[u+x],b=v*m+x*2,D=_[b],B=_[b+1],L=e*m+x*2,U=p[L],I=p[L+1],M=gy(n,t,D,U,r);o[x]=sp(M,E,B,I,y)}return o}};function sp(i,e,t,n,r){let o=1-i;return o*o*o*e+3*o*o*i*t+3*o*i*i*n+i*i*i*r}function my(i,e,t,n,r){let o=1-i;return 3*o*o*(t-e)+6*o*i*(n-t)+3*i*i*(r-n)}function gy(i,e,t,n,r){let o=(i-e)/(r-e);for(let l=0;l<8;l++){let c=sp(o,e,t,n,r)-i;if(Math.abs(c)<1e-10)break;let u=my(o,e,t,n,r);if(Math.abs(u)<1e-10)break;o=Math.max(0,Math.min(1,o-c/u))}return o}var Gn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hs(t,this.TimeBufferType),this.values=hs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hs(e.times,Array),values:hs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Wa(e.settings)&&(n.settings={inTangents:hs(e.settings.inTangents,Array),outTangents:hs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Or:t=this.InterpolantFactoryMethodDiscrete;break;case gs:t=this.InterpolantFactoryMethodLinear;break;case Ya:t=this.InterpolantFactoryMethodSmooth;break;case ph:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return gs;case this.InterpolantFactoryMethodSmooth:return Ya;case this.InterpolantFactoryMethodBezier:return ph}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Wa(this.settings)&&(ff(this.settings.inTangents,e),ff(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Wa(this.settings)&&(pf(this.settings.inTangents,e),pf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,o=0,l=r-1;for(;o!==r&&n[o]<e;)++o;for(;l!==-1&&n[l]>t;)--l;if(++l,o!==0||l!==r){o>=l&&(l=Math.max(l,1),o=l-1);let c=this.getValueSize();this.times=n.slice(o,l),this.values=this.values.slice(o*c,l*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,o=n.length;o===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let l=null;for(let c=0;c!==o;c++){let u=n[c];if(typeof u=="number"&&isNaN(u)){nt("KeyframeTrack: Time is not a valid number.",this,c,u),e=!1;break}if(l!==null&&l>u){nt("KeyframeTrack: Out of order keys.",this,c,u,l),e=!1;break}l=u}if(r!==void 0&&Mv(r))for(let c=0,u=r.length;c!==u;++c){let d=r[c];if(isNaN(d)){nt("KeyframeTrack: Value is not a valid number.",this,c,d),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ya,o=e.length-1,l=1;for(let c=1;c<o;++c){let u=!1,d=e[c],p=e[c+1];if(d!==p&&(c!==1||d!==e[0]))if(r)u=!0;else{let _=c*n,m=_-n,v=_+n;for(let x=0;x!==n;++x){let E=t[_+x];if(E!==t[m+x]||E!==t[v+x]){u=!0;break}}}if(u){if(c!==l){e[l]=e[c];let _=c*n,m=l*n;for(let v=0;v!==n;++v)t[m+v]=t[_+v]}++l}}if(o>0){e[l]=e[o];for(let c=o*n,u=l*n,d=0;d!==n;++d)t[u+d]=t[c+d];++l}return l!==e.length?(this.times=e.slice(0,l),this.values=t.slice(0,l*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Wa(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function ff(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function pf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=gs;var pr=class extends Gn{constructor(e,t,n){super(e,t,n)}};pr.prototype.ValueTypeName="bool";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=Or;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends Gn{constructor(e,t,n,r){super(e,t,n,r)}};xl.prototype.ValueTypeName="color";var Sl=class extends Gn{constructor(e,t,n,r){super(e,t,n,r)}};Sl.prototype.ValueTypeName="number";var Ml=class extends fr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let o=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=(n-t)/(r-t),d=e*c;for(let p=d+c;d!==p;d+=4)Sn.slerpFlat(o,0,l,d-c,l,d,u);return o}},Ao=class extends Gn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};Ao.prototype.ValueTypeName="quaternion";Ao.prototype.InterpolantFactoryMethodSmooth=void 0;var mr=class extends Gn{constructor(e,t,n){super(e,t,n)}};mr.prototype.ValueTypeName="string";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=Or;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends Gn{constructor(e,t,n,r){super(e,t,n,r)}};bl.prototype.ValueTypeName="vector";var wl=class{constructor(e,t,n){let r=this,o=!1,l=0,c=0,u,d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(p){c++,o===!1&&r.onStart!==void 0&&r.onStart(p,l,c),o=!0},this.itemEnd=function(p){l++,r.onProgress!==void 0&&r.onProgress(p,l,c),l===c&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,_){return d.push(p,_),this},this.removeHandler=function(p){let _=d.indexOf(p);return _!==-1&&d.splice(_,2),this},this.getHandler=function(p){for(let _=0,m=d.length;_<m;_+=2){let v=d[_],x=d[_+1];if(v.global&&(v.lastIndex=0),v.test(p))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},op=new wl,El=class{constructor(e){this.manager=e!==void 0?e:op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,o){n.load(e,r,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};El.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ro=class extends Ln{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Co=class extends Ro{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},fh=new wt,mf=new W,gf=new W,Tl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;mf.setFromMatrixPosition(e.matrixWorld),t.position.copy(mf),gf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){fh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fh,e.coordinateSystem,e.reversedDepth);let o=this._frameExtents,l=r?r.z/o.x:1,c=r?r.w/o.y:1,u=r?r.x/o.x:0,d=r?r.y/o.y:0;e.coordinateSystem===_s||e.reversedDepth?t.set(.5*l,0,0,.5*l+u,0,.5*c,0,.5*c+d,0,0,1,0,0,0,0,1):t.set(.5*l,0,0,.5*l+u,0,.5*c,0,.5*c+d,0,0,.5,.5,0,0,0,1),t.multiply(fh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xa=new W,$a=new Sn,Ei=new W,Po=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xa,$a,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,$a,Ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Xa,$a,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,$a,Ei.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},or=new W,_f=new ze,vf=new ze,Rn=class extends Po{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(or.x,or.y).multiplyScalar(-e/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(or.x,or.y).multiplyScalar(-e/or.z)}getViewSize(e,t){return this.getViewBounds(e,_f,vf),t.subVectors(vf,_f)}setViewOffset(e,t,n,r,o,l){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(io*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,o=-.5*r,l=this.view;if(this.view!==null&&this.view.enabled){let u=l.fullWidth,d=l.fullHeight;o+=l.offsetX*r/u,t-=l.offsetY*n/d,r*=l.width/u,n*=l.height/d}let c=this.filmOffset;c!==0&&(o+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Io=class extends Po{constructor(e=-1,t=1,n=1,r=-1,o=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=o,this.far=l,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,o,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=n-e,l=n+e,c=r+t,u=r-t;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=d*this.view.offsetX,l=o+d*this.view.width,c-=p*this.view.offsetY,u=c-p*this.view.height}this.projectionMatrix.makeOrthographic(o,l,c,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vh=class extends Tl{constructor(){super(new Io(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lo=class extends Ro{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new vh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var us=-90,ds=1,Es=class extends Ln{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Rn(us,ds,e,t);r.layers=this.layers,this.add(r);let o=new Rn(us,ds,e,t);o.layers=this.layers,this.add(o);let l=new Rn(us,ds,e,t);l.layers=this.layers,this.add(l);let c=new Rn(us,ds,e,t);c.layers=this.layers,this.add(c);let u=new Rn(us,ds,e,t);u.layers=this.layers,this.add(u);let d=new Rn(us,ds,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,o,l,c,u]=t;for(let d of t)this.remove(d);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===_s)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,l,c,u,d,p]=this.children,_=e.getRenderTarget(),m=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let E=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,1,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,2,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(n,4,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),n.texture.mipmapsAutoUpdate=E,e.setRenderTarget(n,5,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(_,m,v),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Al=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Kh="\\[\\]\\.:\\/",_y=new RegExp("["+Kh+"]","g"),jh="[^"+Kh+"]",vy="[^"+Kh.replace("\\.","")+"]",yy=/((?:WC+[\/:])*)/.source.replace("WC",jh),xy=/(WCOD+)?/.source.replace("WCOD",vy),Sy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jh),My=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jh),by=new RegExp("^"+yy+xy+Sy+My+"$"),wy=["material","materials","bones","map"],qa=["__proto__","constructor","prototype"],yh=class{constructor(e,t,n){let r=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=n.length;r!==o;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_y,"")}static parseTrackName(e){let t=by.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let o=n.nodeName.substring(r+1);wy.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(o){for(let l=0;l<o.length;l++){let c=o[l];if(c.name===t||c.uuid===t)return c;let u=n(c.children);if(u)return u}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,o=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(qa.includes(n)||qa.includes(t.objectIndex)||qa.includes(r)||qa.includes(o)){nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let d=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===d){d=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(d!==void 0){if(e[d]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}let l=e[r];if(l===void 0){let d=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+d+"."+r+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}if(l[o]===void 0){nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}u=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=o}else l.fromArray!==void 0&&l.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(u=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=yh;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fE=new Float32Array(1);var Ts=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ct(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ct(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var xh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let o=this.elements;return o[0]=e,o[2]=t,o[1]=n,o[3]=r,this}};var Do=class extends ui{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Qh(i,e,t,n){let r=Ey(n);switch(t){case zh:return i*e;case Ll:return i*e/r.components*r.byteLength;case Dl:return i*e/r.components*r.byteLength;case xr:return i*e*2/r.components*r.byteLength;case Nl:return i*e*2/r.components*r.byteLength;case Vh:return i*e*3/r.components*r.byteLength;case Wn:return i*e*4/r.components*r.byteLength;case Fl:return i*e*4/r.components*r.byteLength;case Oo:case Bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ko:case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:case kl:return Math.max(i,16)*Math.max(e,8)/4;case Ul:case Bl:return Math.max(i,8)*Math.max(e,8)/2;case zl:case Vl:case Hl:case Wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gl:case Vo:case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case oc:case ac:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case cc:case hc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Go:case uc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ey(i){switch(i){case Dn:case Uh:return{byteLength:1,components:1};case Ps:case Oh:case pi:return{byteLength:2,components:1};case Pl:case Il:return{byteLength:2,components:4};case fi:case Cl:case Hn:return{byteLength:4,components:1};case Bh:case kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Rp(){let i=null,e=!1,t=null,n=null;function r(o,l){n=i.requestAnimationFrame(r),t(o,l)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function Ty(i){let e=new WeakMap;function t(u,d){let p=u.array,_=u.usage,m=p.byteLength,v=i.createBuffer();i.bindBuffer(d,v),i.bufferData(d,p,_),u.onUploadCallback();let x;if(p instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)x=i.HALF_FLOAT;else if(p instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)x=i.SHORT;else if(p instanceof Uint32Array)x=i.UNSIGNED_INT;else if(p instanceof Int32Array)x=i.INT;else if(p instanceof Int8Array)x=i.BYTE;else if(p instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:v,type:x,bytesPerElement:p.BYTES_PER_ELEMENT,version:u.version,size:m}}function n(u,d,p){let _=d.array,m=d.updateRanges;if(i.bindBuffer(p,u),m.length===0)i.bufferSubData(p,0,_);else{m.sort(r);let v=0;for(let x=1;x<m.length;x++){let E=m[v],y=m[x];y.start<=E.start+E.count+1?E.count=Math.max(E.count,y.start+y.count-E.start):(++v,m[v]=y)}m.length=v+1;for(let x=0,E=m.length;x<E;x++){let y=m[x];i.bufferSubData(p,y.start*_.BYTES_PER_ELEMENT,_,y.start,y.count)}d.clearUpdateRanges()}d.onUploadCallback()}function r(u,d){return u.start-d.start}function o(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function l(u){u.isInterleavedBufferAttribute&&(u=u.data);let d=e.get(u);d&&(i.deleteBuffer(d.buffer),e.delete(u))}function c(u,d){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let _=e.get(u);(!_||_.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let p=e.get(u);if(p===void 0)e.set(u,t(u,d));else if(p.version<u.version){if(p.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,u,d),p.version=u.version}}return{get:o,remove:l,update:c}}var Ay=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ry=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Cy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Py=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Iy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ly=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dy=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Ny=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fy=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Uy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Oy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,By=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ky=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,zy=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Vy=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Gy=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Hy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$y=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Jy=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ky=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,jy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,sx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ox=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ux=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,px=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_x=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,vx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,yx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,wx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Ex=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ax=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ux=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Hx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Xx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,$x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tS=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,nS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,oS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,aS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lS=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,cS=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,hS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,uS=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,dS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fS=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,pS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mS=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,gS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_S=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yS=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,xS=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,SS=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,MS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ES=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,TS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,AS=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CS=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,IS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,DS=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,NS=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,FS=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,US=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,OS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BS=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kS=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,VS=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,GS=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,HS=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,WS=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,XS=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$S=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,qS=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,YS=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ZS=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,JS=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,KS=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jS=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,QS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,tM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,nM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,iM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,dt={alphahash_fragment:Ay,alphahash_pars_fragment:Ry,alphamap_fragment:Cy,alphamap_pars_fragment:Py,alphatest_fragment:Iy,alphatest_pars_fragment:Ly,aomap_fragment:Dy,aomap_pars_fragment:Ny,batching_pars_vertex:Fy,batching_vertex:Uy,begin_vertex:Oy,beginnormal_vertex:By,bsdfs:ky,iridescence_fragment:zy,bumpmap_pars_fragment:Vy,clipping_planes_fragment:Gy,clipping_planes_pars_fragment:Hy,clipping_planes_pars_vertex:Wy,clipping_planes_vertex:Xy,color_fragment:$y,color_pars_fragment:qy,color_pars_vertex:Yy,color_vertex:Zy,common:Jy,defaultnormal_vertex:Ky,displacementmap_pars_vertex:jy,displacementmap_vertex:Qy,emissivemap_fragment:ex,emissivemap_pars_fragment:tx,colorspace_fragment:nx,colorspace_pars_fragment:ix,envmap_fragment:rx,envmap_common_pars_fragment:sx,envmap_pars_fragment:ox,envmap_pars_vertex:ax,envmap_physical_pars_fragment:vx,envmap_vertex:lx,fog_vertex:cx,fog_pars_vertex:hx,fog_fragment:ux,fog_pars_fragment:dx,gradientmap_pars_fragment:fx,lightmap_pars_fragment:px,lights_lambert_fragment:mx,lights_lambert_pars_fragment:gx,lights_pars_begin:_x,lights_toon_fragment:yx,lights_toon_pars_fragment:xx,lights_phong_fragment:Sx,lights_phong_pars_fragment:Mx,lights_physical_fragment:bx,lights_physical_pars_fragment:wx,lights_fragment_begin:Ex,lights_fragment_maps:Tx,lights_fragment_end:Ax,lightprobes_pars_fragment:Rx,logdepthbuf_fragment:Cx,logdepthbuf_pars_fragment:Px,logdepthbuf_pars_vertex:Ix,logdepthbuf_vertex:Lx,map_fragment:Dx,map_pars_fragment:Nx,map_particle_fragment:Fx,map_particle_pars_fragment:Ux,metalnessmap_fragment:Ox,metalnessmap_pars_fragment:Bx,morphinstance_vertex:kx,morphcolor_vertex:zx,morphnormal_vertex:Vx,morphtarget_pars_vertex:Gx,morphtarget_vertex:Hx,normal_fragment_begin:Wx,normal_fragment_maps:Xx,normal_pars_fragment:$x,normal_pars_vertex:qx,normal_vertex:Yx,normalmap_pars_fragment:Zx,clearcoat_normal_fragment_begin:Jx,clearcoat_normal_fragment_maps:Kx,clearcoat_pars_fragment:jx,iridescence_pars_fragment:Qx,opaque_fragment:eS,packing:tS,premultiplied_alpha_fragment:nS,project_vertex:iS,dithering_fragment:rS,dithering_pars_fragment:sS,roughnessmap_fragment:oS,roughnessmap_pars_fragment:aS,shadowmap_pars_fragment:lS,shadowmap_pars_vertex:cS,shadowmap_vertex:hS,shadowmask_pars_fragment:uS,skinbase_vertex:dS,skinning_pars_vertex:fS,skinning_vertex:pS,skinnormal_vertex:mS,specularmap_fragment:gS,specularmap_pars_fragment:_S,tonemapping_fragment:vS,tonemapping_pars_fragment:yS,transmission_fragment:xS,transmission_pars_fragment:SS,uv_pars_fragment:MS,uv_pars_vertex:bS,uv_vertex:wS,worldpos_vertex:ES,background_vert:TS,background_frag:AS,backgroundCube_vert:RS,backgroundCube_frag:CS,cube_vert:PS,cube_frag:IS,depth_vert:LS,depth_frag:DS,distance_vert:NS,distance_frag:FS,equirect_vert:US,equirect_frag:OS,linedashed_vert:BS,linedashed_frag:kS,meshbasic_vert:zS,meshbasic_frag:VS,meshlambert_vert:GS,meshlambert_frag:HS,meshmatcap_vert:WS,meshmatcap_frag:XS,meshnormal_vert:$S,meshnormal_frag:qS,meshphong_vert:YS,meshphong_frag:ZS,meshphysical_vert:JS,meshphysical_frag:KS,meshtoon_vert:jS,meshtoon_frag:QS,points_vert:eM,points_frag:tM,shadow_vert:nM,shadow_frag:iM,sprite_vert:rM,sprite_frag:sM},$o=class extends Vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new xo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new bs(5,5,5),o=new Pi({name:"CubemapFromEquirect",uniforms:Wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:zr});o.uniforms.tEquirect.value=t;let l=new on(r,o),c=t.minFilter;return t.minFilter===Zi&&(t.minFilter=xn),new Es(1,10,this).update(e,l),t.minFilter=c,l.geometry.dispose(),l.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let o=e.getRenderTarget();for(let l=0;l<6;l++)e.setRenderTarget(this,l),e.clear(t,n,r);e.setRenderTarget(o)}},mc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Es(1,10,null),this._boxMesh=new on(new bs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Yi||e.mapping===yr?(this._cubemapMaterial===null&&(this._cubemapMaterial=lp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ap(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,o=this._cubeCamera;r.material=n,o.renderTarget=e,o.activeMipmapLevel=t;let l=e.width>>t;e.viewport.set(0,0,l,l),o.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ap(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gc(i,e,t){return new $o(i,{minFilter:Zi,generateMipmaps:e,type:pi,colorSpace:ao,depthBuffer:t})}function Ds(i,e,t){return new Pi({name:i,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:Cn,blending:zr,depthTest:!1,depthWrite:!1})}function ap(i){return Ds(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function lp(i){return Ds(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var oM=256,cp=256,aM=512,nu=class{constructor(e){this._cubeMapGenerator=new mc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,o=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,l=Math.min(Math.max(Ho(6/o),16),oM),c=Math.min(2*l,cp),u=2/c,d=2/l,p=Math.max(Math.sqrt(Math.max(o*o-d*d/3-u*u/6,0)),.25*d);n!==null&&n.width!==l&&(n.dispose(),n=null),n===null&&(n=gc(l,!1,!1),n.texture.minFilter=xn);let _=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=lM());let m=this._blurMaterial.uniforms;return m.envMap.value=_.texture,m.falloff.value=-.5/(p*p),m.level.value=Math.log2(_.width/c),m.sourceSize.value=c,m.radius.value=l>16?Math.ceil(4*p/u):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Yi||e.mapping===yr?t[0].width||t[0].image.width:t.width/8,o=Math.min(Math.max(Ho(r),cp),aM);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gc(o,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function lM(){return Ds("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ke={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Ni={basic:{uniforms:En([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:En([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:En([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:En([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:En([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new it(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:En([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:En([ke.points,ke.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:En([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:En([ke.common,ke.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:En([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:En([ke.sprite,ke.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:En([ke.common,ke.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:En([ke.lights,ke.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Ni.physical={uniforms:En([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var fc={r:0,b:0,g:0},cM=new wt,Cp=new st;Cp.set(-1,0,0,0,1,0,0,0,1);function hM(i,e,t,n,r,o){let l=new it(0),c=r===!0?0:1,u,d,p=null,_=0,m=null,v=new WeakMap,x=null;function E(U){let I=U.isScene===!0?U.background:null;if(I&&I.isTexture){let M=I.mapping;(M===Yi||M===yr||M===No||M===Fo)&&U.backgroundBlurriness>0&&I.isPMREMTexture===!1?I=y(U):I=e.get(I)}return I}function y(U){let I=U.background,M=v.get(U);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},v.set(U,M));let A=U.backgroundBlurriness;if(M.texture!==I||M.version!==I.pmremVersion||M.blurriness!==A){let V=I.image;if(!(V&&(I.isCubeTexture===!0?V.length===6&&V.includes(void 0)===!1:V.height>0)))return null;x===null&&(x=new nu(i)),M.renderTarget=x.fromTexture(I,A,M.renderTarget),M.texture!==I&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),I.addEventListener("dispose",M.onTextureDispose),M.texture=I),M.version=I.pmremVersion,M.blurriness=A}return M.renderTarget.texture}function b(U){let I=!1,M=E(U);M===null?B(l,c):M&&M.isColor&&(B(M,1),I=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(i.autoClear||I)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function D(U,I){let M=E(I);M&&M.isCubeTexture?(d===void 0&&(d=new on(new bs(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:Wr(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,V,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),d.material.uniforms.envMap.value=M,d.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(cM.makeRotationFromEuler(I.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(Cp),d.material.toneMapped=_t.getTransfer(M.colorSpace)!==Lt,(p!==M||_!==M.version||m!==i.toneMapping)&&(d.material.needsUpdate=!0,p=M,_=M.version,m=i.toneMapping),d.layers.enableAll(),U.unshift(d,d.geometry,d.material,0,0,null)):M&&M.isTexture&&(u===void 0&&(u=new on(new Ci(2,2),new Pi({name:"BackgroundMaterial",uniforms:Wr(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:vr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=M,u.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,u.material.toneMapped=_t.getTransfer(M.colorSpace)!==Lt,M.matrixAutoUpdate===!0&&M.updateMatrix(),u.material.uniforms.uvTransform.value.copy(M.matrix),(p!==M||_!==M.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,p=M,_=M.version,m=i.toneMapping),u.layers.enableAll(),U.unshift(u,u.geometry,u.material,0,0,null))}function B(U,I){U.getRGB(fc,Jh(i)),t.buffers.color.setClear(fc.r,fc.g,fc.b,I,o)}function L(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),v=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return l},setClearColor:function(U,I=1){l.set(U),c=I,B(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(U){c=U,B(l,c)},render:b,addToRenderList:D,dispose:L}}function uM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=m(null),o=r,l=!1;function c(X,O,G,j,ne){let le=!1,J=_(X,j,G,O);o!==J&&(o=J,d(o.object)),le=v(X,j,G,ne),le&&x(X,j,G,ne),ne!==null&&e.update(ne,i.ELEMENT_ARRAY_BUFFER),(le||l)&&(l=!1,L(X,O,G,j),ne!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ne).buffer))}function u(){return i.createVertexArray()}function d(X){return i.bindVertexArray(X)}function p(X){return i.deleteVertexArray(X)}function _(X,O,G,j){let ne=j.wireframe===!0,le=n[O.id];le===void 0&&(le={},n[O.id]=le);let J=X.isInstancedMesh===!0?X.id:0,pe=le[J];pe===void 0&&(pe={},le[J]=pe);let se=pe[G.id];se===void 0&&(se={},pe[G.id]=se);let _e=se[ne];return _e===void 0&&(_e=m(u()),se[ne]=_e),_e}function m(X){let O=[],G=[],j=[];for(let ne=0;ne<t;ne++)O[ne]=0,G[ne]=0,j[ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:G,attributeDivisors:j,object:X,attributes:{},index:null}}function v(X,O,G,j){let ne=o.attributes,le=O.attributes,J=0,pe=G.getAttributes();for(let se in pe)if(pe[se].location>=0){let Oe=ne[se],Ge=le[se];if(Ge===void 0&&(se==="instanceMatrix"&&X.instanceMatrix&&(Ge=X.instanceMatrix),se==="instanceColor"&&X.instanceColor&&(Ge=X.instanceColor)),Oe===void 0||Oe.attribute!==Ge||Ge&&Oe.data!==Ge.data)return!0;J++}return o.attributesNum!==J||o.index!==j}function x(X,O,G,j){let ne={},le=O.attributes,J=0,pe=G.getAttributes();for(let se in pe)if(pe[se].location>=0){let Oe=le[se];Oe===void 0&&(se==="instanceMatrix"&&X.instanceMatrix&&(Oe=X.instanceMatrix),se==="instanceColor"&&X.instanceColor&&(Oe=X.instanceColor));let Ge={};Ge.attribute=Oe,Oe&&Oe.data&&(Ge.data=Oe.data),ne[se]=Ge,J++}o.attributes=ne,o.attributesNum=J,o.index=j}function E(){let X=o.newAttributes;for(let O=0,G=X.length;O<G;O++)X[O]=0}function y(X){b(X,0)}function b(X,O){let G=o.newAttributes,j=o.enabledAttributes,ne=o.attributeDivisors;G[X]=1,j[X]===0&&(i.enableVertexAttribArray(X),j[X]=1),ne[X]!==O&&(i.vertexAttribDivisor(X,O),ne[X]=O)}function D(){let X=o.newAttributes,O=o.enabledAttributes;for(let G=0,j=O.length;G<j;G++)O[G]!==X[G]&&(i.disableVertexAttribArray(G),O[G]=0)}function B(X,O,G,j,ne,le,J){J===!0?i.vertexAttribIPointer(X,O,G,ne,le):i.vertexAttribPointer(X,O,G,j,ne,le)}function L(X,O,G,j){E();let ne=j.attributes,le=G.getAttributes(),J=O.defaultAttributeValues;for(let pe in le){let se=le[pe];if(se.location>=0){let _e=ne[pe];if(_e===void 0&&(pe==="instanceMatrix"&&X.instanceMatrix&&(_e=X.instanceMatrix),pe==="instanceColor"&&X.instanceColor&&(_e=X.instanceColor)),_e!==void 0){let Oe=_e.normalized,Ge=_e.itemSize,ae=e.get(_e);if(ae===void 0)continue;let ee=ae.buffer,Se=ae.type,Ae=ae.bytesPerElement,Fe=Se===i.INT||Se===i.UNSIGNED_INT||_e.gpuType===Cl;if(_e.isInterleavedBufferAttribute){let ve=_e.data,$e=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,xt=_e.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let me=0;me<se.locationSize;me++)b(se.location+me,ve.meshPerAttribute);X.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let me=0;me<se.locationSize;me++)y(se.location+me);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let me=0;me<se.locationSize;me++)B(se.location+me,Ge/se.locationSize,Se,Oe,$e*Ae,(xt+Ge/se.locationSize*me)*Ae,Fe)}else{if(_e.isInstancedBufferAttribute){for(let ve=0;ve<se.locationSize;ve++)b(se.location+ve,_e.meshPerAttribute);X.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let ve=0;ve<se.locationSize;ve++)y(se.location+ve);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let ve=0;ve<se.locationSize;ve++)B(se.location+ve,Ge/se.locationSize,Se,Oe,Ge*Ae,Ge/se.locationSize*ve*Ae,Fe)}}else if(J!==void 0){let Oe=J[pe];if(Oe!==void 0)switch(Oe.length){case 2:i.vertexAttrib2fv(se.location,Oe);break;case 3:i.vertexAttrib3fv(se.location,Oe);break;case 4:i.vertexAttrib4fv(se.location,Oe);break;default:i.vertexAttrib1fv(se.location,Oe)}}}}D()}function U(){V();for(let X in n){let O=n[X];for(let G in O){let j=O[G];for(let ne in j){let le=j[ne];for(let J in le)p(le[J].object),delete le[J];delete j[ne]}}delete n[X]}}function I(X){if(n[X.id]===void 0)return;let O=n[X.id];for(let G in O){let j=O[G];for(let ne in j){let le=j[ne];for(let J in le)p(le[J].object),delete le[J];delete j[ne]}}delete n[X.id]}function M(X){for(let O in n){let G=n[O];for(let j in G){let ne=G[j];if(ne[X.id]===void 0)continue;let le=ne[X.id];for(let J in le)p(le[J].object),delete le[J];delete ne[X.id]}}}function A(X){for(let O in n){let G=n[O],j=X.isInstancedMesh===!0?X.id:0,ne=G[j];if(ne!==void 0){for(let le in ne){let J=ne[le];for(let pe in J)p(J[pe].object),delete J[pe];delete ne[le]}delete G[j],Object.keys(G).length===0&&delete n[O]}}}function V(){k(),l=!0,o!==r&&(o=r,d(o.object))}function k(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:V,resetDefaultState:k,dispose:U,releaseStatesOfGeometry:I,releaseStatesOfObject:A,releaseStatesOfProgram:M,initAttributes:E,enableAttribute:y,disableUnusedAttributes:D}}function dM(i,e,t){let n;function r(u){n=u}function o(u,d){i.drawArrays(n,u,d),t.update(d,n,1)}function l(u,d,p){p!==0&&(i.drawArraysInstanced(n,u,d,p),t.update(d,n,p))}function c(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,d,0,p);let m=0;for(let v=0;v<p;v++)m+=d[v];t.update(m,n,1)}this.setMode=r,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function fM(i,e,t,n){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(M){return!(M!==Wn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(M){let A=M===pi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Dn&&M!==Hn&&!A&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp",p=u(d);p!==d&&(tt("WebGLRenderer:",d,"not supported, using",p,"instead."),d=p);let _=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&_===!1;t.reversedDepthBuffer===!0&&_===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&_===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),b=i.getParameter(i.MAX_VERTEX_ATTRIBS),D=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),B=i.getParameter(i.MAX_VARYING_VECTORS),L=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=i.getParameter(i.MAX_SAMPLES),I=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:u,textureFormatReadable:l,textureTypeReadable:c,precision:d,logarithmicDepthBuffer:m,reversedDepthBuffer:_,maxTextures:v,maxVertexTextures:x,maxTextureSize:E,maxCubemapSize:y,maxAttributes:b,maxVertexUniforms:D,maxVaryings:B,maxFragmentUniforms:L,maxSamples:U,samples:I}}function pM(i){let e=this,t=null,n=0,r=!1,o=!1,l=new zn,c=new st,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(_,m){let v=_.length!==0||m||n!==0||r;return r=m,n=_.length,v},this.beginShadows=function(){o=!0,p(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(_,m){t=p(_,m,0)},this.setState=function(_,m,v){let x=_.clippingPlanes,E=_.clipIntersection,y=_.clipShadows,b=i.get(_);if(!r||x===null||x.length===0||o&&!y)o?p(null):d();else{let D=o?0:n,B=D*4,L=b.clippingState||null;u.value=L,L=p(x,m,B,v);for(let U=0;U!==B;++U)L[U]=t[U];b.clippingState=L,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=D}};function d(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(_,m,v,x){let E=_!==null?_.length:0,y=null;if(E!==0){if(y=u.value,x!==!0||y===null){let b=v+E*4,D=m.matrixWorldInverse;c.getNormalMatrix(D),(y===null||y.length<b)&&(y=new Float32Array(b));for(let B=0,L=v;B!==E;++B,L+=4)l.copy(_[B]).applyMatrix4(D,c),l.normal.toArray(y,L),y[L+3]=l.constant}u.value=y,u.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,y}}var hp=256,mM=3,gM=20,Pp=256,Ip=16,_M=3,vM=new W,yM=new it,_c=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,o={}){let{size:l=256,position:c=vM}=o,u=this._renderer;this._setSize(l);let d=this._allocateTarget(),p=this._getSourceTarget(!0);t>0&&(p.texture.mipmapsAutoUpdate=!1);let _=u.autoClear,m=u.autoClearColor,v=u.autoClearDepth,x=u.autoClearStencil,E=e.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,E===null&&(e.background=u.getClearColor(yM));let y=new Es(n,r,p);return y.position.copy(c),y.update(u,e),u.autoClear=_,u.autoClearColor=m,u.autoClearDepth=v,u.autoClearStencil=x,e.background=E,t>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(d,t)),this._applyPMREM(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hp,Ho(e))}_fromTexture(e,t){e.mapping===Yi||e.mapping===yr?this._setSize(e.image.length===0?hp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=gc(e,!1,!1),n=Math.log2(e)-mM;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=xM(),this._integrationMaterial=SM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/Ip);for(let l=0;l<=n;l++){let c=i.lodToRoughness(l,n);if(l>n-_M)o.roughness.value=c,this._cubeMapGenerator.render(e,l,this._integrationMaterial);else{let u=c>0?Math.log2(t)+.5*Math.log2(6/(Pp*Math.pow(c,4)))+.5:0;r.roughness.value=c,r.lodBias.value=u,this._cubeMapGenerator.render(e,l,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=MM());let n=this._blurMaterial,r=n.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(o,0,n)}};function xM(){return Ds("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function SM(){return Ds("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ip}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function MM(){return Ds("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function bM(i){let e=new WeakMap,t=new WeakMap,n=null;function r(m,v=!1){return m==null?null:v?l(m):o(m)}function o(m){if(m&&m.isTexture){let v=m.mapping;if(v===No||v===Fo)if(e.has(m)){let x=e.get(m).texture;return c(x,m.mapping)}else{let x=m.image;if(x&&x.height>0){let E=new $o(x.height);return E.fromEquirectangularTexture(i,m),e.set(m,E),m.addEventListener("dispose",d),c(E.texture,m.mapping)}else return null}}return m}function l(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let v=m.mapping,x=v===No||v===Fo,E=v===Yi||v===yr;if(x||E){let y=t.get(m),b=y!==void 0?y.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==b)return n===null&&(n=new _c(i)),y=x?n.fromEquirectangular(m,y):n.fromCubemap(m,y),y.texture.pmremVersion=m.pmremVersion,t.set(m,y),y.texture;if(y!==void 0)return y.texture;{let D=m.image;return x&&D&&D.height>0||E&&D&&u(D)?(n===null&&(n=new _c(i)),y=x?n.fromEquirectangular(m):n.fromCubemap(m),y.texture.pmremVersion=m.pmremVersion,t.set(m,y),m.addEventListener("dispose",p),y.texture):null}}}return m}function c(m,v){return v===No?m.mapping=Yi:v===Fo&&(m.mapping=yr),m}function u(m){let v=0,x=6;for(let E=0;E<x;E++)m[E]!==void 0&&v++;return v===x}function d(m){let v=m.target;v.removeEventListener("dispose",d);let x=e.get(v);x!==void 0&&(e.delete(v),x.dispose())}function p(m){let v=m.target;v.removeEventListener("dispose",p);let x=t.get(v);x!==void 0&&(t.delete(v),x.dispose())}function _(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:_}}function wM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Ti("WebGLRenderer: "+n+" extension not supported."),r}}}function EM(i,e,t,n){let r={},o=new WeakMap,l=new FinalizationRegistry(x=>delete r[x]);function c(x){u(x.target)}function u(x){x.index!==null&&e.remove(x.index);for(let y in x.attributes)e.remove(x.attributes[y]);x.removeEventListener("dispose",c),delete r[x.id],l.unregister(x);let E=o.get(x);E&&(e.remove(E),o.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function d(x,E){return r[E.id]!==void 0||(E.addEventListener("dispose",c),r[E.id]=new WeakRef(E),l.register(E,E.id,E),t.memory.geometries++),E}function p(x){let E=x.attributes;for(let y in E)e.update(E[y],i.ARRAY_BUFFER)}function _(x){let E=x.index,y=x.attributes.position,b=0;if(y===void 0)return;let D=E!==null?E.count:y.count-1,B=y.count>=65535?go:mo,L=new B(Math.ceil(D/3)*6,1),U=L.array;if(E!==null){let M=E.array;b=E.version;for(let A=0,V=0;A<D;A+=3){let k=M[A+0],X=M[A+1],O=M[A+2];U[V++]=k,U[V++]=X,U[V++]=X,U[V++]=O,U[V++]=O,U[V++]=k}}else{b=y.version;for(let M=0,A=0;M<D;M+=3){let V=M+0,k=M+1,X=M+2;U[A++]=V,U[A++]=k,U[A++]=k,U[A++]=X,U[A++]=X,U[A++]=V}}L.version=b;let I=o.get(x);I&&e.remove(I),o.set(x,L)}function m(x){let E=o.get(x);if(E){let y=x.index;y!==null&&E.version<y.version&&_(x)}else _(x);return o.get(x)}function v(){for(let x in r){let E=r[x].deref();E!==void 0&&u(E)}}return{get:d,update:p,getWireframeAttribute:m,dispose:v}}function TM(i,e,t){let n;function r(_){n=_}let o,l;function c(_){o=_.type,l=_.bytesPerElement}function u(_,m){i.drawElements(n,m,o,_*l),t.update(m,n,1)}function d(_,m,v){v!==0&&(i.drawElementsInstanced(n,m,o,_*l,v),t.update(m,n,v))}function p(_,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,o,_,0,v);let E=0;for(let y=0;y<v;y++)E+=m[y];t.update(E,n,1)}this.setMode=r,this.setIndex=c,this.render=u,this.renderInstances=d,this.renderMultiDraw=p}function AM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,l,c){switch(t.calls++,l){case i.TRIANGLES:t.triangles+=c*(o/3);break;case i.LINES:t.lines+=c*(o/2);break;case i.LINE_STRIP:t.lines+=c*(o-1);break;case i.LINE_LOOP:t.lines+=c*o;break;case i.POINTS:t.points+=c*o;break;default:nt("WebGLInfo: Unknown draw mode:",l);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function RM(i,e,t){let n=new WeakMap,r=new zt;function o(l,c,u){let d=l.morphTargetInfluences,p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,_=p!==void 0?p.length:0,m=n.get(c);if(m===void 0||m.count!==_){let V=function(){M.dispose(),n.delete(c),c.removeEventListener("dispose",V)};m!==void 0&&m.texture.dispose();let v=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,E=c.morphAttributes.color!==void 0,y=c.morphAttributes.position||[],b=c.morphAttributes.normal||[],D=c.morphAttributes.color||[],B=0;v===!0&&(B=1),x===!0&&(B=2),E===!0&&(B=3);let L=c.attributes.position.count*B,U=1;L>e.maxTextureSize&&(U=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);let I=new Float32Array(L*U*4*_),M=new ho(I,L,U,_);M.type=Hn,M.needsUpdate=!0;let A=B*4;for(let k=0;k<_;k++){let X=y[k],O=b[k],G=D[k],j=L*U*4*k;for(let ne=0;ne<X.count;ne++){let le=ne*A;v===!0&&(r.fromBufferAttribute(X,ne),I[j+le+0]=r.x,I[j+le+1]=r.y,I[j+le+2]=r.z,I[j+le+3]=0),x===!0&&(r.fromBufferAttribute(O,ne),I[j+le+4]=r.x,I[j+le+5]=r.y,I[j+le+6]=r.z,I[j+le+7]=0),E===!0&&(r.fromBufferAttribute(G,ne),I[j+le+8]=r.x,I[j+le+9]=r.y,I[j+le+10]=r.z,I[j+le+11]=G.itemSize===4?r.w:1)}}m={count:_,texture:M,size:new ze(L,U)},n.set(c,m),c.addEventListener("dispose",V)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",l.morphTexture,t);else{let v=0;for(let E=0;E<d.length;E++)v+=d[E];let x=c.morphTargetsRelative?1:1-v;u.getUniforms().setValue(i,"morphTargetBaseInfluence",x),u.getUniforms().setValue(i,"morphTargetInfluences",d)}u.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:o}}function CM(i,e,t,n,r){let o=new WeakMap;function l(d){let p=r.render.frame,_=d.geometry,m=e.get(d,_);if(o.get(m)!==p&&(e.update(m),o.set(m,p)),d.isInstancedMesh&&(d.hasEventListener("dispose",u)===!1&&d.addEventListener("dispose",u),o.get(d)!==p&&(t.update(d.instanceMatrix,i.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,i.ARRAY_BUFFER),o.set(d,p))),d.isSkinnedMesh){let v=d.skeleton;o.get(v)!==p&&(v.update(),o.set(v,p))}return m}function c(){o=new WeakMap}function u(d){let p=d.target;p.removeEventListener("dispose",u),n.releaseStatesOfObject(p),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:l,dispose:c}}var PM={[Rh]:"LINEAR_TONE_MAPPING",[Ch]:"REINHARD_TONE_MAPPING",[Ph]:"CINEON_TONE_MAPPING",[Ih]:"ACES_FILMIC_TONE_MAPPING",[Dh]:"AGX_TONE_MAPPING",[Nh]:"NEUTRAL_TONE_MAPPING",[Lh]:"CUSTOM_TONE_MAPPING"};function IM(i,e,t,n,r,o){let l=new Vn(e,t,{type:i,depthBuffer:r,stencilBuffer:o,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,u=null,d=null,p=new jn;p.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let _=new fl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),m=new on(p,_),v=new Io(-1,1,1,-1,0,1),x=null,E=null,y=!1,b,D=null,B=[],L=!1,U=performance.now();this.setSize=function(I,M){l.setSize(I,M),c!==null&&c.setSize(I,M),u!==null&&u.setSize(I,M);for(let A=0;A<B.length;A++){let V=B[A];V.setSize&&V.setSize(I,M)}},this.setEffects=function(I){B=I,L=B.length>0&&B[0].isRenderPass===!0;let M=l.width,A=l.height;B.length>0&&c===null&&(c=new Vn(M,A,{type:pi,depthBuffer:!1,stencilBuffer:!1}),u=new Vn(M,A,{type:pi,depthBuffer:!1,stencilBuffer:!1}));let V=r===!0&&B.some(k=>k.needsDepthTexture===!0);V!==(l.depthTexture!==null)&&(V===!0&&d===null&&(d=new qi(M,A),o===!0&&(d.format=Li,d.type=Gr)),l.dispose(),l.depthTexture=V?d:null,l.resolveDepthBuffer=V,l.storeMultisampledDepthBuffer=V);for(let k=0;k<B.length;k++){let X=B[k];X.setSize&&X.setSize(M,A),V&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(d)}},this.begin=function(I,M){if(y||I.toneMapping===ti&&B.length===0)return!1;if(D=M,M!==null){let A=M.width,V=M.height;(l.width!==A||l.height!==V)&&this.setSize(A,V)}return L===!1&&I.setRenderTarget(l),b=I.toneMapping,I.toneMapping=ti,!0},this.hasRenderPass=function(){return L},this.end=function(I){I.toneMapping=b,y=!0;let M=performance.now(),A=(M-U)/1e3;U=M;let V=l,k=c;for(let X=0;X<B.length;X++){let O=B[X];O.enabled!==!1&&(O.render(I,k,V,A),O.needsSwap!==!1&&(V=k,k=k===c?u:c))}if(x!==I.outputColorSpace||E!==I.toneMapping){x=I.outputColorSpace,E=I.toneMapping,_.defines={},_t.getTransfer(x)===Lt&&(_.defines.SRGB_TRANSFER="");let X=PM[E];X&&(_.defines[X]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=V.texture,I.setRenderTarget(D),I.render(m,v),D=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){l.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),d!==null&&d.dispose(),p.dispose(),_.dispose()}}var Lp=new wn,Dp=new qi(1,1),Np=new So(1),Fp=new ho,Up=new rl,Op=new xo,up=[],dp=[],fp=new Float32Array(16),pp=new Float32Array(9),mp=new Float32Array(4);function Ns(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,o=up[r];if(o===void 0&&(o=new Float32Array(r),up[r]=o),e!==0){n.toArray(o,0);for(let l=1,c=0;l!==e;++l)c+=t,i[l].toArray(o,c)}return o}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function yc(i,e){let t=dp[e];t===void 0&&(t=new Int32Array(e),dp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function LM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function DM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function NM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function FM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function UM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;mp.set(n),i.uniformMatrix2fv(this.addr,!1,mp),ln(t,n)}}function OM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;pp.set(n),i.uniformMatrix3fv(this.addr,!1,pp),ln(t,n)}}function BM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;fp.set(n),i.uniformMatrix4fv(this.addr,!1,fp),ln(t,n)}}function kM(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function zM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function VM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function GM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function HM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function WM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function XM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function $M(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function xc(i){return i.version===0&&(i.compareFunction=Wh,i.needsUpdate=!0),i}function qM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let o;this.type===i.SAMPLER_2D_SHADOW?o=xc(Dp):o=Lp,t.setTexture2D(e||o,r)}function YM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Up,r)}function ZM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let o;this.type===i.SAMPLER_CUBE_SHADOW?o=xc(Np):o=Op,t.setTextureCube(e||o,r)}function JM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Fp,r)}function KM(i){switch(i){case 5126:return LM;case 35664:return DM;case 35665:return NM;case 35666:return FM;case 35674:return UM;case 35675:return OM;case 35676:return BM;case 5124:case 35670:return kM;case 35667:case 35671:return zM;case 35668:case 35672:return VM;case 35669:case 35673:return GM;case 5125:return HM;case 36294:return WM;case 36295:return XM;case 36296:return $M;case 35678:case 36198:case 36298:case 36306:case 35682:return qM;case 35679:case 36299:case 36307:return YM;case 35680:case 36300:case 36308:case 36293:return ZM;case 36289:case 36303:case 36311:case 36292:return JM}}function jM(i,e){i.uniform1fv(this.addr,e)}function QM(i,e){let t=Ns(e,this.size,2);i.uniform2fv(this.addr,t)}function eb(i,e){let t=Ns(e,this.size,3);i.uniform3fv(this.addr,t)}function tb(i,e){let t=Ns(e,this.size,4);i.uniform4fv(this.addr,t)}function nb(i,e){let t=Ns(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ib(i,e){let t=Ns(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rb(i,e){let t=Ns(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function sb(i,e){i.uniform1iv(this.addr,e)}function ob(i,e){i.uniform2iv(this.addr,e)}function ab(i,e){i.uniform3iv(this.addr,e)}function lb(i,e){i.uniform4iv(this.addr,e)}function cb(i,e){i.uniform1uiv(this.addr,e)}function hb(i,e){i.uniform2uiv(this.addr,e)}function ub(i,e){i.uniform3uiv(this.addr,e)}function db(i,e){i.uniform4uiv(this.addr,e)}function fb(i,e,t){let n=this.cache,r=e.length,o=yc(t,r);an(n,o)||(i.uniform1iv(this.addr,o),ln(n,o));let l;this.type===i.SAMPLER_2D_SHADOW?l=xc(Dp):l=Lp;for(let c=0;c!==r;++c)t.setTexture2D(e[c]||l,o[c])}function pb(i,e,t){let n=this.cache,r=e.length,o=yc(t,r);an(n,o)||(i.uniform1iv(this.addr,o),ln(n,o));for(let l=0;l!==r;++l)t.setTexture3D(e[l]||Up,o[l])}function mb(i,e,t){let n=this.cache,r=e.length,o=yc(t,r);an(n,o)||(i.uniform1iv(this.addr,o),ln(n,o));let l;this.type===i.SAMPLER_CUBE_SHADOW?l=xc(Np):l=Op;for(let c=0;c!==r;++c)t.setTextureCube(e[c]||l,o[c])}function gb(i,e,t){let n=this.cache,r=e.length,o=yc(t,r);an(n,o)||(i.uniform1iv(this.addr,o),ln(n,o));for(let l=0;l!==r;++l)t.setTexture2DArray(e[l]||Fp,o[l])}function _b(i){switch(i){case 5126:return jM;case 35664:return QM;case 35665:return eb;case 35666:return tb;case 35674:return nb;case 35675:return ib;case 35676:return rb;case 5124:case 35670:return sb;case 35667:case 35671:return ob;case 35668:case 35672:return ab;case 35669:case 35673:return lb;case 5125:return cb;case 36294:return hb;case 36295:return ub;case 36296:return db;case 35678:case 36198:case 36298:case 36306:case 35682:return fb;case 35679:case 36299:case 36307:return pb;case 35680:case 36300:case 36308:case 36293:return mb;case 36289:case 36303:case 36311:case 36292:return gb}}var iu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=KM(t.type)}},ru=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_b(t.type)}},su=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let o=0,l=r.length;o!==l;++o){let c=r[o];c.setValue(e,t[c.id],n)}}},eu=/(\w+)(\])?(\[|\.)?/g;function gp(i,e){i.seq.push(e),i.map[e.id]=e}function vb(i,e,t){let n=i.name,r=n.length;for(eu.lastIndex=0;;){let o=eu.exec(n),l=eu.lastIndex,c=o[1],u=o[2]==="]",d=o[3];if(u&&(c=c|0),d===void 0||d==="["&&l+2===r){gp(t,d===void 0?new iu(c,i,e):new ru(c,i,e));break}else{let _=t.map[c];_===void 0&&(_=new su(c),gp(t,_)),t=_}}}var Ls=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let l=0;l<n;++l){let c=e.getActiveUniform(t,l),u=e.getUniformLocation(t,c.name);vb(c,u,this)}let r=[],o=[];for(let l of this.seq)l.type===e.SAMPLER_2D_SHADOW||l.type===e.SAMPLER_CUBE_SHADOW||l.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(l):o.push(l);r.length>0&&(this.seq=r.concat(o))}setValue(e,t,n,r){let o=this.map[t];o!==void 0&&o.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let o=0,l=t.length;o!==l;++o){let c=t[o],u=n[c.id];u.needsUpdate!==!1&&c.setValue(e,u.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,o=e.length;r!==o;++r){let l=e[r];l.id in t&&n.push(l)}return n}};function _p(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var yb=37297,xb=0;function Sb(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let l=r;l<o;l++){let c=l+1;n.push(`${c===e?">":" "} ${c}: ${t[l]}`)}return n.join(`
`)}var vp=new st;function Mb(i){_t._getMatrix(vp,_t.workingColorSpace,i);let e=`mat3( ${vp.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case lo:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),o=(i.getShaderInfoLog(e)||"").trim();if(n&&o==="")return"";let l=/ERROR: 0:(\d+)/.exec(o);if(l){let c=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+Sb(i.getShaderSource(e),c)}else return o}function bb(i,e){let t=Mb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wb={[Rh]:"Linear",[Ch]:"Reinhard",[Ph]:"Cineon",[Ih]:"ACESFilmic",[Dh]:"AgX",[Nh]:"Neutral",[Lh]:"Custom"};function Eb(i,e){let t=wb[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pc=new W;function Tb(){_t.getLuminanceCoefficients(pc);let i=pc.x.toFixed(4),e=pc.y.toFixed(4),t=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ab(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function Rb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let o=i.getActiveAttrib(e,r),l=o.name,c=1;o.type===i.FLOAT_MAT2&&(c=2),o.type===i.FLOAT_MAT3&&(c=3),o.type===i.FLOAT_MAT4&&(c=4),t[l]={type:o.type,location:i.getAttribLocation(e,l),locationSize:c}}return t}function Xo(i){return i!==""}function xp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Sp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Pb=/^[ \t]*#include +<([\w\d./]+)>/gm;function ou(i){return i.replace(Pb,Ib)}function Ib(i,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ou(t)}var Lb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mp(i){return i.replace(Lb,Db)}function Db(i,e,t,n){let r="";for(let o=parseInt(e);o<parseInt(t);o++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function bp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Nb={[kr]:"SHADOWMAP_TYPE_PCF",[As]:"SHADOWMAP_TYPE_VSM"};function Fb(i){return Nb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ub={[yr]:"ENVMAP_MODE_REFRACTION"};function Ob(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ub[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bb={[Ah]:"ENVMAP_BLENDING_MULTIPLY",[zf]:"ENVMAP_BLENDING_MIX",[Vf]:"ENVMAP_BLENDING_ADD"};function kb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Bb[i.combine]||"ENVMAP_BLENDING_NONE"}function zb(i,e,t,n){let r=i.getContext(),o=t.defines,l=t.vertexShader,c=t.fragmentShader,u=Fb(t),d=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=Ob(t),_=kb(t),m=Ab(t),v=Rb(o),x=r.createProgram(),E,y,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Xo).join(`
`),E.length>0&&(E+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Xo).join(`
`),y.length>0&&(y+=`
`)):(E=[bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),y=[bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",t.envMap?"#define "+_:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?dt.tonemapping_pars_fragment:"",t.toneMapping!==ti?Eb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,bb("linearToOutputTexel",t.outputColorSpace),Tb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xo).join(`
`)),l=ou(l),l=xp(l,t),l=Sp(l,t),c=ou(c),c=xp(c,t),c=Sp(c,t),l=Mp(l),c=Mp(c),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,E=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,y=["#define varying in",t.glslVersion===Xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let D=b+E+l,B=b+y+c,L=_p(r,r.VERTEX_SHADER,D),U=_p(r,r.FRAGMENT_SHADER,B);r.attachShader(x,L),r.attachShader(x,U),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function I(k){if(i.debug.checkShaderErrors){let X=r.getProgramInfoLog(x)||"",O=r.getShaderInfoLog(L)||"",G=r.getShaderInfoLog(U)||"",j=X.trim(),ne=O.trim(),le=G.trim(),J=!0,pe=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,L,U);else{let se=yp(r,L,"vertex"),_e=yp(r,U,"fragment");nt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+j+`
`+se+`
`+_e)}else j!==""?tt("WebGLProgram: Program Info Log:",j):(ne===""||le==="")&&(pe=!1);pe&&(k.diagnostics={runnable:J,programLog:j,vertexShader:{log:ne,prefix:E},fragmentShader:{log:le,prefix:y}})}r.deleteShader(L),r.deleteShader(U),M=new Ls(r,x),A=Cb(r,x)}let M;this.getUniforms=function(){return M===void 0&&I(this),M};let A;this.getAttributes=function(){return A===void 0&&I(this),A};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=r.getProgramParameter(x,yb)),V},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=U,this}var Vb=0,au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lu(e),t.set(e,n)),n}},lu=class{constructor(e){this.id=Vb++,this.code=e,this.usedTimes=0}};function Gb(i){return i===xr||i===Vo||i===Go}function Hb(i,e,t,n,r,o){let l=new uo,c=new au,u=new Set,d=[],p=new Map,_=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return u.add(M),M===0?"uv":`uv${M}`}function x(M,A,V,k,X,O){let G=k.fog,j=X.geometry,ne=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?k.environment:null,le=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,J=e.get(M.envMap||ne,le),pe=m[M.type],se=n.precision;M.precision!==null&&(se=n.getMaxPrecision(M.precision),se!==M.precision&&tt("WebGLProgram.getParameters:",M.precision,"not supported, using",se,"instead."));let _e=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Oe=_e!==void 0?_e.length:0,Ge=0;j.morphAttributes.position!==void 0&&(Ge=1),j.morphAttributes.normal!==void 0&&(Ge=2),j.morphAttributes.color!==void 0&&(Ge=3);let ae,ee,Se,Ae;if(pe){let Ce=Ni[pe];ae=Ce.vertexShader,ee=Ce.fragmentShader}else{ae=M.vertexShader,ee=M.fragmentShader;let Ce=c.getVertexShaderStage(M),ot=c.getFragmentShaderStage(M);c.update(M,Ce,ot),Se=Ce.id,Ae=ot.id}let Fe=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),$e=X.isInstancedMesh===!0,xt=X.isBatchedMesh===!0,me=!!M.map,Ue=!!M.matcap,Tt=!!J,ht=Tt&&J.isPMREMTexture===!0,Ft=!!M.aoMap,Ht=!!M.lightMap,hn=!!M.bumpMap&&M.wireframe===!1,Bt=!!M.normalMap,Un=!!M.displacementMap,rn=!!M.emissiveMap,Tn=!!M.metalnessMap,Jt=!!M.roughnessMap,un=M.anisotropy>0,q=M.clearcoat>0,Kt=M.diffuseRoughness>0,Ut=M.dispersion>0,Dt=M.retroreflectivity>0,Te=M.iridescence>0,Mt=M.sheen>0,Je=M.transmission>0,rt=un&&!!M.anisotropyMap,N=q&&!!M.clearcoatMap,C=q&&!!M.clearcoatNormalMap,ie=q&&!!M.clearcoatRoughnessMap,be=Kt&&!!M.diffuseRoughnessMap,ge=Te&&!!M.iridescenceMap,Re=Te&&!!M.iridescenceThicknessMap,Le=Mt&&!!M.sheenColorMap,he=Mt&&!!M.sheenRoughnessMap,ue=!!M.specularMap,Pe=!!M.specularColorMap,He=!!M.specularIntensityMap,z=Je&&!!M.transmissionMap,ce=Je&&!!M.thicknessMap,ye=!!M.gradientMap,Z=!!M.alphaMap,K=M.alphaTest>0,Ie=!!M.alphaHash,Ke=!!M.extensions,xe=ti;M.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(xe=i.toneMapping);let Qe=ht?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,qe={shaderID:pe,shaderType:M.type,shaderName:M.name,vertexShader:ae,fragmentShader:ee,defines:M.defines,customVertexShaderID:Se,customFragmentShaderID:Ae,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:se,batching:xt,batchingColor:xt&&X._colorsTexture!==null,instancing:$e,instancingColor:$e&&X.instanceColor!==null,instancingMorph:$e&&X.morphTexture!==null,outputColorSpace:Fe===null?i.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:me,matcap:Ue,envMap:Tt,envMapMode:Tt&&J.mapping,envMapPMREM:ht,envMapMaxLod:ht?Qe.length-1:null,envMapSize:ht?Qe[0].width:null,aoMap:Ft,lightMap:Ht,bumpMap:hn,normalMap:Bt,displacementMap:Un,emissiveMap:rn,normalMapObjectSpace:Bt&&M.normalMapType===Hf,normalMapTangentSpace:Bt&&M.normalMapType===dc,packedNormalMap:Bt&&M.normalMapType===dc&&Gb(M.normalMap.format),metalnessMap:Tn,roughnessMap:Jt,anisotropy:un,anisotropyMap:rt,clearcoat:q,clearcoatMap:N,clearcoatNormalMap:C,clearcoatRoughnessMap:ie,diffuseRoughness:Kt,diffuseRoughnessMap:be,dispersion:Ut,retroreflection:Dt,iridescence:Te,iridescenceMap:ge,iridescenceThicknessMap:Re,sheen:Mt,sheenColorMap:Le,sheenRoughnessMap:he,specularMap:ue,specularColorMap:Pe,specularIntensityMap:He,transmission:Je,transmissionMap:z,thicknessMap:ce,gradientMap:ye,opaque:M.transparent===!1&&M.blending===Rs&&M.alphaToCoverage===!1,alphaMap:Z,alphaTest:K,alphaHash:Ie,combine:M.combine,mapUv:me&&v(M.map.channel),aoMapUv:Ft&&v(M.aoMap.channel),lightMapUv:Ht&&v(M.lightMap.channel),bumpMapUv:hn&&v(M.bumpMap.channel),normalMapUv:Bt&&v(M.normalMap.channel),displacementMapUv:Un&&v(M.displacementMap.channel),emissiveMapUv:rn&&v(M.emissiveMap.channel),metalnessMapUv:Tn&&v(M.metalnessMap.channel),roughnessMapUv:Jt&&v(M.roughnessMap.channel),anisotropyMapUv:rt&&v(M.anisotropyMap.channel),clearcoatMapUv:N&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:C&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&v(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&v(M.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:he&&v(M.sheenRoughnessMap.channel),specularMapUv:ue&&v(M.specularMap.channel),specularColorMapUv:Pe&&v(M.specularColorMap.channel),specularIntensityMapUv:He&&v(M.specularIntensityMap.channel),transmissionMapUv:z&&v(M.transmissionMap.channel),thicknessMapUv:ce&&v(M.thicknessMap.channel),alphaMapUv:Z&&v(M.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Bt||un),vertexNormals:!!j.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!j.attributes.uv&&(me||Z),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||j.attributes.normal===void 0&&Bt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:ve,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:j.attributes.position!==void 0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Oe,morphTextureStride:Ge,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:me&&M.map.isVideoTexture===!0&&_t.getTransfer(M.map.colorSpace)===Lt,decodeVideoTextureEmissive:rn&&M.emissiveMap.isVideoTexture===!0&&_t.getTransfer(M.emissiveMap.colorSpace)===Lt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ei,flipSided:M.side===Cn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ke&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&M.extensions.multiDraw===!0||xt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return qe.vertexUv1s=u.has(1),qe.vertexUv2s=u.has(2),qe.vertexUv3s=u.has(3),u.clear(),qe}function E(M){let A=[];if(M.shaderID?A.push(M.shaderID):(A.push(M.customVertexShaderID),A.push(M.customFragmentShaderID)),M.defines!==void 0)for(let V in M.defines)A.push(V),A.push(M.defines[V]);return M.isRawShaderMaterial===!1&&(y(A,M),b(A,M)),A.push(M.customProgramCacheKey),A.join()}function y(M,A){M.push(A.precision),M.push(A.outputColorSpace),M.push(A.envMapMode),M.push(A.envMapPMREM),M.push(A.envMapMaxLod),M.push(A.envMapSize),M.push(A.mapUv),M.push(A.alphaMapUv),M.push(A.lightMapUv),M.push(A.aoMapUv),M.push(A.bumpMapUv),M.push(A.normalMapUv),M.push(A.displacementMapUv),M.push(A.emissiveMapUv),M.push(A.metalnessMapUv),M.push(A.roughnessMapUv),M.push(A.anisotropyMapUv),M.push(A.clearcoatMapUv),M.push(A.clearcoatNormalMapUv),M.push(A.clearcoatRoughnessMapUv),M.push(A.diffuseRoughnessMapUv),M.push(A.iridescenceMapUv),M.push(A.iridescenceThicknessMapUv),M.push(A.sheenColorMapUv),M.push(A.sheenRoughnessMapUv),M.push(A.specularMapUv),M.push(A.specularColorMapUv),M.push(A.specularIntensityMapUv),M.push(A.transmissionMapUv),M.push(A.thicknessMapUv),M.push(A.combine),M.push(A.fogExp2),M.push(A.sizeAttenuation),M.push(A.morphTargetsCount),M.push(A.numSunLights),M.push(A.numDirLights),M.push(A.numPointLights),M.push(A.numSpotLights),M.push(A.numSpotLightMaps),M.push(A.numHemiLights),M.push(A.numRectAreaLights),M.push(A.numSunLightShadows),M.push(A.numDirLightShadows),M.push(A.numPointLightShadows),M.push(A.numSpotLightShadows),M.push(A.numSpotLightShadowsWithMaps),M.push(A.numLightProbeGrids),M.push(A.shadowMapType),M.push(A.toneMapping),M.push(A.numClippingPlanes),M.push(A.numClipIntersection),M.push(A.depthPacking)}function b(M,A){l.disableAll(),A.instancing&&l.enable(0),A.instancingColor&&l.enable(1),A.instancingMorph&&l.enable(2),A.matcap&&l.enable(3),A.envMap&&l.enable(4),A.normalMapObjectSpace&&l.enable(5),A.normalMapTangentSpace&&l.enable(6),A.clearcoat&&l.enable(7),A.iridescence&&l.enable(8),A.alphaTest&&l.enable(9),A.vertexColors&&l.enable(10),A.vertexAlphas&&l.enable(11),A.vertexUv1s&&l.enable(12),A.vertexUv2s&&l.enable(13),A.vertexUv3s&&l.enable(14),A.vertexTangents&&l.enable(15),A.anisotropy&&l.enable(16),A.alphaHash&&l.enable(17),A.batching&&l.enable(18),A.dispersion&&l.enable(19),A.retroreflection&&l.enable(24),A.diffuseRoughness&&l.enable(25),A.batchingColor&&l.enable(20),A.gradientMap&&l.enable(21),A.packedNormalMap&&l.enable(22),A.vertexNormals&&l.enable(23),M.push(l.mask),l.disableAll(),A.fog&&l.enable(0),A.useFog&&l.enable(1),A.flatShading&&l.enable(2),A.logarithmicDepthBuffer&&l.enable(3),A.reversedDepthBuffer&&l.enable(4),A.skinning&&l.enable(5),A.morphTargets&&l.enable(6),A.morphNormals&&l.enable(7),A.morphColors&&l.enable(8),A.premultipliedAlpha&&l.enable(9),A.shadowMapEnabled&&l.enable(10),A.doubleSided&&l.enable(11),A.flipSided&&l.enable(12),A.useDepthPacking&&l.enable(13),A.dithering&&l.enable(14),A.transmission&&l.enable(15),A.sheen&&l.enable(16),A.opaque&&l.enable(17),A.pointsUvs&&l.enable(18),A.decodeVideoTexture&&l.enable(19),A.decodeVideoTextureEmissive&&l.enable(20),A.alphaToCoverage&&l.enable(21),A.numLightProbeGrids>0&&l.enable(22),A.hasPositionAttribute&&l.enable(23),M.push(l.mask)}function D(M){let A=m[M.type],V;if(A){let k=Ni[A];V=rp.clone(k.uniforms)}else V=M.uniforms;return V}function B(M,A){let V=p.get(A);return V!==void 0?++V.usedTimes:(V=new zb(i,A,M,r),d.push(V),p.set(A,V)),V}function L(M){if(--M.usedTimes===0){let A=d.indexOf(M);d[A]=d[d.length-1],d.pop(),p.delete(M.cacheKey),M.destroy()}}function U(M){c.remove(M)}function I(){c.dispose()}return{getParameters:x,getProgramCacheKey:E,getUniforms:D,acquireProgram:B,releaseProgram:L,releaseShaderCache:U,programs:d,dispose:I}}function Wb(){let i=new WeakMap;function e(l){return i.has(l)}function t(l){let c=i.get(l);return c===void 0&&(c={},i.set(l,c)),c}function n(l){i.delete(l)}function r(l,c,u){i.get(l)[c]=u}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:o}}function Xb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function wp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ep(){let i=[],e=0,t=[],n=[],r=[];function o(){e=0,t.length=0,n.length=0,r.length=0}function l(m){let v=0;return m.isInstancedMesh&&(v+=2),m.isSkinnedMesh&&(v+=1),v}function c(m,v,x,E,y,b){let D=i[e];return D===void 0?(D={id:m.id,object:m,geometry:v,material:x,materialVariant:l(m),groupOrder:E,renderOrder:m.renderOrder,z:y,group:b},i[e]=D):(D.id=m.id,D.object=m,D.geometry=v,D.material=x,D.materialVariant=l(m),D.groupOrder=E,D.renderOrder=m.renderOrder,D.z=y,D.group=b),e++,D}function u(m,v,x,E,y,b,D){D.reversedDepth===!0&&(y=-y);let B=c(m,v,x,E,y,b);x.transmission>0?n.push(B):x.transparent===!0?r.push(B):t.push(B)}function d(m,v,x,E,y,b){let D=c(m,v,x,E,y,b);x.transmission>0?n.unshift(D):x.transparent===!0?r.unshift(D):t.unshift(D)}function p(m,v){t.length>1&&t.sort(m||Xb),n.length>1&&n.sort(v||wp),r.length>1&&r.sort(v||wp)}function _(){for(let m=e,v=i.length;m<v;m++){let x=i[m];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:r,init:o,push:u,unshift:d,finish:_,sort:p}}function $b(){let i=new WeakMap;function e(n,r){let o=i.get(n),l;return o===void 0?(l=new Ep,i.set(n,[l])):r>=o.length?(l=new Ep,o.push(l)):l=o[r],l}function t(){i=new WeakMap}return{get:e,dispose:t}}function qb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new it};break;case"SpotLight":t={position:new W,direction:new W,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function Yb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Zb=0;function Jb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Kb(i){let e=new qb,t=Yb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new W,o=new wt,l=new wt;function c(d){let p=0,_=0,m=0,v=0,x=0,E=0,y=0,b=0,D=0,B=0,L=0,U=0,I=0,M=0,A=0,V=0;d.sort(Jb);for(let X=0,O=d.length;X<O;X++){let G=d[X],j=G.color,ne=G.intensity,le=G.distance,J=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===xr?J=G.shadow.map.texture:J=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)p+=j.r*ne,_+=j.g*ne,m+=j.b*ne;else if(G.isSunLight){let pe=e.get(G);if(pe.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let se=G.shadow,_e=t.get(G);_e.shadowIntensity=se.intensity,_e.shadowBias=se.bias,_e.shadowNormalBias=se.normalBias,_e.shadowRadius=se.radius,_e.shadowMapSize.copy(se.mapSize).multiply(se.getFrameExtents()),n.sunShadow[x]=_e,n.sunShadowMap[x]=J;let Oe=se.getViewportCount();for(let Ge=0;Ge<Oe;Ge++)n.sunShadowMatrix[E+Ge]=se.getMatrix(Ge),n.sunShadowCascade[E+Ge]=se._cascadeData[Ge];E+=Oe,x++}n.sun[v]=pe,v++}else if(G.isDirectionalLight){let pe=e.get(G);if(pe.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let se=G.shadow,_e=t.get(G);_e.shadowIntensity=se.intensity,_e.shadowBias=se.bias,_e.shadowNormalBias=se.normalBias,_e.shadowRadius=se.radius,_e.shadowMapSize=se.mapSize,n.directionalShadow[y]=_e,n.directionalShadowMap[y]=J,n.directionalShadowMatrix[y]=G.shadow.matrix,U++}n.directional[y]=pe,y++}else if(G.isSpotLight){let pe=e.get(G);pe.position.setFromMatrixPosition(G.matrixWorld),pe.color.copy(j).multiplyScalar(ne),pe.distance=le,pe.coneCos=Math.cos(G.angle),pe.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),pe.decay=G.decay,n.spot[D]=pe;let se=G.shadow;if(G.map&&(n.spotLightMap[A]=G.map,A++,se.updateMatrices(G),G.castShadow&&V++),n.spotLightMatrix[D]=se.matrix,G.castShadow){let _e=t.get(G);_e.shadowIntensity=se.intensity,_e.shadowBias=se.bias,_e.shadowNormalBias=se.normalBias,_e.shadowRadius=se.radius,_e.shadowMapSize=se.mapSize,n.spotShadow[D]=_e,n.spotShadowMap[D]=J,M++}D++}else if(G.isRectAreaLight){let pe=e.get(G);pe.color.copy(j).multiplyScalar(ne),pe.halfWidth.set(G.width*.5,0,0),pe.halfHeight.set(0,G.height*.5,0),n.rectArea[B]=pe,B++}else if(G.isPointLight){let pe=e.get(G);if(pe.color.copy(G.color).multiplyScalar(G.intensity),pe.distance=G.distance,pe.decay=G.decay,G.castShadow){let se=G.shadow,_e=t.get(G);_e.shadowIntensity=se.intensity,_e.shadowBias=se.bias,_e.shadowNormalBias=se.normalBias,_e.shadowRadius=se.radius,_e.shadowMapSize=se.mapSize,_e.shadowCameraNear=se.camera.near,_e.shadowCameraFar=se.camera.far,n.pointShadow[b]=_e,n.pointShadowMap[b]=J,n.pointShadowMatrix[b]=G.shadow.matrix,I++}n.point[b]=pe,b++}else if(G.isHemisphereLight){let pe=e.get(G);pe.skyColor.copy(G.color).multiplyScalar(ne),pe.groundColor.copy(G.groundColor).multiplyScalar(ne),n.hemi[L]=pe,L++}}B>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=_,n.ambient[2]=m;let k=n.hash;(k.sunLength!==v||k.directionalLength!==y||k.pointLength!==b||k.spotLength!==D||k.rectAreaLength!==B||k.hemiLength!==L||k.numSunShadows!==x||k.numDirectionalShadows!==U||k.numPointShadows!==I||k.numSpotShadows!==M||k.numSpotMaps!==A)&&(n.sun.length=v,n.directional.length=y,n.spot.length=D,n.rectArea.length=B,n.point.length=b,n.hemi.length=L,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=E,n.sunShadowCascade.length=E,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.directionalShadowMatrix.length=U,n.pointShadow.length=I,n.pointShadowMap.length=I,n.pointShadowMatrix.length=I,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+A-V,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=V,k.sunLength=v,k.directionalLength=y,k.pointLength=b,k.spotLength=D,k.rectAreaLength=B,k.hemiLength=L,k.numSunShadows=x,k.numDirectionalShadows=U,k.numPointShadows=I,k.numSpotShadows=M,k.numSpotMaps=A,n.version=Zb++)}function u(d,p){let _=0,m=0,v=0,x=0,E=0,y=0,b=p.matrixWorldInverse;for(let D=0,B=d.length;D<B;D++){let L=d[D];if(L.isSunLight){let U=n.sun[_];U.direction.setFromMatrixPosition(L.matrixWorld),U.direction.transformDirection(b),_++}else if(L.isDirectionalLight){let U=n.directional[m];U.direction.setFromMatrixPosition(L.matrixWorld),r.setFromMatrixPosition(L.target.matrixWorld),U.direction.sub(r),U.direction.transformDirection(b),m++}else if(L.isSpotLight){let U=n.spot[x];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(b),U.direction.setFromMatrixPosition(L.matrixWorld),r.setFromMatrixPosition(L.target.matrixWorld),U.direction.sub(r),U.direction.transformDirection(b),x++}else if(L.isRectAreaLight){let U=n.rectArea[E];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(b),l.identity(),o.copy(L.matrixWorld),o.premultiply(b),l.extractRotation(o),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),U.halfWidth.applyMatrix4(l),U.halfHeight.applyMatrix4(l),E++}else if(L.isPointLight){let U=n.point[v];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(b),v++}else if(L.isHemisphereLight){let U=n.hemi[y];U.direction.setFromMatrixPosition(L.matrixWorld),U.direction.transformDirection(b),y++}}}return{setup:c,setupView:u,state:n}}function Tp(i){let e=new Kb(i),t=[],n=[],r=[];function o(_){p.camera=_,t.length=0,n.length=0,r.length=0}function l(_){_.isLightProbeGrid?r.push(_):t.push(_)}function c(_){n.push(_)}function u(){e.setup(t),r.sort((_,m)=>_.priority-m.priority||_.id-m.id)}function d(_){e.setupView(t,_)}let p={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:p,setupLights:u,setupLightsView:d,pushLight:l,pushShadow:c}}function jb(i){let e=new WeakMap;function t(r,o=0){let l=e.get(r),c;return l===void 0?(c=new Tp(i),e.set(r,[c])):o>=l.length?(c=new Tp(i),l.push(c)):c=l[o],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var Qb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ew=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,tw=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],nw=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Ap=new wt,Wo=new W,tu=new W;function iw(i,e,t){let n=new ur,r=new ze,o=new ze,l=new zt,c=new pl,u=new ml,d={},p=t.maxTextureSize,_={[vr]:Cn,[Cn]:vr,[ei]:ei},m=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:Qb,fragmentShader:ew}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let x=new jn;x.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new on(x,m),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kr;let b=this.type;this.render=function(I,M,A){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||I.length===0)return;this.type===Sf&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=kr);let V=i.getRenderTarget(),k=i.getActiveCubeFace(),X=i.getActiveMipmapLevel(),O=i.state;O.setBlending(zr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let G=b!==this.type;G&&M.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(ne=>ne.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,ne=I.length;j<ne;j++){let le=I[j],J=le.shadow;if(J===void 0){tt("WebGLShadowMap:",le,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;r.copy(J.mapSize);let pe=J.getFrameExtents();r.multiply(pe),o.copy(J.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(o.x=Math.floor(p/pe.x),r.x=o.x*pe.x,J.mapSize.x=o.x),r.y>p&&(o.y=Math.floor(p/pe.y),r.y=o.y*pe.y,J.mapSize.y=o.y));let se=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=se,J.map===null||G===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===As){if(le.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new Vn(r.x,r.y,{format:xr,type:pi,minFilter:xn,magFilter:xn,generateMipmaps:!1}),J.map.texture.name=le.name+".shadowMap",J.map.depthTexture=new qi(r.x,r.y,Hn),J.map.depthTexture.name=le.name+".shadowMapDepth",J.map.depthTexture.format=Ai,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Xt,J.map.depthTexture.magFilter=Xt}else le.isPointLight?(J.map=new $o(r.x),J.map.depthTexture=new So(r.x,fi)):(J.map=new Vn(r.x,r.y),J.map.depthTexture=new qi(r.x,r.y,fi)),J.map.depthTexture.name=le.name+".shadowMap",J.map.depthTexture.format=Ai,this.type===kr?(J.map.depthTexture.compareFunction=se?Hh:Gh,J.map.depthTexture.minFilter=xn,J.map.depthTexture.magFilter=xn):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Xt,J.map.depthTexture.magFilter=Xt);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==r.x||J.map.height!==r.y)&&J.map.setSize(r.x,r.y);let _e=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();le.isPointLight!==!0&&J.updateMatrices(le,A);let Oe=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:A.layers;for(let Ge=0;Ge<_e;Ge++){let ae=J.getCamera(Ge);if(le.isPointLight){let ee=J.camera,Se=J.matrix,Ae=le.distance||ee.far;Ae!==ee.far&&(ee.far=Ae,ee.updateProjectionMatrix()),Wo.setFromMatrixPosition(le.matrixWorld),ee.position.copy(Wo),tu.copy(ee.position),tu.add(tw[Ge]),ee.up.copy(nw[Ge]),ee.lookAt(tu),ee.updateMatrixWorld(),Se.makeTranslation(-Wo.x,-Wo.y,-Wo.z),Ap.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),J._frustum.setFromProjectionMatrix(Ap,ee.coordinateSystem,ee.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,Ge),i.clear();else{Ge===0&&(i.setRenderTarget(J.map),i.clear());let ee=J.getViewport(Ge);l.set(o.x*ee.x,o.y*ee.y,o.x*ee.z,o.y*ee.w),O.viewport(l)}n=J.getFrustum(Ge),L(M,A,ae,le,Oe,this.type)}J.isPointLightShadow!==!0&&this.type===As&&D(J,A),J.needsUpdate=!1}b=this.type,y.needsUpdate=!1,i.setRenderTarget(V,k,X)};function D(I,M){let A=e.update(E);m.defines.VSM_SAMPLES!==I.blurSamples&&(m.defines.VSM_SAMPLES=I.blurSamples,v.defines.VSM_SAMPLES=I.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),I.mapPass===null?I.mapPass=new Vn(r.x,r.y,{format:xr,type:pi}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),m.uniforms.shadow_pass.value=I.map.depthTexture,m.uniforms.resolution.value.set(I.map.width,I.map.height),m.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(M,null,A,m,E,null),v.uniforms.shadow_pass.value=I.mapPass.texture,v.uniforms.resolution.value.set(I.map.width,I.map.height),v.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(M,null,A,v,E,null)}function B(I,M,A,V){let k=null,X=A.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(X!==void 0)k=X;else if(k=A.isPointLight===!0?u:c,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let O=k.uuid,G=M.uuid,j=d[O];j===void 0&&(j={},d[O]=j);let ne=j[G];ne===void 0&&(ne=k.clone(),j[G]=ne,M.addEventListener("dispose",U)),k=ne}if(k.visible=M.visible,k.wireframe=M.wireframe,V===As?k.side=M.shadowSide!==null?M.shadowSide:M.side:k.side=M.shadowSide!==null?M.shadowSide:_[M.side],k.alphaMap=M.alphaMap,k.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,k.map=M.map,k.clipShadows=M.clipShadows,k.clippingPlanes=M.clippingPlanes,k.clipIntersection=M.clipIntersection,k.displacementMap=M.displacementMap,k.displacementScale=M.displacementScale,k.displacementBias=M.displacementBias,k.wireframeLinewidth=M.wireframeLinewidth,k.linewidth=M.linewidth,A.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let O=i.properties.get(k);O.light=A}return k}function L(I,M,A,V,k,X){if(I.visible===!1)return;if(I.layers.test(k)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&X===As)&&(!I.frustumCulled||I.intersectsFrustum(n))){I.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,I.matrixWorld);let j=e.update(I),ne=I.material;if(Array.isArray(ne)){let le=j.groups;for(let J=0,pe=le.length;J<pe;J++){let se=le[J],_e=ne[se.materialIndex];if(_e&&_e.visible){let Oe=B(I,_e,V,X);I.onBeforeShadow(i,I,M,A,j,Oe,se),i.renderBufferDirect(A,null,j,Oe,I,se),I.onAfterShadow(i,I,M,A,j,Oe,se)}}}else if(ne.visible){let le=B(I,ne,V,X);I.onBeforeShadow(i,I,M,A,j,le,null),i.renderBufferDirect(A,null,j,le,I,null),I.onAfterShadow(i,I,M,A,j,le,null)}}let G=I.children;for(let j=0,ne=G.length;j<ne;j++)L(G[j],M,A,V,k,X)}function U(I){I.target.removeEventListener("dispose",U);for(let A in d){let V=d[A],k=I.target.uuid;k in V&&(V[k].dispose(),delete V[k])}}}function rw(i,e){function t(){let z=!1,ce=new zt,ye=null,Z=new zt(0,0,0,0);return{setMask:function(K){ye!==K&&!z&&(i.colorMask(K,K,K,K),ye=K)},setLocked:function(K){z=K},setClear:function(K,Ie,Ke,xe,Qe){Qe===!0&&(K*=xe,Ie*=xe,Ke*=xe),ce.set(K,Ie,Ke,xe),Z.equals(ce)===!1&&(i.clearColor(K,Ie,Ke,xe),Z.copy(ce))},reset:function(){z=!1,ye=null,Z.set(-1,0,0,0)}}}function n(){let z=!1,ce=!1,ye=null,Z=null,K=null;return{setReversed:function(Ie){if(ce!==Ie){let Ke=e.get("EXT_clip_control");Ie?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),ce=Ie;let xe=K;K=null,this.setClear(xe)}},getReversed:function(){return ce},setTest:function(Ie){Ie?ve(i.DEPTH_TEST):$e(i.DEPTH_TEST)},setMask:function(Ie){ye!==Ie&&!z&&(i.depthMask(Ie),ye=Ie)},setFunc:function(Ie){if(ce&&(Ie=ep[Ie]),Z!==Ie){switch(Ie){case Ja:i.depthFunc(i.NEVER);break;case Ka:i.depthFunc(i.ALWAYS);break;case ja:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case Qa:i.depthFunc(i.EQUAL);break;case el:i.depthFunc(i.GEQUAL);break;case tl:i.depthFunc(i.GREATER);break;case nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=Ie}},setLocked:function(Ie){z=Ie},setClear:function(Ie){K!==Ie&&(K=Ie,ce&&(Ie=1-Ie),i.clearDepth(Ie))},reset:function(){z=!1,ye=null,Z=null,K=null,ce=!1}}}function r(){let z=!1,ce=null,ye=null,Z=null,K=null,Ie=null,Ke=null,xe=null,Qe=null;return{setTest:function(qe){z||(qe?ve(i.STENCIL_TEST):$e(i.STENCIL_TEST))},setMask:function(qe){ce!==qe&&!z&&(i.stencilMask(qe),ce=qe)},setFunc:function(qe,Ce,ot){(ye!==qe||Z!==Ce||K!==ot)&&(i.stencilFunc(qe,Ce,ot),ye=qe,Z=Ce,K=ot)},setOp:function(qe,Ce,ot){(Ie!==qe||Ke!==Ce||xe!==ot)&&(i.stencilOp(qe,Ce,ot),Ie=qe,Ke=Ce,xe=ot)},setLocked:function(qe){z=qe},setClear:function(qe){Qe!==qe&&(i.clearStencil(qe),Qe=qe)},reset:function(){z=!1,ce=null,ye=null,Z=null,K=null,Ie=null,Ke=null,xe=null,Qe=null}}}let o=new t,l=new n,c=new r,u={},d=new WeakMap,p={},_={},m={},v=new WeakMap,x=[],E=null,y=!1,b=null,D=null,B=null,L=null,U=null,I=null,M=null,A=new it(0,0,0),V=0,k=!1,X=null,O=null,G=null,j=null,ne=null,le=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,pe=0,se=i.getParameter(i.VERSION);se.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(se)[1]),J=pe>=1):se.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),J=pe>=2);let _e=null,Oe={},Ge=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),ee=new zt().fromArray(Ge),Se=new zt().fromArray(ae);function Ae(z,ce,ye,Z){let K=new Uint8Array(4),Ie=i.createTexture();i.bindTexture(z,Ie),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<ye;Ke++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,K):i.texImage2D(ce+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,K);return Ie}let Fe={};Fe[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Fe[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Fe[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ve(i.DEPTH_TEST),l.setFunc(ps),Bt(!1),Un(Sh),ve(i.CULL_FACE),Ht(zr);function ve(z){p[z]!==!0&&(i.enable(z),p[z]=!0)}function $e(z){p[z]!==!1&&(i.disable(z),p[z]=!1)}function xt(z,ce){return z===i.FRAMEBUFFER?m[i.DRAW_FRAMEBUFFER]===ce&&m[i.READ_FRAMEBUFFER]===ce?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ce),m[i.DRAW_FRAMEBUFFER]=ce,m[i.READ_FRAMEBUFFER]=ce,!0):m[z]===ce?!1:(i.bindFramebuffer(z,ce),m[z]=ce,!0)}function me(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),m[z]||null}function Ue(z,ce){let ye=x,Z=!1;if(z){ye=v.get(ce),ye===void 0&&(ye=[],v.set(ce,ye));let K=z.textures;if(ye.length!==K.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let Ie=0,Ke=K.length;Ie<Ke;Ie++)ye[Ie]=i.COLOR_ATTACHMENT0+Ie;ye.length=K.length,Z=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,Z=!0);Z&&i.drawBuffers(ye)}function Tt(z){return E!==z?(i.useProgram(z),E=z,!0):!1}let ht={[Vr]:i.FUNC_ADD,[bf]:i.FUNC_SUBTRACT,[wf]:i.FUNC_REVERSE_SUBTRACT};ht[Ef]=i.MIN,ht[Tf]=i.MAX;let Ft={[Af]:i.ZERO,[Rf]:i.ONE,[Cf]:i.SRC_COLOR,[Eh]:i.SRC_ALPHA,[Ff]:i.SRC_ALPHA_SATURATE,[Df]:i.DST_COLOR,[If]:i.DST_ALPHA,[Pf]:i.ONE_MINUS_SRC_COLOR,[Th]:i.ONE_MINUS_SRC_ALPHA,[Nf]:i.ONE_MINUS_DST_COLOR,[Lf]:i.ONE_MINUS_DST_ALPHA,[Uf]:i.CONSTANT_COLOR,[Of]:i.ONE_MINUS_CONSTANT_COLOR,[Bf]:i.CONSTANT_ALPHA,[kf]:i.ONE_MINUS_CONSTANT_ALPHA};function Ht(z,ce,ye,Z,K,Ie,Ke,xe,Qe,qe){if(z===zr){y===!0&&($e(i.BLEND),y=!1);return}if(y===!1&&(ve(i.BLEND),y=!0),z!==Mf){if(z!==b||qe!==k){if((D!==Vr||U!==Vr)&&(i.blendEquation(i.FUNC_ADD),D=Vr,U=Vr),qe)switch(z){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mh:i.blendFunc(i.ONE,i.ONE);break;case bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",z);break}else switch(z){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bh:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wh:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",z);break}B=null,L=null,I=null,M=null,A.set(0,0,0),V=0,b=z,k=qe}return}K=K||ce,Ie=Ie||ye,Ke=Ke||Z,(ce!==D||K!==U)&&(i.blendEquationSeparate(ht[ce],ht[K]),D=ce,U=K),(ye!==B||Z!==L||Ie!==I||Ke!==M)&&(i.blendFuncSeparate(Ft[ye],Ft[Z],Ft[Ie],Ft[Ke]),B=ye,L=Z,I=Ie,M=Ke),(xe.equals(A)===!1||Qe!==V)&&(i.blendColor(xe.r,xe.g,xe.b,Qe),A.copy(xe),V=Qe),b=z,k=!1}function hn(z,ce){z.side===ei?$e(i.CULL_FACE):ve(i.CULL_FACE);let ye=z.side===Cn;ce&&(ye=!ye),Bt(ye),z.blending===Rs&&z.transparent===!1?Ht(zr):Ht(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),l.setFunc(z.depthFunc),l.setTest(z.depthTest),l.setMask(z.depthWrite),o.setMask(z.colorWrite);let Z=z.stencilWrite;c.setTest(Z),Z&&(c.setMask(z.stencilWriteMask),c.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),c.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Tn(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):$e(i.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(z){X!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),X=z)}function Un(z){z!==yf?(ve(i.CULL_FACE),z!==O&&(z===Sh?i.cullFace(i.BACK):z===xf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$e(i.CULL_FACE),O=z}function rn(z){z!==G&&(J&&i.lineWidth(z),G=z)}function Tn(z,ce,ye){z?(ve(i.POLYGON_OFFSET_FILL),(j!==ce||ne!==ye)&&(j=ce,ne=ye,l.getReversed()&&(ce=-ce,ye=-ye),i.polygonOffset(ce,ye))):$e(i.POLYGON_OFFSET_FILL)}function Jt(z){z?ve(i.SCISSOR_TEST):$e(i.SCISSOR_TEST)}function un(z){z===void 0&&(z=i.TEXTURE0+le-1),_e!==z&&(i.activeTexture(z),_e=z)}function q(z,ce,ye){ye===void 0&&(_e===null?ye=i.TEXTURE0+le-1:ye=_e);let Z=Oe[ye];Z===void 0&&(Z={type:void 0,texture:void 0},Oe[ye]=Z),(Z.type!==z||Z.texture!==ce)&&(_e!==ye&&(i.activeTexture(ye),_e=ye),i.bindTexture(z,ce||Fe[z]),Z.type=z,Z.texture=ce)}function Kt(){let z=Oe[_e];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Ut(){try{i.compressedTexImage2D(...arguments)}catch(z){nt("WebGLState:",z)}}function Dt(){try{i.compressedTexImage3D(...arguments)}catch(z){nt("WebGLState:",z)}}function Te(){try{i.texSubImage2D(...arguments)}catch(z){nt("WebGLState:",z)}}function Mt(){try{i.texSubImage3D(...arguments)}catch(z){nt("WebGLState:",z)}}function Je(){try{i.compressedTexSubImage2D(...arguments)}catch(z){nt("WebGLState:",z)}}function rt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){nt("WebGLState:",z)}}function N(){try{i.texStorage2D(...arguments)}catch(z){nt("WebGLState:",z)}}function C(){try{i.texStorage3D(...arguments)}catch(z){nt("WebGLState:",z)}}function ie(){try{i.texImage2D(...arguments)}catch(z){nt("WebGLState:",z)}}function be(){try{i.texImage3D(...arguments)}catch(z){nt("WebGLState:",z)}}function ge(z){return _[z]!==void 0?_[z]:i.getParameter(z)}function Re(z,ce){_[z]!==ce&&(i.pixelStorei(z,ce),_[z]=ce)}function Le(z){ee.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),ee.copy(z))}function he(z){Se.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Se.copy(z))}function ue(z,ce){let ye=d.get(ce);ye===void 0&&(ye=new WeakMap,d.set(ce,ye));let Z=ye.get(z);Z===void 0&&(Z=i.getUniformBlockIndex(ce,z.name),i.uniformBlockBinding(ce,Z,Z),ye.set(z,Z))}function Pe(z,ce,ye){let K=d.get(ce).get(z);u[K]!==ye&&(i.bindBufferBase(i.UNIFORM_BUFFER,K,ye),u[K]=ye)}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),l.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},_={},_e=null,Oe={},m={},u={},v=new WeakMap,x=[],E=null,y=!1,b=null,D=null,B=null,L=null,U=null,I=null,M=null,A=new it(0,0,0),V=0,k=!1,X=null,O=null,G=null,j=null,ne=null,ee.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:ve,disable:$e,bindFramebuffer:xt,getBoundFramebuffer:me,drawBuffers:Ue,useProgram:Tt,setBlending:Ht,setMaterial:hn,setFlipSided:Bt,setCullFace:Un,setLineWidth:rn,setPolygonOffset:Tn,setScissorTest:Jt,activeTexture:un,bindTexture:q,unbindTexture:Kt,compressedTexImage2D:Ut,compressedTexImage3D:Dt,texImage2D:ie,texImage3D:be,pixelStorei:Re,getParameter:ge,updateUBOMapping:ue,uniformBlockBinding:Pe,texStorage2D:N,texStorage3D:C,texSubImage2D:Te,texSubImage3D:Mt,compressedTexSubImage2D:Je,compressedTexSubImage3D:rt,scissor:Le,viewport:he,reset:He}}function sw(i,e,t,n,r,o,l){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new ze,p=new WeakMap,_=new Set,m,v=new WeakMap,x=new Set,E=new FinalizationRegistry(N=>x.delete(N)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(N,C){return y?new OffscreenCanvas(N,C):co("canvas")}function D(N,C,ie){let be=1,ge=rt(N);if((ge.width>ie||ge.height>ie)&&(be=ie/Math.max(ge.width,ge.height)),be<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Re=Math.floor(be*ge.width),Le=Math.floor(be*ge.height);m===void 0&&(m=b(Re,Le));let he=C?b(Re,Le):m;return he.width=Re,he.height=Le,he.getContext("2d").drawImage(N,0,0,Re,Le),tt("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Re+"x"+Le+")."),he}else return"data"in N&&tt("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),N;return N}function B(N){return N.type===Hn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function L(N){i.generateMipmap(N)}function U(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function I(N,C,ie,be,ge,Re=!1){if(N!==null){if(i[N]!==void 0)return i[N];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Le;be&&(Le=e.get("EXT_texture_norm16"),Le||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=C;if(C===i.RED&&(ie===i.FLOAT&&(he=i.R32F),ie===i.HALF_FLOAT&&(he=i.R16F),ie===i.UNSIGNED_BYTE&&(he=i.R8),ie===i.UNSIGNED_SHORT&&Le&&(he=Le.R16_EXT),ie===i.SHORT&&Le&&(he=Le.R16_SNORM_EXT)),C===i.RED_INTEGER&&(ie===i.UNSIGNED_BYTE&&(he=i.R8UI),ie===i.UNSIGNED_SHORT&&(he=i.R16UI),ie===i.UNSIGNED_INT&&(he=i.R32UI),ie===i.BYTE&&(he=i.R8I),ie===i.SHORT&&(he=i.R16I),ie===i.INT&&(he=i.R32I)),C===i.RG&&(ie===i.FLOAT&&(he=i.RG32F),ie===i.HALF_FLOAT&&(he=i.RG16F),ie===i.UNSIGNED_BYTE&&(he=i.RG8),ie===i.UNSIGNED_SHORT&&Le&&(he=Le.RG16_EXT),ie===i.SHORT&&Le&&(he=Le.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(ie===i.UNSIGNED_BYTE&&(he=i.RG8UI),ie===i.UNSIGNED_SHORT&&(he=i.RG16UI),ie===i.UNSIGNED_INT&&(he=i.RG32UI),ie===i.BYTE&&(he=i.RG8I),ie===i.SHORT&&(he=i.RG16I),ie===i.INT&&(he=i.RG32I)),C===i.RGB_INTEGER&&(ie===i.UNSIGNED_BYTE&&(he=i.RGB8UI),ie===i.UNSIGNED_SHORT&&(he=i.RGB16UI),ie===i.UNSIGNED_INT&&(he=i.RGB32UI),ie===i.BYTE&&(he=i.RGB8I),ie===i.SHORT&&(he=i.RGB16I),ie===i.INT&&(he=i.RGB32I)),C===i.RGBA_INTEGER&&(ie===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),ie===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),ie===i.UNSIGNED_INT&&(he=i.RGBA32UI),ie===i.BYTE&&(he=i.RGBA8I),ie===i.SHORT&&(he=i.RGBA16I),ie===i.INT&&(he=i.RGBA32I)),C===i.RGB&&(ie===i.UNSIGNED_SHORT&&Le&&(he=Le.RGB16_EXT),ie===i.SHORT&&Le&&(he=Le.RGB16_SNORM_EXT),ie===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),ie===i.UNSIGNED_INT_10F_11F_11F_REV&&(he=i.R11F_G11F_B10F)),C===i.RGBA){let ue=Re?lo:_t.getTransfer(ge);ie===i.FLOAT&&(he=i.RGBA32F),ie===i.HALF_FLOAT&&(he=i.RGBA16F),ie===i.UNSIGNED_BYTE&&(he=ue===Lt?i.SRGB8_ALPHA8:i.RGBA8),ie===i.UNSIGNED_SHORT&&Le&&(he=Le.RGBA16_EXT),ie===i.SHORT&&Le&&(he=Le.RGBA16_SNORM_EXT),ie===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),ie===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function M(N,C){let ie;return N?C===null||C===fi||C===Gr?ie=i.DEPTH24_STENCIL8:C===Hn?ie=i.DEPTH32F_STENCIL8:C===Ps&&(ie=i.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===fi||C===Gr?ie=i.DEPTH_COMPONENT24:C===Hn?ie=i.DEPTH_COMPONENT32F:C===Ps&&(ie=i.DEPTH_COMPONENT16),ie}function A(N,C){return B(N)===!0||N.isFramebufferTexture&&N.minFilter!==Xt&&N.minFilter!==xn?Math.log2(Math.max(C.width,C.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?C.mipmaps.length:1}function V(N){let C=new WeakRef(N);n.get(N).__ref=C,x.add(C),E.register(N,C,C)}function k(N){let C=n.get(N).__ref;C!==void 0&&(x.delete(C),E.unregister(C))}function X(N){G(N.target)}function O(N){j(N.target)}function G(N){N.removeEventListener("dispose",X),k(N),le(N),N.isVideoTexture&&p.delete(N),N.isHTMLTexture&&_.delete(N)}function j(N){N.removeEventListener("dispose",O),k(N),pe(N)}function ne(){for(let N of x){let C=N.deref();C!==void 0&&(C.isRenderTarget===!0?j(C):G(C))}x.clear(),_.clear()}function le(N){let C=n.get(N);if(C.__webglInit===void 0)return;let ie=N.source,be=v.get(ie);if(be){let ge=be[C.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&J(N),Object.keys(be).length===0&&v.delete(ie)}n.remove(N)}function J(N){let C=n.get(N);i.deleteTexture(C.__webglTexture);let ie=N.source,be=v.get(ie);delete be[C.__cacheKey],l.memory.textures--}function pe(N){let C=n.get(N);C.__depthDisposeCallback&&C.__depthDisposeCallback();let ie=N.depthTexture;if(ie&&ie.renderTarget===N&&G(ie),N.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(C.__webglFramebuffer[ge]))for(let Re=0;Re<C.__webglFramebuffer[ge].length;Re++)i.deleteFramebuffer(C.__webglFramebuffer[ge][Re]);else i.deleteFramebuffer(C.__webglFramebuffer[ge]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[ge])}else{if(Array.isArray(C.__webglFramebuffer))for(let ge=0;ge<C.__webglFramebuffer.length;ge++)i.deleteFramebuffer(C.__webglFramebuffer[ge]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ge=0;ge<C.__webglColorRenderbuffer.length;ge++)C.__webglColorRenderbuffer[ge]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[ge]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let be=N.textures;for(let ge=0,Re=be.length;ge<Re;ge++){let Le=n.get(be[ge]);Le.__webglTexture&&(i.deleteTexture(Le.__webglTexture),l.memory.textures--),n.remove(be[ge])}n.remove(N)}let se=0;function _e(){se=0}function Oe(){return se}function Ge(N){se=N}function ae(){let N=se;return N>=r.maxTextures&&tt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+r.maxTextures),se+=1,N}function ee(N){let C=[];return C.push(N.wrapS),C.push(N.wrapT),C.push(N.wrapR||0),C.push(N.magFilter),C.push(N.minFilter),C.push(N.anisotropy),C.push(N.internalFormat),C.push(N.format),C.push(N.type),C.push(N.generateMipmaps),C.push(N.mipmapsAutoUpdate),C.push(N.premultiplyAlpha),C.push(N.flipY),C.push(N.unpackAlignment),C.push(N.colorSpace),C.join()}function Se(N,C){let ie=n.get(N);if(N.isVideoTexture&&Mt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&ie.__version!==N.version){let be=N.image;if(be===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(be.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ht(ie,N,C);return}}else N.isExternalTexture&&(ie.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture,i.TEXTURE0+C)}function Ae(N,C){let ie=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ie.__version!==N.version){Ht(ie,N,C);return}else N.isExternalTexture&&(ie.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ie.__webglTexture,i.TEXTURE0+C)}function Fe(N,C){let ie=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ie.__version!==N.version){Ht(ie,N,C);return}t.bindTexture(i.TEXTURE_3D,ie.__webglTexture,i.TEXTURE0+C)}function ve(N,C){let ie=n.get(N);if(N.version>0&&ie.__version!==N.version){hn(ie,N,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture,i.TEXTURE0+C)}let $e={[ar]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[ms]:i.MIRRORED_REPEAT},xt={[Xt]:i.NEAREST,[Cs]:i.NEAREST_MIPMAP_NEAREST,[Uo]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[Rl]:i.LINEAR_MIPMAP_NEAREST,[Zi]:i.LINEAR_MIPMAP_LINEAR},me={[Xf]:i.NEVER,[Wh]:i.ALWAYS,[$f]:i.LESS,[Gh]:i.LEQUAL,[qf]:i.EQUAL,[Hh]:i.GEQUAL,[Yf]:i.GREATER,[Zf]:i.NOTEQUAL};function Ue(N,C){let ie=C.magFilter,be=C.minFilter;if(C.type===Hn&&C.format!==Ai&&C.format!==Li&&e.has("OES_texture_float_linear")===!1&&((ie!==Xt||be!==Xt&&be!==Cs)&&Ti("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ie=Xt,be=be!==Xt&&be!==xn&&C.mipmaps.length>0?Cs:Xt),i.texParameteri(N,i.TEXTURE_WRAP_S,$e[C.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,$e[C.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,$e[C.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,xt[ie]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,xt[be]),C.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,me[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Xt||C.minFilter!==Uo&&C.minFilter!==Zi||C.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let ge=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,ge.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Tt(N,C){let ie=!1;N.__webglInit===void 0&&(N.__webglInit=!0,C.addEventListener("dispose",X),V(C));let be=C.source,ge=v.get(be);ge===void 0&&(ge={},v.set(be,ge));let Re=ee(C);if(Re!==N.__cacheKey){ge[Re]===void 0&&(ge[Re]={texture:i.createTexture(),usedTimes:0},l.memory.textures++,ie=!0),ge[Re].usedTimes++;let Le=ge[N.__cacheKey];Le!==void 0&&(ge[N.__cacheKey].usedTimes--,Le.usedTimes===0&&J(C)),N.__cacheKey=Re,N.__webglTexture=ge[Re].texture}return ie}function ht(N,C,ie){return Math.floor(Math.floor(N/ie)/C)}function Ft(N,C,ie,be){let Re=N.updateRanges;if(Re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,ie,be,C.data);else{Re.sort((He,z)=>He.start-z.start);let Le=0;for(let He=1;He<Re.length;He++){let z=Re[Le],ce=Re[He],ye=z.start+z.count,Z=ht(ce.start,C.width,4),K=ht(z.start,C.width,4);ce.start<=ye+1&&Z===K&&ht(ce.start+ce.count-1,C.width,4)===Z?z.count=Math.max(z.count,ce.start+ce.count-z.start):(++Le,Re[Le]=ce)}Re.length=Le+1;let he=t.getParameter(i.UNPACK_ROW_LENGTH),ue=t.getParameter(i.UNPACK_SKIP_PIXELS),Pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let He=0,z=Re.length;He<z;He++){let ce=Re[He],ye=Math.floor(ce.start/4),Z=Math.ceil(ce.count/4),K=ye%C.width,Ie=Math.floor(ye/C.width),Ke=Z,xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(i.TEXTURE_2D,0,K,Ie,Ke,xe,ie,be,C.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,he),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe)}}function Ht(N,C,ie){let be=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(be=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(be=i.TEXTURE_3D);let ge=Tt(N,C),Re=C.source;t.bindTexture(be,N.__webglTexture,i.TEXTURE0+ie);let Le=n.get(Re);if(Re.version!==Le.__version||ge===!0){if(t.activeTexture(i.TEXTURE0+ie),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let xe=_t.getPrimaries(_t.workingColorSpace),Qe=C.colorSpace===mi?null:_t.getPrimaries(C.colorSpace),qe=C.colorSpace===mi||xe===Qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let ue=D(C.image,!1,r.maxTextureSize);ue=Je(C,ue);let Pe=o.convert(C.format,C.colorSpace),He=o.convert(C.type),z=I(C.internalFormat,Pe,He,C.normalized,C.colorSpace,C.isVideoTexture);Ue(be,C);let ce,ye=C.mipmaps,Z=C.isVideoTexture!==!0,K=Le.__version===void 0||ge===!0,Ie=Re.dataReady,Ke=A(C,ue);if(C.isDepthTexture)z=M(C.format===Li,C.type),K&&(Z?t.texStorage2D(i.TEXTURE_2D,1,z,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,z,ue.width,ue.height,0,Pe,He,null));else if(C.isDataTexture)if(ye.length>0){Z&&K&&t.texStorage2D(i.TEXTURE_2D,Ke,z,ye[0].width,ye[0].height);for(let xe=0,Qe=ye.length;xe<Qe;xe++)ce=ye[xe],Z?Ie&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ce.width,ce.height,Pe,He,ce.data):t.texImage2D(i.TEXTURE_2D,xe,z,ce.width,ce.height,0,Pe,He,ce.data);C.generateMipmaps=!1}else Z?(K&&t.texStorage2D(i.TEXTURE_2D,Ke,z,ue.width,ue.height),Ie&&Ft(C,ue,Pe,He)):t.texImage2D(i.TEXTURE_2D,0,z,ue.width,ue.height,0,Pe,He,ue.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Z&&K&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,z,ye[0].width,ye[0].height,ue.depth);for(let xe=0,Qe=ye.length;xe<Qe;xe++)if(ce=ye[xe],C.format!==Wn)if(Pe!==null)if(Z){if(Ie)if(C.layerUpdates.size>0){let qe=Qh(ce.width,ce.height,C.format,C.type);for(let Ce of C.layerUpdates){let ot=ce.data.subarray(Ce*qe/ce.data.BYTES_PER_ELEMENT,(Ce+1)*qe/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Ce,ce.width,ce.height,1,Pe,ot)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ce.width,ce.height,ue.depth,Pe,ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,z,ce.width,ce.height,ue.depth,0,ce.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?Ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ce.width,ce.height,ue.depth,Pe,He,ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,z,ce.width,ce.height,ue.depth,0,Pe,He,ce.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Z&&K&&t.texStorage2D(i.TEXTURE_2D,Ke,z,ye[0].width,ye[0].height);for(let xe=0,Qe=ye.length;xe<Qe;xe++)ce=ye[xe],C.format!==Wn?Pe!==null?Z?Ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,ce.width,ce.height,Pe,ce.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,z,ce.width,ce.height,0,ce.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?Ie&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ce.width,ce.height,Pe,He,ce.data):t.texImage2D(i.TEXTURE_2D,xe,z,ce.width,ce.height,0,Pe,He,ce.data)}else if(C.isDataArrayTexture)if(Z){if(K&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,z,ue.width,ue.height,ue.depth),Ie)if(C.layerUpdates.size>0){let xe=Qh(ue.width,ue.height,C.format,C.type);for(let Qe of C.layerUpdates){let qe=ue.data.subarray(Qe*xe/ue.data.BYTES_PER_ELEMENT,(Qe+1)*xe/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qe,ue.width,ue.height,1,Pe,He,qe)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Pe,He,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,z,ue.width,ue.height,ue.depth,0,Pe,He,ue.data);else if(C.isData3DTexture)Z?(K&&t.texStorage3D(i.TEXTURE_3D,Ke,z,ue.width,ue.height,ue.depth),Ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Pe,He,ue.data)):t.texImage3D(i.TEXTURE_3D,0,z,ue.width,ue.height,ue.depth,0,Pe,He,ue.data);else if(C.isFramebufferTexture){if(K)if(Z)t.texStorage2D(i.TEXTURE_2D,Ke,z,ue.width,ue.height);else{let xe=ue.width,Qe=ue.height;for(let qe=0;qe<Ke;qe++)t.texImage2D(i.TEXTURE_2D,qe,z,xe,Qe,0,Pe,He,null),xe>>=1,Qe>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let xe=i.canvas;if(xe.getAttribute("content")!=="drawable"&&xe.setAttribute("content","drawable"),ue.hasAttribute("drawable")||ue.setAttribute("drawable",""),ue.parentNode!==xe){xe.appendChild(ue),_.add(C),xe.onpaint=ot=>{let $t=ot.changedElements;for(let On of _)$t.includes(On.image)&&(On.needsUpdate=!0)},xe.requestPaint();return}let Qe;try{Qe=xe.getElementImageDefaultSize(ue)}catch(ot){if(ot.name!=="InvalidStateError")throw ot;xe.requestPaint();return}let qe=Math.ceil(Qe.width),Ce=Math.ceil(Qe.height);if(qe===0||Ce===0)return;(K||N.__width!==qe||N.__height!==Ce)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,qe,Ce,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=qe,N.__height=Ce),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ue,{width:qe,height:Ce}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ye.length>0){if(Z&&K){let xe=rt(ye[0]);t.texStorage2D(i.TEXTURE_2D,Ke,z,xe.width,xe.height)}for(let xe=0,Qe=ye.length;xe<Qe;xe++)ce=ye[xe],Z?Ie&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Pe,He,ce):t.texImage2D(i.TEXTURE_2D,xe,z,Pe,He,ce);C.generateMipmaps=!1}else if(Z){if(K){let xe=rt(ue);t.texStorage2D(i.TEXTURE_2D,Ke,z,xe.width,xe.height)}Ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Pe,He,ue)}else t.texImage2D(i.TEXTURE_2D,0,z,Pe,He,ue);B(C)&&C.mipmapsAutoUpdate===!0&&L(be),Le.__version=Re.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function hn(N,C,ie){if(C.image.length!==6)return;let be=Tt(N,C),ge=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+ie);let Re=n.get(ge);if(ge.version!==Re.__version||be===!0){t.activeTexture(i.TEXTURE0+ie);let Le=_t.getPrimaries(_t.workingColorSpace),he=C.colorSpace===mi?null:_t.getPrimaries(C.colorSpace),ue=C.colorSpace===mi||Le===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Pe=C.isCompressedTexture||C.image[0].isCompressedTexture,He=C.image[0]&&C.image[0].isDataTexture,z=[];for(let Ce=0;Ce<6;Ce++)!Pe&&!He?z[Ce]=D(C.image[Ce],!0,r.maxCubemapSize):z[Ce]=He?C.image[Ce].image:C.image[Ce],z[Ce]=Je(C,z[Ce]);let ce=z[0],ye=o.convert(C.format,C.colorSpace),Z=o.convert(C.type),K=I(C.internalFormat,ye,Z,C.normalized,C.colorSpace),Ie=C.isVideoTexture!==!0,Ke=Re.__version===void 0||be===!0,xe=ge.dataReady,Qe=A(C,ce);Ue(i.TEXTURE_CUBE_MAP,C);let qe;if(C.isDepthTexture){if(K=M(C.format===Li,C.type),Ke)if(Ie)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,K,ce.width,ce.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,K,ce.width,ce.height,0,ye,Z,null)}else if(Pe){Ie&&Ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,K,ce.width,ce.height);for(let Ce=0;Ce<6;Ce++){qe=z[Ce].mipmaps;for(let ot=0;ot<qe.length;ot++){let $t=qe[ot];C.format!==Wn?ye!==null?Ie?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ot,0,0,$t.width,$t.height,ye,$t.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ot,K,$t.width,$t.height,0,$t.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ot,0,0,$t.width,$t.height,ye,Z,$t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ot,K,$t.width,$t.height,0,ye,Z,$t.data)}}}else{if(qe=C.mipmaps,Ie&&Ke){qe.length>0&&Qe++;let Ce=rt(z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,K,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(He){Ie?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,z[Ce].width,z[Ce].height,ye,Z,z[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,K,z[Ce].width,z[Ce].height,0,ye,Z,z[Ce].data);for(let ot=0;ot<qe.length;ot++){let On=qe[ot].image[Ce].image;Ie?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ot+1,0,0,On.width,On.height,ye,Z,On.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ot+1,K,On.width,On.height,0,ye,Z,On.data)}}else{Ie?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ye,Z,z[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,K,ye,Z,z[Ce]);for(let ot=0;ot<qe.length;ot++){let $t=qe[ot];Ie?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ot+1,0,0,ye,Z,$t.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ot+1,K,ye,Z,$t.image[Ce])}}}B(C)&&C.mipmapsAutoUpdate===!0&&L(i.TEXTURE_CUBE_MAP),Re.__version=ge.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function Bt(N,C,ie,be,ge,Re){let Le=o.convert(ie.format,ie.colorSpace),he=o.convert(ie.type),ue=I(ie.internalFormat,Le,he,ie.normalized,ie.colorSpace),Pe=n.get(C),He=n.get(ie);if(He.__renderTarget=C,!Pe.__hasExternalTextures){let z=Math.max(1,C.width>>Re),ce=Math.max(1,C.height>>Re);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,Re,ue,z,ce,C.depth,0,Le,he,null):t.texImage2D(ge,Re,ue,z,ce,0,Le,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),Te(C)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ge,He.__webglTexture,0,Dt(C)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,be,ge,He.__webglTexture,Re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Un(N,C,ie){if(i.bindRenderbuffer(i.RENDERBUFFER,N),C.depthBuffer){let be=C.depthTexture,ge=be&&be.isDepthTexture?be.type:null,Re=M(C.stencilBuffer,ge),Le=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Te(C)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(C),Re,C.width,C.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(C),Re,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Re,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,N)}else{let be=C.textures;for(let ge=0;ge<be.length;ge++){let Re=be[ge],Le=o.convert(Re.format,Re.colorSpace),he=o.convert(Re.type),ue=I(Re.internalFormat,Le,he,Re.normalized,Re.colorSpace);Te(C)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(C),ue,C.width,C.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(C),ue,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ue,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function rn(N,C,ie){let be=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ge=n.get(C.depthTexture);ge.__renderTarget=C;let Re=be?C.depthTexture.image[0]:C.depthTexture.image;(!ge.__webglTexture||Re.width!==C.width||Re.height!==C.height)&&(Re.width=C.width,Re.height=C.height,C.depthTexture.needsUpdate=!0),be?ve(C.depthTexture,0):Se(C.depthTexture,0);let Le=ge.__webglTexture,he=Dt(C),ue=be?i.TEXTURE_CUBE_MAP_POSITIVE_X+ie:i.TEXTURE_2D,Pe=C.depthTexture.format===Li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Ai)Te(C)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pe,ue,Le,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,Pe,ue,Le,0);else if(C.depthTexture.format===Li)Te(C)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pe,ue,Le,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,Pe,ue,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tn(N){let C=n.get(N),ie=N.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==N.depthTexture){let be=N.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),be){let ge=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,be.removeEventListener("dispose",ge)};be.addEventListener("dispose",ge),C.__depthDisposeCallback=ge}C.__boundDepthTexture=be}if(N.depthTexture&&!C.__autoAllocateDepthBuffer)if(ie)for(let be=0;be<6;be++)rn(C.__webglFramebuffer[be],N,be);else N.texture.mipmaps.length>0?rn(C.__webglFramebuffer[0],N,0):rn(C.__webglFramebuffer,N,0);else if(ie){C.__webglDepthbuffer=[];for(let be=0;be<6;be++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[be]),C.__webglDepthbuffer[be]===void 0)C.__webglDepthbuffer[be]=i.createRenderbuffer(),Un(C.__webglDepthbuffer[be],N,!1);else{let ge=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=C.__webglDepthbuffer[be];i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,Re)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Un(C.__webglDepthbuffer,N,!1);else{let ge=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,Re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(N,C,ie){let be=n.get(N);C!==void 0&&Bt(be.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ie!==void 0&&Tn(N)}function un(N){let C=N.texture,ie=n.get(N),be=n.get(C);N.addEventListener("dispose",O),V(N);let ge=N.textures,Re=N.isWebGLCubeRenderTarget===!0,Le=ge.length>1;if(Le||(be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture()),be.__version=C.version,l.memory.textures++),Re){ie.__webglFramebuffer=[];for(let he=0;he<6;he++)if(C.mipmaps.length>0){ie.__webglFramebuffer[he]=[];for(let ue=0;ue<C.mipmaps.length;ue++)ie.__webglFramebuffer[he][ue]=i.createFramebuffer()}else ie.__webglFramebuffer[he]=i.createFramebuffer()}else{if(C.mipmaps.length>0){ie.__webglFramebuffer=[];for(let he=0;he<C.mipmaps.length;he++)ie.__webglFramebuffer[he]=i.createFramebuffer()}else ie.__webglFramebuffer=i.createFramebuffer();if(Le)for(let he=0,ue=ge.length;he<ue;he++){let Pe=n.get(ge[he]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),l.memory.textures++)}if(N.samples>0&&Te(N)===!1){ie.__webglMultisampledFramebuffer=i.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let he=0;he<ge.length;he++){let ue=ge[he];ie.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ie.__webglColorRenderbuffer[he]);let Pe=o.convert(ue.format,ue.colorSpace),He=o.convert(ue.type),z=I(ue.internalFormat,Pe,He,ue.normalized,ue.colorSpace,N.isXRRenderTarget===!0),ce=Dt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,z,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,ie.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(ie.__webglDepthRenderbuffer=i.createRenderbuffer(),Un(ie.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Re){t.bindTexture(i.TEXTURE_CUBE_MAP,be.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,C);for(let he=0;he<6;he++)if(C.mipmaps.length>0)for(let ue=0;ue<C.mipmaps.length;ue++)Bt(ie.__webglFramebuffer[he][ue],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ue);else Bt(ie.__webglFramebuffer[he],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);B(C)?L(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let he=0,ue=ge.length;he<ue;he++){let Pe=ge[he],He=n.get(Pe),z=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(z=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,He.__webglTexture),Ue(z,Pe),Bt(ie.__webglFramebuffer,N,Pe,i.COLOR_ATTACHMENT0+he,z,0),B(Pe)&&L(z)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(he=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,be.__webglTexture),Ue(he,C),C.mipmaps.length>0)for(let ue=0;ue<C.mipmaps.length;ue++)Bt(ie.__webglFramebuffer[ue],N,C,i.COLOR_ATTACHMENT0,he,ue);else Bt(ie.__webglFramebuffer,N,C,i.COLOR_ATTACHMENT0,he,0);B(C)?L(he):C.mipmaps.length>0&&i.texParameteri(he,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Tn(N)}function q(N){let C=N.textures;for(let ie=0,be=C.length;ie<be;ie++){let ge=C[ie];if(B(ge)&&ge.mipmapsAutoUpdate===!0){let Re=U(N),Le=n.get(ge).__webglTexture;t.bindTexture(Re,Le),L(Re),t.unbindTexture()}}}let Kt=[];function Ut(N){if(N.samples>0){if(Te(N)===!1){let C=N.textures,ie=N.width,be=N.height,ge=i.COLOR_BUFFER_BIT,Re=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(N),he=C.length>1;if(he)for(let Pe=0;Pe<C.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Pe=0;Pe<C.length;Pe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Pe]);let He=n.get(C[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,He,0)}i.blitFramebuffer(0,0,ie,be,0,0,ie,be,ge,i.NEAREST),u===!0&&(Kt.length=0,Kt.push(i.COLOR_ATTACHMENT0+Pe),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Kt.push(Re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Kt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Pe=0;Pe<C.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Pe]);let He=n.get(C[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,He,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&u){let C=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Dt(N){return Math.min(r.maxSamples,N.samples)}function Te(N){let C=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Mt(N){let C=l.render.frame;p.get(N)!==C&&(p.set(N,C),N.update())}function Je(N,C){let ie=N.colorSpace,be=N.format,ge=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||ie!==ao&&ie!==mi&&(_t.getTransfer(ie)===Lt?(be!==Wn||ge!==Dn)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",ie)),C}function rt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(d.width=N.naturalWidth||N.width,d.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(d.width=N.displayWidth,d.height=N.displayHeight):(d.width=N.width,d.height=N.height),d}this.allocateTextureUnit=ae,this.resetTextureUnits=_e,this.getTextureUnits=Oe,this.setTextureUnits=Ge,this.setTexture2D=Se,this.setTexture2DArray=Ae,this.setTexture3D=Fe,this.setTextureCube=ve,this.rebindTextures=Jt,this.setupRenderTarget=un,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Tn,this.setupFrameBufferTexture=Bt,this.useMultisampledRTT=Te,this.dispose=ne}function ow(i,e){function t(n,r=mi){let o,l=_t.getTransfer(r);if(n===Dn)return i.UNSIGNED_BYTE;if(n===Pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uh)return i.BYTE;if(n===Oh)return i.SHORT;if(n===Ps)return i.UNSIGNED_SHORT;if(n===Cl)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===pi)return i.HALF_FLOAT;if(n===zh)return i.ALPHA;if(n===Vh)return i.RGB;if(n===Wn)return i.RGBA;if(n===Ai)return i.DEPTH_COMPONENT;if(n===Li)return i.DEPTH_STENCIL;if(n===Ll)return i.RED;if(n===Dl)return i.RED_INTEGER;if(n===xr)return i.RG;if(n===Nl)return i.RG_INTEGER;if(n===Fl)return i.RGBA_INTEGER;if(n===Oo||n===Bo||n===ko||n===zo)if(l===Lt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Oo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Oo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ul||n===Ol||n===Bl||n===kl)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Ul)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zl||n===Vl||n===Gl||n===Hl||n===Wl||n===Vo||n===Xl)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===zl||n===Vl)return l===Lt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Gl)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hl)return o.COMPRESSED_R11_EAC;if(n===Wl)return o.COMPRESSED_SIGNED_R11_EAC;if(n===Vo)return o.COMPRESSED_RG11_EAC;if(n===Xl)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$l||n===ql||n===Yl||n===Zl||n===Jl||n===Kl||n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===rc||n===sc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===$l)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ql)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yl)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zl)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jl)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kl)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jl)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ql)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ec)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tc)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rc)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sc)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oc||n===ac||n===lc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===oc)return l===Lt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ac)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===hc||n===Go||n===uc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===cc)return o.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Go)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var aw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lw=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Mo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pi({vertexShader:aw,fragmentShader:lw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new on(new Ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends ui{constructor(e,t){super();let n=this,r=null,o=1,l=null,c="local-floor",u=1,d=null,p=null,_=null,m=null,v=null,x=null,E=typeof XRWebGLBinding<"u",y=new cu,b={},D=t.getContextAttributes(),B=null,L=null,U=[],I=[],M=new ze,A=null,V=null,k=new Rn;k.viewport=new zt;let X=new Rn;X.viewport=new zt;let O=[k,X],G=new Al,j=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let Se=U[ee];return Se===void 0&&(Se=new Ss,U[ee]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(ee){let Se=U[ee];return Se===void 0&&(Se=new Ss,U[ee]=Se),Se.getGripSpace()},this.getHand=function(ee){let Se=U[ee];return Se===void 0&&(Se=new Ss,U[ee]=Se),Se.getHandSpace()};function le(ee){let Se=I.indexOf(ee.inputSource);if(Se===-1)return;let Ae=U[Se];Ae!==void 0&&(Ae.update(ee.inputSource,ee.frame,d||l),Ae.dispatchEvent({type:ee.type,data:ee.inputSource}))}function J(){r.removeEventListener("select",le),r.removeEventListener("selectstart",le),r.removeEventListener("selectend",le),r.removeEventListener("squeeze",le),r.removeEventListener("squeezestart",le),r.removeEventListener("squeezeend",le),r.removeEventListener("end",J),r.removeEventListener("inputsourceschange",pe);for(let ee=0;ee<U.length;ee++){let Se=I[ee];Se!==null&&(I[ee]=null,U[ee].disconnect(Se))}j=null,ne=null,y.reset();for(let ee in b)delete b[ee];if(e.setRenderTarget(B),v=null,m=null,_=null,r=null,L=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(M.width,M.height,!1),V!==null){let ee=V.camera;ee.fov=V.fov,ee.zoom=V.zoom,ee.updateProjectionMatrix(),V=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){o=ee,n.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){c=ee,n.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||l},this.setReferenceSpace=function(ee){d=ee},this.getBaseLayer=function(){return m!==null?m:v},this.getBinding=function(){return _===null&&E&&(_=new XRWebGLBinding(r,t)),_},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(B=e.getRenderTarget(),r.addEventListener("select",le),r.addEventListener("selectstart",le),r.addEventListener("selectend",le),r.addEventListener("squeeze",le),r.addEventListener("squeezestart",le),r.addEventListener("squeezeend",le),r.addEventListener("end",J),r.addEventListener("inputsourceschange",pe),D.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(M),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Fe=null,ve=null;D.depth&&(ve=D.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=D.stencil?Li:Ai,Fe=D.stencil?Gr:fi);let $e={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:o};_=this.getBinding(),m=_.createProjectionLayer($e),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),L=new Vn(m.textureWidth,m.textureHeight,{format:Wn,type:Dn,depthTexture:new qi(m.textureWidth,m.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:D.stencil,colorSpace:e.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let Ae={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:o};v=new XRWebGLLayer(r,t,Ae),r.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),L=new Vn(v.framebufferWidth,v.framebufferHeight,{format:Wn,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(u),d=null,l=await r.requestReferenceSpace(c),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function pe(ee){for(let Se=0;Se<ee.removed.length;Se++){let Ae=ee.removed[Se],Fe=I.indexOf(Ae);Fe>=0&&(I[Fe]=null,U[Fe].disconnect(Ae))}for(let Se=0;Se<ee.added.length;Se++){let Ae=ee.added[Se],Fe=I.indexOf(Ae);if(Fe===-1){for(let $e=0;$e<U.length;$e++)if($e>=I.length){I.push(Ae),Fe=$e;break}else if(I[$e]===null){I[$e]=Ae,Fe=$e;break}if(Fe===-1)break}let ve=U[Fe];ve&&ve.connect(Ae)}}function se(ee,Se){Se===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(Se.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let Se=ee.near,Ae=ee.far;y.texture!==null&&(y.depthNear>0&&(Se=y.depthNear),y.depthFar>0&&(Ae=y.depthFar)),G.near=X.near=k.near=Se,G.far=X.far=k.far=Ae,(j!==G.near||ne!==G.far)&&(r.updateRenderState({depthNear:G.near,depthFar:G.far}),j=G.near,ne=G.far),G.layers.mask=ee.layers.mask|6,k.layers.mask=G.layers.mask&-5,X.layers.mask=G.layers.mask&-3;let Fe=ee.parent,ve=G.cameras;se(G,Fe);for(let $e=0;$e<ve.length;$e++)se(ve[$e],Fe);G.projectionMatrix.copy(k.projectionMatrix),G.projectionMatrixInverse.copy(k.projectionMatrixInverse),V===null&&ee.isPerspectiveCamera&&(V={camera:ee,fov:ee.fov,zoom:ee.zoom}),_e(ee,G,Fe)};function _e(ee,Se,Ae){Ae===null?ee.matrix.copy(Se.matrixWorld):(ee.matrix.copy(Ae.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(Se.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(Se.projectionMatrix),ee.projectionMatrixInverse.copy(Se.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=ys*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(m===null&&v===null))return u},this.setFoveation=function(ee){u=ee,m!==null&&(m.fixedFoveation=ee),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=ee)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(G)},this.getCameraTexture=function(ee){return b[ee]};let Oe=null;function Ge(ee,Se){if(p=Se.getViewerPose(d||l),x=Se,p!==null){let Ae=p.views;v!==null&&(e.setRenderTargetFramebuffer(L,v.framebuffer),e.setRenderTarget(L));let Fe=!1;Ae.length!==G.cameras.length&&(G.cameras.length=0,Fe=!0);for(let me=0;me<Ae.length;me++){let Ue=Ae[me],Tt=null;if(v!==null)Tt=v.getViewport(Ue);else{let Ft=_.getViewSubImage(m,Ue);Tt=Ft.viewport,me===0&&(e.setRenderTargetTextures(L,Ft.colorTexture,Ft.depthStencilTexture),e.setRenderTarget(L))}let ht=O[me];ht===void 0&&(ht=new Rn,ht.layers.enable(me),ht.viewport=new zt,O[me]=ht),ht.matrix.fromArray(Ue.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Ue.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),me===0&&(G.matrix.copy(ht.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Fe===!0&&G.cameras.push(ht)}let ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&E){_=n.getBinding();let me=_.getDepthInformation(Ae[0]);me&&me.isValid&&me.texture&&y.init(me,r.renderState)}if(ve&&ve.includes("camera-access")&&E){e.state.unbindTexture(),_=n.getBinding();for(let me=0;me<Ae.length;me++){let Ue=Ae[me].camera;if(Ue){let Tt=b[Ue];Tt||(Tt=new Mo,b[Ue]=Tt);let ht=_.getCameraImage(Ue);Tt.sourceTexture=ht}}}}for(let Ae=0;Ae<U.length;Ae++){let Fe=I[Ae],ve=U[Ae];Fe!==null&&ve!==void 0&&ve.update(Fe,Se,d||l)}Oe&&Oe(ee,Se),Se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Se}),x=null}let ae=new Rp;ae.setAnimationLoop(Ge),this.setAnimationLoop=function(ee){Oe=ee},this.dispose=function(){}}},cw=new wt,Bp=new st;Bp.set(-1,0,0,0,1,0,0,0,1);function hw(i,e){function t(y,b){y.matrixAutoUpdate===!0&&y.updateMatrix(),b.value.copy(y.matrix)}function n(y,b){b.color.getRGB(y.fogColor.value,Jh(i)),b.isFog?(y.fogNear.value=b.near,y.fogFar.value=b.far):b.isFogExp2&&(y.fogDensity.value=b.density)}function r(y,b,D,B,L){b.isNodeMaterial?b.uniformsNeedUpdate=!1:b.isMeshBasicMaterial?o(y,b):b.isMeshLambertMaterial?(o(y,b),b.envMap&&(y.envMapIntensity.value=b.envMapIntensity)):b.isMeshToonMaterial?(o(y,b),_(y,b)):b.isMeshPhongMaterial?(o(y,b),p(y,b),b.envMap&&(y.envMapIntensity.value=b.envMapIntensity)):b.isMeshStandardMaterial?(o(y,b),m(y,b),b.isMeshPhysicalMaterial&&v(y,b,L)):b.isMeshMatcapMaterial?(o(y,b),x(y,b)):b.isMeshDepthMaterial?o(y,b):b.isMeshDistanceMaterial?(o(y,b),E(y,b)):b.isMeshNormalMaterial?o(y,b):b.isLineBasicMaterial?(l(y,b),b.isLineDashedMaterial&&c(y,b)):b.isPointsMaterial?u(y,b,D,B):b.isSpriteMaterial?d(y,b):b.isShadowMaterial?(y.color.value.copy(b.color),y.opacity.value=b.opacity):b.isShaderMaterial&&(b.uniformsNeedUpdate=!1)}function o(y,b){y.opacity.value=b.opacity,b.color&&y.diffuse.value.copy(b.color),b.emissive&&y.emissive.value.copy(b.emissive).multiplyScalar(b.emissiveIntensity),b.map&&(y.map.value=b.map,t(b.map,y.mapTransform)),b.alphaMap&&(y.alphaMap.value=b.alphaMap,t(b.alphaMap,y.alphaMapTransform)),b.bumpMap&&(y.bumpMap.value=b.bumpMap,t(b.bumpMap,y.bumpMapTransform),y.bumpScale.value=b.bumpScale,b.side===Cn&&(y.bumpScale.value*=-1)),b.normalMap&&(y.normalMap.value=b.normalMap,t(b.normalMap,y.normalMapTransform),y.normalScale.value.copy(b.normalScale),b.side===Cn&&y.normalScale.value.negate()),b.displacementMap&&(y.displacementMap.value=b.displacementMap,t(b.displacementMap,y.displacementMapTransform),y.displacementScale.value=b.displacementScale,y.displacementBias.value=b.displacementBias),b.emissiveMap&&(y.emissiveMap.value=b.emissiveMap,t(b.emissiveMap,y.emissiveMapTransform)),b.specularMap&&(y.specularMap.value=b.specularMap,t(b.specularMap,y.specularMapTransform)),b.alphaTest>0&&(y.alphaTest.value=b.alphaTest);let D=e.get(b),B=D.envMap,L=D.envMapRotation;B&&(y.envMap.value=B,y.envMapRotation.value.setFromMatrix4(cw.makeRotationFromEuler(L)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Bp),y.reflectivity.value=b.reflectivity,y.ior.value=b.ior,y.refractionRatio.value=b.refractionRatio),b.lightMap&&(y.lightMap.value=b.lightMap,y.lightMapIntensity.value=b.lightMapIntensity,t(b.lightMap,y.lightMapTransform)),b.aoMap&&(y.aoMap.value=b.aoMap,y.aoMapIntensity.value=b.aoMapIntensity,t(b.aoMap,y.aoMapTransform))}function l(y,b){y.diffuse.value.copy(b.color),y.opacity.value=b.opacity,b.map&&(y.map.value=b.map,t(b.map,y.mapTransform))}function c(y,b){y.dashSize.value=b.dashSize,y.totalSize.value=b.dashSize+b.gapSize,y.scale.value=b.scale}function u(y,b,D,B){y.diffuse.value.copy(b.color),y.opacity.value=b.opacity,y.size.value=b.size*D,y.scale.value=B*.5,b.map&&(y.map.value=b.map,t(b.map,y.uvTransform)),b.alphaMap&&(y.alphaMap.value=b.alphaMap,t(b.alphaMap,y.alphaMapTransform)),b.alphaTest>0&&(y.alphaTest.value=b.alphaTest)}function d(y,b){y.diffuse.value.copy(b.color),y.opacity.value=b.opacity,y.rotation.value=b.rotation,b.map&&(y.map.value=b.map,t(b.map,y.mapTransform)),b.alphaMap&&(y.alphaMap.value=b.alphaMap,t(b.alphaMap,y.alphaMapTransform)),b.alphaTest>0&&(y.alphaTest.value=b.alphaTest)}function p(y,b){y.specular.value.copy(b.specular),y.shininess.value=Math.max(b.shininess,1e-4)}function _(y,b){b.gradientMap&&(y.gradientMap.value=b.gradientMap)}function m(y,b){y.metalness.value=b.metalness,b.metalnessMap&&(y.metalnessMap.value=b.metalnessMap,t(b.metalnessMap,y.metalnessMapTransform)),y.roughness.value=b.roughness,b.roughnessMap&&(y.roughnessMap.value=b.roughnessMap,t(b.roughnessMap,y.roughnessMapTransform)),b.envMap&&(y.envMapIntensity.value=b.envMapIntensity)}function v(y,b,D){y.ior.value=b.ior,b.diffuseRoughness>0&&(y.diffuseRoughness.value=b.diffuseRoughness,b.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=b.diffuseRoughnessMap,t(b.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),b.sheen>0&&(y.sheenColor.value.copy(b.sheenColor).multiplyScalar(b.sheen),y.sheenRoughness.value=b.sheenRoughness,b.sheenColorMap&&(y.sheenColorMap.value=b.sheenColorMap,t(b.sheenColorMap,y.sheenColorMapTransform)),b.sheenRoughnessMap&&(y.sheenRoughnessMap.value=b.sheenRoughnessMap,t(b.sheenRoughnessMap,y.sheenRoughnessMapTransform))),b.clearcoat>0&&(y.clearcoat.value=b.clearcoat,y.clearcoatRoughness.value=b.clearcoatRoughness,b.clearcoatMap&&(y.clearcoatMap.value=b.clearcoatMap,t(b.clearcoatMap,y.clearcoatMapTransform)),b.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=b.clearcoatRoughnessMap,t(b.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),b.clearcoatNormalMap&&(y.clearcoatNormalMap.value=b.clearcoatNormalMap,t(b.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(b.clearcoatNormalScale),b.side===Cn&&y.clearcoatNormalScale.value.negate())),b.dispersion>0&&(y.dispersion.value=b.dispersion),b.retroreflectivity>0&&(y.retroreflectivity.value=b.retroreflectivity),b.iridescence>0&&(y.iridescence.value=b.iridescence,y.iridescenceIOR.value=b.iridescenceIOR,y.iridescenceThicknessMinimum.value=b.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=b.iridescenceThicknessMaximum,b.iridescenceMap&&(y.iridescenceMap.value=b.iridescenceMap,t(b.iridescenceMap,y.iridescenceMapTransform)),b.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=b.iridescenceThicknessMap,t(b.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),b.transmission>0&&(y.transmission.value=b.transmission,y.transmissionSamplerMap.value=D.texture,y.transmissionSamplerSize.value.set(D.width,D.height),b.transmissionMap&&(y.transmissionMap.value=b.transmissionMap,t(b.transmissionMap,y.transmissionMapTransform)),y.thickness.value=b.thickness,b.thicknessMap&&(y.thicknessMap.value=b.thicknessMap,t(b.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=b.attenuationDistance,y.attenuationColor.value.copy(b.attenuationColor)),b.anisotropy>0&&(y.anisotropyVector.value.set(b.anisotropy*Math.cos(b.anisotropyRotation),b.anisotropy*Math.sin(b.anisotropyRotation)),b.anisotropyMap&&(y.anisotropyMap.value=b.anisotropyMap,t(b.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=b.specularIntensity,y.specularColor.value.copy(b.specularColor),b.specularColorMap&&(y.specularColorMap.value=b.specularColorMap,t(b.specularColorMap,y.specularColorMapTransform)),b.specularIntensityMap&&(y.specularIntensityMap.value=b.specularIntensityMap,t(b.specularIntensityMap,y.specularIntensityMapTransform))}function x(y,b){b.matcap&&(y.matcap.value=b.matcap)}function E(y,b){let D=e.get(b).light;y.referencePosition.value.setFromMatrixPosition(D.matrixWorld),y.nearDistance.value=D.shadow.camera.near,y.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function uw(i,e,t,n){let r={},o={};function l(D,B){let L=B.program;n.uniformBlockBinding(D,L,r[D.id])}function c(D,B){let L=r[D.id];L===void 0&&(x(D),L=u(D),r[D.id]=L,D.addEventListener("dispose",y));let U=B.program;n.updateUBOMapping(D,U);let I=e.render.frame;o[D.id]!==I&&(d(D),o[D.id]=I)}function u(D){let B=i.createBuffer(),L=D.__size,U=D.usage;return i.bindBuffer(i.UNIFORM_BUFFER,B),i.bufferData(i.UNIFORM_BUFFER,L,U),i.bindBuffer(i.UNIFORM_BUFFER,null),B}function d(D){let B=r[D.id],L=D.uniforms,U=D.__cache;i.bindBuffer(i.UNIFORM_BUFFER,B);for(let I=0,M=L.length;I<M;I++){let A=L[I];if(Array.isArray(A))for(let V=0,k=A.length;V<k;V++)p(A[V],I,V,U);else p(A,I,0,U)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(D,B,L,U){if(m(D,B,L,U)===!0){let I=D.__offset,M=D.value;if(Array.isArray(M)){let A=0;for(let V=0;V<M.length;V++){let k=M[V],X=E(k,!0);_(k,D.__data,A),A+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else _(M,D.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,I,D.__data)}}function _(D,B,L){typeof D=="number"||typeof D=="boolean"?B[L]=D:D.isMatrix3?(B[L]=D.elements[0],B[L+1]=D.elements[1],B[L+2]=D.elements[2],B[L+3]=0,B[L+4]=D.elements[3],B[L+5]=D.elements[4],B[L+6]=D.elements[5],B[L+7]=0,B[L+8]=D.elements[6],B[L+9]=D.elements[7],B[L+10]=D.elements[8],B[L+11]=0):ArrayBuffer.isView(D)?B.set(D.subarray(0,B.length-L),L):D.toArray(B,L)}function m(D,B,L,U){let I=D.value,M=B+"_"+L;if(Array.isArray(I)){U[M]===void 0&&(U[M]=[]);let A=U[M],V=!1;for(let k=0;k<I.length;k++)v(I[k],A,k)===!0&&(V=!0);return V}return v(I,U,M)}function v(D,B,L){if(B[L]===void 0)return typeof D=="number"||typeof D=="boolean"?B[L]=D:ArrayBuffer.isView(D)?B[L]=D.slice():B[L]=D.clone(),!0;{let U=B[L];if(typeof D=="number"||typeof D=="boolean"){if(U!==D)return B[L]=D,!0}else{if(ArrayBuffer.isView(D))return!0;if(U.equals(D)===!1)return U.copy(D),!0}}return!1}function x(D){let B=D.uniforms,L=0,U=16;for(let M=0,A=B.length;M<A;M++){let V=Array.isArray(B[M])?B[M]:[B[M]];for(let k=0,X=V.length;k<X;k++){let O=V[k],G=Array.isArray(O.value)?O.value:[O.value],j=Array.isArray(B[M])||Array.isArray(O.value),ne=L;for(let J=0,pe=G.length;J<pe;J++){let se=G[J],_e=E(se,j),Oe=L%U,Ge=Oe%_e.boundary,ae=Oe+Ge;L+=Ge,ae!==0&&U-ae<_e.storage&&(L+=U-ae),J===0&&(ne=L),L+=_e.storage}let le=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new le((L-ne)/Float32Array.BYTES_PER_ELEMENT),O.__offset=ne}}let I=L%U;return I>0&&(L+=U-I),D.__size=L,D.__cache={},this}function E(D,B){let L={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(L.boundary=4,L.storage=4):D.isVector2?(L.boundary=8,L.storage=8):D.isVector3||D.isColor?(L.boundary=16,L.storage=12):D.isVector4?(L.boundary=16,L.storage=16):D.isMatrix3?(L.boundary=16,L.storage=48):D.isMatrix4?(L.boundary=16,L.storage=64):D.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(D)?(L.boundary=16,L.storage=D.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",D),B===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function y(D){let B=D.target;B.removeEventListener("dispose",y),i.deleteBuffer(r[B.id]),delete r[B.id],delete o[B.id]}function b(){for(let D in r)i.deleteBuffer(r[D]);r={},o={}}return{bind:l,update:c,dispose:b}}var dw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function fw(){return Di===null&&(Di=new _o(dw,16,16,xr,pi),Di.name="DFG_LUT",Di.minFilter=xn,Di.magFilter=xn,Di.wrapS=Jn,Di.wrapT=Jn,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var vc=class{constructor(e={}){let{canvas:t=Kf(),context:n=null,depth:r=!0,stencil:o=!1,alpha:l=!1,antialias:c=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:m=!1,outputBufferType:v=Dn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=l;let E=v,y=new Set([Fl,Nl,Dl]),b=new Set([Dn,fi,Ps,Gr,Pl,Il]),D=new Uint32Array(4),B=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[],intensity:[]},U=null,I=null,M=[],A=[],V=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,X=!1,O=null,G=null,j=null,ne=null;this._outputColorSpace=sn;let le=0,J=0,pe=null,se=-1,_e=null,Oe=new zt,Ge=new zt,ae=null,ee=new it(0),Se=0,Ae=t.width,Fe=t.height,ve=1,$e=null,xt=null,me=new zt(0,0,Ae,Fe),Ue=new zt(0,0,Ae,Fe),Tt=!1,ht=new ur,Ft=new sl,Ht=!1,hn=!1,Bt=new wt,Un=new W,rn=new zt,Tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function un(){return pe===null?ve:1}let q=n;function Kt(P,H){return t.getContext(P,H)}let Ut,Dt,Te,Mt,Je,rt,N,C,ie,be,ge,Re,Le,he,ue,Pe,He,z,ce,ye,Z,K,Ie;try{let P={alpha:!0,depth:r,stencil:o,antialias:c,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),q===null){let H="webgl2";if(q=Kt(H,P),q===null)throw Kt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(P){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),nt("WebGLRenderer: "+P.message),P}function Ke(){Ut=new wM(q),Ut.init(),Z=new ow(q,Ut),Dt=new fM(q,Ut,e,Z),Te=new rw(q,Ut),Dt.reversedDepthBuffer&&m&&Te.buffers.depth.setReversed(!0),G=q.createFramebuffer(),j=q.createFramebuffer(),ne=q.createFramebuffer(),Mt=new AM(q),Je=new Wb,rt=new sw(q,Ut,Te,Je,Dt,Z,Mt),N=new bM(k),C=new Ty(q),K=new uM(q,C),ie=new EM(q,C,Mt,K),be=new CM(q,ie,C,K,Mt),z=new RM(q,Dt,rt),ue=new pM(Je),ge=new Hb(k,N,Ut,Dt,K,ue),Re=new hw(k,Je),Le=new $b,he=new jb(Ut),He=new hM(k,N,Te,be,x,u),Pe=new iw(k,be,Dt),Ie=new uw(q,Mt,Dt,Te),ce=new dM(q,Ut,Mt),ye=new TM(q,Ut,Mt),Mt.programs=ge.programs,k.capabilities=Dt,k.extensions=Ut,k.properties=Je,k.renderLists=Le,k.shadowMap=Pe,k.state=Te,k.info=Mt}E!==Dn&&(V=new IM(E,t.width,t.height,c,r,o));let xe=new hu(k,q);this.xr=xe,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let P=Ut.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Ut.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(P){P===void 0||P===ve||(ve=P,this.setSize(Ae,Fe,!1))},this.getSize=function(P){return P.set(Ae,Fe)},this.setSize=function(P,H,re=!0){if(xe.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=P,Fe=H,t.width=Math.floor(P*ve),t.height=Math.floor(H*ve),re===!0&&(t.style.width=P+"px",t.style.height=H+"px"),V!==null&&V.setSize(t.width,t.height),this.setViewport(0,0,P,H)},this.getDrawingBufferSize=function(P){return P.set(Ae*ve,Fe*ve).floor()},this.setDrawingBufferSize=function(P,H,re){Ae=P,Fe=H,ve=re,t.width=Math.floor(P*re),t.height=Math.floor(H*re),V!==null&&V.setSize(t.width,t.height),this.setViewport(0,0,P,H)},this.setEffects=function(P){if(E===Dn){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let H=0;H<P.length;H++)if(P[H].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(Oe)},this.getViewport=function(P){return P.copy(me)},this.setViewport=function(P,H,re,te){P.isVector4?me.set(P.x,P.y,P.z,P.w):me.set(P,H,re,te),Te.viewport(Oe.copy(me).multiplyScalar(un()).round())},this.getScissor=function(P){return P.copy(Ue)},this.setScissor=function(P,H,re,te){P.isVector4?Ue.set(P.x,P.y,P.z,P.w):Ue.set(P,H,re,te),Te.scissor(Ge.copy(Ue).multiplyScalar(un()).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(P){Te.setScissorTest(Tt=P)},this.setOpaqueSort=function(P){$e=P},this.setTransparentSort=function(P){xt=P},this.getClearColor=function(P){return P.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(P=!0,H=!0,re=!0){let te=0;if(P){let $=!1;if(pe!==null){let De=pe.texture.format;$=y.has(De)}if($){let De=pe.texture.type,We=b.has(De),Ne=He.getClearColor(),Be=He.getClearAlpha(),Ye=Ne.r,et=Ne.g,ft=Ne.b;We?(D[0]=Ye,D[1]=et,D[2]=ft,D[3]=Be,q.clearBufferuiv(q.COLOR,0,D)):(B[0]=Ye,B[1]=et,B[2]=ft,B[3]=Be,q.clearBufferiv(q.COLOR,0,B))}else te|=q.COLOR_BUFFER_BIT}H&&(te|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(te|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&q.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),O=P},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),V!==null&&V.dispose(),He.dispose(),Le.dispose(),he.dispose(),rt.dispose(),Je.dispose(),N.dispose(),be.dispose(),ie.dispose(),K.dispose(),Ie.dispose(),ge.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Tr),xe.removeEventListener("sessionend",Jr),Fi.stop()};function Qe(P){P.preventDefault(),$h("WebGLRenderer: Context Lost."),X=!0}function qe(){$h("WebGLRenderer: Context Restored."),X=!1;let P=Mt.autoReset,H=Pe.enabled,re=Pe.autoUpdate,te=Pe.needsUpdate,$=Pe.type;Ke(),Mt.autoReset=P,Pe.enabled=H,Pe.autoUpdate=re,Pe.needsUpdate=te,Pe.type=$}function Ce(P){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ot(P){let H=P.target;H.removeEventListener("dispose",ot),$t(H)}function $t(P){On(P),Je.remove(P)}function On(P){let H=Je.get(P).programs;H!==void 0&&(H.forEach(function(re){ge.releaseProgram(re)}),(P.isShaderMaterial||P.isNodeMaterial)&&ge.releaseShaderCache(P))}this.renderBufferDirect=function(P,H,re,te,$,De){H===null&&(H=Tn);let We=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ne=er(P,H,re,te,$);Te.setMaterial(te,We);let Be=re.index,Ye=1;if(te.wireframe===!0){if(Be=ie.getWireframeAttribute(re),Be===void 0)return;Ye=2}let et=re.drawRange,ft=re.attributes.position,Xe=et.start*Ye,ut=(et.start+et.count)*Ye;De!==null&&(Xe=Math.max(Xe,De.start*Ye),ut=Math.min(ut,(De.start+De.count)*Ye)),Be!==null?(Xe=Math.max(Xe,0),ut=Math.min(ut,Be.count)):ft!=null&&(Xe=Math.max(Xe,0),ut=Math.min(ut,ft.count));let Wt=ut-Xe;if(Wt<0||Wt===1/0)return;K.setup($,te,Ne,re,Be);let w,je=ce;if(Be!==null&&(w=C.get(Be),je=ye,je.setIndex(w)),$.isMesh)te.wireframe===!0?(Te.setLineWidth(te.wireframeLinewidth*un()),je.setMode(q.LINES)):je.setMode(q.TRIANGLES);else if($.isLine){let dn=te.linewidth;dn===void 0&&(dn=1),Te.setLineWidth(dn*un()),$.isLineSegments?je.setMode(q.LINES):$.isLineLoop?je.setMode(q.LINE_LOOP):je.setMode(q.LINE_STRIP)}else $.isPoints?je.setMode(q.POINTS):$.isSprite&&je.setMode(q.TRIANGLES);if($.isBatchedMesh)if(Ut.get("WEBGL_multi_draw"))je.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let dn=$._multiDrawStarts,Ve=$._multiDrawCounts,qt=$._multiDrawCount,bt=Be?C.get(Be).bytesPerElement:1,Ui=Je.get(te).currentProgram.getUniforms();for(let fn=0;fn<qt;fn++)Ui.setValue(q,"_gl_DrawID",fn),je.render(dn[fn]/bt,Ve[fn])}else if($.isInstancedMesh)je.renderInstances(Xe,Wt,$.count);else if(re.isInstancedBufferGeometry){let dn=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ve=Math.min(re.instanceCount,dn);je.renderInstances(Xe,Wt,Ve)}else je.render(Xe,Wt)};function qn(P,H,re,te){O!==null&&P.isNodeMaterial&&O.setObject(te,P),Ht===!0&&ue.setState(P,re,!1),P.transparent===!0&&P.side===ei&&P.forceSinglePass===!1?(P.side=Cn,P.needsUpdate=!0,Ar(P,H,te),P.side=vr,P.needsUpdate=!0,Ar(P,H,te),P.side=ei):Ar(P,H,te)}this.compile=function(P,H,re=null){re===null&&(re=P),O!==null&&O.renderStart(P,H,re),I=he.get(re),I.init(H),A.push(I),re.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(I.pushLight($),$.castShadow&&I.pushShadow($))}),P!==re&&P.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(I.pushLight($),$.castShadow&&I.pushShadow($))}),I.setupLights(),O!==null&&O.updateLights(I.state.lightsArray),hn=this.localClippingEnabled,Ht=ue.init(this.clippingPlanes,hn),Ht===!0&&ue.setGlobalState(this.clippingPlanes,H),O!==null&&Pe.render(I.state.shadowsArray,re,H);let te=new Set;return P.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let De=$.material;if(De)if(Array.isArray(De))for(let We=0;We<De.length;We++){let Ne=De[We];qn(Ne,re,H,$),te.add(Ne)}else qn(De,re,H,$),te.add(De)}),I=A.pop(),O!==null&&O.renderEnd(),te},this.compileAsync=function(P,H,re=null){let te=this.compile(P,H,re);return new Promise($=>{function De(){if(te.forEach(function(We){let Be=Je.get(We).currentProgram;(Be===void 0||Be.isReady())&&te.delete(We)}),te.size===0){$(P);return}setTimeout(De,10)}Ut.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let Gs=null;function Zr(P){Gs&&Gs(P)}function Tr(){Fi.stop()}function Jr(){Fi.start()}let Fi=new Rp;Fi.setAnimationLoop(Zr),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(P){Gs=P,xe.setAnimationLoop(P),P===null?Fi.stop():Fi.start()},xe.addEventListener("sessionstart",Tr),xe.addEventListener("sessionend",Jr),this.render=function(P,H){if(H!==void 0&&H.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;O!==null&&O.renderStart(P,H);let re=xe.enabled===!0&&xe.isPresenting===!0,te=V!==null&&(pe===null||re)&&V.begin(k,pe);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(H),H=xe.getCamera()),P.isScene===!0&&P.onBeforeRender(k,P,H,pe),I=he.get(P,A.length),I.init(H),I.state.textureUnits=rt.getTextureUnits(),A.push(I),Bt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Ft.setFromArrayCamera(H):ht.setFromProjectionMatrix(Bt,Kn,H.reversedDepth),hn=this.localClippingEnabled,Ht=ue.init(this.clippingPlanes,hn),U=Le.get(P,M.length),U.init(),M.push(U),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let We=k.xr.getDepthSensingMesh();We!==null&&Hs(We,H,-1/0,k.sortObjects)}Hs(P,H,0,k.sortObjects),U.finish(),O!==null&&O.updateLights(I.state.lightsArray),k.sortObjects===!0&&U.sort($e,xt),Jt=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Jt&&He.addToRenderList(U,P),this.info.autoReset===!0&&this.info.reset(),Ht===!0&&ue.beginShadows();let $=I.state.shadowsArray;if(Pe.render($,P,H),Ht===!0&&ue.endShadows(),(te&&V.hasRenderPass())===!1){let We=U.opaque,Ne=U.transmissive;if(I.setupLights(),H.isArrayCamera){let Be=H.cameras;if(Ne.length>0)for(let Ye=0,et=Be.length;Ye<et;Ye++){let ft=Be[Ye];Ws(We,Ne,P,ft)}Jt&&He.render(P);for(let Ye=0,et=Be.length;Ye<et;Ye++){let ft=Be[Ye];ia(U,P,ft,ft.viewport)}}else Ne.length>0&&Ws(We,Ne,P,H),Jt&&He.render(P),ia(U,P,H)}pe!==null&&J===0&&(rt.updateMultisampleRenderTarget(pe),rt.updateRenderTargetMipmap(pe)),te&&V.end(k),P.isScene===!0&&P.onAfterRender(k,P,H),K.resetDefaultState(),se=-1,_e=null,A.pop(),A.length>0?(I=A[A.length-1],rt.setTextureUnits(I.state.textureUnits),Ht===!0&&ue.setGlobalState(k.clippingPlanes,I.state.camera)):I=null,M.pop(),M.length>0?U=M[M.length-1]:U=null,O!==null&&O.renderEnd()};function Hs(P,H,re,te){if(P.visible===!1)return;if(P.layers.test(H.layers)){if(P.isGroup)re=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(H);else if(P.isLight)I.pushLight(P),P.castShadow&&I.pushShadow(P);else if(P.isSprite){let We=H.isArrayCamera?Ft:ht;if(!P.frustumCulled||P.intersectsFrustum(We)){te&&rn.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Bt);let Ne=be.update(P),Be=P.material;Be.visible&&U.push(P,Ne,Be,re,rn.z,null,H)}}else if(P.isMesh||P.isLine||P.isPoints){let We=H.isArrayCamera?Ft:ht;if(!P.frustumCulled||P.intersectsFrustum(We)){let Ne=be.update(P),Be=P.material;if(te&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),rn.copy(P.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),rn.copy(Ne.boundingSphere.center)),rn.applyMatrix4(P.matrixWorld).applyMatrix4(Bt)),Array.isArray(Be)){let Ye=Ne.groups;for(let et=0,ft=Ye.length;et<ft;et++){let Xe=Ye[et],ut=Be[Xe.materialIndex];ut&&ut.visible&&U.push(P,Ne,ut,re,rn.z,Xe,H)}}else Be.visible&&U.push(P,Ne,Be,re,rn.z,null,H)}}}let De=P.children;for(let We=0,Ne=De.length;We<Ne;We++)Hs(De[We],H,re,te)}function ia(P,H,re,te){let{opaque:$,transmissive:De,transparent:We}=P;I.setupLightsView(re),Ht===!0&&ue.setGlobalState(k.clippingPlanes,re),te&&Te.viewport(Oe.copy(te)),$.length>0&&Kr($,H,re),De.length>0&&Kr(De,H,re),We.length>0&&Kr(We,H,re),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Ws(P,H,re,te){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[te.id]===void 0){let Xe=Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[te.id]=new Vn(1,1,{generateMipmaps:!0,type:Xe?pi:Dn,minFilter:Zi,samples:Math.max(4,Dt.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let De=I.state.transmissionRenderTarget[te.id],We=te.viewport||Oe;De.setSize(We.z*k.transmissionResolutionScale,We.w*k.transmissionResolutionScale);let Ne=k.getRenderTarget(),Be=k.getActiveCubeFace(),Ye=k.getActiveMipmapLevel();k.setRenderTarget(De),k.getClearColor(ee),Se=k.getClearAlpha(),Se<1&&k.setClearColor(16777215,.5),k.clear(),Jt&&He.render(re);let et=k.toneMapping;k.toneMapping=ti;let ft=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),I.setupLightsView(te),Ht===!0&&ue.setGlobalState(k.clippingPlanes,te),Kr(P,re,te),rt.updateMultisampleRenderTarget(De),rt.updateRenderTargetMipmap(De),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let ut=0,Wt=H.length;ut<Wt;ut++){let w=H[ut],{object:je,geometry:dn,material:Ve,group:qt}=w;if(Ve.side===ei&&je.layers.test(te.layers)){let bt=Ve.side;Ve.side=Cn,Ve.needsUpdate=!0,ra(je,re,te,dn,Ve,qt),Ve.side=bt,Ve.needsUpdate=!0,Xe=!0}}Xe===!0&&(rt.updateMultisampleRenderTarget(De),rt.updateRenderTargetMipmap(De))}k.setRenderTarget(Ne,Be,Ye),k.setClearColor(ee,Se),ft!==void 0&&(te.viewport=ft),k.toneMapping=et}function Kr(P,H,re){let te=H.isScene===!0?H.overrideMaterial:null;for(let $=0,De=P.length;$<De;$++){let We=P[$],{object:Ne,geometry:Be,group:Ye}=We,et=We.material;et.allowOverride===!0&&te!==null&&(et=te),Ne.layers.test(re.layers)&&ra(Ne,H,re,Be,et,Ye)}}function ra(P,H,re,te,$,De){O!==null&&$.isNodeMaterial&&O.setObject(P,$),P.onBeforeRender(k,H,re,te,$,De),P.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),$.onBeforeRender(k,H,re,te,P,De),$.transparent===!0&&$.side===ei&&$.forceSinglePass===!1?($.side=Cn,$.needsUpdate=!0,k.renderBufferDirect(re,H,te,$,P,De),$.side=vr,$.needsUpdate=!0,k.renderBufferDirect(re,H,te,$,P,De),$.side=ei):k.renderBufferDirect(re,H,te,$,P,De),P.onAfterRender(k,H,re,te,$,De)}function sa(P){let H=0;for(let re of P)re.texture!==null&&H++;return H}function Ar(P,H,re){H.isScene!==!0&&(H=Tn);let te=Je.get(P),$=I.state.lights,De=I.state.shadowsArray,We=$.state.version,Ne=ge.getParameters(P,$.state,De,H,re,I.state.lightProbeGridArray),Be=ge.getProgramCacheKey(Ne),Ye=te.programs;te.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?H.environment:null,te.fog=H.fog;let et=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;te.envMap=N.get(P.envMap||te.environment,et),te.envMapRotation=te.environment!==null&&P.envMap===null?H.environmentRotation:P.envMapRotation,Ye===void 0&&(P.addEventListener("dispose",ot),Ye=new Map,te.programs=Ye,te.programVariants=new Map);let ft=Ye.get(Be);if(ft!==void 0){if(te.currentProgram===ft&&te.lightsStateVersion===We)return Xs(P,Ne),ft}else Ne.uniforms=ge.getUniforms(P),O!==null&&P.isNodeMaterial&&O.build(P,re,Ne),P.onBeforeCompile(Ne,k),ft=ge.acquireProgram(Ne,Be),Ye.set(Be,ft),te.uniforms=Ne.uniforms;let Xe=te.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Xe.clippingPlanes=ue.uniform),Xs(P,Ne),te.needsLights=tr(P),te.lightsStateVersion=We,te.needsLights&&(Xe.ambientLightColor.value=$.state.ambient,Xe.sunLights.value=$.state.sun,Xe.sunLightShadows.value=$.state.sunShadow,Xe.directionalLights.value=$.state.directional,Xe.directionalLightShadows.value=$.state.directionalShadow,Xe.spotLights.value=$.state.spot,Xe.spotLightShadows.value=$.state.spotShadow,Xe.rectAreaLights.value=$.state.rectArea,Xe.ltc_1.value=$.state.rectAreaLTC1,Xe.ltc_2.value=$.state.rectAreaLTC2,Xe.pointLights.value=$.state.point,Xe.pointLightShadows.value=$.state.pointShadow,Xe.hemisphereLights.value=$.state.hemi,Xe.sunShadowMatrix.value=$.state.sunShadowMatrix,Xe.sunShadowCascade.value=$.state.sunShadowCascade,Xe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Xe.spotLightMatrix.value=$.state.spotLightMatrix,Xe.spotLightMap.value=$.state.spotLightMap,Xe.pointShadowMatrix.value=$.state.pointShadowMatrix),te.numLightProbeGrids=sa(I.state.lightProbeGridArray),te.currentProgram=ft,te.uniformsList=null,ft}function Ct(P,H,re,te,$){let De=Je.get(P),We=De.currentProgram.id+","+te+","+$,Ne=De.programVariants.get(We);return Ne===void 0?(Ne=Ar(P,H,re),De.programVariants.set(We,Ne)):(De.currentProgram=Ne,De.uniformsList=null,De.outputColorSpace=te,De.toneMapping=$),Ne}function oa(P){if(P.uniformsList===null){let H=P.currentProgram.getUniforms();P.uniformsList=Ls.seqWithValue(H.seq,P.uniforms)}return P.uniformsList}function Xs(P,H){let re=Je.get(P);re.outputColorSpace=H.outputColorSpace,re.batching=H.batching,re.batchingColor=H.batchingColor,re.instancing=H.instancing,re.instancingColor=H.instancingColor,re.instancingMorph=H.instancingMorph,re.skinning=H.skinning,re.morphTargets=H.morphTargets,re.morphNormals=H.morphNormals,re.morphColors=H.morphColors,re.morphTargetsCount=H.morphTargetsCount,re.numClippingPlanes=H.numClippingPlanes,re.numIntersection=H.numClipIntersection,re.vertexAlphas=H.vertexAlphas,re.vertexTangents=H.vertexTangents,re.toneMapping=H.toneMapping}function er(P,H,re,te,$){H.isScene!==!0&&(H=Tn),rt.resetTextureUnits();let De=H.fog,We=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?H.environment:null,Ne=pe===null?k.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:_t.workingColorSpace,Be=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,Ye=N.get(te.envMap||We,Be),et=te.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,ft=!!re.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Xe=!!re.morphAttributes.position,ut=!!re.morphAttributes.normal,Wt=!!re.morphAttributes.color,w=ti;te.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(w=k.toneMapping);let je=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,dn=je!==void 0?je.length:0,Ve=Je.get(te),qt=I.state.lights;if(Ht===!0&&(hn===!0||P!==_e)){let Et=P===_e&&te.id===se;ue.setState(te,P,Et)}let bt=!1,Ui=!1;te.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==qt.state.version||$.isBatchedMesh&&Ve.batching===!1||!$.isBatchedMesh&&Ve.batching===!0||$.isBatchedMesh&&Ve.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ve.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ve.instancing===!1||!$.isInstancedMesh&&Ve.instancing===!0||$.isSkinnedMesh&&Ve.skinning===!1||!$.isSkinnedMesh&&Ve.skinning===!0||$.isInstancedMesh&&Ve.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ve.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ve.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ve.instancingMorph===!1&&$.morphTexture!==null||Ve.envMap!==Ye||te.fog===!0&&Ve.fog!==De||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ue.numPlanes||Ve.numIntersection!==ue.numIntersection)||Ve.vertexAlphas!==et||Ve.vertexTangents!==ft||Ve.morphTargets!==Xe||Ve.morphNormals!==ut||Ve.morphColors!==Wt||Ve.morphTargetsCount!==dn||Ve.numLightProbeGrids!==sa(I.state.lightProbeGridArray)?bt=!0:(Ve.outputColorSpace!==Ne||Ve.toneMapping!==w)&&(Ui=!0):(bt=!0,Ve.__version=te.version);let fn=Ve.currentProgram;(bt===!0||Ui===!0)&&(fn=Ui===!0?Ct(te,H,$,Ne,w):Ar(te,H,$),O&&te.isNodeMaterial&&O.onUpdateProgram(te,fn,Ve));let jr=!1,yi=!1,Oi=!1,vt=fn.getUniforms(),jt=Ve.uniforms;if(Te.useProgram(fn.program)&&(jr=!0,yi=!0,Oi=!0),te.id!==se&&(se=te.id,yi=!0),jr||_e!==P){Te.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),vt.setValue(q,"projectionMatrix",P.projectionMatrix),vt.setValue(q,"viewMatrix",P.matrixWorldInverse);let kt=vt.map.cameraPosition;kt!==void 0&&kt.setValue(q,Un.setFromMatrixPosition(P.matrixWorld)),Dt.logarithmicDepthBuffer&&vt.setValue(q,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&vt.setValue(q,"isOrthographic",P.isOrthographicCamera===!0),_e!==P&&(_e=P,yi=!0,Oi=!0)}if(Ve.needsLights&&(qt.state.sunShadowMap.length>0&&vt.setValue(q,"sunShadowMap",qt.state.sunShadowMap,rt),qt.state.directionalShadowMap.length>0&&vt.setValue(q,"directionalShadowMap",qt.state.directionalShadowMap,rt),qt.state.spotShadowMap.length>0&&vt.setValue(q,"spotShadowMap",qt.state.spotShadowMap,rt),qt.state.pointShadowMap.length>0&&vt.setValue(q,"pointShadowMap",qt.state.pointShadowMap,rt)),$.isSkinnedMesh){vt.setOptional(q,$,"bindMatrix"),vt.setOptional(q,$,"bindMatrixInverse");let Et=$.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),vt.setValue(q,"boneTexture",Et.boneTexture,rt))}$.isBatchedMesh&&(vt.setOptional(q,$,"batchingTexture"),vt.setValue(q,"batchingTexture",$._matricesTexture,rt),vt.setOptional(q,$,"batchingIdTexture"),vt.setValue(q,"batchingIdTexture",$._indirectTexture,rt),vt.setOptional(q,$,"batchingColorTexture"),$._colorsTexture!==null&&vt.setValue(q,"batchingColorTexture",$._colorsTexture,rt));let At=re.morphAttributes;if((At.position!==void 0||At.normal!==void 0||At.color!==void 0)&&z.update($,re,fn),(yi||Ve.receiveShadow!==$.receiveShadow)&&(Ve.receiveShadow=$.receiveShadow,vt.setValue(q,"receiveShadow",$.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&H.environment!==null&&(jt.envMapIntensity.value=H.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=fw()),yi){if(vt.setValue(q,"toneMappingExposure",k.toneMappingExposure),Ve.needsLights&&$s(jt,Oi),De&&te.fog===!0&&Re.refreshFogUniforms(jt,De),Re.refreshMaterialUniforms(jt,te,ve,Fe,I.state.transmissionRenderTarget[P.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let Et=L,kt=0;for(let An of I.state.lightProbeGridArray)An.texture!==null&&(Et.textures[kt]=An.texture,Et.min[kt]=An.boundingBox.min,Et.max[kt]=An.boundingBox.max,Et.resolution[kt]=An.resolution,Et.intensity[kt]=An.intensity,kt++);for(let An in Et)Et[An].length=kt;jt.probesSH.value=Et.textures,jt.probesMin.value=Et.min,jt.probesMax.value=Et.max,jt.probesResolution.value=Et.resolution,jt.probesIntensity.value=Et.intensity}Ls.upload(q,oa(Ve),jt,rt)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Ls.upload(q,oa(Ve),jt,rt),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&vt.setValue(q,"center",$.center),vt.setValue(q,"modelViewMatrix",$.modelViewMatrix),vt.setValue(q,"normalMatrix",$.normalMatrix),vt.setValue(q,"modelMatrix",$.matrixWorld),te.uniformsGroups!==void 0){let Et=te.uniformsGroups;for(let kt=0,An=Et.length;kt<An;kt++){let nr=Et[kt];Ie.update(nr,fn),Ie.bind(nr,fn)}}return fn}function $s(P,H){P.ambientLightColor.needsUpdate=H,P.sunLights.needsUpdate=H,P.sunLightShadows.needsUpdate=H,P.directionalLights.needsUpdate=H,P.directionalLightShadows.needsUpdate=H,P.pointLights.needsUpdate=H,P.pointLightShadows.needsUpdate=H,P.spotLights.needsUpdate=H,P.spotLightShadows.needsUpdate=H,P.rectAreaLights.needsUpdate=H,P.hemisphereLights.needsUpdate=H}function tr(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return pe},this.setRenderTargetTextures=function(P,H,re){let te=Je.get(P);te.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),Je.get(P.texture).__webglTexture=H,Je.get(P.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:re,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,H){let re=Je.get(P);re.__webglFramebuffer=H,re.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(P,H=0,re=0){pe=P,le=H,J=re;let te=null,$=!1,De=!1;if(P){let Ne=Je.get(P);if(Ne.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(q.FRAMEBUFFER,Ne.__webglFramebuffer),Oe.copy(P.viewport),Ge.copy(P.scissor),ae=P.scissorTest,Te.viewport(Oe),Te.scissor(Ge),Te.setScissorTest(ae),se=-1;return}else if(Ne.__webglFramebuffer===void 0)rt.setupRenderTarget(P);else if(Ne.__hasExternalTextures)rt.rebindTextures(P,Je.get(P.texture).__webglTexture,Je.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let et=P.depthTexture;if(Ne.__boundDepthTexture!==et){if(et!==null&&Je.has(et)&&(P.width!==et.image.width||P.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(P)}}let Be=P.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(De=!0);let Ye=Je.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ye[H])?te=Ye[H][re]:te=Ye[H],$=!0):P.samples>0&&rt.useMultisampledRTT(P)===!1?te=Je.get(P).__webglMultisampledFramebuffer:Array.isArray(Ye)?te=Ye[re]:te=Ye,Oe.copy(P.viewport),Ge.copy(P.scissor),ae=P.scissorTest}else Oe.copy(me).multiplyScalar(ve).round(),Ge.copy(Ue).multiplyScalar(ve).round(),ae=Tt;if(re!==0&&(te=G),Te.bindFramebuffer(q.FRAMEBUFFER,te)&&Te.drawBuffers(P,te),Te.viewport(Oe),Te.scissor(Ge),Te.setScissorTest(ae),$){let Ne=Je.get(P.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ne.__webglTexture,re)}else if(De){let Ne=H;for(let Be=0;Be<P.textures.length;Be++){let Ye=Je.get(P.textures[Be]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Be,Ye.__webglTexture,re,Ne)}}else if(P!==null&&re!==0){let Ne=Je.get(P.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ne.__webglTexture,re)}se=-1};function qs(P){let H=Je.get(P);return(H.__readFormat!==P.format||H.__readType!==P.type)&&(H.__readFormat=P.format,H.__readType=P.type,H.__formatReadable=Dt.textureFormatReadable(P.format),H.__typeReadable=Dt.textureTypeReadable(P.type)),H}this.readRenderTargetPixels=function(P,H,re,te,$,De,We,Ne=0){if(!(P&&P.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=Je.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&We!==void 0&&(Be=Be[We]),Array.isArray(Be)&&(Be=Be[0]),Be){let Ye=Te.getBoundFramebuffer(q.READ_FRAMEBUFFER);Te.bindFramebuffer(q.READ_FRAMEBUFFER,Be);try{let et=P.textures[Ne],ft=et.format,Xe=et.type;P.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ne);let ut=qs(et);if(ut.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ut.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=P.width-te&&re>=0&&re<=P.height-$&&q.readPixels(H,re,te,$,Z.convert(ft),Z.convert(Xe),De)}finally{Te.bindFramebuffer(q.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(P,H,re,te,$,De,We,Ne=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=Je.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&We!==void 0&&(Be=Be[We]),Array.isArray(Be)&&(Be=Be[0]),Be)if(H>=0&&H<=P.width-te&&re>=0&&re<=P.height-$){let Ye=Te.getBoundFramebuffer(q.READ_FRAMEBUFFER);Te.bindFramebuffer(q.READ_FRAMEBUFFER,Be);let et=P.textures[Ne],ft=et.format,Xe=et.type;P.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ne);let ut=qs(et);if(ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Wt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Wt),q.bufferData(q.PIXEL_PACK_BUFFER,De.byteLength,q.STREAM_READ),q.readPixels(H,re,te,$,Z.convert(ft),Z.convert(Xe),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),Te.bindFramebuffer(q.READ_FRAMEBUFFER,Ye);let w=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Qf(q,w,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Wt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,De),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Wt),q.deleteSync(w),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,H=null,re=0){let te=Math.pow(2,-re),$=Math.floor(P.image.width*te),De=Math.floor(P.image.height*te),We=H!==null?H.x:0,Ne=H!==null?H.y:0;rt.setTexture2D(P,0),Te.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,re,0,0,We,Ne,$,De),Te.unbindTexture()},this.copyTextureToTexture=function(P,H,re=null,te=null,$=0,De=0){let We,Ne,Be,Ye,et,ft,Xe,ut,Wt,w=P.isCompressedTexture?P.mipmaps[De]:P.image;if(re!==null)We=re.max.x-re.min.x,Ne=re.max.y-re.min.y,Be=re.isBox3?re.max.z-re.min.z:1,Ye=re.min.x,et=re.min.y,ft=re.isBox3?re.min.z:0;else{let vt=Math.pow(2,-$);We=Math.floor(P.width*vt),Ne=Math.floor(P.height*vt),P.isDataArrayTexture?Be=w.depth:P.isData3DTexture?Be=Math.floor(w.depth*vt):Be=1,Ye=0,et=0,ft=0}te!==null?(Xe=te.x,ut=te.y,Wt=te.z):(Xe=0,ut=0,Wt=0);let je=Z.convert(H.format),dn=Z.convert(H.type),Ve;H.isData3DTexture?(rt.setTexture3D(H,0),Ve=q.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(rt.setTexture2DArray(H,0),Ve=q.TEXTURE_2D_ARRAY):(rt.setTexture2D(H,0),Ve=q.TEXTURE_2D),Te.activeTexture(q.TEXTURE0),Te.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,H.flipY),Te.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Te.pixelStorei(q.UNPACK_ALIGNMENT,H.unpackAlignment);let qt=Te.getParameter(q.UNPACK_ROW_LENGTH),bt=Te.getParameter(q.UNPACK_IMAGE_HEIGHT),Ui=Te.getParameter(q.UNPACK_SKIP_PIXELS),fn=Te.getParameter(q.UNPACK_SKIP_ROWS),jr=Te.getParameter(q.UNPACK_SKIP_IMAGES);Te.pixelStorei(q.UNPACK_ROW_LENGTH,w.width),Te.pixelStorei(q.UNPACK_IMAGE_HEIGHT,w.height),Te.pixelStorei(q.UNPACK_SKIP_PIXELS,Ye),Te.pixelStorei(q.UNPACK_SKIP_ROWS,et),Te.pixelStorei(q.UNPACK_SKIP_IMAGES,ft);let yi=P.isDataArrayTexture||P.isData3DTexture,Oi=H.isDataArrayTexture||H.isData3DTexture;if(P.isDepthTexture){let vt=Je.get(P),jt=Je.get(H),At=Je.get(vt.__renderTarget),Et=Je.get(jt.__renderTarget);Te.bindFramebuffer(q.READ_FRAMEBUFFER,At.__webglFramebuffer),Te.bindFramebuffer(q.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let kt=0;kt<Be;kt++)yi&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Je.get(P).__webglTexture,$,ft+kt),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Je.get(H).__webglTexture,De,Wt+kt)),q.blitFramebuffer(Ye,et,Ye+We,et+Ne,Xe,ut,Xe+We,ut+Ne,q.DEPTH_BUFFER_BIT,q.NEAREST);Te.bindFramebuffer(q.READ_FRAMEBUFFER,null),Te.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if($!==0||P.isRenderTargetTexture||Je.has(P)){let vt=Je.get(P),jt=Je.get(H);Te.bindFramebuffer(q.READ_FRAMEBUFFER,j),Te.bindFramebuffer(q.DRAW_FRAMEBUFFER,ne);for(let At=0;At<Be;At++)yi?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,vt.__webglTexture,$,ft+At):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,vt.__webglTexture,$),Oi?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,jt.__webglTexture,De,Wt+At):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,jt.__webglTexture,De),$!==0?q.blitFramebuffer(Ye,et,Ye+We,et+Ne,Xe,ut,Xe+We,ut+Ne,q.COLOR_BUFFER_BIT,q.NEAREST):Oi?q.copyTexSubImage3D(Ve,De,Xe,ut,Wt+At,Ye,et,We,Ne):q.copyTexSubImage2D(Ve,De,Xe,ut,Ye,et,We,Ne);Te.bindFramebuffer(q.READ_FRAMEBUFFER,null),Te.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Oi?P.isDataTexture||P.isData3DTexture?q.texSubImage3D(Ve,De,Xe,ut,Wt,We,Ne,Be,je,dn,w.data):H.isCompressedArrayTexture?q.compressedTexSubImage3D(Ve,De,Xe,ut,Wt,w.width,w.height,Be,je,w.data):q.texSubImage3D(Ve,De,Xe,ut,Wt,We,Ne,Be,je,dn,w):P.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,De,Xe,ut,We,Ne,je,dn,w.data):P.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,De,Xe,ut,w.width,w.height,je,w.data):q.texSubImage2D(q.TEXTURE_2D,De,Xe,ut,We,Ne,je,dn,w);Te.pixelStorei(q.UNPACK_ROW_LENGTH,qt),Te.pixelStorei(q.UNPACK_IMAGE_HEIGHT,bt),Te.pixelStorei(q.UNPACK_SKIP_PIXELS,Ui),Te.pixelStorei(q.UNPACK_SKIP_ROWS,fn),Te.pixelStorei(q.UNPACK_SKIP_IMAGES,jr),De===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&q.generateMipmap(Ve),Te.unbindTexture()},this.initRenderTarget=function(P){Je.get(P).__webglFramebuffer===void 0&&rt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?rt.setTextureCube(P,0):P.isData3DTexture?rt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?rt.setTexture2DArray(P,0):rt.setTexture2D(P,0),Te.unbindTexture()},this.resetState=function(){le=0,J=0,pe=null,Te.reset(),K.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};var zp={type:"change"},fu={type:"start"},Gp={type:"end"},Sc=new Ms,Vp=new zn,pw=Math.cos(70*Hr.DEG2RAD),cn=new W,Nn=2*Math.PI,Rt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},du=1e-6,Mc=class extends Do{constructor(e,t=null){super(e,t),this.state=Rt.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:gr.ROTATE,MIDDLE:gr.DOLLY,RIGHT:gr.PAN},this.touches={ONE:_r.ROTATE,TWO:_r.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new Sn,this._lastTargetPosition=new W,this._quat=new Sn().setFromUnitVectors(e.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ts,this._sphericalDelta=new Ts,this._scale=1,this._panOffset=new W,this._rotateStart=new ze,this._rotateEnd=new ze,this._rotateDelta=new ze,this._panStart=new ze,this._panEnd=new ze,this._panDelta=new ze,this._dollyStart=new ze,this._dollyEnd=new ze,this._dollyDelta=new ze,this._dollyDirection=new W,this._mouse=new ze,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=gw.bind(this),this._onPointerDown=mw.bind(this),this._onPointerUp=_w.bind(this),this._onContextMenu=ww.bind(this),this._onMouseWheel=xw.bind(this),this._onKeyDown=Sw.bind(this),this._onTouchStart=Mw.bind(this),this._onTouchMove=bw.bind(this),this._onMouseDown=vw.bind(this),this._onMouseMove=yw.bind(this),this._interceptControlDown=Ew.bind(this),this._interceptControlUp=Tw.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Rt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(zp),this.update(),this.state=Rt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;cn.copy(t).sub(this.target),cn.applyQuaternion(this._quat),this._spherical.setFromVector3(cn),this.autoRotate&&this.state===Rt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Nn:n>Math.PI&&(n-=Nn),r<-Math.PI?r+=Nn:r>Math.PI&&(r-=Nn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let l=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=l!=this._spherical.radius}if(cn.setFromSpherical(this._spherical),cn.applyQuaternion(this._quatInverse),t.copy(this.target).add(cn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let l=null;if(this.object.isPerspectiveCamera){let c=cn.length();l=this._clampDistance(c*this._scale);let u=c-l;this.object.position.addScaledVector(this._dollyDirection,u),this.object.updateMatrixWorld(),o=!!u}else if(this.object.isOrthographicCamera){let c=new W(this._mouse.x,this._mouse.y,0);c.unproject(this.object);let u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=u!==this.object.zoom;let d=new W(this._mouse.x,this._mouse.y,0);d.unproject(this.object),this.object.position.sub(d).add(c),this.object.updateMatrixWorld(),l=cn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;l!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(l).add(this.object.position):(Sc.origin.copy(this.object.position),Sc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Sc.direction))<pw?this.object.lookAt(this.target):(Vp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Sc.intersectPlane(Vp,this.target))))}else if(this.object.isOrthographicCamera){let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),l!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>du||8*(1-this._lastQuaternion.dot(this.object.quaternion))>du||this._lastTargetPosition.distanceToSquared(this.target)>du?(this.dispatchEvent(zp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Nn/60*this.autoRotateSpeed*e:Nn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){cn.setFromMatrixColumn(t,0),cn.multiplyScalar(-e),this._panOffset.add(cn)}_panUp(e,t){this.screenSpacePanning===!0?cn.setFromMatrixColumn(t,1):(cn.setFromMatrixColumn(t,0),cn.crossVectors(this.object.up,cn)),cn.multiplyScalar(e),this._panOffset.add(cn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;cn.copy(r).sub(this.target);let o=cn.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/n.clientHeight,this.object.matrix),this._panUp(2*t*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,o=t-n.top,l=n.width,c=n.height;this._mouse.x=r/l*2-1,this._mouse.y=-(o/c)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,o=Math.sqrt(n*n+r*r);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),o=.5*(e.pageY+n.y);this._rotateEnd.set(r,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,o=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let l=(e.pageX+t.x)*.5,c=(e.pageY+t.y)*.5;this._updateZoomParameters(l,c)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ze,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function mw(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function gw(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function _w(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Gp),this.state=Rt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function vw(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case gr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Rt.DOLLY;break;case gr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Rt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Rt.ROTATE}break;case gr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Rt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Rt.PAN}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent(fu)}function yw(i){switch(this.state){case Rt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Rt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Rt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function xw(i){this.enabled===!1||this.enableZoom===!1||this.state!==Rt.NONE||(i.preventDefault(),this.dispatchEvent(fu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Gp))}function Sw(i){this.enabled!==!1&&this._handleKeyDown(i)}function Mw(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case _r.ROTATE:if(this.enableRotate===!1){this.state=Rt.NONE;break}this._handleTouchStartRotate(i),this.state=Rt.TOUCH_ROTATE;break;case _r.PAN:if(this.enablePan===!1){this.state=Rt.NONE;break}this._handleTouchStartPan(i),this.state=Rt.TOUCH_PAN;break;default:this.state=Rt.NONE}break;case 2:switch(this.touches.TWO){case _r.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Rt.TOUCH_DOLLY_PAN;break;case _r.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Rt.TOUCH_DOLLY_ROTATE;break;default:this.state=Rt.NONE}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent(fu)}function bw(i){switch(this._trackPointer(i),this.state){case Rt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Rt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Rt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Rt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Rt.NONE}}function ww(i){this.enabled!==!1&&i.preventDefault()}function Ew(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Tw(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Hp={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},Sr=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new vu(e)}),this.register(function(e){return new yu(e)}),this.register(function(e){return new bu(e)}),this.register(function(e){return new wu(e)}),this.register(function(e){return new Eu(e)}),this.register(function(e){return new Tu(e)}),this.register(function(e){return new xu(e)}),this.register(function(e){return new Su(e)}),this.register(function(e){return new Mu(e)}),this.register(function(e){return new Au(e)}),this.register(function(e){return new Ru(e)}),this.register(function(e){return new Cu(e)}),this.register(function(e){return new Pu(e)}),this.register(function(e){return new Iu(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,n,r){let o=new _u,l=[];for(let c=0,u=this.pluginCallbacks.length;c<u;c++)l.push(this.pluginCallbacks[c](o));o.setPlugins(l),o.setTextureUtils(this.textureUtils),o.writeAsync(e,t,r).catch(n)}parseAsync(e,t){let n=this;return new Promise(function(r,o){n.parse(e,r,o,t)})}},mt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},pu="KHR_mesh_quantization",Xn={};Xn[Xt]=mt.NEAREST;Xn[Cs]=mt.NEAREST_MIPMAP_NEAREST;Xn[Uo]=mt.NEAREST_MIPMAP_LINEAR;Xn[xn]=mt.LINEAR;Xn[Rl]=mt.LINEAR_MIPMAP_NEAREST;Xn[Zi]=mt.LINEAR_MIPMAP_LINEAR;Xn[Jn]=mt.CLAMP_TO_EDGE;Xn[ar]=mt.REPEAT;Xn[ms]=mt.MIRRORED_REPEAT;var Wp={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},Aw=new it,Xp=12,Rw=1179937895,Cw=2,$p=8,Pw=1313821514,Iw=5130562;function Ji(i,e){return i.length===e.length&&i.every(function(t,n){return t===e[n]})}function Lw(i){return new TextEncoder().encode(i).buffer}function Dw(i){return Ji(i.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function Nw(i,e,t){let n={min:new Array(i.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(i.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let r=e;r<e+t;r++)for(let o=0;o<i.itemSize;o++){let l;i.itemSize>4?l=i.array[r*i.itemSize+o]:(o===0?l=i.getX(r):o===1?l=i.getY(r):o===2?l=i.getZ(r):o===3&&(l=i.getW(r)),i.normalized===!0&&(l=Hr.normalize(l,i.array))),n.min[o]=Math.min(n.min[o],l),n.max[o]=Math.max(n.max[o],l)}return n}function qp(i){return Math.ceil(i/4)*4}function mu(i,e=0){let t=qp(i.byteLength);if(t!==i.byteLength){let n=new Uint8Array(t);if(n.set(new Uint8Array(i)),e!==0)for(let r=i.byteLength;r<t;r++)n[r]=e;return n.buffer}return i}function gu(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function Fw(i,e){if(typeof OffscreenCanvas<"u"&&i instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),i.convertToBlob({type:e,quality:t})}else return new Promise(t=>i.toBlob(t,e))}var _u=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r188"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map,normalMaps:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1,copyright:null},n),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let r=this,o=r.buffers,l=r.json;n=r.options;let c=r.extensionsUsed,u=r.extensionsRequired,d=new Blob(o,{type:"application/octet-stream"}),p=Object.keys(c),_=Object.keys(u);if(p.length>0&&(l.extensionsUsed=p),_.length>0&&(l.extensionsRequired=_),l.buffers&&l.buffers.length>0&&(l.buffers[0].byteLength=d.size),n.copyright&&(l.asset.copyright=n.copyright),n.binary===!0){let m=new FileReader;m.readAsArrayBuffer(d),m.onloadend=function(){let v=mu(m.result),x=new DataView(new ArrayBuffer($p));x.setUint32(0,v.byteLength,!0),x.setUint32(4,Iw,!0);let E=mu(Lw(JSON.stringify(l)),32),y=new DataView(new ArrayBuffer($p));y.setUint32(0,E.byteLength,!0),y.setUint32(4,Pw,!0);let b=new ArrayBuffer(Xp),D=new DataView(b);D.setUint32(0,Rw,!0),D.setUint32(4,Cw,!0);let B=Xp+y.byteLength+E.byteLength+x.byteLength+v.byteLength;D.setUint32(8,B,!0);let L=new Blob([b,y,E,x,v],{type:"application/octet-stream"}),U=new FileReader;U.readAsArrayBuffer(L),U.onloadend=function(){t(U.result)}}}else if(l.buffers&&l.buffers.length>0){let m=new FileReader;m.readAsDataURL(d),m.onloadend=function(){let v=m.result;l.buffers[0].uri=v,t(l)}}else t(l)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let n=this.options,r=this.extensionsUsed;try{let o=JSON.parse(JSON.stringify(e.userData));if(n.includeCustomExtensions&&o.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let l in o.gltfExtensions)t.extensions[l]=o.gltfExtensions[l],r[l]=!0;delete o.gltfExtensions}Object.keys(o).length>0&&(t.extras=o)}catch(o){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+o.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let r=new Map;r.set(!0,this.uid++),r.set(!1,this.uid++),this.uids.set(e,r)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let n=new W;for(let r=0,o=e.count;r<o;r++)if(Math.abs(n.fromBufferAttribute(e,r).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let n=e.clone(),r=new W;for(let o=0,l=n.count;o<l;o++)r.fromBufferAttribute(n,o),r.x===0&&r.y===0&&r.z===0?r.setX(1):r.normalize(),n.setXYZ(o,r.x,r.y,r.z);return t.attributesNormalized.set(e,n),n}applyTextureTransform(e,t){let n=!1,r={};(t.offset.x!==0||t.offset.y!==0)&&(r.offset=t.offset.toArray(),n=!0),t.rotation!==0&&(r.rotation=t.rotation,n=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(r.scale=t.repeat.toArray(),n=!0),n&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=r,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function n(v){return v.colorSpace===sn?function(E){return E<.04045?E*.0773993808:Math.pow(E*.9478672986+.0521327014,2.4)}:function(E){return E}}e instanceof dr&&(e=await this.decompressTextureAsync(e)),t instanceof dr&&(t=await this.decompressTextureAsync(t));let r=e?e.image:null,o=t?t.image:null,l=Math.max(r?r.width:0,o?o.width:0),c=Math.max(r?r.height:0,o?o.height:0),u=gu();u.width=l,u.height=c;let d=u.getContext("2d",{willReadFrequently:!0});d.fillStyle="#00ffff",d.fillRect(0,0,l,c);let p=d.getImageData(0,0,l,c);if(r){d.drawImage(r,0,0,l,c);let v=n(e),x=d.getImageData(0,0,l,c).data;for(let E=2;E<x.length;E+=4)p.data[E]=v(x[E]/256)*256}if(o){d.drawImage(o,0,0,l,c);let v=n(t),x=d.getImageData(0,0,l,c).data;for(let E=1;E<x.length;E+=4)p.data[E]=v(x[E]/256)*256}d.putImageData(p,0,0);let m=(e||t).clone();return m.source=new Wi(u),m.colorSpace=mi,m.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),m}async buildNormalMapTextureAsync(e,t,n){e instanceof dr&&(e=await this.decompressTextureAsync(e));let r=e.image,o=gu();o.width=r.width,o.height=r.height;let l=o.getContext("2d",{willReadFrequently:!0});l.drawImage(r,0,0,o.width,o.height);let c=l.getImageData(0,0,o.width,o.height),u=c.data;for(let p=0;p<u.length;p+=4)t&&(u[p+0]=255-u[p+0]),n&&(u[p+1]=255-u[p+1]);l.putImageData(c,0,0);let d=e.clone();return d.source=new Wi(o),d}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,n=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),n.push(e),0}processBufferView(e,t,n,r,o){let l=this.json;l.bufferViews||(l.bufferViews=[]);let c;switch(t){case mt.BYTE:case mt.UNSIGNED_BYTE:c=1;break;case mt.SHORT:case mt.UNSIGNED_SHORT:c=2;break;default:c=4}let u=e.itemSize*c;o===mt.ARRAY_BUFFER&&(u=Math.ceil(u/4)*4);let d=qp(r*u),p=new DataView(new ArrayBuffer(d)),_=0;for(let x=n;x<n+r;x++){for(let E=0;E<e.itemSize;E++){let y;e.itemSize>4?y=e.array[x*e.itemSize+E]:(E===0?y=e.getX(x):E===1?y=e.getY(x):E===2?y=e.getZ(x):E===3&&(y=e.getW(x)),e.normalized===!0&&(y=Hr.normalize(y,e.array))),t===mt.FLOAT?p.setFloat32(_,y,!0):t===mt.INT?p.setInt32(_,y,!0):t===mt.UNSIGNED_INT?p.setUint32(_,y,!0):t===mt.SHORT?p.setInt16(_,y,!0):t===mt.UNSIGNED_SHORT?p.setUint16(_,y,!0):t===mt.BYTE?p.setInt8(_,y):t===mt.UNSIGNED_BYTE&&p.setUint8(_,y),_+=c}_%u!==0&&(_+=u-_%u)}let m={buffer:this.processBuffer(p.buffer),byteOffset:this.byteOffset,byteLength:d};return o!==void 0&&(m.target=o),o===mt.ARRAY_BUFFER&&(m.byteStride=u),this.byteOffset+=d,l.bufferViews.push(m),{id:l.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,n=t.json;return n.bufferViews||(n.bufferViews=[]),new Promise(function(r){let o=new FileReader;o.readAsArrayBuffer(e),o.onloadend=function(){let l=mu(o.result),c={buffer:t.processBuffer(l),byteOffset:t.byteOffset,byteLength:l.byteLength};t.byteOffset+=l.byteLength,r(n.bufferViews.push(c)-1)}})}processAccessor(e,t,n,r){let o=this.json,l={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},c;if(e.array.constructor===Float32Array)c=mt.FLOAT;else if(e.array.constructor===Int32Array)c=mt.INT;else if(e.array.constructor===Uint32Array)c=mt.UNSIGNED_INT;else if(e.array.constructor===Int16Array)c=mt.SHORT;else if(e.array.constructor===Uint16Array)c=mt.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)c=mt.BYTE;else if(e.array.constructor===Uint8Array)c=mt.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(n===void 0&&(n=0),(r===void 0||r===1/0)&&(r=e.count),r===0)return null;let u=Nw(e,n,r),d;t!==void 0&&(d=e===t.index?mt.ELEMENT_ARRAY_BUFFER:mt.ARRAY_BUFFER);let p=this.processBufferView(e,c,n,r,d),_={bufferView:p.id,byteOffset:p.byteOffset,componentType:c,count:r,max:u.max,min:u.min,type:l[e.itemSize]};return e.normalized===!0&&(_.normalized=!0),o.accessors||(o.accessors=[]),o.accessors.push(_)-1}processImage(e,t,n,r="image/png"){if(e!==null){let o=this,l=o.cache,c=o.json,u=o.options,d=o.pending;l.images.has(e)||l.images.set(e,{});let p=l.images.get(e),_=r+":flipY/"+n.toString();if(p[_]!==void 0)return p[_];c.images||(c.images=[]);let m={mimeType:r},v=gu();v.width=Math.min(e.width,u.maxTextureSize),v.height=Math.min(e.height,u.maxTextureSize);let x=v.getContext("2d",{willReadFrequently:!0});if(n===!0&&(x.translate(0,v.height),x.scale(1,-1)),e.data!==void 0){t!==Wn&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>u.maxTextureSize||e.height>u.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let y=new Uint8ClampedArray(e.height*e.width*4);for(let b=0;b<y.length;b+=4)y[b+0]=e.data[b+0],y[b+1]=e.data[b+1],y[b+2]=e.data[b+2],y[b+3]=e.data[b+3];x.putImageData(new ImageData(y,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)x.drawImage(e,0,0,v.width,v.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");u.binary===!0?d.push(Fw(v,r).then(y=>o.processBufferViewImage(y)).then(y=>{m.bufferView=y})):m.uri=xs.getDataURL(v,r);let E=c.images.push(m)-1;return p[_]=E,E}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let n={magFilter:Xn[e.magFilter],minFilter:Xn[e.minFilter],wrapS:Xn[e.wrapS],wrapT:Xn[e.wrapT]};return t.samplers.push(n)-1}async processTextureAsync(e){let n=this.options,r=this.cache,o=this.json;if(r.textures.has(e))return r.textures.get(e);o.textures||(o.textures=[]),e instanceof dr&&(e=await this.decompressTextureAsync(e,n.maxTextureSize));let l=e.userData.mimeType,c=this.processImage(e.image,e.format,e.flipY,l),u={sampler:this.processSampler(e)};l==="image/webp"?(u.extensions=u.extensions||{},u.extensions.EXT_texture_webp={source:c},this.extensionsUsed.EXT_texture_webp=!0,this.extensionsRequired.EXT_texture_webp=!0):u.source=c,e.name&&(u.name=e.name),await this._invokeAllAsync(async function(p){p.writeTexture&&await p.writeTexture(e,u)});let d=o.textures.push(u)-1;return r.textures.set(e,d),d}async processMaterialAsync(e,t){let n=this.cache,r=this.json,o=t!==void 0&&t.hasAttribute("tangent"),l=e.normalMap?e.uuid+":"+o:e.uuid;if(n.materials.has(l))return n.materials.get(l);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;r.materials||(r.materials=[]);let c={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let u=e.color.toArray().concat([e.opacity]);if(Ji(u,[1,1,1,1])||(c.pbrMetallicRoughness.baseColorFactor=u),e.isMeshStandardMaterial?(c.pbrMetallicRoughness.metallicFactor=e.metalness,c.pbrMetallicRoughness.roughnessFactor=e.roughness):(c.pbrMetallicRoughness.metallicFactor=0,c.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let p=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),_={index:await this.processTextureAsync(p),texCoord:p.channel};this.applyTextureTransform(_,p),c.pbrMetallicRoughness.metallicRoughnessTexture=_}if(e.map){let p={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(p,e.map),c.pbrMetallicRoughness.baseColorTexture=p}if(e.emissive){let p=e.emissive;if(Math.max(p.r,p.g,p.b)>0&&(c.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let m={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(m,e.emissiveMap),c.emissiveTexture=m}}if(e.normalMap){let p=e.normalScale,_=p.x<0,m=o?p.y<0:p.y>0,v=e.normalMap;if(_||m){n.normalMaps.has(e.normalMap)===!1&&n.normalMaps.set(e.normalMap,{});let E=n.normalMaps.get(e.normalMap),y=`${_}:${m}`;E[y]===void 0&&(E[y]=await this.buildNormalMapTextureAsync(e.normalMap,_,m)),v=E[y]}let x={index:await this.processTextureAsync(v),texCoord:e.normalMap.channel};Math.abs(p.x)!==1&&(x.scale=Math.abs(p.x)),this.applyTextureTransform(x,e.normalMap),c.normalTexture=x}if(e.aoMap){let p={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(p.strength=e.aoMapIntensity),this.applyTextureTransform(p,e.aoMap),c.occlusionTexture=p}e.transparent?c.alphaMode="BLEND":e.alphaTest>0&&(c.alphaMode="MASK",c.alphaCutoff=e.alphaTest),e.side===ei&&(c.doubleSided=!0),e.name!==""&&(c.name=e.name),this.serializeUserData(e,c),await this._invokeAllAsync(async function(p){p.writeMaterialAsync&&await p.writeMaterialAsync(e,c)});let d=r.materials.push(c)-1;return n.materials.set(l,d),d}async processMeshAsync(e){let t=this.cache,n=this.json,r=[e.geometry.uuid];if(Array.isArray(e.material))for(let L=0,U=e.material.length;L<U;L++)r.push(e.material[L].uuid);else r.push(e.material.uuid);let o=r.join(":");if(t.meshes.has(o))return t.meshes.get(o);let l=e.geometry,c;e.isLineSegments?c=mt.LINES:e.isLineLoop?c=mt.LINE_LOOP:e.isLine?c=mt.LINE_STRIP:e.isPoints?c=mt.POINTS:c=e.material.wireframe?mt.LINES:mt.TRIANGLES;let u={},d={},p=[],_=[],m={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},v=l.getAttribute("normal");v!==void 0&&!this.isNormalizedNormalAttribute(v)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),l.setAttribute("normal",this.createNormalizedNormalAttribute(v)));let x=null;for(let L in l.attributes){if(L.slice(0,5)==="morph")continue;let U=l.attributes[L];if(L=m[L]||L.toUpperCase(),!/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(L)&&!L.startsWith("_")&&(L="_"+L),t.attributes.has(this.getUID(U))){d[L]=t.attributes.get(this.getUID(U));continue}x=null;let M=U.array;L==="JOINTS_0"&&!(M instanceof Uint16Array)&&!(M instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),x=Sr.Utils.toTypedBufferAttribute(U,Uint16Array)):(M instanceof Uint32Array||M instanceof Int32Array)&&!L.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${L}" converted to type FLOAT.`),x=Sr.Utils.toTypedBufferAttribute(U,Float32Array));let A=this.processAccessor(x||U,l);A!==null&&(L.startsWith("_")||this.detectMeshQuantization(L,U),d[L]=A,t.attributes.set(this.getUID(U),A))}if(v!==void 0&&l.setAttribute("normal",v),Object.keys(d).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let L=[],U=[],I={};if(e.morphTargetDictionary!==void 0)for(let M in e.morphTargetDictionary)I[e.morphTargetDictionary[M]]=M;for(let M=0;M<e.morphTargetInfluences.length;++M){let A={},V=!1;for(let k in l.morphAttributes){if(k!=="position"&&k!=="normal"){V||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),V=!0);continue}let X=l.morphAttributes[k][M],O=k.toUpperCase(),G=l.attributes[k];if(t.attributes.has(this.getUID(X,!0))){A[O]=t.attributes.get(this.getUID(X,!0));continue}let j=X.clone();if(!l.morphTargetsRelative)for(let ne=0,le=X.count;ne<le;ne++)for(let J=0;J<X.itemSize;J++)J===0&&j.setX(ne,X.getX(ne)-G.getX(ne)),J===1&&j.setY(ne,X.getY(ne)-G.getY(ne)),J===2&&j.setZ(ne,X.getZ(ne)-G.getZ(ne)),J===3&&j.setW(ne,X.getW(ne)-G.getW(ne));A[O]=this.processAccessor(j,l),t.attributes.set(this.getUID(G,!0),A[O])}_.push(A),L.push(e.morphTargetInfluences[M]),e.morphTargetDictionary!==void 0&&U.push(I[M])}u.weights=L,U.length>0&&(u.extras={},u.extras.targetNames=U)}let E=Array.isArray(e.material);if(E&&l.groups.length===0)return null;let y=!1;if(E&&l.index===null){let L=[];for(let U=0,I=l.attributes.position.count;U<I;U++)L[U]=U;l.setIndex(L),y=!0}let b=E?e.material:[e.material],D=E?l.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let L=0,U=D.length;L<U;L++){let I={mode:c,attributes:d};if(this.serializeUserData(l,I),_.length>0&&(I.targets=_),l.index!==null){let A=this.getUID(l.index);(D[L].start!==void 0||D[L].count!==void 0)&&(A+=":"+D[L].start+":"+D[L].count),t.attributes.has(A)?I.indices=t.attributes.get(A):(I.indices=this.processAccessor(l.index,l,D[L].start,D[L].count),t.attributes.set(A,I.indices)),I.indices===null&&delete I.indices}let M=await this.processMaterialAsync(b[D[L].materialIndex],l);M!==null&&(I.material=M),p.push(I)}y===!0&&l.setIndex(null),u.primitives=p,n.meshes||(n.meshes=[]),await this._invokeAllAsync(function(L){L.writeMesh&&L.writeMesh(e,u)});let B=n.meshes.push(u)-1;return t.meshes.set(o,B),B}detectMeshQuantization(e,t){if(this.extensionsUsed[pu])return;let n;switch(t.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}t.normalized&&(n+=" normalized");let r=e.split("_",1)[0];Hp[r]&&Hp[r].includes(n)&&(this.extensionsUsed[pu]=!0,this.extensionsRequired[pu]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let n=e.isOrthographicCamera,r={type:n?"orthographic":"perspective"};return n?r.orthographic={xmag:(e.right-e.left)/(2*e.zoom),ymag:(e.top-e.bottom)/(2*e.zoom),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:r.perspective={aspectRatio:e.aspect,yfov:Hr.degToRad(e.getEffectiveFOV()),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(r.name=e.name),t.cameras.push(r)-1}processAnimation(e,t){let n=this.json,r=this.nodeMap;n.animations||(n.animations=[]),e=Sr.Utils.mergeMorphTargetTracks(e.clone(),t);let o=e.tracks,l=[],c=[];for(let d=0;d<o.length;++d){let p=o[d],_=It.parseTrackName(p.name),m=It.findNode(t,_.nodeName),v=Wp[_.propertyName];if(_.objectName==="bones"&&(m.isSkinnedMesh===!0?m=m.skeleton.getBoneByName(_.objectIndex):m=void 0),!m||!v){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',p.name);continue}let x=1,E=p.values.length/p.times.length;v===Wp.morphTargetInfluences&&(E/=m.morphTargetInfluences.length);let y;p.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(y="CUBICSPLINE",E/=3):p.getInterpolation()===Or?y="STEP":y="LINEAR",c.push({input:this.processAccessor(new tn(p.times,x)),output:this.processAccessor(new tn(p.values,E)),interpolation:y}),l.push({sampler:c.length-1,target:{node:r.get(m),path:v}})}let u={name:e.name||"clip_"+n.animations.length,samplers:c,channels:l};return this.serializeUserData(e,u),n.animations.push(u),n.animations.length-1}processSkin(e){let t=this.json,n=this.nodeMap,r=t.nodes[n.get(e)],o=e.skeleton;if(o===void 0)return null;let l=e.skeleton.bones[0];if(l===void 0)return null;let c=[],u=new Float32Array(o.bones.length*16),d=new wt;for(let _=0;_<o.bones.length;++_)c.push(n.get(o.bones[_])),d.copy(o.boneInverses[_]),d.multiply(e.bindMatrix).toArray(u,_*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new tn(u,16)),joints:c,skeleton:n.get(l)}),r.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,n=this.options,r=this.nodeMap;if(t.nodes||(t.nodes=[]),e.pivot!==null)return await this._processNodeWithPivotAsync(e);let o={};if(n.trs){let c=e.quaternion.toArray(),u=e.position.toArray(),d=e.scale.toArray();Ji(c,[0,0,0,1])||(o.rotation=c),Ji(u,[0,0,0])||(o.translation=u),Ji(d,[1,1,1])||(o.scale=d)}else e.matrixAutoUpdate&&e.updateMatrix(),Dw(e.matrix)===!1&&(o.matrix=e.matrix.elements);if(e.name!==""&&(o.name=String(e.name)),this.serializeUserData(e,o),e.isMesh||e.isLine||e.isPoints){let c=await this.processMeshAsync(e);c!==null&&(o.mesh=c)}else e.isCamera&&(o.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let l=t.nodes.push(o)-1;if(r.set(e,l),e.children.length>0){let c=[];for(let u=0,d=e.children.length;u<d;u++){let p=e.children[u];if(p.visible||n.onlyVisible===!1){let _=await this.processNodeAsync(p);_!==null&&c.push(_)}}c.length>0&&(o.children=c)}return await this._invokeAllAsync(function(c){c.writeNode&&c.writeNode(e,o)}),l}async _processNodeWithPivotAsync(e){let t=this.json,n=this.options,r=this.nodeMap,o=e.pivot,l={},c=e.quaternion.toArray(),u=[e.position.x+o.x,e.position.y+o.y,e.position.z+o.z],d=e.scale.toArray();Ji(c,[0,0,0,1])||(l.rotation=c),Ji(u,[0,0,0])||(l.translation=u),Ji(d,[1,1,1])||(l.scale=d),l.extras={pivot:o.toArray()},e.name!==""&&(l.name=String(e.name)),this.serializeUserData(e,l);let p=t.nodes.push(l)-1;r.set(e,p);let _={},m=[-o.x,-o.y,-o.z];if(Ji(m,[0,0,0])||(_.translation=m),e.isMesh||e.isLine||e.isPoints){let E=await this.processMeshAsync(e);E!==null&&(_.mesh=E)}else e.isCamera&&(_.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let x=[t.nodes.push(_)-1];if(e.children.length>0){let E=[];for(let y=0,b=e.children.length;y<b;y++){let D=e.children[y];if(D.visible||n.onlyVisible===!1){let B=await this.processNodeAsync(D);B!==null&&E.push(B)}}E.length>0&&(_.children=E)}return l.children=x,await this._invokeAllAsync(function(E){E.writeNode&&E.writeNode(e,l)}),p}async processSceneAsync(e){let t=this.json,n=this.options;t.scenes||(t.scenes=[],t.scene=0);let r={};e.name!==""&&(r.name=e.name),t.scenes.push(r);let o=[];for(let l=0,c=e.children.length;l<c;l++){let u=e.children[l];if(u.visible||n.onlyVisible===!1){let d=await this.processNodeAsync(u);d!==null&&o.push(d)}}o.length>0&&(r.nodes=o),this.serializeUserData(e,r)}async processObjectsAsync(e){let t=new lr;t.name="AuxScene";for(let n=0;n<e.length;n++)t.children.push(e[n]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(r){r.beforeParse&&r.beforeParse(e)});let n=[];for(let r=0;r<e.length;r++)e[r]instanceof lr?await this.processSceneAsync(e[r]):n.push(e[r]);n.length>0&&await this.processObjectsAsync(n);for(let r=0;r<this.skins.length;++r)this.processSkin(this.skins[r]);if(e.length===1)for(let r=0;r<t.animations.length;++r)this.processAnimation(t.animations[r],e[0]);else for(let r=0;r<e.length;r++){let o=t.animations[r]||[];for(let l=0;l<o.length;++l)this.processAnimation(o[l],e[r])}await this._invokeAllAsync(function(r){r.afterParse&&r.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,n=this.plugins.length;t<n;t++)await e(this.plugins[t])}},vu=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let n=this.writer,r=n.json,o=n.extensionsUsed,l={};e.name&&(l.name=e.name),l.color=e.color.toArray(),l.intensity=e.intensity,e.isDirectionalLight?l.type="directional":e.isPointLight?(l.type="point",e.distance>0&&(l.range=e.distance)):e.isSpotLight&&(l.type="spot",e.distance>0&&(l.range=e.distance),l.spot={},l.spot.innerConeAngle=(1-e.penumbra)*e.angle,l.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),o[this.name]||(r.extensions=r.extensions||{},r.extensions[this.name]={lights:[]},o[this.name]=!0);let c=r.extensions[this.name].lights;c.push(l),t.extensions=t.extensions||{},t.extensions[this.name]={light:c.length-1}}},yu=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let r=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},r[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},xu=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let n=this.writer,r=n.extensionsUsed,o={};if(o.clearcoatFactor=e.clearcoat,e.clearcoatMap){let l={index:await n.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};n.applyTextureTransform(l,e.clearcoatMap),o.clearcoatTexture=l}if(o.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let l={index:await n.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};n.applyTextureTransform(l,e.clearcoatRoughnessMap),o.clearcoatRoughnessTexture=l}if(e.clearcoatNormalMap){let l={index:await n.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(l.scale=e.clearcoatNormalScale.x),n.applyTextureTransform(l,e.clearcoatNormalMap),o.clearcoatNormalTexture=l}t.extensions=t.extensions||{},t.extensions[this.name]=o,r[this.name]=!0}},Su=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let r=this.writer.extensionsUsed,o={};o.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=o,r[this.name]=!0}},Mu=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let n=this.writer,r=n.extensionsUsed,o={};if(o.iridescenceFactor=e.iridescence,e.iridescenceMap){let l={index:await n.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};n.applyTextureTransform(l,e.iridescenceMap),o.iridescenceTexture=l}if(o.iridescenceIor=e.iridescenceIOR,o.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,o.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,e.iridescenceThicknessMap){let l={index:await n.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};n.applyTextureTransform(l,e.iridescenceThicknessMap),o.iridescenceThicknessTexture=l}t.extensions=t.extensions||{},t.extensions[this.name]=o,r[this.name]=!0}},bu=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,r=n.extensionsUsed,o={};if(o.transmissionFactor=e.transmission,e.transmissionMap){let l={index:await n.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};n.applyTextureTransform(l,e.transmissionMap),o.transmissionTexture=l}t.extensions=t.extensions||{},t.extensions[this.name]=o,r[this.name]=!0}},wu=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,r=n.extensionsUsed,o={};if(o.thicknessFactor=e.thickness,e.thicknessMap){let l={index:await n.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};n.applyTextureTransform(l,e.thicknessMap),o.thicknessTexture=l}e.attenuationDistance!==1/0&&(o.attenuationDistance=e.attenuationDistance),o.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=o,r[this.name]=!0}},Eu=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let r=this.writer.extensionsUsed,o={};o.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=o,r[this.name]=!0}},Tu=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(Aw)&&!e.specularIntensityMap&&!e.specularColorMap)return;let n=this.writer,r=n.extensionsUsed,o={};if(e.specularIntensityMap){let l={index:await n.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};n.applyTextureTransform(l,e.specularIntensityMap),o.specularTexture=l}if(e.specularColorMap){let l={index:await n.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};n.applyTextureTransform(l,e.specularColorMap),o.specularColorTexture=l}o.specularFactor=e.specularIntensity,o.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=o,r[this.name]=!0}},Au=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let n=this.writer,r=n.extensionsUsed,o={};if(e.sheenRoughnessMap){let l={index:await n.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};n.applyTextureTransform(l,e.sheenRoughnessMap),o.sheenRoughnessTexture=l}if(e.sheenColorMap){let l={index:await n.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};n.applyTextureTransform(l,e.sheenColorMap),o.sheenColorTexture=l}o.sheenRoughnessFactor=e.sheenRoughness,o.sheenColorFactor=e.sheenColor.clone().multiplyScalar(e.sheen).toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=o,r[this.name]=!0}},Ru=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let n=this.writer,r=n.extensionsUsed,o={};if(e.anisotropyMap){let l={index:await n.processTextureAsync(e.anisotropyMap),texCoord:e.anisotropyMap.channel};n.applyTextureTransform(l,e.anisotropyMap),o.anisotropyTexture=l}o.anisotropyStrength=e.anisotropy,o.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=o,r[this.name]=!0}},Cu=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let r=this.writer.extensionsUsed,o={};o.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=o,r[this.name]=!0}},Pu=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let n=this.writer,r=n.extensionsUsed,o={};if(e.bumpMap){let l={index:await n.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};n.applyTextureTransform(l,e.bumpMap),o.bumpTexture=l}o.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=o,r[this.name]=!0}},Iu=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let n=this.writer,r=e,o=new Float32Array(r.count*3),l=new Float32Array(r.count*4),c=new Float32Array(r.count*3),u=r.instanceColor?new Float32Array(r.count*3):null,d=new wt,p=new W,_=new Sn,m=new W,v=new it;for(let E=0;E<r.count;E++)r.getMatrixAt(E,d),d.decompose(p,_,m),p.toArray(o,E*3),_.toArray(l,E*4),m.toArray(c,E*3),u!==null&&(r.getColorAt(E,v),v.toArray(u,E*3));let x={TRANSLATION:n.processAccessor(new tn(o,3)),ROTATION:n.processAccessor(new tn(l,4)),SCALE:n.processAccessor(new tn(c,3))};u!==null&&(x._COLOR_0=n.processAccessor(new tn(u,3))),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:x},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}};Sr.Utils={insertKeyframe:function(i,e){let n=i.getValueSize(),r=new i.TimeBufferType(i.times.length+1),o=new i.ValueBufferType(i.values.length+n),l=i.createInterpolant(new i.ValueBufferType(n)),c;if(i.times.length===0){r[0]=e;for(let u=0;u<n;u++)o[u]=0;c=0}else if(e<i.times[0]){if(Math.abs(i.times[0]-e)<.001)return 0;r[0]=e,r.set(i.times,1),o.set(l.evaluate(e),0),o.set(i.values,n),c=0}else if(e>i.times[i.times.length-1]){if(Math.abs(i.times[i.times.length-1]-e)<.001)return i.times.length-1;r[r.length-1]=e,r.set(i.times,0),o.set(i.values,0),o.set(l.evaluate(e),i.values.length),c=r.length-1}else for(let u=0;u<i.times.length;u++){if(Math.abs(i.times[u]-e)<.001)return u;if(i.times[u]<e&&i.times[u+1]>e){r.set(i.times.slice(0,u+1),0),r[u+1]=e,r.set(i.times.slice(u+1),u+2),o.set(i.values.slice(0,(u+1)*n),0),o.set(l.evaluate(e),(u+1)*n),o.set(i.values.slice((u+1)*n),(u+2)*n),c=u+1;break}}return i.times=r,i.values=o,c},mergeMorphTargetTracks:function(i,e){let t=[],n={},r=i.tracks;for(let o=0;o<r.length;++o){let l=r[o],c=It.parseTrackName(l.name),u=It.findNode(e,c.nodeName);if(c.propertyName!=="morphTargetInfluences"||c.propertyIndex===void 0){t.push(l);continue}if(l.createInterpolant!==l.InterpolantFactoryMethodDiscrete&&l.createInterpolant!==l.InterpolantFactoryMethodLinear){if(l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),l=l.clone(),l.setInterpolation(gs)}let d=u.morphTargetInfluences.length,p=u.morphTargetDictionary[c.propertyIndex];if(p===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+c.propertyIndex);let _;if(n[u.uuid]===void 0){_=l.clone();let v=new _.ValueBufferType(d*_.times.length);for(let x=0;x<_.times.length;x++)v[x*d+p]=_.values[x];_.name=(c.nodeName||"")+".morphTargetInfluences",_.values=v,n[u.uuid]=_,t.push(_);continue}let m=l.createInterpolant(new l.ValueBufferType(1));_=n[u.uuid];for(let v=0;v<_.times.length;v++)_.values[v*d+p]=m.evaluate(_.times[v]);for(let v=0;v<l.times.length;v++){let x=this.insertKeyframe(_,l.times[v]);_.values[x*d+p]=l.values[v]}}return i.tracks=t,i},toTypedBufferAttribute:function(i,e){let t=new tn(new e(i.count*i.itemSize),i.itemSize,!1);if(!i.normalized&&!i.isInterleavedBufferAttribute)return t.array.set(i.array),t;for(let n=0,r=i.count;n<r;n++)for(let o=0;o<i.itemSize;o++)t.setComponent(n,o,i.getComponent(n,o));return t}};var Uw=(async function(i={}){var e,t=i,n=typeof window=="object",r=typeof WorkerGlobalScope<"u",o=typeof process=="object"&&process.versions?.node&&process.type!="renderer",l=!n&&!o&&!r;if(o){let{createRequire:s}=await import("module");var c=s(import.meta.url)}var u=[],d="./this.program",p=(s,a)=>{throw a},_=import.meta.url,m="";function v(s){return t.locateFile?t.locateFile(s,m):m+s}var x,E;if(o){if(!(typeof process=="object"&&process.versions?.node&&process.type!="renderer"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");var y=process.versions.node,b=y.split(".").slice(0,3);if(b=b[0]*1e4+b[1]*100+b[2].split("-")[0]*1,b<16e4)throw new Error("This emscripten-generated code requires node v16.0.0 (detected v"+y+")");var D=c("fs");_.startsWith("file:")&&(m=c("path").dirname(c("url").fileURLToPath(_))+"/"),E=a=>{a=V(a)?new URL(a):a;var h=D.readFileSync(a);return A(Buffer.isBuffer(h)),h},x=async(a,h=!0)=>{a=V(a)?new URL(a):a;var f=D.readFileSync(a,h?void 0:"utf8");return A(h?Buffer.isBuffer(f):typeof f=="string"),f},process.argv.length>1&&(d=process.argv[1].replace(/\\/g,"/")),u=process.argv.slice(2),p=(a,h)=>{throw process.exitCode=a,h}}else if(l){if(typeof process=="object"&&process.versions?.node&&process.type!="renderer"||typeof window=="object"||typeof WorkerGlobalScope<"u")throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)")}else if(n||r){try{m=new URL(".",_).href}catch{}if(!(typeof window=="object"||typeof WorkerGlobalScope<"u"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");r&&(E=s=>{var a=new XMLHttpRequest;return a.open("GET",s,!1),a.responseType="arraybuffer",a.send(null),new Uint8Array(a.response)}),x=async s=>{if(V(s))return new Promise((h,f)=>{var g=new XMLHttpRequest;g.open("GET",s,!0),g.responseType="arraybuffer",g.onload=()=>{if(g.status==200||g.status==0&&g.response){h(g.response);return}f(g.status)},g.onerror=f,g.send(null)});var a=await fetch(s,{credentials:"same-origin"});if(a.ok)return a.arrayBuffer();throw new Error(a.status+" : "+a.url)}}else throw new Error("environment detection error");var B=console.log.bind(console),L=console.error.bind(console);A(!l,"shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");var U;typeof WebAssembly!="object"&&L("no native wasm support detected");var I=!1,M;function A(s,a){s||Te("Assertion failed"+(a?": "+a:""))}var V=s=>s.startsWith("file://");function k(){var s=zc();A((s&3)==0),s==0&&(s+=4),Ue[s>>2]=34821223,Ue[s+4>>2]=2310721022,Ue[0]=1668509029}function X(){if(!I){var s=zc();s==0&&(s+=4);var a=Ue[s>>2],h=Ue[s+4>>2];(a!=34821223||h!=2310721022)&&Te(`Stack overflow! Stack cookie has been overwritten at ${ye(s)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${ye(h)} ${ye(a)}`),Ue[0]!=1668509029&&Te("Runtime error: The application has corrupted its heap memory area (address zero)!")}}class O extends Error{}class G extends O{}class j extends O{constructor(a){super(a),this.excPtr=a;let h=Ed(a);this.name=h[0],this.message=h[1]}}var ne=!0;(()=>{var s=new Int16Array(1),a=new Int8Array(s.buffer);if(s[0]=25459,a[0]!==115||a[1]!==99)throw"Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)"})();function le(s){Object.getOwnPropertyDescriptor(t,s)||Object.defineProperty(t,s,{configurable:!0,set(){Te(`Attempt to set \`Module.${s}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`)}})}function J(s){return()=>A(!1,`call to '${s}' via reference taken before Wasm module initialization`)}function pe(s){Object.getOwnPropertyDescriptor(t,s)&&Te(`\`Module.${s}\` was supplied but \`${s}\` not included in INCOMING_MODULE_JS_API`)}function se(s){return s==="FS_createPath"||s==="FS_createDataFile"||s==="FS_createPreloadedFile"||s==="FS_unlink"||s==="addRunDependency"||s==="FS_createLazyFile"||s==="FS_createDevice"||s==="removeRunDependency"}function _e(s,a){typeof globalThis<"u"&&!Object.getOwnPropertyDescriptor(globalThis,s)&&Object.defineProperty(globalThis,s,{configurable:!0,get(){a()}})}function Oe(s,a){_e(s,()=>{Ie(`\`${s}\` is not longer defined by emscripten. ${a}`)})}Oe("buffer","Please use HEAP8.buffer or wasmMemory.buffer"),Oe("asm","Please use wasmExports instead");function Ge(s){_e(s,()=>{var a=`\`${s}\` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line`,h=s;h.startsWith("_")||(h="$"+s),a+=` (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='${h}')`,se(s)&&(a+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),Ie(a)}),ae(s)}function ae(s){Object.getOwnPropertyDescriptor(t,s)||Object.defineProperty(t,s,{configurable:!0,get(){var a=`'${s}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;se(s)&&(a+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),Te(a)}})}var ee,Se,Ae,Fe,ve,$e,xt,me,Ue,Tt,ht,Ft,Ht,hn=!1;function Bt(){var s=Ae.buffer;Fe=new Int8Array(s),$e=new Int16Array(s),ve=new Uint8Array(s),xt=new Uint16Array(s),me=new Int32Array(s),Ue=new Uint32Array(s),Tt=new Float32Array(s),ht=new Float64Array(s),Ft=new BigInt64Array(s),Ht=new BigUint64Array(s)}A(typeof Int32Array<"u"&&typeof Float64Array<"u"&&Int32Array.prototype.subarray!=null&&Int32Array.prototype.set!=null,"JS engine does not provide full typed array support");function Un(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)z(t.preRun.shift());le("preRun"),he(He)}function rn(){A(!hn),hn=!0,X(),!t.noFSInit&&!w.initialized&&w.init(),re.init(),Ir.__wasm_call_ctors(),w.ignorePermissions=!1}function Tn(){if(X(),t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)Pe(t.postRun.shift());le("postRun"),he(ue)}var Jt=0,un=null,q={},Kt=null;function Ut(s){Jt++,t.monitorRunDependencies?.(Jt),s?(A(!q[s]),q[s]=1,Kt===null&&typeof setInterval<"u"&&(Kt=setInterval(()=>{if(I){clearInterval(Kt),Kt=null;return}var a=!1;for(var h in q)a||(a=!0,L("still waiting on run dependencies:")),L(`dependency: ${h}`);a&&L("(end of list)")},1e4))):L("warning: run dependency added without ID")}function Dt(s){if(Jt--,t.monitorRunDependencies?.(Jt),s?(A(q[s]),delete q[s]):L("warning: run dependency removed without ID"),Jt==0&&(Kt!==null&&(clearInterval(Kt),Kt=null),un)){var a=un;un=null,a()}}function Te(s){t.onAbort?.(s),s="Aborted("+s+")",L(s),I=!0;var a=new WebAssembly.RuntimeError(s);throw Se?.(a),a}function Mt(s,a){return(...h)=>{A(hn,`native function \`${s}\` called before runtime initialization`);var f=Ir[s];return A(f,`exported native function \`${s}\` not found`),A(h.length<=a,`native function \`${s}\` called with ${h.length} args but expects ${a}`),f(...h)}}var Je;function rt(){return t.locateFile?v("mujoco.wasm"):new URL("mujoco.wasm",import.meta.url).href}function N(s){if(s==Je&&U)return new Uint8Array(U);if(E)return E(s);throw"both async and sync fetching of the wasm failed"}async function C(s){if(!U)try{var a=await x(s);return new Uint8Array(a)}catch{}return N(s)}async function ie(s,a){try{var h=await C(s),f=await WebAssembly.instantiate(h,a);return f}catch(g){L(`failed to asynchronously prepare wasm: ${g}`),V(Je)&&L(`warning: Loading from a file URI (${Je}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`),Te(g)}}async function be(s,a,h){if(!s&&typeof WebAssembly.instantiateStreaming=="function"&&!V(a)&&!o)try{var f=fetch(a,{credentials:"same-origin"}),g=await WebAssembly.instantiateStreaming(f,h);return g}catch(S){L(`wasm streaming compile failed: ${S}`),L("falling back to ArrayBuffer instantiation")}return ie(a,h)}function ge(){return{env:Od,wasi_snapshot_preview1:Od}}async function Re(){function s(T,R){return Ir=T.exports,Ae=Ir.memory,A(Ae,"memory not found in wasm exports"),Bt(),ma=Ir.__indirect_function_table,A(ma,"table not found in wasm exports"),b_(Ir),Dt("wasm-instantiate"),Ir}Ut("wasm-instantiate");var a=t;function h(T){return A(t===a,"the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"),a=null,s(T.instance)}var f=ge();if(t.instantiateWasm)return new Promise((T,R)=>{try{t.instantiateWasm(f,(F,Y)=>{T(s(F,Y))})}catch(F){L(`Module.instantiateWasm callback failed with error: ${F}`),R(F)}});Je??=rt();var g=await be(U,Je,f),S=h(g);return S}class Le{name="ExitStatus";constructor(a){this.message=`Program terminated with exit(${a})`,this.status=a}}var he=s=>{for(;s.length>0;)s.shift()(t)},ue=[],Pe=s=>ue.push(s),He=[],z=s=>He.push(s),ce=!0,ye=s=>(A(typeof s=="number"),s>>>=0,"0x"+s.toString(16).padStart(8,"0")),Z=s=>Id(s),K=()=>Dd(),Ie=s=>{Ie.shown||={},Ie.shown[s]||(Ie.shown[s]=1,o&&(s="warning: "+s),L(s))},Ke=typeof TextDecoder<"u"?new TextDecoder:void 0,xe=(s,a=0,h=NaN)=>{for(var f=a+h,g=a;s[g]&&!(g>=f);)++g;if(g-a>16&&s.buffer&&Ke)return Ke.decode(s.subarray(a,g));for(var S="";a<g;){var T=s[a++];if(!(T&128)){S+=String.fromCharCode(T);continue}var R=s[a++]&63;if((T&224)==192){S+=String.fromCharCode((T&31)<<6|R);continue}var F=s[a++]&63;if((T&240)==224?T=(T&15)<<12|R<<6|F:((T&248)!=240&&Ie("Invalid UTF-8 leading byte "+ye(T)+" encountered when deserializing a UTF-8 string in wasm memory to a JS string!"),T=(T&7)<<18|R<<12|F<<6|s[a++]&63),T<65536)S+=String.fromCharCode(T);else{var Y=T-65536;S+=String.fromCharCode(55296|Y>>10,56320|Y&1023)}}return S},Qe=(s,a)=>(A(typeof s=="number",`UTF8ToString expects a number (got ${typeof s})`),s?xe(ve,s,a):""),qe=(s,a,h,f)=>Te(`Assertion failed: ${Qe(s)}, at: `+[a?Qe(a):"unknown filename",h,f?Qe(f):"unknown function"]),Ce=[],ot=0,$t=s=>{var a=new Zr(s);return a.get_caught()||(a.set_caught(!0),ot--),a.set_rethrown(!1),Ce.push(a),Sa(s),Ud(s)},On=()=>{if(!Ce.length)return 0;var s=Ce[Ce.length-1];return Sa(s.excPtr),s.excPtr},qn=0,Gs=()=>{we(0,0),A(Ce.length>0);var s=Ce.pop();Vc(s.excPtr),qn=0};class Zr{constructor(a){this.excPtr=a,this.ptr=a-24}set_type(a){Ue[this.ptr+4>>2]=a}get_type(){return Ue[this.ptr+4>>2]}set_destructor(a){Ue[this.ptr+8>>2]=a}get_destructor(){return Ue[this.ptr+8>>2]}set_caught(a){a=a?1:0,Fe[this.ptr+12]=a}get_caught(){return Fe[this.ptr+12]!=0}set_rethrown(a){a=a?1:0,Fe[this.ptr+13]=a}get_rethrown(){return Fe[this.ptr+13]!=0}init(a,h){this.set_adjusted_ptr(0),this.set_type(a),this.set_destructor(h)}set_adjusted_ptr(a){Ue[this.ptr+16>>2]=a}get_adjusted_ptr(){return Ue[this.ptr+16>>2]}}var Tr=s=>Cd(s),Jr=s=>{var a=qn?.excPtr;if(!a)return Tr(0),0;var h=new Zr(a);h.set_adjusted_ptr(a);var f=h.get_type();if(!f)return Tr(0),a;for(var g of s){if(g===0||g===f)break;var S=h.ptr+16;if(Fd(g,f,S))return Tr(g),a}return Tr(f),a},Fi=()=>Jr([]),Hs=s=>Jr([s]),ia=(s,a)=>Jr([s,a]),Ws=()=>{var s=Ce.pop();s||Te("no exception to throw");var a=s.excPtr;throw s.get_rethrown()||(Ce.push(s),s.set_rethrown(!0),s.set_caught(!1),ot++),qn=new j(a),qn},Kr=s=>{if(s){var a=new Zr(s);Ce.push(a),a.set_rethrown(!0),Ws()}},ra=(s,a,h)=>{var f=new Zr(s);throw f.init(a,h),qn=new j(s),ot++,qn},sa=()=>ot,Ar=s=>{throw qn||(qn=new j(s)),qn},Ct={isAbs:s=>s.charAt(0)==="/",splitPath:s=>{var a=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return a.exec(s).slice(1)},normalizeArray:(s,a)=>{for(var h=0,f=s.length-1;f>=0;f--){var g=s[f];g==="."?s.splice(f,1):g===".."?(s.splice(f,1),h++):h&&(s.splice(f,1),h--)}if(a)for(;h;h--)s.unshift("..");return s},normalize:s=>{var a=Ct.isAbs(s),h=s.slice(-1)==="/";return s=Ct.normalizeArray(s.split("/").filter(f=>!!f),!a).join("/"),!s&&!a&&(s="."),s&&h&&(s+="/"),(a?"/":"")+s},dirname:s=>{var a=Ct.splitPath(s),h=a[0],f=a[1];return!h&&!f?".":(f&&(f=f.slice(0,-1)),h+f)},basename:s=>s&&s.match(/([^\/]+|\/)\/*$/)[1],join:(...s)=>Ct.normalize(s.join("/")),join2:(s,a)=>Ct.normalize(s+"/"+a)},oa=()=>{if(o){var s=c("crypto");return a=>s.randomFillSync(a)}return a=>crypto.getRandomValues(a)},Xs=s=>{(Xs=oa())(s)},er={resolve:(...s)=>{for(var a="",h=!1,f=s.length-1;f>=-1&&!h;f--){var g=f>=0?s[f]:w.cwd();if(typeof g!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!g)return"";a=g+"/"+a,h=Ct.isAbs(g)}return a=Ct.normalizeArray(a.split("/").filter(S=>!!S),!h).join("/"),(h?"/":"")+a||"."},relative:(s,a)=>{s=er.resolve(s).slice(1),a=er.resolve(a).slice(1);function h(Y){for(var Q=0;Q<Y.length&&Y[Q]==="";Q++);for(var oe=Y.length-1;oe>=0&&Y[oe]==="";oe--);return Q>oe?[]:Y.slice(Q,oe-Q+1)}for(var f=h(s.split("/")),g=h(a.split("/")),S=Math.min(f.length,g.length),T=S,R=0;R<S;R++)if(f[R]!==g[R]){T=R;break}for(var F=[],R=T;R<f.length;R++)F.push("..");return F=F.concat(g.slice(T)),F.join("/")}},$s=[],tr=s=>{for(var a=0,h=0;h<s.length;++h){var f=s.charCodeAt(h);f<=127?a++:f<=2047?a+=2:f>=55296&&f<=57343?(a+=4,++h):a+=3}return a},qs=(s,a,h,f)=>{if(A(typeof s=="string",`stringToUTF8Array expects a string (got ${typeof s})`),!(f>0))return 0;for(var g=h,S=h+f-1,T=0;T<s.length;++T){var R=s.codePointAt(T);if(R<=127){if(h>=S)break;a[h++]=R}else if(R<=2047){if(h+1>=S)break;a[h++]=192|R>>6,a[h++]=128|R&63}else if(R<=65535){if(h+2>=S)break;a[h++]=224|R>>12,a[h++]=128|R>>6&63,a[h++]=128|R&63}else{if(h+3>=S)break;R>1114111&&Ie("Invalid Unicode code point "+ye(R)+" encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF)."),a[h++]=240|R>>18,a[h++]=128|R>>12&63,a[h++]=128|R>>6&63,a[h++]=128|R&63,T++}}return a[h]=0,h-g},P=(s,a,h)=>{var f=h>0?h:tr(s)+1,g=new Array(f),S=qs(s,g,0,g.length);return a&&(g.length=S),g},H=()=>{if(!$s.length){var s=null;if(o){var a=256,h=Buffer.alloc(a),f=0,g=process.stdin.fd;try{f=D.readSync(g,h,0,a)}catch(S){if(S.toString().includes("EOF"))f=0;else throw S}f>0&&(s=h.slice(0,f).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(s=window.prompt("Input: "),s!==null&&(s+=`
`));if(!s)return null;$s=P(s,!0)}return $s.shift()},re={ttys:[],init(){},shutdown(){},register(s,a){re.ttys[s]={input:[],output:[],ops:a},w.registerDevice(s,re.stream_ops)},stream_ops:{open(s){var a=re.ttys[s.node.rdev];if(!a)throw new w.ErrnoError(43);s.tty=a,s.seekable=!1},close(s){s.tty.ops.fsync(s.tty)},fsync(s){s.tty.ops.fsync(s.tty)},read(s,a,h,f,g){if(!s.tty||!s.tty.ops.get_char)throw new w.ErrnoError(60);for(var S=0,T=0;T<f;T++){var R;try{R=s.tty.ops.get_char(s.tty)}catch{throw new w.ErrnoError(29)}if(R===void 0&&S===0)throw new w.ErrnoError(6);if(R==null)break;S++,a[h+T]=R}return S&&(s.node.atime=Date.now()),S},write(s,a,h,f,g){if(!s.tty||!s.tty.ops.put_char)throw new w.ErrnoError(60);try{for(var S=0;S<f;S++)s.tty.ops.put_char(s.tty,a[h+S])}catch{throw new w.ErrnoError(29)}return f&&(s.node.mtime=s.node.ctime=Date.now()),S}},default_tty_ops:{get_char(s){return H()},put_char(s,a){a===null||a===10?(B(xe(s.output)),s.output=[]):a!=0&&s.output.push(a)},fsync(s){s.output?.length>0&&(B(xe(s.output)),s.output=[])},ioctl_tcgets(s){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(s,a,h){return 0},ioctl_tiocgwinsz(s){return[24,80]}},default_tty1_ops:{put_char(s,a){a===null||a===10?(L(xe(s.output)),s.output=[]):a!=0&&s.output.push(a)},fsync(s){s.output?.length>0&&(L(xe(s.output)),s.output=[])}}},te=s=>{Te("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported")},$={ops_table:null,mount(s){return $.createNode(null,"/",16895,0)},createNode(s,a,h,f){if(w.isBlkdev(h)||w.isFIFO(h))throw new w.ErrnoError(63);$.ops_table||={dir:{node:{getattr:$.node_ops.getattr,setattr:$.node_ops.setattr,lookup:$.node_ops.lookup,mknod:$.node_ops.mknod,rename:$.node_ops.rename,unlink:$.node_ops.unlink,rmdir:$.node_ops.rmdir,readdir:$.node_ops.readdir,symlink:$.node_ops.symlink},stream:{llseek:$.stream_ops.llseek}},file:{node:{getattr:$.node_ops.getattr,setattr:$.node_ops.setattr},stream:{llseek:$.stream_ops.llseek,read:$.stream_ops.read,write:$.stream_ops.write,mmap:$.stream_ops.mmap,msync:$.stream_ops.msync}},link:{node:{getattr:$.node_ops.getattr,setattr:$.node_ops.setattr,readlink:$.node_ops.readlink},stream:{}},chrdev:{node:{getattr:$.node_ops.getattr,setattr:$.node_ops.setattr},stream:w.chrdev_stream_ops}};var g=w.createNode(s,a,h,f);return w.isDir(g.mode)?(g.node_ops=$.ops_table.dir.node,g.stream_ops=$.ops_table.dir.stream,g.contents={}):w.isFile(g.mode)?(g.node_ops=$.ops_table.file.node,g.stream_ops=$.ops_table.file.stream,g.usedBytes=0,g.contents=null):w.isLink(g.mode)?(g.node_ops=$.ops_table.link.node,g.stream_ops=$.ops_table.link.stream):w.isChrdev(g.mode)&&(g.node_ops=$.ops_table.chrdev.node,g.stream_ops=$.ops_table.chrdev.stream),g.atime=g.mtime=g.ctime=Date.now(),s&&(s.contents[a]=g,s.atime=s.mtime=s.ctime=g.atime),g},getFileDataAsTypedArray(s){return s.contents?s.contents.subarray?s.contents.subarray(0,s.usedBytes):new Uint8Array(s.contents):new Uint8Array(0)},expandFileStorage(s,a){var h=s.contents?s.contents.length:0;if(!(h>=a)){var f=1024*1024;a=Math.max(a,h*(h<f?2:1.125)>>>0),h!=0&&(a=Math.max(a,256));var g=s.contents;s.contents=new Uint8Array(a),s.usedBytes>0&&s.contents.set(g.subarray(0,s.usedBytes),0)}},resizeFileStorage(s,a){if(s.usedBytes!=a)if(a==0)s.contents=null,s.usedBytes=0;else{var h=s.contents;s.contents=new Uint8Array(a),h&&s.contents.set(h.subarray(0,Math.min(a,s.usedBytes))),s.usedBytes=a}},node_ops:{getattr(s){var a={};return a.dev=w.isChrdev(s.mode)?s.id:1,a.ino=s.id,a.mode=s.mode,a.nlink=1,a.uid=0,a.gid=0,a.rdev=s.rdev,w.isDir(s.mode)?a.size=4096:w.isFile(s.mode)?a.size=s.usedBytes:w.isLink(s.mode)?a.size=s.link.length:a.size=0,a.atime=new Date(s.atime),a.mtime=new Date(s.mtime),a.ctime=new Date(s.ctime),a.blksize=4096,a.blocks=Math.ceil(a.size/a.blksize),a},setattr(s,a){for(let h of["mode","atime","mtime","ctime"])a[h]!=null&&(s[h]=a[h]);a.size!==void 0&&$.resizeFileStorage(s,a.size)},lookup(s,a){throw new w.ErrnoError(44)},mknod(s,a,h,f){return $.createNode(s,a,h,f)},rename(s,a,h){var f;try{f=w.lookupNode(a,h)}catch{}if(f){if(w.isDir(s.mode))for(var g in f.contents)throw new w.ErrnoError(55);w.hashRemoveNode(f)}delete s.parent.contents[s.name],a.contents[h]=s,s.name=h,a.ctime=a.mtime=s.parent.ctime=s.parent.mtime=Date.now()},unlink(s,a){delete s.contents[a],s.ctime=s.mtime=Date.now()},rmdir(s,a){var h=w.lookupNode(s,a);for(var f in h.contents)throw new w.ErrnoError(55);delete s.contents[a],s.ctime=s.mtime=Date.now()},readdir(s){return[".","..",...Object.keys(s.contents)]},symlink(s,a,h){var f=$.createNode(s,a,41471,0);return f.link=h,f},readlink(s){if(!w.isLink(s.mode))throw new w.ErrnoError(28);return s.link}},stream_ops:{read(s,a,h,f,g){var S=s.node.contents;if(g>=s.node.usedBytes)return 0;var T=Math.min(s.node.usedBytes-g,f);if(A(T>=0),T>8&&S.subarray)a.set(S.subarray(g,g+T),h);else for(var R=0;R<T;R++)a[h+R]=S[g+R];return T},write(s,a,h,f,g,S){if(A(!(a instanceof ArrayBuffer)),a.buffer===Fe.buffer&&(S=!1),!f)return 0;var T=s.node;if(T.mtime=T.ctime=Date.now(),a.subarray&&(!T.contents||T.contents.subarray)){if(S)return A(g===0,"canOwn must imply no weird position inside the file"),T.contents=a.subarray(h,h+f),T.usedBytes=f,f;if(T.usedBytes===0&&g===0)return T.contents=a.slice(h,h+f),T.usedBytes=f,f;if(g+f<=T.usedBytes)return T.contents.set(a.subarray(h,h+f),g),f}if($.expandFileStorage(T,g+f),T.contents.subarray&&a.subarray)T.contents.set(a.subarray(h,h+f),g);else for(var R=0;R<f;R++)T.contents[g+R]=a[h+R];return T.usedBytes=Math.max(T.usedBytes,g+f),f},llseek(s,a,h){var f=a;if(h===1?f+=s.position:h===2&&w.isFile(s.node.mode)&&(f+=s.node.usedBytes),f<0)throw new w.ErrnoError(28);return f},mmap(s,a,h,f,g){if(!w.isFile(s.node.mode))throw new w.ErrnoError(43);var S,T,R=s.node.contents;if(!(g&2)&&R&&R.buffer===Fe.buffer)T=!1,S=R.byteOffset;else{if(T=!0,S=te(a),!S)throw new w.ErrnoError(48);R&&((h>0||h+a<R.length)&&(R.subarray?R=R.subarray(h,h+a):R=Array.prototype.slice.call(R,h,h+a)),Fe.set(R,S))}return{ptr:S,allocated:T}},msync(s,a,h,f,g){return $.stream_ops.write(s,a,0,f,h,!1),0}}},De=async s=>{var a=await x(s);return A(a,`Loading data file "${s}" failed (no arrayBuffer).`),new Uint8Array(a)},We=(...s)=>w.createDataFile(...s),Ne=s=>{for(var a=s;;){if(!q[s])return s;s=a+Math.random()}},Be=[],Ye=(s,a,h,f)=>{typeof Browser<"u"&&Browser.init();var g=!1;return Be.forEach(S=>{g||S.canHandle(a)&&(S.handle(s,a,h,f),g=!0)}),g},et=(s,a,h,f,g,S,T,R,F,Y)=>{var Q=a?er.resolve(Ct.join2(s,a)):s,oe=Ne(`cp ${Q}`);function de(fe){function Me(Ze){Y?.(),R||We(s,a,Ze,f,g,F),S?.(),Dt(oe)}Ye(fe,Q,Me,()=>{T?.(),Dt(oe)})||Me(fe)}Ut(oe),typeof h=="string"?De(h).then(de,T):de(h)},ft=s=>{var a={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},h=a[s];if(typeof h>"u")throw new Error(`Unknown file open mode: ${s}`);return h},Xe=(s,a)=>{var h=0;return s&&(h|=365),a&&(h|=146),h},ut=s=>Qe(Rd(s)),Wt={EPERM:63,ENOENT:44,ESRCH:71,EINTR:27,EIO:29,ENXIO:60,E2BIG:1,ENOEXEC:45,EBADF:8,ECHILD:12,EAGAIN:6,EWOULDBLOCK:6,ENOMEM:48,EACCES:2,EFAULT:21,ENOTBLK:105,EBUSY:10,EEXIST:20,EXDEV:75,ENODEV:43,ENOTDIR:54,EISDIR:31,EINVAL:28,ENFILE:41,EMFILE:33,ENOTTY:59,ETXTBSY:74,EFBIG:22,ENOSPC:51,ESPIPE:70,EROFS:69,EMLINK:34,EPIPE:64,EDOM:18,ERANGE:68,ENOMSG:49,EIDRM:24,ECHRNG:106,EL2NSYNC:156,EL3HLT:107,EL3RST:108,ELNRNG:109,EUNATCH:110,ENOCSI:111,EL2HLT:112,EDEADLK:16,ENOLCK:46,EBADE:113,EBADR:114,EXFULL:115,ENOANO:104,EBADRQC:103,EBADSLT:102,EDEADLOCK:16,EBFONT:101,ENOSTR:100,ENODATA:116,ETIME:117,ENOSR:118,ENONET:119,ENOPKG:120,EREMOTE:121,ENOLINK:47,EADV:122,ESRMNT:123,ECOMM:124,EPROTO:65,EMULTIHOP:36,EDOTDOT:125,EBADMSG:9,ENOTUNIQ:126,EBADFD:127,EREMCHG:128,ELIBACC:129,ELIBBAD:130,ELIBSCN:131,ELIBMAX:132,ELIBEXEC:133,ENOSYS:52,ENOTEMPTY:55,ENAMETOOLONG:37,ELOOP:32,EOPNOTSUPP:138,EPFNOSUPPORT:139,ECONNRESET:15,ENOBUFS:42,EAFNOSUPPORT:5,EPROTOTYPE:67,ENOTSOCK:57,ENOPROTOOPT:50,ESHUTDOWN:140,ECONNREFUSED:14,EADDRINUSE:3,ECONNABORTED:13,ENETUNREACH:40,ENETDOWN:38,ETIMEDOUT:73,EHOSTDOWN:142,EHOSTUNREACH:23,EINPROGRESS:26,EALREADY:7,EDESTADDRREQ:17,EMSGSIZE:35,EPROTONOSUPPORT:66,ESOCKTNOSUPPORT:137,EADDRNOTAVAIL:4,ENETRESET:39,EISCONN:30,ENOTCONN:53,ETOOMANYREFS:141,EUSERS:136,EDQUOT:19,ESTALE:72,ENOTSUP:138,ENOMEDIUM:148,EILSEQ:25,EOVERFLOW:61,ECANCELED:11,ENOTRECOVERABLE:56,EOWNERDEAD:62,ESTRPIPE:135},w={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,readFiles:{},ErrnoError:class extends Error{name="ErrnoError";constructor(s){super(hn?ut(s):""),this.errno=s;for(var a in Wt)if(Wt[a]===s){this.code=a;break}}},FSStream:class{shared={};get object(){return this.node}set object(s){this.node=s}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(s){this.shared.flags=s}get position(){return this.shared.position}set position(s){this.shared.position=s}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(s,a,h,f){s||(s=this),this.parent=s,this.mount=s.mount,this.id=w.nextInode++,this.name=a,this.mode=h,this.rdev=f,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(s){s?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(s){s?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return w.isDir(this.mode)}get isDevice(){return w.isChrdev(this.mode)}},lookupPath(s,a={}){if(!s)throw new w.ErrnoError(44);a.follow_mount??=!0,Ct.isAbs(s)||(s=w.cwd()+"/"+s);e:for(var h=0;h<40;h++){for(var f=s.split("/").filter(Y=>!!Y),g=w.root,S="/",T=0;T<f.length;T++){var R=T===f.length-1;if(R&&a.parent)break;if(f[T]!=="."){if(f[T]===".."){if(S=Ct.dirname(S),w.isRoot(g)){s=S+"/"+f.slice(T+1).join("/");continue e}else g=g.parent;continue}S=Ct.join2(S,f[T]);try{g=w.lookupNode(g,f[T])}catch(Y){if(Y?.errno===44&&R&&a.noent_okay)return{path:S};throw Y}if(w.isMountpoint(g)&&(!R||a.follow_mount)&&(g=g.mounted.root),w.isLink(g.mode)&&(!R||a.follow)){if(!g.node_ops.readlink)throw new w.ErrnoError(52);var F=g.node_ops.readlink(g);Ct.isAbs(F)||(F=Ct.dirname(S)+"/"+F),s=F+"/"+f.slice(T+1).join("/");continue e}}}return{path:S,node:g}}throw new w.ErrnoError(32)},getPath(s){for(var a;;){if(w.isRoot(s)){var h=s.mount.mountpoint;return a?h[h.length-1]!=="/"?`${h}/${a}`:h+a:h}a=a?`${s.name}/${a}`:s.name,s=s.parent}},hashName(s,a){for(var h=0,f=0;f<a.length;f++)h=(h<<5)-h+a.charCodeAt(f)|0;return(s+h>>>0)%w.nameTable.length},hashAddNode(s){var a=w.hashName(s.parent.id,s.name);s.name_next=w.nameTable[a],w.nameTable[a]=s},hashRemoveNode(s){var a=w.hashName(s.parent.id,s.name);if(w.nameTable[a]===s)w.nameTable[a]=s.name_next;else for(var h=w.nameTable[a];h;){if(h.name_next===s){h.name_next=s.name_next;break}h=h.name_next}},lookupNode(s,a){var h=w.mayLookup(s);if(h)throw new w.ErrnoError(h);for(var f=w.hashName(s.id,a),g=w.nameTable[f];g;g=g.name_next){var S=g.name;if(g.parent.id===s.id&&S===a)return g}return w.lookup(s,a)},createNode(s,a,h,f){A(typeof s=="object");var g=new w.FSNode(s,a,h,f);return w.hashAddNode(g),g},destroyNode(s){w.hashRemoveNode(s)},isRoot(s){return s===s.parent},isMountpoint(s){return!!s.mounted},isFile(s){return(s&61440)===32768},isDir(s){return(s&61440)===16384},isLink(s){return(s&61440)===40960},isChrdev(s){return(s&61440)===8192},isBlkdev(s){return(s&61440)===24576},isFIFO(s){return(s&61440)===4096},isSocket(s){return(s&49152)===49152},flagsToPermissionString(s){var a=["r","w","rw"][s&3];return s&512&&(a+="w"),a},nodePermissions(s,a){return w.ignorePermissions?0:a.includes("r")&&!(s.mode&292)||a.includes("w")&&!(s.mode&146)||a.includes("x")&&!(s.mode&73)?2:0},mayLookup(s){if(!w.isDir(s.mode))return 54;var a=w.nodePermissions(s,"x");return a||(s.node_ops.lookup?0:2)},mayCreate(s,a){if(!w.isDir(s.mode))return 54;try{var h=w.lookupNode(s,a);return 20}catch{}return w.nodePermissions(s,"wx")},mayDelete(s,a,h){var f;try{f=w.lookupNode(s,a)}catch(S){return S.errno}var g=w.nodePermissions(s,"wx");if(g)return g;if(h){if(!w.isDir(f.mode))return 54;if(w.isRoot(f)||w.getPath(f)===w.cwd())return 10}else if(w.isDir(f.mode))return 31;return 0},mayOpen(s,a){return s?w.isLink(s.mode)?32:w.isDir(s.mode)&&(w.flagsToPermissionString(a)!=="r"||a&576)?31:w.nodePermissions(s,w.flagsToPermissionString(a)):44},checkOpExists(s,a){if(!s)throw new w.ErrnoError(a);return s},MAX_OPEN_FDS:4096,nextfd(){for(var s=0;s<=w.MAX_OPEN_FDS;s++)if(!w.streams[s])return s;throw new w.ErrnoError(33)},getStreamChecked(s){var a=w.getStream(s);if(!a)throw new w.ErrnoError(8);return a},getStream:s=>w.streams[s],createStream(s,a=-1){return A(a>=-1),s=Object.assign(new w.FSStream,s),a==-1&&(a=w.nextfd()),s.fd=a,w.streams[a]=s,s},closeStream(s){w.streams[s]=null},dupStream(s,a=-1){var h=w.createStream(s,a);return h.stream_ops?.dup?.(h),h},doSetAttr(s,a,h){var f=s?.stream_ops.setattr,g=f?s:a;f??=a.node_ops.setattr,w.checkOpExists(f,63),f(g,h)},chrdev_stream_ops:{open(s){var a=w.getDevice(s.node.rdev);s.stream_ops=a.stream_ops,s.stream_ops.open?.(s)},llseek(){throw new w.ErrnoError(70)}},major:s=>s>>8,minor:s=>s&255,makedev:(s,a)=>s<<8|a,registerDevice(s,a){w.devices[s]={stream_ops:a}},getDevice:s=>w.devices[s],getMounts(s){for(var a=[],h=[s];h.length;){var f=h.pop();a.push(f),h.push(...f.mounts)}return a},syncfs(s,a){typeof s=="function"&&(a=s,s=!1),w.syncFSRequests++,w.syncFSRequests>1&&L(`warning: ${w.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var h=w.getMounts(w.root.mount),f=0;function g(T){return A(w.syncFSRequests>0),w.syncFSRequests--,a(T)}function S(T){if(T)return S.errored?void 0:(S.errored=!0,g(T));++f>=h.length&&g(null)}h.forEach(T=>{if(!T.type.syncfs)return S(null);T.type.syncfs(T,s,S)})},mount(s,a,h){if(typeof s=="string")throw s;var f=h==="/",g=!h,S;if(f&&w.root)throw new w.ErrnoError(10);if(!f&&!g){var T=w.lookupPath(h,{follow_mount:!1});if(h=T.path,S=T.node,w.isMountpoint(S))throw new w.ErrnoError(10);if(!w.isDir(S.mode))throw new w.ErrnoError(54)}var R={type:s,opts:a,mountpoint:h,mounts:[]},F=s.mount(R);return F.mount=R,R.root=F,f?w.root=F:S&&(S.mounted=R,S.mount&&S.mount.mounts.push(R)),F},unmount(s){var a=w.lookupPath(s,{follow_mount:!1});if(!w.isMountpoint(a.node))throw new w.ErrnoError(28);var h=a.node,f=h.mounted,g=w.getMounts(f);Object.keys(w.nameTable).forEach(T=>{for(var R=w.nameTable[T];R;){var F=R.name_next;g.includes(R.mount)&&w.destroyNode(R),R=F}}),h.mounted=null;var S=h.mount.mounts.indexOf(f);A(S!==-1),h.mount.mounts.splice(S,1)},lookup(s,a){return s.node_ops.lookup(s,a)},mknod(s,a,h){var f=w.lookupPath(s,{parent:!0}),g=f.node,S=Ct.basename(s);if(!S)throw new w.ErrnoError(28);if(S==="."||S==="..")throw new w.ErrnoError(20);var T=w.mayCreate(g,S);if(T)throw new w.ErrnoError(T);if(!g.node_ops.mknod)throw new w.ErrnoError(63);return g.node_ops.mknod(g,S,a,h)},statfs(s){return w.statfsNode(w.lookupPath(s,{follow:!0}).node)},statfsStream(s){return w.statfsNode(s.node)},statfsNode(s){var a={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:w.nextInode,ffree:w.nextInode-1,fsid:42,flags:2,namelen:255};return s.node_ops.statfs&&Object.assign(a,s.node_ops.statfs(s.mount.opts.root)),a},create(s,a=438){return a&=4095,a|=32768,w.mknod(s,a,0)},mkdir(s,a=511){return a&=1023,a|=16384,w.mknod(s,a,0)},mkdirTree(s,a){var h=s.split("/"),f="";for(var g of h)if(g){(f||Ct.isAbs(s))&&(f+="/"),f+=g;try{w.mkdir(f,a)}catch(S){if(S.errno!=20)throw S}}},mkdev(s,a,h){return typeof h>"u"&&(h=a,a=438),a|=8192,w.mknod(s,a,h)},symlink(s,a){if(!er.resolve(s))throw new w.ErrnoError(44);var h=w.lookupPath(a,{parent:!0}),f=h.node;if(!f)throw new w.ErrnoError(44);var g=Ct.basename(a),S=w.mayCreate(f,g);if(S)throw new w.ErrnoError(S);if(!f.node_ops.symlink)throw new w.ErrnoError(63);return f.node_ops.symlink(f,g,s)},rename(s,a){var h=Ct.dirname(s),f=Ct.dirname(a),g=Ct.basename(s),S=Ct.basename(a),T,R,F;if(T=w.lookupPath(s,{parent:!0}),R=T.node,T=w.lookupPath(a,{parent:!0}),F=T.node,!R||!F)throw new w.ErrnoError(44);if(R.mount!==F.mount)throw new w.ErrnoError(75);var Y=w.lookupNode(R,g),Q=er.relative(s,f);if(Q.charAt(0)!==".")throw new w.ErrnoError(28);if(Q=er.relative(a,h),Q.charAt(0)!==".")throw new w.ErrnoError(55);var oe;try{oe=w.lookupNode(F,S)}catch{}if(Y!==oe){var de=w.isDir(Y.mode),fe=w.mayDelete(R,g,de);if(fe)throw new w.ErrnoError(fe);if(fe=oe?w.mayDelete(F,S,de):w.mayCreate(F,S),fe)throw new w.ErrnoError(fe);if(!R.node_ops.rename)throw new w.ErrnoError(63);if(w.isMountpoint(Y)||oe&&w.isMountpoint(oe))throw new w.ErrnoError(10);if(F!==R&&(fe=w.nodePermissions(R,"w"),fe))throw new w.ErrnoError(fe);w.hashRemoveNode(Y);try{R.node_ops.rename(Y,F,S),Y.parent=F}catch(Me){throw Me}finally{w.hashAddNode(Y)}}},rmdir(s){var a=w.lookupPath(s,{parent:!0}),h=a.node,f=Ct.basename(s),g=w.lookupNode(h,f),S=w.mayDelete(h,f,!0);if(S)throw new w.ErrnoError(S);if(!h.node_ops.rmdir)throw new w.ErrnoError(63);if(w.isMountpoint(g))throw new w.ErrnoError(10);h.node_ops.rmdir(h,f),w.destroyNode(g)},readdir(s){var a=w.lookupPath(s,{follow:!0}),h=a.node,f=w.checkOpExists(h.node_ops.readdir,54);return f(h)},unlink(s){var a=w.lookupPath(s,{parent:!0}),h=a.node;if(!h)throw new w.ErrnoError(44);var f=Ct.basename(s),g=w.lookupNode(h,f),S=w.mayDelete(h,f,!1);if(S)throw new w.ErrnoError(S);if(!h.node_ops.unlink)throw new w.ErrnoError(63);if(w.isMountpoint(g))throw new w.ErrnoError(10);h.node_ops.unlink(h,f),w.destroyNode(g)},readlink(s){var a=w.lookupPath(s),h=a.node;if(!h)throw new w.ErrnoError(44);if(!h.node_ops.readlink)throw new w.ErrnoError(28);return h.node_ops.readlink(h)},stat(s,a){var h=w.lookupPath(s,{follow:!a}),f=h.node,g=w.checkOpExists(f.node_ops.getattr,63);return g(f)},fstat(s){var a=w.getStreamChecked(s),h=a.node,f=a.stream_ops.getattr,g=f?a:h;return f??=h.node_ops.getattr,w.checkOpExists(f,63),f(g)},lstat(s){return w.stat(s,!0)},doChmod(s,a,h,f){w.doSetAttr(s,a,{mode:h&4095|a.mode&-4096,ctime:Date.now(),dontFollow:f})},chmod(s,a,h){var f;if(typeof s=="string"){var g=w.lookupPath(s,{follow:!h});f=g.node}else f=s;w.doChmod(null,f,a,h)},lchmod(s,a){w.chmod(s,a,!0)},fchmod(s,a){var h=w.getStreamChecked(s);w.doChmod(h,h.node,a,!1)},doChown(s,a,h){w.doSetAttr(s,a,{timestamp:Date.now(),dontFollow:h})},chown(s,a,h,f){var g;if(typeof s=="string"){var S=w.lookupPath(s,{follow:!f});g=S.node}else g=s;w.doChown(null,g,f)},lchown(s,a,h){w.chown(s,a,h,!0)},fchown(s,a,h){var f=w.getStreamChecked(s);w.doChown(f,f.node,!1)},doTruncate(s,a,h){if(w.isDir(a.mode))throw new w.ErrnoError(31);if(!w.isFile(a.mode))throw new w.ErrnoError(28);var f=w.nodePermissions(a,"w");if(f)throw new w.ErrnoError(f);w.doSetAttr(s,a,{size:h,timestamp:Date.now()})},truncate(s,a){if(a<0)throw new w.ErrnoError(28);var h;if(typeof s=="string"){var f=w.lookupPath(s,{follow:!0});h=f.node}else h=s;w.doTruncate(null,h,a)},ftruncate(s,a){var h=w.getStreamChecked(s);if(a<0||(h.flags&2097155)===0)throw new w.ErrnoError(28);w.doTruncate(h,h.node,a)},utime(s,a,h){var f=w.lookupPath(s,{follow:!0}),g=f.node,S=w.checkOpExists(g.node_ops.setattr,63);S(g,{atime:a,mtime:h})},open(s,a,h=438){if(s==="")throw new w.ErrnoError(44);a=typeof a=="string"?ft(a):a,a&64?h=h&4095|32768:h=0;var f,g;if(typeof s=="object")f=s;else{g=s.endsWith("/");var S=w.lookupPath(s,{follow:!(a&131072),noent_okay:!0});f=S.node,s=S.path}var T=!1;if(a&64)if(f){if(a&128)throw new w.ErrnoError(20)}else{if(g)throw new w.ErrnoError(31);f=w.mknod(s,h|511,0),T=!0}if(!f)throw new w.ErrnoError(44);if(w.isChrdev(f.mode)&&(a&=-513),a&65536&&!w.isDir(f.mode))throw new w.ErrnoError(54);if(!T){var R=w.mayOpen(f,a);if(R)throw new w.ErrnoError(R)}a&512&&!T&&w.truncate(f,0),a&=-131713;var F=w.createStream({node:f,path:w.getPath(f),flags:a,seekable:!0,position:0,stream_ops:f.stream_ops,ungotten:[],error:!1});return F.stream_ops.open&&F.stream_ops.open(F),T&&w.chmod(f,h&511),t.logReadFiles&&!(a&1)&&(s in w.readFiles||(w.readFiles[s]=1)),F},close(s){if(w.isClosed(s))throw new w.ErrnoError(8);s.getdents&&(s.getdents=null);try{s.stream_ops.close&&s.stream_ops.close(s)}catch(a){throw a}finally{w.closeStream(s.fd)}s.fd=null},isClosed(s){return s.fd===null},llseek(s,a,h){if(w.isClosed(s))throw new w.ErrnoError(8);if(!s.seekable||!s.stream_ops.llseek)throw new w.ErrnoError(70);if(h!=0&&h!=1&&h!=2)throw new w.ErrnoError(28);return s.position=s.stream_ops.llseek(s,a,h),s.ungotten=[],s.position},read(s,a,h,f,g){if(A(h>=0),f<0||g<0)throw new w.ErrnoError(28);if(w.isClosed(s))throw new w.ErrnoError(8);if((s.flags&2097155)===1)throw new w.ErrnoError(8);if(w.isDir(s.node.mode))throw new w.ErrnoError(31);if(!s.stream_ops.read)throw new w.ErrnoError(28);var S=typeof g<"u";if(!S)g=s.position;else if(!s.seekable)throw new w.ErrnoError(70);var T=s.stream_ops.read(s,a,h,f,g);return S||(s.position+=T),T},write(s,a,h,f,g,S){if(A(h>=0),f<0||g<0)throw new w.ErrnoError(28);if(w.isClosed(s))throw new w.ErrnoError(8);if((s.flags&2097155)===0)throw new w.ErrnoError(8);if(w.isDir(s.node.mode))throw new w.ErrnoError(31);if(!s.stream_ops.write)throw new w.ErrnoError(28);s.seekable&&s.flags&1024&&w.llseek(s,0,2);var T=typeof g<"u";if(!T)g=s.position;else if(!s.seekable)throw new w.ErrnoError(70);var R=s.stream_ops.write(s,a,h,f,g,S);return T||(s.position+=R),R},mmap(s,a,h,f,g){if((f&2)!==0&&(g&2)===0&&(s.flags&2097155)!==2)throw new w.ErrnoError(2);if((s.flags&2097155)===1)throw new w.ErrnoError(2);if(!s.stream_ops.mmap)throw new w.ErrnoError(43);if(!a)throw new w.ErrnoError(28);return s.stream_ops.mmap(s,a,h,f,g)},msync(s,a,h,f,g){return A(h>=0),s.stream_ops.msync?s.stream_ops.msync(s,a,h,f,g):0},ioctl(s,a,h){if(!s.stream_ops.ioctl)throw new w.ErrnoError(59);return s.stream_ops.ioctl(s,a,h)},readFile(s,a={}){if(a.flags=a.flags||0,a.encoding=a.encoding||"binary",a.encoding!=="utf8"&&a.encoding!=="binary")throw new Error(`Invalid encoding type "${a.encoding}"`);var h=w.open(s,a.flags),f=w.stat(s),g=f.size,S=new Uint8Array(g);return w.read(h,S,0,g,0),a.encoding==="utf8"&&(S=xe(S)),w.close(h),S},writeFile(s,a,h={}){h.flags=h.flags||577;var f=w.open(s,h.flags,h.mode);if(typeof a=="string"&&(a=new Uint8Array(P(a,!0))),ArrayBuffer.isView(a))w.write(f,a,0,a.byteLength,void 0,h.canOwn);else throw new Error("Unsupported data type");w.close(f)},cwd:()=>w.currentPath,chdir(s){var a=w.lookupPath(s,{follow:!0});if(a.node===null)throw new w.ErrnoError(44);if(!w.isDir(a.node.mode))throw new w.ErrnoError(54);var h=w.nodePermissions(a.node,"x");if(h)throw new w.ErrnoError(h);w.currentPath=a.path},createDefaultDirectories(){w.mkdir("/tmp"),w.mkdir("/home"),w.mkdir("/home/web_user")},createDefaultDevices(){w.mkdir("/dev"),w.registerDevice(w.makedev(1,3),{read:()=>0,write:(f,g,S,T,R)=>T,llseek:()=>0}),w.mkdev("/dev/null",w.makedev(1,3)),re.register(w.makedev(5,0),re.default_tty_ops),re.register(w.makedev(6,0),re.default_tty1_ops),w.mkdev("/dev/tty",w.makedev(5,0)),w.mkdev("/dev/tty1",w.makedev(6,0));var s=new Uint8Array(1024),a=0,h=()=>(a===0&&(Xs(s),a=s.byteLength),s[--a]);w.createDevice("/dev","random",h),w.createDevice("/dev","urandom",h),w.mkdir("/dev/shm"),w.mkdir("/dev/shm/tmp")},createSpecialDirectories(){w.mkdir("/proc");var s=w.mkdir("/proc/self");w.mkdir("/proc/self/fd"),w.mount({mount(){var a=w.createNode(s,"fd",16895,73);return a.stream_ops={llseek:$.stream_ops.llseek},a.node_ops={lookup(h,f){var g=+f,S=w.getStreamChecked(g),T={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>S.path},id:g+1};return T.parent=T,T},readdir(){return Array.from(w.streams.entries()).filter(([h,f])=>f).map(([h,f])=>h.toString())}},a}},{},"/proc/self/fd")},createStandardStreams(s,a,h){s?w.createDevice("/dev","stdin",s):w.symlink("/dev/tty","/dev/stdin"),a?w.createDevice("/dev","stdout",null,a):w.symlink("/dev/tty","/dev/stdout"),h?w.createDevice("/dev","stderr",null,h):w.symlink("/dev/tty1","/dev/stderr");var f=w.open("/dev/stdin",0),g=w.open("/dev/stdout",1),S=w.open("/dev/stderr",1);A(f.fd===0,`invalid handle for stdin (${f.fd})`),A(g.fd===1,`invalid handle for stdout (${g.fd})`),A(S.fd===2,`invalid handle for stderr (${S.fd})`)},staticInit(){w.nameTable=new Array(4096),w.mount($,{},"/"),w.createDefaultDirectories(),w.createDefaultDevices(),w.createSpecialDirectories(),w.filesystems={MEMFS:$}},init(s,a,h){A(!w.initialized,"FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"),w.initialized=!0,s??=t.stdin,a??=t.stdout,h??=t.stderr,w.createStandardStreams(s,a,h)},quit(){w.initialized=!1,kc(0);for(var s of w.streams)s&&w.close(s)},findObject(s,a){var h=w.analyzePath(s,a);return h.exists?h.object:null},analyzePath(s,a){try{var h=w.lookupPath(s,{follow:!a});s=h.path}catch{}var f={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var h=w.lookupPath(s,{parent:!0});f.parentExists=!0,f.parentPath=h.path,f.parentObject=h.node,f.name=Ct.basename(s),h=w.lookupPath(s,{follow:!a}),f.exists=!0,f.path=h.path,f.object=h.node,f.name=h.node.name,f.isRoot=h.path==="/"}catch(g){f.error=g.errno}return f},createPath(s,a,h,f){s=typeof s=="string"?s:w.getPath(s);for(var g=a.split("/").reverse();g.length;){var S=g.pop();if(S){var T=Ct.join2(s,S);try{w.mkdir(T)}catch(R){if(R.errno!=20)throw R}s=T}}return T},createFile(s,a,h,f,g){var S=Ct.join2(typeof s=="string"?s:w.getPath(s),a),T=Xe(f,g);return w.create(S,T)},createDataFile(s,a,h,f,g,S){var T=a;s&&(s=typeof s=="string"?s:w.getPath(s),T=a?Ct.join2(s,a):s);var R=Xe(f,g),F=w.create(T,R);if(h){if(typeof h=="string"){for(var Y=new Array(h.length),Q=0,oe=h.length;Q<oe;++Q)Y[Q]=h.charCodeAt(Q);h=Y}w.chmod(F,R|146);var de=w.open(F,577);w.write(de,h,0,h.length,0,S),w.close(de),w.chmod(F,R)}},createDevice(s,a,h,f){var g=Ct.join2(typeof s=="string"?s:w.getPath(s),a),S=Xe(!!h,!!f);w.createDevice.major??=64;var T=w.makedev(w.createDevice.major++,0);return w.registerDevice(T,{open(R){R.seekable=!1},close(R){f?.buffer?.length&&f(10)},read(R,F,Y,Q,oe){for(var de=0,fe=0;fe<Q;fe++){var Me;try{Me=h()}catch{throw new w.ErrnoError(29)}if(Me===void 0&&de===0)throw new w.ErrnoError(6);if(Me==null)break;de++,F[Y+fe]=Me}return de&&(R.node.atime=Date.now()),de},write(R,F,Y,Q,oe){for(var de=0;de<Q;de++)try{f(F[Y+de])}catch{throw new w.ErrnoError(29)}return Q&&(R.node.mtime=R.node.ctime=Date.now()),de}}),w.mkdev(g,S,T)},forceLoadFile(s){if(s.isDevice||s.isFolder||s.link||s.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{s.contents=E(s.url),s.usedBytes=s.contents.length}catch{throw new w.ErrnoError(29)}},createLazyFile(s,a,h,f,g){class S{lengthKnown=!1;chunks=[];get(fe){if(!(fe>this.length-1||fe<0)){var Me=fe%this.chunkSize,Ze=fe/this.chunkSize|0;return this.getter(Ze)[Me]}}setDataGetter(fe){this.getter=fe}cacheLength(){var fe=new XMLHttpRequest;if(fe.open("HEAD",h,!1),fe.send(null),!(fe.status>=200&&fe.status<300||fe.status===304))throw new Error("Couldn't load "+h+". Status: "+fe.status);var Me=Number(fe.getResponseHeader("Content-length")),Ze,lt=(Ze=fe.getResponseHeader("Accept-Ranges"))&&Ze==="bytes",at=(Ze=fe.getResponseHeader("Content-Encoding"))&&Ze==="gzip",Ot=1024*1024;lt||(Ot=Me);var yt=(Yt,yn)=>{if(Yt>yn)throw new Error("invalid range ("+Yt+", "+yn+") or no bytes requested!");if(yn>Me-1)throw new Error("only "+Me+" bytes available! programmer error!");var Pt=new XMLHttpRequest;if(Pt.open("GET",h,!1),Me!==Ot&&Pt.setRequestHeader("Range","bytes="+Yt+"-"+yn),Pt.responseType="arraybuffer",Pt.overrideMimeType&&Pt.overrideMimeType("text/plain; charset=x-user-defined"),Pt.send(null),!(Pt.status>=200&&Pt.status<300||Pt.status===304))throw new Error("Couldn't load "+h+". Status: "+Pt.status);return Pt.response!==void 0?new Uint8Array(Pt.response||[]):P(Pt.responseText||"",!0)},pn=this;pn.setDataGetter(Yt=>{var yn=Yt*Ot,Pt=(Yt+1)*Ot-1;if(Pt=Math.min(Pt,Me-1),typeof pn.chunks[Yt]>"u"&&(pn.chunks[Yt]=yt(yn,Pt)),typeof pn.chunks[Yt]>"u")throw new Error("doXHR failed!");return pn.chunks[Yt]}),(at||!Me)&&(Ot=Me=1,Me=this.getter(0).length,Ot=Me,B("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=Me,this._chunkSize=Ot,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!r)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var T=new S,R={isDevice:!1,contents:T}}else var R={isDevice:!1,url:h};var F=w.createFile(s,a,R,f,g);R.contents?F.contents=R.contents:R.url&&(F.contents=null,F.url=R.url),Object.defineProperties(F,{usedBytes:{get:function(){return this.contents.length}}});var Y={},Q=Object.keys(F.stream_ops);Q.forEach(de=>{var fe=F.stream_ops[de];Y[de]=(...Me)=>(w.forceLoadFile(F),fe(...Me))});function oe(de,fe,Me,Ze,lt){var at=de.node.contents;if(lt>=at.length)return 0;var Ot=Math.min(at.length-lt,Ze);if(A(Ot>=0),at.slice)for(var yt=0;yt<Ot;yt++)fe[Me+yt]=at[lt+yt];else for(var yt=0;yt<Ot;yt++)fe[Me+yt]=at.get(lt+yt);return Ot}return Y.read=(de,fe,Me,Ze,lt)=>(w.forceLoadFile(F),oe(de,fe,Me,Ze,lt)),Y.mmap=(de,fe,Me,Ze,lt)=>{w.forceLoadFile(F);var at=te(fe);if(!at)throw new w.ErrnoError(48);return oe(de,Fe,at,fe,Me),{ptr:at,allocated:!0}},F.stream_ops=Y,F},absolutePath(){Te("FS.absolutePath has been removed; use PATH_FS.resolve instead")},createFolder(){Te("FS.createFolder has been removed; use FS.mkdir instead")},createLink(){Te("FS.createLink has been removed; use FS.symlink instead")},joinPath(){Te("FS.joinPath has been removed; use PATH.join instead")},mmapAlloc(){Te("FS.mmapAlloc has been replaced by the top level function mmapAlloc")},standardizePath(){Te("FS.standardizePath has been removed; use PATH.normalize instead")}},je={DEFAULT_POLLMASK:5,calculateAt(s,a,h){if(Ct.isAbs(a))return a;var f;if(s===-100)f=w.cwd();else{var g=je.getStreamFromFD(s);f=g.path}if(a.length==0){if(!h)throw new w.ErrnoError(44);return f}return f+"/"+a},writeStat(s,a){me[s>>2]=a.dev,me[s+4>>2]=a.mode,Ue[s+8>>2]=a.nlink,me[s+12>>2]=a.uid,me[s+16>>2]=a.gid,me[s+20>>2]=a.rdev,Ft[s+24>>3]=BigInt(a.size),me[s+32>>2]=4096,me[s+36>>2]=a.blocks;var h=a.atime.getTime(),f=a.mtime.getTime(),g=a.ctime.getTime();return Ft[s+40>>3]=BigInt(Math.floor(h/1e3)),Ue[s+48>>2]=h%1e3*1e3*1e3,Ft[s+56>>3]=BigInt(Math.floor(f/1e3)),Ue[s+64>>2]=f%1e3*1e3*1e3,Ft[s+72>>3]=BigInt(Math.floor(g/1e3)),Ue[s+80>>2]=g%1e3*1e3*1e3,Ft[s+88>>3]=BigInt(a.ino),0},writeStatFs(s,a){me[s+4>>2]=a.bsize,me[s+40>>2]=a.bsize,me[s+8>>2]=a.blocks,me[s+12>>2]=a.bfree,me[s+16>>2]=a.bavail,me[s+20>>2]=a.files,me[s+24>>2]=a.ffree,me[s+28>>2]=a.fsid,me[s+44>>2]=a.flags,me[s+36>>2]=a.namelen},doMsync(s,a,h,f,g){if(!w.isFile(a.node.mode))throw new w.ErrnoError(43);if(f&2)return 0;var S=ve.slice(s,s+h);w.msync(a,S,g,h,f)},getStreamFromFD(s){var a=w.getStreamChecked(s);return a},varargs:void 0,getStr(s){var a=Qe(s);return a}};function dn(s,a,h){try{var f=je.getStreamFromFD(s);if(A(!h),f.fd===a)return-28;if(a<0||a>=w.MAX_OPEN_FDS)return-8;var g=w.getStream(a);return g&&w.close(g),w.dupStream(f,a).fd}catch(S){if(typeof w>"u"||S.name!=="ErrnoError")throw S;return-S.errno}}var Ve=()=>{A(je.varargs!=null);var s=me[+je.varargs>>2];return je.varargs+=4,s},qt=Ve;function bt(s,a,h){je.varargs=h;try{var f=je.getStreamFromFD(s);switch(a){case 0:{var g=Ve();if(g<0)return-28;for(;w.streams[g];)g++;var S;return S=w.dupStream(f,g),S.fd}case 1:case 2:return 0;case 3:return f.flags;case 4:{var g=Ve();return f.flags|=g,0}case 12:{var g=qt(),T=0;return $e[g+T>>1]=2,0}case 13:case 14:return 0}return-28}catch(R){if(typeof w>"u"||R.name!=="ErrnoError")throw R;return-R.errno}}function Ui(s,a){try{return je.writeStat(a,w.fstat(s))}catch(h){if(typeof w>"u"||h.name!=="ErrnoError")throw h;return-h.errno}}function fn(s,a,h){je.varargs=h;try{var f=je.getStreamFromFD(s);switch(a){case 21509:return f.tty?0:-59;case 21505:{if(!f.tty)return-59;if(f.tty.ops.ioctl_tcgets){var g=f.tty.ops.ioctl_tcgets(f),S=qt();me[S>>2]=g.c_iflag||0,me[S+4>>2]=g.c_oflag||0,me[S+8>>2]=g.c_cflag||0,me[S+12>>2]=g.c_lflag||0;for(var T=0;T<32;T++)Fe[S+T+17]=g.c_cc[T]||0;return 0}return 0}case 21510:case 21511:case 21512:return f.tty?0:-59;case 21506:case 21507:case 21508:{if(!f.tty)return-59;if(f.tty.ops.ioctl_tcsets){for(var S=qt(),R=me[S>>2],F=me[S+4>>2],Y=me[S+8>>2],Q=me[S+12>>2],oe=[],T=0;T<32;T++)oe.push(Fe[S+T+17]);return f.tty.ops.ioctl_tcsets(f.tty,a,{c_iflag:R,c_oflag:F,c_cflag:Y,c_lflag:Q,c_cc:oe})}return 0}case 21519:{if(!f.tty)return-59;var S=qt();return me[S>>2]=0,0}case 21520:return f.tty?-28:-59;case 21531:{var S=qt();return w.ioctl(f,a,S)}case 21523:{if(!f.tty)return-59;if(f.tty.ops.ioctl_tiocgwinsz){var de=f.tty.ops.ioctl_tiocgwinsz(f.tty),S=qt();$e[S>>1]=de[0],$e[S+2>>1]=de[1]}return 0}case 21524:return f.tty?0:-59;case 21515:return f.tty?0:-59;default:return-28}}catch(fe){if(typeof w>"u"||fe.name!=="ErrnoError")throw fe;return-fe.errno}}function jr(s,a){try{return s=je.getStr(s),je.writeStat(a,w.lstat(s))}catch(h){if(typeof w>"u"||h.name!=="ErrnoError")throw h;return-h.errno}}function yi(s,a,h,f){try{a=je.getStr(a);var g=f&256,S=f&4096;return f=f&-6401,A(!f,`unknown flags in __syscall_newfstatat: ${f}`),a=je.calculateAt(s,a,S),je.writeStat(h,g?w.lstat(a):w.stat(a))}catch(T){if(typeof w>"u"||T.name!=="ErrnoError")throw T;return-T.errno}}function Oi(s,a,h,f){je.varargs=f;try{a=je.getStr(a),a=je.calculateAt(s,a);var g=f?Ve():0;return w.open(a,h,g).fd}catch(S){if(typeof w>"u"||S.name!=="ErrnoError")throw S;return-S.errno}}function vt(s,a){try{return s=je.getStr(s),je.writeStat(a,w.stat(s))}catch(h){if(typeof w>"u"||h.name!=="ErrnoError")throw h;return-h.errno}}var jt=()=>Te("native code called abort()"),At=s=>{for(var a="";;){var h=ve[s++];if(!h)return a;a+=String.fromCharCode(h)}},Et={},kt={},An={},nr=class extends Error{constructor(a){super(a),this.name="BindingError"}},gt=s=>{throw new nr(s)};function mm(s,a,h={}){var f=a.name;if(s||gt(`type "${f}" must have a positive integer typeid pointer`),kt.hasOwnProperty(s)){if(h.ignoreDuplicateRegistrations)return;gt(`Cannot register type '${f}' twice`)}if(kt[s]=a,delete An[s],Et.hasOwnProperty(s)){var g=Et[s];delete Et[s],g.forEach(S=>S())}}function Yn(s,a,h={}){if(a.argPackAdvance===void 0)throw new TypeError("registerType registeredInstance requires argPackAdvance");return mm(s,a,h)}var Qu=(s,a,h)=>{switch(a){case 1:return h?f=>Fe[f]:f=>ve[f];case 2:return h?f=>$e[f>>1]:f=>xt[f>>1];case 4:return h?f=>me[f>>2]:f=>Ue[f>>2];case 8:return h?f=>Ft[f>>3]:f=>Ht[f>>3];default:throw new TypeError(`invalid integer width (${a}): ${s}`)}},Rr=s=>{if(s===null)return"null";var a=typeof s;return a==="object"||a==="array"||a==="function"?s.toString():""+s},ed=(s,a,h,f)=>{if(a<h||a>f)throw new TypeError(`Passing a number "${Rr(a)}" from JS side to C/C++ side to an argument of type "${s}", which is outside the valid range [${h}, ${f}]!`)},gm=(s,a,h,f,g)=>{a=At(a);let S=f===0n,T=R=>R;if(S){let R=h*8;T=F=>BigInt.asUintN(R,F),g=T(g)}Yn(s,{name:a,fromWireType:T,toWireType:(R,F)=>{if(typeof F=="number")F=BigInt(F);else if(typeof F!="bigint")throw new TypeError(`Cannot convert "${Rr(F)}" to ${this.name}`);return ed(a,F,f,g),F},argPackAdvance:xi,readValueFromPointer:Qu(a,h,!S),destructorFunction:null})},xi=8,_m=(s,a,h,f)=>{a=At(a),Yn(s,{name:a,fromWireType:function(g){return!!g},toWireType:function(g,S){return S?h:f},argPackAdvance:xi,readValueFromPointer:function(g){return this.fromWireType(ve[g])},destructorFunction:null})},vm=s=>({count:s.count,deleteScheduled:s.deleteScheduled,preservePointerOnDelete:s.preservePointerOnDelete,ptr:s.ptr,ptrType:s.ptrType,smartPtr:s.smartPtr,smartPtrType:s.smartPtrType}),Rc=s=>{function a(h){return h.$$.ptrType.registeredClass.name}gt(a(s)+" instance already deleted")},Cc=!1,td=s=>{},ym=s=>{s.smartPtr?s.smartPtrType.rawDestructor(s.smartPtr):s.ptrType.registeredClass.rawDestructor(s.ptr)},nd=s=>{s.count.value-=1;var a=s.count.value===0;a&&ym(s)},id=(s,a,h)=>{if(a===h)return s;if(h.baseClass===void 0)return null;var f=id(s,a,h.baseClass);return f===null?null:h.downcast(f)},rd={},xm={},Sm=(s,a)=>{for(a===void 0&&gt("ptr should not be undefined");s.baseClass;)a=s.upcast(a),s=s.baseClass;return a},Mm=(s,a)=>(a=Sm(s,a),xm[a]),bm=class extends Error{constructor(a){super(a),this.name="InternalError"}},aa=s=>{throw new bm(s)},la=(s,a)=>{(!a.ptrType||!a.ptr)&&aa("makeClassHandle requires ptr and ptrType");var h=!!a.smartPtrType,f=!!a.smartPtr;return h!==f&&aa("Both smartPtrType and smartPtr must be specified"),a.count={value:1},Ys(Object.create(s,{$$:{value:a,writable:!0}}))};function sd(s){var a=this.getPointee(s);if(!a)return this.destructor(s),null;var h=Mm(this.registeredClass,a);if(h!==void 0){if(h.$$.count.value===0)return h.$$.ptr=a,h.$$.smartPtr=s,h.clone();var f=h.clone();return this.destructor(s),f}function g(){return this.isSmartPointer?la(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:a,smartPtrType:this,smartPtr:s}):la(this.registeredClass.instancePrototype,{ptrType:this,ptr:s})}var S=this.registeredClass.getActualType(a),T=rd[S];if(!T)return g.call(this);var R;this.isConst?R=T.constPointerType:R=T.pointerType;var F=id(a,this.registeredClass,R.registeredClass);return F===null?g.call(this):this.isSmartPointer?la(R.registeredClass.instancePrototype,{ptrType:R,ptr:F,smartPtrType:this,smartPtr:s}):la(R.registeredClass.instancePrototype,{ptrType:R,ptr:F})}var Ys=s=>typeof FinalizationRegistry>"u"?(Ys=a=>a,s):(Cc=new FinalizationRegistry(a=>{console.warn(a.leakWarning),nd(a.$$)}),Ys=a=>{var h=a.$$,f=!!h.smartPtr;if(f){var g={$$:h},S=h.ptrType.registeredClass,T=new Error(`Embind found a leaked C++ instance ${S.name} <${ye(h.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);"captureStackTrace"in Error&&Error.captureStackTrace(T,sd),g.leakWarning=T.stack.replace(/^Error: /,""),Cc.register(a,g,a)}return a},td=a=>Cc.unregister(a),Ys(s)),ca=[],wm=()=>{for(;ca.length;){var s=ca.pop();s.$$.deleteScheduled=!1,s.delete()}},od,Em=()=>{let s=ha.prototype;Object.assign(s,{isAliasOf(h){if(!(this instanceof ha)||!(h instanceof ha))return!1;var f=this.$$.ptrType.registeredClass,g=this.$$.ptr;h.$$=h.$$;for(var S=h.$$.ptrType.registeredClass,T=h.$$.ptr;f.baseClass;)g=f.upcast(g),f=f.baseClass;for(;S.baseClass;)T=S.upcast(T),S=S.baseClass;return f===S&&g===T},clone(){if(this.$$.ptr||Rc(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var h=Ys(Object.create(Object.getPrototypeOf(this),{$$:{value:vm(this.$$)}}));return h.$$.count.value+=1,h.$$.deleteScheduled=!1,h},delete(){this.$$.ptr||Rc(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&gt("Object already scheduled for deletion"),td(this),nd(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||Rc(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&gt("Object already scheduled for deletion"),ca.push(this),ca.length===1&&od&&od(wm),this.$$.deleteScheduled=!0,this}});let a=Symbol.dispose;a&&(s[a]=s.delete)};function ha(){}var ua=(s,a)=>Object.defineProperty(a,"name",{value:s}),Pc=(s,a,h)=>{if(s[a].overloadTable===void 0){var f=s[a];s[a]=function(...g){return s[a].overloadTable.hasOwnProperty(g.length)||gt(`Function '${h}' called with an invalid number of arguments (${g.length}) - expects one of (${s[a].overloadTable})!`),s[a].overloadTable[g.length].apply(this,g)},s[a].overloadTable=[],s[a].overloadTable[f.argCount]=f}},Ic=(s,a,h)=>{t.hasOwnProperty(s)?((h===void 0||t[s].overloadTable!==void 0&&t[s].overloadTable[h]!==void 0)&&gt(`Cannot register public name '${s}' twice`),Pc(t,s,s),t[s].overloadTable.hasOwnProperty(h)&&gt(`Cannot register multiple overloads of a function with the same number of arguments (${h})!`),t[s].overloadTable[h]=a):(t[s]=a,t[s].argCount=h)},Tm=48,Am=57,Rm=s=>{A(typeof s=="string"),s=s.replace(/[^a-zA-Z0-9_]/g,"$");var a=s.charCodeAt(0);return a>=Tm&&a<=Am?`_${s}`:s};function Cm(s,a,h,f,g,S,T,R){this.name=s,this.constructor=a,this.instancePrototype=h,this.rawDestructor=f,this.baseClass=g,this.getActualType=S,this.upcast=T,this.downcast=R,this.pureVirtualFunctions=[]}var da=(s,a,h)=>{for(;a!==h;)a.upcast||gt(`Expected null or instance of ${h.name}, got an instance of ${a.name}`),s=a.upcast(s),a=a.baseClass;return s};function Pm(s,a){if(a===null)return this.isReference&&gt(`null is not a valid ${this.name}`),0;a.$$||gt(`Cannot pass "${Rr(a)}" as a ${this.name}`),a.$$.ptr||gt(`Cannot pass deleted object as a pointer of type ${this.name}`);var h=a.$$.ptrType.registeredClass,f=da(a.$$.ptr,h,this.registeredClass);return f}function Im(s,a){var h;if(a===null)return this.isReference&&gt(`null is not a valid ${this.name}`),this.isSmartPointer?(h=this.rawConstructor(),s!==null&&s.push(this.rawDestructor,h),h):0;(!a||!a.$$)&&gt(`Cannot pass "${Rr(a)}" as a ${this.name}`),a.$$.ptr||gt(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&a.$$.ptrType.isConst&&gt(`Cannot convert argument of type ${a.$$.smartPtrType?a.$$.smartPtrType.name:a.$$.ptrType.name} to parameter type ${this.name}`);var f=a.$$.ptrType.registeredClass;if(h=da(a.$$.ptr,f,this.registeredClass),this.isSmartPointer)switch(a.$$.smartPtr===void 0&&gt("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:a.$$.smartPtrType===this?h=a.$$.smartPtr:gt(`Cannot convert argument of type ${a.$$.smartPtrType?a.$$.smartPtrType.name:a.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:h=a.$$.smartPtr;break;case 2:if(a.$$.smartPtrType===this)h=a.$$.smartPtr;else{var g=a.clone();h=this.rawShare(h,Qt.toHandle(()=>g.delete())),s!==null&&s.push(this.rawDestructor,h)}break;default:gt("Unsupporting sharing policy")}return h}function Lm(s,a){if(a===null)return this.isReference&&gt(`null is not a valid ${this.name}`),0;a.$$||gt(`Cannot pass "${Rr(a)}" as a ${this.name}`),a.$$.ptr||gt(`Cannot pass deleted object as a pointer of type ${this.name}`),a.$$.ptrType.isConst&&gt(`Cannot convert argument of type ${a.$$.ptrType.name} to parameter type ${this.name}`);var h=a.$$.ptrType.registeredClass,f=da(a.$$.ptr,h,this.registeredClass);return f}function fa(s){return this.fromWireType(Ue[s>>2])}var Dm=()=>{Object.assign(pa.prototype,{getPointee(s){return this.rawGetPointee&&(s=this.rawGetPointee(s)),s},destructor(s){this.rawDestructor?.(s)},argPackAdvance:xi,readValueFromPointer:fa,fromWireType:sd})};function pa(s,a,h,f,g,S,T,R,F,Y,Q){this.name=s,this.registeredClass=a,this.isReference=h,this.isConst=f,this.isSmartPointer=g,this.pointeeType=S,this.sharingPolicy=T,this.rawGetPointee=R,this.rawConstructor=F,this.rawShare=Y,this.rawDestructor=Q,!g&&a.baseClass===void 0?f?(this.toWireType=Pm,this.destructorFunction=null):(this.toWireType=Lm,this.destructorFunction=null):this.toWireType=Im}var ad=(s,a,h)=>{t.hasOwnProperty(s)||aa("Replacing nonexistent public symbol"),t[s].overloadTable!==void 0&&h!==void 0?t[s].overloadTable[h]=a:(t[s]=a,t[s].argCount=h)},ld=[],ma,Ee=s=>{var a=ld[s];return a||(ld[s]=a=ma.get(s)),A(ma.get(s)==a,"JavaScript-side Wasm function table mirror is out of date!"),a},Si=(s,a,h=!1)=>{A(!h,"Async bindings are only supported with JSPI."),s=At(s);function f(){var S=Ee(a);return S}var g=f();return typeof g!="function"&&gt(`unknown function pointer with signature ${s}: ${a}`),g};class Nm extends Error{}var cd=s=>{var a=Ad(s),h=At(a);return si(a),h},Cr=(s,a)=>{var h=[],f={};function g(S){if(!f[S]&&!kt[S]){if(An[S]){An[S].forEach(g);return}h.push(S),f[S]=!0}}throw a.forEach(g),new Nm(`${s}: `+h.map(cd).join([", "]))},ri=(s,a,h)=>{s.forEach(R=>An[R]=a);function f(R){var F=h(R);F.length!==s.length&&aa("Mismatched type converter count");for(var Y=0;Y<s.length;++Y)Yn(s[Y],F[Y])}var g=new Array(a.length),S=[],T=0;a.forEach((R,F)=>{kt.hasOwnProperty(R)?g[F]=kt[R]:(S.push(R),Et.hasOwnProperty(R)||(Et[R]=[]),Et[R].push(()=>{g[F]=kt[R],++T,T===S.length&&f(g)}))}),S.length===0&&f(g)},Fm=(s,a,h,f,g,S,T,R,F,Y,Q,oe,de)=>{Q=At(Q),S=Si(g,S),R&&=Si(T,R),Y&&=Si(F,Y),de=Si(oe,de);var fe=Rm(Q);Ic(fe,function(){Cr(`Cannot construct ${Q} due to unbound types`,[f])}),ri([s,a,h],f?[f]:[],Me=>{Me=Me[0];var Ze,lt;f?(Ze=Me.registeredClass,lt=Ze.instancePrototype):lt=ha.prototype;var at=ua(Q,function(...Pt){if(Object.getPrototypeOf(this)!==Ot)throw new nr(`Use 'new' to construct ${Q}`);if(yt.constructor_body===void 0)throw new nr(`${Q} has no accessible constructor`);var bi=yt.constructor_body[Pt.length];if(bi===void 0)throw new nr(`Tried to invoke ctor of ${Q} with invalid number of parameters (${Pt.length}) - expected (${Object.keys(yt.constructor_body).toString()}) parameters instead!`);return bi.apply(this,Pt)}),Ot=Object.create(lt,{constructor:{value:at}});at.prototype=Ot;var yt=new Cm(Q,at,Ot,de,Ze,S,R,Y);yt.baseClass&&(yt.baseClass.__derivedClasses??=[],yt.baseClass.__derivedClasses.push(yt));var pn=new pa(Q,yt,!0,!1,!1),Yt=new pa(Q+"*",yt,!1,!1,!1),yn=new pa(Q+" const*",yt,!1,!0,!1);return rd[s]={pointerType:Yt,constPointerType:yn},ad(fe,at),[pn,Yt,yn]})},Lc=s=>{for(;s.length;){var a=s.pop(),h=s.pop();h(a)}};function hd(s){for(var a=1;a<s.length;++a)if(s[a]!==null&&s[a].destructorFunction===void 0)return!0;return!1}function Um(s,a,h,f,g){if(s<a||s>h){var S=a==h?a:`${a} to ${h}`;g(`function ${f} called with ${s} arguments, expected ${S}`)}}function Om(s,a,h,f){var g=hd(s),S=s.length-2,T=[],R=["fn"];a&&R.push("thisWired");for(var F=0;F<S;++F)T.push(`arg${F}`),R.push(`arg${F}Wired`);T=T.join(","),R=R.join(",");var Y=`return function (${T}) {
`;Y+=`checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`,g&&(Y+=`var destructors = [];
`);var Q=g?"destructors":"null",oe=["humanName","throwBindingError","invoker","fn","runDestructors","retType","classParam"];a&&(Y+=`var thisWired = classParam['toWireType'](${Q}, this);
`);for(var F=0;F<S;++F)Y+=`var arg${F}Wired = argType${F}['toWireType'](${Q}, arg${F});
`,oe.push(`argType${F}`);if(Y+=(h||f?"var rv = ":"")+`invoker(${R});
`,g)Y+=`runDestructors(destructors);
`;else for(var F=a?1:2;F<s.length;++F){var de=F===1?"thisWired":"arg"+(F-2)+"Wired";s[F].destructorFunction!==null&&(Y+=`${de}_dtor(${de});
`,oe.push(`${de}_dtor`))}return h&&(Y+=`var ret = retType['fromWireType'](rv);
return ret;
`),Y+=`}
`,oe.push("checkArgCount","minArgs","maxArgs"),Y=`if (arguments.length !== ${oe.length}){ throw new Error(humanName + "Expected ${oe.length} closure arguments " + arguments.length + " given."); }
${Y}`,[oe,Y]}function Bm(s){for(var a=s.length-2,h=s.length-1;h>=2&&s[h].optional;--h)a--;return a}function ga(s,a,h,f,g,S){var T=a.length;T<2&&gt("argTypes array size mismatch! Must at least get return value and 'this' types!"),A(!S,"Async bindings are only supported with JSPI.");for(var R=a[1]!==null&&h!==null,F=hd(a),Y=a[0].name!=="void",Q=T-2,oe=Bm(a),de=[s,gt,f,g,Lc,a[0],a[1]],fe=0;fe<T-2;++fe)de.push(a[fe+2]);if(!F)for(var fe=R?1:2;fe<a.length;++fe)a[fe].destructorFunction!==null&&de.push(a[fe].destructorFunction);de.push(Um,oe,Q);let[Me,Ze]=Om(a,R,Y,S);var lt=new Function(...Me,Ze)(...de);return ua(s,lt)}var _a=(s,a)=>{for(var h=[],f=0;f<s;f++)h.push(Ue[a+f*4>>2]);return h},Dc=s=>{s=s.trim();let a=s.indexOf("(");return a===-1?s:(A(s.endsWith(")"),"Parentheses for argument names should match."),s.slice(0,a))},km=(s,a,h,f,g,S,T,R,F)=>{var Y=_a(h,f);a=At(a),a=Dc(a),S=Si(g,S,R),ri([],[s],Q=>{Q=Q[0];var oe=`${Q.name}.${a}`;function de(){Cr(`Cannot call ${oe} due to unbound types`,Y)}a.startsWith("@@")&&(a=Symbol[a.substring(2)]);var fe=Q.registeredClass.constructor;return fe[a]===void 0?(de.argCount=h-1,fe[a]=de):(Pc(fe,a,oe),fe[a].overloadTable[h-1]=de),ri([],Y,Me=>{var Ze=[Me[0],null].concat(Me.slice(1)),lt=ga(oe,Ze,null,S,T,R);if(fe[a].overloadTable===void 0?(lt.argCount=h-1,fe[a]=lt):fe[a].overloadTable[h-1]=lt,Q.registeredClass.__derivedClasses)for(let at of Q.registeredClass.__derivedClasses)at.constructor.hasOwnProperty(a)||(at.constructor[a]=lt);return[]}),[]})},zm=(s,a,h,f,g,S)=>{A(a>0);var T=_a(a,h);g=Si(f,g),ri([],[s],R=>{R=R[0];var F=`constructor ${R.name}`;if(R.registeredClass.constructor_body===void 0&&(R.registeredClass.constructor_body=[]),R.registeredClass.constructor_body[a-1]!==void 0)throw new nr(`Cannot register multiple constructors with identical number of parameters (${a-1}) for class '${R.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return R.registeredClass.constructor_body[a-1]=()=>{Cr(`Cannot construct ${R.name} due to unbound types`,T)},ri([],T,Y=>(Y.splice(1,0,null),R.registeredClass.constructor_body[a-1]=ga(F,Y,null,g,S),[])),[]})},Vm=(s,a,h,f,g,S,T,R,F,Y)=>{var Q=_a(h,f);a=At(a),a=Dc(a),S=Si(g,S,F),ri([],[s],oe=>{oe=oe[0];var de=`${oe.name}.${a}`;a.startsWith("@@")&&(a=Symbol[a.substring(2)]),R&&oe.registeredClass.pureVirtualFunctions.push(a);function fe(){Cr(`Cannot call ${de} due to unbound types`,Q)}var Me=oe.registeredClass.instancePrototype,Ze=Me[a];return Ze===void 0||Ze.overloadTable===void 0&&Ze.className!==oe.name&&Ze.argCount===h-2?(fe.argCount=h-2,fe.className=oe.name,Me[a]=fe):(Pc(Me,a,de),Me[a].overloadTable[h-2]=fe),ri([],Q,lt=>{var at=ga(de,lt,oe,S,T,F);return Me[a].overloadTable===void 0?(at.argCount=h-2,Me[a]=at):Me[a].overloadTable[h-2]=at,[]}),[]})},ud=(s,a,h)=>(s instanceof Object||gt(`${h} with invalid "this": ${s}`),s instanceof a.registeredClass.constructor||gt(`${h} incompatible with "this" of type ${s.constructor.name}`),s.$$.ptr||gt(`cannot call emscripten binding method ${h} on deleted object`),da(s.$$.ptr,s.$$.ptrType.registeredClass,a.registeredClass)),Gm=(s,a,h,f,g,S,T,R,F,Y)=>{a=At(a),g=Si(f,g),ri([],[s],Q=>{Q=Q[0];var oe=`${Q.name}.${a}`,de={get(){Cr(`Cannot access ${oe} due to unbound types`,[h,T])},enumerable:!0,configurable:!0};return F?de.set=()=>Cr(`Cannot access ${oe} due to unbound types`,[h,T]):de.set=fe=>gt(oe+" is a read-only property"),Object.defineProperty(Q.registeredClass.instancePrototype,a,de),ri([],F?[h,T]:[h],fe=>{var Me=fe[0],Ze={get(){var at=ud(this,Q,oe+" getter");return Me.fromWireType(g(S,at))},enumerable:!0};if(F){F=Si(R,F);var lt=fe[1];Ze.set=function(at){var Ot=ud(this,Q,oe+" setter"),yt=[];F(Y,Ot,lt.toWireType(yt,at)),Lc(yt)}}return Object.defineProperty(Q.registeredClass.instancePrototype,a,Ze),[]}),[]})},Hm=(s,a,h)=>{s=At(s),ri([],[a],f=>(f=f[0],t[s]=f.fromWireType(h),[]))},dd=[],Mi=[0,1,,1,null,1,!0,1,!1,1],Nc=s=>{s>9&&--Mi[s+1]===0&&(A(Mi[s]!==void 0,"Decref for unallocated handle."),Mi[s]=void 0,dd.push(s))},Qt={toValue:s=>(s||gt(`Cannot use deleted val. handle = ${s}`),A(s===2||Mi[s]!==void 0&&s%2===0,`invalid handle: ${s}`),Mi[s]),toHandle:s=>{switch(s){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let a=dd.pop()||Mi.length;return Mi[a]=s,Mi[a+1]=1,a}}}},fd={name:"emscripten::val",fromWireType:s=>{var a=Qt.toValue(s);return Nc(s),a},toWireType:(s,a)=>Qt.toHandle(a),argPackAdvance:xi,readValueFromPointer:fa,destructorFunction:null},pd=s=>Yn(s,fd),Wm=(s,a,h)=>{switch(a){case 1:return h?function(f){return this.fromWireType(Fe[f])}:function(f){return this.fromWireType(ve[f])};case 2:return h?function(f){return this.fromWireType($e[f>>1])}:function(f){return this.fromWireType(xt[f>>1])};case 4:return h?function(f){return this.fromWireType(me[f>>2])}:function(f){return this.fromWireType(Ue[f>>2])};default:throw new TypeError(`invalid integer width (${a}): ${s}`)}},Xm=(s,a,h,f)=>{a=At(a);function g(){}g.values={},Yn(s,{name:a,constructor:g,fromWireType:function(S){return this.constructor.values[S]},toWireType:(S,T)=>T.value,argPackAdvance:xi,readValueFromPointer:Wm(a,h,f),destructorFunction:null}),Ic(a,g)},Zs=(s,a)=>{var h=kt[s];return h===void 0&&gt(`${a} has unknown type ${cd(s)}`),h},$m=(s,a,h)=>{var f=Zs(s,"enum");a=At(a);var g=f.constructor,S=Object.create(f.constructor.prototype,{value:{value:h},constructor:{value:ua(`${f.name}_${a}`,function(){})}});g.values[h]=S,g[a]=S},qm=(s,a)=>{switch(a){case 4:return function(h){return this.fromWireType(Tt[h>>2])};case 8:return function(h){return this.fromWireType(ht[h>>3])};default:throw new TypeError(`invalid float width (${a}): ${s}`)}},Ym=(s,a,h)=>{a=At(a),Yn(s,{name:a,fromWireType:f=>f,toWireType:(f,g)=>{if(typeof g!="number"&&typeof g!="boolean")throw new TypeError(`Cannot convert ${Rr(g)} to ${this.name}`);return g},argPackAdvance:xi,readValueFromPointer:qm(a,h),destructorFunction:null})},Zm=(s,a,h,f,g,S,T,R)=>{var F=_a(a,h);s=At(s),s=Dc(s),g=Si(f,g,T),Ic(s,function(){Cr(`Cannot call ${s} due to unbound types`,F)},a-1),ri([],F,Y=>{var Q=[Y[0],null].concat(Y.slice(1));return ad(s,ga(s,Q,null,g,S,T),a-1),[]})},Jm=(s,a,h,f,g)=>{a=At(a);let S=f===0,T=F=>F;if(S){var R=32-8*h;T=F=>F<<R>>>R,g=T(g)}Yn(s,{name:a,fromWireType:T,toWireType:(F,Y)=>{if(typeof Y!="number"&&typeof Y!="boolean")throw new TypeError(`Cannot convert "${Rr(Y)}" to ${a}`);return ed(a,Y,f,g),Y},argPackAdvance:xi,readValueFromPointer:Qu(a,h,f!==0),destructorFunction:null})},Km=(s,a,h)=>{var f=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],g=f[a];function S(T){var R=Ue[T>>2],F=Ue[T+4>>2];return new g(Fe.buffer,F,R)}h=At(h),Yn(s,{name:h,fromWireType:S,argPackAdvance:xi,readValueFromPointer:S},{ignoreDuplicateRegistrations:!0})},jm=Object.assign({optional:!0},fd),Qm=(s,a)=>{Yn(s,jm)},Pr=(s,a,h)=>(A(typeof h=="number","stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),qs(s,ve,a,h)),eg=(s,a)=>{a=At(a);var h=!0;Yn(s,{name:a,fromWireType(f){var g=Ue[f>>2],S=f+4,T;if(h)for(var R=S,F=0;F<=g;++F){var Y=S+F;if(F==g||ve[Y]==0){var Q=Y-R,oe=Qe(R,Q);T===void 0?T=oe:(T+="\0",T+=oe),R=Y+1}}else{for(var de=new Array(g),F=0;F<g;++F)de[F]=String.fromCharCode(ve[S+F]);T=de.join("")}return si(f),T},toWireType(f,g){g instanceof ArrayBuffer&&(g=new Uint8Array(g));var S,T=typeof g=="string";T||ArrayBuffer.isView(g)&&g.BYTES_PER_ELEMENT==1||gt("Cannot pass non-string to std::string"),h&&T?S=tr(g):S=g.length;var R=Bc(4+S+1),F=R+4;if(Ue[R>>2]=S,T)if(h)Pr(g,F,S+1);else for(var Y=0;Y<S;++Y){var Q=g.charCodeAt(Y);Q>255&&(si(R),gt("String has UTF-16 code units that do not fit in 8 bits")),ve[F+Y]=Q}else ve.set(g,F);return f!==null&&f.push(si,R),R},argPackAdvance:xi,readValueFromPointer:fa,destructorFunction(f){si(f)}})},md=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,tg=(s,a)=>{A(s%2==0,"Pointer passed to UTF16ToString must be aligned to two bytes!");for(var h=s>>1,f=h+a/2,g=h;!(g>=f)&&xt[g];)++g;if(g-h>16&&md)return md.decode(xt.subarray(h,g));for(var S="",T=h;!(T>=f);++T){var R=xt[T];if(R==0)break;S+=String.fromCharCode(R)}return S},ng=(s,a,h)=>{if(A(a%2==0,"Pointer passed to stringToUTF16 must be aligned to two bytes!"),A(typeof h=="number","stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),h??=2147483647,h<2)return 0;h-=2;for(var f=a,g=h<s.length*2?h/2:s.length,S=0;S<g;++S){var T=s.charCodeAt(S);$e[a>>1]=T,a+=2}return $e[a>>1]=0,a-f},ig=s=>s.length*2,rg=(s,a)=>{A(s%4==0,"Pointer passed to UTF32ToString must be aligned to four bytes!");for(var h="",f=0;!(f>=a/4);f++){var g=me[s+f*4>>2];if(!g)break;h+=String.fromCodePoint(g)}return h},sg=(s,a,h)=>{if(A(a%4==0,"Pointer passed to stringToUTF32 must be aligned to four bytes!"),A(typeof h=="number","stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),h??=2147483647,h<4)return 0;for(var f=a,g=f+h-4,S=0;S<s.length;++S){var T=s.codePointAt(S);if(T>65535&&S++,me[a>>2]=T,a+=4,a+4>g)break}return me[a>>2]=0,a-f},og=s=>{for(var a=0,h=0;h<s.length;++h){var f=s.codePointAt(h);f>65535&&h++,a+=4}return a},ag=(s,a,h)=>{h=At(h);var f,g,S,T;a===2?(f=tg,g=ng,T=ig,S=R=>xt[R>>1]):a===4&&(f=rg,g=sg,T=og,S=R=>Ue[R>>2]),Yn(s,{name:h,fromWireType:R=>{for(var F=Ue[R>>2],Y,Q=R+4,oe=0;oe<=F;++oe){var de=R+4+oe*a;if(oe==F||S(de)==0){var fe=de-Q,Me=f(Q,fe);Y===void 0?Y=Me:(Y+="\0",Y+=Me),Q=de+a}}return si(R),Y},toWireType:(R,F)=>{typeof F!="string"&&gt(`Cannot pass non-string to C++ string type ${h}`);var Y=T(F),Q=Bc(4+Y+a);return Ue[Q>>2]=Y/a,g(F,Q+4,Y+a),R!==null&&R.push(si,Q),Q},argPackAdvance:xi,readValueFromPointer:fa,destructorFunction(R){si(R)}})},lg=(s,a)=>{pd(s)},cg=(s,a)=>{a=At(a),Yn(s,{isVoid:!0,name:a,argPackAdvance:0,fromWireType:()=>{},toWireType:(h,f)=>{}})},hg=()=>{throw new G},gd=(s,a,h)=>{var f=[],g=s.toWireType(f,h);return f.length&&(Ue[a>>2]=Qt.toHandle(f)),g},ug=(s,a,h)=>(s=Qt.toValue(s),a=Zs(a,"emval::as"),gd(a,h,s)),dg=(s,a)=>(s=Qt.toValue(s),a=Zs(a,"emval::as"),a.toWireType(null,s)),va=[],fg=(s,a,h,f)=>(s=va[s],a=Qt.toValue(a),s(null,a,h,f)),pg={},Fc=s=>{var a=pg[s];return a===void 0?At(s):a},mg=(s,a,h,f,g)=>(s=va[s],a=Qt.toValue(a),h=Fc(h),s(a,a[h],f,g)),_d=()=>globalThis,gg=s=>s===0?Qt.toHandle(_d()):(s=Fc(s),Qt.toHandle(_d()[s])),_g=s=>{var a=va.length;return va.push(s),a},vg=(s,a)=>{for(var h=new Array(s),f=0;f<s;++f)h[f]=Zs(Ue[a+f*4>>2],`parameter ${f}`);return h},yg=(s,a,h)=>{var f=vg(s,a),g=f.shift();s--;var S=`return function (obj, func, destructorsRef, args) {
`,T=0,R=[];h===0&&R.push("obj");for(var F=["retType"],Y=[g],Q=0;Q<s;++Q)R.push(`arg${Q}`),F.push(`argType${Q}`),Y.push(f[Q]),S+=`  var arg${Q} = argType${Q}.readValueFromPointer(args${T?"+"+T:""});
`,T+=f[Q].argPackAdvance;var oe=h===1?"new func":"func.call";S+=`  var rv = ${oe}(${R.join(", ")});
`,g.isVoid||(F.push("emval_returnValue"),Y.push(gd),S+=`  return emval_returnValue(retType, destructorsRef, rv);
`),S+=`};
`;var de=new Function(...F,S)(...Y),fe=`methodCaller<(${f.map(Me=>Me.name).join(", ")}) => ${g.name}>`;return _g(ua(fe,de))},xg=(s,a)=>(s=Qt.toValue(s),a=Qt.toValue(a),Qt.toHandle(s[a])),Sg=s=>{s>9&&(Mi[s+1]+=1)},Mg=s=>(s=Qt.toValue(s),typeof s=="number"),bg=s=>(s=Qt.toValue(s),typeof s=="string"),wg=()=>Qt.toHandle([]),Eg=s=>Qt.toHandle(Fc(s)),Tg=s=>{var a=Qt.toValue(s);Lc(a),Nc(s)},Ag=(s,a)=>{s=Zs(s,"_emval_take_value");var h=s.readValueFromPointer(a);return Qt.toHandle(h)},Rg=s=>{throw s=Qt.toValue(s),s},Cg=s=>s%4===0&&(s%100!==0||s%400===0),Pg=[0,31,60,91,121,152,182,213,244,274,305,335],Ig=[0,31,59,90,120,151,181,212,243,273,304,334],vd=s=>{var a=Cg(s.getFullYear()),h=a?Pg:Ig,f=h[s.getMonth()]+s.getDate()-1;return f},Lg=9007199254740992,Dg=-9007199254740992,Uc=s=>s<Dg||s>Lg?NaN:Number(s);function Ng(s,a){s=Uc(s);var h=new Date(s*1e3);me[a>>2]=h.getSeconds(),me[a+4>>2]=h.getMinutes(),me[a+8>>2]=h.getHours(),me[a+12>>2]=h.getDate(),me[a+16>>2]=h.getMonth(),me[a+20>>2]=h.getFullYear()-1900,me[a+24>>2]=h.getDay();var f=vd(h)|0;me[a+28>>2]=f,me[a+36>>2]=-(h.getTimezoneOffset()*60);var g=new Date(h.getFullYear(),0,1),S=new Date(h.getFullYear(),6,1).getTimezoneOffset(),T=g.getTimezoneOffset(),R=(S!=T&&h.getTimezoneOffset()==Math.min(T,S))|0;me[a+32>>2]=R}var Fg=function(s){var a=(()=>{var h=new Date(me[s+20>>2]+1900,me[s+16>>2],me[s+12>>2],me[s+8>>2],me[s+4>>2],me[s>>2],0),f=me[s+32>>2],g=h.getTimezoneOffset(),S=new Date(h.getFullYear(),0,1),T=new Date(h.getFullYear(),6,1).getTimezoneOffset(),R=S.getTimezoneOffset(),F=Math.min(R,T);if(f<0)me[s+32>>2]=+(T!=R&&F==g);else if(f>0!=(F==g)){var Y=Math.max(R,T),Q=f>0?F:Y;h.setTime(h.getTime()+(Q-g)*6e4)}me[s+24>>2]=h.getDay();var oe=vd(h)|0;me[s+28>>2]=oe,me[s>>2]=h.getSeconds(),me[s+4>>2]=h.getMinutes(),me[s+8>>2]=h.getHours(),me[s+12>>2]=h.getDate(),me[s+16>>2]=h.getMonth(),me[s+20>>2]=h.getYear();var de=h.getTime();return isNaN(de)?-1:de/1e3})();return BigInt(a)},Ug=(s,a,h,f)=>{var g=new Date().getFullYear(),S=new Date(g,0,1),T=new Date(g,6,1),R=S.getTimezoneOffset(),F=T.getTimezoneOffset(),Y=Math.max(R,F);Ue[s>>2]=Y*60,me[a>>2]=+(R!=F);var Q=fe=>{var Me=fe>=0?"-":"+",Ze=Math.abs(fe),lt=String(Math.floor(Ze/60)).padStart(2,"0"),at=String(Ze%60).padStart(2,"0");return`UTC${Me}${lt}${at}`},oe=Q(R),de=Q(F);A(oe),A(de),A(tr(oe)<=16,`timezone name truncated to fit in TZNAME_MAX (${oe})`),A(tr(de)<=16,`timezone name truncated to fit in TZNAME_MAX (${de})`),F<R?(Pr(oe,h,17),Pr(de,f,17)):(Pr(oe,f,17),Pr(de,h,17))},yd=()=>performance.now(),xd=()=>Date.now(),Og=1,Bg=s=>s>=0&&s<=3;function kg(s,a,h){if(a=Uc(a),!Bg(s))return 28;var f;if(s===0)f=xd();else if(Og)f=yd();else return 52;var g=Math.round(f*1e3*1e3);return Ft[h>>3]=BigInt(g),0}var ya=[],zg=(s,a)=>{A(Array.isArray(ya)),A(a%16==0),ya.length=0;for(var h;h=ve[s++];){var f=String.fromCharCode(h),g=["d","f","i","p"];g.push("j"),A(g.includes(f),`Invalid character ${h}("${f}") in readEmAsmArgs! Use only [${g}], and do not specify "v" for void return argument.`);var S=h!=105;S&=h!=112,a+=S&&a%8?4:0,ya.push(h==112?Ue[a>>2]:h==106?Ft[a>>3]:h==105?me[a>>2]:ht[a>>3]),a+=S?8:4}return ya},Vg=(s,a,h)=>{var f=zg(a,h);return A(Td.hasOwnProperty(s),`No EM_ASM constant found at address ${s}.  The loaded WebAssembly file is likely out of sync with the generated JavaScript.`),Td[s](...f)},Gg=(s,a,h)=>Vg(s,a,h),Sd=()=>2147483648,Hg=()=>Sd(),Wg=(s,a)=>(A(a,"alignment argument is required"),Math.ceil(s/a)*a),Xg=s=>{var a=Ae.buffer,h=(s-a.byteLength+65535)/65536|0;try{return Ae.grow(h),Bt(),1}catch(f){L(`growMemory: Attempted to grow heap from ${a.byteLength} bytes to ${s} bytes, but got error: ${f}`)}},$g=s=>{var a=ve.length;s>>>=0,A(s>a);var h=Sd();if(s>h)return L(`Cannot enlarge memory, requested ${s} bytes, but the limit is ${h} bytes!`),!1;for(var f=1;f<=4;f*=2){var g=a*(1+.2/f);g=Math.min(g,s+100663296);var S=Math.min(h,Wg(Math.max(s,g),65536)),T=Xg(S);if(T)return!0}return L(`Failed to grow the heap from ${a} bytes to ${S} bytes, not enough memory!`),!1},Oc={},qg=()=>d||"./this.program",Js=()=>{if(!Js.strings){var s=(typeof navigator=="object"&&navigator.language||"C").replace("-","_")+".UTF-8",a={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:s,_:qg()};for(var h in Oc)Oc[h]===void 0?delete a[h]:a[h]=Oc[h];var f=[];for(var h in a)f.push(`${h}=${a[h]}`);Js.strings=f}return Js.strings},Yg=(s,a)=>{var h=0,f=0;for(var g of Js()){var S=a+h;Ue[s+f>>2]=S,h+=Pr(g,S,1/0)+1,f+=4}return 0},Zg=(s,a)=>{var h=Js();Ue[s>>2]=h.length;var f=0;for(var g of h)f+=tr(g)+1;return Ue[a>>2]=f,0},Md=0,bd=()=>ce||Md>0,Jg=s=>{M=s,bd()||(t.onExit?.(s),I=!0),p(s,new Le(s))},Kg=(s,a)=>{if(M=s,vv(),bd()&&!a){var h=`program exited (with status: ${s}), but keepRuntimeAlive() is set (counter=${Md}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;Se?.(h),L(h)}Jg(s)},jg=Kg;function Qg(s){try{var a=je.getStreamFromFD(s);return w.close(a),0}catch(h){if(typeof w>"u"||h.name!=="ErrnoError")throw h;return h.errno}}var e_=(s,a,h,f)=>{for(var g=0,S=0;S<h;S++){var T=Ue[a>>2],R=Ue[a+4>>2];a+=8;var F=w.read(s,Fe,T,R,f);if(F<0)return-1;if(g+=F,F<R)break;typeof f<"u"&&(f+=F)}return g};function t_(s,a,h,f){try{var g=je.getStreamFromFD(s),S=e_(g,a,h);return Ue[f>>2]=S,0}catch(T){if(typeof w>"u"||T.name!=="ErrnoError")throw T;return T.errno}}function n_(s,a,h,f){a=Uc(a);try{if(isNaN(a))return 61;var g=je.getStreamFromFD(s);return w.llseek(g,a,h),Ft[f>>3]=BigInt(g.position),g.getdents&&a===0&&h===0&&(g.getdents=null),0}catch(S){if(typeof w>"u"||S.name!=="ErrnoError")throw S;return S.errno}}var i_=(s,a,h,f)=>{for(var g=0,S=0;S<h;S++){var T=Ue[a>>2],R=Ue[a+4>>2];a+=8;var F=w.write(s,Fe,T,R,f);if(F<0)return-1;if(g+=F,F<R)break;typeof f<"u"&&(f+=F)}return g};function r_(s,a,h,f){try{var g=je.getStreamFromFD(s),S=i_(g,a,h);return Ue[f>>2]=S,0}catch(T){if(typeof w>"u"||T.name!=="ErrnoError")throw T;return T.errno}}var s_=s=>s,o_=s=>{var a=t["_"+s];return A(a,"Cannot call unknown function "+s+", make sure it is exported"),a},a_=(s,a)=>{A(s.length>=0,"writeArrayToMemory array must have a length (should be an array or typed array)"),Fe.set(s,a)},xa=s=>Ld(s),l_=s=>{var a=tr(s)+1,h=xa(a);return Pr(s,h,a),h},wd=(s,a,h,f,g)=>{var S={string:Me=>{var Ze=0;return Me!=null&&Me!==0&&(Ze=l_(Me)),Ze},array:Me=>{var Ze=xa(Me.length);return a_(Me,Ze),Ze}};function T(Me){return a==="string"?Qe(Me):a==="boolean"?!!Me:Me}var R=o_(s),F=[],Y=0;if(A(a!=="array",'Return type should not be "array".'),f)for(var Q=0;Q<f.length;Q++){var oe=S[h[Q]];oe?(Y===0&&(Y=K()),F[Q]=oe(f[Q])):F[Q]=f[Q]}var de=R(...F);function fe(Me){return Y!==0&&Z(Y),T(Me)}return de=fe(de),de},c_=(s,a,h,f)=>(...g)=>wd(s,a,h,g,f),h_=(...s)=>w.createPath(...s),u_=(...s)=>w.unlink(...s),d_=(...s)=>w.createLazyFile(...s),f_=(...s)=>w.createDevice(...s),p_=s=>Sa(s),m_=s=>Vc(s),g_=s=>{var a=K(),h=xa(4),f=xa(4);Nd(s,h,f);var g=Ue[h>>2],S=Ue[f>>2],T=Qe(g);si(g);var R;return S&&(R=Qe(S),si(S)),Z(a),[T,R]},Ed=s=>g_(s);w.createPreloadedFile=et,w.staticInit(),Em(),Dm(),A(Mi.length===10),t.noExitRuntime&&(ce=t.noExitRuntime),t.preloadPlugins&&(Be=t.preloadPlugins),t.print&&(B=t.print),t.printErr&&(L=t.printErr),t.wasmBinary&&(U=t.wasmBinary),y_(),t.arguments&&(u=t.arguments),t.thisProgram&&(d=t.thisProgram),A(typeof t.memoryInitializerPrefixURL>"u","Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"),A(typeof t.pthreadMainPrefixURL>"u","Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"),A(typeof t.cdInitializerPrefixURL>"u","Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"),A(typeof t.filePackagePrefixURL>"u","Module.filePackagePrefixURL option was removed, use Module.locateFile instead"),A(typeof t.read>"u","Module.read option was removed"),A(typeof t.readAsync>"u","Module.readAsync option was removed (modify readAsync in JS)"),A(typeof t.readBinary>"u","Module.readBinary option was removed (modify readBinary in JS)"),A(typeof t.setWindowTitle>"u","Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"),A(typeof t.TOTAL_MEMORY>"u","Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"),A(typeof t.ENVIRONMENT>"u","Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"),A(typeof t.STACK_SIZE>"u","STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"),A(typeof t.wasmMemory>"u","Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"),A(typeof t.INITIAL_MEMORY>"u","Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"),t.addRunDependency=Ut,t.removeRunDependency=Dt,t.ccall=wd,t.cwrap=c_,t.FS_createPreloadedFile=et,t.FS_unlink=u_,t.FS_createPath=h_,t.FS_createDevice=f_,t.FS=w,t.FS_createDataFile=We,t.FS_createLazyFile=d_,t.MEMFS=$;var __=["writeI53ToI64","writeI53ToI64Clamped","writeI53ToI64Signaling","writeI53ToU64Clamped","writeI53ToU64Signaling","readI53FromI64","readI53FromU64","convertI32PairToI53","convertI32PairToI53Checked","convertU32PairToI53","getTempRet0","zeroMemory","withStackSave","inetPton4","inetNtop4","inetPton6","inetNtop6","readSockaddr","writeSockaddr","emscriptenLog","runMainThreadEmAsm","jstoi_q","autoResumeAudioContext","getDynCaller","dynCall","handleException","runtimeKeepalivePush","runtimeKeepalivePop","callUserCallback","maybeExit","asmjsMangle","HandleAllocator","getNativeTypeSize","addOnInit","addOnPostCtor","addOnPreMain","addOnExit","STACK_SIZE","STACK_ALIGN","POINTER_SIZE","ASSERTIONS","uleb128Encode","sigToWasmTypes","generateFuncType","convertJsFunctionToWasm","getEmptyTableSlot","updateTableMap","getFunctionAddress","addFunction","removeFunction","reallyNegative","unSign","strLen","reSign","formatString","intArrayToString","stringToAscii","stringToNewUTF8","registerKeyEventCallback","maybeCStringToJsString","findEventTarget","getBoundingClientRect","fillMouseEventData","registerMouseEventCallback","registerWheelEventCallback","registerUiEventCallback","registerFocusEventCallback","fillDeviceOrientationEventData","registerDeviceOrientationEventCallback","fillDeviceMotionEventData","registerDeviceMotionEventCallback","screenOrientation","fillOrientationChangeEventData","registerOrientationChangeEventCallback","fillFullscreenChangeEventData","registerFullscreenChangeEventCallback","JSEvents_requestFullscreen","JSEvents_resizeCanvasForFullscreen","registerRestoreOldStyle","hideEverythingExceptGivenElement","restoreHiddenElements","setLetterbox","softFullscreenResizeWebGLRenderTarget","doRequestFullscreen","fillPointerlockChangeEventData","registerPointerlockChangeEventCallback","registerPointerlockErrorEventCallback","requestPointerLock","fillVisibilityChangeEventData","registerVisibilityChangeEventCallback","registerTouchEventCallback","fillGamepadEventData","registerGamepadEventCallback","registerBeforeUnloadEventCallback","fillBatteryEventData","battery","registerBatteryEventCallback","setCanvasElementSize","getCanvasElementSize","jsStackTrace","getCallstack","convertPCtoSourceLocation","wasiRightsToMuslOFlags","wasiOFlagsToMuslOFlags","safeSetTimeout","setImmediateWrapped","safeRequestAnimationFrame","clearImmediateWrapped","registerPostMainLoop","registerPreMainLoop","getPromise","makePromise","idsToPromises","makePromiseCallback","Browser_asyncPrepareDataCounter","arraySum","addDays","getSocketFromFD","getSocketAddress","FS_mkdirTree","_setNetworkCallback","heapObjectForWebGLType","toTypedArrayIndex","webgl_enable_ANGLE_instanced_arrays","webgl_enable_OES_vertex_array_object","webgl_enable_WEBGL_draw_buffers","webgl_enable_WEBGL_multi_draw","webgl_enable_EXT_polygon_offset_clamp","webgl_enable_EXT_clip_control","webgl_enable_WEBGL_polygon_mode","emscriptenWebGLGet","computeUnpackAlignedImageSize","colorChannelsInGlTextureFormat","emscriptenWebGLGetTexPixelData","emscriptenWebGLGetUniform","webglGetUniformLocation","webglPrepareUniformLocationsBeforeFirstUse","webglGetLeftBracePos","emscriptenWebGLGetVertexAttrib","__glGetActiveAttribOrUniform","writeGLArray","registerWebGlEventCallback","runAndAbortIfError","ALLOC_NORMAL","ALLOC_STACK","allocate","writeStringToMemory","writeAsciiToMemory","demangle","stackTrace","getFunctionArgsName","createJsInvokerSignature","PureVirtualError","registerInheritedInstance","unregisterInheritedInstance","getInheritedInstanceCount","getLiveInheritedInstances","setDelayFunction","count_emval_handles"];__.forEach(Ge);var v_=["run","out","err","callMain","abort","wasmMemory","wasmExports","HEAPF32","HEAPF64","HEAP8","HEAPU8","HEAP16","HEAPU16","HEAP32","HEAPU32","HEAP64","HEAPU64","writeStackCookie","checkStackCookie","INT53_MAX","INT53_MIN","bigintToI53Checked","stackSave","stackRestore","stackAlloc","setTempRet0","ptrToString","exitJS","getHeapMax","growMemory","ENV","ERRNO_CODES","strError","DNS","Protocols","Sockets","timers","warnOnce","readEmAsmArgsArray","readEmAsmArgs","runEmAsmFunction","getExecutableName","keepRuntimeAlive","asyncLoad","alignMemory","mmapAlloc","wasmTable","getUniqueRunDependency","noExitRuntime","addOnPreRun","addOnPostRun","freeTableIndexes","functionsInTableMap","setValue","getValue","PATH","PATH_FS","UTF8Decoder","UTF8ArrayToString","UTF8ToString","stringToUTF8Array","stringToUTF8","lengthBytesUTF8","intArrayFromString","AsciiToString","UTF16Decoder","UTF16ToString","stringToUTF16","lengthBytesUTF16","UTF32ToString","stringToUTF32","lengthBytesUTF32","stringToUTF8OnStack","writeArrayToMemory","JSEvents","specialHTMLTargets","findCanvasEventTarget","currentFullscreenStrategy","restoreOldWindowedStyle","UNWIND_CACHE","ExitStatus","getEnvStrings","checkWasiClock","doReadv","doWritev","initRandomFill","randomFill","emSetImmediate","emClearImmediate_deps","emClearImmediate","promiseMap","uncaughtExceptionCount","exceptionLast","exceptionCaught","ExceptionInfo","findMatchingCatch","getExceptionMessageCommon","Browser","requestFullscreen","requestFullScreen","setCanvasSize","getUserMedia","createContext","getPreloadedImageData__data","wget","MONTH_DAYS_REGULAR","MONTH_DAYS_LEAP","MONTH_DAYS_REGULAR_CUMULATIVE","MONTH_DAYS_LEAP_CUMULATIVE","isLeapYear","ydayFromDate","SYSCALLS","preloadPlugins","FS_modeStringToFlags","FS_getMode","FS_stdin_getChar_buffer","FS_stdin_getChar","FS_readFile","FS_root","FS_mounts","FS_devices","FS_streams","FS_nextInode","FS_nameTable","FS_currentPath","FS_initialized","FS_ignorePermissions","FS_filesystems","FS_syncFSRequests","FS_readFiles","FS_lookupPath","FS_getPath","FS_hashName","FS_hashAddNode","FS_hashRemoveNode","FS_lookupNode","FS_createNode","FS_destroyNode","FS_isRoot","FS_isMountpoint","FS_isFile","FS_isDir","FS_isLink","FS_isChrdev","FS_isBlkdev","FS_isFIFO","FS_isSocket","FS_flagsToPermissionString","FS_nodePermissions","FS_mayLookup","FS_mayCreate","FS_mayDelete","FS_mayOpen","FS_checkOpExists","FS_nextfd","FS_getStreamChecked","FS_getStream","FS_createStream","FS_closeStream","FS_dupStream","FS_doSetAttr","FS_chrdev_stream_ops","FS_major","FS_minor","FS_makedev","FS_registerDevice","FS_getDevice","FS_getMounts","FS_syncfs","FS_mount","FS_unmount","FS_lookup","FS_mknod","FS_statfs","FS_statfsStream","FS_statfsNode","FS_create","FS_mkdir","FS_mkdev","FS_symlink","FS_rename","FS_rmdir","FS_readdir","FS_readlink","FS_stat","FS_fstat","FS_lstat","FS_doChmod","FS_chmod","FS_lchmod","FS_fchmod","FS_doChown","FS_chown","FS_lchown","FS_fchown","FS_doTruncate","FS_truncate","FS_ftruncate","FS_utime","FS_open","FS_close","FS_isClosed","FS_llseek","FS_read","FS_write","FS_mmap","FS_msync","FS_ioctl","FS_writeFile","FS_cwd","FS_chdir","FS_createDefaultDirectories","FS_createDefaultDevices","FS_createSpecialDirectories","FS_createStandardStreams","FS_staticInit","FS_init","FS_quit","FS_findObject","FS_analyzePath","FS_createFile","FS_forceLoadFile","FS_absolutePath","FS_createFolder","FS_createLink","FS_joinPath","FS_mmapAlloc","FS_standardizePath","TTY","PIPEFS","SOCKFS","tempFixedLengthArray","miniTempWebGLFloatBuffers","miniTempWebGLIntBuffers","GL","AL","GLUT","EGL","GLEW","IDBStore","SDL","SDL_gfx","allocateUTF8","allocateUTF8OnStack","print","printErr","jstoi_s","InternalError","BindingError","throwInternalError","throwBindingError","registeredTypes","awaitingDependencies","typeDependencies","tupleRegistrations","structRegistrations","sharedRegisterType","whenDependentTypesAreResolved","getTypeName","getFunctionName","heap32VectorToArray","requireRegisteredType","usesDestructorStack","checkArgCount","getRequiredArgCount","createJsInvoker","UnboundTypeError","GenericWireTypeSize","EmValType","EmValOptionalType","throwUnboundTypeError","ensureOverloadTable","exposePublicSymbol","replacePublicSymbol","createNamedFunction","embindRepr","registeredInstances","getBasestPointer","getInheritedInstance","registeredPointers","registerType","integerReadValueFromPointer","enumReadValueFromPointer","floatReadValueFromPointer","assertIntegerRange","readPointer","runDestructors","craftInvokerFunction","embind__requireFunction","genericPointerToWireType","constNoSmartPtrRawPointerToWireType","nonConstNoSmartPtrRawPointerToWireType","init_RegisteredPointer","RegisteredPointer","RegisteredPointer_fromWireType","runDestructor","releaseClassHandle","finalizationRegistry","detachFinalizer_deps","detachFinalizer","attachFinalizer","makeClassHandle","init_ClassHandle","ClassHandle","throwInstanceAlreadyDeleted","deletionQueue","flushPendingDeletes","delayFunction","RegisteredClass","shallowCopyInternalPointer","downcastPointer","upcastPointer","validateThis","char_0","char_9","makeLegalFunctionName","emval_freelist","emval_handles","emval_symbols","getStringOrSymbol","Emval","emval_get_global","emval_returnValue","emval_lookupTypes","emval_methodCallers","emval_addMethodCaller"];v_.forEach(ae),t.incrementExceptionRefcount=p_,t.decrementExceptionRefcount=m_,t.getExceptionMessage=Ed;function y_(){pe("fetchSettings")}var Td={704648:()=>{typeof t<"u"&&"mjDISABLESTRING mjENABLESTRING mjFRAMESTRING mjLABELSTRING mjRNDSTRING mjTIMERSTRING mjVISSTRING".split(" ").forEach(function(s){Object.defineProperty(t,s,{get:function(){return t["get_"+s]()},set:function(a){},enumerable:!0,configurable:!0})})}},Ad=J("___getTypeName"),Bc=J("_malloc"),x_=J("___cxa_free_exception"),kc=J("_fflush"),si=J("_free"),zc=J("_emscripten_stack_get_end"),S_=J("_emscripten_stack_get_base"),Rd=J("_strerror"),we=J("_setThrew"),Cd=J("__emscripten_tempret_set"),Pd=J("_emscripten_stack_init"),M_=J("_emscripten_stack_get_free"),Id=J("__emscripten_stack_restore"),Ld=J("__emscripten_stack_alloc"),Dd=J("_emscripten_stack_get_current"),Vc=J("___cxa_decrement_exception_refcount"),Sa=J("___cxa_increment_exception_refcount"),Nd=J("___get_exception_message"),Fd=J("___cxa_can_catch"),Ud=J("___cxa_get_exception_ptr");function b_(s){Ad=Mt("__getTypeName",1),Bc=Mt("malloc",1),x_=Mt("__cxa_free_exception",1),kc=Mt("fflush",1),si=Mt("free",1),zc=s.emscripten_stack_get_end,S_=s.emscripten_stack_get_base,Rd=Mt("strerror",1),we=Mt("setThrew",2),Cd=Mt("_emscripten_tempret_set",1),Pd=s.emscripten_stack_init,M_=s.emscripten_stack_get_free,Id=s._emscripten_stack_restore,Ld=s._emscripten_stack_alloc,Dd=s.emscripten_stack_get_current,Vc=Mt("__cxa_decrement_exception_refcount",1),Sa=Mt("__cxa_increment_exception_refcount",1),Nd=Mt("__get_exception_message",3),Fd=Mt("__cxa_can_catch",3),Ud=Mt("__cxa_get_exception_ptr",1)}var Od={__assert_fail:qe,__cxa_begin_catch:$t,__cxa_current_primary_exception:On,__cxa_end_catch:Gs,__cxa_find_matching_catch_2:Fi,__cxa_find_matching_catch_3:Hs,__cxa_find_matching_catch_4:ia,__cxa_rethrow:Ws,__cxa_rethrow_primary_exception:Kr,__cxa_throw:ra,__cxa_uncaught_exceptions:sa,__resumeException:Ar,__syscall_dup3:dn,__syscall_fcntl64:bt,__syscall_fstat64:Ui,__syscall_ioctl:fn,__syscall_lstat64:jr,__syscall_newfstatat:yi,__syscall_openat:Oi,__syscall_stat64:vt,_abort_js:jt,_embind_register_bigint:gm,_embind_register_bool:_m,_embind_register_class:Fm,_embind_register_class_class_function:km,_embind_register_class_constructor:zm,_embind_register_class_function:Vm,_embind_register_class_property:Gm,_embind_register_constant:Hm,_embind_register_emval:pd,_embind_register_enum:Xm,_embind_register_enum_value:$m,_embind_register_float:Ym,_embind_register_function:Zm,_embind_register_integer:Jm,_embind_register_memory_view:Km,_embind_register_optional:Qm,_embind_register_std_string:eg,_embind_register_std_wstring:ag,_embind_register_user_type:lg,_embind_register_void:cg,_emscripten_throw_longjmp:hg,_emval_as:ug,_emval_as_int64:dg,_emval_call:fg,_emval_call_method:mg,_emval_decref:Nc,_emval_get_global:gg,_emval_get_method_caller:yg,_emval_get_property:xg,_emval_incref:Sg,_emval_is_number:Mg,_emval_is_string:bg,_emval_new_array:wg,_emval_new_cstring:Eg,_emval_run_destructors:Tg,_emval_take_value:Ag,_emval_throw:Rg,_localtime_js:Ng,_mktime_js:Fg,_tzset_js:Ug,clock_time_get:kg,emscripten_asm_const_int:Gg,emscripten_date_now:xd,emscripten_get_heap_max:Hg,emscripten_get_now:yd,emscripten_resize_heap:$g,environ_get:Yg,environ_sizes_get:Zg,exit:jg,fd_close:Qg,fd_read:t_,fd_seek:n_,fd_write:r_,invoke_ddd:sv,invoke_dddi:m0,invoke_dddidi:g0,invoke_ddidi:p0,invoke_di:_0,invoke_didd:Z0,invoke_dii:s0,invoke_diii:B_,invoke_diiii:f0,invoke_diiiidd:u0,invoke_diiiidi:V_,invoke_diiiii:L_,invoke_diiiiii:q_,invoke_diiiiiii:v0,invoke_diiiiiiiii:X_,invoke_diiiiiiiiiiii:$_,invoke_fiii:pv,invoke_i:D_,invoke_id:L0,invoke_ii:T_,invoke_iid:C0,invoke_iidiii:n0,invoke_iidiiid:e0,invoke_iidiiiiidi:i0,invoke_iif:lv,invoke_iii:w_,invoke_iiid:r0,invoke_iiididdddddd:t0,invoke_iiidiiiiiiii:Q_,invoke_iiii:C_,invoke_iiiidddiiiii:x0,invoke_iiiii:O_,invoke_iiiiid:q0,invoke_iiiiii:O0,invoke_iiiiiii:I0,invoke_iiiiiiii:R0,invoke_iiiiiiiidd:W0,invoke_iiiiiiiii:h0,invoke_iiiiiiiiid:rv,invoke_iiiiiiiiii:F0,invoke_iiiiiiiiiidddiiiiiiiii:K_,invoke_iiiiiiiiiidddiiiiiiiiii:j_,invoke_iiiiiiiiiii:D0,invoke_iiiiiiiiiiii:mv,invoke_iiiiiiiiiiiii:fv,invoke_iiij:U0,invoke_iiji:N0,invoke_j:uv,invoke_ji:iv,invoke_jiiii:B0,invoke_jij:j0,invoke_v:R_,invoke_vi:A_,invoke_vid:P0,invoke_viddd:k0,invoke_vidddd:z0,invoke_vidi:d0,invoke_vidiii:Z_,invoke_vif:cv,invoke_vii:I_,invoke_viid:l0,invoke_viiddii:y0,invoke_viidi:a0,invoke_viidii:z_,invoke_viidiii:T0,invoke_viidiiid:w0,invoke_viidiiiii:J_,invoke_viidiiiiidi:A0,invoke_viidiiiiiiii:Y_,invoke_viii:E_,invoke_viiid:H_,invoke_viiidd:G0,invoke_viiidi:o0,invoke_viiididdddddd:E0,invoke_viiidiiiiiiii:b0,invoke_viiii:F_,invoke_viiiid:X0,invoke_viiiiddddii:$0,invoke_viiiidi:ov,invoke_viiiifi:av,invoke_viiiii:P_,invoke_viiiiid:G_,invoke_viiiiidd:Y0,invoke_viiiiii:N_,invoke_viiiiiii:k_,invoke_viiiiiiii:c0,invoke_viiiiiiiii:H0,invoke_viiiiiiiiii:J0,invoke_viiiiiiiiiidddiiiiiiiii:S0,invoke_viiiiiiiiiidddiiiiiiiiii:M0,invoke_viiiiiiiiiiid:W_,invoke_viiiiiiiiiiii:ev,invoke_viiiiiiiiiiiii:tv,invoke_viiiiiiiiiiiiii:Q0,invoke_viiiiiiiiiiiiiii:gv,invoke_viiiiiiiiiiiiiiiiii:nv,invoke_viiij:U_,invoke_viij:hv,invoke_viijii:dv,invoke_vij:K0,invoke_vijji:V0,llvm_eh_typeid_for:s_},Ir=await Re();function w_(s,a,h){var f=K();try{return Ee(s)(a,h)}catch(g){if(Z(f),!(g instanceof O))throw g;we(1,0)}}function E_(s,a,h,f){var g=K();try{Ee(s)(a,h,f)}catch(S){if(Z(g),!(S instanceof O))throw S;we(1,0)}}function T_(s,a){var h=K();try{return Ee(s)(a)}catch(f){if(Z(h),!(f instanceof O))throw f;we(1,0)}}function A_(s,a){var h=K();try{Ee(s)(a)}catch(f){if(Z(h),!(f instanceof O))throw f;we(1,0)}}function R_(s){var a=K();try{Ee(s)()}catch(h){if(Z(a),!(h instanceof O))throw h;we(1,0)}}function C_(s,a,h,f){var g=K();try{return Ee(s)(a,h,f)}catch(S){if(Z(g),!(S instanceof O))throw S;we(1,0)}}function P_(s,a,h,f,g,S){var T=K();try{Ee(s)(a,h,f,g,S)}catch(R){if(Z(T),!(R instanceof O))throw R;we(1,0)}}function I_(s,a,h){var f=K();try{Ee(s)(a,h)}catch(g){if(Z(f),!(g instanceof O))throw g;we(1,0)}}function L_(s,a,h,f,g,S){var T=K();try{return Ee(s)(a,h,f,g,S)}catch(R){if(Z(T),!(R instanceof O))throw R;we(1,0)}}function D_(s){var a=K();try{return Ee(s)()}catch(h){if(Z(a),!(h instanceof O))throw h;we(1,0)}}function N_(s,a,h,f,g,S,T){var R=K();try{Ee(s)(a,h,f,g,S,T)}catch(F){if(Z(R),!(F instanceof O))throw F;we(1,0)}}function F_(s,a,h,f,g){var S=K();try{Ee(s)(a,h,f,g)}catch(T){if(Z(S),!(T instanceof O))throw T;we(1,0)}}function U_(s,a,h,f,g){var S=K();try{Ee(s)(a,h,f,g)}catch(T){if(Z(S),!(T instanceof O))throw T;we(1,0)}}function O_(s,a,h,f,g){var S=K();try{return Ee(s)(a,h,f,g)}catch(T){if(Z(S),!(T instanceof O))throw T;we(1,0)}}function B_(s,a,h,f){var g=K();try{return Ee(s)(a,h,f)}catch(S){if(Z(g),!(S instanceof O))throw S;we(1,0)}}function k_(s,a,h,f,g,S,T,R){var F=K();try{Ee(s)(a,h,f,g,S,T,R)}catch(Y){if(Z(F),!(Y instanceof O))throw Y;we(1,0)}}function z_(s,a,h,f,g,S){var T=K();try{Ee(s)(a,h,f,g,S)}catch(R){if(Z(T),!(R instanceof O))throw R;we(1,0)}}function V_(s,a,h,f,g,S,T){var R=K();try{return Ee(s)(a,h,f,g,S,T)}catch(F){if(Z(R),!(F instanceof O))throw F;we(1,0)}}function G_(s,a,h,f,g,S,T){var R=K();try{Ee(s)(a,h,f,g,S,T)}catch(F){if(Z(R),!(F instanceof O))throw F;we(1,0)}}function H_(s,a,h,f,g){var S=K();try{Ee(s)(a,h,f,g)}catch(T){if(Z(S),!(T instanceof O))throw T;we(1,0)}}function W_(s,a,h,f,g,S,T,R,F,Y,Q,oe,de){var fe=K();try{Ee(s)(a,h,f,g,S,T,R,F,Y,Q,oe,de)}catch(Me){if(Z(fe),!(Me instanceof O))throw Me;we(1,0)}}function X_(s,a,h,f,g,S,T,R,F,Y){var Q=K();try{return Ee(s)(a,h,f,g,S,T,R,F,Y)}catch(oe){if(Z(Q),!(oe instanceof O))throw oe;we(1,0)}}function $_(s,a,h,f,g,S,T,R,F,Y,Q,oe,de){var fe=K();try{return Ee(s)(a,h,f,g,S,T,R,F,Y,Q,oe,de)}catch(Me){if(Z(fe),!(Me instanceof O))throw Me;we(1,0)}}function q_(s,a,h,f,g,S,T){var R=K();try{return Ee(s)(a,h,f,g,S,T)}catch(F){if(Z(R),!(F instanceof O))throw F;we(1,0)}}function Y_(s,a,h,f,g,S,T,R,F,Y,Q,oe){var de=K();try{Ee(s)(a,h,f,g,S,T,R,F,Y,Q,oe)}catch(fe){if(Z(de),!(fe instanceof O))throw fe;we(1,0)}}function Z_(s,a,h,f,g,S){var T=K();try{Ee(s)(a,h,f,g,S)}catch(R){if(Z(T),!(R instanceof O))throw R;we(1,0)}}function J_(s,a,h,f,g,S,T,R,F){var Y=K();try{Ee(s)(a,h,f,g,S,T,R,F)}catch(Q){if(Z(Y),!(Q instanceof O))throw Q;we(1,0)}}function K_(s,a,h,f,g,S,T,R,F,Y,Q,oe,de,fe,Me,Ze,lt,at,Ot,yt,pn,Yt){var yn=K();try{return Ee(s)(a,h,f,g,S,T,R,F,Y,Q,oe,de,fe,Me,Ze,lt,at,Ot,yt,pn,Yt)}catch(Pt){if(Z(yn),!(Pt instanceof O))throw Pt;we(1,0)}}function j_(s,a,h,f,g,S,T,R,F,Y,Q,oe,de,fe,Me,Ze,lt,at,Ot,yt,pn,Yt,yn){var Pt=K();try{return Ee(s)(a,h,f,g,S,T,R,F,Y,Q,oe,de,fe,Me,Ze,lt,at,Ot,yt,pn,Yt,yn)}catch(bi){if(Z(Pt),!(bi instanceof O))throw bi;we(1,0)}}function Q_(s,a,h,f,g,S,T,R,F,Y,Q,oe){var de=K();try{return Ee(s)(a,h,f,g,S,T,R,F,Y,Q,oe)}catch(fe){if(Z(de),!(fe instanceof O))throw fe;we(1,0)}}function e0(s,a,h,f,g,S,T){var R=K();try{return Ee(s)(a,h,f,g,S,T)}catch(F){if(Z(R),!(F instanceof O))throw F;we(1,0)}}function t0(s,a,h,f,g,S,T,R,F,Y,Q,oe){var de=K();try{return Ee(s)(a,h,f,g,S,T,R,F,Y,Q,oe)}catch(fe){if(Z(de),!(fe instanceof O))throw fe;we(1,0)}}function n0(s,a,h,f,g,S){var T=K();try{return Ee(s)(a,h,f,g,S)}catch(R){if(Z(T),!(R instanceof O))throw R;we(1,0)}}function i0(s,a,h,f,g,S,T,R,F,Y){var Q=K();try{return Ee(s)(a,h,f,g,S,T,R,F,Y)}catch(oe){if(Z(Q),!(oe instanceof O))throw oe;we(1,0)}}function r0(s,a,h,f){var g=K();try{return Ee(s)(a,h,f)}catch(S){if(Z(g),!(S instanceof O))throw S;we(1,0)}}function s0(s,a,h){var f=K();try{return Ee(s)(a,h)}catch(g){if(Z(f),!(g instanceof O))throw g;we(1,0)}}function o0(s,a,h,f,g,S){var T=K();try{Ee(s)(a,h,f,g,S)}catch(R){if(Z(T),!(R instanceof O))throw R;we(1,0)}}function a0(s,a,h,f,g){var S=K();try{Ee(s)(a,h,f,g)}catch(T){if(Z(S),!(T instanceof O))throw T;we(1,0)}}function l0(s,a,h,f){var g=K();try{Ee(s)(a,h,f)}catch(S){if(Z(g),!(S instanceof O))throw S;we(1,0)}}function c0(s,a,h,f,g,S,T,R,F){var Y=K();try{Ee(s)(a,h,f,g,S,T,R,F)}catch(Q){if(Z(Y),!(Q instanceof O))throw Q;we(1,0)}}function h0(s,a,h,f,g,S,T,R,F){var Y=K();try{return Ee(s)(a,h,f,g,S,T,R,F)}catch(Q){if(Z(Y),!(Q instanceof O))throw Q;we(1,0)}}function u0(s,a,h,f,g,S,T){var R=K();try{return Ee(s)(a,h,f,g,S,T)}catch(F){if(Z(R),!(F instanceof O))throw F;we(1,0)}}function d0(s,a,h,f){var g=K();try{Ee(s)(a,h,f)}catch(S){if(Z(g),!(S instanceof O))throw S;we(1,0)}}function f0(s,a,h,f,g){var S=K();try{return Ee(s)(a,h,f,g)}catch(T){if(Z(S),!(T instanceof O))throw T;we(1,0)}}function p0(s,a,h,f,g){var S=K();try{return Ee(s)(a,h,f,g)}catch(T){if(Z(S),!(T instanceof O))throw T;we(1,0)}}function m0(s,a,h,f){var g=K();try{return Ee(s)(a,h,f)}catch(S){if(Z(g),!(S instanceof O))throw S;we(1,0)}}function g0(s,a,h,f,g,S){var T=K();try{return Ee(s)(a,h,f,g,S)}catch(R){if(Z(T),!(R instanceof O))throw R;we(1,0)}}function _0(s,a){var h=K();try{return Ee(s)(a)}catch(f){if(Z(h),!(f instanceof O))throw f;we(1,0)}}function v0(s,a,h,f,g,S,T,R){var F=K();try{return Ee(s)(a,h,f,g,S,T,R)}catch(Y){if(Z(F),!(Y instanceof O))throw Y;we(1,0)}}function y0(s,a,h,f,g,S,T){var R=K();try{Ee(s)(a,h,f,g,S,T)}catch(F){if(Z(R),!(F instanceof O))throw F;we(1,0)}}function x0(s,a,h,f,g,S,T,R,F,Y,Q,oe){var de=K();try{return Ee(s)(a,h,f,g,S,T,R,F,Y,Q,oe)}catch(fe){if(Z(de),!(fe instanceof O))throw fe;we(1,0)}}function S0(s,a,h,f,g,S,T,R,F,Y,Q,oe,de,fe,Me,Ze,lt,at,Ot,yt,pn,Yt,yn){var Pt=K();try{Ee(s)(a,h,f,g,S,T,R,F,Y,Q,oe,de,fe,Me,Ze,lt,at,Ot,yt,pn,Yt,yn)}catch(bi){if(Z(Pt),!(bi instanceof O))throw bi;we(1,0)}}function M0(s,a,h,f,g,S,T,R,F,Y,Q,oe,de,fe,Me,Ze,lt,at,Ot,yt,pn,Yt,yn,Pt){var bi=K();try{Ee(s)(a,h,f,g,S,T,R,F,Y,Q,oe,de,fe,Me,Ze,lt,at,Ot,yt,pn,Yt,yn,Pt)}catch(kd){if(Z(bi),!(kd instanceof O))throw kd;we(1,0)}}function b0(s,a,h,f,g,S,T,R,F,Y,Q,oe,de){var fe=K();try{Ee(s)(a,h,f,g,S,T,R,F,Y,Q,oe,de)}catch(Me){if(Z(fe),!(Me instanceof O))throw Me;we(1,0)}}function w0(s,a,h,f,g,S,T,R){var F=K();try{Ee(s)(a,h,f,g,S,T,R)}catch(Y){if(Z(F),!(Y instanceof O))throw Y;we(1,0)}}function E0(s,a,h,f,g,S,T,R,F,Y,Q,oe,de){var fe=K();try{Ee(s)(a,h,f,g,S,T,R,F,Y,Q,oe,de)}catch(Me){if(Z(fe),!(Me instanceof O))throw Me;we(1,0)}}function T0(s,a,h,f,g,S,T){var R=K();try{Ee(s)(a,h,f,g,S,T)}catch(F){if(Z(R),!(F instanceof O))throw F;we(1,0)}}function A0(s,a,h,f,g,S,T,R,F,Y,Q){var oe=K();try{Ee(s)(a,h,f,g,S,T,R,F,Y,Q)}catch(de){if(Z(oe),!(de instanceof O))throw de;we(1,0)}}function R0(s,a,h,f,g,S,T,R){var F=K();try{return Ee(s)(a,h,f,g,S,T,R)}catch(Y){if(Z(F),!(Y instanceof O))throw Y;we(1,0)}}function C0(s,a,h){var f=K();try{return Ee(s)(a,h)}catch(g){if(Z(f),!(g instanceof O))throw g;we(1,0)}}function P0(s,a,h){var f=K();try{Ee(s)(a,h)}catch(g){if(Z(f),!(g instanceof O))throw g;we(1,0)}}function I0(s,a,h,f,g,S,T){var R=K();try{return Ee(s)(a,h,f,g,S,T)}catch(F){if(Z(R),!(F instanceof O))throw F;we(1,0)}}function L0(s,a){var h=K();try{return Ee(s)(a)}catch(f){if(Z(h),!(f instanceof O))throw f;we(1,0)}}function D0(s,a,h,f,g,S,T,R,F,Y,Q){var oe=K();try{return Ee(s)(a,h,f,g,S,T,R,F,Y,Q)}catch(de){if(Z(oe),!(de instanceof O))throw de;we(1,0)}}function N0(s,a,h,f){var g=K();try{return Ee(s)(a,h,f)}catch(S){if(Z(g),!(S instanceof O))throw S;we(1,0)}}function F0(s,a,h,f,g,S,T,R,F,Y){var Q=K();try{return Ee(s)(a,h,f,g,S,T,R,F,Y)}catch(oe){if(Z(Q),!(oe instanceof O))throw oe;we(1,0)}}function U0(s,a,h,f){var g=K();try{return Ee(s)(a,h,f)}catch(S){if(Z(g),!(S instanceof O))throw S;we(1,0)}}function O0(s,a,h,f,g,S){var T=K();try{return Ee(s)(a,h,f,g,S)}catch(R){if(Z(T),!(R instanceof O))throw R;we(1,0)}}function B0(s,a,h,f,g){var S=K();try{return Ee(s)(a,h,f,g)}catch(T){if(Z(S),!(T instanceof O))throw T;return we(1,0),0n}}function k0(s,a,h,f,g){var S=K();try{Ee(s)(a,h,f,g)}catch(T){if(Z(S),!(T instanceof O))throw T;we(1,0)}}function z0(s,a,h,f,g,S){var T=K();try{Ee(s)(a,h,f,g,S)}catch(R){if(Z(T),!(R instanceof O))throw R;we(1,0)}}function V0(s,a,h,f,g){var S=K();try{Ee(s)(a,h,f,g)}catch(T){if(Z(S),!(T instanceof O))throw T;we(1,0)}}function G0(s,a,h,f,g,S){var T=K();try{Ee(s)(a,h,f,g,S)}catch(R){if(Z(T),!(R instanceof O))throw R;we(1,0)}}function H0(s,a,h,f,g,S,T,R,F,Y){var Q=K();try{Ee(s)(a,h,f,g,S,T,R,F,Y)}catch(oe){if(Z(Q),!(oe instanceof O))throw oe;we(1,0)}}function W0(s,a,h,f,g,S,T,R,F,Y){var Q=K();try{return Ee(s)(a,h,f,g,S,T,R,F,Y)}catch(oe){if(Z(Q),!(oe instanceof O))throw oe;we(1,0)}}function X0(s,a,h,f,g,S){var T=K();try{Ee(s)(a,h,f,g,S)}catch(R){if(Z(T),!(R instanceof O))throw R;we(1,0)}}function $0(s,a,h,f,g,S,T,R,F,Y,Q){var oe=K();try{Ee(s)(a,h,f,g,S,T,R,F,Y,Q)}catch(de){if(Z(oe),!(de instanceof O))throw de;we(1,0)}}function q0(s,a,h,f,g,S){var T=K();try{return Ee(s)(a,h,f,g,S)}catch(R){if(Z(T),!(R instanceof O))throw R;we(1,0)}}function Y0(s,a,h,f,g,S,T,R){var F=K();try{Ee(s)(a,h,f,g,S,T,R)}catch(Y){if(Z(F),!(Y instanceof O))throw Y;we(1,0)}}function Z0(s,a,h,f){var g=K();try{return Ee(s)(a,h,f)}catch(S){if(Z(g),!(S instanceof O))throw S;we(1,0)}}function J0(s,a,h,f,g,S,T,R,F,Y,Q){var oe=K();try{Ee(s)(a,h,f,g,S,T,R,F,Y,Q)}catch(de){if(Z(oe),!(de instanceof O))throw de;we(1,0)}}function K0(s,a,h){var f=K();try{Ee(s)(a,h)}catch(g){if(Z(f),!(g instanceof O))throw g;we(1,0)}}function j0(s,a,h){var f=K();try{return Ee(s)(a,h)}catch(g){if(Z(f),!(g instanceof O))throw g;return we(1,0),0n}}function Q0(s,a,h,f,g,S,T,R,F,Y,Q,oe,de,fe,Me){var Ze=K();try{Ee(s)(a,h,f,g,S,T,R,F,Y,Q,oe,de,fe,Me)}catch(lt){if(Z(Ze),!(lt instanceof O))throw lt;we(1,0)}}function ev(s,a,h,f,g,S,T,R,F,Y,Q,oe,de){var fe=K();try{Ee(s)(a,h,f,g,S,T,R,F,Y,Q,oe,de)}catch(Me){if(Z(fe),!(Me instanceof O))throw Me;we(1,0)}}function tv(s,a,h,f,g,S,T,R,F,Y,Q,oe,de,fe){var Me=K();try{Ee(s)(a,h,f,g,S,T,R,F,Y,Q,oe,de,fe)}catch(Ze){if(Z(Me),!(Ze instanceof O))throw Ze;we(1,0)}}function nv(s,a,h,f,g,S,T,R,F,Y,Q,oe,de,fe,Me,Ze,lt,at,Ot){var yt=K();try{Ee(s)(a,h,f,g,S,T,R,F,Y,Q,oe,de,fe,Me,Ze,lt,at,Ot)}catch(pn){if(Z(yt),!(pn instanceof O))throw pn;we(1,0)}}function iv(s,a){var h=K();try{return Ee(s)(a)}catch(f){if(Z(h),!(f instanceof O))throw f;return we(1,0),0n}}function rv(s,a,h,f,g,S,T,R,F,Y){var Q=K();try{return Ee(s)(a,h,f,g,S,T,R,F,Y)}catch(oe){if(Z(Q),!(oe instanceof O))throw oe;we(1,0)}}function sv(s,a,h){var f=K();try{return Ee(s)(a,h)}catch(g){if(Z(f),!(g instanceof O))throw g;we(1,0)}}function ov(s,a,h,f,g,S,T){var R=K();try{Ee(s)(a,h,f,g,S,T)}catch(F){if(Z(R),!(F instanceof O))throw F;we(1,0)}}function av(s,a,h,f,g,S,T){var R=K();try{Ee(s)(a,h,f,g,S,T)}catch(F){if(Z(R),!(F instanceof O))throw F;we(1,0)}}function lv(s,a,h){var f=K();try{return Ee(s)(a,h)}catch(g){if(Z(f),!(g instanceof O))throw g;we(1,0)}}function cv(s,a,h){var f=K();try{Ee(s)(a,h)}catch(g){if(Z(f),!(g instanceof O))throw g;we(1,0)}}function hv(s,a,h,f){var g=K();try{Ee(s)(a,h,f)}catch(S){if(Z(g),!(S instanceof O))throw S;we(1,0)}}function uv(s){var a=K();try{return Ee(s)()}catch(h){if(Z(a),!(h instanceof O))throw h;return we(1,0),0n}}function dv(s,a,h,f,g,S){var T=K();try{Ee(s)(a,h,f,g,S)}catch(R){if(Z(T),!(R instanceof O))throw R;we(1,0)}}function fv(s,a,h,f,g,S,T,R,F,Y,Q,oe,de){var fe=K();try{return Ee(s)(a,h,f,g,S,T,R,F,Y,Q,oe,de)}catch(Me){if(Z(fe),!(Me instanceof O))throw Me;we(1,0)}}function pv(s,a,h,f){var g=K();try{return Ee(s)(a,h,f)}catch(S){if(Z(g),!(S instanceof O))throw S;we(1,0)}}function mv(s,a,h,f,g,S,T,R,F,Y,Q,oe){var de=K();try{return Ee(s)(a,h,f,g,S,T,R,F,Y,Q,oe)}catch(fe){if(Z(de),!(fe instanceof O))throw fe;we(1,0)}}function gv(s,a,h,f,g,S,T,R,F,Y,Q,oe,de,fe,Me,Ze){var lt=K();try{Ee(s)(a,h,f,g,S,T,R,F,Y,Q,oe,de,fe,Me,Ze)}catch(at){if(Z(lt),!(at instanceof O))throw at;we(1,0)}}var Bd;function _v(){Pd(),k()}function Gc(){if(Jt>0){un=Gc;return}if(_v(),Un(),Jt>0){un=Gc;return}function s(){A(!Bd),Bd=!0,t.calledRun=!0,!I&&(rn(),ee?.(t),t.onRuntimeInitialized?.(),le("onRuntimeInitialized"),A(!t._main,'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'),Tn())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),s()},1)):s(),X()}function vv(){var s=B,a=L,h=!1;B=L=f=>{h=!0};try{kc(0),["stdout","stderr"].forEach(f=>{var g=w.analyzePath("/dev/"+f);if(g){var S=g.object,T=S.rdev,R=re.ttys[T];R?.output?.length&&(h=!0)}})}catch{}B=s,L=a,h&&Ie("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.")}function yv(){if(t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();le("preInit")}yv(),Gc(),hn?e=t:e=new Promise((s,a)=>{ee=s,Se=a});for(let s of Object.keys(t))s in i||Object.defineProperty(i,s,{configurable:!0,get(){Te(`Access to module property ('${s}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`)}});return e}),Yp=Uw;var Yo=(i,e)=>Math.hypot(i[0]-e[0],i[1]-e[1]),gi=i=>i.reduce((e,t,n)=>n?e+Yo(i[n-1],t):0,0);function Lu(i,e){let t=gi(i);if(!t)return Array.from({length:e},()=>[...i[0]]);let n=[[...i[0]]],r=t/(e-1),o=0,l=1,c=i[0];for(;n.length<e-1&&l<i.length;){let u=Yo(c,i[l]);if(o+u>=r){let d=(r-o)/u;c=[c[0]+(i[l][0]-c[0])*d,c[1]+(i[l][1]-c[1])*d],n.push(c),o=0}else o+=u,c=i[l++]}for(;n.length<e;)n.push([...i[i.length-1]]);return n}function Ow(i){let e=0;for(let t=0;t<i.length;t++){let n=i[t],r=i[(t+1)%i.length];e+=n[0]*r[1]-r[0]*n[1]}return Math.abs(e/2)}function qo(i,e){let t=!1;for(let n=0,r=e.length-1;n<e.length;r=n++){let o=e[n],l=e[r];o[1]>i[1]!=l[1]>i[1]&&i[0]<(l[0]-o[0])*(i[1]-o[1])/(l[1]-o[1])+o[0]&&(t=!t)}return t}function Du(i,e){let t=[1e9,null];for(let n=0;n<e.length;n++){let r=e[n],o=e[(n+1)%e.length],l=o[0]-r[0],c=o[1]-r[1],u=Math.max(0,Math.min(1,((i[0]-r[0])*l+(i[1]-r[1])*c)/(l*l+c*c||1))),d=[r[0]+l*u,r[1]+c*u],p=Yo(i,d);p<t[0]&&(t=[p,d])}return t}function Nu(i){let e=i.map(m=>({...m,pts:m.pts.filter((v,x,E)=>!x||Yo(v,E[x-1])>.5)})).filter(m=>m.pts.length>1),t=-1,n=0;if(e.forEach((m,v)=>{let x=gi(m.pts),E=Yo(m.pts[0],m.pts.at(-1)),y=Ow(m.pts);E<x*.25&&y>n&&(n=y,t=v)}),t<0||n<400)return{error:"body"};let r=Lu([...e[t].pts,e[t].pts[0]],65).slice(0,64),o=[],l=[];e.forEach((m,v)=>{if(v===t)return;let x=m.pts;if(x.filter(D=>!qo(D,r)).length/x.length<.35||gi(x)<18){l.push({pts:x,color:m.color});return}for(Du(x[0],r)[0]>Du(x.at(-1),r)[0]&&!qo(x[0],r)&&(x=[...x].reverse());x.length>2&&qo(x[1],r);)x=x.slice(1);let[y,b]=Du(x[0],r);if(y>gi(x)*.6+20){l.push({pts:x,color:m.color,loose:!0});return}o.push({pts:Lu([b,...x.slice(1)],13),color:m.color})});let c=r.map(m=>m[0]),u=r.map(m=>m[1]),d={x0:Math.min(...c),x1:Math.max(...c),y0:Math.min(...u),y1:Math.max(...u)},p=d.y0+(d.y1-d.y0)*.45;o.forEach(m=>{let v=m.pts.at(-1);m.leg=v[1]>d.y1-(d.y1-d.y0)*.08&&v[1]-m.pts[0][1]>gi(m.pts)*.3&&m.pts[0][1]>p-(d.y1-d.y0)*.3}),o.sort((m,v)=>v.leg-m.leg||m.pts[0][0]-v.pts[0][0]);let _=o.filter(m=>m.leg);if(_.forEach(m=>{let v=12;for(;v>7&&Math.abs(m.pts[v][1]-m.pts[v-1][1])<.45*Math.abs(m.pts[v][0]-m.pts[v-1][0]);)v--;v<12&&(m.pts=Lu(m.pts.slice(0,v+1),13))}),_.length>1){let m=Math.max(..._.map(v=>v.pts.at(-1)[1]));_.forEach(v=>{let x=m-v.pts.at(-1)[1],E=gi(v.pts);x>0&&x<E*.35&&(v.pts=v.pts.map((y,b)=>[y[0],y[1]+x*(b/12)]))})}return{poly:r,limbs:o.slice(0,10),marks:l,box:d,color:e[t].color}}function Fu(i,{lost:e=[]}={}){let t=[...i.poly,...i.limbs.flatMap(ae=>ae.pts)],n=t.map(ae=>ae[0]),r=t.map(ae=>ae[1]),o=Math.max(Math.max(...n)-Math.min(...n),Math.max(...r)-Math.min(...r)),l=1/o,c=(i.box.x0+i.box.x1)/2,u=(i.box.y0+i.box.y1)/2,d=ae=>[(ae[0]-c)*l,-(ae[1]-u)*l],p=i.poly.map(d),_=(i.box.x1-i.box.x0)*l,m=(i.box.y1-i.box.y0)*l,v=Math.max(.16,Math.min(.42,.72*Math.min(_,m))),x=5,E=[],y=_>=m?0:1,b=y?-m/2:-_/2,D=y?m:_;for(let ae=0;ae<x;ae++){let ee=b+D*(ae+.5)/x,Se=[];for(let me=0;me<p.length;me++){let Ue=p[me],Tt=p[(me+1)%p.length];Ue[y]>ee!=Tt[y]>ee&&Se.push(Ue[1-y]+(Tt[1-y]-Ue[1-y])*(ee-Ue[y])/(Tt[y]-Ue[y]))}if(Se.length<2)continue;let Ae=Math.min(...Se),Fe=Math.max(...Se),ve=Math.max(.02,(Fe-Ae)/2),$e=(Ae+Fe)/2,xt=D/x*.72;E.push(y?{x:$e,z:ee,sx:ve,sz:xt,sy:Math.min(v/2,ve*1.1)}:{x:ee,z:$e,sx:xt,sz:ve,sy:Math.min(v/2,ve*1.1)})}let B=Math.max(.12,...i.limbs.filter(ae=>ae.leg).map(ae=>gi(ae.pts)*l)),L=[];i.limbs.forEach((ae,ee)=>{let Se=ae.pts.map(d),Ae=Math.max(.016,Math.min(.034,gi(ae.pts)*l*.11));(ae.leg?[1,-1]:[0]).forEach(ve=>{let $e=`${ae.leg?"leg":"limb"}${ee}${ve>0?"L":ve<0?"R":""}`;e.includes($e)||L.push({id:$e,limb:ee,side:ve,leg:ae.leg,p:Se,r:ae.leg?Ae:Ae*.8,y:ve*(v/2*.82+Ae*.5),color:ae.color})})});let U=Math.min(...L.flatMap(ae=>[ae.p[12][1]-(ae.leg&&i.limbs.filter(ee=>ee.leg).length===1?.018:ae.r*1.25),ae.p[6][1]-ae.r]),...E.map(ae=>ae.z-ae.sz)),I=ae=>ae.toFixed(4),M=!L.some(ae=>ae.leg)&&_>=m&&E.length===5,A=M?[0,1,2,3].map(ae=>(E[ae].x+E[ae+1].x)/2):[],V=[],k=["","","","",""],X="",O=new Set(L.filter(ae=>ae.leg).map(ae=>ae.limb)).size,G=O===1?{x:Math.max(.075,B*.26,(m/2+B)*.17),y:.055,z:.018}:null,j=O===1?2.4:1;L.forEach(ae=>{ae.leg&&(ae.shoe=G)});let ne=E.reduce((ae,ee)=>ae+ee.sx*ee.sy*ee.sz,0),le=E.reduce((ae,ee)=>ae+ee.x*ee.sx*ee.sy*ee.sz,0)/ne;L.forEach(ae=>{ae.shoe&&(ae.shoe={...ae.shoe,dx:Math.max(-B*.4,Math.min(B*.4,le-ae.p[12][0]))})});let J=E.reduce((ae,ee)=>ae+4/3*Math.PI*ee.sx*ee.sy*ee.sz*300,0)+L.reduce((ae,ee)=>ae+gi(ee.p)*Math.PI*ee.r*ee.r*600,0),pe=Math.max(1.2,J*9.81*B*.9);for(let ae of L){let[ee,Se,Ae]=[ae.p[0],ae.p[6],ae.p[12]],Fe=ae.leg?1:.35,ve=M?A.filter(me=>ee[0]>me).length:2,$e=ve<2?A[ve]:ve>2?A[ve-1]:0;ae.seg=ve;let xt=`type="capsule" size="${I(ae.r)}" density="600"`;k[ve]+=`<body name="${ae.id}a" pos="${I(ee[0]-$e)} ${I(ae.y)} ${I(ee[1])}"><joint name="${ae.id}h" axis="0 1 0" range="-1.1 1.1" damping="${I(pe*.035*Fe)}" armature="${I(pe*.0012)}"/>
<geom ${xt} fromto="0 0 0 ${I(Se[0]-ee[0])} 0 ${I(Se[1]-ee[1])}"/><body name="${ae.id}b" pos="${I(Se[0]-ee[0])} 0 ${I(Se[1]-ee[1])}"><joint name="${ae.id}k" axis="0 1 0" range="-1.2 1.2" damping="${I(pe*.03*Fe)}" armature="${I(pe*.001)}"/>
<geom ${xt} fromto="0 0 0 ${I(Ae[0]-Se[0])} 0 ${I(Ae[1]-Se[1])}"/>${ae.shoe?`<geom type="box" size="${I(ae.shoe.x)} ${I(ae.shoe.y)} ${I(ae.shoe.z)}" pos="${I(Ae[0]-Se[0]+ae.shoe.dx)} 0 ${I(Ae[1]-Se[1])}" friction="1.2 .02 .001" density="900"/>`:ae.leg?`<geom type="sphere" size="${I(ae.r*1.25)}" pos="${I(Ae[0]-Se[0])} 0 ${I(Ae[1]-Se[1])}" friction="1.3 .02 .001" density="600"/>`:""}</body></body>`;for(let me of["h","k"])X+=`<position joint="${ae.id}${me}" kp="${I(pe*2.2*Fe*j)}" forcerange="${I(-pe*Fe*j)} ${I(pe*Fe*j)}"/>`,V.push({part:ae.id,limb:ae.limb,side:ae.side,kind:me,leg:ae.leg})}let se=(ae,ee=0)=>`<geom type="ellipsoid" size="${I(ae.sx)} ${I(ae.sy)} ${I(ae.sz)}" pos="${I(ae.x-ee)} 0 ${I(ae.z)}" density="300" friction="${M?"1.1":".7"} .02 .001"${M?' priority="1"':""}/>`,_e=E.map(ae=>se(ae)).join(""),Oe=[];if(M){let ae=Math.max(1,J*9.81*_*.8),ee=(Se,Ae)=>{let Fe=Se<2?Se:Se-1,ve=A[Fe],$e=Se===1?0:Se===3?4:-1;return`<body name="seg${Se}" pos="${I(ve-Ae)} 0 0"><joint name="bend${Fe}h" axis="0 1 0" range="-1 1" damping="${I(ae*.02)}" armature="${I(ae*.0012)}"/>${se(E[Se],ve)}${k[Se]}${$e<0?"":ee($e,ve)}</body>`};_e=se(E[2])+ee(1,0)+ee(3,0),A.forEach((Se,Ae)=>{X+=`<position joint="bend${Ae}h" kp="${I(ae*2)}" forcerange="${I(-ae)} ${I(ae)}"/>`,V.push({part:`bend${Ae}`,limb:`bend${Ae}`,side:0,kind:"h",leg:!0,bend:!0}),Oe.push(Se)})}return{xml:`<mujoco><option timestep="0.005" integrator="implicitfast" iterations="6" ls_iterations="8"/><default><geom friction="1 .02 .001" condim="3" contype="1" conaffinity="2" solref=".01 1"/></default>
<worldbody><geom type="plane" size="0 0 1" contype="2" conaffinity="1"/><body name="body" pos="0 0 ${I(-U+.004)}"><freejoint/>${_e}${k[2]}</body></worldbody><actuator>${X}</actuator></mujoco>`,bends:Oe,parts:L,joints:V,blobs:E,poly:p,D:v,W:_,H:m,S:l,cx:c,cy:u,mass:J,legLen:B,rest:-U+.004}}function Zp(i){let e=[...new Set(i.map(t=>t.limb))];return{ids:e,n:1+e.length*9}}function bc(i){let{ids:e,n:t}=Zp(i),n=new Float64Array(t),r=new Float64Array(t);return n[0]=1.7,r[0]=.45,e.forEach((o,l)=>{let c=1+l*9,u=i.find(d=>d.limb===o).leg;[[u?Math.PI:0,1.2],[0,.25],[u?.4:.2,.25],[0,1.8],[0,.3],[u?.4:.2,.25],[1,1.8],[0,.35],[0,.35]].forEach(([d,p],_)=>{n[c+_]=d,r[c+_]=p})}),{mean:n,std:r}}function Bw(i,e,t,n,r,o,l){let c=Math.min(1,n/.35),u=2*Math.PI*Math.max(.5,Math.min(3.2,i[0]))*n;for(let d=0;d<e.length;d++){let p=e[d],_=1+t.indexOf(p.limb)*9,m=p.kind==="h"?1:4,v=p.side<0?i[_]:0;l[d]=Math.max(-1.1,Math.min(1.1,c*(i[_+m]+i[_+m+1]*Math.sin(u+i[_+m+2]+v)+(p.kind==="h"?i[_+7]*r+i[_+8]*o*(p.side||0):0))))}}function Uu(i,e){let t=()=>Math.sqrt(-2*Math.log(1-e()))*Math.cos(2*Math.PI*e());return i.mean.map((n,r)=>n+i.std[r]*t())}function Ou(i,e,t){let n=[...e].sort((r,o)=>o.score-r.score).slice(0,t);for(let r=0;r<i.mean.length;r++){let o=n.reduce((c,u)=>c+u.w[r],0)/t,l=Math.sqrt(n.reduce((c,u)=>c+(u.w[r]-o)**2,0)/t);i.mean[r]=.2*i.mean[r]+.8*o,i.std[r]=.25*i.std[r]+.75*l+.012}return n[0]}function Jp(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Zo=class{constructor(e,t){this.mj=e,this.r=t,this.m=e.MjModel.from_xml_string(t.xml),this.d=new e.MjData(this.m),this.ids=Zp(t.joints).ids,this.worm=t.bends.length>0,this.tilt=this.worm?1.25:.85,this.low=this.worm?0:t.rest*.6,this.worm&&(this.was=new Float64Array(this.m.nbody))}reset(){this.mj.mj_resetData(this.m,this.d)}step(e){let t=this.d.qpos,[n,r,o,l]=[t[3],t[4],t[5],t[6]],c=Math.asin(Math.max(-1,Math.min(1,2*(n*o-l*r)))),u=Math.atan2(2*(n*r+o*l),1-2*(r*r+o*o));this.pitch=c,this.roll=u,Bw(e,this.r.joints,this.ids,this.d.time,c,u,this.d.ctrl),this.worm&&this.scales(),this.mj.mj_step(this.m,this.d)}scales(){let e=this.d.xipos,t=this.m.geom_bodyid,n=this.m.geom_friction;for(let r=1;r<t.length;r++)n[r*3]=e[t[r]*3]<this.was[t[r]]-1e-6?1.5:.3;for(let r=0;r<this.was.length;r++)this.was[r]=e[r*3]}get down(){return Math.abs(this.roll)>1.15||Math.abs(this.pitch)>this.tilt+.1||this.d.qpos[2]<this.low}run(e,t=5,n=null){this.reset();let r=t*200|0,o=this.r.rest,l=0,c=0,u=0,d=r;for(let x=0;x<r;x++){this.step(e);let E=this.d.qpos;if(n&&x%4===0&&n.push(Float32Array.from(E)),x%10===0){if(l+=Math.abs(this.pitch)+Math.abs(this.roll),c+=Math.max(0,1-E[2]/o),!isFinite(E[0])||Math.abs(E[0])>40)return{w:e,score:-9,x:0};let y=this.d.qvel;for(let b=6;b<y.length;b++)u+=Math.abs(y[b])}if(Math.abs(this.roll)>1.15||Math.abs(this.pitch)>this.tilt||E[2]<this.low){d=x;break}}let p=r/10,_=this.d.qpos,m=_[0],v=d<r;return{w:e,x:m,y:_[1],fell:v,score:m-.5*Math.abs(_[1])-(this.worm?.03:.5)*l/p-(this.worm?0:.6)*c/p-(this.worm?5e-4:.006)*u/p/Math.max(1,this.r.joints.length)-(v?3*(1-d/r)+1:0)}}free(){this.d.delete(),this.m.delete()}};function Kp(i,e,t){let n=i.map(V=>V[0]),r=i.map(V=>V[1]),o=Math.min(...n),l=Math.max(...n),c=Math.min(...r),u=Math.max(...r),d=Math.max(l-o,u-c)/46,p=i.map(V=>new ze(...V)),_=(V,k)=>{let X=1e9;for(let O=0;O<i.length;O++){let G=i[O],j=i[(O+1)%i.length],ne=j[0]-G[0],le=j[1]-G[1],J=Math.max(0,Math.min(1,((V-G[0])*ne+(k-G[1])*le)/(ne*ne+le*le||1)));X=Math.min(X,Math.hypot(V-G[0]-ne*J,k-G[1]-le*J))}return X},m=Math.ceil((l-o)/d)+1,v=Math.ceil((u-c)/d)+1,x=new Int32Array(m*v).fill(-1),E=[],y=0;for(let V=0;V<v;V++)for(let k=0;k<m;k++){let X=o+k*d,O=c+V*d,G=qo([X,O],i),j=_(X,O);(G||j<d*1.45)&&(x[V*m+k]=E.length,E.push(G?[X,O,j]:[...b(X,O),0]),y=Math.max(y,G?j:0))}function b(V,k){let X=1e9,O=[V,k];for(let G=0;G<i.length;G++){let j=i[G],ne=i[(G+1)%i.length],le=ne[0]-j[0],J=ne[1]-j[1],pe=Math.max(0,Math.min(1,((V-j[0])*le+(k-j[1])*J)/(le*le+J*J||1))),se=[j[0]+le*pe,j[1]+J*pe],_e=Math.hypot(V-se[0],k-se[1]);_e<X&&(X=_e,O=se)}return O}let D=Math.min(y,e*.62),B=[],L=[],U=[],I=E.length;for(let V of[1,-1])for(let[k,X,O]of E){let G=1-Math.min(1,O/D),j=e/2*Math.sqrt(Math.max(0,1-G*G));B.push(k,-V*j,X),L.push(...t(k,X))}for(let V=0;V<v-1;V++)for(let k=0;k<m-1;k++){let X=x[V*m+k],O=x[V*m+k+1],G=x[(V+1)*m+k+1],j=x[(V+1)*m+k];for(let ne of[[X,O,G],[X,G,j],[X,O,j],[O,G,j]].slice(0,X<0||G<0?4:2))ne.some(le=>le<0)||(U.push(...ne),U.push(ne[0]+I,ne[2]+I,ne[1]+I))}let M=new jn;M.setAttribute("position",new Zt(B,3)),M.setAttribute("uv",new Zt(L,2)),M.setIndex(U),M.computeVertexNormals();let A=M.attributes.normal;for(let V=0;V<I;V++)if(E[V][2]===0){let k=new W().fromBufferAttribute(A,V),X=new W().fromBufferAttribute(A,V+I);k.add(X).normalize(),A.setXYZ(V,k.x,k.y,k.z),A.setXYZ(V+I,k.x,k.y,k.z)}return M}function Bu(i,e,t,n){let r=new ws(i.map(d=>new W(d[0]-n[0],0,d[1]-n[1]))),o=new Eo(r,14,1,12,!1),l=o.attributes.position,c=new W,u=new W;for(let d=0;d<=14;d++){let p=e+(t-e)*d/14;r.getPointAt(d/14,c);for(let _=0;_<=12;_++){let m=d*13+_;u.fromBufferAttribute(l,m).sub(c).multiplyScalar(p).add(c),l.setXYZ(m,u.x,u.y,u.z)}}return o.computeVertexNormals(),o}var _i=(i,e,t,n,r=44,o=0)=>Array.from({length:r+1},(l,c)=>{let u=c/r*Math.PI*2,d=1+o*Math.sin(3*u+1);return[i+t*d*Math.cos(u),e+n*d*Math.sin(u)]}),mn=(...i)=>{let e=[];for(let t=1;t<i.length;t++)for(let n=0;n<8;n++){let r=n/8,o=i[Math.max(0,t-2)],l=i[t-1],c=i[t],u=i[Math.min(i.length-1,t+1)];e.push([0,1].map(d=>.5*(2*l[d]+(c[d]-o[d])*r+(2*o[d]-5*l[d]+4*c[d]-u[d])*r*r+(3*l[d]-o[d]-3*c[d]+u[d])*r*r*r)))}return e.push(i.at(-1)),e},Nt=(i,e)=>({color:i,pts:e}),Fs="#e4572e",Ki="#2b2a33",wc="#f2a71b",kw="#4a9d5b",jp="#2e7dd1",Us="#8b5fbf",zw="#e58fb1",Ec=[[Nt(Fs,_i(560,330,240,125,44,.05)),Nt(Ki,mn([400,410],[385,510],[405,640])),Nt(Ki,mn([720,410],[735,510],[715,640])),Nt(Fs,mn([330,300],[230,250],[190,170])),Nt(wc,mn([700,230],[740,150],[720,100])),Nt(Ki,_i(735,300,20,20,12)),Nt(jp,mn([470,280],[520,320],[570,280],[620,320]))],[Nt(jp,_i(600,300,150,185,44,.04)),Nt(wc,mn([600,475],[625,560],[600,670])),Nt(wc,mn([735,300],[840,250],[880,170])),Nt(Ki,_i(660,230,24,24,12)),Nt(Fs,mn([590,340],[640,365],[690,335]))],[Nt(kw,_i(600,400,330,75,44,.03)),Nt(Us,mn([350,440],[330,520],[345,600])),Nt(Us,mn([510,465],[495,530],[510,600])),Nt(Us,mn([690,465],[705,530],[690,600])),Nt(Us,mn([850,440],[870,520],[855,600])),Nt(Ki,_i(860,375,18,18,12)),Nt(Fs,mn([900,340],[960,260],[1020,250]))],[Nt(zw,_i(600,470,350,62,44,.04)),Nt(Ki,_i(880,450,18,18,12)),Nt(Us,mn([925,440],[985,380],[1040,370])),Nt(Us,mn([430,440],[470,490],[510,440],[550,490],[590,440]))],[Nt(wc,[...mn([420,330],[640,330],[720,120],[840,110],[850,175],[780,200],[740,420],[640,455],[430,440],[420,330])]),Nt(Ki,mn([455,435],[440,540],[455,680])),Nt(Ki,mn([690,435],[705,540],[690,680])),Nt(Ki,_i(790,150,15,15,12)),Nt(Fs,_i(520,385,30,22,14)),Nt(Fs,_i(650,385,28,24,14))]];var St=i=>document.querySelector(i),Qo=["#2b2a33","#e4572e","#f2a71b","#4a9d5b","#2e7dd1","#8b5fbf","#e58fb1"],Vw=matchMedia("(max-width:700px)").matches?11:19,Jo=48,Qp=8,zu=90,Gw=Yp({locateFile:i=>new URL(i,import.meta.url).href}),wr,ji=St("#pad"),gn=ji.getContext("2d"),ii=[],Vu=Qo[1],$n=null;function Hw(){let i=1.5789473684210527,e=Math.min(innerWidth-28,(innerHeight-300)*i,900);ji.style.width=e+"px",ji.style.height=e/i+"px"}function Gu(i,e,t,n,r=.35){i.strokeStyle=t,i.lineCap=i.lineJoin="round",i.lineWidth=n,i.beginPath(),e.forEach((o,l)=>l?i.lineTo(...o):i.moveTo(...o)),i.stroke(),i.save(),i.globalAlpha=r,i.lineWidth=n*.35,i.strokeStyle="#fff",i.setLineDash([2,7,5,9]),i.stroke(),i.restore()}function nm(i,e,t){i.save(),i.globalAlpha=.32,i.fillStyle=t,i.beginPath(),e.forEach((n,r)=>r?i.lineTo(...n):i.moveTo(...n)),i.fill(),i.restore()}function Er(){gn.clearRect(0,0,1200,760),gn.strokeStyle="#dbe8f3",gn.lineWidth=2;for(let t=70;t<760;t+=46)gn.beginPath(),gn.moveTo(0,t),gn.lineTo(1200,t),gn.stroke();gn.strokeStyle="#f0b7ae",gn.beginPath(),gn.moveTo(90,0),gn.lineTo(90,760),gn.stroke();let i=$n?[...ii,$n]:ii,e=Nu(ii);e.poly&&nm(gn,e.poly,e.color),i.forEach(t=>Gu(gn,t.pts,t.color,11)),i.length||(gn.fillStyle="#9a96a3",gn.font='500 34px ui-rounded,"Trebuchet MS",sans-serif',gn.textAlign="center",gn.fillText("1. a round body   2. some legs   3. an eye",600,390)),St("#undo").disabled=St("#clear").disabled=!ii.length}var im=i=>{let e=ji.getBoundingClientRect();return[+((i.clientX-e.left)*1200/e.width).toFixed(1),+((i.clientY-e.top)*760/e.height).toFixed(1)]};ji.onpointerdown=i=>{ji.setPointerCapture(i.pointerId),$n={pts:[im(i)],color:Vu},St("#err").textContent=""};ji.onpointermove=i=>{if($n){for(let e of i.getCoalescedEvents?.()??[i]){let t=im(e),n=$n.pts.at(-1);Math.hypot(t[0]-n[0],t[1]-n[1])>4&&$n.pts.push(t)}Er()}};ji.onpointerup=ji.onpointercancel=()=>{if(!$n)return;if($n.pts.length<3){let[t,n]=$n.pts[0];$n.pts=Array.from({length:13},(r,o)=>[t+7*Math.cos(o/12*6.283),n+7*Math.sin(o/12*6.283)])}let i=$n.pts,e=Math.hypot(i[0][0]-i.at(-1)[0],i[0][1]-i.at(-1)[1]);i.length>8&&e<gi(i)*.2&&i.push([...i[0]]),ii.push($n),$n=null,Er()};Qo.forEach((i,e)=>{let t=document.createElement("button");t.className="dot",t.style.background=i,t.setAttribute("aria-label",["Black","Red","Yellow","Green","Blue","Purple","Pink"][e]),t.setAttribute("aria-pressed",i===Vu),t.onclick=()=>{Vu=i,document.querySelectorAll(".dot").forEach(n=>n.setAttribute("aria-pressed",n===t))},St("#inks").append(t)});St("#undo").onclick=()=>{ii.pop(),Er()};St("#clear").onclick=()=>{ii=[],Er()};var Ww=0;St("#idea").onclick=()=>{ii=structuredClone(Ec[Ww++%Ec.length]),St("#err").textContent="",Er()};var Vs=new vc({canvas:St("#gl"),antialias:!0,preserveDrawingBuffer:!0});Vs.setPixelRatio(Math.min(devicePixelRatio,2));Vs.shadowMap.enabled=!0;Vs.shadowMap.type=kr;Vs.toneMapping=ti;var In=new lr;In.background=new it("#fbf7ec");In.fog=new fo("#fbf7ec",9,24);var ni=new Rn(38,1,.05,60);ni.up.set(0,0,1);var Pn=new Mc(ni,St("#gl"));Pn.enableDamping=!0;Pn.enablePan=!1;Pn.minDistance=1.4;Pn.maxDistance=12;Pn.maxPolarAngle=1.52;In.add(new Co("#ffffff","#ead9bd",1.75));var Qi=new Lo("#fff6e6",1.75);Qi.castShadow=!0;Qi.shadow.mapSize.set(2048,2048);Object.assign(Qi.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.5,far:22});Qi.shadow.normalBias=.02;Qi.shadow.radius=5;In.add(Qi,Qi.target);function Xw(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d");e.fillStyle="#fbf7ec",e.fillRect(0,0,1024,1024),e.strokeStyle="#c9deee",e.lineWidth=3;for(let n=0;n<=4;n++){let r=n*256;e.beginPath(),e.moveTo(r,0),e.lineTo(r,1024),e.moveTo(0,r),e.lineTo(1024,r),e.stroke()}e.globalAlpha=.05;for(let n=0;n<5e3;n++)e.fillStyle=n%2?"#a08050":"#fff",e.fillRect(Math.random()*1024,Math.random()*1024,2,1+Math.random()*3);let t=new Br(i);return t.wrapS=t.wrapT=ar,t.repeat.set(60,60),t.anisotropy=8,t.colorSpace=sn,t}var $w=new on(new Ci(60,60),new hr({map:Xw()}));In.add($w);var qu=new on(new Ci(60,60),new To({color:"#5b4630",opacity:.26}));qu.position.z=.004;qu.receiveShadow=!0;In.add(qu);function qw(i,e="#2b2a33"){let t=document.createElement("canvas");t.width=256,t.height=128;let n=t.getContext("2d");n.fillStyle=e,n.font='700 84px ui-rounded,"Arial Rounded MT Bold","Trebuchet MS",sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(i,128,64);let r=new Br(t);return r.colorSpace=sn,new on(new Ci(.7,.35),new hr({map:r,transparent:!0,depthWrite:!1}))}var Hu=new hi;In.add(Hu);for(let i=0;i<=20;i++){let e=new on(new Ci(i?.014:.05,16),new hr({color:i?"#8fb6d6":"#e4572e",transparent:!0,opacity:i?.8:1}));e.position.set(i,0,.002),Hu.add(e);let t=qw(i?i+" m":"Start",i?"#5d89ad":"#e4572e");t.position.set(i+(i?.34:.45),-1.25,.003),Hu.add(t)}var $r,pt,jo,vn,ea=[],Gt,vi,Vt=null,Os=null,Wu=[],Xr=[],_n="draw",nn=0;function Yw(i){let e=document.createElement("canvas"),t=i.box,n=16,r=Math.min(3,1e3/Math.max(t.x1-t.x0,t.y1-t.y0));e.width=(t.x1-t.x0+2*n)*r,e.height=(t.y1-t.y0+2*n)*r;let o=e.getContext("2d");o.scale(r,r),o.translate(n-t.x0,n-t.y0),o.fillStyle="#fffdf6",o.fillRect(t.x0-n,t.y0-n,5e3,5e3),nm(o,i.poly,i.color),o.save(),o.beginPath(),i.poly.forEach((d,p)=>p?o.lineTo(...d):o.moveTo(...d)),o.closePath(),o.clip(),o.lineCap="round",o.strokeStyle=i.color;let l=t.x1-t.x0,c=t.y1-t.y0;for(let d=0;d<(l+c)/3.2;d++){o.globalAlpha=.1+Math.random()*.2,o.lineWidth=3+Math.random()*6;let p=t.x0-c*.6+(l+c*1.2)*Math.random(),_=t.y0+c*Math.random(),m=50+Math.random()*90;o.beginPath(),o.moveTo(p,_),o.quadraticCurveTo(p+m*.4,_-m*.3+Math.random()*10,p+m*.75,_-m*.75),o.stroke()}o.restore(),Gu(o,[...i.poly,i.poly[0]],i.color,14,.12),i.marks.forEach(d=>{d.eye||Gu(o,d.pts,d.color,10,.15)});let u=new Br(e);return u.colorSpace=sn,u.anisotropy=8,{t:u,uv:(d,p)=>[(d/pt.S+pt.cx-t.x0+n)/(e.width/r),1-(-p/pt.S+pt.cy-t.y0+n)/(e.height/r)]}}function Zw(i){i.marks.forEach(t=>{let n=t.pts.map(c=>c[0]),r=t.pts.map(c=>c[1]),o=Math.max(...n)-Math.min(...n),l=Math.max(...r)-Math.min(...r);t.eye=!t.loose&&Math.max(o,l)<Math.max(i.box.x1-i.box.x0,i.box.y1-i.box.y0)*.22&&o<l*2.2&&l<o*2.2,t.eye&&(t.at=[(Math.max(...n)+Math.min(...n))/2,(Math.max(...r)+Math.min(...r))/2,Math.max(o,l)/2])});let e=i.marks.filter(t=>t.eye).sort((t,n)=>n.at[0]-n.at[1]-(t.at[0]-t.at[1]));e.slice(1).forEach(t=>{Math.hypot(t.at[0]-e[0].at[0],t.at[1]-e[0].at[1])>4.5*Math.max(t.at[2],e[0].at[2])&&(t.eye=!1)})}var Jw=new Ii({color:"#d9a441",metalness:.55,roughness:.35}),Kw=new Ii({color:"#fff",roughness:.25}),jw=new Ii({color:"#1d1c24",roughness:.15});function Qw(){let i=[],e=Yw($r),t=["body"],n=(d,p,_,m={})=>{let v=t.indexOf(d);v<0&&(v=t.push(d)-1),i.push({b:v,geo:p,mat:_,...m})},r=new Ii({map:e.t,roughness:.85}),o=Kp(pt.poly,pt.D,e.uv),l=pt.bends;if(l.length){let d=o.attributes.position,p=o.index.array,_=[[],[],[],[],[]];for(let m=0;m<p.length;m+=3){let v=(d.getX(p[m])+d.getX(p[m+1])+d.getX(p[m+2]))/3;_[l.filter(x=>v>x).length].push(p[m],p[m+1],p[m+2])}_.forEach((m,v)=>{let x=o.clone();x.setIndex(m);let E=v<2?l[v]:v>2?l[v-1]:0;if(x.translate(-E,0,0),n(v===2?"body":"seg"+v,x,r),v<4){let y=new di(1,18,12),b=pt.blobs[v],D=pt.blobs[v+1],B=Math.min(b.sz,D.sz)*.93;y.scale(B*.8,Math.min(b.sy,D.sy)*.93,B),y.translate(l[v]-E,0,(b.z+D.z)/2),n(v===2?"body":"seg"+v,y,new Ii({color:new it($r.color).lerp(new it("#fff"),.5),roughness:.85}))}})}else n("body",o,r);for(let d of pt.parts){let p=new Ii({color:new it(d.color).lerp(new it("#fff"),.04),roughness:.8}),_=d.r;n(d.id+"a",Bu(d.p.slice(0,7),_*1.12,_,d.p[0]),p,{limb:d.id}),n(d.id+"b",Bu(d.p.slice(6),_,_*(d.leg?1:.55),d.p[6]),p,{limb:d.id});let m=(E,y)=>n(E,new di(_*y,14,10),p,{limb:d.id});m(d.id+"a",1.12),m(d.id+"b",1.02);let v=d.side||1;for(let[E,y]of[[d.id+"a",1],[d.id+"b",.8]])for(let b of d.side?[v]:[1,-1]){let D=new di(_*.85*y,14,8);D.scale(1,.42,1),D.translate(0,b*_*1.02,0),n(E,D,Jw,{limb:d.id})}let x=[d.p[12][0]-d.p[6][0],d.p[12][1]-d.p[6][1]];if(d.shoe){let E=new di(1,20,14);E.scale(d.shoe.x*1.08,d.shoe.y*1.05,.05);let y=E.attributes.position;for(let b=0;b<y.count;b++)y.getZ(b)<-d.shoe.z&&y.setZ(b,-d.shoe.z);E.computeVertexNormals(),E.translate(x[0]+d.shoe.dx,0,x[1]),n(d.id+"b",E,p,{limb:d.id})}else{let E=new di(_*(d.leg?1.25:.6),14,10);E.translate(x[0],0,x[1]),n(d.id+"b",E,p,{limb:d.id})}}let c=$r.marks.filter(d=>d.eye).map(d=>[(d.at[0]-pt.cx)*pt.S,-(d.at[1]-pt.cy)*pt.S,Math.max(.022,Math.min(.05,d.at[2]*pt.S))]);c.length||(c=[[pt.W*.3,pt.H*.18,.034]]);let u=o.attributes.position;for(let[d,p,_]of c)for(let m of[1,-1]){let v=pt.D*.3,x=1e9;for(let L=0;L<u.count;L++){if(u.getY(L)*m<=0)continue;let U=(u.getX(L)-d)**2+(u.getZ(L)-p)**2;U<x&&(x=U,v=Math.abs(u.getY(L)))}let E=l.length?l.filter(L=>d>L).length:2,y=E<2?l[E]:E>2?l[E-1]:0,b=E===2?"body":"seg"+E,D=new di(_,18,14);D.scale(1,.6,1),D.translate(d-y,m*v,p),n(b,D,Kw);let B=new di(_*.55,14,10);B.scale(1,.6,1),B.translate(d-y+_*.3,m*(v+_*.36),p),n(b,B,jw)}return{items:i,names:t}}function eE(i,e){return i.names.map(t=>wr.mj_name2id(e,1,t))}function rm(i){let e=new hi;return i.items.forEach(t=>{let n=new on(t.geo,t.mat);n.castShadow=n.receiveShadow=!0,n.userData=t,n.matrixAutoUpdate=!1,e.add(n)}),e.children.forEach(t=>t.frustumCulled=!1),e}var tE=new wt,nE=new Sn,Ac=new W,iE=new W(1,1,1);function sm(i,e,t=0,n=0){let r=i.xpos,o=i.xquat;return tE.compose(Ac.set(r[e*3]+n,r[e*3+1]+t,r[e*3+2]),nE.set(o[e*4+1],o[e*4+2],o[e*4+3],o[e*4]),iE)}function zs(i,e,t,n=1){i.children.forEach(r=>{r.matrix.copy(sm(e,t[r.userData.b])),n<1&&(r.matrix.elements[1]*=n,r.matrix.elements[5]*=n,r.matrix.elements[9]*=n,r.matrix.elements[13]*=n),r.matrixWorldNeedsUpdate=!0})}var om=Math.max(1,Math.min(8,(navigator.hardwareConcurrency||4)-1)),Yu=Array.from({length:om},()=>new Worker(new URL("worker.js",import.meta.url),{type:"module"})),rE=0,Xu=new Map;Yu.forEach(i=>i.onmessage=e=>{e.data.id!==void 0&&(Xu.get(e.data.id)?.(e.data.out),Xu.delete(e.data.id))});async function ku(i,e){let t=Math.ceil(i.length/om);return(await Promise.all(Yu.map((r,o)=>{let l=i.slice(o*t,(o+1)*t);return l.length?new Promise(c=>{let u=rE++;Xu.set(u,c),r.postMessage({id:u,ws:l,secs:e})}):[]}))).flat()}async function am(i){let e=++nn,t=Jp(Date.now()&65535);Yu.forEach(c=>c.postMessage({robot:pt})),Os=i??bc(pt.joints),Vt=null,Bs=0,Xr=[];let n=[],r=[],o=-1;_n="learn",na();let l=(async()=>{for(let u=0;u<zu&&e===nn;u++){let d=u<50?5:8;u===50&&Vt&&(Vt.score=-1e9);let p=await ku(Array.from({length:Jo},(m,v)=>v===0&&Vt?Vt.w:Uu(Os,t)),d);if(e!==nn)return;Bs+=Jo;let _=Ou(Os,p,Qp);(!Vt||_.score>Vt.score)&&(Vt=_),u>=50&&r.push(...p.sort((m,v)=>v.score-m.score).slice(0,3).map(m=>m.w)),Xr.push(Math.max(0,Vt.x/(d/5))),n.push({g:u,runs:[...p].sort((m,v)=>v.score-m.score).slice(0,Vw)}),n.length>1&&o<n.length-2&&(n[n.length-2]=null),dm()}let c=async()=>{let u=await ku([Vt.w,...r.slice(-79)],20);Bs+=80,u.sort((d,p)=>d.fell-p.fell||p.score-d.score),e===nn&&(Vt=u[0])};Yr("Last exam: 20 seconds on its feet."),await c();for(let u=0;u<2&&Vt.fell&&e===nn;u++){Yr("It fell in the exam. Back to practice.",`${Bs.toLocaleString()} tries so far.`),r.length=0,Os={mean:Float64Array.from(Vt.w),std:bc(pt.joints).std.map(p=>p*.35)};let d=null;for(let p=0;p<35&&e===nn;p++){let _=await ku(Array.from({length:Jo},(v,x)=>x===0&&d?d.w:Uu(Os,t)),12);if(e!==nn)return;Bs+=Jo;let m=Ou(Os,_,Qp);(!d||m.score>d.score)&&(d=m),r.push(..._.sort((v,x)=>x.score-v.score).slice(0,3).map(v=>v.w))}if(e!==nn)return;Vt=d,await c()}})();for(let c=0;c<4&&e===nn;c++){let u;for(;e===nn&&!(u=n.at(-1));)await lm(60);if(e!==nn)return;c===0&&(u=n.find(Boolean)??u);let d=c===0?i?"Round 1. Still walking like nothing\u2019s missing.":pt.bends.length?"Round 1. No idea how to move.":"Round 1. No idea what legs are for.":`Round ${u.g+1}. ${Vt.x>1.2?"Now we\u2019re getting somewhere.":Vt.x>.4?"It\u2019s starting to get it.":"Still working it out."}`;if(Yr(d,`${((u.g+1)*Jo).toLocaleString()} tries so far. The best went ${Math.max(0,u.runs[0].x).toFixed(1)} m.`),await sE(u.runs,e,c===0?3.6:4.4),c&&u.g>=zu-1)break}await l,e===nn&&(Zu(),aE())}var lm=i=>new Promise(e=>setTimeout(e,i)),Fn=null;function Zu(){Fn=null,ea.forEach(i=>{In.remove(i),i.dispose()}),ea=[]}function sE(i,e,t){Zu(),vn&&(vn.visible=!1);let n=Math.max(.62,pt.D*2.1);return jo.items.forEach(r=>{let o=new yo(r.geo,r.mat,i.length);o.frustumCulled=!1,o.castShadow=!0,o.receiveShadow=!0,o.userData=r,In.add(o),ea.push(o)}),new Promise(r=>{Fn={runs:i,t:0,secs:t,ok:r,lane:o=>(o+1>>1)*(o%2?-1:1)*n},e!==nn&&r()})}function oE(i){if(!Fn)return;Fn.t+=i;let e=Fn.t*50,t=vi.d,n=t.qpos;if(Fn.runs.forEach((r,o)=>{let l=r.nq,c=r.rec.length/l-1,u=Math.min(c,e|0);for(let p=0;p<l;p++)n[p]=r.rec[u*l+p];wr.mj_kinematics(vi.m,t);let d=Fn.lane(o);ea.forEach(p=>p.setMatrixAt(o,sm(t,Ju[p.userData.b],d)))}),ea.forEach(r=>r.instanceMatrix.needsUpdate=!0),Fn.t>Fn.secs){let r=Fn.ok;Fn.ok=()=>{},r()}}var Bs=0,qr,Ju,Ku=0,ks=0,Tc=0,ta=0;function aE(){_n="walk",Gt.reset(),Ku=0,ks=0,ta=0,vn&&(vn.visible=!0,zs(vn,Gt.d,qr));let i=Vt.x/20,e=pt.bends.length>0,t=Bs.toLocaleString();Yr(Vt.fell?"It keeps falling over.":i<.05?"It\u2019s doing its best.":e?"Off it goes!":"Up you get!",Vt.fell||i<.05?`That was ${t} tries. Some bodies are hard to ${e?"crawl":"walk"} in.`:e?`No legs, so it learned to ripple. ${t} tries, and nobody showed it how.`:`It worked this out by itself in ${t} tries. Nobody showed it how.`),na()}function na(){let i=pt.parts.filter(e=>e.leg||e.id.startsWith("limb")).length;St("#pull").disabled=!i||_n!=="walk"&&_n!=="hurt",St("#pull").textContent=pt.parts.some(e=>e.leg)?"Pull off a leg":"Pull something off",St("#shove").disabled=_n==="learn",St("#more").hidden=_n!=="hurt",St("#acts").classList.toggle("busy",_n==="learn"||_n==="rise")}function lE(i){if(!Gt||!Vt)return;for(Tc=Math.min(Tc+i,.05);Tc>=.005;)Gt.step(Vt.w),Tc-=.005;let e=Gt.d.qpos;Gt.down?ks+=i:ks=0,ks>1.3&&(Ku++,ks=0,ta+=e[0],Gt.reset()),Math.hypot(e[0],e[1])>14&&(ta+=e[0],Gt.reset()),zs(vn,Gt.d,qr)}function cm(){Gt?.free(),vi?.free(),Gt=new Zo(wr,pt),vi=new Zo(wr,pt),vn&&In.remove(vn),jo=Qw(),vn=rm(jo),In.add(vn),qr=eE(jo,Gt.m),Ju=qr,wr.mj_forward(Gt.m,Gt.d),zs(vn,Gt.d,qr)}async function hm(){let i=Nu(ii);if(i.error){St("#err").textContent="It needs a body first. Draw one big closed shape.";return}wr=await Gw,St("#wake").disabled=!0,$r=i,Zw($r),Wu=[],pt=Fu($r),cm(),St("#sheet").classList.add("off"),St("#hud").classList.add("on"),_n="rise",na(),Yr("Let\u2019s see what we\u2019ve got.","The brass pins are its motors."),dm(),ni.position.set(.2,-3.4,.75),Pn.target.set(0,0,.4),history.replaceState(null,"","#"+uE(ii));let e=++nn;for(let t=0;t<=45;t++){if(e!==nn)return;let n=t/45,r=1-Math.pow(1-n,3);zs(vn,Gt.d,qr,.03+.97*Math.min(1,r*1)),await new Promise(requestAnimationFrame)}zs(vn,Gt.d,qr),await lm(900),St("#wake").disabled=!1,e===nn&&am()}function cE(){let i=pt.parts.filter(d=>d.leg).length?pt.parts.filter(d=>d.leg):pt.parts;if(!i.length)return;let e=i[i.length-1],t=pt.joints.map(d=>d.part!==e.id);vn.children.filter(d=>d.userData.limb===e.id).forEach(d=>{let p=new on(d.geometry,d.material);p.matrixAutoUpdate=!1,p.matrix.copy(d.matrix),p.castShadow=!0,In.add(p),ju.push({m:p,v:0,z:d.matrix.elements[14]})}),Wu.push(e.id);let n=Vt.w,r=pt.joints;pt=Fu($r,{lost:Wu});let o=[...new Set(r.map(d=>d.limb))],l=[...new Set(pt.joints.map(d=>d.limb))],c=new Float64Array(1+l.length*9);c[0]=n[0],l.forEach((d,p)=>{let _=o.indexOf(d);if(_>=0)for(let m=0;m<9;m++)c[1+p*9+m]=n[1+_*9+m]}),Vt={...Vt,w:c};let u=ta;cm(),ta=u,_n="hurt",ks=0,Yr("Sorry about that.","Its walk was made for the body it had. Same brain, one piece fewer."),na()}var ju=[];function hE(i){ju.forEach(e=>{e.z>.03&&(e.v+=9.8*i,e.z=Math.max(.03,e.z-e.v*i),e.m.matrix.elements[14]=e.z,e.m.matrixWorldNeedsUpdate=!0)})}function um(){ju.splice(0).forEach(i=>In.remove(i.m))}function Yr(i,e=""){let t=St("#say");t.textContent=i;let n=document.createElement("small");n.textContent=e,t.append(n)}function dm(){let i=St("#graph"),e=i.getContext("2d");if(e.clearRect(0,0,440,240),Xr.length<2)return;let t=Math.max(1,...Xr)*1.15;e.strokeStyle="#2b2a33",e.lineWidth=4,e.lineCap="round",e.beginPath(),e.moveTo(10,20),e.lineTo(10,196),e.lineTo(430,196),e.stroke(),e.strokeStyle="#e4572e",e.lineWidth=7,e.lineJoin="round",e.beginPath(),Xr.forEach((n,r)=>{let o=14+r/(zu-1)*412,l=192-n/t*165;r?e.lineTo(o,l):e.moveTo(o,l)}),e.stroke(),e.fillStyle="#2b2a33",e.font='500 26px ui-rounded,"Trebuchet MS",sans-serif',e.fillText(`Best in 5 s: ${Xr.at(-1).toFixed(1)} m`,22,228)}St("#wake").onclick=hm;St("#pull").onclick=cE;St("#more").onclick=()=>{let i=bc(pt.joints),e=Vt.w;am({mean:Float64Array.from(e),std:i.std.map(t=>t*.7)}),um(),na()};St("#shove").onclick=()=>{if(!Gt)return;let i=Gt.d.qvel,e=Math.random()<.5?-1:1;i[1]+=e*.65,i[0]-=.3,i[2]+=.35};St("#again").onclick=()=>{nn++,Zu(),um(),_n="draw",vn&&In.remove(vn),vn=null,Gt?.free(),vi?.free(),Gt=vi=null,St("#sheet").classList.remove("off"),St("#hud").classList.remove("on"),history.replaceState(null,"",location.pathname),Er()};St("#share").onclick=async()=>{let i=St("#share");try{await navigator.clipboard.writeText(location.href),i.textContent="Copied"}catch{i.textContent="Copy it from the address bar"}setTimeout(()=>i.textContent="Copy link",1800)};St("#glb").onclick=()=>{let i=new hi;wr.mj_resetData(vi.m,vi.d),wr.mj_kinematics(vi.m,vi.d);let e=rm(jo);zs(e,vi.d,Ju),e.children.slice().forEach(t=>{t.matrixAutoUpdate=!0,t.matrix.decompose(t.position,t.quaternion,t.scale),i.add(t)}),i.rotation.x=-Math.PI/2,i.updateMatrixWorld(!0),new Sr().parse(i,t=>{let n=document.createElement("a");n.href=URL.createObjectURL(new Blob([t],{type:"model/gltf-binary"})),n.download="creature.glb",n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),5e3)},t=>Yr("The 3D model could not be saved.",String(t.message||t)),{binary:!0})};function uE(i){return i.map(e=>{let t=e.pts.filter((n,r,o)=>r%Math.ceil(o.length/60)===0||r===o.length-1);return Qo.indexOf(e.color)+t.map(n=>Math.max(0,Math.min(1295,n[0]/2|0)).toString(36).padStart(2,"0")+Math.max(0,Math.min(1295,n[1]/2|0)).toString(36).padStart(2,"0")).join("")}).join(".")}function dE(i){try{return i.split(".").slice(0,40).map(e=>({color:Qo[+e[0]]??Qo[0],pts:(e.slice(1).match(/.{4}/g)??[]).map(t=>[parseInt(t.slice(0,2),36)*2,parseInt(t.slice(2),36)*2])})).filter(e=>e.pts.length>1&&e.pts.flat().every(Number.isFinite))}catch{return[]}}var em=performance.now();function fm(){Vs.setSize(innerWidth,innerHeight,!1),ni.aspect=innerWidth/innerHeight,ni.updateProjectionMatrix(),Hw()}addEventListener("resize",fm);var Mr=new W,Ko=new W;function pm(i){let e=Math.min(.05,(i-em)/1e3);if(em=i,_n==="learn"?oE(e):(_n==="walk"||_n==="hurt")&&lE(e),hE(e),_n==="learn"&&Fn){let t=Math.max(0,...Fn.runs.slice(0,3).map(n=>n.rec[Math.min(n.rec.length/n.nq-1,Fn.t*50|0)*n.nq]));Mr.set(t*.5+.2,-.2,.55),Ko.set(Mr.x-1.5-t*.1,-6-t*.2,3.5),ni.position.lerp(Ko,1-Math.exp(-e*1.6)),Pn.target.lerp(Mr,1-Math.exp(-e*3))}else if(Gt&&vn&&_n!=="rise"){let t=Gt.d.qpos;Mr.set(t[0],t[1],pt.rest*.8),Ac.copy(Mr).sub(Pn.target);let n=1-Math.exp(-e*4);Pn.target.addScaledVector(Ac,n),ni.position.addScaledVector(Ac,n);let r=ni.position.distanceTo(Pn.target);$u!==nn&&(Ko.set(Mr.x+1,Mr.y-2.9,Mr.z+.75),ni.position.lerp(Ko,1-Math.exp(-e*2)),_n==="walk"&&ni.position.distanceTo(Ko)<.15&&($u=nn))}if(br&&Gt){let t=Gt.d.qpos;Pn.target.set(t[0]+br.t[0],t[1]+br.t[1],br.t[2]),ni.position.set(t[0]+br.c[0],t[1]+br.c[1],br.c[2])}Qi.position.set(Pn.target.x-3,Pn.target.y-4,8),Qi.target.position.copy(Pn.target),Pn.update(),Vs.render(In,ni),requestAnimationFrame(pm)}var $u=-1,br=null;St("#gl").addEventListener("pointerdown",()=>$u=nn);fm();var tm=dE(location.hash.slice(1));tm.length&&(ii=tm);Er();requestAnimationFrame(pm);window.__app={get mode(){return _n},get best(){return Vt},get hist(){return Xr},get falls(){return Ku},set strokes(i){ii=i,Er()},wake:hm,get sim(){return Gt},set shot(i){br=i},ideas:Ec};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
