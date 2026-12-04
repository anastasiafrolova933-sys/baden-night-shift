(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cc="166",gd=0,eh=1,vd=2,hc=1,xd=2,hi=3,zi=0,un=1,ve=2,ki=0,Gs=1,nh=2,ih=3,sh=4,_d=5,ss=100,yd=101,Md=102,Sd=103,wd=104,bd=200,Td=201,Ed=202,Ad=203,yl=204,Ml=205,Rd=206,Cd=207,Pd=208,Id=209,Ld=210,Dd=211,Ud=212,Nd=213,Fd=214,Od=0,kd=1,Bd=2,Yo=3,zd=4,Hd=5,Vd=6,Gd=7,da=0,Wd=1,Xd=2,Bi=0,Yd=1,qd=2,jd=3,Zu=4,Zd=5,$d=6,Kd=7,rh="attached",Jd="detached",$u=300,Ys=301,qs=302,qo=303,Sl=304,pa=306,gn=1e3,fi=1001,wl=1002,cn=1003,Qd=1004,eo=1005,Un=1006,Aa=1007,di=1008,gi=1009,Ku=1010,Ju=1011,Ir=1012,uc=1013,os=1014,Yn=1015,er=1016,fc=1017,dc=1018,js=1020,Qu=35902,tf=1021,ef=1022,Tn=1023,nf=1024,sf=1025,Ws=1026,Zs=1027,pc=1028,mc=1029,rf=1030,gc=1031,vc=1033,zo=33776,Ho=33777,Vo=33778,Go=33779,bl=35840,Tl=35841,El=35842,Al=35843,Rl=36196,Cl=37492,Pl=37496,Il=37808,Ll=37809,Dl=37810,Ul=37811,Nl=37812,Fl=37813,Ol=37814,kl=37815,Bl=37816,zl=37817,Hl=37818,Vl=37819,Gl=37820,Wl=37821,Wo=36492,Xl=36494,Yl=36495,of=36283,ql=36284,jl=36285,Zl=36286,Sr=2200,xc=2201,tp=2202,jo=2300,$l=2301,Ra=2302,Os=2400,ks=2401,Zo=2402,_c=2500,ep=2501,np=3200,ip=3201,ma=0,sp=1,Ni="",ye="srgb",Gi="srgb-linear",yc="display-p3",ga="display-p3-linear",$o="linear",_e="srgb",Ko="rec709",Jo="p3",ds=7680,oh=519,rp=512,op=513,ap=514,af=515,lp=516,cp=517,hp=518,up=519,ah=35044,lh="300 es",pi=2e3,Qo=2001;class us{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ch=1234567;const wr=Math.PI/180,$s=180/Math.PI;function vi(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[r&255]+on[r>>8&255]+on[r>>16&255]+on[r>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Ze(r,t,e){return Math.max(t,Math.min(e,r))}function Mc(r,t){return(r%t+t)%t}function fp(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function dp(r,t,e){return r!==t?(e-r)/(t-r):0}function br(r,t,e){return(1-e)*r+e*t}function pp(r,t,e,n){return br(r,t,1-Math.exp(-e*n))}function mp(r,t=1){return t-Math.abs(Mc(r,t*2)-t)}function gp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function vp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function xp(r,t){return r+Math.floor(Math.random()*(t-r+1))}function _p(r,t){return r+Math.random()*(t-r)}function yp(r){return r*(.5-Math.random())}function Mp(r){r!==void 0&&(ch=r);let t=ch+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sp(r){return r*wr}function wp(r){return r*$s}function bp(r){return(r&r-1)===0&&r!==0}function Tp(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Ep(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Ap(r,t,e,n,i){const s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),f=a((t-n)/2),d=s((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":r.set(o*h,l*u,l*f,o*c);break;case"YZY":r.set(l*f,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*f,o*h,o*c);break;case"XZX":r.set(o*h,l*m,l*d,o*c);break;case"YXY":r.set(l*d,o*h,l*m,o*c);break;case"ZYZ":r.set(l*m,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ns(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function fn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Be={DEG2RAD:wr,RAD2DEG:$s,generateUUID:vi,clamp:Ze,euclideanModulo:Mc,mapLinear:fp,inverseLerp:dp,lerp:br,damp:pp,pingpong:mp,smoothstep:gp,smootherstep:vp,randInt:xp,randFloat:_p,randFloatSpread:yp,seededRandom:Mp,degToRad:Sp,radToDeg:wp,isPowerOfTwo:bp,ceilPowerOfTwo:Tp,floorPowerOfTwo:Ep,setQuaternionFromProperEuler:Ap,normalize:fn,denormalize:Ns};class mt{constructor(t=0,e=0){mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zt{constructor(t,e,n,i,s,a,o,l,c){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],v=i[0],p=i[3],g=i[6],_=i[1],x=i[4],M=i[7],F=i[2],C=i[5],I=i[8];return s[0]=a*v+o*_+l*F,s[3]=a*p+o*x+l*C,s[6]=a*g+o*M+l*I,s[1]=c*v+h*_+u*F,s[4]=c*p+h*x+u*C,s[7]=c*g+h*M+u*I,s[2]=f*v+d*_+m*F,s[5]=f*p+d*x+m*C,s[8]=f*g+d*M+m*I,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*s,d=c*s-a*l,m=e*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=f*v,t[4]=(h*e-i*l)*v,t[5]=(i*s-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ca.makeScale(t,e)),this}rotate(t){return this.premultiply(Ca.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ca.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ca=new Zt;function lf(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Lr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Rp(){const r=Lr("canvas");return r.style.display="block",r}const hh={};function cf(r){r in hh||(hh[r]=!0,console.warn(r))}function Cp(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const uh=new Zt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),fh=new Zt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),no={[Gi]:{transfer:$o,primaries:Ko,toReference:r=>r,fromReference:r=>r},[ye]:{transfer:_e,primaries:Ko,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[ga]:{transfer:$o,primaries:Jo,toReference:r=>r.applyMatrix3(fh),fromReference:r=>r.applyMatrix3(uh)},[yc]:{transfer:_e,primaries:Jo,toReference:r=>r.convertSRGBToLinear().applyMatrix3(fh),fromReference:r=>r.applyMatrix3(uh).convertLinearToSRGB()}},Pp=new Set([Gi,ga]),pe={enabled:!0,_workingColorSpace:Gi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!Pp.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,t,e){if(this.enabled===!1||t===e||!t||!e)return r;const n=no[t].toReference,i=no[e].fromReference;return i(n(r))},fromWorkingColorSpace:function(r,t){return this.convert(r,this._workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this._workingColorSpace)},getPrimaries:function(r){return no[r].primaries},getTransfer:function(r){return r===Ni?$o:no[r].transfer}};function Xs(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Pa(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let ps;class Ip{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ps===void 0&&(ps=Lr("canvas")),ps.width=t.width,ps.height=t.height;const n=ps.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ps}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Lr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Xs(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xs(e[n]/255)*255):e[n]=Xs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Lp=0;class hf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=vi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Ia(i[a].image)):s.push(Ia(i[a]))}else s=Ia(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Ia(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ip.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Dp=0;class $e extends us{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,n=fi,i=fi,s=Un,a=di,o=Tn,l=gi,c=$e.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=vi(),this.name="",this.source=new hf(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gn:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gn:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=$u;$e.DEFAULT_ANISOTROPY=1;class se{constructor(t=0,e=0,n=0,i=1){se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,M=(d+1)/2,F=(g+1)/2,C=(h+f)/4,I=(u+v)/4,H=(m+p)/4;return x>M&&x>F?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=C/n,s=I/n):M>F?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=C/i,s=H/i):F<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(F),n=I/s,i=H/s),this.set(n,i,s,e),this}let _=Math.sqrt((p-m)*(p-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Up extends us{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new $e(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new hf(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hi extends Up{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class uf extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Np extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class be{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=s[a+0],d=s[a+1],m=s[a+2],v=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==m){let p=1-o;const g=l*f+c*d+h*m+u*v,_=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){const F=Math.sqrt(x),C=Math.atan2(F,g*_);p=Math.sin(p*C)/F,o=Math.sin(o*C)/F}const M=o*_;if(l=l*p+f*M,c=c*p+d*M,h=h*p+m*M,u=u*p+v*M,p===1-o){const F=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=F,c*=F,h*=F,u*=F}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],f=s[a+1],d=s[a+2],m=s[a+3];return t[e]=o*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-o*d,t[e+2]=c*m+h*d+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),f=l(n/2),d=l(i/2),m=l(s/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(s-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ze(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(t=0,e=0,n=0){T.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return La.copy(this).projectOnVector(t),this.sub(La)}reflect(t){return this.sub(La.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const La=new T,dh=new be;class Fn{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bn):Bn.fromBufferAttribute(s,a),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),io.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),io.copy(n.boundingBox)),io.applyMatrix4(t.matrixWorld),this.union(io)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ar),so.subVectors(this.max,ar),ms.subVectors(t.a,ar),gs.subVectors(t.b,ar),vs.subVectors(t.c,ar),_i.subVectors(gs,ms),yi.subVectors(vs,gs),ji.subVectors(ms,vs);let e=[0,-_i.z,_i.y,0,-yi.z,yi.y,0,-ji.z,ji.y,_i.z,0,-_i.x,yi.z,0,-yi.x,ji.z,0,-ji.x,-_i.y,_i.x,0,-yi.y,yi.x,0,-ji.y,ji.x,0];return!Da(e,ms,gs,vs,so)||(e=[1,0,0,0,1,0,0,0,1],!Da(e,ms,gs,vs,so))?!1:(ro.crossVectors(_i,yi),e=[ro.x,ro.y,ro.z],Da(e,ms,gs,vs,so))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ni=[new T,new T,new T,new T,new T,new T,new T,new T],Bn=new T,io=new Fn,ms=new T,gs=new T,vs=new T,_i=new T,yi=new T,ji=new T,ar=new T,so=new T,ro=new T,Zi=new T;function Da(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Zi.fromArray(r,s);const o=i.x*Math.abs(Zi.x)+i.y*Math.abs(Zi.y)+i.z*Math.abs(Zi.z),l=t.dot(Zi),c=e.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Fp=new Fn,lr=new T,Ua=new T;class Wi{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Fp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lr.subVectors(t,this.center);const e=lr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(lr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ua.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lr.copy(t.center).add(Ua)),this.expandByPoint(lr.copy(t.center).sub(Ua))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ii=new T,Na=new T,oo=new T,Mi=new T,Fa=new T,ao=new T,Oa=new T;class va{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Na.copy(t).add(e).multiplyScalar(.5),oo.copy(e).sub(t).normalize(),Mi.copy(this.origin).sub(Na);const s=t.distanceTo(e)*.5,a=-this.direction.dot(oo),o=Mi.dot(this.direction),l=-Mi.dot(oo),c=Mi.lengthSq(),h=Math.abs(1-a*a);let u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=s*h,u>=0)if(f>=-m)if(f<=m){const v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Na).addScaledVector(oo,f),d}intersectSphere(t,e){ii.subVectors(t.center,this.origin);const n=ii.dot(this.direction),i=ii.dot(ii)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,i,s){Fa.subVectors(e,t),ao.subVectors(n,t),Oa.crossVectors(Fa,ao);let a=this.direction.dot(Oa),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Mi.subVectors(this.origin,t);const l=o*this.direction.dot(ao.crossVectors(Mi,ao));if(l<0)return null;const c=o*this.direction.dot(Fa.cross(Mi));if(c<0||l+c>a)return null;const h=-o*Mi.dot(Oa);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class It{constructor(t,e,n,i,s,a,o,l,c,h,u,f,d,m,v,p){It.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,u,f,d,m,v,p)}set(t,e,n,i,s,a,o,l,c,h,u,f,d,m,v,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new It().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/xs.setFromMatrixColumn(t,0).length(),s=1/xs.setFromMatrixColumn(t,1).length(),a=1/xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=a*h,d=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,m=c*h,v=c*u;e[0]=f+v*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,m=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-v*u}else if(t.order==="XZY"){const f=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Op,t,kp)}lookAt(t,e,n){const i=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Si.crossVectors(n,Mn),Si.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Si.crossVectors(n,Mn)),Si.normalize(),lo.crossVectors(Mn,Si),i[0]=Si.x,i[4]=lo.x,i[8]=Mn.x,i[1]=Si.y,i[5]=lo.y,i[9]=Mn.y,i[2]=Si.z,i[6]=lo.z,i[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],v=n[6],p=n[10],g=n[14],_=n[3],x=n[7],M=n[11],F=n[15],C=i[0],I=i[4],H=i[8],S=i[12],y=i[1],D=i[5],Y=i[9],Z=i[13],it=i[2],R=i[6],L=i[10],N=i[14],G=i[3],J=i[7],at=i[11],et=i[15];return s[0]=a*C+o*y+l*it+c*G,s[4]=a*I+o*D+l*R+c*J,s[8]=a*H+o*Y+l*L+c*at,s[12]=a*S+o*Z+l*N+c*et,s[1]=h*C+u*y+f*it+d*G,s[5]=h*I+u*D+f*R+d*J,s[9]=h*H+u*Y+f*L+d*at,s[13]=h*S+u*Z+f*N+d*et,s[2]=m*C+v*y+p*it+g*G,s[6]=m*I+v*D+p*R+g*J,s[10]=m*H+v*Y+p*L+g*at,s[14]=m*S+v*Z+p*N+g*et,s[3]=_*C+x*y+M*it+F*G,s[7]=_*I+x*D+M*R+F*J,s[11]=_*H+x*Y+M*L+F*at,s[15]=_*S+x*Z+M*N+F*et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],v=t[7],p=t[11],g=t[15];return m*(+s*l*u-i*c*u-s*o*f+n*c*f+i*o*d-n*l*d)+v*(+e*l*d-e*c*f+s*a*f-i*a*d+i*c*h-s*l*h)+p*(+e*c*u-e*o*d-s*a*u+n*a*d+s*o*h-n*c*h)+g*(-i*o*h-e*l*u+e*o*f+i*a*u-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],v=t[13],p=t[14],g=t[15],_=u*p*c-v*f*c+v*l*d-o*p*d-u*l*g+o*f*g,x=m*f*c-h*p*c-m*l*d+a*p*d+h*l*g-a*f*g,M=h*v*c-m*u*c+m*o*d-a*v*d-h*o*g+a*u*g,F=m*u*l-h*v*l-m*o*f+a*v*f+h*o*p-a*u*p,C=e*_+n*x+i*M+s*F;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/C;return t[0]=_*I,t[1]=(v*f*s-u*p*s-v*i*d+n*p*d+u*i*g-n*f*g)*I,t[2]=(o*p*s-v*l*s+v*i*c-n*p*c-o*i*g+n*l*g)*I,t[3]=(u*l*s-o*f*s-u*i*c+n*f*c+o*i*d-n*l*d)*I,t[4]=x*I,t[5]=(h*p*s-m*f*s+m*i*d-e*p*d-h*i*g+e*f*g)*I,t[6]=(m*l*s-a*p*s-m*i*c+e*p*c+a*i*g-e*l*g)*I,t[7]=(a*f*s-h*l*s+h*i*c-e*f*c-a*i*d+e*l*d)*I,t[8]=M*I,t[9]=(m*u*s-h*v*s-m*n*d+e*v*d+h*n*g-e*u*g)*I,t[10]=(a*v*s-m*o*s+m*n*c-e*v*c-a*n*g+e*o*g)*I,t[11]=(h*o*s-a*u*s-h*n*c+e*u*c+a*n*d-e*o*d)*I,t[12]=F*I,t[13]=(h*v*i-m*u*i+m*n*f-e*v*f-h*n*p+e*u*p)*I,t[14]=(m*o*i-a*v*i-m*n*l+e*v*l+a*n*p-e*o*p)*I,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*f+e*o*f)*I,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,f=s*c,d=s*h,m=s*u,v=a*h,p=a*u,g=o*u,_=l*c,x=l*h,M=l*u,F=n.x,C=n.y,I=n.z;return i[0]=(1-(v+g))*F,i[1]=(d+M)*F,i[2]=(m-x)*F,i[3]=0,i[4]=(d-M)*C,i[5]=(1-(f+g))*C,i[6]=(p+_)*C,i[7]=0,i[8]=(m+x)*I,i[9]=(p-_)*I,i[10]=(1-(f+v))*I,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=xs.set(i[0],i[1],i[2]).length();const a=xs.set(i[4],i[5],i[6]).length(),o=xs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],zn.copy(this);const c=1/s,h=1/a,u=1/o;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,e.setFromRotationMatrix(zn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=pi){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,m;if(o===pi)d=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===Qo)d=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=pi){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-s),f=(e+t)*c,d=(n+i)*h;let m,v;if(o===pi)m=(a+s)*u,v=-2*u;else if(o===Qo)m=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const xs=new T,zn=new It,Op=new T(0,0,0),kp=new T(1,1,1),Si=new T,lo=new T,Mn=new T,ph=new It,mh=new be;class Te{constructor(t=0,e=0,n=0,i=Te.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ph.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ph,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mh.setFromEuler(this),this.setFromQuaternion(mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Te.DEFAULT_ORDER="XYZ";class Sc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Bp=0;const gh=new T,_s=new be,si=new It,co=new T,cr=new T,zp=new T,Hp=new be,vh=new T(1,0,0),xh=new T(0,1,0),_h=new T(0,0,1),yh={type:"added"},Vp={type:"removed"},ys={type:"childadded",child:null},ka={type:"childremoved",child:null};class xe extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xe.DEFAULT_UP.clone();const t=new T,e=new Te,n=new be,i=new T(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new It},normalMatrix:{value:new Zt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.multiply(_s),this}rotateOnWorldAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.premultiply(_s),this}rotateX(t){return this.rotateOnAxis(vh,t)}rotateY(t){return this.rotateOnAxis(xh,t)}rotateZ(t){return this.rotateOnAxis(_h,t)}translateOnAxis(t,e){return gh.copy(t).applyQuaternion(this.quaternion),this.position.add(gh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vh,t)}translateY(t){return this.translateOnAxis(xh,t)}translateZ(t){return this.translateOnAxis(_h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?co.copy(t):co.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(cr,co,this.up):si.lookAt(co,cr,this.up),this.quaternion.setFromRotationMatrix(si),i&&(si.extractRotation(i.matrixWorld),_s.setFromRotationMatrix(si),this.quaternion.premultiply(_s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yh),ys.child=t,this.dispatchEvent(ys),ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vp),ka.child=t,this.dispatchEvent(ka),ka.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yh),ys.child=t,this.dispatchEvent(ys),ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,zp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,Hp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}xe.DEFAULT_UP=new T(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hn=new T,ri=new T,Ba=new T,oi=new T,Ms=new T,Ss=new T,Mh=new T,za=new T,Ha=new T,Va=new T;class Kn{constructor(t=new T,e=new T,n=new T){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Hn.subVectors(t,e),i.cross(Hn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Hn.subVectors(i,e),ri.subVectors(n,e),Ba.subVectors(t,e);const a=Hn.dot(Hn),o=Hn.dot(ri),l=Hn.dot(Ba),c=ri.dot(ri),h=ri.dot(Ba),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return s.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static isFrontFacing(t,e,n,i){return Hn.subVectors(n,e),ri.subVectors(t,e),Hn.cross(ri).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Hn.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Kn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Kn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;Ms.subVectors(i,n),Ss.subVectors(s,n),za.subVectors(t,n);const l=Ms.dot(za),c=Ss.dot(za);if(l<=0&&c<=0)return e.copy(n);Ha.subVectors(t,i);const h=Ms.dot(Ha),u=Ss.dot(Ha);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ms,a);Va.subVectors(t,s);const d=Ms.dot(Va),m=Ss.dot(Va);if(m>=0&&d<=m)return e.copy(s);const v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Ss,o);const p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return Mh.subVectors(s,i),o=(u-h)/(u-h+(d-m)),e.copy(i).addScaledVector(Mh,o);const g=1/(p+v+f);return a=v*g,o=f*g,e.copy(n).addScaledVector(Ms,a).addScaledVector(Ss,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},ho={h:0,s:0,l:0};function Ga(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Tt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=pe.workingColorSpace){if(t=Mc(t,1),e=Ze(e,0,1),n=Ze(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Ga(a,s,t+1/3),this.g=Ga(a,s,t),this.b=Ga(a,s,t-1/3)}return pe.toWorkingColorSpace(this,i),this}setStyle(t,e=ye){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ye){const n=ff[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}copyLinearToSRGB(t){return this.r=Pa(t.r),this.g=Pa(t.g),this.b=Pa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ye){return pe.fromWorkingColorSpace(an.copy(this),t),Math.round(Ze(an.r*255,0,255))*65536+Math.round(Ze(an.g*255,0,255))*256+Math.round(Ze(an.b*255,0,255))}getHexString(t=ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(an.copy(this),e);const n=an.r,i=an.g,s=an.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=ye){pe.fromWorkingColorSpace(an.copy(this),t);const e=an.r,n=an.g,i=an.b;return t!==ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(ho);const n=br(wi.h,ho.h,e),i=br(wi.s,ho.s,e),s=br(wi.l,ho.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new Tt;Tt.NAMES=ff;let Gp=0;class Xi extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=Gs,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yl,this.blendDst=Ml,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=Yo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gs&&(n.blending=this.blending),this.side!==zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ml&&(n.blendDst=this.blendDst),this.blendEquation!==ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}onBeforeRender(){console.warn("Material: onBeforeRender() has been removed.")}}class En extends Xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Te,this.combine=da,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ne=new T,uo=new mt;class sn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ah,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return cf("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)uo.fromBufferAttribute(this,e),uo.applyMatrix3(t),this.setXY(e,uo.x,uo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ns(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ns(e,this.array)),e}setX(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ns(e,this.array)),e}setY(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ns(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ns(e,this.array)),e}setW(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),i=fn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),i=fn(i,this.array),s=fn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ah&&(t.usage=this.usage),t}}class wc extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class df extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Bt extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Wp=0;const Pn=new It,Wa=new xe,ws=new T,Sn=new Fn,hr=new Fn,Ge=new T;class ge extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lf(t)?df:wc)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Zt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return Wa.lookAt(t),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Bt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){const n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];hr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ge.addVectors(Sn.min,hr.min),Sn.expandByPoint(Ge),Ge.addVectors(Sn.max,hr.max),Sn.expandByPoint(Ge)):(Sn.expandByPoint(hr.min),Sn.expandByPoint(hr.max))}Sn.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Ge.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ge));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ge.fromBufferAttribute(o,c),l&&(ws.fromBufferAttribute(t,c),Ge.add(ws)),i=Math.max(i,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let H=0;H<n.count;H++)o[H]=new T,l[H]=new T;const c=new T,h=new T,u=new T,f=new mt,d=new mt,m=new mt,v=new T,p=new T;function g(H,S,y){c.fromBufferAttribute(n,H),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),f.fromBufferAttribute(s,H),d.fromBufferAttribute(s,S),m.fromBufferAttribute(s,y),h.sub(c),u.sub(c),d.sub(f),m.sub(f);const D=1/(d.x*m.y-m.x*d.y);isFinite(D)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(D),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(D),o[H].add(v),o[S].add(v),o[y].add(v),l[H].add(p),l[S].add(p),l[y].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let H=0,S=_.length;H<S;++H){const y=_[H],D=y.start,Y=y.count;for(let Z=D,it=D+Y;Z<it;Z+=3)g(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}const x=new T,M=new T,F=new T,C=new T;function I(H){F.fromBufferAttribute(i,H),C.copy(F);const S=o[H];x.copy(S),x.sub(F.multiplyScalar(F.dot(S))).normalize(),M.crossVectors(C,S);const D=M.dot(l[H])<0?-1:1;a.setXYZW(H,x.x,x.y,x.z,D)}for(let H=0,S=_.length;H<S;++H){const y=_[H],D=y.start,Y=y.count;for(let Z=D,it=D+Y;Z<it;Z+=3)I(t.getX(Z+0)),I(t.getX(Z+1)),I(t.getX(Z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new T,s=new T,a=new T,o=new T,l=new T,c=new T,h=new T,u=new T;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,m=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let g=0;g<h;g++)f[m++]=c[d++]}return new sn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ge,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sh=new It,$i=new va,fo=new Wi,wh=new T,bs=new T,Ts=new T,Es=new T,Xa=new T,po=new T,mo=new mt,go=new mt,vo=new mt,bh=new T,Th=new T,Eh=new T,xo=new T,_o=new T;class Ot extends xe{constructor(t=new ge,e=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){po.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(Xa.fromBufferAttribute(u,t),a?po.addScaledVector(Xa,h):po.addScaledVector(Xa.sub(e),h))}e.add(po)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(s),$i.copy(t.ray).recast(t.near),!(fo.containsPoint($i.origin)===!1&&($i.intersectSphere(fo,wh)===null||$i.origin.distanceToSquared(wh)>(t.far-t.near)**2))&&(Sh.copy(s).invert(),$i.copy(t.ray).applyMatrix4(Sh),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){const p=f[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),x=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,F=x;M<F;M+=3){const C=o.getX(M),I=o.getX(M+1),H=o.getX(M+2);i=yo(this,g,t,n,c,h,u,C,I,H),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){const _=o.getX(p),x=o.getX(p+1),M=o.getX(p+2);i=yo(this,a,t,n,c,h,u,_,x,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){const p=f[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),x=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,F=x;M<F;M+=3){const C=M,I=M+1,H=M+2;i=yo(this,g,t,n,c,h,u,C,I,H),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){const _=p,x=p+1,M=p+2;i=yo(this,a,t,n,c,h,u,_,x,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function Xp(r,t,e,n,i,s,a,o){let l;if(t.side===un?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===zi,o),l===null)return null;_o.copy(o),_o.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(_o);return c<e.near||c>e.far?null:{distance:c,point:_o.clone(),object:r}}function yo(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,bs),r.getVertexPosition(l,Ts),r.getVertexPosition(c,Es);const h=Xp(r,t,e,n,bs,Ts,Es,xo);if(h){i&&(mo.fromBufferAttribute(i,o),go.fromBufferAttribute(i,l),vo.fromBufferAttribute(i,c),h.uv=Kn.getInterpolation(xo,bs,Ts,Es,mo,go,vo,new mt)),s&&(mo.fromBufferAttribute(s,o),go.fromBufferAttribute(s,l),vo.fromBufferAttribute(s,c),h.uv1=Kn.getInterpolation(xo,bs,Ts,Es,mo,go,vo,new mt)),a&&(bh.fromBufferAttribute(a,o),Th.fromBufferAttribute(a,l),Eh.fromBufferAttribute(a,c),h.normal=Kn.getInterpolation(xo,bs,Ts,Es,bh,Th,Eh,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new T,materialIndex:0};Kn.getNormal(bs,Ts,Es,u.normal),h.face=u}return h}class Ft extends ge{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,s,0),m("z","y","x",1,-1,n,e,-t,a,s,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function m(v,p,g,_,x,M,F,C,I,H,S){const y=M/I,D=F/H,Y=M/2,Z=F/2,it=C/2,R=I+1,L=H+1;let N=0,G=0;const J=new T;for(let at=0;at<L;at++){const et=at*D-Z;for(let ut=0;ut<R;ut++){const gt=ut*y-Y;J[v]=gt*_,J[p]=et*x,J[g]=it,c.push(J.x,J.y,J.z),J[v]=0,J[p]=0,J[g]=C>0?1:-1,h.push(J.x,J.y,J.z),u.push(ut/I),u.push(1-at/H),N+=1}}for(let at=0;at<H;at++)for(let et=0;et<I;et++){const ut=f+et+R*at,gt=f+et+R*(at+1),w=f+(et+1)+R*(at+1),A=f+(et+1)+R*at;l.push(ut,gt,A),l.push(gt,w,A),G+=6}o.addGroup(d,G,S),d+=G,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ft(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ks(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function dn(r){const t={};for(let e=0;e<r.length;e++){const n=Ks(r[e]);for(const i in n)t[i]=n[i]}return t}function Yp(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function pf(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}const as={clone:Ks,merge:dn};var qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xn extends Xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qp,this.fragmentShader=jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=Yp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class mf extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const bi=new T,Ah=new mt,Rh=new mt;class ln extends mf{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=$s*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $s*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,Ah,Rh),e.subVectors(Rh,Ah)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(wr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const As=-90,Rs=1;class Zp extends xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ln(As,Rs,t,e);i.layers=this.layers,this.add(i);const s=new ln(As,Rs,t,e);s.layers=this.layers,this.add(s);const a=new ln(As,Rs,t,e);a.layers=this.layers,this.add(a);const o=new ln(As,Rs,t,e);o.layers=this.layers,this.add(o);const l=new ln(As,Rs,t,e);l.layers=this.layers,this.add(l);const c=new ln(As,Rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class gf extends $e{constructor(t,e,n,i,s,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ys,super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class $p extends Hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new gf(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ft(5,5,5),s=new xn({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:ki});s.uniforms.tEquirect.value=e;const a=new Ot(i,s),o=e.minFilter;return e.minFilter===di&&(e.minFilter=Un),new Zp(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}const Ya=new T,Kp=new T,Jp=new Zt;class Li{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Ya.subVectors(n,e).cross(Kp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ya),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Jp.getNormalMatrix(t),i=this.coplanarPoint(Ya).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ki=new Wi,Mo=new T;class bc{constructor(t=new Li,e=new Li,n=new Li,i=new Li,s=new Li,a=new Li){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi){const n=this.planes,i=t.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],m=i[9],v=i[10],p=i[11],g=i[12],_=i[13],x=i[14],M=i[15];if(n[0].setComponents(l-s,f-c,p-d,M-g).normalize(),n[1].setComponents(l+s,f+c,p+d,M+g).normalize(),n[2].setComponents(l+a,f+h,p+m,M+_).normalize(),n[3].setComponents(l-a,f-h,p-m,M-_).normalize(),n[4].setComponents(l-o,f-u,p-v,M-x).normalize(),e===pi)n[5].setComponents(l+o,f+u,p+v,M+x).normalize();else if(e===Qo)n[5].setComponents(o,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Mo.x=i.normal.x>0?t.max.x:t.min.x,Mo.y=i.normal.y>0?t.max.y:t.min.y,Mo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function vf(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Qp(r){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l._updateRange,f=l.updateRanges;if(r.bindBuffer(c,o),u.count===-1&&f.length===0&&r.bufferSubData(c,0,h),f.length!==0){for(let d=0,m=f.length;d<m;d++){const v=f[d];r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}u.count!==-1&&(r.bufferSubData(c,u.offset*h.BYTES_PER_ELEMENT,h,u.offset,u.count),u.count=-1),l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}class en extends ge{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],m=[],v=[],p=[];for(let g=0;g<h;g++){const _=g*f-a;for(let x=0;x<c;x++){const M=x*u-s;m.push(M,-_,0),v.push(0,0,1),p.push(x/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){const x=_+c*g,M=_+c*(g+1),F=_+1+c*(g+1),C=_+1+c*g;d.push(x,M,C),d.push(M,F,C)}this.setIndex(d),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new en(t.width,t.height,t.widthSegments,t.heightSegments)}}var t0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e0=`#ifdef USE_ALPHAHASH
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
#endif`,n0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o0=`#ifdef USE_AOMAP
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
#endif`,a0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,c0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,h0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,d0=`#ifdef USE_IRIDESCENCE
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
#endif`,p0=`#ifdef USE_BUMPMAP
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
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,w0=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,b0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,T0=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P0="gl_FragColor = linearToOutputTexel( gl_FragColor );",I0=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,L0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,O0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H0=`#ifdef USE_GRADIENTMAP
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
}`,V0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X0=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Y0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Z0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,K0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,J0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Q0=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,tm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,em=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,im=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cm=`#if defined( USE_POINTS_UV )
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
#endif`,hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`#ifdef USE_MORPHTARGETS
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
#endif`,gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sm=`#ifdef USE_NORMALMAP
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
#endif`,wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Em=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Cm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Fm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,km=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Bm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zm=`#ifdef USE_SKINNING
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
#endif`,Hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vm=`#ifdef USE_SKINNING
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
#endif`,Gm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ym=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qm=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tg=`uniform sampler2D t2D;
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`#include <common>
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
}`,og=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,ag=`#define DISTANCE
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
}`,lg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`uniform float scale;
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
}`,fg=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#define LAMBERT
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
}`,gg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,vg=`#define MATCAP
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
}`,xg=`#define MATCAP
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
}`,_g=`#define NORMAL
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
}`,yg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Mg=`#define PHONG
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
}`,Sg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,wg=`#define STANDARD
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
}`,bg=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Tg=`#define TOON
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
}`,Eg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ag=`uniform float size;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Pg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ig=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:t0,alphahash_pars_fragment:e0,alphamap_fragment:n0,alphamap_pars_fragment:i0,alphatest_fragment:s0,alphatest_pars_fragment:r0,aomap_fragment:o0,aomap_pars_fragment:a0,batching_pars_vertex:l0,batching_vertex:c0,begin_vertex:h0,beginnormal_vertex:u0,bsdfs:f0,iridescence_fragment:d0,bumpmap_pars_fragment:p0,clipping_planes_fragment:m0,clipping_planes_pars_fragment:g0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:x0,color_fragment:_0,color_pars_fragment:y0,color_pars_vertex:M0,color_vertex:S0,common:w0,cube_uv_reflection_fragment:b0,defaultnormal_vertex:T0,displacementmap_pars_vertex:E0,displacementmap_vertex:A0,emissivemap_fragment:R0,emissivemap_pars_fragment:C0,colorspace_fragment:P0,colorspace_pars_fragment:I0,envmap_fragment:L0,envmap_common_pars_fragment:D0,envmap_pars_fragment:U0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:Y0,envmap_vertex:F0,fog_vertex:O0,fog_pars_vertex:k0,fog_fragment:B0,fog_pars_fragment:z0,gradientmap_pars_fragment:H0,lightmap_pars_fragment:V0,lights_lambert_fragment:G0,lights_lambert_pars_fragment:W0,lights_pars_begin:X0,lights_toon_fragment:q0,lights_toon_pars_fragment:j0,lights_phong_fragment:Z0,lights_phong_pars_fragment:$0,lights_physical_fragment:K0,lights_physical_pars_fragment:J0,lights_fragment_begin:Q0,lights_fragment_maps:tm,lights_fragment_end:em,logdepthbuf_fragment:nm,logdepthbuf_pars_fragment:im,logdepthbuf_pars_vertex:sm,logdepthbuf_vertex:rm,map_fragment:om,map_pars_fragment:am,map_particle_fragment:lm,map_particle_pars_fragment:cm,metalnessmap_fragment:hm,metalnessmap_pars_fragment:um,morphinstance_vertex:fm,morphcolor_vertex:dm,morphnormal_vertex:pm,morphtarget_pars_vertex:mm,morphtarget_vertex:gm,normal_fragment_begin:vm,normal_fragment_maps:xm,normal_pars_fragment:_m,normal_pars_vertex:ym,normal_vertex:Mm,normalmap_pars_fragment:Sm,clearcoat_normal_fragment_begin:wm,clearcoat_normal_fragment_maps:bm,clearcoat_pars_fragment:Tm,iridescence_pars_fragment:Em,opaque_fragment:Am,packing:Rm,premultiplied_alpha_fragment:Cm,project_vertex:Pm,dithering_fragment:Im,dithering_pars_fragment:Lm,roughnessmap_fragment:Dm,roughnessmap_pars_fragment:Um,shadowmap_pars_fragment:Nm,shadowmap_pars_vertex:Fm,shadowmap_vertex:Om,shadowmask_pars_fragment:km,skinbase_vertex:Bm,skinning_pars_vertex:zm,skinning_vertex:Hm,skinnormal_vertex:Vm,specularmap_fragment:Gm,specularmap_pars_fragment:Wm,tonemapping_fragment:Xm,tonemapping_pars_fragment:Ym,transmission_fragment:qm,transmission_pars_fragment:jm,uv_pars_fragment:Zm,uv_pars_vertex:$m,uv_vertex:Km,worldpos_vertex:Jm,background_vert:Qm,background_frag:tg,backgroundCube_vert:eg,backgroundCube_frag:ng,cube_vert:ig,cube_frag:sg,depth_vert:rg,depth_frag:og,distanceRGBA_vert:ag,distanceRGBA_frag:lg,equirect_vert:cg,equirect_frag:hg,linedashed_vert:ug,linedashed_frag:fg,meshbasic_vert:dg,meshbasic_frag:pg,meshlambert_vert:mg,meshlambert_frag:gg,meshmatcap_vert:vg,meshmatcap_frag:xg,meshnormal_vert:_g,meshnormal_frag:yg,meshphong_vert:Mg,meshphong_frag:Sg,meshphysical_vert:wg,meshphysical_frag:bg,meshtoon_vert:Tg,meshtoon_frag:Eg,points_vert:Ag,points_frag:Rg,shadow_vert:Cg,shadow_frag:Pg,sprite_vert:Ig,sprite_frag:Lg},wt={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},$n={basic:{uniforms:dn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:dn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:dn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:dn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:dn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:dn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:dn([wt.points,wt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:dn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:dn([wt.common,wt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:dn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:dn([wt.sprite,wt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:dn([wt.common,wt.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:dn([wt.lights,wt.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};$n.physical={uniforms:dn([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const So={r:0,b:0,g:0},Ji=new Te,Dg=new It;function Ug(r,t,e,n,i,s,a){const o=new Tt(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function m(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function v(_){let x=!1;const M=m(_);M===null?g(o,l):M&&M.isColor&&(g(M,1),x=!0);const F=r.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,a):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(_,x){const M=m(x);M&&(M.isCubeTexture||M.mapping===pa)?(h===void 0&&(h=new Ot(new Ft(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Ks($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(F,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ji.copy(x.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(Ji)),h.material.toneMapped=pe.getTransfer(M.colorSpace)!==_e,(u!==M||f!==M.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=r.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ot(new en(2,2),new xn({name:"BackgroundMaterial",uniforms:Ks($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=pe.getTransfer(M.colorSpace)!==_e,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,d=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function g(_,x){_.getRGB(So,pf(r)),n.buffers.color.setClear(So.r,So.g,So.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),l=x,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,g(o,l)},render:v,addToRenderList:p}}function Ng(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,a=!1;function o(y,D,Y,Z,it){let R=!1;const L=u(Z,Y,D);s!==L&&(s=L,c(s.object)),R=d(y,Z,Y,it),R&&m(y,Z,Y,it),it!==null&&t.update(it,r.ELEMENT_ARRAY_BUFFER),(R||a)&&(a=!1,M(y,D,Y,Z),it!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(it).buffer))}function l(){return r.createVertexArray()}function c(y){return r.bindVertexArray(y)}function h(y){return r.deleteVertexArray(y)}function u(y,D,Y){const Z=Y.wireframe===!0;let it=n[y.id];it===void 0&&(it={},n[y.id]=it);let R=it[D.id];R===void 0&&(R={},it[D.id]=R);let L=R[Z];return L===void 0&&(L=f(l()),R[Z]=L),L}function f(y){const D=[],Y=[],Z=[];for(let it=0;it<e;it++)D[it]=0,Y[it]=0,Z[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:Y,attributeDivisors:Z,object:y,attributes:{},index:null}}function d(y,D,Y,Z){const it=s.attributes,R=D.attributes;let L=0;const N=Y.getAttributes();for(const G in N)if(N[G].location>=0){const at=it[G];let et=R[G];if(et===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(et=y.instanceColor)),at===void 0||at.attribute!==et||et&&at.data!==et.data)return!0;L++}return s.attributesNum!==L||s.index!==Z}function m(y,D,Y,Z){const it={},R=D.attributes;let L=0;const N=Y.getAttributes();for(const G in N)if(N[G].location>=0){let at=R[G];at===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(at=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(at=y.instanceColor));const et={};et.attribute=at,at&&at.data&&(et.data=at.data),it[G]=et,L++}s.attributes=it,s.attributesNum=L,s.index=Z}function v(){const y=s.newAttributes;for(let D=0,Y=y.length;D<Y;D++)y[D]=0}function p(y){g(y,0)}function g(y,D){const Y=s.newAttributes,Z=s.enabledAttributes,it=s.attributeDivisors;Y[y]=1,Z[y]===0&&(r.enableVertexAttribArray(y),Z[y]=1),it[y]!==D&&(r.vertexAttribDivisor(y,D),it[y]=D)}function _(){const y=s.newAttributes,D=s.enabledAttributes;for(let Y=0,Z=D.length;Y<Z;Y++)D[Y]!==y[Y]&&(r.disableVertexAttribArray(Y),D[Y]=0)}function x(y,D,Y,Z,it,R,L){L===!0?r.vertexAttribIPointer(y,D,Y,it,R):r.vertexAttribPointer(y,D,Y,Z,it,R)}function M(y,D,Y,Z){v();const it=Z.attributes,R=Y.getAttributes(),L=D.defaultAttributeValues;for(const N in R){const G=R[N];if(G.location>=0){let J=it[N];if(J===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),J!==void 0){const at=J.normalized,et=J.itemSize,ut=t.get(J);if(ut===void 0)continue;const gt=ut.buffer,w=ut.type,A=ut.bytesPerElement,B=w===r.INT||w===r.UNSIGNED_INT||J.gpuType===uc;if(J.isInterleavedBufferAttribute){const V=J.data,k=V.stride,O=J.offset;if(V.isInstancedInterleavedBuffer){for(let W=0;W<G.locationSize;W++)g(G.location+W,V.meshPerAttribute);y.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let W=0;W<G.locationSize;W++)p(G.location+W);r.bindBuffer(r.ARRAY_BUFFER,gt);for(let W=0;W<G.locationSize;W++)x(G.location+W,et/G.locationSize,w,at,k*A,(O+et/G.locationSize*W)*A,B)}else{if(J.isInstancedBufferAttribute){for(let V=0;V<G.locationSize;V++)g(G.location+V,J.meshPerAttribute);y.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let V=0;V<G.locationSize;V++)p(G.location+V);r.bindBuffer(r.ARRAY_BUFFER,gt);for(let V=0;V<G.locationSize;V++)x(G.location+V,et/G.locationSize,w,at,et*A,et/G.locationSize*V*A,B)}}else if(L!==void 0){const at=L[N];if(at!==void 0)switch(at.length){case 2:r.vertexAttrib2fv(G.location,at);break;case 3:r.vertexAttrib3fv(G.location,at);break;case 4:r.vertexAttrib4fv(G.location,at);break;default:r.vertexAttrib1fv(G.location,at)}}}}_()}function F(){H();for(const y in n){const D=n[y];for(const Y in D){const Z=D[Y];for(const it in Z)h(Z[it].object),delete Z[it];delete D[Y]}delete n[y]}}function C(y){if(n[y.id]===void 0)return;const D=n[y.id];for(const Y in D){const Z=D[Y];for(const it in Z)h(Z[it].object),delete Z[it];delete D[Y]}delete n[y.id]}function I(y){for(const D in n){const Y=n[D];if(Y[y.id]===void 0)continue;const Z=Y[y.id];for(const it in Z)h(Z[it].object),delete Z[it];delete Y[y.id]}}function H(){S(),a=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:H,resetDefaultState:S,dispose:F,releaseStatesOfGeometry:C,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function Fg(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v];for(let v=0;v<f.length;v++)e.update(m,n,f[v])}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Og(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(C){return!(C!==Tn&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const I=C===er&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==gi&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Yn&&!I)}function l(C){if(C==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_TEXTURE_SIZE),v=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),g=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=d>0,F=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,maxTextures:f,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:M,maxSamples:F}}function kg(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new Li,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,g=r.get(u);if(!i||m===null||m.length===0||s&&!p)s?h(null):c();else{const _=s?0:n,x=_*4;let M=g.clippingState||null;l.value=M,M=h(m,f,x,d);for(let F=0;F!==x;++F)M[F]=e[F];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=l.value,m!==!0||p===null){const g=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let x=0,M=d;x!==v;++x,M+=4)a.copy(u[x]).applyMatrix4(_,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function Bg(r){let t=new WeakMap;function e(a,o){return o===qo?a.mapping=Ys:o===Sl&&(a.mapping=qs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===qo||o===Sl)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new $p(l.height);return c.fromEquirectangularTexture(r,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class Tc extends mf{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Bs=4,Ch=[.125,.215,.35,.446,.526,.582],rs=20,qa=new Tc,Ph=new Tt;let ja=null,Za=0,$a=0,Ka=!1;const is=(1+Math.sqrt(5))/2,Cs=1/is,Ih=[new T(-is,Cs,0),new T(is,Cs,0),new T(-Cs,0,is),new T(Cs,0,is),new T(0,is,-Cs),new T(0,is,Cs),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)];class Kl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){ja=this._renderer.getRenderTarget(),Za=this._renderer.getActiveCubeFace(),$a=this._renderer.getActiveMipmapLevel(),Ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ja,Za,$a),this._renderer.xr.enabled=Ka,t.scissorTest=!1,wo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ys||t.mapping===qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ja=this._renderer.getRenderTarget(),Za=this._renderer.getActiveCubeFace(),$a=this._renderer.getActiveMipmapLevel(),Ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:er,format:Tn,colorSpace:Gi,depthBuffer:!1},i=Lh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lh(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zg(s)),this._blurMaterial=Hg(s,t,e)}return i}_compileMaterial(t){const e=new Ot(this._lodPlanes[0],t);this._renderer.compile(e,qa)}_sceneToCubeUV(t,e,n,i){const o=new ln(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Ph),h.toneMapping=Bi,h.autoClear=!1;const d=new En({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),m=new Ot(new Ft,d);let v=!1;const p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,v=!0):(d.color.copy(Ph),v=!0);for(let g=0;g<6;g++){const _=g%3;_===0?(o.up.set(0,l[g],0),o.lookAt(c[g],0,0)):_===1?(o.up.set(0,0,l[g]),o.lookAt(0,c[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,c[g]));const x=this._cubeSize;wo(i,_*x,g>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ys||t.mapping===qs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dh());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new Ot(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;wo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,qa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ih[(i-s-1)%Ih.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ot(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*rs-1),v=s/m,p=isFinite(s)?1+Math.floor(h*v):rs;p>rs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${rs}`);const g=[];let _=0;for(let I=0;I<rs;++I){const H=I/v,S=Math.exp(-H*H/2);g.push(S),I===0?_+=S:I<p&&(_+=2*S)}for(let I=0;I<g.length;I++)g[I]=g[I]/_;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=g,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=m,f.mipInt.value=x-n;const M=this._sizeLods[i],F=3*M*(i>x-Bs?i-x+Bs:0),C=4*(this._cubeSize-M);wo(e,F,C,3*M,2*M),l.setRenderTarget(e),l.render(u,qa)}}function zg(r){const t=[],e=[],n=[];let i=r;const s=r-Bs+1+Ch.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>r-Bs?l=Ch[a-r+Bs-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,v=3,p=2,g=1,_=new Float32Array(v*m*d),x=new Float32Array(p*m*d),M=new Float32Array(g*m*d);for(let C=0;C<d;C++){const I=C%3*2/3-1,H=C>2?0:-1,S=[I,H,0,I+2/3,H,0,I+2/3,H+1,0,I,H,0,I+2/3,H+1,0,I,H+1,0];_.set(S,v*m*C),x.set(f,p*m*C);const y=[C,C,C,C,C,C];M.set(y,g*m*C)}const F=new ge;F.setAttribute("position",new sn(_,v)),F.setAttribute("uv",new sn(x,p)),F.setAttribute("faceIndex",new sn(M,g)),t.push(F),i>Bs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Lh(r,t,e){const n=new Hi(r,t,e);return n.texture.mapping=pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wo(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Hg(r,t,e){const n=new Float32Array(rs),i=new T(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Dh(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Uh(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Ec(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Vg(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===qo||l===Sl,h=l===Ys||l===qs;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Kl(r)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Kl(r)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Gg(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&cf("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Wg(r,t,e,n){const i={},s=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);for(const m in f.morphAttributes){const v=f.morphAttributes[m];for(let p=0,g=v.length;p<g;p++)t.remove(v[p])}f.removeEventListener("dispose",a),delete i[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const m in f)t.update(f[m],r.ARRAY_BUFFER);const d=u.morphAttributes;for(const m in d){const v=d[m];for(let p=0,g=v.length;p<g;p++)t.update(v[p],r.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,m=u.attributes.position;let v=0;if(d!==null){const _=d.array;v=d.version;for(let x=0,M=_.length;x<M;x+=3){const F=_[x+0],C=_[x+1],I=_[x+2];f.push(F,C,C,I,I,F)}}else if(m!==void 0){const _=m.array;v=m.version;for(let x=0,M=_.length/3-1;x<M;x+=3){const F=x+0,C=x+1,I=x+2;f.push(F,C,C,I,I,F)}}else return;const p=new(lf(f)?df:wc)(f,1);p.version=v;const g=s.get(u);g&&t.remove(g),s.set(u,p)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Xg(r,t,e){let n;function i(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*a),e.update(d,n,1)}function c(f,d,m){m!==0&&(r.drawElementsInstanced(n,d,s,f*a,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let p=0;for(let g=0;g<m;g++)p+=d[g];e.update(p,n,1)}function u(f,d,m,v){if(m===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<f.length;g++)c(f[g]/a,d[g],v[g]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,m);let g=0;for(let _=0;_<m;_++)g+=d[_];for(let _=0;_<v.length;_++)e.update(g,n,v[_])}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Yg(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function qg(r,t,e){const n=new WeakMap,i=new se;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let y=function(){H.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let M=0;m===!0&&(M=1),v===!0&&(M=2),p===!0&&(M=3);let F=o.attributes.position.count*M,C=1;F>t.maxTextureSize&&(C=Math.ceil(F/t.maxTextureSize),F=t.maxTextureSize);const I=new Float32Array(F*C*4*u),H=new uf(I,F,C,u);H.type=Yn,H.needsUpdate=!0;const S=M*4;for(let D=0;D<u;D++){const Y=g[D],Z=_[D],it=x[D],R=F*C*4*D;for(let L=0;L<Y.count;L++){const N=L*S;m===!0&&(i.fromBufferAttribute(Y,L),I[R+N+0]=i.x,I[R+N+1]=i.y,I[R+N+2]=i.z,I[R+N+3]=0),v===!0&&(i.fromBufferAttribute(Z,L),I[R+N+4]=i.x,I[R+N+5]=i.y,I[R+N+6]=i.z,I[R+N+7]=0),p===!0&&(i.fromBufferAttribute(it,L),I[R+N+8]=i.x,I[R+N+9]=i.y,I[R+N+10]=i.z,I[R+N+11]=it.itemSize===4?i.w:1)}}f={count:u,texture:H,size:new mt(F,C)},n.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let m=0;for(let p=0;p<c.length;p++)m+=c[p];const v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function jg(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}class xf extends $e{constructor(t,e,n,i,s,a,o,l,c,h=Ws){if(h!==Ws&&h!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ws&&(n=os),n===void 0&&h===Zs&&(n=js),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:cn,this.minFilter=l!==void 0?l:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const _f=new $e,Nh=new xf(1,1),yf=new uf,Mf=new Np,Sf=new gf,Fh=[],Oh=[],kh=new Float32Array(16),Bh=new Float32Array(9),zh=new Float32Array(4);function nr(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=Fh[i];if(s===void 0&&(s=new Float32Array(i),Fh[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function He(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Ve(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function xa(r,t){let e=Oh[t];e===void 0&&(e=new Int32Array(t),Oh[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Zg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function $g(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;r.uniform2fv(this.addr,t),Ve(e,t)}}function Kg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;r.uniform3fv(this.addr,t),Ve(e,t)}}function Jg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;r.uniform4fv(this.addr,t),Ve(e,t)}}function Qg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;zh.set(n),r.uniformMatrix2fv(this.addr,!1,zh),Ve(e,n)}}function tv(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;Bh.set(n),r.uniformMatrix3fv(this.addr,!1,Bh),Ve(e,n)}}function ev(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;kh.set(n),r.uniformMatrix4fv(this.addr,!1,kh),Ve(e,n)}}function nv(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function iv(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;r.uniform2iv(this.addr,t),Ve(e,t)}}function sv(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;r.uniform3iv(this.addr,t),Ve(e,t)}}function rv(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;r.uniform4iv(this.addr,t),Ve(e,t)}}function ov(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function av(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;r.uniform2uiv(this.addr,t),Ve(e,t)}}function lv(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;r.uniform3uiv(this.addr,t),Ve(e,t)}}function cv(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;r.uniform4uiv(this.addr,t),Ve(e,t)}}function hv(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Nh.compareFunction=af,s=Nh):s=_f,e.setTexture2D(t||s,i)}function uv(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Mf,i)}function fv(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Sf,i)}function dv(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||yf,i)}function pv(r){switch(r){case 5126:return Zg;case 35664:return $g;case 35665:return Kg;case 35666:return Jg;case 35674:return Qg;case 35675:return tv;case 35676:return ev;case 5124:case 35670:return nv;case 35667:case 35671:return iv;case 35668:case 35672:return sv;case 35669:case 35673:return rv;case 5125:return ov;case 36294:return av;case 36295:return lv;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return dv}}function mv(r,t){r.uniform1fv(this.addr,t)}function gv(r,t){const e=nr(t,this.size,2);r.uniform2fv(this.addr,e)}function vv(r,t){const e=nr(t,this.size,3);r.uniform3fv(this.addr,e)}function xv(r,t){const e=nr(t,this.size,4);r.uniform4fv(this.addr,e)}function _v(r,t){const e=nr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function yv(r,t){const e=nr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Mv(r,t){const e=nr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Sv(r,t){r.uniform1iv(this.addr,t)}function wv(r,t){r.uniform2iv(this.addr,t)}function bv(r,t){r.uniform3iv(this.addr,t)}function Tv(r,t){r.uniform4iv(this.addr,t)}function Ev(r,t){r.uniform1uiv(this.addr,t)}function Av(r,t){r.uniform2uiv(this.addr,t)}function Rv(r,t){r.uniform3uiv(this.addr,t)}function Cv(r,t){r.uniform4uiv(this.addr,t)}function Pv(r,t,e){const n=this.cache,i=t.length,s=xa(e,i);He(n,s)||(r.uniform1iv(this.addr,s),Ve(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||_f,s[a])}function Iv(r,t,e){const n=this.cache,i=t.length,s=xa(e,i);He(n,s)||(r.uniform1iv(this.addr,s),Ve(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Mf,s[a])}function Lv(r,t,e){const n=this.cache,i=t.length,s=xa(e,i);He(n,s)||(r.uniform1iv(this.addr,s),Ve(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Sf,s[a])}function Dv(r,t,e){const n=this.cache,i=t.length,s=xa(e,i);He(n,s)||(r.uniform1iv(this.addr,s),Ve(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||yf,s[a])}function Uv(r){switch(r){case 5126:return mv;case 35664:return gv;case 35665:return vv;case 35666:return xv;case 35674:return _v;case 35675:return yv;case 35676:return Mv;case 5124:case 35670:return Sv;case 35667:case 35671:return wv;case 35668:case 35672:return bv;case 35669:case 35673:return Tv;case 5125:return Ev;case 36294:return Av;case 36295:return Rv;case 36296:return Cv;case 35678:case 36198:case 36298:case 36306:case 35682:return Pv;case 35679:case 36299:case 36307:return Iv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Dv}}class Nv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=pv(e.type)}}class Fv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Uv(e.type)}}class Ov{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const Ja=/(\w+)(\])?(\[|\.)?/g;function Hh(r,t){r.seq.push(t),r.map[t.id]=t}function kv(r,t,e){const n=r.name,i=n.length;for(Ja.lastIndex=0;;){const s=Ja.exec(n),a=Ja.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Hh(e,c===void 0?new Nv(o,r,t):new Fv(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new Ov(o),Hh(e,u)),e=u}}}class Xo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);kv(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Vh(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const Bv=37297;let zv=0;function Hv(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Vv(r){const t=pe.getPrimaries(pe.workingColorSpace),e=pe.getPrimaries(r);let n;switch(t===e?n="":t===Jo&&e===Ko?n="LinearDisplayP3ToLinearSRGB":t===Ko&&e===Jo&&(n="LinearSRGBToLinearDisplayP3"),r){case Gi:case ga:return[n,"LinearTransferOETF"];case ye:case yc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",r),[n,"LinearTransferOETF"]}}function Gh(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Hv(r.getShaderSource(t),a)}else return i}function Gv(r,t){const e=Vv(t);return`vec4 ${r}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Wv(r,t){let e;switch(t){case Yd:e="Linear";break;case qd:e="Reinhard";break;case jd:e="OptimizedCineon";break;case Zu:e="ACESFilmic";break;case $d:e="AgX";break;case Kd:e="Neutral";break;case Zd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Xv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function Yv(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qv(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Mr(r){return r!==""}function Wh(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xh(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const jv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(r){return r.replace(jv,$v)}const Zv=new Map;function $v(r,t){let e=Jt[t];if(e===void 0){const n=Zv.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Jl(e)}const Kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yh(r){return r.replace(Kv,Jv)}function Jv(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function qh(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Qv(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===hc?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===xd?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===hi&&(t="SHADOWMAP_TYPE_VSM"),t}function t1(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ys:case qs:t="ENVMAP_TYPE_CUBE";break;case pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function e1(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case qs:t="ENVMAP_MODE_REFRACTION";break}return t}function n1(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case da:t="ENVMAP_BLENDING_MULTIPLY";break;case Wd:t="ENVMAP_BLENDING_MIX";break;case Xd:t="ENVMAP_BLENDING_ADD";break}return t}function i1(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function s1(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Qv(e),c=t1(e),h=e1(e),u=n1(e),f=i1(e),d=Xv(e),m=Yv(s),v=i.createProgram();let p,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Mr).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Mr).join(`
`),g.length>0&&(g+=`
`)):(p=[qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),g=[qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Bi?Wv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Gv("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Mr).join(`
`)),a=Jl(a),a=Wh(a,e),a=Xh(a,e),o=Jl(o),o=Wh(o,e),o=Xh(o,e),a=Yh(a),o=Yh(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=_+p+a,M=_+g+o,F=Vh(i,i.VERTEX_SHADER,x),C=Vh(i,i.FRAGMENT_SHADER,M);i.attachShader(v,F),i.attachShader(v,C),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function I(D){if(r.debug.checkShaderErrors){const Y=i.getProgramInfoLog(v).trim(),Z=i.getShaderInfoLog(F).trim(),it=i.getShaderInfoLog(C).trim();let R=!0,L=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(R=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,F,C);else{const N=Gh(i,F,"vertex"),G=Gh(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Y+`
`+N+`
`+G)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(Z===""||it==="")&&(L=!1);L&&(D.diagnostics={runnable:R,programLog:Y,vertexShader:{log:Z,prefix:p},fragmentShader:{log:it,prefix:g}})}i.deleteShader(F),i.deleteShader(C),H=new Xo(i,v),S=qv(i,v)}let H;this.getUniforms=function(){return H===void 0&&I(this),H};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(v,Bv)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=F,this.fragmentShader=C,this}let r1=0;class o1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new a1(t),e.set(t,n)),n}}class a1{constructor(t){this.id=r1++,this.code=t,this.usedTimes=0}}function l1(r,t,e,n,i,s,a){const o=new Sc,l=new o1,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,y,D,Y,Z){const it=Y.fog,R=Z.geometry,L=S.isMeshStandardMaterial?Y.environment:null,N=(S.isMeshStandardMaterial?e:t).get(S.envMap||L),G=N&&N.mapping===pa?N.image.height:null,J=m[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const at=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,et=at!==void 0?at.length:0;let ut=0;R.morphAttributes.position!==void 0&&(ut=1),R.morphAttributes.normal!==void 0&&(ut=2),R.morphAttributes.color!==void 0&&(ut=3);let gt,w,A,B;if(J){const ce=$n[J];gt=ce.vertexShader,w=ce.fragmentShader}else gt=S.vertexShader,w=S.fragmentShader,l.update(S),A=l.getVertexShaderID(S),B=l.getFragmentShaderID(S);const V=r.getRenderTarget(),k=Z.isInstancedMesh===!0,O=Z.isBatchedMesh===!0,W=!!S.map,K=!!S.matcap,b=!!N,q=!!S.aoMap,tt=!!S.lightMap,lt=!!S.bumpMap,ot=!!S.normalMap,Mt=!!S.displacementMap,xt=!!S.emissiveMap,Rt=!!S.metalnessMap,z=!!S.roughnessMap,E=S.anisotropy>0,st=S.clearcoat>0,pt=S.dispersion>0,dt=S.iridescence>0,ft=S.sheen>0,kt=S.transmission>0,bt=E&&!!S.anisotropyMap,Ct=st&&!!S.clearcoatMap,jt=st&&!!S.clearcoatNormalMap,vt=st&&!!S.clearcoatRoughnessMap,At=dt&&!!S.iridescenceMap,re=dt&&!!S.iridescenceThicknessMap,Xt=ft&&!!S.sheenColorMap,Lt=ft&&!!S.sheenRoughnessMap,qt=!!S.specularMap,ne=!!S.specularColorMap,Se=!!S.specularIntensityMap,X=kt&&!!S.transmissionMap,_t=kt&&!!S.thicknessMap,ct=!!S.gradientMap,ht=!!S.alphaMap,St=S.alphaTest>0,Vt=!!S.alphaHash,oe=!!S.extensions;let De=Bi;S.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(De=r.toneMapping);const Ke={shaderID:J,shaderType:S.type,shaderName:S.name,vertexShader:gt,fragmentShader:w,defines:S.defines,customVertexShaderID:A,customFragmentShaderID:B,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:O,batchingColor:O&&Z._colorsTexture!==null,instancing:k,instancingColor:k&&Z.instanceColor!==null,instancingMorph:k&&Z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:V===null?r.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Gi,alphaToCoverage:!!S.alphaToCoverage,map:W,matcap:K,envMap:b,envMapMode:b&&N.mapping,envMapCubeUVHeight:G,aoMap:q,lightMap:tt,bumpMap:lt,normalMap:ot,displacementMap:f&&Mt,emissiveMap:xt,normalMapObjectSpace:ot&&S.normalMapType===sp,normalMapTangentSpace:ot&&S.normalMapType===ma,metalnessMap:Rt,roughnessMap:z,anisotropy:E,anisotropyMap:bt,clearcoat:st,clearcoatMap:Ct,clearcoatNormalMap:jt,clearcoatRoughnessMap:vt,dispersion:pt,iridescence:dt,iridescenceMap:At,iridescenceThicknessMap:re,sheen:ft,sheenColorMap:Xt,sheenRoughnessMap:Lt,specularMap:qt,specularColorMap:ne,specularIntensityMap:Se,transmission:kt,transmissionMap:X,thicknessMap:_t,gradientMap:ct,opaque:S.transparent===!1&&S.blending===Gs&&S.alphaToCoverage===!1,alphaMap:ht,alphaTest:St,alphaHash:Vt,combine:S.combine,mapUv:W&&v(S.map.channel),aoMapUv:q&&v(S.aoMap.channel),lightMapUv:tt&&v(S.lightMap.channel),bumpMapUv:lt&&v(S.bumpMap.channel),normalMapUv:ot&&v(S.normalMap.channel),displacementMapUv:Mt&&v(S.displacementMap.channel),emissiveMapUv:xt&&v(S.emissiveMap.channel),metalnessMapUv:Rt&&v(S.metalnessMap.channel),roughnessMapUv:z&&v(S.roughnessMap.channel),anisotropyMapUv:bt&&v(S.anisotropyMap.channel),clearcoatMapUv:Ct&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:jt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:re&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&v(S.sheenRoughnessMap.channel),specularMapUv:qt&&v(S.specularMap.channel),specularColorMapUv:ne&&v(S.specularColorMap.channel),specularIntensityMapUv:Se&&v(S.specularIntensityMap.channel),transmissionMapUv:X&&v(S.transmissionMap.channel),thicknessMapUv:_t&&v(S.thicknessMap.channel),alphaMapUv:ht&&v(S.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(ot||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!R.attributes.uv&&(W||ht),fog:!!it,useFog:S.fog===!0,fogExp2:!!it&&it.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:Z.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:ut,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:De,decodeVideoTexture:W&&S.map.isVideoTexture===!0&&pe.getTransfer(S.map.colorSpace)===_e,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ve,flipSided:S.side===un,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:oe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&S.extensions.multiDraw===!0||O)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ke.vertexUv1s=c.has(1),Ke.vertexUv2s=c.has(2),Ke.vertexUv3s=c.has(3),c.clear(),Ke}function g(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)y.push(D),y.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(_(y,S),x(y,S),y.push(r.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function _(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function x(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.skinning&&o.enable(4),y.morphTargets&&o.enable(5),y.morphNormals&&o.enable(6),y.morphColors&&o.enable(7),y.premultipliedAlpha&&o.enable(8),y.shadowMapEnabled&&o.enable(9),y.doubleSided&&o.enable(10),y.flipSided&&o.enable(11),y.useDepthPacking&&o.enable(12),y.dithering&&o.enable(13),y.transmission&&o.enable(14),y.sheen&&o.enable(15),y.opaque&&o.enable(16),y.pointsUvs&&o.enable(17),y.decodeVideoTexture&&o.enable(18),y.alphaToCoverage&&o.enable(19),S.push(o.mask)}function M(S){const y=m[S.type];let D;if(y){const Y=$n[y];D=as.clone(Y.uniforms)}else D=S.uniforms;return D}function F(S,y){let D;for(let Y=0,Z=h.length;Y<Z;Y++){const it=h[Y];if(it.cacheKey===y){D=it,++D.usedTimes;break}}return D===void 0&&(D=new s1(r,y,S,s),h.push(D)),D}function C(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function I(S){l.remove(S)}function H(){l.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:M,acquireProgram:F,releaseProgram:C,releaseShaderCache:I,programs:h,dispose:H}}function c1(){let r=new WeakMap;function t(s){let a=r.get(s);return a===void 0&&(a={},r.set(s,a)),a}function e(s){r.delete(s)}function n(s,a,o){r.get(s)[a]=o}function i(){r=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function h1(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function jh(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Zh(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,m,v,p){let g=r[t];return g===void 0?(g={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:v,group:p},r[t]=g):(g.id=u.id,g.object=u,g.geometry=f,g.material=d,g.groupOrder=m,g.renderOrder=u.renderOrder,g.z=v,g.group=p),t++,g}function o(u,f,d,m,v,p){const g=a(u,f,d,m,v,p);d.transmission>0?n.push(g):d.transparent===!0?i.push(g):e.push(g)}function l(u,f,d,m,v,p){const g=a(u,f,d,m,v,p);d.transmission>0?n.unshift(g):d.transparent===!0?i.unshift(g):e.unshift(g)}function c(u,f){e.length>1&&e.sort(u||h1),n.length>1&&n.sort(f||jh),i.length>1&&i.sort(f||jh)}function h(){for(let u=t,f=r.length;u<f;u++){const d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function u1(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new Zh,r.set(n,[a])):i>=s.length?(a=new Zh,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function f1(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new Tt};break;case"SpotLight":e={position:new T,direction:new T,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new T,halfWidth:new T,halfHeight:new T};break}return r[t.id]=e,e}}}function d1(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let p1=0;function m1(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function g1(r){const t=new f1,e=d1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new T);const i=new T,s=new It,a=new It;function o(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,m=0,v=0,p=0,g=0,_=0,x=0,M=0,F=0,C=0,I=0;c.sort(m1);for(let S=0,y=c.length;S<y;S++){const D=c[S],Y=D.color,Z=D.intensity,it=D.distance,R=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=Y.r*Z,u+=Y.g*Z,f+=Y.b*Z;else if(D.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(D.sh.coefficients[L],Z);I++}else if(D.isDirectionalLight){const L=t.get(D);if(L.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const N=D.shadow,G=e.get(D);G.shadowIntensity=N.intensity,G.shadowBias=N.bias,G.shadowNormalBias=N.normalBias,G.shadowRadius=N.radius,G.shadowMapSize=N.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=R,n.directionalShadowMatrix[d]=D.shadow.matrix,_++}n.directional[d]=L,d++}else if(D.isSpotLight){const L=t.get(D);L.position.setFromMatrixPosition(D.matrixWorld),L.color.copy(Y).multiplyScalar(Z),L.distance=it,L.coneCos=Math.cos(D.angle),L.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),L.decay=D.decay,n.spot[v]=L;const N=D.shadow;if(D.map&&(n.spotLightMap[F]=D.map,F++,N.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[v]=N.matrix,D.castShadow){const G=e.get(D);G.shadowIntensity=N.intensity,G.shadowBias=N.bias,G.shadowNormalBias=N.normalBias,G.shadowRadius=N.radius,G.shadowMapSize=N.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=R,M++}v++}else if(D.isRectAreaLight){const L=t.get(D);L.color.copy(Y).multiplyScalar(Z),L.halfWidth.set(D.width*.5,0,0),L.halfHeight.set(0,D.height*.5,0),n.rectArea[p]=L,p++}else if(D.isPointLight){const L=t.get(D);if(L.color.copy(D.color).multiplyScalar(D.intensity),L.distance=D.distance,L.decay=D.decay,D.castShadow){const N=D.shadow,G=e.get(D);G.shadowIntensity=N.intensity,G.shadowBias=N.bias,G.shadowNormalBias=N.normalBias,G.shadowRadius=N.radius,G.shadowMapSize=N.mapSize,G.shadowCameraNear=N.camera.near,G.shadowCameraFar=N.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=R,n.pointShadowMatrix[m]=D.shadow.matrix,x++}n.point[m]=L,m++}else if(D.isHemisphereLight){const L=t.get(D);L.skyColor.copy(D.color).multiplyScalar(Z),L.groundColor.copy(D.groundColor).multiplyScalar(Z),n.hemi[g]=L,g++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const H=n.hash;(H.directionalLength!==d||H.pointLength!==m||H.spotLength!==v||H.rectAreaLength!==p||H.hemiLength!==g||H.numDirectionalShadows!==_||H.numPointShadows!==x||H.numSpotShadows!==M||H.numSpotMaps!==F||H.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=p,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=M+F-C,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=I,H.directionalLength=d,H.pointLength=m,H.spotLength=v,H.rectAreaLength=p,H.hemiLength=g,H.numDirectionalShadows=_,H.numPointShadows=x,H.numSpotShadows=M,H.numSpotMaps=F,H.numLightProbes=I,n.version=p1++)}function l(c,h){let u=0,f=0,d=0,m=0,v=0;const p=h.matrixWorldInverse;for(let g=0,_=c.length;g<_;g++){const x=c[g];if(x.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),u++}else if(x.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),d++}else if(x.isRectAreaLight){const M=n.rectArea[m];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),a.identity(),s.copy(x.matrixWorld),s.premultiply(p),a.extractRotation(s),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){const M=n.hemi[v];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:n}}function $h(r){const t=new g1(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function v1(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new $h(r),t.set(i,[o])):s>=a.length?(o=new $h(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class x1 extends Xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class _1 extends Xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const y1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function S1(r,t,e){let n=new bc;const i=new mt,s=new mt,a=new se,o=new x1({depthPacking:ip}),l=new _1,c={},h=e.maxTextureSize,u={[zi]:un,[un]:zi,[ve]:ve},f=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:y1,fragmentShader:M1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new ge;m.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ot(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hc;let g=this.type;this.render=function(C,I,H){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;const S=r.getRenderTarget(),y=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),Y=r.state;Y.setBlending(ki),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const Z=g!==hi&&this.type===hi,it=g===hi&&this.type!==hi;for(let R=0,L=C.length;R<L;R++){const N=C[R],G=N.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const J=G.getFrameExtents();if(i.multiply(J),s.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/J.x),i.x=s.x*J.x,G.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/J.y),i.y=s.y*J.y,G.mapSize.y=s.y)),G.map===null||Z===!0||it===!0){const et=this.type!==hi?{minFilter:cn,magFilter:cn}:{};G.map!==null&&G.map.dispose(),G.map=new Hi(i.x,i.y,et),G.map.texture.name=N.name+".shadowMap",G.camera.updateProjectionMatrix()}r.setRenderTarget(G.map),r.clear();const at=G.getViewportCount();for(let et=0;et<at;et++){const ut=G.getViewport(et);a.set(s.x*ut.x,s.y*ut.y,s.x*ut.z,s.y*ut.w),Y.viewport(a),G.updateMatrices(N,et),n=G.getFrustum(),M(I,H,G.camera,N,this.type)}G.isPointLightShadow!==!0&&this.type===hi&&_(G,H),G.needsUpdate=!1}g=this.type,p.needsUpdate=!1,r.setRenderTarget(S,y,D)};function _(C,I){const H=t.update(v);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Hi(i.x,i.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,r.setRenderTarget(C.mapPass),r.clear(),r.renderBufferDirect(I,null,H,f,v,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,r.setRenderTarget(C.map),r.clear(),r.renderBufferDirect(I,null,H,d,v,null)}function x(C,I,H,S){let y=null;const D=H.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(D!==void 0)y=D;else if(y=H.isPointLight===!0?l:o,r.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const Y=y.uuid,Z=I.uuid;let it=c[Y];it===void 0&&(it={},c[Y]=it);let R=it[Z];R===void 0&&(R=y.clone(),it[Z]=R,I.addEventListener("dispose",F)),y=R}if(y.visible=I.visible,y.wireframe=I.wireframe,S===hi?y.side=I.shadowSide!==null?I.shadowSide:I.side:y.side=I.shadowSide!==null?I.shadowSide:u[I.side],y.alphaMap=I.alphaMap,y.alphaTest=I.alphaTest,y.map=I.map,y.clipShadows=I.clipShadows,y.clippingPlanes=I.clippingPlanes,y.clipIntersection=I.clipIntersection,y.displacementMap=I.displacementMap,y.displacementScale=I.displacementScale,y.displacementBias=I.displacementBias,y.wireframeLinewidth=I.wireframeLinewidth,y.linewidth=I.linewidth,H.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const Y=r.properties.get(y);Y.light=H}return y}function M(C,I,H,S,y){if(C.visible===!1)return;if(C.layers.test(I.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===hi)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,C.matrixWorld);const Z=t.update(C),it=C.material;if(Array.isArray(it)){const R=Z.groups;for(let L=0,N=R.length;L<N;L++){const G=R[L],J=it[G.materialIndex];if(J&&J.visible){const at=x(C,J,S,y);C.onBeforeShadow(r,C,I,H,Z,at,G),r.renderBufferDirect(H,null,Z,at,C,G),C.onAfterShadow(r,C,I,H,Z,at,G)}}}else if(it.visible){const R=x(C,it,S,y);C.onBeforeShadow(r,C,I,H,Z,R,null),r.renderBufferDirect(H,null,Z,R,C,null),C.onAfterShadow(r,C,I,H,Z,R,null)}}const Y=C.children;for(let Z=0,it=Y.length;Z<it;Z++)M(Y[Z],I,H,S,y)}function F(C){C.target.removeEventListener("dispose",F);for(const H in c){const S=c[H],y=C.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}function w1(r){function t(){let X=!1;const _t=new se;let ct=null;const ht=new se(0,0,0,0);return{setMask:function(St){ct!==St&&!X&&(r.colorMask(St,St,St,St),ct=St)},setLocked:function(St){X=St},setClear:function(St,Vt,oe,De,Ke){Ke===!0&&(St*=De,Vt*=De,oe*=De),_t.set(St,Vt,oe,De),ht.equals(_t)===!1&&(r.clearColor(St,Vt,oe,De),ht.copy(_t))},reset:function(){X=!1,ct=null,ht.set(-1,0,0,0)}}}function e(){let X=!1,_t=null,ct=null,ht=null;return{setTest:function(St){St?B(r.DEPTH_TEST):V(r.DEPTH_TEST)},setMask:function(St){_t!==St&&!X&&(r.depthMask(St),_t=St)},setFunc:function(St){if(ct!==St){switch(St){case Od:r.depthFunc(r.NEVER);break;case kd:r.depthFunc(r.ALWAYS);break;case Bd:r.depthFunc(r.LESS);break;case Yo:r.depthFunc(r.LEQUAL);break;case zd:r.depthFunc(r.EQUAL);break;case Hd:r.depthFunc(r.GEQUAL);break;case Vd:r.depthFunc(r.GREATER);break;case Gd:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ct=St}},setLocked:function(St){X=St},setClear:function(St){ht!==St&&(r.clearDepth(St),ht=St)},reset:function(){X=!1,_t=null,ct=null,ht=null}}}function n(){let X=!1,_t=null,ct=null,ht=null,St=null,Vt=null,oe=null,De=null,Ke=null;return{setTest:function(ce){X||(ce?B(r.STENCIL_TEST):V(r.STENCIL_TEST))},setMask:function(ce){_t!==ce&&!X&&(r.stencilMask(ce),_t=ce)},setFunc:function(ce,ei,Zn){(ct!==ce||ht!==ei||St!==Zn)&&(r.stencilFunc(ce,ei,Zn),ct=ce,ht=ei,St=Zn)},setOp:function(ce,ei,Zn){(Vt!==ce||oe!==ei||De!==Zn)&&(r.stencilOp(ce,ei,Zn),Vt=ce,oe=ei,De=Zn)},setLocked:function(ce){X=ce},setClear:function(ce){Ke!==ce&&(r.clearStencil(ce),Ke=ce)},reset:function(){X=!1,_t=null,ct=null,ht=null,St=null,Vt=null,oe=null,De=null,Ke=null}}}const i=new t,s=new e,a=new n,o=new WeakMap,l=new WeakMap;let c={},h={},u=new WeakMap,f=[],d=null,m=!1,v=null,p=null,g=null,_=null,x=null,M=null,F=null,C=new Tt(0,0,0),I=0,H=!1,S=null,y=null,D=null,Y=null,Z=null;const it=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let R=!1,L=0;const N=r.getParameter(r.VERSION);N.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(N)[1]),R=L>=1):N.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),R=L>=2);let G=null,J={};const at=r.getParameter(r.SCISSOR_BOX),et=r.getParameter(r.VIEWPORT),ut=new se().fromArray(at),gt=new se().fromArray(et);function w(X,_t,ct,ht){const St=new Uint8Array(4),Vt=r.createTexture();r.bindTexture(X,Vt),r.texParameteri(X,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(X,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let oe=0;oe<ct;oe++)X===r.TEXTURE_3D||X===r.TEXTURE_2D_ARRAY?r.texImage3D(_t,0,r.RGBA,1,1,ht,0,r.RGBA,r.UNSIGNED_BYTE,St):r.texImage2D(_t+oe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,St);return Vt}const A={};A[r.TEXTURE_2D]=w(r.TEXTURE_2D,r.TEXTURE_2D,1),A[r.TEXTURE_CUBE_MAP]=w(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),A[r.TEXTURE_2D_ARRAY]=w(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),A[r.TEXTURE_3D]=w(r.TEXTURE_3D,r.TEXTURE_3D,1,1),i.setClear(0,0,0,1),s.setClear(1),a.setClear(0),B(r.DEPTH_TEST),s.setFunc(Yo),lt(!1),ot(eh),B(r.CULL_FACE),q(ki);function B(X){c[X]!==!0&&(r.enable(X),c[X]=!0)}function V(X){c[X]!==!1&&(r.disable(X),c[X]=!1)}function k(X,_t){return h[X]!==_t?(r.bindFramebuffer(X,_t),h[X]=_t,X===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=_t),X===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=_t),!0):!1}function O(X,_t){let ct=f,ht=!1;if(X){ct=u.get(_t),ct===void 0&&(ct=[],u.set(_t,ct));const St=X.textures;if(ct.length!==St.length||ct[0]!==r.COLOR_ATTACHMENT0){for(let Vt=0,oe=St.length;Vt<oe;Vt++)ct[Vt]=r.COLOR_ATTACHMENT0+Vt;ct.length=St.length,ht=!0}}else ct[0]!==r.BACK&&(ct[0]=r.BACK,ht=!0);ht&&r.drawBuffers(ct)}function W(X){return d!==X?(r.useProgram(X),d=X,!0):!1}const K={[ss]:r.FUNC_ADD,[yd]:r.FUNC_SUBTRACT,[Md]:r.FUNC_REVERSE_SUBTRACT};K[Sd]=r.MIN,K[wd]=r.MAX;const b={[bd]:r.ZERO,[Td]:r.ONE,[Ed]:r.SRC_COLOR,[yl]:r.SRC_ALPHA,[Ld]:r.SRC_ALPHA_SATURATE,[Pd]:r.DST_COLOR,[Rd]:r.DST_ALPHA,[Ad]:r.ONE_MINUS_SRC_COLOR,[Ml]:r.ONE_MINUS_SRC_ALPHA,[Id]:r.ONE_MINUS_DST_COLOR,[Cd]:r.ONE_MINUS_DST_ALPHA,[Dd]:r.CONSTANT_COLOR,[Ud]:r.ONE_MINUS_CONSTANT_COLOR,[Nd]:r.CONSTANT_ALPHA,[Fd]:r.ONE_MINUS_CONSTANT_ALPHA};function q(X,_t,ct,ht,St,Vt,oe,De,Ke,ce){if(X===ki){m===!0&&(V(r.BLEND),m=!1);return}if(m===!1&&(B(r.BLEND),m=!0),X!==_d){if(X!==v||ce!==H){if((p!==ss||x!==ss)&&(r.blendEquation(r.FUNC_ADD),p=ss,x=ss),ce)switch(X){case Gs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case nh:r.blendFunc(r.ONE,r.ONE);break;case ih:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case sh:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Gs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case nh:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case ih:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case sh:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}g=null,_=null,M=null,F=null,C.set(0,0,0),I=0,v=X,H=ce}return}St=St||_t,Vt=Vt||ct,oe=oe||ht,(_t!==p||St!==x)&&(r.blendEquationSeparate(K[_t],K[St]),p=_t,x=St),(ct!==g||ht!==_||Vt!==M||oe!==F)&&(r.blendFuncSeparate(b[ct],b[ht],b[Vt],b[oe]),g=ct,_=ht,M=Vt,F=oe),(De.equals(C)===!1||Ke!==I)&&(r.blendColor(De.r,De.g,De.b,Ke),C.copy(De),I=Ke),v=X,H=!1}function tt(X,_t){X.side===ve?V(r.CULL_FACE):B(r.CULL_FACE);let ct=X.side===un;_t&&(ct=!ct),lt(ct),X.blending===Gs&&X.transparent===!1?q(ki):q(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),s.setFunc(X.depthFunc),s.setTest(X.depthTest),s.setMask(X.depthWrite),i.setMask(X.colorWrite);const ht=X.stencilWrite;a.setTest(ht),ht&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),xt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?B(r.SAMPLE_ALPHA_TO_COVERAGE):V(r.SAMPLE_ALPHA_TO_COVERAGE)}function lt(X){S!==X&&(X?r.frontFace(r.CW):r.frontFace(r.CCW),S=X)}function ot(X){X!==gd?(B(r.CULL_FACE),X!==y&&(X===eh?r.cullFace(r.BACK):X===vd?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):V(r.CULL_FACE),y=X}function Mt(X){X!==D&&(R&&r.lineWidth(X),D=X)}function xt(X,_t,ct){X?(B(r.POLYGON_OFFSET_FILL),(Y!==_t||Z!==ct)&&(r.polygonOffset(_t,ct),Y=_t,Z=ct)):V(r.POLYGON_OFFSET_FILL)}function Rt(X){X?B(r.SCISSOR_TEST):V(r.SCISSOR_TEST)}function z(X){X===void 0&&(X=r.TEXTURE0+it-1),G!==X&&(r.activeTexture(X),G=X)}function E(X,_t,ct){ct===void 0&&(G===null?ct=r.TEXTURE0+it-1:ct=G);let ht=J[ct];ht===void 0&&(ht={type:void 0,texture:void 0},J[ct]=ht),(ht.type!==X||ht.texture!==_t)&&(G!==ct&&(r.activeTexture(ct),G=ct),r.bindTexture(X,_t||A[X]),ht.type=X,ht.texture=_t)}function st(){const X=J[G];X!==void 0&&X.type!==void 0&&(r.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function pt(){try{r.compressedTexImage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function dt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ft(){try{r.texSubImage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function kt(){try{r.texSubImage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function bt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ct(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function jt(){try{r.texStorage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function vt(){try{r.texStorage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function At(){try{r.texImage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function re(){try{r.texImage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Xt(X){ut.equals(X)===!1&&(r.scissor(X.x,X.y,X.z,X.w),ut.copy(X))}function Lt(X){gt.equals(X)===!1&&(r.viewport(X.x,X.y,X.z,X.w),gt.copy(X))}function qt(X,_t){let ct=l.get(_t);ct===void 0&&(ct=new WeakMap,l.set(_t,ct));let ht=ct.get(X);ht===void 0&&(ht=r.getUniformBlockIndex(_t,X.name),ct.set(X,ht))}function ne(X,_t){const ht=l.get(_t).get(X);o.get(_t)!==ht&&(r.uniformBlockBinding(_t,ht,X.__bindingPointIndex),o.set(_t,ht))}function Se(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},G=null,J={},h={},u=new WeakMap,f=[],d=null,m=!1,v=null,p=null,g=null,_=null,x=null,M=null,F=null,C=new Tt(0,0,0),I=0,H=!1,S=null,y=null,D=null,Y=null,Z=null,ut.set(0,0,r.canvas.width,r.canvas.height),gt.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),a.reset()}return{buffers:{color:i,depth:s,stencil:a},enable:B,disable:V,bindFramebuffer:k,drawBuffers:O,useProgram:W,setBlending:q,setMaterial:tt,setFlipSided:lt,setCullFace:ot,setLineWidth:Mt,setPolygonOffset:xt,setScissorTest:Rt,activeTexture:z,bindTexture:E,unbindTexture:st,compressedTexImage2D:pt,compressedTexImage3D:dt,texImage2D:At,texImage3D:re,updateUBOMapping:qt,uniformBlockBinding:ne,texStorage2D:jt,texStorage3D:vt,texSubImage2D:ft,texSubImage3D:kt,compressedTexSubImage2D:bt,compressedTexSubImage3D:Ct,scissor:Xt,viewport:Lt,reset:Se}}function Kh(r,t,e,n){const i=b1(n);switch(e){case tf:return r*t;case nf:return r*t;case sf:return r*t*2;case pc:return r*t/i.components*i.byteLength;case mc:return r*t/i.components*i.byteLength;case rf:return r*t*2/i.components*i.byteLength;case gc:return r*t*2/i.components*i.byteLength;case ef:return r*t*3/i.components*i.byteLength;case Tn:return r*t*4/i.components*i.byteLength;case vc:return r*t*4/i.components*i.byteLength;case zo:case Ho:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Vo:case Go:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Tl:case Al:return Math.max(r,16)*Math.max(t,8)/4;case bl:case El:return Math.max(r,8)*Math.max(t,8)/2;case Rl:case Cl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Pl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case kl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case zl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Wo:case Xl:case Yl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case of:case ql:return Math.ceil(r/4)*Math.ceil(t/4)*8;case jl:case Zl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function b1(r){switch(r){case gi:case Ku:return{byteLength:1,components:1};case Ir:case Ju:case er:return{byteLength:2,components:1};case fc:case dc:return{byteLength:2,components:4};case os:case uc:case Yn:return{byteLength:4,components:1};case Qu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function T1(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(z,E){return d?new OffscreenCanvas(z,E):Lr("canvas")}function v(z,E,st){let pt=1;const dt=Rt(z);if((dt.width>st||dt.height>st)&&(pt=st/Math.max(dt.width,dt.height)),pt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const ft=Math.floor(pt*dt.width),kt=Math.floor(pt*dt.height);u===void 0&&(u=m(ft,kt));const bt=E?m(ft,kt):u;return bt.width=ft,bt.height=kt,bt.getContext("2d").drawImage(z,0,0,ft,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+ft+"x"+kt+")."),bt}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),z;return z}function p(z){return z.generateMipmaps&&z.minFilter!==cn&&z.minFilter!==Un}function g(z){r.generateMipmap(z)}function _(z,E,st,pt,dt=!1){if(z!==null){if(r[z]!==void 0)return r[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let ft=E;if(E===r.RED&&(st===r.FLOAT&&(ft=r.R32F),st===r.HALF_FLOAT&&(ft=r.R16F),st===r.UNSIGNED_BYTE&&(ft=r.R8)),E===r.RED_INTEGER&&(st===r.UNSIGNED_BYTE&&(ft=r.R8UI),st===r.UNSIGNED_SHORT&&(ft=r.R16UI),st===r.UNSIGNED_INT&&(ft=r.R32UI),st===r.BYTE&&(ft=r.R8I),st===r.SHORT&&(ft=r.R16I),st===r.INT&&(ft=r.R32I)),E===r.RG&&(st===r.FLOAT&&(ft=r.RG32F),st===r.HALF_FLOAT&&(ft=r.RG16F),st===r.UNSIGNED_BYTE&&(ft=r.RG8)),E===r.RG_INTEGER&&(st===r.UNSIGNED_BYTE&&(ft=r.RG8UI),st===r.UNSIGNED_SHORT&&(ft=r.RG16UI),st===r.UNSIGNED_INT&&(ft=r.RG32UI),st===r.BYTE&&(ft=r.RG8I),st===r.SHORT&&(ft=r.RG16I),st===r.INT&&(ft=r.RG32I)),E===r.RGB&&st===r.UNSIGNED_INT_5_9_9_9_REV&&(ft=r.RGB9_E5),E===r.RGBA){const kt=dt?$o:pe.getTransfer(pt);st===r.FLOAT&&(ft=r.RGBA32F),st===r.HALF_FLOAT&&(ft=r.RGBA16F),st===r.UNSIGNED_BYTE&&(ft=kt===_e?r.SRGB8_ALPHA8:r.RGBA8),st===r.UNSIGNED_SHORT_4_4_4_4&&(ft=r.RGBA4),st===r.UNSIGNED_SHORT_5_5_5_1&&(ft=r.RGB5_A1)}return(ft===r.R16F||ft===r.R32F||ft===r.RG16F||ft===r.RG32F||ft===r.RGBA16F||ft===r.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function x(z,E){let st;return z?E===null||E===os||E===js?st=r.DEPTH24_STENCIL8:E===Yn?st=r.DEPTH32F_STENCIL8:E===Ir&&(st=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===os||E===js?st=r.DEPTH_COMPONENT24:E===Yn?st=r.DEPTH_COMPONENT32F:E===Ir&&(st=r.DEPTH_COMPONENT16),st}function M(z,E){return p(z)===!0||z.isFramebufferTexture&&z.minFilter!==cn&&z.minFilter!==Un?Math.log2(Math.max(E.width,E.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?E.mipmaps.length:1}function F(z){const E=z.target;E.removeEventListener("dispose",F),I(E),E.isVideoTexture&&h.delete(E)}function C(z){const E=z.target;E.removeEventListener("dispose",C),S(E)}function I(z){const E=n.get(z);if(E.__webglInit===void 0)return;const st=z.source,pt=f.get(st);if(pt){const dt=pt[E.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&H(z),Object.keys(pt).length===0&&f.delete(st)}n.remove(z)}function H(z){const E=n.get(z);r.deleteTexture(E.__webglTexture);const st=z.source,pt=f.get(st);delete pt[E.__cacheKey],a.memory.textures--}function S(z){const E=n.get(z);if(z.depthTexture&&z.depthTexture.dispose(),z.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(E.__webglFramebuffer[pt]))for(let dt=0;dt<E.__webglFramebuffer[pt].length;dt++)r.deleteFramebuffer(E.__webglFramebuffer[pt][dt]);else r.deleteFramebuffer(E.__webglFramebuffer[pt]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[pt])}else{if(Array.isArray(E.__webglFramebuffer))for(let pt=0;pt<E.__webglFramebuffer.length;pt++)r.deleteFramebuffer(E.__webglFramebuffer[pt]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let pt=0;pt<E.__webglColorRenderbuffer.length;pt++)E.__webglColorRenderbuffer[pt]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[pt]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const st=z.textures;for(let pt=0,dt=st.length;pt<dt;pt++){const ft=n.get(st[pt]);ft.__webglTexture&&(r.deleteTexture(ft.__webglTexture),a.memory.textures--),n.remove(st[pt])}n.remove(z)}let y=0;function D(){y=0}function Y(){const z=y;return z>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+i.maxTextures),y+=1,z}function Z(z){const E=[];return E.push(z.wrapS),E.push(z.wrapT),E.push(z.wrapR||0),E.push(z.magFilter),E.push(z.minFilter),E.push(z.anisotropy),E.push(z.internalFormat),E.push(z.format),E.push(z.type),E.push(z.generateMipmaps),E.push(z.premultiplyAlpha),E.push(z.flipY),E.push(z.unpackAlignment),E.push(z.colorSpace),E.join()}function it(z,E){const st=n.get(z);if(z.isVideoTexture&&Mt(z),z.isRenderTargetTexture===!1&&z.version>0&&st.__version!==z.version){const pt=z.image;if(pt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{gt(st,z,E);return}}e.bindTexture(r.TEXTURE_2D,st.__webglTexture,r.TEXTURE0+E)}function R(z,E){const st=n.get(z);if(z.version>0&&st.__version!==z.version){gt(st,z,E);return}e.bindTexture(r.TEXTURE_2D_ARRAY,st.__webglTexture,r.TEXTURE0+E)}function L(z,E){const st=n.get(z);if(z.version>0&&st.__version!==z.version){gt(st,z,E);return}e.bindTexture(r.TEXTURE_3D,st.__webglTexture,r.TEXTURE0+E)}function N(z,E){const st=n.get(z);if(z.version>0&&st.__version!==z.version){w(st,z,E);return}e.bindTexture(r.TEXTURE_CUBE_MAP,st.__webglTexture,r.TEXTURE0+E)}const G={[gn]:r.REPEAT,[fi]:r.CLAMP_TO_EDGE,[wl]:r.MIRRORED_REPEAT},J={[cn]:r.NEAREST,[Qd]:r.NEAREST_MIPMAP_NEAREST,[eo]:r.NEAREST_MIPMAP_LINEAR,[Un]:r.LINEAR,[Aa]:r.LINEAR_MIPMAP_NEAREST,[di]:r.LINEAR_MIPMAP_LINEAR},at={[rp]:r.NEVER,[up]:r.ALWAYS,[op]:r.LESS,[af]:r.LEQUAL,[ap]:r.EQUAL,[hp]:r.GEQUAL,[lp]:r.GREATER,[cp]:r.NOTEQUAL};function et(z,E){if(E.type===Yn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Un||E.magFilter===Aa||E.magFilter===eo||E.magFilter===di||E.minFilter===Un||E.minFilter===Aa||E.minFilter===eo||E.minFilter===di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(z,r.TEXTURE_WRAP_S,G[E.wrapS]),r.texParameteri(z,r.TEXTURE_WRAP_T,G[E.wrapT]),(z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY)&&r.texParameteri(z,r.TEXTURE_WRAP_R,G[E.wrapR]),r.texParameteri(z,r.TEXTURE_MAG_FILTER,J[E.magFilter]),r.texParameteri(z,r.TEXTURE_MIN_FILTER,J[E.minFilter]),E.compareFunction&&(r.texParameteri(z,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(z,r.TEXTURE_COMPARE_FUNC,at[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===cn||E.minFilter!==eo&&E.minFilter!==di||E.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const st=t.get("EXT_texture_filter_anisotropic");r.texParameterf(z,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ut(z,E){let st=!1;z.__webglInit===void 0&&(z.__webglInit=!0,E.addEventListener("dispose",F));const pt=E.source;let dt=f.get(pt);dt===void 0&&(dt={},f.set(pt,dt));const ft=Z(E);if(ft!==z.__cacheKey){dt[ft]===void 0&&(dt[ft]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,st=!0),dt[ft].usedTimes++;const kt=dt[z.__cacheKey];kt!==void 0&&(dt[z.__cacheKey].usedTimes--,kt.usedTimes===0&&H(E)),z.__cacheKey=ft,z.__webglTexture=dt[ft].texture}return st}function gt(z,E,st){let pt=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(pt=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(pt=r.TEXTURE_3D);const dt=ut(z,E),ft=E.source;e.bindTexture(pt,z.__webglTexture,r.TEXTURE0+st);const kt=n.get(ft);if(ft.version!==kt.__version||dt===!0){e.activeTexture(r.TEXTURE0+st);const bt=pe.getPrimaries(pe.workingColorSpace),Ct=E.colorSpace===Ni?null:pe.getPrimaries(E.colorSpace),jt=E.colorSpace===Ni||bt===Ct?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let vt=v(E.image,!1,i.maxTextureSize);vt=xt(E,vt);const At=s.convert(E.format,E.colorSpace),re=s.convert(E.type);let Xt=_(E.internalFormat,At,re,E.colorSpace,E.isVideoTexture);et(pt,E);let Lt;const qt=E.mipmaps,ne=E.isVideoTexture!==!0,Se=kt.__version===void 0||dt===!0,X=ft.dataReady,_t=M(E,vt);if(E.isDepthTexture)Xt=x(E.format===Zs,E.type),Se&&(ne?e.texStorage2D(r.TEXTURE_2D,1,Xt,vt.width,vt.height):e.texImage2D(r.TEXTURE_2D,0,Xt,vt.width,vt.height,0,At,re,null));else if(E.isDataTexture)if(qt.length>0){ne&&Se&&e.texStorage2D(r.TEXTURE_2D,_t,Xt,qt[0].width,qt[0].height);for(let ct=0,ht=qt.length;ct<ht;ct++)Lt=qt[ct],ne?X&&e.texSubImage2D(r.TEXTURE_2D,ct,0,0,Lt.width,Lt.height,At,re,Lt.data):e.texImage2D(r.TEXTURE_2D,ct,Xt,Lt.width,Lt.height,0,At,re,Lt.data);E.generateMipmaps=!1}else ne?(Se&&e.texStorage2D(r.TEXTURE_2D,_t,Xt,vt.width,vt.height),X&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,vt.width,vt.height,At,re,vt.data)):e.texImage2D(r.TEXTURE_2D,0,Xt,vt.width,vt.height,0,At,re,vt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ne&&Se&&e.texStorage3D(r.TEXTURE_2D_ARRAY,_t,Xt,qt[0].width,qt[0].height,vt.depth);for(let ct=0,ht=qt.length;ct<ht;ct++)if(Lt=qt[ct],E.format!==Tn)if(At!==null)if(ne){if(X)if(E.layerUpdates.size>0){const St=Kh(Lt.width,Lt.height,E.format,E.type);for(const Vt of E.layerUpdates){const oe=Lt.data.subarray(Vt*St/Lt.data.BYTES_PER_ELEMENT,(Vt+1)*St/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,Vt,Lt.width,Lt.height,1,At,oe,0,0)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,0,Lt.width,Lt.height,vt.depth,At,Lt.data,0,0)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ct,Xt,Lt.width,Lt.height,vt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?X&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,0,Lt.width,Lt.height,vt.depth,At,re,Lt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,ct,Xt,Lt.width,Lt.height,vt.depth,0,At,re,Lt.data)}else{ne&&Se&&e.texStorage2D(r.TEXTURE_2D,_t,Xt,qt[0].width,qt[0].height);for(let ct=0,ht=qt.length;ct<ht;ct++)Lt=qt[ct],E.format!==Tn?At!==null?ne?X&&e.compressedTexSubImage2D(r.TEXTURE_2D,ct,0,0,Lt.width,Lt.height,At,Lt.data):e.compressedTexImage2D(r.TEXTURE_2D,ct,Xt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?X&&e.texSubImage2D(r.TEXTURE_2D,ct,0,0,Lt.width,Lt.height,At,re,Lt.data):e.texImage2D(r.TEXTURE_2D,ct,Xt,Lt.width,Lt.height,0,At,re,Lt.data)}else if(E.isDataArrayTexture)if(ne){if(Se&&e.texStorage3D(r.TEXTURE_2D_ARRAY,_t,Xt,vt.width,vt.height,vt.depth),X)if(E.layerUpdates.size>0){const ct=Kh(vt.width,vt.height,E.format,E.type);for(const ht of E.layerUpdates){const St=vt.data.subarray(ht*ct/vt.data.BYTES_PER_ELEMENT,(ht+1)*ct/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ht,vt.width,vt.height,1,At,re,St)}E.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,At,re,vt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Xt,vt.width,vt.height,vt.depth,0,At,re,vt.data);else if(E.isData3DTexture)ne?(Se&&e.texStorage3D(r.TEXTURE_3D,_t,Xt,vt.width,vt.height,vt.depth),X&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,At,re,vt.data)):e.texImage3D(r.TEXTURE_3D,0,Xt,vt.width,vt.height,vt.depth,0,At,re,vt.data);else if(E.isFramebufferTexture){if(Se)if(ne)e.texStorage2D(r.TEXTURE_2D,_t,Xt,vt.width,vt.height);else{let ct=vt.width,ht=vt.height;for(let St=0;St<_t;St++)e.texImage2D(r.TEXTURE_2D,St,Xt,ct,ht,0,At,re,null),ct>>=1,ht>>=1}}else if(qt.length>0){if(ne&&Se){const ct=Rt(qt[0]);e.texStorage2D(r.TEXTURE_2D,_t,Xt,ct.width,ct.height)}for(let ct=0,ht=qt.length;ct<ht;ct++)Lt=qt[ct],ne?X&&e.texSubImage2D(r.TEXTURE_2D,ct,0,0,At,re,Lt):e.texImage2D(r.TEXTURE_2D,ct,Xt,At,re,Lt);E.generateMipmaps=!1}else if(ne){if(Se){const ct=Rt(vt);e.texStorage2D(r.TEXTURE_2D,_t,Xt,ct.width,ct.height)}X&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,At,re,vt)}else e.texImage2D(r.TEXTURE_2D,0,Xt,At,re,vt);p(E)&&g(pt),kt.__version=ft.version,E.onUpdate&&E.onUpdate(E)}z.__version=E.version}function w(z,E,st){if(E.image.length!==6)return;const pt=ut(z,E),dt=E.source;e.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+st);const ft=n.get(dt);if(dt.version!==ft.__version||pt===!0){e.activeTexture(r.TEXTURE0+st);const kt=pe.getPrimaries(pe.workingColorSpace),bt=E.colorSpace===Ni?null:pe.getPrimaries(E.colorSpace),Ct=E.colorSpace===Ni||kt===bt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const jt=E.isCompressedTexture||E.image[0].isCompressedTexture,vt=E.image[0]&&E.image[0].isDataTexture,At=[];for(let ht=0;ht<6;ht++)!jt&&!vt?At[ht]=v(E.image[ht],!0,i.maxCubemapSize):At[ht]=vt?E.image[ht].image:E.image[ht],At[ht]=xt(E,At[ht]);const re=At[0],Xt=s.convert(E.format,E.colorSpace),Lt=s.convert(E.type),qt=_(E.internalFormat,Xt,Lt,E.colorSpace),ne=E.isVideoTexture!==!0,Se=ft.__version===void 0||pt===!0,X=dt.dataReady;let _t=M(E,re);et(r.TEXTURE_CUBE_MAP,E);let ct;if(jt){ne&&Se&&e.texStorage2D(r.TEXTURE_CUBE_MAP,_t,qt,re.width,re.height);for(let ht=0;ht<6;ht++){ct=At[ht].mipmaps;for(let St=0;St<ct.length;St++){const Vt=ct[St];E.format!==Tn?Xt!==null?ne?X&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,St,0,0,Vt.width,Vt.height,Xt,Vt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,St,qt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?X&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,St,0,0,Vt.width,Vt.height,Xt,Lt,Vt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,St,qt,Vt.width,Vt.height,0,Xt,Lt,Vt.data)}}}else{if(ct=E.mipmaps,ne&&Se){ct.length>0&&_t++;const ht=Rt(At[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,_t,qt,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(vt){ne?X&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,At[ht].width,At[ht].height,Xt,Lt,At[ht].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,qt,At[ht].width,At[ht].height,0,Xt,Lt,At[ht].data);for(let St=0;St<ct.length;St++){const oe=ct[St].image[ht].image;ne?X&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,St+1,0,0,oe.width,oe.height,Xt,Lt,oe.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,St+1,qt,oe.width,oe.height,0,Xt,Lt,oe.data)}}else{ne?X&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Xt,Lt,At[ht]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,qt,Xt,Lt,At[ht]);for(let St=0;St<ct.length;St++){const Vt=ct[St];ne?X&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,St+1,0,0,Xt,Lt,Vt.image[ht]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,St+1,qt,Xt,Lt,Vt.image[ht])}}}p(E)&&g(r.TEXTURE_CUBE_MAP),ft.__version=dt.version,E.onUpdate&&E.onUpdate(E)}z.__version=E.version}function A(z,E,st,pt,dt,ft){const kt=s.convert(st.format,st.colorSpace),bt=s.convert(st.type),Ct=_(st.internalFormat,kt,bt,st.colorSpace);if(!n.get(E).__hasExternalTextures){const vt=Math.max(1,E.width>>ft),At=Math.max(1,E.height>>ft);dt===r.TEXTURE_3D||dt===r.TEXTURE_2D_ARRAY?e.texImage3D(dt,ft,Ct,vt,At,E.depth,0,kt,bt,null):e.texImage2D(dt,ft,Ct,vt,At,0,kt,bt,null)}e.bindFramebuffer(r.FRAMEBUFFER,z),ot(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,pt,dt,n.get(st).__webglTexture,0,lt(E)):(dt===r.TEXTURE_2D||dt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,pt,dt,n.get(st).__webglTexture,ft),e.bindFramebuffer(r.FRAMEBUFFER,null)}function B(z,E,st){if(r.bindRenderbuffer(r.RENDERBUFFER,z),E.depthBuffer){const pt=E.depthTexture,dt=pt&&pt.isDepthTexture?pt.type:null,ft=x(E.stencilBuffer,dt),kt=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,bt=lt(E);ot(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,bt,ft,E.width,E.height):st?r.renderbufferStorageMultisample(r.RENDERBUFFER,bt,ft,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,ft,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,kt,r.RENDERBUFFER,z)}else{const pt=E.textures;for(let dt=0;dt<pt.length;dt++){const ft=pt[dt],kt=s.convert(ft.format,ft.colorSpace),bt=s.convert(ft.type),Ct=_(ft.internalFormat,kt,bt,ft.colorSpace),jt=lt(E);st&&ot(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,jt,Ct,E.width,E.height):ot(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,jt,Ct,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,Ct,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function V(z,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,z),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),it(E.depthTexture,0);const pt=n.get(E.depthTexture).__webglTexture,dt=lt(E);if(E.depthTexture.format===Ws)ot(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,pt,0,dt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,pt,0);else if(E.depthTexture.format===Zs)ot(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,pt,0,dt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function k(z){const E=n.get(z),st=z.isWebGLCubeRenderTarget===!0;if(z.depthTexture&&!E.__autoAllocateDepthBuffer){if(st)throw new Error("target.depthTexture not supported in Cube render targets");V(E.__webglFramebuffer,z)}else if(st){E.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[pt]),E.__webglDepthbuffer[pt]=r.createRenderbuffer(),B(E.__webglDepthbuffer[pt],z,!1)}else e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=r.createRenderbuffer(),B(E.__webglDepthbuffer,z,!1);e.bindFramebuffer(r.FRAMEBUFFER,null)}function O(z,E,st){const pt=n.get(z);E!==void 0&&A(pt.__webglFramebuffer,z,z.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),st!==void 0&&k(z)}function W(z){const E=z.texture,st=n.get(z),pt=n.get(E);z.addEventListener("dispose",C);const dt=z.textures,ft=z.isWebGLCubeRenderTarget===!0,kt=dt.length>1;if(kt||(pt.__webglTexture===void 0&&(pt.__webglTexture=r.createTexture()),pt.__version=E.version,a.memory.textures++),ft){st.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(E.mipmaps&&E.mipmaps.length>0){st.__webglFramebuffer[bt]=[];for(let Ct=0;Ct<E.mipmaps.length;Ct++)st.__webglFramebuffer[bt][Ct]=r.createFramebuffer()}else st.__webglFramebuffer[bt]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){st.__webglFramebuffer=[];for(let bt=0;bt<E.mipmaps.length;bt++)st.__webglFramebuffer[bt]=r.createFramebuffer()}else st.__webglFramebuffer=r.createFramebuffer();if(kt)for(let bt=0,Ct=dt.length;bt<Ct;bt++){const jt=n.get(dt[bt]);jt.__webglTexture===void 0&&(jt.__webglTexture=r.createTexture(),a.memory.textures++)}if(z.samples>0&&ot(z)===!1){st.__webglMultisampledFramebuffer=r.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let bt=0;bt<dt.length;bt++){const Ct=dt[bt];st.__webglColorRenderbuffer[bt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,st.__webglColorRenderbuffer[bt]);const jt=s.convert(Ct.format,Ct.colorSpace),vt=s.convert(Ct.type),At=_(Ct.internalFormat,jt,vt,Ct.colorSpace,z.isXRRenderTarget===!0),re=lt(z);r.renderbufferStorageMultisample(r.RENDERBUFFER,re,At,z.width,z.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.RENDERBUFFER,st.__webglColorRenderbuffer[bt])}r.bindRenderbuffer(r.RENDERBUFFER,null),z.depthBuffer&&(st.__webglDepthRenderbuffer=r.createRenderbuffer(),B(st.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ft){e.bindTexture(r.TEXTURE_CUBE_MAP,pt.__webglTexture),et(r.TEXTURE_CUBE_MAP,E);for(let bt=0;bt<6;bt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ct=0;Ct<E.mipmaps.length;Ct++)A(st.__webglFramebuffer[bt][Ct],z,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ct);else A(st.__webglFramebuffer[bt],z,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);p(E)&&g(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let bt=0,Ct=dt.length;bt<Ct;bt++){const jt=dt[bt],vt=n.get(jt);e.bindTexture(r.TEXTURE_2D,vt.__webglTexture),et(r.TEXTURE_2D,jt),A(st.__webglFramebuffer,z,jt,r.COLOR_ATTACHMENT0+bt,r.TEXTURE_2D,0),p(jt)&&g(r.TEXTURE_2D)}e.unbindTexture()}else{let bt=r.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(bt=z.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(bt,pt.__webglTexture),et(bt,E),E.mipmaps&&E.mipmaps.length>0)for(let Ct=0;Ct<E.mipmaps.length;Ct++)A(st.__webglFramebuffer[Ct],z,E,r.COLOR_ATTACHMENT0,bt,Ct);else A(st.__webglFramebuffer,z,E,r.COLOR_ATTACHMENT0,bt,0);p(E)&&g(bt),e.unbindTexture()}z.depthBuffer&&k(z)}function K(z){const E=z.textures;for(let st=0,pt=E.length;st<pt;st++){const dt=E[st];if(p(dt)){const ft=z.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,kt=n.get(dt).__webglTexture;e.bindTexture(ft,kt),g(ft),e.unbindTexture()}}}const b=[],q=[];function tt(z){if(z.samples>0){if(ot(z)===!1){const E=z.textures,st=z.width,pt=z.height;let dt=r.COLOR_BUFFER_BIT;const ft=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,kt=n.get(z),bt=E.length>1;if(bt)for(let Ct=0;Ct<E.length;Ct++)e.bindFramebuffer(r.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ct,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,kt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ct,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Ct=0;Ct<E.length;Ct++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(dt|=r.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(dt|=r.STENCIL_BUFFER_BIT)),bt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,kt.__webglColorRenderbuffer[Ct]);const jt=n.get(E[Ct]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,jt,0)}r.blitFramebuffer(0,0,st,pt,0,0,st,pt,dt,r.NEAREST),l===!0&&(b.length=0,q.length=0,b.push(r.COLOR_ATTACHMENT0+Ct),z.depthBuffer&&z.resolveDepthBuffer===!1&&(b.push(ft),q.push(ft),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,q)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,b))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),bt)for(let Ct=0;Ct<E.length;Ct++){e.bindFramebuffer(r.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ct,r.RENDERBUFFER,kt.__webglColorRenderbuffer[Ct]);const jt=n.get(E[Ct]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,kt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ct,r.TEXTURE_2D,jt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){const E=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function lt(z){return Math.min(i.maxSamples,z.samples)}function ot(z){const E=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Mt(z){const E=a.render.frame;h.get(z)!==E&&(h.set(z,E),z.update())}function xt(z,E){const st=z.colorSpace,pt=z.format,dt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||st!==Gi&&st!==Ni&&(pe.getTransfer(st)===_e?(pt!==Tn||dt!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",st)),E}function Rt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=D,this.setTexture2D=it,this.setTexture2DArray=R,this.setTexture3D=L,this.setTextureCube=N,this.rebindTextures=O,this.setupRenderTarget=W,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=k,this.setupFrameBufferTexture=A,this.useMultisampledRTT=ot}function E1(r,t){function e(n,i=Ni){let s;const a=pe.getTransfer(i);if(n===gi)return r.UNSIGNED_BYTE;if(n===fc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===dc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Qu)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Ku)return r.BYTE;if(n===Ju)return r.SHORT;if(n===Ir)return r.UNSIGNED_SHORT;if(n===uc)return r.INT;if(n===os)return r.UNSIGNED_INT;if(n===Yn)return r.FLOAT;if(n===er)return r.HALF_FLOAT;if(n===tf)return r.ALPHA;if(n===ef)return r.RGB;if(n===Tn)return r.RGBA;if(n===nf)return r.LUMINANCE;if(n===sf)return r.LUMINANCE_ALPHA;if(n===Ws)return r.DEPTH_COMPONENT;if(n===Zs)return r.DEPTH_STENCIL;if(n===pc)return r.RED;if(n===mc)return r.RED_INTEGER;if(n===rf)return r.RG;if(n===gc)return r.RG_INTEGER;if(n===vc)return r.RGBA_INTEGER;if(n===zo||n===Ho||n===Vo||n===Go)if(a===_e)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===zo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Go)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===zo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ho)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Go)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bl||n===Tl||n===El||n===Al)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===bl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===El)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Al)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Cl||n===Pl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Rl||n===Cl)return a===_e?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Pl)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Il||n===Ll||n===Dl||n===Ul||n===Nl||n===Fl||n===Ol||n===kl||n===Bl||n===zl||n===Hl||n===Vl||n===Gl||n===Wl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Il)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ll)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dl)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ul)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nl)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fl)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ol)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kl)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bl)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zl)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hl)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vl)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gl)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wl)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wo||n===Xl||n===Yl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Wo)return a===_e?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===of||n===ql||n===jl||n===Zl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Wo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ql)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}class A1 extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ae extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const R1={type:"move"};class Qa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(R1)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const C1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P1=`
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

}`;class I1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new $e,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new xn({vertexShader:C1,fragmentShader:P1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ot(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class L1 extends us{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null;const v=new I1,p=e.getContextAttributes();let g=null,_=null;const x=[],M=[],F=new mt;let C=null;const I=new ln;I.layers.enable(1),I.viewport=new se;const H=new ln;H.layers.enable(2),H.viewport=new se;const S=[I,H],y=new A1;y.layers.enable(1),y.layers.enable(2);let D=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let A=x[w];return A===void 0&&(A=new Qa,x[w]=A),A.getTargetRaySpace()},this.getControllerGrip=function(w){let A=x[w];return A===void 0&&(A=new Qa,x[w]=A),A.getGripSpace()},this.getHand=function(w){let A=x[w];return A===void 0&&(A=new Qa,x[w]=A),A.getHandSpace()};function Z(w){const A=M.indexOf(w.inputSource);if(A===-1)return;const B=x[A];B!==void 0&&(B.update(w.inputSource,w.frame,c||a),B.dispatchEvent({type:w.type,data:w.inputSource}))}function it(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",it),i.removeEventListener("inputsourceschange",R);for(let w=0;w<x.length;w++){const A=M[w];A!==null&&(M[w]=null,x[w].disconnect(A))}D=null,Y=null,v.reset(),t.setRenderTarget(g),d=null,f=null,u=null,i=null,_=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){s=w,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){o=w,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(w){c=w},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(w){if(i=w,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",it),i.addEventListener("inputsourceschange",R),p.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(F),i.renderState.layers===void 0){const A={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,A),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Hi(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let A=null,B=null,V=null;p.depth&&(V=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,A=p.stencil?Zs:Ws,B=p.stencil?js:os);const k={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:s};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(k),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Hi(f.textureWidth,f.textureHeight,{format:Tn,type:gi,depthTexture:new xf(f.textureWidth,f.textureHeight,B,void 0,void 0,void 0,void 0,void 0,void 0,A),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),gt.setContext(i),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function R(w){for(let A=0;A<w.removed.length;A++){const B=w.removed[A],V=M.indexOf(B);V>=0&&(M[V]=null,x[V].disconnect(B))}for(let A=0;A<w.added.length;A++){const B=w.added[A];let V=M.indexOf(B);if(V===-1){for(let O=0;O<x.length;O++)if(O>=M.length){M.push(B),V=O;break}else if(M[O]===null){M[O]=B,V=O;break}if(V===-1)break}const k=x[V];k&&k.connect(B)}}const L=new T,N=new T;function G(w,A,B){L.setFromMatrixPosition(A.matrixWorld),N.setFromMatrixPosition(B.matrixWorld);const V=L.distanceTo(N),k=A.projectionMatrix.elements,O=B.projectionMatrix.elements,W=k[14]/(k[10]-1),K=k[14]/(k[10]+1),b=(k[9]+1)/k[5],q=(k[9]-1)/k[5],tt=(k[8]-1)/k[0],lt=(O[8]+1)/O[0],ot=W*tt,Mt=W*lt,xt=V/(-tt+lt),Rt=xt*-tt;A.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(Rt),w.translateZ(xt),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert();const z=W+xt,E=K+xt,st=ot-Rt,pt=Mt+(V-Rt),dt=b*K/E*z,ft=q*K/E*z;w.projectionMatrix.makePerspective(st,pt,dt,ft,z,E),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}function J(w,A){A===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(A.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(i===null)return;v.texture!==null&&(w.near=v.depthNear,w.far=v.depthFar),y.near=H.near=I.near=w.near,y.far=H.far=I.far=w.far,(D!==y.near||Y!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),D=y.near,Y=y.far,I.near=D,I.far=Y,H.near=D,H.far=Y,I.updateProjectionMatrix(),H.updateProjectionMatrix(),w.updateProjectionMatrix());const A=w.parent,B=y.cameras;J(y,A);for(let V=0;V<B.length;V++)J(B[V],A);B.length===2?G(y,I,H):y.projectionMatrix.copy(I.projectionMatrix),at(w,y,A)};function at(w,A,B){B===null?w.matrix.copy(A.matrixWorld):(w.matrix.copy(B.matrixWorld),w.matrix.invert(),w.matrix.multiply(A.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(A.projectionMatrix),w.projectionMatrixInverse.copy(A.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=$s*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(w){l=w,f!==null&&(f.fixedFoveation=w),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=w)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let et=null;function ut(w,A){if(h=A.getViewerPose(c||a),m=A,h!==null){const B=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let V=!1;B.length!==y.cameras.length&&(y.cameras.length=0,V=!0);for(let O=0;O<B.length;O++){const W=B[O];let K=null;if(d!==null)K=d.getViewport(W);else{const q=u.getViewSubImage(f,W);K=q.viewport,O===0&&(t.setRenderTargetTextures(_,q.colorTexture,f.ignoreDepthValues?void 0:q.depthStencilTexture),t.setRenderTarget(_))}let b=S[O];b===void 0&&(b=new ln,b.layers.enable(O),b.viewport=new se,S[O]=b),b.matrix.fromArray(W.transform.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale),b.projectionMatrix.fromArray(W.projectionMatrix),b.projectionMatrixInverse.copy(b.projectionMatrix).invert(),b.viewport.set(K.x,K.y,K.width,K.height),O===0&&(y.matrix.copy(b.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),V===!0&&y.cameras.push(b)}const k=i.enabledFeatures;if(k&&k.includes("depth-sensing")){const O=u.getDepthInformation(B[0]);O&&O.isValid&&O.texture&&v.init(t,O,i.renderState)}}for(let B=0;B<x.length;B++){const V=M[B],k=x[B];V!==null&&k!==void 0&&k.update(V,A,c||a)}et&&et(w,A),A.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:A}),m=null}const gt=new vf;gt.setAnimationLoop(ut),this.setAnimationLoop=function(w){et=w},this.dispose=function(){}}}const Qi=new Te,D1=new It;function U1(r,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,pf(r)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,_,x,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(p,g):g.isMeshToonMaterial?(s(p,g),u(p,g)):g.isMeshPhongMaterial?(s(p,g),h(p,g)):g.isMeshStandardMaterial?(s(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,M)):g.isMeshMatcapMaterial?(s(p,g),m(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),v(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,_,x):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===un&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===un&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const _=t.get(g),x=_.envMap,M=_.envMapRotation;x&&(p.envMap.value=x,Qi.copy(M),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),p.envMapRotation.value.setFromMatrix4(D1.makeRotationFromEuler(Qi)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,x){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=x*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,_){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===un&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){const _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function N1(r,t,e,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,x){const M=x.program;n.uniformBlockBinding(_,M)}function c(_,x){let M=i[_.id];M===void 0&&(m(_),M=h(_),i[_.id]=M,_.addEventListener("dispose",p));const F=x.program;n.updateUBOMapping(_,F);const C=t.render.frame;s[_.id]!==C&&(f(_),s[_.id]=C)}function h(_){const x=u();_.__bindingPointIndex=x;const M=r.createBuffer(),F=_.__size,C=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,F,C),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,x,M),M}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const x=i[_.id],M=_.uniforms,F=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,x);for(let C=0,I=M.length;C<I;C++){const H=Array.isArray(M[C])?M[C]:[M[C]];for(let S=0,y=H.length;S<y;S++){const D=H[S];if(d(D,C,S,F)===!0){const Y=D.__offset,Z=Array.isArray(D.value)?D.value:[D.value];let it=0;for(let R=0;R<Z.length;R++){const L=Z[R],N=v(L);typeof L=="number"||typeof L=="boolean"?(D.__data[0]=L,r.bufferSubData(r.UNIFORM_BUFFER,Y+it,D.__data)):L.isMatrix3?(D.__data[0]=L.elements[0],D.__data[1]=L.elements[1],D.__data[2]=L.elements[2],D.__data[3]=0,D.__data[4]=L.elements[3],D.__data[5]=L.elements[4],D.__data[6]=L.elements[5],D.__data[7]=0,D.__data[8]=L.elements[6],D.__data[9]=L.elements[7],D.__data[10]=L.elements[8],D.__data[11]=0):(L.toArray(D.__data,it),it+=N.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,Y,D.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(_,x,M,F){const C=_.value,I=x+"_"+M;if(F[I]===void 0)return typeof C=="number"||typeof C=="boolean"?F[I]=C:F[I]=C.clone(),!0;{const H=F[I];if(typeof C=="number"||typeof C=="boolean"){if(H!==C)return F[I]=C,!0}else if(H.equals(C)===!1)return H.copy(C),!0}return!1}function m(_){const x=_.uniforms;let M=0;const F=16;for(let I=0,H=x.length;I<H;I++){const S=Array.isArray(x[I])?x[I]:[x[I]];for(let y=0,D=S.length;y<D;y++){const Y=S[y],Z=Array.isArray(Y.value)?Y.value:[Y.value];for(let it=0,R=Z.length;it<R;it++){const L=Z[it],N=v(L),G=M%F;G!==0&&F-G<N.boundary&&(M+=F-G),Y.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=M,M+=N.storage}}}const C=M%F;return C>0&&(M+=F-C),_.__size=M,_.__cache={},this}function v(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function p(_){const x=_.target;x.removeEventListener("dispose",p);const M=a.indexOf(x.__bindingPointIndex);a.splice(M,1),r.deleteBuffer(i[x.id]),delete i[x.id],delete s[x.id]}function g(){for(const _ in i)r.deleteBuffer(i[_]);a=[],i={},s={}}return{bind:l,update:c,dispose:g}}class F1{constructor(t={}){const{canvas:e=Rp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const d=new Uint32Array(4),m=new Int32Array(4);let v=null,p=null;const g=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ye,this.toneMapping=Bi,this.toneMappingExposure=1;const x=this;let M=!1,F=0,C=0,I=null,H=-1,S=null;const y=new se,D=new se;let Y=null;const Z=new Tt(0);let it=0,R=e.width,L=e.height,N=1,G=null,J=null;const at=new se(0,0,R,L),et=new se(0,0,R,L);let ut=!1;const gt=new bc;let w=!1,A=!1;const B=new It,V=new T,k=new se,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let W=!1;function K(){return I===null?N:1}let b=n;function q(P,j){return e.getContext(P,j)}try{const P={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${cc}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",St,!1),b===null){const j="webgl2";if(b=q(j,P),b===null)throw q(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let tt,lt,ot,Mt,xt,Rt,z,E,st,pt,dt,ft,kt,bt,Ct,jt,vt,At,re,Xt,Lt,qt,ne,Se;function X(){tt=new Gg(b),tt.init(),qt=new E1(b,tt),lt=new Og(b,tt,t,qt),ot=new w1(b),Mt=new Yg(b),xt=new c1,Rt=new T1(b,tt,ot,xt,lt,qt,Mt),z=new Bg(x),E=new Vg(x),st=new Qp(b),ne=new Ng(b,st),pt=new Wg(b,st,Mt,ne),dt=new jg(b,pt,st,Mt),re=new qg(b,lt,Rt),jt=new kg(xt),ft=new l1(x,z,E,tt,lt,ne,jt),kt=new U1(x,xt),bt=new u1,Ct=new v1(tt),At=new Ug(x,z,E,ot,dt,f,l),vt=new S1(x,dt,lt),Se=new N1(b,Mt,lt,ot),Xt=new Fg(b,tt,Mt),Lt=new Xg(b,tt,Mt),Mt.programs=ft.programs,x.capabilities=lt,x.extensions=tt,x.properties=xt,x.renderLists=bt,x.shadowMap=vt,x.state=ot,x.info=Mt}X();const _t=new L1(x,b);this.xr=_t,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){const P=tt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=tt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(P){P!==void 0&&(N=P,this.setSize(R,L,!1))},this.getSize=function(P){return P.set(R,L)},this.setSize=function(P,j,nt=!0){if(_t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}R=P,L=j,e.width=Math.floor(P*N),e.height=Math.floor(j*N),nt===!0&&(e.style.width=P+"px",e.style.height=j+"px"),this.setViewport(0,0,P,j)},this.getDrawingBufferSize=function(P){return P.set(R*N,L*N).floor()},this.setDrawingBufferSize=function(P,j,nt){R=P,L=j,N=nt,e.width=Math.floor(P*nt),e.height=Math.floor(j*nt),this.setViewport(0,0,P,j)},this.getCurrentViewport=function(P){return P.copy(y)},this.getViewport=function(P){return P.copy(at)},this.setViewport=function(P,j,nt,rt){P.isVector4?at.set(P.x,P.y,P.z,P.w):at.set(P,j,nt,rt),ot.viewport(y.copy(at).multiplyScalar(N).round())},this.getScissor=function(P){return P.copy(et)},this.setScissor=function(P,j,nt,rt){P.isVector4?et.set(P.x,P.y,P.z,P.w):et.set(P,j,nt,rt),ot.scissor(D.copy(et).multiplyScalar(N).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(P){ot.setScissorTest(ut=P)},this.setOpaqueSort=function(P){G=P},this.setTransparentSort=function(P){J=P},this.getClearColor=function(P){return P.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(P=!0,j=!0,nt=!0){let rt=0;if(P){let $=!1;if(I!==null){const yt=I.texture.format;$=yt===vc||yt===gc||yt===mc}if($){const yt=I.texture.type,Et=yt===gi||yt===os||yt===Ir||yt===js||yt===fc||yt===dc,Dt=At.getClearColor(),Ut=At.getClearAlpha(),Gt=Dt.r,Wt=Dt.g,zt=Dt.b;Et?(d[0]=Gt,d[1]=Wt,d[2]=zt,d[3]=Ut,b.clearBufferuiv(b.COLOR,0,d)):(m[0]=Gt,m[1]=Wt,m[2]=zt,m[3]=Ut,b.clearBufferiv(b.COLOR,0,m))}else rt|=b.COLOR_BUFFER_BIT}j&&(rt|=b.DEPTH_BUFFER_BIT),nt&&(rt|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",St,!1),bt.dispose(),Ct.dispose(),xt.dispose(),z.dispose(),E.dispose(),dt.dispose(),ne.dispose(),Se.dispose(),ft.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Zn),_t.removeEventListener("sessionend",jc),qi.stop()};function ct(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const P=Mt.autoReset,j=vt.enabled,nt=vt.autoUpdate,rt=vt.needsUpdate,$=vt.type;X(),Mt.autoReset=P,vt.enabled=j,vt.autoUpdate=nt,vt.needsUpdate=rt,vt.type=$}function St(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Vt(P){const j=P.target;j.removeEventListener("dispose",Vt),oe(j)}function oe(P){De(P),xt.remove(P)}function De(P){const j=xt.get(P).programs;j!==void 0&&(j.forEach(function(nt){ft.releaseProgram(nt)}),P.isShaderMaterial&&ft.releaseShaderCache(P))}this.renderBufferDirect=function(P,j,nt,rt,$,yt){j===null&&(j=O);const Et=$.isMesh&&$.matrixWorld.determinant()<0,Dt=fd(P,j,nt,rt,$);ot.setMaterial(rt,Et);let Ut=nt.index,Gt=1;if(rt.wireframe===!0){if(Ut=pt.getWireframeAttribute(nt),Ut===void 0)return;Gt=2}const Wt=nt.drawRange,zt=nt.attributes.position;let he=Wt.start*Gt,Re=(Wt.start+Wt.count)*Gt;yt!==null&&(he=Math.max(he,yt.start*Gt),Re=Math.min(Re,(yt.start+yt.count)*Gt)),Ut!==null?(he=Math.max(he,0),Re=Math.min(Re,Ut.count)):zt!=null&&(he=Math.max(he,0),Re=Math.min(Re,zt.count));const Ce=Re-he;if(Ce<0||Ce===1/0)return;ne.setup($,rt,Dt,nt,Ut);let _n,ue=Xt;if(Ut!==null&&(_n=st.get(Ut),ue=Lt,ue.setIndex(_n)),$.isMesh)rt.wireframe===!0?(ot.setLineWidth(rt.wireframeLinewidth*K()),ue.setMode(b.LINES)):ue.setMode(b.TRIANGLES);else if($.isLine){let Nt=rt.linewidth;Nt===void 0&&(Nt=1),ot.setLineWidth(Nt*K()),$.isLineSegments?ue.setMode(b.LINES):$.isLineLoop?ue.setMode(b.LINE_LOOP):ue.setMode(b.LINE_STRIP)}else $.isPoints?ue.setMode(b.POINTS):$.isSprite&&ue.setMode(b.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)ue.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))ue.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Nt=$._multiDrawStarts,Je=$._multiDrawCounts,fe=$._multiDrawCount,kn=Ut?st.get(Ut).bytesPerElement:1,fs=xt.get(rt).currentProgram.getUniforms();for(let yn=0;yn<fe;yn++)fs.setValue(b,"_gl_DrawID",yn),ue.render(Nt[yn]/kn,Je[yn])}else if($.isInstancedMesh)ue.renderInstances(he,Ce,$.count);else if(nt.isInstancedBufferGeometry){const Nt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Je=Math.min(nt.instanceCount,Nt);ue.renderInstances(he,Ce,Je)}else ue.render(he,Ce)};function Ke(P,j,nt){P.transparent===!0&&P.side===ve&&P.forceSinglePass===!1?(P.side=un,P.needsUpdate=!0,to(P,j,nt),P.side=zi,P.needsUpdate=!0,to(P,j,nt),P.side=ve):to(P,j,nt)}this.compile=function(P,j,nt=null){nt===null&&(nt=P),p=Ct.get(nt),p.init(j),_.push(p),nt.traverseVisible(function($){$.isLight&&$.layers.test(j.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),P!==nt&&P.traverseVisible(function($){$.isLight&&$.layers.test(j.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),p.setupLights();const rt=new Set;return P.traverse(function($){const yt=$.material;if(yt)if(Array.isArray(yt))for(let Et=0;Et<yt.length;Et++){const Dt=yt[Et];Ke(Dt,nt,$),rt.add(Dt)}else Ke(yt,nt,$),rt.add(yt)}),_.pop(),p=null,rt},this.compileAsync=function(P,j,nt=null){const rt=this.compile(P,j,nt);return new Promise($=>{function yt(){if(rt.forEach(function(Et){xt.get(Et).currentProgram.isReady()&&rt.delete(Et)}),rt.size===0){$(P);return}setTimeout(yt,10)}tt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let ce=null;function ei(P){ce&&ce(P)}function Zn(){qi.stop()}function jc(){qi.start()}const qi=new vf;qi.setAnimationLoop(ei),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(P){ce=P,_t.setAnimationLoop(P),P===null?qi.stop():qi.start()},_t.addEventListener("sessionstart",Zn),_t.addEventListener("sessionend",jc),this.render=function(P,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(j),j=_t.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,j,I),p=Ct.get(P,_.length),p.init(j),_.push(p),B.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),gt.setFromProjectionMatrix(B),A=this.localClippingEnabled,w=jt.init(this.clippingPlanes,A),v=bt.get(P,g.length),v.init(),g.push(v),_t.enabled===!0&&_t.isPresenting===!0){const yt=x.xr.getDepthSensingMesh();yt!==null&&wa(yt,j,-1/0,x.sortObjects)}wa(P,j,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(G,J),W=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,W&&At.addToRenderList(v,P),this.info.render.frame++,w===!0&&jt.beginShadows();const nt=p.state.shadowsArray;vt.render(nt,P,j),w===!0&&jt.endShadows(),this.info.autoReset===!0&&this.info.reset();const rt=v.opaque,$=v.transmissive;if(p.setupLights(),j.isArrayCamera){const yt=j.cameras;if($.length>0)for(let Et=0,Dt=yt.length;Et<Dt;Et++){const Ut=yt[Et];$c(rt,$,P,Ut)}W&&At.render(P);for(let Et=0,Dt=yt.length;Et<Dt;Et++){const Ut=yt[Et];Zc(v,P,Ut,Ut.viewport)}}else $.length>0&&$c(rt,$,P,j),W&&At.render(P),Zc(v,P,j);I!==null&&(Rt.updateMultisampleRenderTarget(I),Rt.updateRenderTargetMipmap(I)),P.isScene===!0&&P.onAfterRender(x,P,j),ne.resetDefaultState(),H=-1,S=null,_.pop(),_.length>0?(p=_[_.length-1],w===!0&&jt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,g.pop(),g.length>0?v=g[g.length-1]:v=null};function wa(P,j,nt,rt){if(P.visible===!1)return;if(P.layers.test(j.layers)){if(P.isGroup)nt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(j);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||gt.intersectsSprite(P)){rt&&k.setFromMatrixPosition(P.matrixWorld).applyMatrix4(B);const Et=dt.update(P),Dt=P.material;Dt.visible&&v.push(P,Et,Dt,nt,k.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||gt.intersectsObject(P))){const Et=dt.update(P),Dt=P.material;if(rt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),k.copy(P.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),k.copy(Et.boundingSphere.center)),k.applyMatrix4(P.matrixWorld).applyMatrix4(B)),Array.isArray(Dt)){const Ut=Et.groups;for(let Gt=0,Wt=Ut.length;Gt<Wt;Gt++){const zt=Ut[Gt],he=Dt[zt.materialIndex];he&&he.visible&&v.push(P,Et,he,nt,k.z,zt)}}else Dt.visible&&v.push(P,Et,Dt,nt,k.z,null)}}const yt=P.children;for(let Et=0,Dt=yt.length;Et<Dt;Et++)wa(yt[Et],j,nt,rt)}function Zc(P,j,nt,rt){const $=P.opaque,yt=P.transmissive,Et=P.transparent;p.setupLightsView(nt),w===!0&&jt.setGlobalState(x.clippingPlanes,nt),rt&&ot.viewport(y.copy(rt)),$.length>0&&Qr($,j,nt),yt.length>0&&Qr(yt,j,nt),Et.length>0&&Qr(Et,j,nt),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function $c(P,j,nt,rt){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[rt.id]===void 0&&(p.state.transmissionRenderTarget[rt.id]=new Hi(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?er:gi,minFilter:di,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));const yt=p.state.transmissionRenderTarget[rt.id],Et=rt.viewport||y;yt.setSize(Et.z,Et.w);const Dt=x.getRenderTarget();x.setRenderTarget(yt),x.getClearColor(Z),it=x.getClearAlpha(),it<1&&x.setClearColor(16777215,.5),W?At.render(nt):x.clear();const Ut=x.toneMapping;x.toneMapping=Bi;const Gt=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),p.setupLightsView(rt),w===!0&&jt.setGlobalState(x.clippingPlanes,rt),Qr(P,nt,rt),Rt.updateMultisampleRenderTarget(yt),Rt.updateRenderTargetMipmap(yt),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let zt=0,he=j.length;zt<he;zt++){const Re=j[zt],Ce=Re.object,_n=Re.geometry,ue=Re.material,Nt=Re.group;if(ue.side===ve&&Ce.layers.test(rt.layers)){const Je=ue.side;ue.side=un,ue.needsUpdate=!0,Kc(Ce,nt,rt,_n,ue,Nt),ue.side=Je,ue.needsUpdate=!0,Wt=!0}}Wt===!0&&(Rt.updateMultisampleRenderTarget(yt),Rt.updateRenderTargetMipmap(yt))}x.setRenderTarget(Dt),x.setClearColor(Z,it),Gt!==void 0&&(rt.viewport=Gt),x.toneMapping=Ut}function Qr(P,j,nt){const rt=j.isScene===!0?j.overrideMaterial:null;for(let $=0,yt=P.length;$<yt;$++){const Et=P[$],Dt=Et.object,Ut=Et.geometry,Gt=rt===null?Et.material:rt,Wt=Et.group;Dt.layers.test(nt.layers)&&Kc(Dt,j,nt,Ut,Gt,Wt)}}function Kc(P,j,nt,rt,$,yt){P.onBeforeRender(x,j,nt,rt,$,yt),P.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),$.transparent===!0&&$.side===ve&&$.forceSinglePass===!1?($.side=un,$.needsUpdate=!0,x.renderBufferDirect(nt,j,rt,$,P,yt),$.side=zi,$.needsUpdate=!0,x.renderBufferDirect(nt,j,rt,$,P,yt),$.side=ve):x.renderBufferDirect(nt,j,rt,$,P,yt),P.onAfterRender(x,j,nt,rt,$,yt)}function to(P,j,nt){j.isScene!==!0&&(j=O);const rt=xt.get(P),$=p.state.lights,yt=p.state.shadowsArray,Et=$.state.version,Dt=ft.getParameters(P,$.state,yt,j,nt),Ut=ft.getProgramCacheKey(Dt);let Gt=rt.programs;rt.environment=P.isMeshStandardMaterial?j.environment:null,rt.fog=j.fog,rt.envMap=(P.isMeshStandardMaterial?E:z).get(P.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&P.envMap===null?j.environmentRotation:P.envMapRotation,Gt===void 0&&(P.addEventListener("dispose",Vt),Gt=new Map,rt.programs=Gt);let Wt=Gt.get(Ut);if(Wt!==void 0){if(rt.currentProgram===Wt&&rt.lightsStateVersion===Et)return Qc(P,Dt),Wt}else Dt.uniforms=ft.getUniforms(P),P.onBeforeCompile(Dt,x),Wt=ft.acquireProgram(Dt,Ut),Gt.set(Ut,Wt),rt.uniforms=Dt.uniforms;const zt=rt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(zt.clippingPlanes=jt.uniform),Qc(P,Dt),rt.needsLights=pd(P),rt.lightsStateVersion=Et,rt.needsLights&&(zt.ambientLightColor.value=$.state.ambient,zt.lightProbe.value=$.state.probe,zt.directionalLights.value=$.state.directional,zt.directionalLightShadows.value=$.state.directionalShadow,zt.spotLights.value=$.state.spot,zt.spotLightShadows.value=$.state.spotShadow,zt.rectAreaLights.value=$.state.rectArea,zt.ltc_1.value=$.state.rectAreaLTC1,zt.ltc_2.value=$.state.rectAreaLTC2,zt.pointLights.value=$.state.point,zt.pointLightShadows.value=$.state.pointShadow,zt.hemisphereLights.value=$.state.hemi,zt.directionalShadowMap.value=$.state.directionalShadowMap,zt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,zt.spotShadowMap.value=$.state.spotShadowMap,zt.spotLightMatrix.value=$.state.spotLightMatrix,zt.spotLightMap.value=$.state.spotLightMap,zt.pointShadowMap.value=$.state.pointShadowMap,zt.pointShadowMatrix.value=$.state.pointShadowMatrix),rt.currentProgram=Wt,rt.uniformsList=null,Wt}function Jc(P){if(P.uniformsList===null){const j=P.currentProgram.getUniforms();P.uniformsList=Xo.seqWithValue(j.seq,P.uniforms)}return P.uniformsList}function Qc(P,j){const nt=xt.get(P);nt.outputColorSpace=j.outputColorSpace,nt.batching=j.batching,nt.batchingColor=j.batchingColor,nt.instancing=j.instancing,nt.instancingColor=j.instancingColor,nt.instancingMorph=j.instancingMorph,nt.skinning=j.skinning,nt.morphTargets=j.morphTargets,nt.morphNormals=j.morphNormals,nt.morphColors=j.morphColors,nt.morphTargetsCount=j.morphTargetsCount,nt.numClippingPlanes=j.numClippingPlanes,nt.numIntersection=j.numClipIntersection,nt.vertexAlphas=j.vertexAlphas,nt.vertexTangents=j.vertexTangents,nt.toneMapping=j.toneMapping}function fd(P,j,nt,rt,$){j.isScene!==!0&&(j=O),Rt.resetTextureUnits();const yt=j.fog,Et=rt.isMeshStandardMaterial?j.environment:null,Dt=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Gi,Ut=(rt.isMeshStandardMaterial?E:z).get(rt.envMap||Et),Gt=rt.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,Wt=!!nt.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),zt=!!nt.morphAttributes.position,he=!!nt.morphAttributes.normal,Re=!!nt.morphAttributes.color;let Ce=Bi;rt.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ce=x.toneMapping);const _n=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,ue=_n!==void 0?_n.length:0,Nt=xt.get(rt),Je=p.state.lights;if(w===!0&&(A===!0||P!==S)){const Cn=P===S&&rt.id===H;jt.setState(rt,P,Cn)}let fe=!1;rt.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Je.state.version||Nt.outputColorSpace!==Dt||$.isBatchedMesh&&Nt.batching===!1||!$.isBatchedMesh&&Nt.batching===!0||$.isBatchedMesh&&Nt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Nt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Nt.instancing===!1||!$.isInstancedMesh&&Nt.instancing===!0||$.isSkinnedMesh&&Nt.skinning===!1||!$.isSkinnedMesh&&Nt.skinning===!0||$.isInstancedMesh&&Nt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Nt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Nt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Nt.instancingMorph===!1&&$.morphTexture!==null||Nt.envMap!==Ut||rt.fog===!0&&Nt.fog!==yt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==jt.numPlanes||Nt.numIntersection!==jt.numIntersection)||Nt.vertexAlphas!==Gt||Nt.vertexTangents!==Wt||Nt.morphTargets!==zt||Nt.morphNormals!==he||Nt.morphColors!==Re||Nt.toneMapping!==Ce||Nt.morphTargetsCount!==ue)&&(fe=!0):(fe=!0,Nt.__version=rt.version);let kn=Nt.currentProgram;fe===!0&&(kn=to(rt,j,$));let fs=!1,yn=!1,ba=!1;const Ue=kn.getUniforms(),xi=Nt.uniforms;if(ot.useProgram(kn.program)&&(fs=!0,yn=!0,ba=!0),rt.id!==H&&(H=rt.id,yn=!0),fs||S!==P){Ue.setValue(b,"projectionMatrix",P.projectionMatrix),Ue.setValue(b,"viewMatrix",P.matrixWorldInverse);const Cn=Ue.map.cameraPosition;Cn!==void 0&&Cn.setValue(b,V.setFromMatrixPosition(P.matrixWorld)),lt.logarithmicDepthBuffer&&Ue.setValue(b,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Ue.setValue(b,"isOrthographic",P.isOrthographicCamera===!0),S!==P&&(S=P,yn=!0,ba=!0)}if($.isSkinnedMesh){Ue.setOptional(b,$,"bindMatrix"),Ue.setOptional(b,$,"bindMatrixInverse");const Cn=$.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),Ue.setValue(b,"boneTexture",Cn.boneTexture,Rt))}$.isBatchedMesh&&(Ue.setOptional(b,$,"batchingTexture"),Ue.setValue(b,"batchingTexture",$._matricesTexture,Rt),Ue.setOptional(b,$,"batchingIdTexture"),Ue.setValue(b,"batchingIdTexture",$._indirectTexture,Rt),Ue.setOptional(b,$,"batchingColorTexture"),$._colorsTexture!==null&&Ue.setValue(b,"batchingColorTexture",$._colorsTexture,Rt));const Ta=nt.morphAttributes;if((Ta.position!==void 0||Ta.normal!==void 0||Ta.color!==void 0)&&re.update($,nt,kn),(yn||Nt.receiveShadow!==$.receiveShadow)&&(Nt.receiveShadow=$.receiveShadow,Ue.setValue(b,"receiveShadow",$.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(xi.envMap.value=Ut,xi.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&j.environment!==null&&(xi.envMapIntensity.value=j.environmentIntensity),yn&&(Ue.setValue(b,"toneMappingExposure",x.toneMappingExposure),Nt.needsLights&&dd(xi,ba),yt&&rt.fog===!0&&kt.refreshFogUniforms(xi,yt),kt.refreshMaterialUniforms(xi,rt,N,L,p.state.transmissionRenderTarget[P.id]),Xo.upload(b,Jc(Nt),xi,Rt)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Xo.upload(b,Jc(Nt),xi,Rt),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Ue.setValue(b,"center",$.center),Ue.setValue(b,"modelViewMatrix",$.modelViewMatrix),Ue.setValue(b,"normalMatrix",$.normalMatrix),Ue.setValue(b,"modelMatrix",$.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){const Cn=rt.uniformsGroups;for(let Ea=0,md=Cn.length;Ea<md;Ea++){const th=Cn[Ea];Se.update(th,kn),Se.bind(th,kn)}}return kn}function dd(P,j){P.ambientLightColor.needsUpdate=j,P.lightProbe.needsUpdate=j,P.directionalLights.needsUpdate=j,P.directionalLightShadows.needsUpdate=j,P.pointLights.needsUpdate=j,P.pointLightShadows.needsUpdate=j,P.spotLights.needsUpdate=j,P.spotLightShadows.needsUpdate=j,P.rectAreaLights.needsUpdate=j,P.hemisphereLights.needsUpdate=j}function pd(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(P,j,nt){xt.get(P.texture).__webglTexture=j,xt.get(P.depthTexture).__webglTexture=nt;const rt=xt.get(P);rt.__hasExternalTextures=!0,rt.__autoAllocateDepthBuffer=nt===void 0,rt.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),rt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,j){const nt=xt.get(P);nt.__webglFramebuffer=j,nt.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(P,j=0,nt=0){I=P,F=j,C=nt;let rt=!0,$=null,yt=!1,Et=!1;if(P){const Ut=xt.get(P);Ut.__useDefaultFramebuffer!==void 0?(ot.bindFramebuffer(b.FRAMEBUFFER,null),rt=!1):Ut.__webglFramebuffer===void 0?Rt.setupRenderTarget(P):Ut.__hasExternalTextures&&Rt.rebindTextures(P,xt.get(P.texture).__webglTexture,xt.get(P.depthTexture).__webglTexture);const Gt=P.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Et=!0);const Wt=xt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Wt[j])?$=Wt[j][nt]:$=Wt[j],yt=!0):P.samples>0&&Rt.useMultisampledRTT(P)===!1?$=xt.get(P).__webglMultisampledFramebuffer:Array.isArray(Wt)?$=Wt[nt]:$=Wt,y.copy(P.viewport),D.copy(P.scissor),Y=P.scissorTest}else y.copy(at).multiplyScalar(N).floor(),D.copy(et).multiplyScalar(N).floor(),Y=ut;if(ot.bindFramebuffer(b.FRAMEBUFFER,$)&&rt&&ot.drawBuffers(P,$),ot.viewport(y),ot.scissor(D),ot.setScissorTest(Y),yt){const Ut=xt.get(P.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ut.__webglTexture,nt)}else if(Et){const Ut=xt.get(P.texture),Gt=j||0;b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,Ut.__webglTexture,nt||0,Gt)}H=-1},this.readRenderTargetPixels=function(P,j,nt,rt,$,yt,Et){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=xt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Et!==void 0&&(Dt=Dt[Et]),Dt){ot.bindFramebuffer(b.FRAMEBUFFER,Dt);try{const Ut=P.texture,Gt=Ut.format,Wt=Ut.type;if(!lt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!lt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=P.width-rt&&nt>=0&&nt<=P.height-$&&b.readPixels(j,nt,rt,$,qt.convert(Gt),qt.convert(Wt),yt)}finally{const Ut=I!==null?xt.get(I).__webglFramebuffer:null;ot.bindFramebuffer(b.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(P,j,nt,rt,$,yt,Et){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=xt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Et!==void 0&&(Dt=Dt[Et]),Dt){ot.bindFramebuffer(b.FRAMEBUFFER,Dt);try{const Ut=P.texture,Gt=Ut.format,Wt=Ut.type;if(!lt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=P.width-rt&&nt>=0&&nt<=P.height-$){const zt=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,zt),b.bufferData(b.PIXEL_PACK_BUFFER,yt.byteLength,b.STREAM_READ),b.readPixels(j,nt,rt,$,qt.convert(Gt),qt.convert(Wt),0),b.flush();const he=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);await Cp(b,he,4);try{b.bindBuffer(b.PIXEL_PACK_BUFFER,zt),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,yt)}finally{b.deleteBuffer(zt),b.deleteSync(he)}return yt}}finally{const Ut=I!==null?xt.get(I).__webglFramebuffer:null;ot.bindFramebuffer(b.FRAMEBUFFER,Ut)}}},this.copyFramebufferToTexture=function(P,j=null,nt=0){P.isTexture!==!0&&(console.warn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,P=arguments[1]);const rt=Math.pow(2,-nt),$=Math.floor(P.image.width*rt),yt=Math.floor(P.image.height*rt),Et=j!==null?j.x:0,Dt=j!==null?j.y:0;Rt.setTexture2D(P,0),b.copyTexSubImage2D(b.TEXTURE_2D,nt,0,0,Et,Dt,$,yt),ot.unbindTexture()},this.copyTextureToTexture=function(P,j,nt=null,rt=null,$=0){P.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture function signature has changed."),rt=arguments[0]||null,P=arguments[1],j=arguments[2],$=arguments[3]||0,nt=null);let yt,Et,Dt,Ut,Gt,Wt;nt!==null?(yt=nt.max.x-nt.min.x,Et=nt.max.y-nt.min.y,Dt=nt.min.x,Ut=nt.min.y):(yt=P.image.width,Et=P.image.height,Dt=0,Ut=0),rt!==null?(Gt=rt.x,Wt=rt.y):(Gt=0,Wt=0);const zt=qt.convert(j.format),he=qt.convert(j.type);Rt.setTexture2D(j,0),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,j.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,j.unpackAlignment);const Re=b.getParameter(b.UNPACK_ROW_LENGTH),Ce=b.getParameter(b.UNPACK_IMAGE_HEIGHT),_n=b.getParameter(b.UNPACK_SKIP_PIXELS),ue=b.getParameter(b.UNPACK_SKIP_ROWS),Nt=b.getParameter(b.UNPACK_SKIP_IMAGES),Je=P.isCompressedTexture?P.mipmaps[$]:P.image;b.pixelStorei(b.UNPACK_ROW_LENGTH,Je.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,Je.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Dt),b.pixelStorei(b.UNPACK_SKIP_ROWS,Ut),P.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,$,Gt,Wt,yt,Et,zt,he,Je.data):P.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,$,Gt,Wt,Je.width,Je.height,zt,Je.data):b.texSubImage2D(b.TEXTURE_2D,$,Gt,Wt,yt,Et,zt,he,Je),b.pixelStorei(b.UNPACK_ROW_LENGTH,Re),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,Ce),b.pixelStorei(b.UNPACK_SKIP_PIXELS,_n),b.pixelStorei(b.UNPACK_SKIP_ROWS,ue),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Nt),$===0&&j.generateMipmaps&&b.generateMipmap(b.TEXTURE_2D),ot.unbindTexture()},this.copyTextureToTexture3D=function(P,j,nt=null,rt=null,$=0){P.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),nt=arguments[0]||null,rt=arguments[1]||null,P=arguments[2],j=arguments[3],$=arguments[4]||0);let yt,Et,Dt,Ut,Gt,Wt,zt,he,Re;const Ce=P.isCompressedTexture?P.mipmaps[$]:P.image;nt!==null?(yt=nt.max.x-nt.min.x,Et=nt.max.y-nt.min.y,Dt=nt.max.z-nt.min.z,Ut=nt.min.x,Gt=nt.min.y,Wt=nt.min.z):(yt=Ce.width,Et=Ce.height,Dt=Ce.depth,Ut=0,Gt=0,Wt=0),rt!==null?(zt=rt.x,he=rt.y,Re=rt.z):(zt=0,he=0,Re=0);const _n=qt.convert(j.format),ue=qt.convert(j.type);let Nt;if(j.isData3DTexture)Rt.setTexture3D(j,0),Nt=b.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)Rt.setTexture2DArray(j,0),Nt=b.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,j.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,j.unpackAlignment);const Je=b.getParameter(b.UNPACK_ROW_LENGTH),fe=b.getParameter(b.UNPACK_IMAGE_HEIGHT),kn=b.getParameter(b.UNPACK_SKIP_PIXELS),fs=b.getParameter(b.UNPACK_SKIP_ROWS),yn=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,Ce.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,Ce.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Ut),b.pixelStorei(b.UNPACK_SKIP_ROWS,Gt),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Wt),P.isDataTexture||P.isData3DTexture?b.texSubImage3D(Nt,$,zt,he,Re,yt,Et,Dt,_n,ue,Ce.data):j.isCompressedArrayTexture?b.compressedTexSubImage3D(Nt,$,zt,he,Re,yt,Et,Dt,_n,Ce.data):b.texSubImage3D(Nt,$,zt,he,Re,yt,Et,Dt,_n,ue,Ce),b.pixelStorei(b.UNPACK_ROW_LENGTH,Je),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,fe),b.pixelStorei(b.UNPACK_SKIP_PIXELS,kn),b.pixelStorei(b.UNPACK_SKIP_ROWS,fs),b.pixelStorei(b.UNPACK_SKIP_IMAGES,yn),$===0&&j.generateMipmaps&&b.generateMipmap(Nt),ot.unbindTexture()},this.initRenderTarget=function(P){xt.get(P).__webglFramebuffer===void 0&&Rt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Rt.setTextureCube(P,0):P.isData3DTexture?Rt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Rt.setTexture2DArray(P,0):Rt.setTexture2D(P,0),ot.unbindTexture()},this.resetState=function(){F=0,C=0,I=null,ot.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===yc?"display-p3":"srgb",e.unpackColorSpace=pe.workingColorSpace===ga?"display-p3":"srgb"}}class Ac{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Tt(t),this.near=e,this.far=n}clone(){return new Ac(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class wf extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Te,this.environmentIntensity=1,this.environmentRotation=new Te,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Jh=new T,Qh=new se,tu=new se,O1=new T,eu=new It,bo=new T,tl=new Wi,nu=new It,el=new va;class k1 extends Ot{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=rh,this.bindMatrix=new It,this.bindMatrixInverse=new It,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,bo),this.boundingBox.expandByPoint(bo)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,bo),this.boundingSphere.expandByPoint(bo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tl.copy(this.boundingSphere),tl.applyMatrix4(i),t.ray.intersectsSphere(tl)!==!1&&(nu.copy(i).invert(),el.copy(t.ray).applyMatrix4(nu),!(this.boundingBox!==null&&el.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,el)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new se,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===rh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Qh.fromBufferAttribute(i.attributes.skinIndex,t),tu.fromBufferAttribute(i.attributes.skinWeight,t),Jh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const a=tu.getComponent(s);if(a!==0){const o=Qh.getComponent(s);eu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(O1.copy(Jh).applyMatrix4(eu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Ql extends xe{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Rc extends $e{constructor(t=null,e=1,n=1,i,s,a,o,l,c=cn,h=cn,u,f){super(null,a,o,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const iu=new It,B1=new It;class Cc{constructor(t=[],e=[]){this.uuid=vi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new It)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new It;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=t.length;s<a;s++){const o=t[s]?t[s].matrixWorld:B1;iu.multiplyMatrices(o,e[s]),iu.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Cc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Rc(e,t,t,Tn,Yn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let a=e[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Ql),this.bones.push(a),this.boneInverses.push(new It().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const a=e[i];t.bones.push(a.uuid);const o=n[i];t.boneInverses.push(o.toArray())}return t}}class ta extends sn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ps=new It,su=new It,To=[],ru=new Fn,z1=new It,ur=new Ot,fr=new Wi;class ea extends Ot{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ta(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,z1)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ps),ru.copy(t.boundingBox).applyMatrix4(Ps),this.boundingBox.union(ru)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ps),fr.copy(t.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ur.geometry=this.geometry,ur.material=this.material,ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(n),t.ray.intersectsSphere(fr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ps),su.multiplyMatrices(n,Ps),ur.matrixWorld=su,ur.raycast(t,To);for(let a=0,o=To.length;a<o;a++){const l=To[a];l.instanceId=s,l.object=this,e.push(l)}To.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ta(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rc(new Float32Array(i*this.count),i,this.count,pc,Yn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Pc extends Xi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const na=new T,ia=new T,ou=new It,dr=new va,Eo=new Wi,nl=new T,au=new T;class bf extends xe{constructor(t=new ge,e=new Pc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)na.fromBufferAttribute(e,i-1),ia.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=na.distanceTo(ia);t.setAttribute("lineDistance",new Bt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(i),Eo.radius+=s,t.ray.intersectsSphere(Eo)===!1)return;ou.copy(i).invert(),dr.copy(t.ray).applyMatrix4(ou);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=d,p=m-1;v<p;v+=c){const g=h.getX(v),_=h.getX(v+1),x=Ao(this,t,dr,l,g,_);x&&e.push(x)}if(this.isLineLoop){const v=h.getX(m-1),p=h.getX(d),g=Ao(this,t,dr,l,v,p);g&&e.push(g)}}else{const d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let v=d,p=m-1;v<p;v+=c){const g=Ao(this,t,dr,l,v,v+1);g&&e.push(g)}if(this.isLineLoop){const v=Ao(this,t,dr,l,m-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ao(r,t,e,n,i,s){const a=r.geometry.attributes.position;if(na.fromBufferAttribute(a,i),ia.fromBufferAttribute(a,s),e.distanceSqToSegment(na,ia,nl,au)>n)return;nl.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(nl);if(!(l<t.near||l>t.far))return{distance:l,point:au.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,object:r}}class qn extends $e{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class On{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);const h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),o=this.getPoint(s),l=e||(a.isVector2?new mt:new T);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new T,i=[],s=[],a=[],o=new T,l=new It;for(let d=0;d<=t;d++){const m=d/t;i[d]=this.getTangentAt(m,new T)}s[0]=new T,a[0]=new T;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Ze(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(Ze(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(d=-d);for(let m=1;m<=t;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),a[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ic extends On{constructor(t=0,e=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new mt){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class H1 extends Ic{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Lc(){let r=0,t=0,e=0,n=0;function i(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let f=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(s){const a=s*s,o=a*s;return r+t*s+e*a+n*o}}}const Ro=new T,il=new Lc,sl=new Lc,rl=new Lc;class Tf extends On{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new T){const n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%s]:(Ro.subVectors(i[0],i[1]).add(i[0]),c=Ro);const u=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(Ro.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Ro),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),il.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,v,p),sl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,v,p),rl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,v,p)}else this.curveType==="catmullrom"&&(il.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),sl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),rl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(il.calc(l),sl.calc(l),rl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new T().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function lu(r,t,e,n,i){const s=(n-t)*.5,a=(i-e)*.5,o=r*r,l=r*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*r+e}function V1(r,t){const e=1-r;return e*e*t}function G1(r,t){return 2*(1-r)*r*t}function W1(r,t){return r*r*t}function Tr(r,t,e,n){return V1(r,t)+G1(r,e)+W1(r,n)}function X1(r,t){const e=1-r;return e*e*e*t}function Y1(r,t){const e=1-r;return 3*e*e*r*t}function q1(r,t){return 3*(1-r)*r*r*t}function j1(r,t){return r*r*r*t}function Er(r,t,e,n,i){return X1(r,t)+Y1(r,e)+q1(r,n)+j1(r,i)}class Ef extends On{constructor(t=new mt,e=new mt,n=new mt,i=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new mt){const n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Er(t,i.x,s.x,a.x,o.x),Er(t,i.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Z1 extends On{constructor(t=new T,e=new T,n=new T,i=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new T){const n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Er(t,i.x,s.x,a.x,o.x),Er(t,i.y,s.y,a.y,o.y),Er(t,i.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Af extends On{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $1 extends On{constructor(t=new T,e=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new T){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new T){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rf extends On{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(Tr(t,i.x,s.x,a.x),Tr(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cf extends On{constructor(t=new T,e=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new T){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(Tr(t,i.x,s.x,a.x),Tr(t,i.y,s.y,a.y),Tr(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Pf extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){const n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(lu(o,l.x,c.x,h.x,u.x),lu(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new mt().fromArray(i))}return this}}var sa=Object.freeze({__proto__:null,ArcCurve:H1,CatmullRomCurve3:Tf,CubicBezierCurve:Ef,CubicBezierCurve3:Z1,EllipseCurve:Ic,LineCurve:Af,LineCurve3:$1,QuadraticBezierCurve:Rf,QuadraticBezierCurve3:Cf,SplineCurve:Pf});class K1 extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sa[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const a=s[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new sa[i.type]().fromJSON(i))}return this}}class ra extends K1{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Af(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new Rf(this.currentPoint.clone(),new mt(t,e),new mt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,a){const o=new Ef(this.currentPoint.clone(),new mt(t,e),new mt(n,i),new mt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Pf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,s,a),this}absarc(t,e,n,i,s,a){return this.absellipse(t,e,n,n,i,s,a),this}ellipse(t,e,n,i,s,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,a,o,l),this}absellipse(t,e,n,i,s,a,o,l){const c=new Ic(t,e,n,i,s,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Dc extends ge{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ze(i,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],h=1/e,u=new T,f=new mt,d=new T,m=new T,v=new T;let p=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-p,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:p=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let _=0;_<=e;_++){const x=n+_*h*i,M=Math.sin(x),F=Math.cos(x);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*M,u.y=t[C].y,u.z=t[C].x*F,a.push(u.x,u.y,u.z),f.x=_/e,f.y=C/(t.length-1),o.push(f.x,f.y);const I=l[3*C+0]*M,H=l[3*C+1],S=l[3*C+0]*F;c.push(I,H,S)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){const M=x+_*t.length,F=M,C=M+t.length,I=M+t.length+1,H=M+1;s.push(F,C,H),s.push(I,H,C)}this.setIndex(s),this.setAttribute("position",new Bt(a,3)),this.setAttribute("uv",new Bt(o,2)),this.setAttribute("normal",new Bt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dc(t.points,t.segments,t.phiStart,t.phiLength)}}class Uc extends Dc{constructor(t=1,e=1,n=4,i=8){const s=new ra;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new Uc(t.radius,t.length,t.capSegments,t.radialSegments)}}class Nc extends ge{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],a=[],o=[],l=[],c=new T,h=new mt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(o,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class de extends ge{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],f=[],d=[];let m=0;const v=[],p=n/2;let g=0;_(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(d,2));function _(){const M=new T,F=new T;let C=0;const I=(e-t)/n;for(let H=0;H<=s;H++){const S=[],y=H/s,D=y*(e-t)+t;for(let Y=0;Y<=i;Y++){const Z=Y/i,it=Z*l+o,R=Math.sin(it),L=Math.cos(it);F.x=D*R,F.y=-y*n+p,F.z=D*L,u.push(F.x,F.y,F.z),M.set(R,I,L).normalize(),f.push(M.x,M.y,M.z),d.push(Z,1-y),S.push(m++)}v.push(S)}for(let H=0;H<i;H++)for(let S=0;S<s;S++){const y=v[S][H],D=v[S+1][H],Y=v[S+1][H+1],Z=v[S][H+1];h.push(y,D,Z),h.push(D,Y,Z),C+=6}c.addGroup(g,C,0),g+=C}function x(M){const F=m,C=new mt,I=new T;let H=0;const S=M===!0?t:e,y=M===!0?1:-1;for(let Y=1;Y<=i;Y++)u.push(0,p*y,0),f.push(0,y,0),d.push(.5,.5),m++;const D=m;for(let Y=0;Y<=i;Y++){const it=Y/i*l+o,R=Math.cos(it),L=Math.sin(it);I.x=S*L,I.y=p*y,I.z=S*R,u.push(I.x,I.y,I.z),f.push(0,y,0),C.x=R*.5+.5,C.y=L*.5*y+.5,d.push(C.x,C.y),m++}for(let Y=0;Y<i;Y++){const Z=F+Y,it=D+Y;M===!0?h.push(it,it+1,Z):h.push(it+1,it,Z),H+=3}c.addGroup(g,H,M===!0?1:2),g+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new de(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vi extends de{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Vi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fc extends ge{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Bt(s,3)),this.setAttribute("normal",new Bt(s.slice(),3)),this.setAttribute("uv",new Bt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const x=new T,M=new T,F=new T;for(let C=0;C<e.length;C+=3)d(e[C+0],x),d(e[C+1],M),d(e[C+2],F),l(x,M,F,_)}function l(_,x,M,F){const C=F+1,I=[];for(let H=0;H<=C;H++){I[H]=[];const S=_.clone().lerp(M,H/C),y=x.clone().lerp(M,H/C),D=C-H;for(let Y=0;Y<=D;Y++)Y===0&&H===C?I[H][Y]=S:I[H][Y]=S.clone().lerp(y,Y/D)}for(let H=0;H<C;H++)for(let S=0;S<2*(C-H)-1;S++){const y=Math.floor(S/2);S%2===0?(f(I[H][y+1]),f(I[H+1][y]),f(I[H][y])):(f(I[H][y+1]),f(I[H+1][y+1]),f(I[H+1][y]))}}function c(_){const x=new T;for(let M=0;M<s.length;M+=3)x.x=s[M+0],x.y=s[M+1],x.z=s[M+2],x.normalize().multiplyScalar(_),s[M+0]=x.x,s[M+1]=x.y,s[M+2]=x.z}function h(){const _=new T;for(let x=0;x<s.length;x+=3){_.x=s[x+0],_.y=s[x+1],_.z=s[x+2];const M=p(_)/2/Math.PI+.5,F=g(_)/Math.PI+.5;a.push(M,1-F)}m(),u()}function u(){for(let _=0;_<a.length;_+=6){const x=a[_+0],M=a[_+2],F=a[_+4],C=Math.max(x,M,F),I=Math.min(x,M,F);C>.9&&I<.1&&(x<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),F<.2&&(a[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function d(_,x){const M=_*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function m(){const _=new T,x=new T,M=new T,F=new T,C=new mt,I=new mt,H=new mt;for(let S=0,y=0;S<s.length;S+=9,y+=6){_.set(s[S+0],s[S+1],s[S+2]),x.set(s[S+3],s[S+4],s[S+5]),M.set(s[S+6],s[S+7],s[S+8]),C.set(a[y+0],a[y+1]),I.set(a[y+2],a[y+3]),H.set(a[y+4],a[y+5]),F.copy(_).add(x).add(M).divideScalar(3);const D=p(F);v(C,y+0,_,D),v(I,y+2,x,D),v(H,y+4,M,D)}}function v(_,x,M,F){F<0&&_.x===1&&(a[x]=_.x-1),M.x===0&&M.z===0&&(a[x]=F/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fc(t.vertices,t.indices,t.radius,t.details)}}class Jn extends ra{constructor(t){super(t),this.uuid=vi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new ra().fromJSON(i))}return this}}const J1={triangulate:function(r,t,e=2){const n=t&&t.length,i=n?t[0]*e:r.length;let s=If(r,0,i,e,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,f,d;if(n&&(s=ix(r,t,s,e)),r.length>80*e){o=c=r[0],l=h=r[1];for(let m=e;m<i;m+=e)u=r[m],f=r[m+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return Dr(s,a,e,o,l,d,0),a}};function If(r,t,e,n,i){let s,a;if(i===px(r,t,e,n)>0)for(s=t;s<e;s+=n)a=cu(s,r[s],r[s+1],a);else for(s=e-n;s>=t;s-=n)a=cu(s,r[s],r[s+1],a);return a&&_a(a,a.next)&&(Nr(a),a=a.next),a}function ls(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(_a(e,e.next)||Ee(e.prev,e,e.next)===0)){if(Nr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Dr(r,t,e,n,i,s,a){if(!r)return;!a&&s&&lx(r,n,i,s);let o=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?tx(r,n,i,s):Q1(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),Nr(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=ex(ls(r),t,e),Dr(r,t,e,n,i,s,2)):a===2&&nx(r,t,e,n,i,s):Dr(ls(r),t,e,n,i,s,1);break}}}function Q1(r){const t=r.prev,e=r,n=r.next;if(Ee(t,e,n)>=0)return!1;const i=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=i<s?i<a?i:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,f=i>s?i>a?i:a:s>a?s:a,d=o>l?o>c?o:c:l>c?l:c;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&zs(i,o,s,l,a,c,m.x,m.y)&&Ee(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function tx(r,t,e,n){const i=r.prev,s=r,a=r.next;if(Ee(i,s,a)>=0)return!1;const o=i.x,l=s.x,c=a.x,h=i.y,u=s.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,v=o>l?o>c?o:c:l>c?l:c,p=h>u?h>f?h:f:u>f?u:f,g=tc(d,m,t,e,n),_=tc(v,p,t,e,n);let x=r.prevZ,M=r.nextZ;for(;x&&x.z>=g&&M&&M.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=p&&x!==i&&x!==a&&zs(o,h,l,u,c,f,x.x,x.y)&&Ee(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=d&&M.x<=v&&M.y>=m&&M.y<=p&&M!==i&&M!==a&&zs(o,h,l,u,c,f,M.x,M.y)&&Ee(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=g;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=p&&x!==i&&x!==a&&zs(o,h,l,u,c,f,x.x,x.y)&&Ee(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=v&&M.y>=m&&M.y<=p&&M!==i&&M!==a&&zs(o,h,l,u,c,f,M.x,M.y)&&Ee(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ex(r,t,e){let n=r;do{const i=n.prev,s=n.next.next;!_a(i,s)&&Lf(i,n,n.next,s)&&Ur(i,s)&&Ur(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Nr(n),Nr(n.next),n=r=s),n=n.next}while(n!==r);return ls(n)}function nx(r,t,e,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ux(a,o)){let l=Df(a,o);a=ls(a,a.next),l=ls(l,l.next),Dr(a,t,e,n,i,s,0),Dr(l,t,e,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function ix(r,t,e,n){const i=[];let s,a,o,l,c;for(s=0,a=t.length;s<a;s++)o=t[s]*n,l=s<a-1?t[s+1]*n:r.length,c=If(r,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(hx(c));for(i.sort(sx),s=0;s<i.length;s++)e=rx(i[s],e);return e}function sx(r,t){return r.x-t.x}function rx(r,t){const e=ox(r,t);if(!e)return t;const n=Df(e,r);return ls(n,n.next),ls(e,e.next)}function ox(r,t){let e=t,n=-1/0,i;const s=r.x,a=r.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===s))return i}e=e.next}while(e!==t);if(!i)return null;const o=i,l=i.x,c=i.y;let h=1/0,u;e=i;do s>=e.x&&e.x>=l&&s!==e.x&&zs(a<c?s:n,a,l,c,a<c?n:s,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(s-e.x),Ur(e,r)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&ax(i,e)))&&(i=e,h=u)),e=e.next;while(e!==o);return i}function ax(r,t){return Ee(r.prev,r,t.prev)<0&&Ee(t.next,r,r.next)<0}function lx(r,t,e,n){let i=r;do i.z===0&&(i.z=tc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,cx(i)}function cx(r){let t,e,n,i,s,a,o,l,c=1;do{for(e=r,r=null,s=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,c*=2}while(a>1);return r}function tc(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function hx(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function zs(r,t,e,n,i,s,a,o){return(i-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(i-a)*(n-o)}function ux(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!fx(r,t)&&(Ur(r,t)&&Ur(t,r)&&dx(r,t)&&(Ee(r.prev,r,t.prev)||Ee(r,t.prev,t))||_a(r,t)&&Ee(r.prev,r,r.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function _a(r,t){return r.x===t.x&&r.y===t.y}function Lf(r,t,e,n){const i=Po(Ee(r,t,e)),s=Po(Ee(r,t,n)),a=Po(Ee(e,n,r)),o=Po(Ee(e,n,t));return!!(i!==s&&a!==o||i===0&&Co(r,e,t)||s===0&&Co(r,n,t)||a===0&&Co(e,r,n)||o===0&&Co(e,t,n))}function Co(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Po(r){return r>0?1:r<0?-1:0}function fx(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Lf(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Ur(r,t){return Ee(r.prev,r,r.next)<0?Ee(r,t,r.next)>=0&&Ee(r,r.prev,t)>=0:Ee(r,t,r.prev)<0||Ee(r,r.next,t)<0}function dx(r,t){let e=r,n=!1;const i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Df(r,t){const e=new ec(r.i,r.x,r.y),n=new ec(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function cu(r,t,e,n){const i=new ec(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Nr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function ec(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function px(r,t,e,n){let i=0;for(let s=t,a=e-n;s<e;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}class mi{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return mi.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];hu(t),uu(n,t);let a=t.length;e.forEach(hu);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,uu(n,e[l]);const o=J1.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function hu(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function uu(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class ir extends ge{constructor(t=new Jn([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new Bt(i,3)),this.setAttribute("uv",new Bt(s,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:mx;let x,M=!1,F,C,I,H;g&&(x=g.getSpacedPoints(h),M=!0,f=!1,F=g.computeFrenetFrames(h,!1),C=new T,I=new T,H=new T),f||(p=0,d=0,m=0,v=0);const S=o.extractPoints(c);let y=S.shape;const D=S.holes;if(!mi.isClockWise(y)){y=y.reverse();for(let b=0,q=D.length;b<q;b++){const tt=D[b];mi.isClockWise(tt)&&(D[b]=tt.reverse())}}const Z=mi.triangulateShape(y,D),it=y;for(let b=0,q=D.length;b<q;b++){const tt=D[b];y=y.concat(tt)}function R(b,q,tt){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),b.clone().addScaledVector(q,tt)}const L=y.length,N=Z.length;function G(b,q,tt){let lt,ot,Mt;const xt=b.x-q.x,Rt=b.y-q.y,z=tt.x-b.x,E=tt.y-b.y,st=xt*xt+Rt*Rt,pt=xt*E-Rt*z;if(Math.abs(pt)>Number.EPSILON){const dt=Math.sqrt(st),ft=Math.sqrt(z*z+E*E),kt=q.x-Rt/dt,bt=q.y+xt/dt,Ct=tt.x-E/ft,jt=tt.y+z/ft,vt=((Ct-kt)*E-(jt-bt)*z)/(xt*E-Rt*z);lt=kt+xt*vt-b.x,ot=bt+Rt*vt-b.y;const At=lt*lt+ot*ot;if(At<=2)return new mt(lt,ot);Mt=Math.sqrt(At/2)}else{let dt=!1;xt>Number.EPSILON?z>Number.EPSILON&&(dt=!0):xt<-Number.EPSILON?z<-Number.EPSILON&&(dt=!0):Math.sign(Rt)===Math.sign(E)&&(dt=!0),dt?(lt=-Rt,ot=xt,Mt=Math.sqrt(st)):(lt=xt,ot=Rt,Mt=Math.sqrt(st/2))}return new mt(lt/Mt,ot/Mt)}const J=[];for(let b=0,q=it.length,tt=q-1,lt=b+1;b<q;b++,tt++,lt++)tt===q&&(tt=0),lt===q&&(lt=0),J[b]=G(it[b],it[tt],it[lt]);const at=[];let et,ut=J.concat();for(let b=0,q=D.length;b<q;b++){const tt=D[b];et=[];for(let lt=0,ot=tt.length,Mt=ot-1,xt=lt+1;lt<ot;lt++,Mt++,xt++)Mt===ot&&(Mt=0),xt===ot&&(xt=0),et[lt]=G(tt[lt],tt[Mt],tt[xt]);at.push(et),ut=ut.concat(et)}for(let b=0;b<p;b++){const q=b/p,tt=d*Math.cos(q*Math.PI/2),lt=m*Math.sin(q*Math.PI/2)+v;for(let ot=0,Mt=it.length;ot<Mt;ot++){const xt=R(it[ot],J[ot],lt);V(xt.x,xt.y,-tt)}for(let ot=0,Mt=D.length;ot<Mt;ot++){const xt=D[ot];et=at[ot];for(let Rt=0,z=xt.length;Rt<z;Rt++){const E=R(xt[Rt],et[Rt],lt);V(E.x,E.y,-tt)}}}const gt=m+v;for(let b=0;b<L;b++){const q=f?R(y[b],ut[b],gt):y[b];M?(I.copy(F.normals[0]).multiplyScalar(q.x),C.copy(F.binormals[0]).multiplyScalar(q.y),H.copy(x[0]).add(I).add(C),V(H.x,H.y,H.z)):V(q.x,q.y,0)}for(let b=1;b<=h;b++)for(let q=0;q<L;q++){const tt=f?R(y[q],ut[q],gt):y[q];M?(I.copy(F.normals[b]).multiplyScalar(tt.x),C.copy(F.binormals[b]).multiplyScalar(tt.y),H.copy(x[b]).add(I).add(C),V(H.x,H.y,H.z)):V(tt.x,tt.y,u/h*b)}for(let b=p-1;b>=0;b--){const q=b/p,tt=d*Math.cos(q*Math.PI/2),lt=m*Math.sin(q*Math.PI/2)+v;for(let ot=0,Mt=it.length;ot<Mt;ot++){const xt=R(it[ot],J[ot],lt);V(xt.x,xt.y,u+tt)}for(let ot=0,Mt=D.length;ot<Mt;ot++){const xt=D[ot];et=at[ot];for(let Rt=0,z=xt.length;Rt<z;Rt++){const E=R(xt[Rt],et[Rt],lt);M?V(E.x,E.y+x[h-1].y,x[h-1].x+tt):V(E.x,E.y,u+tt)}}}w(),A();function w(){const b=i.length/3;if(f){let q=0,tt=L*q;for(let lt=0;lt<N;lt++){const ot=Z[lt];k(ot[2]+tt,ot[1]+tt,ot[0]+tt)}q=h+p*2,tt=L*q;for(let lt=0;lt<N;lt++){const ot=Z[lt];k(ot[0]+tt,ot[1]+tt,ot[2]+tt)}}else{for(let q=0;q<N;q++){const tt=Z[q];k(tt[2],tt[1],tt[0])}for(let q=0;q<N;q++){const tt=Z[q];k(tt[0]+L*h,tt[1]+L*h,tt[2]+L*h)}}n.addGroup(b,i.length/3-b,0)}function A(){const b=i.length/3;let q=0;B(it,q),q+=it.length;for(let tt=0,lt=D.length;tt<lt;tt++){const ot=D[tt];B(ot,q),q+=ot.length}n.addGroup(b,i.length/3-b,1)}function B(b,q){let tt=b.length;for(;--tt>=0;){const lt=tt;let ot=tt-1;ot<0&&(ot=b.length-1);for(let Mt=0,xt=h+p*2;Mt<xt;Mt++){const Rt=L*Mt,z=L*(Mt+1),E=q+lt+Rt,st=q+ot+Rt,pt=q+ot+z,dt=q+lt+z;O(E,st,pt,dt)}}}function V(b,q,tt){l.push(b),l.push(q),l.push(tt)}function k(b,q,tt){W(b),W(q),W(tt);const lt=i.length/3,ot=_.generateTopUV(n,i,lt-3,lt-2,lt-1);K(ot[0]),K(ot[1]),K(ot[2])}function O(b,q,tt,lt){W(b),W(q),W(lt),W(q),W(tt),W(lt);const ot=i.length/3,Mt=_.generateSideWallUV(n,i,ot-6,ot-3,ot-2,ot-1);K(Mt[0]),K(Mt[1]),K(Mt[3]),K(Mt[1]),K(Mt[2]),K(Mt[3])}function W(b){i.push(l[b*3+0]),i.push(l[b*3+1]),i.push(l[b*3+2])}function K(b){s.push(b.x),s.push(b.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return gx(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,a=t.shapes.length;s<a;s++){const o=e[t.shapes[s]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new sa[i.type]().fromJSON(i)),new ir(n,t.options)}}const mx={generateTopUV:function(r,t,e,n,i){const s=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new mt(s,a),new mt(o,l),new mt(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],m=t[i*3+2],v=t[s*3],p=t[s*3+1],g=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new mt(a,1-l),new mt(c,1-u),new mt(f,1-m),new mt(v,1-g)]:[new mt(o,1-l),new mt(h,1-u),new mt(d,1-m),new mt(p,1-g)]}};function gx(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Fr extends Fc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fr(t.radius,t.detail)}}class Oc extends ge{constructor(t=.5,e=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let u=t;const f=(e-t)/i,d=new T,m=new mt;for(let v=0;v<=i;v++){for(let p=0;p<=n;p++){const g=s+p/n*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let v=0;v<i;v++){const p=v*(n+1);for(let g=0;g<n;g++){const _=g+p,x=_,M=_+n+1,F=_+n+2,C=_+1;o.push(x,M,C),o.push(M,F,C)}}this.setIndex(o),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Zr extends ge{constructor(t=new Jn([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],s=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Bt(i,3)),this.setAttribute("normal",new Bt(s,3)),this.setAttribute("uv",new Bt(a,2));function c(h){const u=i.length/3,f=h.extractPoints(e);let d=f.shape;const m=f.holes;mi.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=m.length;p<g;p++){const _=m[p];mi.isClockWise(_)===!0&&(m[p]=_.reverse())}const v=mi.triangulateShape(d,m);for(let p=0,g=m.length;p<g;p++){const _=m[p];d=d.concat(_)}for(let p=0,g=d.length;p<g;p++){const _=d[p];i.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let p=0,g=v.length;p<g;p++){const _=v[p],x=_[0]+u,M=_[1]+u,F=_[2]+u;n.push(x,M,F),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return vx(e,t)}static fromJSON(t,e){const n=[];for(let i=0,s=t.shapes.length;i<s;i++){const a=e[t.shapes[i]];n.push(a)}return new Zr(n,t.curveSegments)}}function vx(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){const i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}class hn extends ge{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new T,f=new T,d=[],m=[],v=[],p=[];for(let g=0;g<=n;g++){const _=[],x=g/n;let M=0;g===0&&a===0?M=.5/e:g===n&&l===Math.PI&&(M=-.5/e);for(let F=0;F<=e;F++){const C=F/e;u.x=-t*Math.cos(i+C*s)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(i+C*s)*Math.sin(a+x*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(C+M,1-x),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){const x=h[g][_+1],M=h[g][_],F=h[g+1][_],C=h[g+1][_+1];(g!==0||a>0)&&d.push(x,M,C),(g!==n-1||l<Math.PI)&&d.push(M,F,C)}this.setIndex(d),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class sr extends ge{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new T,u=new T,f=new T;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){const v=m/i*s,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(v),u.y=(t+e*Math.cos(p))*Math.sin(v),u.z=e*Math.sin(p),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){const v=(i+1)*d+m-1,p=(i+1)*(d-1)+m-1,g=(i+1)*(d-1)+m,_=(i+1)*d+m;a.push(v,p,_),a.push(p,g,_)}this.setIndex(a),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ya extends ge{constructor(t=new Cf(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};const a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new T,l=new T,c=new mt;let h=new T;const u=[],f=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(d,2));function v(){for(let x=0;x<e;x++)p(x);p(s===!1?e:0),_(),g()}function p(x){h=t.getPointAt(x/e,h);const M=a.normals[x],F=a.binormals[x];for(let C=0;C<=i;C++){const I=C/i*Math.PI*2,H=Math.sin(I),S=-Math.cos(I);l.x=S*M.x+H*F.x,l.y=S*M.y+H*F.y,l.z=S*M.z+H*F.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let x=1;x<=e;x++)for(let M=1;M<=i;M++){const F=(i+1)*(x-1)+(M-1),C=(i+1)*x+(M-1),I=(i+1)*x+M,H=(i+1)*(x-1)+M;m.push(F,C,H),m.push(C,I,H)}}function _(){for(let x=0;x<=e;x++)for(let M=0;M<=i;M++)c.x=x/e,c.y=M/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ya(new sa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ht extends Xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Te,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ol extends Xi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Tt(16777215),this.specular=new Tt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Te,this.combine=da,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class oa extends Xi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Te,this.combine=da,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function Io(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function xx(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function _x(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function fu(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){const o=e[s]*t;for(let l=0;l!==t;++l)i[a++]=r[o+l]}return i}function Uf(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(t.push(s.time),e.push.apply(e,a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(t.push(s.time),a.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(t.push(s.time),e.push(a)),s=r[i++];while(s!==void 0)}class Ma{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=s)){const o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break e}a=n,n=0;break n}break t}for(;n<a;){const o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class yx extends Ma{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Os,endingEnd:Os}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,a=t+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ks:s=t,o=2*e-n;break;case Zo:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ks:a=t,l=2*n-e;break;case Zo:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),v=m*m,p=v*m,g=-f*p+2*f*v-f*m,_=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*m+1,x=(-1-d)*p+(1.5+d)*v+.5*m,M=d*p-d*v;for(let F=0;F!==o;++F)s[F]=g*a[h+F]+_*a[c+F]+x*a[l+F]+M*a[u+F];return s}}class Nf extends Ma{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*u+a[l+f]*h;return s}}class Mx extends Ma{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Qn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Io(e,this.TimeBufferType),this.values=Io(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Io(t.times,Array),values:Io(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Mx(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yx(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case jo:e=this.InterpolantFactoryMethodDiscrete;break;case $l:e=this.InterpolantFactoryMethodLinear;break;case Ra:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jo;case this.InterpolantFactoryMethodLinear:return $l;case this.InterpolantFactoryMethodSmooth:return Ra}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&xx(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ra,s=t.length-1;let a=1;for(let o=1;o<s;++o){let l=!1;const c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{const u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){const v=e[u+m];if(v!==e[f+m]||v!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];const u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=$l;class rr extends Qn{constructor(t,e,n){super(t,e,n)}}rr.prototype.ValueTypeName="bool";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=jo;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;class Ff extends Qn{}Ff.prototype.ValueTypeName="color";class Or extends Qn{}Or.prototype.ValueTypeName="number";class Sx extends Ma{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e);let c=t*o;for(let h=c+o;c!==h;c+=4)be.slerpFlat(s,0,a,c-o,a,c,l);return s}}class Js extends Qn{InterpolantFactoryMethodLinear(t){return new Sx(this.times,this.values,this.getValueSize(),t)}}Js.prototype.ValueTypeName="quaternion";Js.prototype.InterpolantFactoryMethodSmooth=void 0;class or extends Qn{constructor(t,e,n){super(t,e,n)}}or.prototype.ValueTypeName="string";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=jo;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;class kr extends Qn{}kr.prototype.ValueTypeName="vector";class nc{constructor(t="",e=-1,n=[],i=_c){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=vi(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(bx(n[a]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,a=n.length;s!==a;++s)e.push(Qn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);const h=_x(l);l=fu(l,1,h),c=fu(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Or(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){const c=t[o],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,m,v){if(d.length!==0){const p=[],g=[];Uf(d,p,g,m),p.length!==0&&v.push(new u(f,p,g))}},i=[],s=t.name||"default",a=t.fps||30,o=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let v=0;v<f[m].morphTargets.length;v++)d[f[m].morphTargets[v]]=-1;for(const v in d){const p=[],g=[];for(let _=0;_!==f[m].morphTargets.length;++_){const x=f[m];p.push(x.time),g.push(x.morphTarget===v?1:0)}i.push(new Or(".morphTargetInfluence["+v+"]",p,g))}l=d.length*a}else{const d=".bones["+e[u].name+"]";n(kr,d+".position",f,"pos",i),n(Js,d+".quaternion",f,"rot",i),n(kr,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function wx(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Or;case"vector":case"vector2":case"vector3":case"vector4":return kr;case"color":return Ff;case"quaternion":return Js;case"bool":case"boolean":return rr;case"string":return or}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function bx(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=wx(r.type);if(r.times===void 0){const e=[],n=[];Uf(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const aa={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Tx{constructor(t,e,n){const i=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}}const Ex=new Tx;class cs{constructor(t){this.manager=t!==void 0?t:Ex,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}cs.DEFAULT_MATERIAL_NAME="__DEFAULT";const ai={};class Ax extends Error{constructor(t,e){super(t),this.response=e}}class Rx extends cs{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=aa.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(ai[t]!==void 0){ai[t].push({onLoad:e,onProgress:n,onError:i});return}ai[t]=[],ai[t].push({onLoad:e,onProgress:n,onError:i});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=ai[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0;let v=0;const p=new ReadableStream({start(g){_();function _(){u.read().then(({done:x,value:M})=>{if(x)g.close();else{v+=M.byteLength;const F=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let C=0,I=h.length;C<I;C++){const H=h[C];H.onProgress&&H.onProgress(F)}g.enqueue(M),_()}},x=>{g.error(x)})}}});return new Response(p)}else throw new Ax(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{aa.add(t,c);const h=ai[t];delete ai[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=ai[t];if(h===void 0)throw this.manager.itemError(t),c;delete ai[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Cx extends cs{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=aa.get(t);if(a!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0),a;const o=Lr("img");function l(){h(),aa.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(t),o.src=t,o}}class Of extends cs{constructor(t){super(t)}load(t,e,n,i){const s=new $e,a=new Cx(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class $r extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Px extends $r{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const al=new It,du=new T,pu=new T;class kc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bc,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;du.setFromMatrixPosition(t.matrixWorld),e.position.copy(du),pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pu),e.updateMatrixWorld(),al.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(al),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(al)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ix extends kc{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=$s*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Lx extends $r{constructor(t,e,n=0,i=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Ix}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const mu=new It,pr=new T,ll=new T;class Dx extends kc{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new mt(4,2),this._viewportCount=6,this._viewports=[new se(2,1,1,1),new se(0,1,1,1),new se(3,1,1,1),new se(1,1,1,1),new se(3,0,1,1),new se(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),pr.setFromMatrixPosition(t.matrixWorld),n.position.copy(pr),ll.copy(n.position),ll.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ll),n.updateMatrixWorld(),i.makeTranslation(-pr.x,-pr.y,-pr.z),mu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mu)}}class Br extends $r{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Dx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ux extends kc{constructor(){super(new Tc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kf extends $r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new Ux}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Nx extends $r{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Fx{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Ox extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class kx{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=gu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=gu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function gu(){return(typeof performance>"u"?Date:performance).now()}class Bx{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,s,a;switch(e){case"quaternion":i=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,s=t*i+i;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[s+o]=n[o];a=e}else{a+=e;const o=e/a;this._mixBufferRegion(n,s,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-s,e)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let s=n,a=i;s!==a;++s)e[s]=e[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,s){if(i>=.5)for(let a=0;a!==s;++a)t[e+a]=t[n+a]}_slerp(t,e,n,i){be.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,s){const a=this._workIndex*s;be.multiplyQuaternionsFlat(t,a,t,e,t,n),be.slerpFlat(t,e,t,e,t,a,i)}_lerp(t,e,n,i,s){const a=1-i;for(let o=0;o!==s;++o){const l=e+o;t[l]=t[l]*a+t[n+o]*i}}_lerpAdditive(t,e,n,i,s){for(let a=0;a!==s;++a){const o=e+a;t[o]=t[o]+t[n+a]*i}}}const Bc="\\[\\]\\.:\\/",zx=new RegExp("["+Bc+"]","g"),zc="[^"+Bc+"]",Hx="[^"+Bc.replace("\\.","")+"]",Vx=/((?:WC+[\/:])*)/.source.replace("WC",zc),Gx=/(WCOD+)?/.source.replace("WCOD",Hx),Wx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zc),Xx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zc),Yx=new RegExp("^"+Vx+Gx+Wx+Xx+"$"),qx=["material","materials","bones","map"];class jx{constructor(t,e,n){const i=n||ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ae{constructor(t,e,n){this.path=e,this.parsedPath=n||ae.parseTrackName(e),this.node=ae.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new ae.Composite(t,e,n):new ae(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zx,"")}static parseTrackName(t){const e=Yx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);qx.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===e||o.uuid===e)return o;const l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=ae.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const a=t[i];if(a===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ae.Composite=jx;ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ae.prototype.GetterByBindingType=[ae.prototype._getValue_direct,ae.prototype._getValue_array,ae.prototype._getValue_arrayElement,ae.prototype._getValue_toArray];ae.prototype.SetterByBindingTypeAndVersioning=[[ae.prototype._setValue_direct,ae.prototype._setValue_direct_setNeedsUpdate,ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_array,ae.prototype._setValue_array_setNeedsUpdate,ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_arrayElement,ae.prototype._setValue_arrayElement_setNeedsUpdate,ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_fromArray,ae.prototype._setValue_fromArray_setNeedsUpdate,ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Zx{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const s=e.tracks,a=s.length,o=new Array(a),l={endingStart:Os,endingEnd:Os};for(let c=0;c!==a;++c){const h=s[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=xc,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const i=this._clip.duration,s=t._clip.duration,a=s/i,o=i/s;t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,s=i.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}const s=this._startTime;if(s!==null){const l=(t-s)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);const a=this._updateTime(e),o=this._updateWeight(t);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case ep:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case _c:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,s=this._loopCount;const a=n===tp;if(t===0)return s===-1?i:a&&(s&1)===1?e-i:i;if(n===Sr){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(s===-1&&(t>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=e||i<0){const o=Math.floor(i/e);i-=e*o,s+=Math.abs(o);const l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){const c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(s&1)===1)return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=ks,i.endingEnd=ks):(t?i.endingStart=this.zeroSlopeAtStart?ks:Os:i.endingStart=Zo,e?i.endingEnd=this.zeroSlopeAtEnd?ks:Os:i.endingEnd=Zo)}_scheduleFading(t,e,n){const i=this._mixer,s=i.time;let a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=s,l[0]=e,o[1]=s+t,l[1]=n,this}}const $x=new Float32Array(1);class Bf extends us{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,s=i.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){const f=i[u],d=f.name;let m=h[d];if(m!==void 0)++m.referenceCount,a[u]=m;else{if(m=a[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,d));continue}const v=e&&e._propertyBindings[u].binding.parsedPath;m=new Bx(ae.create(n,d,v),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,d),a[u]=m}o[u].resultBuffer=m.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,i=t._clip.uuid,s=this._actionsByClip[i];this._bindAction(t,s&&s.knownActions[0]),this._addInactiveAction(t,i,n)}const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,s=this._actionsByClip;let a=s[e];if(a===void 0)a={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,s[e]=a;else{const o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=i.length,i.push(t),a.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const s=t._clip.uuid,a=this._actionsByClip,o=a[s],l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;const u=o.actionByRoot,f=(t._localRoot||this._root).uuid;delete u[f],l.length===0&&delete a[s],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,s=this._bindings;let a=i[e];a===void 0&&(a={},i[e]=a),a[n]=t,t._cacheIndex=s.length,s.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete o[s],Object.keys(o).length===0&&delete a[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new Nf(new Float32Array(2),new Float32Array(2),1,$x),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,s=e[i];t.__cacheIndex=i,e[i]=t,s.__cacheIndex=n,e[n]=s}clipAction(t,e,n){const i=e||this._root,s=i.uuid;let a=typeof t=="string"?nc.findByName(i,t):t;const o=a!==null?a.uuid:t,l=this._actionsByClip[o];let c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=_c),l!==void 0){const u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const h=new Zx(this,a,e,n);return this._bindAction(h,c),this._addInactiveAction(h,o,s),h}existingAction(t,e){const n=e||this._root,i=n.uuid,s=typeof t=="string"?nc.findByName(n,t):t,a=s?s.uuid:t,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,s=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,s,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const a=s.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,l=o[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,s=i[e];if(s!==void 0)for(const a in s){const o=s[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const vu=new It;class zf{constructor(t,e,n=0,i=1/0){this.ray=new va(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Sc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vu),this}intersectObject(t,e=!0,n=[]){return ic(t,this,n,e),n.sort(xu),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)ic(t[i],this,n,e);return n.sort(xu),n}}function xu(r,t){return r.distance-t.distance}function ic(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let a=0,o=s.length;a<o;a++)ic(s[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cc);const _u=(r,t)=>Math.max(-t,Math.min(t,r)),Hf="ns_mouse";function Kx(){try{return localStorage.getItem(Hf)==="free"}catch{return!1}}class Jx{constructor(t){this.lockTarget=t,this.keys=new Set,this.pressed=new Set,this.mouseDX=0,this.mouseDY=0,this.fireHeld=!1,this.aimHeld=!1,this.locked=!1,this.freeMouse=!1,this.preferFree=Kx(),this.everLocked=!1,this.lockErrors=0,this.cursorX=-1,this.cursorY=-1,this.touchMove={x:0,z:0},this.orbitToggle=!1,window.addEventListener("keydown",e=>{e.code==="Space"&&e.preventDefault(),this.keys.has(e.code)||this.pressed.add(e.code),this.keys.add(e.code)}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("mousemove",e=>{const n=this.cursorX,i=this.cursorY;if(this.cursorX=e.clientX,this.cursorY=e.clientY,!this.locked&&!this.freeMouse)return;let s=e.movementX,a=e.movementY;!this.locked&&s===0&&a===0&&n>=0&&(s=e.clientX-n,a=e.clientY-i);const o=this.locked?1/0:200;this.mouseDX+=_u(s,o),this.mouseDY+=_u(a,o)}),window.addEventListener("mouseout",e=>{e.relatedTarget||(this.cursorX=this.cursorY=-1)}),window.addEventListener("blur",()=>{this.cursorX=this.cursorY=-1}),window.addEventListener("mousedown",e=>{!this.locked&&!this.freeMouse||(e.button===0&&(this.fireHeld=!0),e.button===2&&(this.aimHeld=!0))}),window.addEventListener("mouseup",e=>{e.button===0&&(this.fireHeld=!1),e.button===2&&(this.aimHeld=!1)}),window.addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===this.lockTarget,this.locked?(this.everLocked=!0,this.lockErrors=0,this.freeMouse=!1):(this.fireHeld=!1,this.aimHeld=!1,this.keys.clear())}),document.addEventListener("pointerlockerror",()=>{this.lockErrors++,(!this.everLocked||this.lockErrors>=2)&&this.enableFreeMouse()})}enableFreeMouse(){this.freeMouse=!0,this.lockTarget.style.cursor="crosshair"}setPreferFree(t){this.preferFree=t;try{localStorage.setItem(Hf,t?"free":"lock")}catch{}t?(document.pointerLockElement&&document.exitPointerLock(),this.enableFreeMouse()):(this.freeMouse=!1,this.lockErrors=0,this.lockTarget.style.cursor="")}edgeTurn(){if(!this.freeMouse||this.cursorX<0)return 0;const t=window.innerWidth,e=Math.max(24,t*.07);return this.cursorX<e?-(1-this.cursorX/e):this.cursorX>t-e?1-(t-this.cursorX)/e:0}isDown(t){return this.keys.has(t)}wasPressed(t){return this.pressed.has(t)}press(t){this.pressed.add(t)}endFrame(){this.pressed.clear(),this.mouseDX=0,this.mouseDY=0}async requestLock(){if(this.preferFree){this.enableFreeMouse();return}this.everLocked||window.setTimeout(()=>{!this.locked&&!this.everLocked&&!this.freeMouse&&this.enableFreeMouse()},600);try{await this.lockTarget.requestPointerLock()}catch{}}}const fa=class fa{constructor(t){this.scene=t,this.list=[],this.particles=[]}burst(t,e,n={}){const{count:i=8,speed:s=3,size:a=.055,up:o=1.6}=n;for(let l=0;l<i;l++){const c=new Ot(fa.unitBox,new En({color:e,transparent:!0,opacity:1}));c.scale.setScalar(a*(.7+Math.random()*.6)),c.position.copy(t),c.rotation.set(Math.random()*3,Math.random()*3,0),this.scene.add(c);const h=Math.random()*Math.PI*2,u=new T(Math.cos(h)*s*(.3+Math.random()*.7),o*(.4+Math.random()*.8),Math.sin(h)*s*(.3+Math.random()*.7)),f=.45+Math.random()*.35;this.particles.push({mesh:c,vel:u,ttl:f,life:f})}}tracer(t,e){const n=new ge().setFromPoints([t,e]),i=new Pc({color:16766345,transparent:!0,opacity:.85});this.add(new bf(n,i),.07,.85)}impact(t,e=16756838,n=.07){const i=new En({color:e,transparent:!0,opacity:.9}),s=new Ot(new hn(n,6,6),i);s.position.copy(t),this.add(s,.13,.9),this.burst(t,e,{count:4,speed:2.2,size:.03,up:1.2})}blood(t){const e=new En({color:9050642,transparent:!0,opacity:.9}),n=new Ot(new hn(.14,6,6),e);n.position.copy(t),this.add(n,.13,.9),this.burst(t,9050642,{count:9,speed:3.2,size:.06,up:1.8})}splash(t){const e=new En({color:10479858,transparent:!0,opacity:.9}),n=new Ot(new hn(.12,6,6),e);n.position.copy(t),this.add(n,.13,.9),this.burst(t,10479858,{count:7,speed:1.6,size:.045,up:3})}poof(t){this.burst(t,7043666,{count:10,speed:1.4,size:.07,up:1.2})}add(t,e,n){this.scene.add(t),this.list.push({obj:t,ttl:e,life:e,baseOpacity:n})}update(t){for(let e=this.list.length-1;e>=0;e--){const n=this.list[e];if(n.life-=t,n.life<=0){this.dispose(n),this.list.splice(e,1);continue}const i=n.obj.material;i.opacity=n.life/n.ttl*n.baseOpacity}for(let e=this.particles.length-1;e>=0;e--){const n=this.particles[e];if(n.life-=t,n.life<=0){this.scene.remove(n.mesh),n.mesh.material.dispose(),this.particles.splice(e,1);continue}n.vel.y-=9.8*t,n.mesh.position.addScaledVector(n.vel,t),n.mesh.position.y<.02&&n.vel.y<0&&(n.mesh.position.y=.02,n.vel.y*=-.35,n.vel.x*=.6,n.vel.z*=.6),n.mesh.material.opacity=n.life/n.ttl}}clear(){for(const t of this.list)this.dispose(t);this.list=[];for(const t of this.particles)this.scene.remove(t.mesh),t.mesh.material.dispose();this.particles=[]}dispose(t){this.scene.remove(t.obj);const e=t.obj;e.geometry.dispose(),e.material.dispose()}};fa.unitBox=new Ft(1,1,1);let sc=fa;class Qx{constructor(){this.ctx=null,this.master=null}ensure(){this.ctx||(this.ctx=new AudioContext,this.master=this.ctx.createGain(),this.master.gain.value=.32,this.master.connect(this.ctx.destination)),this.ctx.state==="suspended"&&this.ctx.resume()}get ready(){var t;return((t=this.ctx)==null?void 0:t.state)==="running"}env(t,e,n=0){if(!this.ctx||!this.master)return null;const i=this.ctx.createGain(),s=this.ctx.currentTime+n;return i.gain.setValueAtTime(1e-4,s),i.gain.linearRampToValueAtTime(e,s+.006),i.gain.exponentialRampToValueAtTime(1e-4,s+t),i.connect(this.master),i}noise(t){if(!this.ctx)return null;const e=Math.max(1,t*this.ctx.sampleRate|0),n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=n.getChannelData(0);for(let a=0;a<e;a++)i[a]=Math.random()*2-1;const s=this.ctx.createBufferSource();return s.buffer=n,s}osc(t,e,n,i,s,a=0){if(!this.ctx)return;const o=this.env(i,s,a);if(!o)return;const l=this.ctx.currentTime+a,c=this.ctx.createOscillator();c.type=t,c.frequency.setValueAtTime(e,l),c.frequency.exponentialRampToValueAtTime(Math.max(n,1),l+i),c.connect(o),c.start(l),c.stop(l+i+.05)}shot(){if(!this.ready||!this.ctx)return;const t=this.ctx.currentTime,e=this.noise(.14),n=this.env(.14,.8);if(e&&n){const i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(3200,t),i.frequency.exponentialRampToValueAtTime(400,t+.12),e.connect(i),i.connect(n),e.start(t)}this.osc("triangle",160,50,.1,.5)}reload(){this.ready&&(this.osc("square",950,700,.03,.25),this.osc("square",700,1100,.035,.25,.35))}groan(t){if(!this.ready||!this.ctx)return;const e=.7+Math.random()*.5,n=this.env(e,.3*t);if(!n)return;const i=this.ctx.currentTime,s=this.ctx.createOscillator();s.type="sawtooth",s.frequency.setValueAtTime(80+Math.random()*30,i),s.frequency.linearRampToValueAtTime(60+Math.random()*20,i+e);const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.value=350;const o=this.ctx.createOscillator();o.frequency.value=4+Math.random()*3;const l=this.ctx.createGain();l.gain.value=10,o.connect(l),l.connect(s.frequency),s.connect(a),a.connect(n),s.start(i),o.start(i),s.stop(i+e+.05),o.stop(i+e+.05)}bite(){if(!this.ready||!this.ctx)return;const t=this.noise(.08),e=this.env(.08,.45);if(!t||!e)return;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=900,t.connect(n),n.connect(e),t.start(),this.osc("square",260,140,.15,.2)}pickup(){this.ready&&(this.osc("sine",520,780,.12,.25),this.osc("sine",780,1040,.14,.22,.1))}sting(){this.ready&&(this.osc("sine",440,440,.15,.22),this.osc("sine",660,660,.2,.22,.16))}death(){this.ready&&this.osc("sawtooth",200,55,.9,.35)}}/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var Nn=Uint8Array,Hs=Uint16Array,t_=Int32Array,Vf=new Nn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Gf=new Nn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),e_=new Nn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Wf=function(r,t){for(var e=new Hs(31),n=0;n<31;++n)e[n]=t+=1<<r[n-1];for(var i=new t_(e[30]),n=1;n<30;++n)for(var s=e[n];s<e[n+1];++s)i[s]=s-e[n]<<5|n;return{b:e,r:i}},Xf=Wf(Vf,2),Yf=Xf.b,n_=Xf.r;Yf[28]=258,n_[258]=28;var i_=Wf(Gf,0),s_=i_.b,rc=new Hs(32768);for(var Me=0;Me<32768;++Me){var Ti=(Me&43690)>>1|(Me&21845)<<1;Ti=(Ti&52428)>>2|(Ti&13107)<<2,Ti=(Ti&61680)>>4|(Ti&3855)<<4,rc[Me]=((Ti&65280)>>8|(Ti&255)<<8)>>1}var Ar=function(r,t,e){for(var n=r.length,i=0,s=new Hs(t);i<n;++i)r[i]&&++s[r[i]-1];var a=new Hs(t);for(i=1;i<t;++i)a[i]=a[i-1]+s[i-1]<<1;var o;if(e){o=new Hs(1<<t);var l=15-t;for(i=0;i<n;++i)if(r[i])for(var c=i<<4|r[i],h=t-r[i],u=a[r[i]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[rc[u]>>l]=c}else for(o=new Hs(n),i=0;i<n;++i)r[i]&&(o[i]=rc[a[r[i]-1]++]>>15-r[i]);return o},Kr=new Nn(288);for(var Me=0;Me<144;++Me)Kr[Me]=8;for(var Me=144;Me<256;++Me)Kr[Me]=9;for(var Me=256;Me<280;++Me)Kr[Me]=7;for(var Me=280;Me<288;++Me)Kr[Me]=8;var qf=new Nn(32);for(var Me=0;Me<32;++Me)qf[Me]=5;var r_=Ar(Kr,9,1),o_=Ar(qf,5,1),cl=function(r){for(var t=r[0],e=1;e<r.length;++e)r[e]>t&&(t=r[e]);return t},Vn=function(r,t,e){var n=t/8|0;return(r[n]|r[n+1]<<8)>>(t&7)&e},hl=function(r,t){var e=t/8|0;return(r[e]|r[e+1]<<8|r[e+2]<<16)>>(t&7)},a_=function(r){return(r+7)/8|0},l_=function(r,t,e){return(e==null||e>r.length)&&(e=r.length),new Nn(r.subarray(t,e))},c_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Gn=function(r,t,e){var n=new Error(t||c_[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,Gn),!e)throw n;return n},h_=function(r,t,e,n){var i=r.length,s=0;if(!i||t.f&&!t.l)return e||new Nn(0);var a=!e,o=a||t.i!=2,l=t.i;a&&(e=new Nn(i*3));var c=function(K){var b=e.length;if(K>b){var q=new Nn(Math.max(b*2,K));q.set(e),e=q}},h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,m=t.d,v=t.m,p=t.n,g=i*8;do{if(!d){h=Vn(r,u,1);var _=Vn(r,u+1,3);if(u+=3,_)if(_==1)d=r_,m=o_,v=9,p=5;else if(_==2){var C=Vn(r,u,31)+257,I=Vn(r,u+10,15)+4,H=C+Vn(r,u+5,31)+1;u+=14;for(var S=new Nn(H),y=new Nn(19),D=0;D<I;++D)y[e_[D]]=Vn(r,u+D*3,7);u+=I*3;for(var Y=cl(y),Z=(1<<Y)-1,it=Ar(y,Y,1),D=0;D<H;){var R=it[Vn(r,u,Z)];u+=R&15;var x=R>>4;if(x<16)S[D++]=x;else{var L=0,N=0;for(x==16?(N=3+Vn(r,u,3),u+=2,L=S[D-1]):x==17?(N=3+Vn(r,u,7),u+=3):x==18&&(N=11+Vn(r,u,127),u+=7);N--;)S[D++]=L}}var G=S.subarray(0,C),J=S.subarray(C);v=cl(G),p=cl(J),d=Ar(G,v,1),m=Ar(J,p,1)}else Gn(1);else{var x=a_(u)+4,M=r[x-4]|r[x-3]<<8,F=x+M;if(F>i){l&&Gn(0);break}o&&c(f+M),e.set(r.subarray(x,F),f),t.b=f+=M,t.p=u=F*8,t.f=h;continue}if(u>g){l&&Gn(0);break}}o&&c(f+131072);for(var at=(1<<v)-1,et=(1<<p)-1,ut=u;;ut=u){var L=d[hl(r,u)&at],gt=L>>4;if(u+=L&15,u>g){l&&Gn(0);break}if(L||Gn(2),gt<256)e[f++]=gt;else if(gt==256){ut=u,d=null;break}else{var w=gt-254;if(gt>264){var D=gt-257,A=Vf[D];w=Vn(r,u,(1<<A)-1)+Yf[D],u+=A}var B=m[hl(r,u)&et],V=B>>4;B||Gn(3),u+=B&15;var J=s_[V];if(V>3){var A=Gf[V];J+=hl(r,u)&(1<<A)-1,u+=A}if(u>g){l&&Gn(0);break}o&&c(f+131072);var k=f+w;if(f<J){var O=s-J,W=Math.min(J,k);for(O+f<0&&Gn(3);f<W;++f)e[f]=n[O+f]}for(;f<k;++f)e[f]=e[f-J]}}t.l=d,t.p=ut,t.b=f,t.f=h,d&&(h=1,t.m=v,t.d=m,t.n=p)}while(!h);return f!=e.length&&a?l_(e,0,f):e.subarray(0,f)},u_=new Nn(0),f_=function(r,t){return((r[0]&15)!=8||r[0]>>4>7||(r[0]<<8|r[1])%31)&&Gn(6,"invalid zlib data"),(r[1]>>5&1)==1&&Gn(6,"invalid zlib data: "+(r[1]&32?"need":"unexpected")+" dictionary"),(r[1]>>3&4)+2};function d_(r,t){return h_(r.subarray(f_(r),-4),{i:2},t,t)}var p_=typeof TextDecoder<"u"&&new TextDecoder,m_=0;try{p_.decode(u_,{stream:!0}),m_=1}catch{}function jf(r,t,e){const n=e.length-r-1;if(t>=e[n])return n-1;if(t<=e[r])return r;let i=r,s=n,a=Math.floor((i+s)/2);for(;t<e[a]||t>=e[a+1];)t<e[a]?s=a:i=a,a=Math.floor((i+s)/2);return a}function g_(r,t,e,n){const i=[],s=[],a=[];i[0]=1;for(let o=1;o<=e;++o){s[o]=t-n[r+1-o],a[o]=n[r+o]-t;let l=0;for(let c=0;c<o;++c){const h=a[c+1],u=s[o-c],f=i[c]/(h+u);i[c]=l+h*f,l=u*f}i[o]=l}return i}function v_(r,t,e,n){const i=jf(r,n,t),s=g_(i,n,r,t),a=new se(0,0,0,0);for(let o=0;o<=r;++o){const l=e[i-r+o],c=s[o],h=l.w*c;a.x+=l.x*h,a.y+=l.y*h,a.z+=l.z*h,a.w+=l.w*c}return a}function x_(r,t,e,n,i){const s=[];for(let u=0;u<=e;++u)s[u]=0;const a=[];for(let u=0;u<=n;++u)a[u]=s.slice(0);const o=[];for(let u=0;u<=e;++u)o[u]=s.slice(0);o[0][0]=1;const l=s.slice(0),c=s.slice(0);for(let u=1;u<=e;++u){l[u]=t-i[r+1-u],c[u]=i[r+u]-t;let f=0;for(let d=0;d<u;++d){const m=c[d+1],v=l[u-d];o[u][d]=m+v;const p=o[d][u-1]/o[u][d];o[d][u]=f+m*p,f=v*p}o[u][u]=f}for(let u=0;u<=e;++u)a[0][u]=o[u][e];for(let u=0;u<=e;++u){let f=0,d=1;const m=[];for(let v=0;v<=e;++v)m[v]=s.slice(0);m[0][0]=1;for(let v=1;v<=n;++v){let p=0;const g=u-v,_=e-v;u>=v&&(m[d][0]=m[f][0]/o[_+1][g],p=m[d][0]*o[g][_]);const x=g>=-1?1:-g,M=u-1<=_?v-1:e-u;for(let C=x;C<=M;++C)m[d][C]=(m[f][C]-m[f][C-1])/o[_+1][g+C],p+=m[d][C]*o[g+C][_];u<=_&&(m[d][v]=-m[f][v-1]/o[_+1][u],p+=m[d][v]*o[u][_]),a[v][u]=p;const F=f;f=d,d=F}}let h=e;for(let u=1;u<=n;++u){for(let f=0;f<=e;++f)a[u][f]*=h;h*=e-u}return a}function __(r,t,e,n,i){const s=i<r?i:r,a=[],o=jf(r,n,t),l=x_(o,n,r,s,t),c=[];for(let h=0;h<e.length;++h){const u=e[h].clone(),f=u.w;u.x*=f,u.y*=f,u.z*=f,c[h]=u}for(let h=0;h<=s;++h){const u=c[o-r].clone().multiplyScalar(l[h][0]);for(let f=1;f<=r;++f)u.add(c[o-r+f].clone().multiplyScalar(l[h][f]));a[h]=u}for(let h=s+1;h<=i+1;++h)a[h]=new se(0,0,0);return a}function y_(r,t){let e=1;for(let i=2;i<=r;++i)e*=i;let n=1;for(let i=2;i<=t;++i)n*=i;for(let i=2;i<=r-t;++i)n*=i;return e/n}function M_(r){const t=r.length,e=[],n=[];for(let s=0;s<t;++s){const a=r[s];e[s]=new T(a.x,a.y,a.z),n[s]=a.w}const i=[];for(let s=0;s<t;++s){const a=e[s].clone();for(let o=1;o<=s;++o)a.sub(i[s-o].clone().multiplyScalar(y_(s,o)*n[o]));i[s]=a.divideScalar(n[0])}return i}function S_(r,t,e,n,i){const s=__(r,t,e,n,i);return M_(s)}class w_ extends On{constructor(t,e,n,i,s){super(),this.degree=t,this.knots=e,this.controlPoints=[],this.startKnot=i||0,this.endKnot=s||this.knots.length-1;for(let a=0;a<n.length;++a){const o=n[a];this.controlPoints[a]=new se(o.x,o.y,o.z,o.w)}}getPoint(t,e=new T){const n=e,i=this.knots[this.startKnot]+t*(this.knots[this.endKnot]-this.knots[this.startKnot]),s=v_(this.degree,this.knots,this.controlPoints,i);return s.w!==1&&s.divideScalar(s.w),n.set(s.x,s.y,s.z)}getTangent(t,e=new T){const n=e,i=this.knots[0]+t*(this.knots[this.knots.length-1]-this.knots[0]),s=S_(this.degree,this.knots,this.controlPoints,i,1);return n.copy(s[1]).normalize(),n}}let Qt,Le,pn;class b_ extends cs{constructor(t){super(t)}load(t,e,n,i){const s=this,a=s.path===""?Fx.extractUrlBase(t):s.path,o=new Rx(this.manager);o.setPath(s.path),o.setResponseType("arraybuffer"),o.setRequestHeader(s.requestHeader),o.setWithCredentials(s.withCredentials),o.load(t,function(l){try{e(s.parse(l,a))}catch(c){i?i(c):console.error(c),s.manager.itemError(t)}},n,i)}parse(t,e){if(P_(t))Qt=new C_().parse(t);else{const i=Jf(t);if(!I_(i))throw new Error("THREE.FBXLoader: Unknown format.");if(Mu(i)<7e3)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+Mu(i));Qt=new R_().parse(i)}const n=new Of(this.manager).setPath(this.resourcePath||e).setCrossOrigin(this.crossOrigin);return new T_(n,this.manager).parse(Qt)}}class T_{constructor(t,e){this.textureLoader=t,this.manager=e}parse(){Le=this.parseConnections();const t=this.parseImages(),e=this.parseTextures(t),n=this.parseMaterials(e),i=this.parseDeformers(),s=new E_().parse(i);return this.parseScene(i,s,n),pn}parseConnections(){const t=new Map;return"Connections"in Qt&&Qt.Connections.connections.forEach(function(n){const i=n[0],s=n[1],a=n[2];t.has(i)||t.set(i,{parents:[],children:[]});const o={ID:s,relationship:a};t.get(i).parents.push(o),t.has(s)||t.set(s,{parents:[],children:[]});const l={ID:i,relationship:a};t.get(s).children.push(l)}),t}parseImages(){const t={},e={};if("Video"in Qt.Objects){const n=Qt.Objects.Video;for(const i in n){const s=n[i],a=parseInt(i);if(t[a]=s.RelativeFilename||s.Filename,"Content"in s){const o=s.Content instanceof ArrayBuffer&&s.Content.byteLength>0,l=typeof s.Content=="string"&&s.Content!=="";if(o||l){const c=this.parseImage(n[i]);e[s.RelativeFilename||s.Filename]=c}}}}for(const n in t){const i=t[n];e[i]!==void 0?t[n]=e[i]:t[n]=t[n].split("\\").pop()}return t}parseImage(t){const e=t.Content,n=t.RelativeFilename||t.Filename,i=n.slice(n.lastIndexOf(".")+1).toLowerCase();let s;switch(i){case"bmp":s="image/bmp";break;case"jpg":case"jpeg":s="image/jpeg";break;case"png":s="image/png";break;case"tif":s="image/tiff";break;case"tga":this.manager.getHandler(".tga")===null&&console.warn("FBXLoader: TGA loader not found, skipping ",n),s="image/tga";break;default:console.warn('FBXLoader: Image type "'+i+'" is not supported.');return}if(typeof e=="string")return"data:"+s+";base64,"+e;{const a=new Uint8Array(e);return window.URL.createObjectURL(new Blob([a],{type:s}))}}parseTextures(t){const e=new Map;if("Texture"in Qt.Objects){const n=Qt.Objects.Texture;for(const i in n){const s=this.parseTexture(n[i],t);e.set(parseInt(i),s)}}return e}parseTexture(t,e){const n=this.loadTexture(t,e);n.ID=t.id,n.name=t.attrName;const i=t.WrapModeU,s=t.WrapModeV,a=i!==void 0?i.value:0,o=s!==void 0?s.value:0;if(n.wrapS=a===0?gn:fi,n.wrapT=o===0?gn:fi,"Scaling"in t){const l=t.Scaling.value;n.repeat.x=l[0],n.repeat.y=l[1]}if("Translation"in t){const l=t.Translation.value;n.offset.x=l[0],n.offset.y=l[1]}return n}loadTexture(t,e){const n=new Set(["tga","tif","tiff","exr","dds","hdr","ktx2"]),i=t.FileName.split(".").pop().toLowerCase(),s=n.has(i)?this.manager.getHandler(`.${i}`):this.textureLoader;if(!s)return console.warn(`FBXLoader: ${i.toUpperCase()} loader not found, creating placeholder texture for`,t.RelativeFilename),new $e;const a=s.path;a||s.setPath(this.textureLoader.path);const o=Le.get(t.id).children;let l;o!==void 0&&o.length>0&&e[o[0].ID]!==void 0&&(l=e[o[0].ID],(l.indexOf("blob:")===0||l.indexOf("data:")===0)&&s.setPath(void 0));const c=s.load(l);return s.setPath(a),c}parseMaterials(t){const e=new Map;if("Material"in Qt.Objects){const n=Qt.Objects.Material;for(const i in n){const s=this.parseMaterial(n[i],t);s!==null&&e.set(parseInt(i),s)}}return e}parseMaterial(t,e){const n=t.id,i=t.attrName;let s=t.ShadingModel;if(typeof s=="object"&&(s=s.value),!Le.has(n))return null;const a=this.parseParameters(t,e,n);let o;switch(s.toLowerCase()){case"phong":o=new ol;break;case"lambert":o=new oa;break;default:console.warn('THREE.FBXLoader: unknown material type "%s". Defaulting to MeshPhongMaterial.',s),o=new ol;break}return o.setValues(a),o.name=i,o}parseParameters(t,e,n){const i={};t.BumpFactor&&(i.bumpScale=t.BumpFactor.value),t.Diffuse?i.color=new Tt().fromArray(t.Diffuse.value).convertSRGBToLinear():t.DiffuseColor&&(t.DiffuseColor.type==="Color"||t.DiffuseColor.type==="ColorRGB")&&(i.color=new Tt().fromArray(t.DiffuseColor.value).convertSRGBToLinear()),t.DisplacementFactor&&(i.displacementScale=t.DisplacementFactor.value),t.Emissive?i.emissive=new Tt().fromArray(t.Emissive.value).convertSRGBToLinear():t.EmissiveColor&&(t.EmissiveColor.type==="Color"||t.EmissiveColor.type==="ColorRGB")&&(i.emissive=new Tt().fromArray(t.EmissiveColor.value).convertSRGBToLinear()),t.EmissiveFactor&&(i.emissiveIntensity=parseFloat(t.EmissiveFactor.value)),t.Opacity&&(i.opacity=parseFloat(t.Opacity.value)),i.opacity<1&&(i.transparent=!0),t.ReflectionFactor&&(i.reflectivity=t.ReflectionFactor.value),t.Shininess&&(i.shininess=t.Shininess.value),t.Specular?i.specular=new Tt().fromArray(t.Specular.value).convertSRGBToLinear():t.SpecularColor&&t.SpecularColor.type==="Color"&&(i.specular=new Tt().fromArray(t.SpecularColor.value).convertSRGBToLinear());const s=this;return Le.get(n).children.forEach(function(a){const o=a.relationship;switch(o){case"Bump":i.bumpMap=s.getTexture(e,a.ID);break;case"Maya|TEX_ao_map":i.aoMap=s.getTexture(e,a.ID);break;case"DiffuseColor":case"Maya|TEX_color_map":i.map=s.getTexture(e,a.ID),i.map!==void 0&&(i.map.colorSpace=ye);break;case"DisplacementColor":i.displacementMap=s.getTexture(e,a.ID);break;case"EmissiveColor":i.emissiveMap=s.getTexture(e,a.ID),i.emissiveMap!==void 0&&(i.emissiveMap.colorSpace=ye);break;case"NormalMap":case"Maya|TEX_normal_map":i.normalMap=s.getTexture(e,a.ID);break;case"ReflectionColor":i.envMap=s.getTexture(e,a.ID),i.envMap!==void 0&&(i.envMap.mapping=qo,i.envMap.colorSpace=ye);break;case"SpecularColor":i.specularMap=s.getTexture(e,a.ID),i.specularMap!==void 0&&(i.specularMap.colorSpace=ye);break;case"TransparentColor":case"TransparencyFactor":i.alphaMap=s.getTexture(e,a.ID),i.transparent=!0;break;case"AmbientColor":case"ShininessExponent":case"SpecularFactor":case"VectorDisplacementColor":default:console.warn("THREE.FBXLoader: %s map is not supported in three.js, skipping texture.",o);break}}),i}getTexture(t,e){return"LayeredTexture"in Qt.Objects&&e in Qt.Objects.LayeredTexture&&(console.warn("THREE.FBXLoader: layered textures are not supported in three.js. Discarding all but first layer."),e=Le.get(e).children[0].ID),t.get(e)}parseDeformers(){const t={},e={};if("Deformer"in Qt.Objects){const n=Qt.Objects.Deformer;for(const i in n){const s=n[i],a=Le.get(parseInt(i));if(s.attrType==="Skin"){const o=this.parseSkeleton(a,n);o.ID=i,a.parents.length>1&&console.warn("THREE.FBXLoader: skeleton attached to more than one geometry is not supported."),o.geometryID=a.parents[0].ID,t[i]=o}else if(s.attrType==="BlendShape"){const o={id:i};o.rawTargets=this.parseMorphTargets(a,n),o.id=i,a.parents.length>1&&console.warn("THREE.FBXLoader: morph target attached to more than one geometry is not supported."),e[i]=o}}}return{skeletons:t,morphTargets:e}}parseSkeleton(t,e){const n=[];return t.children.forEach(function(i){const s=e[i.ID];if(s.attrType!=="Cluster")return;const a={ID:i.ID,indices:[],weights:[],transformLink:new It().fromArray(s.TransformLink.a)};"Indexes"in s&&(a.indices=s.Indexes.a,a.weights=s.Weights.a),n.push(a)}),{rawBones:n,bones:[]}}parseMorphTargets(t,e){const n=[];for(let i=0;i<t.children.length;i++){const s=t.children[i],a=e[s.ID],o={name:a.attrName,initialWeight:a.DeformPercent,id:a.id,fullWeights:a.FullWeights.a};if(a.attrType!=="BlendShapeChannel")return;o.geoID=Le.get(parseInt(s.ID)).children.filter(function(l){return l.relationship===void 0})[0].ID,n.push(o)}return n}parseScene(t,e,n){pn=new Ae;const i=this.parseModels(t.skeletons,e,n),s=Qt.Objects.Model,a=this;i.forEach(function(l){const c=s[l.ID];a.setLookAtProperties(l,c),Le.get(l.ID).parents.forEach(function(u){const f=i.get(u.ID);f!==void 0&&f.add(l)}),l.parent===null&&pn.add(l)}),this.bindSkeleton(t.skeletons,e,i),this.addGlobalSceneSettings(),pn.traverse(function(l){if(l.userData.transformData){l.parent&&(l.userData.transformData.parentMatrix=l.parent.matrix,l.userData.transformData.parentMatrixWorld=l.parent.matrixWorld);const c=$f(l.userData.transformData);l.applyMatrix4(c),l.updateWorldMatrix()}});const o=new A_().parse();pn.children.length===1&&pn.children[0].isGroup&&(pn.children[0].animations=o,pn=pn.children[0]),pn.animations=o}parseModels(t,e,n){const i=new Map,s=Qt.Objects.Model;for(const a in s){const o=parseInt(a),l=s[a],c=Le.get(o);let h=this.buildSkeleton(c,t,o,l.attrName);if(!h){switch(l.attrType){case"Camera":h=this.createCamera(c);break;case"Light":h=this.createLight(c);break;case"Mesh":h=this.createMesh(c,e,n);break;case"NurbsCurve":h=this.createCurve(c,e);break;case"LimbNode":case"Root":h=new Ql;break;case"Null":default:h=new Ae;break}h.name=l.attrName?ae.sanitizeNodeName(l.attrName):"",h.userData.originalName=l.attrName,h.ID=o}this.getTransformData(h,l),i.set(o,h)}return i}buildSkeleton(t,e,n,i){let s=null;return t.parents.forEach(function(a){for(const o in e){const l=e[o];l.rawBones.forEach(function(c,h){if(c.ID===a.ID){const u=s;s=new Ql,s.matrixWorld.copy(c.transformLink),s.name=i?ae.sanitizeNodeName(i):"",s.userData.originalName=i,s.ID=n,l.bones[h]=s,u!==null&&s.add(u)}})}}),s}createCamera(t){let e,n;if(t.children.forEach(function(i){const s=Qt.Objects.NodeAttribute[i.ID];s!==void 0&&(n=s)}),n===void 0)e=new xe;else{let i=0;n.CameraProjectionType!==void 0&&n.CameraProjectionType.value===1&&(i=1);let s=1;n.NearPlane!==void 0&&(s=n.NearPlane.value/1e3);let a=1e3;n.FarPlane!==void 0&&(a=n.FarPlane.value/1e3);let o=window.innerWidth,l=window.innerHeight;n.AspectWidth!==void 0&&n.AspectHeight!==void 0&&(o=n.AspectWidth.value,l=n.AspectHeight.value);const c=o/l;let h=45;n.FieldOfView!==void 0&&(h=n.FieldOfView.value);const u=n.FocalLength?n.FocalLength.value:null;switch(i){case 0:e=new ln(h,c,s,a),u!==null&&e.setFocalLength(u);break;case 1:e=new Tc(-o/2,o/2,l/2,-l/2,s,a);break;default:console.warn("THREE.FBXLoader: Unknown camera type "+i+"."),e=new xe;break}}return e}createLight(t){let e,n;if(t.children.forEach(function(i){const s=Qt.Objects.NodeAttribute[i.ID];s!==void 0&&(n=s)}),n===void 0)e=new xe;else{let i;n.LightType===void 0?i=0:i=n.LightType.value;let s=16777215;n.Color!==void 0&&(s=new Tt().fromArray(n.Color.value).convertSRGBToLinear());let a=n.Intensity===void 0?1:n.Intensity.value/100;n.CastLightOnObject!==void 0&&n.CastLightOnObject.value===0&&(a=0);let o=0;n.FarAttenuationEnd!==void 0&&(n.EnableFarAttenuation!==void 0&&n.EnableFarAttenuation.value===0?o=0:o=n.FarAttenuationEnd.value);const l=1;switch(i){case 0:e=new Br(s,a,o,l);break;case 1:e=new kf(s,a);break;case 2:let c=Math.PI/3;n.InnerAngle!==void 0&&(c=Be.degToRad(n.InnerAngle.value));let h=0;n.OuterAngle!==void 0&&(h=Be.degToRad(n.OuterAngle.value),h=Math.max(h,1)),e=new Lx(s,a,o,c,h,l);break;default:console.warn("THREE.FBXLoader: Unknown light type "+n.LightType.value+", defaulting to a PointLight."),e=new Br(s,a);break}n.CastShadows!==void 0&&n.CastShadows.value===1&&(e.castShadow=!0)}return e}createMesh(t,e,n){let i,s=null,a=null;const o=[];return t.children.forEach(function(l){e.has(l.ID)&&(s=e.get(l.ID)),n.has(l.ID)&&o.push(n.get(l.ID))}),o.length>1?a=o:o.length>0?a=o[0]:(a=new ol({name:cs.DEFAULT_MATERIAL_NAME,color:13421772}),o.push(a)),"color"in s.attributes&&o.forEach(function(l){l.vertexColors=!0}),s.FBX_Deformer?(i=new k1(s,a),i.normalizeSkinWeights()):i=new Ot(s,a),i}createCurve(t,e){const n=t.children.reduce(function(s,a){return e.has(a.ID)&&(s=e.get(a.ID)),s},null),i=new Pc({name:cs.DEFAULT_MATERIAL_NAME,color:3342591,linewidth:1});return new bf(n,i)}getTransformData(t,e){const n={};"InheritType"in e&&(n.inheritType=parseInt(e.InheritType.value)),"RotationOrder"in e?n.eulerOrder=Kf(e.RotationOrder.value):n.eulerOrder="ZYX","Lcl_Translation"in e&&(n.translation=e.Lcl_Translation.value),"PreRotation"in e&&(n.preRotation=e.PreRotation.value),"Lcl_Rotation"in e&&(n.rotation=e.Lcl_Rotation.value),"PostRotation"in e&&(n.postRotation=e.PostRotation.value),"Lcl_Scaling"in e&&(n.scale=e.Lcl_Scaling.value),"ScalingOffset"in e&&(n.scalingOffset=e.ScalingOffset.value),"ScalingPivot"in e&&(n.scalingPivot=e.ScalingPivot.value),"RotationOffset"in e&&(n.rotationOffset=e.RotationOffset.value),"RotationPivot"in e&&(n.rotationPivot=e.RotationPivot.value),t.userData.transformData=n}setLookAtProperties(t,e){"LookAtProperty"in e&&Le.get(t.ID).children.forEach(function(i){if(i.relationship==="LookAtProperty"){const s=Qt.Objects.Model[i.ID];if("Lcl_Translation"in s){const a=s.Lcl_Translation.value;t.target!==void 0?(t.target.position.fromArray(a),pn.add(t.target)):t.lookAt(new T().fromArray(a))}}})}bindSkeleton(t,e,n){const i=this.parsePoseNodes();for(const s in t){const a=t[s];Le.get(parseInt(a.ID)).parents.forEach(function(l){if(e.has(l.ID)){const c=l.ID;Le.get(c).parents.forEach(function(u){n.has(u.ID)&&n.get(u.ID).bind(new Cc(a.bones),i[u.ID])})}})}}parsePoseNodes(){const t={};if("Pose"in Qt.Objects){const e=Qt.Objects.Pose;for(const n in e)if(e[n].attrType==="BindPose"&&e[n].NbPoseNodes>0){const i=e[n].PoseNode;Array.isArray(i)?i.forEach(function(s){t[s.Node]=new It().fromArray(s.Matrix.a)}):t[i.Node]=new It().fromArray(i.Matrix.a)}}return t}addGlobalSceneSettings(){if("GlobalSettings"in Qt){if("AmbientColor"in Qt.GlobalSettings){const t=Qt.GlobalSettings.AmbientColor.value,e=t[0],n=t[1],i=t[2];if(e!==0||n!==0||i!==0){const s=new Tt(e,n,i).convertSRGBToLinear();pn.add(new Nx(s,1))}}"UnitScaleFactor"in Qt.GlobalSettings&&(pn.userData.unitScaleFactor=Qt.GlobalSettings.UnitScaleFactor.value)}}}class E_{constructor(){this.negativeMaterialIndices=!1}parse(t){const e=new Map;if("Geometry"in Qt.Objects){const n=Qt.Objects.Geometry;for(const i in n){const s=Le.get(parseInt(i)),a=this.parseGeometry(s,n[i],t);e.set(parseInt(i),a)}}return this.negativeMaterialIndices===!0&&console.warn("THREE.FBXLoader: The FBX file contains invalid (negative) material indices. The asset might not render as expected."),e}parseGeometry(t,e,n){switch(e.attrType){case"Mesh":return this.parseMeshGeometry(t,e,n);case"NurbsCurve":return this.parseNurbsGeometry(e)}}parseMeshGeometry(t,e,n){const i=n.skeletons,s=[],a=t.parents.map(function(u){return Qt.Objects.Model[u.ID]});if(a.length===0)return;const o=t.children.reduce(function(u,f){return i[f.ID]!==void 0&&(u=i[f.ID]),u},null);t.children.forEach(function(u){n.morphTargets[u.ID]!==void 0&&s.push(n.morphTargets[u.ID])});const l=a[0],c={};"RotationOrder"in l&&(c.eulerOrder=Kf(l.RotationOrder.value)),"InheritType"in l&&(c.inheritType=parseInt(l.InheritType.value)),"GeometricTranslation"in l&&(c.translation=l.GeometricTranslation.value),"GeometricRotation"in l&&(c.rotation=l.GeometricRotation.value),"GeometricScaling"in l&&(c.scale=l.GeometricScaling.value);const h=$f(c);return this.genGeometry(e,o,s,h)}genGeometry(t,e,n,i){const s=new ge;t.attrName&&(s.name=t.attrName);const a=this.parseGeoNode(t,e),o=this.genBuffers(a),l=new Bt(o.vertex,3);if(l.applyMatrix4(i),s.setAttribute("position",l),o.colors.length>0&&s.setAttribute("color",new Bt(o.colors,3)),e&&(s.setAttribute("skinIndex",new wc(o.weightsIndices,4)),s.setAttribute("skinWeight",new Bt(o.vertexWeights,4)),s.FBX_Deformer=e),o.normal.length>0){const c=new Zt().getNormalMatrix(i),h=new Bt(o.normal,3);h.applyNormalMatrix(c),s.setAttribute("normal",h)}if(o.uvs.forEach(function(c,h){const u=h===0?"uv":`uv${h}`;s.setAttribute(u,new Bt(o.uvs[h],2))}),a.material&&a.material.mappingType!=="AllSame"){let c=o.materialIndex[0],h=0;if(o.materialIndex.forEach(function(u,f){u!==c&&(s.addGroup(h,f-h,c),c=u,h=f)}),s.groups.length>0){const u=s.groups[s.groups.length-1],f=u.start+u.count;f!==o.materialIndex.length&&s.addGroup(f,o.materialIndex.length-f,c)}s.groups.length===0&&s.addGroup(0,o.materialIndex.length,o.materialIndex[0])}return this.addMorphTargets(s,t,n,i),s}parseGeoNode(t,e){const n={};if(n.vertexPositions=t.Vertices!==void 0?t.Vertices.a:[],n.vertexIndices=t.PolygonVertexIndex!==void 0?t.PolygonVertexIndex.a:[],t.LayerElementColor&&(n.color=this.parseVertexColors(t.LayerElementColor[0])),t.LayerElementMaterial&&(n.material=this.parseMaterialIndices(t.LayerElementMaterial[0])),t.LayerElementNormal&&(n.normal=this.parseNormals(t.LayerElementNormal[0])),t.LayerElementUV){n.uv=[];let i=0;for(;t.LayerElementUV[i];)t.LayerElementUV[i].UV&&n.uv.push(this.parseUVs(t.LayerElementUV[i])),i++}return n.weightTable={},e!==null&&(n.skeleton=e,e.rawBones.forEach(function(i,s){i.indices.forEach(function(a,o){n.weightTable[a]===void 0&&(n.weightTable[a]=[]),n.weightTable[a].push({id:s,weight:i.weights[o]})})})),n}genBuffers(t){const e={vertex:[],normal:[],colors:[],uvs:[],materialIndex:[],vertexWeights:[],weightsIndices:[]};let n=0,i=0,s=!1,a=[],o=[],l=[],c=[],h=[],u=[];const f=this;return t.vertexIndices.forEach(function(d,m){let v,p=!1;d<0&&(d=d^-1,p=!0);let g=[],_=[];if(a.push(d*3,d*3+1,d*3+2),t.color){const x=Lo(m,n,d,t.color);l.push(x[0],x[1],x[2])}if(t.skeleton){if(t.weightTable[d]!==void 0&&t.weightTable[d].forEach(function(x){_.push(x.weight),g.push(x.id)}),_.length>4){s||(console.warn("THREE.FBXLoader: Vertex has more than 4 skinning weights assigned to vertex. Deleting additional weights."),s=!0);const x=[0,0,0,0],M=[0,0,0,0];_.forEach(function(F,C){let I=F,H=g[C];M.forEach(function(S,y,D){if(I>S){D[y]=I,I=S;const Y=x[y];x[y]=H,H=Y}})}),g=x,_=M}for(;_.length<4;)_.push(0),g.push(0);for(let x=0;x<4;++x)h.push(_[x]),u.push(g[x])}if(t.normal){const x=Lo(m,n,d,t.normal);o.push(x[0],x[1],x[2])}t.material&&t.material.mappingType!=="AllSame"&&(v=Lo(m,n,d,t.material)[0],v<0&&(f.negativeMaterialIndices=!0,v=0)),t.uv&&t.uv.forEach(function(x,M){const F=Lo(m,n,d,x);c[M]===void 0&&(c[M]=[]),c[M].push(F[0]),c[M].push(F[1])}),i++,p&&(f.genFace(e,t,a,v,o,l,c,h,u,i),n++,i=0,a=[],o=[],l=[],c=[],h=[],u=[])}),e}getNormalNewell(t){const e=new T(0,0,0);for(let n=0;n<t.length;n++){const i=t[n],s=t[(n+1)%t.length];e.x+=(i.y-s.y)*(i.z+s.z),e.y+=(i.z-s.z)*(i.x+s.x),e.z+=(i.x-s.x)*(i.y+s.y)}return e.normalize(),e}getNormalTangentAndBitangent(t){const e=this.getNormalNewell(t),i=(Math.abs(e.z)>.5?new T(0,1,0):new T(0,0,1)).cross(e).normalize(),s=e.clone().cross(i).normalize();return{normal:e,tangent:i,bitangent:s}}flattenVertex(t,e,n){return new mt(t.dot(e),t.dot(n))}genFace(t,e,n,i,s,a,o,l,c,h){let u;if(h>3){const f=[],d=e.baseVertexPositions||e.vertexPositions;for(let g=0;g<n.length;g+=3)f.push(new T(d[n[g]],d[n[g+1]],d[n[g+2]]));const{tangent:m,bitangent:v}=this.getNormalTangentAndBitangent(f),p=[];for(const g of f)p.push(this.flattenVertex(g,m,v));u=mi.triangulateShape(p,[])}else u=[[0,1,2]];for(const[f,d,m]of u)t.vertex.push(e.vertexPositions[n[f*3]]),t.vertex.push(e.vertexPositions[n[f*3+1]]),t.vertex.push(e.vertexPositions[n[f*3+2]]),t.vertex.push(e.vertexPositions[n[d*3]]),t.vertex.push(e.vertexPositions[n[d*3+1]]),t.vertex.push(e.vertexPositions[n[d*3+2]]),t.vertex.push(e.vertexPositions[n[m*3]]),t.vertex.push(e.vertexPositions[n[m*3+1]]),t.vertex.push(e.vertexPositions[n[m*3+2]]),e.skeleton&&(t.vertexWeights.push(l[f*4]),t.vertexWeights.push(l[f*4+1]),t.vertexWeights.push(l[f*4+2]),t.vertexWeights.push(l[f*4+3]),t.vertexWeights.push(l[d*4]),t.vertexWeights.push(l[d*4+1]),t.vertexWeights.push(l[d*4+2]),t.vertexWeights.push(l[d*4+3]),t.vertexWeights.push(l[m*4]),t.vertexWeights.push(l[m*4+1]),t.vertexWeights.push(l[m*4+2]),t.vertexWeights.push(l[m*4+3]),t.weightsIndices.push(c[f*4]),t.weightsIndices.push(c[f*4+1]),t.weightsIndices.push(c[f*4+2]),t.weightsIndices.push(c[f*4+3]),t.weightsIndices.push(c[d*4]),t.weightsIndices.push(c[d*4+1]),t.weightsIndices.push(c[d*4+2]),t.weightsIndices.push(c[d*4+3]),t.weightsIndices.push(c[m*4]),t.weightsIndices.push(c[m*4+1]),t.weightsIndices.push(c[m*4+2]),t.weightsIndices.push(c[m*4+3])),e.color&&(t.colors.push(a[f*3]),t.colors.push(a[f*3+1]),t.colors.push(a[f*3+2]),t.colors.push(a[d*3]),t.colors.push(a[d*3+1]),t.colors.push(a[d*3+2]),t.colors.push(a[m*3]),t.colors.push(a[m*3+1]),t.colors.push(a[m*3+2])),e.material&&e.material.mappingType!=="AllSame"&&(t.materialIndex.push(i),t.materialIndex.push(i),t.materialIndex.push(i)),e.normal&&(t.normal.push(s[f*3]),t.normal.push(s[f*3+1]),t.normal.push(s[f*3+2]),t.normal.push(s[d*3]),t.normal.push(s[d*3+1]),t.normal.push(s[d*3+2]),t.normal.push(s[m*3]),t.normal.push(s[m*3+1]),t.normal.push(s[m*3+2])),e.uv&&e.uv.forEach(function(v,p){t.uvs[p]===void 0&&(t.uvs[p]=[]),t.uvs[p].push(o[p][f*2]),t.uvs[p].push(o[p][f*2+1]),t.uvs[p].push(o[p][d*2]),t.uvs[p].push(o[p][d*2+1]),t.uvs[p].push(o[p][m*2]),t.uvs[p].push(o[p][m*2+1])})}addMorphTargets(t,e,n,i){if(n.length===0)return;t.morphTargetsRelative=!0,t.morphAttributes.position=[];const s=this;n.forEach(function(a){a.rawTargets.forEach(function(o){const l=Qt.Objects.Geometry[o.geoID];l!==void 0&&s.genMorphGeometry(t,e,l,i,o.name)})})}genMorphGeometry(t,e,n,i,s){const a=e.Vertices!==void 0?e.Vertices.a:[],o=e.PolygonVertexIndex!==void 0?e.PolygonVertexIndex.a:[],l=n.Vertices!==void 0?n.Vertices.a:[],c=n.Indexes!==void 0?n.Indexes.a:[],h=t.attributes.position.count*3,u=new Float32Array(h);for(let v=0;v<c.length;v++){const p=c[v]*3;u[p]=l[v*3],u[p+1]=l[v*3+1],u[p+2]=l[v*3+2]}const f={vertexIndices:o,vertexPositions:u,baseVertexPositions:a},d=this.genBuffers(f),m=new Bt(d.vertex,3);m.name=s||n.attrName,m.applyMatrix4(i),t.morphAttributes.position.push(m)}parseNormals(t){const e=t.MappingInformationType,n=t.ReferenceInformationType,i=t.Normals.a;let s=[];return n==="IndexToDirect"&&("NormalIndex"in t?s=t.NormalIndex.a:"NormalsIndex"in t&&(s=t.NormalsIndex.a)),{dataSize:3,buffer:i,indices:s,mappingType:e,referenceType:n}}parseUVs(t){const e=t.MappingInformationType,n=t.ReferenceInformationType,i=t.UV.a;let s=[];return n==="IndexToDirect"&&(s=t.UVIndex.a),{dataSize:2,buffer:i,indices:s,mappingType:e,referenceType:n}}parseVertexColors(t){const e=t.MappingInformationType,n=t.ReferenceInformationType,i=t.Colors.a;let s=[];n==="IndexToDirect"&&(s=t.ColorIndex.a);for(let a=0,o=new Tt;a<i.length;a+=4)o.fromArray(i,a).convertSRGBToLinear().toArray(i,a);return{dataSize:4,buffer:i,indices:s,mappingType:e,referenceType:n}}parseMaterialIndices(t){const e=t.MappingInformationType,n=t.ReferenceInformationType;if(e==="NoMappingInformation")return{dataSize:1,buffer:[0],indices:[0],mappingType:"AllSame",referenceType:n};const i=t.Materials.a,s=[];for(let a=0;a<i.length;++a)s.push(a);return{dataSize:1,buffer:i,indices:s,mappingType:e,referenceType:n}}parseNurbsGeometry(t){const e=parseInt(t.Order);if(isNaN(e))return console.error("THREE.FBXLoader: Invalid Order %s given for geometry ID: %s",t.Order,t.id),new ge;const n=e-1,i=t.KnotVector.a,s=[],a=t.Points.a;for(let u=0,f=a.length;u<f;u+=4)s.push(new se().fromArray(a,u));let o,l;if(t.Form==="Closed")s.push(s[0]);else if(t.Form==="Periodic"){o=n,l=i.length-1-o;for(let u=0;u<n;++u)s.push(s[u])}const h=new w_(n,i,s,o,l).getPoints(s.length*12);return new ge().setFromPoints(h)}}class A_{parse(){const t=[],e=this.parseClips();if(e!==void 0)for(const n in e){const i=e[n],s=this.addClip(i);t.push(s)}return t}parseClips(){if(Qt.Objects.AnimationCurve===void 0)return;const t=this.parseAnimationCurveNodes();this.parseAnimationCurves(t);const e=this.parseAnimationLayers(t);return this.parseAnimStacks(e)}parseAnimationCurveNodes(){const t=Qt.Objects.AnimationCurveNode,e=new Map;for(const n in t){const i=t[n];if(i.attrName.match(/S|R|T|DeformPercent/)!==null){const s={id:i.id,attr:i.attrName,curves:{}};e.set(s.id,s)}}return e}parseAnimationCurves(t){const e=Qt.Objects.AnimationCurve;for(const n in e){const i={id:e[n].id,times:e[n].KeyTime.a.map(L_),values:e[n].KeyValueFloat.a},s=Le.get(i.id);if(s!==void 0){const a=s.parents[0].ID,o=s.parents[0].relationship;o.match(/X/)?t.get(a).curves.x=i:o.match(/Y/)?t.get(a).curves.y=i:o.match(/Z/)?t.get(a).curves.z=i:o.match(/DeformPercent/)&&t.has(a)&&(t.get(a).curves.morph=i)}}}parseAnimationLayers(t){const e=Qt.Objects.AnimationLayer,n=new Map;for(const i in e){const s=[],a=Le.get(parseInt(i));a!==void 0&&(a.children.forEach(function(l,c){if(t.has(l.ID)){const h=t.get(l.ID);if(h.curves.x!==void 0||h.curves.y!==void 0||h.curves.z!==void 0){if(s[c]===void 0){const u=Le.get(l.ID).parents.filter(function(f){return f.relationship!==void 0})[0].ID;if(u!==void 0){const f=Qt.Objects.Model[u.toString()];if(f===void 0){console.warn("THREE.FBXLoader: Encountered a unused curve.",l);return}const d={modelName:f.attrName?ae.sanitizeNodeName(f.attrName):"",ID:f.id,initialPosition:[0,0,0],initialRotation:[0,0,0],initialScale:[1,1,1]};pn.traverse(function(m){m.ID===f.id&&(d.transform=m.matrix,m.userData.transformData&&(d.eulerOrder=m.userData.transformData.eulerOrder))}),d.transform||(d.transform=new It),"PreRotation"in f&&(d.preRotation=f.PreRotation.value),"PostRotation"in f&&(d.postRotation=f.PostRotation.value),s[c]=d}}s[c]&&(s[c][h.attr]=h)}else if(h.curves.morph!==void 0){if(s[c]===void 0){const u=Le.get(l.ID).parents.filter(function(g){return g.relationship!==void 0})[0].ID,f=Le.get(u).parents[0].ID,d=Le.get(f).parents[0].ID,m=Le.get(d).parents[0].ID,v=Qt.Objects.Model[m],p={modelName:v.attrName?ae.sanitizeNodeName(v.attrName):"",morphName:Qt.Objects.Deformer[u].attrName};s[c]=p}s[c][h.attr]=h}}}),n.set(parseInt(i),s))}return n}parseAnimStacks(t){const e=Qt.Objects.AnimationStack,n={};for(const i in e){const s=Le.get(parseInt(i)).children;s.length>1&&console.warn("THREE.FBXLoader: Encountered an animation stack with multiple layers, this is currently not supported. Ignoring subsequent layers.");const a=t.get(s[0].ID);n[i]={name:e[i].attrName,layer:a}}return n}addClip(t){let e=[];const n=this;return t.layer.forEach(function(i){e=e.concat(n.generateTracks(i))}),new nc(t.name,-1,e)}generateTracks(t){const e=[];let n=new T,i=new T;if(t.transform&&t.transform.decompose(n,new be,i),n=n.toArray(),i=i.toArray(),t.T!==void 0&&Object.keys(t.T.curves).length>0){const s=this.generateVectorTrack(t.modelName,t.T.curves,n,"position");s!==void 0&&e.push(s)}if(t.R!==void 0&&Object.keys(t.R.curves).length>0){const s=this.generateRotationTrack(t.modelName,t.R.curves,t.preRotation,t.postRotation,t.eulerOrder);s!==void 0&&e.push(s)}if(t.S!==void 0&&Object.keys(t.S.curves).length>0){const s=this.generateVectorTrack(t.modelName,t.S.curves,i,"scale");s!==void 0&&e.push(s)}if(t.DeformPercent!==void 0){const s=this.generateMorphTrack(t);s!==void 0&&e.push(s)}return e}generateVectorTrack(t,e,n,i){const s=this.getTimesForAllAxes(e),a=this.getKeyframeTrackValues(s,e,n);return new kr(t+"."+i,s,a)}generateRotationTrack(t,e,n,i,s){let a,o;if(e.x!==void 0&&e.y!==void 0&&e.z!==void 0){const u=this.interpolateRotations(e.x,e.y,e.z,s);a=u[0],o=u[1]}n!==void 0&&(n=n.map(Be.degToRad),n.push(s),n=new Te().fromArray(n),n=new be().setFromEuler(n)),i!==void 0&&(i=i.map(Be.degToRad),i.push(s),i=new Te().fromArray(i),i=new be().setFromEuler(i).invert());const l=new be,c=new Te,h=[];if(!o||!a)return new Js(t+".quaternion",[0],[0]);for(let u=0;u<o.length;u+=3)c.set(o[u],o[u+1],o[u+2],s),l.setFromEuler(c),n!==void 0&&l.premultiply(n),i!==void 0&&l.multiply(i),u>2&&new be().fromArray(h,(u-3)/3*4).dot(l)<0&&l.set(-l.x,-l.y,-l.z,-l.w),l.toArray(h,u/3*4);return new Js(t+".quaternion",a,h)}generateMorphTrack(t){const e=t.DeformPercent.curves.morph,n=e.values.map(function(s){return s/100}),i=pn.getObjectByName(t.modelName).morphTargetDictionary[t.morphName];return new Or(t.modelName+".morphTargetInfluences["+i+"]",e.times,n)}getTimesForAllAxes(t){let e=[];if(t.x!==void 0&&(e=e.concat(t.x.times)),t.y!==void 0&&(e=e.concat(t.y.times)),t.z!==void 0&&(e=e.concat(t.z.times)),e=e.sort(function(n,i){return n-i}),e.length>1){let n=1,i=e[0];for(let s=1;s<e.length;s++){const a=e[s];a!==i&&(e[n]=a,i=a,n++)}e=e.slice(0,n)}return e}getKeyframeTrackValues(t,e,n){const i=n,s=[];let a=-1,o=-1,l=-1;return t.forEach(function(c){if(e.x&&(a=e.x.times.indexOf(c)),e.y&&(o=e.y.times.indexOf(c)),e.z&&(l=e.z.times.indexOf(c)),a!==-1){const h=e.x.values[a];s.push(h),i[0]=h}else s.push(i[0]);if(o!==-1){const h=e.y.values[o];s.push(h),i[1]=h}else s.push(i[1]);if(l!==-1){const h=e.z.values[l];s.push(h),i[2]=h}else s.push(i[2])}),s}interpolateRotations(t,e,n,i){const s=[],a=[];s.push(t.times[0]),a.push(Be.degToRad(t.values[0])),a.push(Be.degToRad(e.values[0])),a.push(Be.degToRad(n.values[0]));for(let o=1;o<t.values.length;o++){const l=[t.values[o-1],e.values[o-1],n.values[o-1]];if(isNaN(l[0])||isNaN(l[1])||isNaN(l[2]))continue;const c=l.map(Be.degToRad),h=[t.values[o],e.values[o],n.values[o]];if(isNaN(h[0])||isNaN(h[1])||isNaN(h[2]))continue;const u=h.map(Be.degToRad),f=[h[0]-l[0],h[1]-l[1],h[2]-l[2]],d=[Math.abs(f[0]),Math.abs(f[1]),Math.abs(f[2])];if(d[0]>=180||d[1]>=180||d[2]>=180){const v=Math.max(...d)/180,p=new Te(...c,i),g=new Te(...u,i),_=new be().setFromEuler(p),x=new be().setFromEuler(g);_.dot(x)&&x.set(-x.x,-x.y,-x.z,-x.w);const M=t.times[o-1],F=t.times[o]-M,C=new be,I=new Te;for(let H=0;H<1;H+=1/v)C.copy(_.clone().slerp(x.clone(),H)),s.push(M+H*F),I.setFromQuaternion(C,i),a.push(I.x),a.push(I.y),a.push(I.z)}else s.push(t.times[o]),a.push(Be.degToRad(t.values[o])),a.push(Be.degToRad(e.values[o])),a.push(Be.degToRad(n.values[o]))}return[s,a]}}class R_{getPrevNode(){return this.nodeStack[this.currentIndent-2]}getCurrentNode(){return this.nodeStack[this.currentIndent-1]}getCurrentProp(){return this.currentProp}pushStack(t){this.nodeStack.push(t),this.currentIndent+=1}popStack(){this.nodeStack.pop(),this.currentIndent-=1}setCurrentProp(t,e){this.currentProp=t,this.currentPropName=e}parse(t){this.currentIndent=0,this.allNodes=new Zf,this.nodeStack=[],this.currentProp=[],this.currentPropName="";const e=this,n=t.split(/[\r\n]+/);return n.forEach(function(i,s){const a=i.match(/^[\s\t]*;/),o=i.match(/^[\s\t]*$/);if(a||o)return;const l=i.match("^\\t{"+e.currentIndent+"}(\\w+):(.*){",""),c=i.match("^\\t{"+e.currentIndent+"}(\\w+):[\\s\\t\\r\\n](.*)"),h=i.match("^\\t{"+(e.currentIndent-1)+"}}");l?e.parseNodeBegin(i,l):c?e.parseNodeProperty(i,c,n[++s]):h?e.popStack():i.match(/^[^\s\t}]/)&&e.parseNodePropertyContinued(i)}),this.allNodes}parseNodeBegin(t,e){const n=e[1].trim().replace(/^"/,"").replace(/"$/,""),i=e[2].split(",").map(function(l){return l.trim().replace(/^"/,"").replace(/"$/,"")}),s={name:n},a=this.parseNodeAttr(i),o=this.getCurrentNode();this.currentIndent===0?this.allNodes.add(n,s):n in o?(n==="PoseNode"?o.PoseNode.push(s):o[n].id!==void 0&&(o[n]={},o[n][o[n].id]=o[n]),a.id!==""&&(o[n][a.id]=s)):typeof a.id=="number"?(o[n]={},o[n][a.id]=s):n!=="Properties70"&&(n==="PoseNode"?o[n]=[s]:o[n]=s),typeof a.id=="number"&&(s.id=a.id),a.name!==""&&(s.attrName=a.name),a.type!==""&&(s.attrType=a.type),this.pushStack(s)}parseNodeAttr(t){let e=t[0];t[0]!==""&&(e=parseInt(t[0]),isNaN(e)&&(e=t[0]));let n="",i="";return t.length>1&&(n=t[1].replace(/^(\w+)::/,""),i=t[2]),{id:e,name:n,type:i}}parseNodeProperty(t,e,n){let i=e[1].replace(/^"/,"").replace(/"$/,"").trim(),s=e[2].replace(/^"/,"").replace(/"$/,"").trim();i==="Content"&&s===","&&(s=n.replace(/"/g,"").replace(/,$/,"").trim());const a=this.getCurrentNode();if(a.name==="Properties70"){this.parseNodeSpecialProperty(t,i,s);return}if(i==="C"){const l=s.split(",").slice(1),c=parseInt(l[0]),h=parseInt(l[1]);let u=s.split(",").slice(3);u=u.map(function(f){return f.trim().replace(/^"/,"")}),i="connections",s=[c,h],U_(s,u),a[i]===void 0&&(a[i]=[])}i==="Node"&&(a.id=s),i in a&&Array.isArray(a[i])?a[i].push(s):i!=="a"?a[i]=s:a.a=s,this.setCurrentProp(a,i),i==="a"&&s.slice(-1)!==","&&(a.a=fl(s))}parseNodePropertyContinued(t){const e=this.getCurrentNode();e.a+=t,t.slice(-1)!==","&&(e.a=fl(e.a))}parseNodeSpecialProperty(t,e,n){const i=n.split('",').map(function(h){return h.trim().replace(/^\"/,"").replace(/\s/,"_")}),s=i[0],a=i[1],o=i[2],l=i[3];let c=i[4];switch(a){case"int":case"enum":case"bool":case"ULongLong":case"double":case"Number":case"FieldOfView":c=parseFloat(c);break;case"Color":case"ColorRGB":case"Vector3D":case"Lcl_Translation":case"Lcl_Rotation":case"Lcl_Scaling":c=fl(c);break}this.getPrevNode()[s]={type:a,type2:o,flag:l,value:c},this.setCurrentProp(this.getPrevNode(),s)}}class C_{parse(t){const e=new yu(t);e.skip(23);const n=e.getUint32();if(n<6400)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+n);const i=new Zf;for(;!this.endOfContent(e);){const s=this.parseNode(e,n);s!==null&&i.add(s.name,s)}return i}endOfContent(t){return t.size()%16===0?(t.getOffset()+160+16&-16)>=t.size():t.getOffset()+160+16>=t.size()}parseNode(t,e){const n={},i=e>=7500?t.getUint64():t.getUint32(),s=e>=7500?t.getUint64():t.getUint32();e>=7500?t.getUint64():t.getUint32();const a=t.getUint8(),o=t.getString(a);if(i===0)return null;const l=[];for(let f=0;f<s;f++)l.push(this.parseProperty(t));const c=l.length>0?l[0]:"",h=l.length>1?l[1]:"",u=l.length>2?l[2]:"";for(n.singleProperty=s===1&&t.getOffset()===i;i>t.getOffset();){const f=this.parseNode(t,e);f!==null&&this.parseSubNode(o,n,f)}return n.propertyList=l,typeof c=="number"&&(n.id=c),h!==""&&(n.attrName=h),u!==""&&(n.attrType=u),o!==""&&(n.name=o),n}parseSubNode(t,e,n){if(n.singleProperty===!0){const i=n.propertyList[0];Array.isArray(i)?(e[n.name]=n,n.a=i):e[n.name]=i}else if(t==="Connections"&&n.name==="C"){const i=[];n.propertyList.forEach(function(s,a){a!==0&&i.push(s)}),e.connections===void 0&&(e.connections=[]),e.connections.push(i)}else if(n.name==="Properties70")Object.keys(n).forEach(function(s){e[s]=n[s]});else if(t==="Properties70"&&n.name==="P"){let i=n.propertyList[0],s=n.propertyList[1];const a=n.propertyList[2],o=n.propertyList[3];let l;i.indexOf("Lcl ")===0&&(i=i.replace("Lcl ","Lcl_")),s.indexOf("Lcl ")===0&&(s=s.replace("Lcl ","Lcl_")),s==="Color"||s==="ColorRGB"||s==="Vector"||s==="Vector3D"||s.indexOf("Lcl_")===0?l=[n.propertyList[4],n.propertyList[5],n.propertyList[6]]:l=n.propertyList[4],e[i]={type:s,type2:a,flag:o,value:l}}else e[n.name]===void 0?typeof n.id=="number"?(e[n.name]={},e[n.name][n.id]=n):e[n.name]=n:n.name==="PoseNode"?(Array.isArray(e[n.name])||(e[n.name]=[e[n.name]]),e[n.name].push(n)):e[n.name][n.id]===void 0&&(e[n.name][n.id]=n)}parseProperty(t){const e=t.getString(1);let n;switch(e){case"C":return t.getBoolean();case"D":return t.getFloat64();case"F":return t.getFloat32();case"I":return t.getInt32();case"L":return t.getInt64();case"R":return n=t.getUint32(),t.getArrayBuffer(n);case"S":return n=t.getUint32(),t.getString(n);case"Y":return t.getInt16();case"b":case"c":case"d":case"f":case"i":case"l":const i=t.getUint32(),s=t.getUint32(),a=t.getUint32();if(s===0)switch(e){case"b":case"c":return t.getBooleanArray(i);case"d":return t.getFloat64Array(i);case"f":return t.getFloat32Array(i);case"i":return t.getInt32Array(i);case"l":return t.getInt64Array(i)}const o=d_(new Uint8Array(t.getArrayBuffer(a))),l=new yu(o.buffer);switch(e){case"b":case"c":return l.getBooleanArray(i);case"d":return l.getFloat64Array(i);case"f":return l.getFloat32Array(i);case"i":return l.getInt32Array(i);case"l":return l.getInt64Array(i)}break;default:throw new Error("THREE.FBXLoader: Unknown property type "+e)}}}class yu{constructor(t,e){this.dv=new DataView(t),this.offset=0,this.littleEndian=e!==void 0?e:!0,this._textDecoder=new TextDecoder}getOffset(){return this.offset}size(){return this.dv.buffer.byteLength}skip(t){this.offset+=t}getBoolean(){return(this.getUint8()&1)===1}getBooleanArray(t){const e=[];for(let n=0;n<t;n++)e.push(this.getBoolean());return e}getUint8(){const t=this.dv.getUint8(this.offset);return this.offset+=1,t}getInt16(){const t=this.dv.getInt16(this.offset,this.littleEndian);return this.offset+=2,t}getInt32(){const t=this.dv.getInt32(this.offset,this.littleEndian);return this.offset+=4,t}getInt32Array(t){const e=[];for(let n=0;n<t;n++)e.push(this.getInt32());return e}getUint32(){const t=this.dv.getUint32(this.offset,this.littleEndian);return this.offset+=4,t}getInt64(){let t,e;return this.littleEndian?(t=this.getUint32(),e=this.getUint32()):(e=this.getUint32(),t=this.getUint32()),e&2147483648?(e=~e&4294967295,t=~t&4294967295,t===4294967295&&(e=e+1&4294967295),t=t+1&4294967295,-(e*4294967296+t)):e*4294967296+t}getInt64Array(t){const e=[];for(let n=0;n<t;n++)e.push(this.getInt64());return e}getUint64(){let t,e;return this.littleEndian?(t=this.getUint32(),e=this.getUint32()):(e=this.getUint32(),t=this.getUint32()),e*4294967296+t}getFloat32(){const t=this.dv.getFloat32(this.offset,this.littleEndian);return this.offset+=4,t}getFloat32Array(t){const e=[];for(let n=0;n<t;n++)e.push(this.getFloat32());return e}getFloat64(){const t=this.dv.getFloat64(this.offset,this.littleEndian);return this.offset+=8,t}getFloat64Array(t){const e=[];for(let n=0;n<t;n++)e.push(this.getFloat64());return e}getArrayBuffer(t){const e=this.dv.buffer.slice(this.offset,this.offset+t);return this.offset+=t,e}getString(t){const e=this.offset;let n=new Uint8Array(this.dv.buffer,e,t);this.skip(t);const i=n.indexOf(0);return i>=0&&(n=new Uint8Array(this.dv.buffer,e,i)),this._textDecoder.decode(n)}}class Zf{add(t,e){this[t]=e}}function P_(r){const t="Kaydara FBX Binary  \0";return r.byteLength>=t.length&&t===Jf(r,0,t.length)}function I_(r){const t=["K","a","y","d","a","r","a","\\","F","B","X","\\","B","i","n","a","r","y","\\","\\"];let e=0;function n(i){const s=r[i-1];return r=r.slice(e+i),e++,s}for(let i=0;i<t.length;++i)if(n(1)===t[i])return!1;return!0}function Mu(r){const t=/FBXVersion: (\d+)/,e=r.match(t);if(e)return parseInt(e[1]);throw new Error("THREE.FBXLoader: Cannot find the version number for the file given.")}function L_(r){return r/46186158e3}const D_=[];function Lo(r,t,e,n){let i;switch(n.mappingType){case"ByPolygonVertex":i=r;break;case"ByPolygon":i=t;break;case"ByVertice":i=e;break;case"AllSame":i=n.indices[0];break;default:console.warn("THREE.FBXLoader: unknown attribute mapping type "+n.mappingType)}n.referenceType==="IndexToDirect"&&(i=n.indices[i]);const s=i*n.dataSize,a=s+n.dataSize;return N_(D_,n.buffer,s,a)}const ul=new Te,Is=new T;function $f(r){const t=new It,e=new It,n=new It,i=new It,s=new It,a=new It,o=new It,l=new It,c=new It,h=new It,u=new It,f=new It,d=r.inheritType?r.inheritType:0;if(r.translation&&t.setPosition(Is.fromArray(r.translation)),r.preRotation){const y=r.preRotation.map(Be.degToRad);y.push(r.eulerOrder||Te.DEFAULT_ORDER),e.makeRotationFromEuler(ul.fromArray(y))}if(r.rotation){const y=r.rotation.map(Be.degToRad);y.push(r.eulerOrder||Te.DEFAULT_ORDER),n.makeRotationFromEuler(ul.fromArray(y))}if(r.postRotation){const y=r.postRotation.map(Be.degToRad);y.push(r.eulerOrder||Te.DEFAULT_ORDER),i.makeRotationFromEuler(ul.fromArray(y)),i.invert()}r.scale&&s.scale(Is.fromArray(r.scale)),r.scalingOffset&&o.setPosition(Is.fromArray(r.scalingOffset)),r.scalingPivot&&a.setPosition(Is.fromArray(r.scalingPivot)),r.rotationOffset&&l.setPosition(Is.fromArray(r.rotationOffset)),r.rotationPivot&&c.setPosition(Is.fromArray(r.rotationPivot)),r.parentMatrixWorld&&(u.copy(r.parentMatrix),h.copy(r.parentMatrixWorld));const m=e.clone().multiply(n).multiply(i),v=new It;v.extractRotation(h);const p=new It;p.copyPosition(h);const g=p.clone().invert().multiply(h),_=v.clone().invert().multiply(g),x=s,M=new It;if(d===0)M.copy(v).multiply(m).multiply(_).multiply(x);else if(d===1)M.copy(v).multiply(_).multiply(m).multiply(x);else{const D=new It().scale(new T().setFromMatrixScale(u)).clone().invert(),Y=_.clone().multiply(D);M.copy(v).multiply(m).multiply(Y).multiply(x)}const F=c.clone().invert(),C=a.clone().invert();let I=t.clone().multiply(l).multiply(c).multiply(e).multiply(n).multiply(i).multiply(F).multiply(o).multiply(a).multiply(s).multiply(C);const H=new It().copyPosition(I),S=h.clone().multiply(H);return f.copyPosition(S),I=f.clone().multiply(M),I.premultiply(h.invert()),I}function Kf(r){r=r||0;const t=["ZYX","YZX","XZY","ZXY","YXZ","XYZ"];return r===6?(console.warn("THREE.FBXLoader: unsupported Euler Order: Spherical XYZ. Animations and rotations may be incorrect."),t[0]):t[r]}function fl(r){return r.split(",").map(function(e){return parseFloat(e)})}function Jf(r,t,e){return t===void 0&&(t=0),e===void 0&&(e=r.byteLength),new TextDecoder().decode(new Uint8Array(r,t,e))}function U_(r,t){for(let e=0,n=r.length,i=t.length;e<i;e++,n++)r[n]=t[e]}function N_(r,t,e,n){for(let i=e,s=0;i<n;i++,s++)r[s]=t[i];return r}const F_=new b_;async function Su(r){try{return await F_.loadAsync(r)}catch(t){return console.warn(`[models] не удалось загрузить ${r}`,t),null}}function O_(r){for(const t of r.tracks){if(!t.name.endsWith("Hips.position"))continue;const e=t.values,n=e[0],i=e[2];for(let s=0;s<e.length;s+=3)e[s]=n,e[s+2]=i}}function wu(r){let t=null;return r.traverse(e=>{e.name==="mixamorigHips"&&(!t||Math.abs(e.position.y)>Math.abs(t.position.y))&&(t=e)}),t}function bu(r,t){r.updateMatrixWorld(!0);const e=new Fn().setFromObject(r);if(e.isEmpty()||!t.parent)return t.position.y;const n=t.parent.worldToLocal(new T(0,e.min.y,0));return t.position.y-n.y}function k_(r,t){for(const e of r.tracks){if(!e.name.endsWith("Hips.position"))continue;const n=e.values;for(let i=0;i<n.length;i++)n[i]*=t}}const B_=new Set(["rifle_walk","rifle_run","z_walk","z_run","z_attack"]);function Tu(r,t){let e=null;return r.traverse(n=>{if(e)return;const i=n;i.isSkinnedMesh&&i.skeleton&&(e=i.skeleton.bones.find(s=>s.name===t)??null)}),e||(e=r.getObjectByName(t)??null),e}async function Eu(r,t){var l,c;const e=await Su(r);if(!e)return null;const n=wu(e),i=(c=(l=e.animations)==null?void 0:l[0])==null?void 0:c.tracks.find(h=>h.name.endsWith("Hips.position")),s=i&&i.values.length>=3?i.values[1]:n?bu(e,n):0,a=new Set;e.traverse(h=>{h.isBone&&a.add(h.name)});const o=new Map;return await Promise.all(Object.entries(t).map(async([h,u])=>{var v;const f=await Su(u),d=(v=f==null?void 0:f.animations)==null?void 0:v[0];if(!f||!d)return;d.name=h,B_.has(h)&&O_(d);const m=wu(f);if(n&&m){const p=bu(f,m),g=p>1e-6?s/p:1;Number.isFinite(g)&&g>0&&Math.abs(g-1)>.02&&(k_(d,g),console.info(`[models] ${h}: таз ×${g.toFixed(3)} под рост модели`))}if(a.size){const p=d.tracks.filter(g=>a.has(g.name.slice(0,g.name.lastIndexOf("."))));p.length&&p.length<d.tracks.length&&(d.tracks=p)}o.set(h,d)})),o.size===0?null:(e.traverse(h=>{const u=h;u.isMesh&&(u.castShadow=!0,u.frustumCulled=!1)}),{scene:e,clips:o})}const oc=[{id:"artem",name:"АРТЁМ",desc:"Ночной смотритель терм",portrait:"ui/artem_face.jpg",model:"models/artem_real.fbx",stylize:!1,anims:{rifle_idle:"models/rifle_idle.fbx",rifle_walk:"models/rifle_walk.fbx",rifle_run:"models/rifle_run.fbx",rifle_fire:"models/rifle_fire.fbx",rifle_reload:"models/rifle_reload.fbx",jump:"models/jump.fbx",death:"models/death.fbx"}}],Qf="ns_character";function Hc(){try{const r=localStorage.getItem(Qf),t=oc.find(e=>e.id===r);if(t)return t}catch{}return oc[0]}function z_(r){try{localStorage.setItem(Qf,r)}catch{}}function td(r){const t=new Map,e=new Map,n=r.clone();return ed(r,n,function(i,s){t.set(s,i),e.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const s=i,a=t.get(i),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return e.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function ed(r,t,e){e(r,t);for(let n=0;n<r.children.length;n++)ed(r.children[n],t.children[n],e)}const Rn={player:{speed:5.2,sprintSpeed:7.4,aimSpeed:2.8,jumpSpeed:7,gravity:20,radius:.42,height:1.75,maxHp:100,regenDelay:6,regenRate:5,waterSlow:.55},camera:{sens:.0023,dist:4.4,aimDist:2.1,shoulder:.6,aimShoulder:.85,height:1.55,minPitch:-1.15,maxPitch:1.3,fov:70,aimFov:56},weapon:{damage:26,fireInterval:.125,magSize:30,reloadTime:1.4,spreadHip:.02,spreadAim:.004,range:90,recoil:.0065},zombie:{baseHp:35,hpPerWave:6,dmg:10,attackRange:1.8,attackInterval:1,hitMoment:.45,baseSpeedMin:1.6,baseSpeedMax:2.6,speedPerWave:.09,radius:.42,maxHitHeight:1.5},waves:{baseCount:3,perWave:2,spawnInterval:.4,intermission:4,firstDelay:1.5,clearBonus:50,clearHeal:20,killScore:10,spawnRadius:28,maxAlive:35},pickups:{dropChance:.16,healAmount:25,lifetime:20},arena:{east:68,south:32}};class nd{constructor(t){this.max=t,this.deathFns=[],this.damageFns=[],this.current=t}get isDead(){return this.current<=0}get ratio(){return Math.max(this.current/this.max,0)}damage(t){if(!this.isDead){this.current=Math.max(0,this.current-t);for(const e of this.damageFns)e(t);if(this.isDead)for(const e of this.deathFns)e()}}heal(t){this.isDead||(this.current=Math.min(this.max,this.current+t))}reset(){this.current=this.max}onDamage(t){this.damageFns.push(t)}onDeath(t){this.deathFns.push(t)}}class H_{constructor(){this.handlers={}}setFor(t){const e=this.handlers;return e[t]??(e[t]=new Set)}on(t,e){this.setFor(t).add(e)}off(t,e){var n;(n=this.handlers[t])==null||n.delete(e)}emit(t,...e){var n;(n=this.handlers[t])==null||n.forEach(i=>i(...e))}}const An=new H_,Qe=Rn.zombie,Ei=new T,V_=new T,Pr=class Pr{constructor(t,e,n,i){this.level=n,this.flow=i,this.mesh=new Ae,this.hitMeshes=[],this.expired=!1,this.state="spawn",this.t=0,this.arms=[],this.wobble=Math.random()*Math.PI*2,this.attackDidHit=!1,this.model=null,this.mixer=null,this.actions=new Map,this.currentAction="",this.spawnDur=.9,this.deathDur=2.2,this.position=t.clone(),this.speed=Qe.baseSpeedMin+Math.random()*(Qe.baseSpeedMax-Qe.baseSpeedMin)+e*Qe.speedPerWave,this.scaleK=.95+Math.random()*.35,this.health=new nd(Qe.baseHp+e*Qe.hpPerWave),this.buildMesh(),Pr.asset&&this.attachModel(Pr.asset),this.level.resolveCapsule(this.position,Qe.radius,1.7),this.position.y=this.level.groundHeightAt(this.position.x,this.position.z,this.position.y),this.mesh.position.set(this.position.x,this.position.y+(this.model?0:-1.6),this.position.z),this.health.onDeath(()=>{this.state="dead",this.t=0})}attachModel(t){var a,o;for(const l of[...this.mesh.children])l.visible=!1;const e=td(t.scene),n=new Fn().setFromObject(e).getSize(new T);e.scale.setScalar(n.y>0?1.62*this.scaleK/n.y:.01),e.rotation.y=Math.PI,this.mesh.add(e),this.model=e,this.mixer=new Bf(e);for(const[l,c]of t.clips)this.actions.set(l,this.mixer.clipAction(c));this.spawnDur=((a=t.clips.get("z_spawn"))==null?void 0:a.duration)??.9,this.deathDur=((o=t.clips.get("z_death"))==null?void 0:o.duration)??2.2;const i=(Math.random()-.5)*.1,s=(Math.random()-.5)*.2;e.traverse(l=>{const c=l;if(!c.isMesh)return;const u=(Array.isArray(c.material)?c.material:[c.material]).map(f=>{const d=f.clone();return d.color.offsetHSL(i,0,s),d});c.material=Array.isArray(c.material)?u:u[0]})}play(t,e=.2,n=!1){if(!this.mixer||this.currentAction===t)return;const i=this.actions.get(t);if(!i)return;const s=this.actions.get(this.currentAction);i.reset(),n?(i.setLoop(Sr,1),i.clampWhenFinished=!0):i.setLoop(xc,1/0),i.play(),s&&s!==i&&s.crossFadeTo(i,e,!1),this.currentAction=t}get isDead(){return this.state==="dead"}buildMesh(){const t=this.scaleK,e=1.6*t,n=.5*t,i=.2+Math.random()*.08,s=new Ht({color:new Tt().setHSL(i,.22,.52),roughness:.95}),a=(d,m=.9)=>new Ht({color:d,roughness:m}),o=(d,m,v,p,g,_=!1)=>{const x=new Ot(d,m);return x.position.set(v,p,g),x.castShadow=!0,this.mesh.add(x),_&&(x.userData.zombie=this,this.hitMeshes.push(x)),x};o(new Uc(n,Math.max(e-2*n,.35),5,12),s,0,e/2,0,!0),o(new hn(n*1.02,10,8),s,0,e*.48,-n*.3,!0);const l=Math.floor(Math.random()*3);if(l===0)o(new Ft(n*2.2,e*.6,n*1.6),a(11776168),0,e*.6,n*.25),o(new Ft(n*2.3,.09,n*1.65),a(8881018),0,e*.38,n*.25);else if(l===1){const d=[16739229,16752686,3654304],m=new Ot(new sr(n*1.3,.15,8,18),a(d[Math.floor(Math.random()*d.length)],.6));m.rotation.x=Math.PI/2,m.position.y=e*.5,m.castShadow=!0,this.mesh.add(m),o(new Ft(n*1.7,.24,n*1.35),a(2573678),0,e*.3,0)}else o(new Ft(n*2.05,e*.26,n*1.6),a(14210511),0,e*.42,0),o(new Ft(n*2.35,.13,n*1.15),a(14210511),0,e*.88,0);const c=e+n*.18;if(o(new hn(n*.55,10,8),s,0,c,0,!0),l===1){const d=[14174826,3833538,14196778];o(new hn(n*.57,10,8,0,Math.PI*2,0,Math.PI/2.2),a(d[Math.floor(Math.random()*d.length)],.6),0,c+.01,0)}else l===2&&o(new de(n*.38,n*.52,.3,10),a(14210511),0,c+n*.42,0);const h=new En({color:16720401}),u=new hn(.045,6,6);for(const d of[-1,1])o(u,h,d*.1*t,c+.05,-n*.48);const f=new Ft(.12,.12,.6);for(const d of[-1,1])this.arms.push(o(f,s,d*(n+.02),e*.68,-.38)),o(new Ft(.16,.09,.3),a(15263456,.7),d*.16,.05,-.05)}update(t,e,n,i){this.t+=t;const s=e.x-this.position.x,a=e.z-this.position.z,o=Math.hypot(s,a),l=Math.abs(e.y-this.position.y)<Qe.maxHitHeight;if(this.state==="spawn"){if(this.model&&this.mixer)this.play("z_spawn",.05,!0),this.mixer.update(t),this.mesh.position.set(this.position.x,this.position.y,this.position.z),this.t>=this.spawnDur-.15&&(this.state="chase",this.t=0);else{const c=Math.min(this.t/.9,1);this.mesh.position.set(this.position.x,this.position.y-1.6*(1-c),this.position.z),c>=1&&(this.state="chase",this.t=0)}this.faceTowards(s,a);return}if(this.state==="dead"){let c=2.2;this.model&&this.mixer?(this.play("z_death",.15,!0),this.mixer.update(t),c=this.deathDur+.6):this.mesh.rotation.x=-Math.min(this.t/.5,1)*1.5;let h=this.position.y;this.t>c&&(h-=(this.t-c)*.8),this.mesh.position.set(this.position.x,h,this.position.z),this.t>c+1.4&&(this.expired=!0);return}if(this.state==="chase"){if(this.mesh.rotation.x=0,i){const c=o>.001?1/o:0;Ei.set(s*c,0,a*c);const h=Math.abs(e.y-this.position.y)>.5;if(o>2.2||h){const m=this.flow.direction(this.position.x,this.position.z,V_);m&&(h?Ei.copy(m):Ei.multiplyScalar(.3).addScaledVector(m,.7).normalize())}for(const m of n){if(m===this||m.isDead)continue;const v=this.position.x-m.position.x,p=this.position.z-m.position.z,g=v*v+p*p;if(g<.81&&g>1e-6){const _=Math.sqrt(g),x=(.9-_)/.9;Ei.x+=v/_*x*1.2,Ei.z+=p/_*x*1.2}}Ei.normalize();let u=this.speed;this.level.isInWater(this.position.x,this.position.z)&&(u*=Rn.player.waterSlow),this.position.x+=Ei.x*u*t,this.position.z+=Ei.z*u*t;const f=Math.hypot(e.x-this.position.x,e.z-this.position.z);if(f<.85&&f>1e-4){const m=.85/f;this.position.x=e.x-(e.x-this.position.x)*m,this.position.z=e.z-(e.z-this.position.z)*m}this.level.resolveCapsule(this.position,Qe.radius*this.scaleK,1.7);const d=this.level.groundHeightAt(this.position.x,this.position.z,this.position.y);this.position.y=d>=this.position.y?d:Math.max(d,this.position.y-7*t),this.model&&this.mixer?(this.play(this.speed>2.4?"z_run":"z_walk",.25),this.mixer.update(t),this.mesh.position.set(this.position.x,this.position.y,this.position.z)):(this.wobble+=t*this.speed*2.2,this.mesh.rotation.z=Math.sin(this.wobble)*.07,this.arms[0].rotation.x=Math.sin(this.wobble*1.3)*.2-.1,this.arms[1].rotation.x=Math.sin(this.wobble*1.3+1.2)*.2-.1,this.mesh.position.set(this.position.x,this.position.y+Math.abs(Math.sin(this.wobble))*.05,this.position.z)),o<Qe.attackRange&&l&&(this.state="attack",this.t=0,this.attackDidHit=!1),this.faceTowards(s,a);return}else this.model&&this.mixer?(this.play("z_idle",.3),this.mixer.update(t)):(this.wobble+=t*1.5,this.mesh.rotation.z=Math.sin(this.wobble)*.05);this.faceTowards(s,a),this.mesh.position.set(this.position.x,this.position.y,this.position.z);return}if(this.faceTowards(s,a),this.model&&this.mixer)this.play("z_attack",.15),this.mixer.update(t);else{const c=Math.min(this.t/Qe.attackInterval,1);this.mesh.rotation.x=-Math.sin(c*Math.PI)*.45}!this.attackDidHit&&this.t>=Qe.attackInterval*Qe.hitMoment&&(this.attackDidHit=!0,o<Qe.attackRange+.6&&l&&i&&An.emit("playerDamaged",Qe.dmg)),this.t>=Qe.attackInterval&&(this.t=0,this.attackDidHit=!1,(!(o<Qe.attackRange&&l)||!i)&&(this.state="chase",this.mesh.rotation.x=0)),this.mesh.position.set(this.position.x,this.position.y,this.position.z)}faceTowards(t,e){t*t+e*e<1e-6||(this.mesh.rotation.y=Math.atan2(-t,-e))}dispose(t){t.remove(this.mesh),this.mesh.traverse(e=>{const n=e;n.geometry&&n.geometry.dispose(),n.material&&(Array.isArray(n.material)?n.material:[n.material]).forEach(i=>i.dispose())})}};Pr.asset=null;let la=Pr;class G_{constructor(){this.panel=document.getElementById("charselect"),this.btn=document.getElementById("btn-char"),this.btn.addEventListener("click",t=>{t.stopPropagation(),this.open()}),this.panel.addEventListener("click",t=>t.stopPropagation()),document.getElementById("char-back").addEventListener("click",()=>this.close()),this.panel.querySelectorAll(".char-card:not(.locked)").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.char;e&&oc.some(n=>n.id===e)&&(z_(e),this.refresh(),this.close())})}),this.refresh()}refresh(){const t=Hc();this.btn.textContent=`ПЕРСОНАЖ: ${t.name} ▸`,this.panel.querySelectorAll(".char-card").forEach(n=>{n.classList.toggle("selected",n.dataset.char===t.id)});const e=document.getElementById("player-name");e&&(e.textContent=t.name)}open(){this.panel.classList.remove("hidden")}close(){this.panel.classList.add("hidden")}}function jn(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new ge;let c=0;for(let h=0;h<r.length;++h){const u=r[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<r.length;++f){const d=r[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=r[f].attributes.position.count}l.setIndex(u)}for(const h in s){const u=Au(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][f]);const m=Au(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Au(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){const h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const a=new t(s),o=new sn(a,e,n);let l=0;for(let c=0;c<r.length;++c){const h=r[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){const v=h.getComponent(f,m);o.setComponent(f+u,m,v)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}class Sa extends Ot{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new ln;const n=this,i=e.color!==void 0?new Tt(e.color):new Tt(8355711),s=e.textureWidth||512,a=e.textureHeight||512,o=e.clipBias||0,l=e.shader||Sa.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new Li,u=new T,f=new T,d=new T,m=new It,v=new T(0,0,-1),p=new se,g=new T,_=new T,x=new se,M=new It,F=this.camera,C=new Hi(s,a,{samples:c,type:er}),I=new xn({name:l.name!==void 0?l.name:"unspecified",uniforms:as.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});I.uniforms.tDiffuse.value=C.texture,I.uniforms.color.value=i,I.uniforms.textureMatrix.value=M,this.material=I,this.onBeforeRender=function(H,S,y){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(y.matrixWorld),m.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),g.subVectors(f,d),g.dot(u)>0)return;g.reflect(u).negate(),g.add(f),m.extractRotation(y.matrixWorld),v.set(0,0,-1),v.applyMatrix4(m),v.add(d),_.subVectors(f,v),_.reflect(u).negate(),_.add(f),F.position.copy(g),F.up.set(0,1,0),F.up.applyMatrix4(m),F.up.reflect(u),F.lookAt(_),F.far=y.far,F.updateMatrixWorld(),F.projectionMatrix.copy(y.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(F.projectionMatrix),M.multiply(F.matrixWorldInverse),M.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(F.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const D=F.projectionMatrix;x.x=(Math.sign(p.x)+D.elements[8])/D.elements[0],x.y=(Math.sign(p.y)+D.elements[9])/D.elements[5],x.z=-1,x.w=(1+D.elements[10])/D.elements[14],p.multiplyScalar(2/p.dot(x)),D.elements[2]=p.x,D.elements[6]=p.y,D.elements[10]=p.z+1-o,D.elements[14]=p.w,n.visible=!1;const Y=H.getRenderTarget(),Z=H.xr.enabled,it=H.shadowMap.autoUpdate;H.xr.enabled=!1,H.shadowMap.autoUpdate=!1,H.setRenderTarget(C),H.state.buffers.depth.setMask(!0),H.autoClear===!1&&H.clear(),H.render(S,F),H.xr.enabled=Z,H.shadowMap.autoUpdate=it,H.setRenderTarget(Y);const R=y.viewport;R!==void 0&&H.state.viewport(R),n.visible=!0},this.getRenderTarget=function(){return C},this.dispose=function(){C.dispose(),n.material.dispose()}}}Sa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function ac(r,t,e,n,i,s){const a=t-n/2,o=t+n/2,l=e-i/2,c=e+i/2;return r.moveTo(a+s,l),r.lineTo(o-s,l),r.absarc(o-s,l+s,s,-Math.PI/2,0,!1),r.lineTo(o,c-s),r.absarc(o-s,c-s,s,0,Math.PI/2,!1),r.lineTo(a+s,c),r.absarc(a+s,c-s,s,Math.PI/2,Math.PI,!1),r.lineTo(a,l+s),r.absarc(a+s,l+s,s,Math.PI,Math.PI*1.5,!1),r}function W_(r,t,e,n,i,s,a){const o=ac(new Jn,r,-t,e+2*s,n+2*s,i+s);o.holes.push(ac(new ra,r,-t,e,n,i));const l=.03,c=new ir(o,{depth:a-2*l,bevelEnabled:!0,bevelThickness:l,bevelSize:l*.8,bevelSegments:2,curveSegments:14});return c.rotateX(-Math.PI/2),c.translate(0,l,0),c}function Do(r,t,e,n,i,s,a,o=[],l=["w","e","n","s"]){const h=[],u=[],f=p=>{if(p.x1-p.x0<.05||p.z1-p.z0<.05)return;u.push(p);const g=new Jn;g.moveTo(p.x0,-p.z0),g.lineTo(p.x1,-p.z0),g.lineTo(p.x1,-p.z1),g.lineTo(p.x0,-p.z1),g.closePath(),h.push(g)},d=(p,g,_,x)=>{if(!l.includes(p))return;const M=o.filter(C=>C.side===p).sort((C,I)=>C.from-I.from);let F=g;for(const C of M)C.from>F&&f(x(F,Math.min(C.from,_))),F=Math.max(F,C.to);F<_&&f(x(F,_))};if(d("n",r+i,t-i,(p,g)=>({x0:p,x1:g,z0:e-s,z1:e})),d("s",r+i,t-i,(p,g)=>({x0:p,x1:g,z0:n,z1:n+s})),d("w",e+i,n-i,(p,g)=>({x0:r-s,x1:r,z0:p,z1:g})),d("e",e+i,n-i,(p,g)=>({x0:t,x1:t+s,z0:p,z1:g})),i>0){const p=[[r+i,-(e+i),Math.PI/2,Math.PI],[t-i,-(e+i),0,Math.PI/2],[t-i,-(n-i),-Math.PI/2,0],[r+i,-(n-i),Math.PI,Math.PI*1.5]];for(const[g,_,x,M]of p){const F=new Jn;F.absarc(g,_,i+s,x,M,!1),F.absarc(g,_,i,M,x,!0),h.push(F)}}const m=h.map(p=>{const g=new ir(p,{depth:a-.06,bevelEnabled:!0,bevelThickness:.03,bevelSize:.024,bevelSegments:2,curveSegments:14});return g.rotateX(-Math.PI/2),g.translate(0,.03,0),g.index?g.toNonIndexed():g}),v=jn(m);if(!v)throw new Error("rimWithGaps: не удалось собрать бортик");return{geometry:v,straight:u}}const lc=4,ca=20,Ru=.5,id=`
  uniform mat4 textureMatrix;
  attribute vec4 pool;       // центр (x, z) и половины размеров чаши
  attribute vec3 poolShape;  // глубина, радиус скругления углов, поворот чаши
  attribute vec4 poolOpen;   // сторона без стенки (0 — нет, 1..4 = w e n s) и участок на ней
  varying vec4 vMirrorCoord;
  varying vec3 vWorldPos;
  varying vec4 vPool;
  varying float vDepth;
  varying float vRadius;
  varying float vRot;
  varying vec4 vOpen;
  #include <common>
  #include <fog_pars_vertex>
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    vPool = pool;
    vDepth = poolShape.x;
    vRadius = poolShape.y;
    vRot = poolShape.z;
    vOpen = poolOpen;
    vMirrorCoord = textureMatrix * vec4(position, 1.0);
    vec4 mvPosition = viewMatrix * worldPos;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`,sd=`
  uniform sampler2D tDiffuse;   // отражение (Reflector)
  uniform sampler2D tNormal;    // бесшовная карта ряби
  uniform vec3 color;           // нужен Reflector'у, не используется
  uniform float time;
  uniform float waterY;
  uniform float ripple;
  uniform vec3 sunDir;
  uniform vec3 sunColor;
  uniform vec3 skyTop;
  uniform vec3 skyMid;
  uniform vec3 skyHorizon;
  uniform vec3 envColor;
  uniform vec3 tileColor;
  uniform vec3 groutColor;
  uniform vec3 absorb;
  uniform vec3 scatterColor;
  uniform vec3 glowColor;
  uniform vec3 ambient;
  uniform vec4 jets[${lc}];
  uniform vec4 lamps[${ca}];
  varying vec4 vMirrorCoord;
  varying vec3 vWorldPos;
  varying vec4 vPool;
  varying float vDepth;
  varying float vRadius;
  varying float vRot;
  varying vec4 vOpen;
  #include <common>
  #include <fog_pars_fragment>

  vec2 hash22(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return fract(sin(p) * 43758.5453);
  }
  float hash12(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x),
               mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
  }

  // расстояние до границы ближайших «ячеек»: ~0 на стыках — это и есть линии каустики
  float cellEdge(vec2 p, float t) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    float d1 = 8.0;
    float d2 = 8.0;
    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        vec2 g = vec2(float(x), float(y));
        vec2 o = hash22(i + g);
        o = 0.5 + 0.42 * sin(t * (0.5 + 0.5 * o) + 6.2831 * o);
        float d = length(g + o - f);
        if (d < d1) { d2 = d1; d1 = d; }
        else if (d < d2) { d2 = d; }
      }
    }
    return d2 - d1;
  }

  float caustics(vec2 p, float t, float blur) {
    float c = 1.0 - smoothstep(0.0, 0.1 + blur, cellEdge(p * 1.3, t));
    #ifndef LOW_SPEC
      c = c * 0.7 + 0.5 * (1.0 - smoothstep(0.0, 0.09 + blur, cellEdge(p * 2.1 + 7.3, t * 1.27)));
    #endif
    return c / (1.0 + blur * 6.0); // вдали линии сливаются — гасим, чтобы не рябило
  }

  vec3 tiles(vec2 p, float size) {
    vec2 q = p / size;
    vec2 f = fract(q) - 0.5;
    vec2 w = fwidth(q);
    float aa = max(w.x, w.y);
    float edge = max(abs(f.x), abs(f.y));
    float grout = smoothstep(0.44 - aa, 0.44 + aa, edge);
    grout *= 1.0 - smoothstep(0.25, 0.6, aa); // мелкую сетку вдали не рисуем — муар
    vec3 c = tileColor * (0.9 + 0.1 * hash12(floor(q)));
    return mix(c, groutColor, grout * 0.85);
  }

  vec3 skyColor(vec3 dir) {
    float h = dir.y;
    vec3 c = mix(skyHorizon, skyMid, smoothstep(-0.02, 0.25, h));
    c = mix(c, skyTop, smoothstep(0.25, 0.8, h));
    // у горизонта — сосны, забор и корпус
    return mix(c, envColor, 1.0 - smoothstep(0.02, 0.16, h));
  }

  void main() {
    vec2 p = vWorldPos.xz;

    // --- рябь: три слоя одной карты, разный масштаб и направление
    vec2 slope = (texture2D(tNormal, p * 0.085 + vec2(time * 0.011, time * 0.006)).xy * 2.0 - 1.0) * 0.5;
    slope += (texture2D(tNormal, p * 0.19 + vec2(-time * 0.009, time * 0.014)).xy * 2.0 - 1.0) * 0.35;
    slope += (texture2D(tNormal, p * 0.47 + vec2(time * 0.024, -time * 0.019)).xy * 2.0 - 1.0) * 0.22;
    slope *= ripple;

    // --- массажные пушки: бурление и пена
    float foam = 0.0;
    for (int i = 0; i < ${lc}; i++) {
      vec4 j = jets[i];
      float k = 1.0 - smoothstep(j.z * 0.3, j.z, length(p - j.xy));
      if (k > 0.0) {
        slope += (texture2D(tNormal, p * 0.9 + vec2(time * 0.21, time * 0.17)).xy * 2.0 - 1.0) * k * j.w;
        float n = vnoise(p * 3.5 + vec2(time * 0.9, -time * 0.6)) * 0.6
                + vnoise(p * 8.0 - vec2(time * 1.4, time * 1.1)) * 0.4;
        foam = max(foam, k * smoothstep(0.5, 0.78, n + k * 0.22));
      }
    }

    vec3 N = normalize(vec3(slope.x, 1.0, slope.y));
    vec3 V = normalize(cameraPosition - vWorldPos);
    float fresnel = 0.02 + 0.98 * pow(1.0 - max(dot(N, V), 0.0), 5.0);

    // --- отражение
    #ifdef USE_MIRROR
      vec2 muv = vMirrorCoord.xy / vMirrorCoord.w + N.xz * 0.09;
      vec3 refl = texture2D(tDiffuse, muv).rgb;
    #else
      vec3 refl = skyColor(reflect(-V, N));
    #endif

    // --- сквозь воду: преломлённый луч до стенки или дна чаши
    vec3 T = refract(-V, N, 0.75);
    T.y = min(T.y, -0.04);
    // луч — в осях чаши (центр в нуле, чаша может быть повёрнута)
    vec2 cs = vec2(cos(vRot), sin(vRot));
    vec2 dp = p - vPool.xy;
    vec3 o = vec3(dp.x * cs.x + dp.y * cs.y, waterY, -dp.x * cs.y + dp.y * cs.x);
    T = vec3(T.x * cs.x + T.z * cs.y, T.y, -T.x * cs.y + T.z * cs.x);
    vec2 lo = -vPool.zw;
    vec2 hi = vPool.zw;
    float tFloor = -vDepth / T.y;
    float tx = T.x > 0.0 ? (hi.x - o.x) / T.x : (lo.x - o.x) / min(T.x, -1e-4);
    float tz = T.z > 0.0 ? (hi.y - o.z) / T.z : (lo.y - o.z) / min(T.z, -1e-4);
    // проём в стенке: вода продолжается в соседнюю чашу — луч идёт дальше, до дна
    if (vOpen.x > 0.5) {
      if (vOpen.x < 2.5) {
        bool facing = vOpen.x < 1.5 ? T.x < 0.0 : T.x > 0.0;
        float zh = o.z + T.z * tx;
        if (facing && zh > vOpen.y && zh < vOpen.z) tx = 1e6;
      } else {
        bool facing = vOpen.x < 3.5 ? T.z < 0.0 : T.z > 0.0;
        float xh = o.x + T.x * tz;
        if (facing && xh > vOpen.y && xh < vOpen.z) tz = 1e6;
      }
    }
    float tWall = min(tx, tz);
    // скруглённые углы: если стенку «коробки» луч встретил в угловом квадрате,
    // на самом деле он вышел через дугу — берём выход из окружности угла
    vec2 rel = o.xz + T.xz * tWall;
    vec2 q = abs(rel) - (vPool.zw - vRadius);
    bool onArc = false;
    if (vRadius > 0.0 && q.x > 0.0 && q.y > 0.0) {
      vec2 oc = o.xz - sign(rel) * (vPool.zw - vRadius);
      vec2 dd = T.xz;
      float a2 = dot(dd, dd);
      float bq = dot(oc, dd);
      float disc = bq * bq - a2 * (dot(oc, oc) - vRadius * vRadius);
      if (a2 > 1e-6 && disc > 0.0) {
        tWall = min(tWall, max((-bq + sqrt(disc)) / a2, 0.0));
        onArc = true;
      }
    }
    float t = max(min(tFloor, tWall), 0.0);
    vec3 hitL = o + T * t;   // точка на чаше в её осях — плитка ложится вдоль стенок
    vec3 hit = vec3(vPool.x + hitL.x * cs.x - hitL.z * cs.y, hitL.y, vPool.y + hitL.x * cs.y + hitL.z * cs.x);
    bool onFloor = tFloor <= tWall;
    vec2 tuv = onFloor ? hitL.xz : (onArc ? vec2(hitL.x + hitL.z, hitL.y) : (tx < tz ? hitL.zy : hitL.xy));
    vec3 surf = tiles(tuv, 0.25);

    float blur = clamp(length(fwidth(hit.xz)) * 1.5, 0.0, 1.0);
    float caus = caustics(hit.xz, time * 0.9, blur) * (onFloor ? 1.0 : 0.45);

    vec3 light = ambient + sunColor * caus * 0.6;
    for (int i = 0; i < ${ca}; i++) {
      vec4 L = lamps[i];
      vec3 dl = hit - L.xyz;
      float d2 = dot(dl, dl);
      light += glowColor * (L.w / (1.0 + 2.2 * d2));
      light += vec3(0.75, 1.0, 1.0) * L.w * 2.2 * (1.0 - smoothstep(0.004, 0.03, d2)); // сам фонарь
    }
    float lightDepth = waterY - hit.y;
    vec3 trans = exp(-absorb * (t + lightDepth));
    vec3 body = surf * light * trans + (scatterColor + glowColor * 0.08) * (1.0 - trans);

    // --- блик солнца
    vec3 H = normalize(sunDir + V);
    float nh = max(dot(N, H), 0.0);
    vec3 spec = sunColor * (pow(nh, 700.0) * 6.0 + pow(nh, 90.0) * 0.12);

    vec3 col = mix(body, refl, fresnel) + spec;
    col = mix(col, vec3(0.9, 0.96, 1.0) * (ambient + 0.35), foam * 0.85);

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`,dl={name:"PoolWater",uniforms:as.merge([wt.fog,{tDiffuse:{value:null},tNormal:{value:null},color:{value:null},textureMatrix:{value:new It},time:{value:0},waterY:{value:0},ripple:{value:.32},sunDir:{value:new T(0,1,0)},sunColor:{value:new Tt},skyTop:{value:new Tt},skyMid:{value:new Tt},skyHorizon:{value:new Tt},envColor:{value:new Tt(.05,.055,.06)},tileColor:{value:new Tt(12771555)},groutColor:{value:new Tt(8363682)},absorb:{value:new T(.55,.09,.07)},scatterColor:{value:new Tt(.012,.1,.13)},glowColor:{value:new Tt(3130582)},ambient:{value:new Tt(.32,.36,.42)},jets:{value:[]},lamps:{value:[]}}]),vertexShader:id,fragmentShader:sd};class X_{constructor(t){const e=Y_(t.pools);if(t.lowSpec)this.mirror=null,this.mesh=new Ot(e,new xn({name:dl.name,uniforms:as.clone(dl.uniforms),vertexShader:id,fragmentShader:sd}));else{const[s,a]=Cu();this.mirror=new Sa(e,{shader:dl,textureWidth:s,textureHeight:a,clipBias:.003,multisample:0}),this.mesh=this.mirror}const n=this.mesh.material;this.mat=n,n.fog=!0,n.defines=t.lowSpec?{LOW_SPEC:""}:{USE_MIRROR:""};const i=n.uniforms;i.tNormal.value=j_(256),i.waterY.value=t.waterY,i.sunDir.value=t.sunDir.clone().normalize(),i.sunColor.value=new Tt(t.sunColor),i.skyTop.value=new Tt(t.sky.top),i.skyMid.value=new Tt(t.sky.mid),i.skyHorizon.value=new Tt(t.sky.horizon),i.jets.value=Array.from({length:lc},(s,a)=>{const o=t.jets[a];return o?new se(o.x,o.z,o.r,.85):new se(0,0,.001,0)}),i.lamps.value=q_(t.pools,t.waterY),this.mesh.rotation.x=-Math.PI/2,this.mesh.position.y=t.waterY,this.mesh.userData.water=!0}update(t){this.mat.uniforms.time.value=t}setSize(t){if(!this.mirror)return;const[e,n]=Cu(t);this.mirror.getRenderTarget().setSize(e,n)}}function Cu(r=Math.min(window.devicePixelRatio,2)){const t=r;return[Math.max(256,Math.round(window.innerWidth*t*Ru)),Math.max(256,Math.round(window.innerHeight*t*Ru))]}function Y_(r){const t=r.map(n=>{var f,d;const i=n.rot??0,s=new Zr(ac(new Jn,0,0,n.w,n.d,n.radius),12);s.rotateZ(-i),s.translate(n.x,-n.z,0);const a=s.attributes.position.count,o=new Float32Array(a*4),l=new Float32Array(a*3),c=new Float32Array(a*4),h=n.open?{w:1,e:2,n:3,s:4}[n.open.side]:0,u=n.open&&(n.open.side==="w"||n.open.side==="e")?n.z:n.x;for(let m=0;m<a;m++)o.set([n.x,n.z,n.w/2,n.d/2],m*4),l.set([n.depth,n.radius,i],m*3),c.set([h,(((f=n.open)==null?void 0:f.from)??0)-u,(((d=n.open)==null?void 0:d.to)??0)-u,0],m*4);return s.setAttribute("pool",new sn(o,4)),s.setAttribute("poolShape",new sn(l,3)),s.setAttribute("poolOpen",new sn(c,4)),s}),e=jn(t);if(!e)throw new Error("PoolWater: не удалось собрать геометрию бассейнов");return e}function q_(r,t){const e=[];for(const i of r){const s=t-Math.min(.55,i.depth*.6),a=.03,o=Math.cos(i.rot??0),l=Math.sin(i.rot??0),c=(u,f)=>new se(i.x+u*o-f*l,s,i.z+u*l+f*o,.55),h=Math.max(1,Math.round(i.w/6));for(let u=0;u<h;u++){const f=-i.w/2+i.w*(u+.5)/h;e.push(c(f,-i.d/2+a)),e.push(c(f,i.d/2-a))}i.w>=12&&(e.push(c(-i.w/2+a,0)),e.push(c(i.w/2-a,0)))}const n=e.slice(0,ca);for(;n.length<ca;)n.push(new se(0,-100,0,0));return n}function j_(r){let t=3107741;const e=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),n=c=>c*c*c*(c*(c*6-15)+10),i=new Float32Array(r*r),s=[[8,1],[16,.55],[32,.3],[64,.16]];for(const[c,h]of s){const u=new Float32Array(c*c);for(let d=0;d<u.length;d++)u[d]=e()*2-1;const f=r/c;for(let d=0;d<r;d++){const m=d/f,v=Math.floor(m),p=n(m-v),g=v%c*c,_=(v+1)%c*c;for(let x=0;x<r;x++){const M=x/f,F=Math.floor(M),C=n(M-F),I=F%c,H=(F+1)%c,S=u[g+I]+(u[g+H]-u[g+I])*C,y=u[_+I]+(u[_+H]-u[_+I])*C;i[d*r+x]+=(S+(y-S)*p)*h}}}const a=new Uint8Array(r*r*4),o=1.5;for(let c=0;c<r;c++)for(let h=0;h<r;h++){const u=i[c*r+(h-1+r)%r],f=i[c*r+(h+1)%r],d=i[(c-1+r)%r*r+h],m=i[(c+1)%r*r+h];let v=(u-f)*o,p=(d-m)*o,g=1;const _=Math.hypot(v,p,g);v/=_,p/=_,g/=_;const x=(c*r+h)*4;a[x]=Math.round((v*.5+.5)*255),a[x+1]=Math.round((p*.5+.5)*255),a[x+2]=Math.round((g*.5+.5)*255),a[x+3]=255}const l=new Rc(a,r,r,Tn);return l.wrapS=l.wrapT=gn,l.magFilter=Un,l.minFilter=di,l.generateMipmaps=!0,l.needsUpdate=!0,l}function Z_(r,t,e){const n=r.radius??0,i=Math.abs(t)-(r.w/2-.5-n),s=Math.abs(e)-(r.d/2-.5-n);return i<=0||s<=0||Math.hypot(i,s)<=n}const $_=`
  uniform float time;
  uniform float waterY;
  uniform vec2 wind;
  attribute vec4 aSpawn;   // x, z, фаза 0..1, размер
  attribute vec4 aSeed;    // жизнь (с), скорость подъёма, завихрение, случайное 0..1
  varying vec2 vUv;
  varying float vAlpha;
  varying float vWorldY;
  #include <common>
  #include <fog_pars_vertex>
  void main() {
    float life = aSeed.x;
    float age = fract(time / life + aSpawn.z);
    float rnd = aSeed.w;
    vec3 c = vec3(aSpawn.x, waterY + 0.35 + age * aSeed.y * life, aSpawn.y);
    c.xz += wind * age * life;
    c.xz += vec2(sin(time * 0.31 + rnd * 6.28), cos(time * 0.27 + rnd * 5.1)) * aSeed.z * age;
    float size = aSpawn.w * (0.75 + age * 1.5);

    vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
    vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    float a = rnd * 6.28 + time * 0.06 * (rnd - 0.5);
    vec2 q = mat2(cos(a), sin(a), -sin(a), cos(a)) * position.xy;
    vec3 wp = c + (right * q.x + up * q.y) * size;

    // одна из четырёх форм клуба в атласе 2×2
    float cell = floor(rnd * 3.999);
    vUv = (position.xy + 0.5) * 0.5 + vec2(mod(cell, 2.0), floor(cell / 2.0)) * 0.5;
    vWorldY = wp.y;
    float camDist = distance(c, cameraPosition);
    vAlpha = smoothstep(0.0, 0.22, age) * (1.0 - smoothstep(0.45, 1.0, age))
           * smoothstep(1.2, 4.5, camDist);

    vec4 mvPosition = viewMatrix * vec4(wp, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`,K_=`
  uniform sampler2D tPuff;
  uniform vec3 steamColor;
  uniform vec3 glowTint;
  uniform float opacity;
  uniform float waterY;
  varying vec2 vUv;
  varying float vAlpha;
  varying float vWorldY;
  #include <common>
  #include <fog_pars_fragment>
  void main() {
    float shape = texture2D(tPuff, vUv).a;
    float nearWater = smoothstep(waterY + 0.05, waterY + 0.75, vWorldY);
    float a = shape * vAlpha * opacity * nearWater;
    if (a < 0.002) discard;
    // низ клубов подсвечен бирюзой из воды
    vec3 col = mix(glowTint, steamColor, smoothstep(waterY + 0.2, waterY + 1.6, vWorldY));
    gl_FragColor = vec4(col, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;class J_{constructor(t,e,n){const i=new en(1,1),s=new Ox;s.index=i.index,s.setAttribute("position",i.attributes.position);let a=20261203;const o=()=>(a=Math.imul(a,1664525)+1013904223>>>0,a/4294967296),l=n?.3:.6,c=[],h=[];for(const u of t){const f=Math.max(6,Math.round(u.w*u.d*l));for(let d=0;d<f;d++){let m=0,v=0;for(let _=0;_<12&&(m=(o()-.5)*(u.w-1),v=(o()-.5)*(u.d-1),!Z_(u,m,v));_++);const p=Math.cos(u.rot??0),g=Math.sin(u.rot??0);c.push(u.x+m*p-v*g,u.z+m*g+v*p,o(),1.3+o()*1.5),h.push(7+o()*6,.1+o()*.14,.25+o()*.5,o())}}s.setAttribute("aSpawn",new ta(new Float32Array(c),4)),s.setAttribute("aSeed",new ta(new Float32Array(h),4)),s.instanceCount=c.length/4,this.mat=new xn({name:"Steam",uniforms:as.merge([wt.fog,{tPuff:{value:null},time:{value:0},waterY:{value:e},wind:{value:new mt(.16,.06)},steamColor:{value:new Tt(.74,.78,.86)},glowTint:{value:new Tt(.45,.78,.84)},opacity:{value:.2}}]),vertexShader:$_,fragmentShader:K_,transparent:!0,depthWrite:!1,fog:!0}),this.mat.uniforms.tPuff.value=Q_(),this.mesh=new Ot(s,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2}update(t){this.mat.uniforms.time.value=t}}function Q_(){const t=document.createElement("canvas");t.width=t.height=128*2;const e=t.getContext("2d"),n=e.createImageData(128*2,128*2),i=(c,h,u)=>{let f=Math.imul(c,374761393)+Math.imul(h,668265263)+Math.imul(u,2147483647);return f=Math.imul(f^f>>>13,1274126177),((f^f>>>16)>>>0)/4294967296},s=(c,h,u)=>{const f=Math.floor(c),d=Math.floor(h),m=c-f,v=h-d,p=m*m*(3-2*m),g=v*v*(3-2*v),_=i(f,d,u),x=i(f+1,d,u),M=i(f,d+1,u),F=i(f+1,d+1,u);return _+(x-_)*p+(M-_)*g+(_-x-M+F)*p*g},a=(c,h,u)=>{let f=0,d=.5;for(let m=0;m<4;m++)f+=s(c,h,u+m*17)*d,c*=2.03,h*=2.03,d*=.5;return f/.9375},o=(c,h,u)=>{const f=Math.min(1,Math.max(0,(u-c)/(h-c)));return f*f*(3-2*f)};for(let c=0;c<4;c++){const h=c%2*128,u=Math.floor(c/2)*128;for(let f=0;f<128;f++)for(let d=0;d<128;d++){const m=(d+.5)/128*2-1,v=(f+.5)/128*2-1,p=Math.hypot(m,v),g=a(m*2.3+c*3.1,v*2.3-c*1.7,c+1);let _=o(1,.2,p+(g-.5)*.75)*(.45+.55*g);_*=o(1,.82,p);const x=((u+f)*128*2+h+d)*4;n.data[x]=255,n.data[x+1]=255,n.data[x+2]=255,n.data[x+3]=Math.round(Math.min(1,_)*255)}}e.putImageData(n,0,0);const l=new qn(t);return l.generateMipmaps=!0,l.minFilter=di,l}const Pu={planks:{file:"weathered_planks",scale:2},tiles:{file:"large_grey_tiles",scale:3},cladding:{file:"synthetic_wood",scale:2},snow:{file:"snow_02",scale:2,color:14936304},stone:{file:"large_grey_tiles",scale:3,color:13685976,noMap:!0,normalScale:.6},panels:{scale:3}};class t2{constructor(){this.loader=new Of,this.textures=new Map,this.materials=new Map,this.shiny=[],this.envMap=null,this.glassCanvases=new Map}steel(){const t=this.materials.get("steel");if(t)return t;const e=new Ht({color:14278371,metalness:1,roughness:.22});return this.materials.set("steel",e),this.addShiny(e),e}clearGlass(){const t=this.materials.get("clearGlass");if(t)return t;const e=new Ht({color:11059922,transparent:!0,opacity:.2,roughness:.04,metalness:.1,side:ve,depthWrite:!1,envMapIntensity:1.2});return this.materials.set("clearGlass",e),this.addShiny(e),e}frameMetal(){const t=this.materials.get("frameMetal");if(t)return t;const e=new Ht({color:4082523,metalness:.65,roughness:.38});return this.materials.set("frameMetal",e),this.addShiny(e),e}mirror(){const t=this.materials.get("mirror");if(t)return t;const e=new Ht({color:13226456,metalness:1,roughness:.06,envMapIntensity:.9});return this.materials.set("mirror",e),this.addShiny(e),e}setEnvMap(t){this.envMap=t;for(const e of this.shiny)e.envMap=t,e.needsUpdate=!0}addShiny(t){this.shiny.push(t),this.envMap&&(t.envMap=this.envMap,t.needsUpdate=!0)}scale(t){return Pu[t].scale}material(t,e){const n=`${t}:${e??""}`,i=this.materials.get(n);if(i)return i;const s=Pu[t],a=new Ht({color:e??s.color??16777215,roughness:1,metalness:0});return t==="panels"?(a.map=n2(),a.roughness=.5,a.metalness=.1):s.file&&(s.noMap||(a.map=this.texture(`${s.file}_diff_1k.jpg`,!0)),a.normalMap=this.texture(`${s.file}_nor_gl_1k.jpg`,!1),a.roughnessMap=this.texture(`${s.file}_rough_1k.jpg`,!1),s.normalScale!==void 0&&a.normalScale.setScalar(s.normalScale)),this.materials.set(n,a),a}glass(t,e){const n=t==="door"?1:Math.max(1,Math.round(e/1.5)),i=`glass:${t}:${n}`,s=this.materials.get(i);if(s)return s;let a=this.glassCanvases.get(t);a||(a=e2(t),this.glassCanvases.set(t,a));const o=new qn(a.color);o.colorSpace=ye;const l=new qn(a.glow);l.colorSpace=ye;for(const h of[o,l])h.wrapS=gn,h.repeat.set(n,1),h.anisotropy=8;const c=new Ht({map:o,emissiveMap:l,emissive:16777215,emissiveIntensity:t==="door"?1.15:.95,roughness:.12,metalness:0,envMapIntensity:.6});return this.materials.set(i,c),this.addShiny(c),c}texture(t,e){const n=this.textures.get(t);if(n)return n;const i=this.loader.load(`textures/${t}`);return i.wrapS=i.wrapT=gn,i.anisotropy=8,e&&(i.colorSpace=ye),this.textures.set(t,i),i}}function nn(r,t,e,n=!1){const i=r.attributes.position,s=r.attributes.normal,a=r.attributes.uv;for(let o=0;o<i.count;o++){const l=i.getX(o)+t.x,c=i.getY(o)+t.y,h=i.getZ(o)+t.z,u=Math.abs(s.getX(o)),f=Math.abs(s.getY(o)),d=Math.abs(s.getZ(o));let m,v;f>=u&&f>=d?(m=l,v=h):u>=d?(m=h,v=c):(m=l,v=c),n&&([m,v]=[v,m]),a.setXY(o,m/e,v/e)}a.needsUpdate=!0}function e2(r){const n=()=>{const u=document.createElement("canvas");return u.width=256,u.height=512,u},i=n(),s=n(),a=i.getContext("2d"),o=s.getContext("2d"),l=a.createLinearGradient(0,0,0,512);l.addColorStop(0,"#6f8199"),l.addColorStop(.32,"#8a7a66"),l.addColorStop(1,"#b07a45"),a.fillStyle=l,a.fillRect(0,0,256,512),o.fillStyle="#000",o.fillRect(0,0,256,512);const c=o.createLinearGradient(0,0,0,512);c.addColorStop(0,"rgba(255,196,130,0.35)"),c.addColorStop(.25,"rgba(255,190,120,0.85)"),c.addColorStop(1,"rgba(255,170,95,0.55)"),o.fillStyle=c,o.fillRect(0,0,256,512);for(const u of r==="door"?[256*.28,256*.72]:[256*.5]){const f=o.createRadialGradient(u,81.92,2,u,81.92,107.52);f.addColorStop(0,"rgba(255,236,200,1)"),f.addColorStop(1,"rgba(255,236,200,0)"),o.fillStyle=f,o.fillRect(0,0,256,512)}o.fillStyle="rgba(0,0,0,0.45)",a.fillStyle="rgba(40,28,18,0.35)";for(let u=0;u<3;u++){const f=(u*97+23)%196;o.fillRect(f,512*.8,60,512*.12),a.fillRect(f,512*.8,60,512*.12)}const h=(u,f)=>{u.fillStyle=f,r==="door"?(u.fillRect(0,0,256,22),u.fillRect(0,498,256,14),u.fillRect(0,0,14,512),u.fillRect(242,0,14,512),u.fillRect(256/2-7,0,14,512),u.fillRect(0,512*.55,256,8)):(u.fillRect(0,0,6,512),u.fillRect(250,0,6,512),u.fillRect(0,0,256,10),u.fillRect(0,502,256,10),u.fillRect(0,512*.7,256,7))};return h(a,"#23262b"),h(o,"#000"),r==="door"&&(a.fillStyle="#c9ccd1",a.fillRect(256/2-22,512*.42,5,512*.2),a.fillRect(256/2+17,512*.42,5,512*.2)),{color:i,glow:s}}function n2(){const n=document.createElement("canvas");n.width=n.height=512;const i=n.getContext("2d");for(let a=0;a<2;a++)for(let o=0;o<2;o++){const l=148+(o*7+a*13)%5*3;i.fillStyle=`rgb(${l}, ${l+4}, ${l+9})`,i.fillRect(o*256,a*256,256,256);const c=i.createLinearGradient(0,a*256,0,(a+1)*256);c.addColorStop(0,"rgba(255,255,255,0.06)"),c.addColorStop(1,"rgba(0,0,0,0.06)"),i.fillStyle=c,i.fillRect(o*256,a*256,256,256)}i.fillStyle="#30343a";for(let a=0;a<=2;a++)i.fillRect(a*256-2,0,4,512),i.fillRect(0,a*256-2,512,4);const s=new qn(n);return s.colorSpace=ye,s.wrapS=s.wrapT=gn,s.anisotropy=8,s}const i2={e:0,w:Math.PI,s:-Math.PI/2,n:Math.PI/2},Iu=1.9,ha=.66;function s2(r){const t=new ea(r2(),o2(),r.length),e=new It,n=new be,i=new T(1,1,1),s=[];return r.forEach((a,o)=>{n.setFromAxisAngle(new T(0,1,0),i2[a.head]),e.compose(new T(a.x,0,a.z),n,i),t.setMatrixAt(o,e);const l=a.head==="e"||a.head==="w",c=(l?Iu:ha)/2,h=(l?ha:Iu)/2;s.push({minX:a.x-c,maxX:a.x+c,minY:0,maxY:.45,minZ:a.z-h,maxZ:a.z+h})}),t.castShadow=!0,t.receiveShadow=!0,t.computeBoundingSphere(),{mesh:t,colliders:s}}function r2(){const r=[],t=(a,o)=>{const l=a.attributes.uv;for(let c=0;c<l.count;c++)l.setX(c,l.getX(c)*o);return a},e=t(new Ft(1.3,.05,ha),2);e.translate(-.3,.335,0),r.push(e);const n=Be.degToRad(55),i=t(new Ft(.65,.05,ha),1);i.rotateZ(n),i.translate(.35+Math.cos(n)*.325,.335+Math.sin(n)*.325,0),r.push(i);for(const a of[-.3,.3]){const o=new Ft(1.75,.06,.04);o.translate(-.1,.29,a),r.push(o)}for(const a of[-.85,.3])for(const o of[-.29,.29]){const l=new Ft(.05,.27,.05);l.translate(a,.135,o),r.push(l)}const s=new Ft(.04,.42,.52);return s.rotateZ(-.35),s.translate(.62,.5,0),r.push(s),jn(r)}function o2(){const r=document.createElement("canvas");r.width=128,r.height=32;const t=r.getContext("2d");t.fillStyle="#f3f2ee",t.fillRect(0,0,128,32),t.fillStyle="#9fa19d";for(let n=0;n<7;n++)t.fillRect(Math.round(n*128/7),0,3,32);const e=new qn(r);return e.colorSpace=ye,e.wrapS=gn,e.anisotropy=8,new Ht({map:e,roughness:.45})}class a2 extends On{constructor(t,e,n,i,s){super(),this.base=t,this.out=e,this.h=n,this.r=i,this.drop=s}get lengths(){return[this.h-this.r,Math.PI*this.r,this.drop]}getPoint(t,e=new T){const[n,i,s]=this.lengths,a=t*(n+i+s);if(e.copy(this.base),a<=n)return e.setY(this.base.y+a);if(a<=n+i){const o=(a-n)/this.r;return e.y=this.base.y+this.h-this.r+this.r*Math.sin(o),e.addScaledVector(this.out,this.r-this.r*Math.cos(o))}return e.y=this.base.y+this.h-this.r-(a-n-i),e.addScaledVector(this.out,2*this.r)}}function l2(r,t,e){const n=[],i=[],s=[],a=[];for(const v of r){const p=v.along==="x"?new T(1,0,0):new T(0,0,1),g=v.along==="x"?new T(0,0,v.out):new T(v.out,0,0);for(let x=0;x<v.count;x++){const M=(x-(v.count-1)/2)*v.spacing,F=new T(v.x,v.topY,v.z).addScaledVector(p,M);n.push(new ya(new a2(F,g,1.45,.4,.14),56,.065,10,!1));const C=new de(.12,.12,.04,14);C.translate(F.x,F.y+.02,F.z),n.push(C);const I=F.clone().addScaledVector(g,2*.4);I.y=v.topY+1.45-.4-.14;const H=I.y-e,S=new de(.06,.14,H,12,1,!0);S.translate(I.x,e+H/2,I.z),i.push(S);const y=new Oc(.03,.6,28,1).rotateX(-Math.PI/2);y.translate(I.x,e+.012,I.z),s.push(y)}const _=new T(v.x,0,v.z).addScaledVector(g,2*.4);a.push({x:_.x,z:_.z,r:(v.count-1)*v.spacing/2+.9})}const h=new Ot(jn(n.map(v=>v.toNonIndexed())),t);h.castShadow=!0,h.receiveShadow=!0;const u=new xn({uniforms:as.merge([wt.fog,{time:{value:0}}]),vertexShader:`
      varying vec2 vUv;
      #include <common>
      #include <fog_pars_vertex>
      void main() {
        vUv = uv;
        vec4 mvPosition = viewMatrix * modelMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      uniform float time;
      varying vec2 vUv;
      #include <common>
      #include <fog_pars_fragment>
      float h12(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
      float vn(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(h12(i), h12(i + vec2(1.0, 0.0)), u.x), mix(h12(i + vec2(0.0, 1.0)), h12(i + vec2(1.0, 1.0)), u.x), u.y);
      }
      void main() {
        // струи текут вниз: шум сдвигается по высоте со временем
        float n = vn(vec2(vUv.x * 14.0, vUv.y * 9.0 + time * 7.0)) * 0.65
                + vn(vec2(vUv.x * 31.0, vUv.y * 21.0 + time * 12.0)) * 0.35;
        float a = mix(0.5, 0.95, smoothstep(0.25, 0.8, n)) * smoothstep(0.0, 0.05, vUv.y);
        vec3 col = mix(vec3(0.7, 0.86, 0.9), vec3(1.0), smoothstep(0.35, 0.85, n));
        gl_FragColor = vec4(col, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,transparent:!0,depthWrite:!1,side:ve,fog:!0}),f=new Ot(jn(i),u);f.renderOrder=1;const d=new xn({uniforms:as.merge([wt.fog,{time:{value:0}}]),vertexShader:u.vertexShader,fragmentShader:`
      uniform float time;
      varying vec2 vUv;
      #include <common>
      #include <fog_pars_fragment>
      float h12(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
      float vn(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(h12(i), h12(i + vec2(1.0, 0.0)), u.x), mix(h12(i + vec2(0.0, 1.0)), h12(i + vec2(1.0, 1.0)), u.x), u.y);
      }
      void main() {
        vec2 p = vUv - 0.5;
        float r = length(p) * 2.0;
        vec2 flow = normalize(p + 1e-4) * time * 0.9;
        float n = vn(p * 11.0 - flow * 3.0) * 0.6 + vn(p * 23.0 + vec2(time * 0.7, -time)) * 0.4;
        float a = (1.0 - smoothstep(0.25, 1.0, r)) * smoothstep(0.32, 0.72, n + (1.0 - r) * 0.25);
        gl_FragColor = vec4(vec3(0.95, 0.98, 1.0), a * 0.95);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,transparent:!0,depthWrite:!1,fog:!0}),m=new Ot(jn(s),d);return m.renderOrder=1,{pipes:h,streams:f,splashes:m,foam:a,update:v=>{u.uniforms.time.value=v,d.uniforms.time.value=v}}}function c2(r){const e=new Fr(r,2).attributes.position,n=[],i=[],s=new T,a=new T,o=new T,l=new T;for(let u=0;u<e.count;u+=3){if(s.fromBufferAttribute(e,u),a.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),(s.y+a.y+o.y)/3<-.05*r)continue;for(const v of[s,a,o])n.push(v.x,Math.max(0,v.y),v.z);l.subVectors(a,s).cross(o.clone().sub(s)).normalize();const f=l.y>.8,d=.97+u*7919%13/260,m=f?[.9,.93,.97]:[.86*d,.82*d,.75*d];for(let v=0;v<3;v++)i.push(m[0],m[1],m[2])}const c=new ge;c.setAttribute("position",new Bt(n,3)),c.setAttribute("color",new Bt(i,3)),c.computeVertexNormals();const h=new Ot(c,new Ht({vertexColors:!0,roughness:.85}));return h.castShadow=!0,h.receiveShadow=!0,h}function h2(r,t,e){const n=new Ae,i=new Ot(new Vi(r*.75,1.1,4,1).rotateY(Math.PI/4),new Ht({color:2842032,roughness:.7,side:ve}));i.position.y=t+.55,i.castShadow=!0,n.add(i);const s=new Ot(new Ft(r*1.06,.22,r*1.06),new Ht({color:15330802,roughness:.8}));s.position.y=t-.08,n.add(s);const a=r/2;for(const[o,l]of[[-a,-a],[a,-a],[-a,a],[a,a]]){const c=new Ot(new de(.04,.04,t,8),e);c.position.set(o,t/2,l),c.castShadow=!0,n.add(c)}return n}function rd(r,t){const e=[new ya(new Tf(r,!1,"catmullrom",.05),40,.028,8,!1)];for(const[n,i]of t){const s=n.y-i,a=new de(.024,.024,s,8);a.translate(n.x,i+s/2,n.z),e.push(a)}return jn(e.map(n=>n.toNonIndexed()))}const Jr=1,Rr=10,Uo=16,Lu=2,Du=3;function zr(r){let t=r>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}class u2{constructor(t,e){this.group=new Ae;const n=t.filter(h=>h.kind==="spruce"),i=t.filter(h=>h.kind==="pine"),s=Uu(m2()),a=Uu(g2(),11122864),o=new oa({map:Nu("spruce")}),l=new oa({map:Nu("pine")}),c=f2();for(let h=0;h<Lu;h++){const u=n.filter((d,m)=>m%Lu===h);if(!u.length)continue;const f=d2(zr(5+h*101),e);for(const d of[!1,!0]){const m=u.filter(v=>!!v.far===d);m.length&&(this.addInstances(c,o,m,d),this.addInstances(f,s,m,d))}}for(let h=0;h<Du;h++){const u=i.filter((d,m)=>m%Du===h);if(!u.length)continue;const f=p2(zr(9+h*131),e);for(const d of[!1,!0]){const m=u.filter(v=>!!v.far===d);m.length&&(this.addInstances(f.trunk,l,m,d),this.addInstances(f.cards,a,m,d))}}}addInstances(t,e,n,i){const s=new ea(t,e,n.length),a=new It,o=new be,l=new Te;n.forEach((c,h)=>{const u=Math.sin(c.x*12.9898+c.z*78.233)*43758.5453,f=u-Math.floor(u);l.set((f-.5)*.06,f*Math.PI*2,(.5-f*7.31%1)*.06),o.setFromEuler(l);const d=c.scale*(.92+f*3.7%1*.16);a.compose(new T(c.x,0,c.z),o,new T(c.scale,d,c.scale)),s.setMatrixAt(h,a)}),s.castShadow=!i,s.receiveShadow=!i,s.layers.set(Jr),s.computeBoundingSphere(),this.group.add(s)}}class od{constructor(){this.pos=[],this.nor=[],this.uv=[],this.up=[],this.idx=[]}add(t,e,n,i,s,a){const o=this.pos.length/3,l=[t.clone().addScaledVector(n,-s/2),t.clone().addScaledVector(e,i).addScaledVector(n,-s/2),t.clone().addScaledVector(e,i).addScaledVector(n,s/2),t.clone().addScaledVector(n,s/2)],c=[[0,0],[1,0],[1,1],[0,1]],h=new T().crossVectors(e,n).normalize();for(let u=0;u<4;u++){const f=l[u];this.pos.push(f.x,f.y,f.z);const d=new T(f.x-a.x,0,f.z-a.z);d.lengthSq()<1e-6&&d.set(e.x,0,e.z),d.normalize();const m=d.multiplyScalar(.75).addScaledVector(h,.2*Math.sign(h.y||1)).add(new T(0,.45,0)).normalize();this.nor.push(m.x,m.y,m.z),this.uv.push(c[u][0],c[u][1]),this.up.push(h.y)}this.idx.push(o,o+1,o+2,o,o+2,o+3)}build(){const t=new ge;return t.setAttribute("position",new Bt(this.pos,3)),t.setAttribute("normal",new Bt(this.nor,3)),t.setAttribute("uv",new Bt(this.uv,2)),t.setAttribute("snowUp",new Bt(this.up,1)),t.setIndex(this.idx),t.computeBoundingSphere(),t}}function f2(){const r=new de(.05,.24,Rr,8,1,!0);return r.translate(0,Rr/2,0),r}function d2(r,t){const e=new od,n=.7,i=t?.46:.36,s=new T(0,1,0);for(let o=n;o<Rr-.35;o+=i*(.85+r()*.3)){const l=(o-n)/(Rr-n),c=.32+2.5*Math.pow(1-l,1.05),h=5+Math.floor(r()*3),u=r()*Math.PI*2,f=new T(0,o,0);for(let d=0;d<h;d++){const m=u+d*Math.PI*2/h+(r()-.5)*.5,v=-(.12+.5*(1-l))+(r()-.5)*.16,p=c*(.85+r()*.3),g=new T(Math.cos(v)*Math.cos(m),Math.sin(v),Math.cos(v)*Math.sin(m)),_=new T(-Math.sin(m),0,Math.cos(m)),x=new T().crossVectors(_,g).normalize(),M=f.clone().addScaledVector(g,.06);e.add(M,g,_,p,Math.max(.28,p*.55),f),e.add(M,g,x,p*.92,Math.max(.22,p*.38),f)}}const a=new T(0,Rr-.9,0);return e.add(a,s,new T(1,0,0),1.05,.5,a),e.add(a,s,new T(0,0,1),1.05,.5,a),e.build()}function p2(r,t){const e=[],n=new de(.12,.34,Uo-.4,9,1,!0);n.translate(0,(Uo-.4)/2,0),e.push(n);const i=new od,s=(l,c)=>{const h=r()*Math.PI;for(let f=0;f<3;f++){const d=h+f*Math.PI/3,m=new T(Math.cos(d),0,Math.sin(d)),v=l.clone().addScaledVector(new T(0,1,0),-c/2);i.add(v,new T(0,1,0),m,c,c,new T(0,l.y,0))}const u=l.clone().add(new T(-c*.55,.05,0));i.add(u,new T(1,0,0),new T(0,0,1),c*1.1,c*1.1,new T(0,l.y,0))},a=t?8:10+Math.floor(r()*4),o=t?[.55,.95]:[.4,.7,.95];for(let l=0;l<a;l++){const c=9.6+l/a*5.4+(r()-.5)*.4,h=l*2.39996+(r()-.5)*.6,u=.3+r()*.55,f=(2.5-(c-9.6)*.3)*(.75+r()*.4),d=new T(Math.cos(u)*Math.cos(h),Math.sin(u),Math.cos(u)*Math.sin(h)),m=new T(0,c,0);m.clone().addScaledVector(d,f);const v=new de(.03,.07,f,5,1,!0);v.translate(0,f/2,0),v.applyQuaternion(new be().setFromUnitVectors(new T(0,1,0),d)),v.translate(m.x,m.y,m.z);const p=v.attributes.uv;for(let g=0;g<p.count;g++)p.setY(g,.88+p.getY(g)*.1);e.push(v);for(const g of o)s(m.clone().addScaledVector(d,f*g),1.35+r()*.6)}for(let l=0;l<4;l++){const c=l*Math.PI/2+r();s(new T(Math.cos(c)*.7,Uo-.9+r()*.6,Math.sin(c)*.7),1.7)}return s(new T(0,Uo-.1,0),1.5),{trunk:jn(e),cards:i.build()}}function Uu(r,t=16777215){const e=new oa({map:r,color:t,alphaTest:.4,side:ve});return e.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float snowUp;
varying float vSnowUp;
varying vec3 vTreePos;`).replace("#include <project_vertex>",`#include <project_vertex>
        vSnowUp = snowUp;
        #ifdef USE_INSTANCING
          vTreePos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
        #else
          vTreePos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        #endif`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
        varying float vSnowUp;
        varying vec3 vTreePos;
        float tH(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
        float tN(vec2 p) {
          vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(mix(tH(i), tH(i + vec2(1.0, 0.0)), u.x), mix(tH(i + vec2(0.0, 1.0)), tH(i + vec2(1.0, 1.0)), u.x), u.y);
        }`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        #ifdef DOUBLE_SIDED
          normal *= faceDirection; // обе стороны карточки светятся одинаково
        #endif
        float snowSide = faceDirection * vSnowUp;
        float patchy = tN(vTreePos.xz * 2.1 + vTreePos.y * 0.8) * 0.55 + tN(vMapUv * vec2(9.0, 5.0)) * 0.45;
        float snow = smoothstep(0.3, 0.75, snowSide) * smoothstep(0.38, 0.62, patchy);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.9, 0.96), snow);`)},e}function Vc(r,t){const e=document.createElement("canvas");return e.width=r,e.height=t,[e,e.getContext("2d")]}function Gc(r,t=!0){const e=new qn(r);return t&&(e.colorSpace=ye),e.anisotropy=4,e}function m2(){const[e,n]=Vc(256,128),i=zr(11),s=["#1a3022","#1f3828","#24412d","#2a4933","#30523a"],a=["#3e6847","#47744f"];n.lineCap="round";const o=(h,u,f,d,m)=>{n.strokeStyle=m,n.lineWidth=1.7,n.beginPath(),n.moveTo(h,u),n.lineTo(h+Math.cos(f)*d,u+Math.sin(f)*d),n.stroke()},l=(h,u,f,d,m)=>{n.strokeStyle="#4a3828",n.lineWidth=1.6,n.beginPath(),n.moveTo(h,u),n.lineTo(h+Math.cos(f)*d,u+Math.sin(f)*d),n.stroke();const v=Math.max(2,Math.floor(d/2.1));for(let p=0;p<=v;p++){const g=p/v,_=h+Math.cos(f)*d*g,x=u+Math.sin(f)*d*g;for(let M=0;M<m;M++){const F=M%2?1:-1,C=f+F*(.75+i()*.7),I=g>.82&&i()<.6?a[Math.floor(i()*a.length)]:s[Math.floor(i()*s.length)];o(_,x,C,4.5+i()*4,I)}}},c=128/2;for(let h=12;h<238;h+=10+i()*6){const u=h/256,f=(128/2-7)*Math.pow(Math.sin(Math.PI*Math.min(1,.12+u*.95)),.7);for(const d of[-1,1]){const m=d*(.65+i()*.25),v=f/Math.sin(Math.abs(m))*(.6+i()*.4);l(h,c+(i()-.5)*2,m,v,2)}}return l(2,c,-.01,246,3),Gc(e)}function g2(){const[t,e]=Vc(128,128),n=zr(23),i=["#26412f","#2c4a37","#34553f","#3b5e47","#21392a"];e.lineCap="round";for(let s=0;s<470;s++){const a=n()*Math.PI*2,o=18+n()*40,l=(n()-.5)*.5,c=128/2+Math.cos(a)*3,h=128/2+Math.sin(a)*3;e.strokeStyle=i[Math.floor(n()*i.length)],e.lineWidth=1.5,e.beginPath(),e.moveTo(c,h),e.quadraticCurveTo(128/2+Math.cos(a+l)*o*.6,128/2+Math.sin(a+l)*o*.6,128/2+Math.cos(a+l*1.6)*o,128/2+Math.sin(a+l*1.6)*o),e.stroke()}return e.fillStyle="#5a3d27",e.beginPath(),e.arc(128/2,128/2,3,0,Math.PI*2),e.fill(),Gc(t)}function Nu(r){const e=r==="pine"?512:256,[n,i]=Vc(64,e),s=zr(r==="pine"?31:37);if(r==="spruce"){i.fillStyle="#3b322b",i.fillRect(0,0,64,e);for(let o=0;o<420;o++)i.fillStyle=s()<.5?"#29221d":"#4b4138",i.fillRect(s()*64,s()*e,1+s()*2,6+s()*30)}else{const o=i.createLinearGradient(0,0,0,e);o.addColorStop(0,"#c27542"),o.addColorStop(.4,"#b4683b"),o.addColorStop(.55,"#6e4a35"),o.addColorStop(.7,"#4c3c31"),o.addColorStop(1,"#3f332b"),i.fillStyle=o,i.fillRect(0,0,64,e);for(let l=0;l<500;l++){const c=s()*e,h=c<e*.5;i.fillStyle=h?s()<.5?"#d9935e":"#8f4f2b":s()<.6?"#251c17":"#5b4a3d",h?i.fillRect(s()*64,c,3+s()*7,2+s()*4):i.fillRect(s()*64,c,1+s()*2,8+s()*26)}}const a=Gc(n);return a.wrapS=gn,a.wrapT=gn,a.repeat.set(2,r==="spruce"?4:1),a}function ad(r){return new xn({side:un,depthWrite:!1,fog:!1,uniforms:{top:{value:new Tt(r.top)},mid:{value:new Tt(r.mid)},horizon:{value:new Tt(r.horizon)}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vDir = wp.xyz - cameraPosition;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      uniform vec3 top;
      uniform vec3 mid;
      uniform vec3 horizon;
      varying vec3 vDir;
      void main() {
        float h = normalize(vDir).y;
        vec3 c = mix(horizon, mid, smoothstep(-0.02, 0.25, h));
        c = mix(c, top, smoothstep(0.25, 0.8, h));
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`})}function v2(r,t){const e=new wf;e.add(new Ot(new hn(50,32,16),ad(t)));const n=new Ot(new Nc(60,32).rotateX(-Math.PI/2),new En({color:10397360}));n.position.y=-1.6,e.add(n);const i=new Ot(new de(45,45,9,32,1,!0),new En({color:1844769,side:un}));i.position.y=2.5,e.add(i);const s=new Kl(r),a=s.fromScene(e,.02,.1,120);return s.dispose(),a.texture}const Cr=1.05,Q=Cr,$t=Q+3.6,Fe=6;class Qs{constructor(){this.parts=new Map}add(t,e,n,i){let s=this.parts.get(t);s||(s={geos:[],solid:!1,shadow:!1},this.parts.set(t,s)),s.geos.push(e.index?e.toNonIndexed():e),s.solid||(s.solid=n),s.shadow||(s.shadow=i)}flush(t,e,n,i){var s,a;for(const[o,l]of this.parts){const c=jn(l.geos);if(!c){const u=[...new Set(l.geos.map(d=>Object.keys(d.attributes).sort().join(",")))],f=o;console.error(`Batch: не склеилось (${l.geos.length} шт., цвет #${((a=(s=f.color)==null?void 0:s.getHexString)==null?void 0:a.call(s))??"?"}): ${u.join(" | ")}`);continue}c.computeBoundingSphere();const h=new Ot(c,o);h.castShadow=i&&l.shadow,h.receiveShadow=!0,e!==null&&h.layers.set(e),t.add(h),l.solid&&n.push(h)}}}function x2(r){const t=new Ae,e=new Ae,n=[],i=[],s=new Qs,a=new Qs,o=_2(r),l=(S,y,D,Y,Z,it,R,L,N={})=>{const G=new Ft(Y-D,it-Z,L-R);G.translate((D+Y)/2,(Z+it)/2,(R+L)/2),N.uv&&nn(G,new T,N.uv,N.rotateUV),S.add(y,G,N.solid??!!N.collide,N.shadow??!0),N.collide&&n.push({minX:D,maxX:Y,minY:Z,maxY:it,minZ:R,maxZ:L})},c=(S,y,D,Y=!1)=>S.add(y,D,Y,!0),h=(S,y,D,Y,Z,it,R,L)=>{const N=new en(D,Y);N.rotateY({s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2}[L]),N.translate(Z,it,R),S.add(y,N,!1,!1)},u=(S,y,D,Y,Z,it,R,L=10)=>{const N=new de(D,D,Y,L);N.translate(Z,it+Y/2,R),S.add(y,N,!1,!0)},f={collide:!0};l(s,o.plinth,-12.75,-7.3,0,Q,-31.2,-23.7,{...f,uv:3}),l(s,o.plinth,-7.5,4.95,0,Q,-41.8,-27,{...f,uv:3}),l(s,o.plinth,-11.3,-8.7,0,Q,-23.7,-22.7,{...f,uv:3}),l(s,o.shell,-12.75,-11.3,0,Fe,-23.7,-23.5,f),l(s,o.shell,-8.7,-7.5,0,Fe,-23.7,-23.5,f),l(s,o.shell,-11.3,-8.7,Q+2.6,Fe,-23.7,-23.5,f),l(s,o.shell,-12.75,-12.55,0,Fe,-31.2,-23.7,f),l(s,o.shell,-12.75,-7.3,0,Fe,-31.2,-31,f),l(s,o.shell,-7.5,-7.3,0,Fe,-31,-30.6,f),l(s,o.shell,-7.5,-7.3,0,Fe,-27.6,-27,f),l(s,o.shell,-7.5,-7.3,Q+2.8,Fe,-30.6,-27.6,f),l(s,o.shell,-7.5,-7.3,0,Fe,-41.8,-31,f);for(const[S,y]of[[-7.5,-6.4],[-3.4,.5],[3.5,4.95]])l(s,o.shell,S,y,0,Fe,-41.8,-41.6,f);for(const[S,y]of[[-6.4,-3.4],[.5,3.5]]){l(s,o.shell,S,y,0,Q+.9,-41.8,-41.6,f),l(s,o.shell,S,y,Q+2.7,Fe,-41.8,-41.6,f),l(s,o.glass,S,y,Q+.9,Q+2.7,-41.72,-41.68,{collide:!0,shadow:!1});for(const D of[S,(S+y)/2,y])l(s,o.frame,D-.03,D+.03,Q+.9,Q+2.7,-41.76,-41.64)}l(s,o.shell,4.75,4.95,0,Fe,-41.8,-35.1,f),l(s,o.shell,4.75,4.95,0,Fe,-32.4,-27.2,f),l(s,o.shell,4.75,4.95,Q+2.6,Fe,-35.1,-32.4,f),l(s,o.glass,-2.95,4.75,Q,$t,-27.12,-27.08,{collide:!0,solid:!0,shadow:!1}),n.push({minX:-2.95,maxX:4.75,minY:Q,maxY:Fe,minZ:-27.2,maxZ:-27});for(let S=0;S<=5;S++){const y=-2.95+S*7.7/5;l(s,o.frame,y-.045,y+.045,Q,$t,-27.2,-27)}l(s,o.frame,-2.95,4.75,$t-.06,$t,-27.2,-27),l(s,o.frame,-2.95,4.75,Q,Q+.07,-27.2,-27),l(s,o.shell,-2.95,4.75,$t,Fe,-27.2,-27),l(s,o.roof,-7.7,5.15,Fe,Fe+.5,-42,-26.5),l(s,o.snow,-7.6,5.05,Fe+.5,Fe+.62,-41.9,-26.6,{uv:2,shadow:!1}),l(s,o.black,-13.05,-12.15,Q,Q+2.05,-22.7,-22,f),h(s,o.coffee,.72,1.45,-12.6,Q+1.22,-21.995,"s"),l(s,o.bin,-8.45,-7.55,Q,Q+1,-22.65,-22.05,f),l(s,o.black,-8.43,-8.02,Q+1,Q+1.06,-22.63,-22.07),l(s,o.black,-7.98,-7.57,Q+1,Q+1.06,-22.63,-22.07);const d={uv:1.2,shadow:!1,solid:!0};l(a,o.floor,-12.55,-7.3,Q,Q+.004,-31,-23.7,d),l(a,o.floor,-7.3,4.75,Q,Q+.004,-41.6,-27,d),l(a,o.floor,-11.3,-8.7,Q,Q+.004,-23.7,-22.7,d);const m={solid:!0,shadow:!1};l(a,o.ceiling,-12.55,-7.5,$t,$t+.1,-26.75,-23.7,m),l(a,o.ceiling,-12.55,-7.3,$t,$t+.1,-31,-26.95,m),l(a,o.ceiling,-7.3,4.75,$t,$t+.1,-37.1,-27,m),l(a,o.ceiling,-7.3,4.75,$t,$t+.1,-41.6,-37.3,m);const v={collide:!0,shadow:!1},p={collide:!0,uv:1.2,shadow:!1};l(a,o.oak,-12.55,-9.6,Q,$t,-26.95,-26.75,p),l(a,o.oak,-9.6,-7.5,Q+2.6,$t,-26.95,-26.75,p);const g={uv:1.2,shadow:!1,solid:!1};l(a,o.oak,-12.55,-12.53,Q,$t,-26.75,-23.7,g),l(a,o.oak,-12.53,-11.3,Q,$t,-23.72,-23.7,g),l(a,o.oak,-8.7,-7.5,Q,$t,-23.72,-23.7,g),l(a,o.oak,-11.3,-8.7,Q+2.6,$t,-23.72,-23.7,g),l(a,o.oak,-7.52,-7.5,Q,$t,-26.75,-23.7,g),mr(a,o,n,-12.55,-12,-26.6,-24.3,"e"),mr(a,o,n,-12,-9.75,-26.75,-26.2,"s"),No(a,o,-11.3,-23.7,1.3,"south-west"),No(a,o,-8.7,-23.7,1.3,"south-east"),l(a,o.rubber,-11.2,-8.8,Q,Q+.012,-25,-23.75,{shadow:!1}),h(a,o.plan,.55,.42,-11.1,Q+1.45,-26.74,"s"),h(a,o.plan,.55,.42,-10.3,Q+1.45,-26.74,"s");for(const S of[-11.3,-9.2])l(a,o.lens,S-.25,S+.25,$t-.02,$t,-25.45,-24.95,{shadow:!1});l(a,o.stone,-11,-10.2,Q,Q+1.05,-30.7,-27.3,v),l(a,o.oak,-11.05,-10.15,Q+1.05,Q+1.1,-30.75,-27.25,{uv:1.2,shadow:!1,solid:!0}),l(a,o.oak,-10.8,-10.6,Q,Q+2.9,-30.9,-30.75,{collide:!0,uv:1.2,shadow:!1}),l(a,o.oak,-10.8,-10.6,Q,Q+2.9,-27.25,-27.1,{collide:!0,uv:1.2,shadow:!1}),l(a,o.oak,-10.8,-10.6,Q+2.5,Q+2.9,-30.9,-27.1,{uv:1.2,shadow:!1}),h(a,o.cloak,3,.34,-10.59,Q+2.7,-29,"e");const _=new de(.02,.02,3.3,8).rotateX(Math.PI/2);_.translate(-11.8,Q+2,-29),c(a,o.steel,_);for(const S of[-30.6,-27.4])u(a,o.steel,.02,2,-11.8,Q,S,8);for(let S=0;S<14;S++){const y=-30.45+S*.22;l(a,S%3===1?o.coat2:o.coat,-12.05,-11.55,Q+.95+S%2*.08,Q+1.98,y-.05,y+.05,{shadow:!1})}mr(a,o,n,-10,-7.9,-31,-30.45,"s");for(const S of[-30.2,-28.6])l(a,o.lens,-9.3,-8.8,$t-.02,$t,S-.25,S+.25,{shadow:!1});mr(a,o,n,-7,-3.4,-27.55,-27,"n"),mr(a,o,n,-7.3,-6.75,-36.2,-34,"e"),l(a,o.oak,-6.05,-5.65,Q,$t,-33.2,-32.8,p);for(const S of[-28.9,-30.5]){const y=[-5,-3.5,-2];for(const D of y)u(a,o.steel,.16,.04,D,Q,S,16),u(a,o.steel,.03,.92,D,Q+.04,S,8),u(a,o.steel,.05,.05,D,Q+.96,S,10);l(a,o.belt,y[0],y[2],Q+.84,Q+.9,S-.006,S+.006,{shadow:!1})}l(a,o.stone,-1.3,-.2,Q,Q+1.05,-28.6,-27.25,v),l(a,o.oak,-1.35,-.15,Q+1.05,Q+1.1,-28.65,-27.2,{uv:1.2,shadow:!1}),l(a,o.white,-.95,-.6,Q+1.1,Q+1.32,-28.2,-27.95,{shadow:!1}),h(a,o.cashSign,.36,.27,-1.05,Q+1.27,-27.75,"w");for(const S of[-30.7,-32.8]){l(a,o.steel,-1,-.1,Q,Q+1,S,S+.3,v),l(a,o.black,-.75,-.35,Q+1,Q+1.08,S+.05,S+.25,{shadow:!1});const y=new de(.06,.06,.08,12).rotateX(Math.PI/2);y.translate(-.55,Q+.85,S+.34),c(a,o.steel,y);const D=new de(.022,.022,.55,8).rotateX(Math.PI/2);D.translate(-.55,Q+.85,S+.3+.32),c(a,o.steel,D)}l(a,o.stone,-1.4,-.1,Q,Q+1.05,-35.3,-32.8,v),l(a,o.oak,-1.45,-.05,Q+1.05,Q+1.1,-35.35,-32.75,{uv:1.2,shadow:!1});for(const S of[-33.4,-34.6])l(a,o.black,-.9,-.85,Q+1.1,Q+1.45,S-.15,S+.15,{shadow:!1}),h(a,o.price,.26,.3,-.905,Q+1.28,S,"w");l(a,o.glass,-.75,-.65,Q,Q+2.2,-37.1,-35.3,{collide:!0,shadow:!1}),l(a,o.steel,-.76,-.64,Q+2.2,Q+2.24,-37.1,-35.3),Fu(a,o,n,.5,.9,-35.2,-32.9,2.3);for(let S=0;S<3;S++){const y=-33.05-S*1.08;l(a,o.black,-1.58,-1.52,Q+2.18,Q+2.82,y-.52,y+.52,{shadow:!1}),h(a,o.price,1,.6,-1.585,Q+2.5,y,"w");for(const D of[-.4,.4])u(a,o.black,.008,$t-(Q+2.82),-1.55,Q+2.82,y+D,4)}Fu(a,o,n,2,2.5,-33.4,-30.9,2.6),l(a,o.oak,2.5,2.7,Q,$t,-34.7,-29.7,p);for(const S of[-31.1,-33.7])l(a,o.white,2.75,3.1,Q,Q+.95,S-.17,S+.17,{collide:!0,shadow:!1}),l(a,o.white,2.72,2.84,Q+.9,Q+2,S-.31,S+.31,{shadow:!1}),h(a,o.kiosk,.5,.86,2.845,Q+1.5,S,"e"),l(a,o.black,2.84,2.95,Q+1,Q+1.12,S+.12,S+.26,{shadow:!1});l(a,o.black,2.7,4.75,Q,Q+.006,-27.75,-27.35,{shadow:!1}),No(a,o,4.95,-32.4,1.35,"east-north"),No(a,o,4.95,-35.1,1.35,"east-south");for(const[S,y]of[[-7.3,-6.6],[-4.8,-.2],[1.6,4.75]])l(a,o.wall,S,y,Q,$t,-37.3,-37.1,v);for(const[S,y]of[[-6.6,-4.8],[-.2,1.6]])l(a,o.wall,S,y,Q+2.4,$t,-37.3,-37.1,{shadow:!1});l(a,o.wallLight,-1,-.8,Q,$t,-41.6,-37.3,v);const x={collide:!0,uv:2,shadow:!1};l(a,o.lockers,-7.3,-6.8,Q,Q+1.95,-41.5,-37.5,x),l(a,o.lockers,-1.5,-1,Q,Q+1.95,-41.5,-37.5,x),l(a,o.lockers,4.25,4.75,Q,Q+1.95,-41.5,-37.5,x),l(a,o.lockers,-.8,-.3,Q,Q+1.95,-41.5,-37.5,x);for(const[S,y]of[[-4.9,-3.4],[1.2,2.7]]){l(a,o.oak,S,y,Q+.38,Q+.45,-40.9,-38.4,{collide:!1,uv:1.2,shadow:!1,solid:!0}),n.push({minX:S,maxX:y,minY:Q,maxY:Q+.45,minZ:-40.9,maxZ:-38.4});for(const D of[-40.75,-38.55])l(a,o.black,S+.1,y-.1,Q,Q+.38,D-.03,D+.03,{shadow:!1})}for(const[S,y]of[[-4.2,-39.4],[1.9,-39.4]])l(a,o.lens,S-.3,S+.3,$t-.02,$t,y-.3,y+.3,{shadow:!1});const M=[];for(const S of[-6.2,-4.4,-2.6])for(const y of[-28.4,-30.5,-32.6,-34.7])M.push([S,y]);M.push([-9.6,-28.3],[-8.4,-29.9],[-9.9,-30.2]),M.forEach(([S,y],D)=>{const Y=Q+2.72+D*37%5*.08,Z=new Vi(.82,.24,28,1,!0);Z.translate(S,Y,y),c(a,o.paper,Z);const it=new de(.012,.012,.62,6);it.translate(S,Y-.2,y),c(a,o.black,it),u(a,o.black,.004,$t-(Y+.12),S,Y+.12,y,4)});let F=7;const C=()=>(F=F*16807%2147483647)/2147483647,I=[];for(const S of[-7,-5.3,-3.5,-1.8])for(const y of[-27.9,-29.6,-31.6,-33.7,-35.9])I.push([S,y]);I.push([-12,-28.1],[-8,-28],[-11.6,-30.6],[-8.2,-30.4]);for(const[S,y]of I){const D=.9+C()*.75,Y=new en(.12,D);Y.rotateY(C()*Math.PI),Y.translate(S+(C()-.5)*.5,$t-.03-D/2,y+(C()-.5)*.5),a.add(o.red,Y,!1,!1)}const H=[[-29.2,-7,4.4],[-32.4,-7,4.4],[-35.6,-7,4.4]];for(const[S,y,D]of H){l(a,o.black,y,D,$t-.045,$t,S-.025,S+.025,{shadow:!1});for(let Y=y+.6;Y<D;Y+=1.4)u(a,o.black,.045,.14,Y,$t-.2,S,10),u(a,o.lens,.036,.008,Y,$t-.208,S,10)}return l(a,o.black,-9,-8.95,$t-.045,$t,-30.6,-27.3,{shadow:!1}),s.flush(t,null,i,!0),a.flush(e,Jr,i,!1),{shell:t,inside:e,colliders:n,raycastTargets:i}}function mr(r,t,e,n,i,s,a,o){const l=(h,u,f,d,m,v)=>{const p=new Ft(u-h,d-f,v-m);p.translate((h+u)/2,(f+d)/2,(m+v)/2),r.add(t.upholstery,p,!0,!1)};l(n,i,Q,Q+.45,s,a);const c=.14;o==="e"&&l(n,n+c,Q+.45,Q+.92,s,a),o==="w"&&l(i-c,i,Q+.45,Q+.92,s,a),o==="s"&&l(n,i,Q+.45,Q+.92,s,s+c),o==="n"&&l(n,i,Q+.45,Q+.92,a-c,a),e.push({minX:n,maxX:i,minY:Q,maxY:Q+.45,minZ:s,maxZ:a})}function No(r,t,e,n,i,s){const a=s==="south-west"||s==="south-east"?[0,-1]:[1,0],o={"south-west":[.05,0],"south-east":[-.05,0],"east-north":[0,-.05],"east-south":[0,.05]}[s],l=e+o[0]+a[0]*i/2,c=n+o[1]+a[1]*i/2,h=a[0]!==0,u=(p,g,_,x,M)=>{const F=new Ft(h?g:x,_,h?x:g);F.translate(l,M+_/2,c),r.add(p,F,!1,!1)};u(t.frame,i,.08,.06,Q),u(t.frame,i,.08,.06,Q+2.52);const f=p=>{const g=new Ft(h?.07:.06,2.6,h?.06:.07);g.translate(l+(h?p:0),Q+1.3,c+(h?0:p)),r.add(t.frame,g,!1,!1)};f(-i/2+.035),f(i/2-.035),u(t.glass,i-.1,2.44,.02,Q+.08);const d=l+a[0]*(i/2-.15),m=c+a[1]*(i/2-.15),v=new de(.016,.016,1,6);v.translate(d+(h?0:.07),Q+1.15,m+(h?.07:0)),r.add(t.steel,v,!1,!1)}function Fu(r,t,e,n,i,s,a,o,l){const c=(v,p,g,_,x,M,F)=>{const C=new Ft(g-p,x-_,F-M);C.translate((p+g)/2,(_+x)/2,(M+F)/2),r.add(v,C,v===t.white,!1)},h=[i-.06,i],u=n;c(t.backlit,h[0],h[1],Q,Q+o,s,a),c(t.white,n,i,Q,Q+.12,s,a),c(t.white,n,i,Q+o-.06,Q+o,s,a),c(t.white,n,i,Q,Q+o,s,s+.06),c(t.white,n,i,Q,Q+o,a-.06,a);const f=Math.max(2,Math.round((a-s)/.85));for(let v=1;v<f;v++){const p=s+(a-s)*v/f;c(t.white,n,i,Q,Q+o,p-.025,p+.025)}const d=[.62,1.12,1.62,2.08].filter(v=>v<o-.2),m=[h[0]-.02,h[0]];for(const v of d){c(t.white,n,i,Q+v,Q+v+.03,s,a),c(t.glow,m[0],m[1],Q+v+.03,Q+v+.38,s+.1,a-.1);for(let p=0;p<f*2;p++){const g=s+(a-s)*(p+.5)/(f*2),_=[t.prodBlack,t.prodWhite,t.prodBlack,t.prodOrange][(p+Math.round(v*10))%4],x=[u+.08,u+.3];c(_,x[0],x[1],Q+v+.03,Q+v+.2+p%3*.06,g-.09,g+.09)}}e.push({minX:n,maxX:i,minY:Q,maxY:Q+o,minZ:s,maxZ:a})}function _2(r){const t=(n,i=.8,s={})=>new Ht({color:n,roughness:i,...s}),e=(n,i=1.05)=>new Ht({map:n,emissiveMap:n,emissive:16777215,emissiveIntensity:i,roughness:.35});return{shell:t(2764341,.85),plinth:r.material("tiles",8159367),roof:t(1711135,.9),snow:r.material("snow"),glass:r.clearGlass(),frame:r.frameMetal(),steel:r.steel(),floor:new Ht({map:Wc(),roughness:.3,emissive:2760726}),oak:new Ht({map:ua(),roughness:.72,emissive:1970697}),wall:t(2895927,.85),wallLight:t(13618115,.85,{emissive:1841170}),ceiling:t(1382171,.95),white:t(15526628,.5,{emissive:2367514}),backlit:t(16773596,.5,{emissive:16763274,emissiveIntensity:1}),stone:t(9276037,.6,{emissive:1315085}),upholstery:t(14207405,.95,{emissive:3023896}),coat:t(2303789,.9),coat2:t(4997174,.9),black:t(1118999,.6),glow:t(16770237,.6,{emissive:16760436,emissiveIntensity:1.7}),lens:t(16774630,.5,{emissive:16773336,emissiveIntensity:2.2}),red:t(11738410,.75,{side:ve}),paper:(()=>{const n=M2();return new Ht({map:n,emissiveMap:n,emissive:16777215,emissiveIntensity:.55,roughness:.9,side:ve})})(),belt:t(1916796,.7),lockers:new Ht({map:y2(),roughness:.5,metalness:.2}),bin:t(5990260,.5,{metalness:.3}),rubber:t(2040357,.95),prodBlack:t(1776929,.7),prodWhite:t(15921386,.6),prodOrange:t(14051883,.6),price:e(S2()),kiosk:e(w2(),.95),coffee:e(b2(),.9),cashSign:e(A2(),.6),cloak:new Ht({map:T2(),roughness:.6}),plan:new Ht({map:E2(),roughness:.7})}}function te(r,t){const e=document.createElement("canvas");return e.width=r,e.height=t,[e,e.getContext("2d")]}function ee(r,t=!1){const e=new qn(r);return e.colorSpace=ye,e.anisotropy=8,t&&(e.wrapS=e.wrapT=gn),e}function rn(r){let t=r>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function Wc(){const[t,e]=te(512,512),n=rn(3);e.fillStyle="#d7d2c9",e.fillRect(0,0,512,512);for(let i=0;i<1400;i++)e.fillStyle=n()<.5?"rgba(255,255,255,0.05)":"rgba(120,110,95,0.04)",e.beginPath(),e.ellipse(n()*512,n()*512,4+n()*22,3+n()*14,n()*Math.PI,0,Math.PI*2),e.fill();return e.fillStyle="#b5aea3",e.fillRect(0,0,2,512),e.fillRect(512/2-1,0,2,512),e.fillRect(0,0,512/2,2),e.fillRect(512/2,512/2-1,512/2,2),ee(t,!0)}function ua(){const[t,e]=te(512,512),n=rn(17),i=["#c09264","#b5895b","#c79b6c","#b98d60"],s=512/4;for(let a=0;a<4;a++){e.fillStyle=i[a],e.fillRect(a*s,0,s,512);for(let o=0;o<46;o++){const l=a*s+n()*s;e.strokeStyle=n()<.6?`rgba(110,70,35,${.08+n()*.12})`:`rgba(255,235,200,${.06+n()*.08})`,e.lineWidth=.6+n()*1.6,e.beginPath(),e.moveTo(l,0);for(let c=0;c<=512;c+=32)e.lineTo(l+Math.sin(c*.02+o)*2.5+(n()-.5)*1.2,c);e.stroke()}e.fillStyle="rgba(70,45,25,0.55)",e.fillRect(a*s,0,2,512)}return ee(t,!0)}function y2(){const[t,e]=te(512,512),n=512/4;for(let i=0;i<4;i++)for(let s=0;s<4;s++){const a=i*n,o=s*n;e.fillStyle="#3f5d7c",e.fillRect(a,o,n,n),e.fillStyle="#56779a",e.fillRect(a+4,o+4,n-8,6),e.strokeStyle="#263a52",e.lineWidth=4,e.strokeRect(a+2,o+2,n-4,n-4),e.fillStyle="#c9d2dc",e.fillRect(a+n/2-14,o+18,28,12),e.fillStyle="#1b2633",e.beginPath(),e.arc(a+n-22,o+n/2,6,0,Math.PI*2),e.fill()}return ee(t,!0)}function M2(){const[r,t]=te(256,64),e=t.createLinearGradient(0,0,0,64);e.addColorStop(0,"#f6f2ea"),e.addColorStop(1,"#e8e1d3"),t.fillStyle=e,t.fillRect(0,0,256,64),t.fillStyle="#cfc6b5";for(let n=0;n<16;n++)t.fillRect(n*16,0,2,64);return ee(r)}function S2(){const[r,t]=te(512,300),e=t.createLinearGradient(0,0,0,300);e.addColorStop(0,"#16345a"),e.addColorStop(1,"#0d2440"),t.fillStyle=e,t.fillRect(0,0,512,300),t.fillStyle="#ffffff",t.font="bold 40px Arial",t.fillText("ТАРИФЫ",28,58),t.fillStyle="#e0484f",t.fillRect(28,72,120,5);for(let n=0;n<6;n++){const i=104+n*31;t.fillStyle="rgba(220,232,245,0.85)",t.fillRect(28,i,220+n*53%90,12),t.fillStyle="rgba(255,214,120,0.9)",t.fillRect(400,i,70,12)}return ee(r)}function w2(){const[r,t]=te(256,440);t.fillStyle="#f7f8fa",t.fillRect(0,0,256,440),t.fillStyle="#2b6aa3";for(const e of[-.55,0,.55])t.save(),t.translate(128,150),t.rotate(e),t.beginPath(),t.ellipse(0,-38,13,38,0,0,Math.PI*2),t.fill(),t.restore();return t.fillStyle="#1f4f7a",t.font="24px Arial",t.textAlign="center",t.fillText("Баден Баден",128,228),t.fillText("Уктус",128,258),t.fillStyle="#2b6aa3",t.fillRect(48,360,160,40),t.fillStyle="#ffffff",t.font="bold 18px Arial",t.fillText("НАЧАТЬ",128,387),ee(r)}function b2(){const[r,t]=te(256,512);t.fillStyle="#1b1c20",t.fillRect(0,0,256,512),t.fillStyle="#f4f4f4",t.font="bold 66px Arial",t.fillText("КОФЕ",24,100),t.font="30px Arial",t.fillText("с собой",30,145);for(const[e,n]of[[50,220],[140,260]])t.fillStyle="#f2f2f2",t.fillRect(e,n,62,92),t.fillStyle="#d23a3a",t.fillRect(e,n+28,62,22);return t.fillStyle="#2a2c31",t.fillRect(24,400,208,86),ee(r)}function T2(){const[r,t]=te(512,64);return t.fillStyle="#2a2522",t.fillRect(0,0,512,64),t.fillStyle="#f3efe8",t.font="34px Arial",t.textAlign="center",t.fillText("Гардероб   Cloakroom",256,44),ee(r)}function E2(){const[r,t]=te(256,192);return t.fillStyle="#f2c230",t.fillRect(0,0,256,192),t.fillStyle="#fbfaf5",t.fillRect(12,12,232,168),t.strokeStyle="#7d7d7d",t.lineWidth=3,t.strokeRect(36,40,150,110),t.beginPath(),t.moveTo(110,40),t.lineTo(110,150),t.moveTo(36,95),t.lineTo(186,95),t.stroke(),t.fillStyle="#3aa655",t.fillRect(186,110,30,16),t.fillStyle="#d23a3a",t.beginPath(),t.arc(70,120,6,0,Math.PI*2),t.fill(),ee(r)}function A2(){const[r,t]=te(256,192);return t.fillStyle="#2f5d9a",t.fillRect(0,0,256,192),t.fillStyle="#ffffff",t.font="bold 30px Arial",t.textAlign="center",t.fillText("КАССА",128,78),t.fillText("НЕ РАБОТАЕТ",128,118),ee(r)}const U=Cr,we=U+3.6,ie=U+4.4,We=6,ts=2.3,Fo=1.95,Yt={x0:34.4,z0:-33.2,z1:-29.6},me=-41.8,Dn=-26.95,qe=[24.69,-15.5],Wn=[39.51,-26.26],je=[38.18,-29.3],bn=[34.95,-37],tr=[34.58,-38.19],hs=[33.65,-40.15],Ye=[39.95,-42.26],ke=[36.06,-51.89],ze=[26.06,-47.74],Xc=[26.06,me],Pi=cd(je,bn,Yt.z1),Fs=cd(je,bn,Yt.z0),ld=[[4.95,Dn],[16.62,Dn],[16.62,-15.5],qe,Wn,je,bn,tr,hs,Ye,ke,ze,Xc,[4.95,me]],pl=[[4.95,Dn],[16.62,Dn],[16.62,-15.5],qe,Wn,je,Pi,[Yt.x0,Yt.z1],[Yt.x0,Yt.z0],Fs,bn,tr,hs,Ye,ke,ze,Xc,[4.95,me]],Ou=ld.map(([r,t])=>[r===4.95?5.15:r,t]),R2=[[4.95,Dn],[16.62,Dn],[16.62,-25.74],[24.76,-25.74],[24.76,-29.04],[30.3,-29.04],[30.3,me],[4.95,me]],C2=[[16.62,-15.5],qe,Wn,je,bn,tr,hs,[31.6,me],[30.3,me],[30.3,-29.04],[24.76,-29.04],[24.76,-25.74],[16.62,-25.74]],P2=[Xc,[31.6,me],hs,Ye,ke,ze];function cd(r,t,e){const n=(e-r[1])/(t[1]-r[1]);return[r[0]+n*(t[0]-r[0]),e]}function I2(r){const t=new Ae,e=new Ae,n=[],i=[],s=new Qs,a=new Qs,o=O2(r),l=rn(505),c=(w,A,B,V,k,O)=>{n.push({minX:Math.min(w,A),maxX:Math.max(w,A),minY:B,maxY:V,minZ:Math.min(k,O),maxZ:Math.max(k,O)})},h=(w,A,B,V,k,O,W,K,b={})=>{const q=Math.min(B,V),tt=Math.max(B,V),lt=Math.min(W,K),ot=Math.max(W,K),Mt=new Ft(tt-q,O-k,ot-lt);Mt.translate((q+tt)/2,(k+O)/2,(lt+ot)/2),b.uv&&nn(Mt,new T,b.uv,b.rotateUV),w.add(A,Mt,b.solid??!!b.collide,b.shadow??!0),b.collide&&c(q,tt,k,O,lt,ot)},u=(w,A,B,V,k,O,W,K={})=>{const b=V[0]-B[0],q=V[1]-B[1],tt=Math.hypot(b,q);if(tt<1e-4)return;const lt=new Ft(tt,O-k,W);lt.rotateY(-Math.atan2(q,b)),lt.translate((B[0]+V[0])/2,(k+O)/2,(B[1]+V[1])/2),K.uv&&nn(lt,new T,K.uv,K.rotateUV),w.add(A,lt,K.solid??!!K.collide,K.shadow??!0),K.collide&&f(B,V,k,O,W)},f=(w,A,B,V,k)=>{const O=A[0]-w[0],W=A[1]-w[1],b=Math.abs(O)<.001||Math.abs(W)<.001?1:Math.max(1,Math.ceil(Math.hypot(O,W)/.5));for(let q=0;q<b;q++){const tt=[w[0]+O*q/b,w[1]+W*q/b],lt=[w[0]+O*(q+1)/b,w[1]+W*(q+1)/b];c(Math.min(tt[0],lt[0])-k/2,Math.max(tt[0],lt[0])+k/2,B,V,Math.min(tt[1],lt[1])-k/2,Math.max(tt[1],lt[1])+k/2)}},d=(w,A,B,V,k,O={})=>{const W=new Jn(B.map(([b,q])=>new mt(b,-q))),K=new ir(W,{depth:k-V,bevelEnabled:!1});K.rotateX(-Math.PI/2),K.translate(0,V,0),O.uv&&nn(K,new T,O.uv,O.rotateUV),w.add(A,K,O.solid??!1,O.shadow??!0)},m=(w,A,B,V,k,O)=>{const W=new Jn(B.map(([b,q])=>new mt(b,k?-q:q))),K=new Zr(W);K.rotateX(k?-Math.PI/2:Math.PI/2),K.translate(0,V,0),O&&nn(K,new T,O),w.add(A,K,!0,!1)},v=(w,A,B,V,k,O,W,K)=>{const b=new en(B,V);b.rotateY(typeof K=="number"?K:{s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2}[K]),b.translate(k,O,W),w.add(A,b,!1,!1)},p=(w,A,B,V,k,O,W,K=10)=>{const b=new de(B,B,V,K);b.translate(k,O+V/2,W),w.add(A,b,!1,!0)},g=(w,A)=>{const B=new Tt(A),V=w.attributes.position.count,k=new Float32Array(V*3);for(let O=0;O<V;O++)k.set([B.r,B.g,B.b],O*3);return w.setAttribute("color",new sn(k,3)),w},_=(w,A,B,V,k,O,W)=>{const K=new Ft(B-A,k-V,W-O);K.translate((A+B)/2,(V+k)/2,(O+W)/2),a.add(o.painted,g(K,w),!1,!1)},x=(w,A,B,V,k,O,W,K,b,q,tt,lt,ot)=>{const Mt=ot??new Ft(B,V,k);Mt.translate(O,W,K),Mt.rotateY(tt),Mt.translate(b,0,q),lt!==void 0&&g(Mt,lt),w.add(A,Mt,!1,!1)};d(s,o.plinth,pl,0,U,{uv:3});for(const w of F2(pl,0,U))n.push(w);d(s,o.roof,Ou,We,We+.5),d(s,o.snow,Ou,We+.5,We+.62,{uv:2,shadow:!1});const M={uv:r.scale("cladding"),rotateUV:!0};h(s,o.clad,4.95,16.62,U,3.35,-27.2,Dn,M),h(s,o.clad,4.95,16.62,4.25,We,-27.2,Dn,M);for(const[w,A]of[[4.95,5.6],[8.6,9.6],[12.6,13.4],[16,16.62]])h(s,o.clad,w,A,3.35,4.25,-27.2,Dn,M);for(const[w,A]of[[5.6,8.6],[9.6,12.6],[13.4,16]])it(w,A,3.35,4.25,-27.075);c(4.95,16.62,0,We,-27.2,Dn),h(s,o.clad,16.62,18.64,U,We,-23.37,-15.5,{...M,collide:!0}),h(s,o.clad,16.62,24.76,U,We,-25.74,-23.37,{...M,collide:!0}),h(s,o.clad,16.62,16.87,U,We,Dn,-25.74,{...M,collide:!0}),h(s,o.clad,18.64,24.69,U,We,-15.75,-15.5,{...M,collide:!0}),c(16.62,24.76,0,U,-25.74,-15.5);const F=[[7.2,10.2],[11.4,14.4],[15.6,18.6],[19.8,22.8]];h(s,o.clad,4.95,26.06,U,3.15,me,me+.2,M),h(s,o.clad,4.95,26.06,3.95,We,me,me+.2,M);for(const[w,A]of[[4.95,7.2],[10.2,11.4],[14.4,15.6],[18.6,19.8],[22.8,26.06]])h(s,o.clad,w,A,3.15,3.95,me,me+.2,M);for(const[w,A]of F)it(w,A,3.15,3.95,me+.1);c(4.95,26.06,0,We,me,me+.2);for(const w of[5.4,23.4])R(s,o.doorDark,w,w+1.2,me-.04,me,"x");h(s,o.clad,26.06,26.26,U,We,ze[1],me,{...M,collide:!0}),R(s,o.doorDark,-43.7,-42.6,26.02,26.06,"z"),u(s,o.clad,ke,ze,U,We,.25,{...M,collide:!0}),Z(qe,Wn,ie,[[11.2,12.7]]),Z(Wn,je,ie,[[.9,2.3]]),Z(je,Pi,ie),Z(Pi,Fs,ie,[],!0),Z(Fs,bn,ie),Z(bn,tr,ie,[[.05,1.2]]),Z(tr,hs,ie),Z(hs,Ye,ie,[[1.76,3.14]]),Z(Ye,ke,ie),m(a,o.floor,pl,U+.004,!0,1.2),m(a,o.ceilDark,R2,we,!1),m(a,o.ceilDark,C2,ie,!1),m(a,o.ceilWhite,P2,ie,!1,4);const C={collide:!0,uv:1.2,shadow:!1},I={uv:1.2,shadow:!1};h(a,o.brick,4.95,16.62,U,3.35,-27.22,-27.2,I),h(a,o.brick,4.95,16.62,4.25,we,-27.22,-27.2,I);for(const[w,A]of[[4.95,5.6],[8.6,9.6],[12.6,13.4],[16,16.62]])h(a,o.brick,w,A,3.35,4.25,-27.22,-27.2,I);h(a,o.brick,4.95,4.97,U,we,-32.4,-27.2,I),h(a,o.brick,4.95,4.97,U+2.6,we,-35.1,-32.4,I),h(a,o.brick,4.95,4.97,U,we,-41.6,-35.1,I),h(a,o.brick,16.87,16.89,U,we,Dn,-25.76,I),h(a,o.brick,16.87,23.21,U,we,-25.76,-25.74,I),h(a,o.brick,7.6,24.95,U,we,-37.2,-37,C),h(a,o.brick,10.51,10.88,U,we,-37,-30.7,C),h(a,o.brick,16.54,16.8,U,U+2.2,-36.6,-30.7,C),h(a,o.brick,20.69,21.06,U,we,-37,-30.52,C),h(a,o.brick,23.21,24.76,U,We,-30.7,-25.74,C),L(5.5,16.4,-27.75,-27.22,"n"),L(4.97,5.52,-30.6,-27.75,"e"),L(7.54,8,-35.1,-30.9,"e"),L(10.06,10.51,-35.1,-30.9,"w"),L(10.88,11.33,-36.8,-30.9,"e"),L(16.09,16.54,-36.4,-30.9,"w"),L(16.8,17.25,-36.4,-30.9,"e"),L(20.24,20.69,-36.8,-30.9,"w"),L(21.06,21.51,-33.4,-30.9,"e"),L(22.76,23.21,-30.5,-26,"w"),L(17,22.7,-26.31,-25.76,"n"),N(6.7,9.1,-29.15,-28.7),N(12.5,14.95,-29.15,-28.7),N(17.6,21.6,-28,-27.6),N(12.6,13,-35.8,-31.6),N(14.4,14.8,-35.8,-31.6),N(18.55,18.95,-35.8,-31.6),G(9.39,-35.6,we),h(a,o.tableWhite,21.06,21.66,U,U+.85,-36.6,-33.9,{collide:!0,shadow:!1}),h(a,o.mirror,21.06,21.08,U+1.15,U+2.15,-36.5,-34,{shadow:!1});for(const w of[-34.5,-35.3,-36.1])h(a,o.black,21.25,21.45,U+.85,U+1.05,w-.08,w+.08,{shadow:!1});J(5.5,23,-29.1,[8.3,14,19.6]),h(a,o.brick,4.97,24.95,U,3.15,-41.6,-41.58,I),h(a,o.brick,4.97,24.95,3.95,we,-41.6,-41.58,I);for(const[w,A]of[[4.97,7.2],[10.2,11.4],[14.4,15.6],[18.6,19.8],[22.8,24.95]])h(a,o.brick,w,A,3.15,3.95,-41.6,-41.58,I);for(const w of[5.4,23.4])R(a,o.doorDark,w,w+1.2,-41.58,-41.54,"x");for(const w of[6.6,10,13.4,16.8,20.2,23.6])L(w-.45,w+.45,-41.5,-38.6,"ew");for(const w of[8.3,11.7,15.1,18.5,21.9])N(w-.2,w+.2,-41.2,-38.9);for(let w=8;w+2.4<24.7;w+=2.6)h(a,o.oak,w,w+1,U,U+2.1,-37.26,-37.2,{uv:1.2,shadow:!1}),h(a,o.black,w+.84,w+.9,U+.95,U+1.15,-37.3,-37.26,{shadow:!1}),h(a,o.mirror,w+1.3,w+2.3,U+.6,U+2,-37.22,-37.2,{shadow:!1});J(5.5,24.5,-38.1,[10,16.8,23.6],.75),h(a,o.concrete,24.76,30.3,U,ie,-32.95,-29.04,{collide:!0,shadow:!1}),h(a,o.concrete,25.15,30.3,U,ie,-41.6,-39.55,{collide:!0,shadow:!1}),h(a,o.brick,24.74,24.76,U,we,-32.95,-30.7,I),R(a,o.doorDark,-32.3,-31.4,24.72,24.74,"z",o.wcSign,"w"),R(a,o.doorDark,26,26.9,-29.04,-29,"x",o.wcSign,"s"),R(a,o.doorDark,28.2,29.1,-29.04,-29,"x",o.wcSign,"s");for(const[w,A]of[[-33.8,-32.95],[-37.2,-35.4],[-41.6,-38.75]])h(a,o.brick,24.95,25.15,U,we,w,A,C);for(const[w,A]of[[-35.4,-33.8],[-38.75,-37.2]])h(a,o.brick,24.95,25.15,U+2.4,we,w,A,{shadow:!1});h(a,o.stoneTile,25.15,30.3,U,we,-36.4,-36.25,{collide:!0,uv:1.2,shadow:!1}),h(a,o.stoneTile,25.15,29.65,U,U+2.3,-32.97,-32.95,I),h(a,o.stoneTile,25.15,29.65,U,U+2.3,-39.55,-39.53,I);const H=[[-33.8,-32.95,-1],[-36.25,-35.4,1],[-37.2,-36.4,-1],[-39.55,-38.75,1]];for(const[w,A,B]of H)at(w,A,B);h(a,o.runner,25.4,30.1,U,U+.012,-35,-34.2,{shadow:!1}),h(a,o.runner,25.4,30.1,U,U+.012,-38.35,-37.6,{shadow:!1});for(const w of[-34.3,-34.9,-37.7,-38.25])h(a,o.led,25.3,30,we-.03,we,w-.025,w+.025,{shadow:!1});for(const w of[-34.6,-37.97])for(const A of[26,27.6,29.2])p(a,o.white,.1,.012,A,we-.012,w,14);for(const w of[-33.8,-37.2])h(a,o.frosted,30.5,31.3,U+.05,U+2.1,w-.07,w-.04,{shadow:!1}),h(a,o.black,30.5,31.35,U+2.1,U+2.16,w-.08,w-.03,{shadow:!1}),h(a,o.black,31.3,31.35,U,U+2.1,w-.08,w-.03,{shadow:!1});for(const[w,A]of[[-33.8,-29.04],[-37.2,-35.4],[-41.6,-38.75]])h(a,o.concrete,30.3,30.5,U,ie,w,A,{collide:!0,shadow:!1});for(const[w,A]of[[-35.4,-33.8],[-38.75,-37.2]])h(a,o.concrete,30.3,30.5,U+2.4,ie,w,A,{shadow:!1});h(a,o.concrete,30.32,30.5,U,ie,-29.04,-26.07,{collide:!0,shadow:!1}),R(a,o.doorDark,-30.9,-30,30.5,30.54,"z",o.wcSign,"e"),h(a,o.concrete,26.06,31.6,U,ie,me,me+.2,{collide:!0,shadow:!1});for(let w=0;w<4;w++)h(a,o.floor,Yt.x0+.5*w,Yt.x0+.5+.5*w,0,.84-.21*w,Yt.z0,Yt.z1,{collide:!0,uv:1.2,shadow:!1});h(a,o.stoneTile,Yt.x0,Pi[0],0,U,Yt.z1-.02,Yt.z1,I),h(a,o.stoneTile,Yt.x0,Fs[0],0,U,Yt.z0,Yt.z0+.02,I);for(const w of[-29.8,-31.4,-33]){const A=(V,k)=>new T(V,k,w),B=[A(33.9,U+.95),A(Yt.x0,U+.95),A(36.3,1.16),A(36.45,1.12)];a.add(o.steel,rd(B,[[A(33.95,U+.95),U],[A(35.15,1.67),.63],[A(36.35,1.14),.21]]),!1,!1)}const S=Ls(je,bn),y=Math.atan2(S[0],S[1]);for(const[w,A]of[[.72,o.exitSign],[.28,o.entrySign]]){const B=Pi[0]+(Fs[0]-Pi[0])*w+S[0]*.08,V=Pi[1]+(Fs[1]-Pi[1])*w+S[1]*.08;v(a,A,1.15,.52,B,ts+.55,V,y)}{const w=Math.hypot(bn[0]-je[0],bn[1]-je[1]);v(a,o.wave,w,.22,(je[0]+bn[0])/2+S[0]*.07,ts+1.05,(je[1]+bn[1])/2+S[1]*.07,y)}for(let w=0;w<64;w++){const A=w<46,B=l()*Math.PI*2,V=A?Math.sqrt(l())*2:0,k=A?33+Math.cos(B)*V:31+l()*3.2,O=A?-35.2+Math.sin(B)*V:-40.6+l()*11.6;if(!U2(k,O))continue;const W=A?.4+l()*1.7:.3+l()*.6;p(a,o.black,.022,W,k,ie-W,O,6),p(a,o.glow,.026,.06,k,ie-W-.06,O,8)}const D=30.8;for(const w of[-39.05,-41.25])p(a,o.steel,.025,1.85,D,U,w,8);{const w=new de(.02,.02,2.3,8).rotateX(Math.PI/2);w.translate(D,U+1.8,-40.15),a.add(o.steel,w,!1,!1)}h(a,o.steel,D-.25,D+.25,U+.25,U+.28,-41.2,-39.1,{shadow:!1}),[15251747,2068362,2776496,12071470,4886330,15251747,2776496,2068362].forEach((w,A)=>{const B=-39.3-A*.26;_(w,D-.22,D+.22,U+.72+A%3*.05,U+1.78,B-.05,B+.05)});for(let w=0;w<7;w++){const A=-39.25-w*.28,B=[15921906,3896516,15100460,3092275][w%4];_(B,D-.22,D-.12,U+.28,U+.32,A-.13,A+.13),_(B,D-.06,D+.04,U+.28,U+.32,A-.13,A+.13)}c(D-.3,D+.3,U,U+1.9,-41.35,-38.95),ut(33.9,-36.4),ut(31.25,-27.5),G(32.4,-32.6,ie),G(33.2,-38.1,ie);{const w=g(new sr(.3,.07,8,20).rotateY(Math.PI/2),13777458);w.translate(32.67,U+1.5,-32.6),a.add(o.painted,w,!1,!1);for(let A=0;A<4;A++)_([3117016,15908888,14830411,3781483][A],32.25+A*.05,32.29+A*.05,U,U+.62,-32.05,-31.65)}h(a,o.runner,32,Yt.x0,U,U+.012,-33,-29.8,{shadow:!1}),h(a,o.runner,30.55,33.2,U,U+.012,-35.25,-33.95,{shadow:!1}),h(a,o.runner,30.55,32.8,U,U+.012,-38.6,-37.35,{shadow:!1});{const w=[30.32,-26.07],A=Math.hypot(je[0]-w[0],je[1]-w[1]),B=[(je[0]-w[0])/A,(je[1]-w[1])/A],V=W=>[w[0]+B[0]*W,w[1]+B[1]*W];for(const[W,K]of[[0,1.1],[3.1,A]]){u(a,o.glassIn,V(W),V(K),U,ie,.04,{collide:!0,shadow:!1});const b=Math.max(1,Math.round((K-W)/1.2));for(let q=0;q<=b;q++){const tt=W+(K-W)*q/b;u(a,o.frameBlack,V(tt-.03),V(tt+.03),U,ie,.09,{shadow:!1})}u(a,o.frameBlack,V(W),V(K),U+2.5,U+2.56,.08,{shadow:!1})}u(a,o.frameBlack,V(1.1),V(3.1),U+2.5,ie,.09,{shadow:!1});const k=V(3.1),O=[k[0]+.38*1.4,k[1]+.925*1.4];u(a,o.glassIn,k,O,U+.05,U+2.45,.03,{shadow:!1}),u(a,o.frameBlack,k,O,U+2.42,U+2.48,.05,{shadow:!1}),u(a,o.frameBlack,O,[O[0]+.04*B[0],O[1]+.04*B[1]],U,U+2.48,.06,{shadow:!1})}h(a,o.concrete,24.76,24.78,U,ie,-29.04,-23.37,I),R(a,o.doorDark,-28.4,-27.3,24.78,24.82,"z"),v(a,o.hammam,1.4,.7,24.84,U+2.85,-27.85,"e"),h(a,o.black,20.14,20.74,U,U+1.02,-22.9,-16.2,{collide:!0,shadow:!1}),h(a,o.tableWhite,20.1,20.8,U+1.02,U+1.08,-22.95,-16.15,{shadow:!1}),h(a,o.glassIn,20.4,20.42,U+1.08,U+1.48,-22.7,-16.4,{shadow:!1}),h(a,o.steel,20.8,20.86,U+.86,U+.9,-22.8,-16.3,{shadow:!1}),h(a,o.kitchenTile,18.64,18.66,U,ie,-23.37,-15.75,{uv:1.2,shadow:!1}),h(a,o.steel,18.66,19.35,U,U+.9,-22,-16.6,{collide:!0,shadow:!1}),h(a,o.black,18.7,19.3,U+.9,U+.94,-20.5,-18.5,{shadow:!1}),h(a,o.steel,18.66,19.5,U+2.05,U+2.55,-20.7,-18.3,{shadow:!1}),h(a,o.steel,18.66,19.4,U,U+2,-23.2,-22.2,{collide:!0,shadow:!1});for(const w of[-17.8,-20.6])v(a,o.tv,1.3,.75,18.68,U+3.05,w,"e");h(a,o.black,21,22.4,U,U+2,-23.37,-22.67,{collide:!0,shadow:!1}),v(a,o.fridge,1.3,1.85,21.7,U+1,-22.665,"s"),h(a,o.pot,20.2,20.7,U+1.08,U+1.3,-17.6,-16.4,{shadow:!1});for(let w=0;w<9;w++){const A=new Vi(.09,.45+l()*.25,5);A.translate(20.3+l()*.3,U+1.5,-17.5+w*.13),a.add(o.plant,A,!1,!1)}for(const[w,A]of[[29.69,-19.67],[24.58,-21.7],[29.69,-23.48],[26.06,-23.48],[35.06,-23.48],[34.88,-26.7],[29.69,-26.63],[26.06,-26.63]])G(w,A,ie,.225);{const w=Math.hypot(Wn[0]-qe[0],Wn[1]-qe[1]),A=[(Wn[0]-qe[0])/w,(Wn[1]-qe[1])/w],B=Ls(qe,Wn);for(const O of[2,7.6,10.4,15.6]){const W=qe[0]+A[0]*O+B[0]*1.25,K=qe[1]+A[1]*O+B[1]*1.25,b=Math.atan2(B[0],B[1]);x(a,o.tableWhite,.8,.04,.8,0,U+.73,0,W,K,b),x(a,o.black,.08,.72,.08,0,U+.36,0,W,K,b),x(a,o.black,.5,.03,.5,0,U+.015,0,W,K,b),c(W-.55,W+.55,U,U+.75,K-.55,K+.55);for(const q of[-1,1]){const tt=W+A[0]*.62*q,lt=K+A[1]*.62*q;et(tt,lt,Math.atan2(-A[0]*q,-A[1]*q))}}const V=[[22.5,-17.6,[0,120,240]],[22.5,-20.4,[0,120,240]],[28,-24.9,[30,150,270]],[37,-27.8,[90,210,330]],[27.2,-22.8,[30,150,270]]];for(const[O,W,K]of V){p(a,o.tableWhite,.45,.04,O,U+.73,W,28),p(a,o.black,.04,.73,O,U,W,8),p(a,o.black,.26,.03,O,U,W,16),c(O-.45,O+.45,U,U+.75,W-.45,W+.45);for(const b of K){const q=b*Math.PI/180,tt=O+Math.cos(q)*.74,lt=W+Math.sin(q)*.74;et(tt,lt,Math.atan2(O-tt,W-lt))}}h(a,o.tableWhite,25.3,27.9,U+1.02,U+1.06,-20.75,-20.05,{shadow:!1});for(const O of[25.45,27.75])h(a,o.black,O-.03,O+.03,U,U+1.02,-20.45,-20.35,{shadow:!1});h(a,o.black,25.45,27.75,U+.2,U+.24,-20.42,-20.38,{shadow:!1}),c(25.3,27.9,U,U+1.06,-20.75,-20.05);for(const O of[25.7,26.6,27.5])for(const W of[-19.6,-21.2])p(a,o.steel,.025,.74,O,U,W,8),p(a,o.black,.2,.02,O,U,W,14),p(a,o.chair,.18,.05,O,U+.74,W,16);for(const[O,W,K]of[[22.9,-19,3.2],[26.2,-19.3,4.2],[30.4,-22.5,4.4],[34.6,-25.3,3.8]])gt(O,W,K,Math.atan2(A[0],A[1])+Math.PI/2);for(let O=0;O<7;O++){const W=1.5+O*2.4,K=3.2+O%2*2.2,b=new en(1.3,.62);b.rotateY(l()*Math.PI),b.translate(qe[0]+A[0]*W+B[0]*K,ie-1.35-l()*.3,qe[1]+A[1]*W+B[1]*K),a.add(o.fish,b,!1,!1)}for(let O=0;O<16;O++){const W=1+O%8*2.2+(O>=8?1.1:0),K=O>=8?6.3:3.9,b=qe[0]+A[0]*W+B[0]*K,q=qe[1]+A[1]*W+B[1]*K;if(!N2(b,q))continue;const tt=1.2+l()*.8;p(a,o.black,.045,tt,b,ie-tt,q,10),p(a,o.glow,.04,.02,b,ie-tt-.02,q,10)}const k=new de(.32,.32,w-1.5,16).rotateZ(Math.PI/2);k.rotateY(-Math.atan2(A[1],A[0])),k.translate(qe[0]+A[0]*(w/2)+B[0]*.95,ie-.5,qe[1]+A[1]*(w/2)+B[1]*.95),a.add(o.duct,k,!1,!1)}{h(a,o.kidsFloor,26.26,30.9,U+.004,U+.02,-47.6,-44,{uv:2,shadow:!1}),v(a,o.mural,-44- -47.6,3.1,26.26+.03,U+1.6,(-47.6+-44)/2,"e"),h(a,o.white,26.26,30.9,U,U+3.45,-47.6-.1,-47.6,{collide:!0,shadow:!1}),h(a,o.glassIn,26.26,30.9,U,U+3.2,-44-.02,-44+.02,{shadow:!1}),h(a,o.glassIn,30.9-.02,30.9+.02,U,U+3.2,-47.6,-44,{shadow:!1});for(let k=0;k<=4;k++)h(a,o.frameBlack,26.26+(30.9-26.26)*k/4-.03,26.26+(30.9-26.26)*k/4+.03,U,U+3.2,-44-.05,-44+.05,{shadow:!1});for(let k=0;k<=3;k++)h(a,o.frameBlack,30.9-.05,30.9+.05,U,U+3.2,-47.6+(-44- -47.6)*k/3-.03,-47.6+(-44- -47.6)*k/3+.03,{shadow:!1});h(a,o.black,26.26,30.9+.05,U+3.2,U+3.45,-44-.05,-44+.05,{shadow:!1}),h(a,o.black,30.9-.05,30.9+.05,U+3.2,U+3.45,-47.6,-44,{shadow:!1}),h(a,o.ceilDark,26.26,30.9,U+3.4,U+3.45,-47.6,-44,{shadow:!1}),h(a,o.frameBlack,30.9-.06,30.9+.06,U,U+2.3,-45.95,-45,{shadow:!1}),c(26.26,30.9+.05,U,U+3.45,-47.6-.1,-44+.05);for(const[k,O,W]of[[27.6,-45.3,15908888],[29.5,-46.4,3781483]]){_(W,k-.4,k+.4,U+.5,U+.54,O-.3,O+.3),_(16053492,k-.04,k+.04,U,U+.5,O-.04,O+.04);for(const[K,b,q]of[[-.6,0,14830411],[.6,0,3117016],[0,.55,15100460]])_(q,k+K-.16,k+K+.16,U+.28,U+.32,O+b-.16,O+b+.16),_(q,k+K-.03,k+K+.03,U,U+.28,O+b-.03,O+b+.03)}for(let k=0;k<4;k++)_(16053492,26.3,26.65,U+.4*k,U+.4*k+.03,-47.4,-46);for(let k=0;k<10;k++){const O=[14830411,3117016,15908888,3781483,10511568][k%5];_(O,26.32,26.6,U+.03+.4*(k%3),U+.2+.4*(k%3),-47.3+k%4*.33,-47.1+k%4*.33)}for(const[k,O]of[[27.4,-45],[28.9,-46.6],[29.9,-44.9],[27.8,-46.9]]){const W=new hn(.24,14,10);W.translate(k,U+2.75,O),a.add(o.lantern,W,!1,!1),p(a,o.black,.004,.45,k,U+2.97,O,4)}}h(a,o.wallLight,26.26,26.28,U,U+3.45,-44,me,I),h(a,o.wallLight,26.26,26.28,U+3.45,ie,-47.7,me,I);{const w=Ls(ke,ze),A=.14;u(a,o.wallLight,[ke[0]+w[0]*A,ke[1]+w[1]*A],[ze[0]+w[0]*A,ze[1]+w[1]*A],U,ie,.01,{shadow:!1})}h(a,o.wallLight,26.06,31.6,U,ie,me-.02,me,I),G(31.62,-44.48,ie),G(39.5,-42.6,ie),G(37.7,-47,ie);{const w=Math.hypot(ke[0]-ze[0],ke[1]-ze[1]),A=[(ke[0]-ze[0])/w,(ke[1]-ze[1])/w],B=Ls(ke,ze),V=Math.atan2(B[0],B[1]),k=[ze[0]+A[0]*6.5+B[0]*1.3,ze[1]+A[1]*6.5+B[1]*1.3];x(a,o.blue,2.6,1.1,.6,0,U+.55,0,k[0],k[1],V),x(a,o.tableWhite,2.72,.04,.7,0,U+1.12,0,k[0],k[1],V),v(a,o.photo,2.5,.95,k[0]+B[0]*.305,U+.55,k[1]+B[1]*.305,V),x(a,o.white,.9,1.4,.6,.6,U+.7,-.8,k[0],k[1],V),x(a,o.black,.5,.03,.35,-.6,U+1.155,0,k[0],k[1],V),c(k[0]-1.4,k[0]+1.4,U,U+1.14,k[1]-.85,k[1]+.85);const O=[ze[0]+A[0]*6.4+B[0]*.14,ze[1]+A[1]*6.4+B[1]*.14];v(a,o.grayPanel,4.2,2.8,O[0],U+1.4,O[1],V);const W=[ze[0]+A[0]*9.2+B[0]*.15,ze[1]+A[1]*9.2+B[1]*.15];v(a,o.hammam,1.6,.8,W[0],U+2.1,W[1],V)}{const w=Math.hypot(ke[0]-Ye[0],ke[1]-Ye[1]),A=[(ke[0]-Ye[0])/w,(ke[1]-Ye[1])/w],B=Ls(Ye,ke),V=Math.atan2(B[0],B[1]);for(let k=.9;k<9.6;k+=.62){if(k>4.6&&k<5.9)continue;const O=Ye[0]+A[0]*k+B[0]*.55,W=Ye[1]+A[1]*k+B[1]*.55;x(a,o.painted,.46,.05,.42,0,U+.44,0,O,W,V,15856111);const K=new Ft(.46,.34,.05);K.rotateX(-.2),x(a,o.painted,0,0,0,0,U+.7,-.2,O,W,V,15856111,K);for(const[b,q]of[[-.17,-.15],[.17,-.15],[-.17,.15],[.17,.15]])x(a,o.painted,.025,.42,.025,b,U+.21,q,O,W,V,12159834)}f([Ye[0]+A[0]*.6+B[0]*.55,Ye[1]+A[1]*.6+B[1]*.55],[Ye[0]+A[0]*9.7+B[0]*.55,Ye[1]+A[1]*9.7+B[1]*.55],U,U+.85,.5),u(a,o.grille,[Ye[0]+B[0]*.18,Ye[1]+B[1]*.18],[ke[0]+B[0]*.18,ke[1]+B[1]*.18],U,U+.006,.26,{shadow:!1})}h(a,o.tableWhite,32.6,34,U+.72,U+.76,-44.6,-43.9,{shadow:!1});for(const[w,A]of[[32.65,-44.55],[33.95,-44.55],[32.65,-43.95],[33.95,-43.95]])h(a,o.black,w-.02,w+.02,U,U+.72,A-.02,A+.02,{shadow:!1});c(32.6,34,U,U+.76,-44.6,-43.9);for(const w of[-1,1]){const A=new Ft(.3,.62,.02);A.rotateX(w*.22),A.translate(35.2,U+.3,-46+w*.07),a.add(o.painted,g(A,15908888),!1,!1)}return s.flush(t,null,i,!0),a.flush(e,Jr,i,!1),{shell:t,inside:e,colliders:n,raycastTargets:i};function Z(w,A,B,V=[],k=!1){const O=Math.hypot(A[0]-w[0],A[1]-w[1]),W=[(A[0]-w[0])/O,(A[1]-w[1])/O],K=tt=>[w[0]+W[0]*tt,w[1]+W[1]*tt],b=k?ts+.22:U;u(s,o.glass,w,A,b,B,.04,{solid:!0,shadow:!1});const q=Math.max(1,Math.round(O/1.5));for(let tt=0;tt<=q;tt++){const lt=O*tt/q;u(s,o.frameBlack,K(Math.max(0,lt-.035)),K(Math.min(O,lt+.035)),b,B,.14,{shadow:!1})}if(u(s,o.frameBlack,w,A,U+3,U+3.07,.12,{shadow:!1}),u(s,o.frameBlack,w,A,B-.08,B,.12,{shadow:!1}),u(s,o.fascia,w,A,B,We,.3,{uv:2}),k){u(s,o.fascia,w,A,ts,ts+.22,.34);const tt=Math.round(O/.19);for(let lt=0;lt<tt;lt++){const ot=O*lt/tt;u(s,o.flaps,K(ot+.01),K(ot+O/tt+.02),.45,ts,.01,{shadow:!1})}f(w,A,ts,We,.4)}else u(s,o.frameBlack,w,A,U,U+.08,.12),f(w,A,0,We,.4);for(const[tt,lt]of V){for(const Mt of[tt,lt])u(s,o.frameBlack,K(Mt-.05),K(Mt+.05),U,U+2.45,.16);u(s,o.frameBlack,K(tt),K(lt),U+2.4,U+2.5,.16);const ot=Ls(w,A);for(const Mt of[-1,1]){const xt=K(lt-.16);p(s,o.steelS,.016,.9,xt[0]+ot[0]*.07*Mt,U+.75,xt[1]+ot[1]*.07*Mt,6)}}}function it(w,A,B,V,k,O){const W=(b,q,tt,lt,ot,Mt,xt,Rt=!1)=>{h(s,xt,b,q,ot,Mt,k+tt,k+lt,{solid:Rt,shadow:!1})};W(w,A,-.02,.02,B,V,o.glass,!0),W(w,A,-.06,.06,B,B+.06,o.frameBlack),W(w,A,-.06,.06,V-.06,V,o.frameBlack);const K=Math.max(1,Math.round((A-w)/1));for(let b=0;b<=K;b++){const q=w+(A-w)*b/K;W(q-.03,q+.03,-.06,.06,B,V,o.frameBlack)}}function R(w,A,B,V,k,O,W,K,b){const q=U+2.3;if(W==="x"?(h(w,A,B,V,U,q,k,O,{shadow:!1}),h(w,o.steelS,V-.2,V-.12,U+.95,U+1,k-.04,O+.04,{shadow:!1})):(h(w,A,k,O,U,q,B,V,{shadow:!1}),h(w,o.steelS,k-.04,O+.04,U+.95,U+1,V-.2,V-.12,{shadow:!1})),K&&b){const tt=(B+V)/2,lt=b==="s"||b==="e"?O+.01:k-.01;W==="x"?v(w,K,.3,.3,tt,q+.3,lt,b):v(w,K,.3,.3,lt,q+.3,tt,b)}}function L(w,A,B,V,k){const O=new Ft(A-w,Fo,V-B);O.translate((w+A)/2,U+Fo/2,(B+V)/2);const W=O.attributes.position,K=O.attributes.normal,b=O.attributes.uv;for(let q=0;q<W.count;q++){const tt=K.getX(q),lt=K.getY(q),ot=K.getZ(q),Mt=ot<-.5&&(k==="n"||k==="ns")||ot>.5&&(k==="s"||k==="ns")||tt>.5&&(k==="e"||k==="ew")||tt<-.5&&(k==="w"||k==="ew"),xt=tt>.5?-W.getZ(q):tt<-.5?W.getZ(q):ot>.5?W.getX(q):-W.getX(q);Mt&&Math.abs(lt)<.5?b.setXY(q,xt/1.6,(W.getY(q)-U)/Fo*.96):b.setXY(q,xt/1.6,.985)}a.add(o.locker,O,!0,!1),c(w,A,U,U+Fo,B,V)}function N(w,A,B,V){const k=A-w>=V-B;h(a,o.slats,w,A,U+.4,U+.45,B,V,{uv:.5,rotateUV:!k,shadow:!1});const O=k?[w+.08,A-.08]:[B+.08,V-.08];for(const W of O)k?(h(a,o.black,W-.025,W+.025,U,U+.4,B+.02,B+.06,{shadow:!1}),h(a,o.black,W-.025,W+.025,U,U+.4,V-.06,V-.02,{shadow:!1}),h(a,o.black,W-.025,W+.025,U+.02,U+.06,B+.02,V-.02,{shadow:!1})):(h(a,o.black,w+.02,w+.06,U,U+.4,W-.025,W+.025,{shadow:!1}),h(a,o.black,A-.06,A-.02,U,U+.4,W-.025,W+.025,{shadow:!1}),h(a,o.black,w+.02,A-.02,U+.02,U+.06,W-.025,W+.025,{shadow:!1}));c(w,A,U,U+.45,B,V)}function G(w,A,B,V=.2){h(a,o.concrete,w-V,w+V,U,B,A-V,A+V,{collide:!0,shadow:!1})}function J(w,A,B,V,k=1.3){const O=new de(.22,.22,A-w,14).rotateZ(Math.PI/2);O.translate((w+A)/2,we-.38,B),a.add(o.duct,O,!1,!1);for(const W of[-k,k])h(a,o.led,w,A,we-.03,we,B+W-.025,B+W+.025,{shadow:!1});for(const W of V){h(a,o.lockerSign,W-.6,W+.6,U+2.42,U+2.66,B-.6-.015,B-.6+.015,{shadow:!1});for(const K of[-.5,.5])p(a,o.black,.004,we-(U+2.66),W+K,U+2.66,B-.6,4)}}function at(w,A,B){const V=B<0?w:A,k=B<0?A:w,O=B;for(let K=0;K<=5;K++){const b=25.15+.9*K;h(a,o.partition,b-.025,b+.025,U,U+2.05,w,A,{shadow:!1})}h(a,o.partition,29.65,30.3,U,U+2.05,w,A,{shadow:!1}),c(25.15,30.3,U,U+2.05,w,A);const W=new de(.015,.015,4.5,8).rotateZ(Math.PI/2);W.translate(27.4,U+2.05,V-O*.04),a.add(o.steel,W,!1,!1);for(let K=0;K<5;K++){const b=25.6+.9*K,q=.5,tt=K%2?b+.43-q/2:b-.43+q/2,lt=new en(q,1.85,8,1),ot=lt.attributes.position;for(let Mt=0;Mt<ot.count;Mt++)ot.setZ(Mt,Math.sin(ot.getX(Mt)/q*Math.PI*8)*.025);lt.computeVertexNormals(),lt.translate(tt,U+1.08,V-O*.06),a.add(o.curtain,lt,!1,!1),h(a,o.steel,b-.12,b+.12,U+2.12,U+2.135,k+O*.18,k+O*.42,{shadow:!1}),h(a,o.steel,b-.012,b+.012,U+2.135,U+2.2,k+O*.02,k+O*.3,{shadow:!1}),h(a,o.steel,b-.04,b+.04,U+1.06,U+1.14,k+O*.02,k+O*.08,{shadow:!1}),h(a,o.black,b+.18,b+.28,U+1.35,U+1.53,k+O*.02,k+O*.1,{shadow:!1})}}function et(w,A,B){x(a,o.chair,.44,.05,.42,0,U+.45,0,w,A,B);const V=new Ft(.44,.34,.05);V.rotateX(-.22),x(a,o.chair,0,0,0,0,U+.7,-.2,w,A,B,void 0,V);for(const[k,O]of[[-.18,-.16],[.18,-.16],[-.18,.16],[.18,.16]])x(a,o.chair,.03,.45,.03,k,U+.225,O,w,A,B)}function ut(w,A){p(a,o.pot,.28,.5,w,U,A,14),p(a,o.trunk,.045,1.05,w,U+.5,A,6);for(let B=0;B<10;B++){const V=new en(.2,1.05,1,4),k=V.attributes.position;for(let O=0;O<k.count;O++)k.setZ(O,-Math.pow((k.getY(O)+.525)/1.05,2)*.35);V.translate(0,.525,0),V.rotateX(.75+B%3*.25),V.rotateY(B/10*Math.PI*2+l()*.3),V.translate(w,U+1.5,A),a.add(o.plant,V,!1,!1)}c(w-.3,w+.3,U,U+1.5,A-.3,A+.3)}function gt(w,A,B,V){const k=new en(B,1.9,28,6);k.rotateX(-Math.PI/2);const O=k.attributes.position,W=l()*6;for(let K=0;K<O.count;K++){const b=O.getX(K),q=O.getZ(K);O.setY(K,Math.sin(b*1.5+W)*.32-Math.pow(q/.95,2)*.28)}k.computeVertexNormals(),k.rotateY(V),k.translate(w,ie-.85,A),a.add(o.teal,k,!1,!1)}}function Ls(r,t){const e=Math.hypot(t[0]-r[0],t[1]-r[1]),n=[-(t[1]-r[1])/e,(t[0]-r[0])/e],i=(r[0]+t[0])/2,s=(r[1]+t[1])/2;return Yc(i+n[0]*.3,s+n[1]*.3,ld)?n:[-n[0],-n[1]]}function Yc(r,t,e){let n=!1;for(let i=0,s=e.length-1;i<e.length;s=i++){const[a,o]=e[i],[l,c]=e[s];o>t!=c>t&&r<(l-a)*(t-o)/(c-o)+a&&(n=!n)}return n}const L2=[[30.5,-26.15],je,bn,tr,hs,[31.6,me+.2],[30.5,me+.2]],D2=[[20.8,-15.75],qe,Wn,je,[30.32,-26.07],[30.32,-29.04],[24.78,-29.04],[24.78,-23.37],[20.8,-23.37]];function U2(r,t){return Yc(r,t,L2)}function N2(r,t){return Yc(r,t,D2)}function F2(r,t,e,n=.4){let i=1/0,s=-1/0;for(const[,c]of r)i=Math.min(i,c),s=Math.max(s,c);const a=[];let o=[];const l=Math.ceil((s-i)/n);for(let c=0;c<l;c++){const h=i+c*n,u=Math.min(i+(c+1)*n,s),f=(h+u)/2,d=[];for(let v=0;v<r.length;v++){const[p,g]=r[v],[_,x]=r[(v+1)%r.length];(g<=f&&x>f||x<=f&&g>f)&&d.push(p+(f-g)/(x-g)*(_-p))}d.sort((v,p)=>v-p);const m=[];for(let v=0;v+1<d.length;v+=2){const p=d[v],g=d[v+1],_=o.find(x=>Math.abs(x.minX-p)<.001&&Math.abs(x.maxX-g)<.001);if(_)_.maxZ=u,m.push(_);else{const x={minX:p,maxX:g,minY:t,maxY:e,minZ:h,maxZ:u};a.push(x),m.push(x)}}o=m}return a}function O2(r){const t=(i,s=.8,a={})=>new Ht({color:i,roughness:s,...a}),e=(i,s=1)=>new Ht({map:i,emissiveMap:i,emissive:16777215,emissiveIntensity:s,roughness:.4}),n=(i,s,a=.8,o={})=>new Ht({map:i,emissive:s,roughness:a,...o});return{plinth:r.material("tiles",8159367),clad:r.material("cladding"),roof:t(1711135,.9),snow:r.material("snow"),glass:r.clearGlass(),steelS:r.steel(),frameBlack:t(1513756,.5,{metalness:.3}),fascia:t(2764341,.85),flaps:new Ht({color:14477808,transparent:!0,opacity:.32,roughness:.2,side:ve,depthWrite:!1}),doorDark:t(2829875,.6),floor:n(Wc(),2760726,.3),brick:n(k2(),2499101,.9),ceilDark:t(1382171,.95),ceilWhite:(()=>{const i=G2();return new Ht({map:i,emissiveMap:i,emissive:16777215,emissiveIntensity:.62,roughness:.9})})(),wallLight:t(14276820,.85,{emissive:3815734}),locker:n(B2(),2234124,.6),oak:n(ua(),1970697,.72),slats:n(z2(),0,.7),concrete:t(14013389,.9,{emissive:1841686}),partition:t(15459540,.6,{emissive:2499098}),stoneTile:n(V2(),1709328,.55),curtain:n(H2(),2760982,.95,{side:ve}),runner:t(6119524,.95,{emissive:1052946}),steel:r.steel(),mirror:r.mirror(),black:t(1118999,.6),white:t(15658214,.55,{emissive:2367514}),led:t(16774888,.5,{emissive:16773336,emissiveIntensity:2.2}),glow:t(16769712,.5,{emissive:16760944,emissiveIntensity:2.4}),lantern:t(16774370,.8,{emissive:16769720,emissiveIntensity:.9}),tableWhite:t(16052974,.35,{emissive:2367514}),chair:t(7169115,.8,{emissive:920328}),teal:t(1933190,.85,{side:ve,emissive:401439}),fish:(()=>{const i=ty();return new Ht({map:i,emissiveMap:i,emissive:16762976,emissiveIntensity:.6,alphaTest:.4,side:ve,roughness:.5})})(),plant:t(4160058,.9,{side:ve,emissive:662024}),pot:t(2829617,.8),trunk:t(7033143,.9),duct:t(11120307,.45,{emissive:1381914}),painted:new Ht({vertexColors:!0,roughness:.7,emissive:1709586}),frosted:new Ht({color:14674158,transparent:!0,opacity:.6,roughness:.6,depthWrite:!1}),glassIn:r.clearGlass(),grille:t(3816770,.7),blue:t(7315416,.6,{emissive:792102}),grayPanel:t(9146518,.8,{emissive:1447706}),kitchenTile:n(W2(),2236444,.4),kidsFloor:n(X2(),1315852,.8),mural:e(Y2(),.55),photo:e(q2(),.65),hammam:e(j2(),.6),exitSign:e(ku("ВЫХОД","EXIT","↑"),.9),entrySign:e(ku("ВХОД","entrance","↓"),.9),lockerSign:e(Z2(),.9),wave:new Ht({map:$2(),emissive:872314,alphaTest:.4,side:ve,roughness:.5}),tv:e(K2(),1),fridge:e(J2(),.9),wcSign:e(Q2(),.7)}}function k2(){const[t,e]=te(512,512),n=rn(41);e.fillStyle="#cbc7bf",e.fillRect(0,0,512,512);const i=16,s=512/4,a=512/i;for(let o=0;o<i;o++){const l=o%2*(s/2);for(let c=-1;c<5;c++){const h=c*s+l,u=o*a,f=232+Math.floor(n()*16);e.fillStyle=`rgb(${f},${f-2},${f-7})`,e.fillRect(h+3,u+3,s-6,a-5);for(let d=0;d<5;d++)e.fillStyle=`rgba(110,100,90,${.03+n()*.05})`,e.fillRect(h+4+n()*(s-14),u+4+n()*(a-10),4+n()*16,2+n()*3)}}return ee(t,!0)}function B2(){const[e,n]=te(512,624),i=rn(23);n.fillStyle="#d4b17f",n.fillRect(0,0,512,624);for(let l=0;l<240;l++){const c=i()*512;n.strokeStyle=i()<.55?`rgba(150,105,55,${.07+i()*.12})`:`rgba(246,226,188,${.06+i()*.1})`,n.lineWidth=.6+i()*1.8,n.beginPath(),n.moveTo(c,0);for(let h=0;h<=624;h+=24)n.lineTo(c+Math.sin(h*.015+l)*3+(i()-.5)*2,h);n.stroke()}const s=Math.round(624*.04),a=512/4,o=(624-s)/2;n.font="bold 15px Arial";for(let l=0;l<4;l++)for(let c=0;c<2;c++){const h=l*a,u=s+c*o;n.strokeStyle="rgba(70,45,22,0.85)",n.lineWidth=3,n.strokeRect(h+1.5,u+1.5,a-3,o-3),n.fillStyle="#121316",n.fillRect(h+a-32,u+o*.4,17,32),n.fillStyle="#3b4a58",n.fillRect(h+a-29,u+o*.4+5,11,6),n.fillStyle="#3a2a18",n.fillText(String(100+l*2+c),h+10,u+24)}return ee(e,!0)}function z2(){const[r,t]=te(128,128);t.fillStyle="#1b1c1f",t.fillRect(0,0,128,128),t.fillStyle="#5a5d63";for(let e=0;e<128;e+=16)t.fillRect(e,0,3,128);return ee(r,!0)}function H2(){const[r,t]=te(256,256);for(let e=0;e<256;e++){const n=.84+.16*Math.sin(e/256*Math.PI*2*5);t.fillStyle=`rgb(${Math.round(206*n)},${Math.round(186*n)},${Math.round(156*n)})`,t.fillRect(e,0,1,256)}return t.fillStyle="rgba(90,70,45,0.25)",t.fillRect(0,236,256,20),ee(r,!0)}function V2(){const[t,e]=te(512,512),n=rn(77);e.fillStyle="#8e7f6f",e.fillRect(0,0,512,512);for(let i=0;i<2600;i++)e.fillStyle=n()<.5?`rgba(60,50,40,${.05+n()*.08})`:`rgba(200,185,165,${.05+n()*.08})`,e.fillRect(n()*512,n()*512,1+n()*3,1+n()*3);return e.fillStyle="#b8ab9b",e.fillRect(0,0,3,512),e.fillRect(512/2-1,0,3,512),e.fillRect(0,0,512,3),ee(t,!0)}function G2(){const[t,e]=te(512,512),n=rn(9);e.fillStyle="#ecebe7",e.fillRect(0,0,512,512),e.strokeStyle="#bdbab3",e.lineWidth=3;for(let i=0;i<9;i++){e.beginPath();let s=n()*512,a=n()*512;e.moveTo(s,a);for(let o=0;o<6;o++){const l=s+(n()-.5)*260,c=a+(n()-.5)*260;e.quadraticCurveTo(s+(n()-.5)*120,a+(n()-.5)*120,l,c),s=l,a=c}e.stroke()}for(let i=0;i<7;i++){const s=30+n()*452,a=30+n()*452;e.fillStyle="#d8d5cf",e.beginPath(),e.arc(s,a,11,0,Math.PI*2),e.fill(),e.fillStyle="#fffaf0",e.beginPath(),e.arc(s,a,6,0,Math.PI*2),e.fill()}return ee(t,!0)}function W2(){const[t,e]=te(512,512);e.fillStyle="#f1f1ee",e.fillRect(0,0,512,512),e.fillStyle="#c9c9c4";const n=512/12;for(let i=0;i<12;i++)e.fillRect(i*n,0,2,512),e.fillRect(0,i*n,512,2);return ee(t,!0)}function X2(){const[t,e]=te(256,256),n=["#7cc242","#f6d23a","#3da0de","#f08a3c"],i=256/4;for(let s=0;s<4;s++)for(let a=0;a<4;a++)e.fillStyle=n[(s+a*2)%4],e.fillRect(s*i,a*i,i,i),e.strokeStyle="rgba(0,0,0,0.15)",e.strokeRect(s*i+1,a*i+1,i-2,i-2);return ee(t,!0)}function Y2(){const[r,t]=te(512,448),e=t.createLinearGradient(0,0,0,448);e.addColorStop(0,"#9fd6f2"),e.addColorStop(.62,"#d9f1fb"),e.addColorStop(.62,"#2f9fd0"),e.addColorStop(1,"#1d6fa8"),t.fillStyle=e,t.fillRect(0,0,512,448),t.fillStyle="#ffb83a",t.beginPath(),t.arc(410,90,52,0,Math.PI*2),t.fill(),t.fillStyle="#5a6fb8",t.beginPath(),t.ellipse(210,330,120,52,0,0,Math.PI*2),t.fill(),t.beginPath(),t.moveTo(320,320),t.lineTo(390,270),t.lineTo(385,360),t.fill(),t.fillStyle="#ffffff",t.beginPath(),t.arc(150,315,9,0,Math.PI*2),t.fill();const n=rn(5);for(let i=0;i<14;i++)t.fillStyle=["#e24b4b","#f2c018","#39b36b","#a064d0","#ff8ab3"][i%5],t.beginPath(),t.arc(30+n()*452,30+n()*220,10+n()*22,0,Math.PI*2),t.fill();return ee(r)}function q2(){const[r,t]=te(1024,384);t.fillStyle="#6f9fd8",t.fillRect(0,0,1024,384);const e=rn(13);t.strokeStyle="rgba(255,255,255,0.35)",t.lineWidth=3;for(let n=0;n<40;n++)t.beginPath(),t.arc(e()*1024,e()*384,10+e()*26,0,Math.PI*2),t.stroke();return t.fillStyle="#16233a",t.font="bold 92px Arial",t.textAlign="center",t.fillText("ВАШИ ФОТО ЗДЕСЬ",512,160),t.font="bold 64px Arial",t.fillText("moodstore.ai",512,262),ee(r)}function j2(){const[r,t]=te(512,256);t.fillStyle="#8b9096",t.fillRect(0,0,512,256),t.strokeStyle="#16181b",t.lineWidth=8,t.beginPath(),t.moveTo(40,200);for(let e=0;e<4;e++)t.lineTo(40+(e+1)*34,200-e*30),t.lineTo(40+(e+1)*34,200-(e+1)*30);return t.stroke(),t.fillStyle="#16181b",t.font="bold 76px Arial",t.fillText("ХАММАМ",210,160),ee(r)}function ku(r,t,e){const[n,i]=te(512,232);return i.fillStyle="#20242a",i.fillRect(0,0,512,232),i.fillStyle="#f2f2f2",i.font="bold 20px Arial",i.textAlign="center",i.fillText("ОСТОРОЖНО: СКОЛЬЗКИЕ СТУПЕНИ",256,34),i.fillText("ДЕРЖИТЕСЬ ЗА ПОРУЧНИ",256,60),i.fillStyle="#ffffff",i.font="bold 74px Arial",i.fillText(`${e} ${r}`,256,150),i.font="36px Arial",i.fillText(t,256,200),ee(n)}function Z2(){const[r,t]=te(512,104);return t.fillStyle="#16181b",t.fillRect(0,0,512,104),t.fillStyle="#f4f4f4",t.font="bold 34px Arial",t.textAlign="center",t.fillText("нумерация шкафов",256,64),t.font="bold 26px Arial",t.fillText("← 121",52,64),t.fillText("176 →",460,64),ee(r)}function $2(){const[r,t]=te(1024,64);t.clearRect(0,0,1024,64),t.strokeStyle="#1f8fd0",t.lineWidth=9,t.beginPath();for(let e=0;e<=1024;e+=4){const n=32+Math.sin(e/1024*Math.PI*2*9)*14;e===0?t.moveTo(e,n):t.lineTo(e,n)}return t.stroke(),ee(r)}function K2(){const[r,t]=te(512,296);t.fillStyle="#14161a",t.fillRect(0,0,512,296);const e=rn(31);for(let n=0;n<3;n++){const i=90+n*165,s=t.createRadialGradient(i,120,8,i,120,70);s.addColorStop(0,["#ffcf6b","#ff8b4a","#9fe07a"][n]),s.addColorStop(1,"#3a2316"),t.fillStyle=s,t.beginPath(),t.ellipse(i,120,66,50,0,0,Math.PI*2),t.fill()}t.fillStyle="#ffffff",t.font="bold 34px Arial",t.fillText("МЕНЮ",22,44);for(let n=0;n<3;n++)t.fillStyle="rgba(235,235,235,0.85)",t.fillRect(40+n*165,200,90+e()*30,12),t.fillStyle="rgba(255,200,110,0.9)",t.fillRect(40+n*165,226,50,12);return ee(r)}function J2(){const[r,t]=te(256,384);t.fillStyle="#d7ecf5",t.fillRect(0,0,256,384);const e=rn(19);for(let n=0;n<5;n++){const i=20+n*72;t.fillStyle="#9aa7ad",t.fillRect(10,i+60,236,4);for(let s=0;s<9;s++)t.fillStyle=["#e24b4b","#f2c018","#39b36b","#2f8fd8","#f08a3c","#ffffff"][Math.floor(e()*6)],t.fillRect(16+s*26,i+12+e()*10,16,48)}return t.strokeStyle="#2a2d31",t.lineWidth=12,t.strokeRect(0,0,256,384),ee(r)}function Q2(){const[r,t]=te(128,128);return t.fillStyle="#f4f4f2",t.fillRect(0,0,128,128),t.fillStyle="#1b1d21",t.font="bold 54px Arial",t.textAlign="center",t.fillText("WC",64,84),ee(r)}function ty(){const[r,t]=te(512,256);t.clearRect(0,0,512,256),t.strokeStyle="#e9bb5c",t.lineWidth=5,t.beginPath(),t.ellipse(220,128,170,70,0,0,Math.PI*2),t.stroke(),t.beginPath(),t.moveTo(385,128),t.lineTo(492,60),t.lineTo(470,128),t.lineTo(492,196),t.closePath(),t.stroke(),t.lineWidth=2.5;for(let e=-5;e<=5;e++)t.beginPath(),t.moveTo(220+e*30,128-Math.sqrt(Math.max(0,1-(e*30/170)**2))*70),t.lineTo(220+e*30+26,128+Math.sqrt(Math.max(0,1-((e*30+26)/170)**2))*70),t.stroke();return t.beginPath(),t.moveTo(60,128),t.lineTo(385,128),t.stroke(),ee(r)}class Bu{constructor(t){this.painted=t,this.S=new Qs,this.IN=new Qs,this.colliders=[]}addCol(t,e,n,i,s,a){this.colliders.push({minX:Math.min(t,e),maxX:Math.max(t,e),minY:n,maxY:i,minZ:Math.min(s,a),maxZ:Math.max(s,a)})}box(t,e,n,i,s,a,o,l,c={}){const h=Math.min(n,i),u=Math.max(n,i),f=Math.min(o,l),d=Math.max(o,l),m=new Ft(u-h,a-s,d-f);m.translate((h+u)/2,(s+a)/2,(f+d)/2),c.uv&&nn(m,new T,c.uv,c.rotateUV),t.add(e,m,c.solid??!!c.collide,c.shadow??!0),c.collide&&this.addCol(h,u,s,a,f,d)}seg(t,e,n,i,s,a,o,l={}){const c=i[0]-n[0],h=i[1]-n[1],u=Math.hypot(c,h);if(u<1e-4)return;const f=new Ft(u,a-s,o);f.rotateY(-Math.atan2(h,c)),f.translate((n[0]+i[0])/2,(s+a)/2,(n[1]+i[1])/2),l.uv&&nn(f,new T,l.uv,l.rotateUV),t.add(e,f,l.solid??!!l.collide,l.shadow??!0),l.collide&&this.segCollide(n,i,s,a,o)}segCollide(t,e,n,i,s){const a=e[0]-t[0],o=e[1]-t[1],c=Math.abs(a)<.001||Math.abs(o)<.001?1:Math.max(1,Math.ceil(Math.hypot(a,o)/.5));for(let h=0;h<c;h++){const u=t[0]+a*h/c,f=t[1]+o*h/c,d=t[0]+a*(h+1)/c,m=t[1]+o*(h+1)/c;this.addCol(Math.min(u,d)-s/2,Math.max(u,d)+s/2,n,i,Math.min(f,m)-s/2,Math.max(f,m)+s/2)}}polyCollide(t,e,n,i=.25){for(const s of ud(t,e,n,i))this.colliders.push(s)}prism(t,e,n,i,s,a={}){const o=new Jn(n.map(([c,h])=>new mt(c,-h))),l=new ir(o,{depth:s-i,bevelEnabled:!1});l.rotateX(-Math.PI/2),l.translate(0,i,0),a.uv&&nn(l,new T,a.uv,a.rotateUV),t.add(e,l,a.solid??!1,a.shadow??!0)}flat(t,e,n,i,s,a,o=!1){const l=new Jn(n.map(([h,u])=>new mt(h,s?-u:u))),c=new Zr(l);c.rotateX(s?-Math.PI/2:Math.PI/2),c.translate(0,i,0),a&&nn(c,new T,a,o),t.add(e,c,!0,!1)}plane(t,e,n,i,s,a,o,l){const c=new en(n,i);c.rotateY(typeof l=="number"?l:{s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2}[l]),c.translate(s,a,o),t.add(e,c,!1,!1)}cyl(t,e,n,i,s,a,o,l=10){const c=new de(n,n,i,l);c.translate(s,a+i/2,o),t.add(e,c,!1,!0)}beam(t,e,n,i,s,a){const o=new T().subVectors(i,n),l=o.length();if(l<1e-4)return;const c=new Ft(s,l,a);c.applyQuaternion(new be().setFromUnitVectors(new T(0,1,0),o.normalize())),c.translate((n.x+i.x)/2,(n.y+i.y)/2,(n.z+i.z)/2),t.add(e,c,!1,!0)}paint(t,e){const n=new Tt(e),i=t.attributes.position.count,s=new Float32Array(i*3);for(let a=0;a<i;a++)s.set([n.r,n.g,n.b],a*3);return t.setAttribute("color",new sn(s,3)),t}pbox(t,e,n,i,s,a,o){const l=new Ft(Math.abs(n-e),s-i,Math.abs(o-a));l.translate((e+n)/2,(i+s)/2,(a+o)/2),this.IN.add(this.painted,this.paint(l,t),!1,!1)}pgeo(t,e){this.IN.add(this.painted,this.paint(t,e),!1,!1)}part(t,e,n,i,s,a,o,l,c,h,u,f,d){const m=d??new Ft(n,i,s);m.translate(a,o,l),m.rotateY(u),m.translate(c,0,h),f!==void 0&&this.paint(m,f),t.add(e,m,!1,!1)}obox(t,e,n,i,s,a,o,l,c,h={}){const u=new Ft(s,l-o,a);u.rotateY(-c),u.translate(n,(o+l)/2,i),h.uv&&nn(u,new T,h.uv,h.rotateUV),t.add(e,u,h.solid??!!h.collide,h.shadow??!0),h.collide&&this.polyCollide(hd(n,i,s,a,c),o,l)}flush(t,e,n){this.S.flush(t,null,n,!0),this.IN.flush(e,Jr,n,!1)}}function hd(r,t,e,n,i){const s=Math.cos(i),a=Math.sin(i),o=e/2,l=n/2;return[[r-s*o+a*l,t-a*o-s*l],[r+s*o+a*l,t+a*o-s*l],[r+s*o-a*l,t+a*o+s*l],[r-s*o-a*l,t-a*o+s*l]]}function ey(r,t,e){let n=!1;for(let i=0,s=e.length-1;i<e.length;s=i++){const[a,o]=e[i],[l,c]=e[s];o>t!=c>t&&r<(l-a)*(t-o)/(c-o)+a&&(n=!n)}return n}function gr(r,t,e){const n=Math.hypot(t[0]-r[0],t[1]-r[1]),i=[-(t[1]-r[1])/n,(t[0]-r[0])/n],s=(r[0]+t[0])/2,a=(r[1]+t[1])/2;return ey(s+i[0]*.3,a+i[1]*.3,e)?i:[-i[0],-i[1]]}function ud(r,t,e,n=.4){let i=1/0,s=-1/0;for(const[,c]of r)i=Math.min(i,c),s=Math.max(s,c);const a=[];let o=[];const l=Math.max(1,Math.ceil((s-i)/n));for(let c=0;c<l;c++){const h=i+c*n,u=Math.min(i+(c+1)*n,s),f=(h+u)/2,d=[];for(let v=0;v<r.length;v++){const[p,g]=r[v],[_,x]=r[(v+1)%r.length];(g<=f&&x>f||x<=f&&g>f)&&d.push(p+(f-g)/(x-g)*(_-p))}d.sort((v,p)=>v-p);const m=[];for(let v=0;v+1<d.length;v+=2){const p=d[v],g=d[v+1],_=o.find(x=>Math.abs(x.minX-p)<.001&&Math.abs(x.maxX-g)<.001);if(_)_.maxZ=u,m.push(_);else{const x={minX:p,maxX:g,minY:t,maxY:e,minZ:h,maxZ:u};a.push(x),m.push(x)}}o=m}return a}const ti=(r,t)=>[r/21-17.305,t/21-6.595],Hr=.9239,Vr=.3827,le=(r,t)=>[24.6+Hr*r+Vr*t,3.5-Vr*r+Hr*t],Yi=(r,t)=>le((r-192)/21.5,(t-228)/21.5),zu=Math.atan2(-Vr,Hr),Di=ti(158,22),ui=ti(540,190),Vs=ti(590,212),Fi=ti(880,212),Gr=Yi(735,230),Ie=Yi(817,256),Oe=Yi(922,42),Xe=Yi(1116,145),mn=Yi(990,346),Wr=Yi(875,588),Xr=Yi(745,528),Yr=Yi(110,522),Oi=ti(905,418),Ui=ti(427,482),qr=ti(447,403),jr=ti(22,358),Oo=[Di,ui,Vs,Fi,Gr,Ie,Oe,Xe,mn,Wr,Xr,Yr,Oi,Ui,qr,jr],Hu=[Di,ui,Vs,Fi,Oi,Ui,qr,jr],ny=[Fi,Gr,Ie,Oe,Xe,mn,Wr,Xr,Yr,Oi],iy=[Fi,Gr,Ie,mn,Wr,Xr,Yr,Oi],Pt=.03,Kt=6,Pe=5.6,es=8.2,ko=4.6,sy=3.6,ns=2.7,li=ti(120,125),Ii=ti(460,297),ry=[[-11.77,-.64],Ii,qr,jr];function oy(r){const t=new Ae,e=new Ae,n=[],i=ay(r),s=new Bu(i.painted),a=new Bu(i.painted);let o=s,l=o.S,c=o.IN;const h=R=>{o=R,l=R.S,c=R.IN},u=rn(808),f=[],d=[],m=(R,L,N)=>new T(R,L,N),v=(R,L,N)=>[R[0]+(L[0]-R[0])*N,R[1]+(L[1]-R[1])*N];for(const[R,L,N]of[[s,Hu,Hu],[a,ny,iy]])h(R),o.flat(c,i.floor,L,Pt,!0,1.2),o.prism(l,i.roof,N,Kt,Kt+.4),o.prism(l,i.snow,N,Kt+.4,Kt+.52,{uv:2,shadow:!1}),o.flat(c,i.deck,N,Kt-.05,!1,2.4);h(a);{const[R,L]=le(12,9);o.box(l,i.roof,R-.35,R+.35,Kt,Kt+2.4,L-.35,L+.35),o.box(l,i.snow,R-.4,R+.4,Kt+2.4,Kt+2.5,L-.4,L+.4,{shadow:!1})}h(s),_(Di,ui,5.4),x(ui,Vs,[]),_(Vs,Fi,5.4,[[3.2,5.6,!0]]),x(Oi,Ui,[[10.8,11.6],[12.8,13.6],[14.8,15.6]],[],1.6,2.2),x(Ui,qr,[]),_(qr,jr,ko),_(jr,Di,ko),h(a),x(Fi,Gr,[[2,6],[8,12],[15,19]]),x(Gr,Ie,[]),_(Ie,Oe,Pe),_(Oe,Xe,Pe,[[3.9,6.3,!0]]),_(Xe,mn,Pe),x(mn,Wr,[],[[6,8.4]]),x(Wr,Xr,[[1.5,3.5],[4.2,6.2]]),x(Xr,Yr,[]),x(Yr,Oi,[]),M(),h(s),o.box(c,i.darkPanel,-9,-7.4,Pt,3,-3.6,-1.6,{collide:!0,uv:1.2,shadow:!1}),o.box(c,i.darkPanel,-9,-7.4,3,Kt,-3.6,-1.6,{uv:1.2,shadow:!1});for(const R of[-3.3,-2.3])H(c,-7.4,R,R+.8,"e",i.white,i.wcSign);f.push({spec:{x:-6.2,z:7,w:13,d:5.2,depth:1.3,radius:.6,rot:.2793},rimW:.35,rimH:.18}),o.flat(l,i.turq,ry,ko,!1,3),o.seg(l,i.darkPanel,li,Ii,ko,Kt,.16,{uv:1.2,shadow:!1});{const R=Math.hypot(Ii[0]-li[0],Ii[1]-li[1]),L=[(Ii[0]-li[0])/R,(Ii[1]-li[1])/R],N=gr(li,Ii,[Di,ui,Ii,li]),G=(J,at=0)=>[li[0]+L[0]*J+N[0]*at,li[1]+L[1]*J+N[1]*at];for(const[J,at]of[[1.5,6],[8,12.5]]){for(let ut=J;ut<at;ut+=.17)o.seg(c,i.slat,G(ut-.03),G(ut+.03),Pt,2.6,.12,{shadow:!1});o.seg(c,i.slat,G(J),G(at),2.6,2.7,.16,{shadow:!1});const et=G((J+at)/2,.09);o.plane(c,i.blossom,at-J-.3,1.9,et[0],1.45,et[1],Math.atan2(N[0],N[1])),o.segCollide(G(J),G(at),Pt,2.7,.2)}for(const J of[.2,.45,.7]){const[at,et]=G(R*J,.55);o.box(c,i.column,at-.25,at+.25,Pt,Kt,et-.25,et+.25,{collide:!0,shadow:!1})}for(const J of[.15,.4,.62]){const at=v(Di,ui,J),et=gr(Di,ui,Oo);Z(at[0]+et[0]*.8,at[1]+et[1]*.8,.9)}}{const L=Math.cos(.2793),N=Math.sin(.2793),G=(O,W)=>[-6.2+O*L-W*N,7+O*N+W*L],[J,at]=G(7.6,0);o.obox(c,i.barFront,J,at,.7,3.8,Pt,1.1,.2793,{collide:!0,uv:1.2,shadow:!1}),o.obox(c,i.black,J,at,.85,3.95,1.1,1.16,.2793,{shadow:!1});const[et,ut]=G(8.7,0);o.obox(c,i.darkPanel,et,ut,.35,3.4,Pt,2.6,.2793,{collide:!0,shadow:!1});const[gt,w]=G(8.51,0);o.plane(c,i.bottles,3.2,1.3,gt,1.75,w,Math.atan2(-L,-N));const[A,B]=G(5.4,3.6);o.pgeo(new hn(.42,12,8).scale(1.2,.6,.8).translate(A,Pt+.26,B),16053490),o.pgeo(new de(.07,.09,.75,8).translate(A+.38,Pt+.6,B),16053490),o.pgeo(new Vi(.06,.16,8).rotateZ(-Math.PI/2).translate(A+.48,Pt+.95,B),15100460);const[V,k]=G(3,3.9);o.box(c,i.steel,V-.45,V+.45,1.7,1.75,k-.04,k+.04,{shadow:!1});for(const O of[-.42,.42])o.cyl(c,i.steel,.02,1.75,V+O,Pt,k,6);for(let O=0;O<6;O++)o.pbox([15100460,3116890,2776496][O%3],V-.38+O*.13,V-.28+O*.13,.75,1.62,k-.12,k+.12);o.addCol(V-.5,V+.5,Pt,1.75,k-.2,k+.2)}o.box(c,i.darkPanel,5.1,8.7,Pt,Kt,8,13.2,{collide:!0,uv:1.2,shadow:!1}),H(c,8,6.2,7.2,"n",i.doorDark);{const R=L=>Ui[1]+(L-Ui[0])*(Oi[1]-Ui[1])/(Oi[0]-Ui[0])-.25;for(const[L,N]of[[8.7,11.4],[13.6,16.2]])o.box(c,i.darkPanel,L,N,Pt,Kt,8.85,9.05,{collide:!0,uv:1.2,shadow:!1});o.box(c,i.darkPanel,11.4,13.6,2.6,Kt,8.85,9.05,{uv:1.2,shadow:!1}),o.flat(c,i.planks,[[8.7,9.05],[16.2,9.05],[16.2,R(16.2)],[8.7,R(8.7)]],sy,!1,2.4),o.box(c,i.barFront,9.6,10.3,Pt,1.1,9.8,13.2,{collide:!0,uv:1.2,shadow:!1}),o.box(c,i.black,9.5,10.4,1.1,1.16,9.7,13.3,{shadow:!1}),o.box(c,i.wood,8.7,9,Pt,1,9.2,13.1,{shadow:!1}),o.plane(c,i.bottles,3.8,1.5,8.72,1.95,11.1,"e"),o.plane(c,i.blossom,4,.7,8.73,3.2,11.1,"e"),o.pgeo(new Vi(.22,.6,8).translate(9.95,1.46,12.95),3108410);for(const L of[10.3,11.4,12.5])o.cyl(c,i.wood,.17,.05,10.75,Pt+.72,L,12),o.cyl(c,i.black,.025,.72,10.75,Pt,L,6);for(const[L,N]of[[12.6,11.2],[14.8,11.2],[12.8,13.1]]){o.cyl(c,i.wood,.42,.04,L,Pt+.72,N,20),o.cyl(c,i.black,.04,.72,L,Pt,N,6),o.addCol(L-.42,L+.42,Pt,.76,N-.42,N+.42);for(const G of[.6,2.7,4.6]){const J=L+Math.cos(G)*.72,at=N+Math.sin(G)*.72;it(J,at,Math.atan2(L-J,N-at))}}o.box(c,i.sofa,11.2,15.6,Pt,.45,R(15.6)-.6,R(15.6)-.05,{collide:!0,shadow:!1}),o.box(c,i.sofa,11.2,15.6,.45,.9,R(15.6)-.2,R(15.6)-.05,{shadow:!1})}C(16.2,20,7.6,13.2),C(20.3,25.4,7.6,13.2),o.box(c,i.veneer,25.4,25.85,Pt,Kt,7.6,13.3,{collide:!0,uv:2.4,shadow:!1});for(const R of[13.75,16.65])o.cyl(c,i.steel,.22,2.4,R,Pt,4,14);y([15.2,3.7],[15.2,7.3],1.4),y([12,5.6],[25.6,5.6],1.4),D(v(Vs,Fi,.05),v(Vs,Fi,.95),1.8),D(v(Di,ui,.1),ui,2.5),Z(11.8,4.6,1.3);for(let R=0;R<4;R++)Y(12.5+R*3.6,5.6+R%2*.5,4.6+R%3*.25);for(let R=0;R<3;R++)Y(-6+R*4.8,-.5+R*1.9,4.7);h(a),F(i.darkPanel,7.4,17.6,.15,1.7,3);{const R=[le(-1.48,5.3),le(-.9,5.3),le(-.9,13.6),le(-3.79,13.6)];o.prism(c,i.darkPanel,R,Pt,Kt,{uv:1.2,shadow:!1}),o.polyCollide(R,Pt,Kt),F(i.darkPanel,22.85,24.3,10.6,13.5,Kt)}[[-.9,3],[3.4,7.6],[7.9,13.5],[13.7,18.8],[19.1,22.8]].forEach(([R,L],N)=>I(R,L,5.3,13.4,N===2));{const[R,L]=le(16.25,5.17);o.plane(c,i.neon,1.6,.75,R,3.3,L,Math.atan2(-Vr,-Hr));const[N,G]=le(9.2,5.17);o.plane(c,i.signs,.9,.42,N,2.55,G,Math.atan2(-Vr,-Hr))}y(le(.5,2.6),le(25,2.6),1.5),D(le(.5,2.6),le(24.5,2.6),1.6);for(let R=0;R<7;R++){const[L,N]=le(1.5+R*3.4,2.4+R%2*.7);Y(L,N,4.5+R%3*.3)}for(let R=0;R<7;R++){const[L,N]=le(1+R*3.5,3.9);o.obox(c,i.led,L,N,1.8,.05,5.2,5.24,zu,{shadow:!1})}{const R=Math.hypot(mn[0]-Ie[0],mn[1]-Ie[1]),L=[(mn[0]-Ie[0])/R,(mn[1]-Ie[1])/R],N=[-L[1],L[0]],G=Math.atan2(L[1],L[0]),J=(V,k=0)=>[Ie[0]+L[0]*V+N[0]*k,Ie[1]+L[1]*V+N[1]*k];o.seg(c,i.veneer,J(2.2),J(R),Pt,Pe,.2,{collide:!0,uv:2.4,shadow:!1}),o.seg(c,i.veneer,J(0),J(2.2),2.5,Pe,.2,{uv:2.4,shadow:!1}),o.seg(c,i.glassIn,J(2.2),J(2.2,.85),Pt+.05,2.45,.03,{shadow:!1});const at=10,et=.5,ut=.28;for(let V=0;V<at;V++){const k=2.4+V*et,O=ut*(V+1),[W,K]=J(k+et/2,1.45);o.obox(c,i.granite,W,K,et,2.4,Pt,O,G,{collide:!0,shadow:!1});const[b,q]=J(k+.04,1.45);o.part(c,i.painted,.06,.01,2.3,0,O+.005,0,b,q,-G,15251747)}const gt=2.4+at*et,w=ut*at,[A,B]=J((gt+R-.4)/2,1.45);o.obox(c,i.granite,A,B,R-.4-gt,2.4,Pt,w,G,{collide:!0,shadow:!1}),o.beam(c,i.steel,m(...g(J(2.4,2.6),Pt+.95)),m(...g(J(gt,2.6),w+.95)),.05,.05),o.seg(c,i.glassIn,J(gt,2.65),J(R-.4,2.65),w,w+1,.03,{shadow:!1}),o.seg(c,i.steel,J(gt,2.65),J(R-.4,2.65),w+1,w+1.05,.06,{shadow:!1}),o.segCollide(J(gt,2.65),J(R-.4,2.65),w,w+1.05,.1),S(J(R-1.4,.12),J(R-.5,.12),w)}f.push({spec:{x:56.4,z:2.7,w:4.8,d:4.4,depth:1.4,radius:.3,rot:-.986},rimW:.35,rimH:.18}),o.box(c,i.darkPanel,51.6,52.6,Pt,2.3,-1.2,-.2,{collide:!0,uv:1.2,shadow:!1}),o.plane(c,i.showerSign,.5,.5,52.61,1.9,-.7,"e"),y([49.6,-1.8],[53.4,5.2],1.2),Z(50.6,3.6,1.2);for(let R=0;R<4;R++)o.box(c,i.led,50.5+R*2.6,52+R*2.6,Kt-.3,Kt-.26,1-.03,1+.03,{shadow:!1});{const R=Vu([mn[0]-Ie[0],mn[1]-Ie[1]]),L=Vu([Oe[0]-Ie[0],Oe[1]-Ie[1]]),N=(k,O)=>[Ie[0]+R[0]*k+L[0]*O,Ie[1]+R[1]*k+L[1]*O],G=Math.atan2(R[1],R[0]),[J,at]=N(7.3,5.75);f.push({spec:{x:J,z:at,w:2.6,d:8.5,depth:1.1,radius:.25,rot:G},rimW:.3,rimH:.2});for(const k of[3.2,8.3]){const[O,W]=N(7.3,k);d.push({x:O,z:W,r:1.5})}for(const k of[3.4,6.6]){const[O,W]=N(2.2,k);f.push({spec:{x:O,z:W,w:2.2,d:2.6,depth:1.4,radius:.15,rot:G},rimW:.45,rimH:.5})}y(N(4.6,.8),N(4.6,10.4),1.3);for(const[k,O]of[[.45,4.8],[9.2,4.8]]){const[W,K]=N(k,O);o.obox(c,i.column,W,K,.6,.6,Pt,Pe,G,{collide:!0,shadow:!1})}const[et,ut]=N(.78,4.8);o.plane(c,i.signs,.45,.9,et,1.7,ut,Math.atan2(R[0],R[1]));for(const k of[.1,.35,.6,.85]){const O=v(Ie,Oe,k),W=v(mn,Xe,k),K=v(O,W,.5),b=m(O[0],Pe,O[1]),q=m(W[0],Pe,W[1]),tt=m(K[0],es-.15,K[1]);o.beam(c,i.truss,b,tt,.12,.18),o.beam(c,i.truss,tt,q,.12,.18),o.beam(c,i.truss,b,q,.08,.12),o.beam(c,i.truss,m(K[0],Pe,K[1]),tt,.07,.07);for(const Mt of[.25,.75]){const xt=v(O,W,Mt);o.beam(c,i.truss,m(xt[0],Pe,xt[1]),tt,.05,.05)}const[lt,ot]=v(O,W,.3);o.obox(c,i.glowWarm,lt,ot,2.2,.05,Pe-.5,Pe-.46,G,{shadow:!1})}for(const k of[2.6,8]){const O=N(k,.4),W=N(k,10.6),K=new de(.3,.3,1,16);K.scale(1,Math.hypot(W[0]-O[0],W[1]-O[1]),1),K.rotateX(Math.PI/2),K.rotateY(Math.atan2(W[0]-O[0],W[1]-O[1])),K.translate((O[0]+W[0])/2,Pe+.6,(O[1]+W[1])/2),c.add(i.duct,K,!1,!1)}const[gt,w]=v(Oe,Xe,3.8/Math.hypot(Xe[0]-Oe[0],Xe[1]-Oe[1])),[A,B]=v(Oe,Xe,6.4/Math.hypot(Xe[0]-Oe[0],Xe[1]-Oe[1])),V=gr(Oe,Xe,Oo);for(const[k,O]of[[gt,w],[A,B]])o.box(c,i.wood,k+V[0]*.3-.12,k+V[0]*.3+.12,Pt,2.6,O+V[1]*.3-.12,O+V[1]*.3+.12,{shadow:!1});o.seg(c,i.wood,[gt+V[0]*.3,w+V[1]*.3],[A+V[0]*.3,B+V[1]*.3],2.6,3,.3,{shadow:!1})}{const[R,L]=[40,-5];o.box(l,i.wood,R-.9,R+.9,0,.85,L-1.3,L+1.3,{collide:!0,uv:1.2}),o.box(l,i.coldWater,R-.75,R+.75,.6,.7,L-1.15,L+1.15,{shadow:!1});for(const[N,G,J,at]of[[R-.95,R+.95,L-1.4,L-1.33],[R-.95,R+.95,L+1.33,L+1.4],[R-.98,R-.92,L-1.4,L+1.4]])o.box(l,i.wood,N,G,.85,1.75,J,at,{uv:1.2});for(const[N,G]of[[29.5,-3.6],[33.5,-5.2]]){const J=new sr(.8,.13,10,28);J.translate(N,.95,G),l.add(i.white,J,!0,!0),o.box(l,i.white,N-.35,N+.35,0,.12,G-.2,G+.2),o.addCol(N-.9,N+.9,0,1.8,G-.15,G+.15)}for(const[N,G]of[[43,-9.4],[45.6,-10.4]]){for(const[J,at]of[[-.9,-1.1],[.9,-1.1],[-.9,1.1],[.9,1.1]])o.box(l,i.frameBlack,N+J-.05,N+J+.05,0,2.5,G+at-.05,G+at+.05,{collide:!0});o.box(l,i.frameBlack,N-1,N+1,2.5,2.62,G-1.2,G+1.2),o.box(l,i.snow,N-1,N+1,2.62,2.72,G-1.2,G+1.2,{shadow:!1})}o.box(l,i.turf,14.5,15.9,0,.035,-5.4,3.3,{shadow:!1})}for(const R of[s,a]){const L=new Ae,N=new Ae;R.flush(L,N,n),t.add(L),e.add(N)}return{shell:t,inside:e,colliders:[...s.colliders,...a.colliders],raycastTargets:n,pools:f,foam:d};function g(R,L){return[R[0],L,R[1]]}function _(R,L,N,G=[]){const J=Math.hypot(L[0]-R[0],L[1]-R[1]),at=[(L[0]-R[0])/J,(L[1]-R[1])/J],et=A=>[R[0]+at[0]*A,R[1]+at[1]*A],ut=G.filter(A=>A[2]).map(A=>[A[0],A[1]]).sort((A,B)=>A[0]-B[0]);let gt=0;for(const[A,B]of[...ut,[J,J]])A>gt+.02&&(o.seg(l,i.glass,et(gt),et(A),Pt,N,.04,{solid:!0,shadow:!1}),o.seg(l,i.frameBlack,et(gt),et(A),Pt,Pt+.08,.12,{shadow:!1}),o.segCollide(et(gt),et(A),0,Kt,.4)),gt=B;for(const[A,B]of ut){o.seg(l,i.glass,et(A),et(B),2.6,N,.04,{solid:!0,shadow:!1}),o.seg(l,i.frameBlack,et(A),et(B),2.5,2.6,.16,{shadow:!1}),o.segCollide(et(A),et(B),2.5,Kt,.4);const V=gr(R,L,Oo);for(const[k,O]of[[A,1],[B,-1]]){const W=et(k+O*.04),K=Math.min(1.1,(B-A)/2),b=[W[0]+V[0]*K,W[1]+V[1]*K];o.seg(l,i.glass,W,b,Pt+.05,2.45,.03,{shadow:!1}),o.seg(l,i.frameBlack,W,b,2.42,2.48,.05,{shadow:!1})}}const w=Math.max(1,Math.round(J/1.6));for(let A=0;A<=w;A++){const B=J*A/w;ut.some(([V,k])=>B>V+.05&&B<k-.05)||o.seg(l,i.frameBlack,et(Math.max(0,B-.04)),et(Math.min(J,B+.04)),Pt,N,.14,{shadow:!1})}o.seg(l,i.frameBlack,R,L,3,3.07,.12,{shadow:!1}),o.seg(l,i.frameBlack,R,L,N-.08,N,.12,{shadow:!1}),o.seg(l,i.clad,R,L,N,Kt,.3,{uv:r.scale("cladding"),rotateUV:!0});for(const[A,B,V]of G)if(!V){for(const k of[A,B])o.seg(l,i.frameBlack,et(k-.05),et(k+.05),Pt,2.5,.16,{shadow:!1});o.seg(l,i.frameBlack,et(A),et(B),2.4,2.5,.16,{shadow:!1})}}function x(R,L,N,G=[],J=3.6,at=5){const et=Math.hypot(L[0]-R[0],L[1]-R[1]),ut=[(L[0]-R[0])/et,(L[1]-R[1])/et],gt=gr(R,L,Oo),w=(O,W=.125)=>[R[0]+ut[0]*O+gt[0]*W,R[1]+ut[1]*O+gt[1]*W],A=[...N.map(([O,W])=>[O,W,J,at]),...G.map(([O,W])=>[O,W,0,2.6])].sort((O,W)=>O[0]-W[0]),B={uv:r.scale("cladding"),rotateUV:!0};let V=0;for(const[O,W,K,b]of[...A,[et,et,0,Kt]])O>V+.01&&o.seg(l,i.clad,w(V),w(O),0,Kt,.25,B),W>O&&(K>0&&o.seg(l,i.clad,w(O),w(W),0,K,.25,B),o.seg(l,i.clad,w(O),w(W),b,Kt,.25,B),K>0&&o.seg(l,i.glass,w(O,.05),w(W,.05),K,b,.04,{solid:!0,shadow:!1})),V=Math.max(V,W);let k=0;for(const[O,W]of[...G.sort((K,b)=>K[0]-b[0]),[et,et]])O>k+.01&&o.segCollide(w(k),w(O),0,Kt,.3),k=W;for(const[O,W]of G){o.segCollide(w(O),w(W),2.6,Kt,.3);const K=[-gt[0],-gt[1]],b=w(O+.05,0);o.seg(l,i.doorDark,b,[b[0]+K[0]*(W-O-.1),b[1]+K[1]*(W-O-.1)],.02,2.5,.05)}}function M(){const R=v(Oe,Xe,.5),L=v(Ie,mn,.5),N=.35,G=(ut,gt,w)=>[ut[0]+(ut[0]-gt[0])*w,ut[1]+(ut[1]-gt[1])*w],J=(ut,gt,w=l,A=!0)=>{const B=new ge,V=[gt[0],gt[1],gt[2],gt[0],gt[2],gt[3]].flatMap(k=>[k.x,k.y,k.z]);B.setAttribute("position",new Bt(V,3)),B.setAttribute("uv",new Bt([0,0,1,0,1,1,0,0,1,1,0,1],2)),B.computeVertexNormals(),nn(B,new T,2),w.add(ut,B,A,!0)},at=.12;for(const[ut,gt]of[[Ie,Oe],[mn,Xe]]){const w=L,A=R,B=G(ut,w,N/5),V=G(gt,A,N/5),k=Pe-.25,O=[m(B[0],k,B[1]),m(V[0],k,V[1]),m(A[0],es,A[1]),m(w[0],es,w[1])];J(i.roofIn,O),J(i.snowRoof,O.map(W=>W.clone().setY(W.y+at)),l,!1)}const et=(ut,gt,w,A,B=l)=>{const V=new ge,k=[gt[0],Pe,gt[1],w[0],Pe,w[1],A[0],es,A[1]];V.setAttribute("position",new Bt(k,3)),V.setAttribute("uv",new Bt([0,0,1,0,.5,1],2)),V.computeVertexNormals(),nn(V,new T,r.scale("cladding"),!0),B.add(ut,V,!1,!1)};et(i.glass,Oe,Xe,R),et(i.cladDouble,Ie,mn,L);for(const ut of[.2,.35,.5,.65,.8]){const gt=v(Oe,Xe,ut),w=Pe+(es-Pe)*(1-Math.abs(ut-.5)*2);o.box(l,i.frameBlack,gt[0]-.04,gt[0]+.04,Pe,w,gt[1]-.06,gt[1]+.06)}o.beam(l,i.frameBlack,m(Oe[0],Pe,Oe[1]),m(R[0],es,R[1]),.1,.12),o.beam(l,i.frameBlack,m(R[0],es,R[1]),m(Xe[0],Pe,Xe[1]),.1,.12)}function F(R,L,N,G,J,at){const et=[le(L,G),le(N,G),le(N,J),le(L,J)];o.prism(c,R,et,Pt,at,{uv:1.2,shadow:!1}),o.polyCollide(et,Pt,at)}function C(R,L,N,G){const at=(R+L)/2,et={collide:!0,uv:2.4,shadow:!1};o.box(c,i.veneer,R,L,Pt,Kt,G-.15,G,et),o.box(c,i.veneer,R,R+.15,Pt,Kt,N,G,et),o.box(c,i.veneer,L-.15,L,Pt,Kt,N,G,et),o.box(c,i.veneer,R,at-.45,Pt,Kt,N,N+.15,et),o.box(c,i.veneer,at+.45,L,Pt,Kt,N,N+.15,et),o.box(c,i.veneer,at-.45,at+.45,2.15,Kt,N,N+.15,{uv:2.4,shadow:!1}),o.box(c,i.glassBronze,at-.44,at+.44,Pt,2.15,N+.05,N+.09,{collide:!0,solid:!0,shadow:!1}),o.box(c,i.steel,at+.25,at+.3,.9,1.4,N-.04,N+.02,{shadow:!1}),o.box(c,i.saunaWood,R+.15,L-.15,ns,ns+.05,N+.15,G-.15,{shadow:!1}),o.box(c,i.saunaWood,R+.15,L-.15,.45,.5,G-1.35,G-.15,{shadow:!1}),o.box(c,i.saunaWood,R+.15,L-.15,.9,.95,G-.75,G-.15,{shadow:!1}),o.box(c,i.black,L-.9,L-.15-.1,Pt,.75,N+.4,N+1.1,{shadow:!1}),o.box(c,i.stones,L-.85,L-.15-.15,.75,.9,N+.45,N+1.05,{shadow:!1}),o.box(c,i.glowWarm,R+.3,L-.3,ns-.06,ns,G-.2,G-.16,{shadow:!1});for(let ut=0;ut<3;ut++){const gt=at+.7+ut*.32;if(gt>L-.2)break;o.pbox([16053490,2776496,12071470][ut],gt-.12,gt+.12,.6,1.6,N-.08,N-.02)}}function I(R,L,N,G,J){const et=(R+L)/2,ut=zu,gt=(b,q,tt,lt,ot=Pt,Mt=Kt,xt=!0)=>o.seg(c,i.veneer,le(b,q),le(tt,lt),ot,Mt,.15,{collide:xt,uv:2.4,shadow:!1});gt(R,G,L,G),gt(R,N,R,G),gt(L,N,L,G);const w=J?1.6:.45;gt(R,N,et-w,N),gt(et+w,N,L,N),gt(et-w,N,et+w,N,2.15,Kt,!1),o.seg(c,i.glassBronze,le(et-w,N+.05),le(et+w,N+.05),Pt,2.15,.04,{collide:!0,solid:!0,shadow:!1});const[A,B]=le(et+Math.min(w,.45)-.18,N-.04);o.part(c,i.steel,.05,.5,.06,0,1.15,0,A,B,-ut);const V=[le(R+.15,N+.15),le(L-.15,N+.15),le(L-.15,G-.15),le(R+.15,G-.15)];o.flat(c,i.saunaWood,V,ns,!1,1.2);for(const[b,q]of[[.45,1.35],[.9,.75]]){const[tt,lt]=le(et,G-.15-q/2);o.obox(c,i.saunaWood,tt,lt,L-R-2*.15,q,b,b+.05,ut,{shadow:!1})}const[k,O]=le(L-.55,N+.75);o.obox(c,i.black,k,O,.7,.7,Pt,.75,ut,{shadow:!1}),o.obox(c,i.stones,k,O,.6,.6,.75,.9,ut,{shadow:!1});const[W,K]=le(et,G-.2);o.obox(c,i.glowWarm,W,K,L-R-.6,.04,ns-.06,ns,ut,{shadow:!1});for(let b=0;b<3;b++){const q=et+w+.35+b*.32;if(q>L-.2)break;const[tt,lt]=le(q,N-.06);o.part(c,i.painted,.24,1,.06,0,1.1,0,tt,lt,-ut,[12071470,16053490,2068362][((b+Math.round(R))%3+3)%3])}}function H(R,L,N,G,J,at,et){const ut=J==="s"||J==="e"?1:-1;J==="n"||J==="s"?(o.box(R,at,N,G,Pt,2.2,L,L+ut*.04,{shadow:!1}),o.box(R,i.steel,G-.18,G-.1,.95,1,L+ut*.04,L+ut*.08,{shadow:!1}),et&&o.plane(R,et,.3,.3,(N+G)/2,2.55,L+ut*.01,J)):(o.box(R,at,L,L+ut*.04,Pt,2.2,N,G,{shadow:!1}),o.box(R,i.steel,L+ut*.04,L+ut*.08,.95,1,G-.18,G-.1,{shadow:!1}),et&&o.plane(R,et,.3,.3,L+ut*.05,2.55,(N+G)/2,J))}function S(R,L,N){o.seg(c,i.doorDark,R,L,N,N+2.2,.05,{shadow:!1})}function y(R,L,N){o.seg(c,i.runner,R,L,Pt,Pt+.012,N,{shadow:!1})}function D(R,L,N){o.seg(c,i.skylight,R,L,Kt-.12,Kt-.08,N,{shadow:!1})}function Y(R,L,N){const G=new Fr(.75,1),J=G.attributes.position;for(let at=0;at<J.count;at++)J.setXYZ(at,J.getX(at)*(1.5+u()*.3),J.getY(at)*(.55+u()*.2),J.getZ(at)*(.9+u()*.3));G.computeVertexNormals(),G.rotateY(u()*Math.PI),G.translate(R,N,L),c.add(i.tulle,G,!1,!1);for(let at=0;at<4;at++){const et=.8+u()*.9,ut=new en(.12,et);ut.rotateY(u()*Math.PI),ut.translate(R+(u()-.5)*1.6,N-.35-et/2,L+(u()-.5)*.8),c.add(i.ivy,ut,!1,!1)}o.cyl(c,i.black,.004,Kt-(N+.4),R,N+.4,L,4)}function Z(R,L,N){o.cyl(c,i.pot,.28,.5,R,Pt,L,12),o.cyl(c,i.trunk,.04,N,R,Pt+.5,L,6);const G=new Fr(.55,1);G.scale(1,1.25,1),G.translate(R,Pt+.5+N+.3,L),c.add(i.leaves,G,!1,!1),o.addCol(R-.3,R+.3,Pt,1.2,L-.3,L+.3)}function it(R,L,N){o.part(c,i.rattan,.46,.05,.44,0,Pt+.45,0,R,L,N),o.part(c,i.rattan,.44,.32,.04,0,Pt+.72,-.21,R,L,N);for(const[G,J]of[[-.2,-.19],[.2,-.19],[-.2,.19],[.2,.19]])o.part(c,i.wood,.04,.45,.04,G,Pt+.225,J,R,L,N);o.part(c,i.wood,.04,.04,.44,-.22,Pt+.62,0,R,L,N),o.part(c,i.wood,.04,.04,.44,.22,Pt+.62,0,R,L,N)}}function Vu(r){const t=Math.hypot(r[0],r[1]);return[r[0]/t,r[1]/t]}function ay(r){const t=(s,a=.8,o={})=>new Ht({color:s,roughness:a,...o}),e=(s,a,o=.8,l={})=>new Ht({map:s,emissive:a,roughness:o,...l}),n=(s,a=1,o={})=>new Ht({map:s,emissiveMap:s,emissive:16777215,emissiveIntensity:a,roughness:.5,...o}),i=r.material("cladding",6448749);return{clad:i,cladDouble:(()=>{const s=i.clone();return s.side=ve,s})(),roof:t(1711135,.9),roofIn:t(2303530,.85,{side:ve}),snow:r.material("snow"),snowRoof:(()=>{const s=r.material("snow").clone();return s.side=ve,s})(),glass:r.clearGlass(),glassIn:r.clearGlass(),frameBlack:t(1513756,.5,{metalness:.3}),steel:r.steel(),doorDark:t(2829875,.6),white:t(15658214,.55,{emissive:2367514}),wood:e(ua(),1970697,.7),coldWater:t(1985866,.15,{metalness:.1}),turf:t(4160058,.95),floor:e(Wc(),2760726,.3),veneer:e(ly(),2759182,.65),darkPanel:e(cy(),1184533,.7),deck:e(hy(),921361,.8),turq:n(uy(),.75,{roughness:.8}),planks:n(fy(),.8,{roughness:.8}),skylight:t(14674674,.4,{emissive:13623534,emissiveIntensity:1}),truss:t(2764081,.6,{metalness:.3,emissive:526602}),column:t(2895667,.75,{emissive:789774}),slat:t(1974050,.7,{emissive:394759}),blossom:(()=>{const s=dy();return new Ht({map:s,emissiveMap:s,emissive:16777215,emissiveIntensity:.55,alphaTest:.35,side:ve,roughness:.8})})(),bottles:n(py(),.85),neon:(()=>{const s=my();return new Ht({map:s,emissiveMap:s,emissive:16777215,emissiveIntensity:1.6,alphaTest:.3,roughness:.5})})(),signs:n(gy(),.8),showerSign:n(vy(),.8),wcSign:n(xy(),.7),barFront:e(ua(),1970697,.7),black:t(1118999,.6),sofa:t(5790560,.95,{emissive:855310}),rattan:t(13214571,.9,{emissive:1840138}),saunaWood:t(12946002,.85,{emissive:3810320}),stones:t(7170662,.9),glassBronze:new Ht({color:10127988,transparent:!0,opacity:.38,roughness:.15,metalness:.2,depthWrite:!1}),granite:t(7698556,.6,{emissive:921103}),runner:t(6119524,.95,{emissive:1052946}),led:t(16774888,.5,{emissive:16773336,emissiveIntensity:2.2}),glowWarm:t(16769712,.5,{emissive:16758880,emissiveIntensity:2}),tulle:t(16053747,.95,{emissive:4868938,side:ve}),ivy:t(4160058,.9,{side:ve,emissive:662024}),leaves:t(4026166,.9,{emissive:529415,flatShading:!0}),pot:t(2829617,.8),trunk:t(7033143,.9),duct:t(11120307,.45,{emissive:1381914}),painted:new Ht({vertexColors:!0,roughness:.7,emissive:1709586})}}function ly(){const[t,e]=te(512,512),n=rn(61);e.fillStyle="#b98a5e",e.fillRect(0,0,512,512);for(let i=0;i<160;i++){const s=n()*512;e.strokeStyle=n()<.6?`rgba(120,80,45,${.06+n()*.1})`:`rgba(235,205,160,${.05+n()*.08})`,e.lineWidth=1+n()*3,e.beginPath(),e.moveTo(s,0);for(let a=0;a<=512;a+=32)e.lineTo(s+Math.sin(a*.01+i)*6,a);e.stroke()}return e.fillStyle="rgba(70,45,25,0.5)",e.fillRect(0,0,2,512),e.fillRect(512/2-1,0,2,512),e.fillRect(0,0,512,2),ee(t,!0)}function cy(){const[t,e]=te(256,256),n=rn(29);e.fillStyle="#2f3236",e.fillRect(0,0,256,256);for(let i=0;i<600;i++)e.fillStyle=`rgba(${n()<.5?"255,255,255":"0,0,0"},${.02+n()*.03})`,e.fillRect(n()*256,n()*256,2+n()*6,1+n()*3);return e.fillStyle="#1d1f22",e.fillRect(0,0,256,2),e.fillRect(0,256/2,256,2),e.fillRect(0,0,2,256),ee(t,!0)}function hy(){const[t,e]=te(256,256);for(let n=0;n<256;n++){const i=.75+.25*Math.sin(n/256*Math.PI*2*12);e.fillStyle=`rgb(${Math.round(52*i)},${Math.round(55*i)},${Math.round(60*i)})`,e.fillRect(n,0,1,256)}return ee(t,!0)}function uy(){const[t,e]=te(256,256);e.fillStyle="#9fd2cf",e.fillRect(0,0,256,256);for(const[n,i]of[[64,64],[192,64],[64,192],[192,192]]){const s=e.createRadialGradient(n,i,2,n,i,26);s.addColorStop(0,"rgba(255,248,225,1)"),s.addColorStop(.35,"rgba(255,236,190,0.7)"),s.addColorStop(1,"rgba(255,236,190,0)"),e.fillStyle=s,e.fillRect(n-28,i-28,56,56)}return ee(t,!0)}function fy(){const[t,e]=te(512,512),n=rn(47),i=512/16;for(let s=0;s<16;s++){const a=.75+n()*.2;e.fillStyle=`rgb(${Math.round(120*a)},${Math.round(78*a)},${Math.round(45*a)})`,e.fillRect(0,s*i,512,i),e.fillStyle="rgba(40,24,12,0.6)",e.fillRect(0,s*i,512,1.5)}for(let s=0;s<4;s++)for(let a=0;a<4;a++){const o=64+s*128,l=64+a*128+s%2*32,c=e.createRadialGradient(o,l,1,o,l,20);c.addColorStop(0,"rgba(255,245,215,1)"),c.addColorStop(.3,"rgba(255,210,140,0.85)"),c.addColorStop(1,"rgba(255,190,110,0)"),e.fillStyle=c,e.fillRect(o-22,l-22,44,44)}return ee(t,!0)}function dy(){const[r,t]=te(512,256),e=rn(71);t.clearRect(0,0,512,256),t.strokeStyle="rgba(70,45,35,0.9)",t.lineWidth=3;for(let n=0;n<4;n++){t.beginPath();let i=e()*512,s=256;t.moveTo(i,s);for(let a=0;a<6;a++)i+=(e()-.5)*120,s-=30+e()*20,t.lineTo(i,s);t.stroke()}for(let n=0;n<150;n++){const i=e()*512,s=e()*240;t.fillStyle=e()<.65?`rgba(244,${150+Math.round(e()*40)},${190+Math.round(e()*30)},0.95)`:"rgba(255,245,248,0.95)";for(let a=0;a<5;a++){const o=a/5*Math.PI*2;t.beginPath(),t.arc(i+Math.cos(o)*4,s+Math.sin(o)*4,3.5,0,Math.PI*2),t.fill()}}return ee(r)}function py(){const[r,t]=te(512,224),e=rn(83);t.fillStyle="#2a1d14",t.fillRect(0,0,512,224);for(let n=0;n<3;n++){const i=20+n*70,s=t.createLinearGradient(0,i,0,i+60);s.addColorStop(0,"rgba(255,200,120,0.35)"),s.addColorStop(1,"rgba(255,200,120,0.05)"),t.fillStyle=s,t.fillRect(0,i,512,60),t.fillStyle="#5a3d25",t.fillRect(0,i+58,512,6);for(let a=0;a<18;a++){const o=10+a*28+e()*6,l=30+e()*22;t.fillStyle=["#6b3d1e","#2f5d3a","#c9a24a","#e8e3d8","#7a1f25","#1f3e5a"][Math.floor(e()*6)],t.fillRect(o,i+58-l,12,l),t.fillRect(o+4,i+58-l-10,4,10)}}return ee(r)}function my(){const[r,t]=te(512,256);return t.clearRect(0,0,512,256),t.shadowColor="rgba(255,255,255,0.9)",t.shadowBlur=14,t.fillStyle="#ffffff",t.font="bold 110px Arial",t.textAlign="center",t.fillText("БАДЕН",256,120),t.font="italic 84px Georgia",t.fillText("Spa",300,215),ee(r)}function gy(){const[r,t]=te(256,128);return t.fillStyle="#16181b",t.fillRect(0,0,256,128),t.fillStyle="#f2f2f2",t.font="20px Arial",t.fillText("← Киносауна",16,34),t.fillText("← Панорамная сауна",16,68),t.fillText("← Зона отдыха",16,102),ee(r)}function vy(){const[r,t]=te(128,128);t.fillStyle="#16181b",t.fillRect(0,0,128,128),t.fillStyle="#f2f2f2",t.font="bold 18px Arial",t.textAlign="center",t.fillText("Душевая",64,112),t.beginPath(),t.arc(64,44,18,Math.PI,0),t.fill();for(let e=0;e<5;e++)t.fillRect(48+e*8,60,2,20);return ee(r)}function xy(){const[r,t]=te(128,128);return t.fillStyle="#f4f4f2",t.fillRect(0,0,128,128),t.fillStyle="#1b1d21",t.font="bold 54px Arial",t.textAlign="center",t.fillText("WC",64,84),ee(r)}const Xn={skyTop:4155056,skyMid:9415129,skyHorizon:15126464,fog:14077392,fogNear:30,fogFar:150,hemiSky:12899583,hemiGround:6969928,hemiIntensity:2,sun:16769725,sunIntensity:3,exposure:1.4},ml=.3,gl=.14,vl=new T(30,38,18),vr=48,ci=[[-32,32],[68,32],[68,-58],[24,-58],[24,-44],[-32,-44]],_y={x0:43.5,x1:62.5,z0:-44.5,z1:-25.5,radius:3.5,depth:1.4},Gu=[[-29,29,65,29],[-29,-40,-29,29],[30,-13,48,-13],[65.5,-55,65.5,-46],[65.5,-21,65.5,-11],[65.5,0,65.5,27],[27,-55.5,65,-55.5],[-29,-42.9,-23,-42.9],[6,-42.9,23,-42.9]];class yy{constructor(t=!1){this.lowSpec=t,this.group=new Ae,this.raycastTargets=[],this.bounds={minX:-32,maxX:Rn.arena.east,minZ:-58,maxZ:Rn.arena.south},this.colliders=[],this.waterZones=[],this.poolSpecs=[],this.water=null,this.steam=null,this.jets=null,this.bulbPositions=[],this.surf=new t2,this.bathPools=[],this.bathFoam=[],this.shadowFocus=new T(1e9,0,1e9),this.buildGround(),this.buildPerimeter(),this.buildBuilding(),this.buildPools(),this.buildFurniture(),this.buildTrees(),this.buildSky(),this.buildLights(),this.buildGarlands()}box(t,e,n,i,s,a,o={}){const{yBase:l=0,collide:c=!0,shadow:h=!0}=o,u=new Ft(n,i,s);let f;o.glass?f=this.surf.glass(o.glass,n):o.surface?(f=this.surf.material(o.surface,o.tint),nn(u,new T(t,l+i/2,e),this.surf.scale(o.surface),o.rotateTex)):(f=new Ht({color:a,roughness:o.rough??.85,metalness:o.metal??0}),o.emissive!==void 0&&(f.emissive=new Tt(o.emissive),f.emissiveIntensity=o.emissiveIntensity??1));const d=new Ot(u,f);return d.position.set(t,l+i/2,e),d.castShadow=h,d.receiveShadow=!0,this.group.add(d),this.raycastTargets.push(d),c&&this.colliders.push({minX:t-n/2,maxX:t+n/2,minY:l,maxY:l+i,minZ:e-s/2,maxZ:e+s/2}),d}buildGround(){const t=new en(320,320).rotateX(-Math.PI/2);nn(t,new T,this.surf.scale("snow"));const e=new Ot(t,this.surf.material("snow"));e.receiveShadow=!0,this.group.add(e),this.raycastTargets.push(e),this.box(0,-14.5,42,.04,18,0,{yBase:-.02,collide:!1,shadow:!1,surface:"tiles"})}buildPerimeter(){const t={surface:"planks"};for(let e=0;e<ci.length;e++){const[n,i]=ci[e],[s,a]=ci[(e+1)%ci.length],o=Math.abs(s-n)+1,l=Math.abs(a-i)+1;this.box((n+s)/2,(i+a)/2,o,2.6,l,0,t)}}buildBuilding(){const t={surface:"cladding",rotateTex:!0};this.box(-16.875,-27.5,8.25,6,8,0,t),this.box(-5.225,-25.25,4.55,6,3.5,0,t),((u,f,d,m)=>{const v=(u+f)/2,p=(d+m)/2;this.box(v,p,f-u,.5,m-d,1711135,{yBase:6,collide:!1}),this.box(v,p,f-u-.4,.12,m-d-.4,0,{yBase:6.5,collide:!1,shadow:!1,surface:"snow"})})(-21.5,-2.95,-31.7,-23);const n={surface:"panels"},i=Cr+2.6;this.box(-12.275,-23.1,1.95,9.5,.8,0,n),this.box(-7.725,-23.1,1.95,9.5,.8,0,n),this.box(-10,-23.1,2.6,9.5-i,.8,0,{...n,yBase:i}),this.box(-10,-23.1,6.3,.12,.7,0,{yBase:9.5,collide:!1,shadow:!1,surface:"snow"}),this.buildSign(),this.box(-10,-21.5,10,Cr,2.6,0,{surface:"tiles",tint:11120050}),this.box(6.835,-25.225,19.57,.04,3.45,0,{yBase:-.02,collide:!1,shadow:!1,surface:"tiles"});const s=x2(this.surf);this.group.add(s.shell,s.inside),this.colliders.push(...s.colliders),this.raycastTargets.push(...s.raycastTargets);const a=I2(this.surf);this.group.add(a.shell,a.inside),this.colliders.push(...a.colliders),this.raycastTargets.push(...a.raycastTargets);const o=oy(this.surf);this.group.add(o.shell,o.inside),this.colliders.push(...o.colliders),this.raycastTargets.push(...o.raycastTargets),this.bathPools=o.pools,this.bathFoam=o.foam;const l=[.84,.63,.42,.21];for(let u=0;u<l.length;u++)this.box(-10,-19.9+u*.55,7,l[u],.55,0,{surface:"tiles",tint:9212054});const c=[];for(const u of[-13.3,-6.7]){const f=[new T(u,1.95,-21.6),new T(u,1.95,-20.2),new T(u,1.11,-18.25),new T(u,.9,-17.6)],d=new T(u,1.58,-19.35);c.push(rd(f,[[f[0],1.05],[f[1],1.05],[d,.63],[f[3],0]]))}const h=new Ot(jn(c),this.surf.steel());h.castShadow=!0,this.group.add(h),this.raycastTargets.push(h)}buildSign(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#2e3238",e.fillRect(0,0,512,512),e.fillStyle="#f5f7fa",e.font="bold 92px Arial",e.textAlign="center",e.fillText("БАДЕН",256,180),e.fillText("БАДЕН",256,290),e.fillStyle="#0f1114",e.fillRect(146,340,220,64),e.fillStyle="#ffb066",e.font="46px Arial",e.fillText("термы",256,388);const n=new qn(t);n.colorSpace=ye;const i=new Ot(new en(5.2,5.2),new En({map:n}));i.position.set(-10,6.4,-22.68),this.group.add(i)}buildPools(){this.buildSwimPool(),this.pool(43.5,-18.8,7,4.5,.6,1);for(const n of this.bathPools)this.addPool(n.spec,n.rimW,n.rimH);const t=[{x:55.5,z:-35,along:"x",out:1,count:5,spacing:.8,topY:.42},{x:48.5,z:-39,along:"z",out:1,count:4,spacing:.8,topY:.42}];for(const n of t){const i=(n.count-1)*n.spacing+.9,[s,a]=n.along==="x"?[i,.7]:[.7,i];this.box(n.x,n.z,s,.62,a,0,{yBase:-.2,surface:"stone"})}this.jets=l2(t,this.surf.steel(),gl),this.group.add(this.jets.pipes,this.jets.streams,this.jets.splashes),this.raycastTargets.push(this.jets.pipes);const e=Xn;this.water=new X_({pools:this.poolSpecs,waterY:gl,lowSpec:this.lowSpec,sunDir:vl,sunColor:e.sun,sky:{top:e.skyTop,mid:e.skyMid,horizon:e.skyHorizon},jets:[...this.jets.foam,...this.bathFoam]}),this.group.add(this.water.mesh),this.raycastTargets.push(this.water.mesh),this.steam=new J_(this.poolSpecs,gl,this.lowSpec),this.group.add(this.steam.mesh)}buildSwimPool(){const t=_y,e=.5,n=.26,i={side:"w",from:Yt.z0,to:Yt.z1};this.poolSpecs.push({x:(t.x0+t.x1)/2,z:(t.z0+t.z1)/2,w:t.x1-t.x0,d:t.z1-t.z0,depth:t.depth,radius:t.radius,open:{side:"w",from:Yt.z0,to:Yt.z1}}),this.poolSpecs.push({x:(Yt.x0+t.x0)/2,z:(Yt.z0+Yt.z1)/2,w:t.x0-Yt.x0,d:Yt.z1-Yt.z0,depth:t.depth,radius:0,open:{side:"e",from:Yt.z0,to:Yt.z1}});const s=[Do(t.x0,t.x1,t.z0,t.z1,t.radius,e,n,[i]),Do(36.6,t.x0-e,Yt.z0,Yt.z1,0,e,n,[],["n"]),Do(38.3,t.x0-e,Yt.z0,Yt.z1,0,e,n,[],["s"])],a=jn(s.map(h=>h.geometry));nn(a,new T,this.surf.scale("stone"));const o=new Ot(a,this.surf.material("stone"));o.castShadow=!0,o.receiveShadow=!0,this.group.add(o),this.raycastTargets.push(o);for(const h of s)for(const u of h.straight)this.colliders.push({minX:u.x0,maxX:u.x1,minY:0,maxY:n,minZ:u.z0,maxZ:u.z1});const l=(t.x0+t.x1)/2,c=(t.z0+t.z1)/2;this.box(l,c,t.x1-t.x0+4.5,.03,t.z1-t.z0+4.5,0,{collide:!1,shadow:!1,surface:"tiles"}),this.box(40.6,(Yt.z0+Yt.z1)/2,5.2,.03,Yt.z1-Yt.z0+2.4,0,{collide:!1,shadow:!1,surface:"tiles"}),this.box(54,-35,27,.04,28,0,{yBase:-.02,collide:!1,shadow:!1,surface:"planks"}),this.waterZones.push({x:l,z:c,w:t.x1-t.x0-.5,d:t.z1-t.z0-.5},{x:(Yt.x0+t.x0)/2,z:(Yt.z0+Yt.z1)/2,w:t.x0-Yt.x0,d:Yt.z1-Yt.z0-.4})}addPool(t,e,n){this.poolSpecs.push(t);const i=t.rot??0,s=Do(-t.w/2,t.w/2,-t.d/2,t.d/2,t.radius,e,n);s.geometry.rotateY(-i),s.geometry.translate(t.x,0,t.z),nn(s.geometry,new T,this.surf.scale("stone"));const a=new Ot(s.geometry,this.surf.material("stone"));if(a.castShadow=!0,a.receiveShadow=!0,this.group.add(a),this.raycastTargets.push(a),n>ml)for(const o of ud(hd(t.x,t.z,t.w+2*e,t.d+2*e,i),0,n,.25))this.colliders.push(o);this.waterZones.push({x:t.x,z:t.z,w:t.w-.4,d:t.d-.4,rot:i})}pool(t,e,n,i,s,a){const o=n-.5,l=i-.5;this.poolSpecs.push({x:t,z:e,w:o,d:l,depth:s,radius:a});const c=.5,h=.26,u=W_(t,e,o,l,a,c,h);nn(u,new T,this.surf.scale("stone"));const f=new Ot(u,this.surf.material("stone"));f.castShadow=!0,f.receiveShadow=!0,this.group.add(f),this.raycastTargets.push(f);const d=t-o/2+a,m=t+o/2-a,v=e-l/2+a,p=e+l/2-a;this.colliders.push({minX:d,maxX:m,minY:0,maxY:h,minZ:e-l/2-c,maxZ:e-l/2},{minX:d,maxX:m,minY:0,maxY:h,minZ:e+l/2,maxZ:e+l/2+c},{minX:t-o/2-c,maxX:t-o/2,minY:0,maxY:h,minZ:v,maxZ:p},{minX:t+o/2,maxX:t+o/2+c,minY:0,maxY:h,minZ:v,maxZ:p}),this.box(t,e,n+4,.03,i+4,0,{collide:!1,shadow:!1,surface:"tiles"}),this.waterZones.push({x:t,z:e,w:n-1,d:i-1})}buildFurniture(){const t=[];for(const c of[26,30])for(let h=0;h<3;h++)t.push({x:c+h,z:-9,head:"n"});for(const c of[-42,-37,-32])for(let h=0;h<3;h++)t.push({x:65,z:c+h,head:"e"});for(const c of[46,51,56])for(let h=0;h<3;h++)t.push({x:c+h,z:-47,head:"n"});for(const c of[47,53,59])for(let h=0;h<3;h++)t.push({x:c+h,z:-23,head:"s"});const e=s2(t);this.group.add(e.mesh),this.raycastTargets.push(e.mesh),this.colliders.push(...e.colliders);const n=c2(3);n.position.set(-23,0,-14),this.group.add(n),this.raycastTargets.push(n),this.colliders.push({minX:-25.6,maxX:-20.4,minY:0,maxY:3,minZ:-16.6,maxZ:-11.4});const i=h2(3.2,2.3,this.surf.steel()),[s,a]=[40,24];i.position.set(s,0,a),this.group.add(i);for(const[c,h]of[[-1.6,-1.6],[1.6,-1.6],[-1.6,1.6],[1.6,1.6]])this.colliders.push({minX:s+c-.06,maxX:s+c+.06,minY:0,maxY:2.3,minZ:a+h-.06,maxZ:a+h+.06});const o=new Ot(new Vi(1.8,.9,10),new Ht({color:14182954,roughness:.8}));o.position.set(6,2.6,19),o.castShadow=!0,this.group.add(o),this.box(6,19,.12,2.4,.12,4474958),this.box(-23,17,7,3.4,5.5,0,{surface:"planks",rotateTex:!0,tint:13215874}),this.box(-23,17,8,.4,6.5,2365968,{yBase:3.4,collide:!1}),this.box(-23,17,7.6,.12,6.1,0,{yBase:3.8,collide:!1,shadow:!1,surface:"snow"}),this.box(-23,19.85,1.2,2,.14,0,{collide:!1,glass:"door"}),this.box(10,-18,4,2.6,3,0,{surface:"cladding",rotateTex:!0}),this.box(10,-18,3.9,.1,2.9,0,{yBase:2.6,collide:!1,shadow:!1,surface:"snow"}),this.box(10,-16.4,3.2,1,.15,0,{yBase:.9,collide:!1,glass:"facade"});const l={surface:"planks",tint:14074532};this.box(-4,-10,1.25,1.25,1.25,0,l),this.box(-2.6,-10.3,1.25,1.25,1.25,0,l),this.box(7,-12,1.25,1.25,1.25,0,l),this.box(-14,-6,1.25,1.25,1.25,0,l),this.box(13,-8,1.25,1.25,1.25,0,l)}buildTrees(){const t=[[-29,5],[-29,-8],[-28.5,28],[-18,29],[-5,29.5],[8,29],[20,29.5],[29,24],[29,-6],[-27,-25],[-29,18],[16,28.5],[-19.5,3.5],[-1,19.5],[14,16.2],[34,24],[44,20.5],[52,27],[60,20],[64.5,12],[30,28.5],[-28.5,-37],[-17,-36.5],[66,-13],[66,-52],[45,-55.5],[58,-55.8],[36,-10.8],[49.5,-13.5],[41.5,-54]],e=t.map(([h,u],f)=>({x:h,z:u,kind:"spruce",scale:.62+f*37%10/36}));for(const[h,u]of t)this.colliders.push({minX:h-.35,maxX:h+.35,minY:0,maxY:2.4,minZ:u-.35,maxZ:u+.35});let n=1592594996;const i=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296),s=this.lowSpec?65:175,a=[],o=3.5,l=ci.map((h,u)=>{const f=ci[(u+1)%ci.length],d=Math.hypot(f[0]-h[0],f[1]-h[1]),m=[-(f[1]-h[1])/d,(f[0]-h[0])/d],v=(h[0]+f[0])/2+m[0]*.5,p=(h[1]+f[1])/2+m[1]*.5,g=Wu(v,p,ci)?[-m[0],-m[1]]:m;return{a:h,b:f,len:d,out:g}}),c=l.reduce((h,u)=>h+u.len,0);for(let h=0;a.length<s&&h<9e3;h++){let u=i()*c;const f=l.find(g=>(u-=g.len)<0)??l[0],d=i()*1.3-.15,m=o+42*Math.pow(i(),1.7),v=f.a[0]+(f.b[0]-f.a[0])*d+f.out[0]*m,p=f.a[1]+(f.b[1]-f.a[1])*d+f.out[1]*m;Wu(v,p,ci)||l.some(g=>Ey(v,p,g.a,g.b)<o)||a.some(([g,_])=>(g-v)**2+(_-p)**2<14)||a.push([v,p,m])}for(const[h,u,f]of a){const d=i()<.55,m=f>14;e.push({x:h,z:u,kind:d?"pine":"spruce",scale:d?.8+i()*.4:.85+i()*.55,far:m})}this.group.add(new u2(e,this.lowSpec).group)}buildSky(){const t=new Ot(new hn(120,32,16),ad({top:Xn.skyTop,mid:Xn.skyMid,horizon:Xn.skyHorizon}));t.position.set((this.bounds.minX+this.bounds.maxX)/2,0,(this.bounds.minZ+this.bounds.maxZ)/2),t.renderOrder=-1,t.frustumCulled=!1,this.group.add(t)}buildLights(){const t=Xn;this.group.add(new Px(t.hemiSky,t.hemiGround,t.hemiIntensity));const e=new kf(t.sun,t.sunIntensity);e.castShadow=!0;const n=this.lowSpec?1024:2048;e.shadow.mapSize.set(n,n),e.shadow.camera.left=-vr,e.shadow.camera.right=vr,e.shadow.camera.top=vr,e.shadow.camera.bottom=-vr,e.shadow.camera.near=5,e.shadow.camera.far=120,this.group.add(e,e.target),this.sun=e,this.followShadow(new T(-10,0,-16));const i=[[-16,-12],[16,-13],[-14,16],[22,-8],[64.5,-24]];for(const[a,o]of i){this.box(a,o,.16,4.6,.16,2500652);const l=new Ot(new hn(.22,8,8),new En({color:16760952}));l.position.set(a,4.5,o),this.group.add(l);const c=new Br(16752717,34,22,2);c.position.set(a,4.4,o),this.group.add(c)}const s=new Br(16767408,30,16,2);s.position.set(-4.5,Cr+3,-31),this.group.add(s)}buildGarlands(){const t=(u,f,d,m)=>{for(let v=0;v<d;v++){const p=v/(d-1),g=u.clone().lerp(f,p);g.y-=Math.sin(p*Math.PI)*m,this.bulbPositions.push(g)}};t(new T(-20,5.9,-23.4),new T(-3.3,5.9,-23.4),15,.2),t(new T(5.1,5.9,-26.85),new T(16.5,5.9,-26.85),11,.2);const e=this.bulbPositions.length;t(new T(-21,5.2,-23.5),new T(-16,4.45,-12.2),14,.7),t(new T(24.6,5,-15.4),new T(16,4.45,-13.2),12,.6),t(new T(-16,4.45,-12),new T(16,4.45,-13),30,1.1);const n=new hn(.07,6,6),i=new En({color:16756838}),s=new En({color:13624575}),a=new ea(n,i,this.bulbPositions.length),o=new ea(n,s,e),l=new It;let c=0,h=0;this.bulbPositions.forEach((u,f)=>{l.setPosition(u),f<e?o.setMatrixAt(h++,l):a.setMatrixAt(c++,l)}),a.count=c,this.group.add(a,o)}update(t,e){var n,i,s;(n=this.water)==null||n.update(t),(i=this.steam)==null||i.update(t),(s=this.jets)==null||s.update(t),e&&this.followShadow(e)}followShadow(t){if(this.shadowFocus.distanceToSquared(t)<.25)return;this.shadowFocus.copy(t);const e=2*vr/this.sun.shadow.mapSize.x,n=My.copy(vl).normalize(),i=Sy.crossVectors(by,n).normalize(),s=wy.crossVectors(n,i),a=Math.round(t.dot(i)/e)*e,o=Math.round(t.dot(s)/e)*e,l=Ty.copy(i).multiplyScalar(a).addScaledVector(s,o).addScaledVector(n,t.dot(n));this.sun.target.position.copy(l),this.sun.position.copy(l).add(vl)}applyEnvironment(t){const e=Xn;this.surf.setEnvMap(v2(t,{top:e.skyTop,mid:e.skyMid,horizon:e.skyHorizon}))}onResize(t){var e;(e=this.water)==null||e.setSize(t)}groundHeightAt(t,e,n){let i=0;for(const s of this.colliders)t>=s.minX-.05&&t<=s.maxX+.05&&e>=s.minZ-.05&&e<=s.maxZ+.05&&s.maxY<=n+ml&&s.maxY>i&&(i=s.maxY);return i}resolveCapsule(t,e,n){for(const s of this.colliders){if(t.y+ml>=s.maxY||t.y+n<=s.minY)continue;const a=Math.min(Math.max(t.x,s.minX),s.maxX),o=Math.min(Math.max(t.z,s.minZ),s.maxZ),l=t.x-a,c=t.z-o,h=l*l+c*c;if(!(h>=e*e))if(h>1e-8){const u=Math.sqrt(h);t.x=a+l/u*e,t.z=o+c/u*e}else{const u=t.x-(s.minX-e),f=s.maxX+e-t.x,d=t.z-(s.minZ-e),m=s.maxZ+e-t.z,v=Math.min(u,f,d,m);v===u?t.x=s.minX-e:v===f?t.x=s.maxX+e:v===d?t.z=s.minZ-e:t.z=s.maxZ+e}}const i=this.bounds;t.x=Math.min(Math.max(t.x,i.minX+1),i.maxX-1),t.z=Math.min(Math.max(t.z,i.minZ+1),i.maxZ-1)}allColliders(){return this.colliders}isInWater(t,e){for(const n of this.waterZones){const i=Math.cos(n.rot??0),s=Math.sin(n.rot??0),a=t-n.x,o=e-n.z;if(Math.abs(a*i+o*s)<n.w/2&&Math.abs(-a*s+o*i)<n.d/2)return!0}return!1}randomSpawnPoint(t){const e=Gu.reduce((o,[l,c,h,u])=>o+Math.hypot(h-l,u-c),0),n=()=>{let o=Math.random()*e;for(const[l,c,h,u]of Gu){const f=Math.hypot(h-l,u-c);if((o-=f)<=0||f===0){const d=Math.random();return new T(l+(h-l)*d,0,c+(u-c)*d)}}return new T(0,0,29)};if(!t)return n();const i=Rn.waves.spawnRadius;let s=n(),a=1/0;for(let o=0;o<4;o++){const l=o===0?s:n(),c=Math.hypot(l.x-t.x,l.z-t.z),h=c<14?1e3-c:Math.abs(c-i);h<a&&(a=h,s=l)}return s}}const My=new T,Sy=new T,wy=new T,by=new T(0,1,0),Ty=new T;function Wu(r,t,e){let n=!1;for(let i=0,s=e.length-1;i<e.length;s=i++){const[a,o]=e[i],[l,c]=e[s];o>t!=c>t&&r<(l-a)*(t-o)/(c-o)+a&&(n=!n)}return n}function Ey(r,t,e,n){const i=n[0]-e[0],s=n[1]-e[1],a=Math.max(0,Math.min(1,((r-e[0])*i+(t-e[1])*s)/(i*i+s*s)));return Math.hypot(r-(e[0]+i*a),t-(e[1]+s*a))}const In=.5,xr=.31,Ay=1.7,Ai=.45;class Ry{constructor(t){this.cooldown=0,this.lastTarget=new T(1e9,0,1e9);const e=t.bounds;this.x0=e.minX,this.z0=e.minZ,this.nx=Math.ceil((e.maxX-e.minX)/In),this.nz=Math.ceil((e.maxZ-e.minZ)/In);const n=this.nx*this.nz;this.floor=new Float32Array(n),this.blocked=new Uint8Array(n),this.dirX=new Int8Array(n),this.dirZ=new Int8Array(n),this.dist=new Int32Array(n),this.queue=new Int32Array(n);const i=t.allColliders(),s=4,a=Math.ceil(this.nx*In/s),o=Math.ceil(this.nz*In/s),l=Array.from({length:a*o},()=>[]);for(const u of i){const f=Math.max(0,Math.floor((u.minX-Ai-this.x0)/s)),d=Math.min(a-1,Math.floor((u.maxX+Ai-this.x0)/s)),m=Math.max(0,Math.floor((u.minZ-Ai-this.z0)/s)),v=Math.min(o-1,Math.floor((u.maxZ+Ai-this.z0)/s));for(let p=m;p<=v;p++)for(let g=f;g<=d;g++)l[p*a+g].push(u)}const c=(u,f)=>l[Math.min(o-1,Math.floor((f-this.z0)/s))*a+Math.min(a-1,Math.floor((u-this.x0)/s))],h=[];for(let u=0;u<this.nz;u++){const f=this.z0+(u+.5)*In;for(let d=0;d<this.nx;d++){const m=this.x0+(d+.5)*In;h.length=0;for(const p of c(m,f))m>=p.minX&&m<=p.maxX&&f>=p.minZ&&f<=p.maxZ&&h.push(p);let v=0;for(let p=!0;p;){p=!1;for(const g of h)g.minY<=v+xr&&g.maxY>v&&(v=g.maxY,p=!0)}this.floor[u*this.nx+d]=v}}for(let u=0;u<this.nz;u++){const f=this.z0+(u+.5)*In;for(let d=0;d<this.nx;d++){const m=this.x0+(d+.5)*In,v=u*this.nx+d,p=this.floor[v];let g=0;for(const _ of c(m,f))if(!(_.maxY<=p+xr||_.minY>=p+Ay)&&m>_.minX-Ai&&m<_.maxX+Ai&&f>_.minZ-Ai&&f<_.maxZ+Ai){g=1;break}this.blocked[v]=g}}}update(t,e){this.cooldown-=t;const n=this.lastTarget.distanceToSquared(e)>1;this.cooldown>0&&!n||this.cooldown>0&&n&&this.cooldown>.1||(this.cooldown=.3,this.lastTarget.copy(e),this.compute(e.x,e.y,e.z))}direction(t,e,n){const i=this.cellX(t),s=this.cellZ(e),a=s*this.nx+i;if(!this.blocked[a]&&this.dist[a]>0)return n.set(this.dirX[a],0,this.dirZ[a]).normalize();if(this.dist[a]===0)return null;let o=-1,l=1/0;for(let u=-2;u<=2;u++)for(let f=-2;f<=2;f++){const d=i+f,m=s+u;if(d<0||m<0||d>=this.nx||m>=this.nz)continue;const v=m*this.nx+d;if(this.blocked[v]||this.dist[v]<0)continue;const p=this.dist[v]+Math.hypot(f,u)*.5;p<l&&(l=p,o=v)}if(o<0)return null;const c=this.x0+(o%this.nx+.5)*In,h=this.z0+((o/this.nx|0)+.5)*In;return n.set(c-t,0,h-e),n.lengthSq()>1e-6?n.normalize():null}cellX(t){return Math.min(this.nx-1,Math.max(0,Math.floor((t-this.x0)/In)))}cellZ(t){return Math.min(this.nz-1,Math.max(0,Math.floor((t-this.z0)/In)))}usable(t,e){return!this.blocked[t]&&Math.abs(this.floor[t]-e)<=.6}compute(t,e,n){const i=this.nx;this.dist.fill(-1);let s=this.cellX(t),a=this.cellZ(n);if(!this.usable(a*i+s,e))t:for(let h=1;h<10;h++)for(let u=-h;u<=h;u++)for(let f=-h;f<=h;f++){const d=s+f,m=a+u;if(!(d<0||m<0||d>=i||m>=this.nz)&&this.usable(m*i+d,e)){s=d,a=m;break t}}let o=0,l=0;const c=a*i+s;for(this.dist[c]=0,this.dirX[c]=0,this.dirZ[c]=0,this.queue[l++]=c;o<l;){const h=this.queue[o++],u=h%i,f=h/i|0,d=this.floor[h];for(let m=-1;m<=1;m++)for(let v=-1;v<=1;v++){if(v===0&&m===0)continue;const p=u+v,g=f+m;if(p<0||g<0||p>=i||g>=this.nz)continue;const _=g*i+p;if(!(this.dist[_]!==-1||this.blocked[_])&&!(Math.abs(this.floor[_]-d)>xr)){if(v!==0&&m!==0){const x=f*i+p,M=g*i+u;if(this.blocked[x]||this.blocked[M]||Math.abs(this.floor[x]-d)>xr||Math.abs(this.floor[M]-d)>xr)continue}this.dist[_]=this.dist[h]+1,this.dirX[_]=-v,this.dirZ[_]=-m,this.queue[l++]=_}}}}}const tn=Rn.camera,Ds=new T,Xu=new T,Bo=new T,Yu=new T;class Cy{constructor(t,e){this.camera=t,this.level=e,this.yaw=0,this.pitch=-.12,this.lastDist=tn.dist,this.orbit=0,this.aiming=!1,this.orbiting=!1,this.curDist=tn.dist,this.curShoulder=tn.shoulder,this.raycaster=new zf,this.raycaster.layers.enableAll()}handleMouse(t,e){this.orbiting?this.orbit-=t*tn.sens*1.6:this.yaw-=t*tn.sens,this.pitch=Be.clamp(this.pitch-e*tn.sens,tn.minPitch,tn.maxPitch)}setAiming(t){this.aiming=t}get isAiming(){return this.aiming}setOrbiting(t){this.orbiting=t}get isOrbiting(){return this.orbiting||Math.abs(this.orbit)>.05}kick(t){this.pitch=Be.clamp(this.pitch+t,tn.minPitch,tn.maxPitch),this.yaw+=(Math.random()-.5)*t*.6}update(t,e){const n=1-Math.exp(-12*t);this.curDist+=((this.aiming?tn.aimDist:tn.dist)-this.curDist)*n,this.curShoulder+=((this.aiming?tn.aimShoulder:tn.shoulder)-this.curShoulder)*n;const i=this.aiming?tn.aimFov:tn.fov;this.camera.fov+=(i-this.camera.fov)*n,this.camera.updateProjectionMatrix(),!this.orbiting&&this.orbit!==0&&(this.orbit=Math.atan2(Math.sin(this.orbit),Math.cos(this.orbit)),this.orbit*=Math.exp(-7*t),Math.abs(this.orbit)<.001&&(this.orbit=0));const s=this.yaw+this.orbit;Ds.copy(e),Ds.y+=tn.height,Xu.set(Math.cos(s),0,-Math.sin(s)),Ds.addScaledVector(Xu,this.curShoulder),Bo.set(Math.sin(s)*Math.cos(this.pitch),-Math.sin(this.pitch),Math.cos(s)*Math.cos(this.pitch)),this.raycaster.set(Ds,Bo),this.raycaster.far=this.curDist+.3;const a=this.raycaster.intersectObjects(this.level.raycastTargets,!1);let o=this.curDist;a.length>0&&(o=Math.max(a[0].distance-.25,.35)),this.lastDist=o,this.camera.position.copy(Ds).addScaledVector(Bo,o),Yu.copy(Ds).addScaledVector(Bo,-8),this.camera.lookAt(Yu)}}const wn=Rn.player,vn=new T,Py=new T(0,1,0),_r=new T;class Iy{constructor(t,e,n){this.input=t,this.camera=e,this.level=n,this.health=new nd(wn.maxHp),this.position=new T(-10,0,-16),this.grounded=!0,this.walkPhase=0,this.deathT=0,this.vy=0,this.sinceDamage=999,this.model=null,this.mixer=null,this.actions=new Map,this.currentAction="",this.finishedAction=null,this.deathPlayed=!1,this.rifleProp=null,this.beardProp=null,this.handBone=null,this.headBone=null,this.mesh=this.buildMesh(),this.health.onDamage(()=>{this.sinceDamage=0}),An.on("shotFired",()=>this.onShot())}attachModel(t){for(const i of[...this.mesh.children])i.visible=!1;const e=td(t.scene),n=new Fn().setFromObject(e).getSize(new T);e.scale.setScalar(n.y>0?wn.height/n.y:.01),e.rotation.y=Math.PI,this.mesh.add(e),this.model=e,this.mixer=new Bf(e);for(const[i,s]of t.clips)this.actions.set(i,this.mixer.clipAction(s));this.mixer.addEventListener("finished",i=>{this.currentAction!=="rifle_fire"||i.action!==this.actions.get("rifle_fire")||(this.finishedAction=i.action,this.currentAction="")}),this.dressUpHero(e),this.play("rifle_idle"),this.groundModel(e)}groundModel(t){if(!this.mixer)return;this.mixer.update(0),this.mesh.updateMatrixWorld(!0);const e=new Fn;if(t.traverse(i=>{i.isSkinnedMesh&&e.expandByObject(i,!0)}),e.isEmpty())return;const n=this.mesh.worldToLocal(new T(0,e.min.y,0)).y;Math.abs(n)>.005&&Math.abs(n)<.15&&(t.position.y-=n,console.info(`[models] герой: стопы на пол (${(-n*100).toFixed(1)} см)`))}dressUpHero(t){const e=Hc().stylize===!0;e&&t.traverse(u=>{const f=u;if(!f.isMesh)return;const d=Array.isArray(f.material)?f.material:[f.material];for(const m of d){const v=m;v.name==="Topmat"?v.color.set(2302759):v.name==="Bottommat"?v.color.set(2898518):v.name==="Hairmat"?v.color.set(3812124):v.name==="Shoesmat"&&v.color.set(7303798)}}),this.headBone=Tu(t,"mixamorigHead"),this.handBone=Tu(t,"mixamorigRightHand");const n=new Set;t.traverse(u=>{const f=u;f.isSkinnedMesh&&f.skeleton&&f.skeleton.bones.forEach(d=>n.add(d))});const i=(u,f,d,m)=>{const v=[];t.traverse(p=>{p.isBone&&p.name===u&&v.push(p)});for(const p of v){if(!n.has(p))continue;const g=p.children.find(C=>C.isBone&&C.name===f&&C.position.lengthSq()>1e-6);if(!g)continue;const _=p.getWorldScale(new T).y||1,x=g.position.clone(),M=x.length(),F=new Ot(new de(d/_,d*.88/_,M*1.06,10),m);F.quaternion.setFromUnitVectors(new T(0,1,0),x.clone().normalize()),F.position.copy(x).multiplyScalar(.5),F.castShadow=!0,p.add(F);return}};if(e){const u=new Ht({color:2042434,roughness:.85});i("mixamorigLeftLeg","mixamorigLeftFoot",.078,u),i("mixamorigRightLeg","mixamorigRightFoot",.078,u);const f=new Ht({map:this.makeTattooTexture(),roughness:.8});i("mixamorigLeftForeArm","mixamorigLeftHand",.047,f),i("mixamorigRightForeArm","mixamorigRightHand",.047,f)}if(e&&this.headBone){const u=this.headBone,f=new Ot(new hn(.055,10,8),new Ht({color:4863524,roughness:.95}));f.castShadow=!0,this.mesh.updateWorldMatrix(!0,!0);const d=this.mesh.getWorldQuaternion(new be).invert().multiply(u.getWorldQuaternion(new be)),m=_=>{const x=[new T(1,0,0),new T(-1,0,0),new T(0,1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1)];let M=x[0],F=-2;for(const C of x){const I=C.clone().applyQuaternion(d).dot(_);I>F&&(F=I,M=C)}return M},v=m(new T(0,0,-1)),p=m(new T(0,1,0)),g=u.getWorldScale(new T).y||1;f.scale.set(.8/g,.55/g,.6/g),f.position.copy(v).multiplyScalar(.055/g).addScaledVector(p,.025/g),u.add(f),this.beardProp=f}const s=new Ae,a=new Ht({color:2237738,roughness:.45,metalness:.6}),o=new Ot(new Ft(.04,.07,.34),a);s.add(o);const l=new Ot(new de(.013,.013,.28,8),a);l.rotation.x=Math.PI/2,l.position.set(0,.016,-.29),s.add(l);const c=new Ot(new Ft(.035,.085,.14),new Ht({color:3812380,roughness:.8}));c.position.set(0,-.015,.2),s.add(c),s.traverse(u=>{u.castShadow=!0});const h=new xe;h.position.set(0,.016,-.43),s.add(h),s.visible=!!this.handBone,this.mesh.add(s),this.rifleProp=s,this.handBone&&(this.muzzleAnchor=h)}updateProps(){this.model&&this.handBone&&this.rifleProp&&(this.handBone.getWorldPosition(_r),this.mesh.worldToLocal(_r),this.rifleProp.position.set(_r.x,_r.y+.02,_r.z-.1),this.rifleProp.rotation.x=this.camera.isAiming?Be.clamp(this.camera.pitch,-.8,.8):0)}play(t,e=.2,n=!1){if(!this.mixer||this.currentAction===t)return;const i=this.actions.get(t);if(!i)return;const s=this.actions.get(this.currentAction)??this.finishedAction??void 0;this.finishedAction=null,i.reset(),n?(i.setLoop(Sr,1),i.clampWhenFinished=!0):i.setLoop(xc,1/0),i.play(),s&&s!==i&&s.crossFadeTo(i,e,!1),this.currentAction=t}onShot(){if(!this.mixer||!this.grounded||this.currentAction!=="rifle_idle"&&this.currentAction!=="rifle_fire")return;const t=this.actions.get("rifle_fire");if(!t)return;const e=this.currentAction!=="rifle_fire"?this.actions.get(this.currentAction):void 0;t.reset().setLoop(Sr,1),t.clampWhenFinished=!0,t.play(),e&&e.crossFadeTo(t,.06,!1),this.currentAction="rifle_fire"}buildMesh(){const t=new Ae,e=(m,v=.8)=>new Ht({color:m,roughness:v}),n=e(14264454),i=e(2832990),s=e(1513500,.9),a=e(4600607,.95),o=(m,v,p,g,_,x)=>{const M=new Ot(v,p);return M.position.set(g,_,x),M.castShadow=!0,m.add(M),M},l=[];for(const m of[-1,1]){const v=new Ae;v.position.set(m*.11,.86,0),o(v,new Ft(.17,.72,.2),i,0,-.36,0),o(v,new Ft(.2,.05,.37),e(15263458,.6),0,-.835,-.045),o(v,new Ft(.19,.1,.3),e(1315862,.5),0,-.76,0),o(v,new Ft(.18,.08,.12),e(9276816,.7),0,-.775,-.155),t.add(v),l.push(v)}[this.legL,this.legR]=l,o(t,new Ft(.5,.62,.27),s,0,1.16,0);const c=new Ot(new en(.2,.24),new Ht({map:this.makePrintTexture(),roughness:.9}));c.position.set(0,1.2,-.137),c.rotation.y=Math.PI,t.add(c);const h=new Ot(new sr(.095,.011,6,16),e(789516,.6));h.position.set(0,1.46,-.02),h.rotation.x=Math.PI/2-.3,t.add(h);const u=new Ht({map:this.makeTattooTexture(),roughness:.85}),f=m=>{const v=new Ae;return v.position.set(m*.3,1.42,0),o(v,new Ft(.15,.2,.22),s,0,-.06,0),o(v,new de(.06,.055,.42,8),u,m*.01,-.37,0),t.add(v),v};this.armL=f(-1),this.armR=f(1),o(this.armR,new Ft(.07,.1,.72),e(2237738,.4),0,-.34,-.28),this.muzzleAnchor=new xe,this.muzzleAnchor.position.set(0,-.34,-.66),this.armR.add(this.muzzleAnchor);const d=new Ht({map:this.makeFaceTexture(),roughness:.85});return o(t,new de(.07,.08,.1,8),n,0,1.5,0),o(t,new Ft(.26,.3,.24),[n,n,a,n,a,d],0,1.66,0),o(t,new Ft(.27,.1,.25),a,0,1.82,.01),o(t,new Ft(.24,.09,.05),e(7031347,.95),0,1.54,-.13),t}makeFaceTexture(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#d9a886",e.fillRect(0,0,128,128),e.fillStyle="#46331f",e.fillRect(0,0,128,18),e.fillRect(0,18,9,46),e.fillRect(119,18,9,46),e.fillStyle="#4a3826",e.fillRect(28,40,26,6),e.fillRect(74,40,26,6),e.fillStyle="#f2ede6",e.fillRect(32,52,20,10),e.fillRect(76,52,20,10),e.fillStyle="#6c8193",e.fillRect(38,52,9,10),e.fillRect(82,52,9,10),e.fillStyle="#1b1b1b",e.fillRect(41,55,4,5),e.fillRect(85,55,4,5),e.fillStyle="rgba(90,55,30,0.25)",e.fillRect(60,58,8,22),e.fillStyle="#6b4a33",e.fillRect(6,86,116,42),e.fillRect(0,64,11,30),e.fillRect(117,64,11,30),e.fillStyle="#4e3323",e.fillRect(52,98,24,5);const n=new qn(t);return n.colorSpace=ye,n.magFilter=cn,n}makeTattooTexture(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#cfa07e",e.fillRect(0,0,128,128),e.strokeStyle="rgba(38,52,72,0.9)";for(let i=0;i<26;i++)e.lineWidth=2+Math.random()*2.5,e.beginPath(),e.arc(Math.random()*128,Math.random()*128,5+Math.random()*16,0,1+Math.random()*4.5),e.stroke();e.fillStyle="rgba(38,52,72,0.75)";for(let i=0;i<6;i++)e.beginPath(),e.ellipse(Math.random()*128,Math.random()*128,3+Math.random()*6,8+Math.random()*14,Math.random()*Math.PI,0,Math.PI*2),e.fill();e.strokeStyle="rgba(38,52,72,0.85)",e.lineWidth=3,e.beginPath(),e.moveTo(0,30),e.lineTo(128,24),e.stroke(),e.beginPath(),e.moveTo(0,92),e.lineTo(128,98),e.stroke();const n=new qn(t);return n.colorSpace=ye,n.wrapS=gn,n.wrapT=gn,n}makePrintTexture(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d");e.fillStyle="#17181c",e.fillRect(0,0,64,64),e.fillStyle="#2a2d33",e.fillRect(10,6,44,52),e.fillStyle="#e8e8e8",e.beginPath(),e.arc(32,16,3,0,Math.PI*2),e.fill(),e.fillStyle="rgba(230,230,230,0.7)",e.fillRect(20,28,24,2),e.fillStyle="#dcdcdc",e.fillRect(26,40,3,12),e.fillRect(35,40,3,12);const n=new qn(t);return n.colorSpace=ye,n.magFilter=cn,n}muzzleWorld(t){return this.muzzleAnchor.getWorldPosition(t)}update(t,e=!1){vn.set(0,0,0),this.input.isDown("KeyW")&&(vn.z-=1),this.input.isDown("KeyS")&&(vn.z+=1),this.input.isDown("KeyA")&&(vn.x-=1),this.input.isDown("KeyD")&&(vn.x+=1),vn.x+=this.input.touchMove.x,vn.z+=this.input.touchMove.z;const n=vn.lengthSq();n>1&&vn.normalize(),n>1e-4?vn.applyAxisAngle(Py,this.camera.yaw):vn.set(0,0,0);const i=this.camera.isAiming;let s=i?wn.aimSpeed:this.input.isDown("ShiftLeft")?wn.sprintSpeed:wn.speed;this.level.isInWater(this.position.x,this.position.z)&&(s*=wn.waterSlow),this.position.x+=vn.x*s*t,this.position.z+=vn.z*s*t,this.level.resolveCapsule(this.position,wn.radius,wn.height),this.input.wasPressed("Space")&&this.grounded&&(this.vy=wn.jumpSpeed,this.grounded=!1),this.vy-=wn.gravity*t,this.position.y+=this.vy*t;const a=this.level.groundHeightAt(this.position.x,this.position.z,Math.max(this.position.y,0));this.position.y<=a&&this.vy<=0?(this.position.y=a,this.vy=0,this.grounded=!0):this.position.y>a+.02&&(this.grounded=!1),this.sinceDamage+=t,this.sinceDamage>wn.regenDelay&&!this.health.isDead&&this.health.heal(wn.regenRate*t);const o=vn.lengthSq()>0,l=o&&this.grounded;l&&(this.walkPhase+=t*s*2.1);const c=l?Math.sin(this.walkPhase)*.55:0,h=1-Math.exp(-14*t);this.legL.rotation.x+=(c-this.legL.rotation.x)*h,this.legR.rotation.x+=(-c-this.legR.rotation.x)*h,this.armL.rotation.x+=(-c*.5-this.armL.rotation.x)*h;const u=i?Be.clamp(this.camera.pitch,-.8,.8):c*.15-.05;if(this.armR.rotation.x+=(u-this.armR.rotation.x)*h,this.model&&this.mixer){let f;this.grounded?e?f="rifle_reload":o?f=s>wn.speed+.5?"rifle_run":"rifle_walk":f="rifle_idle":f="jump",this.currentAction==="rifle_fire"&&f==="rifle_idle"||this.play(f,.22,f==="jump"),this.mixer.update(t)}this.mesh.position.copy(this.position),this.mesh.rotation.y=this.camera.yaw,this.updateProps()}updateDeath(t){if(this.deathT+=t,this.model&&this.mixer){if(!this.deathPlayed){this.deathPlayed=!0;const e=this.actions.get("death");if(e){const n=this.actions.get(this.currentAction)??this.finishedAction??void 0;this.finishedAction=null,e.reset().setLoop(Sr,1),e.clampWhenFinished=!0,e.play(),n&&n!==e&&n.crossFadeTo(e,.15,!1),this.currentAction="death"}}this.mixer.update(t),this.updateProps()}else this.mesh.rotation.x=-Math.min(this.deathT/.6,1)*1.45}tickIdle(t){var e;(e=this.mixer)==null||e.update(t),this.updateProps()}reset(){this.position.set(-10,0,-16),this.vy=0,this.grounded=!0,this.sinceDamage=999,this.walkPhase=0,this.deathT=0,this.deathPlayed=!1,this.mesh.rotation.x=0,this.mixer&&(this.mixer.stopAllAction(),this.currentAction="",this.finishedAction=null,this.play("rifle_idle")),this.health.reset()}}const Ln=Rn.weapon,Ri=new T,xl=new T,Us=new T;class Ly{constructor(t,e,n,i){this.effects=t,this.level=e,this.sound=i,this.mag=Ln.magSize,this.reloading=!1,this.reloadLeft=0,this.cooldown=0,this.raycaster=new zf,this.raycaster.layers.enableAll(),this.flash=new Br(16756838,0,9,2),n.add(this.flash)}update(t,e,n,i,s,a){if(this.cooldown=Math.max(0,this.cooldown-t),this.flash.intensity*=Math.exp(-30*t),this.reloading){this.reloadLeft-=t,this.reloadLeft<=0&&(this.reloading=!1,this.mag=Ln.magSize);return}if(n&&this.mag<Ln.magSize||this.mag===0){this.startReload();return}e&&this.cooldown<=0&&this.shoot(i,s,a)}shoot(t,e,n){if(this.mag<=0||this.reloading)return;this.cooldown=Ln.fireInterval,this.mag--;const i=t.camera;i.getWorldDirection(Ri);const s=t.isAiming?Ln.spreadAim:Ln.spreadHip;Ri.x+=(Math.random()-.5)*2*s,Ri.y+=(Math.random()-.5)*2*s,Ri.z+=(Math.random()-.5)*2*s,Ri.normalize(),xl.copy(i.position).addScaledVector(Ri,t.lastDist+.2);const a=[...this.level.raycastTargets];for(const l of n)l.isDead||a.push(...l.hitMeshes);this.raycaster.set(xl,Ri),this.raycaster.far=Ln.range;const o=this.raycaster.intersectObjects(a,!1);if(o.length>0){const l=o[0];Us.copy(l.point);const c=l.object.userData.zombie;c?(c.health.damage(Ln.damage),this.effects.blood(Us)):l.object.userData.water?this.effects.splash(Us):this.effects.impact(Us)}else Us.copy(xl).addScaledVector(Ri,Ln.range);this.effects.tracer(e,Us),this.flash.position.copy(e),this.flash.intensity=60,this.sound.shot(),An.emit("shotFired"),t.kick(Ln.recoil)}startReload(){this.reloading=!0,this.reloadLeft=Ln.reloadTime,this.sound.reload()}reset(){this.mag=Ln.magSize,this.reloading=!1,this.cooldown=0}}const Ci=Rn.waves;class Dy{constructor(t,e,n){this.scene=t,this.level=e,this.flow=n,this.zombies=[],this.wave=0,this.score=0,this.kills=0,this.toSpawn=0,this.spawnTimer=0,this.intermission=0,this.active=!1,this.lastPlayer=new T(-10,0,-16)}startGame(){this.active=!0,this.wave=0,this.score=0,this.kills=0,this.intermission=Ci.firstDelay}get remainingThreat(){let t=0;for(const e of this.zombies)e.isDead||t++;return t+this.toSpawn}update(t,e,n){if(this.active){this.lastPlayer.copy(e),n&&this.flow.update(t,e),this.intermission>0?(this.intermission-=t,this.intermission<=0&&this.startWave()):this.toSpawn>0&&(this.spawnTimer-=t,this.spawnTimer<=0&&this.remainingThreat-this.toSpawn<Ci.maxAlive&&(this.spawnTimer=Ci.spawnInterval,this.spawnZombie(),this.toSpawn--));for(let i=this.zombies.length-1;i>=0;i--){const s=this.zombies[i];s.update(t,e,this.zombies,n),s.expired&&(s.dispose(this.scene),this.zombies.splice(i,1))}n&&this.wave>0&&this.toSpawn===0&&this.intermission<=0&&this.zombies.every(i=>i.isDead)&&(this.score+=Ci.clearBonus,An.emit("waveCleared",this.wave),this.intermission=Ci.intermission)}}startWave(){this.wave++,this.toSpawn=Ci.baseCount+this.wave*Ci.perWave,this.spawnTimer=0,An.emit("waveStarted",this.wave,this.toSpawn)}spawnZombie(){const t=new la(this.level.randomSpawnPoint(this.lastPlayer),this.wave,this.level,this.flow);t.health.onDeath(()=>{this.kills++,this.score+=Ci.killScore+this.wave*2,An.emit("zombieKilled",t.position.x,t.position.y,t.position.z)}),this.scene.add(t.mesh),this.zombies.push(t)}reset(){for(const t of this.zombies)t.dispose(this.scene);this.zombies=[],this.active=!1,this.wave=0,this.toSpawn=0,this.intermission=0}}const _l=Rn.pickups;class Uy{constructor(t,e){this.scene=t,this.sound=e,this.list=[]}maybeDrop(t,e,n){Math.random()>_l.dropChance||this.drop(t,e,n)}drop(t,e,n){const i=new Ae,s=new Ot(new Ft(.32,.32,.32),new Ht({color:15921386,roughness:.5}));s.castShadow=!0,i.add(s);const a=new Ht({color:13777711,emissive:13777711,emissiveIntensity:.55}),o=new Ot(new Ft(.2,.07,.34),a),l=new Ot(new Ft(.07,.2,.34),a);i.add(o,l),i.position.set(t,e+.45,n),this.scene.add(i),this.list.push({mesh:i,ttl:_l.lifetime,t:Math.random()*Math.PI*2,baseY:e})}update(t,e,n){for(let i=this.list.length-1;i>=0;i--){const s=this.list[i];if(s.ttl-=t,s.t+=t,s.mesh.rotation.y+=t*2,s.mesh.position.y=s.baseY+.45+Math.sin(s.t*3)*.08,s.ttl<3&&(s.mesh.visible=Math.sin(s.ttl*12)>-.4),Math.hypot(e.x-s.mesh.position.x,e.z-s.mesh.position.z)<1.15&&Math.abs(e.y-s.baseY)<1&&n.current<n.max&&!n.isDead){n.heal(_l.healAmount),this.sound.pickup(),this.remove(i);continue}s.ttl<=0&&this.remove(i)}}remove(t){const e=this.list[t];this.scene.remove(e.mesh),e.mesh.traverse(n=>{const i=n;i.geometry&&i.geometry.dispose(),i.material&&(Array.isArray(i.material)?i.material:[i.material]).forEach(s=>s.dispose())}),this.list.splice(t,1)}reset(){for(let t=this.list.length-1;t>=0;t--)this.remove(t)}}class Ny{constructor(){this.el={crosshair:document.getElementById("crosshair"),hpFill:document.getElementById("hp-fill"),hpText:document.getElementById("hp-text"),ammo:document.getElementById("ammo"),wave:document.getElementById("wave"),score:document.getElementById("score"),banner:document.getElementById("banner"),vignette:document.getElementById("vignette"),overlay:document.getElementById("overlay"),overlayTitle:document.getElementById("overlay-title"),overlaySub:document.getElementById("overlay-sub"),overlayHint:document.getElementById("overlay-hint"),keys:document.getElementById("keys")},this.keysHidden=!1,this.touchMode=!1,this.mode=null,this.bannerTimer=0,this.hurt=0,this.lastText=new Map,An.on("playerDamaged",()=>{this.hurt=Math.min(this.hurt+.7,1)}),An.on("waveStarted",(t,e)=>this.showBanner(`ВОЛНА ${t}`,`зомби: ${e}`)),An.on("waveCleared",()=>this.showBanner("ВОЛНА ЗАЧИЩЕНА",`бонус +${Rn.waves.clearBonus} · лечение +${Rn.waves.clearHeal} HP`))}toggleKeys(){this.keysHidden=!this.keysHidden}get overlayMode(){return this.mode}update(t,e){this.bannerTimer>0&&(this.bannerTimer-=t,this.bannerTimer<=0&&this.el.banner.classList.remove("show")),this.hurt=Math.max(0,this.hurt-this.hurt*3*t);const n=e.hp/e.maxHp<.3?.25:0;this.el.vignette.style.opacity=String(Math.min(this.hurt*.9+n,1)),this.setText(this.el.hpText,String(Math.ceil(e.hp))),this.el.hpFill.style.width=`${Math.max(e.hp,0)/e.maxHp*100}%`,this.el.hpFill.classList.toggle("low",e.hp/e.maxHp<.35),this.setText(this.el.ammo,e.reloading?"ПЕРЕЗАРЯДКА…":`${e.mag} / ∞`),this.el.ammo.classList.toggle("reloading",e.reloading),this.setText(this.el.wave,e.wave>0?`ВОЛНА ${e.wave} · ЗОМБИ ${e.threat}`:"ВОЛНА —"),this.setText(this.el.score,`СЧЁТ ${e.score}`),this.el.crosshair.classList.toggle("aiming",e.aiming),this.el.crosshair.classList.toggle("hidden",!e.inGame),this.el.keys.classList.toggle("hidden",!e.inGame||this.keysHidden||this.touchMode)}showBanner(t,e){this.el.banner.innerHTML=`${t}<small>${e}</small>`,this.el.banner.classList.add("show"),this.bannerTimer=2.2}showOverlay(t,e){if(this.mode===t)return;this.mode=t,this.el.overlay.classList.remove("hidden"),this.el.overlay.classList.toggle("start",t==="start");const n=this.touchMode?"Коснитесь":"Кликните";t==="start"?(this.el.overlayTitle.textContent="НОЧНАЯ СМЕНА",this.el.overlaySub.textContent="Термы «Баден-Баден» · Уктус — прототип",this.el.overlayHint.textContent=`${n}, чтобы начать`):t==="pause"?(this.el.overlayTitle.textContent="ПАУЗА",this.el.overlaySub.textContent=e?`Волна ${e.wave} · счёт ${e.score} · зомби убито ${e.kills??0}`:"Мышь освобождена",this.el.overlayHint.textContent=`${n}, чтобы продолжить`):(this.el.overlayTitle.textContent="ВЫ ПОГИБЛИ",this.el.overlaySub.textContent=e?`Счёт: ${e.score} · дожили до волны ${e.wave}`:"",this.el.overlayHint.textContent=`${n}, чтобы начать заново`)}hideOverlay(){this.mode=null,this.el.overlay.classList.add("hidden")}setText(t,e){this.lastText.get(t)!==e&&(this.lastText.set(t,e),t.textContent=e)}}const yr=50,qu=2.4;class ju{constructor(t){this.input=t,this.joyTouch=-1,this.joyOrigin={x:0,y:0},this.lookTouch=-1,this.lookLast={x:0,y:0},document.body.classList.add("touch"),this.buildDom(),this.rewriteHints()}buildDom(){const t=document.getElementById("hud"),e=document.createElement("div");e.id="touch-ui",e.innerHTML=`
      <div id="look-zone"></div>
      <div id="joy-zone">
        <div id="joy-base"></div>
        <div id="joy-stick"></div>
      </div>
      <div class="tbtn" id="btn-fire">ОГОНЬ</div>
      <div class="tbtn" id="btn-aim">ПРИЦЕЛ</div>
      <div class="tbtn" id="btn-jump">ПРЫЖОК</div>
      <div class="tbtn" id="btn-reload">R</div>
      <div class="tbtn" id="btn-look">ОБЗОР</div>
    `,t.insertBefore(e,t.firstChild),this.joyBase=document.getElementById("joy-base"),this.joyStick=document.getElementById("joy-stick");const n=document.getElementById("joy-zone"),i=document.getElementById("look-zone"),s={passive:!1};n.addEventListener("touchstart",c=>{c.preventDefault();for(const h of Array.from(c.changedTouches))this.joyTouch===-1&&(this.joyTouch=h.identifier,this.joyOrigin={x:h.clientX,y:h.clientY},this.showJoy(h.clientX,h.clientY,h.clientX,h.clientY))},s),n.addEventListener("touchmove",c=>{c.preventDefault();for(const h of Array.from(c.changedTouches)){if(h.identifier!==this.joyTouch)continue;let u=h.clientX-this.joyOrigin.x,f=h.clientY-this.joyOrigin.y;const d=Math.hypot(u,f);d>yr&&(u*=yr/d,f*=yr/d),this.input.touchMove.x=u/yr,this.input.touchMove.z=f/yr,this.showJoy(this.joyOrigin.x,this.joyOrigin.y,this.joyOrigin.x+u,this.joyOrigin.y+f)}},s);const a=c=>{for(const h of Array.from(c.changedTouches))h.identifier===this.joyTouch&&(this.joyTouch=-1,this.input.touchMove.x=0,this.input.touchMove.z=0,this.joyBase.style.display="none",this.joyStick.style.display="none")};n.addEventListener("touchend",a),n.addEventListener("touchcancel",a),i.addEventListener("touchstart",c=>{c.preventDefault();for(const h of Array.from(c.changedTouches))this.lookTouch===-1&&(this.lookTouch=h.identifier,this.lookLast={x:h.clientX,y:h.clientY})},s),i.addEventListener("touchmove",c=>{c.preventDefault();for(const h of Array.from(c.changedTouches))h.identifier===this.lookTouch&&(this.input.mouseDX+=(h.clientX-this.lookLast.x)*qu,this.input.mouseDY+=(h.clientY-this.lookLast.y)*qu,this.lookLast={x:h.clientX,y:h.clientY})},s);const o=c=>{for(const h of Array.from(c.changedTouches))h.identifier===this.lookTouch&&(this.lookTouch=-1)};i.addEventListener("touchend",o),i.addEventListener("touchcancel",o);const l=document.getElementById("btn-fire");l.addEventListener("touchstart",c=>{c.preventDefault(),this.setOrbit(!1),this.input.fireHeld=!0},s),l.addEventListener("touchend",()=>{this.input.fireHeld=!1}),l.addEventListener("touchcancel",()=>{this.input.fireHeld=!1}),this.aimBtn=document.getElementById("btn-aim"),this.aimBtn.addEventListener("touchstart",c=>{c.preventDefault(),this.setOrbit(!1),this.input.aimHeld=!this.input.aimHeld,this.aimBtn.classList.toggle("on",this.input.aimHeld)},s),this.lookBtn=document.getElementById("btn-look"),this.lookBtn.addEventListener("touchstart",c=>{c.preventDefault(),!this.input.orbitToggle&&this.input.aimHeld&&(this.input.aimHeld=!1,this.aimBtn.classList.remove("on")),this.setOrbit(!this.input.orbitToggle)},s),document.getElementById("btn-jump").addEventListener("touchstart",c=>{c.preventDefault(),this.input.press("Space")},s),document.getElementById("btn-reload").addEventListener("touchstart",c=>{c.preventDefault(),this.input.press("KeyR")},s)}setOrbit(t){this.input.orbitToggle=t,this.lookBtn.classList.toggle("on",t)}resetToggles(){this.input.aimHeld=!1,this.aimBtn.classList.remove("on"),this.setOrbit(!1)}showJoy(t,e,n,i){this.joyBase.style.display="block",this.joyStick.style.display="block",this.joyBase.style.left=`${t}px`,this.joyBase.style.top=`${e}px`,this.joyStick.style.left=`${n}px`,this.joyStick.style.top=`${i}px`}rewriteHints(){const t=document.getElementById("overlay-controls");t&&(t.innerHTML="Левая половина — джойстик · свайп справа — камера<br />кнопки: ОГОНЬ · ПРИЦЕЛ · ПРЫЖОК · R<br />ОБЗОР — включить и свайпом облететь героя, ещё раз — камера за спину")}}const Fy=900;class qc{constructor(t){this.scene=new wf,this.sound=new Qx,this.hud=new Ny,this.state="menu",this.debug=new URLSearchParams(location.search).has("debug"),this.touchMode=qc.detectTouch(),this.touch=null,this.clock=new kx,this.muzzleTmp=new T,this.groanTimer=2,this.freePause=!1,this.res={max:1,cur:1,frames:0,time:0,good:0},this.shadowFrame=0,this.renderer=new F1({antialias:!0}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.res.max=this.res.cur=Math.min(window.devicePixelRatio,this.touchMode?1.5:2),this.renderer.setPixelRatio(this.res.cur),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=hc,this.renderer.shadowMap.autoUpdate=!1,this.renderer.toneMapping=Zu,this.renderer.toneMappingExposure=Xn.exposure,t.appendChild(this.renderer.domElement),this.scene.background=new Tt(Xn.fog),this.scene.fog=new Ac(Xn.fog,Xn.fogNear,Xn.fogFar);const e=new ln(70,window.innerWidth/window.innerHeight,.1,200);e.layers.enable(Jr),this.input=new Jx(this.renderer.domElement),this.level=new yy(this.touchMode),this.level.applyEnvironment(this.renderer),this.scene.add(this.level.group),this.camera=new Cy(e,this.level),this.player=new Iy(this.input,this.camera,this.level),this.scene.add(this.player.mesh),this.effects=new sc(this.scene),this.pickups=new Uy(this.scene,this.sound),this.weapon=new Ly(this.effects,this.level,this.scene,this.sound),this.manager=new Dy(this.scene,this.level,new Ry(this.level)),An.on("playerDamaged",n=>{this.state==="playing"&&!this.player.health.isDead&&(this.player.health.damage(n),this.sound.bite())}),An.on("waveStarted",()=>this.sound.sting()),An.on("zombieKilled",(n,i,s)=>{this.effects.poof(new T(n,i+1,s)),this.pickups.maybeDrop(n,i,s)}),An.on("waveCleared",()=>this.player.health.heal(Rn.waves.clearHeal)),this.player.health.onDeath(()=>this.onGameOver()),window.addEventListener("resize",()=>{e.aspect=window.innerWidth/window.innerHeight,e.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight),this.level.onResize(this.renderer.getPixelRatio())}),document.getElementById("overlay").addEventListener("click",()=>this.onOverlayClick()),new G_,this.setupMouseButton(),this.hud.touchMode=this.touchMode,this.touchMode?this.touch=new ju(this.input):window.addEventListener("touchstart",()=>this.switchToTouch(),{once:!0,passive:!0}),this.hud.showOverlay("start"),this.renderer.setAnimationLoop(()=>this.tick()),this.loadModels()}static detectTouch(){const t=new URLSearchParams(location.search).get("touch");return t!==null?t!=="0":window.matchMedia("(pointer: coarse)").matches}switchToTouch(){this.touchMode||(this.touchMode=!0,this.hud.touchMode=!0,document.pointerLockElement&&document.exitPointerLock(),this.touch=new ju(this.input),this.hud.overlayMode==="start"&&(this.hud.hideOverlay(),this.hud.showOverlay("start")))}setupMouseButton(){const t=document.getElementById("btn-mouse");if(!t)return;const e=()=>{t.textContent=`МЫШЬ: ${this.input.preferFree?"БЕЗ ЗАХВАТА":"С ЗАХВАТОМ"} ▸`};t.addEventListener("click",n=>{n.stopPropagation(),this.input.setPreferFree(!this.input.preferFree),this.state==="playing"&&(this.freePause=!0),e()}),e()}async loadModels(){const t=Hc(),[e,n]=await Promise.all([Eu(t.model,t.anims),Eu("models/zombie.fbx",{z_idle:"models/z_idle.fbx",z_walk:"models/z_walk.fbx",z_run:"models/z_run.fbx",z_attack:"models/z_attack.fbx",z_death:"models/z_death.fbx",z_spawn:"models/z_spawn.fbx"})]);e&&this.player.attachModel(e),n&&(la.asset=n),console.log(`[models] герой: ${!!e} · зомби: ${!!n}`)}onOverlayClick(){this.sound.ensure(),this.state==="menu"?this.startGame():this.state==="gameover"?(this.manager.reset(),this.effects.clear(),this.pickups.reset(),this.startGame()):(this.freePause=!1,this.input.requestLock(),this.hud.hideOverlay())}startGame(){var t;this.state="playing",this.freePause=!1,this.player.reset(),this.weapon.reset(),this.manager.startGame(),(t=this.touch)==null||t.resetToggles(),this.hud.hideOverlay(),!this.debug&&!this.touchMode&&this.input.requestLock()}onGameOver(){this.state="gameover",this.sound.death(),document.exitPointerLock(),this.hud.showOverlay("gameover",{score:this.manager.score,wave:this.manager.wave})}updateGroans(t){if(this.groanTimer-=t,this.groanTimer>0)return;this.groanTimer=1.2+Math.random()*2.5;const e=this.manager.zombies.filter(s=>!s.isDead);if(e.length===0)return;const i=e[Math.floor(Math.random()*e.length)].position.distanceTo(this.player.position);i<45&&this.sound.groan(Math.max(.15,1-i/45))}adaptResolution(t){const e=this.res;if(this.debug||t>.25){e.frames=0,e.time=0;return}if(e.frames++,e.time+=t,e.time<2)return;const n=e.frames/e.time;e.frames=0,e.time=0;let i=e.cur;n<48&&e.cur>.6?(i=Math.max(.6,e.cur-.15),e.good=0):n>57&&e.cur<e.max?++e.good>=3&&(i=Math.min(e.max,e.cur+.15),e.good=0):e.good=0,i!==e.cur&&(e.cur=+i.toFixed(2),this.renderer.setPixelRatio(e.cur),this.renderer.setSize(window.innerWidth,window.innerHeight),this.level.onResize(e.cur))}tick(){const t=this.clock.getDelta(),e=Math.min(t,.05);this.adaptResolution(t);const n=this.state==="playing";n&&this.input.freeMouse&&this.input.wasPressed("Escape")&&(this.freePause=!0);const i=n&&!this.debug&&!this.touchMode&&(this.input.freeMouse?this.freePause:!this.input.locked);if((!n||i)&&this.camera.setOrbiting(!1),n&&!i){this.hud.overlayMode==="pause"&&this.hud.hideOverlay(),this.camera.setOrbiting(this.input.isDown("KeyC")||this.input.orbitToggle),this.input.wasPressed("KeyH")&&this.hud.toggleKeys(),this.camera.handleMouse(this.input.mouseDX+this.input.edgeTurn()*Fy*e,this.input.mouseDY);const s=this.camera.isOrbiting;this.camera.setAiming(this.input.aimHeld&&!s),this.player.update(e,this.weapon.reloading),this.weapon.update(e,this.input.fireHeld&&!s,this.input.wasPressed("KeyR"),this.camera,this.player.muzzleWorld(this.muzzleTmp),this.manager.zombies),this.manager.update(e,this.player.position,!this.player.health.isDead),this.pickups.update(e,this.player.position,this.player.health),this.updateGroans(e)}else this.state==="gameover"?(this.player.updateDeath(e),this.manager.update(e,this.player.position,!1)):i?(this.player.tickIdle(e),this.hud.showOverlay("pause",{score:this.manager.score,wave:this.manager.wave,kills:this.manager.kills})):this.state==="menu"&&this.player.tickIdle(e);this.camera.update(e,this.player.position),this.effects.update(e),this.level.update(this.clock.elapsedTime,this.player.position),this.hud.update(e,{hp:this.player.health.current,maxHp:this.player.health.max,mag:this.weapon.mag,reloading:this.weapon.reloading,wave:this.manager.wave,score:this.manager.score,threat:this.manager.remainingThreat,aiming:this.camera.isAiming,inGame:n&&!i}),this.input.endFrame(),this.shadowFrame++&1||(this.renderer.shadowMap.needsUpdate=!0),this.renderer.render(this.scene,this.camera.camera)}debugShoot(){this.weapon.shoot(this.camera,this.player.muzzleWorld(this.muzzleTmp),this.manager.zombies)}}const Oy=new qc(document.getElementById("app"));window.__game=Oy;
