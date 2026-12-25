var ql=i=>{throw TypeError(i)};var Qf=(i,e,t)=>e.has(i)||ql("Cannot "+t);var Xl=(i,e,t)=>e.has(i)?ql("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(i):e.set(i,t);var jl=(i,e,t)=>(Qf(i,e,"access private method"),t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Kc="186",ep=0,Kl=1,tp=2,cr=1,np=2,ir=3,Ci=0,jt=1,tn=2,Ot=0,lr=1,Yl=2,Jl=3,Zl=4,Ia=5,Bn=100,ip=101,sp=102,rp=103,ap=104,wi=200,xa=201,op=202,cp=203,cd=204,ld=205,zo=206,lp=207,Go=208,up=209,hp=210,dp=211,fp=212,ud=213,hd=214,Vo=0,Ho=1,Wo=2,mr=3,qo=4,Xo=5,jo=6,Ko=7,Yc=0,pp=1,mp=2,Hn=0,dd=1,fd=2,pd=3,Jc=4,md=5,gd=6,bd=7,$l="attached",gp="detached",vd=300,Ki=301,Ds=302,qa=303,Xa=304,Na=306,xn=1e3,zn=1001,_a=1002,wt=1003,xd=1004,sr=1005,Tt=1006,ua=1007,Gn=1008,bp=1008,nn=1009,_d=1010,yd=1011,Yi=1012,Zc=1013,Wn=1014,dn=1015,Yt=1016,$c=1017,Qc=1018,Ls=1020,Md=35902,Sd=35899,wd=1021,Ed=1022,rn=1023,ai=1026,Ei=1027,Ua=1028,el=1029,Ji=1030,tl=1031,nl=1033,ha=33776,da=33777,fa=33778,pa=33779,Yo=35840,Jo=35841,Zo=35842,$o=35843,Qo=36196,ec=37492,tc=37496,nc=37488,ic=37489,ya=37490,sc=37491,rc=37808,ac=37809,oc=37810,cc=37811,lc=37812,uc=37813,hc=37814,dc=37815,fc=37816,pc=37817,mc=37818,gc=37819,bc=37820,vc=37821,xc=36492,_c=36494,yc=36495,Mc=36283,Sc=36284,Ma=36285,wc=36286,gr=2300,br=2301,ja=2302,Ql=2303,eu=2400,tu=2401,nu=2402,vp=2500,xp=0,Td=1,Ec=2,_p=3200,vr=0,yp=1,Si="",It="srgb",fn="srgb-linear",Sa="linear",pt="srgb",Ka=7680,Mp=519,Sp=512,wp=513,Ep=514,Ar=515,Tp=516,Ap=517,il=518,Rp=519,Ad=35044,iu="300 es",Vn=2e3,xr=2001;function Cp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Pp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function _r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dp(){const i=_r("canvas");return i.style.display="block",i}const su={};function wa(...i){const e="THREE."+i.shift();console.log(e,...i)}function Rd(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=Rd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=Rd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ts(...i){const e=i.join(" ");e in su||(su[e]=!0,Ge(...i))}function Lp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Ip={[Vo]:Ho,[Wo]:jo,[qo]:Ko,[mr]:Xo,[Ho]:Vo,[jo]:Wo,[Ko]:qo,[Xo]:mr};class Zi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ru=1234567;const ur=Math.PI/180,Is=180/Math.PI;function Rn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function sl(i,e){return(i%e+e)%e}function Np(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Up(i,e,t){return i!==e?(t-i)/(e-i):0}function hr(i,e,t){return(1-t)*i+t*e}function Fp(i,e,t,n){return hr(i,e,1-Math.exp(-t*n))}function kp(i,e=1){return e-Math.abs(sl(i,e*2)-e)}function Op(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Bp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function zp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Gp(i,e){return i+Math.random()*(e-i)}function Vp(i){return i*(.5-Math.random())}function Hp(i){i!==void 0&&(ru=i);let e=ru+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wp(i){return i*ur}function qp(i){return i*Is}function Xp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function jp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Kp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yp(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*m,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*m,o*c);break;case"ZYZ":i.set(l*m,l*f,o*u,o*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function An(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const bt={DEG2RAD:ur,RAD2DEG:Is,generateUUID:Rn,clamp:ot,euclideanModulo:sl,mapLinear:Np,inverseLerp:Up,lerp:hr,damp:Fp,pingpong:kp,smoothstep:Op,smootherstep:Bp,randInt:zp,randFloat:Gp,randFloatSpread:Vp,seededRandom:Hp,degToRad:Wp,radToDeg:qp,isPowerOfTwo:Xp,ceilPowerOfTwo:jp,floorPowerOfTwo:Kp,setQuaternionFromProperEuler:Yp,normalize:mt,denormalize:An},Pl=class Pl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pl.prototype.isVector2=!0;let Be=Pl;class Xn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(h!==v||l!==d||c!==f||u!==m){let b=l*d+c*f+u*m+h*v;b<0&&(d=-d,f=-f,m=-m,v=-v,b=-b);let p=1-o;if(b<.9995){const S=Math.acos(b),x=Math.sin(S);p=Math.sin(p*S)/x,o=Math.sin(o*S)/x,l=l*p+d*o,c=c*p+f*o,u=u*p+m*o,h=h*p+v*o}else{l=l*p+d*o,c=c*p+f*o,u=u*p+m*o,h=h*p+v*o;const S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+u*h+l*f-c*d,e[t+1]=l*m+u*d+c*h-o*f,e[t+2]=c*m+u*f+o*d-l*h,e[t+3]=u*m-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Dl=class Dl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(au.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(au.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ya.copy(this).projectOnVector(e),this.sub(Ya)}reflect(e){return this.sub(Ya.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Dl.prototype.isVector3=!0;let F=Dl;const Ya=new F,au=new Xn,Ll=class Ll{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],v=s[0],b=s[3],p=s[6],S=s[1],x=s[4],g=s[7],_=s[2],y=s[5],w=s[8];return r[0]=a*v+o*S+l*_,r[3]=a*b+o*x+l*y,r[6]=a*p+o*g+l*w,r[1]=c*v+u*S+h*_,r[4]=c*b+u*x+h*y,r[7]=c*p+u*g+h*w,r[2]=d*v+f*S+m*_,r[5]=d*b+f*x+m*y,r[8]=d*p+f*g+m*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,m=t*h+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=h*v,e[1]=(s*c-u*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ts("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ja.makeScale(e,t)),this}rotate(e){return Ts("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ja.makeRotation(-e)),this}translate(e,t){return Ts("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ja.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ll.prototype.isMatrix3=!0;let Ze=Ll;const Ja=new Ze,ou=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cu=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jp(){const i={enabled:!0,workingColorSpace:fn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pt&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?Sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ts("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ts("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fn]:{primaries:e,whitePoint:n,transfer:Sa,toXYZ:ou,fromXYZ:cu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:ou,fromXYZ:cu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),i}const at=Jp();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function As(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ns;class Zp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ns===void 0&&(ns=_r("canvas")),ns.width=e.width,ns.height=e.height;const s=ns.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=_r("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $p=0;class rl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Za(s[a].image)):r.push(Za(s[a]))}else r=Za(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Za(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}let Qp=0;const $a=new F;class Nt extends Zi{constructor(e=Nt.DEFAULT_IMAGE,t=Nt.DEFAULT_MAPPING,n=zn,s=zn,r=Tt,a=Gn,o=rn,l=nn,c=Nt.DEFAULT_ANISOTROPY,u=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Rn(),this.name="",this.source=new rl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize($a).x}get height(){return this.source.getSize($a).y}get depth(){return this.source.getSize($a).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xn:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case _a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xn:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case _a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=vd;Nt.DEFAULT_ANISOTROPY=1;const Il=class Il{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],v=l[2],b=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(m-b)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(m+b)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,g=(f+1)/2,_=(p+1)/2,y=(u+d)/4,w=(h+v)/4,M=(m+b)/4;return x>g&&x>_?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=y/n,r=w/n):g>_?g<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),n=y/s,r=M/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=w/r,s=M/r),this.set(n,s,r,t),this}let S=Math.sqrt((b-m)*(b-m)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(b-m)/S,this.y=(h-v)/S,this.z=(d-u)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Il.prototype.isVector4=!0;let ct=Il;class em extends Zi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:n.depth},r=new Nt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Tt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new rl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Lt extends em{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Cd extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pd extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Da=class Da{constructor(e,t,n,s,r,a,o,l,c,u,h,d,f,m,v,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,d,f,m,v,b)}set(e,t,n,s,r,a,o,l,c,u,h,d,f,m,v,b){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=v,p[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Da().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/is.setFromMatrixColumn(e,0).length(),r=1/is.setFromMatrixColumn(e,1).length(),a=1/is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=a*u,f=a*h,m=o*u,v=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+m*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,m=c*u,v=c*h;t[0]=d+v*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-m,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,m=c*u,v=c*h;t[0]=d-v*o,t[4]=-a*h,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*u,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,f=a*h,m=o*u,v=o*h;t[0]=l*u,t[4]=m*c-f,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,m=o*l,v=o*c;t[0]=l*u,t[4]=v-d*h,t[8]=m*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+m,t[10]=d-v*h}else if(e.order==="XZY"){const d=a*l,f=a*c,m=o*l,v=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=a*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=o*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tm,e,nm)}lookAt(e,t,n){const s=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),pi.crossVectors(n,an),pi.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),pi.crossVectors(n,an)),pi.normalize(),Dr.crossVectors(an,pi),s[0]=pi.x,s[4]=Dr.x,s[8]=an.x,s[1]=pi.y,s[5]=Dr.y,s[9]=an.y,s[2]=pi.z,s[6]=Dr.z,s[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],v=n[6],b=n[10],p=n[14],S=n[3],x=n[7],g=n[11],_=n[15],y=s[0],w=s[4],M=s[8],T=s[12],A=s[1],P=s[5],C=s[9],N=s[13],L=s[2],D=s[6],k=s[10],z=s[14],X=s[3],U=s[7],q=s[11],O=s[15];return r[0]=a*y+o*A+l*L+c*X,r[4]=a*w+o*P+l*D+c*U,r[8]=a*M+o*C+l*k+c*q,r[12]=a*T+o*N+l*z+c*O,r[1]=u*y+h*A+d*L+f*X,r[5]=u*w+h*P+d*D+f*U,r[9]=u*M+h*C+d*k+f*q,r[13]=u*T+h*N+d*z+f*O,r[2]=m*y+v*A+b*L+p*X,r[6]=m*w+v*P+b*D+p*U,r[10]=m*M+v*C+b*k+p*q,r[14]=m*T+v*N+b*z+p*O,r[3]=S*y+x*A+g*L+_*X,r[7]=S*w+x*P+g*D+_*U,r[11]=S*M+x*C+g*k+_*q,r[15]=S*T+x*N+g*z+_*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],v=e[7],b=e[11],p=e[15],S=l*f-c*d,x=o*f-c*h,g=o*d-l*h,_=a*f-c*u,y=a*d-l*u,w=a*h-o*u;return t*(v*S-b*x+p*g)-n*(m*S-b*_+p*y)+s*(m*x-v*_+p*w)-r*(m*g-v*y+b*w)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],v=e[13],b=e[14],p=e[15],S=t*o-n*a,x=t*l-s*a,g=t*c-r*a,_=n*l-s*o,y=n*c-r*o,w=s*c-r*l,M=u*v-h*m,T=u*b-d*m,A=u*p-f*m,P=h*b-d*v,C=h*p-f*v,N=d*p-f*b,L=S*N-x*C+g*P+_*A-y*T+w*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/L;return e[0]=(o*N-l*C+c*P)*D,e[1]=(s*C-n*N-r*P)*D,e[2]=(v*w-b*y+p*_)*D,e[3]=(d*y-h*w-f*_)*D,e[4]=(l*A-a*N-c*T)*D,e[5]=(t*N-s*A+r*T)*D,e[6]=(b*g-m*w-p*x)*D,e[7]=(u*w-d*g+f*x)*D,e[8]=(a*C-o*A+c*M)*D,e[9]=(n*A-t*C-r*M)*D,e[10]=(m*y-v*g+p*S)*D,e[11]=(h*g-u*y-f*S)*D,e[12]=(o*T-a*P-l*M)*D,e[13]=(t*P-n*T+s*M)*D,e[14]=(v*x-m*_-b*S)*D,e[15]=(u*_-h*x+d*S)*D,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,m=r*h,v=a*u,b=a*h,p=o*h,S=l*c,x=l*u,g=l*h,_=n.x,y=n.y,w=n.z;return s[0]=(1-(v+p))*_,s[1]=(f+g)*_,s[2]=(m-x)*_,s[3]=0,s[4]=(f-g)*y,s[5]=(1-(d+p))*y,s[6]=(b+S)*y,s[7]=0,s[8]=(m+x)*w,s[9]=(b-S)*w,s[10]=(1-(d+v))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=is.set(s[0],s[1],s[2]).length();const o=is.set(s[4],s[5],s[6]).length(),l=is.set(s[8],s[9],s[10]).length();r<0&&(a=-a),yn.copy(this);const c=1/a,u=1/o,h=1/l;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=u,yn.elements[5]*=u,yn.elements[6]*=u,yn.elements[8]*=h,yn.elements[9]*=h,yn.elements[10]*=h,t.setFromRotationMatrix(yn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Vn,l=!1){const c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===Vn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===xr)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Vn,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===Vn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===xr)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Da.prototype.isMatrix4=!0;let qe=Da;const is=new F,yn=new qe,tm=new F(0,0,0),nm=new F(1,1,1),pi=new F,Dr=new F,an=new F,lu=new qe,uu=new Xn;class qn{constructor(e=0,t=0,n=0,s=qn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uu.setFromEuler(this),this.setFromQuaternion(uu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qn.DEFAULT_ORDER="XYZ";class al{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let im=0;const hu=new F,ss=new Xn,jn=new qe,Lr=new F,Ws=new F,sm=new F,rm=new Xn,du=new F(1,0,0),fu=new F(0,1,0),pu=new F(0,0,1),mu={type:"added"},am={type:"removed"},rs={type:"childadded",child:null},Qa={type:"childremoved",child:null};class Et extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Et.DEFAULT_UP.clone();const e=new F,t=new qn,n=new Xn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new Ze}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=Et.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new al,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis(du,e)}rotateY(e){return this.rotateOnAxis(fu,e)}rotateZ(e){return this.rotateOnAxis(pu,e)}translateOnAxis(e,t){return hu.copy(e).applyQuaternion(this.quaternion),this.position.add(hu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(du,e)}translateY(e){return this.translateOnAxis(fu,e)}translateZ(e){return this.translateOnAxis(pu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lr.copy(e):Lr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Ws,Lr,this.up):jn.lookAt(Lr,Ws,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(jn),this.quaternion.premultiply(ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mu),rs.child=e,this.dispatchEvent(rs),rs.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(am),Qa.child=e,this.dispatchEvent(Qa),Qa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mu),rs.child=e,this.dispatchEvent(rs),rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,e,sm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,rm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Et.DEFAULT_UP=new F(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class bn extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}}const om={type:"move"};class eo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const b=t.getJointPose(v,n),p=this._getHandJoint(c,v);b!==null&&(p.matrix.fromArray(b.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=b.radius),p.visible=b!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(om)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new bn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function to(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class De{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=sl(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=to(a,r,e+1/3),this.g=to(a,r,e),this.b=to(a,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){const n=Dd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return at.workingToColorSpace(Wt.copy(this),e),Math.round(ot(Wt.r*255,0,255))*65536+Math.round(ot(Wt.g*255,0,255))*256+Math.round(ot(Wt.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Wt.copy(this),t);const n=Wt.r,s=Wt.g,r=Wt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=It){at.workingToColorSpace(Wt.copy(this),e);const t=Wt.r,n=Wt.g,s=Wt.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(Ir);const n=hr(mi.h,Ir.h,t),s=hr(mi.s,Ir.s,t),r=hr(mi.l,Ir.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wt=new De;De.NAMES=Dd;class Fa extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Mn=new F,Kn=new F,no=new F,Yn=new F,as=new F,os=new F,gu=new F,io=new F,so=new F,ro=new F,ao=new ct,oo=new ct,co=new ct;class sn{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mn.subVectors(e,t),s.cross(Mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mn.subVectors(s,t),Kn.subVectors(n,t),no.subVectors(e,t);const a=Mn.dot(Mn),o=Mn.dot(Kn),l=Mn.dot(no),c=Kn.dot(Kn),u=Kn.dot(no),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,m=(a*u-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(a,Yn.y),l.addScaledVector(o,Yn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ao.setScalar(0),oo.setScalar(0),co.setScalar(0),ao.fromBufferAttribute(e,t),oo.fromBufferAttribute(e,n),co.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ao,r.x),a.addScaledVector(oo,r.y),a.addScaledVector(co,r.z),a}static isFrontFacing(e,t,n,s){return Mn.subVectors(n,t),Kn.subVectors(e,t),Mn.cross(Kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Mn.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return sn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;as.subVectors(s,n),os.subVectors(r,n),io.subVectors(e,n);const l=as.dot(io),c=os.dot(io);if(l<=0&&c<=0)return t.copy(n);so.subVectors(e,s);const u=as.dot(so),h=os.dot(so);if(u>=0&&h<=u)return t.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(as,a);ro.subVectors(e,r);const f=as.dot(ro),m=os.dot(ro);if(m>=0&&f<=m)return t.copy(r);const v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(os,o);const b=u*m-f*h;if(b<=0&&h-u>=0&&f-m>=0)return gu.subVectors(r,s),o=(h-u)/(h-u+(f-m)),t.copy(s).addScaledVector(gu,o);const p=1/(b+v+d);return a=v*p,o=d*p,t.copy(n).addScaledVector(as,a).addScaledVector(os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Gt{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Sn):Sn.fromBufferAttribute(r,a),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(e.matrixWorld),this.union(Nr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qs),Ur.subVectors(this.max,qs),cs.subVectors(e.a,qs),ls.subVectors(e.b,qs),us.subVectors(e.c,qs),gi.subVectors(ls,cs),bi.subVectors(us,ls),Ui.subVectors(cs,us);let t=[0,-gi.z,gi.y,0,-bi.z,bi.y,0,-Ui.z,Ui.y,gi.z,0,-gi.x,bi.z,0,-bi.x,Ui.z,0,-Ui.x,-gi.y,gi.x,0,-bi.y,bi.x,0,-Ui.y,Ui.x,0];return!lo(t,cs,ls,us,Ur)||(t=[1,0,0,0,1,0,0,0,1],!lo(t,cs,ls,us,Ur))?!1:(Fr.crossVectors(gi,bi),t=[Fr.x,Fr.y,Fr.z],lo(t,cs,ls,us,Ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Jn=[new F,new F,new F,new F,new F,new F,new F,new F],Sn=new F,Nr=new Gt,cs=new F,ls=new F,us=new F,gi=new F,bi=new F,Ui=new F,qs=new F,Ur=new F,Fr=new F,Fi=new F;function lo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fi.fromArray(i,r);const o=s.x*Math.abs(Fi.x)+s.y*Math.abs(Fi.y)+s.z*Math.abs(Fi.z),l=e.dot(Fi),c=t.dot(Fi),u=n.dot(Fi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Dt=new F,kr=new Be;let cm=0;class Bt extends Zi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ad,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)kr.fromBufferAttribute(this,t),kr.applyMatrix3(e),this.setXY(t,kr.x,kr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=An(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=An(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=An(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=An(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=An(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Ld extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Id extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Kt extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const lm=new Gt,Xs=new F,uo=new F;class Cn{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):lm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xs.subVectors(e,this.center);const t=Xs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Xs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xs.copy(e.center).add(uo)),this.expandByPoint(Xs.copy(e.center).sub(uo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let um=0;const mn=new qe,ho=new Et,hs=new F,on=new Gt,js=new Gt,kt=new F;class Qt extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cp(e)?Id:Ld)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return ho.lookAt(e),ho.updateMatrix(),this.applyMatrix4(ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gt);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];js.setFromBufferAttribute(o),this.morphTargetsRelative?(kt.addVectors(on.min,js.min),on.expandByPoint(kt),kt.addVectors(on.max,js.max),on.expandByPoint(kt)):(on.expandByPoint(js.min),on.expandByPoint(js.max))}on.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(kt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)kt.fromBufferAttribute(o,c),l&&(hs.fromBufferAttribute(e,c),kt.add(hs)),s=Math.max(s,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[];for(let M=0;M<n.count;M++)o[M]=new F,l[M]=new F;const c=new F,u=new F,h=new F,d=new Be,f=new Be,m=new Be,v=new F,b=new F;function p(M,T,A){c.fromBufferAttribute(n,M),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,A),d.fromBufferAttribute(r,M),f.fromBufferAttribute(r,T),m.fromBufferAttribute(r,A),u.sub(c),h.sub(c),f.sub(d),m.sub(d);const P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(P),b.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(P),o[M].add(v),o[T].add(v),o[A].add(v),l[M].add(b),l[T].add(b),l[A].add(b))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let M=0,T=S.length;M<T;++M){const A=S[M],P=A.start,C=A.count;for(let N=P,L=P+C;N<L;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const x=new F,g=new F,_=new F,y=new F;function w(M){_.fromBufferAttribute(s,M),y.copy(_);const T=o[M];x.copy(T),x.sub(_.multiplyScalar(_.dot(T))).normalize(),g.crossVectors(y,T);const P=g.dot(l[M])<0?-1:1;a.setXYZW(M,x.x,x.y,x.z,P)}for(let M=0,T=S.length;M<T;++M){const A=S[M],P=A.start,C=A.count;for(let N=P,L=P+C;N<L;N+=3)w(e.getX(N+0)),w(e.getX(N+1)),w(e.getX(N+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,u=new F,h=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){const m=e.getX(d+0),v=e.getX(d+1),b=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,b),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,b),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(b,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,m=0;for(let v=0,b=l.length;v<b;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let p=0;p<u;p++)d[m++]=c[f++]}return new Bt(d,u,h)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Qt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ad,this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}}const Zt=new F;class ol{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=An(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=An(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=An(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=An(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=An(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){wa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ol(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const fo=new F,dm=new F,fm=new Ze;class kn{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=fo.subVectors(n,t).cross(dm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(fo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||fm.getNormalMatrix(e),s=this.coplanarPoint(fo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let pm=0;class vn extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Rn(),this.name="",this.type="Material",this.blending=lr,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cd,this.blendDst=ld,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ka,this.stencilZFail=Ka,this.stencilZPass=Ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Zn=new F,po=new F,Or=new F,Br=new F;class Rr{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){po.copy(e).add(t).multiplyScalar(.5),Or.copy(t).sub(e).normalize(),Br.copy(this.origin).sub(po);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Or),o=Br.dot(this.direction),l=-Br.dot(Or),c=Br.lengthSq(),u=Math.abs(1-a*a);let h,d,f,m;if(u>0)if(h=a*l-o,d=a*o-l,m=r*u,h>=0)if(d>=-m)if(d<=m){const v=1/u;h*=v,d*=v,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(po).addScaledVector(Or,d),f}intersectSphere(e,t){if(e.radius<0)return null;Zn.subVectors(e.center,this.origin);const n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,v=t.y-a.y,b=t.z-a.z,p=n.x-a.x,S=n.y-a.y,x=n.z-a.z,g=Math.abs(l),_=Math.abs(c),y=Math.abs(u);let w,M,T,A,P,C,N,L,D,k,z,X;if(g>=_&&g>=y?(T=l,C=h,D=m,X=p,l>=0?(w=c,M=u,A=d,P=f,N=v,L=b,k=S,z=x):(w=u,M=c,A=f,P=d,N=b,L=v,k=x,z=S)):_>=y?(T=c,C=d,D=v,X=S,c>=0?(w=u,M=l,A=f,P=h,N=b,L=m,k=x,z=p):(w=l,M=u,A=h,P=f,N=m,L=b,k=p,z=x)):(T=u,C=f,D=b,X=x,u>=0?(w=l,M=c,A=h,P=d,N=m,L=v,k=p,z=S):(w=c,M=l,A=d,P=h,N=v,L=m,k=S,z=p)),T===0)return null;const U=w/T,q=M/T,O=1/T,Z=A-U*C,te=P-q*C,me=N-U*D,oe=L-q*D,ue=k-U*X,H=z-q*X,j=ue*oe-H*me,ae=Z*H-te*ue,de=me*te-oe*Z;if(s){if(j<0||ae<0||de<0)return null}else if((j<0||ae<0||de<0)&&(j>0||ae>0||de>0))return null;const ce=j+ae+de;if(ce===0)return null;const ve=O*(j*C+ae*D+de*X);return(ce>0?ve<0:ve>0)?null:this.at(ve/ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ti extends vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bu=new qe,ki=new Rr,zr=new Cn,vu=new F,Gr=new F,Vr=new F,Hr=new F,mo=new F,Wr=new F,xu=new F,qr=new F;class xt extends Et{constructor(e=new Qt,t=new Ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Wr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(mo.fromBufferAttribute(h,e),a?Wr.addScaledVector(mo,u):Wr.addScaledVector(mo.sub(t),u))}t.add(Wr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(r),ki.copy(e.ray).recast(e.near),!(zr.containsPoint(ki.origin)===!1&&(ki.intersectSphere(zr,vu)===null||ki.origin.distanceToSquared(vu)>(e.far-e.near)**2))&&(bu.copy(r).invert(),ki.copy(e.ray).applyMatrix4(bu),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const b=d[m],p=a[b.materialIndex],S=Math.max(b.start,f.start),x=Math.min(o.count,Math.min(b.start+b.count,f.start+f.count));for(let g=S,_=x;g<_;g+=3){const y=o.getX(g),w=o.getX(g+1),M=o.getX(g+2);s=Xr(this,p,e,n,c,u,h,y,w,M),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=b.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let b=m,p=v;b<p;b+=3){const S=o.getX(b),x=o.getX(b+1),g=o.getX(b+2);s=Xr(this,a,e,n,c,u,h,S,x,g),s&&(s.faceIndex=Math.floor(b/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const b=d[m],p=a[b.materialIndex],S=Math.max(b.start,f.start),x=Math.min(l.count,Math.min(b.start+b.count,f.start+f.count));for(let g=S,_=x;g<_;g+=3){const y=g,w=g+1,M=g+2;s=Xr(this,p,e,n,c,u,h,y,w,M),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=b.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let b=m,p=v;b<p;b+=3){const S=b,x=b+1,g=b+2;s=Xr(this,a,e,n,c,u,h,S,x,g),s&&(s.faceIndex=Math.floor(b/3),t.push(s))}}}}function mm(i,e,t,n,s,r,a,o){let l;if(e.side===jt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ci,o),l===null)return null;qr.copy(o),qr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(qr);return c<t.near||c>t.far?null:{distance:c,point:qr.clone(),object:i}}function Xr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Gr),i.getVertexPosition(l,Vr),i.getVertexPosition(c,Hr);const u=mm(i,e,t,n,Gr,Vr,Hr,xu);if(u){const h=new F;sn.getBarycoord(xu,Gr,Vr,Hr,h),s&&(u.uv=sn.getInterpolatedAttribute(s,o,l,c,h,new Be)),r&&(u.uv1=sn.getInterpolatedAttribute(r,o,l,c,h,new Be)),a&&(u.normal=sn.getInterpolatedAttribute(a,o,l,c,h,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new F,materialIndex:0};sn.getNormal(Gr,Vr,Hr,d.normal),u.face=d,u.barycoord=h}return u}const Ks=new ct,_u=new ct,yu=new ct,gm=new ct,Mu=new qe,jr=new F,go=new Cn,Su=new qe,bo=new Rr;class bm extends xt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$l,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gt),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jr),this.boundingBox.expandByPoint(jr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Cn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jr),this.boundingSphere.expandByPoint(jr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),go.copy(this.boundingSphere),go.applyMatrix4(s),e.ray.intersectsSphere(go)!==!1&&(Su.copy(s).invert(),bo.copy(e.ray).applyMatrix4(Su),!(this.boundingBox!==null&&bo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,bo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===$l?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===gp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;_u.fromBufferAttribute(s.attributes.skinIndex,e),yu.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ks.copy(t),t.set(0,0,0,0)):(Ks.set(...t,1),t.set(0,0,0)),Ks.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=yu.getComponent(r);if(a!==0){const o=_u.getComponent(r);Mu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(gm.copy(Ks).applyMatrix4(Mu),a)}}return t.isVector4&&(t.w=Ks.w),t.applyMatrix4(this.bindMatrixInverse)}}class Nd extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Li extends Nt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=wt,u=wt,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const wu=new qe,vm=new qe;class cl{constructor(e=[],t=[]){this.uuid=Rn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:vm;wu.multiplyMatrices(o,t[r]),wu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new cl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Li(t,e,e,rn,dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Ge("Skeleton: No bone found with UUID:",r),a=new Nd),this.bones.push(a),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class yr extends Bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ds=new qe,Eu=new qe,Kr=[],Tu=new Gt,xm=new qe,Ys=new xt,Js=new Cn;class ll extends xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),Tu.copy(e.boundingBox).applyMatrix4(ds),this.boundingBox.union(Tu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),Js.copy(e.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(Js)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(n),e.ray.intersectsSphere(Js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ds),Eu.multiplyMatrices(n,ds),Ys.matrixWorld=Eu,Ys.raycast(e,Kr);for(let a=0,o=Kr.length;a<o;a++){const l=Kr[a];l.instanceId=r,l.object=this,t.push(l)}Kr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Li(new Float32Array(s*this.count),s,this.count,Ua,dn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Oi=new Cn,_m=new Be(.5,.5),Yr=new F;class ks{constructor(e=new kn,t=new kn,n=new kn,s=new kn,r=new kn,a=new kn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],v=r[9],b=r[10],p=r[11],S=r[12],x=r[13],g=r[14],_=r[15];if(s[0].setComponents(c-a,f-u,p-m,_-S).normalize(),s[1].setComponents(c+a,f+u,p+m,_+S).normalize(),s[2].setComponents(c+o,f+h,p+v,_+x).normalize(),s[3].setComponents(c-o,f-h,p-v,_-x).normalize(),n)s[4].setComponents(l,d,b,g).normalize(),s[5].setComponents(c-l,f-d,p-b,_-g).normalize();else if(s[4].setComponents(c-l,f-d,p-b,_-g).normalize(),t===Vn)s[5].setComponents(c+l,f+d,p+b,_+g).normalize();else if(t===xr)s[5].setComponents(l,d,b,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(e){Oi.center.set(0,0,0);const t=_m.distanceTo(e.center);return Oi.radius=.7071067811865476+t,Oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Yr.x=s.normal.x>0?e.max.x:e.min.x,Yr.y=s.normal.y>0?e.max.y:e.min.y,Yr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ud extends vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ea=new F,Ta=new F,Au=new qe,Zs=new Rr,Jr=new Cn,vo=new F,Ru=new F;class ul extends Et{constructor(e=new Qt,t=new Ud){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ea.fromBufferAttribute(t,s-1),Ta.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ea.distanceTo(Ta);e.setAttribute("lineDistance",new Kt(n,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(s),Jr.radius+=r,e.ray.intersectsSphere(Jr)===!1)return;Au.copy(s).invert(),Zs.copy(e.ray).applyMatrix4(Au);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=f,b=m-1;v<b;v+=c){const p=u.getX(v),S=u.getX(v+1),x=Zr(this,e,Zs,l,p,S,v);x&&t.push(x)}if(this.isLineLoop){const v=u.getX(m-1),b=u.getX(f),p=Zr(this,e,Zs,l,v,b,m-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=f,b=m-1;v<b;v+=c){const p=Zr(this,e,Zs,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=Zr(this,e,Zs,l,m-1,f,m-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Zr(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(Ea.fromBufferAttribute(o,s),Ta.fromBufferAttribute(o,r),t.distanceSqToSegment(Ea,Ta,vo,Ru)>n)return;vo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(vo);if(!(c<e.near||c>e.far))return{distance:c,point:Ru.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Cu=new F,Pu=new F;class ym extends ul{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Cu.fromBufferAttribute(t,s),Pu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Cu.distanceTo(Pu);e.setAttribute("lineDistance",new Kt(n,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Mm extends ul{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Fd extends vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Du=new qe,Tc=new Rr,$r=new Cn,Qr=new F;class Sm extends Et{constructor(e=new Qt,t=new Fd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(s),$r.radius+=r,e.ray.intersectsSphere($r)===!1)return;Du.copy(s).invert(),Tc.copy(e.ray).applyMatrix4(Du);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,v=f;m<v;m++){const b=c.getX(m);Qr.fromBufferAttribute(h,b),Lu(Qr,b,l,s,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let m=d,v=f;m<v;m++)Qr.fromBufferAttribute(h,m),Lu(Qr,m,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Lu(i,e,t,n,s,r,a){const o=Tc.distanceSqToPoint(i);if(o<t){const l=new F;Tc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class wm extends Nt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=wt,this.minFilter=wt,this.generateMipmaps=!1,this.needsUpdate=!0}}class kd extends Nt{constructor(e=[],t=Ki,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class oi extends Nt{constructor(e,t,n=Wn,s,r,a,o=wt,l=wt,c,u=ai,h=1){if(u!==ai&&u!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Em extends oi{constructor(e,t=Wn,n=Ki,s,r,a=wt,o=wt,l,c=ai){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Od extends Nt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ii extends Qt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(h,2));function m(v,b,p,S,x,g,_,y,w,M,T){const A=g/w,P=_/M,C=g/2,N=_/2,L=y/2,D=w+1,k=M+1;let z=0,X=0;const U=new F;for(let q=0;q<k;q++){const O=q*P-N;for(let Z=0;Z<D;Z++){const te=Z*A-C;U[v]=te*S,U[b]=O*x,U[p]=L,c.push(U.x,U.y,U.z),U[v]=0,U[b]=0,U[p]=y>0?1:-1,u.push(U.x,U.y,U.z),h.push(Z/w),h.push(1-q/M),z+=1}}for(let q=0;q<M;q++)for(let O=0;O<w;O++){const Z=d+O+D*q,te=d+O+D*(q+1),me=d+(O+1)+D*(q+1),oe=d+(O+1)+D*q;l.push(Z,te,oe),l.push(te,me,oe),X+=6}o.addGroup(f,X,T),f+=X,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ii(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class hl extends Qt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new F,u=new Be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const f=n+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(o,3)),this.setAttribute("uv",new Kt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class $i extends Qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,f=[],m=[],v=[],b=[];for(let p=0;p<u;p++){const S=p*d-a;for(let x=0;x<c;x++){const g=x*h-r;m.push(g,-S,0),v.push(0,0,1),b.push(x/o),b.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){const x=S+c*p,g=S+c*(p+1),_=S+1+c*(p+1),y=S+1+c*p;f.push(x,g,y),f.push(g,_,y)}this.setIndex(f),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $i(e.width,e.height,e.widthSegments,e.heightSegments)}}function Ns(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Iu(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Iu(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function $t(i){const e={};for(let t=0;t<i.length;t++){const n=Ns(i[t]);for(const s in n)e[s]=n[s]}return e}function Iu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Tm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const Wi={clone:Ns,merge:$t};var Am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class At extends vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Am,this.fragmentShader=Rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=Tm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new De().setHex(s.value);break;case"v2":this.uniforms[n].value=new Be().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Cm extends At{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Us extends vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vr,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Pn extends Us{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Pm extends vn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vr,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class Ac extends vn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vr,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Yc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zd extends vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Dm extends vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function yi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ma(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Lm(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Nu(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Im(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Os{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Nm extends Os{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eu,endingEnd:eu}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case tu:r=e,o=2*t-n;break;case nu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case tu:a=e,l=2*n-t;break;case nu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),v=m*m,b=v*m,p=-d*b+2*d*v-d*m,S=(1+d)*b+(-1.5-2*d)*v+(-.5+d)*m+1,x=(-1-f)*b+(1.5+f)*v+.5*m,g=f*b-f*v;for(let _=0;_!==o;++_)r[_]=p*a[u+_]+S*a[c+_]+x*a[l+_]+g*a[h+_];return r}}class Um extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}}class Fm extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class km extends Os{interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){const m=(n-t)/(s-t),v=1-m;for(let b=0;b!==o;++b)r[b]=a[c+b]*v+a[l+b]*m;return r}const d=o*2,f=e-1;for(let m=0;m!==o;++m){const v=a[c+m],b=a[l+m],p=f*d+m*2,S=h[p],x=h[p+1],g=e*d+m*2,_=u[g],y=u[g+1],w=Bm(n,t,S,_,s);r[m]=Gd(w,v,x,y,b)}return r}}function Gd(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Om(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Bm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){const o=Gd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;const l=Om(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Dn{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yi(t,this.TimeBufferType),this.values=yi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yi(e.times,Array),values:yi(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ma(e.settings)&&(n.settings={inTangents:yi(e.settings.inTangents,Array),outTangents:yi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Um(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new km(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case gr:t=this.InterpolantFactoryMethodDiscrete;break;case br:t=this.InterpolantFactoryMethodLinear;break;case ja:t=this.InterpolantFactoryMethodSmooth;break;case Ql:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return br;case this.InterpolantFactoryMethodSmooth:return ja;case this.InterpolantFactoryMethodBezier:return Ql}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ma(this.settings)&&(Uu(this.settings.inTangents,e),Uu(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Pp(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ja,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{const h=o*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){const v=t[h+m];if(v!==t[d+m]||v!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ma(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function Uu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=br;class Bs extends Dn{constructor(e,t,n){super(e,t,n)}}Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=gr;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;class Vd extends Dn{constructor(e,t,n,s){super(e,t,n,s)}}Vd.prototype.ValueTypeName="color";class Mr extends Dn{constructor(e,t,n,s){super(e,t,n,s)}}Mr.prototype.ValueTypeName="number";class zm extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let u=c+o;c!==u;c+=4)Xn.slerpFlat(r,0,a,c-o,a,c,l);return r}}class Sr extends Dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new zm(this.times,this.values,this.getValueSize(),e)}}Sr.prototype.ValueTypeName="quaternion";Sr.prototype.InterpolantFactoryMethodSmooth=void 0;class zs extends Dn{constructor(e,t,n){super(e,t,n)}}zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=gr;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;class Aa extends Dn{constructor(e,t,n,s){super(e,t,n,s)}}Aa.prototype.ValueTypeName="vector";class Gm{constructor(e="",t=-1,n=[],s=vp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Rn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Hm(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Dn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const u=Lm(l);l=Nu(l,1,u),c=Nu(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Mr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let d=s[h];d||(s[h]=d=[]),d.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Vm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Mr;case"vector":case"vector2":case"vector3":case"vector4":return Aa;case"color":return Vd;case"quaternion":return Sr;case"bool":case"boolean":return Bs;case"string":return zs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Hm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Vm(i.type);if(i.times===void 0){const n=[],s=[];Im(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ma(i.settings)&&(t.settings={inTangents:yi(i.settings.inTangents,Float32Array),outTangents:yi(i.settings.outTangents,Float32Array)}),t}const ii={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Fu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Fu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Fu(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Hd{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Wm=new Hd;class Gs{constructor(e){this.manager=e!==void 0?e:Wm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Gs.DEFAULT_MATERIAL_NAME="__DEFAULT";const $n={};class qm extends Error{constructor(e,t){super(e),this.response=t}}class dl extends Gs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ii.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if($n[e]!==void 0){$n[e].push({onLoad:t,onProgress:n,onError:s});return}$n[e]=[],$n[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ge("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=$n[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0;let v=0;const b=new ReadableStream({start(p){S();function S(){h.read().then(({done:x,value:g})=>{if(x)p.close();else{v+=g.byteLength;const _=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:f});for(let y=0,w=u.length;y<w;y++){const M=u[y];M.onProgress&&M.onProgress(_)}p.enqueue(g),S()}},x=>{p.error(x)})}}});return new Response(b)}else throw new qm(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{ii.add(`file:${e}`,c);const u=$n[e];delete $n[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{const u=$n[e];if(u===void 0)throw this.manager.itemError(e),c;delete $n[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const fs=new WeakMap;class Xm extends Gs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ii.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=fs.get(a);h===void 0&&(h=[],fs.set(a,h)),h.push({onLoad:t,onError:s})}return a}const o=_r("img");function l(){u(),t&&t(this);const h=fs.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}fs.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),ii.remove(`image:${e}`);const d=fs.get(this)||[];for(let f=0;f<d.length;f++){const m=d[f];m.onError&&m.onError(h)}fs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ii.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class Wd extends Gs{constructor(e){super(e)}load(e,t,n,s){const r=new Nt,a=new Xm(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class ka extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class fl extends ka{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const xo=new qe,ku=new F,Ou=new F;class pl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=nn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;ku.setFromMatrixPosition(e.matrixWorld),t.position.copy(ku),Ou.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ou),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){xo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xo,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===xr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(xo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ea=new F,ta=new Xn,Nn=new F;class qd extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ea,ta,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,ta,Nn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ea,ta,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,ta,Nn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const vi=new F,Bu=new Be,zu=new Be;class Xt extends qd{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vi.x,vi.y).multiplyScalar(-e/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-e/vi.z)}getViewSize(e,t){return this.getViewBounds(e,Bu,zu),t.subVectors(zu,Bu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ur*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class jm extends pl{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Is*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Km extends ka{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new jm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Ym extends pl{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0}}class ml extends ka{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ym}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class ui extends qd{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Jm extends pl{constructor(){super(new ui(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class gl extends ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Jm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class dr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const _o=new WeakMap;class Zm extends Gs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ge("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ge("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ii.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{_o.has(a)===!0?(s&&s(_o.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ii.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),_o.set(l,c),ii.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ii.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ps=-90,ms=1;class $m extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Xt(ps,ms,e,t);s.layers=this.layers,this.add(s);const r=new Xt(ps,ms,e,t);r.layers=this.layers,this.add(r);const a=new Xt(ps,ms,e,t);a.layers=this.layers,this.add(a);const o=new Xt(ps,ms,e,t);o.layers=this.layers,this.add(o);const l=new Xt(ps,ms,e,t);l.layers=this.layers,this.add(l);const c=new Xt(ps,ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let b=!1;e.isWebGLRenderer===!0?b=e.state.buffers.depth.getReversed():b=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Qm extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const bl="\\[\\]\\.:\\/",eg=new RegExp("["+bl+"]","g"),vl="[^"+bl+"]",tg="[^"+bl.replace("\\.","")+"]",ng=/((?:WC+[\/:])*)/.source.replace("WC",vl),ig=/(WCOD+)?/.source.replace("WCOD",tg),sg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vl),rg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vl),ag=new RegExp("^"+ng+ig+sg+rg+"$"),og=["material","materials","bones","map"];class cg{constructor(e,t,n){const s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class gt{constructor(e,t,n){this.path=t,this.parsedPath=n||gt.parseTrackName(t),this.node=gt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new gt.Composite(e,t,n):new gt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(eg,"")}static parseTrackName(e){const t=ag.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);og.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=gt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}gt.Composite=cg;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Gu=new qe;class xl{constructor(e,t,n=0,s=1/0){this.ray=new Rr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new al,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Gu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gu),this}intersectObject(e,t=!0,n=[]){return Rc(e,this,n,t),n.sort(Vu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Rc(e[s],this,n,t);return n.sort(Vu),n}}function Vu(i,e){return i.distance-e.distance}function Rc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Rc(r[a],e,t,!0)}}const Nl=class Nl{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Nl.prototype.isMatrix2=!0;let Hu=Nl;const Wu=new Be;class lg{constructor(e=new Be(1/0,1/0),t=new Be(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Wu.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wu).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}function qu(i,e,t,n){const s=ug(n);switch(t){case wd:return i*e;case Ua:return i*e/s.components*s.byteLength;case el:return i*e/s.components*s.byteLength;case Ji:return i*e*2/s.components*s.byteLength;case tl:return i*e*2/s.components*s.byteLength;case Ed:return i*e*3/s.components*s.byteLength;case rn:return i*e*4/s.components*s.byteLength;case nl:return i*e*4/s.components*s.byteLength;case ha:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fa:case pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jo:case $o:return Math.max(i,16)*Math.max(e,8)/4;case Yo:case Zo:return Math.max(i,8)*Math.max(e,8)/2;case Qo:case ec:case nc:case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case tc:case ya:case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case dc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case vc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xc:case _c:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Mc:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ma:case wc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ug(i){switch(i){case nn:case _d:return{byteLength:1,components:1};case Yi:case yd:case Yt:return{byteLength:2,components:1};case $c:case Qc:return{byteLength:2,components:4};case Wn:case Zc:case dn:return{byteLength:4,components:1};case Md:case Sd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kc}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Xd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function hg(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){const m=h[d],v=h[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){const v=h[f];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var dg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fg=`#ifdef USE_ALPHAHASH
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
#endif`,pg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vg=`#ifdef USE_AOMAP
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
#endif`,xg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_g=`#ifdef USE_BATCHING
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
#endif`,yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Eg=`#ifdef USE_IRIDESCENCE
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
#endif`,Tg=`#ifdef USE_BUMPMAP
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
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ug=`#define PI 3.141592653589793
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
} // validated`,Fg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kg=`vec3 transformedNormal = objectNormal;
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
#endif`,Og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Xg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kg=`#ifdef USE_ENVMAP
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
#endif`,Yg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qg=`#ifdef USE_GRADIENTMAP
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
}`,e0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l0=`PhysicalMaterial material;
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
#endif`,u0=`uniform sampler2D dfgLUT;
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
}`,h0=`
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p0=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M0=`#if defined( USE_POINTS_UV )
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
#endif`,S0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,A0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`#ifdef USE_MORPHTARGETS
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
#endif`,C0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,U0=`#ifdef USE_NORMALMAP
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
#endif`,F0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z0=`float getShadowMask() {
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
}`,$0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,eb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tb=`#ifdef USE_SKINNING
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
#endif`,nb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ib=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ab=`#ifdef USE_TRANSMISSION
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
#endif`,ob=`#ifdef USE_TRANSMISSION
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
#endif`,cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const db=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fb=`uniform sampler2D t2D;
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
}`,pb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vb=`#include <common>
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
}`,xb=`#if DEPTH_PACKING == 3200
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
}`,_b=`#define DISTANCE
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
}`,yb=`#define DISTANCE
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
}`,Mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wb=`uniform float scale;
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
}`,Eb=`uniform vec3 diffuse;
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
}`,Tb=`#include <common>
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
}`,Ab=`uniform vec3 diffuse;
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
}`,Rb=`#define LAMBERT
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
}`,Cb=`#define LAMBERT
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
}`,Pb=`#define MATCAP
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
}`,Db=`#define MATCAP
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
}`,Lb=`#define NORMAL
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
}`,Ib=`#define NORMAL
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
}`,Nb=`#define PHONG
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
}`,Ub=`#define PHONG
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
}`,Fb=`#define STANDARD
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
}`,kb=`#define STANDARD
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
}`,Ob=`#define TOON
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
}`,Bb=`#define TOON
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
}`,zb=`uniform float size;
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
}`,Gb=`uniform vec3 diffuse;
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
}`,Vb=`#include <common>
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
}`,Hb=`uniform vec3 color;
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
}`,Wb=`uniform float rotation;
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
}`,qb=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:dg,alphahash_pars_fragment:fg,alphamap_fragment:pg,alphamap_pars_fragment:mg,alphatest_fragment:gg,alphatest_pars_fragment:bg,aomap_fragment:vg,aomap_pars_fragment:xg,batching_pars_vertex:_g,batching_vertex:yg,begin_vertex:Mg,beginnormal_vertex:Sg,bsdfs:wg,iridescence_fragment:Eg,bumpmap_pars_fragment:Tg,clipping_planes_fragment:Ag,clipping_planes_pars_fragment:Rg,clipping_planes_pars_vertex:Cg,clipping_planes_vertex:Pg,color_fragment:Dg,color_pars_fragment:Lg,color_pars_vertex:Ig,color_vertex:Ng,common:Ug,cube_uv_reflection_fragment:Fg,defaultnormal_vertex:kg,displacementmap_pars_vertex:Og,displacementmap_vertex:Bg,emissivemap_fragment:zg,emissivemap_pars_fragment:Gg,colorspace_fragment:Vg,colorspace_pars_fragment:Hg,envmap_fragment:Wg,envmap_common_pars_fragment:qg,envmap_pars_fragment:Xg,envmap_pars_vertex:jg,envmap_physical_pars_fragment:s0,envmap_vertex:Kg,fog_vertex:Yg,fog_pars_vertex:Jg,fog_fragment:Zg,fog_pars_fragment:$g,gradientmap_pars_fragment:Qg,lightmap_pars_fragment:e0,lights_lambert_fragment:t0,lights_lambert_pars_fragment:n0,lights_pars_begin:i0,lights_toon_fragment:r0,lights_toon_pars_fragment:a0,lights_phong_fragment:o0,lights_phong_pars_fragment:c0,lights_physical_fragment:l0,lights_physical_pars_fragment:u0,lights_fragment_begin:h0,lights_fragment_maps:d0,lights_fragment_end:f0,lightprobes_pars_fragment:p0,logdepthbuf_fragment:m0,logdepthbuf_pars_fragment:g0,logdepthbuf_pars_vertex:b0,logdepthbuf_vertex:v0,map_fragment:x0,map_pars_fragment:_0,map_particle_fragment:y0,map_particle_pars_fragment:M0,metalnessmap_fragment:S0,metalnessmap_pars_fragment:w0,morphinstance_vertex:E0,morphcolor_vertex:T0,morphnormal_vertex:A0,morphtarget_pars_vertex:R0,morphtarget_vertex:C0,normal_fragment_begin:P0,normal_fragment_maps:D0,normal_pars_fragment:L0,normal_pars_vertex:I0,normal_vertex:N0,normalmap_pars_fragment:U0,clearcoat_normal_fragment_begin:F0,clearcoat_normal_fragment_maps:k0,clearcoat_pars_fragment:O0,iridescence_pars_fragment:B0,opaque_fragment:z0,packing:G0,premultiplied_alpha_fragment:V0,project_vertex:H0,dithering_fragment:W0,dithering_pars_fragment:q0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:j0,shadowmap_pars_fragment:K0,shadowmap_pars_vertex:Y0,shadowmap_vertex:J0,shadowmask_pars_fragment:Z0,skinbase_vertex:$0,skinning_pars_vertex:Q0,skinning_vertex:eb,skinnormal_vertex:tb,specularmap_fragment:nb,specularmap_pars_fragment:ib,tonemapping_fragment:sb,tonemapping_pars_fragment:rb,transmission_fragment:ab,transmission_pars_fragment:ob,uv_pars_fragment:cb,uv_pars_vertex:lb,uv_vertex:ub,worldpos_vertex:hb,background_vert:db,background_frag:fb,backgroundCube_vert:pb,backgroundCube_frag:mb,cube_vert:gb,cube_frag:bb,depth_vert:vb,depth_frag:xb,distance_vert:_b,distance_frag:yb,equirect_vert:Mb,equirect_frag:Sb,linedashed_vert:wb,linedashed_frag:Eb,meshbasic_vert:Tb,meshbasic_frag:Ab,meshlambert_vert:Rb,meshlambert_frag:Cb,meshmatcap_vert:Pb,meshmatcap_frag:Db,meshnormal_vert:Lb,meshnormal_frag:Ib,meshphong_vert:Nb,meshphong_frag:Ub,meshphysical_vert:Fb,meshphysical_frag:kb,meshtoon_vert:Ob,meshtoon_frag:Bb,points_vert:zb,points_frag:Gb,shadow_vert:Vb,shadow_frag:Hb,sprite_vert:Wb,sprite_frag:qb},Me={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},On={basic:{uniforms:$t([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:$t([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:$t([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:$t([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:$t([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new De(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:$t([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:$t([Me.points,Me.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:$t([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:$t([Me.common,Me.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:$t([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:$t([Me.sprite,Me.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:$t([Me.common,Me.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:$t([Me.lights,Me.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};On.physical={uniforms:$t([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const na={r:0,b:0,g:0},Xb=new qe,jd=new Ze;jd.set(-1,0,0,0,1,0,0,0,1);function jb(i,e,t,n,s,r){const a=new De(0);let o=s===!0?0:1,l,c,u=null,h=0,d=null;function f(S){let x=S.isScene===!0?S.background:null;if(x&&x.isTexture){const g=S.backgroundBlurriness>0;x=e.get(x,g)}return x}function m(S){let x=!1;const g=f(S);g===null?b(a,o):g&&g.isColor&&(b(g,1),x=!0);const _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(S,x){const g=f(x);g&&(g.isCubeTexture||g.mapping===Na)?(c===void 0&&(c=new xt(new Ii(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:Ns(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,y,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Xb.makeRotationFromEuler(x.backgroundRotation)).transpose(),g.isCubeTexture&&g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jd),c.material.toneMapped=at.getTransfer(g.colorSpace)!==pt,(u!==g||h!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,h=g.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new xt(new $i(2,2),new At({name:"BackgroundMaterial",uniforms:Ns(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=at.getTransfer(g.colorSpace)!==pt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||h!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,h=g.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function b(S,x){S.getRGB(na,Bd(i)),t.buffers.color.setClear(na.r,na.g,na.b,x,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,x=1){a.set(S),o=x,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,b(a,o)},render:m,addToRenderList:v,dispose:p}}function Kb(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(P,C,N,L,D){let k=!1;const z=h(P,L,N,C);r!==z&&(r=z,c(r.object)),k=f(P,L,N,D),k&&m(P,L,N,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,g(P,C,N,L),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function h(P,C,N,L){const D=L.wireframe===!0;let k=n[C.id];k===void 0&&(k={},n[C.id]=k);const z=P.isInstancedMesh===!0?P.id:0;let X=k[z];X===void 0&&(X={},k[z]=X);let U=X[N.id];U===void 0&&(U={},X[N.id]=U);let q=U[D];return q===void 0&&(q=d(l()),U[D]=q),q}function d(P){const C=[],N=[],L=[];for(let D=0;D<t;D++)C[D]=0,N[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:L,object:P,attributes:{},index:null}}function f(P,C,N,L){const D=r.attributes,k=C.attributes;let z=0;const X=N.getAttributes();for(const U in X)if(X[U].location>=0){const O=D[U];let Z=k[U];if(Z===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor)),O===void 0||O.attribute!==Z||Z&&O.data!==Z.data)return!0;z++}return r.attributesNum!==z||r.index!==L}function m(P,C,N,L){const D={},k=C.attributes;let z=0;const X=N.getAttributes();for(const U in X)if(X[U].location>=0){let O=k[U];O===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(O=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(O=P.instanceColor));const Z={};Z.attribute=O,O&&O.data&&(Z.data=O.data),D[U]=Z,z++}r.attributes=D,r.attributesNum=z,r.index=L}function v(){const P=r.newAttributes;for(let C=0,N=P.length;C<N;C++)P[C]=0}function b(P){p(P,0)}function p(P,C){const N=r.newAttributes,L=r.enabledAttributes,D=r.attributeDivisors;N[P]=1,L[P]===0&&(i.enableVertexAttribArray(P),L[P]=1),D[P]!==C&&(i.vertexAttribDivisor(P,C),D[P]=C)}function S(){const P=r.newAttributes,C=r.enabledAttributes;for(let N=0,L=C.length;N<L;N++)C[N]!==P[N]&&(i.disableVertexAttribArray(N),C[N]=0)}function x(P,C,N,L,D,k,z){z===!0?i.vertexAttribIPointer(P,C,N,D,k):i.vertexAttribPointer(P,C,N,L,D,k)}function g(P,C,N,L){v();const D=L.attributes,k=N.getAttributes(),z=C.defaultAttributeValues;for(const X in k){const U=k[X];if(U.location>=0){let q=D[X];if(q===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),q!==void 0){const O=q.normalized,Z=q.itemSize,te=e.get(q);if(te===void 0)continue;const me=te.buffer,oe=te.type,ue=te.bytesPerElement,H=oe===i.INT||oe===i.UNSIGNED_INT||q.gpuType===Zc;if(q.isInterleavedBufferAttribute){const j=q.data,ae=j.stride,de=q.offset;if(j.isInstancedInterleavedBuffer){for(let ce=0;ce<U.locationSize;ce++)p(U.location+ce,j.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ce=0;ce<U.locationSize;ce++)b(U.location+ce);i.bindBuffer(i.ARRAY_BUFFER,me);for(let ce=0;ce<U.locationSize;ce++)x(U.location+ce,Z/U.locationSize,oe,O,ae*ue,(de+Z/U.locationSize*ce)*ue,H)}else{if(q.isInstancedBufferAttribute){for(let j=0;j<U.locationSize;j++)p(U.location+j,q.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let j=0;j<U.locationSize;j++)b(U.location+j);i.bindBuffer(i.ARRAY_BUFFER,me);for(let j=0;j<U.locationSize;j++)x(U.location+j,Z/U.locationSize,oe,O,Z*ue,Z/U.locationSize*j*ue,H)}}else if(z!==void 0){const O=z[X];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(U.location,O);break;case 3:i.vertexAttrib3fv(U.location,O);break;case 4:i.vertexAttrib4fv(U.location,O);break;default:i.vertexAttrib1fv(U.location,O)}}}}S()}function _(){T();for(const P in n){const C=n[P];for(const N in C){const L=C[N];for(const D in L){const k=L[D];for(const z in k)u(k[z].object),delete k[z];delete L[D]}}delete n[P]}}function y(P){if(n[P.id]===void 0)return;const C=n[P.id];for(const N in C){const L=C[N];for(const D in L){const k=L[D];for(const z in k)u(k[z].object),delete k[z];delete L[D]}}delete n[P.id]}function w(P){for(const C in n){const N=n[C];for(const L in N){const D=N[L];if(D[P.id]===void 0)continue;const k=D[P.id];for(const z in k)u(k[z].object),delete k[z];delete D[P.id]}}}function M(P){for(const C in n){const N=n[C],L=P.isInstancedMesh===!0?P.id:0,D=N[L];if(D!==void 0){for(const k in D){const z=D[k];for(const X in z)u(z[X].object),delete z[X];delete D[k]}delete N[L],Object.keys(N).length===0&&delete n[C]}}}function T(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:A,dispose:_,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:b,disableUnusedAttributes:S}}function Yb(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Jb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==rn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const M=w===Yt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==nn&&w!==dn&&!M&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ge("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),b=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:b,maxAttributes:p,maxVertexUniforms:S,maxVaryings:x,maxFragmentUniforms:g,maxSamples:_,samples:y}}function Zb(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new kn,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const m=h.clippingPlanes,v=h.clipIntersection,b=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!b)r?u(null):c();else{const S=r?0:n,x=S*4;let g=p.clippingState||null;l.value=g,g=u(m,d,x,f);for(let _=0;_!==x;++_)g[_]=t[_];p.clippingState=g,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,m){const v=h!==null?h.length:0;let b=null;if(v!==0){if(b=l.value,m!==!0||b===null){const p=f+v*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(b===null||b.length<p)&&(b=new Float32Array(p));for(let x=0,g=f;x!==v;++x,g+=4)a.copy(h[x]).applyMatrix4(S,o),a.normal.toArray(b,g),b[g+3]=a.constant}l.value=b,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,b}}const _s=4,$b=6,Qb=20,ev=256,$s=new ui,Xu=new De;let yo=null,Mo=0,So=0,wo=!1;const tv=new F,Bi=new F;class Cc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=tv}=r;yo=this._renderer.getRenderTarget(),Mo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel(),wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(yo,Mo,So),this._renderer.xr.enabled=wo,e.scissorTest=!1,gs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ki||e.mapping===Ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yo=this._renderer.getRenderTarget(),Mo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel(),wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Tt,minFilter:Tt,generateMipmaps:!1,type:Yt,format:rn,colorSpace:fn,depthBuffer:!1},s=ju(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ju(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=nv(r)),this._blurMaterial=sv(r,e,t),this._ggxMaterial=iv(r,e,t)}return s}_compileMaterial(e){const t=new xt(new Qt,e);this._renderer.compile(t,$s)}_sceneToCubeUV(e,t,n,s,r){const l=new Xt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Xu),h.toneMapping=Hn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new xt(new Ii,new Ti({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1})));const v=this._backgroundBox,b=v.material;let p=!1;const S=e.background;S?S.isColor&&(b.color.copy(S),e.background=null,p=!0):(b.color.copy(Xu),p=!0);for(let x=0;x<6;x++){const g=x%3;g===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[x],r.y,r.z)):g===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[x]));const _=this._cubeSize;gs(s,g*_,x>2?_:0,_,_),h.setRenderTarget(s),p&&h.render(v,l),h.render(e,l)}h.toneMapping=f,h.autoClear=d,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ki||e.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ku());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;gs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,$s)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),d=c*1.25,f=h*d,{_lodMax:m}=this,v=this._sizeLods[n],b=3*v*(n>m-_s?n-m+_s:0),p=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=m-t,gs(r,b,p,3*v,2*v),s.setRenderTarget(r),s.render(o,$s),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-n,gs(e,b,p,3*v,2*v),s.setRenderTarget(e),s.render(o,$s)}_blur(e,t,n,s){const r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,a),this._blurPass(r,e,n,n,a)}_blurPass(e,t,n,s,r){const a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;const c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;const u=this._sizeLods[s],h=3*u*(s>this._lodMax-_s?s-this._lodMax+_s:0),d=4*(this._cubeSize-u);gs(t,h,d,3*u,2*u),a.setRenderTarget(t),a.render(l,$s)}}function nv(i){const e=[],t=[];let n=i;const s=i-_s+1+$b;for(let r=0;r<s;r++){const a=Math.pow(2,n);e.push(a);const o=1/(a-2),l=-o,c=1+o,u=[l,l,c,l,c,c,l,l,c,c,l,c],h=6,d=6,f=3,m=new Float32Array(f*d*h),v=new Float32Array(f*d*h);for(let p=0;p<h;p++){const S=p%3*2/3-1,x=p>2?0:-1,g=[S,x,0,S+2/3,x,0,S+2/3,x+1,0,S,x,0,S+2/3,x+1,0,S,x+1,0];m.set(g,f*d*p);for(let _=0;_<d;_++){const y=u[_*2]*2-1,w=u[_*2+1]*2-1;p===0?Bi.set(1,w,y):p===1?Bi.set(-y,1,-w):p===2?Bi.set(-y,w,1):p===3?Bi.set(-1,w,-y):p===4?Bi.set(-y,-1,w):Bi.set(y,w,-1),Bi.toArray(v,(p*d+_)*f)}}const b=new Qt;b.setAttribute("position",new Bt(m,f)),b.setAttribute("outputDirection",new Bt(v,f)),t.push(new xt(b,null)),n>_s&&n--}return{lodMeshes:t,sizeLods:e}}function ju(i,e,t){const n=new Lt(i,e,t);return n.texture.mapping=Na,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function iv(i,e,t){return new At({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:ev,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Oa(),fragmentShader:`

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
		`,blending:Ot,depthTest:!1,depthWrite:!1})}function sv(i,e,t){return new At({name:"SphericalGaussianBlur",defines:{SAMPLES:Qb,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Oa(),fragmentShader:`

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
		`,blending:Ot,depthTest:!1,depthWrite:!1})}function Ku(){return new At({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oa(),fragmentShader:`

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
		`,blending:Ot,depthTest:!1,depthWrite:!1})}function Yu(){return new At({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ot,depthTest:!1,depthWrite:!1})}function Oa(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Kd extends Lt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new kd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ii(5,5,5),r=new At({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Ot});r.uniforms.tEquirect.value=t;const a=new xt(s,r),o=t.minFilter;return t.minFilter===Gn&&(t.minFilter=Tt),new $m(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}function rv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===qa||f===Xa)if(e.has(d)){const m=e.get(d).texture;return o(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const v=new Kd(m.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){const f=d.mapping,m=f===qa||f===Xa,v=f===Ki||f===Ds;if(m||v){let b=t.get(d);const p=b!==void 0?b.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Cc(i)),b=m?n.fromEquirectangular(d,b):n.fromCubemap(d,b),b.texture.pmremVersion=d.pmremVersion,t.set(d,b),b.texture;if(b!==void 0)return b.texture;{const S=d.image;return m&&S&&S.height>0||v&&S&&l(S)?(n===null&&(n=new Cc(i)),b=m?n.fromEquirectangular(d):n.fromCubemap(d),b.texture.pmremVersion=d.pmremVersion,t.set(d,b),d.addEventListener("dispose",u),b.texture):null}}}return d}function o(d,f){return f===qa?d.mapping=Ki:f===Xa&&(d.mapping=Ds),d}function l(d){let f=0;const m=6;for(let v=0;v<m;v++)d[v]!==void 0&&f++;return f===m}function c(d){const f=d.target;f.removeEventListener("dispose",c);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(d){const f=d.target;f.removeEventListener("dispose",u);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function av(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ts("WebGLRenderer: "+n+" extension not supported."),s}}}function ov(i,e,t,n){const s={},r=new WeakMap;function a(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(h){const d=[],f=h.index,m=h.attributes.position;let v=0;if(m===void 0)return;if(f!==null){const S=f.array;v=f.version;for(let x=0,g=S.length;x<g;x+=3){const _=S[x+0],y=S[x+1],w=S[x+2];d.push(_,y,y,w,w,_)}}else{const S=m.array;v=m.version;for(let x=0,g=S.length/3-1;x<g;x+=3){const _=x+0,y=x+1,w=x+2;d.push(_,y,y,w,w,_)}}const b=new(m.count>=65535?Id:Ld)(d,1);b.version=v;const p=r.get(h);p&&e.remove(p),r.set(h,b)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function cv(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let v=0;for(let b=0;b<f;b++)v+=d[b];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function lv(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function uv(i,e,t){const n=new WeakMap,s=new ct;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let A=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",A)};var f=A;d!==void 0&&d.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let g=0;m===!0&&(g=1),v===!0&&(g=2),b===!0&&(g=3);let _=o.attributes.position.count*g,y=1;_>e.maxTextureSize&&(y=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const w=new Float32Array(_*y*4*h),M=new Cd(w,_,y,h);M.type=dn,M.needsUpdate=!0;const T=g*4;for(let P=0;P<h;P++){const C=p[P],N=S[P],L=x[P],D=_*y*4*P;for(let k=0;k<C.count;k++){const z=k*T;m===!0&&(s.fromBufferAttribute(C,k),w[D+z+0]=s.x,w[D+z+1]=s.y,w[D+z+2]=s.z,w[D+z+3]=0),v===!0&&(s.fromBufferAttribute(N,k),w[D+z+4]=s.x,w[D+z+5]=s.y,w[D+z+6]=s.z,w[D+z+7]=0),b===!0&&(s.fromBufferAttribute(L,k),w[D+z+8]=s.x,w[D+z+9]=s.y,w[D+z+10]=s.z,w[D+z+11]=L.itemSize===4?s.w:1)}}d={count:h,texture:M,size:new Be(_,y)},n.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let b=0;b<c.length;b++)m+=c[b];const v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function hv(i,e,t,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const dv={[dd]:"LINEAR_TONE_MAPPING",[fd]:"REINHARD_TONE_MAPPING",[pd]:"CINEON_TONE_MAPPING",[Jc]:"ACES_FILMIC_TONE_MAPPING",[gd]:"AGX_TONE_MAPPING",[bd]:"NEUTRAL_TONE_MAPPING",[md]:"CUSTOM_TONE_MAPPING"};function fv(i,e,t,n,s,r){const a=new Lt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const c=new Qt;c.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Kt([0,2,0,0,2,0],2));const u=new Cm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new xt(c,u),d=new ui(-1,1,1,-1,0,1);let f=null,m=null,v=!1,b,p=null,S=[],x=!1;this.setSize=function(g,_){a.setSize(g,_),o!==null&&o.setSize(g,_),l!==null&&l.setSize(g,_);for(let y=0;y<S.length;y++){const w=S[y];w.setSize&&w.setSize(g,_)}},this.setEffects=function(g){S=g,x=S.length>0&&S[0].isRenderPass===!0;const _=a.width,y=a.height;S.length>0&&o===null&&(o=new Lt(_,y,{type:Yt,depthBuffer:!1,stencilBuffer:!1}),l=new Lt(_,y,{type:Yt,depthBuffer:!1,stencilBuffer:!1}));for(let w=0;w<S.length;w++){const M=S[w];M.setSize&&M.setSize(_,y)}},this.begin=function(g,_){if(v||g.toneMapping===Hn&&S.length===0)return!1;if(p=_,_!==null){const y=_.width,w=_.height;(a.width!==y||a.height!==w)&&this.setSize(y,w)}return x===!1&&g.setRenderTarget(a),b=g.toneMapping,g.toneMapping=Hn,!0},this.hasRenderPass=function(){return x},this.end=function(g,_){g.toneMapping=b,v=!0;let y=a,w=o;for(let M=0;M<S.length;M++){const T=S[M];T.enabled!==!1&&(T.render(g,w,y,_),T.needsSwap!==!1&&(y=w,w=w===o?l:o))}if(f!==g.outputColorSpace||m!==g.toneMapping){f=g.outputColorSpace,m=g.toneMapping,u.defines={},at.getTransfer(f)===pt&&(u.defines.SRGB_TRANSFER="");const M=dv[m];M&&(u.defines[M]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,g.setRenderTarget(p),g.render(h,d),p=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}const Yd=new Nt,Pc=new oi(1,1),Jd=new Cd,Zd=new Pd,$d=new kd,Ju=[],Zu=[],$u=new Float32Array(16),Qu=new Float32Array(9),eh=new Float32Array(4);function Vs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Ju[s];if(r===void 0&&(r=new Float32Array(s),Ju[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ba(i,e){let t=Zu[e];t===void 0&&(t=new Int32Array(e),Zu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function pv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function gv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function bv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function vv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;eh.set(n),i.uniformMatrix2fv(this.addr,!1,eh),Ft(t,n)}}function xv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;Qu.set(n),i.uniformMatrix3fv(this.addr,!1,Qu),Ft(t,n)}}function _v(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;$u.set(n),i.uniformMatrix4fv(this.addr,!1,$u),Ft(t,n)}}function yv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Mv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function Sv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function wv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function Ev(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Tv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function Av(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function Rv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function Cv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Pc.compareFunction=t.isReversedDepthBuffer()?il:Ar,r=Pc):r=Yd,t.setTexture2D(e||r,s)}function Pv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Zd,s)}function Dv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||$d,s)}function Lv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Jd,s)}function Iv(i){switch(i){case 5126:return pv;case 35664:return mv;case 35665:return gv;case 35666:return bv;case 35674:return vv;case 35675:return xv;case 35676:return _v;case 5124:case 35670:return yv;case 35667:case 35671:return Mv;case 35668:case 35672:return Sv;case 35669:case 35673:return wv;case 5125:return Ev;case 36294:return Tv;case 36295:return Av;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Cv;case 35679:case 36299:case 36307:return Pv;case 35680:case 36300:case 36308:case 36293:return Dv;case 36289:case 36303:case 36311:case 36292:return Lv}}function Nv(i,e){i.uniform1fv(this.addr,e)}function Uv(i,e){const t=Vs(e,this.size,2);i.uniform2fv(this.addr,t)}function Fv(i,e){const t=Vs(e,this.size,3);i.uniform3fv(this.addr,t)}function kv(i,e){const t=Vs(e,this.size,4);i.uniform4fv(this.addr,t)}function Ov(i,e){const t=Vs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Bv(i,e){const t=Vs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function zv(i,e){const t=Vs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Gv(i,e){i.uniform1iv(this.addr,e)}function Vv(i,e){i.uniform2iv(this.addr,e)}function Hv(i,e){i.uniform3iv(this.addr,e)}function Wv(i,e){i.uniform4iv(this.addr,e)}function qv(i,e){i.uniform1uiv(this.addr,e)}function Xv(i,e){i.uniform2uiv(this.addr,e)}function jv(i,e){i.uniform3uiv(this.addr,e)}function Kv(i,e){i.uniform4uiv(this.addr,e)}function Yv(i,e,t){const n=this.cache,s=e.length,r=Ba(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Pc:a=Yd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Jv(i,e,t){const n=this.cache,s=e.length,r=Ba(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Zd,r[a])}function Zv(i,e,t){const n=this.cache,s=e.length,r=Ba(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||$d,r[a])}function $v(i,e,t){const n=this.cache,s=e.length,r=Ba(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Jd,r[a])}function Qv(i){switch(i){case 5126:return Nv;case 35664:return Uv;case 35665:return Fv;case 35666:return kv;case 35674:return Ov;case 35675:return Bv;case 35676:return zv;case 5124:case 35670:return Gv;case 35667:case 35671:return Vv;case 35668:case 35672:return Hv;case 35669:case 35673:return Wv;case 5125:return qv;case 36294:return Xv;case 36295:return jv;case 36296:return Kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return Jv;case 35680:case 36300:case 36308:case 36293:return Zv;case 36289:case 36303:case 36311:case 36292:return $v}}class ex{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Iv(t.type)}}class tx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qv(t.type)}}class nx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Eo=/(\w+)(\])?(\[|\.)?/g;function th(i,e){i.seq.push(e),i.map[e.id]=e}function ix(i,e,t){const n=i.name,s=n.length;for(Eo.lastIndex=0;;){const r=Eo.exec(n),a=Eo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){th(t,c===void 0?new ex(o,i,e):new tx(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new nx(o),th(t,h)),t=h}}}class ga{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ix(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function nh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const sx=37297;let rx=0;function ax(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const ih=new Ze;function ox(i){at._getMatrix(ih,at.workingColorSpace,i);const e=`mat3( ${ih.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case Sa:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ax(i.getShaderSource(e),o)}else return r}function cx(i,e){const t=ox(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const lx={[dd]:"Linear",[fd]:"Reinhard",[pd]:"Cineon",[Jc]:"ACESFilmic",[gd]:"AgX",[bd]:"Neutral",[md]:"Custom"};function ux(i,e){const t=lx[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ia=new F;function hx(){at.getLuminanceCoefficients(ia);const i=ia.x.toFixed(4),e=ia.y.toFixed(4),t=ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function fx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function px(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function rr(i){return i!==""}function rh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ah(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dc(i){return i.replace(mx,bx)}const gx=new Map;function bx(i,e){let t=et[e];if(t===void 0){const n=gx.get(e);if(n!==void 0)t=et[n],Ge('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Dc(t)}const vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oh(i){return i.replace(vx,xx)}function xx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ch(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const _x={[cr]:"SHADOWMAP_TYPE_PCF",[ir]:"SHADOWMAP_TYPE_VSM"};function yx(i){return _x[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Mx={[Ki]:"ENVMAP_TYPE_CUBE",[Ds]:"ENVMAP_TYPE_CUBE",[Na]:"ENVMAP_TYPE_CUBE_UV"};function Sx(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Mx[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const wx={[Ds]:"ENVMAP_MODE_REFRACTION"};function Ex(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":wx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Tx={[Yc]:"ENVMAP_BLENDING_MULTIPLY",[pp]:"ENVMAP_BLENDING_MIX",[mp]:"ENVMAP_BLENDING_ADD"};function Ax(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Tx[i.combine]||"ENVMAP_BLENDING_NONE"}function Rx(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Cx(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=yx(t),c=Sx(t),u=Ex(t),h=Ax(t),d=Rx(t),f=dx(t),m=fx(r),v=s.createProgram();let b,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(rr).join(`
`),b.length>0&&(b+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(rr).join(`
`),p.length>0&&(p+=`
`)):(b=[ch(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),p=[ch(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hn?"#define TONE_MAPPING":"",t.toneMapping!==Hn?et.tonemapping_pars_fragment:"",t.toneMapping!==Hn?ux("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,cx("linearToOutputTexel",t.outputColorSpace),hx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rr).join(`
`)),a=Dc(a),a=rh(a,t),a=ah(a,t),o=Dc(o),o=rh(o,t),o=ah(o,t),a=oh(a),o=oh(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",t.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=S+b+a,g=S+p+o,_=nh(s,s.VERTEX_SHADER,x),y=nh(s,s.FRAGMENT_SHADER,g);s.attachShader(v,_),s.attachShader(v,y),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(P){if(i.debug.checkShaderErrors){const C=s.getProgramInfoLog(v)||"",N=s.getShaderInfoLog(_)||"",L=s.getShaderInfoLog(y)||"",D=C.trim(),k=N.trim(),z=L.trim();let X=!0,U=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,_,y);else{const q=sh(s,_,"vertex"),O=sh(s,y,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+D+`
`+q+`
`+O)}else D!==""?Ge("WebGLProgram: Program Info Log:",D):(k===""||z==="")&&(U=!1);U&&(P.diagnostics={runnable:X,programLog:D,vertexShader:{log:k,prefix:b},fragmentShader:{log:z,prefix:p}})}s.deleteShader(_),s.deleteShader(y),M=new ga(s,v),T=px(s,v)}let M;this.getUniforms=function(){return M===void 0&&w(this),M};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(v,sx)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=y,this}let Px=0;class Dx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Lx(e),t.set(e,n)),n}}class Lx{constructor(e){this.id=Px++,this.code=e,this.usedTimes=0}}function Ix(i){return i===Ji||i===ya||i===Ma}function Nx(i,e,t,n,s,r){const a=new al,o=new Dx,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer;let d=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return l.add(M),M===0?"uv":`uv${M}`}function v(M,T,A,P,C,N){const L=P.fog,D=C.geometry,k=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?P.environment:null,z=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,X=e.get(M.envMap||k,z),U=X&&X.mapping===Na?X.image.height:null,q=f[M.type];M.precision!==null&&(d=n.getMaxPrecision(M.precision),d!==M.precision&&Ge("WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const O=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Z=O!==void 0?O.length:0;let te=0;D.morphAttributes.position!==void 0&&(te=1),D.morphAttributes.normal!==void 0&&(te=2),D.morphAttributes.color!==void 0&&(te=3);let me,oe,ue,H;if(q){const yt=On[q];me=yt.vertexShader,oe=yt.fragmentShader}else{me=M.vertexShader,oe=M.fragmentShader;const yt=o.getVertexShaderStage(M),dt=o.getFragmentShaderStage(M);o.update(M,yt,dt),ue=yt.id,H=dt.id}const j=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),de=C.isInstancedMesh===!0,ce=C.isBatchedMesh===!0,ve=!!M.map,$e=!!M.matcap,Ce=!!X,je=!!M.aoMap,Ee=!!M.lightMap,We=!!M.bumpMap&&M.wireframe===!1,Qe=!!M.normalMap,lt=!!M.displacementMap,ie=!!M.emissiveMap,Q=!!M.metalnessMap,he=!!M.roughnessMap,B=M.anisotropy>0,nt=M.clearcoat>0,it=M.dispersion>0,I=M.retroreflectivity>0,E=M.iridescence>0,W=M.sheen>0,K=M.transmission>0,ee=B&&!!M.anisotropyMap,fe=nt&&!!M.clearcoatMap,pe=nt&&!!M.clearcoatNormalMap,ne=nt&&!!M.clearcoatRoughnessMap,re=E&&!!M.iridescenceMap,xe=E&&!!M.iridescenceThicknessMap,ke=W&&!!M.sheenColorMap,be=W&&!!M.sheenRoughnessMap,ge=!!M.specularMap,Le=!!M.specularColorMap,ze=!!M.specularIntensityMap,Ye=K&&!!M.transmissionMap,V=K&&!!M.thicknessMap,_e=!!M.gradientMap,se=!!M.alphaMap,ye=M.alphaTest>0,Te=!!M.alphaHash,le=!!M.extensions;let Ve=Hn;M.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ve=i.toneMapping);const Fe={shaderID:q,shaderType:M.type,shaderName:M.name,vertexShader:me,fragmentShader:oe,defines:M.defines,customVertexShaderID:ue,customFragmentShaderID:H,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:ce,batchingColor:ce&&C._colorsTexture!==null,instancing:de,instancingColor:de&&C.instanceColor!==null,instancingMorph:de&&C.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:ve,matcap:$e,envMap:Ce,envMapMode:Ce&&X.mapping,envMapCubeUVHeight:U,aoMap:je,lightMap:Ee,bumpMap:We,normalMap:Qe,displacementMap:lt,emissiveMap:ie,normalMapObjectSpace:Qe&&M.normalMapType===yp,normalMapTangentSpace:Qe&&M.normalMapType===vr,packedNormalMap:Qe&&M.normalMapType===vr&&Ix(M.normalMap.format),metalnessMap:Q,roughnessMap:he,anisotropy:B,anisotropyMap:ee,clearcoat:nt,clearcoatMap:fe,clearcoatNormalMap:pe,clearcoatRoughnessMap:ne,dispersion:it,retroreflection:I,iridescence:E,iridescenceMap:re,iridescenceThicknessMap:xe,sheen:W,sheenColorMap:ke,sheenRoughnessMap:be,specularMap:ge,specularColorMap:Le,specularIntensityMap:ze,transmission:K,transmissionMap:Ye,thicknessMap:V,gradientMap:_e,opaque:M.transparent===!1&&M.blending===lr&&M.alphaToCoverage===!1,alphaMap:se,alphaTest:ye,alphaHash:Te,combine:M.combine,mapUv:ve&&m(M.map.channel),aoMapUv:je&&m(M.aoMap.channel),lightMapUv:Ee&&m(M.lightMap.channel),bumpMapUv:We&&m(M.bumpMap.channel),normalMapUv:Qe&&m(M.normalMap.channel),displacementMapUv:lt&&m(M.displacementMap.channel),emissiveMapUv:ie&&m(M.emissiveMap.channel),metalnessMapUv:Q&&m(M.metalnessMap.channel),roughnessMapUv:he&&m(M.roughnessMap.channel),anisotropyMapUv:ee&&m(M.anisotropyMap.channel),clearcoatMapUv:fe&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:pe&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:re&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:be&&m(M.sheenRoughnessMap.channel),specularMapUv:ge&&m(M.specularMap.channel),specularColorMapUv:Le&&m(M.specularColorMap.channel),specularIntensityMapUv:ze&&m(M.specularIntensityMap.channel),transmissionMapUv:Ye&&m(M.transmissionMap.channel),thicknessMapUv:V&&m(M.thicknessMap.channel),alphaMapUv:se&&m(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Qe||B),vertexNormals:!!D.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(ve||se),fog:!!L,useFog:M.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||D.attributes.normal===void 0&&Qe===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ae,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:te,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:ve&&M.map.isVideoTexture===!0&&at.getTransfer(M.map.colorSpace)===pt,decodeVideoTextureEmissive:ie&&M.emissiveMap.isVideoTexture===!0&&at.getTransfer(M.emissiveMap.colorSpace)===pt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===tn,flipSided:M.side===jt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:le&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&M.extensions.multiDraw===!0||ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function b(M){const T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(const A in M.defines)T.push(A),T.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(p(T,M),S(T,M),T.push(i.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function p(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapCubeUVHeight),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.morphAttributeCount),M.push(T.numSunLights),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numSunLightShadows),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function S(M,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function x(M){const T=f[M.type];let A;if(T){const P=On[T];A=Wi.clone(P.uniforms)}else A=M.uniforms;return A}function g(M,T){let A=u.get(T);return A!==void 0?++A.usedTimes:(A=new Cx(i,T,M,s),c.push(A),u.set(T,A)),A}function _(M){if(--M.usedTimes===0){const T=c.indexOf(M);c[T]=c[c.length-1],c.pop(),u.delete(M.cacheKey),M.destroy()}}function y(M){o.remove(M)}function w(){o.dispose()}return{getParameters:v,getProgramCacheKey:b,getUniforms:x,acquireProgram:g,releaseProgram:_,releaseShaderCache:y,programs:c,dispose:w}}function Ux(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Fx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function lh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function uh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,v,b,p){let S=i[e];return S===void 0?(S={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:b,group:p},i[e]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=m,S.materialVariant=a(d),S.groupOrder=v,S.renderOrder=d.renderOrder,S.z=b,S.group=p),e++,S}function l(d,f,m,v,b,p,S){S.reversedDepth===!0&&(b=-b);const x=o(d,f,m,v,b,p);m.transmission>0?n.push(x):m.transparent===!0?s.push(x):t.push(x)}function c(d,f,m,v,b,p){const S=o(d,f,m,v,b,p);m.transmission>0?n.unshift(S):m.transparent===!0?s.unshift(S):t.unshift(S)}function u(d,f){t.length>1&&t.sort(d||Fx),n.length>1&&n.sort(f||lh),s.length>1&&s.sort(f||lh)}function h(){for(let d=e,f=i.length;d<f;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function kx(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new uh,i.set(n,[a])):s>=r.length?(a=new uh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ox(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new De};break;case"SpotLight":t={position:new F,direction:new F,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Bx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let zx=0;function Gx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Vx(i){const e=new Ox,t=Bx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const s=new F,r=new qe,a=new qe;function o(c){let u=0,h=0,d=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let f=0,m=0,v=0,b=0,p=0,S=0,x=0,g=0,_=0,y=0,w=0,M=0,T=0,A=0;c.sort(Gx);for(let C=0,N=c.length;C<N;C++){const L=c[C],D=L.color,k=L.intensity,z=L.distance;let X=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ji?X=L.shadow.map.texture:X=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=D.r*k,h+=D.g*k,d+=D.b*k;else if(L.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(L.sh.coefficients[U],k);A++}else if(L.isSunLight){const U=e.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const q=L.shadow,O=t.get(L);O.shadowIntensity=q.intensity,O.shadowBias=q.bias,O.shadowNormalBias=q.normalBias,O.shadowRadius=q.radius,O.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[m]=O,n.sunShadowMap[m]=X;const Z=q.getViewportCount();for(let te=0;te<Z;te++)n.sunShadowMatrix[v+te]=q.getMatrix(te),n.sunShadowCascade[v+te]=q._cascadeData[te];v+=Z,m++}n.sun[f]=U,f++}else if(L.isDirectionalLight){const U=e.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const q=L.shadow,O=t.get(L);O.shadowIntensity=q.intensity,O.shadowBias=q.bias,O.shadowNormalBias=q.normalBias,O.shadowRadius=q.radius,O.shadowMapSize=q.mapSize,n.directionalShadow[b]=O,n.directionalShadowMap[b]=X,n.directionalShadowMatrix[b]=L.shadow.matrix,_++}n.directional[b]=U,b++}else if(L.isSpotLight){const U=e.get(L);U.position.setFromMatrixPosition(L.matrixWorld),U.color.copy(D).multiplyScalar(k),U.distance=z,U.coneCos=Math.cos(L.angle),U.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),U.decay=L.decay,n.spot[S]=U;const q=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,q.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[S]=q.matrix,L.castShadow){const O=t.get(L);O.shadowIntensity=q.intensity,O.shadowBias=q.bias,O.shadowNormalBias=q.normalBias,O.shadowRadius=q.radius,O.shadowMapSize=q.mapSize,n.spotShadow[S]=O,n.spotShadowMap[S]=X,w++}S++}else if(L.isRectAreaLight){const U=e.get(L);U.color.copy(D).multiplyScalar(k),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),n.rectArea[x]=U,x++}else if(L.isPointLight){const U=e.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),U.distance=L.distance,U.decay=L.decay,L.castShadow){const q=L.shadow,O=t.get(L);O.shadowIntensity=q.intensity,O.shadowBias=q.bias,O.shadowNormalBias=q.normalBias,O.shadowRadius=q.radius,O.shadowMapSize=q.mapSize,O.shadowCameraNear=q.camera.near,O.shadowCameraFar=q.camera.far,n.pointShadow[p]=O,n.pointShadowMap[p]=X,n.pointShadowMatrix[p]=L.shadow.matrix,y++}n.point[p]=U,p++}else if(L.isHemisphereLight){const U=e.get(L);U.skyColor.copy(L.color).multiplyScalar(k),U.groundColor.copy(L.groundColor).multiplyScalar(k),n.hemi[g]=U,g++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const P=n.hash;(P.sunLength!==f||P.directionalLength!==b||P.pointLength!==p||P.spotLength!==S||P.rectAreaLength!==x||P.hemiLength!==g||P.numSunShadows!==m||P.numDirectionalShadows!==_||P.numPointShadows!==y||P.numSpotShadows!==w||P.numSpotMaps!==M||P.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=b,n.spot.length=S,n.rectArea.length=x,n.point.length=p,n.hemi.length=g,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=w,n.spotShadowMap.length=w,n.spotLightMatrix.length=w+M-T,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,P.sunLength=f,P.directionalLength=b,P.pointLength=p,P.spotLength=S,P.rectAreaLength=x,P.hemiLength=g,P.numSunShadows=m,P.numDirectionalShadows=_,P.numPointShadows=y,P.numSpotShadows=w,P.numSpotMaps=M,P.numLightProbes=A,n.version=zx++)}function l(c,u){let h=0,d=0,f=0,m=0,v=0,b=0;const p=u.matrixWorldInverse;for(let S=0,x=c.length;S<x;S++){const g=c[S];if(g.isSunLight){const _=n.sun[h];_.direction.setFromMatrixPosition(g.matrixWorld),_.direction.transformDirection(p),h++}else if(g.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),d++}else if(g.isSpotLight){const _=n.spot[m];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),m++}else if(g.isRectAreaLight){const _=n.rectArea[v];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(p),a.identity(),r.copy(g.matrixWorld),r.premultiply(p),a.extractRotation(r),_.halfWidth.set(g.width*.5,0,0),_.halfHeight.set(0,g.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),v++}else if(g.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(p),f++}else if(g.isHemisphereLight){const _=n.hemi[b];_.direction.setFromMatrixPosition(g.matrixWorld),_.direction.transformDirection(p),b++}}}return{setup:o,setupView:l,state:n}}function hh(i){const e=new Vx(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){t.push(d)}function o(d){n.push(d)}function l(d){s.push(d)}function c(){e.setup(t)}function u(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function Hx(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new hh(i),e.set(s,[o])):r>=a.length?(o=new hh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qx=`uniform sampler2D shadow_pass;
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
}`,Xx=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],jx=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],dh=new qe,Qs=new F,To=new F;function Kx(i,e,t){let n=new ks;const s=new Be,r=new Be,a=new ct,o=new zd,l=new Dm,c={},u=t.maxTextureSize,h={[Ci]:jt,[jt]:Ci,[tn]:tn},d=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:Wx,fragmentShader:qx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new Qt;m.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new xt(m,d),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let p=this.type;this.render=function(y,w,M){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||y.length===0)return;this.type===np&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cr);const T=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Ot),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const N=p!==this.type;N&&w.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(D=>D.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,D=y.length;L<D;L++){const k=y[L],z=k.shadow;if(z===void 0){Ge("WebGLShadowMap:",k,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const X=z.getFrameExtents();s.multiply(X),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,z.mapSize.y=r.y));const U=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=U,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ir){if(k.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Lt(s.x,s.y,{format:Ji,type:Yt,minFilter:Tt,magFilter:Tt,generateMipmaps:!1}),z.map.texture.name=k.name+".shadowMap",z.map.depthTexture=new oi(s.x,s.y,dn),z.map.depthTexture.name=k.name+".shadowMapDepth",z.map.depthTexture.format=ai,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=wt,z.map.depthTexture.magFilter=wt}else k.isPointLight?(z.map=new Kd(s.x),z.map.depthTexture=new Em(s.x,Wn)):(z.map=new Lt(s.x,s.y),z.map.depthTexture=new oi(s.x,s.y,Wn)),z.map.depthTexture.name=k.name+".shadowMap",z.map.depthTexture.format=ai,this.type===cr?(z.map.depthTexture.compareFunction=U?il:Ar,z.map.depthTexture.minFilter=Tt,z.map.depthTexture.magFilter=Tt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=wt,z.map.depthTexture.magFilter=wt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();k.isPointLight!==!0&&z.updateMatrices(k,M);for(let O=0;O<q;O++){const Z=z.getCamera(O);if(k.isPointLight){const te=z.camera,me=z.matrix,oe=k.distance||te.far;oe!==te.far&&(te.far=oe,te.updateProjectionMatrix()),Qs.setFromMatrixPosition(k.matrixWorld),te.position.copy(Qs),To.copy(te.position),To.add(Xx[O]),te.up.copy(jx[O]),te.lookAt(To),te.updateMatrixWorld(),me.makeTranslation(-Qs.x,-Qs.y,-Qs.z),dh.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),z._frustum.setFromProjectionMatrix(dh,te.coordinateSystem,te.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,O),i.clear();else{O===0&&(i.setRenderTarget(z.map),i.clear());const te=z.getViewport(O);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),C.viewport(a)}n=z.getFrustum(O),g(w,M,Z,k,this.type)}z.isPointLightShadow!==!0&&this.type===ir&&S(z,M),z.needsUpdate=!1}p=this.type,b.needsUpdate=!1,i.setRenderTarget(T,A,P)};function S(y,w){const M=e.update(v);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new Lt(s.x,s.y,{format:Ji,type:Yt}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(w,null,M,d,v,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(w,null,M,f,v,null)}function x(y,w,M,T){let A=null;const P=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(P!==void 0)A=P;else if(A=M.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const C=A.uuid,N=w.uuid;let L=c[C];L===void 0&&(L={},c[C]=L);let D=L[N];D===void 0&&(D=A.clone(),L[N]=D,w.addEventListener("dispose",_)),A=D}if(A.visible=w.visible,A.wireframe=w.wireframe,T===ir?A.side=w.shadowSide!==null?w.shadowSide:w.side:A.side=w.shadowSide!==null?w.shadowSide:h[w.side],A.alphaMap=w.alphaMap,A.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,A.map=w.map,A.clipShadows=w.clipShadows,A.clippingPlanes=w.clippingPlanes,A.clipIntersection=w.clipIntersection,A.displacementMap=w.displacementMap,A.displacementScale=w.displacementScale,A.displacementBias=w.displacementBias,A.wireframeLinewidth=w.wireframeLinewidth,A.linewidth=w.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const C=i.properties.get(A);C.light=M}return A}function g(y,w,M,T,A){if(y.visible===!1)return;if(y.layers.test(w.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&A===ir)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);const N=e.update(y),L=y.material;if(Array.isArray(L)){const D=N.groups;for(let k=0,z=D.length;k<z;k++){const X=D[k],U=L[X.materialIndex];if(U&&U.visible){const q=x(y,U,T,A);y.onBeforeShadow(i,y,w,M,N,q,X),i.renderBufferDirect(M,null,N,q,y,X),y.onAfterShadow(i,y,w,M,N,q,X)}}}else if(L.visible){const D=x(y,L,T,A);y.onBeforeShadow(i,y,w,M,N,D,null),i.renderBufferDirect(M,null,N,D,y,null),y.onAfterShadow(i,y,w,M,N,D,null)}}const C=y.children;for(let N=0,L=C.length;N<L;N++)g(C[N],w,M,T,A)}function _(y){y.target.removeEventListener("dispose",_);for(const M in c){const T=c[M],A=y.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}function Yx(i,e){function t(){let V=!1;const _e=new ct;let se=null;const ye=new ct(0,0,0,0);return{setMask:function(Te){se!==Te&&!V&&(i.colorMask(Te,Te,Te,Te),se=Te)},setLocked:function(Te){V=Te},setClear:function(Te,le,Ve,Fe,yt){yt===!0&&(Te*=Fe,le*=Fe,Ve*=Fe),_e.set(Te,le,Ve,Fe),ye.equals(_e)===!1&&(i.clearColor(Te,le,Ve,Fe),ye.copy(_e))},reset:function(){V=!1,se=null,ye.set(-1,0,0,0)}}}function n(){let V=!1,_e=!1,se=null,ye=null,Te=null;return{setReversed:function(le){if(_e!==le){const Ve=e.get("EXT_clip_control");le?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),_e=le;const Fe=Te;Te=null,this.setClear(Fe)}},getReversed:function(){return _e},setTest:function(le){le?j(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(le){se!==le&&!V&&(i.depthMask(le),se=le)},setFunc:function(le){if(_e&&(le=Ip[le]),ye!==le){switch(le){case Vo:i.depthFunc(i.NEVER);break;case Ho:i.depthFunc(i.ALWAYS);break;case Wo:i.depthFunc(i.LESS);break;case mr:i.depthFunc(i.LEQUAL);break;case qo:i.depthFunc(i.EQUAL);break;case Xo:i.depthFunc(i.GEQUAL);break;case jo:i.depthFunc(i.GREATER);break;case Ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=le}},setLocked:function(le){V=le},setClear:function(le){Te!==le&&(Te=le,_e&&(le=1-le),i.clearDepth(le))},reset:function(){V=!1,se=null,ye=null,Te=null,_e=!1}}}function s(){let V=!1,_e=null,se=null,ye=null,Te=null,le=null,Ve=null,Fe=null,yt=null;return{setTest:function(dt){V||(dt?j(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(dt){_e!==dt&&!V&&(i.stencilMask(dt),_e=dt)},setFunc:function(dt,_n,Ln){(se!==dt||ye!==_n||Te!==Ln)&&(i.stencilFunc(dt,_n,Ln),se=dt,ye=_n,Te=Ln)},setOp:function(dt,_n,Ln){(le!==dt||Ve!==_n||Fe!==Ln)&&(i.stencilOp(dt,_n,Ln),le=dt,Ve=_n,Fe=Ln)},setLocked:function(dt){V=dt},setClear:function(dt){yt!==dt&&(i.clearStencil(dt),yt=dt)},reset:function(){V=!1,_e=null,se=null,ye=null,Te=null,le=null,Ve=null,Fe=null,yt=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d={},f=new WeakMap,m=[],v=null,b=!1,p=null,S=null,x=null,g=null,_=null,y=null,w=null,M=new De(0,0,0),T=0,A=!1,P=null,C=null,N=null,L=null,D=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,X=0;const U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(U)[1]),z=X>=1):U.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),z=X>=2);let q=null,O={};const Z=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),me=new ct().fromArray(Z),oe=new ct().fromArray(te);function ue(V,_e,se,ye){const Te=new Uint8Array(4),le=i.createTexture();i.bindTexture(V,le),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<se;Ve++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(_e+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return le}const H={};H[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc(mr),We(!1),Qe(Kl),j(i.CULL_FACE),je(Ot);function j(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function ae(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function de(V,_e){return d[V]!==_e?(i.bindFramebuffer(V,_e),d[V]=_e,V===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=_e),V===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function ce(V,_e){let se=m,ye=!1;if(V){se=f.get(_e),se===void 0&&(se=[],f.set(_e,se));const Te=V.textures;if(se.length!==Te.length||se[0]!==i.COLOR_ATTACHMENT0){for(let le=0,Ve=Te.length;le<Ve;le++)se[le]=i.COLOR_ATTACHMENT0+le;se.length=Te.length,ye=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,ye=!0);ye&&i.drawBuffers(se)}function ve(V){return v!==V?(i.useProgram(V),v=V,!0):!1}const $e={[Bn]:i.FUNC_ADD,[ip]:i.FUNC_SUBTRACT,[sp]:i.FUNC_REVERSE_SUBTRACT};$e[rp]=i.MIN,$e[ap]=i.MAX;const Ce={[wi]:i.ZERO,[xa]:i.ONE,[op]:i.SRC_COLOR,[cd]:i.SRC_ALPHA,[hp]:i.SRC_ALPHA_SATURATE,[Go]:i.DST_COLOR,[zo]:i.DST_ALPHA,[cp]:i.ONE_MINUS_SRC_COLOR,[ld]:i.ONE_MINUS_SRC_ALPHA,[up]:i.ONE_MINUS_DST_COLOR,[lp]:i.ONE_MINUS_DST_ALPHA,[dp]:i.CONSTANT_COLOR,[fp]:i.ONE_MINUS_CONSTANT_COLOR,[ud]:i.CONSTANT_ALPHA,[hd]:i.ONE_MINUS_CONSTANT_ALPHA};function je(V,_e,se,ye,Te,le,Ve,Fe,yt,dt){if(V===Ot){b===!0&&(ae(i.BLEND),b=!1);return}if(b===!1&&(j(i.BLEND),b=!0),V!==Ia){if(V!==p||dt!==A){if((S!==Bn||_!==Bn)&&(i.blendEquation(i.FUNC_ADD),S=Bn,_=Bn),dt)switch(V){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yl:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",V);break}else switch(V){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jl:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zl:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",V);break}x=null,g=null,y=null,w=null,M.set(0,0,0),T=0,p=V,A=dt}return}Te=Te||_e,le=le||se,Ve=Ve||ye,(_e!==S||Te!==_)&&(i.blendEquationSeparate($e[_e],$e[Te]),S=_e,_=Te),(se!==x||ye!==g||le!==y||Ve!==w)&&(i.blendFuncSeparate(Ce[se],Ce[ye],Ce[le],Ce[Ve]),x=se,g=ye,y=le,w=Ve),(Fe.equals(M)===!1||yt!==T)&&(i.blendColor(Fe.r,Fe.g,Fe.b,yt),M.copy(Fe),T=yt),p=V,A=!1}function Ee(V,_e){V.side===tn?ae(i.CULL_FACE):j(i.CULL_FACE);let se=V.side===jt;_e&&(se=!se),We(se),V.blending===lr&&V.transparent===!1?je(Ot):je(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);const ye=V.stencilWrite;o.setTest(ye),ye&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ie(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function We(V){P!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),P=V)}function Qe(V){V!==ep?(j(i.CULL_FACE),V!==C&&(V===Kl?i.cullFace(i.BACK):V===tp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),C=V}function lt(V){V!==N&&(z&&i.lineWidth(V),N=V)}function ie(V,_e,se){V?(j(i.POLYGON_OFFSET_FILL),(L!==_e||D!==se)&&(L=_e,D=se,a.getReversed()&&(_e=-_e),i.polygonOffset(_e,se))):ae(i.POLYGON_OFFSET_FILL)}function Q(V){V?j(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function he(V){V===void 0&&(V=i.TEXTURE0+k-1),q!==V&&(i.activeTexture(V),q=V)}function B(V,_e,se){se===void 0&&(q===null?se=i.TEXTURE0+k-1:se=q);let ye=O[se];ye===void 0&&(ye={type:void 0,texture:void 0},O[se]=ye),(ye.type!==V||ye.texture!==_e)&&(q!==se&&(i.activeTexture(se),q=se),i.bindTexture(V,_e||H[V]),ye.type=V,ye.texture=_e)}function nt(){const V=O[q];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function it(){try{i.compressedTexImage2D(...arguments)}catch(V){Je("WebGLState:",V)}}function I(){try{i.compressedTexImage3D(...arguments)}catch(V){Je("WebGLState:",V)}}function E(){try{i.texSubImage2D(...arguments)}catch(V){Je("WebGLState:",V)}}function W(){try{i.texSubImage3D(...arguments)}catch(V){Je("WebGLState:",V)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(V){Je("WebGLState:",V)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(V){Je("WebGLState:",V)}}function fe(){try{i.texStorage2D(...arguments)}catch(V){Je("WebGLState:",V)}}function pe(){try{i.texStorage3D(...arguments)}catch(V){Je("WebGLState:",V)}}function ne(){try{i.texImage2D(...arguments)}catch(V){Je("WebGLState:",V)}}function re(){try{i.texImage3D(...arguments)}catch(V){Je("WebGLState:",V)}}function xe(V){return h[V]!==void 0?h[V]:i.getParameter(V)}function ke(V,_e){h[V]!==_e&&(i.pixelStorei(V,_e),h[V]=_e)}function be(V){me.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),me.copy(V))}function ge(V){oe.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),oe.copy(V))}function Le(V,_e){let se=c.get(_e);se===void 0&&(se=new WeakMap,c.set(_e,se));let ye=se.get(V);ye===void 0&&(ye=i.getUniformBlockIndex(_e,V.name),se.set(V,ye))}function ze(V,_e){const ye=c.get(_e).get(V);l.get(_e)!==ye&&(i.uniformBlockBinding(_e,ye,V.__bindingPointIndex),l.set(_e,ye))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},q=null,O={},d={},f=new WeakMap,m=[],v=null,b=!1,p=null,S=null,x=null,g=null,_=null,y=null,w=null,M=new De(0,0,0),T=0,A=!1,P=null,C=null,N=null,L=null,D=null,me.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:ae,bindFramebuffer:de,drawBuffers:ce,useProgram:ve,setBlending:je,setMaterial:Ee,setFlipSided:We,setCullFace:Qe,setLineWidth:lt,setPolygonOffset:ie,setScissorTest:Q,activeTexture:he,bindTexture:B,unbindTexture:nt,compressedTexImage2D:it,compressedTexImage3D:I,texImage2D:ne,texImage3D:re,pixelStorei:ke,getParameter:xe,updateUBOMapping:Le,uniformBlockBinding:ze,texStorage2D:fe,texStorage3D:pe,texSubImage2D:E,texSubImage3D:W,compressedTexSubImage2D:K,compressedTexSubImage3D:ee,scissor:be,viewport:ge,reset:Ye}}function Jx(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,u=new WeakMap,h=new Set;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(I,E){return m?new OffscreenCanvas(I,E):_r("canvas")}function b(I,E,W){let K=1;const ee=it(I);if((ee.width>W||ee.height>W)&&(K=W/Math.max(ee.width,ee.height)),K<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const fe=Math.floor(K*ee.width),pe=Math.floor(K*ee.height);d===void 0&&(d=v(fe,pe));const ne=E?v(fe,pe):d;return ne.width=fe,ne.height=pe,ne.getContext("2d").drawImage(I,0,0,fe,pe),Ge("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+fe+"x"+pe+")."),ne}else return"data"in I&&Ge("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),I;return I}function p(I){return I.generateMipmaps}function S(I){i.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function g(I,E,W,K,ee,fe=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let pe;K&&(pe=e.get("EXT_texture_norm16"),pe||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=E;if(E===i.RED&&(W===i.FLOAT&&(ne=i.R32F),W===i.HALF_FLOAT&&(ne=i.R16F),W===i.UNSIGNED_BYTE&&(ne=i.R8),W===i.UNSIGNED_SHORT&&pe&&(ne=pe.R16_EXT),W===i.SHORT&&pe&&(ne=pe.R16_SNORM_EXT)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.R8UI),W===i.UNSIGNED_SHORT&&(ne=i.R16UI),W===i.UNSIGNED_INT&&(ne=i.R32UI),W===i.BYTE&&(ne=i.R8I),W===i.SHORT&&(ne=i.R16I),W===i.INT&&(ne=i.R32I)),E===i.RG&&(W===i.FLOAT&&(ne=i.RG32F),W===i.HALF_FLOAT&&(ne=i.RG16F),W===i.UNSIGNED_BYTE&&(ne=i.RG8),W===i.UNSIGNED_SHORT&&pe&&(ne=pe.RG16_EXT),W===i.SHORT&&pe&&(ne=pe.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.RG8UI),W===i.UNSIGNED_SHORT&&(ne=i.RG16UI),W===i.UNSIGNED_INT&&(ne=i.RG32UI),W===i.BYTE&&(ne=i.RG8I),W===i.SHORT&&(ne=i.RG16I),W===i.INT&&(ne=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),W===i.UNSIGNED_INT&&(ne=i.RGB32UI),W===i.BYTE&&(ne=i.RGB8I),W===i.SHORT&&(ne=i.RGB16I),W===i.INT&&(ne=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),W===i.UNSIGNED_INT&&(ne=i.RGBA32UI),W===i.BYTE&&(ne=i.RGBA8I),W===i.SHORT&&(ne=i.RGBA16I),W===i.INT&&(ne=i.RGBA32I)),E===i.RGB&&(W===i.UNSIGNED_SHORT&&pe&&(ne=pe.RGB16_EXT),W===i.SHORT&&pe&&(ne=pe.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),E===i.RGBA){const re=fe?Sa:at.getTransfer(ee);W===i.FLOAT&&(ne=i.RGBA32F),W===i.HALF_FLOAT&&(ne=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ne=re===pt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&pe&&(ne=pe.RGBA16_EXT),W===i.SHORT&&pe&&(ne=pe.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(I,E){let W;return I?E===null||E===Wn||E===Ls?W=i.DEPTH24_STENCIL8:E===dn?W=i.DEPTH32F_STENCIL8:E===Yi&&(W=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Wn||E===Ls?W=i.DEPTH_COMPONENT24:E===dn?W=i.DEPTH_COMPONENT32F:E===Yi&&(W=i.DEPTH_COMPONENT16),W}function y(I,E){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==wt&&I.minFilter!==Tt?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function w(I){const E=I.target;E.removeEventListener("dispose",w),T(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&h.delete(E)}function M(I){const E=I.target;E.removeEventListener("dispose",M),P(E)}function T(I){const E=n.get(I);if(E.__webglInit===void 0)return;const W=I.source,K=f.get(W);if(K){const ee=K[E.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&A(I),Object.keys(K).length===0&&f.delete(W)}n.remove(I)}function A(I){const E=n.get(I);i.deleteTexture(E.__webglTexture);const W=I.source,K=f.get(W);delete K[E.__cacheKey],a.memory.textures--}function P(I){const E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(E.__webglFramebuffer[K]))for(let ee=0;ee<E.__webglFramebuffer[K].length;ee++)i.deleteFramebuffer(E.__webglFramebuffer[K][ee]);else i.deleteFramebuffer(E.__webglFramebuffer[K]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[K])}else{if(Array.isArray(E.__webglFramebuffer))for(let K=0;K<E.__webglFramebuffer.length;K++)i.deleteFramebuffer(E.__webglFramebuffer[K]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let K=0;K<E.__webglColorRenderbuffer.length;K++)E.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[K]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const W=I.textures;for(let K=0,ee=W.length;K<ee;K++){const fe=n.get(W[K]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(W[K])}n.remove(I)}let C=0;function N(){C=0}function L(){return C}function D(I){C=I}function k(){const I=C;return I>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function z(I){const E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function X(I,E){const W=n.get(I);if(I.isVideoTexture&&B(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){const K=I.image;if(K===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(W,I,E);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function U(I,E){const W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){ae(W,I,E);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function q(I,E){const W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){ae(W,I,E);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function O(I,E){const W=n.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&W.__version!==I.version){de(W,I,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}const Z={[xn]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[_a]:i.MIRRORED_REPEAT},te={[wt]:i.NEAREST,[xd]:i.NEAREST_MIPMAP_NEAREST,[sr]:i.NEAREST_MIPMAP_LINEAR,[Tt]:i.LINEAR,[ua]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},me={[Sp]:i.NEVER,[Rp]:i.ALWAYS,[wp]:i.LESS,[Ar]:i.LEQUAL,[Ep]:i.EQUAL,[il]:i.GEQUAL,[Tp]:i.GREATER,[Ap]:i.NOTEQUAL};function oe(I,E){if(E.type===dn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Tt||E.magFilter===ua||E.magFilter===sr||E.magFilter===Gn||E.minFilter===Tt||E.minFilter===ua||E.minFilter===sr||E.minFilter===Gn)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Z[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Z[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Z[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,te[E.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,te[E.minFilter]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,me[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===wt||E.minFilter!==sr&&E.minFilter!==Gn||E.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ue(I,E){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",w));const K=E.source;let ee=f.get(K);ee===void 0&&(ee={},f.set(K,ee));const fe=z(E);if(fe!==I.__cacheKey){ee[fe]===void 0&&(ee[fe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ee[fe].usedTimes++;const pe=ee[I.__cacheKey];pe!==void 0&&(ee[I.__cacheKey].usedTimes--,pe.usedTimes===0&&A(E)),I.__cacheKey=fe,I.__webglTexture=ee[fe].texture}return W}function H(I,E,W){return Math.floor(Math.floor(I/W)/E)}function j(I,E,W,K){const fe=I.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,W,K,E.data);else{fe.sort((ke,be)=>ke.start-be.start);let pe=0;for(let ke=1;ke<fe.length;ke++){const be=fe[pe],ge=fe[ke],Le=be.start+be.count,ze=H(ge.start,E.width,4),Ye=H(be.start,E.width,4);ge.start<=Le+1&&ze===Ye&&H(ge.start+ge.count-1,E.width,4)===ze?be.count=Math.max(be.count,ge.start+ge.count-be.start):(++pe,fe[pe]=ge)}fe.length=pe+1;const ne=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let ke=0,be=fe.length;ke<be;ke++){const ge=fe[ke],Le=Math.floor(ge.start/4),ze=Math.ceil(ge.count/4),Ye=Le%E.width,V=Math.floor(Le/E.width),_e=ze,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,Ye,V,_e,se,W,K,E.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function ae(I,E,W){let K=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(K=i.TEXTURE_3D);const ee=ue(I,E),fe=E.source;t.bindTexture(K,I.__webglTexture,i.TEXTURE0+W);const pe=n.get(fe);if(fe.version!==pe.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const se=at.getPrimaries(at.workingColorSpace),ye=E.colorSpace===Si?null:at.getPrimaries(E.colorSpace),Te=E.colorSpace===Si||se===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let re=b(E.image,!1,s.maxTextureSize);re=nt(E,re);const xe=r.convert(E.format,E.colorSpace),ke=r.convert(E.type);let be=g(E.internalFormat,xe,ke,E.normalized,E.colorSpace,E.isVideoTexture);oe(K,E);let ge;const Le=E.mipmaps,ze=E.isVideoTexture!==!0,Ye=pe.__version===void 0||ee===!0,V=fe.dataReady,_e=y(E,re);if(E.isDepthTexture)be=_(E.format===Ei,E.type),Ye&&(ze?t.texStorage2D(i.TEXTURE_2D,1,be,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,be,re.width,re.height,0,xe,ke,null));else if(E.isDataTexture)if(Le.length>0){ze&&Ye&&t.texStorage2D(i.TEXTURE_2D,_e,be,Le[0].width,Le[0].height);for(let se=0,ye=Le.length;se<ye;se++)ge=Le[se],ze?V&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ge.width,ge.height,xe,ke,ge.data):t.texImage2D(i.TEXTURE_2D,se,be,ge.width,ge.height,0,xe,ke,ge.data);E.generateMipmaps=!1}else ze?(Ye&&t.texStorage2D(i.TEXTURE_2D,_e,be,re.width,re.height),V&&j(E,re,xe,ke)):t.texImage2D(i.TEXTURE_2D,0,be,re.width,re.height,0,xe,ke,re.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ze&&Ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,be,Le[0].width,Le[0].height,re.depth);for(let se=0,ye=Le.length;se<ye;se++)if(ge=Le[se],E.format!==rn)if(xe!==null)if(ze){if(V)if(E.layerUpdates.size>0){const Te=qu(ge.width,ge.height,E.format,E.type);for(const le of E.layerUpdates){const Ve=ge.data.subarray(le*Te/ge.data.BYTES_PER_ELEMENT,(le+1)*Te/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,le,ge.width,ge.height,1,xe,Ve)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,ge.width,ge.height,re.depth,xe,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,be,ge.width,ge.height,re.depth,0,ge.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?V&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,ge.width,ge.height,re.depth,xe,ke,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,be,ge.width,ge.height,re.depth,0,xe,ke,ge.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ze&&Ye&&t.texStorage2D(i.TEXTURE_2D,_e,be,Le[0].width,Le[0].height);for(let se=0,ye=Le.length;se<ye;se++)ge=Le[se],E.format!==rn?xe!==null?ze?V&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,ge.width,ge.height,xe,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,se,be,ge.width,ge.height,0,ge.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?V&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ge.width,ge.height,xe,ke,ge.data):t.texImage2D(i.TEXTURE_2D,se,be,ge.width,ge.height,0,xe,ke,ge.data)}else if(E.isDataArrayTexture)if(ze){if(Ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,be,re.width,re.height,re.depth),V)if(E.layerUpdates.size>0){const se=qu(re.width,re.height,E.format,E.type);for(const ye of E.layerUpdates){const Te=re.data.subarray(ye*se/re.data.BYTES_PER_ELEMENT,(ye+1)*se/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ye,re.width,re.height,1,xe,ke,Te)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,xe,ke,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,be,re.width,re.height,re.depth,0,xe,ke,re.data);else if(E.isData3DTexture)ze?(Ye&&t.texStorage3D(i.TEXTURE_3D,_e,be,re.width,re.height,re.depth),V&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,xe,ke,re.data)):t.texImage3D(i.TEXTURE_3D,0,be,re.width,re.height,re.depth,0,xe,ke,re.data);else if(E.isFramebufferTexture){if(Ye)if(ze)t.texStorage2D(i.TEXTURE_2D,_e,be,re.width,re.height);else{let se=re.width,ye=re.height;for(let Te=0;Te<_e;Te++)t.texImage2D(i.TEXTURE_2D,Te,be,se,ye,0,xe,ke,null),se>>=1,ye>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){const se=i.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),re.parentNode!==se){se.appendChild(re),h.add(E),se.onpaint=ye=>{const Te=ye.changedElements;for(const le of h)Te.includes(le.image)&&(le.needsUpdate=!0)},se.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,re);else{const Te=i.RGBA,le=i.RGBA,Ve=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Te,le,Ve,re)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Le.length>0){if(ze&&Ye){const se=it(Le[0]);t.texStorage2D(i.TEXTURE_2D,_e,be,se.width,se.height)}for(let se=0,ye=Le.length;se<ye;se++)ge=Le[se],ze?V&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,xe,ke,ge):t.texImage2D(i.TEXTURE_2D,se,be,xe,ke,ge);E.generateMipmaps=!1}else if(ze){if(Ye){const se=it(re);t.texStorage2D(i.TEXTURE_2D,_e,be,se.width,se.height)}V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,ke,re)}else t.texImage2D(i.TEXTURE_2D,0,be,xe,ke,re);p(E)&&S(K),pe.__version=fe.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function de(I,E,W){if(E.image.length!==6)return;const K=ue(I,E),ee=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);const fe=n.get(ee);if(ee.version!==fe.__version||K===!0){t.activeTexture(i.TEXTURE0+W);const pe=at.getPrimaries(at.workingColorSpace),ne=E.colorSpace===Si?null:at.getPrimaries(E.colorSpace),re=E.colorSpace===Si||pe===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);const xe=E.isCompressedTexture||E.image[0].isCompressedTexture,ke=E.image[0]&&E.image[0].isDataTexture,be=[];for(let le=0;le<6;le++)!xe&&!ke?be[le]=b(E.image[le],!0,s.maxCubemapSize):be[le]=ke?E.image[le].image:E.image[le],be[le]=nt(E,be[le]);const ge=be[0],Le=r.convert(E.format,E.colorSpace),ze=r.convert(E.type),Ye=g(E.internalFormat,Le,ze,E.normalized,E.colorSpace),V=E.isVideoTexture!==!0,_e=fe.__version===void 0||K===!0,se=ee.dataReady;let ye=y(E,ge);oe(i.TEXTURE_CUBE_MAP,E);let Te;if(xe){V&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Ye,ge.width,ge.height);for(let le=0;le<6;le++){Te=be[le].mipmaps;for(let Ve=0;Ve<Te.length;Ve++){const Fe=Te[Ve];E.format!==rn?Le!==null?V?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ve,0,0,Fe.width,Fe.height,Le,Fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ve,Ye,Fe.width,Fe.height,0,Fe.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ve,0,0,Fe.width,Fe.height,Le,ze,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ve,Ye,Fe.width,Fe.height,0,Le,ze,Fe.data)}}}else{if(Te=E.mipmaps,V&&_e){Te.length>0&&ye++;const le=it(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Ye,le.width,le.height)}for(let le=0;le<6;le++)if(ke){V?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,be[le].width,be[le].height,Le,ze,be[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Ye,be[le].width,be[le].height,0,Le,ze,be[le].data);for(let Ve=0;Ve<Te.length;Ve++){const yt=Te[Ve].image[le].image;V?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ve+1,0,0,yt.width,yt.height,Le,ze,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ve+1,Ye,yt.width,yt.height,0,Le,ze,yt.data)}}else{V?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Le,ze,be[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Ye,Le,ze,be[le]);for(let Ve=0;Ve<Te.length;Ve++){const Fe=Te[Ve];V?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ve+1,0,0,Le,ze,Fe.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ve+1,Ye,Le,ze,Fe.image[le])}}}p(E)&&S(i.TEXTURE_CUBE_MAP),fe.__version=ee.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function ce(I,E,W,K,ee,fe){const pe=r.convert(W.format,W.colorSpace),ne=r.convert(W.type),re=g(W.internalFormat,pe,ne,W.normalized,W.colorSpace),xe=n.get(E),ke=n.get(W);if(ke.__renderTarget=E,!xe.__hasExternalTextures){const be=Math.max(1,E.width>>fe),ge=Math.max(1,E.height>>fe);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,fe,re,be,ge,E.depth,0,pe,ne,null):t.texImage2D(ee,fe,re,be,ge,0,pe,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),he(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ee,ke.__webglTexture,0,Q(E)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ee,ke.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(I,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){const K=E.depthTexture,ee=K&&K.isDepthTexture?K.type:null,fe=_(E.stencilBuffer,ee),pe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q(E),fe,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q(E),fe,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,fe,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,I)}else{const K=E.textures;for(let ee=0;ee<K.length;ee++){const fe=K[ee],pe=r.convert(fe.format,fe.colorSpace),ne=r.convert(fe.type),re=g(fe.internalFormat,pe,ne,fe.normalized,fe.colorSpace);he(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q(E),re,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q(E),re,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,re,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $e(I,E,W){const K=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=n.get(E.depthTexture);if(ee.__renderTarget=E,(!ee.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),K){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,E.depthTexture.addEventListener("dispose",w)),ee.__webglTexture===void 0){ee.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),oe(i.TEXTURE_CUBE_MAP,E.depthTexture);const xe=r.convert(E.depthTexture.format),ke=r.convert(E.depthTexture.type);let be;E.depthTexture.format===ai?be=i.DEPTH_COMPONENT24:E.depthTexture.format===Ei&&(be=i.DEPTH24_STENCIL8);for(let ge=0;ge<6;ge++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,be,E.width,E.height,0,xe,ke,null)}}else X(E.depthTexture,0);const fe=ee.__webglTexture,pe=Q(E),ne=K?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,re=E.depthTexture.format===Ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===ai)he(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,ne,fe,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,re,ne,fe,0);else if(E.depthTexture.format===Ei)he(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,ne,fe,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,re,ne,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ce(I){const E=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){const K=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),K){const ee=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,K.removeEventListener("dispose",ee)};K.addEventListener("dispose",ee),E.__depthDisposeCallback=ee}E.__boundDepthTexture=K}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let K=0;K<6;K++)$e(E.__webglFramebuffer[K],I,K);else{const K=I.texture.mipmaps;K&&K.length>0?$e(E.__webglFramebuffer[0],I,0):$e(E.__webglFramebuffer,I,0)}else if(W){E.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[K]),E.__webglDepthbuffer[K]===void 0)E.__webglDepthbuffer[K]=i.createRenderbuffer(),ve(E.__webglDepthbuffer[K],I,!1);else{const ee=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=E.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,fe)}}else{const K=I.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ve(E.__webglDepthbuffer,I,!1);else{const ee=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,fe)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(I,E,W){const K=n.get(I);E!==void 0&&ce(K.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Ce(I)}function Ee(I){const E=I.texture,W=n.get(I),K=n.get(E);I.addEventListener("dispose",M);const ee=I.textures,fe=I.isWebGLCubeRenderTarget===!0,pe=ee.length>1;if(pe||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=E.version,a.memory.textures++),fe){W.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer[ne]=[];for(let re=0;re<E.mipmaps.length;re++)W.__webglFramebuffer[ne][re]=i.createFramebuffer()}else W.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer=[];for(let ne=0;ne<E.mipmaps.length;ne++)W.__webglFramebuffer[ne]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(pe)for(let ne=0,re=ee.length;ne<re;ne++){const xe=n.get(ee[ne]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&he(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ne=0;ne<ee.length;ne++){const re=ee[ne];W.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ne]);const xe=r.convert(re.format,re.colorSpace),ke=r.convert(re.type),be=g(re.internalFormat,xe,ke,re.normalized,re.colorSpace,I.isXRRenderTarget===!0),ge=Q(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,be,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,W.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),oe(i.TEXTURE_CUBE_MAP,E);for(let ne=0;ne<6;ne++)if(E.mipmaps&&E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)ce(W.__webglFramebuffer[ne][re],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,re);else ce(W.__webglFramebuffer[ne],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);p(E)&&S(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(pe){for(let ne=0,re=ee.length;ne<re;ne++){const xe=ee[ne],ke=n.get(xe);let be=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(be=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,ke.__webglTexture),oe(be,xe),ce(W.__webglFramebuffer,I,xe,i.COLOR_ATTACHMENT0+ne,be,0),p(xe)&&S(be)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ne=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,K.__webglTexture),oe(ne,E),E.mipmaps&&E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)ce(W.__webglFramebuffer[re],I,E,i.COLOR_ATTACHMENT0,ne,re);else ce(W.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,ne,0);p(E)&&S(ne),t.unbindTexture()}I.depthBuffer&&Ce(I)}function We(I){const E=I.textures;for(let W=0,K=E.length;W<K;W++){const ee=E[W];if(p(ee)){const fe=x(I),pe=n.get(ee).__webglTexture;t.bindTexture(fe,pe),S(fe),t.unbindTexture()}}}const Qe=[],lt=[];function ie(I){if(I.samples>0){if(he(I)===!1){const E=I.textures,W=I.width,K=I.height;let ee=i.COLOR_BUFFER_BIT;const fe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(I),ne=E.length>1;if(ne)for(let xe=0;xe<E.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer);const re=I.texture.mipmaps;re&&re.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let xe=0;xe<E.length;xe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[xe]);const ke=n.get(E[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ke,0)}i.blitFramebuffer(0,0,W,K,0,0,W,K,ee,i.NEAREST),l===!0&&(Qe.length=0,lt.length=0,Qe.push(i.COLOR_ATTACHMENT0+xe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&(Qe.push(fe),lt.push(fe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,lt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let xe=0;xe<E.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,pe.__webglColorRenderbuffer[xe]);const ke=n.get(E[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){const E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Q(I){return Math.min(s.maxSamples,I.samples)}function he(I){const E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function B(I){const E=a.render.frame;u.get(I)!==E&&(u.set(I,E),I.update())}function nt(I,E){const W=I.colorSpace,K=I.format,ee=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==fn&&W!==Si&&(at.getTransfer(W)===pt?(K!==rn||ee!==nn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",W)),E}function it(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.getTextureUnits=L,this.setTextureUnits=D,this.setTexture2D=X,this.setTexture2DArray=U,this.setTexture3D=q,this.setTextureCube=O,this.rebindTextures=je,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=We,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=he,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Zx(i,e){function t(n,s=Si){let r;const a=at.getTransfer(s);if(n===nn)return i.UNSIGNED_BYTE;if(n===$c)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Md)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_d)return i.BYTE;if(n===yd)return i.SHORT;if(n===Yi)return i.UNSIGNED_SHORT;if(n===Zc)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===Yt)return i.HALF_FLOAT;if(n===wd)return i.ALPHA;if(n===Ed)return i.RGB;if(n===rn)return i.RGBA;if(n===ai)return i.DEPTH_COMPONENT;if(n===Ei)return i.DEPTH_STENCIL;if(n===Ua)return i.RED;if(n===el)return i.RED_INTEGER;if(n===Ji)return i.RG;if(n===tl)return i.RG_INTEGER;if(n===nl)return i.RGBA_INTEGER;if(n===ha||n===da||n===fa||n===pa)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yo||n===Jo||n===Zo||n===$o)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qo||n===ec||n===tc||n===nc||n===ic||n===ya||n===sc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qo||n===ec)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===tc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===nc)return r.COMPRESSED_R11_EAC;if(n===ic)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ya)return r.COMPRESSED_RG11_EAC;if(n===sc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===rc||n===ac||n===oc||n===cc||n===lc||n===uc||n===hc||n===dc||n===fc||n===pc||n===mc||n===gc||n===bc||n===vc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ac)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xc||n===_c||n===yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xc)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mc||n===Sc||n===Ma||n===wc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const $x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qx=`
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

}`;class e_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Od(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new At({vertexShader:$x,fragmentShader:Qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new $i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class t_ extends Zi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null;const v=typeof XRWebGLBinding<"u",b=new e_,p={},S=t.getContextAttributes();let x=null,g=null;const _=[],y=[],w=new Be;let M=null,T=null;const A=new Xt;A.viewport=new ct;const P=new Xt;P.viewport=new ct;const C=[A,P],N=new Qm;let L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let j=_[H];return j===void 0&&(j=new eo,_[H]=j),j.getTargetRaySpace()},this.getControllerGrip=function(H){let j=_[H];return j===void 0&&(j=new eo,_[H]=j),j.getGripSpace()},this.getHand=function(H){let j=_[H];return j===void 0&&(j=new eo,_[H]=j),j.getHandSpace()};function k(H){const j=y.indexOf(H.inputSource);if(j===-1)return;const ae=_[j];ae!==void 0&&(ae.update(H.inputSource,H.frame,c||a),ae.dispatchEvent({type:H.type,data:H.inputSource}))}function z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",X);for(let H=0;H<_.length;H++){const j=y[H];j!==null&&(y[H]=null,_[H].disconnect(j))}L=null,D=null,b.reset();for(const H in p)delete p[H];if(e.setRenderTarget(x),f=null,d=null,h=null,s=null,g=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(w.width,w.height,!1),T!==null){const H=T.camera;H.fov=T.fov,H.zoom=T.zoom,H.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",z),s.addEventListener("inputsourceschange",X),S.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,de=null,ce=null;S.depth&&(ce=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=S.stencil?Ei:ai,de=S.stencil?Ls:Wn);const ve={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ve),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),g=new Lt(d.textureWidth,d.textureHeight,{format:rn,type:nn,depthTexture:new oi(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ae={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),g=new Lt(f.framebufferWidth,f.framebufferHeight,{format:rn,type:nn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function X(H){for(let j=0;j<H.removed.length;j++){const ae=H.removed[j],de=y.indexOf(ae);de>=0&&(y[de]=null,_[de].disconnect(ae))}for(let j=0;j<H.added.length;j++){const ae=H.added[j];let de=y.indexOf(ae);if(de===-1){for(let ve=0;ve<_.length;ve++)if(ve>=y.length){y.push(ae),de=ve;break}else if(y[ve]===null){y[ve]=ae,de=ve;break}if(de===-1)break}const ce=_[de];ce&&ce.connect(ae)}}const U=new F,q=new F;function O(H,j,ae){U.setFromMatrixPosition(j.matrixWorld),q.setFromMatrixPosition(ae.matrixWorld);const de=U.distanceTo(q),ce=j.projectionMatrix.elements,ve=ae.projectionMatrix.elements,$e=ce[14]/(ce[10]-1),Ce=ce[14]/(ce[10]+1),je=(ce[9]+1)/ce[5],Ee=(ce[9]-1)/ce[5],We=(ce[8]-1)/ce[0],Qe=(ve[8]+1)/ve[0],lt=$e*We,ie=$e*Qe,Q=de/(-We+Qe),he=Q*-We;if(j.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(he),H.translateZ(Q),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),ce[10]===-1)H.projectionMatrix.copy(j.projectionMatrix),H.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const B=$e+Q,nt=Ce+Q,it=lt-he,I=ie+(de-he),E=je*Ce/nt*B,W=Ee*Ce/nt*B;H.projectionMatrix.makePerspective(it,I,E,W,B,nt),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function Z(H,j){j===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(j.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let j=H.near,ae=H.far;b.texture!==null&&(b.depthNear>0&&(j=b.depthNear),b.depthFar>0&&(ae=b.depthFar)),N.near=P.near=A.near=j,N.far=P.far=A.far=ae,(L!==N.near||D!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),L=N.near,D=N.far),N.layers.mask=H.layers.mask|6,A.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;const de=H.parent,ce=N.cameras;Z(N,de);for(let ve=0;ve<ce.length;ve++)Z(ce[ve],de);ce.length===2?O(N,A,P):N.projectionMatrix.copy(A.projectionMatrix),T===null&&H.isPerspectiveCamera&&(T={camera:H,fov:H.fov,zoom:H.zoom}),te(H,N,de)};function te(H,j,ae){ae===null?H.matrix.copy(j.matrixWorld):(H.matrix.copy(ae.matrixWorld),H.matrix.invert(),H.matrix.multiply(j.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(j.projectionMatrix),H.projectionMatrixInverse.copy(j.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Is*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(H){l=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(N)},this.getCameraTexture=function(H){return p[H]};let me=null;function oe(H,j){if(u=j.getViewerPose(c||a),m=j,u!==null){const ae=u.views;f!==null&&(e.setRenderTargetFramebuffer(g,f.framebuffer),e.setRenderTarget(g));let de=!1;ae.length!==N.cameras.length&&(N.cameras.length=0,de=!0);for(let Ce=0;Ce<ae.length;Ce++){const je=ae[Ce];let Ee=null;if(f!==null)Ee=f.getViewport(je);else{const Qe=h.getViewSubImage(d,je);Ee=Qe.viewport,Ce===0&&(e.setRenderTargetTextures(g,Qe.colorTexture,Qe.depthStencilTexture),e.setRenderTarget(g))}let We=C[Ce];We===void 0&&(We=new Xt,We.layers.enable(Ce),We.viewport=new ct,C[Ce]=We),We.matrix.fromArray(je.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(je.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),Ce===0&&(N.matrix.copy(We.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),de===!0&&N.cameras.push(We)}const ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const Ce=h.getDepthInformation(ae[0]);Ce&&Ce.isValid&&Ce.texture&&b.init(Ce,s.renderState)}if(ce&&ce.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let Ce=0;Ce<ae.length;Ce++){const je=ae[Ce].camera;if(je){let Ee=p[je];Ee||(Ee=new Od,p[je]=Ee);const We=h.getCameraImage(je);Ee.sourceTexture=We}}}}for(let ae=0;ae<_.length;ae++){const de=y[ae],ce=_[ae];de!==null&&ce!==void 0&&ce.update(de,j,c||a)}me&&me(H,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),m=null}const ue=new Xd;ue.setAnimationLoop(oe),this.setAnimationLoop=function(H){me=H},this.dispose=function(){}}}const n_=new qe,Qd=new Ze;Qd.set(-1,0,0,0,1,0,0,0,1);function i_(i,e){function t(b,p){b.matrixAutoUpdate===!0&&b.updateMatrix(),p.value.copy(b.matrix)}function n(b,p){p.color.getRGB(b.fogColor.value,Bd(i)),p.isFog?(b.fogNear.value=p.near,b.fogFar.value=p.far):p.isFogExp2&&(b.fogDensity.value=p.density)}function s(b,p,S,x,g){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(b,p):p.isMeshLambertMaterial?(r(b,p),p.envMap&&(b.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(b,p),h(b,p)):p.isMeshPhongMaterial?(r(b,p),u(b,p),p.envMap&&(b.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(b,p),d(b,p),p.isMeshPhysicalMaterial&&f(b,p,g)):p.isMeshMatcapMaterial?(r(b,p),m(b,p)):p.isMeshDepthMaterial?r(b,p):p.isMeshDistanceMaterial?(r(b,p),v(b,p)):p.isMeshNormalMaterial?r(b,p):p.isLineBasicMaterial?(a(b,p),p.isLineDashedMaterial&&o(b,p)):p.isPointsMaterial?l(b,p,S,x):p.isSpriteMaterial?c(b,p):p.isShadowMaterial?(b.color.value.copy(p.color),b.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(b,p){b.opacity.value=p.opacity,p.color&&b.diffuse.value.copy(p.color),p.emissive&&b.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(b.map.value=p.map,t(p.map,b.mapTransform)),p.alphaMap&&(b.alphaMap.value=p.alphaMap,t(p.alphaMap,b.alphaMapTransform)),p.bumpMap&&(b.bumpMap.value=p.bumpMap,t(p.bumpMap,b.bumpMapTransform),b.bumpScale.value=p.bumpScale,p.side===jt&&(b.bumpScale.value*=-1)),p.normalMap&&(b.normalMap.value=p.normalMap,t(p.normalMap,b.normalMapTransform),b.normalScale.value.copy(p.normalScale),p.side===jt&&b.normalScale.value.negate()),p.displacementMap&&(b.displacementMap.value=p.displacementMap,t(p.displacementMap,b.displacementMapTransform),b.displacementScale.value=p.displacementScale,b.displacementBias.value=p.displacementBias),p.emissiveMap&&(b.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,b.emissiveMapTransform)),p.specularMap&&(b.specularMap.value=p.specularMap,t(p.specularMap,b.specularMapTransform)),p.alphaTest>0&&(b.alphaTest.value=p.alphaTest);const S=e.get(p),x=S.envMap,g=S.envMapRotation;x&&(b.envMap.value=x,b.envMapRotation.value.setFromMatrix4(n_.makeRotationFromEuler(g)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(Qd),b.reflectivity.value=p.reflectivity,b.ior.value=p.ior,b.refractionRatio.value=p.refractionRatio),p.lightMap&&(b.lightMap.value=p.lightMap,b.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,b.lightMapTransform)),p.aoMap&&(b.aoMap.value=p.aoMap,b.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,b.aoMapTransform))}function a(b,p){b.diffuse.value.copy(p.color),b.opacity.value=p.opacity,p.map&&(b.map.value=p.map,t(p.map,b.mapTransform))}function o(b,p){b.dashSize.value=p.dashSize,b.totalSize.value=p.dashSize+p.gapSize,b.scale.value=p.scale}function l(b,p,S,x){b.diffuse.value.copy(p.color),b.opacity.value=p.opacity,b.size.value=p.size*S,b.scale.value=x*.5,p.map&&(b.map.value=p.map,t(p.map,b.uvTransform)),p.alphaMap&&(b.alphaMap.value=p.alphaMap,t(p.alphaMap,b.alphaMapTransform)),p.alphaTest>0&&(b.alphaTest.value=p.alphaTest)}function c(b,p){b.diffuse.value.copy(p.color),b.opacity.value=p.opacity,b.rotation.value=p.rotation,p.map&&(b.map.value=p.map,t(p.map,b.mapTransform)),p.alphaMap&&(b.alphaMap.value=p.alphaMap,t(p.alphaMap,b.alphaMapTransform)),p.alphaTest>0&&(b.alphaTest.value=p.alphaTest)}function u(b,p){b.specular.value.copy(p.specular),b.shininess.value=Math.max(p.shininess,1e-4)}function h(b,p){p.gradientMap&&(b.gradientMap.value=p.gradientMap)}function d(b,p){b.metalness.value=p.metalness,p.metalnessMap&&(b.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,b.metalnessMapTransform)),b.roughness.value=p.roughness,p.roughnessMap&&(b.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,b.roughnessMapTransform)),p.envMap&&(b.envMapIntensity.value=p.envMapIntensity)}function f(b,p,S){b.ior.value=p.ior,p.sheen>0&&(b.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),b.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(b.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,b.sheenColorMapTransform)),p.sheenRoughnessMap&&(b.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,b.sheenRoughnessMapTransform))),p.clearcoat>0&&(b.clearcoat.value=p.clearcoat,b.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(b.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,b.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(b.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&b.clearcoatNormalScale.value.negate())),p.dispersion>0&&(b.dispersion.value=p.dispersion),p.retroreflectivity>0&&(b.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(b.iridescence.value=p.iridescence,b.iridescenceIOR.value=p.iridescenceIOR,b.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],b.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(b.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,b.iridescenceMapTransform)),p.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),p.transmission>0&&(b.transmission.value=p.transmission,b.transmissionSamplerMap.value=S.texture,b.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(b.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,b.transmissionMapTransform)),b.thickness.value=p.thickness,p.thicknessMap&&(b.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=p.attenuationDistance,b.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(b.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(b.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=p.specularIntensity,b.specularColor.value.copy(p.specularColor),p.specularColorMap&&(b.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,b.specularColorMapTransform)),p.specularIntensityMap&&(b.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,b.specularIntensityMapTransform))}function m(b,p){p.matcap&&(b.matcap.value=p.matcap)}function v(b,p){const S=e.get(p).light;b.referencePosition.value.setFromMatrixPosition(S.matrixWorld),b.nearDistance.value=S.shadow.camera.near,b.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function s_(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,_){const y=_.program;n.uniformBlockBinding(g,y)}function c(g,_){let y=s[g.id];y===void 0&&(b(g),y=u(g),s[g.id]=y,g.addEventListener("dispose",S));const w=_.program;n.updateUBOMapping(g,w);const M=e.render.frame;r[g.id]!==M&&(d(g),r[g.id]=M)}function u(g){const _=h();g.__bindingPointIndex=_;const y=i.createBuffer(),w=g.__size,M=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,w,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function h(){for(let g=0;g<o;g++)if(a.indexOf(g)===-1)return a.push(g),g;return Je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(g){const _=s[g.id],y=g.uniforms,w=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let M=0,T=y.length;M<T;M++){const A=y[M];if(Array.isArray(A))for(let P=0,C=A.length;P<C;P++)f(A[P],M,P,w);else f(A,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(g,_,y,w){if(v(g,_,y,w)===!0){const M=g.__offset,T=g.value;if(Array.isArray(T)){let A=0;for(let P=0;P<T.length;P++){const C=T[P],N=p(C);m(C,g.__data,A),typeof C!="number"&&typeof C!="boolean"&&!C.isMatrix3&&!ArrayBuffer.isView(C)&&(A+=N.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(T,g.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,g.__data)}}function m(g,_,y){typeof g=="number"||typeof g=="boolean"?_[0]=g:g.isMatrix3?(_[0]=g.elements[0],_[1]=g.elements[1],_[2]=g.elements[2],_[3]=0,_[4]=g.elements[3],_[5]=g.elements[4],_[6]=g.elements[5],_[7]=0,_[8]=g.elements[6],_[9]=g.elements[7],_[10]=g.elements[8],_[11]=0):ArrayBuffer.isView(g)?_.set(new g.constructor(g.buffer,g.byteOffset,_.length)):g.toArray(_,y)}function v(g,_,y,w){const M=g.value,T=_+"_"+y;if(w[T]===void 0)return typeof M=="number"||typeof M=="boolean"?w[T]=M:ArrayBuffer.isView(M)?w[T]=M.slice():w[T]=M.clone(),!0;{const A=w[T];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return w[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function b(g){const _=g.uniforms;let y=0;const w=16;for(let T=0,A=_.length;T<A;T++){const P=Array.isArray(_[T])?_[T]:[_[T]];for(let C=0,N=P.length;C<N;C++){const L=P[C],D=Array.isArray(L.value)?L.value:[L.value];for(let k=0,z=D.length;k<z;k++){const X=D[k],U=p(X),q=y%w,O=q%U.boundary,Z=q+O;y+=O,Z!==0&&w-Z<U.storage&&(y+=w-Z),L.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=U.storage}}}const M=y%w;return M>0&&(y+=w-M),g.__size=y,g.__cache={},this}function p(g){const _={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(_.boundary=4,_.storage=4):g.isVector2?(_.boundary=8,_.storage=8):g.isVector3||g.isColor?(_.boundary=16,_.storage=12):g.isVector4?(_.boundary=16,_.storage=16):g.isMatrix3?(_.boundary=48,_.storage=48):g.isMatrix4?(_.boundary=64,_.storage=64):g.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(_.boundary=16,_.storage=g.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",g),_}function S(g){const _=g.target;_.removeEventListener("dispose",S);const y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function x(){for(const g in s)i.deleteBuffer(s[g]);a=[],s={},r={}}return{bind:l,update:c,dispose:x}}const r_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Un=null;function a_(){return Un===null&&(Un=new Li(r_,16,16,Ji,Yt),Un.name="DFG_LUT",Un.minFilter=Tt,Un.magFilter=Tt,Un.wrapS=zn,Un.wrapT=zn,Un.generateMipmaps=!1,Un.needsUpdate=!0),Un}class o_{constructor(e={}){const{canvas:t=Dp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=nn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const v=f,b=new Set([nl,tl,el]),p=new Set([nn,Wn,Yi,Ls,$c,Qc]),S=new Uint32Array(4),x=new Int32Array(4),g=new F;let _=null,y=null;const w=[],M=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let P=!1,C=null,N=null,L=null,D=null;this._outputColorSpace=It;let k=0,z=0,X=null,U=-1,q=null;const O=new ct,Z=new ct;let te=null;const me=new De(0);let oe=0,ue=t.width,H=t.height,j=1,ae=null,de=null;const ce=new ct(0,0,ue,H),ve=new ct(0,0,ue,H);let $e=!1;const Ce=new ks;let je=!1,Ee=!1;const We=new qe,Qe=new F,lt=new ct,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Q=!1;function he(){return X===null?j:1}let B=n;function nt(R,G){return t.getContext(R,G)}let it,I,E,W,K,ee,fe,pe,ne,re,xe,ke,be,ge,Le,ze,Ye,V,_e,se,ye,Te,le;try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Kc}`),t.addEventListener("webglcontextlost",yt,!1),t.addEventListener("webglcontextrestored",dt,!1),t.addEventListener("webglcontextcreationerror",_n,!1),B===null){const G="webgl2";if(B=nt(G,R),B===null)throw nt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(R){throw t.removeEventListener("webglcontextlost",yt,!1),t.removeEventListener("webglcontextrestored",dt,!1),t.removeEventListener("webglcontextcreationerror",_n,!1),Je("WebGLRenderer: "+R.message),R}function Ve(){it=new av(B),it.init(),ye=new Zx(B,it),I=new Jb(B,it,e,ye),E=new Yx(B,it),I.reversedDepthBuffer&&d&&E.buffers.depth.setReversed(!0),N=B.createFramebuffer(),L=B.createFramebuffer(),D=B.createFramebuffer(),W=new lv(B),K=new Ux,ee=new Jx(B,it,E,K,I,ye,W),fe=new rv(A),pe=new hg(B),Te=new Kb(B,pe),ne=new ov(B,pe,W,Te),re=new hv(B,ne,pe,Te,W),V=new uv(B,I,ee),Le=new Zb(K),xe=new Nx(A,fe,it,I,Te,Le),ke=new i_(A,K),be=new kx,ge=new Hx(it),Ye=new jb(A,fe,E,re,m,l),ze=new Kx(A,re,I),le=new s_(B,W,I,E),_e=new Yb(B,it,W),se=new cv(B,it,W),W.programs=xe.programs,A.capabilities=I,A.extensions=it,A.properties=K,A.renderLists=be,A.shadowMap=ze,A.state=E,A.info=W}v!==nn&&(T=new fv(v,t.width,t.height,o,s,r));const Fe=new t_(A,B);this.xr=Fe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const R=it.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=it.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(R){R!==void 0&&(j=R,this.setSize(ue,H,!1))},this.getSize=function(R){return R.set(ue,H)},this.setSize=function(R,G,$=!0){if(Fe.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=R,H=G,t.width=Math.floor(R*j),t.height=Math.floor(G*j),$===!0&&(t.style.width=R+"px",t.style.height=G+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(ue*j,H*j).floor()},this.setDrawingBufferSize=function(R,G,$){ue=R,H=G,j=$,t.width=Math.floor(R*$),t.height=Math.floor(G*$),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(v===nn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(O)},this.getViewport=function(R){return R.copy(ce)},this.setViewport=function(R,G,$,Y){R.isVector4?ce.set(R.x,R.y,R.z,R.w):ce.set(R,G,$,Y),E.viewport(O.copy(ce).multiplyScalar(j).round())},this.getScissor=function(R){return R.copy(ve)},this.setScissor=function(R,G,$,Y){R.isVector4?ve.set(R.x,R.y,R.z,R.w):ve.set(R,G,$,Y),E.scissor(Z.copy(ve).multiplyScalar(j).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(R){E.setScissorTest($e=R)},this.setOpaqueSort=function(R){ae=R},this.setTransparentSort=function(R){de=R},this.getClearColor=function(R){return R.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,$=!0){let Y=0;if(R){let J=!1;if(X!==null){const we=X.texture.format;J=b.has(we)}if(J){const we=X.texture.type,Re=p.has(we),Se=Ye.getClearColor(),Ie=Ye.getClearAlpha(),Oe=Se.r,tt=Se.g,rt=Se.b;Re?(S[0]=Oe,S[1]=tt,S[2]=rt,S[3]=Ie,B.clearBufferuiv(B.COLOR,0,S)):(x[0]=Oe,x[1]=tt,x[2]=rt,x[3]=Ie,B.clearBufferiv(B.COLOR,0,x))}else Y|=B.COLOR_BUFFER_BIT}G&&(Y|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Y|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&B.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),C=R},this.dispose=function(){t.removeEventListener("webglcontextlost",yt,!1),t.removeEventListener("webglcontextrestored",dt,!1),t.removeEventListener("webglcontextcreationerror",_n,!1),Ye.dispose(),be.dispose(),ge.dispose(),K.dispose(),fe.dispose(),re.dispose(),Te.dispose(),le.dispose(),xe.dispose(),Fe.dispose(),Fe.removeEventListener("sessionstart",Fl),Fe.removeEventListener("sessionend",kl),Ni.stop()};function yt(R){R.preventDefault(),wa("WebGLRenderer: Context Lost."),P=!0}function dt(){wa("WebGLRenderer: Context Restored."),P=!1;const R=W.autoReset,G=ze.enabled,$=ze.autoUpdate,Y=ze.needsUpdate,J=ze.type;Ve(),W.autoReset=R,ze.enabled=G,ze.autoUpdate=$,ze.needsUpdate=Y,ze.type=J}function _n(R){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ln(R){const G=R.target;G.removeEventListener("dispose",Ln),Xf(G)}function Xf(R){jf(R),K.remove(R)}function jf(R){const G=K.get(R).programs;G!==void 0&&(G.forEach(function($){xe.releaseProgram($)}),R.isShaderMaterial&&xe.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,$,Y,J,we){G===null&&(G=ie);const Re=J.isMesh&&J.matrixWorld.determinantAffine()<0,Se=Jf(R,G,$,Y,J);E.setMaterial(Y,Re);let Ie=$.index,Oe=1;if(Y.wireframe===!0){if(Ie=ne.getWireframeAttribute($),Ie===void 0)return;Oe=2}const tt=$.drawRange,rt=$.attributes.position;let Ne=tt.start*Oe,ft=(tt.start+tt.count)*Oe;we!==null&&(Ne=Math.max(Ne,we.start*Oe),ft=Math.min(ft,(we.start+we.count)*Oe)),Ie!==null?(Ne=Math.max(Ne,0),ft=Math.min(ft,Ie.count)):rt!=null&&(Ne=Math.max(Ne,0),ft=Math.min(ft,rt.count));const Pt=ft-Ne;if(Pt<0||Pt===1/0)return;Te.setup(J,Y,Se,$,Ie);let St,_t=_e;if(Ie!==null&&(St=pe.get(Ie),_t=se,_t.setIndex(St)),J.isMesh)Y.wireframe===!0?(E.setLineWidth(Y.wireframeLinewidth*he()),_t.setMode(B.LINES)):_t.setMode(B.TRIANGLES);else if(J.isLine){let Vt=Y.linewidth;Vt===void 0&&(Vt=1),E.setLineWidth(Vt*he()),J.isLineSegments?_t.setMode(B.LINES):J.isLineLoop?_t.setMode(B.LINE_LOOP):_t.setMode(B.LINE_STRIP)}else J.isPoints?_t.setMode(B.POINTS):J.isSprite&&_t.setMode(B.TRIANGLES);if(J.isBatchedMesh)if(it.get("WEBGL_multi_draw"))_t.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const Vt=J._multiDrawStarts,Ae=J._multiDrawCounts,Jt=J._multiDrawCount,ut=Ie?pe.get(Ie).bytesPerElement:1,pn=K.get(Y).currentProgram.getUniforms();for(let In=0;In<Jt;In++)pn.setValue(B,"_gl_DrawID",In),_t.render(Vt[In]/ut,Ae[In])}else if(J.isInstancedMesh)_t.renderInstances(Ne,Pt,J.count);else if($.isInstancedBufferGeometry){const Vt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ae=Math.min($.instanceCount,Vt);_t.renderInstances(Ne,Pt,Ae)}else _t.render(Ne,Pt)};function Ul(R,G,$,Y){C!==null&&R.isNodeMaterial&&C.setObject(Y,R),je===!0&&Le.setState(R,$,!1),R.transparent===!0&&R.side===tn&&R.forceSinglePass===!1?(R.side=jt,R.needsUpdate=!0,Pr(R,G,Y),R.side=Ci,R.needsUpdate=!0,Pr(R,G,Y),R.side=tn):Pr(R,G,Y)}this.compile=function(R,G,$=null){$===null&&($=R),C!==null&&C.renderStart(R,G,$),y=ge.get($),y.init(G),M.push(y),$.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(y.pushLight(J),J.castShadow&&y.pushShadow(J))}),R!==$&&R.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(y.pushLight(J),J.castShadow&&y.pushShadow(J))}),y.setupLights(),C!==null&&C.updateLights(y.state.lightsArray),Ee=this.localClippingEnabled,je=Le.init(this.clippingPlanes,Ee),je===!0&&Le.setGlobalState(this.clippingPlanes,G),C!==null&&ze.render(y.state.shadowsArray,$,G);const Y=new Set;return R.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const we=J.material;if(we)if(Array.isArray(we))for(let Re=0;Re<we.length;Re++){const Se=we[Re];Ul(Se,$,G,J),Y.add(Se)}else Ul(we,$,G,J),Y.add(we)}),y=M.pop(),C!==null&&C.renderEnd(),Y},this.compileAsync=function(R,G,$=null){const Y=this.compile(R,G,$);return new Promise(J=>{function we(){if(Y.forEach(function(Re){const Ie=K.get(Re).currentProgram;(Ie===void 0||Ie.isReady())&&Y.delete(Re)}),Y.size===0){J(R);return}setTimeout(we,10)}it.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Ha=null;function Kf(R){Ha&&Ha(R)}function Fl(){Ni.stop()}function kl(){Ni.start()}const Ni=new Xd;Ni.setAnimationLoop(Kf),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(R){Ha=R,Fe.setAnimationLoop(R),R===null?Ni.stop():Ni.start()},Fe.addEventListener("sessionstart",Fl),Fe.addEventListener("sessionend",kl),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;C!==null&&C.renderStart(R,G);const $=Fe.enabled===!0&&Fe.isPresenting===!0,Y=T!==null&&(X===null||$)&&T.begin(A,X);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Fe.enabled===!0&&Fe.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Fe.cameraAutoUpdate===!0&&Fe.updateCamera(G),G=Fe.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,G,X),y=ge.get(R,M.length),y.init(G),y.state.textureUnits=ee.getTextureUnits(),M.push(y),We.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Ce.setFromProjectionMatrix(We,Vn,G.reversedDepth),Ee=this.localClippingEnabled,je=Le.init(this.clippingPlanes,Ee),_=be.get(R,w.length),_.init(),w.push(_),Fe.enabled===!0&&Fe.isPresenting===!0){const Re=A.xr.getDepthSensingMesh();Re!==null&&Wa(Re,G,-1/0,A.sortObjects)}Wa(R,G,0,A.sortObjects),_.finish(),C!==null&&C.updateLights(y.state.lightsArray),A.sortObjects===!0&&_.sort(ae,de),Q=Fe.enabled===!1||Fe.isPresenting===!1||Fe.hasDepthSensing()===!1,Q&&Ye.addToRenderList(_,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),je===!0&&Le.beginShadows();const J=y.state.shadowsArray;if(ze.render(J,R,G),je===!0&&Le.endShadows(),(Y&&T.hasRenderPass())===!1){const Re=_.opaque,Se=_.transmissive;if(y.setupLights(),G.isArrayCamera){const Ie=G.cameras;if(Se.length>0)for(let Oe=0,tt=Ie.length;Oe<tt;Oe++){const rt=Ie[Oe];Bl(Re,Se,R,rt)}Q&&Ye.render(R);for(let Oe=0,tt=Ie.length;Oe<tt;Oe++){const rt=Ie[Oe];Ol(_,R,rt,rt.viewport)}}else Se.length>0&&Bl(Re,Se,R,G),Q&&Ye.render(R),Ol(_,R,G)}X!==null&&z===0&&(ee.updateMultisampleRenderTarget(X),ee.updateRenderTargetMipmap(X)),Y&&T.end(A),R.isScene===!0&&R.onAfterRender(A,R,G),Te.resetDefaultState(),U=-1,q=null,M.pop(),M.length>0?(y=M[M.length-1],ee.setTextureUnits(y.state.textureUnits),je===!0&&Le.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,w.pop(),w.length>0?_=w[w.length-1]:_=null,C!==null&&C.renderEnd()};function Wa(R,G,$,Y){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLightProbeGrid)y.pushLightProbeGrid(R);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||R.intersectsFrustum(Ce)){Y&&lt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(We);const Re=re.update(R),Se=R.material;Se.visible&&_.push(R,Re,Se,$,lt.z,null,G)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||R.intersectsFrustum(Ce))){const Re=re.update(R),Se=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),lt.copy(R.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),lt.copy(Re.boundingSphere.center)),lt.applyMatrix4(R.matrixWorld).applyMatrix4(We)),Array.isArray(Se)){const Ie=Re.groups;for(let Oe=0,tt=Ie.length;Oe<tt;Oe++){const rt=Ie[Oe],Ne=Se[rt.materialIndex];Ne&&Ne.visible&&_.push(R,Re,Ne,$,lt.z,rt,G)}}else Se.visible&&_.push(R,Re,Se,$,lt.z,null,G)}}const we=R.children;for(let Re=0,Se=we.length;Re<Se;Re++)Wa(we[Re],G,$,Y)}function Ol(R,G,$,Y){const{opaque:J,transmissive:we,transparent:Re}=R;y.setupLightsView($),je===!0&&Le.setGlobalState(A.clippingPlanes,$),Y&&E.viewport(O.copy(Y)),J.length>0&&Cr(J,G,$),we.length>0&&Cr(we,G,$),Re.length>0&&Cr(Re,G,$),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function Bl(R,G,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[Y.id]===void 0){const Ne=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[Y.id]=new Lt(1,1,{generateMipmaps:!0,type:Ne?Yt:nn,minFilter:Gn,samples:Math.max(4,I.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}const we=y.state.transmissionRenderTarget[Y.id],Re=Y.viewport||O;we.setSize(Re.z*A.transmissionResolutionScale,Re.w*A.transmissionResolutionScale);const Se=A.getRenderTarget(),Ie=A.getActiveCubeFace(),Oe=A.getActiveMipmapLevel();A.setRenderTarget(we),A.getClearColor(me),oe=A.getClearAlpha(),oe<1&&A.setClearColor(16777215,.5),A.clear(),Q&&Ye.render($);const tt=A.toneMapping;A.toneMapping=Hn;const rt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),y.setupLightsView(Y),je===!0&&Le.setGlobalState(A.clippingPlanes,Y),Cr(R,$,Y),ee.updateMultisampleRenderTarget(we),ee.updateRenderTargetMipmap(we),it.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let ft=0,Pt=G.length;ft<Pt;ft++){const St=G[ft],{object:_t,geometry:Vt,material:Ae,group:Jt}=St;if(Ae.side===tn&&_t.layers.test(Y.layers)){const ut=Ae.side;Ae.side=jt,Ae.needsUpdate=!0,zl(_t,$,Y,Vt,Ae,Jt),Ae.side=ut,Ae.needsUpdate=!0,Ne=!0}}Ne===!0&&(ee.updateMultisampleRenderTarget(we),ee.updateRenderTargetMipmap(we))}A.setRenderTarget(Se,Ie,Oe),A.setClearColor(me,oe),rt!==void 0&&(Y.viewport=rt),A.toneMapping=tt}function Cr(R,G,$){const Y=G.isScene===!0?G.overrideMaterial:null;for(let J=0,we=R.length;J<we;J++){const Re=R[J],{object:Se,geometry:Ie,group:Oe}=Re;let tt=Re.material;tt.allowOverride===!0&&Y!==null&&(tt=Y),Se.layers.test($.layers)&&zl(Se,G,$,Ie,tt,Oe)}}function zl(R,G,$,Y,J,we){C!==null&&J.isNodeMaterial&&C.setObject(R,J),R.onBeforeRender(A,G,$,Y,J,we),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(A,G,$,Y,R,we),J.transparent===!0&&J.side===tn&&J.forceSinglePass===!1?(J.side=jt,J.needsUpdate=!0,A.renderBufferDirect($,G,Y,J,R,we),J.side=Ci,J.needsUpdate=!0,A.renderBufferDirect($,G,Y,J,R,we),J.side=tn):A.renderBufferDirect($,G,Y,J,R,we),R.onAfterRender(A,G,$,Y,J,we)}function Pr(R,G,$){G.isScene!==!0&&(G=ie);const Y=K.get(R),J=y.state.lights,we=y.state.shadowsArray,Re=J.state.version,Se=xe.getParameters(R,J.state,we,G,$,y.state.lightProbeGridArray),Ie=xe.getProgramCacheKey(Se);let Oe=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,Y.fog=G.fog;const tt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=fe.get(R.envMap||Y.environment,tt),Y.envMapRotation=Y.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Oe===void 0&&(R.addEventListener("dispose",Ln),Oe=new Map,Y.programs=Oe);let rt=Oe.get(Ie);if(rt!==void 0){if(Y.currentProgram===rt&&Y.lightsStateVersion===Re)return Vl(R,Se),rt}else Se.uniforms=xe.getUniforms(R),C!==null&&R.isNodeMaterial&&C.build(R,$,Se),R.onBeforeCompile(Se,A),rt=xe.acquireProgram(Se,Ie),Oe.set(Ie,rt),Y.uniforms=Se.uniforms;const Ne=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ne.clippingPlanes=Le.uniform),Vl(R,Se),Y.needsLights=$f(R),Y.lightsStateVersion=Re,Y.needsLights&&(Ne.ambientLightColor.value=J.state.ambient,Ne.lightProbe.value=J.state.probe,Ne.sunLights.value=J.state.sun,Ne.sunLightShadows.value=J.state.sunShadow,Ne.directionalLights.value=J.state.directional,Ne.directionalLightShadows.value=J.state.directionalShadow,Ne.spotLights.value=J.state.spot,Ne.spotLightShadows.value=J.state.spotShadow,Ne.rectAreaLights.value=J.state.rectArea,Ne.ltc_1.value=J.state.rectAreaLTC1,Ne.ltc_2.value=J.state.rectAreaLTC2,Ne.pointLights.value=J.state.point,Ne.pointLightShadows.value=J.state.pointShadow,Ne.hemisphereLights.value=J.state.hemi,Ne.sunShadowMatrix.value=J.state.sunShadowMatrix,Ne.sunShadowCascade.value=J.state.sunShadowCascade,Ne.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ne.spotLightMatrix.value=J.state.spotLightMatrix,Ne.spotLightMap.value=J.state.spotLightMap,Ne.pointShadowMatrix.value=J.state.pointShadowMatrix),Y.lightProbeGrid=y.state.lightProbeGridArray.length>0,Y.currentProgram=rt,Y.uniformsList=null,rt}function Gl(R){if(R.uniformsList===null){const G=R.currentProgram.getUniforms();R.uniformsList=ga.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function Vl(R,G){const $=K.get(R);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function Yf(R,G){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;g.setFromMatrixPosition(G.matrixWorld);for(let $=0,Y=R.length;$<Y;$++){const J=R[$];if(J.texture!==null&&J.boundingBox.containsPoint(g))return J}return null}function Jf(R,G,$,Y,J){G.isScene!==!0&&(G=ie),ee.resetTextureUnits();const we=G.fog,Re=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?G.environment:null,Se=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:at.workingColorSpace,Ie=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Oe=fe.get(Y.envMap||Re,Ie),tt=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,rt=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ne=!!$.morphAttributes.position,ft=!!$.morphAttributes.normal,Pt=!!$.morphAttributes.color;let St=Hn;Y.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(St=A.toneMapping);const _t=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Vt=_t!==void 0?_t.length:0,Ae=K.get(Y),Jt=y.state.lights;if(je===!0&&(Ee===!0||R!==q)){const Mt=R===q&&Y.id===U;Le.setState(Y,R,Mt)}let ut=!1;Y.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==Jt.state.version||Ae.outputColorSpace!==Se||J.isBatchedMesh&&Ae.batching===!1||!J.isBatchedMesh&&Ae.batching===!0||J.isBatchedMesh&&Ae.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ae.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ae.instancing===!1||!J.isInstancedMesh&&Ae.instancing===!0||J.isSkinnedMesh&&Ae.skinning===!1||!J.isSkinnedMesh&&Ae.skinning===!0||J.isInstancedMesh&&Ae.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ae.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ae.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ae.instancingMorph===!1&&J.morphTexture!==null||Ae.envMap!==Oe||Y.fog===!0&&Ae.fog!==we||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Le.numPlanes||Ae.numIntersection!==Le.numIntersection)||Ae.vertexAlphas!==tt||Ae.vertexTangents!==rt||Ae.morphTargets!==Ne||Ae.morphNormals!==ft||Ae.morphColors!==Pt||Ae.toneMapping!==St||Ae.morphTargetsCount!==Vt||!!Ae.lightProbeGrid!=y.state.lightProbeGridArray.length>0)&&(ut=!0):(ut=!0,Ae.__version=Y.version);let pn=Ae.currentProgram;ut===!0&&(pn=Pr(Y,G,J),C&&Y.isNodeMaterial&&C.onUpdateProgram(Y,pn,Ae));let In=!1,hi=!1,es=!1;const vt=pn.getUniforms(),Rt=Ae.uniforms;if(E.useProgram(pn.program)&&(In=!0,hi=!0,es=!0),Y.id!==U&&(U=Y.id,hi=!0),Ae.needsLights){const Mt=Yf(y.state.lightProbeGridArray,J);Ae.lightProbeGrid!==Mt&&(Ae.lightProbeGrid=Mt,hi=!0)}if(In||q!==R){E.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),vt.setValue(B,"projectionMatrix",R.projectionMatrix),vt.setValue(B,"viewMatrix",R.matrixWorldInverse);const fi=vt.map.cameraPosition;fi!==void 0&&fi.setValue(B,Qe.setFromMatrixPosition(R.matrixWorld)),I.logarithmicDepthBuffer&&vt.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&vt.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),q!==R&&(q=R,hi=!0,es=!0)}if(Ae.needsLights&&(Jt.state.sunShadowMap.length>0&&vt.setValue(B,"sunShadowMap",Jt.state.sunShadowMap,ee),Jt.state.directionalShadowMap.length>0&&vt.setValue(B,"directionalShadowMap",Jt.state.directionalShadowMap,ee),Jt.state.spotShadowMap.length>0&&vt.setValue(B,"spotShadowMap",Jt.state.spotShadowMap,ee),Jt.state.pointShadowMap.length>0&&vt.setValue(B,"pointShadowMap",Jt.state.pointShadowMap,ee)),J.isSkinnedMesh){vt.setOptional(B,J,"bindMatrix"),vt.setOptional(B,J,"bindMatrixInverse");const Mt=J.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),vt.setValue(B,"boneTexture",Mt.boneTexture,ee))}J.isBatchedMesh&&(vt.setOptional(B,J,"batchingTexture"),vt.setValue(B,"batchingTexture",J._matricesTexture,ee),vt.setOptional(B,J,"batchingIdTexture"),vt.setValue(B,"batchingIdTexture",J._indirectTexture,ee),vt.setOptional(B,J,"batchingColorTexture"),J._colorsTexture!==null&&vt.setValue(B,"batchingColorTexture",J._colorsTexture,ee));const di=$.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&V.update(J,$,pn),(hi||Ae.receiveShadow!==J.receiveShadow)&&(Ae.receiveShadow=J.receiveShadow,vt.setValue(B,"receiveShadow",J.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&G.environment!==null&&(Rt.envMapIntensity.value=G.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=a_()),hi){if(vt.setValue(B,"toneMappingExposure",A.toneMappingExposure),Ae.needsLights&&Zf(Rt,es),we&&Y.fog===!0&&ke.refreshFogUniforms(Rt,we),ke.refreshMaterialUniforms(Rt,Y,j,H,y.state.transmissionRenderTarget[R.id]),Ae.needsLights&&Ae.lightProbeGrid){const Mt=Ae.lightProbeGrid;Rt.probesSH.value=Mt.texture,Rt.probesMin.value.copy(Mt.boundingBox.min),Rt.probesMax.value.copy(Mt.boundingBox.max),Rt.probesResolution.value.copy(Mt.resolution)}ga.upload(B,Gl(Ae),Rt,ee)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ga.upload(B,Gl(Ae),Rt,ee),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&vt.setValue(B,"center",J.center),vt.setValue(B,"modelViewMatrix",J.modelViewMatrix),vt.setValue(B,"normalMatrix",J.normalMatrix),vt.setValue(B,"modelMatrix",J.matrixWorld),Y.uniformsGroups!==void 0){const Mt=Y.uniformsGroups;for(let fi=0,ts=Mt.length;fi<ts;fi++){const Wl=Mt[fi];le.update(Wl,pn),le.bind(Wl,pn)}}return pn}function Zf(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.sunLights.needsUpdate=G,R.sunLightShadows.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function $f(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(R,G,$){const Y=K.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),K.get(R.texture).__webglTexture=G,K.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){const $=K.get(R);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,$=0){X=R,k=G,z=$;let Y=null,J=!1,we=!1;if(R){const Se=K.get(R);if(Se.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(B.FRAMEBUFFER,Se.__webglFramebuffer),O.copy(R.viewport),Z.copy(R.scissor),te=R.scissorTest,E.viewport(O),E.scissor(Z),E.setScissorTest(te),U=-1;return}else if(Se.__webglFramebuffer===void 0)ee.setupRenderTarget(R);else if(Se.__hasExternalTextures)ee.rebindTextures(R,K.get(R.texture).__webglTexture,K.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const tt=R.depthTexture;if(Se.__boundDepthTexture!==tt){if(tt!==null&&K.has(tt)&&(R.width!==tt.image.width||R.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(R)}}const Ie=R.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(we=!0);const Oe=K.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Oe[G])?Y=Oe[G][$]:Y=Oe[G],J=!0):R.samples>0&&ee.useMultisampledRTT(R)===!1?Y=K.get(R).__webglMultisampledFramebuffer:Array.isArray(Oe)?Y=Oe[$]:Y=Oe,O.copy(R.viewport),Z.copy(R.scissor),te=R.scissorTest}else O.copy(ce).multiplyScalar(j).floor(),Z.copy(ve).multiplyScalar(j).floor(),te=$e;if($!==0&&(Y=N),E.bindFramebuffer(B.FRAMEBUFFER,Y)&&E.drawBuffers(R,Y),E.viewport(O),E.scissor(Z),E.setScissorTest(te),J){const Se=K.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+G,Se.__webglTexture,$)}else if(we){const Se=G;for(let Ie=0;Ie<R.textures.length;Ie++){const Oe=K.get(R.textures[Ie]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ie,Oe.__webglTexture,$,Se)}}else if(R!==null&&$!==0){const Se=K.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Se.__webglTexture,$)}U=-1};function Hl(R){const G=K.get(R);return(G.__readFormat!==R.format||G.__readType!==R.type)&&(G.__readFormat=R.format,G.__readType=R.type,G.__formatReadable=I.textureFormatReadable(R.format),G.__typeReadable=I.textureTypeReadable(R.type)),G}this.readRenderTargetPixels=function(R,G,$,Y,J,we,Re,Se=0){if(!(R&&R.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=K.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(Ie=Ie[Re]),Ie){E.bindFramebuffer(B.FRAMEBUFFER,Ie);try{const Oe=R.textures[Se],tt=Oe.format,rt=Oe.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Se);const Ne=Hl(Oe);if(Ne.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-Y&&$>=0&&$<=R.height-J&&B.readPixels(G,$,Y,J,ye.convert(tt),ye.convert(rt),we)}finally{const Oe=X!==null?K.get(X).__webglFramebuffer:null;E.bindFramebuffer(B.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(R,G,$,Y,J,we,Re,Se=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=K.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(Ie=Ie[Re]),Ie)if(G>=0&&G<=R.width-Y&&$>=0&&$<=R.height-J){E.bindFramebuffer(B.FRAMEBUFFER,Ie);const Oe=R.textures[Se],tt=Oe.format,rt=Oe.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Se);const Ne=Hl(Oe);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ft=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ft),B.bufferData(B.PIXEL_PACK_BUFFER,we.byteLength,B.STREAM_READ),B.readPixels(G,$,Y,J,ye.convert(tt),ye.convert(rt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const Pt=X!==null?K.get(X).__webglFramebuffer:null;E.bindFramebuffer(B.FRAMEBUFFER,Pt);const St=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Lp(B,St,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ft),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,we),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ft),B.deleteSync(St),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,$=0){const Y=Math.pow(2,-$),J=Math.floor(R.image.width*Y),we=Math.floor(R.image.height*Y),Re=G!==null?G.x:0,Se=G!==null?G.y:0;ee.setTexture2D(R,0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,Re,Se,J,we),E.unbindTexture()},this.copyTextureToTexture=function(R,G,$=null,Y=null,J=0,we=0){let Re,Se,Ie,Oe,tt,rt,Ne,ft,Pt;const St=R.isCompressedTexture?R.mipmaps[we]:R.image;if($!==null)Re=$.max.x-$.min.x,Se=$.max.y-$.min.y,Ie=$.isBox3?$.max.z-$.min.z:1,Oe=$.min.x,tt=$.min.y,rt=$.isBox3?$.min.z:0;else{const Rt=Math.pow(2,-J);Re=Math.floor(St.width*Rt),Se=Math.floor(St.height*Rt),R.isDataArrayTexture?Ie=St.depth:R.isData3DTexture?Ie=Math.floor(St.depth*Rt):Ie=1,Oe=0,tt=0,rt=0}Y!==null?(Ne=Y.x,ft=Y.y,Pt=Y.z):(Ne=0,ft=0,Pt=0);const _t=ye.convert(G.format),Vt=ye.convert(G.type);let Ae;G.isData3DTexture?(ee.setTexture3D(G,0),Ae=B.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ee.setTexture2DArray(G,0),Ae=B.TEXTURE_2D_ARRAY):(ee.setTexture2D(G,0),Ae=B.TEXTURE_2D),E.activeTexture(B.TEXTURE0),E.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),E.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),E.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment);const Jt=E.getParameter(B.UNPACK_ROW_LENGTH),ut=E.getParameter(B.UNPACK_IMAGE_HEIGHT),pn=E.getParameter(B.UNPACK_SKIP_PIXELS),In=E.getParameter(B.UNPACK_SKIP_ROWS),hi=E.getParameter(B.UNPACK_SKIP_IMAGES);E.pixelStorei(B.UNPACK_ROW_LENGTH,St.width),E.pixelStorei(B.UNPACK_IMAGE_HEIGHT,St.height),E.pixelStorei(B.UNPACK_SKIP_PIXELS,Oe),E.pixelStorei(B.UNPACK_SKIP_ROWS,tt),E.pixelStorei(B.UNPACK_SKIP_IMAGES,rt);const es=R.isDataArrayTexture||R.isData3DTexture,vt=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){const Rt=K.get(R),di=K.get(G),Mt=K.get(Rt.__renderTarget),fi=K.get(di.__renderTarget);E.bindFramebuffer(B.READ_FRAMEBUFFER,Mt.__webglFramebuffer),E.bindFramebuffer(B.DRAW_FRAMEBUFFER,fi.__webglFramebuffer);for(let ts=0;ts<Ie;ts++)es&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,K.get(R).__webglTexture,J,rt+ts),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,K.get(G).__webglTexture,we,Pt+ts)),B.blitFramebuffer(Oe,tt,Re,Se,Ne,ft,Re,Se,B.DEPTH_BUFFER_BIT,B.NEAREST);E.bindFramebuffer(B.READ_FRAMEBUFFER,null),E.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(J!==0||R.isRenderTargetTexture||K.has(R)){const Rt=K.get(R),di=K.get(G);E.bindFramebuffer(B.READ_FRAMEBUFFER,L),E.bindFramebuffer(B.DRAW_FRAMEBUFFER,D);for(let Mt=0;Mt<Ie;Mt++)es?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Rt.__webglTexture,J,rt+Mt):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Rt.__webglTexture,J),vt?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,di.__webglTexture,we,Pt+Mt):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,di.__webglTexture,we),J!==0?B.blitFramebuffer(Oe,tt,Re,Se,Ne,ft,Re,Se,B.COLOR_BUFFER_BIT,B.NEAREST):vt?B.copyTexSubImage3D(Ae,we,Ne,ft,Pt+Mt,Oe,tt,Re,Se):B.copyTexSubImage2D(Ae,we,Ne,ft,Oe,tt,Re,Se);E.bindFramebuffer(B.READ_FRAMEBUFFER,null),E.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else vt?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Ae,we,Ne,ft,Pt,Re,Se,Ie,_t,Vt,St.data):G.isCompressedArrayTexture?B.compressedTexSubImage3D(Ae,we,Ne,ft,Pt,Re,Se,Ie,_t,St.data):B.texSubImage3D(Ae,we,Ne,ft,Pt,Re,Se,Ie,_t,Vt,St):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,we,Ne,ft,Re,Se,_t,Vt,St.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,we,Ne,ft,St.width,St.height,_t,St.data):B.texSubImage2D(B.TEXTURE_2D,we,Ne,ft,Re,Se,_t,Vt,St);E.pixelStorei(B.UNPACK_ROW_LENGTH,Jt),E.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ut),E.pixelStorei(B.UNPACK_SKIP_PIXELS,pn),E.pixelStorei(B.UNPACK_SKIP_ROWS,In),E.pixelStorei(B.UNPACK_SKIP_IMAGES,hi),we===0&&G.generateMipmaps&&B.generateMipmap(Ae),E.unbindTexture()},this.initRenderTarget=function(R){K.get(R).__webglFramebuffer===void 0&&ee.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ee.setTextureCube(R,0):R.isData3DTexture?ee.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ee.setTexture2DArray(R,0):ee.setTexture2D(R,0),E.unbindTexture()},this.resetState=function(){k=0,z=0,X=null,E.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}function Xi(i,e){let t=Math.imul(i,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),(t^t>>>16)/2147483648}function zt(i,e,t,n=t){i*=t,e*=n;const s=Math.floor(i),r=Math.floor(e);i-=s,e-=r,i*=i*(3-2*i),e*=e*(3-2*e);const a=s&t-1,o=s+1&t-1,l=r&n-1,c=r+1&n-1;return(1-e)*((1-i)*Xi(a,l)+i*Xi(o,l))+e*((1-i)*Xi(a,c)+i*Xi(o,c))}function c_(i,e,t){const n=Math.floor(e*8),s=t?Xi(17,n):0;i+=s,e+=s+.021*zt(i,e,4,8)+.005*zt(i,e,8,32);const a=(1+Math.sin(2*Math.PI*(e*38+1.2*zt(i,e,4,16))))*.5;let o=.08*zt(i,e,4,8)+.095*zt(i,e,8,64)+.075*zt(i,e,16,128)-.11*a*a*a*a*a;if(t){const l=i*2-Math.floor(i*2);o+=.115*Xi(n,Math.floor(i*2)&1)-.28*Math.max(0,1-Math.min(l,1-l)*230)}return o}function l_(i,e){const t=zt(i,e,4)*.32+zt(i,e,16)*.075+zt(i,e,64)*.026,n=Math.abs(Math.sin(Math.PI*(i-2*e+t)));return .055*zt(i,e,8)-.17*Math.exp(-n*7)-.31*Math.exp(-n*38)}function ef(i){const e=i==="wood"||i==="oak",t=i==="brushed"?64:256,n=256,s=new Uint8Array(t*n*4),r=new Uint8Array(s.length);let a=0;for(let l=0;l<n;l++)for(let c=0;c<t;c++){const u=c/t,h=l/n,d=Xi(c+13,l);let f;if(e)f=c_(u,h,i==="oak")+d*.033;else if(i==="marble")f=l_(u,h)+d*.024;else if(i==="quartz")f=zt(u,h,32)*.043+d*.082-(d<-.93?.22:0);else if(i==="brushed")f=.105*zt(u,h,4,128)+.03*d;else if(i==="weave"){const b=Math.cos(c*Math.PI/2),p=Math.cos(l*Math.PI/2);f=.1*(b+p)+d*.22+.078*zt(u,h,32)+.049*zt(u,h,8)}else{const b=zt(u,h,4)+.6*zt(u,h,16)+.45*zt(u,h,64);f=i==="stone"?.075*b+.115*d:.024*b+.045*d}const m=Math.min(255,Math.round(188*(1+f)));a+=m;const v=(l*t+c)*4;s[v]=s[v+1]=s[v+2]=m,s[v+3]=255}const o=(l,c)=>s[((c&n-1)*t+(l&t-1))*4];for(let l=0;l<n;l++)for(let c=0;c<t;c++){const u=(l*t+c)*4;r[u]=128+(o(c-1,l)-o(c+1,l))*.5,r[u+1]=128+(o(c,l-1)-o(c,l+1))*.5,r[u+2]=r[u+3]=255}return{albedo:s,normals:r,width:t,height:n,sum:a}}typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&(self.onmessage=({data:i})=>{for(const e of i){const t=ef(e);self.postMessage({pattern:e,pixels:t},[t.albedo.buffer,t.normals.buffer])}self.close()});const u_=/\b(wood|veneer|walnut|ash|oak|maple|joinery|panelling|cabinetry|cabinets?|trim|quartz|marble|granite|stone|counters?|desktop|brass|steel|alumini?um|metal|bronze|iron|lacquer|enamel|porcelain|vanity|door)\b/i,h_=/floor|wall|rug|fabric|linen(?! trim)|leather|upholstery|bedding|glass|mirror|tile|deck|towel|curtain/i,fh=new WeakSet;function d_(i){var b;const{position:e,normal:t}=i.attributes,n=e.count,s=(1<<Math.ceil(Math.log2(n*2)))-1,r=new Int16Array(s+1).fill(-1),a=new Int16Array(n),o=(p,S)=>e.getX(p)===e.getX(S)&&e.getY(p)===e.getY(S)&&e.getZ(p)===e.getZ(S);let l=n*8;for(let p=0;p<n;p++){const S=Math.imul(e.getX(p)*1e5,73856093)^Math.imul(e.getY(p)*1e5,19349663)^Math.imul(e.getZ(p)*1e5,83492791);let x=(S^S>>>16)&s;for(;r[x]>=0&&!o(p,r[x]);){if(--l===0)return;x=x+1&s}a[p]=r[x],r[x]=p}const c=new F,u=new F,h=new F,d=new F;let f,m=n%24===0&&((b=i.index)==null?void 0:b.count)===n*3/2?new Int16Array(3*n):null;for(const p of r){if(p<0)continue;const S=a[p],x=S<0?-1:a[S];if(S<0||x>=0&&a[x]>=0){m=null;continue}if(c.fromBufferAttribute(t,p),u.fromBufferAttribute(t,S),d.addVectors(c,u),x>=0&&d.add(h.fromBufferAttribute(t,x)),m&&x>=0&&bs(c)&&bs(u)&&bs(h)&&f_(d)){for(let y=p;y>=0;y=a[y])m[3*y]=Math.round(d.x-t.getX(y)),m[3*y+1]=Math.round(d.y-t.getY(y)),m[3*y+2]=Math.round(d.z-t.getZ(y));continue}m=null;const g=x<0?c.dot(u):Math.min(c.dot(u),u.dot(h),c.dot(h));if(g<.6||g>.99999)continue;const _=bs(c)?c:bs(u)?u:x>=0&&bs(h)?h:d.normalize();f??(f=new Bt(new Int8Array(3*n),3,!0));for(let y=p;y>=0;y=a[y])f.setXYZ(y,_.x-t.getX(y),_.y-t.getY(y),_.z-t.getZ(y))}const v=m&&p_(i.index,e,m);f&&i.setAttribute("studioBend",f),v&&i.setAttribute("studioCorner",v)}function bs(i){return Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(i.z))>.99999}function f_(i){return Math.min(Math.abs(i.x),Math.abs(i.y),Math.abs(i.z))>.99}function p_(i,e,t){for(let n=0;n<i.count;n+=3){const s=i.getX(n),r=i.getX(n+1),a=i.getX(n+2);for(let o=0;o<3;o++){const l=e.getComponent(s,o),c=e.getComponent(r,o),u=e.getComponent(a,o),h=Math.round((Math.max(l,c,u)-Math.min(l,c,u))*5e3);if(h>32767||h&&h<30)return;for(let d=n;d<n+3;d++){const f=i.getX(d)*3+o,m=Math.sign(t[f]),v=e.getComponent(i.getX(d),o),b=m>0?Math.max(l,c,u):Math.min(l,c,u);if(!!m!=!!h||m&&Math.abs(v-b)>1e-5||Math.abs(t[f])>1&&Math.abs(t[f])!==h)return;t[f]=m*h}}}return new Bt(t,3)}function tf(i){const e=i.userData.sourceMaterial??i.name;return!i.transparent&&!i.flatShading&&!i.emissive.getHex()&&u_.test(e)&&!h_.test(e)}function m_(i){const{geometry:e,material:t}=i,{position:n,normal:s}=e.attributes;fh.has(e)||!s||!n||n.count>16e3||n.count<6||i.isSkinnedMesh||!tf(t)||(d_(e),fh.add(e))}function g_(i,e){var n;const t=(n=e==null?void 0:e.geometry)==null?void 0:n.attributes;if(!(!(t!=null&&t.studioBend)&&!(t!=null&&t.studioCorner)||!tf(i)))return t.studioBend?(i.defines.STUDIO_BEND="",s=>{s.vertexShader=`attribute vec3 studioBend;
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
    `)})}const b_=[{match:/\b(plaster|drywall|stucco|clapboard|ceiling|paint|linen trim)\b/i,pattern:"plaster",width:1.84,height:1.84,relief:.28},{match:/\bbrushed\b.*\b(brass|steel|stainless|alumini?um|metal|bronze)\b/i,pattern:"brushed",width:.125,height:.125,relief:.32,anisotropy:.52,roughness:.32},{match:/\b(quartz|marble|granite)\b/i,pattern:"stone",width:1.1,height:1.1,relief:.13,roughness:.34},{match:/\bleather\b/i,pattern:"stone",width:.29,height:.29,relief:.55,roughness:.51},{match:/\b(stone|limestone|walk|concrete|sandstone|asphalt)\b/i,pattern:"stone",width:1.9,height:1.9,relief:.55},{match:/\b(rug|carpet)\b/i,pattern:"weave",width:.57,height:.57,relief:.53,sheen:.055,matte:.92},{match:/\b(woven|linen|cotton|quilt|wool|fabric|canvas|flax|oat|straw|upholstery|velvet|textile)\b/i,pattern:"weave",width:.29,height:.29,relief:.39,sheen:.16,matte:.78},{match:/\b(decking|planks?|floorboards?|hardwood|natural ash|floor oak|oak floor)\b/i,pattern:"oak",width:3.8,height:1.448,relief:.32,anisotropy:.24,roughness:.49},{match:/\b(wood|timber|veneer|walnut|ash|oak|maple|joinery|panelling|stair rail)\b/i,pattern:"wood",width:2.14,height:.71,relief:.35,anisotropy:.28,roughness:.48}],En=new Map;function ph(i,e,t){const n=new Li(i,e,t);return n.userData.studioTile=!0,n.generateMipmaps=!0,n.minFilter=bp,n.magFilter=Tt,n.wrapS=n.wrapT=xn,n.anisotropy=4,n.needsUpdate=!0,n}function _l(i,{albedo:e,normals:t,width:n,height:s,sum:r}=ef(i)){const a=ph(e,n,s);return a.userData.studioMean=r/(n*s*255),{map:a,normalMap:ph(t,n,s)}}function v_(){var e;const i=(e=document.getElementById("tileSource"))==null?void 0:e.href;if(!(!i||typeof Worker>"u"))try{const t=new Worker(i,{type:"module"});t.onmessage=({data:{pattern:n,pixels:s}})=>{En.has(n)||En.set(n,_l(n,s))},t.onerror=()=>t.terminate(),t.postMessage(["wood","oak","plaster","stone","weave","brushed"])}catch{}}const mh=new WeakMap,gh=new F(1,0,0),bh=new F(0,1,0),vh=new F(0,0,1);function nf(i,{pattern:e,width:t,height:n,anisotropy:s},r="uv"){const{geometry:a}=i,{position:o,normal:l}=a.attributes,c=new Float32Array(o.count*2);i.updateWorldMatrix(!0,!1);let u=i.matrixWorld;if(i.userData.instance){let p=i.parent;for(;p&&!p.userData.itemId;)p=p.parent;p&&(u=p.matrixWorld.clone().invert().multiply(u))}const h=new Ze().getNormalMatrix(u),d=s&&new Bt(new Int8Array(o.count*4),4,!0),f=s&&h.clone().transpose(),m=new F,v=new F,b=new F;for(let p=0;p<o.count;p++){m.fromBufferAttribute(o,p).applyMatrix4(u),v.fromBufferAttribute(l,p).applyNormalMatrix(h);const S=Math.abs(v.y)>Math.max(Math.abs(v.x),Math.abs(v.z)),x=Math.abs(v.z)>Math.abs(v.x)?gh:vh,g=e==="wood"&&!S,_=S?gh:g?bh:x,y=S?vh:g?x:bh;if(c[p*2]=m.dot(_)/t,c[p*2+1]=m.dot(y)/n,d){b.crossVectors(y,v);const w=b.dot(_)<0?-1:1;b.applyMatrix3(f).normalize().multiplyScalar(w),d.setXYZW(p,b.x,b.y,b.z,w)}}a.setAttribute(r,new Bt(c,2)),d&&a.setAttribute("tangent",d)}function xh(i,e){const t=new Pn;return Us.prototype.copy.call(t,i),t.defines.PHYSICAL="",e.sheen&&(t.sheen=e.sheen,t.sheenColor.set(16777215),t.sheenRoughness=.78),e.anisotropy&&(t.anisotropy=e.anisotropy,t.anisotropyRotation=Math.PI/2),t}const yl={matte:.89,eggshell:.64,satin:.43,gloss:.22},Fs={oak:{color:"#D4AE7B",pattern:"oak",width:3.8,height:1.45,relief:.33,roughness:.51},walnut:{color:"#855637",pattern:"wood",width:2.25,height:.8,relief:.37,roughness:.4},marble:{color:"#ECE9E3",pattern:"marble",width:1.6,height:1.6,relief:.045,roughness:.23},quartz:{color:"#C9C3B9",pattern:"quartz",width:.56,height:.56,relief:.12,roughness:.35}};function sf(i){if(!En.has(i+":preset")){const{pattern:e,width:t,height:n}=Fs[i];En.has(e)||En.set(e,_l(e));const s=En.get(e),r={map:s.map.clone(),normalMap:s.normalMap.clone()};for(const a of Object.values(r))a.channel=3,a.repeat.set(1/t,1/n);En.set(i+":preset",r)}return En.get(i+":preset")}const ba=new WeakMap;function rf(i){const e=ba.get(i);return e?e.base.map:i.map}function x_(i,e){const t=i.material,n=ba.get(t);if((n==null?void 0:n.finish.material)===(e==null?void 0:e.material)&&(n==null?void 0:n.finish.sheen)===(e==null?void 0:e.sheen))return!1;const s=(n==null?void 0:n.base)??{map:t.map,normalMap:t.normalMap,normalScale:t.normalScale,roughnessMap:t.roughnessMap,roughness:t.roughness,metalnessMap:t.metalnessMap,metalness:t.metalness,...t.isMeshPhysicalMaterial&&{sheen:t.sheen,clearcoat:t.clearcoat,anisotropy:t.anisotropy,ior:t.ior,specularIntensity:t.specularIntensity,specularColor:t.specularColor}};if(n&&Object.assign(t,s),e!=null&&e.material){!i.geometry.attributes.uv3&&i.geometry.attributes.normal&&nf(i,{pattern:"wood",width:1,height:1},"uv3");const{relief:r,roughness:a}=Fs[e.material],{map:o,normalMap:l}=sf(e.material);Object.assign(t,{map:o,normalMap:l,normalScale:new Be(r,r),roughnessMap:o,roughness:a/o.userData.studioMean,metalnessMap:null,metalness:0}),t.isMeshPhysicalMaterial&&(t.sheen=t.clearcoat=t.anisotropy=0,t.ior=1.5,t.specularIntensity=1,t.specularColor=s.specularColor.clone().set(16777215))}return e!=null&&e.sheen&&(t.roughness=yl[e.sheen],t.roughnessMap=null),e!=null&&e.material||e!=null&&e.sheen?ba.set(t,{base:s,finish:e}):ba.delete(t),t.mean=void 0,t.needsUpdate=!0,!0}function __(i){const{geometry:e,material:t}=i;if(!t.isMeshStandardMaterial||t.transparent||t.emissive.getHex()||!e.attributes.normal)return;const n=t.userData.sourceMaterial??t.name;t.isMeshPhysicalMaterial||y_(i,n),m_(i)}function y_(i,e){var u;const{geometry:t,material:n}=i,s=b_.find(({match:h})=>h.test(e));if(!s||n.metalness>.4&&s.pattern!=="brushed")return;if(t.attributes.uv&&mh.get(t)!==s){s.sheen&&n.map&&!n.roughnessMap&&(i.material=xh(n,s));return}if(Object.values(n).some(h=>h==null?void 0:h.isTexture))return;t.attributes.uv||(nf(i,s),mh.set(t,s));const{pattern:r,relief:a}=s;En.has(r)||En.set(r,_l(r));const{map:o,normalMap:l}=En.get(r),c=s.sheen||s.anisotropy?xh(n,s):n.clone();if(c.map=o,c.normalMap=l,c.normalScale.setScalar(a),c.color.multiplyScalar(1/o.userData.studioMean),r==="plaster"){const h=(u=e.toLowerCase().match(/\b(matte|eggshell|satin|gloss)\b/))==null?void 0:u[0];h&&(c.roughness=yl[h])}else s.matte?c.roughness=Math.max(c.roughness,s.matte):s.roughness&&(c.roughnessMap=o,c.roughness=Math.min(c.roughness,s.roughness)/o.userData.studioMean);i.material=c}function _h(i,e){if(e===xp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ec||e===Td){let t=i.getIndex();if(t===null){const r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Ec)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function M_(i){const e=new Map,t=new Map,n=i.clone();return af(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function af(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)af(i.children[n],e.children[n],t)}class of extends Gs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new A_(t)}),this.register(function(t){return new R_(t)}),this.register(function(t){return new k_(t)}),this.register(function(t){return new O_(t)}),this.register(function(t){return new B_(t)}),this.register(function(t){return new P_(t)}),this.register(function(t){return new D_(t)}),this.register(function(t){return new L_(t)}),this.register(function(t){return new I_(t)}),this.register(function(t){return new T_(t)}),this.register(function(t){return new N_(t)}),this.register(function(t){return new C_(t)}),this.register(function(t){return new F_(t)}),this.register(function(t){return new U_(t)}),this.register(function(t){return new w_(t)}),this.register(function(t){return new yh(t,st.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new yh(t,st.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new z_(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=dr.extractUrlBase(e);a=dr.resolveURL(c,this.path)}else a=dr.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new dl(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===cf){try{a[st.KHR_BINARY_GLTF]=new G_(e)}catch(h){s&&s(h);return}r=JSON.parse(a[st.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new ey(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case st.KHR_MATERIALS_UNLIT:a[h]=new E_;break;case st.KHR_DRACO_MESH_COMPRESSION:a[h]=new V_(r,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:a[h]=new H_;break;case st.KHR_MESH_QUANTIZATION:a[h]=new W_;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function S_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ct(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class w_{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const u=new De(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],fn);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new gl(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ml(u),c.distance=h;break;case"spot":c=new Km(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Fn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class E_{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return Ti}extendParams(e,t,n){const s=[];e.color=new De(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],fn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,It))}return Promise.all(s)}}class T_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class A_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Pn:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Be(r,r)}return Promise.all(s)}}class R_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Pn:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class C_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Pn:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class P_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Pn:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],fn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,It)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class D_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Pn:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class L_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Pn:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(r[0],r[1],r[2],fn),Promise.all(s)}}class I_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Pn:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class N_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Pn:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(r[0],r[1],r[2],fn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,It)),Promise.all(s)}}class U_{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Pn:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class F_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Pn:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class k_{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class O_{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class B_{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class yh{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}}class z_{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==gn.TRIANGLES&&c.mode!==gn.TRIANGLE_STRIP&&c.mode!==gn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(const m of h){const v=new qe,b=new F,p=new Xn,S=new F(1,1,1),x=new ll(m.geometry,m.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&b.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&S.fromBufferAttribute(l.SCALE,_),x.setMatrixAt(_,v.compose(b,p,S));let g=null;for(const _ in l)if(_==="_COLOR_0"){const y=l[_];x.instanceColor=new yr(y.array,y.itemSize,y.normalized)}else if(_!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"){if(g===null){const w=x.geometry;g=new Qt,g.name=w.name;for(const M in w.attributes)g.setAttribute(M,w.attributes[M]);for(const M in w.morphAttributes)g.morphAttributes[M]=w.morphAttributes[M];w.index!==null&&g.setIndex(w.index),g.morphTargetsRelative=w.morphTargetsRelative;for(const M of w.groups)g.addGroup(M.start,M.count,M.materialIndex);w.boundingBox!==null&&(g.boundingBox=w.boundingBox.clone()),w.boundingSphere!==null&&(g.boundingSphere=w.boundingSphere.clone()),g.drawRange.start=w.drawRange.start,g.drawRange.count=w.drawRange.count,g.userData=Object.assign({},w.userData),x.geometry=g}const y=l[_];g.setAttribute(_,new yr(y.array,y.itemSize,y.normalized))}Et.prototype.copy.call(x,m),this.parser.assignFinalMaterial(x),f.push(x)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const cf="glTF",er=12,Mh={JSON:1313821514,BIN:5130562};class G_{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,er),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==cf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-er,r=new DataView(e,er);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===Mh.JSON){const c=new Uint8Array(e,er+a,o);this.content=n.decode(c)}else if(l===Mh.BIN){const c=er+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class V_{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const u in a){const h=Lc[u]||u.toLowerCase();o[h]=a[u]}for(const u in e.attributes){const h=Lc[u]||u.toLowerCase();if(a[u]!==void 0){const d=n.accessors[e.attributes[u]],f=Rs[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(const m in f.attributes){const v=f.attributes[m],b=l[m];b!==void 0&&(v.normalized=b)}h(f)},o,c,fn,d)})})}}class H_{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class W_{constructor(){this.name=st.KHR_MESH_QUANTIZATION}}class lf extends Os{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,m=e*c,v=m-c,b=-2*f+3*d,p=f-d,S=1-b,x=p-d+h;for(let g=0;g!==o;g++){const _=a[v+g+o],y=a[v+g+l]*u,w=a[m+g+o],M=a[m+g]*u;r[g]=S*_+x*y+b*w+p*M}return r}}const q_=new Xn;class X_ extends lf{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return q_.fromArray(r).normalize().toArray(r),r}}const gn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Rs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Sh={9728:wt,9729:Tt,9984:xd,9985:ua,9986:sr,9987:Gn},wh={33071:zn,33648:_a,10497:xn},Ao={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Lc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},xi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},j_={CUBICSPLINE:void 0,LINEAR:br,STEP:gr},Ro={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function K_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Us({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ci})),i.DefaultMaterial}function zi(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Fn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Y_(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(n){const d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(s){const d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(r){const d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function J_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Z_(i){let e;const t=i.extensions&&i.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Co(t.attributes):e=i.indices+":"+Co(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Co(i.targets[n]);return e}function Co(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ic(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Q_=new qe;class ey{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new S_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Wd(this.options.manager):this.textureLoader=new Zm(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new dl(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return zi(r,o,s),Fn(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(dr.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Ao[s.type],o=Rs[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Bt(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=Ao[s.type],c=Rs[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0;let v,b;if(f&&f!==h){const p=Math.floor(d/f),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let x=t.cache.get(S);x||(v=new c(o,p*f,s.count*f/u),x=new hm(v,f/u),t.cache.add(S,x)),b=new ol(x,l,d%f/u,m)}else o===null?v=new c(s.count*l):v=new c(o,d,s.count*l),b=new Bt(v,l,m);if(s.sparse!==void 0){const p=Ao.SCALAR,S=Rs[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,g=s.sparse.values.byteOffset||0,_=new S(a[1],x,s.sparse.count*p),y=new c(a[2],g,s.sparse.count*l);o!==null&&(b=new Bt(b.array.slice(),b.itemSize,b.normalized)),b.normalized=!1;for(let w=0,M=_.length;w<M;w++){const T=_[w];if(b.setX(T,y[w*l]),l>=2&&b.setY(T,y[w*l+1]),l>=3&&b.setZ(T,y[w*l+2]),l>=4&&b.setW(T,y[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}b.normalized=m}return b})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return u.magFilter=Sh[d.magFilter]||Tt,u.minFilter=Sh[d.minFilter]||Gn,u.wrapS=wh[d.wrapS]||xn,u.wrapT=wh[d.wrapT]||xn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==wt&&u.minFilter!==Tt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;const d=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(v){const b=new Nt(v);b.needsUpdate=!0,d(b)}),t.load(dr.resolveURL(h,r.path),m,void 0,f)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),Fn(h,a),h.userData.mimeType=a.mimeType||$_(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[st.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Fd,vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Ud,vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Us}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[st.KHR_MATERIALS_UNLIT]){const h=s[st.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new De(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],fn),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,It)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=tn);const u=r.alphaMode||Ro.OPAQUE;if(u===Ro.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Ro.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ti&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Be(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Ti&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ti){const h=r.emissiveFactor;o.emissive=new De().setRGB(h[0],h[1],h[2],fn)}return r.emissiveTexture!==void 0&&a!==Ti&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,It)),Promise.all(c).then(function(){const h=new a(o);return r.name&&(h.name=r.name),Fn(h,r),t.associations.set(h,{materials:e}),r.extensions&&zi(s,h,r),h})}createUniqueName(e){const t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Eh(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=Z_(c),h=s[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[st.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Eh(new Qt,c,t),c.mode===gn.TRIANGLE_STRIP?d=d.then(f=>_h(f,Td)):c.mode===gn.TRIANGLE_FAN&&(d=d.then(f=>_h(f,Ec))),s[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const u=a[l].material===void 0?K_(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,m=u.length;f<m;f++){const v=u[f],b=a[f];let p;const S=c[f];if(b.mode===gn.TRIANGLES||b.mode===gn.TRIANGLE_STRIP||b.mode===gn.TRIANGLE_FAN||b.mode===void 0){const x=r.isSkinnedMesh===!0,g=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");x&&g===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=x&&g?new bm(v,S):new xt(v,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(b.mode===gn.LINES)p=new ym(v,S);else if(b.mode===gn.LINE_STRIP)p=new ul(v,S);else if(b.mode===gn.LINE_LOOP)p=new Mm(v,S);else if(b.mode===gn.POINTS)p=new Sm(v,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+b.mode);Object.keys(p.geometry.morphAttributes).length>0&&J_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Fn(p,r),b.extensions&&zi(s,p,b),t.assignFinalMaterial(p),h.push(p)}for(let f=0,m=h.length;f<m;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&zi(s,h[0],r),h[0];const d=new bn;r.extensions&&zi(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=h.length;f<m;f++)d.add(h[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Xt(bt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ui(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Fn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){const h=a[c];if(h){o.push(h);const d=new qe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new cl(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){const f=s.channels[h],m=s.samplers[f.sampler],v=f.target,b=v.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,S=s.parameters!==void 0?s.parameters[m.output]:m.output;v.node!==void 0&&(a.push(this.getDependency("node",b)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",S)),c.push(m),u.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const d=h[0],f=h[1],m=h[2],v=h[3],b=h[4],p=[];for(let x=0,g=d.length;x<g;x++){const _=d[x],y=f[x],w=m[x],M=v[x],T=b[x];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const A=n._createAnimationTracks(_,y,w,M,T);if(A)for(let P=0;P<A.length;P++)p.push(A[P])}const S=new Gm(r,void 0,p);return Fn(S,s),S})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Q_)});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){const f=u.userData.pivot,m=h[0];u.pivot=new F().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new Nd:c.length>1?u=new bn:c.length===1?u=c[0]:u=new Et,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Fn(u,r),r.extensions&&zi(n,u,r),r.matrix!==void 0){const h=new qe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new bn;n.name&&(r.name=s.createUniqueName(n.name)),Fn(r,n),n.extensions&&zi(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){const d=l[u];d.parent!==null?r.add(M_(d)):r.add(d)}const c=u=>{const h=new Map;for(const[d,f]of s.associations)(d instanceof vn||d instanceof Nt)&&h.set(d,f);return u.traverse(d=>{const f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}xi[r.path]===xi.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(xi[r.path]){case xi.weights:u=Mr;break;case xi.rotation:u=Sr;break;case xi.translation:case xi.scale:u=Aa;break;default:switch(n.itemSize){case 1:u=Mr;break;case 2:case 3:default:u=Aa;break}break}const h=s.interpolation!==void 0?j_[s.interpolation]:br,d=this._getArrayFromAccessor(n);for(let f=0,m=l.length;f<m;f++){const v=new u(l[f]+"."+xi[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Ic(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Sr?X_:lf;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ty(i,e,t){const n=e.attributes,s=new Gt;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),o.normalized){const u=Ic(Rs[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new F,l=new F;for(let c=0,u=r.length;c<u;c++){const h=r[c];if(h.POSITION!==void 0){const d=t.json.accessors[h.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){const v=Ic(Rs[d.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new Cn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Eh(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=Lc[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return at.workingColorSpace!==fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),Fn(i,e),ty(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Y_(i,e.targets,t):i})}const ny=!1;function Ai(i,e,t){let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){const[a,o]=t[s],[l,c]=t[r],u=(i-a)*(c-o)-(e-o)*(l-a);if(Math.abs(u)<1e-8&&i>=Math.min(a,l)-1e-8&&i<=Math.max(a,l)+1e-8&&e>=Math.min(o,c)-1e-8&&e<=Math.max(o,c)+1e-8)return!0;o>e!=c>e&&i<(l-a)*(e-o)/(c-o)+a&&(n=!n)}return n}function uf(i,e){return e.reduce((t,n)=>!t||Math.abs(n.elevation-i)<Math.abs(t.elevation-i)?n:t,null)}function Hs(i,e,t,n,s,r,a=0){return{x:i,y:e,z:t,hw:n/2,hd:s/2,top:e+r,c:Math.cos(a),s:Math.sin(a)}}function iy({nav:i,obstacles:e=[]}){const t=i.colliders??[];return[...t,...e].map(({min:n,max:s,name:r,kind:a},o)=>({...Hs((s[0]+n[0])/2,n[1],(s[2]+n[2])/2,s[0]-n[0],s[2]-n[2],s[1]-n[1]),name:r,kind:a??(o<t.length?"wall":"fixture")}))}function Nc(i,e){const t=i.getWorldPosition(new F),n=new qn().setFromQuaternion(i.getWorldQuaternion(new Xn),"YXZ").y;return Hs(t.x,t.y,t.z,...e,n)}function Th(i,e,t){const n=e.x-i.x,s=e.z-i.z,r=Math.abs(i.c*e.c+i.s*e.s),a=Math.abs(i.s*e.c-i.c*e.s);return Math.abs(n*i.c-s*i.s)>=i.hw+e.hw*r+e.hd*a-t||Math.abs(n*i.s+s*i.c)>=i.hd+e.hw*a+e.hd*r-t}function ci(i,e,t=.005){return i.top>e.y+.009&&e.top>i.y+.009&&!Th(i,e,t)&&!Th(e,i,t)}function Ri(i,e,t){const n=e-i.x,s=t-i.z,r=Math.abs(n*i.c-s*i.s)-i.hw,a=Math.abs(n*i.s+s*i.c)-i.hd;return r>0&&a>0?Math.hypot(r,a):Math.max(r,a)}function Ra(i,e,t,n,s=.16){return!i.some(r=>r.top>t+.12&&r.y<t+1.69&&Ri(r,e,n)<s)}function sy(i,e,t,n){const s=Math.max(1,Math.ceil(Math.hypot(e,t)/.045)),r=[...i];for(let a=0;a<s;a++)for(const o of[0,2]){const l=(o===0?e:t)/s;if(!l)continue;const[c,u,h]=r,d=o===0?c+l:c,f=o===2?h+l:h,m=n.height(d,f,u);Number.isFinite(m)&&(r[o]+=l,r[1]=m)}return r}function ry(i){return ny}function Ml(i){let e=1/0,t=-1/0,n=1/0,s=-1/0;for(const r of i.floors)for(const[a,o]of r.polygon??r.rooms.flatMap(l=>l.polygon))e=Math.min(e,a),t=Math.max(t,a),n=Math.min(n,o),s=Math.max(s,o);return{x:(e+t)/2,z:(n+s)/2,width:t-e+.8,depth:s-n+.8,bottom:Math.min(...i.floors.map(r=>r.elevation)),top:Math.max(...i.floors.map(r=>r.ceiling??r.elevation+2.5))}}function Sl(i,e){let t;for(const n of i)n.elevation<=e+.06&&(!t||n.elevation>t.elevation)&&(t=n);return t??uf(e,i)}function Uc(i,[e,t,n]){var l,c;const s=uf(t,i.floors),r=s.rooms.findLast(u=>Ai(e,n,u.polygon)),a=ry();let o=(r==null?void 0:r.name)??(a?n>-2.32?"Front entry":"Hallway":s.name);return(l=i.stairs)!=null&&l.footprint&&Ai(e,n,i.stairs.footprint)?o="Stairs":(c=i.rearStairs)!=null&&c.footprint&&Ai(e,n,i.rearStairs.footprint)&&!a&&(o="Deck stairs"),{floor:s,name:o}}async function hf(i){const e=new Uint8Array(i);if(e[0]!==31||e[1]!==139)return i;const t=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(t).arrayBuffer()}const Fc={projectId:"home",revision:"legacy"},df=/^[a-z0-9][a-z0-9-]{0,63}$/,ay=/^(?:legacy|[0-9]{3,12})$/,Qi=({projectId:i,revision:e})=>typeof i=="string"&&typeof e=="string"&&df.test(i)&&(e==="legacy"?i===Fc.projectId:ay.test(e)&&Number(e)>0),li=(i,e)=>i.projectId===e.projectId&&i.revision===e.revision,za=({projectId:i,revision:e})=>{if(!Qi({projectId:i,revision:e}))throw Error("Invalid model reference");return"/projects/"+i+"/"+e+"/"},ff=i=>/^detail-[0-9a-f]{64}\.bin$/.test(i),oy=/^group-[0-9a-f]{64}\.glb$/,cy=/^tex-[0-9a-f]{64}\.(?:png|jpg|webp)$/,pf=i=>typeof i=="string"&&/^[-\w]{1,80}$/.test(i);function ly(i){if(!Array.isArray(i)||!i.length)return!1;const e=new Set,t=new Set;for(const n of i){if(!n||typeof n.file!="string"||!oy.test(n.file)||t.has(n.file)||!Number.isSafeInteger(n.bytes)||n.bytes<1||!Array.isArray(n.items)||!n.items.length||!Array.isArray(n.textures)||new Set(n.textures).size!==n.textures.length||!n.textures.every(s=>typeof s=="string"&&cy.test(s)))return!1;t.add(n.file);for(const s of n.items){if(!pf(s)||e.has(s))return!1;e.add(s)}}return!0}const Po=i=>typeof i=="string"&&i.trim().length>0,Ca=i=>Number.isFinite(i)&&i>0,hn=(i,e=3)=>Array.isArray(i)&&i.length===e&&i.every(Number.isFinite),sa=i=>Array.isArray(i)&&i.length>=3&&i.every(e=>hn(e,2));function ar(i){if(!Array.isArray(i)||!i.length)return null;const e=new Map;for(const t of i){if(!pf(t==null?void 0:t.id)||e.has(t.id))return null;e.set(t.id,t)}return e}function uy({items:i,groups:e,files:t},n){var o;const s=ar(i);if(!s||i.length>500||!Array.isArray(t))return!1;const r=new Set(n?["fixed.glb.gz"]:["fixed.glb","furniture.glb","thumbnail.webp"]);if(n){if(!e||t.some(u=>typeof u!="string"))return!1;const l=t.find(u=>/^trace-[0-9a-f]{64}\.bin\.gz$/.test(u));l&&r.add(l);const c=t.filter(u=>u.endsWith(".gz")&&ff(u.slice(0,-3)));if(c.length>1)return!1;t.includes("entry.glb.gz")&&(r.add("entry.glb.gz"),c.length&&r.add(c[0]))}const a=new Map;if(e!==void 0){if(!ly(e))return!1;for(const l of e){r.add(l.file+(n?".gz":""));for(const c of l.textures)r.add(c);for(const c of l.items)a.set(c,l)}if(a.size!==s.size)return!1}if(t.length!==r.size||!t.every(l=>r.delete(l)))return!1;for(const l of i){const{support:c,size:u,positionGLTF:h,model:d,category:f,wallMounted:m}=l;if(!hn(u)||!u.every(Ca)||!hn(h)||d!==void 0&&typeof d!="string"||f!==void 0&&typeof f!="string"||m!==void 0&&typeof m!="boolean"||e&&!a.has(l.id)||c!==null&&(((o=s.get(c))==null?void 0:o.support)!==null||a.get(c)!==a.get(l.id)))return!1}return!0}function Ah(i){return hn(i==null?void 0:i.min)&&hn(i.max)&&i.min.every((e,t)=>e<=i.max[t])&&(i.name===void 0||typeof i.name=="string")&&(i.kind===void 0||typeof i.kind=="string")}function hy(i){return hn(i==null?void 0:i.a,2)&&hn(i.b,2)&&i.a.some((e,t)=>e!==i.b[t])&&(i.thickness_m===void 0||Ca(i.thickness_m))&&Array.isArray(i.openings)&&i.openings.every(e=>Number.isFinite(e==null?void 0:e.offset)&&e.offset>=0&&Ca(e.width)&&(e.sill===void 0||Number.isFinite(e.sill)))}function dy({nav:i,walls:e,obstacles:t,fixtures:n}){if(!i||!Ca(i.eyeHeight))return!1;const s=ar(i.floors),r=ar(e),a=ar(i.teleports);if(!s||!r||s.size!==r.size||!(a!=null&&a.has(i.defaultTeleport)))return!1;for(const l of s.values()){const c=r.get(l.id);if(!Array.isArray(c==null?void 0:c.walls)||!c.walls.every(hy)||!Po(l.name)||!Number.isFinite(l.elevation)||!sa(l.polygon)||l.ceiling!==void 0&&(!Number.isFinite(l.ceiling)||l.ceiling<=l.elevation)||l.holes!==void 0&&(!Array.isArray(l.holes)||!l.holes.every(sa))||!ar(l.rooms)||!l.rooms.every(u=>Po(u.name)&&sa(u.polygon)))return!1}const o=new Set;for(const l of a.values()){const c=s.get(l.floor);if(!c||!Po(l.name)||!hn(l.position)||!hn(l.lookAt)||l.position.every((u,h)=>u===l.lookAt[h])||Math.abs(l.position[1]-i.eyeHeight-c.elevation)>.15||l.id===i.defaultTeleport&&!c.rooms.some(u=>u.id===l.id))return!1;o.add(l.floor)}for(const l of[i.stairs,i.rearStairs])if(l!==void 0&&(!hn(l==null?void 0:l.mainExit)||!hn(l.lowerEntry)||l.footprint!==void 0&&!sa(l.footprint)))return!1;return o.size===s.size&&(i.colliders===void 0||Array.isArray(i.colliders)&&i.colliders.every(Ah))&&Array.isArray(t)&&t.every(Ah)&&Array.isArray(n)&&n.every(l=>s.has(l==null?void 0:l.floor)&&hn(l.position))}function mf(i,e,t=!1){const n=i;if(!n||!Qi(e)||!li(n,e)||n.schemaVersion!==1)return!1;const s=n.splitFinishes;return s!==void 0&&(!Array.isArray(s)||!s.every(r=>hn(r,2)&&r.every(a=>Number.isSafeInteger(a)&&a>=0))||new Set(s.map(([r])=>r)).size!==s.length)?!1:uy(n,t)&&dy(n)}function Rh(i,e){const t=i.camera;t.updateMatrixWorld();const n=new ks().setFromProjectionMatrix(new qe().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),s=i.overhead?i.center:t.position,r=e.focusedRoom,a=new Map,o=new Cn;for(const l of i.placements){const c=Sl(i.data.nav.floors,l.y).id===i.floor,u=Math.hypot(l.x-s.x,l.z-s.z);o.center.set(l.x,(l.y+l.top)/2,l.z),o.radius=Math.hypot(l.hw,l.hd,(l.top-l.y)/2);const h=(c||!i.overhead)&&n.intersectsSphere(o),d=c&&r&&e.roomAt(l.x,l.z)===r,m=(c?h&&d?0:h&&u<7?1:d?2:h?3:4:5)*100+u/Math.max(.3,o.radius),v=a.get(l.source);a.set(l.source,{score:Math.min((v==null?void 0:v.score)??1/0,m),nearby:!!(v!=null&&v.nearby)||h||c&&(u<7||d)})}return a}async function kc(i,e){const t=new AbortController,n=()=>t.abort();e.addEventListener("abort",n,{once:!0});const s=setTimeout(n,45e3);try{const r=await fetch(i,{signal:t.signal});if(!r.ok)throw Error("Model download returned "+r.status);return await r.arrayBuffer()}finally{clearTimeout(s),e.removeEventListener("abort",n)}}async function fy(i,{parser:e,nodes:t},n){const s=e.json.buffers.findIndex(l=>ff(l.uri));if(s<0)throw Error("Missing building details");const r=e.json.buffers[s],a=await i(r.uri,n);if(a.byteLength!==r.byteLength)throw Error("Incomplete building details");e.cache.add("buffer:"+s,Promise.resolve(a));const o=new bn;for(let l=0;l<t.length;l+=32){if(l&&await new Promise(requestAnimationFrame),n.aborted)return;const c=t.slice(l,l+32).map(u=>e.getDependency("node",u));o.add(...await Promise.all(c))}return o}function py(i,e,t){const n=new Map;async function s(a){const o=await kc(i+a,t),l=URL.createObjectURL(new Blob([o],{type:"image/"+a.split(".").pop().replace("jpg","jpeg")}));try{return await new Wd().loadAsync(l)}finally{URL.revokeObjectURL(l)}}async function r(a){a.data??(a.data=await e(a.file,t));const o=new Map;for(const d of a.textures){if(t.aborted)return;n.has(d)||n.set(d,s(d).catch(f=>{throw n.delete(d),f})),o.set(d,await n.get(d))}if(t.aborted)return;const l=new Hd;let c=!1;l.onError=()=>{c=!0},l.addHandler(/^tex-/,{load(d,f,m,v){const b=o.get(d);b?f(b.clone()):(c=!0,v(Error("Missing furniture texture")))}});const u=a.data;a.data=null;const{scene:h}=await new of(l).parseAsync(u,"");if(c)throw Error("A furniture texture could not be decoded.");return h}return{read:r,images:n}}function my(i,e,t){const n=i.canvas,s=document.getElementById("furnishing"),r=document.getElementById("furnishLabel"),a=document.getElementById("retryFurniture"),o=i.data.groups.map(D=>({...D,state:"pending"})),l=i.data.detail&&{state:"pending",items:[],textures:[]};l&&o.push(l);const c=new Map(o.flatMap(D=>D.items.map(k=>[k,D]))),u=new AbortController,{signal:h}=u,{root:d,snapshot:f}=i.data,m=(D,k)=>f?kc(d+D+".gz",k).then(hf):kc(d+D,k),{read:v,images:b}=py(d,m,h),p=[],S=new Set;let x=0,g=o.length,_=0,y=0;function w(){const D=o.filter(X=>X.state==="failed"),k=D.reduce((X,U)=>X+U.items.length,0),z=o.reduce((X,U)=>X+(["loaded","cold"].includes(U.state)?U.items.length:0),0);n.dataset.furnished=String(i.templates.size),s.hidden=!D.length&&!g,a.hidden=!D.length,r.setAttribute("aria-live",D.length?"polite":"off"),r.textContent=(l==null?void 0:l.state)==="failed"?"Room details unavailable":k?k+(k===1?" piece":" pieces")+" unavailable":l&&l.state!=="loaded"?"Loading rooms…":"Furnishing · "+z+" / "+i.catalog.size,s.hidden?n.dataset.complete=performance.now().toFixed(1):delete n.dataset.complete}function M(D){(D.state==="failed"||D.state==="cold")&&(D.state==="cold"&&_--,D.state="pending",g++)}a.onclick=()=>{for(const D of o)D.state==="failed"&&M(D);w()};function T(D){const k=c.get(D);return!k||k.state==="loaded"?Promise.resolve(!0):(M(k),w(),k.request??(k.request=new Promise(z=>{k.resolve=z})))}function A(D,k){var z;D.state=k?"loaded":"failed",x--,g--,(z=D.resolve)==null||z.call(D,k),D.request=D.resolve=null,w(),k&&D!==l&&t.library.arrived(D.items)}async function P(D){x++,D.state="loading";try{const k=D===l?await fy(m,i.data.detail,h):await v(D);h.aborted||p.push({job:D,scene:k})}catch(k){if(h.aborted)return;console.warn("Could not load "+(D.file??"room details"),k),A(D,!1)}}function C(D){if(h.aborted)return;if(p.length){const{job:U,scene:q}=p.shift();try{U===l?i.attachDetails(q):i.attachFurniture(q,U.items)}catch(O){console.warn("Could not attach model",O),A(U,!1);return}A(U,!0)}if(x>=3||g===x&&(!_||D-y<250))return;y=D;const k=Rh(i,e),z=[],X=_;for(const U of o)U.state==="cold"&&U.items.some(q=>{var O;return((O=k.get(q))==null?void 0:O.nearby)||S.has(q)})&&M(U),U.state==="pending"&&(U.priority=U===l?-3:U.request?-2:U.items.some(q=>S.has(q))?-1:Math.min(...U.items.map(q=>{var O;return((O=k.get(q))==null?void 0:O.score)??1e4})),z.push(U));X!==_&&w(),z.sort((U,q)=>U.priority-q.priority);for(const U of z.slice(0,3-x))P(U)}function N(){if(document.querySelector("dialog[open], #app.placing")||!document.getElementById("inspector").hidden)return;const D=Rh(i,e),k=o.filter(X=>X!==l&&X.state==="loaded"&&!X.items.some(U=>{var q;return(q=D.get(U))==null?void 0:q.nearby}));if(!k.length||!i.releaseFurniture(k.flatMap(X=>X.items)))return;for(const X of k)X.state="cold";_+=k.length,n.dataset.furnished=String(i.templates.size);const z=new Set(o.filter(X=>X.state!=="cold").flatMap(X=>X.textures));for(const X of b.keys())z.has(X)||b.delete(X)}window.addEventListener("memorypressure",N,{signal:h}),document.addEventListener("visibilitychange",()=>{document.hidden&&matchMedia("(pointer:coarse)").matches&&N()},{signal:h});function L(){var D;u.abort(),p.length=0,b.clear();for(const k of o)(D=k.resolve)==null||D.call(k,!1)}return w(),{tick:C,request:T,thumbnails:S,dispose:L}}const gy={camera:"M9 4H15L17 7H20Q22 7 22 9V18Q22 20 20 20H4Q2 20 2 18V9Q2 7 4 7H7ZM16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13",day:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M19 5l-1.4 1.4M6.4 17.6L5 19",late:"M2 16h20M6 16a6 6 0 0 1 12 0M12 4v2M4 8l1.5 1.5M20 8l-1.5 1.5M5 20h14",evening:"M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10ZM17 3v5M14.5 5.5h5",split:"M8 7L3 12L8 17M16 7L21 12L16 17",magnet:"M4 4H9V13A3 3 0 1 0 15 13V4H20V13A8 8 0 0 1 4 13ZM4 9H9M15 9H20",move:"M12 2V22M2 12H22M8 6L12 2L16 6M8 18L12 22L16 18M6 8L2 12L6 16M18 8L22 12L18 16",projects:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",house:"M3 20V9L12 3L21 9V20H15V13H9V20ZM7 6V3H9V5",walk:"M15 4a1.6 1.6 0 1 1-3.2 0a1.6 1.6 0 0 1 3.2 0M5 13l1-4 5-2 3 1 2 4 4 1M12 8l-2 7 5 2 1 5M10 15l-2 4-4 2",plan:"M3 3H21V21H3ZM3 11H9M12 3V7M12 11V16M12 14H16M19 14H21",sofa:"M5 11V7Q5 4 8 4H16Q19 4 19 7V11M6 18V20M18 18V20M6 14V12A2 2 0 0 0 2 12V16Q2 18 4 18H20Q22 18 22 16V12A2 2 0 0 0 18 12V14Z",paint:"M3 4Q3 3 4 3H16Q17 3 17 4V8Q17 9 16 9H4Q3 9 3 8ZM17 6H20Q21 6 21 7V11L11 14V16M9.5 16H12.5V21.5H9.5Z",down:"M6 9L12 15L18 9",back:"M15 6L9 12L15 18",close:"M6 6L18 18M18 6L6 18",folder:"M2 6Q2 4 4 4H9L12 7H20Q22 7 22 9V18Q22 20 20 20H4Q2 20 2 18ZM3 10H21",undo:"M9 5L3 11L9 17M3 11H14Q21 11 21 19",redo:"M15 5L21 11L15 17M21 11H10Q3 11 3 19",help:"M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M9.2 9A3 3 0 1 1 13 12Q12 12.4 12 14M12 17H12.1",map:"M2 5L9 3L15 5L22 3V19L15 21L9 19L2 21ZM9 3V19M15 5V21",focus:"M3 9V4H8M16 4H21V9M21 15V20H16M8 20H3V15M15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12",cube:"M3 7L12 2L21 7V17L12 22L3 17ZM3 7L12 12L21 7M12 12V22",plus:"M5 12H19M12 5V19",minus:"M5 12H19",stairs:"M3 20H7V16H11V12H15V8H19V4H22",full:"M4 10V4H10M14 4H20V10M20 14V20H14M10 20H4V14",reset:"M4 11A8 8 0 1 1 6 18M4 5V11H10",left:"M4 4V10H10M4 10A8.5 8.5 0 1 1 6 18",right:"M20 4V10H14M20 10A8.5 8.5 0 1 0 18 18",eye:"M2 12Q12 -3 22 12Q12 27 2 12ZM15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12",search:"M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L21 21",copy:"M9 9H21V21H9ZM5 15H3V3H15V5",rename:"M4 16.5L16.5 4A2.5 2.5 0 0 1 20 7.5L7.5 20L3 21ZM14.5 6L18 9.5",delete:"M3 6H21M9 6V3H15V6M5 6L6 21H18L19 6M10 10V17M14 10V17",download:"M12 3V15M7 10L12 15L17 10M4 16V20H20V16",share:"M12 15V2M7 7L12 2L17 7M7 10H4V21H20V10H17",check:"M5 12L10 17L20 6"},Pi=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+gy[i]+'"/></svg>';for(const i of document.querySelectorAll("[data-icon]"))!i.textContent&&i.title&&i.setAttribute("aria-label",i.title),i.insertAdjacentHTML("afterbegin",Pi(i.dataset.icon));var Ch={projectId:"bellagio-qwen4",revision:"001",name:"Bellagio · Qwen4"};const Tn=typeof Ch>"u"?null:Ch;async function wl(i,e){const t=await fetch(i,{signal:e});if(!t.ok)throw Error(t.status===404?"This model is unavailable.":"Cannot open the model library.");return t.json()}async function gf(i,e,t,n){const s=await wl(i+(t?"?cursor="+encodeURIComponent(t):""),n);if(!Array.isArray(s==null?void 0:s.items)||!s.items.every(e)||!(typeof s.nextCursor=="string"||s.nextCursor===null))throw Error("Unexpected library response.");return{items:s.items,nextCursor:s.nextCursor}}const bf=(i,e)=>gf("/projects.json",t=>typeof(t==null?void 0:t.name)=="string"&&Qi({projectId:t.id,revision:t.activeRevision}),i,e),vf=(i,e,t)=>gf("/projects/"+encodeURIComponent(i)+"/revisions.json",n=>(n==null?void 0:n.projectId)===i&&Qi(n)&&typeof n.active=="boolean",e,t);async function El(i,e){const t=await wl(za(i)+"model.json",e);if(!mf(t,i))throw Error("The model index is incomplete or belongs to a different revision.");return t}async function by(i){if(Tn){const n=await wl("./model.json");if(!mf(n,Tn,!0))throw Error("Invalid project export");return{...n,projectName:Tn.name,activeRevision:Tn.revision,snapshot:!0}}const e=i.get("project")??"home";let t=null;do{const n=await bf(t??void 0),s=n.items.find(r=>r.id===e);if(s){const r=i.get("revision")??s.activeRevision;return{...await El({projectId:e,revision:r}),projectName:s.name,activeRevision:s.activeRevision}}t=n.nextCursor}while(t);throw Error("This project is unavailable.")}const xf=i=>i.replaceAll("_"," ").replace(/^./,e=>e.toUpperCase()).replace(/\btv\b/g,"TV");function Oc(i,e){const t=new Map(i.map(r=>[r.id,r])),n=i.map(({id:r,support:a,positionGLTF:o})=>{var c;const l=((c=t.get(a))==null?void 0:c.positionGLTF)??[0,0,0];return{id:r,source:r,parent:a,p:o.map((u,h)=>u-l[h]),angle:0,colors:{}}}),s=n.some(({id:r,p:a})=>{var o;return(o=_f.get(r))==null?void 0:o.some((l,c)=>l!==a[c])});return{version:e?s?3:2:1,colors:{},pieces:n}}const vy=new Map([]),_f=new Map([]);function xy(i,e,t,n,s){var l,c;const r={...i.colors},a=i.finishes&&{...i.finishes};if(i.version===1)for(const[u,h]of s){const d=r["fixed:"+h];d&&(r[l="fixed:"+u]??(r[l]=d));const f=a==null?void 0:a["fixed:"+h];f&&(a[c="fixed:"+u]??(a[c]={...f}))}const o=i.pieces.map(u=>{var x;const d=i.version===1&&vy.get(u.source)||e.version===3&&_f.get(u.source);if(!d)return u;const{parent:f,p:m}=t.get(u.source);if(!f)return u.parent||u.id!==u.source||!d.every((g,_)=>g===u.p[_])?u:{...u,p:[...m]};const[v,b,p]=u.p;if(((x=n.get(u.parent))==null?void 0:x.source)!==f||Math.abs(b-d[1])>1e-7)return u;const S=Math.abs(v-d[0])>1e-7||Math.abs(p-d[2])>1e-7;return{...u,p:S?[v,m[1],p]:[...m]}});return{...i,version:e.version,colors:r,...a&&{finishes:a},pieces:o}}function _y(i,e,t){const n=/^#[0-9a-f]{6}$/i,s=c=>c&&typeof c=="object"&&!Array.isArray(c)&&Object.entries(c).every(([u,h])=>/^[\w.: -]{1,180}$/.test(u)&&n.test(h)),r=Oc(e,t),a=new Map(r.pieces.map(c=>[c.source,c]));if(!(Number.isInteger(i==null?void 0:i.version)&&i.version>=1&&i.version<=r.version)||!s(i.colors)||!Array.isArray(i.pieces)||i.pieces.length>500)throw Error("Incompatible studio design");const l=new Map(i.pieces.map(c=>[c.id,c]));for(const{id:c,source:u,parent:h,p:d,angle:f,colors:m}of i.pieces)if(typeof c!="string"||!/^[-\w]{1,80}$/.test(c)||!a.has(u)||l.size!==i.pieces.length||!Array.isArray(d)||d.length!==3||!d.every(v=>Number.isFinite(v)&&Math.abs(v)<100)||!Number.isFinite(f)||!s(m)||h!==null&&(!l.has(h)||l.get(h).parent!==null))throw Error("Invalid furniture placement");return i.version<r.version?xy(i,r,a,l,t):i}function Ph(i,e,t){const n=e.pieces.find(a=>a.id===t),s=structuredClone(n);s.id=bt.generateUUID();const r=e.pieces.filter(a=>a.parent===t).map(a=>({...structuredClone(a),id:bt.generateUUID(),parent:s.id}));return i.pieces.push(s,...r),s}function yy(i,e){i.pieces=i.pieces.filter(t=>t.id!==e&&t.parent!==e)}class My{constructor(e){this.past=[],this.future=[],this.current=e}commit(e){return JSON.stringify(e)===JSON.stringify(this.current)?!1:(this.past.push(this.current),this.past.length>60&&this.past.shift(),this.current=e,this.future.length=0,!0)}travel(e=!1){const[t,n]=e?[this.future,this.past]:[this.past,this.future];return t.length?(n.push(this.current),this.current=t.pop(),!0):!1}}const Sy=["oak","walnut","marble","quartz"],wy=["matte","eggshell","satin","gloss"];class wr extends Error{constructor(){super("The saved design has changed.")}}function Dh(i,e){return!!i&&typeof i=="object"&&Object.getPrototypeOf(i)===Object.prototype&&Object.entries(i).every(([t,n])=>/^[\w.: -]{1,180}$/.test(t)&&e(n))}function Ey(i){if(!i||typeof i!="object"||Object.getPrototypeOf(i)!==Object.prototype)return!1;const e=Object.entries(i);return e.length>0&&e.every(([t,n])=>t==="material"&&Sy.includes(n)||t==="sheen"&&wy.includes(n))}function Lh({colors:i,finishes:e}){return Dh(i,t=>typeof t=="string"&&/^#[0-9a-f]{6}$/i.test(t))&&(e===void 0||Dh(e,Ey))}function Tl(i){const e=i;if(!e||!Number.isSafeInteger(e.version)||e.version<1||!Lh(e)||!Array.isArray(e.pieces)||e.pieces.length>500)return!1;const t=new Map;for(const n of e.pieces){if(!n||typeof n.id!="string"||!/^[\w-]{1,80}$/.test(n.id)||t.has(n.id)||typeof n.source!="string"||!n.source||!Array.isArray(n.p)||n.p.length!==3||!Number.isFinite(n.p[0])||!Number.isFinite(n.p[1])||!Number.isFinite(n.p[2])||!Number.isFinite(n.angle)||!Lh(n))return!1;t.set(n.id,n.parent)}for(const n of t.values())if(n!==null&&t.get(n)!==null)return!1;return!0}function yf(){return Array.from(crypto.getRandomValues(new Uint8Array(16)),i=>i.toString(16).padStart(2,"0")).join("")}function Al(i){return typeof i=="string"&&i.length<=12e3&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(i)?i:void 0}class Ga extends Error{constructor(){super("This design needs a newer Studio.")}}function Do(i,e){if((i==null?void 0:i.version)>e.version)throw new Ga}async function Mf({projectId:i,revision:e,items:t,splitFinishes:n},{client:s,openRevision:r,selection:a}){var f;const o={projectId:i,revision:e},l={...o,designId:"autosave"},c=Oc(t,n),u=m=>{if(Do(m,c),!Tl(m))throw Error("Invalid design data.");return _y(m,t,n)};async function h(m){const v=await d.client.load(m);if(!v||v.tag!==m.tag)throw new wr;if(!li(m,o)&&v.design.version>1){const b=await El(m);Do(v.design,Oc(b.items,b.splitFinishes))}else Do(v.design,c);return v}const d={model:o,autosave:l,base:c,readDesign:u,editableCopy:h,openRevision:r,current:c,tag:null};try{d.client=await s;const m=await d.client.load(l);m&&(d.newerAutosave=((f=m.design)==null?void 0:f.version)>c.version,d.current=u(m.design),d.tag=m.tag)}catch{d.unavailable=!0}if(a!=null&&a.importedDesign||a!=null&&a.designId&&a.designId!=="autosave")try{if(!li(o,a))throw Error("Mismatched model");const m=a.designId?await d.client.load(a):{name:"Import",design:a.importedDesign};d.preview={name:m.name,design:u(m.design)}}catch(m){d.selectionError=m instanceof Ga?m.message:"Could not open this design. Your current work is unchanged."}return d}function Ty(i,e){return{schemaVersion:1,projectId:i.projectId,revision:i.revision,design:e}}function Ay(i,e){if(!e||typeof e!="object")throw Error("Choose a Studio design file.");if(!("schemaVersion"in e)&&!("projectId"in e)&&!("revision"in e)){if(!li(i,Fc))throw Error("Open the original Home to import this file.");return{...Fc,importedDesign:e}}if(e.schemaVersion!==1||!Qi(e)||typeof e.revision!="string"||!e.design)throw Error("This design file is invalid or needs a newer Studio.");if(e.projectId!==i.projectId)throw Error("This design belongs to a different property.");return{projectId:i.projectId,revision:e.revision,importedDesign:e.design}}function Ry(i,e){const{client:t,autosave:n}=i;let s=i.tag,r=i.unavailable?"unavailable":"",a=Promise.resolve(),o=!1,l=!1;function c(d){if(l=!0,r==="conflict"||r==="unavailable"){e(r);return}o=!0,e("saving");const f=a.then(async()=>{if(f===a){if(r!=="conflict")try{s=(await t.save(n,{name:null,design:d},s)).tag,r=""}catch(m){r=m instanceof wr?"conflict":"failed"}f===a&&(o=!1,l=!!r,e(r||"saved"))}});a=f}async function u(){for(;o;)await a;return!l}async function h(d){await u();const f=await t.load(n);if(!f||!d())throw Error("Design changed during reload");const m=i.readDesign(f.design);return s=f.tag,l=!1,r="",e("saved"),m}return{persist:c,flush:u,reload:h,get dirty(){return l}}}function Cy(i){const e=document.createElement("span");e.className="design-thumbnail",e.setAttribute("aria-hidden","true"),i.colorCount||(e.innerHTML=Pi("house"));for(const l of i.swatches){const c=document.createElement("i");c.style.backgroundColor=l,e.append(c)}const t=Al(i.thumbnail);if(t){const l=document.createElement("img");l.alt="",l.loading="lazy",l.onerror=()=>l.remove(),l.src=t,e.append(l)}const n=document.createElement("span");n.className="design-caption";const s=document.createElement("small"),r=i.pieceCount,a=i.colorCount,o=i.revision==="legacy"?"Original":"v"+i.revision;return s.textContent=o+" · "+r+(r===1?" piece":" pieces"),a&&(s.textContent+=" · "+a+(a===1?" color":" colors")),n.append(i.name??"Last edit",s),[e,n]}function Gi(i,e,t){const n=document.createElement("button");return t&&(n.innerHTML=Pi(t)),n.title=i,n.setAttribute("aria-label",i),n.onclick=e,n}function Py(i,{open:e,compare:t,rename:n,remove:s,switchTo:r,warn:a}){const{model:o,client:l,readDesign:c}=i,u=document.getElementById("designList");let h=0;function d(v,b,p){const S=document.createElement("form");S.className="rename-copy";const x=document.createElement("input");x.setAttribute("aria-label","New design name"),x.autocomplete="off",x.maxLength=60,x.value=b.name;const g=()=>{S.replaceWith(v),p.focus()},_=Gi("Cancel rename",g,"close");_.type="button";const y=Gi("Save name",null,"check");y.className="primary",y.type="submit",x.oninput=()=>{y.disabled=!x.value.trim()||x.value.trim()===b.name},x.oninput(),S.onkeydown=w=>{w.key==="Escape"&&!_.disabled&&(w.preventDefault(),g())},S.onsubmit=async w=>{if(w.preventDefault(),!y.disabled){x.disabled=_.disabled=y.disabled=!0;try{await n(b,x.value.trim())}finally{x.disabled=_.disabled=y.disabled=!1}}},S.append(x,_,y),v.replaceWith(S),x.focus(),x.select()}function f(v,b){const p=document.createElement("div"),S=li(v,o),x=v.name??"Last edit",g=async y=>{if(!S){await r({projectId:v.projectId,revision:v.revision,designId:v.designId});return}try{const w=await l.load(v);if(b!==h)return;const M=c(w.design);y?t({name:x,design:M}):e(M)}catch(w){b===h&&a(w instanceof Ga?w.message:"Cannot open this copy. Try another design.")}},_=Gi("Load "+x,()=>g(!1));if(_.append(...Cy(v)),p.append(_),S){const y=Gi("Compare with "+x,()=>g(!0),"eye");y.append("Compare"),p.append(y)}if(v.designId!=="autosave"){const y=Gi("Rename "+x,()=>d(p,v,y),"rename"),w=Gi("Delete "+x,()=>s(v),"delete");y.append("Rename"),w.append("Delete"),p.append(y,w)}return p}async function m(v){if(v||(h++,u.replaceChildren()),!l)return;const b=h;try{const{items:p,nextCursor:S}=await l.list(o.projectId,{cursor:v});if(b!==h)return;for(const x of p)li(x,o)&&x.designId==="autosave"||u.append(f(x,b));if(S){const x=Gi("More designs",()=>{x.remove(),m(S)});x.className="soft",x.textContent="More designs",u.append(x)}}catch{a("Could not load the design list. Reopen Designs to retry.")}}return{list:m,cancel:()=>{h++}}}const Pe=i=>document.getElementById(i);function Dy(i){try{const e=i==null?void 0:i();if(!(e!=null&&e.width)||!e.height)return;const t=document.createElement("canvas");t.width=144,t.height=96;const n=Math.max(t.width/e.width,t.height/e.height),s=e.width*n,r=e.height*n,a=t.getContext("2d");return a.imageSmoothingQuality="high",a.drawImage(e,(t.width-s)/2,(t.height-r)/2,s,r),Al(t.toDataURL("image/jpeg",.72))}catch{return}}function Ly({designSession:i,groups:e,snapshot:t},n,s,r,a){const{model:o,base:l,current:c,readDesign:u,client:h}=i,d=JSON.stringify(l),f=new My(c),m=Pe("saveStatus");m.setAttribute("role","status");const v=o.revision==="legacy"?"Original":"v"+o.revision,b={saving:"Saving…",saved:v+" · Autosaved in this browser.",empty:v+" · Edits save in this browser.",failed:"Could not save. Retry or export your changes.",unavailable:i.newerAutosave?"This autosave needs a newer Studio. Export to keep changes.":"Current work unavailable. Export to keep changes.",conflict:"Another tab saved first. Keep your edits as a copy, export or load the latest version."},p=document.createElement("button");p.type="button",p.className="soft",p.id="designRecovery",m.after(p);const S=document.createElement("p");S.setAttribute("role","alert"),S.id="designFeedback",S.hidden=!0,Pe("nameForm").after(S);function x(ie){S.textContent=ie,S.hidden=!ie}let g=i.unavailable?"unavailable":i.tag?"saved":"empty",_=!1;function y(ie){const Q=g!==ie;g=ie;const he=["failed","unavailable","conflict"].includes(g);m.textContent=b[g],m.classList.toggle("warn",he),Pe("saved").hidden=g!=="saved",Pe("save").dataset.pending=String(g==="saving"||_),Pe("save").dataset.unsaved=String(he),Pe("save").title=he?b[g]:"Your designs",p.hidden=g!=="conflict"&&g!=="failed",p.textContent=g==="conflict"?"Load latest autosave":"Try saving again",Q&&he&&s(b[g])}const w=Ry(i,y);y(g);function M(){Pe("undo").disabled=!f.past.length,Pe("redo").disabled=!f.future.length,Pe("before").hidden=JSON.stringify(f.current)===d}function T(){M(),w.persist(f.current)}function A(ie,Q=!1){f.commit(ie)&&(n(Q),T())}function P(ie=!1){f.travel(ie)&&(n(!0),T(),s(ie?"Redone":"Undone"))}M(),Pe("undo").onclick=()=>P(),Pe("redo").onclick=()=>P(!0);const C={name:"Original",design:l},N=Pe("designs");let L,D,k=!1;const z=Pe("reveal"),X=Pe("divider"),U=Pe("editedView");function q(ie){X.value=ie,z.style.setProperty("--split",ie+"%"),Pe("showCopy").setAttribute("aria-pressed",String(ie===0)),Pe("showCurrent").setAttribute("aria-pressed",String(ie===100)),Pe("showSplit").setAttribute("aria-pressed",String(ie>0&&ie<100)),Pe("seam").hidden=ie===0||ie===100,Pe("sides").hidden=ie<24||ie>76,X.setAttribute("aria-valuetext",ie+"% current, "+(100-ie)+"% original")}function O(){r(f.current);try{const ie=a();U.width=ie.width,U.height=ie.height,U.getContext("2d").drawImage(ie,0,0),z.hidden=Pe("showSplit").hidden=!1}catch{z.hidden=Pe("showSplit").hidden=!0}r(l)}const Z=new AbortController,te={signal:Z.signal};window.addEventListener("resize",()=>{z.hidden||O()},te),X.oninput=()=>q(X.valueAsNumber),Pe("showSplit").onclick=()=>q(50);function me(ie){if(!z.hidden)return q(ie?0:100);Pe("showCopy").setAttribute("aria-pressed",String(ie)),Pe("showCurrent").setAttribute("aria-pressed",String(!ie));const Q=ie&&!Pe("backToDesigns").hidden;Pe("useCopy").textContent=Q?"Apply":"Done",Pe("useCopy").title=Q?"Apply "+L.name:"Keep current design",r(ie?L.design:f.current)}function oe(ie){L=ie,Pe("backToDesigns").hidden=!N.open,Pe("manageDesigns").hidden=!0,Pe("compareDesign").hidden=!1,Pe("showCopy").title=Pe("showCopy").textContent=ie.name,N.open||N.showModal(),Pe("backToDesigns").hidden?(Pe("useCopy").textContent="Done",Pe("useCopy").title="Keep current design",(!(e!=null&&e.length)||Pe("view").dataset.complete&&Number(Pe("view").dataset.furnished)===l.pieces.length)&&O(),z.hidden?me(!0):q(50)):me(!0),(z.hidden?Pe("showCurrent"):X).focus({preventScroll:!0})}function ue(){L&&(L=null,D=null,k=!1,z.hidden=Pe("showSplit").hidden=!0,U.width=U.height=0,Pe("compareDesign").hidden=!0,Pe("manageDesigns").hidden=!1,r(null))}function H(){oe(C)}N.addEventListener("pointerdown",ie=>{!L||!z.hidden||ie.button!==0||(k=!ie.isPrimary,D=ie.isPrimary?ie:null)},te),N.addEventListener("pointerup",ie=>{if((D==null?void 0:D.pointerId)!==ie.pointerId)return;const Q=Math.abs(ie.clientX-D.clientX),he=Math.abs(ie.clientY-D.clientY);D=null,k=Math.max(Q,he)>10,Q>40&&Q>he*1.3&&me(Pe("showCurrent").getAttribute("aria-pressed")==="true")},te),N.addEventListener("pointercancel",()=>{D=null,k=!0},te),N.addEventListener("click",ie=>{!L||!k||!ie.detail||(ie.preventDefault(),ie.stopImmediatePropagation(),k=!1)},{...te,capture:!0}),Pe("previewOriginal").onclick=H,Pe("showCurrent").onclick=()=>me(!1),Pe("showCopy").onclick=()=>me(!0),Pe("backToDesigns").onclick=ue,N.onclose=()=>{ue(),j.cancel()},Pe("useCopy").onclick=()=>{if(Pe("backToDesigns").hidden||Pe("showCurrent").getAttribute("aria-pressed")==="true"){N.close();return}const ie=L;ue(),ae(ie.design),s(ie.name+" applied · Undo available")};const j=Py(i,{open:ie=>{ae(ie),s("Design loaded · Undo available")},compare:oe,rename:je,remove:ie=>je(ie,null),switchTo:de,warn:x});function ae(ie){N.close(),A(structuredClone(ie),!0)}p.onclick=async()=>{if(x(""),g==="failed")return T();if(confirm("Load the other tab’s autosave? Save a copy first to keep your current edits."))try{const ie=f.current,Q=await w.reload(()=>N.open&&!L&&f.current===ie);f.commit(Q),M(),n(!0),N.close()}catch{x("Could not open the latest autosave. Your edits are still here.")}};async function de(ie){if(!await Qe()){x("Save your work before switching revisions.");return}N.close(),await i.openRevision(ie)}function ce(){x(""),j.list(),N.showModal()}Pe("save").onclick=ce;const ve=Pe("nameForm").querySelector("button");let $e;function Ce(ie){if(!_)return x(""),_=ve.disabled=Pe("designList").inert=!0,y(g),$e=ie().finally(()=>{_=ve.disabled=Pe("designList").inert=!1,y(g)}),$e}function je(ie,Q){if(!(Q===null&&!confirm("Delete saved copy “"+ie.name+"”?")))return Ce(async()=>{try{const he=await i.editableCopy(ie);Q!==null?await h.save(ie,{name:Q,design:he.design,thumbnail:he.thumbnail},ie.tag):await h.remove(ie,ie.tag)}catch(he){return he instanceof wr?(x("This copy changed in another tab. Check the refreshed list."),await j.list()):x(he instanceof Ga?he.message:"Could not update this copy. Try again."),!1}return await j.list(),!0})}let Ee;Pe("nameForm").onsubmit=ie=>{ie.preventDefault();const Q=Pe("name").value.trim();!Q||!h||Ce(async()=>{const he=f.current;try{const B=(Ee==null?void 0:Ee.design)===he&&Ee.name===Q;B||(Ee={ref:{...o,designId:yf()},design:he,name:Q});const nt=B&&await h.load(Ee.ref);if(nt){if(nt.name!==Q||JSON.stringify(nt.design)!==JSON.stringify(he))throw Error("Copy changed")}else await h.save(Ee.ref,{design:he,name:Q,thumbnail:Dy(a)},null)}catch{return x("Could not save a copy. Try again or export JSON."),!1}return Ee=null,Pe("name").value="",Pe("name").blur(),await j.list(),!0})},ve.disabled=!h,Pe("restore").onclick=()=>{ae(l),s("Original restored · Undo available")},Pe("export").onclick=()=>{const ie=document.createElement("a"),Q=Ty(o,f.current);ie.href=URL.createObjectURL(new Blob([JSON.stringify(Q,null,2)],{type:"application/json"})),ie.download="House design.json",ie.click(),setTimeout(()=>URL.revokeObjectURL(ie.href),1e3)},Pe("import").onclick=()=>Pe("file").click(),Pe("file").onchange=async()=>{const ie=Pe("file").files[0];if(Pe("file").value="",!!ie){x("");try{if(ie.size>1e6)throw Error("Design files must be under 1 MB.");const Q=Ay(o,JSON.parse(await ie.text()));if(!N.open)return;if(!li(Q,o)){if(t)throw Error("This design needs a different model revision.");const he=Q.revision==="legacy"?"Original Home":"revision "+Q.revision;confirm("Open "+he+" to preview this design?")&&await de(Q);return}ae(u(Q.importedDesign)),s("Design imported · Undo available")}catch(Q){x(Q instanceof SyntaxError?"Choose a Studio JSON export.":Q.message)}}};function We(){!i.preview&&!i.selectionError||(ce(),i.preview?oe(i.preview):x(i.selectionError))}async function Qe(){return _&&!await $e?!1:w.flush()}window.addEventListener("beforeunload",ie=>{!w.dirty&&!_||(ie.preventDefault(),ie.returnValue=!0)},te);function lt(){var ie;j.cancel(),Z.abort(),p.remove(),S.remove(),(ie=h==null?void 0:h.close)==null||ie.call(h)}return{history:f,base:l,commit:A,travel:P,compareOriginal:H,openSelection:We,flush:Qe,dispose:lt}}const un=i=>document.getElementById(i),Sf="studio:opening",Er=i=>i==="legacy"?"Original":"Revision "+i;function Pa(i){const e=new URL("/",location.href);return e.searchParams.set("project",i.projectId),e.searchParams.set("revision",i.revision),i.room&&e.searchParams.set("room",i.room),e}function wf(){var i;try{const e=JSON.parse(sessionStorage.getItem(Sf)),t=new URLSearchParams(location.search);if(((i=e==null?void 0:e.target)==null?void 0:i.projectId)===t.get("project")&&e.target.revision===t.get("revision")&&Qi(e.previous))return e}catch{}}async function Ef(i,e){const t=await El(i,e);return await Promise.all(["fixed.glb","furniture.glb"].map(async n=>{if(!(await fetch(za(i)+n,{method:"HEAD",signal:e})).ok)throw Error("This model is incomplete. Try again when it is available.")})),t}async function Iy(){var s;const i=un("returnProject"),e=(s=wf())==null?void 0:s.previous;if((e||location.search)&&(i.hidden=!1,i.textContent=e?"Back to "+e.name:"Open Home",i.onclick=()=>location.replace(e?Pa(e):"/")),e)return;const t=new URLSearchParams(location.search),n=t.get("project")??"home";try{const r=t.get("revision");let a;do{const o=await vf(n,a);for(const l of o.items)if(!(r?l.revision===r:l.active)){try{await Ef(l)}catch{continue}i.textContent="Open "+Er(l.revision),i.onclick=()=>location.replace(Pa(l)),i.hidden=!1;return}a=o.nextCursor}while(a)}catch{}un("view").dataset.ready||(i.textContent="Choose a project",i.onclick=Tf().show,i.hidden=!1)}function Qn(i,e,t){const n=document.createElement(i);return e!==void 0&&(n.textContent=e),t&&(n.className=t),n}function Tf(i,e,t,n){const s=un("projects"),r=un("projectList"),a=un("projectStatus"),o=un("projectBack");let l;function c(){l==null||l.abort(),l=null,s.removeAttribute("aria-busy")}s.addEventListener("close",c);async function u(v){var S;if(i&&li(i,v)&&!v.designId&&!v.importedDesign){s.close();return}c();const b=l=new AbortController,{signal:p}=b;s.setAttribute("aria-busy","true"),a.textContent="Checking model…";try{if(t&&!await t.flush())throw Error("Save your edits or export a copy before switching.");const x=await Ef(v,p);if(p.aborted)return;if(!i)return location.replace(Pa(v));const g=i.designSession.client;if(!g)throw Error("Cannot check saved designs. Reopen Studio to retry.");const _=await Mf(x,{client:g,selection:v});if(_.selectionError)throw Error(_.selectionError);if(_.unavailable&&!_.preview)throw Error(_.newerAutosave?"The autosave for this model needs a newer Studio.":"Unable to open the saved work for this model. Nothing changed.");if(p.aborted)return;if(!await t.flush())throw Error("Your latest change could not be saved.");if(p.aborted)return;const y=e.currentFloor.id,w=[e.place((S=e.focusedRoom)==null?void 0:S.id),e.place(e.lastRoom)].find(T=>(T==null?void 0:T.floor)===y),M={projectId:i.projectId,revision:i.revision,name:i.projectName,room:(w??e.start(y)).id};sessionStorage.setItem(Sf,JSON.stringify({previous:M,target:v})),p.aborted||location.replace(Pa(v))}catch(x){if(p.aborted)return;const g=x instanceof DOMException?"Could not switch. Your current project is still open.":x.message;s.open?a.textContent=g:n==null||n(g),c()}}function h(v){const b=Qn("span",void 0,"preview"),p=Qn("img");return p.alt="",p.loading="lazy",p.onerror=()=>{b.innerHTML=Pi("house")},b.append(p),p.src=za(v)+"thumbnail.webp",b}function d(v,b){const p={projectId:v.id,revision:(b==null?void 0:b.revision)??v.activeRevision},S=i&&li(i,p),x=Qn("article"),g=Qn("button");g.dataset.project=p.projectId,g.dataset.revision=p.revision,g.setAttribute("aria-current",S?"true":"false");const _=Qn("span",void 0,"projectCaption");_.append(Qn("strong",b?Er(p.revision):v.name));const y=b?b.active?"Default model":"Earlier model":Er(p.revision);_.append(Qn("small",y+(S?" · Open":"")));const w=Qn("span",void 0,S?"isCurrent":"goProject");if(w.innerHTML=Pi(S?"check":"back"),g.append(h(p),_,w),g.onclick=()=>u(p),x.append(g),!b){const M=Qn("button","Versions","showRevisions");M.setAttribute("aria-label","Versions of "+v.name),M.onclick=()=>f(v),x.append(M)}return x}async function f(v,b){c();const{signal:p}=l=new AbortController;o.hidden=!v,un("projectsTitle").textContent=v?v.name:"Projects",un("projectIntro").textContent=v?"Opening an older model keeps the default unchanged.":"Choose a home to explore. Your designs stay in this browser.",b||r.replaceChildren(),a.textContent="Loading…";const S=un("moreProjects");S.hidden=!0,S.textContent="Show more";try{const x=v?await vf(v.id,b,p):await bf(b,p);if(p.aborted)return;for(const g of x.items)r.append(v?d(v,g):d(g));S.hidden=!x.nextCursor,S.onclick=()=>f(v,x.nextCursor),a.textContent=r.children.length?"":"No projects available."}catch{if(p.aborted)return;a.textContent="Could not load this list. Check the connection to your Mac.",S.textContent="Retry",S.hidden=!1,S.onclick=()=>f(v)}}o.onclick=()=>f();function m(){s.showModal(),f()}return s.querySelector("[data-close]").onclick=()=>s.close(),{show:m,openRevision:u}}function Ny(i,e,t,n){const s=i.projectName;if(document.title=s+" · House Studio",i.snapshot)return un("chooseProject").hidden=!0,un("projectName").textContent=s,()=>n("This walkthrough includes only this revision.");const{show:r,openRevision:a}=Tf(i,e,t,n),o=un("chooseProject");return o.title="Projects · "+s+" · "+Er(i.revision),o.setAttribute("aria-label",o.title),un("projectName").textContent=s+(i.revision===i.activeRevision?"":" · "+Er(i.revision)),o.onclick=()=>{e.stop(),e.menu(!1),r()},a}const Ih="house-studio-designs",Nh=["projectId","revision","designId"],Uy=["projectId","updatedAt","revision","designId"];function Rl(i){return typeof i.projectId=="string"&&typeof i.revision=="string"&&Qi(i)&&typeof i.designId=="string"&&/^[\w-]{1,80}$/.test(i.designId)}function Lo(i){if(!Rl(i))throw Error("Invalid design address");return[i.projectId,i.revision,i.designId]}function Af(i,e){return i==="autosave"?e===null:typeof e=="string"&&!!e.trim()}function Fy({projectId:i,revision:e,designId:t},n){const{name:s,design:r}=n;if(!Af(t,s))throw Error("Invalid design name");if(!Tl(r))throw Error("Invalid design");const a=new Set([...Object.values(r.colors),...r.pieces.flatMap(o=>Object.values(o.colors))]);return{projectId:i,revision:e,designId:t,name:s,tag:yf(),updatedAt:new Date(Date.now()).toISOString(),pieceCount:r.pieces.length,colorCount:a.size,swatches:[...a].slice(0,4),...Al(n.thumbnail)?{thumbnail:n.thumbnail}:{}}}function Bc(i){return new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error)})}async function Io(i,e,t){const n=i.transaction(["records","summaries"],e),s=new Promise((r,a)=>{n.oncomplete=()=>r(),n.onabort=()=>a(n.error??Error("Save interrupted"))});try{const[r]=await Promise.all([t(n),s]);return r}catch(r){try{n.abort()}catch{}throw r}}function Rf(i){return typeof i=="string"&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(i)&&Number.isFinite(Date.parse(i))&&new Date(i).toISOString()===i}function zc(i){return i&&!("design"in i)&&Rl(i)&&Af(i.designId,i.name)&&typeof i.tag=="string"&&!!i.tag&&Rf(i.updatedAt)&&Number.isSafeInteger(i.pieceCount)&&i.pieceCount>=0&&Number.isSafeInteger(i.colorCount)&&i.colorCount>=0&&Array.isArray(i.swatches)&&i.swatches.length===Math.min(4,i.colorCount)&&i.swatches.every(e=>typeof e=="string"&&/^#[0-9a-f]{6}$/i.test(e))}async function No(i,e){const[t,n]=await Promise.all([Bc(i.objectStore("summaries").get(e)),Bc(i.objectStore("records").get(e))]);if(!t&&!n)return null;if(!t||!zc(t)||!n||t.tag!==n.tag||!Tl(n.design)||n.design.pieces.length!==t.pieceCount)throw Error("Incomplete design");return{...t,design:n.design}}function ky(i,e,t){const{projectId:n,revision:s,designId:r,tag:a}=e;i.objectStore("records").put({projectId:n,revision:s,designId:r,tag:a,design:t}),i.objectStore("summaries").put(e)}function Oy(i,e){const{limit:t=20,cursor:n}=e;if(typeof i!="string"||!df.test(i))throw Error("Invalid project");if(!Number.isInteger(t)||t<1||t>100)throw Error("Invalid page size");if(n===void 0)return{limit:t,range:IDBKeyRange.bound([i],[i,[]])};if(typeof n!="string")throw Error("Invalid design cursor");const s=JSON.parse(atob(n));if(!Array.isArray(s)||s.length!==4||s[0]!==i||!Rf(s[1])||!Rl({projectId:i,revision:s[2],designId:s[3]}))throw Error("Invalid design cursor");return{limit:t,range:IDBKeyRange.bound([i],s,!1,!0)}}class By{constructor(e){this.db=e}close(){this.db.close()}async list(e,t={}){const{limit:n,range:s}=Oy(e,t),a=this.db.transaction("summaries").objectStore("summaries").index("recent").openCursor(s,"prev"),o=[];let l=null;return await new Promise((c,u)=>{a.onerror=()=>u(a.error),a.onsuccess=()=>{const h=a.result;if(!h)return c();const d=h.value;if(zc(d)){if(o.length===n){const f=o[o.length-1];return l=btoa(JSON.stringify([f.projectId,f.updatedAt,f.revision,f.designId])),c()}o.push(d)}h.continue()}}),{items:o,nextCursor:l}}async load(e){const t=Lo(e);return Io(this.db,"readonly",n=>No(n,t))}async save(e,t,n){const s=structuredClone(t.design),r=Fy(e,{...t,design:s});if(!zc(r))throw Error("Invalid design summary");const a=Lo(r),o=()=>Io(this.db,"readwrite",async l=>{const c=await No(l,a);if(((c==null?void 0:c.tag)??null)!==n)throw new wr;return ky(l,r,s),r});try{return await o()}catch(l){if(!(l instanceof DOMException&&l.name==="QuotaExceededError"&&r.thumbnail))throw l;return delete r.thumbnail,o()}}async remove(e,t){const n=Lo(e);if(e.designId==="autosave")throw Error("Cannot delete current work");return Io(this.db,"readwrite",async s=>{const r=await No(s,n);if(!r||r.tag!==t)throw new wr;s.objectStore("records").delete(n),s.objectStore("summaries").delete(n)})}}async function zy(i){const e=indexedDB.open(i?Ih+":"+i:Ih,1);e.onupgradeneeded=()=>{const n=e.result;n.createObjectStore("records",{keyPath:Nh}),n.createObjectStore("summaries",{keyPath:Nh}).createIndex("recent",Uy)};const t=await Bc(e);return t.onversionchange=()=>t.close(),new By(t)}function Cf(i,e,t){return i.data.ground.height(e,t,i.elevation,.12)}function Cs(i,e){if(e.parent)return!0;const[t,,n]=e.p,s=Cf(i,t,n);if(!Number.isFinite(s))return!1;const r=i.catalog.get(e.source),a=r.positionGLTF[1],o=r.support?0:a-Sl(i.data.nav.floors,a).elevation;if(r.wallMounted||o>.065)e.p[1]=s+o;else{const l=!e.source.endsWith("_rug")&&i.placements.find(c=>c.id!==e.id&&c.source.endsWith("_rug")&&Math.abs(c.y-s)<.04&&Ri(c,t,n)<0);e.p[1]=l?l.top:s}return!0}function Gy(i,e){for(const t of[-1,1])for(const n of[-1,1]){const s=e.x+t*e.hw*e.c+n*e.hd*e.s,r=e.z-t*e.hw*e.s+n*e.hd*e.c;if(!Number.isFinite(Cf(i,s,r)))return!1}return!0}function Vy(i,e){if(i.overhead)return!0;const{x:t,y:n,z:s}=i.eye.position;if(!Ra([e],t,n-i.data.nav.eyeHeight,s))return!1;const r=e.x-t,a=e.z-s,o=Hs(t+r/2,n-.01,s+a/2,Math.hypot(r,a),.02,.02,Math.atan2(-a,r));return!i.walls.some(l=>ci(l,o))}function Uh(i,e,t,n){const{size:s}=i.catalog.get(e.source),r=new F;i.camera.updateMatrixWorld();const a=.92+2*r.copy(i.center).project(i.plan).x;let o=1/0,l;for(let c=0;c<=196;c++){const u=c*2.4,h=.19*Math.sqrt(c),d=t.x+Math.cos(u)*h,f=t.z+Math.sin(u)*h;if(n&&!Ai(d,f,n.polygon))continue;const m=[d,0,f];if(!Cs(i,{...e,p:m}))continue;const v=Hs(d,m[1],f,...s,e.angle);if(i.walls.some(g=>ci(v,g))||!Vy(i,v)||!Gy(i,v)||i.placements.some(g=>g.source===e.source&&Math.abs(g.y-v.y)<.05&&Math.hypot(g.x-d,g.z-f)<.05))continue;const p=i.placements.some(g=>ci(v,g));r.set(d,(v.y+v.top)/2,f).project(i.camera);const S=r.x>-.92&&r.x<a&&Math.abs(r.y)<.9&&Math.abs(r.z)<1,x=(p?2:0)+(S?0:1);if(x<o&&(l=m,o=x,!x))break}return l?(e.p=l,!0):!1}function Gc(i,e,t){const n=i.design.pieces,s=n.find(S=>S.id===t),[r,a]=i.catalog.get(s.source).size,o=S=>Hs(...S.p,...i.catalog.get(S.source).size,S.angle),l=n.filter(S=>S.parent===t&&S.id!==e.id).map(o),c=o(e),u=S=>S.hw*Math.abs(S.c)+S.hd*Math.abs(S.s),h=S=>S.hd*Math.abs(S.c)+S.hw*Math.abs(S.s),d=Math.max(0,r/2-u(c)-.025),f=Math.max(0,a/2-h(c)-.025),m=bt.clamp(c.x,-d,d),v=bt.clamp(c.z,-f,f);e.parent=t,e.p=[m,c.y,v];function b(S,x,g){return c.x=bt.clamp(S,-d,d),c.z=bt.clamp(x,-f,f),l.some(_=>ci(c,_,g))?!1:(e.p=[c.x,c.y,c.z],!0)}if(b(m,v))return;if(/_(sofa|bed)$/.test(s.source)){const S=s.source.endsWith("_sofa")?r>a:r<a,x=S?"x":"z",g=S?u:h,_=S?m:v,y=(S?r:a)/2,w=[];let M=-y;for(const A of l.sort((P,C)=>P[x]-C[x]))w.push((M+A[x]-g(A))/2),M=A[x]+g(A);w.push((M+y)/2),w.sort((A,P)=>Math.abs(A-_)-Math.abs(P-_));const T=s.source.endsWith("_sofa")&&e.source.endsWith("_pillow");for(const A of T?[void 0,.01]:[void 0])for(const P of w)if(b(S?P:m,S?v:P,A))return}let p=!1;for(let S=1;S<=18;S++)for(let x=0;x<24;x++){const g=x*Math.PI/12;if(b(m+Math.cos(g)*S*.03,v+Math.sin(g)*S*.03,-.01))return;!p&&S===2&&Math.hypot(c.x-m,c.z-v)>.04&&(e.p=[c.x,c.y,c.z],p=!0)}}function Hy(i,e,t,n){const s=e.positionGLTF[1]-i.catalog.get(e.support).positionGLTF[1];let r=1/0,a;for(const o of i.placements){if(o.source!==e.support||o.parent||Math.abs(o.y-i.elevation)>=1.3||!i.nodes.get(o.id).visible)continue;const c=i.plane(t,n,o.y+s);if(!c||Ri(o,c.x,c.z)>.02)continue;const u=c.distanceToSquared(i.camera.position);u<r&&(r=u,a={support:o,point:c})}return a}function Wy(i,e){const t=i.w,n=document.getElementById("catalog"),s=document.getElementById("dropHint");let r,a=!1;function o(){var d;const{item:u}=r;let h=(d=t.templates.get(u.id))==null?void 0:d.clone();if(h)for(const f of t.data.items)f.support===u.id&&h.add(t.templates.get(f.id).clone());else{const[f,m,v]=u.size,b=new Ii(f,v,m).translate(0,v/2,0);h=new xt(b,new Ti({color:3650450,transparent:!0,opacity:.42})),h.userData.itemId=u.id,r.placeholder=!0,t.stream.request(u.id)}r.root=h,a=!0,document.getElementById("app").classList.add("placing"),s.hidden=!1,s.textContent=u.support?"Drag onto its support or the floor":"Drag onto the floor",s.classList.remove("warn")}function l(u){const{root:h,item:d}=r;r.drop=null,h.removeFromParent(),t.dirty=!0;const f=document.elementFromPoint(u.clientX,u.clientY),m=f===t.canvas,v=m&&d.support&&Hy(t,d,u.clientX,u.clientY),b=(v==null?void 0:v.point)??(m?t.plane(u.clientX,u.clientY,t.elevation):null),p={p:b==null?void 0:b.toArray(),source:d.id,parent:null};if(!b||!v&&!Cs(t,p)){s.textContent=f===t.canvas?"Move over a floor":"Drag into the room · Release here to cancel",s.classList.remove("warn");return}const S=v==null?void 0:v.support,x=S?t.nodes.get(S.id):t.scene;if(S){const _=x.worldToLocal(b);p.p=[_.x,d.positionGLTF[1]-t.catalog.get(d.support).positionGLTF[1],_.z],Gc(t,p,S.id)}x.add(h),h.position.fromArray(p.p),h.updateMatrixWorld(!0);const g=t.feedback(void 0,h);s.classList.toggle("warn",!!g),s.textContent=g?g+" · Release to place":S?"Attach to "+S.name:"Release to place",r.drop=p}function c(u,h=!1){if(!r||(u==null?void 0:u.pointerId)!=null&&r.id!==u.pointerId)return;const{root:d,item:f}=r;clearTimeout(r.hold),h&&(a=!0),d&&(h||l(u),d.removeFromParent(),t.dirty=!0,document.getElementById("app").classList.remove("placing"),s.hidden=!0,r.placeholder&&(d.geometry.dispose(),d.material.dispose()),r.drop&&!h&&i.add(f,r.drop)),r=null}n.addEventListener("pointerdown",u=>{if(!u.isPrimary||u.button!==0)return;const h=u.target.closest("[data-add]");a=!1,h&&(e(),h.setPointerCapture(u.pointerId),r={item:t.catalog.get(h.dataset.add),id:u.pointerId,x:u.clientX,y:u.clientY,immediate:u.pointerType!=="touch"||!!u.target.closest("svg")},r.immediate||(r.hold=setTimeout(o,320)))}),n.addEventListener("pointermove",u=>{if(u.pointerId===(r==null?void 0:r.id)){if(!r.root){if(Math.hypot(u.clientX-r.x,u.clientY-r.y)<7)return;if(!r.immediate)return c(u,!0);o()}l(u)}}),n.addEventListener("touchmove",u=>{r!=null&&r.root&&u.cancelable&&u.preventDefault()},{passive:!1}),n.addEventListener("pointerup",u=>c(u)),n.addEventListener("pointercancel",u=>c(u,!0)),n.addEventListener("lostpointercapture",u=>c(u,!0)),n.addEventListener("click",u=>{a&&u.detail&&(u.preventDefault(),u.stopPropagation()),a=!1},!0),document.addEventListener("pointerdown",u=>{r&&r.id!==u.pointerId&&c(null,!0)},!0),window.addEventListener("blur",()=>c(null,!0)),window.addEventListener("keydown",u=>{r&&(u.code==="Escape"&&c(null,!0),u.stopImmediatePropagation(),u.preventDefault())},!0)}const Pf=[[-3,-1],[3,1],[-1,3],[1,-3]],ni=Pf.length;function qy(i,e,t,n){const[s,r]=Pf[e-1],a=i.projectionMatrix,o=a.elements,l=i.isPerspectiveCamera?8:12,c=o[l],u=o[l+1];o[l]+=s/(4*t.x),o[l+1]+=r/(4*t.y),i.projectionMatrixInverse.copy(a).invert();try{n()}finally{o[l]=c,o[l+1]=u,i.projectionMatrixInverse.copy(a).invert()}}const Ps={uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},ji=12;let Fh;function Xy(i){try{Fh??(Fh=new WebAssembly.Module(Uint8Array.from(atob("AGFzbQEAAAABNwhgAn9/AX9gAX8Bf2ADfX19AXxgAX8BfGAEf39/fwBgAn9/AGAGf39/f3x8AGAGf39/f3x/AX8DCQgAAQIDBAUGBwUDAQABBykEBm1lbW9yeQIABmJvdW5kcwAEB21lYXN1cmUABglwYXJ0aXRpb24ABwqYBAgKACAAIAFBBGxqCwsAQYADIABBMGxqCw0AIAC7IAG7oCACu6ALEwAgACoCACAAKgIQIAAqAiAQAgu6AQMBfwV9A3xB0AIrAwC2IQhB2AIrAwC2IQlB4AIrAwAhCkHoAisDACELAkADQCABIAJPDQEgACABEAAoAgAQASADEAAhBCAEKgIAIQUgBCoCECEGIAQqAiAhByAIIAUgBiAHlpaWIQggCSAFIAYgB5eXlyEJIAUgBiAHEAIhDCAKIAykIQogCyAMpSELIAFBAWohAQwACwtB0AIgCLs5AwBB2AIgCbs5AwBB4AIgCjkDAEHoAiALOQMAC0EBA30gASoCACECIAEqAhAhAyABKgIgIQQgACAAKgIwIAIgAyAElpaWOAIwIAAgACoCwAEgAiADIASXl5c4AsABC4IBAgN/AXwCQANAIAEgAk8NASAAIAEQACgCABABIQYgBiADEAAQAyEJRAAAAAAAACZAIAkgBKEgBaKk/AMhByAHQQRsIQggCCAIKAIAQQFqNgIAIAdBDGwhCCAIIAYQBSAIQQRqIAZBBGoQBSAIQQhqIAZBCGoQBSABQQFqIQEMAAsLC1sBA38CQANAIAEgAk8NASAAIAEQACEGIAYoAgAhCCAIEAEgAxAAEAMgBGMEQCAAIAUQACEHIAYgBygCADYCACAHIAg2AgAgBUEBaiEFCyABQQFqIQEMAAsLIAUL"),t=>t.charCodeAt(0))));const e=new WebAssembly.Instance(Fh).exports;return e.memory.grow(Math.ceil(i/65536)-1),e}catch{}}function jy(i){const e=384+i*48,t=e+i*4,n=Xy(t),s=(n==null?void 0:n.memory.buffer)??new ArrayBuffer(t),r={base:e,wasm:!!n,counts:new Uint32Array(s,0,ji),lower:new Float32Array(s,48,ji*3),upper:new Float32Array(s,192,ji*3),bounds:new Float64Array(s,336,4),raw:new Float32Array(s,384,i*12),order:new Uint32Array(s,e,i)};return r.kernel=n??Ky(r),r}function Ky({raw:i,order:e,bounds:t,counts:n,lower:s,upper:r}){return{bounds(a,o,l,c){let[u,h,d,f]=t;for(let m=o;m<l;m++){const v=e[m]*12+c,b=i[v],p=i[v+4],S=i[v+8];u=Math.min(u,b,p,S),h=Math.max(h,b,p,S);const x=b+p+S;d=Math.min(d,x),f=Math.max(f,x)}t[0]=u,t[1]=h,t[2]=d,t[3]=f},measure(a,o,l,c,u,h){for(let d=o;d<l;d++){const f=e[d]*12,m=f+c,v=i[m]+i[m+4]+i[m+8],b=Math.min(ji-1,Math.floor((v-u)*h));n[b]++;for(let p=0;p<3;p++){const S=b*3+p,x=i[f+p],g=i[f+p+4],_=i[f+p+8];s[S]=Math.min(s[S],x,g,_),r[S]=Math.max(r[S],x,g,_)}}},partition(a,o,l,c,u,h){for(let d=o;d<l;d++){const f=e[d],m=f*12+c;i[m]+i[m+4]+i[m+8]<u&&(e[d]=e[h],e[h++]=f)}return h}}}const Di=24e4,tr=2048,ys=8192;function kh(i){return i&&(i.walkthroughGround||i.browserCeiling||i.floorId==="roof")}function Oh(i,e){const t=[],n=[];let s=0;if(i==null||i.traverseVisible(r=>{var d;if(!r.isMesh||r.material.transparent||!r.material.visible||/^(Warm luminaire lens|Bathroom diffuse LED)$/.test(r.material.name))return;const{index:a,attributes:o,drawRange:l}=r.geometry,c=l.start,u=Math.floor(Math.min(l.count,(a??o.position).count-c)/3);if(u<=0)return;(e&&(r.material.userData.wallId||kh(r.userData)||kh((d=r.parent)==null?void 0:d.userData))?t:n).push({mesh:r,start:c,count:u}),s+=u}),e){const r=(a,o)=>(a.mesh.userData.traceSlot??0)-(o.mesh.userData.traceSlot??0);t.sort(r),n.sort(r)}return{ordered:t.concat(n),total:s}}function*Yy(i,e){const{position:t}=i.geometry.attributes,n=new Float32Array(3*t.count),s=e&&new Map,r=new F;i.updateWorldMatrix(!0,!1);for(let a=0;a<t.count;a++){if((a&2047)===0&&(yield),r.fromBufferAttribute(t,a).applyMatrix4(i.matrixWorld),e){const o=Math.round(r.x/e),l=Math.round(r.y/e),c=Math.round(r.z/e);if(Math.max(Math.abs(o),Math.abs(l),Math.abs(c))<65536){const u=(o*131072+l)*131072+c,h=s.get(u);h===void 0?s.set(u,a):r.fromArray(n,3*h)}}r.toArray(n,a*3)}return n}function*Bh(i,e,t,n){const s=t.length/12;let r=0,a=Di*20;const o=new F,l=new F,c=new F;for(const{mesh:u,count:h,start:d}of i){const f=u.geometry.attributes.position.count;if(f>3*Di||h+f>a)continue;const m=e&&h>500;if(!m&&r+h>s)continue;a-=h+f;const v=yield*Yy(u,m?e:0),{material:b,geometry:{index:p}}=u,S=b.color.clone().multiplyScalar(1-(b.metalness??0));b.map&&n&&S.multiply(b.mean??n(b.map));const x=r;for(let g=0;g<h;g++){(g&2047)===0&&(yield);const _=d+g*3;if(o.fromArray(v,3*(p?p.getX(_):_)),l.fromArray(v,3*(p?p.getX(_+1):_+1)),c.fromArray(v,3*(p?p.getX(_+2):_+2)),o.equals(l)||l.equals(c)||c.equals(o))continue;if(r===s){r=x;break}const y=r++*12;o.toArray(t,y),l.toArray(t,y+4),c.toArray(t,y+8),t[y+3]=S.r,t[y+7]=S.g,t[y+11]=S.b}}return r}function Jy({counts:i,lower:e,upper:t,kernel:n,base:s}){const r=new Float64Array(ji-1),a=new F,o=new F,l=new F;function c(u){a.setScalar(1/0),o.setScalar(-1/0);let h=0;for(let d=0;d<r.length;d++){const f=u?ji-1-d:d;h+=i[f],a.min(l.fromArray(e,f*3)),o.max(l.fromArray(t,f*3));const{x:m,y:v,z:b}=l.subVectors(o,a),p=h<2?1/0:h*(m*v+v*b+m*b);u?r[f-1]+=p:r[f]=p}}return function*(h,d,f,m,v){i.fill(0),e.fill(1/0),t.fill(-1/0);for(let b=h;b<d;b+=ys)b>h&&(yield),n.measure(s,b,Math.min(d,b+ys),f,m,v);return c(!1),c(!0),r}}const Df=1213419521,si=5;function Zy(i){if(!(i instanceof ArrayBuffer)||i.byteLength%4||i.byteLength<si*4)return;const e=new Uint32Array(i),[t,n,,s,r]=e;if(t===Df&&n<=Di*20&&s<=Di&&r<=s&&e.length===si+s+r)return e}function*$y(i,e){const t=new Uint32Array(i.buffer,i.byteOffset,e*12);let n=2166136261;for(let s=0;s<t.length;s+=4){(s&65535)===0&&(yield);for(let r=0;r<3;r++)n=Math.imul(n^t[s+r],16777619)}return n>>>0}function*Qy(i,e,t,n,s){if(!i||i[3]!==e)return 0;const r=new Uint8Array(e);for(let c=0;c<e;c++){(c&8191)===0&&(yield);const u=i[si+c];if(u>=e||r[u])return 0;r[u]=1}s.set(i.subarray(si,si+e));let a=e,o=0;const l=new Uint32Array(64);for(let c=i[4]-1;c>=0;c--){(c&2047)===0&&(yield);const u=i[si+e+c],h=c*8;if(u>5||u>a||!u&&o<2||u&&o===l.length)return 0;const d=(c+1)*8,f=u?0:l[--o]*8;t[h+3]=u?a-u+1:0,t[h+7]=u||l[o-1];for(let m=0;m<3;m++){if(!u){t[h+m]=Math.min(t[d+m],t[f+m]),t[h+4+m]=Math.max(t[d+4+m],t[f+4+m]);continue}let v=1/0,b=-1/0;for(let p=a-u;p<a;p++){const S=s[p]*12+m;v=Math.min(v,n[S],n[S+4],n[S+8]),b=Math.max(b,n[S],n[S+4],n[S+8])}t[h+m]=v-5e-5,t[h+4+m]=b+5e-5}u&&(l[o++]=c+1),a-=u}return o===1&&!a?i[4]:0}function*eM(i,e,t,n,s){const{raw:r,order:a,kernel:o,base:l,bounds:c}=i;for(let x=0;x<e;x++)a[x]=x;const u=new Float32Array(Math.max(1,Math.ceil(5*e/tr))*tr*4),h=Jy(i),d=[0,0,0],f=[0,0,0];let m=0;function*v(x,g,_){const y=m++*8;u[y+3]=0,(m&511)===0&&(yield);let w=0,M=0,T=-1;for(let P=0;P<3;P++){c[0]=c[2]=1/0,c[1]=c[3]=-1/0;for(let L=x;L<g;L+=ys)L>x&&(yield),o.bounds(l,L,Math.min(g,L+ys),P);u[y+P]=c[0]-5e-5,u[y+P+4]=c[1]+5e-5;const C=c[2],N=c[3];d[P]=C,f[P]=N-C,N-C>T&&(T=N-C,w=P,M=(C+N)*.5)}if(g-x<=5){u[y+3]=x+1,u[y+7]=g-x;return}if(_<26&&g-x>=16){let P=1/0;for(let C=0;C<3;C++){if(f[C]<1e-5)continue;const N=ji/f[C],L=yield*h(x,g,C,d[C],N);for(let D=0;D<L.length;D++)L[D]>=P||(P=L[D],w=C,M=d[C]+(D+1)/N)}}let A=x;if(_<28&&T>0)for(let P=x;P<g;P+=ys)P>x&&(yield),A=o.partition(l,P,Math.min(g,P+ys),w,M,A);(A-x<2||g-A<2)&&(A=x+g>>>1),yield*v(x,A,_+1),yield*v(A,g,_+1),u[y+7]=m}const b=yield*$y(r,t);t&&(s==null?void 0:s[2])===b&&(m=yield*Qy(s,t,u,r,a));const p=m>0;if(t&&!p){for(let x=0;x<t;x++)a[x]=x;yield*v(0,t,0),s=new Uint32Array(si+t+m),s.set([Df,n,b,t,m]),s.set(a.subarray(0,t),si);for(let x=0;x<m;x++)(x&8191)===0&&(yield),s[si+t+x]=u[x*8+3]?u[x*8+7]:0}e>t&&(yield*v(t,e,0));for(let x=0;x<e;x++){(x&2047)===0&&(yield);const g=a[x]*12,_=m*8+x*12;for(let y=0;y<12;y++)u[_+y]=r[g+y];for(let y=0;y<3;y++)u[_+4+y]-=u[_+y],u[_+8+y]-=u[_+y]}const S=Math.max(1,Math.ceil((m*2+e*3)/tr));return{data:u.subarray(0,tr*S*4),width:tr,height:S,nodes:m,triangles:e,wasm:i.wasm,plan:t?s.buffer:null,reused:p}}function ra(i){return i<=Di?0:Math.min(.05,.006*i/Di)}function*zh(i,e,t,n){const s=Oh(i.fixed,!0),r=Oh(i.furniture,!1),a=s.total+r.total,o=jy(Math.min(a,Di)),{raw:l}=o,c=Zy(t),u=(c==null?void 0:c[1])??Math.min(Di*20,r.total),h=yield*Bh(s.ordered,ra(s.total+u),l,e),d=yield*Bh(r.ordered,ra(a),l.subarray(h*12),e),f=yield*eM(o,h+d,h,u,c);return c&&!f.reused&&ra(s.total+u)!==ra(a)?null:f}async function tM(i,e,t,n){return await Gh(zh(i,t,n),e)??Gh(zh(i,t),e)}async function Gh(i,e){var l;const t=(l=globalThis.scheduler)!=null&&l.yield?null:new MessageChannel;let n=!1,s,r;function a(){r==null||r(),r=void 0}function o(){n=!1,a()}t&&(t.port1.onmessage=o),e.addEventListener("abort",a);try{for(;;){e.throwIfAborted();const c=performance.now()+(n?8:5);do{const u=i.next();if(u.done)return u.value}while(performance.now()<c);await new Promise(u=>{var h;r=u,s=(h=globalThis.requestAnimationFrame)==null?void 0:h.call(globalThis,a),!n&&(n=!0,t?t.port2.postMessage(null):globalThis.scheduler.yield().then(o,o))}),s!==void 0&&cancelAnimationFrame(s)}}finally{e.removeEventListener("abort",a),t==null||t.port1.close(),t==null||t.port2.close()}}function Vh(i){let e=4194304;const t=new TransformStream({transform(n,s){if(e-=n.byteLength,e<0)throw Error("Oversized lighting plan");s.enqueue(n)}});return new Response(i.pipeThrough(t)).arrayBuffer()}async function nM({files:i,root:e,snapshot:t}){var s;const n=t&&(i==null?void 0:i.find(r=>r.startsWith("trace-")));if(!n||!((s=globalThis.crypto)!=null&&s.subtle))return null;try{const r=await fetch(e+n,{priority:"low",signal:AbortSignal.timeout(5e3)});if(!r.ok)return null;let a=await Vh(r.body);const o=new Uint8Array(a);o[0]===31&&o[1]===139&&(a=await Vh(new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"))));const l=new Uint8Array(await crypto.subtle.digest("SHA-256",a)),c=Array.from(l,u=>u.toString(16).padStart(2,"0")).join("");return n==="trace-"+c+".bin.gz"?a:null}catch{return null}}const or=.05,Tr=4.6,Lf=2.4,fr=new oi(1,1,Yi);fr.compareFunction=Ar;fr.needsUpdate=!0;const iM=`
  uniform highp sampler2DShadow fixtureDepth;
  uniform float fixtureTile[NUM_POINT_LIGHTS];

  float fixtureVisibility(float tile, vec3 toLight, vec3 face) {
    #ifdef STUDIO_BACKLIGHT
      if (dot(toLight, face) < 0.) face = -face;
    #endif
    vec3 delta = (toLight - .014 * face) * mat3(viewMatrix);
    if (delta.y < ${or}) return 1.;
    vec2 p = delta.xz * vec2(-1., 1.) / (${Lf} * delta.y);
    float edge = max(abs(p.x), abs(p.y));
    if (edge >= .98) return 1.;
    vec2 texel = 1. / vec2(textureSize(fixtureDepth, 0));
    vec2 uv = .5 + .5 * p;
    uv.x = (tile - 1. + uv.x) * texel.x / texel.y;
    float z = ${Tr/(Tr-or)} * (1. - ${or} / max(${or}, delta.y - .009));
    float lit = texture(fixtureDepth, vec3(uv, z));
    return mix(lit, 1., smoothstep(.8, .98, edge));
  }
`;function sM(i,e,t,n){const s=t?384:512,r=new Array(t?2:3),a=new Float32Array(n),o={value:fr};let l=[],c,u=!1;const h=new Xt(2*Math.atan(Lf)*180/Math.PI,1,or,Tr);h.rotation.x=-Math.PI/2,h.layers.enableAll();const d=new zd({side:tn,colorWrite:!1}),f=new ks,m=new qe,v=new Gt;function b(x){l=x;for(let g=0;g<a.length;g++)a[g]=l[g]?r.indexOf(l[g])+1:0}function p(){r.fill(null),a.fill(0),o.value=fr}function S(){var P;const x=l.slice(0,r.length);if(u||x.every(C=>r.includes(C)))return;const g=i.getRenderTarget(),{background:_,overrideMaterial:y}=e,{autoClear:w}=i,M=i.shadowMap.needsUpdate,T=[],A=[];try{if(!c){const C=s*r.length,N=new oi(C,s,Yi);N.compareFunction=Ar,N.minFilter=N.magFilter=Tt,c=new Lt(C,s,{depthTexture:N}),c.scissorTest=!0}i.autoClear=!0,i.shadowMap.needsUpdate=!1,e.background=null,e.overrideMaterial=d,e.traverseVisible(C=>{!C.isMesh&&!C.isLine&&!C.isPoints||(!C.castShadow||/^(Warm luminaire lens|Bathroom diffuse LED)$/.test(C.material.name)?(T.push(C),C.visible=!1):!C.children.length&&!C.isInstancedMesh&&A.push(C))});for(const C of x){if(r.includes(C))continue;const N=r.findIndex(L=>!x.includes(L));c.viewport.set(N*s,0,s,s),c.scissor.copy(c.viewport),h.position.copy(C.center),h.updateMatrixWorld(),f.setFromProjectionMatrix(m.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse));for(const L of A)L.geometry.boundingBox||L.geometry.computeBoundingBox(),v.copy(L.geometry.boundingBox).applyMatrix4(L.matrixWorld),L.visible=v.distanceToPoint(h.position)<=Tr&&f.intersectsBox(v);i.setRenderTarget(c),i.render(e,h),r[N]=C}o.value=c.depthTexture,b(l)}catch(C){u=!((P=i.getContext)!=null&&P.call(i).isContextLost()),p(),o.value=fr,c==null||c.dispose(),console.warn("Using unshadowed fixtures",C)}finally{for(const C of T)C.visible=!0;for(const C of A)C.visible=!0;e.overrideMaterial=y,e.background=_,i.autoClear=w,i.shadowMap.needsUpdate=M,i.setRenderTarget(g)}}return{select:b,capture:S,invalidate:p,uniforms:{fixtureTile:{value:a},fixtureDepth:o}}}function rM(i,e){const t=i.map(({floor:s,position:r})=>({floor:s,center:new F().fromArray(r),bounds:new Gt})),n=new F;return e.traverse(s=>{var l;if(!s.isMesh||s.material.name!=="Warm luminaire lens")return;const r=s.userData.floorId??((l=s.parent)==null?void 0:l.userData.floorId),a=t.filter(c=>c.floor===r);if(!a.length)return;s.updateWorldMatrix(!0,!1);const{position:o}=s.geometry.attributes;for(let c=0;c<o.count;c++){n.fromBufferAttribute(o,c).applyMatrix4(s.matrixWorld);let u,h=.55**2;for(const d of a){const f=n.distanceToSquared(d.center);f<h&&(h=f,u=d)}u&&(u.bounds.expandByPoint(n),u.material=s.material)}}),t.map(({floor:s,center:r,bounds:a,material:o})=>{const{x:l,y:c,z:u}=a.getSize(new F),h=Math.min(l,u)>.01,d=Math.max(l,u),f=h&&c>.6*d,m=f?0:h&&d>.18?.75:1,v=new F(h?l/2:.06,0,0),b=new F(0,0,h?u/2:.06);f||(r.y=h?a.min.y-.008:r.y-.013);const p=o==null?void 0:o.emissive,S=p&&Math.max(p.r,p.g,p.b),x=S?p.clone().multiplyScalar(1/S).getHex():16762519,_=(S?bt.clamp(Math.sqrt(S*o.emissiveIntensity/3),.8,1.25):1)*(f?.8:h&&m===1?1.2:1);return{floor:s,center:r,inlet:r,area:1.4*_,u:v,v:b,beam:m,tint:x,strength:_}})}function aM(i,e,t){t&&Object.assign(i.uniforms,t.uniforms),i.uniforms.fixtureBeam={value:e};const n="getPointLightInfo( pointLight, geometryPosition, directLight );",s=et.lights_fragment_begin.replace(n,`${n}
    directLight.color *= mix(1., max(0., dot(directLight.direction, viewMatrix[1].xyz)), fixtureBeam[ i ]);
    ${t?`if (fixtureTile[ i ] > 0. && directLight.visible)
      directLight.color *= fixtureVisibility(fixtureTile[ i ], pointLight.position - geometryPosition, geometryNormal);`:""}
    #ifdef STUDIO_BACKLIGHT
      reflectedLight.directDiffuse += diffuseColor.rgb *
        backScatter(geometryNormal, directLight.direction, min(directLight.color, vec3(5.)));
    #endif`).replace("#pragma unroll_loop_end",`#pragma unroll_loop_end
    #if defined(STUDIO_WINDOW_FIELD) && !defined(STUDIO_BACKLIGHT)
      // Diffuse from the point proxies is already in the area-light estimate.
      // Keep specular, the shadowed sun and direct backlighting independent.
      if (studioStill && openingShade > 0.) reflectedLight.directDiffuse *= mix(.12, .74, studioNight);
    #endif`);i.fragmentShader=`#if NUM_POINT_LIGHTS > 0
    uniform float fixtureBeam[NUM_POINT_LIGHTS];
    ${t?iM:""}
    #endif
`+i.fragmentShader.replace("#include <lights_fragment_begin>",s)}function oM(i){var f;const e=i==null?void 0:i.geometry,t=(f=e==null?void 0:e.attributes)==null?void 0:f.position;if(!t)return;const n=e.index,s=new Gt,r=new sn,a=new sn;let o=0;i.updateWorldMatrix(!0,!1);for(let m=0;m+2<(n??t).count;m+=3){const v=p=>n?n.getX(m+p):m+p;r.setFromAttributeAndIndices(t,v(0),v(1),v(2));for(const p of[r.a,r.b,r.c])s.expandByPoint(p.applyMatrix4(i.matrixWorld));const b=r.getArea();b>o&&(o=b,a.copy(r))}if(!o)return;const{a:l,b:c,c:u}=a,[h,d]=[l.clone().sub(c),c.clone().sub(u),u.clone().sub(l)].sort((m,v)=>m.lengthSq()-v.lengthSq());return{center:s.getCenter(new F),u:h.multiplyScalar(.5),v:d.multiplyScalar(.5)}}function cM(i,e,t){var h;const s=new Float32Array(512),r=new F(0,0,-2.5).applyMatrix4(e.matrixWorld),a=[];for(const d of i){if(!d)continue;const f=t?d:oM(d.mesh);if(!((h=f==null?void 0:f.center)!=null&&h.isVector3))continue;const{center:m,u:v=new F(.06,0,0),v:b=new F(0,0,.06)}=f,p=new F().crossVectors(v,b),S=4*p.length();if(S<1e-5||!Number.isFinite(Math.fround(S)))continue;const x=r.clone().sub(m),g=x.lengthSq(),_=f.beam??1,y=t?1-_*(1-Math.max(0,-x.normalize().y)):Math.abs(p.normalize().dot(x.normalize())),w=t?2.6*(f.strength??1):S,M=w*(.25+.75*y)/(1+S+g);M>0&&Number.isFinite(Math.fround(g))&&a.push({center:m,u:v,v:b,power:w,weight:M,beam:_,tint:f.tint})}const o=a.sort((d,f)=>f.weight-d.weight).slice(0,32);let l=0;for(const d of o)d.weight=Math.max(d.weight,o[0].weight*.001),l+=d.weight;let c=0,u=0;for(const[d,f]of o.entries()){const m=d*16;c+=f.weight;const v=Math.fround(c/l);f.center.toArray(s,m),f.u.toArray(s,m+4),f.v.toArray(s,m+8),s[m+3]=v,s[m+7]=f.power,s[m+11]=1/(v-u),t&&(new De(f.tint??16762519).toArray(s,m+12),s[m+15]=f.beam),u=v}return s}class lM extends bn{constructor(e){super(),this.sources=[],this.renderOrder=1e3,this.ink=new De,this.wire={value:!1},this.overlay=new At({uniforms:{wire:this.wire,ink:{value:this.ink}},transparent:!0,depthWrite:!1,side:tn,forceSinglePass:!0,polygonOffset:!0,polygonOffsetUnits:-1,vertexShader:`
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
        }`,...e&&{defines:{MASK:1},blending:Ia,blendSrc:wi,blendDst:xa,blendSrcAlpha:xa,blendDstAlpha:wi}})}setMeshes(e,t=!1,n=!1){if(this.wire.value=t,this.ink.setHex(n?16751426:3797710).convertLinearToSRGB(),!(e.length===this.sources.length&&e.every((s,r)=>s===this.sources[r]))){this.clear(),this.sources=e;for(const s of e){const r=new xt(s.geometry,this.overlay);r.matrixWorld=s.matrixWorld,r.matrixWorldAutoUpdate=!1,r.layers=s.layers,r.renderOrder=this.renderOrder,this.add(r)}}}show(e){if(this.visible=e&&this.sources.length>0,!!this.visible)for(const[t,n]of this.sources.entries()){let s=!0;for(let r=n;r;r=r.parent)if(!r.visible){s=!1;break}this.children[t].visible=s}}}const Vc=`
  uniform vec3 ink;
  uniform float stroke;
  float maskAt(vec2 offset) {
    vec2 uv = vUv + offset;
    #ifdef STUDIO_VIEWPORT
      uv = rasterUV(uv);
    #endif
    return 1. - smoothstep(.36, .96, texture2D(colorMap, uv).a);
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
`,If=`
  // The magnitude is eye depth. Its otherwise unused sign stores the
  // block's sampling decision for one complete eight-iteration cycle.
  vec4 lightAt(highp sampler2D lighting, ivec2 pixel) {
    vec4 s = texelFetch(lighting, pixel, 0);
    return vec4(s.rgb, abs(s.a));
  }

  float localNoise(highp sampler2D lighting, ivec2 pixel) {
    ivec2 dims = textureSize(lighting, 0);
    ivec2 p = min(pixel / 8 * 8 + 3, dims - 1);
    vec4 center = lightAt(lighting, p);
    float y = dot(center.rgb, vec3(.2126, .7152, .0722));
    float error = 0.;
    for (int i=0; i<4; i++) {
      ivec2 q = p + (i == 0 ? ivec2(1,0) : i == 1 ? ivec2(-1,0) : i == 2 ? ivec2(0,1) : ivec2(0,-1));
      vec4 s = lightAt(lighting, clamp(q, ivec2(0), dims-1));
      if (abs(s.a - center.a) < .02 + .025 * center.a)
        error += abs(y - dot(s.rgb, vec3(.2126, .7152, .0722)));
    }
    return smoothstep(.12, .42, .25 * error / (.15 + y));
  }
`,uM=`
  varying vec2 vUv;
  uniform highp sampler2D tree, sceneDepth, history;
  uniform mat4 cameraWorld, inverseProjection;
  uniform int nodeCount, iteration;
  uniform vec3 sunDir, sunlight, environment;
  uniform bool evening, photo;
  uniform vec4 emitters[128];
  ${If}

  // A scrambled low-discrepancy sequence for direction, light and emitter position.
  uint seed;
  // Independent rotations keep successive bounces from always sampling
  // directions at a fixed angle to one another.
  float rotation;
  float noise(float stride) {
    seed = seed * 747796405u + 2891336453u;
    uint h = ((seed >> ((seed >> 28u) + 4u)) ^ seed) * 277803737u;
    stride = fract(stride * rotation);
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
        vec3 e = fetchNode(index + 1).xyz, f = fetchNode(index + 2).xyz;
        vec3 h = cross(ray, f), s = origin - v;
        float det = dot(e, h);
        if (abs(det) < 1e-10) continue;
        // Evaluate the barycentric and distance tests together. Keep the
        // same edge inclusions, nearest-hit tie break and triangle order.
        float u = dot(s, h) / det;
        vec3 k = cross(s, e);
        float w = dot(ray, k) / det;
        float t = dot(f, k) / det;
        if (u < 0. || u > 1. || w < 0. || u + w > 1. || t <= .0005 || t >= distanceLeft) continue;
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
    vec3 color = evening ? lamp.rgb : environment;
    if (!evening) {
      // A pane sees brighter sky above the horizon and a broad, warm
      // lobe around the sun. The direct solar disc uses the shadow map.
      float sky = smoothstep(-.35, .55, d.y);
      float haze = pow(max(0., dot(d, sunDir)), 8.);
      color = mix(vec3(.65,.55,.44), environment * 1.42, sky)
        + 2.1 * haze * vec3(1.,.84,.63);
    }
    return color * min(2.5, irradiance);
  }

  vec3 diffuseRay(vec3 n) {
    float phi = 6.2831853 * noise(.75487767);
    float y = 2. * noise(.56984029) - 1.;
    vec2 ring = vec2(cos(phi), sin(phi)) * sqrt(max(0., 1. - y*y));
    // Normal plus uniform unit vector gives cosine-weighted diffuse sampling.
    return normalize(n + vec3(ring, y));
  }

  vec3 path(vec3 p, vec3 n, float chance) {
    rotation = 1.;
    vec3 direct = areaLight(p, n);
    vec3 bounce = vec3(0.), throughput = vec3(1.);
    float open = 1.;
    // Both views estimate the same four-bounce lighting. While walking,
    // sample the expensive tail less often and weight surviving paths
    // by the inverse probability. Nearby pixels take the same branch.
    vec2 block = floor(gl_FragCoord.xy / 8.);
    float tail = fract(dot(block, vec2(.75487767, .56984029)) + float(iteration) * .375);
    for (int depth = 0; depth < 4; depth++) {
      if (!photo && depth >= 2) {
        if (tail >= (depth == 2 ? chance : .5 * chance)) break;
        throughput *= depth == 2 ? 1. / chance : 2.;
      }
      rotation = depth == 0 ? 2.64575131 : depth == 1 ? 3.31662479 : depth == 2 ? 3.60555128 : 4.12310563;
      vec3 dir = diffuseRay(n);
      float distanceLeft = 24.;
      int index = castRay(p, dir, distanceLeft, false);
      if (depth == 0) open = 1. - exp(-distanceLeft * .68);
      if (index < 0) {
        vec3 sky = evening ? vec3(.05,.08,.16) : environment * mix(.28, .95, smoothstep(-.4, .5, dir.y));
        bounce += throughput * sky;
        break;
      }
      vec4 a = fetchNode(index), b = fetchNode(index + 1), c = fetchNode(index + 2);
      throughput *= clamp(vec3(a.w, b.w, c.w), 0., .95);
      if (all(equal(throughput, vec3(0.)))) break;
      n = normalize(cross(b.xyz, c.xyz));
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
    return vec3(.025 + (evening ? .78 : .32) * open) + (evening ? 1.55 : 2.05) * bounce
      + (evening ? 1.75 : 15.) * direct;
  }

  // Keep the original depth for the sky test alongside the view position.
  vec4 positionAt(ivec2 px, ivec2 dims) {
    px = clamp(px, ivec2(0), dims - 1);
    vec2 uv = (vec2(px) + .5) / vec2(dims);
    float z = texelFetch(sceneDepth, px, 0).r;
    vec4 v = inverseProjection * vec4(uv*2.-1., z*2.-1., 1.);
    return vec4(v.xyz / v.w, z);
  }
  vec3 derivativeAt(ivec2 px, ivec2 dims, vec3 p, ivec2 axis) {
    vec3 forward = positionAt(px + axis, dims).xyz - p;
    vec3 backward = p - positionAt(px - axis, dims).xyz;
    if (dot(forward, forward) == 0.) return backward;
    if (dot(backward, backward) == 0.) return forward;
    return abs(forward.z) < abs(backward.z) ? forward : backward;
  }
  void main() {
    ivec2 dims = textureSize(sceneDepth, 0);
    ivec2 px = ivec2(vUv * vec2(dims));
    vec4 center = positionAt(px, dims);
    vec3 p = center.xyz;
    vec3 ratio = vec3(1.);
    ivec2 cell = ivec2(gl_FragCoord.xy);
    vec4 previous = iteration > 0 ? texelFetch(history, cell, 0) : vec4(0.);
    // Keep the same probability for all eight strata. Extra work goes to
    // noisy blocks only. Photo always takes the full four-bounce path.
    bool extra = false;
    if (!photo && iteration >= 8)
      extra = iteration % 8 == 0 ? localNoise(history, cell) > .5 : previous.a < 0.;
    if (center.w < 1.) {
      seed = uint(px.x) + uint(px.y) * 65537u;
      vec3 dx = derivativeAt(px, dims, p, ivec2(1,0));
      vec3 dy = derivativeAt(px, dims, p, ivec2(0,1));
      vec3 n = normalize(mat3(cameraWorld) * cross(dx, dy));
      vec3 start = (cameraWorld * vec4(p, 1.)).xyz + n * .004;
      ratio = path(start, n, extra ? .5 : .25);
      if (any(isnan(ratio)) || any(isinf(ratio))) ratio = vec3(1.);
    }
    if (iteration > 0) {
      ratio = mix(previous.rgb, ratio, 1. / float(iteration + 1));
    }
    gl_FragColor = vec4(ratio, extra ? p.z : -p.z);
  }`,hM=`
  varying vec2 vUv;
  uniform highp sampler2D frame, sceneDepth, lightMap, raster;
  uniform mat4 inverseProjection;
  uniform float blend;
  uniform highp sampler2D previousView;
  uniform mat4 previousClip;
  uniform bool reproject;
  uniform bool daylight, photo;
  uniform vec4 region;
  #define colorMap frame
  ${Vc}
  #undef colorMap
  ${If}
  // Project the current world point into the last settled view. Its
  // low-resolution map stores positive eye depth in alpha. Keep the new
  // raster on disocclusions, silhouettes, sky and out-of-frame pixels.
  vec3 previousLight(vec3 view, out float confidence) {
    confidence = 0.;
    vec4 clip = previousClip * vec4(view, 1.);
    if (clip.w <= 0. || any(greaterThanEqual(abs(clip.xyz), vec3(clip.w)))) return vec3(1.);
    ivec2 dims = textureSize(lightMap, 0);
    vec2 at = (.5 + .5 * clip.xy / clip.w) * vec2(dims);
    ivec2 pixel = ivec2(at);
    float tolerance = .012 + .009 * clip.w;
    if (abs(lightAt(lightMap, pixel).w - clip.w) > tolerance) return vec3(1.);
    vec3 sum = vec3(0.);
    float weight = 0.;
    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        ivec2 q = clamp(pixel + ivec2(x,y), ivec2(0), dims - 1);
        vec4 s = lightAt(lightMap, q);
        vec2 delta = vec2(q) + .5 - at;
        float w = max(0., 1. - abs(s.w - clip.w) / tolerance) / (1. + dot(delta,delta));
        sum += w * s.rgb;
        weight += w;
      }
    }
    confidence = .9 * smoothstep(.9, 2.8, weight);
    vec3 value = clamp(sum / max(.001, weight), .12, 4.5);
    return daylight ? .03 + mix(vec3(luminance(value)), value, .7) : value;
  }
  vec3 reconstruction(float z, vec2 imageUV, vec2 slope) {
    ivec2 dims = textureSize(lightMap, 0);
    vec2 uv = imageUV * vec2(dims);
    vec3 sum = vec3(.03);
    float weight = .03;
    // Smooth the noisier Walk estimate over more of the same surface.
    // Photo has enough paths to keep a tighter lighting footprint.
    const int radius = 3;
    float falloff = photo ? .15 : .10;
    if (!photo && blend < 1.) falloff -= .055 * localNoise(lightMap, ivec2(uv)) * (1. - blend);
    for (int j = -radius; j <= radius; j++) {
      for (int i = -radius; i <= radius; i++) {
        ivec2 px = clamp(ivec2(uv) + ivec2(i,j), ivec2(0), dims - 1);
        vec4 s = lightAt(lightMap, px);
        vec2 d = uv - vec2(px) - .5;
        float dz = s.a - z - dot(slope, d) * z * s.a;
        float w = exp(-falloff * dot(d,d) - abs(dz) / (.018 + .016*z));
        weight += w;
        sum += s.rgb * w;
      }
    }
    vec3 value = clamp(sum / weight, .12, 4.5);
    return daylight ? .03 + mix(vec3(luminance(value)), value, .7) : value;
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
    vec4 view = inverseProjection * vec4(vUv * 2. - 1., depth * 2. - 1., 1.);
    float z = -view.z / view.w;
    // Inverse depth is linear on a projected plane. Denoise along sloped
    // floors and ceilings without merging light across a silhouette.
    vec2 slope = vec2(0.);
    {
      vec2 scale = vec2(textureSize(frame, 0)) / (region.zw * vec2(textureSize(lightMap, 0)));
      vec2 grad = vec2(dFdx(1. / z), dFdy(1. / z)) * scale;
      if (length(grad) * z < .12) slope = grad;
    }
    float confidence = 0.;
    if (depth < 1. && energy.a > 0.) {
      float diffuse = clamp(energy.a / max(luminance(energy.rgb), 1e-5), 0., 1.);
      vec3 light;
      if (reproject) light = previousLight(view.xyz / view.w, confidence);
      else light = reconstruction(z, imageUV, slope);
      hdr.rgb += hdr.rgb * diffuse * (light - 1.);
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
    if (!photo && stroke > 0.) gl_FragColor.rgb = highlight(gl_FragColor.rgb, hdr.a);
    if (reproject || blend < 1.)
      gl_FragColor.rgb = mix(texture2D(previousView, vUv).rgb, gl_FragColor.rgb, reproject ? confidence : blend);
  }`;class ln extends Error{}function dM(i){const e=new ui(-1,1,1,-1,0,2),t=new $i(2,2),n=(P,C)=>new xt(t,new At({depthTest:!1,depthWrite:!1,toneMapped:C,vertexShader:Ps.vertexShader,fragmentShader:P})),s=n(uM,!1),r=n(hM,!0),a=[0,1].map(()=>new Lt(0,0,{type:Yt,depthBuffer:!1,minFilter:wt,magFilter:wt})),o=i.getContext(),l=new ct(0,0,1,1);let c,u,h;const d=new qe;function f(P,C){const{eye:N,floor:L,lighting:D,sunPosition:k}=P;h={floor:L,lighting:D,sunPosition:k,position:N.position.clone(),rotation:N.quaternion.clone(),map:a[(C-1)%2].texture},d.copy(c.inverse).invert().multiply(N.matrixWorldInverse)}function m(P){const C=h;h=null;const{eye:N,floor:L,lighting:D,sunPosition:k}=P;if(!C||!u||C.floor!==L||C.lighting!==D||C.sunPosition!==k||N.position.distanceToSquared(C.position)>2.25||N.quaternion.angleTo(C.rotation)>Math.PI/3)return;const z=r.material.uniforms;d.multiply(N.matrixWorld),z.lightMap.value=C.map,z.reproject.value=!0;try{i.render(r,e),i.copyFramebufferToTexture(u),o.getError()!==o.NO_ERROR&&v()}finally{z.reproject.value=!1,z.lightMap.value=null}}function v(){if(!u)return;const P=r.material.uniforms.previousView;P&&(P.value=null),u.dispose(),u=null}function b(P){const{width:C,height:N}=P.frame().base.image;u=new wm(C,N),P.snapshot(u),o.getError()!==o.NO_ERROR&&v()}function p(P){try{i.setRenderTarget(P);const C=o.checkFramebufferStatus(o.FRAMEBUFFER),N=o.getError();if(N===o.OUT_OF_MEMORY)throw new ln("The GPU ran out of memory creating the lighting map.");if(C===o.FRAMEBUFFER_UNSUPPORTED)throw new ln("The GPU doesn’t support the HDR lighting map.");return C===o.FRAMEBUFFER_COMPLETE&&N===o.NO_ERROR}finally{i.setRenderTarget(null)}}function S(P){try{P.prepare(),i.compile(s,e)}finally{i.setRenderTarget(null)}i.compile(r,e),o.flush()}function x(){const P=[s,r].map(C=>i.properties.get(C.material).currentProgram);if(P.some(C=>!C))throw new ln("The browser lost a path tracing shader.");if(!P.every(C=>C.isReady()))return!1;if(!P.every(C=>o.getProgramParameter(C.program,o.LINK_STATUS)))throw new ln("The GPU couldn’t compile the path tracing shader.");return!0}function g(P,C,N,L){const{eye:D,light:k,lighting:z="day"}=P;c=P.shade.frame();const{base:X,depth:U,inverse:q,raster:O,stroke:Z,ink:te}=c,{width:me,height:oe}=X.image,ue=Math.min(1,Math.sqrt(L/(me*oe))),H=Math.max(1,Math.round(me*ue)),j=Math.max(1,Math.round(oe*ue));if(H!==a[0].width||j!==a[0].height){h=null;for(const ve of a)ve.setSize(H,j);for(const ve of a)if(!p(ve)&&(ve.dispose(),o.isContextLost()||!p(ve)))throw new ln(`The GPU couldn’t attach the ${H} × ${j} lighting map.`)}const ae=z==="evening",de=k.sun,ce={sceneDepth:{value:U},inverseProjection:{value:q}};Object.assign(s.material.uniforms,{...ce,cameraWorld:{value:D.matrixWorld},tree:{value:C},nodeCount:{value:N},iteration:{value:0},history:{value:null},sunDir:{value:de.position.clone().sub(de.target.position).normalize()},sunlight:{value:de.color.clone().multiplyScalar(de.intensity/Math.PI)},emitters:{value:cM(k.sources,D,ae)},environment:{value:new De(ae?16764063:z==="late"?16767661:15069951)},evening:{value:ae},photo:{value:!1}}),Object.assign(r.material.uniforms,{...ce,daylight:{value:z==="day"&&P.floor!=="exterior"},frame:{value:X},raster:{value:O},stroke:{value:Z},ink:{value:te},photo:{value:!1},region:{value:l},lightMap:{value:null},previousView:{value:u??null},previousClip:{value:d},reproject:{value:!1},blend:{value:1}}),m(P)}function _(P,C,N,L){h=null,s.material.uniforms.photo.value=C,s.material.uniforms.iteration.value=P,s.material.uniforms.history.value=a[1-P%2].texture;const D=a[P%2];if(D.scissorTest=L>1,D.scissorTest){const z=Math.floor(N*D.height/L);D.scissor.set(0,z,D.width,Math.floor((N+1)*D.height/L)-z)}i.setRenderTarget(D);const k=i.autoClear;try{i.autoClear=!1,i.render(s,e)}finally{i.autoClear=k,i.setRenderTarget(null)}}let y;const w=new ct;function M(P){y||(y=n(`
        uniform highp sampler2D resultMap;
        uniform int row;
        void main() {
          ivec2 center = ivec2(textureSize(resultMap, 0).x / 2, row);
          vec4 sampleValue = texelFetch(resultMap, center, 0);
          // Alpha stores signed camera depth. An unwritten pixel is zero.
          if (sampleValue.a == 0. || any(isnan(sampleValue)) || any(isinf(sampleValue))) discard;
          gl_FragColor = vec4(1.);
        }`,!1),y.material.colorWrite=!1,y.material.uniforms.resultMap={value:null},y.material.uniforms.row={value:0});const C=o.createQuery();if(!C)return null;const N=a[P%2];y.material.uniforms.resultMap.value=N.texture,y.material.uniforms.row.value=N.scissorTest?N.scissor.y+Math.floor(N.scissor.w/2):Math.floor(N.height/2);const L=a[1-P%2],D=i.autoClear,k=L.scissorTest;w.copy(L.scissor);try{L.scissor.set(0,0,1,1),L.scissorTest=!0,i.autoClear=!1,i.setRenderTarget(L),o.beginQuery(o.ANY_SAMPLES_PASSED,C);try{i.render(y,e)}finally{o.endQuery(o.ANY_SAMPLES_PASSED)}return C}catch(z){throw o.deleteQuery(C),z}finally{i.autoClear=D,L.scissorTest=k,L.scissor.copy(w),i.setRenderTarget(null)}}function T(P,C,N,L,D=1){const k=r.material.uniforms;if(!C&&!u&&D<1)return;if(D===1&&v(),k.photo.value=C,k.lightMap.value=a[(P-1)%2].texture,k.blend.value=D,!N)return i.render(r,e);function z(X,U){k.region.value=U,k.frame.value=X.base,k.sceneDepth.value=X.depth,k.inverseProjection.value=X.inverse,k.raster.value=X.raster,k.stroke.value=X.stroke}try{z(N,L),i.render(r,e)}finally{z(c,l)}}function A(){v();for(const P of a)P.dispose();y==null||y.material.dispose(),s.material.dispose(),r.material.dispose(),t.dispose()}return{compile:S,backdrop:b,releaseBackdrop:v,ready:x,begin:g,sample:_,querySample:M,show:T,remember:f,dispose:A,clearTree(){h=null,s.material.uniforms.tree&&(s.material.uniforms.tree.value=null)}}}function fM(i,e,t){const{renderer:n,canvas:s}=i,r=n.getContext();function a(Q){i.traceIssue=Q}if(n.capabilities.maxTextureSize<2048)return a("Path tracing needs a GPU texture size of at least 2,048 pixels.");if(!r.fenceSync&&!r.createQuery)return a("This browser can’t track GPU progress for path tracing.");if(navigator.deviceMemory<4)return a("The browser reports less than 4 GB of memory. Path tracing is off.");if(!e&&navigator.hardwareConcurrency<4)return a("Desktop path tracing needs at least four CPU cores available to the browser.");const o=r.getExtension("WEBGL_debug_renderer_info");if(o&&/swiftshader|llvmpipe|software rasterizer/i.test(r.getParameter(o.UNMASKED_RENDERER_WEBGL)))return a("The browser is using software graphics. Path tracing needs GPU acceleration.");const l=e&&navigator.hardwareConcurrency>=4,c=4500;let u=e?18e3:12e4,h=l,d,f,m,v,b,p,S,x,g,_,y,w=r.fenceSync?"wait":"query",M=0,T=0,A=0,P,C,N,L=!1,D=0,k=1,z=0,X;const U={enabled:!0,tick:ie,reset:O,invalidate:Z,setEnabled:te,presentTile:q,recover:me,capture:We,resumeWalk:Qe};s.dataset.trace="idle",i.data.snapshot&&requestAnimationFrame(()=>{U.enabled&&nM(i.data).then(Q=>{U.enabled&&!y&&(y=Q)})});function q(Q,he){if(!L)throw Error("Lighting interrupted");v.show(A,!0,Q,he)}function O(Q=!1){var he;if(x){if(Q&&!p){P=void 0;return}x.abort(),x=null,ce(),v==null||v.releaseBackdrop(),D=z=0,delete s.dataset.traceParts,C=void 0,L=!1,M=T=A=0,delete s.dataset.traceReused,s.dataset.trace="idle",s.dataset.traceSamples="0",(he=U.onProgress)==null||he.call(U,null)}}function Z(){O(),p==null||p.dispose(),p=null,v==null||v.clearTree()}function te(Q){Q!==U.enabled&&(U.enabled=Q,i.traceIssue="",Q||(Z(),y=null,v==null||v.dispose(),v=b=null),s.dataset.trace=Q?"idle":"off",i.dirty=!0)}function me(Q){var he;!U.enabled&&s.dataset.trace!=="failed"||(te(!1),w=r.fenceSync?"wait":"query",k=e&&!h?2:1,Q?(s.dataset.trace="off",i.traceIssue="Graphics restarted twice. Turn on High quality in Lighting to retry."):te(!0),(he=U.onProgress)==null||he.call(U,null))}function oe(Q){var he;te(!1),i.traceIssue=Q,s.dataset.trace="failed",(he=U.onProgress)==null||he.call(U,-1)}function ue(Q){r.isContextLost()||(console.warn("Using standard lighting",Q),oe(Q instanceof ln?Q.message:C===void 0?"The renderer couldn’t prepare the scene for path tracing.":"The GPU stopped while tracing the lighting."))}async function H(){var he;x=new AbortController,P=performance.now();const{signal:Q}=x;s.dataset.trace="preparing",(he=U.onProgress)==null||he.call(U,0);try{if(v||(v=dM(n),v.compile(i.shade)),!p){const B=await tM(i,Q,t,y);if(Q.aborted)return;if(y=B.plan,s.dataset.tracePlan=B.reused?"reused":"built",s.dataset.traceGeometry=B.wasm?"wasm":"js",!B.nodes)throw new ln("The renderer found no surfaces to trace.");if(p=new Li(B.data,B.width,B.height,rn,dn),p.needsUpdate=!0,n.initTexture(p),r.getError()!==r.NO_ERROR)throw new ln("The GPU couldn’t load the scene for path tracing.");p.image.data=null,S=B.nodes}}catch(B){Q.aborted||ue(B)}}function j(Q,he){if(d===c)return he>125&&(f=!1),A<=2&&he<=125?18e3:d;if(f&&A===2&&(f=!1,Q<=85))return 72e3;if(!e&&A===4&&Q>650)throw new ln("The first four lighting samples took too long. Path tracing paused to keep the view responsive.");return d}function ae(Q){if(!e)return;const he=Q/k;z=he<38?z+1:0,he>55?k=Math.min(4,k*2):z>=4&&(k=Math.max(1,k/2),z=0)}function de(Q){if(D||(X=performance.now(),A||(m=X),Number(s.dataset.traceParts)!==k&&(s.dataset.traceParts=String(k))),v.sample(A,Q&&A>=Math.ceil(T/8)*8,D,k),!ve())return Ce(Q);N=performance.now(),_=!1}function ce(){g&&(w==="query"?r.deleteQuery(g):r.deleteSync(g),g=null)}function ve(Q=w){return ce(),w=Q,w!=="query"&&(g=r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE,0)),!g&&!r.isContextLost()&&r.createQuery&&(w="query",g=v.querySample(A)),g?(r.flush(),!0):!1}function $e(){if(w==="query"){const he=r.getQueryParameter(g,r.QUERY_RESULT_AVAILABLE);return he===!1?r.UNSIGNALED:he&&r.getQueryParameter(g,r.QUERY_RESULT)?r.SIGNALED:null}if(w==="status")return r.getSyncParameter(g,r.SYNC_STATUS);const Q=r.clientWaitSync(g,0,0);return Q===r.ALREADY_SIGNALED||Q===r.CONDITION_SATISFIED?r.SIGNALED:Q===r.TIMEOUT_EXPIRED?r.UNSIGNALED:null}function Ce(Q){const B=lt(Q,w==="query"?"The browser couldn’t verify the lighting pixel.":"The browser couldn’t confirm that the GPU finished tracing.");return w=r.fenceSync?"wait":"query",B}function je(Q){const he=$e();if(he===r.SIGNALED)return ce(),++D===k&&(D=0,A++),!0;if(r.isContextLost())return!1;const B=performance.now()-N;if(he!==r.UNSIGNALED){const nt=r.getError();if(nt===r.OUT_OF_MEMORY)throw new ln("The GPU ran out of memory while tracing.");if(nt!==r.NO_ERROR&&nt!==r.INVALID_OPERATION&&nt!==r.INVALID_VALUE)throw new ln("The GPU reported an error while tracing.");return(w==="query"||B>=4e3||!ve(w==="wait"?"status":"query"))&&Ce(Q),_=!0,!1}if(B>=4e3){const nt=Q?"Photo":"Walk",it=d===c?"the lighting check":`lighting sample ${A+1}`;throw new ln(`${nt} waited 4 seconds for the GPU to finish ${it}.`)}return!_&&B>=500&&(ve()||Ce(Q),_=!0),!1}function Ee(Q){return e?d===72e3?Q?320:96:Q?256:64:Q?512:128}function We(){if(!x||i.dirty||i.moving||i.shadowDue||n.getPixelRatio()!==i.fullRatio)return!1;try{return g&&!je(!1)?void 0:A<8?!1:(D=0,i.selection.show(!1),v.show(A,!0),T=A,L=A>=Ee(!0),P=C=performance.now(),s.dataset.traceReused=s.dataset.traceSamples=String(A),s.dataset.trace=L?"ready":"running",!0)}catch(Q){return ue(Q),!1}}function Qe(){if(!L||!x||i.dirty||i.moving||i.shadowDue||i.selection.sources.length||r.isContextLost())return!1;try{return v.show(A,!1),delete s.dataset.traceReused,!0}catch(Q){return ue(Q),!1}}function lt(Q,he){return i.traceIssue=he+(Q?" Take another photo to retry.":" Photo can still try path tracing."),O(),s.dataset.trace="paused",Q?1:void 0}function ie(Q=!1){var B;if(L)return 1;if(!x){if(i.traceIssue&&!Q)return;i.traceIssue="",H();return}let he=0;try{if(C===void 0){P??(P=performance.now());const E=Q?12:8;if(performance.now()-P>=E*1e3)return lt(Q,`${Q?"Photo":"Walk"} waited ${E} seconds for ${p?"the GPU to compile the lighting shaders":"the scene geometry"}.`);if(!p||(b||(b=v.ready()),!b))return;if(!Q&&M<ni){M||v.backdrop(i.shade),i.light.photoSample(++M),i.shade(i.eye,i.selection,!1,M,!0,!0);return}d=Q?e?c:18e4:u,f=Q?l:h,v.begin(i,p,S,d),s.dataset.trace="running",C=performance.now()}const nt=Ee(Q),it=C-P,I=Q?e?Math.min(1e4,14e3-it):Math.min(12500,16e3-it):6500;if(g){if(!je(Q))return x?void 0:1;if(D)return de(Q);const E=performance.now(),W=E-X,K=E-C,ee=T?d:j(E-m,W);if(Q||(h=f),ee!==d){d=ee,d===72e3&&s.dataset.lastLoss&&(k=2),Q||(u=d),v.begin(i,p,S,d),A=0,s.dataset.traceSamples="0";return}ae(W);const fe=2*Math.max(W,K/(A-T));if(L=A>=nt||K>=I||A>=8&&K+fe>=I,L&&A<8)return lt(Q,"The GPU was too slow to finish eight lighting samples in time.");if(!Q&&(L||A%(A<=40?4:12)===0)){const pe=L?1:Math.min(1,A/40);v.show(A,!1,null,null,pe*pe*(3-2*pe))}if(s.dataset.traceSamples=String(A),he=L?1:Math.max(A/nt,K/I),(B=U.onProgress)==null||B.call(U,he),L)return v.remember(i,A),s.dataset.trace="ready",1}return de(Q)??he}catch(nt){ue(nt)}}return document.addEventListener("visibilitychange",()=>{!document.hidden||!x||(e?Z():O(),i.dirty=!0)}),window.addEventListener("memorypressure",()=>{U.enabled&&ue(new ln("The browser reported low memory and path tracing stopped."))}),U}function pM(i){const e=[],t=i.matrixWorld.clone().invert(),n=new qe,s=new F;return i.model.traverse(r=>{if(!r.isMesh||r.material.transparent||e.length>12)return;n.multiplyMatrices(t,r.matrixWorld);const a=r.geometry;if(a.boundingBox||a.computeBoundingBox(),a.boundingBox.clone().applyMatrix4(n).min.y>.04)return;const o=a.attributes.position;for(let l=0;l<o.count;l++){if(s.fromBufferAttribute(o,l).applyMatrix4(n),s.y>.04||s.y<-.05)continue;const c=e.find(u=>Math.abs(u.x-s.x)<.12&&Math.abs(u.z-s.z)<.12);if(c)c.left=Math.min(c.left,s.x),c.right=Math.max(c.right,s.x),c.back=Math.min(c.back,s.z),c.front=Math.max(c.front,s.z),c.x=(c.left+c.right)/2,c.z=(c.back+c.front)/2;else if(e.push({x:s.x,z:s.z,left:s.x,right:s.x,back:s.z,front:s.z}),e.length>12)break}}),e.length>12?[]:e.filter(r=>r.right-r.left<.15&&r.front-r.back<.15)}function mM(i,e,t){const n=new WeakMap,s=new At({transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),r=new qe;let a,o;function l(c,u,h,d,f,m){r.makeScale(d,1,f).setPosition(u,.002,h).premultiply(c.matrixWorld),o.setX(a.count,m),a.setMatrixAt(a.count++,r)}return(c,u)=>{const h=c.length*13;if(!a||h>a.instanceMatrix.count){a&&(i.remove(a),a.geometry.dispose(),a.dispose());const d=new $i(1,1).rotateX(-Math.PI/2),f=Math.max(128,h+64);o=new yr(new Float32Array(f),1),d.setAttribute("strength",o),a=new ll(d,s,f),a.frustumCulled=!1,i.add(a)}a.count=0;for(const d of c){if(d.parent||d.top-d.y<.12||Math.min(d.hw,d.hd)<.09)continue;const f=u.get(d.id);if(!f.model||!f.visible||!e.some(v=>Math.abs(f.position.y-v.elevation)<=.045))continue;n.has(f.model)||n.set(f.model,pM(f));const m=n.get(f.model);l(f,0,0,d.hw*2.8+.22,d.hd*2.8+.22,m.length?.24:t?.46:.38);for(const v of m){const b=v.right-v.left,p=v.front-v.back;l(f,v.x,v.z,.16+2*b,.16+2*p,t?.68:.55)}}o.needsUpdate=!0,a.instanceMatrix.needsUpdate=!0}}const Nf=/\b(lamp ?shades?|lamp\W+linen|shade\b.*\bfabric)\b/i;function gM(i){return Nf.test(i)?.28:/\b(frosted|etched|milky|opal)\b.*\b(glass|glazing|panes?)\b|\btranslucent panels?\b/i.test(i)?.55:/\b(veil|voile|sheers?|gauze)\b/i.test(i)?.52:/\b(curtains?|drapes?|drapery|roman shades?|roller shades?)\b/i.test(i)?.32:0}function bM(i,e){const t=i.userData.sourceMaterial??i.name,n=gM(t);if(!n)return;i.defines.STUDIO_BACKLIGHT="";const s=Nf.test(t),r=i.color.clone();return a=>{a.uniforms.thinAmount={get value(){return i.map===rf(i)?n:0}},a.uniforms.shadeLamp={value:s?1:0},a.uniforms.shadeNight=e,a.uniforms.shadeBase={value:r},a.fragmentShader=`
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
        }`)}}function vM(){const i=new Uint8Array(16384);let e=157;for(let n=0;n<i.length;n++)e=Math.imul(e,1664525)+1013904223>>>0,i[n]=e>>>24;const t=new Li(i,128,128,Ua);return t.wrapS=t.wrapT=xn,t.generateMipmaps=!0,t.minFilter=Gn,t.magFilter=Tt,t.needsUpdate=!0,t}function xM(){const i={weather:{value:vM()},toSun:{value:new F},dusk:{value:0},night:{value:0}},e=new At({uniforms:i,side:jt,depthWrite:!1,vertexShader:`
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
      }`}),t=new xt(new Ii(2,2,2),e);return t.userData.sky=!0,t.frustumCulled=!1,t.renderOrder=900,t.update=(n,s)=>{i.toSun.value.subVectors(n.position,n.target.position).normalize(),i.dusk.value=s==="late"?1:0,i.night.value=s==="evening"?1:0},t}const _i=48,nr=36;function Uo(i,e,t,n,s){for(const r of s){const a=t*r.z-n*r.x;if(Math.abs(a)<1e-6)continue;const o=r.a-i,l=r.b-e,c=(o*r.z-l*r.x)/a;if(c<=0||c>=1)continue;const u=(o*n-l*t)/a;if(u<=0||u>=1)continue;const h=u*r.length;if(!r.openings.some(d=>h>=d.offset&&h<=d.offset+d.width))return!1}return!0}function _M(i,e,t){let n=1;for(const s of t){if(!s.length)continue;const r=i-s.a,a=e-s.b,o=(r*s.x+a*s.z)/s.length;if(o<0||o>s.length||s.openings.some(c=>o>=c.offset&&o<=c.offset+c.width))continue;const l=Math.abs(r*s.z-a*s.x)/s.length;n*=1-.43*Math.exp(-2.35*l)}return n}function yM(i,e,t,n,s,r){let a=0,o=0,l=0,c=0;for(const{center:h,area:d,beam:f}of r){const m=h.x-t,v=h.y-n,b=h.z-s,p=m*m+v*v+b*b,S=Math.sqrt(p+.025),x=f?1-f*(1-Math.max(0,v)/S):1,g=d/(p+d)*Math.max(0,1-p/100)*x,_=g/S;a+=m*_,o+=v*_,l+=b*_,c+=g}const u=127/Math.max(1,c);i[e]=Math.round(128+a*u),i[e+1]=Math.round(128+o*u),i[e+2]=Math.round(128+l*u)}function MM(i,e,t,n,s=[],r,a){if(!n.length&&!s.length||!e.length)return;const o=Math.min(...e.map(U=>U.elevation)),l=Math.max(...e.map(U=>U.ceiling??U.elevation+2.5)),c=new F(i.x-i.width/2,o,i.z-i.depth/2),u=new F(i.width,l-o,i.depth),h=Math.min(32,Math.max(2,Math.ceil(u.y*4))),d=new F(u.x/_i,u.y/h,u.z/nr),f=e.map(({id:U,elevation:q,ceiling:O})=>{var Z;return{id:U,bottom:q,top:O??q+2.5,barriers:(((Z=t==null?void 0:t.find(te=>te.id===U))==null?void 0:Z.walls)??[]).map(({a:te,b:me,openings:oe=[]})=>({a:te[0],b:-te[1],x:me[0]-te[0],z:te[1]-me[1],length:Math.hypot(me[0]-te[0],me[1]-te[1]),openings:oe})),windows:n.filter(te=>te.floor===U),surfaces:[]}});function m(){const U=new Pd(new Uint8Array(_i*h*nr*4),_i,h,nr);return U.minFilter=U.magFilter=Tt,U.needsUpdate=!0,U}const v=x(n),b={value:v};let p;function S(U){U&&s.length&&(p??(p=x(s))),b.value=U&&p?p:v}function x(U){const q=m(),O=q.image.data,Z=_i*h;for(let te=0;te<O.length;te+=4)O[te]=O[te+1]=O[te+2]=128,O[te+3]=255;for(const{id:te,bottom:me,top:oe,barriers:ue}of f){const H=U.filter(de=>de.floor===te);if(!H.length)continue;const j=Math.max(0,Math.floor((me-c.y)/d.y)),ae=Math.min(h,Math.ceil((oe-c.y)/d.y));for(let de=0;de<nr;de++)for(let ce=0;ce<_i;ce++){const ve=c.x+(ce+.5)*d.x,$e=c.z+(de+.5)*d.z,Ce=_M(ve,$e,ue),je=H.filter(({inlet:Ee})=>{const We=Ee.x-ve,Qe=Ee.z-$e;return We*We+Qe*Qe<81&&Uo(ve,$e,We,Qe,ue)});for(let Ee=j;Ee<ae;Ee++){const We=c.y+(Ee+.5)*d.y,Qe=(de*Z+Ee*_i+ce)*4;yM(O,Qe,ve,We,$e,je);const lt=Math.max(0,We-me),ie=Math.max(0,oe-We),Q=1-.55*Math.exp(-2.4*lt)-.23*Math.exp(-3.5*ie);O[Qe+3]=Math.round(255*Ce*Q)}}}return q}const g=m(),_=new xl;_.layers.enableAll();const y=new F,w=new De,M=new Map;let T=0,A=!0,P=0;function C(){A=!0}function N(){P=r.children.length;for(const U of f)U.surfaces.length=0;r.traverse(U=>{var O,Z;if(!U.isMesh||!U.material.isMeshStandardMaterial||U.material.transparent)return;const q=U.userData.floorId?U.userData:U.parent.userData;!q.walkthroughGround&&!U.material.userData.paintId||(((O=U.geometry.index)==null?void 0:O.count)??U.geometry.attributes.position.count)>3*1024||(Z=f.find(te=>te.id===q.floorId))==null||Z.surfaces.push(U)})}function L(U){if(!r)return;const q=_.ray.direction;U&&q.subVectors(U.target.position,U.position).normalize();const O=U?U.intensity*Math.min(1,Math.max(0,-q.y*6)):0;if(!(!O&&!T)&&!(O===T&&y.equals(q)&&w.equals(U.color)&&(!A||(A=!1,P===r.children.length&&![...M].some(([Z,te])=>!Z.color.equals(te)))))&&(P!==r.children.length&&N(),A=!1,T=O,M.clear(),g.image.data.fill(0),g.needsUpdate=!0,!!O)){y.copy(q),w.copy(U.color);for(const Z of f)for(const{center:te,inlet:me,area:oe,skylight:ue}of Z.windows){const H=te.clone().sub(me);H.y=0;const j=ue?-y.y:-H.normalize().dot(y);if(j<=0)continue;_.ray.origin.copy(me);const[ae]=_.intersectObjects(Z.surfaces,!1);if(!ae)continue;const de=ae.point.addScaledVector(y,-.02);if(!Uo(me.x,me.z,de.x-me.x,de.z-me.z,Z.barriers))continue;const ce=ae.object.material;M.set(ce,ce.color.clone());const ve=ce.color.clone();ce.map&&ve.multiply(ce.mean??(ce.mean=a(ce.map)));const $e=O*j*Math.min(1,oe/2.5)*(1-ce.metalness);D(Z,de,ve.multiply(w).multiplyScalar($e*.22*255/Math.PI))}}}function D({bottom:U,top:q,barriers:O},Z,te){const me=g.image.data,oe=Math.max(0,Math.ceil((U-c.y)/d.y-.5)),ue=Math.min(h,Math.ceil((q-c.y)/d.y-.5));for(let H=0;H<nr;H++){const j=c.z+(H+.5)*d.z-Z.z;if(!(Math.abs(j)>=3))for(let ae=0;ae<_i;ae++){const de=c.x+(ae+.5)*d.x-Z.x,ce=de*de+j*j;if(!(ce>=9||!Uo(Z.x,Z.z,de,j,O)))for(let ve=oe;ve<ue;ve++){const $e=c.y+(ve+.5)*d.y-Z.y,Ce=ce+$e*$e;if(Ce>=9)continue;const je=(1-Ce/9)/(1+Ce),Ee=((H*h+ve)*_i+ae)*4;me[Ee]=Math.min(255,me[Ee]+Math.round(te.r*je)),me[Ee+1]=Math.min(255,me[Ee+1]+Math.round(te.g*je)),me[Ee+2]=Math.min(255,me[Ee+2]+Math.round(te.b*je))}}}}const k=new De,z={value:0};function X(U,q={value:!1},O={value:0}){Object.assign(U.uniforms,{openingShade:z,studioStill:q,studioNight:O,openingMap:b,reflectedMap:{value:g},openingMin:{value:c},openingSize:{value:u},openingTint:{value:k}}),U.fragmentShader=`
      uniform highp sampler3D openingMap, reflectedMap;
      uniform float openingShade;
      #define STUDIO_WINDOW_FIELD
      uniform bool studioStill;
      uniform float studioNight;
      uniform vec3 openingMin,openingSize,openingTint;
    `+U.fragmentShader.replace("#include <lights_fragment_end>",`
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
      // Filter the specular lobe over the apparent opening. Use the mapped
      // material normal so polished wood and fabric catch light differently.
      if (studioStill && openingShade > 0.) {
        // The tracer supplies irradiance. Retain a little of the high
        // frequency normal-mapped fill, but let the surface albedo and the
        // traced map determine the diffuse response even far from openings.
        // At night retain the local fixture color and shadow maps.
        vec3 carrier = mix(vec3(.63), .085 * openingTint, studioNight);
        reflectedLight.indirectDiffuse = carrier * material.diffuseContribution
          + mix(.14, .79, studioNight) * reflectedLight.indirectDiffuse;
        float strength = length(direction);
        vec3 L = mat3(viewMatrix) * direction / max(.001, strength);
        float facing = dot(normal, L);
        if (strength > .01 && facing > 0.) {
          PhysicalMaterial finish = material;
          finish.roughness = min(1., sqrt(pow2(material.roughness) + .28 * strength));
          vec3 incoming = openingTint * (4.5 * strength * facing * lightField.a * (1. - .6 * pow2(material.roughness)));
          reflectedLight.indirectSpecular += incoming * min(vec3(.32), BRDF_GGX(L, geometryViewDir, normal, finish));
          #ifdef USE_SHEEN
            sheenSpecularIndirect += incoming * BRDF_Sheen(L, geometryViewDir, normal, material.sheenColor, material.sheenRoughness);
          #endif
        }
      }
    `)}return{apply:X,tint:k,shade:z,evening:S,bounce:L,invalidate:C}}class SM extends Fa{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Ii;e.deleteAttribute("uv");const t=new Us({side:jt}),n=new Us,s=new ml(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new xt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new ll(e,n,6),o=new Et;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const l=new xt(e,vs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new xt(e,vs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const u=new xt(e,vs(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const h=new xt(e,vs(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);const d=new xt(e,vs(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const f=new xt(e,vs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function vs(i){return new Ac({color:0,emissive:16777215,emissiveIntensity:i})}class Va extends xt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const n=this,s=t.color!==void 0?new De(t.color):new De(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||Va.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new kn,h=new F,d=new F,f=new F,m=new qe,v=new F(0,0,-1),b=new ct,p=new F,S=new F,x=new ct,g=new qe,_=new Lt(r,a,{samples:c,type:Yt}),y=new At({name:l.name!==void 0?l.name:"unspecified",uniforms:Wi.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});y.uniforms.tDiffuse.value=_.texture,y.uniforms.color.value=s,y.uniforms.textureMatrix.value=g,this.material=y,this.onBeforeRender=function(w,M,T){const A=this.getReflectionCamera(T);if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(T.matrixWorld),m.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(m),p.subVectors(d,f),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(d),m.extractRotation(T.matrixWorld),v.set(0,0,-1),v.applyMatrix4(m),v.add(f),S.subVectors(d,v),S.reflect(h).negate(),S.add(d),A.position.copy(p),A.up.set(0,1,0),A.up.applyMatrix4(m),A.up.reflect(h),A.lookAt(S),A.far=T.far,A.updateMatrixWorld(),A.projectionMatrix.copy(T.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(A.projectionMatrix),g.multiply(A.matrixWorldInverse),g.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(A.matrixWorldInverse),b.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const C=A.projectionMatrix;A.isOrthographicCamera?(x.x=(Math.sign(b.x)+C.elements[8])/C.elements[0],x.y=(Math.sign(b.y)+C.elements[9])/C.elements[5],x.z=-T.far,x.w=1):(x.x=(Math.sign(b.x)+C.elements[8])/C.elements[0],x.y=(Math.sign(b.y)+C.elements[9])/C.elements[5],x.z=-1,x.w=(1+C.elements[10])/C.elements[14]),b.multiplyScalar(2/b.dot(x)),C.elements[2]=b.x,C.elements[6]=b.y,A.isOrthographicCamera?(C.elements[10]=b.z-o,C.elements[14]=b.w-1):(C.elements[10]=b.z+1-o,C.elements[14]=b.w),n.visible=!1;const N=w.getRenderTarget(),L=w.xr.enabled,D=w.shadowMap.autoUpdate;w.xr.enabled=!1,w.shadowMap.autoUpdate=!1,w.setRenderTarget(_),w.state.buffers.depth.setMask(!0),w.autoClear===!1&&w.clear(),w.render(M,A),w.xr.enabled=L,w.shadowMap.autoUpdate=D,w.setRenderTarget(N);const k=T.viewport;k!==void 0&&w.state.viewport(k),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return _},this.dispose=function(){_.dispose(),n.material.dispose()},this.getReflectionCamera=function(w){let M=this._reflectionCameras.get(w);return M===void 0&&(M=w.clone(),this._reflectionCameras.set(w,M)),M}}}Va.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Hh(i,e){const t=i.getRenderTarget(),{autoClear:n,toneMapping:s}=i,{enabled:r}=i.xr,a=i.shadowMap.needsUpdate;i.shadowMap.needsUpdate=!1;try{return e()}finally{i.xr.enabled=r,i.autoClear=n,i.toneMapping=s,i.shadowMap.needsUpdate=a,i.setRenderTarget(t)}}function wM(i,e,t,n){const s=new Gt,r=[];for(const l of i.children){if(!l.visible)continue;let c=1/0,u=0,h=0;l.traverseVisible(d=>{if(!d.isMesh||!d.layers.test(e.layers))return;const f=d.geometry;f.boundingBox||f.computeBoundingBox(),s.copy(f.boundingBox).applyMatrix4(d.matrixWorld),c=Math.min(c,s.distanceToPoint(e.position)),u++,h+=(f.index??f.attributes.position).count/3}),c>7.5?n.push(l):r.push({piece:l,distance:c,meshes:u,triangles:h})}let a=t?96:192,o=t?55e4:1e6;for(const l of r.sort((c,u)=>c.distance-u.distance))l.meshes>a||l.triangles>o?n.push(l.piece):(a-=l.meshes,o-=l.triangles)}function EM(i,e,t,n){let s;const r=n?64:128;let a,o,l,c,u,h=!1;const d=new F;function f(){const y=new SM;try{s??(s=new Cc(i)),a=Hh(i,()=>s.fromScene(y,.04,.1,100,{size:r})),e.environment=a.texture}catch(w){s==null||s.dispose(),s=null,e.environment=null,console.warn("Using diffuse room lighting",w)}finally{y.dispose()}}i.extensions.has("EXT_color_buffer_float")&&f();const m=[],v={paneMap:{value:null},paneProjection:{value:new qe},panePlane:{value:new ct(0,0,0,1)},paneNight:{value:0}},b=new WeakSet;function p(y){const w=y.material,M=!!y.userData.instance;if(M&&!(w.transparent&&/glass/i.test(w.name)))return!1;const T=!w.transparent&&/mirror/i.test(w.name);return!M&&!T&&!(w.transparent&&/glazing|window.*glass|skylight.*glass/i.test(y.name+" "+w.name))?!1:s?(M?(b.add(y),w.defines.STUDIO_TABLE_GLASS=""):m.push({mesh:y,mirror:T}),w.onBeforeCompile=A=>{Object.assign(A.uniforms,v),A.fragmentShader=`
        uniform sampler2D paneMap;
        uniform mat4 paneProjection;
        uniform vec4 panePlane;
        uniform float paneNight;
      `+A.fragmentShader.replace("#include <opaque_fragment>",`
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
          #ifdef STUDIO_TABLE_GLASS
            if (live) {
              float reflection = .14 + .55 * grazing;
              float tint = diffuseColor.a * .62 * (1. - reflection);
              diffuseColor.a = tint + reflection;
              outgoingLight = (tint * outgoingLight + reflection * reflected) / diffuseColor.a;
            }
          #else
            float reflection = mix(.085, .235, paneNight) + .54 * grazing;
            // Keep the tint separate from the view-dependent surface reflection.
            float tint = min(.14, diffuseColor.a * .54) * (1. - reflection);
            diffuseColor.a = tint + reflection;
            outgoingLight = (tint * outgoingLight + reflection * reflected) / diffuseColor.a;
          #endif
        #endif
        #include <opaque_fragment>`)},!0):(T&&(w.metalness=.35),!1)}function S(){o&&(e.environment=a.texture,o.dispose(),o=void 0)}function x(y,w,M,T){const{x:A,z:P}=y.position,C=w.rooms.findLast(k=>Ai(A,P,k.polygon))??w;if(o&&C===l&&M===c&&d.distanceToSquared(y.position)<7)return;S();const N=e.background,L=e.environmentIntensity,D=e.children.filter(k=>k.visible&&k!==t&&k!==T&&!k.isLight&&!k.userData.sky);T!=null&&T.visible&&wM(T,y,n,D);for(const k of D)k.visible=!1;e.background=new De(M==="evening"?3492205:M==="late"?16768198:15267071),e.environmentIntensity=.26;try{o=s.fromScene(e,0,.08,38,{size:r,position:y.position}),d.copy(y.position),l=C,c=M}finally{e.background=N,e.environment=(o==null?void 0:o.texture)??a.texture,e.environmentIntensity=L;for(const k of D)k.visible=!0}}function g(y){v.panePlane.value.set(0,0,0,1),v.paneMap.value=null,v.paneNight.value=y==="evening"?1:0}function _(y,w,M="day",T,A){var P;if(!(!s||h))try{Hh(i,()=>{x(y,w,M,T);const C=A?m.slice():m;A&&(T==null||T.traverseVisible(O=>{b.has(O)&&C.push({mesh:O,table:!0})}));const N=AM(y,C,t);if(!N)return;const{x:L,y:D}=i.getDrawingBufferSize(new Be),k=Math.min(1,Math.sqrt((n?256e3:512e3)/(L*D))),z=Math.max(1,Math.round(L*k)),X=Math.max(1,Math.round(D*k));u??(u=new Va(new $i,{textureWidth:z,textureHeight:X,multisample:0})),u.getRenderTarget().setSize(z,X);const{center:U,normal:q}=N;u.position.copy(U).addScaledVector(q,N.clip),u.lookAt(U.clone().add(q)),u.updateMatrixWorld(),u.getReflectionCamera(y).layers.enableAll(),u.onBeforeRender(i,e,y),v.paneMap.value=u.getRenderTarget().texture,v.paneProjection.value.copy(u.material.uniforms.textureMatrix.value).multiply(u.matrixWorld.clone().invert()),v.panePlane.value.set(q.x,q.y,q.z,-q.dot(U))})}catch(C){h=!((P=i.getContext)!=null&&P.call(i).isContextLost()),g(M),console.warn("Using the room reflection",C)}}return{release(){s&&(S(),a.dispose(),u==null||u.getRenderTarget().dispose())},restore(){s&&f()},install:p,capture:_,reset:g,invalidate:S,enabled:!!s}}function TM(i,e){const t=new Gt().setFromObject(i),n=t.getSize(new F);if(!e||Math.min(n.x,n.z)<=.09)return t;const{index:s,attributes:r}=i.geometry,a=new sn;let o=0;for(let l=0;l+2<((s==null?void 0:s.count)??r.position.count);l+=3){const c=d=>s?s.getX(l+d):l+d;a.setFromAttributeAndIndices(r.position,c(0),c(1),c(2)),a.a.applyMatrix4(i.matrixWorld),a.b.applyMatrix4(i.matrixWorld),a.c.applyMatrix4(i.matrixWorld);const u=a.getArea();if(u<=o)continue;const h=a.getNormal(new F);Math.max(Math.abs(h.x),Math.abs(h.z))<.999||(o=u,t.setFromPoints([a.a,a.b,a.c]))}return t}function AM(i,e,t){i.updateMatrixWorld();const n=new ks().setFromProjectionMatrix(new qe().multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)),s=[];for(const a of e){const{mesh:o,mirror:l,table:c}=a;if(!o.visible||!i.layers.test(o.layers))continue;const u=a.bounds??(a.bounds=TM(o,l));if(!n.intersectsBox(u))continue;const h=u.getCenter(new F),d=u.getSize(new F),f=c?"y":d.x<d.z?"x":"z";if(d[f]>.09||(c?Math.min(d.x,d.z):d.y)<.25)continue;const m=i.position[f]-h[f];if(Math.abs(m)<.1)continue;const v=h.distanceTo(i.position);if(v>7.5)continue;const b=new F;b[f]=Math.sign(m);const p=c?d.x*d.z:d.y*Math.max(d.x,d.z),S=(l?6:c?5:1)*p/(v*v);s.push({center:h,normal:b,score:S,distance:v,clip:d[f]/2+.016})}const r=new xl;for(const a of s.sort((o,l)=>l.score-o.score).slice(0,3))if(r.set(i.position,a.center.clone().sub(i.position).normalize()),r.far=a.distance-.08,!r.intersectObject(t).some(({object:o})=>o.visible&&!o.material.transparent))return a}class RM{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const CM=new ui(-1,1,1,-1,0,1);class PM extends Qt{constructor(){super(),this.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Kt([0,2,0,0,2,0],2))}}const DM=new PM;class Hc{constructor(e){this._mesh=new xt(DM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,CM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const aa={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Be},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new qe},cameraProjectionMatrixInverse:{value:new qe},cameraWorldMatrix:{value:new qe},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new F(-1,-1,-1)},sceneBoxMax:{value:new F(1,1,1)}},vertexShader:`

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
		}`},oa={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Fo={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function LM(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=IM(e),n=t.length,s=new Uint8Array(n*4);for(let a=0;a<n;++a){const o=t[a],l=2*Math.PI*o/n,c=new F(Math.cos(l),Math.sin(l),0).normalize();s[a*4]=(c.x*.5+.5)*255,s[a*4+1]=(c.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}const r=new Li(s,e,e);return r.wrapS=xn,r.wrapT=xn,r.needsUpdate=!0,r}function IM(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let a=1;a<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=a++;r++,s--}return n}const ca={defines:{SAMPLES:16,SAMPLE_VECTORS:Uf(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Be},cameraProjectionMatrixInverse:{value:new qe},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Uf(i,e,t){const n=NM(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const a=n[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<i-1?",":")"}`}return s}function NM(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,a=Math.pow(s/(i-1),t);n.push(new F(Math.cos(r),Math.sin(r),a))}return n}class UM{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const a=.5*(Math.sqrt(3)-1),o=(e+t)*a,l=Math.floor(e+o),c=Math.floor(t+o),u=(3-Math.sqrt(3))/6,h=(l+c)*u,d=l-h,f=c-h,m=e-d,v=t-f;let b,p;m>v?(b=1,p=0):(b=0,p=1);const S=m-b+u,x=v-p+u,g=m-1+2*u,_=v-1+2*u,y=l&255,w=c&255,M=this.perm[y+this.perm[w]]%12,T=this.perm[y+b+this.perm[w+p]]%12,A=this.perm[y+1+this.perm[w+1]]%12;let P=.5-m*m-v*v;P<0?n=0:(P*=P,n=P*P*this._dot(this.grad3[M],m,v));let C=.5-S*S-x*x;C<0?s=0:(C*=C,s=C*C*this._dot(this.grad3[T],S,x));let N=.5-g*g-_*_;return N<0?r=0:(N*=N,r=N*N*this._dot(this.grad3[A],g,_)),70*(n+s+r)}noise3d(e,t,n){let s,r,a,o;const c=(e+t+n)*.3333333333333333,u=Math.floor(e+c),h=Math.floor(t+c),d=Math.floor(n+c),f=1/6,m=(u+h+d)*f,v=u-m,b=h-m,p=d-m,S=e-v,x=t-b,g=n-p;let _,y,w,M,T,A;S>=x?x>=g?(_=1,y=0,w=0,M=1,T=1,A=0):S>=g?(_=1,y=0,w=0,M=1,T=0,A=1):(_=0,y=0,w=1,M=1,T=0,A=1):x<g?(_=0,y=0,w=1,M=0,T=1,A=1):S<g?(_=0,y=1,w=0,M=0,T=1,A=1):(_=0,y=1,w=0,M=1,T=1,A=0);const P=S-_+f,C=x-y+f,N=g-w+f,L=S-M+2*f,D=x-T+2*f,k=g-A+2*f,z=S-1+3*f,X=x-1+3*f,U=g-1+3*f,q=u&255,O=h&255,Z=d&255,te=this.perm[q+this.perm[O+this.perm[Z]]]%12,me=this.perm[q+_+this.perm[O+y+this.perm[Z+w]]]%12,oe=this.perm[q+M+this.perm[O+T+this.perm[Z+A]]]%12,ue=this.perm[q+1+this.perm[O+1+this.perm[Z+1]]]%12;let H=.6-S*S-x*x-g*g;H<0?s=0:(H*=H,s=H*H*this._dot3(this.grad3[te],S,x,g));let j=.6-P*P-C*C-N*N;j<0?r=0:(j*=j,r=j*j*this._dot3(this.grad3[me],P,C,N));let ae=.6-L*L-D*D-k*k;ae<0?a=0:(ae*=ae,a=ae*ae*this._dot3(this.grad3[oe],L,D,k));let de=.6-z*z-X*X-U*U;return de<0?o=0:(de*=de,o=de*de*this._dot3(this.grad3[ue],z,X,U)),32*(s+r+a+o)}noise4d(e,t,n,s){const r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let u,h,d,f,m;const v=(e+t+n+s)*l,b=Math.floor(e+v),p=Math.floor(t+v),S=Math.floor(n+v),x=Math.floor(s+v),g=(b+p+S+x)*c,_=b-g,y=p-g,w=S-g,M=x-g,T=e-_,A=t-y,P=n-w,C=s-M,N=T>A?32:0,L=T>P?16:0,D=A>P?8:0,k=T>C?4:0,z=A>C?2:0,X=P>C?1:0,U=N+L+D+k+z+X,q=a[U][0]>=3?1:0,O=a[U][1]>=3?1:0,Z=a[U][2]>=3?1:0,te=a[U][3]>=3?1:0,me=a[U][0]>=2?1:0,oe=a[U][1]>=2?1:0,ue=a[U][2]>=2?1:0,H=a[U][3]>=2?1:0,j=a[U][0]>=1?1:0,ae=a[U][1]>=1?1:0,de=a[U][2]>=1?1:0,ce=a[U][3]>=1?1:0,ve=T-q+c,$e=A-O+c,Ce=P-Z+c,je=C-te+c,Ee=T-me+2*c,We=A-oe+2*c,Qe=P-ue+2*c,lt=C-H+2*c,ie=T-j+3*c,Q=A-ae+3*c,he=P-de+3*c,B=C-ce+3*c,nt=T-1+4*c,it=A-1+4*c,I=P-1+4*c,E=C-1+4*c,W=b&255,K=p&255,ee=S&255,fe=x&255,pe=o[W+o[K+o[ee+o[fe]]]]%32,ne=o[W+q+o[K+O+o[ee+Z+o[fe+te]]]]%32,re=o[W+me+o[K+oe+o[ee+ue+o[fe+H]]]]%32,xe=o[W+j+o[K+ae+o[ee+de+o[fe+ce]]]]%32,ke=o[W+1+o[K+1+o[ee+1+o[fe+1]]]]%32;let be=.6-T*T-A*A-P*P-C*C;be<0?u=0:(be*=be,u=be*be*this._dot4(r[pe],T,A,P,C));let ge=.6-ve*ve-$e*$e-Ce*Ce-je*je;ge<0?h=0:(ge*=ge,h=ge*ge*this._dot4(r[ne],ve,$e,Ce,je));let Le=.6-Ee*Ee-We*We-Qe*Qe-lt*lt;Le<0?d=0:(Le*=Le,d=Le*Le*this._dot4(r[re],Ee,We,Qe,lt));let ze=.6-ie*ie-Q*Q-he*he-B*B;ze<0?f=0:(ze*=ze,f=ze*ze*this._dot4(r[xe],ie,Q,he,B));let Ye=.6-nt*nt-it*it-I*I-E*E;return Ye<0?m=0:(Ye*=Ye,m=Ye*Ye*this._dot4(r[ke],nt,it,I,E)),27*(u+h+d+f+m)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}class wn extends RM{constructor(e,t,n=512,s=512,r,a,o){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=LM(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Lt(this.width,this.height,{type:Yt,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new At({defines:Object.assign({},aa.defines),uniforms:Wi.clone(aa.uniforms),vertexShader:aa.vertexShader,fragmentShader:aa.fragmentShader,blending:Ot,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Pm,this.normalMaterial.blending=Ot,this.pdMaterial=new At({defines:Object.assign({},ca.defines),uniforms:Wi.clone(ca.uniforms),vertexShader:ca.vertexShader,fragmentShader:ca.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new At({defines:Object.assign({},oa.defines),uniforms:Wi.clone(oa.uniforms),vertexShader:oa.vertexShader,fragmentShader:oa.fragmentShader,blending:Ot}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new At({uniforms:Wi.clone(Ps.uniforms),vertexShader:Ps.vertexShader,fragmentShader:Ps.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Go,blendDst:wi,blendEquation:Bn,blendSrcAlpha:zo,blendDstAlpha:wi,blendEquationAlpha:Bn}),this.blendMaterial=new At({uniforms:Wi.clone(Fo.uniforms),vertexShader:Fo.vertexShader,fragmentShader:Fo.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ia,blendSrc:Go,blendDst:wi,blendEquation:Bn,blendSrcAlpha:zo,blendDstAlpha:wi,blendEquationAlpha:Bn}),this._fsQuad=new Hc(null),this._originalClearColor=new De,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new oi,this.depthTexture.format=Ei,this.depthTexture.type=Ls,this.normalRenderTarget=new Lt(this.width,this.height,{minFilter:wt,magFilter:wt,type:Yt,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Uf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case wn.OUTPUT.Off:break;case wn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Ot,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case wn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Ot,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case wn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Ot,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case wn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case wn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Ot,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case wn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Ot,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new UM,n=e*e*4,s=new Uint8Array(n);for(let a=0;a<e;a++)for(let o=0;o<e;o++){const l=a,c=o;s[(a*e+o)*4]=(t.noise(l,c)*.5+.5)*255,s[(a*e+o)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(a*e+o)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(a*e+o)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}const r=new Li(s,e,e,rn,nn);return r.wrapS=xn,r.wrapT=xn,r.needsUpdate=!0,r}}wn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};function Ff(i,e){return(bt.radToDeg(Math.atan2(i,-e))+360)%360}function Wc(i,e,t){return{azimuth:Ff(i,t),elevation:bt.radToDeg(Math.atan2(e,Math.hypot(i,t)))}}const Wh=Wc(1.75,5.96,13.3),qc={day:Wh,late:Wc(-4.5,3.2,13.3),evening:Wh,plan:Wc(5,12,6)};function kf(i,e){const t=new gl(16772045);let n=12;e&&!e.home?(n=Math.hypot(e.width,e.depth,e.top-e.bottom)/2,t.target.position.set(e.x,(e.top+e.bottom)/2,e.z)):t.target.position.set(0,3.6,-8.45),t.castShadow=!0;const s=i?1536:2048;return t.shadow.mapSize.set(s,s),t.shadow.normalBias=.012,t.shadow.bias=-15e-5,t.shadow.radius=i?2:3,Object.assign(t.shadow.camera,{left:-n,right:n,top:n,bottom:-n,near:.2,far:2*n+11}),t.shadow.camera.updateProjectionMatrix(),t}function Of(i,{azimuth:e,elevation:t}){const n=bt.degToRad(e),s=bt.degToRad(t),r=Math.sin(n),a=-Math.cos(n),o=Math.sin(s),l=Math.cos(s);i.position.set(r*l,o,a*l).multiplyScalar(i.shadow.camera.right+6).add(i.target.position),i.shadow.camera.up.set(-r*o,l,-a*o),i.updateMatrixWorld()}function FM(i,e,t,n){if(e==="height"){const r=Math.round(i.elevation-n*.8);return{...i,elevation:bt.clamp(r,i.elevation<0?-90:0,90)}}const s=Math.round(i.azimuth+t*1.5);return{...i,azimuth:bt.euclideanModulo(s,360)}}function kM(i,e,t){let n;for(const f of i)f.floor!==e||f.skylight||(!n||f.area>n.area)&&(n=f);if(!n)return qc;const{center:s,inlet:r}=n,a=s.x-r.x,o=s.z-r.z,l=Ff(a,o),u=(Math.abs(a)>Math.abs(o)?(s.z-t.z)*a:(t.x-s.x)*o)>0?29:-29,h={azimuth:(l+u+360)%360,elevation:28},d={azimuth:(l-u+360)%360,elevation:14};return{...qc,day:h,evening:h,late:d}}function OM(i,e,t,n){const{near:s,far:r}=e.shadow.camera;i.uniforms.sunSample=t,i.uniforms.sunOrigin=n,i.uniforms.sunDepth={value:1/(r-s)};const a=et.shadowmap_pars_fragment.replace("float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;",`float phi = interleavedGradientNoise( gl_FragCoord.xy + sunOrigin ) * PI2 + sunSample * 2.39996;
    if (sunSample > 0.) {
      vec2 stepUV = vec2(cos(phi), sin(phi)) * texelSize;
      float nearLit = texture(shadowMap, shadowCoord.xyz + vec3(stepUV, -.18 * sunDepth));
      float farLit = texture(shadowMap, shadowCoord.xyz - vec3(2. * stepUV, 1.25 * sunDepth));
      radius *= .48 + .64 * (1. - nearLit) + .92 * (1. - farLit);
    }`);i.fragmentShader=i.fragmentShader.replace("#include <shadowmap_pars_fragment>",`uniform float sunSample, sunDepth; uniform vec2 sunOrigin;
`+a)}function BM(i,e,{fixed:t,fixtures:n,nav:s,walls:r},a,o,l){const c=s.floors.filter(oe=>oe.id!=="exterior"),u=c.length>0&&c.length<s.floors.length,h=Ml(u?{...s,floors:c}:s);u&&(h.width+=4,h.depth+=4,h.bottom=Math.min(...s.floors.map(oe=>oe.elevation)),h.top+=1);const d=s.teleports.find(oe=>oe.id===s.defaultTeleport),f=c.reduce((oe,ue)=>!oe||ue.elevation>oe.elevation?ue:oe,null),m=[],v=[],b=rM(n,t);t.traverse(oe=>{if(!oe.isMesh)return;const ue=oe.material;/^(Warm luminaire lens|Bathroom diffuse LED)$/.test(ue.name)&&v.push({material:ue,intensity:ue.emissiveIntensity});const H=/skylight.*glass/i.test(oe.name);if(!/glazing/i.test(oe.name)&&!H)return;const j=new Gt().setFromObject(oe),ae=j.getCenter(new F),de=j.getSize(new F),ce=de.x>de.z,ve=ae.clone();H?ae.y+=.35:ce?ae.z+=ae.z<(h.home?-8:h.z)?-1:1:ae.x+=Math.sign(ae.x-h.x);const $e=Math.min(5,Math.max(.15,(H?de.z:de.y)*(H?de.x:de.x+de.z)));ve.x+=(ve.x-ae.x)*.24,ve.z+=(ve.z-ae.z)*.24,ae.y+=Math.max(.26,de.y*.21),m.push({mesh:oe,floor:oe.userData.floorId==="roof"?f==null?void 0:f.id:oe.userData.floorId,center:ae,inlet:ve,area:$e,skylight:H,power:Math.min(18,4.5+de.y*(de.x+de.z)*3.8)})});const p=d.floor==="exterior"?s.teleports.find(oe=>{var ue;return oe.floor===((ue=c[0])==null?void 0:ue.id)})??d:d,S=h.home?qc:kM(m,p.floor,h),x=MM(h,c,r,m,b,t,o),g={value:0},_={value:!1},y={value:new Be};let w=!l;const M=EM(i,e,t,a),T={value:0};function A(oe,ue){if(!oe.isMeshStandardMaterial)return;const H=bM(oe,T);if(!H&&(ue&&M.install(ue)||oe.transparent))return;const j=g_(oe,ue);oe.onBeforeCompile=ae=>{j==null||j(ae),x==null||x.apply(ae,_,T),OM(ae,k,g,y),aM(ae,C,N),H==null||H(ae),!oe.transparent&&(ae.fragmentShader=ae.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
        if (sunSample > 0.) gl_FragColor.a += luminance(reflectedLight.indirectDiffuse);`))}}t.traverse(oe=>{oe.isMesh&&A(oe.material,oe)});const P=Array.from({length:5},()=>new ml(15266047,0,6,2)),C=new Float32Array(P.length),N=b.length&&l?sM(i,e,a,P.length):null,L=new fl,D=xM(),k=kf(a,h);e.add(k,k.target,L,D,...P);const z={day:{fill:.43,sun:5.15,tint:16773081,ambient:1},late:{fill:.4,sun:4.9,tint:16757610,ambient:.64},evening:{fill:.24,sun:.43,tint:10074879,ambient:.39},plan:{sky:new De(15133156),fill:1.12,sun:2.15,tint:16772045,ambient:1}};let X,U,q;const O=new F(1/0,1/0,1/0);function Z(oe,ue,H,j="day",ae,de=0){var lt;_.value=!1,g.value=de,de<2&&M.reset(j);const ce=ue?z.plan:z[j],ve=ue?S.plan:ae??S[j];ve!==q&&(M.invalidate(),Of(k,ve),i.shadowMap.needsUpdate=!0,q=ve),e.background=ue?ce.sky:null,D.visible=!ue,ue||D.update(k,j);const $e=!ue&&oe!=="exterior",Ce=!!x&&$e,je=ue?"layout":oe+j,Ee=!ue&&j==="evening",We=je!==X;if(We){M.invalidate(),X=je,T.value=Ee?1:0;const ie=$e&&j==="day";if(x){x.evening(Ee&&Ce),x.shade.value=Ce?.96:0;const B=Ee?b.length?.72:0:ce.ambient*(ie?1.72:1.35);x.tint.setHex(Ee?16763542:j==="late"?16763800:14544127).multiplyScalar(Ce?B:0)}U=(Ee?b:m).filter(B=>B.floor===oe);const Q=Ce&&U.length===1&&!Ee;L.color.setHex(ie?15594495:13821695),L.groundColor.setHex(ie?16773603:16768710),L.intensity=ce.fill*(Q?1.1:Ce?.87:1)+(M.enabled?0:.2*ce.ambient),k.intensity=ce.sun*(u&&!ue?1.25:1),ie&&(L.intensity+=.54,k.intensity*=1.5),k.color.setHex(ce.tint);const he=Q?.59:Ce||u?.45:.64;e.environmentIntensity=M.enabled?he*ce.ambient:0,i.toneMappingExposure=ie?1.16:Ce?1.1:1.02;for(const{material:B,intensity:nt}of v)B.emissiveIntensity=nt*(Ee?1:.065)}if(de&&(w=!0),w&&(x==null||x.bounce(Ce&&!Ee?k:null)),!We&&(ue||H&&O.equals(H.position)))return;if(!ue){H?O.copy(H.position):O.fromArray(d.position);for(const ie of U)ie.distance=ie.center.distanceTo(O);U.sort((ie,Q)=>ie.distance-Q.distance)}N==null||N.select(Ee?U:[]);const Qe=((lt=U[P.length])==null?void 0:lt.distance)??1/0;P.forEach((ie,Q)=>{const he=U[Q];he&&ie.position.copy(he.center),C[Q]=Ee?(he==null?void 0:he.beam)??0:0,ie.color.setHex(Ee?(he==null?void 0:he.tint)??16762519:j==="late"&&!ue?16766635:15069695),ie.distance=Ee?Tr:Ce?9:7;const B=Ee?4.3*((he==null?void 0:he.strength)??1):((he==null?void 0:he.power)??0)*ce.ambient*(Ce?.42:1);ie.intensity=ue||!he?0:B*Math.min(1,(Qe-he.distance)/1.1),ie.updateMatrixWorld()})}function te(){M.invalidate(),N==null||N.invalidate()}function me(){x==null||x.invalidate(),te()}return{update:Z,photoSample(oe,ue,H=!0){_.value=H,g.value=oe,ue?y.value.copy(ue):y.value.set(0,0)},release(){N==null||N.invalidate(),M.release()},restore(){M.restore(),i.shadowMap.needsUpdate=!0},reflect(oe,ue,H,j,ae){H==="evening"&&(N==null||N.capture()),M.capture(oe,ue,H,j,ae)},invalidateReflection:te,defaults:S,illuminate:A,invalidate:me,sun:k,get sources(){return U}}}const zM=`
  uniform highp sampler2D contact;
  #ifdef PHOTO_TILE
    uniform highp sampler2D fullDepth;
    uniform vec4 region;
    uniform vec2 origin;
  #endif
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
      float depth = texture2D(contact, rasterUV(uv)).x;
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
    #ifdef PHOTO_TILE
      // Preserve fine contacts under small objects without blackening seams.
      return max(.22, exp(-4.7 * sum / float(count)));
    #else
      return 1. - min(.69, sum * (2.55 / float(count)));
    #endif
  }
  // A small contrast-adaptive filter softens jagged silhouettes without
  // allocating multisampled colour and depth buffers on touch devices.
  vec3 smoothEdges(vec3 color) {
    vec2 pixel = 1. / (rasterScale * vec2(textureSize(colorMap, 0)));
    vec3 n = texture2D(colorMap, rasterUV(vUv + vec2(0., pixel.y))).rgb;
    vec3 s = texture2D(colorMap, rasterUV(vUv - vec2(0., pixel.y))).rgb;
    vec3 e = texture2D(colorMap, rasterUV(vUv + vec2(pixel.x, 0.))).rgb;
    vec3 w = texture2D(colorMap, rasterUV(vUv - vec2(pixel.x, 0.))).rgb;
    vec3 avg = .25 * (n + s + e + w);
    vec3 edge = abs(color - avg) / (.1 + color + avg);
    return mix(color, avg, .49 * smoothstep(.085, .34, max(edge.r, max(edge.g, edge.b))));
  }
`;function Bf(i,e,t,n){const s=i.getContext(),r=!!n||matchMedia("(pointer:coarse)").matches;if(!i.extensions.has("EXT_color_buffer_float")&&!(r&&i.extensions.has("EXT_color_buffer_half_float")))return null;const a=r?[]:s.getInternalformatParameter(s.RENDERBUFFER,s.RGBA16F,s.SAMPLES);if(!r&&!a.length)return null;const o=new Lt(1,1,{type:Yt,depthTexture:new oi(1,1),samples:r?0:Math.min(4,a[0])});i.setRenderTarget(o);const l=s.checkFramebufferStatus(s.FRAMEBUFFER)===s.FRAMEBUFFER_COMPLETE;if(i.setRenderTarget(null),!l)return o.dispose(),null;const c=r?null:new wn(e,t,1,1,void 0,{samples:12,radius:.4,thickness:.5,scale:1.55},{samples:10,radius:4});c==null||c.setGBuffer(o.depthTexture),c&&(c.output=wn.OUTPUT.Off);const u={...n&&{region:{value:n.region},origin:{value:n.origin},fullDepth:{value:n.depth}},moving:{value:!1},rasterScale:{value:new Be(1,1)},sampleIndex:{value:0},stroke:{value:0},ink:{value:new De},colorMap:{value:o.texture},contact:{value:c?c.pdRenderTarget.texture:o.depthTexture},unproject:{value:t.projectionMatrixInverse},projection:{value:t.projectionMatrix}},h=`
    #define STUDIO_VIEWPORT
    uniform bool moving;
    uniform vec2 rasterScale;
    vec2 rasterUV(vec2 uv) {
      if (!moving) return uv;
      return min(uv * rasterScale, rasterScale - .5 / vec2(textureSize(colorMap, 0)));
    }`,d=new Lt(1,1,{type:Yt,depthBuffer:!1}),f=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    if (stroke > 0.) gl_FragColor.rgb = highlight(gl_FragColor.rgb, gl_FragColor.a);
    gl_FragColor.a = 1.;`,m=new Hc(new At({depthWrite:!1,depthTest:!1,uniforms:{...u,colorMap:{value:d.texture}},vertexShader:Ps.vertexShader,fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D colorMap;
        ${h}
        ${Vc}
        void main() {
          gl_FragColor = texture2D(colorMap, rasterUV(vUv));
          ${f}
        }`})),v=new Hc(new At({defines:n?{PHOTO_TILE:1}:{},depthWrite:!1,depthTest:!1,uniforms:u,blendSrc:ud,blendDst:hd,vertexShader:Ps.vertexShader,fragmentShader:`
      varying vec2 vUv;
      uniform sampler2D colorMap;
      uniform float sampleIndex;
      ${h}
      ${Vc}
      ${r?zM:`
        uniform sampler2D contact;
        float visibility() { return mix(1., texture2D(contact, vUv).r, .94); }
      `}
      void main() {
        gl_FragColor = texture2D(colorMap, rasterUV(vUv));
        ${r?"if (sampleIndex == 0.) gl_FragColor.rgb = smoothEdges(gl_FragColor.rgb);":""}
        float ao = visibility();
        gl_FragColor.rgb *= ao;
        if (moving) return;
        if (sampleIndex > 0.) {
          if (stroke > 0.) gl_FragColor.a = min(gl_FragColor.a, 1.);
          else gl_FragColor.a = max(0., gl_FragColor.a - 1.) * ao;
          return;
        }
        ${f}
      }`})),b=new Be,p=t.projectionMatrixInverse.clone();function S(x,g,_,y,w=!1,M=!1){const T=r&&!n&&_>0;if(u.sampleIndex.value=y,u.moving.value=T,u.stroke.value=g.visible?i.getPixelRatio()*1.65:0,u.ink.value=g.ink,n?b.copy(n.size):i.getDrawingBufferSize(b),(b.x!==o.width||b.y!==o.height)&&(o.setSize(b.x,b.y),c==null||c.setSize(Math.round(b.x*.65),Math.round(b.y*.65)),c==null||c.setGBuffer(o.depthTexture)),(y||T)&&d.setSize(b.x,b.y),T||o.scissorTest){const P=u.rasterScale.value;T?i.getSize(P).multiplyScalar(_).floor():P.copy(b);for(const C of[o,d])C.viewport.set(0,0,P.x,P.y),C.scissor.copy(C.viewport),C.scissorTest=T;P.divide(b)}u.unproject.value=x.projectionMatrixInverse,u.projection.value=x.projectionMatrix,c&&x!==c.camera&&(c.camera=x,c.gtaoMaterial.defines.PERSPECTIVE_CAMERA=x.isPerspectiveCamera?1:0,c.gtaoMaterial.needsUpdate=!0);function A(){const P=w&&y===ni;P&&p.copy(x.projectionMatrixInverse);const C=P&&g.visible;i.setRenderTarget(o),C&&(g.visible=!1);try{i.render(e,x)}finally{C&&(g.visible=!0)}c==null||c.render(i,null,o),i.setRenderTarget(y||T?d:null);const N=i.autoClear;try{i.autoClear=y<=1,v.material.blending=y>1?Ia:Ot,v.material.blendSrcAlpha=C?wi:null,v.material.blendDstAlpha=C?xa:null,v.material.blendAlpha=y?1/y:1,v.render(i)}finally{i.autoClear=N,i.setRenderTarget(null)}(y||T)&&!n&&!M&&m.render(i)}if(!y)return A();qy(x,y,b,A)}return S.snapshot=x=>{m.render(i),i.copyFramebufferToTexture(x)},S.frame=()=>({base:d.texture,depth:o.depthTexture,inverse:p,raster:o.texture,stroke:u.stroke.value,ink:u.ink.value}),S.release=()=>{o.dispose(),d.dispose(),c==null||c.dispose(),v.material.dispose(),m.material.dispose()},S.prepare=()=>i.setRenderTarget(o),S}var Xc=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var S=new Uint8Array(p.length),x=0;x<p.length;++x){var g=p.charCodeAt(x);S[x]=g>96?g-97:g>64?g-39:g+4}for(var _=0,x=0;x<p.length;++x)S[_++]=S[x]<60?n[S[x]]:(S[x]-60)*64+S[++x];return S.buffer.slice(0,_)}function l(p,S,x,g,_,y,w){var M=p.exports.sbrk,T=g+3&-4,A=M(T*_),P=M(y.length),C=new Uint8Array(p.exports.memory.buffer);C.set(y,P);var N=S(A,g,_,P,y.length);if(N==0&&w&&w(A,T,_),x.set(C.subarray(A,A+g*_)),M(A-M(0)),N!=0)throw new Error("Malformed buffer data: "+N)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],d=0;function f(p){var S={object:new Worker(p),pending:0,requests:{}};return S.object.onmessage=function(x){var g=x.data;S.pending-=g.count,S.requests[g.id][g.action](g.value),delete S.requests[g.id]},S}function m(p){for(var S="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+b.name+";"+l.toString()+b.toString(),x=new Blob([S],{type:"text/javascript"}),g=URL.createObjectURL(x),_=h.length;_<p;++_)h[_]=f(g);for(var _=p;_<h.length;++_)h[_].object.postMessage({});h.length=p,URL.revokeObjectURL(g)}function v(p,S,x,g,_){for(var y=h[0],w=1;w<h.length;++w)h[w].pending<y.pending&&(y=h[w]);return new Promise(function(M,T){var A=new Uint8Array(x),P=++d;y.pending+=p,y.requests[P]={resolve:M,reject:T},y.object.postMessage({id:P,count:p,size:S,source:A,mode:g,filter:_},[A.buffer])})}function b(p){var S=p.data;self.ready.then(function(x){if(!S.id)return self.close();try{var g=new Uint8Array(S.count*S.size);l(x,x.exports[S.mode],g,S.count,S.size,S.source,x.exports[S.filter]),self.postMessage({id:S.id,count:S.count,action:"resolve",value:g},[g.buffer])}catch(_){self.postMessage({id:S.id,count:S.count,action:"reject",value:_})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,S,x,g,_){l(r,r.exports.meshopt_decodeVertexBuffer,p,S,x,g,r.exports[c[_]])},decodeIndexBuffer:function(p,S,x,g){l(r,r.exports.meshopt_decodeIndexBuffer,p,S,x,g)},decodeIndexSequence:function(p,S,x,g){l(r,r.exports.meshopt_decodeIndexSequence,p,S,x,g)},decodeGltfBuffer:function(p,S,x,g,_,y){l(r,r.exports[u[_]],p,S,x,g,r.exports[c[y]])},decodeGltfBufferAsync:function(p,S,x,g,_){return h.length>0?v(p,S,x,u[g],c[_]):a.then(function(){var y=new Uint8Array(p*S);return l(r,r.exports[u[g]],y,p,S,x,r.exports[c[_]]),y})}}})();function qh(i){const e=i.map(([n])=>n),t=i.map(([,n])=>n);return{left:Math.min(...e),right:Math.max(...e),back:Math.min(...t),front:Math.max(...t)}}function Xh(i,e){const t=[];return i.traverse(n=>{if(!n.isMesh)return;n.geometry.boundingBox||n.geometry.computeBoundingBox();const s=n.geometry.boundingBox.clone().applyMatrix4(n.matrixWorld);n.intersectsFrustum=r=>r.intersectsBox(s),t.push({mesh:n,box:s,matrix:e?n.matrixWorld.clone():null})}),t}function GM(i){var s;const e=[],t=(r,a)=>Math.abs(r-a)<1e-5,n=Array.from({length:4},()=>new F);for(const{mesh:r}of i){const{material:a,geometry:o,matrixWorld:l}=r;if(!a.userData.wallId||a.transparent||a.alphaTest||a.side!==tn)continue;const c=(s=o.index)==null?void 0:s.array;if(c)for(let u=0;u+5<c.length;u+=6){if(c[u]!==c[u+3]||c[u+2]!==c[u+4])continue;for(let S=0;S<4;S++){const x=c[u+(S===3?5:S)];n[S].fromBufferAttribute(o.attributes.position,x).applyMatrix4(l)}let[h,d,f,m]=n;if(t(h.y,d.y)&&([d,m]=[m,d]),!t(h.x,d.x)||!t(h.z,d.z)||!t(f.x,m.x)||!t(f.z,m.z)||!t(d.y,f.y)||!t(h.y,m.y))continue;const v=t(h.z,f.z);if(!v&&!t(h.x,f.x))continue;const b=v?h.x:h.z,p=v?f.x:f.z;Math.abs(b-p)<1.2||Math.abs(h.y-f.y)<2||e.push({alongX:v,plane:v?h.z:h.x,left:Math.min(b,p)+.04,right:Math.max(b,p)-.04,bottom:Math.min(h.y,f.y)+.04,top:Math.max(h.y,f.y)-.04})}}return e}function VM(i,e,{min:t,max:n}){for(const s of i){const{alongX:r,plane:a}=s,o=r?e.z:e.x,l=r?t.z:t.x,c=r?n.z:n.x;if(o<a?l<=a+.02:c>=a-.02)continue;const u=(a-o)/(l-o),h=(a-o)/(c-o),d=Math.max(u,h);if(e.y+d*(t.y-e.y)<=s.bottom||e.y+d*(n.y-e.y)>=s.top)continue;const f=r?e.x:e.z,m=(r?t.x:t.z)-f,v=(r?n.x:n.z)-f;if(f+Math.min(m*u,m*h)>s.left&&f+Math.max(v*u,v*h)<s.right)return!0}return!1}var La,zf;class jh{constructor(e,t){Xl(this,La);var s;const n=e.floors.find(r=>r.id==="main");n&&((s=e.stairs)!=null&&s.footprint)&&(this.height=n.elevation-.104,this.polygon=n.polygon,this.edges=n.polygon.map((r,a,o)=>qh([r,o[(a+1)%o.length]])),this.edges.push(qh(e.stairs.footprint))),this.fixed=Xh(t,!1),this.entries=this.fixed,this.walls=GM(this.fixed),this.eye=new F}sync(e){this.entries=this.fixed.concat(Xh(e,!0)),this.bypass=void 0}update(e,t){const n=t||this.height!==void 0&&Math.abs(e.y-this.height)<.15,s=n!==this.bypass||!this.eye.equals(e);this.bypass=n,this.eye.copy(e),s&&(this.active=this.walls.filter(r=>e.y>r.bottom&&e.y<r.top&&Math.abs((r.alongX?e.z:e.x)-r.plane)>.35));for(const{mesh:r,box:a,matrix:o}of this.entries){if(o&&!o.equals(r.matrixWorld))o.copy(r.matrixWorld),a.copy(r.geometry.boundingBox).applyMatrix4(o);else if(!s)continue;r.layers.set(!n&&(jl(this,La,zf).call(this,a)||VM(this.active,e,a))?1:0)}}}La=new WeakSet,zf=function({min:e,max:t}){const{x:n,y:s,z:r}=this.eye,a=this.height;if(a===void 0||(s>a?t.y>=a:e.y<=a))return!1;const o=(a-s)/(e.y-s),l=(a-s)/(t.y-s),c=.06,u=n+Math.min(o*(e.x-n),l*(e.x-n))-c,h=n+Math.max(o*(t.x-n),l*(t.x-n))+c,d=r+Math.min(o*(e.z-r),l*(e.z-r))-c,f=r+Math.max(o*(t.z-r),l*(t.z-r))+c;for(const m of this.edges)if(h>=m.left&&u<=m.right&&f>=m.back&&d<=m.front)return!1;return Ai(u,d,this.polygon)};function HM(i){i.updateMatrixWorld(!0);const e=[],t=new F,n=new F,s=new F;if(i.traverse(r=>{if(!r.isMesh||!(r.userData.walkthroughGround||r.parent.userData.walkthroughGround))return;const{index:a,attributes:{position:o}}=r.geometry,l=r.matrixWorld.determinant()<0,c=(u,h)=>u.fromBufferAttribute(o,a?a.getX(h):h).applyMatrix4(r.matrixWorld);for(let u=0;u<((a==null?void 0:a.count)??o.count);u+=3){c(t,u),c(n,u+1),c(s,u+2);const h=n.x-t.x,d=n.z-t.z,f=s.x-t.x,m=s.z-t.z,v=h*m-d*f;if((l?-v:v)>=-1e-9)continue;const b=n.y-t.y,p=s.y-t.y;Math.hypot(b*m-p*d,p*h-b*f)>Math.abs(v)||e.push(Math.min(t.x,n.x,s.x),Math.max(t.x,n.x,s.x),Math.min(t.z,n.z,s.z),Math.max(t.z,n.z,s.z),t.x,t.z,m/v,-f/v,-d/v,h/v,t.y,b,p)}}),!e.length)throw Error("Missing model ground");return new Float32Array(e)}function WM(i,e,t,n,s){let r=-1/0;for(let a=0;a<i.length;a+=13){if(e<i[a]||e>i[a+1]||t<i[a+2]||t>i[a+3])continue;const o=e-i[a+4],l=t-i[a+5],c=o*i[a+6]+l*i[a+7],u=o*i[a+8]+l*i[a+9];if(c<-1e-5||u<-1e-5||c+u>1.00001)continue;const h=i[a+10]+c*i[a+11]+u*i[a+12];h>=n&&h<=s&&h>r&&(r=h)}return r}async function qM(i,e){const t=HM(i);let n=WM.bind(null,t),s="JS";if(e)try{const{instance:{exports:{memory:a,sample:o}}}=await WebAssembly.instantiate(e);a.grow(Math.max(0,Math.ceil(t.byteLength/65536)-1)),new Float32Array(a.buffer).set(t),n=o.bind(null,t.byteLength),s="WASM"}catch(a){console.warn("Using JS ground queries",a)}function r(a,o,l,c=.3){const u=l-c,h=l+c;let d=n(a,o,u,h);if(!Number.isFinite(d))for(const[f,m]of[[.018,0],[-.018,0],[0,.018],[0,-.018]])d=Math.max(d,n(a+f,o+m,u,h));return d}return{height:r,engine:s,triangles:t.length/13}}const Kh=["living_sofa","dining_chair_1","living_coffee_table","counter_chair_1","office_desk","living_floor_lamp","primary_bed","dining_table","family_rug","kitchen_refrigerator"],XM={living_sofa:"Living room sofa",living_coffee_table:"Coffee table",living_floor_lamp:"Floor lamp",living_side_table:"Side table",living_rust_pillow:"Pleated pillow",family_sofa:"Family room sofa",family_console:"TV console",kitchen_refrigerator:"Refrigerator",laundry_washer:"Washer & dryer",laundry_dryer:"Dryer",hall_soap:"Hall soap dispenser",lower_soap:"Lower soap dispenser"};function ko(i){return(i.toLowerCase().normalize("NFD").replace(new RegExp("\\p{Diacritic}","gu"),"").match(/[a-z0-9]+/g)??[]).map(t=>t.replace(/shelves$/,"shelf").replace(/ches$/,"ch").replace(/(.)s$/,"$1"))}const jM={sofa:"couch settee",counter:"kitchen bar barstool stool",throw:"pillow cushion",pot:"planter plant",side:"end",chair:"seat",rug:"carpet",pillow:"cushion",nightstand:"night stand bedside table",bookcase:"bookshelf shelf shelving",lamp:"light lighting",refrigerator:"fridge",washer:"washing machine",tv:"television",console:"media stand",monitor:"display screen",computer:"pc desktop",curtain:"drape",ottoman:"footstool pouf",primary:"master"};function pr(i){return XM[i]??xf(i).replace(/^Counter chair/,"Counter stool").replace(/^Living throw/,"Throw pillow").replace(/^Family books/,"Book set")}function KM(i){const e=i.map(t=>{const n=pr(t.id),s=ko([t.id,n,t.model,t.category].join(" "));(s.includes("living")||s.includes("family"))&&s.push("room");const r=s.concat(ko(s.map(l=>jM[l]).join(" ")));t.id==="office_chair"&&r.push("desk","task","computer","gaming"),t.id==="office_desk"&&r.push("standing","workstation");const a=Kh.indexOf(t.id),o=a>=0?a:Kh.length+ +!!t.support;return{item:t,name:n,terms:r,keys:s,rank:o}});return e.sort((t,n)=>t.rank-n.rank||t.name.localeCompare(n.name)),(t,n="all")=>{const s=ko(t),r=e.filter(({item:l})=>n==="all"||l.category===n),a=r.filter(({keys:l})=>s.every(c=>l.includes(c)));if(a.length)return a;const o=r.filter(({terms:l})=>s.every(c=>l.includes(c)));return o.length?o:r.filter(({terms:l})=>s.every(c=>l.some(u=>u.includes(c))))}}const YM=Xc.supported&&Xc.ready.then(()=>!0,()=>!1);class Gf extends Error{}async function JM(i,e,t){var u,h;const n=!!((u=e.groups)!=null&&u.length),s={fixed:0,furniture:0},r=fetch(e.snapshot?"./ground.wasm":"/ground.wasm",{signal:(h=AbortSignal.timeout)==null?void 0:h.call(AbortSignal,8e3)}).then(d=>d.arrayBuffer()).catch(()=>null);let a=0;const o=async(d,f=!1)=>{const m=new of,v=new dl().setResponseType("arraybuffer");let b=d+".glb";if(!f&&d==="fixed"&&await YM){m.setMeshoptDecoder(Xc);const _=new URLSearchParams(location.search).get("room"),y=n&&(!_||_===e.nav.defaultTeleport);e.snapshot?y&&e.files.includes("entry.glb.gz")&&(b="entry.glb"):v.setRequestHeader({"X-Studio-Meshopt":y?"entry":"1"})}const p=_=>{if(!_.total)return;s[d]=Math.min(1,_.loaded/_.total);const y=Math.floor(n?76*s.fixed:40*s.fixed+36*s.furniture);y<=a||(a=y,i(3+y,y===76?"Unpacking materials…":"Opening "+e.projectName+" · "+(3+y)+"%"))},S=t+b+(e.snapshot?".gz":""),x=d==="fixed"?"building":"furniture";let g="The "+x+" download was interrupted. Tap Try again to reconnect.";try{let _;if(f){const A=new AbortController,P=setTimeout(()=>A.abort(),45e3);try{const C=await fetch(S,{cache:"no-store",signal:A.signal});if(C.status!==200)throw g="The server couldn’t send the "+x+" file (HTTP "+C.status+").",Error(g);_=await C.arrayBuffer()}finally{clearTimeout(P)}}else{const A=setTimeout(()=>v.abort(),45e3);try{_=await v.loadAsync(S,p)}finally{clearTimeout(A)}}g="The browser couldn’t read the "+x+" file. Try reopening this view in Safari or Chrome.";const{scene:y,parser:w}=await m.parseAsync(e.snapshot?await hf(_):_,t);if(d!=="fixed")return y;g="The building opened, but the floor for walking couldn’t be prepared.";const M=await qM(y,await r),T=y.userData.studioDetail;return delete y.userData.studioDetail,{fixed:y,ground:M,detail:T&&{...T,parser:w}}}catch(_){if(f)throw new Gf(g,{cause:_});return console.warn("Retrying the complete "+x,_),i(3+a,"Opening the full "+x+"…"),o(d,!0)}},[l,c]=await Promise.all([o("fixed"),n?null:o("furniture")]);return{...e,...l,furniture:c,root:t}}const Oo=new WeakMap;function va(i){if(!i)return new De(1,1,1);if(i.userData.studioMean)return new De().setScalar(i.userData.studioMean);if(Oo.has(i))return Oo.get(i);const e=document.createElement("canvas");e.width=e.height=12;const t=e.getContext("2d");t.drawImage(i.image,0,0,12,12);const n=t.getImageData(0,0,12,12).data,s=[0,0,0];for(let a=0;a<n.length;a+=4)for(let o=0;o<3;o++)s[o]+=n[a+o];const r=new De(...s.map(a=>Math.max(.04,a/36720))).convertSRGBToLinear();return Oo.set(i,r),r}function Vf(i,e,t){var a;const{material:n}=i,s=x_(i,t)||n.tint!==e;n.tint=e,n.base||(n.base=n.color.clone());const r=e??((a=Fs[t==null?void 0:t.material])==null?void 0:a.color);if(!r)n.color.copy(n.base);else{const{r:o,g:l,b:c}=n.mean??(n.mean=va(n.map));n.color.set(r).multiply(new De(1/o,1/l,1/c))}return s}function la(i,e){var n;const t=i.userData.finish;return Vf(i,e.colors[t],(n=e.finishes)==null?void 0:n[t])}class Yh{static rendererFor(e){return new o_({canvas:e,antialias:!matchMedia("(pointer:coarse)").matches,powerPreference:"high-performance"})}constructor(e,t){var r;this.canvas=e,this.data=t,this.catalog=new Map(t.items.map(a=>[a.id,a])),this.walls=iy(t),this.renderer=t.renderer;const n=this.renderer;n.toneMapping=Jc,n.toneMappingExposure=1.02,n.shadowMap.enabled=!0,n.shadowMap.type=cr,n.shadowMap.autoUpdate=!1,this.scene=new Fa,this.eye=new Xt(63,1,.035,86),this.eye.rotation.order="YXZ",this.plan=new ui(-1,1,1,-1,.1,70),this.frame=Ml(t.nav),this.floor=t.nav.teleports.find(a=>a.id===t.nav.defaultTeleport).floor,this.center=new F(this.frame.x,this.elevation,this.frame.z),this.zoom=1,this.tilt=!1,this.ray=new xl,this.fixed=t.fixed,this.furniture=new bn,this.scene.add(this.fixed,this.furniture),this.nodes=new Map,this.templates=new Map,this.finishes=new Map,this.parts=[],this.frames=0,this.sample=0,this.registerFixed(this.fixed,(r=t.detail)==null?void 0:r.slots),t.furniture&&this.attachFurniture(t.furniture),this.shade=Bf(n,this.scene,this.eye),this.selection=new lM(!!this.shade),this.scene.add(this.selection);const s=matchMedia("(pointer:coarse)").matches||!this.shade;this.light=BM(n,this.scene,t,s,va,!!this.shade),this.shade?this.trace=fM(this,s,va):this.traceIssue="This browser couldn’t create the floating-point buffers needed for path tracing.",this.contacts=mM(this.scene,t.nav.floors,s),n.info.autoReset=!1,this.scene.updateMatrixWorld(!0),this.scene.matrixWorldAutoUpdate=!1,this.occlusion=new jh(t.nav,this.fixed)}registerFixed(e,t){this.traverseMeshes(e,(n,s)=>{var c,u;const r=n.userData.houseCollection||n.userData.floorId||n.userData.browserCeiling?n.userData:n.parent.userData,a=n.material;n.userData.traceSlot=(t==null?void 0:t[s])??s;const o=a.userData.paintId??"fixed:"+n.userData.traceSlot;n.userData.finish=o,n.material=a.clone(),(u=(c=this.light)==null?void 0:c.illuminate)==null||u.call(c,n.material,n),this.finishes.has(o)||this.finishes.set(o,[]),this.finishes.get(o).push(n),this.design&&la(n,this.design);const l=r.browserCeiling||r.floorId==="roof";this.parts.push({mesh:n,floor:r.floorId,ceiling:l})})}attachDetails(e){var t,n,s;(t=this.trace)==null||t.invalidate(),this.registerFixed(e,this.data.detail.lateSlots),this.fixed.add(e),(s=(n=this.light).invalidate)==null||s.call(n),e.updateMatrixWorld(!0),this.occlusion=new jh(this.data.nav,this.fixed),this.occlusion.sync(this.furniture),this.visibility(),this.data.detail=null}prepare(){var e,t;if(!((e=this.data)!=null&&e.recovering)){this.selection.setMeshes([this.parts[0].mesh]);try{(t=this.shade)==null||t.prepare(),this.renderer.compile(this.scene,this.eye)}finally{this.renderer.setRenderTarget(null),this.selection.setMeshes([])}this.furniture.children.some(n=>n.model)&&(this.renderer.shadowMap.needsUpdate=!0)}}traverseMeshes(e,t){let n=0;e.traverse(s=>{if(!s.isMesh)return;const r=s.material;s.castShadow=!r.transparent,s.receiveShadow=!0,r.transparent&&(r.depthWrite=!1,r.forceSinglePass=!0);for(const a of["map","normalMap","roughnessMap"])r[a]&&(r[a].anisotropy=4);__(s),t(s,n++)})}mount(e,t){const n=this.templates.get(t.source);if(!n||e.model)return;const s=n.clone();s.position.setScalar(0),s.rotation.y=0,delete s.userData.itemId,s.traverse(r=>{var a,o;r.isMesh&&(r.material=r.material.clone(),r.userData.instance=t.id,(o=(a=this.light)==null?void 0:a.illuminate)==null||o.call(a,r.material,r),la(r,t))}),e.add(s),e.model=s}unmount(e){e.model&&(e.model.removeFromParent(),e.model.traverse(t=>{t.isMesh&&t.material.dispose()}),e.model=null)}attachFurniture(e,t){var s;const n=new Map;if(e.traverse(r=>{const a=r.userData.itemId;if(a){if(!this.catalog.has(a)||n.has(a)||this.templates.has(a))throw Error("Unexpected furniture source: "+a);n.set(a,r)}}),t&&(n.size!==t.length||t.some(r=>!n.has(r))))throw Error("Incomplete furniture group");for(const r of n.values())r.removeFromParent();for(const[r,a]of n)this.traverseMeshes(a,(o,l)=>{o.userData.finish="part:"+l}),this.templates.set(r,a);if(this.design){for(const r of this.design.pieces){if(!n.has(r.source))continue;const a=this.nodes.get(r.id);this.mount(a,r),a.updateWorldMatrix(!0,!0)}this.refreshFurniture(),n.has((s=this.nodes.get(this.selected))==null?void 0:s.userData.itemId)&&this.select(this.selected)}}releaseFurniture(e){var r,a;const t=new Set(e);for(const o of[this.selected,(r=this.pin)==null?void 0:r.instance]){const l=this.nodes.get(o);if(l&&(t.has(l.userData.itemId)||t.has((a=l.parent)==null?void 0:a.userData.itemId)))return!1}for(const o of this.design.pieces)t.has(o.source)&&this.unmount(this.nodes.get(o.id));const n=new Set;function s(o,l){o.traverse(c=>{if(c.isMesh){l(c.geometry),l(c.material);for(const u of Object.values(c.material))u!=null&&u.isTexture&&!u.userData.studioTile&&l(u)}})}for(const o of t){const l=this.templates.get(o);l&&(s(l,c=>n.add(c)),this.templates.delete(o))}for(const o of this.templates.values())s(o,l=>n.delete(l));for(const o of n)o.dispose();return this.refreshFurniture(),!0}refreshFurniture(){var e,t,n;(e=this.trace)==null||e.invalidate(),(n=(t=this.light)==null?void 0:t.invalidateReflection)==null||n.call(t),this.occlusion.sync(this.furniture),this.dirty=this.contactsDirty=!0,this.shadowDue||(this.shadowDue=performance.now()+150),this.templates.size===this.catalog.size&&(this.renderer.shadowMap.needsUpdate=!0)}sync(e){var s;const t=((s=this.design)==null?void 0:s.pieces.length)!==e.pieces.length||e.pieces.some((r,a)=>{const o=this.design.pieces[a];return o.id!==r.id||o.source!==r.source||o.parent!==r.parent||o.angle!==r.angle||r.p.some((l,c)=>l!==o.p[c])});if(this.design=e,!t){this.paint(e);return}const n=new Map(e.pieces.map(r=>[r.id,r.source]));for(const[r,a]of this.nodes)a.userData.itemId!==n.get(r)&&(a.removeFromParent(),this.unmount(a),this.nodes.delete(r));for(const r of e.pieces){let a=this.nodes.get(r.id);a||(a=new bn,a.userData.itemId=r.source,this.mount(a,r),this.nodes.set(r.id,a)),a.position.fromArray(r.p),a.rotation.y=r.angle}for(const r of e.pieces){const a=this.nodes.get(r.id),o=r.parent?this.nodes.get(r.parent):this.furniture;a.parent!==o&&o.add(a)}this.furniture.updateMatrixWorld(!0),this.occlusion.sync(this.furniture),this.placements=e.pieces.map(r=>{const a=this.nodes.get(r.id),o=this.catalog.get(r.source);return{...Nc(a,o.size),id:r.id,source:r.source,parent:r.parent,name:pr(r.source)}}),this.blocks=[...this.walls,...this.placements.filter(r=>r.top-r.y>.1)],this.paint(e),this.visibility()}paint(e){var t,n,s,r,a,o;(t=this.trace)==null||t.invalidate(),(s=(n=this.light)==null?void 0:n.invalidateReflection)==null||s.call(n);for(const l of this.finishes.values())for(const c of l)la(c,e)&&((a=(r=this.light)==null?void 0:r.invalidate)==null||a.call(r));for(const l of e.pieces)(o=this.nodes.get(l.id).model)==null||o.traverse(c=>{c.isMesh&&la(c,l)});this.dirty=!0}preview(e,t,n){var r,a,o,l,c;if(!e)return;(r=this.trace)==null||r.invalidate();const s=e.instance?[e.mesh]:this.finishes.get(e.finish);for(const u of s)Vf(u,t,n);e.instance?(o=(a=this.light)==null?void 0:a.invalidateReflection)==null||o.call(a):(c=(l=this.light)==null?void 0:l.invalidate)==null||c.call(l),this.dirty=!0}originalColor(e){const t=e.mesh.material,n=va(rf(t));return"#"+(t.base??t.color).clone().multiply(n).getHexString()}itemCenter(e){const t=this.nodes.get(e),n=this.catalog.get(t.userData.itemId).size[2];return t.localToWorld(new F(0,n/2,0))}primaryPart(e){let t,n=-1;const s=new F;return this.nodes.get(e).traverse(r=>{if(!r.isMesh||r.userData.instance!==e||r.material.transparent)return;r.geometry.boundingBox.getSize(s);const a=s.x*s.y+s.y*s.z+s.x*s.z;a>n&&(n=a,t=r)}),t?this.describe(t,this.itemCenter(e)):null}mark(e,t){if(this.pin=e,e){const n=e.instance?t.map(s=>s.mesh):this.parts.filter(({mesh:s})=>s.userData.finish===e.finish).map(({mesh:s})=>s);this.selection.setMeshes(n)}else this.selected||this.selection.setMeshes([]);this.dirty=!0}positionTools(){const e=this.pin,t=this.selected,n=document.getElementById("grip"),s=document.getElementById("marker");if(t||(n.hidden=!0),e||(s.hidden=!0),!e&&!t)return;const r=e?e.mesh.localToWorld(e.local.clone()):this.itemCenter(t);r.project(this.camera);const a=e?s:n;if(a.hidden=Math.abs(r.z)>1||Math.abs(r.x)>1||Math.abs(r.y)>1,a.hidden)return;const o=(1+r.x)*this.canvas.clientWidth/2,l=(1-r.y)*this.canvas.clientHeight/2;a.style.left=(e?o:bt.clamp(o,25,this.canvas.clientWidth-25))+"px";let c=l;if(t&&!this.overhead){const u=this.nodes.get(t),h=this.catalog.get(u.userData.itemId).size[2],d=u.localToWorld(new F(0,h,0)).project(this.camera);c=Math.min(l,(1-d.y)*this.canvas.clientHeight/2)}a.style.top=(e?l:Math.max(88,c-40))+"px"}visibility(){for(const{mesh:e,ceiling:t,floor:n}of this.parts)e.visible=!this.overhead||!t&&(!n||n===this.floor||n==="stairs");for(const e of this.placements)e.parent||(this.nodes.get(e.id).visible=!this.overhead||Sl(this.data.nav.floors,e.y).id===this.floor);this.renderer.shadowMap.needsUpdate=!0,this.contactsDirty=!0,this.dirty=!0}setView(e,t,n=!1){const s=this.overhead!==e||e&&this.floor!==t;this.overhead=e,this.floor=t,this.camera=e?this.plan:this.eye,n&&(this.zoom=1,this.center.set(this.frame.x,this.elevation,this.frame.z)),s&&this.visibility(),this.resize()}get elevation(){return this.data.nav.floors.find(e=>e.id===this.floor).elevation}resize(){const{clientWidth:e,clientHeight:t}=this.canvas;if(!e||!t)return;const n=matchMedia("(pointer:coarse)").matches,s=n?Math.max(1.6,Math.min(2,Math.sqrt(14e5/(e*t)))):1.6;this.fullRatio=this.data.recovering?Math.min(1,Math.sqrt(9e5/(e*t))):Math.min(devicePixelRatio,s,Math.sqrt(21e5/(e*t))),this.motionRatio=n?Math.min(this.fullRatio,1.2):this.fullRatio,this.lastMotion=-1/0,this.moving=!1;const r=this.renderer.getSize(new Be);(r.x!==e||r.y!==t||this.renderer.getPixelRatio()!==this.fullRatio)&&this.renderer.setDrawingBufferSize(e,t,this.fullRatio);const a=this.pin||this.selected?Math.max(t,this.canvas.parentElement.clientHeight):t,o=e/a,l=2*Math.atan(Math.tan(bt.degToRad(25.5))/o);this.eye.fov=bt.clamp(bt.radToDeg(l),63,92);const c=bt.clamp((.72-o)/2,0,.115);if(this.eye.setViewOffset(e,a,0,a*c,e,t),!this.overhead&&a>t){this.eye.updateMatrixWorld();const h=(1-(this.pin?this.pin.mesh.localToWorld(this.pin.local.clone()):this.itemCenter(this.selected)).project(this.eye).y)*t/2,d=bt.clamp(h-t*.78,0,a-t);d&&this.eye.setViewOffset(e,a,0,a*c+d,e,t)}this.updatePlan()}updatePlan(e=!1){const t=this.canvas.clientWidth,n=this.canvas.clientHeight,s=document.getElementById("inspector"),r=matchMedia("(max-width: 700px) and (orientation: portrait)").matches,a=!r&&!s.hidden?s.offsetWidth+24:0,o=r||t-a<n*.88,l=Math.max(180,t-a-60),c=Math.max(150,n-(n<580?120:195)),{width:u,depth:h,home:d}=this.frame,f=Math.min(l/(o?u:h),c/(o?h:d?9.2:u))*this.zoom,m=this.plan;Object.assign(m,{left:-(t-a)/2/f,right:(t+a)/2/f,top:(n/2-5)/f,bottom:-(n/2+5)/f}),m.up.set(o?0:-1,0,o?-1:0),m.position.copy(this.center).addScaledVector(m.up,this.tilt?-10:0),m.position.y+=24,m.lookAt(this.center),m.updateProjectionMatrix(),m.updateMatrixWorld(),this.moving=e,this.dirty=!0}requestMotionFrame(){this.moving=!0,this.dirty=!0}pointer(e,t){const n=this.canvas.getBoundingClientRect();return this.camera.updateMatrixWorld(),this.ray.setFromCamera({x:(e-n.left)/n.width*2-1,y:1-(t-n.top)/n.height*2},this.camera),this.ray}plane(e,t,n){const r=this.pointer(e,t).ray.intersectPlane(new kn(new F(0,1,0),-n),new F);return r&&r.distanceTo(this.camera.position)<55?r:null}pick(e,t){const s=this.pointer(e,t).intersectObjects([this.fixed,this.furniture],!0);for(const{object:r,point:a}of s){if(!r.visible||r.material.transparent)continue;let o=!0;for(let l=r.parent;l;l=l.parent)l.visible||(o=!1);if(o)return this.describe(r,a)}return null}describe(e,t){var l;const{finish:n,instance:s}=e.userData,r=e.material,a=((l=r.userData.paintId)==null?void 0:l.replace(/^(main|lower)_/,"").replaceAll("_"," ").replace("."," · "))??r.userData.sourceMaterial??r.name,o=e.worldToLocal(t.clone());return{mesh:e,finish:n,instance:s,point:t,local:o,name:xf(a.replace(/^Photos? (2026-04 )?- /,""))}}feedback(e,t=this.nodes.get(e)){const n=this.catalog.get(t.userData.itemId),s=Nc(t,n.size),r=t.parent.userData.itemId?this.placements.find(o=>this.nodes.get(o.id)===t.parent):null;if(r&&Ri(r,s.x,s.z)>.001)return"Outside support";if(!r||r.source==="family_bookcase"||r.source==="family_sofa")for(const o of[-1,1])for(const l of[-1,1]){const c=s.x+o*s.hw*s.c+l*s.hd*s.s,u=s.z-o*s.hw*s.s+l*s.hd*s.c;if(r){if(Ri(r,c,u)>.001)return"Overhangs support"}else if(!Number.isFinite(this.data.ground.height(c,u,this.elevation,.12)))return"Beyond floor edge"}if(this.walls.some(o=>ci(s,o)))return"Overlaps a wall or fixture";const a=this.placements.find(o=>o.id!==e&&o.parent!==e&&o!==r&&ci(s,o,.02));return a?"Overlaps "+a.name.toLowerCase():""}previewTransform(e){var t,n,s;(t=this.trace)==null||t.invalidate(),(s=(n=this.light)==null?void 0:n.invalidateReflection)==null||s.call(n),e.updateMatrixWorld(!0),this.renderer.shadowMap.needsUpdate=!0,this.contactsDirty=!0,this.requestMotionFrame()}select(e){this.contactsDirty=!0,this.selected=e;const t=e?this.feedback(e):"",n=e?this.nodes.get(e).getObjectsByProperty("isMesh",!0).filter(s=>s.userData.instance===e&&!s.material.transparent):[];return this.selection.setMeshes(n,!!e,!!t),this.dirty=!0,t}render(e=!0,t=0){var f,m,v;const n=this.renderer;this.shadowDue&&(n.shadowMap.needsUpdate||performance.now()>=this.shadowDue)&&(this.shadowDue=0,n.shadowMap.needsUpdate=!0,this.dirty=!0);const s=!((f=this.data)!=null&&f.recovering)&&this.shade,r=s&&!this.comparing,a=((m=this.trace)==null?void 0:m.enabled)&&r&&!this.overhead,o=t||this.fullRatio;if(!this.dirty&&(!r||this.sample===ni)&&n.getPixelRatio()===o)return a&&this.canvas.dataset.complete&&(t||performance.now()>=this.stillAt+350)?this.trace.tick(!!t):void 0;const l=performance.now();if(this.dirty)(v=this.trace)==null||v.reset(!!a),this.sample=0,this.stillAt=t?l:l+160;else{if(l<this.stillAt)return;r&&this.sample++}const c=l-this.lastMotion,u=!t&&!this.comparing&&this.moving&&c<160?this.motionRatio:o,h=s?o:u;h!==n.getPixelRatio()&&n.setDrawingBufferSize(this.canvas.clientWidth,this.canvas.clientHeight,h),this.lastMotion=this.moving?l:-1/0,this.moving=!1,this.dirty=!1,this.light.update(this.floor,this.overhead,this.eye,this.lighting,this.sunPosition,this.sample),this.contactsDirty&&(this.contacts(this.placements,this.nodes),this.contactsDirty=!1),this.occlusion.update(this.eye.position,this.overhead||n.shadowMap.needsUpdate),n.info.reset(),this.sample===1&&!this.overhead&&!this.data.detail&&(this.selection.visible=!1,this.light.reflect(this.eye,this.data.nav.floors.find(b=>b.id===this.floor),this.lighting,this.furniture,!!a));const d=!!(t&&a&&this.sample);if(d&&this.light.photoSample(this.sample),this.selection.show(e),s?s(this.camera,this.selection,u<o?u:0,this.sample,a,d):n.render(this.scene,this.camera),this.positionTools(),this.frames++,this.canvas.dataset.stats=JSON.stringify({ao:!!s,engine:this.data.ground.engine,frames:this.frames,sample:this.sample,zoom:this.zoom,calls:n.info.render.calls,triangles:n.info.render.triangles,cpu:performance.now()-l,ratio:u}),t&&!a&&(!r||this.sample===ni))return 1}}const Ke=i=>document.getElementById(i),en={x:16,y:32,width:420,height:196};function Jh(i){return new lg().setFromPoints(i.polygon.map(([e,t])=>new Be(e,t)))}class ZM{constructor(e,t){var h,d,f,m;this.world=e,this.nav=e.data.nav;const n=e.frame;this.mapScale=n.home?21:Math.min((en.width-16)/n.depth,(en.height-16)/n.width);const s=n.home?47:en.x+en.width/2+this.mapScale*n.z,r=n.home?129:en.y+en.height/2-this.mapScale*n.x;this.planX=v=>s-this.mapScale*v,this.planY=v=>r+this.mapScale*v,this.mapPoint=(v,b)=>[(b-r)/this.mapScale,(s-v)/this.mapScale],this.onJump=t,this.keys=new Set,this.stick={x:0,y:0},this.feet=[0,0,0],this.lastMap=-1/0;const a=Ke("lookSpeed"),o="house-studio-look-speed";try{const v=localStorage.getItem(o);v!==null&&(a.value=v)}catch{}const l=()=>{this.lookSpeed=a.valueAsNumber/100,Ke("speedValue").value=a.value+"%",Ke("resetSpeed").disabled=a.value===a.defaultValue};l(),a.oninput=l,a.onchange=()=>{try{localStorage.setItem(o,a.value)}catch{}},Ke("resetSpeed").onclick=()=>{a.value=a.defaultValue,l(),a.onchange()};const c=Ke("rooms");c.setAttribute("aria-label","Go to room"),c.querySelector("header h2").insertAdjacentHTML("afterend",`<label id="roomFind">${Pi("search")}
        <input id="roomSearch" type="search" enterkeyhint="go" autocomplete="off"
          aria-controls="places" aria-label="Find a room on either floor" placeholder="Search both floors">
      </label>`),Ke("levels").insertAdjacentHTML("afterend",`<canvas id="roomMap" width="${2*en.width}" height="${2*en.height}"
        aria-label="Tap a room on the map or choose its name below."></canvas>`);const u=[...this.nav.floors].sort((v,b)=>b.elevation-v.elevation);Ke("levels").hidden=u.length===1,Ke("levels").replaceChildren(...u.map(({id:v,name:b})=>{const p=document.createElement("button");return p.dataset.floor=v,p.textContent=b,p})),Ke("stairs").hidden=!((h=this.nav.stairs)!=null&&h.mainExit)||!((d=this.nav.stairs)!=null&&d.lowerEntry),Ke("rear").hidden=!((f=this.nav.rearStairs)!=null&&f.mainExit)||!((m=this.nav.rearStairs)!=null&&m.lowerEntry),u.length!==2&&(Ke("roomSearch").placeholder="Search rooms",Ke("roomSearch").setAttribute("aria-label","Find a room")),Ke("roomSearch").oninput=()=>this.showPlaces(),Ke("roomSearch").onkeydown=v=>{if(v.key!=="Enter"||v.isComposing)return;v.preventDefault();const b=Ke("places").querySelectorAll("button");b.length===1?b[0].click():v.target.blur()},Ke("location").onclick=()=>this.menu(Ke("rooms").hidden),Ke("rooms").querySelector("[data-close]").onclick=()=>this.menu(!1),Ke("mapToggle").onclick=()=>{Ke("mapBox").classList.toggle("folded")||this.drawMap()},Ke("map").onclick=v=>{const b=Ke("map").getBoundingClientRect(),[p,S]=this.mapPoint((v.clientX-b.x)*440/b.width,(v.clientY-b.y)*250/b.height),x=this.roomAt(p,S),g=this.nav.teleports.find(_=>_.id===(x==null?void 0:x.id));g?this.jump(g):this.menu(!0)};for(const v of Ke("levels").children)v.onclick=()=>{const b=v.dataset.floor;this.world.overhead?(this.onJump(),this.world.setView(!0,b,!0),this.update()):this.world.floor!==b&&this.jump(this.start(b)),this.menu(!0)};Ke("stairs").onclick=()=>this.stairs("stairs"),Ke("rear").onclick=()=>this.stairs("rearStairs"),Ke("home").onclick=()=>this.reset(),Ke("angle").onclick=()=>{e.tilt=!e.tilt,e.updatePlan()},Ke("plus").onclick=()=>this.scale(1.28),Ke("minus").onclick=()=>this.scale(1/1.28)}place(e){return this.nav.teleports.find(t=>t.id===e)}start(e){const t=this.place(this.nav.defaultTeleport);return!e||t.floor===e?t:this.nav.teleports.find(n=>n.floor===e)}checkpoint(){const e=this.world;return{feet:this.feet,pitch:e.eye.rotation.x,yaw:e.eye.rotation.y,lastRoom:this.lastRoom,floor:e.floor,lighting:e.lighting,sun:e.sunPosition,plan:e.overhead&&{center:e.center.toArray(),zoom:e.zoom,tilt:e.tilt}}}resume(e){const t=this.world;this.lastRoom=e.lastRoom,this.feet=e.feet,t.eye.position.fromArray(this.feet),t.eye.position.y+=this.nav.eyeHeight,t.eye.rotation.set(e.pitch,e.yaw,0,"YXZ"),t.lighting=e.lighting,t.sunPosition=e.sun,this.view(!!e.plan,e.floor),e.plan&&(t.center.fromArray(e.plan.center),t.zoom=e.plan.zoom,t.tilt=e.plan.tilt,t.updatePlan(),this.labelPlan())}reset(){this.world.overhead?(this.world.tilt=!1,this.world.setView(!0,this.world.floor,!0)):this.jump(this.place(this.lastRoom)??this.start(this.world.floor))}menu(e){if(Ke("rooms").hidden=!e,Ke("location").setAttribute("aria-expanded",e),!!e){this.stop();for(const t of Ke("levels").children)t.setAttribute("aria-pressed",t.dataset.floor===this.world.floor);Ke("roomSearch").value="",this.showPlaces()}}choose(e){this.jump(e,this.world.overhead),this.chosenRoom=e.id}showPlaces(){const e=Ke("roomSearch").value.trim().toLowerCase(),t=e.split(/\s+/),n=this.nav.teleports.filter(r=>{if(!e)return r.floor===this.world.floor;const a=(r.name+" "+r.floor+" floor").toLowerCase();return t.every(o=>a.includes(o))});Ke("rooms").classList.toggle("filtering",!!e);const s=Ke("places");s.replaceChildren(...n.map((r,a)=>{const o=document.createElement("button");if(o.textContent=r.name,o.dataset.room=r.id,o.dataset.number=a+1,e){const l=document.createElement("small");l.textContent=this.nav.floors.find(c=>c.id===r.floor).name,o.append(l)}return r.floor===this.world.floor&&r.name===Ke("room").textContent&&(o.className="current",o.setAttribute("aria-current","location"),o.insertAdjacentHTML("beforeend",Pi("check"))),o.onclick=()=>this.choose(r),o})),n.length||(s.textContent="No rooms found"),s.scrollTop=0,!e&&Ke("roomMap").offsetWidth&&this.drawRoomMap(n)}stairs(e){const t=this.nav[e];if(!(t!=null&&t.mainExit)||!(t!=null&&t.lowerEntry))return;const n=e==="stairs",s=Math.abs(this.world.elevation-t.mainExit[1])<Math.abs(this.world.elevation-t.lowerEntry[1]),[r,a,o]=s?t.mainExit:t.lowerEntry,l=s?n?1:0:n?.35:-1,c=s?n?0:-1:n?-1:0;this.jump({floor:this.world.floor,position:[r,a+this.nav.eyeHeight,o],lookAt:[r+l,a+(s?.78:1.45),o+c]})}jump(e,t=!1){this.chosenRoom=null,this.stop(),this.menu(!1),this.onJump();const n=this.world,[s,r,a]=e.position,o=r-this.nav.eyeHeight;let l=[s,o,a];if(e.id&&!Ra(n.blocks,s,o,a))e:for(let c=1;c<=12;c++)for(let u=0;u<16;u++){const h=u*Math.PI/8,d=s+c*.1*Math.cos(h),f=a+c*.1*Math.sin(h),m=n.data.ground.height(d,f,o,.06);if(Number.isFinite(m)&&Ra(n.blocks,d,m,f)){l=[d,m,f];break e}}this.feet=l,this.lastRoom=e.id,n.eye.position.fromArray(l),n.eye.position.y+=this.nav.eyeHeight,n.eye.lookAt(...e.lookAt),this.view(t,e.floor),t&&this.frameRoom(e)}frameRoom(e){const t=this.world,n=this.currentFloor.rooms.find(s=>s.id===e.id);if(n){const s=Jh(n),r=s.getCenter(new Be);t.center.set(r.x,t.elevation,r.y);const a=s.getSize(new Be),{width:o,depth:l,home:c}=t.frame;t.zoom=bt.clamp(Math.min((c?10:o)/a.x,(c?17:l)/a.y),2,4)}else t.center.set(e.position[0],t.elevation,e.position[2]),t.zoom=2.1;t.updatePlan(),this.labelPlan()}view(e,t=this.world.floor){if(this.stop(),this.menu(!1),!e&&Uc(this.nav,this.feet).floor.id!==t){this.jump(this.start(t));return}const n=this.world;n.setView(e,t,e&&!n.overhead),Ke("app").dataset.view=e?"plan":"walk",this.update(),n.canvas.focus({preventScroll:!0})}enter(e,t){const n=this.world,s=n.plane(e,t,n.elevation);if(!s)return;const r=n.data.ground.height(s.x,s.z,n.elevation,.08);if(!Number.isFinite(r))return!1;const a=n.eye.getWorldDirection(new F);return this.jump({floor:n.floor,position:[s.x,r+this.nav.eyeHeight,s.z],lookAt:[s.x+a.x,r+1.5,s.z+a.z]}),!0}scale(e,t,n){const s=this.world,r=t!=null&&s.plane(t,n,s.elevation);if(s.zoom=bt.clamp(s.zoom*e,.65,10),s.updatePlan(!0),r){const a=s.plane(t,n,s.elevation);a&&s.center.add(r.sub(a)),s.updatePlan(!0)}}look(e,t){const n=this.world;n.eye.rotation.y-=e*this.lookSpeed,n.eye.rotation.x=bt.clamp(n.eye.rotation.x-t*this.lookSpeed,-1.42,1.42),n.requestMotionFrame()}walk(e,t){const n=this.world,s=n.eye.rotation.y,r=Math.cos(s),a=Math.sin(s);this.feet=sy(this.feet,t*r-e*a,-e*r-t*a,n.data.ground),n.eye.position.x=this.feet[0],n.eye.position.z=this.feet[2],n.requestMotionFrame()}stop(){this.keys.clear(),this.stick.x=this.stick.y=0,Ke("joystick").firstElementChild.style.transform=""}tick(e,t){const n=this.world,s=c=>+this.keys.has(c),r=s("KeyW")-s("KeyS")-this.stick.y,a=s("KeyD")-s("KeyA")+this.stick.x,o=s("ArrowRight")-s("ArrowLeft"),l=s("ArrowDown")-s("ArrowUp");if(n.overhead){if(a||r||o||l){const c=n.plan,u=e*6/n.zoom;n.center.addScaledVector(c.up,(r-l)*u),n.center.addScaledVector(new F().setFromMatrixColumn(c.matrixWorld,0),(a+o)*u),n.updatePlan(!0)}n.dirty&&this.labelPlan()}else{if((o||l)&&this.look(o*e*1.6,l*e*1.3),r||a){const u=(s("ShiftLeft")||s("ShiftRight")?2.45:1.45)*e/Math.max(1,Math.hypot(r,a));this.walk(r*u,a*u)}const c=this.feet[1]+this.nav.eyeHeight;Math.abs(c-n.eye.position.y)>.001&&(n.eye.position.y=bt.damp(n.eye.position.y,c,16,e),n.requestMotionFrame()),n.dirty&&(this.mapPending=!0),this.mapPending&&t-this.lastMap>80&&(this.update(),this.lastMap=t,this.mapPending=!1)}}update(){const e=this.world,t=Uc(this.nav,this.feet);e.overhead||(e.floor=t.floor.id),this.currentFloor=this.nav.floors.find(r=>r.id===e.floor);const n=this.place(this.lastRoom),s=n&&Math.hypot(this.feet[0]-n.position[0],this.feet[2]-n.position[2])<.35;e.overhead?this.labelPlan():Ke("room").textContent=s?n.name:t.name,Ke("floor").textContent=this.currentFloor.name,Ke("view").dataset.feet=JSON.stringify(this.feet),!e.overhead&&Ke("map").offsetWidth&&this.drawMap()}get focusedRoom(){const e=this.world;if(e.overhead&&e.zoom<1.9)return null;const{x:t,z:n}=e.overhead?e.center:e.eye.position;return this.roomAt(t,n)}roomAt(e,t){return this.currentFloor.rooms.findLast(n=>Ai(e,t,n.polygon))}labelPlan(){var t;const e=((t=this.focusedRoom)==null?void 0:t.name)??"Floor layout";Ke("room").textContent!==e&&(Ke("room").textContent=e)}drawRoomMap(e){const{planX:t,planY:n}=this,s=Ke("roomMap"),r=s.getContext("2d");r.setTransform(2,0,0,2,-2*en.x,-2*en.y),this.drawFloor(r);for(const u of[this.nav.stairs,this.nav.rearStairs])if(u!=null&&u.footprint){r.save(),r.beginPath();for(const[h,d]of u.footprint)r.lineTo(t(d),n(h));r.closePath(),r.clip(),r.strokeStyle="#94a69b",r.lineWidth=1.8,r.beginPath();for(let h=0;h<540;h+=6)r.moveTo(h,0),r.lineTo(h-100,250);r.stroke(),r.restore()}const a=!this.world.overhead,o=t(this.feet[2]),l=n(this.feet[0]);a&&this.drawWalker(r);const c=e.map((u,h)=>{const d=this.currentFloor.rooms.find(x=>x.id===u.id),[f,,m]=u.position,v=d?Jh(d).getCenter(new Be):new Be(f,m);let b=t(v.y),p=n(v.x);const S=u.name===Ke("room").textContent;return a&&S&&Math.hypot(b-o,p-l)<24&&(b=o,p=l,r.save(),r.translate(b,p),r.rotate(-this.world.eye.rotation.y),r.fillStyle="#1e554a",r.beginPath(),r.moveTo(23,0),r.lineTo(9,8),r.lineTo(9,-8),r.fill(),r.restore()),r.beginPath(),r.arc(b,p,13,0,Math.PI*2),r.fillStyle=S?"#1e554a":"#ffffff",r.fill(),r.strokeStyle=S?"#ffffff":"#acbeb3",r.lineWidth=1.5,r.stroke(),r.fillStyle=S?"#ffffff":"#1e554a",r.font="bold 15px -apple-system, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(h+1,b,p+1),{place:u,x:b,y:p}});s.onclick=u=>{var S,x;const h=s.getBoundingClientRect(),d=en.x+(u.clientX-h.left)*en.width/h.width,f=en.y+(u.clientY-h.top)*en.height/h.height,[m,v]=this.mapPoint(d,f),b=c.find(g=>Math.hypot(g.x-d,g.y-f)<18);if(b)return this.choose(b.place);for(const g of["stairs","rearStairs"])if((S=this.nav[g])!=null&&S.footprint&&Ai(m,v,this.nav[g].footprint))return this.stairs(g);const p=this.place((x=this.roomAt(m,v))==null?void 0:x.id);p&&this.choose(p)}}drawMap(){const e=Ke("map").getContext("2d");this.drawFloor(e),this.drawWalker(e)}drawFloor(e){const{planX:t,planY:n}=this;e.clearRect(0,0,440,250);for(const r of this.currentFloor.rooms)e.beginPath(),r.polygon.forEach(([a,o])=>e.lineTo(t(o),n(a))),e.closePath(),e.fillStyle=r.name===Ke("room").textContent?"#b5d7c6":"#e3e7e0",e.fill();const s=this.world.data.walls.find(r=>r.id===this.currentFloor.id).walls;for(const{a:r,b:a,openings:o,thickness_m:l}of s){const c=a[0]-r[0],u=a[1]-r[1],h=Math.hypot(c,u),d=(m,v)=>{e.beginPath(),e.moveTo(t(-r[1]-u*m/h),n(r[0]+c*m/h)),e.lineTo(t(-r[1]-u*v/h),n(r[0]+c*v/h)),e.strokeStyle="#596b62",e.lineWidth=Math.max(2.6,(l??.12)*this.mapScale),e.stroke()};let f=0;for(const m of o.filter(v=>!v.sill).sort((v,b)=>v.offset-b.offset))d(f,m.offset),f=m.offset+m.width;d(f,h)}}drawWalker(e){const{planX:t,planY:n}=this,[s,,r]=this.feet;e.save(),e.translate(t(r),n(s)),e.rotate(-this.world.eye.rotation.y),e.beginPath(),e.moveTo(0,0),e.arc(0,0,51,-.56,.56),e.closePath(),e.fillStyle="#1f786645",e.fill(),e.beginPath(),e.moveTo(14,0),e.lineTo(-9,10),e.lineTo(-5,0),e.lineTo(-9,-10),e.closePath(),e.lineWidth=5,e.lineJoin="round",e.strokeStyle="white",e.stroke(),e.fillStyle="#125343",e.fill(),e.restore()}}const Vi=i=>document.getElementById(i);function $M(i,e){const t=Vi("catalog"),n=KM(i.data.items),s=new Map,r=x=>i.data.items.filter(g=>g.support===x),a=new Fa,o=new ui(-1.25,1.25,1,-1,.01,30),l=new Lt(200,160,{samples:4});l.texture.colorSpace=It,a.background=new De(15658985),a.environment=i.scene.environment,a.environmentIntensity=.45;const c=new gl(16775149,1.7);c.position.set(3,5,4),a.add(c,new fl(16777215,15192238,1.4));const u=new Set;let h=!1;const d=new IntersectionObserver(x=>{var g,_;for(const y of x){const w=y.target.dataset.id;y.isIntersecting&&!y.target.dataset.ready?i.templates.has(w)?u.add(y.target):(g=i.stream)==null||g.thumbnails.add(w):(u.delete(y.target),(_=i.stream)==null||_.thumbnails.delete(w))}f()},{root:t});function f(){!h&&u.size&&(h=!0,requestAnimationFrame(m))}i.canvas.addEventListener("webglcontextrestored",()=>{requestAnimationFrame(()=>{a.environment=i.scene.environment,f()})});function m(){if(i.renderer.getContext().isContextLost()){h=!1;return}const x=u.values().next().value;if(!x||Vi("library").hidden||Vi("inspector").hidden){h=!1,u.clear();return}u.delete(x),d.unobserve(x);const g=i.renderer,_=x.dataset.id,y=i.templates.get(_);if(!y){d.observe(x),requestAnimationFrame(m);return}const w=y.clone();w.position.set(0,0,0);for(const X of r(_))w.add(i.templates.get(X.id).clone());a.add(w);const M=new Gt().setFromObject(w),T=M.getCenter(new F),A=M.getSize(new F),P=A.z>A.x,C=/^(living_tv|living_soundbar|rear_bed|dining_chair_2)$/.test(_),N=/^(family_tv|family_console|family_soundbar|counter_chair_.*|dining_chair_3|side_bed)$/.test(_);o.position.set(P?4:2,_.endsWith("_rug")?7:2.4,P?2:4),C&&(o.position.x*=-1),N&&(o.position.z*=-1),o.position.add(T),o.lookAt(T),o.updateMatrixWorld(),M.applyMatrix4(o.matrixWorldInverse).getSize(A),o.zoom=.86*Math.min(2.5/A.x,2/A.y),o.updateProjectionMatrix();const L=g.shadowMap.needsUpdate;g.shadowMap.needsUpdate=!1,g.setRenderTarget(l),g.render(a,o);const D=new Uint8Array(32e3*4);g.readRenderTargetPixels(l,0,0,200,160,D),g.setRenderTarget(null),g.shadowMap.needsUpdate=L,a.remove(w);const k=x.getContext("2d"),z=k.createImageData(200,160);for(let X=0;X<160;X++)z.data.set(D.subarray(X*800,X*800+800),(159-X)*800);k.putImageData(z,0,0),x.dataset.ready="true",requestAnimationFrame(m)}function v({item:x,name:g}){if(s.has(x.id))return s.get(x.id);const _=document.createElement("button");_.type="button",_.dataset.add=x.id,_.innerHTML=Pi("plus");const y=document.createElement("canvas");y.width=200,y.height=160,y.dataset.id=x.id;const w=document.createElement("span");w.className="catalog-name",w.textContent=g;const M=document.createElement("small"),[T,A,P]=x.size.map(D=>Math.round(D*100));M.textContent=x.wallMounted?Math.max(T,A)+" × "+P+" cm · Wall":T+" × "+A+" cm",_.append(y,w,M);const C=x.wallMounted?M.textContent:"Footprint "+M.textContent,N=["Add "+g,x.model,C],L=r(x.id);if(L.length){const D=document.createElement("span");D.className="catalog-count",D.textContent="+"+L.length,D.title=L.length+" attached",_.append(D),N.push(D.title)}return _.title=N.filter(Boolean).join(" · "),_.setAttribute("aria-label",_.title),_.onclick=()=>e(x),s.set(x.id,_),_}let b="all",p;function S(){var _;d.disconnect(),(_=i.stream)==null||_.thumbnails.clear(),u.clear();const x=Vi("search").value.trim(),g=b+":"+x;if(g!==p){p=g;const y=n(x,b).map(v);if(t.replaceChildren(...y),!y.length){const w=document.createElement("span");w.className="catalog-empty",w.textContent="No matches. Try a different name or category.",t.append(w)}t.scrollTop=0;for(const w of Vi("categories").children)w.setAttribute("aria-pressed",w.dataset.category===b)}for(const y of t.querySelectorAll("canvas:not([data-ready])"))d.observe(y)}Vi("search").oninput=S;for(const x of Vi("categories").children)x.onclick=()=>{b=x.dataset.category,S()};return S.arrived=x=>{var g;for(const _ of x){if(!i.stream.thumbnails.delete(_))continue;const y=(g=s.get(_))==null?void 0:g.querySelector("canvas");y!=null&&y.isConnected&&!y.dataset.ready&&u.add(y)}f()},S}const Zh=.03,QM={dx:0,dz:0,label:""},$h=i=>Math.abs(i.c*i.s)<1e-6,Ms=i=>Math.abs(i.c)>.5?i.hw:i.hd,Ss=i=>Math.abs(i.c)>.5?i.hd:i.hw;function eS(i,e,t){const{id:n,source:s}=e,r=[t.x,t.y,t.z];if(!Cs(i,{id:n,source:s,p:r})||Math.abs(r[1]-t.y)>.005||i.walls.some(o=>ci(t,o))||i.placements.some(o=>o.id!==n&&o.parent!==n&&ci(t,o)))return!1;if(!i.overhead){const{x:o,y:l,z:c}=i.eye.position;if(!Ra([t],o,l-i.data.nav.eyeHeight,c))return!1}const a=(o,l)=>Number.isFinite(i.data.ground.height(o,l,i.elevation,.12));for(const o of[t.x-Ms(t),t.x+Ms(t)])for(const l of[t.z-Ss(t),t.z+Ss(t)])if(!a(o,l))return!1;return!0}function Qh(i,e,t,n){const s=d=>!d.parent&&!d.source.endsWith("_rug")&&!i.catalog.get(d.source).wallMounted,r=i.placements.find(d=>d.id===e);if(!r||!s(r)||!$h(t)||Math.abs(t.y-i.elevation)>.12)return QM;const a=d=>Uc(i.data.nav,[d.x,i.elevation,d.z]).name,o=a(t);let l=1/0,c="",u;function h(d,f){if(!$h(d)||d.top<=t.y||d.y>=t.top)return;const m=d.x-t.x,v=d.z-t.z,b=Math.abs(m)-Ms(d)-Ms(t),p=Math.abs(v)-Ss(d)-Ss(t),S=Math.max(b,p);if(S<-1e-6||S>1||Math.min(b,p)>-.04)return;if(!f){if(!s(d)||Math.abs(d.y-t.y)>.12||a(d)!==o)return;const M=Hs(t.x+m/2,t.y,t.z+v/2,Math.abs(m)+.02,Math.abs(v)+.02,.2);if(i.walls.some(T=>ci(M,T)))return}const x=f||d.name.toLowerCase();if(S<l){l=S;const M=Math.round(S*100);c=M?M+" cm to "+x:"Flush with "+x}if(!n||u&&S>=u.gap)return;const g=f?b>p:b<p,_=g?m:v;let y=_,w="Centered on ";if(f)y=Math.sign(_)*S,w="Flush with ";else if(Math.abs(_)>Zh){const M=g?Ms(d)-Ms(t):Ss(d)-Ss(t);y-=Math.sign(_)*Math.abs(M),w="Aligned with "}Math.abs(y)<=Zh+1e-6&&Math.abs(y)>1e-6&&(u={gap:S,dx:g?y:0,dz:g?0:y,label:w+x})}for(const d of i.walls)h(d,d.kind==="fixture"?"fixture":"wall");for(const d of i.placements)d.id!==e&&!d.parent&&h(d,"");if(u){const{dx:d,dz:f,label:m}=u,v={...t,x:t.x+d,z:t.z+f};if(a(v)===o&&eS(i,r,v))return{dx:d,dz:f,label:m}}return{dx:0,dz:0,label:c}}const Xe=i=>document.getElementById(i),tS=[["Whites & stone","F8F6ED EDE7D8 DFD7C9 C3B9A9 ABA99D 747971"],["Garden","DDE4D6 BECAB5 97A994 748E80 456959 23453F"],["Coast","D8E3E7 B7CBD0 87A8B9 638598 475F73 273748"],["Clay & earth","F0D9C8 E3BDA4 D99D78 BC7458 955646 633D37"]],nS=new Set("F8F6ED EDE7D8 DFD7C9 C3B9A9 ABA99D 747971 748E80 456959 638598 273748 E3BDA4 BC7458".split(" ")),ed=()=>{let i=Xe("hex").value.trim().replace(/^#/,"");return/^[0-9a-f]{3}$/i.test(i)&&(i=i.replace(/./g,"$&$&")),/^[0-9a-f]{6}$/i.test(i)?"#"+i.toUpperCase():null},td=i=>(i.material.userData.sourceMaterial??i.material.name).split(" | ")[0].replace(/ - curve mapping$/,"");function Hf(i,e){return e.instance?i.pieces.find(t=>t.id===e.instance):i}function xs(i,e){var n;const t=Hf(i,e);return{color:t==null?void 0:t.colors[e.finish],...(n=t==null?void 0:t.finishes)==null?void 0:n[e.finish]}}function jc(i,e){return e===null?{}:typeof e=="string"?{...i,color:e.toUpperCase()}:{...i,...e}}function iS(i,e,t){const n=structuredClone(i);for(const s of e){const r=Hf(n,s),{color:a,material:o,sheen:l}=jc(xs(i,s),t);a?r.colors[s.finish]=a:delete r.colors[s.finish],o||l?(r.finishes??(r.finishes={}),r.finishes[s.finish]={...o&&{material:o},...l&&{sheen:l}}):r.finishes&&(delete r.finishes[s.finish],Object.keys(r.finishes).length||delete r.finishes)}return n}function sS(i){const{map:e}=sf(i),{data:t,width:n,height:s}=e.image,r=document.createElement("canvas");r.width=n,r.height=s;const a=r.getContext("2d"),o=a.createImageData(n,s),l=Fs[i].color.slice(1).match(/../g).map(c=>parseInt(c,16));for(let c=0;c<t.length;c+=4){const u=Math.sqrt(t[c]/(255*e.userData.studioMean));for(let h=0;h<3;h++)o.data[c+h]=l[h]*u;o.data[c+3]=255}return a.putImageData(o,0,0),r}class rS{constructor(e,t,n){this.w=e,this.store=t,this.recent=[];for(const[r,a]of tS){const o=document.createElement("div");o.className="colors",o.setAttribute("aria-label",r),o.setAttribute("role","group");for(const l of a.split(" ")){const c=this.swatch("#"+l,r);nS.has(l)&&(c.className="quick"),o.append(c)}Xe("swatches").append(o)}this.setupPalette(),Xe("materialTab").onclick=()=>this.materials(!0),Xe("colorTab").onclick=()=>this.materials(!1),Xe("clearTint").onclick=()=>this.apply({color:null}),Xe("matching").onchange=()=>{this.w.mark(this.pick,this.targets),this.sync()},Xe("color").oninput=()=>{this.show(Xe("color").value),this.preview(Xe("color").value)},Xe("color").onchange=()=>this.apply(Xe("color").value),Xe("hex").onfocus=()=>Xe("hex").select(),Xe("hex").oninput=()=>{const r=ed();r&&(Xe("color").value=r),this.preview(r??void 0)},Xe("hex").onkeydown=r=>{r.key==="Enter"&&Xe("apply").click(),r.key==="Escape"&&(r.stopPropagation(),this.sync(),e.canvas.focus())},Xe("hex").onblur=()=>this.preview(),Xe("apply").onclick=()=>{const r=ed();if(!r){n("Use 3 or 6 hex digits, like #748E80"),Xe("hex").focus();return}this.apply(r),e.canvas.focus()};const s=Xe("compare");s.onpointerdown=r=>{s.setPointerCapture(r.pointerId),this.preview(null)},s.onlostpointercapture=s.onblur=s.onkeyup=()=>this.preview(),s.onkeydown=r=>{(r.code==="Space"||r.code==="Enter")&&this.preview(null)},Xe("resetColor").onclick=()=>this.apply(null)}materials(e){if(e&&!Xe("textures").childElementCount){for(const t of Object.keys(Fs))Xe("textures").append(this.option("material",t));for(const t of Object.keys(yl))Xe("sheens").append(this.option("sheen",t))}Xe("materialTab").setAttribute("aria-pressed",String(e)),Xe("colorTab").setAttribute("aria-pressed",String(!e)),Xe("swatches").hidden=Xe("moreColors").hidden=e,Xe("materials").hidden=!e,this.sync()}option(e,t){const n=document.createElement("button");return n.dataset[e]=t,e==="material"&&n.append(sS(t)),n.append(t[0].toUpperCase()+t.slice(1)),n.onclick=()=>this.apply({[e]:n.getAttribute("aria-pressed")==="true"?null:t}),n.onpointerenter=s=>{s.pointerType==="mouse"&&this.preview({[e]:t})},n.onpointerleave=s=>{s.pointerType==="mouse"&&this.preview()},n.onblur=()=>this.preview(),n}setupPalette(){const e=Xe("swatches"),t=Xe("moreColors");t.onclick=()=>{const a=t.getAttribute("aria-expanded")!=="true";t.setAttribute("aria-expanded",String(a)),t.querySelector("span").textContent=a?"Fewer":"All 24"};let n;const s=a=>{const o=e.getBoundingClientRect(),l=(a.clientX-o.left)/o.width,c=(a.clientY-o.top)/o.height,u=l>=0&&l<1&&c>=0&&c<1?n.colors[Math.floor(c*(n.colors.length/6))*6+Math.floor(l*6)]:null;u!==n.cell&&(n.cell=u,this.preview(u==null?void 0:u.dataset.color),this.show((u==null?void 0:u.dataset.color)??n.original))},r=a=>{if(!n)return;const{cell:o,original:l}=n;n=null,a&&o?this.apply(o.dataset.color):(this.show(l),this.preview())};e.onpointerdown=a=>{if(a.pointerType==="mouse"||!a.isPrimary||!a.target.closest("[data-color]"))return;e.setPointerCapture(a.pointerId);const o=[...e.querySelectorAll("button")].filter(l=>l.offsetWidth);n={id:a.pointerId,original:Xe("color").value,colors:o},s(a)},e.onpointermove=a=>{a.pointerId===(n==null?void 0:n.id)&&s(a)},e.onpointerup=a=>{a.pointerId===(n==null?void 0:n.id)&&(s(a),r(!0))},e.onlostpointercapture=e.onpointercancel=a=>{a.pointerId===(n==null?void 0:n.id)&&r(!1)},window.addEventListener("blur",()=>r(!1)),document.addEventListener("pointerdown",a=>{n&&n.id!==a.pointerId&&r(!1)},!0)}swatch(e,t){const n=document.createElement("button");return n.style.background=e,n.dataset.color=e,n.title=t+" "+e,n.setAttribute("aria-label",n.title),n.onpointerenter=s=>{s.pointerType==="mouse"&&this.preview(e)},n.onpointerleave=s=>{s.pointerType==="mouse"&&this.preview()},n.onblur=()=>this.preview(),n.onclick=()=>this.apply(e),n}select(e){if(this.preview(),this.pick=e,this.matches=[],e!=null&&e.instance){this.w.nodes.get(e.instance).traverse(r=>{r.isMesh&&r.userData.instance===e.instance&&r!==e.mesh&&td(r)===td(e.mesh)&&this.matches.push({mesh:r,instance:e.instance,finish:r.userData.finish})});const{current:n}=this.store.history,s=xs(n,e);Xe("matching").checked=this.matches.every(r=>{const a=xs(n,r);return s.color===a.color&&s.material===a.material&&s.sheen===a.sheen})}const t=this.pending;if(this.pending=null,e&&t&&this.apply(t),!e&&!Xe("materials").hidden)return this.materials(!1);this.sync()}get targets(){return this.pick?Xe("matching").checked?[this.pick,...this.matches]:[this.pick]:[]}preview(e){for(const t of this.targets){const n=jc(xs(this.store.history.current,t),e);this.w.preview(t,n.color,n)}}show(e){const t=e.toUpperCase();Xe("hex").value=t,Xe("color").value=t.toLowerCase();for(const n of Xe("paint").querySelectorAll("[data-color]"))n.setAttribute("aria-pressed",String(n.dataset.color===t));Xe("marker").style.background=t}sync(){var u;const e=this.pick,{current:t}=this.store.history,n=e?xs(t,e):this.pending??{},s=e?this.targets.map(h=>xs(t,h)):[n],r=n.color??((u=Fs[n.material])==null?void 0:u.color),a=Xe("finish");if(a.textContent=e?e.name.split(" | ")[0].replace(/^(August 2026 |January |Listing - )/,"").replace(/^(Left|Right) side$/,"$1 wall").replace(/^Deeper russet continuous pleated cushion$/i,"Pleated fabric"):this.pending?"Tap a surface to apply "+(n.material??n.color??n.sheen):"Select a surface or choose a finish",e!=null&&e.mesh.material.userData.paintId){const h=document.createElement("small");h.textContent="Wall face · all sections on this side",a.append(h)}Xe("match").hidden=!this.matches.length,Xe("match").lastElementChild.textContent="Match "+(this.matches.length+1)+" parts";const o=s.some(h=>h.color||h.material||h.sheen);Xe("compare").disabled=!e||!o,Xe("resetColor").disabled=!o;const l=!Xe("materials").hidden;Xe("clearTint").hidden=!l||!s.some(h=>h.color);for(const h of Xe("materials").querySelectorAll("button")){const d=h.dataset.material?"material":"sheen",f=s.filter(m=>m[d]===h.dataset[d]).length;h.setAttribute("aria-pressed",f&&f!==s.length?"mixed":String(f>0))}const c=[...new Set([...this.recent,...Object.values(t.colors),...t.pieces.flatMap(h=>Object.values(h.colors))].map(h=>h.toUpperCase()))].slice(0,6);Xe("used").hidden=l||!c.length,Xe("swatchHelp").hidden=l||!!c.length,Xe("recent").dataset.colors!==c.join()&&(Xe("recent").dataset.colors=c.join(),Xe("recent").replaceChildren(...c.map(h=>this.swatch(h,"Recent")))),this.show(r??(e?this.w.originalColor(e):"#829486")),this.preview()}apply(e){if(!this.pick){const s=jc(this.pending,e);this.pending=s.color||s.material||s.sheen?s:null,this.sync();return}const t=iS(this.store.history.current,this.targets,e),n=typeof e=="string"?e.toUpperCase():e==null?void 0:e.color;n&&(this.recent=[n,...this.recent.filter(s=>s!==n)].slice(0,6)),this.store.commit(t),this.preview()}}const Ue=i=>document.getElementById(i);class aS{constructor(e,t,n){this.w=e,this.notify=t,this.hint=n,this.store=Ly(e.data,r=>this.refresh(r),t,r=>this.previewDesign(r),()=>this.captureDesign()),Ue("before").onclick=()=>this.store.compareOriginal(),Ue("magnet").onclick=()=>{const r=Ue("magnet").getAttribute("aria-pressed")==="true";Ue("magnet").setAttribute("aria-pressed",String(!r)),Ue("magnet").querySelector("span").textContent=r?"Free":"Snap",this.notify(r?"Free movement":"Snap to nearby edges")},this.library=$M(e,r=>this.add(r)),this.paint=new rS(e,this.store,t),this.selected=null,this.refresh(),Ue("inspector").querySelector("[data-close]").onclick=()=>this.open(""),Ue("fold").onclick=()=>this.fold(!Ue("inspector").classList.contains("folded"));const s=Ue("inspector").querySelector("header");s.onpointerdown=r=>{!r.isPrimary||r.target.closest("button")||!Ue("fold").offsetWidth||(s.setPointerCapture(r.pointerId),s.onpointerup=a=>{if(a.pointerId!==r.pointerId)return;const o=a.clientY-r.clientY;Math.abs(o)>30&&this.fold(o>0)})},Ue("done").onclick=()=>this.open(""),Ue("paintItem").onclick=()=>{this.selected&&this.open("paint",this.hit)},Ue("moveItem").onclick=()=>{var r;(r=this.paint.pick)!=null&&r.instance&&this.open("furniture",this.paint.pick,!0)},Ue("left").onclick=()=>this.rotate(1),Ue("right").onclick=()=>this.rotate(-1),Ue("duplicate").onclick=()=>this.duplicate(),Ue("remove").onclick=()=>this.remove(),Ue("locate").onclick=()=>this.focusItem(),Ue("search").onkeydown=r=>{r.key==="Enter"&&(r.preventDefault(),Ue("search").blur(),Ue("catalog").querySelectorAll("[data-add]").length===1&&Ue("catalog").querySelector("[data-add]").click())}}get design(){return this.store.history.current}piece(e=this.selected,t=this.design){return t.pieces.find(n=>n.id===e)}fold(e){Ue("inspector").classList.toggle("folded",e),Ue("fold").setAttribute("aria-expanded",String(!e)),Ue("fold").setAttribute("aria-label",e?"Expand editor":"Collapse editor"),Ue("fold").title=Ue("fold").getAttribute("aria-label")}focusItem(){const e=this.w,t=e.nodes.get(this.selected).getWorldPosition(new F);this.nav.view(!0),e.center.set(t.x,e.elevation,t.z);const[n,s]=e.catalog.get(this.piece().source).size,r=Math.min(e.canvas.clientWidth,e.canvas.clientHeight)-110,a=Math.min(84,r/Math.max(n,s)),o=e.canvas.clientWidth/(e.plan.right-e.plan.left);e.zoom=bt.clamp(Math.max(e.zoom,e.zoom*a/o),2.25,10),e.updatePlan(),this.hint()}captureDesign(){const e=this.w;try{return e.resize(),e.dirty=!0,e.render(!1),e.canvas}finally{(e.selected||e.pin)&&(e.dirty=!0)}}previewDesign(e){const t=this.w;if(t.comparing=!!e,e){t.select(null),t.mark(null),t.sync(e);return}if(this.refresh(),this.tool!=="paint")return;const n=this.paint.pick;if(n!=null&&n.instance){const r=t.nodes.get(n.instance).getObjectsByProperty("isMesh",!0).find(a=>a.userData.instance===n.instance&&a.userData.finish===n.finish);if(r&&r!==n.mesh){const a=Ue("matching").checked;this.paint.select({...n,mesh:r}),Ue("matching").checked=a,this.paint.sync()}}t.mark(this.paint.pick,this.paint.targets)}refresh(e=!1){var t,n;if(this.w.sync(this.design),!!this.tool)if(this.tool==="paint"){const s=this.paint.pick;e&&(s!=null&&s.instance)&&!((t=this.w.nodes.get(s.instance))!=null&&t.getObjectById(s.mesh.id))?this.open("paint"):this.paint.sync()}else{this.selected&&!this.piece()&&(this.removed=this.selected);const s=e&&!this.selected&&this.removed&&this.piece(this.removed);this.select(((n=this.piece())==null?void 0:n.id)??(s==null?void 0:s.id)),s&&(this.w.resize(),this.reveal())}}open(e,t=null,n=!1){var r,a;(r=this.nav)==null||r.menu(!1),this.removed=null,!e&&this.w.overhead&&(this.lastPlanItem=this.selected??((a=this.paint.pick)==null?void 0:a.instance)),this.tool==="paint"&&e!=="paint"&&this.paint.select(null),this.direct=n,this.tool=e,Ue("app").dataset.tool=e,Ue("inspector").hidden=!e,Ue("paint").hidden=e!=="paint",this.fold(!1),e==="paint"&&this.paint.select(t),this.select(e==="furniture"?t==null?void 0:t.instance:null,t),this.w.resize(),t&&this.reveal(),this.hint()}tap(e){this.tool==="paint"&&!this.direct?e&&this.open("paint",e):this.tool==="furniture"&&!this.selected?e!=null&&e.instance&&this.open("furniture",e):e?this.open(e.instance?"furniture":"paint",e,!0):this.open("")}select(e,t=null){var h,d;this.pendingAdd=null;const n=!Ue("item").hidden;this.selected=e||null;const s=this.piece(),r=this.w.select(this.selected),a=this.tool==="paint";this.hit=s?(t==null?void 0:t.instance)===e?t:((h=this.hit)==null?void 0:h.instance)===e&&this.w.nodes.get(e).getObjectById(this.hit.mesh.id)?this.hit:this.w.primaryPart(e):null;const o=s||a&&((d=this.paint.pick)==null?void 0:d.instance)&&this.piece(this.paint.pick.instance);if(Ue("panelTitle").textContent=o?pr(o.source):a?"Paint":"Add furniture",Ue("panelTitle").title=Ue("panelTitle").textContent,Ue("editTabs").hidden=!o,Ue("paintItem").setAttribute("aria-pressed",String(a)),Ue("moveItem").setAttribute("aria-pressed",String(!a)),Ue("library").hidden=this.tool!=="furniture"||!!s,Ue("item").hidden=this.tool!=="furniture"||!s,this.w.mark(a?this.paint.pick:null,this.paint.targets),this.tool!=="furniture")return;if(n!==!!s&&this.hint(),!s){this.library();return}const l=this.w.catalog.get(s.source);Ue("paintItem").disabled=!this.hit;const c=this.design.pieces.filter(f=>f.parent===e).length,u=l.size.map(f=>Math.round(f*100)).join(" × ")+" cm";this.showAngle(s.angle),Ue("magnet").hidden=!!s.parent||l.wallMounted||s.source.endsWith("_rug"),Ue("info").textContent=u+(c?" · "+c+" attached":"")+(l.wallMounted?" · Wall mounted":""),Ue("parent").hidden=!s.parent,s.parent&&(Ue("parent").textContent="Select "+pr(this.piece(s.parent).source),Ue("parent").onclick=()=>this.select(s.parent)),this.feedback(r)}showAngle(e){const t=Math.round(bt.radToDeg(e));Ue("degrees").textContent=(t%360+360)%360+"°"}feedback(e,t=""){Ue("status").classList.toggle("warn",!!e);const n=e||t||(matchMedia("(pointer:coarse)").matches?"Drag to move · Twist to rotate":"Drag to move · Arrow keys to nudge");Ue("status").textContent!==n&&(Ue("status").textContent=n),Ue("grip").classList.toggle("warn",!!e)}change(e){const t=structuredClone(this.design);return e(t,this.piece(this.selected,t))===!1?!1:t.pieces.length>500?(this.select(null),this.notify("Design limit of 500 pieces reached"),!1):(this.store.commit(t),!0)}rotate(e){this.selected&&this.change((t,n)=>n.angle+=e*Math.PI/12)}beginTurn(){this.turning=this.piece()}turn(e){const t=this.turning;if(!t||t!==this.piece())return;const n=this.w.nodes.get(t.id),s=t.angle+e,r=Math.PI/2,a=Math.round(s/r)*r,o=Ue("magnet").hidden||Ue("magnet").getAttribute("aria-pressed")==="true";n.rotation.y=o&&Math.abs(s-a)<bt.degToRad(4)?a:s,this.w.previewTransform(n),this.showAngle(n.rotation.y),this.feedback(this.w.select(t.id),"Lift to set angle")}endTurn(e){const t=this.turning;if(this.turning=null,!t||t!==this.piece())return;const n=this.w.nodes.get(t.id),s=bt.degToRad(Math.round(bt.radToDeg(n.rotation.y)));e||Math.abs(s-t.angle)<1e-6?(n.rotation.y=t.angle,this.w.previewTransform(n),this.select(t.id)):this.change((r,a)=>a.angle=s)}remove(){this.selected&&(this.change(e=>yy(e,this.selected)),this.notify("Removed · Undo available"))}duplicate(){this.selected&&(this.change((e,t)=>{const n=Ph(e,e,t.id);if(t.parent)Gc(this.w,n,t.parent);else if(!Uh(this.w,n,new F(...t.p),this.nav.focusedRoom&&this.nav.roomAt(t.p[0],t.p[2])))return this.notify("No space here. Try a different spot."),!1;this.selected=n.id}),this.reveal())}reveal(){const e=this.w,t=e.pin;if(!this.selected&&!t)return;if(this.selected&&e.overhead&&e.zoom<1.5&&matchMedia("(pointer: coarse)").matches)return this.focusItem();const n=t?t.mesh.localToWorld(t.local.clone()):e.itemCenter(this.selected),s=n.clone().project(e.camera);(s.z>1||Math.abs(s.x)>.9||Math.abs(s.y)>.77||s.x>0&&Ue("inspector").offsetLeft>0&&(s.x+1)*e.canvas.clientWidth/2>Ue("inspector").getBoundingClientRect().left-15)&&(e.overhead?(e.center.set(n.x,e.elevation,n.z),e.updatePlan()):(e.eye.lookAt(n),e.dirty=!0))}switchView(e){var r;const t=this.w;if(e===t.overhead){this.tool&&this.open("");return}const n=this.selected??((r=this.paint.pick)==null?void 0:r.instance)??this.lastPlanItem,s=this.nav.focusedRoom;if(this.lastPlanItem=null,e&&this.selected)return this.focusItem();if(this.nav.view(e),e&&s&&this.nav.chosenRoom===s.id)this.nav.frameRoom(s);else if(!e&&n&&t.nodes.has(n)){const a=t.itemCenter(n),o=this.nav.roomAt(a.x,a.z);o&&o===this.nav.focusedRoom&&(s===o||this.selected)&&(t.eye.lookAt(a),t.dirty=!0)}else!e&&s&&s===this.nav.focusedRoom&&!t.pin?(t.eye.lookAt(t.center.x,t.elevation+.8,t.center.z),t.dirty=!0):this.reveal()}async add(e,t=null){const n=this.w;if(!n.templates.has(e.id)){const l=this.pendingAdd={},c=Ue("catalog").querySelector('[data-add="'+CSS.escape(e.id)+'"]');c==null||c.setAttribute("aria-busy","true"),this.notify("Loading "+pr(e.id).toLowerCase()+"…");const u=await n.stream.request(e.id);if(c==null||c.removeAttribute("aria-busy"),this.pendingAdd!==l||this.selected||this.tool!=="furniture"||document.querySelector("dialog[open]")||!(c!=null&&c.isConnected))return;if(!u)return this.notify("Could not load this piece. Tap it to retry.");Ue("toast").hidden=!0}const s=n.overhead&&n.zoom<=1&&this.nav.currentFloor.rooms.find(l=>l.id===this.nav.chosenRoom),r=s||this.nav.focusedRoom,a=n.overhead?s?new F(...this.nav.place(s.id).lookAt):n.center:n.eye.getWorldDirection(new F).multiplyScalar(1.9).add(n.eye.position);this.change(l=>{const c=Ph(l,this.store.base,e.id);if(t){c.parent=t.parent,c.p=t.p,this.selected=c.id;return}const u=e.support&&n.placements.filter(h=>h.source===e.support&&Math.abs(h.y-n.elevation)<1.3&&(r?this.nav.roomAt(h.x,h.z)===r:Ri(h,a.x,a.z)<3)).sort((h,d)=>Ri(h,a.x,a.z)-Ri(d,a.x,a.z))[0];if(u)Gc(n,c,u.id),this.notify("Attached to "+u.name.toLowerCase());else if(c.parent=null,!Uh(n,c,a,r))return this.notify("No space nearby. Drag the + to open floor."),!1;this.selected=c.id})&&(this.fold(!1),n.canvas.focus({preventScroll:!0}),n.resize(),this.reveal())}beginDrag(e,t,n,s){this.select(e);const r=this.w.nodes.get(e),a=r.getWorldPosition(new F),o=s??a,l=o.clone().project(this.w.camera),c=(l.x+1)*this.w.canvas.clientWidth/2-t,u=(1-l.y)*this.w.canvas.clientHeight/2-n;return{id:e,node:r,origin:a,anchor:o,dx:c,dy:u}}drag({id:e,node:t,origin:n,anchor:s,dx:r,dy:a},o,l){const c=this.w,u=c.plane(o+r,l+a,s.y);if(!u||!t.parent)return;const h=u.sub(s).add(n);if(h.distanceTo(n)>12)return;const d={...this.piece(e),p:t.parent.worldToLocal(h).toArray()};if(!Cs(c,d))return;t.position.fromArray(d.p);let f="";if(!Ue("magnet").hidden){const m=Nc(t,c.catalog.get(d.source).size),v=Qh(c,e,m,Ue("magnet").getAttribute("aria-pressed")==="true");f=v.label,(v.dx||v.dz)&&(d.p[0]+=v.dx,d.p[2]+=v.dz,Cs(c,d)?t.position.fromArray(d.p):f="")}c.previewTransform(t),this.feedback(c.select(e),f)}endDrag({id:e,node:t},n){if(t===this.w.nodes.get(e)){if(n||this.selected!==e)t.position.fromArray(this.piece(e).p),this.w.previewTransform(t),this.select(this.selected);else if(this.change((s,r)=>r.p=t.position.toArray()),!Ue("magnet").hidden&&!Ue("status").classList.contains("warn")){const s=this.w.placements.find(r=>r.id===e);this.feedback("",Qh(this.w,e,s,!1).label)}}}nudge(e,t){const n=this.w;this.change((s,r)=>{const a=n.nodes.get(r.id),o=a.getWorldPosition(new F),l=new F().setFromMatrixColumn(n.camera.matrixWorld,0);return l.y=0,l.normalize(),o.addScaledVector(l,.025*e).addScaledVector(new F(-l.z,0,l.x),.025*t),r.p=a.parent.worldToLocal(o).toArray(),Cs(n,r)})}}const Hi=Math.PI/180,Cl=-122*Hi,oS=Math.sin(Cl),cS=-Math.cos(Cl),ei=132,nd=107;function lS(i){const e=(i?20:42)*Hi,t=Math.sin(e),n=Math.cos(e),s=u=>(i?121:96)+Math.min(0,Math.sin(u*Hi))*(i?78:34),r=u=>1+Math.min(0,Math.sin(u*Hi))*.22;function a(u,h){const d=nd*Math.cos(u*Hi);return[ei+oS*d,h+cS*d*t-nd*Math.sin(u*Hi)*n]}function o(u,h,d,f){const m=s(d),v=r(d);u=ei+(u-ei)/v,h=96+(h-96)/v;let b=1/0,p;for(let x=0;x<=90;x++){const[g,_]=a(x,m),y=Math.hypot(g-u,_-h);y<b&&(b=y,p=x)}if(p<3&&(p=0),p>87&&(p=90),f==null)return b<=21?p:void 0;const S=Math.min(1,b/30);return Math.round(p+S*(f-p))}const l=u=>Cl-u*Hi;function c(u,{elevation:h},d){const f=u.getContext("2d"),m=s(h),[v,b]=a(h,m),[p,S]=a(0,m);f.setTransform(u.width/264,0,0,u.height/192,0,0),f.clearRect(0,0,264,192);const x=r(h);f.translate(ei*(1-x),96*(1-x)),f.scale(x,x),f.lineJoin=f.lineCap="round";function g(M,T,A){f.beginPath();for(const[P,C]of M)f.lineTo(P,C);f.strokeStyle=T,f.lineWidth=A,f.stroke()}function _(M,T,A,P,C){f.beginPath(),f.ellipse(M,T,A,P,0,0,Math.PI*2),f.fillStyle=C,f.fill()}_(ei,m+5,97,97*t,"#2e545527"),_(ei,m+3,96,96*t,"#80978b"),d&&(f.save(),f.translate(ei,m),f.scale(1,-1),f.drawImage(d,-102,-70,204,164),f.restore());const y=(M,T)=>Array.from({length:41},(A,P)=>a(M+(T-M)*P/40,m));f.setLineDash([2,4]),g(y(0,90),"#966b37a6",1.3),g([[v,b],[ei,m-18]],"#bf7514bf",1.5),f.setLineDash([]),g(y(0,h),"#e7961d",2.5),_(p,S,3,3,"#d48818"),f.fillStyle="#436260",f.font="550 12px -apple-system, sans-serif",f.textAlign="right",f.fillText("0°",p-17,S+4),h>=0&&(f.textAlign="left",f.fillText("90°",ei+19,a(90,m)[1]+4));const w=f.createRadialGradient(v,b,5,v,b,31);w.addColorStop(0,"#ffbb38bb"),w.addColorStop(1,"#ffca4f00"),_(v,b,31,31,w),_(v,b,13.5,13.5,"#fff"),_(v,b,11,11,"#ffa817"),_(v,b,8,8,"#ffdc56")}return{arcHeight:o,drawSun:c,cameraAngle:l,pitch:e,roof:i}}function uS({parts:i,data:e},t){var o;const n=e.nav.floors.filter(l=>l.id!=="exterior"),s=Ml(n.length?{...e.nav,floors:n}:e.nav),r=new Gt,a=[];for(const{mesh:l,floor:c,ceiling:u}of i){const h=l.userData.houseCollection??((o=l.parent)==null?void 0:o.userData.houseCollection);if(c==="site"||/\bContext\b/i.test(h)||!t&&u)continue;l.geometry.boundingBox||l.geometry.computeBoundingBox();const d=l.geometry.boundingBox.clone().applyMatrix4(l.matrixWorld);c==="exterior"&&n.length&&(d.min.x<s.x-s.width/2-3||d.max.x>s.x+s.width/2+3||d.min.z<s.z-s.depth/2-3||d.max.z>s.z+s.depth/2+3)||(r.union(d),a.push(l))}return{meshes:a,bounds:r}}function hS(i,{roof:e,pitch:t,cameraAngle:n}){const{renderer:s}=i,r=new ui(-102,102,94,-70,1,520),a=new Fa,o=new bn,l=kf(!0,{width:192,depth:0,bottom:0,top:94,x:0,z:0});l.shadow.mapSize.set(512,512),l.shadow.normalBias=.12;const c=new xt(new hl(96,96),new Ac({color:11125414,emissive:4742228}));c.rotation.x=-Math.PI/2,c.receiveShadow=!0,a.add(o,c,l,l.target,new fl(15857663,16770761,2.15));const u=new Lt(408,328,{samples:2});u.texture.colorSpace=It;const h=new ImageData(u.width,u.height),d=new Uint8Array(h.data.buffer),f=document.createElement("canvas");f.width=u.width,f.height=u.height;const m=f.getContext("2d");function v(g){const _=g.material,y=new Ac({color:_.transparent?7837868:_.color,map:_.transparent?null:_.map,side:tn}),w=new xt(g.geometry,y);w.matrixAutoUpdate=!1,w.matrix.copy(g.matrixWorld),w.castShadow=!_.transparent,w.receiveShadow=!0,o.add(w)}function b(){for(const g of o.children)g.material.dispose();o.clear()}function p(){b();const{bounds:g,meshes:_}=uS(i,e);if(g.isEmpty())return;for(const P of _)v(P);e||i.furniture.traverse(P=>{P.isMesh&&v(P)});const y=g.getSize(new F),w=g.getCenter(new F);w.y=g.min.y;const M=Math.hypot(y.x,y.z),T=M*Math.sin(t)/2+y.y*Math.cos(t),A=Math.min(156/M,(e?86:76)/T);o.position.copy(w).multiplyScalar(-A),o.scale.setScalar(A),c.position.y=-.12}function S(){b(),c.material.dispose(),c.geometry.dispose(),l.shadow.dispose(),u.dispose()}async function x(g){const _=n(g.azimuth);r.position.set(Math.sin(_)*Math.cos(t),Math.sin(t),Math.cos(_)*Math.cos(t)).multiplyScalar(240),r.lookAt(0,0,0),Of(l,g),l.intensity=g.elevation>=0?2.15:0;const y=s.getRenderTarget(),w=s.shadowMap.needsUpdate,M=s.getClearAlpha(),T=s.getClearColor(new De);try{s.shadowMap.needsUpdate=!0,s.setClearColor(0,0),s.setRenderTarget(u),s.render(a,r)}finally{s.setRenderTarget(y),s.setClearColor(T,M),s.shadowMap.needsUpdate=w}return await s.readRenderTargetPixelsAsync(u,0,0,u.width,u.height,d),m.putImageData(h,0,0),f}return{refresh:p,render:x,dispose:S}}const qt=i=>document.getElementById(i);function dS(i){const{trace:e}=i,t=qt("qualityHint");if(!e){i.traceIssue&&(t.textContent=i.traceIssue);return}const n=qt("highQuality"),s=qt("traceProgress"),r="house-studio-high-quality";let a;try{a=localStorage.getItem(r)}catch{}a==="false"&&e.setEnabled(!1),n.disabled=!1,n.checked=e.enabled;const o="Refines lighting when you stop moving.";t.textContent=o,n.onchange=()=>{if(e.setEnabled(n.checked),t.textContent=o,n.checked||(s.hidden=!0),!n.disabled)try{localStorage.setItem(r,String(n.checked))}catch{}},e.onProgress=l=>{if(l===null&&(n.checked=e.enabled,n.disabled=!1),(l===null||l===0)&&(t.textContent=i.traceIssue||o),l===-1&&(n.checked=!1,n.disabled=!0,t.textContent=i.traceIssue),s.hidden=!n.checked||l==null||l>=1,s.hidden)return;const c=Math.floor(l*100);s.setAttribute("aria-valuenow",c),s.style.setProperty("--amount",c+"%")}}function fS(i,e){dS(i);const t=qt("lightOptions"),n=qt("lighting"),s=qt("sunDiagram"),r=qt("sunAzimuth"),a=qt("sunHeight"),o=t.querySelectorAll("[data-light]"),l=()=>i.sunPosition??i.light.defaults[i.lighting??"day"],c=qt("sunHint").textContent,u=i.frame.home?["Rear deck","Entry side","Street","Garage side"]:["Back","Right","Front","Left"],h=i.parts.some(w=>w.floor==="roof"),d=lS(h),{arcHeight:f,drawSun:m}=d;let v,b;function p(){const w=hS(i,d);v=w;let M,T,A;async function P(){if(w!==v||!t.open)return;const C=l(),N=!!i.canvas.dataset.complete,L=T!==i.parts.length||!h&&A!==N;if(L&&(w.refresh(),T=i.parts.length,A=N),L||C!==M){M=C;let D;try{D=await w.render(C)}catch(k){w===v&&console.warn("Sun preview unavailable",k);return}if(w!==v||!t.open)return;b=D,m(s,l(),b)}requestAnimationFrame(P)}requestAnimationFrame(P)}function S(){const w=l(),M=w.elevation<0;qt("sunScene").classList.toggle("below",M),m(s,w,b),r.value=Math.round(w.azimuth)%360,a.value=Math.round(w.elevation);for(const T of[r,a]){const A=(T.valueAsNumber-T.min)/(T.max-T.min);T.style.setProperty("--fill",A*100+"%")}qt("sunBearing").value=r.value+"°",qt("sunDegrees").value=a.value+"°",r.setAttribute("aria-valuetext",r.value+" degrees clockwise from "+u[0].toLowerCase()),a.setAttribute("aria-valuetext",Math.abs(a.value)+" degrees "+(M?"below":"above")+" the horizon"),qt("sunHint").textContent=M?"Below horizon · Drag up":c,qt("sunSide").textContent=u[Math.round(w.azimuth/90)%4],qt("resetSun").disabled=!i.sunPosition}function x(w){const M=i.sunPosition;if(!(w&&w.azimuth===(M==null?void 0:M.azimuth)&&w.elevation===M.elevation)){if(!i.sunPosition||!w){const T=t.querySelector('[aria-pressed="true"]');n.title="Lighting · "+T.textContent+(w?" · Custom sun":""),n.setAttribute("aria-label",n.title)}i.sunPosition=w,S(),w?i.requestMotionFrame():i.dirty=!0}}const g=()=>{(i.selected||i.pin)&&(i.dirty=!0)};t.onclose=()=>{v==null||v.dispose(),v=void 0,b=void 0,g()},n.onclick=()=>{e.stop(),S(),t.showModal(),p(),g(),t.querySelector('[aria-pressed="true"]').focus()};for(const w of o){if(i.lighting){const M=w.dataset.light===i.lighting;w.setAttribute("aria-pressed",M),M&&n.replaceChildren(w.querySelector("svg").cloneNode(!0))}w.onclick=()=>{i.lighting=w.dataset.light;for(const M of o)M.setAttribute("aria-pressed",M===w);n.replaceChildren(w.querySelector("svg").cloneNode(!0)),x(void 0)}}qt("resetSun").onclick=()=>x(void 0),r.oninput=()=>x({...l(),azimuth:r.valueAsNumber}),a.oninput=()=>x({...l(),elevation:a.valueAsNumber});let _;s.onpointerdown=w=>{if(_||w.button!==0)return;s.setPointerCapture(w.pointerId);const M=s.getBoundingClientRect(),T=L=>({x:(L.clientX-M.x)*264/M.width,y:(L.clientY-M.y)*192/M.height}),{x:A,y:P}=T(w),C=l(),N=f(A,P,C.elevation);_={id:w.pointerId,original:i.sunPosition,start:C,point:T,x:A,y:P,arc:N}},s.onpointermove=w=>{if(w.pointerId!==(_==null?void 0:_.id))return;const{x:M,y:T}=_.point(w),A=M-_.x,P=T-_.y;if(!_.axis){if(Math.hypot(A,P)<5)return;_.axis=_.arc!=null||Math.abs(P)>Math.abs(A)?"height":"direction"}const C=FM(_.start,_.axis,A,P);_.arc!=null&&(C.elevation=f(M,T,_.start.elevation,C.elevation)),x(C)};function y(w){w.pointerId===(_==null?void 0:_.id)&&(w.type!=="pointerup"?x(_.original):!_.axis&&_.arc!=null&&x({..._.start,elevation:_.arc}),_=null)}return s.onpointerup=s.onpointercancel=s.onlostpointercapture=y,t}const ti=24;function id(i,e){const t=Math.min(512,2*Math.floor(e/2)-2*ti);if(t<128)throw Error("View too small for a tile");return 2*Math.ceil(i/Math.ceil(i/t)/2)}function pS(i,e,t){const{x:n,y:s,z:r,w:a}=t;i.projectionMatrix.makeScale(1/r,1/a,1).setPosition((1-2*n-r)/r,(1-2*s-a)/a,0).multiply(e.projectionMatrix),i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}function mS(i,e,t){const{canvas:n,renderer:s,eye:r,light:a,selection:o,trace:l}=i,c=s.getContext(),u=id(e,n.width),h=id(t,n.height),d=Math.ceil(e/u),f=d*Math.ceil(t/h)*ni,m=new Be(u+2*ti,h+2*ti),v=new Be,b=new ct,p=s.getViewport(new ct),S=s.getScissor(new ct),x=s.getScissorTest(),g=r.clone(),_=document.createElement("canvas");_.width=e,_.height=t;const y=_.getContext("2d",{alpha:!1,willReadFrequently:!0});if(!y)throw Error("Photo canvas unavailable");const w=Bf(s,i.scene,g,{size:m,origin:v,region:b,depth:i.shade.frame().depth});if(!w)throw Error("Photo buffer unavailable");let M=0;function T(){const P=Math.floor(M/ni),C=M%ni+1,N=P%d*u,L=Math.floor(P/d)*h;if(C===1&&(v.set(N-ti,t-L-h-ti),b.set(v.x/e,v.y/t,m.x/e,m.y/t),pS(g,r,b)),a.photoSample(C,v),w(g,o,!1,C,!0),C===ni){const D=s.getPixelRatio(),k=Math.min(u,e-N),z=Math.min(h,t-L),X=k+k%2,U=z+z%2;try{if(s.setViewport(0,0,m.x/D,m.y/D),s.setScissor(ti/D,(m.y-ti-U)/D,X/D,U/D),s.setScissorTest(!0),l.presentTile(w.frame(),b),y.drawImage(n,ti,n.height-m.y+ti,k,z,N,L,k,z),c.getError()!==c.NO_ERROR)throw Error("Could not render a photo tile")}finally{s.setScissorTest(x),s.setScissor(S),s.setViewport(p)}}return++M/f}function A(){a.photoSample(ni,void 0,!1),s.setRenderTarget(null),w.release(),_.width=_.height=1}return{next:T,result:_,release:A}}function sd(i,e,t,n=3840*2160){return Math.min(Math.min(t,3840)/Math.max(i,e),Math.sqrt(n/(i*e)))}function rd(i,e,t){const{width:n,height:s}=i;return new Promise((r,a)=>{let o;const l=setTimeout(c,e);function c(){clearTimeout(l),o&&URL.revokeObjectURL(o),o=null,a(Error("Image encoding or preview unavailable"))}try{i.toBlob(async u=>{if(o!==null){if(!(u!=null&&u.size)||t&&!t())return c();try{const h=new Image;if(h.src=o=URL.createObjectURL(u),await h.decode(),o===null)return;if(h.naturalWidth!==n||h.naturalHeight!==s)return c();clearTimeout(l),r({image:h,blob:u})}catch{c()}}},"image/png")}catch{c()}})}function gS(i,e){if(!(!navigator.share||!navigator.canShare))try{const t={files:[new File([i],e,{type:"image/png"})]};if(navigator.canShare(t))return t}catch{}}function bS(i,e,t,n=!1){const{canvas:s,renderer:r}=i,a=document.getElementById("photo");let o=a.querySelector("img");const l=a.querySelector("canvas"),c=a.querySelector("strong"),u=a.querySelector("progress"),h=a.querySelector("small"),d=document.getElementById("photoIssue"),f=a.querySelector("[data-close]"),m=document.getElementById("savePhoto"),v=document.getElementById("sharePhoto"),b=document.getElementById("photoHint"),p=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Macintosh/.test(navigator.userAgent),S=matchMedia("(pointer:coarse)").matches,x=i.traceIssue||"";let g;s.dataset.photo=x?"standard":"pending";function _(O){if(!p)return;const Z=gS(O,m.download);b.hidden=!1;function te(){v.hidden=!0,v.onclick=null,b.textContent="Touch and hold the image to save it to Photos."}if(!Z)return te();v.hidden=!1,b.textContent="For Photos, tap Share and choose Save Image.",v.onclick=async function me(){try{await navigator.share(Z)}catch(oe){(oe==null?void 0:oe.name)!=="AbortError"&&v.onclick===me&&te()}}}function y(O,Z){l.width=O,l.height=Z;const te=l.getContext("2d",{willReadFrequently:!0});if(!te)throw Error("Image buffer unavailable");return te.drawImage(s,0,0,O,Z),te}async function w(){s.dataset.photo="checking";try{if(!y(32,32).getImageData(16,16,1,1).data[3])throw Error("No image");const Z=await rd(l,1200);URL.revokeObjectURL(Z.image.src)}catch{s.dataset.photo="standard";return}s.dataset.photo=x?"standard":"ready"}function M(O){O&&s.dataset.photo==="pending"&&!i.moving&&w()}function T(){var O;clearTimeout(g==null?void 0:g.deadline),clearTimeout(g==null?void 0:g.poll),(O=g==null?void 0:g.tiles)==null||O.release(),g=null}function A(O){a.close(),O&&t(O)}a.onclose=()=>{var O,Z;a.open||(T(),(O=i.trace)!=null&&O.resumeWalk()||((Z=i.trace)==null||Z.reset(),i.dirty=!0),m.hasAttribute("href")&&URL.revokeObjectURL(m.href),o.removeAttribute("src"),m.removeAttribute("href"),v.onclick=null,v.hidden=b.hidden=!0,o.hidden=h.hidden=m.hidden=!0,l.width=l.height=1)};function P(O,Z=""){T(),c.textContent=o.naturalWidth+" × "+o.naturalHeight,h.textContent=O+" · PNG",d.textContent=Z,d.hidden=!Z,u.hidden=!0}function C(O,Z=!1){const te=g.reused?"Walk preview":"Standard";P(Z?"Recovered · "+te:te,O)}function N(){var O;return x||((O=i.trace)!=null&&O.enabled?i.comparing?"Finish comparing designs before taking a path-traced photo.":i.overhead?"Switch to Walk to take a path-traced photo.":"":i.traceIssue||"To use path tracing, turn on High quality in Lighting.")}function L(){if(!(!a.open||!g)){if(!m.hidden)return C("Graphics restarted. Your preview is safe.",!0);T(),n=!0,a.close()}}document.addEventListener("visibilitychange",()=>{!g||!document.hidden||(m.hidden?A():C("Rendering stopped when this tab went into the background."))}),window.addEventListener("memorypressure",()=>{if(!a.open||!g)return;const O="The browser reported low memory and rendering stopped.";m.hidden?A(O):C(O)});function D(){if(e.stop(),i.data.recovering){n=!0;return}n=!1;const{clientWidth:O,clientHeight:Z}=s;g={w:O,h:Z,ratio:i.fullRatio,loading:!s.dataset.complete},d.hidden=!0,d.textContent="",u.removeAttribute("value"),u.hidden=!1,c.textContent="Capturing view…",f.textContent="Cancel",a.showModal()}document.getElementById("camera").onclick=D;function k(O,Z){if(!(!a.open||O!==g)){if(!m.hidden)return C(Z);if(O.smaller)return A("This browser couldn’t save a PNG. Try opening the link in another browser.");i.dirty=!0,O.smaller=!0,O.encoding=!1,c.textContent="Saving smaller image…"}}async function z(O,Z,te=!1){O.encoding=!0;let me;try{const ue=rd(Z,te?5e3:2500,()=>a.open&&O===g);te&&(O.tiles.release(),O.tiles=null),me=await ue}catch{return k(O,te?"Path tracing finished, but the browser couldn’t create the high-resolution PNG.":"The browser couldn’t create the updated room image.")}if(!a.open||g!==O){URL.revokeObjectURL(me.image.src);return}if(m.hasAttribute("href")&&URL.revokeObjectURL(m.href),me.image.alt=o.alt,o.replaceWith(me.image),o=me.image,m.href=o.src,m.download=i.data.projectId+"-"+Date.now()+".png",_(me.blob),m.hidden=h.hidden=!1,f.textContent="Done",te)return P("High quality");if(O.loading){c.textContent="Loading room…",h.textContent="Current view · PNG",O.encoding=!1,O.deadline=setTimeout(()=>{g===O&&O.loading&&P("Partial room","The room was still loading after 8 seconds. Try again when loading finishes.")},8e3);return}if(O.smaller)return C("The browser couldn’t save the full-size image. A smaller PNG is ready.");const oe=N();if(oe)return C(oe);h.textContent=O.reused?"Preview ready · PNG":"Standard ready · PNG",c.textContent="Refining light…",u.value=0,O.encoding=!1,O.deadline=setTimeout(()=>k(O,O.encoding?"The 20-second photo limit expired while creating the PNG.":O.tiles?"The 20-second photo limit expired while rendering the final image.":"Path tracing didn’t finish within the 20-second photo limit."),2e4)}function X(O){return O===g&&a.open&&!document.hidden&&!O.tiles&&!O.encoding&&s.dataset.trace==="running"&&Number(s.dataset.traceSamples)>=8&&s.dataset.traceParts==="1"}function U(O,Z){const te=performance.now(),me=O.submittedAt===void 0?null:te-O.submittedAt;let oe=5;if(Z)clearTimeout(O.poll),me!==null&&(oe=Math.min(28,Math.max(1,me-2))),O.submittedAt=te;else{if(O.poll)return;me!==null&&me<32&&(oe=2)}O.poll=setTimeout(()=>{O.poll=null,X(O)&&q(!0)},oe)}function q(O=!1){var te,me;if(n&&!i.data.recovering&&!document.hidden&&D(),!a.open)return!1;const Z=g;if(!Z||Z.encoding||r.getContext().isContextLost())return!0;if(s.clientWidth!==Z.w||s.clientHeight!==Z.h)return m.hidden?A("View resized. Take the photo again."):C("The view changed size during rendering. Take the photo again."),!0;try{const oe=Z.loading&&!m.hidden;if(oe){if((te=i.stream)==null||te.tick(performance.now()),!s.dataset.complete)return document.getElementById("retryFurniture").hidden||P("Partial room","Some room files failed to load. Close Photo and tap Retry."),!0;clearTimeout(Z.deadline),Z.loading=!1,i.dirty=!0,c.textContent="Capturing room…"}if(m.hidden||oe){const ue=!Z.smaller&&!Z.loading&&!oe&&!N()&&i.trace.capture();if(ue===void 0||(Z.reused=ue,ue||(i.dirty=!0,i.render(!1,i.fullRatio)),r.getContext().isContextLost()))return!0;if(M(!0),Z.smaller){const H=Math.min(1,960/Math.max(s.width,s.height));y(Math.round(s.width*H),Math.round(s.height*H))}z(Z,Z.smaller?l:s)}else if(x||!((me=i.trace)!=null&&me.enabled))C(N());else{if(s.dataset.photo==="checking")return!0;if(Z.tiles){const ue=Z.tiles.next();u.value=.7+.3*ue,c.textContent="Detail · "+Math.floor(u.value*100)+"%",ue===1&&z(Z,Z.tiles.result,!0)}else{s.dataset.photo==="standard"&&(s.dataset.photo="ready");const ue=i.render(!1,Z.ratio);if(ue!==1&&X(Z)&&U(Z,ue>0),ue===1){if(s.dataset.trace!=="ready"||!(Number(s.dataset.traceSamples)>0))return C(i.traceIssue||N()||"The renderer returned no path-traced lighting samples."),!0;const H=r.capabilities.maxTextureSize,j=S?sd(Z.w,Z.h,Math.min(H,2560),32e5):sd(Z.w,Z.h,H);Z.tiles=mS(i,Math.round(Z.w*j),Math.round(Z.h*j))}else s.dataset.trace==="preparing"?(c.textContent="Preparing lighting…",u.removeAttribute("value")):(ue>0&&(Z.fraction=ue),!O&&Z.fraction&&(u.value=Z.fraction*.7,c.textContent="Light · "+Math.floor(u.value*100)+"%",Z.fraction=0))}}}catch(oe){r.getContext().isContextLost()||(console.warn("Photo failed",oe),k(Z,Z.tiles||s.dataset.trace==="ready"?"Path tracing finished, but the GPU couldn’t draw the high-resolution image.":"The GPU couldn’t draw the scene for path tracing."))}return!0}return{frame:q,interrupt:L,afterRender:M,get pending(){return n||a.open&&m.hidden},get phase(){if(a.open)return g?g.encoding?"Photo PNG":g.tiles?"Photo detail":"Photo lighting":"Photo preview"}}}const He=i=>document.getElementById(i),ht=He("view");let ad;function qi(i){clearTimeout(ad),He("toast").textContent=i,He("toast").hidden=!1,ad=setTimeout(()=>He("toast").hidden=!0,2600)}function Bo(i,e){He("retry").hidden&&(document.querySelector("progress").value=i,He("progress").textContent=e)}function ws(i,e,t=!0){console.error(i),He("loading").hidden=!1,He("slow").hidden=!0,document.querySelector("progress").hidden=!0,He("retry").hidden=!1,!Tn&&t&&Iy(),He("retry").onclick=()=>location.reload(),He("progress").textContent=e??"Studio couldn’t draw the house. Use a browser with WebGL 2 enabled and try again."}var od;const cn=(od=history.state)==null?void 0:od.studioRestart;let Mi;function Wf(i){const{trace:e,traceSamples:t,traceParts:n}=ht.dataset;ht.dataset.lastLoss=[i,ht.width+"×"+ht.height,e,t&&t+" samples",n&&n+" parts"].filter(Boolean).join(" · "),console.warn("Graphics interrupted",ht.dataset.lastLoss)}async function Es(i,e,t,n,s=!1){const r=a=>ws(i,a,!1);try{if(t){const u=await t.flush();if(n.aborted)return;if(!u){const h=He("returnProject");return h.textContent="Download design",h.onclick=()=>He("export").click(),h.hidden=!1,r("Your edits haven’t saved. Download your design before reloading.")}}if(cn)return r("Graphics stopped again. Close other tabs and try again.");He("progress").textContent="Restarting graphics…";const{projectId:a,revision:o,lastLoss:l}=ht.dataset,c={projectId:a,revision:o,lastLoss:l,view:e==null?void 0:e.checkpoint(),resumePhoto:s};history.replaceState({...history.state,studioRestart:c},""),location.reload()}catch(a){console.warn("Could not restart graphics",a),n!=null&&n.aborted||r("Graphics stopped. Reload this view to continue.")}}function qf(i){i.preventDefault(),Wf("Startup"),Mi=Error("Graphics unavailable at startup")}ht.addEventListener("webglcontextlost",qf);function vS(i,e,t,n){ht.removeEventListener("webglcontextlost",qf);let s,r,a=i.data.recovering;function o(c){clearTimeout(s);const{signal:u}=r;if(He("photo").open&&!He("savePhoto").hidden){He("photo").addEventListener("close",()=>o(c),{once:!0,signal:u});return}const h=n.pending;He("photo").close(),Es(c,e,t,u,h)}function l(){clearTimeout(s),r&&!document.hidden&&(s=setTimeout(()=>o(Error("Graphics restore timed out")),4e3))}ht.addEventListener("webglcontextlost",c=>{var u,h;c.preventDefault(),Wf(n.phase||(i.moving||performance.now()<i.stillAt?"Moving":"Settled")),r==null||r.abort(),r=new AbortController,document.addEventListener("visibilitychange",l,{signal:r.signal}),l(),e.stop(),n.interrupt(),He("hud").inert=!0,He("loading").hidden=!1,He("slow").hidden=document.querySelector("progress").hidden=!0,He("progress").textContent="Restoring your view…",(u=i.trace)==null||u.recover(a),a=!0,(h=i.shade)==null||h.release(),i.light.release()}),ht.addEventListener("webglcontextrestored",()=>{if(r){clearTimeout(s);try{i.data.recovering=!0,ht.dataset.graphics="recovering",i.dirty=!0,i.resize(),i.light.restore(),(!He("photo").open||!He("savePhoto").hidden)&&i.render(!He("lightOptions").open),r==null||r.abort(),r=null,He("returnProject").hidden=He("retry").hidden=He("loading").hidden=!0,He("hud").inert=!1,qi(i.traceIssue||"View restored · Restoring detail…")}catch(c){o(c)}}})}const xS=()=>new Promise(i=>requestAnimationFrame(i));async function _S(){var v,b,p,S;v_();let i,e;const t=Tn?null:wf();try{const x=await by(new URLSearchParams(location.search));ht.dataset.projectId=x.projectId,ht.dataset.revision=x.revision;const g=(cn==null?void 0:cn.projectId)===x.projectId&&cn.revision===x.revision;g&&(ht.dataset.graphics="recovering",cn.lastLoss&&(ht.dataset.lastLoss=cn.lastLoss)),He("loading").querySelector("h1").textContent=x.projectName;let _;try{_=Yh.rendererFor(ht)}catch(M){return Es(M)}const[y,w]=await Promise.all([JM(Bo,x,Tn?"./":za(x)),Mf(x,{client:zy(Tn?new URL(".",location.href).pathname+x.projectId+"/"+x.revision:void 0),selection:t==null?void 0:t.target,openRevision:M=>e(M)})]);if(Mi)return Es(Mi);i={...y,designSession:w,renderer:_,recovering:g}}catch(x){if(Mi)return Es(Mi);if(x instanceof Gf)return ws(x,x.message,!Tn);if(ht.dataset.revision)return ws(x,"The project opened, but Studio couldn’t prepare the design. Try again.",!Tn);if(Tn)return ws(x,"Couldn’t load this walkthrough. Check your connection and try again.");const g=location.hostname==="127.0.0.1";return ws(x,g?"Couldn’t load the model. Relaunch House Studio on this Mac and try again.":"Couldn’t load the house. Check that the Mac is awake and on the same Wi-Fi, then reopen your invitation.")}Bo(82,"Setting up light and materials…");const n=new Yh(ht,i);(v=i.groups)!=null&&v.length&&n.prepare();let s;function r(){const x=matchMedia("(pointer:coarse)").matches,g=He("tip"),_=x?"Tap":"Click",y=a.tool==="paint"?_+" a surface <em>·</em> Choose a color":a.tool==="furniture"?"Drag a piece to move <em>·</em> "+_+" Add for more":n.overhead?"Drag to pan <em>·</em> "+_+" to edit <em>·</em> "+(x?"Pinch":"Scroll")+" to zoom":x?"Stick to walk · Drag to look · Tap to edit":"<kbd>W A S D</kbd> Move <em>·</em> Drag to look <em>·</em> Click to edit";g.innerHTML=y,g.classList.remove("fade"),clearTimeout(s),s=setTimeout(()=>g.classList.add("fade"),7200);const w=a.selected?"":a.tool;for(const M of He("tools").children){if(!M.matches("button"))continue;const T=M.dataset.view===He("app").dataset.view;M.setAttribute("aria-pressed",!!(M.dataset.tool?w===M.dataset.tool:!w&&T)),M.classList.toggle("secondary",!!w&&T)}}const a=new aS(n,qi,r),o=new ZM(n,()=>{a.pendingAdd=null,a.tool&&He("library").hidden&&a.open(""),a.lastPlanItem=null,requestAnimationFrame(r)});a.nav=o;const l=o.place(new URLSearchParams(location.search).get("room"));i.recovering&&cn.view?o.resume(cn.view):o.jump(l??o.start()),e=Ny(i,o,a.store,qi),Bo(93,"Preparing your view…");try{if((b=i.groups)!=null&&b.length?(n.stream=my(n,o,a),n.stream.tick(performance.now())):n.prepare(),n.render(),await xS(),Mi)return(p=n.stream)==null||p.dispose(),Es(Mi)}catch(x){throw(S=n.stream)==null||S.dispose(),x}He("hud").hidden=!1,He("loading").hidden=!0,r(),ht.dataset.ready=performance.now().toFixed(1),ht.focus(),n.stream||(ht.dataset.complete=ht.dataset.ready);const c=fS(n,o),u=bS(n,o,qi,i.recovering&&cn.resumePhoto);if(vS(n,o,a.store,u),i.recovering&&(qi("View restored · Restoring detail…"),cn.view||cn.resumePhoto))try{history.replaceState({...history.state,studioRestart:{...cn,view:null,resumePhoto:!1}},"")}catch{}He("help").onclick=()=>{o.stop(),He("shortcuts").showModal()};for(const x of document.querySelectorAll("dialog"))x.querySelector("[data-close]").onclick=()=>x.close(),x.onclick=g=>{if(g.target!==x)return;const _=x.getBoundingClientRect();(g.clientX<_.left||g.clientX>_.right||g.clientY<_.top||g.clientY>_.bottom)&&x.close()};He("full").hidden=!document.fullscreenEnabled,He("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{qi("Use your browser’s full-screen control")}};const h=[...He("tools").querySelectorAll("button")];for(const x of h)x.onclick=()=>{o.stop(),x.dataset.view?a.switchView(x.dataset.view==="plan"):x.dataset.tool==="furniture"&&a.selected?a.open("furniture"):x.dataset.tool==="paint"&&a.selected?He("paintItem").click():a.open(a.tool===x.dataset.tool?"":x.dataset.tool),r(),ht.focus({preventScroll:!0})};document.addEventListener("pointerdown",x=>{He("toast").hidden=!0,x.target.closest("#rooms,#location")||o.menu(!1)}),addEventListener("resize",()=>{He("loading").hidden&&n.resize()}),new ResizeObserver(()=>{He("loading").hidden&&(n.resize(),He("photo").open||n.render(!c.open))}).observe(ht);const d=window.visualViewport;if(d){const x=()=>{const g=innerHeight-d.offsetTop-d.height;He("app").style.setProperty("--covered",(d.scale===1?Math.max(0,g):0)+"px")};d.addEventListener("resize",x),d.addEventListener("scroll",x)}yS(n,o,a,h),a.store.openSelection(),t&&sessionStorage.removeItem("studio:opening"),window.addEventListener("pagehide",x=>{var g;x.persisted||((g=n.stream)==null||g.dispose(),a.store.dispose())},{once:!0});let f=performance.now();function m(x){var _;const g=Math.max(0,Math.min((x-f)/1e3,.055));f=x;try{if(!document.hidden&&He("loading").hidden&&!u.frame()){o.tick(g,x),(_=n.stream)==null||_.tick(x),i.recovering&&!n.dirty&&!n.moving&&x>=n.stillAt+450&&(i.recovering=!1,n.resize(),n.dirty=!0,ht.dataset.graphics="restored");const y=n.frames;n.render(!c.open),u.afterRender(n.frames!==y)}}catch(y){if(!n.renderer.getContext().isContextLost())throw y}requestAnimationFrame(m)}requestAnimationFrame(m)}function yS(i,e,t,n){const s=new Map;let r=null,a=null;function o(){const[[g,_],[y,w]]=s.values();return{gap:Math.hypot(y-g,w-_),angle:Math.atan2(_-w,y-g),x:(g+y)/2,y:(_+w)/2}}function l(g=!1){r!=null&&r.turning&&t.endTurn(g),r!=null&&r.drag&&t.endDrag(r.drag,g),r=null}const c=He("grip");function u({x:g,y:_}){var w;const y=c.getBoundingClientRect();return!c.hidden&&Math.hypot(g-y.left-y.width/2,_-y.top-y.height/2)<72?!0:((w=i.pick(g,_))==null?void 0:w.instance)===t.selected}let h;function d(){clearTimeout(h==null?void 0:h.timer),h=null,He("floorTap").hidden=!0}function f(g,_,y,w,M){const T=Math.min(520,Math.max(320,ht.clientWidth));r={x:g,y:_,primary:y,moveHandle:w,touch:M,width:T}}function m(g){const _=g.clientX,y=g.clientY;if(ht.focus({preventScroll:!0}),g.currentTarget.setPointerCapture(g.pointerId),s.set(g.pointerId,[_,y]),s.size>2)return x();if(s.size===2){const T=(r==null?void 0:r.touch)&&g.pointerType==="touch";if(d(),l(!0),T&&t.selected&&t.tool==="furniture"){const A=o();A.gap>=40&&u(A)&&(r={start:A,radians:0})}return}const w=g.currentTarget===c,M=g.button===0&&!g.shiftKey&&a===null;f(_,y,M,w,g.pointerType==="touch")}function v(g){var M;if(!s.has(g.pointerId))return;const _=g.clientX,y=g.clientY;if(s.size===2){const T=(r==null?void 0:r.start)??o();s.set(g.pointerId,[_,y]);const A=o();if(r){const P=A.angle-T.angle,C=Math.atan2(Math.sin(P),Math.cos(P));if(r.start){const N=Math.abs(A.gap-T.gap);if(Math.abs(C)>.15&&Math.abs(C)*T.gap>Math.max(10,N*1.4))e.stop(),t.beginTurn(),r.turning=!0,r.start=null;else{if(N<9&&Math.hypot(A.x-T.x,A.y-T.y)<14)return;r=null}}if(r!=null&&r.turning){if(A.gap<20)return x();r.radians+=C,t.turn(r.radians);return}}if(i.overhead){const P=i.plane(T.x,T.y,i.elevation);e.scale(A.gap/Math.max(1,T.gap));const C=i.plane(A.x,A.y,i.elevation);P&&C&&i.center.add(P.sub(C)),i.updatePlan(!0)}else e.walk((A.gap-T.gap)*.006,0);return}s.set(g.pointerId,[_,y]);const w=r;if(w){if(!w.moved){if(Math.hypot(_-w.x,y-w.y)<(w.touch?8:4))return;if(w.moved=!0,d(),w.primary&&t.tool==="furniture"&&(t.selected||!w.touch)){const T=w.moveHandle?null:i.pick(w.x,w.y),A=w.moveHandle||t.selected&&((M=t.piece(T==null?void 0:T.instance))==null?void 0:M.parent)===t.selected?t.selected:T==null?void 0:T.instance;A&&(!t.selected||t.selected===A)&&(e.stop(),w.drag=t.beginDrag(A,w.x,w.y,T==null?void 0:T.point))}}if(w.drag)t.drag(w.drag,_,y);else{if(w.moveHandle)return;if(i.overhead){const T=i.plane(w.x,w.y,i.elevation),A=i.plane(_,y,i.elevation);T&&A&&i.center.add(T.sub(A)),i.updatePlan(!0)}else{const T=w.touch?Math.PI/w.width:.004,A=w.touch?T*.55:T;e.look((_-w.x)*T,(y-w.y)*A)}}w.x=_,w.y=y}}function b(g){var M;if(!s.delete(g.pointerId))return;const _=r;if(l(),!i.overhead&&!_&&s.size===1&&g.pointerType==="touch"){const[T,A]=s.values().next().value;f(T,A,!1,!1,!0);return}if(!_||_.moved||!_.primary||_.moveHandle)return;const y=i.pick(_.x,_.y),w=y&&!y.instance&&(y.mesh.userData.walkthroughGround||((M=y.mesh.parent)==null?void 0:M.userData.walkthroughGround));if(i.overhead&&!t.tool&&w){if(h&&Math.hypot(h.x-_.x,h.y-_.y)<24){d(),e.enter(_.x,_.y)||qi("Choose open floor space");return}d();const T=He("floorTap");T.style.left=_.x+"px",T.style.top=_.y+"px",T.hidden=!1,h={x:_.x,y:_.y,timer:setTimeout(()=>{d(),t.tap(y)},260)}}else d(),t.tap(y)}for(const g of[ht,c])g.oncontextmenu=_=>_.preventDefault(),g.onpointerdown=m,g.onpointermove=v,g.onpointerup=b,g.onpointercancel=g.onlostpointercapture=_=>{s.delete(_.pointerId)&&l(!0)};ht.addEventListener("wheel",g=>{if(g.preventDefault(),r!=null&&r.drag||s.size>1)return;d();const _=g.deltaMode===1?18:g.deltaMode===2?200:1,y=Math.max(-140,Math.min(140,g.deltaY*_));i.overhead?e.scale(Math.exp(-y*(g.ctrlKey?.012:.0026)),g.clientX,g.clientY):(g.deltaX&&e.look(g.deltaX*.003,0),e.walk(-y*(g.ctrlKey?.012:.0035),0))},{passive:!1});const p=He("joystick");function S(g){const _=p.getBoundingClientRect(),y=g.clientX-_.x-_.width/2,w=g.clientY-_.y-_.height/2,M=Math.max(31,Math.hypot(y,w));e.stick={x:y/M,y:w/M},p.firstElementChild.style.transform="translate("+e.stick.x*31+"px,"+e.stick.y*31+"px)"}p.onpointerdown=g=>{a===null&&(a=g.pointerId,r&&(r.primary=!1),p.setPointerCapture(g.pointerId),S(g))},p.onpointermove=g=>{g.pointerId===a&&S(g)},p.onpointerup=p.onpointercancel=p.onlostpointercapture=g=>{g.pointerId===a&&(a=null,e.stick.x=e.stick.y=0,p.firstElementChild.style.transform="")};const x=()=>{a=null,e.stop(),s.clear(),d(),l(!0)};document.addEventListener("pointerdown",g=>{g.target===ht||c.contains(g.target)||p.contains(g.target)||(s.size||h||a!==null)&&x()},!0),Wy(t,x),addEventListener("blur",x),document.addEventListener("visibilitychange",x),document.addEventListener("focusin",g=>{g.target.closest("input,dialog")&&e.stop()}),addEventListener("keyup",g=>e.keys.delete(g.code)),addEventListener("keydown",g=>{var y,w;if(!He("loading").hidden||document.querySelector("dialog[open]")||(d(),g.repeat&&!/^(Key[WASD]|Arrow|Shift)/.test(g.code)))return;if(g.code==="Escape"){r?x():He("rooms").hidden?t.selected?t.select(null):t.open(""):e.menu(!1),ht.focus();return}if((w=(y=g.target).matches)!=null&&w.call(y,"input,textarea,select")||r)return;const _=g.metaKey||g.ctrlKey;if(_&&g.code==="KeyZ"){g.preventDefault(),t.store.travel(g.shiftKey);return}if(_&&g.code==="KeyS"){g.preventDefault(),He("save").click();return}if(_&&t.selected&&g.code==="KeyD"){g.preventDefault(),t.duplicate();return}if(!(_||g.altKey)){if(g.key==="?"&&He("help").click(),/^[1-4]$/.test(g.key)&&n[+g.key-1].click(),g.code==="KeyR"&&e.reset(),t.selected&&((g.code==="KeyQ"||g.code==="KeyE")&&t.rotate(g.code==="KeyQ"?1:-1),["Delete","Backspace"].includes(g.code)&&(g.preventDefault(),t.remove()),g.code.startsWith("Arrow"))){g.preventDefault(),t.nudge(+(g.key==="ArrowRight")-+(g.key==="ArrowLeft"),+(g.key==="ArrowDown")-+(g.key==="ArrowUp"));return}/^(Key[WASD]|Arrow(Up|Down|Left|Right)|Shift(Left|Right))$/.test(g.code)&&(g.preventDefault(),e.keys.add(g.code))}})}_S().catch(i=>{var e;if(Mi||(e=ht.getContext("webgl2"))!=null&&e.isContextLost())return Es(i);ws(i)});
