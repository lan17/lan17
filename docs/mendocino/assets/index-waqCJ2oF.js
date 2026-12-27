var Yl=i=>{throw TypeError(i)};var cp=(i,e,t)=>e.has(i)||Yl("Cannot "+t);var Jl=(i,e,t)=>e.has(i)?Yl("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(i):e.set(i,t);var Zl=(i,e,t)=>(cp(i,e,"access private method"),t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $c="186",lp=0,$l=1,up=2,dr=1,hp=2,or=3,Di=0,Kt=1,sn=2,Ot=0,fr=1,Ql=2,eu=3,tu=4,ka=5,Gn=100,dp=101,fp=102,pp=103,mp=104,Ai=200,wa=201,gp=202,vp=203,pd=204,md=205,Wo=206,bp=207,qo=208,xp=209,_p=210,yp=211,Mp=212,gd=213,vd=214,Xo=0,jo=1,Ko=2,xr=3,Yo=4,Jo=5,Zo=6,$o=7,Qc=0,Sp=1,wp=2,qn=0,bd=1,xd=2,_d=3,el=4,yd=5,Md=6,Sd=7,nu="attached",Ep="detached",wd=300,Ji=301,Is=302,Ka=303,Ya=304,Oa=306,yn=1e3,Vn=1001,Ea=1002,wt=1003,Ed=1004,cr=1005,Tt=1006,pa=1007,Hn=1008,Tp=1008,rn=1009,Td=1010,Ad=1011,Zi=1012,tl=1013,Xn=1014,pn=1015,Jt=1016,nl=1017,il=1018,Ns=1020,Rd=35902,Cd=35899,Pd=1021,Dd=1022,on=1023,ci=1026,Ri=1027,Us=1028,sl=1029,$i=1030,rl=1031,al=1033,ma=33776,ga=33777,va=33778,ba=33779,Qo=35840,ec=35841,tc=35842,nc=35843,ic=36196,sc=37492,rc=37496,ac=37488,oc=37489,Ta=37490,cc=37491,lc=37808,uc=37809,hc=37810,dc=37811,fc=37812,pc=37813,mc=37814,gc=37815,vc=37816,bc=37817,xc=37818,_c=37819,yc=37820,Mc=37821,Sc=36492,wc=36494,Ec=36495,Tc=36283,Ac=36284,Aa=36285,Rc=36286,_r=2300,yr=2301,Ja=2302,iu=2303,su=2400,ru=2401,au=2402,Ap=2500,Rp=0,Ld=1,Cc=2,Cp=3200,Mr=0,Pp=1,Ti="",It="srgb",mn="srgb-linear",Ra="linear",pt="srgb",Za=7680,Dp=519,Lp=512,Ip=513,Np=514,Dr=515,Up=516,Fp=517,ol=518,kp=519,Id=35044,ou="300 es",Wn=2e3,Sr=2001;function Op(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Bp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zp(){const i=wr("canvas");return i.style.display="block",i}const cu={};function Ca(...i){const e="THREE."+i.shift();console.log(e,...i)}function Nd(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qe(...i){i=Nd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=Nd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Rs(...i){const e=i.join(" ");e in cu||(cu[e]=!0,qe(...i))}function Gp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Vp={[Xo]:jo,[Ko]:Zo,[Yo]:$o,[xr]:Jo,[jo]:Xo,[Zo]:Ko,[$o]:Yo,[Jo]:xr};class Qi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let lu=1234567;const pr=Math.PI/180,Fs=180/Math.PI;function Pn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function cl(i,e){return(i%e+e)%e}function Hp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Wp(i,e,t){return i!==e?(t-i)/(e-i):0}function mr(i,e,t){return(1-t)*i+t*e}function qp(i,e,t,n){return mr(i,e,1-Math.exp(-t*n))}function Xp(i,e=1){return e-Math.abs(cl(i,e*2)-e)}function jp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Kp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Yp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Jp(i,e){return i+Math.random()*(e-i)}function Zp(i){return i*(.5-Math.random())}function $p(i){i!==void 0&&(lu=i);let e=lu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qp(i){return i*pr}function em(i){return i*Fs}function tm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function nm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function im(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sm(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*h,c*d,o*l);break;case"YZY":i.set(c*d,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*d,o*u,o*l);break;case"XZX":i.set(o*u,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*u,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*u,o*l);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const vt={DEG2RAD:pr,RAD2DEG:Fs,generateUUID:Pn,clamp:ct,euclideanModulo:cl,mapLinear:Hp,inverseLerp:Wp,lerp:mr,damp:qp,pingpong:Xp,smoothstep:jp,smootherstep:Kp,randInt:Yp,randFloat:Jp,randFloatSpread:Zp,seededRandom:$p,degToRad:Qp,radToDeg:em,isPowerOfTwo:tm,ceilPowerOfTwo:nm,floorPowerOfTwo:im,setQuaternionFromProperEuler:sm,normalize:mt,denormalize:Cn},Nl=class Nl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nl.prototype.isVector2=!0;let Ge=Nl;class Kn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],b=r[a+3];if(h!==b||c!==d||l!==f||u!==g){let v=c*d+l*f+u*g+h*b;v<0&&(d=-d,f=-f,g=-g,b=-b,v=-v);let p=1-o;if(v<.9995){const S=Math.acos(v),y=Math.sin(S);p=Math.sin(p*S)/y,o=Math.sin(o*S)/y,c=c*p+d*o,l=l*p+f*o,u=u*p+g*o,h=h*p+b*o}else{c=c*p+d*o,l=l*p+f*o,u=u*p+g*o,h=h*p+b*o;const S=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=S,l*=S,u*=S,h*=S}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-o*f,e[t+2]=l*g+u*f+o*d-c*h,e[t+3]=u*g-o*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ul=class Ul{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $a.copy(this).projectOnVector(e),this.sub($a)}reflect(e){return this.sub($a.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ul.prototype.isVector3=!0;let F=Ul;const $a=new F,uu=new Kn,Fl=class Fl{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],b=s[0],v=s[3],p=s[6],S=s[1],y=s[4],m=s[7],x=s[2],_=s[5],w=s[8];return r[0]=a*b+o*S+c*x,r[3]=a*v+o*y+c*_,r[6]=a*p+o*m+c*w,r[1]=l*b+u*S+h*x,r[4]=l*v+u*y+h*_,r[7]=l*p+u*m+h*w,r[2]=d*b+f*S+g*x,r[5]=d*v+f*y+g*_,r[8]=d*p+f*m+g*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,f=l*r-a*c,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/g;return e[0]=h*b,e[1]=(s*l-u*n)*b,e[2]=(o*n-s*a)*b,e[3]=d*b,e[4]=(u*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Rs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qa.makeScale(e,t)),this}rotate(e){return Rs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qa.makeRotation(-e)),this}translate(e,t){return Rs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Fl.prototype.isMatrix3=!0;let tt=Fl;const Qa=new tt,hu=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),du=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rm(){const i={enabled:!0,workingColorSpace:mn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pt&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?Ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Rs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Rs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mn]:{primaries:e,whitePoint:n,transfer:Ra,toXYZ:hu,fromXYZ:du,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:hu,fromXYZ:du,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),i}const ot=rm();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ss;class am{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ss===void 0&&(ss=wr("canvas")),ss.width=e.width,ss.height=e.height;const s=ss.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=wr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ai(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ai(t[n]/255)*255):t[n]=ai(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let om=0;class ll{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Pn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(eo(s[a].image)):r.push(eo(s[a]))}else r=eo(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function eo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?am.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}let cm=0;const to=new F;class Nt extends Qi{constructor(e=Nt.DEFAULT_IMAGE,t=Nt.DEFAULT_MAPPING,n=Vn,s=Vn,r=Tt,a=Hn,o=on,c=rn,l=Nt.DEFAULT_ANISOTROPY,u=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Pn(),this.name="",this.source=new ll(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(to).x}get height(){return this.source.getSize(to).y}get depth(){return this.source.getSize(to).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yn:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case Ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yn:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case Ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=wd;Nt.DEFAULT_ANISOTROPY=1;const kl=class kl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],b=c[2],v=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-b)<.01&&Math.abs(g-v)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+b)<.1&&Math.abs(g+v)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,m=(f+1)/2,x=(p+1)/2,_=(u+d)/4,w=(h+b)/4,M=(g+v)/4;return y>m&&y>x?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=_/n,r=w/n):m>x?m<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(m),n=_/s,r=M/s):x<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(x),n=w/r,s=M/r),this.set(n,s,r,t),this}let S=Math.sqrt((v-g)*(v-g)+(h-b)*(h-b)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(v-g)/S,this.y=(h-b)/S,this.z=(d-u)/S,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kl.prototype.isVector4=!0;let lt=kl;class lm extends Qi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:n.depth},r=new Nt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Tt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new ll(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Lt extends lm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ud extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fd extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ua=class Ua{constructor(e,t,n,s,r,a,o,c,l,u,h,d,f,g,b,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,h,d,f,g,b,v)}set(e,t,n,s,r,a,o,c,l,u,h,d,f,g,b,v){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=b,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ua().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/rs.setFromMatrixColumn(e,0).length(),r=1/rs.setFromMatrixColumn(e,1).length(),a=1/rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=a*u,f=a*h,g=o*u,b=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){const d=c*u,f=c*h,g=l*u,b=l*h;t[0]=d+b*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){const d=c*u,f=c*h,g=l*u,b=l*h;t[0]=d-b*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const d=a*u,f=a*h,g=o*u,b=o*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+b,t[1]=c*h,t[5]=b*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,f=a*l,g=o*c,b=o*l;t[0]=c*u,t[4]=b-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-b*h}else if(e.order==="XZY"){const d=a*c,f=a*l,g=o*c,b=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+b,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=b*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(um,e,hm)}lookAt(e,t,n){const s=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),vi.crossVectors(n,cn),vi.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),vi.crossVectors(n,cn)),vi.normalize(),Ur.crossVectors(cn,vi),s[0]=vi.x,s[4]=Ur.x,s[8]=cn.x,s[1]=vi.y,s[5]=Ur.y,s[9]=cn.y,s[2]=vi.z,s[6]=Ur.z,s[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],b=n[6],v=n[10],p=n[14],S=n[3],y=n[7],m=n[11],x=n[15],_=s[0],w=s[4],M=s[8],E=s[12],A=s[1],P=s[5],C=s[9],I=s[13],D=s[2],L=s[6],k=s[10],B=s[14],q=s[3],O=s[7],X=s[11],U=s[15];return r[0]=a*_+o*A+c*D+l*q,r[4]=a*w+o*P+c*L+l*O,r[8]=a*M+o*C+c*k+l*X,r[12]=a*E+o*I+c*B+l*U,r[1]=u*_+h*A+d*D+f*q,r[5]=u*w+h*P+d*L+f*O,r[9]=u*M+h*C+d*k+f*X,r[13]=u*E+h*I+d*B+f*U,r[2]=g*_+b*A+v*D+p*q,r[6]=g*w+b*P+v*L+p*O,r[10]=g*M+b*C+v*k+p*X,r[14]=g*E+b*I+v*B+p*U,r[3]=S*_+y*A+m*D+x*q,r[7]=S*w+y*P+m*L+x*O,r[11]=S*M+y*C+m*k+x*X,r[15]=S*E+y*I+m*B+x*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],b=e[7],v=e[11],p=e[15],S=c*f-l*d,y=o*f-l*h,m=o*d-c*h,x=a*f-l*u,_=a*d-c*u,w=a*h-o*u;return t*(b*S-v*y+p*m)-n*(g*S-v*x+p*_)+s*(g*y-b*x+p*w)-r*(g*m-b*_+v*w)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],b=e[13],v=e[14],p=e[15],S=t*o-n*a,y=t*c-s*a,m=t*l-r*a,x=n*c-s*o,_=n*l-r*o,w=s*l-r*c,M=u*b-h*g,E=u*v-d*g,A=u*p-f*g,P=h*v-d*b,C=h*p-f*b,I=d*p-f*v,D=S*I-y*C+m*P+x*A-_*E+w*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/D;return e[0]=(o*I-c*C+l*P)*L,e[1]=(s*C-n*I-r*P)*L,e[2]=(b*w-v*_+p*x)*L,e[3]=(d*_-h*w-f*x)*L,e[4]=(c*A-a*I-l*E)*L,e[5]=(t*I-s*A+r*E)*L,e[6]=(v*m-g*w-p*y)*L,e[7]=(u*w-d*m+f*y)*L,e[8]=(a*C-o*A+l*M)*L,e[9]=(n*A-t*C-r*M)*L,e[10]=(g*_-b*m+p*S)*L,e[11]=(h*m-u*_-f*S)*L,e[12]=(o*E-a*P-c*M)*L,e[13]=(t*P-n*E+s*M)*L,e[14]=(b*y-g*x-v*S)*L,e[15]=(u*x-h*y+d*S)*L,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,f=r*u,g=r*h,b=a*u,v=a*h,p=o*h,S=c*l,y=c*u,m=c*h,x=n.x,_=n.y,w=n.z;return s[0]=(1-(b+p))*x,s[1]=(f+m)*x,s[2]=(g-y)*x,s[3]=0,s[4]=(f-m)*_,s[5]=(1-(d+p))*_,s[6]=(v+S)*_,s[7]=0,s[8]=(g+y)*w,s[9]=(v-S)*w,s[10]=(1-(d+b))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=rs.set(s[0],s[1],s[2]).length();const o=rs.set(s[4],s[5],s[6]).length(),c=rs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Sn.copy(this);const l=1/a,u=1/o,h=1/c;return Sn.elements[0]*=l,Sn.elements[1]*=l,Sn.elements[2]*=l,Sn.elements[4]*=u,Sn.elements[5]*=u,Sn.elements[6]*=u,Sn.elements[8]*=h,Sn.elements[9]*=h,Sn.elements[10]*=h,t.setFromRotationMatrix(Sn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Wn,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let g,b;if(c)g=r/(a-r),b=a*r/(a-r);else if(o===Wn)g=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Sr)g=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Wn,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let g,b;if(c)g=1/(a-r),b=a/(a-r);else if(o===Wn)g=-2/(a-r),b=-(a+r)/(a-r);else if(o===Sr)g=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ua.prototype.isMatrix4=!0;let Ke=Ua;const rs=new F,Sn=new Ke,um=new F(0,0,0),hm=new F(1,1,1),vi=new F,Ur=new F,cn=new F,fu=new Ke,pu=new Kn;class jn{constructor(e=0,t=0,n=0,s=jn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pu.setFromEuler(this),this.setFromQuaternion(pu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jn.DEFAULT_ORDER="XYZ";class ul{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let dm=0;const mu=new F,as=new Kn,Yn=new Ke,Fr=new F,Ks=new F,fm=new F,pm=new Kn,gu=new F(1,0,0),vu=new F(0,1,0),bu=new F(0,0,1),xu={type:"added"},mm={type:"removed"},os={type:"childadded",child:null},no={type:"childremoved",child:null};class Et extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Et.DEFAULT_UP.clone();const e=new F,t=new jn,n=new Kn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new tt}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=Et.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ul,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.multiply(as),this}rotateOnWorldAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.premultiply(as),this}rotateX(e){return this.rotateOnAxis(gu,e)}rotateY(e){return this.rotateOnAxis(vu,e)}rotateZ(e){return this.rotateOnAxis(bu,e)}translateOnAxis(e,t){return mu.copy(e).applyQuaternion(this.quaternion),this.position.add(mu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gu,e)}translateY(e){return this.translateOnAxis(vu,e)}translateZ(e){return this.translateOnAxis(bu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fr.copy(e):Fr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Ks,Fr,this.up):Yn.lookAt(Fr,Ks,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),as.setFromRotationMatrix(Yn),this.quaternion.premultiply(as.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xu),os.child=e,this.dispatchEvent(os),os.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mm),no.child=e,this.dispatchEvent(no),no.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xu),os.child=e,this.dispatchEvent(os),os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,e,fm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,pm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Et.DEFAULT_UP=new F(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class xn extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gm={type:"move"};class io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const b of e.hand.values()){const v=t.getJointPose(b,n),p=this._getHandJoint(l,b);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},kr={h:0,s:0,l:0};function so(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class De{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=cl(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=so(a,r,e+1/3),this.g=so(a,r,e),this.b=so(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){const n=kd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return ot.workingToColorSpace(Wt.copy(this),e),Math.round(ct(Wt.r*255,0,255))*65536+Math.round(ct(Wt.g*255,0,255))*256+Math.round(ct(Wt.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Wt.copy(this),t);const n=Wt.r,s=Wt.g,r=Wt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=It){ot.workingToColorSpace(Wt.copy(this),e);const t=Wt.r,n=Wt.g,s=Wt.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bi),e.getHSL(kr);const n=mr(bi.h,kr.h,t),s=mr(bi.s,kr.s,t),r=mr(bi.l,kr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wt=new De;De.NAMES=kd;class Ba extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const wn=new F,Jn=new F,ro=new F,Zn=new F,cs=new F,ls=new F,_u=new F,ao=new F,oo=new F,co=new F,lo=new lt,uo=new lt,ho=new lt;class an{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),wn.subVectors(e,t),s.cross(wn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){wn.subVectors(s,t),Jn.subVectors(n,t),ro.subVectors(e,t);const a=wn.dot(wn),o=wn.dot(Jn),c=wn.dot(ro),l=Jn.dot(Jn),u=Jn.dot(ro),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(l*c-o*u)*d,g=(a*u-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Zn.x),c.addScaledVector(a,Zn.y),c.addScaledVector(o,Zn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return lo.setScalar(0),uo.setScalar(0),ho.setScalar(0),lo.fromBufferAttribute(e,t),uo.fromBufferAttribute(e,n),ho.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(lo,r.x),a.addScaledVector(uo,r.y),a.addScaledVector(ho,r.z),a}static isFrontFacing(e,t,n,s){return wn.subVectors(n,t),Jn.subVectors(e,t),wn.cross(Jn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),wn.cross(Jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return an.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return an.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return an.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return an.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return an.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;cs.subVectors(s,n),ls.subVectors(r,n),ao.subVectors(e,n);const c=cs.dot(ao),l=ls.dot(ao);if(c<=0&&l<=0)return t.copy(n);oo.subVectors(e,s);const u=cs.dot(oo),h=ls.dot(oo);if(u>=0&&h<=u)return t.copy(s);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(cs,a);co.subVectors(e,r);const f=cs.dot(co),g=ls.dot(co);if(g>=0&&f<=g)return t.copy(r);const b=f*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(ls,o);const v=u*g-f*h;if(v<=0&&h-u>=0&&f-g>=0)return _u.subVectors(r,s),o=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(_u,o);const p=1/(v+b+d);return a=b*p,o=d*p,t.copy(n).addScaledVector(cs,a).addScaledVector(ls,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Gt{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Or.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Or.copy(n.boundingBox)),Or.applyMatrix4(e.matrixWorld),this.union(Or)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ys),Br.subVectors(this.max,Ys),us.subVectors(e.a,Ys),hs.subVectors(e.b,Ys),ds.subVectors(e.c,Ys),xi.subVectors(hs,us),_i.subVectors(ds,hs),Fi.subVectors(us,ds);let t=[0,-xi.z,xi.y,0,-_i.z,_i.y,0,-Fi.z,Fi.y,xi.z,0,-xi.x,_i.z,0,-_i.x,Fi.z,0,-Fi.x,-xi.y,xi.x,0,-_i.y,_i.x,0,-Fi.y,Fi.x,0];return!fo(t,us,hs,ds,Br)||(t=[1,0,0,0,1,0,0,0,1],!fo(t,us,hs,ds,Br))?!1:(zr.crossVectors(xi,_i),t=[zr.x,zr.y,zr.z],fo(t,us,hs,ds,Br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const $n=[new F,new F,new F,new F,new F,new F,new F,new F],En=new F,Or=new Gt,us=new F,hs=new F,ds=new F,xi=new F,_i=new F,Fi=new F,Ys=new F,Br=new F,zr=new F,ki=new F;function fo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ki.fromArray(i,r);const o=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),c=e.dot(ki),l=t.dot(ki),u=n.dot(ki);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const Dt=new F,Gr=new Ge;let vm=0;class Bt extends Qi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Id,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Gr.fromBufferAttribute(this,t),Gr.applyMatrix3(e),this.setXY(t,Gr.x,Gr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Cn(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Cn(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Cn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Cn(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Od extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Bd extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Yt extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const bm=new Gt,Js=new F,po=new F;class Dn{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):bm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Js.subVectors(e,this.center);const t=Js.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Js,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(po.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Js.copy(e.center).add(po)),this.expandByPoint(Js.copy(e.center).sub(po))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let xm=0;const vn=new Ke,mo=new Et,fs=new F,ln=new Gt,Zs=new Gt,kt=new F;class tn extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Op(e)?Bd:Od)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return mo.lookAt(e),mo.updateMatrix(),this.applyMatrix4(mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Yt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gt);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Zs.setFromBufferAttribute(o),this.morphTargetsRelative?(kt.addVectors(ln.min,Zs.min),ln.expandByPoint(kt),kt.addVectors(ln.max,Zs.max),ln.expandByPoint(kt)):(ln.expandByPoint(Zs.min),ln.expandByPoint(Zs.max))}ln.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(kt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)kt.fromBufferAttribute(o,l),c&&(fs.fromBufferAttribute(e,l),kt.add(fs)),s=Math.max(s,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[];for(let M=0;M<n.count;M++)o[M]=new F,c[M]=new F;const l=new F,u=new F,h=new F,d=new Ge,f=new Ge,g=new Ge,b=new F,v=new F;function p(M,E,A){l.fromBufferAttribute(n,M),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,A),d.fromBufferAttribute(r,M),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,A),u.sub(l),h.sub(l),f.sub(d),g.sub(d);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(b.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(P),v.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(P),o[M].add(b),o[E].add(b),o[A].add(b),c[M].add(v),c[E].add(v),c[A].add(v))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let M=0,E=S.length;M<E;++M){const A=S[M],P=A.start,C=A.count;for(let I=P,D=P+C;I<D;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const y=new F,m=new F,x=new F,_=new F;function w(M){x.fromBufferAttribute(s,M),_.copy(x);const E=o[M];y.copy(E),y.sub(x.multiplyScalar(x.dot(E))).normalize(),m.crossVectors(_,E);const P=m.dot(c[M])<0?-1:1;a.setXYZW(M,y.x,y.y,y.z,P)}for(let M=0,E=S.length;M<E;++M){const A=S[M],P=A.start,C=A.count;for(let I=P,D=P+C;I<D;I+=3)w(e.getX(I+0)),w(e.getX(I+1)),w(e.getX(I+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new F,r=new F,a=new F,o=new F,c=new F,l=new F,u=new F,h=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),b=e.getX(d+1),v=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,v),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,v),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u);let f=0,g=0;for(let b=0,v=c.length;b<v;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new Bt(d,u,h)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new tn,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _m{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Id,this.updateRanges=[],this.version=0,this.uuid=Pn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}}const $t=new F;class hl{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Cn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Cn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Cn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Cn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ca("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new hl(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ca("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const go=new F,ym=new F,Mm=new tt;class Bn{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=go.subVectors(n,t).cross(ym.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(go),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Mm.getNormalMatrix(e),s=this.coplanarPoint(go).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Sm=0;class _n extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Pn(),this.name="",this.type="Material",this.blending=fr,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pd,this.blendDst=md,this.blendEquation=Gn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Za,this.stencilZFail=Za,this.stencilZPass=Za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Bn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Qn=new F,vo=new F,Vr=new F,Hr=new F;class Lr{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qn.copy(this.origin).addScaledVector(this.direction,t),Qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vo.copy(e).add(t).multiplyScalar(.5),Vr.copy(t).sub(e).normalize(),Hr.copy(this.origin).sub(vo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Vr),o=Hr.dot(this.direction),c=-Hr.dot(Vr),l=Hr.lengthSq(),u=Math.abs(1-a*a);let h,d,f,g;if(u>0)if(h=a*c-o,d=a*o-c,g=r*u,h>=0)if(d>=-g)if(d<=g){const b=1/u;h*=b,d*=b,f=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(vo).addScaledVector(Vr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Qn.subVectors(e.center,this.origin);const n=Qn.dot(this.direction),s=Qn.dot(Qn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Qn)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,b=t.y-a.y,v=t.z-a.z,p=n.x-a.x,S=n.y-a.y,y=n.z-a.z,m=Math.abs(c),x=Math.abs(l),_=Math.abs(u);let w,M,E,A,P,C,I,D,L,k,B,q;if(m>=x&&m>=_?(E=c,C=h,L=g,q=p,c>=0?(w=l,M=u,A=d,P=f,I=b,D=v,k=S,B=y):(w=u,M=l,A=f,P=d,I=v,D=b,k=y,B=S)):x>=_?(E=l,C=d,L=b,q=S,l>=0?(w=u,M=c,A=f,P=h,I=v,D=g,k=y,B=p):(w=c,M=u,A=h,P=f,I=g,D=v,k=p,B=y)):(E=u,C=f,L=v,q=y,u>=0?(w=c,M=l,A=h,P=d,I=g,D=b,k=p,B=S):(w=l,M=c,A=d,P=h,I=b,D=g,k=S,B=p)),E===0)return null;const O=w/E,X=M/E,U=1/E,Z=A-O*C,ie=P-X*C,ge=I-O*L,he=D-X*L,ne=k-O*q,H=B-X*q,j=ne*he-H*ge,oe=Z*H-ie*ne,de=ge*ie-he*Z;if(s){if(j<0||oe<0||de<0)return null}else if((j<0||oe<0||de<0)&&(j>0||oe>0||de>0))return null;const ce=j+oe+de;if(ce===0)return null;const ye=U*(j*C+oe*L+de*q);return(ce>0?ye<0:ye>0)?null:this.at(ye/ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ci extends _n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const yu=new Ke,Oi=new Lr,Wr=new Dn,Mu=new F,qr=new F,Xr=new F,jr=new F,bo=new F,Kr=new F,Su=new F,Yr=new F;class xt extends Et{constructor(e=new tn,t=new Ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Kr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],h=r[c];u!==0&&(bo.fromBufferAttribute(h,e),a?Kr.addScaledVector(bo,u):Kr.addScaledVector(bo.sub(t),u))}t.add(Kr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),Oi.copy(e.ray).recast(e.near),!(Wr.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(Wr,Mu)===null||Oi.origin.distanceToSquared(Mu)>(e.far-e.near)**2))&&(yu.copy(r).invert(),Oi.copy(e.ray).applyMatrix4(yu),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Oi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){const v=d[g],p=a[v.materialIndex],S=Math.max(v.start,f.start),y=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));for(let m=S,x=y;m<x;m+=3){const _=o.getX(m),w=o.getX(m+1),M=o.getX(m+2);s=Jr(this,p,e,n,l,u,h,_,w,M),s&&(s.faceIndex=Math.floor(m/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let v=g,p=b;v<p;v+=3){const S=o.getX(v),y=o.getX(v+1),m=o.getX(v+2);s=Jr(this,a,e,n,l,u,h,S,y,m),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){const v=d[g],p=a[v.materialIndex],S=Math.max(v.start,f.start),y=Math.min(c.count,Math.min(v.start+v.count,f.start+f.count));for(let m=S,x=y;m<x;m+=3){const _=m,w=m+1,M=m+2;s=Jr(this,p,e,n,l,u,h,_,w,M),s&&(s.faceIndex=Math.floor(m/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let v=g,p=b;v<p;v+=3){const S=v,y=v+1,m=v+2;s=Jr(this,a,e,n,l,u,h,S,y,m),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}}function wm(i,e,t,n,s,r,a,o){let c;if(e.side===Kt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Di,o),c===null)return null;Yr.copy(o),Yr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Yr);return l<t.near||l>t.far?null:{distance:l,point:Yr.clone(),object:i}}function Jr(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,qr),i.getVertexPosition(c,Xr),i.getVertexPosition(l,jr);const u=wm(i,e,t,n,qr,Xr,jr,Su);if(u){const h=new F;an.getBarycoord(Su,qr,Xr,jr,h),s&&(u.uv=an.getInterpolatedAttribute(s,o,c,l,h,new Ge)),r&&(u.uv1=an.getInterpolatedAttribute(r,o,c,l,h,new Ge)),a&&(u.normal=an.getInterpolatedAttribute(a,o,c,l,h,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new F,materialIndex:0};an.getNormal(qr,Xr,jr,d.normal),u.face=d,u.barycoord=h}return u}const $s=new lt,wu=new lt,Eu=new lt,Em=new lt,Tu=new Ke,Zr=new F,xo=new Dn,Au=new Ke,_o=new Lr;class Tm extends xt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nu,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gt),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zr),this.boundingBox.expandByPoint(Zr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zr),this.boundingSphere.expandByPoint(Zr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xo.copy(this.boundingSphere),xo.applyMatrix4(s),e.ray.intersectsSphere(xo)!==!1&&(Au.copy(s).invert(),_o.copy(e.ray).applyMatrix4(Au),!(this.boundingBox!==null&&_o.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,_o)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ep?this.bindMatrixInverse.copy(this.bindMatrix).invert():qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;wu.fromBufferAttribute(s.attributes.skinIndex,e),Eu.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?($s.copy(t),t.set(0,0,0,0)):($s.set(...t,1),t.set(0,0,0)),$s.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=Eu.getComponent(r);if(a!==0){const o=wu.getComponent(r);Tu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Em.copy($s).applyMatrix4(Tu),a)}}return t.isVector4&&(t.w=$s.w),t.applyMatrix4(this.bindMatrixInverse)}}class zd extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ii extends Nt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=wt,u=wt,h,d){super(null,a,o,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ru=new Ke,Am=new Ke;class dl{constructor(e=[],t=[]){this.uuid=Pn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:Am;Ru.multiplyMatrices(o,t[r]),Ru.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new dl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Ii(t,e,e,on,pn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(qe("Skeleton: No bone found with UUID:",r),a=new zd),this.bones.push(a),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Er extends Bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ps=new Ke,Cu=new Ke,$r=[],Pu=new Gt,Rm=new Ke,Qs=new xt,er=new Dn;class fl extends xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Er(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Rm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ps),Pu.copy(e.boundingBox).applyMatrix4(ps),this.boundingBox.union(Pu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ps),er.copy(e.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(er)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(n),e.ray.intersectsSphere(er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ps),Cu.multiplyMatrices(n,ps),Qs.matrixWorld=Cu,Qs.raycast(e,$r);for(let a=0,o=$r.length;a<o;a++){const c=$r[a];c.instanceId=r,c.object=this,t.push(c)}$r.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ii(new Float32Array(s*this.count),s,this.count,Us,pn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Bi=new Dn,Cm=new Ge(.5,.5),Qr=new F;class Gs{constructor(e=new Bn,t=new Bn,n=new Bn,s=new Bn,r=new Bn,a=new Bn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],b=r[9],v=r[10],p=r[11],S=r[12],y=r[13],m=r[14],x=r[15];if(s[0].setComponents(l-a,f-u,p-g,x-S).normalize(),s[1].setComponents(l+a,f+u,p+g,x+S).normalize(),s[2].setComponents(l+o,f+h,p+b,x+y).normalize(),s[3].setComponents(l-o,f-h,p-b,x-y).normalize(),n)s[4].setComponents(c,d,v,m).normalize(),s[5].setComponents(l-c,f-d,p-v,x-m).normalize();else if(s[4].setComponents(l-c,f-d,p-v,x-m).normalize(),t===Wn)s[5].setComponents(l+c,f+d,p+v,x+m).normalize();else if(t===Sr)s[5].setComponents(c,d,v,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(e){Bi.center.set(0,0,0);const t=Cm.distanceTo(e.center);return Bi.radius=.7071067811865476+t,Bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Qr.x=s.normal.x>0?e.max.x:e.min.x,Qr.y=s.normal.y>0?e.max.y:e.min.y,Qr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Gd extends _n{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Pa=new F,Da=new F,Du=new Ke,tr=new Lr,ea=new Dn,yo=new F,Lu=new F;class pl extends Et{constructor(e=new tn,t=new Gd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Pa.fromBufferAttribute(t,s-1),Da.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Pa.distanceTo(Da);e.setAttribute("lineDistance",new Yt(n,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(s),ea.radius+=r,e.ray.intersectsSphere(ea)===!1)return;Du.copy(s).invert(),tr.copy(e.ray).applyMatrix4(Du);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let b=f,v=g-1;b<v;b+=l){const p=u.getX(b),S=u.getX(b+1),y=ta(this,e,tr,c,p,S,b);y&&t.push(y)}if(this.isLineLoop){const b=u.getX(g-1),v=u.getX(f),p=ta(this,e,tr,c,b,v,g-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let b=f,v=g-1;b<v;b+=l){const p=ta(this,e,tr,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){const b=ta(this,e,tr,c,g-1,f,g-1);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ta(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(Pa.fromBufferAttribute(o,s),Da.fromBufferAttribute(o,r),t.distanceSqToSegment(Pa,Da,yo,Lu)>n)return;yo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(yo);if(!(l<e.near||l>e.far))return{distance:l,point:Lu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Iu=new F,Nu=new F;class Pm extends pl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Iu.fromBufferAttribute(t,s),Nu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Iu.distanceTo(Nu);e.setAttribute("lineDistance",new Yt(n,1))}else qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Dm extends pl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Vd extends _n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Uu=new Ke,Pc=new Lr,na=new Dn,ia=new F;class Lm extends Et{constructor(e=new tn,t=new Vd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(s),na.radius+=r,e.ray.intersectsSphere(na)===!1)return;Uu.copy(s).invert(),Pc.copy(e.ray).applyMatrix4(Uu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,b=f;g<b;g++){const v=l.getX(g);ia.fromBufferAttribute(h,v),Fu(ia,v,c,s,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,b=f;g<b;g++)ia.fromBufferAttribute(h,g),Fu(ia,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Fu(i,e,t,n,s,r,a){const o=Pc.distanceSqToPoint(i);if(o<t){const c=new F;Pc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Im extends Nt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=wt,this.minFilter=wt,this.generateMipmaps=!1,this.needsUpdate=!0}}class Hd extends Nt{constructor(e=[],t=Ji,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class li extends Nt{constructor(e,t,n=Xn,s,r,a,o=wt,c=wt,l,u=ci,h=1){if(u!==ci&&u!==Ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ll(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Nm extends li{constructor(e,t=Xn,n=Ji,s,r,a=wt,o=wt,c,l=ci){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Wd extends Nt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ni extends tn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(h,2));function g(b,v,p,S,y,m,x,_,w,M,E){const A=m/w,P=x/M,C=m/2,I=x/2,D=_/2,L=w+1,k=M+1;let B=0,q=0;const O=new F;for(let X=0;X<k;X++){const U=X*P-I;for(let Z=0;Z<L;Z++){const ie=Z*A-C;O[b]=ie*S,O[v]=U*y,O[p]=D,l.push(O.x,O.y,O.z),O[b]=0,O[v]=0,O[p]=_>0?1:-1,u.push(O.x,O.y,O.z),h.push(Z/w),h.push(1-X/M),B+=1}}for(let X=0;X<M;X++)for(let U=0;U<w;U++){const Z=d+U+L*X,ie=d+U+L*(X+1),ge=d+(U+1)+L*(X+1),he=d+(U+1)+L*X;c.push(Z,ie,he),c.push(ie,ge,he),q+=6}o.addGroup(f,q,E),f+=q,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ni(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ml extends tn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new F,u=new Ge;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const f=n+h/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(o,3)),this.setAttribute("uv",new Yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ml(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class es extends tn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=e/o,d=t/c,f=[],g=[],b=[],v=[];for(let p=0;p<u;p++){const S=p*d-a;for(let y=0;y<l;y++){const m=y*h-r;g.push(m,-S,0),b.push(0,0,1),v.push(y/o),v.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){const y=S+l*p,m=S+l*(p+1),x=S+1+l*(p+1),_=S+1+l*p;f.push(y,m,_),f.push(m,x,_)}this.setIndex(f),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(b,3)),this.setAttribute("uv",new Yt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new es(e.width,e.height,e.widthSegments,e.heightSegments)}}function ks(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(ku(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ku(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Qt(i){const e={};for(let t=0;t<i.length;t++){const n=ks(i[t]);for(const s in n)e[s]=n[s]}return e}function ku(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Um(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function qd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const Xi={clone:ks,merge:Qt};var Fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class At extends _n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fm,this.fragmentShader=km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=Um(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new De().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Om extends At{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Os extends _n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mr,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ln extends Os{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Bm extends _n{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mr,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class Dc extends _n{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mr,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Qc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Xd extends _n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class zm extends _n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function wi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function xa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Gm(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Ou(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Vm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Vs{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Hm extends Vs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:su,endingEnd:su}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ru:r=e,o=2*t-n;break;case au:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ru:a=e,c=2*n-t;break;case au:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),b=g*g,v=b*g,p=-d*v+2*d*b-d*g,S=(1+d)*v+(-1.5-2*d)*b+(-.5+d)*g+1,y=(-1-f)*v+(1.5+f)*b+.5*g,m=f*v-f*b;for(let x=0;x!==o;++x)r[x]=p*a[u+x]+S*a[l+x]+y*a[c+x]+m*a[h+x];return r}}class Wm extends Vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}}class qm extends Vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Xm extends Vs{interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){const g=(n-t)/(s-t),b=1-g;for(let v=0;v!==o;++v)r[v]=a[l+v]*b+a[c+v]*g;return r}const d=o*2,f=e-1;for(let g=0;g!==o;++g){const b=a[l+g],v=a[c+g],p=f*d+g*2,S=h[p],y=h[p+1],m=e*d+g*2,x=u[m],_=u[m+1],w=Km(n,t,S,x,s);r[g]=jd(w,b,y,_,v)}return r}}function jd(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function jm(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Km(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){const o=jd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;const c=jm(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}class In{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wi(t,this.TimeBufferType),this.values=wi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wi(e.times,Array),values:wi(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),xa(e.settings)&&(n.settings={inTangents:wi(e.settings.inTangents,Array),outTangents:wi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new Xm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _r:t=this.InterpolantFactoryMethodDiscrete;break;case yr:t=this.InterpolantFactoryMethodLinear;break;case Ja:t=this.InterpolantFactoryMethodSmooth;break;case iu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return yr;case this.InterpolantFactoryMethodSmooth:return Ja;case this.InterpolantFactoryMethodBezier:return iu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;xa(this.settings)&&(Bu(this.settings.inTangents,e),Bu(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){Qe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Qe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Bp(s))for(let o=0,c=s.length;o!==c;++o){const l=s[o];if(isNaN(l)){Qe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ja,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{const h=o*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){const b=t[h+g];if(b!==t[d+g]||b!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,xa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function Bu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=yr;class Hs extends In{constructor(e,t,n){super(e,t,n)}}Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=_r;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;class Kd extends In{constructor(e,t,n,s){super(e,t,n,s)}}Kd.prototype.ValueTypeName="color";class Tr extends In{constructor(e,t,n,s){super(e,t,n,s)}}Tr.prototype.ValueTypeName="number";class Ym extends Vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t);let l=e*o;for(let u=l+o;l!==u;l+=4)Kn.slerpFlat(r,0,a,l-o,a,l,c);return r}}class Ar extends In{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ym(this.times,this.values,this.getValueSize(),e)}}Ar.prototype.ValueTypeName="quaternion";Ar.prototype.InterpolantFactoryMethodSmooth=void 0;class Ws extends In{constructor(e,t,n){super(e,t,n)}}Ws.prototype.ValueTypeName="string";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=_r;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;class La extends In{constructor(e,t,n,s){super(e,t,n,s)}}La.prototype.ValueTypeName="vector";class Jm{constructor(e="",t=-1,n=[],s=Ap){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Pn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push($m(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(In.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const u=Gm(c);c=Ou(c,1,u),l=Ou(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Tr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],u=l.name.match(r);if(u&&u.length>1){const h=u[1];let d=s[h];d||(s[h]=d=[]),d.push(l)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Zm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Tr;case"vector":case"vector2":case"vector3":case"vector4":return La;case"color":return Kd;case"quaternion":return Ar;case"bool":case"boolean":return Hs;case"string":return Ws}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function $m(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Zm(i.type);if(i.times===void 0){const n=[],s=[];Vm(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),xa(i.settings)&&(t.settings={inTangents:wi(i.settings.inTangents,Float32Array),outTangents:wi(i.settings.outTangents,Float32Array)}),t}const si={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(zu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!zu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function zu(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Yd{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){const f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Qm=new Yd;class qs{constructor(e){this.manager=e!==void 0?e:Qm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}qs.DEFAULT_MATERIAL_NAME="__DEFAULT";const ei={};class eg extends Error{constructor(e,t){super(e),this.response=t}}class gl extends qs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=si.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ei[e]!==void 0){ei[e].push({onLoad:t,onProgress:n,onError:s});return}ei[e]=[],ei[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&qe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=ei[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let b=0;const v=new ReadableStream({start(p){S();function S(){h.read().then(({done:y,value:m})=>{if(y)p.close();else{b+=m.byteLength;const x=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:f});for(let _=0,w=u.length;_<w;_++){const M=u[_];M.onProgress&&M.onProgress(x)}p.enqueue(m),S()}},y=>{p.error(y)})}}});return new Response(v)}else throw new eg(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{si.add(`file:${e}`,l);const u=ei[e];delete ei[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{const u=ei[e];if(u===void 0)throw this.manager.itemError(e),l;delete ei[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ms=new WeakMap;class tg extends qs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=si.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=ms.get(a);h===void 0&&(h=[],ms.set(a,h)),h.push({onLoad:t,onError:s})}return a}const o=wr("img");function c(){u(),t&&t(this);const h=ms.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}ms.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),si.remove(`image:${e}`);const d=ms.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(h)}ms.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),si.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class Jd extends qs{constructor(e){super(e)}load(e,t,n,s){const r=new Nt,a=new tg(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class za extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class vl extends za{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Mo=new Ke,Gu=new F,Vu=new F;class bl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gs,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Gu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gu),Vu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Mo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Mo,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Sr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Mo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const sa=new F,ra=new Kn,Fn=new F;class Zd extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sa,ra,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,ra,Fn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(sa,ra,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,ra,Fn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const yi=new F,Hu=new Ge,Wu=new Ge;class jt extends Zd{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yi.x,yi.y).multiplyScalar(-e/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-e/yi.z)}getViewSize(e,t){return this.getViewBounds(e,Hu,Wu),t.subVectors(Wu,Hu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(pr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class ng extends bl{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Fs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class ig extends za{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ng}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class sg extends bl{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0}}class xl extends za{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new sg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class fi extends Zd{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class rg extends bl{constructor(){super(new fi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _l extends za{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new rg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class gr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const So=new WeakMap;class ag extends qs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&qe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&qe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=si.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{So.has(a)===!0?(s&&s(So.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return si.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),So.set(c,l),si.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});si.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const gs=-90,vs=1;class og extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new jt(gs,vs,e,t);s.layers=this.layers,this.add(s);const r=new jt(gs,vs,e,t);r.layers=this.layers,this.add(r);const a=new jt(gs,vs,e,t);a.layers=this.layers,this.add(a);const o=new jt(gs,vs,e,t);o.layers=this.layers,this.add(o);const c=new jt(gs,vs,e,t);c.layers=this.layers,this.add(c);const l=new jt(gs,vs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class cg extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const yl="\\[\\]\\.:\\/",lg=new RegExp("["+yl+"]","g"),Ml="[^"+yl+"]",ug="[^"+yl.replace("\\.","")+"]",hg=/((?:WC+[\/:])*)/.source.replace("WC",Ml),dg=/(WCOD+)?/.source.replace("WCOD",ug),fg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ml),pg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ml),mg=new RegExp("^"+hg+dg+fg+pg+"$"),gg=["material","materials","bones","map"];class vg{constructor(e,t,n){const s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class gt{constructor(e,t,n){this.path=t,this.parsedPath=n||gt.parseTrackName(t),this.node=gt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new gt.Composite(e,t,n):new gt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lg,"")}static parseTrackName(e){const t=mg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);gg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=gt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[s];if(a===void 0){const l=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}gt.Composite=vg;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const qu=new Ke;class Sl{constructor(e,t,n=0,s=1/0){this.ray=new Lr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ul,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return qu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qu),this}intersectObject(e,t=!0,n=[]){return Lc(e,this,n,t),n.sort(Xu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Lc(e[s],this,n,t);return n.sort(Xu),n}}function Xu(i,e){return i.distance-e.distance}function Lc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Lc(r[a],e,t,!0)}}const Ol=class Ol{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Ol.prototype.isMatrix2=!0;let ju=Ol;const Ku=new Ge;class bg{constructor(e=new Ge(1/0,1/0),t=new Ge(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ku.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ku).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}function Yu(i,e,t,n){const s=xg(n);switch(t){case Pd:return i*e;case Us:return i*e/s.components*s.byteLength;case sl:return i*e/s.components*s.byteLength;case $i:return i*e*2/s.components*s.byteLength;case rl:return i*e*2/s.components*s.byteLength;case Dd:return i*e*3/s.components*s.byteLength;case on:return i*e*4/s.components*s.byteLength;case al:return i*e*4/s.components*s.byteLength;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case va:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ec:case nc:return Math.max(i,16)*Math.max(e,8)/4;case Qo:case tc:return Math.max(i,8)*Math.max(e,8)/2;case ic:case sc:case ac:case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case rc:case Ta:case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Sc:case wc:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Aa:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xg(i){switch(i){case rn:case Td:return{byteLength:1,components:1};case Zi:case Ad:case Jt:return{byteLength:2,components:1};case nl:case il:return{byteLength:2,components:4};case Xn:case tl:case pn:return{byteLength:4,components:1};case Rd:case Cd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$c}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$c);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $d(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function _g(i){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],b=h[f];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,h[d]=b)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const b=h[f];i.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var yg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mg=`#ifdef USE_ALPHAHASH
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
#endif`,Sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ag=`#ifdef USE_AOMAP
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
#endif`,Rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cg=`#ifdef USE_BATCHING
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
#endif`,Pg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ig=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ng=`#ifdef USE_IRIDESCENCE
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
#endif`,Ug=`#ifdef USE_BUMPMAP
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
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wg=`#define PI 3.141592653589793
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
} // validated`,qg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xg=`vec3 transformedNormal = objectNormal;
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
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",$g=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qg=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c0=`#ifdef USE_GRADIENTMAP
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
}`,l0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,f0=`#ifdef USE_ENVMAP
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
#endif`,p0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b0=`PhysicalMaterial material;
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
#endif`,x0=`uniform sampler2D dfgLUT;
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
}`,_0=`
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
#endif`,y0=`#if defined( RE_IndirectDiffuse )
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
#endif`,M0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S0=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,w0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D0=`#if defined( USE_POINTS_UV )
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
#endif`,L0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,F0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`#ifdef USE_MORPHTARGETS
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
#endif`,O0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,W0=`#ifdef USE_NORMALMAP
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
#endif`,q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ev=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,av=`float getShadowMask() {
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
}`,ov=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cv=`#ifdef USE_SKINNING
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
#endif`,lv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uv=`#ifdef USE_SKINNING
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
#endif`,hv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mv=`#ifdef USE_TRANSMISSION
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
#endif`,gv=`#ifdef USE_TRANSMISSION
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_v=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mv=`uniform sampler2D t2D;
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Av=`#include <common>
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
}`,Rv=`#if DEPTH_PACKING == 3200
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
}`,Cv=`#define DISTANCE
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
}`,Pv=`#define DISTANCE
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
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iv=`uniform float scale;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Uv=`#include <common>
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
}`,Fv=`uniform vec3 diffuse;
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
}`,kv=`#define LAMBERT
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
}`,Ov=`#define LAMBERT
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
}`,Bv=`#define MATCAP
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
}`,zv=`#define MATCAP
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
}`,Gv=`#define NORMAL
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
}`,Vv=`#define NORMAL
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
}`,Hv=`#define PHONG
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
}`,Wv=`#define PHONG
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
}`,qv=`#define STANDARD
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
}`,Xv=`#define STANDARD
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
}`,jv=`#define TOON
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
}`,Kv=`#define TOON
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
}`,Yv=`uniform float size;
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
}`,Jv=`uniform vec3 diffuse;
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
}`,Zv=`#include <common>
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
}`,$v=`uniform vec3 color;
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
}`,Qv=`uniform float rotation;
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
}`,eb=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:yg,alphahash_pars_fragment:Mg,alphamap_fragment:Sg,alphamap_pars_fragment:wg,alphatest_fragment:Eg,alphatest_pars_fragment:Tg,aomap_fragment:Ag,aomap_pars_fragment:Rg,batching_pars_vertex:Cg,batching_vertex:Pg,begin_vertex:Dg,beginnormal_vertex:Lg,bsdfs:Ig,iridescence_fragment:Ng,bumpmap_pars_fragment:Ug,clipping_planes_fragment:Fg,clipping_planes_pars_fragment:kg,clipping_planes_pars_vertex:Og,clipping_planes_vertex:Bg,color_fragment:zg,color_pars_fragment:Gg,color_pars_vertex:Vg,color_vertex:Hg,common:Wg,cube_uv_reflection_fragment:qg,defaultnormal_vertex:Xg,displacementmap_pars_vertex:jg,displacementmap_vertex:Kg,emissivemap_fragment:Yg,emissivemap_pars_fragment:Jg,colorspace_fragment:Zg,colorspace_pars_fragment:$g,envmap_fragment:Qg,envmap_common_pars_fragment:e0,envmap_pars_fragment:t0,envmap_pars_vertex:n0,envmap_physical_pars_fragment:f0,envmap_vertex:i0,fog_vertex:s0,fog_pars_vertex:r0,fog_fragment:a0,fog_pars_fragment:o0,gradientmap_pars_fragment:c0,lightmap_pars_fragment:l0,lights_lambert_fragment:u0,lights_lambert_pars_fragment:h0,lights_pars_begin:d0,lights_toon_fragment:p0,lights_toon_pars_fragment:m0,lights_phong_fragment:g0,lights_phong_pars_fragment:v0,lights_physical_fragment:b0,lights_physical_pars_fragment:x0,lights_fragment_begin:_0,lights_fragment_maps:y0,lights_fragment_end:M0,lightprobes_pars_fragment:S0,logdepthbuf_fragment:w0,logdepthbuf_pars_fragment:E0,logdepthbuf_pars_vertex:T0,logdepthbuf_vertex:A0,map_fragment:R0,map_pars_fragment:C0,map_particle_fragment:P0,map_particle_pars_fragment:D0,metalnessmap_fragment:L0,metalnessmap_pars_fragment:I0,morphinstance_vertex:N0,morphcolor_vertex:U0,morphnormal_vertex:F0,morphtarget_pars_vertex:k0,morphtarget_vertex:O0,normal_fragment_begin:B0,normal_fragment_maps:z0,normal_pars_fragment:G0,normal_pars_vertex:V0,normal_vertex:H0,normalmap_pars_fragment:W0,clearcoat_normal_fragment_begin:q0,clearcoat_normal_fragment_maps:X0,clearcoat_pars_fragment:j0,iridescence_pars_fragment:K0,opaque_fragment:Y0,packing:J0,premultiplied_alpha_fragment:Z0,project_vertex:$0,dithering_fragment:Q0,dithering_pars_fragment:ev,roughnessmap_fragment:tv,roughnessmap_pars_fragment:nv,shadowmap_pars_fragment:iv,shadowmap_pars_vertex:sv,shadowmap_vertex:rv,shadowmask_pars_fragment:av,skinbase_vertex:ov,skinning_pars_vertex:cv,skinning_vertex:lv,skinnormal_vertex:uv,specularmap_fragment:hv,specularmap_pars_fragment:dv,tonemapping_fragment:fv,tonemapping_pars_fragment:pv,transmission_fragment:mv,transmission_pars_fragment:gv,uv_pars_fragment:vv,uv_pars_vertex:bv,uv_vertex:xv,worldpos_vertex:_v,background_vert:yv,background_frag:Mv,backgroundCube_vert:Sv,backgroundCube_frag:wv,cube_vert:Ev,cube_frag:Tv,depth_vert:Av,depth_frag:Rv,distance_vert:Cv,distance_frag:Pv,equirect_vert:Dv,equirect_frag:Lv,linedashed_vert:Iv,linedashed_frag:Nv,meshbasic_vert:Uv,meshbasic_frag:Fv,meshlambert_vert:kv,meshlambert_frag:Ov,meshmatcap_vert:Bv,meshmatcap_frag:zv,meshnormal_vert:Gv,meshnormal_frag:Vv,meshphong_vert:Hv,meshphong_frag:Wv,meshphysical_vert:qv,meshphysical_frag:Xv,meshtoon_vert:jv,meshtoon_frag:Kv,points_vert:Yv,points_frag:Jv,shadow_vert:Zv,shadow_frag:$v,sprite_vert:Qv,sprite_frag:eb},Me={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},zn={basic:{uniforms:Qt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Qt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Qt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Qt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Qt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new De(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Qt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Qt([Me.points,Me.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Qt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Qt([Me.common,Me.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Qt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Qt([Me.sprite,Me.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:Qt([Me.common,Me.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:Qt([Me.lights,Me.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};zn.physical={uniforms:Qt([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const aa={r:0,b:0,g:0},tb=new Ke,Qd=new tt;Qd.set(-1,0,0,0,1,0,0,0,1);function nb(i,e,t,n,s,r){const a=new De(0);let o=s===!0?0:1,c,l,u=null,h=0,d=null;function f(S){let y=S.isScene===!0?S.background:null;if(y&&y.isTexture){const m=S.backgroundBlurriness>0;y=e.get(y,m)}return y}function g(S){let y=!1;const m=f(S);m===null?v(a,o):m&&m.isColor&&(v(m,1),y=!0);const x=i.xr.getEnvironmentBlendMode();x==="additive"?t.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(S,y){const m=f(y);m&&(m.isCubeTexture||m.mapping===Oa)?(l===void 0&&(l=new xt(new Ni(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:ks(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(x,_,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(tb.makeRotationFromEuler(y.backgroundRotation)).transpose(),m.isCubeTexture&&m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Qd),l.material.toneMapped=ot.getTransfer(m.colorSpace)!==pt,(u!==m||h!==m.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=m,h=m.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new xt(new es(2,2),new At({name:"BackgroundMaterial",uniforms:ks(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ot.getTransfer(m.colorSpace)!==pt,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||h!==m.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=m,h=m.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function v(S,y){S.getRGB(aa,qd(i)),t.buffers.color.setClear(aa.r,aa.g,aa.b,y,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),o=y,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,v(a,o)},render:g,addToRenderList:b,dispose:p}}function ib(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(P,C,I,D,L){let k=!1;const B=h(P,D,I,C);r!==B&&(r=B,l(r.object)),k=f(P,D,I,L),k&&g(P,D,I,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,m(P,C,I,D),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function h(P,C,I,D){const L=D.wireframe===!0;let k=n[C.id];k===void 0&&(k={},n[C.id]=k);const B=P.isInstancedMesh===!0?P.id:0;let q=k[B];q===void 0&&(q={},k[B]=q);let O=q[I.id];O===void 0&&(O={},q[I.id]=O);let X=O[L];return X===void 0&&(X=d(c()),O[L]=X),X}function d(P){const C=[],I=[],D=[];for(let L=0;L<t;L++)C[L]=0,I[L]=0,D[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:D,object:P,attributes:{},index:null}}function f(P,C,I,D){const L=r.attributes,k=C.attributes;let B=0;const q=I.getAttributes();for(const O in q)if(q[O].location>=0){const U=L[O];let Z=k[O];if(Z===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor)),U===void 0||U.attribute!==Z||Z&&U.data!==Z.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function g(P,C,I,D){const L={},k=C.attributes;let B=0;const q=I.getAttributes();for(const O in q)if(q[O].location>=0){let U=k[O];U===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(U=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(U=P.instanceColor));const Z={};Z.attribute=U,U&&U.data&&(Z.data=U.data),L[O]=Z,B++}r.attributes=L,r.attributesNum=B,r.index=D}function b(){const P=r.newAttributes;for(let C=0,I=P.length;C<I;C++)P[C]=0}function v(P){p(P,0)}function p(P,C){const I=r.newAttributes,D=r.enabledAttributes,L=r.attributeDivisors;I[P]=1,D[P]===0&&(i.enableVertexAttribArray(P),D[P]=1),L[P]!==C&&(i.vertexAttribDivisor(P,C),L[P]=C)}function S(){const P=r.newAttributes,C=r.enabledAttributes;for(let I=0,D=C.length;I<D;I++)C[I]!==P[I]&&(i.disableVertexAttribArray(I),C[I]=0)}function y(P,C,I,D,L,k,B){B===!0?i.vertexAttribIPointer(P,C,I,L,k):i.vertexAttribPointer(P,C,I,D,L,k)}function m(P,C,I,D){b();const L=D.attributes,k=I.getAttributes(),B=C.defaultAttributeValues;for(const q in k){const O=k[q];if(O.location>=0){let X=L[q];if(X===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(X=P.instanceColor)),X!==void 0){const U=X.normalized,Z=X.itemSize,ie=e.get(X);if(ie===void 0)continue;const ge=ie.buffer,he=ie.type,ne=ie.bytesPerElement,H=he===i.INT||he===i.UNSIGNED_INT||X.gpuType===tl;if(X.isInterleavedBufferAttribute){const j=X.data,oe=j.stride,de=X.offset;if(j.isInstancedInterleavedBuffer){for(let ce=0;ce<O.locationSize;ce++)p(O.location+ce,j.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ce=0;ce<O.locationSize;ce++)v(O.location+ce);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let ce=0;ce<O.locationSize;ce++)y(O.location+ce,Z/O.locationSize,he,U,oe*ne,(de+Z/O.locationSize*ce)*ne,H)}else{if(X.isInstancedBufferAttribute){for(let j=0;j<O.locationSize;j++)p(O.location+j,X.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let j=0;j<O.locationSize;j++)v(O.location+j);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let j=0;j<O.locationSize;j++)y(O.location+j,Z/O.locationSize,he,U,Z*ne,Z/O.locationSize*j*ne,H)}}else if(B!==void 0){const U=B[q];if(U!==void 0)switch(U.length){case 2:i.vertexAttrib2fv(O.location,U);break;case 3:i.vertexAttrib3fv(O.location,U);break;case 4:i.vertexAttrib4fv(O.location,U);break;default:i.vertexAttrib1fv(O.location,U)}}}}S()}function x(){E();for(const P in n){const C=n[P];for(const I in C){const D=C[I];for(const L in D){const k=D[L];for(const B in k)u(k[B].object),delete k[B];delete D[L]}}delete n[P]}}function _(P){if(n[P.id]===void 0)return;const C=n[P.id];for(const I in C){const D=C[I];for(const L in D){const k=D[L];for(const B in k)u(k[B].object),delete k[B];delete D[L]}}delete n[P.id]}function w(P){for(const C in n){const I=n[C];for(const D in I){const L=I[D];if(L[P.id]===void 0)continue;const k=L[P.id];for(const B in k)u(k[B].object),delete k[B];delete L[P.id]}}}function M(P){for(const C in n){const I=n[C],D=P.isInstancedMesh===!0?P.id:0,L=I[D];if(L!==void 0){for(const k in L){const B=L[k];for(const q in B)u(B[q].object),delete B[q];delete L[k]}delete I[D],Object.keys(I).length===0&&delete n[C]}}}function E(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:A,dispose:x,releaseStatesOfGeometry:_,releaseStatesOfObject:M,releaseStatesOfProgram:w,initAttributes:b,enableAttribute:v,disableUnusedAttributes:S}}function sb(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function rb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==on&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const M=w===Jt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==rn&&w!==pn&&!M&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(qe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),m=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:m,maxSamples:x,samples:_}}function ab(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Bn,o=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,b=h.clipIntersection,v=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!v)r?u(null):l();else{const S=r?0:n,y=S*4;let m=p.clippingState||null;c.value=m,m=u(g,d,y,f);for(let x=0;x!==y;++x)m[x]=t[x];p.clippingState=m,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){const b=h!==null?h.length:0;let v=null;if(b!==0){if(v=c.value,g!==!0||v===null){const p=f+b*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(v===null||v.length<p)&&(v=new Float32Array(p));for(let y=0,m=f;y!==b;++y,m+=4)a.copy(h[y]).applyMatrix4(S,o),a.normal.toArray(v,m),v[m+3]=a.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,v}}const Ms=4,ob=6,cb=20,lb=256,nr=new fi,Ju=new De;let wo=null,Eo=0,To=0,Ao=!1;const ub=new F,zi=new F;class Ic{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=ub}=r;wo=this._renderer.getRenderTarget(),Eo=this._renderer.getActiveCubeFace(),To=this._renderer.getActiveMipmapLevel(),Ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$u(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(wo,Eo,To),this._renderer.xr.enabled=Ao,e.scissorTest=!1,bs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ji||e.mapping===Is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wo=this._renderer.getRenderTarget(),Eo=this._renderer.getActiveCubeFace(),To=this._renderer.getActiveMipmapLevel(),Ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Tt,minFilter:Tt,generateMipmaps:!1,type:Jt,format:on,colorSpace:mn,depthBuffer:!1},s=Zu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zu(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=hb(r)),this._blurMaterial=fb(r,e,t),this._ggxMaterial=db(r,e,t)}return s}_compileMaterial(e){const t=new xt(new tn,e);this._renderer.compile(t,nr)}_sceneToCubeUV(e,t,n,s,r){const c=new jt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Ju),h.toneMapping=qn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new xt(new Ni,new Ci({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1})));const b=this._backgroundBox,v=b.material;let p=!1;const S=e.background;S?S.isColor&&(v.color.copy(S),e.background=null,p=!0):(v.color.copy(Ju),p=!0);for(let y=0;y<6;y++){const m=y%3;m===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):m===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));const x=this._cubeSize;bs(s,m*x,y>2?x:0,x,x),h.setRenderTarget(s),p&&h.render(b,c),h.render(e,c)}h.toneMapping=f,h.autoClear=d,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ji||e.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$u());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;bs(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,nr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const c=a.uniforms,l=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-u*u),d=l*1.25,f=h*d,{_lodMax:g}=this,b=this._sizeLods[n],v=3*b*(n>g-Ms?n-g+Ms:0),p=4*(this._cubeSize-b);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-t,bs(r,v,p,3*b,2*b),s.setRenderTarget(r),s.render(o,nr),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-n,bs(e,v,p,3*b,2*b),s.setRenderTarget(e),s.render(o,nr)}_blur(e,t,n,s){const r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,a),this._blurPass(r,e,n,n,a)}_blurPass(e,t,n,s,r){const a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[s];c.material=o;const l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-n;const u=this._sizeLods[s],h=3*u*(s>this._lodMax-Ms?s-this._lodMax+Ms:0),d=4*(this._cubeSize-u);bs(t,h,d,3*u,2*u),a.setRenderTarget(t),a.render(c,nr)}}function hb(i){const e=[],t=[];let n=i;const s=i-Ms+1+ob;for(let r=0;r<s;r++){const a=Math.pow(2,n);e.push(a);const o=1/(a-2),c=-o,l=1+o,u=[c,c,l,c,l,l,c,c,l,l,c,l],h=6,d=6,f=3,g=new Float32Array(f*d*h),b=new Float32Array(f*d*h);for(let p=0;p<h;p++){const S=p%3*2/3-1,y=p>2?0:-1,m=[S,y,0,S+2/3,y,0,S+2/3,y+1,0,S,y,0,S+2/3,y+1,0,S,y+1,0];g.set(m,f*d*p);for(let x=0;x<d;x++){const _=u[x*2]*2-1,w=u[x*2+1]*2-1;p===0?zi.set(1,w,_):p===1?zi.set(-_,1,-w):p===2?zi.set(-_,w,1):p===3?zi.set(-1,w,-_):p===4?zi.set(-_,-1,w):zi.set(_,w,-1),zi.toArray(b,(p*d+x)*f)}}const v=new tn;v.setAttribute("position",new Bt(g,f)),v.setAttribute("outputDirection",new Bt(b,f)),t.push(new xt(v,null)),n>Ms&&n--}return{lodMeshes:t,sizeLods:e}}function Zu(i,e,t){const n=new Lt(i,e,t);return n.texture.mapping=Oa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function db(i,e,t){return new At({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:lb,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ga(),fragmentShader:`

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
		`,blending:Ot,depthTest:!1,depthWrite:!1})}function fb(i,e,t){return new At({name:"SphericalGaussianBlur",defines:{SAMPLES:cb,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ga(),fragmentShader:`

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
		`,blending:Ot,depthTest:!1,depthWrite:!1})}function $u(){return new At({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ga(),fragmentShader:`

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
		`,blending:Ot,depthTest:!1,depthWrite:!1})}function Qu(){return new At({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ga(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ot,depthTest:!1,depthWrite:!1})}function Ga(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class ef extends Lt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Hd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ni(5,5,5),r=new At({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:Ot});r.uniforms.tEquirect.value=t;const a=new xt(s,r),o=t.minFilter;return t.minFilter===Hn&&(t.minFilter=Tt),new og(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}function pb(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===Ka||f===Ya)if(e.has(d)){const g=e.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const b=new ef(g.height);return b.fromEquirectangularTexture(i,d),e.set(d,b),d.addEventListener("dispose",l),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){const f=d.mapping,g=f===Ka||f===Ya,b=f===Ji||f===Is;if(g||b){let v=t.get(d);const p=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Ic(i)),v=g?n.fromEquirectangular(d,v):n.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),v.texture;if(v!==void 0)return v.texture;{const S=d.image;return g&&S&&S.height>0||b&&S&&c(S)?(n===null&&(n=new Ic(i)),v=g?n.fromEquirectangular(d):n.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),d.addEventListener("dispose",u),v.texture):null}}}return d}function o(d,f){return f===Ka?d.mapping=Ji:f===Ya&&(d.mapping=Is),d}function c(d){let f=0;const g=6;for(let b=0;b<g;b++)d[b]!==void 0&&f++;return f===g}function l(d){const f=d.target;f.removeEventListener("dispose",l);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(d){const f=d.target;f.removeEventListener("dispose",u);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function mb(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Rs("WebGLRenderer: "+n+" extension not supported."),s}}}function gb(i,e,t,n){const s={},r=new WeakMap;function a(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(h){const d=h.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(h){const d=[],f=h.index,g=h.attributes.position;let b=0;if(g===void 0)return;if(f!==null){const S=f.array;b=f.version;for(let y=0,m=S.length;y<m;y+=3){const x=S[y+0],_=S[y+1],w=S[y+2];d.push(x,_,_,w,w,x)}}else{const S=g.array;b=g.version;for(let y=0,m=S.length/3-1;y<m;y+=3){const x=y+0,_=y+1,w=y+2;d.push(x,_,_,w,w,x)}}const v=new(g.count>=65535?Bd:Od)(d,1);v.version=b;const p=r.get(h);p&&e.remove(p),r.set(h,v)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function vb(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function l(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let b=0;for(let v=0;v<f;v++)b+=d[v];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function bb(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function xb(i,e,t){const n=new WeakMap,s=new lt;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let A=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",A)};var f=A;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let m=0;g===!0&&(m=1),b===!0&&(m=2),v===!0&&(m=3);let x=o.attributes.position.count*m,_=1;x>e.maxTextureSize&&(_=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const w=new Float32Array(x*_*4*h),M=new Ud(w,x,_,h);M.type=pn,M.needsUpdate=!0;const E=m*4;for(let P=0;P<h;P++){const C=p[P],I=S[P],D=y[P],L=x*_*4*P;for(let k=0;k<C.count;k++){const B=k*E;g===!0&&(s.fromBufferAttribute(C,k),w[L+B+0]=s.x,w[L+B+1]=s.y,w[L+B+2]=s.z,w[L+B+3]=0),b===!0&&(s.fromBufferAttribute(I,k),w[L+B+4]=s.x,w[L+B+5]=s.y,w[L+B+6]=s.z,w[L+B+7]=0),v===!0&&(s.fromBufferAttribute(D,k),w[L+B+8]=s.x,w[L+B+9]=s.y,w[L+B+10]=s.z,w[L+B+11]=D.itemSize===4?s.w:1)}}d={count:h,texture:M,size:new Ge(x,_)},n.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let v=0;v<l.length;v++)g+=l[v];const b=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",b),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function _b(i,e,t,n,s){let r=new WeakMap;function a(l){const u=s.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const yb={[bd]:"LINEAR_TONE_MAPPING",[xd]:"REINHARD_TONE_MAPPING",[_d]:"CINEON_TONE_MAPPING",[el]:"ACES_FILMIC_TONE_MAPPING",[Md]:"AGX_TONE_MAPPING",[Sd]:"NEUTRAL_TONE_MAPPING",[yd]:"CUSTOM_TONE_MAPPING"};function Mb(i,e,t,n,s,r){const a=new Lt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null;const l=new tn;l.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Yt([0,2,0,0,2,0],2));const u=new Om({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new xt(l,u),d=new fi(-1,1,1,-1,0,1);let f=null,g=null,b=!1,v,p=null,S=[],y=!1;this.setSize=function(m,x){a.setSize(m,x),o!==null&&o.setSize(m,x),c!==null&&c.setSize(m,x);for(let _=0;_<S.length;_++){const w=S[_];w.setSize&&w.setSize(m,x)}},this.setEffects=function(m){S=m,y=S.length>0&&S[0].isRenderPass===!0;const x=a.width,_=a.height;S.length>0&&o===null&&(o=new Lt(x,_,{type:Jt,depthBuffer:!1,stencilBuffer:!1}),c=new Lt(x,_,{type:Jt,depthBuffer:!1,stencilBuffer:!1}));for(let w=0;w<S.length;w++){const M=S[w];M.setSize&&M.setSize(x,_)}},this.begin=function(m,x){if(b||m.toneMapping===qn&&S.length===0)return!1;if(p=x,x!==null){const _=x.width,w=x.height;(a.width!==_||a.height!==w)&&this.setSize(_,w)}return y===!1&&m.setRenderTarget(a),v=m.toneMapping,m.toneMapping=qn,!0},this.hasRenderPass=function(){return y},this.end=function(m,x){m.toneMapping=v,b=!0;let _=a,w=o;for(let M=0;M<S.length;M++){const E=S[M];E.enabled!==!1&&(E.render(m,w,_,x),E.needsSwap!==!1&&(_=w,w=w===o?c:o))}if(f!==m.outputColorSpace||g!==m.toneMapping){f=m.outputColorSpace,g=m.toneMapping,u.defines={},ot.getTransfer(f)===pt&&(u.defines.SRGB_TRANSFER="");const M=yb[g];M&&(u.defines[M]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,m.setRenderTarget(p),m.render(h,d),p=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}const tf=new Nt,Nc=new li(1,1),nf=new Ud,sf=new Fd,rf=new Hd,eh=[],th=[],nh=new Float32Array(16),ih=new Float32Array(9),sh=new Float32Array(4);function Xs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=eh[s];if(r===void 0&&(r=new Float32Array(s),eh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Va(i,e){let t=th[e];t===void 0&&(t=new Int32Array(e),th[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Sb(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function Eb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function Tb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function Ab(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;sh.set(n),i.uniformMatrix2fv(this.addr,!1,sh),Ft(t,n)}}function Rb(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;ih.set(n),i.uniformMatrix3fv(this.addr,!1,ih),Ft(t,n)}}function Cb(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;nh.set(n),i.uniformMatrix4fv(this.addr,!1,nh),Ft(t,n)}}function Pb(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Db(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function Lb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function Ib(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function Nb(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ub(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function Fb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function kb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function Ob(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Nc.compareFunction=t.isReversedDepthBuffer()?ol:Dr,r=Nc):r=tf,t.setTexture2D(e||r,s)}function Bb(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||sf,s)}function zb(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||rf,s)}function Gb(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||nf,s)}function Vb(i){switch(i){case 5126:return Sb;case 35664:return wb;case 35665:return Eb;case 35666:return Tb;case 35674:return Ab;case 35675:return Rb;case 35676:return Cb;case 5124:case 35670:return Pb;case 35667:case 35671:return Db;case 35668:case 35672:return Lb;case 35669:case 35673:return Ib;case 5125:return Nb;case 36294:return Ub;case 36295:return Fb;case 36296:return kb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ob;case 35679:case 36299:case 36307:return Bb;case 35680:case 36300:case 36308:case 36293:return zb;case 36289:case 36303:case 36311:case 36292:return Gb}}function Hb(i,e){i.uniform1fv(this.addr,e)}function Wb(i,e){const t=Xs(e,this.size,2);i.uniform2fv(this.addr,t)}function qb(i,e){const t=Xs(e,this.size,3);i.uniform3fv(this.addr,t)}function Xb(i,e){const t=Xs(e,this.size,4);i.uniform4fv(this.addr,t)}function jb(i,e){const t=Xs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Kb(i,e){const t=Xs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Yb(i,e){const t=Xs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Jb(i,e){i.uniform1iv(this.addr,e)}function Zb(i,e){i.uniform2iv(this.addr,e)}function $b(i,e){i.uniform3iv(this.addr,e)}function Qb(i,e){i.uniform4iv(this.addr,e)}function ex(i,e){i.uniform1uiv(this.addr,e)}function tx(i,e){i.uniform2uiv(this.addr,e)}function nx(i,e){i.uniform3uiv(this.addr,e)}function ix(i,e){i.uniform4uiv(this.addr,e)}function sx(i,e,t){const n=this.cache,s=e.length,r=Va(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Nc:a=tf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function rx(i,e,t){const n=this.cache,s=e.length,r=Va(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||sf,r[a])}function ax(i,e,t){const n=this.cache,s=e.length,r=Va(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||rf,r[a])}function ox(i,e,t){const n=this.cache,s=e.length,r=Va(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||nf,r[a])}function cx(i){switch(i){case 5126:return Hb;case 35664:return Wb;case 35665:return qb;case 35666:return Xb;case 35674:return jb;case 35675:return Kb;case 35676:return Yb;case 5124:case 35670:return Jb;case 35667:case 35671:return Zb;case 35668:case 35672:return $b;case 35669:case 35673:return Qb;case 5125:return ex;case 36294:return tx;case 36295:return nx;case 36296:return ix;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return ox}}class lx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vb(t.type)}}class ux{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cx(t.type)}}class hx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Ro=/(\w+)(\])?(\[|\.)?/g;function rh(i,e){i.seq.push(e),i.map[e.id]=e}function dx(i,e,t){const n=i.name,s=n.length;for(Ro.lastIndex=0;;){const r=Ro.exec(n),a=Ro.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){rh(t,l===void 0?new lx(o,i,e):new ux(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new hx(o),rh(t,h)),t=h}}}class _a{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);dx(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function ah(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const fx=37297;let px=0;function mx(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const oh=new tt;function gx(i){ot._getMatrix(oh,ot.workingColorSpace,i);const e=`mat3( ${oh.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case Ra:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ch(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+mx(i.getShaderSource(e),o)}else return r}function vx(i,e){const t=gx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const bx={[bd]:"Linear",[xd]:"Reinhard",[_d]:"Cineon",[el]:"ACESFilmic",[Md]:"AgX",[Sd]:"Neutral",[yd]:"Custom"};function xx(i,e){const t=bx[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const oa=new F;function _x(){ot.getLuminanceCoefficients(oa);const i=oa.x.toFixed(4),e=oa.y.toFixed(4),t=oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lr).join(`
`)}function Mx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Sx(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function lr(i){return i!==""}function lh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function uh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(i){return i.replace(wx,Tx)}const Ex=new Map;function Tx(i,e){let t=nt[e];if(t===void 0){const n=Ex.get(e);if(n!==void 0)t=nt[n],qe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Uc(t)}const Ax=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hh(i){return i.replace(Ax,Rx)}function Rx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Cx={[dr]:"SHADOWMAP_TYPE_PCF",[or]:"SHADOWMAP_TYPE_VSM"};function Px(i){return Cx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Dx={[Ji]:"ENVMAP_TYPE_CUBE",[Is]:"ENVMAP_TYPE_CUBE",[Oa]:"ENVMAP_TYPE_CUBE_UV"};function Lx(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Dx[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Ix={[Is]:"ENVMAP_MODE_REFRACTION"};function Nx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ix[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Ux={[Qc]:"ENVMAP_BLENDING_MULTIPLY",[Sp]:"ENVMAP_BLENDING_MIX",[wp]:"ENVMAP_BLENDING_ADD"};function Fx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ux[i.combine]||"ENVMAP_BLENDING_NONE"}function kx(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ox(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Px(t),l=Lx(t),u=Nx(t),h=Fx(t),d=kx(t),f=yx(t),g=Mx(r),b=s.createProgram();let v,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(lr).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(lr).join(`
`),p.length>0&&(p+=`
`)):(v=[dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lr).join(`
`),p=[dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?nt.tonemapping_pars_fragment:"",t.toneMapping!==qn?xx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,vx("linearToOutputTexel",t.outputColorSpace),_x(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lr).join(`
`)),a=Uc(a),a=lh(a,t),a=uh(a,t),o=Uc(o),o=lh(o,t),o=uh(o,t),a=hh(a),o=hh(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=S+v+a,m=S+p+o,x=ah(s,s.VERTEX_SHADER,y),_=ah(s,s.FRAGMENT_SHADER,m);s.attachShader(b,x),s.attachShader(b,_),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function w(P){if(i.debug.checkShaderErrors){const C=s.getProgramInfoLog(b)||"",I=s.getShaderInfoLog(x)||"",D=s.getShaderInfoLog(_)||"",L=C.trim(),k=I.trim(),B=D.trim();let q=!0,O=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,x,_);else{const X=ch(s,x,"vertex"),U=ch(s,_,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+X+`
`+U)}else L!==""?qe("WebGLProgram: Program Info Log:",L):(k===""||B==="")&&(O=!1);O&&(P.diagnostics={runnable:q,programLog:L,vertexShader:{log:k,prefix:v},fragmentShader:{log:B,prefix:p}})}s.deleteShader(x),s.deleteShader(_),M=new _a(s,b),E=Sx(s,b)}let M;this.getUniforms=function(){return M===void 0&&w(this),M};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(b,fx)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=px++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=x,this.fragmentShader=_,this}let Bx=0;class zx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Gx(e),t.set(e,n)),n}}class Gx{constructor(e){this.id=Bx++,this.code=e,this.usedTimes=0}}function Vx(i){return i===$i||i===Ta||i===Aa}function Hx(i,e,t,n,s,r){const a=new ul,o=new zx,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer;let d=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function b(M,E,A,P,C,I){const D=P.fog,L=C.geometry,k=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?P.environment:null,B=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,q=e.get(M.envMap||k,B),O=q&&q.mapping===Oa?q.image.height:null,X=f[M.type];M.precision!==null&&(d=n.getMaxPrecision(M.precision),d!==M.precision&&qe("WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const U=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Z=U!==void 0?U.length:0;let ie=0;L.morphAttributes.position!==void 0&&(ie=1),L.morphAttributes.normal!==void 0&&(ie=2),L.morphAttributes.color!==void 0&&(ie=3);let ge,he,ne,H;if(X){const yt=zn[X];ge=yt.vertexShader,he=yt.fragmentShader}else{ge=M.vertexShader,he=M.fragmentShader;const yt=o.getVertexShaderStage(M),dt=o.getFragmentShaderStage(M);o.update(M,yt,dt),ne=yt.id,H=dt.id}const j=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),de=C.isInstancedMesh===!0,ce=C.isBatchedMesh===!0,ye=!!M.map,Ce=!!M.matcap,we=!!q,Ve=!!M.aoMap,Oe=!!M.lightMap,Ye=!!M.bumpMap&&M.wireframe===!1,Ie=!!M.normalMap,st=!!M.displacementMap,ae=!!M.emissiveMap,Q=!!M.metalnessMap,ue=!!M.roughnessMap,z=M.anisotropy>0,je=M.clearcoat>0,et=M.dispersion>0,N=M.retroreflectivity>0,T=M.iridescence>0,W=M.sheen>0,K=M.transmission>0,ee=z&&!!M.anisotropyMap,fe=je&&!!M.clearcoatMap,pe=je&&!!M.clearcoatNormalMap,te=je&&!!M.clearcoatRoughnessMap,re=T&&!!M.iridescenceMap,be=T&&!!M.iridescenceThicknessMap,Be=W&&!!M.sheenColorMap,ve=W&&!!M.sheenRoughnessMap,me=!!M.specularMap,Le=!!M.specularColorMap,He=!!M.specularIntensityMap,$e=K&&!!M.transmissionMap,V=K&&!!M.thicknessMap,xe=!!M.gradientMap,se=!!M.alphaMap,_e=M.alphaTest>0,Te=!!M.alphaHash,le=!!M.extensions;let Xe=qn;M.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Xe=i.toneMapping);const ke={shaderID:X,shaderType:M.type,shaderName:M.name,vertexShader:ge,fragmentShader:he,defines:M.defines,customVertexShaderID:ne,customFragmentShaderID:H,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:ce,batchingColor:ce&&C._colorsTexture!==null,instancing:de,instancingColor:de&&C.instanceColor!==null,instancingMorph:de&&C.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:ye,matcap:Ce,envMap:we,envMapMode:we&&q.mapping,envMapCubeUVHeight:O,aoMap:Ve,lightMap:Oe,bumpMap:Ye,normalMap:Ie,displacementMap:st,emissiveMap:ae,normalMapObjectSpace:Ie&&M.normalMapType===Pp,normalMapTangentSpace:Ie&&M.normalMapType===Mr,packedNormalMap:Ie&&M.normalMapType===Mr&&Vx(M.normalMap.format),metalnessMap:Q,roughnessMap:ue,anisotropy:z,anisotropyMap:ee,clearcoat:je,clearcoatMap:fe,clearcoatNormalMap:pe,clearcoatRoughnessMap:te,dispersion:et,retroreflection:N,iridescence:T,iridescenceMap:re,iridescenceThicknessMap:be,sheen:W,sheenColorMap:Be,sheenRoughnessMap:ve,specularMap:me,specularColorMap:Le,specularIntensityMap:He,transmission:K,transmissionMap:$e,thicknessMap:V,gradientMap:xe,opaque:M.transparent===!1&&M.blending===fr&&M.alphaToCoverage===!1,alphaMap:se,alphaTest:_e,alphaHash:Te,combine:M.combine,mapUv:ye&&g(M.map.channel),aoMapUv:Ve&&g(M.aoMap.channel),lightMapUv:Oe&&g(M.lightMap.channel),bumpMapUv:Ye&&g(M.bumpMap.channel),normalMapUv:Ie&&g(M.normalMap.channel),displacementMapUv:st&&g(M.displacementMap.channel),emissiveMapUv:ae&&g(M.emissiveMap.channel),metalnessMapUv:Q&&g(M.metalnessMap.channel),roughnessMapUv:ue&&g(M.roughnessMap.channel),anisotropyMapUv:ee&&g(M.anisotropyMap.channel),clearcoatMapUv:fe&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:pe&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:re&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:be&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:ve&&g(M.sheenRoughnessMap.channel),specularMapUv:me&&g(M.specularMap.channel),specularColorMapUv:Le&&g(M.specularColorMap.channel),specularIntensityMapUv:He&&g(M.specularIntensityMap.channel),transmissionMapUv:$e&&g(M.transmissionMap.channel),thicknessMapUv:V&&g(M.thicknessMap.channel),alphaMapUv:se&&g(M.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ie||z),vertexNormals:!!L.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(ye||se),fog:!!D,useFog:M.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||L.attributes.normal===void 0&&Ie===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:oe,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ie,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:I.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:ye&&M.map.isVideoTexture===!0&&ot.getTransfer(M.map.colorSpace)===pt,decodeVideoTextureEmissive:ae&&M.emissiveMap.isVideoTexture===!0&&ot.getTransfer(M.emissiveMap.colorSpace)===pt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===sn,flipSided:M.side===Kt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:le&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&M.extensions.multiDraw===!0||ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ke.vertexUv1s=c.has(1),ke.vertexUv2s=c.has(2),ke.vertexUv3s=c.has(3),c.clear(),ke}function v(M){const E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(const A in M.defines)E.push(A),E.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(p(E,M),S(E,M),E.push(i.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function p(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numSunLights),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numSunLightShadows),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function S(M,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function y(M){const E=f[M.type];let A;if(E){const P=zn[E];A=Xi.clone(P.uniforms)}else A=M.uniforms;return A}function m(M,E){let A=u.get(E);return A!==void 0?++A.usedTimes:(A=new Ox(i,E,M,s),l.push(A),u.set(E,A)),A}function x(M){if(--M.usedTimes===0){const E=l.indexOf(M);l[E]=l[l.length-1],l.pop(),u.delete(M.cacheKey),M.destroy()}}function _(M){o.remove(M)}function w(){o.dispose()}return{getParameters:b,getProgramCacheKey:v,getUniforms:y,acquireProgram:m,releaseProgram:x,releaseShaderCache:_,programs:l,dispose:w}}function Wx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function qx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function fh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ph(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,b,v,p){let S=i[e];return S===void 0?(S={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:v,group:p},i[e]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=g,S.materialVariant=a(d),S.groupOrder=b,S.renderOrder=d.renderOrder,S.z=v,S.group=p),e++,S}function c(d,f,g,b,v,p,S){S.reversedDepth===!0&&(v=-v);const y=o(d,f,g,b,v,p);g.transmission>0?n.push(y):g.transparent===!0?s.push(y):t.push(y)}function l(d,f,g,b,v,p){const S=o(d,f,g,b,v,p);g.transmission>0?n.unshift(S):g.transparent===!0?s.unshift(S):t.unshift(S)}function u(d,f){t.length>1&&t.sort(d||qx),n.length>1&&n.sort(f||fh),s.length>1&&s.sort(f||fh)}function h(){for(let d=e,f=i.length;d<f;d++){const g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function Xx(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new ph,i.set(n,[a])):s>=r.length?(a=new ph,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function jx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new De};break;case"SpotLight":t={position:new F,direction:new F,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Kx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Yx=0;function Jx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Zx(i){const e=new jx,t=Kx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);const s=new F,r=new Ke,a=new Ke;function o(l){let u=0,h=0,d=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let f=0,g=0,b=0,v=0,p=0,S=0,y=0,m=0,x=0,_=0,w=0,M=0,E=0,A=0;l.sort(Jx);for(let C=0,I=l.length;C<I;C++){const D=l[C],L=D.color,k=D.intensity,B=D.distance;let q=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===$i?q=D.shadow.map.texture:q=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=L.r*k,h+=L.g*k,d+=L.b*k;else if(D.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(D.sh.coefficients[O],k);A++}else if(D.isSunLight){const O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const X=D.shadow,U=t.get(D);U.shadowIntensity=X.intensity,U.shadowBias=X.bias,U.shadowNormalBias=X.normalBias,U.shadowRadius=X.radius,U.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=U,n.sunShadowMap[g]=q;const Z=X.getViewportCount();for(let ie=0;ie<Z;ie++)n.sunShadowMatrix[b+ie]=X.getMatrix(ie),n.sunShadowCascade[b+ie]=X._cascadeData[ie];b+=Z,g++}n.sun[f]=O,f++}else if(D.isDirectionalLight){const O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const X=D.shadow,U=t.get(D);U.shadowIntensity=X.intensity,U.shadowBias=X.bias,U.shadowNormalBias=X.normalBias,U.shadowRadius=X.radius,U.shadowMapSize=X.mapSize,n.directionalShadow[v]=U,n.directionalShadowMap[v]=q,n.directionalShadowMatrix[v]=D.shadow.matrix,x++}n.directional[v]=O,v++}else if(D.isSpotLight){const O=e.get(D);O.position.setFromMatrixPosition(D.matrixWorld),O.color.copy(L).multiplyScalar(k),O.distance=B,O.coneCos=Math.cos(D.angle),O.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),O.decay=D.decay,n.spot[S]=O;const X=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,X.updateMatrices(D),D.castShadow&&E++),n.spotLightMatrix[S]=X.matrix,D.castShadow){const U=t.get(D);U.shadowIntensity=X.intensity,U.shadowBias=X.bias,U.shadowNormalBias=X.normalBias,U.shadowRadius=X.radius,U.shadowMapSize=X.mapSize,n.spotShadow[S]=U,n.spotShadowMap[S]=q,w++}S++}else if(D.isRectAreaLight){const O=e.get(D);O.color.copy(L).multiplyScalar(k),O.halfWidth.set(D.width*.5,0,0),O.halfHeight.set(0,D.height*.5,0),n.rectArea[y]=O,y++}else if(D.isPointLight){const O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),O.distance=D.distance,O.decay=D.decay,D.castShadow){const X=D.shadow,U=t.get(D);U.shadowIntensity=X.intensity,U.shadowBias=X.bias,U.shadowNormalBias=X.normalBias,U.shadowRadius=X.radius,U.shadowMapSize=X.mapSize,U.shadowCameraNear=X.camera.near,U.shadowCameraFar=X.camera.far,n.pointShadow[p]=U,n.pointShadowMap[p]=q,n.pointShadowMatrix[p]=D.shadow.matrix,_++}n.point[p]=O,p++}else if(D.isHemisphereLight){const O=e.get(D);O.skyColor.copy(D.color).multiplyScalar(k),O.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[m]=O,m++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const P=n.hash;(P.sunLength!==f||P.directionalLength!==v||P.pointLength!==p||P.spotLength!==S||P.rectAreaLength!==y||P.hemiLength!==m||P.numSunShadows!==g||P.numDirectionalShadows!==x||P.numPointShadows!==_||P.numSpotShadows!==w||P.numSpotMaps!==M||P.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=v,n.spot.length=S,n.rectArea.length=y,n.point.length=p,n.hemi.length=m,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.directionalShadowMatrix.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=w,n.spotShadowMap.length=w,n.spotLightMatrix.length=w+M-E,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,P.sunLength=f,P.directionalLength=v,P.pointLength=p,P.spotLength=S,P.rectAreaLength=y,P.hemiLength=m,P.numSunShadows=g,P.numDirectionalShadows=x,P.numPointShadows=_,P.numSpotShadows=w,P.numSpotMaps=M,P.numLightProbes=A,n.version=Yx++)}function c(l,u){let h=0,d=0,f=0,g=0,b=0,v=0;const p=u.matrixWorldInverse;for(let S=0,y=l.length;S<y;S++){const m=l[S];if(m.isSunLight){const x=n.sun[h];x.direction.setFromMatrixPosition(m.matrixWorld),x.direction.transformDirection(p),h++}else if(m.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(m.matrixWorld),s.setFromMatrixPosition(m.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),d++}else if(m.isSpotLight){const x=n.spot[g];x.position.setFromMatrixPosition(m.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(m.matrixWorld),s.setFromMatrixPosition(m.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),g++}else if(m.isRectAreaLight){const x=n.rectArea[b];x.position.setFromMatrixPosition(m.matrixWorld),x.position.applyMatrix4(p),a.identity(),r.copy(m.matrixWorld),r.premultiply(p),a.extractRotation(r),x.halfWidth.set(m.width*.5,0,0),x.halfHeight.set(0,m.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),b++}else if(m.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(m.matrixWorld),x.position.applyMatrix4(p),f++}else if(m.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(m.matrixWorld),x.direction.transformDirection(p),v++}}}return{setup:o,setupView:c,state:n}}function mh(i){const e=new Zx(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){t.push(d)}function o(d){n.push(d)}function c(d){s.push(d)}function l(){e.setup(t)}function u(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function $x(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new mh(i),e.set(s,[o])):r>=a.length?(o=new mh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e_=`uniform sampler2D shadow_pass;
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
}`,t_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],n_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],gh=new Ke,ir=new F,Co=new F;function i_(i,e,t){let n=new Gs;const s=new Ge,r=new Ge,a=new lt,o=new Xd,c=new zm,l={},u=t.maxTextureSize,h={[Di]:Kt,[Kt]:Di,[sn]:sn},d=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:Qx,fragmentShader:e_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new tn;g.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new xt(g,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dr;let p=this.type;this.render=function(_,w,M){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||_.length===0)return;this.type===hp&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dr);const E=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Ot),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const I=p!==this.type;I&&w.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(L=>L.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,L=_.length;D<L;D++){const k=_[D],B=k.shadow;if(B===void 0){qe("WebGLShadowMap:",k,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const q=B.getFrameExtents();s.multiply(q),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,B.mapSize.y=r.y));const O=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=O,B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===or){if(k.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Lt(s.x,s.y,{format:$i,type:Jt,minFilter:Tt,magFilter:Tt,generateMipmaps:!1}),B.map.texture.name=k.name+".shadowMap",B.map.depthTexture=new li(s.x,s.y,pn),B.map.depthTexture.name=k.name+".shadowMapDepth",B.map.depthTexture.format=ci,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=wt,B.map.depthTexture.magFilter=wt}else k.isPointLight?(B.map=new ef(s.x),B.map.depthTexture=new Nm(s.x,Xn)):(B.map=new Lt(s.x,s.y),B.map.depthTexture=new li(s.x,s.y,Xn)),B.map.depthTexture.name=k.name+".shadowMap",B.map.depthTexture.format=ci,this.type===dr?(B.map.depthTexture.compareFunction=O?ol:Dr,B.map.depthTexture.minFilter=Tt,B.map.depthTexture.magFilter=Tt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=wt,B.map.depthTexture.magFilter=wt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);const X=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();k.isPointLight!==!0&&B.updateMatrices(k,M);for(let U=0;U<X;U++){const Z=B.getCamera(U);if(k.isPointLight){const ie=B.camera,ge=B.matrix,he=k.distance||ie.far;he!==ie.far&&(ie.far=he,ie.updateProjectionMatrix()),ir.setFromMatrixPosition(k.matrixWorld),ie.position.copy(ir),Co.copy(ie.position),Co.add(t_[U]),ie.up.copy(n_[U]),ie.lookAt(Co),ie.updateMatrixWorld(),ge.makeTranslation(-ir.x,-ir.y,-ir.z),gh.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),B._frustum.setFromProjectionMatrix(gh,ie.coordinateSystem,ie.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,U),i.clear();else{U===0&&(i.setRenderTarget(B.map),i.clear());const ie=B.getViewport(U);a.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),C.viewport(a)}n=B.getFrustum(U),m(w,M,Z,k,this.type)}B.isPointLightShadow!==!0&&this.type===or&&S(B,M),B.needsUpdate=!1}p=this.type,v.needsUpdate=!1,i.setRenderTarget(E,A,P)};function S(_,w){const M=e.update(b);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null?_.mapPass=new Lt(s.x,s.y,{format:$i,type:Jt}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),d.uniforms.shadow_pass.value=_.map.depthTexture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(w,null,M,d,b,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(w,null,M,f,b,null)}function y(_,w,M,E){let A=null;const P=M.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(P!==void 0)A=P;else if(A=M.isPointLight===!0?c:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const C=A.uuid,I=w.uuid;let D=l[C];D===void 0&&(D={},l[C]=D);let L=D[I];L===void 0&&(L=A.clone(),D[I]=L,w.addEventListener("dispose",x)),A=L}if(A.visible=w.visible,A.wireframe=w.wireframe,E===or?A.side=w.shadowSide!==null?w.shadowSide:w.side:A.side=w.shadowSide!==null?w.shadowSide:h[w.side],A.alphaMap=w.alphaMap,A.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,A.map=w.map,A.clipShadows=w.clipShadows,A.clippingPlanes=w.clippingPlanes,A.clipIntersection=w.clipIntersection,A.displacementMap=w.displacementMap,A.displacementScale=w.displacementScale,A.displacementBias=w.displacementBias,A.wireframeLinewidth=w.wireframeLinewidth,A.linewidth=w.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const C=i.properties.get(A);C.light=M}return A}function m(_,w,M,E,A){if(_.visible===!1)return;if(_.layers.test(w.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&A===or)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,_.matrixWorld);const I=e.update(_),D=_.material;if(Array.isArray(D)){const L=I.groups;for(let k=0,B=L.length;k<B;k++){const q=L[k],O=D[q.materialIndex];if(O&&O.visible){const X=y(_,O,E,A);_.onBeforeShadow(i,_,w,M,I,X,q),i.renderBufferDirect(M,null,I,X,_,q),_.onAfterShadow(i,_,w,M,I,X,q)}}}else if(D.visible){const L=y(_,D,E,A);_.onBeforeShadow(i,_,w,M,I,L,null),i.renderBufferDirect(M,null,I,L,_,null),_.onAfterShadow(i,_,w,M,I,L,null)}}const C=_.children;for(let I=0,D=C.length;I<D;I++)m(C[I],w,M,E,A)}function x(_){_.target.removeEventListener("dispose",x);for(const M in l){const E=l[M],A=_.target.uuid;A in E&&(E[A].dispose(),delete E[A])}}}function s_(i,e){function t(){let V=!1;const xe=new lt;let se=null;const _e=new lt(0,0,0,0);return{setMask:function(Te){se!==Te&&!V&&(i.colorMask(Te,Te,Te,Te),se=Te)},setLocked:function(Te){V=Te},setClear:function(Te,le,Xe,ke,yt){yt===!0&&(Te*=ke,le*=ke,Xe*=ke),xe.set(Te,le,Xe,ke),_e.equals(xe)===!1&&(i.clearColor(Te,le,Xe,ke),_e.copy(xe))},reset:function(){V=!1,se=null,_e.set(-1,0,0,0)}}}function n(){let V=!1,xe=!1,se=null,_e=null,Te=null;return{setReversed:function(le){if(xe!==le){const Xe=e.get("EXT_clip_control");le?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),xe=le;const ke=Te;Te=null,this.setClear(ke)}},getReversed:function(){return xe},setTest:function(le){le?j(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(le){se!==le&&!V&&(i.depthMask(le),se=le)},setFunc:function(le){if(xe&&(le=Vp[le]),_e!==le){switch(le){case Xo:i.depthFunc(i.NEVER);break;case jo:i.depthFunc(i.ALWAYS);break;case Ko:i.depthFunc(i.LESS);break;case xr:i.depthFunc(i.LEQUAL);break;case Yo:i.depthFunc(i.EQUAL);break;case Jo:i.depthFunc(i.GEQUAL);break;case Zo:i.depthFunc(i.GREATER);break;case $o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=le}},setLocked:function(le){V=le},setClear:function(le){Te!==le&&(Te=le,xe&&(le=1-le),i.clearDepth(le))},reset:function(){V=!1,se=null,_e=null,Te=null,xe=!1}}}function s(){let V=!1,xe=null,se=null,_e=null,Te=null,le=null,Xe=null,ke=null,yt=null;return{setTest:function(dt){V||(dt?j(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(dt){xe!==dt&&!V&&(i.stencilMask(dt),xe=dt)},setFunc:function(dt,Mn,Nn){(se!==dt||_e!==Mn||Te!==Nn)&&(i.stencilFunc(dt,Mn,Nn),se=dt,_e=Mn,Te=Nn)},setOp:function(dt,Mn,Nn){(le!==dt||Xe!==Mn||ke!==Nn)&&(i.stencilOp(dt,Mn,Nn),le=dt,Xe=Mn,ke=Nn)},setLocked:function(dt){V=dt},setClear:function(dt){yt!==dt&&(i.clearStencil(dt),yt=dt)},reset:function(){V=!1,xe=null,se=null,_e=null,Te=null,le=null,Xe=null,ke=null,yt=null}}}const r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let u={},h={},d={},f=new WeakMap,g=[],b=null,v=!1,p=null,S=null,y=null,m=null,x=null,_=null,w=null,M=new De(0,0,0),E=0,A=!1,P=null,C=null,I=null,D=null,L=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,q=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(O)[1]),B=q>=1):O.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),B=q>=2);let X=null,U={};const Z=i.getParameter(i.SCISSOR_BOX),ie=i.getParameter(i.VIEWPORT),ge=new lt().fromArray(Z),he=new lt().fromArray(ie);function ne(V,xe,se,_e){const Te=new Uint8Array(4),le=i.createTexture();i.bindTexture(V,le),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<se;Xe++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(xe+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return le}const H={};H[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc(xr),Ye(!1),Ie($l),j(i.CULL_FACE),Ve(Ot);function j(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function oe(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function de(V,xe){return d[V]!==xe?(i.bindFramebuffer(V,xe),d[V]=xe,V===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=xe),V===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function ce(V,xe){let se=g,_e=!1;if(V){se=f.get(xe),se===void 0&&(se=[],f.set(xe,se));const Te=V.textures;if(se.length!==Te.length||se[0]!==i.COLOR_ATTACHMENT0){for(let le=0,Xe=Te.length;le<Xe;le++)se[le]=i.COLOR_ATTACHMENT0+le;se.length=Te.length,_e=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,_e=!0);_e&&i.drawBuffers(se)}function ye(V){return b!==V?(i.useProgram(V),b=V,!0):!1}const Ce={[Gn]:i.FUNC_ADD,[dp]:i.FUNC_SUBTRACT,[fp]:i.FUNC_REVERSE_SUBTRACT};Ce[pp]=i.MIN,Ce[mp]=i.MAX;const we={[Ai]:i.ZERO,[wa]:i.ONE,[gp]:i.SRC_COLOR,[pd]:i.SRC_ALPHA,[_p]:i.SRC_ALPHA_SATURATE,[qo]:i.DST_COLOR,[Wo]:i.DST_ALPHA,[vp]:i.ONE_MINUS_SRC_COLOR,[md]:i.ONE_MINUS_SRC_ALPHA,[xp]:i.ONE_MINUS_DST_COLOR,[bp]:i.ONE_MINUS_DST_ALPHA,[yp]:i.CONSTANT_COLOR,[Mp]:i.ONE_MINUS_CONSTANT_COLOR,[gd]:i.CONSTANT_ALPHA,[vd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ve(V,xe,se,_e,Te,le,Xe,ke,yt,dt){if(V===Ot){v===!0&&(oe(i.BLEND),v=!1);return}if(v===!1&&(j(i.BLEND),v=!0),V!==ka){if(V!==p||dt!==A){if((S!==Gn||x!==Gn)&&(i.blendEquation(i.FUNC_ADD),S=Gn,x=Gn),dt)switch(V){case fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ql:i.blendFunc(i.ONE,i.ONE);break;case eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",V);break}else switch(V){case fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ql:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case eu:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tu:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",V);break}y=null,m=null,_=null,w=null,M.set(0,0,0),E=0,p=V,A=dt}return}Te=Te||xe,le=le||se,Xe=Xe||_e,(xe!==S||Te!==x)&&(i.blendEquationSeparate(Ce[xe],Ce[Te]),S=xe,x=Te),(se!==y||_e!==m||le!==_||Xe!==w)&&(i.blendFuncSeparate(we[se],we[_e],we[le],we[Xe]),y=se,m=_e,_=le,w=Xe),(ke.equals(M)===!1||yt!==E)&&(i.blendColor(ke.r,ke.g,ke.b,yt),M.copy(ke),E=yt),p=V,A=!1}function Oe(V,xe){V.side===sn?oe(i.CULL_FACE):j(i.CULL_FACE);let se=V.side===Kt;xe&&(se=!se),Ye(se),V.blending===fr&&V.transparent===!1?Ve(Ot):Ve(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);const _e=V.stencilWrite;o.setTest(_e),_e&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ae(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(V){P!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),P=V)}function Ie(V){V!==lp?(j(i.CULL_FACE),V!==C&&(V===$l?i.cullFace(i.BACK):V===up?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),C=V}function st(V){V!==I&&(B&&i.lineWidth(V),I=V)}function ae(V,xe,se){V?(j(i.POLYGON_OFFSET_FILL),(D!==xe||L!==se)&&(D=xe,L=se,a.getReversed()&&(xe=-xe),i.polygonOffset(xe,se))):oe(i.POLYGON_OFFSET_FILL)}function Q(V){V?j(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function ue(V){V===void 0&&(V=i.TEXTURE0+k-1),X!==V&&(i.activeTexture(V),X=V)}function z(V,xe,se){se===void 0&&(X===null?se=i.TEXTURE0+k-1:se=X);let _e=U[se];_e===void 0&&(_e={type:void 0,texture:void 0},U[se]=_e),(_e.type!==V||_e.texture!==xe)&&(X!==se&&(i.activeTexture(se),X=se),i.bindTexture(V,xe||H[V]),_e.type=V,_e.texture=xe)}function je(){const V=U[X];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function et(){try{i.compressedTexImage2D(...arguments)}catch(V){Qe("WebGLState:",V)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(V){Qe("WebGLState:",V)}}function T(){try{i.texSubImage2D(...arguments)}catch(V){Qe("WebGLState:",V)}}function W(){try{i.texSubImage3D(...arguments)}catch(V){Qe("WebGLState:",V)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(V){Qe("WebGLState:",V)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(V){Qe("WebGLState:",V)}}function fe(){try{i.texStorage2D(...arguments)}catch(V){Qe("WebGLState:",V)}}function pe(){try{i.texStorage3D(...arguments)}catch(V){Qe("WebGLState:",V)}}function te(){try{i.texImage2D(...arguments)}catch(V){Qe("WebGLState:",V)}}function re(){try{i.texImage3D(...arguments)}catch(V){Qe("WebGLState:",V)}}function be(V){return h[V]!==void 0?h[V]:i.getParameter(V)}function Be(V,xe){h[V]!==xe&&(i.pixelStorei(V,xe),h[V]=xe)}function ve(V){ge.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),ge.copy(V))}function me(V){he.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),he.copy(V))}function Le(V,xe){let se=l.get(xe);se===void 0&&(se=new WeakMap,l.set(xe,se));let _e=se.get(V);_e===void 0&&(_e=i.getUniformBlockIndex(xe,V.name),se.set(V,_e))}function He(V,xe){const _e=l.get(xe).get(V);c.get(xe)!==_e&&(i.uniformBlockBinding(xe,_e,V.__bindingPointIndex),c.set(xe,_e))}function $e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},X=null,U={},d={},f=new WeakMap,g=[],b=null,v=!1,p=null,S=null,y=null,m=null,x=null,_=null,w=null,M=new De(0,0,0),E=0,A=!1,P=null,C=null,I=null,D=null,L=null,ge.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:oe,bindFramebuffer:de,drawBuffers:ce,useProgram:ye,setBlending:Ve,setMaterial:Oe,setFlipSided:Ye,setCullFace:Ie,setLineWidth:st,setPolygonOffset:ae,setScissorTest:Q,activeTexture:ue,bindTexture:z,unbindTexture:je,compressedTexImage2D:et,compressedTexImage3D:N,texImage2D:te,texImage3D:re,pixelStorei:Be,getParameter:be,updateUBOMapping:Le,uniformBlockBinding:He,texStorage2D:fe,texStorage3D:pe,texSubImage2D:T,texSubImage3D:W,compressedTexSubImage2D:K,compressedTexSubImage3D:ee,scissor:ve,viewport:me,reset:$e}}function r_(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ge,u=new WeakMap,h=new Set;let d;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(N,T){return g?new OffscreenCanvas(N,T):wr("canvas")}function v(N,T,W){let K=1;const ee=et(N);if((ee.width>W||ee.height>W)&&(K=W/Math.max(ee.width,ee.height)),K<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const fe=Math.floor(K*ee.width),pe=Math.floor(K*ee.height);d===void 0&&(d=b(fe,pe));const te=T?b(fe,pe):d;return te.width=fe,te.height=pe,te.getContext("2d").drawImage(N,0,0,fe,pe),qe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+fe+"x"+pe+")."),te}else return"data"in N&&qe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),N;return N}function p(N){return N.generateMipmaps}function S(N){i.generateMipmap(N)}function y(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function m(N,T,W,K,ee,fe=!1){if(N!==null){if(i[N]!==void 0)return i[N];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let pe;K&&(pe=e.get("EXT_texture_norm16"),pe||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=T;if(T===i.RED&&(W===i.FLOAT&&(te=i.R32F),W===i.HALF_FLOAT&&(te=i.R16F),W===i.UNSIGNED_BYTE&&(te=i.R8),W===i.UNSIGNED_SHORT&&pe&&(te=pe.R16_EXT),W===i.SHORT&&pe&&(te=pe.R16_SNORM_EXT)),T===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(te=i.R8UI),W===i.UNSIGNED_SHORT&&(te=i.R16UI),W===i.UNSIGNED_INT&&(te=i.R32UI),W===i.BYTE&&(te=i.R8I),W===i.SHORT&&(te=i.R16I),W===i.INT&&(te=i.R32I)),T===i.RG&&(W===i.FLOAT&&(te=i.RG32F),W===i.HALF_FLOAT&&(te=i.RG16F),W===i.UNSIGNED_BYTE&&(te=i.RG8),W===i.UNSIGNED_SHORT&&pe&&(te=pe.RG16_EXT),W===i.SHORT&&pe&&(te=pe.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(te=i.RG8UI),W===i.UNSIGNED_SHORT&&(te=i.RG16UI),W===i.UNSIGNED_INT&&(te=i.RG32UI),W===i.BYTE&&(te=i.RG8I),W===i.SHORT&&(te=i.RG16I),W===i.INT&&(te=i.RG32I)),T===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(te=i.RGB8UI),W===i.UNSIGNED_SHORT&&(te=i.RGB16UI),W===i.UNSIGNED_INT&&(te=i.RGB32UI),W===i.BYTE&&(te=i.RGB8I),W===i.SHORT&&(te=i.RGB16I),W===i.INT&&(te=i.RGB32I)),T===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),W===i.UNSIGNED_INT&&(te=i.RGBA32UI),W===i.BYTE&&(te=i.RGBA8I),W===i.SHORT&&(te=i.RGBA16I),W===i.INT&&(te=i.RGBA32I)),T===i.RGB&&(W===i.UNSIGNED_SHORT&&pe&&(te=pe.RGB16_EXT),W===i.SHORT&&pe&&(te=pe.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),T===i.RGBA){const re=fe?Ra:ot.getTransfer(ee);W===i.FLOAT&&(te=i.RGBA32F),W===i.HALF_FLOAT&&(te=i.RGBA16F),W===i.UNSIGNED_BYTE&&(te=re===pt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&pe&&(te=pe.RGBA16_EXT),W===i.SHORT&&pe&&(te=pe.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function x(N,T){let W;return N?T===null||T===Xn||T===Ns?W=i.DEPTH24_STENCIL8:T===pn?W=i.DEPTH32F_STENCIL8:T===Zi&&(W=i.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Xn||T===Ns?W=i.DEPTH_COMPONENT24:T===pn?W=i.DEPTH_COMPONENT32F:T===Zi&&(W=i.DEPTH_COMPONENT16),W}function _(N,T){return p(N)===!0||N.isFramebufferTexture&&N.minFilter!==wt&&N.minFilter!==Tt?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function w(N){const T=N.target;T.removeEventListener("dispose",w),E(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&h.delete(T)}function M(N){const T=N.target;T.removeEventListener("dispose",M),P(T)}function E(N){const T=n.get(N);if(T.__webglInit===void 0)return;const W=N.source,K=f.get(W);if(K){const ee=K[T.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&A(N),Object.keys(K).length===0&&f.delete(W)}n.remove(N)}function A(N){const T=n.get(N);i.deleteTexture(T.__webglTexture);const W=N.source,K=f.get(W);delete K[T.__cacheKey],a.memory.textures--}function P(N){const T=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(T.__webglFramebuffer[K]))for(let ee=0;ee<T.__webglFramebuffer[K].length;ee++)i.deleteFramebuffer(T.__webglFramebuffer[K][ee]);else i.deleteFramebuffer(T.__webglFramebuffer[K]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[K])}else{if(Array.isArray(T.__webglFramebuffer))for(let K=0;K<T.__webglFramebuffer.length;K++)i.deleteFramebuffer(T.__webglFramebuffer[K]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let K=0;K<T.__webglColorRenderbuffer.length;K++)T.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[K]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const W=N.textures;for(let K=0,ee=W.length;K<ee;K++){const fe=n.get(W[K]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(W[K])}n.remove(N)}let C=0;function I(){C=0}function D(){return C}function L(N){C=N}function k(){const N=C;return N>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),C+=1,N}function B(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function q(N,T){const W=n.get(N);if(N.isVideoTexture&&z(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&W.__version!==N.version){const K=N.image;if(K===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(W,N,T);return}}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+T)}function O(N,T){const W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){oe(W,N,T);return}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+T)}function X(N,T){const W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){oe(W,N,T);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+T)}function U(N,T){const W=n.get(N);if(N.isCubeDepthTexture!==!0&&N.version>0&&W.__version!==N.version){de(W,N,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+T)}const Z={[yn]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[Ea]:i.MIRRORED_REPEAT},ie={[wt]:i.NEAREST,[Ed]:i.NEAREST_MIPMAP_NEAREST,[cr]:i.NEAREST_MIPMAP_LINEAR,[Tt]:i.LINEAR,[pa]:i.LINEAR_MIPMAP_NEAREST,[Hn]:i.LINEAR_MIPMAP_LINEAR},ge={[Lp]:i.NEVER,[kp]:i.ALWAYS,[Ip]:i.LESS,[Dr]:i.LEQUAL,[Np]:i.EQUAL,[ol]:i.GEQUAL,[Up]:i.GREATER,[Fp]:i.NOTEQUAL};function he(N,T){if(T.type===pn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Tt||T.magFilter===pa||T.magFilter===cr||T.magFilter===Hn||T.minFilter===Tt||T.minFilter===pa||T.minFilter===cr||T.minFilter===Hn)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,Z[T.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Z[T.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Z[T.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,ie[T.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,ie[T.minFilter]),T.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,ge[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===wt||T.minFilter!==cr&&T.minFilter!==Hn||T.type===pn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ne(N,T){let W=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",w));const K=T.source;let ee=f.get(K);ee===void 0&&(ee={},f.set(K,ee));const fe=B(T);if(fe!==N.__cacheKey){ee[fe]===void 0&&(ee[fe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ee[fe].usedTimes++;const pe=ee[N.__cacheKey];pe!==void 0&&(ee[N.__cacheKey].usedTimes--,pe.usedTimes===0&&A(T)),N.__cacheKey=fe,N.__webglTexture=ee[fe].texture}return W}function H(N,T,W){return Math.floor(Math.floor(N/W)/T)}function j(N,T,W,K){const fe=N.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,W,K,T.data);else{fe.sort((Be,ve)=>Be.start-ve.start);let pe=0;for(let Be=1;Be<fe.length;Be++){const ve=fe[pe],me=fe[Be],Le=ve.start+ve.count,He=H(me.start,T.width,4),$e=H(ve.start,T.width,4);me.start<=Le+1&&He===$e&&H(me.start+me.count-1,T.width,4)===He?ve.count=Math.max(ve.count,me.start+me.count-ve.start):(++pe,fe[pe]=me)}fe.length=pe+1;const te=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Be=0,ve=fe.length;Be<ve;Be++){const me=fe[Be],Le=Math.floor(me.start/4),He=Math.ceil(me.count/4),$e=Le%T.width,V=Math.floor(Le/T.width),xe=He,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,$e),t.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,$e,V,xe,se,W,K,T.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function oe(N,T,W){let K=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(K=i.TEXTURE_3D);const ee=ne(N,T),fe=T.source;t.bindTexture(K,N.__webglTexture,i.TEXTURE0+W);const pe=n.get(fe);if(fe.version!==pe.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const se=ot.getPrimaries(ot.workingColorSpace),_e=T.colorSpace===Ti?null:ot.getPrimaries(T.colorSpace),Te=T.colorSpace===Ti||se===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let re=v(T.image,!1,s.maxTextureSize);re=je(T,re);const be=r.convert(T.format,T.colorSpace),Be=r.convert(T.type);let ve=m(T.internalFormat,be,Be,T.normalized,T.colorSpace,T.isVideoTexture);he(K,T);let me;const Le=T.mipmaps,He=T.isVideoTexture!==!0,$e=pe.__version===void 0||ee===!0,V=fe.dataReady,xe=_(T,re);if(T.isDepthTexture)ve=x(T.format===Ri,T.type),$e&&(He?t.texStorage2D(i.TEXTURE_2D,1,ve,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,ve,re.width,re.height,0,be,Be,null));else if(T.isDataTexture)if(Le.length>0){He&&$e&&t.texStorage2D(i.TEXTURE_2D,xe,ve,Le[0].width,Le[0].height);for(let se=0,_e=Le.length;se<_e;se++)me=Le[se],He?V&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,me.width,me.height,be,Be,me.data):t.texImage2D(i.TEXTURE_2D,se,ve,me.width,me.height,0,be,Be,me.data);T.generateMipmaps=!1}else He?($e&&t.texStorage2D(i.TEXTURE_2D,xe,ve,re.width,re.height),V&&j(T,re,be,Be)):t.texImage2D(i.TEXTURE_2D,0,ve,re.width,re.height,0,be,Be,re.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){He&&$e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,ve,Le[0].width,Le[0].height,re.depth);for(let se=0,_e=Le.length;se<_e;se++)if(me=Le[se],T.format!==on)if(be!==null)if(He){if(V)if(T.layerUpdates.size>0){const Te=Yu(me.width,me.height,T.format,T.type);for(const le of T.layerUpdates){const Xe=me.data.subarray(le*Te/me.data.BYTES_PER_ELEMENT,(le+1)*Te/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,le,me.width,me.height,1,be,Xe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,me.width,me.height,re.depth,be,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,ve,me.width,me.height,re.depth,0,me.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?V&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,me.width,me.height,re.depth,be,Be,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,ve,me.width,me.height,re.depth,0,be,Be,me.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{He&&$e&&t.texStorage2D(i.TEXTURE_2D,xe,ve,Le[0].width,Le[0].height);for(let se=0,_e=Le.length;se<_e;se++)me=Le[se],T.format!==on?be!==null?He?V&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,me.width,me.height,be,me.data):t.compressedTexImage2D(i.TEXTURE_2D,se,ve,me.width,me.height,0,me.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?V&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,me.width,me.height,be,Be,me.data):t.texImage2D(i.TEXTURE_2D,se,ve,me.width,me.height,0,be,Be,me.data)}else if(T.isDataArrayTexture)if(He){if($e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,ve,re.width,re.height,re.depth),V)if(T.layerUpdates.size>0){const se=Yu(re.width,re.height,T.format,T.type);for(const _e of T.layerUpdates){const Te=re.data.subarray(_e*se/re.data.BYTES_PER_ELEMENT,(_e+1)*se/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_e,re.width,re.height,1,be,Be,Te)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,be,Be,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,re.width,re.height,re.depth,0,be,Be,re.data);else if(T.isData3DTexture)He?($e&&t.texStorage3D(i.TEXTURE_3D,xe,ve,re.width,re.height,re.depth),V&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,be,Be,re.data)):t.texImage3D(i.TEXTURE_3D,0,ve,re.width,re.height,re.depth,0,be,Be,re.data);else if(T.isFramebufferTexture){if($e)if(He)t.texStorage2D(i.TEXTURE_2D,xe,ve,re.width,re.height);else{let se=re.width,_e=re.height;for(let Te=0;Te<xe;Te++)t.texImage2D(i.TEXTURE_2D,Te,ve,se,_e,0,be,Be,null),se>>=1,_e>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){const se=i.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),re.parentNode!==se){se.appendChild(re),h.add(T),se.onpaint=_e=>{const Te=_e.changedElements;for(const le of h)Te.includes(le.image)&&(le.needsUpdate=!0)},se.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,re);else{const Te=i.RGBA,le=i.RGBA,Xe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Te,le,Xe,re)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Le.length>0){if(He&&$e){const se=et(Le[0]);t.texStorage2D(i.TEXTURE_2D,xe,ve,se.width,se.height)}for(let se=0,_e=Le.length;se<_e;se++)me=Le[se],He?V&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,be,Be,me):t.texImage2D(i.TEXTURE_2D,se,ve,be,Be,me);T.generateMipmaps=!1}else if(He){if($e){const se=et(re);t.texStorage2D(i.TEXTURE_2D,xe,ve,se.width,se.height)}V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Be,re)}else t.texImage2D(i.TEXTURE_2D,0,ve,be,Be,re);p(T)&&S(K),pe.__version=fe.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function de(N,T,W){if(T.image.length!==6)return;const K=ne(N,T),ee=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+W);const fe=n.get(ee);if(ee.version!==fe.__version||K===!0){t.activeTexture(i.TEXTURE0+W);const pe=ot.getPrimaries(ot.workingColorSpace),te=T.colorSpace===Ti?null:ot.getPrimaries(T.colorSpace),re=T.colorSpace===Ti||pe===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);const be=T.isCompressedTexture||T.image[0].isCompressedTexture,Be=T.image[0]&&T.image[0].isDataTexture,ve=[];for(let le=0;le<6;le++)!be&&!Be?ve[le]=v(T.image[le],!0,s.maxCubemapSize):ve[le]=Be?T.image[le].image:T.image[le],ve[le]=je(T,ve[le]);const me=ve[0],Le=r.convert(T.format,T.colorSpace),He=r.convert(T.type),$e=m(T.internalFormat,Le,He,T.normalized,T.colorSpace),V=T.isVideoTexture!==!0,xe=fe.__version===void 0||K===!0,se=ee.dataReady;let _e=_(T,me);he(i.TEXTURE_CUBE_MAP,T);let Te;if(be){V&&xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,$e,me.width,me.height);for(let le=0;le<6;le++){Te=ve[le].mipmaps;for(let Xe=0;Xe<Te.length;Xe++){const ke=Te[Xe];T.format!==on?Le!==null?V?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Xe,0,0,ke.width,ke.height,Le,ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Xe,$e,ke.width,ke.height,0,ke.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Xe,0,0,ke.width,ke.height,Le,He,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Xe,$e,ke.width,ke.height,0,Le,He,ke.data)}}}else{if(Te=T.mipmaps,V&&xe){Te.length>0&&_e++;const le=et(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,$e,le.width,le.height)}for(let le=0;le<6;le++)if(Be){V?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,ve[le].width,ve[le].height,Le,He,ve[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,$e,ve[le].width,ve[le].height,0,Le,He,ve[le].data);for(let Xe=0;Xe<Te.length;Xe++){const yt=Te[Xe].image[le].image;V?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Xe+1,0,0,yt.width,yt.height,Le,He,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Xe+1,$e,yt.width,yt.height,0,Le,He,yt.data)}}else{V?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Le,He,ve[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,$e,Le,He,ve[le]);for(let Xe=0;Xe<Te.length;Xe++){const ke=Te[Xe];V?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Xe+1,0,0,Le,He,ke.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Xe+1,$e,Le,He,ke.image[le])}}}p(T)&&S(i.TEXTURE_CUBE_MAP),fe.__version=ee.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function ce(N,T,W,K,ee,fe){const pe=r.convert(W.format,W.colorSpace),te=r.convert(W.type),re=m(W.internalFormat,pe,te,W.normalized,W.colorSpace),be=n.get(T),Be=n.get(W);if(Be.__renderTarget=T,!be.__hasExternalTextures){const ve=Math.max(1,T.width>>fe),me=Math.max(1,T.height>>fe);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,fe,re,ve,me,T.depth,0,pe,te,null):t.texImage2D(ee,fe,re,ve,me,0,pe,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),ue(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ee,Be.__webglTexture,0,Q(T)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ee,Be.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(N,T,W){if(i.bindRenderbuffer(i.RENDERBUFFER,N),T.depthBuffer){const K=T.depthTexture,ee=K&&K.isDepthTexture?K.type:null,fe=x(T.stencilBuffer,ee),pe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q(T),fe,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q(T),fe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,fe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,N)}else{const K=T.textures;for(let ee=0;ee<K.length;ee++){const fe=K[ee],pe=r.convert(fe.format,fe.colorSpace),te=r.convert(fe.type),re=m(fe.internalFormat,pe,te,fe.normalized,fe.colorSpace);ue(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q(T),re,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q(T),re,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,re,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(N,T,W){const K=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=n.get(T.depthTexture);if(ee.__renderTarget=T,(!ee.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),K){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,T.depthTexture.addEventListener("dispose",w)),ee.__webglTexture===void 0){ee.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),he(i.TEXTURE_CUBE_MAP,T.depthTexture);const be=r.convert(T.depthTexture.format),Be=r.convert(T.depthTexture.type);let ve;T.depthTexture.format===ci?ve=i.DEPTH_COMPONENT24:T.depthTexture.format===Ri&&(ve=i.DEPTH24_STENCIL8);for(let me=0;me<6;me++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ve,T.width,T.height,0,be,Be,null)}}else q(T.depthTexture,0);const fe=ee.__webglTexture,pe=Q(T),te=K?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,re=T.depthTexture.format===Ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===ci)ue(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,te,fe,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,re,te,fe,0);else if(T.depthTexture.format===Ri)ue(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,te,fe,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,re,te,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function we(N){const T=n.get(N),W=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const K=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),K){const ee=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,K.removeEventListener("dispose",ee)};K.addEventListener("dispose",ee),T.__depthDisposeCallback=ee}T.__boundDepthTexture=K}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let K=0;K<6;K++)Ce(T.__webglFramebuffer[K],N,K);else{const K=N.texture.mipmaps;K&&K.length>0?Ce(T.__webglFramebuffer[0],N,0):Ce(T.__webglFramebuffer,N,0)}else if(W){T.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[K]),T.__webglDepthbuffer[K]===void 0)T.__webglDepthbuffer[K]=i.createRenderbuffer(),ye(T.__webglDepthbuffer[K],N,!1);else{const ee=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=T.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,fe)}}else{const K=N.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ye(T.__webglDepthbuffer,N,!1);else{const ee=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,fe)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(N,T,W){const K=n.get(N);T!==void 0&&ce(K.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&we(N)}function Oe(N){const T=N.texture,W=n.get(N),K=n.get(T);N.addEventListener("dispose",M);const ee=N.textures,fe=N.isWebGLCubeRenderTarget===!0,pe=ee.length>1;if(pe||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=T.version,a.memory.textures++),fe){W.__webglFramebuffer=[];for(let te=0;te<6;te++)if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer[te]=[];for(let re=0;re<T.mipmaps.length;re++)W.__webglFramebuffer[te][re]=i.createFramebuffer()}else W.__webglFramebuffer[te]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer=[];for(let te=0;te<T.mipmaps.length;te++)W.__webglFramebuffer[te]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(pe)for(let te=0,re=ee.length;te<re;te++){const be=n.get(ee[te]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&ue(N)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let te=0;te<ee.length;te++){const re=ee[te];W.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[te]);const be=r.convert(re.format,re.colorSpace),Be=r.convert(re.type),ve=m(re.internalFormat,be,Be,re.normalized,re.colorSpace,N.isXRRenderTarget===!0),me=Q(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,ve,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,W.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ye(W.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),he(i.TEXTURE_CUBE_MAP,T);for(let te=0;te<6;te++)if(T.mipmaps&&T.mipmaps.length>0)for(let re=0;re<T.mipmaps.length;re++)ce(W.__webglFramebuffer[te][re],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,re);else ce(W.__webglFramebuffer[te],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);p(T)&&S(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(pe){for(let te=0,re=ee.length;te<re;te++){const be=ee[te],Be=n.get(be);let ve=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ve=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,Be.__webglTexture),he(ve,be),ce(W.__webglFramebuffer,N,be,i.COLOR_ATTACHMENT0+te,ve,0),p(be)&&S(ve)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(te=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,K.__webglTexture),he(te,T),T.mipmaps&&T.mipmaps.length>0)for(let re=0;re<T.mipmaps.length;re++)ce(W.__webglFramebuffer[re],N,T,i.COLOR_ATTACHMENT0,te,re);else ce(W.__webglFramebuffer,N,T,i.COLOR_ATTACHMENT0,te,0);p(T)&&S(te),t.unbindTexture()}N.depthBuffer&&we(N)}function Ye(N){const T=N.textures;for(let W=0,K=T.length;W<K;W++){const ee=T[W];if(p(ee)){const fe=y(N),pe=n.get(ee).__webglTexture;t.bindTexture(fe,pe),S(fe),t.unbindTexture()}}}const Ie=[],st=[];function ae(N){if(N.samples>0){if(ue(N)===!1){const T=N.textures,W=N.width,K=N.height;let ee=i.COLOR_BUFFER_BIT;const fe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(N),te=T.length>1;if(te)for(let be=0;be<T.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer);const re=N.texture.mipmaps;re&&re.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let be=0;be<T.length;be++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[be]);const Be=n.get(T[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Be,0)}i.blitFramebuffer(0,0,W,K,0,0,W,K,ee,i.NEAREST),c===!0&&(Ie.length=0,st.length=0,Ie.push(i.COLOR_ATTACHMENT0+be),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&(Ie.push(fe),st.push(fe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,st)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ie))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let be=0;be<T.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,pe.__webglColorRenderbuffer[be]);const Be=n.get(T[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,Be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){const T=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Q(N){return Math.min(s.maxSamples,N.samples)}function ue(N){const T=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function z(N){const T=a.render.frame;u.get(N)!==T&&(u.set(N,T),N.update())}function je(N,T){const W=N.colorSpace,K=N.format,ee=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||W!==mn&&W!==Ti&&(ot.getTransfer(W)===pt?(K!==on||ee!==rn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",W)),T}function et(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=I,this.getTextureUnits=D,this.setTextureUnits=L,this.setTexture2D=q,this.setTexture2DArray=O,this.setTexture3D=X,this.setTextureCube=U,this.rebindTextures=Ve,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=ue,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function a_(i,e){function t(n,s=Ti){let r;const a=ot.getTransfer(s);if(n===rn)return i.UNSIGNED_BYTE;if(n===nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Td)return i.BYTE;if(n===Ad)return i.SHORT;if(n===Zi)return i.UNSIGNED_SHORT;if(n===tl)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===Jt)return i.HALF_FLOAT;if(n===Pd)return i.ALPHA;if(n===Dd)return i.RGB;if(n===on)return i.RGBA;if(n===ci)return i.DEPTH_COMPONENT;if(n===Ri)return i.DEPTH_STENCIL;if(n===Us)return i.RED;if(n===sl)return i.RED_INTEGER;if(n===$i)return i.RG;if(n===rl)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===ma||n===ga||n===va||n===ba)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qo||n===ec||n===tc||n===nc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ic||n===sc||n===rc||n===ac||n===oc||n===Ta||n===cc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ic||n===sc)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ac)return r.COMPRESSED_R11_EAC;if(n===oc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ta)return r.COMPRESSED_RG11_EAC;if(n===cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===lc||n===uc||n===hc||n===dc||n===fc||n===pc||n===mc||n===gc||n===vc||n===bc||n===xc||n===_c||n===yc||n===Mc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_c)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sc||n===wc||n===Ec)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Sc)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tc||n===Ac||n===Aa||n===Rc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const o_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c_=`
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

}`;class l_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Wd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new At({vertexShader:o_,fragmentShader:c_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new es(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class u_ extends Qi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null;const b=typeof XRWebGLBinding<"u",v=new l_,p={},S=t.getContextAttributes();let y=null,m=null;const x=[],_=[],w=new Ge;let M=null,E=null;const A=new jt;A.viewport=new lt;const P=new jt;P.viewport=new lt;const C=[A,P],I=new cg;let D=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let j=x[H];return j===void 0&&(j=new io,x[H]=j),j.getTargetRaySpace()},this.getControllerGrip=function(H){let j=x[H];return j===void 0&&(j=new io,x[H]=j),j.getGripSpace()},this.getHand=function(H){let j=x[H];return j===void 0&&(j=new io,x[H]=j),j.getHandSpace()};function k(H){const j=_.indexOf(H.inputSource);if(j===-1)return;const oe=x[j];oe!==void 0&&(oe.update(H.inputSource,H.frame,l||a),oe.dispatchEvent({type:H.type,data:H.inputSource}))}function B(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",q);for(let H=0;H<x.length;H++){const j=_[H];j!==null&&(_[H]=null,x[H].disconnect(j))}D=null,L=null,v.reset();for(const H in p)delete p[H];if(e.setRenderTarget(y),f=null,d=null,h=null,s=null,m=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(w.width,w.height,!1),E!==null){const H=E.camera;H.fov=E.fov,H.zoom=E.zoom,H.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",B),s.addEventListener("inputsourceschange",q),S.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(w),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,de=null,ce=null;S.depth&&(ce=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=S.stencil?Ri:ci,de=S.stencil?Ns:Xn);const ye={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ye),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),m=new Lt(d.textureWidth,d.textureHeight,{format:on,type:rn,depthTexture:new li(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const oe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),m=new Lt(f.framebufferWidth,f.framebufferHeight,{format:on,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(H){for(let j=0;j<H.removed.length;j++){const oe=H.removed[j],de=_.indexOf(oe);de>=0&&(_[de]=null,x[de].disconnect(oe))}for(let j=0;j<H.added.length;j++){const oe=H.added[j];let de=_.indexOf(oe);if(de===-1){for(let ye=0;ye<x.length;ye++)if(ye>=_.length){_.push(oe),de=ye;break}else if(_[ye]===null){_[ye]=oe,de=ye;break}if(de===-1)break}const ce=x[de];ce&&ce.connect(oe)}}const O=new F,X=new F;function U(H,j,oe){O.setFromMatrixPosition(j.matrixWorld),X.setFromMatrixPosition(oe.matrixWorld);const de=O.distanceTo(X),ce=j.projectionMatrix.elements,ye=oe.projectionMatrix.elements,Ce=ce[14]/(ce[10]-1),we=ce[14]/(ce[10]+1),Ve=(ce[9]+1)/ce[5],Oe=(ce[9]-1)/ce[5],Ye=(ce[8]-1)/ce[0],Ie=(ye[8]+1)/ye[0],st=Ce*Ye,ae=Ce*Ie,Q=de/(-Ye+Ie),ue=Q*-Ye;if(j.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(ue),H.translateZ(Q),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),ce[10]===-1)H.projectionMatrix.copy(j.projectionMatrix),H.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const z=Ce+Q,je=we+Q,et=st-ue,N=ae+(de-ue),T=Ve*we/je*z,W=Oe*we/je*z;H.projectionMatrix.makePerspective(et,N,T,W,z,je),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function Z(H,j){j===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(j.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let j=H.near,oe=H.far;v.texture!==null&&(v.depthNear>0&&(j=v.depthNear),v.depthFar>0&&(oe=v.depthFar)),I.near=P.near=A.near=j,I.far=P.far=A.far=oe,(D!==I.near||L!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,L=I.far),I.layers.mask=H.layers.mask|6,A.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;const de=H.parent,ce=I.cameras;Z(I,de);for(let ye=0;ye<ce.length;ye++)Z(ce[ye],de);ce.length===2?U(I,A,P):I.projectionMatrix.copy(A.projectionMatrix),E===null&&H.isPerspectiveCamera&&(E={camera:H,fov:H.fov,zoom:H.zoom}),ie(H,I,de)};function ie(H,j,oe){oe===null?H.matrix.copy(j.matrixWorld):(H.matrix.copy(oe.matrixWorld),H.matrix.invert(),H.matrix.multiply(j.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(j.projectionMatrix),H.projectionMatrixInverse.copy(j.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Fs*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(H){c=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(I)},this.getCameraTexture=function(H){return p[H]};let ge=null;function he(H,j){if(u=j.getViewerPose(l||a),g=j,u!==null){const oe=u.views;f!==null&&(e.setRenderTargetFramebuffer(m,f.framebuffer),e.setRenderTarget(m));let de=!1;oe.length!==I.cameras.length&&(I.cameras.length=0,de=!0);for(let we=0;we<oe.length;we++){const Ve=oe[we];let Oe=null;if(f!==null)Oe=f.getViewport(Ve);else{const Ie=h.getViewSubImage(d,Ve);Oe=Ie.viewport,we===0&&(e.setRenderTargetTextures(m,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(m))}let Ye=C[we];Ye===void 0&&(Ye=new jt,Ye.layers.enable(we),Ye.viewport=new lt,C[we]=Ye),Ye.matrix.fromArray(Ve.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(Ve.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),we===0&&(I.matrix.copy(Ye.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),de===!0&&I.cameras.push(Ye)}const ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){h=n.getBinding();const we=h.getDepthInformation(oe[0]);we&&we.isValid&&we.texture&&v.init(we,s.renderState)}if(ce&&ce.includes("camera-access")&&b){e.state.unbindTexture(),h=n.getBinding();for(let we=0;we<oe.length;we++){const Ve=oe[we].camera;if(Ve){let Oe=p[Ve];Oe||(Oe=new Wd,p[Ve]=Oe);const Ye=h.getCameraImage(Ve);Oe.sourceTexture=Ye}}}}for(let oe=0;oe<x.length;oe++){const de=_[oe],ce=x[oe];de!==null&&ce!==void 0&&ce.update(de,j,l||a)}ge&&ge(H,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}const ne=new $d;ne.setAnimationLoop(he),this.setAnimationLoop=function(H){ge=H},this.dispose=function(){}}}const h_=new Ke,af=new tt;af.set(-1,0,0,0,1,0,0,0,1);function d_(i,e){function t(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function n(v,p){p.color.getRGB(v.fogColor.value,qd(i)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function s(v,p,S,y,m){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(v,p):p.isMeshLambertMaterial?(r(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(v,p),h(v,p)):p.isMeshPhongMaterial?(r(v,p),u(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(v,p),d(v,p),p.isMeshPhysicalMaterial&&f(v,p,m)):p.isMeshMatcapMaterial?(r(v,p),g(v,p)):p.isMeshDepthMaterial?r(v,p):p.isMeshDistanceMaterial?(r(v,p),b(v,p)):p.isMeshNormalMaterial?r(v,p):p.isLineBasicMaterial?(a(v,p),p.isLineDashedMaterial&&o(v,p)):p.isPointsMaterial?c(v,p,S,y):p.isSpriteMaterial?l(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,t(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===Kt&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,t(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===Kt&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,t(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,t(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);const S=e.get(p),y=S.envMap,m=S.envMapRotation;y&&(v.envMap.value=y,v.envMapRotation.value.setFromMatrix4(h_.makeRotationFromEuler(m)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(af),v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,v.aoMapTransform))}function a(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform))}function o(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function c(v,p,S,y){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*S,v.scale.value=y*.5,p.map&&(v.map.value=p.map,t(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function l(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function u(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function h(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function d(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function f(v,p,S){v.ior.value=p.ior,p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kt&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.retroreflectivity>0&&(v.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=S.texture,v.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,p){p.matcap&&(v.matcap.value=p.matcap)}function b(v,p){const S=e.get(p).light;v.referencePosition.value.setFromMatrixPosition(S.matrixWorld),v.nearDistance.value=S.shadow.camera.near,v.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f_(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(m,x){const _=x.program;n.uniformBlockBinding(m,_)}function l(m,x){let _=s[m.id];_===void 0&&(v(m),_=u(m),s[m.id]=_,m.addEventListener("dispose",S));const w=x.program;n.updateUBOMapping(m,w);const M=e.render.frame;r[m.id]!==M&&(d(m),r[m.id]=M)}function u(m){const x=h();m.__bindingPointIndex=x;const _=i.createBuffer(),w=m.__size,M=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function h(){for(let m=0;m<o;m++)if(a.indexOf(m)===-1)return a.push(m),m;return Qe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(m){const x=s[m.id],_=m.uniforms,w=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let M=0,E=_.length;M<E;M++){const A=_[M];if(Array.isArray(A))for(let P=0,C=A.length;P<C;P++)f(A[P],M,P,w);else f(A,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(m,x,_,w){if(b(m,x,_,w)===!0){const M=m.__offset,E=m.value;if(Array.isArray(E)){let A=0;for(let P=0;P<E.length;P++){const C=E[P],I=p(C);g(C,m.__data,A),typeof C!="number"&&typeof C!="boolean"&&!C.isMatrix3&&!ArrayBuffer.isView(C)&&(A+=I.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(E,m.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,m.__data)}}function g(m,x,_){typeof m=="number"||typeof m=="boolean"?x[0]=m:m.isMatrix3?(x[0]=m.elements[0],x[1]=m.elements[1],x[2]=m.elements[2],x[3]=0,x[4]=m.elements[3],x[5]=m.elements[4],x[6]=m.elements[5],x[7]=0,x[8]=m.elements[6],x[9]=m.elements[7],x[10]=m.elements[8],x[11]=0):ArrayBuffer.isView(m)?x.set(new m.constructor(m.buffer,m.byteOffset,x.length)):m.toArray(x,_)}function b(m,x,_,w){const M=m.value,E=x+"_"+_;if(w[E]===void 0)return typeof M=="number"||typeof M=="boolean"?w[E]=M:ArrayBuffer.isView(M)?w[E]=M.slice():w[E]=M.clone(),!0;{const A=w[E];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return w[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function v(m){const x=m.uniforms;let _=0;const w=16;for(let E=0,A=x.length;E<A;E++){const P=Array.isArray(x[E])?x[E]:[x[E]];for(let C=0,I=P.length;C<I;C++){const D=P[C],L=Array.isArray(D.value)?D.value:[D.value];for(let k=0,B=L.length;k<B;k++){const q=L[k],O=p(q),X=_%w,U=X%O.boundary,Z=X+U;_+=U,Z!==0&&w-Z<O.storage&&(_+=w-Z),D.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=O.storage}}}const M=_%w;return M>0&&(_+=w-M),m.__size=_,m.__cache={},this}function p(m){const x={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(x.boundary=4,x.storage=4):m.isVector2?(x.boundary=8,x.storage=8):m.isVector3||m.isColor?(x.boundary=16,x.storage=12):m.isVector4?(x.boundary=16,x.storage=16):m.isMatrix3?(x.boundary=48,x.storage=48):m.isMatrix4?(x.boundary=64,x.storage=64):m.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(x.boundary=16,x.storage=m.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",m),x}function S(m){const x=m.target;x.removeEventListener("dispose",S);const _=a.indexOf(x.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function y(){for(const m in s)i.deleteBuffer(s[m]);a=[],s={},r={}}return{bind:c,update:l,dispose:y}}const p_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let kn=null;function m_(){return kn===null&&(kn=new Ii(p_,16,16,$i,Jt),kn.name="DFG_LUT",kn.minFilter=Tt,kn.magFilter=Tt,kn.wrapS=Vn,kn.wrapT=Vn,kn.generateMipmaps=!1,kn.needsUpdate=!0),kn}class g_{constructor(e={}){const{canvas:t=zp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=rn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const b=f,v=new Set([al,rl,sl]),p=new Set([rn,Xn,Zi,Ns,nl,il]),S=new Uint32Array(4),y=new Int32Array(4),m=new F;let x=null,_=null;const w=[],M=[];let E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let P=!1,C=null,I=null,D=null,L=null;this._outputColorSpace=It;let k=0,B=0,q=null,O=-1,X=null;const U=new lt,Z=new lt;let ie=null;const ge=new De(0);let he=0,ne=t.width,H=t.height,j=1,oe=null,de=null;const ce=new lt(0,0,ne,H),ye=new lt(0,0,ne,H);let Ce=!1;const we=new Gs;let Ve=!1,Oe=!1;const Ye=new Ke,Ie=new F,st=new lt,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Q=!1;function ue(){return q===null?j:1}let z=n;function je(R,G){return t.getContext(R,G)}let et,N,T,W,K,ee,fe,pe,te,re,be,Be,ve,me,Le,He,$e,V,xe,se,_e,Te,le;try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$c}`),t.addEventListener("webglcontextlost",yt,!1),t.addEventListener("webglcontextrestored",dt,!1),t.addEventListener("webglcontextcreationerror",Mn,!1),z===null){const G="webgl2";if(z=je(G,R),z===null)throw je(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(R){throw t.removeEventListener("webglcontextlost",yt,!1),t.removeEventListener("webglcontextrestored",dt,!1),t.removeEventListener("webglcontextcreationerror",Mn,!1),Qe("WebGLRenderer: "+R.message),R}function Xe(){et=new mb(z),et.init(),_e=new a_(z,et),N=new rb(z,et,e,_e),T=new s_(z,et),N.reversedDepthBuffer&&d&&T.buffers.depth.setReversed(!0),I=z.createFramebuffer(),D=z.createFramebuffer(),L=z.createFramebuffer(),W=new bb(z),K=new Wx,ee=new r_(z,et,T,K,N,_e,W),fe=new pb(A),pe=new _g(z),Te=new ib(z,pe),te=new gb(z,pe,W,Te),re=new _b(z,te,pe,Te,W),V=new xb(z,N,ee),Le=new ab(K),be=new Hx(A,fe,et,N,Te,Le),Be=new d_(A,K),ve=new Xx,me=new $x(et),$e=new nb(A,fe,T,re,g,c),He=new i_(A,re,N),le=new f_(z,W,N,T),xe=new sb(z,et,W),se=new vb(z,et,W),W.programs=be.programs,A.capabilities=N,A.extensions=et,A.properties=K,A.renderLists=ve,A.shadowMap=He,A.state=T,A.info=W}b!==rn&&(E=new Mb(b,t.width,t.height,o,s,r));const ke=new u_(A,z);this.xr=ke,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const R=et.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=et.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(R){R!==void 0&&(j=R,this.setSize(ne,H,!1))},this.getSize=function(R){return R.set(ne,H)},this.setSize=function(R,G,$=!0){if(ke.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=R,H=G,t.width=Math.floor(R*j),t.height=Math.floor(G*j),$===!0&&(t.style.width=R+"px",t.style.height=G+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(ne*j,H*j).floor()},this.setDrawingBufferSize=function(R,G,$){ne=R,H=G,j=$,t.width=Math.floor(R*$),t.height=Math.floor(G*$),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(b===rn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(U)},this.getViewport=function(R){return R.copy(ce)},this.setViewport=function(R,G,$,Y){R.isVector4?ce.set(R.x,R.y,R.z,R.w):ce.set(R,G,$,Y),T.viewport(U.copy(ce).multiplyScalar(j).round())},this.getScissor=function(R){return R.copy(ye)},this.setScissor=function(R,G,$,Y){R.isVector4?ye.set(R.x,R.y,R.z,R.w):ye.set(R,G,$,Y),T.scissor(Z.copy(ye).multiplyScalar(j).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(R){T.setScissorTest(Ce=R)},this.setOpaqueSort=function(R){oe=R},this.setTransparentSort=function(R){de=R},this.getClearColor=function(R){return R.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,$=!0){let Y=0;if(R){let J=!1;if(q!==null){const Ee=q.texture.format;J=v.has(Ee)}if(J){const Ee=q.texture.type,Re=p.has(Ee),Se=$e.getClearColor(),Ne=$e.getClearAlpha(),ze=Se.r,it=Se.g,at=Se.b;Re?(S[0]=ze,S[1]=it,S[2]=at,S[3]=Ne,z.clearBufferuiv(z.COLOR,0,S)):(y[0]=ze,y[1]=it,y[2]=at,y[3]=Ne,z.clearBufferiv(z.COLOR,0,y))}else Y|=z.COLOR_BUFFER_BIT}G&&(Y|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Y|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&z.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),C=R},this.dispose=function(){t.removeEventListener("webglcontextlost",yt,!1),t.removeEventListener("webglcontextrestored",dt,!1),t.removeEventListener("webglcontextcreationerror",Mn,!1),$e.dispose(),ve.dispose(),me.dispose(),K.dispose(),fe.dispose(),re.dispose(),Te.dispose(),le.dispose(),be.dispose(),ke.dispose(),ke.removeEventListener("sessionstart",zl),ke.removeEventListener("sessionend",Gl),Ui.stop()};function yt(R){R.preventDefault(),Ca("WebGLRenderer: Context Lost."),P=!0}function dt(){Ca("WebGLRenderer: Context Restored."),P=!1;const R=W.autoReset,G=He.enabled,$=He.autoUpdate,Y=He.needsUpdate,J=He.type;Xe(),W.autoReset=R,He.enabled=G,He.autoUpdate=$,He.needsUpdate=Y,He.type=J}function Mn(R){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Nn(R){const G=R.target;G.removeEventListener("dispose",Nn),tp(G)}function tp(R){np(R),K.remove(R)}function np(R){const G=K.get(R).programs;G!==void 0&&(G.forEach(function($){be.releaseProgram($)}),R.isShaderMaterial&&be.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,$,Y,J,Ee){G===null&&(G=ae);const Re=J.isMesh&&J.matrixWorld.determinantAffine()<0,Se=rp(R,G,$,Y,J);T.setMaterial(Y,Re);let Ne=$.index,ze=1;if(Y.wireframe===!0){if(Ne=te.getWireframeAttribute($),Ne===void 0)return;ze=2}const it=$.drawRange,at=$.attributes.position;let Ue=it.start*ze,ft=(it.start+it.count)*ze;Ee!==null&&(Ue=Math.max(Ue,Ee.start*ze),ft=Math.min(ft,(Ee.start+Ee.count)*ze)),Ne!==null?(Ue=Math.max(Ue,0),ft=Math.min(ft,Ne.count)):at!=null&&(Ue=Math.max(Ue,0),ft=Math.min(ft,at.count));const Pt=ft-Ue;if(Pt<0||Pt===1/0)return;Te.setup(J,Y,Se,$,Ne);let St,_t=xe;if(Ne!==null&&(St=pe.get(Ne),_t=se,_t.setIndex(St)),J.isMesh)Y.wireframe===!0?(T.setLineWidth(Y.wireframeLinewidth*ue()),_t.setMode(z.LINES)):_t.setMode(z.TRIANGLES);else if(J.isLine){let Vt=Y.linewidth;Vt===void 0&&(Vt=1),T.setLineWidth(Vt*ue()),J.isLineSegments?_t.setMode(z.LINES):J.isLineLoop?_t.setMode(z.LINE_LOOP):_t.setMode(z.LINE_STRIP)}else J.isPoints?_t.setMode(z.POINTS):J.isSprite&&_t.setMode(z.TRIANGLES);if(J.isBatchedMesh)if(et.get("WEBGL_multi_draw"))_t.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const Vt=J._multiDrawStarts,Ae=J._multiDrawCounts,Zt=J._multiDrawCount,ut=Ne?pe.get(Ne).bytesPerElement:1,gn=K.get(Y).currentProgram.getUniforms();for(let Un=0;Un<Zt;Un++)gn.setValue(z,"_gl_DrawID",Un),_t.render(Vt[Un]/ut,Ae[Un])}else if(J.isInstancedMesh)_t.renderInstances(Ue,Pt,J.count);else if($.isInstancedBufferGeometry){const Vt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ae=Math.min($.instanceCount,Vt);_t.renderInstances(Ue,Pt,Ae)}else _t.render(Ue,Pt)};function Bl(R,G,$,Y){C!==null&&R.isNodeMaterial&&C.setObject(Y,R),Ve===!0&&Le.setState(R,$,!1),R.transparent===!0&&R.side===sn&&R.forceSinglePass===!1?(R.side=Kt,R.needsUpdate=!0,Nr(R,G,Y),R.side=Di,R.needsUpdate=!0,Nr(R,G,Y),R.side=sn):Nr(R,G,Y)}this.compile=function(R,G,$=null){$===null&&($=R),C!==null&&C.renderStart(R,G,$),_=me.get($),_.init(G),M.push(_),$.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(_.pushLight(J),J.castShadow&&_.pushShadow(J))}),R!==$&&R.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(_.pushLight(J),J.castShadow&&_.pushShadow(J))}),_.setupLights(),C!==null&&C.updateLights(_.state.lightsArray),Oe=this.localClippingEnabled,Ve=Le.init(this.clippingPlanes,Oe),Ve===!0&&Le.setGlobalState(this.clippingPlanes,G),C!==null&&He.render(_.state.shadowsArray,$,G);const Y=new Set;return R.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Ee=J.material;if(Ee)if(Array.isArray(Ee))for(let Re=0;Re<Ee.length;Re++){const Se=Ee[Re];Bl(Se,$,G,J),Y.add(Se)}else Bl(Ee,$,G,J),Y.add(Ee)}),_=M.pop(),C!==null&&C.renderEnd(),Y},this.compileAsync=function(R,G,$=null){const Y=this.compile(R,G,$);return new Promise(J=>{function Ee(){if(Y.forEach(function(Re){const Ne=K.get(Re).currentProgram;(Ne===void 0||Ne.isReady())&&Y.delete(Re)}),Y.size===0){J(R);return}setTimeout(Ee,10)}et.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Xa=null;function ip(R){Xa&&Xa(R)}function zl(){Ui.stop()}function Gl(){Ui.start()}const Ui=new $d;Ui.setAnimationLoop(ip),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(R){Xa=R,ke.setAnimationLoop(R),R===null?Ui.stop():Ui.start()},ke.addEventListener("sessionstart",zl),ke.addEventListener("sessionend",Gl),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;C!==null&&C.renderStart(R,G);const $=ke.enabled===!0&&ke.isPresenting===!0,Y=E!==null&&(q===null||$)&&E.begin(A,q);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ke.enabled===!0&&ke.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ke.cameraAutoUpdate===!0&&ke.updateCamera(G),G=ke.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,G,q),_=me.get(R,M.length),_.init(G),_.state.textureUnits=ee.getTextureUnits(),M.push(_),Ye.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),we.setFromProjectionMatrix(Ye,Wn,G.reversedDepth),Oe=this.localClippingEnabled,Ve=Le.init(this.clippingPlanes,Oe),x=ve.get(R,w.length),x.init(),w.push(x),ke.enabled===!0&&ke.isPresenting===!0){const Re=A.xr.getDepthSensingMesh();Re!==null&&ja(Re,G,-1/0,A.sortObjects)}ja(R,G,0,A.sortObjects),x.finish(),C!==null&&C.updateLights(_.state.lightsArray),A.sortObjects===!0&&x.sort(oe,de),Q=ke.enabled===!1||ke.isPresenting===!1||ke.hasDepthSensing()===!1,Q&&$e.addToRenderList(x,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ve===!0&&Le.beginShadows();const J=_.state.shadowsArray;if(He.render(J,R,G),Ve===!0&&Le.endShadows(),(Y&&E.hasRenderPass())===!1){const Re=x.opaque,Se=x.transmissive;if(_.setupLights(),G.isArrayCamera){const Ne=G.cameras;if(Se.length>0)for(let ze=0,it=Ne.length;ze<it;ze++){const at=Ne[ze];Hl(Re,Se,R,at)}Q&&$e.render(R);for(let ze=0,it=Ne.length;ze<it;ze++){const at=Ne[ze];Vl(x,R,at,at.viewport)}}else Se.length>0&&Hl(Re,Se,R,G),Q&&$e.render(R),Vl(x,R,G)}q!==null&&B===0&&(ee.updateMultisampleRenderTarget(q),ee.updateRenderTargetMipmap(q)),Y&&E.end(A),R.isScene===!0&&R.onAfterRender(A,R,G),Te.resetDefaultState(),O=-1,X=null,M.pop(),M.length>0?(_=M[M.length-1],ee.setTextureUnits(_.state.textureUnits),Ve===!0&&Le.setGlobalState(A.clippingPlanes,_.state.camera)):_=null,w.pop(),w.length>0?x=w[w.length-1]:x=null,C!==null&&C.renderEnd()};function ja(R,G,$,Y){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLightProbeGrid)_.pushLightProbeGrid(R);else if(R.isLight)_.pushLight(R),R.castShadow&&_.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||R.intersectsFrustum(we)){Y&&st.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ye);const Re=re.update(R),Se=R.material;Se.visible&&x.push(R,Re,Se,$,st.z,null,G)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||R.intersectsFrustum(we))){const Re=re.update(R),Se=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),st.copy(R.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),st.copy(Re.boundingSphere.center)),st.applyMatrix4(R.matrixWorld).applyMatrix4(Ye)),Array.isArray(Se)){const Ne=Re.groups;for(let ze=0,it=Ne.length;ze<it;ze++){const at=Ne[ze],Ue=Se[at.materialIndex];Ue&&Ue.visible&&x.push(R,Re,Ue,$,st.z,at,G)}}else Se.visible&&x.push(R,Re,Se,$,st.z,null,G)}}const Ee=R.children;for(let Re=0,Se=Ee.length;Re<Se;Re++)ja(Ee[Re],G,$,Y)}function Vl(R,G,$,Y){const{opaque:J,transmissive:Ee,transparent:Re}=R;_.setupLightsView($),Ve===!0&&Le.setGlobalState(A.clippingPlanes,$),Y&&T.viewport(U.copy(Y)),J.length>0&&Ir(J,G,$),Ee.length>0&&Ir(Ee,G,$),Re.length>0&&Ir(Re,G,$),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function Hl(R,G,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[Y.id]===void 0){const Ue=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[Y.id]=new Lt(1,1,{generateMipmaps:!0,type:Ue?Jt:rn,minFilter:Hn,samples:Math.max(4,N.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}const Ee=_.state.transmissionRenderTarget[Y.id],Re=Y.viewport||U;Ee.setSize(Re.z*A.transmissionResolutionScale,Re.w*A.transmissionResolutionScale);const Se=A.getRenderTarget(),Ne=A.getActiveCubeFace(),ze=A.getActiveMipmapLevel();A.setRenderTarget(Ee),A.getClearColor(ge),he=A.getClearAlpha(),he<1&&A.setClearColor(16777215,.5),A.clear(),Q&&$e.render($);const it=A.toneMapping;A.toneMapping=qn;const at=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),_.setupLightsView(Y),Ve===!0&&Le.setGlobalState(A.clippingPlanes,Y),Ir(R,$,Y),ee.updateMultisampleRenderTarget(Ee),ee.updateRenderTargetMipmap(Ee),et.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let ft=0,Pt=G.length;ft<Pt;ft++){const St=G[ft],{object:_t,geometry:Vt,material:Ae,group:Zt}=St;if(Ae.side===sn&&_t.layers.test(Y.layers)){const ut=Ae.side;Ae.side=Kt,Ae.needsUpdate=!0,Wl(_t,$,Y,Vt,Ae,Zt),Ae.side=ut,Ae.needsUpdate=!0,Ue=!0}}Ue===!0&&(ee.updateMultisampleRenderTarget(Ee),ee.updateRenderTargetMipmap(Ee))}A.setRenderTarget(Se,Ne,ze),A.setClearColor(ge,he),at!==void 0&&(Y.viewport=at),A.toneMapping=it}function Ir(R,G,$){const Y=G.isScene===!0?G.overrideMaterial:null;for(let J=0,Ee=R.length;J<Ee;J++){const Re=R[J],{object:Se,geometry:Ne,group:ze}=Re;let it=Re.material;it.allowOverride===!0&&Y!==null&&(it=Y),Se.layers.test($.layers)&&Wl(Se,G,$,Ne,it,ze)}}function Wl(R,G,$,Y,J,Ee){C!==null&&J.isNodeMaterial&&C.setObject(R,J),R.onBeforeRender(A,G,$,Y,J,Ee),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(A,G,$,Y,R,Ee),J.transparent===!0&&J.side===sn&&J.forceSinglePass===!1?(J.side=Kt,J.needsUpdate=!0,A.renderBufferDirect($,G,Y,J,R,Ee),J.side=Di,J.needsUpdate=!0,A.renderBufferDirect($,G,Y,J,R,Ee),J.side=sn):A.renderBufferDirect($,G,Y,J,R,Ee),R.onAfterRender(A,G,$,Y,J,Ee)}function Nr(R,G,$){G.isScene!==!0&&(G=ae);const Y=K.get(R),J=_.state.lights,Ee=_.state.shadowsArray,Re=J.state.version,Se=be.getParameters(R,J.state,Ee,G,$,_.state.lightProbeGridArray),Ne=be.getProgramCacheKey(Se);let ze=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,Y.fog=G.fog;const it=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=fe.get(R.envMap||Y.environment,it),Y.envMapRotation=Y.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,ze===void 0&&(R.addEventListener("dispose",Nn),ze=new Map,Y.programs=ze);let at=ze.get(Ne);if(at!==void 0){if(Y.currentProgram===at&&Y.lightsStateVersion===Re)return Xl(R,Se),at}else Se.uniforms=be.getUniforms(R),C!==null&&R.isNodeMaterial&&C.build(R,$,Se),R.onBeforeCompile(Se,A),at=be.acquireProgram(Se,Ne),ze.set(Ne,at),Y.uniforms=Se.uniforms;const Ue=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ue.clippingPlanes=Le.uniform),Xl(R,Se),Y.needsLights=op(R),Y.lightsStateVersion=Re,Y.needsLights&&(Ue.ambientLightColor.value=J.state.ambient,Ue.lightProbe.value=J.state.probe,Ue.sunLights.value=J.state.sun,Ue.sunLightShadows.value=J.state.sunShadow,Ue.directionalLights.value=J.state.directional,Ue.directionalLightShadows.value=J.state.directionalShadow,Ue.spotLights.value=J.state.spot,Ue.spotLightShadows.value=J.state.spotShadow,Ue.rectAreaLights.value=J.state.rectArea,Ue.ltc_1.value=J.state.rectAreaLTC1,Ue.ltc_2.value=J.state.rectAreaLTC2,Ue.pointLights.value=J.state.point,Ue.pointLightShadows.value=J.state.pointShadow,Ue.hemisphereLights.value=J.state.hemi,Ue.sunShadowMatrix.value=J.state.sunShadowMatrix,Ue.sunShadowCascade.value=J.state.sunShadowCascade,Ue.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ue.spotLightMatrix.value=J.state.spotLightMatrix,Ue.spotLightMap.value=J.state.spotLightMap,Ue.pointShadowMatrix.value=J.state.pointShadowMatrix),Y.lightProbeGrid=_.state.lightProbeGridArray.length>0,Y.currentProgram=at,Y.uniformsList=null,at}function ql(R){if(R.uniformsList===null){const G=R.currentProgram.getUniforms();R.uniformsList=_a.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function Xl(R,G){const $=K.get(R);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function sp(R,G){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;m.setFromMatrixPosition(G.matrixWorld);for(let $=0,Y=R.length;$<Y;$++){const J=R[$];if(J.texture!==null&&J.boundingBox.containsPoint(m))return J}return null}function rp(R,G,$,Y,J){G.isScene!==!0&&(G=ae),ee.resetTextureUnits();const Ee=G.fog,Re=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?G.environment:null,Se=q===null?A.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ot.workingColorSpace,Ne=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,ze=fe.get(Y.envMap||Re,Ne),it=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,at=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ue=!!$.morphAttributes.position,ft=!!$.morphAttributes.normal,Pt=!!$.morphAttributes.color;let St=qn;Y.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(St=A.toneMapping);const _t=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Vt=_t!==void 0?_t.length:0,Ae=K.get(Y),Zt=_.state.lights;if(Ve===!0&&(Oe===!0||R!==X)){const Mt=R===X&&Y.id===O;Le.setState(Y,R,Mt)}let ut=!1;Y.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==Zt.state.version||Ae.outputColorSpace!==Se||J.isBatchedMesh&&Ae.batching===!1||!J.isBatchedMesh&&Ae.batching===!0||J.isBatchedMesh&&Ae.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ae.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ae.instancing===!1||!J.isInstancedMesh&&Ae.instancing===!0||J.isSkinnedMesh&&Ae.skinning===!1||!J.isSkinnedMesh&&Ae.skinning===!0||J.isInstancedMesh&&Ae.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ae.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ae.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ae.instancingMorph===!1&&J.morphTexture!==null||Ae.envMap!==ze||Y.fog===!0&&Ae.fog!==Ee||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Le.numPlanes||Ae.numIntersection!==Le.numIntersection)||Ae.vertexAlphas!==it||Ae.vertexTangents!==at||Ae.morphTargets!==Ue||Ae.morphNormals!==ft||Ae.morphColors!==Pt||Ae.toneMapping!==St||Ae.morphTargetsCount!==Vt||!!Ae.lightProbeGrid!=_.state.lightProbeGridArray.length>0)&&(ut=!0):(ut=!0,Ae.__version=Y.version);let gn=Ae.currentProgram;ut===!0&&(gn=Nr(Y,G,J),C&&Y.isNodeMaterial&&C.onUpdateProgram(Y,gn,Ae));let Un=!1,pi=!1,ns=!1;const bt=gn.getUniforms(),Rt=Ae.uniforms;if(T.useProgram(gn.program)&&(Un=!0,pi=!0,ns=!0),Y.id!==O&&(O=Y.id,pi=!0),Ae.needsLights){const Mt=sp(_.state.lightProbeGridArray,J);Ae.lightProbeGrid!==Mt&&(Ae.lightProbeGrid=Mt,pi=!0)}if(Un||X!==R){T.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),bt.setValue(z,"projectionMatrix",R.projectionMatrix),bt.setValue(z,"viewMatrix",R.matrixWorldInverse);const gi=bt.map.cameraPosition;gi!==void 0&&gi.setValue(z,Ie.setFromMatrixPosition(R.matrixWorld)),N.logarithmicDepthBuffer&&bt.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&bt.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),X!==R&&(X=R,pi=!0,ns=!0)}if(Ae.needsLights&&(Zt.state.sunShadowMap.length>0&&bt.setValue(z,"sunShadowMap",Zt.state.sunShadowMap,ee),Zt.state.directionalShadowMap.length>0&&bt.setValue(z,"directionalShadowMap",Zt.state.directionalShadowMap,ee),Zt.state.spotShadowMap.length>0&&bt.setValue(z,"spotShadowMap",Zt.state.spotShadowMap,ee),Zt.state.pointShadowMap.length>0&&bt.setValue(z,"pointShadowMap",Zt.state.pointShadowMap,ee)),J.isSkinnedMesh){bt.setOptional(z,J,"bindMatrix"),bt.setOptional(z,J,"bindMatrixInverse");const Mt=J.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),bt.setValue(z,"boneTexture",Mt.boneTexture,ee))}J.isBatchedMesh&&(bt.setOptional(z,J,"batchingTexture"),bt.setValue(z,"batchingTexture",J._matricesTexture,ee),bt.setOptional(z,J,"batchingIdTexture"),bt.setValue(z,"batchingIdTexture",J._indirectTexture,ee),bt.setOptional(z,J,"batchingColorTexture"),J._colorsTexture!==null&&bt.setValue(z,"batchingColorTexture",J._colorsTexture,ee));const mi=$.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&V.update(J,$,gn),(pi||Ae.receiveShadow!==J.receiveShadow)&&(Ae.receiveShadow=J.receiveShadow,bt.setValue(z,"receiveShadow",J.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&G.environment!==null&&(Rt.envMapIntensity.value=G.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=m_()),pi){if(bt.setValue(z,"toneMappingExposure",A.toneMappingExposure),Ae.needsLights&&ap(Rt,ns),Ee&&Y.fog===!0&&Be.refreshFogUniforms(Rt,Ee),Be.refreshMaterialUniforms(Rt,Y,j,H,_.state.transmissionRenderTarget[R.id]),Ae.needsLights&&Ae.lightProbeGrid){const Mt=Ae.lightProbeGrid;Rt.probesSH.value=Mt.texture,Rt.probesMin.value.copy(Mt.boundingBox.min),Rt.probesMax.value.copy(Mt.boundingBox.max),Rt.probesResolution.value.copy(Mt.resolution)}_a.upload(z,ql(Ae),Rt,ee)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(_a.upload(z,ql(Ae),Rt,ee),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&bt.setValue(z,"center",J.center),bt.setValue(z,"modelViewMatrix",J.modelViewMatrix),bt.setValue(z,"normalMatrix",J.normalMatrix),bt.setValue(z,"modelMatrix",J.matrixWorld),Y.uniformsGroups!==void 0){const Mt=Y.uniformsGroups;for(let gi=0,is=Mt.length;gi<is;gi++){const Kl=Mt[gi];le.update(Kl,gn),le.bind(Kl,gn)}}return gn}function ap(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.sunLights.needsUpdate=G,R.sunLightShadows.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function op(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(R,G,$){const Y=K.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),K.get(R.texture).__webglTexture=G,K.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){const $=K.get(R);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,$=0){q=R,k=G,B=$;let Y=null,J=!1,Ee=!1;if(R){const Se=K.get(R);if(Se.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(z.FRAMEBUFFER,Se.__webglFramebuffer),U.copy(R.viewport),Z.copy(R.scissor),ie=R.scissorTest,T.viewport(U),T.scissor(Z),T.setScissorTest(ie),O=-1;return}else if(Se.__webglFramebuffer===void 0)ee.setupRenderTarget(R);else if(Se.__hasExternalTextures)ee.rebindTextures(R,K.get(R.texture).__webglTexture,K.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const it=R.depthTexture;if(Se.__boundDepthTexture!==it){if(it!==null&&K.has(it)&&(R.width!==it.image.width||R.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(R)}}const Ne=R.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Ee=!0);const ze=K.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ze[G])?Y=ze[G][$]:Y=ze[G],J=!0):R.samples>0&&ee.useMultisampledRTT(R)===!1?Y=K.get(R).__webglMultisampledFramebuffer:Array.isArray(ze)?Y=ze[$]:Y=ze,U.copy(R.viewport),Z.copy(R.scissor),ie=R.scissorTest}else U.copy(ce).multiplyScalar(j).floor(),Z.copy(ye).multiplyScalar(j).floor(),ie=Ce;if($!==0&&(Y=I),T.bindFramebuffer(z.FRAMEBUFFER,Y)&&T.drawBuffers(R,Y),T.viewport(U),T.scissor(Z),T.setScissorTest(ie),J){const Se=K.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+G,Se.__webglTexture,$)}else if(Ee){const Se=G;for(let Ne=0;Ne<R.textures.length;Ne++){const ze=K.get(R.textures[Ne]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ne,ze.__webglTexture,$,Se)}}else if(R!==null&&$!==0){const Se=K.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Se.__webglTexture,$)}O=-1};function jl(R){const G=K.get(R);return(G.__readFormat!==R.format||G.__readType!==R.type)&&(G.__readFormat=R.format,G.__readType=R.type,G.__formatReadable=N.textureFormatReadable(R.format),G.__typeReadable=N.textureTypeReadable(R.type)),G}this.readRenderTargetPixels=function(R,G,$,Y,J,Ee,Re,Se=0){if(!(R&&R.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=K.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(Ne=Ne[Re]),Ne){T.bindFramebuffer(z.FRAMEBUFFER,Ne);try{const ze=R.textures[Se],it=ze.format,at=ze.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Se);const Ue=jl(ze);if(Ue.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ue.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-Y&&$>=0&&$<=R.height-J&&z.readPixels(G,$,Y,J,_e.convert(it),_e.convert(at),Ee)}finally{const ze=q!==null?K.get(q).__webglFramebuffer:null;T.bindFramebuffer(z.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(R,G,$,Y,J,Ee,Re,Se=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=K.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(Ne=Ne[Re]),Ne)if(G>=0&&G<=R.width-Y&&$>=0&&$<=R.height-J){T.bindFramebuffer(z.FRAMEBUFFER,Ne);const ze=R.textures[Se],it=ze.format,at=ze.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Se);const Ue=jl(ze);if(Ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ft=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ft),z.bufferData(z.PIXEL_PACK_BUFFER,Ee.byteLength,z.STREAM_READ),z.readPixels(G,$,Y,J,_e.convert(it),_e.convert(at),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const Pt=q!==null?K.get(q).__webglFramebuffer:null;T.bindFramebuffer(z.FRAMEBUFFER,Pt);const St=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Gp(z,St,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ft),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ee),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ft),z.deleteSync(St),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,$=0){const Y=Math.pow(2,-$),J=Math.floor(R.image.width*Y),Ee=Math.floor(R.image.height*Y),Re=G!==null?G.x:0,Se=G!==null?G.y:0;ee.setTexture2D(R,0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Re,Se,J,Ee),T.unbindTexture()},this.copyTextureToTexture=function(R,G,$=null,Y=null,J=0,Ee=0){let Re,Se,Ne,ze,it,at,Ue,ft,Pt;const St=R.isCompressedTexture?R.mipmaps[Ee]:R.image;if($!==null)Re=$.max.x-$.min.x,Se=$.max.y-$.min.y,Ne=$.isBox3?$.max.z-$.min.z:1,ze=$.min.x,it=$.min.y,at=$.isBox3?$.min.z:0;else{const Rt=Math.pow(2,-J);Re=Math.floor(St.width*Rt),Se=Math.floor(St.height*Rt),R.isDataArrayTexture?Ne=St.depth:R.isData3DTexture?Ne=Math.floor(St.depth*Rt):Ne=1,ze=0,it=0,at=0}Y!==null?(Ue=Y.x,ft=Y.y,Pt=Y.z):(Ue=0,ft=0,Pt=0);const _t=_e.convert(G.format),Vt=_e.convert(G.type);let Ae;G.isData3DTexture?(ee.setTexture3D(G,0),Ae=z.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ee.setTexture2DArray(G,0),Ae=z.TEXTURE_2D_ARRAY):(ee.setTexture2D(G,0),Ae=z.TEXTURE_2D),T.activeTexture(z.TEXTURE0),T.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,G.flipY),T.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),T.pixelStorei(z.UNPACK_ALIGNMENT,G.unpackAlignment);const Zt=T.getParameter(z.UNPACK_ROW_LENGTH),ut=T.getParameter(z.UNPACK_IMAGE_HEIGHT),gn=T.getParameter(z.UNPACK_SKIP_PIXELS),Un=T.getParameter(z.UNPACK_SKIP_ROWS),pi=T.getParameter(z.UNPACK_SKIP_IMAGES);T.pixelStorei(z.UNPACK_ROW_LENGTH,St.width),T.pixelStorei(z.UNPACK_IMAGE_HEIGHT,St.height),T.pixelStorei(z.UNPACK_SKIP_PIXELS,ze),T.pixelStorei(z.UNPACK_SKIP_ROWS,it),T.pixelStorei(z.UNPACK_SKIP_IMAGES,at);const ns=R.isDataArrayTexture||R.isData3DTexture,bt=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){const Rt=K.get(R),mi=K.get(G),Mt=K.get(Rt.__renderTarget),gi=K.get(mi.__renderTarget);T.bindFramebuffer(z.READ_FRAMEBUFFER,Mt.__webglFramebuffer),T.bindFramebuffer(z.DRAW_FRAMEBUFFER,gi.__webglFramebuffer);for(let is=0;is<Ne;is++)ns&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,K.get(R).__webglTexture,J,at+is),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,K.get(G).__webglTexture,Ee,Pt+is)),z.blitFramebuffer(ze,it,Re,Se,Ue,ft,Re,Se,z.DEPTH_BUFFER_BIT,z.NEAREST);T.bindFramebuffer(z.READ_FRAMEBUFFER,null),T.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(J!==0||R.isRenderTargetTexture||K.has(R)){const Rt=K.get(R),mi=K.get(G);T.bindFramebuffer(z.READ_FRAMEBUFFER,D),T.bindFramebuffer(z.DRAW_FRAMEBUFFER,L);for(let Mt=0;Mt<Ne;Mt++)ns?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Rt.__webglTexture,J,at+Mt):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Rt.__webglTexture,J),bt?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,mi.__webglTexture,Ee,Pt+Mt):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,mi.__webglTexture,Ee),J!==0?z.blitFramebuffer(ze,it,Re,Se,Ue,ft,Re,Se,z.COLOR_BUFFER_BIT,z.NEAREST):bt?z.copyTexSubImage3D(Ae,Ee,Ue,ft,Pt+Mt,ze,it,Re,Se):z.copyTexSubImage2D(Ae,Ee,Ue,ft,ze,it,Re,Se);T.bindFramebuffer(z.READ_FRAMEBUFFER,null),T.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else bt?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(Ae,Ee,Ue,ft,Pt,Re,Se,Ne,_t,Vt,St.data):G.isCompressedArrayTexture?z.compressedTexSubImage3D(Ae,Ee,Ue,ft,Pt,Re,Se,Ne,_t,St.data):z.texSubImage3D(Ae,Ee,Ue,ft,Pt,Re,Se,Ne,_t,Vt,St):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ee,Ue,ft,Re,Se,_t,Vt,St.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ee,Ue,ft,St.width,St.height,_t,St.data):z.texSubImage2D(z.TEXTURE_2D,Ee,Ue,ft,Re,Se,_t,Vt,St);T.pixelStorei(z.UNPACK_ROW_LENGTH,Zt),T.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ut),T.pixelStorei(z.UNPACK_SKIP_PIXELS,gn),T.pixelStorei(z.UNPACK_SKIP_ROWS,Un),T.pixelStorei(z.UNPACK_SKIP_IMAGES,pi),Ee===0&&G.generateMipmaps&&z.generateMipmap(Ae),T.unbindTexture()},this.initRenderTarget=function(R){K.get(R).__webglFramebuffer===void 0&&ee.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ee.setTextureCube(R,0):R.isData3DTexture?ee.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ee.setTexture2DArray(R,0):ee.setTexture2D(R,0),T.unbindTexture()},this.resetState=function(){k=0,B=0,q=null,T.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}function Ki(i,e){let t=Math.imul(i,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),(t^t>>>16)/2147483648}function zt(i,e,t,n=t){i*=t,e*=n;const s=Math.floor(i),r=Math.floor(e);i-=s,e-=r,i*=i*(3-2*i),e*=e*(3-2*e);const a=s&t-1,o=s+1&t-1,c=r&n-1,l=r+1&n-1;return(1-e)*((1-i)*Ki(a,c)+i*Ki(o,c))+e*((1-i)*Ki(a,l)+i*Ki(o,l))}function v_(i,e,t){const n=Math.floor(e*8),s=t?Ki(17,n):0;i+=s,e+=s+.021*zt(i,e,4,8)+.005*zt(i,e,8,32);const a=(1+Math.sin(2*Math.PI*(e*38+1.2*zt(i,e,4,16))))*.5;let o=.08*zt(i,e,4,8)+.095*zt(i,e,8,64)+.075*zt(i,e,16,128)-.11*a*a*a*a*a;if(t){const c=i*2-Math.floor(i*2);o+=.115*Ki(n,Math.floor(i*2)&1)-.28*Math.max(0,1-Math.min(c,1-c)*230)}return o}function b_(i,e){const t=zt(i,e,4)*.32+zt(i,e,16)*.075+zt(i,e,64)*.026,n=Math.abs(Math.sin(Math.PI*(i-2*e+t)));return .055*zt(i,e,8)-.17*Math.exp(-n*7)-.31*Math.exp(-n*38)}function of(i){const e=i==="wood"||i==="oak",t=i==="brushed"?64:256,n=256,s=new Uint8Array(t*n*4),r=new Uint8Array(s.length);let a=0;for(let c=0;c<n;c++)for(let l=0;l<t;l++){const u=l/t,h=c/n,d=Ki(l+13,c);let f;if(e)f=v_(u,h,i==="oak")+d*.033;else if(i==="marble")f=b_(u,h)+d*.024;else if(i==="quartz")f=zt(u,h,32)*.043+d*.082-(d<-.93?.22:0);else if(i==="brushed")f=.105*zt(u,h,4,128)+.03*d;else if(i==="weave"){const v=Math.cos(l*Math.PI/2),p=Math.cos(c*Math.PI/2);f=.1*(v+p)+d*.22+.078*zt(u,h,32)+.049*zt(u,h,8)}else{const v=zt(u,h,4)+.6*zt(u,h,16)+.45*zt(u,h,64);f=i==="stone"?.075*v+.115*d:.024*v+.045*d}const g=Math.min(255,Math.round(188*(1+f)));a+=g;const b=(c*t+l)*4;s[b]=s[b+1]=s[b+2]=g,s[b+3]=255}const o=(c,l)=>s[((l&n-1)*t+(c&t-1))*4];for(let c=0;c<n;c++)for(let l=0;l<t;l++){const u=(c*t+l)*4;r[u]=128+(o(l-1,c)-o(l+1,c))*.5,r[u+1]=128+(o(l,c-1)-o(l,c+1))*.5,r[u+2]=r[u+3]=255}return{albedo:s,normals:r,width:t,height:n,sum:a}}typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&(self.onmessage=({data:i})=>{for(const e of i){const t=of(e);self.postMessage({pattern:e,pixels:t},[t.albedo.buffer,t.normals.buffer])}self.close()});const x_=/\b(wood|veneer|walnut|ash|oak|maple|joinery|panelling|cabinetry|cabinets?|trim|quartz|marble|granite|stone|counters?|desktop|brass|steel|alumini?um|metal|bronze|iron|lacquer|enamel|porcelain|vanity|door)\b/i,__=/floor|wall|rug|fabric|linen(?! trim)|leather|upholstery|bedding|glass|mirror|tile|deck|towel|curtain/i,vh=new WeakSet;function y_(i){var v;const{position:e,normal:t}=i.attributes,n=e.count,s=(1<<Math.ceil(Math.log2(n*2)))-1,r=new Int16Array(s+1).fill(-1),a=new Int16Array(n),o=(p,S)=>e.getX(p)===e.getX(S)&&e.getY(p)===e.getY(S)&&e.getZ(p)===e.getZ(S);let c=n*8;for(let p=0;p<n;p++){const S=Math.imul(e.getX(p)*1e5,73856093)^Math.imul(e.getY(p)*1e5,19349663)^Math.imul(e.getZ(p)*1e5,83492791);let y=(S^S>>>16)&s;for(;r[y]>=0&&!o(p,r[y]);){if(--c===0)return;y=y+1&s}a[p]=r[y],r[y]=p}const l=new F,u=new F,h=new F,d=new F;let f,g=n%24===0&&((v=i.index)==null?void 0:v.count)===n*3/2?new Int16Array(3*n):null;for(const p of r){if(p<0)continue;const S=a[p],y=S<0?-1:a[S];if(S<0||y>=0&&a[y]>=0){g=null;continue}if(l.fromBufferAttribute(t,p),u.fromBufferAttribute(t,S),d.addVectors(l,u),y>=0&&d.add(h.fromBufferAttribute(t,y)),g&&y>=0&&xs(l)&&xs(u)&&xs(h)&&M_(d)){for(let _=p;_>=0;_=a[_])g[3*_]=Math.round(d.x-t.getX(_)),g[3*_+1]=Math.round(d.y-t.getY(_)),g[3*_+2]=Math.round(d.z-t.getZ(_));continue}g=null;const m=y<0?l.dot(u):Math.min(l.dot(u),u.dot(h),l.dot(h));if(m<.6||m>.99999)continue;const x=xs(l)?l:xs(u)?u:y>=0&&xs(h)?h:d.normalize();f??(f=new Bt(new Int8Array(3*n),3,!0));for(let _=p;_>=0;_=a[_])f.setXYZ(_,x.x-t.getX(_),x.y-t.getY(_),x.z-t.getZ(_))}const b=g&&S_(i.index,e,g);f&&i.setAttribute("studioBend",f),b&&i.setAttribute("studioCorner",b)}function xs(i){return Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(i.z))>.99999}function M_(i){return Math.min(Math.abs(i.x),Math.abs(i.y),Math.abs(i.z))>.99}function S_(i,e,t){for(let n=0;n<i.count;n+=3){const s=i.getX(n),r=i.getX(n+1),a=i.getX(n+2);for(let o=0;o<3;o++){const c=e.getComponent(s,o),l=e.getComponent(r,o),u=e.getComponent(a,o),h=Math.round((Math.max(c,l,u)-Math.min(c,l,u))*5e3);if(h>32767||h&&h<30)return;for(let d=n;d<n+3;d++){const f=i.getX(d)*3+o,g=Math.sign(t[f]),b=e.getComponent(i.getX(d),o),v=g>0?Math.max(c,l,u):Math.min(c,l,u);if(!!g!=!!h||g&&Math.abs(b-v)>1e-5||Math.abs(t[f])>1&&Math.abs(t[f])!==h)return;t[f]=g*h}}}return new Bt(t,3)}function cf(i){const e=i.userData.sourceMaterial??i.name;return!i.transparent&&!i.flatShading&&!i.emissive.getHex()&&x_.test(e)&&!__.test(e)}function w_(i){const{geometry:e,material:t}=i,{position:n,normal:s}=e.attributes;vh.has(e)||!s||!n||n.count>16e3||n.count<6||i.isSkinnedMesh||!cf(t)||(y_(e),vh.add(e))}function E_(i,e){var n;const t=(n=e==null?void 0:e.geometry)==null?void 0:n.attributes;if(!(!(t!=null&&t.studioBend)&&!(t!=null&&t.studioCorner)||!cf(i)))return t.studioBend?(i.defines.STUDIO_BEND="",s=>{s.vertexShader=`attribute vec3 studioBend;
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
    `)})}const T_=[{match:/\b(plaster|drywall|stucco|clapboard|ceiling|paint|linen trim)\b/i,pattern:"plaster",width:1.84,height:1.84,relief:.28},{match:/\bbrushed\b.*\b(brass|steel|stainless|alumini?um|metal|bronze)\b/i,pattern:"brushed",width:.125,height:.125,relief:.32,anisotropy:.52,roughness:.32},{match:/\b(quartz|marble|granite)\b/i,pattern:"stone",width:1.1,height:1.1,relief:.13,roughness:.34},{match:/\bleather\b/i,pattern:"stone",width:.29,height:.29,relief:.55,roughness:.51},{match:/\b(stone|limestone|walk|concrete|sandstone|asphalt)\b/i,pattern:"stone",width:1.9,height:1.9,relief:.55},{match:/\b(rug|carpet)\b/i,pattern:"weave",width:.57,height:.57,relief:.53,sheen:.055,matte:.92},{match:/\b(woven|linen|cotton|quilt|wool|fabric|canvas|flax|oat|straw|upholstery|velvet|textile)\b/i,pattern:"weave",width:.29,height:.29,relief:.39,sheen:.16,matte:.78},{match:/\b(decking|planks?|floorboards?|hardwood|natural ash|floor oak|oak floor)\b/i,pattern:"oak",width:3.8,height:1.448,relief:.32,anisotropy:.24,roughness:.49},{match:/\b(wood|timber|veneer|walnut|ash|oak|maple|joinery|panelling|stair rail)\b/i,pattern:"wood",width:2.14,height:.71,relief:.35,anisotropy:.28,roughness:.48}],An=new Map;function bh(i,e,t){const n=new Ii(i,e,t);return n.userData.studioTile=!0,n.generateMipmaps=!0,n.minFilter=Tp,n.magFilter=Tt,n.wrapS=n.wrapT=yn,n.anisotropy=4,n.needsUpdate=!0,n}function wl(i,{albedo:e,normals:t,width:n,height:s,sum:r}=of(i)){const a=bh(e,n,s);return a.userData.studioMean=r/(n*s*255),{map:a,normalMap:bh(t,n,s)}}function A_(){var e;const i=(e=document.getElementById("tileSource"))==null?void 0:e.href;if(!(!i||typeof Worker>"u"))try{const t=new Worker(i,{type:"module"});t.onmessage=({data:{pattern:n,pixels:s}})=>{An.has(n)||An.set(n,wl(n,s))},t.onerror=()=>t.terminate(),t.postMessage(["wood","oak","plaster","stone","weave","brushed"])}catch{}}const xh=new WeakMap,_h=new F(1,0,0),yh=new F(0,1,0),Mh=new F(0,0,1);function lf(i,{pattern:e,width:t,height:n,anisotropy:s},r="uv"){const{geometry:a}=i,{position:o,normal:c}=a.attributes,l=new Float32Array(o.count*2);i.updateWorldMatrix(!0,!1);let u=i.matrixWorld;if(i.userData.instance){let p=i.parent;for(;p&&!p.userData.itemId;)p=p.parent;p&&(u=p.matrixWorld.clone().invert().multiply(u))}const h=new tt().getNormalMatrix(u),d=s&&new Bt(new Int8Array(o.count*4),4,!0),f=s&&h.clone().transpose(),g=new F,b=new F,v=new F;for(let p=0;p<o.count;p++){g.fromBufferAttribute(o,p).applyMatrix4(u),b.fromBufferAttribute(c,p).applyNormalMatrix(h);const S=Math.abs(b.y)>Math.max(Math.abs(b.x),Math.abs(b.z)),y=Math.abs(b.z)>Math.abs(b.x)?_h:Mh,m=e==="wood"&&!S,x=S?_h:m?yh:y,_=S?Mh:m?y:yh;if(l[p*2]=g.dot(x)/t,l[p*2+1]=g.dot(_)/n,d){v.crossVectors(_,b);const w=v.dot(x)<0?-1:1;v.applyMatrix3(f).normalize().multiplyScalar(w),d.setXYZW(p,v.x,v.y,v.z,w)}}a.setAttribute(r,new Bt(l,2)),d&&a.setAttribute("tangent",d)}function Sh(i,e){const t=new Ln;return Os.prototype.copy.call(t,i),t.defines.PHYSICAL="",e.sheen&&(t.sheen=e.sheen,t.sheenColor.set(16777215),t.sheenRoughness=.78),e.anisotropy&&(t.anisotropy=e.anisotropy,t.anisotropyRotation=Math.PI/2),t}const El={matte:.89,eggshell:.64,satin:.43,gloss:.22},Bs={oak:{color:"#D4AE7B",pattern:"oak",width:3.8,height:1.45,relief:.33,roughness:.51},walnut:{color:"#855637",pattern:"wood",width:2.25,height:.8,relief:.37,roughness:.4},marble:{color:"#ECE9E3",pattern:"marble",width:1.6,height:1.6,relief:.045,roughness:.23},quartz:{color:"#C9C3B9",pattern:"quartz",width:.56,height:.56,relief:.12,roughness:.35}};function uf(i){if(!An.has(i+":preset")){const{pattern:e,width:t,height:n}=Bs[i];An.has(e)||An.set(e,wl(e));const s=An.get(e),r={map:s.map.clone(),normalMap:s.normalMap.clone()};for(const a of Object.values(r))a.channel=3,a.repeat.set(1/t,1/n);An.set(i+":preset",r)}return An.get(i+":preset")}const ya=new WeakMap;function hf(i){const e=ya.get(i);return e?e.base.map:i.map}function R_(i,e){const t=i.material,n=ya.get(t);if((n==null?void 0:n.finish.material)===(e==null?void 0:e.material)&&(n==null?void 0:n.finish.sheen)===(e==null?void 0:e.sheen))return!1;const s=(n==null?void 0:n.base)??{map:t.map,normalMap:t.normalMap,normalScale:t.normalScale,roughnessMap:t.roughnessMap,roughness:t.roughness,metalnessMap:t.metalnessMap,metalness:t.metalness,...t.isMeshPhysicalMaterial&&{sheen:t.sheen,clearcoat:t.clearcoat,anisotropy:t.anisotropy,ior:t.ior,specularIntensity:t.specularIntensity,specularColor:t.specularColor}};if(n&&Object.assign(t,s),e!=null&&e.material){!i.geometry.attributes.uv3&&i.geometry.attributes.normal&&lf(i,{pattern:"wood",width:1,height:1},"uv3");const{relief:r,roughness:a}=Bs[e.material],{map:o,normalMap:c}=uf(e.material);Object.assign(t,{map:o,normalMap:c,normalScale:new Ge(r,r),roughnessMap:o,roughness:a/o.userData.studioMean,metalnessMap:null,metalness:0}),t.isMeshPhysicalMaterial&&(t.sheen=t.clearcoat=t.anisotropy=0,t.ior=1.5,t.specularIntensity=1,t.specularColor=s.specularColor.clone().set(16777215))}return e!=null&&e.sheen&&(t.roughness=El[e.sheen],t.roughnessMap=null),e!=null&&e.material||e!=null&&e.sheen?ya.set(t,{base:s,finish:e}):ya.delete(t),t.mean=void 0,t.needsUpdate=!0,!0}function C_(i){const{geometry:e,material:t}=i;if(!t.isMeshStandardMaterial||t.transparent||t.emissive.getHex()||!e.attributes.normal)return;const n=t.userData.sourceMaterial??t.name;t.isMeshPhysicalMaterial||P_(i,n),w_(i)}function P_(i,e){var u;const{geometry:t,material:n}=i,s=T_.find(({match:h})=>h.test(e));if(!s||n.metalness>.4&&s.pattern!=="brushed")return;if(t.attributes.uv&&xh.get(t)!==s){s.sheen&&n.map&&!n.roughnessMap&&(i.material=Sh(n,s));return}if(Object.values(n).some(h=>h==null?void 0:h.isTexture))return;t.attributes.uv||(lf(i,s),xh.set(t,s));const{pattern:r,relief:a}=s;An.has(r)||An.set(r,wl(r));const{map:o,normalMap:c}=An.get(r),l=s.sheen||s.anisotropy?Sh(n,s):n.clone();if(l.map=o,l.normalMap=c,l.normalScale.setScalar(a),l.color.multiplyScalar(1/o.userData.studioMean),r==="plaster"){const h=(u=e.toLowerCase().match(/\b(matte|eggshell|satin|gloss)\b/))==null?void 0:u[0];h&&(l.roughness=El[h])}else s.matte?l.roughness=Math.max(l.roughness,s.matte):s.roughness&&(l.roughnessMap=o,l.roughness=Math.min(l.roughness,s.roughness)/o.userData.studioMean);i.material=l}function wh(i,e){if(e===Rp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Cc||e===Ld){let t=i.getIndex();if(t===null){const r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Cc)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function D_(i){const e=new Map,t=new Map,n=i.clone();return df(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function df(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)df(i.children[n],e.children[n],t)}class ff extends qs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new F_(t)}),this.register(function(t){return new k_(t)}),this.register(function(t){return new X_(t)}),this.register(function(t){return new j_(t)}),this.register(function(t){return new K_(t)}),this.register(function(t){return new B_(t)}),this.register(function(t){return new z_(t)}),this.register(function(t){return new G_(t)}),this.register(function(t){return new V_(t)}),this.register(function(t){return new U_(t)}),this.register(function(t){return new H_(t)}),this.register(function(t){return new O_(t)}),this.register(function(t){return new q_(t)}),this.register(function(t){return new W_(t)}),this.register(function(t){return new I_(t)}),this.register(function(t){return new Eh(t,rt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Eh(t,rt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Y_(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=gr.extractUrlBase(e);a=gr.resolveURL(l,this.path)}else a=gr.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new gl(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===pf){try{a[rt.KHR_BINARY_GLTF]=new J_(e)}catch(h){s&&s(h);return}r=JSON.parse(a[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new ly(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case rt.KHR_MATERIALS_UNLIT:a[h]=new N_;break;case rt.KHR_DRACO_MESH_COMPRESSION:a[h]=new Z_(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:a[h]=new $_;break;case rt.KHR_MESH_QUANTIZATION:a[h]=new Q_;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function L_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ct(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class I_{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new De(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],mn);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new _l(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new xl(u),l.distance=h;break;case"spot":l=new ig(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),On(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class N_{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ci}extendParams(e,t,n){const s=[];e.color=new De(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],mn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,It))}return Promise.all(s)}}class U_{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class F_{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ge(r,r)}return Promise.all(s)}}class k_{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class O_{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class B_{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],mn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,It)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class z_{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class G_{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(r[0],r[1],r[2],mn),Promise.all(s)}}class V_{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class H_{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(r[0],r[1],r[2],mn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,It)),Promise.all(s)}}class W_{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class q_{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){const n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class X_{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class j_{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class K_{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class Eh{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}}class Y_{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==bn.TRIANGLES&&l.mode!==bn.TRIANGLE_STRIP&&l.mode!==bn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(const g of h){const b=new Ke,v=new F,p=new Kn,S=new F(1,1,1),y=new fl(g.geometry,g.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&v.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&S.fromBufferAttribute(c.SCALE,x),y.setMatrixAt(x,b.compose(v,p,S));let m=null;for(const x in c)if(x==="_COLOR_0"){const _=c[x];y.instanceColor=new Er(_.array,_.itemSize,_.normalized)}else if(x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"){if(m===null){const w=y.geometry;m=new tn,m.name=w.name;for(const M in w.attributes)m.setAttribute(M,w.attributes[M]);for(const M in w.morphAttributes)m.morphAttributes[M]=w.morphAttributes[M];w.index!==null&&m.setIndex(w.index),m.morphTargetsRelative=w.morphTargetsRelative;for(const M of w.groups)m.addGroup(M.start,M.count,M.materialIndex);w.boundingBox!==null&&(m.boundingBox=w.boundingBox.clone()),w.boundingSphere!==null&&(m.boundingSphere=w.boundingSphere.clone()),m.drawRange.start=w.drawRange.start,m.drawRange.count=w.drawRange.count,m.userData=Object.assign({},w.userData),y.geometry=m}const _=c[x];m.setAttribute(x,new Er(_.array,_.itemSize,_.normalized))}Et.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const pf="glTF",sr=12,Th={JSON:1313821514,BIN:5130562};class J_{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,sr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==pf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-sr,r=new DataView(e,sr);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===Th.JSON){const l=new Uint8Array(e,sr+a,o);this.content=n.decode(l)}else if(c===Th.BIN){const l=sr+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Z_{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const u in a){const h=Fc[u]||u.toLowerCase();o[h]=a[u]}for(const u in e.attributes){const h=Fc[u]||u.toLowerCase();if(a[u]!==void 0){const d=n.accessors[e.attributes[u]],f=Ps[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(const g in f.attributes){const b=f.attributes[g],v=c[g];v!==void 0&&(b.normalized=v)}h(f)},o,l,mn,d)})})}}class $_{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class Q_{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}}class mf extends Vs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*l,b=g-l,v=-2*f+3*d,p=f-d,S=1-v,y=p-d+h;for(let m=0;m!==o;m++){const x=a[b+m+o],_=a[b+m+c]*u,w=a[g+m+o],M=a[g+m]*u;r[m]=S*x+y*_+v*w+p*M}return r}}const ey=new Kn;class ty extends mf{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return ey.fromArray(r).normalize().toArray(r),r}}const bn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ps={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ah={9728:wt,9729:Tt,9984:Ed,9985:pa,9986:cr,9987:Hn},Rh={33071:Vn,33648:Ea,10497:yn},Po={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Fc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Mi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ny={CUBICSPLINE:void 0,LINEAR:yr,STEP:_r},Do={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function iy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Os({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Di})),i.DefaultMaterial}function Gi(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function On(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function sy(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];if(n){const d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(s){const d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(r){const d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function ry(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ay(i){let e;const t=i.extensions&&i.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Lo(t.attributes):e=i.indices+":"+Lo(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Lo(i.targets[n]);return e}function Lo(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function kc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function oy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const cy=new Ke;class ly{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new L_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Jd(this.options.manager):this.textureLoader=new ag(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new gl(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Gi(r,o,s),On(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(gr.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Po[s.type],o=Ps[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Bt(l,a,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=Po[s.type],l=Ps[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let b,v;if(f&&f!==h){const p=Math.floor(d/f),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let y=t.cache.get(S);y||(b=new l(o,p*f,s.count*f/u),y=new _m(b,f/u),t.cache.add(S,y)),v=new hl(y,c,d%f/u,g)}else o===null?b=new l(s.count*c):b=new l(o,d,s.count*c),v=new Bt(b,c,g);if(s.sparse!==void 0){const p=Po.SCALAR,S=Ps[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,m=s.sparse.values.byteOffset||0,x=new S(a[1],y,s.sparse.count*p),_=new l(a[2],m,s.sparse.count*c);o!==null&&(v=new Bt(v.array.slice(),v.itemSize,v.normalized)),v.normalized=!1;for(let w=0,M=x.length;w<M;w++){const E=x[w];if(v.setX(E,_[w*c]),c>=2&&v.setY(E,_[w*c+1]),c>=3&&v.setZ(E,_[w*c+2]),c>=4&&v.setW(E,_[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}v.normalized=g}return v})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return u.magFilter=Ah[d.magFilter]||Tt,u.minFilter=Ah[d.minFilter]||Hn,u.wrapS=Rh[d.wrapS]||yn,u.wrapT=Rh[d.wrapT]||yn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==wt&&u.minFilter!==Tt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const a=s.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;const d=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(b){const v=new Nt(b);v.needsUpdate=!0,d(v)}),t.load(gr.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),On(h,a),h.userData.mimeType=a.mimeType||oy(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Vd,_n.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Gd,_n.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Os}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[rt.KHR_MATERIALS_UNLIT]){const h=s[rt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new De(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],mn),o.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,It)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=sn);const u=r.alphaMode||Do.OPAQUE;if(u===Do.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Do.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ci&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ge(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Ci&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ci){const h=r.emissiveFactor;o.emissive=new De().setRGB(h[0],h[1],h[2],mn)}return r.emissiveTexture!==void 0&&a!==Ci&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,It)),Promise.all(l).then(function(){const h=new a(o);return r.name&&(h.name=r.name),On(h,r),t.associations.set(h,{materials:e}),r.extensions&&Gi(s,h,r),h})}createUniqueName(e){const t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Ch(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],u=ay(l),h=s[u];if(h)a.push(h.promise);else{let d;l.extensions&&l.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Ch(new tn,l,t),l.mode===bn.TRIANGLE_STRIP?d=d.then(f=>wh(f,Ld)):l.mode===bn.TRIANGLE_FAN&&(d=d.then(f=>wh(f,Cc))),s[u]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const u=a[c].material===void 0?iy(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,g=u.length;f<g;f++){const b=u[f],v=a[f];let p;const S=l[f];if(v.mode===bn.TRIANGLES||v.mode===bn.TRIANGLE_STRIP||v.mode===bn.TRIANGLE_FAN||v.mode===void 0){const y=r.isSkinnedMesh===!0,m=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");y&&m===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=y&&m?new Tm(b,S):new xt(b,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(v.mode===bn.LINES)p=new Pm(b,S);else if(v.mode===bn.LINE_STRIP)p=new pl(b,S);else if(v.mode===bn.LINE_LOOP)p=new Dm(b,S);else if(v.mode===bn.POINTS)p=new Lm(b,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+v.mode);Object.keys(p.geometry.morphAttributes).length>0&&ry(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),On(p,r),v.extensions&&Gi(s,p,v),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Gi(s,h[0],r),h[0];const d=new xn;r.extensions&&Gi(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new jt(vt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new fi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),On(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){const h=a[l];if(h){o.push(h);const d=new Ke;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new dl(o,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){const f=s.channels[h],g=s.samplers[f.sampler],b=f.target,v=b.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,S=s.parameters!==void 0?s.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",v)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",S)),l.push(g),u.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const d=h[0],f=h[1],g=h[2],b=h[3],v=h[4],p=[];for(let y=0,m=d.length;y<m;y++){const x=d[y],_=f[y],w=g[y],M=b[y],E=v[y];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const A=n._createAnimationTracks(x,_,w,M,E);if(A)for(let P=0;P<A.length;P++)p.push(A[P])}const S=new Jm(r,void 0,p);return On(S,s),S})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,cy)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){const f=u.userData.pivot,g=h[0];u.pivot=new F().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new zd:l.length>1?u=new xn:l.length===1?u=l[0]:u=new Et,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),On(u,r),r.extensions&&Gi(n,u,r),r.matrix!==void 0){const h=new Ke;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new xn;n.name&&(r.name=s.createUniqueName(n.name)),On(r,n),n.extensions&&Gi(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++){const d=c[u];d.parent!==null?r.add(D_(d)):r.add(d)}const l=u=>{const h=new Map;for(const[d,f]of s.associations)(d instanceof _n||d instanceof Nt)&&h.set(d,f);return u.traverse(d=>{const f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Mi[r.path]===Mi.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(Mi[r.path]){case Mi.weights:u=Tr;break;case Mi.rotation:u=Ar;break;case Mi.translation:case Mi.scale:u=La;break;default:switch(n.itemSize){case 1:u=Tr;break;case 2:case 3:default:u=La;break}break}const h=s.interpolation!==void 0?ny[s.interpolation]:yr,d=this._getArrayFromAccessor(n);for(let f=0,g=c.length;f<g;f++){const b=new u(c[f]+"."+Mi[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=kc(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Ar?ty:mf;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function uy(i,e,t){const n=e.attributes,s=new Gt;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),o.normalized){const u=kc(Ps[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new F,c=new F;for(let l=0,u=r.length;l<u;l++){const h=r[l];if(h.POSITION!==void 0){const d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const b=kc(Ps[d.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new Dn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Ch(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(const a in n){const o=Fc[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ot.workingColorSpace!==mn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),On(i,e),uy(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?sy(i,e.targets,t):i})}const hy=!1;function Pi(i,e,t){let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){const[a,o]=t[s],[c,l]=t[r],u=(i-a)*(l-o)-(e-o)*(c-a);if(Math.abs(u)<1e-8&&i>=Math.min(a,c)-1e-8&&i<=Math.max(a,c)+1e-8&&e>=Math.min(o,l)-1e-8&&e<=Math.max(o,l)+1e-8)return!0;o>e!=l>e&&i<(c-a)*(e-o)/(l-o)+a&&(n=!n)}return n}function gf(i,e){return e.reduce((t,n)=>!t||Math.abs(n.elevation-i)<Math.abs(t.elevation-i)?n:t,null)}function js(i,e,t,n,s,r,a=0){return{x:i,y:e,z:t,hw:n/2,hd:s/2,top:e+r,c:Math.cos(a),s:Math.sin(a)}}function dy({nav:i,obstacles:e=[]}){const t=i.colliders??[];return[...t,...e].map(({min:n,max:s,name:r,kind:a},o)=>({...js((s[0]+n[0])/2,n[1],(s[2]+n[2])/2,s[0]-n[0],s[2]-n[2],s[1]-n[1]),name:r,kind:a??(o<t.length?"wall":"fixture")}))}function Oc(i,e){const t=i.getWorldPosition(new F),n=new jn().setFromQuaternion(i.getWorldQuaternion(new Kn),"YXZ").y;return js(t.x,t.y,t.z,...e,n)}function Ph(i,e,t){const n=e.x-i.x,s=e.z-i.z,r=Math.abs(i.c*e.c+i.s*e.s),a=Math.abs(i.s*e.c-i.c*e.s);return Math.abs(n*i.c-s*i.s)>=i.hw+e.hw*r+e.hd*a-t||Math.abs(n*i.s+s*i.c)>=i.hd+e.hw*a+e.hd*r-t}function ui(i,e,t=.005){return i.top>e.y+.009&&e.top>i.y+.009&&!Ph(i,e,t)&&!Ph(e,i,t)}function oi(i,e,t){const n=e-i.x,s=t-i.z,r=Math.abs(n*i.c-s*i.s)-i.hw,a=Math.abs(n*i.s+s*i.c)-i.hd;return r>0&&a>0?Math.hypot(r,a):Math.max(r,a)}function zs(i,e,t,n,s=.16){return!i.some(r=>r.top>t+.12&&r.y<t+1.69&&oi(r,e,n)<s)}function fy(i,e,t,n){const s=Math.max(1,Math.ceil(Math.hypot(e,t)/.045)),r=[...i];for(let a=0;a<s;a++)for(const o of[0,2]){const c=(o===0?e:t)/s;if(!c)continue;const[l,u,h]=r,d=o===0?l+c:l,f=o===2?h+c:h,g=n.height(d,f,u);Number.isFinite(g)&&(r[o]+=c,r[1]=g)}return r}function py(i){return hy}function Tl(i){let e=1/0,t=-1/0,n=1/0,s=-1/0;for(const r of i.floors)for(const[a,o]of r.polygon??r.rooms.flatMap(c=>c.polygon))e=Math.min(e,a),t=Math.max(t,a),n=Math.min(n,o),s=Math.max(s,o);return{x:(e+t)/2,z:(n+s)/2,width:t-e+.8,depth:s-n+.8,bottom:Math.min(...i.floors.map(r=>r.elevation)),top:Math.max(...i.floors.map(r=>r.ceiling??r.elevation+2.5))}}function Al(i,e){let t;for(const n of i)n.elevation<=e+.06&&(!t||n.elevation>t.elevation)&&(t=n);return t??gf(e,i)}function Bc(i,[e,t,n]){var c,l;const s=gf(t,i.floors),r=s.rooms.findLast(u=>Pi(e,n,u.polygon)),a=py();let o=(r==null?void 0:r.name)??(a?n>-2.32?"Front entry":"Hallway":s.name);return(c=i.stairs)!=null&&c.footprint&&Pi(e,n,i.stairs.footprint)?o="Stairs":(l=i.rearStairs)!=null&&l.footprint&&Pi(e,n,i.rearStairs.footprint)&&!a&&(o="Deck stairs"),{floor:s,name:o}}async function vf(i){const e=new Uint8Array(i);if(e[0]!==31||e[1]!==139)return i;const t=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(t).arrayBuffer()}const zc={projectId:"home",revision:"legacy"},bf=/^[a-z0-9][a-z0-9-]{0,63}$/,my=/^(?:legacy|[0-9]{3,12})$/,ts=({projectId:i,revision:e})=>typeof i=="string"&&typeof e=="string"&&bf.test(i)&&(e==="legacy"?i===zc.projectId:my.test(e)&&Number(e)>0),hi=(i,e)=>i.projectId===e.projectId&&i.revision===e.revision,Ha=({projectId:i,revision:e})=>{if(!ts({projectId:i,revision:e}))throw Error("Invalid model reference");return"/projects/"+i+"/"+e+"/"},xf=i=>/^detail-[0-9a-f]{64}\.bin$/.test(i),gy=/^group-[0-9a-f]{64}\.glb$/,vy=/^tex-[0-9a-f]{64}\.(?:png|jpg|webp)$/,_f=i=>typeof i=="string"&&/^[-\w]{1,80}$/.test(i);function by(i){if(!Array.isArray(i)||!i.length)return!1;const e=new Set,t=new Set;for(const n of i){if(!n||typeof n.file!="string"||!gy.test(n.file)||t.has(n.file)||!Number.isSafeInteger(n.bytes)||n.bytes<1||!Array.isArray(n.items)||!n.items.length||!Array.isArray(n.textures)||new Set(n.textures).size!==n.textures.length||!n.textures.every(s=>typeof s=="string"&&vy.test(s)))return!1;t.add(n.file);for(const s of n.items){if(!_f(s)||e.has(s))return!1;e.add(s)}}return!0}const Io=i=>typeof i=="string"&&i.trim().length>0,Ia=i=>Number.isFinite(i)&&i>0,fn=(i,e=3)=>Array.isArray(i)&&i.length===e&&i.every(Number.isFinite),ca=i=>Array.isArray(i)&&i.length>=3&&i.every(e=>fn(e,2));function ur(i){if(!Array.isArray(i)||!i.length)return null;const e=new Map;for(const t of i){if(!_f(t==null?void 0:t.id)||e.has(t.id))return null;e.set(t.id,t)}return e}function xy({items:i,groups:e,files:t},n){var o;const s=ur(i);if(!s||i.length>500||!Array.isArray(t))return!1;const r=new Set(n?["fixed.glb.gz"]:["fixed.glb","furniture.glb","thumbnail.webp"]);if(n){if(!e||t.some(u=>typeof u!="string"))return!1;const c=t.find(u=>/^trace-[0-9a-f]{64}\.bin\.gz$/.test(u));c&&r.add(c);const l=t.filter(u=>u.endsWith(".gz")&&xf(u.slice(0,-3)));if(l.length>1)return!1;t.includes("entry.glb.gz")&&(r.add("entry.glb.gz"),l.length&&r.add(l[0]))}const a=new Map;if(e!==void 0){if(!by(e))return!1;for(const c of e){r.add(c.file+(n?".gz":""));for(const l of c.textures)r.add(l);for(const l of c.items)a.set(l,c)}if(a.size!==s.size)return!1}if(t.length!==r.size||!t.every(c=>r.delete(c)))return!1;for(const c of i){const{support:l,size:u,positionGLTF:h,model:d,category:f,wallMounted:g}=c;if(!fn(u)||!u.every(Ia)||!fn(h)||d!==void 0&&typeof d!="string"||f!==void 0&&typeof f!="string"||g!==void 0&&typeof g!="boolean"||e&&!a.has(c.id)||l!==null&&(((o=s.get(l))==null?void 0:o.support)!==null||a.get(l)!==a.get(c.id)))return!1}return!0}function Dh(i){return fn(i==null?void 0:i.min)&&fn(i.max)&&i.min.every((e,t)=>e<=i.max[t])&&(i.name===void 0||typeof i.name=="string")&&(i.kind===void 0||typeof i.kind=="string")}function _y(i){return fn(i==null?void 0:i.a,2)&&fn(i.b,2)&&i.a.some((e,t)=>e!==i.b[t])&&(i.thickness_m===void 0||Ia(i.thickness_m))&&Array.isArray(i.openings)&&i.openings.every(e=>Number.isFinite(e==null?void 0:e.offset)&&e.offset>=0&&Ia(e.width)&&(e.sill===void 0||Number.isFinite(e.sill)))}function yy({nav:i,walls:e,obstacles:t,fixtures:n}){if(!i||!Ia(i.eyeHeight))return!1;const s=ur(i.floors),r=ur(e),a=ur(i.teleports);if(!s||!r||s.size!==r.size||!(a!=null&&a.has(i.defaultTeleport)))return!1;for(const c of s.values()){const l=r.get(c.id);if(!Array.isArray(l==null?void 0:l.walls)||!l.walls.every(_y)||!Io(c.name)||!Number.isFinite(c.elevation)||!ca(c.polygon)||c.ceiling!==void 0&&(!Number.isFinite(c.ceiling)||c.ceiling<=c.elevation)||c.holes!==void 0&&(!Array.isArray(c.holes)||!c.holes.every(ca))||!ur(c.rooms)||!c.rooms.every(u=>Io(u.name)&&ca(u.polygon)))return!1}const o=new Set;for(const c of a.values()){const l=s.get(c.floor);if(!l||!Io(c.name)||!fn(c.position)||!fn(c.lookAt)||c.position.every((u,h)=>u===c.lookAt[h])||Math.abs(c.position[1]-i.eyeHeight-l.elevation)>.15||c.id===i.defaultTeleport&&!l.rooms.some(u=>u.id===c.id))return!1;o.add(c.floor)}for(const c of[i.stairs,i.rearStairs])if(c!==void 0&&(!fn(c==null?void 0:c.mainExit)||!fn(c.lowerEntry)||c.footprint!==void 0&&!ca(c.footprint)))return!1;return o.size===s.size&&(i.colliders===void 0||Array.isArray(i.colliders)&&i.colliders.every(Dh))&&Array.isArray(t)&&t.every(Dh)&&Array.isArray(n)&&n.every(c=>s.has(c==null?void 0:c.floor)&&fn(c.position))}function yf(i,e,t=!1){const n=i;if(!n||!ts(e)||!hi(n,e)||n.schemaVersion!==1)return!1;const s=n.splitFinishes;return s!==void 0&&(!Array.isArray(s)||!s.every(r=>fn(r,2)&&r.every(a=>Number.isSafeInteger(a)&&a>=0))||new Set(s.map(([r])=>r)).size!==s.length)?!1:xy(n,t)&&yy(n)}function Lh(i,e){const t=i.camera;t.updateMatrixWorld();const n=new Gs().setFromProjectionMatrix(new Ke().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),s=i.overhead?i.center:t.position,r=e.focusedRoom,a=new Map,o=new Dn;for(const c of i.placements){const l=Al(i.data.nav.floors,c.y).id===i.floor,u=Math.hypot(c.x-s.x,c.z-s.z);o.center.set(c.x,(c.y+c.top)/2,c.z),o.radius=Math.hypot(c.hw,c.hd,(c.top-c.y)/2);const h=(l||!i.overhead)&&n.intersectsSphere(o),d=l&&r&&e.roomAt(c.x,c.z)===r,g=(l?h&&d?0:h&&u<7?1:d?2:h?3:4:5)*100+u/Math.max(.3,o.radius),b=a.get(c.source);a.set(c.source,{score:Math.min((b==null?void 0:b.score)??1/0,g),nearby:!!(b!=null&&b.nearby)||h||l&&(u<7||d)})}return a}async function Gc(i,e){const t=new AbortController,n=()=>t.abort();e.addEventListener("abort",n,{once:!0});const s=setTimeout(n,45e3);try{const r=await fetch(i,{signal:t.signal});if(!r.ok)throw Error("Model download returned "+r.status);return await r.arrayBuffer()}finally{clearTimeout(s),e.removeEventListener("abort",n)}}async function My(i,{parser:e,nodes:t},n){const s=e.json.buffers.findIndex(c=>xf(c.uri));if(s<0)throw Error("Missing building details");const r=e.json.buffers[s],a=await i(r.uri,n);if(a.byteLength!==r.byteLength)throw Error("Incomplete building details");e.cache.add("buffer:"+s,Promise.resolve(a));const o=new xn;for(let c=0;c<t.length;c+=32){if(c&&await new Promise(requestAnimationFrame),n.aborted)return;const l=t.slice(c,c+32).map(u=>e.getDependency("node",u));o.add(...await Promise.all(l))}return o}function Sy(i,e,t){const n=new Map;async function s(a){const o=await Gc(i+a,t),c=URL.createObjectURL(new Blob([o],{type:"image/"+a.split(".").pop().replace("jpg","jpeg")}));try{return await new Jd().loadAsync(c)}finally{URL.revokeObjectURL(c)}}async function r(a){a.data??(a.data=await e(a.file,t));const o=new Map;for(const d of a.textures){if(t.aborted)return;n.has(d)||n.set(d,s(d).catch(f=>{throw n.delete(d),f})),o.set(d,await n.get(d))}if(t.aborted)return;const c=new Yd;let l=!1;c.onError=()=>{l=!0},c.addHandler(/^tex-/,{load(d,f,g,b){const v=o.get(d);v?f(v.clone()):(l=!0,b(Error("Missing furniture texture")))}});const u=a.data;a.data=null;const{scene:h}=await new ff(c).parseAsync(u,"");if(l)throw Error("A furniture texture could not be decoded.");return h}return{read:r,images:n}}function wy(i,e,t){const n=i.canvas,s=document.getElementById("furnishing"),r=document.getElementById("furnishLabel"),a=document.getElementById("retryFurniture"),o=i.data.groups.map(L=>({...L,state:"pending"})),c=i.data.detail&&{state:"pending",items:[],textures:[]};c&&o.push(c);const l=new Map(o.flatMap(L=>L.items.map(k=>[k,L]))),u=new AbortController,{signal:h}=u,{root:d,snapshot:f}=i.data,g=(L,k)=>f?Gc(d+L+".gz",k).then(vf):Gc(d+L,k),{read:b,images:v}=Sy(d,g,h),p=[],S=new Set;let y=0,m=o.length,x=0,_=0;function w(){const L=o.filter(q=>q.state==="failed"),k=L.reduce((q,O)=>q+O.items.length,0),B=o.reduce((q,O)=>q+(["loaded","cold"].includes(O.state)?O.items.length:0),0);n.dataset.furnished=String(i.templates.size),s.hidden=!L.length&&!m,a.hidden=!L.length,r.setAttribute("aria-live",L.length?"polite":"off"),r.textContent=(c==null?void 0:c.state)==="failed"?"Room details unavailable":k?k+(k===1?" piece":" pieces")+" unavailable":c&&c.state!=="loaded"?"Loading rooms…":"Furnishing · "+B+" / "+i.catalog.size,s.hidden?n.dataset.complete=performance.now().toFixed(1):delete n.dataset.complete}function M(L){(L.state==="failed"||L.state==="cold")&&(L.state==="cold"&&x--,L.state="pending",m++)}a.onclick=()=>{for(const L of o)L.state==="failed"&&M(L);w()};function E(L){const k=l.get(L);return!k||k.state==="loaded"?Promise.resolve(!0):(M(k),w(),k.request??(k.request=new Promise(B=>{k.resolve=B})))}function A(L,k){var B;L.state=k?"loaded":"failed",y--,m--,(B=L.resolve)==null||B.call(L,k),L.request=L.resolve=null,w(),k&&L!==c&&t.library.arrived(L.items)}async function P(L){y++,L.state="loading";try{const k=L===c?await My(g,i.data.detail,h):await b(L);h.aborted||p.push({job:L,scene:k})}catch(k){if(h.aborted)return;console.warn("Could not load "+(L.file??"room details"),k),A(L,!1)}}function C(L){if(h.aborted)return;if(p.length){const{job:O,scene:X}=p.shift();try{O===c?i.attachDetails(X):i.attachFurniture(X,O.items)}catch(U){console.warn("Could not attach model",U),A(O,!1);return}A(O,!0)}if(y>=3||m===y&&(!x||L-_<250))return;_=L;const k=Lh(i,e),B=[],q=x;for(const O of o)O.state==="cold"&&O.items.some(X=>{var U;return((U=k.get(X))==null?void 0:U.nearby)||S.has(X)})&&M(O),O.state==="pending"&&(O.priority=O===c?-3:O.request?-2:O.items.some(X=>S.has(X))?-1:Math.min(...O.items.map(X=>{var U;return((U=k.get(X))==null?void 0:U.score)??1e4})),B.push(O));q!==x&&w(),B.sort((O,X)=>O.priority-X.priority);for(const O of B.slice(0,3-y))P(O)}function I(){if(document.querySelector("dialog[open]:not(#flyby), #app.placing")||!document.getElementById("inspector").hidden)return;const L=Lh(i,e),k=o.filter(q=>q!==c&&q.state==="loaded"&&!q.items.some(O=>{var X;return(X=L.get(O))==null?void 0:X.nearby}));if(!k.length||!i.releaseFurniture(k.flatMap(q=>q.items)))return;for(const q of k)q.state="cold";x+=k.length,n.dataset.furnished=String(i.templates.size);const B=new Set(o.filter(q=>q.state!=="cold").flatMap(q=>q.textures));for(const q of v.keys())B.has(q)||v.delete(q)}window.addEventListener("memorypressure",I,{signal:h}),document.addEventListener("visibilitychange",()=>{document.hidden&&matchMedia("(pointer:coarse)").matches&&I()},{signal:h});function D(){var L;u.abort(),p.length=0,v.clear();for(const k of o)(L=k.resolve)==null||L.call(k,!1)}return w(),{tick:C,request:E,thumbnails:S,dispose:D}}const Ey={play:"M6 4L20 12L6 20Z",pause:"M6 5H10V19H6ZM14 5H18V19H14Z",previous:"M5 5V19M19 5L8 12L19 19Z",next:"M19 5V19M5 5L16 12L5 19Z",camera:"M9 4H15L17 7H20Q22 7 22 9V18Q22 20 20 20H4Q2 20 2 18V9Q2 7 4 7H7ZM16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13",day:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M19 5l-1.4 1.4M6.4 17.6L5 19",late:"M2 16h20M6 16a6 6 0 0 1 12 0M12 4v2M4 8l1.5 1.5M20 8l-1.5 1.5M5 20h14",evening:"M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10ZM17 3v5M14.5 5.5h5",split:"M8 7L3 12L8 17M16 7L21 12L16 17",magnet:"M4 4H9V13A3 3 0 1 0 15 13V4H20V13A8 8 0 0 1 4 13ZM4 9H9M15 9H20",move:"M12 2V22M2 12H22M8 6L12 2L16 6M8 18L12 22L16 18M6 8L2 12L6 16M18 8L22 12L18 16",projects:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",house:"M3 20V9L12 3L21 9V20H15V13H9V20ZM7 6V3H9V5",walk:"M15 4a1.6 1.6 0 1 1-3.2 0a1.6 1.6 0 0 1 3.2 0M5 13l1-4 5-2 3 1 2 4 4 1M12 8l-2 7 5 2 1 5M10 15l-2 4-4 2",plan:"M3 3H21V21H3ZM3 11H9M12 3V7M12 11V16M12 14H16M19 14H21",sofa:"M5 11V7Q5 4 8 4H16Q19 4 19 7V11M6 18V20M18 18V20M6 14V12A2 2 0 0 0 2 12V16Q2 18 4 18H20Q22 18 22 16V12A2 2 0 0 0 18 12V14Z",paint:"M3 4Q3 3 4 3H16Q17 3 17 4V8Q17 9 16 9H4Q3 9 3 8ZM17 6H20Q21 6 21 7V11L11 14V16M9.5 16H12.5V21.5H9.5Z",down:"M6 9L12 15L18 9",back:"M15 6L9 12L15 18",close:"M6 6L18 18M18 6L6 18",folder:"M2 6Q2 4 4 4H9L12 7H20Q22 7 22 9V18Q22 20 20 20H4Q2 20 2 18ZM3 10H21",undo:"M9 5L3 11L9 17M3 11H14Q21 11 21 19",redo:"M15 5L21 11L15 17M21 11H10Q3 11 3 19",help:"M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M9.2 9A3 3 0 1 1 13 12Q12 12.4 12 14M12 17H12.1",map:"M2 5L9 3L15 5L22 3V19L15 21L9 19L2 21ZM9 3V19M15 5V21",focus:"M3 9V4H8M16 4H21V9M21 15V20H16M8 20H3V15M15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12",cube:"M3 7L12 2L21 7V17L12 22L3 17ZM3 7L12 12L21 7M12 12V22",plus:"M5 12H19M12 5V19",minus:"M5 12H19",stairs:"M3 20H7V16H11V12H15V8H19V4H22",full:"M4 10V4H10M14 4H20V10M20 14V20H14M10 20H4V14",reset:"M4 11A8 8 0 1 1 6 18M4 5V11H10",left:"M4 4V10H10M4 10A8.5 8.5 0 1 1 6 18",right:"M20 4V10H14M20 10A8.5 8.5 0 1 0 18 18",eye:"M2 12Q12 -3 22 12Q12 27 2 12ZM15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12",search:"M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L21 21",copy:"M9 9H21V21H9ZM5 15H3V3H15V5",rename:"M4 16.5L16.5 4A2.5 2.5 0 0 1 20 7.5L7.5 20L3 21ZM14.5 6L18 9.5",delete:"M3 6H21M9 6V3H15V6M5 6L6 21H18L19 6M10 10V17M14 10V17",download:"M12 3V15M7 10L12 15L17 10M4 16V20H20V16",share:"M12 15V2M7 7L12 2L17 7M7 10H4V21H20V10H17",check:"M5 12L10 17L20 6"},di=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+Ey[i]+'"/></svg>';for(const i of document.querySelectorAll("[data-icon]"))!i.textContent&&i.title&&i.setAttribute("aria-label",i.title),i.insertAdjacentHTML("afterbegin",di(i.dataset.icon));var Ih={projectId:"mendocino",revision:"001",name:"Mendocino – Oceanfront House"};const Rn=typeof Ih>"u"?null:Ih;async function Rl(i,e){const t=await fetch(i,{signal:e});if(!t.ok)throw Error(t.status===404?"This model is unavailable.":"Cannot open the model library.");return t.json()}async function Mf(i,e,t,n){const s=await Rl(i+(t?"?cursor="+encodeURIComponent(t):""),n);if(!Array.isArray(s==null?void 0:s.items)||!s.items.every(e)||!(typeof s.nextCursor=="string"||s.nextCursor===null))throw Error("Unexpected library response.");return{items:s.items,nextCursor:s.nextCursor}}const Sf=(i,e)=>Mf("/projects.json",t=>typeof(t==null?void 0:t.name)=="string"&&ts({projectId:t.id,revision:t.activeRevision}),i,e),wf=(i,e,t)=>Mf("/projects/"+encodeURIComponent(i)+"/revisions.json",n=>(n==null?void 0:n.projectId)===i&&ts(n)&&typeof n.active=="boolean",e,t);async function Cl(i,e){const t=await Rl(Ha(i)+"model.json",e);if(!yf(t,i))throw Error("The model index is incomplete or belongs to a different revision.");return t}async function Ty(i){if(Rn){const n=await Rl("./model.json");if(!yf(n,Rn,!0))throw Error("Invalid project export");return{...n,projectName:Rn.name,activeRevision:Rn.revision,snapshot:!0}}const e=i.get("project")??"home";let t=null;do{const n=await Sf(t??void 0),s=n.items.find(r=>r.id===e);if(s){const r=i.get("revision")??s.activeRevision;return{...await Cl({projectId:e,revision:r}),projectName:s.name,activeRevision:s.activeRevision}}t=n.nextCursor}while(t);throw Error("This project is unavailable.")}const Ef=i=>i.replaceAll("_"," ").replace(/^./,e=>e.toUpperCase()).replace(/\btv\b/g,"TV");function Vc(i,e){const t=new Map(i.map(r=>[r.id,r])),n=i.map(({id:r,support:a,positionGLTF:o})=>{var l;const c=((l=t.get(a))==null?void 0:l.positionGLTF)??[0,0,0];return{id:r,source:r,parent:a,p:o.map((u,h)=>u-c[h]),angle:0,colors:{}}}),s=n.some(({id:r,p:a})=>{var o;return(o=Tf.get(r))==null?void 0:o.some((c,l)=>c!==a[l])});return{version:e?s?3:2:1,colors:{},pieces:n}}const Ay=new Map([]),Tf=new Map([]);function Ry(i,e,t,n,s){var c,l;const r={...i.colors},a=i.finishes&&{...i.finishes};if(i.version===1)for(const[u,h]of s){const d=r["fixed:"+h];d&&(r[c="fixed:"+u]??(r[c]=d));const f=a==null?void 0:a["fixed:"+h];f&&(a[l="fixed:"+u]??(a[l]={...f}))}const o=i.pieces.map(u=>{var y;const d=i.version===1&&Ay.get(u.source)||e.version===3&&Tf.get(u.source);if(!d)return u;const{parent:f,p:g}=t.get(u.source);if(!f)return u.parent||u.id!==u.source||!d.every((m,x)=>m===u.p[x])?u:{...u,p:[...g]};const[b,v,p]=u.p;if(((y=n.get(u.parent))==null?void 0:y.source)!==f||Math.abs(v-d[1])>1e-7)return u;const S=Math.abs(b-d[0])>1e-7||Math.abs(p-d[2])>1e-7;return{...u,p:S?[b,g[1],p]:[...g]}});return{...i,version:e.version,colors:r,...a&&{finishes:a},pieces:o}}function Cy(i,e,t){const n=/^#[0-9a-f]{6}$/i,s=l=>l&&typeof l=="object"&&!Array.isArray(l)&&Object.entries(l).every(([u,h])=>/^[\w.: -]{1,180}$/.test(u)&&n.test(h)),r=Vc(e,t),a=new Map(r.pieces.map(l=>[l.source,l]));if(!(Number.isInteger(i==null?void 0:i.version)&&i.version>=1&&i.version<=r.version)||!s(i.colors)||!Array.isArray(i.pieces)||i.pieces.length>500)throw Error("Incompatible studio design");const c=new Map(i.pieces.map(l=>[l.id,l]));for(const{id:l,source:u,parent:h,p:d,angle:f,colors:g}of i.pieces)if(typeof l!="string"||!/^[-\w]{1,80}$/.test(l)||!a.has(u)||c.size!==i.pieces.length||!Array.isArray(d)||d.length!==3||!d.every(b=>Number.isFinite(b)&&Math.abs(b)<100)||!Number.isFinite(f)||!s(g)||h!==null&&(!c.has(h)||c.get(h).parent!==null))throw Error("Invalid furniture placement");return i.version<r.version?Ry(i,r,a,c,t):i}function Nh(i,e,t){const n=e.pieces.find(a=>a.id===t),s=structuredClone(n);s.id=vt.generateUUID();const r=e.pieces.filter(a=>a.parent===t).map(a=>({...structuredClone(a),id:vt.generateUUID(),parent:s.id}));return i.pieces.push(s,...r),s}function Py(i,e){i.pieces=i.pieces.filter(t=>t.id!==e&&t.parent!==e)}class Dy{constructor(e){this.past=[],this.future=[],this.current=e}commit(e){return JSON.stringify(e)===JSON.stringify(this.current)?!1:(this.past.push(this.current),this.past.length>60&&this.past.shift(),this.current=e,this.future.length=0,!0)}travel(e=!1){const[t,n]=e?[this.future,this.past]:[this.past,this.future];return t.length?(n.push(this.current),this.current=t.pop(),!0):!1}}const Ly=["oak","walnut","marble","quartz"],Iy=["matte","eggshell","satin","gloss"];class Rr extends Error{constructor(){super("The saved design has changed.")}}function Uh(i,e){return!!i&&typeof i=="object"&&Object.getPrototypeOf(i)===Object.prototype&&Object.entries(i).every(([t,n])=>/^[\w.: -]{1,180}$/.test(t)&&e(n))}function Ny(i){if(!i||typeof i!="object"||Object.getPrototypeOf(i)!==Object.prototype)return!1;const e=Object.entries(i);return e.length>0&&e.every(([t,n])=>t==="material"&&Ly.includes(n)||t==="sheen"&&Iy.includes(n))}function Fh({colors:i,finishes:e}){return Uh(i,t=>typeof t=="string"&&/^#[0-9a-f]{6}$/i.test(t))&&(e===void 0||Uh(e,Ny))}function Pl(i){const e=i;if(!e||!Number.isSafeInteger(e.version)||e.version<1||!Fh(e)||!Array.isArray(e.pieces)||e.pieces.length>500)return!1;const t=new Map;for(const n of e.pieces){if(!n||typeof n.id!="string"||!/^[\w-]{1,80}$/.test(n.id)||t.has(n.id)||typeof n.source!="string"||!n.source||!Array.isArray(n.p)||n.p.length!==3||!Number.isFinite(n.p[0])||!Number.isFinite(n.p[1])||!Number.isFinite(n.p[2])||!Number.isFinite(n.angle)||!Fh(n))return!1;t.set(n.id,n.parent)}for(const n of t.values())if(n!==null&&t.get(n)!==null)return!1;return!0}function Af(){return Array.from(crypto.getRandomValues(new Uint8Array(16)),i=>i.toString(16).padStart(2,"0")).join("")}function Dl(i){return typeof i=="string"&&i.length<=12e3&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(i)?i:void 0}class Wa extends Error{constructor(){super("This design needs a newer Studio.")}}function No(i,e){if((i==null?void 0:i.version)>e.version)throw new Wa}async function Rf({projectId:i,revision:e,items:t,splitFinishes:n},{client:s,openRevision:r,selection:a}){var f;const o={projectId:i,revision:e},c={...o,designId:"autosave"},l=Vc(t,n),u=g=>{if(No(g,l),!Pl(g))throw Error("Invalid design data.");return Cy(g,t,n)};async function h(g){const b=await d.client.load(g);if(!b||b.tag!==g.tag)throw new Rr;if(!hi(g,o)&&b.design.version>1){const v=await Cl(g);No(b.design,Vc(v.items,v.splitFinishes))}else No(b.design,l);return b}const d={model:o,autosave:c,base:l,readDesign:u,editableCopy:h,openRevision:r,current:l,tag:null};try{d.client=await s;const g=await d.client.load(c);g&&(d.newerAutosave=((f=g.design)==null?void 0:f.version)>l.version,d.current=u(g.design),d.tag=g.tag)}catch{d.unavailable=!0}if(a!=null&&a.importedDesign||a!=null&&a.designId&&a.designId!=="autosave")try{if(!hi(o,a))throw Error("Mismatched model");const g=a.designId?await d.client.load(a):{name:"Import",design:a.importedDesign};d.preview={name:g.name,design:u(g.design)}}catch(g){d.selectionError=g instanceof Wa?g.message:"Could not open this design. Your current work is unchanged."}return d}function Uy(i,e){return{schemaVersion:1,projectId:i.projectId,revision:i.revision,design:e}}function Fy(i,e){if(!e||typeof e!="object")throw Error("Choose a Studio design file.");if(!("schemaVersion"in e)&&!("projectId"in e)&&!("revision"in e)){if(!hi(i,zc))throw Error("Open the original Home to import this file.");return{...zc,importedDesign:e}}if(e.schemaVersion!==1||!ts(e)||typeof e.revision!="string"||!e.design)throw Error("This design file is invalid or needs a newer Studio.");if(e.projectId!==i.projectId)throw Error("This design belongs to a different property.");return{projectId:i.projectId,revision:e.revision,importedDesign:e.design}}function ky(i,e){const{client:t,autosave:n}=i;let s=i.tag,r=i.unavailable?"unavailable":"",a=Promise.resolve(),o=!1,c=!1;function l(d){if(c=!0,r==="conflict"||r==="unavailable"){e(r);return}o=!0,e("saving");const f=a.then(async()=>{if(f===a){if(r!=="conflict")try{s=(await t.save(n,{name:null,design:d},s)).tag,r=""}catch(g){r=g instanceof Rr?"conflict":"failed"}f===a&&(o=!1,c=!!r,e(r||"saved"))}});a=f}async function u(){for(;o;)await a;return!c}async function h(d){await u();const f=await t.load(n);if(!f||!d())throw Error("Design changed during reload");const g=i.readDesign(f.design);return s=f.tag,c=!1,r="",e("saved"),g}return{persist:l,flush:u,reload:h,get dirty(){return c}}}function Oy(i){const e=document.createElement("span");e.className="design-thumbnail",e.setAttribute("aria-hidden","true"),i.colorCount||(e.innerHTML=di("house"));for(const c of i.swatches){const l=document.createElement("i");l.style.backgroundColor=c,e.append(l)}const t=Dl(i.thumbnail);if(t){const c=document.createElement("img");c.alt="",c.loading="lazy",c.onerror=()=>c.remove(),c.src=t,e.append(c)}const n=document.createElement("span");n.className="design-caption";const s=document.createElement("small"),r=i.pieceCount,a=i.colorCount,o=i.revision==="legacy"?"Original":"v"+i.revision;return s.textContent=o+" · "+r+(r===1?" piece":" pieces"),a&&(s.textContent+=" · "+a+(a===1?" color":" colors")),n.append(i.name??"Last edit",s),[e,n]}function Vi(i,e,t){const n=document.createElement("button");return t&&(n.innerHTML=di(t)),n.title=i,n.setAttribute("aria-label",i),n.onclick=e,n}function By(i,{open:e,compare:t,rename:n,remove:s,switchTo:r,warn:a}){const{model:o,client:c,readDesign:l}=i,u=document.getElementById("designList");let h=0;function d(b,v,p){const S=document.createElement("form");S.className="rename-copy";const y=document.createElement("input");y.setAttribute("aria-label","New design name"),y.autocomplete="off",y.maxLength=60,y.value=v.name;const m=()=>{S.replaceWith(b),p.focus()},x=Vi("Cancel rename",m,"close");x.type="button";const _=Vi("Save name",null,"check");_.className="primary",_.type="submit",y.oninput=()=>{_.disabled=!y.value.trim()||y.value.trim()===v.name},y.oninput(),S.onkeydown=w=>{w.key==="Escape"&&!x.disabled&&(w.preventDefault(),m())},S.onsubmit=async w=>{if(w.preventDefault(),!_.disabled){y.disabled=x.disabled=_.disabled=!0;try{await n(v,y.value.trim())}finally{y.disabled=x.disabled=_.disabled=!1}}},S.append(y,x,_),b.replaceWith(S),y.focus(),y.select()}function f(b,v){const p=document.createElement("div"),S=hi(b,o),y=b.name??"Last edit",m=async _=>{if(!S){await r({projectId:b.projectId,revision:b.revision,designId:b.designId});return}try{const w=await c.load(b);if(v!==h)return;const M=l(w.design);_?t({name:y,design:M}):e(M)}catch(w){v===h&&a(w instanceof Wa?w.message:"Cannot open this copy. Try another design.")}},x=Vi("Load "+y,()=>m(!1));if(x.append(...Oy(b)),p.append(x),S){const _=Vi("Compare with "+y,()=>m(!0),"eye");_.append("Compare"),p.append(_)}if(b.designId!=="autosave"){const _=Vi("Rename "+y,()=>d(p,b,_),"rename"),w=Vi("Delete "+y,()=>s(b),"delete");_.append("Rename"),w.append("Delete"),p.append(_,w)}return p}async function g(b){if(b||(h++,u.replaceChildren()),!c)return;const v=h;try{const{items:p,nextCursor:S}=await c.list(o.projectId,{cursor:b});if(v!==h)return;for(const y of p)hi(y,o)&&y.designId==="autosave"||u.append(f(y,v));if(S){const y=Vi("More designs",()=>{y.remove(),g(S)});y.className="soft",y.textContent="More designs",u.append(y)}}catch{a("Could not load the design list. Reopen Designs to retry.")}}return{list:g,cancel:()=>{h++}}}const Pe=i=>document.getElementById(i);function zy(i){try{const e=i==null?void 0:i();if(!(e!=null&&e.width)||!e.height)return;const t=document.createElement("canvas");t.width=144,t.height=96;const n=Math.max(t.width/e.width,t.height/e.height),s=e.width*n,r=e.height*n,a=t.getContext("2d");return a.imageSmoothingQuality="high",a.drawImage(e,(t.width-s)/2,(t.height-r)/2,s,r),Dl(t.toDataURL("image/jpeg",.72))}catch{return}}function Gy({designSession:i,groups:e,snapshot:t},n,s,r,a){const{model:o,base:c,current:l,readDesign:u,client:h}=i,d=JSON.stringify(c),f=new Dy(l),g=Pe("saveStatus");g.setAttribute("role","status");const b=o.revision==="legacy"?"Original":"v"+o.revision,v={saving:"Saving…",saved:b+" · Autosaved in this browser.",empty:b+" · Edits save in this browser.",failed:"Could not save. Retry or export your changes.",unavailable:i.newerAutosave?"This autosave needs a newer Studio. Export to keep changes.":"Current work unavailable. Export to keep changes.",conflict:"Another tab saved first. Keep your edits as a copy, export or load the latest version."},p=document.createElement("button");p.type="button",p.className="soft",p.id="designRecovery",g.after(p);const S=document.createElement("p");S.setAttribute("role","alert"),S.id="designFeedback",S.hidden=!0,Pe("nameForm").after(S);function y(ae){S.textContent=ae,S.hidden=!ae}let m=i.unavailable?"unavailable":i.tag?"saved":"empty",x=!1;function _(ae){const Q=m!==ae;m=ae;const ue=["failed","unavailable","conflict"].includes(m);g.textContent=v[m],g.classList.toggle("warn",ue),Pe("saved").hidden=m!=="saved",Pe("save").dataset.pending=String(m==="saving"||x),Pe("save").dataset.unsaved=String(ue),Pe("save").title=ue?v[m]:"Your designs",p.hidden=m!=="conflict"&&m!=="failed",p.textContent=m==="conflict"?"Load latest autosave":"Try saving again",Q&&ue&&s(v[m])}const w=ky(i,_);_(m);function M(){Pe("undo").disabled=!f.past.length,Pe("redo").disabled=!f.future.length,Pe("before").hidden=JSON.stringify(f.current)===d}function E(){M(),w.persist(f.current)}function A(ae,Q=!1){f.commit(ae)&&(n(Q),E())}function P(ae=!1){f.travel(ae)&&(n(!0),E(),s(ae?"Redone":"Undone"))}M(),Pe("undo").onclick=()=>P(),Pe("redo").onclick=()=>P(!0);const C={name:"Original",design:c},I=Pe("designs");let D,L,k=!1;const B=Pe("reveal"),q=Pe("divider"),O=Pe("editedView");function X(ae){q.value=ae,B.style.setProperty("--split",ae+"%"),Pe("showCopy").setAttribute("aria-pressed",String(ae===0)),Pe("showCurrent").setAttribute("aria-pressed",String(ae===100)),Pe("showSplit").setAttribute("aria-pressed",String(ae>0&&ae<100)),Pe("seam").hidden=ae===0||ae===100,Pe("sides").hidden=ae<24||ae>76,q.setAttribute("aria-valuetext",ae+"% current, "+(100-ae)+"% original")}function U(){r(f.current);try{const ae=a();O.width=ae.width,O.height=ae.height,O.getContext("2d").drawImage(ae,0,0),B.hidden=Pe("showSplit").hidden=!1}catch{B.hidden=Pe("showSplit").hidden=!0}r(c)}const Z=new AbortController,ie={signal:Z.signal};window.addEventListener("resize",()=>{B.hidden||U()},ie),q.oninput=()=>X(q.valueAsNumber),Pe("showSplit").onclick=()=>X(50);function ge(ae){if(!B.hidden)return X(ae?0:100);Pe("showCopy").setAttribute("aria-pressed",String(ae)),Pe("showCurrent").setAttribute("aria-pressed",String(!ae));const Q=ae&&!Pe("backToDesigns").hidden;Pe("useCopy").textContent=Q?"Apply":"Done",Pe("useCopy").title=Q?"Apply "+D.name:"Keep current design",r(ae?D.design:f.current)}function he(ae){D=ae,Pe("backToDesigns").hidden=!I.open,Pe("manageDesigns").hidden=!0,Pe("compareDesign").hidden=!1,Pe("showCopy").title=Pe("showCopy").textContent=ae.name,I.open||I.showModal(),Pe("backToDesigns").hidden?(Pe("useCopy").textContent="Done",Pe("useCopy").title="Keep current design",(!(e!=null&&e.length)||Pe("view").dataset.complete&&Number(Pe("view").dataset.furnished)===c.pieces.length)&&U(),B.hidden?ge(!0):X(50)):ge(!0),(B.hidden?Pe("showCurrent"):q).focus({preventScroll:!0})}function ne(){D&&(D=null,L=null,k=!1,B.hidden=Pe("showSplit").hidden=!0,O.width=O.height=0,Pe("compareDesign").hidden=!0,Pe("manageDesigns").hidden=!1,r(null))}function H(){he(C)}I.addEventListener("pointerdown",ae=>{!D||!B.hidden||ae.button!==0||(k=!ae.isPrimary,L=ae.isPrimary?ae:null)},ie),I.addEventListener("pointerup",ae=>{if((L==null?void 0:L.pointerId)!==ae.pointerId)return;const Q=Math.abs(ae.clientX-L.clientX),ue=Math.abs(ae.clientY-L.clientY);L=null,k=Math.max(Q,ue)>10,Q>40&&Q>ue*1.3&&ge(Pe("showCurrent").getAttribute("aria-pressed")==="true")},ie),I.addEventListener("pointercancel",()=>{L=null,k=!0},ie),I.addEventListener("click",ae=>{!D||!k||!ae.detail||(ae.preventDefault(),ae.stopImmediatePropagation(),k=!1)},{...ie,capture:!0}),Pe("previewOriginal").onclick=H,Pe("showCurrent").onclick=()=>ge(!1),Pe("showCopy").onclick=()=>ge(!0),Pe("backToDesigns").onclick=ne,I.onclose=()=>{ne(),j.cancel()},Pe("useCopy").onclick=()=>{if(Pe("backToDesigns").hidden||Pe("showCurrent").getAttribute("aria-pressed")==="true"){I.close();return}const ae=D;ne(),oe(ae.design),s(ae.name+" applied · Undo available")};const j=By(i,{open:ae=>{oe(ae),s("Design loaded · Undo available")},compare:he,rename:Ve,remove:ae=>Ve(ae,null),switchTo:de,warn:y});function oe(ae){I.close(),A(structuredClone(ae),!0)}p.onclick=async()=>{if(y(""),m==="failed")return E();if(confirm("Load the other tab’s autosave? Save a copy first to keep your current edits."))try{const ae=f.current,Q=await w.reload(()=>I.open&&!D&&f.current===ae);f.commit(Q),M(),n(!0),I.close()}catch{y("Could not open the latest autosave. Your edits are still here.")}};async function de(ae){if(!await Ie()){y("Save your work before switching revisions.");return}I.close(),await i.openRevision(ae)}function ce(){y(""),j.list(),I.showModal()}Pe("save").onclick=ce;const ye=Pe("nameForm").querySelector("button");let Ce;function we(ae){if(!x)return y(""),x=ye.disabled=Pe("designList").inert=!0,_(m),Ce=ae().finally(()=>{x=ye.disabled=Pe("designList").inert=!1,_(m)}),Ce}function Ve(ae,Q){if(!(Q===null&&!confirm("Delete saved copy “"+ae.name+"”?")))return we(async()=>{try{const ue=await i.editableCopy(ae);Q!==null?await h.save(ae,{name:Q,design:ue.design,thumbnail:ue.thumbnail},ae.tag):await h.remove(ae,ae.tag)}catch(ue){return ue instanceof Rr?(y("This copy changed in another tab. Check the refreshed list."),await j.list()):y(ue instanceof Wa?ue.message:"Could not update this copy. Try again."),!1}return await j.list(),!0})}let Oe;Pe("nameForm").onsubmit=ae=>{ae.preventDefault();const Q=Pe("name").value.trim();!Q||!h||we(async()=>{const ue=f.current;try{const z=(Oe==null?void 0:Oe.design)===ue&&Oe.name===Q;z||(Oe={ref:{...o,designId:Af()},design:ue,name:Q});const je=z&&await h.load(Oe.ref);if(je){if(je.name!==Q||JSON.stringify(je.design)!==JSON.stringify(ue))throw Error("Copy changed")}else await h.save(Oe.ref,{design:ue,name:Q,thumbnail:zy(a)},null)}catch{return y("Could not save a copy. Try again or export JSON."),!1}return Oe=null,Pe("name").value="",Pe("name").blur(),await j.list(),!0})},ye.disabled=!h,Pe("restore").onclick=()=>{oe(c),s("Original restored · Undo available")},Pe("export").onclick=()=>{const ae=document.createElement("a"),Q=Uy(o,f.current);ae.href=URL.createObjectURL(new Blob([JSON.stringify(Q,null,2)],{type:"application/json"})),ae.download="House design.json",ae.click(),setTimeout(()=>URL.revokeObjectURL(ae.href),1e3)},Pe("import").onclick=()=>Pe("file").click(),Pe("file").onchange=async()=>{const ae=Pe("file").files[0];if(Pe("file").value="",!!ae){y("");try{if(ae.size>1e6)throw Error("Design files must be under 1 MB.");const Q=Fy(o,JSON.parse(await ae.text()));if(!I.open)return;if(!hi(Q,o)){if(t)throw Error("This design needs a different model revision.");const ue=Q.revision==="legacy"?"Original Home":"revision "+Q.revision;confirm("Open "+ue+" to preview this design?")&&await de(Q);return}oe(u(Q.importedDesign)),s("Design imported · Undo available")}catch(Q){y(Q instanceof SyntaxError?"Choose a Studio JSON export.":Q.message)}}};function Ye(){!i.preview&&!i.selectionError||(ce(),i.preview?he(i.preview):y(i.selectionError))}async function Ie(){return x&&!await Ce?!1:w.flush()}window.addEventListener("beforeunload",ae=>{!w.dirty&&!x||(ae.preventDefault(),ae.returnValue=!0)},ie);function st(){var ae;j.cancel(),Z.abort(),p.remove(),S.remove(),(ae=h==null?void 0:h.close)==null||ae.call(h)}return{history:f,base:c,commit:A,travel:P,compareOriginal:H,openSelection:Ye,flush:Ie,dispose:st}}const dn=i=>document.getElementById(i),Cf="studio:opening",Cr=i=>i==="legacy"?"Original":"Revision "+i;function Na(i){const e=new URL("/",location.href);return e.searchParams.set("project",i.projectId),e.searchParams.set("revision",i.revision),i.room&&e.searchParams.set("room",i.room),e}function Pf(){var i;try{const e=JSON.parse(sessionStorage.getItem(Cf)),t=new URLSearchParams(location.search);if(((i=e==null?void 0:e.target)==null?void 0:i.projectId)===t.get("project")&&e.target.revision===t.get("revision")&&ts(e.previous))return e}catch{}}async function Df(i,e){const t=await Cl(i,e);return await Promise.all(["fixed.glb","furniture.glb"].map(async n=>{if(!(await fetch(Ha(i)+n,{method:"HEAD",signal:e})).ok)throw Error("This model is incomplete. Try again when it is available.")})),t}async function Vy(){var s;const i=dn("returnProject"),e=(s=Pf())==null?void 0:s.previous;if((e||location.search)&&(i.hidden=!1,i.textContent=e?"Back to "+e.name:"Open Home",i.onclick=()=>location.replace(e?Na(e):"/")),e)return;const t=new URLSearchParams(location.search),n=t.get("project")??"home";try{const r=t.get("revision");let a;do{const o=await wf(n,a);for(const c of o.items)if(!(r?c.revision===r:c.active)){try{await Df(c)}catch{continue}i.textContent="Open "+Cr(c.revision),i.onclick=()=>location.replace(Na(c)),i.hidden=!1;return}a=o.nextCursor}while(a)}catch{}dn("view").dataset.ready||(i.textContent="Choose a project",i.onclick=Lf().show,i.hidden=!1)}function ti(i,e,t){const n=document.createElement(i);return e!==void 0&&(n.textContent=e),t&&(n.className=t),n}function Lf(i,e,t,n){const s=dn("projects"),r=dn("projectList"),a=dn("projectStatus"),o=dn("projectBack");let c;function l(){c==null||c.abort(),c=null,s.removeAttribute("aria-busy")}s.addEventListener("close",l);async function u(b){var S;if(i&&hi(i,b)&&!b.designId&&!b.importedDesign){s.close();return}l();const v=c=new AbortController,{signal:p}=v;s.setAttribute("aria-busy","true"),a.textContent="Checking model…";try{if(t&&!await t.flush())throw Error("Save your edits or export a copy before switching.");const y=await Df(b,p);if(p.aborted)return;if(!i)return location.replace(Na(b));const m=i.designSession.client;if(!m)throw Error("Cannot check saved designs. Reopen Studio to retry.");const x=await Rf(y,{client:m,selection:b});if(x.selectionError)throw Error(x.selectionError);if(x.unavailable&&!x.preview)throw Error(x.newerAutosave?"The autosave for this model needs a newer Studio.":"Unable to open the saved work for this model. Nothing changed.");if(p.aborted)return;if(!await t.flush())throw Error("Your latest change could not be saved.");if(p.aborted)return;const _=e.currentFloor.id,w=[e.place((S=e.focusedRoom)==null?void 0:S.id),e.place(e.lastRoom)].find(E=>(E==null?void 0:E.floor)===_),M={projectId:i.projectId,revision:i.revision,name:i.projectName,room:(w??e.start(_)).id};sessionStorage.setItem(Cf,JSON.stringify({previous:M,target:b})),p.aborted||location.replace(Na(b))}catch(y){if(p.aborted)return;const m=y instanceof DOMException?"Could not switch. Your current project is still open.":y.message;s.open?a.textContent=m:n==null||n(m),l()}}function h(b){const v=ti("span",void 0,"preview"),p=ti("img");return p.alt="",p.loading="lazy",p.onerror=()=>{v.innerHTML=di("house")},v.append(p),p.src=Ha(b)+"thumbnail.webp",v}function d(b,v){const p={projectId:b.id,revision:(v==null?void 0:v.revision)??b.activeRevision},S=i&&hi(i,p),y=ti("article"),m=ti("button");m.dataset.project=p.projectId,m.dataset.revision=p.revision,m.setAttribute("aria-current",S?"true":"false");const x=ti("span",void 0,"projectCaption");x.append(ti("strong",v?Cr(p.revision):b.name));const _=v?v.active?"Default model":"Earlier model":Cr(p.revision);x.append(ti("small",_+(S?" · Open":"")));const w=ti("span",void 0,S?"isCurrent":"goProject");if(w.innerHTML=di(S?"check":"back"),m.append(h(p),x,w),m.onclick=()=>u(p),y.append(m),!v){const M=ti("button","Versions","showRevisions");M.setAttribute("aria-label","Versions of "+b.name),M.onclick=()=>f(b),y.append(M)}return y}async function f(b,v){l();const{signal:p}=c=new AbortController;o.hidden=!b,dn("projectsTitle").textContent=b?b.name:"Projects",dn("projectIntro").textContent=b?"Opening an older model keeps the default unchanged.":"Choose a home to explore. Your designs stay in this browser.",v||r.replaceChildren(),a.textContent="Loading…";const S=dn("moreProjects");S.hidden=!0,S.textContent="Show more";try{const y=b?await wf(b.id,v,p):await Sf(v,p);if(p.aborted)return;for(const m of y.items)r.append(b?d(b,m):d(m));S.hidden=!y.nextCursor,S.onclick=()=>f(b,y.nextCursor),a.textContent=r.children.length?"":"No projects available."}catch{if(p.aborted)return;a.textContent="Could not load this list. Check the connection to your Mac.",S.textContent="Retry",S.hidden=!1,S.onclick=()=>f(b)}}o.onclick=()=>f();function g(){s.showModal(),f()}return s.querySelector("[data-close]").onclick=()=>s.close(),{show:g,openRevision:u}}function Hy(i,e,t,n){const s=i.projectName;if(document.title=s+" · House Studio",i.snapshot)return dn("chooseProject").hidden=!0,dn("projectName").textContent=s,()=>n("This walkthrough includes only this revision.");const{show:r,openRevision:a}=Lf(i,e,t,n),o=dn("chooseProject");return o.title="Projects · "+s+" · "+Cr(i.revision),o.setAttribute("aria-label",o.title),dn("projectName").textContent=s+(i.revision===i.activeRevision?"":" · "+Cr(i.revision)),o.onclick=()=>{e.stop(),e.menu(!1),r()},a}const kh="house-studio-designs",Oh=["projectId","revision","designId"],Wy=["projectId","updatedAt","revision","designId"];function Ll(i){return typeof i.projectId=="string"&&typeof i.revision=="string"&&ts(i)&&typeof i.designId=="string"&&/^[\w-]{1,80}$/.test(i.designId)}function Uo(i){if(!Ll(i))throw Error("Invalid design address");return[i.projectId,i.revision,i.designId]}function If(i,e){return i==="autosave"?e===null:typeof e=="string"&&!!e.trim()}function qy({projectId:i,revision:e,designId:t},n){const{name:s,design:r}=n;if(!If(t,s))throw Error("Invalid design name");if(!Pl(r))throw Error("Invalid design");const a=new Set([...Object.values(r.colors),...r.pieces.flatMap(o=>Object.values(o.colors))]);return{projectId:i,revision:e,designId:t,name:s,tag:Af(),updatedAt:new Date(Date.now()).toISOString(),pieceCount:r.pieces.length,colorCount:a.size,swatches:[...a].slice(0,4),...Dl(n.thumbnail)?{thumbnail:n.thumbnail}:{}}}function Hc(i){return new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error)})}async function Fo(i,e,t){const n=i.transaction(["records","summaries"],e),s=new Promise((r,a)=>{n.oncomplete=()=>r(),n.onabort=()=>a(n.error??Error("Save interrupted"))});try{const[r]=await Promise.all([t(n),s]);return r}catch(r){try{n.abort()}catch{}throw r}}function Nf(i){return typeof i=="string"&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(i)&&Number.isFinite(Date.parse(i))&&new Date(i).toISOString()===i}function Wc(i){return i&&!("design"in i)&&Ll(i)&&If(i.designId,i.name)&&typeof i.tag=="string"&&!!i.tag&&Nf(i.updatedAt)&&Number.isSafeInteger(i.pieceCount)&&i.pieceCount>=0&&Number.isSafeInteger(i.colorCount)&&i.colorCount>=0&&Array.isArray(i.swatches)&&i.swatches.length===Math.min(4,i.colorCount)&&i.swatches.every(e=>typeof e=="string"&&/^#[0-9a-f]{6}$/i.test(e))}async function ko(i,e){const[t,n]=await Promise.all([Hc(i.objectStore("summaries").get(e)),Hc(i.objectStore("records").get(e))]);if(!t&&!n)return null;if(!t||!Wc(t)||!n||t.tag!==n.tag||!Pl(n.design)||n.design.pieces.length!==t.pieceCount)throw Error("Incomplete design");return{...t,design:n.design}}function Xy(i,e,t){const{projectId:n,revision:s,designId:r,tag:a}=e;i.objectStore("records").put({projectId:n,revision:s,designId:r,tag:a,design:t}),i.objectStore("summaries").put(e)}function jy(i,e){const{limit:t=20,cursor:n}=e;if(typeof i!="string"||!bf.test(i))throw Error("Invalid project");if(!Number.isInteger(t)||t<1||t>100)throw Error("Invalid page size");if(n===void 0)return{limit:t,range:IDBKeyRange.bound([i],[i,[]])};if(typeof n!="string")throw Error("Invalid design cursor");const s=JSON.parse(atob(n));if(!Array.isArray(s)||s.length!==4||s[0]!==i||!Nf(s[1])||!Ll({projectId:i,revision:s[2],designId:s[3]}))throw Error("Invalid design cursor");return{limit:t,range:IDBKeyRange.bound([i],s,!1,!0)}}class Ky{constructor(e){this.db=e}close(){this.db.close()}async list(e,t={}){const{limit:n,range:s}=jy(e,t),a=this.db.transaction("summaries").objectStore("summaries").index("recent").openCursor(s,"prev"),o=[];let c=null;return await new Promise((l,u)=>{a.onerror=()=>u(a.error),a.onsuccess=()=>{const h=a.result;if(!h)return l();const d=h.value;if(Wc(d)){if(o.length===n){const f=o[o.length-1];return c=btoa(JSON.stringify([f.projectId,f.updatedAt,f.revision,f.designId])),l()}o.push(d)}h.continue()}}),{items:o,nextCursor:c}}async load(e){const t=Uo(e);return Fo(this.db,"readonly",n=>ko(n,t))}async save(e,t,n){const s=structuredClone(t.design),r=qy(e,{...t,design:s});if(!Wc(r))throw Error("Invalid design summary");const a=Uo(r),o=()=>Fo(this.db,"readwrite",async c=>{const l=await ko(c,a);if(((l==null?void 0:l.tag)??null)!==n)throw new Rr;return Xy(c,r,s),r});try{return await o()}catch(c){if(!(c instanceof DOMException&&c.name==="QuotaExceededError"&&r.thumbnail))throw c;return delete r.thumbnail,o()}}async remove(e,t){const n=Uo(e);if(e.designId==="autosave")throw Error("Cannot delete current work");return Fo(this.db,"readwrite",async s=>{const r=await ko(s,n);if(!r||r.tag!==t)throw new Rr;s.objectStore("records").delete(n),s.objectStore("summaries").delete(n)})}}async function Yy(i){const e=indexedDB.open(i?kh+":"+i:kh,1);e.onupgradeneeded=()=>{const n=e.result;n.createObjectStore("records",{keyPath:Oh}),n.createObjectStore("summaries",{keyPath:Oh}).createIndex("recent",Wy)};const t=await Hc(e);return t.onversionchange=()=>t.close(),new Ky(t)}function Uf(i,e,t){return i.data.ground.height(e,t,i.elevation,.12)}function Ds(i,e){if(e.parent)return!0;const[t,,n]=e.p,s=Uf(i,t,n);if(!Number.isFinite(s))return!1;const r=i.catalog.get(e.source),a=r.positionGLTF[1],o=r.support?0:a-Al(i.data.nav.floors,a).elevation;if(r.wallMounted||o>.065)e.p[1]=s+o;else{const c=!e.source.endsWith("_rug")&&i.placements.find(l=>l.id!==e.id&&l.source.endsWith("_rug")&&Math.abs(l.y-s)<.04&&oi(l,t,n)<0);e.p[1]=c?c.top:s}return!0}function Jy(i,e){for(const t of[-1,1])for(const n of[-1,1]){const s=e.x+t*e.hw*e.c+n*e.hd*e.s,r=e.z-t*e.hw*e.s+n*e.hd*e.c;if(!Number.isFinite(Uf(i,s,r)))return!1}return!0}function Zy(i,e){if(i.overhead)return!0;const{x:t,y:n,z:s}=i.eye.position;if(!zs([e],t,n-i.data.nav.eyeHeight,s))return!1;const r=e.x-t,a=e.z-s,o=js(t+r/2,n-.01,s+a/2,Math.hypot(r,a),.02,.02,Math.atan2(-a,r));return!i.walls.some(c=>ui(c,o))}function Bh(i,e,t,n){const{size:s}=i.catalog.get(e.source),r=new F;i.camera.updateMatrixWorld();const a=.92+2*r.copy(i.center).project(i.plan).x;let o=1/0,c;for(let l=0;l<=196;l++){const u=l*2.4,h=.19*Math.sqrt(l),d=t.x+Math.cos(u)*h,f=t.z+Math.sin(u)*h;if(n&&!Pi(d,f,n.polygon))continue;const g=[d,0,f];if(!Ds(i,{...e,p:g}))continue;const b=js(d,g[1],f,...s,e.angle);if(i.walls.some(m=>ui(b,m))||!Zy(i,b)||!Jy(i,b)||i.placements.some(m=>m.source===e.source&&Math.abs(m.y-b.y)<.05&&Math.hypot(m.x-d,m.z-f)<.05))continue;const p=i.placements.some(m=>ui(b,m));r.set(d,(b.y+b.top)/2,f).project(i.camera);const S=r.x>-.92&&r.x<a&&Math.abs(r.y)<.9&&Math.abs(r.z)<1,y=(p?2:0)+(S?0:1);if(y<o&&(c=g,o=y,!y))break}return c?(e.p=c,!0):!1}function qc(i,e,t){const n=i.design.pieces,s=n.find(S=>S.id===t),[r,a]=i.catalog.get(s.source).size,o=S=>js(...S.p,...i.catalog.get(S.source).size,S.angle),c=n.filter(S=>S.parent===t&&S.id!==e.id).map(o),l=o(e),u=S=>S.hw*Math.abs(S.c)+S.hd*Math.abs(S.s),h=S=>S.hd*Math.abs(S.c)+S.hw*Math.abs(S.s),d=Math.max(0,r/2-u(l)-.025),f=Math.max(0,a/2-h(l)-.025),g=vt.clamp(l.x,-d,d),b=vt.clamp(l.z,-f,f);e.parent=t,e.p=[g,l.y,b];function v(S,y,m){return l.x=vt.clamp(S,-d,d),l.z=vt.clamp(y,-f,f),c.some(x=>ui(l,x,m))?!1:(e.p=[l.x,l.y,l.z],!0)}if(v(g,b))return;if(/_(sofa|bed)$/.test(s.source)){const S=s.source.endsWith("_sofa")?r>a:r<a,y=S?"x":"z",m=S?u:h,x=S?g:b,_=(S?r:a)/2,w=[];let M=-_;for(const A of c.sort((P,C)=>P[y]-C[y]))w.push((M+A[y]-m(A))/2),M=A[y]+m(A);w.push((M+_)/2),w.sort((A,P)=>Math.abs(A-x)-Math.abs(P-x));const E=s.source.endsWith("_sofa")&&e.source.endsWith("_pillow");for(const A of E?[void 0,.01]:[void 0])for(const P of w)if(v(S?P:g,S?b:P,A))return}let p=!1;for(let S=1;S<=18;S++)for(let y=0;y<24;y++){const m=y*Math.PI/12;if(v(g+Math.cos(m)*S*.03,b+Math.sin(m)*S*.03,-.01))return;!p&&S===2&&Math.hypot(l.x-g,l.z-b)>.04&&(e.p=[l.x,l.y,l.z],p=!0)}}function $y(i,e,t,n){const s=e.positionGLTF[1]-i.catalog.get(e.support).positionGLTF[1];let r=1/0,a;for(const o of i.placements){if(o.source!==e.support||o.parent||Math.abs(o.y-i.elevation)>=1.3||!i.nodes.get(o.id).visible)continue;const l=i.plane(t,n,o.y+s);if(!l||oi(o,l.x,l.z)>.02)continue;const u=l.distanceToSquared(i.camera.position);u<r&&(r=u,a={support:o,point:l})}return a}function Qy(i,e){const t=i.w,n=document.getElementById("catalog"),s=document.getElementById("dropHint");let r,a=!1;function o(){var d;const{item:u}=r;let h=(d=t.templates.get(u.id))==null?void 0:d.clone();if(h)for(const f of t.data.items)f.support===u.id&&h.add(t.templates.get(f.id).clone());else{const[f,g,b]=u.size,v=new Ni(f,b,g).translate(0,b/2,0);h=new xt(v,new Ci({color:3650450,transparent:!0,opacity:.42})),h.userData.itemId=u.id,r.placeholder=!0,t.stream.request(u.id)}r.root=h,a=!0,document.getElementById("app").classList.add("placing"),s.hidden=!1,s.textContent=u.support?"Drag onto its support or the floor":"Drag onto the floor",s.classList.remove("warn")}function c(u){const{root:h,item:d}=r;r.drop=null,h.removeFromParent(),t.dirty=!0;const f=document.elementFromPoint(u.clientX,u.clientY),g=f===t.canvas,b=g&&d.support&&$y(t,d,u.clientX,u.clientY),v=(b==null?void 0:b.point)??(g?t.plane(u.clientX,u.clientY,t.elevation):null),p={p:v==null?void 0:v.toArray(),source:d.id,parent:null};if(!v||!b&&!Ds(t,p)){s.textContent=f===t.canvas?"Move over a floor":"Drag into the room · Release here to cancel",s.classList.remove("warn");return}const S=b==null?void 0:b.support,y=S?t.nodes.get(S.id):t.scene;if(S){const x=y.worldToLocal(v);p.p=[x.x,d.positionGLTF[1]-t.catalog.get(d.support).positionGLTF[1],x.z],qc(t,p,S.id)}y.add(h),h.position.fromArray(p.p),h.updateMatrixWorld(!0);const m=t.feedback(void 0,h);s.classList.toggle("warn",!!m),s.textContent=m?m+" · Release to place":S?"Attach to "+S.name:"Release to place",r.drop=p}function l(u,h=!1){if(!r||(u==null?void 0:u.pointerId)!=null&&r.id!==u.pointerId)return;const{root:d,item:f}=r;clearTimeout(r.hold),h&&(a=!0),d&&(h||c(u),d.removeFromParent(),t.dirty=!0,document.getElementById("app").classList.remove("placing"),s.hidden=!0,r.placeholder&&(d.geometry.dispose(),d.material.dispose()),r.drop&&!h&&i.add(f,r.drop)),r=null}n.addEventListener("pointerdown",u=>{if(!u.isPrimary||u.button!==0)return;const h=u.target.closest("[data-add]");a=!1,h&&(e(),h.setPointerCapture(u.pointerId),r={item:t.catalog.get(h.dataset.add),id:u.pointerId,x:u.clientX,y:u.clientY,immediate:u.pointerType!=="touch"||!!u.target.closest("svg")},r.immediate||(r.hold=setTimeout(o,320)))}),n.addEventListener("pointermove",u=>{if(u.pointerId===(r==null?void 0:r.id)){if(!r.root){if(Math.hypot(u.clientX-r.x,u.clientY-r.y)<7)return;if(!r.immediate)return l(u,!0);o()}c(u)}}),n.addEventListener("touchmove",u=>{r!=null&&r.root&&u.cancelable&&u.preventDefault()},{passive:!1}),n.addEventListener("pointerup",u=>l(u)),n.addEventListener("pointercancel",u=>l(u,!0)),n.addEventListener("lostpointercapture",u=>l(u,!0)),n.addEventListener("click",u=>{a&&u.detail&&(u.preventDefault(),u.stopPropagation()),a=!1},!0),document.addEventListener("pointerdown",u=>{r&&r.id!==u.pointerId&&l(null,!0)},!0),window.addEventListener("blur",()=>l(null,!0)),window.addEventListener("keydown",u=>{r&&(u.code==="Escape"&&l(null,!0),u.stopImmediatePropagation(),u.preventDefault())},!0)}const Ff=[[-3,-1],[3,1],[-1,3],[1,-3]],en=Ff.length;function eM(i){let e,t,n=!!(i.fenceSync&&i.clientWaitSync);function s(){e&&!i.isContextLost()&&i.deleteSync(e),e=null}return{ready(){if(!e)return!0;try{const r=i.clientWaitSync(e,0,0);if(r===i.TIMEOUT_EXPIRED&&performance.now()-t<250)return!1;n=r===i.ALREADY_SIGNALED||r===i.CONDITION_SATISFIED}catch{n=!1}return s(),!0},mark(){if(n){s();try{e=i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0),e&&i.flush(),t=performance.now()}catch{n=!1,s()}}},clear:s}}function tM(i,e,t,n){const[s,r]=Ff[e-1],a=i.projectionMatrix,o=a.elements,c=i.isPerspectiveCamera?8:12,l=o[c],u=o[c+1];o[c]+=s/(4*t.x),o[c+1]+=r/(4*t.y),i.projectionMatrixInverse.copy(a).invert();try{n()}finally{o[c]=l,o[c+1]=u,i.projectionMatrixInverse.copy(a).invert()}}const Ls={uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},Yi=12;let zh;function nM(i){try{zh??(zh=new WebAssembly.Module(Uint8Array.from(atob("AGFzbQEAAAABNwhgAn9/AX9gAX8Bf2ADfX19AXxgAX8BfGAEf39/fwBgAn9/AGAGf39/f3x8AGAGf39/f3x/AX8DCQgAAQIDBAUGBwUDAQABBykEBm1lbW9yeQIABmJvdW5kcwAEB21lYXN1cmUABglwYXJ0aXRpb24ABwqYBAgKACAAIAFBBGxqCwsAQYADIABBMGxqCw0AIAC7IAG7oCACu6ALEwAgACoCACAAKgIQIAAqAiAQAgu6AQMBfwV9A3xB0AIrAwC2IQhB2AIrAwC2IQlB4AIrAwAhCkHoAisDACELAkADQCABIAJPDQEgACABEAAoAgAQASADEAAhBCAEKgIAIQUgBCoCECEGIAQqAiAhByAIIAUgBiAHlpaWIQggCSAFIAYgB5eXlyEJIAUgBiAHEAIhDCAKIAykIQogCyAMpSELIAFBAWohAQwACwtB0AIgCLs5AwBB2AIgCbs5AwBB4AIgCjkDAEHoAiALOQMAC0EBA30gASoCACECIAEqAhAhAyABKgIgIQQgACAAKgIwIAIgAyAElpaWOAIwIAAgACoCwAEgAiADIASXl5c4AsABC4IBAgN/AXwCQANAIAEgAk8NASAAIAEQACgCABABIQYgBiADEAAQAyEJRAAAAAAAACZAIAkgBKEgBaKk/AMhByAHQQRsIQggCCAIKAIAQQFqNgIAIAdBDGwhCCAIIAYQBSAIQQRqIAZBBGoQBSAIQQhqIAZBCGoQBSABQQFqIQEMAAsLC1sBA38CQANAIAEgAk8NASAAIAEQACEGIAYoAgAhCCAIEAEgAxAAEAMgBGMEQCAAIAUQACEHIAYgBygCADYCACAHIAg2AgAgBUEBaiEFCyABQQFqIQEMAAsLIAUL"),t=>t.charCodeAt(0))));const e=new WebAssembly.Instance(zh).exports;return e.memory.grow(Math.ceil(i/65536)-1),e}catch{}}function iM(i){const e=384+i*48,t=e+i*4,n=nM(t),s=(n==null?void 0:n.memory.buffer)??new ArrayBuffer(t),r={base:e,wasm:!!n,counts:new Uint32Array(s,0,Yi),lower:new Float32Array(s,48,Yi*3),upper:new Float32Array(s,192,Yi*3),bounds:new Float64Array(s,336,4),raw:new Float32Array(s,384,i*12),order:new Uint32Array(s,e,i)};return r.kernel=n??sM(r),r}function sM({raw:i,order:e,bounds:t,counts:n,lower:s,upper:r}){return{bounds(a,o,c,l){let[u,h,d,f]=t;for(let g=o;g<c;g++){const b=e[g]*12+l,v=i[b],p=i[b+4],S=i[b+8];u=Math.min(u,v,p,S),h=Math.max(h,v,p,S);const y=v+p+S;d=Math.min(d,y),f=Math.max(f,y)}t[0]=u,t[1]=h,t[2]=d,t[3]=f},measure(a,o,c,l,u,h){for(let d=o;d<c;d++){const f=e[d]*12,g=f+l,b=i[g]+i[g+4]+i[g+8],v=Math.min(Yi-1,Math.floor((b-u)*h));n[v]++;for(let p=0;p<3;p++){const S=v*3+p,y=i[f+p],m=i[f+p+4],x=i[f+p+8];s[S]=Math.min(s[S],y,m,x),r[S]=Math.max(r[S],y,m,x)}}},partition(a,o,c,l,u,h){for(let d=o;d<c;d++){const f=e[d],g=f*12+l;i[g]+i[g+4]+i[g+8]<u&&(e[d]=e[h],e[h++]=f)}return h}}}const Li=24e4,rr=2048,Ss=8192;function Gh(i){return i&&(i.walkthroughGround||i.browserCeiling||i.floorId==="roof")}function Vh(i,e){const t=[],n=[];let s=0;if(i==null||i.traverseVisible(r=>{var d;if(!r.isMesh||r.material.transparent||!r.material.visible||/^(Warm luminaire lens|Bathroom diffuse LED)$/.test(r.material.name))return;const{index:a,attributes:o,drawRange:c}=r.geometry,l=c.start,u=Math.floor(Math.min(c.count,(a??o.position).count-l)/3);if(u<=0)return;(e&&(r.material.userData.wallId||Gh(r.userData)||Gh((d=r.parent)==null?void 0:d.userData))?t:n).push({mesh:r,start:l,count:u}),s+=u}),e){const r=(a,o)=>(a.mesh.userData.traceSlot??0)-(o.mesh.userData.traceSlot??0);t.sort(r),n.sort(r)}return{ordered:t.concat(n),total:s}}function*rM(i,e){const{position:t}=i.geometry.attributes,n=new Float32Array(3*t.count),s=e&&new Map,r=new F;i.updateWorldMatrix(!0,!1);for(let a=0;a<t.count;a++){if((a&2047)===0&&(yield),r.fromBufferAttribute(t,a).applyMatrix4(i.matrixWorld),e){const o=Math.round(r.x/e),c=Math.round(r.y/e),l=Math.round(r.z/e);if(Math.max(Math.abs(o),Math.abs(c),Math.abs(l))<65536){const u=(o*131072+c)*131072+l,h=s.get(u);h===void 0?s.set(u,a):r.fromArray(n,3*h)}}r.toArray(n,a*3)}return n}function*Hh(i,e,t,n){const s=t.length/12;let r=0,a=Li*20;const o=new F,c=new F,l=new F;for(const{mesh:u,count:h,start:d}of i){const f=u.geometry.attributes.position.count;if(f>3*Li||h+f>a)continue;const g=e&&h>500;if(!g&&r+h>s)continue;a-=h+f;const b=yield*rM(u,g?e:0),{material:v,geometry:{index:p}}=u,S=v.color.clone().multiplyScalar(1-(v.metalness??0));v.map&&n&&S.multiply(v.mean??n(v.map));const y=r;for(let m=0;m<h;m++){(m&2047)===0&&(yield);const x=d+m*3;if(o.fromArray(b,3*(p?p.getX(x):x)),c.fromArray(b,3*(p?p.getX(x+1):x+1)),l.fromArray(b,3*(p?p.getX(x+2):x+2)),o.equals(c)||c.equals(l)||l.equals(o))continue;if(r===s){r=y;break}const _=r++*12;o.toArray(t,_),c.toArray(t,_+4),l.toArray(t,_+8),t[_+3]=S.r,t[_+7]=S.g,t[_+11]=S.b}}return r}function aM({counts:i,lower:e,upper:t,kernel:n,base:s}){const r=new Float64Array(Yi-1),a=new F,o=new F,c=new F;function l(u){a.setScalar(1/0),o.setScalar(-1/0);let h=0;for(let d=0;d<r.length;d++){const f=u?Yi-1-d:d;h+=i[f],a.min(c.fromArray(e,f*3)),o.max(c.fromArray(t,f*3));const{x:g,y:b,z:v}=c.subVectors(o,a),p=h<2?1/0:h*(g*b+b*v+g*v);u?r[f-1]+=p:r[f]=p}}return function*(h,d,f,g,b){i.fill(0),e.fill(1/0),t.fill(-1/0);for(let v=h;v<d;v+=Ss)v>h&&(yield),n.measure(s,v,Math.min(d,v+Ss),f,g,b);return l(!1),l(!0),r}}const kf=1213419521,ri=5;function oM(i){if(!(i instanceof ArrayBuffer)||i.byteLength%4||i.byteLength<ri*4)return;const e=new Uint32Array(i),[t,n,,s,r]=e;if(t===kf&&n<=Li*20&&s<=Li&&r<=s&&e.length===ri+s+r)return e}function*cM(i,e){const t=new Uint32Array(i.buffer,i.byteOffset,e*12);let n=2166136261;for(let s=0;s<t.length;s+=4){(s&65535)===0&&(yield);for(let r=0;r<3;r++)n=Math.imul(n^t[s+r],16777619)}return n>>>0}function*lM(i,e,t,n,s){if(!i||i[3]!==e)return 0;const r=new Uint8Array(e);for(let l=0;l<e;l++){(l&8191)===0&&(yield);const u=i[ri+l];if(u>=e||r[u])return 0;r[u]=1}s.set(i.subarray(ri,ri+e));let a=e,o=0;const c=new Uint32Array(64);for(let l=i[4]-1;l>=0;l--){(l&2047)===0&&(yield);const u=i[ri+e+l],h=l*8;if(u>5||u>a||!u&&o<2||u&&o===c.length)return 0;const d=(l+1)*8,f=u?0:c[--o]*8;t[h+3]=u?a-u+1:0,t[h+7]=u||c[o-1];for(let g=0;g<3;g++){if(!u){t[h+g]=Math.min(t[d+g],t[f+g]),t[h+4+g]=Math.max(t[d+4+g],t[f+4+g]);continue}let b=1/0,v=-1/0;for(let p=a-u;p<a;p++){const S=s[p]*12+g;b=Math.min(b,n[S],n[S+4],n[S+8]),v=Math.max(v,n[S],n[S+4],n[S+8])}t[h+g]=b-5e-5,t[h+4+g]=v+5e-5}u&&(c[o++]=l+1),a-=u}return o===1&&!a?i[4]:0}function*uM(i,e,t,n,s){const{raw:r,order:a,kernel:o,base:c,bounds:l}=i;for(let y=0;y<e;y++)a[y]=y;const u=new Float32Array(Math.max(1,Math.ceil(5*e/rr))*rr*4),h=aM(i),d=[0,0,0],f=[0,0,0];let g=0;function*b(y,m,x){const _=g++*8;u[_+3]=0,(g&511)===0&&(yield);let w=0,M=0,E=-1;for(let P=0;P<3;P++){l[0]=l[2]=1/0,l[1]=l[3]=-1/0;for(let D=y;D<m;D+=Ss)D>y&&(yield),o.bounds(c,D,Math.min(m,D+Ss),P);u[_+P]=l[0]-5e-5,u[_+P+4]=l[1]+5e-5;const C=l[2],I=l[3];d[P]=C,f[P]=I-C,I-C>E&&(E=I-C,w=P,M=(C+I)*.5)}if(m-y<=5){u[_+3]=y+1,u[_+7]=m-y;return}if(x<26&&m-y>=16){let P=1/0;for(let C=0;C<3;C++){if(f[C]<1e-5)continue;const I=Yi/f[C],D=yield*h(y,m,C,d[C],I);for(let L=0;L<D.length;L++)D[L]>=P||(P=D[L],w=C,M=d[C]+(L+1)/I)}}let A=y;if(x<28&&E>0)for(let P=y;P<m;P+=Ss)P>y&&(yield),A=o.partition(c,P,Math.min(m,P+Ss),w,M,A);(A-y<2||m-A<2)&&(A=y+m>>>1),yield*b(y,A,x+1),yield*b(A,m,x+1),u[_+7]=g}const v=yield*cM(r,t);t&&(s==null?void 0:s[2])===v&&(g=yield*lM(s,t,u,r,a));const p=g>0;if(t&&!p){for(let y=0;y<t;y++)a[y]=y;yield*b(0,t,0),s=new Uint32Array(ri+t+g),s.set([kf,n,v,t,g]),s.set(a.subarray(0,t),ri);for(let y=0;y<g;y++)(y&8191)===0&&(yield),s[ri+t+y]=u[y*8+3]?u[y*8+7]:0}e>t&&(yield*b(t,e,0));for(let y=0;y<e;y++){(y&2047)===0&&(yield);const m=a[y]*12,x=g*8+y*12;for(let _=0;_<12;_++)u[x+_]=r[m+_];for(let _=0;_<3;_++)u[x+4+_]-=u[x+_],u[x+8+_]-=u[x+_]}const S=Math.max(1,Math.ceil((g*2+e*3)/rr));return{data:u.subarray(0,rr*S*4),width:rr,height:S,nodes:g,triangles:e,wasm:i.wasm,plan:t?s.buffer:null,reused:p}}function la(i){return i<=Li?0:Math.min(.05,.006*i/Li)}function*Wh(i,e,t,n){const s=Vh(i.fixed,!0),r=Vh(i.furniture,!1),a=s.total+r.total,o=iM(Math.min(a,Li)),{raw:c}=o,l=oM(t),u=(l==null?void 0:l[1])??Math.min(Li*20,r.total),h=yield*Hh(s.ordered,la(s.total+u),c,e),d=yield*Hh(r.ordered,la(a),c.subarray(h*12),e),f=yield*uM(o,h+d,h,u,l);return l&&!f.reused&&la(s.total+u)!==la(a)?null:f}async function hM(i,e,t,n){return await qh(Wh(i,t,n),e)??qh(Wh(i,t),e)}async function qh(i,e){var c;const t=(c=globalThis.scheduler)!=null&&c.yield?null:new MessageChannel;let n=!1,s,r;function a(){r==null||r(),r=void 0}function o(){n=!1,a()}t&&(t.port1.onmessage=o),e.addEventListener("abort",a);try{for(;;){e.throwIfAborted();const l=performance.now()+(n?8:5);do{const u=i.next();if(u.done)return u.value}while(performance.now()<l);await new Promise(u=>{var h;r=u,s=(h=globalThis.requestAnimationFrame)==null?void 0:h.call(globalThis,a),!n&&(n=!0,t?t.port2.postMessage(null):globalThis.scheduler.yield().then(o,o))}),s!==void 0&&cancelAnimationFrame(s)}}finally{e.removeEventListener("abort",a),t==null||t.port1.close(),t==null||t.port2.close()}}function Xh(i){let e=4194304;const t=new TransformStream({transform(n,s){if(e-=n.byteLength,e<0)throw Error("Oversized lighting plan");s.enqueue(n)}});return new Response(i.pipeThrough(t)).arrayBuffer()}async function dM({files:i,root:e,snapshot:t}){var s;const n=t&&(i==null?void 0:i.find(r=>r.startsWith("trace-")));if(!n||!((s=globalThis.crypto)!=null&&s.subtle))return null;try{const r=await fetch(e+n,{priority:"low",signal:AbortSignal.timeout(5e3)});if(!r.ok)return null;let a=await Xh(r.body);const o=new Uint8Array(a);o[0]===31&&o[1]===139&&(a=await Xh(new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"))));const c=new Uint8Array(await crypto.subtle.digest("SHA-256",a)),l=Array.from(c,u=>u.toString(16).padStart(2,"0")).join("");return n==="trace-"+l+".bin.gz"?a:null}catch{return null}}const hr=.05,Pr=4.6,Of=2.4,vr=new li(1,1,Zi);vr.compareFunction=Dr;vr.needsUpdate=!0;const fM=`
  uniform highp sampler2DShadow fixtureDepth;
  uniform float fixtureTile[NUM_POINT_LIGHTS];

  float fixtureVisibility(float tile, vec3 toLight, vec3 face) {
    #ifdef STUDIO_BACKLIGHT
      if (dot(toLight, face) < 0.) face = -face;
    #endif
    vec3 delta = (toLight - .014 * face) * mat3(viewMatrix);
    if (delta.y < ${hr}) return 1.;
    vec2 p = delta.xz * vec2(-1., 1.) / (${Of} * delta.y);
    float edge = max(abs(p.x), abs(p.y));
    if (edge >= .98) return 1.;
    vec2 texel = 1. / vec2(textureSize(fixtureDepth, 0));
    vec2 uv = .5 + .5 * p;
    uv.x = (tile - 1. + uv.x) * texel.x / texel.y;
    float z = ${Pr/(Pr-hr)} * (1. - ${hr} / max(${hr}, delta.y - .009));
    float lit = texture(fixtureDepth, vec3(uv, z));
    return mix(lit, 1., smoothstep(.8, .98, edge));
  }
`;function pM(i,e,t,n){const s=t?384:512,r=new Array(t?2:3),a=new Float32Array(n),o={value:vr};let c=[],l,u=!1;const h=new jt(2*Math.atan(Of)*180/Math.PI,1,hr,Pr);h.rotation.x=-Math.PI/2,h.layers.enableAll();const d=new Xd({side:sn,colorWrite:!1}),f=new Gs,g=new Ke,b=new Gt;function v(y){c=y;for(let m=0;m<a.length;m++)a[m]=c[m]?r.indexOf(c[m])+1:0}function p(){r.fill(null),a.fill(0),o.value=vr}function S(){var P;const y=c.slice(0,r.length);if(u||y.every(C=>r.includes(C)))return;const m=i.getRenderTarget(),{background:x,overrideMaterial:_}=e,{autoClear:w}=i,M=i.shadowMap.needsUpdate,E=[],A=[];try{if(!l){const C=s*r.length,I=new li(C,s,Zi);I.compareFunction=Dr,I.minFilter=I.magFilter=Tt,l=new Lt(C,s,{depthTexture:I}),l.scissorTest=!0}i.autoClear=!0,i.shadowMap.needsUpdate=!1,e.background=null,e.overrideMaterial=d,e.traverseVisible(C=>{!C.isMesh&&!C.isLine&&!C.isPoints||(!C.castShadow||/^(Warm luminaire lens|Bathroom diffuse LED)$/.test(C.material.name)?(E.push(C),C.visible=!1):!C.children.length&&!C.isInstancedMesh&&A.push(C))});for(const C of y){if(r.includes(C))continue;const I=r.findIndex(D=>!y.includes(D));l.viewport.set(I*s,0,s,s),l.scissor.copy(l.viewport),h.position.copy(C.center),h.updateMatrixWorld(),f.setFromProjectionMatrix(g.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse));for(const D of A)D.geometry.boundingBox||D.geometry.computeBoundingBox(),b.copy(D.geometry.boundingBox).applyMatrix4(D.matrixWorld),D.visible=b.distanceToPoint(h.position)<=Pr&&f.intersectsBox(b);i.setRenderTarget(l),i.render(e,h),r[I]=C}o.value=l.depthTexture,v(c)}catch(C){u=!((P=i.getContext)!=null&&P.call(i).isContextLost()),p(),o.value=vr,l==null||l.dispose(),console.warn("Using unshadowed fixtures",C)}finally{for(const C of E)C.visible=!0;for(const C of A)C.visible=!0;e.overrideMaterial=_,e.background=x,i.autoClear=w,i.shadowMap.needsUpdate=M,i.setRenderTarget(m)}}return{select:v,capture:S,invalidate:p,uniforms:{fixtureTile:{value:a},fixtureDepth:o}}}function mM(i,e){const t=i.map(({floor:s,position:r})=>({floor:s,center:new F().fromArray(r),bounds:new Gt})),n=new F;return e.traverse(s=>{var c;if(!s.isMesh||s.material.name!=="Warm luminaire lens")return;const r=s.userData.floorId??((c=s.parent)==null?void 0:c.userData.floorId),a=t.filter(l=>l.floor===r);if(!a.length)return;s.updateWorldMatrix(!0,!1);const{position:o}=s.geometry.attributes;for(let l=0;l<o.count;l++){n.fromBufferAttribute(o,l).applyMatrix4(s.matrixWorld);let u,h=.55**2;for(const d of a){const f=n.distanceToSquared(d.center);f<h&&(h=f,u=d)}u&&(u.bounds.expandByPoint(n),u.material=s.material)}}),t.map(({floor:s,center:r,bounds:a,material:o})=>{const{x:c,y:l,z:u}=a.getSize(new F),h=Math.min(c,u)>.01,d=Math.max(c,u),f=h&&l>.6*d,g=f?0:h&&d>.18?.75:1,b=new F(h?c/2:.06,0,0),v=new F(0,0,h?u/2:.06);f||(r.y=h?a.min.y-.008:r.y-.013);const p=o==null?void 0:o.emissive,S=p&&Math.max(p.r,p.g,p.b),y=S?p.clone().multiplyScalar(1/S).getHex():16762519,x=(S?vt.clamp(Math.sqrt(S*o.emissiveIntensity/3),.8,1.25):1)*(f?.8:h&&g===1?1.2:1);return{floor:s,center:r,inlet:r,area:1.4*x,u:b,v,beam:g,tint:y,strength:x}})}function gM(i,e,t){t&&Object.assign(i.uniforms,t.uniforms),i.uniforms.fixtureBeam={value:e};const n="getPointLightInfo( pointLight, geometryPosition, directLight );",s=nt.lights_fragment_begin.replace(n,`${n}
    directLight.color *= mix(1., max(0., dot(directLight.direction, viewMatrix[1].xyz)), fixtureBeam[ i ]);
    ${t?`if (fixtureTile[ i ] > 0. && directLight.visible)
      directLight.color *= fixtureVisibility(fixtureTile[ i ], pointLight.position - geometryPosition, geometryNormal);`:""}
    #ifdef STUDIO_BACKLIGHT
      reflectedLight.directDiffuse += diffuseColor.rgb *
        backScatter(geometryNormal, directLight.direction, min(directLight.color, vec3(5.)));
    #endif`).replace("#pragma unroll_loop_end",`#pragma unroll_loop_end
    #if defined(STUDIO_WINDOW_FIELD) && !defined(STUDIO_BACKLIGHT)
      // The window field already lights these surfaces. Count only part of
      // the unshadowed point fill, and less once we trace the actual pane.
      // Specular, the shadowed sun and direct backlighting stay independent.
      if (studioStill && openingShade > 0.) reflectedLight.directDiffuse *= mix(.12, .74, studioNight);
      else if (studioSingleWindow) reflectedLight.directDiffuse *= .38;
    #endif`);i.fragmentShader=`#if NUM_POINT_LIGHTS > 0
    uniform float fixtureBeam[NUM_POINT_LIGHTS];
    ${t?fM:""}
    #endif
`+i.fragmentShader.replace("#include <lights_fragment_begin>",s)}function vM(i){var f;const e=i==null?void 0:i.geometry,t=(f=e==null?void 0:e.attributes)==null?void 0:f.position;if(!t)return;const n=e.index,s=new Gt,r=new an,a=new an;let o=0;i.updateWorldMatrix(!0,!1);for(let g=0;g+2<(n??t).count;g+=3){const b=p=>n?n.getX(g+p):g+p;r.setFromAttributeAndIndices(t,b(0),b(1),b(2));for(const p of[r.a,r.b,r.c])s.expandByPoint(p.applyMatrix4(i.matrixWorld));const v=r.getArea();v>o&&(o=v,a.copy(r))}if(!o)return;const{a:c,b:l,c:u}=a,[h,d]=[c.clone().sub(l),l.clone().sub(u),u.clone().sub(c)].sort((g,b)=>g.lengthSq()-b.lengthSq());return{center:s.getCenter(new F),u:h.multiplyScalar(.5),v:d.multiplyScalar(.5)}}function bM(i,e,t){var h;const s=new Float32Array(512),r=new F(0,0,-2.5).applyMatrix4(e.matrixWorld),a=[];for(const d of i){if(!d)continue;const f=t?d:vM(d.mesh);if(!((h=f==null?void 0:f.center)!=null&&h.isVector3))continue;const{center:g,u:b=new F(.06,0,0),v=new F(0,0,.06)}=f,p=new F().crossVectors(b,v),S=4*p.length();if(S<1e-5||!Number.isFinite(Math.fround(S)))continue;const y=r.clone().sub(g),m=y.lengthSq(),x=f.beam??1,_=t?1-x*(1-Math.max(0,-y.normalize().y)):Math.abs(p.normalize().dot(y.normalize())),w=t?2.6*(f.strength??1):S,M=w*(.25+.75*_)/(1+S+m);M>0&&Number.isFinite(Math.fround(m))&&a.push({center:g,u:b,v,power:w,weight:M,beam:x,tint:f.tint})}const o=a.sort((d,f)=>f.weight-d.weight).slice(0,32);let c=0;for(const d of o)d.weight=Math.max(d.weight,o[0].weight*.001),c+=d.weight;let l=0,u=0;for(const[d,f]of o.entries()){const g=d*16;l+=f.weight;const b=Math.fround(l/c);f.center.toArray(s,g),f.u.toArray(s,g+4),f.v.toArray(s,g+8),s[g+3]=b,s[g+7]=f.power,s[g+11]=1/(b-u),t&&(new De(f.tint??16762519).toArray(s,g+12),s[g+15]=f.beam),u=b}return s}class xM extends xn{constructor(e){super(),this.sources=[],this.renderOrder=1e3,this.ink=new De,this.wire={value:!1},this.overlay=new At({uniforms:{wire:this.wire,ink:{value:this.ink}},transparent:!0,depthWrite:!1,side:sn,forceSinglePass:!0,polygonOffset:!0,polygonOffsetUnits:-1,vertexShader:`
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
        }`,...e&&{defines:{MASK:1},blending:ka,blendSrc:Ai,blendDst:wa,blendSrcAlpha:wa,blendDstAlpha:Ai}})}setMeshes(e,t=!1,n=!1){if(this.wire.value=t,this.ink.setHex(n?16751426:3797710).convertLinearToSRGB(),!(e.length===this.sources.length&&e.every((s,r)=>s===this.sources[r]))){this.clear(),this.sources=e;for(const s of e){const r=new xt(s.geometry,this.overlay);r.matrixWorld=s.matrixWorld,r.matrixWorldAutoUpdate=!1,r.layers=s.layers,r.renderOrder=this.renderOrder,this.add(r)}}}show(e){if(this.visible=e&&this.sources.length>0,!!this.visible)for(const[t,n]of this.sources.entries()){let s=!0;for(let r=n;r;r=r.parent)if(!r.visible){s=!1;break}this.children[t].visible=s}}}const Xc=`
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
`,Bf=`
  // The magnitude is eye depth. Its otherwise unused sign stores the
  // block's sampling decision for one complete eight-iteration cycle.
  vec4 lightAt(highp sampler2D lighting, ivec2 pixel) {
    vec4 s = texelFetch(lighting, pixel, 0);
    return vec4(s.rgb, abs(s.a));
  }
`,zf=`
  ${Bf}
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
`,_M=`
  varying vec2 vUv;
  uniform highp sampler2D tree, sceneDepth, history;
  uniform mat4 cameraWorld, inverseProjection;
  uniform int nodeCount, iteration;
  uniform vec3 sunDir, sunlight, environment;
  uniform bool evening, photo;
  uniform vec4 emitters[128];
  ${zf}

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
      bool miss = max(max(lo.x, lo.y), max(lo.z, 0.)) > min(min(hi.x, hi.y), min(hi.z, distanceLeft));
      bool branch = a.w == 0.;
      node = branch && miss ? int(b.w) : node + 1;
      if (branch || miss) continue;
      for (int j = 0; j < int(b.w); j++) {
        int index = 2 * nodeCount + 3 * (int(a.w) - 1 + j);
        vec3 v = fetchNode(index).xyz;
        vec3 e = fetchNode(index + 1).xyz, f = fetchNode(index + 2).xyz;
        vec3 h = cross(ray, f), s = origin - v;
        float det = dot(e, h);
        // Share one division for barycentric coordinates and distance.
        // Mask parallel rays in the same test without dividing by zero.
        bool parallel = abs(det) < 1e-10;
        vec3 k = cross(s, e);
        vec3 uvT = vec3(dot(s, h), dot(ray, k), dot(f, k)) / (parallel ? 1. : det);
        float t = uvT.z;
        if (parallel || min(uvT.x, uvT.y) < 0. || uvT.x + uvT.y > 1. || t <= .0005 || t >= distanceLeft) continue;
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
      // Keep both angular strides away from short cycles, including when
      // a late bounce is only sampled once per eight Walk iterations.
      const vec4 rotations = vec4(13.4256, 10.0529, 8.4054, 5.8388);
      rotation = rotations[depth];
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
  }`,yM=`
  uniform highp sampler2D lightMap;
  uniform bool photo;
  ${Bf}
  void main() {
    ivec2 dims = textureSize(lightMap, 0);
    ivec2 px = min(ivec2(gl_FragCoord.xy), dims - 1);
    vec4 center = lightAt(lightMap, px);
    float z = center.a;
    // Inverse depth varies linearly along a projected plane. Ignore
    // discontinuous derivatives at silhouettes.
    float inv = 1. / z;
    vec2 slope = vec2(dFdx(inv), dFdy(inv));
    if (length(slope) * z > .12) slope = vec2(0.);
    // A denser Photo estimate or a coarse phone grid needs less reach.
    int stride = photo || dims.x * dims.y < 50000 ? 2 : 4;
    vec3 sum = vec3(0.);
    float weight = 0.;
    for (int j = -3; j <= 3; j++) {
      for (int i = -3; i <= 3; i++) {
        ivec2 d = ivec2(i,j) * stride;
        ivec2 q = px + d;
        if (any(lessThan(q, ivec2(0))) || any(greaterThanEqual(q, dims))) continue;
        vec4 s = lightAt(lightMap, q);
        float dz = s.a - z + dot(slope, vec2(d)) * z * s.a;
        float w = exp(-.09 * float(i*i+j*j) - abs(dz) / (.009 + .004*z));
        // Keep a real light boundary even on a single flat surface.
        float contrast = length(s.rgb - center.rgb) / (.25 + length(center.rgb) + length(s.rgb));
        w *= 1. - smoothstep(.22, .55, contrast);
        sum += w * s.rgb;
        weight += w;
      }
    }
    gl_FragColor = vec4(sum / weight, z);
  }`,MM=`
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
  ${Xc}
  #undef colorMap
  ${zf}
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
    // Ease out before the previous frustum ends, even on a continuous plane.
    float edge = max(abs(clip.x), abs(clip.y)) / clip.w;
    confidence = .3 * (1. - smoothstep(.7, 1., edge)) * smoothstep(.9, 2.8, weight);
    vec3 value = clamp(sum / max(.001, weight), .12, 4.5);
    return daylight ? .03 + mix(vec3(luminance(value)), value, .7) : value;
  }
  vec3 reconstruction(float z, vec2 imageUV, vec2 slope) {
    ivec2 dims = textureSize(lightMap, 0);
    vec2 uv = imageUV * vec2(dims);
    vec3 sum = vec3(.03);
    float weight = .03;
    // The coarse denoiser handles broad noise. Only gather the nearest
    // 5 x 5 taps at display resolution, with a tighter falloff in Photo.
    const int radius = 2;
    float falloff = photo ? .15 : .10;
    if (!photo && blend < 1.) falloff -= .055 * localNoise(lightMap, ivec2(uv)) * (1. - blend);
    for (int j = -radius; j <= radius; j++) {
      for (int i = -radius; i <= radius; i++) {
        ivec2 px = clamp(ivec2(uv) + ivec2(i,j), ivec2(0), dims - 1);
        vec4 s = lightAt(lightMap, px);
        vec2 d = uv - vec2(px) - .5;
        float dz = s.a - z - dot(slope, d) * z * s.a;
        // Match the denoiser's plane tolerance. A wider depth range pulls
        // bright floor light onto the edges of thin legs at their feet.
        float w = exp(-falloff * dot(d,d) - abs(dz) / (.009 + .004*z));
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
      // Preserve a third of the interior sky fill through the transition.
      // Only modulate diffuse light, after material and contact occlusion.
      if (daylight) diffuse *= .66;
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
    if (reproject || blend < 1.) {
      vec3 start = texture2D(previousView, vUv).rgb;
      vec3 delta = gl_FragColor.rgb - start;
      // Limit the first preview step across depth discontinuities. The fresh
      // samples still fade all the way to the actual traced result.
      if (reproject) confidence *= min(1., .1 / max(.001, length(delta)));
      gl_FragColor.rgb = start + delta * (reproject ? confidence : blend);
    }
  }`;class hn extends Error{}function SM(i){const e=new fi(-1,1,1,-1,0,2),t=new es(2,2),n=(I,D)=>new xt(t,new At({depthTest:!1,depthWrite:!1,toneMapped:D,vertexShader:Ls.vertexShader,fragmentShader:I})),s=n(_M,!1),r=n(yM,!1),a=n(MM,!0);r.material.uniforms={lightMap:{value:null},photo:{value:!1}};const o=[0,1].map(()=>new Lt(0,0,{type:Jt,depthBuffer:!1,minFilter:wt,magFilter:wt})),c=i.getContext(),l=new lt(0,0,1,1);let u,h,d;const f=new Ke;function g(I){const{eye:D,floor:L,lighting:k,sunPosition:B}=I;d={floor:L,lighting:k,sunPosition:B,position:D.position.clone(),rotation:D.quaternion.clone(),map:a.material.uniforms.lightMap.value},f.copy(u.inverse).invert().multiply(D.matrixWorldInverse)}function b(I){const D=d;d=null;const{eye:L,floor:k,lighting:B,sunPosition:q}=I;if(!D||!h||D.floor!==k||D.lighting!==B||D.sunPosition!==q||!L.position.equals(D.position)||L.quaternion.angleTo(D.rotation)>Math.PI/3)return;const O=a.material.uniforms;f.multiply(L.matrixWorld),O.lightMap.value=D.map,O.reproject.value=!0;try{i.render(a,e),i.copyFramebufferToTexture(h),c.getError()!==c.NO_ERROR&&v()}finally{O.reproject.value=!1,O.lightMap.value=null}}function v(){if(!h)return;const I=a.material.uniforms.previousView;I&&(I.value=null),h.dispose(),h=null}function p(I){const{width:D,height:L}=I.frame().base.image;h=new Im(D,L),I.snapshot(h),c.getError()!==c.NO_ERROR&&v()}function S(I){try{i.setRenderTarget(I);const D=c.checkFramebufferStatus(c.FRAMEBUFFER),L=c.getError();if(L===c.OUT_OF_MEMORY)throw new hn("The GPU ran out of memory creating the lighting map.");if(D===c.FRAMEBUFFER_UNSUPPORTED)throw new hn("The GPU doesn’t support the HDR lighting map.");return D===c.FRAMEBUFFER_COMPLETE&&L===c.NO_ERROR}finally{i.setRenderTarget(null)}}function y(I){try{I.prepare(),i.compile(s,e),i.compile(r,e)}finally{i.setRenderTarget(null)}i.compile(a,e),c.flush()}function m(){const I=[s,r,a].map(D=>i.properties.get(D.material).currentProgram);if(I.some(D=>!D))throw new hn("The browser lost a path tracing shader.");if(!I.every(D=>D.isReady()))return!1;if(!I.every(D=>c.getProgramParameter(D.program,c.LINK_STATUS)))throw new hn("The GPU couldn’t compile the path tracing shader.");return!0}function x(I,D,L,k){const{eye:B,light:q,lighting:O="day"}=I;u=I.shade.frame();const{base:X,depth:U,inverse:Z,raster:ie,stroke:ge,ink:he}=u,{width:ne,height:H}=X.image,j=Math.min(1,Math.sqrt(k/(ne*H))),oe=Math.max(1,Math.round(ne*j)),de=Math.max(1,Math.round(H*j));if(oe!==o[0].width||de!==o[0].height){d=null;for(const we of o)we.setSize(oe,de);for(const we of o)if(!S(we)&&(we.dispose(),c.isContextLost()||!S(we)))throw new hn(`The GPU couldn’t attach the ${oe} × ${de} lighting map.`)}const ce=O==="evening",ye=q.sun,Ce={sceneDepth:{value:U},inverseProjection:{value:Z}};Object.assign(s.material.uniforms,{...Ce,cameraWorld:{value:B.matrixWorld},tree:{value:D},nodeCount:{value:L},iteration:{value:0},history:{value:null},sunDir:{value:ye.position.clone().sub(ye.target.position).normalize()},sunlight:{value:ye.color.clone().multiplyScalar(ye.intensity/Math.PI)},emitters:{value:bM(q.sources,B,ce)},environment:{value:new De(ce?16764063:O==="late"?16767661:15069951)},evening:{value:ce},photo:{value:!1}}),Object.assign(a.material.uniforms,{...Ce,daylight:{value:O==="day"&&I.floor!=="exterior"},frame:{value:X},raster:{value:ie},stroke:{value:ge},ink:{value:he},photo:{value:!1},region:{value:l},lightMap:{value:null},previousView:{value:h??null},previousClip:{value:f},reproject:{value:!1},blend:{value:1}}),b(I)}function _(I,D,L,k){d=null,s.material.uniforms.photo.value=D,s.material.uniforms.iteration.value=I,s.material.uniforms.history.value=o[1-I%2].texture;const B=o[I%2];if(B.scissorTest=k>1,B.scissorTest){const O=Math.floor(L*B.height/k);B.scissor.set(0,O,B.width,Math.floor((L+1)*B.height/k)-O)}i.setRenderTarget(B);const q=i.autoClear;try{i.autoClear=!1,i.render(s,e)}finally{i.autoClear=q,i.setRenderTarget(null)}}let w;const M=new lt;function E(I){w||(w=n(`
        uniform highp sampler2D resultMap;
        uniform int row;
        void main() {
          ivec2 center = ivec2(textureSize(resultMap, 0).x / 2, row);
          vec4 sampleValue = texelFetch(resultMap, center, 0);
          // Alpha stores signed camera depth. An unwritten pixel is zero.
          if (sampleValue.a == 0. || any(isnan(sampleValue)) || any(isinf(sampleValue))) discard;
          gl_FragColor = vec4(1.);
        }`,!1),w.material.colorWrite=!1,w.material.uniforms.resultMap={value:null},w.material.uniforms.row={value:0});const D=c.createQuery();if(!D)return null;const L=o[I%2];w.material.uniforms.resultMap.value=L.texture,w.material.uniforms.row.value=L.scissorTest?L.scissor.y+Math.floor(L.scissor.w/2):Math.floor(L.height/2);const k=o[1-I%2],B=i.autoClear,q=k.scissorTest;M.copy(k.scissor);try{k.scissor.set(0,0,1,1),k.scissorTest=!0,i.autoClear=!1,i.setRenderTarget(k),c.beginQuery(c.ANY_SAMPLES_PASSED,D);try{i.render(w,e)}finally{c.endQuery(c.ANY_SAMPLES_PASSED)}return D}catch(O){throw c.deleteQuery(D),O}finally{i.autoClear=B,k.scissorTest=q,k.scissor.copy(M),i.setRenderTarget(null)}}function A(I,D){const L=o[I%2];L.scissorTest=!1,r.material.uniforms.lightMap.value=o[(I-1)%2].texture,r.material.uniforms.photo.value=D;try{i.setRenderTarget(L),i.render(r,e),a.material.uniforms.lightMap.value=L.texture}finally{i.setRenderTarget(null)}}function P(I,D,L,k=1){const B=a.material.uniforms;if(!I&&!h&&k<1)return;if(k===1&&v(),B.photo.value=I,B.blend.value=k,!D)return i.render(a,e);function q(O,X){B.region.value=X,B.frame.value=O.base,B.sceneDepth.value=O.depth,B.inverseProjection.value=O.inverse,B.raster.value=O.raster,B.stroke.value=O.stroke}try{q(D,L),i.render(a,e)}finally{q(u,l)}}function C(){v();for(const I of o)I.dispose();w==null||w.material.dispose(),s.material.dispose(),r.material.dispose(),a.material.dispose(),t.dispose()}return{compile:y,backdrop:p,releaseBackdrop:v,ready:m,begin:x,sample:_,querySample:E,resolve:A,show:P,remember:g,dispose:C,clearTree(){d=null,s.material.uniforms.tree&&(s.material.uniforms.tree.value=null)}}}function wM(i,e,t){const{renderer:n,canvas:s}=i,r=n.getContext();function a(Q){i.traceIssue=Q}if(n.capabilities.maxTextureSize<2048)return a("Path tracing needs a GPU texture size of at least 2,048 pixels.");if(!r.fenceSync&&!r.createQuery)return a("This browser can’t track GPU progress for path tracing.");if(navigator.deviceMemory<4)return a("The browser reports less than 4 GB of memory. Path tracing is off.");if(!e&&navigator.hardwareConcurrency<4)return a("Desktop path tracing needs at least four CPU cores available to the browser.");const o=r.getExtension("WEBGL_debug_renderer_info");if(o&&/swiftshader|llvmpipe|software rasterizer/i.test(r.getParameter(o.UNMASKED_RENDERER_WEBGL)))return a("The browser is using software graphics. Path tracing needs GPU acceleration.");const c=e&&navigator.hardwareConcurrency>=4,l=4500;let u=e?18e3:12e4,h=c,d,f,g,b,v,p,S,y,m,x,_,w=r.fenceSync?"wait":"query",M=0,E=0,A=0,P,C,I,D=!1,L=0,k=1,B=0,q;const O={enabled:!0,tick:ae,reset:U,invalidate:Z,setEnabled:ie,presentTile:X,recover:ge,capture:Ye,resumeWalk:Ie};s.dataset.trace="idle",i.data.snapshot&&requestAnimationFrame(()=>{O.enabled&&dM(i.data).then(Q=>{O.enabled&&!_&&(_=Q)})});function X(Q,ue){if(!D)throw Error("Lighting interrupted");b.show(!0,Q,ue)}function U(Q=!1){var ue;if(y){if(Q&&!p){P=void 0;return}y.abort(),y=null,ce(),b==null||b.releaseBackdrop(),L=B=0,delete s.dataset.traceParts,C=void 0,D=!1,M=E=A=0,delete s.dataset.traceReused,s.dataset.trace="idle",s.dataset.traceSamples="0",(ue=O.onProgress)==null||ue.call(O,null)}}function Z(){U(),p==null||p.dispose(),p=null,b==null||b.clearTree()}function ie(Q){Q!==O.enabled&&(O.enabled=Q,i.traceIssue="",Q||(Z(),_=null,b==null||b.dispose(),b=v=null),s.dataset.trace=Q?"idle":"off",i.dirty=!0)}function ge(Q){var ue;!O.enabled&&s.dataset.trace!=="failed"||(ie(!1),w=r.fenceSync?"wait":"query",k=e&&!h?2:1,Q?(s.dataset.trace="off",i.traceIssue="Graphics restarted twice. Turn on High quality in Lighting to retry."):ie(!0),(ue=O.onProgress)==null||ue.call(O,null))}function he(Q){var ue;ie(!1),i.traceIssue=Q,s.dataset.trace="failed",(ue=O.onProgress)==null||ue.call(O,-1)}function ne(Q){r.isContextLost()||(console.warn("Using standard lighting",Q),he(Q instanceof hn?Q.message:C===void 0?"The renderer couldn’t prepare the scene for path tracing.":"The GPU stopped while tracing the lighting."))}async function H(){var ue;y=new AbortController,P=performance.now();const{signal:Q}=y;s.dataset.trace="preparing",(ue=O.onProgress)==null||ue.call(O,0);try{if(b||(b=SM(n),b.compile(i.shade)),!p){const z=await hM(i,Q,t,_);if(Q.aborted)return;if(_=z.plan,s.dataset.tracePlan=z.reused?"reused":"built",s.dataset.traceGeometry=z.wasm?"wasm":"js",!z.nodes)throw new hn("The renderer found no surfaces to trace.");if(p=new Ii(z.data,z.width,z.height,on,pn),p.needsUpdate=!0,n.initTexture(p),r.getError()!==r.NO_ERROR)throw new hn("The GPU couldn’t load the scene for path tracing.");p.image.data=null,S=z.nodes}}catch(z){Q.aborted||ne(z)}}function j(Q,ue){if(d===l)return ue>125&&(f=!1),A<=2&&ue<=125?18e3:d;if(f&&A===2&&(f=!1,Q<=85))return 72e3;if(!e&&A===4&&Q>650)throw new hn("The first four lighting samples took too long. Path tracing paused to keep the view responsive.");return d}function oe(Q){if(!e)return;const ue=Q/k;B=ue<38?B+1:0,ue>55?k=Math.min(4,k*2):B>=4&&(k=Math.max(1,k/2),B=0)}function de(Q){if(L||(q=performance.now(),A||(g=q),Number(s.dataset.traceParts)!==k&&(s.dataset.traceParts=String(k))),b.sample(A,Q&&A>=Math.ceil(E/8)*8,L,k),!ye())return we(Q);I=performance.now(),x=!1}function ce(){m&&(w==="query"?r.deleteQuery(m):r.deleteSync(m),m=null)}function ye(Q=w){return ce(),w=Q,w!=="query"&&(m=r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE,0)),!m&&!r.isContextLost()&&r.createQuery&&(w="query",m=b.querySample(A)),m?(r.flush(),!0):!1}function Ce(){if(w==="query"){const ue=r.getQueryParameter(m,r.QUERY_RESULT_AVAILABLE);return ue===!1?r.UNSIGNALED:ue&&r.getQueryParameter(m,r.QUERY_RESULT)?r.SIGNALED:null}if(w==="status")return r.getSyncParameter(m,r.SYNC_STATUS);const Q=r.clientWaitSync(m,0,0);return Q===r.ALREADY_SIGNALED||Q===r.CONDITION_SATISFIED?r.SIGNALED:Q===r.TIMEOUT_EXPIRED?r.UNSIGNALED:null}function we(Q){const z=st(Q,w==="query"?"The browser couldn’t verify the lighting pixel.":"The browser couldn’t confirm that the GPU finished tracing.");return w=r.fenceSync?"wait":"query",z}function Ve(Q){const ue=Ce();if(ue===r.SIGNALED)return ce(),++L===k&&(L=0,A++),!0;if(r.isContextLost())return!1;const z=performance.now()-I;if(ue!==r.UNSIGNALED){const je=r.getError();if(je===r.OUT_OF_MEMORY)throw new hn("The GPU ran out of memory while tracing.");if(je!==r.NO_ERROR&&je!==r.INVALID_OPERATION&&je!==r.INVALID_VALUE)throw new hn("The GPU reported an error while tracing.");return(w==="query"||z>=4e3||!ye(w==="wait"?"status":"query"))&&we(Q),x=!0,!1}if(z>=4e3){const je=Q?"Photo":"Walk",et=d===l?"the lighting check":`lighting sample ${A+1}`;throw new hn(`${je} waited 4 seconds for the GPU to finish ${et}.`)}return!x&&z>=500&&(ye()||we(Q),x=!0),!1}function Oe(Q){return e?d===72e3?Q?320:96:Q?256:64:Q?512:128}function Ye(){if(!y||i.dirty||i.moving||i.shadowDue||n.getPixelRatio()!==i.fullRatio)return!1;try{return m&&!Ve(!1)?void 0:A<8?!1:(L=0,i.selection.show(!1),b.resolve(A,!0),b.show(!0),E=A,D=A>=Oe(!0),P=C=performance.now(),s.dataset.traceReused=s.dataset.traceSamples=String(A),s.dataset.trace=D?"ready":"running",!0)}catch(Q){return ne(Q),!1}}function Ie(){if(!D||!y||i.dirty||i.moving||i.shadowDue||i.selection.sources.length||r.isContextLost())return!1;try{return b.show(!1),delete s.dataset.traceReused,!0}catch(Q){return ne(Q),!1}}function st(Q,ue){return i.traceIssue=ue+(Q?" Take another photo to retry.":" Photo can still try path tracing."),U(),s.dataset.trace="paused",Q?1:void 0}function ae(Q=!1){var z;if(D)return 1;if(!y){if(i.traceIssue&&!Q)return;i.traceIssue="",H();return}let ue=0;try{if(C===void 0){P??(P=performance.now());const T=Q?12:8;if(performance.now()-P>=T*1e3)return st(Q,`${Q?"Photo":"Walk"} waited ${T} seconds for ${p?"the GPU to compile the lighting shaders":"the scene geometry"}.`);if(!p||(v||(v=b.ready()),!v))return;if(!Q&&M<en){M||b.backdrop(i.shade),i.light.photoSample(++M),i.shade(i.eye,i.selection,!1,M,!0,!0);return}d=Q?e?l:18e4:u,f=Q?c:h,b.begin(i,p,S,d),s.dataset.trace="running",C=performance.now()}const je=Oe(Q),et=C-P,N=Q?e?Math.min(1e4,14e3-et):Math.min(12500,16e3-et):6500;if(m){if(!Ve(Q))return y?void 0:1;if(L)return de(Q);const T=performance.now(),W=T-q,K=T-C,ee=E?d:j(T-g,W);if(Q||(h=f),ee!==d){d=ee,d===72e3&&s.dataset.lastLoss&&(k=2),Q||(u=d),b.begin(i,p,S,d),A=0,s.dataset.traceSamples="0";return}oe(W);const fe=2*Math.max(W,K/(A-E));if(D=A>=je||K>=N||A>=8&&K+fe>=N,D&&A<8)return st(Q,"The GPU was too slow to finish eight lighting samples in time.");if((D||!Q&&A%(A<=40?4:12)===0)&&(b.resolve(A,Q),!Q)){const pe=D?1:Math.min(1,A/40);b.show(!1,null,null,pe*pe*(3-2*pe))}if(s.dataset.traceSamples=String(A),ue=D?1:Math.max(A/je,K/N),(z=O.onProgress)==null||z.call(O,ue),D)return b.remember(i),s.dataset.trace="ready",1}return de(Q)??ue}catch(je){ne(je)}}return document.addEventListener("visibilitychange",()=>{!document.hidden||!y||(e?Z():U(),i.dirty=!0)}),window.addEventListener("memorypressure",()=>{O.enabled&&ne(new hn("The browser reported low memory and path tracing stopped."))}),O}function EM(i){const e=[],t=i.matrixWorld.clone().invert(),n=new Ke,s=new F;return i.model.traverse(r=>{if(!r.isMesh||r.material.transparent||e.length>12)return;n.multiplyMatrices(t,r.matrixWorld);const a=r.geometry;if(a.boundingBox||a.computeBoundingBox(),a.boundingBox.clone().applyMatrix4(n).min.y>.04)return;const o=a.attributes.position;for(let c=0;c<o.count;c++){if(s.fromBufferAttribute(o,c).applyMatrix4(n),s.y>.04||s.y<-.05)continue;const l=e.find(u=>Math.abs(u.x-s.x)<.12&&Math.abs(u.z-s.z)<.12);if(l)l.left=Math.min(l.left,s.x),l.right=Math.max(l.right,s.x),l.back=Math.min(l.back,s.z),l.front=Math.max(l.front,s.z),l.x=(l.left+l.right)/2,l.z=(l.back+l.front)/2;else if(e.push({x:s.x,z:s.z,left:s.x,right:s.x,back:s.z,front:s.z}),e.length>12)break}}),e.length>12?[]:e.filter(r=>r.right-r.left<.15&&r.front-r.back<.15)}function TM(i,e){const t=new WeakMap,n=new At({transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),s=new Ke;let r,a;function o(c,l,u,h,d,f){s.makeScale(h,1,d).setPosition(l,.002,u).premultiply(c.matrixWorld),a.setX(r.count,f),r.setMatrixAt(r.count++,s)}return(c,l)=>{const u=c.length*13;if(!r||u>r.instanceMatrix.count){r&&(i.remove(r),r.geometry.dispose(),r.dispose());const h=new es(1,1).rotateX(-Math.PI/2),d=Math.max(128,u+64);a=new Er(new Float32Array(d),1),h.setAttribute("strength",a),r=new fl(h,n,d),r.frustumCulled=!1,i.add(r)}r.count=0;for(const h of c){if(h.parent||h.top-h.y<.12||Math.min(h.hw,h.hd)<.09)continue;const d=l.get(h.id);if(!d.model||!d.visible||!e.some(g=>Math.abs(d.position.y-g.elevation)<=.045))continue;t.has(d.model)||t.set(d.model,EM(d));const f=t.get(d.model);o(d,0,0,h.hw*2.8+.22,h.hd*2.8+.22,f.length?.43:.38);for(const g of f){const b=g.right-g.left,v=g.front-g.back;o(d,g.x,g.z,.028+1.55*b,.028+1.55*v,.5)}}a.needsUpdate=!0,r.instanceMatrix.needsUpdate=!0}}const Gf=/\b(lamp ?shades?|lamp\W+linen|shade\b.*\bfabric)\b/i;function AM(i){return Gf.test(i)?.28:/\b(frosted|etched|milky|opal)\b.*\b(glass|glazing|panes?)\b|\btranslucent panels?\b/i.test(i)?.55:/\b(veil|voile|sheers?|gauze)\b/i.test(i)?.52:/\b(curtains?|drapes?|drapery|roman shades?|roller shades?)\b/i.test(i)?.32:0}function RM(i,e){const t=i.userData.sourceMaterial??i.name,n=AM(t);if(!n)return;i.defines.STUDIO_BACKLIGHT="";const s=Gf.test(t),r=i.color.clone();return a=>{a.uniforms.thinAmount={get value(){return i.map===hf(i)?n:0}},a.uniforms.shadeLamp={value:s?1:0},a.uniforms.shadeNight=e,a.uniforms.shadeBase={value:r},a.fragmentShader=`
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
        }`)}}function CM(){const i=new Uint8Array(16384);let e=157;for(let n=0;n<i.length;n++)e=Math.imul(e,1664525)+1013904223>>>0,i[n]=e>>>24;const t=new Ii(i,128,128,Us);return t.wrapS=t.wrapT=yn,t.generateMipmaps=!0,t.minFilter=Hn,t.magFilter=Tt,t.needsUpdate=!0,t}function PM(){const i={weather:{value:CM()},toSun:{value:new F},dusk:{value:0},night:{value:0}},e=new At({uniforms:i,side:Kt,depthWrite:!1,vertexShader:`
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
      }`}),t=new xt(new Ni(2,2,2),e);return t.userData.sky=!0,t.frustumCulled=!1,t.renderOrder=900,t.update=(n,s)=>{i.toSun.value.subVectors(n.position,n.target.position).normalize(),i.dusk.value=s==="late"?1:0,i.night.value=s==="evening"?1:0},t}const Si=48,ar=36;function Oo(i,e,t,n,s){for(const r of s){const a=t*r.z-n*r.x;if(Math.abs(a)<1e-6)continue;const o=r.a-i,c=r.b-e,l=(o*r.z-c*r.x)/a;if(l<=0||l>=1)continue;const u=(o*n-c*t)/a;if(u<=0||u>=1)continue;const h=u*r.length;if(!r.openings.some(d=>h>=d.offset&&h<=d.offset+d.width))return!1}return!0}function DM(i,e,t){let n=1;for(const s of t){if(!s.length)continue;const r=i-s.a,a=e-s.b,o=(r*s.x+a*s.z)/s.length;if(o<0||o>s.length||s.openings.some(l=>o>=l.offset&&o<=l.offset+l.width))continue;const c=Math.abs(r*s.z-a*s.x)/s.length;n*=1-.43*Math.exp(-2.35*c)}return n}function LM(i,e,t,n,s,r){let a=0,o=0,c=0,l=0;for(const{center:h,area:d,beam:f}of r){const g=h.x-t,b=h.y-n,v=h.z-s,p=g*g+b*b+v*v,S=Math.sqrt(p+.025),y=f?1-f*(1-Math.max(0,b)/S):1,m=d/(p+d)*Math.max(0,1-p/100)*y,x=m/S;a+=g*x,o+=b*x,c+=v*x,l+=m}const u=127/Math.max(1,l);i[e]=Math.round(128+a*u),i[e+1]=Math.round(128+o*u),i[e+2]=Math.round(128+c*u)}function IM(i,e,t,n,s=[],r,a){if(!n.length&&!s.length||!e.length)return;const o=Math.min(...e.map(U=>U.elevation)),c=Math.max(...e.map(U=>U.ceiling??U.elevation+2.5)),l=new F(i.x-i.width/2,o,i.z-i.depth/2),u=new F(i.width,c-o,i.depth),h=Math.min(32,Math.max(2,Math.ceil(u.y*4))),d=new F(u.x/Si,u.y/h,u.z/ar),f=e.map(({id:U,elevation:Z,ceiling:ie})=>{var ge;return{id:U,bottom:Z,top:ie??Z+2.5,barriers:(((ge=t==null?void 0:t.find(he=>he.id===U))==null?void 0:ge.walls)??[]).map(({a:he,b:ne,openings:H=[]})=>({a:he[0],b:-he[1],x:ne[0]-he[0],z:he[1]-ne[1],length:Math.hypot(ne[0]-he[0],ne[1]-he[1]),openings:H})),windows:n.filter(he=>he.floor===U),surfaces:[]}});function g(){const U=new Fd(new Uint8Array(Si*h*ar*4),Si,h,ar);return U.minFilter=U.magFilter=Tt,U.needsUpdate=!0,U}const b=y(n),v={value:b};let p;function S(U){U&&s.length&&(p??(p=y(s))),v.value=U&&p?p:b}function y(U){const Z=g(),ie=Z.image.data,ge=Si*h;for(let he=0;he<ie.length;he+=4)ie[he]=ie[he+1]=ie[he+2]=128,ie[he+3]=255;for(const{id:he,bottom:ne,top:H,barriers:j}of f){const oe=U.filter(ye=>ye.floor===he);if(!oe.length)continue;const de=Math.max(0,Math.floor((ne-l.y)/d.y)),ce=Math.min(h,Math.ceil((H-l.y)/d.y));for(let ye=0;ye<ar;ye++)for(let Ce=0;Ce<Si;Ce++){const we=l.x+(Ce+.5)*d.x,Ve=l.z+(ye+.5)*d.z,Oe=DM(we,Ve,j),Ye=oe.filter(({inlet:Ie})=>{const st=Ie.x-we,ae=Ie.z-Ve;return st*st+ae*ae<81&&Oo(we,Ve,st,ae,j)});for(let Ie=de;Ie<ce;Ie++){const st=l.y+(Ie+.5)*d.y,ae=(ye*ge+Ie*Si+Ce)*4;LM(ie,ae,we,st,Ve,Ye);const Q=Math.max(0,st-ne),ue=Math.max(0,H-st),z=1-.55*Math.exp(-2.4*Q)-.23*Math.exp(-3.5*ue);ie[ae+3]=Math.round(255*Oe*z)}}}return Z}const m=g(),x=new Sl;x.layers.enableAll();const _=new F,w=new De,M=new Map;let E=0,A=!0,P=0;function C(){A=!0}function I(){P=r.children.length;for(const U of f)U.surfaces.length=0;r.traverse(U=>{var ie,ge;if(!U.isMesh||!U.material.isMeshStandardMaterial||U.material.transparent)return;const Z=U.userData.floorId?U.userData:U.parent.userData;!Z.walkthroughGround&&!U.material.userData.paintId||(((ie=U.geometry.index)==null?void 0:ie.count)??U.geometry.attributes.position.count)>3*1024||(ge=f.find(he=>he.id===Z.floorId))==null||ge.surfaces.push(U)})}function D(U){if(!r)return;const Z=x.ray.direction;U&&Z.subVectors(U.target.position,U.position).normalize();const ie=U?U.intensity*Math.min(1,Math.max(0,-Z.y*6)):0;if(!(!ie&&!E)&&!(ie===E&&_.equals(Z)&&w.equals(U.color)&&(!A||(A=!1,P===r.children.length&&![...M].some(([ge,he])=>!ge.color.equals(he)))))&&(P!==r.children.length&&I(),A=!1,E=ie,M.clear(),m.image.data.fill(0),m.needsUpdate=!0,!!ie)){_.copy(Z),w.copy(U.color);for(const ge of f)for(const{center:he,inlet:ne,area:H,skylight:j}of ge.windows){const oe=he.clone().sub(ne);oe.y=0;const de=j?-_.y:-oe.normalize().dot(_);if(de<=0)continue;x.ray.origin.copy(ne);const[ce]=x.intersectObjects(ge.surfaces,!1);if(!ce)continue;const ye=ce.point.addScaledVector(_,-.02);if(!Oo(ne.x,ne.z,ye.x-ne.x,ye.z-ne.z,ge.barriers))continue;const Ce=ce.object.material;M.set(Ce,Ce.color.clone());const we=Ce.color.clone();Ce.map&&we.multiply(Ce.mean??(Ce.mean=a(Ce.map)));const Ve=ie*de*Math.min(1,H/2.5)*(1-Ce.metalness);L(ge,ye,we.multiply(w).multiplyScalar(Ve*.22*255/Math.PI))}}}function L({bottom:U,top:Z,barriers:ie},ge,he){const ne=m.image.data,H=Math.max(0,Math.ceil((U-l.y)/d.y-.5)),j=Math.min(h,Math.ceil((Z-l.y)/d.y-.5));for(let oe=0;oe<ar;oe++){const de=l.z+(oe+.5)*d.z-ge.z;if(!(Math.abs(de)>=3))for(let ce=0;ce<Si;ce++){const ye=l.x+(ce+.5)*d.x-ge.x,Ce=ye*ye+de*de;if(!(Ce>=9||!Oo(ge.x,ge.z,ye,de,ie)))for(let we=H;we<j;we++){const Ve=l.y+(we+.5)*d.y-ge.y,Oe=Ce+Ve*Ve;if(Oe>=9)continue;const Ye=(1-Oe/9)/(1+Oe),Ie=((oe*h+we)*Si+ce)*4;ne[Ie]=Math.min(255,ne[Ie]+Math.round(he.r*Ye)),ne[Ie+1]=Math.min(255,ne[Ie+1]+Math.round(he.g*Ye)),ne[Ie+2]=Math.min(255,ne[Ie+2]+Math.round(he.b*Ye))}}}}const k=new De,B={value:!1},q={value:!1},O={value:0};function X(U,Z={value:!1},ie={value:0}){Object.assign(U.uniforms,{openingShade:O,studioStill:Z,studioTour:B,studioSingleWindow:q,studioNight:ie,openingMap:v,reflectedMap:{value:m},openingMin:{value:l},openingSize:{value:u},openingTint:{value:k}}),U.fragmentShader=`
      uniform highp sampler3D openingMap, reflectedMap;
      uniform float openingShade;
      #define STUDIO_WINDOW_FIELD
      uniform bool studioStill, studioTour, studioSingleWindow;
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
      // With one opening the field and point fill peak at the same place,
      // even behind furniture or curtains. Keep the shadowed sun separate.
      if (!studioStill && studioSingleWindow) bounce *= .8;
      vec3 indirect = texture(reflectedMap, sampleAt).rgb * (1. - .7 * max(face.y, 0.));
      reflectedLight.indirectDiffuse += material.diffuseContribution * (openingTint * bounce + indirect);
      reflectedLight.indirectDiffuse *= mix(1.,lightField.a,openingShade);
      if (studioStill && openingShade > 0.) {
        // Retain some of the same directional fill as the moving view.
        // Reduce the flat albedo term to compensate. Both components
        // still receive the material's ambient occlusion.
        vec3 carrier = mix(vec3(.5), .085 * openingTint, studioNight);
        reflectedLight.indirectDiffuse = carrier * material.diffuseContribution
          + mix(.26, .79, studioNight) * reflectedLight.indirectDiffuse;
      }
      // Tours keep the raster diffuse light and share the still camera's
      // filtered window highlights on polished surfaces and fabric.
      if ((studioStill || studioTour) && openingShade > 0.) {
        float strength = length(direction);
        vec3 L = mat3(viewMatrix) * direction / max(.001, strength);
        float facing = dot(normal, L);
        if (strength > .01 && facing > 0.) {
          PhysicalMaterial finish = material;
          finish.roughness = min(1., sqrt(pow2(material.roughness) + .28 * strength));
          #ifdef USE_ANISOTROPY
            finish.alphaT = mix(pow2(finish.roughness), 1., pow2(finish.anisotropy));
          #endif
          vec3 incoming = openingTint * (4.5 * strength * facing * lightField.a * (1. - .6 * pow2(material.roughness)));
          reflectedLight.indirectSpecular += incoming * min(vec3(.32), BRDF_GGX(L, geometryViewDir, normal, finish));
          #ifdef USE_SHEEN
            sheenSpecularIndirect += incoming * BRDF_Sheen(L, geometryViewDir, normal, material.sheenColor, material.sheenRoughness);
          #endif
        }
      }
    `)}return{apply:X,tint:k,shade:O,tour:B,singleWindow:q,evening:S,bounce:D,invalidate:C}}class NM extends Ba{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Ni;e.deleteAttribute("uv");const t=new Os({side:Kt}),n=new Os,s=new xl(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new xt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new fl(e,n,6),o=new Et;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const c=new xt(e,_s(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new xt(e,_s(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const u=new xt(e,_s(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const h=new xt(e,_s(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);const d=new xt(e,_s(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const f=new xt(e,_s(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function _s(i){return new Dc({color:0,emissive:16777215,emissiveIntensity:i})}class qa extends xt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const n=this,s=t.color!==void 0?new De(t.color):new De(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,c=t.shader||qa.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new Bn,h=new F,d=new F,f=new F,g=new Ke,b=new F(0,0,-1),v=new lt,p=new F,S=new F,y=new lt,m=new Ke,x=new Lt(r,a,{samples:l,type:Jt}),_=new At({name:c.name!==void 0?c.name:"unspecified",uniforms:Xi.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});_.uniforms.tDiffuse.value=x.texture,_.uniforms.color.value=s,_.uniforms.textureMatrix.value=m,this.material=_,this.onBeforeRender=function(w,M,E){const A=this.getReflectionCamera(E);if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(E.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(d,f),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(d),g.extractRotation(E.matrixWorld),b.set(0,0,-1),b.applyMatrix4(g),b.add(f),S.subVectors(d,b),S.reflect(h).negate(),S.add(d),A.position.copy(p),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(h),A.lookAt(S),A.far=E.far,A.updateMatrixWorld(),A.projectionMatrix.copy(E.projectionMatrix),m.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),m.multiply(A.projectionMatrix),m.multiply(A.matrixWorldInverse),m.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(A.matrixWorldInverse),v.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const C=A.projectionMatrix;A.isOrthographicCamera?(y.x=(Math.sign(v.x)+C.elements[8])/C.elements[0],y.y=(Math.sign(v.y)+C.elements[9])/C.elements[5],y.z=-E.far,y.w=1):(y.x=(Math.sign(v.x)+C.elements[8])/C.elements[0],y.y=(Math.sign(v.y)+C.elements[9])/C.elements[5],y.z=-1,y.w=(1+C.elements[10])/C.elements[14]),v.multiplyScalar(2/v.dot(y)),C.elements[2]=v.x,C.elements[6]=v.y,A.isOrthographicCamera?(C.elements[10]=v.z-o,C.elements[14]=v.w-1):(C.elements[10]=v.z+1-o,C.elements[14]=v.w),n.visible=!1;const I=w.getRenderTarget(),D=w.xr.enabled,L=w.shadowMap.autoUpdate;w.xr.enabled=!1,w.shadowMap.autoUpdate=!1,w.setRenderTarget(x),w.state.buffers.depth.setMask(!0),w.autoClear===!1&&w.clear(),w.render(M,A),w.xr.enabled=D,w.shadowMap.autoUpdate=L,w.setRenderTarget(I);const k=E.viewport;k!==void 0&&w.state.viewport(k),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return x},this.dispose=function(){x.dispose(),n.material.dispose()},this.getReflectionCamera=function(w){let M=this._reflectionCameras.get(w);return M===void 0&&(M=w.clone(),this._reflectionCameras.set(w,M)),M}}}qa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function jh(i,e){const t=i.getRenderTarget(),{autoClear:n,toneMapping:s}=i,{enabled:r}=i.xr,a=i.shadowMap.needsUpdate;i.shadowMap.needsUpdate=!1;try{return e()}finally{i.xr.enabled=r,i.autoClear=n,i.toneMapping=s,i.shadowMap.needsUpdate=a,i.setRenderTarget(t)}}function UM(i,e,t,n){const s=new Gt,r=[];for(const c of i.children){if(!c.visible)continue;let l=1/0,u=0,h=0;c.traverseVisible(d=>{if(!d.isMesh||!d.layers.test(e.layers))return;const f=d.geometry;f.boundingBox||f.computeBoundingBox(),s.copy(f.boundingBox).applyMatrix4(d.matrixWorld),l=Math.min(l,s.distanceToPoint(e.position)),u++,h+=(f.index??f.attributes.position).count/3}),l>7.5?n.push(c):r.push({piece:c,distance:l,meshes:u,triangles:h})}let a=t?96:192,o=t?55e4:1e6;for(const c of r.sort((l,u)=>l.distance-u.distance))c.meshes>a||c.triangles>o?n.push(c.piece):(a-=c.meshes,o-=c.triangles)}function FM(i,e,t,n){let s;const r=n?64:128;let a,o,c,l,u,h=!1;const d=new F;function f(){const _=new NM;try{s??(s=new Ic(i)),a=jh(i,()=>s.fromScene(_,.04,.1,100,{size:r})),e.environment=a.texture}catch(w){s==null||s.dispose(),s=null,e.environment=null,console.warn("Using diffuse room lighting",w)}finally{_.dispose()}}i.extensions.has("EXT_color_buffer_float")&&f();const g=[],b={paneMap:{value:null},paneProjection:{value:new Ke},panePlane:{value:new lt(0,0,0,1)},paneNight:{value:0}},v=new WeakSet;function p(_){const w=_.material,M=!!_.userData.instance;if(M&&!(w.transparent&&/glass/i.test(w.name)))return!1;const E=!w.transparent&&/mirror/i.test(w.name);return!M&&!E&&!(w.transparent&&/glazing|window.*glass|skylight.*glass/i.test(_.name+" "+w.name))?!1:s?(M?(v.add(_),w.defines.STUDIO_TABLE_GLASS=""):g.push({mesh:_,mirror:E}),w.onBeforeCompile=A=>{Object.assign(A.uniforms,b),A.fragmentShader=`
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
        #include <opaque_fragment>`)},!0):(E&&(w.metalness=.35),!1)}function S(){o&&(e.environment=a.texture,o.dispose(),o=void 0)}function y(_,w,M,E){const{x:A,z:P}=_.position,C=w.rooms.findLast(k=>Pi(A,P,k.polygon))??w;if(o&&C===c&&M===l&&d.distanceToSquared(_.position)<7)return;S();const I=e.background,D=e.environmentIntensity,L=e.children.filter(k=>k.visible&&k!==t&&k!==E&&!k.isLight&&!k.userData.sky);E!=null&&E.visible&&UM(E,_,n,L);for(const k of L)k.visible=!1;e.background=new De(M==="evening"?3492205:M==="late"?16768198:15267071),e.environmentIntensity=.26;try{o=s.fromScene(e,0,.08,38,{size:r,position:_.position}),d.copy(_.position),c=C,l=M}finally{e.background=I,e.environment=(o==null?void 0:o.texture)??a.texture,e.environmentIntensity=D;for(const k of L)k.visible=!0}}function m(_){b.panePlane.value.set(0,0,0,1),b.paneMap.value=null,b.paneNight.value=_==="evening"?1:0}function x(_,w,M="day",E,A){var P;if(!(!s||h))try{jh(i,()=>{y(_,w,M,E);const C=A?g.slice():g;A&&(E==null||E.traverseVisible(U=>{v.has(U)&&C.push({mesh:U,table:!0})}));const I=OM(_,C,t);if(!I)return;const{x:D,y:L}=i.getDrawingBufferSize(new Ge),k=Math.min(1,Math.sqrt((n?256e3:512e3)/(D*L))),B=Math.max(1,Math.round(D*k)),q=Math.max(1,Math.round(L*k));u??(u=new qa(new es,{textureWidth:B,textureHeight:q,multisample:0})),u.getRenderTarget().setSize(B,q);const{center:O,normal:X}=I;u.position.copy(O).addScaledVector(X,I.clip),u.lookAt(O.clone().add(X)),u.updateMatrixWorld(),u.getReflectionCamera(_).layers.enableAll(),u.onBeforeRender(i,e,_),b.paneMap.value=u.getRenderTarget().texture,b.paneProjection.value.copy(u.material.uniforms.textureMatrix.value).multiply(u.matrixWorld.clone().invert()),b.panePlane.value.set(X.x,X.y,X.z,-X.dot(O))})}catch(C){h=!((P=i.getContext)!=null&&P.call(i).isContextLost()),m(M),console.warn("Using the room reflection",C)}}return{release(){s&&(S(),a.dispose(),u==null||u.getRenderTarget().dispose())},restore(){s&&f()},install:p,capture:x,reset:m,invalidate:S,enabled:!!s}}function kM(i,e){const t=new Gt().setFromObject(i),n=t.getSize(new F);if(!e||Math.min(n.x,n.z)<=.09)return t;const{index:s,attributes:r}=i.geometry,a=new an;let o=0;for(let c=0;c+2<((s==null?void 0:s.count)??r.position.count);c+=3){const l=d=>s?s.getX(c+d):c+d;a.setFromAttributeAndIndices(r.position,l(0),l(1),l(2)),a.a.applyMatrix4(i.matrixWorld),a.b.applyMatrix4(i.matrixWorld),a.c.applyMatrix4(i.matrixWorld);const u=a.getArea();if(u<=o)continue;const h=a.getNormal(new F);Math.max(Math.abs(h.x),Math.abs(h.z))<.999||(o=u,t.setFromPoints([a.a,a.b,a.c]))}return t}function OM(i,e,t){i.updateMatrixWorld();const n=new Gs().setFromProjectionMatrix(new Ke().multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)),s=[];for(const a of e){const{mesh:o,mirror:c,table:l}=a;if(!o.visible||!i.layers.test(o.layers))continue;const u=a.bounds??(a.bounds=kM(o,c));if(!n.intersectsBox(u))continue;const h=u.getCenter(new F),d=u.getSize(new F),f=l?"y":d.x<d.z?"x":"z";if(d[f]>.09||(l?Math.min(d.x,d.z):d.y)<.25)continue;const g=i.position[f]-h[f];if(Math.abs(g)<.1)continue;const b=h.distanceTo(i.position);if(b>7.5)continue;const v=new F;v[f]=Math.sign(g);const p=l?d.x*d.z:d.y*Math.max(d.x,d.z),S=(c?6:l?5:1)*p/(b*b);s.push({center:h,normal:v,score:S,distance:b,clip:d[f]/2+.016})}const r=new Sl;for(const a of s.sort((o,c)=>c.score-o.score).slice(0,3))if(r.set(i.position,a.center.clone().sub(i.position).normalize()),r.far=a.distance-.08,!r.intersectObject(t).some(({object:o})=>o.visible&&!o.material.transparent))return a}class BM{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const zM=new fi(-1,1,1,-1,0,1);class GM extends tn{constructor(){super(),this.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Yt([0,2,0,0,2,0],2))}}const VM=new GM;class jc{constructor(e){this._mesh=new xt(VM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,zM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const ua={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ge},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ke},cameraProjectionMatrixInverse:{value:new Ke},cameraWorldMatrix:{value:new Ke},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new F(-1,-1,-1)},sceneBoxMax:{value:new F(1,1,1)}},vertexShader:`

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
		}`},ha={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Bo={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function HM(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=WM(e),n=t.length,s=new Uint8Array(n*4);for(let a=0;a<n;++a){const o=t[a],c=2*Math.PI*o/n,l=new F(Math.cos(c),Math.sin(c),0).normalize();s[a*4]=(l.x*.5+.5)*255,s[a*4+1]=(l.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}const r=new Ii(s,e,e);return r.wrapS=yn,r.wrapT=yn,r.needsUpdate=!0,r}function WM(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let a=1;a<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=a++;r++,s--}return n}const da={defines:{SAMPLES:16,SAMPLE_VECTORS:Vf(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ge},cameraProjectionMatrixInverse:{value:new Ke},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Vf(i,e,t){const n=qM(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const a=n[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<i-1?",":")"}`}return s}function qM(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,a=Math.pow(s/(i-1),t);n.push(new F(Math.cos(r),Math.sin(r),a))}return n}class XM{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const a=.5*(Math.sqrt(3)-1),o=(e+t)*a,c=Math.floor(e+o),l=Math.floor(t+o),u=(3-Math.sqrt(3))/6,h=(c+l)*u,d=c-h,f=l-h,g=e-d,b=t-f;let v,p;g>b?(v=1,p=0):(v=0,p=1);const S=g-v+u,y=b-p+u,m=g-1+2*u,x=b-1+2*u,_=c&255,w=l&255,M=this.perm[_+this.perm[w]]%12,E=this.perm[_+v+this.perm[w+p]]%12,A=this.perm[_+1+this.perm[w+1]]%12;let P=.5-g*g-b*b;P<0?n=0:(P*=P,n=P*P*this._dot(this.grad3[M],g,b));let C=.5-S*S-y*y;C<0?s=0:(C*=C,s=C*C*this._dot(this.grad3[E],S,y));let I=.5-m*m-x*x;return I<0?r=0:(I*=I,r=I*I*this._dot(this.grad3[A],m,x)),70*(n+s+r)}noise3d(e,t,n){let s,r,a,o;const l=(e+t+n)*.3333333333333333,u=Math.floor(e+l),h=Math.floor(t+l),d=Math.floor(n+l),f=1/6,g=(u+h+d)*f,b=u-g,v=h-g,p=d-g,S=e-b,y=t-v,m=n-p;let x,_,w,M,E,A;S>=y?y>=m?(x=1,_=0,w=0,M=1,E=1,A=0):S>=m?(x=1,_=0,w=0,M=1,E=0,A=1):(x=0,_=0,w=1,M=1,E=0,A=1):y<m?(x=0,_=0,w=1,M=0,E=1,A=1):S<m?(x=0,_=1,w=0,M=0,E=1,A=1):(x=0,_=1,w=0,M=1,E=1,A=0);const P=S-x+f,C=y-_+f,I=m-w+f,D=S-M+2*f,L=y-E+2*f,k=m-A+2*f,B=S-1+3*f,q=y-1+3*f,O=m-1+3*f,X=u&255,U=h&255,Z=d&255,ie=this.perm[X+this.perm[U+this.perm[Z]]]%12,ge=this.perm[X+x+this.perm[U+_+this.perm[Z+w]]]%12,he=this.perm[X+M+this.perm[U+E+this.perm[Z+A]]]%12,ne=this.perm[X+1+this.perm[U+1+this.perm[Z+1]]]%12;let H=.6-S*S-y*y-m*m;H<0?s=0:(H*=H,s=H*H*this._dot3(this.grad3[ie],S,y,m));let j=.6-P*P-C*C-I*I;j<0?r=0:(j*=j,r=j*j*this._dot3(this.grad3[ge],P,C,I));let oe=.6-D*D-L*L-k*k;oe<0?a=0:(oe*=oe,a=oe*oe*this._dot3(this.grad3[he],D,L,k));let de=.6-B*B-q*q-O*O;return de<0?o=0:(de*=de,o=de*de*this._dot3(this.grad3[ne],B,q,O)),32*(s+r+a+o)}noise4d(e,t,n,s){const r=this.grad4,a=this.simplex,o=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20;let u,h,d,f,g;const b=(e+t+n+s)*c,v=Math.floor(e+b),p=Math.floor(t+b),S=Math.floor(n+b),y=Math.floor(s+b),m=(v+p+S+y)*l,x=v-m,_=p-m,w=S-m,M=y-m,E=e-x,A=t-_,P=n-w,C=s-M,I=E>A?32:0,D=E>P?16:0,L=A>P?8:0,k=E>C?4:0,B=A>C?2:0,q=P>C?1:0,O=I+D+L+k+B+q,X=a[O][0]>=3?1:0,U=a[O][1]>=3?1:0,Z=a[O][2]>=3?1:0,ie=a[O][3]>=3?1:0,ge=a[O][0]>=2?1:0,he=a[O][1]>=2?1:0,ne=a[O][2]>=2?1:0,H=a[O][3]>=2?1:0,j=a[O][0]>=1?1:0,oe=a[O][1]>=1?1:0,de=a[O][2]>=1?1:0,ce=a[O][3]>=1?1:0,ye=E-X+l,Ce=A-U+l,we=P-Z+l,Ve=C-ie+l,Oe=E-ge+2*l,Ye=A-he+2*l,Ie=P-ne+2*l,st=C-H+2*l,ae=E-j+3*l,Q=A-oe+3*l,ue=P-de+3*l,z=C-ce+3*l,je=E-1+4*l,et=A-1+4*l,N=P-1+4*l,T=C-1+4*l,W=v&255,K=p&255,ee=S&255,fe=y&255,pe=o[W+o[K+o[ee+o[fe]]]]%32,te=o[W+X+o[K+U+o[ee+Z+o[fe+ie]]]]%32,re=o[W+ge+o[K+he+o[ee+ne+o[fe+H]]]]%32,be=o[W+j+o[K+oe+o[ee+de+o[fe+ce]]]]%32,Be=o[W+1+o[K+1+o[ee+1+o[fe+1]]]]%32;let ve=.6-E*E-A*A-P*P-C*C;ve<0?u=0:(ve*=ve,u=ve*ve*this._dot4(r[pe],E,A,P,C));let me=.6-ye*ye-Ce*Ce-we*we-Ve*Ve;me<0?h=0:(me*=me,h=me*me*this._dot4(r[te],ye,Ce,we,Ve));let Le=.6-Oe*Oe-Ye*Ye-Ie*Ie-st*st;Le<0?d=0:(Le*=Le,d=Le*Le*this._dot4(r[re],Oe,Ye,Ie,st));let He=.6-ae*ae-Q*Q-ue*ue-z*z;He<0?f=0:(He*=He,f=He*He*this._dot4(r[be],ae,Q,ue,z));let $e=.6-je*je-et*et-N*N-T*T;return $e<0?g=0:($e*=$e,g=$e*$e*this._dot4(r[Be],je,et,N,T)),27*(u+h+d+f+g)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}class Tn extends BM{constructor(e,t,n=512,s=512,r,a,o){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=HM(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Lt(this.width,this.height,{type:Jt,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new At({defines:Object.assign({},ua.defines),uniforms:Xi.clone(ua.uniforms),vertexShader:ua.vertexShader,fragmentShader:ua.fragmentShader,blending:Ot,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Bm,this.normalMaterial.blending=Ot,this.pdMaterial=new At({defines:Object.assign({},da.defines),uniforms:Xi.clone(da.uniforms),vertexShader:da.vertexShader,fragmentShader:da.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new At({defines:Object.assign({},ha.defines),uniforms:Xi.clone(ha.uniforms),vertexShader:ha.vertexShader,fragmentShader:ha.fragmentShader,blending:Ot}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new At({uniforms:Xi.clone(Ls.uniforms),vertexShader:Ls.vertexShader,fragmentShader:Ls.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:qo,blendDst:Ai,blendEquation:Gn,blendSrcAlpha:Wo,blendDstAlpha:Ai,blendEquationAlpha:Gn}),this.blendMaterial=new At({uniforms:Xi.clone(Bo.uniforms),vertexShader:Bo.vertexShader,fragmentShader:Bo.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:ka,blendSrc:qo,blendDst:Ai,blendEquation:Gn,blendSrcAlpha:Wo,blendDstAlpha:Ai,blendEquationAlpha:Gn}),this._fsQuad=new jc(null),this._originalClearColor=new De,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new li,this.depthTexture.format=Ri,this.depthTexture.type=Ns,this.normalRenderTarget=new Lt(this.width,this.height,{minFilter:wt,magFilter:wt,type:Jt,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Vf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Tn.OUTPUT.Off:break;case Tn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Ot,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Tn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Ot,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Tn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Ot,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Tn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case Tn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Ot,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Tn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Ot,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new XM,n=e*e*4,s=new Uint8Array(n);for(let a=0;a<e;a++)for(let o=0;o<e;o++){const c=a,l=o;s[(a*e+o)*4]=(t.noise(c,l)*.5+.5)*255,s[(a*e+o)*4+1]=(t.noise(c+e,l)*.5+.5)*255,s[(a*e+o)*4+2]=(t.noise(c,l+e)*.5+.5)*255,s[(a*e+o)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}const r=new Ii(s,e,e,on,rn);return r.wrapS=yn,r.wrapT=yn,r.needsUpdate=!0,r}}Tn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};function Hf(i,e){return(vt.radToDeg(Math.atan2(i,-e))+360)%360}function Kc(i,e,t){return{azimuth:Hf(i,t),elevation:vt.radToDeg(Math.atan2(e,Math.hypot(i,t)))}}const Kh=Kc(1.75,5.96,13.3),Yc={day:Kh,late:Kc(-4.5,3.2,13.3),evening:Kh,plan:Kc(5,12,6)};function Wf(i,e){const t=new _l(16772045);let n=12;e&&!e.home?(n=Math.hypot(e.width,e.depth,e.top-e.bottom)/2,t.target.position.set(e.x,(e.top+e.bottom)/2,e.z)):t.target.position.set(0,3.6,-8.45),t.castShadow=!0;const s=i?1536:2048;return t.shadow.mapSize.set(s,s),t.shadow.normalBias=.012,t.shadow.bias=-15e-5,t.shadow.radius=i?2:3,Object.assign(t.shadow.camera,{left:-n,right:n,top:n,bottom:-n,near:.2,far:2*n+11}),t.shadow.camera.updateProjectionMatrix(),t}function qf(i,{azimuth:e,elevation:t}){const n=vt.degToRad(e),s=vt.degToRad(t),r=Math.sin(n),a=-Math.cos(n),o=Math.sin(s),c=Math.cos(s);i.position.set(r*c,o,a*c).multiplyScalar(i.shadow.camera.right+6).add(i.target.position),i.shadow.camera.up.set(-r*o,c,-a*o),i.updateMatrixWorld()}function jM(i,e,t,n){if(e==="height"){const r=Math.round(i.elevation-n*.8);return{...i,elevation:vt.clamp(r,i.elevation<0?-90:0,90)}}const s=Math.round(i.azimuth+t*1.5);return{...i,azimuth:vt.euclideanModulo(s,360)}}function KM(i,e,t){let n;for(const f of i)f.floor!==e||f.skylight||(!n||f.area>n.area)&&(n=f);if(!n)return Yc;const{center:s,inlet:r}=n,a=s.x-r.x,o=s.z-r.z,c=Hf(a,o),u=(Math.abs(a)>Math.abs(o)?(s.z-t.z)*a:(t.x-s.x)*o)>0?29:-29,h={azimuth:(c+u+360)%360,elevation:28},d={azimuth:(c-u+360)%360,elevation:14};return{...Yc,day:h,evening:h,late:d}}function YM(i,e,t,n){const{near:s,far:r}=e.shadow.camera;i.uniforms.sunSample=t,i.uniforms.sunOrigin=n,i.uniforms.sunDepth={value:1/(r-s)};const a=nt.shadowmap_pars_fragment.replace("float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;",`float phi = interleavedGradientNoise( gl_FragCoord.xy + sunOrigin ) * PI2 + sunSample * 2.39996;
    if (sunSample > 0.) {
      vec2 stepUV = vec2(cos(phi), sin(phi)) * texelSize;
      float nearLit = texture(shadowMap, shadowCoord.xyz + vec3(stepUV, -.18 * sunDepth));
      float farLit = texture(shadowMap, shadowCoord.xyz - vec3(2. * stepUV, 1.25 * sunDepth));
      radius *= .48 + .64 * (1. - nearLit) + .92 * (1. - farLit);
    }`);i.fragmentShader=i.fragmentShader.replace("#include <shadowmap_pars_fragment>",`uniform float sunSample, sunDepth; uniform vec2 sunOrigin;
`+a)}function JM(i,e,t,n,s,r){const{fixed:a,fixtures:o,nav:c,walls:l}=t,u=c.floors.filter(ne=>ne.id!=="exterior"),h=u.length>0&&u.length<c.floors.length,d=Tl(h?{...c,floors:u}:c);h&&(d.width+=4,d.depth+=4,d.bottom=Math.min(...c.floors.map(ne=>ne.elevation)),d.top+=1);const f=c.teleports.find(ne=>ne.id===c.defaultTeleport),g=u.reduce((ne,H)=>!ne||H.elevation>ne.elevation?H:ne,null),b=[],v=[],p=mM(o,a);a.traverse(ne=>{if(!ne.isMesh)return;const H=ne.material;/^(Warm luminaire lens|Bathroom diffuse LED)$/.test(H.name)&&v.push({material:H,intensity:H.emissiveIntensity});const j=/skylight.*glass/i.test(ne.name);if(!/glazing/i.test(ne.name)&&!j)return;const oe=new Gt().setFromObject(ne),de=oe.getCenter(new F),ce=oe.getSize(new F),ye=ce.x>ce.z,Ce=de.clone();j?de.y+=.35:ye?de.z+=de.z<(d.home?-8:d.z)?-1:1:de.x+=Math.sign(de.x-d.x);const we=Math.min(5,Math.max(.15,(j?ce.z:ce.y)*(j?ce.x:ce.x+ce.z)));Ce.x+=(Ce.x-de.x)*.24,Ce.z+=(Ce.z-de.z)*.24,de.y+=Math.max(.26,ce.y*.21),b.push({mesh:ne,floor:ne.userData.floorId==="roof"?g==null?void 0:g.id:ne.userData.floorId,center:de,inlet:Ce,area:we,skylight:j,power:Math.min(18,4.5+ce.y*(ce.x+ce.z)*3.8)})});const S=f.floor==="exterior"?c.teleports.find(ne=>{var H;return ne.floor===((H=u[0])==null?void 0:H.id)})??f:f,y=d.home?Yc:KM(b,S.floor,d),m=IM(d,u,l,b,p,a,s),x={value:0},_={value:!1},w={value:new Ge};let M=!r;const E=FM(i,e,a,n),A={value:0};function P(ne,H){if(!ne.isMeshStandardMaterial)return;const j=RM(ne,A);if(!j&&(H&&E.install(H)||ne.transparent))return;const oe=E_(ne,H);ne.onBeforeCompile=de=>{oe==null||oe(de),m==null||m.apply(de,_,A),YM(de,B,x,w),gM(de,I,D),j==null||j(de),!ne.transparent&&(de.fragmentShader=de.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
        if (sunSample > 0.) gl_FragColor.a += luminance(reflectedLight.indirectDiffuse);`))}}a.traverse(ne=>{ne.isMesh&&P(ne.material,ne)});const C=Array.from({length:5},()=>new xl(15266047,0,6,2)),I=new Float32Array(C.length),D=p.length&&r?pM(i,e,n,C.length):null,L=new vl,k=PM(),B=Wf(n,d);e.add(B,B.target,L,k,...C);const q={day:{fill:.43,sun:5.15,tint:16773081,ambient:1},late:{fill:.4,sun:4.9,tint:16757610,ambient:.64},evening:{fill:.24,sun:.43,tint:10074879,ambient:.39},plan:{sky:new De(15133156),fill:1.12,sun:2.15,tint:16772045,ambient:1}};let O,X,U;const Z=new F(1/0,1/0,1/0);function ie(ne,H,j,oe="day",de,ce=0,ye=!1){var Q;_.value=!1,x.value=ce,ce<2&&E.reset(oe);const Ce=H?q.plan:q[oe],we=H?y.plan:de??y[oe];we!==U&&(E.invalidate(),qf(B,we),i.shadowMap.needsUpdate=!0,U=we),e.background=H?Ce.sky:null,k.visible=!H,H||k.update(B,oe);const Ve=!H&&ne!=="exterior",Oe=!!m&&Ve;m&&(m.tour.value=ye&&Ve);const Ye=H?"layout":ne+oe,Ie=!H&&oe==="evening",st=Ye!==O;if(st){E.invalidate(),O=Ye,A.value=Ie?1:0;const ue=Ve&&oe==="day";X=(Ie?p:b).filter(et=>et.floor===ne);const z=Oe&&X.length===1&&!Ie;if(m){m.evening(Ie&&Oe),m.shade.value=Oe?.96:0,m.singleWindow.value=z&&ue;const et=Ie?p.length?.72:0:Ce.ambient*(ue?1.72:1.35);m.tint.setHex(Ie?16763542:oe==="late"?16763800:14544127).multiplyScalar(Oe?et:0)}L.color.setHex(ue?15594495:13821695),L.groundColor.setHex(ue?16773603:16768710),L.intensity=Ce.fill*(z?1.1:Oe?.87:1)+(E.enabled?0:.2*Ce.ambient),B.intensity=Ce.sun*(h&&!H?1.25:1),ue&&(L.intensity+=.54,B.intensity*=1.5),B.color.setHex(Ce.tint);const je=z?.59:Oe||h?.45:.64;e.environmentIntensity=E.enabled?je*Ce.ambient:0,i.toneMappingExposure=ue?1.16:Oe?1.1:1.02;for(const{material:et,intensity:N}of v)et.emissiveIntensity=N*(Ie?1:.065)}if((ce||ye&&Ve&&!t.detail)&&(M=!0),M&&(m==null||m.bounce(Oe&&!Ie?B:null)),!st&&(H||j&&Z.equals(j.position)))return;if(!H){j?Z.copy(j.position):Z.fromArray(f.position);for(const ue of X)ue.distance=ue.center.distanceTo(Z);X.sort((ue,z)=>ue.distance-z.distance)}D==null||D.select(Ie?X:[]);const ae=((Q=X[C.length])==null?void 0:Q.distance)??1/0;C.forEach((ue,z)=>{const je=X[z];je&&ue.position.copy(je.center),I[z]=Ie?(je==null?void 0:je.beam)??0:0,ue.color.setHex(Ie?(je==null?void 0:je.tint)??16762519:oe==="late"&&!H?16766635:15069695),ue.distance=Ie?Pr:Oe?9:7;const et=Ie?4.3*((je==null?void 0:je.strength)??1):((je==null?void 0:je.power)??0)*Ce.ambient*(Oe?.42:1);ue.intensity=H||!je?0:et*Math.min(1,(ae-je.distance)/1.1),ue.updateMatrixWorld()})}function ge(){E.invalidate(),D==null||D.invalidate()}function he(){m==null||m.invalidate(),ge()}return{update:ie,photoSample(ne,H,j=!0){_.value=j,x.value=ne,H?w.value.copy(H):w.value.set(0,0)},release(){D==null||D.invalidate(),E.release()},restore(){E.restore(),i.shadowMap.needsUpdate=!0},reflect(ne,H,j,oe,de){j==="evening"&&(D==null||D.capture()),E.capture(ne,H,j,oe,de)},invalidateReflection:ge,defaults:y,illuminate:P,invalidate:he,sun:B,get sources(){return X}}}const ZM=`
  uniform highp sampler2D contact;
  uniform bool traced;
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
    vec3 dx = dFdx(p), dy = dFdy(p);
    // A derivative across a silhouette is not a usable surface normal.
    if (p.z < -45. || max(abs(dx.z), abs(dy.z)) > max(.028, -.012 * p.z)) return 1.;
    vec3 normal = normalize(cross(dx, dy));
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
    // A quarter turn per sample balances the four subpixel passes.
    float angle = 6.2831853 * noise + sampleIndex * 1.5707963;
    vec2 direction = vec2(cos(angle), sin(angle));
    const mat2 turn = mat2(-.737369, .67549, -.67549, -.737369);
    // Tracing already includes room-scale occlusion. Keep contacts local.
    int count = moving ? 6 : 12;
    float reach = traced ? .18 : .25;
    vec2 size = vec2(textureSize(contact, 0)) * rasterScale;
    for (int i=0; i<count; ++i) {
      float t = (float(i) + .5) / float(count);
      float radius = .008 + reach * t * t;
      vec2 tap = vUv + scale * radius * direction;
      // Reconstruct at the sampled depth texel, including during a turn.
      vec3 d = viewPosition((floor(tap * size) + .5) / size) - p;
      direction = turn * direction;
      float distance = max(.0001, length(d));
      float horizon = max(0., dot(normal, d) / distance - .06);
      sum += horizon * (1. - smoothstep(.035, reach, distance));
    }
    return max(.27, exp(-sum * (traced ? 3.7 : 3.2) / float(count)));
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
`;function Xf(i,e,t,n){const s=i.getContext(),r=!!n||matchMedia("(pointer:coarse)").matches;if(!i.extensions.has("EXT_color_buffer_float")&&!(r&&i.extensions.has("EXT_color_buffer_half_float")))return null;const a=r?[]:s.getInternalformatParameter(s.RENDERBUFFER,s.RGBA16F,s.SAMPLES);if(!r&&!a.length)return null;const o=new Lt(1,1,{type:Jt,depthTexture:new li(1,1),samples:r?0:Math.min(4,a[0])});i.setRenderTarget(o);const c=s.checkFramebufferStatus(s.FRAMEBUFFER)===s.FRAMEBUFFER_COMPLETE;if(i.setRenderTarget(null),!c)return o.dispose(),null;const l={radius:.15,thickness:.125,scale:1.15},u={radius:.125,thickness:.12,scale:1.1},h=r?null:new Tn(e,t,1,1,void 0,{samples:9,...l},{samples:10,radius:4});h&&(h.setGBuffer(o.depthTexture),h.gtaoRenderTarget.texture.format=Us,h.pdRenderTarget.texture.format=Us,h.pdMaterial.defines.SAMPLE_LUMINANCE="a.r",h.output=Tn.OUTPUT.Off);const d={...n&&{region:{value:n.region},origin:{value:n.origin},fullDepth:{value:n.depth}},moving:{value:!1},rasterScale:{value:new Ge(1,1)},sampleIndex:{value:0},stroke:{value:0},ink:{value:new De},colorMap:{value:o.texture},traced:{value:!1},contact:{value:h?h.pdRenderTarget.texture:o.depthTexture},unproject:{value:t.projectionMatrixInverse},projection:{value:t.projectionMatrix}},f=`
    #define STUDIO_VIEWPORT
    uniform bool moving;
    uniform vec2 rasterScale;
    vec2 rasterUV(vec2 uv) {
      if (!moving) return uv;
      return min(uv * rasterScale, rasterScale - .5 / vec2(textureSize(colorMap, 0)));
    }`,g=new Lt(1,1,{type:Jt,depthBuffer:!1}),b=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    if (stroke > 0.) gl_FragColor.rgb = highlight(gl_FragColor.rgb, gl_FragColor.a);
    gl_FragColor.a = 1.;`,v=new jc(new At({depthWrite:!1,depthTest:!1,uniforms:{...d,colorMap:{value:g.texture}},vertexShader:Ls.vertexShader,fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D colorMap;
        ${f}
        ${Xc}
        void main() {
          gl_FragColor = texture2D(colorMap, rasterUV(vUv));
          ${b}
        }`})),p=new jc(new At({defines:n?{PHOTO_TILE:1}:{},depthWrite:!1,depthTest:!1,uniforms:d,blendSrc:gd,blendDst:vd,vertexShader:Ls.vertexShader,fragmentShader:`
      varying vec2 vUv;
      uniform sampler2D colorMap;
      uniform float sampleIndex;
      ${f}
      ${Xc}
      ${r?ZM:`
        uniform sampler2D contact;
        float visibility() { return mix(1., texture2D(contact, vUv).r, .88); }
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
        ${b}
      }`})),S=new Ge,y=t.projectionMatrixInverse.clone();function m(x,_,w,M,E=!1,A=!1){const P=r&&!n&&w>0;if(d.sampleIndex.value=M,d.moving.value=P,d.traced.value=E&&(A||!!n),d.stroke.value=_.visible?i.getPixelRatio()*1.65:0,d.ink.value=_.ink,n?S.copy(n.size):i.getDrawingBufferSize(S),(S.x!==o.width||S.y!==o.height)&&(o.setSize(S.x,S.y),h==null||h.setSize(Math.round(S.x*.65),Math.round(S.y*.65)),h==null||h.setGBuffer(o.depthTexture)),(M||P)&&g.setSize(S.x,S.y),P||o.scissorTest){const I=d.rasterScale.value;P?i.getSize(I).multiplyScalar(w).floor():I.copy(S);for(const D of[o,g])D.viewport.set(0,0,I.x,I.y),D.scissor.copy(D.viewport),D.scissorTest=P;I.divide(S)}d.unproject.value=x.projectionMatrixInverse,d.projection.value=x.projectionMatrix,h&&x!==h.camera&&(h.camera=x,h.gtaoMaterial.defines.PERSPECTIVE_CAMERA=x.isPerspectiveCamera?1:0,h.gtaoMaterial.needsUpdate=!0);function C(){const I=E&&M===en;I&&y.copy(x.projectionMatrixInverse);const D=I&&_.visible;i.setRenderTarget(o),D&&(_.visible=!1);try{i.render(e,x)}finally{D&&(_.visible=!0)}h&&(h.updateGtaoMaterial(d.traced.value?u:l),h.render(i,null,o)),i.setRenderTarget(M||P?g:null);const L=i.autoClear;try{i.autoClear=M<=1,p.material.blending=M>1?ka:Ot,p.material.blendSrcAlpha=D?Ai:null,p.material.blendDstAlpha=D?wa:null,p.material.blendAlpha=M?1/M:1,p.render(i)}finally{i.autoClear=L,i.setRenderTarget(null)}(M||P)&&!n&&!A&&v.render(i)}if(!M)return C();tM(x,M,S,C)}return m.snapshot=x=>{v.render(i),i.copyFramebufferToTexture(x)},m.frame=()=>({base:g.texture,depth:o.depthTexture,inverse:y,raster:o.texture,stroke:d.stroke.value,ink:d.ink.value}),m.release=()=>{o.dispose(),g.dispose(),h==null||h.dispose(),p.material.dispose(),v.material.dispose()},m.prepare=()=>i.setRenderTarget(o),m}var Jc=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var S=new Uint8Array(p.length),y=0;y<p.length;++y){var m=p.charCodeAt(y);S[y]=m>96?m-97:m>64?m-39:m+4}for(var x=0,y=0;y<p.length;++y)S[x++]=S[y]<60?n[S[y]]:(S[y]-60)*64+S[++y];return S.buffer.slice(0,x)}function c(p,S,y,m,x,_,w){var M=p.exports.sbrk,E=m+3&-4,A=M(E*x),P=M(_.length),C=new Uint8Array(p.exports.memory.buffer);C.set(_,P);var I=S(A,m,x,P,_.length);if(I==0&&w&&w(A,E,x),y.set(C.subarray(A,A+m*x)),M(A-M(0)),I!=0)throw new Error("Malformed buffer data: "+I)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],d=0;function f(p){var S={object:new Worker(p),pending:0,requests:{}};return S.object.onmessage=function(y){var m=y.data;S.pending-=m.count,S.requests[m.id][m.action](m.value),delete S.requests[m.id]},S}function g(p){for(var S="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+v.name+";"+c.toString()+v.toString(),y=new Blob([S],{type:"text/javascript"}),m=URL.createObjectURL(y),x=h.length;x<p;++x)h[x]=f(m);for(var x=p;x<h.length;++x)h[x].object.postMessage({});h.length=p,URL.revokeObjectURL(m)}function b(p,S,y,m,x){for(var _=h[0],w=1;w<h.length;++w)h[w].pending<_.pending&&(_=h[w]);return new Promise(function(M,E){var A=new Uint8Array(y),P=++d;_.pending+=p,_.requests[P]={resolve:M,reject:E},_.object.postMessage({id:P,count:p,size:S,source:A,mode:m,filter:x},[A.buffer])})}function v(p){var S=p.data;self.ready.then(function(y){if(!S.id)return self.close();try{var m=new Uint8Array(S.count*S.size);c(y,y.exports[S.mode],m,S.count,S.size,S.source,y.exports[S.filter]),self.postMessage({id:S.id,count:S.count,action:"resolve",value:m},[m.buffer])}catch(x){self.postMessage({id:S.id,count:S.count,action:"reject",value:x})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,S,y,m,x){c(r,r.exports.meshopt_decodeVertexBuffer,p,S,y,m,r.exports[l[x]])},decodeIndexBuffer:function(p,S,y,m){c(r,r.exports.meshopt_decodeIndexBuffer,p,S,y,m)},decodeIndexSequence:function(p,S,y,m){c(r,r.exports.meshopt_decodeIndexSequence,p,S,y,m)},decodeGltfBuffer:function(p,S,y,m,x,_){c(r,r.exports[u[x]],p,S,y,m,r.exports[l[_]])},decodeGltfBufferAsync:function(p,S,y,m,x){return h.length>0?b(p,S,y,u[m],l[x]):a.then(function(){var _=new Uint8Array(p*S);return c(r,r.exports[u[m]],_,p,S,y,r.exports[l[x]]),_})}}})();function Yh(i){const e=i.map(([n])=>n),t=i.map(([,n])=>n);return{left:Math.min(...e),right:Math.max(...e),back:Math.min(...t),front:Math.max(...t)}}function Jh(i,e){const t=[];return i.traverse(n=>{if(!n.isMesh)return;n.geometry.boundingBox||n.geometry.computeBoundingBox();const s=n.geometry.boundingBox.clone().applyMatrix4(n.matrixWorld);n.intersectsFrustum=r=>r.intersectsBox(s),t.push({mesh:n,box:s,matrix:e?n.matrixWorld.clone():null})}),t}function $M(i){var s;const e=[],t=(r,a)=>Math.abs(r-a)<1e-5,n=Array.from({length:4},()=>new F);for(const{mesh:r}of i){const{material:a,geometry:o,matrixWorld:c}=r;if(!a.userData.wallId||a.transparent||a.alphaTest||a.side!==sn)continue;const l=(s=o.index)==null?void 0:s.array;if(l)for(let u=0;u+5<l.length;u+=6){if(l[u]!==l[u+3]||l[u+2]!==l[u+4])continue;for(let S=0;S<4;S++){const y=l[u+(S===3?5:S)];n[S].fromBufferAttribute(o.attributes.position,y).applyMatrix4(c)}let[h,d,f,g]=n;if(t(h.y,d.y)&&([d,g]=[g,d]),!t(h.x,d.x)||!t(h.z,d.z)||!t(f.x,g.x)||!t(f.z,g.z)||!t(d.y,f.y)||!t(h.y,g.y))continue;const b=t(h.z,f.z);if(!b&&!t(h.x,f.x))continue;const v=b?h.x:h.z,p=b?f.x:f.z;Math.abs(v-p)<1.2||Math.abs(h.y-f.y)<2||e.push({alongX:b,plane:b?h.z:h.x,left:Math.min(v,p)+.04,right:Math.max(v,p)-.04,bottom:Math.min(h.y,f.y)+.04,top:Math.max(h.y,f.y)-.04})}}return e}function QM(i,e,{min:t,max:n}){for(const s of i){const{alongX:r,plane:a}=s,o=r?e.z:e.x,c=r?t.z:t.x,l=r?n.z:n.x;if(o<a?c<=a+.02:l>=a-.02)continue;const u=(a-o)/(c-o),h=(a-o)/(l-o),d=Math.max(u,h);if(e.y+d*(t.y-e.y)<=s.bottom||e.y+d*(n.y-e.y)>=s.top)continue;const f=r?e.x:e.z,g=(r?t.x:t.z)-f,b=(r?n.x:n.z)-f;if(f+Math.min(g*u,g*h)>s.left&&f+Math.max(b*u,b*h)<s.right)return!0}return!1}var Fa,jf;class Zh{constructor(e,t){Jl(this,Fa);var s;const n=e.floors.find(r=>r.id==="main");n&&((s=e.stairs)!=null&&s.footprint)&&(this.height=n.elevation-.104,this.polygon=n.polygon,this.edges=n.polygon.map((r,a,o)=>Yh([r,o[(a+1)%o.length]])),this.edges.push(Yh(e.stairs.footprint))),this.fixed=Jh(t,!1),this.entries=this.fixed,this.walls=$M(this.fixed),this.eye=new F}sync(e){this.entries=this.fixed.concat(Jh(e,!0)),this.bypass=void 0}update(e,t){const n=t||this.height!==void 0&&Math.abs(e.y-this.height)<.15,s=n!==this.bypass||!this.eye.equals(e);this.bypass=n,this.eye.copy(e),s&&(this.active=this.walls.filter(r=>e.y>r.bottom&&e.y<r.top&&Math.abs((r.alongX?e.z:e.x)-r.plane)>.35));for(const{mesh:r,box:a,matrix:o}of this.entries){if(o&&!o.equals(r.matrixWorld))o.copy(r.matrixWorld),a.copy(r.geometry.boundingBox).applyMatrix4(o);else if(!s)continue;r.layers.set(!n&&(Zl(this,Fa,jf).call(this,a)||QM(this.active,e,a))?1:0)}}}Fa=new WeakSet,jf=function({min:e,max:t}){const{x:n,y:s,z:r}=this.eye,a=this.height;if(a===void 0||(s>a?t.y>=a:e.y<=a))return!1;const o=(a-s)/(e.y-s),c=(a-s)/(t.y-s),l=.06,u=n+Math.min(o*(e.x-n),c*(e.x-n))-l,h=n+Math.max(o*(t.x-n),c*(t.x-n))+l,d=r+Math.min(o*(e.z-r),c*(e.z-r))-l,f=r+Math.max(o*(t.z-r),c*(t.z-r))+l;for(const g of this.edges)if(h>=g.left&&u<=g.right&&f>=g.back&&d<=g.front)return!1;return Pi(u,d,this.polygon)};function eS(i){i.updateMatrixWorld(!0);const e=[],t=new F,n=new F,s=new F;if(i.traverse(r=>{if(!r.isMesh||!(r.userData.walkthroughGround||r.parent.userData.walkthroughGround))return;const{index:a,attributes:{position:o}}=r.geometry,c=r.matrixWorld.determinant()<0,l=(u,h)=>u.fromBufferAttribute(o,a?a.getX(h):h).applyMatrix4(r.matrixWorld);for(let u=0;u<((a==null?void 0:a.count)??o.count);u+=3){l(t,u),l(n,u+1),l(s,u+2);const h=n.x-t.x,d=n.z-t.z,f=s.x-t.x,g=s.z-t.z,b=h*g-d*f;if((c?-b:b)>=-1e-9)continue;const v=n.y-t.y,p=s.y-t.y;Math.hypot(v*g-p*d,p*h-v*f)>Math.abs(b)||e.push(Math.min(t.x,n.x,s.x),Math.max(t.x,n.x,s.x),Math.min(t.z,n.z,s.z),Math.max(t.z,n.z,s.z),t.x,t.z,g/b,-f/b,-d/b,h/b,t.y,v,p)}}),!e.length)throw Error("Missing model ground");return new Float32Array(e)}function tS(i,e,t,n,s){let r=-1/0;for(let a=0;a<i.length;a+=13){if(e<i[a]||e>i[a+1]||t<i[a+2]||t>i[a+3])continue;const o=e-i[a+4],c=t-i[a+5],l=o*i[a+6]+c*i[a+7],u=o*i[a+8]+c*i[a+9];if(l<-1e-5||u<-1e-5||l+u>1.00001)continue;const h=i[a+10]+l*i[a+11]+u*i[a+12];h>=n&&h<=s&&h>r&&(r=h)}return r}async function nS(i,e){const t=eS(i);let n=tS.bind(null,t),s="JS";if(e)try{const{instance:{exports:{memory:a,sample:o}}}=await WebAssembly.instantiate(e);a.grow(Math.max(0,Math.ceil(t.byteLength/65536)-1)),new Float32Array(a.buffer).set(t),n=o.bind(null,t.byteLength),s="WASM"}catch(a){console.warn("Using JS ground queries",a)}function r(a,o,c,l=.3){const u=c-l,h=c+l;let d=n(a,o,u,h);if(!Number.isFinite(d))for(const[f,g]of[[.018,0],[-.018,0],[0,.018],[0,-.018]])d=Math.max(d,n(a+f,o+g,u,h));return d}return{height:r,engine:s,triangles:t.length/13}}const $h=["living_sofa","dining_chair_1","living_coffee_table","counter_chair_1","office_desk","living_floor_lamp","primary_bed","dining_table","family_rug","kitchen_refrigerator"],iS={living_sofa:"Living room sofa",living_coffee_table:"Coffee table",living_floor_lamp:"Floor lamp",living_side_table:"Side table",living_rust_pillow:"Pleated pillow",family_sofa:"Family room sofa",family_console:"TV console",kitchen_refrigerator:"Refrigerator",laundry_washer:"Washer & dryer",laundry_dryer:"Dryer",hall_soap:"Hall soap dispenser",lower_soap:"Lower soap dispenser"};function zo(i){return(i.toLowerCase().normalize("NFD").replace(new RegExp("\\p{Diacritic}","gu"),"").match(/[a-z0-9]+/g)??[]).map(t=>t.replace(/shelves$/,"shelf").replace(/ches$/,"ch").replace(/(.)s$/,"$1"))}const sS={sofa:"couch settee",counter:"kitchen bar barstool stool",throw:"pillow cushion",pot:"planter plant",side:"end",chair:"seat",rug:"carpet",pillow:"cushion",nightstand:"night stand bedside table",bookcase:"bookshelf shelf shelving",lamp:"light lighting",refrigerator:"fridge",washer:"washing machine",tv:"television",console:"media stand",monitor:"display screen",computer:"pc desktop",curtain:"drape",ottoman:"footstool pouf",primary:"master"};function br(i){return iS[i]??Ef(i).replace(/^Counter chair/,"Counter stool").replace(/^Living throw/,"Throw pillow").replace(/^Family books/,"Book set")}function rS(i){const e=i.map(t=>{const n=br(t.id),s=zo([t.id,n,t.model,t.category].join(" "));(s.includes("living")||s.includes("family"))&&s.push("room");const r=s.concat(zo(s.map(c=>sS[c]).join(" ")));t.id==="office_chair"&&r.push("desk","task","computer","gaming"),t.id==="office_desk"&&r.push("standing","workstation");const a=$h.indexOf(t.id),o=a>=0?a:$h.length+ +!!t.support;return{item:t,name:n,terms:r,keys:s,rank:o}});return e.sort((t,n)=>t.rank-n.rank||t.name.localeCompare(n.name)),(t,n="all")=>{const s=zo(t),r=e.filter(({item:c})=>n==="all"||c.category===n),a=r.filter(({keys:c})=>s.every(l=>c.includes(l)));if(a.length)return a;const o=r.filter(({terms:c})=>s.every(l=>c.includes(l)));return o.length?o:r.filter(({terms:c})=>s.every(l=>c.some(u=>u.includes(l))))}}const aS=Jc.supported&&Jc.ready.then(()=>!0,()=>!1);class Kf extends Error{}async function oS(i,e,t){var u,h;const n=!!((u=e.groups)!=null&&u.length),s={fixed:0,furniture:0},r=fetch(e.snapshot?"./ground.wasm":"/ground.wasm",{signal:(h=AbortSignal.timeout)==null?void 0:h.call(AbortSignal,8e3)}).then(d=>d.arrayBuffer()).catch(()=>null);let a=0;const o=async(d,f=!1)=>{const g=new ff,b=new gl().setResponseType("arraybuffer");let v=d+".glb";if(!f&&d==="fixed"&&await aS){g.setMeshoptDecoder(Jc);const x=new URLSearchParams(location.search).get("room"),_=n&&(!x||x===e.nav.defaultTeleport);e.snapshot?_&&e.files.includes("entry.glb.gz")&&(v="entry.glb"):b.setRequestHeader({"X-Studio-Meshopt":_?"entry":"1"})}const p=x=>{if(!x.total)return;s[d]=Math.min(1,x.loaded/x.total);const _=Math.floor(n?76*s.fixed:40*s.fixed+36*s.furniture);_<=a||(a=_,i(3+_,_===76?"Unpacking materials…":"Opening "+e.projectName+" · "+(3+_)+"%"))},S=t+v+(e.snapshot?".gz":""),y=d==="fixed"?"building":"furniture";let m="The "+y+" download was interrupted. Tap Try again to reconnect.";try{let x;if(f){const A=new AbortController,P=setTimeout(()=>A.abort(),45e3);try{const C=await fetch(S,{cache:"no-store",signal:A.signal});if(C.status!==200)throw m="The server couldn’t send the "+y+" file (HTTP "+C.status+").",Error(m);x=await C.arrayBuffer()}finally{clearTimeout(P)}}else{const A=setTimeout(()=>b.abort(),45e3);try{x=await b.loadAsync(S,p)}finally{clearTimeout(A)}}m="The browser couldn’t read the "+y+" file. Try reopening this view in Safari or Chrome.";const{scene:_,parser:w}=await g.parseAsync(e.snapshot?await vf(x):x,t);if(d!=="fixed")return _;m="The building opened, but the floor for walking couldn’t be prepared.";const M=await nS(_,await r),E=_.userData.studioDetail;return delete _.userData.studioDetail,{fixed:_,ground:M,detail:E&&{...E,parser:w}}}catch(x){if(f)throw new Kf(m,{cause:x});return console.warn("Retrying the complete "+y,x),i(3+a,"Opening the full "+y+"…"),o(d,!0)}},[c,l]=await Promise.all([o("fixed"),n?null:o("furniture")]);return{...e,...c,furniture:l,root:t}}const Go=new WeakMap;function Ma(i){if(!i)return new De(1,1,1);if(i.userData.studioMean)return new De().setScalar(i.userData.studioMean);if(Go.has(i))return Go.get(i);const e=document.createElement("canvas");e.width=e.height=12;const t=e.getContext("2d");t.drawImage(i.image,0,0,12,12);const n=t.getImageData(0,0,12,12).data,s=[0,0,0];for(let a=0;a<n.length;a+=4)for(let o=0;o<3;o++)s[o]+=n[a+o];const r=new De(...s.map(a=>Math.max(.04,a/36720))).convertSRGBToLinear();return Go.set(i,r),r}function Yf(i,e,t){var a;const{material:n}=i,s=R_(i,t)||n.tint!==e;n.tint=e,n.base||(n.base=n.color.clone());const r=e??((a=Bs[t==null?void 0:t.material])==null?void 0:a.color);if(!r)n.color.copy(n.base);else{const{r:o,g:c,b:l}=n.mean??(n.mean=Ma(n.map));n.color.set(r).multiply(new De(1/o,1/c,1/l))}return s}function fa(i,e){var n;const t=i.userData.finish;return Yf(i,e.colors[t],(n=e.finishes)==null?void 0:n[t])}class Qh{static rendererFor(e){return new g_({canvas:e,antialias:!matchMedia("(pointer:coarse)").matches,powerPreference:"high-performance"})}constructor(e,t){var r;this.canvas=e,this.data=t,this.catalog=new Map(t.items.map(a=>[a.id,a])),this.walls=dy(t),this.renderer=t.renderer;const n=this.renderer;n.toneMapping=el,n.toneMappingExposure=1.02,n.shadowMap.enabled=!0,n.shadowMap.type=dr,n.shadowMap.autoUpdate=!1,this.scene=new Ba,this.eye=new jt(63,1,.035,86),this.eye.rotation.order="YXZ",this.plan=new fi(-1,1,1,-1,.1,70),this.frame=Tl(t.nav),this.floor=t.nav.teleports.find(a=>a.id===t.nav.defaultTeleport).floor,this.center=new F(this.frame.x,this.elevation,this.frame.z),this.zoom=1,this.tilt=!1,this.ray=new Sl,this.fixed=t.fixed,this.furniture=new xn,this.scene.add(this.fixed,this.furniture),this.nodes=new Map,this.templates=new Map,this.finishes=new Map,this.parts=[],this.frames=0,this.touring=!1,this.sample=0,this.registerFixed(this.fixed,(r=t.detail)==null?void 0:r.slots),t.furniture&&this.attachFurniture(t.furniture),this.shade=Xf(n,this.scene,this.eye),this.selection=new xM(!!this.shade),this.scene.add(this.selection);const s=matchMedia("(pointer:coarse)").matches||!this.shade;this.tourPace=s&&this.shade?eM(n.getContext()):null,this.tourSample=0,this.light=JM(n,this.scene,t,s,Ma,!!this.shade),this.shade?this.trace=wM(this,s,Ma):this.traceIssue="This browser couldn’t create the floating-point buffers needed for path tracing.",this.contacts=TM(this.scene,t.nav.floors),n.info.autoReset=!1,this.scene.updateMatrixWorld(!0),this.scene.matrixWorldAutoUpdate=!1,this.occlusion=new Zh(t.nav,this.fixed)}registerFixed(e,t){this.traverseMeshes(e,(n,s)=>{var l,u;const r=n.userData.houseCollection||n.userData.floorId||n.userData.browserCeiling?n.userData:n.parent.userData,a=n.material;n.userData.traceSlot=(t==null?void 0:t[s])??s;const o=a.userData.paintId??"fixed:"+n.userData.traceSlot;n.userData.finish=o,n.material=a.clone(),(u=(l=this.light)==null?void 0:l.illuminate)==null||u.call(l,n.material,n),this.finishes.has(o)||this.finishes.set(o,[]),this.finishes.get(o).push(n),this.design&&fa(n,this.design);const c=r.browserCeiling||r.floorId==="roof";this.parts.push({mesh:n,floor:r.floorId,ceiling:c})})}attachDetails(e){var t,n,s;(t=this.trace)==null||t.invalidate(),this.registerFixed(e,this.data.detail.lateSlots),this.fixed.add(e),(s=(n=this.light).invalidate)==null||s.call(n),e.updateMatrixWorld(!0),this.occlusion=new Zh(this.data.nav,this.fixed),this.occlusion.sync(this.furniture),this.visibility(),this.data.detail=null}prepare(){var e,t;if(!((e=this.data)!=null&&e.recovering)){this.selection.setMeshes([this.parts[0].mesh]);try{(t=this.shade)==null||t.prepare(),this.renderer.compile(this.scene,this.eye)}finally{this.renderer.setRenderTarget(null),this.selection.setMeshes([])}this.furniture.children.some(n=>n.model)&&(this.renderer.shadowMap.needsUpdate=!0)}}traverseMeshes(e,t){let n=0;e.traverse(s=>{if(!s.isMesh)return;const r=s.material;s.castShadow=!r.transparent,s.receiveShadow=!0,r.transparent&&(r.depthWrite=!1,r.forceSinglePass=!0);for(const a of["map","normalMap","roughnessMap"])r[a]&&(r[a].anisotropy=4);C_(s),t(s,n++)})}mount(e,t){const n=this.templates.get(t.source);if(!n||e.model)return;const s=n.clone();s.position.setScalar(0),s.rotation.y=0,delete s.userData.itemId,s.traverse(r=>{var a,o;r.isMesh&&(r.material=r.material.clone(),r.userData.instance=t.id,(o=(a=this.light)==null?void 0:a.illuminate)==null||o.call(a,r.material,r),fa(r,t))}),e.add(s),e.model=s}unmount(e){e.model&&(e.model.removeFromParent(),e.model.traverse(t=>{t.isMesh&&t.material.dispose()}),e.model=null)}attachFurniture(e,t){var s;const n=new Map;if(e.traverse(r=>{const a=r.userData.itemId;if(a){if(!this.catalog.has(a)||n.has(a)||this.templates.has(a))throw Error("Unexpected furniture source: "+a);n.set(a,r)}}),t&&(n.size!==t.length||t.some(r=>!n.has(r))))throw Error("Incomplete furniture group");for(const r of n.values())r.removeFromParent();for(const[r,a]of n)this.traverseMeshes(a,(o,c)=>{o.userData.finish="part:"+c}),this.templates.set(r,a);if(this.design){for(const r of this.design.pieces){if(!n.has(r.source))continue;const a=this.nodes.get(r.id);this.mount(a,r),a.updateWorldMatrix(!0,!0)}this.refreshFurniture(),n.has((s=this.nodes.get(this.selected))==null?void 0:s.userData.itemId)&&this.select(this.selected)}}releaseFurniture(e){var r,a;const t=new Set(e);for(const o of[this.selected,(r=this.pin)==null?void 0:r.instance]){const c=this.nodes.get(o);if(c&&(t.has(c.userData.itemId)||t.has((a=c.parent)==null?void 0:a.userData.itemId)))return!1}for(const o of this.design.pieces)t.has(o.source)&&this.unmount(this.nodes.get(o.id));const n=new Set;function s(o,c){o.traverse(l=>{if(l.isMesh){c(l.geometry),c(l.material);for(const u of Object.values(l.material))u!=null&&u.isTexture&&!u.userData.studioTile&&c(u)}})}for(const o of t){const c=this.templates.get(o);c&&(s(c,l=>n.add(l)),this.templates.delete(o))}for(const o of this.templates.values())s(o,c=>n.delete(c));for(const o of n)o.dispose();return this.refreshFurniture(),!0}refreshFurniture(){var e,t,n;(e=this.trace)==null||e.invalidate(),(n=(t=this.light)==null?void 0:t.invalidateReflection)==null||n.call(t),this.occlusion.sync(this.furniture),this.dirty=this.contactsDirty=!0,this.shadowDue||(this.shadowDue=performance.now()+150),this.templates.size===this.catalog.size&&(this.renderer.shadowMap.needsUpdate=!0)}sync(e){var s;const t=((s=this.design)==null?void 0:s.pieces.length)!==e.pieces.length||e.pieces.some((r,a)=>{const o=this.design.pieces[a];return o.id!==r.id||o.source!==r.source||o.parent!==r.parent||o.angle!==r.angle||r.p.some((c,l)=>c!==o.p[l])});if(this.design=e,!t){this.paint(e);return}const n=new Map(e.pieces.map(r=>[r.id,r.source]));for(const[r,a]of this.nodes)a.userData.itemId!==n.get(r)&&(a.removeFromParent(),this.unmount(a),this.nodes.delete(r));for(const r of e.pieces){let a=this.nodes.get(r.id);a||(a=new xn,a.userData.itemId=r.source,this.mount(a,r),this.nodes.set(r.id,a)),a.position.fromArray(r.p),a.rotation.y=r.angle}for(const r of e.pieces){const a=this.nodes.get(r.id),o=r.parent?this.nodes.get(r.parent):this.furniture;a.parent!==o&&o.add(a)}this.furniture.updateMatrixWorld(!0),this.occlusion.sync(this.furniture),this.placements=e.pieces.map(r=>{const a=this.nodes.get(r.id),o=this.catalog.get(r.source);return{...Oc(a,o.size),id:r.id,source:r.source,parent:r.parent,name:br(r.source)}}),this.blocks=[...this.walls,...this.placements.filter(r=>r.top-r.y>.1)],this.paint(e),this.visibility()}paint(e){var t,n,s,r,a,o;(t=this.trace)==null||t.invalidate(),(s=(n=this.light)==null?void 0:n.invalidateReflection)==null||s.call(n);for(const c of this.finishes.values())for(const l of c)fa(l,e)&&((a=(r=this.light)==null?void 0:r.invalidate)==null||a.call(r));for(const c of e.pieces)(o=this.nodes.get(c.id).model)==null||o.traverse(l=>{l.isMesh&&fa(l,c)});this.dirty=!0}preview(e,t,n){var r,a,o,c,l;if(!e)return;(r=this.trace)==null||r.invalidate();const s=e.instance?[e.mesh]:this.finishes.get(e.finish);for(const u of s)Yf(u,t,n);e.instance?(o=(a=this.light)==null?void 0:a.invalidateReflection)==null||o.call(a):(l=(c=this.light)==null?void 0:c.invalidate)==null||l.call(c),this.dirty=!0}originalColor(e){const t=e.mesh.material,n=Ma(hf(t));return"#"+(t.base??t.color).clone().multiply(n).getHexString()}itemCenter(e){const t=this.nodes.get(e),n=this.catalog.get(t.userData.itemId).size[2];return t.localToWorld(new F(0,n/2,0))}primaryPart(e){let t,n=-1;const s=new F;return this.nodes.get(e).traverse(r=>{if(!r.isMesh||r.userData.instance!==e||r.material.transparent)return;r.geometry.boundingBox.getSize(s);const a=s.x*s.y+s.y*s.z+s.x*s.z;a>n&&(n=a,t=r)}),t?this.describe(t,this.itemCenter(e)):null}mark(e,t){if(this.pin=e,e){const n=e.instance?t.map(s=>s.mesh):this.parts.filter(({mesh:s})=>s.userData.finish===e.finish).map(({mesh:s})=>s);this.selection.setMeshes(n)}else this.selected||this.selection.setMeshes([]);this.dirty=!0}positionTools(){const e=this.pin,t=this.selected,n=document.getElementById("grip"),s=document.getElementById("marker");if(t||(n.hidden=!0),e||(s.hidden=!0),!e&&!t)return;const r=e?e.mesh.localToWorld(e.local.clone()):this.itemCenter(t);r.project(this.camera);const a=e?s:n;if(a.hidden=Math.abs(r.z)>1||Math.abs(r.x)>1||Math.abs(r.y)>1,a.hidden)return;const o=(1+r.x)*this.canvas.clientWidth/2,c=(1-r.y)*this.canvas.clientHeight/2;a.style.left=(e?o:vt.clamp(o,25,this.canvas.clientWidth-25))+"px";let l=c;if(t&&!this.overhead){const u=this.nodes.get(t),h=this.catalog.get(u.userData.itemId).size[2],d=u.localToWorld(new F(0,h,0)).project(this.camera);l=Math.min(c,(1-d.y)*this.canvas.clientHeight/2)}a.style.top=(e?c:Math.max(88,l-40))+"px"}visibility(){for(const{mesh:e,ceiling:t,floor:n}of this.parts)e.visible=!this.overhead||!t&&(!n||n===this.floor||n==="stairs");for(const e of this.placements)e.parent||(this.nodes.get(e.id).visible=!this.overhead||Al(this.data.nav.floors,e.y).id===this.floor);this.renderer.shadowMap.needsUpdate=!0,this.contactsDirty=!0,this.dirty=!0}setView(e,t,n=!1){const s=this.overhead!==e||e&&this.floor!==t;this.overhead=e,this.floor=t,this.camera=e?this.plan:this.eye,n&&(this.zoom=1,this.center.set(this.frame.x,this.elevation,this.frame.z)),s&&this.visibility(),this.resize()}get elevation(){return this.data.nav.floors.find(e=>e.id===this.floor).elevation}resize(){const{clientWidth:e,clientHeight:t}=this.canvas;if(!e||!t)return;const n=matchMedia("(pointer:coarse)").matches,s=n?Math.max(1.6,Math.min(2,Math.sqrt(14e5/(e*t)))):1.6;this.fullRatio=this.data.recovering?Math.min(1,Math.sqrt(9e5/(e*t))):Math.min(devicePixelRatio,s,Math.sqrt(21e5/(e*t))),this.motionRatio=n?Math.min(this.fullRatio,1.2):this.fullRatio,this.lastMotion=-1/0,this.moving=!1;const r=this.renderer.getSize(new Ge);(r.x!==e||r.y!==t||this.renderer.getPixelRatio()!==this.fullRatio)&&this.renderer.setDrawingBufferSize(e,t,this.fullRatio);const a=this.pin||this.selected?Math.max(t,this.canvas.parentElement.clientHeight):t,o=e/a,c=2*Math.atan(Math.tan(vt.degToRad(25.5))/o);this.eye.fov=vt.clamp(vt.radToDeg(c),63,92);const l=vt.clamp((.72-o)/2,0,.115);if(this.eye.setViewOffset(e,a,0,a*l,e,t),!this.overhead&&a>t){this.eye.updateMatrixWorld();const h=(1-(this.pin?this.pin.mesh.localToWorld(this.pin.local.clone()):this.itemCenter(this.selected)).project(this.eye).y)*t/2,d=vt.clamp(h-t*.78,0,a-t);d&&this.eye.setViewOffset(e,a,0,a*l+d,e,t)}this.updatePlan()}updatePlan(e=!1){const t=this.canvas.clientWidth,n=this.canvas.clientHeight,s=document.getElementById("inspector"),r=matchMedia("(max-width: 700px) and (orientation: portrait)").matches,a=!r&&!s.hidden?s.offsetWidth+24:0,o=r||t-a<n*.88,c=Math.max(180,t-a-60),l=Math.max(150,n-(n<580?120:195)),{width:u,depth:h,home:d}=this.frame,f=Math.min(c/(o?u:h),l/(o?h:d?9.2:u))*this.zoom,g=this.plan;Object.assign(g,{left:-(t-a)/2/f,right:(t+a)/2/f,top:(n/2-5)/f,bottom:-(n/2+5)/f}),g.up.set(o?0:-1,0,o?-1:0),g.position.copy(this.center).addScaledVector(g.up,this.tilt?-10:0),g.position.y+=24,g.lookAt(this.center),g.updateProjectionMatrix(),g.updateMatrixWorld(),this.moving=e,this.dirty=!0}requestMotionFrame(){this.moving=!0,this.dirty=!0}pointer(e,t){const n=this.canvas.getBoundingClientRect();return this.camera.updateMatrixWorld(),this.ray.setFromCamera({x:(e-n.left)/n.width*2-1,y:1-(t-n.top)/n.height*2},this.camera),this.ray}plane(e,t,n){const r=this.pointer(e,t).ray.intersectPlane(new Bn(new F(0,1,0),-n),new F);return r&&r.distanceTo(this.camera.position)<55?r:null}pick(e,t){const s=this.pointer(e,t).intersectObjects([this.fixed,this.furniture],!0);for(const{object:r,point:a}of s){if(!r.visible||r.material.transparent)continue;let o=!0;for(let c=r.parent;c;c=c.parent)c.visible||(o=!1);if(o)return this.describe(r,a)}return null}describe(e,t){var c;const{finish:n,instance:s}=e.userData,r=e.material,a=((c=r.userData.paintId)==null?void 0:c.replace(/^(main|lower)_/,"").replaceAll("_"," ").replace("."," · "))??r.userData.sourceMaterial??r.name,o=e.worldToLocal(t.clone());return{mesh:e,finish:n,instance:s,point:t,local:o,name:Ef(a.replace(/^Photos? (2026-04 )?- /,""))}}feedback(e,t=this.nodes.get(e)){const n=this.catalog.get(t.userData.itemId),s=Oc(t,n.size),r=t.parent.userData.itemId?this.placements.find(o=>this.nodes.get(o.id)===t.parent):null;if(r&&oi(r,s.x,s.z)>.001)return"Outside support";if(!r||r.source==="family_bookcase"||r.source==="family_sofa")for(const o of[-1,1])for(const c of[-1,1]){const l=s.x+o*s.hw*s.c+c*s.hd*s.s,u=s.z-o*s.hw*s.s+c*s.hd*s.c;if(r){if(oi(r,l,u)>.001)return"Overhangs support"}else if(!Number.isFinite(this.data.ground.height(l,u,this.elevation,.12)))return"Beyond floor edge"}if(this.walls.some(o=>ui(s,o)))return"Overlaps a wall or fixture";const a=this.placements.find(o=>o.id!==e&&o.parent!==e&&o!==r&&ui(s,o,.02));return a?"Overlaps "+a.name.toLowerCase():""}previewTransform(e){var t,n,s;(t=this.trace)==null||t.invalidate(),(s=(n=this.light)==null?void 0:n.invalidateReflection)==null||s.call(n),e.updateMatrixWorld(!0),this.renderer.shadowMap.needsUpdate=!0,this.contactsDirty=!0,this.requestMotionFrame()}select(e){this.contactsDirty=!0,this.selected=e;const t=e?this.feedback(e):"",n=e?this.nodes.get(e).getObjectsByProperty("isMesh",!0).filter(s=>s.userData.instance===e&&!s.material.transparent):[];return this.selection.setMeshes(n,!!e,!!t),this.dirty=!0,t}render(e=!0,t=0){var v,p,S;const n=this.renderer,s=!t&&!!this.touring,r=s&&this.tourPace,a=this.tourResize;a&&(this.tourResize=!1,this.resize()),this.shadowDue&&(n.shadowMap.needsUpdate||!this.tourSample&&performance.now()>=this.shadowDue)&&(this.shadowDue=0,n.shadowMap.needsUpdate=!0,this.dirty=!0);const o=!((v=this.data)!=null&&v.recovering)&&this.shade,c=o&&!this.comparing,l=((p=this.trace)==null?void 0:p.enabled)&&c&&!this.overhead;(!r||this.dirty||!o)&&(this.tourSample=0);const u=t||this.fullRatio;if(!this.dirty&&(!c||this.sample===en)&&n.getPixelRatio()===u)return l&&this.canvas.dataset.complete&&(t||performance.now()>=this.stillAt+350)?this.trace.tick(!!t):void 0;const h=performance.now();if(this.dirty)(S=this.trace)==null||S.reset(!!l),this.sample=0,this.stillAt=t?h:h+160;else if(!this.tourSample){if(h<this.stillAt)return;c&&this.sample++}const d=h-this.lastMotion,f=!s&&!t&&!this.comparing&&this.moving&&d<160?this.motionRatio:u,g=o?u:f;g!==n.getPixelRatio()&&n.setDrawingBufferSize(this.canvas.clientWidth,this.canvas.clientHeight,g),this.lastMotion=this.moving?h:-1/0,this.moving=!1,this.dirty=!1,this.tourSample||(this.light.update(this.floor,this.overhead,this.eye,this.lighting,this.sunPosition,this.sample,s),this.tourCpu=0,n.info.reset()),this.contactsDirty&&(this.contacts(this.placements,this.nodes),this.contactsDirty=!1),this.tourSample||this.occlusion.update(this.eye.position,this.overhead||n.shadowMap.needsUpdate),this.sample===1&&!this.overhead&&!this.data.detail&&(this.selection.visible=!1,this.light.reflect(this.eye,this.data.nav.floors.find(y=>y.id===this.floor),this.lighting,this.furniture,!!l));const b=!!(t&&l&&this.sample);if(b&&this.light.photoSample(this.sample),this.selection.show(e),s&&o&&!this.sample){let y=en;r&&this.tourSample<en/2&&(y=n.shadowMap.needsUpdate&&!this.tourSample&&!a?1:en/2);for(let m=this.tourSample+1;m<=y;m++){this.light.photoSample(m,void 0,!1);const x=m<en&&!(a&&m===y);o(this.camera,this.selection,0,m,!1,x)}if(r&&r.mark(),this.tourSample=y===en?0:y,this.tourSample){this.tourCpu+=performance.now()-h;return}}else if(o){const y=b||s&&this.sample<en;o(this.camera,this.selection,f<u?f:0,this.sample,l&&!s,y)}else n.render(this.scene,this.camera);if(this.positionTools(),this.frames++,this.canvas.dataset.stats=JSON.stringify({ao:!!o,engine:this.data.ground.engine,frames:this.frames,sample:this.sample,zoom:this.zoom,calls:n.info.render.calls,triangles:n.info.render.triangles,cpu:this.tourCpu+(performance.now()-h),ratio:f}),t&&!l&&(!c||this.sample===en))return 1}}const Ze=i=>document.getElementById(i),nn={x:16,y:32,width:420,height:196};function ed(i){return new bg().setFromPoints(i.polygon.map(([e,t])=>new Ge(e,t)))}class cS{constructor(e,t){var h,d,f,g;this.world=e,this.nav=e.data.nav;const n=e.frame;this.mapScale=n.home?21:Math.min((nn.width-16)/n.depth,(nn.height-16)/n.width);const s=n.home?47:nn.x+nn.width/2+this.mapScale*n.z,r=n.home?129:nn.y+nn.height/2-this.mapScale*n.x;this.planX=b=>s-this.mapScale*b,this.planY=b=>r+this.mapScale*b,this.mapPoint=(b,v)=>[(v-r)/this.mapScale,(s-b)/this.mapScale],this.onJump=t,this.keys=new Set,this.stick={x:0,y:0},this.feet=[0,0,0],this.lastMap=-1/0;const a=Ze("lookSpeed"),o="house-studio-look-speed";try{const b=localStorage.getItem(o);b!==null&&(a.value=b)}catch{}const c=()=>{this.lookSpeed=a.valueAsNumber/100,Ze("speedValue").value=a.value+"%",Ze("resetSpeed").disabled=a.value===a.defaultValue};c(),a.oninput=c,a.onchange=()=>{try{localStorage.setItem(o,a.value)}catch{}},Ze("resetSpeed").onclick=()=>{a.value=a.defaultValue,c(),a.onchange()};const l=Ze("rooms");l.setAttribute("aria-label","Go to room"),l.querySelector("header h2").insertAdjacentHTML("afterend",`<label id="roomFind">${di("search")}
        <input id="roomSearch" type="search" enterkeyhint="go" autocomplete="off"
          aria-controls="places" aria-label="Find a room on either floor" placeholder="Search both floors">
      </label>`),Ze("levels").insertAdjacentHTML("afterend",`<canvas id="roomMap" width="${2*nn.width}" height="${2*nn.height}"
        aria-label="Tap a room on the map or choose its name below."></canvas>`);const u=[...this.nav.floors].sort((b,v)=>v.elevation-b.elevation);Ze("levels").hidden=u.length===1,Ze("levels").replaceChildren(...u.map(({id:b,name:v})=>{const p=document.createElement("button");return p.dataset.floor=b,p.textContent=v,p})),Ze("stairs").hidden=!((h=this.nav.stairs)!=null&&h.mainExit)||!((d=this.nav.stairs)!=null&&d.lowerEntry),Ze("rear").hidden=!((f=this.nav.rearStairs)!=null&&f.mainExit)||!((g=this.nav.rearStairs)!=null&&g.lowerEntry),u.length!==2&&(Ze("roomSearch").placeholder="Search rooms",Ze("roomSearch").setAttribute("aria-label","Find a room")),Ze("roomSearch").oninput=()=>this.showPlaces(),Ze("roomSearch").onkeydown=b=>{if(b.key!=="Enter"||b.isComposing)return;b.preventDefault();const v=Ze("places").querySelectorAll("button");v.length===1?v[0].click():b.target.blur()},Ze("location").onclick=()=>this.menu(Ze("rooms").hidden),Ze("rooms").querySelector("[data-close]").onclick=()=>this.menu(!1),Ze("mapToggle").onclick=()=>{Ze("mapBox").classList.toggle("folded")||this.drawMap()},Ze("map").onclick=b=>{const v=Ze("map").getBoundingClientRect(),[p,S]=this.mapPoint((b.clientX-v.x)*440/v.width,(b.clientY-v.y)*250/v.height),y=this.roomAt(p,S),m=this.nav.teleports.find(x=>x.id===(y==null?void 0:y.id));m?this.jump(m):this.menu(!0)};for(const b of Ze("levels").children)b.onclick=()=>{const v=b.dataset.floor;this.world.overhead?(this.onJump(),this.world.setView(!0,v,!0),this.update()):this.world.floor!==v&&this.jump(this.start(v)),this.menu(!0)};Ze("stairs").onclick=()=>this.stairs("stairs"),Ze("rear").onclick=()=>this.stairs("rearStairs"),Ze("home").onclick=()=>this.reset(),Ze("angle").onclick=()=>{e.tilt=!e.tilt,e.updatePlan()},Ze("plus").onclick=()=>this.scale(1.28),Ze("minus").onclick=()=>this.scale(1/1.28)}place(e){return this.nav.teleports.find(t=>t.id===e)}start(e){const t=this.place(this.nav.defaultTeleport);return!e||t.floor===e?t:this.nav.teleports.find(n=>n.floor===e)}checkpoint(){const e=this.world;return{feet:this.feet,pitch:e.eye.rotation.x,yaw:e.eye.rotation.y,lastRoom:this.lastRoom,floor:e.floor,lighting:e.lighting,sun:e.sunPosition,plan:e.overhead&&{center:e.center.toArray(),zoom:e.zoom,tilt:e.tilt}}}resume(e){const t=this.world;this.lastRoom=e.lastRoom,this.feet=e.feet,t.eye.position.fromArray(this.feet),t.eye.position.y+=this.nav.eyeHeight,t.eye.rotation.set(e.pitch,e.yaw,0,"YXZ"),t.lighting=e.lighting,t.sunPosition=e.sun,this.view(!!e.plan,e.floor),e.plan&&(t.center.fromArray(e.plan.center),t.zoom=e.plan.zoom,t.tilt=e.plan.tilt,t.updatePlan(),this.labelPlan())}reset(){this.world.overhead?(this.world.tilt=!1,this.world.setView(!0,this.world.floor,!0)):this.jump(this.place(this.lastRoom)??this.start(this.world.floor))}menu(e){if(Ze("rooms").hidden=!e,Ze("location").setAttribute("aria-expanded",e),!!e){this.stop();for(const t of Ze("levels").children)t.setAttribute("aria-pressed",t.dataset.floor===this.world.floor);Ze("roomSearch").value="",this.showPlaces()}}choose(e){this.jump(e,this.world.overhead),this.chosenRoom=e.id}showPlaces(){const e=Ze("roomSearch").value.trim().toLowerCase(),t=e.split(/\s+/),n=this.nav.teleports.filter(r=>{if(!e)return r.floor===this.world.floor;const a=(r.name+" "+r.floor+" floor").toLowerCase();return t.every(o=>a.includes(o))});Ze("rooms").classList.toggle("filtering",!!e);const s=Ze("places");s.replaceChildren(...n.map((r,a)=>{const o=document.createElement("button");if(o.textContent=r.name,o.dataset.room=r.id,o.dataset.number=a+1,e){const c=document.createElement("small");c.textContent=this.nav.floors.find(l=>l.id===r.floor).name,o.append(c)}return r.floor===this.world.floor&&r.name===Ze("room").textContent&&(o.className="current",o.setAttribute("aria-current","location"),o.insertAdjacentHTML("beforeend",di("check"))),o.onclick=()=>this.choose(r),o})),n.length||(s.textContent="No rooms found"),s.scrollTop=0,!e&&Ze("roomMap").offsetWidth&&this.drawRoomMap(n)}stairs(e){const t=this.nav[e];if(!(t!=null&&t.mainExit)||!(t!=null&&t.lowerEntry))return;const n=e==="stairs",s=Math.abs(this.world.elevation-t.mainExit[1])<Math.abs(this.world.elevation-t.lowerEntry[1]),[r,a,o]=s?t.mainExit:t.lowerEntry,c=s?n?1:0:n?.35:-1,l=s?n?0:-1:n?-1:0;this.jump({floor:this.world.floor,position:[r,a+this.nav.eyeHeight,o],lookAt:[r+c,a+(s?.78:1.45),o+l]})}arrival(e){const t=this.world,[n,s,r]=e.position,a=s-this.nav.eyeHeight;let o=[n,a,r];if(e.id&&!zs(t.blocks,n,a,r))e:for(let c=1;c<=12;c++)for(let l=0;l<16;l++){const u=l*Math.PI/8,h=n+c*.1*Math.cos(u),d=r+c*.1*Math.sin(u),f=t.data.ground.height(h,d,a,.06);if(Number.isFinite(f)&&zs(t.blocks,h,f,d)){o=[h,f,d];break e}}return o}target(e){return e.lookAt}jump(e,t=!1){this.chosenRoom=null,this.stop(),this.menu(!1),this.onJump();const n=this.world;this.feet=this.arrival(e),this.lastRoom=e.id,n.eye.position.fromArray(this.feet),n.eye.position.y+=this.nav.eyeHeight,n.eye.lookAt(...this.target(e)),this.view(t,e.floor),t&&this.frameRoom(e)}frameRoom(e){const t=this.world,n=this.currentFloor.rooms.find(s=>s.id===e.id);if(n){const s=ed(n),r=s.getCenter(new Ge);t.center.set(r.x,t.elevation,r.y);const a=s.getSize(new Ge),{width:o,depth:c,home:l}=t.frame;t.zoom=vt.clamp(Math.min((l?10:o)/a.x,(l?17:c)/a.y),2,4)}else t.center.set(e.position[0],t.elevation,e.position[2]),t.zoom=2.1;t.updatePlan(),this.labelPlan()}view(e,t=this.world.floor){if(this.stop(),this.menu(!1),!e&&Bc(this.nav,this.feet).floor.id!==t){this.jump(this.start(t));return}const n=this.world;n.setView(e,t,e&&!n.overhead),Ze("app").dataset.view=e?"plan":"walk",this.update(),n.canvas.focus({preventScroll:!0})}enter(e,t){const n=this.world,s=n.plane(e,t,n.elevation);if(!s)return;const r=n.data.ground.height(s.x,s.z,n.elevation,.08);if(!Number.isFinite(r))return!1;const a=n.eye.getWorldDirection(new F);return this.jump({floor:n.floor,position:[s.x,r+this.nav.eyeHeight,s.z],lookAt:[s.x+a.x,r+1.5,s.z+a.z]}),!0}scale(e,t,n){const s=this.world,r=t!=null&&s.plane(t,n,s.elevation);if(s.zoom=vt.clamp(s.zoom*e,.65,10),s.updatePlan(!0),r){const a=s.plane(t,n,s.elevation);a&&s.center.add(r.sub(a)),s.updatePlan(!0)}}look(e,t){const n=this.world;n.eye.rotation.y-=e*this.lookSpeed,n.eye.rotation.x=vt.clamp(n.eye.rotation.x-t*this.lookSpeed,-1.42,1.42),n.requestMotionFrame()}walk(e,t){const n=this.world,s=n.eye.rotation.y,r=Math.cos(s),a=Math.sin(s);this.feet=fy(this.feet,t*r-e*a,-e*r-t*a,n.data.ground),n.eye.position.x=this.feet[0],n.eye.position.z=this.feet[2],n.requestMotionFrame()}stop(){this.keys.clear(),this.stick.x=this.stick.y=0,Ze("joystick").firstElementChild.style.transform=""}tick(e,t){const n=this.world,s=l=>+this.keys.has(l),r=s("KeyW")-s("KeyS")-this.stick.y,a=s("KeyD")-s("KeyA")+this.stick.x,o=s("ArrowRight")-s("ArrowLeft"),c=s("ArrowDown")-s("ArrowUp");if(n.overhead){if(a||r||o||c){const l=n.plan,u=e*6/n.zoom;n.center.addScaledVector(l.up,(r-c)*u),n.center.addScaledVector(new F().setFromMatrixColumn(l.matrixWorld,0),(a+o)*u),n.updatePlan(!0)}n.dirty&&this.labelPlan()}else{if((o||c)&&this.look(o*e*1.6,c*e*1.3),r||a){const u=(s("ShiftLeft")||s("ShiftRight")?2.45:1.45)*e/Math.max(1,Math.hypot(r,a));this.walk(r*u,a*u)}const l=this.feet[1]+this.nav.eyeHeight;Math.abs(l-n.eye.position.y)>.001&&(n.eye.position.y=vt.damp(n.eye.position.y,l,16,e),n.requestMotionFrame()),n.dirty&&(this.mapPending=!0),this.mapPending&&t-this.lastMap>80&&(this.update(),this.lastMap=t,this.mapPending=!1)}}update(){const e=this.world,t=Bc(this.nav,this.feet);e.overhead||(e.floor=t.floor.id),this.currentFloor=this.nav.floors.find(r=>r.id===e.floor);const n=this.place(this.lastRoom),s=n&&Math.hypot(this.feet[0]-n.position[0],this.feet[2]-n.position[2])<.35;e.overhead?this.labelPlan():Ze("room").textContent=s?n.name:t.name,Ze("floor").textContent=this.currentFloor.name,Ze("view").dataset.feet=JSON.stringify(this.feet),!e.overhead&&Ze("map").offsetWidth&&this.drawMap()}get focusedRoom(){const e=this.world;if(e.overhead&&e.zoom<1.9)return null;const{x:t,z:n}=e.overhead?e.center:e.eye.position;return this.roomAt(t,n)}roomAt(e,t){return this.currentFloor.rooms.findLast(n=>Pi(e,t,n.polygon))}labelPlan(){var t;const e=((t=this.focusedRoom)==null?void 0:t.name)??"Floor layout";Ze("room").textContent!==e&&(Ze("room").textContent=e)}drawRoomMap(e){const{planX:t,planY:n}=this,s=Ze("roomMap"),r=s.getContext("2d");r.setTransform(2,0,0,2,-2*nn.x,-2*nn.y),this.drawFloor(r);for(const u of[this.nav.stairs,this.nav.rearStairs])if(u!=null&&u.footprint){r.save(),r.beginPath();for(const[h,d]of u.footprint)r.lineTo(t(d),n(h));r.closePath(),r.clip(),r.strokeStyle="#94a69b",r.lineWidth=1.8,r.beginPath();for(let h=0;h<540;h+=6)r.moveTo(h,0),r.lineTo(h-100,250);r.stroke(),r.restore()}const a=!this.world.overhead,o=t(this.feet[2]),c=n(this.feet[0]);a&&this.drawWalker(r);const l=e.map((u,h)=>{const d=this.currentFloor.rooms.find(y=>y.id===u.id),[f,,g]=u.position,b=d?ed(d).getCenter(new Ge):new Ge(f,g);let v=t(b.y),p=n(b.x);const S=u.name===Ze("room").textContent;return a&&S&&Math.hypot(v-o,p-c)<24&&(v=o,p=c,r.save(),r.translate(v,p),r.rotate(-this.world.eye.rotation.y),r.fillStyle="#1e554a",r.beginPath(),r.moveTo(23,0),r.lineTo(9,8),r.lineTo(9,-8),r.fill(),r.restore()),r.beginPath(),r.arc(v,p,13,0,Math.PI*2),r.fillStyle=S?"#1e554a":"#ffffff",r.fill(),r.strokeStyle=S?"#ffffff":"#acbeb3",r.lineWidth=1.5,r.stroke(),r.fillStyle=S?"#ffffff":"#1e554a",r.font="bold 15px -apple-system, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(h+1,v,p+1),{place:u,x:v,y:p}});s.onclick=u=>{var S,y;const h=s.getBoundingClientRect(),d=nn.x+(u.clientX-h.left)*nn.width/h.width,f=nn.y+(u.clientY-h.top)*nn.height/h.height,[g,b]=this.mapPoint(d,f),v=l.find(m=>Math.hypot(m.x-d,m.y-f)<18);if(v)return this.choose(v.place);for(const m of["stairs","rearStairs"])if((S=this.nav[m])!=null&&S.footprint&&Pi(g,b,this.nav[m].footprint))return this.stairs(m);const p=this.place((y=this.roomAt(g,b))==null?void 0:y.id);p&&this.choose(p)}}drawMap(){const e=Ze("map").getContext("2d");this.drawFloor(e),this.drawWalker(e)}drawFloor(e){const{planX:t,planY:n}=this;e.clearRect(0,0,440,250);for(const r of this.currentFloor.rooms)e.beginPath(),r.polygon.forEach(([a,o])=>e.lineTo(t(o),n(a))),e.closePath(),e.fillStyle=r.name===Ze("room").textContent?"#b5d7c6":"#e3e7e0",e.fill();const s=this.world.data.walls.find(r=>r.id===this.currentFloor.id).walls;for(const{a:r,b:a,openings:o,thickness_m:c}of s){const l=a[0]-r[0],u=a[1]-r[1],h=Math.hypot(l,u),d=(g,b)=>{e.beginPath(),e.moveTo(t(-r[1]-u*g/h),n(r[0]+l*g/h)),e.lineTo(t(-r[1]-u*b/h),n(r[0]+l*b/h)),e.strokeStyle="#596b62",e.lineWidth=Math.max(2.6,(c??.12)*this.mapScale),e.stroke()};let f=0;for(const g of o.filter(b=>!b.sill).sort((b,v)=>b.offset-v.offset))d(f,g.offset),f=g.offset+g.width;d(f,h)}}drawWalker(e){const{planX:t,planY:n}=this,[s,,r]=this.feet;e.save(),e.translate(t(r),n(s)),e.rotate(-this.world.eye.rotation.y),e.beginPath(),e.moveTo(0,0),e.arc(0,0,51,-.56,.56),e.closePath(),e.fillStyle="#1f786645",e.fill(),e.beginPath(),e.moveTo(14,0),e.lineTo(-9,10),e.lineTo(-5,0),e.lineTo(-9,-10),e.closePath(),e.lineWidth=5,e.lineJoin="round",e.strokeStyle="white",e.stroke(),e.fillStyle="#125343",e.fill(),e.restore()}}const Hi=i=>document.getElementById(i);function lS(i,e){const t=Hi("catalog"),n=rS(i.data.items),s=new Map,r=y=>i.data.items.filter(m=>m.support===y),a=new Ba,o=new fi(-1.25,1.25,1,-1,.01,30),c=new Lt(200,160,{samples:4});c.texture.colorSpace=It,a.background=new De(15658985),a.environment=i.scene.environment,a.environmentIntensity=.45;const l=new _l(16775149,1.7);l.position.set(3,5,4),a.add(l,new vl(16777215,15192238,1.4));const u=new Set;let h=!1;const d=new IntersectionObserver(y=>{var m,x;for(const _ of y){const w=_.target.dataset.id;_.isIntersecting&&!_.target.dataset.ready?i.templates.has(w)?u.add(_.target):(m=i.stream)==null||m.thumbnails.add(w):(u.delete(_.target),(x=i.stream)==null||x.thumbnails.delete(w))}f()},{root:t});function f(){!h&&u.size&&(h=!0,requestAnimationFrame(g))}i.canvas.addEventListener("webglcontextrestored",()=>{requestAnimationFrame(()=>{a.environment=i.scene.environment,f()})});function g(){if(i.renderer.getContext().isContextLost()){h=!1;return}const y=u.values().next().value;if(!y||Hi("library").hidden||Hi("inspector").hidden){h=!1,u.clear();return}u.delete(y),d.unobserve(y);const m=i.renderer,x=y.dataset.id,_=i.templates.get(x);if(!_){d.observe(y),requestAnimationFrame(g);return}const w=_.clone();w.position.set(0,0,0);for(const q of r(x))w.add(i.templates.get(q.id).clone());a.add(w);const M=new Gt().setFromObject(w),E=M.getCenter(new F),A=M.getSize(new F),P=A.z>A.x,C=/^(living_tv|living_soundbar|rear_bed|dining_chair_2)$/.test(x),I=/^(family_tv|family_console|family_soundbar|counter_chair_.*|dining_chair_3|side_bed)$/.test(x);o.position.set(P?4:2,x.endsWith("_rug")?7:2.4,P?2:4),C&&(o.position.x*=-1),I&&(o.position.z*=-1),o.position.add(E),o.lookAt(E),o.updateMatrixWorld(),M.applyMatrix4(o.matrixWorldInverse).getSize(A),o.zoom=.86*Math.min(2.5/A.x,2/A.y),o.updateProjectionMatrix();const D=m.shadowMap.needsUpdate;m.shadowMap.needsUpdate=!1,m.setRenderTarget(c),m.render(a,o);const L=new Uint8Array(32e3*4);m.readRenderTargetPixels(c,0,0,200,160,L),m.setRenderTarget(null),m.shadowMap.needsUpdate=D,a.remove(w);const k=y.getContext("2d"),B=k.createImageData(200,160);for(let q=0;q<160;q++)B.data.set(L.subarray(q*800,q*800+800),(159-q)*800);k.putImageData(B,0,0),y.dataset.ready="true",requestAnimationFrame(g)}function b({item:y,name:m}){if(s.has(y.id))return s.get(y.id);const x=document.createElement("button");x.type="button",x.dataset.add=y.id,x.innerHTML=di("plus");const _=document.createElement("canvas");_.width=200,_.height=160,_.dataset.id=y.id;const w=document.createElement("span");w.className="catalog-name",w.textContent=m;const M=document.createElement("small"),[E,A,P]=y.size.map(L=>Math.round(L*100));M.textContent=y.wallMounted?Math.max(E,A)+" × "+P+" cm · Wall":E+" × "+A+" cm",x.append(_,w,M);const C=y.wallMounted?M.textContent:"Footprint "+M.textContent,I=["Add "+m,y.model,C],D=r(y.id);if(D.length){const L=document.createElement("span");L.className="catalog-count",L.textContent="+"+D.length,L.title=D.length+" attached",x.append(L),I.push(L.title)}return x.title=I.filter(Boolean).join(" · "),x.setAttribute("aria-label",x.title),x.onclick=()=>e(y),s.set(y.id,x),x}let v="all",p;function S(){var x;d.disconnect(),(x=i.stream)==null||x.thumbnails.clear(),u.clear();const y=Hi("search").value.trim(),m=v+":"+y;if(m!==p){p=m;const _=n(y,v).map(b);if(t.replaceChildren(..._),!_.length){const w=document.createElement("span");w.className="catalog-empty",w.textContent="No matches. Try a different name or category.",t.append(w)}t.scrollTop=0;for(const w of Hi("categories").children)w.setAttribute("aria-pressed",w.dataset.category===v)}for(const _ of t.querySelectorAll("canvas:not([data-ready])"))d.observe(_)}Hi("search").oninput=S;for(const y of Hi("categories").children)y.onclick=()=>{v=y.dataset.category,S()};return S.arrived=y=>{var m;for(const x of y){if(!i.stream.thumbnails.delete(x))continue;const _=(m=s.get(x))==null?void 0:m.querySelector("canvas");_!=null&&_.isConnected&&!_.dataset.ready&&u.add(_)}f()},S}const td=.03,uS={dx:0,dz:0,label:""},nd=i=>Math.abs(i.c*i.s)<1e-6,ws=i=>Math.abs(i.c)>.5?i.hw:i.hd,Es=i=>Math.abs(i.c)>.5?i.hd:i.hw;function hS(i,e,t){const{id:n,source:s}=e,r=[t.x,t.y,t.z];if(!Ds(i,{id:n,source:s,p:r})||Math.abs(r[1]-t.y)>.005||i.walls.some(o=>ui(t,o))||i.placements.some(o=>o.id!==n&&o.parent!==n&&ui(t,o)))return!1;if(!i.overhead){const{x:o,y:c,z:l}=i.eye.position;if(!zs([t],o,c-i.data.nav.eyeHeight,l))return!1}const a=(o,c)=>Number.isFinite(i.data.ground.height(o,c,i.elevation,.12));for(const o of[t.x-ws(t),t.x+ws(t)])for(const c of[t.z-Es(t),t.z+Es(t)])if(!a(o,c))return!1;return!0}function id(i,e,t,n){const s=d=>!d.parent&&!d.source.endsWith("_rug")&&!i.catalog.get(d.source).wallMounted,r=i.placements.find(d=>d.id===e);if(!r||!s(r)||!nd(t)||Math.abs(t.y-i.elevation)>.12)return uS;const a=d=>Bc(i.data.nav,[d.x,i.elevation,d.z]).name,o=a(t);let c=1/0,l="",u;function h(d,f){if(!nd(d)||d.top<=t.y||d.y>=t.top)return;const g=d.x-t.x,b=d.z-t.z,v=Math.abs(g)-ws(d)-ws(t),p=Math.abs(b)-Es(d)-Es(t),S=Math.max(v,p);if(S<-1e-6||S>1||Math.min(v,p)>-.04)return;if(!f){if(!s(d)||Math.abs(d.y-t.y)>.12||a(d)!==o)return;const M=js(t.x+g/2,t.y,t.z+b/2,Math.abs(g)+.02,Math.abs(b)+.02,.2);if(i.walls.some(E=>ui(M,E)))return}const y=f||d.name.toLowerCase();if(S<c){c=S;const M=Math.round(S*100);l=M?M+" cm to "+y:"Flush with "+y}if(!n||u&&S>=u.gap)return;const m=f?v>p:v<p,x=m?g:b;let _=x,w="Centered on ";if(f)_=Math.sign(x)*S,w="Flush with ";else if(Math.abs(x)>td){const M=m?ws(d)-ws(t):Es(d)-Es(t);_-=Math.sign(x)*Math.abs(M),w="Aligned with "}Math.abs(_)<=td+1e-6&&Math.abs(_)>1e-6&&(u={gap:S,dx:m?_:0,dz:m?0:_,label:w+y})}for(const d of i.walls)h(d,d.kind==="fixture"?"fixture":"wall");for(const d of i.placements)d.id!==e&&!d.parent&&h(d,"");if(u){const{dx:d,dz:f,label:g}=u,b={...t,x:t.x+d,z:t.z+f};if(a(b)===o&&hS(i,r,b))return{dx:d,dz:f,label:g}}return{dx:0,dz:0,label:l}}const Je=i=>document.getElementById(i),dS=[["Whites & stone","F8F6ED EDE7D8 DFD7C9 C3B9A9 ABA99D 747971"],["Garden","DDE4D6 BECAB5 97A994 748E80 456959 23453F"],["Coast","D8E3E7 B7CBD0 87A8B9 638598 475F73 273748"],["Clay & earth","F0D9C8 E3BDA4 D99D78 BC7458 955646 633D37"]],fS=new Set("F8F6ED EDE7D8 DFD7C9 C3B9A9 ABA99D 747971 748E80 456959 638598 273748 E3BDA4 BC7458".split(" ")),sd=()=>{let i=Je("hex").value.trim().replace(/^#/,"");return/^[0-9a-f]{3}$/i.test(i)&&(i=i.replace(/./g,"$&$&")),/^[0-9a-f]{6}$/i.test(i)?"#"+i.toUpperCase():null},rd=i=>(i.material.userData.sourceMaterial??i.material.name).split(" | ")[0].replace(/ - curve mapping$/,"");function Jf(i,e){return e.instance?i.pieces.find(t=>t.id===e.instance):i}function ys(i,e){var n;const t=Jf(i,e);return{color:t==null?void 0:t.colors[e.finish],...(n=t==null?void 0:t.finishes)==null?void 0:n[e.finish]}}function Zc(i,e){return e===null?{}:typeof e=="string"?{...i,color:e.toUpperCase()}:{...i,...e}}function pS(i,e,t){const n=structuredClone(i);for(const s of e){const r=Jf(n,s),{color:a,material:o,sheen:c}=Zc(ys(i,s),t);a?r.colors[s.finish]=a:delete r.colors[s.finish],o||c?(r.finishes??(r.finishes={}),r.finishes[s.finish]={...o&&{material:o},...c&&{sheen:c}}):r.finishes&&(delete r.finishes[s.finish],Object.keys(r.finishes).length||delete r.finishes)}return n}function mS(i){const{map:e}=uf(i),{data:t,width:n,height:s}=e.image,r=document.createElement("canvas");r.width=n,r.height=s;const a=r.getContext("2d"),o=a.createImageData(n,s),c=Bs[i].color.slice(1).match(/../g).map(l=>parseInt(l,16));for(let l=0;l<t.length;l+=4){const u=Math.sqrt(t[l]/(255*e.userData.studioMean));for(let h=0;h<3;h++)o.data[l+h]=c[h]*u;o.data[l+3]=255}return a.putImageData(o,0,0),r}class gS{constructor(e,t,n){this.w=e,this.store=t,this.recent=[];for(const[r,a]of dS){const o=document.createElement("div");o.className="colors",o.setAttribute("aria-label",r),o.setAttribute("role","group");for(const c of a.split(" ")){const l=this.swatch("#"+c,r);fS.has(c)&&(l.className="quick"),o.append(l)}Je("swatches").append(o)}this.setupPalette(),Je("materialTab").onclick=()=>this.materials(!0),Je("colorTab").onclick=()=>this.materials(!1),Je("clearTint").onclick=()=>this.apply({color:null}),Je("matching").onchange=()=>{this.w.mark(this.pick,this.targets),this.sync()},Je("color").oninput=()=>{this.show(Je("color").value),this.preview(Je("color").value)},Je("color").onchange=()=>this.apply(Je("color").value),Je("hex").onfocus=()=>Je("hex").select(),Je("hex").oninput=()=>{const r=sd();r&&(Je("color").value=r),this.preview(r??void 0)},Je("hex").onkeydown=r=>{r.key==="Enter"&&Je("apply").click(),r.key==="Escape"&&(r.stopPropagation(),this.sync(),e.canvas.focus())},Je("hex").onblur=()=>this.preview(),Je("apply").onclick=()=>{const r=sd();if(!r){n("Use 3 or 6 hex digits, like #748E80"),Je("hex").focus();return}this.apply(r),e.canvas.focus()};const s=Je("compare");s.onpointerdown=r=>{s.setPointerCapture(r.pointerId),this.preview(null)},s.onlostpointercapture=s.onblur=s.onkeyup=()=>this.preview(),s.onkeydown=r=>{(r.code==="Space"||r.code==="Enter")&&this.preview(null)},Je("resetColor").onclick=()=>this.apply(null)}materials(e){if(e&&!Je("textures").childElementCount){for(const t of Object.keys(Bs))Je("textures").append(this.option("material",t));for(const t of Object.keys(El))Je("sheens").append(this.option("sheen",t))}Je("materialTab").setAttribute("aria-pressed",String(e)),Je("colorTab").setAttribute("aria-pressed",String(!e)),Je("swatches").hidden=Je("moreColors").hidden=e,Je("materials").hidden=!e,this.sync()}option(e,t){const n=document.createElement("button");return n.dataset[e]=t,e==="material"&&n.append(mS(t)),n.append(t[0].toUpperCase()+t.slice(1)),n.onclick=()=>this.apply({[e]:n.getAttribute("aria-pressed")==="true"?null:t}),n.onpointerenter=s=>{s.pointerType==="mouse"&&this.preview({[e]:t})},n.onpointerleave=s=>{s.pointerType==="mouse"&&this.preview()},n.onblur=()=>this.preview(),n}setupPalette(){const e=Je("swatches"),t=Je("moreColors");t.onclick=()=>{const a=t.getAttribute("aria-expanded")!=="true";t.setAttribute("aria-expanded",String(a)),t.querySelector("span").textContent=a?"Fewer":"All 24"};let n;const s=a=>{const o=e.getBoundingClientRect(),c=(a.clientX-o.left)/o.width,l=(a.clientY-o.top)/o.height,u=c>=0&&c<1&&l>=0&&l<1?n.colors[Math.floor(l*(n.colors.length/6))*6+Math.floor(c*6)]:null;u!==n.cell&&(n.cell=u,this.preview(u==null?void 0:u.dataset.color),this.show((u==null?void 0:u.dataset.color)??n.original))},r=a=>{if(!n)return;const{cell:o,original:c}=n;n=null,a&&o?this.apply(o.dataset.color):(this.show(c),this.preview())};e.onpointerdown=a=>{if(a.pointerType==="mouse"||!a.isPrimary||!a.target.closest("[data-color]"))return;e.setPointerCapture(a.pointerId);const o=[...e.querySelectorAll("button")].filter(c=>c.offsetWidth);n={id:a.pointerId,original:Je("color").value,colors:o},s(a)},e.onpointermove=a=>{a.pointerId===(n==null?void 0:n.id)&&s(a)},e.onpointerup=a=>{a.pointerId===(n==null?void 0:n.id)&&(s(a),r(!0))},e.onlostpointercapture=e.onpointercancel=a=>{a.pointerId===(n==null?void 0:n.id)&&r(!1)},window.addEventListener("blur",()=>r(!1)),document.addEventListener("pointerdown",a=>{n&&n.id!==a.pointerId&&r(!1)},!0)}swatch(e,t){const n=document.createElement("button");return n.style.background=e,n.dataset.color=e,n.title=t+" "+e,n.setAttribute("aria-label",n.title),n.onpointerenter=s=>{s.pointerType==="mouse"&&this.preview(e)},n.onpointerleave=s=>{s.pointerType==="mouse"&&this.preview()},n.onblur=()=>this.preview(),n.onclick=()=>this.apply(e),n}select(e){if(this.preview(),this.pick=e,this.matches=[],e!=null&&e.instance){this.w.nodes.get(e.instance).traverse(r=>{r.isMesh&&r.userData.instance===e.instance&&r!==e.mesh&&rd(r)===rd(e.mesh)&&this.matches.push({mesh:r,instance:e.instance,finish:r.userData.finish})});const{current:n}=this.store.history,s=ys(n,e);Je("matching").checked=this.matches.every(r=>{const a=ys(n,r);return s.color===a.color&&s.material===a.material&&s.sheen===a.sheen})}const t=this.pending;if(this.pending=null,e&&t&&this.apply(t),!e&&!Je("materials").hidden)return this.materials(!1);this.sync()}get targets(){return this.pick?Je("matching").checked?[this.pick,...this.matches]:[this.pick]:[]}preview(e){for(const t of this.targets){const n=Zc(ys(this.store.history.current,t),e);this.w.preview(t,n.color,n)}}show(e){const t=e.toUpperCase();Je("hex").value=t,Je("color").value=t.toLowerCase();for(const n of Je("paint").querySelectorAll("[data-color]"))n.setAttribute("aria-pressed",String(n.dataset.color===t));Je("marker").style.background=t}sync(){var u;const e=this.pick,{current:t}=this.store.history,n=e?ys(t,e):this.pending??{},s=e?this.targets.map(h=>ys(t,h)):[n],r=n.color??((u=Bs[n.material])==null?void 0:u.color),a=Je("finish");if(a.textContent=e?e.name.split(" | ")[0].replace(/^(August 2026 |January |Listing - )/,"").replace(/^(Left|Right) side$/,"$1 wall").replace(/^Deeper russet continuous pleated cushion$/i,"Pleated fabric"):this.pending?"Tap a surface to apply "+(n.material??n.color??n.sheen):"Select a surface or choose a finish",e!=null&&e.mesh.material.userData.paintId){const h=document.createElement("small");h.textContent="Wall face · all sections on this side",a.append(h)}Je("match").hidden=!this.matches.length,Je("match").lastElementChild.textContent="Match "+(this.matches.length+1)+" parts";const o=s.some(h=>h.color||h.material||h.sheen);Je("compare").disabled=!e||!o,Je("resetColor").disabled=!o;const c=!Je("materials").hidden;Je("clearTint").hidden=!c||!s.some(h=>h.color);for(const h of Je("materials").querySelectorAll("button")){const d=h.dataset.material?"material":"sheen",f=s.filter(g=>g[d]===h.dataset[d]).length;h.setAttribute("aria-pressed",f&&f!==s.length?"mixed":String(f>0))}const l=[...new Set([...this.recent,...Object.values(t.colors),...t.pieces.flatMap(h=>Object.values(h.colors))].map(h=>h.toUpperCase()))].slice(0,6);Je("used").hidden=c||!l.length,Je("swatchHelp").hidden=c||!!l.length,Je("recent").dataset.colors!==l.join()&&(Je("recent").dataset.colors=l.join(),Je("recent").replaceChildren(...l.map(h=>this.swatch(h,"Recent")))),this.show(r??(e?this.w.originalColor(e):"#829486")),this.preview()}apply(e){if(!this.pick){const s=Zc(this.pending,e);this.pending=s.color||s.material||s.sheen?s:null,this.sync();return}const t=pS(this.store.history.current,this.targets,e),n=typeof e=="string"?e.toUpperCase():e==null?void 0:e.color;n&&(this.recent=[n,...this.recent.filter(s=>s!==n)].slice(0,6)),this.store.commit(t),this.preview()}}const Fe=i=>document.getElementById(i);class vS{constructor(e,t,n){this.w=e,this.notify=t,this.hint=n,this.store=Gy(e.data,r=>this.refresh(r),t,r=>this.previewDesign(r),()=>this.captureDesign()),Fe("before").onclick=()=>this.store.compareOriginal(),Fe("magnet").onclick=()=>{const r=Fe("magnet").getAttribute("aria-pressed")==="true";Fe("magnet").setAttribute("aria-pressed",String(!r)),Fe("magnet").querySelector("span").textContent=r?"Free":"Snap",this.notify(r?"Free movement":"Snap to nearby edges")},this.library=lS(e,r=>this.add(r)),this.paint=new gS(e,this.store,t),this.selected=null,this.refresh(),Fe("inspector").querySelector("[data-close]").onclick=()=>this.open(""),Fe("fold").onclick=()=>this.fold(!Fe("inspector").classList.contains("folded"));const s=Fe("inspector").querySelector("header");s.onpointerdown=r=>{!r.isPrimary||r.target.closest("button")||!Fe("fold").offsetWidth||(s.setPointerCapture(r.pointerId),s.onpointerup=a=>{if(a.pointerId!==r.pointerId)return;const o=a.clientY-r.clientY;Math.abs(o)>30&&this.fold(o>0)})},Fe("done").onclick=()=>this.open(""),Fe("paintItem").onclick=()=>{this.selected&&this.open("paint",this.hit)},Fe("moveItem").onclick=()=>{var r;(r=this.paint.pick)!=null&&r.instance&&this.open("furniture",this.paint.pick,!0)},Fe("left").onclick=()=>this.rotate(1),Fe("right").onclick=()=>this.rotate(-1),Fe("duplicate").onclick=()=>this.duplicate(),Fe("remove").onclick=()=>this.remove(),Fe("locate").onclick=()=>this.focusItem(),Fe("search").onkeydown=r=>{r.key==="Enter"&&(r.preventDefault(),Fe("search").blur(),Fe("catalog").querySelectorAll("[data-add]").length===1&&Fe("catalog").querySelector("[data-add]").click())}}get design(){return this.store.history.current}piece(e=this.selected,t=this.design){return t.pieces.find(n=>n.id===e)}fold(e){Fe("inspector").classList.toggle("folded",e),Fe("fold").setAttribute("aria-expanded",String(!e)),Fe("fold").setAttribute("aria-label",e?"Expand editor":"Collapse editor"),Fe("fold").title=Fe("fold").getAttribute("aria-label")}focusItem(){const e=this.w,t=e.nodes.get(this.selected).getWorldPosition(new F);this.nav.view(!0),e.center.set(t.x,e.elevation,t.z);const[n,s]=e.catalog.get(this.piece().source).size,r=Math.min(e.canvas.clientWidth,e.canvas.clientHeight)-110,a=Math.min(84,r/Math.max(n,s)),o=e.canvas.clientWidth/(e.plan.right-e.plan.left);e.zoom=vt.clamp(Math.max(e.zoom,e.zoom*a/o),2.25,10),e.updatePlan(),this.hint()}captureDesign(){const e=this.w;try{return e.resize(),e.dirty=!0,e.render(!1),e.canvas}finally{(e.selected||e.pin)&&(e.dirty=!0)}}previewDesign(e){const t=this.w;if(t.comparing=!!e,e){t.select(null),t.mark(null),t.sync(e);return}if(this.refresh(),this.tool!=="paint")return;const n=this.paint.pick;if(n!=null&&n.instance){const r=t.nodes.get(n.instance).getObjectsByProperty("isMesh",!0).find(a=>a.userData.instance===n.instance&&a.userData.finish===n.finish);if(r&&r!==n.mesh){const a=Fe("matching").checked;this.paint.select({...n,mesh:r}),Fe("matching").checked=a,this.paint.sync()}}t.mark(this.paint.pick,this.paint.targets)}refresh(e=!1){var t,n;if(this.w.sync(this.design),!!this.tool)if(this.tool==="paint"){const s=this.paint.pick;e&&(s!=null&&s.instance)&&!((t=this.w.nodes.get(s.instance))!=null&&t.getObjectById(s.mesh.id))?this.open("paint"):this.paint.sync()}else{this.selected&&!this.piece()&&(this.removed=this.selected);const s=e&&!this.selected&&this.removed&&this.piece(this.removed);this.select(((n=this.piece())==null?void 0:n.id)??(s==null?void 0:s.id)),s&&(this.w.resize(),this.reveal())}}open(e,t=null,n=!1){var r,a;(r=this.nav)==null||r.menu(!1),this.removed=null,!e&&this.w.overhead&&(this.lastPlanItem=this.selected??((a=this.paint.pick)==null?void 0:a.instance)),this.tool==="paint"&&e!=="paint"&&this.paint.select(null),this.direct=n,this.tool=e,Fe("app").dataset.tool=e,Fe("inspector").hidden=!e,Fe("paint").hidden=e!=="paint",this.fold(!1),e==="paint"&&this.paint.select(t),this.select(e==="furniture"?t==null?void 0:t.instance:null,t),this.w.resize(),t&&this.reveal(),this.hint()}tap(e){this.tool==="paint"&&!this.direct?e&&this.open("paint",e):this.tool==="furniture"&&!this.selected?e!=null&&e.instance&&this.open("furniture",e):e?this.open(e.instance?"furniture":"paint",e,!0):this.open("")}select(e,t=null){var h,d;this.pendingAdd=null;const n=!Fe("item").hidden;this.selected=e||null;const s=this.piece(),r=this.w.select(this.selected),a=this.tool==="paint";this.hit=s?(t==null?void 0:t.instance)===e?t:((h=this.hit)==null?void 0:h.instance)===e&&this.w.nodes.get(e).getObjectById(this.hit.mesh.id)?this.hit:this.w.primaryPart(e):null;const o=s||a&&((d=this.paint.pick)==null?void 0:d.instance)&&this.piece(this.paint.pick.instance);if(Fe("panelTitle").textContent=o?br(o.source):a?"Paint":"Add furniture",Fe("panelTitle").title=Fe("panelTitle").textContent,Fe("editTabs").hidden=!o,Fe("paintItem").setAttribute("aria-pressed",String(a)),Fe("moveItem").setAttribute("aria-pressed",String(!a)),Fe("library").hidden=this.tool!=="furniture"||!!s,Fe("item").hidden=this.tool!=="furniture"||!s,this.w.mark(a?this.paint.pick:null,this.paint.targets),this.tool!=="furniture")return;if(n!==!!s&&this.hint(),!s){this.library();return}const c=this.w.catalog.get(s.source);Fe("paintItem").disabled=!this.hit;const l=this.design.pieces.filter(f=>f.parent===e).length,u=c.size.map(f=>Math.round(f*100)).join(" × ")+" cm";this.showAngle(s.angle),Fe("magnet").hidden=!!s.parent||c.wallMounted||s.source.endsWith("_rug"),Fe("info").textContent=u+(l?" · "+l+" attached":"")+(c.wallMounted?" · Wall mounted":""),Fe("parent").hidden=!s.parent,s.parent&&(Fe("parent").textContent="Select "+br(this.piece(s.parent).source),Fe("parent").onclick=()=>this.select(s.parent)),this.feedback(r)}showAngle(e){const t=Math.round(vt.radToDeg(e));Fe("degrees").textContent=(t%360+360)%360+"°"}feedback(e,t=""){Fe("status").classList.toggle("warn",!!e);const n=e||t||(matchMedia("(pointer:coarse)").matches?"Drag to move · Twist to rotate":"Drag to move · Arrow keys to nudge");Fe("status").textContent!==n&&(Fe("status").textContent=n),Fe("grip").classList.toggle("warn",!!e)}change(e){const t=structuredClone(this.design);return e(t,this.piece(this.selected,t))===!1?!1:t.pieces.length>500?(this.select(null),this.notify("Design limit of 500 pieces reached"),!1):(this.store.commit(t),!0)}rotate(e){this.selected&&this.change((t,n)=>n.angle+=e*Math.PI/12)}beginTurn(){this.turning=this.piece()}turn(e){const t=this.turning;if(!t||t!==this.piece())return;const n=this.w.nodes.get(t.id),s=t.angle+e,r=Math.PI/2,a=Math.round(s/r)*r,o=Fe("magnet").hidden||Fe("magnet").getAttribute("aria-pressed")==="true";n.rotation.y=o&&Math.abs(s-a)<vt.degToRad(4)?a:s,this.w.previewTransform(n),this.showAngle(n.rotation.y),this.feedback(this.w.select(t.id),"Lift to set angle")}endTurn(e){const t=this.turning;if(this.turning=null,!t||t!==this.piece())return;const n=this.w.nodes.get(t.id),s=vt.degToRad(Math.round(vt.radToDeg(n.rotation.y)));e||Math.abs(s-t.angle)<1e-6?(n.rotation.y=t.angle,this.w.previewTransform(n),this.select(t.id)):this.change((r,a)=>a.angle=s)}remove(){this.selected&&(this.change(e=>Py(e,this.selected)),this.notify("Removed · Undo available"))}duplicate(){this.selected&&(this.change((e,t)=>{const n=Nh(e,e,t.id);if(t.parent)qc(this.w,n,t.parent);else if(!Bh(this.w,n,new F(...t.p),this.nav.focusedRoom&&this.nav.roomAt(t.p[0],t.p[2])))return this.notify("No space here. Try a different spot."),!1;this.selected=n.id}),this.reveal())}reveal(){const e=this.w,t=e.pin;if(!this.selected&&!t)return;if(this.selected&&e.overhead&&e.zoom<1.5&&matchMedia("(pointer: coarse)").matches)return this.focusItem();const n=t?t.mesh.localToWorld(t.local.clone()):e.itemCenter(this.selected),s=n.clone().project(e.camera);(s.z>1||Math.abs(s.x)>.9||Math.abs(s.y)>.77||s.x>0&&Fe("inspector").offsetLeft>0&&(s.x+1)*e.canvas.clientWidth/2>Fe("inspector").getBoundingClientRect().left-15)&&(e.overhead?(e.center.set(n.x,e.elevation,n.z),e.updatePlan()):(e.eye.lookAt(n),e.dirty=!0))}switchView(e){var r;const t=this.w;if(e===t.overhead){this.tool&&this.open("");return}const n=this.selected??((r=this.paint.pick)==null?void 0:r.instance)??this.lastPlanItem,s=this.nav.focusedRoom;if(this.lastPlanItem=null,e&&this.selected)return this.focusItem();if(this.nav.view(e),e&&s&&this.nav.chosenRoom===s.id)this.nav.frameRoom(s);else if(!e&&n&&t.nodes.has(n)){const a=t.itemCenter(n),o=this.nav.roomAt(a.x,a.z);o&&o===this.nav.focusedRoom&&(s===o||this.selected)&&(t.eye.lookAt(a),t.dirty=!0)}else!e&&s&&s===this.nav.focusedRoom&&!t.pin?(t.eye.lookAt(t.center.x,t.elevation+.8,t.center.z),t.dirty=!0):this.reveal()}async add(e,t=null){const n=this.w;if(!n.templates.has(e.id)){const c=this.pendingAdd={},l=Fe("catalog").querySelector('[data-add="'+CSS.escape(e.id)+'"]');l==null||l.setAttribute("aria-busy","true"),this.notify("Loading "+br(e.id).toLowerCase()+"…");const u=await n.stream.request(e.id);if(l==null||l.removeAttribute("aria-busy"),this.pendingAdd!==c||this.selected||this.tool!=="furniture"||document.querySelector("dialog[open]")||!(l!=null&&l.isConnected))return;if(!u)return this.notify("Could not load this piece. Tap it to retry.");Fe("toast").hidden=!0}const s=n.overhead&&n.zoom<=1&&this.nav.currentFloor.rooms.find(c=>c.id===this.nav.chosenRoom),r=s||this.nav.focusedRoom,a=n.overhead?s?new F(...this.nav.place(s.id).lookAt):n.center:n.eye.getWorldDirection(new F).multiplyScalar(1.9).add(n.eye.position);this.change(c=>{const l=Nh(c,this.store.base,e.id);if(t){l.parent=t.parent,l.p=t.p,this.selected=l.id;return}const u=e.support&&n.placements.filter(h=>h.source===e.support&&Math.abs(h.y-n.elevation)<1.3&&(r?this.nav.roomAt(h.x,h.z)===r:oi(h,a.x,a.z)<3)).sort((h,d)=>oi(h,a.x,a.z)-oi(d,a.x,a.z))[0];if(u)qc(n,l,u.id),this.notify("Attached to "+u.name.toLowerCase());else if(l.parent=null,!Bh(n,l,a,r))return this.notify("No space nearby. Drag the + to open floor."),!1;this.selected=l.id})&&(this.fold(!1),n.canvas.focus({preventScroll:!0}),n.resize(),this.reveal())}beginDrag(e,t,n,s){this.select(e);const r=this.w.nodes.get(e),a=r.getWorldPosition(new F),o=s??a,c=o.clone().project(this.w.camera),l=(c.x+1)*this.w.canvas.clientWidth/2-t,u=(1-c.y)*this.w.canvas.clientHeight/2-n;return{id:e,node:r,origin:a,anchor:o,dx:l,dy:u}}drag({id:e,node:t,origin:n,anchor:s,dx:r,dy:a},o,c){const l=this.w,u=l.plane(o+r,c+a,s.y);if(!u||!t.parent)return;const h=u.sub(s).add(n);if(h.distanceTo(n)>12)return;const d={...this.piece(e),p:t.parent.worldToLocal(h).toArray()};if(!Ds(l,d))return;t.position.fromArray(d.p);let f="";if(!Fe("magnet").hidden){const g=Oc(t,l.catalog.get(d.source).size),b=id(l,e,g,Fe("magnet").getAttribute("aria-pressed")==="true");f=b.label,(b.dx||b.dz)&&(d.p[0]+=b.dx,d.p[2]+=b.dz,Ds(l,d)?t.position.fromArray(d.p):f="")}l.previewTransform(t),this.feedback(l.select(e),f)}endDrag({id:e,node:t},n){if(t===this.w.nodes.get(e)){if(n||this.selected!==e)t.position.fromArray(this.piece(e).p),this.w.previewTransform(t),this.select(this.selected);else if(this.change((s,r)=>r.p=t.position.toArray()),!Fe("magnet").hidden&&!Fe("status").classList.contains("warn")){const s=this.w.placements.find(r=>r.id===e);this.feedback("",id(this.w,e,s,!1).label)}}}nudge(e,t){const n=this.w;this.change((s,r)=>{const a=n.nodes.get(r.id),o=a.getWorldPosition(new F),c=new F().setFromMatrixColumn(n.camera.matrixWorld,0);return c.y=0,c.normalize(),o.addScaledVector(c,.025*e).addScaledVector(new F(-c.z,0,c.x),.025*t),r.p=a.parent.worldToLocal(o).toArray(),Ds(n,r)})}}const Wi=Math.PI/180,Il=-122*Wi,bS=Math.sin(Il),xS=-Math.cos(Il),ni=132,ad=107;function _S(i){const e=(i?20:42)*Wi,t=Math.sin(e),n=Math.cos(e),s=u=>(i?121:96)+Math.min(0,Math.sin(u*Wi))*(i?78:34),r=u=>1+Math.min(0,Math.sin(u*Wi))*.22;function a(u,h){const d=ad*Math.cos(u*Wi);return[ni+bS*d,h+xS*d*t-ad*Math.sin(u*Wi)*n]}function o(u,h,d,f){const g=s(d),b=r(d);u=ni+(u-ni)/b,h=96+(h-96)/b;let v=1/0,p;for(let y=0;y<=90;y++){const[m,x]=a(y,g),_=Math.hypot(m-u,x-h);_<v&&(v=_,p=y)}if(p<3&&(p=0),p>87&&(p=90),f==null)return v<=21?p:void 0;const S=Math.min(1,v/30);return Math.round(p+S*(f-p))}const c=u=>Il-u*Wi;function l(u,{elevation:h},d){const f=u.getContext("2d"),g=s(h),[b,v]=a(h,g),[p,S]=a(0,g);f.setTransform(u.width/264,0,0,u.height/192,0,0),f.clearRect(0,0,264,192);const y=r(h);f.translate(ni*(1-y),96*(1-y)),f.scale(y,y),f.lineJoin=f.lineCap="round";function m(M,E,A){f.beginPath();for(const[P,C]of M)f.lineTo(P,C);f.strokeStyle=E,f.lineWidth=A,f.stroke()}function x(M,E,A,P,C){f.beginPath(),f.ellipse(M,E,A,P,0,0,Math.PI*2),f.fillStyle=C,f.fill()}x(ni,g+5,97,97*t,"#2e545527"),x(ni,g+3,96,96*t,"#80978b"),d&&(f.save(),f.translate(ni,g),f.scale(1,-1),f.drawImage(d,-102,-70,204,164),f.restore());const _=(M,E)=>Array.from({length:41},(A,P)=>a(M+(E-M)*P/40,g));f.setLineDash([2,4]),m(_(0,90),"#966b37a6",1.3),m([[b,v],[ni,g-18]],"#bf7514bf",1.5),f.setLineDash([]),m(_(0,h),"#e7961d",2.5),x(p,S,3,3,"#d48818"),f.fillStyle="#436260",f.font="550 12px -apple-system, sans-serif",f.textAlign="right",f.fillText("0°",p-17,S+4),h>=0&&(f.textAlign="left",f.fillText("90°",ni+19,a(90,g)[1]+4));const w=f.createRadialGradient(b,v,5,b,v,31);w.addColorStop(0,"#ffbb38bb"),w.addColorStop(1,"#ffca4f00"),x(b,v,31,31,w),x(b,v,13.5,13.5,"#fff"),x(b,v,11,11,"#ffa817"),x(b,v,8,8,"#ffdc56")}return{arcHeight:o,drawSun:l,cameraAngle:c,pitch:e,roof:i}}function yS({parts:i,data:e},t){var o;const n=e.nav.floors.filter(c=>c.id!=="exterior"),s=Tl(n.length?{...e.nav,floors:n}:e.nav),r=new Gt,a=[];for(const{mesh:c,floor:l,ceiling:u}of i){const h=c.userData.houseCollection??((o=c.parent)==null?void 0:o.userData.houseCollection);if(l==="site"||/\bContext\b/i.test(h)||!t&&u)continue;c.geometry.boundingBox||c.geometry.computeBoundingBox();const d=c.geometry.boundingBox.clone().applyMatrix4(c.matrixWorld);l==="exterior"&&n.length&&(d.min.x<s.x-s.width/2-3||d.max.x>s.x+s.width/2+3||d.min.z<s.z-s.depth/2-3||d.max.z>s.z+s.depth/2+3)||(r.union(d),a.push(c))}return{meshes:a,bounds:r}}function MS(i,{roof:e,pitch:t,cameraAngle:n}){const{renderer:s}=i,r=new fi(-102,102,94,-70,1,520),a=new Ba,o=new xn,c=Wf(!0,{width:192,depth:0,bottom:0,top:94,x:0,z:0});c.shadow.mapSize.set(512,512),c.shadow.normalBias=.12;const l=new xt(new ml(96,96),new Dc({color:11125414,emissive:4742228}));l.rotation.x=-Math.PI/2,l.receiveShadow=!0,a.add(o,l,c,c.target,new vl(15857663,16770761,2.15));const u=new Lt(408,328,{samples:2});u.texture.colorSpace=It;const h=new ImageData(u.width,u.height),d=new Uint8Array(h.data.buffer),f=document.createElement("canvas");f.width=u.width,f.height=u.height;const g=f.getContext("2d");function b(m){const x=m.material,_=new Dc({color:x.transparent?7837868:x.color,map:x.transparent?null:x.map,side:sn}),w=new xt(m.geometry,_);w.matrixAutoUpdate=!1,w.matrix.copy(m.matrixWorld),w.castShadow=!x.transparent,w.receiveShadow=!0,o.add(w)}function v(){for(const m of o.children)m.material.dispose();o.clear()}function p(){v();const{bounds:m,meshes:x}=yS(i,e);if(m.isEmpty())return;for(const P of x)b(P);e||i.furniture.traverse(P=>{P.isMesh&&b(P)});const _=m.getSize(new F),w=m.getCenter(new F);w.y=m.min.y;const M=Math.hypot(_.x,_.z),E=M*Math.sin(t)/2+_.y*Math.cos(t),A=Math.min(156/M,(e?86:76)/E);o.position.copy(w).multiplyScalar(-A),o.scale.setScalar(A),l.position.y=-.12}function S(){v(),l.material.dispose(),l.geometry.dispose(),c.shadow.dispose(),u.dispose()}async function y(m){const x=n(m.azimuth);r.position.set(Math.sin(x)*Math.cos(t),Math.sin(t),Math.cos(x)*Math.cos(t)).multiplyScalar(240),r.lookAt(0,0,0),qf(c,m),c.intensity=m.elevation>=0?2.15:0;const _=s.getRenderTarget(),w=s.shadowMap.needsUpdate,M=s.getClearAlpha(),E=s.getClearColor(new De);try{s.shadowMap.needsUpdate=!0,s.setClearColor(0,0),s.setRenderTarget(u),s.render(a,r)}finally{s.setRenderTarget(_),s.setClearColor(E,M),s.shadowMap.needsUpdate=w}return await s.readRenderTargetPixelsAsync(u,0,0,u.width,u.height,d),g.putImageData(h,0,0),f}return{refresh:p,render:y,dispose:S}}const Xt=i=>document.getElementById(i);function SS(i){const{trace:e}=i,t=Xt("qualityHint");if(!e){i.traceIssue&&(t.textContent=i.traceIssue);return}const n=Xt("highQuality"),s=Xt("traceProgress"),r="house-studio-high-quality";let a;try{a=localStorage.getItem(r)}catch{}a==="false"&&e.setEnabled(!1),n.disabled=!1,n.checked=e.enabled;const o="Refines lighting when you stop moving.";t.textContent=o,n.onchange=()=>{if(e.setEnabled(n.checked),t.textContent=o,n.checked||(s.hidden=!0),!n.disabled)try{localStorage.setItem(r,String(n.checked))}catch{}},e.onProgress=c=>{if(c===null&&(n.checked=e.enabled,n.disabled=!1),(c===null||c===0)&&(t.textContent=i.traceIssue||o),c===-1&&(n.checked=!1,n.disabled=!0,t.textContent=i.traceIssue),s.hidden=!n.checked||c==null||c>=1,s.hidden)return;const l=Math.floor(c*100);s.setAttribute("aria-valuenow",l),s.style.setProperty("--amount",l+"%")}}function wS(i,e){SS(i);const t=Xt("lightOptions"),n=Xt("lighting"),s=Xt("sunDiagram"),r=Xt("sunAzimuth"),a=Xt("sunHeight"),o=t.querySelectorAll("[data-light]"),c=()=>i.sunPosition??i.light.defaults[i.lighting??"day"],l=Xt("sunHint").textContent,u=i.frame.home?["Rear deck","Entry side","Street","Garage side"]:["Back","Right","Front","Left"],h=i.parts.some(w=>w.floor==="roof"),d=_S(h),{arcHeight:f,drawSun:g}=d;let b,v;function p(){const w=MS(i,d);b=w;let M,E,A;async function P(){if(w!==b||!t.open)return;const C=c(),I=!!i.canvas.dataset.complete,D=E!==i.parts.length||!h&&A!==I;if(D&&(w.refresh(),E=i.parts.length,A=I),D||C!==M){M=C;let L;try{L=await w.render(C)}catch(k){w===b&&console.warn("Sun preview unavailable",k);return}if(w!==b||!t.open)return;v=L,g(s,c(),v)}requestAnimationFrame(P)}requestAnimationFrame(P)}function S(){const w=c(),M=w.elevation<0;Xt("sunScene").classList.toggle("below",M),g(s,w,v),r.value=Math.round(w.azimuth)%360,a.value=Math.round(w.elevation);for(const E of[r,a]){const A=(E.valueAsNumber-E.min)/(E.max-E.min);E.style.setProperty("--fill",A*100+"%")}Xt("sunBearing").value=r.value+"°",Xt("sunDegrees").value=a.value+"°",r.setAttribute("aria-valuetext",r.value+" degrees clockwise from "+u[0].toLowerCase()),a.setAttribute("aria-valuetext",Math.abs(a.value)+" degrees "+(M?"below":"above")+" the horizon"),Xt("sunHint").textContent=M?"Below horizon · Drag up":l,Xt("sunSide").textContent=u[Math.round(w.azimuth/90)%4],Xt("resetSun").disabled=!i.sunPosition}function y(w){const M=i.sunPosition;if(!(w&&w.azimuth===(M==null?void 0:M.azimuth)&&w.elevation===M.elevation)){if(!i.sunPosition||!w){const E=t.querySelector('[aria-pressed="true"]');n.title="Lighting · "+E.textContent+(w?" · Custom sun":""),n.setAttribute("aria-label",n.title)}i.sunPosition=w,S(),w?i.requestMotionFrame():i.dirty=!0}}const m=()=>{(i.selected||i.pin)&&(i.dirty=!0)};t.onclose=()=>{b==null||b.dispose(),b=void 0,v=void 0,m()},n.onclick=()=>{e.stop(),S(),t.showModal(),p(),m(),t.querySelector('[aria-pressed="true"]').focus()};for(const w of o){if(i.lighting){const M=w.dataset.light===i.lighting;w.setAttribute("aria-pressed",M),M&&n.replaceChildren(w.querySelector("svg").cloneNode(!0))}w.onclick=()=>{i.lighting=w.dataset.light;for(const M of o)M.setAttribute("aria-pressed",M===w);n.replaceChildren(w.querySelector("svg").cloneNode(!0)),y(void 0)}}Xt("resetSun").onclick=()=>y(void 0),r.oninput=()=>y({...c(),azimuth:r.valueAsNumber}),a.oninput=()=>y({...c(),elevation:a.valueAsNumber});let x;s.onpointerdown=w=>{if(x||w.button!==0)return;s.setPointerCapture(w.pointerId);const M=s.getBoundingClientRect(),E=D=>({x:(D.clientX-M.x)*264/M.width,y:(D.clientY-M.y)*192/M.height}),{x:A,y:P}=E(w),C=c(),I=f(A,P,C.elevation);x={id:w.pointerId,original:i.sunPosition,start:C,point:E,x:A,y:P,arc:I}},s.onpointermove=w=>{if(w.pointerId!==(x==null?void 0:x.id))return;const{x:M,y:E}=x.point(w),A=M-x.x,P=E-x.y;if(!x.axis){if(Math.hypot(A,P)<5)return;x.axis=x.arc!=null||Math.abs(P)>Math.abs(A)?"height":"direction"}const C=jM(x.start,x.axis,A,P);x.arc!=null&&(C.elevation=f(M,E,x.start.elevation,C.elevation)),y(C)};function _(w){w.pointerId===(x==null?void 0:x.id)&&(w.type!=="pointerup"?y(x.original):!x.axis&&x.arc!=null&&y({...x.start,elevation:x.arc}),x=null)}return s.onpointerup=s.onpointercancel=s.onlostpointercapture=_,t}const ii=24;function od(i,e){const t=Math.min(512,2*Math.floor(e/2)-2*ii);if(t<128)throw Error("View too small for a tile");return 2*Math.ceil(i/Math.ceil(i/t)/2)}function ES(i,e,t){const{x:n,y:s,z:r,w:a}=t;i.projectionMatrix.makeScale(1/r,1/a,1).setPosition((1-2*n-r)/r,(1-2*s-a)/a,0).multiply(e.projectionMatrix),i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}function TS(i,e,t){const{canvas:n,renderer:s,eye:r,light:a,selection:o,trace:c}=i,l=s.getContext(),u=od(e,n.width),h=od(t,n.height),d=Math.ceil(e/u),f=d*Math.ceil(t/h)*en,g=new Ge(u+2*ii,h+2*ii),b=new Ge,v=new lt,p=s.getViewport(new lt),S=s.getScissor(new lt),y=s.getScissorTest(),m=r.clone(),x=document.createElement("canvas");x.width=e,x.height=t;const _=x.getContext("2d",{alpha:!1,willReadFrequently:!0});if(!_)throw Error("Photo canvas unavailable");const w=Xf(s,i.scene,m,{size:g,origin:b,region:v,depth:i.shade.frame().depth});if(!w)throw Error("Photo buffer unavailable");let M=0;function E(){const P=Math.floor(M/en),C=M%en+1,I=P%d*u,D=Math.floor(P/d)*h;if(C===1&&(b.set(I-ii,t-D-h-ii),v.set(b.x/e,b.y/t,g.x/e,g.y/t),ES(m,r,v)),a.photoSample(C,b),w(m,o,!1,C,!0),C===en){const L=s.getPixelRatio(),k=Math.min(u,e-I),B=Math.min(h,t-D),q=k+k%2,O=B+B%2;try{if(s.setViewport(0,0,g.x/L,g.y/L),s.setScissor(ii/L,(g.y-ii-O)/L,q/L,O/L),s.setScissorTest(!0),c.presentTile(w.frame(),v),_.drawImage(n,ii,n.height-g.y+ii,k,B,I,D,k,B),l.getError()!==l.NO_ERROR)throw Error("Could not render a photo tile")}finally{s.setScissorTest(y),s.setScissor(S),s.setViewport(p)}}return++M/f}function A(){a.photoSample(en,void 0,!1),s.setRenderTarget(null),w.release(),x.width=x.height=1}return{next:E,result:x,release:A}}function cd(i,e,t,n=3840*2160){return Math.min(Math.min(t,3840)/Math.max(i,e),Math.sqrt(n/(i*e)))}function ld(i,e,t){const{width:n,height:s}=i;return new Promise((r,a)=>{let o;const c=setTimeout(l,e);function l(){clearTimeout(c),o&&URL.revokeObjectURL(o),o=null,a(Error("Image encoding or preview unavailable"))}try{i.toBlob(async u=>{if(o!==null){if(!(u!=null&&u.size)||t&&!t())return l();try{const h=new Image;if(h.src=o=URL.createObjectURL(u),await h.decode(),o===null)return;if(h.naturalWidth!==n||h.naturalHeight!==s)return l();clearTimeout(c),r({image:h,blob:u})}catch{l()}}},"image/png")}catch{l()}})}function AS(i,e){if(!(!navigator.share||!navigator.canShare))try{const t={files:[new File([i],e,{type:"image/png"})]};if(navigator.canShare(t))return t}catch{}}function RS(i,e,t,n=!1){const{canvas:s,renderer:r}=i,a=document.getElementById("photo");let o=a.querySelector("img");const c=a.querySelector("canvas"),l=a.querySelector("strong"),u=a.querySelector("progress"),h=a.querySelector("small"),d=document.getElementById("photoIssue"),f=a.querySelector("[data-close]"),g=document.getElementById("savePhoto"),b=document.getElementById("sharePhoto"),v=document.getElementById("photoHint"),p=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Macintosh/.test(navigator.userAgent),S=matchMedia("(pointer:coarse)").matches,y=i.traceIssue||"";let m;s.dataset.photo=y?"standard":"pending";function x(U){if(!p)return;const Z=AS(U,g.download);v.hidden=!1;function ie(){b.hidden=!0,b.onclick=null,v.textContent="Touch and hold the image to save it to Photos."}if(!Z)return ie();b.hidden=!1,v.textContent="For Photos, tap Share and choose Save Image.",b.onclick=async function ge(){try{await navigator.share(Z)}catch(he){(he==null?void 0:he.name)!=="AbortError"&&b.onclick===ge&&ie()}}}function _(U,Z){c.width=U,c.height=Z;const ie=c.getContext("2d",{willReadFrequently:!0});if(!ie)throw Error("Image buffer unavailable");return ie.drawImage(s,0,0,U,Z),ie}async function w(){s.dataset.photo="checking";try{if(!_(32,32).getImageData(16,16,1,1).data[3])throw Error("No image");const Z=await ld(c,1200);URL.revokeObjectURL(Z.image.src)}catch{s.dataset.photo="standard";return}s.dataset.photo=y?"standard":"ready"}function M(U){U&&s.dataset.photo==="pending"&&!i.moving&&w()}function E(){var U;clearTimeout(m==null?void 0:m.deadline),clearTimeout(m==null?void 0:m.poll),(U=m==null?void 0:m.tiles)==null||U.release(),m=null}function A(U){a.close(),U&&t(U)}a.onclose=()=>{var U,Z;a.open||(E(),(U=i.trace)!=null&&U.resumeWalk()||((Z=i.trace)==null||Z.reset(),i.dirty=!0),g.hasAttribute("href")&&URL.revokeObjectURL(g.href),o.removeAttribute("src"),g.removeAttribute("href"),b.onclick=null,b.hidden=v.hidden=!0,o.hidden=h.hidden=g.hidden=!0,c.width=c.height=1)};function P(U,Z=""){E(),l.textContent=o.naturalWidth+" × "+o.naturalHeight,h.textContent=U+" · PNG",d.textContent=Z,d.hidden=!Z,u.hidden=!0}function C(U,Z=!1){const ie=m.reused?"Walk preview":"Standard";P(Z?"Recovered · "+ie:ie,U)}function I(){var U;return y||((U=i.trace)!=null&&U.enabled?i.comparing?"Finish comparing designs before taking a path-traced photo.":i.overhead?"Switch to Walk to take a path-traced photo.":"":i.traceIssue||"To use path tracing, turn on High quality in Lighting.")}function D(){if(!(!a.open||!m)){if(!g.hidden)return C("Graphics restarted. Your preview is safe.",!0);E(),n=!0,a.close()}}document.addEventListener("visibilitychange",()=>{!m||!document.hidden||(g.hidden?A():C("Rendering stopped when this tab went into the background."))}),window.addEventListener("memorypressure",()=>{if(!a.open||!m)return;const U="The browser reported low memory and rendering stopped.";g.hidden?A(U):C(U)});function L(){if(e.stop(),i.data.recovering){n=!0;return}n=!1;const{clientWidth:U,clientHeight:Z}=s;m={w:U,h:Z,ratio:i.fullRatio,loading:!s.dataset.complete},d.hidden=!0,d.textContent="",u.removeAttribute("value"),u.hidden=!1,l.textContent="Capturing view…",f.textContent="Cancel",a.showModal()}document.getElementById("camera").onclick=L;function k(U,Z){if(!(!a.open||U!==m)){if(!g.hidden)return C(Z);if(U.smaller)return A("This browser couldn’t save a PNG. Try opening the link in another browser.");i.dirty=!0,U.smaller=!0,U.encoding=!1,l.textContent="Saving smaller image…"}}async function B(U,Z,ie=!1){U.encoding=!0;let ge;try{const ne=ld(Z,ie?5e3:2500,()=>a.open&&U===m);ie&&(U.tiles.release(),U.tiles=null),ge=await ne}catch{return k(U,ie?"Path tracing finished, but the browser couldn’t create the high-resolution PNG.":"The browser couldn’t create the updated room image.")}if(!a.open||m!==U){URL.revokeObjectURL(ge.image.src);return}if(g.hasAttribute("href")&&URL.revokeObjectURL(g.href),ge.image.alt=o.alt,o.replaceWith(ge.image),o=ge.image,g.href=o.src,g.download=i.data.projectId+"-"+Date.now()+".png",x(ge.blob),g.hidden=h.hidden=!1,f.textContent="Done",ie)return P("High quality");if(U.loading){l.textContent="Loading room…",h.textContent="Current view · PNG",U.encoding=!1,U.deadline=setTimeout(()=>{m===U&&U.loading&&P("Partial room","The room was still loading after 8 seconds. Try again when loading finishes.")},8e3);return}if(U.smaller)return C("The browser couldn’t save the full-size image. A smaller PNG is ready.");const he=I();if(he)return C(he);h.textContent=U.reused?"Preview ready · PNG":"Standard ready · PNG",l.textContent="Refining light…",u.value=0,U.encoding=!1,U.deadline=setTimeout(()=>k(U,U.encoding?"The 20-second photo limit expired while creating the PNG.":U.tiles?"The 20-second photo limit expired while rendering the final image.":"Path tracing didn’t finish within the 20-second photo limit."),2e4)}function q(U){return U===m&&a.open&&!document.hidden&&!U.tiles&&!U.encoding&&s.dataset.trace==="running"&&Number(s.dataset.traceSamples)>=8&&s.dataset.traceParts==="1"}function O(U,Z){const ie=performance.now(),ge=U.submittedAt===void 0?null:ie-U.submittedAt;let he=5;if(Z)clearTimeout(U.poll),ge!==null&&(he=Math.min(28,Math.max(1,ge-2))),U.submittedAt=ie;else{if(U.poll)return;ge!==null&&ge<32&&(he=2)}U.poll=setTimeout(()=>{U.poll=null,q(U)&&X(!0)},he)}function X(U=!1){var ie,ge;if(n&&!i.data.recovering&&!document.hidden&&L(),!a.open)return!1;const Z=m;if(!Z||Z.encoding||r.getContext().isContextLost())return!0;if(s.clientWidth!==Z.w||s.clientHeight!==Z.h)return g.hidden?A("View resized. Take the photo again."):C("The view changed size during rendering. Take the photo again."),!0;try{const he=Z.loading&&!g.hidden;if(he){if((ie=i.stream)==null||ie.tick(performance.now()),!s.dataset.complete)return document.getElementById("retryFurniture").hidden||P("Partial room","Some room files failed to load. Close Photo and tap Retry."),!0;clearTimeout(Z.deadline),Z.loading=!1,i.dirty=!0,l.textContent="Capturing room…"}if(g.hidden||he){const ne=!Z.smaller&&!Z.loading&&!he&&!I()&&i.trace.capture();if(ne===void 0||(Z.reused=ne,ne||(i.dirty=!0,i.render(!1,i.fullRatio)),r.getContext().isContextLost()))return!0;if(M(!0),Z.smaller){const H=Math.min(1,960/Math.max(s.width,s.height));_(Math.round(s.width*H),Math.round(s.height*H))}B(Z,Z.smaller?c:s)}else if(y||!((ge=i.trace)!=null&&ge.enabled))C(I());else{if(s.dataset.photo==="checking")return!0;if(Z.tiles){const ne=Z.tiles.next();u.value=.7+.3*ne,l.textContent="Detail · "+Math.floor(u.value*100)+"%",ne===1&&B(Z,Z.tiles.result,!0)}else{s.dataset.photo==="standard"&&(s.dataset.photo="ready");const ne=i.render(!1,Z.ratio);if(ne!==1&&q(Z)&&O(Z,ne>0),ne===1){if(s.dataset.trace!=="ready"||!(Number(s.dataset.traceSamples)>0))return C(i.traceIssue||I()||"The renderer returned no path-traced lighting samples."),!0;const H=r.capabilities.maxTextureSize,j=S?cd(Z.w,Z.h,Math.min(H,2560),32e5):cd(Z.w,Z.h,H);Z.tiles=TS(i,Math.round(Z.w*j),Math.round(Z.h*j))}else s.dataset.trace==="preparing"?(l.textContent="Preparing lighting…",u.removeAttribute("value")):(ne>0&&(Z.fraction=ne),!U&&Z.fraction&&(u.value=Z.fraction*.7,l.textContent="Light · "+Math.floor(u.value*100)+"%",Z.fraction=0))}}}catch(he){r.getContext().isContextLost()||(console.warn("Photo failed",he),k(Z,Z.tiles||s.dataset.trace==="ready"?"Path tracing finished, but the GPU couldn’t draw the high-resolution image.":"The GPU couldn’t draw the scene for path tracing."))}return!0}return{frame:X,interrupt:D,afterRender:M,get pending(){return n||a.open&&g.hidden},get phase(){if(a.open)return m?m.encoding?"Photo PNG":m.tiles?"Photo detail":"Photo lighting":"Photo preview"}}}const ud=[/^(living room|sitting room|family room)$/i,/kitchen/i,/dining/i,/^(primary |main |loft )?bedroom$/i,/overlook|deck|terrace|window alcove/i,/fireplace|office|lounge|daybed/i];function CS(i,e){function t(o){if(o.id===e)return-1;const c=ud.findIndex(l=>l.test(o.name));return c===-1?ud.length:c}const n=[...i].sort((o,c)=>t(o)-t(c)),s=[...new Set(n.map(o=>o.floor))],r=s.map(o=>n.find(c=>c.floor===o)),a=[...new Set([...r,...n])].slice(0,6);return s.flatMap(o=>a.filter(c=>c.floor===o))}const qi=(i,e)=>Math.hypot(e.x-i.x,e.z-i.z),Zf=i=>Math.atan2(Math.sin(i),Math.cos(i));function PS(i,e){const[t,n,s]=i.feet,[r,a,o]=i.lookAt,c=Math.hypot(t-r,s-o);return{place:i,x:t,y:n,z:s,focus:c,yaw:Math.atan2(t-r,s-o),pitch:Math.atan2(a-n-e,c)}}function $f(i,e){const{from:t,to:n,bowX:s,bowZ:r,rise:a,pan:o}=i,c=e*e*(3-2*e),l=4*c*(1-c);return{x:t.x+(n.x-t.x)*c+s*l,y:t.y+(n.y-t.y)*c,z:t.z+(n.z-t.z)*c+r*l,lift:a*l,yaw:t.yaw+o*c,pitch:t.pitch+(n.pitch-t.pitch)*c-l*Math.atan2(a,Math.max(2,t.focus))}}function Sa(i,e,t,n,s){const r=qi(i,e),a=(e.z-i.z)*t/r,o=(i.x-e.x)*t/r,c=Zf(e.yaw-i.yaw),l={from:i,to:e,bowX:a,bowZ:o,rise:n,pan:c},u=Math.ceil(1.5*Math.hypot(r,4*t)/.04);for(let h=0;h<=u;h++){const{x:d,y:f,z:g,lift:b,yaw:v}=$f(l,h/u);if(!zs(s.blocks,d,f,g))return;const p=s.ground.height(d,g,f,.06);if(!Number.isFinite(p)||Math.abs(p-f)>.06)return;const S=f+s.height+b,y=Math.cos(v),m=Math.sin(v);for(const x of s.tall)if(!(x.y>S+.12||x.top<S-.22)){for(let _=0;_<=1;_+=.32)if(oi(x,d-_*m,g-_*y)<.18)return}}return l}function DS(i,e,t){const n=Math.cos(i.yaw),s=Math.sin(i.yaw),r=Math.max(2.2,i.focus),o=i.pitch<-.55?[1.55,-1.55]:[1.12,-1.12,.46,-.46,2.1,-2.1,2.9];for(const c of[2.6,1.8,1.1,.6,.3])for(const l of o){const u=e*c*Math.sin(l),h=c*Math.cos(l);if(h>r*.55)continue;const d=Math.atan2(u,r-h),f=Math.sign(u)*Math.max(.26,Math.abs(d)),g={x:i.x+u*n-h*s,y:i.y,z:i.z-u*s-h*n,yaw:i.yaw+f,pitch:Math.atan2(Math.tan(i.pitch)*r,Math.hypot(u,r-h))},b=Sa(i,g,Math.sign(u)*c*.12,Math.min(.32,.14+c*.13),t);if(b)return b}return{from:i,to:i,pan:e*.24,rise:0,bowX:0,bowZ:0}}function LS(i,e,t,n){const s=i.map(o=>PS(o,n)),r=[];let a=0;for(;s.length;){const o=s.shift(),c=e.filter(g=>g.top>o.y+n-.3&&g.y<o.y+n+.55),l={blocks:e,tall:c,ground:t,height:n},u=r.length%2?-1:1;let h;const d=s.filter(g=>g.place.floor===o.place.floor&&Math.abs(o.y-g.y)<.06&&qi(o,g)>=1&&qi(o,g)<=5&&Math.abs(Zf(g.yaw-o.yaw))<1.65&&Math.abs(g.pitch-o.pitch)<.65).sort((g,b)=>qi(o,g)-qi(o,b));for(const g of d){const b=u*Math.min(.38,qi(o,g)*.14);if(h=Sa(o,g,b,.28,l)||Sa(o,g,-b,.22,l)||Sa(o,g,0,0,l),!!h){s.splice(s.indexOf(g),1),s.unshift(g);break}}h??(h=DS(o,u,l));const f=Math.ceil(Math.max(5.5,3.6+qi(o,h.to)*1.55,Math.abs(h.pan)*5));r.push({...h,start:a,duration:f}),a+=f}return r}const qt=i=>document.getElementById(i),Vo=i=>Math.floor(i/60)+":"+String(Math.floor(i%60)).padStart(2,"0"),hd=1e3/30;function IS(i,e,t){const n=qt("flyby"),s=qt("tourSeek"),r=qt("tourToggle"),a=qt("furnishing");let o,c,l,u,h,d,f=0,g=!1,b=0;function v(x){var M;x&&!g&&i.tourPace&&!h.matches&&((M=i.trace)==null||M.invalidate(),i.tourPace.mark()),g=x,d=performance.now(),b=d-f*1e3;const _=f===l,w=_?"Replay tour":x?"Pause tour":"Play tour";r.title=w,r.setAttribute("aria-label",w),r.innerHTML=di(_?"reset":x?"pause":"play"),g||e.update()}function p(x){f=Math.min(l,Math.max(0,x));const _=c.findLastIndex(P=>f>=P.start),w=u!==_,M=c[_],E=M.from.place;if(w||!h.matches){const P=h.matches?0:(f-M.start)/M.duration,C=$f(M,P);e.feet=[C.x,C.y,C.z],i.eye.position.set(C.x,C.y+i.data.nav.eyeHeight+C.lift,C.z),i.eye.rotation.set(C.pitch,C.yaw,0,"YXZ"),w&&(e.lastRoom=E.id,u<0?e.view(!1,E.floor):e.update(),u=_,qt("tourRoom").textContent=E.name,qt("tourChapter").textContent="Tour  "+(u+1)+" / "+c.length,qt("tourPrev").disabled=!u,qt("tourNext").disabled=u===c.length-1),i.requestMotionFrame()}s.valueAsNumber=f,s.style.setProperty("--played",f*100/l+"%");const A=Vo(f);(w||qt("tourElapsed").textContent!==A)&&(qt("tourElapsed").textContent=A,s.setAttribute("aria-valuetext",A+" of "+Vo(l)+", "+E.name)),f===l&&g&&v(!1)}function S(x){const _=u+x;c[_]&&(p(c[_].start),v(g))}function y(){f===l&&p(0),v(!g)}qt("playTour").onclick=()=>{const{teleports:x,defaultTeleport:_,eyeHeight:w}=i.data.nav,M=x.map(A=>({...A,feet:e.arrival(A),lookAt:e.target(A)})).filter(A=>zs(i.blocks,...A.feet));if(!M.length)return t.notify("No clear viewpoints for a tour");c=LS(CS(M,_),i.blocks,i.data.ground,w);const E=c.at(-1);l=E.start+E.duration,s.max=l,qt("tourDuration").textContent=Vo(l),o=e.checkpoint(),t.tool&&t.open(""),i.touring=!0,u=-1,h=matchMedia("(prefers-reduced-motion: reduce)"),n.append(a),n.showModal(),p(0),v(!0)},qt("tourWalk").onclick=()=>m(!0),n.querySelector("[data-close]").onclick=()=>m(!1),n.oncancel=x=>{x.preventDefault(),m(!1)},qt("tourPrev").onclick=()=>S(-1),qt("tourNext").onclick=()=>S(1),r.onclick=y,s.onpointerdown=()=>v(!1),s.oninput=()=>{p(s.valueAsNumber),v(!1)},n.addEventListener("click",x=>{x.target===n&&y()}),n.onkeydown=x=>{if(!(x.altKey||x.metaKey||x.ctrlKey)){if(x.code==="Space"){if(x.target.matches("button"))return;x.preventDefault(),x.repeat||y()}else if(x.key==="ArrowRight"||x.key==="ArrowLeft"){x.preventDefault();const _=x.key==="ArrowRight"?1:-1;x.target!==s?S(_):(p(f+_),v(!1))}}};function m(x){var _;n.open&&(g=!1,i.touring=!1,i.tourSample=0,(_=i.tourPace)==null||_.clear(),i.dirty=!0,n.close(),qt("rooms").after(a),x?(e.chosenRoom=null,t.lastPlanItem=null,e.update()):e.resume(o),t.hint())}return document.addEventListener("visibilitychange",()=>{document.hidden&&g&&v(!1)}),i.canvas.addEventListener("webglcontextlost",()=>m(!0)),{tick(x){return n.open?(g&&!i.tourSample&&x+1>=d&&(d+=hd*(1+Math.floor((x+1-d)/hd)),p(Math.max(f,(x-b)/1e3))),!0):!1}}}const We=i=>document.getElementById(i),ht=We("view");let dd;function ji(i){clearTimeout(dd),We("toast").textContent=i,We("toast").hidden=!1,dd=setTimeout(()=>We("toast").hidden=!0,2600)}function Ho(i,e){We("retry").hidden&&(document.querySelector("progress").value=i,We("progress").textContent=e)}function Ts(i,e,t=!0){console.error(i),We("loading").hidden=!1,We("slow").hidden=!0,document.querySelector("progress").hidden=!0,We("retry").hidden=!1,!Rn&&t&&Vy(),We("retry").onclick=()=>location.reload(),We("progress").textContent=e??"Studio couldn’t draw the house. Use a browser with WebGL 2 enabled and try again."}var fd;const un=(fd=history.state)==null?void 0:fd.studioRestart;let Ei;function Qf(i){const{trace:e,traceSamples:t,traceParts:n}=ht.dataset;ht.dataset.lastLoss=[i,ht.width+"×"+ht.height,e,t&&t+" samples",n&&n+" parts"].filter(Boolean).join(" · "),console.warn("Graphics interrupted",ht.dataset.lastLoss)}async function As(i,e,t,n,s=!1){const r=a=>Ts(i,a,!1);try{if(t){const u=await t.flush();if(n.aborted)return;if(!u){const h=We("returnProject");return h.textContent="Download design",h.onclick=()=>We("export").click(),h.hidden=!1,r("Your edits haven’t saved. Download your design before reloading.")}}if(un)return r("Graphics stopped again. Close other tabs and try again.");We("progress").textContent="Restarting graphics…";const{projectId:a,revision:o,lastLoss:c}=ht.dataset,l={projectId:a,revision:o,lastLoss:c,view:e==null?void 0:e.checkpoint(),resumePhoto:s};history.replaceState({...history.state,studioRestart:l},""),location.reload()}catch(a){console.warn("Could not restart graphics",a),n!=null&&n.aborted||r("Graphics stopped. Reload this view to continue.")}}function ep(i){i.preventDefault(),Qf("Startup"),Ei=Error("Graphics unavailable at startup")}ht.addEventListener("webglcontextlost",ep);function NS(i,e,t,n){ht.removeEventListener("webglcontextlost",ep);let s,r,a=i.data.recovering;function o(l){clearTimeout(s);const{signal:u}=r;if(We("photo").open&&!We("savePhoto").hidden){We("photo").addEventListener("close",()=>o(l),{once:!0,signal:u});return}const h=n.pending;We("photo").close(),As(l,e,t,u,h)}function c(){clearTimeout(s),r&&!document.hidden&&(s=setTimeout(()=>o(Error("Graphics restore timed out")),4e3))}ht.addEventListener("webglcontextlost",l=>{var u,h;l.preventDefault(),Qf(n.phase||(i.touring?"Flyby":i.moving||performance.now()<i.stillAt?"Moving":"Settled")),r==null||r.abort(),r=new AbortController,document.addEventListener("visibilitychange",c,{signal:r.signal}),c(),e.stop(),n.interrupt(),We("hud").inert=!0,We("loading").hidden=!1,We("slow").hidden=document.querySelector("progress").hidden=!0,We("progress").textContent="Restoring your view…",(u=i.trace)==null||u.recover(a),a=!0,(h=i.shade)==null||h.release(),i.light.release()}),ht.addEventListener("webglcontextrestored",()=>{if(r){clearTimeout(s);try{i.data.recovering=!0,ht.dataset.graphics="recovering",i.dirty=!0,i.resize(),i.light.restore(),(!We("photo").open||!We("savePhoto").hidden)&&i.render(!We("lightOptions").open),r==null||r.abort(),r=null,We("returnProject").hidden=We("retry").hidden=We("loading").hidden=!0,We("hud").inert=!1,ji(i.traceIssue||"View restored · Restoring detail…")}catch(l){o(l)}}})}const US=()=>new Promise(i=>requestAnimationFrame(i));async function FS(){var v,p,S,y;A_();let i,e;const t=Rn?null:Pf();try{const m=await Ty(new URLSearchParams(location.search));ht.dataset.projectId=m.projectId,ht.dataset.revision=m.revision;const x=(un==null?void 0:un.projectId)===m.projectId&&un.revision===m.revision;x&&(ht.dataset.graphics="recovering",un.lastLoss&&(ht.dataset.lastLoss=un.lastLoss)),We("loading").querySelector("h1").textContent=m.projectName;let _;try{_=Qh.rendererFor(ht)}catch(E){return As(E)}const[w,M]=await Promise.all([oS(Ho,m,Rn?"./":Ha(m)),Rf(m,{client:Yy(Rn?new URL(".",location.href).pathname+m.projectId+"/"+m.revision:void 0),selection:t==null?void 0:t.target,openRevision:E=>e(E)})]);if(Ei)return As(Ei);i={...w,designSession:M,renderer:_,recovering:x}}catch(m){if(Ei)return As(Ei);if(m instanceof Kf)return Ts(m,m.message,!Rn);if(ht.dataset.revision)return Ts(m,"The project opened, but Studio couldn’t prepare the design. Try again.",!Rn);if(Rn)return Ts(m,"Couldn’t load this walkthrough. Check your connection and try again.");const x=location.hostname==="127.0.0.1";return Ts(m,x?"Couldn’t load the model. Relaunch House Studio on this Mac and try again.":"Couldn’t load the house. Check that the Mac is awake and on the same Wi-Fi, then reopen your invitation.")}Ho(82,"Setting up light and materials…");const n=new Qh(ht,i);(v=i.groups)!=null&&v.length&&n.prepare();let s;function r(){const m=matchMedia("(pointer:coarse)").matches,x=We("tip"),_=m?"Tap":"Click",w=a.tool==="paint"?_+" a surface <em>·</em> Choose a color":a.tool==="furniture"?"Drag a piece to move <em>·</em> "+_+" Add for more":n.overhead?"Drag to pan <em>·</em> "+_+" to edit <em>·</em> "+(m?"Pinch":"Scroll")+" to zoom":m?"Stick to walk · Drag to look · Tap to edit":"<kbd>W A S D</kbd> Move <em>·</em> Drag to look <em>·</em> Click to edit";x.innerHTML=w,x.classList.remove("fade"),clearTimeout(s),s=setTimeout(()=>x.classList.add("fade"),7200);const M=a.selected?"":a.tool;for(const E of We("tools").children){if(!E.matches("[data-view], [data-tool]"))continue;const A=E.dataset.view===We("app").dataset.view;E.setAttribute("aria-pressed",!!(E.dataset.tool?M===E.dataset.tool:!M&&A)),E.classList.toggle("secondary",!!M&&A)}}const a=new vS(n,ji,r),o=new cS(n,()=>{a.pendingAdd=null,a.tool&&We("library").hidden&&a.open(""),a.lastPlanItem=null,requestAnimationFrame(r)});a.nav=o;const c=o.place(new URLSearchParams(location.search).get("room"));i.recovering&&un.view?o.resume(un.view):o.jump(c??o.start()),e=Hy(i,o,a.store,ji),Ho(93,"Preparing your view…");try{if((p=i.groups)!=null&&p.length?(n.stream=wy(n,o,a),n.stream.tick(performance.now())):n.prepare(),n.render(),await US(),Ei)return(S=n.stream)==null||S.dispose(),As(Ei)}catch(m){throw(y=n.stream)==null||y.dispose(),m}We("hud").hidden=!1,o.update(),We("loading").hidden=!0,r(),ht.dataset.ready=performance.now().toFixed(1),ht.focus(),n.stream||(ht.dataset.complete=ht.dataset.ready);const l=wS(n,o),u=RS(n,o,ji,i.recovering&&un.resumePhoto);if(NS(n,o,a.store,u),i.recovering&&(ji("View restored · Restoring detail…"),un.view||un.resumePhoto))try{history.replaceState({...history.state,studioRestart:{...un,view:null,resumePhoto:!1}},"")}catch{}We("help").onclick=()=>{o.stop(),We("shortcuts").showModal()};for(const m of document.querySelectorAll("dialog"))m.querySelector("[data-close]").onclick=()=>m.close(),m.onclick=x=>{if(x.target!==m)return;const _=m.getBoundingClientRect();(x.clientX<_.left||x.clientX>_.right||x.clientY<_.top||x.clientY>_.bottom)&&m.close()};We("full").hidden=!document.fullscreenEnabled,We("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{ji("Use your browser’s full-screen control")}};const h=[...We("tools").querySelectorAll("[data-view], [data-tool]")];for(const m of h)m.onclick=()=>{o.stop(),m.dataset.view?a.switchView(m.dataset.view==="plan"):m.dataset.tool==="furniture"&&a.selected?a.open("furniture"):m.dataset.tool==="paint"&&a.selected?We("paintItem").click():a.open(a.tool===m.dataset.tool?"":m.dataset.tool),r(),ht.focus({preventScroll:!0})};document.addEventListener("pointerdown",m=>{We("toast").hidden=!0,m.target.closest("#rooms,#location")||o.menu(!1)}),addEventListener("resize",()=>{We("loading").hidden&&!(n.touring&&n.tourPace)&&n.resize()}),new ResizeObserver(()=>{if(We("loading").hidden){if(n.touring&&n.tourPace){n.tourResize=!0;return}n.resize(),We("photo").open||n.render(!l.open)}}).observe(ht);const d=window.visualViewport;if(d){const m=()=>{const x=innerHeight-d.offsetTop-d.height;We("app").style.setProperty("--covered",(d.scale===1?Math.max(0,x):0)+"px")};d.addEventListener("resize",m),d.addEventListener("scroll",m)}const f=IS(n,o,a);kS(n,o,a,h),a.store.openSelection(),t&&sessionStorage.removeItem("studio:opening"),window.addEventListener("pagehide",m=>{var x;m.persisted||((x=n.stream)==null||x.dispose(),a.store.dispose())},{once:!0});let g=performance.now();function b(m){var _;const x=Math.max(0,Math.min((m-g)/1e3,.055));g=m;try{if(!document.hidden&&We("loading").hidden&&!u.frame()&&(!n.touring||!n.tourPace||n.tourPace.ready())){f.tick(m)||o.tick(x,m),n.tourSample||(_=n.stream)==null||_.tick(m),i.recovering&&!n.dirty&&!n.moving&&m>=n.stillAt+450&&(i.recovering=!1,n.resize(),n.dirty=!0,ht.dataset.graphics="restored");const w=n.frames;n.render(!l.open),u.afterRender(n.frames!==w)}}catch(w){if(!n.renderer.getContext().isContextLost())throw w}requestAnimationFrame(b)}requestAnimationFrame(b)}function kS(i,e,t,n){const s=new Map;let r=null,a=null;function o(){const[[m,x],[_,w]]=s.values();return{gap:Math.hypot(_-m,w-x),angle:Math.atan2(x-w,_-m),x:(m+_)/2,y:(x+w)/2}}function c(m=!1){r!=null&&r.turning&&t.endTurn(m),r!=null&&r.drag&&t.endDrag(r.drag,m),r=null}const l=We("grip");function u({x:m,y:x}){var w;const _=l.getBoundingClientRect();return!l.hidden&&Math.hypot(m-_.left-_.width/2,x-_.top-_.height/2)<72?!0:((w=i.pick(m,x))==null?void 0:w.instance)===t.selected}let h;function d(){clearTimeout(h==null?void 0:h.timer),h=null,We("floorTap").hidden=!0}function f(m,x,_,w,M){const E=Math.min(520,Math.max(320,ht.clientWidth));r={x:m,y:x,primary:_,moveHandle:w,touch:M,width:E}}function g(m){const x=m.clientX,_=m.clientY;if(ht.focus({preventScroll:!0}),m.currentTarget.setPointerCapture(m.pointerId),s.set(m.pointerId,[x,_]),s.size>2)return y();if(s.size===2){const E=(r==null?void 0:r.touch)&&m.pointerType==="touch";if(d(),c(!0),E&&t.selected&&t.tool==="furniture"){const A=o();A.gap>=40&&u(A)&&(r={start:A,radians:0})}return}const w=m.currentTarget===l,M=m.button===0&&!m.shiftKey&&a===null;f(x,_,M,w,m.pointerType==="touch")}function b(m){var M;if(!s.has(m.pointerId))return;const x=m.clientX,_=m.clientY;if(s.size===2){const E=(r==null?void 0:r.start)??o();s.set(m.pointerId,[x,_]);const A=o();if(r){const P=A.angle-E.angle,C=Math.atan2(Math.sin(P),Math.cos(P));if(r.start){const I=Math.abs(A.gap-E.gap);if(Math.abs(C)>.15&&Math.abs(C)*E.gap>Math.max(10,I*1.4))e.stop(),t.beginTurn(),r.turning=!0,r.start=null;else{if(I<9&&Math.hypot(A.x-E.x,A.y-E.y)<14)return;r=null}}if(r!=null&&r.turning){if(A.gap<20)return y();r.radians+=C,t.turn(r.radians);return}}if(i.overhead){const P=i.plane(E.x,E.y,i.elevation);e.scale(A.gap/Math.max(1,E.gap));const C=i.plane(A.x,A.y,i.elevation);P&&C&&i.center.add(P.sub(C)),i.updatePlan(!0)}else e.walk((A.gap-E.gap)*.006,0);return}s.set(m.pointerId,[x,_]);const w=r;if(w){if(!w.moved){if(Math.hypot(x-w.x,_-w.y)<(w.touch?8:4))return;if(w.moved=!0,d(),w.primary&&t.tool==="furniture"&&(t.selected||!w.touch)){const E=w.moveHandle?null:i.pick(w.x,w.y),A=w.moveHandle||t.selected&&((M=t.piece(E==null?void 0:E.instance))==null?void 0:M.parent)===t.selected?t.selected:E==null?void 0:E.instance;A&&(!t.selected||t.selected===A)&&(e.stop(),w.drag=t.beginDrag(A,w.x,w.y,E==null?void 0:E.point))}}if(w.drag)t.drag(w.drag,x,_);else{if(w.moveHandle)return;if(i.overhead){const E=i.plane(w.x,w.y,i.elevation),A=i.plane(x,_,i.elevation);E&&A&&i.center.add(E.sub(A)),i.updatePlan(!0)}else{const E=w.touch?Math.PI/w.width:.004,A=w.touch?E*.55:E;e.look((x-w.x)*E,(_-w.y)*A)}}w.x=x,w.y=_}}function v(m){var M;if(!s.delete(m.pointerId))return;const x=r;if(c(),!i.overhead&&!x&&s.size===1&&m.pointerType==="touch"){const[E,A]=s.values().next().value;f(E,A,!1,!1,!0);return}if(!x||x.moved||!x.primary||x.moveHandle)return;const _=i.pick(x.x,x.y),w=_&&!_.instance&&(_.mesh.userData.walkthroughGround||((M=_.mesh.parent)==null?void 0:M.userData.walkthroughGround));if(i.overhead&&!t.tool&&w){if(h&&Math.hypot(h.x-x.x,h.y-x.y)<24){d(),e.enter(x.x,x.y)||ji("Choose open floor space");return}d();const E=We("floorTap");E.style.left=x.x+"px",E.style.top=x.y+"px",E.hidden=!1,h={x:x.x,y:x.y,timer:setTimeout(()=>{d(),t.tap(_)},260)}}else d(),t.tap(_)}for(const m of[ht,l])m.oncontextmenu=x=>x.preventDefault(),m.onpointerdown=g,m.onpointermove=b,m.onpointerup=v,m.onpointercancel=m.onlostpointercapture=x=>{s.delete(x.pointerId)&&c(!0)};ht.addEventListener("wheel",m=>{if(m.preventDefault(),r!=null&&r.drag||s.size>1)return;d();const x=m.deltaMode===1?18:m.deltaMode===2?200:1,_=Math.max(-140,Math.min(140,m.deltaY*x));i.overhead?e.scale(Math.exp(-_*(m.ctrlKey?.012:.0026)),m.clientX,m.clientY):(m.deltaX&&e.look(m.deltaX*.003,0),e.walk(-_*(m.ctrlKey?.012:.0035),0))},{passive:!1});const p=We("joystick");function S(m){const x=p.getBoundingClientRect(),_=m.clientX-x.x-x.width/2,w=m.clientY-x.y-x.height/2,M=Math.max(31,Math.hypot(_,w));e.stick={x:_/M,y:w/M},p.firstElementChild.style.transform="translate("+e.stick.x*31+"px,"+e.stick.y*31+"px)"}p.onpointerdown=m=>{a===null&&(a=m.pointerId,r&&(r.primary=!1),p.setPointerCapture(m.pointerId),S(m))},p.onpointermove=m=>{m.pointerId===a&&S(m)},p.onpointerup=p.onpointercancel=p.onlostpointercapture=m=>{m.pointerId===a&&(a=null,e.stick.x=e.stick.y=0,p.firstElementChild.style.transform="")};const y=()=>{a=null,e.stop(),s.clear(),d(),c(!0)};document.addEventListener("pointerdown",m=>{m.target===ht||l.contains(m.target)||p.contains(m.target)||(s.size||h||a!==null)&&y()},!0),Qy(t,y),addEventListener("blur",y),document.addEventListener("visibilitychange",y),document.addEventListener("focusin",m=>{m.target.closest("input,dialog")&&e.stop()}),addEventListener("keyup",m=>e.keys.delete(m.code)),addEventListener("keydown",m=>{var _,w;if(!We("loading").hidden||document.querySelector("dialog[open]")||(d(),m.repeat&&!/^(Key[WASD]|Arrow|Shift)/.test(m.code)))return;if(m.code==="Escape"){r?y():We("rooms").hidden?t.selected?t.select(null):t.open(""):e.menu(!1),ht.focus();return}if((w=(_=m.target).matches)!=null&&w.call(_,"input,textarea,select")||r)return;const x=m.metaKey||m.ctrlKey;if(x&&m.code==="KeyZ"){m.preventDefault(),t.store.travel(m.shiftKey);return}if(x&&m.code==="KeyS"){m.preventDefault(),We("save").click();return}if(x&&t.selected&&m.code==="KeyD"){m.preventDefault(),t.duplicate();return}if(!(x||m.altKey)){if(m.key==="?"&&We("help").click(),/^[1-4]$/.test(m.key)&&n[+m.key-1].click(),m.key==="5"&&We("playTour").click(),m.code==="KeyR"&&e.reset(),t.selected&&((m.code==="KeyQ"||m.code==="KeyE")&&t.rotate(m.code==="KeyQ"?1:-1),["Delete","Backspace"].includes(m.code)&&(m.preventDefault(),t.remove()),m.code.startsWith("Arrow"))){m.preventDefault(),t.nudge(+(m.key==="ArrowRight")-+(m.key==="ArrowLeft"),+(m.key==="ArrowDown")-+(m.key==="ArrowUp"));return}/^(Key[WASD]|Arrow(Up|Down|Left|Right)|Shift(Left|Right))$/.test(m.code)&&(m.preventDefault(),e.keys.add(m.code))}})}FS().catch(i=>{var e;if(Ei||(e=ht.getContext("webgl2"))!=null&&e.isContextLost())return As(i);Ts(i)});
