var Gl=i=>{throw TypeError(i)};var Bf=(i,e,t)=>e.has(i)||Gl("Cannot "+t);var Vl=(i,e,t)=>e.has(i)?Gl("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(i):e.set(i,t);var Hl=(i,e,t)=>(Bf(i,e,"access private method"),t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wc="186",zf=0,Wl=1,Gf=2,sr=1,Vf=2,Qs=3,Ai=0,jt=1,tn=2,Ot=0,rr=1,ql=2,Xl=3,jl=4,Ca=5,kn=100,Hf=101,Wf=102,qf=103,Xf=104,Mi=200,pa=201,jf=202,Kf=203,$h=204,Qh=205,Uo=206,Yf=207,Oo=208,Jf=209,Zf=210,$f=211,Qf=212,eu=213,tu=214,ko=0,Bo=1,zo=2,hr=3,Go=4,Vo=5,Ho=6,Wo=7,qc=0,ep=1,tp=2,Vn=0,nu=1,iu=2,su=3,Xc=4,ru=5,au=6,ou=7,Kl="attached",np="detached",cu=300,Xi=301,As=302,Ga=303,Va=304,Pa=306,vn=1e3,Bn=1001,ma=1002,Et=1003,lu=1004,er=1005,Tt=1006,ra=1007,zn=1008,ip=1008,nn=1009,du=1010,hu=1011,ji=1012,jc=1013,Hn=1014,dn=1015,Yt=1016,Kc=1017,Yc=1018,Rs=1020,uu=35902,fu=35899,pu=1021,mu=1022,rn=1023,ii=1026,Si=1027,Da=1028,Jc=1029,Ki=1030,Zc=1031,$c=1033,aa=33776,oa=33777,ca=33778,la=33779,qo=35840,Xo=35841,jo=35842,Ko=35843,Yo=36196,Jo=37492,Zo=37496,$o=37488,Qo=37489,ga=37490,ec=37491,tc=37808,nc=37809,ic=37810,sc=37811,rc=37812,ac=37813,oc=37814,cc=37815,lc=37816,dc=37817,hc=37818,uc=37819,fc=37820,pc=37821,mc=36492,gc=36494,bc=36495,vc=36283,xc=36284,ba=36285,_c=36286,ur=2300,fr=2301,Ha=2302,Yl=2303,Jl=2400,Zl=2401,$l=2402,sp=2500,rp=0,gu=1,yc=2,ap=3200,pr=0,op=1,_i="",It="srgb",hn="srgb-linear",va="linear",ut="srgb",Wa=7680,cp=519,lp=512,dp=513,hp=514,Sr=515,up=516,fp=517,Qc=518,pp=519,bu=35044,Ql="300 es",Gn=2e3,mr=2001;function mp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function gp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bp(){const i=gr("canvas");return i.style.display="block",i}const ed={};function xa(...i){const e="THREE."+i.shift();console.log(e,...i)}function vu(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=vu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=vu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ms(...i){const e=i.join(" ");e in ed||(ed[e]=!0,Ge(...i))}function vp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const xp={[ko]:Bo,[zo]:Ho,[Go]:Wo,[hr]:Vo,[Bo]:ko,[Ho]:zo,[Wo]:Go,[Vo]:hr};class Yi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let td=1234567;const ar=Math.PI/180,Cs=180/Math.PI;function An(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function el(i,e){return(i%e+e)%e}function _p(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function yp(i,e,t){return i!==e?(t-i)/(e-i):0}function or(i,e,t){return(1-t)*i+t*e}function Mp(i,e,t,n){return or(i,e,1-Math.exp(-t*n))}function Sp(i,e=1){return e-Math.abs(el(i,e*2)-e)}function wp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ep(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Tp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ap(i,e){return i+Math.random()*(e-i)}function Rp(i){return i*(.5-Math.random())}function Cp(i){i!==void 0&&(td=i);let e=td+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pp(i){return i*ar}function Dp(i){return i*Cs}function Lp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ip(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Np(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fp(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),d=a((e+n)/2),h=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),b=a((n-e)/2);switch(s){case"XYX":i.set(o*d,c*h,c*u,o*l);break;case"YZY":i.set(c*u,o*d,c*h,o*l);break;case"ZXZ":i.set(c*h,c*u,o*d,o*l);break;case"XZX":i.set(o*d,c*b,c*f,o*l);break;case"YXY":i.set(c*f,o*d,c*b,o*l);break;case"ZYZ":i.set(c*b,c*f,o*d,o*l);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Tn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const mt={DEG2RAD:ar,RAD2DEG:Cs,generateUUID:An,clamp:rt,euclideanModulo:el,mapLinear:_p,inverseLerp:yp,lerp:or,damp:Mp,pingpong:Sp,smoothstep:wp,smootherstep:Ep,randInt:Tp,randFloat:Ap,randFloatSpread:Rp,seededRandom:Cp,degToRad:Pp,radToDeg:Dp,isPowerOfTwo:Lp,ceilPowerOfTwo:Ip,floorPowerOfTwo:Np,setQuaternionFromProperEuler:Fp,normalize:ft,denormalize:Tn},Tl=class Tl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Tl.prototype.isVector2=!0;let Ve=Tl;class qn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3],u=r[a+0],f=r[a+1],b=r[a+2],v=r[a+3];if(h!==v||c!==u||l!==f||d!==b){let m=c*u+l*f+d*b+h*v;m<0&&(u=-u,f=-f,b=-b,v=-v,m=-m);let p=1-o;if(m<.9995){const y=Math.acos(m),M=Math.sin(y);p=Math.sin(p*y)/M,o=Math.sin(o*y)/M,c=c*p+u*o,l=l*p+f*o,d=d*p+b*o,h=h*p+v*o}else{c=c*p+u*o,l=l*p+f*o,d=d*p+b*o,h=h*p+v*o;const y=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=y,l*=y,d*=y,h*=y}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],d=n[s+3],h=r[a],u=r[a+1],f=r[a+2],b=r[a+3];return e[t]=o*b+d*h+c*f-l*u,e[t+1]=c*b+d*u+l*h-o*f,e[t+2]=l*b+d*f+o*u-c*h,e[t+3]=d*b-o*h-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(s/2),h=o(r/2),u=c(n/2),f=c(s/2),b=c(r/2);switch(a){case"XYZ":this._x=u*d*h+l*f*b,this._y=l*f*h-u*d*b,this._z=l*d*b+u*f*h,this._w=l*d*h-u*f*b;break;case"YXZ":this._x=u*d*h+l*f*b,this._y=l*f*h-u*d*b,this._z=l*d*b-u*f*h,this._w=l*d*h+u*f*b;break;case"ZXY":this._x=u*d*h-l*f*b,this._y=l*f*h+u*d*b,this._z=l*d*b+u*f*h,this._w=l*d*h-u*f*b;break;case"ZYX":this._x=u*d*h-l*f*b,this._y=l*f*h+u*d*b,this._z=l*d*b-u*f*h,this._w=l*d*h+u*f*b;break;case"YZX":this._x=u*d*h+l*f*b,this._y=l*f*h+u*d*b,this._z=l*d*b-u*f*h,this._w=l*d*h-u*f*b;break;case"XZY":this._x=u*d*h-l*f*b,this._y=l*f*h-u*d*b,this._z=l*d*b+u*f*h,this._w=l*d*h+u*f*b;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],h=t[10],u=n+o+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(d-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+a*o+s*l-r*c,this._y=s*d+a*c+r*o-n*l,this._z=r*d+a*l+n*c-s*o,this._w=a*d-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Al=class Al{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),d=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*d,this.y=n+c*d+o*l-r*h,this.z=s+c*h+r*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qa.copy(this).projectOnVector(e),this.sub(qa)}reflect(e){return this.sub(qa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Al.prototype.isVector3=!0;let F=Al;const qa=new F,nd=new qn,Rl=class Rl{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],f=n[5],b=n[8],v=s[0],m=s[3],p=s[6],y=s[1],M=s[4],g=s[7],x=s[2],S=s[5],w=s[8];return r[0]=a*v+o*y+c*x,r[3]=a*m+o*M+c*S,r[6]=a*p+o*g+c*w,r[1]=l*v+d*y+h*x,r[4]=l*m+d*M+h*S,r[7]=l*p+d*g+h*w,r[2]=u*v+f*y+b*x,r[5]=u*m+f*M+b*S,r[8]=u*p+f*g+b*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-n*r*d+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=d*a-o*l,u=o*c-d*r,f=l*r-a*c,b=t*h+n*u+s*f;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/b;return e[0]=h*v,e[1]=(s*l-d*n)*v,e[2]=(o*n-s*a)*v,e[3]=u*v,e[4]=(d*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Ms("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xa.makeScale(e,t)),this}rotate(e){return Ms("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xa.makeRotation(-e)),this}translate(e,t){return Ms("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Rl.prototype.isMatrix3=!0;let Ze=Rl;const Xa=new Ze,id=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sd=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Up(){const i={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ut&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ms("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ms("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hn]:{primaries:e,whitePoint:n,transfer:va,toXYZ:id,fromXYZ:sd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:id,fromXYZ:sd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),i}const st=Up();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let es;class Op{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{es===void 0&&(es=gr("canvas")),es.width=e.width,es.height=e.height;const s=es.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=es}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=gr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ni(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ni(t[n]/255)*255):t[n]=ni(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let kp=0;class tl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=An(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ja(s[a].image)):r.push(ja(s[a]))}else r=ja(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ja(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Op.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}let Bp=0;const Ka=new F;class kt extends Yi{constructor(e=kt.DEFAULT_IMAGE,t=kt.DEFAULT_MAPPING,n=Bn,s=Bn,r=Tt,a=zn,o=rn,c=nn,l=kt.DEFAULT_ANISOTROPY,d=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=An(),this.name="",this.source=new tl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ka).x}get height(){return this.source.getSize(Ka).y}get depth(){return this.source.getSize(Ka).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vn:e.x=e.x-Math.floor(e.x);break;case Bn:e.x=e.x<0?0:1;break;case ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vn:e.y=e.y-Math.floor(e.y);break;case Bn:e.y=e.y<0?0:1;break;case ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=cu;kt.DEFAULT_ANISOTROPY=1;const Cl=class Cl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],b=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(b-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(b+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,g=(f+1)/2,x=(p+1)/2,S=(d+u)/4,w=(h+v)/4,_=(b+m)/4;return M>g&&M>x?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=w/n):g>x?g<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),n=S/s,r=_/s):x<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(x),n=w/r,s=_/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-b)*(m-b)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(m-b)/y,this.y=(h-v)/y,this.z=(u-d)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Cl.prototype.isVector4=!0;let at=Cl;class zp extends Yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:n.depth},r=new kt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Tt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new tl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Lt extends zp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class xu extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _u extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Aa=class Aa{constructor(e,t,n,s,r,a,o,c,l,d,h,u,f,b,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,d,h,u,f,b,v,m)}set(e,t,n,s,r,a,o,c,l,d,h,u,f,b,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=b,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Aa().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/ts.setFromMatrixColumn(e,0).length(),r=1/ts.setFromMatrixColumn(e,1).length(),a=1/ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const u=a*d,f=a*h,b=o*d,v=o*h;t[0]=c*d,t[4]=-c*h,t[8]=l,t[1]=f+b*l,t[5]=u-v*l,t[9]=-o*c,t[2]=v-u*l,t[6]=b+f*l,t[10]=a*c}else if(e.order==="YXZ"){const u=c*d,f=c*h,b=l*d,v=l*h;t[0]=u+v*o,t[4]=b*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=f*o-b,t[6]=v+u*o,t[10]=a*c}else if(e.order==="ZXY"){const u=c*d,f=c*h,b=l*d,v=l*h;t[0]=u-v*o,t[4]=-a*h,t[8]=b+f*o,t[1]=f+b*o,t[5]=a*d,t[9]=v-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const u=a*d,f=a*h,b=o*d,v=o*h;t[0]=c*d,t[4]=b*l-f,t[8]=u*l+v,t[1]=c*h,t[5]=v*l+u,t[9]=f*l-b,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const u=a*c,f=a*l,b=o*c,v=o*l;t[0]=c*d,t[4]=v-u*h,t[8]=b*h+f,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=f*h+b,t[10]=u-v*h}else if(e.order==="XZY"){const u=a*c,f=a*l,b=o*c,v=o*l;t[0]=c*d,t[4]=-h,t[8]=l*d,t[1]=u*h+v,t[5]=a*d,t[9]=f*h-b,t[2]=b*h-f,t[6]=o*d,t[10]=v*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gp,e,Vp)}lookAt(e,t,n){const s=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),hi.crossVectors(n,an),hi.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),hi.crossVectors(n,an)),hi.normalize(),Ar.crossVectors(an,hi),s[0]=hi.x,s[4]=Ar.x,s[8]=an.x,s[1]=hi.y,s[5]=Ar.y,s[9]=an.y,s[2]=hi.z,s[6]=Ar.z,s[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],f=n[13],b=n[2],v=n[6],m=n[10],p=n[14],y=n[3],M=n[7],g=n[11],x=n[15],S=s[0],w=s[4],_=s[8],T=s[12],R=s[1],C=s[5],I=s[9],O=s[13],D=s[2],P=s[6],U=s[10],k=s[14],H=s[3],N=s[7],q=s[11],Y=s[15];return r[0]=a*S+o*R+c*D+l*H,r[4]=a*w+o*C+c*P+l*N,r[8]=a*_+o*I+c*U+l*q,r[12]=a*T+o*O+c*k+l*Y,r[1]=d*S+h*R+u*D+f*H,r[5]=d*w+h*C+u*P+f*N,r[9]=d*_+h*I+u*U+f*q,r[13]=d*T+h*O+u*k+f*Y,r[2]=b*S+v*R+m*D+p*H,r[6]=b*w+v*C+m*P+p*N,r[10]=b*_+v*I+m*U+p*q,r[14]=b*T+v*O+m*k+p*Y,r[3]=y*S+M*R+g*D+x*H,r[7]=y*w+M*C+g*P+x*N,r[11]=y*_+M*I+g*U+x*q,r[15]=y*T+M*O+g*k+x*Y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],h=e[6],u=e[10],f=e[14],b=e[3],v=e[7],m=e[11],p=e[15],y=c*f-l*u,M=o*f-l*h,g=o*u-c*h,x=a*f-l*d,S=a*u-c*d,w=a*h-o*d;return t*(v*y-m*M+p*g)-n*(b*y-m*x+p*S)+s*(b*M-v*x+p*w)-r*(b*g-v*S+m*w)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(a*d-o*l)-n*(r*d-o*c)+s*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=e[9],u=e[10],f=e[11],b=e[12],v=e[13],m=e[14],p=e[15],y=t*o-n*a,M=t*c-s*a,g=t*l-r*a,x=n*c-s*o,S=n*l-r*o,w=s*l-r*c,_=d*v-h*b,T=d*m-u*b,R=d*p-f*b,C=h*m-u*v,I=h*p-f*v,O=u*p-f*m,D=y*O-M*I+g*C+x*R-S*T+w*_;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/D;return e[0]=(o*O-c*I+l*C)*P,e[1]=(s*I-n*O-r*C)*P,e[2]=(v*w-m*S+p*x)*P,e[3]=(u*S-h*w-f*x)*P,e[4]=(c*R-a*O-l*T)*P,e[5]=(t*O-s*R+r*T)*P,e[6]=(m*g-b*w-p*M)*P,e[7]=(d*w-u*g+f*M)*P,e[8]=(a*I-o*R+l*_)*P,e[9]=(n*R-t*I-r*_)*P,e[10]=(b*S-v*g+p*y)*P,e[11]=(h*g-d*S-f*y)*P,e[12]=(o*T-a*C-c*_)*P,e[13]=(t*C-n*T+s*_)*P,e[14]=(v*M-b*x-m*y)*P,e[15]=(d*x-h*M+u*y)*P,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,d=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+n,d*c-s*a,0,l*c-s*o,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,d=a+a,h=o+o,u=r*l,f=r*d,b=r*h,v=a*d,m=a*h,p=o*h,y=c*l,M=c*d,g=c*h,x=n.x,S=n.y,w=n.z;return s[0]=(1-(v+p))*x,s[1]=(f+g)*x,s[2]=(b-M)*x,s[3]=0,s[4]=(f-g)*S,s[5]=(1-(u+p))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(b+M)*w,s[9]=(m-y)*w,s[10]=(1-(u+v))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ts.set(s[0],s[1],s[2]).length();const o=ts.set(s[4],s[5],s[6]).length(),c=ts.set(s[8],s[9],s[10]).length();r<0&&(a=-a),_n.copy(this);const l=1/a,d=1/o,h=1/c;return _n.elements[0]*=l,_n.elements[1]*=l,_n.elements[2]*=l,_n.elements[4]*=d,_n.elements[5]*=d,_n.elements[6]*=d,_n.elements[8]*=h,_n.elements[9]*=h,_n.elements[10]*=h,t.setFromRotationMatrix(_n),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Gn,c=!1){const l=this.elements,d=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let b,v;if(c)b=r/(a-r),v=a*r/(a-r);else if(o===Gn)b=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===mr)b=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=b,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Gn,c=!1){const l=this.elements,d=2/(t-e),h=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s);let b,v;if(c)b=1/(a-r),v=a/(a-r);else if(o===Gn)b=-2/(a-r),v=-(a+r)/(a-r);else if(o===mr)b=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=b,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Aa.prototype.isMatrix4=!0;let Xe=Aa;const ts=new F,_n=new Xe,Gp=new F(0,0,0),Vp=new F(1,1,1),hi=new F,Ar=new F,an=new F,rd=new Xe,ad=new qn;class Wn{constructor(e=0,t=0,n=0,s=Wn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ad.setFromEuler(this),this.setFromQuaternion(ad,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wn.DEFAULT_ORDER="XYZ";class nl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Hp=0;const od=new F,ns=new qn,Xn=new Xe,Rr=new F,zs=new F,Wp=new F,qp=new qn,cd=new F(1,0,0),ld=new F(0,1,0),dd=new F(0,0,1),hd={type:"added"},Xp={type:"removed"},is={type:"childadded",child:null},Ya={type:"childremoved",child:null};class St extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=St.DEFAULT_UP.clone();const e=new F,t=new Wn,n=new qn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Ze}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=St.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.multiply(ns),this}rotateOnWorldAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.premultiply(ns),this}rotateX(e){return this.rotateOnAxis(cd,e)}rotateY(e){return this.rotateOnAxis(ld,e)}rotateZ(e){return this.rotateOnAxis(dd,e)}translateOnAxis(e,t){return od.copy(e).applyQuaternion(this.quaternion),this.position.add(od.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cd,e)}translateY(e){return this.translateOnAxis(ld,e)}translateZ(e){return this.translateOnAxis(dd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Rr.copy(e):Rr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(zs,Rr,this.up):Xn.lookAt(Rr,zs,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),ns.setFromRotationMatrix(Xn),this.quaternion.premultiply(ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hd),is.child=e,this.dispatchEvent(is),is.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xp),Ya.child=e,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hd),is.child=e,this.dispatchEvent(is),is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,e,Wp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,qp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),h=a(e.shapes),u=a(e.skeletons),f=a(e.animations),b=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),b.length>0&&(n.nodes=b)}return n.object=s,n;function a(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}St.DEFAULT_UP=new F(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class gn extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jp={type:"move"};class Ja{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,b=.005;l.inputState.pinching&&u>f+b?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-b&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new gn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function Za(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Pe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=el(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Za(a,r,e+1/3),this.g=Za(a,r,e),this.b=Za(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){const n=yu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return st.workingToColorSpace(Wt.copy(this),e),Math.round(rt(Wt.r*255,0,255))*65536+Math.round(rt(Wt.g*255,0,255))*256+Math.round(rt(Wt.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Wt.copy(this),t);const n=Wt.r,s=Wt.g,r=Wt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const d=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=d<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=It){st.workingToColorSpace(Wt.copy(this),e);const t=Wt.r,n=Wt.g,s=Wt.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(Cr);const n=or(ui.h,Cr.h,t),s=or(ui.s,Cr.s,t),r=or(ui.l,Cr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wt=new Pe;Pe.NAMES=yu;class La extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const yn=new F,jn=new F,$a=new F,Kn=new F,ss=new F,rs=new F,ud=new F,Qa=new F,eo=new F,to=new F,no=new at,io=new at,so=new at;class sn{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yn.subVectors(e,t),s.cross(yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yn.subVectors(s,t),jn.subVectors(n,t),$a.subVectors(e,t);const a=yn.dot(yn),o=yn.dot(jn),c=yn.dot($a),l=jn.dot(jn),d=jn.dot($a),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const u=1/h,f=(l*c-o*d)*u,b=(a*d-o*c)*u;return r.set(1-f-b,b,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Kn.x),c.addScaledVector(a,Kn.y),c.addScaledVector(o,Kn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return no.setScalar(0),io.setScalar(0),so.setScalar(0),no.fromBufferAttribute(e,t),io.fromBufferAttribute(e,n),so.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(no,r.x),a.addScaledVector(io,r.y),a.addScaledVector(so,r.z),a}static isFrontFacing(e,t,n,s){return yn.subVectors(n,t),jn.subVectors(e,t),yn.cross(jn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),yn.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return sn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;ss.subVectors(s,n),rs.subVectors(r,n),Qa.subVectors(e,n);const c=ss.dot(Qa),l=rs.dot(Qa);if(c<=0&&l<=0)return t.copy(n);eo.subVectors(e,s);const d=ss.dot(eo),h=rs.dot(eo);if(d>=0&&h<=d)return t.copy(s);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(ss,a);to.subVectors(e,r);const f=ss.dot(to),b=rs.dot(to);if(b>=0&&f<=b)return t.copy(r);const v=f*l-c*b;if(v<=0&&l>=0&&b<=0)return o=l/(l-b),t.copy(n).addScaledVector(rs,o);const m=d*b-f*h;if(m<=0&&h-d>=0&&f-b>=0)return ud.subVectors(r,s),o=(h-d)/(h-d+(f-b)),t.copy(s).addScaledVector(ud,o);const p=1/(m+v+u);return a=v*p,o=u*p,t.copy(n).addScaledVector(ss,a).addScaledVector(rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Gt{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pr.copy(n.boundingBox)),Pr.applyMatrix4(e.matrixWorld),this.union(Pr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gs),Dr.subVectors(this.max,Gs),as.subVectors(e.a,Gs),os.subVectors(e.b,Gs),cs.subVectors(e.c,Gs),fi.subVectors(os,as),pi.subVectors(cs,os),Li.subVectors(as,cs);let t=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Li.z,Li.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Li.z,0,-Li.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Li.y,Li.x,0];return!ro(t,as,os,cs,Dr)||(t=[1,0,0,0,1,0,0,0,1],!ro(t,as,os,cs,Dr))?!1:(Lr.crossVectors(fi,pi),t=[Lr.x,Lr.y,Lr.z],ro(t,as,os,cs,Dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Yn=[new F,new F,new F,new F,new F,new F,new F,new F],Mn=new F,Pr=new Gt,as=new F,os=new F,cs=new F,fi=new F,pi=new F,Li=new F,Gs=new F,Dr=new F,Lr=new F,Ii=new F;function ro(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ii.fromArray(i,r);const o=s.x*Math.abs(Ii.x)+s.y*Math.abs(Ii.y)+s.z*Math.abs(Ii.z),c=e.dot(Ii),l=t.dot(Ii),d=n.dot(Ii);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const Dt=new F,Ir=new Ve;let Kp=0;class Bt extends Yi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bu,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ir.fromBufferAttribute(this,t),Ir.applyMatrix3(e),this.setXY(t,Ir.x,Ir.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Tn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Tn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Tn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Tn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Mu extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Su extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Kt extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Yp=new Gt,Vs=new F,ao=new F;class Rn{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Yp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vs.subVectors(e,this.center);const t=Vs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Vs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vs.copy(e.center).add(ao)),this.expandByPoint(Vs.copy(e.center).sub(ao))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Jp=0;const fn=new Xe,oo=new St,ls=new F,on=new Gt,Hs=new Gt,Ut=new F;class Qt extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mp(e)?Su:Mu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,n){return fn.makeTranslation(e,t,n),this.applyMatrix4(fn),this}scale(e,t,n){return fn.makeScale(e,t,n),this.applyMatrix4(fn),this}lookAt(e){return oo.lookAt(e),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gt);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Hs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(on.min,Hs.min),on.expandByPoint(Ut),Ut.addVectors(on.max,Hs.max),on.expandByPoint(Ut)):(on.expandByPoint(Hs.min),on.expandByPoint(Hs.max))}on.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ut.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ut));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)Ut.fromBufferAttribute(o,l),c&&(ls.fromBufferAttribute(e,l),Ut.add(ls)),s=Math.max(s,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[];for(let _=0;_<n.count;_++)o[_]=new F,c[_]=new F;const l=new F,d=new F,h=new F,u=new Ve,f=new Ve,b=new Ve,v=new F,m=new F;function p(_,T,R){l.fromBufferAttribute(n,_),d.fromBufferAttribute(n,T),h.fromBufferAttribute(n,R),u.fromBufferAttribute(r,_),f.fromBufferAttribute(r,T),b.fromBufferAttribute(r,R),d.sub(l),h.sub(l),f.sub(u),b.sub(u);const C=1/(f.x*b.y-b.x*f.y);isFinite(C)&&(v.copy(d).multiplyScalar(b.y).addScaledVector(h,-f.y).multiplyScalar(C),m.copy(h).multiplyScalar(f.x).addScaledVector(d,-b.x).multiplyScalar(C),o[_].add(v),o[T].add(v),o[R].add(v),c[_].add(m),c[T].add(m),c[R].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let _=0,T=y.length;_<T;++_){const R=y[_],C=R.start,I=R.count;for(let O=C,D=C+I;O<D;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const M=new F,g=new F,x=new F,S=new F;function w(_){x.fromBufferAttribute(s,_),S.copy(x);const T=o[_];M.copy(T),M.sub(x.multiplyScalar(x.dot(T))).normalize(),g.crossVectors(S,T);const C=g.dot(c[_])<0?-1:1;a.setXYZW(_,M.x,M.y,M.z,C)}for(let _=0,T=y.length;_<T;++_){const R=y[_],C=R.start,I=R.count;for(let O=C,D=C+I;O<D;O+=3)w(e.getX(O+0)),w(e.getX(O+1)),w(e.getX(O+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new F,r=new F,a=new F,o=new F,c=new F,l=new F,d=new F,h=new F;if(e)for(let u=0,f=e.count;u<f;u+=3){const b=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,b),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),o.fromBufferAttribute(n,b),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(d),c.add(d),l.add(d),n.setXYZ(b,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,h=o.normalized,u=new l.constructor(c.length*d);let f=0,b=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*d;for(let p=0;p<d;p++)u[b++]=l[f++]}return new Bt(u,d,h)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Qt,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let d=0,h=l.length;d<h;d++){const u=l[d],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const f=l[h];d.push(f.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(t))}const r=e.morphAttributes;for(const l in r){const d=[],h=r[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,d=a.length;l<d;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bu,this.updateRanges=[],this.version=0,this.uuid=An()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}}const Zt=new F;class il{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Tn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Tn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Tn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Tn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){xa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new il(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const co=new F,$p=new F,Qp=new Ze;class Un{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=co.subVectors(n,t).cross($p.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(co),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Qp.getNormalMatrix(e),s=this.coplanarPoint(co).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let em=0;class bn extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=An(),this.name="",this.type="Material",this.blending=rr,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$h,this.blendDst=Qh,this.blendEquation=kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wa,this.stencilZFail=Wa,this.stencilZPass=Wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Un().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Jn=new F,lo=new F,Nr=new F,Fr=new F;class wr{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){lo.copy(e).add(t).multiplyScalar(.5),Nr.copy(t).sub(e).normalize(),Fr.copy(this.origin).sub(lo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Nr),o=Fr.dot(this.direction),c=-Fr.dot(Nr),l=Fr.lengthSq(),d=Math.abs(1-a*a);let h,u,f,b;if(d>0)if(h=a*c-o,u=a*o-c,b=r*d,h>=0)if(u>=-b)if(u<=b){const v=1/d;h*=v,u*=v,f=h*(h+a*u+2*o)+u*(a*h+u+2*c)+l}else u=r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;else u<=-b?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l):u<=b?(h=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(lo).addScaledVector(Nr,u),f}intersectSphere(e,t){if(e.radius<0)return null;Jn.subVectors(e.center,this.origin);const n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),d>=0?(r=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,h=e.x-a.x,u=e.y-a.y,f=e.z-a.z,b=t.x-a.x,v=t.y-a.y,m=t.z-a.z,p=n.x-a.x,y=n.y-a.y,M=n.z-a.z,g=Math.abs(c),x=Math.abs(l),S=Math.abs(d);let w,_,T,R,C,I,O,D,P,U,k,H;if(g>=x&&g>=S?(T=c,I=h,P=b,H=p,c>=0?(w=l,_=d,R=u,C=f,O=v,D=m,U=y,k=M):(w=d,_=l,R=f,C=u,O=m,D=v,U=M,k=y)):x>=S?(T=l,I=u,P=v,H=y,l>=0?(w=d,_=c,R=f,C=h,O=m,D=b,U=M,k=p):(w=c,_=d,R=h,C=f,O=b,D=m,U=p,k=M)):(T=d,I=f,P=m,H=M,d>=0?(w=c,_=l,R=h,C=u,O=b,D=v,U=p,k=y):(w=l,_=c,R=u,C=h,O=v,D=b,U=y,k=p)),T===0)return null;const N=w/T,q=_/T,Y=1/T,le=R-N*I,se=C-q*I,Ee=O-N*P,oe=D-q*P,he=U-N*H,W=k-q*H,J=he*oe-W*Ee,ie=le*W-se*he,de=Ee*se-oe*le;if(s){if(J<0||ie<0||de<0)return null}else if((J<0||ie<0||de<0)&&(J>0||ie>0||de>0))return null;const ae=J+ie+de;if(ae===0)return null;const Se=Y*(J*I+ie*P+de*H);return(ae>0?Se<0:Se>0)?null:this.at(Se/ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class wi extends bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const fd=new Xe,Ni=new wr,Ur=new Rn,pd=new F,Or=new F,kr=new F,Br=new F,ho=new F,zr=new F,md=new F,Gr=new F;class bt extends St{constructor(e=new Qt,t=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){zr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const d=o[c],h=r[c];d!==0&&(ho.fromBufferAttribute(h,e),a?zr.addScaledVector(ho,d):zr.addScaledVector(ho.sub(t),d))}t.add(zr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(r),Ni.copy(e.ray).recast(e.near),!(Ur.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Ur,pd)===null||Ni.origin.distanceToSquared(pd)>(e.far-e.near)**2))&&(fd.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(fd),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let b=0,v=u.length;b<v;b++){const m=u[b],p=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let g=y,x=M;g<x;g+=3){const S=o.getX(g),w=o.getX(g+1),_=o.getX(g+2);s=Vr(this,p,e,n,l,d,h,S,w,_),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const b=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=b,p=v;m<p;m+=3){const y=o.getX(m),M=o.getX(m+1),g=o.getX(m+2);s=Vr(this,a,e,n,l,d,h,y,M,g),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let b=0,v=u.length;b<v;b++){const m=u[b],p=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let g=y,x=M;g<x;g+=3){const S=g,w=g+1,_=g+2;s=Vr(this,p,e,n,l,d,h,S,w,_),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const b=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=b,p=v;m<p;m+=3){const y=m,M=m+1,g=m+2;s=Vr(this,a,e,n,l,d,h,y,M,g),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function tm(i,e,t,n,s,r,a,o){let c;if(e.side===jt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Ai,o),c===null)return null;Gr.copy(o),Gr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Gr);return l<t.near||l>t.far?null:{distance:l,point:Gr.clone(),object:i}}function Vr(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Or),i.getVertexPosition(c,kr),i.getVertexPosition(l,Br);const d=tm(i,e,t,n,Or,kr,Br,md);if(d){const h=new F;sn.getBarycoord(md,Or,kr,Br,h),s&&(d.uv=sn.getInterpolatedAttribute(s,o,c,l,h,new Ve)),r&&(d.uv1=sn.getInterpolatedAttribute(r,o,c,l,h,new Ve)),a&&(d.normal=sn.getInterpolatedAttribute(a,o,c,l,h,new F),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new F,materialIndex:0};sn.getNormal(Or,kr,Br,u.normal),d.face=u,d.barycoord=h}return d}const Ws=new at,gd=new at,bd=new at,nm=new at,vd=new Xe,Hr=new F,uo=new Rn,xd=new Xe,fo=new wr;class im extends bt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Kl,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gt),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Hr),this.boundingBox.expandByPoint(Hr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Hr),this.boundingSphere.expandByPoint(Hr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(s),e.ray.intersectsSphere(uo)!==!1&&(xd.copy(s).invert(),fo.copy(e.ray).applyMatrix4(xd),!(this.boundingBox!==null&&fo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,fo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Kl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===np?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;gd.fromBufferAttribute(s.attributes.skinIndex,e),bd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ws.copy(t),t.set(0,0,0,0)):(Ws.set(...t,1),t.set(0,0,0)),Ws.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=bd.getComponent(r);if(a!==0){const o=gd.getComponent(r);vd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(nm.copy(Ws).applyMatrix4(vd),a)}}return t.isVector4&&(t.w=Ws.w),t.applyMatrix4(this.bindMatrixInverse)}}class wu extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ci extends kt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Et,d=Et,h,u){super(null,a,o,c,l,d,s,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const _d=new Xe,sm=new Xe;class sl{constructor(e=[],t=[]){this.uuid=An(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:sm;_d.multiplyMatrices(o,t[r]),_d.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new sl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Ci(t,e,e,rn,dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Ge("Skeleton: No bone found with UUID:",r),a=new wu),this.bones.push(a),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class br extends Bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ds=new Xe,yd=new Xe,Wr=[],Md=new Gt,rm=new Xe,qs=new bt,Xs=new Rn;class rl extends bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new br(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,rm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),Md.copy(e.boundingBox).applyMatrix4(ds),this.boundingBox.union(Md)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),Xs.copy(e.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(Xs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(n),e.ray.intersectsSphere(Xs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ds),yd.multiplyMatrices(n,ds),qs.matrixWorld=yd,qs.raycast(e,Wr);for(let a=0,o=Wr.length;a<o;a++){const c=Wr[a];c.instanceId=r,c.object=this,t.push(c)}Wr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ci(new Float32Array(s*this.count),s,this.count,Da,dn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Fi=new Rn,am=new Ve(.5,.5),qr=new F;class Is{constructor(e=new Un,t=new Un,n=new Un,s=new Un,r=new Un,a=new Un){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],h=r[5],u=r[6],f=r[7],b=r[8],v=r[9],m=r[10],p=r[11],y=r[12],M=r[13],g=r[14],x=r[15];if(s[0].setComponents(l-a,f-d,p-b,x-y).normalize(),s[1].setComponents(l+a,f+d,p+b,x+y).normalize(),s[2].setComponents(l+o,f+h,p+v,x+M).normalize(),s[3].setComponents(l-o,f-h,p-v,x-M).normalize(),n)s[4].setComponents(c,u,m,g).normalize(),s[5].setComponents(l-c,f-u,p-m,x-g).normalize();else if(s[4].setComponents(l-c,f-u,p-m,x-g).normalize(),t===Gn)s[5].setComponents(l+c,f+u,p+m,x+g).normalize();else if(t===mr)s[5].setComponents(c,u,m,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(e){Fi.center.set(0,0,0);const t=am.distanceTo(e.center);return Fi.radius=.7071067811865476+t,Fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(qr.x=s.normal.x>0?e.max.x:e.min.x,qr.y=s.normal.y>0?e.max.y:e.min.y,qr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Eu extends bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const _a=new F,ya=new F,Sd=new Xe,js=new wr,Xr=new Rn,po=new F,wd=new F;class al extends St{constructor(e=new Qt,t=new Eu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)_a.fromBufferAttribute(t,s-1),ya.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=_a.distanceTo(ya);e.setAttribute("lineDistance",new Kt(n,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(s),Xr.radius+=r,e.ray.intersectsSphere(Xr)===!1)return;Sd.copy(s).invert(),js.copy(e.ray).applyMatrix4(Sd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){const f=Math.max(0,a.start),b=Math.min(d.count,a.start+a.count);for(let v=f,m=b-1;v<m;v+=l){const p=d.getX(v),y=d.getX(v+1),M=jr(this,e,js,c,p,y,v);M&&t.push(M)}if(this.isLineLoop){const v=d.getX(b-1),m=d.getX(f),p=jr(this,e,js,c,v,m,b-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),b=Math.min(u.count,a.start+a.count);for(let v=f,m=b-1;v<m;v+=l){const p=jr(this,e,js,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=jr(this,e,js,c,b-1,f,b-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function jr(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(_a.fromBufferAttribute(o,s),ya.fromBufferAttribute(o,r),t.distanceSqToSegment(_a,ya,po,wd)>n)return;po.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(po);if(!(l<e.near||l>e.far))return{distance:l,point:wd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Ed=new F,Td=new F;class om extends al{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ed.fromBufferAttribute(t,s),Td.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ed.distanceTo(Td);e.setAttribute("lineDistance",new Kt(n,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class cm extends al{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Tu extends bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ad=new Xe,Mc=new wr,Kr=new Rn,Yr=new F;class lm extends St{constructor(e=new Qt,t=new Tu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(s),Kr.radius+=r,e.ray.intersectsSphere(Kr)===!1)return;Ad.copy(s).invert(),Mc.copy(e.ray).applyMatrix4(Ad);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let b=u,v=f;b<v;b++){const m=l.getX(b);Yr.fromBufferAttribute(h,m),Rd(Yr,m,c,s,e,t,this)}}else{const u=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let b=u,v=f;b<v;b++)Yr.fromBufferAttribute(h,b),Rd(Yr,b,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Rd(i,e,t,n,s,r,a){const o=Mc.distanceSqToPoint(i);if(o<t){const c=new F;Mc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Au extends kt{constructor(e=[],t=Xi,n,s,r,a,o,c,l,d){super(e,t,n,s,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class si extends kt{constructor(e,t,n=Hn,s,r,a,o=Et,c=Et,l,d=ii,h=1){if(d!==ii&&d!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:h};super(u,s,r,a,o,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class dm extends si{constructor(e,t=Hn,n=Xi,s,r,a=Et,o=Et,c,l=ii){const d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ru extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Pi extends Qt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],d=[],h=[];let u=0,f=0;b("z","y","x",-1,-1,n,t,e,a,r,0),b("z","y","x",1,-1,n,t,-e,a,r,1),b("x","z","y",1,1,e,n,t,s,a,2),b("x","z","y",1,-1,e,n,-t,s,a,3),b("x","y","z",1,-1,e,t,n,s,r,4),b("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(h,2));function b(v,m,p,y,M,g,x,S,w,_,T){const R=g/w,C=x/_,I=g/2,O=x/2,D=S/2,P=w+1,U=_+1;let k=0,H=0;const N=new F;for(let q=0;q<U;q++){const Y=q*C-O;for(let le=0;le<P;le++){const se=le*R-I;N[v]=se*y,N[m]=Y*M,N[p]=D,l.push(N.x,N.y,N.z),N[v]=0,N[m]=0,N[p]=S>0?1:-1,d.push(N.x,N.y,N.z),h.push(le/w),h.push(1-q/_),k+=1}}for(let q=0;q<_;q++)for(let Y=0;Y<w;Y++){const le=u+Y+P*q,se=u+Y+P*(q+1),Ee=u+(Y+1)+P*(q+1),oe=u+(Y+1)+P*q;c.push(le,se,oe),c.push(se,Ee,oe),H+=6}o.addGroup(f,H,T),f+=H,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ol extends Qt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new F,d=new Ve;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){const f=n+h/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),d.x=(a[u]/e+1)/2,d.y=(a[u+1]/e+1)/2,c.push(d.x,d.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(o,3)),this.setAttribute("uv",new Kt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ol(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ji extends Qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,d=c+1,h=e/o,u=t/c,f=[],b=[],v=[],m=[];for(let p=0;p<d;p++){const y=p*u-a;for(let M=0;M<l;M++){const g=M*h-r;b.push(g,-y,0),v.push(0,0,1),m.push(M/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){const M=y+l*p,g=y+l*(p+1),x=y+1+l*(p+1),S=y+1+l*p;f.push(M,g,S),f.push(g,x,S)}this.setIndex(f),this.setAttribute("position",new Kt(b,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ji(e.width,e.height,e.widthSegments,e.heightSegments)}}function Ps(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Cd(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Cd(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function $t(i){const e={};for(let t=0;t<i.length;t++){const n=Ps(i[t]);for(const s in n)e[s]=n[s]}return e}function Cd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Cu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const Vi={clone:Ps,merge:$t};var um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class At extends bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=um,this.fragmentShader=fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ps(e.uniforms),this.uniformsGroups=hm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Pe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new at().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class pm extends At{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ds extends bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pr,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Cn extends Ds{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class mm extends bn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pr,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class Sc extends bn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pr,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=qc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Pu extends bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class gm extends bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function vi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function da(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function bm(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Pd(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function vm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Ns{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class xm extends Ns{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jl,endingEnd:Jl}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zl:r=e,o=2*t-n;break;case $l:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zl:a=e,c=2*n-t;break;case $l:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}const l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,b=(n-t)/(s-t),v=b*b,m=v*b,p=-u*m+2*u*v-u*b,y=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*b+1,M=(-1-f)*m+(1.5+f)*v+.5*b,g=f*m-f*v;for(let x=0;x!==o;++x)r[x]=p*a[d+x]+y*a[l+x]+M*a[c+x]+g*a[h+x];return r}}class _m extends Ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(n-t)/(s-t),h=1-d;for(let u=0;u!==o;++u)r[u]=a[l+u]*h+a[c+u]*d;return r}}class ym extends Ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Mm extends Ns{interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this.inTangents,h=this.outTangents;if(!d||!h){const b=(n-t)/(s-t),v=1-b;for(let m=0;m!==o;++m)r[m]=a[l+m]*v+a[c+m]*b;return r}const u=o*2,f=e-1;for(let b=0;b!==o;++b){const v=a[l+b],m=a[c+b],p=f*u+b*2,y=h[p],M=h[p+1],g=e*u+b*2,x=d[g],S=d[g+1],w=wm(n,t,y,x,s);r[b]=Du(w,v,M,S,m)}return r}}function Du(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Sm(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function wm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){const o=Du(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;const c=Sm(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}class Pn{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vi(t,this.TimeBufferType),this.values=vi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vi(e.times,Array),values:vi(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),da(e.settings)&&(n.settings={inTangents:vi(e.settings.inTangents,Array),outTangents:vi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ym(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _m(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new Mm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ur:t=this.InterpolantFactoryMethodDiscrete;break;case fr:t=this.InterpolantFactoryMethodLinear;break;case Ha:t=this.InterpolantFactoryMethodSmooth;break;case Yl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return fr;case this.InterpolantFactoryMethodSmooth:return Ha;case this.InterpolantFactoryMethodBezier:return Yl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;da(this.settings)&&(Dd(this.settings.inTangents,e),Dd(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){Je("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Je("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&gp(s))for(let o=0,c=s.length;o!==c;++o){const l=s[o];if(isNaN(l)){Je("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ha,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(s)c=!0;else{const h=o*n,u=h-n,f=h+n;for(let b=0;b!==n;++b){const v=t[h+b];if(v!==t[u+b]||v!==t[f+b]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const h=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,da(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function Dd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=fr;class Fs extends Pn{constructor(e,t,n){super(e,t,n)}}Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=ur;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;class Lu extends Pn{constructor(e,t,n,s){super(e,t,n,s)}}Lu.prototype.ValueTypeName="color";class vr extends Pn{constructor(e,t,n,s){super(e,t,n,s)}}vr.prototype.ValueTypeName="number";class Em extends Ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t);let l=e*o;for(let d=l+o;l!==d;l+=4)qn.slerpFlat(r,0,a,l-o,a,l,c);return r}}class xr extends Pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Em(this.times,this.values,this.getValueSize(),e)}}xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;class Us extends Pn{constructor(e,t,n){super(e,t,n)}}Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=ur;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;class Ma extends Pn{constructor(e,t,n,s){super(e,t,n,s)}}Ma.prototype.ValueTypeName="vector";class Tm{constructor(e="",t=-1,n=[],s=sp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=An(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Rm(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Pn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const d=bm(c);c=Pd(c,1,d),l=Pd(l,1,d),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new vr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],d=l.name.match(r);if(d&&d.length>1){const h=d[1];let u=s[h];u||(s[h]=u=[]),u.push(l)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Am(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return vr;case"vector":case"vector2":case"vector3":case"vector4":return Ma;case"color":return Lu;case"quaternion":return xr;case"bool":case"boolean":return Fs;case"string":return Us}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Rm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Am(i.type);if(i.times===void 0){const n=[],s=[];vm(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),da(i.settings)&&(t.settings={inTangents:vi(i.settings.inTangents,Float32Array),outTangents:vi(i.settings.outTangents,Float32Array)}),t}const ei={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ld(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ld(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ld(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Iu{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){const h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){const f=l[h],b=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return b}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Cm=new Iu;class Os{constructor(e){this.manager=e!==void 0?e:Cm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Os.DEFAULT_MATERIAL_NAME="__DEFAULT";const Zn={};class Pm extends Error{constructor(e,t){super(e),this.response=t}}class cl extends Os{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ei.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Zn[e]!==void 0){Zn[e].push({onLoad:t,onProgress:n,onError:s});return}Zn[e]=[],Zn[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ge("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const d=Zn[e],h=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,b=f!==0;let v=0;const m=new ReadableStream({start(p){y();function y(){h.read().then(({done:M,value:g})=>{if(M)p.close();else{v+=g.byteLength;const x=new ProgressEvent("progress",{lengthComputable:b,loaded:v,total:f});for(let S=0,w=d.length;S<w;S++){const _=d[S];_.onProgress&&_.onProgress(x)}p.enqueue(g),y()}},M=>{p.error(M)})}}});return new Response(m)}else throw new Pm(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return l.json();default:if(o==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(b=>f.decode(b))}}}).then(l=>{ei.add(`file:${e}`,l);const d=Zn[e];delete Zn[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{const d=Zn[e];if(d===void 0)throw this.manager.itemError(e),l;delete Zn[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const hs=new WeakMap;class Dm extends Os{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ei.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=hs.get(a);h===void 0&&(h=[],hs.set(a,h)),h.push({onLoad:t,onError:s})}return a}const o=gr("img");function c(){d(),t&&t(this);const h=hs.get(this)||[];for(let u=0;u<h.length;u++){const f=h[u];f.onLoad&&f.onLoad(this)}hs.delete(this),r.manager.itemEnd(e)}function l(h){d(),s&&s(h),ei.remove(`image:${e}`);const u=hs.get(this)||[];for(let f=0;f<u.length;f++){const b=u[f];b.onError&&b.onError(h)}hs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ei.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class Nu extends Os{constructor(e){super(e)}load(e,t,n,s){const r=new kt,a=new Dm(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Ia extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class ll extends Ia{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const mo=new Xe,Id=new F,Nd=new F;class dl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=nn,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Id.setFromMatrixPosition(e.matrixWorld),t.position.copy(Id),Nd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){mo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(mo,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===mr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(mo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Jr=new F,Zr=new qn,In=new F;class Fu extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Jr,Zr,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jr,Zr,In.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Jr,Zr,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jr,Zr,In.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const mi=new F,Fd=new Ve,Ud=new Ve;class Xt extends Fu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mi.x,mi.y).multiplyScalar(-e/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-e/mi.z)}getViewSize(e,t){return this.getViewBounds(e,Fd,Ud),t.subVectors(Ud,Fd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ar*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Lm extends dl{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Cs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Im extends Ia{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Lm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Nm extends dl{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0}}class hl extends Ia{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Nm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class oi extends Fu{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Fm extends dl{constructor(){super(new oi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ul extends Ia{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new Fm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class cr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const go=new WeakMap;class Um extends Os{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ge("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ge("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ei.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{go.has(a)===!0?(s&&s(go.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ei.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),go.set(c,l),ei.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ei.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const us=-90,fs=1;class Om extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Xt(us,fs,e,t);s.layers=this.layers,this.add(s);const r=new Xt(us,fs,e,t);r.layers=this.layers,this.add(r);const a=new Xt(us,fs,e,t);a.layers=this.layers,this.add(a);const o=new Xt(us,fs,e,t);o.layers=this.layers,this.add(o);const c=new Xt(us,fs,e,t);c.layers=this.layers,this.add(c);const l=new Xt(us,fs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,u,f),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}}class km extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const fl="\\[\\]\\.:\\/",Bm=new RegExp("["+fl+"]","g"),pl="[^"+fl+"]",zm="[^"+fl.replace("\\.","")+"]",Gm=/((?:WC+[\/:])*)/.source.replace("WC",pl),Vm=/(WCOD+)?/.source.replace("WCOD",zm),Hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pl),Wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pl),qm=new RegExp("^"+Gm+Vm+Hm+Wm+"$"),Xm=["material","materials","bones","map"];class jm{constructor(e,t,n){const s=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class pt{constructor(e,t,n){this.path=t,this.parsedPath=n||pt.parseTrackName(t),this.node=pt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new pt.Composite(e,t,n):new pt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bm,"")}static parseTrackName(e){const t=qm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Xm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=pt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[s];if(a===void 0){const l=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}pt.Composite=jm;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Od=new Xe;class ml{constructor(e,t,n=0,s=1/0){this.ray=new wr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new nl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Od.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Od),this}intersectObject(e,t=!0,n=[]){return wc(e,this,n,t),n.sort(kd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)wc(e[s],this,n,t);return n.sort(kd),n}}function kd(i,e){return i.distance-e.distance}function wc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)wc(r[a],e,t,!0)}}const Pl=class Pl{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Pl.prototype.isMatrix2=!0;let Bd=Pl;const zd=new Ve;class Km{constructor(e=new Ve(1/0,1/0),t=new Ve(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=zd.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zd).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}function Gd(i,e,t,n){const s=Ym(n);switch(t){case pu:return i*e;case Da:return i*e/s.components*s.byteLength;case Jc:return i*e/s.components*s.byteLength;case Ki:return i*e*2/s.components*s.byteLength;case Zc:return i*e*2/s.components*s.byteLength;case mu:return i*e*3/s.components*s.byteLength;case rn:return i*e*4/s.components*s.byteLength;case $c:return i*e*4/s.components*s.byteLength;case aa:case oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ca:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xo:case Ko:return Math.max(i,16)*Math.max(e,8)/4;case qo:case jo:return Math.max(i,8)*Math.max(e,8)/2;case Yo:case Jo:case $o:case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zo:case ga:case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case uc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case mc:case gc:case bc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vc:case xc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ba:case _c:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ym(i){switch(i){case nn:case du:return{byteLength:1,components:1};case ji:case hu:case Yt:return{byteLength:2,components:1};case Kc:case Yc:return{byteLength:2,components:4};case Hn:case jc:case dn:return{byteLength:4,components:1};case uu:case fu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wc}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Uu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Jm(i){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const d=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,d);else{h.sort((f,b)=>f.start-b.start);let u=0;for(let f=1;f<h.length;f++){const b=h[u],v=h[f];v.start<=b.start+b.count+1?b.count=Math.max(b.count,v.start+v.count-b.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,b=h.length;f<b;f++){const v=h[f];i.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$m=`#ifdef USE_ALPHAHASH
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
#endif`,Qm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ng=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ig=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,sg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rg=`#ifdef USE_BATCHING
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
#endif`,ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dg=`#ifdef USE_IRIDESCENCE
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
#endif`,hg=`#ifdef USE_BUMPMAP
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_g=`#define PI 3.141592653589793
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
} // validated`,yg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Mg=`vec3 transformedNormal = objectNormal;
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
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Hg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,Yg=`uniform sampler2D dfgLUT;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Jg=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,$g=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qg=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,e0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o0=`#if defined( USE_POINTS_UV )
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
#endif`,c0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,u0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`#ifdef USE_MORPHTARGETS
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
#endif`,p0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_0=`#ifdef USE_NORMALMAP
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
#endif`,y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,N0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U0=`float getShadowMask() {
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
}`,O0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k0=`#ifdef USE_SKINNING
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
#endif`,B0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,G0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#ifdef USE_TRANSMISSION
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$0=`uniform sampler2D t2D;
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ib=`#include <common>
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
}`,sb=`#if DEPTH_PACKING == 3200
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
}`,rb=`#define DISTANCE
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
}`,ab=`#define DISTANCE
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
}`,ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lb=`uniform float scale;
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
}`,db=`uniform vec3 diffuse;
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
}`,hb=`#include <common>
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
}`,ub=`uniform vec3 diffuse;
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
}`,fb=`#define LAMBERT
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
}`,pb=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,mb=`#define MATCAP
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
}`,gb=`#define MATCAP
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
}`,bb=`#define NORMAL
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
}`,vb=`#define NORMAL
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
}`,xb=`#define PHONG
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
}`,_b=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,yb=`#define STANDARD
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
}`,Mb=`#define STANDARD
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
#include <cube_uv_reflection_fragment>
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
}`,Sb=`#define TOON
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
}`,wb=`#define TOON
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
}`,Eb=`uniform float size;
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
}`,Tb=`uniform vec3 diffuse;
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
}`,Ab=`#include <common>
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
}`,Rb=`uniform vec3 color;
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
}`,Cb=`uniform float rotation;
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
}`,Pb=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:Zm,alphahash_pars_fragment:$m,alphamap_fragment:Qm,alphamap_pars_fragment:eg,alphatest_fragment:tg,alphatest_pars_fragment:ng,aomap_fragment:ig,aomap_pars_fragment:sg,batching_pars_vertex:rg,batching_vertex:ag,begin_vertex:og,beginnormal_vertex:cg,bsdfs:lg,iridescence_fragment:dg,bumpmap_pars_fragment:hg,clipping_planes_fragment:ug,clipping_planes_pars_fragment:fg,clipping_planes_pars_vertex:pg,clipping_planes_vertex:mg,color_fragment:gg,color_pars_fragment:bg,color_pars_vertex:vg,color_vertex:xg,common:_g,cube_uv_reflection_fragment:yg,defaultnormal_vertex:Mg,displacementmap_pars_vertex:Sg,displacementmap_vertex:wg,emissivemap_fragment:Eg,emissivemap_pars_fragment:Tg,colorspace_fragment:Ag,colorspace_pars_fragment:Rg,envmap_fragment:Cg,envmap_common_pars_fragment:Pg,envmap_pars_fragment:Dg,envmap_pars_vertex:Lg,envmap_physical_pars_fragment:Hg,envmap_vertex:Ig,fog_vertex:Ng,fog_pars_vertex:Fg,fog_fragment:Ug,fog_pars_fragment:Og,gradientmap_pars_fragment:kg,lightmap_pars_fragment:Bg,lights_lambert_fragment:zg,lights_lambert_pars_fragment:Gg,lights_pars_begin:Vg,lights_toon_fragment:Wg,lights_toon_pars_fragment:qg,lights_phong_fragment:Xg,lights_phong_pars_fragment:jg,lights_physical_fragment:Kg,lights_physical_pars_fragment:Yg,lights_fragment_begin:Jg,lights_fragment_maps:Zg,lights_fragment_end:$g,lightprobes_pars_fragment:Qg,logdepthbuf_fragment:e0,logdepthbuf_pars_fragment:t0,logdepthbuf_pars_vertex:n0,logdepthbuf_vertex:i0,map_fragment:s0,map_pars_fragment:r0,map_particle_fragment:a0,map_particle_pars_fragment:o0,metalnessmap_fragment:c0,metalnessmap_pars_fragment:l0,morphinstance_vertex:d0,morphcolor_vertex:h0,morphnormal_vertex:u0,morphtarget_pars_vertex:f0,morphtarget_vertex:p0,normal_fragment_begin:m0,normal_fragment_maps:g0,normal_pars_fragment:b0,normal_pars_vertex:v0,normal_vertex:x0,normalmap_pars_fragment:_0,clearcoat_normal_fragment_begin:y0,clearcoat_normal_fragment_maps:M0,clearcoat_pars_fragment:S0,iridescence_pars_fragment:w0,opaque_fragment:E0,packing:T0,premultiplied_alpha_fragment:A0,project_vertex:R0,dithering_fragment:C0,dithering_pars_fragment:P0,roughnessmap_fragment:D0,roughnessmap_pars_fragment:L0,shadowmap_pars_fragment:I0,shadowmap_pars_vertex:N0,shadowmap_vertex:F0,shadowmask_pars_fragment:U0,skinbase_vertex:O0,skinning_pars_vertex:k0,skinning_vertex:B0,skinnormal_vertex:z0,specularmap_fragment:G0,specularmap_pars_fragment:V0,tonemapping_fragment:H0,tonemapping_pars_fragment:W0,transmission_fragment:q0,transmission_pars_fragment:X0,uv_pars_fragment:j0,uv_pars_vertex:K0,uv_vertex:Y0,worldpos_vertex:J0,background_vert:Z0,background_frag:$0,backgroundCube_vert:Q0,backgroundCube_frag:eb,cube_vert:tb,cube_frag:nb,depth_vert:ib,depth_frag:sb,distance_vert:rb,distance_frag:ab,equirect_vert:ob,equirect_frag:cb,linedashed_vert:lb,linedashed_frag:db,meshbasic_vert:hb,meshbasic_frag:ub,meshlambert_vert:fb,meshlambert_frag:pb,meshmatcap_vert:mb,meshmatcap_frag:gb,meshnormal_vert:bb,meshnormal_frag:vb,meshphong_vert:xb,meshphong_frag:_b,meshphysical_vert:yb,meshphysical_frag:Mb,meshtoon_vert:Sb,meshtoon_frag:wb,points_vert:Eb,points_frag:Tb,shadow_vert:Ab,shadow_frag:Rb,sprite_vert:Cb,sprite_frag:Pb},ve={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},On={basic:{uniforms:$t([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:$t([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:$t([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:$t([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:$t([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:$t([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:$t([ve.points,ve.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:$t([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:$t([ve.common,ve.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:$t([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:$t([ve.sprite,ve.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:$t([ve.common,ve.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:$t([ve.lights,ve.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};On.physical={uniforms:$t([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const $r={r:0,b:0,g:0},Db=new Xe,Ou=new Ze;Ou.set(-1,0,0,0,1,0,0,0,1);function Lb(i,e,t,n,s,r){const a=new Pe(0);let o=s===!0?0:1,c,l,d=null,h=0,u=null;function f(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){const g=y.backgroundBlurriness>0;M=e.get(M,g)}return M}function b(y){let M=!1;const g=f(y);g===null?m(a,o):g&&g.isColor&&(m(g,1),M=!0);const x=i.xr.getEnvironmentBlendMode();x==="additive"?t.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,M){const g=f(M);g&&(g.isCubeTexture||g.mapping===Pa)?(l===void 0&&(l=new bt(new Pi(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:Ps(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(x,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Db.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isCubeTexture&&g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ou),l.material.toneMapped=st.getTransfer(g.colorSpace)!==ut,(d!==g||h!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=g,h=g.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new bt(new Ji(2,2),new At({name:"BackgroundMaterial",uniforms:Ps(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=st.getTransfer(g.colorSpace)!==ut,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(d!==g||h!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=g,h=g.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,M){y.getRGB($r,Cu(i)),t.buffers.color.setClear($r.r,$r.g,$r.b,M,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:b,addToRenderList:v,dispose:p}}function Ib(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(C,I,O,D,P){let U=!1;const k=h(C,D,O,I);r!==k&&(r=k,l(r.object)),U=f(C,D,O,P),U&&b(C,D,O,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,g(C,I,O,D),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function d(C){return i.deleteVertexArray(C)}function h(C,I,O,D){const P=D.wireframe===!0;let U=n[I.id];U===void 0&&(U={},n[I.id]=U);const k=C.isInstancedMesh===!0?C.id:0;let H=U[k];H===void 0&&(H={},U[k]=H);let N=H[O.id];N===void 0&&(N={},H[O.id]=N);let q=N[P];return q===void 0&&(q=u(c()),N[P]=q),q}function u(C){const I=[],O=[],D=[];for(let P=0;P<t;P++)I[P]=0,O[P]=0,D[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:D,object:C,attributes:{},index:null}}function f(C,I,O,D){const P=r.attributes,U=I.attributes;let k=0;const H=O.getAttributes();for(const N in H)if(H[N].location>=0){const Y=P[N];let le=U[N];if(le===void 0&&(N==="instanceMatrix"&&C.instanceMatrix&&(le=C.instanceMatrix),N==="instanceColor"&&C.instanceColor&&(le=C.instanceColor)),Y===void 0||Y.attribute!==le||le&&Y.data!==le.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function b(C,I,O,D){const P={},U=I.attributes;let k=0;const H=O.getAttributes();for(const N in H)if(H[N].location>=0){let Y=U[N];Y===void 0&&(N==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),N==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor));const le={};le.attribute=Y,Y&&Y.data&&(le.data=Y.data),P[N]=le,k++}r.attributes=P,r.attributesNum=k,r.index=D}function v(){const C=r.newAttributes;for(let I=0,O=C.length;I<O;I++)C[I]=0}function m(C){p(C,0)}function p(C,I){const O=r.newAttributes,D=r.enabledAttributes,P=r.attributeDivisors;O[C]=1,D[C]===0&&(i.enableVertexAttribArray(C),D[C]=1),P[C]!==I&&(i.vertexAttribDivisor(C,I),P[C]=I)}function y(){const C=r.newAttributes,I=r.enabledAttributes;for(let O=0,D=I.length;O<D;O++)I[O]!==C[O]&&(i.disableVertexAttribArray(O),I[O]=0)}function M(C,I,O,D,P,U,k){k===!0?i.vertexAttribIPointer(C,I,O,P,U):i.vertexAttribPointer(C,I,O,D,P,U)}function g(C,I,O,D){v();const P=D.attributes,U=O.getAttributes(),k=I.defaultAttributeValues;for(const H in U){const N=U[H];if(N.location>=0){let q=P[H];if(q===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),q!==void 0){const Y=q.normalized,le=q.itemSize,se=e.get(q);if(se===void 0)continue;const Ee=se.buffer,oe=se.type,he=se.bytesPerElement,W=oe===i.INT||oe===i.UNSIGNED_INT||q.gpuType===jc;if(q.isInterleavedBufferAttribute){const J=q.data,ie=J.stride,de=q.offset;if(J.isInstancedInterleavedBuffer){for(let ae=0;ae<N.locationSize;ae++)p(N.location+ae,J.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ae=0;ae<N.locationSize;ae++)m(N.location+ae);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let ae=0;ae<N.locationSize;ae++)M(N.location+ae,le/N.locationSize,oe,Y,ie*he,(de+le/N.locationSize*ae)*he,W)}else{if(q.isInstancedBufferAttribute){for(let J=0;J<N.locationSize;J++)p(N.location+J,q.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let J=0;J<N.locationSize;J++)m(N.location+J);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let J=0;J<N.locationSize;J++)M(N.location+J,le/N.locationSize,oe,Y,le*he,le/N.locationSize*J*he,W)}}else if(k!==void 0){const Y=k[H];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(N.location,Y);break;case 3:i.vertexAttrib3fv(N.location,Y);break;case 4:i.vertexAttrib4fv(N.location,Y);break;default:i.vertexAttrib1fv(N.location,Y)}}}}y()}function x(){T();for(const C in n){const I=n[C];for(const O in I){const D=I[O];for(const P in D){const U=D[P];for(const k in U)d(U[k].object),delete U[k];delete D[P]}}delete n[C]}}function S(C){if(n[C.id]===void 0)return;const I=n[C.id];for(const O in I){const D=I[O];for(const P in D){const U=D[P];for(const k in U)d(U[k].object),delete U[k];delete D[P]}}delete n[C.id]}function w(C){for(const I in n){const O=n[I];for(const D in O){const P=O[D];if(P[C.id]===void 0)continue;const U=P[C.id];for(const k in U)d(U[k].object),delete U[k];delete P[C.id]}}}function _(C){for(const I in n){const O=n[I],D=C.isInstancedMesh===!0?C.id:0,P=O[D];if(P!==void 0){for(const U in P){const k=P[U];for(const H in k)d(k[H].object),delete k[H];delete P[U]}delete O[D],Object.keys(O).length===0&&delete n[I]}}}function T(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:R,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Nb(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,d){d!==0&&(i.drawArraysInstanced(n,c,l,d),t.update(l,n,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,d);let u=0;for(let f=0;f<d;f++)u+=l[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Fb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==rn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const _=w===Yt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==nn&&w!==dn&&!_&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(Ge("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:b,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:g,maxSamples:x,samples:S}}function Ub(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Un,o=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,f){const b=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||b===null||b.length===0||r&&!m)r?d(null):l();else{const y=r?0:n,M=y*4;let g=p.clippingState||null;c.value=g,g=d(b,u,M,f);for(let x=0;x!==M;++x)g[x]=t[x];p.clippingState=g,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,f,b){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=c.value,b!==!0||m===null){const p=f+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,g=f;M!==v;++M,g+=4)a.copy(h[M]).applyMatrix4(y,o),a.normal.toArray(m,g),m[g+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}const vs=4,Ob=6,kb=20,Bb=256,Ks=new oi,Vd=new Pe;let bo=null,vo=0,xo=0,_o=!1;const zb=new F,Ui=new F;class Ec{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=zb}=r;bo=this._renderer.getRenderTarget(),vo=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel(),_o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(bo,vo,xo),this._renderer.xr.enabled=_o,e.scissorTest=!1,ps(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xi||e.mapping===As?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bo=this._renderer.getRenderTarget(),vo=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel(),_o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Tt,minFilter:Tt,generateMipmaps:!1,type:Yt,format:rn,colorSpace:hn,depthBuffer:!1},s=Hd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hd(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Gb(r)),this._blurMaterial=Hb(r,e,t),this._ggxMaterial=Vb(r,e,t)}return s}_compileMaterial(e){const t=new bt(new Qt,e);this._renderer.compile(t,Ks)}_sceneToCubeUV(e,t,n,s,r){const c=new Xt(90,1,t,n),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Vd),h.toneMapping=Vn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new bt(new Pi,new wi({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1})));const v=this._backgroundBox,m=v.material;let p=!1;const y=e.background;y?y.isColor&&(m.color.copy(y),e.background=null,p=!0):(m.color.copy(Vd),p=!0);for(let M=0;M<6;M++){const g=M%3;g===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[M],r.y,r.z)):g===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[M]));const x=this._cubeSize;ps(s,g*x,M>2?x:0,x,x),h.setRenderTarget(s),p&&h.render(v,c),h.render(e,c)}h.toneMapping=f,h.autoClear=u,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Xi||e.mapping===As;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wd());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;ps(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Ks)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const c=a.uniforms,l=n/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-d*d),u=l*1.25,f=h*u,{_lodMax:b}=this,v=this._sizeLods[n],m=3*v*(n>b-vs?n-b+vs:0),p=4*(this._cubeSize-v);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=b-t,ps(r,m,p,3*v,2*v),s.setRenderTarget(r),s.render(o,Ks),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=b-n,ps(e,m,p,3*v,2*v),s.setRenderTarget(e),s.render(o,Ks)}_blur(e,t,n,s){const r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,a),this._blurPass(r,e,n,n,a)}_blurPass(e,t,n,s,r){const a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[s];c.material=o;const l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-n;const d=this._sizeLods[s],h=3*d*(s>this._lodMax-vs?s-this._lodMax+vs:0),u=4*(this._cubeSize-d);ps(t,h,u,3*d,2*d),a.setRenderTarget(t),a.render(c,Ks)}}function Gb(i){const e=[],t=[];let n=i;const s=i-vs+1+Ob;for(let r=0;r<s;r++){const a=Math.pow(2,n);e.push(a);const o=1/(a-2),c=-o,l=1+o,d=[c,c,l,c,l,l,c,c,l,l,c,l],h=6,u=6,f=3,b=new Float32Array(f*u*h),v=new Float32Array(f*u*h);for(let p=0;p<h;p++){const y=p%3*2/3-1,M=p>2?0:-1,g=[y,M,0,y+2/3,M,0,y+2/3,M+1,0,y,M,0,y+2/3,M+1,0,y,M+1,0];b.set(g,f*u*p);for(let x=0;x<u;x++){const S=d[x*2]*2-1,w=d[x*2+1]*2-1;p===0?Ui.set(1,w,S):p===1?Ui.set(-S,1,-w):p===2?Ui.set(-S,w,1):p===3?Ui.set(-1,w,-S):p===4?Ui.set(-S,-1,w):Ui.set(S,w,-1),Ui.toArray(v,(p*u+x)*f)}}const m=new Qt;m.setAttribute("position",new Bt(b,f)),m.setAttribute("outputDirection",new Bt(v,f)),t.push(new bt(m,null)),n>vs&&n--}return{lodMeshes:t,sizeLods:e}}function Hd(i,e,t){const n=new Lt(i,e,t);return n.texture.mapping=Pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ps(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Vb(i,e,t){return new At({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Bb,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Na(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ot,depthTest:!1,depthWrite:!1})}function Hb(i,e,t){return new At({name:"SphericalGaussianBlur",defines:{SAMPLES:kb,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Na(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Ot,depthTest:!1,depthWrite:!1})}function Wd(){return new At({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Na(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ot,depthTest:!1,depthWrite:!1})}function qd(){return new At({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Na(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ot,depthTest:!1,depthWrite:!1})}function Na(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class ku extends Lt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Au(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pi(5,5,5),r=new At({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Ot});r.uniforms.tEquirect.value=t;const a=new bt(s,r),o=t.minFilter;return t.minFilter===zn&&(t.minFilter=Tt),new Om(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}function Wb(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===Ga||f===Va)if(e.has(u)){const b=e.get(u).texture;return o(b,u.mapping)}else{const b=u.image;if(b&&b.height>0){const v=new ku(b.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",l),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){const f=u.mapping,b=f===Ga||f===Va,v=f===Xi||f===As;if(b||v){let m=t.get(u);const p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Ec(i)),m=b?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const y=u.image;return b&&y&&y.height>0||v&&y&&c(y)?(n===null&&(n=new Ec(i)),m=b?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",d),m.texture):null}}}return u}function o(u,f){return f===Ga?u.mapping=Xi:f===Va&&(u.mapping=As),u}function c(u){let f=0;const b=6;for(let v=0;v<b;v++)u[v]!==void 0&&f++;return f===b}function l(u){const f=u.target;f.removeEventListener("dispose",l);const b=e.get(f);b!==void 0&&(e.delete(f),b.dispose())}function d(u){const f=u.target;f.removeEventListener("dispose",d);const b=t.get(f);b!==void 0&&(t.delete(f),b.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function qb(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ms("WebGLRenderer: "+n+" extension not supported."),s}}}function Xb(i,e,t,n){const s={},r=new WeakMap;function a(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const b in u.attributes)e.remove(u.attributes[b]);u.removeEventListener("dispose",a),delete s[u.id];const f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function c(h){const u=h.attributes;for(const f in u)e.update(u[f],i.ARRAY_BUFFER)}function l(h){const u=[],f=h.index,b=h.attributes.position;let v=0;if(b===void 0)return;if(f!==null){const y=f.array;v=f.version;for(let M=0,g=y.length;M<g;M+=3){const x=y[M+0],S=y[M+1],w=y[M+2];u.push(x,S,S,w,w,x)}}else{const y=b.array;v=b.version;for(let M=0,g=y.length/3-1;M<g;M+=3){const x=M+0,S=M+1,w=M+2;u.push(x,S,S,w,w,x)}}const m=new(b.count>=65535?Su:Mu)(u,1);m.version=v;const p=r.get(h);p&&e.remove(p),r.set(h,m)}function d(h){const u=r.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:d}}function jb(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,u){i.drawElements(n,u,r,h*a),t.update(u,n,1)}function l(h,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,h*a,f),t.update(u,n,f))}function d(h,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function Kb(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Yb(i,e,t){const n=new WeakMap,s=new at;function r(a,o,c){const l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let R=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",R)};var f=R;u!==void 0&&u.texture.dispose();const b=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let g=0;b===!0&&(g=1),v===!0&&(g=2),m===!0&&(g=3);let x=o.attributes.position.count*g,S=1;x>e.maxTextureSize&&(S=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const w=new Float32Array(x*S*4*h),_=new xu(w,x,S,h);_.type=dn,_.needsUpdate=!0;const T=g*4;for(let C=0;C<h;C++){const I=p[C],O=y[C],D=M[C],P=x*S*4*C;for(let U=0;U<I.count;U++){const k=U*T;b===!0&&(s.fromBufferAttribute(I,U),w[P+k+0]=s.x,w[P+k+1]=s.y,w[P+k+2]=s.z,w[P+k+3]=0),v===!0&&(s.fromBufferAttribute(O,U),w[P+k+4]=s.x,w[P+k+5]=s.y,w[P+k+6]=s.z,w[P+k+7]=0),m===!0&&(s.fromBufferAttribute(D,U),w[P+k+8]=s.x,w[P+k+9]=s.y,w[P+k+10]=s.z,w[P+k+11]=D.itemSize===4?s.w:1)}}u={count:h,texture:_,size:new Ve(x,S)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let b=0;for(let m=0;m<l.length;m++)b+=l[m];const v=o.morphTargetsRelative?1:1-b;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Jb(i,e,t,n,s){let r=new WeakMap;function a(l){const d=s.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==d&&(e.update(u),r.set(u,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return u}function o(){r=new WeakMap}function c(l){const d=l.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}const Zb={[nu]:"LINEAR_TONE_MAPPING",[iu]:"REINHARD_TONE_MAPPING",[su]:"CINEON_TONE_MAPPING",[Xc]:"ACES_FILMIC_TONE_MAPPING",[au]:"AGX_TONE_MAPPING",[ou]:"NEUTRAL_TONE_MAPPING",[ru]:"CUSTOM_TONE_MAPPING"};function $b(i,e,t,n,s,r){const a=new Lt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null;const l=new Qt;l.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Kt([0,2,0,0,2,0],2));const d=new pm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new bt(l,d),u=new oi(-1,1,1,-1,0,1);let f=null,b=null,v=!1,m,p=null,y=[],M=!1;this.setSize=function(g,x){a.setSize(g,x),o!==null&&o.setSize(g,x),c!==null&&c.setSize(g,x);for(let S=0;S<y.length;S++){const w=y[S];w.setSize&&w.setSize(g,x)}},this.setEffects=function(g){y=g,M=y.length>0&&y[0].isRenderPass===!0;const x=a.width,S=a.height;y.length>0&&o===null&&(o=new Lt(x,S,{type:Yt,depthBuffer:!1,stencilBuffer:!1}),c=new Lt(x,S,{type:Yt,depthBuffer:!1,stencilBuffer:!1}));for(let w=0;w<y.length;w++){const _=y[w];_.setSize&&_.setSize(x,S)}},this.begin=function(g,x){if(v||g.toneMapping===Vn&&y.length===0)return!1;if(p=x,x!==null){const S=x.width,w=x.height;(a.width!==S||a.height!==w)&&this.setSize(S,w)}return M===!1&&g.setRenderTarget(a),m=g.toneMapping,g.toneMapping=Vn,!0},this.hasRenderPass=function(){return M},this.end=function(g,x){g.toneMapping=m,v=!0;let S=a,w=o;for(let _=0;_<y.length;_++){const T=y[_];T.enabled!==!1&&(T.render(g,w,S,x),T.needsSwap!==!1&&(S=w,w=w===o?c:o))}if(f!==g.outputColorSpace||b!==g.toneMapping){f=g.outputColorSpace,b=g.toneMapping,d.defines={},st.getTransfer(f)===ut&&(d.defines.SRGB_TRANSFER="");const _=Zb[b];_&&(d.defines[_]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=S.texture,g.setRenderTarget(p),g.render(h,u),p=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),d.dispose()}}const Bu=new kt,Tc=new si(1,1),zu=new xu,Gu=new _u,Vu=new Au,Xd=[],jd=[],Kd=new Float32Array(16),Yd=new Float32Array(9),Jd=new Float32Array(4);function ks(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Xd[s];if(r===void 0&&(r=new Float32Array(s),Xd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fa(i,e){let t=jd[e];t===void 0&&(t=new Int32Array(e),jd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Qb(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ev(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function tv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function nv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function iv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;Jd.set(n),i.uniformMatrix2fv(this.addr,!1,Jd),Ft(t,n)}}function sv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;Yd.set(n),i.uniformMatrix3fv(this.addr,!1,Yd),Ft(t,n)}}function rv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;Kd.set(n),i.uniformMatrix4fv(this.addr,!1,Kd),Ft(t,n)}}function av(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ov(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function cv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function lv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function dv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function uv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function fv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function pv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Tc.compareFunction=t.isReversedDepthBuffer()?Qc:Sr,r=Tc):r=Bu,t.setTexture2D(e||r,s)}function mv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gu,s)}function gv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Vu,s)}function bv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zu,s)}function vv(i){switch(i){case 5126:return Qb;case 35664:return ev;case 35665:return tv;case 35666:return nv;case 35674:return iv;case 35675:return sv;case 35676:return rv;case 5124:case 35670:return av;case 35667:case 35671:return ov;case 35668:case 35672:return cv;case 35669:case 35673:return lv;case 5125:return dv;case 36294:return hv;case 36295:return uv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return bv}}function xv(i,e){i.uniform1fv(this.addr,e)}function _v(i,e){const t=ks(e,this.size,2);i.uniform2fv(this.addr,t)}function yv(i,e){const t=ks(e,this.size,3);i.uniform3fv(this.addr,t)}function Mv(i,e){const t=ks(e,this.size,4);i.uniform4fv(this.addr,t)}function Sv(i,e){const t=ks(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function wv(i,e){const t=ks(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ev(i,e){const t=ks(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Tv(i,e){i.uniform1iv(this.addr,e)}function Av(i,e){i.uniform2iv(this.addr,e)}function Rv(i,e){i.uniform3iv(this.addr,e)}function Cv(i,e){i.uniform4iv(this.addr,e)}function Pv(i,e){i.uniform1uiv(this.addr,e)}function Dv(i,e){i.uniform2uiv(this.addr,e)}function Lv(i,e){i.uniform3uiv(this.addr,e)}function Iv(i,e){i.uniform4uiv(this.addr,e)}function Nv(i,e,t){const n=this.cache,s=e.length,r=Fa(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Tc:a=Bu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Fv(i,e,t){const n=this.cache,s=e.length,r=Fa(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Gu,r[a])}function Uv(i,e,t){const n=this.cache,s=e.length,r=Fa(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Vu,r[a])}function Ov(i,e,t){const n=this.cache,s=e.length,r=Fa(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||zu,r[a])}function kv(i){switch(i){case 5126:return xv;case 35664:return _v;case 35665:return yv;case 35666:return Mv;case 35674:return Sv;case 35675:return wv;case 35676:return Ev;case 5124:case 35670:return Tv;case 35667:case 35671:return Av;case 35668:case 35672:return Rv;case 35669:case 35673:return Cv;case 5125:return Pv;case 36294:return Dv;case 36295:return Lv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return Fv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Ov}}class Bv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vv(t.type)}}class zv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kv(t.type)}}class Gv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const yo=/(\w+)(\])?(\[|\.)?/g;function Zd(i,e){i.seq.push(e),i.map[e.id]=e}function Vv(i,e,t){const n=i.name,s=n.length;for(yo.lastIndex=0;;){const r=yo.exec(n),a=yo.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Zd(t,l===void 0?new Bv(o,i,e):new zv(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Gv(o),Zd(t,h)),t=h}}}class ha{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Vv(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function $d(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Hv=37297;let Wv=0;function qv(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Qd=new Ze;function Xv(i){st._getMatrix(Qd,st.workingColorSpace,i);const e=`mat3( ${Qd.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case va:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function eh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+qv(i.getShaderSource(e),o)}else return r}function jv(i,e){const t=Xv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Kv={[nu]:"Linear",[iu]:"Reinhard",[su]:"Cineon",[Xc]:"ACESFilmic",[au]:"AgX",[ou]:"Neutral",[ru]:"Custom"};function Yv(i,e){const t=Kv[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Qr=new F;function Jv(){st.getLuminanceCoefficients(Qr);const i=Qr.x.toFixed(4),e=Qr.y.toFixed(4),t=Qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function $v(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Qv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function tr(i){return i!==""}function th(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ac(i){return i.replace(ex,nx)}const tx=new Map;function nx(i,e){let t=Qe[e];if(t===void 0){const n=tx.get(e);if(n!==void 0)t=Qe[n],Ge('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Ac(t)}const ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ih(i){return i.replace(ix,sx)}function sx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const rx={[sr]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function ax(i){return rx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ox={[Xi]:"ENVMAP_TYPE_CUBE",[As]:"ENVMAP_TYPE_CUBE",[Pa]:"ENVMAP_TYPE_CUBE_UV"};function cx(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":ox[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const lx={[As]:"ENVMAP_MODE_REFRACTION"};function dx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":lx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const hx={[qc]:"ENVMAP_BLENDING_MULTIPLY",[ep]:"ENVMAP_BLENDING_MIX",[tp]:"ENVMAP_BLENDING_ADD"};function ux(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":hx[i.combine]||"ENVMAP_BLENDING_NONE"}function fx(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function px(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=ax(t),l=cx(t),d=dx(t),h=ux(t),u=fx(t),f=Zv(t),b=$v(r),v=s.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(tr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(tr).join(`
`),p.length>0&&(p+=`
`)):(m=[sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),p=[sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Vn?Yv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,jv("linearToOutputTexel",t.outputColorSpace),Jv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(tr).join(`
`)),a=Ac(a),a=th(a,t),a=nh(a,t),o=Ac(o),o=th(o,t),o=nh(o,t),a=ih(a),o=ih(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=y+m+a,g=y+p+o,x=$d(s,s.VERTEX_SHADER,M),S=$d(s,s.FRAGMENT_SHADER,g);s.attachShader(v,x),s.attachShader(v,S),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(C){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(v)||"",O=s.getShaderInfoLog(x)||"",D=s.getShaderInfoLog(S)||"",P=I.trim(),U=O.trim(),k=D.trim();let H=!0,N=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,x,S);else{const q=eh(s,x,"vertex"),Y=eh(s,S,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+q+`
`+Y)}else P!==""?Ge("WebGLProgram: Program Info Log:",P):(U===""||k==="")&&(N=!1);N&&(C.diagnostics={runnable:H,programLog:P,vertexShader:{log:U,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(x),s.deleteShader(S),_=new ha(s,v),T=Qv(s,v)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(v,Hv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=x,this.fragmentShader=S,this}let mx=0;class gx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new bx(e),t.set(e,n)),n}}class bx{constructor(e){this.id=mx++,this.code=e,this.usedTimes=0}}function vx(i){return i===Ki||i===ga||i===ba}function xx(i,e,t,n,s,r){const a=new nl,o=new gx,c=new Set,l=[],d=new Map,h=n.logarithmicDepthBuffer;let u=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(_){return c.add(_),_===0?"uv":`uv${_}`}function v(_,T,R,C,I,O){const D=C.fog,P=I.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=e.get(_.envMap||U,k),N=H&&H.mapping===Pa?H.image.height:null,q=f[_.type];_.precision!==null&&(u=n.getMaxPrecision(_.precision),u!==_.precision&&Ge("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));const Y=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,le=Y!==void 0?Y.length:0;let se=0;P.morphAttributes.position!==void 0&&(se=1),P.morphAttributes.normal!==void 0&&(se=2),P.morphAttributes.color!==void 0&&(se=3);let Ee,oe,he,W;if(q){const _t=On[q];Ee=_t.vertexShader,oe=_t.fragmentShader}else{Ee=_.vertexShader,oe=_.fragmentShader;const _t=o.getVertexShaderStage(_),lt=o.getFragmentShaderStage(_);o.update(_,_t,lt),he=_t.id,W=lt.id}const J=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),de=I.isInstancedMesh===!0,ae=I.isBatchedMesh===!0,Se=!!_.map,$e=!!_.matcap,Fe=!!H,Ke=!!_.aoMap,we=!!_.lightMap,We=!!_.bumpMap&&_.wireframe===!1,et=!!_.normalMap,ht=!!_.displacementMap,ee=!!_.emissiveMap,ye=!!_.metalnessMap,Re=!!_.roughnessMap,B=_.anisotropy>0,xt=_.clearcoat>0,ot=_.dispersion>0,L=_.retroreflectivity>0,E=_.iridescence>0,V=_.sheen>0,K=_.transmission>0,$=B&&!!_.anisotropyMap,ce=xt&&!!_.clearcoatMap,pe=xt&&!!_.clearcoatNormalMap,Q=xt&&!!_.clearcoatRoughnessMap,ne=E&&!!_.iridescenceMap,me=E&&!!_.iridescenceThicknessMap,Oe=V&&!!_.sheenColorMap,fe=V&&!!_.sheenRoughnessMap,ue=!!_.specularMap,De=!!_.specularColorMap,Be=!!_.specularIntensityMap,Ye=K&&!!_.transmissionMap,G=K&&!!_.thicknessMap,ge=!!_.gradientMap,te=!!_.alphaMap,be=_.alphaTest>0,Me=!!_.alphaHash,re=!!_.extensions;let He=Vn;_.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(He=i.toneMapping);const Ue={shaderID:q,shaderType:_.type,shaderName:_.name,vertexShader:Ee,fragmentShader:oe,defines:_.defines,customVertexShaderID:he,customFragmentShaderID:W,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:ae,batchingColor:ae&&I._colorsTexture!==null,instancing:de,instancingColor:de&&I.instanceColor!==null,instancingMorph:de&&I.morphTexture!==null,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Se,matcap:$e,envMap:Fe,envMapMode:Fe&&H.mapping,envMapCubeUVHeight:N,aoMap:Ke,lightMap:we,bumpMap:We,normalMap:et,displacementMap:ht,emissiveMap:ee,normalMapObjectSpace:et&&_.normalMapType===op,normalMapTangentSpace:et&&_.normalMapType===pr,packedNormalMap:et&&_.normalMapType===pr&&vx(_.normalMap.format),metalnessMap:ye,roughnessMap:Re,anisotropy:B,anisotropyMap:$,clearcoat:xt,clearcoatMap:ce,clearcoatNormalMap:pe,clearcoatRoughnessMap:Q,dispersion:ot,retroreflection:L,iridescence:E,iridescenceMap:ne,iridescenceThicknessMap:me,sheen:V,sheenColorMap:Oe,sheenRoughnessMap:fe,specularMap:ue,specularColorMap:De,specularIntensityMap:Be,transmission:K,transmissionMap:Ye,thicknessMap:G,gradientMap:ge,opaque:_.transparent===!1&&_.blending===rr&&_.alphaToCoverage===!1,alphaMap:te,alphaTest:be,alphaHash:Me,combine:_.combine,mapUv:Se&&b(_.map.channel),aoMapUv:Ke&&b(_.aoMap.channel),lightMapUv:we&&b(_.lightMap.channel),bumpMapUv:We&&b(_.bumpMap.channel),normalMapUv:et&&b(_.normalMap.channel),displacementMapUv:ht&&b(_.displacementMap.channel),emissiveMapUv:ee&&b(_.emissiveMap.channel),metalnessMapUv:ye&&b(_.metalnessMap.channel),roughnessMapUv:Re&&b(_.roughnessMap.channel),anisotropyMapUv:$&&b(_.anisotropyMap.channel),clearcoatMapUv:ce&&b(_.clearcoatMap.channel),clearcoatNormalMapUv:pe&&b(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&b(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&b(_.iridescenceMap.channel),iridescenceThicknessMapUv:me&&b(_.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&b(_.sheenColorMap.channel),sheenRoughnessMapUv:fe&&b(_.sheenRoughnessMap.channel),specularMapUv:ue&&b(_.specularMap.channel),specularColorMapUv:De&&b(_.specularColorMap.channel),specularIntensityMapUv:Be&&b(_.specularIntensityMap.channel),transmissionMapUv:Ye&&b(_.transmissionMap.channel),thicknessMapUv:G&&b(_.thicknessMap.channel),alphaMapUv:te&&b(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(et||B),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(Se||te),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&et===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ie,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:se,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:O.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:He,decodeVideoTexture:Se&&_.map.isVideoTexture===!0&&st.getTransfer(_.map.colorSpace)===ut,decodeVideoTextureEmissive:ee&&_.emissiveMap.isVideoTexture===!0&&st.getTransfer(_.emissiveMap.colorSpace)===ut,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===tn,flipSided:_.side===jt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:re&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&_.extensions.multiDraw===!0||ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ue.vertexUv1s=c.has(1),Ue.vertexUv2s=c.has(2),Ue.vertexUv3s=c.has(3),c.clear(),Ue}function m(_){const T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(const R in _.defines)T.push(R),T.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(p(T,_),y(T,_),T.push(i.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function p(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapCubeUVHeight),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.morphAttributeCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function y(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){const T=f[_.type];let R;if(T){const C=On[T];R=Vi.clone(C.uniforms)}else R=_.uniforms;return R}function g(_,T){let R=d.get(T);return R!==void 0?++R.usedTimes:(R=new px(i,T,_,s),l.push(R),d.set(T,R)),R}function x(_){if(--_.usedTimes===0){const T=l.indexOf(_);l[T]=l[l.length-1],l.pop(),d.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function w(){o.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:M,acquireProgram:g,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:w}}function _x(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function yx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function rh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ah(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,b,v,m,p){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:b,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:p},i[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=b,y.materialVariant=a(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=m,y.group=p),e++,y}function c(u,f,b,v,m,p,y){y.reversedDepth===!0&&(m=-m);const M=o(u,f,b,v,m,p);b.transmission>0?n.push(M):b.transparent===!0?s.push(M):t.push(M)}function l(u,f,b,v,m,p){const y=o(u,f,b,v,m,p);b.transmission>0?n.unshift(y):b.transparent===!0?s.unshift(y):t.unshift(y)}function d(u,f){t.length>1&&t.sort(u||yx),n.length>1&&n.sort(f||rh),s.length>1&&s.sort(f||rh)}function h(){for(let u=e,f=i.length;u<f;u++){const b=i[u];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:d}}function Mx(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new ah,i.set(n,[a])):s>=r.length?(a=new ah,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Sx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Pe};break;case"SpotLight":t={position:new F,direction:new F,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function wx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Ex=0;function Tx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ax(i){const e=new Sx,t=wx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);const s=new F,r=new Xe,a=new Xe;function o(l){let d=0,h=0,u=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let f=0,b=0,v=0,m=0,p=0,y=0,M=0,g=0,x=0,S=0,w=0,_=0,T=0,R=0;l.sort(Tx);for(let I=0,O=l.length;I<O;I++){const D=l[I],P=D.color,U=D.intensity,k=D.distance;let H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ki?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)d+=P.r*U,h+=P.g*U,u+=P.b*U;else if(D.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(D.sh.coefficients[N],U);R++}else if(D.isSunLight){const N=e.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const q=D.shadow,Y=t.get(D);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[b]=Y,n.sunShadowMap[b]=H;const le=q.getViewportCount();for(let se=0;se<le;se++)n.sunShadowMatrix[v+se]=q.getMatrix(se),n.sunShadowCascade[v+se]=q._cascadeData[se];v+=le,b++}n.sun[f]=N,f++}else if(D.isDirectionalLight){const N=e.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const q=D.shadow,Y=t.get(D);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=D.shadow.matrix,x++}n.directional[m]=N,m++}else if(D.isSpotLight){const N=e.get(D);N.position.setFromMatrixPosition(D.matrixWorld),N.color.copy(P).multiplyScalar(U),N.distance=k,N.coneCos=Math.cos(D.angle),N.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),N.decay=D.decay,n.spot[y]=N;const q=D.shadow;if(D.map&&(n.spotLightMap[_]=D.map,_++,q.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[y]=q.matrix,D.castShadow){const Y=t.get(D);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,n.spotShadow[y]=Y,n.spotShadowMap[y]=H,w++}y++}else if(D.isRectAreaLight){const N=e.get(D);N.color.copy(P).multiplyScalar(U),N.halfWidth.set(D.width*.5,0,0),N.halfHeight.set(0,D.height*.5,0),n.rectArea[M]=N,M++}else if(D.isPointLight){const N=e.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),N.distance=D.distance,N.decay=D.decay,D.castShadow){const q=D.shadow,Y=t.get(D);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,Y.shadowCameraNear=q.camera.near,Y.shadowCameraFar=q.camera.far,n.pointShadow[p]=Y,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=D.shadow.matrix,S++}n.point[p]=N,p++}else if(D.isHemisphereLight){const N=e.get(D);N.skyColor.copy(D.color).multiplyScalar(U),N.groundColor.copy(D.groundColor).multiplyScalar(U),n.hemi[g]=N,g++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const C=n.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==y||C.rectAreaLength!==M||C.hemiLength!==g||C.numSunShadows!==b||C.numDirectionalShadows!==x||C.numPointShadows!==S||C.numSpotShadows!==w||C.numSpotMaps!==_||C.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=M,n.point.length=p,n.hemi.length=g,n.sunShadow.length=b,n.sunShadowMap.length=b,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.directionalShadowMatrix.length=x,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=w,n.spotShadowMap.length=w,n.spotLightMatrix.length=w+_-T,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,C.sunLength=f,C.directionalLength=m,C.pointLength=p,C.spotLength=y,C.rectAreaLength=M,C.hemiLength=g,C.numSunShadows=b,C.numDirectionalShadows=x,C.numPointShadows=S,C.numSpotShadows=w,C.numSpotMaps=_,C.numLightProbes=R,n.version=Ex++)}function c(l,d){let h=0,u=0,f=0,b=0,v=0,m=0;const p=d.matrixWorldInverse;for(let y=0,M=l.length;y<M;y++){const g=l[y];if(g.isSunLight){const x=n.sun[h];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(p),h++}else if(g.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),u++}else if(g.isSpotLight){const x=n.spot[b];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),b++}else if(g.isRectAreaLight){const x=n.rectArea[v];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(p),a.identity(),r.copy(g.matrixWorld),r.premultiply(p),a.extractRotation(r),x.halfWidth.set(g.width*.5,0,0),x.halfHeight.set(0,g.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),v++}else if(g.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(p),f++}else if(g.isHemisphereLight){const x=n.hemi[m];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function oh(i){const e=new Ax(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){t.push(u)}function o(u){n.push(u)}function c(u){s.push(u)}function l(){e.setup(t)}function d(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:d,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function Rx(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new oh(i),e.set(s,[o])):r>=a.length?(o=new oh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Px=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Dx=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Lx=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],ch=new Xe,Ys=new F,Mo=new F;function Ix(i,e,t){let n=new Is;const s=new Ve,r=new Ve,a=new at,o=new Pu,c=new gm,l={},d=t.maxTextureSize,h={[Ai]:jt,[jt]:Ai,[tn]:tn},u=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:Cx,fragmentShader:Px}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const b=new Qt;b.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new bt(b,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let p=this.type;this.render=function(S,w,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Vf&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sr);const T=i.getRenderTarget(),R=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ot),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const O=p!==this.type;O&&w.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(P=>P.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,P=S.length;D<P;D++){const U=S[D],k=U.shadow;if(k===void 0){Ge("WebGLShadowMap:",U,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const H=k.getFrameExtents();s.multiply(H),r.copy(k.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/H.x),s.x=r.x*H.x,k.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/H.y),s.y=r.y*H.y,k.mapSize.y=r.y));const N=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=N,k.map===null||O===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Qs){if(U.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Lt(s.x,s.y,{format:Ki,type:Yt,minFilter:Tt,magFilter:Tt,generateMipmaps:!1}),k.map.texture.name=U.name+".shadowMap",k.map.depthTexture=new si(s.x,s.y,dn),k.map.depthTexture.name=U.name+".shadowMapDepth",k.map.depthTexture.format=ii,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Et,k.map.depthTexture.magFilter=Et}else U.isPointLight?(k.map=new ku(s.x),k.map.depthTexture=new dm(s.x,Hn)):(k.map=new Lt(s.x,s.y),k.map.depthTexture=new si(s.x,s.y,Hn)),k.map.depthTexture.name=U.name+".shadowMap",k.map.depthTexture.format=ii,this.type===sr?(k.map.depthTexture.compareFunction=N?Qc:Sr,k.map.depthTexture.minFilter=Tt,k.map.depthTexture.magFilter=Tt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Et,k.map.depthTexture.magFilter=Et);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);const q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();U.isPointLight!==!0&&k.updateMatrices(U,_);for(let Y=0;Y<q;Y++){const le=k.getCamera(Y);if(U.isPointLight){const se=k.camera,Ee=k.matrix,oe=U.distance||se.far;oe!==se.far&&(se.far=oe,se.updateProjectionMatrix()),Ys.setFromMatrixPosition(U.matrixWorld),se.position.copy(Ys),Mo.copy(se.position),Mo.add(Dx[Y]),se.up.copy(Lx[Y]),se.lookAt(Mo),se.updateMatrixWorld(),Ee.makeTranslation(-Ys.x,-Ys.y,-Ys.z),ch.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),k._frustum.setFromProjectionMatrix(ch,se.coordinateSystem,se.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(k.map),i.clear());const se=k.getViewport(Y);a.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),I.viewport(a)}n=k.getFrustum(Y),g(w,_,le,U,this.type)}k.isPointLightShadow!==!0&&this.type===Qs&&y(k,_),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(T,R,C)};function y(S,w){const _=e.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Lt(s.x,s.y,{format:Ki,type:Yt}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(w,null,_,u,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(w,null,_,f,v,null)}function M(S,w,_,T){let R=null;const C=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)R=C;else if(R=_.isPointLight===!0?c:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const I=R.uuid,O=w.uuid;let D=l[I];D===void 0&&(D={},l[I]=D);let P=D[O];P===void 0&&(P=R.clone(),D[O]=P,w.addEventListener("dispose",x)),R=P}if(R.visible=w.visible,R.wireframe=w.wireframe,T===Qs?R.side=w.shadowSide!==null?w.shadowSide:w.side:R.side=w.shadowSide!==null?w.shadowSide:h[w.side],R.alphaMap=w.alphaMap,R.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,R.map=w.map,R.clipShadows=w.clipShadows,R.clippingPlanes=w.clippingPlanes,R.clipIntersection=w.clipIntersection,R.displacementMap=w.displacementMap,R.displacementScale=w.displacementScale,R.displacementBias=w.displacementBias,R.wireframeLinewidth=w.wireframeLinewidth,R.linewidth=w.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const I=i.properties.get(R);I.light=_}return R}function g(S,w,_,T,R){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===Qs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);const O=e.update(S),D=S.material;if(Array.isArray(D)){const P=O.groups;for(let U=0,k=P.length;U<k;U++){const H=P[U],N=D[H.materialIndex];if(N&&N.visible){const q=M(S,N,T,R);S.onBeforeShadow(i,S,w,_,O,q,H),i.renderBufferDirect(_,null,O,q,S,H),S.onAfterShadow(i,S,w,_,O,q,H)}}}else if(D.visible){const P=M(S,D,T,R);S.onBeforeShadow(i,S,w,_,O,P,null),i.renderBufferDirect(_,null,O,P,S,null),S.onAfterShadow(i,S,w,_,O,P,null)}}const I=S.children;for(let O=0,D=I.length;O<D;O++)g(I[O],w,_,T,R)}function x(S){S.target.removeEventListener("dispose",x);for(const _ in l){const T=l[_],R=S.target.uuid;R in T&&(T[R].dispose(),delete T[R])}}}function Nx(i,e){function t(){let G=!1;const ge=new at;let te=null;const be=new at(0,0,0,0);return{setMask:function(Me){te!==Me&&!G&&(i.colorMask(Me,Me,Me,Me),te=Me)},setLocked:function(Me){G=Me},setClear:function(Me,re,He,Ue,_t){_t===!0&&(Me*=Ue,re*=Ue,He*=Ue),ge.set(Me,re,He,Ue),be.equals(ge)===!1&&(i.clearColor(Me,re,He,Ue),be.copy(ge))},reset:function(){G=!1,te=null,be.set(-1,0,0,0)}}}function n(){let G=!1,ge=!1,te=null,be=null,Me=null;return{setReversed:function(re){if(ge!==re){const He=e.get("EXT_clip_control");re?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),ge=re;const Ue=Me;Me=null,this.setClear(Ue)}},getReversed:function(){return ge},setTest:function(re){re?J(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(re){te!==re&&!G&&(i.depthMask(re),te=re)},setFunc:function(re){if(ge&&(re=xp[re]),be!==re){switch(re){case ko:i.depthFunc(i.NEVER);break;case Bo:i.depthFunc(i.ALWAYS);break;case zo:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case Go:i.depthFunc(i.EQUAL);break;case Vo:i.depthFunc(i.GEQUAL);break;case Ho:i.depthFunc(i.GREATER);break;case Wo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=re}},setLocked:function(re){G=re},setClear:function(re){Me!==re&&(Me=re,ge&&(re=1-re),i.clearDepth(re))},reset:function(){G=!1,te=null,be=null,Me=null,ge=!1}}}function s(){let G=!1,ge=null,te=null,be=null,Me=null,re=null,He=null,Ue=null,_t=null;return{setTest:function(lt){G||(lt?J(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(lt){ge!==lt&&!G&&(i.stencilMask(lt),ge=lt)},setFunc:function(lt,xn,Dn){(te!==lt||be!==xn||Me!==Dn)&&(i.stencilFunc(lt,xn,Dn),te=lt,be=xn,Me=Dn)},setOp:function(lt,xn,Dn){(re!==lt||He!==xn||Ue!==Dn)&&(i.stencilOp(lt,xn,Dn),re=lt,He=xn,Ue=Dn)},setLocked:function(lt){G=lt},setClear:function(lt){_t!==lt&&(i.clearStencil(lt),_t=lt)},reset:function(){G=!1,ge=null,te=null,be=null,Me=null,re=null,He=null,Ue=null,_t=null}}}const r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let d={},h={},u={},f=new WeakMap,b=[],v=null,m=!1,p=null,y=null,M=null,g=null,x=null,S=null,w=null,_=new Pe(0,0,0),T=0,R=!1,C=null,I=null,O=null,D=null,P=null;const U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,H=0;const N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(N)[1]),k=H>=1):N.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),k=H>=2);let q=null,Y={};const le=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),Ee=new at().fromArray(le),oe=new at().fromArray(se);function he(G,ge,te,be){const Me=new Uint8Array(4),re=i.createTexture();i.bindTexture(G,re),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<te;He++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(ge+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return re}const W={};W[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(hr),We(!1),et(Wl),J(i.CULL_FACE),Ke(Ot);function J(G){d[G]!==!0&&(i.enable(G),d[G]=!0)}function ie(G){d[G]!==!1&&(i.disable(G),d[G]=!1)}function de(G,ge){return u[G]!==ge?(i.bindFramebuffer(G,ge),u[G]=ge,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ge),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function ae(G,ge){let te=b,be=!1;if(G){te=f.get(ge),te===void 0&&(te=[],f.set(ge,te));const Me=G.textures;if(te.length!==Me.length||te[0]!==i.COLOR_ATTACHMENT0){for(let re=0,He=Me.length;re<He;re++)te[re]=i.COLOR_ATTACHMENT0+re;te.length=Me.length,be=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,be=!0);be&&i.drawBuffers(te)}function Se(G){return v!==G?(i.useProgram(G),v=G,!0):!1}const $e={[kn]:i.FUNC_ADD,[Hf]:i.FUNC_SUBTRACT,[Wf]:i.FUNC_REVERSE_SUBTRACT};$e[qf]=i.MIN,$e[Xf]=i.MAX;const Fe={[Mi]:i.ZERO,[pa]:i.ONE,[jf]:i.SRC_COLOR,[$h]:i.SRC_ALPHA,[Zf]:i.SRC_ALPHA_SATURATE,[Oo]:i.DST_COLOR,[Uo]:i.DST_ALPHA,[Kf]:i.ONE_MINUS_SRC_COLOR,[Qh]:i.ONE_MINUS_SRC_ALPHA,[Jf]:i.ONE_MINUS_DST_COLOR,[Yf]:i.ONE_MINUS_DST_ALPHA,[$f]:i.CONSTANT_COLOR,[Qf]:i.ONE_MINUS_CONSTANT_COLOR,[eu]:i.CONSTANT_ALPHA,[tu]:i.ONE_MINUS_CONSTANT_ALPHA};function Ke(G,ge,te,be,Me,re,He,Ue,_t,lt){if(G===Ot){m===!0&&(ie(i.BLEND),m=!1);return}if(m===!1&&(J(i.BLEND),m=!0),G!==Ca){if(G!==p||lt!==R){if((y!==kn||x!==kn)&&(i.blendEquation(i.FUNC_ADD),y=kn,x=kn),lt)switch(G){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ql:i.blendFunc(i.ONE,i.ONE);break;case Xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",G);break}else switch(G){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ql:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xl:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jl:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",G);break}M=null,g=null,S=null,w=null,_.set(0,0,0),T=0,p=G,R=lt}return}Me=Me||ge,re=re||te,He=He||be,(ge!==y||Me!==x)&&(i.blendEquationSeparate($e[ge],$e[Me]),y=ge,x=Me),(te!==M||be!==g||re!==S||He!==w)&&(i.blendFuncSeparate(Fe[te],Fe[be],Fe[re],Fe[He]),M=te,g=be,S=re,w=He),(Ue.equals(_)===!1||_t!==T)&&(i.blendColor(Ue.r,Ue.g,Ue.b,_t),_.copy(Ue),T=_t),p=G,R=!1}function we(G,ge){G.side===tn?ie(i.CULL_FACE):J(i.CULL_FACE);let te=G.side===jt;ge&&(te=!te),We(te),G.blending===rr&&G.transparent===!1?Ke(Ot):Ke(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);const be=G.stencilWrite;o.setTest(be),be&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ee(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function We(G){C!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),C=G)}function et(G){G!==zf?(J(i.CULL_FACE),G!==I&&(G===Wl?i.cullFace(i.BACK):G===Gf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),I=G}function ht(G){G!==O&&(k&&i.lineWidth(G),O=G)}function ee(G,ge,te){G?(J(i.POLYGON_OFFSET_FILL),(D!==ge||P!==te)&&(D=ge,P=te,a.getReversed()&&(ge=-ge),i.polygonOffset(ge,te))):ie(i.POLYGON_OFFSET_FILL)}function ye(G){G?J(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function Re(G){G===void 0&&(G=i.TEXTURE0+U-1),q!==G&&(i.activeTexture(G),q=G)}function B(G,ge,te){te===void 0&&(q===null?te=i.TEXTURE0+U-1:te=q);let be=Y[te];be===void 0&&(be={type:void 0,texture:void 0},Y[te]=be),(be.type!==G||be.texture!==ge)&&(q!==te&&(i.activeTexture(te),q=te),i.bindTexture(G,ge||W[G]),be.type=G,be.texture=ge)}function xt(){const G=Y[q];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ot(){try{i.compressedTexImage2D(...arguments)}catch(G){Je("WebGLState:",G)}}function L(){try{i.compressedTexImage3D(...arguments)}catch(G){Je("WebGLState:",G)}}function E(){try{i.texSubImage2D(...arguments)}catch(G){Je("WebGLState:",G)}}function V(){try{i.texSubImage3D(...arguments)}catch(G){Je("WebGLState:",G)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(G){Je("WebGLState:",G)}}function $(){try{i.compressedTexSubImage3D(...arguments)}catch(G){Je("WebGLState:",G)}}function ce(){try{i.texStorage2D(...arguments)}catch(G){Je("WebGLState:",G)}}function pe(){try{i.texStorage3D(...arguments)}catch(G){Je("WebGLState:",G)}}function Q(){try{i.texImage2D(...arguments)}catch(G){Je("WebGLState:",G)}}function ne(){try{i.texImage3D(...arguments)}catch(G){Je("WebGLState:",G)}}function me(G){return h[G]!==void 0?h[G]:i.getParameter(G)}function Oe(G,ge){h[G]!==ge&&(i.pixelStorei(G,ge),h[G]=ge)}function fe(G){Ee.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Ee.copy(G))}function ue(G){oe.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),oe.copy(G))}function De(G,ge){let te=l.get(ge);te===void 0&&(te=new WeakMap,l.set(ge,te));let be=te.get(G);be===void 0&&(be=i.getUniformBlockIndex(ge,G.name),te.set(G,be))}function Be(G,ge){const be=l.get(ge).get(G);c.get(ge)!==be&&(i.uniformBlockBinding(ge,be,G.__bindingPointIndex),c.set(ge,be))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},h={},q=null,Y={},u={},f=new WeakMap,b=[],v=null,m=!1,p=null,y=null,M=null,g=null,x=null,S=null,w=null,_=new Pe(0,0,0),T=0,R=!1,C=null,I=null,O=null,D=null,P=null,Ee.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:ie,bindFramebuffer:de,drawBuffers:ae,useProgram:Se,setBlending:Ke,setMaterial:we,setFlipSided:We,setCullFace:et,setLineWidth:ht,setPolygonOffset:ee,setScissorTest:ye,activeTexture:Re,bindTexture:B,unbindTexture:xt,compressedTexImage2D:ot,compressedTexImage3D:L,texImage2D:Q,texImage3D:ne,pixelStorei:Oe,getParameter:me,updateUBOMapping:De,uniformBlockBinding:Be,texStorage2D:ce,texStorage3D:pe,texSubImage2D:E,texSubImage3D:V,compressedTexSubImage2D:K,compressedTexSubImage3D:$,scissor:fe,viewport:ue,reset:Ye}}function Fx(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ve,d=new WeakMap,h=new Set;let u;const f=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,E){return b?new OffscreenCanvas(L,E):gr("canvas")}function m(L,E,V){let K=1;const $=ot(L);if(($.width>V||$.height>V)&&(K=V/Math.max($.width,$.height)),K<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ce=Math.floor(K*$.width),pe=Math.floor(K*$.height);u===void 0&&(u=v(ce,pe));const Q=E?v(ce,pe):u;return Q.width=ce,Q.height=pe,Q.getContext("2d").drawImage(L,0,0,ce,pe),Ge("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ce+"x"+pe+")."),Q}else return"data"in L&&Ge("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),L;return L}function p(L){return L.generateMipmaps}function y(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function g(L,E,V,K,$,ce=!1){if(L!==null){if(i[L]!==void 0)return i[L];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let pe;K&&(pe=e.get("EXT_texture_norm16"),pe||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8),V===i.UNSIGNED_SHORT&&pe&&(Q=pe.R16_EXT),V===i.SHORT&&pe&&(Q=pe.R16_SNORM_EXT)),E===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),E===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8),V===i.UNSIGNED_SHORT&&pe&&(Q=pe.RG16_EXT),V===i.SHORT&&pe&&(Q=pe.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&(V===i.UNSIGNED_SHORT&&pe&&(Q=pe.RGB16_EXT),V===i.SHORT&&pe&&(Q=pe.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),E===i.RGBA){const ne=ce?va:st.getTransfer($);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=ne===ut?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&pe&&(Q=pe.RGBA16_EXT),V===i.SHORT&&pe&&(Q=pe.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(L,E){let V;return L?E===null||E===Hn||E===Rs?V=i.DEPTH24_STENCIL8:E===dn?V=i.DEPTH32F_STENCIL8:E===ji&&(V=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Hn||E===Rs?V=i.DEPTH_COMPONENT24:E===dn?V=i.DEPTH_COMPONENT32F:E===ji&&(V=i.DEPTH_COMPONENT16),V}function S(L,E){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==Et&&L.minFilter!==Tt?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function w(L){const E=L.target;E.removeEventListener("dispose",w),T(E),E.isVideoTexture&&d.delete(E),E.isHTMLTexture&&h.delete(E)}function _(L){const E=L.target;E.removeEventListener("dispose",_),C(E)}function T(L){const E=n.get(L);if(E.__webglInit===void 0)return;const V=L.source,K=f.get(V);if(K){const $=K[E.__cacheKey];$.usedTimes--,$.usedTimes===0&&R(L),Object.keys(K).length===0&&f.delete(V)}n.remove(L)}function R(L){const E=n.get(L);i.deleteTexture(E.__webglTexture);const V=L.source,K=f.get(V);delete K[E.__cacheKey],a.memory.textures--}function C(L){const E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(E.__webglFramebuffer[K]))for(let $=0;$<E.__webglFramebuffer[K].length;$++)i.deleteFramebuffer(E.__webglFramebuffer[K][$]);else i.deleteFramebuffer(E.__webglFramebuffer[K]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[K])}else{if(Array.isArray(E.__webglFramebuffer))for(let K=0;K<E.__webglFramebuffer.length;K++)i.deleteFramebuffer(E.__webglFramebuffer[K]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let K=0;K<E.__webglColorRenderbuffer.length;K++)E.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[K]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const V=L.textures;for(let K=0,$=V.length;K<$;K++){const ce=n.get(V[K]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),a.memory.textures--),n.remove(V[K])}n.remove(L)}let I=0;function O(){I=0}function D(){return I}function P(L){I=L}function U(){const L=I;return L>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,L}function k(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function H(L,E){const V=n.get(L);if(L.isVideoTexture&&B(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){const K=L.image;if(K===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(V,L,E);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+E)}function N(L,E){const V=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){ie(V,L,E);return}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+E)}function q(L,E){const V=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){ie(V,L,E);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+E)}function Y(L,E){const V=n.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&V.__version!==L.version){de(V,L,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+E)}const le={[vn]:i.REPEAT,[Bn]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},se={[Et]:i.NEAREST,[lu]:i.NEAREST_MIPMAP_NEAREST,[er]:i.NEAREST_MIPMAP_LINEAR,[Tt]:i.LINEAR,[ra]:i.LINEAR_MIPMAP_NEAREST,[zn]:i.LINEAR_MIPMAP_LINEAR},Ee={[lp]:i.NEVER,[pp]:i.ALWAYS,[dp]:i.LESS,[Sr]:i.LEQUAL,[hp]:i.EQUAL,[Qc]:i.GEQUAL,[up]:i.GREATER,[fp]:i.NOTEQUAL};function oe(L,E){if(E.type===dn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Tt||E.magFilter===ra||E.magFilter===er||E.magFilter===zn||E.minFilter===Tt||E.minFilter===ra||E.minFilter===er||E.minFilter===zn)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,le[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,le[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,le[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,se[E.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,se[E.minFilter]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Ee[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Et||E.minFilter!==er&&E.minFilter!==zn||E.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function he(L,E){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",w));const K=E.source;let $=f.get(K);$===void 0&&($={},f.set(K,$));const ce=k(E);if(ce!==L.__cacheKey){$[ce]===void 0&&($[ce]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),$[ce].usedTimes++;const pe=$[L.__cacheKey];pe!==void 0&&($[L.__cacheKey].usedTimes--,pe.usedTimes===0&&R(E)),L.__cacheKey=ce,L.__webglTexture=$[ce].texture}return V}function W(L,E,V){return Math.floor(Math.floor(L/V)/E)}function J(L,E,V,K){const ce=L.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,V,K,E.data);else{ce.sort((Oe,fe)=>Oe.start-fe.start);let pe=0;for(let Oe=1;Oe<ce.length;Oe++){const fe=ce[pe],ue=ce[Oe],De=fe.start+fe.count,Be=W(ue.start,E.width,4),Ye=W(fe.start,E.width,4);ue.start<=De+1&&Be===Ye&&W(ue.start+ue.count-1,E.width,4)===Be?fe.count=Math.max(fe.count,ue.start+ue.count-fe.start):(++pe,ce[pe]=ue)}ce.length=pe+1;const Q=t.getParameter(i.UNPACK_ROW_LENGTH),ne=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Oe=0,fe=ce.length;Oe<fe;Oe++){const ue=ce[Oe],De=Math.floor(ue.start/4),Be=Math.ceil(ue.count/4),Ye=De%E.width,G=Math.floor(De/E.width),ge=Be,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,G),t.texSubImage2D(i.TEXTURE_2D,0,Ye,G,ge,te,V,K,E.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function ie(L,E,V){let K=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(K=i.TEXTURE_3D);const $=he(L,E),ce=E.source;t.bindTexture(K,L.__webglTexture,i.TEXTURE0+V);const pe=n.get(ce);if(ce.version!==pe.__version||$===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const te=st.getPrimaries(st.workingColorSpace),be=E.colorSpace===_i?null:st.getPrimaries(E.colorSpace),Me=E.colorSpace===_i||te===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let ne=m(E.image,!1,s.maxTextureSize);ne=xt(E,ne);const me=r.convert(E.format,E.colorSpace),Oe=r.convert(E.type);let fe=g(E.internalFormat,me,Oe,E.normalized,E.colorSpace,E.isVideoTexture);oe(K,E);let ue;const De=E.mipmaps,Be=E.isVideoTexture!==!0,Ye=pe.__version===void 0||$===!0,G=ce.dataReady,ge=S(E,ne);if(E.isDepthTexture)fe=x(E.format===Si,E.type),Ye&&(Be?t.texStorage2D(i.TEXTURE_2D,1,fe,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,fe,ne.width,ne.height,0,me,Oe,null));else if(E.isDataTexture)if(De.length>0){Be&&Ye&&t.texStorage2D(i.TEXTURE_2D,ge,fe,De[0].width,De[0].height);for(let te=0,be=De.length;te<be;te++)ue=De[te],Be?G&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ue.width,ue.height,me,Oe,ue.data):t.texImage2D(i.TEXTURE_2D,te,fe,ue.width,ue.height,0,me,Oe,ue.data);E.generateMipmaps=!1}else Be?(Ye&&t.texStorage2D(i.TEXTURE_2D,ge,fe,ne.width,ne.height),G&&J(E,ne,me,Oe)):t.texImage2D(i.TEXTURE_2D,0,fe,ne.width,ne.height,0,me,Oe,ne.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Be&&Ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,fe,De[0].width,De[0].height,ne.depth);for(let te=0,be=De.length;te<be;te++)if(ue=De[te],E.format!==rn)if(me!==null)if(Be){if(G)if(E.layerUpdates.size>0){const Me=Gd(ue.width,ue.height,E.format,E.type);for(const re of E.layerUpdates){const He=ue.data.subarray(re*Me/ue.data.BYTES_PER_ELEMENT,(re+1)*Me/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,re,ue.width,ue.height,1,me,He)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ue.width,ue.height,ne.depth,me,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,fe,ue.width,ue.height,ne.depth,0,ue.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?G&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ue.width,ue.height,ne.depth,me,Oe,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,fe,ue.width,ue.height,ne.depth,0,me,Oe,ue.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Be&&Ye&&t.texStorage2D(i.TEXTURE_2D,ge,fe,De[0].width,De[0].height);for(let te=0,be=De.length;te<be;te++)ue=De[te],E.format!==rn?me!==null?Be?G&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,ue.width,ue.height,me,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,te,fe,ue.width,ue.height,0,ue.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?G&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ue.width,ue.height,me,Oe,ue.data):t.texImage2D(i.TEXTURE_2D,te,fe,ue.width,ue.height,0,me,Oe,ue.data)}else if(E.isDataArrayTexture)if(Be){if(Ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,fe,ne.width,ne.height,ne.depth),G)if(E.layerUpdates.size>0){const te=Gd(ne.width,ne.height,E.format,E.type);for(const be of E.layerUpdates){const Me=ne.data.subarray(be*te/ne.data.BYTES_PER_ELEMENT,(be+1)*te/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,be,ne.width,ne.height,1,me,Oe,Me)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,me,Oe,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,fe,ne.width,ne.height,ne.depth,0,me,Oe,ne.data);else if(E.isData3DTexture)Be?(Ye&&t.texStorage3D(i.TEXTURE_3D,ge,fe,ne.width,ne.height,ne.depth),G&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,me,Oe,ne.data)):t.texImage3D(i.TEXTURE_3D,0,fe,ne.width,ne.height,ne.depth,0,me,Oe,ne.data);else if(E.isFramebufferTexture){if(Ye)if(Be)t.texStorage2D(i.TEXTURE_2D,ge,fe,ne.width,ne.height);else{let te=ne.width,be=ne.height;for(let Me=0;Me<ge;Me++)t.texImage2D(i.TEXTURE_2D,Me,fe,te,be,0,me,Oe,null),te>>=1,be>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){const te=i.canvas;if(te.hasAttribute("layoutsubtree")||te.setAttribute("layoutsubtree","true"),ne.parentNode!==te){te.appendChild(ne),h.add(E),te.onpaint=be=>{const Me=be.changedElements;for(const re of h)Me.includes(re.image)&&(re.needsUpdate=!0)},te.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ne);else{const Me=i.RGBA,re=i.RGBA,He=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Me,re,He,ne)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(De.length>0){if(Be&&Ye){const te=ot(De[0]);t.texStorage2D(i.TEXTURE_2D,ge,fe,te.width,te.height)}for(let te=0,be=De.length;te<be;te++)ue=De[te],Be?G&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,me,Oe,ue):t.texImage2D(i.TEXTURE_2D,te,fe,me,Oe,ue);E.generateMipmaps=!1}else if(Be){if(Ye){const te=ot(ne);t.texStorage2D(i.TEXTURE_2D,ge,fe,te.width,te.height)}G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Oe,ne)}else t.texImage2D(i.TEXTURE_2D,0,fe,me,Oe,ne);p(E)&&y(K),pe.__version=ce.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function de(L,E,V){if(E.image.length!==6)return;const K=he(L,E),$=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+V);const ce=n.get($);if($.version!==ce.__version||K===!0){t.activeTexture(i.TEXTURE0+V);const pe=st.getPrimaries(st.workingColorSpace),Q=E.colorSpace===_i?null:st.getPrimaries(E.colorSpace),ne=E.colorSpace===_i||pe===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);const me=E.isCompressedTexture||E.image[0].isCompressedTexture,Oe=E.image[0]&&E.image[0].isDataTexture,fe=[];for(let re=0;re<6;re++)!me&&!Oe?fe[re]=m(E.image[re],!0,s.maxCubemapSize):fe[re]=Oe?E.image[re].image:E.image[re],fe[re]=xt(E,fe[re]);const ue=fe[0],De=r.convert(E.format,E.colorSpace),Be=r.convert(E.type),Ye=g(E.internalFormat,De,Be,E.normalized,E.colorSpace),G=E.isVideoTexture!==!0,ge=ce.__version===void 0||K===!0,te=$.dataReady;let be=S(E,ue);oe(i.TEXTURE_CUBE_MAP,E);let Me;if(me){G&&ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,Ye,ue.width,ue.height);for(let re=0;re<6;re++){Me=fe[re].mipmaps;for(let He=0;He<Me.length;He++){const Ue=Me[He];E.format!==rn?De!==null?G?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,He,0,0,Ue.width,Ue.height,De,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,He,Ye,Ue.width,Ue.height,0,Ue.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,He,0,0,Ue.width,Ue.height,De,Be,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,He,Ye,Ue.width,Ue.height,0,De,Be,Ue.data)}}}else{if(Me=E.mipmaps,G&&ge){Me.length>0&&be++;const re=ot(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,be,Ye,re.width,re.height)}for(let re=0;re<6;re++)if(Oe){G?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,fe[re].width,fe[re].height,De,Be,fe[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ye,fe[re].width,fe[re].height,0,De,Be,fe[re].data);for(let He=0;He<Me.length;He++){const _t=Me[He].image[re].image;G?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,He+1,0,0,_t.width,_t.height,De,Be,_t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,He+1,Ye,_t.width,_t.height,0,De,Be,_t.data)}}else{G?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,De,Be,fe[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ye,De,Be,fe[re]);for(let He=0;He<Me.length;He++){const Ue=Me[He];G?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,He+1,0,0,De,Be,Ue.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,He+1,Ye,De,Be,Ue.image[re])}}}p(E)&&y(i.TEXTURE_CUBE_MAP),ce.__version=$.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function ae(L,E,V,K,$,ce){const pe=r.convert(V.format,V.colorSpace),Q=r.convert(V.type),ne=g(V.internalFormat,pe,Q,V.normalized,V.colorSpace),me=n.get(E),Oe=n.get(V);if(Oe.__renderTarget=E,!me.__hasExternalTextures){const fe=Math.max(1,E.width>>ce),ue=Math.max(1,E.height>>ce);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,ce,ne,fe,ue,E.depth,0,pe,Q,null):t.texImage2D($,ce,ne,fe,ue,0,pe,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Re(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,$,Oe.__webglTexture,0,ye(E)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,$,Oe.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(L,E,V){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){const K=E.depthTexture,$=K&&K.isDepthTexture?K.type:null,ce=x(E.stencilBuffer,$),pe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Re(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(E),ce,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(E),ce,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ce,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,L)}else{const K=E.textures;for(let $=0;$<K.length;$++){const ce=K[$],pe=r.convert(ce.format,ce.colorSpace),Q=r.convert(ce.type),ne=g(ce.internalFormat,pe,Q,ce.normalized,ce.colorSpace);Re(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(E),ne,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(E),ne,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ne,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $e(L,E,V){const K=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const $=n.get(E.depthTexture);if($.__renderTarget=E,(!$.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),K){if($.__webglInit===void 0&&($.__webglInit=!0,E.depthTexture.addEventListener("dispose",w)),$.__webglTexture===void 0){$.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),oe(i.TEXTURE_CUBE_MAP,E.depthTexture);const me=r.convert(E.depthTexture.format),Oe=r.convert(E.depthTexture.type);let fe;E.depthTexture.format===ii?fe=i.DEPTH_COMPONENT24:E.depthTexture.format===Si&&(fe=i.DEPTH24_STENCIL8);for(let ue=0;ue<6;ue++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,fe,E.width,E.height,0,me,Oe,null)}}else H(E.depthTexture,0);const ce=$.__webglTexture,pe=ye(E),Q=K?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ne=E.depthTexture.format===Si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===ii)Re(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,Q,ce,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,ne,Q,ce,0);else if(E.depthTexture.format===Si)Re(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,Q,ce,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,ne,Q,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fe(L){const E=n.get(L),V=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const K=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),K){const $=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,K.removeEventListener("dispose",$)};K.addEventListener("dispose",$),E.__depthDisposeCallback=$}E.__boundDepthTexture=K}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(V)for(let K=0;K<6;K++)$e(E.__webglFramebuffer[K],L,K);else{const K=L.texture.mipmaps;K&&K.length>0?$e(E.__webglFramebuffer[0],L,0):$e(E.__webglFramebuffer,L,0)}else if(V){E.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[K]),E.__webglDepthbuffer[K]===void 0)E.__webglDepthbuffer[K]=i.createRenderbuffer(),Se(E.__webglDepthbuffer[K],L,!1);else{const $=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=E.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ce)}}else{const K=L.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Se(E.__webglDepthbuffer,L,!1);else{const $=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ce)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(L,E,V){const K=n.get(L);E!==void 0&&ae(K.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Fe(L)}function we(L){const E=L.texture,V=n.get(L),K=n.get(E);L.addEventListener("dispose",_);const $=L.textures,ce=L.isWebGLCubeRenderTarget===!0,pe=$.length>1;if(pe||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=E.version,a.memory.textures++),ce){V.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[Q]=[];for(let ne=0;ne<E.mipmaps.length;ne++)V.__webglFramebuffer[Q][ne]=i.createFramebuffer()}else V.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)V.__webglFramebuffer[Q]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(pe)for(let Q=0,ne=$.length;Q<ne;Q++){const me=n.get($[Q]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Re(L)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Q=0;Q<$.length;Q++){const ne=$[Q];V.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);const me=r.convert(ne.format,ne.colorSpace),Oe=r.convert(ne.type),fe=g(ne.internalFormat,me,Oe,ne.normalized,ne.colorSpace,L.isXRRenderTarget===!0),ue=ye(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,fe,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,V.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Se(V.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),oe(i.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps&&E.mipmaps.length>0)for(let ne=0;ne<E.mipmaps.length;ne++)ae(V.__webglFramebuffer[Q][ne],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ne);else ae(V.__webglFramebuffer[Q],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);p(E)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(pe){for(let Q=0,ne=$.length;Q<ne;Q++){const me=$[Q],Oe=n.get(me);let fe=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(fe=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,Oe.__webglTexture),oe(fe,me),ae(V.__webglFramebuffer,L,me,i.COLOR_ATTACHMENT0+Q,fe,0),p(me)&&y(fe)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Q=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,K.__webglTexture),oe(Q,E),E.mipmaps&&E.mipmaps.length>0)for(let ne=0;ne<E.mipmaps.length;ne++)ae(V.__webglFramebuffer[ne],L,E,i.COLOR_ATTACHMENT0,Q,ne);else ae(V.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,Q,0);p(E)&&y(Q),t.unbindTexture()}L.depthBuffer&&Fe(L)}function We(L){const E=L.textures;for(let V=0,K=E.length;V<K;V++){const $=E[V];if(p($)){const ce=M(L),pe=n.get($).__webglTexture;t.bindTexture(ce,pe),y(ce),t.unbindTexture()}}}const et=[],ht=[];function ee(L){if(L.samples>0){if(Re(L)===!1){const E=L.textures,V=L.width,K=L.height;let $=i.COLOR_BUFFER_BIT;const ce=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(L),Q=E.length>1;if(Q)for(let me=0;me<E.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer);const ne=L.texture.mipmaps;ne&&ne.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let me=0;me<E.length;me++){if(L.resolveDepthBuffer&&(L.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[me]);const Oe=n.get(E[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,V,K,0,0,V,K,$,i.NEAREST),c===!0&&(et.length=0,ht.length=0,et.push(i.COLOR_ATTACHMENT0+me),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&(et.push(ce),ht.push(ce),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ht)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let me=0;me<E.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,pe.__webglColorRenderbuffer[me]);const Oe=n.get(E[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){const E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ye(L){return Math.min(s.maxSamples,L.samples)}function Re(L){const E=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function B(L){const E=a.render.frame;d.get(L)!==E&&(d.set(L,E),L.update())}function xt(L,E){const V=L.colorSpace,K=L.format,$=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==hn&&V!==_i&&(st.getTransfer(V)===ut?(K!==rn||$!==nn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",V)),E}function ot(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=O,this.getTextureUnits=D,this.setTextureUnits=P,this.setTexture2D=H,this.setTexture2DArray=N,this.setTexture3D=q,this.setTextureCube=Y,this.rebindTextures=Ke,this.setupRenderTarget=we,this.updateRenderTargetMipmap=We,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=Re,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Ux(i,e){function t(n,s=_i){let r;const a=st.getTransfer(s);if(n===nn)return i.UNSIGNED_BYTE;if(n===Kc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===du)return i.BYTE;if(n===hu)return i.SHORT;if(n===ji)return i.UNSIGNED_SHORT;if(n===jc)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===Yt)return i.HALF_FLOAT;if(n===pu)return i.ALPHA;if(n===mu)return i.RGB;if(n===rn)return i.RGBA;if(n===ii)return i.DEPTH_COMPONENT;if(n===Si)return i.DEPTH_STENCIL;if(n===Da)return i.RED;if(n===Jc)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===Zc)return i.RG_INTEGER;if(n===$c)return i.RGBA_INTEGER;if(n===aa||n===oa||n===ca||n===la)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qo||n===Xo||n===jo||n===Ko)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yo||n===Jo||n===Zo||n===$o||n===Qo||n===ga||n===ec)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yo||n===Jo)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$o)return r.COMPRESSED_R11_EAC;if(n===Qo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ga)return r.COMPRESSED_RG11_EAC;if(n===ec)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===tc||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===cc||n===lc||n===dc||n===hc||n===uc||n===fc||n===pc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ic)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ac)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mc||n===gc||n===bc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===mc)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vc||n===xc||n===ba||n===_c)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kx=`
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

}`;class Bx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Ru(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new At({vertexShader:Ox,fragmentShader:kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new Ji(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zx extends Yi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,b=null;const v=typeof XRWebGLBinding<"u",m=new Bx,p={},y=t.getContextAttributes();let M=null,g=null;const x=[],S=[],w=new Ve;let _=null,T=null;const R=new Xt;R.viewport=new at;const C=new Xt;C.viewport=new at;const I=[R,C],O=new km;let D=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let J=x[W];return J===void 0&&(J=new Ja,x[W]=J),J.getTargetRaySpace()},this.getControllerGrip=function(W){let J=x[W];return J===void 0&&(J=new Ja,x[W]=J),J.getGripSpace()},this.getHand=function(W){let J=x[W];return J===void 0&&(J=new Ja,x[W]=J),J.getHandSpace()};function U(W){const J=S.indexOf(W.inputSource);if(J===-1)return;const ie=x[J];ie!==void 0&&(ie.update(W.inputSource,W.frame,l||a),ie.dispatchEvent({type:W.type,data:W.inputSource}))}function k(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",H);for(let W=0;W<x.length;W++){const J=S[W];J!==null&&(S[W]=null,x[W].disconnect(J))}D=null,P=null,m.reset();for(const W in p)delete p[W];if(e.setRenderTarget(M),f=null,u=null,h=null,s=null,g=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(w.width,w.height,!1),T!==null){const W=T.camera;W.fov=T.fov,W.zoom=T.zoom,W.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",k),s.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,de=null,ae=null;y.depth&&(ae=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=y.stencil?Si:ii,de=y.stencil?Rs:Hn);const Se={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Se),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),g=new Lt(u.textureWidth,u.textureHeight,{format:rn,type:nn,depthTexture:new si(u.textureWidth,u.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const ie={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),g=new Lt(f.framebufferWidth,f.framebufferHeight,{format:rn,type:nn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(W){for(let J=0;J<W.removed.length;J++){const ie=W.removed[J],de=S.indexOf(ie);de>=0&&(S[de]=null,x[de].disconnect(ie))}for(let J=0;J<W.added.length;J++){const ie=W.added[J];let de=S.indexOf(ie);if(de===-1){for(let Se=0;Se<x.length;Se++)if(Se>=S.length){S.push(ie),de=Se;break}else if(S[Se]===null){S[Se]=ie,de=Se;break}if(de===-1)break}const ae=x[de];ae&&ae.connect(ie)}}const N=new F,q=new F;function Y(W,J,ie){N.setFromMatrixPosition(J.matrixWorld),q.setFromMatrixPosition(ie.matrixWorld);const de=N.distanceTo(q),ae=J.projectionMatrix.elements,Se=ie.projectionMatrix.elements,$e=ae[14]/(ae[10]-1),Fe=ae[14]/(ae[10]+1),Ke=(ae[9]+1)/ae[5],we=(ae[9]-1)/ae[5],We=(ae[8]-1)/ae[0],et=(Se[8]+1)/Se[0],ht=$e*We,ee=$e*et,ye=de/(-We+et),Re=ye*-We;if(J.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Re),W.translateZ(ye),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),ae[10]===-1)W.projectionMatrix.copy(J.projectionMatrix),W.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const B=$e+ye,xt=Fe+ye,ot=ht-Re,L=ee+(de-Re),E=Ke*Fe/xt*B,V=we*Fe/xt*B;W.projectionMatrix.makePerspective(ot,L,E,V,B,xt),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function le(W,J){J===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(J.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let J=W.near,ie=W.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(ie=m.depthFar)),O.near=C.near=R.near=J,O.far=C.far=R.far=ie,(D!==O.near||P!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),D=O.near,P=O.far),O.layers.mask=W.layers.mask|6,R.layers.mask=O.layers.mask&-5,C.layers.mask=O.layers.mask&-3;const de=W.parent,ae=O.cameras;le(O,de);for(let Se=0;Se<ae.length;Se++)le(ae[Se],de);ae.length===2?Y(O,R,C):O.projectionMatrix.copy(R.projectionMatrix),T===null&&W.isPerspectiveCamera&&(T={camera:W,fov:W.fov,zoom:W.zoom}),se(W,O,de)};function se(W,J,ie){ie===null?W.matrix.copy(J.matrixWorld):(W.matrix.copy(ie.matrixWorld),W.matrix.invert(),W.matrix.multiply(J.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(J.projectionMatrix),W.projectionMatrixInverse.copy(J.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Cs*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(W){return p[W]};let Ee=null;function oe(W,J){if(d=J.getViewerPose(l||a),b=J,d!==null){const ie=d.views;f!==null&&(e.setRenderTargetFramebuffer(g,f.framebuffer),e.setRenderTarget(g));let de=!1;ie.length!==O.cameras.length&&(O.cameras.length=0,de=!0);for(let Fe=0;Fe<ie.length;Fe++){const Ke=ie[Fe];let we=null;if(f!==null)we=f.getViewport(Ke);else{const et=h.getViewSubImage(u,Ke);we=et.viewport,Fe===0&&(e.setRenderTargetTextures(g,et.colorTexture,et.depthStencilTexture),e.setRenderTarget(g))}let We=I[Fe];We===void 0&&(We=new Xt,We.layers.enable(Fe),We.viewport=new at,I[Fe]=We),We.matrix.fromArray(Ke.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(Ke.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(we.x,we.y,we.width,we.height),Fe===0&&(O.matrix.copy(We.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),de===!0&&O.cameras.push(We)}const ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const Fe=h.getDepthInformation(ie[0]);Fe&&Fe.isValid&&Fe.texture&&m.init(Fe,s.renderState)}if(ae&&ae.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let Fe=0;Fe<ie.length;Fe++){const Ke=ie[Fe].camera;if(Ke){let we=p[Ke];we||(we=new Ru,p[Ke]=we);const We=h.getCameraImage(Ke);we.sourceTexture=We}}}}for(let ie=0;ie<x.length;ie++){const de=S[ie],ae=x[ie];de!==null&&ae!==void 0&&ae.update(de,J,l||a)}Ee&&Ee(W,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),b=null}const he=new Uu;he.setAnimationLoop(oe),this.setAnimationLoop=function(W){Ee=W},this.dispose=function(){}}}const Gx=new Xe,Hu=new Ze;Hu.set(-1,0,0,0,1,0,0,0,1);function Vx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Cu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,M,g){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,g)):p.isMeshMatcapMaterial?(r(m,p),b(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,y,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),M=y.envMap,g=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Gx.makeRotationFromEuler(g)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Hu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function b(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Hx(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(g,x){const S=x.program;n.uniformBlockBinding(g,S)}function l(g,x){let S=s[g.id];S===void 0&&(m(g),S=d(g),s[g.id]=S,g.addEventListener("dispose",y));const w=x.program;n.updateUBOMapping(g,w);const _=e.render.frame;r[g.id]!==_&&(u(g),r[g.id]=_)}function d(g){const x=h();g.__bindingPointIndex=x;const S=i.createBuffer(),w=g.__size,_=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,w,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,S),S}function h(){for(let g=0;g<o;g++)if(a.indexOf(g)===-1)return a.push(g),g;return Je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(g){const x=s[g.id],S=g.uniforms,w=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let _=0,T=S.length;_<T;_++){const R=S[_];if(Array.isArray(R))for(let C=0,I=R.length;C<I;C++)f(R[C],_,C,w);else f(R,_,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(g,x,S,w){if(v(g,x,S,w)===!0){const _=g.__offset,T=g.value;if(Array.isArray(T)){let R=0;for(let C=0;C<T.length;C++){const I=T[C],O=p(I);b(I,g.__data,R),typeof I!="number"&&typeof I!="boolean"&&!I.isMatrix3&&!ArrayBuffer.isView(I)&&(R+=O.storage/Float32Array.BYTES_PER_ELEMENT)}}else b(T,g.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,g.__data)}}function b(g,x,S){typeof g=="number"||typeof g=="boolean"?x[0]=g:g.isMatrix3?(x[0]=g.elements[0],x[1]=g.elements[1],x[2]=g.elements[2],x[3]=0,x[4]=g.elements[3],x[5]=g.elements[4],x[6]=g.elements[5],x[7]=0,x[8]=g.elements[6],x[9]=g.elements[7],x[10]=g.elements[8],x[11]=0):ArrayBuffer.isView(g)?x.set(new g.constructor(g.buffer,g.byteOffset,x.length)):g.toArray(x,S)}function v(g,x,S,w){const _=g.value,T=x+"_"+S;if(w[T]===void 0)return typeof _=="number"||typeof _=="boolean"?w[T]=_:ArrayBuffer.isView(_)?w[T]=_.slice():w[T]=_.clone(),!0;{const R=w[T];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return w[T]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function m(g){const x=g.uniforms;let S=0;const w=16;for(let T=0,R=x.length;T<R;T++){const C=Array.isArray(x[T])?x[T]:[x[T]];for(let I=0,O=C.length;I<O;I++){const D=C[I],P=Array.isArray(D.value)?D.value:[D.value];for(let U=0,k=P.length;U<k;U++){const H=P[U],N=p(H),q=S%w,Y=q%N.boundary,le=q+Y;S+=Y,le!==0&&w-le<N.storage&&(S+=w-le),D.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=S,S+=N.storage}}}const _=S%w;return _>0&&(S+=w-_),g.__size=S,g.__cache={},this}function p(g){const x={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(x.boundary=4,x.storage=4):g.isVector2?(x.boundary=8,x.storage=8):g.isVector3||g.isColor?(x.boundary=16,x.storage=12):g.isVector4?(x.boundary=16,x.storage=16):g.isMatrix3?(x.boundary=48,x.storage=48):g.isMatrix4?(x.boundary=64,x.storage=64):g.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(x.boundary=16,x.storage=g.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",g),x}function y(g){const x=g.target;x.removeEventListener("dispose",y);const S=a.indexOf(x.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function M(){for(const g in s)i.deleteBuffer(s[g]);a=[],s={},r={}}return{bind:c,update:l,dispose:M}}const Wx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Nn=null;function qx(){return Nn===null&&(Nn=new Ci(Wx,16,16,Ki,Yt),Nn.name="DFG_LUT",Nn.minFilter=Tt,Nn.magFilter=Tt,Nn.wrapS=Bn,Nn.wrapT=Bn,Nn.generateMipmaps=!1,Nn.needsUpdate=!0),Nn}class Xx{constructor(e={}){const{canvas:t=bp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=nn}=e;this.isWebGLRenderer=!0;let b;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=n.getContextAttributes().alpha}else b=a;const v=f,m=new Set([$c,Zc,Jc]),p=new Set([nn,Hn,ji,Rs,Kc,Yc]),y=new Uint32Array(4),M=new Int32Array(4),g=new F;let x=null,S=null;const w=[],_=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let C=!1,I=null,O=null,D=null,P=null;this._outputColorSpace=It;let U=0,k=0,H=null,N=-1,q=null;const Y=new at,le=new at;let se=null;const Ee=new Pe(0);let oe=0,he=t.width,W=t.height,J=1,ie=null,de=null;const ae=new at(0,0,he,W),Se=new at(0,0,he,W);let $e=!1;const Fe=new Is;let Ke=!1,we=!1;const We=new Xe,et=new F,ht=new at,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ye=!1;function Re(){return H===null?J:1}let B=n;function xt(A,z){return t.getContext(A,z)}let ot,L,E,V,K,$,ce,pe,Q,ne,me,Oe,fe,ue,De,Be,Ye,G,ge,te,be,Me,re;try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wc}`),t.addEventListener("webglcontextlost",_t,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",xn,!1),B===null){const z="webgl2";if(B=xt(z,A),B===null)throw xt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(A){throw t.removeEventListener("webglcontextlost",_t,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",xn,!1),Je("WebGLRenderer: "+A.message),A}function He(){ot=new qb(B),ot.init(),be=new Ux(B,ot),L=new Fb(B,ot,e,be),E=new Nx(B,ot),L.reversedDepthBuffer&&u&&E.buffers.depth.setReversed(!0),O=B.createFramebuffer(),D=B.createFramebuffer(),P=B.createFramebuffer(),V=new Kb(B),K=new _x,$=new Fx(B,ot,E,K,L,be,V),ce=new Wb(R),pe=new Jm(B),Me=new Ib(B,pe),Q=new Xb(B,pe,V,Me),ne=new Jb(B,Q,pe,Me,V),G=new Yb(B,L,$),De=new Ub(K),me=new xx(R,ce,ot,L,Me,De),Oe=new Vx(R,K),fe=new Mx,ue=new Rx(ot),Ye=new Lb(R,ce,E,ne,b,c),Be=new Ix(R,ne,L),re=new Hx(B,V,L,E),ge=new Nb(B,ot,V),te=new jb(B,ot,V),V.programs=me.programs,R.capabilities=L,R.extensions=ot,R.properties=K,R.renderLists=fe,R.shadowMap=Be,R.state=E,R.info=V}v!==nn&&(T=new $b(v,t.width,t.height,o,s,r));const Ue=new zx(R,B);this.xr=Ue,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const A=ot.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ot.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(A){A!==void 0&&(J=A,this.setSize(he,W,!1))},this.getSize=function(A){return A.set(he,W)},this.setSize=function(A,z,Z=!0){if(Ue.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}he=A,W=z,t.width=Math.floor(A*J),t.height=Math.floor(z*J),Z===!0&&(t.style.width=A+"px",t.style.height=z+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(he*J,W*J).floor()},this.setDrawingBufferSize=function(A,z,Z){he=A,W=z,J=Z,t.width=Math.floor(A*Z),t.height=Math.floor(z*Z),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(v===nn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Y)},this.getViewport=function(A){return A.copy(ae)},this.setViewport=function(A,z,Z,X){A.isVector4?ae.set(A.x,A.y,A.z,A.w):ae.set(A,z,Z,X),E.viewport(Y.copy(ae).multiplyScalar(J).round())},this.getScissor=function(A){return A.copy(Se)},this.setScissor=function(A,z,Z,X){A.isVector4?Se.set(A.x,A.y,A.z,A.w):Se.set(A,z,Z,X),E.scissor(le.copy(Se).multiplyScalar(J).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(A){E.setScissorTest($e=A)},this.setOpaqueSort=function(A){ie=A},this.setTransparentSort=function(A){de=A},this.getClearColor=function(A){return A.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,Z=!0){let X=0;if(A){let j=!1;if(H!==null){const _e=H.texture.format;j=m.has(_e)}if(j){const _e=H.texture.type,Ae=p.has(_e),xe=Ye.getClearColor(),Le=Ye.getClearAlpha(),ke=xe.r,tt=xe.g,it=xe.b;Ae?(y[0]=ke,y[1]=tt,y[2]=it,y[3]=Le,B.clearBufferuiv(B.COLOR,0,y)):(M[0]=ke,M[1]=tt,M[2]=it,M[3]=Le,B.clearBufferiv(B.COLOR,0,M))}else X|=B.COLOR_BUFFER_BIT}z&&(X|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){t.removeEventListener("webglcontextlost",_t,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",xn,!1),Ye.dispose(),fe.dispose(),ue.dispose(),K.dispose(),ce.dispose(),ne.dispose(),Me.dispose(),re.dispose(),me.dispose(),Ue.dispose(),Ue.removeEventListener("sessionstart",Ll),Ue.removeEventListener("sessionend",Il),Di.stop()};function _t(A){A.preventDefault(),xa("WebGLRenderer: Context Lost."),C=!0}function lt(){xa("WebGLRenderer: Context Restored."),C=!1;const A=V.autoReset,z=Be.enabled,Z=Be.autoUpdate,X=Be.needsUpdate,j=Be.type;He(),V.autoReset=A,Be.enabled=z,Be.autoUpdate=Z,Be.needsUpdate=X,Be.type=j}function xn(A){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Dn(A){const z=A.target;z.removeEventListener("dispose",Dn),Lf(z)}function Lf(A){If(A),K.remove(A)}function If(A){const z=K.get(A).programs;z!==void 0&&(z.forEach(function(Z){me.releaseProgram(Z)}),A.isShaderMaterial&&me.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,Z,X,j,_e){z===null&&(z=ee);const Ae=j.isMesh&&j.matrixWorld.determinantAffine()<0,xe=Uf(A,z,Z,X,j);E.setMaterial(X,Ae);let Le=Z.index,ke=1;if(X.wireframe===!0){if(Le=Q.getWireframeAttribute(Z),Le===void 0)return;ke=2}const tt=Z.drawRange,it=Z.attributes.position;let Ie=tt.start*ke,dt=(tt.start+tt.count)*ke;_e!==null&&(Ie=Math.max(Ie,_e.start*ke),dt=Math.min(dt,(_e.start+_e.count)*ke)),Le!==null?(Ie=Math.max(Ie,0),dt=Math.min(dt,Le.count)):it!=null&&(Ie=Math.max(Ie,0),dt=Math.min(dt,it.count));const Pt=dt-Ie;if(Pt<0||Pt===1/0)return;Me.setup(j,X,xe,Z,Le);let Mt,vt=ge;if(Le!==null&&(Mt=pe.get(Le),vt=te,vt.setIndex(Mt)),j.isMesh)X.wireframe===!0?(E.setLineWidth(X.wireframeLinewidth*Re()),vt.setMode(B.LINES)):vt.setMode(B.TRIANGLES);else if(j.isLine){let Vt=X.linewidth;Vt===void 0&&(Vt=1),E.setLineWidth(Vt*Re()),j.isLineSegments?vt.setMode(B.LINES):j.isLineLoop?vt.setMode(B.LINE_LOOP):vt.setMode(B.LINE_STRIP)}else j.isPoints?vt.setMode(B.POINTS):j.isSprite&&vt.setMode(B.TRIANGLES);if(j.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))vt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Vt=j._multiDrawStarts,Te=j._multiDrawCounts,Jt=j._multiDrawCount,ct=Le?pe.get(Le).bytesPerElement:1,un=K.get(X).currentProgram.getUniforms();for(let Ln=0;Ln<Jt;Ln++)un.setValue(B,"_gl_DrawID",Ln),vt.render(Vt[Ln]/ct,Te[Ln])}else if(j.isInstancedMesh)vt.renderInstances(Ie,Pt,j.count);else if(Z.isInstancedBufferGeometry){const Vt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Te=Math.min(Z.instanceCount,Vt);vt.renderInstances(Ie,Pt,Te)}else vt.render(Ie,Pt)};function Dl(A,z,Z,X){I!==null&&A.isNodeMaterial&&I.setObject(X,A),Ke===!0&&De.setState(A,Z,!1),A.transparent===!0&&A.side===tn&&A.forceSinglePass===!1?(A.side=jt,A.needsUpdate=!0,Tr(A,z,X),A.side=Ai,A.needsUpdate=!0,Tr(A,z,X),A.side=tn):Tr(A,z,X)}this.compile=function(A,z,Z=null){Z===null&&(Z=A),I!==null&&I.renderStart(A,z,Z),S=ue.get(Z),S.init(z),_.push(S),Z.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),A!==Z&&A.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),we=this.localClippingEnabled,Ke=De.init(this.clippingPlanes,we),Ke===!0&&De.setGlobalState(this.clippingPlanes,z),I!==null&&Be.render(S.state.shadowsArray,Z,z);const X=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const _e=j.material;if(_e)if(Array.isArray(_e))for(let Ae=0;Ae<_e.length;Ae++){const xe=_e[Ae];Dl(xe,Z,z,j),X.add(xe)}else Dl(_e,Z,z,j),X.add(_e)}),S=_.pop(),I!==null&&I.renderEnd(),X},this.compileAsync=function(A,z,Z=null){const X=this.compile(A,z,Z);return new Promise(j=>{function _e(){if(X.forEach(function(Ae){const Le=K.get(Ae).currentProgram;(Le===void 0||Le.isReady())&&X.delete(Ae)}),X.size===0){j(A);return}setTimeout(_e,10)}ot.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Ba=null;function Nf(A){Ba&&Ba(A)}function Ll(){Di.stop()}function Il(){Di.start()}const Di=new Uu;Di.setAnimationLoop(Nf),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(A){Ba=A,Ue.setAnimationLoop(A),A===null?Di.stop():Di.start()},Ue.addEventListener("sessionstart",Ll),Ue.addEventListener("sessionend",Il),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(A,z);const Z=Ue.enabled===!0&&Ue.isPresenting===!0,X=T!==null&&(H===null||Z)&&T.begin(R,H);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Ue.enabled===!0&&Ue.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ue.cameraAutoUpdate===!0&&Ue.updateCamera(z),z=Ue.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,z,H),S=ue.get(A,_.length),S.init(z),S.state.textureUnits=$.getTextureUnits(),_.push(S),We.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Fe.setFromProjectionMatrix(We,Gn,z.reversedDepth),we=this.localClippingEnabled,Ke=De.init(this.clippingPlanes,we),x=fe.get(A,w.length),x.init(),w.push(x),Ue.enabled===!0&&Ue.isPresenting===!0){const Ae=R.xr.getDepthSensingMesh();Ae!==null&&za(Ae,z,-1/0,R.sortObjects)}za(A,z,0,R.sortObjects),x.finish(),I!==null&&I.updateLights(S.state.lightsArray),R.sortObjects===!0&&x.sort(ie,de),ye=Ue.enabled===!1||Ue.isPresenting===!1||Ue.hasDepthSensing()===!1,ye&&Ye.addToRenderList(x,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ke===!0&&De.beginShadows();const j=S.state.shadowsArray;if(Be.render(j,A,z),Ke===!0&&De.endShadows(),(X&&T.hasRenderPass())===!1){const Ae=x.opaque,xe=x.transmissive;if(S.setupLights(),z.isArrayCamera){const Le=z.cameras;if(xe.length>0)for(let ke=0,tt=Le.length;ke<tt;ke++){const it=Le[ke];Fl(Ae,xe,A,it)}ye&&Ye.render(A);for(let ke=0,tt=Le.length;ke<tt;ke++){const it=Le[ke];Nl(x,A,it,it.viewport)}}else xe.length>0&&Fl(Ae,xe,A,z),ye&&Ye.render(A),Nl(x,A,z)}H!==null&&k===0&&($.updateMultisampleRenderTarget(H),$.updateRenderTargetMipmap(H)),X&&T.end(R),A.isScene===!0&&A.onAfterRender(R,A,z),Me.resetDefaultState(),N=-1,q=null,_.pop(),_.length>0?(S=_[_.length-1],$.setTextureUnits(S.state.textureUnits),Ke===!0&&De.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,w.pop(),w.length>0?x=w[w.length-1]:x=null,I!==null&&I.renderEnd()};function za(A,z,Z,X){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLightProbeGrid)S.pushLightProbeGrid(A);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||A.intersectsFrustum(Fe)){X&&ht.setFromMatrixPosition(A.matrixWorld).applyMatrix4(We);const Ae=ne.update(A),xe=A.material;xe.visible&&x.push(A,Ae,xe,Z,ht.z,null,z)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||A.intersectsFrustum(Fe))){const Ae=ne.update(A),xe=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ht.copy(A.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),ht.copy(Ae.boundingSphere.center)),ht.applyMatrix4(A.matrixWorld).applyMatrix4(We)),Array.isArray(xe)){const Le=Ae.groups;for(let ke=0,tt=Le.length;ke<tt;ke++){const it=Le[ke],Ie=xe[it.materialIndex];Ie&&Ie.visible&&x.push(A,Ae,Ie,Z,ht.z,it,z)}}else xe.visible&&x.push(A,Ae,xe,Z,ht.z,null,z)}}const _e=A.children;for(let Ae=0,xe=_e.length;Ae<xe;Ae++)za(_e[Ae],z,Z,X)}function Nl(A,z,Z,X){const{opaque:j,transmissive:_e,transparent:Ae}=A;S.setupLightsView(Z),Ke===!0&&De.setGlobalState(R.clippingPlanes,Z),X&&E.viewport(Y.copy(X)),j.length>0&&Er(j,z,Z),_e.length>0&&Er(_e,z,Z),Ae.length>0&&Er(Ae,z,Z),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function Fl(A,z,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){const Ie=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new Lt(1,1,{generateMipmaps:!0,type:Ie?Yt:nn,minFilter:zn,samples:Math.max(4,L.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}const _e=S.state.transmissionRenderTarget[X.id],Ae=X.viewport||Y;_e.setSize(Ae.z*R.transmissionResolutionScale,Ae.w*R.transmissionResolutionScale);const xe=R.getRenderTarget(),Le=R.getActiveCubeFace(),ke=R.getActiveMipmapLevel();R.setRenderTarget(_e),R.getClearColor(Ee),oe=R.getClearAlpha(),oe<1&&R.setClearColor(16777215,.5),R.clear(),ye&&Ye.render(Z);const tt=R.toneMapping;R.toneMapping=Vn;const it=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),S.setupLightsView(X),Ke===!0&&De.setGlobalState(R.clippingPlanes,X),Er(A,Z,X),$.updateMultisampleRenderTarget(_e),$.updateRenderTargetMipmap(_e),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let dt=0,Pt=z.length;dt<Pt;dt++){const Mt=z[dt],{object:vt,geometry:Vt,material:Te,group:Jt}=Mt;if(Te.side===tn&&vt.layers.test(X.layers)){const ct=Te.side;Te.side=jt,Te.needsUpdate=!0,Ul(vt,Z,X,Vt,Te,Jt),Te.side=ct,Te.needsUpdate=!0,Ie=!0}}Ie===!0&&($.updateMultisampleRenderTarget(_e),$.updateRenderTargetMipmap(_e))}R.setRenderTarget(xe,Le,ke),R.setClearColor(Ee,oe),it!==void 0&&(X.viewport=it),R.toneMapping=tt}function Er(A,z,Z){const X=z.isScene===!0?z.overrideMaterial:null;for(let j=0,_e=A.length;j<_e;j++){const Ae=A[j],{object:xe,geometry:Le,group:ke}=Ae;let tt=Ae.material;tt.allowOverride===!0&&X!==null&&(tt=X),xe.layers.test(Z.layers)&&Ul(xe,z,Z,Le,tt,ke)}}function Ul(A,z,Z,X,j,_e){I!==null&&j.isNodeMaterial&&I.setObject(A,j),A.onBeforeRender(R,z,Z,X,j,_e),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(R,z,Z,X,A,_e),j.transparent===!0&&j.side===tn&&j.forceSinglePass===!1?(j.side=jt,j.needsUpdate=!0,R.renderBufferDirect(Z,z,X,j,A,_e),j.side=Ai,j.needsUpdate=!0,R.renderBufferDirect(Z,z,X,j,A,_e),j.side=tn):R.renderBufferDirect(Z,z,X,j,A,_e),A.onAfterRender(R,z,Z,X,j,_e)}function Tr(A,z,Z){z.isScene!==!0&&(z=ee);const X=K.get(A),j=S.state.lights,_e=S.state.shadowsArray,Ae=j.state.version,xe=me.getParameters(A,j.state,_e,z,Z,S.state.lightProbeGridArray),Le=me.getProgramCacheKey(xe);let ke=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,X.fog=z.fog;const tt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=ce.get(A.envMap||X.environment,tt),X.envMapRotation=X.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,ke===void 0&&(A.addEventListener("dispose",Dn),ke=new Map,X.programs=ke);let it=ke.get(Le);if(it!==void 0){if(X.currentProgram===it&&X.lightsStateVersion===Ae)return kl(A,xe),it}else xe.uniforms=me.getUniforms(A),I!==null&&A.isNodeMaterial&&I.build(A,Z,xe),A.onBeforeCompile(xe,R),it=me.acquireProgram(xe,Le),ke.set(Le,it),X.uniforms=xe.uniforms;const Ie=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ie.clippingPlanes=De.uniform),kl(A,xe),X.needsLights=kf(A),X.lightsStateVersion=Ae,X.needsLights&&(Ie.ambientLightColor.value=j.state.ambient,Ie.lightProbe.value=j.state.probe,Ie.sunLights.value=j.state.sun,Ie.sunLightShadows.value=j.state.sunShadow,Ie.directionalLights.value=j.state.directional,Ie.directionalLightShadows.value=j.state.directionalShadow,Ie.spotLights.value=j.state.spot,Ie.spotLightShadows.value=j.state.spotShadow,Ie.rectAreaLights.value=j.state.rectArea,Ie.ltc_1.value=j.state.rectAreaLTC1,Ie.ltc_2.value=j.state.rectAreaLTC2,Ie.pointLights.value=j.state.point,Ie.pointLightShadows.value=j.state.pointShadow,Ie.hemisphereLights.value=j.state.hemi,Ie.sunShadowMatrix.value=j.state.sunShadowMatrix,Ie.sunShadowCascade.value=j.state.sunShadowCascade,Ie.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ie.spotLightMatrix.value=j.state.spotLightMatrix,Ie.spotLightMap.value=j.state.spotLightMap,Ie.pointShadowMatrix.value=j.state.pointShadowMatrix),X.lightProbeGrid=S.state.lightProbeGridArray.length>0,X.currentProgram=it,X.uniformsList=null,it}function Ol(A){if(A.uniformsList===null){const z=A.currentProgram.getUniforms();A.uniformsList=ha.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function kl(A,z){const Z=K.get(A);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.batchingColor=z.batchingColor,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.instancingMorph=z.instancingMorph,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function Ff(A,z){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;g.setFromMatrixPosition(z.matrixWorld);for(let Z=0,X=A.length;Z<X;Z++){const j=A[Z];if(j.texture!==null&&j.boundingBox.containsPoint(g))return j}return null}function Uf(A,z,Z,X,j){z.isScene!==!0&&(z=ee),$.resetTextureUnits();const _e=z.fog,Ae=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?z.environment:null,xe=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:st.workingColorSpace,Le=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,ke=ce.get(X.envMap||Ae,Le),tt=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,it=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ie=!!Z.morphAttributes.position,dt=!!Z.morphAttributes.normal,Pt=!!Z.morphAttributes.color;let Mt=Vn;X.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Mt=R.toneMapping);const vt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Vt=vt!==void 0?vt.length:0,Te=K.get(X),Jt=S.state.lights;if(Ke===!0&&(we===!0||A!==q)){const yt=A===q&&X.id===N;De.setState(X,A,yt)}let ct=!1;X.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==Jt.state.version||Te.outputColorSpace!==xe||j.isBatchedMesh&&Te.batching===!1||!j.isBatchedMesh&&Te.batching===!0||j.isBatchedMesh&&Te.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Te.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Te.instancing===!1||!j.isInstancedMesh&&Te.instancing===!0||j.isSkinnedMesh&&Te.skinning===!1||!j.isSkinnedMesh&&Te.skinning===!0||j.isInstancedMesh&&Te.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Te.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Te.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Te.instancingMorph===!1&&j.morphTexture!==null||Te.envMap!==ke||X.fog===!0&&Te.fog!==_e||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==De.numPlanes||Te.numIntersection!==De.numIntersection)||Te.vertexAlphas!==tt||Te.vertexTangents!==it||Te.morphTargets!==Ie||Te.morphNormals!==dt||Te.morphColors!==Pt||Te.toneMapping!==Mt||Te.morphTargetsCount!==Vt||!!Te.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(ct=!0):(ct=!0,Te.__version=X.version);let un=Te.currentProgram;ct===!0&&(un=Tr(X,z,j),I&&X.isNodeMaterial&&I.onUpdateProgram(X,un,Te));let Ln=!1,ci=!1,$i=!1;const gt=un.getUniforms(),Rt=Te.uniforms;if(E.useProgram(un.program)&&(Ln=!0,ci=!0,$i=!0),X.id!==N&&(N=X.id,ci=!0),Te.needsLights){const yt=Ff(S.state.lightProbeGridArray,j);Te.lightProbeGrid!==yt&&(Te.lightProbeGrid=yt,ci=!0)}if(Ln||q!==A){E.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),gt.setValue(B,"projectionMatrix",A.projectionMatrix),gt.setValue(B,"viewMatrix",A.matrixWorldInverse);const di=gt.map.cameraPosition;di!==void 0&&di.setValue(B,et.setFromMatrixPosition(A.matrixWorld)),L.logarithmicDepthBuffer&&gt.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&gt.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),q!==A&&(q=A,ci=!0,$i=!0)}if(Te.needsLights&&(Jt.state.sunShadowMap.length>0&&gt.setValue(B,"sunShadowMap",Jt.state.sunShadowMap,$),Jt.state.directionalShadowMap.length>0&&gt.setValue(B,"directionalShadowMap",Jt.state.directionalShadowMap,$),Jt.state.spotShadowMap.length>0&&gt.setValue(B,"spotShadowMap",Jt.state.spotShadowMap,$),Jt.state.pointShadowMap.length>0&&gt.setValue(B,"pointShadowMap",Jt.state.pointShadowMap,$)),j.isSkinnedMesh){gt.setOptional(B,j,"bindMatrix"),gt.setOptional(B,j,"bindMatrixInverse");const yt=j.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),gt.setValue(B,"boneTexture",yt.boneTexture,$))}j.isBatchedMesh&&(gt.setOptional(B,j,"batchingTexture"),gt.setValue(B,"batchingTexture",j._matricesTexture,$),gt.setOptional(B,j,"batchingIdTexture"),gt.setValue(B,"batchingIdTexture",j._indirectTexture,$),gt.setOptional(B,j,"batchingColorTexture"),j._colorsTexture!==null&&gt.setValue(B,"batchingColorTexture",j._colorsTexture,$));const li=Z.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&G.update(j,Z,un),(ci||Te.receiveShadow!==j.receiveShadow)&&(Te.receiveShadow=j.receiveShadow,gt.setValue(B,"receiveShadow",j.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&z.environment!==null&&(Rt.envMapIntensity.value=z.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=qx()),ci){if(gt.setValue(B,"toneMappingExposure",R.toneMappingExposure),Te.needsLights&&Of(Rt,$i),_e&&X.fog===!0&&Oe.refreshFogUniforms(Rt,_e),Oe.refreshMaterialUniforms(Rt,X,J,W,S.state.transmissionRenderTarget[A.id]),Te.needsLights&&Te.lightProbeGrid){const yt=Te.lightProbeGrid;Rt.probesSH.value=yt.texture,Rt.probesMin.value.copy(yt.boundingBox.min),Rt.probesMax.value.copy(yt.boundingBox.max),Rt.probesResolution.value.copy(yt.resolution)}ha.upload(B,Ol(Te),Rt,$)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ha.upload(B,Ol(Te),Rt,$),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&gt.setValue(B,"center",j.center),gt.setValue(B,"modelViewMatrix",j.modelViewMatrix),gt.setValue(B,"normalMatrix",j.normalMatrix),gt.setValue(B,"modelMatrix",j.matrixWorld),X.uniformsGroups!==void 0){const yt=X.uniformsGroups;for(let di=0,Qi=yt.length;di<Qi;di++){const zl=yt[di];re.update(zl,un),re.bind(zl,un)}}return un}function Of(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function kf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(A,z,Z){const X=K.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),K.get(A.texture).__webglTexture=z,K.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){const Z=K.get(A);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,Z=0){H=A,U=z,k=Z;let X=null,j=!1,_e=!1;if(A){const xe=K.get(A);if(xe.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(B.FRAMEBUFFER,xe.__webglFramebuffer),Y.copy(A.viewport),le.copy(A.scissor),se=A.scissorTest,E.viewport(Y),E.scissor(le),E.setScissorTest(se),N=-1;return}else if(xe.__webglFramebuffer===void 0)$.setupRenderTarget(A);else if(xe.__hasExternalTextures)$.rebindTextures(A,K.get(A.texture).__webglTexture,K.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const tt=A.depthTexture;if(xe.__boundDepthTexture!==tt){if(tt!==null&&K.has(tt)&&(A.width!==tt.image.width||A.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(A)}}const Le=A.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(_e=!0);const ke=K.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ke[z])?X=ke[z][Z]:X=ke[z],j=!0):A.samples>0&&$.useMultisampledRTT(A)===!1?X=K.get(A).__webglMultisampledFramebuffer:Array.isArray(ke)?X=ke[Z]:X=ke,Y.copy(A.viewport),le.copy(A.scissor),se=A.scissorTest}else Y.copy(ae).multiplyScalar(J).floor(),le.copy(Se).multiplyScalar(J).floor(),se=$e;if(Z!==0&&(X=O),E.bindFramebuffer(B.FRAMEBUFFER,X)&&E.drawBuffers(A,X),E.viewport(Y),E.scissor(le),E.setScissorTest(se),j){const xe=K.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,xe.__webglTexture,Z)}else if(_e){const xe=z;for(let Le=0;Le<A.textures.length;Le++){const ke=K.get(A.textures[Le]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Le,ke.__webglTexture,Z,xe)}}else if(A!==null&&Z!==0){const xe=K.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,xe.__webglTexture,Z)}N=-1};function Bl(A){const z=K.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=L.textureFormatReadable(A.format),z.__typeReadable=L.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,Z,X,j,_e,Ae,xe=0){if(!(A&&A.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=K.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le){E.bindFramebuffer(B.FRAMEBUFFER,Le);try{const ke=A.textures[xe],tt=ke.format,it=ke.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+xe);const Ie=Bl(ke);if(Ie.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-X&&Z>=0&&Z<=A.height-j&&B.readPixels(z,Z,X,j,be.convert(tt),be.convert(it),_e)}finally{const ke=H!==null?K.get(H).__webglFramebuffer:null;E.bindFramebuffer(B.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(A,z,Z,X,j,_e,Ae,xe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=K.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le)if(z>=0&&z<=A.width-X&&Z>=0&&Z<=A.height-j){E.bindFramebuffer(B.FRAMEBUFFER,Le);const ke=A.textures[xe],tt=ke.format,it=ke.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+xe);const Ie=Bl(ke);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const dt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,dt),B.bufferData(B.PIXEL_PACK_BUFFER,_e.byteLength,B.STREAM_READ),B.readPixels(z,Z,X,j,be.convert(tt),be.convert(it),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const Pt=H!==null?K.get(H).__webglFramebuffer:null;E.bindFramebuffer(B.FRAMEBUFFER,Pt);const Mt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await vp(B,Mt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,dt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,_e),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(dt),B.deleteSync(Mt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,Z=0){const X=Math.pow(2,-Z),j=Math.floor(A.image.width*X),_e=Math.floor(A.image.height*X),Ae=z!==null?z.x:0,xe=z!==null?z.y:0;$.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,Ae,xe,j,_e),E.unbindTexture()},this.copyTextureToTexture=function(A,z,Z=null,X=null,j=0,_e=0){let Ae,xe,Le,ke,tt,it,Ie,dt,Pt;const Mt=A.isCompressedTexture?A.mipmaps[_e]:A.image;if(Z!==null)Ae=Z.max.x-Z.min.x,xe=Z.max.y-Z.min.y,Le=Z.isBox3?Z.max.z-Z.min.z:1,ke=Z.min.x,tt=Z.min.y,it=Z.isBox3?Z.min.z:0;else{const Rt=Math.pow(2,-j);Ae=Math.floor(Mt.width*Rt),xe=Math.floor(Mt.height*Rt),A.isDataArrayTexture?Le=Mt.depth:A.isData3DTexture?Le=Math.floor(Mt.depth*Rt):Le=1,ke=0,tt=0,it=0}X!==null?(Ie=X.x,dt=X.y,Pt=X.z):(Ie=0,dt=0,Pt=0);const vt=be.convert(z.format),Vt=be.convert(z.type);let Te;z.isData3DTexture?($.setTexture3D(z,0),Te=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?($.setTexture2DArray(z,0),Te=B.TEXTURE_2D_ARRAY):($.setTexture2D(z,0),Te=B.TEXTURE_2D),E.activeTexture(B.TEXTURE0),E.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),E.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),E.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);const Jt=E.getParameter(B.UNPACK_ROW_LENGTH),ct=E.getParameter(B.UNPACK_IMAGE_HEIGHT),un=E.getParameter(B.UNPACK_SKIP_PIXELS),Ln=E.getParameter(B.UNPACK_SKIP_ROWS),ci=E.getParameter(B.UNPACK_SKIP_IMAGES);E.pixelStorei(B.UNPACK_ROW_LENGTH,Mt.width),E.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Mt.height),E.pixelStorei(B.UNPACK_SKIP_PIXELS,ke),E.pixelStorei(B.UNPACK_SKIP_ROWS,tt),E.pixelStorei(B.UNPACK_SKIP_IMAGES,it);const $i=A.isDataArrayTexture||A.isData3DTexture,gt=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){const Rt=K.get(A),li=K.get(z),yt=K.get(Rt.__renderTarget),di=K.get(li.__renderTarget);E.bindFramebuffer(B.READ_FRAMEBUFFER,yt.__webglFramebuffer),E.bindFramebuffer(B.DRAW_FRAMEBUFFER,di.__webglFramebuffer);for(let Qi=0;Qi<Le;Qi++)$i&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,K.get(A).__webglTexture,j,it+Qi),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,K.get(z).__webglTexture,_e,Pt+Qi)),B.blitFramebuffer(ke,tt,Ae,xe,Ie,dt,Ae,xe,B.DEPTH_BUFFER_BIT,B.NEAREST);E.bindFramebuffer(B.READ_FRAMEBUFFER,null),E.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||K.has(A)){const Rt=K.get(A),li=K.get(z);E.bindFramebuffer(B.READ_FRAMEBUFFER,D),E.bindFramebuffer(B.DRAW_FRAMEBUFFER,P);for(let yt=0;yt<Le;yt++)$i?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Rt.__webglTexture,j,it+yt):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Rt.__webglTexture,j),gt?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,li.__webglTexture,_e,Pt+yt):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,li.__webglTexture,_e),j!==0?B.blitFramebuffer(ke,tt,Ae,xe,Ie,dt,Ae,xe,B.COLOR_BUFFER_BIT,B.NEAREST):gt?B.copyTexSubImage3D(Te,_e,Ie,dt,Pt+yt,ke,tt,Ae,xe):B.copyTexSubImage2D(Te,_e,Ie,dt,ke,tt,Ae,xe);E.bindFramebuffer(B.READ_FRAMEBUFFER,null),E.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else gt?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Te,_e,Ie,dt,Pt,Ae,xe,Le,vt,Vt,Mt.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(Te,_e,Ie,dt,Pt,Ae,xe,Le,vt,Mt.data):B.texSubImage3D(Te,_e,Ie,dt,Pt,Ae,xe,Le,vt,Vt,Mt):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,_e,Ie,dt,Ae,xe,vt,Vt,Mt.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,_e,Ie,dt,Mt.width,Mt.height,vt,Mt.data):B.texSubImage2D(B.TEXTURE_2D,_e,Ie,dt,Ae,xe,vt,Vt,Mt);E.pixelStorei(B.UNPACK_ROW_LENGTH,Jt),E.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ct),E.pixelStorei(B.UNPACK_SKIP_PIXELS,un),E.pixelStorei(B.UNPACK_SKIP_ROWS,Ln),E.pixelStorei(B.UNPACK_SKIP_IMAGES,ci),_e===0&&z.generateMipmaps&&B.generateMipmap(Te),E.unbindTexture()},this.initRenderTarget=function(A){K.get(A).__webglFramebuffer===void 0&&$.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?$.setTextureCube(A,0):A.isData3DTexture?$.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?$.setTexture2DArray(A,0):$.setTexture2D(A,0),E.unbindTexture()},this.resetState=function(){U=0,k=0,H=null,E.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}function Wi(i,e){let t=Math.imul(i,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),(t^t>>>16)/2147483648}function zt(i,e,t,n=t){i*=t,e*=n;const s=Math.floor(i),r=Math.floor(e);i-=s,e-=r,i*=i*(3-2*i),e*=e*(3-2*e);const a=s&t-1,o=s+1&t-1,c=r&n-1,l=r+1&n-1;return(1-e)*((1-i)*Wi(a,c)+i*Wi(o,c))+e*((1-i)*Wi(a,l)+i*Wi(o,l))}function jx(i,e,t){const n=Math.floor(e*8),s=t?Wi(17,n):0;i+=s,e+=s+.021*zt(i,e,4,8)+.005*zt(i,e,8,32);const a=(1+Math.sin(2*Math.PI*(e*38+1.2*zt(i,e,4,16))))*.5;let o=.08*zt(i,e,4,8)+.095*zt(i,e,8,64)+.075*zt(i,e,16,128)-.11*a*a*a*a*a;if(t){const c=i*2-Math.floor(i*2);o+=.115*Wi(n,Math.floor(i*2)&1)-.28*Math.max(0,1-Math.min(c,1-c)*230)}return o}function Kx(i,e){const t=zt(i,e,4)*.32+zt(i,e,16)*.075+zt(i,e,64)*.026,n=Math.abs(Math.sin(Math.PI*(i-2*e+t)));return .055*zt(i,e,8)-.17*Math.exp(-n*7)-.31*Math.exp(-n*38)}function Wu(i){const e=i==="wood"||i==="oak",t=i==="brushed"?64:256,n=256,s=new Uint8Array(t*n*4),r=new Uint8Array(s.length);let a=0;for(let c=0;c<n;c++)for(let l=0;l<t;l++){const d=l/t,h=c/n,u=Wi(l+13,c);let f;if(e)f=jx(d,h,i==="oak")+u*.033;else if(i==="marble")f=Kx(d,h)+u*.024;else if(i==="quartz")f=zt(d,h,32)*.043+u*.082-(u<-.93?.22:0);else if(i==="brushed")f=.105*zt(d,h,4,128)+.03*u;else if(i==="weave"){const m=Math.cos(l*Math.PI/2),p=Math.cos(c*Math.PI/2);f=.1*(m+p)+u*.22+.078*zt(d,h,32)+.049*zt(d,h,8)}else{const m=zt(d,h,4)+.6*zt(d,h,16)+.45*zt(d,h,64);f=i==="stone"?.075*m+.115*u:.024*m+.045*u}const b=Math.min(255,Math.round(188*(1+f)));a+=b;const v=(c*t+l)*4;s[v]=s[v+1]=s[v+2]=b,s[v+3]=255}const o=(c,l)=>s[((l&n-1)*t+(c&t-1))*4];for(let c=0;c<n;c++)for(let l=0;l<t;l++){const d=(c*t+l)*4;r[d]=128+(o(l-1,c)-o(l+1,c))*.5,r[d+1]=128+(o(l,c-1)-o(l,c+1))*.5,r[d+2]=r[d+3]=255}return{albedo:s,normals:r,width:t,height:n,sum:a}}typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&(self.onmessage=({data:i})=>{for(const e of i){const t=Wu(e);self.postMessage({pattern:e,pixels:t},[t.albedo.buffer,t.normals.buffer])}self.close()});const Yx=/\b(wood|veneer|walnut|ash|oak|maple|joinery|panelling|cabinetry|cabinets?|trim|quartz|marble|granite|stone|counters?|desktop|brass|steel|alumini?um|metal|bronze|iron|lacquer|enamel|porcelain|vanity|door)\b/i,Jx=/floor|wall|rug|fabric|linen(?! trim)|leather|upholstery|bedding|glass|mirror|tile|deck|towel|curtain/i,lh=new WeakSet;function Zx(i){var m;const{position:e,normal:t}=i.attributes,n=e.count,s=(1<<Math.ceil(Math.log2(n*2)))-1,r=new Int16Array(s+1).fill(-1),a=new Int16Array(n),o=(p,y)=>e.getX(p)===e.getX(y)&&e.getY(p)===e.getY(y)&&e.getZ(p)===e.getZ(y);let c=n*8;for(let p=0;p<n;p++){const y=Math.imul(e.getX(p)*1e5,73856093)^Math.imul(e.getY(p)*1e5,19349663)^Math.imul(e.getZ(p)*1e5,83492791);let M=(y^y>>>16)&s;for(;r[M]>=0&&!o(p,r[M]);){if(--c===0)return;M=M+1&s}a[p]=r[M],r[M]=p}const l=new F,d=new F,h=new F,u=new F;let f,b=n%24===0&&((m=i.index)==null?void 0:m.count)===n*3/2?new Int16Array(3*n):null;for(const p of r){if(p<0)continue;const y=a[p],M=y<0?-1:a[y];if(y<0||M>=0&&a[M]>=0){b=null;continue}if(l.fromBufferAttribute(t,p),d.fromBufferAttribute(t,y),u.addVectors(l,d),M>=0&&u.add(h.fromBufferAttribute(t,M)),b&&M>=0&&ms(l)&&ms(d)&&ms(h)&&$x(u)){for(let S=p;S>=0;S=a[S])b[3*S]=Math.round(u.x-t.getX(S)),b[3*S+1]=Math.round(u.y-t.getY(S)),b[3*S+2]=Math.round(u.z-t.getZ(S));continue}b=null;const g=M<0?l.dot(d):Math.min(l.dot(d),d.dot(h),l.dot(h));if(g<.6||g>.99999)continue;const x=ms(l)?l:ms(d)?d:M>=0&&ms(h)?h:u.normalize();f??(f=new Bt(new Int8Array(3*n),3,!0));for(let S=p;S>=0;S=a[S])f.setXYZ(S,x.x-t.getX(S),x.y-t.getY(S),x.z-t.getZ(S))}const v=b&&Qx(i.index,e,b);f&&i.setAttribute("studioBend",f),v&&i.setAttribute("studioCorner",v)}function ms(i){return Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(i.z))>.99999}function $x(i){return Math.min(Math.abs(i.x),Math.abs(i.y),Math.abs(i.z))>.99}function Qx(i,e,t){for(let n=0;n<i.count;n+=3){const s=i.getX(n),r=i.getX(n+1),a=i.getX(n+2);for(let o=0;o<3;o++){const c=e.getComponent(s,o),l=e.getComponent(r,o),d=e.getComponent(a,o),h=Math.round((Math.max(c,l,d)-Math.min(c,l,d))*5e3);if(h>32767||h&&h<30)return;for(let u=n;u<n+3;u++){const f=i.getX(u)*3+o,b=Math.sign(t[f]),v=e.getComponent(i.getX(u),o),m=b>0?Math.max(c,l,d):Math.min(c,l,d);if(!!b!=!!h||b&&Math.abs(v-m)>1e-5||Math.abs(t[f])>1&&Math.abs(t[f])!==h)return;t[f]=b*h}}}return new Bt(t,3)}function qu(i){const e=i.userData.sourceMaterial??i.name;return!i.transparent&&!i.flatShading&&!i.emissive.getHex()&&Yx.test(e)&&!Jx.test(e)}function e_(i){const{geometry:e,material:t}=i,{position:n,normal:s}=e.attributes;lh.has(e)||!s||!n||n.count>16e3||n.count<6||i.isSkinnedMesh||!qu(t)||(Zx(e),lh.add(e))}function t_(i,e){var n;const t=(n=e==null?void 0:e.geometry)==null?void 0:n.attributes;if(!(!(t!=null&&t.studioBend)&&!(t!=null&&t.studioCorner)||!qu(i)))return t.studioBend?(i.defines.STUDIO_BEND="",s=>{s.vertexShader=`attribute vec3 studioBend;
`+s.vertexShader.replace("#include <beginnormal_vertex>",`
        #include <beginnormal_vertex>
        objectNormal = normalize(objectNormal + studioBend);
        #ifdef USE_TANGENT
          objectTangent -= objectNormal * dot(objectTangent, objectNormal);
        #endif
      `)}):(i.defines.STUDIO_BEVEL="",s=>{const r=`varying vec3 cornerOffset, cornerSize;
`;s.vertexShader=r+`attribute vec3 studioCorner;
`+s.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      cornerOffset = studioCorner * .0001;
      cornerSize = abs(cornerOffset);
    `),s.fragmentShader=r+`uniform mat3 normalMatrix;
`+s.fragmentShader.replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      vec3 axisScale = inversesqrt(vec3(dot(normalMatrix[0],normalMatrix[0]),
        dot(normalMatrix[1],normalMatrix[1]), dot(normalMatrix[2],normalMatrix[2])));
      vec3 dist = (cornerSize - abs(cornerOffset)) * axisScale;
      // Attenuate the 2 mm roll as it becomes smaller than a pixel.
      vec3 radius = max(vec3(.002), .5 * fwidth(cornerOffset) * axisScale);
      vec3 turn = sign(cornerOffset) * (1. - smoothstep(vec3(0.), radius, dist)) * (.002 / radius);
      normal = normalize(normal + .85 * faceDirection * normalMatrix * (turn * axisScale));
    `)})}const n_=[{match:/\b(plaster|drywall|stucco|clapboard|ceiling|paint|linen trim)\b/i,pattern:"plaster",width:1.84,height:1.84,relief:.28},{match:/\bbrushed\b.*\b(brass|steel|stainless|alumini?um|metal|bronze)\b/i,pattern:"brushed",width:.125,height:.125,relief:.32,anisotropy:.52,roughness:.32},{match:/\b(quartz|marble|granite)\b/i,pattern:"stone",width:1.1,height:1.1,relief:.13,roughness:.34},{match:/\bleather\b/i,pattern:"stone",width:.29,height:.29,relief:.55,roughness:.51},{match:/\b(stone|limestone|walk|concrete|sandstone|asphalt)\b/i,pattern:"stone",width:1.9,height:1.9,relief:.55},{match:/\b(rug|carpet)\b/i,pattern:"weave",width:.57,height:.57,relief:.53,sheen:.055,matte:.92},{match:/\b(woven|linen|cotton|quilt|wool|fabric|canvas|flax|oat|straw|upholstery|velvet|textile)\b/i,pattern:"weave",width:.29,height:.29,relief:.39,sheen:.16,matte:.78},{match:/\b(decking|planks?|floorboards?|hardwood|natural ash|floor oak|oak floor)\b/i,pattern:"oak",width:3.8,height:1.448,relief:.32,anisotropy:.24,roughness:.49},{match:/\b(wood|timber|veneer|walnut|ash|oak|maple|joinery|panelling|stair rail)\b/i,pattern:"wood",width:2.14,height:.71,relief:.35,anisotropy:.28,roughness:.48}],En=new Map;function dh(i,e,t){const n=new Ci(i,e,t);return n.userData.studioTile=!0,n.generateMipmaps=!0,n.minFilter=ip,n.magFilter=Tt,n.wrapS=n.wrapT=vn,n.anisotropy=4,n.needsUpdate=!0,n}function gl(i,{albedo:e,normals:t,width:n,height:s,sum:r}=Wu(i)){const a=dh(e,n,s);return a.userData.studioMean=r/(n*s*255),{map:a,normalMap:dh(t,n,s)}}function i_(){var e;const i=(e=document.getElementById("tileSource"))==null?void 0:e.href;if(!(!i||typeof Worker>"u"))try{const t=new Worker(i,{type:"module"});t.onmessage=({data:{pattern:n,pixels:s}})=>{En.has(n)||En.set(n,gl(n,s))},t.onerror=()=>t.terminate(),t.postMessage(["wood","oak","plaster","stone","weave","brushed"])}catch{}}const hh=new WeakMap,uh=new F(1,0,0),fh=new F(0,1,0),ph=new F(0,0,1);function Xu(i,{pattern:e,width:t,height:n,anisotropy:s},r="uv"){const{geometry:a}=i,{position:o,normal:c}=a.attributes,l=new Float32Array(o.count*2);i.updateWorldMatrix(!0,!1);let d=i.matrixWorld;if(i.userData.instance){let p=i.parent;for(;p&&!p.userData.itemId;)p=p.parent;p&&(d=p.matrixWorld.clone().invert().multiply(d))}const h=new Ze().getNormalMatrix(d),u=s&&new Bt(new Int8Array(o.count*4),4,!0),f=s&&h.clone().transpose(),b=new F,v=new F,m=new F;for(let p=0;p<o.count;p++){b.fromBufferAttribute(o,p).applyMatrix4(d),v.fromBufferAttribute(c,p).applyNormalMatrix(h);const y=Math.abs(v.y)>Math.max(Math.abs(v.x),Math.abs(v.z)),M=Math.abs(v.z)>Math.abs(v.x)?uh:ph,g=e==="wood"&&!y,x=y?uh:g?fh:M,S=y?ph:g?M:fh;if(l[p*2]=b.dot(x)/t,l[p*2+1]=b.dot(S)/n,u){m.crossVectors(S,v);const w=m.dot(x)<0?-1:1;m.applyMatrix3(f).normalize().multiplyScalar(w),u.setXYZW(p,m.x,m.y,m.z,w)}}a.setAttribute(r,new Bt(l,2)),u&&a.setAttribute("tangent",u)}function mh(i,e){const t=new Cn;return Ds.prototype.copy.call(t,i),t.defines.PHYSICAL="",e.sheen&&(t.sheen=e.sheen,t.sheenColor.set(16777215),t.sheenRoughness=.78),e.anisotropy&&(t.anisotropy=e.anisotropy,t.anisotropyRotation=Math.PI/2),t}const bl={matte:.89,eggshell:.64,satin:.43,gloss:.22},Ls={oak:{color:"#D4AE7B",pattern:"oak",width:3.8,height:1.45,relief:.33,roughness:.51},walnut:{color:"#855637",pattern:"wood",width:2.25,height:.8,relief:.37,roughness:.4},marble:{color:"#ECE9E3",pattern:"marble",width:1.6,height:1.6,relief:.045,roughness:.23},quartz:{color:"#C9C3B9",pattern:"quartz",width:.56,height:.56,relief:.12,roughness:.35}};function ju(i){if(!En.has(i+":preset")){const{pattern:e,width:t,height:n}=Ls[i];En.has(e)||En.set(e,gl(e));const s=En.get(e),r={map:s.map.clone(),normalMap:s.normalMap.clone()};for(const a of Object.values(r))a.channel=3,a.repeat.set(1/t,1/n);En.set(i+":preset",r)}return En.get(i+":preset")}const ua=new WeakMap;function Ku(i){const e=ua.get(i);return e?e.base.map:i.map}function s_(i,e){const t=i.material,n=ua.get(t);if((n==null?void 0:n.finish.material)===(e==null?void 0:e.material)&&(n==null?void 0:n.finish.sheen)===(e==null?void 0:e.sheen))return!1;const s=(n==null?void 0:n.base)??{map:t.map,normalMap:t.normalMap,normalScale:t.normalScale,roughnessMap:t.roughnessMap,roughness:t.roughness,metalnessMap:t.metalnessMap,metalness:t.metalness,...t.isMeshPhysicalMaterial&&{sheen:t.sheen,clearcoat:t.clearcoat,anisotropy:t.anisotropy,ior:t.ior,specularIntensity:t.specularIntensity,specularColor:t.specularColor}};if(n&&Object.assign(t,s),e!=null&&e.material){!i.geometry.attributes.uv3&&i.geometry.attributes.normal&&Xu(i,{pattern:"wood",width:1,height:1},"uv3");const{relief:r,roughness:a}=Ls[e.material],{map:o,normalMap:c}=ju(e.material);Object.assign(t,{map:o,normalMap:c,normalScale:new Ve(r,r),roughnessMap:o,roughness:a/o.userData.studioMean,metalnessMap:null,metalness:0}),t.isMeshPhysicalMaterial&&(t.sheen=t.clearcoat=t.anisotropy=0,t.ior=1.5,t.specularIntensity=1,t.specularColor=s.specularColor.clone().set(16777215))}return e!=null&&e.sheen&&(t.roughness=bl[e.sheen],t.roughnessMap=null),e!=null&&e.material||e!=null&&e.sheen?ua.set(t,{base:s,finish:e}):ua.delete(t),t.mean=void 0,t.needsUpdate=!0,!0}function r_(i){const{geometry:e,material:t}=i;if(!t.isMeshStandardMaterial||t.transparent||t.emissive.getHex()||!e.attributes.normal)return;const n=t.userData.sourceMaterial??t.name;t.isMeshPhysicalMaterial||a_(i,n),e_(i)}function a_(i,e){var d;const{geometry:t,material:n}=i,s=n_.find(({match:h})=>h.test(e));if(!s||n.metalness>.4&&s.pattern!=="brushed")return;if(t.attributes.uv&&hh.get(t)!==s){s.sheen&&n.map&&!n.roughnessMap&&(i.material=mh(n,s));return}if(Object.values(n).some(h=>h==null?void 0:h.isTexture))return;t.attributes.uv||(Xu(i,s),hh.set(t,s));const{pattern:r,relief:a}=s;En.has(r)||En.set(r,gl(r));const{map:o,normalMap:c}=En.get(r),l=s.sheen||s.anisotropy?mh(n,s):n.clone();if(l.map=o,l.normalMap=c,l.normalScale.setScalar(a),l.color.multiplyScalar(1/o.userData.studioMean),r==="plaster"){const h=(d=e.toLowerCase().match(/\b(matte|eggshell|satin|gloss)\b/))==null?void 0:d[0];h&&(l.roughness=bl[h])}else s.matte?l.roughness=Math.max(l.roughness,s.matte):s.roughness&&(l.roughnessMap=o,l.roughness=Math.min(l.roughness,s.roughness)/o.userData.studioMean);i.material=l}function gh(i,e){if(e===rp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===yc||e===gu){let t=i.getIndex();if(t===null){const r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===yc)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function o_(i){const e=new Map,t=new Map,n=i.clone();return Yu(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Yu(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Yu(i.children[n],e.children[n],t)}class Ju extends Os{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new u_(t)}),this.register(function(t){return new f_(t)}),this.register(function(t){return new M_(t)}),this.register(function(t){return new S_(t)}),this.register(function(t){return new w_(t)}),this.register(function(t){return new m_(t)}),this.register(function(t){return new g_(t)}),this.register(function(t){return new b_(t)}),this.register(function(t){return new v_(t)}),this.register(function(t){return new h_(t)}),this.register(function(t){return new x_(t)}),this.register(function(t){return new p_(t)}),this.register(function(t){return new y_(t)}),this.register(function(t){return new __(t)}),this.register(function(t){return new l_(t)}),this.register(function(t){return new bh(t,nt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new bh(t,nt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new E_(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=cr.extractUrlBase(e);a=cr.resolveURL(l,this.path)}else a=cr.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new cl(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(d){t(d),r.manager.itemEnd(e)},o)}catch(d){o(d)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Zu){try{a[nt.KHR_BINARY_GLTF]=new T_(e)}catch(h){s&&s(h);return}r=JSON.parse(a[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new B_(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const h=this.pluginCallbacks[d](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let d=0;d<r.extensionsUsed.length;++d){const h=r.extensionsUsed[d],u=r.extensionsRequired||[];switch(h){case nt.KHR_MATERIALS_UNLIT:a[h]=new d_;break;case nt.KHR_DRACO_MESH_COMPRESSION:a[h]=new A_(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:a[h]=new R_;break;case nt.KHR_MESH_QUANTIZATION:a[h]=new C_;break;default:u.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function c_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ct(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class l_{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const d=new Pe(16777215);c.color!==void 0&&d.setRGB(c.color[0],c.color[1],c.color[2],hn);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ul(d),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new hl(d),l.distance=h;break;case"spot":l=new Im(d),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Fn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class d_{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return wi}extendParams(e,t,n){const s=[];e.color=new Pe(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],hn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,It))}return Promise.all(s)}}class h_{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class u_{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ve(r,r)}return Promise.all(s)}}class f_{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class p_{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class m_{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new Pe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],hn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,It)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class g_{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class b_{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Pe().setRGB(r[0],r[1],r[2],hn),Promise.all(s)}}class v_{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class x_{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new Pe().setRGB(r[0],r[1],r[2],hn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,It)),Promise.all(s)}}class __{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class y_{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class M_{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class S_{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class w_{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class bh{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=s.byteOffset||0,l=s.byteLength||0,d=s.count,h=s.byteStride,u=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(d,h,u,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(d*h);return a.decodeGltfBuffer(new Uint8Array(f),d,h,u,s.mode,s.filter),f})})}else return null}}class E_{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==mn.TRIANGLES&&l.mode!==mn.TRIANGLE_STRIP&&l.mode!==mn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(d=>(c[l]=d,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const d=l.pop(),h=d.isGroup?d.children:[d],u=l[0].count,f=[];for(const b of h){const v=new Xe,m=new F,p=new qn,y=new F(1,1,1),M=new rl(b.geometry,b.material,u);for(let x=0;x<u;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&y.fromBufferAttribute(c.SCALE,x),M.setMatrixAt(x,v.compose(m,p,y));let g=null;for(const x in c)if(x==="_COLOR_0"){const S=c[x];M.instanceColor=new br(S.array,S.itemSize,S.normalized)}else if(x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"){if(g===null){const w=M.geometry;g=new Qt,g.name=w.name;for(const _ in w.attributes)g.setAttribute(_,w.attributes[_]);for(const _ in w.morphAttributes)g.morphAttributes[_]=w.morphAttributes[_];w.index!==null&&g.setIndex(w.index),g.morphTargetsRelative=w.morphTargetsRelative;for(const _ of w.groups)g.addGroup(_.start,_.count,_.materialIndex);w.boundingBox!==null&&(g.boundingBox=w.boundingBox.clone()),w.boundingSphere!==null&&(g.boundingSphere=w.boundingSphere.clone()),g.drawRange.start=w.drawRange.start,g.drawRange.count=w.drawRange.count,g.userData=Object.assign({},w.userData),M.geometry=g}const S=c[x];g.setAttribute(x,new br(S.array,S.itemSize,S.normalized))}St.prototype.copy.call(M,b),this.parser.assignFinalMaterial(M),f.push(M)}return d.isGroup?(d.clear(),d.add(...f),d):f[0]}))}}const Zu="glTF",Js=12,vh={JSON:1313821514,BIN:5130562};class T_{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Js),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Zu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Js,r=new DataView(e,Js);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===vh.JSON){const l=new Uint8Array(e,Js+a,o);this.content=n.decode(l)}else if(c===vh.BIN){const l=Js+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class A_{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const d in a){const h=Rc[d]||d.toLowerCase();o[h]=a[d]}for(const d in e.attributes){const h=Rc[d]||d.toLowerCase();if(a[d]!==void 0){const u=n.accessors[e.attributes[d]],f=ws[u.componentType];l[h]=f.name,c[h]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(d){return new Promise(function(h,u){s.decodeDracoFile(d,function(f){for(const b in f.attributes){const v=f.attributes[b],m=c[b];m!==void 0&&(v.normalized=m)}h(f)},o,l,hn,u)})})}}class R_{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class C_{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}}class $u extends Ns{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,d=s-t,h=(n-t)/d,u=h*h,f=u*h,b=e*l,v=b-l,m=-2*f+3*u,p=f-u,y=1-m,M=p-u+h;for(let g=0;g!==o;g++){const x=a[v+g+o],S=a[v+g+c]*d,w=a[b+g+o],_=a[b+g]*d;r[g]=y*x+M*S+m*w+p*_}return r}}const P_=new qn;class D_ extends $u{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return P_.fromArray(r).normalize().toArray(r),r}}const mn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ws={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},xh={9728:Et,9729:Tt,9984:lu,9985:ra,9986:er,9987:zn},_h={33071:Bn,33648:ma,10497:vn},So={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Rc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},gi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},L_={CUBICSPLINE:void 0,LINEAR:fr,STEP:ur},wo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function I_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ds({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ai})),i.DefaultMaterial}function Oi(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Fn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function N_(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,d=e.length;l<d;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],c=[];for(let l=0,d=e.length;l<d;l++){const h=e[l];if(n){const u=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(u)}if(s){const u=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(u)}if(r){const u=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const d=l[0],h=l[1],u=l[2];return n&&(i.morphAttributes.position=d),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function F_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function U_(i){let e;const t=i.extensions&&i.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Eo(t.attributes):e=i.indices+":"+Eo(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Eo(i.targets[n]);return e}function Eo(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Cc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function O_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const k_=new Xe;class B_{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new c_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Nu(this.options.manager):this.textureLoader=new Um(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new cl(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Oi(r,o,s),Fn(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,d]of a.children.entries())r(d,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(cr.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=So[s.type],o=ws[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Bt(l,a,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=So[s.type],l=ws[s.componentType],d=l.BYTES_PER_ELEMENT,h=d*c,u=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,b=s.normalized===!0;let v,m;if(f&&f!==h){const p=Math.floor(u/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let M=t.cache.get(y);M||(v=new l(o,p*f,s.count*f/d),M=new Zp(v,f/d),t.cache.add(y,M)),m=new il(M,c,u%f/d,b)}else o===null?v=new l(s.count*c):v=new l(o,u,s.count*c),m=new Bt(v,c,b);if(s.sparse!==void 0){const p=So.SCALAR,y=ws[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,g=s.sparse.values.byteOffset||0,x=new y(a[1],M,s.sparse.count*p),S=new l(a[2],g,s.sparse.count*c);o!==null&&(m=new Bt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,_=x.length;w<_;w++){const T=x[w];if(m.setX(T,S[w*c]),c>=2&&m.setY(T,S[w*c+1]),c>=3&&m.setZ(T,S[w*c+2]),c>=4&&m.setW(T,S[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=b}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=a.name||o.name||"",d.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(d.name=o.uri);const u=(r.samplers||{})[a.sampler]||{};return d.magFilter=xh[u.magFilter]||Tt,d.minFilter=xh[u.minFilter]||zn,d.wrapS=_h[u.wrapS]||vn,d.wrapT=_h[u.wrapT]||vn,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==Et&&d.minFilter!==Tt,s.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const a=s.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;const u=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(u),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const d=Promise.resolve(c).then(function(h){return new Promise(function(u,f){let b=u;t.isImageBitmapLoader===!0&&(b=function(v){const m=new kt(v);m.needsUpdate=!0,u(m)}),t.load(cr.resolveURL(h,r.path),b,void 0,f)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),Fn(h,a),h.userData.mimeType=a.mimeType||O_(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Tu,bn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Eu,bn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ds}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[nt.KHR_MATERIALS_UNLIT]){const h=s[nt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new Pe(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const u=h.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],hn),o.opacity=u[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,It)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=tn);const d=r.alphaMode||wo.OPAQUE;if(d===wo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,d===wo.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==wi&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ve(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==wi&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==wi){const h=r.emissiveFactor;o.emissive=new Pe().setRGB(h[0],h[1],h[2],hn)}return r.emissiveTexture!==void 0&&a!==wi&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,It)),Promise.all(l).then(function(){const h=new a(o);return r.name&&(h.name=r.name),Fn(h,r),t.associations.set(h,{materials:e}),r.extensions&&Oi(s,h,r),h})}createUniqueName(e){const t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return yh(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],d=U_(l),h=s[d];if(h)a.push(h.promise);else{let u;l.extensions&&l.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=yh(new Qt,l,t),l.mode===mn.TRIANGLE_STRIP?u=u.then(f=>gh(f,gu)):l.mode===mn.TRIANGLE_FAN&&(u=u.then(f=>gh(f,yc))),s[d]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const d=a[c].material===void 0?I_(this.cache):this.getDependency("material",a[c].material);o.push(d)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){const l=c.slice(0,c.length-1),d=c[c.length-1],h=[];for(let f=0,b=d.length;f<b;f++){const v=d[f],m=a[f];let p;const y=l[f];if(m.mode===mn.TRIANGLES||m.mode===mn.TRIANGLE_STRIP||m.mode===mn.TRIANGLE_FAN||m.mode===void 0){const M=r.isSkinnedMesh===!0,g=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");M&&g===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=M&&g?new im(v,y):new bt(v,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===mn.LINES)p=new om(v,y);else if(m.mode===mn.LINE_STRIP)p=new al(v,y);else if(m.mode===mn.LINE_LOOP)p=new cm(v,y);else if(m.mode===mn.POINTS)p=new lm(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&F_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Fn(p,r),m.extensions&&Oi(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,b=h.length;f<b;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Oi(s,h[0],r),h[0];const u=new gn;r.extensions&&Oi(s,u,r),t.associations.set(u,{meshes:e});for(let f=0,b=h.length;f<b;f++)u.add(h[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Xt(mt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new oi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Fn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],c=[];for(let l=0,d=a.length;l<d;l++){const h=a[l];if(h){o.push(h);const u=new Xe;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new sl(o,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],d=[];for(let h=0,u=s.channels.length;h<u;h++){const f=s.channels[h],b=s.samplers[f.sampler],v=f.target,m=v.node,p=s.parameters!==void 0?s.parameters[b.input]:b.input,y=s.parameters!==void 0?s.parameters[b.output]:b.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(b),d.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(d)]).then(function(h){const u=h[0],f=h[1],b=h[2],v=h[3],m=h[4],p=[];for(let M=0,g=u.length;M<g;M++){const x=u[M],S=f[M],w=b[M],_=v[M],T=m[M];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const R=n._createAnimationTracks(x,S,w,_,T);if(R)for(let C=0;C<R.length;C++)p.push(R[C])}const y=new Tm(r,void 0,p);return Fn(y,s),y})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,d=o.length;l<d;l++)a.push(n.getDependency("node",o[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const d=l[0],h=l[1],u=l[2];u!==null&&d.traverse(function(f){f.isSkinnedMesh&&f.bind(u,k_)});for(let f=0,b=h.length;f<b;f++)d.add(h[f]);if(d.userData.pivot!==void 0&&h.length>0){const f=d.userData.pivot,b=h[0];d.pivot=new F().fromArray(f),d.position.x-=f[0],d.position.y-=f[1],d.position.z-=f[2],b.position.set(0,0,0),delete d.userData.pivot}return d})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let d;if(r.isBone===!0?d=new wu:l.length>1?d=new gn:l.length===1?d=l[0]:d=new St,d!==l[0])for(let h=0,u=l.length;h<u;h++)d.add(l[h]);if(r.name&&(d.userData.name=r.name,d.name=a),Fn(d,r),r.extensions&&Oi(n,d,r),r.matrix!==void 0){const h=new Xe;h.fromArray(r.matrix),d.applyMatrix4(h)}else r.translation!==void 0&&d.position.fromArray(r.translation),r.rotation!==void 0&&d.quaternion.fromArray(r.rotation),r.scale!==void 0&&d.scale.fromArray(r.scale);if(!s.associations.has(d))s.associations.set(d,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(d);s.associations.set(d,{...h})}return s.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new gn;n.name&&(r.name=s.createUniqueName(n.name)),Fn(r,n),n.extensions&&Oi(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let d=0,h=c.length;d<h;d++){const u=c[d];u.parent!==null?r.add(o_(u)):r.add(u)}const l=d=>{const h=new Map;for(const[u,f]of s.associations)(u instanceof bn||u instanceof kt)&&h.set(u,f);return d.traverse(u=>{const f=s.associations.get(u);f!=null&&h.set(u,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}gi[r.path]===gi.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let d;switch(gi[r.path]){case gi.weights:d=vr;break;case gi.rotation:d=xr;break;case gi.translation:case gi.scale:d=Ma;break;default:switch(n.itemSize){case 1:d=vr;break;case 2:case 3:default:d=Ma;break}break}const h=s.interpolation!==void 0?L_[s.interpolation]:fr,u=this._getArrayFromAccessor(n);for(let f=0,b=c.length;f<b;f++){const v=new d(c[f]+"."+gi[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Cc(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof xr?D_:$u;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function z_(i,e,t){const n=e.attributes,s=new Gt;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),o.normalized){const d=Cc(ws[o.componentType]);s.min.multiplyScalar(d),s.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new F,c=new F;for(let l=0,d=r.length;l<d;l++){const h=r[l];if(h.POSITION!==void 0){const u=t.json.accessors[h.POSITION],f=u.min,b=u.max;if(f!==void 0&&b!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(b[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(b[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(b[2]))),u.normalized){const v=Cc(ws[u.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new Rn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function yh(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(const a in n){const o=Rc[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return st.workingColorSpace!==hn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),Fn(i,e),z_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?N_(i,e.targets,t):i})}const G_=!1;function Ei(i,e,t){let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){const[a,o]=t[s],[c,l]=t[r],d=(i-a)*(l-o)-(e-o)*(c-a);if(Math.abs(d)<1e-8&&i>=Math.min(a,c)-1e-8&&i<=Math.max(a,c)+1e-8&&e>=Math.min(o,l)-1e-8&&e<=Math.max(o,l)+1e-8)return!0;o>e!=l>e&&i<(c-a)*(e-o)/(l-o)+a&&(n=!n)}return n}function Qu(i,e){return e.reduce((t,n)=>!t||Math.abs(n.elevation-i)<Math.abs(t.elevation-i)?n:t,null)}function Bs(i,e,t,n,s,r,a=0){return{x:i,y:e,z:t,hw:n/2,hd:s/2,top:e+r,c:Math.cos(a),s:Math.sin(a)}}function V_({nav:i,obstacles:e=[]}){const t=i.colliders??[];return[...t,...e].map(({min:n,max:s,name:r,kind:a},o)=>({...Bs((s[0]+n[0])/2,n[1],(s[2]+n[2])/2,s[0]-n[0],s[2]-n[2],s[1]-n[1]),name:r,kind:a??(o<t.length?"wall":"fixture")}))}function Pc(i,e){const t=i.getWorldPosition(new F),n=new Wn().setFromQuaternion(i.getWorldQuaternion(new qn),"YXZ").y;return Bs(t.x,t.y,t.z,...e,n)}function Mh(i,e,t){const n=e.x-i.x,s=e.z-i.z,r=Math.abs(i.c*e.c+i.s*e.s),a=Math.abs(i.s*e.c-i.c*e.s);return Math.abs(n*i.c-s*i.s)>=i.hw+e.hw*r+e.hd*a-t||Math.abs(n*i.s+s*i.c)>=i.hd+e.hw*a+e.hd*r-t}function ri(i,e,t=.005){return i.top>e.y+.009&&e.top>i.y+.009&&!Mh(i,e,t)&&!Mh(e,i,t)}function Ti(i,e,t){const n=e-i.x,s=t-i.z,r=Math.abs(n*i.c-s*i.s)-i.hw,a=Math.abs(n*i.s+s*i.c)-i.hd;return r>0&&a>0?Math.hypot(r,a):Math.max(r,a)}function Sa(i,e,t,n,s=.16){return!i.some(r=>r.top>t+.12&&r.y<t+1.69&&Ti(r,e,n)<s)}function H_(i,e,t,n){const s=Math.max(1,Math.ceil(Math.hypot(e,t)/.045)),r=[...i];for(let a=0;a<s;a++)for(const o of[0,2]){const c=(o===0?e:t)/s;if(!c)continue;const[l,d,h]=r,u=o===0?l+c:l,f=o===2?h+c:h,b=n.height(u,f,d);Number.isFinite(b)&&(r[o]+=c,r[1]=b)}return r}function W_(i){return G_}function vl(i){let e=1/0,t=-1/0,n=1/0,s=-1/0;for(const r of i.floors)for(const[a,o]of r.polygon??r.rooms.flatMap(c=>c.polygon))e=Math.min(e,a),t=Math.max(t,a),n=Math.min(n,o),s=Math.max(s,o);return{x:(e+t)/2,z:(n+s)/2,width:t-e+.8,depth:s-n+.8,bottom:Math.min(...i.floors.map(r=>r.elevation)),top:Math.max(...i.floors.map(r=>r.ceiling??r.elevation+2.5))}}function xl(i,e){let t;for(const n of i)n.elevation<=e+.06&&(!t||n.elevation>t.elevation)&&(t=n);return t??Qu(e,i)}function Dc(i,[e,t,n]){var c,l;const s=Qu(t,i.floors),r=s.rooms.findLast(d=>Ei(e,n,d.polygon)),a=W_();let o=(r==null?void 0:r.name)??(a?n>-2.32?"Front entry":"Hallway":s.name);return(c=i.stairs)!=null&&c.footprint&&Ei(e,n,i.stairs.footprint)?o="Stairs":(l=i.rearStairs)!=null&&l.footprint&&Ei(e,n,i.rearStairs.footprint)&&!a&&(o="Deck stairs"),{floor:s,name:o}}async function ef(i){const e=new Uint8Array(i);if(e[0]!==31||e[1]!==139)return i;const t=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(t).arrayBuffer()}const Lc={projectId:"home",revision:"legacy"},tf=/^[a-z0-9][a-z0-9-]{0,63}$/,q_=/^(?:legacy|[0-9]{3,12})$/,Zi=({projectId:i,revision:e})=>typeof i=="string"&&typeof e=="string"&&tf.test(i)&&(e==="legacy"?i===Lc.projectId:q_.test(e)&&Number(e)>0),ai=(i,e)=>i.projectId===e.projectId&&i.revision===e.revision,Ua=({projectId:i,revision:e})=>{if(!Zi({projectId:i,revision:e}))throw Error("Invalid model reference");return"/projects/"+i+"/"+e+"/"},nf=i=>/^detail-[0-9a-f]{64}\.bin$/.test(i),X_=/^group-[0-9a-f]{64}\.glb$/,j_=/^tex-[0-9a-f]{64}\.(?:png|jpg|webp)$/,sf=i=>typeof i=="string"&&/^[-\w]{1,80}$/.test(i);function K_(i){if(!Array.isArray(i)||!i.length)return!1;const e=new Set,t=new Set;for(const n of i){if(!n||typeof n.file!="string"||!X_.test(n.file)||t.has(n.file)||!Number.isSafeInteger(n.bytes)||n.bytes<1||!Array.isArray(n.items)||!n.items.length||!Array.isArray(n.textures)||new Set(n.textures).size!==n.textures.length||!n.textures.every(s=>typeof s=="string"&&j_.test(s)))return!1;t.add(n.file);for(const s of n.items){if(!sf(s)||e.has(s))return!1;e.add(s)}}return!0}const To=i=>typeof i=="string"&&i.trim().length>0,wa=i=>Number.isFinite(i)&&i>0,ln=(i,e=3)=>Array.isArray(i)&&i.length===e&&i.every(Number.isFinite),ea=i=>Array.isArray(i)&&i.length>=3&&i.every(e=>ln(e,2));function nr(i){if(!Array.isArray(i)||!i.length)return null;const e=new Map;for(const t of i){if(!sf(t==null?void 0:t.id)||e.has(t.id))return null;e.set(t.id,t)}return e}function Y_({items:i,groups:e,files:t},n){var o;const s=nr(i);if(!s||i.length>500||!Array.isArray(t))return!1;const r=new Set(n?["fixed.glb.gz"]:["fixed.glb","furniture.glb","thumbnail.webp"]);if(n){if(!e||t.some(l=>typeof l!="string"))return!1;const c=t.filter(l=>l.endsWith(".gz")&&nf(l.slice(0,-3)));if(c.length>1)return!1;t.includes("entry.glb.gz")&&(r.add("entry.glb.gz"),c.length&&r.add(c[0]))}const a=new Map;if(e!==void 0){if(!K_(e))return!1;for(const c of e){r.add(c.file+(n?".gz":""));for(const l of c.textures)r.add(l);for(const l of c.items)a.set(l,c)}if(a.size!==s.size)return!1}if(t.length!==r.size||!t.every(c=>r.delete(c)))return!1;for(const c of i){const{support:l,size:d,positionGLTF:h,model:u,category:f,wallMounted:b}=c;if(!ln(d)||!d.every(wa)||!ln(h)||u!==void 0&&typeof u!="string"||f!==void 0&&typeof f!="string"||b!==void 0&&typeof b!="boolean"||e&&!a.has(c.id)||l!==null&&(((o=s.get(l))==null?void 0:o.support)!==null||a.get(l)!==a.get(c.id)))return!1}return!0}function Sh(i){return ln(i==null?void 0:i.min)&&ln(i.max)&&i.min.every((e,t)=>e<=i.max[t])&&(i.name===void 0||typeof i.name=="string")&&(i.kind===void 0||typeof i.kind=="string")}function J_(i){return ln(i==null?void 0:i.a,2)&&ln(i.b,2)&&i.a.some((e,t)=>e!==i.b[t])&&(i.thickness_m===void 0||wa(i.thickness_m))&&Array.isArray(i.openings)&&i.openings.every(e=>Number.isFinite(e==null?void 0:e.offset)&&e.offset>=0&&wa(e.width)&&(e.sill===void 0||Number.isFinite(e.sill)))}function Z_({nav:i,walls:e,obstacles:t,fixtures:n}){if(!i||!wa(i.eyeHeight))return!1;const s=nr(i.floors),r=nr(e),a=nr(i.teleports);if(!s||!r||s.size!==r.size||!(a!=null&&a.has(i.defaultTeleport)))return!1;for(const c of s.values()){const l=r.get(c.id);if(!Array.isArray(l==null?void 0:l.walls)||!l.walls.every(J_)||!To(c.name)||!Number.isFinite(c.elevation)||!ea(c.polygon)||c.ceiling!==void 0&&(!Number.isFinite(c.ceiling)||c.ceiling<=c.elevation)||c.holes!==void 0&&(!Array.isArray(c.holes)||!c.holes.every(ea))||!nr(c.rooms)||!c.rooms.every(d=>To(d.name)&&ea(d.polygon)))return!1}const o=new Set;for(const c of a.values()){const l=s.get(c.floor);if(!l||!To(c.name)||!ln(c.position)||!ln(c.lookAt)||c.position.every((d,h)=>d===c.lookAt[h])||Math.abs(c.position[1]-i.eyeHeight-l.elevation)>.15||c.id===i.defaultTeleport&&!l.rooms.some(d=>d.id===c.id))return!1;o.add(c.floor)}for(const c of[i.stairs,i.rearStairs])if(c!==void 0&&(!ln(c==null?void 0:c.mainExit)||!ln(c.lowerEntry)||c.footprint!==void 0&&!ea(c.footprint)))return!1;return o.size===s.size&&(i.colliders===void 0||Array.isArray(i.colliders)&&i.colliders.every(Sh))&&Array.isArray(t)&&t.every(Sh)&&Array.isArray(n)&&n.every(c=>s.has(c==null?void 0:c.floor)&&ln(c.position))}function rf(i,e,t=!1){const n=i;if(!n||!Zi(e)||!ai(n,e)||n.schemaVersion!==1)return!1;const s=n.splitFinishes;return s!==void 0&&(!Array.isArray(s)||!s.every(r=>ln(r,2)&&r.every(a=>Number.isSafeInteger(a)&&a>=0))||new Set(s.map(([r])=>r)).size!==s.length)?!1:Y_(n,t)&&Z_(n)}function wh(i,e){const t=i.camera;t.updateMatrixWorld();const n=new Is().setFromProjectionMatrix(new Xe().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),s=i.overhead?i.center:t.position,r=e.focusedRoom,a=new Map,o=new Rn;for(const c of i.placements){const l=xl(i.data.nav.floors,c.y).id===i.floor,d=Math.hypot(c.x-s.x,c.z-s.z);o.center.set(c.x,(c.y+c.top)/2,c.z),o.radius=Math.hypot(c.hw,c.hd,(c.top-c.y)/2);const h=(l||!i.overhead)&&n.intersectsSphere(o),u=l&&r&&e.roomAt(c.x,c.z)===r,b=(l?h&&u?0:h&&d<7?1:u?2:h?3:4:5)*100+d/Math.max(.3,o.radius),v=a.get(c.source);a.set(c.source,{score:Math.min((v==null?void 0:v.score)??1/0,b),nearby:!!(v!=null&&v.nearby)||h||l&&(d<7||u)})}return a}async function Ic(i,e){const t=new AbortController,n=()=>t.abort();e.addEventListener("abort",n,{once:!0});const s=setTimeout(n,45e3);try{const r=await fetch(i,{signal:t.signal});if(!r.ok)throw Error("Model download returned "+r.status);return await r.arrayBuffer()}finally{clearTimeout(s),e.removeEventListener("abort",n)}}async function $_(i,{parser:e,nodes:t},n){const s=e.json.buffers.findIndex(c=>nf(c.uri));if(s<0)throw Error("Missing building details");const r=e.json.buffers[s],a=await i(r.uri,n);if(a.byteLength!==r.byteLength)throw Error("Incomplete building details");e.cache.add("buffer:"+s,Promise.resolve(a));const o=new gn;for(let c=0;c<t.length;c+=32){if(c&&await new Promise(requestAnimationFrame),n.aborted)return;const l=t.slice(c,c+32).map(d=>e.getDependency("node",d));o.add(...await Promise.all(l))}return o}function Q_(i,e,t){const n=new Map;async function s(a){const o=await Ic(i+a,t),c=URL.createObjectURL(new Blob([o],{type:"image/"+a.split(".").pop().replace("jpg","jpeg")}));try{return await new Nu().loadAsync(c)}finally{URL.revokeObjectURL(c)}}async function r(a){a.data??(a.data=await e(a.file,t));const o=new Map;for(const u of a.textures){if(t.aborted)return;n.has(u)||n.set(u,s(u).catch(f=>{throw n.delete(u),f})),o.set(u,await n.get(u))}if(t.aborted)return;const c=new Iu;let l=!1;c.onError=()=>{l=!0},c.addHandler(/^tex-/,{load(u,f,b,v){const m=o.get(u);m?f(m.clone()):(l=!0,v(Error("Missing furniture texture")))}});const d=a.data;a.data=null;const{scene:h}=await new Ju(c).parseAsync(d,"");if(l)throw Error("A furniture texture could not be decoded.");return h}return{read:r,images:n}}function ey(i,e,t){const n=i.canvas,s=document.getElementById("furnishing"),r=document.getElementById("furnishLabel"),a=document.getElementById("retryFurniture"),o=i.data.groups.map(P=>({...P,state:"pending"})),c=i.data.detail&&{state:"pending",items:[],textures:[]};c&&o.push(c);const l=new Map(o.flatMap(P=>P.items.map(U=>[U,P]))),d=new AbortController,{signal:h}=d,{root:u,snapshot:f}=i.data,b=(P,U)=>f?Ic(u+P+".gz",U).then(ef):Ic(u+P,U),{read:v,images:m}=Q_(u,b,h),p=[],y=new Set;let M=0,g=o.length,x=0,S=0;function w(){const P=o.filter(H=>H.state==="failed"),U=P.reduce((H,N)=>H+N.items.length,0),k=o.reduce((H,N)=>H+(["loaded","cold"].includes(N.state)?N.items.length:0),0);n.dataset.furnished=String(i.templates.size),s.hidden=!P.length&&!g,a.hidden=!P.length,r.setAttribute("aria-live",P.length?"polite":"off"),r.textContent=(c==null?void 0:c.state)==="failed"?"Room details unavailable":U?U+(U===1?" piece":" pieces")+" unavailable":c&&c.state!=="loaded"?"Loading rooms…":"Furnishing · "+k+" / "+i.catalog.size,s.hidden?n.dataset.complete=performance.now().toFixed(1):delete n.dataset.complete}function _(P){(P.state==="failed"||P.state==="cold")&&(P.state==="cold"&&x--,P.state="pending",g++)}a.onclick=()=>{for(const P of o)P.state==="failed"&&_(P);w()};function T(P){const U=l.get(P);return!U||U.state==="loaded"?Promise.resolve(!0):(_(U),w(),U.request??(U.request=new Promise(k=>{U.resolve=k})))}function R(P,U){var k;P.state=U?"loaded":"failed",M--,g--,(k=P.resolve)==null||k.call(P,U),P.request=P.resolve=null,w(),U&&P!==c&&t.library.arrived(P.items)}async function C(P){M++,P.state="loading";try{const U=P===c?await $_(b,i.data.detail,h):await v(P);h.aborted||p.push({job:P,scene:U})}catch(U){if(h.aborted)return;console.warn("Could not load "+(P.file??"room details"),U),R(P,!1)}}function I(P){if(h.aborted)return;if(p.length){const{job:N,scene:q}=p.shift();try{N===c?i.attachDetails(q):i.attachFurniture(q,N.items)}catch(Y){console.warn("Could not attach model",Y),R(N,!1);return}R(N,!0)}if(M>=3||g===M&&(!x||P-S<250))return;S=P;const U=wh(i,e),k=[],H=x;for(const N of o)N.state==="cold"&&N.items.some(q=>{var Y;return((Y=U.get(q))==null?void 0:Y.nearby)||y.has(q)})&&_(N),N.state==="pending"&&(N.priority=N===c?-3:N.request?-2:N.items.some(q=>y.has(q))?-1:Math.min(...N.items.map(q=>{var Y;return((Y=U.get(q))==null?void 0:Y.score)??1e4})),k.push(N));H!==x&&w(),k.sort((N,q)=>N.priority-q.priority);for(const N of k.slice(0,3-M))C(N)}function O(){if(document.querySelector("dialog[open], #app.placing")||!document.getElementById("inspector").hidden)return;const P=wh(i,e),U=o.filter(H=>H!==c&&H.state==="loaded"&&!H.items.some(N=>{var q;return(q=P.get(N))==null?void 0:q.nearby}));if(!U.length||!i.releaseFurniture(U.flatMap(H=>H.items)))return;for(const H of U)H.state="cold";x+=U.length,n.dataset.furnished=String(i.templates.size);const k=new Set(o.filter(H=>H.state!=="cold").flatMap(H=>H.textures));for(const H of m.keys())k.has(H)||m.delete(H)}window.addEventListener("memorypressure",O,{signal:h}),document.addEventListener("visibilitychange",()=>{document.hidden&&matchMedia("(pointer:coarse)").matches&&O()},{signal:h});function D(){var P;d.abort(),p.length=0,m.clear();for(const U of o)(P=U.resolve)==null||P.call(U,!1)}return w(),{tick:I,request:T,thumbnails:y,dispose:D}}const ty={camera:"M9 4H15L17 7H20Q22 7 22 9V18Q22 20 20 20H4Q2 20 2 18V9Q2 7 4 7H7ZM16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13",day:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M19 5l-1.4 1.4M6.4 17.6L5 19",late:"M2 16h20M6 16a6 6 0 0 1 12 0M12 4v2M4 8l1.5 1.5M20 8l-1.5 1.5M5 20h14",evening:"M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10ZM17 3v5M14.5 5.5h5",split:"M8 7L3 12L8 17M16 7L21 12L16 17",magnet:"M4 4H9V13A3 3 0 1 0 15 13V4H20V13A8 8 0 0 1 4 13ZM4 9H9M15 9H20",move:"M12 2V22M2 12H22M8 6L12 2L16 6M8 18L12 22L16 18M6 8L2 12L6 16M18 8L22 12L18 16",projects:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",house:"M3 20V9L12 3L21 9V20H15V13H9V20ZM7 6V3H9V5",walk:"M15 4a1.6 1.6 0 1 1-3.2 0a1.6 1.6 0 0 1 3.2 0M5 13l1-4 5-2 3 1 2 4 4 1M12 8l-2 7 5 2 1 5M10 15l-2 4-4 2",plan:"M3 3H21V21H3ZM3 11H9M12 3V7M12 11V16M12 14H16M19 14H21",sofa:"M5 11V7Q5 4 8 4H16Q19 4 19 7V11M6 18V20M18 18V20M6 14V12A2 2 0 0 0 2 12V16Q2 18 4 18H20Q22 18 22 16V12A2 2 0 0 0 18 12V14Z",paint:"M3 4Q3 3 4 3H16Q17 3 17 4V8Q17 9 16 9H4Q3 9 3 8ZM17 6H20Q21 6 21 7V11L11 14V16M9.5 16H12.5V21.5H9.5Z",down:"M6 9L12 15L18 9",back:"M15 6L9 12L15 18",close:"M6 6L18 18M18 6L6 18",folder:"M2 6Q2 4 4 4H9L12 7H20Q22 7 22 9V18Q22 20 20 20H4Q2 20 2 18ZM3 10H21",undo:"M9 5L3 11L9 17M3 11H14Q21 11 21 19",redo:"M15 5L21 11L15 17M21 11H10Q3 11 3 19",help:"M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M9.2 9A3 3 0 1 1 13 12Q12 12.4 12 14M12 17H12.1",map:"M2 5L9 3L15 5L22 3V19L15 21L9 19L2 21ZM9 3V19M15 5V21",focus:"M3 9V4H8M16 4H21V9M21 15V20H16M8 20H3V15M15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12",cube:"M3 7L12 2L21 7V17L12 22L3 17ZM3 7L12 12L21 7M12 12V22",plus:"M5 12H19M12 5V19",minus:"M5 12H19",stairs:"M3 20H7V16H11V12H15V8H19V4H22",full:"M4 10V4H10M14 4H20V10M20 14V20H14M10 20H4V14",reset:"M4 11A8 8 0 1 1 6 18M4 5V11H10",left:"M4 4V10H10M4 10A8.5 8.5 0 1 1 6 18",right:"M20 4V10H14M20 10A8.5 8.5 0 1 0 18 18",eye:"M2 12Q12 -3 22 12Q12 27 2 12ZM15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12",search:"M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L21 21",copy:"M9 9H21V21H9ZM5 15H3V3H15V5",rename:"M4 16.5L16.5 4A2.5 2.5 0 0 1 20 7.5L7.5 20L3 21ZM14.5 6L18 9.5",delete:"M3 6H21M9 6V3H15V6M5 6L6 21H18L19 6M10 10V17M14 10V17",download:"M12 3V15M7 10L12 15L17 10M4 16V20H20V16",check:"M5 12L10 17L20 6"},Ri=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+ty[i]+'"/></svg>';for(const i of document.querySelectorAll("[data-icon]"))!i.textContent&&i.title&&i.setAttribute("aria-label",i.title),i.insertAdjacentHTML("afterbegin",Ri(i.dataset.icon));var Eh={projectId:"adams-house",revision:"004",name:"Adam’s House"};const ti=typeof Eh>"u"?null:Eh;async function _l(i,e){const t=await fetch(i,{signal:e});if(!t.ok)throw Error(t.status===404?"This model is unavailable.":"Cannot open the model library.");return t.json()}async function af(i,e,t,n){const s=await _l(i+(t?"?cursor="+encodeURIComponent(t):""),n);if(!Array.isArray(s==null?void 0:s.items)||!s.items.every(e)||!(typeof s.nextCursor=="string"||s.nextCursor===null))throw Error("Unexpected library response.");return{items:s.items,nextCursor:s.nextCursor}}const of=(i,e)=>af("/projects.json",t=>typeof(t==null?void 0:t.name)=="string"&&Zi({projectId:t.id,revision:t.activeRevision}),i,e),cf=(i,e,t)=>af("/projects/"+encodeURIComponent(i)+"/revisions.json",n=>(n==null?void 0:n.projectId)===i&&Zi(n)&&typeof n.active=="boolean",e,t);async function yl(i,e){const t=await _l(Ua(i)+"model.json",e);if(!rf(t,i))throw Error("The model index is incomplete or belongs to a different revision.");return t}async function ny(i){if(ti){const n=await _l("./model.json");if(!rf(n,ti,!0))throw Error("Invalid project export");return{...n,projectName:ti.name,activeRevision:ti.revision,snapshot:!0}}const e=i.get("project")??"home";let t=null;do{const n=await of(t??void 0),s=n.items.find(r=>r.id===e);if(s){const r=i.get("revision")??s.activeRevision;return{...await yl({projectId:e,revision:r}),projectName:s.name,activeRevision:s.activeRevision}}t=n.nextCursor}while(t);throw Error("This project is unavailable.")}const lf=i=>i.replaceAll("_"," ").replace(/^./,e=>e.toUpperCase()).replace(/\btv\b/g,"TV");function Nc(i,e){const t=new Map(i.map(r=>[r.id,r])),n=i.map(({id:r,support:a,positionGLTF:o})=>{var l;const c=((l=t.get(a))==null?void 0:l.positionGLTF)??[0,0,0];return{id:r,source:r,parent:a,p:o.map((d,h)=>d-c[h]),angle:0,colors:{}}}),s=n.some(({id:r,p:a})=>{var o;return(o=df.get(r))==null?void 0:o.some((c,l)=>c!==a[l])});return{version:e?s?3:2:1,colors:{},pieces:n}}const iy=new Map([]),df=new Map([]);function sy(i,e,t,n,s){var c,l;const r={...i.colors},a=i.finishes&&{...i.finishes};if(i.version===1)for(const[d,h]of s){const u=r["fixed:"+h];u&&(r[c="fixed:"+d]??(r[c]=u));const f=a==null?void 0:a["fixed:"+h];f&&(a[l="fixed:"+d]??(a[l]={...f}))}const o=i.pieces.map(d=>{var M;const u=i.version===1&&iy.get(d.source)||e.version===3&&df.get(d.source);if(!u)return d;const{parent:f,p:b}=t.get(d.source);if(!f)return d.parent||d.id!==d.source||!u.every((g,x)=>g===d.p[x])?d:{...d,p:[...b]};const[v,m,p]=d.p;if(((M=n.get(d.parent))==null?void 0:M.source)!==f||Math.abs(m-u[1])>1e-7)return d;const y=Math.abs(v-u[0])>1e-7||Math.abs(p-u[2])>1e-7;return{...d,p:y?[v,b[1],p]:[...b]}});return{...i,version:e.version,colors:r,...a&&{finishes:a},pieces:o}}function ry(i,e,t){const n=/^#[0-9a-f]{6}$/i,s=l=>l&&typeof l=="object"&&!Array.isArray(l)&&Object.entries(l).every(([d,h])=>/^[\w.: -]{1,180}$/.test(d)&&n.test(h)),r=Nc(e,t),a=new Map(r.pieces.map(l=>[l.source,l]));if(!(Number.isInteger(i==null?void 0:i.version)&&i.version>=1&&i.version<=r.version)||!s(i.colors)||!Array.isArray(i.pieces)||i.pieces.length>500)throw Error("Incompatible studio design");const c=new Map(i.pieces.map(l=>[l.id,l]));for(const{id:l,source:d,parent:h,p:u,angle:f,colors:b}of i.pieces)if(typeof l!="string"||!/^[-\w]{1,80}$/.test(l)||!a.has(d)||c.size!==i.pieces.length||!Array.isArray(u)||u.length!==3||!u.every(v=>Number.isFinite(v)&&Math.abs(v)<100)||!Number.isFinite(f)||!s(b)||h!==null&&(!c.has(h)||c.get(h).parent!==null))throw Error("Invalid furniture placement");return i.version<r.version?sy(i,r,a,c,t):i}function Th(i,e,t){const n=e.pieces.find(a=>a.id===t),s=structuredClone(n);s.id=mt.generateUUID();const r=e.pieces.filter(a=>a.parent===t).map(a=>({...structuredClone(a),id:mt.generateUUID(),parent:s.id}));return i.pieces.push(s,...r),s}function ay(i,e){i.pieces=i.pieces.filter(t=>t.id!==e&&t.parent!==e)}class oy{constructor(e){this.past=[],this.future=[],this.current=e}commit(e){return JSON.stringify(e)===JSON.stringify(this.current)?!1:(this.past.push(this.current),this.past.length>60&&this.past.shift(),this.current=e,this.future.length=0,!0)}travel(e=!1){const[t,n]=e?[this.future,this.past]:[this.past,this.future];return t.length?(n.push(this.current),this.current=t.pop(),!0):!1}}const cy=["oak","walnut","marble","quartz"],ly=["matte","eggshell","satin","gloss"];class _r extends Error{constructor(){super("The saved design has changed.")}}function Ah(i,e){return!!i&&typeof i=="object"&&Object.getPrototypeOf(i)===Object.prototype&&Object.entries(i).every(([t,n])=>/^[\w.: -]{1,180}$/.test(t)&&e(n))}function dy(i){if(!i||typeof i!="object"||Object.getPrototypeOf(i)!==Object.prototype)return!1;const e=Object.entries(i);return e.length>0&&e.every(([t,n])=>t==="material"&&cy.includes(n)||t==="sheen"&&ly.includes(n))}function Rh({colors:i,finishes:e}){return Ah(i,t=>typeof t=="string"&&/^#[0-9a-f]{6}$/i.test(t))&&(e===void 0||Ah(e,dy))}function Ml(i){const e=i;if(!e||!Number.isSafeInteger(e.version)||e.version<1||!Rh(e)||!Array.isArray(e.pieces)||e.pieces.length>500)return!1;const t=new Map;for(const n of e.pieces){if(!n||typeof n.id!="string"||!/^[\w-]{1,80}$/.test(n.id)||t.has(n.id)||typeof n.source!="string"||!n.source||!Array.isArray(n.p)||n.p.length!==3||!Number.isFinite(n.p[0])||!Number.isFinite(n.p[1])||!Number.isFinite(n.p[2])||!Number.isFinite(n.angle)||!Rh(n))return!1;t.set(n.id,n.parent)}for(const n of t.values())if(n!==null&&t.get(n)!==null)return!1;return!0}function hf(){return Array.from(crypto.getRandomValues(new Uint8Array(16)),i=>i.toString(16).padStart(2,"0")).join("")}function Sl(i){return typeof i=="string"&&i.length<=12e3&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(i)?i:void 0}class Oa extends Error{constructor(){super("This design needs a newer Studio.")}}function Ao(i,e){if((i==null?void 0:i.version)>e.version)throw new Oa}async function uf({projectId:i,revision:e,items:t,splitFinishes:n},{client:s,openRevision:r,selection:a}){var f;const o={projectId:i,revision:e},c={...o,designId:"autosave"},l=Nc(t,n),d=b=>{if(Ao(b,l),!Ml(b))throw Error("Invalid design data.");return ry(b,t,n)};async function h(b){const v=await u.client.load(b);if(!v||v.tag!==b.tag)throw new _r;if(!ai(b,o)&&v.design.version>1){const m=await yl(b);Ao(v.design,Nc(m.items,m.splitFinishes))}else Ao(v.design,l);return v}const u={model:o,autosave:c,base:l,readDesign:d,editableCopy:h,openRevision:r,current:l,tag:null};try{u.client=await s;const b=await u.client.load(c);b&&(u.newerAutosave=((f=b.design)==null?void 0:f.version)>l.version,u.current=d(b.design),u.tag=b.tag)}catch{u.unavailable=!0}if(a!=null&&a.importedDesign||a!=null&&a.designId&&a.designId!=="autosave")try{if(!ai(o,a))throw Error("Mismatched model");const b=a.designId?await u.client.load(a):{name:"Import",design:a.importedDesign};u.preview={name:b.name,design:d(b.design)}}catch(b){u.selectionError=b instanceof Oa?b.message:"Could not open this design. Your current work is unchanged."}return u}function hy(i,e){return{schemaVersion:1,projectId:i.projectId,revision:i.revision,design:e}}function uy(i,e){if(!e||typeof e!="object")throw Error("Choose a Studio design file.");if(!("schemaVersion"in e)&&!("projectId"in e)&&!("revision"in e)){if(!ai(i,Lc))throw Error("Open the original Home to import this file.");return{...Lc,importedDesign:e}}if(e.schemaVersion!==1||!Zi(e)||typeof e.revision!="string"||!e.design)throw Error("This design file is invalid or needs a newer Studio.");if(e.projectId!==i.projectId)throw Error("This design belongs to a different property.");return{projectId:i.projectId,revision:e.revision,importedDesign:e.design}}function fy(i,e){const{client:t,autosave:n}=i;let s=i.tag,r=i.unavailable?"unavailable":"",a=Promise.resolve(),o=!1,c=!1;function l(u){if(c=!0,r==="conflict"||r==="unavailable"){e(r);return}o=!0,e("saving");const f=a.then(async()=>{if(f===a){if(r!=="conflict")try{s=(await t.save(n,{name:null,design:u},s)).tag,r=""}catch(b){r=b instanceof _r?"conflict":"failed"}f===a&&(o=!1,c=!!r,e(r||"saved"))}});a=f}async function d(){for(;o;)await a;return!c}async function h(u){await d();const f=await t.load(n);if(!f||!u())throw Error("Design changed during reload");const b=i.readDesign(f.design);return s=f.tag,c=!1,r="",e("saved"),b}return{persist:l,flush:d,reload:h,get dirty(){return c}}}function py(i){const e=document.createElement("span");e.className="design-thumbnail",e.setAttribute("aria-hidden","true"),i.colorCount||(e.innerHTML=Ri("house"));for(const c of i.swatches){const l=document.createElement("i");l.style.backgroundColor=c,e.append(l)}const t=Sl(i.thumbnail);if(t){const c=document.createElement("img");c.alt="",c.loading="lazy",c.onerror=()=>c.remove(),c.src=t,e.append(c)}const n=document.createElement("span");n.className="design-caption";const s=document.createElement("small"),r=i.pieceCount,a=i.colorCount,o=i.revision==="legacy"?"Original":"v"+i.revision;return s.textContent=o+" · "+r+(r===1?" piece":" pieces"),a&&(s.textContent+=" · "+a+(a===1?" color":" colors")),n.append(i.name??"Last edit",s),[e,n]}function ki(i,e,t){const n=document.createElement("button");return t&&(n.innerHTML=Ri(t)),n.title=i,n.setAttribute("aria-label",i),n.onclick=e,n}function my(i,{open:e,compare:t,rename:n,remove:s,switchTo:r,warn:a}){const{model:o,client:c,readDesign:l}=i,d=document.getElementById("designList");let h=0;function u(v,m,p){const y=document.createElement("form");y.className="rename-copy";const M=document.createElement("input");M.setAttribute("aria-label","New design name"),M.autocomplete="off",M.maxLength=60,M.value=m.name;const g=()=>{y.replaceWith(v),p.focus()},x=ki("Cancel rename",g,"close");x.type="button";const S=ki("Save name",null,"check");S.className="primary",S.type="submit",M.oninput=()=>{S.disabled=!M.value.trim()||M.value.trim()===m.name},M.oninput(),y.onkeydown=w=>{w.key==="Escape"&&!x.disabled&&(w.preventDefault(),g())},y.onsubmit=async w=>{if(w.preventDefault(),!S.disabled){M.disabled=x.disabled=S.disabled=!0;try{await n(m,M.value.trim())}finally{M.disabled=x.disabled=S.disabled=!1}}},y.append(M,x,S),v.replaceWith(y),M.focus(),M.select()}function f(v,m){const p=document.createElement("div"),y=ai(v,o),M=v.name??"Last edit",g=async S=>{if(!y){await r({projectId:v.projectId,revision:v.revision,designId:v.designId});return}try{const w=await c.load(v);if(m!==h)return;const _=l(w.design);S?t({name:M,design:_}):e(_)}catch(w){m===h&&a(w instanceof Oa?w.message:"Cannot open this copy. Try another design.")}},x=ki("Load "+M,()=>g(!1));if(x.append(...py(v)),p.append(x),y){const S=ki("Compare with "+M,()=>g(!0),"eye");S.append("Compare"),p.append(S)}if(v.designId!=="autosave"){const S=ki("Rename "+M,()=>u(p,v,S),"rename"),w=ki("Delete "+M,()=>s(v),"delete");S.append("Rename"),w.append("Delete"),p.append(S,w)}return p}async function b(v){if(v||(h++,d.replaceChildren()),!c)return;const m=h;try{const{items:p,nextCursor:y}=await c.list(o.projectId,{cursor:v});if(m!==h)return;for(const M of p)ai(M,o)&&M.designId==="autosave"||d.append(f(M,m));if(y){const M=ki("More designs",()=>{M.remove(),b(y)});M.className="soft",M.textContent="More designs",d.append(M)}}catch{a("Could not load the design list. Reopen Designs to retry.")}}return{list:b,cancel:()=>{h++}}}const Ce=i=>document.getElementById(i);function gy(i){try{const e=i==null?void 0:i();if(!(e!=null&&e.width)||!e.height)return;const t=document.createElement("canvas");t.width=144,t.height=96;const n=Math.max(t.width/e.width,t.height/e.height),s=e.width*n,r=e.height*n,a=t.getContext("2d");return a.imageSmoothingQuality="high",a.drawImage(e,(t.width-s)/2,(t.height-r)/2,s,r),Sl(t.toDataURL("image/jpeg",.72))}catch{return}}function by({designSession:i,groups:e,snapshot:t},n,s,r,a){const{model:o,base:c,current:l,readDesign:d,client:h}=i,u=JSON.stringify(c),f=new oy(l),b=Ce("saveStatus");b.setAttribute("role","status");const v=o.revision==="legacy"?"Original":"v"+o.revision,m={saving:"Saving…",saved:v+" · Autosaved in this browser.",empty:v+" · Edits save in this browser.",failed:"Could not save. Retry or export your changes.",unavailable:i.newerAutosave?"This autosave needs a newer Studio. Export to keep changes.":"Current work unavailable. Export to keep changes.",conflict:"Another tab saved first. Keep your edits as a copy, export or load the latest version."},p=document.createElement("button");p.type="button",p.className="soft",p.id="designRecovery",b.after(p);const y=document.createElement("p");y.setAttribute("role","alert"),y.id="designFeedback",y.hidden=!0,Ce("nameForm").after(y);function M(ee){y.textContent=ee,y.hidden=!ee}let g=i.unavailable?"unavailable":i.tag?"saved":"empty",x=!1;function S(ee){const ye=g!==ee;g=ee;const Re=["failed","unavailable","conflict"].includes(g);b.textContent=m[g],b.classList.toggle("warn",Re),Ce("saved").hidden=g!=="saved",Ce("save").dataset.pending=String(g==="saving"||x),Ce("save").dataset.unsaved=String(Re),Ce("save").title=Re?m[g]:"Your designs",p.hidden=g!=="conflict"&&g!=="failed",p.textContent=g==="conflict"?"Load latest autosave":"Try saving again",ye&&Re&&s(m[g])}const w=fy(i,S);S(g);function _(){Ce("undo").disabled=!f.past.length,Ce("redo").disabled=!f.future.length,Ce("before").hidden=JSON.stringify(f.current)===u}function T(){_(),w.persist(f.current)}function R(ee,ye=!1){f.commit(ee)&&(n(ye),T())}function C(ee=!1){f.travel(ee)&&(n(!0),T(),s(ee?"Redone":"Undone"))}_(),Ce("undo").onclick=()=>C(),Ce("redo").onclick=()=>C(!0);const I={name:"Original",design:c},O=Ce("designs");let D,P,U=!1;const k=Ce("reveal"),H=Ce("divider"),N=Ce("editedView");function q(ee){H.value=ee,k.style.setProperty("--split",ee+"%"),Ce("showCopy").setAttribute("aria-pressed",String(ee===0)),Ce("showCurrent").setAttribute("aria-pressed",String(ee===100)),Ce("showSplit").setAttribute("aria-pressed",String(ee>0&&ee<100)),Ce("seam").hidden=ee===0||ee===100,Ce("sides").hidden=ee<24||ee>76,H.setAttribute("aria-valuetext",ee+"% current, "+(100-ee)+"% original")}function Y(){r(f.current);try{const ee=a();N.width=ee.width,N.height=ee.height,N.getContext("2d").drawImage(ee,0,0),k.hidden=Ce("showSplit").hidden=!1}catch{k.hidden=Ce("showSplit").hidden=!0}r(c)}const le=new AbortController,se={signal:le.signal};window.addEventListener("resize",()=>{k.hidden||Y()},se),H.oninput=()=>q(H.valueAsNumber),Ce("showSplit").onclick=()=>q(50);function Ee(ee){if(!k.hidden)return q(ee?0:100);Ce("showCopy").setAttribute("aria-pressed",String(ee)),Ce("showCurrent").setAttribute("aria-pressed",String(!ee));const ye=ee&&!Ce("backToDesigns").hidden;Ce("useCopy").textContent=ye?"Apply":"Done",Ce("useCopy").title=ye?"Apply "+D.name:"Keep current design",r(ee?D.design:f.current)}function oe(ee){D=ee,Ce("backToDesigns").hidden=!O.open,Ce("manageDesigns").hidden=!0,Ce("compareDesign").hidden=!1,Ce("showCopy").title=Ce("showCopy").textContent=ee.name,O.open||O.showModal(),Ce("backToDesigns").hidden?(Ce("useCopy").textContent="Done",Ce("useCopy").title="Keep current design",(!(e!=null&&e.length)||Ce("view").dataset.complete&&Number(Ce("view").dataset.furnished)===c.pieces.length)&&Y(),k.hidden?Ee(!0):q(50)):Ee(!0),(k.hidden?Ce("showCurrent"):H).focus({preventScroll:!0})}function he(){D&&(D=null,P=null,U=!1,k.hidden=Ce("showSplit").hidden=!0,N.width=N.height=0,Ce("compareDesign").hidden=!0,Ce("manageDesigns").hidden=!1,r(null))}function W(){oe(I)}O.addEventListener("pointerdown",ee=>{!D||!k.hidden||ee.button!==0||(U=!ee.isPrimary,P=ee.isPrimary?ee:null)},se),O.addEventListener("pointerup",ee=>{if((P==null?void 0:P.pointerId)!==ee.pointerId)return;const ye=Math.abs(ee.clientX-P.clientX),Re=Math.abs(ee.clientY-P.clientY);P=null,U=Math.max(ye,Re)>10,ye>40&&ye>Re*1.3&&Ee(Ce("showCurrent").getAttribute("aria-pressed")==="true")},se),O.addEventListener("pointercancel",()=>{P=null,U=!0},se),O.addEventListener("click",ee=>{!D||!U||!ee.detail||(ee.preventDefault(),ee.stopImmediatePropagation(),U=!1)},{...se,capture:!0}),Ce("previewOriginal").onclick=W,Ce("showCurrent").onclick=()=>Ee(!1),Ce("showCopy").onclick=()=>Ee(!0),Ce("backToDesigns").onclick=he,O.onclose=()=>{he(),J.cancel()},Ce("useCopy").onclick=()=>{if(Ce("backToDesigns").hidden||Ce("showCurrent").getAttribute("aria-pressed")==="true"){O.close();return}const ee=D;he(),ie(ee.design),s(ee.name+" applied · Undo available")};const J=my(i,{open:ee=>{ie(ee),s("Design loaded · Undo available")},compare:oe,rename:Ke,remove:ee=>Ke(ee,null),switchTo:de,warn:M});function ie(ee){O.close(),R(structuredClone(ee),!0)}p.onclick=async()=>{if(M(""),g==="failed")return T();if(confirm("Load the other tab’s autosave? Save a copy first to keep your current edits."))try{const ee=f.current,ye=await w.reload(()=>O.open&&!D&&f.current===ee);f.commit(ye),_(),n(!0),O.close()}catch{M("Could not open the latest autosave. Your edits are still here.")}};async function de(ee){if(!await et()){M("Save your work before switching revisions.");return}O.close(),await i.openRevision(ee)}function ae(){M(""),J.list(),O.showModal()}Ce("save").onclick=ae;const Se=Ce("nameForm").querySelector("button");let $e;function Fe(ee){if(!x)return M(""),x=Se.disabled=Ce("designList").inert=!0,S(g),$e=ee().finally(()=>{x=Se.disabled=Ce("designList").inert=!1,S(g)}),$e}function Ke(ee,ye){if(!(ye===null&&!confirm("Delete saved copy “"+ee.name+"”?")))return Fe(async()=>{try{const Re=await i.editableCopy(ee);ye!==null?await h.save(ee,{name:ye,design:Re.design,thumbnail:Re.thumbnail},ee.tag):await h.remove(ee,ee.tag)}catch(Re){return Re instanceof _r?(M("This copy changed in another tab. Check the refreshed list."),await J.list()):M(Re instanceof Oa?Re.message:"Could not update this copy. Try again."),!1}return await J.list(),!0})}let we;Ce("nameForm").onsubmit=ee=>{ee.preventDefault();const ye=Ce("name").value.trim();!ye||!h||Fe(async()=>{const Re=f.current;try{const B=(we==null?void 0:we.design)===Re&&we.name===ye;B||(we={ref:{...o,designId:hf()},design:Re,name:ye});const xt=B&&await h.load(we.ref);if(xt){if(xt.name!==ye||JSON.stringify(xt.design)!==JSON.stringify(Re))throw Error("Copy changed")}else await h.save(we.ref,{design:Re,name:ye,thumbnail:gy(a)},null)}catch{return M("Could not save a copy. Try again or export JSON."),!1}return we=null,Ce("name").value="",Ce("name").blur(),await J.list(),!0})},Se.disabled=!h,Ce("restore").onclick=()=>{ie(c),s("Original restored · Undo available")},Ce("export").onclick=()=>{const ee=document.createElement("a"),ye=hy(o,f.current);ee.href=URL.createObjectURL(new Blob([JSON.stringify(ye,null,2)],{type:"application/json"})),ee.download="House design.json",ee.click(),setTimeout(()=>URL.revokeObjectURL(ee.href),1e3)},Ce("import").onclick=()=>Ce("file").click(),Ce("file").onchange=async()=>{const ee=Ce("file").files[0];if(Ce("file").value="",!!ee){M("");try{if(ee.size>1e6)throw Error("Design files must be under 1 MB.");const ye=uy(o,JSON.parse(await ee.text()));if(!O.open)return;if(!ai(ye,o)){if(t)throw Error("This design needs a different model revision.");const Re=ye.revision==="legacy"?"Original Home":"revision "+ye.revision;confirm("Open "+Re+" to preview this design?")&&await de(ye);return}ie(d(ye.importedDesign)),s("Design imported · Undo available")}catch(ye){M(ye instanceof SyntaxError?"Choose a Studio JSON export.":ye.message)}}};function We(){!i.preview&&!i.selectionError||(ae(),i.preview?oe(i.preview):M(i.selectionError))}async function et(){return x&&!await $e?!1:w.flush()}window.addEventListener("beforeunload",ee=>{!w.dirty&&!x||(ee.preventDefault(),ee.returnValue=!0)},se);function ht(){var ee;J.cancel(),le.abort(),p.remove(),y.remove(),(ee=h==null?void 0:h.close)==null||ee.call(h)}return{history:f,base:c,commit:R,travel:C,compareOriginal:W,openSelection:We,flush:et,dispose:ht}}const cn=i=>document.getElementById(i),ff="studio:opening",yr=i=>i==="legacy"?"Original":"Revision "+i;function Ea(i){const e=new URL("/",location.href);return e.searchParams.set("project",i.projectId),e.searchParams.set("revision",i.revision),i.room&&e.searchParams.set("room",i.room),e}function pf(){var i;try{const e=JSON.parse(sessionStorage.getItem(ff)),t=new URLSearchParams(location.search);if(((i=e==null?void 0:e.target)==null?void 0:i.projectId)===t.get("project")&&e.target.revision===t.get("revision")&&Zi(e.previous))return e}catch{}}async function mf(i,e){const t=await yl(i,e);return await Promise.all(["fixed.glb","furniture.glb"].map(async n=>{if(!(await fetch(Ua(i)+n,{method:"HEAD",signal:e})).ok)throw Error("This model is incomplete. Try again when it is available.")})),t}async function vy(){var s;const i=cn("returnProject"),e=(s=pf())==null?void 0:s.previous;if((e||location.search)&&(i.hidden=!1,i.textContent=e?"Back to "+e.name:"Open Home",i.onclick=()=>location.replace(e?Ea(e):"/")),e)return;const t=new URLSearchParams(location.search),n=t.get("project")??"home";try{const r=t.get("revision");let a;do{const o=await cf(n,a);for(const c of o.items)if(!(r?c.revision===r:c.active)){try{await mf(c)}catch{continue}i.textContent="Open "+yr(c.revision),i.onclick=()=>location.replace(Ea(c)),i.hidden=!1;return}a=o.nextCursor}while(a)}catch{}cn("view").dataset.ready||(i.textContent="Choose a project",i.onclick=gf().show,i.hidden=!1)}function $n(i,e,t){const n=document.createElement(i);return e!==void 0&&(n.textContent=e),t&&(n.className=t),n}function gf(i,e,t,n){const s=cn("projects"),r=cn("projectList"),a=cn("projectStatus"),o=cn("projectBack");let c;function l(){c==null||c.abort(),c=null,s.removeAttribute("aria-busy")}s.addEventListener("close",l);async function d(v){var y;if(i&&ai(i,v)&&!v.designId&&!v.importedDesign){s.close();return}l();const m=c=new AbortController,{signal:p}=m;s.setAttribute("aria-busy","true"),a.textContent="Checking model…";try{if(t&&!await t.flush())throw Error("Save your edits or export a copy before switching.");const M=await mf(v,p);if(p.aborted)return;if(!i)return location.replace(Ea(v));const g=i.designSession.client;if(!g)throw Error("Cannot check saved designs. Reopen Studio to retry.");const x=await uf(M,{client:g,selection:v});if(x.selectionError)throw Error(x.selectionError);if(x.unavailable&&!x.preview)throw Error(x.newerAutosave?"The autosave for this model needs a newer Studio.":"Unable to open the saved work for this model. Nothing changed.");if(p.aborted)return;if(!await t.flush())throw Error("Your latest change could not be saved.");if(p.aborted)return;const S=e.currentFloor.id,w=[e.place((y=e.focusedRoom)==null?void 0:y.id),e.place(e.lastRoom)].find(T=>(T==null?void 0:T.floor)===S),_={projectId:i.projectId,revision:i.revision,name:i.projectName,room:(w??e.start(S)).id};sessionStorage.setItem(ff,JSON.stringify({previous:_,target:v})),p.aborted||location.replace(Ea(v))}catch(M){if(p.aborted)return;const g=M instanceof DOMException?"Could not switch. Your current project is still open.":M.message;s.open?a.textContent=g:n==null||n(g),l()}}function h(v){const m=$n("span",void 0,"preview"),p=$n("img");return p.alt="",p.loading="lazy",p.onerror=()=>{m.innerHTML=Ri("house")},m.append(p),p.src=Ua(v)+"thumbnail.webp",m}function u(v,m){const p={projectId:v.id,revision:(m==null?void 0:m.revision)??v.activeRevision},y=i&&ai(i,p),M=$n("article"),g=$n("button");g.dataset.project=p.projectId,g.dataset.revision=p.revision,g.setAttribute("aria-current",y?"true":"false");const x=$n("span",void 0,"projectCaption");x.append($n("strong",m?yr(p.revision):v.name));const S=m?m.active?"Default model":"Earlier model":yr(p.revision);x.append($n("small",S+(y?" · Open":"")));const w=$n("span",void 0,y?"isCurrent":"goProject");if(w.innerHTML=Ri(y?"check":"back"),g.append(h(p),x,w),g.onclick=()=>d(p),M.append(g),!m){const _=$n("button","Versions","showRevisions");_.setAttribute("aria-label","Versions of "+v.name),_.onclick=()=>f(v),M.append(_)}return M}async function f(v,m){l();const{signal:p}=c=new AbortController;o.hidden=!v,cn("projectsTitle").textContent=v?v.name:"Projects",cn("projectIntro").textContent=v?"Opening an older model keeps the default unchanged.":"Choose a home to explore. Your designs stay in this browser.",m||r.replaceChildren(),a.textContent="Loading…";const y=cn("moreProjects");y.hidden=!0,y.textContent="Show more";try{const M=v?await cf(v.id,m,p):await of(m,p);if(p.aborted)return;for(const g of M.items)r.append(v?u(v,g):u(g));y.hidden=!M.nextCursor,y.onclick=()=>f(v,M.nextCursor),a.textContent=r.children.length?"":"No projects available."}catch{if(p.aborted)return;a.textContent="Could not load this list. Check the connection to your Mac.",y.textContent="Retry",y.hidden=!1,y.onclick=()=>f(v)}}o.onclick=()=>f();function b(){s.showModal(),f()}return s.querySelector("[data-close]").onclick=()=>s.close(),{show:b,openRevision:d}}function xy(i,e,t,n){const s=i.projectName;if(document.title=s+" · House Studio",i.snapshot)return cn("chooseProject").hidden=!0,cn("projectName").textContent=s,()=>n("This walkthrough includes only this revision.");const{show:r,openRevision:a}=gf(i,e,t,n),o=cn("chooseProject");return o.title="Projects · "+s+" · "+yr(i.revision),o.setAttribute("aria-label",o.title),cn("projectName").textContent=s+(i.revision===i.activeRevision?"":" · "+yr(i.revision)),o.onclick=()=>{e.stop(),e.menu(!1),r()},a}const Ch="house-studio-designs",Ph=["projectId","revision","designId"],_y=["projectId","updatedAt","revision","designId"];function wl(i){return typeof i.projectId=="string"&&typeof i.revision=="string"&&Zi(i)&&typeof i.designId=="string"&&/^[\w-]{1,80}$/.test(i.designId)}function Ro(i){if(!wl(i))throw Error("Invalid design address");return[i.projectId,i.revision,i.designId]}function bf(i,e){return i==="autosave"?e===null:typeof e=="string"&&!!e.trim()}function yy({projectId:i,revision:e,designId:t},n){const{name:s,design:r}=n;if(!bf(t,s))throw Error("Invalid design name");if(!Ml(r))throw Error("Invalid design");const a=new Set([...Object.values(r.colors),...r.pieces.flatMap(o=>Object.values(o.colors))]);return{projectId:i,revision:e,designId:t,name:s,tag:hf(),updatedAt:new Date(Date.now()).toISOString(),pieceCount:r.pieces.length,colorCount:a.size,swatches:[...a].slice(0,4),...Sl(n.thumbnail)?{thumbnail:n.thumbnail}:{}}}function Fc(i){return new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error)})}async function Co(i,e,t){const n=i.transaction(["records","summaries"],e),s=new Promise((r,a)=>{n.oncomplete=()=>r(),n.onabort=()=>a(n.error??Error("Save interrupted"))});try{const[r]=await Promise.all([t(n),s]);return r}catch(r){try{n.abort()}catch{}throw r}}function vf(i){return typeof i=="string"&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(i)&&Number.isFinite(Date.parse(i))&&new Date(i).toISOString()===i}function Uc(i){return i&&!("design"in i)&&wl(i)&&bf(i.designId,i.name)&&typeof i.tag=="string"&&!!i.tag&&vf(i.updatedAt)&&Number.isSafeInteger(i.pieceCount)&&i.pieceCount>=0&&Number.isSafeInteger(i.colorCount)&&i.colorCount>=0&&Array.isArray(i.swatches)&&i.swatches.length===Math.min(4,i.colorCount)&&i.swatches.every(e=>typeof e=="string"&&/^#[0-9a-f]{6}$/i.test(e))}async function Po(i,e){const[t,n]=await Promise.all([Fc(i.objectStore("summaries").get(e)),Fc(i.objectStore("records").get(e))]);if(!t&&!n)return null;if(!t||!Uc(t)||!n||t.tag!==n.tag||!Ml(n.design)||n.design.pieces.length!==t.pieceCount)throw Error("Incomplete design");return{...t,design:n.design}}function My(i,e,t){const{projectId:n,revision:s,designId:r,tag:a}=e;i.objectStore("records").put({projectId:n,revision:s,designId:r,tag:a,design:t}),i.objectStore("summaries").put(e)}function Sy(i,e){const{limit:t=20,cursor:n}=e;if(typeof i!="string"||!tf.test(i))throw Error("Invalid project");if(!Number.isInteger(t)||t<1||t>100)throw Error("Invalid page size");if(n===void 0)return{limit:t,range:IDBKeyRange.bound([i],[i,[]])};if(typeof n!="string")throw Error("Invalid design cursor");const s=JSON.parse(atob(n));if(!Array.isArray(s)||s.length!==4||s[0]!==i||!vf(s[1])||!wl({projectId:i,revision:s[2],designId:s[3]}))throw Error("Invalid design cursor");return{limit:t,range:IDBKeyRange.bound([i],s,!1,!0)}}class wy{constructor(e){this.db=e}close(){this.db.close()}async list(e,t={}){const{limit:n,range:s}=Sy(e,t),a=this.db.transaction("summaries").objectStore("summaries").index("recent").openCursor(s,"prev"),o=[];let c=null;return await new Promise((l,d)=>{a.onerror=()=>d(a.error),a.onsuccess=()=>{const h=a.result;if(!h)return l();const u=h.value;if(Uc(u)){if(o.length===n){const f=o[o.length-1];return c=btoa(JSON.stringify([f.projectId,f.updatedAt,f.revision,f.designId])),l()}o.push(u)}h.continue()}}),{items:o,nextCursor:c}}async load(e){const t=Ro(e);return Co(this.db,"readonly",n=>Po(n,t))}async save(e,t,n){const s=structuredClone(t.design),r=yy(e,{...t,design:s});if(!Uc(r))throw Error("Invalid design summary");const a=Ro(r),o=()=>Co(this.db,"readwrite",async c=>{const l=await Po(c,a);if(((l==null?void 0:l.tag)??null)!==n)throw new _r;return My(c,r,s),r});try{return await o()}catch(c){if(!(c instanceof DOMException&&c.name==="QuotaExceededError"&&r.thumbnail))throw c;return delete r.thumbnail,o()}}async remove(e,t){const n=Ro(e);if(e.designId==="autosave")throw Error("Cannot delete current work");return Co(this.db,"readwrite",async s=>{const r=await Po(s,n);if(!r||r.tag!==t)throw new _r;s.objectStore("records").delete(n),s.objectStore("summaries").delete(n)})}}async function Ey(i){const e=indexedDB.open(i?Ch+":"+i:Ch,1);e.onupgradeneeded=()=>{const n=e.result;n.createObjectStore("records",{keyPath:Ph}),n.createObjectStore("summaries",{keyPath:Ph}).createIndex("recent",_y)};const t=await Fc(e);return t.onversionchange=()=>t.close(),new wy(t)}function xf(i,e,t){return i.data.ground.height(e,t,i.elevation,.12)}function Es(i,e){if(e.parent)return!0;const[t,,n]=e.p,s=xf(i,t,n);if(!Number.isFinite(s))return!1;const r=i.catalog.get(e.source),a=r.positionGLTF[1],o=r.support?0:a-xl(i.data.nav.floors,a).elevation;if(r.wallMounted||o>.065)e.p[1]=s+o;else{const c=!e.source.endsWith("_rug")&&i.placements.find(l=>l.id!==e.id&&l.source.endsWith("_rug")&&Math.abs(l.y-s)<.04&&Ti(l,t,n)<0);e.p[1]=c?c.top:s}return!0}function Ty(i,e){for(const t of[-1,1])for(const n of[-1,1]){const s=e.x+t*e.hw*e.c+n*e.hd*e.s,r=e.z-t*e.hw*e.s+n*e.hd*e.c;if(!Number.isFinite(xf(i,s,r)))return!1}return!0}function Ay(i,e){if(i.overhead)return!0;const{x:t,y:n,z:s}=i.eye.position;if(!Sa([e],t,n-i.data.nav.eyeHeight,s))return!1;const r=e.x-t,a=e.z-s,o=Bs(t+r/2,n-.01,s+a/2,Math.hypot(r,a),.02,.02,Math.atan2(-a,r));return!i.walls.some(c=>ri(c,o))}function Dh(i,e,t,n){const{size:s}=i.catalog.get(e.source),r=new F;i.camera.updateMatrixWorld();const a=.92+2*r.copy(i.center).project(i.plan).x;let o=1/0,c;for(let l=0;l<=196;l++){const d=l*2.4,h=.19*Math.sqrt(l),u=t.x+Math.cos(d)*h,f=t.z+Math.sin(d)*h;if(n&&!Ei(u,f,n.polygon))continue;const b=[u,0,f];if(!Es(i,{...e,p:b}))continue;const v=Bs(u,b[1],f,...s,e.angle);if(i.walls.some(g=>ri(v,g))||!Ay(i,v)||!Ty(i,v)||i.placements.some(g=>g.source===e.source&&Math.abs(g.y-v.y)<.05&&Math.hypot(g.x-u,g.z-f)<.05))continue;const p=i.placements.some(g=>ri(v,g));r.set(u,(v.y+v.top)/2,f).project(i.camera);const y=r.x>-.92&&r.x<a&&Math.abs(r.y)<.9&&Math.abs(r.z)<1,M=(p?2:0)+(y?0:1);if(M<o&&(c=b,o=M,!M))break}return c?(e.p=c,!0):!1}function Oc(i,e,t){const n=i.design.pieces,s=n.find(y=>y.id===t),[r,a]=i.catalog.get(s.source).size,o=y=>Bs(...y.p,...i.catalog.get(y.source).size,y.angle),c=n.filter(y=>y.parent===t&&y.id!==e.id).map(o),l=o(e),d=y=>y.hw*Math.abs(y.c)+y.hd*Math.abs(y.s),h=y=>y.hd*Math.abs(y.c)+y.hw*Math.abs(y.s),u=Math.max(0,r/2-d(l)-.025),f=Math.max(0,a/2-h(l)-.025),b=mt.clamp(l.x,-u,u),v=mt.clamp(l.z,-f,f);e.parent=t,e.p=[b,l.y,v];function m(y,M,g){return l.x=mt.clamp(y,-u,u),l.z=mt.clamp(M,-f,f),c.some(x=>ri(l,x,g))?!1:(e.p=[l.x,l.y,l.z],!0)}if(m(b,v))return;if(/_(sofa|bed)$/.test(s.source)){const y=s.source.endsWith("_sofa")?r>a:r<a,M=y?"x":"z",g=y?d:h,x=y?b:v,S=(y?r:a)/2,w=[];let _=-S;for(const R of c.sort((C,I)=>C[M]-I[M]))w.push((_+R[M]-g(R))/2),_=R[M]+g(R);w.push((_+S)/2),w.sort((R,C)=>Math.abs(R-x)-Math.abs(C-x));const T=s.source.endsWith("_sofa")&&e.source.endsWith("_pillow");for(const R of T?[void 0,.01]:[void 0])for(const C of w)if(m(y?C:b,y?v:C,R))return}let p=!1;for(let y=1;y<=18;y++)for(let M=0;M<24;M++){const g=M*Math.PI/12;if(m(b+Math.cos(g)*y*.03,v+Math.sin(g)*y*.03,-.01))return;!p&&y===2&&Math.hypot(l.x-b,l.z-v)>.04&&(e.p=[l.x,l.y,l.z],p=!0)}}function Ry(i,e,t,n){const s=e.positionGLTF[1]-i.catalog.get(e.support).positionGLTF[1];let r=1/0,a;for(const o of i.placements){if(o.source!==e.support||o.parent||Math.abs(o.y-i.elevation)>=1.3||!i.nodes.get(o.id).visible)continue;const l=i.plane(t,n,o.y+s);if(!l||Ti(o,l.x,l.z)>.02)continue;const d=l.distanceToSquared(i.camera.position);d<r&&(r=d,a={support:o,point:l})}return a}function Cy(i,e){const t=i.w,n=document.getElementById("catalog"),s=document.getElementById("dropHint");let r,a=!1;function o(){var u;const{item:d}=r;let h=(u=t.templates.get(d.id))==null?void 0:u.clone();if(h)for(const f of t.data.items)f.support===d.id&&h.add(t.templates.get(f.id).clone());else{const[f,b,v]=d.size,m=new Pi(f,v,b).translate(0,v/2,0);h=new bt(m,new wi({color:3650450,transparent:!0,opacity:.42})),h.userData.itemId=d.id,r.placeholder=!0,t.stream.request(d.id)}r.root=h,a=!0,document.getElementById("app").classList.add("placing"),s.hidden=!1,s.textContent=d.support?"Drag onto its support or the floor":"Drag onto the floor",s.classList.remove("warn")}function c(d){const{root:h,item:u}=r;r.drop=null,h.removeFromParent(),t.dirty=!0;const f=document.elementFromPoint(d.clientX,d.clientY),b=f===t.canvas,v=b&&u.support&&Ry(t,u,d.clientX,d.clientY),m=(v==null?void 0:v.point)??(b?t.plane(d.clientX,d.clientY,t.elevation):null),p={p:m==null?void 0:m.toArray(),source:u.id,parent:null};if(!m||!v&&!Es(t,p)){s.textContent=f===t.canvas?"Move over a floor":"Drag into the room · Release here to cancel",s.classList.remove("warn");return}const y=v==null?void 0:v.support,M=y?t.nodes.get(y.id):t.scene;if(y){const x=M.worldToLocal(m);p.p=[x.x,u.positionGLTF[1]-t.catalog.get(u.support).positionGLTF[1],x.z],Oc(t,p,y.id)}M.add(h),h.position.fromArray(p.p),h.updateMatrixWorld(!0);const g=t.feedback(void 0,h);s.classList.toggle("warn",!!g),s.textContent=g?g+" · Release to place":y?"Attach to "+y.name:"Release to place",r.drop=p}function l(d,h=!1){if(!r||(d==null?void 0:d.pointerId)!=null&&r.id!==d.pointerId)return;const{root:u,item:f}=r;clearTimeout(r.hold),h&&(a=!0),u&&(h||c(d),u.removeFromParent(),t.dirty=!0,document.getElementById("app").classList.remove("placing"),s.hidden=!0,r.placeholder&&(u.geometry.dispose(),u.material.dispose()),r.drop&&!h&&i.add(f,r.drop)),r=null}n.addEventListener("pointerdown",d=>{if(!d.isPrimary||d.button!==0)return;const h=d.target.closest("[data-add]");a=!1,h&&(e(),h.setPointerCapture(d.pointerId),r={item:t.catalog.get(h.dataset.add),id:d.pointerId,x:d.clientX,y:d.clientY,immediate:d.pointerType!=="touch"||!!d.target.closest("svg")},r.immediate||(r.hold=setTimeout(o,320)))}),n.addEventListener("pointermove",d=>{if(d.pointerId===(r==null?void 0:r.id)){if(!r.root){if(Math.hypot(d.clientX-r.x,d.clientY-r.y)<7)return;if(!r.immediate)return l(d,!0);o()}c(d)}}),n.addEventListener("touchmove",d=>{r!=null&&r.root&&d.cancelable&&d.preventDefault()},{passive:!1}),n.addEventListener("pointerup",d=>l(d)),n.addEventListener("pointercancel",d=>l(d,!0)),n.addEventListener("lostpointercapture",d=>l(d,!0)),n.addEventListener("click",d=>{a&&d.detail&&(d.preventDefault(),d.stopPropagation()),a=!1},!0),document.addEventListener("pointerdown",d=>{r&&r.id!==d.pointerId&&l(null,!0)},!0),window.addEventListener("blur",()=>l(null,!0)),window.addEventListener("keydown",d=>{r&&(d.code==="Escape"&&l(null,!0),d.stopImmediatePropagation(),d.preventDefault())},!0)}const Ts={uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},qi=24e4,Zs=2048;function Lh(i){return i&&(i.walkthroughGround||i.browserCeiling||i.floorId==="roof")}function Py(i){const e=[],t=[];let n=0;for(const s of[i.fixed,i.furniture])s.traverseVisible(r=>{var u;if(!r.isMesh||r.material.transparent||!r.material.visible||/^(Warm luminaire lens|Bathroom diffuse LED)$/.test(r.material.name))return;const{index:a,attributes:o,drawRange:c}=r.geometry,l=c.start,d=Math.floor(Math.min(c.count,(a??o.position).count-l)/3);if(d<=0)return;(s===i.fixed&&(r.material.userData.wallId||Lh(r.userData)||Lh((u=r.parent)==null?void 0:u.userData))?e:t).push({mesh:r,start:l,count:d}),n+=d});return{ordered:e.concat(t),total:n}}function*Dy(i,e){const{position:t}=i.geometry.attributes,n=new Float32Array(3*t.count),s=e&&new Map,r=new F;i.updateWorldMatrix(!0,!1);for(let a=0;a<t.count;a++){if((a&2047)===0&&(yield),r.fromBufferAttribute(t,a).applyMatrix4(i.matrixWorld),e){const o=Math.round(r.x/e),c=Math.round(r.y/e),l=Math.round(r.z/e);if(Math.max(Math.abs(o),Math.abs(c),Math.abs(l))<65536){const d=(o*131072+c)*131072+l,h=s.get(d);h===void 0?s.set(d,a):r.fromArray(n,3*h)}}r.toArray(n,a*3)}return n}function*Ly(i,e,t,n){let s=0,r=qi*20;const a=new F,o=new F,c=new F;for(const{mesh:l,count:d,start:h}of i){const u=l.geometry.attributes.position.count;if(u>3*qi||d+u>r)continue;const f=e&&d>500;if(!f&&s+d>qi)continue;r-=d+u;const b=yield*Dy(l,f?e:0),{material:v,geometry:{index:m}}=l,p=v.color.clone().multiplyScalar(1-(v.metalness??0));v.map&&p.multiply(v.mean??n(v.map));const y=s;for(let M=0;M<d;M++){(M&2047)===0&&(yield);const g=h+M*3;if(a.fromArray(b,3*(m?m.getX(g):g)),o.fromArray(b,3*(m?m.getX(g+1):g+1)),c.fromArray(b,3*(m?m.getX(g+2):g+2)),a.equals(o)||o.equals(c)||c.equals(a))continue;if(s===qi){s=y;break}const x=s++*12;a.toArray(t,x),o.toArray(t,x+4),c.toArray(t,x+8),t[x+3]=p.r,t[x+7]=p.g,t[x+11]=p.b}}return s}function*Iy(i,e){const t=new Uint32Array(e);for(let o=0;o<e;o++)t[o]=o;const n=new Float32Array(Math.max(1,Math.ceil(5*e/Zs))*Zs*4);let s=0;function*r(o,c,l){const d=s++*8;(s&511)===0&&(yield);let h=0,u=0,f=-1;for(let v=0;v<3;v++){let m=1/0,p=-1/0,y=1/0,M=-1/0;for(let g=o;g<c;g++){(g&8191)===8191&&(yield);const x=t[g]*12+v,S=i[x],w=i[x+4],_=i[x+8];m=Math.min(m,S,w,_),p=Math.max(p,S,w,_);const T=S+w+_;y=Math.min(y,T),M=Math.max(M,T)}n[d+v]=m-5e-5,n[d+v+4]=p+5e-5,M-y>f&&(f=M-y,h=v,u=(y+M)*.5)}if(c-o<=5){n[d+3]=o+1,n[d+7]=c-o;return}let b=o;if(l<28&&f>0)for(let v=o;v<c;v++){(v&8191)===8191&&(yield);const m=t[v],p=m*12+h;i[p]+i[p+4]+i[p+8]<u&&(t[v]=t[b],t[b++]=m)}(b-o<2||c-b<2)&&(b=o+c>>>1),yield*r(o,b,l+1),yield*r(b,c,l+1),n[d+7]=s}e&&(yield*r(0,e,0));for(let o=0;o<e;o++){(o&2047)===0&&(yield);const c=t[o]*12,l=s*8+o*12;for(let d=0;d<12;d++)n[l+d]=i[c+d]}const a=Math.max(1,Math.ceil((s*2+e*3)/Zs));return{data:n.subarray(0,Zs*a*4),width:Zs,height:a,nodes:s,triangles:e}}function*Ny(i,e){const{ordered:t,total:n}=Py(i),s=new Float32Array(Math.min(n,qi)*12),r=n<=qi?0:Math.min(.05,.006*n/qi),a=yield*Ly(t,r,s,e);return yield*Iy(s,a)}async function Fy(i,e,t){var s;const n=Ny(i,t);for(;;){e.throwIfAborted();const r=performance.now()+5;do{const a=n.next();if(a.done)return a.value}while(performance.now()<r);(s=globalThis.scheduler)!=null&&s.yield?await globalThis.scheduler.yield():await new Promise(a=>setTimeout(a,0))}}const ir=.05,Mr=4.6,_f=2.4,lr=new si(1,1,ji);lr.compareFunction=Sr;lr.needsUpdate=!0;const Uy=`
  uniform highp sampler2DShadow fixtureDepth;
  uniform float fixtureTile[NUM_POINT_LIGHTS];

  float fixtureVisibility(float tile, vec3 toLight, vec3 face) {
    #ifdef STUDIO_BACKLIGHT
      if (dot(toLight, face) < 0.) face = -face;
    #endif
    vec3 delta = (toLight - .014 * face) * mat3(viewMatrix);
    if (delta.y < ${ir}) return 1.;
    vec2 p = delta.xz * vec2(-1., 1.) / (${_f} * delta.y);
    float edge = max(abs(p.x), abs(p.y));
    if (edge >= .98) return 1.;
    vec2 texel = 1. / vec2(textureSize(fixtureDepth, 0));
    vec2 uv = .5 + .5 * p;
    uv.x = (tile - 1. + uv.x) * texel.x / texel.y;
    float z = ${Mr/(Mr-ir)} * (1. - ${ir} / max(${ir}, delta.y - .009));
    float lit = texture(fixtureDepth, vec3(uv, z));
    return mix(lit, 1., smoothstep(.8, .98, edge));
  }
`;function Oy(i,e,t,n){const s=t?384:512,r=new Array(t?2:3),a=new Float32Array(n),o={value:lr};let c=[],l,d=!1;const h=new Xt(2*Math.atan(_f)*180/Math.PI,1,ir,Mr);h.rotation.x=-Math.PI/2,h.layers.enableAll();const u=new Pu({side:tn,colorWrite:!1}),f=new Is,b=new Xe,v=new Gt;function m(M){c=M;for(let g=0;g<a.length;g++)a[g]=c[g]?r.indexOf(c[g])+1:0}function p(){r.fill(null),a.fill(0),o.value=lr}function y(){const M=c.slice(0,r.length);if(d||M.every(C=>r.includes(C)))return;const g=i.getRenderTarget(),{background:x,overrideMaterial:S}=e,{autoClear:w}=i,_=i.shadowMap.needsUpdate,T=[],R=[];try{if(!l){const C=s*r.length,I=new si(C,s,ji);I.compareFunction=Sr,I.minFilter=I.magFilter=Tt,l=new Lt(C,s,{depthTexture:I}),l.scissorTest=!0}i.autoClear=!0,i.shadowMap.needsUpdate=!1,e.background=null,e.overrideMaterial=u,e.traverseVisible(C=>{!C.isMesh&&!C.isLine&&!C.isPoints||(!C.castShadow||/^(Warm luminaire lens|Bathroom diffuse LED)$/.test(C.material.name)?(T.push(C),C.visible=!1):!C.children.length&&!C.isInstancedMesh&&R.push(C))});for(const C of M){if(r.includes(C))continue;const I=r.findIndex(O=>!M.includes(O));l.viewport.set(I*s,0,s,s),l.scissor.copy(l.viewport),h.position.copy(C.center),h.updateMatrixWorld(),f.setFromProjectionMatrix(b.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse));for(const O of R)O.geometry.boundingBox||O.geometry.computeBoundingBox(),v.copy(O.geometry.boundingBox).applyMatrix4(O.matrixWorld),O.visible=v.distanceToPoint(h.position)<=Mr&&f.intersectsBox(v);i.setRenderTarget(l),i.render(e,h),r[I]=C}o.value=l.depthTexture,m(c)}catch(C){d=!0,p(),o.value=lr,l==null||l.dispose(),console.warn("Using unshadowed fixtures",C)}finally{for(const C of T)C.visible=!0;for(const C of R)C.visible=!0;e.overrideMaterial=S,e.background=x,i.autoClear=w,i.shadowMap.needsUpdate=_,i.setRenderTarget(g)}}return{select:m,capture:y,invalidate:p,uniforms:{fixtureTile:{value:a},fixtureDepth:o}}}function ky(i,e){const t=i.map(({floor:s,position:r})=>({floor:s,center:new F().fromArray(r),bounds:new Gt})),n=new F;return e.traverse(s=>{var c;if(!s.isMesh||s.material.name!=="Warm luminaire lens")return;const r=s.userData.floorId??((c=s.parent)==null?void 0:c.userData.floorId),a=t.filter(l=>l.floor===r);if(!a.length)return;s.updateWorldMatrix(!0,!1);const{position:o}=s.geometry.attributes;for(let l=0;l<o.count;l++){n.fromBufferAttribute(o,l).applyMatrix4(s.matrixWorld);let d,h=.55**2;for(const u of a){const f=n.distanceToSquared(u.center);f<h&&(h=f,d=u)}d&&(d.bounds.expandByPoint(n),d.material=s.material)}}),t.map(({floor:s,center:r,bounds:a,material:o})=>{const{x:c,y:l,z:d}=a.getSize(new F),h=Math.min(c,d)>.01,u=Math.max(c,d),f=h&&l>.6*u,b=f?0:h&&u>.18?.75:1,v=new F(h?c/2:.06,0,0),m=new F(0,0,h?d/2:.06);f||(r.y=h?a.min.y-.008:r.y-.013);const p=o==null?void 0:o.emissive,y=p&&Math.max(p.r,p.g,p.b),M=y?p.clone().multiplyScalar(1/y).getHex():16762519,x=(y?mt.clamp(Math.sqrt(y*o.emissiveIntensity/3),.8,1.25):1)*(f?.8:h&&b===1?1.2:1);return{floor:s,center:r,inlet:r,area:1.4*x,u:v,v:m,beam:b,tint:M,strength:x}})}function By(i,e,t){t&&Object.assign(i.uniforms,t.uniforms),i.uniforms.fixtureBeam={value:e};const n="getPointLightInfo( pointLight, geometryPosition, directLight );",s=Qe.lights_fragment_begin.replace(n,`${n}
    directLight.color *= mix(1., max(0., dot(directLight.direction, viewMatrix[1].xyz)), fixtureBeam[ i ]);
    ${t?`if (fixtureTile[ i ] > 0. && directLight.visible)
      directLight.color *= fixtureVisibility(fixtureTile[ i ], pointLight.position - geometryPosition, geometryNormal);`:""}
    #ifdef STUDIO_BACKLIGHT
      reflectedLight.directDiffuse += diffuseColor.rgb *
        backScatter(geometryNormal, directLight.direction, min(directLight.color, vec3(5.)));
    #endif`);i.fragmentShader=`#if NUM_POINT_LIGHTS > 0
    uniform float fixtureBeam[NUM_POINT_LIGHTS];
    ${t?Uy:""}
    #endif
`+i.fragmentShader.replace("#include <lights_fragment_begin>",s)}function zy(i){var f;const e=i==null?void 0:i.geometry,t=(f=e==null?void 0:e.attributes)==null?void 0:f.position;if(!t)return;const n=e.index,s=new Gt,r=new sn,a=new sn;let o=0;i.updateWorldMatrix(!0,!1);for(let b=0;b+2<(n??t).count;b+=3){const v=p=>n?n.getX(b+p):b+p;r.setFromAttributeAndIndices(t,v(0),v(1),v(2));for(const p of[r.a,r.b,r.c])s.expandByPoint(p.applyMatrix4(i.matrixWorld));const m=r.getArea();m>o&&(o=m,a.copy(r))}if(!o)return;const{a:c,b:l,c:d}=a,[h,u]=[c.clone().sub(l),l.clone().sub(d),d.clone().sub(c)].sort((b,v)=>b.lengthSq()-v.lengthSq());return{center:s.getCenter(new F),u:h.multiplyScalar(.5),v:u.multiplyScalar(.5)}}function Gy(i,e,t){var h;const s=new Float32Array(512),r=new F(0,0,-2.5).applyMatrix4(e.matrixWorld),a=[];for(const u of i){if(!u)continue;const f=t?u:zy(u.mesh);if(!((h=f==null?void 0:f.center)!=null&&h.isVector3))continue;const{center:b,u:v=new F(.06,0,0),v:m=new F(0,0,.06)}=f,p=new F().crossVectors(v,m),y=4*p.length();if(y<1e-5||!Number.isFinite(Math.fround(y)))continue;const M=r.clone().sub(b),g=M.lengthSq(),x=f.beam??1,S=t?1-x*(1-Math.max(0,-M.normalize().y)):Math.abs(p.normalize().dot(M.normalize())),w=t?2.6*(f.strength??1):y,_=w*(.25+.75*S)/(1+y+g);_>0&&Number.isFinite(Math.fround(g))&&a.push({center:b,u:v,v:m,power:w,weight:_,beam:x,tint:f.tint})}const o=a.sort((u,f)=>f.weight-u.weight).slice(0,32);let c=0;for(const u of o)u.weight=Math.max(u.weight,o[0].weight*.001),c+=u.weight;let l=0,d=0;for(const[u,f]of o.entries()){const b=u*16;l+=f.weight;const v=Math.fround(l/c);f.center.toArray(s,b),f.u.toArray(s,b+4),f.v.toArray(s,b+8),s[b+3]=v,s[b+7]=f.power,s[b+11]=1/(v-d),t&&(new Pe(f.tint??16762519).toArray(s,b+12),s[b+15]=f.beam),d=v}return s}class Vy extends gn{constructor(e){super(),this.sources=[],this.renderOrder=1e3,this.ink=new Pe,this.wire={value:!1},this.overlay=new At({uniforms:{wire:this.wire,ink:{value:this.ink}},transparent:!0,depthWrite:!1,side:tn,forceSinglePass:!0,polygonOffset:!0,polygonOffsetUnits:-1,vertexShader:`
        varying vec3 local;
        void main() {
          local = position;
          gl_Position = projectionMatrix * (modelViewMatrix * vec4(position, 1.));
        }`,fragmentShader:`
        uniform bool wire;
        uniform vec3 ink;
        varying vec3 local;
        void main() {
          // Use a regular surface grid. The sofa alone has 314k triangles.
          vec3 cell = local * 10.;
          vec3 width = fwidth(cell);
          vec3 dist = abs(fract(cell + .5) - .5) / max(width, vec3(.00001));
          vec3 lines = (1. - smoothstep(vec3(.15), vec3(1.), dist))
            * smoothstep(vec3(.0001), vec3(.003), width)
            * (1. - smoothstep(vec3(.10), vec3(.24), width));
          float grid = max(lines.x, max(lines.y, lines.z));
          #ifdef MASK
            gl_FragColor = vec4(0., 0., 0., wire ? grid * .34 : 0.);
          #else
            gl_FragColor = vec4(ink, wire ? .12 + grid * .55 : grid * .23);
          #endif
        }`,...e&&{defines:{MASK:1},blending:Ca,blendSrc:Mi,blendDst:pa,blendSrcAlpha:pa,blendDstAlpha:Mi}})}setMeshes(e,t=!1,n=!1){if(this.wire.value=t,this.ink.setHex(n?16751426:3797710).convertLinearToSRGB(),!(e.length===this.sources.length&&e.every((s,r)=>s===this.sources[r]))){this.clear(),this.sources=e;for(const s of e){const r=new bt(s.geometry,this.overlay);r.matrixWorld=s.matrixWorld,r.matrixWorldAutoUpdate=!1,r.layers=s.layers,r.renderOrder=this.renderOrder,this.add(r)}}}show(e){if(this.visible=e&&this.sources.length>0,!!this.visible)for(const[t,n]of this.sources.entries()){let s=!0;for(let r=n;r;r=r.parent)if(!r.visible){s=!1;break}this.children[t].visible=s}}}const kc=`
  uniform vec3 ink;
  uniform float stroke;
  float maskAt(vec2 offset) {
    return 1. - smoothstep(.36, .96, texture2D(colorMap, vUv + offset).a);
  }
  vec3 highlight(vec3 color, float alpha) {
    vec2 stepUV = stroke / vec2(textureSize(colorMap, 0));
    float selected = 1. - smoothstep(.36, .96, alpha);
    float lo = selected, hi = selected;
    for (int i = 0; i < 8; ++i) {
      float a = float(i) * .78539816;
      float m = maskAt(stepUV * vec2(cos(a), sin(a)));
      lo = min(lo, m);
      hi = max(hi, m);
    }
    vec3 line = mix(ink * .24, ink, selected);
    color = mix(color, ink, selected * min(alpha, .34));
    return mix(color, line, (hi - lo) * .98);
  }
`,Hy=`
  varying vec2 vUv;
  uniform highp sampler2D tree, sceneDepth, history;
  uniform mat4 cameraWorld, inverseProjection;
  uniform int nodeCount, iteration;
  uniform vec3 sunDir, sunlight, environment;
  uniform bool evening;
  uniform vec4 emitters[128];

  // A scrambled low-discrepancy sequence for direction, light and emitter position.
  uint seed;
  float noise(float stride) {
    seed = seed * 747796405u + 2891336453u;
    uint h = ((seed >> ((seed >> 28u) + 4u)) ^ seed) * 277803737u;
    return fract(float((h >> 22u) ^ h) * 2.32830643654e-10 + float(iteration) * stride);
  }

  vec4 fetchNode(int i) {
    return texelFetch(tree, ivec2(i & 2047, i >> 11), 0);
  }

  // Depth-first traversal. A missed box skips its entire subtree. Bound the
  // loop even on pathological imported geometry. Shadow rays can stop early.
  int castRay(vec3 origin, vec3 ray, inout float distanceLeft, bool shadow) {
    vec3 inv = 1. / mix(ray, vec3(1e-9), lessThan(abs(ray), vec3(1e-9)));
    int hit = -1, node = 0;
    for (int stepNo = 0; stepNo < 1200 && node < nodeCount; stepNo++) {
      vec4 a = fetchNode(2 * node);
      vec4 b = fetchNode(2 * node + 1);
      vec3 p = (a.xyz - origin) * inv, q = (b.xyz - origin) * inv;
      vec3 lo = min(p, q), hi = max(p, q);
      node++;
      if (max(max(lo.x, lo.y), max(lo.z, 0.)) > min(min(hi.x, hi.y), min(hi.z, distanceLeft))) {
        if (a.w == 0.) node = int(b.w);
        continue;
      }
      if (a.w == 0.) continue;
      for (int j = 0; j < int(b.w); j++) {
        int index = 2 * nodeCount + 3 * (int(a.w) - 1 + j);
        vec3 v = fetchNode(index).xyz;
        vec3 e = fetchNode(index + 1).xyz - v, f = fetchNode(index + 2).xyz - v;
        vec3 h = cross(ray, f), s = origin - v;
        float det = dot(e, h);
        if (abs(det) < 1e-10) continue;
        float u = dot(s, h) / det;
        if (u < 0. || u > 1.) continue;
        vec3 k = cross(s, e);
        float w = dot(ray, k) / det;
        if (w < 0. || u + w > 1.) continue;
        float t = dot(f, k) / det;
        if (t <= .0005 || t >= distanceLeft) continue;
        if (shadow) return index;
        hit = index;
        distanceLeft = t;
      }
    }
    return hit;
  }

  // Sample rectangular windows and strips, round downlights and the projected
  // disk of a globe. The inverse PMF corrects for power and distance sampling.
  vec3 areaLight(vec3 p, vec3 n) {
    if (emitters[0].w == 0.) return vec3(0.);
    float pick = noise(.61803399);
    int i = 0;
    for (int j = 0; j < 31 && pick > emitters[i].w; j++) i += 4;
    vec4 u = emitters[i + 1], v = emitters[i + 2], lamp = emitters[i + 3];
    vec3 d = emitters[i].xyz - p;
    vec2 xy;
    xy.x = noise(.41421356);
    xy.y = noise(.73205081);
    if (evening && min(u.x, v.z) > .8 * max(u.x, v.z)) {
      float angle = 6.2831853 * xy.y;
      xy = sqrt(xy.x) * vec2(cos(angle), sin(angle));
      if (lamp.w == 0.) {
        if (dot(d,d) < .0001) return vec3(0.);
        vec3 axis = normalize(d);
        vec3 tangent = normalize(cross(axis, abs(axis.y) < .9 ? vec3(0.,1.,0.) : vec3(1.,0.,0.)));
        v.xyz = v.z * cross(axis, tangent);
        u.xyz = u.x * tangent;
      }
    } else xy = xy * 2. - 1.;
    d += u.xyz * xy.x + v.xyz * xy.y;
    float dist = length(d);
    if (dist < .01) return vec3(0.);
    d /= dist;
    float facing = evening ? mix(1., max(d.y, 0.), lamp.w) : abs(dot(d, normalize(cross(u.xyz, v.xyz))));
    float cosine = max(dot(d, n), 0.) * facing;
    if (cosine <= 0.) return vec3(0.);
    float limit = dist - .008;
    if (castRay(p, d, limit, true) >= 0) return vec3(0.);
    float irradiance = cosine * u.w * v.w / (3.14159 * max(.08, dist * dist));
    return (evening ? lamp.rgb : environment) * min(2.5, irradiance);
  }

  vec3 diffuseRay(vec3 n) {
    float phi = 6.2831853 * noise(.75487767);
    float y = 2. * noise(.56984029) - 1.;
    vec2 ring = vec2(cos(phi), sin(phi)) * sqrt(max(0., 1. - y*y));
    // Normal plus uniform unit vector gives cosine-weighted diffuse sampling.
    return normalize(n + vec3(ring, y));
  }

  vec3 path(vec3 p, vec3 n) {
    vec3 direct = areaLight(p, n);
    vec3 bounce = vec3(0.), throughput = vec3(1.);
    float open = 1.;
    for (int depth = 0; depth < 2; depth++) {
      vec3 dir = diffuseRay(n);
      float distanceLeft = 24.;
      int index = castRay(p, dir, distanceLeft, false);
      if (depth == 0) open = 1. - exp(-distanceLeft * 1.25);
      if (index < 0) {
        vec3 sky = evening ? vec3(.05,.08,.16) : environment * mix(.28, .95, smoothstep(-.4, .5, dir.y));
        bounce += throughput * sky;
        break;
      }
      vec4 a = fetchNode(index), b = fetchNode(index + 1), c = fetchNode(index + 2);
      throughput *= clamp(vec3(a.w, b.w, c.w), 0., .95);
      n = normalize(cross(b.xyz - a.xyz, c.xyz - a.xyz));
      if (dot(n, dir) > 0.) n = -n;
      p += dir * distanceLeft + n * .003;
      float cosine = max(0., dot(n, sunDir));
      float limit = 64.;
      vec3 radiance = areaLight(p, n);
      if (!evening && cosine > 0. && castRay(p, sunDir, limit, true) < 0)
        radiance += sunlight * cosine;
      bounce += throughput * radiance;
    }
    // Keep the raster direct and glossy response. Modulate its diffuse fill
    // with local occlusion, reflected light and visibility of finite sources.
    return vec3(.25 + .57 * open) + (evening ? 1.6 : 2.15) * bounce
      + (evening ? 1.47 : 2.35) * direct;
  }

  vec3 positionAt(ivec2 px, ivec2 dims) {
    px = clamp(px, ivec2(0), dims - 1);
    vec2 uv = (vec2(px) + .5) / vec2(dims);
    float z = texelFetch(sceneDepth, px, 0).r;
    vec4 v = inverseProjection * vec4(uv*2.-1., z*2.-1., 1.);
    return v.xyz / v.w;
  }
  vec3 derivativeAt(ivec2 px, ivec2 dims, vec3 p, ivec2 axis) {
    vec3 forward = positionAt(px + axis, dims) - p;
    vec3 backward = p - positionAt(px - axis, dims);
    if (dot(forward, forward) == 0.) return backward;
    if (dot(backward, backward) == 0.) return forward;
    return abs(forward.z) < abs(backward.z) ? forward : backward;
  }
  void main() {
    ivec2 dims = textureSize(sceneDepth, 0);
    ivec2 px = ivec2(vUv * vec2(dims));
    vec3 p = positionAt(px, dims);
    vec3 ratio = vec3(1.);
    if (texelFetch(sceneDepth, px, 0).r < 1.) {
      seed = uint(px.x) + uint(px.y) * 65537u;
      vec3 dx = derivativeAt(px, dims, p, ivec2(1,0));
      vec3 dy = derivativeAt(px, dims, p, ivec2(0,1));
      vec3 n = normalize(mat3(cameraWorld) * cross(dx, dy));
      vec3 start = (cameraWorld * vec4(p, 1.)).xyz + n * .004;
      ratio = path(start, n);
      if (any(isnan(ratio)) || any(isinf(ratio))) ratio = vec3(1.);
    }
    if (iteration > 0) {
      vec3 previous = texelFetch(history, ivec2(gl_FragCoord.xy), 0).rgb;
      ratio = mix(previous, ratio, 1. / float(iteration + 1));
    }
    gl_FragColor = vec4(ratio, -p.z);
  }`,Wy=`
  varying vec2 vUv;
  uniform highp sampler2D frame, sceneDepth, lightMap, raster;
  uniform mat4 inverseProjection;
  uniform float blend;
  uniform bool daylight, photo;
  uniform vec4 region;
  #define colorMap frame
  ${kc}
  #undef colorMap
  vec3 reconstruction(float depth, vec2 imageUV) {
    vec4 view = inverseProjection * vec4(vUv * 2. - 1., depth * 2. - 1., 1.);
    float z = -view.z / view.w;
    ivec2 dims = textureSize(lightMap, 0);
    vec2 uv = imageUV * vec2(dims);
    vec3 sum = vec3(.03);
    float weight = .03;
    int radius = photo ? 3 : 2;
    for (int j = -radius; j <= radius; j++) {
      for (int i = -radius; i <= radius; i++) {
        ivec2 px = clamp(ivec2(uv) + ivec2(i,j), ivec2(0), dims - 1);
        vec4 s = texelFetch(lightMap, px, 0);
        vec2 d = uv - vec2(px) - .5;
        float falloff = photo ? .33 : .48;
        float w = exp(-falloff * dot(d,d) - abs(s.a - z) / (.018 + .016*z));
        weight += w;
        sum += s.rgb * w;
      }
    }
    vec3 gain = clamp(sum / weight, .48, 2.1);
    // Standard daylight already includes a broad neutral sky contribution.
    // Keep shaded paint stable and preserve a little local color bleeding.
    if (daylight) gain = .4 + .7 * mix(vec3(luminance(gain)), gain, .5);
    return gain;
  }

  void main() {
    vec4 hdr = texture2D(frame, vUv);
    vec2 imageUV = photo ? region.xy + vUv * region.zw : vUv;
    float depth = texture2D(sceneDepth, vUv).r;
    // The alpha channel stores indirect diffuse luminance. Approximate its
    // chroma with the surface color and leave the remaining energy alone.
    // Pure metal, sky, emission and live mirrors have no diffuse contribution.
    vec4 energy = hdr;
    if (stroke > 0.) {
      // The selection lives in frame.a. Match the unoccluded numerator
      // and denominator from the same raster sample before applying AO.
      energy = texture2D(raster, vUv);
      energy.a = max(0., energy.a - 1.);
    }
    if (depth < 1. && energy.a > 0.) {
      float diffuse = clamp(energy.a / max(luminance(energy.rgb), 1e-5), 0., 1.);
      hdr.rgb += hdr.rgb * diffuse * (reconstruction(depth, imageUV) - 1.) * blend;
    }
    if (photo) {
      // A little light spill around the brightest window and lamp highlights.
      vec2 size = vec2(textureSize(frame, 0));
      vec2 fullSize = size / region.zw;
      vec2 reach = .004 * min(fullSize.x, fullSize.y) / size;
      vec3 halo = vec3(0.);
      for (int i = 0; i < 12; ++i) {
        float t = float(i) * 2.399963;
        vec2 offset = vec2(cos(t), sin(t)) * sqrt(float(i + 1) / 12.);
        vec3 light = texture2D(frame, vUv + reach * offset).rgb;
        halo += clamp(light - 1.25, 0., 3.);
      }
      vec2 q = imageUV - .5;
      hdr.rgb = (hdr.rgb + halo * (.025 / 12.)) * (1. - .24 * dot(q,q));
    }
    gl_FragColor = vec4(hdr.rgb, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    if (stroke > 0.) gl_FragColor.rgb = highlight(gl_FragColor.rgb, hdr.a);
  }`;class pn extends Error{}function qy(i){const e=new oi(-1,1,1,-1,0,2),t=new Ji(2,2),n=(m,p)=>new bt(t,new At({depthTest:!1,depthWrite:!1,toneMapped:p,vertexShader:Ts.vertexShader,fragmentShader:m})),s=n(Hy,!1),r=n(Wy,!0),a=[0,1].map(()=>new Lt(1,1,{type:Yt,depthBuffer:!1,minFilter:Et,magFilter:Et})),o=i.getContext(),c=new at(0,0,1,1);let l;function d(m){if(i.setRenderTarget(m),o.checkFramebufferStatus(o.FRAMEBUFFER)!==o.FRAMEBUFFER_COMPLETE)throw new pn("The GPU couldn’t create a lighting buffer.")}async function h(){let m;try{d(a[0]),m=i.compileAsync(s,e)}finally{i.setRenderTarget(null)}await Promise.all([m,i.compileAsync(r,e)]);for(const p of[s,r]){const y=i.properties.get(p.material).currentProgram;if(!y||!o.getProgramParameter(y.program,o.LINK_STATUS))throw new pn("The GPU couldn’t compile the path tracing shader.")}}function u(m,p,y,M){const{eye:g,light:x,lighting:S="day"}=m;l=m.shade.frame();const{base:w,depth:_,inverse:T,raster:R,stroke:C,ink:I}=l,{width:O,height:D}=w.image,P=Math.min(1,Math.sqrt(M/(O*D)));for(const N of a){const q=Math.max(1,Math.round(O*P)),Y=Math.max(1,Math.round(D*P));if(!(q===N.width&&Y===N.height)){N.setSize(q,Y);try{d(N)}finally{i.setRenderTarget(null)}}}const U=S==="evening",k=x.sun,H={sceneDepth:{value:_},inverseProjection:{value:T}};Object.assign(s.material.uniforms,{...H,cameraWorld:{value:g.matrixWorld},tree:{value:p},nodeCount:{value:y},iteration:{value:0},history:{value:null},sunDir:{value:k.position.clone().sub(k.target.position).normalize()},sunlight:{value:k.color.clone().multiplyScalar(k.intensity/Math.PI)},emitters:{value:Gy(x.sources,g,U)},environment:{value:new Pe(U?16764063:S==="late"?16767661:15069951)},evening:{value:U}}),Object.assign(r.material.uniforms,{...H,daylight:{value:S==="day"&&m.floor!=="exterior"},frame:{value:w},raster:{value:R},stroke:{value:C},ink:{value:I},photo:{value:!1},region:{value:c},lightMap:{value:null},blend:{value:0}})}function f(m){s.material.uniforms.iteration.value=m,s.material.uniforms.history.value=a[1-m%2].texture,i.setRenderTarget(a[m%2]);try{i.render(s,e)}finally{i.setRenderTarget(null)}}function b(m,p,y,M){const g=r.material.uniforms;if(g.photo.value=p,g.lightMap.value=a[(m-1)%2].texture,g.blend.value=Math.min(1,m/32),!y)return i.render(r,e);function x(S,w){g.region.value=w,g.frame.value=S.base,g.sceneDepth.value=S.depth,g.inverseProjection.value=S.inverse,g.raster.value=S.raster,g.stroke.value=S.stroke}try{x(y,M),i.render(r,e)}finally{x(l,c)}}function v(){for(const m of a)m.dispose();s.material.dispose(),r.material.dispose(),t.dispose()}return{compile:h,begin:u,sample:f,show:b,dispose:v,clearTree(){s.material.uniforms.tree&&(s.material.uniforms.tree.value=null)}}}function Xy(i,e,t){const{renderer:n,canvas:s}=i,r=n.getContext();function a(P){i.traceIssue=P}if(n.capabilities.maxTextureSize<2048)return a("Path tracing needs a GPU texture size of at least 2,048 pixels.");if(!r.fenceSync)return a("This browser can’t track GPU progress for path tracing.");if(navigator.deviceMemory<4)return a("The browser reports less than 4 GB of memory. Path tracing is off.");if(!e&&navigator.hardwareConcurrency<4)return a("Desktop path tracing needs at least four CPU cores available to the browser.");const o=r.getExtension("WEBGL_debug_renderer_info");if(o&&/swiftshader|llvmpipe|software rasterizer/i.test(r.getParameter(o.UNMASKED_RENDERER_WEBGL)))return a("The browser is using software graphics. Path tracing needs GPU acceleration.");let c=e?18e3:12e4,l=e&&navigator.hardwareConcurrency>=4,d,h,u,f,b,v,m=0,p,y,M,g=!1;const x={enabled:!0,tick:D,reset:w,invalidate:_,setEnabled:T,presentTile:S,suspend:R};s.dataset.trace="idle";function S(P,U){if(!g)throw Error("Lighting interrupted");d.show(m,!0,P,U)}function w(){var P;b&&(b==null||b.abort(),b=null,v&&r.deleteSync(v),v=null,y=void 0,g=!1,m=0,s.dataset.trace="idle",s.dataset.traceSamples="0",(P=x.onProgress)==null||P.call(x,null))}function _(){w(),u==null||u.dispose(),u=null,d==null||d.clearTree()}function T(P){P!==x.enabled&&(x.enabled=P,i.traceIssue="",P||(_(),d==null||d.dispose(),d=h=null),s.dataset.trace=P?"idle":"off",i.dirty=!0)}function R(P="The browser reset graphics. Path tracing is paused for this visit."){var U;T(!1),i.traceIssue=P,s.dataset.trace="failed",(U=x.onProgress)==null||U.call(x,-1)}function C(P){console.warn("Using standard lighting",P),R(P instanceof pn?P.message:y===void 0?"The renderer couldn’t prepare the scene for path tracing.":"The GPU stopped while tracing the lighting.")}async function I(P){var k;b=new AbortController,p=performance.now();const{signal:U}=b;s.dataset.trace="preparing",(k=x.onProgress)==null||k.call(x,0);try{d??(d=qy(n)),h??(h=d.compile());const[,H]=await Promise.all([h,u?null:Fy(i,U,t)]);if(U.aborted)return;if(H){if(!H.nodes)throw new pn("The renderer found no surfaces to trace.");if(u=new Ci(H.data,H.width,H.height,rn,dn),u.needsUpdate=!0,n.initTexture(u),r.getError()!==r.NO_ERROR)throw new pn("The GPU couldn’t load the scene for path tracing.");u.image.data=null,f=H.nodes}d.begin(i,u,f,P&&!e?c*1.5:c),s.dataset.trace="running",y=performance.now()}catch(H){U.aborted||C(H)}}function O(P,U){if(l&&m===2&&(l=!1,P<=85))return 72e3;if(m!==4||P<=650)return c;if(!e)throw new pn("The first four lighting samples took too long. Path tracing paused to keep the view responsive.");return U>125&&P<2500?c===72e3?18e3:8e3:c}function D(P=!1){var q;if(g)return 1;if(!b){I(P);return}if(y===void 0){performance.now()-p>5e3&&C(new pn("Path tracing took more than 5 seconds to start."));return}const U=e?c===72e3?96:48:160,k=P?U*2:U,H=P?e?1e4:12500:6500;let N=0;try{if(v){const Y=r.clientWaitSync(v,0,0),le=performance.now(),se=le-M;if(Y===r.TIMEOUT_EXPIRED){if(se>=4e3){const W=P?"Photo":"Walk";throw new pn(`${W} waited 4 seconds for the GPU to finish lighting sample ${m+1}.`)}return}if(r.deleteSync(v),v=null,Y===r.WAIT_FAILED)throw new pn("The browser couldn’t check whether the GPU finished tracing.");m++;const Ee=le-y,oe=O(Ee,se);if(oe!==c){c=oe,d.begin(i,u,f,c),m=0,s.dataset.traceSamples="0";return}const he=2*Math.max(se,Ee/m);if(g=m>=k||Ee>=H||m>=8&&Ee+he>=H,g&&m<8)throw new pn("The GPU was too slow to finish eight lighting samples in time.");if((P?g&&!e:g||m%8===0)&&d.show(m,P),s.dataset.traceSamples=String(m),N=g?1:Math.max(m/k,Ee/H),(q=x.onProgress)==null||q.call(x,N),g)return s.dataset.trace="ready",1}if(M=performance.now(),l&&!m&&(y=M),d.sample(m),v=r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE,0),r.flush(),!v)throw new pn("The browser couldn’t track GPU progress for path tracing.");return N}catch(Y){C(Y)}}return document.addEventListener("visibilitychange",()=>{!document.hidden||!b||(e?_():w(),i.dirty=!0)}),window.addEventListener("memorypressure",()=>{x.enabled&&C(new pn("The browser reported low memory and path tracing stopped."))}),x}const yf=[[-3,-1],[3,1],[-1,3],[1,-3]],yi=yf.length;function jy(i,e,t,n){const[s,r]=yf[e-1],a=i.projectionMatrix,o=a.elements,c=i.isPerspectiveCamera?8:12,l=o[c],d=o[c+1];o[c]+=s/(4*t.x),o[c+1]+=r/(4*t.y),i.projectionMatrixInverse.copy(a).invert();try{n()}finally{o[c]=l,o[c+1]=d,i.projectionMatrixInverse.copy(a).invert()}}function Ky(i){const e=[],t=i.matrixWorld.clone().invert(),n=new Xe,s=new F;return i.model.traverse(r=>{if(!r.isMesh||r.material.transparent||e.length>12)return;n.multiplyMatrices(t,r.matrixWorld);const a=r.geometry;if(a.boundingBox||a.computeBoundingBox(),a.boundingBox.clone().applyMatrix4(n).min.y>.04)return;const o=a.attributes.position;for(let c=0;c<o.count;c++){if(s.fromBufferAttribute(o,c).applyMatrix4(n),s.y>.04||s.y<-.05)continue;const l=e.find(d=>Math.abs(d.x-s.x)<.12&&Math.abs(d.z-s.z)<.12);if(l)l.left=Math.min(l.left,s.x),l.right=Math.max(l.right,s.x),l.back=Math.min(l.back,s.z),l.front=Math.max(l.front,s.z),l.x=(l.left+l.right)/2,l.z=(l.back+l.front)/2;else if(e.push({x:s.x,z:s.z,left:s.x,right:s.x,back:s.z,front:s.z}),e.length>12)break}}),e.length>12?[]:e.filter(r=>r.right-r.left<.15&&r.front-r.back<.15)}function Yy(i,e,t){const n=new WeakMap,s=new At({transparent:!0,depthWrite:!1,vertexShader:`
      attribute float strength;
      varying vec2 offset;
      varying float alpha;
      void main() {
        offset = 2. * uv - 1.;
        alpha = strength;
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      varying vec2 offset;
      varying float alpha;
      void main() {
        float falloff = max(0., 1. - dot(offset, offset));
        gl_FragColor = vec4(0., 0., 0., alpha * falloff * falloff);
      }`}),r=new Xe;let a,o;function c(l,d,h,u,f,b){r.makeScale(u,1,f).setPosition(d,.002,h).premultiply(l.matrixWorld),o.setX(a.count,b),a.setMatrixAt(a.count++,r)}return(l,d)=>{const h=l.length*13;if(!a||h>a.instanceMatrix.count){a&&(i.remove(a),a.geometry.dispose(),a.dispose());const u=new Ji(1,1).rotateX(-Math.PI/2),f=Math.max(128,h+64);o=new br(new Float32Array(f),1),u.setAttribute("strength",o),a=new rl(u,s,f),a.frustumCulled=!1,i.add(a)}a.count=0;for(const u of l){if(u.parent||u.top-u.y<.12||Math.min(u.hw,u.hd)<.09)continue;const f=d.get(u.id);if(!f.model||!f.visible||!e.some(v=>Math.abs(f.position.y-v.elevation)<=.045))continue;n.has(f.model)||n.set(f.model,Ky(f));const b=n.get(f.model);c(f,0,0,u.hw*2.8+.22,u.hd*2.8+.22,b.length?.24:t?.46:.38);for(const v of b){const m=v.right-v.left,p=v.front-v.back;c(f,v.x,v.z,.16+2*m,.16+2*p,t?.68:.55)}}o.needsUpdate=!0,a.instanceMatrix.needsUpdate=!0}}const Mf=/\b(lamp ?shades?|lamp\W+linen|shade\b.*\bfabric)\b/i;function Jy(i){return Mf.test(i)?.28:/\b(frosted|etched|milky|opal)\b.*\b(glass|glazing|panes?)\b|\btranslucent panels?\b/i.test(i)?.55:/\b(veil|voile|sheers?|gauze)\b/i.test(i)?.52:/\b(curtains?|drapes?|drapery|roman shades?|roller shades?)\b/i.test(i)?.32:0}function Zy(i,e){const t=i.userData.sourceMaterial??i.name,n=Jy(t);if(!n)return;i.defines.STUDIO_BACKLIGHT="";const s=Mf.test(t),r=i.color.clone();return a=>{a.uniforms.thinAmount={get value(){return i.map===Ku(i)?n:0}},a.uniforms.shadeLamp={value:s?1:0},a.uniforms.shadeNight=e,a.uniforms.shadeBase={value:r},a.fragmentShader=`
      uniform float thinAmount, shadeLamp, shadeNight;
      uniform vec3 shadeBase;
      vec3 backScatter(vec3 N, vec3 L, vec3 radiance) {
        float back = max(0., -dot(N, L));
        return (thinAmount / 3.14159) * back * radiance;
      }
      `+a.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        #if NUM_DIR_LIGHTS > 0
          // Look just past the folds in the existing sun depth map. A wall
          // between sun and fabric still blocks the transmitted highlight.
          float uncovered = 1.;
          #if defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_PCF) && NUM_DIR_LIGHT_SHADOWS > 0
            vec3 pane = vDirectionalShadowCoord[0].xyz / vDirectionalShadowCoord[0].w;
            pane.z -= .14 * sunDepth;
            uncovered = texture(directionalShadowMap[0], pane);
          #endif
          reflectedLight.directDiffuse += diffuseColor.rgb * uncovered *
            backScatter(normal, directionalLights[0].direction, directionalLights[0].color);
        #endif
        if (shadeLamp > 0.) {
          // Use authored light where present. Otherwise diffuse a warm bulb
          // through the painted fabric without adding another point light.
          if (thinAmount == 0.)
            totalEmissiveRadiance = vec3(0.);
          else if (max(max(emissive.r, emissive.g), emissive.b) > 0.)
            totalEmissiveRadiance *= mix(.065, 1., shadeNight) *
              min(diffuseColor.rgb / max(shadeBase, vec3(.05)), vec3(3.));
          else
            totalEmissiveRadiance += shadeNight * thinAmount * 6. * vec3(1., .64, .34) * diffuseColor.rgb;
        }`)}}function $y(){const i=new Uint8Array(16384);let e=157;for(let n=0;n<i.length;n++)e=Math.imul(e,1664525)+1013904223>>>0,i[n]=e>>>24;const t=new Ci(i,128,128,Da);return t.wrapS=t.wrapT=vn,t.generateMipmaps=!0,t.minFilter=zn,t.magFilter=Tt,t.needsUpdate=!0,t}function Qy(){const i={weather:{value:$y()},toSun:{value:new F},dusk:{value:0},night:{value:0}},e=new At({uniforms:i,side:jt,depthWrite:!1,vertexShader:`
      varying vec3 direction;
      void main() {
        direction = position;
        vec4 clip = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
        gl_Position = clip.xyww;
      }`,fragmentShader:`
      varying vec3 direction;
      uniform vec3 toSun;
      uniform float dusk, night;
      uniform sampler2D weather;
      float grain(vec2 uv) { return texture2D(weather, uv).r - .5; }
      float field(vec2 uv) {
        const mat2 octave = mat2(1.68, 1.26, -1.26, 1.68);
        float f = grain(uv);
        uv = octave * uv;
        f += .52 * grain(uv);
        uv = octave * uv;
        return f + .27 * grain(uv) + .14 * grain(octave * uv);
      }
      void main() {
        vec3 ray = normalize(direction);
        float elevation = max(0., ray.y);
        float facing = max(dot(ray, toSun), 0.);
        float low = max(dusk, .7 * (1. - smoothstep(.0, .32, toSun.y))) * facing * facing;
        float haze = exp(-5.8 * elevation);
        vec3 horizon = mix(vec3(.98, 1.24, 1.52), vec3(1.8, .78, .34), .44 * dusk + .56 * low);
        vec3 zenith = mix(vec3(.092, .31, .77), vec3(.115, .19, .46), dusk);
        vec3 sky = mix(zenith, horizon, haze);
        sky = mix(sky, mix(vec3(.006,.012,.043), vec3(.13,.22,.42), haze), night);

        // Perspective on a distant cloud layer. Haze hides the long grazing rays.
        vec2 cloudUV = ray.xz * vec2(.026,.043) / (.15 + elevation);
        cloudUV += .006 * vec2(field(cloudUV * 2.), grain(cloudUV * 3.));
        float cloud = smoothstep(.04, .51, field(cloudUV)) * smoothstep(.018, .19, elevation);
        vec3 sun = mix(vec3(1.,.93,.74), vec3(1.,.56,.23), dusk);
        vec3 vapor = mix(vec3(1.24,1.46,1.69), vec3(.95,.72,.63), dusk) + .6 * low;
        sky = mix(sky, mix(vapor, vec3(.074,.098,.18), night), cloud * .74);
        float angle = length(ray - toSun);
        float disk = 1. - smoothstep(.004, .007, angle);
        float above = smoothstep(-.06, .015, toSun.y);
        sky += sun * above * (1. - night) * (1. - .7 * cloud) *
               (12. * disk + .27 / (.055 + 6. * angle) + .55 * pow(facing, 12.));

        // Layered silhouettes stay behind the model's own trees and terrain.
        vec2 bearing = ray.xz / max(.01, length(ray.xz));
        float edge = max(.0006, fwidth(ray.y));
        float ridge = .024 + .07 * field(.039 * bearing) + .009 * grain(bearing * .6);
        float nearHill = -.035 + .042 * field(.081 * bearing + .24) + .011 * field(bearing * 1.2);
        // Vary the radius with height so the two texture axes don't collapse
        // to a diagonal streak when looking straight out through a window.
        vec2 slope = bearing * (1.2 - 1.75 * ray.y);
        float canopy = field(slope) + .45 * grain(slope * 4.2);
        vec3 farColor = mix(vec3(.39,.56,.66), vec3(.54,.40,.35), dusk);
        vec3 leaves = mix(vec3(.117,.176,.13), vec3(.155,.133,.072), dusk);
        leaves *= .88 + .32 * canopy + .15 * facing;
        farColor *= .94 + .11 * smoothstep(-.055, .025, ray.y) + .06 * canopy;
        leaves = mix(leaves, farColor, .31 * smoothstep(-.14, .024, ray.y));
        farColor = mix(farColor, vec3(.048,.079,.14), night);
        leaves = mix(leaves, vec3(.013,.026,.041) * (1. + .29 * canopy), night);
        sky = mix(sky, farColor, 1. - smoothstep(ridge-edge, ridge+edge, ray.y));
        sky = mix(sky, leaves, 1. - smoothstep(nearHill-edge, nearHill+edge, ray.y));
        gl_FragColor = vec4(sky, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),t=new bt(new Pi(2,2,2),e);return t.userData.sky=!0,t.frustumCulled=!1,t.renderOrder=900,t.update=(n,s)=>{i.toSun.value.subVectors(n.position,n.target.position).normalize(),i.dusk.value=s==="late"?1:0,i.night.value=s==="evening"?1:0},t}const bi=48,$s=36;function Do(i,e,t,n,s){for(const r of s){const a=t*r.z-n*r.x;if(Math.abs(a)<1e-6)continue;const o=r.a-i,c=r.b-e,l=(o*r.z-c*r.x)/a;if(l<=0||l>=1)continue;const d=(o*n-c*t)/a;if(d<=0||d>=1)continue;const h=d*r.length;if(!r.openings.some(u=>h>=u.offset&&h<=u.offset+u.width))return!1}return!0}function eM(i,e,t){let n=1;for(const s of t){if(!s.length)continue;const r=i-s.a,a=e-s.b,o=(r*s.x+a*s.z)/s.length;if(o<0||o>s.length||s.openings.some(l=>o>=l.offset&&o<=l.offset+l.width))continue;const c=Math.abs(r*s.z-a*s.x)/s.length;n*=1-.43*Math.exp(-2.35*c)}return n}function tM(i,e,t,n,s,r){let a=0,o=0,c=0,l=0;for(const{center:h,area:u,beam:f}of r){const b=h.x-t,v=h.y-n,m=h.z-s,p=b*b+v*v+m*m,y=Math.sqrt(p+.025),M=f?1-f*(1-Math.max(0,v)/y):1,g=u/(p+u)*Math.max(0,1-p/100)*M,x=g/y;a+=b*x,o+=v*x,c+=m*x,l+=g}const d=127/Math.max(1,l);i[e]=Math.round(128+a*d),i[e+1]=Math.round(128+o*d),i[e+2]=Math.round(128+c*d)}function nM(i,e,t,n,s=[],r,a){if(!n.length&&!s.length||!e.length)return;const o=Math.min(...e.map(N=>N.elevation)),c=Math.max(...e.map(N=>N.ceiling??N.elevation+2.5)),l=new F(i.x-i.width/2,o,i.z-i.depth/2),d=new F(i.width,c-o,i.depth),h=Math.min(32,Math.max(2,Math.ceil(d.y*4))),u=new F(d.x/bi,d.y/h,d.z/$s),f=e.map(({id:N,elevation:q,ceiling:Y})=>{var le;return{id:N,bottom:q,top:Y??q+2.5,barriers:(((le=t==null?void 0:t.find(se=>se.id===N))==null?void 0:le.walls)??[]).map(({a:se,b:Ee,openings:oe=[]})=>({a:se[0],b:-se[1],x:Ee[0]-se[0],z:se[1]-Ee[1],length:Math.hypot(Ee[0]-se[0],Ee[1]-se[1]),openings:oe})),windows:n.filter(se=>se.floor===N),surfaces:[]}});function b(){const N=new _u(new Uint8Array(bi*h*$s*4),bi,h,$s);return N.minFilter=N.magFilter=Tt,N.needsUpdate=!0,N}const v=M(n),m={value:v};let p;function y(N){N&&s.length&&(p??(p=M(s))),m.value=N&&p?p:v}function M(N){const q=b(),Y=q.image.data,le=bi*h;for(let se=0;se<Y.length;se+=4)Y[se]=Y[se+1]=Y[se+2]=128,Y[se+3]=255;for(const{id:se,bottom:Ee,top:oe,barriers:he}of f){const W=N.filter(de=>de.floor===se);if(!W.length)continue;const J=Math.max(0,Math.floor((Ee-l.y)/u.y)),ie=Math.min(h,Math.ceil((oe-l.y)/u.y));for(let de=0;de<$s;de++)for(let ae=0;ae<bi;ae++){const Se=l.x+(ae+.5)*u.x,$e=l.z+(de+.5)*u.z,Fe=eM(Se,$e,he),Ke=W.filter(({inlet:we})=>{const We=we.x-Se,et=we.z-$e;return We*We+et*et<81&&Do(Se,$e,We,et,he)});for(let we=J;we<ie;we++){const We=l.y+(we+.5)*u.y,et=(de*le+we*bi+ae)*4;tM(Y,et,Se,We,$e,Ke);const ht=Math.max(0,We-Ee),ee=Math.max(0,oe-We),ye=1-.55*Math.exp(-2.4*ht)-.23*Math.exp(-3.5*ee);Y[et+3]=Math.round(255*Fe*ye)}}}return q}const g=b(),x=new ml;x.layers.enableAll();const S=new F,w=new Pe,_=new Map;let T=0,R=!0,C=0;function I(){R=!0}function O(){C=r.children.length;for(const N of f)N.surfaces.length=0;r.traverse(N=>{var Y,le;if(!N.isMesh||!N.material.isMeshStandardMaterial||N.material.transparent)return;const q=N.userData.floorId?N.userData:N.parent.userData;!q.walkthroughGround&&!N.material.userData.paintId||(((Y=N.geometry.index)==null?void 0:Y.count)??N.geometry.attributes.position.count)>3*1024||(le=f.find(se=>se.id===q.floorId))==null||le.surfaces.push(N)})}function D(N){if(!r)return;const q=x.ray.direction;N&&q.subVectors(N.target.position,N.position).normalize();const Y=N?N.intensity*Math.min(1,Math.max(0,-q.y*6)):0;if(!(!Y&&!T)&&!(Y===T&&S.equals(q)&&w.equals(N.color)&&(!R||(R=!1,C===r.children.length&&![..._].some(([le,se])=>!le.color.equals(se)))))&&(C!==r.children.length&&O(),R=!1,T=Y,_.clear(),g.image.data.fill(0),g.needsUpdate=!0,!!Y)){S.copy(q),w.copy(N.color);for(const le of f)for(const{center:se,inlet:Ee,area:oe,skylight:he}of le.windows){const W=se.clone().sub(Ee);W.y=0;const J=he?-S.y:-W.normalize().dot(S);if(J<=0)continue;x.ray.origin.copy(Ee);const[ie]=x.intersectObjects(le.surfaces,!1);if(!ie)continue;const de=ie.point.addScaledVector(S,-.02);if(!Do(Ee.x,Ee.z,de.x-Ee.x,de.z-Ee.z,le.barriers))continue;const ae=ie.object.material;_.set(ae,ae.color.clone());const Se=ae.color.clone();ae.map&&Se.multiply(ae.mean??(ae.mean=a(ae.map)));const $e=Y*J*Math.min(1,oe/2.5)*(1-ae.metalness);P(le,de,Se.multiply(w).multiplyScalar($e*.22*255/Math.PI))}}}function P({bottom:N,top:q,barriers:Y},le,se){const Ee=g.image.data,oe=Math.max(0,Math.ceil((N-l.y)/u.y-.5)),he=Math.min(h,Math.ceil((q-l.y)/u.y-.5));for(let W=0;W<$s;W++){const J=l.z+(W+.5)*u.z-le.z;if(!(Math.abs(J)>=3))for(let ie=0;ie<bi;ie++){const de=l.x+(ie+.5)*u.x-le.x,ae=de*de+J*J;if(!(ae>=9||!Do(le.x,le.z,de,J,Y)))for(let Se=oe;Se<he;Se++){const $e=l.y+(Se+.5)*u.y-le.y,Fe=ae+$e*$e;if(Fe>=9)continue;const Ke=(1-Fe/9)/(1+Fe),we=((W*h+Se)*bi+ie)*4;Ee[we]=Math.min(255,Ee[we]+Math.round(se.r*Ke)),Ee[we+1]=Math.min(255,Ee[we+1]+Math.round(se.g*Ke)),Ee[we+2]=Math.min(255,Ee[we+2]+Math.round(se.b*Ke))}}}}const U=new Pe,k={value:0};function H(N){Object.assign(N.uniforms,{openingShade:k,openingMap:m,reflectedMap:{value:g},openingMin:{value:l},openingSize:{value:d},openingTint:{value:U}}),N.fragmentShader=`
      uniform highp sampler3D openingMap, reflectedMap;
      uniform float openingShade;
      uniform vec3 openingMin,openingSize,openingTint;
    `+N.fragmentShader.replace("#include <lights_fragment_end>",`
      #include <lights_fragment_end>
      vec3 face = normal * mat3(viewMatrix);
      vec3 at = cameraPosition - vViewPosition * mat3(viewMatrix);
      vec3 sampleAt = (at + .21 * face - openingMin) / openingSize;
      vec4 lightField = texture(openingMap, sampleAt);
      vec3 direction = (lightField.rgb*255.0 - 128.0) / 127.0;
      float bounce = .22 * length(direction) + max(0.,dot(face,direction));
      vec3 indirect = texture(reflectedMap, sampleAt).rgb * (1. - .7 * max(face.y, 0.));
      reflectedLight.indirectDiffuse += material.diffuseContribution * (openingTint * bounce + indirect);
      reflectedLight.indirectDiffuse *= mix(1.,lightField.a,openingShade);
    `)}return{apply:H,tint:U,shade:k,evening:y,bounce:D,invalidate:I}}class iM extends La{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Pi;e.deleteAttribute("uv");const t=new Ds({side:jt}),n=new Ds,s=new hl(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new bt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new rl(e,n,6),o=new St;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const c=new bt(e,gs(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new bt(e,gs(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const d=new bt(e,gs(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const h=new bt(e,gs(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);const u=new bt(e,gs(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);const f=new bt(e,gs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function gs(i){return new Sc({color:0,emissive:16777215,emissiveIntensity:i})}class ka extends bt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const n=this,s=t.color!==void 0?new Pe(t.color):new Pe(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,c=t.shader||ka.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,d=new Un,h=new F,u=new F,f=new F,b=new Xe,v=new F(0,0,-1),m=new at,p=new F,y=new F,M=new at,g=new Xe,x=new Lt(r,a,{samples:l,type:Yt}),S=new At({name:c.name!==void 0?c.name:"unspecified",uniforms:Vi.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=x.texture,S.uniforms.color.value=s,S.uniforms.textureMatrix.value=g,this.material=S,this.onBeforeRender=function(w,_,T){const R=this.getReflectionCamera(T);if(u.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(T.matrixWorld),b.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(b),p.subVectors(u,f),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(u),b.extractRotation(T.matrixWorld),v.set(0,0,-1),v.applyMatrix4(b),v.add(f),y.subVectors(u,v),y.reflect(h).negate(),y.add(u),R.position.copy(p),R.up.set(0,1,0),R.up.applyMatrix4(b),R.up.reflect(h),R.lookAt(y),R.far=T.far,R.updateMatrixWorld(),R.projectionMatrix.copy(T.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(R.projectionMatrix),g.multiply(R.matrixWorldInverse),g.multiply(n.matrixWorld),d.setFromNormalAndCoplanarPoint(h,u),d.applyMatrix4(R.matrixWorldInverse),m.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const I=R.projectionMatrix;R.isOrthographicCamera?(M.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],M.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],M.z=-T.far,M.w=1):(M.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],M.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],M.z=-1,M.w=(1+I.elements[10])/I.elements[14]),m.multiplyScalar(2/m.dot(M)),I.elements[2]=m.x,I.elements[6]=m.y,R.isOrthographicCamera?(I.elements[10]=m.z-o,I.elements[14]=m.w-1):(I.elements[10]=m.z+1-o,I.elements[14]=m.w),n.visible=!1;const O=w.getRenderTarget(),D=w.xr.enabled,P=w.shadowMap.autoUpdate;w.xr.enabled=!1,w.shadowMap.autoUpdate=!1,w.setRenderTarget(x),w.state.buffers.depth.setMask(!0),w.autoClear===!1&&w.clear(),w.render(_,R),w.xr.enabled=D,w.shadowMap.autoUpdate=P,w.setRenderTarget(O);const U=T.viewport;U!==void 0&&w.state.viewport(U),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return x},this.dispose=function(){x.dispose(),n.material.dispose()},this.getReflectionCamera=function(w){let _=this._reflectionCameras.get(w);return _===void 0&&(_=w.clone(),this._reflectionCameras.set(w,_)),_}}}ka.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Ih(i,e){const t=i.getRenderTarget(),{autoClear:n,toneMapping:s}=i,{enabled:r}=i.xr,a=i.shadowMap.needsUpdate;i.shadowMap.needsUpdate=!1;try{return e()}finally{i.xr.enabled=r,i.autoClear=n,i.toneMapping=s,i.shadowMap.needsUpdate=a,i.setRenderTarget(t)}}function sM(i,e,t,n){const s=new Gt,r=[];for(const c of i.children){if(!c.visible)continue;let l=1/0,d=0,h=0;c.traverseVisible(u=>{if(!u.isMesh||!u.layers.test(e.layers))return;const f=u.geometry;f.boundingBox||f.computeBoundingBox(),s.copy(f.boundingBox).applyMatrix4(u.matrixWorld),l=Math.min(l,s.distanceToPoint(e.position)),d++,h+=(f.index??f.attributes.position).count/3}),l>7.5?n.push(c):r.push({piece:c,distance:l,meshes:d,triangles:h})}let a=t?96:192,o=t?55e4:1e6;for(const c of r.sort((l,d)=>l.distance-d.distance))c.meshes>a||c.triangles>o?n.push(c.piece):(a-=c.meshes,o-=c.triangles)}function rM(i,e,t,n,s=!1){let r;const a=n?64:128;let o,c,l,d,h,u=!1;const f=new F;function b(){const S=new iM;try{r??(r=new Ec(i)),o=Ih(i,()=>r.fromScene(S,.04,.1,100,{size:a})),e.environment=o.texture}catch(w){r==null||r.dispose(),r=null,e.environment=null,console.warn("Using diffuse room lighting",w)}finally{S.dispose()}}!s&&i.extensions.has("EXT_color_buffer_float")&&b();const v=[],m={paneMap:{value:null},paneProjection:{value:new Xe},panePlane:{value:new at(0,0,0,1)},paneNight:{value:0}};function p(S){const w=S.material,_=!w.transparent&&/mirror/i.test(w.name);return!_&&!(w.transparent&&/glazing|window.*glass|skylight.*glass/i.test(S.name+" "+w.name))?!1:r?(v.push({mesh:S,mirror:_}),w.onBeforeCompile=T=>{Object.assign(T.uniforms,m),T.fragmentShader=`
        uniform sampler2D paneMap;
        uniform mat4 paneProjection;
        uniform vec4 panePlane;
        uniform float paneNight;
      `+T.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 viewDir = normalize(vViewPosition);
        vec4 point = vec4(cameraPosition - vViewPosition * mat3(viewMatrix), 1.);
        bool live = abs(dot(point, panePlane)) < .055 &&
          abs(dot(normal, mat3(viewMatrix) * panePlane.xyz)) > .99;
        vec3 reflected = live ? texture2DProj(paneMap, paneProjection * point).rgb :
          getIBLRadiance(viewDir, normal, .12);
        #ifdef OPAQUE
          if (live) outgoingLight = mix(outgoingLight, reflected * diffuseColor.rgb, .94);
        #else
          float grazing = pow(1. - clamp(abs(dot(normal, viewDir)), 0., 1.), 4.);
          float reflection = mix(.085, .235, paneNight) + .54 * grazing;
          // Keep the tint separate from the view-dependent surface reflection.
          float tint = min(.14, diffuseColor.a * .54) * (1. - reflection);
          diffuseColor.a = tint + reflection;
          outgoingLight = (tint * outgoingLight + reflection * reflected) / diffuseColor.a;
        #endif
        #include <opaque_fragment>`)},!0):(_&&(w.metalness=.35),!1)}function y(){c&&(e.environment=o.texture,c.dispose(),c=void 0)}function M(S,w,_,T){const{x:R,z:C}=S.position,I=w.rooms.findLast(U=>Ei(R,C,U.polygon))??w;if(c&&I===l&&_===d&&f.distanceToSquared(S.position)<7)return;y();const O=e.background,D=e.environmentIntensity,P=e.children.filter(U=>U.visible&&U!==t&&U!==T&&!U.isLight&&!U.userData.sky);T!=null&&T.visible&&sM(T,S,n,P);for(const U of P)U.visible=!1;e.background=new Pe(_==="evening"?3492205:_==="late"?16768198:15267071),e.environmentIntensity=.26;try{c=r.fromScene(e,0,.08,38,{size:a,position:S.position}),f.copy(S.position),l=I,d=_}finally{e.background=O,e.environment=(c==null?void 0:c.texture)??o.texture,e.environmentIntensity=D;for(const U of P)U.visible=!0}}function g(S){m.panePlane.value.set(0,0,0,1),m.paneMap.value=null,m.paneNight.value=S==="evening"?1:0}function x(S,w,_="day",T){if(!(!r||u))try{Ih(i,()=>{M(S,w,_,T);const R=oM(S,v,t);if(!R)return;const{x:C,y:I}=i.getDrawingBufferSize(new Ve),O=Math.min(1,Math.sqrt((n?256e3:512e3)/(C*I))),D=Math.max(1,Math.round(C*O)),P=Math.max(1,Math.round(I*O));h??(h=new ka(new Ji,{textureWidth:D,textureHeight:P,multisample:0})),h.getRenderTarget().setSize(D,P);const{center:U,normal:k}=R;h.position.copy(U).addScaledVector(k,R.clip),h.lookAt(U.clone().add(k)),h.updateMatrixWorld(),h.getReflectionCamera(S).layers.enableAll(),h.onBeforeRender(i,e,S),m.paneMap.value=h.getRenderTarget().texture,m.paneProjection.value.copy(h.material.uniforms.textureMatrix.value).multiply(h.matrixWorld.clone().invert()),m.panePlane.value.set(k.x,k.y,k.z,-k.dot(U))})}catch(R){u=!0,g(_),console.warn("Using the room reflection",R)}}return{release(){r&&(y(),o.dispose(),h==null||h.getRenderTarget().dispose())},restore(){r&&b()},install:p,capture:x,reset:g,invalidate:y,enabled:!!r}}function aM(i,e){const t=new Gt().setFromObject(i),n=t.getSize(new F);if(!e||Math.min(n.x,n.z)<=.09)return t;const{index:s,attributes:r}=i.geometry,a=new sn;let o=0;for(let c=0;c+2<((s==null?void 0:s.count)??r.position.count);c+=3){const l=u=>s?s.getX(c+u):c+u;a.setFromAttributeAndIndices(r.position,l(0),l(1),l(2)),a.a.applyMatrix4(i.matrixWorld),a.b.applyMatrix4(i.matrixWorld),a.c.applyMatrix4(i.matrixWorld);const d=a.getArea();if(d<=o)continue;const h=a.getNormal(new F);Math.max(Math.abs(h.x),Math.abs(h.z))<.999||(o=d,t.setFromPoints([a.a,a.b,a.c]))}return t}function oM(i,e,t){i.updateMatrixWorld();const n=new Is().setFromProjectionMatrix(new Xe().multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)),s=[];for(const a of e){const{mesh:o,mirror:c}=a;if(!o.visible||!i.layers.test(o.layers))continue;const l=a.bounds??(a.bounds=aM(o,c));if(!n.intersectsBox(l))continue;const d=l.getCenter(new F),h=l.getSize(new F),u=h.x<h.z?"x":"z";if(h[u]>.09||h.y<.25)continue;const f=i.position[u]-d[u];if(Math.abs(f)<.1)continue;const b=d.distanceTo(i.position);if(b>7.5)continue;const v=new F;v[u]=Math.sign(f);const m=(c?6:1)*h.y*Math.max(h.x,h.z)/(b*b);s.push({center:d,normal:v,score:m,distance:b,clip:h[u]/2+.016})}const r=new ml;for(const a of s.sort((o,c)=>c.score-o.score).slice(0,3))if(r.set(i.position,a.center.clone().sub(i.position).normalize()),r.far=a.distance-.08,!r.intersectObject(t).some(({object:o})=>o.visible&&!o.material.transparent))return a}class cM{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const lM=new oi(-1,1,1,-1,0,1);class dM extends Qt{constructor(){super(),this.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Kt([0,2,0,0,2,0],2))}}const hM=new dM;class Bc{constructor(e){this._mesh=new bt(hM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,lM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const ta={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ve},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Xe},cameraProjectionMatrixInverse:{value:new Xe},cameraWorldMatrix:{value:new Xe},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new F(-1,-1,-1)},sceneBoxMax:{value:new F(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},na={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Lo={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function uM(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=fM(e),n=t.length,s=new Uint8Array(n*4);for(let a=0;a<n;++a){const o=t[a],c=2*Math.PI*o/n,l=new F(Math.cos(c),Math.sin(c),0).normalize();s[a*4]=(l.x*.5+.5)*255,s[a*4+1]=(l.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}const r=new Ci(s,e,e);return r.wrapS=vn,r.wrapT=vn,r.needsUpdate=!0,r}function fM(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let a=1;a<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=a++;r++,s--}return n}const ia={defines:{SAMPLES:16,SAMPLE_VECTORS:Sf(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ve},cameraProjectionMatrixInverse:{value:new Xe},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Sf(i,e,t){const n=pM(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const a=n[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<i-1?",":")"}`}return s}function pM(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,a=Math.pow(s/(i-1),t);n.push(new F(Math.cos(r),Math.sin(r),a))}return n}class mM{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const a=.5*(Math.sqrt(3)-1),o=(e+t)*a,c=Math.floor(e+o),l=Math.floor(t+o),d=(3-Math.sqrt(3))/6,h=(c+l)*d,u=c-h,f=l-h,b=e-u,v=t-f;let m,p;b>v?(m=1,p=0):(m=0,p=1);const y=b-m+d,M=v-p+d,g=b-1+2*d,x=v-1+2*d,S=c&255,w=l&255,_=this.perm[S+this.perm[w]]%12,T=this.perm[S+m+this.perm[w+p]]%12,R=this.perm[S+1+this.perm[w+1]]%12;let C=.5-b*b-v*v;C<0?n=0:(C*=C,n=C*C*this._dot(this.grad3[_],b,v));let I=.5-y*y-M*M;I<0?s=0:(I*=I,s=I*I*this._dot(this.grad3[T],y,M));let O=.5-g*g-x*x;return O<0?r=0:(O*=O,r=O*O*this._dot(this.grad3[R],g,x)),70*(n+s+r)}noise3d(e,t,n){let s,r,a,o;const l=(e+t+n)*.3333333333333333,d=Math.floor(e+l),h=Math.floor(t+l),u=Math.floor(n+l),f=1/6,b=(d+h+u)*f,v=d-b,m=h-b,p=u-b,y=e-v,M=t-m,g=n-p;let x,S,w,_,T,R;y>=M?M>=g?(x=1,S=0,w=0,_=1,T=1,R=0):y>=g?(x=1,S=0,w=0,_=1,T=0,R=1):(x=0,S=0,w=1,_=1,T=0,R=1):M<g?(x=0,S=0,w=1,_=0,T=1,R=1):y<g?(x=0,S=1,w=0,_=0,T=1,R=1):(x=0,S=1,w=0,_=1,T=1,R=0);const C=y-x+f,I=M-S+f,O=g-w+f,D=y-_+2*f,P=M-T+2*f,U=g-R+2*f,k=y-1+3*f,H=M-1+3*f,N=g-1+3*f,q=d&255,Y=h&255,le=u&255,se=this.perm[q+this.perm[Y+this.perm[le]]]%12,Ee=this.perm[q+x+this.perm[Y+S+this.perm[le+w]]]%12,oe=this.perm[q+_+this.perm[Y+T+this.perm[le+R]]]%12,he=this.perm[q+1+this.perm[Y+1+this.perm[le+1]]]%12;let W=.6-y*y-M*M-g*g;W<0?s=0:(W*=W,s=W*W*this._dot3(this.grad3[se],y,M,g));let J=.6-C*C-I*I-O*O;J<0?r=0:(J*=J,r=J*J*this._dot3(this.grad3[Ee],C,I,O));let ie=.6-D*D-P*P-U*U;ie<0?a=0:(ie*=ie,a=ie*ie*this._dot3(this.grad3[oe],D,P,U));let de=.6-k*k-H*H-N*N;return de<0?o=0:(de*=de,o=de*de*this._dot3(this.grad3[he],k,H,N)),32*(s+r+a+o)}noise4d(e,t,n,s){const r=this.grad4,a=this.simplex,o=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20;let d,h,u,f,b;const v=(e+t+n+s)*c,m=Math.floor(e+v),p=Math.floor(t+v),y=Math.floor(n+v),M=Math.floor(s+v),g=(m+p+y+M)*l,x=m-g,S=p-g,w=y-g,_=M-g,T=e-x,R=t-S,C=n-w,I=s-_,O=T>R?32:0,D=T>C?16:0,P=R>C?8:0,U=T>I?4:0,k=R>I?2:0,H=C>I?1:0,N=O+D+P+U+k+H,q=a[N][0]>=3?1:0,Y=a[N][1]>=3?1:0,le=a[N][2]>=3?1:0,se=a[N][3]>=3?1:0,Ee=a[N][0]>=2?1:0,oe=a[N][1]>=2?1:0,he=a[N][2]>=2?1:0,W=a[N][3]>=2?1:0,J=a[N][0]>=1?1:0,ie=a[N][1]>=1?1:0,de=a[N][2]>=1?1:0,ae=a[N][3]>=1?1:0,Se=T-q+l,$e=R-Y+l,Fe=C-le+l,Ke=I-se+l,we=T-Ee+2*l,We=R-oe+2*l,et=C-he+2*l,ht=I-W+2*l,ee=T-J+3*l,ye=R-ie+3*l,Re=C-de+3*l,B=I-ae+3*l,xt=T-1+4*l,ot=R-1+4*l,L=C-1+4*l,E=I-1+4*l,V=m&255,K=p&255,$=y&255,ce=M&255,pe=o[V+o[K+o[$+o[ce]]]]%32,Q=o[V+q+o[K+Y+o[$+le+o[ce+se]]]]%32,ne=o[V+Ee+o[K+oe+o[$+he+o[ce+W]]]]%32,me=o[V+J+o[K+ie+o[$+de+o[ce+ae]]]]%32,Oe=o[V+1+o[K+1+o[$+1+o[ce+1]]]]%32;let fe=.6-T*T-R*R-C*C-I*I;fe<0?d=0:(fe*=fe,d=fe*fe*this._dot4(r[pe],T,R,C,I));let ue=.6-Se*Se-$e*$e-Fe*Fe-Ke*Ke;ue<0?h=0:(ue*=ue,h=ue*ue*this._dot4(r[Q],Se,$e,Fe,Ke));let De=.6-we*we-We*We-et*et-ht*ht;De<0?u=0:(De*=De,u=De*De*this._dot4(r[ne],we,We,et,ht));let Be=.6-ee*ee-ye*ye-Re*Re-B*B;Be<0?f=0:(Be*=Be,f=Be*Be*this._dot4(r[me],ee,ye,Re,B));let Ye=.6-xt*xt-ot*ot-L*L-E*E;return Ye<0?b=0:(Ye*=Ye,b=Ye*Ye*this._dot4(r[Oe],xt,ot,L,E)),27*(d+h+u+f+b)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}class wn extends cM{constructor(e,t,n=512,s=512,r,a,o){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=uM(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Lt(this.width,this.height,{type:Yt,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new At({defines:Object.assign({},ta.defines),uniforms:Vi.clone(ta.uniforms),vertexShader:ta.vertexShader,fragmentShader:ta.fragmentShader,blending:Ot,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new mm,this.normalMaterial.blending=Ot,this.pdMaterial=new At({defines:Object.assign({},ia.defines),uniforms:Vi.clone(ia.uniforms),vertexShader:ia.vertexShader,fragmentShader:ia.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new At({defines:Object.assign({},na.defines),uniforms:Vi.clone(na.uniforms),vertexShader:na.vertexShader,fragmentShader:na.fragmentShader,blending:Ot}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new At({uniforms:Vi.clone(Ts.uniforms),vertexShader:Ts.vertexShader,fragmentShader:Ts.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Oo,blendDst:Mi,blendEquation:kn,blendSrcAlpha:Uo,blendDstAlpha:Mi,blendEquationAlpha:kn}),this.blendMaterial=new At({uniforms:Vi.clone(Lo.uniforms),vertexShader:Lo.vertexShader,fragmentShader:Lo.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ca,blendSrc:Oo,blendDst:Mi,blendEquation:kn,blendSrcAlpha:Uo,blendDstAlpha:Mi,blendEquationAlpha:kn}),this._fsQuad=new Bc(null),this._originalClearColor=new Pe,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new si,this.depthTexture.format=Si,this.depthTexture.type=Rs,this.normalRenderTarget=new Lt(this.width,this.height,{minFilter:Et,magFilter:Et,type:Yt,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Sf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case wn.OUTPUT.Off:break;case wn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Ot,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case wn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Ot,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case wn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Ot,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case wn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case wn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Ot,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case wn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Ot,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new mM,n=e*e*4,s=new Uint8Array(n);for(let a=0;a<e;a++)for(let o=0;o<e;o++){const c=a,l=o;s[(a*e+o)*4]=(t.noise(c,l)*.5+.5)*255,s[(a*e+o)*4+1]=(t.noise(c+e,l)*.5+.5)*255,s[(a*e+o)*4+2]=(t.noise(c,l+e)*.5+.5)*255,s[(a*e+o)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}const r=new Ci(s,e,e,rn,nn);return r.wrapS=vn,r.wrapT=vn,r.needsUpdate=!0,r}}wn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};function wf(i,e){return(mt.radToDeg(Math.atan2(i,-e))+360)%360}function zc(i,e,t){return{azimuth:wf(i,t),elevation:mt.radToDeg(Math.atan2(e,Math.hypot(i,t)))}}const Nh=zc(1.75,5.96,13.3),Gc={day:Nh,late:zc(-4.5,3.2,13.3),evening:Nh,plan:zc(5,12,6)};function Ef(i,e){const t=new ul(16772045);let n=12;e&&!e.home?(n=Math.hypot(e.width,e.depth,e.top-e.bottom)/2,t.target.position.set(e.x,(e.top+e.bottom)/2,e.z)):t.target.position.set(0,3.6,-8.45),t.castShadow=!0;const s=i?1536:2048;return t.shadow.mapSize.set(s,s),t.shadow.normalBias=.012,t.shadow.bias=-15e-5,t.shadow.radius=i?2:3,Object.assign(t.shadow.camera,{left:-n,right:n,top:n,bottom:-n,near:.2,far:2*n+11}),t.shadow.camera.updateProjectionMatrix(),t}function Tf(i,{azimuth:e,elevation:t}){const n=mt.degToRad(e),s=mt.degToRad(t),r=Math.sin(n),a=-Math.cos(n),o=Math.sin(s),c=Math.cos(s);i.position.set(r*c,o,a*c).multiplyScalar(i.shadow.camera.right+6).add(i.target.position),i.shadow.camera.up.set(-r*o,c,-a*o),i.updateMatrixWorld()}function gM(i,e,t,n){if(e==="height"){const r=Math.round(i.elevation-n*.8);return{...i,elevation:mt.clamp(r,i.elevation<0?-90:0,90)}}const s=Math.round(i.azimuth+t*1.5);return{...i,azimuth:mt.euclideanModulo(s,360)}}function bM(i,e,t){let n;for(const f of i)f.floor!==e||f.skylight||(!n||f.area>n.area)&&(n=f);if(!n)return Gc;const{center:s,inlet:r}=n,a=s.x-r.x,o=s.z-r.z,c=wf(a,o),d=(Math.abs(a)>Math.abs(o)?(s.z-t.z)*a:(t.x-s.x)*o)>0?29:-29,h={azimuth:(c+d+360)%360,elevation:28},u={azimuth:(c-d+360)%360,elevation:14};return{...Gc,day:h,evening:h,late:u}}function vM(i,e,t,n){const{near:s,far:r}=e.shadow.camera;i.uniforms.sunSample=t,i.uniforms.sunOrigin=n,i.uniforms.sunDepth={value:1/(r-s)};const a=Qe.shadowmap_pars_fragment.replace("float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;",`float phi = interleavedGradientNoise( gl_FragCoord.xy + sunOrigin ) * PI2 + sunSample * 2.39996;
    if (sunSample > 0.) {
      vec2 stepUV = vec2(cos(phi), sin(phi)) * texelSize;
      float nearLit = texture(shadowMap, shadowCoord.xyz + vec3(stepUV, -.18 * sunDepth));
      float farLit = texture(shadowMap, shadowCoord.xyz - vec3(2. * stepUV, 1.25 * sunDepth));
      radius *= .48 + .64 * (1. - nearLit) + .92 * (1. - farLit);
    }`);i.fragmentShader=i.fragmentShader.replace("#include <shadowmap_pars_fragment>",`uniform float sunSample, sunDepth; uniform vec2 sunOrigin;
`+a)}function xM(i,e,{fixed:t,fixtures:n,nav:s,walls:r,reduced:a},o,c,l){const d=s.floors.filter(oe=>oe.id!=="exterior"),h=d.length>0&&d.length<s.floors.length,u=vl(h?{...s,floors:d}:s);h&&(u.width+=4,u.depth+=4,u.bottom=Math.min(...s.floors.map(oe=>oe.elevation)),u.top+=1);const f=s.teleports.find(oe=>oe.id===s.defaultTeleport),b=d.reduce((oe,he)=>!oe||he.elevation>oe.elevation?he:oe,null),v=[],m=[],p=ky(n,t);t.traverse(oe=>{if(!oe.isMesh)return;const he=oe.material;/^(Warm luminaire lens|Bathroom diffuse LED)$/.test(he.name)&&m.push({material:he,intensity:he.emissiveIntensity});const W=/skylight.*glass/i.test(oe.name);if(!/glazing/i.test(oe.name)&&!W)return;const J=new Gt().setFromObject(oe),ie=J.getCenter(new F),de=J.getSize(new F),ae=de.x>de.z,Se=ie.clone();W?ie.y+=.35:ae?ie.z+=ie.z<(u.home?-8:u.z)?-1:1:ie.x+=Math.sign(ie.x-u.x);const $e=Math.min(5,Math.max(.15,(W?de.z:de.y)*(W?de.x:de.x+de.z)));Se.x+=(Se.x-ie.x)*.24,Se.z+=(Se.z-ie.z)*.24,ie.y+=Math.max(.26,de.y*.21),v.push({mesh:oe,floor:oe.userData.floorId==="roof"?b==null?void 0:b.id:oe.userData.floorId,center:ie,inlet:Se,area:$e,skylight:W,power:Math.min(18,4.5+de.y*(de.x+de.z)*3.8)})});const y=f.floor==="exterior"?s.teleports.find(oe=>{var he;return oe.floor===((he=d[0])==null?void 0:he.id)})??f:f,M=u.home?Gc:bM(v,y.floor,u),g=nM(u,d,r,v,p,t,c),x={value:0},S={value:new Ve};let w=!l;const _=rM(i,e,t,o,a),T={value:0};function R(oe,he){if(!oe.isMeshStandardMaterial)return;const W=Zy(oe,T);if(!W&&(he&&!he.userData.instance&&_.install(he)||oe.transparent))return;const J=t_(oe,he);oe.onBeforeCompile=ie=>{J==null||J(ie),g==null||g.apply(ie),vM(ie,U,x,S),By(ie,I,O),W==null||W(ie),!oe.transparent&&(ie.fragmentShader=ie.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
        if (sunSample > 0.) gl_FragColor.a += luminance(reflectedLight.indirectDiffuse);`))}}t.traverse(oe=>{oe.isMesh&&R(oe.material,oe)});const C=Array.from({length:5},()=>new hl(15266047,0,6,2)),I=new Float32Array(C.length),O=p.length&&l?Oy(i,e,o,C.length):null,D=new ll,P=Qy(),U=Ef(o,u);a&&U.shadow.mapSize.set(768,768),e.add(U,U.target,D,P,...C);const k={day:{fill:.43,sun:5.15,tint:16773081,ambient:1},late:{fill:.4,sun:4.9,tint:16757610,ambient:.64},evening:{fill:.24,sun:.43,tint:10074879,ambient:.39},plan:{sky:new Pe(15133156),fill:1.12,sun:2.15,tint:16772045,ambient:1}};let H,N,q;const Y=new F(1/0,1/0,1/0);function le(oe,he,W,J="day",ie,de=0){var ht;x.value=de,de<2&&_.reset(J);const ae=he?k.plan:k[J],Se=he?M.plan:ie??M[J];Se!==q&&(_.invalidate(),Tf(U,Se),i.shadowMap.needsUpdate=!0,q=Se),e.background=he?ae.sky:null,P.visible=!he,he||P.update(U,J);const $e=!he&&oe!=="exterior",Fe=!!g&&$e,Ke=he?"layout":oe+J,we=!he&&J==="evening",We=Ke!==H;if(We){_.invalidate(),H=Ke,T.value=we?1:0;const ee=$e&&J==="day";if(g){g.evening(we&&Fe),g.shade.value=Fe?.96:0;const B=we?p.length?.72:0:ae.ambient*(ee?1.72:1.35);g.tint.setHex(we?16763542:J==="late"?16763800:14544127).multiplyScalar(Fe?B:0)}N=(we?p:v).filter(B=>B.floor===oe);const ye=Fe&&N.length===1&&!we;D.color.setHex(ee?15594495:13821695),D.groundColor.setHex(ee?16773603:16768710),D.intensity=ae.fill*(ye?1.1:Fe?.87:1)+(_.enabled?0:.2*ae.ambient),U.intensity=ae.sun*(h&&!he?1.25:1),ee&&(D.intensity+=.54,U.intensity*=1.5),U.color.setHex(ae.tint);const Re=ye?.59:Fe||h?.45:.64;e.environmentIntensity=_.enabled?Re*ae.ambient:0,i.toneMappingExposure=ee?1.16:Fe?1.1:1.02;for(const{material:B,intensity:xt}of m)B.emissiveIntensity=xt*(we?1:.065)}if(de&&(w=!0),w&&(g==null||g.bounce(Fe&&!we?U:null)),!We&&(he||W&&Y.equals(W.position)))return;if(!he){W?Y.copy(W.position):Y.fromArray(f.position);for(const ee of N)ee.distance=ee.center.distanceTo(Y);N.sort((ee,ye)=>ee.distance-ye.distance)}O==null||O.select(we?N:[]);const et=((ht=N[C.length])==null?void 0:ht.distance)??1/0;C.forEach((ee,ye)=>{const Re=N[ye];Re&&ee.position.copy(Re.center),I[ye]=we?(Re==null?void 0:Re.beam)??0:0,ee.color.setHex(we?(Re==null?void 0:Re.tint)??16762519:J==="late"&&!he?16766635:15069695),ee.distance=we?Mr:Fe?9:7;const B=we?4.3*((Re==null?void 0:Re.strength)??1):((Re==null?void 0:Re.power)??0)*ae.ambient*(Fe?.42:1);ee.intensity=he||!Re?0:B*Math.min(1,(et-Re.distance)/1.1),ee.updateMatrixWorld()})}function se(){_.invalidate(),O==null||O.invalidate()}function Ee(){g==null||g.invalidate(),se()}return{update:le,photoSample(oe,he){x.value=oe,he?S.value.copy(he):S.value.set(0,0)},release(){O==null||O.invalidate(),_.release()},restore(){_.restore(),i.shadowMap.needsUpdate=!0},reflect(oe,he,W,J){W==="evening"&&(O==null||O.capture()),_.capture(oe,he,W,J)},invalidateReflection:se,defaults:M,illuminate:R,invalidate:Ee,sun:U,get sources(){return N}}}const _M=`
  uniform highp sampler2D contact;
  #ifdef PHOTO_TILE
    uniform highp sampler2D fullDepth;
    uniform vec4 region;
    uniform vec2 origin;
  #endif
  uniform bool moving;
  uniform mat4 unproject;
  uniform mat4 projection;
  vec3 viewPosition(vec2 uv) {
    #ifdef PHOTO_TILE
      // Broad occlusion taps can reach well beyond the gutter. Sample the
      // full view at that distance on every tile, including at its centre.
      vec2 delta = abs(uv - vUv) * vec2(textureSize(contact, 0));
      float depth = max(delta.x, delta.y) > 16.
        ? texture2D(fullDepth, region.xy + uv * region.zw).x : texture2D(contact, uv).x;
    #else
      float depth = texture2D(contact, uv).x;
    #endif
    vec4 p = unproject * vec4(uv * 2. - 1., depth * 2. - 1., 1.);
    return p.xyz / p.w;
  }
  float visibility() {
    vec3 p = viewPosition(vUv);
    vec3 normal = normalize(cross(dFdx(p), dFdy(p)));
    if (p.z < -45.) return 1.;
    float w = projection[2][3] * p.z + projection[3][3];
    vec2 scale = .5 * vec2(projection[0][0], projection[1][1]) / w;
    float sum = 0.;
    // Interleave the spiral across pixels so a thin object cannot project
    // twelve copies of its silhouette on the wall behind it.
    vec2 pixel = gl_FragCoord.xy;
    #ifdef PHOTO_TILE
      pixel += origin;
    #endif
    float noise = fract(52.982 * fract(dot(pixel, vec2(.06711056, .00583715))));
    float angle = 6.2831853 * noise + sampleIndex * 2.39996;
    vec2 direction = vec2(cos(angle), sin(angle));
    const mat2 turn = mat2(-.737369, .67549, -.67549, -.737369);
    int count = moving ? 6 : 12;
    for (int i=0; i<count; ++i) {
      float t = (float(i) + .5) / float(count);
      float radius = .012 + .46 * t * t;
      vec3 d = viewPosition(vUv + scale * radius * direction) - p;
      direction = turn * direction;
      float distance = max(.0001, length(d));
      float horizon = max(0., dot(normal, d) / distance - .065);
      sum += horizon * (1. - smoothstep(.1, .62, distance));
    }
    return 1. - min(.69, sum * (2.55 / float(count)));
  }
  // A small contrast-adaptive filter softens jagged silhouettes without
  // allocating multisampled colour and depth buffers on touch devices.
  vec3 smoothEdges(vec3 color) {
    vec2 pixel = 1. / vec2(textureSize(colorMap, 0));
    vec3 n = texture2D(colorMap, vUv + vec2(0., pixel.y)).rgb;
    vec3 s = texture2D(colorMap, vUv - vec2(0., pixel.y)).rgb;
    vec3 e = texture2D(colorMap, vUv + vec2(pixel.x, 0.)).rgb;
    vec3 w = texture2D(colorMap, vUv - vec2(pixel.x, 0.)).rgb;
    vec3 avg = .25 * (n + s + e + w);
    vec3 edge = abs(color - avg) / (.1 + color + avg);
    return mix(color, avg, .49 * smoothstep(.085, .34, max(edge.r, max(edge.g, edge.b))));
  }
`;function Af(i,e,t,n){const s=i.getContext(),r=!!n||matchMedia("(pointer:coarse)").matches;if(!i.extensions.has("EXT_color_buffer_float")&&!(r&&i.extensions.has("EXT_color_buffer_half_float")))return null;const a=r?[]:s.getInternalformatParameter(s.RENDERBUFFER,s.RGBA16F,s.SAMPLES);if(!r&&!a.length)return null;const o=new Lt(1,1,{type:Yt,depthTexture:new si(1,1),samples:r?0:Math.min(4,a[0])});i.setRenderTarget(o);const c=s.checkFramebufferStatus(s.FRAMEBUFFER)===s.FRAMEBUFFER_COMPLETE;if(i.setRenderTarget(null),!c)return o.dispose(),null;const l=r?null:new wn(e,t,1,1,void 0,{samples:12,radius:.4,thickness:.5,scale:1.55},{samples:10,radius:4});l==null||l.setGBuffer(o.depthTexture),l&&(l.output=wn.OUTPUT.Off);const d={...n&&{region:{value:n.region},origin:{value:n.origin},fullDepth:{value:n.depth}},moving:{value:!1},sampleIndex:{value:0},stroke:{value:0},ink:{value:new Pe},colorMap:{value:o.texture},contact:{value:l?l.pdRenderTarget.texture:o.depthTexture},unproject:{value:t.projectionMatrixInverse},projection:{value:t.projectionMatrix}},h=new Lt(1,1,{type:Yt,depthBuffer:!1}),u=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    if (stroke > 0.) gl_FragColor.rgb = highlight(gl_FragColor.rgb, gl_FragColor.a);
    gl_FragColor.a = 1.;`,f=new Bc(new At({depthWrite:!1,depthTest:!1,uniforms:{...d,colorMap:{value:h.texture}},vertexShader:Ts.vertexShader,fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D colorMap;
        ${kc}
        void main() {
          gl_FragColor = texture2D(colorMap, vUv);
          ${u}
        }`})),b=new Bc(new At({defines:n?{PHOTO_TILE:1}:{},depthWrite:!1,depthTest:!1,uniforms:d,blendSrc:eu,blendDst:tu,vertexShader:Ts.vertexShader,fragmentShader:`
      varying vec2 vUv;
      uniform sampler2D colorMap;
      uniform float sampleIndex;
      ${kc}
      ${r?_M:`
        uniform sampler2D contact;
        float visibility() { return mix(1., texture2D(contact, vUv).r, .94); }
      `}
      void main() {
        gl_FragColor = texture2D(colorMap, vUv);
        ${r?"if (sampleIndex == 0.) gl_FragColor.rgb = smoothEdges(gl_FragColor.rgb);":""}
        float ao = visibility();
        gl_FragColor.rgb *= ao;
        if (sampleIndex > 0.) {
          if (stroke > 0.) gl_FragColor.a = min(gl_FragColor.a, 1.);
          else gl_FragColor.a = max(0., gl_FragColor.a - 1.) * ao;
          return;
        }
        ${u}
      }`})),v=new Ve,m=t.projectionMatrixInverse.clone();function p(y,M,g,x,S=!1){d.sampleIndex.value=x,d.moving.value=g,d.stroke.value=M.visible?i.getPixelRatio()*1.65:0,d.ink.value=M.ink,n?v.copy(n.size):i.getDrawingBufferSize(v),(v.x!==o.width||v.y!==o.height)&&(o.setSize(v.x,v.y),l==null||l.setSize(Math.round(v.x*.65),Math.round(v.y*.65)),l==null||l.setGBuffer(o.depthTexture)),d.unproject.value=y.projectionMatrixInverse,d.projection.value=y.projectionMatrix,l&&y!==l.camera&&(l.camera=y,l.gtaoMaterial.defines.PERSPECTIVE_CAMERA=y.isPerspectiveCamera?1:0,l.gtaoMaterial.needsUpdate=!0);function w(){const _=S&&x===yi;_&&m.copy(y.projectionMatrixInverse);const T=_&&M.visible;i.setRenderTarget(o),T&&(M.visible=!1);try{i.render(e,y)}finally{T&&(M.visible=!0)}l==null||l.render(i,null,o),i.setRenderTarget(x?h:null);const R=i.autoClear;try{i.autoClear=x<=1,b.material.blending=x>1?Ca:Ot,b.material.blendSrcAlpha=T?Mi:null,b.material.blendDstAlpha=T?pa:null,b.material.blendAlpha=x?1/x:1,b.render(i)}finally{i.autoClear=R,i.setRenderTarget(null)}x&&!n&&f.render(i)}if(!x)return w();h.setSize(v.x,v.y),jy(y,x,v,w)}return p.frame=()=>({base:h.texture,depth:o.depthTexture,inverse:m,raster:o.texture,stroke:d.stroke.value,ink:d.ink.value}),p.release=()=>{o.dispose(),h.dispose(),l==null||l.dispose(),b.material.dispose(),f.material.dispose()},p.prepare=()=>i.setRenderTarget(o),p}var Vc=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var y=new Uint8Array(p.length),M=0;M<p.length;++M){var g=p.charCodeAt(M);y[M]=g>96?g-97:g>64?g-39:g+4}for(var x=0,M=0;M<p.length;++M)y[x++]=y[M]<60?n[y[M]]:(y[M]-60)*64+y[++M];return y.buffer.slice(0,x)}function c(p,y,M,g,x,S,w){var _=p.exports.sbrk,T=g+3&-4,R=_(T*x),C=_(S.length),I=new Uint8Array(p.exports.memory.buffer);I.set(S,C);var O=y(R,g,x,C,S.length);if(O==0&&w&&w(R,T,x),M.set(I.subarray(R,R+g*x)),_(R-_(0)),O!=0)throw new Error("Malformed buffer data: "+O)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},d={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],u=0;function f(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(M){var g=M.data;y.pending-=g.count,y.requests[g.id][g.action](g.value),delete y.requests[g.id]},y}function b(p){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),M=new Blob([y],{type:"text/javascript"}),g=URL.createObjectURL(M),x=h.length;x<p;++x)h[x]=f(g);for(var x=p;x<h.length;++x)h[x].object.postMessage({});h.length=p,URL.revokeObjectURL(g)}function v(p,y,M,g,x){for(var S=h[0],w=1;w<h.length;++w)h[w].pending<S.pending&&(S=h[w]);return new Promise(function(_,T){var R=new Uint8Array(M),C=++u;S.pending+=p,S.requests[C]={resolve:_,reject:T},S.object.postMessage({id:C,count:p,size:y,source:R,mode:g,filter:x},[R.buffer])})}function m(p){var y=p.data;self.ready.then(function(M){if(!y.id)return self.close();try{var g=new Uint8Array(y.count*y.size);c(M,M.exports[y.mode],g,y.count,y.size,y.source,M.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:g},[g.buffer])}catch(x){self.postMessage({id:y.id,count:y.count,action:"reject",value:x})}})}return{ready:a,supported:!0,useWorkers:function(p){b(p)},decodeVertexBuffer:function(p,y,M,g,x){c(r,r.exports.meshopt_decodeVertexBuffer,p,y,M,g,r.exports[l[x]])},decodeIndexBuffer:function(p,y,M,g){c(r,r.exports.meshopt_decodeIndexBuffer,p,y,M,g)},decodeIndexSequence:function(p,y,M,g){c(r,r.exports.meshopt_decodeIndexSequence,p,y,M,g)},decodeGltfBuffer:function(p,y,M,g,x,S){c(r,r.exports[d[x]],p,y,M,g,r.exports[l[S]])},decodeGltfBufferAsync:function(p,y,M,g,x){return h.length>0?v(p,y,M,d[g],l[x]):a.then(function(){var S=new Uint8Array(p*y);return c(r,r.exports[d[g]],S,p,y,M,r.exports[l[x]]),S})}}})();function Fh(i){const e=i.map(([n])=>n),t=i.map(([,n])=>n);return{left:Math.min(...e),right:Math.max(...e),back:Math.min(...t),front:Math.max(...t)}}function Uh(i,e){const t=[];return i.traverse(n=>{if(!n.isMesh)return;n.geometry.boundingBox||n.geometry.computeBoundingBox();const s=n.geometry.boundingBox.clone().applyMatrix4(n.matrixWorld);n.intersectsFrustum=r=>r.intersectsBox(s),t.push({mesh:n,box:s,matrix:e?n.matrixWorld.clone():null})}),t}function yM(i){var s;const e=[],t=(r,a)=>Math.abs(r-a)<1e-5,n=Array.from({length:4},()=>new F);for(const{mesh:r}of i){const{material:a,geometry:o,matrixWorld:c}=r;if(!a.userData.wallId||a.transparent||a.alphaTest||a.side!==tn)continue;const l=(s=o.index)==null?void 0:s.array;if(l)for(let d=0;d+5<l.length;d+=6){if(l[d]!==l[d+3]||l[d+2]!==l[d+4])continue;for(let y=0;y<4;y++){const M=l[d+(y===3?5:y)];n[y].fromBufferAttribute(o.attributes.position,M).applyMatrix4(c)}let[h,u,f,b]=n;if(t(h.y,u.y)&&([u,b]=[b,u]),!t(h.x,u.x)||!t(h.z,u.z)||!t(f.x,b.x)||!t(f.z,b.z)||!t(u.y,f.y)||!t(h.y,b.y))continue;const v=t(h.z,f.z);if(!v&&!t(h.x,f.x))continue;const m=v?h.x:h.z,p=v?f.x:f.z;Math.abs(m-p)<1.2||Math.abs(h.y-f.y)<2||e.push({alongX:v,plane:v?h.z:h.x,left:Math.min(m,p)+.04,right:Math.max(m,p)-.04,bottom:Math.min(h.y,f.y)+.04,top:Math.max(h.y,f.y)-.04})}}return e}function MM(i,e,{min:t,max:n}){for(const s of i){const{alongX:r,plane:a}=s,o=r?e.z:e.x,c=r?t.z:t.x,l=r?n.z:n.x;if(o<a?c<=a+.02:l>=a-.02)continue;const d=(a-o)/(c-o),h=(a-o)/(l-o),u=Math.max(d,h);if(e.y+u*(t.y-e.y)<=s.bottom||e.y+u*(n.y-e.y)>=s.top)continue;const f=r?e.x:e.z,b=(r?t.x:t.z)-f,v=(r?n.x:n.z)-f;if(f+Math.min(b*d,b*h)>s.left&&f+Math.max(v*d,v*h)<s.right)return!0}return!1}var Ra,Rf;class Oh{constructor(e,t){Vl(this,Ra);var s;const n=e.floors.find(r=>r.id==="main");n&&((s=e.stairs)!=null&&s.footprint)&&(this.height=n.elevation-.104,this.polygon=n.polygon,this.edges=n.polygon.map((r,a,o)=>Fh([r,o[(a+1)%o.length]])),this.edges.push(Fh(e.stairs.footprint))),this.fixed=Uh(t,!1),this.entries=this.fixed,this.walls=yM(this.fixed),this.eye=new F}sync(e){this.entries=this.fixed.concat(Uh(e,!0)),this.bypass=void 0}update(e,t){const n=t||this.height!==void 0&&Math.abs(e.y-this.height)<.15,s=n!==this.bypass||!this.eye.equals(e);this.bypass=n,this.eye.copy(e),s&&(this.active=this.walls.filter(r=>e.y>r.bottom&&e.y<r.top&&Math.abs((r.alongX?e.z:e.x)-r.plane)>.35));for(const{mesh:r,box:a,matrix:o}of this.entries){if(o&&!o.equals(r.matrixWorld))o.copy(r.matrixWorld),a.copy(r.geometry.boundingBox).applyMatrix4(o);else if(!s)continue;r.layers.set(!n&&(Hl(this,Ra,Rf).call(this,a)||MM(this.active,e,a))?1:0)}}}Ra=new WeakSet,Rf=function({min:e,max:t}){const{x:n,y:s,z:r}=this.eye,a=this.height;if(a===void 0||(s>a?t.y>=a:e.y<=a))return!1;const o=(a-s)/(e.y-s),c=(a-s)/(t.y-s),l=.06,d=n+Math.min(o*(e.x-n),c*(e.x-n))-l,h=n+Math.max(o*(t.x-n),c*(t.x-n))+l,u=r+Math.min(o*(e.z-r),c*(e.z-r))-l,f=r+Math.max(o*(t.z-r),c*(t.z-r))+l;for(const b of this.edges)if(h>=b.left&&d<=b.right&&f>=b.back&&u<=b.front)return!1;return Ei(d,u,this.polygon)};function SM(i){i.updateMatrixWorld(!0);const e=[],t=new F,n=new F,s=new F;if(i.traverse(r=>{if(!r.isMesh||!(r.userData.walkthroughGround||r.parent.userData.walkthroughGround))return;const{index:a,attributes:{position:o}}=r.geometry,c=r.matrixWorld.determinant()<0,l=(d,h)=>d.fromBufferAttribute(o,a?a.getX(h):h).applyMatrix4(r.matrixWorld);for(let d=0;d<((a==null?void 0:a.count)??o.count);d+=3){l(t,d),l(n,d+1),l(s,d+2);const h=n.x-t.x,u=n.z-t.z,f=s.x-t.x,b=s.z-t.z,v=h*b-u*f;if((c?-v:v)>=-1e-9)continue;const m=n.y-t.y,p=s.y-t.y;Math.hypot(m*b-p*u,p*h-m*f)>Math.abs(v)||e.push(Math.min(t.x,n.x,s.x),Math.max(t.x,n.x,s.x),Math.min(t.z,n.z,s.z),Math.max(t.z,n.z,s.z),t.x,t.z,b/v,-f/v,-u/v,h/v,t.y,m,p)}}),!e.length)throw Error("Missing model ground");return new Float32Array(e)}function wM(i,e,t,n,s){let r=-1/0;for(let a=0;a<i.length;a+=13){if(e<i[a]||e>i[a+1]||t<i[a+2]||t>i[a+3])continue;const o=e-i[a+4],c=t-i[a+5],l=o*i[a+6]+c*i[a+7],d=o*i[a+8]+c*i[a+9];if(l<-1e-5||d<-1e-5||l+d>1.00001)continue;const h=i[a+10]+l*i[a+11]+d*i[a+12];h>=n&&h<=s&&h>r&&(r=h)}return r}async function EM(i,e){const t=SM(i);let n=wM.bind(null,t),s="JS";if(e)try{const{instance:{exports:{memory:a,sample:o}}}=await WebAssembly.instantiate(e);a.grow(Math.max(0,Math.ceil(t.byteLength/65536)-1)),new Float32Array(a.buffer).set(t),n=o.bind(null,t.byteLength),s="WASM"}catch(a){console.warn("Using JS ground queries",a)}function r(a,o,c,l=.3){const d=c-l,h=c+l;let u=n(a,o,d,h);if(!Number.isFinite(u))for(const[f,b]of[[.018,0],[-.018,0],[0,.018],[0,-.018]])u=Math.max(u,n(a+f,o+b,d,h));return u}return{height:r,engine:s,triangles:t.length/13}}const kh=["living_sofa","dining_chair_1","living_coffee_table","counter_chair_1","office_desk","living_floor_lamp","primary_bed","dining_table","family_rug","kitchen_refrigerator"],TM={living_sofa:"Living room sofa",living_coffee_table:"Coffee table",living_floor_lamp:"Floor lamp",living_side_table:"Side table",living_rust_pillow:"Pleated pillow",family_sofa:"Family room sofa",family_console:"TV console",kitchen_refrigerator:"Refrigerator",laundry_washer:"Washer & dryer",laundry_dryer:"Dryer",hall_soap:"Hall soap dispenser",lower_soap:"Lower soap dispenser"};function Io(i){return(i.toLowerCase().normalize("NFD").replace(new RegExp("\\p{Diacritic}","gu"),"").match(/[a-z0-9]+/g)??[]).map(t=>t.replace(/shelves$/,"shelf").replace(/ches$/,"ch").replace(/(.)s$/,"$1"))}const AM={sofa:"couch settee",counter:"kitchen bar barstool stool",throw:"pillow cushion",pot:"planter plant",side:"end",chair:"seat",rug:"carpet",pillow:"cushion",nightstand:"night stand bedside table",bookcase:"bookshelf shelf shelving",lamp:"light lighting",refrigerator:"fridge",washer:"washing machine",tv:"television",console:"media stand",monitor:"display screen",computer:"pc desktop",curtain:"drape",ottoman:"footstool pouf",primary:"master"};function dr(i){return TM[i]??lf(i).replace(/^Counter chair/,"Counter stool").replace(/^Living throw/,"Throw pillow").replace(/^Family books/,"Book set")}function RM(i){const e=i.map(t=>{const n=dr(t.id),s=Io([t.id,n,t.model,t.category].join(" "));(s.includes("living")||s.includes("family"))&&s.push("room");const r=s.concat(Io(s.map(c=>AM[c]).join(" ")));t.id==="office_chair"&&r.push("desk","task","computer","gaming"),t.id==="office_desk"&&r.push("standing","workstation");const a=kh.indexOf(t.id),o=a>=0?a:kh.length+ +!!t.support;return{item:t,name:n,terms:r,keys:s,rank:o}});return e.sort((t,n)=>t.rank-n.rank||t.name.localeCompare(n.name)),(t,n="all")=>{const s=Io(t),r=e.filter(({item:c})=>n==="all"||c.category===n),a=r.filter(({keys:c})=>s.every(l=>c.includes(l)));if(a.length)return a;const o=r.filter(({terms:c})=>s.every(l=>c.includes(l)));return o.length?o:r.filter(({terms:c})=>s.every(l=>c.some(d=>d.includes(l))))}}const CM=Vc.supported&&Vc.ready.then(()=>!0,()=>!1);async function PM(i,e,t){var u;const n=!!((u=e.groups)!=null&&u.length),s={fixed:0,furniture:0};let r=0,a;const o=async f=>{const b=new Ju;let v=f+".glb";if(f==="fixed"&&await CM){b.setMeshoptDecoder(Vc);const y=new URLSearchParams(location.search).get("room"),M=n&&(!y||y===e.nav.defaultTeleport);e.snapshot?M&&e.files.includes("entry.glb.gz")&&(v="entry.glb"):b.setRequestHeader({"X-Studio-Meshopt":M?"entry":"1"})}const m=y=>{if(!y.total)return;s[f]=Math.min(1,y.loaded/y.total);const M=Math.floor(n?76*s.fixed:40*s.fixed+36*s.furniture);M!==r&&(r=M,i(3+M,M===76?"Unpacking materials…":"Opening "+e.projectName+" · "+(3+M)+"%"))};let p;if(e.snapshot){const y=await new cl().setResponseType("arraybuffer").loadAsync(t+v+".gz",m);p=await b.parseAsync(await ef(y),t)}else p=await b.loadAsync(t+v,m);return f==="fixed"&&p.scene.userData.studioDetail&&(a={...p.scene.userData.studioDetail,parser:p.parser},delete p.scene.userData.studioDetail),p.scene},c=fetch(e.snapshot?"./ground.wasm":"/ground.wasm").then(f=>f.arrayBuffer()).catch(()=>null),[{fixed:l,ground:d},h]=await Promise.all([o("fixed").then(async f=>({fixed:f,ground:await EM(f,await c)})),n?null:o("furniture")]);return{...e,ground:d,fixed:l,furniture:h,detail:a,root:t}}const No=new WeakMap;function fa(i){if(!i)return new Pe(1,1,1);if(i.userData.studioMean)return new Pe().setScalar(i.userData.studioMean);if(No.has(i))return No.get(i);const e=document.createElement("canvas");e.width=e.height=12;const t=e.getContext("2d");t.drawImage(i.image,0,0,12,12);const n=t.getImageData(0,0,12,12).data,s=[0,0,0];for(let a=0;a<n.length;a+=4)for(let o=0;o<3;o++)s[o]+=n[a+o];const r=new Pe(...s.map(a=>Math.max(.04,a/36720))).convertSRGBToLinear();return No.set(i,r),r}function Cf(i,e,t){var a;const{material:n}=i,s=s_(i,t)||n.tint!==e;n.tint=e,n.base||(n.base=n.color.clone());const r=e??((a=Ls[t==null?void 0:t.material])==null?void 0:a.color);if(!r)n.color.copy(n.base);else{const{r:o,g:c,b:l}=n.mean??(n.mean=fa(n.map));n.color.set(r).multiply(new Pe(1/o,1/c,1/l))}return s}function sa(i,e){var n;const t=i.userData.finish;return Cf(i,e.colors[t],(n=e.finishes)==null?void 0:n[t])}class Bh{static rendererFor(e,t=!1){return new Xx({canvas:e,antialias:!t&&!matchMedia("(pointer:coarse)").matches,powerPreference:t?"low-power":"high-performance"})}constructor(e,t){var r;this.canvas=e,this.data=t,this.catalog=new Map(t.items.map(a=>[a.id,a])),this.walls=V_(t),this.renderer=t.renderer;const n=this.renderer;n.toneMapping=Xc,n.toneMappingExposure=1.02,n.shadowMap.enabled=!0,n.shadowMap.type=sr,n.shadowMap.autoUpdate=!1,this.scene=new La,this.eye=new Xt(63,1,.035,86),this.eye.rotation.order="YXZ",this.plan=new oi(-1,1,1,-1,.1,70),this.frame=vl(t.nav),this.floor=t.nav.teleports.find(a=>a.id===t.nav.defaultTeleport).floor,this.center=new F(this.frame.x,this.elevation,this.frame.z),this.zoom=1,this.tilt=!1,this.ray=new ml,this.fixed=t.fixed,this.furniture=new gn,this.scene.add(this.fixed,this.furniture),this.nodes=new Map,this.templates=new Map,this.finishes=new Map,this.parts=[],this.frames=0,this.sample=0,this.registerFixed(this.fixed,(r=t.detail)==null?void 0:r.slots),t.furniture&&this.attachFurniture(t.furniture),this.shade=t.reduced?null:Af(n,this.scene,this.eye),this.selection=new Vy(!!this.shade),this.scene.add(this.selection);const s=matchMedia("(pointer:coarse)").matches||!this.shade;this.light=xM(n,this.scene,t,s,fa,!!this.shade),this.shade?this.trace=Xy(this,s,fa):this.traceIssue=t.reduced?"Studio restarted with lighter graphics after a GPU reset. Path tracing is off for this visit.":"This browser couldn’t create the floating-point buffers needed for path tracing.",this.contacts=Yy(this.scene,t.nav.floors,s),n.info.autoReset=!1,this.scene.updateMatrixWorld(!0),this.scene.matrixWorldAutoUpdate=!1,this.occlusion=new Oh(t.nav,this.fixed)}registerFixed(e,t){this.traverseMeshes(e,(n,s)=>{var l,d;const r=n.userData.houseCollection||n.userData.floorId||n.userData.browserCeiling?n.userData:n.parent.userData,a=n.material,o=a.userData.paintId??"fixed:"+((t==null?void 0:t[s])??s);n.userData.finish=o,n.material=a.clone(),(d=(l=this.light)==null?void 0:l.illuminate)==null||d.call(l,n.material,n),this.finishes.has(o)||this.finishes.set(o,[]),this.finishes.get(o).push(n),this.design&&sa(n,this.design);const c=r.browserCeiling||r.floorId==="roof";this.parts.push({mesh:n,floor:r.floorId,ceiling:c})})}attachDetails(e){var t,n,s;(t=this.trace)==null||t.invalidate(),this.registerFixed(e,this.data.detail.lateSlots),this.fixed.add(e),(s=(n=this.light).invalidate)==null||s.call(n),e.updateMatrixWorld(!0),this.occlusion=new Oh(this.data.nav,this.fixed),this.occlusion.sync(this.furniture),this.visibility(),this.data.detail=null}prepare(){var e,t;if(!((e=this.data)!=null&&e.reduced)){this.selection.setMeshes([this.parts[0].mesh]);try{(t=this.shade)==null||t.prepare(),this.renderer.compile(this.scene,this.eye)}finally{this.renderer.setRenderTarget(null),this.selection.setMeshes([])}this.furniture.children.some(n=>n.model)&&(this.renderer.shadowMap.needsUpdate=!0)}}traverseMeshes(e,t){let n=0;e.traverse(s=>{var a;if(!s.isMesh)return;const r=s.material;if(s.castShadow=!r.transparent,s.receiveShadow=!0,r.transparent&&(r.depthWrite=!1,r.forceSinglePass=!0),!((a=this.data)!=null&&a.reduced)){for(const o of["map","normalMap","roughnessMap"])r[o]&&(r[o].anisotropy=4);r_(s)}t(s,n++)})}mount(e,t){const n=this.templates.get(t.source);if(!n||e.model)return;const s=n.clone();s.position.setScalar(0),s.rotation.y=0,delete s.userData.itemId,s.traverse(r=>{var a,o;r.isMesh&&(r.material=r.material.clone(),r.userData.instance=t.id,(o=(a=this.light)==null?void 0:a.illuminate)==null||o.call(a,r.material,r),sa(r,t))}),e.add(s),e.model=s}unmount(e){e.model&&(e.model.removeFromParent(),e.model.traverse(t=>{t.isMesh&&t.material.dispose()}),e.model=null)}attachFurniture(e,t){var s;const n=new Map;if(e.traverse(r=>{const a=r.userData.itemId;if(a){if(!this.catalog.has(a)||n.has(a)||this.templates.has(a))throw Error("Unexpected furniture source: "+a);n.set(a,r)}}),t&&(n.size!==t.length||t.some(r=>!n.has(r))))throw Error("Incomplete furniture group");for(const r of n.values())r.removeFromParent();for(const[r,a]of n)this.traverseMeshes(a,(o,c)=>{o.userData.finish="part:"+c}),this.templates.set(r,a);if(this.design){for(const r of this.design.pieces){if(!n.has(r.source))continue;const a=this.nodes.get(r.id);this.mount(a,r),a.updateWorldMatrix(!0,!0)}this.refreshFurniture(),n.has((s=this.nodes.get(this.selected))==null?void 0:s.userData.itemId)&&this.select(this.selected)}}releaseFurniture(e){var r,a;const t=new Set(e);for(const o of[this.selected,(r=this.pin)==null?void 0:r.instance]){const c=this.nodes.get(o);if(c&&(t.has(c.userData.itemId)||t.has((a=c.parent)==null?void 0:a.userData.itemId)))return!1}for(const o of this.design.pieces)t.has(o.source)&&this.unmount(this.nodes.get(o.id));const n=new Set;function s(o,c){o.traverse(l=>{if(l.isMesh){c(l.geometry),c(l.material);for(const d of Object.values(l.material))d!=null&&d.isTexture&&!d.userData.studioTile&&c(d)}})}for(const o of t){const c=this.templates.get(o);c&&(s(c,l=>n.add(l)),this.templates.delete(o))}for(const o of this.templates.values())s(o,c=>n.delete(c));for(const o of n)o.dispose();return this.refreshFurniture(),!0}refreshFurniture(){var e,t,n;(e=this.trace)==null||e.invalidate(),(n=(t=this.light)==null?void 0:t.invalidateReflection)==null||n.call(t),this.occlusion.sync(this.furniture),this.dirty=this.contactsDirty=!0,this.shadowDue||(this.shadowDue=performance.now()+150),this.templates.size===this.catalog.size&&(this.renderer.shadowMap.needsUpdate=!0)}sync(e){var s;const t=((s=this.design)==null?void 0:s.pieces.length)!==e.pieces.length||e.pieces.some((r,a)=>{const o=this.design.pieces[a];return o.id!==r.id||o.source!==r.source||o.parent!==r.parent||o.angle!==r.angle||r.p.some((c,l)=>c!==o.p[l])});if(this.design=e,!t){this.paint(e);return}const n=new Map(e.pieces.map(r=>[r.id,r.source]));for(const[r,a]of this.nodes)a.userData.itemId!==n.get(r)&&(a.removeFromParent(),this.unmount(a),this.nodes.delete(r));for(const r of e.pieces){let a=this.nodes.get(r.id);a||(a=new gn,a.userData.itemId=r.source,this.mount(a,r),this.nodes.set(r.id,a)),a.position.fromArray(r.p),a.rotation.y=r.angle}for(const r of e.pieces){const a=this.nodes.get(r.id),o=r.parent?this.nodes.get(r.parent):this.furniture;a.parent!==o&&o.add(a)}this.furniture.updateMatrixWorld(!0),this.occlusion.sync(this.furniture),this.placements=e.pieces.map(r=>{const a=this.nodes.get(r.id),o=this.catalog.get(r.source);return{...Pc(a,o.size),id:r.id,source:r.source,parent:r.parent,name:dr(r.source)}}),this.blocks=[...this.walls,...this.placements.filter(r=>r.top-r.y>.1)],this.paint(e),this.visibility()}paint(e){var t,n,s,r,a,o;(t=this.trace)==null||t.invalidate(),(s=(n=this.light)==null?void 0:n.invalidateReflection)==null||s.call(n);for(const c of this.finishes.values())for(const l of c)sa(l,e)&&((a=(r=this.light)==null?void 0:r.invalidate)==null||a.call(r));for(const c of e.pieces)(o=this.nodes.get(c.id).model)==null||o.traverse(l=>{l.isMesh&&sa(l,c)});this.dirty=!0}preview(e,t,n){var r,a,o,c,l;if(!e)return;(r=this.trace)==null||r.invalidate();const s=e.instance?[e.mesh]:this.finishes.get(e.finish);for(const d of s)Cf(d,t,n);e.instance?(o=(a=this.light)==null?void 0:a.invalidateReflection)==null||o.call(a):(l=(c=this.light)==null?void 0:c.invalidate)==null||l.call(c),this.dirty=!0}originalColor(e){const t=e.mesh.material,n=fa(Ku(t));return"#"+(t.base??t.color).clone().multiply(n).getHexString()}itemCenter(e){const t=this.nodes.get(e),n=this.catalog.get(t.userData.itemId).size[2];return t.localToWorld(new F(0,n/2,0))}primaryPart(e){let t,n=-1;const s=new F;return this.nodes.get(e).traverse(r=>{if(!r.isMesh||r.userData.instance!==e||r.material.transparent)return;r.geometry.boundingBox.getSize(s);const a=s.x*s.y+s.y*s.z+s.x*s.z;a>n&&(n=a,t=r)}),t?this.describe(t,this.itemCenter(e)):null}mark(e,t){if(this.pin=e,e){const n=e.instance?t.map(s=>s.mesh):this.parts.filter(({mesh:s})=>s.userData.finish===e.finish).map(({mesh:s})=>s);this.selection.setMeshes(n)}else this.selected||this.selection.setMeshes([]);this.dirty=!0}positionTools(){const e=this.pin,t=this.selected,n=document.getElementById("grip"),s=document.getElementById("marker");if(t||(n.hidden=!0),e||(s.hidden=!0),!e&&!t)return;const r=e?e.mesh.localToWorld(e.local.clone()):this.itemCenter(t);r.project(this.camera);const a=e?s:n;if(a.hidden=Math.abs(r.z)>1||Math.abs(r.x)>1||Math.abs(r.y)>1,a.hidden)return;const o=(1+r.x)*this.canvas.clientWidth/2,c=(1-r.y)*this.canvas.clientHeight/2;a.style.left=(e?o:mt.clamp(o,25,this.canvas.clientWidth-25))+"px";let l=c;if(t&&!this.overhead){const d=this.nodes.get(t),h=this.catalog.get(d.userData.itemId).size[2],u=d.localToWorld(new F(0,h,0)).project(this.camera);l=Math.min(c,(1-u.y)*this.canvas.clientHeight/2)}a.style.top=(e?c:Math.max(88,l-40))+"px"}visibility(){for(const{mesh:e,ceiling:t,floor:n}of this.parts)e.visible=!this.overhead||!t&&(!n||n===this.floor||n==="stairs");for(const e of this.placements)e.parent||(this.nodes.get(e.id).visible=!this.overhead||xl(this.data.nav.floors,e.y).id===this.floor);this.renderer.shadowMap.needsUpdate=!0,this.contactsDirty=!0,this.dirty=!0}setView(e,t,n=!1){const s=this.overhead!==e||e&&this.floor!==t;this.overhead=e,this.floor=t,this.camera=e?this.plan:this.eye,n&&(this.zoom=1,this.center.set(this.frame.x,this.elevation,this.frame.z)),s&&this.visibility(),this.resize()}get elevation(){return this.data.nav.floors.find(e=>e.id===this.floor).elevation}resize(){const{clientWidth:e,clientHeight:t}=this.canvas;if(!e||!t)return;const n=matchMedia("(pointer:coarse)").matches,s=n?Math.max(1.6,Math.min(2,Math.sqrt(14e5/(e*t)))):1.6;this.fullRatio=this.data.reduced?Math.min(1,Math.sqrt(9e5/(e*t))):Math.min(devicePixelRatio,s,Math.sqrt(21e5/(e*t))),this.motionRatio=n?Math.min(this.fullRatio,1.2):this.fullRatio,this.lastMotion=-1/0,this.moving=!1;const r=this.renderer.getSize(new Ve);(r.x!==e||r.y!==t||this.renderer.getPixelRatio()!==this.fullRatio)&&this.renderer.setDrawingBufferSize(e,t,this.fullRatio);const a=this.pin||this.selected?Math.max(t,this.canvas.parentElement.clientHeight):t,o=e/a,c=2*Math.atan(Math.tan(mt.degToRad(25.5))/o);this.eye.fov=mt.clamp(mt.radToDeg(c),63,92);const l=mt.clamp((.72-o)/2,0,.115);if(this.eye.setViewOffset(e,a,0,a*l,e,t),!this.overhead&&a>t){this.eye.updateMatrixWorld();const h=(1-(this.pin?this.pin.mesh.localToWorld(this.pin.local.clone()):this.itemCenter(this.selected)).project(this.eye).y)*t/2,u=mt.clamp(h-t*.78,0,a-t);u&&this.eye.setViewOffset(e,a,0,a*l+u,e,t)}this.updatePlan()}updatePlan(e=!1){const t=this.canvas.clientWidth,n=this.canvas.clientHeight,s=document.getElementById("inspector"),r=matchMedia("(max-width: 700px) and (orientation: portrait)").matches,a=!r&&!s.hidden?s.offsetWidth+24:0,o=r||t-a<n*.88,c=Math.max(180,t-a-60),l=Math.max(150,n-(n<580?120:195)),{width:d,depth:h,home:u}=this.frame,f=Math.min(c/(o?d:h),l/(o?h:u?9.2:d))*this.zoom,b=this.plan;Object.assign(b,{left:-(t-a)/2/f,right:(t+a)/2/f,top:(n/2-5)/f,bottom:-(n/2+5)/f}),b.up.set(o?0:-1,0,o?-1:0),b.position.copy(this.center).addScaledVector(b.up,this.tilt?-10:0),b.position.y+=24,b.lookAt(this.center),b.updateProjectionMatrix(),b.updateMatrixWorld(),this.moving=e,this.dirty=!0}requestMotionFrame(){this.moving=!0,this.dirty=!0}pointer(e,t){const n=this.canvas.getBoundingClientRect();return this.camera.updateMatrixWorld(),this.ray.setFromCamera({x:(e-n.left)/n.width*2-1,y:1-(t-n.top)/n.height*2},this.camera),this.ray}plane(e,t,n){const r=this.pointer(e,t).ray.intersectPlane(new Un(new F(0,1,0),-n),new F);return r&&r.distanceTo(this.camera.position)<55?r:null}pick(e,t){const s=this.pointer(e,t).intersectObjects([this.fixed,this.furniture],!0);for(const{object:r,point:a}of s){if(!r.visible||r.material.transparent)continue;let o=!0;for(let c=r.parent;c;c=c.parent)c.visible||(o=!1);if(o)return this.describe(r,a)}return null}describe(e,t){var c;const{finish:n,instance:s}=e.userData,r=e.material,a=((c=r.userData.paintId)==null?void 0:c.replace(/^(main|lower)_/,"").replaceAll("_"," ").replace("."," · "))??r.userData.sourceMaterial??r.name,o=e.worldToLocal(t.clone());return{mesh:e,finish:n,instance:s,point:t,local:o,name:lf(a.replace(/^Photos? (2026-04 )?- /,""))}}feedback(e,t=this.nodes.get(e)){const n=this.catalog.get(t.userData.itemId),s=Pc(t,n.size),r=t.parent.userData.itemId?this.placements.find(o=>this.nodes.get(o.id)===t.parent):null;if(r&&Ti(r,s.x,s.z)>.001)return"Outside support";if(!r||r.source==="family_bookcase"||r.source==="family_sofa")for(const o of[-1,1])for(const c of[-1,1]){const l=s.x+o*s.hw*s.c+c*s.hd*s.s,d=s.z-o*s.hw*s.s+c*s.hd*s.c;if(r){if(Ti(r,l,d)>.001)return"Overhangs support"}else if(!Number.isFinite(this.data.ground.height(l,d,this.elevation,.12)))return"Beyond floor edge"}if(this.walls.some(o=>ri(s,o)))return"Overlaps a wall or fixture";const a=this.placements.find(o=>o.id!==e&&o.parent!==e&&o!==r&&ri(s,o,.02));return a?"Overlaps "+a.name.toLowerCase():""}previewTransform(e){var t,n,s;(t=this.trace)==null||t.invalidate(),(s=(n=this.light)==null?void 0:n.invalidateReflection)==null||s.call(n),e.updateMatrixWorld(!0),this.renderer.shadowMap.needsUpdate=!0,this.contactsDirty=!0,this.requestMotionFrame()}select(e){this.contactsDirty=!0,this.selected=e;const t=e?this.feedback(e):"",n=e?this.nodes.get(e).getObjectsByProperty("isMesh",!0).filter(s=>s.userData.instance===e&&!s.material.transparent):[];return this.selection.setMeshes(n,!!e,!!t),this.dirty=!0,t}render(e=!0,t=0){var d,h;const n=this.renderer;this.shadowDue&&(n.shadowMap.needsUpdate||performance.now()>=this.shadowDue)&&(this.shadowDue=0,n.shadowMap.needsUpdate=!0,this.dirty=!0);const s=this.shade&&!this.comparing,r=((d=this.trace)==null?void 0:d.enabled)&&s&&!this.overhead,a=t||this.fullRatio;if(!this.dirty&&(!s||this.sample===yi)&&n.getPixelRatio()===a)return r&&this.canvas.dataset.complete&&(t||performance.now()>=this.stillAt+350)?this.trace.tick(!!t):void 0;const o=performance.now();if(this.dirty)(h=this.trace)==null||h.reset(),this.sample=0,this.stillAt=t?o:o+160;else{if(o<this.stillAt)return;s&&this.sample++}const c=o-this.lastMotion,l=t||(this.moving&&c<160?this.motionRatio:this.fullRatio);if(l!==n.getPixelRatio()&&n.setDrawingBufferSize(this.canvas.clientWidth,this.canvas.clientHeight,l),this.lastMotion=this.moving?o:-1/0,this.moving=!1,this.dirty=!1,this.light.update(this.floor,this.overhead,this.eye,this.lighting,this.sunPosition,this.sample),this.contactsDirty&&(this.contacts(this.placements,this.nodes),this.contactsDirty=!1),this.occlusion.update(this.eye.position,this.overhead||n.shadowMap.needsUpdate),n.info.reset(),this.sample===1&&!this.overhead&&!this.data.detail&&(this.selection.visible=!1,this.light.reflect(this.eye,this.data.nav.floors.find(u=>u.id===this.floor),this.lighting,this.furniture)),this.selection.show(e),this.shade?this.shade(this.camera,this.selection,l<this.fullRatio,this.sample,r):n.render(this.scene,this.camera),this.positionTools(),this.frames++,this.canvas.dataset.stats=JSON.stringify({ao:!!this.shade,engine:this.data.ground.engine,frames:this.frames,sample:this.sample,zoom:this.zoom,calls:n.info.render.calls,triangles:n.info.render.triangles,cpu:performance.now()-o,ratio:n.getPixelRatio()}),t&&!r&&(!s||this.sample===yi))return 1}}const je=i=>document.getElementById(i),en={x:16,y:32,width:420,height:196};function zh(i){return new Km().setFromPoints(i.polygon.map(([e,t])=>new Ve(e,t)))}class DM{constructor(e,t){var h,u,f,b;this.world=e,this.nav=e.data.nav;const n=e.frame;this.mapScale=n.home?21:Math.min((en.width-16)/n.depth,(en.height-16)/n.width);const s=n.home?47:en.x+en.width/2+this.mapScale*n.z,r=n.home?129:en.y+en.height/2-this.mapScale*n.x;this.planX=v=>s-this.mapScale*v,this.planY=v=>r+this.mapScale*v,this.mapPoint=(v,m)=>[(m-r)/this.mapScale,(s-v)/this.mapScale],this.onJump=t,this.keys=new Set,this.stick={x:0,y:0},this.feet=[0,0,0],this.lastMap=-1/0;const a=je("lookSpeed"),o="house-studio-look-speed";try{const v=localStorage.getItem(o);v!==null&&(a.value=v)}catch{}const c=()=>{this.lookSpeed=a.valueAsNumber/100,je("speedValue").value=a.value+"%",je("resetSpeed").disabled=a.value===a.defaultValue};c(),a.oninput=c,a.onchange=()=>{try{localStorage.setItem(o,a.value)}catch{}},je("resetSpeed").onclick=()=>{a.value=a.defaultValue,c(),a.onchange()};const l=je("rooms");l.setAttribute("aria-label","Go to room"),l.querySelector("header h2").insertAdjacentHTML("afterend",`<label id="roomFind">${Ri("search")}
        <input id="roomSearch" type="search" enterkeyhint="go" autocomplete="off"
          aria-controls="places" aria-label="Find a room on either floor" placeholder="Search both floors">
      </label>`),je("levels").insertAdjacentHTML("afterend",`<canvas id="roomMap" width="${2*en.width}" height="${2*en.height}"
        aria-label="Tap a room on the map or choose its name below."></canvas>`);const d=[...this.nav.floors].sort((v,m)=>m.elevation-v.elevation);je("levels").hidden=d.length===1,je("levels").replaceChildren(...d.map(({id:v,name:m})=>{const p=document.createElement("button");return p.dataset.floor=v,p.textContent=m,p})),je("stairs").hidden=!((h=this.nav.stairs)!=null&&h.mainExit)||!((u=this.nav.stairs)!=null&&u.lowerEntry),je("rear").hidden=!((f=this.nav.rearStairs)!=null&&f.mainExit)||!((b=this.nav.rearStairs)!=null&&b.lowerEntry),d.length!==2&&(je("roomSearch").placeholder="Search rooms",je("roomSearch").setAttribute("aria-label","Find a room")),je("roomSearch").oninput=()=>this.showPlaces(),je("roomSearch").onkeydown=v=>{if(v.key!=="Enter"||v.isComposing)return;v.preventDefault();const m=je("places").querySelectorAll("button");m.length===1?m[0].click():v.target.blur()},je("location").onclick=()=>this.menu(je("rooms").hidden),je("rooms").querySelector("[data-close]").onclick=()=>this.menu(!1),je("mapToggle").onclick=()=>{je("mapBox").classList.toggle("folded")||this.drawMap()},je("map").onclick=v=>{const m=je("map").getBoundingClientRect(),[p,y]=this.mapPoint((v.clientX-m.x)*440/m.width,(v.clientY-m.y)*250/m.height),M=this.roomAt(p,y),g=this.nav.teleports.find(x=>x.id===(M==null?void 0:M.id));g?this.jump(g):this.menu(!0)};for(const v of je("levels").children)v.onclick=()=>{const m=v.dataset.floor;this.world.overhead?(this.onJump(),this.world.setView(!0,m,!0),this.update()):this.world.floor!==m&&this.jump(this.start(m)),this.menu(!0)};je("stairs").onclick=()=>this.stairs("stairs"),je("rear").onclick=()=>this.stairs("rearStairs"),je("home").onclick=()=>this.reset(),je("angle").onclick=()=>{e.tilt=!e.tilt,e.updatePlan()},je("plus").onclick=()=>this.scale(1.28),je("minus").onclick=()=>this.scale(1/1.28)}place(e){return this.nav.teleports.find(t=>t.id===e)}start(e){const t=this.place(this.nav.defaultTeleport);return!e||t.floor===e?t:this.nav.teleports.find(n=>n.floor===e)}checkpoint(){const e=this.world;return{feet:this.feet,pitch:e.eye.rotation.x,yaw:e.eye.rotation.y,lastRoom:this.lastRoom,floor:e.floor,lighting:e.lighting,sun:e.sunPosition,plan:e.overhead&&{center:e.center.toArray(),zoom:e.zoom,tilt:e.tilt}}}resume(e){const t=this.world;this.lastRoom=e.lastRoom,this.feet=e.feet,t.eye.position.fromArray(this.feet),t.eye.position.y+=this.nav.eyeHeight,t.eye.rotation.set(e.pitch,e.yaw,0,"YXZ"),t.lighting=e.lighting,t.sunPosition=e.sun,this.view(!!e.plan,e.floor),e.plan&&(t.center.fromArray(e.plan.center),t.zoom=e.plan.zoom,t.tilt=e.plan.tilt,t.updatePlan(),this.labelPlan())}reset(){this.world.overhead?(this.world.tilt=!1,this.world.setView(!0,this.world.floor,!0)):this.jump(this.place(this.lastRoom)??this.start(this.world.floor))}menu(e){if(je("rooms").hidden=!e,je("location").setAttribute("aria-expanded",e),!!e){this.stop();for(const t of je("levels").children)t.setAttribute("aria-pressed",t.dataset.floor===this.world.floor);je("roomSearch").value="",this.showPlaces()}}choose(e){this.jump(e,this.world.overhead),this.chosenRoom=e.id}showPlaces(){const e=je("roomSearch").value.trim().toLowerCase(),t=e.split(/\s+/),n=this.nav.teleports.filter(r=>{if(!e)return r.floor===this.world.floor;const a=(r.name+" "+r.floor+" floor").toLowerCase();return t.every(o=>a.includes(o))});je("rooms").classList.toggle("filtering",!!e);const s=je("places");s.replaceChildren(...n.map((r,a)=>{const o=document.createElement("button");if(o.textContent=r.name,o.dataset.room=r.id,o.dataset.number=a+1,e){const c=document.createElement("small");c.textContent=this.nav.floors.find(l=>l.id===r.floor).name,o.append(c)}return r.floor===this.world.floor&&r.name===je("room").textContent&&(o.className="current",o.setAttribute("aria-current","location"),o.insertAdjacentHTML("beforeend",Ri("check"))),o.onclick=()=>this.choose(r),o})),n.length||(s.textContent="No rooms found"),s.scrollTop=0,!e&&je("roomMap").offsetWidth&&this.drawRoomMap(n)}stairs(e){const t=this.nav[e];if(!(t!=null&&t.mainExit)||!(t!=null&&t.lowerEntry))return;const n=e==="stairs",s=Math.abs(this.world.elevation-t.mainExit[1])<Math.abs(this.world.elevation-t.lowerEntry[1]),[r,a,o]=s?t.mainExit:t.lowerEntry,c=s?n?1:0:n?.35:-1,l=s?n?0:-1:n?-1:0;this.jump({floor:this.world.floor,position:[r,a+this.nav.eyeHeight,o],lookAt:[r+c,a+(s?.78:1.45),o+l]})}jump(e,t=!1){this.chosenRoom=null,this.stop(),this.menu(!1),this.onJump();const n=this.world,[s,r,a]=e.position,o=r-this.nav.eyeHeight;let c=[s,o,a];if(e.id&&!Sa(n.blocks,s,o,a))e:for(let l=1;l<=12;l++)for(let d=0;d<16;d++){const h=d*Math.PI/8,u=s+l*.1*Math.cos(h),f=a+l*.1*Math.sin(h),b=n.data.ground.height(u,f,o,.06);if(Number.isFinite(b)&&Sa(n.blocks,u,b,f)){c=[u,b,f];break e}}this.feet=c,this.lastRoom=e.id,n.eye.position.fromArray(c),n.eye.position.y+=this.nav.eyeHeight,n.eye.lookAt(...e.lookAt),this.view(t,e.floor),t&&this.frameRoom(e)}frameRoom(e){const t=this.world,n=this.currentFloor.rooms.find(s=>s.id===e.id);if(n){const s=zh(n),r=s.getCenter(new Ve);t.center.set(r.x,t.elevation,r.y);const a=s.getSize(new Ve),{width:o,depth:c,home:l}=t.frame;t.zoom=mt.clamp(Math.min((l?10:o)/a.x,(l?17:c)/a.y),2,4)}else t.center.set(e.position[0],t.elevation,e.position[2]),t.zoom=2.1;t.updatePlan(),this.labelPlan()}view(e,t=this.world.floor){if(this.stop(),this.menu(!1),!e&&Dc(this.nav,this.feet).floor.id!==t){this.jump(this.start(t));return}const n=this.world;n.setView(e,t,e&&!n.overhead),je("app").dataset.view=e?"plan":"walk",this.update(),n.canvas.focus({preventScroll:!0})}enter(e,t){const n=this.world,s=n.plane(e,t,n.elevation);if(!s)return;const r=n.data.ground.height(s.x,s.z,n.elevation,.08);if(!Number.isFinite(r))return!1;const a=n.eye.getWorldDirection(new F);return this.jump({floor:n.floor,position:[s.x,r+this.nav.eyeHeight,s.z],lookAt:[s.x+a.x,r+1.5,s.z+a.z]}),!0}scale(e,t,n){const s=this.world,r=t!=null&&s.plane(t,n,s.elevation);if(s.zoom=mt.clamp(s.zoom*e,.65,10),s.updatePlan(!0),r){const a=s.plane(t,n,s.elevation);a&&s.center.add(r.sub(a)),s.updatePlan(!0)}}look(e,t){const n=this.world;n.eye.rotation.y-=e*this.lookSpeed,n.eye.rotation.x=mt.clamp(n.eye.rotation.x-t*this.lookSpeed,-1.42,1.42),n.requestMotionFrame()}walk(e,t){const n=this.world,s=n.eye.rotation.y,r=Math.cos(s),a=Math.sin(s);this.feet=H_(this.feet,t*r-e*a,-e*r-t*a,n.data.ground),n.eye.position.x=this.feet[0],n.eye.position.z=this.feet[2],n.requestMotionFrame()}stop(){this.keys.clear(),this.stick.x=this.stick.y=0,je("joystick").firstElementChild.style.transform=""}tick(e,t){const n=this.world,s=l=>+this.keys.has(l),r=s("KeyW")-s("KeyS")-this.stick.y,a=s("KeyD")-s("KeyA")+this.stick.x,o=s("ArrowRight")-s("ArrowLeft"),c=s("ArrowDown")-s("ArrowUp");if(n.overhead){if(a||r||o||c){const l=n.plan,d=e*6/n.zoom;n.center.addScaledVector(l.up,(r-c)*d),n.center.addScaledVector(new F().setFromMatrixColumn(l.matrixWorld,0),(a+o)*d),n.updatePlan(!0)}n.dirty&&this.labelPlan()}else{if((o||c)&&this.look(o*e*1.6,c*e*1.3),r||a){const d=(s("ShiftLeft")||s("ShiftRight")?2.45:1.45)*e/Math.max(1,Math.hypot(r,a));this.walk(r*d,a*d)}const l=this.feet[1]+this.nav.eyeHeight;Math.abs(l-n.eye.position.y)>.001&&(n.eye.position.y=mt.damp(n.eye.position.y,l,16,e),n.requestMotionFrame()),n.dirty&&(this.mapPending=!0),this.mapPending&&t-this.lastMap>80&&(this.update(),this.lastMap=t,this.mapPending=!1)}}update(){const e=this.world,t=Dc(this.nav,this.feet);e.overhead||(e.floor=t.floor.id),this.currentFloor=this.nav.floors.find(r=>r.id===e.floor);const n=this.place(this.lastRoom),s=n&&Math.hypot(this.feet[0]-n.position[0],this.feet[2]-n.position[2])<.35;e.overhead?this.labelPlan():je("room").textContent=s?n.name:t.name,je("floor").textContent=this.currentFloor.name,je("view").dataset.feet=JSON.stringify(this.feet),!e.overhead&&je("map").offsetWidth&&this.drawMap()}get focusedRoom(){const e=this.world;if(e.overhead&&e.zoom<1.9)return null;const{x:t,z:n}=e.overhead?e.center:e.eye.position;return this.roomAt(t,n)}roomAt(e,t){return this.currentFloor.rooms.findLast(n=>Ei(e,t,n.polygon))}labelPlan(){var t;const e=((t=this.focusedRoom)==null?void 0:t.name)??"Floor layout";je("room").textContent!==e&&(je("room").textContent=e)}drawRoomMap(e){const{planX:t,planY:n}=this,s=je("roomMap"),r=s.getContext("2d");r.setTransform(2,0,0,2,-2*en.x,-2*en.y),this.drawFloor(r);for(const d of[this.nav.stairs,this.nav.rearStairs])if(d!=null&&d.footprint){r.save(),r.beginPath();for(const[h,u]of d.footprint)r.lineTo(t(u),n(h));r.closePath(),r.clip(),r.strokeStyle="#94a69b",r.lineWidth=1.8,r.beginPath();for(let h=0;h<540;h+=6)r.moveTo(h,0),r.lineTo(h-100,250);r.stroke(),r.restore()}const a=!this.world.overhead,o=t(this.feet[2]),c=n(this.feet[0]);a&&this.drawWalker(r);const l=e.map((d,h)=>{const u=this.currentFloor.rooms.find(M=>M.id===d.id),[f,,b]=d.position,v=u?zh(u).getCenter(new Ve):new Ve(f,b);let m=t(v.y),p=n(v.x);const y=d.name===je("room").textContent;return a&&y&&Math.hypot(m-o,p-c)<24&&(m=o,p=c,r.save(),r.translate(m,p),r.rotate(-this.world.eye.rotation.y),r.fillStyle="#1e554a",r.beginPath(),r.moveTo(23,0),r.lineTo(9,8),r.lineTo(9,-8),r.fill(),r.restore()),r.beginPath(),r.arc(m,p,13,0,Math.PI*2),r.fillStyle=y?"#1e554a":"#ffffff",r.fill(),r.strokeStyle=y?"#ffffff":"#acbeb3",r.lineWidth=1.5,r.stroke(),r.fillStyle=y?"#ffffff":"#1e554a",r.font="bold 15px -apple-system, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(h+1,m,p+1),{place:d,x:m,y:p}});s.onclick=d=>{var y,M;const h=s.getBoundingClientRect(),u=en.x+(d.clientX-h.left)*en.width/h.width,f=en.y+(d.clientY-h.top)*en.height/h.height,[b,v]=this.mapPoint(u,f),m=l.find(g=>Math.hypot(g.x-u,g.y-f)<18);if(m)return this.choose(m.place);for(const g of["stairs","rearStairs"])if((y=this.nav[g])!=null&&y.footprint&&Ei(b,v,this.nav[g].footprint))return this.stairs(g);const p=this.place((M=this.roomAt(b,v))==null?void 0:M.id);p&&this.choose(p)}}drawMap(){const e=je("map").getContext("2d");this.drawFloor(e),this.drawWalker(e)}drawFloor(e){const{planX:t,planY:n}=this;e.clearRect(0,0,440,250);for(const r of this.currentFloor.rooms)e.beginPath(),r.polygon.forEach(([a,o])=>e.lineTo(t(o),n(a))),e.closePath(),e.fillStyle=r.name===je("room").textContent?"#b5d7c6":"#e3e7e0",e.fill();const s=this.world.data.walls.find(r=>r.id===this.currentFloor.id).walls;for(const{a:r,b:a,openings:o,thickness_m:c}of s){const l=a[0]-r[0],d=a[1]-r[1],h=Math.hypot(l,d),u=(b,v)=>{e.beginPath(),e.moveTo(t(-r[1]-d*b/h),n(r[0]+l*b/h)),e.lineTo(t(-r[1]-d*v/h),n(r[0]+l*v/h)),e.strokeStyle="#596b62",e.lineWidth=Math.max(2.6,(c??.12)*this.mapScale),e.stroke()};let f=0;for(const b of o.filter(v=>!v.sill).sort((v,m)=>v.offset-m.offset))u(f,b.offset),f=b.offset+b.width;u(f,h)}}drawWalker(e){const{planX:t,planY:n}=this,[s,,r]=this.feet;e.save(),e.translate(t(r),n(s)),e.rotate(-this.world.eye.rotation.y),e.beginPath(),e.moveTo(0,0),e.arc(0,0,51,-.56,.56),e.closePath(),e.fillStyle="#1f786645",e.fill(),e.beginPath(),e.moveTo(14,0),e.lineTo(-9,10),e.lineTo(-5,0),e.lineTo(-9,-10),e.closePath(),e.lineWidth=5,e.lineJoin="round",e.strokeStyle="white",e.stroke(),e.fillStyle="#125343",e.fill(),e.restore()}}const Bi=i=>document.getElementById(i);function LM(i,e){const t=Bi("catalog"),n=RM(i.data.items),s=new Map,r=M=>i.data.items.filter(g=>g.support===M),a=new La,o=new oi(-1.25,1.25,1,-1,.01,30),c=new Lt(200,160,{samples:i.data.reduced?0:4});c.texture.colorSpace=It,a.background=new Pe(15658985),a.environment=i.scene.environment,a.environmentIntensity=.45;const l=new ul(16775149,1.7);l.position.set(3,5,4),a.add(l,new ll(16777215,15192238,1.4));const d=new Set;let h=!1;const u=new IntersectionObserver(M=>{var g,x;for(const S of M){const w=S.target.dataset.id;S.isIntersecting&&!S.target.dataset.ready?i.templates.has(w)?d.add(S.target):(g=i.stream)==null||g.thumbnails.add(w):(d.delete(S.target),(x=i.stream)==null||x.thumbnails.delete(w))}f()},{root:t});function f(){!h&&d.size&&(h=!0,requestAnimationFrame(b))}i.canvas.addEventListener("webglcontextrestored",()=>{requestAnimationFrame(()=>{a.environment=i.scene.environment,f()})});function b(){if(i.renderer.getContext().isContextLost()){h=!1;return}const M=d.values().next().value;if(!M||Bi("library").hidden||Bi("inspector").hidden){h=!1,d.clear();return}d.delete(M),u.unobserve(M);const g=i.renderer,x=M.dataset.id,S=i.templates.get(x);if(!S){u.observe(M),requestAnimationFrame(b);return}const w=S.clone();w.position.set(0,0,0);for(const H of r(x))w.add(i.templates.get(H.id).clone());a.add(w);const _=new Gt().setFromObject(w),T=_.getCenter(new F),R=_.getSize(new F),C=R.z>R.x,I=/^(living_tv|living_soundbar|rear_bed|dining_chair_2)$/.test(x),O=/^(family_tv|family_console|family_soundbar|counter_chair_.*|dining_chair_3|side_bed)$/.test(x);o.position.set(C?4:2,x.endsWith("_rug")?7:2.4,C?2:4),I&&(o.position.x*=-1),O&&(o.position.z*=-1),o.position.add(T),o.lookAt(T),o.updateMatrixWorld(),_.applyMatrix4(o.matrixWorldInverse).getSize(R),o.zoom=.86*Math.min(2.5/R.x,2/R.y),o.updateProjectionMatrix();const D=g.shadowMap.needsUpdate;g.shadowMap.needsUpdate=!1,g.setRenderTarget(c),g.render(a,o);const P=new Uint8Array(32e3*4);g.readRenderTargetPixels(c,0,0,200,160,P),g.setRenderTarget(null),g.shadowMap.needsUpdate=D,a.remove(w);const U=M.getContext("2d"),k=U.createImageData(200,160);for(let H=0;H<160;H++)k.data.set(P.subarray(H*800,H*800+800),(159-H)*800);U.putImageData(k,0,0),M.dataset.ready="true",requestAnimationFrame(b)}function v({item:M,name:g}){if(s.has(M.id))return s.get(M.id);const x=document.createElement("button");x.type="button",x.dataset.add=M.id,x.innerHTML=Ri("plus");const S=document.createElement("canvas");S.width=200,S.height=160,S.dataset.id=M.id;const w=document.createElement("span");w.className="catalog-name",w.textContent=g;const _=document.createElement("small"),[T,R,C]=M.size.map(P=>Math.round(P*100));_.textContent=M.wallMounted?Math.max(T,R)+" × "+C+" cm · Wall":T+" × "+R+" cm",x.append(S,w,_);const I=M.wallMounted?_.textContent:"Footprint "+_.textContent,O=["Add "+g,M.model,I],D=r(M.id);if(D.length){const P=document.createElement("span");P.className="catalog-count",P.textContent="+"+D.length,P.title=D.length+" attached",x.append(P),O.push(P.title)}return x.title=O.filter(Boolean).join(" · "),x.setAttribute("aria-label",x.title),x.onclick=()=>e(M),s.set(M.id,x),x}let m="all",p;function y(){var x;u.disconnect(),(x=i.stream)==null||x.thumbnails.clear(),d.clear();const M=Bi("search").value.trim(),g=m+":"+M;if(g!==p){p=g;const S=n(M,m).map(v);if(t.replaceChildren(...S),!S.length){const w=document.createElement("span");w.className="catalog-empty",w.textContent="No matches. Try a different name or category.",t.append(w)}t.scrollTop=0;for(const w of Bi("categories").children)w.setAttribute("aria-pressed",w.dataset.category===m)}for(const S of t.querySelectorAll("canvas:not([data-ready])"))u.observe(S)}Bi("search").oninput=y;for(const M of Bi("categories").children)M.onclick=()=>{m=M.dataset.category,y()};return y.arrived=M=>{var g;for(const x of M){if(!i.stream.thumbnails.delete(x))continue;const S=(g=s.get(x))==null?void 0:g.querySelector("canvas");S!=null&&S.isConnected&&!S.dataset.ready&&d.add(S)}f()},y}const Gh=.03,IM={dx:0,dz:0,label:""},Vh=i=>Math.abs(i.c*i.s)<1e-6,xs=i=>Math.abs(i.c)>.5?i.hw:i.hd,_s=i=>Math.abs(i.c)>.5?i.hd:i.hw;function NM(i,e,t){const{id:n,source:s}=e,r=[t.x,t.y,t.z];if(!Es(i,{id:n,source:s,p:r})||Math.abs(r[1]-t.y)>.005||i.walls.some(o=>ri(t,o))||i.placements.some(o=>o.id!==n&&o.parent!==n&&ri(t,o)))return!1;if(!i.overhead){const{x:o,y:c,z:l}=i.eye.position;if(!Sa([t],o,c-i.data.nav.eyeHeight,l))return!1}const a=(o,c)=>Number.isFinite(i.data.ground.height(o,c,i.elevation,.12));for(const o of[t.x-xs(t),t.x+xs(t)])for(const c of[t.z-_s(t),t.z+_s(t)])if(!a(o,c))return!1;return!0}function Hh(i,e,t,n){const s=u=>!u.parent&&!u.source.endsWith("_rug")&&!i.catalog.get(u.source).wallMounted,r=i.placements.find(u=>u.id===e);if(!r||!s(r)||!Vh(t)||Math.abs(t.y-i.elevation)>.12)return IM;const a=u=>Dc(i.data.nav,[u.x,i.elevation,u.z]).name,o=a(t);let c=1/0,l="",d;function h(u,f){if(!Vh(u)||u.top<=t.y||u.y>=t.top)return;const b=u.x-t.x,v=u.z-t.z,m=Math.abs(b)-xs(u)-xs(t),p=Math.abs(v)-_s(u)-_s(t),y=Math.max(m,p);if(y<-1e-6||y>1||Math.min(m,p)>-.04)return;if(!f){if(!s(u)||Math.abs(u.y-t.y)>.12||a(u)!==o)return;const _=Bs(t.x+b/2,t.y,t.z+v/2,Math.abs(b)+.02,Math.abs(v)+.02,.2);if(i.walls.some(T=>ri(_,T)))return}const M=f||u.name.toLowerCase();if(y<c){c=y;const _=Math.round(y*100);l=_?_+" cm to "+M:"Flush with "+M}if(!n||d&&y>=d.gap)return;const g=f?m>p:m<p,x=g?b:v;let S=x,w="Centered on ";if(f)S=Math.sign(x)*y,w="Flush with ";else if(Math.abs(x)>Gh){const _=g?xs(u)-xs(t):_s(u)-_s(t);S-=Math.sign(x)*Math.abs(_),w="Aligned with "}Math.abs(S)<=Gh+1e-6&&Math.abs(S)>1e-6&&(d={gap:y,dx:g?S:0,dz:g?0:S,label:w+M})}for(const u of i.walls)h(u,u.kind==="fixture"?"fixture":"wall");for(const u of i.placements)u.id!==e&&!u.parent&&h(u,"");if(d){const{dx:u,dz:f,label:b}=d,v={...t,x:t.x+u,z:t.z+f};if(a(v)===o&&NM(i,r,v))return{dx:u,dz:f,label:b}}return{dx:0,dz:0,label:l}}const qe=i=>document.getElementById(i),FM=[["Whites & stone","F8F6ED EDE7D8 DFD7C9 C3B9A9 ABA99D 747971"],["Garden","DDE4D6 BECAB5 97A994 748E80 456959 23453F"],["Coast","D8E3E7 B7CBD0 87A8B9 638598 475F73 273748"],["Clay & earth","F0D9C8 E3BDA4 D99D78 BC7458 955646 633D37"]],UM=new Set("F8F6ED EDE7D8 DFD7C9 C3B9A9 ABA99D 747971 748E80 456959 638598 273748 E3BDA4 BC7458".split(" ")),Wh=()=>{let i=qe("hex").value.trim().replace(/^#/,"");return/^[0-9a-f]{3}$/i.test(i)&&(i=i.replace(/./g,"$&$&")),/^[0-9a-f]{6}$/i.test(i)?"#"+i.toUpperCase():null},qh=i=>(i.material.userData.sourceMaterial??i.material.name).split(" | ")[0].replace(/ - curve mapping$/,"");function Pf(i,e){return e.instance?i.pieces.find(t=>t.id===e.instance):i}function bs(i,e){var n;const t=Pf(i,e);return{color:t==null?void 0:t.colors[e.finish],...(n=t==null?void 0:t.finishes)==null?void 0:n[e.finish]}}function Hc(i,e){return e===null?{}:typeof e=="string"?{...i,color:e.toUpperCase()}:{...i,...e}}function OM(i,e,t){const n=structuredClone(i);for(const s of e){const r=Pf(n,s),{color:a,material:o,sheen:c}=Hc(bs(i,s),t);a?r.colors[s.finish]=a:delete r.colors[s.finish],o||c?(r.finishes??(r.finishes={}),r.finishes[s.finish]={...o&&{material:o},...c&&{sheen:c}}):r.finishes&&(delete r.finishes[s.finish],Object.keys(r.finishes).length||delete r.finishes)}return n}function kM(i){const{map:e}=ju(i),{data:t,width:n,height:s}=e.image,r=document.createElement("canvas");r.width=n,r.height=s;const a=r.getContext("2d"),o=a.createImageData(n,s),c=Ls[i].color.slice(1).match(/../g).map(l=>parseInt(l,16));for(let l=0;l<t.length;l+=4){const d=Math.sqrt(t[l]/(255*e.userData.studioMean));for(let h=0;h<3;h++)o.data[l+h]=c[h]*d;o.data[l+3]=255}return a.putImageData(o,0,0),r}class BM{constructor(e,t,n){this.w=e,this.store=t,this.recent=[];for(const[r,a]of FM){const o=document.createElement("div");o.className="colors",o.setAttribute("aria-label",r),o.setAttribute("role","group");for(const c of a.split(" ")){const l=this.swatch("#"+c,r);UM.has(c)&&(l.className="quick"),o.append(l)}qe("swatches").append(o)}this.setupPalette(),qe("materialTab").onclick=()=>this.materials(!0),qe("colorTab").onclick=()=>this.materials(!1),qe("clearTint").onclick=()=>this.apply({color:null}),qe("matching").onchange=()=>{this.w.mark(this.pick,this.targets),this.sync()},qe("color").oninput=()=>{this.show(qe("color").value),this.preview(qe("color").value)},qe("color").onchange=()=>this.apply(qe("color").value),qe("hex").onfocus=()=>qe("hex").select(),qe("hex").oninput=()=>{const r=Wh();r&&(qe("color").value=r),this.preview(r??void 0)},qe("hex").onkeydown=r=>{r.key==="Enter"&&qe("apply").click(),r.key==="Escape"&&(r.stopPropagation(),this.sync(),e.canvas.focus())},qe("hex").onblur=()=>this.preview(),qe("apply").onclick=()=>{const r=Wh();if(!r){n("Use 3 or 6 hex digits, like #748E80"),qe("hex").focus();return}this.apply(r),e.canvas.focus()};const s=qe("compare");s.onpointerdown=r=>{s.setPointerCapture(r.pointerId),this.preview(null)},s.onlostpointercapture=s.onblur=s.onkeyup=()=>this.preview(),s.onkeydown=r=>{(r.code==="Space"||r.code==="Enter")&&this.preview(null)},qe("resetColor").onclick=()=>this.apply(null)}materials(e){if(e&&!qe("textures").childElementCount){for(const t of Object.keys(Ls))qe("textures").append(this.option("material",t));for(const t of Object.keys(bl))qe("sheens").append(this.option("sheen",t))}qe("materialTab").setAttribute("aria-pressed",String(e)),qe("colorTab").setAttribute("aria-pressed",String(!e)),qe("swatches").hidden=qe("moreColors").hidden=e,qe("materials").hidden=!e,this.sync()}option(e,t){const n=document.createElement("button");return n.dataset[e]=t,e==="material"&&n.append(kM(t)),n.append(t[0].toUpperCase()+t.slice(1)),n.onclick=()=>this.apply({[e]:n.getAttribute("aria-pressed")==="true"?null:t}),n.onpointerenter=s=>{s.pointerType==="mouse"&&this.preview({[e]:t})},n.onpointerleave=s=>{s.pointerType==="mouse"&&this.preview()},n.onblur=()=>this.preview(),n}setupPalette(){const e=qe("swatches"),t=qe("moreColors");t.onclick=()=>{const a=t.getAttribute("aria-expanded")!=="true";t.setAttribute("aria-expanded",String(a)),t.querySelector("span").textContent=a?"Fewer":"All 24"};let n;const s=a=>{const o=e.getBoundingClientRect(),c=(a.clientX-o.left)/o.width,l=(a.clientY-o.top)/o.height,d=c>=0&&c<1&&l>=0&&l<1?n.colors[Math.floor(l*(n.colors.length/6))*6+Math.floor(c*6)]:null;d!==n.cell&&(n.cell=d,this.preview(d==null?void 0:d.dataset.color),this.show((d==null?void 0:d.dataset.color)??n.original))},r=a=>{if(!n)return;const{cell:o,original:c}=n;n=null,a&&o?this.apply(o.dataset.color):(this.show(c),this.preview())};e.onpointerdown=a=>{if(a.pointerType==="mouse"||!a.isPrimary||!a.target.closest("[data-color]"))return;e.setPointerCapture(a.pointerId);const o=[...e.querySelectorAll("button")].filter(c=>c.offsetWidth);n={id:a.pointerId,original:qe("color").value,colors:o},s(a)},e.onpointermove=a=>{a.pointerId===(n==null?void 0:n.id)&&s(a)},e.onpointerup=a=>{a.pointerId===(n==null?void 0:n.id)&&(s(a),r(!0))},e.onlostpointercapture=e.onpointercancel=a=>{a.pointerId===(n==null?void 0:n.id)&&r(!1)},window.addEventListener("blur",()=>r(!1)),document.addEventListener("pointerdown",a=>{n&&n.id!==a.pointerId&&r(!1)},!0)}swatch(e,t){const n=document.createElement("button");return n.style.background=e,n.dataset.color=e,n.title=t+" "+e,n.setAttribute("aria-label",n.title),n.onpointerenter=s=>{s.pointerType==="mouse"&&this.preview(e)},n.onpointerleave=s=>{s.pointerType==="mouse"&&this.preview()},n.onblur=()=>this.preview(),n.onclick=()=>this.apply(e),n}select(e){if(this.preview(),this.pick=e,this.matches=[],e!=null&&e.instance){this.w.nodes.get(e.instance).traverse(r=>{r.isMesh&&r.userData.instance===e.instance&&r!==e.mesh&&qh(r)===qh(e.mesh)&&this.matches.push({mesh:r,instance:e.instance,finish:r.userData.finish})});const{current:n}=this.store.history,s=bs(n,e);qe("matching").checked=this.matches.every(r=>{const a=bs(n,r);return s.color===a.color&&s.material===a.material&&s.sheen===a.sheen})}const t=this.pending;if(this.pending=null,e&&t&&this.apply(t),!e&&!qe("materials").hidden)return this.materials(!1);this.sync()}get targets(){return this.pick?qe("matching").checked?[this.pick,...this.matches]:[this.pick]:[]}preview(e){for(const t of this.targets){const n=Hc(bs(this.store.history.current,t),e);this.w.preview(t,n.color,n)}}show(e){const t=e.toUpperCase();qe("hex").value=t,qe("color").value=t.toLowerCase();for(const n of qe("paint").querySelectorAll("[data-color]"))n.setAttribute("aria-pressed",String(n.dataset.color===t));qe("marker").style.background=t}sync(){var d;const e=this.pick,{current:t}=this.store.history,n=e?bs(t,e):this.pending??{},s=e?this.targets.map(h=>bs(t,h)):[n],r=n.color??((d=Ls[n.material])==null?void 0:d.color),a=qe("finish");if(a.textContent=e?e.name.split(" | ")[0].replace(/^(August 2026 |January |Listing - )/,"").replace(/^(Left|Right) side$/,"$1 wall").replace(/^Deeper russet continuous pleated cushion$/i,"Pleated fabric"):this.pending?"Tap a surface to apply "+(n.material??n.color??n.sheen):"Select a surface or choose a finish",e!=null&&e.mesh.material.userData.paintId){const h=document.createElement("small");h.textContent="Wall face · all sections on this side",a.append(h)}qe("match").hidden=!this.matches.length,qe("match").lastElementChild.textContent="Match "+(this.matches.length+1)+" parts";const o=s.some(h=>h.color||h.material||h.sheen);qe("compare").disabled=!e||!o,qe("resetColor").disabled=!o;const c=!qe("materials").hidden;qe("clearTint").hidden=!c||!s.some(h=>h.color);for(const h of qe("materials").querySelectorAll("button")){const u=h.dataset.material?"material":"sheen",f=s.filter(b=>b[u]===h.dataset[u]).length;h.setAttribute("aria-pressed",f&&f!==s.length?"mixed":String(f>0))}const l=[...new Set([...this.recent,...Object.values(t.colors),...t.pieces.flatMap(h=>Object.values(h.colors))].map(h=>h.toUpperCase()))].slice(0,6);qe("used").hidden=c||!l.length,qe("swatchHelp").hidden=c||!!l.length,qe("recent").dataset.colors!==l.join()&&(qe("recent").dataset.colors=l.join(),qe("recent").replaceChildren(...l.map(h=>this.swatch(h,"Recent")))),this.show(r??(e?this.w.originalColor(e):"#829486")),this.preview()}apply(e){if(!this.pick){const s=Hc(this.pending,e);this.pending=s.color||s.material||s.sheen?s:null,this.sync();return}const t=OM(this.store.history.current,this.targets,e),n=typeof e=="string"?e.toUpperCase():e==null?void 0:e.color;n&&(this.recent=[n,...this.recent.filter(s=>s!==n)].slice(0,6)),this.store.commit(t),this.preview()}}const Ne=i=>document.getElementById(i);class zM{constructor(e,t,n){this.w=e,this.notify=t,this.hint=n,this.store=by(e.data,r=>this.refresh(r),t,r=>this.previewDesign(r),()=>this.captureDesign()),Ne("before").onclick=()=>this.store.compareOriginal(),Ne("magnet").onclick=()=>{const r=Ne("magnet").getAttribute("aria-pressed")==="true";Ne("magnet").setAttribute("aria-pressed",String(!r)),Ne("magnet").querySelector("span").textContent=r?"Free":"Snap",this.notify(r?"Free movement":"Snap to nearby edges")},this.library=LM(e,r=>this.add(r)),this.paint=new BM(e,this.store,t),this.selected=null,this.refresh(),Ne("inspector").querySelector("[data-close]").onclick=()=>this.open(""),Ne("fold").onclick=()=>this.fold(!Ne("inspector").classList.contains("folded"));const s=Ne("inspector").querySelector("header");s.onpointerdown=r=>{!r.isPrimary||r.target.closest("button")||!Ne("fold").offsetWidth||(s.setPointerCapture(r.pointerId),s.onpointerup=a=>{if(a.pointerId!==r.pointerId)return;const o=a.clientY-r.clientY;Math.abs(o)>30&&this.fold(o>0)})},Ne("done").onclick=()=>this.open(""),Ne("paintItem").onclick=()=>{this.selected&&this.open("paint",this.hit)},Ne("moveItem").onclick=()=>{var r;(r=this.paint.pick)!=null&&r.instance&&this.open("furniture",this.paint.pick,!0)},Ne("left").onclick=()=>this.rotate(1),Ne("right").onclick=()=>this.rotate(-1),Ne("duplicate").onclick=()=>this.duplicate(),Ne("remove").onclick=()=>this.remove(),Ne("locate").onclick=()=>this.focusItem(),Ne("search").onkeydown=r=>{r.key==="Enter"&&(r.preventDefault(),Ne("search").blur(),Ne("catalog").querySelectorAll("[data-add]").length===1&&Ne("catalog").querySelector("[data-add]").click())}}get design(){return this.store.history.current}piece(e=this.selected,t=this.design){return t.pieces.find(n=>n.id===e)}fold(e){Ne("inspector").classList.toggle("folded",e),Ne("fold").setAttribute("aria-expanded",String(!e)),Ne("fold").setAttribute("aria-label",e?"Expand editor":"Collapse editor"),Ne("fold").title=Ne("fold").getAttribute("aria-label")}focusItem(){const e=this.w,t=e.nodes.get(this.selected).getWorldPosition(new F);this.nav.view(!0),e.center.set(t.x,e.elevation,t.z);const[n,s]=e.catalog.get(this.piece().source).size,r=Math.min(e.canvas.clientWidth,e.canvas.clientHeight)-110,a=Math.min(84,r/Math.max(n,s)),o=e.canvas.clientWidth/(e.plan.right-e.plan.left);e.zoom=mt.clamp(Math.max(e.zoom,e.zoom*a/o),2.25,10),e.updatePlan(),this.hint()}captureDesign(){const e=this.w;try{return e.resize(),e.dirty=!0,e.render(!1),e.canvas}finally{(e.selected||e.pin)&&(e.dirty=!0)}}previewDesign(e){const t=this.w;if(t.comparing=!!e,e){t.select(null),t.mark(null),t.sync(e);return}if(this.refresh(),this.tool!=="paint")return;const n=this.paint.pick;if(n!=null&&n.instance){const r=t.nodes.get(n.instance).getObjectsByProperty("isMesh",!0).find(a=>a.userData.instance===n.instance&&a.userData.finish===n.finish);if(r&&r!==n.mesh){const a=Ne("matching").checked;this.paint.select({...n,mesh:r}),Ne("matching").checked=a,this.paint.sync()}}t.mark(this.paint.pick,this.paint.targets)}refresh(e=!1){var t,n;if(this.w.sync(this.design),!!this.tool)if(this.tool==="paint"){const s=this.paint.pick;e&&(s!=null&&s.instance)&&!((t=this.w.nodes.get(s.instance))!=null&&t.getObjectById(s.mesh.id))?this.open("paint"):this.paint.sync()}else{this.selected&&!this.piece()&&(this.removed=this.selected);const s=e&&!this.selected&&this.removed&&this.piece(this.removed);this.select(((n=this.piece())==null?void 0:n.id)??(s==null?void 0:s.id)),s&&(this.w.resize(),this.reveal())}}open(e,t=null,n=!1){var r,a;(r=this.nav)==null||r.menu(!1),this.removed=null,!e&&this.w.overhead&&(this.lastPlanItem=this.selected??((a=this.paint.pick)==null?void 0:a.instance)),this.tool==="paint"&&e!=="paint"&&this.paint.select(null),this.direct=n,this.tool=e,Ne("app").dataset.tool=e,Ne("inspector").hidden=!e,Ne("paint").hidden=e!=="paint",this.fold(!1),e==="paint"&&this.paint.select(t),this.select(e==="furniture"?t==null?void 0:t.instance:null,t),this.w.resize(),t&&this.reveal(),this.hint()}tap(e){this.tool==="paint"&&!this.direct?e&&this.open("paint",e):this.tool==="furniture"&&!this.selected?e!=null&&e.instance&&this.open("furniture",e):e?this.open(e.instance?"furniture":"paint",e,!0):this.open("")}select(e,t=null){var h,u;this.pendingAdd=null;const n=!Ne("item").hidden;this.selected=e||null;const s=this.piece(),r=this.w.select(this.selected),a=this.tool==="paint";this.hit=s?(t==null?void 0:t.instance)===e?t:((h=this.hit)==null?void 0:h.instance)===e&&this.w.nodes.get(e).getObjectById(this.hit.mesh.id)?this.hit:this.w.primaryPart(e):null;const o=s||a&&((u=this.paint.pick)==null?void 0:u.instance)&&this.piece(this.paint.pick.instance);if(Ne("panelTitle").textContent=o?dr(o.source):a?"Paint":"Add furniture",Ne("panelTitle").title=Ne("panelTitle").textContent,Ne("editTabs").hidden=!o,Ne("paintItem").setAttribute("aria-pressed",String(a)),Ne("moveItem").setAttribute("aria-pressed",String(!a)),Ne("library").hidden=this.tool!=="furniture"||!!s,Ne("item").hidden=this.tool!=="furniture"||!s,this.w.mark(a?this.paint.pick:null,this.paint.targets),this.tool!=="furniture")return;if(n!==!!s&&this.hint(),!s){this.library();return}const c=this.w.catalog.get(s.source);Ne("paintItem").disabled=!this.hit;const l=this.design.pieces.filter(f=>f.parent===e).length,d=c.size.map(f=>Math.round(f*100)).join(" × ")+" cm";this.showAngle(s.angle),Ne("magnet").hidden=!!s.parent||c.wallMounted||s.source.endsWith("_rug"),Ne("info").textContent=d+(l?" · "+l+" attached":"")+(c.wallMounted?" · Wall mounted":""),Ne("parent").hidden=!s.parent,s.parent&&(Ne("parent").textContent="Select "+dr(this.piece(s.parent).source),Ne("parent").onclick=()=>this.select(s.parent)),this.feedback(r)}showAngle(e){const t=Math.round(mt.radToDeg(e));Ne("degrees").textContent=(t%360+360)%360+"°"}feedback(e,t=""){Ne("status").classList.toggle("warn",!!e);const n=e||t||(matchMedia("(pointer:coarse)").matches?"Drag to move · Twist to rotate":"Drag to move · Arrow keys to nudge");Ne("status").textContent!==n&&(Ne("status").textContent=n),Ne("grip").classList.toggle("warn",!!e)}change(e){const t=structuredClone(this.design);return e(t,this.piece(this.selected,t))===!1?!1:t.pieces.length>500?(this.select(null),this.notify("Design limit of 500 pieces reached"),!1):(this.store.commit(t),!0)}rotate(e){this.selected&&this.change((t,n)=>n.angle+=e*Math.PI/12)}beginTurn(){this.turning=this.piece()}turn(e){const t=this.turning;if(!t||t!==this.piece())return;const n=this.w.nodes.get(t.id),s=t.angle+e,r=Math.PI/2,a=Math.round(s/r)*r,o=Ne("magnet").hidden||Ne("magnet").getAttribute("aria-pressed")==="true";n.rotation.y=o&&Math.abs(s-a)<mt.degToRad(4)?a:s,this.w.previewTransform(n),this.showAngle(n.rotation.y),this.feedback(this.w.select(t.id),"Lift to set angle")}endTurn(e){const t=this.turning;if(this.turning=null,!t||t!==this.piece())return;const n=this.w.nodes.get(t.id),s=mt.degToRad(Math.round(mt.radToDeg(n.rotation.y)));e||Math.abs(s-t.angle)<1e-6?(n.rotation.y=t.angle,this.w.previewTransform(n),this.select(t.id)):this.change((r,a)=>a.angle=s)}remove(){this.selected&&(this.change(e=>ay(e,this.selected)),this.notify("Removed · Undo available"))}duplicate(){this.selected&&(this.change((e,t)=>{const n=Th(e,e,t.id);if(t.parent)Oc(this.w,n,t.parent);else if(!Dh(this.w,n,new F(...t.p),this.nav.focusedRoom&&this.nav.roomAt(t.p[0],t.p[2])))return this.notify("No space here. Try a different spot."),!1;this.selected=n.id}),this.reveal())}reveal(){const e=this.w,t=e.pin;if(!this.selected&&!t)return;if(this.selected&&e.overhead&&e.zoom<1.5&&matchMedia("(pointer: coarse)").matches)return this.focusItem();const n=t?t.mesh.localToWorld(t.local.clone()):e.itemCenter(this.selected),s=n.clone().project(e.camera);(s.z>1||Math.abs(s.x)>.9||Math.abs(s.y)>.77||s.x>0&&Ne("inspector").offsetLeft>0&&(s.x+1)*e.canvas.clientWidth/2>Ne("inspector").getBoundingClientRect().left-15)&&(e.overhead?(e.center.set(n.x,e.elevation,n.z),e.updatePlan()):(e.eye.lookAt(n),e.dirty=!0))}switchView(e){var r;const t=this.w;if(e===t.overhead){this.tool&&this.open("");return}const n=this.selected??((r=this.paint.pick)==null?void 0:r.instance)??this.lastPlanItem,s=this.nav.focusedRoom;if(this.lastPlanItem=null,e&&this.selected)return this.focusItem();if(this.nav.view(e),e&&s&&this.nav.chosenRoom===s.id)this.nav.frameRoom(s);else if(!e&&n&&t.nodes.has(n)){const a=t.itemCenter(n),o=this.nav.roomAt(a.x,a.z);o&&o===this.nav.focusedRoom&&(s===o||this.selected)&&(t.eye.lookAt(a),t.dirty=!0)}else!e&&s&&s===this.nav.focusedRoom&&!t.pin?(t.eye.lookAt(t.center.x,t.elevation+.8,t.center.z),t.dirty=!0):this.reveal()}async add(e,t=null){const n=this.w;if(!n.templates.has(e.id)){const c=this.pendingAdd={},l=Ne("catalog").querySelector('[data-add="'+CSS.escape(e.id)+'"]');l==null||l.setAttribute("aria-busy","true"),this.notify("Loading "+dr(e.id).toLowerCase()+"…");const d=await n.stream.request(e.id);if(l==null||l.removeAttribute("aria-busy"),this.pendingAdd!==c||this.selected||this.tool!=="furniture"||document.querySelector("dialog[open]")||!(l!=null&&l.isConnected))return;if(!d)return this.notify("Could not load this piece. Tap it to retry.");Ne("toast").hidden=!0}const s=n.overhead&&n.zoom<=1&&this.nav.currentFloor.rooms.find(c=>c.id===this.nav.chosenRoom),r=s||this.nav.focusedRoom,a=n.overhead?s?new F(...this.nav.place(s.id).lookAt):n.center:n.eye.getWorldDirection(new F).multiplyScalar(1.9).add(n.eye.position);this.change(c=>{const l=Th(c,this.store.base,e.id);if(t){l.parent=t.parent,l.p=t.p,this.selected=l.id;return}const d=e.support&&n.placements.filter(h=>h.source===e.support&&Math.abs(h.y-n.elevation)<1.3&&(r?this.nav.roomAt(h.x,h.z)===r:Ti(h,a.x,a.z)<3)).sort((h,u)=>Ti(h,a.x,a.z)-Ti(u,a.x,a.z))[0];if(d)Oc(n,l,d.id),this.notify("Attached to "+d.name.toLowerCase());else if(l.parent=null,!Dh(n,l,a,r))return this.notify("No space nearby. Drag the + to open floor."),!1;this.selected=l.id})&&(this.fold(!1),n.canvas.focus({preventScroll:!0}),n.resize(),this.reveal())}beginDrag(e,t,n,s){this.select(e);const r=this.w.nodes.get(e),a=r.getWorldPosition(new F),o=s??a,c=o.clone().project(this.w.camera),l=(c.x+1)*this.w.canvas.clientWidth/2-t,d=(1-c.y)*this.w.canvas.clientHeight/2-n;return{id:e,node:r,origin:a,anchor:o,dx:l,dy:d}}drag({id:e,node:t,origin:n,anchor:s,dx:r,dy:a},o,c){const l=this.w,d=l.plane(o+r,c+a,s.y);if(!d||!t.parent)return;const h=d.sub(s).add(n);if(h.distanceTo(n)>12)return;const u={...this.piece(e),p:t.parent.worldToLocal(h).toArray()};if(!Es(l,u))return;t.position.fromArray(u.p);let f="";if(!Ne("magnet").hidden){const b=Pc(t,l.catalog.get(u.source).size),v=Hh(l,e,b,Ne("magnet").getAttribute("aria-pressed")==="true");f=v.label,(v.dx||v.dz)&&(u.p[0]+=v.dx,u.p[2]+=v.dz,Es(l,u)?t.position.fromArray(u.p):f="")}l.previewTransform(t),this.feedback(l.select(e),f)}endDrag({id:e,node:t},n){if(t===this.w.nodes.get(e)){if(n||this.selected!==e)t.position.fromArray(this.piece(e).p),this.w.previewTransform(t),this.select(this.selected);else if(this.change((s,r)=>r.p=t.position.toArray()),!Ne("magnet").hidden&&!Ne("status").classList.contains("warn")){const s=this.w.placements.find(r=>r.id===e);this.feedback("",Hh(this.w,e,s,!1).label)}}}nudge(e,t){const n=this.w;this.change((s,r)=>{const a=n.nodes.get(r.id),o=a.getWorldPosition(new F),c=new F().setFromMatrixColumn(n.camera.matrixWorld,0);return c.y=0,c.normalize(),o.addScaledVector(c,.025*e).addScaledVector(new F(-c.z,0,c.x),.025*t),r.p=a.parent.worldToLocal(o).toArray(),Es(n,r)})}}const zi=Math.PI/180,El=-122*zi,GM=Math.sin(El),VM=-Math.cos(El),Qn=132,Xh=107;function HM(i){const e=(i?20:42)*zi,t=Math.sin(e),n=Math.cos(e),s=d=>(i?121:96)+Math.min(0,Math.sin(d*zi))*(i?78:34),r=d=>1+Math.min(0,Math.sin(d*zi))*.22;function a(d,h){const u=Xh*Math.cos(d*zi);return[Qn+GM*u,h+VM*u*t-Xh*Math.sin(d*zi)*n]}function o(d,h,u,f){const b=s(u),v=r(u);d=Qn+(d-Qn)/v,h=96+(h-96)/v;let m=1/0,p;for(let M=0;M<=90;M++){const[g,x]=a(M,b),S=Math.hypot(g-d,x-h);S<m&&(m=S,p=M)}if(p<3&&(p=0),p>87&&(p=90),f==null)return m<=21?p:void 0;const y=Math.min(1,m/30);return Math.round(p+y*(f-p))}const c=d=>El-d*zi;function l(d,{elevation:h},u){const f=d.getContext("2d"),b=s(h),[v,m]=a(h,b),[p,y]=a(0,b);f.setTransform(d.width/264,0,0,d.height/192,0,0),f.clearRect(0,0,264,192);const M=r(h);f.translate(Qn*(1-M),96*(1-M)),f.scale(M,M),f.lineJoin=f.lineCap="round";function g(_,T,R){f.beginPath();for(const[C,I]of _)f.lineTo(C,I);f.strokeStyle=T,f.lineWidth=R,f.stroke()}function x(_,T,R,C,I){f.beginPath(),f.ellipse(_,T,R,C,0,0,Math.PI*2),f.fillStyle=I,f.fill()}x(Qn,b+5,97,97*t,"#2e545527"),x(Qn,b+3,96,96*t,"#80978b"),u&&(f.save(),f.translate(Qn,b),f.scale(1,-1),f.drawImage(u,-102,-70,204,164),f.restore());const S=(_,T)=>Array.from({length:41},(R,C)=>a(_+(T-_)*C/40,b));f.setLineDash([2,4]),g(S(0,90),"#966b37a6",1.3),g([[v,m],[Qn,b-18]],"#bf7514bf",1.5),f.setLineDash([]),g(S(0,h),"#e7961d",2.5),x(p,y,3,3,"#d48818"),f.fillStyle="#436260",f.font="550 12px -apple-system, sans-serif",f.textAlign="right",f.fillText("0°",p-17,y+4),h>=0&&(f.textAlign="left",f.fillText("90°",Qn+19,a(90,b)[1]+4));const w=f.createRadialGradient(v,m,5,v,m,31);w.addColorStop(0,"#ffbb38bb"),w.addColorStop(1,"#ffca4f00"),x(v,m,31,31,w),x(v,m,13.5,13.5,"#fff"),x(v,m,11,11,"#ffa817"),x(v,m,8,8,"#ffdc56")}return{arcHeight:o,drawSun:l,cameraAngle:c,pitch:e,roof:i}}function WM({parts:i,data:e},t){var o;const n=e.nav.floors.filter(c=>c.id!=="exterior"),s=vl(n.length?{...e.nav,floors:n}:e.nav),r=new Gt,a=[];for(const{mesh:c,floor:l,ceiling:d}of i){const h=c.userData.houseCollection??((o=c.parent)==null?void 0:o.userData.houseCollection);if(l==="site"||/\bContext\b/i.test(h)||!t&&d)continue;c.geometry.boundingBox||c.geometry.computeBoundingBox();const u=c.geometry.boundingBox.clone().applyMatrix4(c.matrixWorld);l==="exterior"&&n.length&&(u.min.x<s.x-s.width/2-3||u.max.x>s.x+s.width/2+3||u.min.z<s.z-s.depth/2-3||u.max.z>s.z+s.depth/2+3)||(r.union(u),a.push(c))}return{meshes:a,bounds:r}}function qM(i,{roof:e,pitch:t,cameraAngle:n}){const{renderer:s}=i,r=new oi(-102,102,94,-70,1,520),a=new La,o=new gn,c=Ef(!0,{width:192,depth:0,bottom:0,top:94,x:0,z:0});c.shadow.mapSize.set(512,512),c.shadow.normalBias=.12;const l=new bt(new ol(96,96),new Sc({color:11125414,emissive:4742228}));l.rotation.x=-Math.PI/2,l.receiveShadow=!0,a.add(o,l,c,c.target,new ll(15857663,16770761,2.15));const d=new Lt(408,328,{samples:i.data.reduced?0:2});d.texture.colorSpace=It;const h=new ImageData(d.width,d.height),u=new Uint8Array(h.data.buffer),f=document.createElement("canvas");f.width=d.width,f.height=d.height;const b=f.getContext("2d");function v(g){const x=g.material,S=new Sc({color:x.transparent?7837868:x.color,map:x.transparent?null:x.map,side:tn}),w=new bt(g.geometry,S);w.matrixAutoUpdate=!1,w.matrix.copy(g.matrixWorld),w.castShadow=!x.transparent,w.receiveShadow=!0,o.add(w)}function m(){for(const g of o.children)g.material.dispose();o.clear()}function p(){m();const{bounds:g,meshes:x}=WM(i,e);if(g.isEmpty())return;for(const C of x)v(C);e||i.furniture.traverse(C=>{C.isMesh&&v(C)});const S=g.getSize(new F),w=g.getCenter(new F);w.y=g.min.y;const _=Math.hypot(S.x,S.z),T=_*Math.sin(t)/2+S.y*Math.cos(t),R=Math.min(156/_,(e?86:76)/T);o.position.copy(w).multiplyScalar(-R),o.scale.setScalar(R),l.position.y=-.12}function y(){m(),l.material.dispose(),l.geometry.dispose(),c.shadow.dispose(),d.dispose()}async function M(g){const x=n(g.azimuth);r.position.set(Math.sin(x)*Math.cos(t),Math.sin(t),Math.cos(x)*Math.cos(t)).multiplyScalar(240),r.lookAt(0,0,0),Tf(c,g),c.intensity=g.elevation>=0?2.15:0;const S=s.getRenderTarget(),w=s.shadowMap.needsUpdate,_=s.getClearAlpha(),T=s.getClearColor(new Pe);try{s.shadowMap.needsUpdate=!0,s.setClearColor(0,0),s.setRenderTarget(d),s.render(a,r)}finally{s.setRenderTarget(S),s.setClearColor(T,_),s.shadowMap.needsUpdate=w}return await s.readRenderTargetPixelsAsync(d,0,0,d.width,d.height,u),b.putImageData(h,0,0),f}return{refresh:p,render:M,dispose:y}}const qt=i=>document.getElementById(i);function XM(i){const{trace:e}=i,t=qt("qualityHint");if(!e){i.traceIssue&&(t.textContent=i.traceIssue);return}const n=qt("highQuality"),s=qt("traceProgress"),r="house-studio-high-quality";let a;try{a=localStorage.getItem(r)}catch{}a==="false"&&e.setEnabled(!1),n.disabled=!1,n.checked=e.enabled,t.textContent="Refines lighting when you stop moving.",n.onchange=()=>{if(e.setEnabled(n.checked),n.checked||(s.hidden=!0),!n.disabled)try{localStorage.setItem(r,String(n.checked))}catch{}},e.onProgress=o=>{if(o===-1&&(n.checked=!1,n.disabled=!0,t.textContent=i.traceIssue),s.hidden=!n.checked||o==null||o>=1,s.hidden)return;const c=Math.floor(o*100);s.setAttribute("aria-valuenow",c),s.style.setProperty("--amount",c+"%")}}function jM(i,e){XM(i);const t=qt("lightOptions"),n=qt("lighting"),s=qt("sunDiagram"),r=qt("sunAzimuth"),a=qt("sunHeight"),o=t.querySelectorAll("[data-light]"),c=()=>i.sunPosition??i.light.defaults[i.lighting??"day"],l=qt("sunHint").textContent,d=i.frame.home?["Rear deck","Entry side","Street","Garage side"]:["Back","Right","Front","Left"],h=i.parts.some(w=>w.floor==="roof"),u=HM(h),{arcHeight:f,drawSun:b}=u;let v,m;function p(){const w=qM(i,u);v=w;let _,T,R;async function C(){if(w!==v||!t.open)return;const I=c(),O=!!i.canvas.dataset.complete,D=T!==i.parts.length||!h&&R!==O;if(D&&(w.refresh(),T=i.parts.length,R=O),D||I!==_){_=I;let P;try{P=await w.render(I)}catch(U){w===v&&console.warn("Sun preview unavailable",U);return}if(w!==v||!t.open)return;m=P,b(s,c(),m)}requestAnimationFrame(C)}requestAnimationFrame(C)}function y(){const w=c(),_=w.elevation<0;qt("sunScene").classList.toggle("below",_),b(s,w,m),r.value=Math.round(w.azimuth)%360,a.value=Math.round(w.elevation);for(const T of[r,a]){const R=(T.valueAsNumber-T.min)/(T.max-T.min);T.style.setProperty("--fill",R*100+"%")}qt("sunBearing").value=r.value+"°",qt("sunDegrees").value=a.value+"°",r.setAttribute("aria-valuetext",r.value+" degrees clockwise from "+d[0].toLowerCase()),a.setAttribute("aria-valuetext",Math.abs(a.value)+" degrees "+(_?"below":"above")+" the horizon"),qt("sunHint").textContent=_?"Below horizon · Drag up":l,qt("sunSide").textContent=d[Math.round(w.azimuth/90)%4],qt("resetSun").disabled=!i.sunPosition}function M(w){const _=i.sunPosition;if(!(w&&w.azimuth===(_==null?void 0:_.azimuth)&&w.elevation===_.elevation)){if(!i.sunPosition||!w){const T=t.querySelector('[aria-pressed="true"]');n.title="Lighting · "+T.textContent+(w?" · Custom sun":""),n.setAttribute("aria-label",n.title)}i.sunPosition=w,y(),w?i.requestMotionFrame():i.dirty=!0}}const g=()=>{(i.selected||i.pin)&&(i.dirty=!0)};t.onclose=()=>{v==null||v.dispose(),v=void 0,m=void 0,g()},n.onclick=()=>{e.stop(),y(),t.showModal(),p(),g(),t.querySelector('[aria-pressed="true"]').focus()};for(const w of o){if(i.lighting){const _=w.dataset.light===i.lighting;w.setAttribute("aria-pressed",_),_&&n.replaceChildren(w.querySelector("svg").cloneNode(!0))}w.onclick=()=>{i.lighting=w.dataset.light;for(const _ of o)_.setAttribute("aria-pressed",_===w);n.replaceChildren(w.querySelector("svg").cloneNode(!0)),M(void 0)}}qt("resetSun").onclick=()=>M(void 0),r.oninput=()=>M({...c(),azimuth:r.valueAsNumber}),a.oninput=()=>M({...c(),elevation:a.valueAsNumber});let x;s.onpointerdown=w=>{if(x||w.button!==0)return;s.setPointerCapture(w.pointerId);const _=s.getBoundingClientRect(),T=D=>({x:(D.clientX-_.x)*264/_.width,y:(D.clientY-_.y)*192/_.height}),{x:R,y:C}=T(w),I=c(),O=f(R,C,I.elevation);x={id:w.pointerId,original:i.sunPosition,start:I,point:T,x:R,y:C,arc:O}},s.onpointermove=w=>{if(w.pointerId!==(x==null?void 0:x.id))return;const{x:_,y:T}=x.point(w),R=_-x.x,C=T-x.y;if(!x.axis){if(Math.hypot(R,C)<5)return;x.axis=x.arc!=null||Math.abs(C)>Math.abs(R)?"height":"direction"}const I=gM(x.start,x.axis,R,C);x.arc!=null&&(I.elevation=f(_,T,x.start.elevation,I.elevation)),M(I)};function S(w){w.pointerId===(x==null?void 0:x.id)&&(w.type!=="pointerup"?M(x.original):!x.axis&&x.arc!=null&&M({...x.start,elevation:x.arc}),x=null)}return s.onpointerup=s.onpointercancel=s.onlostpointercapture=S,t}const Gi=24;function jh(i,e){const t=Math.min(512,2*Math.floor(e/2)-2*Gi);if(t<128)throw Error("View too small for a tile");return 2*Math.ceil(i/Math.ceil(i/t)/2)}function KM(i,e,t){const{x:n,y:s,z:r,w:a}=t;i.projectionMatrix.makeScale(1/r,1/a,1).setPosition((1-2*n-r)/r,(1-2*s-a)/a,0).multiply(e.projectionMatrix),i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}function YM(i,e,t){const{canvas:n,renderer:s,eye:r,light:a,selection:o,trace:c}=i,l=s.getContext(),d=jh(e,n.width),h=jh(t,n.height),u=Math.ceil(e/d),f=u*Math.ceil(t/h)*yi,b=new Ve(d+2*Gi,h+2*Gi),v=new Ve,m=new at,p=s.getViewport(new at),y=r.clone(),M=document.createElement("canvas");M.width=e,M.height=t;const g=M.getContext("2d",{alpha:!1,willReadFrequently:!0});if(!g)throw Error("Photo canvas unavailable");const x=Af(s,i.scene,y,{size:b,origin:v,region:m,depth:i.shade.frame().depth});if(!x)throw Error("Photo buffer unavailable");let S=0;function w(){const T=Math.floor(S/yi),R=S%yi+1,C=T%u*d,I=Math.floor(T/u)*h;if(R===1&&(v.set(C-Gi,t-I-h-Gi),m.set(v.x/e,v.y/t,b.x/e,b.y/t),KM(y,r,m)),a.photoSample(R,v),x(y,o,!1,R,!0),R===yi){const O=s.getPixelRatio();try{s.setViewport(0,0,b.x/O,b.y/O),c.presentTile(x.frame(),m);const D=Math.min(d,e-C),P=Math.min(h,t-I);if(g.drawImage(n,Gi,n.height-b.y+Gi,D,P,C,I,D,P),l.getError()!==l.NO_ERROR)throw Error("Could not render a photo tile")}finally{s.setViewport(p)}}return++S/f}function _(){a.photoSample(yi),s.setRenderTarget(null),x.release(),M.width=M.height=1}return{next:w,result:M,release:_}}function Kh(i,e,t,n=375e4){return Math.min(Math.min(t,2560)/Math.max(i,e),Math.sqrt(n/(i*e)))}function Yh(i,e){const{width:t,height:n}=i;return new Promise((s,r)=>{let a;const o=setTimeout(c,e);function c(){clearTimeout(o),a&&URL.revokeObjectURL(a),a=null,r(Error("Image encoding or preview unavailable"))}try{i.toBlob(async l=>{if(a!==null){if(!(l!=null&&l.size))return c();try{const d=new Image;if(d.src=a=URL.createObjectURL(l),await d.decode(),a===null)return;if(d.naturalWidth!==t||d.naturalHeight!==n)return c();clearTimeout(o),s(d)}catch{c()}}},"image/png")}catch{c()}})}function JM(i,e,t,n=!1){const{canvas:s,renderer:r}=i,a=document.getElementById("photo");let o=a.querySelector("img");const c=a.querySelector("canvas"),l=a.querySelector("strong"),d=a.querySelector("progress"),h=a.querySelector("small"),u=document.getElementById("photoIssue"),f=a.querySelector("button"),b=a.querySelector("a"),v=matchMedia("(pointer:coarse)").matches;let m=i.traceIssue||"",p;s.dataset.photo=m?"standard":"pending";function y(D,P){c.width=D,c.height=P;const U=c.getContext("2d",{willReadFrequently:!0});if(!U)throw Error("Image buffer unavailable");return U.drawImage(s,0,0,D,P),U}async function M(){s.dataset.photo="checking";try{if(!y(32,32).getImageData(16,16,1,1).data[3])throw Error("No image");const P=await Yh(c,1200);URL.revokeObjectURL(P.src)}catch{s.dataset.photo="standard";return}s.dataset.photo=m?"standard":"ready"}function g(D){D&&s.dataset.photo==="pending"&&!i.moving&&M()}function x(){var D;clearTimeout(p==null?void 0:p.deadline),(D=p==null?void 0:p.tiles)==null||D.release(),p=null}function S(D){a.close(),D&&t(D)}a.onclose=()=>{var D;x(),(D=i.trace)==null||D.reset(),i.dirty=!0,b.hasAttribute("href")&&URL.revokeObjectURL(b.href),o.removeAttribute("src"),b.removeAttribute("href"),o.hidden=h.hidden=b.hidden=!0,c.width=c.height=1};function w(D,P=""){x(),l.textContent=o.naturalWidth+" × "+o.naturalHeight,h.textContent=D+" · PNG",u.textContent=P,u.hidden=!P,d.hidden=!0}function _(){var D;return m||(i.traceIssue?i.traceIssue:(D=i.trace)!=null&&D.enabled?i.comparing?"Finish comparing designs before taking a path-traced photo.":i.overhead?"Switch to Walk to take a path-traced photo.":"":"To use path tracing, turn on High quality in Lighting.")}function T(D="The browser reset graphics. Path tracing is paused for this visit."){if(m=D,s.dataset.photo="standard",!(!a.open||!p)){if(!b.hidden)return w("Recovered · Standard",D);i.dirty=!0}}document.addEventListener("visibilitychange",()=>{!p||!document.hidden||(b.hidden?S():w("Standard","Rendering stopped when this tab went into the background."))}),window.addEventListener("memorypressure",()=>T("The browser reported low memory and rendering stopped."));function R(){e.stop();const{clientWidth:D,clientHeight:P}=s;p={w:D,h:P,ratio:i.fullRatio,loading:!s.dataset.complete},i.dirty=!0,u.hidden=!0,u.textContent="",d.removeAttribute("value"),d.hidden=!1,l.textContent="Capturing view…",f.textContent="Cancel",a.showModal()}document.getElementById("camera").onclick=R;function C(D,P){if(!(!a.open||D!==p)){if(!b.hidden)return w("Standard",P);if(D.smaller)return S("This browser couldn’t save a PNG. Try opening the link in another browser.");i.dirty=!0,D.smaller=!0,D.encoding=!1,l.textContent="Saving smaller image…"}}async function I(D,P,U=!1){D.encoding=!0;let k;try{k=await Yh(P,U?5e3:2500)}catch{return C(D,U?"Path tracing finished, but the browser couldn’t create the high-resolution PNG.":"The browser couldn’t create the updated room image.")}if(!a.open||p!==D){URL.revokeObjectURL(k.src);return}if(b.hasAttribute("href")&&URL.revokeObjectURL(b.href),k.alt=o.alt,o.replaceWith(k),o=k,b.href=o.src,b.download=i.data.projectId+"-"+Date.now()+".png",b.hidden=h.hidden=!1,f.textContent="Done",U)return w("High quality");if(D.loading){l.textContent="Loading room…",h.textContent="Current view · PNG",D.encoding=!1,D.deadline=setTimeout(()=>{p===D&&D.loading&&w("Partial room","The room was still loading after 8 seconds. Try again when loading finishes.")},8e3);return}if(D.smaller)return w("Standard","The browser couldn’t save the full-size image. A smaller PNG is ready.");const H=_();if(H)return w("Standard",H);h.textContent="Standard ready · PNG",l.textContent="Refining light…",d.value=0,D.encoding=!1,v||(D.ratio=Kh(D.w,D.h,r.capabilities.maxTextureSize),i.dirty=!0),D.deadline=setTimeout(()=>C(D,D.encoding?"The 20-second photo limit expired while creating the PNG.":D.tiles?"The 20-second photo limit expired while rendering the final image.":"Path tracing didn’t finish within the 20-second photo limit."),2e4)}function O(){var P,U;if(n&&s.dataset.complete&&!document.hidden&&(n=!1,R()),!a.open)return!1;const D=p;if(!D||D.encoding||r.getContext().isContextLost())return!0;if(s.clientWidth!==D.w||s.clientHeight!==D.h)return b.hidden?S("View resized. Take the photo again."):w("Standard","The view changed size during rendering. Take the photo again."),!0;try{const k=D.loading&&!b.hidden;if(k){if((P=i.stream)==null||P.tick(performance.now()),!s.dataset.complete)return document.getElementById("retryFurniture").hidden||w("Partial room","Some room files failed to load. Close Photo and tap Retry."),!0;clearTimeout(D.deadline),D.loading=!1,i.dirty=!0,l.textContent="Capturing room…"}if(b.hidden||k){if(i.render(!1,i.fullRatio),r.getContext().isContextLost())return!0;if(g(!0),D.smaller){const H=Math.min(1,960/Math.max(s.width,s.height));y(Math.round(s.width*H),Math.round(s.height*H))}I(D,D.smaller?c:s)}else if(m||!((U=i.trace)!=null&&U.enabled))w("Standard",_());else{if(s.dataset.photo==="checking")return!0;if(D.tiles){const H=D.tiles.next();d.value=.7+.3*H,l.textContent="Detail · "+Math.floor(d.value*100)+"%",H===1&&I(D,D.tiles.result,!0)}else{s.dataset.photo==="standard"&&(s.dataset.photo="ready");const H=i.render(!1,D.ratio);if(H===1){if(s.dataset.trace!=="ready"||!(Number(s.dataset.traceSamples)>0))return w("Standard",_()||"The renderer returned no path-traced lighting samples."),!0;if(v){const N=Kh(D.w,D.h,2560,32e5);D.tiles=YM(i,Math.round(D.w*N),Math.round(D.h*N))}else I(D,s,!0)}else H>0&&(d.value=H*(v?.7:1),l.textContent="Light · "+Math.floor(d.value*100)+"%")}}}catch(k){r.getContext().isContextLost()||(console.warn("Photo failed",k),C(D,D.tiles||s.dataset.trace==="ready"?"Path tracing finished, but the GPU couldn’t draw the high-resolution image.":"The GPU couldn’t draw the scene for path tracing."))}return!0}return{frame:O,interrupt:T,afterRender:g}}const ze=i=>document.getElementById(i),wt=ze("view");let Jh;function Hi(i){clearTimeout(Jh),ze("toast").textContent=i,ze("toast").hidden=!1,Jh=setTimeout(()=>ze("toast").hidden=!0,2600)}function Fo(i,e){ze("retry").hidden&&(document.querySelector("progress").value=i,ze("progress").textContent=e)}function Ta(i,e,t=!0){console.error(i),ze("loading").hidden=!1,ze("slow").hidden=!0,document.querySelector("progress").hidden=!0,ze("retry").hidden=!1,!ti&&t&&vy(),ze("retry").onclick=()=>location.reload(),ze("progress").textContent=e??"Studio couldn’t draw the house. Use a browser with WebGL 2 enabled and try again."}var Zh;const Sn=(Zh=history.state)==null?void 0:Zh.studioRestart;let xi;async function ys(i,e,t,n,s=!1){const r=a=>Ta(i,a,!1);try{if(t){const l=await t.flush();if(n.aborted)return;if(!l){const d=ze("returnProject");return d.textContent="Download design",d.onclick=()=>ze("export").click(),d.hidden=!1,r("Your edits haven’t saved. Download your design before reloading.")}}if(Sn)return r("Graphics stopped again. Close other tabs and try again.");ze("progress").textContent="Restarting with lighter graphics…";const{projectId:a,revision:o}=wt.dataset,c={projectId:a,revision:o,view:e==null?void 0:e.checkpoint(),resumePhoto:s};history.replaceState({...history.state,studioRestart:c},""),location.reload()}catch(a){console.warn("Could not restart graphics",a),n!=null&&n.aborted||r("Graphics stopped. Reload this view to continue.")}}function Df(i){i.preventDefault(),xi=Error("Graphics unavailable at startup")}wt.addEventListener("webglcontextlost",Df);function ZM(i,e,t,n){wt.removeEventListener("webglcontextlost",Df);let s,r;function a(c){clearTimeout(s);const{signal:l}=r;if(ze("photo").open&&!ze("savePhoto").hidden){ze("photo").addEventListener("close",()=>a(c),{once:!0,signal:l});return}const d=ze("photo").open;ze("photo").close(),ys(c,e,t,l,d)}function o(){clearTimeout(s),r&&!document.hidden&&(s=setTimeout(()=>a(Error("Graphics restore timed out")),4e3))}wt.addEventListener("webglcontextlost",c=>{var l,d;c.preventDefault(),r==null||r.abort(),r=new AbortController,document.addEventListener("visibilitychange",o,{signal:r.signal}),o(),e.stop(),n.interrupt(),ze("hud").inert=!0,ze("loading").hidden=!1,ze("slow").hidden=document.querySelector("progress").hidden=!0,ze("progress").textContent="Restoring your view…",(l=i.trace)==null||l.suspend(),(d=i.shade)==null||d.release(),i.light.release()}),wt.addEventListener("webglcontextrestored",()=>{if(r){clearTimeout(s);try{i.dirty=!0,i.resize(),i.light.restore(),(!ze("photo").open||!ze("savePhoto").hidden)&&i.render(!ze("lightOptions").open),r==null||r.abort(),r=null,ze("returnProject").hidden=ze("retry").hidden=ze("loading").hidden=!0,ze("hud").inert=!1,Hi("View restored · Using standard lighting")}catch(c){a(c)}}})}const $M=()=>new Promise(i=>requestAnimationFrame(i));async function QM(){var v,m,p,y,M;Sn||i_();let i,e;const t=ti?null:pf();try{const g=await ny(new URLSearchParams(location.search));wt.dataset.projectId=g.projectId,wt.dataset.revision=g.revision;const x=(Sn==null?void 0:Sn.projectId)===g.projectId&&Sn.revision===g.revision;x&&(wt.dataset.graphics="reduced"),ze("loading").querySelector("h1").textContent=g.projectName;const[S,w,_]=await Promise.all([PM(Fo,g,ti?"./":Ua(g)),uf(g,{client:Ey(ti?new URL(".",location.href).pathname+g.projectId+"/"+g.revision:void 0),selection:t==null?void 0:t.target,openRevision:T=>e(T)}),Promise.resolve().then(()=>Bh.rendererFor(wt,x))]);if(xi)return ys(xi);i={...S,designSession:w,renderer:_,reduced:x}}catch(g){if(xi)return ys(xi);if((v=g==null?void 0:g.message)!=null&&v.includes("WebGL"))return ys(g);if(ti)return Ta(g,"Couldn’t load this walkthrough. Check your connection and try again.");const x=location.hostname==="127.0.0.1";return Ta(g,x?"Couldn’t load the model. Relaunch House Studio on this Mac and try again.":"Couldn’t load the house. Check that the Mac is awake and on the same Wi-Fi, then reopen your invitation.")}Fo(82,"Setting up light and materials…");const n=new Bh(wt,i);(m=i.groups)!=null&&m.length&&n.prepare();let s;function r(){const g=matchMedia("(pointer:coarse)").matches,x=ze("tip"),S=g?"Tap":"Click",w=a.tool==="paint"?S+" a surface <em>·</em> Choose a color":a.tool==="furniture"?"Drag a piece to move <em>·</em> "+S+" Add for more":n.overhead?"Drag to pan <em>·</em> "+S+" to edit <em>·</em> "+(g?"Pinch":"Scroll")+" to zoom":g?"Stick to walk · Drag to look · Tap to edit":"<kbd>W A S D</kbd> Move <em>·</em> Drag to look <em>·</em> Click to edit";x.innerHTML=w,x.classList.remove("fade"),clearTimeout(s),s=setTimeout(()=>x.classList.add("fade"),7200);const _=a.selected?"":a.tool;for(const T of ze("tools").children){if(!T.matches("button"))continue;const R=T.dataset.view===ze("app").dataset.view;T.setAttribute("aria-pressed",!!(T.dataset.tool?_===T.dataset.tool:!_&&R)),T.classList.toggle("secondary",!!_&&R)}}const a=new zM(n,Hi,r),o=new DM(n,()=>{a.pendingAdd=null,a.tool&&ze("library").hidden&&a.open(""),a.lastPlanItem=null,requestAnimationFrame(r)});a.nav=o;const c=o.place(new URLSearchParams(location.search).get("room"));i.reduced&&Sn.view?o.resume(Sn.view):o.jump(c??o.start()),e=xy(i,o,a.store,Hi),Fo(93,"Preparing your view…");try{if((p=i.groups)!=null&&p.length?(n.stream=ey(n,o,a),n.stream.tick(performance.now())):n.prepare(),n.render(),await $M(),xi)return(y=n.stream)==null||y.dispose(),ys(xi)}catch(g){throw(M=n.stream)==null||M.dispose(),g}ze("hud").hidden=!1,ze("loading").hidden=!0,r(),wt.dataset.ready=performance.now().toFixed(1),wt.focus(),n.stream||(wt.dataset.complete=wt.dataset.ready);const l=jM(n,o),d=JM(n,o,Hi,i.reduced&&Sn.resumePhoto);if(ZM(n,o,a.store,d),i.reduced&&(Hi("Using lighter graphics for this visit"),Sn.view))try{history.replaceState({...history.state,studioRestart:{...Sn,view:null,resumePhoto:!1}},"")}catch{}ze("help").onclick=()=>{o.stop(),ze("shortcuts").showModal()};for(const g of document.querySelectorAll("dialog"))g.querySelector("[data-close]").onclick=()=>g.close(),g.onclick=x=>{if(x.target!==g)return;const S=g.getBoundingClientRect();(x.clientX<S.left||x.clientX>S.right||x.clientY<S.top||x.clientY>S.bottom)&&g.close()};ze("full").hidden=!document.fullscreenEnabled,ze("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Hi("Use your browser’s full-screen control")}};const h=[...ze("tools").querySelectorAll("button")];for(const g of h)g.onclick=()=>{o.stop(),g.dataset.view?a.switchView(g.dataset.view==="plan"):g.dataset.tool==="furniture"&&a.selected?a.open("furniture"):g.dataset.tool==="paint"&&a.selected?ze("paintItem").click():a.open(a.tool===g.dataset.tool?"":g.dataset.tool),r(),wt.focus({preventScroll:!0})};document.addEventListener("pointerdown",g=>{ze("toast").hidden=!0,g.target.closest("#rooms,#location")||o.menu(!1)}),addEventListener("resize",()=>{ze("loading").hidden&&n.resize()}),new ResizeObserver(()=>{ze("loading").hidden&&(n.resize(),ze("photo").open||n.render(!l.open))}).observe(wt);const u=window.visualViewport;if(u){const g=()=>{const x=innerHeight-u.offsetTop-u.height;ze("app").style.setProperty("--covered",(u.scale===1?Math.max(0,x):0)+"px")};u.addEventListener("resize",g),u.addEventListener("scroll",g)}eS(n,o,a,h),a.store.openSelection(),t&&sessionStorage.removeItem("studio:opening"),window.addEventListener("pagehide",g=>{var x;g.persisted||((x=n.stream)==null||x.dispose(),a.store.dispose())},{once:!0});let f=performance.now();function b(g){var S;const x=Math.max(0,Math.min((g-f)/1e3,.055));f=g;try{if(!document.hidden&&ze("loading").hidden&&!d.frame()){o.tick(x,g),(S=n.stream)==null||S.tick(g);const w=n.frames;n.render(!l.open),d.afterRender(n.frames!==w)}}catch(w){if(!n.renderer.getContext().isContextLost())throw w}requestAnimationFrame(b)}requestAnimationFrame(b)}function eS(i,e,t,n){const s=new Map;let r=null,a=null;function o(){const[[g,x],[S,w]]=s.values();return{gap:Math.hypot(S-g,w-x),angle:Math.atan2(x-w,S-g),x:(g+S)/2,y:(x+w)/2}}function c(g=!1){r!=null&&r.turning&&t.endTurn(g),r!=null&&r.drag&&t.endDrag(r.drag,g),r=null}const l=ze("grip");function d({x:g,y:x}){var w;const S=l.getBoundingClientRect();return!l.hidden&&Math.hypot(g-S.left-S.width/2,x-S.top-S.height/2)<72?!0:((w=i.pick(g,x))==null?void 0:w.instance)===t.selected}let h;function u(){clearTimeout(h==null?void 0:h.timer),h=null,ze("floorTap").hidden=!0}function f(g,x,S,w,_){const T=Math.min(520,Math.max(320,wt.clientWidth));r={x:g,y:x,primary:S,moveHandle:w,touch:_,width:T}}function b(g){const x=g.clientX,S=g.clientY;if(wt.focus({preventScroll:!0}),g.currentTarget.setPointerCapture(g.pointerId),s.set(g.pointerId,[x,S]),s.size>2)return M();if(s.size===2){const T=(r==null?void 0:r.touch)&&g.pointerType==="touch";if(u(),c(!0),T&&t.selected&&t.tool==="furniture"){const R=o();R.gap>=40&&d(R)&&(r={start:R,radians:0})}return}const w=g.currentTarget===l,_=g.button===0&&!g.shiftKey&&a===null;f(x,S,_,w,g.pointerType==="touch")}function v(g){var _;if(!s.has(g.pointerId))return;const x=g.clientX,S=g.clientY;if(s.size===2){const T=(r==null?void 0:r.start)??o();s.set(g.pointerId,[x,S]);const R=o();if(r){const C=R.angle-T.angle,I=Math.atan2(Math.sin(C),Math.cos(C));if(r.start){const O=Math.abs(R.gap-T.gap);if(Math.abs(I)>.15&&Math.abs(I)*T.gap>Math.max(10,O*1.4))e.stop(),t.beginTurn(),r.turning=!0,r.start=null;else{if(O<9&&Math.hypot(R.x-T.x,R.y-T.y)<14)return;r=null}}if(r!=null&&r.turning){if(R.gap<20)return M();r.radians+=I,t.turn(r.radians);return}}if(i.overhead){const C=i.plane(T.x,T.y,i.elevation);e.scale(R.gap/Math.max(1,T.gap));const I=i.plane(R.x,R.y,i.elevation);C&&I&&i.center.add(C.sub(I)),i.updatePlan(!0)}else e.walk((R.gap-T.gap)*.006,0);return}s.set(g.pointerId,[x,S]);const w=r;if(w){if(!w.moved){if(Math.hypot(x-w.x,S-w.y)<(w.touch?8:4))return;if(w.moved=!0,u(),w.primary&&t.tool==="furniture"&&(t.selected||!w.touch)){const T=w.moveHandle?null:i.pick(w.x,w.y),R=w.moveHandle||t.selected&&((_=t.piece(T==null?void 0:T.instance))==null?void 0:_.parent)===t.selected?t.selected:T==null?void 0:T.instance;R&&(!t.selected||t.selected===R)&&(e.stop(),w.drag=t.beginDrag(R,w.x,w.y,T==null?void 0:T.point))}}if(w.drag)t.drag(w.drag,x,S);else{if(w.moveHandle)return;if(i.overhead){const T=i.plane(w.x,w.y,i.elevation),R=i.plane(x,S,i.elevation);T&&R&&i.center.add(T.sub(R)),i.updatePlan(!0)}else{const T=w.touch?Math.PI/w.width:.004,R=w.touch?T*.55:T;e.look((x-w.x)*T,(S-w.y)*R)}}w.x=x,w.y=S}}function m(g){var _;if(!s.delete(g.pointerId))return;const x=r;if(c(),!i.overhead&&!x&&s.size===1&&g.pointerType==="touch"){const[T,R]=s.values().next().value;f(T,R,!1,!1,!0);return}if(!x||x.moved||!x.primary||x.moveHandle)return;const S=i.pick(x.x,x.y),w=S&&!S.instance&&(S.mesh.userData.walkthroughGround||((_=S.mesh.parent)==null?void 0:_.userData.walkthroughGround));if(i.overhead&&!t.tool&&w){if(h&&Math.hypot(h.x-x.x,h.y-x.y)<24){u(),e.enter(x.x,x.y)||Hi("Choose open floor space");return}u();const T=ze("floorTap");T.style.left=x.x+"px",T.style.top=x.y+"px",T.hidden=!1,h={x:x.x,y:x.y,timer:setTimeout(()=>{u(),t.tap(S)},260)}}else u(),t.tap(S)}for(const g of[wt,l])g.oncontextmenu=x=>x.preventDefault(),g.onpointerdown=b,g.onpointermove=v,g.onpointerup=m,g.onpointercancel=g.onlostpointercapture=x=>{s.delete(x.pointerId)&&c(!0)};wt.addEventListener("wheel",g=>{if(g.preventDefault(),r!=null&&r.drag||s.size>1)return;u();const x=g.deltaMode===1?18:g.deltaMode===2?200:1,S=Math.max(-140,Math.min(140,g.deltaY*x));i.overhead?e.scale(Math.exp(-S*(g.ctrlKey?.012:.0026)),g.clientX,g.clientY):(g.deltaX&&e.look(g.deltaX*.003,0),e.walk(-S*(g.ctrlKey?.012:.0035),0))},{passive:!1});const p=ze("joystick");function y(g){const x=p.getBoundingClientRect(),S=g.clientX-x.x-x.width/2,w=g.clientY-x.y-x.height/2,_=Math.max(31,Math.hypot(S,w));e.stick={x:S/_,y:w/_},p.firstElementChild.style.transform="translate("+e.stick.x*31+"px,"+e.stick.y*31+"px)"}p.onpointerdown=g=>{a===null&&(a=g.pointerId,r&&(r.primary=!1),p.setPointerCapture(g.pointerId),y(g))},p.onpointermove=g=>{g.pointerId===a&&y(g)},p.onpointerup=p.onpointercancel=p.onlostpointercapture=g=>{g.pointerId===a&&(a=null,e.stick.x=e.stick.y=0,p.firstElementChild.style.transform="")};const M=()=>{a=null,e.stop(),s.clear(),u(),c(!0)};document.addEventListener("pointerdown",g=>{g.target===wt||l.contains(g.target)||p.contains(g.target)||(s.size||h||a!==null)&&M()},!0),Cy(t,M),addEventListener("blur",M),document.addEventListener("visibilitychange",M),document.addEventListener("focusin",g=>{g.target.closest("input,dialog")&&e.stop()}),addEventListener("keyup",g=>e.keys.delete(g.code)),addEventListener("keydown",g=>{var S,w;if(!ze("loading").hidden||document.querySelector("dialog[open]")||(u(),g.repeat&&!/^(Key[WASD]|Arrow|Shift)/.test(g.code)))return;if(g.code==="Escape"){r?M():ze("rooms").hidden?t.selected?t.select(null):t.open(""):e.menu(!1),wt.focus();return}if((w=(S=g.target).matches)!=null&&w.call(S,"input,textarea,select")||r)return;const x=g.metaKey||g.ctrlKey;if(x&&g.code==="KeyZ"){g.preventDefault(),t.store.travel(g.shiftKey);return}if(x&&g.code==="KeyS"){g.preventDefault(),ze("save").click();return}if(x&&t.selected&&g.code==="KeyD"){g.preventDefault(),t.duplicate();return}if(!(x||g.altKey)){if(g.key==="?"&&ze("help").click(),/^[1-4]$/.test(g.key)&&n[+g.key-1].click(),g.code==="KeyR"&&e.reset(),t.selected&&((g.code==="KeyQ"||g.code==="KeyE")&&t.rotate(g.code==="KeyQ"?1:-1),["Delete","Backspace"].includes(g.code)&&(g.preventDefault(),t.remove()),g.code.startsWith("Arrow"))){g.preventDefault(),t.nudge(+(g.key==="ArrowRight")-+(g.key==="ArrowLeft"),+(g.key==="ArrowDown")-+(g.key==="ArrowUp"));return}/^(Key[WASD]|Arrow(Up|Down|Left|Right)|Shift(Left|Right))$/.test(g.code)&&(g.preventDefault(),e.keys.add(g.code))}})}QM().catch(i=>{var e;if(xi||(e=wt.getContext("webgl2"))!=null&&e.isContextLost())return ys(i);Ta(i)});
