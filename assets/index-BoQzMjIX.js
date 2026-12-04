(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Cl="166",Df=0,Mc=1,Uf=2,Pl=1,Nf=2,Jn=3,wi=0,Je=1,Ee=2,Mi=0,Ss=1,Sc=2,wc=3,bc=4,Ff=5,Bi=100,Of=101,Bf=102,kf=103,zf=104,Hf=200,Vf=201,Gf=202,Wf=203,za=204,Ha=205,Xf=206,Yf=207,qf=208,jf=209,Zf=210,$f=211,Kf=212,Jf=213,Qf=214,td=0,ed=1,nd=2,co=3,id=4,sd=5,rd=6,od=7,Io=0,ad=1,ld=2,Si=0,cd=1,hd=2,ud=3,fu=4,fd=5,dd=6,pd=7,Tc="attached",md="detached",du=300,Ts=301,Es=302,ho=303,Va=304,Lo=306,on=1e3,Qn=1001,Ga=1002,Ke=1003,gd=1004,Sr=1005,bn=1006,qo=1007,ti=1008,si=1009,pu=1010,mu=1011,ar=1012,Il=1013,zi=1014,Fn=1015,Ds=1016,Ll=1017,Dl=1018,As=1020,gu=35902,vu=1021,xu=1022,mn=1023,_u=1024,yu=1025,ws=1026,Rs=1027,Ul=1028,Nl=1029,Mu=1030,Fl=1031,Ol=1033,io=33776,so=33777,ro=33778,oo=33779,Wa=35840,Xa=35841,Ya=35842,qa=35843,ja=36196,Za=37492,$a=37496,Ka=37808,Ja=37809,Qa=37810,tl=37811,el=37812,nl=37813,il=37814,sl=37815,rl=37816,ol=37817,al=37818,ll=37819,cl=37820,hl=37821,ao=36492,ul=36494,fl=36495,Su=36283,dl=36284,pl=36285,ml=36286,Js=2200,Bl=2201,vd=2202,uo=2300,gl=2301,jo=2302,vs=2400,xs=2401,fo=2402,kl=2500,xd=2501,_d=3200,yd=3201,Do=0,Md=1,yi="",ge="srgb",Ei="srgb-linear",zl="display-p3",Uo="display-p3-linear",po="linear",me="srgb",mo="rec709",go="p3",qi=7680,Ec=519,Sd=512,wd=513,bd=514,wu=515,Td=516,Ed=517,Ad=518,Rd=519,Ac=35044,Rc="300 es",ei=2e3,vo=2001;class Xi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Cc=1234567;const Qs=Math.PI/180,Cs=180/Math.PI;function ri(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[r&255]+je[r>>8&255]+je[r>>16&255]+je[r>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function Ve(r,t,e){return Math.max(t,Math.min(e,r))}function Hl(r,t){return(r%t+t)%t}function Cd(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Pd(r,t,e){return r!==t?(e-r)/(t-r):0}function tr(r,t,e){return(1-e)*r+e*t}function Id(r,t,e,n){return tr(r,t,1-Math.exp(-e*n))}function Ld(r,t=1){return t-Math.abs(Hl(r,t*2)-t)}function Dd(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Ud(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Nd(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Fd(r,t){return r+Math.random()*(t-r)}function Od(r){return r*(.5-Math.random())}function Bd(r){r!==void 0&&(Cc=r);let t=Cc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kd(r){return r*Qs}function zd(r){return r*Cs}function Hd(r){return(r&r-1)===0&&r!==0}function Vd(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Gd(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Wd(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),f=o((t-n)/2),d=s((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*u,l*f,a*c);break;case"YZY":r.set(l*f,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*f,a*h,a*c);break;case"XZX":r.set(a*h,l*g,l*d,a*c);break;case"YXY":r.set(l*d,a*h,l*g,a*c);break;case"ZYZ":r.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ms(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function tn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Le={DEG2RAD:Qs,RAD2DEG:Cs,generateUUID:ri,clamp:Ve,euclideanModulo:Hl,mapLinear:Cd,inverseLerp:Pd,lerp:tr,damp:Id,pingpong:Ld,smoothstep:Dd,smootherstep:Ud,randInt:Nd,randFloat:Fd,randFloatSpread:Od,seededRandom:Bd,degToRad:kd,radToDeg:zd,isPowerOfTwo:Hd,ceilPowerOfTwo:Vd,floorPowerOfTwo:Gd,setQuaternionFromProperEuler:Wd,normalize:tn,denormalize:ms};class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(t,e,n,i,s,o,a,l,c){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=i[0],p=i[3],m=i[6],_=i[1],x=i[4],M=i[7],D=i[2],A=i[5],C=i[8];return s[0]=o*v+a*_+l*D,s[3]=o*p+a*x+l*A,s[6]=o*m+a*M+l*C,s[1]=c*v+h*_+u*D,s[4]=c*p+h*x+u*A,s[7]=c*m+h*M+u*C,s[2]=f*v+d*_+g*D,s[5]=f*p+d*x+g*A,s[8]=f*m+d*M+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=f*v,t[4]=(h*e-i*l)*v,t[5]=(i*s-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Zo.makeScale(t,e)),this}rotate(t){return this.premultiply(Zo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Zo=new qt;function bu(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function lr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Xd(){const r=lr("canvas");return r.style.display="block",r}const Pc={};function Tu(r){r in Pc||(Pc[r]=!0,console.warn(r))}function Yd(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Ic=new qt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Lc=new qt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),wr={[Ei]:{transfer:po,primaries:mo,toReference:r=>r,fromReference:r=>r},[ge]:{transfer:me,primaries:mo,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Uo]:{transfer:po,primaries:go,toReference:r=>r.applyMatrix3(Lc),fromReference:r=>r.applyMatrix3(Ic)},[zl]:{transfer:me,primaries:go,toReference:r=>r.convertSRGBToLinear().applyMatrix3(Lc),fromReference:r=>r.applyMatrix3(Ic).convertLinearToSRGB()}},qd=new Set([Ei,Uo]),le={enabled:!0,_workingColorSpace:Ei,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!qd.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,t,e){if(this.enabled===!1||t===e||!t||!e)return r;const n=wr[t].toReference,i=wr[e].fromReference;return i(n(r))},fromWorkingColorSpace:function(r,t){return this.convert(r,this._workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this._workingColorSpace)},getPrimaries:function(r){return wr[r].primaries},getTransfer:function(r){return r===yi?po:wr[r].transfer}};function bs(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function $o(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let ji;class jd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ji===void 0&&(ji=lr("canvas")),ji.width=t.width,ji.height=t.height;const n=ji.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=lr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=bs(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bs(e[n]/255)*255):e[n]=bs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Zd=0;class Eu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=ri(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Ko(i[o].image)):s.push(Ko(i[o]))}else s=Ko(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Ko(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?jd.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $d=0;class Ge extends Xi{constructor(t=Ge.DEFAULT_IMAGE,e=Ge.DEFAULT_MAPPING,n=Qn,i=Qn,s=bn,o=ti,a=mn,l=si,c=Ge.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=ri(),this.name="",this.source=new Eu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case on:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case Ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case on:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case Ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=du;Ge.DEFAULT_ANISOTROPY=1;class jt{constructor(t=0,e=0,n=0,i=1){jt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,M=(d+1)/2,D=(m+1)/2,A=(h+f)/4,C=(u+v)/4,N=(g+p)/4;return x>M&&x>D?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=A/n,s=C/n):M>D?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=A/i,s=N/i):D<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(D),n=C/s,i=N/s),this.set(n,i,s,e),this}let _=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kd extends Xi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new jt(0,0,t,e),this.scissorTest=!1,this.viewport=new jt(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ge(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Eu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bi extends Kd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Au extends Ge{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jd extends Ge{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class be{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=s[o+0],d=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let p=1-a;const m=l*f+c*d+h*g+u*v,_=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const D=Math.sqrt(x),A=Math.atan2(D,m*_);p=Math.sin(p*A)/D,a=Math.sin(a*A)/D}const M=a*_;if(l=l*p+f*M,c=c*p+d*M,h=h*p+g*M,u=u*p+v*M,p===1-a){const D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),f=l(n/2),d=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(t=0,e=0,n=0){E.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Jo.copy(this).projectOnVector(t),this.sub(Jo)}reflect(t){return this.sub(Jo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Jo=new E,Dc=new be;class En{constructor(t=new E(1/0,1/0,1/0),e=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Cn):Cn.fromBufferAttribute(s,o),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),br.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),br.copy(n.boundingBox)),br.applyMatrix4(t.matrixWorld),this.union(br)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bs),Tr.subVectors(this.max,Bs),Zi.subVectors(t.a,Bs),$i.subVectors(t.b,Bs),Ki.subVectors(t.c,Bs),ai.subVectors($i,Zi),li.subVectors(Ki,$i),Pi.subVectors(Zi,Ki);let e=[0,-ai.z,ai.y,0,-li.z,li.y,0,-Pi.z,Pi.y,ai.z,0,-ai.x,li.z,0,-li.x,Pi.z,0,-Pi.x,-ai.y,ai.x,0,-li.y,li.x,0,-Pi.y,Pi.x,0];return!Qo(e,Zi,$i,Ki,Tr)||(e=[1,0,0,0,1,0,0,0,1],!Qo(e,Zi,$i,Ki,Tr))?!1:(Er.crossVectors(ai,li),e=[Er.x,Er.y,Er.z],Qo(e,Zi,$i,Ki,Tr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Xn=[new E,new E,new E,new E,new E,new E,new E,new E],Cn=new E,br=new En,Zi=new E,$i=new E,Ki=new E,ai=new E,li=new E,Pi=new E,Bs=new E,Tr=new E,Er=new E,Ii=new E;function Qo(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Ii.fromArray(r,s);const a=i.x*Math.abs(Ii.x)+i.y*Math.abs(Ii.y)+i.z*Math.abs(Ii.z),l=t.dot(Ii),c=e.dot(Ii),h=n.dot(Ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Qd=new En,ks=new E,ta=new E;class Ai{constructor(t=new E,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Qd.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ks.subVectors(t,this.center);const e=ks.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ks,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ta.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ks.copy(t.center).add(ta)),this.expandByPoint(ks.copy(t.center).sub(ta))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Yn=new E,ea=new E,Ar=new E,ci=new E,na=new E,Rr=new E,ia=new E;class No{constructor(t=new E,e=new E(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ea.copy(t).add(e).multiplyScalar(.5),Ar.copy(e).sub(t).normalize(),ci.copy(this.origin).sub(ea);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Ar),a=ci.dot(this.direction),l=-ci.dot(Ar),c=ci.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ea).addScaledVector(Ar,f),d}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);const n=Yn.dot(this.direction),i=Yn.dot(Yn)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,i,s){na.subVectors(e,t),Rr.subVectors(n,t),ia.crossVectors(na,Rr);let o=this.direction.dot(ia),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ci.subVectors(this.origin,t);const l=a*this.direction.dot(Rr.crossVectors(ci,Rr));if(l<0)return null;const c=a*this.direction.dot(na.cross(ci));if(c<0||l+c>o)return null;const h=-a*ci.dot(ia);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Rt{constructor(t,e,n,i,s,o,a,l,c,h,u,f,d,g,v,p){Rt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,f,d,g,v,p)}set(t,e,n,i,s,o,a,l,c,h,u,f,d,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ji.setFromMatrixColumn(t,0).length(),s=1/Ji.setFromMatrixColumn(t,1).length(),o=1/Ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tp,t,ep)}lookAt(t,e,n){const i=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),hi.crossVectors(n,un),hi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),hi.crossVectors(n,un)),hi.normalize(),Cr.crossVectors(un,hi),i[0]=hi.x,i[4]=Cr.x,i[8]=un.x,i[1]=hi.y,i[5]=Cr.y,i[9]=un.y,i[2]=hi.z,i[6]=Cr.z,i[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],p=n[10],m=n[14],_=n[3],x=n[7],M=n[11],D=n[15],A=i[0],C=i[4],N=i[8],S=i[12],y=i[1],P=i[5],V=i[9],G=i[13],J=i[2],tt=i[6],j=i[10],it=i[14],et=i[3],gt=i[7],Tt=i[11],St=i[15];return s[0]=o*A+a*y+l*J+c*et,s[4]=o*C+a*P+l*tt+c*gt,s[8]=o*N+a*V+l*j+c*Tt,s[12]=o*S+a*G+l*it+c*St,s[1]=h*A+u*y+f*J+d*et,s[5]=h*C+u*P+f*tt+d*gt,s[9]=h*N+u*V+f*j+d*Tt,s[13]=h*S+u*G+f*it+d*St,s[2]=g*A+v*y+p*J+m*et,s[6]=g*C+v*P+p*tt+m*gt,s[10]=g*N+v*V+p*j+m*Tt,s[14]=g*S+v*G+p*it+m*St,s[3]=_*A+x*y+M*J+D*et,s[7]=_*C+x*P+M*tt+D*gt,s[11]=_*N+x*V+M*j+D*Tt,s[15]=_*S+x*G+M*it+D*St,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+s*l*u-i*c*u-s*a*f+n*c*f+i*a*d-n*l*d)+v*(+e*l*d-e*c*f+s*o*f-i*o*d+i*c*h-s*l*h)+p*(+e*c*u-e*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+m*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],p=t[14],m=t[15],_=u*p*c-v*f*c+v*l*d-a*p*d-u*l*m+a*f*m,x=g*f*c-h*p*c-g*l*d+o*p*d+h*l*m-o*f*m,M=h*v*c-g*u*c+g*a*d-o*v*d-h*a*m+o*u*m,D=g*u*l-h*v*l-g*a*f+o*v*f+h*a*p-o*u*p,A=e*_+n*x+i*M+s*D;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=_*C,t[1]=(v*f*s-u*p*s-v*i*d+n*p*d+u*i*m-n*f*m)*C,t[2]=(a*p*s-v*l*s+v*i*c-n*p*c-a*i*m+n*l*m)*C,t[3]=(u*l*s-a*f*s-u*i*c+n*f*c+a*i*d-n*l*d)*C,t[4]=x*C,t[5]=(h*p*s-g*f*s+g*i*d-e*p*d-h*i*m+e*f*m)*C,t[6]=(g*l*s-o*p*s-g*i*c+e*p*c+o*i*m-e*l*m)*C,t[7]=(o*f*s-h*l*s+h*i*c-e*f*c-o*i*d+e*l*d)*C,t[8]=M*C,t[9]=(g*u*s-h*v*s-g*n*d+e*v*d+h*n*m-e*u*m)*C,t[10]=(o*v*s-g*a*s+g*n*c-e*v*c-o*n*m+e*a*m)*C,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*d-e*a*d)*C,t[12]=D*C,t[13]=(h*v*i-g*u*i+g*n*f-e*v*f-h*n*p+e*u*p)*C,t[14]=(g*a*i-o*v*i-g*n*l+e*v*l+o*n*p-e*a*p)*C,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,g=s*u,v=o*h,p=o*u,m=a*u,_=l*c,x=l*h,M=l*u,D=n.x,A=n.y,C=n.z;return i[0]=(1-(v+m))*D,i[1]=(d+M)*D,i[2]=(g-x)*D,i[3]=0,i[4]=(d-M)*A,i[5]=(1-(f+m))*A,i[6]=(p+_)*A,i[7]=0,i[8]=(g+x)*C,i[9]=(p-_)*C,i[10]=(1-(f+v))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Ji.set(i[0],i[1],i[2]).length();const o=Ji.set(i[4],i[5],i[6]).length(),a=Ji.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Pn.copy(this);const c=1/s,h=1/o,u=1/a;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,e.setFromRotationMatrix(Pn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=ei){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,g;if(a===ei)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===vo)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=ei){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-s),f=(e+t)*c,d=(n+i)*h;let g,v;if(a===ei)g=(o+s)*u,v=-2*u;else if(a===vo)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ji=new E,Pn=new Rt,tp=new E(0,0,0),ep=new E(1,1,1),hi=new E,Cr=new E,un=new E,Uc=new Rt,Nc=new be;class ye{constructor(t=0,e=0,n=0,i=ye.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nc.setFromEuler(this),this.setFromQuaternion(Nc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ye.DEFAULT_ORDER="XYZ";class Vl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let np=0;const Fc=new E,Qi=new be,qn=new Rt,Pr=new E,zs=new E,ip=new E,sp=new be,Oc=new E(1,0,0),Bc=new E(0,1,0),kc=new E(0,0,1),zc={type:"added"},rp={type:"removed"},ts={type:"childadded",child:null},sa={type:"childremoved",child:null};class de extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=de.DEFAULT_UP.clone();const t=new E,e=new ye,n=new be,i=new E(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Rt},normalMatrix:{value:new qt}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=de.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.premultiply(Qi),this}rotateX(t){return this.rotateOnAxis(Oc,t)}rotateY(t){return this.rotateOnAxis(Bc,t)}rotateZ(t){return this.rotateOnAxis(kc,t)}translateOnAxis(t,e){return Fc.copy(t).applyQuaternion(this.quaternion),this.position.add(Fc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Oc,t)}translateY(t){return this.translateOnAxis(Bc,t)}translateZ(t){return this.translateOnAxis(kc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Pr.copy(t):Pr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(zs,Pr,this.up):qn.lookAt(Pr,zs,this.up),this.quaternion.setFromRotationMatrix(qn),i&&(qn.extractRotation(i.matrixWorld),Qi.setFromRotationMatrix(qn),this.quaternion.premultiply(Qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zc),ts.child=t,this.dispatchEvent(ts),ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rp),sa.child=t,this.dispatchEvent(sa),sa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zc),ts.child=t,this.dispatchEvent(ts),ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}de.DEFAULT_UP=new E(0,1,0);de.DEFAULT_MATRIX_AUTO_UPDATE=!0;de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const In=new E,jn=new E,ra=new E,Zn=new E,es=new E,ns=new E,Hc=new E,oa=new E,aa=new E,la=new E;class Vn{constructor(t=new E,e=new E,n=new E){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),In.subVectors(t,e),i.cross(In);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){In.subVectors(i,e),jn.subVectors(n,e),ra.subVectors(t,e);const o=In.dot(In),a=In.dot(jn),l=In.dot(ra),c=jn.dot(jn),h=jn.dot(ra),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Zn.x),l.addScaledVector(o,Zn.y),l.addScaledVector(a,Zn.z),l)}static isFrontFacing(t,e,n,i){return In.subVectors(n,e),jn.subVectors(t,e),In.cross(jn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),In.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Vn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Vn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;es.subVectors(i,n),ns.subVectors(s,n),oa.subVectors(t,n);const l=es.dot(oa),c=ns.dot(oa);if(l<=0&&c<=0)return e.copy(n);aa.subVectors(t,i);const h=es.dot(aa),u=ns.dot(aa);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(es,o);la.subVectors(t,s);const d=es.dot(la),g=ns.dot(la);if(g>=0&&d<=g)return e.copy(s);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(ns,a);const p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Hc.subVectors(s,i),a=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(Hc,a);const m=1/(p+v+f);return o=v*m,a=f*m,e.copy(n).addScaledVector(es,o).addScaledVector(ns,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function ca(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Mt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=le.workingColorSpace){if(t=Hl(t,1),e=Ve(e,0,1),n=Ve(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=ca(o,s,t+1/3),this.g=ca(o,s,t),this.b=ca(o,s,t-1/3)}return le.toWorkingColorSpace(this,i),this}setStyle(t,e=ge){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ge){const n=Ru[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}copyLinearToSRGB(t){return this.r=$o(t.r),this.g=$o(t.g),this.b=$o(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ge){return le.fromWorkingColorSpace(Ze.copy(this),t),Math.round(Ve(Ze.r*255,0,255))*65536+Math.round(Ve(Ze.g*255,0,255))*256+Math.round(Ve(Ze.b*255,0,255))}getHexString(t=ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.fromWorkingColorSpace(Ze.copy(this),e);const n=Ze.r,i=Ze.g,s=Ze.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.fromWorkingColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=ge){le.fromWorkingColorSpace(Ze.copy(this),t);const e=Ze.r,n=Ze.g,i=Ze.b;return t!==ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(Ir);const n=tr(ui.h,Ir.h,e),i=tr(ui.s,Ir.s,e),s=tr(ui.l,Ir.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ze=new Mt;Mt.NAMES=Ru;let op=0;class Ri extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=Ss,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=za,this.blendDst=Ha,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ec,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ss&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==za&&(n.blendSrc=this.blendSrc),this.blendDst!==Ha&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==co&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ec&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}onBeforeRender(){console.warn("Material: onBeforeRender() has been removed.")}}class gn extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ye,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ce=new E,Lr=new ut;class Qe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ac,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Tu("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lr.fromBufferAttribute(this,e),Lr.applyMatrix3(t),this.setXY(e,Lr.x,Lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ms(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ms(e,this.array)),e}setX(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ms(e,this.array)),e}setY(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ms(e,this.array)),e}setZ(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ms(e,this.array)),e}setW(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),i=tn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),i=tn(i,this.array),s=tn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ac&&(t.usage=this.usage),t}}class Gl extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Cu extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ft extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ap=0;const yn=new Rt,ha=new de,is=new E,fn=new En,Hs=new En,Oe=new E;class pe extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bu(t)?Cu:Gl)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new qt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return ha.lookAt(t),ha.updateMatrix(),this.applyMatrix4(ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ft(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];fn.setFromBufferAttribute(s),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(t){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Hs.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(fn.min,Hs.min),fn.expandByPoint(Oe),Oe.addVectors(fn.max,Hs.max),fn.expandByPoint(Oe)):(fn.expandByPoint(Hs.min),fn.expandByPoint(Hs.max))}fn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Oe.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Oe));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Oe.fromBufferAttribute(a,c),l&&(is.fromBufferAttribute(t,c),Oe.add(is)),i=Math.max(i,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<n.count;N++)a[N]=new E,l[N]=new E;const c=new E,h=new E,u=new E,f=new ut,d=new ut,g=new ut,v=new E,p=new E;function m(N,S,y){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),f.fromBufferAttribute(s,N),d.fromBufferAttribute(s,S),g.fromBufferAttribute(s,y),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),a[N].add(v),a[S].add(v),a[y].add(v),l[N].add(p),l[S].add(p),l[y].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let N=0,S=_.length;N<S;++N){const y=_[N],P=y.start,V=y.count;for(let G=P,J=P+V;G<J;G+=3)m(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const x=new E,M=new E,D=new E,A=new E;function C(N){D.fromBufferAttribute(i,N),A.copy(D);const S=a[N];x.copy(S),x.sub(D.multiplyScalar(D.dot(S))).normalize(),M.crossVectors(A,S);const P=M.dot(l[N])<0?-1:1;o.setXYZW(N,x.x,x.y,x.z,P)}for(let N=0,S=_.length;N<S;++N){const y=_[N],P=y.start,V=y.count;for(let G=P,J=P+V;G<J;G+=3)C(t.getX(G+0)),C(t.getX(G+1)),C(t.getX(G+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new E,s=new E,o=new E,a=new E,l=new E,c=new E,h=new E,u=new E;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new Qe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new pe,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vc=new Rt,Li=new No,Dr=new Ai,Gc=new E,ss=new E,rs=new E,os=new E,ua=new E,Ur=new E,Nr=new ut,Fr=new ut,Or=new ut,Wc=new E,Xc=new E,Yc=new E,Br=new E,kr=new E;class Ut extends de{constructor(t=new pe,e=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){Ur.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(ua.fromBufferAttribute(u,t),o?Ur.addScaledVector(ua,h):Ur.addScaledVector(ua.sub(e),h))}e.add(Ur)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(s),Li.copy(t.ray).recast(t.near),!(Dr.containsPoint(Li.origin)===!1&&(Li.intersectSphere(Dr,Gc)===null||Li.origin.distanceToSquared(Gc)>(t.far-t.near)**2))&&(Vc.copy(s).invert(),Li.copy(t.ray).applyMatrix4(Vc),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Li)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),x=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,D=x;M<D;M+=3){const A=a.getX(M),C=a.getX(M+1),N=a.getX(M+2);i=zr(this,m,t,n,c,h,u,A,C,N),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){const _=a.getX(p),x=a.getX(p+1),M=a.getX(p+2);i=zr(this,o,t,n,c,h,u,_,x,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),x=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,D=x;M<D;M+=3){const A=M,C=M+1,N=M+2;i=zr(this,m,t,n,c,h,u,A,C,N),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){const _=p,x=p+1,M=p+2;i=zr(this,o,t,n,c,h,u,_,x,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function lp(r,t,e,n,i,s,o,a){let l;if(t.side===Je?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===wi,a),l===null)return null;kr.copy(a),kr.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(kr);return c<e.near||c>e.far?null:{distance:c,point:kr.clone(),object:r}}function zr(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,ss),r.getVertexPosition(l,rs),r.getVertexPosition(c,os);const h=lp(r,t,e,n,ss,rs,os,Br);if(h){i&&(Nr.fromBufferAttribute(i,a),Fr.fromBufferAttribute(i,l),Or.fromBufferAttribute(i,c),h.uv=Vn.getInterpolation(Br,ss,rs,os,Nr,Fr,Or,new ut)),s&&(Nr.fromBufferAttribute(s,a),Fr.fromBufferAttribute(s,l),Or.fromBufferAttribute(s,c),h.uv1=Vn.getInterpolation(Br,ss,rs,os,Nr,Fr,Or,new ut)),o&&(Wc.fromBufferAttribute(o,a),Xc.fromBufferAttribute(o,l),Yc.fromBufferAttribute(o,c),h.normal=Vn.getInterpolation(Br,ss,rs,os,Wc,Xc,Yc,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new E,materialIndex:0};Vn.getNormal(ss,rs,os,u.normal),h.face=u}return h}class Ot extends pe{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(u,2));function g(v,p,m,_,x,M,D,A,C,N,S){const y=M/C,P=D/N,V=M/2,G=D/2,J=A/2,tt=C+1,j=N+1;let it=0,et=0;const gt=new E;for(let Tt=0;Tt<j;Tt++){const St=Tt*P-G;for(let zt=0;zt<tt;zt++){const Zt=zt*y-V;gt[v]=Zt*_,gt[p]=St*x,gt[m]=J,c.push(gt.x,gt.y,gt.z),gt[v]=0,gt[p]=0,gt[m]=A>0?1:-1,h.push(gt.x,gt.y,gt.z),u.push(zt/C),u.push(1-Tt/N),it+=1}}for(let Tt=0;Tt<N;Tt++)for(let St=0;St<C;St++){const zt=f+St+tt*Tt,Zt=f+St+tt*(Tt+1),T=f+(St+1)+tt*(Tt+1),I=f+(St+1)+tt*Tt;l.push(zt,Zt,I),l.push(Zt,T,I),et+=6}a.addGroup(d,et,S),d+=et,f+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ot(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ps(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function en(r){const t={};for(let e=0;e<r.length;e++){const n=Ps(r[e]);for(const i in n)t[i]=n[i]}return t}function cp(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Pu(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const Hi={clone:Ps,merge:en};var hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ln extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hp,this.fragmentShader=up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ps(t.uniforms),this.uniformsGroups=cp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Iu extends de{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fi=new E,qc=new ut,jc=new ut;class $e extends Iu{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,qc,jc),e.subVectors(jc,qc)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Qs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const as=-90,ls=1;class fp extends de{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new $e(as,ls,t,e);i.layers=this.layers,this.add(i);const s=new $e(as,ls,t,e);s.layers=this.layers,this.add(s);const o=new $e(as,ls,t,e);o.layers=this.layers,this.add(o);const a=new $e(as,ls,t,e);a.layers=this.layers,this.add(a);const l=new $e(as,ls,t,e);l.layers=this.layers,this.add(l);const c=new $e(as,ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Lu extends Ge{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ts,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class dp extends bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Lu(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:bn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ot(5,5,5),s=new ln({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:Mi});s.uniforms.tEquirect.value=e;const o=new Ut(i,s),a=e.minFilter;return e.minFilter===ti&&(e.minFilter=bn),new fp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}const fa=new E,pp=new E,mp=new qt;class _i{constructor(t=new E(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=fa.subVectors(n,e).cross(pp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(fa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||mp.getNormalMatrix(t),i=this.coplanarPoint(fa).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Di=new Ai,Hr=new E;class Wl{constructor(t=new _i,e=new _i,n=new _i,i=new _i,s=new _i,o=new _i){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],v=i[10],p=i[11],m=i[12],_=i[13],x=i[14],M=i[15];if(n[0].setComponents(l-s,f-c,p-d,M-m).normalize(),n[1].setComponents(l+s,f+c,p+d,M+m).normalize(),n[2].setComponents(l+o,f+h,p+g,M+_).normalize(),n[3].setComponents(l-o,f-h,p-g,M-_).normalize(),n[4].setComponents(l-a,f-u,p-v,M-x).normalize(),e===ei)n[5].setComponents(l+a,f+u,p+v,M+x).normalize();else if(e===vo)n[5].setComponents(a,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(t){return Di.center.set(0,0,0),Di.radius=.7071067811865476,Di.applyMatrix4(t.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Hr.x=i.normal.x>0?t.max.x:t.min.x,Hr.y=i.normal.y>0?t.max.y:t.min.y,Hr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Du(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function gp(r){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l._updateRange,f=l.updateRanges;if(r.bindBuffer(c,a),u.count===-1&&f.length===0&&r.bufferSubData(c,0,h),f.length!==0){for(let d=0,g=f.length;d<g;d++){const v=f[d];r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}u.count!==-1&&(r.bufferSubData(c,u.offset*h.BYTES_PER_ELEMENT,h,u.offset,u.count),u.count=-1),l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}class sn extends pe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],v=[],p=[];for(let m=0;m<h;m++){const _=m*f-o;for(let x=0;x<c;x++){const M=x*u-s;g.push(M,-_,0),v.push(0,0,1),p.push(x/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){const x=_+c*m,M=_+c*(m+1),D=_+1+c*(m+1),A=_+1+c*m;d.push(x,M,A),d.push(M,D,A)}this.setIndex(d),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(v,3)),this.setAttribute("uv",new Ft(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.width,t.height,t.widthSegments,t.heightSegments)}}var vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xp=`#ifdef USE_ALPHAHASH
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
#endif`,_p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wp=`#ifdef USE_AOMAP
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
#endif`,bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tp=`#ifdef USE_BATCHING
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
#endif`,Ep=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ip=`#ifdef USE_BUMPMAP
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zp=`#define PI 3.141592653589793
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
} // validated`,Hp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vp=`vec3 transformedNormal = objectNormal;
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
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",jp=`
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
}`,Zp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sm=`#ifdef USE_GRADIENTMAP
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
}`,rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lm=`uniform bool receiveShadow;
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
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pm=`PhysicalMaterial material;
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
#endif`,mm=`struct PhysicalMaterial {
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
}`,gm=`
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
#endif`,vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_m=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ym=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Em=`#if defined( USE_POINTS_UV )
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
#endif`,Am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`#ifdef USE_MORPHTARGETS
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
#endif`,Dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,km=`#ifdef USE_NORMALMAP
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
#endif`,zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Km=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e0=`float getShadowMask() {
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
}`,n0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,s0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,o0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,u0=`#ifdef USE_TRANSMISSION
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const g0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v0=`uniform sampler2D t2D;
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`#include <common>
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
}`,w0=`#if DEPTH_PACKING == 3200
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
}`,b0=`#define DISTANCE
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
}`,T0=`#define DISTANCE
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`uniform float scale;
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
}`,C0=`uniform vec3 diffuse;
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
}`,P0=`#include <common>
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
}`,I0=`uniform vec3 diffuse;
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
}`,L0=`#define LAMBERT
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
}`,D0=`#define LAMBERT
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
}`,U0=`#define MATCAP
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
}`,N0=`#define MATCAP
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
}`,F0=`#define NORMAL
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
}`,O0=`#define NORMAL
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
}`,B0=`#define PHONG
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
}`,k0=`#define PHONG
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
}`,z0=`#define STANDARD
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
}`,H0=`#define STANDARD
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
}`,V0=`#define TOON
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
}`,G0=`#define TOON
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
}`,W0=`uniform float size;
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
}`,X0=`uniform vec3 diffuse;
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
}`,Y0=`#include <common>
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
}`,q0=`uniform vec3 color;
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
}`,j0=`uniform float rotation;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:vp,alphahash_pars_fragment:xp,alphamap_fragment:_p,alphamap_pars_fragment:yp,alphatest_fragment:Mp,alphatest_pars_fragment:Sp,aomap_fragment:wp,aomap_pars_fragment:bp,batching_pars_vertex:Tp,batching_vertex:Ep,begin_vertex:Ap,beginnormal_vertex:Rp,bsdfs:Cp,iridescence_fragment:Pp,bumpmap_pars_fragment:Ip,clipping_planes_fragment:Lp,clipping_planes_pars_fragment:Dp,clipping_planes_pars_vertex:Up,clipping_planes_vertex:Np,color_fragment:Fp,color_pars_fragment:Op,color_pars_vertex:Bp,color_vertex:kp,common:zp,cube_uv_reflection_fragment:Hp,defaultnormal_vertex:Vp,displacementmap_pars_vertex:Gp,displacementmap_vertex:Wp,emissivemap_fragment:Xp,emissivemap_pars_fragment:Yp,colorspace_fragment:qp,colorspace_pars_fragment:jp,envmap_fragment:Zp,envmap_common_pars_fragment:$p,envmap_pars_fragment:Kp,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:cm,envmap_vertex:Qp,fog_vertex:tm,fog_pars_vertex:em,fog_fragment:nm,fog_pars_fragment:im,gradientmap_pars_fragment:sm,lightmap_pars_fragment:rm,lights_lambert_fragment:om,lights_lambert_pars_fragment:am,lights_pars_begin:lm,lights_toon_fragment:hm,lights_toon_pars_fragment:um,lights_phong_fragment:fm,lights_phong_pars_fragment:dm,lights_physical_fragment:pm,lights_physical_pars_fragment:mm,lights_fragment_begin:gm,lights_fragment_maps:vm,lights_fragment_end:xm,logdepthbuf_fragment:_m,logdepthbuf_pars_fragment:ym,logdepthbuf_pars_vertex:Mm,logdepthbuf_vertex:Sm,map_fragment:wm,map_pars_fragment:bm,map_particle_fragment:Tm,map_particle_pars_fragment:Em,metalnessmap_fragment:Am,metalnessmap_pars_fragment:Rm,morphinstance_vertex:Cm,morphcolor_vertex:Pm,morphnormal_vertex:Im,morphtarget_pars_vertex:Lm,morphtarget_vertex:Dm,normal_fragment_begin:Um,normal_fragment_maps:Nm,normal_pars_fragment:Fm,normal_pars_vertex:Om,normal_vertex:Bm,normalmap_pars_fragment:km,clearcoat_normal_fragment_begin:zm,clearcoat_normal_fragment_maps:Hm,clearcoat_pars_fragment:Vm,iridescence_pars_fragment:Gm,opaque_fragment:Wm,packing:Xm,premultiplied_alpha_fragment:Ym,project_vertex:qm,dithering_fragment:jm,dithering_pars_fragment:Zm,roughnessmap_fragment:$m,roughnessmap_pars_fragment:Km,shadowmap_pars_fragment:Jm,shadowmap_pars_vertex:Qm,shadowmap_vertex:t0,shadowmask_pars_fragment:e0,skinbase_vertex:n0,skinning_pars_vertex:i0,skinning_vertex:s0,skinnormal_vertex:r0,specularmap_fragment:o0,specularmap_pars_fragment:a0,tonemapping_fragment:l0,tonemapping_pars_fragment:c0,transmission_fragment:h0,transmission_pars_fragment:u0,uv_pars_fragment:f0,uv_pars_vertex:d0,uv_vertex:p0,worldpos_vertex:m0,background_vert:g0,background_frag:v0,backgroundCube_vert:x0,backgroundCube_frag:_0,cube_vert:y0,cube_frag:M0,depth_vert:S0,depth_frag:w0,distanceRGBA_vert:b0,distanceRGBA_frag:T0,equirect_vert:E0,equirect_frag:A0,linedashed_vert:R0,linedashed_frag:C0,meshbasic_vert:P0,meshbasic_frag:I0,meshlambert_vert:L0,meshlambert_frag:D0,meshmatcap_vert:U0,meshmatcap_frag:N0,meshnormal_vert:F0,meshnormal_frag:O0,meshphong_vert:B0,meshphong_frag:k0,meshphysical_vert:z0,meshphysical_frag:H0,meshtoon_vert:V0,meshtoon_frag:G0,points_vert:W0,points_frag:X0,shadow_vert:Y0,shadow_frag:q0,sprite_vert:j0,sprite_frag:Z0},xt={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Hn={basic:{uniforms:en([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:en([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:en([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:en([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:en([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:en([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:en([xt.points,xt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:en([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:en([xt.common,xt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:en([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:en([xt.sprite,xt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:en([xt.common,xt.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:en([xt.lights,xt.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Hn.physical={uniforms:en([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const Vr={r:0,b:0,g:0},Ui=new ye,$0=new Rt;function K0(r,t,e,n,i,s,o){const a=new Mt(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function v(_){let x=!1;const M=g(_);M===null?m(a,l):M&&M.isColor&&(m(M,1),x=!0);const D=r.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(_,x){const M=g(x);M&&(M.isCubeTexture||M.mapping===Lo)?(h===void 0&&(h=new Ut(new Ot(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Ps(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ui.copy(x.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($0.makeRotationFromEuler(Ui)),h.material.toneMapped=le.getTransfer(M.colorSpace)!==me,(u!==M||f!==M.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=r.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ut(new sn(2,2),new ln({name:"BackgroundMaterial",uniforms:Ps(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=le.getTransfer(M.colorSpace)!==me,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,d=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,x){_.getRGB(Vr,Pu(r)),n.buffers.color.setClear(Vr.r,Vr.g,Vr.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),l=x,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:v,addToRenderList:p}}function J0(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,o=!1;function a(y,P,V,G,J){let tt=!1;const j=u(G,V,P);s!==j&&(s=j,c(s.object)),tt=d(y,G,V,J),tt&&g(y,G,V,J),J!==null&&t.update(J,r.ELEMENT_ARRAY_BUFFER),(tt||o)&&(o=!1,M(y,P,V,G),J!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return r.createVertexArray()}function c(y){return r.bindVertexArray(y)}function h(y){return r.deleteVertexArray(y)}function u(y,P,V){const G=V.wireframe===!0;let J=n[y.id];J===void 0&&(J={},n[y.id]=J);let tt=J[P.id];tt===void 0&&(tt={},J[P.id]=tt);let j=tt[G];return j===void 0&&(j=f(l()),tt[G]=j),j}function f(y){const P=[],V=[],G=[];for(let J=0;J<e;J++)P[J]=0,V[J]=0,G[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:V,attributeDivisors:G,object:y,attributes:{},index:null}}function d(y,P,V,G){const J=s.attributes,tt=P.attributes;let j=0;const it=V.getAttributes();for(const et in it)if(it[et].location>=0){const Tt=J[et];let St=tt[et];if(St===void 0&&(et==="instanceMatrix"&&y.instanceMatrix&&(St=y.instanceMatrix),et==="instanceColor"&&y.instanceColor&&(St=y.instanceColor)),Tt===void 0||Tt.attribute!==St||St&&Tt.data!==St.data)return!0;j++}return s.attributesNum!==j||s.index!==G}function g(y,P,V,G){const J={},tt=P.attributes;let j=0;const it=V.getAttributes();for(const et in it)if(it[et].location>=0){let Tt=tt[et];Tt===void 0&&(et==="instanceMatrix"&&y.instanceMatrix&&(Tt=y.instanceMatrix),et==="instanceColor"&&y.instanceColor&&(Tt=y.instanceColor));const St={};St.attribute=Tt,Tt&&Tt.data&&(St.data=Tt.data),J[et]=St,j++}s.attributes=J,s.attributesNum=j,s.index=G}function v(){const y=s.newAttributes;for(let P=0,V=y.length;P<V;P++)y[P]=0}function p(y){m(y,0)}function m(y,P){const V=s.newAttributes,G=s.enabledAttributes,J=s.attributeDivisors;V[y]=1,G[y]===0&&(r.enableVertexAttribArray(y),G[y]=1),J[y]!==P&&(r.vertexAttribDivisor(y,P),J[y]=P)}function _(){const y=s.newAttributes,P=s.enabledAttributes;for(let V=0,G=P.length;V<G;V++)P[V]!==y[V]&&(r.disableVertexAttribArray(V),P[V]=0)}function x(y,P,V,G,J,tt,j){j===!0?r.vertexAttribIPointer(y,P,V,J,tt):r.vertexAttribPointer(y,P,V,G,J,tt)}function M(y,P,V,G){v();const J=G.attributes,tt=V.getAttributes(),j=P.defaultAttributeValues;for(const it in tt){const et=tt[it];if(et.location>=0){let gt=J[it];if(gt===void 0&&(it==="instanceMatrix"&&y.instanceMatrix&&(gt=y.instanceMatrix),it==="instanceColor"&&y.instanceColor&&(gt=y.instanceColor)),gt!==void 0){const Tt=gt.normalized,St=gt.itemSize,zt=t.get(gt);if(zt===void 0)continue;const Zt=zt.buffer,T=zt.type,I=zt.bytesPerElement,F=T===r.INT||T===r.UNSIGNED_INT||gt.gpuType===Il;if(gt.isInterleavedBufferAttribute){const k=gt.data,O=k.stride,B=gt.offset;if(k.isInstancedInterleavedBuffer){for(let W=0;W<et.locationSize;W++)m(et.location+W,k.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let W=0;W<et.locationSize;W++)p(et.location+W);r.bindBuffer(r.ARRAY_BUFFER,Zt);for(let W=0;W<et.locationSize;W++)x(et.location+W,St/et.locationSize,T,Tt,O*I,(B+St/et.locationSize*W)*I,F)}else{if(gt.isInstancedBufferAttribute){for(let k=0;k<et.locationSize;k++)m(et.location+k,gt.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let k=0;k<et.locationSize;k++)p(et.location+k);r.bindBuffer(r.ARRAY_BUFFER,Zt);for(let k=0;k<et.locationSize;k++)x(et.location+k,St/et.locationSize,T,Tt,St*I,St/et.locationSize*k*I,F)}}else if(j!==void 0){const Tt=j[it];if(Tt!==void 0)switch(Tt.length){case 2:r.vertexAttrib2fv(et.location,Tt);break;case 3:r.vertexAttrib3fv(et.location,Tt);break;case 4:r.vertexAttrib4fv(et.location,Tt);break;default:r.vertexAttrib1fv(et.location,Tt)}}}}_()}function D(){N();for(const y in n){const P=n[y];for(const V in P){const G=P[V];for(const J in G)h(G[J].object),delete G[J];delete P[V]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const V in P){const G=P[V];for(const J in G)h(G[J].object),delete G[J];delete P[V]}delete n[y.id]}function C(y){for(const P in n){const V=n[P];if(V[y.id]===void 0)continue;const G=V[y.id];for(const J in G)h(G[J].object),delete G[J];delete V[y.id]}}function N(){S(),o=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:N,resetDefaultState:S,dispose:D,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function Q0(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v];for(let v=0;v<f.length;v++)e.update(g,n,f[v])}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function tg(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==mn&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const C=A===Ds&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==si&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Fn&&!C)}function l(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),v=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),m=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=d>0,D=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,maxTextures:f,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:m,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:M,maxSamples:D}}function eg(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new _i,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=r.get(u);if(!i||g===null||g.length===0||s&&!p)s?h(null):c();else{const _=s?0:n,x=_*4;let M=m.clippingState||null;l.value=M,M=h(g,f,x,d);for(let D=0;D!==x;++D)M[D]=e[D];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const m=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,M=d;x!==v;++x,M+=4)o.copy(u[x]).applyMatrix4(_,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function ng(r){let t=new WeakMap;function e(o,a){return a===ho?o.mapping=Ts:a===Va&&(o.mapping=Es),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ho||a===Va)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new dp(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class Xl extends Iu{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const _s=4,Zc=[.125,.215,.35,.446,.526,.582],ki=20,da=new Xl,$c=new Mt;let pa=null,ma=0,ga=0,va=!1;const Oi=(1+Math.sqrt(5))/2,cs=1/Oi,Kc=[new E(-Oi,cs,0),new E(Oi,cs,0),new E(-cs,0,Oi),new E(cs,0,Oi),new E(0,Oi,-cs),new E(0,Oi,cs),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)];class vl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){pa=this._renderer.getRenderTarget(),ma=this._renderer.getActiveCubeFace(),ga=this._renderer.getActiveMipmapLevel(),va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(pa,ma,ga),this._renderer.xr.enabled=va,t.scissorTest=!1,Gr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ts||t.mapping===Es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pa=this._renderer.getRenderTarget(),ma=this._renderer.getActiveCubeFace(),ga=this._renderer.getActiveMipmapLevel(),va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:Ds,format:mn,colorSpace:Ei,depthBuffer:!1},i=Jc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ig(s)),this._blurMaterial=sg(s,t,e)}return i}_compileMaterial(t){const e=new Ut(this._lodPlanes[0],t);this._renderer.compile(e,da)}_sceneToCubeUV(t,e,n,i){const a=new $e(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor($c),h.toneMapping=Si,h.autoClear=!1;const d=new gn({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),g=new Ut(new Ot,d);let v=!1;const p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,v=!0):(d.color.copy($c),v=!0);for(let m=0;m<6;m++){const _=m%3;_===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):_===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const x=this._cubeSize;Gr(i,_*x,m>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ts||t.mapping===Es;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=th()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qc());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new Ut(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Gr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,da)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Kc[(i-s-1)%Kc.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ut(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*ki-1),v=s/g,p=isFinite(s)?1+Math.floor(h*v):ki;p>ki&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ki}`);const m=[];let _=0;for(let C=0;C<ki;++C){const N=C/v,S=Math.exp(-N*N/2);m.push(S),C===0?_+=S:C<p&&(_+=2*S)}for(let C=0;C<m.length;C++)m[C]=m[C]/_;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;const M=this._sizeLods[i],D=3*M*(i>x-_s?i-x+_s:0),A=4*(this._cubeSize-M);Gr(e,D,A,3*M,2*M),l.setRenderTarget(e),l.render(u,da)}}function ig(r){const t=[],e=[],n=[];let i=r;const s=r-_s+1+Zc.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-_s?l=Zc[o-r+_s-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,p=2,m=1,_=new Float32Array(v*g*d),x=new Float32Array(p*g*d),M=new Float32Array(m*g*d);for(let A=0;A<d;A++){const C=A%3*2/3-1,N=A>2?0:-1,S=[C,N,0,C+2/3,N,0,C+2/3,N+1,0,C,N,0,C+2/3,N+1,0,C,N+1,0];_.set(S,v*g*A),x.set(f,p*g*A);const y=[A,A,A,A,A,A];M.set(y,m*g*A)}const D=new pe;D.setAttribute("position",new Qe(_,v)),D.setAttribute("uv",new Qe(x,p)),D.setAttribute("faceIndex",new Qe(M,m)),t.push(D),i>_s&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jc(r,t,e){const n=new bi(r,t,e);return n.texture.mapping=Lo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function sg(r,t,e){const n=new Float32Array(ki),i=new E(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Qc(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function th(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Yl(){return`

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
	`}function rg(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ho||l===Va,h=l===Ts||l===Es;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new vl(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new vl(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function og(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Tu("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ag(r,t,e,n){const i={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)t.remove(v[p])}f.removeEventListener("dispose",o),delete i[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)t.update(f[g],r.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const v=d[g];for(let p=0,m=v.length;p<m;p++)t.update(v[p],r.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const _=d.array;v=d.version;for(let x=0,M=_.length;x<M;x+=3){const D=_[x+0],A=_[x+1],C=_[x+2];f.push(D,A,A,C,C,D)}}else if(g!==void 0){const _=g.array;v=g.version;for(let x=0,M=_.length/3-1;x<M;x+=3){const D=x+0,A=x+1,C=x+2;f.push(D,A,A,C,C,D)}}else return;const p=new(bu(f)?Cu:Gl)(f,1);p.version=v;const m=s.get(u);m&&t.remove(m),s.set(u,p)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function lg(r,t,e){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(r.drawElementsInstanced(n,d,s,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function u(f,d,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,g);let m=0;for(let _=0;_<g;_++)m+=d[_];for(let _=0;_<v.length;_++)e.update(m,n,v[_])}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function cg(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function hg(r,t,e){const n=new WeakMap,i=new jt;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let y=function(){N.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),v===!0&&(M=2),p===!0&&(M=3);let D=a.attributes.position.count*M,A=1;D>t.maxTextureSize&&(A=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const C=new Float32Array(D*A*4*u),N=new Au(C,D,A,u);N.type=Fn,N.needsUpdate=!0;const S=M*4;for(let P=0;P<u;P++){const V=m[P],G=_[P],J=x[P],tt=D*A*4*P;for(let j=0;j<V.count;j++){const it=j*S;g===!0&&(i.fromBufferAttribute(V,j),C[tt+it+0]=i.x,C[tt+it+1]=i.y,C[tt+it+2]=i.z,C[tt+it+3]=0),v===!0&&(i.fromBufferAttribute(G,j),C[tt+it+4]=i.x,C[tt+it+5]=i.y,C[tt+it+6]=i.z,C[tt+it+7]=0),p===!0&&(i.fromBufferAttribute(J,j),C[tt+it+8]=i.x,C[tt+it+9]=i.y,C[tt+it+10]=i.z,C[tt+it+11]=J.itemSize===4?i.w:1)}}f={count:u,texture:N,size:new ut(D,A)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function ug(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}class Uu extends Ge{constructor(t,e,n,i,s,o,a,l,c,h=ws){if(h!==ws&&h!==Rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ws&&(n=zi),n===void 0&&h===Rs&&(n=As),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ke,this.minFilter=l!==void 0?l:Ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Nu=new Ge,eh=new Uu(1,1),Fu=new Au,Ou=new Jd,Bu=new Lu,nh=[],ih=[],sh=new Float32Array(16),rh=new Float32Array(9),oh=new Float32Array(4);function Us(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=nh[i];if(s===void 0&&(s=new Float32Array(i),nh[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ne(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Fe(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Fo(r,t){let e=ih[t];e===void 0&&(e=new Int32Array(t),ih[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function fg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function dg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;r.uniform2fv(this.addr,t),Fe(e,t)}}function pg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;r.uniform3fv(this.addr,t),Fe(e,t)}}function mg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;r.uniform4fv(this.addr,t),Fe(e,t)}}function gg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;oh.set(n),r.uniformMatrix2fv(this.addr,!1,oh),Fe(e,n)}}function vg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;rh.set(n),r.uniformMatrix3fv(this.addr,!1,rh),Fe(e,n)}}function xg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;sh.set(n),r.uniformMatrix4fv(this.addr,!1,sh),Fe(e,n)}}function _g(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function yg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;r.uniform2iv(this.addr,t),Fe(e,t)}}function Mg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;r.uniform3iv(this.addr,t),Fe(e,t)}}function Sg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;r.uniform4iv(this.addr,t),Fe(e,t)}}function wg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function bg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;r.uniform2uiv(this.addr,t),Fe(e,t)}}function Tg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;r.uniform3uiv(this.addr,t),Fe(e,t)}}function Eg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;r.uniform4uiv(this.addr,t),Fe(e,t)}}function Ag(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(eh.compareFunction=wu,s=eh):s=Nu,e.setTexture2D(t||s,i)}function Rg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ou,i)}function Cg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Bu,i)}function Pg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Fu,i)}function Ig(r){switch(r){case 5126:return fg;case 35664:return dg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return vg;case 35676:return xg;case 5124:case 35670:return _g;case 35667:case 35671:return yg;case 35668:case 35672:return Mg;case 35669:case 35673:return Sg;case 5125:return wg;case 36294:return bg;case 36295:return Tg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Pg}}function Lg(r,t){r.uniform1fv(this.addr,t)}function Dg(r,t){const e=Us(t,this.size,2);r.uniform2fv(this.addr,e)}function Ug(r,t){const e=Us(t,this.size,3);r.uniform3fv(this.addr,e)}function Ng(r,t){const e=Us(t,this.size,4);r.uniform4fv(this.addr,e)}function Fg(r,t){const e=Us(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Og(r,t){const e=Us(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Bg(r,t){const e=Us(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function kg(r,t){r.uniform1iv(this.addr,t)}function zg(r,t){r.uniform2iv(this.addr,t)}function Hg(r,t){r.uniform3iv(this.addr,t)}function Vg(r,t){r.uniform4iv(this.addr,t)}function Gg(r,t){r.uniform1uiv(this.addr,t)}function Wg(r,t){r.uniform2uiv(this.addr,t)}function Xg(r,t){r.uniform3uiv(this.addr,t)}function Yg(r,t){r.uniform4uiv(this.addr,t)}function qg(r,t,e){const n=this.cache,i=t.length,s=Fo(e,i);Ne(n,s)||(r.uniform1iv(this.addr,s),Fe(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Nu,s[o])}function jg(r,t,e){const n=this.cache,i=t.length,s=Fo(e,i);Ne(n,s)||(r.uniform1iv(this.addr,s),Fe(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Ou,s[o])}function Zg(r,t,e){const n=this.cache,i=t.length,s=Fo(e,i);Ne(n,s)||(r.uniform1iv(this.addr,s),Fe(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Bu,s[o])}function $g(r,t,e){const n=this.cache,i=t.length,s=Fo(e,i);Ne(n,s)||(r.uniform1iv(this.addr,s),Fe(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Fu,s[o])}function Kg(r){switch(r){case 5126:return Lg;case 35664:return Dg;case 35665:return Ug;case 35666:return Ng;case 35674:return Fg;case 35675:return Og;case 35676:return Bg;case 5124:case 35670:return kg;case 35667:case 35671:return zg;case 35668:case 35672:return Hg;case 35669:case 35673:return Vg;case 5125:return Gg;case 36294:return Wg;case 36295:return Xg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return $g}}class Jg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ig(e.type)}}class Qg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kg(e.type)}}class tv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const xa=/(\w+)(\])?(\[|\.)?/g;function ah(r,t){r.seq.push(t),r.map[t.id]=t}function ev(r,t,e){const n=r.name,i=n.length;for(xa.lastIndex=0;;){const s=xa.exec(n),o=xa.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){ah(e,c===void 0?new Jg(a,r,t):new Qg(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new tv(a),ah(e,u)),e=u}}}class lo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);ev(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function lh(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const nv=37297;let iv=0;function sv(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function rv(r){const t=le.getPrimaries(le.workingColorSpace),e=le.getPrimaries(r);let n;switch(t===e?n="":t===go&&e===mo?n="LinearDisplayP3ToLinearSRGB":t===mo&&e===go&&(n="LinearSRGBToLinearDisplayP3"),r){case Ei:case Uo:return[n,"LinearTransferOETF"];case ge:case zl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",r),[n,"LinearTransferOETF"]}}function ch(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+sv(r.getShaderSource(t),o)}else return i}function ov(r,t){const e=rv(t);return`vec4 ${r}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function av(r,t){let e;switch(t){case cd:e="Linear";break;case hd:e="Reinhard";break;case ud:e="OptimizedCineon";break;case fu:e="ACESFilmic";break;case dd:e="AgX";break;case pd:e="Neutral";break;case fd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function lv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function cv(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hv(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Ks(r){return r!==""}function hh(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function uh(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function xl(r){return r.replace(uv,dv)}const fv=new Map;function dv(r,t){let e=Kt[t];if(e===void 0){const n=fv.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return xl(e)}const pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fh(r){return r.replace(pv,mv)}function mv(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function dh(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function gv(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Pl?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Nf?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function vv(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ts:case Es:t="ENVMAP_TYPE_CUBE";break;case Lo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xv(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Es:t="ENVMAP_MODE_REFRACTION";break}return t}function _v(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Io:t="ENVMAP_BLENDING_MULTIPLY";break;case ad:t="ENVMAP_BLENDING_MIX";break;case ld:t="ENVMAP_BLENDING_ADD";break}return t}function yv(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Mv(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=gv(e),c=vv(e),h=xv(e),u=_v(e),f=yv(e),d=lv(e),g=cv(s),v=i.createProgram();let p,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ks).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ks).join(`
`),m.length>0&&(m+=`
`)):(p=[dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),m=[dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Si?av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,ov("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ks).join(`
`)),o=xl(o),o=hh(o,e),o=uh(o,e),a=xl(a),a=hh(a,e),a=uh(a,e),o=fh(o),a=fh(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=_+p+o,M=_+m+a,D=lh(i,i.VERTEX_SHADER,x),A=lh(i,i.FRAGMENT_SHADER,M);i.attachShader(v,D),i.attachShader(v,A),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function C(P){if(r.debug.checkShaderErrors){const V=i.getProgramInfoLog(v).trim(),G=i.getShaderInfoLog(D).trim(),J=i.getShaderInfoLog(A).trim();let tt=!0,j=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(tt=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,D,A);else{const it=ch(i,D,"vertex"),et=ch(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+it+`
`+et)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(G===""||J==="")&&(j=!1);j&&(P.diagnostics={runnable:tt,programLog:V,vertexShader:{log:G,prefix:p},fragmentShader:{log:J,prefix:m}})}i.deleteShader(D),i.deleteShader(A),N=new lo(i,v),S=hv(i,v)}let N;this.getUniforms=function(){return N===void 0&&C(this),N};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(v,nv)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=iv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=A,this}let Sv=0;class wv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new bv(t),e.set(t,n)),n}}class bv{constructor(t){this.id=Sv++,this.code=t,this.usedTimes=0}}function Tv(r,t,e,n,i,s,o){const a=new Vl,l=new wv,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,y,P,V,G){const J=V.fog,tt=G.geometry,j=S.isMeshStandardMaterial?V.environment:null,it=(S.isMeshStandardMaterial?e:t).get(S.envMap||j),et=it&&it.mapping===Lo?it.image.height:null,gt=g[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const Tt=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,St=Tt!==void 0?Tt.length:0;let zt=0;tt.morphAttributes.position!==void 0&&(zt=1),tt.morphAttributes.normal!==void 0&&(zt=2),tt.morphAttributes.color!==void 0&&(zt=3);let Zt,T,I,F;if(gt){const se=Hn[gt];Zt=se.vertexShader,T=se.fragmentShader}else Zt=S.vertexShader,T=S.fragmentShader,l.update(S),I=l.getVertexShaderID(S),F=l.getFragmentShaderID(S);const k=r.getRenderTarget(),O=G.isInstancedMesh===!0,B=G.isBatchedMesh===!0,W=!!S.map,nt=!!S.matcap,w=!!it,Y=!!S.aoMap,Z=!!S.lightMap,rt=!!S.bumpMap,st=!!S.normalMap,_t=!!S.displacementMap,mt=!!S.emissiveMap,Et=!!S.metalnessMap,U=!!S.roughnessMap,b=S.anisotropy>0,K=S.clearcoat>0,ht=S.dispersion>0,ct=S.iridescence>0,lt=S.sheen>0,Dt=S.transmission>0,yt=b&&!!S.anisotropyMap,At=K&&!!S.clearcoatMap,Xt=K&&!!S.clearcoatNormalMap,ft=K&&!!S.clearcoatRoughnessMap,bt=ct&&!!S.iridescenceMap,ee=ct&&!!S.iridescenceThicknessMap,Vt=lt&&!!S.sheenColorMap,Ct=lt&&!!S.sheenRoughnessMap,Wt=!!S.specularMap,Qt=!!S.specularColorMap,xe=!!S.specularIntensityMap,z=Dt&&!!S.transmissionMap,dt=Dt&&!!S.thicknessMap,ot=!!S.gradientMap,at=!!S.alphaMap,vt=S.alphaTest>0,Bt=!!S.alphaHash,ne=!!S.extensions;let Ae=Si;S.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ae=r.toneMapping);const We={shaderID:gt,shaderType:S.type,shaderName:S.name,vertexShader:Zt,fragmentShader:T,defines:S.defines,customVertexShaderID:I,customFragmentShaderID:F,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:B,batchingColor:B&&G._colorsTexture!==null,instancing:O,instancingColor:O&&G.instanceColor!==null,instancingMorph:O&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:k===null?r.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Ei,alphaToCoverage:!!S.alphaToCoverage,map:W,matcap:nt,envMap:w,envMapMode:w&&it.mapping,envMapCubeUVHeight:et,aoMap:Y,lightMap:Z,bumpMap:rt,normalMap:st,displacementMap:f&&_t,emissiveMap:mt,normalMapObjectSpace:st&&S.normalMapType===Md,normalMapTangentSpace:st&&S.normalMapType===Do,metalnessMap:Et,roughnessMap:U,anisotropy:b,anisotropyMap:yt,clearcoat:K,clearcoatMap:At,clearcoatNormalMap:Xt,clearcoatRoughnessMap:ft,dispersion:ht,iridescence:ct,iridescenceMap:bt,iridescenceThicknessMap:ee,sheen:lt,sheenColorMap:Vt,sheenRoughnessMap:Ct,specularMap:Wt,specularColorMap:Qt,specularIntensityMap:xe,transmission:Dt,transmissionMap:z,thicknessMap:dt,gradientMap:ot,opaque:S.transparent===!1&&S.blending===Ss&&S.alphaToCoverage===!1,alphaMap:at,alphaTest:vt,alphaHash:Bt,combine:S.combine,mapUv:W&&v(S.map.channel),aoMapUv:Y&&v(S.aoMap.channel),lightMapUv:Z&&v(S.lightMap.channel),bumpMapUv:rt&&v(S.bumpMap.channel),normalMapUv:st&&v(S.normalMap.channel),displacementMapUv:_t&&v(S.displacementMap.channel),emissiveMapUv:mt&&v(S.emissiveMap.channel),metalnessMapUv:Et&&v(S.metalnessMap.channel),roughnessMapUv:U&&v(S.roughnessMap.channel),anisotropyMapUv:yt&&v(S.anisotropyMap.channel),clearcoatMapUv:At&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&v(S.sheenRoughnessMap.channel),specularMapUv:Wt&&v(S.specularMap.channel),specularColorMapUv:Qt&&v(S.specularColorMap.channel),specularIntensityMapUv:xe&&v(S.specularIntensityMap.channel),transmissionMapUv:z&&v(S.transmissionMap.channel),thicknessMapUv:dt&&v(S.thicknessMap.channel),alphaMapUv:at&&v(S.alphaMap.channel),vertexTangents:!!tt.attributes.tangent&&(st||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!tt.attributes.uv&&(W||at),fog:!!J,useFog:S.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:G.isSkinnedMesh===!0,morphTargets:tt.morphAttributes.position!==void 0,morphNormals:tt.morphAttributes.normal!==void 0,morphColors:tt.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:zt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ae,decodeVideoTexture:W&&S.map.isVideoTexture===!0&&le.getTransfer(S.map.colorSpace)===me,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ee,flipSided:S.side===Je,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ne&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&S.extensions.multiDraw===!0||B)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return We.vertexUv1s=c.has(1),We.vertexUv2s=c.has(2),We.vertexUv3s=c.has(3),c.clear(),We}function m(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)y.push(P),y.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(_(y,S),x(y,S),y.push(r.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function _(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function x(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.skinning&&a.enable(4),y.morphTargets&&a.enable(5),y.morphNormals&&a.enable(6),y.morphColors&&a.enable(7),y.premultipliedAlpha&&a.enable(8),y.shadowMapEnabled&&a.enable(9),y.doubleSided&&a.enable(10),y.flipSided&&a.enable(11),y.useDepthPacking&&a.enable(12),y.dithering&&a.enable(13),y.transmission&&a.enable(14),y.sheen&&a.enable(15),y.opaque&&a.enable(16),y.pointsUvs&&a.enable(17),y.decodeVideoTexture&&a.enable(18),y.alphaToCoverage&&a.enable(19),S.push(a.mask)}function M(S){const y=g[S.type];let P;if(y){const V=Hn[y];P=Hi.clone(V.uniforms)}else P=S.uniforms;return P}function D(S,y){let P;for(let V=0,G=h.length;V<G;V++){const J=h[V];if(J.cacheKey===y){P=J,++P.usedTimes;break}}return P===void 0&&(P=new Mv(r,y,S,s),h.push(P)),P}function A(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function C(S){l.remove(S)}function N(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:M,acquireProgram:D,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:N}}function Ev(){let r=new WeakMap;function t(s){let o=r.get(s);return o===void 0&&(o={},r.set(s,o)),o}function e(s){r.delete(s)}function n(s,o,a){r.get(s)[o]=a}function i(){r=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function Av(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function ph(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function mh(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,g,v,p){let m=r[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},r[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=p),t++,m}function a(u,f,d,g,v,p){const m=o(u,f,d,g,v,p);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):e.push(m)}function l(u,f,d,g,v,p){const m=o(u,f,d,g,v,p);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||Av),n.length>1&&n.sort(f||ph),i.length>1&&i.sort(f||ph)}function h(){for(let u=t,f=r.length;u<f;u++){const d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function Rv(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new mh,r.set(n,[o])):i>=s.length?(o=new mh,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Cv(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new E,color:new Mt};break;case"SpotLight":e={position:new E,direction:new E,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new E,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new E,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new E,halfWidth:new E,halfHeight:new E};break}return r[t.id]=e,e}}}function Pv(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let Iv=0;function Lv(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Dv(r){const t=new Cv,e=Pv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new E);const i=new E,s=new Rt,o=new Rt;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,v=0,p=0,m=0,_=0,x=0,M=0,D=0,A=0,C=0;c.sort(Lv);for(let S=0,y=c.length;S<y;S++){const P=c[S],V=P.color,G=P.intensity,J=P.distance,tt=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=V.r*G,u+=V.g*G,f+=V.b*G;else if(P.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(P.sh.coefficients[j],G);C++}else if(P.isDirectionalLight){const j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const it=P.shadow,et=e.get(P);et.shadowIntensity=it.intensity,et.shadowBias=it.bias,et.shadowNormalBias=it.normalBias,et.shadowRadius=it.radius,et.shadowMapSize=it.mapSize,n.directionalShadow[d]=et,n.directionalShadowMap[d]=tt,n.directionalShadowMatrix[d]=P.shadow.matrix,_++}n.directional[d]=j,d++}else if(P.isSpotLight){const j=t.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(V).multiplyScalar(G),j.distance=J,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,n.spot[v]=j;const it=P.shadow;if(P.map&&(n.spotLightMap[D]=P.map,D++,it.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[v]=it.matrix,P.castShadow){const et=e.get(P);et.shadowIntensity=it.intensity,et.shadowBias=it.bias,et.shadowNormalBias=it.normalBias,et.shadowRadius=it.radius,et.shadowMapSize=it.mapSize,n.spotShadow[v]=et,n.spotShadowMap[v]=tt,M++}v++}else if(P.isRectAreaLight){const j=t.get(P);j.color.copy(V).multiplyScalar(G),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=j,p++}else if(P.isPointLight){const j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),j.distance=P.distance,j.decay=P.decay,P.castShadow){const it=P.shadow,et=e.get(P);et.shadowIntensity=it.intensity,et.shadowBias=it.bias,et.shadowNormalBias=it.normalBias,et.shadowRadius=it.radius,et.shadowMapSize=it.mapSize,et.shadowCameraNear=it.camera.near,et.shadowCameraFar=it.camera.far,n.pointShadow[g]=et,n.pointShadowMap[g]=tt,n.pointShadowMatrix[g]=P.shadow.matrix,x++}n.point[g]=j,g++}else if(P.isHemisphereLight){const j=t.get(P);j.skyColor.copy(P.color).multiplyScalar(G),j.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[m]=j,m++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const N=n.hash;(N.directionalLength!==d||N.pointLength!==g||N.spotLength!==v||N.rectAreaLength!==p||N.hemiLength!==m||N.numDirectionalShadows!==_||N.numPointShadows!==x||N.numSpotShadows!==M||N.numSpotMaps!==D||N.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=M+D-A,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,N.directionalLength=d,N.pointLength=g,N.spotLength=v,N.rectAreaLength=p,N.hemiLength=m,N.numDirectionalShadows=_,N.numPointShadows=x,N.numSpotShadows=M,N.numSpotMaps=D,N.numLightProbes=C,n.version=Iv++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0;const p=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){const x=c[m];if(x.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),u++}else if(x.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),d++}else if(x.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),o.identity(),s.copy(x.matrixWorld),s.premultiply(p),o.extractRotation(s),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){const M=n.hemi[v];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:n}}function gh(r){const t=new Dv(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Uv(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new gh(r),t.set(i,[a])):s>=o.length?(a=new gh(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Nv extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Fv extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bv=`uniform sampler2D shadow_pass;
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
}`;function kv(r,t,e){let n=new Wl;const i=new ut,s=new ut,o=new jt,a=new Nv({depthPacking:yd}),l=new Fv,c={},h=e.maxTextureSize,u={[wi]:Je,[Je]:wi,[Ee]:Ee},f=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Ov,fragmentShader:Bv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new pe;g.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ut(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pl;let m=this.type;this.render=function(A,C,N){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const S=r.getRenderTarget(),y=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),V=r.state;V.setBlending(Mi),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const G=m!==Jn&&this.type===Jn,J=m===Jn&&this.type!==Jn;for(let tt=0,j=A.length;tt<j;tt++){const it=A[tt],et=it.shadow;if(et===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;i.copy(et.mapSize);const gt=et.getFrameExtents();if(i.multiply(gt),s.copy(et.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/gt.x),i.x=s.x*gt.x,et.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/gt.y),i.y=s.y*gt.y,et.mapSize.y=s.y)),et.map===null||G===!0||J===!0){const St=this.type!==Jn?{minFilter:Ke,magFilter:Ke}:{};et.map!==null&&et.map.dispose(),et.map=new bi(i.x,i.y,St),et.map.texture.name=it.name+".shadowMap",et.camera.updateProjectionMatrix()}r.setRenderTarget(et.map),r.clear();const Tt=et.getViewportCount();for(let St=0;St<Tt;St++){const zt=et.getViewport(St);o.set(s.x*zt.x,s.y*zt.y,s.x*zt.z,s.y*zt.w),V.viewport(o),et.updateMatrices(it,St),n=et.getFrustum(),M(C,N,et.camera,it,this.type)}et.isPointLightShadow!==!0&&this.type===Jn&&_(et,N),et.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(S,y,P)};function _(A,C){const N=t.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new bi(i.x,i.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(C,null,N,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(C,null,N,d,v,null)}function x(A,C,N,S){let y=null;const P=N.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)y=P;else if(y=N.isPointLight===!0?l:a,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const V=y.uuid,G=C.uuid;let J=c[V];J===void 0&&(J={},c[V]=J);let tt=J[G];tt===void 0&&(tt=y.clone(),J[G]=tt,C.addEventListener("dispose",D)),y=tt}if(y.visible=C.visible,y.wireframe=C.wireframe,S===Jn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,N.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const V=r.properties.get(y);V.light=N}return y}function M(A,C,N,S,y){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Jn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,A.matrixWorld);const G=t.update(A),J=A.material;if(Array.isArray(J)){const tt=G.groups;for(let j=0,it=tt.length;j<it;j++){const et=tt[j],gt=J[et.materialIndex];if(gt&&gt.visible){const Tt=x(A,gt,S,y);A.onBeforeShadow(r,A,C,N,G,Tt,et),r.renderBufferDirect(N,null,G,Tt,A,et),A.onAfterShadow(r,A,C,N,G,Tt,et)}}}else if(J.visible){const tt=x(A,J,S,y);A.onBeforeShadow(r,A,C,N,G,tt,null),r.renderBufferDirect(N,null,G,tt,A,null),A.onAfterShadow(r,A,C,N,G,tt,null)}}const V=A.children;for(let G=0,J=V.length;G<J;G++)M(V[G],C,N,S,y)}function D(A){A.target.removeEventListener("dispose",D);for(const N in c){const S=c[N],y=A.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}function zv(r){function t(){let z=!1;const dt=new jt;let ot=null;const at=new jt(0,0,0,0);return{setMask:function(vt){ot!==vt&&!z&&(r.colorMask(vt,vt,vt,vt),ot=vt)},setLocked:function(vt){z=vt},setClear:function(vt,Bt,ne,Ae,We){We===!0&&(vt*=Ae,Bt*=Ae,ne*=Ae),dt.set(vt,Bt,ne,Ae),at.equals(dt)===!1&&(r.clearColor(vt,Bt,ne,Ae),at.copy(dt))},reset:function(){z=!1,ot=null,at.set(-1,0,0,0)}}}function e(){let z=!1,dt=null,ot=null,at=null;return{setTest:function(vt){vt?F(r.DEPTH_TEST):k(r.DEPTH_TEST)},setMask:function(vt){dt!==vt&&!z&&(r.depthMask(vt),dt=vt)},setFunc:function(vt){if(ot!==vt){switch(vt){case td:r.depthFunc(r.NEVER);break;case ed:r.depthFunc(r.ALWAYS);break;case nd:r.depthFunc(r.LESS);break;case co:r.depthFunc(r.LEQUAL);break;case id:r.depthFunc(r.EQUAL);break;case sd:r.depthFunc(r.GEQUAL);break;case rd:r.depthFunc(r.GREATER);break;case od:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ot=vt}},setLocked:function(vt){z=vt},setClear:function(vt){at!==vt&&(r.clearDepth(vt),at=vt)},reset:function(){z=!1,dt=null,ot=null,at=null}}}function n(){let z=!1,dt=null,ot=null,at=null,vt=null,Bt=null,ne=null,Ae=null,We=null;return{setTest:function(se){z||(se?F(r.STENCIL_TEST):k(r.STENCIL_TEST))},setMask:function(se){dt!==se&&!z&&(r.stencilMask(se),dt=se)},setFunc:function(se,Wn,zn){(ot!==se||at!==Wn||vt!==zn)&&(r.stencilFunc(se,Wn,zn),ot=se,at=Wn,vt=zn)},setOp:function(se,Wn,zn){(Bt!==se||ne!==Wn||Ae!==zn)&&(r.stencilOp(se,Wn,zn),Bt=se,ne=Wn,Ae=zn)},setLocked:function(se){z=se},setClear:function(se){We!==se&&(r.clearStencil(se),We=se)},reset:function(){z=!1,dt=null,ot=null,at=null,vt=null,Bt=null,ne=null,Ae=null,We=null}}}const i=new t,s=new e,o=new n,a=new WeakMap,l=new WeakMap;let c={},h={},u=new WeakMap,f=[],d=null,g=!1,v=null,p=null,m=null,_=null,x=null,M=null,D=null,A=new Mt(0,0,0),C=0,N=!1,S=null,y=null,P=null,V=null,G=null;const J=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let tt=!1,j=0;const it=r.getParameter(r.VERSION);it.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(it)[1]),tt=j>=1):it.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),tt=j>=2);let et=null,gt={};const Tt=r.getParameter(r.SCISSOR_BOX),St=r.getParameter(r.VIEWPORT),zt=new jt().fromArray(Tt),Zt=new jt().fromArray(St);function T(z,dt,ot,at){const vt=new Uint8Array(4),Bt=r.createTexture();r.bindTexture(z,Bt),r.texParameteri(z,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(z,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ne=0;ne<ot;ne++)z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY?r.texImage3D(dt,0,r.RGBA,1,1,at,0,r.RGBA,r.UNSIGNED_BYTE,vt):r.texImage2D(dt+ne,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,vt);return Bt}const I={};I[r.TEXTURE_2D]=T(r.TEXTURE_2D,r.TEXTURE_2D,1),I[r.TEXTURE_CUBE_MAP]=T(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[r.TEXTURE_2D_ARRAY]=T(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),I[r.TEXTURE_3D]=T(r.TEXTURE_3D,r.TEXTURE_3D,1,1),i.setClear(0,0,0,1),s.setClear(1),o.setClear(0),F(r.DEPTH_TEST),s.setFunc(co),rt(!1),st(Mc),F(r.CULL_FACE),Y(Mi);function F(z){c[z]!==!0&&(r.enable(z),c[z]=!0)}function k(z){c[z]!==!1&&(r.disable(z),c[z]=!1)}function O(z,dt){return h[z]!==dt?(r.bindFramebuffer(z,dt),h[z]=dt,z===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=dt),z===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=dt),!0):!1}function B(z,dt){let ot=f,at=!1;if(z){ot=u.get(dt),ot===void 0&&(ot=[],u.set(dt,ot));const vt=z.textures;if(ot.length!==vt.length||ot[0]!==r.COLOR_ATTACHMENT0){for(let Bt=0,ne=vt.length;Bt<ne;Bt++)ot[Bt]=r.COLOR_ATTACHMENT0+Bt;ot.length=vt.length,at=!0}}else ot[0]!==r.BACK&&(ot[0]=r.BACK,at=!0);at&&r.drawBuffers(ot)}function W(z){return d!==z?(r.useProgram(z),d=z,!0):!1}const nt={[Bi]:r.FUNC_ADD,[Of]:r.FUNC_SUBTRACT,[Bf]:r.FUNC_REVERSE_SUBTRACT};nt[kf]=r.MIN,nt[zf]=r.MAX;const w={[Hf]:r.ZERO,[Vf]:r.ONE,[Gf]:r.SRC_COLOR,[za]:r.SRC_ALPHA,[Zf]:r.SRC_ALPHA_SATURATE,[qf]:r.DST_COLOR,[Xf]:r.DST_ALPHA,[Wf]:r.ONE_MINUS_SRC_COLOR,[Ha]:r.ONE_MINUS_SRC_ALPHA,[jf]:r.ONE_MINUS_DST_COLOR,[Yf]:r.ONE_MINUS_DST_ALPHA,[$f]:r.CONSTANT_COLOR,[Kf]:r.ONE_MINUS_CONSTANT_COLOR,[Jf]:r.CONSTANT_ALPHA,[Qf]:r.ONE_MINUS_CONSTANT_ALPHA};function Y(z,dt,ot,at,vt,Bt,ne,Ae,We,se){if(z===Mi){g===!0&&(k(r.BLEND),g=!1);return}if(g===!1&&(F(r.BLEND),g=!0),z!==Ff){if(z!==v||se!==N){if((p!==Bi||x!==Bi)&&(r.blendEquation(r.FUNC_ADD),p=Bi,x=Bi),se)switch(z){case Ss:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Sc:r.blendFunc(r.ONE,r.ONE);break;case wc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case bc:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ss:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Sc:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case wc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case bc:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}m=null,_=null,M=null,D=null,A.set(0,0,0),C=0,v=z,N=se}return}vt=vt||dt,Bt=Bt||ot,ne=ne||at,(dt!==p||vt!==x)&&(r.blendEquationSeparate(nt[dt],nt[vt]),p=dt,x=vt),(ot!==m||at!==_||Bt!==M||ne!==D)&&(r.blendFuncSeparate(w[ot],w[at],w[Bt],w[ne]),m=ot,_=at,M=Bt,D=ne),(Ae.equals(A)===!1||We!==C)&&(r.blendColor(Ae.r,Ae.g,Ae.b,We),A.copy(Ae),C=We),v=z,N=!1}function Z(z,dt){z.side===Ee?k(r.CULL_FACE):F(r.CULL_FACE);let ot=z.side===Je;dt&&(ot=!ot),rt(ot),z.blending===Ss&&z.transparent===!1?Y(Mi):Y(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),s.setFunc(z.depthFunc),s.setTest(z.depthTest),s.setMask(z.depthWrite),i.setMask(z.colorWrite);const at=z.stencilWrite;o.setTest(at),at&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),mt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?F(r.SAMPLE_ALPHA_TO_COVERAGE):k(r.SAMPLE_ALPHA_TO_COVERAGE)}function rt(z){S!==z&&(z?r.frontFace(r.CW):r.frontFace(r.CCW),S=z)}function st(z){z!==Df?(F(r.CULL_FACE),z!==y&&(z===Mc?r.cullFace(r.BACK):z===Uf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):k(r.CULL_FACE),y=z}function _t(z){z!==P&&(tt&&r.lineWidth(z),P=z)}function mt(z,dt,ot){z?(F(r.POLYGON_OFFSET_FILL),(V!==dt||G!==ot)&&(r.polygonOffset(dt,ot),V=dt,G=ot)):k(r.POLYGON_OFFSET_FILL)}function Et(z){z?F(r.SCISSOR_TEST):k(r.SCISSOR_TEST)}function U(z){z===void 0&&(z=r.TEXTURE0+J-1),et!==z&&(r.activeTexture(z),et=z)}function b(z,dt,ot){ot===void 0&&(et===null?ot=r.TEXTURE0+J-1:ot=et);let at=gt[ot];at===void 0&&(at={type:void 0,texture:void 0},gt[ot]=at),(at.type!==z||at.texture!==dt)&&(et!==ot&&(r.activeTexture(ot),et=ot),r.bindTexture(z,dt||I[z]),at.type=z,at.texture=dt)}function K(){const z=gt[et];z!==void 0&&z.type!==void 0&&(r.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ht(){try{r.compressedTexImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ct(){try{r.compressedTexImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function lt(){try{r.texSubImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Dt(){try{r.texSubImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function yt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Xt(){try{r.texStorage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(){try{r.texStorage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function bt(){try{r.texImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ee(){try{r.texImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Vt(z){zt.equals(z)===!1&&(r.scissor(z.x,z.y,z.z,z.w),zt.copy(z))}function Ct(z){Zt.equals(z)===!1&&(r.viewport(z.x,z.y,z.z,z.w),Zt.copy(z))}function Wt(z,dt){let ot=l.get(dt);ot===void 0&&(ot=new WeakMap,l.set(dt,ot));let at=ot.get(z);at===void 0&&(at=r.getUniformBlockIndex(dt,z.name),ot.set(z,at))}function Qt(z,dt){const at=l.get(dt).get(z);a.get(dt)!==at&&(r.uniformBlockBinding(dt,at,z.__bindingPointIndex),a.set(dt,at))}function xe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},et=null,gt={},h={},u=new WeakMap,f=[],d=null,g=!1,v=null,p=null,m=null,_=null,x=null,M=null,D=null,A=new Mt(0,0,0),C=0,N=!1,S=null,y=null,P=null,V=null,G=null,zt.set(0,0,r.canvas.width,r.canvas.height),Zt.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),o.reset()}return{buffers:{color:i,depth:s,stencil:o},enable:F,disable:k,bindFramebuffer:O,drawBuffers:B,useProgram:W,setBlending:Y,setMaterial:Z,setFlipSided:rt,setCullFace:st,setLineWidth:_t,setPolygonOffset:mt,setScissorTest:Et,activeTexture:U,bindTexture:b,unbindTexture:K,compressedTexImage2D:ht,compressedTexImage3D:ct,texImage2D:bt,texImage3D:ee,updateUBOMapping:Wt,uniformBlockBinding:Qt,texStorage2D:Xt,texStorage3D:ft,texSubImage2D:lt,texSubImage3D:Dt,compressedTexSubImage2D:yt,compressedTexSubImage3D:At,scissor:Vt,viewport:Ct,reset:xe}}function vh(r,t,e,n){const i=Hv(n);switch(e){case vu:return r*t;case _u:return r*t;case yu:return r*t*2;case Ul:return r*t/i.components*i.byteLength;case Nl:return r*t/i.components*i.byteLength;case Mu:return r*t*2/i.components*i.byteLength;case Fl:return r*t*2/i.components*i.byteLength;case xu:return r*t*3/i.components*i.byteLength;case mn:return r*t*4/i.components*i.byteLength;case Ol:return r*t*4/i.components*i.byteLength;case io:case so:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ro:case oo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Xa:case qa:return Math.max(r,16)*Math.max(t,8)/4;case Wa:case Ya:return Math.max(r,8)*Math.max(t,8)/2;case ja:case Za:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case $a:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case tl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case el:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case nl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case il:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case sl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case ol:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case al:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case ll:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case cl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case hl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case ao:case ul:case fl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Su:case dl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case pl:case ml:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hv(r){switch(r){case si:case pu:return{byteLength:1,components:1};case ar:case mu:case Ds:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case zi:case Il:case Fn:return{byteLength:4,components:1};case gu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function Vv(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,b){return d?new OffscreenCanvas(U,b):lr("canvas")}function v(U,b,K){let ht=1;const ct=Et(U);if((ct.width>K||ct.height>K)&&(ht=K/Math.max(ct.width,ct.height)),ht<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const lt=Math.floor(ht*ct.width),Dt=Math.floor(ht*ct.height);u===void 0&&(u=g(lt,Dt));const yt=b?g(lt,Dt):u;return yt.width=lt,yt.height=Dt,yt.getContext("2d").drawImage(U,0,0,lt,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+lt+"x"+Dt+")."),yt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),U;return U}function p(U){return U.generateMipmaps&&U.minFilter!==Ke&&U.minFilter!==bn}function m(U){r.generateMipmap(U)}function _(U,b,K,ht,ct=!1){if(U!==null){if(r[U]!==void 0)return r[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let lt=b;if(b===r.RED&&(K===r.FLOAT&&(lt=r.R32F),K===r.HALF_FLOAT&&(lt=r.R16F),K===r.UNSIGNED_BYTE&&(lt=r.R8)),b===r.RED_INTEGER&&(K===r.UNSIGNED_BYTE&&(lt=r.R8UI),K===r.UNSIGNED_SHORT&&(lt=r.R16UI),K===r.UNSIGNED_INT&&(lt=r.R32UI),K===r.BYTE&&(lt=r.R8I),K===r.SHORT&&(lt=r.R16I),K===r.INT&&(lt=r.R32I)),b===r.RG&&(K===r.FLOAT&&(lt=r.RG32F),K===r.HALF_FLOAT&&(lt=r.RG16F),K===r.UNSIGNED_BYTE&&(lt=r.RG8)),b===r.RG_INTEGER&&(K===r.UNSIGNED_BYTE&&(lt=r.RG8UI),K===r.UNSIGNED_SHORT&&(lt=r.RG16UI),K===r.UNSIGNED_INT&&(lt=r.RG32UI),K===r.BYTE&&(lt=r.RG8I),K===r.SHORT&&(lt=r.RG16I),K===r.INT&&(lt=r.RG32I)),b===r.RGB&&K===r.UNSIGNED_INT_5_9_9_9_REV&&(lt=r.RGB9_E5),b===r.RGBA){const Dt=ct?po:le.getTransfer(ht);K===r.FLOAT&&(lt=r.RGBA32F),K===r.HALF_FLOAT&&(lt=r.RGBA16F),K===r.UNSIGNED_BYTE&&(lt=Dt===me?r.SRGB8_ALPHA8:r.RGBA8),K===r.UNSIGNED_SHORT_4_4_4_4&&(lt=r.RGBA4),K===r.UNSIGNED_SHORT_5_5_5_1&&(lt=r.RGB5_A1)}return(lt===r.R16F||lt===r.R32F||lt===r.RG16F||lt===r.RG32F||lt===r.RGBA16F||lt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function x(U,b){let K;return U?b===null||b===zi||b===As?K=r.DEPTH24_STENCIL8:b===Fn?K=r.DEPTH32F_STENCIL8:b===ar&&(K=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===zi||b===As?K=r.DEPTH_COMPONENT24:b===Fn?K=r.DEPTH_COMPONENT32F:b===ar&&(K=r.DEPTH_COMPONENT16),K}function M(U,b){return p(U)===!0||U.isFramebufferTexture&&U.minFilter!==Ke&&U.minFilter!==bn?Math.log2(Math.max(b.width,b.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?b.mipmaps.length:1}function D(U){const b=U.target;b.removeEventListener("dispose",D),C(b),b.isVideoTexture&&h.delete(b)}function A(U){const b=U.target;b.removeEventListener("dispose",A),S(b)}function C(U){const b=n.get(U);if(b.__webglInit===void 0)return;const K=U.source,ht=f.get(K);if(ht){const ct=ht[b.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&N(U),Object.keys(ht).length===0&&f.delete(K)}n.remove(U)}function N(U){const b=n.get(U);r.deleteTexture(b.__webglTexture);const K=U.source,ht=f.get(K);delete ht[b.__cacheKey],o.memory.textures--}function S(U){const b=n.get(U);if(U.depthTexture&&U.depthTexture.dispose(),U.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(b.__webglFramebuffer[ht]))for(let ct=0;ct<b.__webglFramebuffer[ht].length;ct++)r.deleteFramebuffer(b.__webglFramebuffer[ht][ct]);else r.deleteFramebuffer(b.__webglFramebuffer[ht]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[ht])}else{if(Array.isArray(b.__webglFramebuffer))for(let ht=0;ht<b.__webglFramebuffer.length;ht++)r.deleteFramebuffer(b.__webglFramebuffer[ht]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ht=0;ht<b.__webglColorRenderbuffer.length;ht++)b.__webglColorRenderbuffer[ht]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[ht]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const K=U.textures;for(let ht=0,ct=K.length;ht<ct;ht++){const lt=n.get(K[ht]);lt.__webglTexture&&(r.deleteTexture(lt.__webglTexture),o.memory.textures--),n.remove(K[ht])}n.remove(U)}let y=0;function P(){y=0}function V(){const U=y;return U>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+i.maxTextures),y+=1,U}function G(U){const b=[];return b.push(U.wrapS),b.push(U.wrapT),b.push(U.wrapR||0),b.push(U.magFilter),b.push(U.minFilter),b.push(U.anisotropy),b.push(U.internalFormat),b.push(U.format),b.push(U.type),b.push(U.generateMipmaps),b.push(U.premultiplyAlpha),b.push(U.flipY),b.push(U.unpackAlignment),b.push(U.colorSpace),b.join()}function J(U,b){const K=n.get(U);if(U.isVideoTexture&&_t(U),U.isRenderTargetTexture===!1&&U.version>0&&K.__version!==U.version){const ht=U.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Zt(K,U,b);return}}e.bindTexture(r.TEXTURE_2D,K.__webglTexture,r.TEXTURE0+b)}function tt(U,b){const K=n.get(U);if(U.version>0&&K.__version!==U.version){Zt(K,U,b);return}e.bindTexture(r.TEXTURE_2D_ARRAY,K.__webglTexture,r.TEXTURE0+b)}function j(U,b){const K=n.get(U);if(U.version>0&&K.__version!==U.version){Zt(K,U,b);return}e.bindTexture(r.TEXTURE_3D,K.__webglTexture,r.TEXTURE0+b)}function it(U,b){const K=n.get(U);if(U.version>0&&K.__version!==U.version){T(K,U,b);return}e.bindTexture(r.TEXTURE_CUBE_MAP,K.__webglTexture,r.TEXTURE0+b)}const et={[on]:r.REPEAT,[Qn]:r.CLAMP_TO_EDGE,[Ga]:r.MIRRORED_REPEAT},gt={[Ke]:r.NEAREST,[gd]:r.NEAREST_MIPMAP_NEAREST,[Sr]:r.NEAREST_MIPMAP_LINEAR,[bn]:r.LINEAR,[qo]:r.LINEAR_MIPMAP_NEAREST,[ti]:r.LINEAR_MIPMAP_LINEAR},Tt={[Sd]:r.NEVER,[Rd]:r.ALWAYS,[wd]:r.LESS,[wu]:r.LEQUAL,[bd]:r.EQUAL,[Ad]:r.GEQUAL,[Td]:r.GREATER,[Ed]:r.NOTEQUAL};function St(U,b){if(b.type===Fn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===bn||b.magFilter===qo||b.magFilter===Sr||b.magFilter===ti||b.minFilter===bn||b.minFilter===qo||b.minFilter===Sr||b.minFilter===ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(U,r.TEXTURE_WRAP_S,et[b.wrapS]),r.texParameteri(U,r.TEXTURE_WRAP_T,et[b.wrapT]),(U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY)&&r.texParameteri(U,r.TEXTURE_WRAP_R,et[b.wrapR]),r.texParameteri(U,r.TEXTURE_MAG_FILTER,gt[b.magFilter]),r.texParameteri(U,r.TEXTURE_MIN_FILTER,gt[b.minFilter]),b.compareFunction&&(r.texParameteri(U,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(U,r.TEXTURE_COMPARE_FUNC,Tt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ke||b.minFilter!==Sr&&b.minFilter!==ti||b.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const K=t.get("EXT_texture_filter_anisotropic");r.texParameterf(U,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function zt(U,b){let K=!1;U.__webglInit===void 0&&(U.__webglInit=!0,b.addEventListener("dispose",D));const ht=b.source;let ct=f.get(ht);ct===void 0&&(ct={},f.set(ht,ct));const lt=G(b);if(lt!==U.__cacheKey){ct[lt]===void 0&&(ct[lt]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ct[lt].usedTimes++;const Dt=ct[U.__cacheKey];Dt!==void 0&&(ct[U.__cacheKey].usedTimes--,Dt.usedTimes===0&&N(b)),U.__cacheKey=lt,U.__webglTexture=ct[lt].texture}return K}function Zt(U,b,K){let ht=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ht=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ht=r.TEXTURE_3D);const ct=zt(U,b),lt=b.source;e.bindTexture(ht,U.__webglTexture,r.TEXTURE0+K);const Dt=n.get(lt);if(lt.version!==Dt.__version||ct===!0){e.activeTexture(r.TEXTURE0+K);const yt=le.getPrimaries(le.workingColorSpace),At=b.colorSpace===yi?null:le.getPrimaries(b.colorSpace),Xt=b.colorSpace===yi||yt===At?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let ft=v(b.image,!1,i.maxTextureSize);ft=mt(b,ft);const bt=s.convert(b.format,b.colorSpace),ee=s.convert(b.type);let Vt=_(b.internalFormat,bt,ee,b.colorSpace,b.isVideoTexture);St(ht,b);let Ct;const Wt=b.mipmaps,Qt=b.isVideoTexture!==!0,xe=Dt.__version===void 0||ct===!0,z=lt.dataReady,dt=M(b,ft);if(b.isDepthTexture)Vt=x(b.format===Rs,b.type),xe&&(Qt?e.texStorage2D(r.TEXTURE_2D,1,Vt,ft.width,ft.height):e.texImage2D(r.TEXTURE_2D,0,Vt,ft.width,ft.height,0,bt,ee,null));else if(b.isDataTexture)if(Wt.length>0){Qt&&xe&&e.texStorage2D(r.TEXTURE_2D,dt,Vt,Wt[0].width,Wt[0].height);for(let ot=0,at=Wt.length;ot<at;ot++)Ct=Wt[ot],Qt?z&&e.texSubImage2D(r.TEXTURE_2D,ot,0,0,Ct.width,Ct.height,bt,ee,Ct.data):e.texImage2D(r.TEXTURE_2D,ot,Vt,Ct.width,Ct.height,0,bt,ee,Ct.data);b.generateMipmaps=!1}else Qt?(xe&&e.texStorage2D(r.TEXTURE_2D,dt,Vt,ft.width,ft.height),z&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ft.width,ft.height,bt,ee,ft.data)):e.texImage2D(r.TEXTURE_2D,0,Vt,ft.width,ft.height,0,bt,ee,ft.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Qt&&xe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,dt,Vt,Wt[0].width,Wt[0].height,ft.depth);for(let ot=0,at=Wt.length;ot<at;ot++)if(Ct=Wt[ot],b.format!==mn)if(bt!==null)if(Qt){if(z)if(b.layerUpdates.size>0){const vt=vh(Ct.width,Ct.height,b.format,b.type);for(const Bt of b.layerUpdates){const ne=Ct.data.subarray(Bt*vt/Ct.data.BYTES_PER_ELEMENT,(Bt+1)*vt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ot,0,0,Bt,Ct.width,Ct.height,1,bt,ne,0,0)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ot,0,0,0,Ct.width,Ct.height,ft.depth,bt,Ct.data,0,0)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ot,Vt,Ct.width,Ct.height,ft.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?z&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,ot,0,0,0,Ct.width,Ct.height,ft.depth,bt,ee,Ct.data):e.texImage3D(r.TEXTURE_2D_ARRAY,ot,Vt,Ct.width,Ct.height,ft.depth,0,bt,ee,Ct.data)}else{Qt&&xe&&e.texStorage2D(r.TEXTURE_2D,dt,Vt,Wt[0].width,Wt[0].height);for(let ot=0,at=Wt.length;ot<at;ot++)Ct=Wt[ot],b.format!==mn?bt!==null?Qt?z&&e.compressedTexSubImage2D(r.TEXTURE_2D,ot,0,0,Ct.width,Ct.height,bt,Ct.data):e.compressedTexImage2D(r.TEXTURE_2D,ot,Vt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?z&&e.texSubImage2D(r.TEXTURE_2D,ot,0,0,Ct.width,Ct.height,bt,ee,Ct.data):e.texImage2D(r.TEXTURE_2D,ot,Vt,Ct.width,Ct.height,0,bt,ee,Ct.data)}else if(b.isDataArrayTexture)if(Qt){if(xe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,dt,Vt,ft.width,ft.height,ft.depth),z)if(b.layerUpdates.size>0){const ot=vh(ft.width,ft.height,b.format,b.type);for(const at of b.layerUpdates){const vt=ft.data.subarray(at*ot/ft.data.BYTES_PER_ELEMENT,(at+1)*ot/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,at,ft.width,ft.height,1,bt,ee,vt)}b.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,bt,ee,ft.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Vt,ft.width,ft.height,ft.depth,0,bt,ee,ft.data);else if(b.isData3DTexture)Qt?(xe&&e.texStorage3D(r.TEXTURE_3D,dt,Vt,ft.width,ft.height,ft.depth),z&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,bt,ee,ft.data)):e.texImage3D(r.TEXTURE_3D,0,Vt,ft.width,ft.height,ft.depth,0,bt,ee,ft.data);else if(b.isFramebufferTexture){if(xe)if(Qt)e.texStorage2D(r.TEXTURE_2D,dt,Vt,ft.width,ft.height);else{let ot=ft.width,at=ft.height;for(let vt=0;vt<dt;vt++)e.texImage2D(r.TEXTURE_2D,vt,Vt,ot,at,0,bt,ee,null),ot>>=1,at>>=1}}else if(Wt.length>0){if(Qt&&xe){const ot=Et(Wt[0]);e.texStorage2D(r.TEXTURE_2D,dt,Vt,ot.width,ot.height)}for(let ot=0,at=Wt.length;ot<at;ot++)Ct=Wt[ot],Qt?z&&e.texSubImage2D(r.TEXTURE_2D,ot,0,0,bt,ee,Ct):e.texImage2D(r.TEXTURE_2D,ot,Vt,bt,ee,Ct);b.generateMipmaps=!1}else if(Qt){if(xe){const ot=Et(ft);e.texStorage2D(r.TEXTURE_2D,dt,Vt,ot.width,ot.height)}z&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,bt,ee,ft)}else e.texImage2D(r.TEXTURE_2D,0,Vt,bt,ee,ft);p(b)&&m(ht),Dt.__version=lt.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function T(U,b,K){if(b.image.length!==6)return;const ht=zt(U,b),ct=b.source;e.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture,r.TEXTURE0+K);const lt=n.get(ct);if(ct.version!==lt.__version||ht===!0){e.activeTexture(r.TEXTURE0+K);const Dt=le.getPrimaries(le.workingColorSpace),yt=b.colorSpace===yi?null:le.getPrimaries(b.colorSpace),At=b.colorSpace===yi||Dt===yt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Xt=b.isCompressedTexture||b.image[0].isCompressedTexture,ft=b.image[0]&&b.image[0].isDataTexture,bt=[];for(let at=0;at<6;at++)!Xt&&!ft?bt[at]=v(b.image[at],!0,i.maxCubemapSize):bt[at]=ft?b.image[at].image:b.image[at],bt[at]=mt(b,bt[at]);const ee=bt[0],Vt=s.convert(b.format,b.colorSpace),Ct=s.convert(b.type),Wt=_(b.internalFormat,Vt,Ct,b.colorSpace),Qt=b.isVideoTexture!==!0,xe=lt.__version===void 0||ht===!0,z=ct.dataReady;let dt=M(b,ee);St(r.TEXTURE_CUBE_MAP,b);let ot;if(Xt){Qt&&xe&&e.texStorage2D(r.TEXTURE_CUBE_MAP,dt,Wt,ee.width,ee.height);for(let at=0;at<6;at++){ot=bt[at].mipmaps;for(let vt=0;vt<ot.length;vt++){const Bt=ot[vt];b.format!==mn?Vt!==null?Qt?z&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt,0,0,Bt.width,Bt.height,Vt,Bt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt,Wt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt,0,0,Bt.width,Bt.height,Vt,Ct,Bt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt,Wt,Bt.width,Bt.height,0,Vt,Ct,Bt.data)}}}else{if(ot=b.mipmaps,Qt&&xe){ot.length>0&&dt++;const at=Et(bt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,dt,Wt,at.width,at.height)}for(let at=0;at<6;at++)if(ft){Qt?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,bt[at].width,bt[at].height,Vt,Ct,bt[at].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Wt,bt[at].width,bt[at].height,0,Vt,Ct,bt[at].data);for(let vt=0;vt<ot.length;vt++){const ne=ot[vt].image[at].image;Qt?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt+1,0,0,ne.width,ne.height,Vt,Ct,ne.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt+1,Wt,ne.width,ne.height,0,Vt,Ct,ne.data)}}else{Qt?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Vt,Ct,bt[at]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Wt,Vt,Ct,bt[at]);for(let vt=0;vt<ot.length;vt++){const Bt=ot[vt];Qt?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt+1,0,0,Vt,Ct,Bt.image[at]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt+1,Wt,Vt,Ct,Bt.image[at])}}}p(b)&&m(r.TEXTURE_CUBE_MAP),lt.__version=ct.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function I(U,b,K,ht,ct,lt){const Dt=s.convert(K.format,K.colorSpace),yt=s.convert(K.type),At=_(K.internalFormat,Dt,yt,K.colorSpace);if(!n.get(b).__hasExternalTextures){const ft=Math.max(1,b.width>>lt),bt=Math.max(1,b.height>>lt);ct===r.TEXTURE_3D||ct===r.TEXTURE_2D_ARRAY?e.texImage3D(ct,lt,At,ft,bt,b.depth,0,Dt,yt,null):e.texImage2D(ct,lt,At,ft,bt,0,Dt,yt,null)}e.bindFramebuffer(r.FRAMEBUFFER,U),st(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ht,ct,n.get(K).__webglTexture,0,rt(b)):(ct===r.TEXTURE_2D||ct>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ht,ct,n.get(K).__webglTexture,lt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function F(U,b,K){if(r.bindRenderbuffer(r.RENDERBUFFER,U),b.depthBuffer){const ht=b.depthTexture,ct=ht&&ht.isDepthTexture?ht.type:null,lt=x(b.stencilBuffer,ct),Dt=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,yt=rt(b);st(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,yt,lt,b.width,b.height):K?r.renderbufferStorageMultisample(r.RENDERBUFFER,yt,lt,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,lt,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Dt,r.RENDERBUFFER,U)}else{const ht=b.textures;for(let ct=0;ct<ht.length;ct++){const lt=ht[ct],Dt=s.convert(lt.format,lt.colorSpace),yt=s.convert(lt.type),At=_(lt.internalFormat,Dt,yt,lt.colorSpace),Xt=rt(b);K&&st(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Xt,At,b.width,b.height):st(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Xt,At,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,At,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function k(U,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,U),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),J(b.depthTexture,0);const ht=n.get(b.depthTexture).__webglTexture,ct=rt(b);if(b.depthTexture.format===ws)st(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ht,0,ct):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ht,0);else if(b.depthTexture.format===Rs)st(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ht,0,ct):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function O(U){const b=n.get(U),K=U.isWebGLCubeRenderTarget===!0;if(U.depthTexture&&!b.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");k(b.__webglFramebuffer,U)}else if(K){b.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[ht]),b.__webglDepthbuffer[ht]=r.createRenderbuffer(),F(b.__webglDepthbuffer[ht],U,!1)}else e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=r.createRenderbuffer(),F(b.__webglDepthbuffer,U,!1);e.bindFramebuffer(r.FRAMEBUFFER,null)}function B(U,b,K){const ht=n.get(U);b!==void 0&&I(ht.__webglFramebuffer,U,U.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),K!==void 0&&O(U)}function W(U){const b=U.texture,K=n.get(U),ht=n.get(b);U.addEventListener("dispose",A);const ct=U.textures,lt=U.isWebGLCubeRenderTarget===!0,Dt=ct.length>1;if(Dt||(ht.__webglTexture===void 0&&(ht.__webglTexture=r.createTexture()),ht.__version=b.version,o.memory.textures++),lt){K.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(b.mipmaps&&b.mipmaps.length>0){K.__webglFramebuffer[yt]=[];for(let At=0;At<b.mipmaps.length;At++)K.__webglFramebuffer[yt][At]=r.createFramebuffer()}else K.__webglFramebuffer[yt]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){K.__webglFramebuffer=[];for(let yt=0;yt<b.mipmaps.length;yt++)K.__webglFramebuffer[yt]=r.createFramebuffer()}else K.__webglFramebuffer=r.createFramebuffer();if(Dt)for(let yt=0,At=ct.length;yt<At;yt++){const Xt=n.get(ct[yt]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=r.createTexture(),o.memory.textures++)}if(U.samples>0&&st(U)===!1){K.__webglMultisampledFramebuffer=r.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let yt=0;yt<ct.length;yt++){const At=ct[yt];K.__webglColorRenderbuffer[yt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,K.__webglColorRenderbuffer[yt]);const Xt=s.convert(At.format,At.colorSpace),ft=s.convert(At.type),bt=_(At.internalFormat,Xt,ft,At.colorSpace,U.isXRRenderTarget===!0),ee=rt(U);r.renderbufferStorageMultisample(r.RENDERBUFFER,ee,bt,U.width,U.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.RENDERBUFFER,K.__webglColorRenderbuffer[yt])}r.bindRenderbuffer(r.RENDERBUFFER,null),U.depthBuffer&&(K.__webglDepthRenderbuffer=r.createRenderbuffer(),F(K.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(lt){e.bindTexture(r.TEXTURE_CUBE_MAP,ht.__webglTexture),St(r.TEXTURE_CUBE_MAP,b);for(let yt=0;yt<6;yt++)if(b.mipmaps&&b.mipmaps.length>0)for(let At=0;At<b.mipmaps.length;At++)I(K.__webglFramebuffer[yt][At],U,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+yt,At);else I(K.__webglFramebuffer[yt],U,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);p(b)&&m(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let yt=0,At=ct.length;yt<At;yt++){const Xt=ct[yt],ft=n.get(Xt);e.bindTexture(r.TEXTURE_2D,ft.__webglTexture),St(r.TEXTURE_2D,Xt),I(K.__webglFramebuffer,U,Xt,r.COLOR_ATTACHMENT0+yt,r.TEXTURE_2D,0),p(Xt)&&m(r.TEXTURE_2D)}e.unbindTexture()}else{let yt=r.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(yt=U.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(yt,ht.__webglTexture),St(yt,b),b.mipmaps&&b.mipmaps.length>0)for(let At=0;At<b.mipmaps.length;At++)I(K.__webglFramebuffer[At],U,b,r.COLOR_ATTACHMENT0,yt,At);else I(K.__webglFramebuffer,U,b,r.COLOR_ATTACHMENT0,yt,0);p(b)&&m(yt),e.unbindTexture()}U.depthBuffer&&O(U)}function nt(U){const b=U.textures;for(let K=0,ht=b.length;K<ht;K++){const ct=b[K];if(p(ct)){const lt=U.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,Dt=n.get(ct).__webglTexture;e.bindTexture(lt,Dt),m(lt),e.unbindTexture()}}}const w=[],Y=[];function Z(U){if(U.samples>0){if(st(U)===!1){const b=U.textures,K=U.width,ht=U.height;let ct=r.COLOR_BUFFER_BIT;const lt=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Dt=n.get(U),yt=b.length>1;if(yt)for(let At=0;At<b.length;At++)e.bindFramebuffer(r.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+At,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Dt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+At,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let At=0;At<b.length;At++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ct|=r.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ct|=r.STENCIL_BUFFER_BIT)),yt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Dt.__webglColorRenderbuffer[At]);const Xt=n.get(b[At]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Xt,0)}r.blitFramebuffer(0,0,K,ht,0,0,K,ht,ct,r.NEAREST),l===!0&&(w.length=0,Y.length=0,w.push(r.COLOR_ATTACHMENT0+At),U.depthBuffer&&U.resolveDepthBuffer===!1&&(w.push(lt),Y.push(lt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Y)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,w))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),yt)for(let At=0;At<b.length;At++){e.bindFramebuffer(r.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+At,r.RENDERBUFFER,Dt.__webglColorRenderbuffer[At]);const Xt=n.get(b[At]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Dt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+At,r.TEXTURE_2D,Xt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){const b=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function rt(U){return Math.min(i.maxSamples,U.samples)}function st(U){const b=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function _t(U){const b=o.render.frame;h.get(U)!==b&&(h.set(U,b),U.update())}function mt(U,b){const K=U.colorSpace,ht=U.format,ct=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||K!==Ei&&K!==yi&&(le.getTransfer(K)===me?(ht!==mn||ct!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),b}function Et(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=P,this.setTexture2D=J,this.setTexture2DArray=tt,this.setTexture3D=j,this.setTextureCube=it,this.rebindTextures=B,this.setupRenderTarget=W,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=O,this.setupFrameBufferTexture=I,this.useMultisampledRTT=st}function Gv(r,t){function e(n,i=yi){let s;const o=le.getTransfer(i);if(n===si)return r.UNSIGNED_BYTE;if(n===Ll)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===gu)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===pu)return r.BYTE;if(n===mu)return r.SHORT;if(n===ar)return r.UNSIGNED_SHORT;if(n===Il)return r.INT;if(n===zi)return r.UNSIGNED_INT;if(n===Fn)return r.FLOAT;if(n===Ds)return r.HALF_FLOAT;if(n===vu)return r.ALPHA;if(n===xu)return r.RGB;if(n===mn)return r.RGBA;if(n===_u)return r.LUMINANCE;if(n===yu)return r.LUMINANCE_ALPHA;if(n===ws)return r.DEPTH_COMPONENT;if(n===Rs)return r.DEPTH_STENCIL;if(n===Ul)return r.RED;if(n===Nl)return r.RED_INTEGER;if(n===Mu)return r.RG;if(n===Fl)return r.RG_INTEGER;if(n===Ol)return r.RGBA_INTEGER;if(n===io||n===so||n===ro||n===oo)if(o===me)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===io)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===so)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===io)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===so)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ro)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wa||n===Xa||n===Ya||n===qa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Wa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ya)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ja||n===Za||n===$a)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ja||n===Za)return o===me?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===$a)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ka||n===Ja||n===Qa||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ka)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ja)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qa)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===il)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ll)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ao||n===ul||n===fl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===ao)return o===me?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ul)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Su||n===dl||n===pl||n===ml)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ao)return s.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ml)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}class Wv extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ue extends de{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xv={type:"move"};class _a{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xv)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qv=`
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

}`;class jv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ge,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ln({vertexShader:Yv,fragmentShader:qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ut(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zv extends Xi{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const v=new jv,p=e.getContextAttributes();let m=null,_=null;const x=[],M=[],D=new ut;let A=null;const C=new $e;C.layers.enable(1),C.viewport=new jt;const N=new $e;N.layers.enable(2),N.viewport=new jt;const S=[C,N],y=new Wv;y.layers.enable(1),y.layers.enable(2);let P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(T){let I=x[T];return I===void 0&&(I=new _a,x[T]=I),I.getTargetRaySpace()},this.getControllerGrip=function(T){let I=x[T];return I===void 0&&(I=new _a,x[T]=I),I.getGripSpace()},this.getHand=function(T){let I=x[T];return I===void 0&&(I=new _a,x[T]=I),I.getHandSpace()};function G(T){const I=M.indexOf(T.inputSource);if(I===-1)return;const F=x[I];F!==void 0&&(F.update(T.inputSource,T.frame,c||o),F.dispatchEvent({type:T.type,data:T.inputSource}))}function J(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",J),i.removeEventListener("inputsourceschange",tt);for(let T=0;T<x.length;T++){const I=M[T];I!==null&&(M[T]=null,x[T].disconnect(I))}P=null,V=null,v.reset(),t.setRenderTarget(m),d=null,f=null,u=null,i=null,_=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(T){s=T,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(T){a=T,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(T){c=T},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(T){if(i=T,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",J),i.addEventListener("inputsourceschange",tt),p.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(D),i.renderState.layers===void 0){const I={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,I),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new bi(d.framebufferWidth,d.framebufferHeight,{format:mn,type:si,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let I=null,F=null,k=null;p.depth&&(k=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,I=p.stencil?Rs:ws,F=p.stencil?As:zi);const O={colorFormat:e.RGBA8,depthFormat:k,scaleFactor:s};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(O),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new bi(f.textureWidth,f.textureHeight,{format:mn,type:si,depthTexture:new Uu(f.textureWidth,f.textureHeight,F,void 0,void 0,void 0,void 0,void 0,void 0,I),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Zt.setContext(i),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function tt(T){for(let I=0;I<T.removed.length;I++){const F=T.removed[I],k=M.indexOf(F);k>=0&&(M[k]=null,x[k].disconnect(F))}for(let I=0;I<T.added.length;I++){const F=T.added[I];let k=M.indexOf(F);if(k===-1){for(let B=0;B<x.length;B++)if(B>=M.length){M.push(F),k=B;break}else if(M[B]===null){M[B]=F,k=B;break}if(k===-1)break}const O=x[k];O&&O.connect(F)}}const j=new E,it=new E;function et(T,I,F){j.setFromMatrixPosition(I.matrixWorld),it.setFromMatrixPosition(F.matrixWorld);const k=j.distanceTo(it),O=I.projectionMatrix.elements,B=F.projectionMatrix.elements,W=O[14]/(O[10]-1),nt=O[14]/(O[10]+1),w=(O[9]+1)/O[5],Y=(O[9]-1)/O[5],Z=(O[8]-1)/O[0],rt=(B[8]+1)/B[0],st=W*Z,_t=W*rt,mt=k/(-Z+rt),Et=mt*-Z;I.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(Et),T.translateZ(mt),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert();const U=W+mt,b=nt+mt,K=st-Et,ht=_t+(k-Et),ct=w*nt/b*U,lt=Y*nt/b*U;T.projectionMatrix.makePerspective(K,ht,ct,lt,U,b),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()}function gt(T,I){I===null?T.matrixWorld.copy(T.matrix):T.matrixWorld.multiplyMatrices(I.matrixWorld,T.matrix),T.matrixWorldInverse.copy(T.matrixWorld).invert()}this.updateCamera=function(T){if(i===null)return;v.texture!==null&&(T.near=v.depthNear,T.far=v.depthFar),y.near=N.near=C.near=T.near,y.far=N.far=C.far=T.far,(P!==y.near||V!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,V=y.far,C.near=P,C.far=V,N.near=P,N.far=V,C.updateProjectionMatrix(),N.updateProjectionMatrix(),T.updateProjectionMatrix());const I=T.parent,F=y.cameras;gt(y,I);for(let k=0;k<F.length;k++)gt(F[k],I);F.length===2?et(y,C,N):y.projectionMatrix.copy(C.projectionMatrix),Tt(T,y,I)};function Tt(T,I,F){F===null?T.matrix.copy(I.matrixWorld):(T.matrix.copy(F.matrixWorld),T.matrix.invert(),T.matrix.multiply(I.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(I.projectionMatrix),T.projectionMatrixInverse.copy(I.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=Cs*2*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(T){l=T,f!==null&&(f.fixedFoveation=T),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=T)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let St=null;function zt(T,I){if(h=I.getViewerPose(c||o),g=I,h!==null){const F=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let k=!1;F.length!==y.cameras.length&&(y.cameras.length=0,k=!0);for(let B=0;B<F.length;B++){const W=F[B];let nt=null;if(d!==null)nt=d.getViewport(W);else{const Y=u.getViewSubImage(f,W);nt=Y.viewport,B===0&&(t.setRenderTargetTextures(_,Y.colorTexture,f.ignoreDepthValues?void 0:Y.depthStencilTexture),t.setRenderTarget(_))}let w=S[B];w===void 0&&(w=new $e,w.layers.enable(B),w.viewport=new jt,S[B]=w),w.matrix.fromArray(W.transform.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale),w.projectionMatrix.fromArray(W.projectionMatrix),w.projectionMatrixInverse.copy(w.projectionMatrix).invert(),w.viewport.set(nt.x,nt.y,nt.width,nt.height),B===0&&(y.matrix.copy(w.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),k===!0&&y.cameras.push(w)}const O=i.enabledFeatures;if(O&&O.includes("depth-sensing")){const B=u.getDepthInformation(F[0]);B&&B.isValid&&B.texture&&v.init(t,B,i.renderState)}}for(let F=0;F<x.length;F++){const k=M[F],O=x[F];k!==null&&O!==void 0&&O.update(k,I,c||o)}St&&St(T,I),I.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:I}),g=null}const Zt=new Du;Zt.setAnimationLoop(zt),this.setAnimationLoop=function(T){St=T},this.dispose=function(){}}}const Ni=new ye,$v=new Rt;function Kv(r,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Pu(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,_,x,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),u(p,m)):m.isMeshPhongMaterial?(s(p,m),h(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),v(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,_,x):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Je&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Je&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const _=t.get(m),x=_.envMap,M=_.envMapRotation;x&&(p.envMap.value=x,Ni.copy(M),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),p.envMapRotation.value.setFromMatrix4($v.makeRotationFromEuler(Ni)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=x*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Je&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Jv(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,x){const M=x.program;n.uniformBlockBinding(_,M)}function c(_,x){let M=i[_.id];M===void 0&&(g(_),M=h(_),i[_.id]=M,_.addEventListener("dispose",p));const D=x.program;n.updateUBOMapping(_,D);const A=t.render.frame;s[_.id]!==A&&(f(_),s[_.id]=A)}function h(_){const x=u();_.__bindingPointIndex=x;const M=r.createBuffer(),D=_.__size,A=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,D,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,x,M),M}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const x=i[_.id],M=_.uniforms,D=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,x);for(let A=0,C=M.length;A<C;A++){const N=Array.isArray(M[A])?M[A]:[M[A]];for(let S=0,y=N.length;S<y;S++){const P=N[S];if(d(P,A,S,D)===!0){const V=P.__offset,G=Array.isArray(P.value)?P.value:[P.value];let J=0;for(let tt=0;tt<G.length;tt++){const j=G[tt],it=v(j);typeof j=="number"||typeof j=="boolean"?(P.__data[0]=j,r.bufferSubData(r.UNIFORM_BUFFER,V+J,P.__data)):j.isMatrix3?(P.__data[0]=j.elements[0],P.__data[1]=j.elements[1],P.__data[2]=j.elements[2],P.__data[3]=0,P.__data[4]=j.elements[3],P.__data[5]=j.elements[4],P.__data[6]=j.elements[5],P.__data[7]=0,P.__data[8]=j.elements[6],P.__data[9]=j.elements[7],P.__data[10]=j.elements[8],P.__data[11]=0):(j.toArray(P.__data,J),J+=it.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,V,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(_,x,M,D){const A=_.value,C=x+"_"+M;if(D[C]===void 0)return typeof A=="number"||typeof A=="boolean"?D[C]=A:D[C]=A.clone(),!0;{const N=D[C];if(typeof A=="number"||typeof A=="boolean"){if(N!==A)return D[C]=A,!0}else if(N.equals(A)===!1)return N.copy(A),!0}return!1}function g(_){const x=_.uniforms;let M=0;const D=16;for(let C=0,N=x.length;C<N;C++){const S=Array.isArray(x[C])?x[C]:[x[C]];for(let y=0,P=S.length;y<P;y++){const V=S[y],G=Array.isArray(V.value)?V.value:[V.value];for(let J=0,tt=G.length;J<tt;J++){const j=G[J],it=v(j),et=M%D;et!==0&&D-et<it.boundary&&(M+=D-et),V.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=M,M+=it.storage}}}const A=M%D;return A>0&&(M+=D-A),_.__size=M,_.__cache={},this}function v(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function p(_){const x=_.target;x.removeEventListener("dispose",p);const M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),r.deleteBuffer(i[x.id]),delete i[x.id],delete s[x.id]}function m(){for(const _ in i)r.deleteBuffer(i[_]);o=[],i={},s={}}return{bind:l,update:c,dispose:m}}class Qv{constructor(t={}){const{canvas:e=Xd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const d=new Uint32Array(4),g=new Int32Array(4);let v=null,p=null;const m=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ge,this.toneMapping=Si,this.toneMappingExposure=1;const x=this;let M=!1,D=0,A=0,C=null,N=-1,S=null;const y=new jt,P=new jt;let V=null;const G=new Mt(0);let J=0,tt=e.width,j=e.height,it=1,et=null,gt=null;const Tt=new jt(0,0,tt,j),St=new jt(0,0,tt,j);let zt=!1;const Zt=new Wl;let T=!1,I=!1;const F=new Rt,k=new E,O=new jt,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let W=!1;function nt(){return C===null?it:1}let w=n;function Y(R,H){return e.getContext(R,H)}try{const R={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Cl}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",at,!1),e.addEventListener("webglcontextcreationerror",vt,!1),w===null){const H="webgl2";if(w=Y(H,R),w===null)throw Y(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Z,rt,st,_t,mt,Et,U,b,K,ht,ct,lt,Dt,yt,At,Xt,ft,bt,ee,Vt,Ct,Wt,Qt,xe;function z(){Z=new og(w),Z.init(),Wt=new Gv(w,Z),rt=new tg(w,Z,t,Wt),st=new zv(w),_t=new cg(w),mt=new Ev,Et=new Vv(w,Z,st,mt,rt,Wt,_t),U=new ng(x),b=new rg(x),K=new gp(w),Qt=new J0(w,K),ht=new ag(w,K,_t,Qt),ct=new ug(w,ht,K,_t),ee=new hg(w,rt,Et),Xt=new eg(mt),lt=new Tv(x,U,b,Z,rt,Qt,Xt),Dt=new Kv(x,mt),yt=new Rv,At=new Uv(Z),bt=new K0(x,U,b,st,ct,f,l),ft=new kv(x,ct,rt),xe=new Jv(w,_t,rt,st),Vt=new Q0(w,Z,_t),Ct=new lg(w,Z,_t),_t.programs=lt.programs,x.capabilities=rt,x.extensions=Z,x.properties=mt,x.renderLists=yt,x.shadowMap=ft,x.state=st,x.info=_t}z();const dt=new Zv(x,w);this.xr=dt,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){const R=Z.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Z.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(R){R!==void 0&&(it=R,this.setSize(tt,j,!1))},this.getSize=function(R){return R.set(tt,j)},this.setSize=function(R,H,$=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}tt=R,j=H,e.width=Math.floor(R*it),e.height=Math.floor(H*it),$===!0&&(e.style.width=R+"px",e.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(tt*it,j*it).floor()},this.setDrawingBufferSize=function(R,H,$){tt=R,j=H,it=$,e.width=Math.floor(R*$),e.height=Math.floor(H*$),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(y)},this.getViewport=function(R){return R.copy(Tt)},this.setViewport=function(R,H,$,Q){R.isVector4?Tt.set(R.x,R.y,R.z,R.w):Tt.set(R,H,$,Q),st.viewport(y.copy(Tt).multiplyScalar(it).round())},this.getScissor=function(R){return R.copy(St)},this.setScissor=function(R,H,$,Q){R.isVector4?St.set(R.x,R.y,R.z,R.w):St.set(R,H,$,Q),st.scissor(P.copy(St).multiplyScalar(it).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(R){st.setScissorTest(zt=R)},this.setOpaqueSort=function(R){et=R},this.setTransparentSort=function(R){gt=R},this.getClearColor=function(R){return R.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor.apply(bt,arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha.apply(bt,arguments)},this.clear=function(R=!0,H=!0,$=!0){let Q=0;if(R){let X=!1;if(C!==null){const pt=C.texture.format;X=pt===Ol||pt===Fl||pt===Nl}if(X){const pt=C.texture.type,wt=pt===si||pt===zi||pt===ar||pt===As||pt===Ll||pt===Dl,Pt=bt.getClearColor(),It=bt.getClearAlpha(),kt=Pt.r,Ht=Pt.g,Nt=Pt.b;wt?(d[0]=kt,d[1]=Ht,d[2]=Nt,d[3]=It,w.clearBufferuiv(w.COLOR,0,d)):(g[0]=kt,g[1]=Ht,g[2]=Nt,g[3]=It,w.clearBufferiv(w.COLOR,0,g))}else Q|=w.COLOR_BUFFER_BIT}H&&(Q|=w.DEPTH_BUFFER_BIT),$&&(Q|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",at,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),yt.dispose(),At.dispose(),mt.dispose(),U.dispose(),b.dispose(),ct.dispose(),Qt.dispose(),xe.dispose(),lt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",zn),dt.removeEventListener("sessionend",pc),Ci.stop()};function ot(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function at(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const R=_t.autoReset,H=ft.enabled,$=ft.autoUpdate,Q=ft.needsUpdate,X=ft.type;z(),_t.autoReset=R,ft.enabled=H,ft.autoUpdate=$,ft.needsUpdate=Q,ft.type=X}function vt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Bt(R){const H=R.target;H.removeEventListener("dispose",Bt),ne(H)}function ne(R){Ae(R),mt.remove(R)}function Ae(R){const H=mt.get(R).programs;H!==void 0&&(H.forEach(function($){lt.releaseProgram($)}),R.isShaderMaterial&&lt.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,$,Q,X,pt){H===null&&(H=B);const wt=X.isMesh&&X.matrixWorld.determinant()<0,Pt=Cf(R,H,$,Q,X);st.setMaterial(Q,wt);let It=$.index,kt=1;if(Q.wireframe===!0){if(It=ht.getWireframeAttribute($),It===void 0)return;kt=2}const Ht=$.drawRange,Nt=$.attributes.position;let re=Ht.start*kt,Se=(Ht.start+Ht.count)*kt;pt!==null&&(re=Math.max(re,pt.start*kt),Se=Math.min(Se,(pt.start+pt.count)*kt)),It!==null?(re=Math.max(re,0),Se=Math.min(Se,It.count)):Nt!=null&&(re=Math.max(re,0),Se=Math.min(Se,Nt.count));const we=Se-re;if(we<0||we===1/0)return;Qt.setup(X,Q,Pt,$,It);let cn,oe=Vt;if(It!==null&&(cn=K.get(It),oe=Ct,oe.setIndex(cn)),X.isMesh)Q.wireframe===!0?(st.setLineWidth(Q.wireframeLinewidth*nt()),oe.setMode(w.LINES)):oe.setMode(w.TRIANGLES);else if(X.isLine){let Lt=Q.linewidth;Lt===void 0&&(Lt=1),st.setLineWidth(Lt*nt()),X.isLineSegments?oe.setMode(w.LINES):X.isLineLoop?oe.setMode(w.LINE_LOOP):oe.setMode(w.LINE_STRIP)}else X.isPoints?oe.setMode(w.POINTS):X.isSprite&&oe.setMode(w.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)oe.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))oe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Lt=X._multiDrawStarts,Xe=X._multiDrawCounts,ae=X._multiDrawCount,Rn=It?K.get(It).bytesPerElement:1,Yi=mt.get(Q).currentProgram.getUniforms();for(let hn=0;hn<ae;hn++)Yi.setValue(w,"_gl_DrawID",hn),oe.render(Lt[hn]/Rn,Xe[hn])}else if(X.isInstancedMesh)oe.renderInstances(re,we,X.count);else if($.isInstancedBufferGeometry){const Lt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Xe=Math.min($.instanceCount,Lt);oe.renderInstances(re,we,Xe)}else oe.render(re,we)};function We(R,H,$){R.transparent===!0&&R.side===Ee&&R.forceSinglePass===!1?(R.side=Je,R.needsUpdate=!0,Mr(R,H,$),R.side=wi,R.needsUpdate=!0,Mr(R,H,$),R.side=Ee):Mr(R,H,$)}this.compile=function(R,H,$=null){$===null&&($=R),p=At.get($),p.init(H),_.push(p),$.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),R!==$&&R.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();const Q=new Set;return R.traverse(function(X){const pt=X.material;if(pt)if(Array.isArray(pt))for(let wt=0;wt<pt.length;wt++){const Pt=pt[wt];We(Pt,$,X),Q.add(Pt)}else We(pt,$,X),Q.add(pt)}),_.pop(),p=null,Q},this.compileAsync=function(R,H,$=null){const Q=this.compile(R,H,$);return new Promise(X=>{function pt(){if(Q.forEach(function(wt){mt.get(wt).currentProgram.isReady()&&Q.delete(wt)}),Q.size===0){X(R);return}setTimeout(pt,10)}Z.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let se=null;function Wn(R){se&&se(R)}function zn(){Ci.stop()}function pc(){Ci.start()}const Ci=new Du;Ci.setAnimationLoop(Wn),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(R){se=R,dt.setAnimationLoop(R),R===null?Ci.stop():Ci.start()},dt.addEventListener("sessionstart",zn),dt.addEventListener("sessionend",pc),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(H),H=dt.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,H,C),p=At.get(R,_.length),p.init(H),_.push(p),F.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Zt.setFromProjectionMatrix(F),I=this.localClippingEnabled,T=Xt.init(this.clippingPlanes,I),v=yt.get(R,m.length),v.init(),m.push(v),dt.enabled===!0&&dt.isPresenting===!0){const pt=x.xr.getDepthSensingMesh();pt!==null&&Go(pt,H,-1/0,x.sortObjects)}Go(R,H,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(et,gt),W=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,W&&bt.addToRenderList(v,R),this.info.render.frame++,T===!0&&Xt.beginShadows();const $=p.state.shadowsArray;ft.render($,R,H),T===!0&&Xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=v.opaque,X=v.transmissive;if(p.setupLights(),H.isArrayCamera){const pt=H.cameras;if(X.length>0)for(let wt=0,Pt=pt.length;wt<Pt;wt++){const It=pt[wt];gc(Q,X,R,It)}W&&bt.render(R);for(let wt=0,Pt=pt.length;wt<Pt;wt++){const It=pt[wt];mc(v,R,It,It.viewport)}}else X.length>0&&gc(Q,X,R,H),W&&bt.render(R),mc(v,R,H);C!==null&&(Et.updateMultisampleRenderTarget(C),Et.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(x,R,H),Qt.resetDefaultState(),N=-1,S=null,_.pop(),_.length>0?(p=_[_.length-1],T===!0&&Xt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function Go(R,H,$,Q){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Zt.intersectsSprite(R)){Q&&O.setFromMatrixPosition(R.matrixWorld).applyMatrix4(F);const wt=ct.update(R),Pt=R.material;Pt.visible&&v.push(R,wt,Pt,$,O.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Zt.intersectsObject(R))){const wt=ct.update(R),Pt=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),O.copy(R.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),O.copy(wt.boundingSphere.center)),O.applyMatrix4(R.matrixWorld).applyMatrix4(F)),Array.isArray(Pt)){const It=wt.groups;for(let kt=0,Ht=It.length;kt<Ht;kt++){const Nt=It[kt],re=Pt[Nt.materialIndex];re&&re.visible&&v.push(R,wt,re,$,O.z,Nt)}}else Pt.visible&&v.push(R,wt,Pt,$,O.z,null)}}const pt=R.children;for(let wt=0,Pt=pt.length;wt<Pt;wt++)Go(pt[wt],H,$,Q)}function mc(R,H,$,Q){const X=R.opaque,pt=R.transmissive,wt=R.transparent;p.setupLightsView($),T===!0&&Xt.setGlobalState(x.clippingPlanes,$),Q&&st.viewport(y.copy(Q)),X.length>0&&yr(X,H,$),pt.length>0&&yr(pt,H,$),wt.length>0&&yr(wt,H,$),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function gc(R,H,$,Q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new bi(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?Ds:si,minFilter:ti,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));const pt=p.state.transmissionRenderTarget[Q.id],wt=Q.viewport||y;pt.setSize(wt.z,wt.w);const Pt=x.getRenderTarget();x.setRenderTarget(pt),x.getClearColor(G),J=x.getClearAlpha(),J<1&&x.setClearColor(16777215,.5),W?bt.render($):x.clear();const It=x.toneMapping;x.toneMapping=Si;const kt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),T===!0&&Xt.setGlobalState(x.clippingPlanes,Q),yr(R,$,Q),Et.updateMultisampleRenderTarget(pt),Et.updateRenderTargetMipmap(pt),Z.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let Nt=0,re=H.length;Nt<re;Nt++){const Se=H[Nt],we=Se.object,cn=Se.geometry,oe=Se.material,Lt=Se.group;if(oe.side===Ee&&we.layers.test(Q.layers)){const Xe=oe.side;oe.side=Je,oe.needsUpdate=!0,vc(we,$,Q,cn,oe,Lt),oe.side=Xe,oe.needsUpdate=!0,Ht=!0}}Ht===!0&&(Et.updateMultisampleRenderTarget(pt),Et.updateRenderTargetMipmap(pt))}x.setRenderTarget(Pt),x.setClearColor(G,J),kt!==void 0&&(Q.viewport=kt),x.toneMapping=It}function yr(R,H,$){const Q=H.isScene===!0?H.overrideMaterial:null;for(let X=0,pt=R.length;X<pt;X++){const wt=R[X],Pt=wt.object,It=wt.geometry,kt=Q===null?wt.material:Q,Ht=wt.group;Pt.layers.test($.layers)&&vc(Pt,H,$,It,kt,Ht)}}function vc(R,H,$,Q,X,pt){R.onBeforeRender(x,H,$,Q,X,pt),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.transparent===!0&&X.side===Ee&&X.forceSinglePass===!1?(X.side=Je,X.needsUpdate=!0,x.renderBufferDirect($,H,Q,X,R,pt),X.side=wi,X.needsUpdate=!0,x.renderBufferDirect($,H,Q,X,R,pt),X.side=Ee):x.renderBufferDirect($,H,Q,X,R,pt),R.onAfterRender(x,H,$,Q,X,pt)}function Mr(R,H,$){H.isScene!==!0&&(H=B);const Q=mt.get(R),X=p.state.lights,pt=p.state.shadowsArray,wt=X.state.version,Pt=lt.getParameters(R,X.state,pt,H,$),It=lt.getProgramCacheKey(Pt);let kt=Q.programs;Q.environment=R.isMeshStandardMaterial?H.environment:null,Q.fog=H.fog,Q.envMap=(R.isMeshStandardMaterial?b:U).get(R.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,kt===void 0&&(R.addEventListener("dispose",Bt),kt=new Map,Q.programs=kt);let Ht=kt.get(It);if(Ht!==void 0){if(Q.currentProgram===Ht&&Q.lightsStateVersion===wt)return _c(R,Pt),Ht}else Pt.uniforms=lt.getUniforms(R),R.onBeforeCompile(Pt,x),Ht=lt.acquireProgram(Pt,It),kt.set(It,Ht),Q.uniforms=Pt.uniforms;const Nt=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Nt.clippingPlanes=Xt.uniform),_c(R,Pt),Q.needsLights=If(R),Q.lightsStateVersion=wt,Q.needsLights&&(Nt.ambientLightColor.value=X.state.ambient,Nt.lightProbe.value=X.state.probe,Nt.directionalLights.value=X.state.directional,Nt.directionalLightShadows.value=X.state.directionalShadow,Nt.spotLights.value=X.state.spot,Nt.spotLightShadows.value=X.state.spotShadow,Nt.rectAreaLights.value=X.state.rectArea,Nt.ltc_1.value=X.state.rectAreaLTC1,Nt.ltc_2.value=X.state.rectAreaLTC2,Nt.pointLights.value=X.state.point,Nt.pointLightShadows.value=X.state.pointShadow,Nt.hemisphereLights.value=X.state.hemi,Nt.directionalShadowMap.value=X.state.directionalShadowMap,Nt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Nt.spotShadowMap.value=X.state.spotShadowMap,Nt.spotLightMatrix.value=X.state.spotLightMatrix,Nt.spotLightMap.value=X.state.spotLightMap,Nt.pointShadowMap.value=X.state.pointShadowMap,Nt.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.currentProgram=Ht,Q.uniformsList=null,Ht}function xc(R){if(R.uniformsList===null){const H=R.currentProgram.getUniforms();R.uniformsList=lo.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function _c(R,H){const $=mt.get(R);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function Cf(R,H,$,Q,X){H.isScene!==!0&&(H=B),Et.resetTextureUnits();const pt=H.fog,wt=Q.isMeshStandardMaterial?H.environment:null,Pt=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ei,It=(Q.isMeshStandardMaterial?b:U).get(Q.envMap||wt),kt=Q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ht=!!$.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Nt=!!$.morphAttributes.position,re=!!$.morphAttributes.normal,Se=!!$.morphAttributes.color;let we=Si;Q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(we=x.toneMapping);const cn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,oe=cn!==void 0?cn.length:0,Lt=mt.get(Q),Xe=p.state.lights;if(T===!0&&(I===!0||R!==S)){const _n=R===S&&Q.id===N;Xt.setState(Q,R,_n)}let ae=!1;Q.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Xe.state.version||Lt.outputColorSpace!==Pt||X.isBatchedMesh&&Lt.batching===!1||!X.isBatchedMesh&&Lt.batching===!0||X.isBatchedMesh&&Lt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Lt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Lt.instancing===!1||!X.isInstancedMesh&&Lt.instancing===!0||X.isSkinnedMesh&&Lt.skinning===!1||!X.isSkinnedMesh&&Lt.skinning===!0||X.isInstancedMesh&&Lt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Lt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Lt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Lt.instancingMorph===!1&&X.morphTexture!==null||Lt.envMap!==It||Q.fog===!0&&Lt.fog!==pt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==Xt.numPlanes||Lt.numIntersection!==Xt.numIntersection)||Lt.vertexAlphas!==kt||Lt.vertexTangents!==Ht||Lt.morphTargets!==Nt||Lt.morphNormals!==re||Lt.morphColors!==Se||Lt.toneMapping!==we||Lt.morphTargetsCount!==oe)&&(ae=!0):(ae=!0,Lt.__version=Q.version);let Rn=Lt.currentProgram;ae===!0&&(Rn=Mr(Q,H,X));let Yi=!1,hn=!1,Wo=!1;const Re=Rn.getUniforms(),oi=Lt.uniforms;if(st.useProgram(Rn.program)&&(Yi=!0,hn=!0,Wo=!0),Q.id!==N&&(N=Q.id,hn=!0),Yi||S!==R){Re.setValue(w,"projectionMatrix",R.projectionMatrix),Re.setValue(w,"viewMatrix",R.matrixWorldInverse);const _n=Re.map.cameraPosition;_n!==void 0&&_n.setValue(w,k.setFromMatrixPosition(R.matrixWorld)),rt.logarithmicDepthBuffer&&Re.setValue(w,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Re.setValue(w,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,hn=!0,Wo=!0)}if(X.isSkinnedMesh){Re.setOptional(w,X,"bindMatrix"),Re.setOptional(w,X,"bindMatrixInverse");const _n=X.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Re.setValue(w,"boneTexture",_n.boneTexture,Et))}X.isBatchedMesh&&(Re.setOptional(w,X,"batchingTexture"),Re.setValue(w,"batchingTexture",X._matricesTexture,Et),Re.setOptional(w,X,"batchingIdTexture"),Re.setValue(w,"batchingIdTexture",X._indirectTexture,Et),Re.setOptional(w,X,"batchingColorTexture"),X._colorsTexture!==null&&Re.setValue(w,"batchingColorTexture",X._colorsTexture,Et));const Xo=$.morphAttributes;if((Xo.position!==void 0||Xo.normal!==void 0||Xo.color!==void 0)&&ee.update(X,$,Rn),(hn||Lt.receiveShadow!==X.receiveShadow)&&(Lt.receiveShadow=X.receiveShadow,Re.setValue(w,"receiveShadow",X.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(oi.envMap.value=It,oi.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&H.environment!==null&&(oi.envMapIntensity.value=H.environmentIntensity),hn&&(Re.setValue(w,"toneMappingExposure",x.toneMappingExposure),Lt.needsLights&&Pf(oi,Wo),pt&&Q.fog===!0&&Dt.refreshFogUniforms(oi,pt),Dt.refreshMaterialUniforms(oi,Q,it,j,p.state.transmissionRenderTarget[R.id]),lo.upload(w,xc(Lt),oi,Et)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(lo.upload(w,xc(Lt),oi,Et),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Re.setValue(w,"center",X.center),Re.setValue(w,"modelViewMatrix",X.modelViewMatrix),Re.setValue(w,"normalMatrix",X.normalMatrix),Re.setValue(w,"modelMatrix",X.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const _n=Q.uniformsGroups;for(let Yo=0,Lf=_n.length;Yo<Lf;Yo++){const yc=_n[Yo];xe.update(yc,Rn),xe.bind(yc,Rn)}}return Rn}function Pf(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function If(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,H,$){mt.get(R.texture).__webglTexture=H,mt.get(R.depthTexture).__webglTexture=$;const Q=mt.get(R);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=$===void 0,Q.__autoAllocateDepthBuffer||Z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,H){const $=mt.get(R);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,$=0){C=R,D=H,A=$;let Q=!0,X=null,pt=!1,wt=!1;if(R){const It=mt.get(R);It.__useDefaultFramebuffer!==void 0?(st.bindFramebuffer(w.FRAMEBUFFER,null),Q=!1):It.__webglFramebuffer===void 0?Et.setupRenderTarget(R):It.__hasExternalTextures&&Et.rebindTextures(R,mt.get(R.texture).__webglTexture,mt.get(R.depthTexture).__webglTexture);const kt=R.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(wt=!0);const Ht=mt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ht[H])?X=Ht[H][$]:X=Ht[H],pt=!0):R.samples>0&&Et.useMultisampledRTT(R)===!1?X=mt.get(R).__webglMultisampledFramebuffer:Array.isArray(Ht)?X=Ht[$]:X=Ht,y.copy(R.viewport),P.copy(R.scissor),V=R.scissorTest}else y.copy(Tt).multiplyScalar(it).floor(),P.copy(St).multiplyScalar(it).floor(),V=zt;if(st.bindFramebuffer(w.FRAMEBUFFER,X)&&Q&&st.drawBuffers(R,X),st.viewport(y),st.scissor(P),st.setScissorTest(V),pt){const It=mt.get(R.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+H,It.__webglTexture,$)}else if(wt){const It=mt.get(R.texture),kt=H||0;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,It.__webglTexture,$||0,kt)}N=-1},this.readRenderTargetPixels=function(R,H,$,Q,X,pt,wt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Pt=Pt[wt]),Pt){st.bindFramebuffer(w.FRAMEBUFFER,Pt);try{const It=R.texture,kt=It.format,Ht=It.type;if(!rt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-Q&&$>=0&&$<=R.height-X&&w.readPixels(H,$,Q,X,Wt.convert(kt),Wt.convert(Ht),pt)}finally{const It=C!==null?mt.get(C).__webglFramebuffer:null;st.bindFramebuffer(w.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(R,H,$,Q,X,pt,wt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Pt=Pt[wt]),Pt){st.bindFramebuffer(w.FRAMEBUFFER,Pt);try{const It=R.texture,kt=It.format,Ht=It.type;if(!rt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=R.width-Q&&$>=0&&$<=R.height-X){const Nt=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Nt),w.bufferData(w.PIXEL_PACK_BUFFER,pt.byteLength,w.STREAM_READ),w.readPixels(H,$,Q,X,Wt.convert(kt),Wt.convert(Ht),0),w.flush();const re=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);await Yd(w,re,4);try{w.bindBuffer(w.PIXEL_PACK_BUFFER,Nt),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,pt)}finally{w.deleteBuffer(Nt),w.deleteSync(re)}return pt}}finally{const It=C!==null?mt.get(C).__webglFramebuffer:null;st.bindFramebuffer(w.FRAMEBUFFER,It)}}},this.copyFramebufferToTexture=function(R,H=null,$=0){R.isTexture!==!0&&(console.warn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,R=arguments[1]);const Q=Math.pow(2,-$),X=Math.floor(R.image.width*Q),pt=Math.floor(R.image.height*Q),wt=H!==null?H.x:0,Pt=H!==null?H.y:0;Et.setTexture2D(R,0),w.copyTexSubImage2D(w.TEXTURE_2D,$,0,0,wt,Pt,X,pt),st.unbindTexture()},this.copyTextureToTexture=function(R,H,$=null,Q=null,X=0){R.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,R=arguments[1],H=arguments[2],X=arguments[3]||0,$=null);let pt,wt,Pt,It,kt,Ht;$!==null?(pt=$.max.x-$.min.x,wt=$.max.y-$.min.y,Pt=$.min.x,It=$.min.y):(pt=R.image.width,wt=R.image.height,Pt=0,It=0),Q!==null?(kt=Q.x,Ht=Q.y):(kt=0,Ht=0);const Nt=Wt.convert(H.format),re=Wt.convert(H.type);Et.setTexture2D(H,0),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,H.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,H.unpackAlignment);const Se=w.getParameter(w.UNPACK_ROW_LENGTH),we=w.getParameter(w.UNPACK_IMAGE_HEIGHT),cn=w.getParameter(w.UNPACK_SKIP_PIXELS),oe=w.getParameter(w.UNPACK_SKIP_ROWS),Lt=w.getParameter(w.UNPACK_SKIP_IMAGES),Xe=R.isCompressedTexture?R.mipmaps[X]:R.image;w.pixelStorei(w.UNPACK_ROW_LENGTH,Xe.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Xe.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Pt),w.pixelStorei(w.UNPACK_SKIP_ROWS,It),R.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,X,kt,Ht,pt,wt,Nt,re,Xe.data):R.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,X,kt,Ht,Xe.width,Xe.height,Nt,Xe.data):w.texSubImage2D(w.TEXTURE_2D,X,kt,Ht,pt,wt,Nt,re,Xe),w.pixelStorei(w.UNPACK_ROW_LENGTH,Se),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,we),w.pixelStorei(w.UNPACK_SKIP_PIXELS,cn),w.pixelStorei(w.UNPACK_SKIP_ROWS,oe),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Lt),X===0&&H.generateMipmaps&&w.generateMipmap(w.TEXTURE_2D),st.unbindTexture()},this.copyTextureToTexture3D=function(R,H,$=null,Q=null,X=0){R.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,Q=arguments[1]||null,R=arguments[2],H=arguments[3],X=arguments[4]||0);let pt,wt,Pt,It,kt,Ht,Nt,re,Se;const we=R.isCompressedTexture?R.mipmaps[X]:R.image;$!==null?(pt=$.max.x-$.min.x,wt=$.max.y-$.min.y,Pt=$.max.z-$.min.z,It=$.min.x,kt=$.min.y,Ht=$.min.z):(pt=we.width,wt=we.height,Pt=we.depth,It=0,kt=0,Ht=0),Q!==null?(Nt=Q.x,re=Q.y,Se=Q.z):(Nt=0,re=0,Se=0);const cn=Wt.convert(H.format),oe=Wt.convert(H.type);let Lt;if(H.isData3DTexture)Et.setTexture3D(H,0),Lt=w.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)Et.setTexture2DArray(H,0),Lt=w.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,H.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,H.unpackAlignment);const Xe=w.getParameter(w.UNPACK_ROW_LENGTH),ae=w.getParameter(w.UNPACK_IMAGE_HEIGHT),Rn=w.getParameter(w.UNPACK_SKIP_PIXELS),Yi=w.getParameter(w.UNPACK_SKIP_ROWS),hn=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,we.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,we.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,It),w.pixelStorei(w.UNPACK_SKIP_ROWS,kt),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Ht),R.isDataTexture||R.isData3DTexture?w.texSubImage3D(Lt,X,Nt,re,Se,pt,wt,Pt,cn,oe,we.data):H.isCompressedArrayTexture?w.compressedTexSubImage3D(Lt,X,Nt,re,Se,pt,wt,Pt,cn,we.data):w.texSubImage3D(Lt,X,Nt,re,Se,pt,wt,Pt,cn,oe,we),w.pixelStorei(w.UNPACK_ROW_LENGTH,Xe),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,ae),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Rn),w.pixelStorei(w.UNPACK_SKIP_ROWS,Yi),w.pixelStorei(w.UNPACK_SKIP_IMAGES,hn),X===0&&H.generateMipmaps&&w.generateMipmap(Lt),st.unbindTexture()},this.initRenderTarget=function(R){mt.get(R).__webglFramebuffer===void 0&&Et.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Et.setTextureCube(R,0):R.isData3DTexture?Et.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Et.setTexture2DArray(R,0):Et.setTexture2D(R,0),st.unbindTexture()},this.resetState=function(){D=0,A=0,C=null,st.reset(),Qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===zl?"display-p3":"srgb",e.unpackColorSpace=le.workingColorSpace===Uo?"display-p3":"srgb"}}class ql{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Mt(t),this.near=e,this.far=n}clone(){return new ql(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ku extends de{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ye,this.environmentIntensity=1,this.environmentRotation=new ye,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const xh=new E,_h=new jt,yh=new jt,tx=new E,Mh=new Rt,Wr=new E,ya=new Ai,Sh=new Rt,Ma=new No;class ex extends Ut{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tc,this.bindMatrix=new Rt,this.bindMatrixInverse=new Rt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new En),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Wr),this.boundingBox.expandByPoint(Wr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ai),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Wr),this.boundingSphere.expandByPoint(Wr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(i),t.ray.intersectsSphere(ya)!==!1&&(Sh.copy(i).invert(),Ma.copy(t.ray).applyMatrix4(Sh),!(this.boundingBox!==null&&Ma.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ma)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new jt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Tc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===md?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;_h.fromBufferAttribute(i.attributes.skinIndex,t),yh.fromBufferAttribute(i.attributes.skinWeight,t),xh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const o=yh.getComponent(s);if(o!==0){const a=_h.getComponent(s);Mh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(tx.copy(xh).applyMatrix4(Mh),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class _l extends de{constructor(){super(),this.isBone=!0,this.type="Bone"}}class jl extends Ge{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Ke,h=Ke,u,f){super(null,o,a,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const wh=new Rt,nx=new Rt;class Zl{constructor(t=[],e=[]){this.uuid=ri(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Rt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Rt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){const a=t[s]?t[s].matrixWorld:nx;wh.multiplyMatrices(a,e[s]),wh.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Zl(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new jl(e,t,t,mn,Fn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new _l),this.bones.push(o),this.boneInverses.push(new Rt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class xo extends Qe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const hs=new Rt,bh=new Rt,Xr=[],Th=new En,ix=new Rt,Vs=new Ut,Gs=new Ai;class _o extends Ut{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ix)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new En),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),Th.copy(t.boundingBox).applyMatrix4(hs),this.boundingBox.union(Th)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),Gs.copy(t.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(Gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),t.ray.intersectsSphere(Gs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,hs),bh.multiplyMatrices(n,hs),Vs.matrixWorld=bh,Vs.raycast(t,Xr);for(let o=0,a=Xr.length;o<a;o++){const l=Xr[o];l.instanceId=s,l.object=this,e.push(l)}Xr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xo(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new jl(new Float32Array(i*this.count),i,this.count,Ul,Fn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class $l extends Ri{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const yo=new E,Mo=new E,Eh=new Rt,Ws=new No,Yr=new Ai,Sa=new E,Ah=new E;class zu extends de{constructor(t=new pe,e=new $l){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)yo.fromBufferAttribute(e,i-1),Mo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=yo.distanceTo(Mo);t.setAttribute("lineDistance",new Ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(i),Yr.radius+=s,t.ray.intersectsSphere(Yr)===!1)return;Eh.copy(i).invert(),Ws.copy(t.ray).applyMatrix4(Eh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=d,p=g-1;v<p;v+=c){const m=h.getX(v),_=h.getX(v+1),x=qr(this,t,Ws,l,m,_);x&&e.push(x)}if(this.isLineLoop){const v=h.getX(g-1),p=h.getX(d),m=qr(this,t,Ws,l,v,p);m&&e.push(m)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,p=g-1;v<p;v+=c){const m=qr(this,t,Ws,l,v,v+1);m&&e.push(m)}if(this.isLineLoop){const v=qr(this,t,Ws,l,g-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function qr(r,t,e,n,i,s){const o=r.geometry.attributes.position;if(yo.fromBufferAttribute(o,i),Mo.fromBufferAttribute(o,s),e.distanceSqToSegment(yo,Mo,Sa,Ah)>n)return;Sa.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(Sa);if(!(l<t.near||l>t.far))return{distance:l,point:Ah.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,object:r}}class On extends Ge{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class An{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new ut:new E);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new E,i=[],s=[],o=[],a=new E,l=new Rt;for(let d=0;d<=t;d++){const g=d/t;i[d]=this.getTangentAt(g,new E)}s[0]=new E,o[0]=new E;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ve(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(Ve(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Kl extends An{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ut){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class sx extends Kl{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Jl(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const jr=new E,wa=new Jl,ba=new Jl,Ta=new Jl;class Hu extends An{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new E){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(jr.subVectors(i[0],i[1]).add(i[0]),c=jr);const u=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(jr.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=jr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),wa.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,p),ba.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,p),Ta.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(wa.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ba.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ta.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(wa.calc(l),ba.calc(l),Ta.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new E().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Rh(r,t,e,n,i){const s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function rx(r,t){const e=1-r;return e*e*t}function ox(r,t){return 2*(1-r)*r*t}function ax(r,t){return r*r*t}function er(r,t,e,n){return rx(r,t)+ox(r,e)+ax(r,n)}function lx(r,t){const e=1-r;return e*e*e*t}function cx(r,t){const e=1-r;return 3*e*e*r*t}function hx(r,t){return 3*(1-r)*r*r*t}function ux(r,t){return r*r*r*t}function nr(r,t,e,n,i){return lx(r,t)+cx(r,e)+hx(r,n)+ux(r,i)}class Vu extends An{constructor(t=new ut,e=new ut,n=new ut,i=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ut){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(nr(t,i.x,s.x,o.x,a.x),nr(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class fx extends An{constructor(t=new E,e=new E,n=new E,i=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new E){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(nr(t,i.x,s.x,o.x,a.x),nr(t,i.y,s.y,o.y,a.y),nr(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Gu extends An{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dx extends An{constructor(t=new E,e=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new E){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new E){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wu extends An{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(er(t,i.x,s.x,o.x),er(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xu extends An{constructor(t=new E,e=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new E){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(er(t,i.x,s.x,o.x),er(t,i.y,s.y,o.y),er(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yu extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Rh(a,l.x,c.x,h.x,u.x),Rh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ut().fromArray(i))}return this}}var So=Object.freeze({__proto__:null,ArcCurve:sx,CatmullRomCurve3:Hu,CubicBezierCurve:Vu,CubicBezierCurve3:fx,EllipseCurve:Kl,LineCurve:Gu,LineCurve3:dx,QuadraticBezierCurve:Wu,QuadraticBezierCurve3:Xu,SplineCurve:Yu});class px extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new So[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new So[i.type]().fromJSON(i))}return this}}class wo extends px{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Gu(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new Wu(this.currentPoint.clone(),new ut(t,e),new ut(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){const a=new Vu(this.currentPoint.clone(),new ut(t,e),new ut(n,i),new ut(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Yu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){const c=new Kl(t,e,n,i,s,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ql extends pe{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ve(i,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],h=1/e,u=new E,f=new ut,d=new E,g=new E,v=new E;let p=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-p,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let _=0;_<=e;_++){const x=n+_*h*i,M=Math.sin(x),D=Math.cos(x);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*M,u.y=t[A].y,u.z=t[A].x*D,o.push(u.x,u.y,u.z),f.x=_/e,f.y=A/(t.length-1),a.push(f.x,f.y);const C=l[3*A+0]*M,N=l[3*A+1],S=l[3*A+0]*D;c.push(C,N,S)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){const M=x+_*t.length,D=M,A=M+t.length,C=M+t.length+1,N=M+1;s.push(D,A,N),s.push(C,N,A)}this.setIndex(s),this.setAttribute("position",new Ft(o,3)),this.setAttribute("uv",new Ft(a,2)),this.setAttribute("normal",new Ft(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ql(t.points,t.segments,t.phiStart,t.phiLength)}}class tc extends Ql{constructor(t=1,e=1,n=4,i=8){const s=new wo;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new tc(t.radius,t.length,t.capSegments,t.radialSegments)}}class ec extends pe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],o=[],a=[],l=[],c=new E,h=new ut;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(a,3)),this.setAttribute("uv",new Ft(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ec(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class fe extends pe{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],f=[],d=[];let g=0;const v=[],p=n/2;let m=0;_(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(f,3)),this.setAttribute("uv",new Ft(d,2));function _(){const M=new E,D=new E;let A=0;const C=(e-t)/n;for(let N=0;N<=s;N++){const S=[],y=N/s,P=y*(e-t)+t;for(let V=0;V<=i;V++){const G=V/i,J=G*l+a,tt=Math.sin(J),j=Math.cos(J);D.x=P*tt,D.y=-y*n+p,D.z=P*j,u.push(D.x,D.y,D.z),M.set(tt,C,j).normalize(),f.push(M.x,M.y,M.z),d.push(G,1-y),S.push(g++)}v.push(S)}for(let N=0;N<i;N++)for(let S=0;S<s;S++){const y=v[S][N],P=v[S+1][N],V=v[S+1][N+1],G=v[S][N+1];h.push(y,P,G),h.push(P,V,G),A+=6}c.addGroup(m,A,0),m+=A}function x(M){const D=g,A=new ut,C=new E;let N=0;const S=M===!0?t:e,y=M===!0?1:-1;for(let V=1;V<=i;V++)u.push(0,p*y,0),f.push(0,y,0),d.push(.5,.5),g++;const P=g;for(let V=0;V<=i;V++){const J=V/i*l+a,tt=Math.cos(J),j=Math.sin(J);C.x=S*j,C.y=p*y,C.z=S*tt,u.push(C.x,C.y,C.z),f.push(0,y,0),A.x=tt*.5+.5,A.y=j*.5*y+.5,d.push(A.x,A.y),g++}for(let V=0;V<i;V++){const G=D+V,J=P+V;M===!0?h.push(J,J+1,G):h.push(J+1,J,G),N+=3}c.addGroup(m,N,M===!0?1:2),m+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ns extends fe{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Ns(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class nc extends pe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Ft(s,3)),this.setAttribute("normal",new Ft(s.slice(),3)),this.setAttribute("uv",new Ft(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const x=new E,M=new E,D=new E;for(let A=0;A<e.length;A+=3)d(e[A+0],x),d(e[A+1],M),d(e[A+2],D),l(x,M,D,_)}function l(_,x,M,D){const A=D+1,C=[];for(let N=0;N<=A;N++){C[N]=[];const S=_.clone().lerp(M,N/A),y=x.clone().lerp(M,N/A),P=A-N;for(let V=0;V<=P;V++)V===0&&N===A?C[N][V]=S:C[N][V]=S.clone().lerp(y,V/P)}for(let N=0;N<A;N++)for(let S=0;S<2*(A-N)-1;S++){const y=Math.floor(S/2);S%2===0?(f(C[N][y+1]),f(C[N+1][y]),f(C[N][y])):(f(C[N][y+1]),f(C[N+1][y+1]),f(C[N+1][y]))}}function c(_){const x=new E;for(let M=0;M<s.length;M+=3)x.x=s[M+0],x.y=s[M+1],x.z=s[M+2],x.normalize().multiplyScalar(_),s[M+0]=x.x,s[M+1]=x.y,s[M+2]=x.z}function h(){const _=new E;for(let x=0;x<s.length;x+=3){_.x=s[x+0],_.y=s[x+1],_.z=s[x+2];const M=p(_)/2/Math.PI+.5,D=m(_)/Math.PI+.5;o.push(M,1-D)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){const x=o[_+0],M=o[_+2],D=o[_+4],A=Math.max(x,M,D),C=Math.min(x,M,D);A>.9&&C<.1&&(x<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),D<.2&&(o[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function d(_,x){const M=_*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function g(){const _=new E,x=new E,M=new E,D=new E,A=new ut,C=new ut,N=new ut;for(let S=0,y=0;S<s.length;S+=9,y+=6){_.set(s[S+0],s[S+1],s[S+2]),x.set(s[S+3],s[S+4],s[S+5]),M.set(s[S+6],s[S+7],s[S+8]),A.set(o[y+0],o[y+1]),C.set(o[y+2],o[y+3]),N.set(o[y+4],o[y+5]),D.copy(_).add(x).add(M).divideScalar(3);const P=p(D);v(A,y+0,_,P),v(C,y+2,x,P),v(N,y+4,M,P)}}function v(_,x,M,D){D<0&&_.x===1&&(o[x]=_.x-1),M.x===0&&M.z===0&&(o[x]=D/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nc(t.vertices,t.indices,t.radius,t.details)}}class Ti extends wo{constructor(t){super(t),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new wo().fromJSON(i))}return this}}const mx={triangulate:function(r,t,e=2){const n=t&&t.length,i=n?t[0]*e:r.length;let s=qu(r,0,i,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,u,f,d;if(n&&(s=yx(r,t,s,e)),r.length>80*e){a=c=r[0],l=h=r[1];for(let g=e;g<i;g+=e)u=r[g],f=r[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return cr(s,o,e,a,l,d,0),o}};function qu(r,t,e,n,i){let s,o;if(i===Ix(r,t,e,n)>0)for(s=t;s<e;s+=n)o=Ch(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=Ch(s,r[s],r[s+1],o);return o&&Oo(o,o.next)&&(ur(o),o=o.next),o}function Vi(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Oo(e,e.next)||Me(e.prev,e,e.next)===0)){if(ur(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function cr(r,t,e,n,i,s,o){if(!r)return;!o&&s&&Tx(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?vx(r,n,i,s):gx(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),ur(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=xx(Vi(r),t,e),cr(r,t,e,n,i,s,2)):o===2&&_x(r,t,e,n,i,s):cr(Vi(r),t,e,n,i,s,1);break}}}function gx(r){const t=r.prev,e=r,n=r.next;if(Me(t,e,n)>=0)return!1;const i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<s?i<o?i:o:s<o?s:o,u=a<l?a<c?a:c:l<c?l:c,f=i>s?i>o?i:o:s>o?s:o,d=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&ys(i,a,s,l,o,c,g.x,g.y)&&Me(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function vx(r,t,e,n){const i=r.prev,s=r,o=r.next;if(Me(i,s,o)>=0)return!1;const a=i.x,l=s.x,c=o.x,h=i.y,u=s.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,v=a>l?a>c?a:c:l>c?l:c,p=h>u?h>f?h:f:u>f?u:f,m=yl(d,g,t,e,n),_=yl(v,p,t,e,n);let x=r.prevZ,M=r.nextZ;for(;x&&x.z>=m&&M&&M.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&ys(a,h,l,u,c,f,x.x,x.y)&&Me(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=d&&M.x<=v&&M.y>=g&&M.y<=p&&M!==i&&M!==o&&ys(a,h,l,u,c,f,M.x,M.y)&&Me(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&ys(a,h,l,u,c,f,x.x,x.y)&&Me(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=p&&M!==i&&M!==o&&ys(a,h,l,u,c,f,M.x,M.y)&&Me(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function xx(r,t,e){let n=r;do{const i=n.prev,s=n.next.next;!Oo(i,s)&&ju(i,n,n.next,s)&&hr(i,s)&&hr(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),ur(n),ur(n.next),n=r=s),n=n.next}while(n!==r);return Vi(n)}function _x(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Rx(o,a)){let l=Zu(o,a);o=Vi(o,o.next),l=Vi(l,l.next),cr(o,t,e,n,i,s,0),cr(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function yx(r,t,e,n){const i=[];let s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=qu(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Ax(c));for(i.sort(Mx),s=0;s<i.length;s++)e=Sx(i[s],e);return e}function Mx(r,t){return r.x-t.x}function Sx(r,t){const e=wx(r,t);if(!e)return t;const n=Zu(e,r);return Vi(n,n.next),Vi(e,e.next)}function wx(r,t){let e=t,n=-1/0,i;const s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===s))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;e=i;do s>=e.x&&e.x>=l&&s!==e.x&&ys(o<c?s:n,o,l,c,o<c?n:s,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(s-e.x),hr(e,r)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&bx(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function bx(r,t){return Me(r.prev,r,t.prev)<0&&Me(t.next,r,r.next)<0}function Tx(r,t,e,n){let i=r;do i.z===0&&(i.z=yl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,Ex(i)}function Ex(r){let t,e,n,i,s,o,a,l,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,c*=2}while(o>1);return r}function yl(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function Ax(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function ys(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function Rx(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Cx(r,t)&&(hr(r,t)&&hr(t,r)&&Px(r,t)&&(Me(r.prev,r,t.prev)||Me(r,t.prev,t))||Oo(r,t)&&Me(r.prev,r,r.next)>0&&Me(t.prev,t,t.next)>0)}function Me(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Oo(r,t){return r.x===t.x&&r.y===t.y}function ju(r,t,e,n){const i=$r(Me(r,t,e)),s=$r(Me(r,t,n)),o=$r(Me(e,n,r)),a=$r(Me(e,n,t));return!!(i!==s&&o!==a||i===0&&Zr(r,e,t)||s===0&&Zr(r,n,t)||o===0&&Zr(e,r,n)||a===0&&Zr(e,t,n))}function Zr(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function $r(r){return r>0?1:r<0?-1:0}function Cx(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&ju(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function hr(r,t){return Me(r.prev,r,r.next)<0?Me(r,t,r.next)>=0&&Me(r,r.prev,t)>=0:Me(r,t,r.prev)<0||Me(r,r.next,t)<0}function Px(r,t){let e=r,n=!1;const i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Zu(r,t){const e=new Ml(r.i,r.x,r.y),n=new Ml(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Ch(r,t,e,n){const i=new Ml(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ur(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Ml(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ix(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class ii{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return ii.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];Ph(t),Ih(n,t);let o=t.length;e.forEach(Ph);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Ih(n,e[l]);const a=mx.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Ph(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Ih(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class gr extends pe{constructor(t=new Ti([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Ft(i,3)),this.setAttribute("uv",new Ft(s,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Lx;let x,M=!1,D,A,C,N;m&&(x=m.getSpacedPoints(h),M=!0,f=!1,D=m.computeFrenetFrames(h,!1),A=new E,C=new E,N=new E),f||(p=0,d=0,g=0,v=0);const S=a.extractPoints(c);let y=S.shape;const P=S.holes;if(!ii.isClockWise(y)){y=y.reverse();for(let w=0,Y=P.length;w<Y;w++){const Z=P[w];ii.isClockWise(Z)&&(P[w]=Z.reverse())}}const G=ii.triangulateShape(y,P),J=y;for(let w=0,Y=P.length;w<Y;w++){const Z=P[w];y=y.concat(Z)}function tt(w,Y,Z){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),w.clone().addScaledVector(Y,Z)}const j=y.length,it=G.length;function et(w,Y,Z){let rt,st,_t;const mt=w.x-Y.x,Et=w.y-Y.y,U=Z.x-w.x,b=Z.y-w.y,K=mt*mt+Et*Et,ht=mt*b-Et*U;if(Math.abs(ht)>Number.EPSILON){const ct=Math.sqrt(K),lt=Math.sqrt(U*U+b*b),Dt=Y.x-Et/ct,yt=Y.y+mt/ct,At=Z.x-b/lt,Xt=Z.y+U/lt,ft=((At-Dt)*b-(Xt-yt)*U)/(mt*b-Et*U);rt=Dt+mt*ft-w.x,st=yt+Et*ft-w.y;const bt=rt*rt+st*st;if(bt<=2)return new ut(rt,st);_t=Math.sqrt(bt/2)}else{let ct=!1;mt>Number.EPSILON?U>Number.EPSILON&&(ct=!0):mt<-Number.EPSILON?U<-Number.EPSILON&&(ct=!0):Math.sign(Et)===Math.sign(b)&&(ct=!0),ct?(rt=-Et,st=mt,_t=Math.sqrt(K)):(rt=mt,st=Et,_t=Math.sqrt(K/2))}return new ut(rt/_t,st/_t)}const gt=[];for(let w=0,Y=J.length,Z=Y-1,rt=w+1;w<Y;w++,Z++,rt++)Z===Y&&(Z=0),rt===Y&&(rt=0),gt[w]=et(J[w],J[Z],J[rt]);const Tt=[];let St,zt=gt.concat();for(let w=0,Y=P.length;w<Y;w++){const Z=P[w];St=[];for(let rt=0,st=Z.length,_t=st-1,mt=rt+1;rt<st;rt++,_t++,mt++)_t===st&&(_t=0),mt===st&&(mt=0),St[rt]=et(Z[rt],Z[_t],Z[mt]);Tt.push(St),zt=zt.concat(St)}for(let w=0;w<p;w++){const Y=w/p,Z=d*Math.cos(Y*Math.PI/2),rt=g*Math.sin(Y*Math.PI/2)+v;for(let st=0,_t=J.length;st<_t;st++){const mt=tt(J[st],gt[st],rt);k(mt.x,mt.y,-Z)}for(let st=0,_t=P.length;st<_t;st++){const mt=P[st];St=Tt[st];for(let Et=0,U=mt.length;Et<U;Et++){const b=tt(mt[Et],St[Et],rt);k(b.x,b.y,-Z)}}}const Zt=g+v;for(let w=0;w<j;w++){const Y=f?tt(y[w],zt[w],Zt):y[w];M?(C.copy(D.normals[0]).multiplyScalar(Y.x),A.copy(D.binormals[0]).multiplyScalar(Y.y),N.copy(x[0]).add(C).add(A),k(N.x,N.y,N.z)):k(Y.x,Y.y,0)}for(let w=1;w<=h;w++)for(let Y=0;Y<j;Y++){const Z=f?tt(y[Y],zt[Y],Zt):y[Y];M?(C.copy(D.normals[w]).multiplyScalar(Z.x),A.copy(D.binormals[w]).multiplyScalar(Z.y),N.copy(x[w]).add(C).add(A),k(N.x,N.y,N.z)):k(Z.x,Z.y,u/h*w)}for(let w=p-1;w>=0;w--){const Y=w/p,Z=d*Math.cos(Y*Math.PI/2),rt=g*Math.sin(Y*Math.PI/2)+v;for(let st=0,_t=J.length;st<_t;st++){const mt=tt(J[st],gt[st],rt);k(mt.x,mt.y,u+Z)}for(let st=0,_t=P.length;st<_t;st++){const mt=P[st];St=Tt[st];for(let Et=0,U=mt.length;Et<U;Et++){const b=tt(mt[Et],St[Et],rt);M?k(b.x,b.y+x[h-1].y,x[h-1].x+Z):k(b.x,b.y,u+Z)}}}T(),I();function T(){const w=i.length/3;if(f){let Y=0,Z=j*Y;for(let rt=0;rt<it;rt++){const st=G[rt];O(st[2]+Z,st[1]+Z,st[0]+Z)}Y=h+p*2,Z=j*Y;for(let rt=0;rt<it;rt++){const st=G[rt];O(st[0]+Z,st[1]+Z,st[2]+Z)}}else{for(let Y=0;Y<it;Y++){const Z=G[Y];O(Z[2],Z[1],Z[0])}for(let Y=0;Y<it;Y++){const Z=G[Y];O(Z[0]+j*h,Z[1]+j*h,Z[2]+j*h)}}n.addGroup(w,i.length/3-w,0)}function I(){const w=i.length/3;let Y=0;F(J,Y),Y+=J.length;for(let Z=0,rt=P.length;Z<rt;Z++){const st=P[Z];F(st,Y),Y+=st.length}n.addGroup(w,i.length/3-w,1)}function F(w,Y){let Z=w.length;for(;--Z>=0;){const rt=Z;let st=Z-1;st<0&&(st=w.length-1);for(let _t=0,mt=h+p*2;_t<mt;_t++){const Et=j*_t,U=j*(_t+1),b=Y+rt+Et,K=Y+st+Et,ht=Y+st+U,ct=Y+rt+U;B(b,K,ht,ct)}}}function k(w,Y,Z){l.push(w),l.push(Y),l.push(Z)}function O(w,Y,Z){W(w),W(Y),W(Z);const rt=i.length/3,st=_.generateTopUV(n,i,rt-3,rt-2,rt-1);nt(st[0]),nt(st[1]),nt(st[2])}function B(w,Y,Z,rt){W(w),W(Y),W(rt),W(Y),W(Z),W(rt);const st=i.length/3,_t=_.generateSideWallUV(n,i,st-6,st-3,st-2,st-1);nt(_t[0]),nt(_t[1]),nt(_t[3]),nt(_t[1]),nt(_t[2]),nt(_t[3])}function W(w){i.push(l[w*3+0]),i.push(l[w*3+1]),i.push(l[w*3+2])}function nt(w){s.push(w.x),s.push(w.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Dx(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new So[i.type]().fromJSON(i)),new gr(n,t.options)}}const Lx={generateTopUV:function(r,t,e,n,i){const s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ut(s,o),new ut(a,l),new ut(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],g=t[i*3+2],v=t[s*3],p=t[s*3+1],m=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ut(o,1-l),new ut(c,1-u),new ut(f,1-g),new ut(v,1-m)]:[new ut(a,1-l),new ut(h,1-u),new ut(d,1-g),new ut(p,1-m)]}};function Dx(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ic extends nc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ic(t.radius,t.detail)}}class sc extends pe{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/i,d=new E,g=new ut;for(let v=0;v<=i;v++){for(let p=0;p<=n;p++){const m=s+p/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<i;v++){const p=v*(n+1);for(let m=0;m<n;m++){const _=m+p,x=_,M=_+n+1,D=_+n+2,A=_+1;a.push(x,M,A),a.push(M,D,A)}}this.setIndex(a),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Bo extends pe{constructor(t=new Ti([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],s=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ft(i,3)),this.setAttribute("normal",new Ft(s,3)),this.setAttribute("uv",new Ft(o,2));function c(h){const u=i.length/3,f=h.extractPoints(e);let d=f.shape;const g=f.holes;ii.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){const _=g[p];ii.isClockWise(_)===!0&&(g[p]=_.reverse())}const v=ii.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){const _=g[p];d=d.concat(_)}for(let p=0,m=d.length;p<m;p++){const _=d[p];i.push(_.x,_.y,0),s.push(0,0,1),o.push(_.x,_.y)}for(let p=0,m=v.length;p<m;p++){const _=v[p],x=_[0]+u,M=_[1]+u,D=_[2]+u;n.push(x,M,D),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Ux(e,t)}static fromJSON(t,e){const n=[];for(let i=0,s=t.shapes.length;i<s;i++){const o=e[t.shapes[i]];n.push(o)}return new Bo(n,t.curveSegments)}}function Ux(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){const i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}class rn extends pe{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new E,f=new E,d=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const _=[],x=m/n;let M=0;m===0&&o===0?M=.5/e:m===n&&l===Math.PI&&(M=-.5/e);for(let D=0;D<=e;D++){const A=D/e;u.x=-t*Math.cos(i+A*s)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(i+A*s)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(A+M,1-x),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){const x=h[m][_+1],M=h[m][_],D=h[m+1][_],A=h[m+1][_+1];(m!==0||o>0)&&d.push(x,M,A),(m!==n-1||l<Math.PI)&&d.push(M,D,A)}this.setIndex(d),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(v,3)),this.setAttribute("uv",new Ft(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class vr extends pe{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new E,u=new E,f=new E;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){const v=g/i*s,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(v),u.y=(t+e*Math.cos(p))*Math.sin(v),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){const v=(i+1)*d+g-1,p=(i+1)*(d-1)+g-1,m=(i+1)*(d-1)+g,_=(i+1)*d+g;o.push(v,p,_),o.push(p,m,_)}this.setIndex(o),this.setAttribute("position",new Ft(a,3)),this.setAttribute("normal",new Ft(l,3)),this.setAttribute("uv",new Ft(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ko extends pe{constructor(t=new Xu(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new E,l=new E,c=new ut;let h=new E;const u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(f,3)),this.setAttribute("uv",new Ft(d,2));function v(){for(let x=0;x<e;x++)p(x);p(s===!1?e:0),_(),m()}function p(x){h=t.getPointAt(x/e,h);const M=o.normals[x],D=o.binormals[x];for(let A=0;A<=i;A++){const C=A/i*Math.PI*2,N=Math.sin(C),S=-Math.cos(C);l.x=S*M.x+N*D.x,l.y=S*M.y+N*D.y,l.z=S*M.z+N*D.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=e;x++)for(let M=1;M<=i;M++){const D=(i+1)*(x-1)+(M-1),A=(i+1)*x+(M-1),C=(i+1)*x+M,N=(i+1)*(x-1)+M;g.push(D,A,N),g.push(A,C,N)}}function _(){for(let x=0;x<=e;x++)for(let M=0;M<=i;M++)c.x=x/e,c.y=M/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ko(new So[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Yt extends Ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ye,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ea extends Ri{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Mt(16777215),this.specular=new Mt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ye,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class bo extends Ri{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ye,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function Kr(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Nx(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Fx(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Lh(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=e[s]*t;for(let l=0;l!==t;++l)i[o++]=r[a+l]}return i}function $u(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push.apply(e,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}class zo{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=s)){const a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break e}o=n,n=0;break n}break t}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Ox extends zo{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vs,endingEnd:vs}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case xs:s=t,a=2*e-n;break;case fo:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xs:o=t,l=2*n-e;break;case fo:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),v=g*g,p=v*g,m=-f*p+2*f*v-f*g,_=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,x=(-1-d)*p+(1.5+d)*v+.5*g,M=d*p-d*v;for(let D=0;D!==a;++D)s[D]=m*o[h+D]+_*o[c+D]+x*o[l+D]+M*o[u+D];return s}}class Ku extends zo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}}class Bx extends zo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Gn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Kr(e,this.TimeBufferType),this.values=Kr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Kr(t.times,Array),values:Kr(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bx(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ku(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ox(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case uo:e=this.InterpolantFactoryMethodDiscrete;break;case gl:e=this.InterpolantFactoryMethodLinear;break;case jo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uo;case this.InterpolantFactoryMethodLinear:return gl;case this.InterpolantFactoryMethodSmooth:return jo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Nx(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===jo,s=t.length-1;let o=1;for(let a=1;a<s;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{const u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){const v=e[u+g];if(v!==e[f+g]||v!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=gl;class Fs extends Gn{constructor(t,e,n){super(t,e,n)}}Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=uo;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;class Ju extends Gn{}Ju.prototype.ValueTypeName="color";class fr extends Gn{}fr.prototype.ValueTypeName="number";class kx extends zo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e);let c=t*a;for(let h=c+a;c!==h;c+=4)be.slerpFlat(s,0,o,c-a,o,c,l);return s}}class Is extends Gn{InterpolantFactoryMethodLinear(t){return new kx(this.times,this.values,this.getValueSize(),t)}}Is.prototype.ValueTypeName="quaternion";Is.prototype.InterpolantFactoryMethodSmooth=void 0;class Os extends Gn{constructor(t,e,n){super(t,e,n)}}Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=uo;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;class dr extends Gn{}dr.prototype.ValueTypeName="vector";class Sl{constructor(t="",e=-1,n=[],i=kl){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=ri(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Hx(n[o]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,o=n.length;s!==o;++s)e.push(Gn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=Fx(l);l=Lh(l,1,h),c=Lh(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new fr(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,g,v){if(d.length!==0){const p=[],m=[];$u(d,p,m,g),p.length!==0&&v.push(new u(f,p,m))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let v=0;v<f[g].morphTargets.length;v++)d[f[g].morphTargets[v]]=-1;for(const v in d){const p=[],m=[];for(let _=0;_!==f[g].morphTargets.length;++_){const x=f[g];p.push(x.time),m.push(x.morphTarget===v?1:0)}i.push(new fr(".morphTargetInfluence["+v+"]",p,m))}l=d.length*o}else{const d=".bones["+e[u].name+"]";n(dr,d+".position",f,"pos",i),n(Is,d+".quaternion",f,"rot",i),n(dr,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function zx(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return fr;case"vector":case"vector2":case"vector3":case"vector4":return dr;case"color":return Ju;case"quaternion":return Is;case"bool":case"boolean":return Fs;case"string":return Os}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Hx(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=zx(r.type);if(r.times===void 0){const e=[],n=[];$u(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const To={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Vx{constructor(t,e,n){const i=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}}const Gx=new Vx;class Gi{constructor(t){this.manager=t!==void 0?t:Gx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Gi.DEFAULT_MATERIAL_NAME="__DEFAULT";const $n={};class Wx extends Error{constructor(t,e){super(t),this.response=e}}class Xx extends Gi{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=To.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if($n[t]!==void 0){$n[t].push({onLoad:e,onProgress:n,onError:i});return}$n[t]=[],$n[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=$n[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0;let v=0;const p=new ReadableStream({start(m){_();function _(){u.read().then(({done:x,value:M})=>{if(x)m.close();else{v+=M.byteLength;const D=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let A=0,C=h.length;A<C;A++){const N=h[A];N.onProgress&&N.onProgress(D)}m.enqueue(M),_()}},x=>{m.error(x)})}}});return new Response(p)}else throw new Wx(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{To.add(t,c);const h=$n[t];delete $n[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=$n[t];if(h===void 0)throw this.manager.itemError(t),c;delete $n[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Yx extends Gi{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=To.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;const a=lr("img");function l(){h(),To.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class Qu extends Gi{constructor(t){super(t)}load(t,e,n,i){const s=new Ge,o=new Yx(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class xr extends de{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class qx extends xr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Aa=new Rt,Dh=new E,Uh=new E;class rc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wl,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dh),Uh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uh),e.updateMatrixWorld(),Aa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Aa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Aa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class jx extends rc{constructor(){super(new $e(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Cs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Zx extends xr{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new jx}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Nh=new Rt,Xs=new E,Ra=new E;class $x extends rc{constructor(){super(new $e(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new jt(2,1,1,1),new jt(0,1,1,1),new jt(3,1,1,1),new jt(1,1,1,1),new jt(3,0,1,1),new jt(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Xs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xs),Ra.copy(n.position),Ra.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ra),n.updateMatrixWorld(),i.makeTranslation(-Xs.x,-Xs.y,-Xs.z),Nh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nh)}}class pr extends xr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new $x}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Kx extends rc{constructor(){super(new Xl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class tf extends xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.shadow=new Kx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Jx extends xr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Qx{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class t_ extends pe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class e_{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Fh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Fh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Fh(){return(typeof performance>"u"?Date:performance).now()}class n_{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,s,o;switch(e){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,s=t*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=e}else{o+=e;const a=e/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-s,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let s=n,o=i;s!==o;++s)e[s]=e[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){be.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,s){const o=this._workIndex*s;be.multiplyQuaternionsFlat(t,o,t,e,t,n),be.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,s){const o=1-i;for(let a=0;a!==s;++a){const l=e+a;t[l]=t[l]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,s){for(let o=0;o!==s;++o){const a=e+o;t[a]=t[a]+t[n+o]*i}}}const oc="\\[\\]\\.:\\/",i_=new RegExp("["+oc+"]","g"),ac="[^"+oc+"]",s_="[^"+oc.replace("\\.","")+"]",r_=/((?:WC+[\/:])*)/.source.replace("WC",ac),o_=/(WCOD+)?/.source.replace("WCOD",s_),a_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ac),l_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ac),c_=new RegExp("^"+r_+o_+a_+l_+"$"),h_=["material","materials","bones","map"];class u_{constructor(t,e,n){const i=n||ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ie{constructor(t,e,n){this.path=e,this.parsedPath=n||ie.parseTrackName(e),this.node=ie.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new ie.Composite(t,e,n):new ie(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(i_,"")}static parseTrackName(t){const e=c_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);h_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=ie.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[i];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ie.Composite=u_;ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ie.prototype.GetterByBindingType=[ie.prototype._getValue_direct,ie.prototype._getValue_array,ie.prototype._getValue_arrayElement,ie.prototype._getValue_toArray];ie.prototype.SetterByBindingTypeAndVersioning=[[ie.prototype._setValue_direct,ie.prototype._setValue_direct_setNeedsUpdate,ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_array,ie.prototype._setValue_array_setNeedsUpdate,ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_arrayElement,ie.prototype._setValue_arrayElement_setNeedsUpdate,ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_fromArray,ie.prototype._setValue_fromArray_setNeedsUpdate,ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class f_{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const s=e.tracks,o=s.length,a=new Array(o),l={endingStart:vs,endingEnd:vs};for(let c=0;c!==o;++c){const h=s[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Bl,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const i=this._clip.duration,s=t._clip.duration,o=s/i,a=i/s;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,s=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}const s=this._startTime;if(s!==null){const l=(t-s)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);const o=this._updateTime(e),a=this._updateWeight(t);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case xd:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case kl:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,s=this._loopCount;const o=n===vd;if(t===0)return s===-1?i:o&&(s&1)===1?e-i:i;if(n===Js){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(s===-1&&(t>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){const a=Math.floor(i/e);i-=e*a,s+=Math.abs(a);const l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){const c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=xs,i.endingEnd=xs):(t?i.endingStart=this.zeroSlopeAtStart?xs:vs:i.endingStart=fo,e?i.endingEnd=this.zeroSlopeAtEnd?xs:vs:i.endingEnd=fo)}_scheduleFading(t,e,n){const i=this._mixer,s=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=e,a[1]=s+t,l[1]=n,this}}const d_=new Float32Array(1);class ef extends Xi{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,s=i.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){const f=i[u],d=f.name;let g=h[d];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,d));continue}const v=e&&e._propertyBindings[u].binding.parsedPath;g=new n_(ie.create(n,d,v),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,d),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,i=t._clip.uuid,s=this._actionsByClip[i];this._bindAction(t,s&&s.knownActions[0]),this._addInactiveAction(t,i,n)}const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,s=this._actionsByClip;let o=s[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,s[e]=o;else{const a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const s=t._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;const u=a.actionByRoot,f=(t._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,s=this._bindings;let o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=s.length,s.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new Ku(new Float32Array(2),new Float32Array(2),1,d_),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,s=e[i];t.__cacheIndex=i,e[i]=t,s.__cacheIndex=n,e[n]=s}clipAction(t,e,n){const i=e||this._root,s=i.uuid;let o=typeof t=="string"?Sl.findByName(i,t):t;const a=o!==null?o.uuid:t,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=kl),l!==void 0){const u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const h=new f_(this,o,e,n);return this._bindAction(h,c),this._addInactiveAction(h,a,s),h}existingAction(t,e){const n=e||this._root,i=n.uuid,s=typeof t=="string"?Sl.findByName(n,t):t,o=s?s.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,s=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,s,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,s=i[e];if(s!==void 0)for(const o in s){const a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const Oh=new Rt;class nf{constructor(t,e,n=0,i=1/0){this.ray=new No(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Vl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Oh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Oh),this}intersectObject(t,e=!0,n=[]){return wl(t,this,n,e),n.sort(Bh),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)wl(t[i],this,n,e);return n.sort(Bh),n}}function Bh(r,t){return r.distance-t.distance}function wl(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let o=0,a=s.length;o<a;o++)wl(s[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cl);const kh=(r,t)=>Math.max(-t,Math.min(t,r)),sf="ns_mouse";function p_(){try{return localStorage.getItem(sf)==="free"}catch{return!1}}class m_{constructor(t){this.lockTarget=t,this.keys=new Set,this.pressed=new Set,this.mouseDX=0,this.mouseDY=0,this.fireHeld=!1,this.aimHeld=!1,this.locked=!1,this.freeMouse=!1,this.preferFree=p_(),this.everLocked=!1,this.lockErrors=0,this.cursorX=-1,this.cursorY=-1,this.touchMove={x:0,z:0},this.orbitToggle=!1,window.addEventListener("keydown",e=>{e.code==="Space"&&e.preventDefault(),this.keys.has(e.code)||this.pressed.add(e.code),this.keys.add(e.code)}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("mousemove",e=>{const n=this.cursorX,i=this.cursorY;if(this.cursorX=e.clientX,this.cursorY=e.clientY,!this.locked&&!this.freeMouse)return;let s=e.movementX,o=e.movementY;!this.locked&&s===0&&o===0&&n>=0&&(s=e.clientX-n,o=e.clientY-i);const a=this.locked?1/0:200;this.mouseDX+=kh(s,a),this.mouseDY+=kh(o,a)}),window.addEventListener("mouseout",e=>{e.relatedTarget||(this.cursorX=this.cursorY=-1)}),window.addEventListener("blur",()=>{this.cursorX=this.cursorY=-1}),window.addEventListener("mousedown",e=>{!this.locked&&!this.freeMouse||(e.button===0&&(this.fireHeld=!0),e.button===2&&(this.aimHeld=!0))}),window.addEventListener("mouseup",e=>{e.button===0&&(this.fireHeld=!1),e.button===2&&(this.aimHeld=!1)}),window.addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===this.lockTarget,this.locked?(this.everLocked=!0,this.lockErrors=0,this.freeMouse=!1):(this.fireHeld=!1,this.aimHeld=!1,this.keys.clear())}),document.addEventListener("pointerlockerror",()=>{this.lockErrors++,(!this.everLocked||this.lockErrors>=2)&&this.enableFreeMouse()})}enableFreeMouse(){this.freeMouse=!0,this.lockTarget.style.cursor="crosshair"}setPreferFree(t){this.preferFree=t;try{localStorage.setItem(sf,t?"free":"lock")}catch{}t?(document.pointerLockElement&&document.exitPointerLock(),this.enableFreeMouse()):(this.freeMouse=!1,this.lockErrors=0,this.lockTarget.style.cursor="")}edgeTurn(){if(!this.freeMouse||this.cursorX<0)return 0;const t=window.innerWidth,e=Math.max(24,t*.07);return this.cursorX<e?-(1-this.cursorX/e):this.cursorX>t-e?1-(t-this.cursorX)/e:0}isDown(t){return this.keys.has(t)}wasPressed(t){return this.pressed.has(t)}press(t){this.pressed.add(t)}endFrame(){this.pressed.clear(),this.mouseDX=0,this.mouseDY=0}async requestLock(){if(this.preferFree){this.enableFreeMouse();return}this.everLocked||window.setTimeout(()=>{!this.locked&&!this.everLocked&&!this.freeMouse&&this.enableFreeMouse()},600);try{await this.lockTarget.requestPointerLock()}catch{}}}const Po=class Po{constructor(t){this.scene=t,this.list=[],this.particles=[]}burst(t,e,n={}){const{count:i=8,speed:s=3,size:o=.055,up:a=1.6}=n;for(let l=0;l<i;l++){const c=new Ut(Po.unitBox,new gn({color:e,transparent:!0,opacity:1}));c.scale.setScalar(o*(.7+Math.random()*.6)),c.position.copy(t),c.rotation.set(Math.random()*3,Math.random()*3,0),this.scene.add(c);const h=Math.random()*Math.PI*2,u=new E(Math.cos(h)*s*(.3+Math.random()*.7),a*(.4+Math.random()*.8),Math.sin(h)*s*(.3+Math.random()*.7)),f=.45+Math.random()*.35;this.particles.push({mesh:c,vel:u,ttl:f,life:f})}}tracer(t,e){const n=new pe().setFromPoints([t,e]),i=new $l({color:16766345,transparent:!0,opacity:.85});this.add(new zu(n,i),.07,.85)}impact(t,e=16756838,n=.07){const i=new gn({color:e,transparent:!0,opacity:.9}),s=new Ut(new rn(n,6,6),i);s.position.copy(t),this.add(s,.13,.9),this.burst(t,e,{count:4,speed:2.2,size:.03,up:1.2})}blood(t){const e=new gn({color:9050642,transparent:!0,opacity:.9}),n=new Ut(new rn(.14,6,6),e);n.position.copy(t),this.add(n,.13,.9),this.burst(t,9050642,{count:9,speed:3.2,size:.06,up:1.8})}splash(t){const e=new gn({color:10479858,transparent:!0,opacity:.9}),n=new Ut(new rn(.12,6,6),e);n.position.copy(t),this.add(n,.13,.9),this.burst(t,10479858,{count:7,speed:1.6,size:.045,up:3})}poof(t){this.burst(t,7043666,{count:10,speed:1.4,size:.07,up:1.2})}add(t,e,n){this.scene.add(t),this.list.push({obj:t,ttl:e,life:e,baseOpacity:n})}update(t){for(let e=this.list.length-1;e>=0;e--){const n=this.list[e];if(n.life-=t,n.life<=0){this.dispose(n),this.list.splice(e,1);continue}const i=n.obj.material;i.opacity=n.life/n.ttl*n.baseOpacity}for(let e=this.particles.length-1;e>=0;e--){const n=this.particles[e];if(n.life-=t,n.life<=0){this.scene.remove(n.mesh),n.mesh.material.dispose(),this.particles.splice(e,1);continue}n.vel.y-=9.8*t,n.mesh.position.addScaledVector(n.vel,t),n.mesh.position.y<.02&&n.vel.y<0&&(n.mesh.position.y=.02,n.vel.y*=-.35,n.vel.x*=.6,n.vel.z*=.6),n.mesh.material.opacity=n.life/n.ttl}}clear(){for(const t of this.list)this.dispose(t);this.list=[];for(const t of this.particles)this.scene.remove(t.mesh),t.mesh.material.dispose();this.particles=[]}dispose(t){this.scene.remove(t.obj);const e=t.obj;e.geometry.dispose(),e.material.dispose()}};Po.unitBox=new Ot(1,1,1);let bl=Po;class g_{constructor(){this.ctx=null,this.master=null}ensure(){this.ctx||(this.ctx=new AudioContext,this.master=this.ctx.createGain(),this.master.gain.value=.32,this.master.connect(this.ctx.destination)),this.ctx.state==="suspended"&&this.ctx.resume()}get ready(){var t;return((t=this.ctx)==null?void 0:t.state)==="running"}env(t,e,n=0){if(!this.ctx||!this.master)return null;const i=this.ctx.createGain(),s=this.ctx.currentTime+n;return i.gain.setValueAtTime(1e-4,s),i.gain.linearRampToValueAtTime(e,s+.006),i.gain.exponentialRampToValueAtTime(1e-4,s+t),i.connect(this.master),i}noise(t){if(!this.ctx)return null;const e=Math.max(1,t*this.ctx.sampleRate|0),n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=n.getChannelData(0);for(let o=0;o<e;o++)i[o]=Math.random()*2-1;const s=this.ctx.createBufferSource();return s.buffer=n,s}osc(t,e,n,i,s,o=0){if(!this.ctx)return;const a=this.env(i,s,o);if(!a)return;const l=this.ctx.currentTime+o,c=this.ctx.createOscillator();c.type=t,c.frequency.setValueAtTime(e,l),c.frequency.exponentialRampToValueAtTime(Math.max(n,1),l+i),c.connect(a),c.start(l),c.stop(l+i+.05)}shot(){if(!this.ready||!this.ctx)return;const t=this.ctx.currentTime,e=this.noise(.14),n=this.env(.14,.8);if(e&&n){const i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(3200,t),i.frequency.exponentialRampToValueAtTime(400,t+.12),e.connect(i),i.connect(n),e.start(t)}this.osc("triangle",160,50,.1,.5)}reload(){this.ready&&(this.osc("square",950,700,.03,.25),this.osc("square",700,1100,.035,.25,.35))}groan(t){if(!this.ready||!this.ctx)return;const e=.7+Math.random()*.5,n=this.env(e,.3*t);if(!n)return;const i=this.ctx.currentTime,s=this.ctx.createOscillator();s.type="sawtooth",s.frequency.setValueAtTime(80+Math.random()*30,i),s.frequency.linearRampToValueAtTime(60+Math.random()*20,i+e);const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=350;const a=this.ctx.createOscillator();a.frequency.value=4+Math.random()*3;const l=this.ctx.createGain();l.gain.value=10,a.connect(l),l.connect(s.frequency),s.connect(o),o.connect(n),s.start(i),a.start(i),s.stop(i+e+.05),a.stop(i+e+.05)}bite(){if(!this.ready||!this.ctx)return;const t=this.noise(.08),e=this.env(.08,.45);if(!t||!e)return;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=900,t.connect(n),n.connect(e),t.start(),this.osc("square",260,140,.15,.2)}pickup(){this.ready&&(this.osc("sine",520,780,.12,.25),this.osc("sine",780,1040,.14,.22,.1))}sting(){this.ready&&(this.osc("sine",440,440,.15,.22),this.osc("sine",660,660,.2,.22,.16))}death(){this.ready&&this.osc("sawtooth",200,55,.9,.35)}}/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var Tn=Uint8Array,Ms=Uint16Array,v_=Int32Array,rf=new Tn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),of=new Tn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),x_=new Tn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),af=function(r,t){for(var e=new Ms(31),n=0;n<31;++n)e[n]=t+=1<<r[n-1];for(var i=new v_(e[30]),n=1;n<30;++n)for(var s=e[n];s<e[n+1];++s)i[s]=s-e[n]<<5|n;return{b:e,r:i}},lf=af(rf,2),cf=lf.b,__=lf.r;cf[28]=258,__[258]=28;var y_=af(of,0),M_=y_.b,Tl=new Ms(32768);for(var ve=0;ve<32768;++ve){var di=(ve&43690)>>1|(ve&21845)<<1;di=(di&52428)>>2|(di&13107)<<2,di=(di&61680)>>4|(di&3855)<<4,Tl[ve]=((di&65280)>>8|(di&255)<<8)>>1}var ir=function(r,t,e){for(var n=r.length,i=0,s=new Ms(t);i<n;++i)r[i]&&++s[r[i]-1];var o=new Ms(t);for(i=1;i<t;++i)o[i]=o[i-1]+s[i-1]<<1;var a;if(e){a=new Ms(1<<t);var l=15-t;for(i=0;i<n;++i)if(r[i])for(var c=i<<4|r[i],h=t-r[i],u=o[r[i]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[Tl[u]>>l]=c}else for(a=new Ms(n),i=0;i<n;++i)r[i]&&(a[i]=Tl[o[r[i]-1]++]>>15-r[i]);return a},_r=new Tn(288);for(var ve=0;ve<144;++ve)_r[ve]=8;for(var ve=144;ve<256;++ve)_r[ve]=9;for(var ve=256;ve<280;++ve)_r[ve]=7;for(var ve=280;ve<288;++ve)_r[ve]=8;var hf=new Tn(32);for(var ve=0;ve<32;++ve)hf[ve]=5;var S_=ir(_r,9,1),w_=ir(hf,5,1),Ca=function(r){for(var t=r[0],e=1;e<r.length;++e)r[e]>t&&(t=r[e]);return t},Ln=function(r,t,e){var n=t/8|0;return(r[n]|r[n+1]<<8)>>(t&7)&e},Pa=function(r,t){var e=t/8|0;return(r[e]|r[e+1]<<8|r[e+2]<<16)>>(t&7)},b_=function(r){return(r+7)/8|0},T_=function(r,t,e){return(e==null||e>r.length)&&(e=r.length),new Tn(r.subarray(t,e))},E_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Dn=function(r,t,e){var n=new Error(t||E_[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,Dn),!e)throw n;return n},A_=function(r,t,e,n){var i=r.length,s=0;if(!i||t.f&&!t.l)return e||new Tn(0);var o=!e,a=o||t.i!=2,l=t.i;o&&(e=new Tn(i*3));var c=function(nt){var w=e.length;if(nt>w){var Y=new Tn(Math.max(w*2,nt));Y.set(e),e=Y}},h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,g=t.d,v=t.m,p=t.n,m=i*8;do{if(!d){h=Ln(r,u,1);var _=Ln(r,u+1,3);if(u+=3,_)if(_==1)d=S_,g=w_,v=9,p=5;else if(_==2){var A=Ln(r,u,31)+257,C=Ln(r,u+10,15)+4,N=A+Ln(r,u+5,31)+1;u+=14;for(var S=new Tn(N),y=new Tn(19),P=0;P<C;++P)y[x_[P]]=Ln(r,u+P*3,7);u+=C*3;for(var V=Ca(y),G=(1<<V)-1,J=ir(y,V,1),P=0;P<N;){var tt=J[Ln(r,u,G)];u+=tt&15;var x=tt>>4;if(x<16)S[P++]=x;else{var j=0,it=0;for(x==16?(it=3+Ln(r,u,3),u+=2,j=S[P-1]):x==17?(it=3+Ln(r,u,7),u+=3):x==18&&(it=11+Ln(r,u,127),u+=7);it--;)S[P++]=j}}var et=S.subarray(0,A),gt=S.subarray(A);v=Ca(et),p=Ca(gt),d=ir(et,v,1),g=ir(gt,p,1)}else Dn(1);else{var x=b_(u)+4,M=r[x-4]|r[x-3]<<8,D=x+M;if(D>i){l&&Dn(0);break}a&&c(f+M),e.set(r.subarray(x,D),f),t.b=f+=M,t.p=u=D*8,t.f=h;continue}if(u>m){l&&Dn(0);break}}a&&c(f+131072);for(var Tt=(1<<v)-1,St=(1<<p)-1,zt=u;;zt=u){var j=d[Pa(r,u)&Tt],Zt=j>>4;if(u+=j&15,u>m){l&&Dn(0);break}if(j||Dn(2),Zt<256)e[f++]=Zt;else if(Zt==256){zt=u,d=null;break}else{var T=Zt-254;if(Zt>264){var P=Zt-257,I=rf[P];T=Ln(r,u,(1<<I)-1)+cf[P],u+=I}var F=g[Pa(r,u)&St],k=F>>4;F||Dn(3),u+=F&15;var gt=M_[k];if(k>3){var I=of[k];gt+=Pa(r,u)&(1<<I)-1,u+=I}if(u>m){l&&Dn(0);break}a&&c(f+131072);var O=f+T;if(f<gt){var B=s-gt,W=Math.min(gt,O);for(B+f<0&&Dn(3);f<W;++f)e[f]=n[B+f]}for(;f<O;++f)e[f]=e[f-gt]}}t.l=d,t.p=zt,t.b=f,t.f=h,d&&(h=1,t.m=v,t.d=g,t.n=p)}while(!h);return f!=e.length&&o?T_(e,0,f):e.subarray(0,f)},R_=new Tn(0),C_=function(r,t){return((r[0]&15)!=8||r[0]>>4>7||(r[0]<<8|r[1])%31)&&Dn(6,"invalid zlib data"),(r[1]>>5&1)==1&&Dn(6,"invalid zlib data: "+(r[1]&32?"need":"unexpected")+" dictionary"),(r[1]>>3&4)+2};function P_(r,t){return A_(r.subarray(C_(r),-4),{i:2},t,t)}var I_=typeof TextDecoder<"u"&&new TextDecoder,L_=0;try{I_.decode(R_,{stream:!0}),L_=1}catch{}function uf(r,t,e){const n=e.length-r-1;if(t>=e[n])return n-1;if(t<=e[r])return r;let i=r,s=n,o=Math.floor((i+s)/2);for(;t<e[o]||t>=e[o+1];)t<e[o]?s=o:i=o,o=Math.floor((i+s)/2);return o}function D_(r,t,e,n){const i=[],s=[],o=[];i[0]=1;for(let a=1;a<=e;++a){s[a]=t-n[r+1-a],o[a]=n[r+a]-t;let l=0;for(let c=0;c<a;++c){const h=o[c+1],u=s[a-c],f=i[c]/(h+u);i[c]=l+h*f,l=u*f}i[a]=l}return i}function U_(r,t,e,n){const i=uf(r,n,t),s=D_(i,n,r,t),o=new jt(0,0,0,0);for(let a=0;a<=r;++a){const l=e[i-r+a],c=s[a],h=l.w*c;o.x+=l.x*h,o.y+=l.y*h,o.z+=l.z*h,o.w+=l.w*c}return o}function N_(r,t,e,n,i){const s=[];for(let u=0;u<=e;++u)s[u]=0;const o=[];for(let u=0;u<=n;++u)o[u]=s.slice(0);const a=[];for(let u=0;u<=e;++u)a[u]=s.slice(0);a[0][0]=1;const l=s.slice(0),c=s.slice(0);for(let u=1;u<=e;++u){l[u]=t-i[r+1-u],c[u]=i[r+u]-t;let f=0;for(let d=0;d<u;++d){const g=c[d+1],v=l[u-d];a[u][d]=g+v;const p=a[d][u-1]/a[u][d];a[d][u]=f+g*p,f=v*p}a[u][u]=f}for(let u=0;u<=e;++u)o[0][u]=a[u][e];for(let u=0;u<=e;++u){let f=0,d=1;const g=[];for(let v=0;v<=e;++v)g[v]=s.slice(0);g[0][0]=1;for(let v=1;v<=n;++v){let p=0;const m=u-v,_=e-v;u>=v&&(g[d][0]=g[f][0]/a[_+1][m],p=g[d][0]*a[m][_]);const x=m>=-1?1:-m,M=u-1<=_?v-1:e-u;for(let A=x;A<=M;++A)g[d][A]=(g[f][A]-g[f][A-1])/a[_+1][m+A],p+=g[d][A]*a[m+A][_];u<=_&&(g[d][v]=-g[f][v-1]/a[_+1][u],p+=g[d][v]*a[u][_]),o[v][u]=p;const D=f;f=d,d=D}}let h=e;for(let u=1;u<=n;++u){for(let f=0;f<=e;++f)o[u][f]*=h;h*=e-u}return o}function F_(r,t,e,n,i){const s=i<r?i:r,o=[],a=uf(r,n,t),l=N_(a,n,r,s,t),c=[];for(let h=0;h<e.length;++h){const u=e[h].clone(),f=u.w;u.x*=f,u.y*=f,u.z*=f,c[h]=u}for(let h=0;h<=s;++h){const u=c[a-r].clone().multiplyScalar(l[h][0]);for(let f=1;f<=r;++f)u.add(c[a-r+f].clone().multiplyScalar(l[h][f]));o[h]=u}for(let h=s+1;h<=i+1;++h)o[h]=new jt(0,0,0);return o}function O_(r,t){let e=1;for(let i=2;i<=r;++i)e*=i;let n=1;for(let i=2;i<=t;++i)n*=i;for(let i=2;i<=r-t;++i)n*=i;return e/n}function B_(r){const t=r.length,e=[],n=[];for(let s=0;s<t;++s){const o=r[s];e[s]=new E(o.x,o.y,o.z),n[s]=o.w}const i=[];for(let s=0;s<t;++s){const o=e[s].clone();for(let a=1;a<=s;++a)o.sub(i[s-a].clone().multiplyScalar(O_(s,a)*n[a]));i[s]=o.divideScalar(n[0])}return i}function k_(r,t,e,n,i){const s=F_(r,t,e,n,i);return B_(s)}class z_ extends An{constructor(t,e,n,i,s){super(),this.degree=t,this.knots=e,this.controlPoints=[],this.startKnot=i||0,this.endKnot=s||this.knots.length-1;for(let o=0;o<n.length;++o){const a=n[o];this.controlPoints[o]=new jt(a.x,a.y,a.z,a.w)}}getPoint(t,e=new E){const n=e,i=this.knots[this.startKnot]+t*(this.knots[this.endKnot]-this.knots[this.startKnot]),s=U_(this.degree,this.knots,this.controlPoints,i);return s.w!==1&&s.divideScalar(s.w),n.set(s.x,s.y,s.z)}getTangent(t,e=new E){const n=e,i=this.knots[0]+t*(this.knots[this.knots.length-1]-this.knots[0]),s=k_(this.degree,this.knots,this.controlPoints,i,1);return n.copy(s[1]).normalize(),n}}let Jt,Te,nn;class H_ extends Gi{constructor(t){super(t)}load(t,e,n,i){const s=this,o=s.path===""?Qx.extractUrlBase(t):s.path,a=new Xx(this.manager);a.setPath(s.path),a.setResponseType("arraybuffer"),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(t,function(l){try{e(s.parse(l,o))}catch(c){i?i(c):console.error(c),s.manager.itemError(t)}},n,i)}parse(t,e){if(q_(t))Jt=new Y_().parse(t);else{const i=mf(t);if(!j_(i))throw new Error("THREE.FBXLoader: Unknown format.");if(Hh(i)<7e3)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+Hh(i));Jt=new X_().parse(i)}const n=new Qu(this.manager).setPath(this.resourcePath||e).setCrossOrigin(this.crossOrigin);return new V_(n,this.manager).parse(Jt)}}class V_{constructor(t,e){this.textureLoader=t,this.manager=e}parse(){Te=this.parseConnections();const t=this.parseImages(),e=this.parseTextures(t),n=this.parseMaterials(e),i=this.parseDeformers(),s=new G_().parse(i);return this.parseScene(i,s,n),nn}parseConnections(){const t=new Map;return"Connections"in Jt&&Jt.Connections.connections.forEach(function(n){const i=n[0],s=n[1],o=n[2];t.has(i)||t.set(i,{parents:[],children:[]});const a={ID:s,relationship:o};t.get(i).parents.push(a),t.has(s)||t.set(s,{parents:[],children:[]});const l={ID:i,relationship:o};t.get(s).children.push(l)}),t}parseImages(){const t={},e={};if("Video"in Jt.Objects){const n=Jt.Objects.Video;for(const i in n){const s=n[i],o=parseInt(i);if(t[o]=s.RelativeFilename||s.Filename,"Content"in s){const a=s.Content instanceof ArrayBuffer&&s.Content.byteLength>0,l=typeof s.Content=="string"&&s.Content!=="";if(a||l){const c=this.parseImage(n[i]);e[s.RelativeFilename||s.Filename]=c}}}}for(const n in t){const i=t[n];e[i]!==void 0?t[n]=e[i]:t[n]=t[n].split("\\").pop()}return t}parseImage(t){const e=t.Content,n=t.RelativeFilename||t.Filename,i=n.slice(n.lastIndexOf(".")+1).toLowerCase();let s;switch(i){case"bmp":s="image/bmp";break;case"jpg":case"jpeg":s="image/jpeg";break;case"png":s="image/png";break;case"tif":s="image/tiff";break;case"tga":this.manager.getHandler(".tga")===null&&console.warn("FBXLoader: TGA loader not found, skipping ",n),s="image/tga";break;default:console.warn('FBXLoader: Image type "'+i+'" is not supported.');return}if(typeof e=="string")return"data:"+s+";base64,"+e;{const o=new Uint8Array(e);return window.URL.createObjectURL(new Blob([o],{type:s}))}}parseTextures(t){const e=new Map;if("Texture"in Jt.Objects){const n=Jt.Objects.Texture;for(const i in n){const s=this.parseTexture(n[i],t);e.set(parseInt(i),s)}}return e}parseTexture(t,e){const n=this.loadTexture(t,e);n.ID=t.id,n.name=t.attrName;const i=t.WrapModeU,s=t.WrapModeV,o=i!==void 0?i.value:0,a=s!==void 0?s.value:0;if(n.wrapS=o===0?on:Qn,n.wrapT=a===0?on:Qn,"Scaling"in t){const l=t.Scaling.value;n.repeat.x=l[0],n.repeat.y=l[1]}if("Translation"in t){const l=t.Translation.value;n.offset.x=l[0],n.offset.y=l[1]}return n}loadTexture(t,e){const n=new Set(["tga","tif","tiff","exr","dds","hdr","ktx2"]),i=t.FileName.split(".").pop().toLowerCase(),s=n.has(i)?this.manager.getHandler(`.${i}`):this.textureLoader;if(!s)return console.warn(`FBXLoader: ${i.toUpperCase()} loader not found, creating placeholder texture for`,t.RelativeFilename),new Ge;const o=s.path;o||s.setPath(this.textureLoader.path);const a=Te.get(t.id).children;let l;a!==void 0&&a.length>0&&e[a[0].ID]!==void 0&&(l=e[a[0].ID],(l.indexOf("blob:")===0||l.indexOf("data:")===0)&&s.setPath(void 0));const c=s.load(l);return s.setPath(o),c}parseMaterials(t){const e=new Map;if("Material"in Jt.Objects){const n=Jt.Objects.Material;for(const i in n){const s=this.parseMaterial(n[i],t);s!==null&&e.set(parseInt(i),s)}}return e}parseMaterial(t,e){const n=t.id,i=t.attrName;let s=t.ShadingModel;if(typeof s=="object"&&(s=s.value),!Te.has(n))return null;const o=this.parseParameters(t,e,n);let a;switch(s.toLowerCase()){case"phong":a=new Ea;break;case"lambert":a=new bo;break;default:console.warn('THREE.FBXLoader: unknown material type "%s". Defaulting to MeshPhongMaterial.',s),a=new Ea;break}return a.setValues(o),a.name=i,a}parseParameters(t,e,n){const i={};t.BumpFactor&&(i.bumpScale=t.BumpFactor.value),t.Diffuse?i.color=new Mt().fromArray(t.Diffuse.value).convertSRGBToLinear():t.DiffuseColor&&(t.DiffuseColor.type==="Color"||t.DiffuseColor.type==="ColorRGB")&&(i.color=new Mt().fromArray(t.DiffuseColor.value).convertSRGBToLinear()),t.DisplacementFactor&&(i.displacementScale=t.DisplacementFactor.value),t.Emissive?i.emissive=new Mt().fromArray(t.Emissive.value).convertSRGBToLinear():t.EmissiveColor&&(t.EmissiveColor.type==="Color"||t.EmissiveColor.type==="ColorRGB")&&(i.emissive=new Mt().fromArray(t.EmissiveColor.value).convertSRGBToLinear()),t.EmissiveFactor&&(i.emissiveIntensity=parseFloat(t.EmissiveFactor.value)),t.Opacity&&(i.opacity=parseFloat(t.Opacity.value)),i.opacity<1&&(i.transparent=!0),t.ReflectionFactor&&(i.reflectivity=t.ReflectionFactor.value),t.Shininess&&(i.shininess=t.Shininess.value),t.Specular?i.specular=new Mt().fromArray(t.Specular.value).convertSRGBToLinear():t.SpecularColor&&t.SpecularColor.type==="Color"&&(i.specular=new Mt().fromArray(t.SpecularColor.value).convertSRGBToLinear());const s=this;return Te.get(n).children.forEach(function(o){const a=o.relationship;switch(a){case"Bump":i.bumpMap=s.getTexture(e,o.ID);break;case"Maya|TEX_ao_map":i.aoMap=s.getTexture(e,o.ID);break;case"DiffuseColor":case"Maya|TEX_color_map":i.map=s.getTexture(e,o.ID),i.map!==void 0&&(i.map.colorSpace=ge);break;case"DisplacementColor":i.displacementMap=s.getTexture(e,o.ID);break;case"EmissiveColor":i.emissiveMap=s.getTexture(e,o.ID),i.emissiveMap!==void 0&&(i.emissiveMap.colorSpace=ge);break;case"NormalMap":case"Maya|TEX_normal_map":i.normalMap=s.getTexture(e,o.ID);break;case"ReflectionColor":i.envMap=s.getTexture(e,o.ID),i.envMap!==void 0&&(i.envMap.mapping=ho,i.envMap.colorSpace=ge);break;case"SpecularColor":i.specularMap=s.getTexture(e,o.ID),i.specularMap!==void 0&&(i.specularMap.colorSpace=ge);break;case"TransparentColor":case"TransparencyFactor":i.alphaMap=s.getTexture(e,o.ID),i.transparent=!0;break;case"AmbientColor":case"ShininessExponent":case"SpecularFactor":case"VectorDisplacementColor":default:console.warn("THREE.FBXLoader: %s map is not supported in three.js, skipping texture.",a);break}}),i}getTexture(t,e){return"LayeredTexture"in Jt.Objects&&e in Jt.Objects.LayeredTexture&&(console.warn("THREE.FBXLoader: layered textures are not supported in three.js. Discarding all but first layer."),e=Te.get(e).children[0].ID),t.get(e)}parseDeformers(){const t={},e={};if("Deformer"in Jt.Objects){const n=Jt.Objects.Deformer;for(const i in n){const s=n[i],o=Te.get(parseInt(i));if(s.attrType==="Skin"){const a=this.parseSkeleton(o,n);a.ID=i,o.parents.length>1&&console.warn("THREE.FBXLoader: skeleton attached to more than one geometry is not supported."),a.geometryID=o.parents[0].ID,t[i]=a}else if(s.attrType==="BlendShape"){const a={id:i};a.rawTargets=this.parseMorphTargets(o,n),a.id=i,o.parents.length>1&&console.warn("THREE.FBXLoader: morph target attached to more than one geometry is not supported."),e[i]=a}}}return{skeletons:t,morphTargets:e}}parseSkeleton(t,e){const n=[];return t.children.forEach(function(i){const s=e[i.ID];if(s.attrType!=="Cluster")return;const o={ID:i.ID,indices:[],weights:[],transformLink:new Rt().fromArray(s.TransformLink.a)};"Indexes"in s&&(o.indices=s.Indexes.a,o.weights=s.Weights.a),n.push(o)}),{rawBones:n,bones:[]}}parseMorphTargets(t,e){const n=[];for(let i=0;i<t.children.length;i++){const s=t.children[i],o=e[s.ID],a={name:o.attrName,initialWeight:o.DeformPercent,id:o.id,fullWeights:o.FullWeights.a};if(o.attrType!=="BlendShapeChannel")return;a.geoID=Te.get(parseInt(s.ID)).children.filter(function(l){return l.relationship===void 0})[0].ID,n.push(a)}return n}parseScene(t,e,n){nn=new Ue;const i=this.parseModels(t.skeletons,e,n),s=Jt.Objects.Model,o=this;i.forEach(function(l){const c=s[l.ID];o.setLookAtProperties(l,c),Te.get(l.ID).parents.forEach(function(u){const f=i.get(u.ID);f!==void 0&&f.add(l)}),l.parent===null&&nn.add(l)}),this.bindSkeleton(t.skeletons,e,i),this.addGlobalSceneSettings(),nn.traverse(function(l){if(l.userData.transformData){l.parent&&(l.userData.transformData.parentMatrix=l.parent.matrix,l.userData.transformData.parentMatrixWorld=l.parent.matrixWorld);const c=df(l.userData.transformData);l.applyMatrix4(c),l.updateWorldMatrix()}});const a=new W_().parse();nn.children.length===1&&nn.children[0].isGroup&&(nn.children[0].animations=a,nn=nn.children[0]),nn.animations=a}parseModels(t,e,n){const i=new Map,s=Jt.Objects.Model;for(const o in s){const a=parseInt(o),l=s[o],c=Te.get(a);let h=this.buildSkeleton(c,t,a,l.attrName);if(!h){switch(l.attrType){case"Camera":h=this.createCamera(c);break;case"Light":h=this.createLight(c);break;case"Mesh":h=this.createMesh(c,e,n);break;case"NurbsCurve":h=this.createCurve(c,e);break;case"LimbNode":case"Root":h=new _l;break;case"Null":default:h=new Ue;break}h.name=l.attrName?ie.sanitizeNodeName(l.attrName):"",h.userData.originalName=l.attrName,h.ID=a}this.getTransformData(h,l),i.set(a,h)}return i}buildSkeleton(t,e,n,i){let s=null;return t.parents.forEach(function(o){for(const a in e){const l=e[a];l.rawBones.forEach(function(c,h){if(c.ID===o.ID){const u=s;s=new _l,s.matrixWorld.copy(c.transformLink),s.name=i?ie.sanitizeNodeName(i):"",s.userData.originalName=i,s.ID=n,l.bones[h]=s,u!==null&&s.add(u)}})}}),s}createCamera(t){let e,n;if(t.children.forEach(function(i){const s=Jt.Objects.NodeAttribute[i.ID];s!==void 0&&(n=s)}),n===void 0)e=new de;else{let i=0;n.CameraProjectionType!==void 0&&n.CameraProjectionType.value===1&&(i=1);let s=1;n.NearPlane!==void 0&&(s=n.NearPlane.value/1e3);let o=1e3;n.FarPlane!==void 0&&(o=n.FarPlane.value/1e3);let a=window.innerWidth,l=window.innerHeight;n.AspectWidth!==void 0&&n.AspectHeight!==void 0&&(a=n.AspectWidth.value,l=n.AspectHeight.value);const c=a/l;let h=45;n.FieldOfView!==void 0&&(h=n.FieldOfView.value);const u=n.FocalLength?n.FocalLength.value:null;switch(i){case 0:e=new $e(h,c,s,o),u!==null&&e.setFocalLength(u);break;case 1:e=new Xl(-a/2,a/2,l/2,-l/2,s,o);break;default:console.warn("THREE.FBXLoader: Unknown camera type "+i+"."),e=new de;break}}return e}createLight(t){let e,n;if(t.children.forEach(function(i){const s=Jt.Objects.NodeAttribute[i.ID];s!==void 0&&(n=s)}),n===void 0)e=new de;else{let i;n.LightType===void 0?i=0:i=n.LightType.value;let s=16777215;n.Color!==void 0&&(s=new Mt().fromArray(n.Color.value).convertSRGBToLinear());let o=n.Intensity===void 0?1:n.Intensity.value/100;n.CastLightOnObject!==void 0&&n.CastLightOnObject.value===0&&(o=0);let a=0;n.FarAttenuationEnd!==void 0&&(n.EnableFarAttenuation!==void 0&&n.EnableFarAttenuation.value===0?a=0:a=n.FarAttenuationEnd.value);const l=1;switch(i){case 0:e=new pr(s,o,a,l);break;case 1:e=new tf(s,o);break;case 2:let c=Math.PI/3;n.InnerAngle!==void 0&&(c=Le.degToRad(n.InnerAngle.value));let h=0;n.OuterAngle!==void 0&&(h=Le.degToRad(n.OuterAngle.value),h=Math.max(h,1)),e=new Zx(s,o,a,c,h,l);break;default:console.warn("THREE.FBXLoader: Unknown light type "+n.LightType.value+", defaulting to a PointLight."),e=new pr(s,o);break}n.CastShadows!==void 0&&n.CastShadows.value===1&&(e.castShadow=!0)}return e}createMesh(t,e,n){let i,s=null,o=null;const a=[];return t.children.forEach(function(l){e.has(l.ID)&&(s=e.get(l.ID)),n.has(l.ID)&&a.push(n.get(l.ID))}),a.length>1?o=a:a.length>0?o=a[0]:(o=new Ea({name:Gi.DEFAULT_MATERIAL_NAME,color:13421772}),a.push(o)),"color"in s.attributes&&a.forEach(function(l){l.vertexColors=!0}),s.FBX_Deformer?(i=new ex(s,o),i.normalizeSkinWeights()):i=new Ut(s,o),i}createCurve(t,e){const n=t.children.reduce(function(s,o){return e.has(o.ID)&&(s=e.get(o.ID)),s},null),i=new $l({name:Gi.DEFAULT_MATERIAL_NAME,color:3342591,linewidth:1});return new zu(n,i)}getTransformData(t,e){const n={};"InheritType"in e&&(n.inheritType=parseInt(e.InheritType.value)),"RotationOrder"in e?n.eulerOrder=pf(e.RotationOrder.value):n.eulerOrder="ZYX","Lcl_Translation"in e&&(n.translation=e.Lcl_Translation.value),"PreRotation"in e&&(n.preRotation=e.PreRotation.value),"Lcl_Rotation"in e&&(n.rotation=e.Lcl_Rotation.value),"PostRotation"in e&&(n.postRotation=e.PostRotation.value),"Lcl_Scaling"in e&&(n.scale=e.Lcl_Scaling.value),"ScalingOffset"in e&&(n.scalingOffset=e.ScalingOffset.value),"ScalingPivot"in e&&(n.scalingPivot=e.ScalingPivot.value),"RotationOffset"in e&&(n.rotationOffset=e.RotationOffset.value),"RotationPivot"in e&&(n.rotationPivot=e.RotationPivot.value),t.userData.transformData=n}setLookAtProperties(t,e){"LookAtProperty"in e&&Te.get(t.ID).children.forEach(function(i){if(i.relationship==="LookAtProperty"){const s=Jt.Objects.Model[i.ID];if("Lcl_Translation"in s){const o=s.Lcl_Translation.value;t.target!==void 0?(t.target.position.fromArray(o),nn.add(t.target)):t.lookAt(new E().fromArray(o))}}})}bindSkeleton(t,e,n){const i=this.parsePoseNodes();for(const s in t){const o=t[s];Te.get(parseInt(o.ID)).parents.forEach(function(l){if(e.has(l.ID)){const c=l.ID;Te.get(c).parents.forEach(function(u){n.has(u.ID)&&n.get(u.ID).bind(new Zl(o.bones),i[u.ID])})}})}}parsePoseNodes(){const t={};if("Pose"in Jt.Objects){const e=Jt.Objects.Pose;for(const n in e)if(e[n].attrType==="BindPose"&&e[n].NbPoseNodes>0){const i=e[n].PoseNode;Array.isArray(i)?i.forEach(function(s){t[s.Node]=new Rt().fromArray(s.Matrix.a)}):t[i.Node]=new Rt().fromArray(i.Matrix.a)}}return t}addGlobalSceneSettings(){if("GlobalSettings"in Jt){if("AmbientColor"in Jt.GlobalSettings){const t=Jt.GlobalSettings.AmbientColor.value,e=t[0],n=t[1],i=t[2];if(e!==0||n!==0||i!==0){const s=new Mt(e,n,i).convertSRGBToLinear();nn.add(new Jx(s,1))}}"UnitScaleFactor"in Jt.GlobalSettings&&(nn.userData.unitScaleFactor=Jt.GlobalSettings.UnitScaleFactor.value)}}}class G_{constructor(){this.negativeMaterialIndices=!1}parse(t){const e=new Map;if("Geometry"in Jt.Objects){const n=Jt.Objects.Geometry;for(const i in n){const s=Te.get(parseInt(i)),o=this.parseGeometry(s,n[i],t);e.set(parseInt(i),o)}}return this.negativeMaterialIndices===!0&&console.warn("THREE.FBXLoader: The FBX file contains invalid (negative) material indices. The asset might not render as expected."),e}parseGeometry(t,e,n){switch(e.attrType){case"Mesh":return this.parseMeshGeometry(t,e,n);case"NurbsCurve":return this.parseNurbsGeometry(e)}}parseMeshGeometry(t,e,n){const i=n.skeletons,s=[],o=t.parents.map(function(u){return Jt.Objects.Model[u.ID]});if(o.length===0)return;const a=t.children.reduce(function(u,f){return i[f.ID]!==void 0&&(u=i[f.ID]),u},null);t.children.forEach(function(u){n.morphTargets[u.ID]!==void 0&&s.push(n.morphTargets[u.ID])});const l=o[0],c={};"RotationOrder"in l&&(c.eulerOrder=pf(l.RotationOrder.value)),"InheritType"in l&&(c.inheritType=parseInt(l.InheritType.value)),"GeometricTranslation"in l&&(c.translation=l.GeometricTranslation.value),"GeometricRotation"in l&&(c.rotation=l.GeometricRotation.value),"GeometricScaling"in l&&(c.scale=l.GeometricScaling.value);const h=df(c);return this.genGeometry(e,a,s,h)}genGeometry(t,e,n,i){const s=new pe;t.attrName&&(s.name=t.attrName);const o=this.parseGeoNode(t,e),a=this.genBuffers(o),l=new Ft(a.vertex,3);if(l.applyMatrix4(i),s.setAttribute("position",l),a.colors.length>0&&s.setAttribute("color",new Ft(a.colors,3)),e&&(s.setAttribute("skinIndex",new Gl(a.weightsIndices,4)),s.setAttribute("skinWeight",new Ft(a.vertexWeights,4)),s.FBX_Deformer=e),a.normal.length>0){const c=new qt().getNormalMatrix(i),h=new Ft(a.normal,3);h.applyNormalMatrix(c),s.setAttribute("normal",h)}if(a.uvs.forEach(function(c,h){const u=h===0?"uv":`uv${h}`;s.setAttribute(u,new Ft(a.uvs[h],2))}),o.material&&o.material.mappingType!=="AllSame"){let c=a.materialIndex[0],h=0;if(a.materialIndex.forEach(function(u,f){u!==c&&(s.addGroup(h,f-h,c),c=u,h=f)}),s.groups.length>0){const u=s.groups[s.groups.length-1],f=u.start+u.count;f!==a.materialIndex.length&&s.addGroup(f,a.materialIndex.length-f,c)}s.groups.length===0&&s.addGroup(0,a.materialIndex.length,a.materialIndex[0])}return this.addMorphTargets(s,t,n,i),s}parseGeoNode(t,e){const n={};if(n.vertexPositions=t.Vertices!==void 0?t.Vertices.a:[],n.vertexIndices=t.PolygonVertexIndex!==void 0?t.PolygonVertexIndex.a:[],t.LayerElementColor&&(n.color=this.parseVertexColors(t.LayerElementColor[0])),t.LayerElementMaterial&&(n.material=this.parseMaterialIndices(t.LayerElementMaterial[0])),t.LayerElementNormal&&(n.normal=this.parseNormals(t.LayerElementNormal[0])),t.LayerElementUV){n.uv=[];let i=0;for(;t.LayerElementUV[i];)t.LayerElementUV[i].UV&&n.uv.push(this.parseUVs(t.LayerElementUV[i])),i++}return n.weightTable={},e!==null&&(n.skeleton=e,e.rawBones.forEach(function(i,s){i.indices.forEach(function(o,a){n.weightTable[o]===void 0&&(n.weightTable[o]=[]),n.weightTable[o].push({id:s,weight:i.weights[a]})})})),n}genBuffers(t){const e={vertex:[],normal:[],colors:[],uvs:[],materialIndex:[],vertexWeights:[],weightsIndices:[]};let n=0,i=0,s=!1,o=[],a=[],l=[],c=[],h=[],u=[];const f=this;return t.vertexIndices.forEach(function(d,g){let v,p=!1;d<0&&(d=d^-1,p=!0);let m=[],_=[];if(o.push(d*3,d*3+1,d*3+2),t.color){const x=Jr(g,n,d,t.color);l.push(x[0],x[1],x[2])}if(t.skeleton){if(t.weightTable[d]!==void 0&&t.weightTable[d].forEach(function(x){_.push(x.weight),m.push(x.id)}),_.length>4){s||(console.warn("THREE.FBXLoader: Vertex has more than 4 skinning weights assigned to vertex. Deleting additional weights."),s=!0);const x=[0,0,0,0],M=[0,0,0,0];_.forEach(function(D,A){let C=D,N=m[A];M.forEach(function(S,y,P){if(C>S){P[y]=C,C=S;const V=x[y];x[y]=N,N=V}})}),m=x,_=M}for(;_.length<4;)_.push(0),m.push(0);for(let x=0;x<4;++x)h.push(_[x]),u.push(m[x])}if(t.normal){const x=Jr(g,n,d,t.normal);a.push(x[0],x[1],x[2])}t.material&&t.material.mappingType!=="AllSame"&&(v=Jr(g,n,d,t.material)[0],v<0&&(f.negativeMaterialIndices=!0,v=0)),t.uv&&t.uv.forEach(function(x,M){const D=Jr(g,n,d,x);c[M]===void 0&&(c[M]=[]),c[M].push(D[0]),c[M].push(D[1])}),i++,p&&(f.genFace(e,t,o,v,a,l,c,h,u,i),n++,i=0,o=[],a=[],l=[],c=[],h=[],u=[])}),e}getNormalNewell(t){const e=new E(0,0,0);for(let n=0;n<t.length;n++){const i=t[n],s=t[(n+1)%t.length];e.x+=(i.y-s.y)*(i.z+s.z),e.y+=(i.z-s.z)*(i.x+s.x),e.z+=(i.x-s.x)*(i.y+s.y)}return e.normalize(),e}getNormalTangentAndBitangent(t){const e=this.getNormalNewell(t),i=(Math.abs(e.z)>.5?new E(0,1,0):new E(0,0,1)).cross(e).normalize(),s=e.clone().cross(i).normalize();return{normal:e,tangent:i,bitangent:s}}flattenVertex(t,e,n){return new ut(t.dot(e),t.dot(n))}genFace(t,e,n,i,s,o,a,l,c,h){let u;if(h>3){const f=[],d=e.baseVertexPositions||e.vertexPositions;for(let m=0;m<n.length;m+=3)f.push(new E(d[n[m]],d[n[m+1]],d[n[m+2]]));const{tangent:g,bitangent:v}=this.getNormalTangentAndBitangent(f),p=[];for(const m of f)p.push(this.flattenVertex(m,g,v));u=ii.triangulateShape(p,[])}else u=[[0,1,2]];for(const[f,d,g]of u)t.vertex.push(e.vertexPositions[n[f*3]]),t.vertex.push(e.vertexPositions[n[f*3+1]]),t.vertex.push(e.vertexPositions[n[f*3+2]]),t.vertex.push(e.vertexPositions[n[d*3]]),t.vertex.push(e.vertexPositions[n[d*3+1]]),t.vertex.push(e.vertexPositions[n[d*3+2]]),t.vertex.push(e.vertexPositions[n[g*3]]),t.vertex.push(e.vertexPositions[n[g*3+1]]),t.vertex.push(e.vertexPositions[n[g*3+2]]),e.skeleton&&(t.vertexWeights.push(l[f*4]),t.vertexWeights.push(l[f*4+1]),t.vertexWeights.push(l[f*4+2]),t.vertexWeights.push(l[f*4+3]),t.vertexWeights.push(l[d*4]),t.vertexWeights.push(l[d*4+1]),t.vertexWeights.push(l[d*4+2]),t.vertexWeights.push(l[d*4+3]),t.vertexWeights.push(l[g*4]),t.vertexWeights.push(l[g*4+1]),t.vertexWeights.push(l[g*4+2]),t.vertexWeights.push(l[g*4+3]),t.weightsIndices.push(c[f*4]),t.weightsIndices.push(c[f*4+1]),t.weightsIndices.push(c[f*4+2]),t.weightsIndices.push(c[f*4+3]),t.weightsIndices.push(c[d*4]),t.weightsIndices.push(c[d*4+1]),t.weightsIndices.push(c[d*4+2]),t.weightsIndices.push(c[d*4+3]),t.weightsIndices.push(c[g*4]),t.weightsIndices.push(c[g*4+1]),t.weightsIndices.push(c[g*4+2]),t.weightsIndices.push(c[g*4+3])),e.color&&(t.colors.push(o[f*3]),t.colors.push(o[f*3+1]),t.colors.push(o[f*3+2]),t.colors.push(o[d*3]),t.colors.push(o[d*3+1]),t.colors.push(o[d*3+2]),t.colors.push(o[g*3]),t.colors.push(o[g*3+1]),t.colors.push(o[g*3+2])),e.material&&e.material.mappingType!=="AllSame"&&(t.materialIndex.push(i),t.materialIndex.push(i),t.materialIndex.push(i)),e.normal&&(t.normal.push(s[f*3]),t.normal.push(s[f*3+1]),t.normal.push(s[f*3+2]),t.normal.push(s[d*3]),t.normal.push(s[d*3+1]),t.normal.push(s[d*3+2]),t.normal.push(s[g*3]),t.normal.push(s[g*3+1]),t.normal.push(s[g*3+2])),e.uv&&e.uv.forEach(function(v,p){t.uvs[p]===void 0&&(t.uvs[p]=[]),t.uvs[p].push(a[p][f*2]),t.uvs[p].push(a[p][f*2+1]),t.uvs[p].push(a[p][d*2]),t.uvs[p].push(a[p][d*2+1]),t.uvs[p].push(a[p][g*2]),t.uvs[p].push(a[p][g*2+1])})}addMorphTargets(t,e,n,i){if(n.length===0)return;t.morphTargetsRelative=!0,t.morphAttributes.position=[];const s=this;n.forEach(function(o){o.rawTargets.forEach(function(a){const l=Jt.Objects.Geometry[a.geoID];l!==void 0&&s.genMorphGeometry(t,e,l,i,a.name)})})}genMorphGeometry(t,e,n,i,s){const o=e.Vertices!==void 0?e.Vertices.a:[],a=e.PolygonVertexIndex!==void 0?e.PolygonVertexIndex.a:[],l=n.Vertices!==void 0?n.Vertices.a:[],c=n.Indexes!==void 0?n.Indexes.a:[],h=t.attributes.position.count*3,u=new Float32Array(h);for(let v=0;v<c.length;v++){const p=c[v]*3;u[p]=l[v*3],u[p+1]=l[v*3+1],u[p+2]=l[v*3+2]}const f={vertexIndices:a,vertexPositions:u,baseVertexPositions:o},d=this.genBuffers(f),g=new Ft(d.vertex,3);g.name=s||n.attrName,g.applyMatrix4(i),t.morphAttributes.position.push(g)}parseNormals(t){const e=t.MappingInformationType,n=t.ReferenceInformationType,i=t.Normals.a;let s=[];return n==="IndexToDirect"&&("NormalIndex"in t?s=t.NormalIndex.a:"NormalsIndex"in t&&(s=t.NormalsIndex.a)),{dataSize:3,buffer:i,indices:s,mappingType:e,referenceType:n}}parseUVs(t){const e=t.MappingInformationType,n=t.ReferenceInformationType,i=t.UV.a;let s=[];return n==="IndexToDirect"&&(s=t.UVIndex.a),{dataSize:2,buffer:i,indices:s,mappingType:e,referenceType:n}}parseVertexColors(t){const e=t.MappingInformationType,n=t.ReferenceInformationType,i=t.Colors.a;let s=[];n==="IndexToDirect"&&(s=t.ColorIndex.a);for(let o=0,a=new Mt;o<i.length;o+=4)a.fromArray(i,o).convertSRGBToLinear().toArray(i,o);return{dataSize:4,buffer:i,indices:s,mappingType:e,referenceType:n}}parseMaterialIndices(t){const e=t.MappingInformationType,n=t.ReferenceInformationType;if(e==="NoMappingInformation")return{dataSize:1,buffer:[0],indices:[0],mappingType:"AllSame",referenceType:n};const i=t.Materials.a,s=[];for(let o=0;o<i.length;++o)s.push(o);return{dataSize:1,buffer:i,indices:s,mappingType:e,referenceType:n}}parseNurbsGeometry(t){const e=parseInt(t.Order);if(isNaN(e))return console.error("THREE.FBXLoader: Invalid Order %s given for geometry ID: %s",t.Order,t.id),new pe;const n=e-1,i=t.KnotVector.a,s=[],o=t.Points.a;for(let u=0,f=o.length;u<f;u+=4)s.push(new jt().fromArray(o,u));let a,l;if(t.Form==="Closed")s.push(s[0]);else if(t.Form==="Periodic"){a=n,l=i.length-1-a;for(let u=0;u<n;++u)s.push(s[u])}const h=new z_(n,i,s,a,l).getPoints(s.length*12);return new pe().setFromPoints(h)}}class W_{parse(){const t=[],e=this.parseClips();if(e!==void 0)for(const n in e){const i=e[n],s=this.addClip(i);t.push(s)}return t}parseClips(){if(Jt.Objects.AnimationCurve===void 0)return;const t=this.parseAnimationCurveNodes();this.parseAnimationCurves(t);const e=this.parseAnimationLayers(t);return this.parseAnimStacks(e)}parseAnimationCurveNodes(){const t=Jt.Objects.AnimationCurveNode,e=new Map;for(const n in t){const i=t[n];if(i.attrName.match(/S|R|T|DeformPercent/)!==null){const s={id:i.id,attr:i.attrName,curves:{}};e.set(s.id,s)}}return e}parseAnimationCurves(t){const e=Jt.Objects.AnimationCurve;for(const n in e){const i={id:e[n].id,times:e[n].KeyTime.a.map(Z_),values:e[n].KeyValueFloat.a},s=Te.get(i.id);if(s!==void 0){const o=s.parents[0].ID,a=s.parents[0].relationship;a.match(/X/)?t.get(o).curves.x=i:a.match(/Y/)?t.get(o).curves.y=i:a.match(/Z/)?t.get(o).curves.z=i:a.match(/DeformPercent/)&&t.has(o)&&(t.get(o).curves.morph=i)}}}parseAnimationLayers(t){const e=Jt.Objects.AnimationLayer,n=new Map;for(const i in e){const s=[],o=Te.get(parseInt(i));o!==void 0&&(o.children.forEach(function(l,c){if(t.has(l.ID)){const h=t.get(l.ID);if(h.curves.x!==void 0||h.curves.y!==void 0||h.curves.z!==void 0){if(s[c]===void 0){const u=Te.get(l.ID).parents.filter(function(f){return f.relationship!==void 0})[0].ID;if(u!==void 0){const f=Jt.Objects.Model[u.toString()];if(f===void 0){console.warn("THREE.FBXLoader: Encountered a unused curve.",l);return}const d={modelName:f.attrName?ie.sanitizeNodeName(f.attrName):"",ID:f.id,initialPosition:[0,0,0],initialRotation:[0,0,0],initialScale:[1,1,1]};nn.traverse(function(g){g.ID===f.id&&(d.transform=g.matrix,g.userData.transformData&&(d.eulerOrder=g.userData.transformData.eulerOrder))}),d.transform||(d.transform=new Rt),"PreRotation"in f&&(d.preRotation=f.PreRotation.value),"PostRotation"in f&&(d.postRotation=f.PostRotation.value),s[c]=d}}s[c]&&(s[c][h.attr]=h)}else if(h.curves.morph!==void 0){if(s[c]===void 0){const u=Te.get(l.ID).parents.filter(function(m){return m.relationship!==void 0})[0].ID,f=Te.get(u).parents[0].ID,d=Te.get(f).parents[0].ID,g=Te.get(d).parents[0].ID,v=Jt.Objects.Model[g],p={modelName:v.attrName?ie.sanitizeNodeName(v.attrName):"",morphName:Jt.Objects.Deformer[u].attrName};s[c]=p}s[c][h.attr]=h}}}),n.set(parseInt(i),s))}return n}parseAnimStacks(t){const e=Jt.Objects.AnimationStack,n={};for(const i in e){const s=Te.get(parseInt(i)).children;s.length>1&&console.warn("THREE.FBXLoader: Encountered an animation stack with multiple layers, this is currently not supported. Ignoring subsequent layers.");const o=t.get(s[0].ID);n[i]={name:e[i].attrName,layer:o}}return n}addClip(t){let e=[];const n=this;return t.layer.forEach(function(i){e=e.concat(n.generateTracks(i))}),new Sl(t.name,-1,e)}generateTracks(t){const e=[];let n=new E,i=new E;if(t.transform&&t.transform.decompose(n,new be,i),n=n.toArray(),i=i.toArray(),t.T!==void 0&&Object.keys(t.T.curves).length>0){const s=this.generateVectorTrack(t.modelName,t.T.curves,n,"position");s!==void 0&&e.push(s)}if(t.R!==void 0&&Object.keys(t.R.curves).length>0){const s=this.generateRotationTrack(t.modelName,t.R.curves,t.preRotation,t.postRotation,t.eulerOrder);s!==void 0&&e.push(s)}if(t.S!==void 0&&Object.keys(t.S.curves).length>0){const s=this.generateVectorTrack(t.modelName,t.S.curves,i,"scale");s!==void 0&&e.push(s)}if(t.DeformPercent!==void 0){const s=this.generateMorphTrack(t);s!==void 0&&e.push(s)}return e}generateVectorTrack(t,e,n,i){const s=this.getTimesForAllAxes(e),o=this.getKeyframeTrackValues(s,e,n);return new dr(t+"."+i,s,o)}generateRotationTrack(t,e,n,i,s){let o,a;if(e.x!==void 0&&e.y!==void 0&&e.z!==void 0){const u=this.interpolateRotations(e.x,e.y,e.z,s);o=u[0],a=u[1]}n!==void 0&&(n=n.map(Le.degToRad),n.push(s),n=new ye().fromArray(n),n=new be().setFromEuler(n)),i!==void 0&&(i=i.map(Le.degToRad),i.push(s),i=new ye().fromArray(i),i=new be().setFromEuler(i).invert());const l=new be,c=new ye,h=[];if(!a||!o)return new Is(t+".quaternion",[0],[0]);for(let u=0;u<a.length;u+=3)c.set(a[u],a[u+1],a[u+2],s),l.setFromEuler(c),n!==void 0&&l.premultiply(n),i!==void 0&&l.multiply(i),u>2&&new be().fromArray(h,(u-3)/3*4).dot(l)<0&&l.set(-l.x,-l.y,-l.z,-l.w),l.toArray(h,u/3*4);return new Is(t+".quaternion",o,h)}generateMorphTrack(t){const e=t.DeformPercent.curves.morph,n=e.values.map(function(s){return s/100}),i=nn.getObjectByName(t.modelName).morphTargetDictionary[t.morphName];return new fr(t.modelName+".morphTargetInfluences["+i+"]",e.times,n)}getTimesForAllAxes(t){let e=[];if(t.x!==void 0&&(e=e.concat(t.x.times)),t.y!==void 0&&(e=e.concat(t.y.times)),t.z!==void 0&&(e=e.concat(t.z.times)),e=e.sort(function(n,i){return n-i}),e.length>1){let n=1,i=e[0];for(let s=1;s<e.length;s++){const o=e[s];o!==i&&(e[n]=o,i=o,n++)}e=e.slice(0,n)}return e}getKeyframeTrackValues(t,e,n){const i=n,s=[];let o=-1,a=-1,l=-1;return t.forEach(function(c){if(e.x&&(o=e.x.times.indexOf(c)),e.y&&(a=e.y.times.indexOf(c)),e.z&&(l=e.z.times.indexOf(c)),o!==-1){const h=e.x.values[o];s.push(h),i[0]=h}else s.push(i[0]);if(a!==-1){const h=e.y.values[a];s.push(h),i[1]=h}else s.push(i[1]);if(l!==-1){const h=e.z.values[l];s.push(h),i[2]=h}else s.push(i[2])}),s}interpolateRotations(t,e,n,i){const s=[],o=[];s.push(t.times[0]),o.push(Le.degToRad(t.values[0])),o.push(Le.degToRad(e.values[0])),o.push(Le.degToRad(n.values[0]));for(let a=1;a<t.values.length;a++){const l=[t.values[a-1],e.values[a-1],n.values[a-1]];if(isNaN(l[0])||isNaN(l[1])||isNaN(l[2]))continue;const c=l.map(Le.degToRad),h=[t.values[a],e.values[a],n.values[a]];if(isNaN(h[0])||isNaN(h[1])||isNaN(h[2]))continue;const u=h.map(Le.degToRad),f=[h[0]-l[0],h[1]-l[1],h[2]-l[2]],d=[Math.abs(f[0]),Math.abs(f[1]),Math.abs(f[2])];if(d[0]>=180||d[1]>=180||d[2]>=180){const v=Math.max(...d)/180,p=new ye(...c,i),m=new ye(...u,i),_=new be().setFromEuler(p),x=new be().setFromEuler(m);_.dot(x)&&x.set(-x.x,-x.y,-x.z,-x.w);const M=t.times[a-1],D=t.times[a]-M,A=new be,C=new ye;for(let N=0;N<1;N+=1/v)A.copy(_.clone().slerp(x.clone(),N)),s.push(M+N*D),C.setFromQuaternion(A,i),o.push(C.x),o.push(C.y),o.push(C.z)}else s.push(t.times[a]),o.push(Le.degToRad(t.values[a])),o.push(Le.degToRad(e.values[a])),o.push(Le.degToRad(n.values[a]))}return[s,o]}}class X_{getPrevNode(){return this.nodeStack[this.currentIndent-2]}getCurrentNode(){return this.nodeStack[this.currentIndent-1]}getCurrentProp(){return this.currentProp}pushStack(t){this.nodeStack.push(t),this.currentIndent+=1}popStack(){this.nodeStack.pop(),this.currentIndent-=1}setCurrentProp(t,e){this.currentProp=t,this.currentPropName=e}parse(t){this.currentIndent=0,this.allNodes=new ff,this.nodeStack=[],this.currentProp=[],this.currentPropName="";const e=this,n=t.split(/[\r\n]+/);return n.forEach(function(i,s){const o=i.match(/^[\s\t]*;/),a=i.match(/^[\s\t]*$/);if(o||a)return;const l=i.match("^\\t{"+e.currentIndent+"}(\\w+):(.*){",""),c=i.match("^\\t{"+e.currentIndent+"}(\\w+):[\\s\\t\\r\\n](.*)"),h=i.match("^\\t{"+(e.currentIndent-1)+"}}");l?e.parseNodeBegin(i,l):c?e.parseNodeProperty(i,c,n[++s]):h?e.popStack():i.match(/^[^\s\t}]/)&&e.parseNodePropertyContinued(i)}),this.allNodes}parseNodeBegin(t,e){const n=e[1].trim().replace(/^"/,"").replace(/"$/,""),i=e[2].split(",").map(function(l){return l.trim().replace(/^"/,"").replace(/"$/,"")}),s={name:n},o=this.parseNodeAttr(i),a=this.getCurrentNode();this.currentIndent===0?this.allNodes.add(n,s):n in a?(n==="PoseNode"?a.PoseNode.push(s):a[n].id!==void 0&&(a[n]={},a[n][a[n].id]=a[n]),o.id!==""&&(a[n][o.id]=s)):typeof o.id=="number"?(a[n]={},a[n][o.id]=s):n!=="Properties70"&&(n==="PoseNode"?a[n]=[s]:a[n]=s),typeof o.id=="number"&&(s.id=o.id),o.name!==""&&(s.attrName=o.name),o.type!==""&&(s.attrType=o.type),this.pushStack(s)}parseNodeAttr(t){let e=t[0];t[0]!==""&&(e=parseInt(t[0]),isNaN(e)&&(e=t[0]));let n="",i="";return t.length>1&&(n=t[1].replace(/^(\w+)::/,""),i=t[2]),{id:e,name:n,type:i}}parseNodeProperty(t,e,n){let i=e[1].replace(/^"/,"").replace(/"$/,"").trim(),s=e[2].replace(/^"/,"").replace(/"$/,"").trim();i==="Content"&&s===","&&(s=n.replace(/"/g,"").replace(/,$/,"").trim());const o=this.getCurrentNode();if(o.name==="Properties70"){this.parseNodeSpecialProperty(t,i,s);return}if(i==="C"){const l=s.split(",").slice(1),c=parseInt(l[0]),h=parseInt(l[1]);let u=s.split(",").slice(3);u=u.map(function(f){return f.trim().replace(/^"/,"")}),i="connections",s=[c,h],K_(s,u),o[i]===void 0&&(o[i]=[])}i==="Node"&&(o.id=s),i in o&&Array.isArray(o[i])?o[i].push(s):i!=="a"?o[i]=s:o.a=s,this.setCurrentProp(o,i),i==="a"&&s.slice(-1)!==","&&(o.a=La(s))}parseNodePropertyContinued(t){const e=this.getCurrentNode();e.a+=t,t.slice(-1)!==","&&(e.a=La(e.a))}parseNodeSpecialProperty(t,e,n){const i=n.split('",').map(function(h){return h.trim().replace(/^\"/,"").replace(/\s/,"_")}),s=i[0],o=i[1],a=i[2],l=i[3];let c=i[4];switch(o){case"int":case"enum":case"bool":case"ULongLong":case"double":case"Number":case"FieldOfView":c=parseFloat(c);break;case"Color":case"ColorRGB":case"Vector3D":case"Lcl_Translation":case"Lcl_Rotation":case"Lcl_Scaling":c=La(c);break}this.getPrevNode()[s]={type:o,type2:a,flag:l,value:c},this.setCurrentProp(this.getPrevNode(),s)}}class Y_{parse(t){const e=new zh(t);e.skip(23);const n=e.getUint32();if(n<6400)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+n);const i=new ff;for(;!this.endOfContent(e);){const s=this.parseNode(e,n);s!==null&&i.add(s.name,s)}return i}endOfContent(t){return t.size()%16===0?(t.getOffset()+160+16&-16)>=t.size():t.getOffset()+160+16>=t.size()}parseNode(t,e){const n={},i=e>=7500?t.getUint64():t.getUint32(),s=e>=7500?t.getUint64():t.getUint32();e>=7500?t.getUint64():t.getUint32();const o=t.getUint8(),a=t.getString(o);if(i===0)return null;const l=[];for(let f=0;f<s;f++)l.push(this.parseProperty(t));const c=l.length>0?l[0]:"",h=l.length>1?l[1]:"",u=l.length>2?l[2]:"";for(n.singleProperty=s===1&&t.getOffset()===i;i>t.getOffset();){const f=this.parseNode(t,e);f!==null&&this.parseSubNode(a,n,f)}return n.propertyList=l,typeof c=="number"&&(n.id=c),h!==""&&(n.attrName=h),u!==""&&(n.attrType=u),a!==""&&(n.name=a),n}parseSubNode(t,e,n){if(n.singleProperty===!0){const i=n.propertyList[0];Array.isArray(i)?(e[n.name]=n,n.a=i):e[n.name]=i}else if(t==="Connections"&&n.name==="C"){const i=[];n.propertyList.forEach(function(s,o){o!==0&&i.push(s)}),e.connections===void 0&&(e.connections=[]),e.connections.push(i)}else if(n.name==="Properties70")Object.keys(n).forEach(function(s){e[s]=n[s]});else if(t==="Properties70"&&n.name==="P"){let i=n.propertyList[0],s=n.propertyList[1];const o=n.propertyList[2],a=n.propertyList[3];let l;i.indexOf("Lcl ")===0&&(i=i.replace("Lcl ","Lcl_")),s.indexOf("Lcl ")===0&&(s=s.replace("Lcl ","Lcl_")),s==="Color"||s==="ColorRGB"||s==="Vector"||s==="Vector3D"||s.indexOf("Lcl_")===0?l=[n.propertyList[4],n.propertyList[5],n.propertyList[6]]:l=n.propertyList[4],e[i]={type:s,type2:o,flag:a,value:l}}else e[n.name]===void 0?typeof n.id=="number"?(e[n.name]={},e[n.name][n.id]=n):e[n.name]=n:n.name==="PoseNode"?(Array.isArray(e[n.name])||(e[n.name]=[e[n.name]]),e[n.name].push(n)):e[n.name][n.id]===void 0&&(e[n.name][n.id]=n)}parseProperty(t){const e=t.getString(1);let n;switch(e){case"C":return t.getBoolean();case"D":return t.getFloat64();case"F":return t.getFloat32();case"I":return t.getInt32();case"L":return t.getInt64();case"R":return n=t.getUint32(),t.getArrayBuffer(n);case"S":return n=t.getUint32(),t.getString(n);case"Y":return t.getInt16();case"b":case"c":case"d":case"f":case"i":case"l":const i=t.getUint32(),s=t.getUint32(),o=t.getUint32();if(s===0)switch(e){case"b":case"c":return t.getBooleanArray(i);case"d":return t.getFloat64Array(i);case"f":return t.getFloat32Array(i);case"i":return t.getInt32Array(i);case"l":return t.getInt64Array(i)}const a=P_(new Uint8Array(t.getArrayBuffer(o))),l=new zh(a.buffer);switch(e){case"b":case"c":return l.getBooleanArray(i);case"d":return l.getFloat64Array(i);case"f":return l.getFloat32Array(i);case"i":return l.getInt32Array(i);case"l":return l.getInt64Array(i)}break;default:throw new Error("THREE.FBXLoader: Unknown property type "+e)}}}class zh{constructor(t,e){this.dv=new DataView(t),this.offset=0,this.littleEndian=e!==void 0?e:!0,this._textDecoder=new TextDecoder}getOffset(){return this.offset}size(){return this.dv.buffer.byteLength}skip(t){this.offset+=t}getBoolean(){return(this.getUint8()&1)===1}getBooleanArray(t){const e=[];for(let n=0;n<t;n++)e.push(this.getBoolean());return e}getUint8(){const t=this.dv.getUint8(this.offset);return this.offset+=1,t}getInt16(){const t=this.dv.getInt16(this.offset,this.littleEndian);return this.offset+=2,t}getInt32(){const t=this.dv.getInt32(this.offset,this.littleEndian);return this.offset+=4,t}getInt32Array(t){const e=[];for(let n=0;n<t;n++)e.push(this.getInt32());return e}getUint32(){const t=this.dv.getUint32(this.offset,this.littleEndian);return this.offset+=4,t}getInt64(){let t,e;return this.littleEndian?(t=this.getUint32(),e=this.getUint32()):(e=this.getUint32(),t=this.getUint32()),e&2147483648?(e=~e&4294967295,t=~t&4294967295,t===4294967295&&(e=e+1&4294967295),t=t+1&4294967295,-(e*4294967296+t)):e*4294967296+t}getInt64Array(t){const e=[];for(let n=0;n<t;n++)e.push(this.getInt64());return e}getUint64(){let t,e;return this.littleEndian?(t=this.getUint32(),e=this.getUint32()):(e=this.getUint32(),t=this.getUint32()),e*4294967296+t}getFloat32(){const t=this.dv.getFloat32(this.offset,this.littleEndian);return this.offset+=4,t}getFloat32Array(t){const e=[];for(let n=0;n<t;n++)e.push(this.getFloat32());return e}getFloat64(){const t=this.dv.getFloat64(this.offset,this.littleEndian);return this.offset+=8,t}getFloat64Array(t){const e=[];for(let n=0;n<t;n++)e.push(this.getFloat64());return e}getArrayBuffer(t){const e=this.dv.buffer.slice(this.offset,this.offset+t);return this.offset+=t,e}getString(t){const e=this.offset;let n=new Uint8Array(this.dv.buffer,e,t);this.skip(t);const i=n.indexOf(0);return i>=0&&(n=new Uint8Array(this.dv.buffer,e,i)),this._textDecoder.decode(n)}}class ff{add(t,e){this[t]=e}}function q_(r){const t="Kaydara FBX Binary  \0";return r.byteLength>=t.length&&t===mf(r,0,t.length)}function j_(r){const t=["K","a","y","d","a","r","a","\\","F","B","X","\\","B","i","n","a","r","y","\\","\\"];let e=0;function n(i){const s=r[i-1];return r=r.slice(e+i),e++,s}for(let i=0;i<t.length;++i)if(n(1)===t[i])return!1;return!0}function Hh(r){const t=/FBXVersion: (\d+)/,e=r.match(t);if(e)return parseInt(e[1]);throw new Error("THREE.FBXLoader: Cannot find the version number for the file given.")}function Z_(r){return r/46186158e3}const $_=[];function Jr(r,t,e,n){let i;switch(n.mappingType){case"ByPolygonVertex":i=r;break;case"ByPolygon":i=t;break;case"ByVertice":i=e;break;case"AllSame":i=n.indices[0];break;default:console.warn("THREE.FBXLoader: unknown attribute mapping type "+n.mappingType)}n.referenceType==="IndexToDirect"&&(i=n.indices[i]);const s=i*n.dataSize,o=s+n.dataSize;return J_($_,n.buffer,s,o)}const Ia=new ye,us=new E;function df(r){const t=new Rt,e=new Rt,n=new Rt,i=new Rt,s=new Rt,o=new Rt,a=new Rt,l=new Rt,c=new Rt,h=new Rt,u=new Rt,f=new Rt,d=r.inheritType?r.inheritType:0;if(r.translation&&t.setPosition(us.fromArray(r.translation)),r.preRotation){const y=r.preRotation.map(Le.degToRad);y.push(r.eulerOrder||ye.DEFAULT_ORDER),e.makeRotationFromEuler(Ia.fromArray(y))}if(r.rotation){const y=r.rotation.map(Le.degToRad);y.push(r.eulerOrder||ye.DEFAULT_ORDER),n.makeRotationFromEuler(Ia.fromArray(y))}if(r.postRotation){const y=r.postRotation.map(Le.degToRad);y.push(r.eulerOrder||ye.DEFAULT_ORDER),i.makeRotationFromEuler(Ia.fromArray(y)),i.invert()}r.scale&&s.scale(us.fromArray(r.scale)),r.scalingOffset&&a.setPosition(us.fromArray(r.scalingOffset)),r.scalingPivot&&o.setPosition(us.fromArray(r.scalingPivot)),r.rotationOffset&&l.setPosition(us.fromArray(r.rotationOffset)),r.rotationPivot&&c.setPosition(us.fromArray(r.rotationPivot)),r.parentMatrixWorld&&(u.copy(r.parentMatrix),h.copy(r.parentMatrixWorld));const g=e.clone().multiply(n).multiply(i),v=new Rt;v.extractRotation(h);const p=new Rt;p.copyPosition(h);const m=p.clone().invert().multiply(h),_=v.clone().invert().multiply(m),x=s,M=new Rt;if(d===0)M.copy(v).multiply(g).multiply(_).multiply(x);else if(d===1)M.copy(v).multiply(_).multiply(g).multiply(x);else{const P=new Rt().scale(new E().setFromMatrixScale(u)).clone().invert(),V=_.clone().multiply(P);M.copy(v).multiply(g).multiply(V).multiply(x)}const D=c.clone().invert(),A=o.clone().invert();let C=t.clone().multiply(l).multiply(c).multiply(e).multiply(n).multiply(i).multiply(D).multiply(a).multiply(o).multiply(s).multiply(A);const N=new Rt().copyPosition(C),S=h.clone().multiply(N);return f.copyPosition(S),C=f.clone().multiply(M),C.premultiply(h.invert()),C}function pf(r){r=r||0;const t=["ZYX","YZX","XZY","ZXY","YXZ","XYZ"];return r===6?(console.warn("THREE.FBXLoader: unsupported Euler Order: Spherical XYZ. Animations and rotations may be incorrect."),t[0]):t[r]}function La(r){return r.split(",").map(function(e){return parseFloat(e)})}function mf(r,t,e){return t===void 0&&(t=0),e===void 0&&(e=r.byteLength),new TextDecoder().decode(new Uint8Array(r,t,e))}function K_(r,t){for(let e=0,n=r.length,i=t.length;e<i;e++,n++)r[n]=t[e]}function J_(r,t,e,n){for(let i=e,s=0;i<n;i++,s++)r[s]=t[i];return r}const Q_=new H_;async function Vh(r){try{return await Q_.loadAsync(r)}catch(t){return console.warn(`[models] не удалось загрузить ${r}`,t),null}}function t1(r){for(const t of r.tracks){if(!t.name.endsWith("Hips.position"))continue;const e=t.values,n=e[0],i=e[2];for(let s=0;s<e.length;s+=3)e[s]=n,e[s+2]=i}}function Gh(r){let t=null;return r.traverse(e=>{e.name==="mixamorigHips"&&(!t||Math.abs(e.position.y)>Math.abs(t.position.y))&&(t=e)}),t}function Wh(r,t){r.updateMatrixWorld(!0);const e=new En().setFromObject(r);if(e.isEmpty()||!t.parent)return t.position.y;const n=t.parent.worldToLocal(new E(0,e.min.y,0));return t.position.y-n.y}function e1(r,t){for(const e of r.tracks){if(!e.name.endsWith("Hips.position"))continue;const n=e.values;for(let i=0;i<n.length;i++)n[i]*=t}}const n1=new Set(["rifle_walk","rifle_run","z_walk","z_run","z_attack"]);function Xh(r,t){let e=null;return r.traverse(n=>{if(e)return;const i=n;i.isSkinnedMesh&&i.skeleton&&(e=i.skeleton.bones.find(s=>s.name===t)??null)}),e||(e=r.getObjectByName(t)??null),e}async function Yh(r,t){var l,c;const e=await Vh(r);if(!e)return null;const n=Gh(e),i=(c=(l=e.animations)==null?void 0:l[0])==null?void 0:c.tracks.find(h=>h.name.endsWith("Hips.position")),s=i&&i.values.length>=3?i.values[1]:n?Wh(e,n):0,o=new Set;e.traverse(h=>{h.isBone&&o.add(h.name)});const a=new Map;return await Promise.all(Object.entries(t).map(async([h,u])=>{var v;const f=await Vh(u),d=(v=f==null?void 0:f.animations)==null?void 0:v[0];if(!f||!d)return;d.name=h,n1.has(h)&&t1(d);const g=Gh(f);if(n&&g){const p=Wh(f,g),m=p>1e-6?s/p:1;Number.isFinite(m)&&m>0&&Math.abs(m-1)>.02&&(e1(d,m),console.info(`[models] ${h}: таз ×${m.toFixed(3)} под рост модели`))}if(o.size){const p=d.tracks.filter(m=>o.has(m.name.slice(0,m.name.lastIndexOf("."))));p.length&&p.length<d.tracks.length&&(d.tracks=p)}a.set(h,d)})),a.size===0?null:(e.traverse(h=>{const u=h;u.isMesh&&(u.castShadow=!0,u.frustumCulled=!1)}),{scene:e,clips:a})}const El=[{id:"artem",name:"АРТЁМ",desc:"Ночной смотритель терм",portrait:"ui/artem_face.jpg",model:"models/artem_real.fbx",stylize:!1,anims:{rifle_idle:"models/rifle_idle.fbx",rifle_walk:"models/rifle_walk.fbx",rifle_run:"models/rifle_run.fbx",rifle_fire:"models/rifle_fire.fbx",rifle_reload:"models/rifle_reload.fbx",jump:"models/jump.fbx",death:"models/death.fbx"}}],gf="ns_character";function lc(){try{const r=localStorage.getItem(gf),t=El.find(e=>e.id===r);if(t)return t}catch{}return El[0]}function i1(r){try{localStorage.setItem(gf,r)}catch{}}function vf(r){const t=new Map,e=new Map,n=r.clone();return xf(r,n,function(i,s){t.set(s,i),e.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const s=i,o=t.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(l){return e.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function xf(r,t,e){e(r,t);for(let n=0;n<r.children.length;n++)xf(r.children[n],t.children[n],e)}const xn={player:{speed:5.2,sprintSpeed:7.4,aimSpeed:2.8,jumpSpeed:7,gravity:20,radius:.42,height:1.75,maxHp:100,regenDelay:6,regenRate:5,waterSlow:.55},camera:{sens:.0023,dist:4.4,aimDist:2.1,shoulder:.6,aimShoulder:.85,height:1.55,minPitch:-1.15,maxPitch:1.3,fov:70,aimFov:56},weapon:{damage:26,fireInterval:.125,magSize:30,reloadTime:1.4,spreadHip:.02,spreadAim:.004,range:90,recoil:.0065},zombie:{baseHp:35,hpPerWave:6,dmg:10,attackRange:1.8,attackInterval:1,hitMoment:.45,baseSpeedMin:1.6,baseSpeedMax:2.6,speedPerWave:.09,radius:.42,maxHitHeight:1.5},waves:{baseCount:3,perWave:2,spawnInterval:.4,intermission:4,firstDelay:1.5,clearBonus:50,clearHeal:20,killScore:10,spawnRadius:28,maxAlive:35},pickups:{dropChance:.16,healAmount:25,lifetime:20},arena:{east:68,south:32}};class _f{constructor(t){this.max=t,this.deathFns=[],this.damageFns=[],this.current=t}get isDead(){return this.current<=0}get ratio(){return Math.max(this.current/this.max,0)}damage(t){if(!this.isDead){this.current=Math.max(0,this.current-t);for(const e of this.damageFns)e(t);if(this.isDead)for(const e of this.deathFns)e()}}heal(t){this.isDead||(this.current=Math.min(this.max,this.current+t))}reset(){this.current=this.max}onDamage(t){this.damageFns.push(t)}onDeath(t){this.deathFns.push(t)}}class s1{constructor(){this.handlers={}}setFor(t){const e=this.handlers;return e[t]??(e[t]=new Set)}on(t,e){this.setFor(t).add(e)}off(t,e){var n;(n=this.handlers[t])==null||n.delete(e)}emit(t,...e){var n;(n=this.handlers[t])==null||n.forEach(i=>i(...e))}}const vn=new s1,Ye=xn.zombie,pi=new E,r1=new E,or=class or{constructor(t,e,n,i){this.level=n,this.flow=i,this.mesh=new Ue,this.hitMeshes=[],this.expired=!1,this.state="spawn",this.t=0,this.arms=[],this.wobble=Math.random()*Math.PI*2,this.attackDidHit=!1,this.model=null,this.mixer=null,this.actions=new Map,this.currentAction="",this.spawnDur=.9,this.deathDur=2.2,this.position=t.clone(),this.speed=Ye.baseSpeedMin+Math.random()*(Ye.baseSpeedMax-Ye.baseSpeedMin)+e*Ye.speedPerWave,this.scaleK=.95+Math.random()*.35,this.health=new _f(Ye.baseHp+e*Ye.hpPerWave),this.buildMesh(),or.asset&&this.attachModel(or.asset),this.level.resolveCapsule(this.position,Ye.radius,1.7),this.position.y=this.level.groundHeightAt(this.position.x,this.position.z,this.position.y),this.mesh.position.set(this.position.x,this.position.y+(this.model?0:-1.6),this.position.z),this.health.onDeath(()=>{this.state="dead",this.t=0})}attachModel(t){var o,a;for(const l of[...this.mesh.children])l.visible=!1;const e=vf(t.scene),n=new En().setFromObject(e).getSize(new E);e.scale.setScalar(n.y>0?1.62*this.scaleK/n.y:.01),e.rotation.y=Math.PI,this.mesh.add(e),this.model=e,this.mixer=new ef(e);for(const[l,c]of t.clips)this.actions.set(l,this.mixer.clipAction(c));this.spawnDur=((o=t.clips.get("z_spawn"))==null?void 0:o.duration)??.9,this.deathDur=((a=t.clips.get("z_death"))==null?void 0:a.duration)??2.2;const i=(Math.random()-.5)*.1,s=(Math.random()-.5)*.2;e.traverse(l=>{const c=l;if(!c.isMesh)return;const u=(Array.isArray(c.material)?c.material:[c.material]).map(f=>{const d=f.clone();return d.color.offsetHSL(i,0,s),d});c.material=Array.isArray(c.material)?u:u[0]})}play(t,e=.2,n=!1){if(!this.mixer||this.currentAction===t)return;const i=this.actions.get(t);if(!i)return;const s=this.actions.get(this.currentAction);i.reset(),n?(i.setLoop(Js,1),i.clampWhenFinished=!0):i.setLoop(Bl,1/0),i.play(),s&&s!==i&&s.crossFadeTo(i,e,!1),this.currentAction=t}get isDead(){return this.state==="dead"}buildMesh(){const t=this.scaleK,e=1.6*t,n=.5*t,i=.2+Math.random()*.08,s=new Yt({color:new Mt().setHSL(i,.22,.52),roughness:.95}),o=(d,g=.9)=>new Yt({color:d,roughness:g}),a=(d,g,v,p,m,_=!1)=>{const x=new Ut(d,g);return x.position.set(v,p,m),x.castShadow=!0,this.mesh.add(x),_&&(x.userData.zombie=this,this.hitMeshes.push(x)),x};a(new tc(n,Math.max(e-2*n,.35),5,12),s,0,e/2,0,!0),a(new rn(n*1.02,10,8),s,0,e*.48,-n*.3,!0);const l=Math.floor(Math.random()*3);if(l===0)a(new Ot(n*2.2,e*.6,n*1.6),o(11776168),0,e*.6,n*.25),a(new Ot(n*2.3,.09,n*1.65),o(8881018),0,e*.38,n*.25);else if(l===1){const d=[16739229,16752686,3654304],g=new Ut(new vr(n*1.3,.15,8,18),o(d[Math.floor(Math.random()*d.length)],.6));g.rotation.x=Math.PI/2,g.position.y=e*.5,g.castShadow=!0,this.mesh.add(g),a(new Ot(n*1.7,.24,n*1.35),o(2573678),0,e*.3,0)}else a(new Ot(n*2.05,e*.26,n*1.6),o(14210511),0,e*.42,0),a(new Ot(n*2.35,.13,n*1.15),o(14210511),0,e*.88,0);const c=e+n*.18;if(a(new rn(n*.55,10,8),s,0,c,0,!0),l===1){const d=[14174826,3833538,14196778];a(new rn(n*.57,10,8,0,Math.PI*2,0,Math.PI/2.2),o(d[Math.floor(Math.random()*d.length)],.6),0,c+.01,0)}else l===2&&a(new fe(n*.38,n*.52,.3,10),o(14210511),0,c+n*.42,0);const h=new gn({color:16720401}),u=new rn(.045,6,6);for(const d of[-1,1])a(u,h,d*.1*t,c+.05,-n*.48);const f=new Ot(.12,.12,.6);for(const d of[-1,1])this.arms.push(a(f,s,d*(n+.02),e*.68,-.38)),a(new Ot(.16,.09,.3),o(15263456,.7),d*.16,.05,-.05)}update(t,e,n,i){this.t+=t;const s=e.x-this.position.x,o=e.z-this.position.z,a=Math.hypot(s,o),l=Math.abs(e.y-this.position.y)<Ye.maxHitHeight;if(this.state==="spawn"){if(this.model&&this.mixer)this.play("z_spawn",.05,!0),this.mixer.update(t),this.mesh.position.set(this.position.x,this.position.y,this.position.z),this.t>=this.spawnDur-.15&&(this.state="chase",this.t=0);else{const c=Math.min(this.t/.9,1);this.mesh.position.set(this.position.x,this.position.y-1.6*(1-c),this.position.z),c>=1&&(this.state="chase",this.t=0)}this.faceTowards(s,o);return}if(this.state==="dead"){let c=2.2;this.model&&this.mixer?(this.play("z_death",.15,!0),this.mixer.update(t),c=this.deathDur+.6):this.mesh.rotation.x=-Math.min(this.t/.5,1)*1.5;let h=this.position.y;this.t>c&&(h-=(this.t-c)*.8),this.mesh.position.set(this.position.x,h,this.position.z),this.t>c+1.4&&(this.expired=!0);return}if(this.state==="chase"){if(this.mesh.rotation.x=0,i){const c=a>.001?1/a:0;pi.set(s*c,0,o*c);const h=Math.abs(e.y-this.position.y)>.5;if(a>2.2||h){const g=this.flow.direction(this.position.x,this.position.z,r1);g&&(h?pi.copy(g):pi.multiplyScalar(.3).addScaledVector(g,.7).normalize())}for(const g of n){if(g===this||g.isDead)continue;const v=this.position.x-g.position.x,p=this.position.z-g.position.z,m=v*v+p*p;if(m<.81&&m>1e-6){const _=Math.sqrt(m),x=(.9-_)/.9;pi.x+=v/_*x*1.2,pi.z+=p/_*x*1.2}}pi.normalize();let u=this.speed;this.level.isInWater(this.position.x,this.position.z)&&(u*=xn.player.waterSlow),this.position.x+=pi.x*u*t,this.position.z+=pi.z*u*t;const f=Math.hypot(e.x-this.position.x,e.z-this.position.z);if(f<.85&&f>1e-4){const g=.85/f;this.position.x=e.x-(e.x-this.position.x)*g,this.position.z=e.z-(e.z-this.position.z)*g}this.level.resolveCapsule(this.position,Ye.radius*this.scaleK,1.7);const d=this.level.groundHeightAt(this.position.x,this.position.z,this.position.y);this.position.y=d>=this.position.y?d:Math.max(d,this.position.y-7*t),this.model&&this.mixer?(this.play(this.speed>2.4?"z_run":"z_walk",.25),this.mixer.update(t),this.mesh.position.set(this.position.x,this.position.y,this.position.z)):(this.wobble+=t*this.speed*2.2,this.mesh.rotation.z=Math.sin(this.wobble)*.07,this.arms[0].rotation.x=Math.sin(this.wobble*1.3)*.2-.1,this.arms[1].rotation.x=Math.sin(this.wobble*1.3+1.2)*.2-.1,this.mesh.position.set(this.position.x,this.position.y+Math.abs(Math.sin(this.wobble))*.05,this.position.z)),a<Ye.attackRange&&l&&(this.state="attack",this.t=0,this.attackDidHit=!1),this.faceTowards(s,o);return}else this.model&&this.mixer?(this.play("z_idle",.3),this.mixer.update(t)):(this.wobble+=t*1.5,this.mesh.rotation.z=Math.sin(this.wobble)*.05);this.faceTowards(s,o),this.mesh.position.set(this.position.x,this.position.y,this.position.z);return}if(this.faceTowards(s,o),this.model&&this.mixer)this.play("z_attack",.15),this.mixer.update(t);else{const c=Math.min(this.t/Ye.attackInterval,1);this.mesh.rotation.x=-Math.sin(c*Math.PI)*.45}!this.attackDidHit&&this.t>=Ye.attackInterval*Ye.hitMoment&&(this.attackDidHit=!0,a<Ye.attackRange+.6&&l&&i&&vn.emit("playerDamaged",Ye.dmg)),this.t>=Ye.attackInterval&&(this.t=0,this.attackDidHit=!1,(!(a<Ye.attackRange&&l)||!i)&&(this.state="chase",this.mesh.rotation.x=0)),this.mesh.position.set(this.position.x,this.position.y,this.position.z)}faceTowards(t,e){t*t+e*e<1e-6||(this.mesh.rotation.y=Math.atan2(-t,-e))}dispose(t){t.remove(this.mesh),this.mesh.traverse(e=>{const n=e;n.geometry&&n.geometry.dispose(),n.material&&(Array.isArray(n.material)?n.material:[n.material]).forEach(i=>i.dispose())})}};or.asset=null;let Eo=or;class o1{constructor(){this.panel=document.getElementById("charselect"),this.btn=document.getElementById("btn-char"),this.btn.addEventListener("click",t=>{t.stopPropagation(),this.open()}),this.panel.addEventListener("click",t=>t.stopPropagation()),document.getElementById("char-back").addEventListener("click",()=>this.close()),this.panel.querySelectorAll(".char-card:not(.locked)").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.char;e&&El.some(n=>n.id===e)&&(i1(e),this.refresh(),this.close())})}),this.refresh()}refresh(){const t=lc();this.btn.textContent=`ПЕРСОНАЖ: ${t.name} ▸`,this.panel.querySelectorAll(".char-card").forEach(n=>{n.classList.toggle("selected",n.dataset.char===t.id)});const e=document.getElementById("player-name");e&&(e.textContent=t.name)}open(){this.panel.classList.remove("hidden")}close(){this.panel.classList.add("hidden")}}function Bn(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new pe;let c=0;for(let h=0;h<r.length;++h){const u=r[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<r.length;++f){const d=r[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=r[f].attributes.position.count}l.setIndex(u)}for(const h in s){const u=qh(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);const g=qh(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function qh(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){const h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const o=new t(s),a=new Qe(o,e,n);let l=0;for(let c=0;c<r.length;++c){const h=r[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const v=h.getComponent(f,g);a.setComponent(f+u,g,v)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}class Ho extends Ut{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new $e;const n=this,i=e.color!==void 0?new Mt(e.color):new Mt(8355711),s=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||Ho.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new _i,u=new E,f=new E,d=new E,g=new Rt,v=new E(0,0,-1),p=new jt,m=new E,_=new E,x=new jt,M=new Rt,D=this.camera,A=new bi(s,o,{samples:c,type:Ds}),C=new ln({name:l.name!==void 0?l.name:"unspecified",uniforms:Hi.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});C.uniforms.tDiffuse.value=A.texture,C.uniforms.color.value=i,C.uniforms.textureMatrix.value=M,this.material=C,this.onBeforeRender=function(N,S,y){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(y.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),m.subVectors(f,d),m.dot(u)>0)return;m.reflect(u).negate(),m.add(f),g.extractRotation(y.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(d),_.subVectors(f,v),_.reflect(u).negate(),_.add(f),D.position.copy(m),D.up.set(0,1,0),D.up.applyMatrix4(g),D.up.reflect(u),D.lookAt(_),D.far=y.far,D.updateMatrixWorld(),D.projectionMatrix.copy(y.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(D.projectionMatrix),M.multiply(D.matrixWorldInverse),M.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(D.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const P=D.projectionMatrix;x.x=(Math.sign(p.x)+P.elements[8])/P.elements[0],x.y=(Math.sign(p.y)+P.elements[9])/P.elements[5],x.z=-1,x.w=(1+P.elements[10])/P.elements[14],p.multiplyScalar(2/p.dot(x)),P.elements[2]=p.x,P.elements[6]=p.y,P.elements[10]=p.z+1-a,P.elements[14]=p.w,n.visible=!1;const V=N.getRenderTarget(),G=N.xr.enabled,J=N.shadowMap.autoUpdate;N.xr.enabled=!1,N.shadowMap.autoUpdate=!1,N.setRenderTarget(A),N.state.buffers.depth.setMask(!0),N.autoClear===!1&&N.clear(),N.render(S,D),N.xr.enabled=G,N.shadowMap.autoUpdate=J,N.setRenderTarget(V);const tt=y.viewport;tt!==void 0&&N.state.viewport(tt),n.visible=!0},this.getRenderTarget=function(){return A},this.dispose=function(){A.dispose(),n.material.dispose()}}}Ho.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Al(r,t,e,n,i,s){const o=t-n/2,a=t+n/2,l=e-i/2,c=e+i/2;return r.moveTo(o+s,l),r.lineTo(a-s,l),r.absarc(a-s,l+s,s,-Math.PI/2,0,!1),r.lineTo(a,c-s),r.absarc(a-s,c-s,s,0,Math.PI/2,!1),r.lineTo(o+s,c),r.absarc(o+s,c-s,s,Math.PI/2,Math.PI,!1),r.lineTo(o,l+s),r.absarc(o+s,l+s,s,Math.PI,Math.PI*1.5,!1),r}function a1(r,t,e,n,i,s,o){const a=Al(new Ti,r,-t,e+2*s,n+2*s,i+s);a.holes.push(Al(new wo,r,-t,e,n,i));const l=.03,c=new gr(a,{depth:o-2*l,bevelEnabled:!0,bevelThickness:l,bevelSize:l*.8,bevelSegments:2,curveSegments:14});return c.rotateX(-Math.PI/2),c.translate(0,l,0),c}function Da(r,t,e,n,i,s,o,a=[],l=["w","e","n","s"]){const h=[],u=[],f=p=>{if(p.x1-p.x0<.05||p.z1-p.z0<.05)return;u.push(p);const m=new Ti;m.moveTo(p.x0,-p.z0),m.lineTo(p.x1,-p.z0),m.lineTo(p.x1,-p.z1),m.lineTo(p.x0,-p.z1),m.closePath(),h.push(m)},d=(p,m,_,x)=>{if(!l.includes(p))return;const M=a.filter(A=>A.side===p).sort((A,C)=>A.from-C.from);let D=m;for(const A of M)A.from>D&&f(x(D,Math.min(A.from,_))),D=Math.max(D,A.to);D<_&&f(x(D,_))};if(d("n",r+i,t-i,(p,m)=>({x0:p,x1:m,z0:e-s,z1:e})),d("s",r+i,t-i,(p,m)=>({x0:p,x1:m,z0:n,z1:n+s})),d("w",e+i,n-i,(p,m)=>({x0:r-s,x1:r,z0:p,z1:m})),d("e",e+i,n-i,(p,m)=>({x0:t,x1:t+s,z0:p,z1:m})),i>0){const p=[[r+i,-(e+i),Math.PI/2,Math.PI],[t-i,-(e+i),0,Math.PI/2],[t-i,-(n-i),-Math.PI/2,0],[r+i,-(n-i),Math.PI,Math.PI*1.5]];for(const[m,_,x,M]of p){const D=new Ti;D.absarc(m,_,i+s,x,M,!1),D.absarc(m,_,i,M,x,!0),h.push(D)}}const g=h.map(p=>{const m=new gr(p,{depth:o-.06,bevelEnabled:!0,bevelThickness:.03,bevelSize:.024,bevelSegments:2,curveSegments:14});return m.rotateX(-Math.PI/2),m.translate(0,.03,0),m.index?m.toNonIndexed():m}),v=Bn(g);if(!v)throw new Error("rimWithGaps: не удалось собрать бортик");return{geometry:v,straight:u}}const Rl=4,Ao=20,jh=.5,yf=`
  uniform mat4 textureMatrix;
  attribute vec4 pool;       // центр (x, z) и половины размеров чаши
  attribute vec2 poolShape;  // глубина, радиус скругления углов
  attribute vec4 poolOpen;   // сторона без стенки (0 — нет, 1..4 = w e n s) и участок на ней
  varying vec4 vMirrorCoord;
  varying vec3 vWorldPos;
  varying vec4 vPool;
  varying float vDepth;
  varying float vRadius;
  varying vec4 vOpen;
  #include <common>
  #include <fog_pars_vertex>
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    vPool = pool;
    vDepth = poolShape.x;
    vRadius = poolShape.y;
    vOpen = poolOpen;
    vMirrorCoord = textureMatrix * vec4(position, 1.0);
    vec4 mvPosition = viewMatrix * worldPos;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`,Mf=`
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
  uniform vec4 jets[${Rl}];
  uniform vec4 lamps[${Ao}];
  varying vec4 vMirrorCoord;
  varying vec3 vWorldPos;
  varying vec4 vPool;
  varying float vDepth;
  varying float vRadius;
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
    for (int i = 0; i < ${Rl}; i++) {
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
    vec3 o = vec3(p.x, waterY, p.y);
    vec2 lo = vPool.xy - vPool.zw;
    vec2 hi = vPool.xy + vPool.zw;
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
    vec2 rel = o.xz + T.xz * tWall - vPool.xy;
    vec2 q = abs(rel) - (vPool.zw - vRadius);
    bool onArc = false;
    if (vRadius > 0.0 && q.x > 0.0 && q.y > 0.0) {
      vec2 oc = o.xz - (vPool.xy + sign(rel) * (vPool.zw - vRadius));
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
    vec3 hit = o + T * t;
    bool onFloor = tFloor <= tWall;
    vec2 tuv = onFloor ? hit.xz : (onArc ? vec2(hit.x + hit.z, hit.y) : (tx < tz ? hit.zy : hit.xy));
    vec3 surf = tiles(tuv, 0.25);

    float blur = clamp(length(fwidth(hit.xz)) * 1.5, 0.0, 1.0);
    float caus = caustics(hit.xz, time * 0.9, blur) * (onFloor ? 1.0 : 0.45);

    vec3 light = ambient + sunColor * caus * 0.6;
    for (int i = 0; i < ${Ao}; i++) {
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
`,Ua={name:"PoolWater",uniforms:Hi.merge([xt.fog,{tDiffuse:{value:null},tNormal:{value:null},color:{value:null},textureMatrix:{value:new Rt},time:{value:0},waterY:{value:0},ripple:{value:.32},sunDir:{value:new E(0,1,0)},sunColor:{value:new Mt},skyTop:{value:new Mt},skyMid:{value:new Mt},skyHorizon:{value:new Mt},envColor:{value:new Mt(.05,.055,.06)},tileColor:{value:new Mt(12771555)},groutColor:{value:new Mt(8363682)},absorb:{value:new E(.55,.09,.07)},scatterColor:{value:new Mt(.012,.1,.13)},glowColor:{value:new Mt(3130582)},ambient:{value:new Mt(.32,.36,.42)},jets:{value:[]},lamps:{value:[]}}]),vertexShader:yf,fragmentShader:Mf};class l1{constructor(t){const e=c1(t.pools);if(t.lowSpec)this.mirror=null,this.mesh=new Ut(e,new ln({name:Ua.name,uniforms:Hi.clone(Ua.uniforms),vertexShader:yf,fragmentShader:Mf}));else{const[s,o]=Zh();this.mirror=new Ho(e,{shader:Ua,textureWidth:s,textureHeight:o,clipBias:.003,multisample:0}),this.mesh=this.mirror}const n=this.mesh.material;this.mat=n,n.fog=!0,n.defines=t.lowSpec?{LOW_SPEC:""}:{USE_MIRROR:""};const i=n.uniforms;i.tNormal.value=u1(256),i.waterY.value=t.waterY,i.sunDir.value=t.sunDir.clone().normalize(),i.sunColor.value=new Mt(t.sunColor),i.skyTop.value=new Mt(t.sky.top),i.skyMid.value=new Mt(t.sky.mid),i.skyHorizon.value=new Mt(t.sky.horizon),i.jets.value=Array.from({length:Rl},(s,o)=>{const a=t.jets[o];return a?new jt(a.x,a.z,a.r,.85):new jt(0,0,.001,0)}),i.lamps.value=h1(t.pools,t.waterY),this.mesh.rotation.x=-Math.PI/2,this.mesh.position.y=t.waterY,this.mesh.userData.water=!0}update(t){this.mat.uniforms.time.value=t}setSize(t){if(!this.mirror)return;const[e,n]=Zh(t);this.mirror.getRenderTarget().setSize(e,n)}}function Zh(r=Math.min(window.devicePixelRatio,2)){const t=r;return[Math.max(256,Math.round(window.innerWidth*t*jh)),Math.max(256,Math.round(window.innerHeight*t*jh))]}function c1(r){const t=r.map(n=>{var h,u;const i=new Bo(Al(new Ti,n.x,-n.z,n.w,n.d,n.radius),12),s=i.attributes.position.count,o=new Float32Array(s*4),a=new Float32Array(s*2),l=new Float32Array(s*4),c=n.open?{w:1,e:2,n:3,s:4}[n.open.side]:0;for(let f=0;f<s;f++)o.set([n.x,n.z,n.w/2,n.d/2],f*4),a.set([n.depth,n.radius],f*2),l.set([c,((h=n.open)==null?void 0:h.from)??0,((u=n.open)==null?void 0:u.to)??0,0],f*4);return i.setAttribute("pool",new Qe(o,4)),i.setAttribute("poolShape",new Qe(a,2)),i.setAttribute("poolOpen",new Qe(l,4)),i}),e=Bn(t);if(!e)throw new Error("PoolWater: не удалось собрать геометрию бассейнов");return e}function h1(r,t){const e=[];for(const i of r){const s=t-Math.min(.55,i.depth*.6),o=.03,a=Math.max(1,Math.round(i.w/6));for(let l=0;l<a;l++){const c=i.x-i.w/2+i.w*(l+.5)/a;e.push(new jt(c,s,i.z-i.d/2+o,.55)),e.push(new jt(c,s,i.z+i.d/2-o,.55))}i.w>=12&&(e.push(new jt(i.x-i.w/2+o,s,i.z,.55)),e.push(new jt(i.x+i.w/2-o,s,i.z,.55)))}const n=e.slice(0,Ao);for(;n.length<Ao;)n.push(new jt(0,-100,0,0));return n}function u1(r){let t=3107741;const e=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),n=c=>c*c*c*(c*(c*6-15)+10),i=new Float32Array(r*r),s=[[8,1],[16,.55],[32,.3],[64,.16]];for(const[c,h]of s){const u=new Float32Array(c*c);for(let d=0;d<u.length;d++)u[d]=e()*2-1;const f=r/c;for(let d=0;d<r;d++){const g=d/f,v=Math.floor(g),p=n(g-v),m=v%c*c,_=(v+1)%c*c;for(let x=0;x<r;x++){const M=x/f,D=Math.floor(M),A=n(M-D),C=D%c,N=(D+1)%c,S=u[m+C]+(u[m+N]-u[m+C])*A,y=u[_+C]+(u[_+N]-u[_+C])*A;i[d*r+x]+=(S+(y-S)*p)*h}}}const o=new Uint8Array(r*r*4),a=1.5;for(let c=0;c<r;c++)for(let h=0;h<r;h++){const u=i[c*r+(h-1+r)%r],f=i[c*r+(h+1)%r],d=i[(c-1+r)%r*r+h],g=i[(c+1)%r*r+h];let v=(u-f)*a,p=(d-g)*a,m=1;const _=Math.hypot(v,p,m);v/=_,p/=_,m/=_;const x=(c*r+h)*4;o[x]=Math.round((v*.5+.5)*255),o[x+1]=Math.round((p*.5+.5)*255),o[x+2]=Math.round((m*.5+.5)*255),o[x+3]=255}const l=new jl(o,r,r,mn);return l.wrapS=l.wrapT=on,l.magFilter=bn,l.minFilter=ti,l.generateMipmaps=!0,l.needsUpdate=!0,l}function f1(r,t,e){const n=r.radius??0,i=Math.abs(t-r.x)-(r.w/2-.5-n),s=Math.abs(e-r.z)-(r.d/2-.5-n);return i<=0||s<=0||Math.hypot(i,s)<=n}const d1=`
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
`,p1=`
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
`;class m1{constructor(t,e,n){const i=new sn(1,1),s=new t_;s.index=i.index,s.setAttribute("position",i.attributes.position);let o=20261203;const a=()=>(o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296),l=n?.3:.6,c=[],h=[];for(const u of t){const f=Math.max(6,Math.round(u.w*u.d*l));for(let d=0;d<f;d++){let g=u.x,v=u.z;for(let p=0;p<12&&(g=u.x+(a()-.5)*(u.w-1),v=u.z+(a()-.5)*(u.d-1),!f1(u,g,v));p++);c.push(g,v,a(),1.3+a()*1.5),h.push(7+a()*6,.1+a()*.14,.25+a()*.5,a())}}s.setAttribute("aSpawn",new xo(new Float32Array(c),4)),s.setAttribute("aSeed",new xo(new Float32Array(h),4)),s.instanceCount=c.length/4,this.mat=new ln({name:"Steam",uniforms:Hi.merge([xt.fog,{tPuff:{value:null},time:{value:0},waterY:{value:e},wind:{value:new ut(.16,.06)},steamColor:{value:new Mt(.74,.78,.86)},glowTint:{value:new Mt(.45,.78,.84)},opacity:{value:.2}}]),vertexShader:d1,fragmentShader:p1,transparent:!0,depthWrite:!1,fog:!0}),this.mat.uniforms.tPuff.value=g1(),this.mesh=new Ut(s,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2}update(t){this.mat.uniforms.time.value=t}}function g1(){const t=document.createElement("canvas");t.width=t.height=128*2;const e=t.getContext("2d"),n=e.createImageData(128*2,128*2),i=(c,h,u)=>{let f=Math.imul(c,374761393)+Math.imul(h,668265263)+Math.imul(u,2147483647);return f=Math.imul(f^f>>>13,1274126177),((f^f>>>16)>>>0)/4294967296},s=(c,h,u)=>{const f=Math.floor(c),d=Math.floor(h),g=c-f,v=h-d,p=g*g*(3-2*g),m=v*v*(3-2*v),_=i(f,d,u),x=i(f+1,d,u),M=i(f,d+1,u),D=i(f+1,d+1,u);return _+(x-_)*p+(M-_)*m+(_-x-M+D)*p*m},o=(c,h,u)=>{let f=0,d=.5;for(let g=0;g<4;g++)f+=s(c,h,u+g*17)*d,c*=2.03,h*=2.03,d*=.5;return f/.9375},a=(c,h,u)=>{const f=Math.min(1,Math.max(0,(u-c)/(h-c)));return f*f*(3-2*f)};for(let c=0;c<4;c++){const h=c%2*128,u=Math.floor(c/2)*128;for(let f=0;f<128;f++)for(let d=0;d<128;d++){const g=(d+.5)/128*2-1,v=(f+.5)/128*2-1,p=Math.hypot(g,v),m=o(g*2.3+c*3.1,v*2.3-c*1.7,c+1);let _=a(1,.2,p+(m-.5)*.75)*(.45+.55*m);_*=a(1,.82,p);const x=((u+f)*128*2+h+d)*4;n.data[x]=255,n.data[x+1]=255,n.data[x+2]=255,n.data[x+3]=Math.round(Math.min(1,_)*255)}}e.putImageData(n,0,0);const l=new On(t);return l.generateMipmaps=!0,l.minFilter=ti,l}const $h={planks:{file:"weathered_planks",scale:2},tiles:{file:"large_grey_tiles",scale:3},cladding:{file:"synthetic_wood",scale:2},snow:{file:"snow_02",scale:2,color:14936304},stone:{file:"large_grey_tiles",scale:3,color:13685976,noMap:!0,normalScale:.6},panels:{scale:3}};class v1{constructor(){this.loader=new Qu,this.textures=new Map,this.materials=new Map,this.shiny=[],this.envMap=null,this.glassCanvases=new Map}steel(){const t=this.materials.get("steel");if(t)return t;const e=new Yt({color:14278371,metalness:1,roughness:.22});return this.materials.set("steel",e),this.addShiny(e),e}clearGlass(){const t=this.materials.get("clearGlass");if(t)return t;const e=new Yt({color:11059922,transparent:!0,opacity:.2,roughness:.04,metalness:.1,side:Ee,depthWrite:!1,envMapIntensity:1.2});return this.materials.set("clearGlass",e),this.addShiny(e),e}frameMetal(){const t=this.materials.get("frameMetal");if(t)return t;const e=new Yt({color:4082523,metalness:.65,roughness:.38});return this.materials.set("frameMetal",e),this.addShiny(e),e}mirror(){const t=this.materials.get("mirror");if(t)return t;const e=new Yt({color:13226456,metalness:1,roughness:.06,envMapIntensity:.9});return this.materials.set("mirror",e),this.addShiny(e),e}setEnvMap(t){this.envMap=t;for(const e of this.shiny)e.envMap=t,e.needsUpdate=!0}addShiny(t){this.shiny.push(t),this.envMap&&(t.envMap=this.envMap,t.needsUpdate=!0)}scale(t){return $h[t].scale}material(t,e){const n=`${t}:${e??""}`,i=this.materials.get(n);if(i)return i;const s=$h[t],o=new Yt({color:e??s.color??16777215,roughness:1,metalness:0});return t==="panels"?(o.map=_1(),o.roughness=.5,o.metalness=.1):s.file&&(s.noMap||(o.map=this.texture(`${s.file}_diff_1k.jpg`,!0)),o.normalMap=this.texture(`${s.file}_nor_gl_1k.jpg`,!1),o.roughnessMap=this.texture(`${s.file}_rough_1k.jpg`,!1),s.normalScale!==void 0&&o.normalScale.setScalar(s.normalScale)),this.materials.set(n,o),o}glass(t,e){const n=t==="door"?1:Math.max(1,Math.round(e/1.5)),i=`glass:${t}:${n}`,s=this.materials.get(i);if(s)return s;let o=this.glassCanvases.get(t);o||(o=x1(t),this.glassCanvases.set(t,o));const a=new On(o.color);a.colorSpace=ge;const l=new On(o.glow);l.colorSpace=ge;for(const h of[a,l])h.wrapS=on,h.repeat.set(n,1),h.anisotropy=8;const c=new Yt({map:a,emissiveMap:l,emissive:16777215,emissiveIntensity:t==="door"?1.15:.95,roughness:.12,metalness:0,envMapIntensity:.6});return this.materials.set(i,c),this.addShiny(c),c}texture(t,e){const n=this.textures.get(t);if(n)return n;const i=this.loader.load(`textures/${t}`);return i.wrapS=i.wrapT=on,i.anisotropy=8,e&&(i.colorSpace=ge),this.textures.set(t,i),i}}function ni(r,t,e,n=!1){const i=r.attributes.position,s=r.attributes.normal,o=r.attributes.uv;for(let a=0;a<i.count;a++){const l=i.getX(a)+t.x,c=i.getY(a)+t.y,h=i.getZ(a)+t.z,u=Math.abs(s.getX(a)),f=Math.abs(s.getY(a)),d=Math.abs(s.getZ(a));let g,v;f>=u&&f>=d?(g=l,v=h):u>=d?(g=h,v=c):(g=l,v=c),n&&([g,v]=[v,g]),o.setXY(a,g/e,v/e)}o.needsUpdate=!0}function x1(r){const n=()=>{const u=document.createElement("canvas");return u.width=256,u.height=512,u},i=n(),s=n(),o=i.getContext("2d"),a=s.getContext("2d"),l=o.createLinearGradient(0,0,0,512);l.addColorStop(0,"#6f8199"),l.addColorStop(.32,"#8a7a66"),l.addColorStop(1,"#b07a45"),o.fillStyle=l,o.fillRect(0,0,256,512),a.fillStyle="#000",a.fillRect(0,0,256,512);const c=a.createLinearGradient(0,0,0,512);c.addColorStop(0,"rgba(255,196,130,0.35)"),c.addColorStop(.25,"rgba(255,190,120,0.85)"),c.addColorStop(1,"rgba(255,170,95,0.55)"),a.fillStyle=c,a.fillRect(0,0,256,512);for(const u of r==="door"?[256*.28,256*.72]:[256*.5]){const f=a.createRadialGradient(u,81.92,2,u,81.92,107.52);f.addColorStop(0,"rgba(255,236,200,1)"),f.addColorStop(1,"rgba(255,236,200,0)"),a.fillStyle=f,a.fillRect(0,0,256,512)}a.fillStyle="rgba(0,0,0,0.45)",o.fillStyle="rgba(40,28,18,0.35)";for(let u=0;u<3;u++){const f=(u*97+23)%196;a.fillRect(f,512*.8,60,512*.12),o.fillRect(f,512*.8,60,512*.12)}const h=(u,f)=>{u.fillStyle=f,r==="door"?(u.fillRect(0,0,256,22),u.fillRect(0,498,256,14),u.fillRect(0,0,14,512),u.fillRect(242,0,14,512),u.fillRect(256/2-7,0,14,512),u.fillRect(0,512*.55,256,8)):(u.fillRect(0,0,6,512),u.fillRect(250,0,6,512),u.fillRect(0,0,256,10),u.fillRect(0,502,256,10),u.fillRect(0,512*.7,256,7))};return h(o,"#23262b"),h(a,"#000"),r==="door"&&(o.fillStyle="#c9ccd1",o.fillRect(256/2-22,512*.42,5,512*.2),o.fillRect(256/2+17,512*.42,5,512*.2)),{color:i,glow:s}}function _1(){const n=document.createElement("canvas");n.width=n.height=512;const i=n.getContext("2d");for(let o=0;o<2;o++)for(let a=0;a<2;a++){const l=148+(a*7+o*13)%5*3;i.fillStyle=`rgb(${l}, ${l+4}, ${l+9})`,i.fillRect(a*256,o*256,256,256);const c=i.createLinearGradient(0,o*256,0,(o+1)*256);c.addColorStop(0,"rgba(255,255,255,0.06)"),c.addColorStop(1,"rgba(0,0,0,0.06)"),i.fillStyle=c,i.fillRect(a*256,o*256,256,256)}i.fillStyle="#30343a";for(let o=0;o<=2;o++)i.fillRect(o*256-2,0,4,512),i.fillRect(0,o*256-2,512,4);const s=new On(n);return s.colorSpace=ge,s.wrapS=s.wrapT=on,s.anisotropy=8,s}const y1={e:0,w:Math.PI,s:-Math.PI/2,n:Math.PI/2},Kh=1.9,Ro=.66;function M1(r){const t=new _o(S1(),w1(),r.length),e=new Rt,n=new be,i=new E(1,1,1),s=[];return r.forEach((o,a)=>{n.setFromAxisAngle(new E(0,1,0),y1[o.head]),e.compose(new E(o.x,0,o.z),n,i),t.setMatrixAt(a,e);const l=o.head==="e"||o.head==="w",c=(l?Kh:Ro)/2,h=(l?Ro:Kh)/2;s.push({minX:o.x-c,maxX:o.x+c,minY:0,maxY:.45,minZ:o.z-h,maxZ:o.z+h})}),t.castShadow=!0,t.receiveShadow=!0,t.computeBoundingSphere(),{mesh:t,colliders:s}}function S1(){const r=[],t=(o,a)=>{const l=o.attributes.uv;for(let c=0;c<l.count;c++)l.setX(c,l.getX(c)*a);return o},e=t(new Ot(1.3,.05,Ro),2);e.translate(-.3,.335,0),r.push(e);const n=Le.degToRad(55),i=t(new Ot(.65,.05,Ro),1);i.rotateZ(n),i.translate(.35+Math.cos(n)*.325,.335+Math.sin(n)*.325,0),r.push(i);for(const o of[-.3,.3]){const a=new Ot(1.75,.06,.04);a.translate(-.1,.29,o),r.push(a)}for(const o of[-.85,.3])for(const a of[-.29,.29]){const l=new Ot(.05,.27,.05);l.translate(o,.135,a),r.push(l)}const s=new Ot(.04,.42,.52);return s.rotateZ(-.35),s.translate(.62,.5,0),r.push(s),Bn(r)}function w1(){const r=document.createElement("canvas");r.width=128,r.height=32;const t=r.getContext("2d");t.fillStyle="#f3f2ee",t.fillRect(0,0,128,32),t.fillStyle="#9fa19d";for(let n=0;n<7;n++)t.fillRect(Math.round(n*128/7),0,3,32);const e=new On(r);return e.colorSpace=ge,e.wrapS=on,e.anisotropy=8,new Yt({map:e,roughness:.45})}class b1 extends An{constructor(t,e,n,i,s){super(),this.base=t,this.out=e,this.h=n,this.r=i,this.drop=s}get lengths(){return[this.h-this.r,Math.PI*this.r,this.drop]}getPoint(t,e=new E){const[n,i,s]=this.lengths,o=t*(n+i+s);if(e.copy(this.base),o<=n)return e.setY(this.base.y+o);if(o<=n+i){const a=(o-n)/this.r;return e.y=this.base.y+this.h-this.r+this.r*Math.sin(a),e.addScaledVector(this.out,this.r-this.r*Math.cos(a))}return e.y=this.base.y+this.h-this.r-(o-n-i),e.addScaledVector(this.out,2*this.r)}}function T1(r,t,e){const n=[],i=[],s=[],o=[];for(const v of r){const p=v.along==="x"?new E(1,0,0):new E(0,0,1),m=v.along==="x"?new E(0,0,v.out):new E(v.out,0,0);for(let x=0;x<v.count;x++){const M=(x-(v.count-1)/2)*v.spacing,D=new E(v.x,v.topY,v.z).addScaledVector(p,M);n.push(new ko(new b1(D,m,1.45,.4,.14),56,.065,10,!1));const A=new fe(.12,.12,.04,14);A.translate(D.x,D.y+.02,D.z),n.push(A);const C=D.clone().addScaledVector(m,2*.4);C.y=v.topY+1.45-.4-.14;const N=C.y-e,S=new fe(.06,.14,N,12,1,!0);S.translate(C.x,e+N/2,C.z),i.push(S);const y=new sc(.03,.6,28,1).rotateX(-Math.PI/2);y.translate(C.x,e+.012,C.z),s.push(y)}const _=new E(v.x,0,v.z).addScaledVector(m,2*.4);o.push({x:_.x,z:_.z,r:(v.count-1)*v.spacing/2+.9})}const h=new Ut(Bn(n.map(v=>v.toNonIndexed())),t);h.castShadow=!0,h.receiveShadow=!0;const u=new ln({uniforms:Hi.merge([xt.fog,{time:{value:0}}]),vertexShader:`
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
      }`,transparent:!0,depthWrite:!1,side:Ee,fog:!0}),f=new Ut(Bn(i),u);f.renderOrder=1;const d=new ln({uniforms:Hi.merge([xt.fog,{time:{value:0}}]),vertexShader:u.vertexShader,fragmentShader:`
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
      }`,transparent:!0,depthWrite:!1,fog:!0}),g=new Ut(Bn(s),d);return g.renderOrder=1,{pipes:h,streams:f,splashes:g,foam:o,update:v=>{u.uniforms.time.value=v,d.uniforms.time.value=v}}}function E1(r){const e=new ic(r,2).attributes.position,n=[],i=[],s=new E,o=new E,a=new E,l=new E;for(let u=0;u<e.count;u+=3){if(s.fromBufferAttribute(e,u),o.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),(s.y+o.y+a.y)/3<-.05*r)continue;for(const v of[s,o,a])n.push(v.x,Math.max(0,v.y),v.z);l.subVectors(o,s).cross(a.clone().sub(s)).normalize();const f=l.y>.8,d=.97+u*7919%13/260,g=f?[.9,.93,.97]:[.86*d,.82*d,.75*d];for(let v=0;v<3;v++)i.push(g[0],g[1],g[2])}const c=new pe;c.setAttribute("position",new Ft(n,3)),c.setAttribute("color",new Ft(i,3)),c.computeVertexNormals();const h=new Ut(c,new Yt({vertexColors:!0,roughness:.85}));return h.castShadow=!0,h.receiveShadow=!0,h}function A1(r,t,e){const n=new Ue,i=new Ut(new Ns(r*.75,1.1,4,1).rotateY(Math.PI/4),new Yt({color:2842032,roughness:.7,side:Ee}));i.position.y=t+.55,i.castShadow=!0,n.add(i);const s=new Ut(new Ot(r*1.06,.22,r*1.06),new Yt({color:15330802,roughness:.8}));s.position.y=t-.08,n.add(s);const o=r/2;for(const[a,l]of[[-o,-o],[o,-o],[-o,o],[o,o]]){const c=new Ut(new fe(.04,.04,t,8),e);c.position.set(a,t/2,l),c.castShadow=!0,n.add(c)}return n}function Sf(r,t){const e=[new ko(new Hu(r,!1,"catmullrom",.05),40,.028,8,!1)];for(const[n,i]of t){const s=n.y-i,o=new fe(.024,.024,s,8);o.translate(n.x,i+s/2,n.z),e.push(o)}return Bn(e.map(n=>n.toNonIndexed()))}const Vo=1,sr=10,Qr=16,Jh=2,Qh=3;function mr(r){let t=r>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}class R1{constructor(t,e){this.group=new Ue;const n=t.filter(h=>h.kind==="spruce"),i=t.filter(h=>h.kind==="pine"),s=tu(L1()),o=tu(D1(),11122864),a=new bo({map:eu("spruce")}),l=new bo({map:eu("pine")}),c=C1();for(let h=0;h<Jh;h++){const u=n.filter((d,g)=>g%Jh===h);if(!u.length)continue;const f=P1(mr(5+h*101),e);for(const d of[!1,!0]){const g=u.filter(v=>!!v.far===d);g.length&&(this.addInstances(c,a,g,d),this.addInstances(f,s,g,d))}}for(let h=0;h<Qh;h++){const u=i.filter((d,g)=>g%Qh===h);if(!u.length)continue;const f=I1(mr(9+h*131),e);for(const d of[!1,!0]){const g=u.filter(v=>!!v.far===d);g.length&&(this.addInstances(f.trunk,l,g,d),this.addInstances(f.cards,o,g,d))}}}addInstances(t,e,n,i){const s=new _o(t,e,n.length),o=new Rt,a=new be,l=new ye;n.forEach((c,h)=>{const u=Math.sin(c.x*12.9898+c.z*78.233)*43758.5453,f=u-Math.floor(u);l.set((f-.5)*.06,f*Math.PI*2,(.5-f*7.31%1)*.06),a.setFromEuler(l);const d=c.scale*(.92+f*3.7%1*.16);o.compose(new E(c.x,0,c.z),a,new E(c.scale,d,c.scale)),s.setMatrixAt(h,o)}),s.castShadow=!i,s.receiveShadow=!i,s.layers.set(Vo),s.computeBoundingSphere(),this.group.add(s)}}class wf{constructor(){this.pos=[],this.nor=[],this.uv=[],this.up=[],this.idx=[]}add(t,e,n,i,s,o){const a=this.pos.length/3,l=[t.clone().addScaledVector(n,-s/2),t.clone().addScaledVector(e,i).addScaledVector(n,-s/2),t.clone().addScaledVector(e,i).addScaledVector(n,s/2),t.clone().addScaledVector(n,s/2)],c=[[0,0],[1,0],[1,1],[0,1]],h=new E().crossVectors(e,n).normalize();for(let u=0;u<4;u++){const f=l[u];this.pos.push(f.x,f.y,f.z);const d=new E(f.x-o.x,0,f.z-o.z);d.lengthSq()<1e-6&&d.set(e.x,0,e.z),d.normalize();const g=d.multiplyScalar(.75).addScaledVector(h,.2*Math.sign(h.y||1)).add(new E(0,.45,0)).normalize();this.nor.push(g.x,g.y,g.z),this.uv.push(c[u][0],c[u][1]),this.up.push(h.y)}this.idx.push(a,a+1,a+2,a,a+2,a+3)}build(){const t=new pe;return t.setAttribute("position",new Ft(this.pos,3)),t.setAttribute("normal",new Ft(this.nor,3)),t.setAttribute("uv",new Ft(this.uv,2)),t.setAttribute("snowUp",new Ft(this.up,1)),t.setIndex(this.idx),t.computeBoundingSphere(),t}}function C1(){const r=new fe(.05,.24,sr,8,1,!0);return r.translate(0,sr/2,0),r}function P1(r,t){const e=new wf,n=.7,i=t?.46:.36,s=new E(0,1,0);for(let a=n;a<sr-.35;a+=i*(.85+r()*.3)){const l=(a-n)/(sr-n),c=.32+2.5*Math.pow(1-l,1.05),h=5+Math.floor(r()*3),u=r()*Math.PI*2,f=new E(0,a,0);for(let d=0;d<h;d++){const g=u+d*Math.PI*2/h+(r()-.5)*.5,v=-(.12+.5*(1-l))+(r()-.5)*.16,p=c*(.85+r()*.3),m=new E(Math.cos(v)*Math.cos(g),Math.sin(v),Math.cos(v)*Math.sin(g)),_=new E(-Math.sin(g),0,Math.cos(g)),x=new E().crossVectors(_,m).normalize(),M=f.clone().addScaledVector(m,.06);e.add(M,m,_,p,Math.max(.28,p*.55),f),e.add(M,m,x,p*.92,Math.max(.22,p*.38),f)}}const o=new E(0,sr-.9,0);return e.add(o,s,new E(1,0,0),1.05,.5,o),e.add(o,s,new E(0,0,1),1.05,.5,o),e.build()}function I1(r,t){const e=[],n=new fe(.12,.34,Qr-.4,9,1,!0);n.translate(0,(Qr-.4)/2,0),e.push(n);const i=new wf,s=(l,c)=>{const h=r()*Math.PI;for(let f=0;f<3;f++){const d=h+f*Math.PI/3,g=new E(Math.cos(d),0,Math.sin(d)),v=l.clone().addScaledVector(new E(0,1,0),-c/2);i.add(v,new E(0,1,0),g,c,c,new E(0,l.y,0))}const u=l.clone().add(new E(-c*.55,.05,0));i.add(u,new E(1,0,0),new E(0,0,1),c*1.1,c*1.1,new E(0,l.y,0))},o=t?8:10+Math.floor(r()*4),a=t?[.55,.95]:[.4,.7,.95];for(let l=0;l<o;l++){const c=9.6+l/o*5.4+(r()-.5)*.4,h=l*2.39996+(r()-.5)*.6,u=.3+r()*.55,f=(2.5-(c-9.6)*.3)*(.75+r()*.4),d=new E(Math.cos(u)*Math.cos(h),Math.sin(u),Math.cos(u)*Math.sin(h)),g=new E(0,c,0);g.clone().addScaledVector(d,f);const v=new fe(.03,.07,f,5,1,!0);v.translate(0,f/2,0),v.applyQuaternion(new be().setFromUnitVectors(new E(0,1,0),d)),v.translate(g.x,g.y,g.z);const p=v.attributes.uv;for(let m=0;m<p.count;m++)p.setY(m,.88+p.getY(m)*.1);e.push(v);for(const m of a)s(g.clone().addScaledVector(d,f*m),1.35+r()*.6)}for(let l=0;l<4;l++){const c=l*Math.PI/2+r();s(new E(Math.cos(c)*.7,Qr-.9+r()*.6,Math.sin(c)*.7),1.7)}return s(new E(0,Qr-.1,0),1.5),{trunk:Bn(e),cards:i.build()}}function tu(r,t=16777215){const e=new bo({map:r,color:t,alphaTest:.4,side:Ee});return e.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.9, 0.96), snow);`)},e}function cc(r,t){const e=document.createElement("canvas");return e.width=r,e.height=t,[e,e.getContext("2d")]}function hc(r,t=!0){const e=new On(r);return t&&(e.colorSpace=ge),e.anisotropy=4,e}function L1(){const[e,n]=cc(256,128),i=mr(11),s=["#1a3022","#1f3828","#24412d","#2a4933","#30523a"],o=["#3e6847","#47744f"];n.lineCap="round";const a=(h,u,f,d,g)=>{n.strokeStyle=g,n.lineWidth=1.7,n.beginPath(),n.moveTo(h,u),n.lineTo(h+Math.cos(f)*d,u+Math.sin(f)*d),n.stroke()},l=(h,u,f,d,g)=>{n.strokeStyle="#4a3828",n.lineWidth=1.6,n.beginPath(),n.moveTo(h,u),n.lineTo(h+Math.cos(f)*d,u+Math.sin(f)*d),n.stroke();const v=Math.max(2,Math.floor(d/2.1));for(let p=0;p<=v;p++){const m=p/v,_=h+Math.cos(f)*d*m,x=u+Math.sin(f)*d*m;for(let M=0;M<g;M++){const D=M%2?1:-1,A=f+D*(.75+i()*.7),C=m>.82&&i()<.6?o[Math.floor(i()*o.length)]:s[Math.floor(i()*s.length)];a(_,x,A,4.5+i()*4,C)}}},c=128/2;for(let h=12;h<238;h+=10+i()*6){const u=h/256,f=(128/2-7)*Math.pow(Math.sin(Math.PI*Math.min(1,.12+u*.95)),.7);for(const d of[-1,1]){const g=d*(.65+i()*.25),v=f/Math.sin(Math.abs(g))*(.6+i()*.4);l(h,c+(i()-.5)*2,g,v,2)}}return l(2,c,-.01,246,3),hc(e)}function D1(){const[t,e]=cc(128,128),n=mr(23),i=["#26412f","#2c4a37","#34553f","#3b5e47","#21392a"];e.lineCap="round";for(let s=0;s<470;s++){const o=n()*Math.PI*2,a=18+n()*40,l=(n()-.5)*.5,c=128/2+Math.cos(o)*3,h=128/2+Math.sin(o)*3;e.strokeStyle=i[Math.floor(n()*i.length)],e.lineWidth=1.5,e.beginPath(),e.moveTo(c,h),e.quadraticCurveTo(128/2+Math.cos(o+l)*a*.6,128/2+Math.sin(o+l)*a*.6,128/2+Math.cos(o+l*1.6)*a,128/2+Math.sin(o+l*1.6)*a),e.stroke()}return e.fillStyle="#5a3d27",e.beginPath(),e.arc(128/2,128/2,3,0,Math.PI*2),e.fill(),hc(t)}function eu(r){const e=r==="pine"?512:256,[n,i]=cc(64,e),s=mr(r==="pine"?31:37);if(r==="spruce"){i.fillStyle="#3b322b",i.fillRect(0,0,64,e);for(let a=0;a<420;a++)i.fillStyle=s()<.5?"#29221d":"#4b4138",i.fillRect(s()*64,s()*e,1+s()*2,6+s()*30)}else{const a=i.createLinearGradient(0,0,0,e);a.addColorStop(0,"#c27542"),a.addColorStop(.4,"#b4683b"),a.addColorStop(.55,"#6e4a35"),a.addColorStop(.7,"#4c3c31"),a.addColorStop(1,"#3f332b"),i.fillStyle=a,i.fillRect(0,0,64,e);for(let l=0;l<500;l++){const c=s()*e,h=c<e*.5;i.fillStyle=h?s()<.5?"#d9935e":"#8f4f2b":s()<.6?"#251c17":"#5b4a3d",h?i.fillRect(s()*64,c,3+s()*7,2+s()*4):i.fillRect(s()*64,c,1+s()*2,8+s()*26)}}const o=hc(n);return o.wrapS=on,o.wrapT=on,o.repeat.set(2,r==="spruce"?4:1),o}function bf(r){return new ln({side:Je,depthWrite:!1,fog:!1,uniforms:{top:{value:new Mt(r.top)},mid:{value:new Mt(r.mid)},horizon:{value:new Mt(r.horizon)}},vertexShader:`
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
      }`})}function U1(r,t){const e=new ku;e.add(new Ut(new rn(50,32,16),bf(t)));const n=new Ut(new ec(60,32).rotateX(-Math.PI/2),new gn({color:10397360}));n.position.y=-1.6,e.add(n);const i=new Ut(new fe(45,45,9,32,1,!0),new gn({color:1844769,side:Je}));i.position.y=2.5,e.add(i);const s=new vl(r),o=s.fromScene(e,.02,.1,120);return s.dispose(),o.texture}const rr=1.05,q=rr,$t=q+3.6,Pe=6;class Co{constructor(){this.parts=new Map}add(t,e,n,i){let s=this.parts.get(t);s||(s={geos:[],solid:!1,shadow:!1},this.parts.set(t,s)),s.geos.push(e.index?e.toNonIndexed():e),s.solid||(s.solid=n),s.shadow||(s.shadow=i)}flush(t,e,n,i){for(const[s,o]of this.parts){const a=Bn(o.geos);if(!a)continue;a.computeBoundingSphere();const l=new Ut(a,s);l.castShadow=i&&o.shadow,l.receiveShadow=!0,e!==null&&l.layers.set(e),t.add(l),o.solid&&n.push(l)}}}function N1(r){const t=new Ue,e=new Ue,n=[],i=[],s=new Co,o=new Co,a=F1(r),l=(S,y,P,V,G,J,tt,j,it={})=>{const et=new Ot(V-P,J-G,j-tt);et.translate((P+V)/2,(G+J)/2,(tt+j)/2),it.uv&&ni(et,new E,it.uv,it.rotateUV),S.add(y,et,it.solid??!!it.collide,it.shadow??!0),it.collide&&n.push({minX:P,maxX:V,minY:G,maxY:J,minZ:tt,maxZ:j})},c=(S,y,P,V=!1)=>S.add(y,P,V,!0),h=(S,y,P,V,G,J,tt,j)=>{const it=new sn(P,V);it.rotateY({s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2}[j]),it.translate(G,J,tt),S.add(y,it,!1,!1)},u=(S,y,P,V,G,J,tt,j=10)=>{const it=new fe(P,P,V,j);it.translate(G,J+V/2,tt),S.add(y,it,!1,!0)},f={collide:!0};l(s,a.plinth,-12.75,-7.3,0,q,-31.2,-23.7,{...f,uv:3}),l(s,a.plinth,-7.5,4.95,0,q,-41.8,-27,{...f,uv:3}),l(s,a.plinth,-11.3,-8.7,0,q,-23.7,-22.7,{...f,uv:3}),l(s,a.shell,-12.75,-11.3,0,Pe,-23.7,-23.5,f),l(s,a.shell,-8.7,-7.5,0,Pe,-23.7,-23.5,f),l(s,a.shell,-11.3,-8.7,q+2.6,Pe,-23.7,-23.5,f),l(s,a.shell,-12.75,-12.55,0,Pe,-31.2,-23.7,f),l(s,a.shell,-12.75,-7.3,0,Pe,-31.2,-31,f),l(s,a.shell,-7.5,-7.3,0,Pe,-31,-30.6,f),l(s,a.shell,-7.5,-7.3,0,Pe,-27.6,-27,f),l(s,a.shell,-7.5,-7.3,q+2.8,Pe,-30.6,-27.6,f),l(s,a.shell,-7.5,-7.3,0,Pe,-41.8,-31,f);for(const[S,y]of[[-7.5,-6.4],[-3.4,.5],[3.5,4.95]])l(s,a.shell,S,y,0,Pe,-41.8,-41.6,f);for(const[S,y]of[[-6.4,-3.4],[.5,3.5]]){l(s,a.shell,S,y,0,q+.9,-41.8,-41.6,f),l(s,a.shell,S,y,q+2.7,Pe,-41.8,-41.6,f),l(s,a.glass,S,y,q+.9,q+2.7,-41.72,-41.68,{collide:!0,shadow:!1});for(const P of[S,(S+y)/2,y])l(s,a.frame,P-.03,P+.03,q+.9,q+2.7,-41.76,-41.64)}l(s,a.shell,4.75,4.95,0,Pe,-41.8,-35.1,f),l(s,a.shell,4.75,4.95,0,Pe,-32.4,-27.2,f),l(s,a.shell,4.75,4.95,q+2.6,Pe,-35.1,-32.4,f),l(s,a.glass,-2.95,4.75,q,$t,-27.12,-27.08,{collide:!0,solid:!0,shadow:!1}),n.push({minX:-2.95,maxX:4.75,minY:q,maxY:Pe,minZ:-27.2,maxZ:-27});for(let S=0;S<=5;S++){const y=-2.95+S*7.7/5;l(s,a.frame,y-.045,y+.045,q,$t,-27.2,-27)}l(s,a.frame,-2.95,4.75,$t-.06,$t,-27.2,-27),l(s,a.frame,-2.95,4.75,q,q+.07,-27.2,-27),l(s,a.shell,-2.95,4.75,$t,Pe,-27.2,-27),l(s,a.roof,-7.7,5.15,Pe,Pe+.5,-42,-26.5),l(s,a.snow,-7.6,5.05,Pe+.5,Pe+.62,-41.9,-26.6,{uv:2,shadow:!1}),l(s,a.black,-13.05,-12.15,q,q+2.05,-22.7,-22,f),h(s,a.coffee,.72,1.45,-12.6,q+1.22,-21.995,"s"),l(s,a.bin,-8.45,-7.55,q,q+1,-22.65,-22.05,f),l(s,a.black,-8.43,-8.02,q+1,q+1.06,-22.63,-22.07),l(s,a.black,-7.98,-7.57,q+1,q+1.06,-22.63,-22.07);const d={uv:1.2,shadow:!1,solid:!0};l(o,a.floor,-12.55,-7.3,q,q+.004,-31,-23.7,d),l(o,a.floor,-7.3,4.75,q,q+.004,-41.6,-27,d),l(o,a.floor,-11.3,-8.7,q,q+.004,-23.7,-22.7,d);const g={solid:!0,shadow:!1};l(o,a.ceiling,-12.55,-7.5,$t,$t+.1,-26.75,-23.7,g),l(o,a.ceiling,-12.55,-7.3,$t,$t+.1,-31,-26.95,g),l(o,a.ceiling,-7.3,4.75,$t,$t+.1,-37.1,-27,g),l(o,a.ceiling,-7.3,4.75,$t,$t+.1,-41.6,-37.3,g);const v={collide:!0,shadow:!1},p={collide:!0,uv:1.2,shadow:!1};l(o,a.oak,-12.55,-9.6,q,$t,-26.95,-26.75,p),l(o,a.oak,-9.6,-7.5,q+2.6,$t,-26.95,-26.75,p);const m={uv:1.2,shadow:!1,solid:!1};l(o,a.oak,-12.55,-12.53,q,$t,-26.75,-23.7,m),l(o,a.oak,-12.53,-11.3,q,$t,-23.72,-23.7,m),l(o,a.oak,-8.7,-7.5,q,$t,-23.72,-23.7,m),l(o,a.oak,-11.3,-8.7,q+2.6,$t,-23.72,-23.7,m),l(o,a.oak,-7.52,-7.5,q,$t,-26.75,-23.7,m),Ys(o,a,n,-12.55,-12,-26.6,-24.3,"e"),Ys(o,a,n,-12,-9.75,-26.75,-26.2,"s"),to(o,a,-11.3,-23.7,1.3,"south-west"),to(o,a,-8.7,-23.7,1.3,"south-east"),l(o,a.rubber,-11.2,-8.8,q,q+.012,-25,-23.75,{shadow:!1}),h(o,a.plan,.55,.42,-11.1,q+1.45,-26.74,"s"),h(o,a.plan,.55,.42,-10.3,q+1.45,-26.74,"s");for(const S of[-11.3,-9.2])l(o,a.lens,S-.25,S+.25,$t-.02,$t,-25.45,-24.95,{shadow:!1});l(o,a.stone,-11,-10.2,q,q+1.05,-30.7,-27.3,v),l(o,a.oak,-11.05,-10.15,q+1.05,q+1.1,-30.75,-27.25,{uv:1.2,shadow:!1,solid:!0}),l(o,a.oak,-10.8,-10.6,q,q+2.9,-30.9,-30.75,{collide:!0,uv:1.2,shadow:!1}),l(o,a.oak,-10.8,-10.6,q,q+2.9,-27.25,-27.1,{collide:!0,uv:1.2,shadow:!1}),l(o,a.oak,-10.8,-10.6,q+2.5,q+2.9,-30.9,-27.1,{uv:1.2,shadow:!1}),h(o,a.cloak,3,.34,-10.59,q+2.7,-29,"e");const _=new fe(.02,.02,3.3,8).rotateX(Math.PI/2);_.translate(-11.8,q+2,-29),c(o,a.steel,_);for(const S of[-30.6,-27.4])u(o,a.steel,.02,2,-11.8,q,S,8);for(let S=0;S<14;S++){const y=-30.45+S*.22;l(o,S%3===1?a.coat2:a.coat,-12.05,-11.55,q+.95+S%2*.08,q+1.98,y-.05,y+.05,{shadow:!1})}Ys(o,a,n,-10,-7.9,-31,-30.45,"s");for(const S of[-30.2,-28.6])l(o,a.lens,-9.3,-8.8,$t-.02,$t,S-.25,S+.25,{shadow:!1});Ys(o,a,n,-7,-3.4,-27.55,-27,"n"),Ys(o,a,n,-7.3,-6.75,-36.2,-34,"e"),l(o,a.oak,-6.05,-5.65,q,$t,-33.2,-32.8,p);for(const S of[-28.9,-30.5]){const y=[-5,-3.5,-2];for(const P of y)u(o,a.steel,.16,.04,P,q,S,16),u(o,a.steel,.03,.92,P,q+.04,S,8),u(o,a.steel,.05,.05,P,q+.96,S,10);l(o,a.belt,y[0],y[2],q+.84,q+.9,S-.006,S+.006,{shadow:!1})}l(o,a.stone,-1.3,-.2,q,q+1.05,-28.6,-27.25,v),l(o,a.oak,-1.35,-.15,q+1.05,q+1.1,-28.65,-27.2,{uv:1.2,shadow:!1}),l(o,a.white,-.95,-.6,q+1.1,q+1.32,-28.2,-27.95,{shadow:!1}),h(o,a.cashSign,.36,.27,-1.05,q+1.27,-27.75,"w");for(const S of[-30.7,-32.8]){l(o,a.steel,-1,-.1,q,q+1,S,S+.3,v),l(o,a.black,-.75,-.35,q+1,q+1.08,S+.05,S+.25,{shadow:!1});const y=new fe(.06,.06,.08,12).rotateX(Math.PI/2);y.translate(-.55,q+.85,S+.34),c(o,a.steel,y);const P=new fe(.022,.022,.55,8).rotateX(Math.PI/2);P.translate(-.55,q+.85,S+.3+.32),c(o,a.steel,P)}l(o,a.stone,-1.4,-.1,q,q+1.05,-35.3,-32.8,v),l(o,a.oak,-1.45,-.05,q+1.05,q+1.1,-35.35,-32.75,{uv:1.2,shadow:!1});for(const S of[-33.4,-34.6])l(o,a.black,-.9,-.85,q+1.1,q+1.45,S-.15,S+.15,{shadow:!1}),h(o,a.price,.26,.3,-.905,q+1.28,S,"w");l(o,a.glass,-.75,-.65,q,q+2.2,-37.1,-35.3,{collide:!0,shadow:!1}),l(o,a.steel,-.76,-.64,q+2.2,q+2.24,-37.1,-35.3),nu(o,a,n,.5,.9,-35.2,-32.9,2.3);for(let S=0;S<3;S++){const y=-33.05-S*1.08;l(o,a.black,-1.58,-1.52,q+2.18,q+2.82,y-.52,y+.52,{shadow:!1}),h(o,a.price,1,.6,-1.585,q+2.5,y,"w");for(const P of[-.4,.4])u(o,a.black,.008,$t-(q+2.82),-1.55,q+2.82,y+P,4)}nu(o,a,n,2,2.5,-33.4,-30.9,2.6),l(o,a.oak,2.5,2.7,q,$t,-34.7,-29.7,p);for(const S of[-31.1,-33.7])l(o,a.white,2.75,3.1,q,q+.95,S-.17,S+.17,{collide:!0,shadow:!1}),l(o,a.white,2.72,2.84,q+.9,q+2,S-.31,S+.31,{shadow:!1}),h(o,a.kiosk,.5,.86,2.845,q+1.5,S,"e"),l(o,a.black,2.84,2.95,q+1,q+1.12,S+.12,S+.26,{shadow:!1});l(o,a.black,2.7,4.75,q,q+.006,-27.75,-27.35,{shadow:!1}),to(o,a,4.95,-32.4,1.35,"east-north"),to(o,a,4.95,-35.1,1.35,"east-south");for(const[S,y]of[[-7.3,-6.6],[-4.8,-.2],[1.6,4.75]])l(o,a.wall,S,y,q,$t,-37.3,-37.1,v);for(const[S,y]of[[-6.6,-4.8],[-.2,1.6]])l(o,a.wall,S,y,q+2.4,$t,-37.3,-37.1,{shadow:!1});l(o,a.wallLight,-1,-.8,q,$t,-41.6,-37.3,v);const x={collide:!0,uv:2,shadow:!1};l(o,a.lockers,-7.3,-6.8,q,q+1.95,-41.5,-37.5,x),l(o,a.lockers,-1.5,-1,q,q+1.95,-41.5,-37.5,x),l(o,a.lockers,4.25,4.75,q,q+1.95,-41.5,-37.5,x),l(o,a.lockers,-.8,-.3,q,q+1.95,-41.5,-37.5,x);for(const[S,y]of[[-4.9,-3.4],[1.2,2.7]]){l(o,a.oak,S,y,q+.38,q+.45,-40.9,-38.4,{collide:!1,uv:1.2,shadow:!1,solid:!0}),n.push({minX:S,maxX:y,minY:q,maxY:q+.45,minZ:-40.9,maxZ:-38.4});for(const P of[-40.75,-38.55])l(o,a.black,S+.1,y-.1,q,q+.38,P-.03,P+.03,{shadow:!1})}for(const[S,y]of[[-4.2,-39.4],[1.9,-39.4]])l(o,a.lens,S-.3,S+.3,$t-.02,$t,y-.3,y+.3,{shadow:!1});const M=[];for(const S of[-6.2,-4.4,-2.6])for(const y of[-28.4,-30.5,-32.6,-34.7])M.push([S,y]);M.push([-9.6,-28.3],[-8.4,-29.9],[-9.9,-30.2]),M.forEach(([S,y],P)=>{const V=q+2.72+P*37%5*.08,G=new Ns(.82,.24,28,1,!0);G.translate(S,V,y),c(o,a.paper,G);const J=new fe(.012,.012,.62,6);J.translate(S,V-.2,y),c(o,a.black,J),u(o,a.black,.004,$t-(V+.12),S,V+.12,y,4)});let D=7;const A=()=>(D=D*16807%2147483647)/2147483647,C=[];for(const S of[-7,-5.3,-3.5,-1.8])for(const y of[-27.9,-29.6,-31.6,-33.7,-35.9])C.push([S,y]);C.push([-12,-28.1],[-8,-28],[-11.6,-30.6],[-8.2,-30.4]);for(const[S,y]of C){const P=.9+A()*.75,V=new sn(.12,P);V.rotateY(A()*Math.PI),V.translate(S+(A()-.5)*.5,$t-.03-P/2,y+(A()-.5)*.5),o.add(a.red,V,!1,!1)}const N=[[-29.2,-7,4.4],[-32.4,-7,4.4],[-35.6,-7,4.4]];for(const[S,y,P]of N){l(o,a.black,y,P,$t-.045,$t,S-.025,S+.025,{shadow:!1});for(let V=y+.6;V<P;V+=1.4)u(o,a.black,.045,.14,V,$t-.2,S,10),u(o,a.lens,.036,.008,V,$t-.208,S,10)}return l(o,a.black,-9,-8.95,$t-.045,$t,-30.6,-27.3,{shadow:!1}),s.flush(t,null,i,!0),o.flush(e,Vo,i,!1),{shell:t,inside:e,colliders:n,raycastTargets:i}}function Ys(r,t,e,n,i,s,o,a){const l=(h,u,f,d,g,v)=>{const p=new Ot(u-h,d-f,v-g);p.translate((h+u)/2,(f+d)/2,(g+v)/2),r.add(t.upholstery,p,!0,!1)};l(n,i,q,q+.45,s,o);const c=.14;a==="e"&&l(n,n+c,q+.45,q+.92,s,o),a==="w"&&l(i-c,i,q+.45,q+.92,s,o),a==="s"&&l(n,i,q+.45,q+.92,s,s+c),a==="n"&&l(n,i,q+.45,q+.92,o-c,o),e.push({minX:n,maxX:i,minY:q,maxY:q+.45,minZ:s,maxZ:o})}function to(r,t,e,n,i,s){const o=s==="south-west"||s==="south-east"?[0,-1]:[1,0],a={"south-west":[.05,0],"south-east":[-.05,0],"east-north":[0,-.05],"east-south":[0,.05]}[s],l=e+a[0]+o[0]*i/2,c=n+a[1]+o[1]*i/2,h=o[0]!==0,u=(p,m,_,x,M)=>{const D=new Ot(h?m:x,_,h?x:m);D.translate(l,M+_/2,c),r.add(p,D,!1,!1)};u(t.frame,i,.08,.06,q),u(t.frame,i,.08,.06,q+2.52);const f=p=>{const m=new Ot(h?.07:.06,2.6,h?.06:.07);m.translate(l+(h?p:0),q+1.3,c+(h?0:p)),r.add(t.frame,m,!1,!1)};f(-i/2+.035),f(i/2-.035),u(t.glass,i-.1,2.44,.02,q+.08);const d=l+o[0]*(i/2-.15),g=c+o[1]*(i/2-.15),v=new fe(.016,.016,1,6);v.translate(d+(h?0:.07),q+1.15,g+(h?.07:0)),r.add(t.steel,v,!1,!1)}function nu(r,t,e,n,i,s,o,a,l){const c=(v,p,m,_,x,M,D)=>{const A=new Ot(m-p,x-_,D-M);A.translate((p+m)/2,(_+x)/2,(M+D)/2),r.add(v,A,v===t.white,!1)},h=[i-.06,i],u=n;c(t.backlit,h[0],h[1],q,q+a,s,o),c(t.white,n,i,q,q+.12,s,o),c(t.white,n,i,q+a-.06,q+a,s,o),c(t.white,n,i,q,q+a,s,s+.06),c(t.white,n,i,q,q+a,o-.06,o);const f=Math.max(2,Math.round((o-s)/.85));for(let v=1;v<f;v++){const p=s+(o-s)*v/f;c(t.white,n,i,q,q+a,p-.025,p+.025)}const d=[.62,1.12,1.62,2.08].filter(v=>v<a-.2),g=[h[0]-.02,h[0]];for(const v of d){c(t.white,n,i,q+v,q+v+.03,s,o),c(t.glow,g[0],g[1],q+v+.03,q+v+.38,s+.1,o-.1);for(let p=0;p<f*2;p++){const m=s+(o-s)*(p+.5)/(f*2),_=[t.prodBlack,t.prodWhite,t.prodBlack,t.prodOrange][(p+Math.round(v*10))%4],x=[u+.08,u+.3];c(_,x[0],x[1],q+v+.03,q+v+.2+p%3*.06,m-.09,m+.09)}}e.push({minX:n,maxX:i,minY:q,maxY:q+a,minZ:s,maxZ:o})}function F1(r){const t=(n,i=.8,s={})=>new Yt({color:n,roughness:i,...s}),e=(n,i=1.05)=>new Yt({map:n,emissiveMap:n,emissive:16777215,emissiveIntensity:i,roughness:.35});return{shell:t(2764341,.85),plinth:r.material("tiles",8159367),roof:t(1711135,.9),snow:r.material("snow"),glass:r.clearGlass(),frame:r.frameMetal(),steel:r.steel(),floor:new Yt({map:Tf(),roughness:.3,emissive:2760726}),oak:new Yt({map:Ef(),roughness:.72,emissive:1970697}),wall:t(2895927,.85),wallLight:t(13618115,.85,{emissive:1841170}),ceiling:t(1382171,.95),white:t(15526628,.5,{emissive:2367514}),backlit:t(16773596,.5,{emissive:16763274,emissiveIntensity:1}),stone:t(9276037,.6,{emissive:1315085}),upholstery:t(14207405,.95,{emissive:3023896}),coat:t(2303789,.9),coat2:t(4997174,.9),black:t(1118999,.6),glow:t(16770237,.6,{emissive:16760436,emissiveIntensity:1.7}),lens:t(16774630,.5,{emissive:16773336,emissiveIntensity:2.2}),red:t(11738410,.75,{side:Ee}),paper:(()=>{const n=B1();return new Yt({map:n,emissiveMap:n,emissive:16777215,emissiveIntensity:.55,roughness:.9,side:Ee})})(),belt:t(1916796,.7),lockers:new Yt({map:O1(),roughness:.5,metalness:.2}),bin:t(5990260,.5,{metalness:.3}),rubber:t(2040357,.95),prodBlack:t(1776929,.7),prodWhite:t(15921386,.6),prodOrange:t(14051883,.6),price:e(k1()),kiosk:e(z1(),.95),coffee:e(H1(),.9),cashSign:e(W1(),.6),cloak:new Yt({map:V1(),roughness:.6}),plan:new Yt({map:G1(),roughness:.7})}}function he(r,t){const e=document.createElement("canvas");return e.width=r,e.height=t,[e,e.getContext("2d")]}function ue(r,t=!1){const e=new On(r);return e.colorSpace=ge,e.anisotropy=8,t&&(e.wrapS=e.wrapT=on),e}function kn(r){let t=r>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function Tf(){const[t,e]=he(512,512),n=kn(3);e.fillStyle="#d7d2c9",e.fillRect(0,0,512,512);for(let i=0;i<1400;i++)e.fillStyle=n()<.5?"rgba(255,255,255,0.05)":"rgba(120,110,95,0.04)",e.beginPath(),e.ellipse(n()*512,n()*512,4+n()*22,3+n()*14,n()*Math.PI,0,Math.PI*2),e.fill();return e.fillStyle="#b5aea3",e.fillRect(0,0,2,512),e.fillRect(512/2-1,0,2,512),e.fillRect(0,0,512/2,2),e.fillRect(512/2,512/2-1,512/2,2),ue(t,!0)}function Ef(){const[t,e]=he(512,512),n=kn(17),i=["#c09264","#b5895b","#c79b6c","#b98d60"],s=512/4;for(let o=0;o<4;o++){e.fillStyle=i[o],e.fillRect(o*s,0,s,512);for(let a=0;a<46;a++){const l=o*s+n()*s;e.strokeStyle=n()<.6?`rgba(110,70,35,${.08+n()*.12})`:`rgba(255,235,200,${.06+n()*.08})`,e.lineWidth=.6+n()*1.6,e.beginPath(),e.moveTo(l,0);for(let c=0;c<=512;c+=32)e.lineTo(l+Math.sin(c*.02+a)*2.5+(n()-.5)*1.2,c);e.stroke()}e.fillStyle="rgba(70,45,25,0.55)",e.fillRect(o*s,0,2,512)}return ue(t,!0)}function O1(){const[t,e]=he(512,512),n=512/4;for(let i=0;i<4;i++)for(let s=0;s<4;s++){const o=i*n,a=s*n;e.fillStyle="#3f5d7c",e.fillRect(o,a,n,n),e.fillStyle="#56779a",e.fillRect(o+4,a+4,n-8,6),e.strokeStyle="#263a52",e.lineWidth=4,e.strokeRect(o+2,a+2,n-4,n-4),e.fillStyle="#c9d2dc",e.fillRect(o+n/2-14,a+18,28,12),e.fillStyle="#1b2633",e.beginPath(),e.arc(o+n-22,a+n/2,6,0,Math.PI*2),e.fill()}return ue(t,!0)}function B1(){const[r,t]=he(256,64),e=t.createLinearGradient(0,0,0,64);e.addColorStop(0,"#f6f2ea"),e.addColorStop(1,"#e8e1d3"),t.fillStyle=e,t.fillRect(0,0,256,64),t.fillStyle="#cfc6b5";for(let n=0;n<16;n++)t.fillRect(n*16,0,2,64);return ue(r)}function k1(){const[r,t]=he(512,300),e=t.createLinearGradient(0,0,0,300);e.addColorStop(0,"#16345a"),e.addColorStop(1,"#0d2440"),t.fillStyle=e,t.fillRect(0,0,512,300),t.fillStyle="#ffffff",t.font="bold 40px Arial",t.fillText("ТАРИФЫ",28,58),t.fillStyle="#e0484f",t.fillRect(28,72,120,5);for(let n=0;n<6;n++){const i=104+n*31;t.fillStyle="rgba(220,232,245,0.85)",t.fillRect(28,i,220+n*53%90,12),t.fillStyle="rgba(255,214,120,0.9)",t.fillRect(400,i,70,12)}return ue(r)}function z1(){const[r,t]=he(256,440);t.fillStyle="#f7f8fa",t.fillRect(0,0,256,440),t.fillStyle="#2b6aa3";for(const e of[-.55,0,.55])t.save(),t.translate(128,150),t.rotate(e),t.beginPath(),t.ellipse(0,-38,13,38,0,0,Math.PI*2),t.fill(),t.restore();return t.fillStyle="#1f4f7a",t.font="24px Arial",t.textAlign="center",t.fillText("Баден Баден",128,228),t.fillText("Уктус",128,258),t.fillStyle="#2b6aa3",t.fillRect(48,360,160,40),t.fillStyle="#ffffff",t.font="bold 18px Arial",t.fillText("НАЧАТЬ",128,387),ue(r)}function H1(){const[r,t]=he(256,512);t.fillStyle="#1b1c20",t.fillRect(0,0,256,512),t.fillStyle="#f4f4f4",t.font="bold 66px Arial",t.fillText("КОФЕ",24,100),t.font="30px Arial",t.fillText("с собой",30,145);for(const[e,n]of[[50,220],[140,260]])t.fillStyle="#f2f2f2",t.fillRect(e,n,62,92),t.fillStyle="#d23a3a",t.fillRect(e,n+28,62,22);return t.fillStyle="#2a2c31",t.fillRect(24,400,208,86),ue(r)}function V1(){const[r,t]=he(512,64);return t.fillStyle="#2a2522",t.fillRect(0,0,512,64),t.fillStyle="#f3efe8",t.font="34px Arial",t.textAlign="center",t.fillText("Гардероб   Cloakroom",256,44),ue(r)}function G1(){const[r,t]=he(256,192);return t.fillStyle="#f2c230",t.fillRect(0,0,256,192),t.fillStyle="#fbfaf5",t.fillRect(12,12,232,168),t.strokeStyle="#7d7d7d",t.lineWidth=3,t.strokeRect(36,40,150,110),t.beginPath(),t.moveTo(110,40),t.lineTo(110,150),t.moveTo(36,95),t.lineTo(186,95),t.stroke(),t.fillStyle="#3aa655",t.fillRect(186,110,30,16),t.fillStyle="#d23a3a",t.beginPath(),t.arc(70,120,6,0,Math.PI*2),t.fill(),ue(r)}function W1(){const[r,t]=he(256,192);return t.fillStyle="#2f5d9a",t.fillRect(0,0,256,192),t.fillStyle="#ffffff",t.font="bold 30px Arial",t.textAlign="center",t.fillText("КАССА",128,78),t.fillText("НЕ РАБОТАЕТ",128,118),ue(r)}const L=rr,_e=L+3.6,te=L+4.4,Be=6,Fi=2.3,eo=1.95,Gt={x0:34.4,z0:-33.2,z1:-29.6},ce=-41.8,wn=-26.95,ze=[24.69,-15.5],Un=[39.51,-26.26],He=[38.18,-29.3],pn=[34.95,-37],Ls=[34.58,-38.19],Wi=[33.65,-40.15],ke=[39.95,-42.26],Ie=[36.06,-51.89],De=[26.06,-47.74],uc=[26.06,ce],xi=Rf(He,pn,Gt.z1),gs=Rf(He,pn,Gt.z0),Af=[[4.95,wn],[16.62,wn],[16.62,-15.5],ze,Un,He,pn,Ls,Wi,ke,Ie,De,uc,[4.95,ce]],Na=[[4.95,wn],[16.62,wn],[16.62,-15.5],ze,Un,He,xi,[Gt.x0,Gt.z1],[Gt.x0,Gt.z0],gs,pn,Ls,Wi,ke,Ie,De,uc,[4.95,ce]],iu=Af.map(([r,t])=>[r===4.95?5.15:r,t]),X1=[[4.95,wn],[16.62,wn],[16.62,-25.74],[24.76,-25.74],[24.76,-29.04],[30.3,-29.04],[30.3,ce],[4.95,ce]],Y1=[[16.62,-15.5],ze,Un,He,pn,Ls,Wi,[31.6,ce],[30.3,ce],[30.3,-29.04],[24.76,-29.04],[24.76,-25.74],[16.62,-25.74]],q1=[uc,[31.6,ce],Wi,ke,Ie,De];function Rf(r,t,e){const n=(e-r[1])/(t[1]-r[1]);return[r[0]+n*(t[0]-r[0]),e]}function j1(r){const t=new Ue,e=new Ue,n=[],i=[],s=new Co,o=new Co,a=ty(r),l=kn(505),c=(T,I,F,k,O,B)=>{n.push({minX:Math.min(T,I),maxX:Math.max(T,I),minY:F,maxY:k,minZ:Math.min(O,B),maxZ:Math.max(O,B)})},h=(T,I,F,k,O,B,W,nt,w={})=>{const Y=Math.min(F,k),Z=Math.max(F,k),rt=Math.min(W,nt),st=Math.max(W,nt),_t=new Ot(Z-Y,B-O,st-rt);_t.translate((Y+Z)/2,(O+B)/2,(rt+st)/2),w.uv&&ni(_t,new E,w.uv,w.rotateUV),T.add(I,_t,w.solid??!!w.collide,w.shadow??!0),w.collide&&c(Y,Z,O,B,rt,st)},u=(T,I,F,k,O,B,W,nt={})=>{const w=k[0]-F[0],Y=k[1]-F[1],Z=Math.hypot(w,Y);if(Z<1e-4)return;const rt=new Ot(Z,B-O,W);rt.rotateY(-Math.atan2(Y,w)),rt.translate((F[0]+k[0])/2,(O+B)/2,(F[1]+k[1])/2),nt.uv&&ni(rt,new E,nt.uv,nt.rotateUV),T.add(I,rt,nt.solid??!!nt.collide,nt.shadow??!0),nt.collide&&f(F,k,O,B,W)},f=(T,I,F,k,O)=>{const B=I[0]-T[0],W=I[1]-T[1],w=Math.abs(B)<.001||Math.abs(W)<.001?1:Math.max(1,Math.ceil(Math.hypot(B,W)/.5));for(let Y=0;Y<w;Y++){const Z=[T[0]+B*Y/w,T[1]+W*Y/w],rt=[T[0]+B*(Y+1)/w,T[1]+W*(Y+1)/w];c(Math.min(Z[0],rt[0])-O/2,Math.max(Z[0],rt[0])+O/2,F,k,Math.min(Z[1],rt[1])-O/2,Math.max(Z[1],rt[1])+O/2)}},d=(T,I,F,k,O,B={})=>{const W=new Ti(F.map(([w,Y])=>new ut(w,-Y))),nt=new gr(W,{depth:O-k,bevelEnabled:!1});nt.rotateX(-Math.PI/2),nt.translate(0,k,0),B.uv&&ni(nt,new E,B.uv,B.rotateUV),T.add(I,nt,B.solid??!1,B.shadow??!0)},g=(T,I,F,k,O,B)=>{const W=new Ti(F.map(([w,Y])=>new ut(w,O?-Y:Y))),nt=new Bo(W);nt.rotateX(O?-Math.PI/2:Math.PI/2),nt.translate(0,k,0),B&&ni(nt,new E,B),T.add(I,nt,!0,!1)},v=(T,I,F,k,O,B,W,nt)=>{const w=new sn(F,k);w.rotateY(typeof nt=="number"?nt:{s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2}[nt]),w.translate(O,B,W),T.add(I,w,!1,!1)},p=(T,I,F,k,O,B,W,nt=10)=>{const w=new fe(F,F,k,nt);w.translate(O,B+k/2,W),T.add(I,w,!1,!0)},m=(T,I)=>{const F=new Mt(I),k=T.attributes.position.count,O=new Float32Array(k*3);for(let B=0;B<k;B++)O.set([F.r,F.g,F.b],B*3);return T.setAttribute("color",new Qe(O,3)),T},_=(T,I,F,k,O,B,W)=>{const nt=new Ot(F-I,O-k,W-B);nt.translate((I+F)/2,(k+O)/2,(B+W)/2),o.add(a.painted,m(nt,T),!1,!1)},x=(T,I,F,k,O,B,W,nt,w,Y,Z,rt,st)=>{const _t=st??new Ot(F,k,O);_t.translate(B,W,nt),_t.rotateY(Z),_t.translate(w,0,Y),rt!==void 0&&m(_t,rt),T.add(I,_t,!1,!1)};d(s,a.plinth,Na,0,L,{uv:3});for(const T of Q1(Na,0,L))n.push(T);d(s,a.roof,iu,Be,Be+.5),d(s,a.snow,iu,Be+.5,Be+.62,{uv:2,shadow:!1});const M={uv:r.scale("cladding"),rotateUV:!0};h(s,a.clad,4.95,16.62,L,3.35,-27.2,wn,M),h(s,a.clad,4.95,16.62,4.25,Be,-27.2,wn,M);for(const[T,I]of[[4.95,5.6],[8.6,9.6],[12.6,13.4],[16,16.62]])h(s,a.clad,T,I,3.35,4.25,-27.2,wn,M);for(const[T,I]of[[5.6,8.6],[9.6,12.6],[13.4,16]])J(T,I,3.35,4.25,-27.075);c(4.95,16.62,0,Be,-27.2,wn),h(s,a.clad,16.62,18.64,L,Be,-23.37,-15.5,{...M,collide:!0}),h(s,a.clad,16.62,24.76,L,Be,-25.74,-23.37,{...M,collide:!0}),h(s,a.clad,16.62,16.87,L,Be,wn,-25.74,{...M,collide:!0}),h(s,a.clad,18.64,24.69,L,Be,-15.75,-15.5,{...M,collide:!0}),c(16.62,24.76,0,L,-25.74,-15.5);const D=[[7.2,10.2],[11.4,14.4],[15.6,18.6],[19.8,22.8]];h(s,a.clad,4.95,26.06,L,3.15,ce,ce+.2,M),h(s,a.clad,4.95,26.06,3.95,Be,ce,ce+.2,M);for(const[T,I]of[[4.95,7.2],[10.2,11.4],[14.4,15.6],[18.6,19.8],[22.8,26.06]])h(s,a.clad,T,I,3.15,3.95,ce,ce+.2,M);for(const[T,I]of D)J(T,I,3.15,3.95,ce+.1);c(4.95,26.06,0,Be,ce,ce+.2);for(const T of[5.4,23.4])tt(s,a.doorDark,T,T+1.2,ce-.04,ce,"x");h(s,a.clad,26.06,26.26,L,Be,De[1],ce,{...M,collide:!0}),tt(s,a.doorDark,-43.7,-42.6,26.02,26.06,"z"),u(s,a.clad,Ie,De,L,Be,.25,{...M,collide:!0}),G(ze,Un,te,[[11.2,12.7]]),G(Un,He,te,[[.9,2.3]]),G(He,xi,te),G(xi,gs,te,[],!0),G(gs,pn,te),G(pn,Ls,te,[[.05,1.2]]),G(Ls,Wi,te),G(Wi,ke,te,[[1.76,3.14]]),G(ke,Ie,te),g(o,a.floor,Na,L+.004,!0,1.2),g(o,a.ceilDark,X1,_e,!1),g(o,a.ceilDark,Y1,te,!1),g(o,a.ceilWhite,q1,te,!1,4);const A={collide:!0,uv:1.2,shadow:!1},C={uv:1.2,shadow:!1};h(o,a.brick,4.95,16.62,L,3.35,-27.22,-27.2,C),h(o,a.brick,4.95,16.62,4.25,_e,-27.22,-27.2,C);for(const[T,I]of[[4.95,5.6],[8.6,9.6],[12.6,13.4],[16,16.62]])h(o,a.brick,T,I,3.35,4.25,-27.22,-27.2,C);h(o,a.brick,4.95,4.97,L,_e,-32.4,-27.2,C),h(o,a.brick,4.95,4.97,L+2.6,_e,-35.1,-32.4,C),h(o,a.brick,4.95,4.97,L,_e,-41.6,-35.1,C),h(o,a.brick,16.87,16.89,L,_e,wn,-25.76,C),h(o,a.brick,16.87,23.21,L,_e,-25.76,-25.74,C),h(o,a.brick,7.6,24.95,L,_e,-37.2,-37,A),h(o,a.brick,10.51,10.88,L,_e,-37,-30.7,A),h(o,a.brick,16.54,16.8,L,L+2.2,-36.6,-30.7,A),h(o,a.brick,20.69,21.06,L,_e,-37,-30.52,A),h(o,a.brick,23.21,24.76,L,Be,-30.7,-25.74,A),j(5.5,16.4,-27.75,-27.22,"n"),j(4.97,5.52,-30.6,-27.75,"e"),j(7.54,8,-35.1,-30.9,"e"),j(10.06,10.51,-35.1,-30.9,"w"),j(10.88,11.33,-36.8,-30.9,"e"),j(16.09,16.54,-36.4,-30.9,"w"),j(16.8,17.25,-36.4,-30.9,"e"),j(20.24,20.69,-36.8,-30.9,"w"),j(21.06,21.51,-33.4,-30.9,"e"),j(22.76,23.21,-30.5,-26,"w"),j(17,22.7,-26.31,-25.76,"n"),it(6.7,9.1,-29.15,-28.7),it(12.5,14.95,-29.15,-28.7),it(17.6,21.6,-28,-27.6),it(12.6,13,-35.8,-31.6),it(14.4,14.8,-35.8,-31.6),it(18.55,18.95,-35.8,-31.6),et(9.39,-35.6,_e),h(o,a.tableWhite,21.06,21.66,L,L+.85,-36.6,-33.9,{collide:!0,shadow:!1}),h(o,a.mirror,21.06,21.08,L+1.15,L+2.15,-36.5,-34,{shadow:!1});for(const T of[-34.5,-35.3,-36.1])h(o,a.black,21.25,21.45,L+.85,L+1.05,T-.08,T+.08,{shadow:!1});gt(5.5,23,-29.1,[8.3,14,19.6]),h(o,a.brick,4.97,24.95,L,3.15,-41.6,-41.58,C),h(o,a.brick,4.97,24.95,3.95,_e,-41.6,-41.58,C);for(const[T,I]of[[4.97,7.2],[10.2,11.4],[14.4,15.6],[18.6,19.8],[22.8,24.95]])h(o,a.brick,T,I,3.15,3.95,-41.6,-41.58,C);for(const T of[5.4,23.4])tt(o,a.doorDark,T,T+1.2,-41.58,-41.54,"x");for(const T of[6.6,10,13.4,16.8,20.2,23.6])j(T-.45,T+.45,-41.5,-38.6,"ew");for(const T of[8.3,11.7,15.1,18.5,21.9])it(T-.2,T+.2,-41.2,-38.9);for(let T=8;T+2.4<24.7;T+=2.6)h(o,a.oak,T,T+1,L,L+2.1,-37.26,-37.2,{uv:1.2,shadow:!1}),h(o,a.black,T+.84,T+.9,L+.95,L+1.15,-37.3,-37.26,{shadow:!1}),h(o,a.mirror,T+1.3,T+2.3,L+.6,L+2,-37.22,-37.2,{shadow:!1});gt(5.5,24.5,-38.1,[10,16.8,23.6],.75),h(o,a.concrete,24.76,30.3,L,te,-32.95,-29.04,{collide:!0,shadow:!1}),h(o,a.concrete,25.15,30.3,L,te,-41.6,-39.55,{collide:!0,shadow:!1}),h(o,a.brick,24.74,24.76,L,_e,-32.95,-30.7,C),tt(o,a.doorDark,-32.3,-31.4,24.72,24.74,"z",a.wcSign,"w"),tt(o,a.doorDark,26,26.9,-29.04,-29,"x",a.wcSign,"s"),tt(o,a.doorDark,28.2,29.1,-29.04,-29,"x",a.wcSign,"s");for(const[T,I]of[[-33.8,-32.95],[-37.2,-35.4],[-41.6,-38.75]])h(o,a.brick,24.95,25.15,L,_e,T,I,A);for(const[T,I]of[[-35.4,-33.8],[-38.75,-37.2]])h(o,a.brick,24.95,25.15,L+2.4,_e,T,I,{shadow:!1});h(o,a.stoneTile,25.15,30.3,L,_e,-36.4,-36.25,{collide:!0,uv:1.2,shadow:!1}),h(o,a.stoneTile,25.15,29.65,L,L+2.3,-32.97,-32.95,C),h(o,a.stoneTile,25.15,29.65,L,L+2.3,-39.55,-39.53,C);const N=[[-33.8,-32.95,-1],[-36.25,-35.4,1],[-37.2,-36.4,-1],[-39.55,-38.75,1]];for(const[T,I,F]of N)Tt(T,I,F);h(o,a.runner,25.4,30.1,L,L+.012,-35,-34.2,{shadow:!1}),h(o,a.runner,25.4,30.1,L,L+.012,-38.35,-37.6,{shadow:!1});for(const T of[-34.3,-34.9,-37.7,-38.25])h(o,a.led,25.3,30,_e-.03,_e,T-.025,T+.025,{shadow:!1});for(const T of[-34.6,-37.97])for(const I of[26,27.6,29.2])p(o,a.white,.1,.012,I,_e-.012,T,14);for(const T of[-33.8,-37.2])h(o,a.frosted,30.5,31.3,L+.05,L+2.1,T-.07,T-.04,{shadow:!1}),h(o,a.black,30.5,31.35,L+2.1,L+2.16,T-.08,T-.03,{shadow:!1}),h(o,a.black,31.3,31.35,L,L+2.1,T-.08,T-.03,{shadow:!1});for(const[T,I]of[[-33.8,-29.04],[-37.2,-35.4],[-41.6,-38.75]])h(o,a.concrete,30.3,30.5,L,te,T,I,{collide:!0,shadow:!1});for(const[T,I]of[[-35.4,-33.8],[-38.75,-37.2]])h(o,a.concrete,30.3,30.5,L+2.4,te,T,I,{shadow:!1});h(o,a.concrete,30.32,30.5,L,te,-29.04,-26.07,{collide:!0,shadow:!1}),tt(o,a.doorDark,-30.9,-30,30.5,30.54,"z",a.wcSign,"e"),h(o,a.concrete,26.06,31.6,L,te,ce,ce+.2,{collide:!0,shadow:!1});for(let T=0;T<4;T++)h(o,a.floor,Gt.x0+.5*T,Gt.x0+.5+.5*T,0,.84-.21*T,Gt.z0,Gt.z1,{collide:!0,uv:1.2,shadow:!1});h(o,a.stoneTile,Gt.x0,xi[0],0,L,Gt.z1-.02,Gt.z1,C),h(o,a.stoneTile,Gt.x0,gs[0],0,L,Gt.z0,Gt.z0+.02,C);for(const T of[-29.8,-31.4,-33]){const I=(k,O)=>new E(k,O,T),F=[I(33.9,L+.95),I(Gt.x0,L+.95),I(36.3,1.16),I(36.45,1.12)];o.add(a.steel,Sf(F,[[I(33.95,L+.95),L],[I(35.15,1.67),.63],[I(36.35,1.14),.21]]),!1,!1)}const S=fs(He,pn),y=Math.atan2(S[0],S[1]);for(const[T,I]of[[.72,a.exitSign],[.28,a.entrySign]]){const F=xi[0]+(gs[0]-xi[0])*T+S[0]*.08,k=xi[1]+(gs[1]-xi[1])*T+S[1]*.08;v(o,I,1.15,.52,F,Fi+.55,k,y)}{const T=Math.hypot(pn[0]-He[0],pn[1]-He[1]);v(o,a.wave,T,.22,(He[0]+pn[0])/2+S[0]*.07,Fi+1.05,(He[1]+pn[1])/2+S[1]*.07,y)}for(let T=0;T<64;T++){const I=T<46,F=l()*Math.PI*2,k=I?Math.sqrt(l())*2:0,O=I?33+Math.cos(F)*k:31+l()*3.2,B=I?-35.2+Math.sin(F)*k:-40.6+l()*11.6;if(!K1(O,B))continue;const W=I?.4+l()*1.7:.3+l()*.6;p(o,a.black,.022,W,O,te-W,B,6),p(o,a.glow,.026,.06,O,te-W-.06,B,8)}const P=30.8;for(const T of[-39.05,-41.25])p(o,a.steel,.025,1.85,P,L,T,8);{const T=new fe(.02,.02,2.3,8).rotateX(Math.PI/2);T.translate(P,L+1.8,-40.15),o.add(a.steel,T,!1,!1)}h(o,a.steel,P-.25,P+.25,L+.25,L+.28,-41.2,-39.1,{shadow:!1}),[15251747,2068362,2776496,12071470,4886330,15251747,2776496,2068362].forEach((T,I)=>{const F=-39.3-I*.26;_(T,P-.22,P+.22,L+.72+I%3*.05,L+1.78,F-.05,F+.05)});for(let T=0;T<7;T++){const I=-39.25-T*.28,F=[15921906,3896516,15100460,3092275][T%4];_(F,P-.22,P-.12,L+.28,L+.32,I-.13,I+.13),_(F,P-.06,P+.04,L+.28,L+.32,I-.13,I+.13)}c(P-.3,P+.3,L,L+1.9,-41.35,-38.95),zt(33.9,-36.4),zt(31.25,-27.5),et(32.4,-32.6,te),et(33.2,-38.1,te);{const T=m(new vr(.3,.07,8,20).rotateY(Math.PI/2),13777458);T.translate(32.67,L+1.5,-32.6),o.add(a.painted,T,!1,!1);for(let I=0;I<4;I++)_([3117016,15908888,14830411,3781483][I],32.25+I*.05,32.29+I*.05,L,L+.62,-32.05,-31.65)}h(o,a.runner,32,Gt.x0,L,L+.012,-33,-29.8,{shadow:!1}),h(o,a.runner,30.55,33.2,L,L+.012,-35.25,-33.95,{shadow:!1}),h(o,a.runner,30.55,32.8,L,L+.012,-38.6,-37.35,{shadow:!1});{const T=[30.32,-26.07],I=Math.hypot(He[0]-T[0],He[1]-T[1]),F=[(He[0]-T[0])/I,(He[1]-T[1])/I],k=W=>[T[0]+F[0]*W,T[1]+F[1]*W];for(const[W,nt]of[[0,1.1],[3.1,I]]){u(o,a.glassIn,k(W),k(nt),L,te,.04,{collide:!0,shadow:!1});const w=Math.max(1,Math.round((nt-W)/1.2));for(let Y=0;Y<=w;Y++){const Z=W+(nt-W)*Y/w;u(o,a.frameBlack,k(Z-.03),k(Z+.03),L,te,.09,{shadow:!1})}u(o,a.frameBlack,k(W),k(nt),L+2.5,L+2.56,.08,{shadow:!1})}u(o,a.frameBlack,k(1.1),k(3.1),L+2.5,te,.09,{shadow:!1});const O=k(3.1),B=[O[0]+.38*1.4,O[1]+.925*1.4];u(o,a.glassIn,O,B,L+.05,L+2.45,.03,{shadow:!1}),u(o,a.frameBlack,O,B,L+2.42,L+2.48,.05,{shadow:!1}),u(o,a.frameBlack,B,[B[0]+.04*F[0],B[1]+.04*F[1]],L,L+2.48,.06,{shadow:!1})}h(o,a.concrete,24.76,24.78,L,te,-29.04,-23.37,C),tt(o,a.doorDark,-28.4,-27.3,24.78,24.82,"z"),v(o,a.hammam,1.4,.7,24.84,L+2.85,-27.85,"e"),h(o,a.black,20.14,20.74,L,L+1.02,-22.9,-16.2,{collide:!0,shadow:!1}),h(o,a.tableWhite,20.1,20.8,L+1.02,L+1.08,-22.95,-16.15,{shadow:!1}),h(o,a.glassIn,20.4,20.42,L+1.08,L+1.48,-22.7,-16.4,{shadow:!1}),h(o,a.steel,20.8,20.86,L+.86,L+.9,-22.8,-16.3,{shadow:!1}),h(o,a.kitchenTile,18.64,18.66,L,te,-23.37,-15.75,{uv:1.2,shadow:!1}),h(o,a.steel,18.66,19.35,L,L+.9,-22,-16.6,{collide:!0,shadow:!1}),h(o,a.black,18.7,19.3,L+.9,L+.94,-20.5,-18.5,{shadow:!1}),h(o,a.steel,18.66,19.5,L+2.05,L+2.55,-20.7,-18.3,{shadow:!1}),h(o,a.steel,18.66,19.4,L,L+2,-23.2,-22.2,{collide:!0,shadow:!1});for(const T of[-17.8,-20.6])v(o,a.tv,1.3,.75,18.68,L+3.05,T,"e");h(o,a.black,21,22.4,L,L+2,-23.37,-22.67,{collide:!0,shadow:!1}),v(o,a.fridge,1.3,1.85,21.7,L+1,-22.665,"s"),h(o,a.pot,20.2,20.7,L+1.08,L+1.3,-17.6,-16.4,{shadow:!1});for(let T=0;T<9;T++){const I=new Ns(.09,.45+l()*.25,5);I.translate(20.3+l()*.3,L+1.5,-17.5+T*.13),o.add(a.plant,I,!1,!1)}for(const[T,I]of[[29.69,-19.67],[24.58,-21.7],[29.69,-23.48],[26.06,-23.48],[35.06,-23.48],[34.88,-26.7],[29.69,-26.63],[26.06,-26.63]])et(T,I,te,.225);{const T=Math.hypot(Un[0]-ze[0],Un[1]-ze[1]),I=[(Un[0]-ze[0])/T,(Un[1]-ze[1])/T],F=fs(ze,Un);for(const B of[2,7.6,10.4,15.6]){const W=ze[0]+I[0]*B+F[0]*1.25,nt=ze[1]+I[1]*B+F[1]*1.25,w=Math.atan2(F[0],F[1]);x(o,a.tableWhite,.8,.04,.8,0,L+.73,0,W,nt,w),x(o,a.black,.08,.72,.08,0,L+.36,0,W,nt,w),x(o,a.black,.5,.03,.5,0,L+.015,0,W,nt,w),c(W-.55,W+.55,L,L+.75,nt-.55,nt+.55);for(const Y of[-1,1]){const Z=W+I[0]*.62*Y,rt=nt+I[1]*.62*Y;St(Z,rt,Math.atan2(-I[0]*Y,-I[1]*Y))}}const k=[[22.5,-17.6,[0,120,240]],[22.5,-20.4,[0,120,240]],[28,-24.9,[30,150,270]],[37,-27.8,[90,210,330]],[27.2,-22.8,[30,150,270]]];for(const[B,W,nt]of k){p(o,a.tableWhite,.45,.04,B,L+.73,W,28),p(o,a.black,.04,.73,B,L,W,8),p(o,a.black,.26,.03,B,L,W,16),c(B-.45,B+.45,L,L+.75,W-.45,W+.45);for(const w of nt){const Y=w*Math.PI/180,Z=B+Math.cos(Y)*.74,rt=W+Math.sin(Y)*.74;St(Z,rt,Math.atan2(B-Z,W-rt))}}h(o,a.tableWhite,25.3,27.9,L+1.02,L+1.06,-20.75,-20.05,{shadow:!1});for(const B of[25.45,27.75])h(o,a.black,B-.03,B+.03,L,L+1.02,-20.45,-20.35,{shadow:!1});h(o,a.black,25.45,27.75,L+.2,L+.24,-20.42,-20.38,{shadow:!1}),c(25.3,27.9,L,L+1.06,-20.75,-20.05);for(const B of[25.7,26.6,27.5])for(const W of[-19.6,-21.2])p(o,a.steel,.025,.74,B,L,W,8),p(o,a.black,.2,.02,B,L,W,14),p(o,a.chair,.18,.05,B,L+.74,W,16);for(const[B,W,nt]of[[22.9,-19,3.2],[26.2,-19.3,4.2],[30.4,-22.5,4.4],[34.6,-25.3,3.8]])Zt(B,W,nt,Math.atan2(I[0],I[1])+Math.PI/2);for(let B=0;B<7;B++){const W=1.5+B*2.4,nt=3.2+B%2*2.2,w=new sn(1.3,.62);w.rotateY(l()*Math.PI),w.translate(ze[0]+I[0]*W+F[0]*nt,te-1.35-l()*.3,ze[1]+I[1]*W+F[1]*nt),o.add(a.fish,w,!1,!1)}for(let B=0;B<16;B++){const W=1+B%8*2.2+(B>=8?1.1:0),nt=B>=8?6.3:3.9,w=ze[0]+I[0]*W+F[0]*nt,Y=ze[1]+I[1]*W+F[1]*nt;if(!J1(w,Y))continue;const Z=1.2+l()*.8;p(o,a.black,.045,Z,w,te-Z,Y,10),p(o,a.glow,.04,.02,w,te-Z-.02,Y,10)}const O=new fe(.32,.32,T-1.5,16).rotateZ(Math.PI/2);O.rotateY(-Math.atan2(I[1],I[0])),O.translate(ze[0]+I[0]*(T/2)+F[0]*.95,te-.5,ze[1]+I[1]*(T/2)+F[1]*.95),o.add(a.duct,O,!1,!1)}{h(o,a.kidsFloor,26.26,30.9,L+.004,L+.02,-47.6,-44,{uv:2,shadow:!1}),v(o,a.mural,-44- -47.6,3.1,26.26+.03,L+1.6,(-47.6+-44)/2,"e"),h(o,a.white,26.26,30.9,L,L+3.45,-47.6-.1,-47.6,{collide:!0,shadow:!1}),h(o,a.glassIn,26.26,30.9,L,L+3.2,-44-.02,-44+.02,{shadow:!1}),h(o,a.glassIn,30.9-.02,30.9+.02,L,L+3.2,-47.6,-44,{shadow:!1});for(let O=0;O<=4;O++)h(o,a.frameBlack,26.26+(30.9-26.26)*O/4-.03,26.26+(30.9-26.26)*O/4+.03,L,L+3.2,-44-.05,-44+.05,{shadow:!1});for(let O=0;O<=3;O++)h(o,a.frameBlack,30.9-.05,30.9+.05,L,L+3.2,-47.6+(-44- -47.6)*O/3-.03,-47.6+(-44- -47.6)*O/3+.03,{shadow:!1});h(o,a.black,26.26,30.9+.05,L+3.2,L+3.45,-44-.05,-44+.05,{shadow:!1}),h(o,a.black,30.9-.05,30.9+.05,L+3.2,L+3.45,-47.6,-44,{shadow:!1}),h(o,a.ceilDark,26.26,30.9,L+3.4,L+3.45,-47.6,-44,{shadow:!1}),h(o,a.frameBlack,30.9-.06,30.9+.06,L,L+2.3,-45.95,-45,{shadow:!1}),c(26.26,30.9+.05,L,L+3.45,-47.6-.1,-44+.05);for(const[O,B,W]of[[27.6,-45.3,15908888],[29.5,-46.4,3781483]]){_(W,O-.4,O+.4,L+.5,L+.54,B-.3,B+.3),_(16053492,O-.04,O+.04,L,L+.5,B-.04,B+.04);for(const[nt,w,Y]of[[-.6,0,14830411],[.6,0,3117016],[0,.55,15100460]])_(Y,O+nt-.16,O+nt+.16,L+.28,L+.32,B+w-.16,B+w+.16),_(Y,O+nt-.03,O+nt+.03,L,L+.28,B+w-.03,B+w+.03)}for(let O=0;O<4;O++)_(16053492,26.3,26.65,L+.4*O,L+.4*O+.03,-47.4,-46);for(let O=0;O<10;O++){const B=[14830411,3117016,15908888,3781483,10511568][O%5];_(B,26.32,26.6,L+.03+.4*(O%3),L+.2+.4*(O%3),-47.3+O%4*.33,-47.1+O%4*.33)}for(const[O,B]of[[27.4,-45],[28.9,-46.6],[29.9,-44.9],[27.8,-46.9]]){const W=new rn(.24,14,10);W.translate(O,L+2.75,B),o.add(a.lantern,W,!1,!1),p(o,a.black,.004,.45,O,L+2.97,B,4)}}h(o,a.wallLight,26.26,26.28,L,L+3.45,-44,ce,C),h(o,a.wallLight,26.26,26.28,L+3.45,te,-47.7,ce,C);{const T=fs(Ie,De),I=.14;u(o,a.wallLight,[Ie[0]+T[0]*I,Ie[1]+T[1]*I],[De[0]+T[0]*I,De[1]+T[1]*I],L,te,.01,{shadow:!1})}h(o,a.wallLight,26.06,31.6,L,te,ce-.02,ce,C),et(31.62,-44.48,te),et(39.5,-42.6,te),et(37.7,-47,te);{const T=Math.hypot(Ie[0]-De[0],Ie[1]-De[1]),I=[(Ie[0]-De[0])/T,(Ie[1]-De[1])/T],F=fs(Ie,De),k=Math.atan2(F[0],F[1]),O=[De[0]+I[0]*6.5+F[0]*1.3,De[1]+I[1]*6.5+F[1]*1.3];x(o,a.blue,2.6,1.1,.6,0,L+.55,0,O[0],O[1],k),x(o,a.tableWhite,2.72,.04,.7,0,L+1.12,0,O[0],O[1],k),v(o,a.photo,2.5,.95,O[0]+F[0]*.305,L+.55,O[1]+F[1]*.305,k),x(o,a.white,.9,1.4,.6,.6,L+.7,-.8,O[0],O[1],k),x(o,a.black,.5,.03,.35,-.6,L+1.155,0,O[0],O[1],k),c(O[0]-1.4,O[0]+1.4,L,L+1.14,O[1]-.85,O[1]+.85);const B=[De[0]+I[0]*6.4+F[0]*.14,De[1]+I[1]*6.4+F[1]*.14];v(o,a.grayPanel,4.2,2.8,B[0],L+1.4,B[1],k);const W=[De[0]+I[0]*9.2+F[0]*.15,De[1]+I[1]*9.2+F[1]*.15];v(o,a.hammam,1.6,.8,W[0],L+2.1,W[1],k)}{const T=Math.hypot(Ie[0]-ke[0],Ie[1]-ke[1]),I=[(Ie[0]-ke[0])/T,(Ie[1]-ke[1])/T],F=fs(ke,Ie),k=Math.atan2(F[0],F[1]);for(let O=.9;O<9.6;O+=.62){if(O>4.6&&O<5.9)continue;const B=ke[0]+I[0]*O+F[0]*.55,W=ke[1]+I[1]*O+F[1]*.55;x(o,a.painted,.46,.05,.42,0,L+.44,0,B,W,k,15856111);const nt=new Ot(.46,.34,.05);nt.rotateX(-.2),x(o,a.painted,0,0,0,0,L+.7,-.2,B,W,k,15856111,nt);for(const[w,Y]of[[-.17,-.15],[.17,-.15],[-.17,.15],[.17,.15]])x(o,a.painted,.025,.42,.025,w,L+.21,Y,B,W,k,12159834)}f([ke[0]+I[0]*.6+F[0]*.55,ke[1]+I[1]*.6+F[1]*.55],[ke[0]+I[0]*9.7+F[0]*.55,ke[1]+I[1]*9.7+F[1]*.55],L,L+.85,.5),u(o,a.grille,[ke[0]+F[0]*.18,ke[1]+F[1]*.18],[Ie[0]+F[0]*.18,Ie[1]+F[1]*.18],L,L+.006,.26,{shadow:!1})}h(o,a.tableWhite,32.6,34,L+.72,L+.76,-44.6,-43.9,{shadow:!1});for(const[T,I]of[[32.65,-44.55],[33.95,-44.55],[32.65,-43.95],[33.95,-43.95]])h(o,a.black,T-.02,T+.02,L,L+.72,I-.02,I+.02,{shadow:!1});c(32.6,34,L,L+.76,-44.6,-43.9);for(const T of[-1,1]){const I=new Ot(.3,.62,.02);I.rotateX(T*.22),I.translate(35.2,L+.3,-46+T*.07),o.add(a.painted,m(I,15908888),!1,!1)}return s.flush(t,null,i,!0),o.flush(e,Vo,i,!1),{shell:t,inside:e,colliders:n,raycastTargets:i};function G(T,I,F,k=[],O=!1){const B=Math.hypot(I[0]-T[0],I[1]-T[1]),W=[(I[0]-T[0])/B,(I[1]-T[1])/B],nt=Z=>[T[0]+W[0]*Z,T[1]+W[1]*Z],w=O?Fi+.22:L;u(s,a.glass,T,I,w,F,.04,{solid:!0,shadow:!1});const Y=Math.max(1,Math.round(B/1.5));for(let Z=0;Z<=Y;Z++){const rt=B*Z/Y;u(s,a.frameBlack,nt(Math.max(0,rt-.035)),nt(Math.min(B,rt+.035)),w,F,.14)}if(u(s,a.frameBlack,T,I,L+3,L+3.07,.12),u(s,a.frameBlack,T,I,F-.08,F,.12),u(s,a.fascia,T,I,F,Be,.3,{uv:2}),O){u(s,a.fascia,T,I,Fi,Fi+.22,.34);const Z=Math.round(B/.19);for(let rt=0;rt<Z;rt++){const st=B*rt/Z;u(s,a.flaps,nt(st+.01),nt(st+B/Z+.02),.45,Fi,.01,{shadow:!1})}f(T,I,Fi,Be,.4)}else u(s,a.frameBlack,T,I,L,L+.08,.12),f(T,I,0,Be,.4);for(const[Z,rt]of k){for(const _t of[Z,rt])u(s,a.frameBlack,nt(_t-.05),nt(_t+.05),L,L+2.45,.16);u(s,a.frameBlack,nt(Z),nt(rt),L+2.4,L+2.5,.16);const st=fs(T,I);for(const _t of[-1,1]){const mt=nt(rt-.16);p(s,a.steelS,.016,.9,mt[0]+st[0]*.07*_t,L+.75,mt[1]+st[1]*.07*_t,6)}}}function J(T,I,F,k,O,B){const W=(w,Y,Z,rt,st,_t,mt,Et=!1)=>{h(s,mt,w,Y,st,_t,O+Z,O+rt,{solid:Et,shadow:!1})};W(T,I,-.02,.02,F,k,a.glass,!0),W(T,I,-.06,.06,F,F+.06,a.frameBlack),W(T,I,-.06,.06,k-.06,k,a.frameBlack);const nt=Math.max(1,Math.round((I-T)/1));for(let w=0;w<=nt;w++){const Y=T+(I-T)*w/nt;W(Y-.03,Y+.03,-.06,.06,F,k,a.frameBlack)}}function tt(T,I,F,k,O,B,W,nt,w){const Y=L+2.3;if(W==="x"?(h(T,I,F,k,L,Y,O,B,{shadow:!1}),h(T,a.steelS,k-.2,k-.12,L+.95,L+1,O-.04,B+.04,{shadow:!1})):(h(T,I,O,B,L,Y,F,k,{shadow:!1}),h(T,a.steelS,O-.04,B+.04,L+.95,L+1,k-.2,k-.12,{shadow:!1})),nt&&w){const Z=(F+k)/2,rt=w==="s"||w==="e"?B+.01:O-.01;W==="x"?v(T,nt,.3,.3,Z,Y+.3,rt,w):v(T,nt,.3,.3,rt,Y+.3,Z,w)}}function j(T,I,F,k,O){const B=new Ot(I-T,eo,k-F);B.translate((T+I)/2,L+eo/2,(F+k)/2);const W=B.attributes.position,nt=B.attributes.normal,w=B.attributes.uv;for(let Y=0;Y<W.count;Y++){const Z=nt.getX(Y),rt=nt.getY(Y),st=nt.getZ(Y),_t=st<-.5&&(O==="n"||O==="ns")||st>.5&&(O==="s"||O==="ns")||Z>.5&&(O==="e"||O==="ew")||Z<-.5&&(O==="w"||O==="ew"),mt=Z>.5?-W.getZ(Y):Z<-.5?W.getZ(Y):st>.5?W.getX(Y):-W.getX(Y);_t&&Math.abs(rt)<.5?w.setXY(Y,mt/1.6,(W.getY(Y)-L)/eo*.96):w.setXY(Y,mt/1.6,.985)}o.add(a.locker,B,!0,!1),c(T,I,L,L+eo,F,k)}function it(T,I,F,k){const O=I-T>=k-F;h(o,a.slats,T,I,L+.4,L+.45,F,k,{uv:.5,rotateUV:!O,shadow:!1});const B=O?[T+.08,I-.08]:[F+.08,k-.08];for(const W of B)O?(h(o,a.black,W-.025,W+.025,L,L+.4,F+.02,F+.06,{shadow:!1}),h(o,a.black,W-.025,W+.025,L,L+.4,k-.06,k-.02,{shadow:!1}),h(o,a.black,W-.025,W+.025,L+.02,L+.06,F+.02,k-.02,{shadow:!1})):(h(o,a.black,T+.02,T+.06,L,L+.4,W-.025,W+.025,{shadow:!1}),h(o,a.black,I-.06,I-.02,L,L+.4,W-.025,W+.025,{shadow:!1}),h(o,a.black,T+.02,I-.02,L+.02,L+.06,W-.025,W+.025,{shadow:!1}));c(T,I,L,L+.45,F,k)}function et(T,I,F,k=.2){h(o,a.concrete,T-k,T+k,L,F,I-k,I+k,{collide:!0,shadow:!1})}function gt(T,I,F,k,O=1.3){const B=new fe(.22,.22,I-T,14).rotateZ(Math.PI/2);B.translate((T+I)/2,_e-.38,F),o.add(a.duct,B,!1,!1);for(const W of[-O,O])h(o,a.led,T,I,_e-.03,_e,F+W-.025,F+W+.025,{shadow:!1});for(const W of k){h(o,a.lockerSign,W-.6,W+.6,L+2.42,L+2.66,F-.6-.015,F-.6+.015,{shadow:!1});for(const nt of[-.5,.5])p(o,a.black,.004,_e-(L+2.66),W+nt,L+2.66,F-.6,4)}}function Tt(T,I,F){const k=F<0?T:I,O=F<0?I:T,B=F;for(let nt=0;nt<=5;nt++){const w=25.15+.9*nt;h(o,a.partition,w-.025,w+.025,L,L+2.05,T,I,{shadow:!1})}h(o,a.partition,29.65,30.3,L,L+2.05,T,I,{shadow:!1}),c(25.15,30.3,L,L+2.05,T,I);const W=new fe(.015,.015,4.5,8).rotateZ(Math.PI/2);W.translate(27.4,L+2.05,k-B*.04),o.add(a.steel,W,!1,!1);for(let nt=0;nt<5;nt++){const w=25.6+.9*nt,Y=.5,Z=nt%2?w+.43-Y/2:w-.43+Y/2,rt=new sn(Y,1.85,8,1),st=rt.attributes.position;for(let _t=0;_t<st.count;_t++)st.setZ(_t,Math.sin(st.getX(_t)/Y*Math.PI*8)*.025);rt.computeVertexNormals(),rt.translate(Z,L+1.08,k-B*.06),o.add(a.curtain,rt,!1,!1),h(o,a.steel,w-.12,w+.12,L+2.12,L+2.135,O+B*.18,O+B*.42,{shadow:!1}),h(o,a.steel,w-.012,w+.012,L+2.135,L+2.2,O+B*.02,O+B*.3,{shadow:!1}),h(o,a.steel,w-.04,w+.04,L+1.06,L+1.14,O+B*.02,O+B*.08,{shadow:!1}),h(o,a.black,w+.18,w+.28,L+1.35,L+1.53,O+B*.02,O+B*.1,{shadow:!1})}}function St(T,I,F){x(o,a.chair,.44,.05,.42,0,L+.45,0,T,I,F);const k=new Ot(.44,.34,.05);k.rotateX(-.22),x(o,a.chair,0,0,0,0,L+.7,-.2,T,I,F,void 0,k);for(const[O,B]of[[-.18,-.16],[.18,-.16],[-.18,.16],[.18,.16]])x(o,a.chair,.03,.45,.03,O,L+.225,B,T,I,F)}function zt(T,I){p(o,a.pot,.28,.5,T,L,I,14),p(o,a.trunk,.045,1.05,T,L+.5,I,6);for(let F=0;F<10;F++){const k=new sn(.2,1.05,1,4),O=k.attributes.position;for(let B=0;B<O.count;B++)O.setZ(B,-Math.pow((O.getY(B)+.525)/1.05,2)*.35);k.translate(0,.525,0),k.rotateX(.75+F%3*.25),k.rotateY(F/10*Math.PI*2+l()*.3),k.translate(T,L+1.5,I),o.add(a.plant,k,!1,!1)}c(T-.3,T+.3,L,L+1.5,I-.3,I+.3)}function Zt(T,I,F,k){const O=new sn(F,1.9,28,6);O.rotateX(-Math.PI/2);const B=O.attributes.position,W=l()*6;for(let nt=0;nt<B.count;nt++){const w=B.getX(nt),Y=B.getZ(nt);B.setY(nt,Math.sin(w*1.5+W)*.32-Math.pow(Y/.95,2)*.28)}O.computeVertexNormals(),O.rotateY(k),O.translate(T,te-.85,I),o.add(a.teal,O,!1,!1)}}function fs(r,t){const e=Math.hypot(t[0]-r[0],t[1]-r[1]),n=[-(t[1]-r[1])/e,(t[0]-r[0])/e],i=(r[0]+t[0])/2,s=(r[1]+t[1])/2;return fc(i+n[0]*.3,s+n[1]*.3,Af)?n:[-n[0],-n[1]]}function fc(r,t,e){let n=!1;for(let i=0,s=e.length-1;i<e.length;s=i++){const[o,a]=e[i],[l,c]=e[s];a>t!=c>t&&r<(l-o)*(t-a)/(c-a)+o&&(n=!n)}return n}const Z1=[[30.5,-26.15],He,pn,Ls,Wi,[31.6,ce+.2],[30.5,ce+.2]],$1=[[20.8,-15.75],ze,Un,He,[30.32,-26.07],[30.32,-29.04],[24.78,-29.04],[24.78,-23.37],[20.8,-23.37]];function K1(r,t){return fc(r,t,Z1)}function J1(r,t){return fc(r,t,$1)}function Q1(r,t,e,n=.4){let i=1/0,s=-1/0;for(const[,c]of r)i=Math.min(i,c),s=Math.max(s,c);const o=[];let a=[];const l=Math.ceil((s-i)/n);for(let c=0;c<l;c++){const h=i+c*n,u=Math.min(i+(c+1)*n,s),f=(h+u)/2,d=[];for(let v=0;v<r.length;v++){const[p,m]=r[v],[_,x]=r[(v+1)%r.length];(m<=f&&x>f||x<=f&&m>f)&&d.push(p+(f-m)/(x-m)*(_-p))}d.sort((v,p)=>v-p);const g=[];for(let v=0;v+1<d.length;v+=2){const p=d[v],m=d[v+1],_=a.find(x=>Math.abs(x.minX-p)<.001&&Math.abs(x.maxX-m)<.001);if(_)_.maxZ=u,g.push(_);else{const x={minX:p,maxX:m,minY:t,maxY:e,minZ:h,maxZ:u};o.push(x),g.push(x)}}a=g}return o}function ty(r){const t=(i,s=.8,o={})=>new Yt({color:i,roughness:s,...o}),e=(i,s=1)=>new Yt({map:i,emissiveMap:i,emissive:16777215,emissiveIntensity:s,roughness:.4}),n=(i,s,o=.8,a={})=>new Yt({map:i,emissive:s,roughness:o,...a});return{plinth:r.material("tiles",8159367),clad:r.material("cladding"),roof:t(1711135,.9),snow:r.material("snow"),glass:r.clearGlass(),steelS:r.steel(),frameBlack:t(1513756,.5,{metalness:.3}),fascia:t(2764341,.85),flaps:new Yt({color:14477808,transparent:!0,opacity:.32,roughness:.2,side:Ee,depthWrite:!1}),doorDark:t(2829875,.6),floor:n(Tf(),2760726,.3),brick:n(ey(),2499101,.9),ceilDark:t(1382171,.95),ceilWhite:(()=>{const i=oy();return new Yt({map:i,emissiveMap:i,emissive:16777215,emissiveIntensity:.62,roughness:.9})})(),wallLight:t(14276820,.85,{emissive:3815734}),locker:n(ny(),2234124,.6),oak:n(Ef(),1970697,.72),slats:n(iy(),0,.7),concrete:t(14013389,.9,{emissive:1841686}),partition:t(15459540,.6,{emissive:2499098}),stoneTile:n(ry(),1709328,.55),curtain:n(sy(),2760982,.95,{side:Ee}),runner:t(6119524,.95,{emissive:1052946}),steel:r.steel(),mirror:r.mirror(),black:t(1118999,.6),white:t(15658214,.55,{emissive:2367514}),led:t(16774888,.5,{emissive:16773336,emissiveIntensity:2.2}),glow:t(16769712,.5,{emissive:16760944,emissiveIntensity:2.4}),lantern:t(16774370,.8,{emissive:16769720,emissiveIntensity:.9}),tableWhite:t(16052974,.35,{emissive:2367514}),chair:t(7169115,.8,{emissive:920328}),teal:t(1933190,.85,{side:Ee,emissive:401439}),fish:(()=>{const i=vy();return new Yt({map:i,emissiveMap:i,emissive:16762976,emissiveIntensity:.6,alphaTest:.4,side:Ee,roughness:.5})})(),plant:t(4160058,.9,{side:Ee,emissive:662024}),pot:t(2829617,.8),trunk:t(7033143,.9),duct:t(11120307,.45,{emissive:1381914}),painted:new Yt({vertexColors:!0,roughness:.7,emissive:1709586}),frosted:new Yt({color:14674158,transparent:!0,opacity:.6,roughness:.6,depthWrite:!1}),glassIn:r.clearGlass(),grille:t(3816770,.7),blue:t(7315416,.6,{emissive:792102}),grayPanel:t(9146518,.8,{emissive:1447706}),kitchenTile:n(ay(),2236444,.4),kidsFloor:n(ly(),1315852,.8),mural:e(cy(),.55),photo:e(hy(),.65),hammam:e(uy(),.6),exitSign:e(su("ВЫХОД","EXIT","↑"),.9),entrySign:e(su("ВХОД","entrance","↓"),.9),lockerSign:e(fy(),.9),wave:new Yt({map:dy(),emissive:872314,alphaTest:.4,side:Ee,roughness:.5}),tv:e(py(),1),fridge:e(my(),.9),wcSign:e(gy(),.7)}}function ey(){const[t,e]=he(512,512),n=kn(41);e.fillStyle="#cbc7bf",e.fillRect(0,0,512,512);const i=16,s=512/4,o=512/i;for(let a=0;a<i;a++){const l=a%2*(s/2);for(let c=-1;c<5;c++){const h=c*s+l,u=a*o,f=232+Math.floor(n()*16);e.fillStyle=`rgb(${f},${f-2},${f-7})`,e.fillRect(h+3,u+3,s-6,o-5);for(let d=0;d<5;d++)e.fillStyle=`rgba(110,100,90,${.03+n()*.05})`,e.fillRect(h+4+n()*(s-14),u+4+n()*(o-10),4+n()*16,2+n()*3)}}return ue(t,!0)}function ny(){const[e,n]=he(512,624),i=kn(23);n.fillStyle="#d4b17f",n.fillRect(0,0,512,624);for(let l=0;l<240;l++){const c=i()*512;n.strokeStyle=i()<.55?`rgba(150,105,55,${.07+i()*.12})`:`rgba(246,226,188,${.06+i()*.1})`,n.lineWidth=.6+i()*1.8,n.beginPath(),n.moveTo(c,0);for(let h=0;h<=624;h+=24)n.lineTo(c+Math.sin(h*.015+l)*3+(i()-.5)*2,h);n.stroke()}const s=Math.round(624*.04),o=512/4,a=(624-s)/2;n.font="bold 15px Arial";for(let l=0;l<4;l++)for(let c=0;c<2;c++){const h=l*o,u=s+c*a;n.strokeStyle="rgba(70,45,22,0.85)",n.lineWidth=3,n.strokeRect(h+1.5,u+1.5,o-3,a-3),n.fillStyle="#121316",n.fillRect(h+o-32,u+a*.4,17,32),n.fillStyle="#3b4a58",n.fillRect(h+o-29,u+a*.4+5,11,6),n.fillStyle="#3a2a18",n.fillText(String(100+l*2+c),h+10,u+24)}return ue(e,!0)}function iy(){const[r,t]=he(128,128);t.fillStyle="#1b1c1f",t.fillRect(0,0,128,128),t.fillStyle="#5a5d63";for(let e=0;e<128;e+=16)t.fillRect(e,0,3,128);return ue(r,!0)}function sy(){const[r,t]=he(256,256);for(let e=0;e<256;e++){const n=.84+.16*Math.sin(e/256*Math.PI*2*5);t.fillStyle=`rgb(${Math.round(206*n)},${Math.round(186*n)},${Math.round(156*n)})`,t.fillRect(e,0,1,256)}return t.fillStyle="rgba(90,70,45,0.25)",t.fillRect(0,236,256,20),ue(r,!0)}function ry(){const[t,e]=he(512,512),n=kn(77);e.fillStyle="#8e7f6f",e.fillRect(0,0,512,512);for(let i=0;i<2600;i++)e.fillStyle=n()<.5?`rgba(60,50,40,${.05+n()*.08})`:`rgba(200,185,165,${.05+n()*.08})`,e.fillRect(n()*512,n()*512,1+n()*3,1+n()*3);return e.fillStyle="#b8ab9b",e.fillRect(0,0,3,512),e.fillRect(512/2-1,0,3,512),e.fillRect(0,0,512,3),ue(t,!0)}function oy(){const[t,e]=he(512,512),n=kn(9);e.fillStyle="#ecebe7",e.fillRect(0,0,512,512),e.strokeStyle="#bdbab3",e.lineWidth=3;for(let i=0;i<9;i++){e.beginPath();let s=n()*512,o=n()*512;e.moveTo(s,o);for(let a=0;a<6;a++){const l=s+(n()-.5)*260,c=o+(n()-.5)*260;e.quadraticCurveTo(s+(n()-.5)*120,o+(n()-.5)*120,l,c),s=l,o=c}e.stroke()}for(let i=0;i<7;i++){const s=30+n()*452,o=30+n()*452;e.fillStyle="#d8d5cf",e.beginPath(),e.arc(s,o,11,0,Math.PI*2),e.fill(),e.fillStyle="#fffaf0",e.beginPath(),e.arc(s,o,6,0,Math.PI*2),e.fill()}return ue(t,!0)}function ay(){const[t,e]=he(512,512);e.fillStyle="#f1f1ee",e.fillRect(0,0,512,512),e.fillStyle="#c9c9c4";const n=512/12;for(let i=0;i<12;i++)e.fillRect(i*n,0,2,512),e.fillRect(0,i*n,512,2);return ue(t,!0)}function ly(){const[t,e]=he(256,256),n=["#7cc242","#f6d23a","#3da0de","#f08a3c"],i=256/4;for(let s=0;s<4;s++)for(let o=0;o<4;o++)e.fillStyle=n[(s+o*2)%4],e.fillRect(s*i,o*i,i,i),e.strokeStyle="rgba(0,0,0,0.15)",e.strokeRect(s*i+1,o*i+1,i-2,i-2);return ue(t,!0)}function cy(){const[r,t]=he(512,448),e=t.createLinearGradient(0,0,0,448);e.addColorStop(0,"#9fd6f2"),e.addColorStop(.62,"#d9f1fb"),e.addColorStop(.62,"#2f9fd0"),e.addColorStop(1,"#1d6fa8"),t.fillStyle=e,t.fillRect(0,0,512,448),t.fillStyle="#ffb83a",t.beginPath(),t.arc(410,90,52,0,Math.PI*2),t.fill(),t.fillStyle="#5a6fb8",t.beginPath(),t.ellipse(210,330,120,52,0,0,Math.PI*2),t.fill(),t.beginPath(),t.moveTo(320,320),t.lineTo(390,270),t.lineTo(385,360),t.fill(),t.fillStyle="#ffffff",t.beginPath(),t.arc(150,315,9,0,Math.PI*2),t.fill();const n=kn(5);for(let i=0;i<14;i++)t.fillStyle=["#e24b4b","#f2c018","#39b36b","#a064d0","#ff8ab3"][i%5],t.beginPath(),t.arc(30+n()*452,30+n()*220,10+n()*22,0,Math.PI*2),t.fill();return ue(r)}function hy(){const[r,t]=he(1024,384);t.fillStyle="#6f9fd8",t.fillRect(0,0,1024,384);const e=kn(13);t.strokeStyle="rgba(255,255,255,0.35)",t.lineWidth=3;for(let n=0;n<40;n++)t.beginPath(),t.arc(e()*1024,e()*384,10+e()*26,0,Math.PI*2),t.stroke();return t.fillStyle="#16233a",t.font="bold 92px Arial",t.textAlign="center",t.fillText("ВАШИ ФОТО ЗДЕСЬ",512,160),t.font="bold 64px Arial",t.fillText("moodstore.ai",512,262),ue(r)}function uy(){const[r,t]=he(512,256);t.fillStyle="#8b9096",t.fillRect(0,0,512,256),t.strokeStyle="#16181b",t.lineWidth=8,t.beginPath(),t.moveTo(40,200);for(let e=0;e<4;e++)t.lineTo(40+(e+1)*34,200-e*30),t.lineTo(40+(e+1)*34,200-(e+1)*30);return t.stroke(),t.fillStyle="#16181b",t.font="bold 76px Arial",t.fillText("ХАММАМ",210,160),ue(r)}function su(r,t,e){const[n,i]=he(512,232);return i.fillStyle="#20242a",i.fillRect(0,0,512,232),i.fillStyle="#f2f2f2",i.font="bold 20px Arial",i.textAlign="center",i.fillText("ОСТОРОЖНО: СКОЛЬЗКИЕ СТУПЕНИ",256,34),i.fillText("ДЕРЖИТЕСЬ ЗА ПОРУЧНИ",256,60),i.fillStyle="#ffffff",i.font="bold 74px Arial",i.fillText(`${e} ${r}`,256,150),i.font="36px Arial",i.fillText(t,256,200),ue(n)}function fy(){const[r,t]=he(512,104);return t.fillStyle="#16181b",t.fillRect(0,0,512,104),t.fillStyle="#f4f4f4",t.font="bold 34px Arial",t.textAlign="center",t.fillText("нумерация шкафов",256,64),t.font="bold 26px Arial",t.fillText("← 121",52,64),t.fillText("176 →",460,64),ue(r)}function dy(){const[r,t]=he(1024,64);t.clearRect(0,0,1024,64),t.strokeStyle="#1f8fd0",t.lineWidth=9,t.beginPath();for(let e=0;e<=1024;e+=4){const n=32+Math.sin(e/1024*Math.PI*2*9)*14;e===0?t.moveTo(e,n):t.lineTo(e,n)}return t.stroke(),ue(r)}function py(){const[r,t]=he(512,296);t.fillStyle="#14161a",t.fillRect(0,0,512,296);const e=kn(31);for(let n=0;n<3;n++){const i=90+n*165,s=t.createRadialGradient(i,120,8,i,120,70);s.addColorStop(0,["#ffcf6b","#ff8b4a","#9fe07a"][n]),s.addColorStop(1,"#3a2316"),t.fillStyle=s,t.beginPath(),t.ellipse(i,120,66,50,0,0,Math.PI*2),t.fill()}t.fillStyle="#ffffff",t.font="bold 34px Arial",t.fillText("МЕНЮ",22,44);for(let n=0;n<3;n++)t.fillStyle="rgba(235,235,235,0.85)",t.fillRect(40+n*165,200,90+e()*30,12),t.fillStyle="rgba(255,200,110,0.9)",t.fillRect(40+n*165,226,50,12);return ue(r)}function my(){const[r,t]=he(256,384);t.fillStyle="#d7ecf5",t.fillRect(0,0,256,384);const e=kn(19);for(let n=0;n<5;n++){const i=20+n*72;t.fillStyle="#9aa7ad",t.fillRect(10,i+60,236,4);for(let s=0;s<9;s++)t.fillStyle=["#e24b4b","#f2c018","#39b36b","#2f8fd8","#f08a3c","#ffffff"][Math.floor(e()*6)],t.fillRect(16+s*26,i+12+e()*10,16,48)}return t.strokeStyle="#2a2d31",t.lineWidth=12,t.strokeRect(0,0,256,384),ue(r)}function gy(){const[r,t]=he(128,128);return t.fillStyle="#f4f4f2",t.fillRect(0,0,128,128),t.fillStyle="#1b1d21",t.font="bold 54px Arial",t.textAlign="center",t.fillText("WC",64,84),ue(r)}function vy(){const[r,t]=he(512,256);t.clearRect(0,0,512,256),t.strokeStyle="#e9bb5c",t.lineWidth=5,t.beginPath(),t.ellipse(220,128,170,70,0,0,Math.PI*2),t.stroke(),t.beginPath(),t.moveTo(385,128),t.lineTo(492,60),t.lineTo(470,128),t.lineTo(492,196),t.closePath(),t.stroke(),t.lineWidth=2.5;for(let e=-5;e<=5;e++)t.beginPath(),t.moveTo(220+e*30,128-Math.sqrt(Math.max(0,1-(e*30/170)**2))*70),t.lineTo(220+e*30+26,128+Math.sqrt(Math.max(0,1-((e*30+26)/170)**2))*70),t.stroke();return t.beginPath(),t.moveTo(60,128),t.lineTo(385,128),t.stroke(),ue(r)}const Nn={skyTop:4155056,skyMid:9415129,skyHorizon:15126464,fog:14077392,fogNear:30,fogFar:150,hemiSky:12899583,hemiGround:6969928,hemiIntensity:2,sun:16769725,sunIntensity:3,exposure:1.4},ru=.3,Fa=.14,Oa=new E(30,38,18),qs=48,Kn=[[-32,32],[32,32],[32,-8],[68,-8],[68,-58],[24,-58],[24,-44],[-32,-44]],xy={x0:43.5,x1:62.5,z0:-44.5,z1:-25.5,radius:3.5,depth:1.4},ou=[[-29,29,29,29],[-29,-40,-29,29],[29,-5,29,29],[35,-10.5,65,-10.5],[65.5,-55,65.5,-46],[65.5,-21,65.5,-11],[27,-55.5,65,-55.5],[-29,-42.9,-23,-42.9],[6,-42.9,23,-42.9]];class _y{constructor(t=!1){this.lowSpec=t,this.group=new Ue,this.raycastTargets=[],this.bounds={minX:-32,maxX:xn.arena.east,minZ:-58,maxZ:xn.arena.south},this.colliders=[],this.waterZones=[],this.poolSpecs=[],this.water=null,this.steam=null,this.jets=null,this.bulbPositions=[],this.surf=new v1,this.shadowFocus=new E(1e9,0,1e9),this.buildGround(),this.buildPerimeter(),this.buildBuilding(),this.buildPools(),this.buildFurniture(),this.buildTrees(),this.buildSky(),this.buildLights(),this.buildGarlands()}box(t,e,n,i,s,o,a={}){const{yBase:l=0,collide:c=!0,shadow:h=!0}=a,u=new Ot(n,i,s);let f;a.glass?f=this.surf.glass(a.glass,n):a.surface?(f=this.surf.material(a.surface,a.tint),ni(u,new E(t,l+i/2,e),this.surf.scale(a.surface),a.rotateTex)):(f=new Yt({color:o,roughness:a.rough??.85,metalness:a.metal??0}),a.emissive!==void 0&&(f.emissive=new Mt(a.emissive),f.emissiveIntensity=a.emissiveIntensity??1));const d=new Ut(u,f);return d.position.set(t,l+i/2,e),d.castShadow=h,d.receiveShadow=!0,this.group.add(d),this.raycastTargets.push(d),c&&this.colliders.push({minX:t-n/2,maxX:t+n/2,minY:l,maxY:l+i,minZ:e-s/2,maxZ:e+s/2}),d}buildGround(){const t=new sn(320,320).rotateX(-Math.PI/2);ni(t,new E,this.surf.scale("snow"));const e=new Ut(t,this.surf.material("snow"));e.receiveShadow=!0,this.group.add(e),this.raycastTargets.push(e),this.box(0,-14.5,42,.04,18,0,{yBase:-.02,collide:!1,shadow:!1,surface:"tiles"})}buildPerimeter(){const t={surface:"planks"};for(let e=0;e<Kn.length;e++){const[n,i]=Kn[e],[s,o]=Kn[(e+1)%Kn.length],a=Math.abs(s-n)+1,l=Math.abs(o-i)+1;this.box((n+s)/2,(i+o)/2,a,2.6,l,0,t)}}buildBuilding(){const t={surface:"cladding",rotateTex:!0};this.box(-16.875,-27.5,8.25,6,8,0,t),this.box(-5.225,-25.25,4.55,6,3.5,0,t),((h,u,f,d)=>{const g=(h+u)/2,v=(f+d)/2;this.box(g,v,u-h,.5,d-f,1711135,{yBase:6,collide:!1}),this.box(g,v,u-h-.4,.12,d-f-.4,0,{yBase:6.5,collide:!1,shadow:!1,surface:"snow"})})(-21.5,-2.95,-31.7,-23);const n={surface:"panels"},i=rr+2.6;this.box(-12.275,-23.1,1.95,9.5,.8,0,n),this.box(-7.725,-23.1,1.95,9.5,.8,0,n),this.box(-10,-23.1,2.6,9.5-i,.8,0,{...n,yBase:i}),this.box(-10,-23.1,6.3,.12,.7,0,{yBase:9.5,collide:!1,shadow:!1,surface:"snow"}),this.buildSign(),this.box(-10,-21.5,10,rr,2.6,0,{surface:"tiles",tint:11120050}),this.box(6.835,-25.225,19.57,.04,3.45,0,{yBase:-.02,collide:!1,shadow:!1,surface:"tiles"});const s=N1(this.surf);this.group.add(s.shell,s.inside),this.colliders.push(...s.colliders),this.raycastTargets.push(...s.raycastTargets);const o=j1(this.surf);this.group.add(o.shell,o.inside),this.colliders.push(...o.colliders),this.raycastTargets.push(...o.raycastTargets);const a=[.84,.63,.42,.21];for(let h=0;h<a.length;h++)this.box(-10,-19.9+h*.55,7,a[h],.55,0,{surface:"tiles",tint:9212054});const l=[];for(const h of[-13.3,-6.7]){const u=[new E(h,1.95,-21.6),new E(h,1.95,-20.2),new E(h,1.11,-18.25),new E(h,.9,-17.6)],f=new E(h,1.58,-19.35);l.push(Sf(u,[[u[0],1.05],[u[1],1.05],[f,.63],[u[3],0]]))}const c=new Ut(Bn(l),this.surf.steel());c.castShadow=!0,this.group.add(c),this.raycastTargets.push(c)}buildSign(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#2e3238",e.fillRect(0,0,512,512),e.fillStyle="#f5f7fa",e.font="bold 92px Arial",e.textAlign="center",e.fillText("БАДЕН",256,180),e.fillText("БАДЕН",256,290),e.fillStyle="#0f1114",e.fillRect(146,340,220,64),e.fillStyle="#ffb066",e.font="46px Arial",e.fillText("термы",256,388);const n=new On(t);n.colorSpace=ge;const i=new Ut(new sn(5.2,5.2),new gn({map:n}));i.position.set(-10,6.4,-22.68),this.group.add(i)}buildPools(){this.buildSwimPool(),this.pool(43.5,-18.8,7,4.5,.6,1);const t=[{x:55.5,z:-35,along:"x",out:1,count:5,spacing:.8,topY:.42},{x:48.5,z:-39,along:"z",out:1,count:4,spacing:.8,topY:.42}];for(const n of t){const i=(n.count-1)*n.spacing+.9,[s,o]=n.along==="x"?[i,.7]:[.7,i];this.box(n.x,n.z,s,.62,o,0,{yBase:-.2,surface:"stone"})}this.jets=T1(t,this.surf.steel(),Fa),this.group.add(this.jets.pipes,this.jets.streams,this.jets.splashes),this.raycastTargets.push(this.jets.pipes);const e=Nn;this.water=new l1({pools:this.poolSpecs,waterY:Fa,lowSpec:this.lowSpec,sunDir:Oa,sunColor:e.sun,sky:{top:e.skyTop,mid:e.skyMid,horizon:e.skyHorizon},jets:this.jets.foam}),this.group.add(this.water.mesh),this.raycastTargets.push(this.water.mesh),this.steam=new m1(this.poolSpecs,Fa,this.lowSpec),this.group.add(this.steam.mesh)}buildSwimPool(){const t=xy,e=.5,n=.26,i={side:"w",from:Gt.z0,to:Gt.z1};this.poolSpecs.push({x:(t.x0+t.x1)/2,z:(t.z0+t.z1)/2,w:t.x1-t.x0,d:t.z1-t.z0,depth:t.depth,radius:t.radius,open:{side:"w",from:Gt.z0,to:Gt.z1}}),this.poolSpecs.push({x:(Gt.x0+t.x0)/2,z:(Gt.z0+Gt.z1)/2,w:t.x0-Gt.x0,d:Gt.z1-Gt.z0,depth:t.depth,radius:0,open:{side:"e",from:Gt.z0,to:Gt.z1}});const s=[Da(t.x0,t.x1,t.z0,t.z1,t.radius,e,n,[i]),Da(36.6,t.x0-e,Gt.z0,Gt.z1,0,e,n,[],["n"]),Da(38.3,t.x0-e,Gt.z0,Gt.z1,0,e,n,[],["s"])],o=Bn(s.map(h=>h.geometry));ni(o,new E,this.surf.scale("stone"));const a=new Ut(o,this.surf.material("stone"));a.castShadow=!0,a.receiveShadow=!0,this.group.add(a),this.raycastTargets.push(a);for(const h of s)for(const u of h.straight)this.colliders.push({minX:u.x0,maxX:u.x1,minY:0,maxY:n,minZ:u.z0,maxZ:u.z1});const l=(t.x0+t.x1)/2,c=(t.z0+t.z1)/2;this.box(l,c,t.x1-t.x0+4.5,.03,t.z1-t.z0+4.5,0,{collide:!1,shadow:!1,surface:"tiles"}),this.box(40.6,(Gt.z0+Gt.z1)/2,5.2,.03,Gt.z1-Gt.z0+2.4,0,{collide:!1,shadow:!1,surface:"tiles"}),this.box(54,-35,27,.04,28,0,{yBase:-.02,collide:!1,shadow:!1,surface:"planks"}),this.waterZones.push({x:l,z:c,w:t.x1-t.x0-.5,d:t.z1-t.z0-.5},{x:(Gt.x0+t.x0)/2,z:(Gt.z0+Gt.z1)/2,w:t.x0-Gt.x0,d:Gt.z1-Gt.z0-.4})}pool(t,e,n,i,s,o){const a=n-.5,l=i-.5;this.poolSpecs.push({x:t,z:e,w:a,d:l,depth:s,radius:o});const c=.5,h=.26,u=a1(t,e,a,l,o,c,h);ni(u,new E,this.surf.scale("stone"));const f=new Ut(u,this.surf.material("stone"));f.castShadow=!0,f.receiveShadow=!0,this.group.add(f),this.raycastTargets.push(f);const d=t-a/2+o,g=t+a/2-o,v=e-l/2+o,p=e+l/2-o;this.colliders.push({minX:d,maxX:g,minY:0,maxY:h,minZ:e-l/2-c,maxZ:e-l/2},{minX:d,maxX:g,minY:0,maxY:h,minZ:e+l/2,maxZ:e+l/2+c},{minX:t-a/2-c,maxX:t-a/2,minY:0,maxY:h,minZ:v,maxZ:p},{minX:t+a/2,maxX:t+a/2+c,minY:0,maxY:h,minZ:v,maxZ:p}),this.box(t,e,n+4,.03,i+4,0,{collide:!1,shadow:!1,surface:"tiles"}),this.waterZones.push({x:t,z:e,w:n-1,d:i-1})}buildFurniture(){const t=[];for(const a of[1.5,7.5,13.5])for(const l of[-11,-4,3])for(let c=0;c<3;c++)t.push({x:l+c,z:a,head:"n"});for(const a of[-42,-37,-32])for(let l=0;l<3;l++)t.push({x:65,z:a+l,head:"e"});for(const a of[46,51,56])for(let l=0;l<3;l++)t.push({x:a+l,z:-47,head:"n"});for(const a of[47,53,59])for(let l=0;l<3;l++)t.push({x:a+l,z:-23,head:"s"});const e=M1(t);this.group.add(e.mesh),this.raycastTargets.push(e.mesh),this.colliders.push(...e.colliders);const n=E1(3);n.position.set(-23,0,-14),this.group.add(n),this.raycastTargets.push(n),this.colliders.push({minX:-25.6,maxX:-20.4,minY:0,maxY:3,minZ:-16.6,maxZ:-11.4});const i=A1(3.2,2.3,this.surf.steel());i.position.set(24,0,14),this.group.add(i);for(const[a,l]of[[-1.6,-1.6],[1.6,-1.6],[-1.6,1.6],[1.6,1.6]])this.colliders.push({minX:24+a-.06,maxX:24+a+.06,minY:0,maxY:2.3,minZ:14+l-.06,maxZ:14+l+.06});const s=new Ut(new Ns(1.8,.9,10),new Yt({color:14182954,roughness:.8}));s.position.set(6,2.6,19),s.castShadow=!0,this.group.add(s),this.box(6,19,.12,2.4,.12,4474958),this.box(-23,17,7,3.4,5.5,0,{surface:"planks",rotateTex:!0,tint:13215874}),this.box(-23,17,8,.4,6.5,2365968,{yBase:3.4,collide:!1}),this.box(-23,17,7.6,.12,6.1,0,{yBase:3.8,collide:!1,shadow:!1,surface:"snow"}),this.box(-23,19.85,1.2,2,.14,0,{collide:!1,glass:"door"}),this.box(10,-18,4,2.6,3,0,{surface:"cladding",rotateTex:!0}),this.box(10,-18,3.9,.1,2.9,0,{yBase:2.6,collide:!1,shadow:!1,surface:"snow"}),this.box(10,-16.4,3.2,1,.15,0,{yBase:.9,collide:!1,glass:"facade"});const o={surface:"planks",tint:14074532};this.box(-4,-10,1.25,1.25,1.25,0,o),this.box(-2.6,-10.3,1.25,1.25,1.25,0,o),this.box(7,-12,1.25,1.25,1.25,0,o),this.box(-14,-6,1.25,1.25,1.25,0,o),this.box(13,-8,1.25,1.25,1.25,0,o)}buildTrees(){const t=[[-29,5],[-29,-8],[-28.5,28],[-18,29],[-5,29.5],[8,29],[20,29.5],[29,24],[29.5,8],[29,-6],[-27,-25],[-29,18],[16,28.5],[-15.5,4.5],[11.5,4],[-1,19.5],[14,16],[-28.5,-37],[-17,-36.5],[66,-13],[66,-52],[45,-55.5],[58,-55.8],[36,-10.8],[52,-10.6],[41.5,-54]],e=t.map(([h,u],f)=>({x:h,z:u,kind:"spruce",scale:.62+f*37%10/36}));for(const[h,u]of t)this.colliders.push({minX:h-.35,maxX:h+.35,minY:0,maxY:2.4,minZ:u-.35,maxZ:u+.35});let n=1592594996;const i=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296),s=this.lowSpec?65:175,o=[],a=3.5,l=Kn.map((h,u)=>{const f=Kn[(u+1)%Kn.length],d=Math.hypot(f[0]-h[0],f[1]-h[1]),g=[-(f[1]-h[1])/d,(f[0]-h[0])/d],v=(h[0]+f[0])/2+g[0]*.5,p=(h[1]+f[1])/2+g[1]*.5,m=au(v,p,Kn)?[-g[0],-g[1]]:g;return{a:h,b:f,len:d,out:m}}),c=l.reduce((h,u)=>h+u.len,0);for(let h=0;o.length<s&&h<9e3;h++){let u=i()*c;const f=l.find(m=>(u-=m.len)<0)??l[0],d=i()*1.3-.15,g=a+42*Math.pow(i(),1.7),v=f.a[0]+(f.b[0]-f.a[0])*d+f.out[0]*g,p=f.a[1]+(f.b[1]-f.a[1])*d+f.out[1]*g;au(v,p,Kn)||l.some(m=>Ty(v,p,m.a,m.b)<a)||o.some(([m,_])=>(m-v)**2+(_-p)**2<14)||o.push([v,p,g])}for(const[h,u,f]of o){const d=i()<.55,g=f>14;e.push({x:h,z:u,kind:d?"pine":"spruce",scale:d?.8+i()*.4:.85+i()*.55,far:g})}this.group.add(new R1(e,this.lowSpec).group)}buildSky(){const t=new Ut(new rn(120,32,16),bf({top:Nn.skyTop,mid:Nn.skyMid,horizon:Nn.skyHorizon}));t.position.set((this.bounds.minX+this.bounds.maxX)/2,0,(this.bounds.minZ+this.bounds.maxZ)/2),t.renderOrder=-1,t.frustumCulled=!1,this.group.add(t)}buildLights(){const t=Nn;this.group.add(new qx(t.hemiSky,t.hemiGround,t.hemiIntensity));const e=new tf(t.sun,t.sunIntensity);e.castShadow=!0;const n=this.lowSpec?1024:2048;e.shadow.mapSize.set(n,n),e.shadow.camera.left=-qs,e.shadow.camera.right=qs,e.shadow.camera.top=qs,e.shadow.camera.bottom=-qs,e.shadow.camera.near=5,e.shadow.camera.far=120,this.group.add(e,e.target),this.sun=e,this.followShadow(new E(-10,0,-16));const i=[[-16,-12],[16,-13],[-14,16],[18,4],[64.5,-24]];for(const[o,a]of i){this.box(o,a,.16,4.6,.16,2500652);const l=new Ut(new rn(.22,8,8),new gn({color:16760952}));l.position.set(o,4.5,a),this.group.add(l);const c=new pr(16752717,34,22,2);c.position.set(o,4.4,a),this.group.add(c)}const s=new pr(16767408,30,16,2);s.position.set(-4.5,rr+3,-31),this.group.add(s)}buildGarlands(){const t=(u,f,d,g)=>{for(let v=0;v<d;v++){const p=v/(d-1),m=u.clone().lerp(f,p);m.y-=Math.sin(p*Math.PI)*g,this.bulbPositions.push(m)}};t(new E(-20,5.9,-23.4),new E(-3.3,5.9,-23.4),15,.2),t(new E(5.1,5.9,-26.85),new E(16.5,5.9,-26.85),11,.2);const e=this.bulbPositions.length;t(new E(-21,5.2,-23.5),new E(-16,4.45,-12.2),14,.7),t(new E(24.6,5,-15.4),new E(16,4.45,-13.2),12,.6),t(new E(-16,4.45,-12),new E(16,4.45,-13),30,1.1);const n=new rn(.07,6,6),i=new gn({color:16756838}),s=new gn({color:13624575}),o=new _o(n,i,this.bulbPositions.length),a=new _o(n,s,e),l=new Rt;let c=0,h=0;this.bulbPositions.forEach((u,f)=>{l.setPosition(u),f<e?a.setMatrixAt(h++,l):o.setMatrixAt(c++,l)}),o.count=c,this.group.add(o,a)}update(t,e){var n,i,s;(n=this.water)==null||n.update(t),(i=this.steam)==null||i.update(t),(s=this.jets)==null||s.update(t),e&&this.followShadow(e)}followShadow(t){if(this.shadowFocus.distanceToSquared(t)<.25)return;this.shadowFocus.copy(t);const e=2*qs/this.sun.shadow.mapSize.x,n=yy.copy(Oa).normalize(),i=My.crossVectors(wy,n).normalize(),s=Sy.crossVectors(n,i),o=Math.round(t.dot(i)/e)*e,a=Math.round(t.dot(s)/e)*e,l=by.copy(i).multiplyScalar(o).addScaledVector(s,a).addScaledVector(n,t.dot(n));this.sun.target.position.copy(l),this.sun.position.copy(l).add(Oa)}applyEnvironment(t){const e=Nn;this.surf.setEnvMap(U1(t,{top:e.skyTop,mid:e.skyMid,horizon:e.skyHorizon}))}onResize(t){var e;(e=this.water)==null||e.setSize(t)}groundHeightAt(t,e,n){let i=0;for(const s of this.colliders)t>=s.minX-.05&&t<=s.maxX+.05&&e>=s.minZ-.05&&e<=s.maxZ+.05&&s.maxY<=n+ru&&s.maxY>i&&(i=s.maxY);return i}resolveCapsule(t,e,n){for(const s of this.colliders){if(t.y+ru>=s.maxY||t.y+n<=s.minY)continue;const o=Math.min(Math.max(t.x,s.minX),s.maxX),a=Math.min(Math.max(t.z,s.minZ),s.maxZ),l=t.x-o,c=t.z-a,h=l*l+c*c;if(!(h>=e*e))if(h>1e-8){const u=Math.sqrt(h);t.x=o+l/u*e,t.z=a+c/u*e}else{const u=t.x-(s.minX-e),f=s.maxX+e-t.x,d=t.z-(s.minZ-e),g=s.maxZ+e-t.z,v=Math.min(u,f,d,g);v===u?t.x=s.minX-e:v===f?t.x=s.maxX+e:v===d?t.z=s.minZ-e:t.z=s.maxZ+e}}const i=this.bounds;t.x=Math.min(Math.max(t.x,i.minX+1),i.maxX-1),t.z=Math.min(Math.max(t.z,i.minZ+1),i.maxZ-1)}allColliders(){return this.colliders}isInWater(t,e){for(const n of this.waterZones)if(Math.abs(t-n.x)<n.w/2&&Math.abs(e-n.z)<n.d/2)return!0;return!1}randomSpawnPoint(t){const e=ou.reduce((a,[l,c,h,u])=>a+Math.hypot(h-l,u-c),0),n=()=>{let a=Math.random()*e;for(const[l,c,h,u]of ou){const f=Math.hypot(h-l,u-c);if((a-=f)<=0||f===0){const d=Math.random();return new E(l+(h-l)*d,0,c+(u-c)*d)}}return new E(0,0,29)};if(!t)return n();const i=xn.waves.spawnRadius;let s=n(),o=1/0;for(let a=0;a<4;a++){const l=a===0?s:n(),c=Math.hypot(l.x-t.x,l.z-t.z),h=c<14?1e3-c:Math.abs(c-i);h<o&&(o=h,s=l)}return s}}const yy=new E,My=new E,Sy=new E,wy=new E(0,1,0),by=new E;function au(r,t,e){let n=!1;for(let i=0,s=e.length-1;i<e.length;s=i++){const[o,a]=e[i],[l,c]=e[s];a>t!=c>t&&r<(l-o)*(t-a)/(c-a)+o&&(n=!n)}return n}function Ty(r,t,e,n){const i=n[0]-e[0],s=n[1]-e[1],o=Math.max(0,Math.min(1,((r-e[0])*i+(t-e[1])*s)/(i*i+s*s)));return Math.hypot(r-(e[0]+i*o),t-(e[1]+s*o))}const Mn=.5,js=.31,Ey=1.7,mi=.45;class Ay{constructor(t){this.cooldown=0,this.lastTarget=new E(1e9,0,1e9);const e=t.bounds;this.x0=e.minX,this.z0=e.minZ,this.nx=Math.ceil((e.maxX-e.minX)/Mn),this.nz=Math.ceil((e.maxZ-e.minZ)/Mn);const n=this.nx*this.nz;this.floor=new Float32Array(n),this.blocked=new Uint8Array(n),this.dirX=new Int8Array(n),this.dirZ=new Int8Array(n),this.dist=new Int32Array(n),this.queue=new Int32Array(n);const i=t.allColliders(),s=4,o=Math.ceil(this.nx*Mn/s),a=Math.ceil(this.nz*Mn/s),l=Array.from({length:o*a},()=>[]);for(const u of i){const f=Math.max(0,Math.floor((u.minX-mi-this.x0)/s)),d=Math.min(o-1,Math.floor((u.maxX+mi-this.x0)/s)),g=Math.max(0,Math.floor((u.minZ-mi-this.z0)/s)),v=Math.min(a-1,Math.floor((u.maxZ+mi-this.z0)/s));for(let p=g;p<=v;p++)for(let m=f;m<=d;m++)l[p*o+m].push(u)}const c=(u,f)=>l[Math.min(a-1,Math.floor((f-this.z0)/s))*o+Math.min(o-1,Math.floor((u-this.x0)/s))],h=[];for(let u=0;u<this.nz;u++){const f=this.z0+(u+.5)*Mn;for(let d=0;d<this.nx;d++){const g=this.x0+(d+.5)*Mn;h.length=0;for(const p of c(g,f))g>=p.minX&&g<=p.maxX&&f>=p.minZ&&f<=p.maxZ&&h.push(p);let v=0;for(let p=!0;p;){p=!1;for(const m of h)m.minY<=v+js&&m.maxY>v&&(v=m.maxY,p=!0)}this.floor[u*this.nx+d]=v}}for(let u=0;u<this.nz;u++){const f=this.z0+(u+.5)*Mn;for(let d=0;d<this.nx;d++){const g=this.x0+(d+.5)*Mn,v=u*this.nx+d,p=this.floor[v];let m=0;for(const _ of c(g,f))if(!(_.maxY<=p+js||_.minY>=p+Ey)&&g>_.minX-mi&&g<_.maxX+mi&&f>_.minZ-mi&&f<_.maxZ+mi){m=1;break}this.blocked[v]=m}}}update(t,e){this.cooldown-=t;const n=this.lastTarget.distanceToSquared(e)>1;this.cooldown>0&&!n||this.cooldown>0&&n&&this.cooldown>.1||(this.cooldown=.3,this.lastTarget.copy(e),this.compute(e.x,e.y,e.z))}direction(t,e,n){const i=this.cellX(t),s=this.cellZ(e),o=s*this.nx+i;if(!this.blocked[o]&&this.dist[o]>0)return n.set(this.dirX[o],0,this.dirZ[o]).normalize();if(this.dist[o]===0)return null;let a=-1,l=1/0;for(let u=-2;u<=2;u++)for(let f=-2;f<=2;f++){const d=i+f,g=s+u;if(d<0||g<0||d>=this.nx||g>=this.nz)continue;const v=g*this.nx+d;if(this.blocked[v]||this.dist[v]<0)continue;const p=this.dist[v]+Math.hypot(f,u)*.5;p<l&&(l=p,a=v)}if(a<0)return null;const c=this.x0+(a%this.nx+.5)*Mn,h=this.z0+((a/this.nx|0)+.5)*Mn;return n.set(c-t,0,h-e),n.lengthSq()>1e-6?n.normalize():null}cellX(t){return Math.min(this.nx-1,Math.max(0,Math.floor((t-this.x0)/Mn)))}cellZ(t){return Math.min(this.nz-1,Math.max(0,Math.floor((t-this.z0)/Mn)))}usable(t,e){return!this.blocked[t]&&Math.abs(this.floor[t]-e)<=.6}compute(t,e,n){const i=this.nx;this.dist.fill(-1);let s=this.cellX(t),o=this.cellZ(n);if(!this.usable(o*i+s,e))t:for(let h=1;h<10;h++)for(let u=-h;u<=h;u++)for(let f=-h;f<=h;f++){const d=s+f,g=o+u;if(!(d<0||g<0||d>=i||g>=this.nz)&&this.usable(g*i+d,e)){s=d,o=g;break t}}let a=0,l=0;const c=o*i+s;for(this.dist[c]=0,this.dirX[c]=0,this.dirZ[c]=0,this.queue[l++]=c;a<l;){const h=this.queue[a++],u=h%i,f=h/i|0,d=this.floor[h];for(let g=-1;g<=1;g++)for(let v=-1;v<=1;v++){if(v===0&&g===0)continue;const p=u+v,m=f+g;if(p<0||m<0||p>=i||m>=this.nz)continue;const _=m*i+p;if(!(this.dist[_]!==-1||this.blocked[_])&&!(Math.abs(this.floor[_]-d)>js)){if(v!==0&&g!==0){const x=f*i+p,M=m*i+u;if(this.blocked[x]||this.blocked[M]||Math.abs(this.floor[x]-d)>js||Math.abs(this.floor[M]-d)>js)continue}this.dist[_]=this.dist[h]+1,this.dirX[_]=-v,this.dirZ[_]=-g,this.queue[l++]=_}}}}}const qe=xn.camera,ds=new E,lu=new E,no=new E,cu=new E;class Ry{constructor(t,e){this.camera=t,this.level=e,this.yaw=0,this.pitch=-.12,this.lastDist=qe.dist,this.orbit=0,this.aiming=!1,this.orbiting=!1,this.curDist=qe.dist,this.curShoulder=qe.shoulder,this.raycaster=new nf,this.raycaster.layers.enableAll()}handleMouse(t,e){this.orbiting?this.orbit-=t*qe.sens*1.6:this.yaw-=t*qe.sens,this.pitch=Le.clamp(this.pitch-e*qe.sens,qe.minPitch,qe.maxPitch)}setAiming(t){this.aiming=t}get isAiming(){return this.aiming}setOrbiting(t){this.orbiting=t}get isOrbiting(){return this.orbiting||Math.abs(this.orbit)>.05}kick(t){this.pitch=Le.clamp(this.pitch+t,qe.minPitch,qe.maxPitch),this.yaw+=(Math.random()-.5)*t*.6}update(t,e){const n=1-Math.exp(-12*t);this.curDist+=((this.aiming?qe.aimDist:qe.dist)-this.curDist)*n,this.curShoulder+=((this.aiming?qe.aimShoulder:qe.shoulder)-this.curShoulder)*n;const i=this.aiming?qe.aimFov:qe.fov;this.camera.fov+=(i-this.camera.fov)*n,this.camera.updateProjectionMatrix(),!this.orbiting&&this.orbit!==0&&(this.orbit=Math.atan2(Math.sin(this.orbit),Math.cos(this.orbit)),this.orbit*=Math.exp(-7*t),Math.abs(this.orbit)<.001&&(this.orbit=0));const s=this.yaw+this.orbit;ds.copy(e),ds.y+=qe.height,lu.set(Math.cos(s),0,-Math.sin(s)),ds.addScaledVector(lu,this.curShoulder),no.set(Math.sin(s)*Math.cos(this.pitch),-Math.sin(this.pitch),Math.cos(s)*Math.cos(this.pitch)),this.raycaster.set(ds,no),this.raycaster.far=this.curDist+.3;const o=this.raycaster.intersectObjects(this.level.raycastTargets,!1);let a=this.curDist;o.length>0&&(a=Math.max(o[0].distance-.25,.35)),this.lastDist=a,this.camera.position.copy(ds).addScaledVector(no,a),cu.copy(ds).addScaledVector(no,-8),this.camera.lookAt(cu)}}const dn=xn.player,an=new E,Cy=new E(0,1,0),Zs=new E;class Py{constructor(t,e,n){this.input=t,this.camera=e,this.level=n,this.health=new _f(dn.maxHp),this.position=new E(-10,0,-16),this.grounded=!0,this.walkPhase=0,this.deathT=0,this.vy=0,this.sinceDamage=999,this.model=null,this.mixer=null,this.actions=new Map,this.currentAction="",this.finishedAction=null,this.deathPlayed=!1,this.rifleProp=null,this.beardProp=null,this.handBone=null,this.headBone=null,this.mesh=this.buildMesh(),this.health.onDamage(()=>{this.sinceDamage=0}),vn.on("shotFired",()=>this.onShot())}attachModel(t){for(const i of[...this.mesh.children])i.visible=!1;const e=vf(t.scene),n=new En().setFromObject(e).getSize(new E);e.scale.setScalar(n.y>0?dn.height/n.y:.01),e.rotation.y=Math.PI,this.mesh.add(e),this.model=e,this.mixer=new ef(e);for(const[i,s]of t.clips)this.actions.set(i,this.mixer.clipAction(s));this.mixer.addEventListener("finished",i=>{this.currentAction!=="rifle_fire"||i.action!==this.actions.get("rifle_fire")||(this.finishedAction=i.action,this.currentAction="")}),this.dressUpHero(e),this.play("rifle_idle"),this.groundModel(e)}groundModel(t){if(!this.mixer)return;this.mixer.update(0),this.mesh.updateMatrixWorld(!0);const e=new En;if(t.traverse(i=>{i.isSkinnedMesh&&e.expandByObject(i,!0)}),e.isEmpty())return;const n=this.mesh.worldToLocal(new E(0,e.min.y,0)).y;Math.abs(n)>.005&&Math.abs(n)<.15&&(t.position.y-=n,console.info(`[models] герой: стопы на пол (${(-n*100).toFixed(1)} см)`))}dressUpHero(t){const e=lc().stylize===!0;e&&t.traverse(u=>{const f=u;if(!f.isMesh)return;const d=Array.isArray(f.material)?f.material:[f.material];for(const g of d){const v=g;v.name==="Topmat"?v.color.set(2302759):v.name==="Bottommat"?v.color.set(2898518):v.name==="Hairmat"?v.color.set(3812124):v.name==="Shoesmat"&&v.color.set(7303798)}}),this.headBone=Xh(t,"mixamorigHead"),this.handBone=Xh(t,"mixamorigRightHand");const n=new Set;t.traverse(u=>{const f=u;f.isSkinnedMesh&&f.skeleton&&f.skeleton.bones.forEach(d=>n.add(d))});const i=(u,f,d,g)=>{const v=[];t.traverse(p=>{p.isBone&&p.name===u&&v.push(p)});for(const p of v){if(!n.has(p))continue;const m=p.children.find(A=>A.isBone&&A.name===f&&A.position.lengthSq()>1e-6);if(!m)continue;const _=p.getWorldScale(new E).y||1,x=m.position.clone(),M=x.length(),D=new Ut(new fe(d/_,d*.88/_,M*1.06,10),g);D.quaternion.setFromUnitVectors(new E(0,1,0),x.clone().normalize()),D.position.copy(x).multiplyScalar(.5),D.castShadow=!0,p.add(D);return}};if(e){const u=new Yt({color:2042434,roughness:.85});i("mixamorigLeftLeg","mixamorigLeftFoot",.078,u),i("mixamorigRightLeg","mixamorigRightFoot",.078,u);const f=new Yt({map:this.makeTattooTexture(),roughness:.8});i("mixamorigLeftForeArm","mixamorigLeftHand",.047,f),i("mixamorigRightForeArm","mixamorigRightHand",.047,f)}if(e&&this.headBone){const u=this.headBone,f=new Ut(new rn(.055,10,8),new Yt({color:4863524,roughness:.95}));f.castShadow=!0,this.mesh.updateWorldMatrix(!0,!0);const d=this.mesh.getWorldQuaternion(new be).invert().multiply(u.getWorldQuaternion(new be)),g=_=>{const x=[new E(1,0,0),new E(-1,0,0),new E(0,1,0),new E(0,-1,0),new E(0,0,1),new E(0,0,-1)];let M=x[0],D=-2;for(const A of x){const C=A.clone().applyQuaternion(d).dot(_);C>D&&(D=C,M=A)}return M},v=g(new E(0,0,-1)),p=g(new E(0,1,0)),m=u.getWorldScale(new E).y||1;f.scale.set(.8/m,.55/m,.6/m),f.position.copy(v).multiplyScalar(.055/m).addScaledVector(p,.025/m),u.add(f),this.beardProp=f}const s=new Ue,o=new Yt({color:2237738,roughness:.45,metalness:.6}),a=new Ut(new Ot(.04,.07,.34),o);s.add(a);const l=new Ut(new fe(.013,.013,.28,8),o);l.rotation.x=Math.PI/2,l.position.set(0,.016,-.29),s.add(l);const c=new Ut(new Ot(.035,.085,.14),new Yt({color:3812380,roughness:.8}));c.position.set(0,-.015,.2),s.add(c),s.traverse(u=>{u.castShadow=!0});const h=new de;h.position.set(0,.016,-.43),s.add(h),s.visible=!!this.handBone,this.mesh.add(s),this.rifleProp=s,this.handBone&&(this.muzzleAnchor=h)}updateProps(){this.model&&this.handBone&&this.rifleProp&&(this.handBone.getWorldPosition(Zs),this.mesh.worldToLocal(Zs),this.rifleProp.position.set(Zs.x,Zs.y+.02,Zs.z-.1),this.rifleProp.rotation.x=this.camera.isAiming?Le.clamp(this.camera.pitch,-.8,.8):0)}play(t,e=.2,n=!1){if(!this.mixer||this.currentAction===t)return;const i=this.actions.get(t);if(!i)return;const s=this.actions.get(this.currentAction)??this.finishedAction??void 0;this.finishedAction=null,i.reset(),n?(i.setLoop(Js,1),i.clampWhenFinished=!0):i.setLoop(Bl,1/0),i.play(),s&&s!==i&&s.crossFadeTo(i,e,!1),this.currentAction=t}onShot(){if(!this.mixer||!this.grounded||this.currentAction!=="rifle_idle"&&this.currentAction!=="rifle_fire")return;const t=this.actions.get("rifle_fire");if(!t)return;const e=this.currentAction!=="rifle_fire"?this.actions.get(this.currentAction):void 0;t.reset().setLoop(Js,1),t.clampWhenFinished=!0,t.play(),e&&e.crossFadeTo(t,.06,!1),this.currentAction="rifle_fire"}buildMesh(){const t=new Ue,e=(g,v=.8)=>new Yt({color:g,roughness:v}),n=e(14264454),i=e(2832990),s=e(1513500,.9),o=e(4600607,.95),a=(g,v,p,m,_,x)=>{const M=new Ut(v,p);return M.position.set(m,_,x),M.castShadow=!0,g.add(M),M},l=[];for(const g of[-1,1]){const v=new Ue;v.position.set(g*.11,.86,0),a(v,new Ot(.17,.72,.2),i,0,-.36,0),a(v,new Ot(.2,.05,.37),e(15263458,.6),0,-.835,-.045),a(v,new Ot(.19,.1,.3),e(1315862,.5),0,-.76,0),a(v,new Ot(.18,.08,.12),e(9276816,.7),0,-.775,-.155),t.add(v),l.push(v)}[this.legL,this.legR]=l,a(t,new Ot(.5,.62,.27),s,0,1.16,0);const c=new Ut(new sn(.2,.24),new Yt({map:this.makePrintTexture(),roughness:.9}));c.position.set(0,1.2,-.137),c.rotation.y=Math.PI,t.add(c);const h=new Ut(new vr(.095,.011,6,16),e(789516,.6));h.position.set(0,1.46,-.02),h.rotation.x=Math.PI/2-.3,t.add(h);const u=new Yt({map:this.makeTattooTexture(),roughness:.85}),f=g=>{const v=new Ue;return v.position.set(g*.3,1.42,0),a(v,new Ot(.15,.2,.22),s,0,-.06,0),a(v,new fe(.06,.055,.42,8),u,g*.01,-.37,0),t.add(v),v};this.armL=f(-1),this.armR=f(1),a(this.armR,new Ot(.07,.1,.72),e(2237738,.4),0,-.34,-.28),this.muzzleAnchor=new de,this.muzzleAnchor.position.set(0,-.34,-.66),this.armR.add(this.muzzleAnchor);const d=new Yt({map:this.makeFaceTexture(),roughness:.85});return a(t,new fe(.07,.08,.1,8),n,0,1.5,0),a(t,new Ot(.26,.3,.24),[n,n,o,n,o,d],0,1.66,0),a(t,new Ot(.27,.1,.25),o,0,1.82,.01),a(t,new Ot(.24,.09,.05),e(7031347,.95),0,1.54,-.13),t}makeFaceTexture(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#d9a886",e.fillRect(0,0,128,128),e.fillStyle="#46331f",e.fillRect(0,0,128,18),e.fillRect(0,18,9,46),e.fillRect(119,18,9,46),e.fillStyle="#4a3826",e.fillRect(28,40,26,6),e.fillRect(74,40,26,6),e.fillStyle="#f2ede6",e.fillRect(32,52,20,10),e.fillRect(76,52,20,10),e.fillStyle="#6c8193",e.fillRect(38,52,9,10),e.fillRect(82,52,9,10),e.fillStyle="#1b1b1b",e.fillRect(41,55,4,5),e.fillRect(85,55,4,5),e.fillStyle="rgba(90,55,30,0.25)",e.fillRect(60,58,8,22),e.fillStyle="#6b4a33",e.fillRect(6,86,116,42),e.fillRect(0,64,11,30),e.fillRect(117,64,11,30),e.fillStyle="#4e3323",e.fillRect(52,98,24,5);const n=new On(t);return n.colorSpace=ge,n.magFilter=Ke,n}makeTattooTexture(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#cfa07e",e.fillRect(0,0,128,128),e.strokeStyle="rgba(38,52,72,0.9)";for(let i=0;i<26;i++)e.lineWidth=2+Math.random()*2.5,e.beginPath(),e.arc(Math.random()*128,Math.random()*128,5+Math.random()*16,0,1+Math.random()*4.5),e.stroke();e.fillStyle="rgba(38,52,72,0.75)";for(let i=0;i<6;i++)e.beginPath(),e.ellipse(Math.random()*128,Math.random()*128,3+Math.random()*6,8+Math.random()*14,Math.random()*Math.PI,0,Math.PI*2),e.fill();e.strokeStyle="rgba(38,52,72,0.85)",e.lineWidth=3,e.beginPath(),e.moveTo(0,30),e.lineTo(128,24),e.stroke(),e.beginPath(),e.moveTo(0,92),e.lineTo(128,98),e.stroke();const n=new On(t);return n.colorSpace=ge,n.wrapS=on,n.wrapT=on,n}makePrintTexture(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d");e.fillStyle="#17181c",e.fillRect(0,0,64,64),e.fillStyle="#2a2d33",e.fillRect(10,6,44,52),e.fillStyle="#e8e8e8",e.beginPath(),e.arc(32,16,3,0,Math.PI*2),e.fill(),e.fillStyle="rgba(230,230,230,0.7)",e.fillRect(20,28,24,2),e.fillStyle="#dcdcdc",e.fillRect(26,40,3,12),e.fillRect(35,40,3,12);const n=new On(t);return n.colorSpace=ge,n.magFilter=Ke,n}muzzleWorld(t){return this.muzzleAnchor.getWorldPosition(t)}update(t,e=!1){an.set(0,0,0),this.input.isDown("KeyW")&&(an.z-=1),this.input.isDown("KeyS")&&(an.z+=1),this.input.isDown("KeyA")&&(an.x-=1),this.input.isDown("KeyD")&&(an.x+=1),an.x+=this.input.touchMove.x,an.z+=this.input.touchMove.z;const n=an.lengthSq();n>1&&an.normalize(),n>1e-4?an.applyAxisAngle(Cy,this.camera.yaw):an.set(0,0,0);const i=this.camera.isAiming;let s=i?dn.aimSpeed:this.input.isDown("ShiftLeft")?dn.sprintSpeed:dn.speed;this.level.isInWater(this.position.x,this.position.z)&&(s*=dn.waterSlow),this.position.x+=an.x*s*t,this.position.z+=an.z*s*t,this.level.resolveCapsule(this.position,dn.radius,dn.height),this.input.wasPressed("Space")&&this.grounded&&(this.vy=dn.jumpSpeed,this.grounded=!1),this.vy-=dn.gravity*t,this.position.y+=this.vy*t;const o=this.level.groundHeightAt(this.position.x,this.position.z,Math.max(this.position.y,0));this.position.y<=o&&this.vy<=0?(this.position.y=o,this.vy=0,this.grounded=!0):this.position.y>o+.02&&(this.grounded=!1),this.sinceDamage+=t,this.sinceDamage>dn.regenDelay&&!this.health.isDead&&this.health.heal(dn.regenRate*t);const a=an.lengthSq()>0,l=a&&this.grounded;l&&(this.walkPhase+=t*s*2.1);const c=l?Math.sin(this.walkPhase)*.55:0,h=1-Math.exp(-14*t);this.legL.rotation.x+=(c-this.legL.rotation.x)*h,this.legR.rotation.x+=(-c-this.legR.rotation.x)*h,this.armL.rotation.x+=(-c*.5-this.armL.rotation.x)*h;const u=i?Le.clamp(this.camera.pitch,-.8,.8):c*.15-.05;if(this.armR.rotation.x+=(u-this.armR.rotation.x)*h,this.model&&this.mixer){let f;this.grounded?e?f="rifle_reload":a?f=s>dn.speed+.5?"rifle_run":"rifle_walk":f="rifle_idle":f="jump",this.currentAction==="rifle_fire"&&f==="rifle_idle"||this.play(f,.22,f==="jump"),this.mixer.update(t)}this.mesh.position.copy(this.position),this.mesh.rotation.y=this.camera.yaw,this.updateProps()}updateDeath(t){if(this.deathT+=t,this.model&&this.mixer){if(!this.deathPlayed){this.deathPlayed=!0;const e=this.actions.get("death");if(e){const n=this.actions.get(this.currentAction)??this.finishedAction??void 0;this.finishedAction=null,e.reset().setLoop(Js,1),e.clampWhenFinished=!0,e.play(),n&&n!==e&&n.crossFadeTo(e,.15,!1),this.currentAction="death"}}this.mixer.update(t),this.updateProps()}else this.mesh.rotation.x=-Math.min(this.deathT/.6,1)*1.45}tickIdle(t){var e;(e=this.mixer)==null||e.update(t),this.updateProps()}reset(){this.position.set(-10,0,-16),this.vy=0,this.grounded=!0,this.sinceDamage=999,this.walkPhase=0,this.deathT=0,this.deathPlayed=!1,this.mesh.rotation.x=0,this.mixer&&(this.mixer.stopAllAction(),this.currentAction="",this.finishedAction=null,this.play("rifle_idle")),this.health.reset()}}const Sn=xn.weapon,gi=new E,Ba=new E,ps=new E;class Iy{constructor(t,e,n,i){this.effects=t,this.level=e,this.sound=i,this.mag=Sn.magSize,this.reloading=!1,this.reloadLeft=0,this.cooldown=0,this.raycaster=new nf,this.raycaster.layers.enableAll(),this.flash=new pr(16756838,0,9,2),n.add(this.flash)}update(t,e,n,i,s,o){if(this.cooldown=Math.max(0,this.cooldown-t),this.flash.intensity*=Math.exp(-30*t),this.reloading){this.reloadLeft-=t,this.reloadLeft<=0&&(this.reloading=!1,this.mag=Sn.magSize);return}if(n&&this.mag<Sn.magSize||this.mag===0){this.startReload();return}e&&this.cooldown<=0&&this.shoot(i,s,o)}shoot(t,e,n){if(this.mag<=0||this.reloading)return;this.cooldown=Sn.fireInterval,this.mag--;const i=t.camera;i.getWorldDirection(gi);const s=t.isAiming?Sn.spreadAim:Sn.spreadHip;gi.x+=(Math.random()-.5)*2*s,gi.y+=(Math.random()-.5)*2*s,gi.z+=(Math.random()-.5)*2*s,gi.normalize(),Ba.copy(i.position).addScaledVector(gi,t.lastDist+.2);const o=[...this.level.raycastTargets];for(const l of n)l.isDead||o.push(...l.hitMeshes);this.raycaster.set(Ba,gi),this.raycaster.far=Sn.range;const a=this.raycaster.intersectObjects(o,!1);if(a.length>0){const l=a[0];ps.copy(l.point);const c=l.object.userData.zombie;c?(c.health.damage(Sn.damage),this.effects.blood(ps)):l.object.userData.water?this.effects.splash(ps):this.effects.impact(ps)}else ps.copy(Ba).addScaledVector(gi,Sn.range);this.effects.tracer(e,ps),this.flash.position.copy(e),this.flash.intensity=60,this.sound.shot(),vn.emit("shotFired"),t.kick(Sn.recoil)}startReload(){this.reloading=!0,this.reloadLeft=Sn.reloadTime,this.sound.reload()}reset(){this.mag=Sn.magSize,this.reloading=!1,this.cooldown=0}}const vi=xn.waves;class Ly{constructor(t,e,n){this.scene=t,this.level=e,this.flow=n,this.zombies=[],this.wave=0,this.score=0,this.kills=0,this.toSpawn=0,this.spawnTimer=0,this.intermission=0,this.active=!1,this.lastPlayer=new E(-10,0,-16)}startGame(){this.active=!0,this.wave=0,this.score=0,this.kills=0,this.intermission=vi.firstDelay}get remainingThreat(){let t=0;for(const e of this.zombies)e.isDead||t++;return t+this.toSpawn}update(t,e,n){if(this.active){this.lastPlayer.copy(e),n&&this.flow.update(t,e),this.intermission>0?(this.intermission-=t,this.intermission<=0&&this.startWave()):this.toSpawn>0&&(this.spawnTimer-=t,this.spawnTimer<=0&&this.remainingThreat-this.toSpawn<vi.maxAlive&&(this.spawnTimer=vi.spawnInterval,this.spawnZombie(),this.toSpawn--));for(let i=this.zombies.length-1;i>=0;i--){const s=this.zombies[i];s.update(t,e,this.zombies,n),s.expired&&(s.dispose(this.scene),this.zombies.splice(i,1))}n&&this.wave>0&&this.toSpawn===0&&this.intermission<=0&&this.zombies.every(i=>i.isDead)&&(this.score+=vi.clearBonus,vn.emit("waveCleared",this.wave),this.intermission=vi.intermission)}}startWave(){this.wave++,this.toSpawn=vi.baseCount+this.wave*vi.perWave,this.spawnTimer=0,vn.emit("waveStarted",this.wave,this.toSpawn)}spawnZombie(){const t=new Eo(this.level.randomSpawnPoint(this.lastPlayer),this.wave,this.level,this.flow);t.health.onDeath(()=>{this.kills++,this.score+=vi.killScore+this.wave*2,vn.emit("zombieKilled",t.position.x,t.position.y,t.position.z)}),this.scene.add(t.mesh),this.zombies.push(t)}reset(){for(const t of this.zombies)t.dispose(this.scene);this.zombies=[],this.active=!1,this.wave=0,this.toSpawn=0,this.intermission=0}}const ka=xn.pickups;class Dy{constructor(t,e){this.scene=t,this.sound=e,this.list=[]}maybeDrop(t,e,n){Math.random()>ka.dropChance||this.drop(t,e,n)}drop(t,e,n){const i=new Ue,s=new Ut(new Ot(.32,.32,.32),new Yt({color:15921386,roughness:.5}));s.castShadow=!0,i.add(s);const o=new Yt({color:13777711,emissive:13777711,emissiveIntensity:.55}),a=new Ut(new Ot(.2,.07,.34),o),l=new Ut(new Ot(.07,.2,.34),o);i.add(a,l),i.position.set(t,e+.45,n),this.scene.add(i),this.list.push({mesh:i,ttl:ka.lifetime,t:Math.random()*Math.PI*2,baseY:e})}update(t,e,n){for(let i=this.list.length-1;i>=0;i--){const s=this.list[i];if(s.ttl-=t,s.t+=t,s.mesh.rotation.y+=t*2,s.mesh.position.y=s.baseY+.45+Math.sin(s.t*3)*.08,s.ttl<3&&(s.mesh.visible=Math.sin(s.ttl*12)>-.4),Math.hypot(e.x-s.mesh.position.x,e.z-s.mesh.position.z)<1.15&&Math.abs(e.y-s.baseY)<1&&n.current<n.max&&!n.isDead){n.heal(ka.healAmount),this.sound.pickup(),this.remove(i);continue}s.ttl<=0&&this.remove(i)}}remove(t){const e=this.list[t];this.scene.remove(e.mesh),e.mesh.traverse(n=>{const i=n;i.geometry&&i.geometry.dispose(),i.material&&(Array.isArray(i.material)?i.material:[i.material]).forEach(s=>s.dispose())}),this.list.splice(t,1)}reset(){for(let t=this.list.length-1;t>=0;t--)this.remove(t)}}class Uy{constructor(){this.el={crosshair:document.getElementById("crosshair"),hpFill:document.getElementById("hp-fill"),hpText:document.getElementById("hp-text"),ammo:document.getElementById("ammo"),wave:document.getElementById("wave"),score:document.getElementById("score"),banner:document.getElementById("banner"),vignette:document.getElementById("vignette"),overlay:document.getElementById("overlay"),overlayTitle:document.getElementById("overlay-title"),overlaySub:document.getElementById("overlay-sub"),overlayHint:document.getElementById("overlay-hint"),keys:document.getElementById("keys")},this.keysHidden=!1,this.touchMode=!1,this.mode=null,this.bannerTimer=0,this.hurt=0,this.lastText=new Map,vn.on("playerDamaged",()=>{this.hurt=Math.min(this.hurt+.7,1)}),vn.on("waveStarted",(t,e)=>this.showBanner(`ВОЛНА ${t}`,`зомби: ${e}`)),vn.on("waveCleared",()=>this.showBanner("ВОЛНА ЗАЧИЩЕНА",`бонус +${xn.waves.clearBonus} · лечение +${xn.waves.clearHeal} HP`))}toggleKeys(){this.keysHidden=!this.keysHidden}get overlayMode(){return this.mode}update(t,e){this.bannerTimer>0&&(this.bannerTimer-=t,this.bannerTimer<=0&&this.el.banner.classList.remove("show")),this.hurt=Math.max(0,this.hurt-this.hurt*3*t);const n=e.hp/e.maxHp<.3?.25:0;this.el.vignette.style.opacity=String(Math.min(this.hurt*.9+n,1)),this.setText(this.el.hpText,String(Math.ceil(e.hp))),this.el.hpFill.style.width=`${Math.max(e.hp,0)/e.maxHp*100}%`,this.el.hpFill.classList.toggle("low",e.hp/e.maxHp<.35),this.setText(this.el.ammo,e.reloading?"ПЕРЕЗАРЯДКА…":`${e.mag} / ∞`),this.el.ammo.classList.toggle("reloading",e.reloading),this.setText(this.el.wave,e.wave>0?`ВОЛНА ${e.wave} · ЗОМБИ ${e.threat}`:"ВОЛНА —"),this.setText(this.el.score,`СЧЁТ ${e.score}`),this.el.crosshair.classList.toggle("aiming",e.aiming),this.el.crosshair.classList.toggle("hidden",!e.inGame),this.el.keys.classList.toggle("hidden",!e.inGame||this.keysHidden||this.touchMode)}showBanner(t,e){this.el.banner.innerHTML=`${t}<small>${e}</small>`,this.el.banner.classList.add("show"),this.bannerTimer=2.2}showOverlay(t,e){if(this.mode===t)return;this.mode=t,this.el.overlay.classList.remove("hidden"),this.el.overlay.classList.toggle("start",t==="start");const n=this.touchMode?"Коснитесь":"Кликните";t==="start"?(this.el.overlayTitle.textContent="НОЧНАЯ СМЕНА",this.el.overlaySub.textContent="Термы «Баден-Баден» · Уктус — прототип",this.el.overlayHint.textContent=`${n}, чтобы начать`):t==="pause"?(this.el.overlayTitle.textContent="ПАУЗА",this.el.overlaySub.textContent=e?`Волна ${e.wave} · счёт ${e.score} · зомби убито ${e.kills??0}`:"Мышь освобождена",this.el.overlayHint.textContent=`${n}, чтобы продолжить`):(this.el.overlayTitle.textContent="ВЫ ПОГИБЛИ",this.el.overlaySub.textContent=e?`Счёт: ${e.score} · дожили до волны ${e.wave}`:"",this.el.overlayHint.textContent=`${n}, чтобы начать заново`)}hideOverlay(){this.mode=null,this.el.overlay.classList.add("hidden")}setText(t,e){this.lastText.get(t)!==e&&(this.lastText.set(t,e),t.textContent=e)}}const $s=50,hu=2.4;class uu{constructor(t){this.input=t,this.joyTouch=-1,this.joyOrigin={x:0,y:0},this.lookTouch=-1,this.lookLast={x:0,y:0},document.body.classList.add("touch"),this.buildDom(),this.rewriteHints()}buildDom(){const t=document.getElementById("hud"),e=document.createElement("div");e.id="touch-ui",e.innerHTML=`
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
    `,t.insertBefore(e,t.firstChild),this.joyBase=document.getElementById("joy-base"),this.joyStick=document.getElementById("joy-stick");const n=document.getElementById("joy-zone"),i=document.getElementById("look-zone"),s={passive:!1};n.addEventListener("touchstart",c=>{c.preventDefault();for(const h of Array.from(c.changedTouches))this.joyTouch===-1&&(this.joyTouch=h.identifier,this.joyOrigin={x:h.clientX,y:h.clientY},this.showJoy(h.clientX,h.clientY,h.clientX,h.clientY))},s),n.addEventListener("touchmove",c=>{c.preventDefault();for(const h of Array.from(c.changedTouches)){if(h.identifier!==this.joyTouch)continue;let u=h.clientX-this.joyOrigin.x,f=h.clientY-this.joyOrigin.y;const d=Math.hypot(u,f);d>$s&&(u*=$s/d,f*=$s/d),this.input.touchMove.x=u/$s,this.input.touchMove.z=f/$s,this.showJoy(this.joyOrigin.x,this.joyOrigin.y,this.joyOrigin.x+u,this.joyOrigin.y+f)}},s);const o=c=>{for(const h of Array.from(c.changedTouches))h.identifier===this.joyTouch&&(this.joyTouch=-1,this.input.touchMove.x=0,this.input.touchMove.z=0,this.joyBase.style.display="none",this.joyStick.style.display="none")};n.addEventListener("touchend",o),n.addEventListener("touchcancel",o),i.addEventListener("touchstart",c=>{c.preventDefault();for(const h of Array.from(c.changedTouches))this.lookTouch===-1&&(this.lookTouch=h.identifier,this.lookLast={x:h.clientX,y:h.clientY})},s),i.addEventListener("touchmove",c=>{c.preventDefault();for(const h of Array.from(c.changedTouches))h.identifier===this.lookTouch&&(this.input.mouseDX+=(h.clientX-this.lookLast.x)*hu,this.input.mouseDY+=(h.clientY-this.lookLast.y)*hu,this.lookLast={x:h.clientX,y:h.clientY})},s);const a=c=>{for(const h of Array.from(c.changedTouches))h.identifier===this.lookTouch&&(this.lookTouch=-1)};i.addEventListener("touchend",a),i.addEventListener("touchcancel",a);const l=document.getElementById("btn-fire");l.addEventListener("touchstart",c=>{c.preventDefault(),this.setOrbit(!1),this.input.fireHeld=!0},s),l.addEventListener("touchend",()=>{this.input.fireHeld=!1}),l.addEventListener("touchcancel",()=>{this.input.fireHeld=!1}),this.aimBtn=document.getElementById("btn-aim"),this.aimBtn.addEventListener("touchstart",c=>{c.preventDefault(),this.setOrbit(!1),this.input.aimHeld=!this.input.aimHeld,this.aimBtn.classList.toggle("on",this.input.aimHeld)},s),this.lookBtn=document.getElementById("btn-look"),this.lookBtn.addEventListener("touchstart",c=>{c.preventDefault(),!this.input.orbitToggle&&this.input.aimHeld&&(this.input.aimHeld=!1,this.aimBtn.classList.remove("on")),this.setOrbit(!this.input.orbitToggle)},s),document.getElementById("btn-jump").addEventListener("touchstart",c=>{c.preventDefault(),this.input.press("Space")},s),document.getElementById("btn-reload").addEventListener("touchstart",c=>{c.preventDefault(),this.input.press("KeyR")},s)}setOrbit(t){this.input.orbitToggle=t,this.lookBtn.classList.toggle("on",t)}resetToggles(){this.input.aimHeld=!1,this.aimBtn.classList.remove("on"),this.setOrbit(!1)}showJoy(t,e,n,i){this.joyBase.style.display="block",this.joyStick.style.display="block",this.joyBase.style.left=`${t}px`,this.joyBase.style.top=`${e}px`,this.joyStick.style.left=`${n}px`,this.joyStick.style.top=`${i}px`}rewriteHints(){const t=document.getElementById("overlay-controls");t&&(t.innerHTML="Левая половина — джойстик · свайп справа — камера<br />кнопки: ОГОНЬ · ПРИЦЕЛ · ПРЫЖОК · R<br />ОБЗОР — включить и свайпом облететь героя, ещё раз — камера за спину")}}const Ny=900;class dc{constructor(t){this.scene=new ku,this.sound=new g_,this.hud=new Uy,this.state="menu",this.debug=new URLSearchParams(location.search).has("debug"),this.touchMode=dc.detectTouch(),this.touch=null,this.clock=new e_,this.muzzleTmp=new E,this.groanTimer=2,this.freePause=!1,this.res={max:1,cur:1,frames:0,time:0,good:0},this.renderer=new Qv({antialias:!0}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.res.max=this.res.cur=Math.min(window.devicePixelRatio,this.touchMode?1.5:2),this.renderer.setPixelRatio(this.res.cur),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Pl,this.renderer.toneMapping=fu,this.renderer.toneMappingExposure=Nn.exposure,t.appendChild(this.renderer.domElement),this.scene.background=new Mt(Nn.fog),this.scene.fog=new ql(Nn.fog,Nn.fogNear,Nn.fogFar);const e=new $e(70,window.innerWidth/window.innerHeight,.1,200);e.layers.enable(Vo),this.input=new m_(this.renderer.domElement),this.level=new _y(this.touchMode),this.level.applyEnvironment(this.renderer),this.scene.add(this.level.group),this.camera=new Ry(e,this.level),this.player=new Py(this.input,this.camera,this.level),this.scene.add(this.player.mesh),this.effects=new bl(this.scene),this.pickups=new Dy(this.scene,this.sound),this.weapon=new Iy(this.effects,this.level,this.scene,this.sound),this.manager=new Ly(this.scene,this.level,new Ay(this.level)),vn.on("playerDamaged",n=>{this.state==="playing"&&!this.player.health.isDead&&(this.player.health.damage(n),this.sound.bite())}),vn.on("waveStarted",()=>this.sound.sting()),vn.on("zombieKilled",(n,i,s)=>{this.effects.poof(new E(n,i+1,s)),this.pickups.maybeDrop(n,i,s)}),vn.on("waveCleared",()=>this.player.health.heal(xn.waves.clearHeal)),this.player.health.onDeath(()=>this.onGameOver()),window.addEventListener("resize",()=>{e.aspect=window.innerWidth/window.innerHeight,e.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight),this.level.onResize(this.renderer.getPixelRatio())}),document.getElementById("overlay").addEventListener("click",()=>this.onOverlayClick()),new o1,this.setupMouseButton(),this.hud.touchMode=this.touchMode,this.touchMode?this.touch=new uu(this.input):window.addEventListener("touchstart",()=>this.switchToTouch(),{once:!0,passive:!0}),this.hud.showOverlay("start"),this.renderer.setAnimationLoop(()=>this.tick()),this.loadModels()}static detectTouch(){const t=new URLSearchParams(location.search).get("touch");return t!==null?t!=="0":window.matchMedia("(pointer: coarse)").matches}switchToTouch(){this.touchMode||(this.touchMode=!0,this.hud.touchMode=!0,document.pointerLockElement&&document.exitPointerLock(),this.touch=new uu(this.input),this.hud.overlayMode==="start"&&(this.hud.hideOverlay(),this.hud.showOverlay("start")))}setupMouseButton(){const t=document.getElementById("btn-mouse");if(!t)return;const e=()=>{t.textContent=`МЫШЬ: ${this.input.preferFree?"БЕЗ ЗАХВАТА":"С ЗАХВАТОМ"} ▸`};t.addEventListener("click",n=>{n.stopPropagation(),this.input.setPreferFree(!this.input.preferFree),this.state==="playing"&&(this.freePause=!0),e()}),e()}async loadModels(){const t=lc(),[e,n]=await Promise.all([Yh(t.model,t.anims),Yh("models/zombie.fbx",{z_idle:"models/z_idle.fbx",z_walk:"models/z_walk.fbx",z_run:"models/z_run.fbx",z_attack:"models/z_attack.fbx",z_death:"models/z_death.fbx",z_spawn:"models/z_spawn.fbx"})]);e&&this.player.attachModel(e),n&&(Eo.asset=n),console.log(`[models] герой: ${!!e} · зомби: ${!!n}`)}onOverlayClick(){this.sound.ensure(),this.state==="menu"?this.startGame():this.state==="gameover"?(this.manager.reset(),this.effects.clear(),this.pickups.reset(),this.startGame()):(this.freePause=!1,this.input.requestLock(),this.hud.hideOverlay())}startGame(){var t;this.state="playing",this.freePause=!1,this.player.reset(),this.weapon.reset(),this.manager.startGame(),(t=this.touch)==null||t.resetToggles(),this.hud.hideOverlay(),!this.debug&&!this.touchMode&&this.input.requestLock()}onGameOver(){this.state="gameover",this.sound.death(),document.exitPointerLock(),this.hud.showOverlay("gameover",{score:this.manager.score,wave:this.manager.wave})}updateGroans(t){if(this.groanTimer-=t,this.groanTimer>0)return;this.groanTimer=1.2+Math.random()*2.5;const e=this.manager.zombies.filter(s=>!s.isDead);if(e.length===0)return;const i=e[Math.floor(Math.random()*e.length)].position.distanceTo(this.player.position);i<45&&this.sound.groan(Math.max(.15,1-i/45))}adaptResolution(t){const e=this.res;if(this.debug||t>.25){e.frames=0,e.time=0;return}if(e.frames++,e.time+=t,e.time<2)return;const n=e.frames/e.time;e.frames=0,e.time=0;let i=e.cur;n<48&&e.cur>.6?(i=Math.max(.6,e.cur-.15),e.good=0):n>57&&e.cur<e.max?++e.good>=3&&(i=Math.min(e.max,e.cur+.15),e.good=0):e.good=0,i!==e.cur&&(e.cur=+i.toFixed(2),this.renderer.setPixelRatio(e.cur),this.renderer.setSize(window.innerWidth,window.innerHeight),this.level.onResize(e.cur))}tick(){const t=this.clock.getDelta(),e=Math.min(t,.05);this.adaptResolution(t);const n=this.state==="playing";n&&this.input.freeMouse&&this.input.wasPressed("Escape")&&(this.freePause=!0);const i=n&&!this.debug&&!this.touchMode&&(this.input.freeMouse?this.freePause:!this.input.locked);if((!n||i)&&this.camera.setOrbiting(!1),n&&!i){this.hud.overlayMode==="pause"&&this.hud.hideOverlay(),this.camera.setOrbiting(this.input.isDown("KeyC")||this.input.orbitToggle),this.input.wasPressed("KeyH")&&this.hud.toggleKeys(),this.camera.handleMouse(this.input.mouseDX+this.input.edgeTurn()*Ny*e,this.input.mouseDY);const s=this.camera.isOrbiting;this.camera.setAiming(this.input.aimHeld&&!s),this.player.update(e,this.weapon.reloading),this.weapon.update(e,this.input.fireHeld&&!s,this.input.wasPressed("KeyR"),this.camera,this.player.muzzleWorld(this.muzzleTmp),this.manager.zombies),this.manager.update(e,this.player.position,!this.player.health.isDead),this.pickups.update(e,this.player.position,this.player.health),this.updateGroans(e)}else this.state==="gameover"?(this.player.updateDeath(e),this.manager.update(e,this.player.position,!1)):i?(this.player.tickIdle(e),this.hud.showOverlay("pause",{score:this.manager.score,wave:this.manager.wave,kills:this.manager.kills})):this.state==="menu"&&this.player.tickIdle(e);this.camera.update(e,this.player.position),this.effects.update(e),this.level.update(this.clock.elapsedTime,this.player.position),this.hud.update(e,{hp:this.player.health.current,maxHp:this.player.health.max,mag:this.weapon.mag,reloading:this.weapon.reloading,wave:this.manager.wave,score:this.manager.score,threat:this.manager.remainingThreat,aiming:this.camera.isAiming,inGame:n&&!i}),this.input.endFrame(),this.renderer.render(this.scene,this.camera.camera)}debugShoot(){this.weapon.shoot(this.camera,this.player.muzzleWorld(this.muzzleTmp),this.manager.zombies)}}const Fy=new dc(document.getElementById("app"));window.__game=Fy;
