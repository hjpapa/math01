(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const u2="modulepreload",f2=function(s,t){return new URL(s,t).href},_0={},Rc=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){let c=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");i=c(e.map(h=>{if(h=f2(h,n),h in _0)return;_0[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(n)for(let v=a.length-1;v>=0;v--){const p=a[v];if(p.href===h&&(!u||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const d=document.createElement("link");if(d.rel=u?"stylesheet":u2,u||(d.as="script"),d.crossOrigin="",d.href=h,l&&d.setAttribute("nonce",l),document.head.appendChild(d),u)return new Promise((v,p)=>{d.addEventListener("load",v),d.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return i.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})};const Cc="180",d2=0,M0=1,p2=2,Pc=1,m2=2,Ci=3,os=0,mn=1,Ge=2,gi=0,Ns=1,Oo=2,w0=3,b0=4,g2=5,Ds=100,v2=101,x2=102,y2=103,_2=104,M2=200,w2=201,b2=202,S2=203,v1=204,x1=205,E2=206,T2=207,A2=208,R2=209,C2=210,P2=211,L2=212,D2=213,I2=214,y1=0,_1=1,M1=2,Ir=3,w1=4,b1=5,S1=6,E1=7,il=0,U2=1,N2=2,Di=0,F2=1,z2=2,k2=3,O2=4,B2=5,V2=6,H2=7,Au=300,Ur=301,Nr=302,T1=303,A1=304,sl=306,ls=1e3,es=1001,R1=1002,bn=1003,G2=1004,Ha=1005,ge=1006,El=1007,on=1008,Sn=1009,Ru=1010,Cu=1011,_a=1012,Lc=1013,cs=1014,ui=1015,Ui=1016,Dc=1017,Ic=1018,Ma=1020,Pu=35902,Lu=35899,Du=1021,Iu=1022,dn=1023,wa=1026,ba=1027,Gs=1028,Uc=1029,Uu=1030,Nc=1031,Fc=1033,Po=33776,Lo=33777,Do=33778,Io=33779,C1=35840,P1=35841,L1=35842,D1=35843,I1=36196,U1=37492,N1=37496,F1=37808,z1=37809,k1=37810,O1=37811,B1=37812,V1=37813,H1=37814,G1=37815,W1=37816,q1=37817,X1=37818,$1=37819,Y1=37820,j1=37821,Z1=36492,J1=36494,K1=36495,Q1=36283,tc=36284,ec=36285,nc=36286,W2=3200,ic=3201,rl=0,q2=1,$n="",Qe="srgb",Fr="srgb-linear",Bo="linear",we="srgb",Js=7680,S0=519,X2=512,$2=513,Y2=514,Nu=515,j2=516,Z2=517,J2=518,K2=519,E0=35044,Vo=35048,Sa="300 es",fi=2e3,Ho=2001;class Gr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let T0=1234567;const pa=Math.PI/180,zr=180/Math.PI;function Ws(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[s&255]+en[s>>8&255]+en[s>>16&255]+en[s>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function oe(s,t,e){return Math.max(t,Math.min(e,s))}function zc(s,t){return(s%t+t)%t}function Q2(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function td(s,t,e){return s!==t?(e-s)/(t-s):0}function ma(s,t,e){return(1-e)*s+e*t}function ed(s,t,e,n){return ma(s,t,1-Math.exp(-e*n))}function nd(s,t=1){return t-Math.abs(zc(s,t*2)-t)}function id(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function sd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function rd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function ad(s,t){return s+Math.random()*(t-s)}function od(s){return s*(.5-Math.random())}function ld(s){s!==void 0&&(T0=s);let t=T0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function cd(s){return s*pa}function hd(s){return s*zr}function ud(s){return(s&s-1)===0&&s!==0}function fd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function dd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function pd(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),v=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*v,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*v,o*c);break;case"ZYZ":s.set(l*v,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function br(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function cn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Xn={DEG2RAD:pa,RAD2DEG:zr,generateUUID:Ws,clamp:oe,euclideanModulo:zc,mapLinear:Q2,inverseLerp:td,lerp:ma,damp:ed,pingpong:nd,smoothstep:id,smootherstep:sd,randInt:rd,randFloat:ad,randFloatSpread:od,seededRandom:ld,degToRad:cd,radToDeg:hd,isPowerOfTwo:ud,ceilPowerOfTwo:fd,floorPowerOfTwo:dd,setQuaternionFromProperEuler:pd,normalize:cn,denormalize:br};class Mt{constructor(t=0,e=0){Mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wr{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=r[a+0],d=r[a+1],v=r[a+2],p=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=v,t[e+3]=p;return}if(u!==p||l!==f||c!==d||h!==v){let m=1-o;const g=l*f+c*d+h*v+u*p,y=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){const w=Math.sqrt(_),S=Math.atan2(w,g*y);m=Math.sin(m*S)/w,o=Math.sin(o*S)/w}const x=o*y;if(l=l*m+f*x,c=c*m+d*x,h=h*m+v*x,u=u*m+p*x,m===1-o){const w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],v=r[a+3];return t[e]=o*v+h*u+l*d-c*f,t[e+1]=l*v+h*f+c*u-o*d,t[e+2]=c*v+h*d+o*f-l*u,t[e+3]=h*v-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),v=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"YXZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"ZXY":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"ZYX":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"YZX":this._x=f*h*u+c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u-f*d*v;break;case"XZY":this._x=f*h*u-c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u+f*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(A0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(A0.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tl.copy(this).projectOnVector(t),this.sub(Tl)}reflect(t){return this.sub(Tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Tl=new U,A0=new Wr;class se{constructor(t,e,n,i,r,a,o,l,c){se.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],v=n[8],p=i[0],m=i[3],g=i[6],y=i[1],_=i[4],x=i[7],w=i[2],S=i[5],A=i[8];return r[0]=a*p+o*y+l*w,r[3]=a*m+o*_+l*S,r[6]=a*g+o*x+l*A,r[1]=c*p+h*y+u*w,r[4]=c*m+h*_+u*S,r[7]=c*g+h*x+u*A,r[2]=f*p+d*y+v*w,r[5]=f*m+d*_+v*S,r[8]=f*g+d*x+v*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,v=e*u+n*f+i*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const p=1/v;return t[0]=u*p,t[1]=(i*c-h*n)*p,t[2]=(o*n-i*a)*p,t[3]=f*p,t[4]=(h*e-i*l)*p,t[5]=(i*r-o*e)*p,t[6]=d*p,t[7]=(n*l-c*e)*p,t[8]=(a*e-n*r)*p,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Al.makeScale(t,e)),this}rotate(t){return this.premultiply(Al.makeRotation(-t)),this}translate(t,e){return this.premultiply(Al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Al=new se;function Fu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ea(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function md(){const s=Ea("canvas");return s.style.display="block",s}const R0={};function Ta(s){s in R0||(R0[s]=!0,console.warn(s))}function gd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const C0=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),P0=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vd(){const s={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(i.r=Ii(i.r),i.g=Ii(i.g),i.b=Ii(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(i.r=Cr(i.r),i.g=Cr(i.g),i.b=Cr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$n?Bo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ta("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ta("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Fr]:{primaries:t,whitePoint:n,transfer:Bo,toXYZ:C0,fromXYZ:P0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:n,transfer:we,toXYZ:C0,fromXYZ:P0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),s}const me=vd();function Ii(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Cr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ks;class xd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ks===void 0&&(Ks=Ea("canvas")),Ks.width=t.width,Ks.height=t.height;const i=Ks.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ks}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ea("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ii(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ii(e[n]/255)*255):e[n]=Ii(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let yd=0;class kc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Rl(i[a].image)):r.push(Rl(i[a]))}else r=Rl(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Rl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?xd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let _d=0;const Cl=new U;class Je extends Gr{constructor(t=Je.DEFAULT_IMAGE,e=Je.DEFAULT_MAPPING,n=es,i=es,r=ge,a=on,o=dn,l=Sn,c=Je.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Ws(),this.name="",this.source=new kc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Cl).x}get height(){return this.source.getSize(Cl).y}get depth(){return this.source.getSize(Cl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ls:t.x=t.x-Math.floor(t.x);break;case es:t.x=t.x<0?0:1;break;case R1:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ls:t.y=t.y-Math.floor(t.y);break;case es:t.y=t.y<0?0:1;break;case R1:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=Au;Je.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,i=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],v=l[9],p=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-p)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+p)<.1&&Math.abs(v+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,x=(d+1)/2,w=(g+1)/2,S=(h+f)/4,A=(u+p)/4,T=(v+m)/4;return _>x&&_>w?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=S/n,r=A/n):x>w?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=S/i,r=T/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=A/r,i=T/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-v)*(m-v)+(u-p)*(u-p)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-v)/y,this.y=(u-p)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Md extends Gr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ge,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new Je(i);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new kc(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class an extends Md{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Oc extends Je{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=bn,this.minFilter=bn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class wd extends Je{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=bn,this.minFilter=bn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qs{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Kn):Kn.fromBufferAttribute(r,a),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ga.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ga.copy(n.boundingBox)),Ga.applyMatrix4(t.matrixWorld),this.union(Ga)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Kr),Wa.subVectors(this.max,Kr),Qs.subVectors(t.a,Kr),tr.subVectors(t.b,Kr),er.subVectors(t.c,Kr),ki.subVectors(tr,Qs),Oi.subVectors(er,tr),xs.subVectors(Qs,er);let e=[0,-ki.z,ki.y,0,-Oi.z,Oi.y,0,-xs.z,xs.y,ki.z,0,-ki.x,Oi.z,0,-Oi.x,xs.z,0,-xs.x,-ki.y,ki.x,0,-Oi.y,Oi.x,0,-xs.y,xs.x,0];return!Pl(e,Qs,tr,er,Wa)||(e=[1,0,0,0,1,0,0,0,1],!Pl(e,Qs,tr,er,Wa))?!1:(qa.crossVectors(ki,Oi),e=[qa.x,qa.y,qa.z],Pl(e,Qs,tr,er,Wa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const bi=[new U,new U,new U,new U,new U,new U,new U,new U],Kn=new U,Ga=new qs,Qs=new U,tr=new U,er=new U,ki=new U,Oi=new U,xs=new U,Kr=new U,Wa=new U,qa=new U,ys=new U;function Pl(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ys.fromArray(s,r);const o=i.x*Math.abs(ys.x)+i.y*Math.abs(ys.y)+i.z*Math.abs(ys.z),l=t.dot(ys),c=e.dot(ys),h=n.dot(ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const bd=new qs,Qr=new U,Ll=new U;class ri{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):bd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qr.subVectors(t,this.center);const e=Qr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Qr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ll.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qr.copy(t.center).add(Ll)),this.expandByPoint(Qr.copy(t.center).sub(Ll))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Si=new U,Dl=new U,Xa=new U,Bi=new U,Il=new U,$a=new U,Ul=new U;class Bc{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Dl.copy(t).add(e).multiplyScalar(.5),Xa.copy(e).sub(t).normalize(),Bi.copy(this.origin).sub(Dl);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Xa),o=Bi.dot(this.direction),l=-Bi.dot(Xa),c=Bi.lengthSq(),h=Math.abs(1-a*a);let u,f,d,v;if(h>0)if(u=a*l-o,f=a*o-l,v=r*h,u>=0)if(f>=-v)if(f<=v){const p=1/h;u*=p,f*=p,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-v?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=v?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Dl).addScaledVector(Xa,f),d}intersectSphere(t,e){Si.subVectors(t.center,this.origin);const n=Si.dot(this.direction),i=Si.dot(Si)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,n,i,r){Il.subVectors(e,t),$a.subVectors(n,t),Ul.crossVectors(Il,$a);let a=this.direction.dot(Ul),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Bi.subVectors(this.origin,t);const l=o*this.direction.dot($a.crossVectors(Bi,$a));if(l<0)return null;const c=o*this.direction.dot(Il.cross(Bi));if(c<0||l+c>a)return null;const h=-o*Bi.dot(Ul);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ie{constructor(t,e,n,i,r,a,o,l,c,h,u,f,d,v,p,m){ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,f,d,v,p,m)}set(t,e,n,i,r,a,o,l,c,h,u,f,d,v,p,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=v,g[11]=p,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ie().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/nr.setFromMatrixColumn(t,0).length(),r=1/nr.setFromMatrixColumn(t,1).length(),a=1/nr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,v=o*h,p=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+v*c,e[5]=f-p*c,e[9]=-o*l,e[2]=p-f*c,e[6]=v+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,v=c*h,p=c*u;e[0]=f+p*o,e[4]=v*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-v,e[6]=p+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,v=c*h,p=c*u;e[0]=f-p*o,e[4]=-a*u,e[8]=v+d*o,e[1]=d+v*o,e[5]=a*h,e[9]=p-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,v=o*h,p=o*u;e[0]=l*h,e[4]=v*c-d,e[8]=f*c+p,e[1]=l*u,e[5]=p*c+f,e[9]=d*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,v=o*l,p=o*c;e[0]=l*h,e[4]=p-f*u,e[8]=v*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+v,e[10]=f-p*u}else if(t.order==="XZY"){const f=a*l,d=a*c,v=o*l,p=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+p,e[5]=a*h,e[9]=d*u-v,e[2]=v*u-d,e[6]=o*h,e[10]=p*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sd,t,Ed)}lookAt(t,e,n){const i=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Vi.crossVectors(n,An),Vi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Vi.crossVectors(n,An)),Vi.normalize(),Ya.crossVectors(An,Vi),i[0]=Vi.x,i[4]=Ya.x,i[8]=An.x,i[1]=Vi.y,i[5]=Ya.y,i[9]=An.y,i[2]=Vi.z,i[6]=Ya.z,i[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],v=n[2],p=n[6],m=n[10],g=n[14],y=n[3],_=n[7],x=n[11],w=n[15],S=i[0],A=i[4],T=i[8],b=i[12],M=i[1],R=i[5],E=i[9],P=i[13],C=i[2],F=i[6],D=i[10],O=i[14],k=i[3],X=i[7],q=i[11],it=i[15];return r[0]=a*S+o*M+l*C+c*k,r[4]=a*A+o*R+l*F+c*X,r[8]=a*T+o*E+l*D+c*q,r[12]=a*b+o*P+l*O+c*it,r[1]=h*S+u*M+f*C+d*k,r[5]=h*A+u*R+f*F+d*X,r[9]=h*T+u*E+f*D+d*q,r[13]=h*b+u*P+f*O+d*it,r[2]=v*S+p*M+m*C+g*k,r[6]=v*A+p*R+m*F+g*X,r[10]=v*T+p*E+m*D+g*q,r[14]=v*b+p*P+m*O+g*it,r[3]=y*S+_*M+x*C+w*k,r[7]=y*A+_*R+x*F+w*X,r[11]=y*T+_*E+x*D+w*q,r[15]=y*b+_*P+x*O+w*it,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],v=t[3],p=t[7],m=t[11],g=t[15];return v*(+r*l*u-i*c*u-r*o*f+n*c*f+i*o*d-n*l*d)+p*(+e*l*d-e*c*f+r*a*f-i*a*d+i*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+g*(-i*o*h-e*l*u+e*o*f+i*a*u-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],v=t[12],p=t[13],m=t[14],g=t[15],y=u*m*c-p*f*c+p*l*d-o*m*d-u*l*g+o*f*g,_=v*f*c-h*m*c-v*l*d+a*m*d+h*l*g-a*f*g,x=h*p*c-v*u*c+v*o*d-a*p*d-h*o*g+a*u*g,w=v*u*l-h*p*l-v*o*f+a*p*f+h*o*m-a*u*m,S=e*y+n*_+i*x+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/S;return t[0]=y*A,t[1]=(p*f*r-u*m*r-p*i*d+n*m*d+u*i*g-n*f*g)*A,t[2]=(o*m*r-p*l*r+p*i*c-n*m*c-o*i*g+n*l*g)*A,t[3]=(u*l*r-o*f*r-u*i*c+n*f*c+o*i*d-n*l*d)*A,t[4]=_*A,t[5]=(h*m*r-v*f*r+v*i*d-e*m*d-h*i*g+e*f*g)*A,t[6]=(v*l*r-a*m*r-v*i*c+e*m*c+a*i*g-e*l*g)*A,t[7]=(a*f*r-h*l*r+h*i*c-e*f*c-a*i*d+e*l*d)*A,t[8]=x*A,t[9]=(v*u*r-h*p*r-v*n*d+e*p*d+h*n*g-e*u*g)*A,t[10]=(a*p*r-v*o*r+v*n*c-e*p*c-a*n*g+e*o*g)*A,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*A,t[12]=w*A,t[13]=(h*p*i-v*u*i+v*n*f-e*p*f-h*n*m+e*u*m)*A,t[14]=(v*o*i-a*p*i-v*n*l+e*p*l+a*n*m-e*o*m)*A,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*f+e*o*f)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,v=r*u,p=a*h,m=a*u,g=o*u,y=l*c,_=l*h,x=l*u,w=n.x,S=n.y,A=n.z;return i[0]=(1-(p+g))*w,i[1]=(d+x)*w,i[2]=(v-_)*w,i[3]=0,i[4]=(d-x)*S,i[5]=(1-(f+g))*S,i[6]=(m+y)*S,i[7]=0,i[8]=(v+_)*A,i[9]=(m-y)*A,i[10]=(1-(f+p))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=nr.set(i[0],i[1],i[2]).length();const a=nr.set(i[4],i[5],i[6]).length(),o=nr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Qn.copy(this);const c=1/r,h=1/a,u=1/o;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,e.setFromRotationMatrix(Qn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=fi,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let v,p;if(l)v=r/(a-r),p=a*r/(a-r);else if(o===fi)v=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===Ho)v=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=fi,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let v,p;if(l)v=1/(a-r),p=a/(a-r);else if(o===fi)v=-2/(a-r),p=-(a+r)/(a-r);else if(o===Ho)v=-1/(a-r),p=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const nr=new U,Qn=new ie,Sd=new U(0,0,0),Ed=new U(1,1,1),Vi=new U,Ya=new U,An=new U,L0=new ie,D0=new Wr;class Jn{constructor(t=0,e=0,n=0,i=Jn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return L0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(L0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return D0.setFromEuler(this),this.setFromQuaternion(D0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Jn.DEFAULT_ORDER="XYZ";class zu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Td=0;const I0=new U,ir=new Wr,Ei=new ie,ja=new U,ta=new U,Ad=new U,Rd=new Wr,U0=new U(1,0,0),N0=new U(0,1,0),F0=new U(0,0,1),z0={type:"added"},Cd={type:"removed"},sr={type:"childadded",child:null},Nl={type:"childremoved",child:null};class Ne extends Gr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ne.DEFAULT_UP.clone();const t=new U,e=new Jn,n=new Wr,i=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ie},normalMatrix:{value:new se}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=Ne.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.multiply(ir),this}rotateOnWorldAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.premultiply(ir),this}rotateX(t){return this.rotateOnAxis(U0,t)}rotateY(t){return this.rotateOnAxis(N0,t)}rotateZ(t){return this.rotateOnAxis(F0,t)}translateOnAxis(t,e){return I0.copy(t).applyQuaternion(this.quaternion),this.position.add(I0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(U0,t)}translateY(t){return this.translateOnAxis(N0,t)}translateZ(t){return this.translateOnAxis(F0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ja.copy(t):ja.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(ta,ja,this.up):Ei.lookAt(ja,ta,this.up),this.quaternion.setFromRotationMatrix(Ei),i&&(Ei.extractRotation(i.matrixWorld),ir.setFromRotationMatrix(Ei),this.quaternion.premultiply(ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(z0),sr.child=t,this.dispatchEvent(sr),sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cd),Nl.child=t,this.dispatchEvent(Nl),Nl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(z0),sr.child=t,this.dispatchEvent(sr),sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,t,Ad),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,Rd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ne.DEFAULT_UP=new U(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ti=new U,Ti=new U,Fl=new U,Ai=new U,rr=new U,ar=new U,k0=new U,zl=new U,kl=new U,Ol=new U,Bl=new fe,Vl=new fe,Hl=new fe;class ni{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ti.subVectors(t,e),i.cross(ti);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ti.subVectors(i,e),Ti.subVectors(n,e),Fl.subVectors(t,e);const a=ti.dot(ti),o=ti.dot(Ti),l=ti.dot(Fl),c=Ti.dot(Ti),h=Ti.dot(Fl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,v=(a*h-o*l)*f;return r.set(1-d-v,v,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(a,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Bl.setScalar(0),Vl.setScalar(0),Hl.setScalar(0),Bl.fromBufferAttribute(t,e),Vl.fromBufferAttribute(t,n),Hl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Bl,r.x),a.addScaledVector(Vl,r.y),a.addScaledVector(Hl,r.z),a}static isFrontFacing(t,e,n,i){return ti.subVectors(n,e),Ti.subVectors(t,e),ti.cross(Ti).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),ti.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ni.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ni.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return ni.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return ni.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ni.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;rr.subVectors(i,n),ar.subVectors(r,n),zl.subVectors(t,n);const l=rr.dot(zl),c=ar.dot(zl);if(l<=0&&c<=0)return e.copy(n);kl.subVectors(t,i);const h=rr.dot(kl),u=ar.dot(kl);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(rr,a);Ol.subVectors(t,r);const d=rr.dot(Ol),v=ar.dot(Ol);if(v>=0&&d<=v)return e.copy(r);const p=d*c-l*v;if(p<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(ar,o);const m=h*v-d*u;if(m<=0&&u-h>=0&&d-v>=0)return k0.subVectors(r,i),o=(u-h)/(u-h+(d-v)),e.copy(i).addScaledVector(k0,o);const g=1/(m+p+f);return a=p*g,o=f*g,e.copy(n).addScaledVector(rr,a).addScaledVector(ar,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},Za={h:0,s:0,l:0};function Gl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Wt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=me.workingColorSpace){if(t=zc(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Gl(a,r,t+1/3),this.g=Gl(a,r,t),this.b=Gl(a,r,t-1/3)}return me.colorSpaceToWorking(this,i),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){const n=ku[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=Cr(t.r),this.g=Cr(t.g),this.b=Cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return me.workingToColorSpace(nn.copy(this),t),Math.round(oe(nn.r*255,0,255))*65536+Math.round(oe(nn.g*255,0,255))*256+Math.round(oe(nn.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(nn.copy(this),e);const n=nn.r,i=nn.g,r=nn.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=Qe){me.workingToColorSpace(nn.copy(this),t);const e=nn.r,n=nn.g,i=nn.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Hi),this.setHSL(Hi.h+t,Hi.s+e,Hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hi),t.getHSL(Za);const n=ma(Hi.h,Za.h,e),i=ma(Hi.s,Za.s,e),r=ma(Hi.l,Za.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new Wt;Wt.NAMES=ku;let Pd=0;class zi extends Gr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Ws(),this.name="",this.type="Material",this.blending=Ns,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=v1,this.blendDst=x1,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=S0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ns&&(n.blending=this.blending),this.side!==os&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==v1&&(n.blendSrc=this.blendSrc),this.blendDst!==x1&&(n.blendDst=this.blendDst),this.blendEquation!==Ds&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==S0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Js&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Js&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Js&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Vc extends zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pi=Ld();function Ld(){const s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function Dd(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=oe(s,-65504,65504),Pi.floatView[0]=s;const t=Pi.uint32View[0],e=t>>23&511;return Pi.baseTable[e]+((t&8388607)>>Pi.shiftTable[e])}function Id(s){const t=s>>10;return Pi.uint32View[0]=Pi.mantissaTable[Pi.offsetTable[t]+(s&1023)]+Pi.exponentTable[t],Pi.floatView[0]}class Ou{static toHalfFloat(t){return Dd(t)}static fromHalfFloat(t){return Id(t)}}const Ve=new U,Ja=new Mt;let Ud=0;class Kt{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ud++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=E0,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ja.fromBufferAttribute(this,e),Ja.applyMatrix3(t),this.setXY(e,Ja.x,Ja.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=br(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=cn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=br(e,this.array)),e}setX(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=br(e,this.array)),e}setY(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=br(e,this.array)),e}setZ(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=br(e,this.array)),e}setW(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),n=cn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),n=cn(n,this.array),i=cn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),n=cn(n,this.array),i=cn(i,this.array),r=cn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==E0&&(t.usage=this.usage),t}}class Nd extends Kt{constructor(t,e,n){super(new Int8Array(t),e,n)}}class Fd extends Kt{constructor(t,e,n){super(new Uint8Array(t),e,n)}}class Bu extends Kt{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Vu extends Kt{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends Kt{constructor(t,e,n){super(new Float32Array(t),e,n)}}let zd=0;const Vn=new ie,Wl=new Ne,or=new U,Rn=new qs,ea=new qs,Xe=new U;class ye extends Gr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fu(t)?Vu:Bu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return Wl.lookAt(t),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ea.setFromBufferAttribute(o),this.morphTargetsRelative?(Xe.addVectors(Rn.min,ea.min),Rn.expandByPoint(Xe),Xe.addVectors(Rn.max,ea.max),Rn.expandByPoint(Xe)):(Rn.expandByPoint(ea.min),Rn.expandByPoint(ea.max))}Rn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Xe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Xe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xe.fromBufferAttribute(o,c),l&&(or.fromBufferAttribute(t,c),Xe.add(or)),i=Math.max(i,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<n.count;T++)o[T]=new U,l[T]=new U;const c=new U,h=new U,u=new U,f=new Mt,d=new Mt,v=new Mt,p=new U,m=new U;function g(T,b,M){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,b),v.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),v.sub(f);const R=1/(d.x*v.y-v.x*d.y);isFinite(R)&&(p.copy(h).multiplyScalar(v.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-v.x).multiplyScalar(R),o[T].add(p),o[b].add(p),o[M].add(p),l[T].add(m),l[b].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let T=0,b=y.length;T<b;++T){const M=y[T],R=M.start,E=M.count;for(let P=R,C=R+E;P<C;P+=3)g(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const _=new U,x=new U,w=new U,S=new U;function A(T){w.fromBufferAttribute(i,T),S.copy(w);const b=o[T];_.copy(b),_.sub(w.multiplyScalar(w.dot(b))).normalize(),x.crossVectors(S,b);const R=x.dot(l[T])<0?-1:1;a.setXYZW(T,_.x,_.y,_.z,R)}for(let T=0,b=y.length;T<b;++T){const M=y[T],R=M.start,E=M.count;for(let P=R,C=R+E;P<C;P+=3)A(t.getX(P+0)),A(t.getX(P+1)),A(t.getX(P+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){const v=t.getX(f+0),p=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,v),r.fromBufferAttribute(e,p),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,v=0;for(let p=0,m=l.length;p<m;p++){o.isInterleavedBufferAttribute?d=l[p]*o.data.stride+o.offset:d=l[p]*h;for(let g=0;g<h;g++)f[v++]=c[d++]}return new Kt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const O0=new ie,_s=new Bc,Ka=new ri,B0=new U,Qa=new U,to=new U,eo=new U,ql=new U,no=new U,V0=new U,io=new U;class be extends Ne{constructor(t=new ye,e=new Vc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){no.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(ql.fromBufferAttribute(u,t),a?no.addScaledVector(ql,h):no.addScaledVector(ql.sub(e),h))}e.add(no)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(r),_s.copy(t.ray).recast(t.near),!(Ka.containsPoint(_s.origin)===!1&&(_s.intersectSphere(Ka,B0)===null||_s.origin.distanceToSquared(B0)>(t.far-t.near)**2))&&(O0.copy(r).invert(),_s.copy(t.ray).applyMatrix4(O0),!(n.boundingBox!==null&&_s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_s)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,p=f.length;v<p;v++){const m=f[v],g=a[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,w=_;x<w;x+=3){const S=o.getX(x),A=o.getX(x+1),T=o.getX(x+2);i=so(this,g,t,n,c,h,u,S,A,T),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const v=Math.max(0,d.start),p=Math.min(o.count,d.start+d.count);for(let m=v,g=p;m<g;m+=3){const y=o.getX(m),_=o.getX(m+1),x=o.getX(m+2);i=so(this,a,t,n,c,h,u,y,_,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,p=f.length;v<p;v++){const m=f[v],g=a[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,w=_;x<w;x+=3){const S=x,A=x+1,T=x+2;i=so(this,g,t,n,c,h,u,S,A,T),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const v=Math.max(0,d.start),p=Math.min(l.count,d.start+d.count);for(let m=v,g=p;m<g;m+=3){const y=m,_=m+1,x=m+2;i=so(this,a,t,n,c,h,u,y,_,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function kd(s,t,e,n,i,r,a,o){let l;if(t.side===mn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===os,o),l===null)return null;io.copy(o),io.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(io);return c<e.near||c>e.far?null:{distance:c,point:io.clone(),object:s}}function so(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Qa),s.getVertexPosition(l,to),s.getVertexPosition(c,eo);const h=kd(s,t,e,n,Qa,to,eo,V0);if(h){const u=new U;ni.getBarycoord(V0,Qa,to,eo,u),i&&(h.uv=ni.getInterpolatedAttribute(i,o,l,c,u,new Mt)),r&&(h.uv1=ni.getInterpolatedAttribute(r,o,l,c,u,new Mt)),a&&(h.normal=ni.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new U,materialIndex:0};ni.getNormal(Qa,to,eo,f.normal),h.face=f,h.barycoord=u}return h}class Xs extends ye{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,i,a,2),v("x","z","y",1,-1,t,n,-e,i,a,3),v("x","y","z",1,-1,t,e,n,i,r,4),v("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function v(p,m,g,y,_,x,w,S,A,T,b){const M=x/A,R=w/T,E=x/2,P=w/2,C=S/2,F=A+1,D=T+1;let O=0,k=0;const X=new U;for(let q=0;q<D;q++){const it=q*R-P;for(let et=0;et<F;et++){const lt=et*M-E;X[p]=lt*y,X[m]=it*_,X[g]=C,c.push(X.x,X.y,X.z),X[p]=0,X[m]=0,X[g]=S>0?1:-1,h.push(X.x,X.y,X.z),u.push(et/A),u.push(1-q/T),O+=1}}for(let q=0;q<T;q++)for(let it=0;it<A;it++){const et=f+it+F*q,lt=f+it+F*(q+1),vt=f+(it+1)+F*(q+1),ht=f+(it+1)+F*q;l.push(et,lt,ht),l.push(lt,vt,ht),k+=6}o.addGroup(d,k,b),d+=k,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function kr(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function hn(s){const t={};for(let e=0;e<s.length;e++){const n=kr(s[e]);for(const i in n)t[i]=n[i]}return t}function Od(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Hu(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}const Bd={clone:kr,merge:hn};var Vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tn extends zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vd,this.fragmentShader=Hd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=kr(t.uniforms),this.uniformsGroups=Od(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Hc extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gi=new U,H0=new Mt,G0=new Mt;class Mn extends Hc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(pa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zr*2*Math.atan(Math.tan(pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,H0,G0),e.subVectors(G0,H0)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(pa*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const lr=-90,cr=1;class Gd extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Mn(lr,cr,t,e);i.layers=this.layers,this.add(i);const r=new Mn(lr,cr,t,e);r.layers=this.layers,this.add(r);const a=new Mn(lr,cr,t,e);a.layers=this.layers,this.add(a);const o=new Mn(lr,cr,t,e);o.layers=this.layers,this.add(o);const l=new Mn(lr,cr,t,e);l.layers=this.layers,this.add(l);const c=new Mn(lr,cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===fi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const p=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=p,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Gu extends Je{constructor(t=[],e=Ur,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Wd extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Gu(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Xs(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:gi});r.uniforms.tEquirect.value=e;const a=new be(i,r),o=e.minFilter;return e.minFilter===on&&(e.minFilter=ge),new Gd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}class pn extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qd={type:"move"};class Xl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const p of t.hand.values()){const m=e.getJointPose(p,n),g=this._getHandJoint(c,p);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,v=.005;c.inputState.pinching&&f>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qd)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Wu{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Wt(t),this.density=e}clone(){return new Wu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Go extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const ro=new U,W0=new U;class Kv extends Ne{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let n=0,i=e.length;n<i;n++){const r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);const i=this.levels;let r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){const e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){const i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){ro.setFromMatrixPosition(this.matrixWorld);const i=t.ray.origin.distanceTo(ro);this.getObjectForDistance(i).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){ro.setFromMatrixPosition(t.matrixWorld),W0.setFromMatrixPosition(this.matrixWorld);const n=ro.distanceTo(W0)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let a=e[i].distance;if(e[i].object.visible&&(a-=a*e[i].hysteresis),n>=a)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)e[i].object.visible=!1}}toJSON(t){const e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];const n=this.levels;for(let i=0,r=n.length;i<r;i++){const a=n[i];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}}class $s extends Je{constructor(t=null,e=1,n=1,i,r,a,o,l,c=bn,h=bn,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class He extends Kt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const hr=new ie,q0=new ie,ao=[],X0=new qs,Xd=new ie,na=new be,ia=new ri;class hs extends be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new He(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Xd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hr),X0.copy(t.boundingBox).applyMatrix4(hr),this.boundingBox.union(X0)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hr),ia.copy(t.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(ia)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(n),t.ray.intersectsSphere(ia)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,hr),q0.multiplyMatrices(n,hr),na.matrixWorld=q0,na.raycast(t,ao);for(let a=0,o=ao.length;a<o;a++){const l=ao[a];l.instanceId=r,l.object=this,e.push(l)}ao.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new He(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new $s(new Float32Array(i*this.count),i,this.count,Gs,ui));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const $l=new U,$d=new U,Yd=new se;class Ji{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=$l.subVectors(n,e).cross($d.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta($l),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Yd.getNormalMatrix(t),i=this.coplanarPoint($l).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ms=new ri,jd=new Mt(.5,.5),oo=new U;class Gc{constructor(t=new Ji,e=new Ji,n=new Ji,i=new Ji,r=new Ji,a=new Ji){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fi,n=!1){const i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],v=r[8],p=r[9],m=r[10],g=r[11],y=r[12],_=r[13],x=r[14],w=r[15];if(i[0].setComponents(c-a,d-h,g-v,w-y).normalize(),i[1].setComponents(c+a,d+h,g+v,w+y).normalize(),i[2].setComponents(c+o,d+u,g+p,w+_).normalize(),i[3].setComponents(c-o,d-u,g-p,w-_).normalize(),n)i[4].setComponents(l,f,m,x).normalize(),i[5].setComponents(c-l,d-f,g-m,w-x).normalize();else if(i[4].setComponents(c-l,d-f,g-m,w-x).normalize(),e===fi)i[5].setComponents(c+l,d+f,g+m,w+x).normalize();else if(e===Ho)i[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(t){Ms.center.set(0,0,0);const e=jd.distanceTo(t.center);return Ms.radius=.7071067811865476+e,Ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(oo.x=i.normal.x>0?t.max.x:t.min.x,oo.y=i.normal.y>0?t.max.y:t.min.y,oo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(oo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Zd extends zi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Wo=new U,qo=new U,$0=new ie,sa=new Bc,lo=new ri,Yl=new U,Y0=new U;class Jd extends Ne{constructor(t=new ye,e=new Zd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Wo.fromBufferAttribute(e,i-1),qo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Wo.distanceTo(qo);t.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(i),lo.radius+=r,t.ray.intersectsSphere(lo)===!1)return;$0.copy(i).invert(),sa.copy(t.ray).applyMatrix4($0);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),v=Math.min(h.count,a.start+a.count);for(let p=d,m=v-1;p<m;p+=c){const g=h.getX(p),y=h.getX(p+1),_=co(this,t,sa,l,g,y,p);_&&e.push(_)}if(this.isLineLoop){const p=h.getX(v-1),m=h.getX(d),g=co(this,t,sa,l,p,m,v-1);g&&e.push(g)}}else{const d=Math.max(0,a.start),v=Math.min(f.count,a.start+a.count);for(let p=d,m=v-1;p<m;p+=c){const g=co(this,t,sa,l,p,p+1,p);g&&e.push(g)}if(this.isLineLoop){const p=co(this,t,sa,l,v-1,d,v-1);p&&e.push(p)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function co(s,t,e,n,i,r,a){const o=s.geometry.attributes.position;if(Wo.fromBufferAttribute(o,i),qo.fromBufferAttribute(o,r),e.distanceSqToSegment(Wo,qo,Yl,Y0)>n)return;Yl.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Yl);if(!(c<t.near||c>t.far))return{distance:c,point:Y0.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}class Kd extends zi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const j0=new ie,sc=new Bc,ho=new ri,uo=new U;class Qd extends Ne{constructor(t=new ye,e=new Kd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(i),ho.radius+=r,t.ray.intersectsSphere(ho)===!1)return;j0.copy(i).invert(),sc.copy(t.ray).applyMatrix4(j0);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let v=f,p=d;v<p;v++){const m=c.getX(v);uo.fromBufferAttribute(u,m),Z0(uo,m,l,i,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let v=f,p=d;v<p;v++)uo.fromBufferAttribute(u,v),Z0(uo,v,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Z0(s,t,e,n,i,r,a){const o=sc.distanceSqToPoint(s);if(o<e){const l=new U;sc.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Na extends Je{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wc extends Je{constructor(t,e,n=cs,i,r,a,o=bn,l=bn,c,h=wa,u=1){if(h!==wa&&h!==ba)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new kc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class qu extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class qc extends ye{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new U,h=new Mt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Os extends ye{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let v=0;const p=[],m=n/2;let g=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(d,2));function y(){const x=new U,w=new U;let S=0;const A=(e-t)/n;for(let T=0;T<=r;T++){const b=[],M=T/r,R=M*(e-t)+t;for(let E=0;E<=i;E++){const P=E/i,C=P*l+o,F=Math.sin(C),D=Math.cos(C);w.x=R*F,w.y=-M*n+m,w.z=R*D,u.push(w.x,w.y,w.z),x.set(F,A,D).normalize(),f.push(x.x,x.y,x.z),d.push(P,1-M),b.push(v++)}p.push(b)}for(let T=0;T<i;T++)for(let b=0;b<r;b++){const M=p[b][T],R=p[b+1][T],E=p[b+1][T+1],P=p[b][T+1];(t>0||b!==0)&&(h.push(M,R,P),S+=3),(e>0||b!==r-1)&&(h.push(R,E,P),S+=3)}c.addGroup(g,S,0),g+=S}function _(x){const w=v,S=new Mt,A=new U;let T=0;const b=x===!0?t:e,M=x===!0?1:-1;for(let E=1;E<=i;E++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),v++;const R=v;for(let E=0;E<=i;E++){const C=E/i*l+o,F=Math.cos(C),D=Math.sin(C);A.x=b*D,A.y=m*M,A.z=b*F,u.push(A.x,A.y,A.z),f.push(0,M,0),S.x=F*.5+.5,S.y=D*.5*M+.5,d.push(S.x,S.y),v++}for(let E=0;E<i;E++){const P=w+E,C=R+E;x===!0?h.push(C,C+1,P):h.push(C+1,C,P),T+=3}c.addGroup(g,T,x===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Os(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xu extends Os{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Xu(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xc extends ye{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const _=new U,x=new U,w=new U;for(let S=0;S<e.length;S+=3)d(e[S+0],_),d(e[S+1],x),d(e[S+2],w),l(_,x,w,y)}function l(y,_,x,w){const S=w+1,A=[];for(let T=0;T<=S;T++){A[T]=[];const b=y.clone().lerp(x,T/S),M=_.clone().lerp(x,T/S),R=S-T;for(let E=0;E<=R;E++)E===0&&T===S?A[T][E]=b:A[T][E]=b.clone().lerp(M,E/R)}for(let T=0;T<S;T++)for(let b=0;b<2*(S-T)-1;b++){const M=Math.floor(b/2);b%2===0?(f(A[T][M+1]),f(A[T+1][M]),f(A[T][M])):(f(A[T][M+1]),f(A[T+1][M+1]),f(A[T+1][M]))}}function c(y){const _=new U;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(y),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function h(){const y=new U;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];const x=m(y)/2/Math.PI+.5,w=g(y)/Math.PI+.5;a.push(x,1-w)}v(),u()}function u(){for(let y=0;y<a.length;y+=6){const _=a[y+0],x=a[y+2],w=a[y+4],S=Math.max(_,x,w),A=Math.min(_,x,w);S>.9&&A<.1&&(_<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,_){const x=y*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function v(){const y=new U,_=new U,x=new U,w=new U,S=new Mt,A=new Mt,T=new Mt;for(let b=0,M=0;b<r.length;b+=9,M+=6){y.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),S.set(a[M+0],a[M+1]),A.set(a[M+2],a[M+3]),T.set(a[M+4],a[M+5]),w.copy(y).add(_).add(x).divideScalar(3);const R=m(w);p(S,M+0,y,R),p(A,M+2,_,R),p(T,M+4,x,R)}}function p(y,_,x,w){w<0&&y.x===1&&(a[_]=y.x-1),x.x===0&&x.z===0&&(a[_]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xc(t.vertices,t.indices,t.radius,t.details)}}class _i{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new Mt:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new U,i=[],r=[],a=[],o=new U,l=new ie;for(let d=0;d<=t;d++){const v=d/t;i[d]=this.getTangentAt(v,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(oe(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,v))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(oe(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(i[v],d*v)),a[v].crossVectors(i[v],r[v])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class $c extends _i{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Mt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class tp extends $c{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Yc(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const fo=new U,jl=new Yc,Zl=new Yc,Jl=new Yc;class Aa extends _i{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(fo.subVectors(i[0],i[1]).add(i[0]),c=fo);const u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(fo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=fo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);p<1e-4&&(p=1),v<1e-4&&(v=p),m<1e-4&&(m=p),jl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,v,p,m),Zl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,v,p,m),Jl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,v,p,m)}else this.curveType==="catmullrom"&&(jl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Zl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Jl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(jl.calc(l),Zl.calc(l),Jl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function J0(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function ep(s,t){const e=1-s;return e*e*t}function np(s,t){return 2*(1-s)*s*t}function ip(s,t){return s*s*t}function ga(s,t,e,n){return ep(s,t)+np(s,e)+ip(s,n)}function sp(s,t){const e=1-s;return e*e*e*t}function rp(s,t){const e=1-s;return 3*e*e*s*t}function ap(s,t){return 3*(1-s)*s*s*t}function op(s,t){return s*s*s*t}function va(s,t,e,n,i){return sp(s,t)+rp(s,e)+ap(s,n)+op(s,i)}class $u extends _i{constructor(t=new Mt,e=new Mt,n=new Mt,i=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Mt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(va(t,i.x,r.x,a.x,o.x),va(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class lp extends _i{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(va(t,i.x,r.x,a.x,o.x),va(t,i.y,r.y,a.y,o.y),va(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yu extends _i{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cp extends _i{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ju extends _i{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ga(t,i.x,r.x,a.x),ga(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zu extends _i{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ga(t,i.x,r.x,a.x),ga(t,i.y,r.y,a.y),ga(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ju extends _i{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(J0(o,l.x,c.x,h.x,u.x),J0(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Mt().fromArray(i))}return this}}var Xo=Object.freeze({__proto__:null,ArcCurve:tp,CatmullRomCurve3:Aa,CubicBezierCurve:$u,CubicBezierCurve3:lp,EllipseCurve:$c,LineCurve:Yu,LineCurve3:cp,QuadraticBezierCurve:ju,QuadraticBezierCurve3:Zu,SplineCurve:Ju});class hp extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Xo[i.type]().fromJSON(i))}return this}}class K0 extends hp{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Yu(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new ju(this.currentPoint.clone(),new Mt(t,e),new Mt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new $u(this.currentPoint.clone(),new Mt(t,e),new Mt(n,i),new Mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ju(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){const c=new $c(t,e,n,i,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ku extends K0{constructor(t){super(t),this.uuid=Ws(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new K0().fromJSON(i))}return this}}function up(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Qu(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=gp(s,t,r,e)),s.length>80*e){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<i;f+=e){const d=s[f],v=s[f+1];d<o&&(o=d),v<l&&(l=v),d>h&&(h=d),v>u&&(u=v)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ra(r,a,e,o,l,c,0),a}function Qu(s,t,e,n,i){let r;if(i===Ap(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Q0(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Q0(a/n|0,s[a],s[a+1],r);return r&&Or(r,r.next)&&(Pa(r),r=r.next),r}function Bs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Or(e,e.next)||Ue(e.prev,e,e.next)===0)){if(Pa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ra(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Mp(s,n,i,r);let o=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?dp(s,n,i,r):fp(s)){t.push(l.i,s.i,c.i),Pa(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=pp(Bs(s),t),Ra(s,t,e,n,i,r,2)):a===2&&mp(s,t,e,n,i,r):Ra(Bs(s),t,e,n,i,r,1);break}}}function fp(s){const t=s.prev,e=s,n=s.next;if(Ue(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),f=Math.max(i,r,a),d=Math.max(o,l,c);let v=n.next;for(;v!==t;){if(v.x>=h&&v.x<=f&&v.y>=u&&v.y<=d&&ha(i,o,r,l,a,c,v.x,v.y)&&Ue(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function dp(s,t,e,n){const i=s.prev,r=s,a=s.next;if(Ue(i,r,a)>=0)return!1;const o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,f=a.y,d=Math.min(o,l,c),v=Math.min(h,u,f),p=Math.max(o,l,c),m=Math.max(h,u,f),g=rc(d,v,t,e,n),y=rc(p,m,t,e,n);let _=s.prevZ,x=s.nextZ;for(;_&&_.z>=g&&x&&x.z<=y;){if(_.x>=d&&_.x<=p&&_.y>=v&&_.y<=m&&_!==i&&_!==a&&ha(o,h,l,u,c,f,_.x,_.y)&&Ue(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=p&&x.y>=v&&x.y<=m&&x!==i&&x!==a&&ha(o,h,l,u,c,f,x.x,x.y)&&Ue(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=g;){if(_.x>=d&&_.x<=p&&_.y>=v&&_.y<=m&&_!==i&&_!==a&&ha(o,h,l,u,c,f,_.x,_.y)&&Ue(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=d&&x.x<=p&&x.y>=v&&x.y<=m&&x!==i&&x!==a&&ha(o,h,l,u,c,f,x.x,x.y)&&Ue(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function pp(s,t){let e=s;do{const n=e.prev,i=e.next.next;!Or(n,i)&&ef(n,e,e.next,i)&&Ca(n,i)&&Ca(i,n)&&(t.push(n.i,e.i,i.i),Pa(e),Pa(e.next),e=s=i),e=e.next}while(e!==s);return Bs(e)}function mp(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Sp(a,o)){let l=nf(a,o);a=Bs(a,a.next),l=Bs(l,l.next),Ra(a,t,e,n,i,r,0),Ra(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function gp(s,t,e,n){const i=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Qu(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(bp(c))}i.sort(vp);for(let r=0;r<i.length;r++)e=xp(i[r],e);return e}function vp(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function xp(s,t){const e=yp(s,t);if(!e)return t;const n=nf(e,s);return Bs(n,n.next),Bs(e,e.next)}function yp(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,a;if(Or(s,e))return e;do{if(Or(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&tf(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);Ca(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&_p(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function _p(s,t){return Ue(s.prev,s,t.prev)<0&&Ue(t.next,s,s.next)<0}function Mp(s,t,e,n){let i=s;do i.z===0&&(i.z=rc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,wp(i)}function wp(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function rc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function bp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function tf(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function ha(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&tf(s,t,e,n,i,r,a,o)}function Sp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Ep(s,t)&&(Ca(s,t)&&Ca(t,s)&&Tp(s,t)&&(Ue(s.prev,s,t.prev)||Ue(s,t.prev,t))||Or(s,t)&&Ue(s.prev,s,s.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Or(s,t){return s.x===t.x&&s.y===t.y}function ef(s,t,e,n){const i=mo(Ue(s,t,e)),r=mo(Ue(s,t,n)),a=mo(Ue(e,n,s)),o=mo(Ue(e,n,t));return!!(i!==r&&a!==o||i===0&&po(s,e,t)||r===0&&po(s,n,t)||a===0&&po(e,s,n)||o===0&&po(e,t,n))}function po(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function mo(s){return s>0?1:s<0?-1:0}function Ep(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&ef(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ca(s,t){return Ue(s.prev,s,s.next)<0?Ue(s,t,s.next)>=0&&Ue(s,s.prev,t)>=0:Ue(s,t,s.prev)<0||Ue(s,s.next,t)<0}function Tp(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function nf(s,t){const e=ac(s.i,s.x,s.y),n=ac(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Q0(s,t,e,n){const i=ac(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Pa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ac(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ap(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class Rp{static triangulate(t,e,n=2){return up(t,e,n)}}class di{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return di.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];th(t),eh(n,t);let a=t.length;e.forEach(th);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,eh(n,e[l]);const o=Rp.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function th(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function eh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class jc extends ye{constructor(t=new Ku([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new re(i,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:d-.1,p=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Cp;let _,x=!1,w,S,A,T;g&&(_=g.getSpacedPoints(h),x=!0,f=!1,w=g.computeFrenetFrames(h,!1),S=new U,A=new U,T=new U),f||(m=0,d=0,v=0,p=0);const b=o.extractPoints(c);let M=b.shape;const R=b.holes;if(!di.isClockWise(M)){M=M.reverse();for(let ut=0,ft=R.length;ut<ft;ut++){const ot=R[ut];di.isClockWise(ot)&&(R[ut]=ot.reverse())}}function P(ut){const ot=10000000000000001e-36;let ct=ut[0];for(let mt=1;mt<=ut.length;mt++){const yt=mt%ut.length,_t=ut[yt],Gt=_t.x-ct.x,qt=_t.y-ct.y,z=Gt*Gt+qt*qt,L=Math.max(Math.abs(_t.x),Math.abs(_t.y),Math.abs(ct.x),Math.abs(ct.y)),tt=ot*L*L;if(z<=tt){ut.splice(yt,1),mt--;continue}ct=_t}}P(M),R.forEach(P);const C=R.length,F=M;for(let ut=0;ut<C;ut++){const ft=R[ut];M=M.concat(ft)}function D(ut,ft,ot){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(ft,ot)}const O=M.length;function k(ut,ft,ot){let ct,mt,yt;const _t=ut.x-ft.x,Gt=ut.y-ft.y,qt=ot.x-ut.x,z=ot.y-ut.y,L=_t*_t+Gt*Gt,tt=_t*z-Gt*qt;if(Math.abs(tt)>Number.EPSILON){const N=Math.sqrt(L),G=Math.sqrt(qt*qt+z*z),H=ft.x-Gt/N,B=ft.y+_t/N,W=ot.x-z/G,J=ot.y+qt/G,K=((W-H)*z-(J-B)*qt)/(_t*z-Gt*qt);ct=H+_t*K-ut.x,mt=B+Gt*K-ut.y;const nt=ct*ct+mt*mt;if(nt<=2)return new Mt(ct,mt);yt=Math.sqrt(nt/2)}else{let N=!1;_t>Number.EPSILON?qt>Number.EPSILON&&(N=!0):_t<-Number.EPSILON?qt<-Number.EPSILON&&(N=!0):Math.sign(Gt)===Math.sign(z)&&(N=!0),N?(ct=-Gt,mt=_t,yt=Math.sqrt(L)):(ct=_t,mt=Gt,yt=Math.sqrt(L/2))}return new Mt(ct/yt,mt/yt)}const X=[];for(let ut=0,ft=F.length,ot=ft-1,ct=ut+1;ut<ft;ut++,ot++,ct++)ot===ft&&(ot=0),ct===ft&&(ct=0),X[ut]=k(F[ut],F[ot],F[ct]);const q=[];let it,et=X.concat();for(let ut=0,ft=C;ut<ft;ut++){const ot=R[ut];it=[];for(let ct=0,mt=ot.length,yt=mt-1,_t=ct+1;ct<mt;ct++,yt++,_t++)yt===mt&&(yt=0),_t===mt&&(_t=0),it[ct]=k(ot[ct],ot[yt],ot[_t]);q.push(it),et=et.concat(it)}let lt;if(m===0)lt=di.triangulateShape(F,R);else{const ut=[],ft=[];for(let ot=0;ot<m;ot++){const ct=ot/m,mt=d*Math.cos(ct*Math.PI/2),yt=v*Math.sin(ct*Math.PI/2)+p;for(let _t=0,Gt=F.length;_t<Gt;_t++){const qt=D(F[_t],X[_t],yt);xt(qt.x,qt.y,-mt),ct===0&&ut.push(qt)}for(let _t=0,Gt=C;_t<Gt;_t++){const qt=R[_t];it=q[_t];const z=[];for(let L=0,tt=qt.length;L<tt;L++){const N=D(qt[L],it[L],yt);xt(N.x,N.y,-mt),ct===0&&z.push(N)}ct===0&&ft.push(z)}}lt=di.triangulateShape(ut,ft)}const vt=lt.length,ht=v+p;for(let ut=0;ut<O;ut++){const ft=f?D(M[ut],et[ut],ht):M[ut];x?(A.copy(w.normals[0]).multiplyScalar(ft.x),S.copy(w.binormals[0]).multiplyScalar(ft.y),T.copy(_[0]).add(A).add(S),xt(T.x,T.y,T.z)):xt(ft.x,ft.y,0)}for(let ut=1;ut<=h;ut++)for(let ft=0;ft<O;ft++){const ot=f?D(M[ft],et[ft],ht):M[ft];x?(A.copy(w.normals[ut]).multiplyScalar(ot.x),S.copy(w.binormals[ut]).multiplyScalar(ot.y),T.copy(_[ut]).add(A).add(S),xt(T.x,T.y,T.z)):xt(ot.x,ot.y,u/h*ut)}for(let ut=m-1;ut>=0;ut--){const ft=ut/m,ot=d*Math.cos(ft*Math.PI/2),ct=v*Math.sin(ft*Math.PI/2)+p;for(let mt=0,yt=F.length;mt<yt;mt++){const _t=D(F[mt],X[mt],ct);xt(_t.x,_t.y,u+ot)}for(let mt=0,yt=R.length;mt<yt;mt++){const _t=R[mt];it=q[mt];for(let Gt=0,qt=_t.length;Gt<qt;Gt++){const z=D(_t[Gt],it[Gt],ct);x?xt(z.x,z.y+_[h-1].y,_[h-1].x+ot):xt(z.x,z.y,u+ot)}}}j(),rt();function j(){const ut=i.length/3;if(f){let ft=0,ot=O*ft;for(let ct=0;ct<vt;ct++){const mt=lt[ct];bt(mt[2]+ot,mt[1]+ot,mt[0]+ot)}ft=h+m*2,ot=O*ft;for(let ct=0;ct<vt;ct++){const mt=lt[ct];bt(mt[0]+ot,mt[1]+ot,mt[2]+ot)}}else{for(let ft=0;ft<vt;ft++){const ot=lt[ft];bt(ot[2],ot[1],ot[0])}for(let ft=0;ft<vt;ft++){const ot=lt[ft];bt(ot[0]+O*h,ot[1]+O*h,ot[2]+O*h)}}n.addGroup(ut,i.length/3-ut,0)}function rt(){const ut=i.length/3;let ft=0;pt(F,ft),ft+=F.length;for(let ot=0,ct=R.length;ot<ct;ot++){const mt=R[ot];pt(mt,ft),ft+=mt.length}n.addGroup(ut,i.length/3-ut,1)}function pt(ut,ft){let ot=ut.length;for(;--ot>=0;){const ct=ot;let mt=ot-1;mt<0&&(mt=ut.length-1);for(let yt=0,_t=h+m*2;yt<_t;yt++){const Gt=O*yt,qt=O*(yt+1),z=ft+ct+Gt,L=ft+mt+Gt,tt=ft+mt+qt,N=ft+ct+qt;Ut(z,L,tt,N)}}}function xt(ut,ft,ot){l.push(ut),l.push(ft),l.push(ot)}function bt(ut,ft,ot){te(ut),te(ft),te(ot);const ct=i.length/3,mt=y.generateTopUV(n,i,ct-3,ct-2,ct-1);V(mt[0]),V(mt[1]),V(mt[2])}function Ut(ut,ft,ot,ct){te(ut),te(ft),te(ct),te(ft),te(ot),te(ct);const mt=i.length/3,yt=y.generateSideWallUV(n,i,mt-6,mt-3,mt-2,mt-1);V(yt[0]),V(yt[1]),V(yt[3]),V(yt[1]),V(yt[2]),V(yt[3])}function te(ut){i.push(l[ut*3+0]),i.push(l[ut*3+1]),i.push(l[ut*3+2])}function V(ut){r.push(ut.x),r.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Pp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Xo[i.type]().fromJSON(i)),new jc(n,t.options)}}const Cp={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Mt(r,a),new Mt(o,l),new Mt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],v=t[i*3+2],p=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Mt(a,1-l),new Mt(c,1-u),new Mt(f,1-v),new Mt(p,1-g)]:[new Mt(o,1-l),new Mt(h,1-u),new Mt(d,1-v),new Mt(m,1-g)]}};function Pp(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class sf extends Xc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new sf(t.radius,t.detail)}}class Ni extends ye{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],v=[],p=[],m=[];for(let g=0;g<h;g++){const y=g*f-a;for(let _=0;_<c;_++){const x=_*u-r;v.push(x,-y,0),p.push(0,0,1),m.push(_/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){const _=y+c*g,x=y+c*(g+1),w=y+1+c*(g+1),S=y+1+c*g;d.push(_,x,S),d.push(x,w,S)}this.setIndex(d),this.setAttribute("position",new re(v,3)),this.setAttribute("normal",new re(p,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ni(t.width,t.height,t.widthSegments,t.heightSegments)}}class Fs extends ye{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new U,f=new U,d=[],v=[],p=[],m=[];for(let g=0;g<=n;g++){const y=[],_=g/n;let x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){const S=w/e;u.x=-t*Math.cos(i+S*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(i+S*r)*Math.sin(a+_*o),v.push(u.x,u.y,u.z),f.copy(u).normalize(),p.push(f.x,f.y,f.z),m.push(S+x,1-_),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){const _=h[g][y+1],x=h[g][y],w=h[g+1][y],S=h[g+1][y+1];(g!==0||a>0)&&d.push(_,x,S),(g!==n-1||l<Math.PI)&&d.push(x,w,S)}this.setIndex(d),this.setAttribute("position",new re(v,3)),this.setAttribute("normal",new re(p,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Zc extends ye{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new U,u=new U,f=new U;for(let d=0;d<=n;d++)for(let v=0;v<=i;v++){const p=v/i*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(p),u.y=(t+e*Math.cos(m))*Math.sin(p),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(p),h.y=t*Math.sin(p),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(v/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let v=1;v<=i;v++){const p=(i+1)*d+v-1,m=(i+1)*(d-1)+v-1,g=(i+1)*(d-1)+v,y=(i+1)*d+v;a.push(p,m,y),a.push(m,g,y)}this.setIndex(a),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Jc extends ye{constructor(t=new Zu(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new U,l=new U,c=new Mt;let h=new U;const u=[],f=[],d=[],v=[];p(),this.setIndex(v),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(d,2));function p(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),y(),g()}function m(_){h=t.getPointAt(_/e,h);const x=a.normals[_],w=a.binormals[_];for(let S=0;S<=i;S++){const A=S/i*Math.PI*2,T=Math.sin(A),b=-Math.cos(A);l.x=b*x.x+T*w.x,l.y=b*x.y+T*w.y,l.z=b*x.z+T*w.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let _=1;_<=e;_++)for(let x=1;x<=i;x++){const w=(i+1)*(_-1)+(x-1),S=(i+1)*_+(x-1),A=(i+1)*_+x,T=(i+1)*(_-1)+x;v.push(w,S,T),v.push(S,A,T)}}function y(){for(let _=0;_<=e;_++)for(let x=0;x<=i;x++)c.x=_/e,c.y=x/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Jc(new Xo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class oc extends tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Nn extends zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rl,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Lp extends Nn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Qv extends zi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Wt(16777215),this.specular=new Wt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rl,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class lc extends zi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rl,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class cc extends zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=W2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Dp extends zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Kl={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Ip{constructor(t,e,n){const i=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],v=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Up=new Ip;class Kc{constructor(t){this.manager=t!==void 0?t:Up,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Kc.DEFAULT_MATERIAL_NAME="__DEFAULT";const ur=new WeakMap;class Np extends Kc{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Kl.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=ur.get(a);u===void 0&&(u=[],ur.set(a,u)),u.push({onLoad:e,onError:i})}return a}const o=Ea("img");function l(){h(),e&&e(this);const u=ur.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}ur.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),Kl.remove(`image:${t}`);const f=ur.get(this)||[];for(let d=0;d<f.length;d++){const v=f[d];v.onError&&v.onError(u)}ur.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Kl.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class Fa extends Kc{constructor(t){super(t)}load(t,e,n,i){const r=new Je,a=new Np(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class Qc extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class t7 extends Qc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ql=new ie,nh=new U,ih=new U;class rf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gc,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;nh.setFromMatrixPosition(t.matrixWorld),e.position.copy(nh),ih.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ih),e.updateMatrixWorld(),Ql.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ql,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ql)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Fp extends rf{constructor(){super(new Mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=zr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class e7 extends Qc{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Fp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class t0 extends Hc{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class zp extends rf{constructor(){super(new t0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class af extends Qc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new zp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class al extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class kp extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function sh(s,t,e,n){const i=Op(n);switch(e){case Du:return s*t;case Gs:return s*t/i.components*i.byteLength;case Uc:return s*t/i.components*i.byteLength;case Uu:return s*t*2/i.components*i.byteLength;case Nc:return s*t*2/i.components*i.byteLength;case Iu:return s*t*3/i.components*i.byteLength;case dn:return s*t*4/i.components*i.byteLength;case Fc:return s*t*4/i.components*i.byteLength;case Po:case Lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Do:case Io:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case P1:case D1:return Math.max(s,16)*Math.max(t,8)/4;case C1:case L1:return Math.max(s,8)*Math.max(t,8)/2;case I1:case U1:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case N1:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case F1:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case z1:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case k1:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case O1:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case B1:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case V1:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case H1:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case G1:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case W1:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case q1:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case X1:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case $1:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Y1:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case j1:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Z1:case J1:case K1:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Q1:case tc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ec:case nc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Op(s){switch(s){case Sn:case Ru:return{byteLength:1,components:1};case _a:case Cu:case Ui:return{byteLength:2,components:1};case Dc:case Ic:return{byteLength:2,components:4};case cs:case Lc:case ui:return{byteLength:4,components:1};case Pu:case Lu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cc);function of(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Bp(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,v)=>d.start-v.start);let f=0;for(let d=1;d<u.length;d++){const v=u[f],p=u[d];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++f,u[f]=p)}u.length=f+1;for(let d=0,v=u.length;d<v;d++){const p=u[d];s.bufferSubData(c,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hp=`#ifdef USE_ALPHAHASH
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
#endif`,Gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$p=`#ifdef USE_AOMAP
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
#endif`,Yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jp=`#ifdef USE_BATCHING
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
#endif`,Zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,t3=`#ifdef USE_IRIDESCENCE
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
#endif`,e3=`#ifdef USE_BUMPMAP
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
#endif`,n3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,i3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,o3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,l3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,c3=`#if defined( USE_COLOR_ALPHA )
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
#endif`,h3=`#define PI 3.141592653589793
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
} // validated`,u3=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,f3=`vec3 transformedNormal = objectNormal;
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
#endif`,d3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,g3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v3="gl_FragColor = linearToOutputTexel( gl_FragColor );",x3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y3=`#ifdef USE_ENVMAP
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
#endif`,_3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,M3=`#ifdef USE_ENVMAP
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
#endif`,w3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b3=`#ifdef USE_ENVMAP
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
#endif`,S3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R3=`#ifdef USE_GRADIENTMAP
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
}`,C3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,L3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D3=`uniform bool receiveShadow;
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
#endif`,I3=`#ifdef USE_ENVMAP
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
#endif`,U3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,z3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k3=`PhysicalMaterial material;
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
#endif`,O3=`struct PhysicalMaterial {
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
}`,B3=`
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
#endif`,V3=`#if defined( RE_IndirectDiffuse )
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
#endif`,H3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Z3=`#if defined( USE_POINTS_UV )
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
#endif`,J3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,em=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`#ifdef USE_MORPHTARGETS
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
#endif`,im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cm=`#ifdef USE_NORMALMAP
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
#endif`,hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,um=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Em=`float getShadowMask() {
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
}`,Tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Am=`#ifdef USE_SKINNING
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
#endif`,Rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Bm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vm=`uniform sampler2D t2D;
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`#include <common>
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
}`,$m=`#if DEPTH_PACKING == 3200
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
}`,Ym=`#define DISTANCE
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
}`,jm=`#define DISTANCE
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`uniform float scale;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,t4=`#include <common>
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
}`,e4=`uniform vec3 diffuse;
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
}`,n4=`#define LAMBERT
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
}`,i4=`#define LAMBERT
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
}`,s4=`#define MATCAP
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
}`,r4=`#define MATCAP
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
}`,a4=`#define NORMAL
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
}`,o4=`#define NORMAL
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
}`,l4=`#define PHONG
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
}`,c4=`#define PHONG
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
}`,h4=`#define STANDARD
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
}`,u4=`#define STANDARD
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
}`,f4=`#define TOON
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
}`,d4=`#define TOON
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
}`,p4=`uniform float size;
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
}`,m4=`uniform vec3 diffuse;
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
}`,g4=`#include <common>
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
}`,v4=`uniform vec3 color;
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
}`,x4=`uniform float rotation;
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
}`,y4=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Vp,alphahash_pars_fragment:Hp,alphamap_fragment:Gp,alphamap_pars_fragment:Wp,alphatest_fragment:qp,alphatest_pars_fragment:Xp,aomap_fragment:$p,aomap_pars_fragment:Yp,batching_pars_vertex:jp,batching_vertex:Zp,begin_vertex:Jp,beginnormal_vertex:Kp,bsdfs:Qp,iridescence_fragment:t3,bumpmap_pars_fragment:e3,clipping_planes_fragment:n3,clipping_planes_pars_fragment:i3,clipping_planes_pars_vertex:s3,clipping_planes_vertex:r3,color_fragment:a3,color_pars_fragment:o3,color_pars_vertex:l3,color_vertex:c3,common:h3,cube_uv_reflection_fragment:u3,defaultnormal_vertex:f3,displacementmap_pars_vertex:d3,displacementmap_vertex:p3,emissivemap_fragment:m3,emissivemap_pars_fragment:g3,colorspace_fragment:v3,colorspace_pars_fragment:x3,envmap_fragment:y3,envmap_common_pars_fragment:_3,envmap_pars_fragment:M3,envmap_pars_vertex:w3,envmap_physical_pars_fragment:I3,envmap_vertex:b3,fog_vertex:S3,fog_pars_vertex:E3,fog_fragment:T3,fog_pars_fragment:A3,gradientmap_pars_fragment:R3,lightmap_pars_fragment:C3,lights_lambert_fragment:P3,lights_lambert_pars_fragment:L3,lights_pars_begin:D3,lights_toon_fragment:U3,lights_toon_pars_fragment:N3,lights_phong_fragment:F3,lights_phong_pars_fragment:z3,lights_physical_fragment:k3,lights_physical_pars_fragment:O3,lights_fragment_begin:B3,lights_fragment_maps:V3,lights_fragment_end:H3,logdepthbuf_fragment:G3,logdepthbuf_pars_fragment:W3,logdepthbuf_pars_vertex:q3,logdepthbuf_vertex:X3,map_fragment:$3,map_pars_fragment:Y3,map_particle_fragment:j3,map_particle_pars_fragment:Z3,metalnessmap_fragment:J3,metalnessmap_pars_fragment:K3,morphinstance_vertex:Q3,morphcolor_vertex:tm,morphnormal_vertex:em,morphtarget_pars_vertex:nm,morphtarget_vertex:im,normal_fragment_begin:sm,normal_fragment_maps:rm,normal_pars_fragment:am,normal_pars_vertex:om,normal_vertex:lm,normalmap_pars_fragment:cm,clearcoat_normal_fragment_begin:hm,clearcoat_normal_fragment_maps:um,clearcoat_pars_fragment:fm,iridescence_pars_fragment:dm,opaque_fragment:pm,packing:mm,premultiplied_alpha_fragment:gm,project_vertex:vm,dithering_fragment:xm,dithering_pars_fragment:ym,roughnessmap_fragment:_m,roughnessmap_pars_fragment:Mm,shadowmap_pars_fragment:wm,shadowmap_pars_vertex:bm,shadowmap_vertex:Sm,shadowmask_pars_fragment:Em,skinbase_vertex:Tm,skinning_pars_vertex:Am,skinning_vertex:Rm,skinnormal_vertex:Cm,specularmap_fragment:Pm,specularmap_pars_fragment:Lm,tonemapping_fragment:Dm,tonemapping_pars_fragment:Im,transmission_fragment:Um,transmission_pars_fragment:Nm,uv_pars_fragment:Fm,uv_pars_vertex:zm,uv_vertex:km,worldpos_vertex:Om,background_vert:Bm,background_frag:Vm,backgroundCube_vert:Hm,backgroundCube_frag:Gm,cube_vert:Wm,cube_frag:qm,depth_vert:Xm,depth_frag:$m,distanceRGBA_vert:Ym,distanceRGBA_frag:jm,equirect_vert:Zm,equirect_frag:Jm,linedashed_vert:Km,linedashed_frag:Qm,meshbasic_vert:t4,meshbasic_frag:e4,meshlambert_vert:n4,meshlambert_frag:i4,meshmatcap_vert:s4,meshmatcap_frag:r4,meshnormal_vert:a4,meshnormal_frag:o4,meshphong_vert:l4,meshphong_frag:c4,meshphysical_vert:h4,meshphysical_frag:u4,meshtoon_vert:f4,meshtoon_frag:d4,points_vert:p4,points_frag:m4,shadow_vert:g4,shadow_frag:v4,sprite_vert:x4,sprite_frag:y4},Pt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},ci={basic:{uniforms:hn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:hn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:hn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:hn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:hn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:hn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:hn([Pt.points,Pt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:hn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:hn([Pt.common,Pt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:hn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:hn([Pt.sprite,Pt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:hn([Pt.common,Pt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:hn([Pt.lights,Pt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};ci.physical={uniforms:hn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};const go={r:0,b:0,g:0},ws=new Jn,_4=new ie;function M4(s,t,e,n,i,r,a){const o=new Wt(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function v(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function p(_){let x=!1;const w=v(_);w===null?g(o,l):w&&w.isColor&&(g(w,1),x=!0);const S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(_,x){const w=v(x);w&&(w.isCubeTexture||w.mapping===sl)?(h===void 0&&(h=new be(new Xs(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:kr(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ws.copy(x.backgroundRotation),ws.x*=-1,ws.y*=-1,ws.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_4.makeRotationFromEuler(ws)),h.material.toneMapped=me.getTransfer(w.colorSpace)!==we,(u!==w||f!==w.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new be(new Ni(2,2),new tn({name:"BackgroundMaterial",uniforms:kr(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=me.getTransfer(w.colorSpace)!==we,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,d=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function g(_,x){_.getRGB(go,Hu(s)),n.buffers.color.setClear(go.r,go.g,go.b,x,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),l=x,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,g(o,l)},render:p,addToRenderList:m,dispose:y}}function w4(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(M,R,E,P,C){let F=!1;const D=u(P,E,R);r!==D&&(r=D,c(r.object)),F=d(M,P,E,C),F&&v(M,P,E,C),C!==null&&t.update(C,s.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,x(M,R,E,P),C!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,R,E){const P=E.wireframe===!0;let C=n[M.id];C===void 0&&(C={},n[M.id]=C);let F=C[R.id];F===void 0&&(F={},C[R.id]=F);let D=F[P];return D===void 0&&(D=f(l()),F[P]=D),D}function f(M){const R=[],E=[],P=[];for(let C=0;C<e;C++)R[C]=0,E[C]=0,P[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:E,attributeDivisors:P,object:M,attributes:{},index:null}}function d(M,R,E,P){const C=r.attributes,F=R.attributes;let D=0;const O=E.getAttributes();for(const k in O)if(O[k].location>=0){const q=C[k];let it=F[k];if(it===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(it=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(it=M.instanceColor)),q===void 0||q.attribute!==it||it&&q.data!==it.data)return!0;D++}return r.attributesNum!==D||r.index!==P}function v(M,R,E,P){const C={},F=R.attributes;let D=0;const O=E.getAttributes();for(const k in O)if(O[k].location>=0){let q=F[k];q===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(q=M.instanceColor));const it={};it.attribute=q,q&&q.data&&(it.data=q.data),C[k]=it,D++}r.attributes=C,r.attributesNum=D,r.index=P}function p(){const M=r.newAttributes;for(let R=0,E=M.length;R<E;R++)M[R]=0}function m(M){g(M,0)}function g(M,R){const E=r.newAttributes,P=r.enabledAttributes,C=r.attributeDivisors;E[M]=1,P[M]===0&&(s.enableVertexAttribArray(M),P[M]=1),C[M]!==R&&(s.vertexAttribDivisor(M,R),C[M]=R)}function y(){const M=r.newAttributes,R=r.enabledAttributes;for(let E=0,P=R.length;E<P;E++)R[E]!==M[E]&&(s.disableVertexAttribArray(E),R[E]=0)}function _(M,R,E,P,C,F,D){D===!0?s.vertexAttribIPointer(M,R,E,C,F):s.vertexAttribPointer(M,R,E,P,C,F)}function x(M,R,E,P){p();const C=P.attributes,F=E.getAttributes(),D=R.defaultAttributeValues;for(const O in F){const k=F[O];if(k.location>=0){let X=C[O];if(X===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(X=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(X=M.instanceColor)),X!==void 0){const q=X.normalized,it=X.itemSize,et=t.get(X);if(et===void 0)continue;const lt=et.buffer,vt=et.type,ht=et.bytesPerElement,j=vt===s.INT||vt===s.UNSIGNED_INT||X.gpuType===Lc;if(X.isInterleavedBufferAttribute){const rt=X.data,pt=rt.stride,xt=X.offset;if(rt.isInstancedInterleavedBuffer){for(let bt=0;bt<k.locationSize;bt++)g(k.location+bt,rt.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let bt=0;bt<k.locationSize;bt++)m(k.location+bt);s.bindBuffer(s.ARRAY_BUFFER,lt);for(let bt=0;bt<k.locationSize;bt++)_(k.location+bt,it/k.locationSize,vt,q,pt*ht,(xt+it/k.locationSize*bt)*ht,j)}else{if(X.isInstancedBufferAttribute){for(let rt=0;rt<k.locationSize;rt++)g(k.location+rt,X.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let rt=0;rt<k.locationSize;rt++)m(k.location+rt);s.bindBuffer(s.ARRAY_BUFFER,lt);for(let rt=0;rt<k.locationSize;rt++)_(k.location+rt,it/k.locationSize,vt,q,it*ht,it/k.locationSize*rt*ht,j)}}else if(D!==void 0){const q=D[O];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(k.location,q);break;case 3:s.vertexAttrib3fv(k.location,q);break;case 4:s.vertexAttrib4fv(k.location,q);break;default:s.vertexAttrib1fv(k.location,q)}}}}y()}function w(){T();for(const M in n){const R=n[M];for(const E in R){const P=R[E];for(const C in P)h(P[C].object),delete P[C];delete R[E]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;const R=n[M.id];for(const E in R){const P=R[E];for(const C in P)h(P[C].object),delete P[C];delete R[E]}delete n[M.id]}function A(M){for(const R in n){const E=n[R];if(E[M.id]===void 0)continue;const P=E[M.id];for(const C in P)h(P[C].object),delete P[C];delete E[M.id]}}function T(){b(),a=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:T,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:p,enableAttribute:m,disableUnusedAttributes:y}}function b4(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let v=0;v<u;v++)d+=h[v];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<c.length;v++)a(c[v],h[v],f[v]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let v=0;for(let p=0;p<u;p++)v+=h[p]*f[p];e.update(v,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function S4(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==dn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const T=A===Ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Sn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ui&&!T)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=v>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:p,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:w,maxSamples:S}}function E4(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Ji,o=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const v=u.clippingPlanes,p=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||v===null||v.length===0||r&&!m)r?h(null):c();else{const y=r?0:n,_=y*4;let x=g.clippingState||null;l.value=x,x=h(v,f,_,d);for(let w=0;w!==_;++w)x[w]=e[w];g.clippingState=x,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,v){const p=u!==null?u.length:0;let m=null;if(p!==0){if(m=l.value,v!==!0||m===null){const g=d+p*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,x=d;_!==p;++_,x+=4)a.copy(u[_]).applyMatrix4(y,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,m}}function T4(s){let t=new WeakMap;function e(a,o){return o===T1?a.mapping=Ur:o===A1&&(a.mapping=Nr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===T1||o===A1)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Wd(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Er=4,rh=[.125,.215,.35,.446,.526,.582],Is=20,t1=new t0,ah=new Wt;let e1=null,n1=0,i1=0,s1=!1;const Ps=(1+Math.sqrt(5))/2,fr=1/Ps,oh=[new U(-Ps,fr,0),new U(Ps,fr,0),new U(-fr,0,Ps),new U(fr,0,Ps),new U(0,Ps,-fr),new U(0,Ps,fr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],A4=new U;class hc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=A4}=r;e1=this._renderer.getRenderTarget(),n1=this._renderer.getActiveCubeFace(),i1=this._renderer.getActiveMipmapLevel(),s1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ch(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(e1,n1,i1),this._renderer.xr.enabled=s1,t.scissorTest=!1,vo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ur||t.mapping===Nr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),e1=this._renderer.getRenderTarget(),n1=this._renderer.getActiveCubeFace(),i1=this._renderer.getActiveMipmapLevel(),s1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ge,minFilter:ge,generateMipmaps:!1,type:Ui,format:dn,colorSpace:Fr,depthBuffer:!1},i=lh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=R4(r)),this._blurMaterial=C4(r,t,e)}return i}_compileMaterial(t){const e=new be(this._lodPlanes[0],t);this._renderer.compile(e,t1)}_sceneToCubeUV(t,e,n,i,r){const l=new Mn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(ah),u.toneMapping=Di,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const p=new Vc({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),m=new be(new Xs,p);let g=!1;const y=t.background;y?y.isColor&&(p.color.copy(y),t.background=null,g=!0):(p.color.copy(ah),g=!0);for(let _=0;_<6;_++){const x=_%3;x===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):x===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));const w=this._cubeSize;vo(i,x*w,_>2?w:0,w,w),u.setRenderTarget(i),g&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ur||t.mapping===Nr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=hh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ch());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new be(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;vo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,t1)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=oh[(i-r-1)%oh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new be(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Is-1),p=r/v,m=isFinite(r)?1+Math.floor(h*p):Is;m>Is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Is}`);const g=[];let y=0;for(let A=0;A<Is;++A){const T=A/p,b=Math.exp(-T*T/2);g.push(b),A===0?y+=b:A<m&&(y+=2*b)}for(let A=0;A<g.length;A++)g[A]=g[A]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:_}=this;f.dTheta.value=v,f.mipInt.value=_-n;const x=this._sizeLods[i],w=3*x*(i>_-Er?i-_+Er:0),S=4*(this._cubeSize-x);vo(e,w,S,3*x,2*x),l.setRenderTarget(e),l.render(u,t1)}}function R4(s){const t=[],e=[],n=[];let i=s;const r=s-Er+1+rh.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Er?l=rh[a-s+Er-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,v=6,p=3,m=2,g=1,y=new Float32Array(p*v*d),_=new Float32Array(m*v*d),x=new Float32Array(g*v*d);for(let S=0;S<d;S++){const A=S%3*2/3-1,T=S>2?0:-1,b=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];y.set(b,p*v*S),_.set(f,m*v*S);const M=[S,S,S,S,S,S];x.set(M,g*v*S)}const w=new ye;w.setAttribute("position",new Kt(y,p)),w.setAttribute("uv",new Kt(_,m)),w.setAttribute("faceIndex",new Kt(x,g)),t.push(w),i>Er&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function lh(s,t,e){const n=new an(s,t,e);return n.texture.mapping=sl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function C4(s,t,e){const n=new Float32Array(Is),i=new U(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:Is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:e0(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function ch(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:e0(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function hh(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:e0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function e0(){return`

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
	`}function P4(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===T1||l===A1,h=l===Ur||l===Nr;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new hc(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new hc(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function L4(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ta("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function D4(s,t,e,n){const i={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const v in f.attributes)t.remove(f.attributes[v]);f.removeEventListener("dispose",a),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],s.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,v=u.attributes.position;let p=0;if(d!==null){const y=d.array;p=d.version;for(let _=0,x=y.length;_<x;_+=3){const w=y[_+0],S=y[_+1],A=y[_+2];f.push(w,S,S,A,A,w)}}else if(v!==void 0){const y=v.array;p=v.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const w=_+0,S=_+1,A=_+2;f.push(w,S,S,A,A,w)}}else return;const m=new(Fu(f)?Vu:Bu)(f,1);m.version=p;const g=r.get(u);g&&t.remove(g),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function I4(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,v){v!==0&&(s.drawElementsInstanced(n,d,r,f*a,v),e.update(d,n,v))}function h(f,d,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,v);let m=0;for(let g=0;g<v;g++)m+=d[g];e.update(m,n,1)}function u(f,d,v,p){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)c(f[g]/a,d[g],p[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,p,0,v);let g=0;for(let y=0;y<v;y++)g+=d[y]*p[y];e.update(g,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function U4(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function N4(s,t,e){const n=new WeakMap,i=new fe;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let b=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let _=0;d===!0&&(_=1),v===!0&&(_=2),p===!0&&(_=3);let x=o.attributes.position.count*_,w=1;x>t.maxTextureSize&&(w=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const S=new Float32Array(x*w*4*u),A=new Oc(S,x,w,u);A.type=ui,A.needsUpdate=!0;const T=_*4;for(let M=0;M<u;M++){const R=m[M],E=g[M],P=y[M],C=x*w*4*M;for(let F=0;F<R.count;F++){const D=F*T;d===!0&&(i.fromBufferAttribute(R,F),S[C+D+0]=i.x,S[C+D+1]=i.y,S[C+D+2]=i.z,S[C+D+3]=0),v===!0&&(i.fromBufferAttribute(E,F),S[C+D+4]=i.x,S[C+D+5]=i.y,S[C+D+6]=i.z,S[C+D+7]=0),p===!0&&(i.fromBufferAttribute(P,F),S[C+D+8]=i.x,S[C+D+9]=i.y,S[C+D+10]=i.z,S[C+D+11]=P.itemSize===4?i.w:1)}}f={count:u,texture:A,size:new Mt(x,w)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let p=0;p<c.length;p++)d+=c[p];const v=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function F4(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const lf=new Je,uh=new Wc(1,1),cf=new Oc,hf=new wd,uf=new Gu,fh=[],dh=[],ph=new Float32Array(16),mh=new Float32Array(9),gh=new Float32Array(4);function qr(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=fh[i];if(r===void 0&&(r=new Float32Array(i),fh[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function We(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function qe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ol(s,t){let e=dh[t];e===void 0&&(e=new Int32Array(t),dh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function z4(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function k4(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;s.uniform2fv(this.addr,t),qe(e,t)}}function O4(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;s.uniform3fv(this.addr,t),qe(e,t)}}function B4(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;s.uniform4fv(this.addr,t),qe(e,t)}}function V4(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(We(e,n))return;gh.set(n),s.uniformMatrix2fv(this.addr,!1,gh),qe(e,n)}}function H4(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(We(e,n))return;mh.set(n),s.uniformMatrix3fv(this.addr,!1,mh),qe(e,n)}}function G4(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(We(e,n))return;ph.set(n),s.uniformMatrix4fv(this.addr,!1,ph),qe(e,n)}}function W4(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function q4(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;s.uniform2iv(this.addr,t),qe(e,t)}}function X4(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;s.uniform3iv(this.addr,t),qe(e,t)}}function $4(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;s.uniform4iv(this.addr,t),qe(e,t)}}function Y4(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function j4(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;s.uniform2uiv(this.addr,t),qe(e,t)}}function Z4(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;s.uniform3uiv(this.addr,t),qe(e,t)}}function J4(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;s.uniform4uiv(this.addr,t),qe(e,t)}}function K4(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(uh.compareFunction=Nu,r=uh):r=lf,e.setTexture2D(t||r,i)}function Q4(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||hf,i)}function t5(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||uf,i)}function e5(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||cf,i)}function n5(s){switch(s){case 5126:return z4;case 35664:return k4;case 35665:return O4;case 35666:return B4;case 35674:return V4;case 35675:return H4;case 35676:return G4;case 5124:case 35670:return W4;case 35667:case 35671:return q4;case 35668:case 35672:return X4;case 35669:case 35673:return $4;case 5125:return Y4;case 36294:return j4;case 36295:return Z4;case 36296:return J4;case 35678:case 36198:case 36298:case 36306:case 35682:return K4;case 35679:case 36299:case 36307:return Q4;case 35680:case 36300:case 36308:case 36293:return t5;case 36289:case 36303:case 36311:case 36292:return e5}}function i5(s,t){s.uniform1fv(this.addr,t)}function s5(s,t){const e=qr(t,this.size,2);s.uniform2fv(this.addr,e)}function r5(s,t){const e=qr(t,this.size,3);s.uniform3fv(this.addr,e)}function a5(s,t){const e=qr(t,this.size,4);s.uniform4fv(this.addr,e)}function o5(s,t){const e=qr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function l5(s,t){const e=qr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function c5(s,t){const e=qr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function h5(s,t){s.uniform1iv(this.addr,t)}function u5(s,t){s.uniform2iv(this.addr,t)}function f5(s,t){s.uniform3iv(this.addr,t)}function d5(s,t){s.uniform4iv(this.addr,t)}function p5(s,t){s.uniform1uiv(this.addr,t)}function m5(s,t){s.uniform2uiv(this.addr,t)}function g5(s,t){s.uniform3uiv(this.addr,t)}function v5(s,t){s.uniform4uiv(this.addr,t)}function x5(s,t,e){const n=this.cache,i=t.length,r=ol(e,i);We(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||lf,r[a])}function y5(s,t,e){const n=this.cache,i=t.length,r=ol(e,i);We(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||hf,r[a])}function _5(s,t,e){const n=this.cache,i=t.length,r=ol(e,i);We(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||uf,r[a])}function M5(s,t,e){const n=this.cache,i=t.length,r=ol(e,i);We(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||cf,r[a])}function w5(s){switch(s){case 5126:return i5;case 35664:return s5;case 35665:return r5;case 35666:return a5;case 35674:return o5;case 35675:return l5;case 35676:return c5;case 5124:case 35670:return h5;case 35667:case 35671:return u5;case 35668:case 35672:return f5;case 35669:case 35673:return d5;case 5125:return p5;case 36294:return m5;case 36295:return g5;case 36296:return v5;case 35678:case 36198:case 36298:case 36306:case 35682:return x5;case 35679:case 36299:case 36307:return y5;case 35680:case 36300:case 36308:case 36293:return _5;case 36289:case 36303:case 36311:case 36292:return M5}}class b5{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=n5(e.type)}}class S5{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w5(e.type)}}class E5{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const r1=/(\w+)(\])?(\[|\.)?/g;function vh(s,t){s.seq.push(t),s.map[t.id]=t}function T5(s,t,e){const n=s.name,i=n.length;for(r1.lastIndex=0;;){const r=r1.exec(n),a=r1.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){vh(e,c===void 0?new b5(o,s,t):new S5(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new E5(o),vh(e,u)),e=u}}}class Uo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);T5(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function xh(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const A5=37297;let R5=0;function C5(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const yh=new se;function P5(s){me._getMatrix(yh,me.workingColorSpace,s);const t=`mat3( ${yh.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(s)){case Bo:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function _h(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+C5(s.getShaderSource(t),o)}else return r}function L5(s,t){const e=P5(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function D5(s,t){let e;switch(t){case F2:e="Linear";break;case z2:e="Reinhard";break;case k2:e="Cineon";break;case O2:e="ACESFilmic";break;case V2:e="AgX";break;case H2:e="Neutral";break;case B2:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const xo=new U;function I5(){me.getLuminanceCoefficients(xo);const s=xo.x.toFixed(4),t=xo.y.toFixed(4),e=xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U5(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function N5(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function F5(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ua(s){return s!==""}function Mh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const z5=/^[ \t]*#include +<([\w\d./]+)>/gm;function uc(s){return s.replace(z5,O5)}const k5=new Map;function O5(s,t){let e=ae[t];if(e===void 0){const n=k5.get(t);if(n!==void 0)e=ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return uc(e)}const B5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bh(s){return s.replace(B5,V5)}function V5(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Sh(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function H5(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Pc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===m2?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ci&&(t="SHADOWMAP_TYPE_VSM"),t}function G5(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ur:case Nr:t="ENVMAP_TYPE_CUBE";break;case sl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function W5(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Nr&&(t="ENVMAP_MODE_REFRACTION"),t}function q5(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case il:t="ENVMAP_BLENDING_MULTIPLY";break;case U2:t="ENVMAP_BLENDING_MIX";break;case N2:t="ENVMAP_BLENDING_ADD";break}return t}function X5(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function $5(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=H5(e),c=G5(e),h=W5(e),u=q5(e),f=X5(e),d=U5(e),v=N5(r),p=i.createProgram();let m,g,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(ua).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(ua).join(`
`),g.length>0&&(g+=`
`)):(m=[Sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),g=[Sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?ae.tonemapping_pars_fragment:"",e.toneMapping!==Di?D5("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,L5("linearToOutputTexel",e.outputColorSpace),I5(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ua).join(`
`)),a=uc(a),a=Mh(a,e),a=wh(a,e),o=uc(o),o=Mh(o,e),o=wh(o,e),a=bh(a),o=bh(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Sa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=y+m+a,x=y+g+o,w=xh(i,i.VERTEX_SHADER,_),S=xh(i,i.FRAGMENT_SHADER,x);i.attachShader(p,w),i.attachShader(p,S),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function A(R){if(s.debug.checkShaderErrors){const E=i.getProgramInfoLog(p)||"",P=i.getShaderInfoLog(w)||"",C=i.getShaderInfoLog(S)||"",F=E.trim(),D=P.trim(),O=C.trim();let k=!0,X=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,w,S);else{const q=_h(i,w,"vertex"),it=_h(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+q+`
`+it)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(D===""||O==="")&&(X=!1);X&&(R.diagnostics={runnable:k,programLog:F,vertexShader:{log:D,prefix:m},fragmentShader:{log:O,prefix:g}})}i.deleteShader(w),i.deleteShader(S),T=new Uo(i,p),b=F5(i,p)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(p,A5)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=R5++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=S,this}let Y5=0;class j5{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Z5(t),e.set(t,n)),n}}class Z5{constructor(t){this.id=Y5++,this.code=t,this.usedTimes=0}}function J5(s,t,e,n,i,r,a){const o=new zu,l=new j5,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,R,E,P){const C=E.fog,F=P.geometry,D=b.isMeshStandardMaterial?E.environment:null,O=(b.isMeshStandardMaterial?e:t).get(b.envMap||D),k=O&&O.mapping===sl?O.image.height:null,X=v[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const q=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,it=q!==void 0?q.length:0;let et=0;F.morphAttributes.position!==void 0&&(et=1),F.morphAttributes.normal!==void 0&&(et=2),F.morphAttributes.color!==void 0&&(et=3);let lt,vt,ht,j;if(X){const ve=ci[X];lt=ve.vertexShader,vt=ve.fragmentShader}else lt=b.vertexShader,vt=b.fragmentShader,l.update(b),ht=l.getVertexShaderID(b),j=l.getFragmentShaderID(b);const rt=s.getRenderTarget(),pt=s.state.buffers.depth.getReversed(),xt=P.isInstancedMesh===!0,bt=P.isBatchedMesh===!0,Ut=!!b.map,te=!!b.matcap,V=!!O,ut=!!b.aoMap,ft=!!b.lightMap,ot=!!b.bumpMap,ct=!!b.normalMap,mt=!!b.displacementMap,yt=!!b.emissiveMap,_t=!!b.metalnessMap,Gt=!!b.roughnessMap,qt=b.anisotropy>0,z=b.clearcoat>0,L=b.dispersion>0,tt=b.iridescence>0,N=b.sheen>0,G=b.transmission>0,H=qt&&!!b.anisotropyMap,B=z&&!!b.clearcoatMap,W=z&&!!b.clearcoatNormalMap,J=z&&!!b.clearcoatRoughnessMap,K=tt&&!!b.iridescenceMap,nt=tt&&!!b.iridescenceThicknessMap,dt=N&&!!b.sheenColorMap,Ot=N&&!!b.sheenRoughnessMap,Nt=!!b.specularMap,Ct=!!b.specularColorMap,ee=!!b.specularIntensityMap,$=G&&!!b.transmissionMap,Et=G&&!!b.thicknessMap,Rt=!!b.gradientMap,zt=!!b.alphaMap,wt=b.alphaTest>0,gt=!!b.alphaHash,Bt=!!b.extensions;let ne=Di;b.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ne=s.toneMapping);const Ee={shaderID:X,shaderType:b.type,shaderName:b.name,vertexShader:lt,fragmentShader:vt,defines:b.defines,customVertexShaderID:ht,customFragmentShaderID:j,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:bt,batchingColor:bt&&P._colorsTexture!==null,instancing:xt,instancingColor:xt&&P.instanceColor!==null,instancingMorph:xt&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:rt===null?s.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Fr,alphaToCoverage:!!b.alphaToCoverage,map:Ut,matcap:te,envMap:V,envMapMode:V&&O.mapping,envMapCubeUVHeight:k,aoMap:ut,lightMap:ft,bumpMap:ot,normalMap:ct,displacementMap:f&&mt,emissiveMap:yt,normalMapObjectSpace:ct&&b.normalMapType===q2,normalMapTangentSpace:ct&&b.normalMapType===rl,metalnessMap:_t,roughnessMap:Gt,anisotropy:qt,anisotropyMap:H,clearcoat:z,clearcoatMap:B,clearcoatNormalMap:W,clearcoatRoughnessMap:J,dispersion:L,iridescence:tt,iridescenceMap:K,iridescenceThicknessMap:nt,sheen:N,sheenColorMap:dt,sheenRoughnessMap:Ot,specularMap:Nt,specularColorMap:Ct,specularIntensityMap:ee,transmission:G,transmissionMap:$,thicknessMap:Et,gradientMap:Rt,opaque:b.transparent===!1&&b.blending===Ns&&b.alphaToCoverage===!1,alphaMap:zt,alphaTest:wt,alphaHash:gt,combine:b.combine,mapUv:Ut&&p(b.map.channel),aoMapUv:ut&&p(b.aoMap.channel),lightMapUv:ft&&p(b.lightMap.channel),bumpMapUv:ot&&p(b.bumpMap.channel),normalMapUv:ct&&p(b.normalMap.channel),displacementMapUv:mt&&p(b.displacementMap.channel),emissiveMapUv:yt&&p(b.emissiveMap.channel),metalnessMapUv:_t&&p(b.metalnessMap.channel),roughnessMapUv:Gt&&p(b.roughnessMap.channel),anisotropyMapUv:H&&p(b.anisotropyMap.channel),clearcoatMapUv:B&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:W&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&p(b.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&p(b.sheenRoughnessMap.channel),specularMapUv:Nt&&p(b.specularMap.channel),specularColorMapUv:Ct&&p(b.specularColorMap.channel),specularIntensityMapUv:ee&&p(b.specularIntensityMap.channel),transmissionMapUv:$&&p(b.transmissionMap.channel),thicknessMapUv:Et&&p(b.thicknessMap.channel),alphaMapUv:zt&&p(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ct||qt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(Ut||zt),fog:!!C,useFog:b.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:P.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:et,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ut&&b.map.isVideoTexture===!0&&me.getTransfer(b.map.colorSpace)===we,decodeVideoTextureEmissive:yt&&b.emissiveMap.isVideoTexture===!0&&me.getTransfer(b.emissiveMap.colorSpace)===we,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ge,flipSided:b.side===mn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Bt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&b.extensions.multiDraw===!0||bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function g(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)M.push(R),M.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(y(M,b),_(M,b),M.push(s.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function _(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function x(b){const M=v[b.type];let R;if(M){const E=ci[M];R=Bd.clone(E.uniforms)}else R=b.uniforms;return R}function w(b,M){let R;for(let E=0,P=h.length;E<P;E++){const C=h[E];if(C.cacheKey===M){R=C,++R.usedTimes;break}}return R===void 0&&(R=new $5(s,M,b,r),h.push(R)),R}function S(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:x,acquireProgram:w,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:T}}function K5(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Q5(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Eh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Th(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,v,p,m){let g=s[t];return g===void 0?(g={id:u.id,object:u,geometry:f,material:d,groupOrder:v,renderOrder:u.renderOrder,z:p,group:m},s[t]=g):(g.id=u.id,g.object=u,g.geometry=f,g.material=d,g.groupOrder=v,g.renderOrder=u.renderOrder,g.z=p,g.group=m),t++,g}function o(u,f,d,v,p,m){const g=a(u,f,d,v,p,m);d.transmission>0?n.push(g):d.transparent===!0?i.push(g):e.push(g)}function l(u,f,d,v,p,m){const g=a(u,f,d,v,p,m);d.transmission>0?n.unshift(g):d.transparent===!0?i.unshift(g):e.unshift(g)}function c(u,f){e.length>1&&e.sort(u||Q5),n.length>1&&n.sort(f||Eh),i.length>1&&i.sort(f||Eh)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function tg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new Th,s.set(n,[a])):i>=r.length?(a=new Th,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function eg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Wt};break;case"SpotLight":e={position:new U,direction:new U,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function ng(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let ig=0;function sg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function rg(s){const t=new eg,e=ng(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const i=new U,r=new ie,a=new ie;function o(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,v=0,p=0,m=0,g=0,y=0,_=0,x=0,w=0,S=0,A=0;c.sort(sg);for(let b=0,M=c.length;b<M;b++){const R=c[b],E=R.color,P=R.intensity,C=R.distance,F=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=E.r*P,u+=E.g*P,f+=E.b*P;else if(R.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(R.sh.coefficients[D],P);A++}else if(R.isDirectionalLight){const D=t.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const O=R.shadow,k=e.get(R);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=R.shadow.matrix,y++}n.directional[d]=D,d++}else if(R.isSpotLight){const D=t.get(R);D.position.setFromMatrixPosition(R.matrixWorld),D.color.copy(E).multiplyScalar(P),D.distance=C,D.coneCos=Math.cos(R.angle),D.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),D.decay=R.decay,n.spot[p]=D;const O=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,O.updateMatrices(R),R.castShadow&&S++),n.spotLightMatrix[p]=O.matrix,R.castShadow){const k=e.get(R);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,n.spotShadow[p]=k,n.spotShadowMap[p]=F,x++}p++}else if(R.isRectAreaLight){const D=t.get(R);D.color.copy(E).multiplyScalar(P),D.halfWidth.set(R.width*.5,0,0),D.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=D,m++}else if(R.isPointLight){const D=t.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),D.distance=R.distance,D.decay=R.decay,R.castShadow){const O=R.shadow,k=e.get(R);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,k.shadowCameraNear=O.camera.near,k.shadowCameraFar=O.camera.far,n.pointShadow[v]=k,n.pointShadowMap[v]=F,n.pointShadowMatrix[v]=R.shadow.matrix,_++}n.point[v]=D,v++}else if(R.isHemisphereLight){const D=t.get(R);D.skyColor.copy(R.color).multiplyScalar(P),D.groundColor.copy(R.groundColor).multiplyScalar(P),n.hemi[g]=D,g++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const T=n.hash;(T.directionalLength!==d||T.pointLength!==v||T.spotLength!==p||T.rectAreaLength!==m||T.hemiLength!==g||T.numDirectionalShadows!==y||T.numPointShadows!==_||T.numSpotShadows!==x||T.numSpotMaps!==w||T.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=p,n.rectArea.length=m,n.point.length=v,n.hemi.length=g,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,T.directionalLength=d,T.pointLength=v,T.spotLength=p,T.rectAreaLength=m,T.hemiLength=g,T.numDirectionalShadows=y,T.numPointShadows=_,T.numSpotShadows=x,T.numSpotMaps=w,T.numLightProbes=A,n.version=ig++)}function l(c,h){let u=0,f=0,d=0,v=0,p=0;const m=h.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){const _=c[g];if(_.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(_.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),d++}else if(_.isRectAreaLight){const x=n.rectArea[v];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){const x=n.hemi[p];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Ah(s){const t=new rg(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function ag(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new Ah(s),t.set(i,[o])):r>=a.length?(o=new Ah(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lg=`uniform sampler2D shadow_pass;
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
}`;function cg(s,t,e){let n=new Gc;const i=new Mt,r=new Mt,a=new fe,o=new cc({depthPacking:ic}),l=new Dp,c={},h=e.maxTextureSize,u={[os]:mn,[mn]:os,[Ge]:Ge},f=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:og,fragmentShader:lg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const v=new ye;v.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const p=new be(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pc;let g=this.type;this.render=function(S,A,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const b=s.getRenderTarget(),M=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),E=s.state;E.setBlending(gi),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);const P=g!==Ci&&this.type===Ci,C=g===Ci&&this.type!==Ci;for(let F=0,D=S.length;F<D;F++){const O=S[F],k=O.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const X=k.getFrameExtents();if(i.multiply(X),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/X.x),i.x=r.x*X.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/X.y),i.y=r.y*X.y,k.mapSize.y=r.y)),k.map===null||P===!0||C===!0){const it=this.type!==Ci?{minFilter:bn,magFilter:bn}:{};k.map!==null&&k.map.dispose(),k.map=new an(i.x,i.y,it),k.map.texture.name=O.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();const q=k.getViewportCount();for(let it=0;it<q;it++){const et=k.getViewport(it);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),E.viewport(a),k.updateMatrices(O,it),n=k.getFrustum(),x(A,T,k.camera,O,this.type)}k.isPointLightShadow!==!0&&this.type===Ci&&y(k,T),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(b,M,R)};function y(S,A){const T=t.update(p);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new an(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(A,null,T,f,p,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(A,null,T,d,p,null)}function _(S,A,T,b){let M=null;const R=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)M=R;else if(M=T.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const E=M.uuid,P=A.uuid;let C=c[E];C===void 0&&(C={},c[E]=C);let F=C[P];F===void 0&&(F=M.clone(),C[P]=F,A.addEventListener("dispose",w)),M=F}if(M.visible=A.visible,M.wireframe=A.wireframe,b===Ci?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const E=s.properties.get(M);E.light=T}return M}function x(S,A,T,b,M){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Ci)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);const P=t.update(S),C=S.material;if(Array.isArray(C)){const F=P.groups;for(let D=0,O=F.length;D<O;D++){const k=F[D],X=C[k.materialIndex];if(X&&X.visible){const q=_(S,X,b,M);S.onBeforeShadow(s,S,A,T,P,q,k),s.renderBufferDirect(T,null,P,q,S,k),S.onAfterShadow(s,S,A,T,P,q,k)}}}else if(C.visible){const F=_(S,C,b,M);S.onBeforeShadow(s,S,A,T,P,F,null),s.renderBufferDirect(T,null,P,F,S,null),S.onAfterShadow(s,S,A,T,P,F,null)}}const E=S.children;for(let P=0,C=E.length;P<C;P++)x(E[P],A,T,b,M)}function w(S){S.target.removeEventListener("dispose",w);for(const T in c){const b=c[T],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const hg={[y1]:_1,[M1]:S1,[w1]:E1,[Ir]:b1,[_1]:y1,[S1]:M1,[E1]:w1,[b1]:Ir};function ug(s,t){function e(){let $=!1;const Et=new fe;let Rt=null;const zt=new fe(0,0,0,0);return{setMask:function(wt){Rt!==wt&&!$&&(s.colorMask(wt,wt,wt,wt),Rt=wt)},setLocked:function(wt){$=wt},setClear:function(wt,gt,Bt,ne,Ee){Ee===!0&&(wt*=ne,gt*=ne,Bt*=ne),Et.set(wt,gt,Bt,ne),zt.equals(Et)===!1&&(s.clearColor(wt,gt,Bt,ne),zt.copy(Et))},reset:function(){$=!1,Rt=null,zt.set(-1,0,0,0)}}}function n(){let $=!1,Et=!1,Rt=null,zt=null,wt=null;return{setReversed:function(gt){if(Et!==gt){const Bt=t.get("EXT_clip_control");gt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),Et=gt;const ne=wt;wt=null,this.setClear(ne)}},getReversed:function(){return Et},setTest:function(gt){gt?rt(s.DEPTH_TEST):pt(s.DEPTH_TEST)},setMask:function(gt){Rt!==gt&&!$&&(s.depthMask(gt),Rt=gt)},setFunc:function(gt){if(Et&&(gt=hg[gt]),zt!==gt){switch(gt){case y1:s.depthFunc(s.NEVER);break;case _1:s.depthFunc(s.ALWAYS);break;case M1:s.depthFunc(s.LESS);break;case Ir:s.depthFunc(s.LEQUAL);break;case w1:s.depthFunc(s.EQUAL);break;case b1:s.depthFunc(s.GEQUAL);break;case S1:s.depthFunc(s.GREATER);break;case E1:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}zt=gt}},setLocked:function(gt){$=gt},setClear:function(gt){wt!==gt&&(Et&&(gt=1-gt),s.clearDepth(gt),wt=gt)},reset:function(){$=!1,Rt=null,zt=null,wt=null,Et=!1}}}function i(){let $=!1,Et=null,Rt=null,zt=null,wt=null,gt=null,Bt=null,ne=null,Ee=null;return{setTest:function(ve){$||(ve?rt(s.STENCIL_TEST):pt(s.STENCIL_TEST))},setMask:function(ve){Et!==ve&&!$&&(s.stencilMask(ve),Et=ve)},setFunc:function(ve,wi,ai){(Rt!==ve||zt!==wi||wt!==ai)&&(s.stencilFunc(ve,wi,ai),Rt=ve,zt=wi,wt=ai)},setOp:function(ve,wi,ai){(gt!==ve||Bt!==wi||ne!==ai)&&(s.stencilOp(ve,wi,ai),gt=ve,Bt=wi,ne=ai)},setLocked:function(ve){$=ve},setClear:function(ve){Ee!==ve&&(s.clearStencil(ve),Ee=ve)},reset:function(){$=!1,Et=null,Rt=null,zt=null,wt=null,gt=null,Bt=null,ne=null,Ee=null}}}const r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],v=null,p=!1,m=null,g=null,y=null,_=null,x=null,w=null,S=null,A=new Wt(0,0,0),T=0,b=!1,M=null,R=null,E=null,P=null,C=null;const F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,O=0;const k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(k)[1]),D=O>=1):k.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),D=O>=2);let X=null,q={};const it=s.getParameter(s.SCISSOR_BOX),et=s.getParameter(s.VIEWPORT),lt=new fe().fromArray(it),vt=new fe().fromArray(et);function ht($,Et,Rt,zt){const wt=new Uint8Array(4),gt=s.createTexture();s.bindTexture($,gt),s.texParameteri($,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri($,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Bt=0;Bt<Rt;Bt++)$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?s.texImage3D(Et,0,s.RGBA,1,1,zt,0,s.RGBA,s.UNSIGNED_BYTE,wt):s.texImage2D(Et+Bt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,wt);return gt}const j={};j[s.TEXTURE_2D]=ht(s.TEXTURE_2D,s.TEXTURE_2D,1),j[s.TEXTURE_CUBE_MAP]=ht(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[s.TEXTURE_2D_ARRAY]=ht(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),j[s.TEXTURE_3D]=ht(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(s.DEPTH_TEST),a.setFunc(Ir),ot(!1),ct(M0),rt(s.CULL_FACE),ut(gi);function rt($){h[$]!==!0&&(s.enable($),h[$]=!0)}function pt($){h[$]!==!1&&(s.disable($),h[$]=!1)}function xt($,Et){return u[$]!==Et?(s.bindFramebuffer($,Et),u[$]=Et,$===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Et),$===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Et),!0):!1}function bt($,Et){let Rt=d,zt=!1;if($){Rt=f.get(Et),Rt===void 0&&(Rt=[],f.set(Et,Rt));const wt=$.textures;if(Rt.length!==wt.length||Rt[0]!==s.COLOR_ATTACHMENT0){for(let gt=0,Bt=wt.length;gt<Bt;gt++)Rt[gt]=s.COLOR_ATTACHMENT0+gt;Rt.length=wt.length,zt=!0}}else Rt[0]!==s.BACK&&(Rt[0]=s.BACK,zt=!0);zt&&s.drawBuffers(Rt)}function Ut($){return v!==$?(s.useProgram($),v=$,!0):!1}const te={[Ds]:s.FUNC_ADD,[v2]:s.FUNC_SUBTRACT,[x2]:s.FUNC_REVERSE_SUBTRACT};te[y2]=s.MIN,te[_2]=s.MAX;const V={[M2]:s.ZERO,[w2]:s.ONE,[b2]:s.SRC_COLOR,[v1]:s.SRC_ALPHA,[C2]:s.SRC_ALPHA_SATURATE,[A2]:s.DST_COLOR,[E2]:s.DST_ALPHA,[S2]:s.ONE_MINUS_SRC_COLOR,[x1]:s.ONE_MINUS_SRC_ALPHA,[R2]:s.ONE_MINUS_DST_COLOR,[T2]:s.ONE_MINUS_DST_ALPHA,[P2]:s.CONSTANT_COLOR,[L2]:s.ONE_MINUS_CONSTANT_COLOR,[D2]:s.CONSTANT_ALPHA,[I2]:s.ONE_MINUS_CONSTANT_ALPHA};function ut($,Et,Rt,zt,wt,gt,Bt,ne,Ee,ve){if($===gi){p===!0&&(pt(s.BLEND),p=!1);return}if(p===!1&&(rt(s.BLEND),p=!0),$!==g2){if($!==m||ve!==b){if((g!==Ds||x!==Ds)&&(s.blendEquation(s.FUNC_ADD),g=Ds,x=Ds),ve)switch($){case Ns:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oo:s.blendFunc(s.ONE,s.ONE);break;case w0:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case b0:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Ns:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case w0:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case b0:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}y=null,_=null,w=null,S=null,A.set(0,0,0),T=0,m=$,b=ve}return}wt=wt||Et,gt=gt||Rt,Bt=Bt||zt,(Et!==g||wt!==x)&&(s.blendEquationSeparate(te[Et],te[wt]),g=Et,x=wt),(Rt!==y||zt!==_||gt!==w||Bt!==S)&&(s.blendFuncSeparate(V[Rt],V[zt],V[gt],V[Bt]),y=Rt,_=zt,w=gt,S=Bt),(ne.equals(A)===!1||Ee!==T)&&(s.blendColor(ne.r,ne.g,ne.b,Ee),A.copy(ne),T=Ee),m=$,b=!1}function ft($,Et){$.side===Ge?pt(s.CULL_FACE):rt(s.CULL_FACE);let Rt=$.side===mn;Et&&(Rt=!Rt),ot(Rt),$.blending===Ns&&$.transparent===!1?ut(gi):ut($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),a.setFunc($.depthFunc),a.setTest($.depthTest),a.setMask($.depthWrite),r.setMask($.colorWrite);const zt=$.stencilWrite;o.setTest(zt),zt&&(o.setMask($.stencilWriteMask),o.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),o.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),yt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):pt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ot($){M!==$&&($?s.frontFace(s.CW):s.frontFace(s.CCW),M=$)}function ct($){$!==d2?(rt(s.CULL_FACE),$!==R&&($===M0?s.cullFace(s.BACK):$===p2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):pt(s.CULL_FACE),R=$}function mt($){$!==E&&(D&&s.lineWidth($),E=$)}function yt($,Et,Rt){$?(rt(s.POLYGON_OFFSET_FILL),(P!==Et||C!==Rt)&&(s.polygonOffset(Et,Rt),P=Et,C=Rt)):pt(s.POLYGON_OFFSET_FILL)}function _t($){$?rt(s.SCISSOR_TEST):pt(s.SCISSOR_TEST)}function Gt($){$===void 0&&($=s.TEXTURE0+F-1),X!==$&&(s.activeTexture($),X=$)}function qt($,Et,Rt){Rt===void 0&&(X===null?Rt=s.TEXTURE0+F-1:Rt=X);let zt=q[Rt];zt===void 0&&(zt={type:void 0,texture:void 0},q[Rt]=zt),(zt.type!==$||zt.texture!==Et)&&(X!==Rt&&(s.activeTexture(Rt),X=Rt),s.bindTexture($,Et||j[$]),zt.type=$,zt.texture=Et)}function z(){const $=q[X];$!==void 0&&$.type!==void 0&&(s.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function L(){try{s.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function tt(){try{s.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function N(){try{s.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function G(){try{s.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function H(){try{s.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function B(){try{s.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function W(){try{s.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function J(){try{s.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function K(){try{s.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function nt(){try{s.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function dt($){lt.equals($)===!1&&(s.scissor($.x,$.y,$.z,$.w),lt.copy($))}function Ot($){vt.equals($)===!1&&(s.viewport($.x,$.y,$.z,$.w),vt.copy($))}function Nt($,Et){let Rt=c.get(Et);Rt===void 0&&(Rt=new WeakMap,c.set(Et,Rt));let zt=Rt.get($);zt===void 0&&(zt=s.getUniformBlockIndex(Et,$.name),Rt.set($,zt))}function Ct($,Et){const zt=c.get(Et).get($);l.get(Et)!==zt&&(s.uniformBlockBinding(Et,zt,$.__bindingPointIndex),l.set(Et,zt))}function ee(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},X=null,q={},u={},f=new WeakMap,d=[],v=null,p=!1,m=null,g=null,y=null,_=null,x=null,w=null,S=null,A=new Wt(0,0,0),T=0,b=!1,M=null,R=null,E=null,P=null,C=null,lt.set(0,0,s.canvas.width,s.canvas.height),vt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:pt,bindFramebuffer:xt,drawBuffers:bt,useProgram:Ut,setBlending:ut,setMaterial:ft,setFlipSided:ot,setCullFace:ct,setLineWidth:mt,setPolygonOffset:yt,setScissorTest:_t,activeTexture:Gt,bindTexture:qt,unbindTexture:z,compressedTexImage2D:L,compressedTexImage3D:tt,texImage2D:K,texImage3D:nt,updateUBOMapping:Nt,uniformBlockBinding:Ct,texStorage2D:W,texStorage3D:J,texSubImage2D:N,texSubImage3D:G,compressedTexSubImage2D:H,compressedTexSubImage3D:B,scissor:dt,viewport:Ot,reset:ee}}function fg(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(z,L){return d?new OffscreenCanvas(z,L):Ea("canvas")}function p(z,L,tt){let N=1;const G=qt(z);if((G.width>tt||G.height>tt)&&(N=tt/Math.max(G.width,G.height)),N<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const H=Math.floor(N*G.width),B=Math.floor(N*G.height);u===void 0&&(u=v(H,B));const W=L?v(H,B):u;return W.width=H,W.height=B,W.getContext("2d").drawImage(z,0,0,H,B),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+H+"x"+B+")."),W}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),z;return z}function m(z){return z.generateMipmaps}function g(z){s.generateMipmap(z)}function y(z){return z.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?s.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(z,L,tt,N,G=!1){if(z!==null){if(s[z]!==void 0)return s[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let H=L;if(L===s.RED&&(tt===s.FLOAT&&(H=s.R32F),tt===s.HALF_FLOAT&&(H=s.R16F),tt===s.UNSIGNED_BYTE&&(H=s.R8)),L===s.RED_INTEGER&&(tt===s.UNSIGNED_BYTE&&(H=s.R8UI),tt===s.UNSIGNED_SHORT&&(H=s.R16UI),tt===s.UNSIGNED_INT&&(H=s.R32UI),tt===s.BYTE&&(H=s.R8I),tt===s.SHORT&&(H=s.R16I),tt===s.INT&&(H=s.R32I)),L===s.RG&&(tt===s.FLOAT&&(H=s.RG32F),tt===s.HALF_FLOAT&&(H=s.RG16F),tt===s.UNSIGNED_BYTE&&(H=s.RG8)),L===s.RG_INTEGER&&(tt===s.UNSIGNED_BYTE&&(H=s.RG8UI),tt===s.UNSIGNED_SHORT&&(H=s.RG16UI),tt===s.UNSIGNED_INT&&(H=s.RG32UI),tt===s.BYTE&&(H=s.RG8I),tt===s.SHORT&&(H=s.RG16I),tt===s.INT&&(H=s.RG32I)),L===s.RGB_INTEGER&&(tt===s.UNSIGNED_BYTE&&(H=s.RGB8UI),tt===s.UNSIGNED_SHORT&&(H=s.RGB16UI),tt===s.UNSIGNED_INT&&(H=s.RGB32UI),tt===s.BYTE&&(H=s.RGB8I),tt===s.SHORT&&(H=s.RGB16I),tt===s.INT&&(H=s.RGB32I)),L===s.RGBA_INTEGER&&(tt===s.UNSIGNED_BYTE&&(H=s.RGBA8UI),tt===s.UNSIGNED_SHORT&&(H=s.RGBA16UI),tt===s.UNSIGNED_INT&&(H=s.RGBA32UI),tt===s.BYTE&&(H=s.RGBA8I),tt===s.SHORT&&(H=s.RGBA16I),tt===s.INT&&(H=s.RGBA32I)),L===s.RGB&&(tt===s.UNSIGNED_INT_5_9_9_9_REV&&(H=s.RGB9_E5),tt===s.UNSIGNED_INT_10F_11F_11F_REV&&(H=s.R11F_G11F_B10F)),L===s.RGBA){const B=G?Bo:me.getTransfer(N);tt===s.FLOAT&&(H=s.RGBA32F),tt===s.HALF_FLOAT&&(H=s.RGBA16F),tt===s.UNSIGNED_BYTE&&(H=B===we?s.SRGB8_ALPHA8:s.RGBA8),tt===s.UNSIGNED_SHORT_4_4_4_4&&(H=s.RGBA4),tt===s.UNSIGNED_SHORT_5_5_5_1&&(H=s.RGB5_A1)}return(H===s.R16F||H===s.R32F||H===s.RG16F||H===s.RG32F||H===s.RGBA16F||H===s.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function x(z,L){let tt;return z?L===null||L===cs||L===Ma?tt=s.DEPTH24_STENCIL8:L===ui?tt=s.DEPTH32F_STENCIL8:L===_a&&(tt=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===cs||L===Ma?tt=s.DEPTH_COMPONENT24:L===ui?tt=s.DEPTH_COMPONENT32F:L===_a&&(tt=s.DEPTH_COMPONENT16),tt}function w(z,L){return m(z)===!0||z.isFramebufferTexture&&z.minFilter!==bn&&z.minFilter!==ge?Math.log2(Math.max(L.width,L.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?L.mipmaps.length:1}function S(z){const L=z.target;L.removeEventListener("dispose",S),T(L),L.isVideoTexture&&h.delete(L)}function A(z){const L=z.target;L.removeEventListener("dispose",A),M(L)}function T(z){const L=n.get(z);if(L.__webglInit===void 0)return;const tt=z.source,N=f.get(tt);if(N){const G=N[L.__cacheKey];G.usedTimes--,G.usedTimes===0&&b(z),Object.keys(N).length===0&&f.delete(tt)}n.remove(z)}function b(z){const L=n.get(z);s.deleteTexture(L.__webglTexture);const tt=z.source,N=f.get(tt);delete N[L.__cacheKey],a.memory.textures--}function M(z){const L=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(L.__webglFramebuffer[N]))for(let G=0;G<L.__webglFramebuffer[N].length;G++)s.deleteFramebuffer(L.__webglFramebuffer[N][G]);else s.deleteFramebuffer(L.__webglFramebuffer[N]);L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer[N])}else{if(Array.isArray(L.__webglFramebuffer))for(let N=0;N<L.__webglFramebuffer.length;N++)s.deleteFramebuffer(L.__webglFramebuffer[N]);else s.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&s.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let N=0;N<L.__webglColorRenderbuffer.length;N++)L.__webglColorRenderbuffer[N]&&s.deleteRenderbuffer(L.__webglColorRenderbuffer[N]);L.__webglDepthRenderbuffer&&s.deleteRenderbuffer(L.__webglDepthRenderbuffer)}const tt=z.textures;for(let N=0,G=tt.length;N<G;N++){const H=n.get(tt[N]);H.__webglTexture&&(s.deleteTexture(H.__webglTexture),a.memory.textures--),n.remove(tt[N])}n.remove(z)}let R=0;function E(){R=0}function P(){const z=R;return z>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+i.maxTextures),R+=1,z}function C(z){const L=[];return L.push(z.wrapS),L.push(z.wrapT),L.push(z.wrapR||0),L.push(z.magFilter),L.push(z.minFilter),L.push(z.anisotropy),L.push(z.internalFormat),L.push(z.format),L.push(z.type),L.push(z.generateMipmaps),L.push(z.premultiplyAlpha),L.push(z.flipY),L.push(z.unpackAlignment),L.push(z.colorSpace),L.join()}function F(z,L){const tt=n.get(z);if(z.isVideoTexture&&_t(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&tt.__version!==z.version){const N=z.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(tt,z,L);return}}else z.isExternalTexture&&(tt.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,tt.__webglTexture,s.TEXTURE0+L)}function D(z,L){const tt=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&tt.__version!==z.version){j(tt,z,L);return}e.bindTexture(s.TEXTURE_2D_ARRAY,tt.__webglTexture,s.TEXTURE0+L)}function O(z,L){const tt=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&tt.__version!==z.version){j(tt,z,L);return}e.bindTexture(s.TEXTURE_3D,tt.__webglTexture,s.TEXTURE0+L)}function k(z,L){const tt=n.get(z);if(z.version>0&&tt.__version!==z.version){rt(tt,z,L);return}e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture,s.TEXTURE0+L)}const X={[ls]:s.REPEAT,[es]:s.CLAMP_TO_EDGE,[R1]:s.MIRRORED_REPEAT},q={[bn]:s.NEAREST,[G2]:s.NEAREST_MIPMAP_NEAREST,[Ha]:s.NEAREST_MIPMAP_LINEAR,[ge]:s.LINEAR,[El]:s.LINEAR_MIPMAP_NEAREST,[on]:s.LINEAR_MIPMAP_LINEAR},it={[X2]:s.NEVER,[K2]:s.ALWAYS,[$2]:s.LESS,[Nu]:s.LEQUAL,[Y2]:s.EQUAL,[J2]:s.GEQUAL,[j2]:s.GREATER,[Z2]:s.NOTEQUAL};function et(z,L){if(L.type===ui&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===ge||L.magFilter===El||L.magFilter===Ha||L.magFilter===on||L.minFilter===ge||L.minFilter===El||L.minFilter===Ha||L.minFilter===on)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(z,s.TEXTURE_WRAP_S,X[L.wrapS]),s.texParameteri(z,s.TEXTURE_WRAP_T,X[L.wrapT]),(z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY)&&s.texParameteri(z,s.TEXTURE_WRAP_R,X[L.wrapR]),s.texParameteri(z,s.TEXTURE_MAG_FILTER,q[L.magFilter]),s.texParameteri(z,s.TEXTURE_MIN_FILTER,q[L.minFilter]),L.compareFunction&&(s.texParameteri(z,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(z,s.TEXTURE_COMPARE_FUNC,it[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===bn||L.minFilter!==Ha&&L.minFilter!==on||L.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){const tt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(z,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,i.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function lt(z,L){let tt=!1;z.__webglInit===void 0&&(z.__webglInit=!0,L.addEventListener("dispose",S));const N=L.source;let G=f.get(N);G===void 0&&(G={},f.set(N,G));const H=C(L);if(H!==z.__cacheKey){G[H]===void 0&&(G[H]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,tt=!0),G[H].usedTimes++;const B=G[z.__cacheKey];B!==void 0&&(G[z.__cacheKey].usedTimes--,B.usedTimes===0&&b(L)),z.__cacheKey=H,z.__webglTexture=G[H].texture}return tt}function vt(z,L,tt){return Math.floor(Math.floor(z/tt)/L)}function ht(z,L,tt,N){const H=z.updateRanges;if(H.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,L.width,L.height,tt,N,L.data);else{H.sort((nt,dt)=>nt.start-dt.start);let B=0;for(let nt=1;nt<H.length;nt++){const dt=H[B],Ot=H[nt],Nt=dt.start+dt.count,Ct=vt(Ot.start,L.width,4),ee=vt(dt.start,L.width,4);Ot.start<=Nt+1&&Ct===ee&&vt(Ot.start+Ot.count-1,L.width,4)===Ct?dt.count=Math.max(dt.count,Ot.start+Ot.count-dt.start):(++B,H[B]=Ot)}H.length=B+1;const W=s.getParameter(s.UNPACK_ROW_LENGTH),J=s.getParameter(s.UNPACK_SKIP_PIXELS),K=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,L.width);for(let nt=0,dt=H.length;nt<dt;nt++){const Ot=H[nt],Nt=Math.floor(Ot.start/4),Ct=Math.ceil(Ot.count/4),ee=Nt%L.width,$=Math.floor(Nt/L.width),Et=Ct,Rt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ee),s.pixelStorei(s.UNPACK_SKIP_ROWS,$),e.texSubImage2D(s.TEXTURE_2D,0,ee,$,Et,Rt,tt,N,L.data)}z.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,W),s.pixelStorei(s.UNPACK_SKIP_PIXELS,J),s.pixelStorei(s.UNPACK_SKIP_ROWS,K)}}function j(z,L,tt){let N=s.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(N=s.TEXTURE_2D_ARRAY),L.isData3DTexture&&(N=s.TEXTURE_3D);const G=lt(z,L),H=L.source;e.bindTexture(N,z.__webglTexture,s.TEXTURE0+tt);const B=n.get(H);if(H.version!==B.__version||G===!0){e.activeTexture(s.TEXTURE0+tt);const W=me.getPrimaries(me.workingColorSpace),J=L.colorSpace===$n?null:me.getPrimaries(L.colorSpace),K=L.colorSpace===$n||W===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,L.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,L.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let nt=p(L.image,!1,i.maxTextureSize);nt=Gt(L,nt);const dt=r.convert(L.format,L.colorSpace),Ot=r.convert(L.type);let Nt=_(L.internalFormat,dt,Ot,L.colorSpace,L.isVideoTexture);et(N,L);let Ct;const ee=L.mipmaps,$=L.isVideoTexture!==!0,Et=B.__version===void 0||G===!0,Rt=H.dataReady,zt=w(L,nt);if(L.isDepthTexture)Nt=x(L.format===ba,L.type),Et&&($?e.texStorage2D(s.TEXTURE_2D,1,Nt,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,Nt,nt.width,nt.height,0,dt,Ot,null));else if(L.isDataTexture)if(ee.length>0){$&&Et&&e.texStorage2D(s.TEXTURE_2D,zt,Nt,ee[0].width,ee[0].height);for(let wt=0,gt=ee.length;wt<gt;wt++)Ct=ee[wt],$?Rt&&e.texSubImage2D(s.TEXTURE_2D,wt,0,0,Ct.width,Ct.height,dt,Ot,Ct.data):e.texImage2D(s.TEXTURE_2D,wt,Nt,Ct.width,Ct.height,0,dt,Ot,Ct.data);L.generateMipmaps=!1}else $?(Et&&e.texStorage2D(s.TEXTURE_2D,zt,Nt,nt.width,nt.height),Rt&&ht(L,nt,dt,Ot)):e.texImage2D(s.TEXTURE_2D,0,Nt,nt.width,nt.height,0,dt,Ot,nt.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){$&&Et&&e.texStorage3D(s.TEXTURE_2D_ARRAY,zt,Nt,ee[0].width,ee[0].height,nt.depth);for(let wt=0,gt=ee.length;wt<gt;wt++)if(Ct=ee[wt],L.format!==dn)if(dt!==null)if($){if(Rt)if(L.layerUpdates.size>0){const Bt=sh(Ct.width,Ct.height,L.format,L.type);for(const ne of L.layerUpdates){const Ee=Ct.data.subarray(ne*Bt/Ct.data.BYTES_PER_ELEMENT,(ne+1)*Bt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,wt,0,0,ne,Ct.width,Ct.height,1,dt,Ee)}L.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,wt,0,0,0,Ct.width,Ct.height,nt.depth,dt,Ct.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,wt,Nt,Ct.width,Ct.height,nt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?Rt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,wt,0,0,0,Ct.width,Ct.height,nt.depth,dt,Ot,Ct.data):e.texImage3D(s.TEXTURE_2D_ARRAY,wt,Nt,Ct.width,Ct.height,nt.depth,0,dt,Ot,Ct.data)}else{$&&Et&&e.texStorage2D(s.TEXTURE_2D,zt,Nt,ee[0].width,ee[0].height);for(let wt=0,gt=ee.length;wt<gt;wt++)Ct=ee[wt],L.format!==dn?dt!==null?$?Rt&&e.compressedTexSubImage2D(s.TEXTURE_2D,wt,0,0,Ct.width,Ct.height,dt,Ct.data):e.compressedTexImage2D(s.TEXTURE_2D,wt,Nt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?Rt&&e.texSubImage2D(s.TEXTURE_2D,wt,0,0,Ct.width,Ct.height,dt,Ot,Ct.data):e.texImage2D(s.TEXTURE_2D,wt,Nt,Ct.width,Ct.height,0,dt,Ot,Ct.data)}else if(L.isDataArrayTexture)if($){if(Et&&e.texStorage3D(s.TEXTURE_2D_ARRAY,zt,Nt,nt.width,nt.height,nt.depth),Rt)if(L.layerUpdates.size>0){const wt=sh(nt.width,nt.height,L.format,L.type);for(const gt of L.layerUpdates){const Bt=nt.data.subarray(gt*wt/nt.data.BYTES_PER_ELEMENT,(gt+1)*wt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,gt,nt.width,nt.height,1,dt,Ot,Bt)}L.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,dt,Ot,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Nt,nt.width,nt.height,nt.depth,0,dt,Ot,nt.data);else if(L.isData3DTexture)$?(Et&&e.texStorage3D(s.TEXTURE_3D,zt,Nt,nt.width,nt.height,nt.depth),Rt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,dt,Ot,nt.data)):e.texImage3D(s.TEXTURE_3D,0,Nt,nt.width,nt.height,nt.depth,0,dt,Ot,nt.data);else if(L.isFramebufferTexture){if(Et)if($)e.texStorage2D(s.TEXTURE_2D,zt,Nt,nt.width,nt.height);else{let wt=nt.width,gt=nt.height;for(let Bt=0;Bt<zt;Bt++)e.texImage2D(s.TEXTURE_2D,Bt,Nt,wt,gt,0,dt,Ot,null),wt>>=1,gt>>=1}}else if(ee.length>0){if($&&Et){const wt=qt(ee[0]);e.texStorage2D(s.TEXTURE_2D,zt,Nt,wt.width,wt.height)}for(let wt=0,gt=ee.length;wt<gt;wt++)Ct=ee[wt],$?Rt&&e.texSubImage2D(s.TEXTURE_2D,wt,0,0,dt,Ot,Ct):e.texImage2D(s.TEXTURE_2D,wt,Nt,dt,Ot,Ct);L.generateMipmaps=!1}else if($){if(Et){const wt=qt(nt);e.texStorage2D(s.TEXTURE_2D,zt,Nt,wt.width,wt.height)}Rt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt,Ot,nt)}else e.texImage2D(s.TEXTURE_2D,0,Nt,dt,Ot,nt);m(L)&&g(N),B.__version=H.version,L.onUpdate&&L.onUpdate(L)}z.__version=L.version}function rt(z,L,tt){if(L.image.length!==6)return;const N=lt(z,L),G=L.source;e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+tt);const H=n.get(G);if(G.version!==H.__version||N===!0){e.activeTexture(s.TEXTURE0+tt);const B=me.getPrimaries(me.workingColorSpace),W=L.colorSpace===$n?null:me.getPrimaries(L.colorSpace),J=L.colorSpace===$n||B===W?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,L.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,L.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const K=L.isCompressedTexture||L.image[0].isCompressedTexture,nt=L.image[0]&&L.image[0].isDataTexture,dt=[];for(let gt=0;gt<6;gt++)!K&&!nt?dt[gt]=p(L.image[gt],!0,i.maxCubemapSize):dt[gt]=nt?L.image[gt].image:L.image[gt],dt[gt]=Gt(L,dt[gt]);const Ot=dt[0],Nt=r.convert(L.format,L.colorSpace),Ct=r.convert(L.type),ee=_(L.internalFormat,Nt,Ct,L.colorSpace),$=L.isVideoTexture!==!0,Et=H.__version===void 0||N===!0,Rt=G.dataReady;let zt=w(L,Ot);et(s.TEXTURE_CUBE_MAP,L);let wt;if(K){$&&Et&&e.texStorage2D(s.TEXTURE_CUBE_MAP,zt,ee,Ot.width,Ot.height);for(let gt=0;gt<6;gt++){wt=dt[gt].mipmaps;for(let Bt=0;Bt<wt.length;Bt++){const ne=wt[Bt];L.format!==dn?Nt!==null?$?Rt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Bt,0,0,ne.width,ne.height,Nt,ne.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Bt,ee,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Bt,0,0,ne.width,ne.height,Nt,Ct,ne.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Bt,ee,ne.width,ne.height,0,Nt,Ct,ne.data)}}}else{if(wt=L.mipmaps,$&&Et){wt.length>0&&zt++;const gt=qt(dt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,zt,ee,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(nt){$?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,dt[gt].width,dt[gt].height,Nt,Ct,dt[gt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ee,dt[gt].width,dt[gt].height,0,Nt,Ct,dt[gt].data);for(let Bt=0;Bt<wt.length;Bt++){const Ee=wt[Bt].image[gt].image;$?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Bt+1,0,0,Ee.width,Ee.height,Nt,Ct,Ee.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Bt+1,ee,Ee.width,Ee.height,0,Nt,Ct,Ee.data)}}else{$?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Nt,Ct,dt[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ee,Nt,Ct,dt[gt]);for(let Bt=0;Bt<wt.length;Bt++){const ne=wt[Bt];$?Rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Bt+1,0,0,Nt,Ct,ne.image[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Bt+1,ee,Nt,Ct,ne.image[gt])}}}m(L)&&g(s.TEXTURE_CUBE_MAP),H.__version=G.version,L.onUpdate&&L.onUpdate(L)}z.__version=L.version}function pt(z,L,tt,N,G,H){const B=r.convert(tt.format,tt.colorSpace),W=r.convert(tt.type),J=_(tt.internalFormat,B,W,tt.colorSpace),K=n.get(L),nt=n.get(tt);if(nt.__renderTarget=L,!K.__hasExternalTextures){const dt=Math.max(1,L.width>>H),Ot=Math.max(1,L.height>>H);G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?e.texImage3D(G,H,J,dt,Ot,L.depth,0,B,W,null):e.texImage2D(G,H,J,dt,Ot,0,B,W,null)}e.bindFramebuffer(s.FRAMEBUFFER,z),yt(L)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,N,G,nt.__webglTexture,0,mt(L)):(G===s.TEXTURE_2D||G>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,N,G,nt.__webglTexture,H),e.bindFramebuffer(s.FRAMEBUFFER,null)}function xt(z,L,tt){if(s.bindRenderbuffer(s.RENDERBUFFER,z),L.depthBuffer){const N=L.depthTexture,G=N&&N.isDepthTexture?N.type:null,H=x(L.stencilBuffer,G),B=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,W=mt(L);yt(L)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,W,H,L.width,L.height):tt?s.renderbufferStorageMultisample(s.RENDERBUFFER,W,H,L.width,L.height):s.renderbufferStorage(s.RENDERBUFFER,H,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,B,s.RENDERBUFFER,z)}else{const N=L.textures;for(let G=0;G<N.length;G++){const H=N[G],B=r.convert(H.format,H.colorSpace),W=r.convert(H.type),J=_(H.internalFormat,B,W,H.colorSpace),K=mt(L);tt&&yt(L)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,K,J,L.width,L.height):yt(L)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,K,J,L.width,L.height):s.renderbufferStorage(s.RENDERBUFFER,J,L.width,L.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function bt(z,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,z),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const N=n.get(L.depthTexture);N.__renderTarget=L,(!N.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),F(L.depthTexture,0);const G=N.__webglTexture,H=mt(L);if(L.depthTexture.format===wa)yt(L)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,G,0,H):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,G,0);else if(L.depthTexture.format===ba)yt(L)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,G,0,H):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,G,0);else throw new Error("Unknown depthTexture format")}function Ut(z){const L=n.get(z),tt=z.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==z.depthTexture){const N=z.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),N){const G=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,N.removeEventListener("dispose",G)};N.addEventListener("dispose",G),L.__depthDisposeCallback=G}L.__boundDepthTexture=N}if(z.depthTexture&&!L.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");const N=z.texture.mipmaps;N&&N.length>0?bt(L.__webglFramebuffer[0],z):bt(L.__webglFramebuffer,z)}else if(tt){L.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(e.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer[N]),L.__webglDepthbuffer[N]===void 0)L.__webglDepthbuffer[N]=s.createRenderbuffer(),xt(L.__webglDepthbuffer[N],z,!1);else{const G=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,H=L.__webglDepthbuffer[N];s.bindRenderbuffer(s.RENDERBUFFER,H),s.framebufferRenderbuffer(s.FRAMEBUFFER,G,s.RENDERBUFFER,H)}}else{const N=z.texture.mipmaps;if(N&&N.length>0?e.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=s.createRenderbuffer(),xt(L.__webglDepthbuffer,z,!1);else{const G=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,H=L.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,H),s.framebufferRenderbuffer(s.FRAMEBUFFER,G,s.RENDERBUFFER,H)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function te(z,L,tt){const N=n.get(z);L!==void 0&&pt(N.__webglFramebuffer,z,z.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),tt!==void 0&&Ut(z)}function V(z){const L=z.texture,tt=n.get(z),N=n.get(L);z.addEventListener("dispose",A);const G=z.textures,H=z.isWebGLCubeRenderTarget===!0,B=G.length>1;if(B||(N.__webglTexture===void 0&&(N.__webglTexture=s.createTexture()),N.__version=L.version,a.memory.textures++),H){tt.__webglFramebuffer=[];for(let W=0;W<6;W++)if(L.mipmaps&&L.mipmaps.length>0){tt.__webglFramebuffer[W]=[];for(let J=0;J<L.mipmaps.length;J++)tt.__webglFramebuffer[W][J]=s.createFramebuffer()}else tt.__webglFramebuffer[W]=s.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){tt.__webglFramebuffer=[];for(let W=0;W<L.mipmaps.length;W++)tt.__webglFramebuffer[W]=s.createFramebuffer()}else tt.__webglFramebuffer=s.createFramebuffer();if(B)for(let W=0,J=G.length;W<J;W++){const K=n.get(G[W]);K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture(),a.memory.textures++)}if(z.samples>0&&yt(z)===!1){tt.__webglMultisampledFramebuffer=s.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let W=0;W<G.length;W++){const J=G[W];tt.__webglColorRenderbuffer[W]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,tt.__webglColorRenderbuffer[W]);const K=r.convert(J.format,J.colorSpace),nt=r.convert(J.type),dt=_(J.internalFormat,K,nt,J.colorSpace,z.isXRRenderTarget===!0),Ot=mt(z);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ot,dt,z.width,z.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+W,s.RENDERBUFFER,tt.__webglColorRenderbuffer[W])}s.bindRenderbuffer(s.RENDERBUFFER,null),z.depthBuffer&&(tt.__webglDepthRenderbuffer=s.createRenderbuffer(),xt(tt.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(H){e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture),et(s.TEXTURE_CUBE_MAP,L);for(let W=0;W<6;W++)if(L.mipmaps&&L.mipmaps.length>0)for(let J=0;J<L.mipmaps.length;J++)pt(tt.__webglFramebuffer[W][J],z,L,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+W,J);else pt(tt.__webglFramebuffer[W],z,L,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);m(L)&&g(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(B){for(let W=0,J=G.length;W<J;W++){const K=G[W],nt=n.get(K);let dt=s.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(dt=z.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(dt,nt.__webglTexture),et(dt,K),pt(tt.__webglFramebuffer,z,K,s.COLOR_ATTACHMENT0+W,dt,0),m(K)&&g(dt)}e.unbindTexture()}else{let W=s.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(W=z.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(W,N.__webglTexture),et(W,L),L.mipmaps&&L.mipmaps.length>0)for(let J=0;J<L.mipmaps.length;J++)pt(tt.__webglFramebuffer[J],z,L,s.COLOR_ATTACHMENT0,W,J);else pt(tt.__webglFramebuffer,z,L,s.COLOR_ATTACHMENT0,W,0);m(L)&&g(W),e.unbindTexture()}z.depthBuffer&&Ut(z)}function ut(z){const L=z.textures;for(let tt=0,N=L.length;tt<N;tt++){const G=L[tt];if(m(G)){const H=y(z),B=n.get(G).__webglTexture;e.bindTexture(H,B),g(H),e.unbindTexture()}}}const ft=[],ot=[];function ct(z){if(z.samples>0){if(yt(z)===!1){const L=z.textures,tt=z.width,N=z.height;let G=s.COLOR_BUFFER_BIT;const H=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,B=n.get(z),W=L.length>1;if(W)for(let K=0;K<L.length;K++)e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,B.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,B.__webglMultisampledFramebuffer);const J=z.texture.mipmaps;J&&J.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,B.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,B.__webglFramebuffer);for(let K=0;K<L.length;K++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(G|=s.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(G|=s.STENCIL_BUFFER_BIT)),W){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,B.__webglColorRenderbuffer[K]);const nt=n.get(L[K]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,nt,0)}s.blitFramebuffer(0,0,tt,N,0,0,tt,N,G,s.NEAREST),l===!0&&(ft.length=0,ot.length=0,ft.push(s.COLOR_ATTACHMENT0+K),z.depthBuffer&&z.resolveDepthBuffer===!1&&(ft.push(H),ot.push(H),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ot)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),W)for(let K=0;K<L.length;K++){e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,B.__webglColorRenderbuffer[K]);const nt=n.get(L[K]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,B.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.TEXTURE_2D,nt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,B.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){const L=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[L])}}}function mt(z){return Math.min(i.maxSamples,z.samples)}function yt(z){const L=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function _t(z){const L=a.render.frame;h.get(z)!==L&&(h.set(z,L),z.update())}function Gt(z,L){const tt=z.colorSpace,N=z.format,G=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||tt!==Fr&&tt!==$n&&(me.getTransfer(tt)===we?(N!==dn||G!==Sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),L}function qt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=E,this.setTexture2D=F,this.setTexture2DArray=D,this.setTexture3D=O,this.setTextureCube=k,this.rebindTextures=te,this.setupRenderTarget=V,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=yt}function dg(s,t){function e(n,i=$n){let r;const a=me.getTransfer(i);if(n===Sn)return s.UNSIGNED_BYTE;if(n===Dc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ic)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Pu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Lu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ru)return s.BYTE;if(n===Cu)return s.SHORT;if(n===_a)return s.UNSIGNED_SHORT;if(n===Lc)return s.INT;if(n===cs)return s.UNSIGNED_INT;if(n===ui)return s.FLOAT;if(n===Ui)return s.HALF_FLOAT;if(n===Du)return s.ALPHA;if(n===Iu)return s.RGB;if(n===dn)return s.RGBA;if(n===wa)return s.DEPTH_COMPONENT;if(n===ba)return s.DEPTH_STENCIL;if(n===Gs)return s.RED;if(n===Uc)return s.RED_INTEGER;if(n===Uu)return s.RG;if(n===Nc)return s.RG_INTEGER;if(n===Fc)return s.RGBA_INTEGER;if(n===Po||n===Lo||n===Do||n===Io)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===C1||n===P1||n===L1||n===D1)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===C1)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===P1)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===L1)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===D1)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===I1||n===U1||n===N1)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===I1||n===U1)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===N1)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===F1||n===z1||n===k1||n===O1||n===B1||n===V1||n===H1||n===G1||n===W1||n===q1||n===X1||n===$1||n===Y1||n===j1)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===F1)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===z1)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===k1)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===O1)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===B1)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===V1)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===H1)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===G1)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===W1)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===q1)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===X1)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$1)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Y1)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===j1)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Z1||n===J1||n===K1)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Z1)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===J1)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===K1)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Q1||n===tc||n===ec||n===nc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Q1)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ec)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ma?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mg=`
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

}`;class gg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new qu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new tn({vertexShader:pg,fragmentShader:mg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new Ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vg extends Gr{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,v=null;const p=typeof XRWebGLBinding<"u",m=new gg,g={},y=e.getContextAttributes();let _=null,x=null;const w=[],S=[],A=new Mt;let T=null;const b=new Mn;b.viewport=new fe;const M=new Mn;M.viewport=new fe;const R=[b,M],E=new kp;let P=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let rt=w[j];return rt===void 0&&(rt=new Xl,w[j]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(j){let rt=w[j];return rt===void 0&&(rt=new Xl,w[j]=rt),rt.getGripSpace()},this.getHand=function(j){let rt=w[j];return rt===void 0&&(rt=new Xl,w[j]=rt),rt.getHandSpace()};function F(j){const rt=S.indexOf(j.inputSource);if(rt===-1)return;const pt=w[rt];pt!==void 0&&(pt.update(j.inputSource,j.frame,c||a),pt.dispatchEvent({type:j.type,data:j.inputSource}))}function D(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",O);for(let j=0;j<w.length;j++){const rt=S[j];rt!==null&&(S[j]=null,w[j].disconnect(rt))}P=null,C=null,m.reset();for(const j in g)delete g[j];t.setRenderTarget(_),d=null,f=null,u=null,i=null,x=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&p&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(_=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",D),i.addEventListener("inputsourceschange",O),y.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(A),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,xt=null,bt=null;y.depth&&(bt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=y.stencil?ba:wa,xt=y.stencil?Ma:cs);const Ut={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ut),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new an(f.textureWidth,f.textureHeight,{format:dn,type:Sn,depthTexture:new Wc(f.textureWidth,f.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const pt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,pt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new an(d.framebufferWidth,d.framebufferHeight,{format:dn,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ht.setContext(i),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(j){for(let rt=0;rt<j.removed.length;rt++){const pt=j.removed[rt],xt=S.indexOf(pt);xt>=0&&(S[xt]=null,w[xt].disconnect(pt))}for(let rt=0;rt<j.added.length;rt++){const pt=j.added[rt];let xt=S.indexOf(pt);if(xt===-1){for(let Ut=0;Ut<w.length;Ut++)if(Ut>=S.length){S.push(pt),xt=Ut;break}else if(S[Ut]===null){S[Ut]=pt,xt=Ut;break}if(xt===-1)break}const bt=w[xt];bt&&bt.connect(pt)}}const k=new U,X=new U;function q(j,rt,pt){k.setFromMatrixPosition(rt.matrixWorld),X.setFromMatrixPosition(pt.matrixWorld);const xt=k.distanceTo(X),bt=rt.projectionMatrix.elements,Ut=pt.projectionMatrix.elements,te=bt[14]/(bt[10]-1),V=bt[14]/(bt[10]+1),ut=(bt[9]+1)/bt[5],ft=(bt[9]-1)/bt[5],ot=(bt[8]-1)/bt[0],ct=(Ut[8]+1)/Ut[0],mt=te*ot,yt=te*ct,_t=xt/(-ot+ct),Gt=_t*-ot;if(rt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Gt),j.translateZ(_t),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),bt[10]===-1)j.projectionMatrix.copy(rt.projectionMatrix),j.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const qt=te+_t,z=V+_t,L=mt-Gt,tt=yt+(xt-Gt),N=ut*V/z*qt,G=ft*V/z*qt;j.projectionMatrix.makePerspective(L,tt,N,G,qt,z),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function it(j,rt){rt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(rt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let rt=j.near,pt=j.far;m.texture!==null&&(m.depthNear>0&&(rt=m.depthNear),m.depthFar>0&&(pt=m.depthFar)),E.near=M.near=b.near=rt,E.far=M.far=b.far=pt,(P!==E.near||C!==E.far)&&(i.updateRenderState({depthNear:E.near,depthFar:E.far}),P=E.near,C=E.far),E.layers.mask=j.layers.mask|6,b.layers.mask=E.layers.mask&3,M.layers.mask=E.layers.mask&5;const xt=j.parent,bt=E.cameras;it(E,xt);for(let Ut=0;Ut<bt.length;Ut++)it(bt[Ut],xt);bt.length===2?q(E,b,M):E.projectionMatrix.copy(b.projectionMatrix),et(j,E,xt)};function et(j,rt,pt){pt===null?j.matrix.copy(rt.matrixWorld):(j.matrix.copy(pt.matrixWorld),j.matrix.invert(),j.matrix.multiply(rt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(rt.projectionMatrix),j.projectionMatrixInverse.copy(rt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=zr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(j){return g[j]};let lt=null;function vt(j,rt){if(h=rt.getViewerPose(c||a),v=rt,h!==null){const pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let xt=!1;pt.length!==E.cameras.length&&(E.cameras.length=0,xt=!0);for(let V=0;V<pt.length;V++){const ut=pt[V];let ft=null;if(d!==null)ft=d.getViewport(ut);else{const ct=u.getViewSubImage(f,ut);ft=ct.viewport,V===0&&(t.setRenderTargetTextures(x,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(x))}let ot=R[V];ot===void 0&&(ot=new Mn,ot.layers.enable(V),ot.viewport=new fe,R[V]=ot),ot.matrix.fromArray(ut.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(ut.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(ft.x,ft.y,ft.width,ft.height),V===0&&(E.matrix.copy(ot.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),xt===!0&&E.cameras.push(ot)}const bt=i.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&p){u=n.getBinding();const V=u.getDepthInformation(pt[0]);V&&V.isValid&&V.texture&&m.init(V,i.renderState)}if(bt&&bt.includes("camera-access")&&p){t.state.unbindTexture(),u=n.getBinding();for(let V=0;V<pt.length;V++){const ut=pt[V].camera;if(ut){let ft=g[ut];ft||(ft=new qu,g[ut]=ft);const ot=u.getCameraImage(ut);ft.sourceTexture=ot}}}}for(let pt=0;pt<w.length;pt++){const xt=S[pt],bt=w[pt];xt!==null&&bt!==void 0&&bt.update(xt,rt,c||a)}lt&&lt(j,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),v=null}const ht=new of;ht.setAnimationLoop(vt),this.setAnimationLoop=function(j){lt=j},this.dispose=function(){}}}const bs=new Jn,xg=new ie;function yg(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Hu(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,_,x){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,x)):g.isMeshMatcapMaterial?(r(m,g),v(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),p(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,_):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const y=t.get(g),_=y.envMap,x=y.envMapRotation;_&&(m.envMap.value=_,bs.copy(x),bs.x*=-1,bs.y*=-1,bs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),m.envMapRotation.value.setFromMatrix4(xg.makeRotationFromEuler(bs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=_*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,g){g.matcap&&(m.matcap.value=g.matcap)}function p(m,g){const y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function _g(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){const x=_.program;n.uniformBlockBinding(y,x)}function c(y,_){let x=i[y.id];x===void 0&&(v(y),x=h(y),i[y.id]=x,y.addEventListener("dispose",m));const w=_.program;n.updateUBOMapping(y,w);const S=t.render.frame;r[y.id]!==S&&(f(y),r[y.id]=S)}function h(y){const _=u();y.__bindingPointIndex=_;const x=s.createBuffer(),w=y.__size,S=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,w,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,x),x}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const _=i[y.id],x=y.uniforms,w=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let S=0,A=x.length;S<A;S++){const T=Array.isArray(x[S])?x[S]:[x[S]];for(let b=0,M=T.length;b<M;b++){const R=T[b];if(d(R,S,b,w)===!0){const E=R.__offset,P=Array.isArray(R.value)?R.value:[R.value];let C=0;for(let F=0;F<P.length;F++){const D=P[F],O=p(D);typeof D=="number"||typeof D=="boolean"?(R.__data[0]=D,s.bufferSubData(s.UNIFORM_BUFFER,E+C,R.__data)):D.isMatrix3?(R.__data[0]=D.elements[0],R.__data[1]=D.elements[1],R.__data[2]=D.elements[2],R.__data[3]=0,R.__data[4]=D.elements[3],R.__data[5]=D.elements[4],R.__data[6]=D.elements[5],R.__data[7]=0,R.__data[8]=D.elements[6],R.__data[9]=D.elements[7],R.__data[10]=D.elements[8],R.__data[11]=0):(D.toArray(R.__data,C),C+=O.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,E,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,_,x,w){const S=y.value,A=_+"_"+x;if(w[A]===void 0)return typeof S=="number"||typeof S=="boolean"?w[A]=S:w[A]=S.clone(),!0;{const T=w[A];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return w[A]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function v(y){const _=y.uniforms;let x=0;const w=16;for(let A=0,T=_.length;A<T;A++){const b=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,R=b.length;M<R;M++){const E=b[M],P=Array.isArray(E.value)?E.value:[E.value];for(let C=0,F=P.length;C<F;C++){const D=P[C],O=p(D),k=x%w,X=k%O.boundary,q=k+X;x+=X,q!==0&&w-q<O.storage&&(x+=w-q),E.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=x,x+=O.storage}}}const S=x%w;return S>0&&(x+=w-S),y.__size=x,y.__cache={},this}function p(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){const _=y.target;_.removeEventListener("dispose",m);const x=a.indexOf(_.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function g(){for(const y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:l,update:c,dispose:g}}class Mg{constructor(t={}){const{canvas:e=md(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const v=new Uint32Array(4),p=new Int32Array(4);let m=null,g=null;const y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let w=!1;this._outputColorSpace=Qe;let S=0,A=0,T=null,b=-1,M=null;const R=new fe,E=new fe;let P=null;const C=new Wt(0);let F=0,D=e.width,O=e.height,k=1,X=null,q=null;const it=new fe(0,0,D,O),et=new fe(0,0,D,O);let lt=!1;const vt=new Gc;let ht=!1,j=!1;const rt=new ie,pt=new U,xt=new fe,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ut=!1;function te(){return T===null?k:1}let V=n;function ut(I,Z){return e.getContext(I,Z)}try{const I={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Cc}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),V===null){const Z="webgl2";if(V=ut(Z,I),V===null)throw ut(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let ft,ot,ct,mt,yt,_t,Gt,qt,z,L,tt,N,G,H,B,W,J,K,nt,dt,Ot,Nt,Ct,ee;function $(){ft=new L4(V),ft.init(),Nt=new dg(V,ft),ot=new S4(V,ft,t,Nt),ct=new ug(V,ft),ot.reversedDepthBuffer&&f&&ct.buffers.depth.setReversed(!0),mt=new U4(V),yt=new K5,_t=new fg(V,ft,ct,yt,ot,Nt,mt),Gt=new T4(x),qt=new P4(x),z=new Bp(V),Ct=new w4(V,z),L=new D4(V,z,mt,Ct),tt=new F4(V,L,z,mt),nt=new N4(V,ot,_t),W=new E4(yt),N=new J5(x,Gt,qt,ft,ot,Ct,W),G=new yg(x,yt),H=new tg,B=new ag(ft),K=new M4(x,Gt,qt,ct,tt,d,l),J=new cg(x,tt,ot),ee=new _g(V,mt,ot,ct),dt=new b4(V,ft,mt),Ot=new I4(V,ft,mt),mt.programs=N.programs,x.capabilities=ot,x.extensions=ft,x.properties=yt,x.renderLists=H,x.shadowMap=J,x.state=ct,x.info=mt}$();const Et=new vg(x,V);this.xr=Et,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const I=ft.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=ft.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(I){I!==void 0&&(k=I,this.setSize(D,O,!1))},this.getSize=function(I){return I.set(D,O)},this.setSize=function(I,Z,st=!0){if(Et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=I,O=Z,e.width=Math.floor(I*k),e.height=Math.floor(Z*k),st===!0&&(e.style.width=I+"px",e.style.height=Z+"px"),this.setViewport(0,0,I,Z)},this.getDrawingBufferSize=function(I){return I.set(D*k,O*k).floor()},this.setDrawingBufferSize=function(I,Z,st){D=I,O=Z,k=st,e.width=Math.floor(I*st),e.height=Math.floor(Z*st),this.setViewport(0,0,I,Z)},this.getCurrentViewport=function(I){return I.copy(R)},this.getViewport=function(I){return I.copy(it)},this.setViewport=function(I,Z,st,at){I.isVector4?it.set(I.x,I.y,I.z,I.w):it.set(I,Z,st,at),ct.viewport(R.copy(it).multiplyScalar(k).round())},this.getScissor=function(I){return I.copy(et)},this.setScissor=function(I,Z,st,at){I.isVector4?et.set(I.x,I.y,I.z,I.w):et.set(I,Z,st,at),ct.scissor(E.copy(et).multiplyScalar(k).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(I){ct.setScissorTest(lt=I)},this.setOpaqueSort=function(I){X=I},this.setTransparentSort=function(I){q=I},this.getClearColor=function(I){return I.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(I=!0,Z=!0,st=!0){let at=0;if(I){let Q=!1;if(T!==null){const St=T.texture.format;Q=St===Fc||St===Nc||St===Uc}if(Q){const St=T.texture.type,Lt=St===Sn||St===cs||St===_a||St===Ma||St===Dc||St===Ic,kt=K.getClearColor(),Ft=K.getClearAlpha(),Zt=kt.r,Jt=kt.g,$t=kt.b;Lt?(v[0]=Zt,v[1]=Jt,v[2]=$t,v[3]=Ft,V.clearBufferuiv(V.COLOR,0,v)):(p[0]=Zt,p[1]=Jt,p[2]=$t,p[3]=Ft,V.clearBufferiv(V.COLOR,0,p))}else at|=V.COLOR_BUFFER_BIT}Z&&(at|=V.DEPTH_BUFFER_BIT),st&&(at|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),K.dispose(),H.dispose(),B.dispose(),yt.dispose(),Gt.dispose(),qt.dispose(),tt.dispose(),Ct.dispose(),ee.dispose(),N.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",ai),Et.removeEventListener("sessionend",p0),gs.stop()};function Rt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const I=mt.autoReset,Z=J.enabled,st=J.autoUpdate,at=J.needsUpdate,Q=J.type;$(),mt.autoReset=I,J.enabled=Z,J.autoUpdate=st,J.needsUpdate=at,J.type=Q}function wt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function gt(I){const Z=I.target;Z.removeEventListener("dispose",gt),Bt(Z)}function Bt(I){ne(I),yt.remove(I)}function ne(I){const Z=yt.get(I).programs;Z!==void 0&&(Z.forEach(function(st){N.releaseProgram(st)}),I.isShaderMaterial&&N.releaseShaderCache(I))}this.renderBufferDirect=function(I,Z,st,at,Q,St){Z===null&&(Z=bt);const Lt=Q.isMesh&&Q.matrixWorld.determinant()<0,kt=r2(I,Z,st,at,Q);ct.setMaterial(at,Lt);let Ft=st.index,Zt=1;if(at.wireframe===!0){if(Ft=L.getWireframeAttribute(st),Ft===void 0)return;Zt=2}const Jt=st.drawRange,$t=st.attributes.position;let ce=Jt.start*Zt,Me=(Jt.start+Jt.count)*Zt;St!==null&&(ce=Math.max(ce,St.start*Zt),Me=Math.min(Me,(St.start+St.count)*Zt)),Ft!==null?(ce=Math.max(ce,0),Me=Math.min(Me,Ft.count)):$t!=null&&(ce=Math.max(ce,0),Me=Math.min(Me,$t.count));const Fe=Me-ce;if(Fe<0||Fe===1/0)return;Ct.setup(Q,at,kt,st,Ft);let Re,Se=dt;if(Ft!==null&&(Re=z.get(Ft),Se=Ot,Se.setIndex(Re)),Q.isMesh)at.wireframe===!0?(ct.setLineWidth(at.wireframeLinewidth*te()),Se.setMode(V.LINES)):Se.setMode(V.TRIANGLES);else if(Q.isLine){let jt=at.linewidth;jt===void 0&&(jt=1),ct.setLineWidth(jt*te()),Q.isLineSegments?Se.setMode(V.LINES):Q.isLineLoop?Se.setMode(V.LINE_LOOP):Se.setMode(V.LINE_STRIP)}else Q.isPoints?Se.setMode(V.POINTS):Q.isSprite&&Se.setMode(V.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)Ta("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Se.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))Se.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const jt=Q._multiDrawStarts,De=Q._multiDrawCounts,pe=Q._multiDrawCount,En=Ft?z.get(Ft).bytesPerElement:1,Zs=yt.get(at).currentProgram.getUniforms();for(let Tn=0;Tn<pe;Tn++)Zs.setValue(V,"_gl_DrawID",Tn),Se.render(jt[Tn]/En,De[Tn])}else if(Q.isInstancedMesh)Se.renderInstances(ce,Fe,Q.count);else if(st.isInstancedBufferGeometry){const jt=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,De=Math.min(st.instanceCount,jt);Se.renderInstances(ce,Fe,De)}else Se.render(ce,Fe)};function Ee(I,Z,st){I.transparent===!0&&I.side===Ge&&I.forceSinglePass===!1?(I.side=mn,I.needsUpdate=!0,Va(I,Z,st),I.side=os,I.needsUpdate=!0,Va(I,Z,st),I.side=Ge):Va(I,Z,st)}this.compile=function(I,Z,st=null){st===null&&(st=I),g=B.get(st),g.init(Z),_.push(g),st.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(g.pushLight(Q),Q.castShadow&&g.pushShadow(Q))}),I!==st&&I.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(g.pushLight(Q),Q.castShadow&&g.pushShadow(Q))}),g.setupLights();const at=new Set;return I.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const St=Q.material;if(St)if(Array.isArray(St))for(let Lt=0;Lt<St.length;Lt++){const kt=St[Lt];Ee(kt,st,Q),at.add(kt)}else Ee(St,st,Q),at.add(St)}),g=_.pop(),at},this.compileAsync=function(I,Z,st=null){const at=this.compile(I,Z,st);return new Promise(Q=>{function St(){if(at.forEach(function(Lt){yt.get(Lt).currentProgram.isReady()&&at.delete(Lt)}),at.size===0){Q(I);return}setTimeout(St,10)}ft.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let ve=null;function wi(I){ve&&ve(I)}function ai(){gs.stop()}function p0(){gs.start()}const gs=new of;gs.setAnimationLoop(wi),typeof self<"u"&&gs.setContext(self),this.setAnimationLoop=function(I){ve=I,Et.setAnimationLoop(I),I===null?gs.stop():gs.start()},Et.addEventListener("sessionstart",ai),Et.addEventListener("sessionend",p0),this.render=function(I,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(Z),Z=Et.getCamera()),I.isScene===!0&&I.onBeforeRender(x,I,Z,T),g=B.get(I,_.length),g.init(Z),_.push(g),rt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),vt.setFromProjectionMatrix(rt,fi,Z.reversedDepth),j=this.localClippingEnabled,ht=W.init(this.clippingPlanes,j),m=H.get(I,y.length),m.init(),y.push(m),Et.enabled===!0&&Et.isPresenting===!0){const St=x.xr.getDepthSensingMesh();St!==null&&bl(St,Z,-1/0,x.sortObjects)}bl(I,Z,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(X,q),Ut=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,Ut&&K.addToRenderList(m,I),this.info.render.frame++,ht===!0&&W.beginShadows();const st=g.state.shadowsArray;J.render(st,I,Z),ht===!0&&W.endShadows(),this.info.autoReset===!0&&this.info.reset();const at=m.opaque,Q=m.transmissive;if(g.setupLights(),Z.isArrayCamera){const St=Z.cameras;if(Q.length>0)for(let Lt=0,kt=St.length;Lt<kt;Lt++){const Ft=St[Lt];g0(at,Q,I,Ft)}Ut&&K.render(I);for(let Lt=0,kt=St.length;Lt<kt;Lt++){const Ft=St[Lt];m0(m,I,Ft,Ft.viewport)}}else Q.length>0&&g0(at,Q,I,Z),Ut&&K.render(I),m0(m,I,Z);T!==null&&A===0&&(_t.updateMultisampleRenderTarget(T),_t.updateRenderTargetMipmap(T)),I.isScene===!0&&I.onAfterRender(x,I,Z),Ct.resetDefaultState(),b=-1,M=null,_.pop(),_.length>0?(g=_[_.length-1],ht===!0&&W.setGlobalState(x.clippingPlanes,g.state.camera)):g=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function bl(I,Z,st,at){if(I.visible===!1)return;if(I.layers.test(Z.layers)){if(I.isGroup)st=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Z);else if(I.isLight)g.pushLight(I),I.castShadow&&g.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||vt.intersectsSprite(I)){at&&xt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(rt);const Lt=tt.update(I),kt=I.material;kt.visible&&m.push(I,Lt,kt,st,xt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||vt.intersectsObject(I))){const Lt=tt.update(I),kt=I.material;if(at&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),xt.copy(I.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),xt.copy(Lt.boundingSphere.center)),xt.applyMatrix4(I.matrixWorld).applyMatrix4(rt)),Array.isArray(kt)){const Ft=Lt.groups;for(let Zt=0,Jt=Ft.length;Zt<Jt;Zt++){const $t=Ft[Zt],ce=kt[$t.materialIndex];ce&&ce.visible&&m.push(I,Lt,ce,st,xt.z,$t)}}else kt.visible&&m.push(I,Lt,kt,st,xt.z,null)}}const St=I.children;for(let Lt=0,kt=St.length;Lt<kt;Lt++)bl(St[Lt],Z,st,at)}function m0(I,Z,st,at){const Q=I.opaque,St=I.transmissive,Lt=I.transparent;g.setupLightsView(st),ht===!0&&W.setGlobalState(x.clippingPlanes,st),at&&ct.viewport(R.copy(at)),Q.length>0&&Ba(Q,Z,st),St.length>0&&Ba(St,Z,st),Lt.length>0&&Ba(Lt,Z,st),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function g0(I,Z,st,at){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[at.id]===void 0&&(g.state.transmissionRenderTarget[at.id]=new an(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?Ui:Sn,minFilter:on,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));const St=g.state.transmissionRenderTarget[at.id],Lt=at.viewport||R;St.setSize(Lt.z*x.transmissionResolutionScale,Lt.w*x.transmissionResolutionScale);const kt=x.getRenderTarget(),Ft=x.getActiveCubeFace(),Zt=x.getActiveMipmapLevel();x.setRenderTarget(St),x.getClearColor(C),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear(),Ut&&K.render(st);const Jt=x.toneMapping;x.toneMapping=Di;const $t=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),g.setupLightsView(at),ht===!0&&W.setGlobalState(x.clippingPlanes,at),Ba(I,st,at),_t.updateMultisampleRenderTarget(St),_t.updateRenderTargetMipmap(St),ft.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let Me=0,Fe=Z.length;Me<Fe;Me++){const Re=Z[Me],Se=Re.object,jt=Re.geometry,De=Re.material,pe=Re.group;if(De.side===Ge&&Se.layers.test(at.layers)){const En=De.side;De.side=mn,De.needsUpdate=!0,v0(Se,st,at,jt,De,pe),De.side=En,De.needsUpdate=!0,ce=!0}}ce===!0&&(_t.updateMultisampleRenderTarget(St),_t.updateRenderTargetMipmap(St))}x.setRenderTarget(kt,Ft,Zt),x.setClearColor(C,F),$t!==void 0&&(at.viewport=$t),x.toneMapping=Jt}function Ba(I,Z,st){const at=Z.isScene===!0?Z.overrideMaterial:null;for(let Q=0,St=I.length;Q<St;Q++){const Lt=I[Q],kt=Lt.object,Ft=Lt.geometry,Zt=Lt.group;let Jt=Lt.material;Jt.allowOverride===!0&&at!==null&&(Jt=at),kt.layers.test(st.layers)&&v0(kt,Z,st,Ft,Jt,Zt)}}function v0(I,Z,st,at,Q,St){I.onBeforeRender(x,Z,st,at,Q,St),I.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Q.onBeforeRender(x,Z,st,at,I,St),Q.transparent===!0&&Q.side===Ge&&Q.forceSinglePass===!1?(Q.side=mn,Q.needsUpdate=!0,x.renderBufferDirect(st,Z,at,Q,I,St),Q.side=os,Q.needsUpdate=!0,x.renderBufferDirect(st,Z,at,Q,I,St),Q.side=Ge):x.renderBufferDirect(st,Z,at,Q,I,St),I.onAfterRender(x,Z,st,at,Q,St)}function Va(I,Z,st){Z.isScene!==!0&&(Z=bt);const at=yt.get(I),Q=g.state.lights,St=g.state.shadowsArray,Lt=Q.state.version,kt=N.getParameters(I,Q.state,St,Z,st),Ft=N.getProgramCacheKey(kt);let Zt=at.programs;at.environment=I.isMeshStandardMaterial?Z.environment:null,at.fog=Z.fog,at.envMap=(I.isMeshStandardMaterial?qt:Gt).get(I.envMap||at.environment),at.envMapRotation=at.environment!==null&&I.envMap===null?Z.environmentRotation:I.envMapRotation,Zt===void 0&&(I.addEventListener("dispose",gt),Zt=new Map,at.programs=Zt);let Jt=Zt.get(Ft);if(Jt!==void 0){if(at.currentProgram===Jt&&at.lightsStateVersion===Lt)return y0(I,kt),Jt}else kt.uniforms=N.getUniforms(I),I.onBeforeCompile(kt,x),Jt=N.acquireProgram(kt,Ft),Zt.set(Ft,Jt),at.uniforms=kt.uniforms;const $t=at.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&($t.clippingPlanes=W.uniform),y0(I,kt),at.needsLights=o2(I),at.lightsStateVersion=Lt,at.needsLights&&($t.ambientLightColor.value=Q.state.ambient,$t.lightProbe.value=Q.state.probe,$t.directionalLights.value=Q.state.directional,$t.directionalLightShadows.value=Q.state.directionalShadow,$t.spotLights.value=Q.state.spot,$t.spotLightShadows.value=Q.state.spotShadow,$t.rectAreaLights.value=Q.state.rectArea,$t.ltc_1.value=Q.state.rectAreaLTC1,$t.ltc_2.value=Q.state.rectAreaLTC2,$t.pointLights.value=Q.state.point,$t.pointLightShadows.value=Q.state.pointShadow,$t.hemisphereLights.value=Q.state.hemi,$t.directionalShadowMap.value=Q.state.directionalShadowMap,$t.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,$t.spotShadowMap.value=Q.state.spotShadowMap,$t.spotLightMatrix.value=Q.state.spotLightMatrix,$t.spotLightMap.value=Q.state.spotLightMap,$t.pointShadowMap.value=Q.state.pointShadowMap,$t.pointShadowMatrix.value=Q.state.pointShadowMatrix),at.currentProgram=Jt,at.uniformsList=null,Jt}function x0(I){if(I.uniformsList===null){const Z=I.currentProgram.getUniforms();I.uniformsList=Uo.seqWithValue(Z.seq,I.uniforms)}return I.uniformsList}function y0(I,Z){const st=yt.get(I);st.outputColorSpace=Z.outputColorSpace,st.batching=Z.batching,st.batchingColor=Z.batchingColor,st.instancing=Z.instancing,st.instancingColor=Z.instancingColor,st.instancingMorph=Z.instancingMorph,st.skinning=Z.skinning,st.morphTargets=Z.morphTargets,st.morphNormals=Z.morphNormals,st.morphColors=Z.morphColors,st.morphTargetsCount=Z.morphTargetsCount,st.numClippingPlanes=Z.numClippingPlanes,st.numIntersection=Z.numClipIntersection,st.vertexAlphas=Z.vertexAlphas,st.vertexTangents=Z.vertexTangents,st.toneMapping=Z.toneMapping}function r2(I,Z,st,at,Q){Z.isScene!==!0&&(Z=bt),_t.resetTextureUnits();const St=Z.fog,Lt=at.isMeshStandardMaterial?Z.environment:null,kt=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Fr,Ft=(at.isMeshStandardMaterial?qt:Gt).get(at.envMap||Lt),Zt=at.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Jt=!!st.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),$t=!!st.morphAttributes.position,ce=!!st.morphAttributes.normal,Me=!!st.morphAttributes.color;let Fe=Di;at.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Fe=x.toneMapping);const Re=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Se=Re!==void 0?Re.length:0,jt=yt.get(at),De=g.state.lights;if(ht===!0&&(j===!0||I!==M)){const ln=I===M&&at.id===b;W.setState(at,I,ln)}let pe=!1;at.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==De.state.version||jt.outputColorSpace!==kt||Q.isBatchedMesh&&jt.batching===!1||!Q.isBatchedMesh&&jt.batching===!0||Q.isBatchedMesh&&jt.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&jt.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&jt.instancing===!1||!Q.isInstancedMesh&&jt.instancing===!0||Q.isSkinnedMesh&&jt.skinning===!1||!Q.isSkinnedMesh&&jt.skinning===!0||Q.isInstancedMesh&&jt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&jt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&jt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&jt.instancingMorph===!1&&Q.morphTexture!==null||jt.envMap!==Ft||at.fog===!0&&jt.fog!==St||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==W.numPlanes||jt.numIntersection!==W.numIntersection)||jt.vertexAlphas!==Zt||jt.vertexTangents!==Jt||jt.morphTargets!==$t||jt.morphNormals!==ce||jt.morphColors!==Me||jt.toneMapping!==Fe||jt.morphTargetsCount!==Se)&&(pe=!0):(pe=!0,jt.__version=at.version);let En=jt.currentProgram;pe===!0&&(En=Va(at,Z,Q));let Zs=!1,Tn=!1,Jr=!1;const Ie=En.getUniforms(),On=jt.uniforms;if(ct.useProgram(En.program)&&(Zs=!0,Tn=!0,Jr=!0),at.id!==b&&(b=at.id,Tn=!0),Zs||M!==I){ct.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ie.setValue(V,"projectionMatrix",I.projectionMatrix),Ie.setValue(V,"viewMatrix",I.matrixWorldInverse);const vn=Ie.map.cameraPosition;vn!==void 0&&vn.setValue(V,pt.setFromMatrixPosition(I.matrixWorld)),ot.logarithmicDepthBuffer&&Ie.setValue(V,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Ie.setValue(V,"isOrthographic",I.isOrthographicCamera===!0),M!==I&&(M=I,Tn=!0,Jr=!0)}if(Q.isSkinnedMesh){Ie.setOptional(V,Q,"bindMatrix"),Ie.setOptional(V,Q,"bindMatrixInverse");const ln=Q.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Ie.setValue(V,"boneTexture",ln.boneTexture,_t))}Q.isBatchedMesh&&(Ie.setOptional(V,Q,"batchingTexture"),Ie.setValue(V,"batchingTexture",Q._matricesTexture,_t),Ie.setOptional(V,Q,"batchingIdTexture"),Ie.setValue(V,"batchingIdTexture",Q._indirectTexture,_t),Ie.setOptional(V,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Ie.setValue(V,"batchingColorTexture",Q._colorsTexture,_t));const Bn=st.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&nt.update(Q,st,En),(Tn||jt.receiveShadow!==Q.receiveShadow)&&(jt.receiveShadow=Q.receiveShadow,Ie.setValue(V,"receiveShadow",Q.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(On.envMap.value=Ft,On.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&Z.environment!==null&&(On.envMapIntensity.value=Z.environmentIntensity),Tn&&(Ie.setValue(V,"toneMappingExposure",x.toneMappingExposure),jt.needsLights&&a2(On,Jr),St&&at.fog===!0&&G.refreshFogUniforms(On,St),G.refreshMaterialUniforms(On,at,k,O,g.state.transmissionRenderTarget[I.id]),Uo.upload(V,x0(jt),On,_t)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Uo.upload(V,x0(jt),On,_t),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Ie.setValue(V,"center",Q.center),Ie.setValue(V,"modelViewMatrix",Q.modelViewMatrix),Ie.setValue(V,"normalMatrix",Q.normalMatrix),Ie.setValue(V,"modelMatrix",Q.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){const ln=at.uniformsGroups;for(let vn=0,Sl=ln.length;vn<Sl;vn++){const vs=ln[vn];ee.update(vs,En),ee.bind(vs,En)}}return En}function a2(I,Z){I.ambientLightColor.needsUpdate=Z,I.lightProbe.needsUpdate=Z,I.directionalLights.needsUpdate=Z,I.directionalLightShadows.needsUpdate=Z,I.pointLights.needsUpdate=Z,I.pointLightShadows.needsUpdate=Z,I.spotLights.needsUpdate=Z,I.spotLightShadows.needsUpdate=Z,I.rectAreaLights.needsUpdate=Z,I.hemisphereLights.needsUpdate=Z}function o2(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(I,Z,st){const at=yt.get(I);at.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),yt.get(I.texture).__webglTexture=Z,yt.get(I.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:st,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Z){const st=yt.get(I);st.__webglFramebuffer=Z,st.__useDefaultFramebuffer=Z===void 0};const l2=V.createFramebuffer();this.setRenderTarget=function(I,Z=0,st=0){T=I,S=Z,A=st;let at=!0,Q=null,St=!1,Lt=!1;if(I){const Ft=yt.get(I);if(Ft.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(V.FRAMEBUFFER,null),at=!1;else if(Ft.__webglFramebuffer===void 0)_t.setupRenderTarget(I);else if(Ft.__hasExternalTextures)_t.rebindTextures(I,yt.get(I.texture).__webglTexture,yt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const $t=I.depthTexture;if(Ft.__boundDepthTexture!==$t){if($t!==null&&yt.has($t)&&(I.width!==$t.image.width||I.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(I)}}const Zt=I.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Lt=!0);const Jt=yt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Jt[Z])?Q=Jt[Z][st]:Q=Jt[Z],St=!0):I.samples>0&&_t.useMultisampledRTT(I)===!1?Q=yt.get(I).__webglMultisampledFramebuffer:Array.isArray(Jt)?Q=Jt[st]:Q=Jt,R.copy(I.viewport),E.copy(I.scissor),P=I.scissorTest}else R.copy(it).multiplyScalar(k).floor(),E.copy(et).multiplyScalar(k).floor(),P=lt;if(st!==0&&(Q=l2),ct.bindFramebuffer(V.FRAMEBUFFER,Q)&&at&&ct.drawBuffers(I,Q),ct.viewport(R),ct.scissor(E),ct.setScissorTest(P),St){const Ft=yt.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ft.__webglTexture,st)}else if(Lt){const Ft=Z;for(let Zt=0;Zt<I.textures.length;Zt++){const Jt=yt.get(I.textures[Zt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Zt,Jt.__webglTexture,st,Ft)}}else if(I!==null&&st!==0){const Ft=yt.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ft.__webglTexture,st)}b=-1},this.readRenderTargetPixels=function(I,Z,st,at,Q,St,Lt,kt=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=yt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ft=Ft[Lt]),Ft){ct.bindFramebuffer(V.FRAMEBUFFER,Ft);try{const Zt=I.textures[kt],Jt=Zt.format,$t=Zt.type;if(!ot.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=I.width-at&&st>=0&&st<=I.height-Q&&(I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+kt),V.readPixels(Z,st,at,Q,Nt.convert(Jt),Nt.convert($t),St))}finally{const Zt=T!==null?yt.get(T).__webglFramebuffer:null;ct.bindFramebuffer(V.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(I,Z,st,at,Q,St,Lt,kt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=yt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ft=Ft[Lt]),Ft)if(Z>=0&&Z<=I.width-at&&st>=0&&st<=I.height-Q){ct.bindFramebuffer(V.FRAMEBUFFER,Ft);const Zt=I.textures[kt],Jt=Zt.format,$t=Zt.type;if(!ot.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ce=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,ce),V.bufferData(V.PIXEL_PACK_BUFFER,St.byteLength,V.STREAM_READ),I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+kt),V.readPixels(Z,st,at,Q,Nt.convert(Jt),Nt.convert($t),0);const Me=T!==null?yt.get(T).__webglFramebuffer:null;ct.bindFramebuffer(V.FRAMEBUFFER,Me);const Fe=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await gd(V,Fe,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,ce),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,St),V.deleteBuffer(ce),V.deleteSync(Fe),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Z=null,st=0){const at=Math.pow(2,-st),Q=Math.floor(I.image.width*at),St=Math.floor(I.image.height*at),Lt=Z!==null?Z.x:0,kt=Z!==null?Z.y:0;_t.setTexture2D(I,0),V.copyTexSubImage2D(V.TEXTURE_2D,st,0,0,Lt,kt,Q,St),ct.unbindTexture()};const c2=V.createFramebuffer(),h2=V.createFramebuffer();this.copyTextureToTexture=function(I,Z,st=null,at=null,Q=0,St=null){St===null&&(Q!==0?(Ta("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),St=Q,Q=0):St=0);let Lt,kt,Ft,Zt,Jt,$t,ce,Me,Fe;const Re=I.isCompressedTexture?I.mipmaps[St]:I.image;if(st!==null)Lt=st.max.x-st.min.x,kt=st.max.y-st.min.y,Ft=st.isBox3?st.max.z-st.min.z:1,Zt=st.min.x,Jt=st.min.y,$t=st.isBox3?st.min.z:0;else{const Bn=Math.pow(2,-Q);Lt=Math.floor(Re.width*Bn),kt=Math.floor(Re.height*Bn),I.isDataArrayTexture?Ft=Re.depth:I.isData3DTexture?Ft=Math.floor(Re.depth*Bn):Ft=1,Zt=0,Jt=0,$t=0}at!==null?(ce=at.x,Me=at.y,Fe=at.z):(ce=0,Me=0,Fe=0);const Se=Nt.convert(Z.format),jt=Nt.convert(Z.type);let De;Z.isData3DTexture?(_t.setTexture3D(Z,0),De=V.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(_t.setTexture2DArray(Z,0),De=V.TEXTURE_2D_ARRAY):(_t.setTexture2D(Z,0),De=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Z.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Z.unpackAlignment);const pe=V.getParameter(V.UNPACK_ROW_LENGTH),En=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Zs=V.getParameter(V.UNPACK_SKIP_PIXELS),Tn=V.getParameter(V.UNPACK_SKIP_ROWS),Jr=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Re.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Re.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Zt),V.pixelStorei(V.UNPACK_SKIP_ROWS,Jt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,$t);const Ie=I.isDataArrayTexture||I.isData3DTexture,On=Z.isDataArrayTexture||Z.isData3DTexture;if(I.isDepthTexture){const Bn=yt.get(I),ln=yt.get(Z),vn=yt.get(Bn.__renderTarget),Sl=yt.get(ln.__renderTarget);ct.bindFramebuffer(V.READ_FRAMEBUFFER,vn.__webglFramebuffer),ct.bindFramebuffer(V.DRAW_FRAMEBUFFER,Sl.__webglFramebuffer);for(let vs=0;vs<Ft;vs++)Ie&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,yt.get(I).__webglTexture,Q,$t+vs),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,yt.get(Z).__webglTexture,St,Fe+vs)),V.blitFramebuffer(Zt,Jt,Lt,kt,ce,Me,Lt,kt,V.DEPTH_BUFFER_BIT,V.NEAREST);ct.bindFramebuffer(V.READ_FRAMEBUFFER,null),ct.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Q!==0||I.isRenderTargetTexture||yt.has(I)){const Bn=yt.get(I),ln=yt.get(Z);ct.bindFramebuffer(V.READ_FRAMEBUFFER,c2),ct.bindFramebuffer(V.DRAW_FRAMEBUFFER,h2);for(let vn=0;vn<Ft;vn++)Ie?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Bn.__webglTexture,Q,$t+vn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Bn.__webglTexture,Q),On?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ln.__webglTexture,St,Fe+vn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ln.__webglTexture,St),Q!==0?V.blitFramebuffer(Zt,Jt,Lt,kt,ce,Me,Lt,kt,V.COLOR_BUFFER_BIT,V.NEAREST):On?V.copyTexSubImage3D(De,St,ce,Me,Fe+vn,Zt,Jt,Lt,kt):V.copyTexSubImage2D(De,St,ce,Me,Zt,Jt,Lt,kt);ct.bindFramebuffer(V.READ_FRAMEBUFFER,null),ct.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else On?I.isDataTexture||I.isData3DTexture?V.texSubImage3D(De,St,ce,Me,Fe,Lt,kt,Ft,Se,jt,Re.data):Z.isCompressedArrayTexture?V.compressedTexSubImage3D(De,St,ce,Me,Fe,Lt,kt,Ft,Se,Re.data):V.texSubImage3D(De,St,ce,Me,Fe,Lt,kt,Ft,Se,jt,Re):I.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,St,ce,Me,Lt,kt,Se,jt,Re.data):I.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,St,ce,Me,Re.width,Re.height,Se,Re.data):V.texSubImage2D(V.TEXTURE_2D,St,ce,Me,Lt,kt,Se,jt,Re);V.pixelStorei(V.UNPACK_ROW_LENGTH,pe),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,En),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Zs),V.pixelStorei(V.UNPACK_SKIP_ROWS,Tn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Jr),St===0&&Z.generateMipmaps&&V.generateMipmap(De),ct.unbindTexture()},this.initRenderTarget=function(I){yt.get(I).__webglFramebuffer===void 0&&_t.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?_t.setTextureCube(I,0):I.isData3DTexture?_t.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?_t.setTexture2DArray(I,0):_t.setTexture2D(I,0),ct.unbindTexture()},this.resetState=function(){S=0,A=0,T=null,ct.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}}const wg=JSON.parse('{"length":21910,"stops":[[0,"충주댐 인증센터","충주호수로"],[1180,"충주댐","댐과 발전소"],[2550,"종민동 호반길","호수와 산비탈"],[4940,"종댕이길 방면","계명산 자락"],[7400,"마즈막재","안림로 내리막"],[10960,"금봉대로","연수동 방면"],[14730,"국원대로","연수동 시가지"],[18000,"충주산단5로","용탄동 공장길"]],"locations":[[127.9794,37.01124],[127.98807,37.00615],[127.99392,36.99947],[127.99566,36.98321],[127.98132,36.97336],[127.9466,36.97072],[127.92834,36.9928],[127.94867,37.00862]],"origin":[286000,488000],"path":[1166,-2709,1176,-2706,1185,-2703,1195,-2700,1204,-2698,1214,-2695,1224,-2692,1233,-2689,1243,-2686,1252,-2683,1262,-2680,1271,-2678,1281,-2675,1291,-2672,1300,-2669,1310,-2666,1319,-2663,1329,-2660,1338,-2658,1348,-2655,1358,-2652,1367,-2649,1377,-2646,1386,-2643,1396,-2640,1405,-2637,1415,-2634,1424,-2630,1433,-2625,1442,-2621,1450,-2616,1459,-2612,1468,-2608,1477,-2603,1487,-2599,1496,-2595,1505,-2590,1514,-2586,1523,-2582,1532,-2578,1541,-2575,1550,-2571,1560,-2567,1569,-2563,1578,-2560,1588,-2556,1597,-2553,1607,-2550,1616,-2547,1626,-2544,1635,-2541,1644,-2537,1653,-2533,1662,-2529,1671,-2524,1679,-2518,1686,-2510,1690,-2502,1694,-2492,1695,-2482,1694,-2473,1691,-2463,1686,-2454,1681,-2446,1675,-2438,1669,-2430,1664,-2422,1658,-2413,1652,-2405,1647,-2396,1642,-2388,1637,-2379,1632,-2371,1626,-2362,1621,-2354,1617,-2345,1615,-2335,1616,-2325,1619,-2316,1624,-2307,1632,-2301,1641,-2297,1651,-2296,1661,-2297,1671,-2298,1680,-2300,1690,-2302,1700,-2304,1710,-2306,1720,-2306,1729,-2305,1739,-2303,1749,-2301,1759,-2298,1768,-2296,1778,-2293,1788,-2290,1797,-2288,1807,-2285,1816,-2282,1826,-2279,1835,-2276,1845,-2273,1854,-2268,1861,-2262,1869,-2255,1876,-2248,1883,-2241,1890,-2234,1897,-2228,1905,-2221,1912,-2214,1918,-2206,1923,-2197,1927,-2188,1932,-2179,1936,-2170,1940,-2161,1944,-2152,1948,-2143,1951,-2133,1955,-2124,1960,-2115,1965,-2107,1971,-2099,1977,-2091,1984,-2084,1992,-2078,2001,-2074,2010,-2069,2020,-2065,2029,-2062,2038,-2058,2047,-2053,2056,-2048,2064,-2042,2070,-2034,2074,-2026,2077,-2016,2079,-2006,2079,-1996,2077,-1986,2074,-1977,2071,-1967,2068,-1958,2065,-1948,2062,-1939,2060,-1929,2058,-1919,2057,-1909,2055,-1899,2054,-1889,2053,-1879,2052,-1870,2052,-1860,2052,-1850,2052,-1840,2052,-1830,2052,-1820,2051,-1810,2049,-1800,2046,-1790,2043,-1781,2039,-1772,2033,-1764,2025,-1758,2016,-1753,2007,-1749,1998,-1744,1990,-1738,1984,-1730,1981,-1721,1981,-1711,1984,-1702,1989,-1693,1996,-1686,2003,-1679,2011,-1672,2018,-1666,2025,-1659,2033,-1652,2040,-1645,2048,-1639,2057,-1635,2067,-1632,2077,-1632,2086,-1634,2096,-1637,2105,-1642,2114,-1646,2123,-1651,2131,-1656,2140,-1660,2150,-1664,2159,-1668,2168,-1672,2177,-1675,2187,-1678,2197,-1681,2206,-1683,2216,-1684,2226,-1686,2236,-1687,2246,-1686,2256,-1685,2266,-1684,2276,-1684,2286,-1685,2296,-1687,2306,-1688,2315,-1691,2325,-1693,2335,-1695,2345,-1696,2355,-1696,2365,-1695,2374,-1692,2383,-1687,2390,-1680,2396,-1672,2401,-1663,2406,-1655,2412,-1647,2420,-1641,2429,-1636,2438,-1632,2447,-1628,2456,-1624,2466,-1621,2475,-1618,2485,-1615,2494,-1611,2502,-1604,2509,-1597,2515,-1589,2519,-1580,2521,-1570,2522,-1561,2524,-1551,2527,-1541,2531,-1532,2535,-1523,2538,-1513,2540,-1504,2540,-1494,2536,-1484,2530,-1477,2522,-1471,2513,-1466,2504,-1461,2495,-1457,2487,-1452,2480,-1444,2476,-1435,2473,-1426,2473,-1416,2472,-1406,2471,-1396,2469,-1386,2466,-1376,2463,-1367,2460,-1357,2457,-1348,2455,-1338,2453,-1328,2454,-1318,2457,-1309,2462,-1300,2467,-1292,2472,-1283,2473,-1273,2472,-1263,2467,-1254,2461,-1246,2454,-1239,2446,-1233,2439,-1225,2433,-1218,2428,-1209,2425,-1200,2422,-1190,2420,-1180,2422,-1170,2426,-1161,2431,-1153,2439,-1147,2448,-1142,2457,-1138,2467,-1135,2476,-1134,2486,-1133,2496,-1134,2506,-1135,2516,-1136,2526,-1138,2536,-1141,2545,-1143,2555,-1145,2565,-1148,2574,-1151,2584,-1154,2593,-1158,2602,-1162,2612,-1164,2622,-1167,2632,-1168,2641,-1168,2651,-1167,2661,-1164,2670,-1160,2679,-1155,2687,-1149,2696,-1144,2704,-1138,2712,-1133,2720,-1127,2727,-1120,2733,-1112,2738,-1103,2742,-1094,2744,-1084,2746,-1074,2748,-1065,2750,-1055,2751,-1045,2752,-1035,2753,-1025,2753,-1015,2752,-1005,2751,-995,2749,-985,2747,-975,2747,-966,2747,-956,2747,-946,2749,-936,2750,-926,2753,-916,2755,-906,2758,-897,2759,-887,2759,-877,2756,-867,2751,-859,2744,-851,2737,-845,2729,-838,2722,-831,2716,-823,2712,-814,2709,-805,2706,-795,2703,-785,2699,-776,2692,-769,2684,-763,2675,-759,2665,-755,2656,-751,2648,-746,2640,-740,2634,-732,2631,-722,2630,-712,2632,-703,2636,-693,2640,-684,2645,-676,2650,-667,2654,-658,2659,-649,2664,-641,2670,-632,2675,-624,2681,-616,2688,-608,2695,-601,2703,-596,2711,-590,2719,-584,2727,-578,2733,-569,2736,-560,2736,-550,2735,-540,2733,-530,2729,-521,2724,-512,2719,-504,2713,-496,2706,-489,2698,-483,2688,-479,2679,-478,2669,-478,2659,-477,2649,-477,2639,-475,2629,-473,2620,-469,2613,-462,2607,-453,2604,-444,2602,-434,2600,-424,2600,-414,2600,-404,2600,-394,2601,-384,2601,-374,2602,-365,2603,-355,2604,-345,2605,-335,2606,-325,2608,-315,2611,-305,2614,-296,2618,-287,2624,-279,2631,-271,2638,-265,2645,-258,2652,-250,2658,-242,2663,-234,2668,-225,2673,-216,2678,-208,2682,-199,2687,-190,2692,-181,2697,-172,2701,-164,2706,-155,2710,-146,2714,-137,2719,-128,2723,-119,2728,-110,2733,-101,2737,-92,2742,-83,2746,-74,2750,-65,2753,-56,2753,-46,2752,-36,2752,-26,2752,-16,2751,-6,2752,4,2753,14,2755,24,2757,34,2759,44,2761,53,2762,63,2763,73,2763,83,2762,93,2761,103,2759,113,2758,123,2757,133,2758,143,2760,152,2762,162,2765,172,2767,181,2769,191,2768,201,2765,211,2760,219,2754,227,2747,235,2741,242,2734,250,2728,257,2721,264,2714,272,2707,279,2700,286,2693,293,2686,300,2679,307,2673,315,2667,323,2661,331,2656,340,2651,348,2647,357,2645,367,2645,377,2646,387,2648,397,2650,407,2652,416,2654,426,2655,436,2656,446,2656,456,2655,466,2652,476,2649,485,2645,494,2641,503,2636,512,2632,521,2628,530,2624,539,2619,548,2614,557,2610,566,2605,574,2600,583,2595,592,2591,601,2586,610,2582,619,2577,628,2573,636,2569,646,2566,655,2567,665,2570,675,2577,682,2585,688,2594,692,2603,696,2613,698,2622,700,2632,702,2642,703,2652,705,2662,707,2671,709,2681,711,2691,714,2700,717,2710,721,2719,725,2728,729,2737,733,2746,737,2755,742,2763,748,2771,754,2778,760,2785,768,2790,777,2792,786,2793,796,2793,806,2792,816,2791,826,2788,836,2786,845,2783,855,2778,863,2772,871,2765,879,2757,884,2748,889,2738,892,2729,894,2719,897,2710,901,2701,905,2692,910,2683,915,2676,921,2669,928,2663,937,2658,945,2655,955,2655,965,2655,975,2656,985,2656,995,2657,1004,2656,1014,2656,1024,2655,1034,2655,1044,2654,1054,2653,1064,2652,1074,2652,1084,2651,1094,2650,1104,2648,1114,2646,1124,2644,1133,2642,1143,2637,1152,2631,1160,2622,1165,2613,1168,2603,1170,2594,1172,2584,1174,2574,1176,2564,1178,2555,1181,2546,1185,2536,1189,2528,1194,2519,1199,2512,1206,2505,1213,2498,1220,2491,1227,2484,1235,2477,1242,2470,1249,2463,1256,2456,1264,2449,1271,2442,1277,2434,1284,2426,1290,2418,1295,2409,1300,2401,1305,2392,1310,2383,1315,2374,1320,2366,1324,2357,1329,2348,1334,2339,1339,2331,1344,2322,1349,2314,1355,2306,1360,2297,1366,2289,1372,2282,1378,2274,1385,2267,1392,2260,1399,2253,1406,2245,1412,2237,1418,2228,1423,2218,1425,2208,1424,2199,1422,2190,1418,2181,1413,2173,1407,2165,1400,2158,1393,2151,1386,2144,1379,2138,1371,2131,1364,2124,1357,2117,1350,2110,1343,2102,1336,2094,1331,2084,1328,2075,1327,2065,1330,2056,1335,2048,1341,2041,1347,2033,1353,2025,1360,2018,1366,2010,1373,2002,1379,1994,1385,1986,1391,1977,1394,1967,1395,1957,1394,1947,1393,1937,1391,1927,1390,1917,1391,1907,1394,1899,1400,1891,1406,1883,1411,1874,1416,1864,1418,1854,1417,1845,1414,1836,1409,1828,1403,1819,1398,1811,1393,1802,1389,1793,1385,1783,1382,1773,1381,1763,1382,1754,1385,1745,1390,1737,1396,1729,1402,1722,1409,1714,1415,1706,1421,1697,1426,1689,1432,1680,1437,1671,1441,1662,1444,1652,1446,1642,1447,1632,1447,1622,1447,1612,1446,1602,1446,1592,1445,1582,1444,1572,1443,1562,1442,1552,1442,1542,1441,1532,1442,1522,1444,1513,1447,1503,1450,1494,1453,1484,1456,1474,1458,1465,1461,1455,1465,1446,1468,1436,1471,1427,1474,1417,1477,1408,1480,1399,1484,1390,1488,1381,1493,1373,1498,1364,1504,1357,1510,1349,1516,1341,1522,1332,1528,1324,1534,1315,1538,1306,1543,1297,1546,1287,1549,1278,1551,1268,1551,1258,1548,1249,1544,1240,1539,1233,1533,1225,1527,1217,1520,1210,1514,1202,1507,1194,1501,1186,1495,1178,1489,1170,1484,1161,1479,1152,1474,1143,1471,1133,1468,1124,1466,1114,1463,1104,1461,1094,1459,1084,1459,1075,1458,1065,1458,1055,1458,1045,1459,1035,1460,1025,1460,1015,1461,1005,1462,995,1463,985,1465,975,1466,965,1467,955,1468,945,1468,935,1468,925,1468,915,1468,906,1468,896,1467,886,1465,876,1463,866,1461,857,1458,847,1455,838,1452,828,1448,819,1445,810,1442,800,1438,791,1435,781,1432,772,1428,763,1425,753,1422,744,1419,734,1415,725,1412,715,1409,706,1406,697,1402,687,1399,678,1396,668,1393,659,1389,650,1386,640,1383,631,1379,621,1376,612,1373,602,1370,593,1366,584,1363,574,1360,565,1357,555,1353,546,1350,536,1347,527,1344,518,1340,508,1337,499,1334,489,1330,480,1327,471,1324,461,1320,452,1317,442,1314,433,1310,424,1307,414,1304,405,1301,395,1298,386,1294,376,1291,367,1288,358,1284,348,1281,339,1278,329,1275,320,1272,310,1269,301,1266,291,1262,282,1259,272,1256,263,1253,253,1250,244,1247,234,1244,225,1241,215,1238,206,1235,196,1232,187,1229,177,1226,168,1223,158,1220,149,1217,139,1215,129,1212,120,1210,110,1208,100,1207,90,1206,80,1205,70,1204,60,1204,50,1204,40,1204,30,1205,20,1205,10,1205,0,1206,-10,1207,-20,1208,-29,1211,-39,1214,-48,1217,-58,1221,-67,1224,-76,1228,-85,1233,-92,1240,-100,1246,-107,1253,-113,1261,-119,1269,-125,1277,-130,1286,-135,1294,-140,1303,-144,1312,-148,1321,-153,1330,-157,1339,-161,1349,-164,1358,-168,1367,-171,1377,-175,1386,-178,1395,-182,1405,-185,1414,-189,1423,-192,1433,-197,1442,-201,1451,-205,1460,-210,1469,-214,1477,-220,1486,-225,1494,-231,1502,-238,1510,-244,1517,-251,1525,-258,1532,-265,1539,-273,1546,-280,1552,-288,1558,-296,1564,-304,1570,-312,1575,-321,1580,-330,1585,-339,1590,-347,1595,-356,1599,-365,1604,-374,1609,-383,1613,-392,1618,-400,1623,-409,1627,-418,1632,-427,1637,-436,1641,-445,1646,-453,1651,-462,1655,-471,1660,-480,1665,-489,1669,-498,1674,-507,1678,-516,1683,-524,1687,-533,1692,-542,1696,-551,1701,-560,1705,-569,1710,-578,1714,-587,1719,-596,1723,-605,1728,-614,1733,-622,1737,-631,1742,-640,1746,-649,1751,-658,1755,-667,1760,-676,1764,-685,1769,-694,1773,-703,1778,-712,1782,-720,1787,-729,1792,-738,1796,-747,1801,-756,1805,-765,1809,-775,1813,-784,1816,-793,1819,-803,1822,-812,1825,-822,1828,-832,1830,-842,1832,-851,1834,-861,1836,-871,1837,-881,1839,-891,1841,-901,1843,-911,1844,-920,1846,-930,1847,-940,1849,-950,1851,-960,1852,-970,1854,-980,1856,-989,1857,-999,1859,-1009,1860,-1019,1862,-1029,1864,-1039,1865,-1049,1867,-1058,1868,-1068,1870,-1078,1872,-1088,1873,-1098,1875,-1108,1877,-1118,1878,-1127,1880,-1137,1882,-1147,1883,-1157,1885,-1167,1886,-1177,1888,-1187,1890,-1197,1891,-1206,1893,-1216,1894,-1226,1896,-1236,1898,-1246,1899,-1256,1901,-1266,1902,-1275,1904,-1285,1906,-1295,1909,-1304,1912,-1314,1914,-1324,1914,-1334,1915,-1344,1917,-1354,1919,-1364,1920,-1374,1922,-1383,1923,-1393,1925,-1403,1927,-1413,1928,-1423,1930,-1433,1932,-1443,1933,-1452,1935,-1462,1936,-1472,1938,-1482,1940,-1492,1941,-1502,1943,-1512,1945,-1521,1946,-1531,1948,-1541,1949,-1551,1951,-1561,1953,-1571,1954,-1581,1956,-1590,1958,-1600,1959,-1610,1961,-1620,1962,-1630,1964,-1640,1964,-1650,1961,-1659,1958,-1668,1953,-1676,1948,-1684,1941,-1691,1934,-1697,1926,-1700,1917,-1702,1907,-1703,1897,-1704,1887,-1704,1877,-1705,1867,-1706,1857,-1706,1847,-1707,1837,-1708,1827,-1708,1817,-1709,1807,-1709,1797,-1710,1787,-1710,1778,-1710,1768,-1711,1758,-1711,1748,-1712,1738,-1712,1728,-1713,1718,-1713,1708,-1714,1698,-1714,1688,-1715,1678,-1716,1668,-1716,1658,-1717,1648,-1718,1638,-1718,1628,-1719,1618,-1720,1608,-1720,1598,-1721,1588,-1721,1578,-1722,1568,-1723,1558,-1723,1548,-1724,1538,-1725,1528,-1725,1518,-1726,1508,-1727,1498,-1728,1488,-1728,1478,-1729,1468,-1730,1458,-1730,1448,-1731,1438,-1731,1428,-1731,1418,-1732,1408,-1733,1398,-1733,1388,-1733,1378,-1734,1368,-1734,1358,-1735,1349,-1736,1339,-1737,1329,-1738,1319,-1739,1309,-1740,1299,-1740,1289,-1741,1279,-1742,1269,-1743,1259,-1744,1249,-1745,1239,-1746,1229,-1747,1219,-1748,1209,-1748,1199,-1749,1189,-1750,1179,-1750,1169,-1751,1159,-1752,1149,-1753,1139,-1753,1129,-1754,1119,-1754,1109,-1755,1099,-1756,1089,-1757,1079,-1757,1070,-1758,1060,-1759,1050,-1760,1040,-1761,1030,-1761,1020,-1762,1010,-1763,1000,-1764,990,-1765,980,-1765,970,-1766,960,-1767,950,-1767,940,-1768,930,-1768,920,-1769,910,-1770,900,-1770,890,-1771,880,-1772,870,-1772,860,-1773,850,-1773,840,-1774,830,-1774,820,-1775,810,-1775,800,-1776,790,-1776,780,-1776,770,-1777,760,-1777,750,-1778,740,-1778,730,-1779,720,-1780,710,-1780,700,-1781,690,-1781,680,-1782,671,-1784,661,-1785,651,-1786,641,-1787,631,-1789,621,-1790,611,-1791,601,-1791,591,-1792,581,-1793,571,-1793,561,-1794,551,-1794,541,-1795,531,-1795,521,-1796,511,-1797,501,-1797,491,-1797,481,-1798,471,-1798,461,-1798,451,-1798,441,-1799,431,-1799,421,-1800,411,-1800,401,-1801,391,-1801,381,-1802,371,-1802,361,-1803,351,-1803,341,-1804,332,-1804,322,-1805,312,-1805,302,-1805,292,-1805,282,-1805,272,-1805,262,-1805,252,-1805,242,-1805,232,-1805,222,-1805,212,-1805,202,-1805,192,-1805,182,-1805,172,-1805,162,-1805,152,-1805,142,-1805,132,-1805,122,-1805,112,-1805,102,-1805,92,-1805,82,-1805,72,-1805,62,-1805,52,-1805,42,-1806,32,-1808,22,-1813,13,-1821,7,-1830,4,-1840,3,-1850,3,-1860,3,-1870,3,-1880,3,-1890,3,-1900,3,-1910,3,-1920,3,-1930,3,-1940,3,-1950,3,-1960,3,-1970,3,-1980,3,-1990,3,-2000,3,-2010,3,-2020,3,-2030,3,-2040,3,-2050,3,-2060,3,-2070,3,-2080,3,-2090,3,-2100,3,-2110,3,-2120,2,-2130,2,-2140,2,-2150,2,-2160,2,-2170,2,-2180,2,-2190,2,-2200,2,-2210,2,-2220,2,-2230,2,-2240,2,-2250,2,-2260,2,-2270,2,-2280,2,-2290,2,-2300,2,-2310,2,-2320,2,-2330,2,-2340,2,-2350,2,-2360,2,-2370,2,-2380,2,-2390,2,-2400,2,-2410,2,-2420,2,-2430,2,-2440,2,-2450,2,-2460,2,-2470,2,-2480,2,-2490,2,-2500,2,-2510,2,-2520,2,-2530,2,-2540,2,-2550,2,-2560,2,-2570,1,-2580,1,-2590,1,-2600,1,-2610,1,-2620,1,-2630,1,-2640,1,-2650,2,-2660,2,-2670,2,-2680,2,-2690,2,-2700,2,-2710,2,-2720,2,-2730,2,-2740,1,-2750,1,-2760,1,-2770,1,-2780,1,-2790,1,-2800,1,-2810,1,-2820,1,-2830,1,-2840,1,-2850,1,-2860,1,-2870,1,-2880,1,-2890,1,-2900,1,-2910,1,-2920,1,-2930,1,-2940,1,-2950,1,-2960,0,-2970,-1,-2979,-6,-2987,-12,-2994,-18,-3002,-25,-3009,-32,-3016,-38,-3024,-45,-3031,-52,-3038,-59,-3045,-67,-3051,-75,-3056,-83,-3062,-91,-3067,-99,-3073,-108,-3078,-116,-3084,-124,-3091,-132,-3097,-140,-3103,-148,-3109,-156,-3115,-164,-3121,-171,-3129,-178,-3137,-184,-3145,-190,-3153,-196,-3160,-203,-3168,-209,-3176,-216,-3183,-222,-3191,-228,-3199,-234,-3207,-240,-3215,-246,-3224,-251,-3232,-257,-3240,-263,-3249,-268,-3258,-273,-3266,-277,-3274,-283,-3280,-291,-3283,-301,-3284,-311,-3284,-321,-3284,-331,-3284,-341,-3284,-351,-3284,-361,-3284,-371,-3284,-381,-3284,-391,-3284,-401,-3284,-411,-3284,-421,-3284,-431,-3285,-441,-3288,-450,-3295,-457,-3304,-462,-3314,-464,-3324,-465,-3333,-466,-3343,-471,-3349,-478,-3353,-487,-3355,-497,-3356,-507,-3356,-517,-3356,-527,-3356,-537,-3356,-547,-3356,-557,-3356,-567,-3357,-577,-3357,-587,-3357,-597,-3358,-607,-3358,-617,-3358,-627,-3359,-637,-3359,-646,-3359,-656,-3360,-666,-3360,-676,-3361,-686,-3361,-696,-3361,-706,-3362,-716,-3363,-726,-3364,-736,-3366,-746,-3367,-756,-3369,-766,-3370,-776,-3371,-786,-3372,-796,-3374,-806,-3375,-815,-3377,-825,-3379,-835,-3380,-845,-3382,-855,-3384,-865,-3385,-875,-3387,-885,-3389,-894,-3390,-904,-3392,-914,-3393,-924,-3395,-934,-3396,-944,-3398,-954,-3399,-964,-3400,-973,-3402,-983,-3403,-993,-3405,-1003,-3406,-1013,-3408,-1023,-3409,-1033,-3410,-1043,-3412,-1053,-3413,-1063,-3414,-1072,-3416,-1082,-3417,-1092,-3418,-1102,-3419,-1112,-3420,-1122,-3421,-1132,-3421,-1142,-3422,-1152,-3422,-1162,-3422,-1172,-3422,-1182,-3421,-1192,-3421,-1202,-3420,-1212,-3419,-1222,-3417,-1232,-3416,-1242,-3414,-1252,-3412,-1261,-3410,-1271,-3408,-1281,-3405,-1290,-3403,-1300,-3400,-1310,-3398,-1319,-3395,-1329,-3393,-1339,-3390,-1348,-3387,-1358,-3385,-1368,-3382,-1377,-3379,-1387,-3376,-1396,-3372,-1406,-3369,-1415,-3366,-1425,-3363,-1434,-3359,-1444,-3356,-1453,-3353,-1463,-3350,-1472,-3347,-1481,-3343,-1491,-3340,-1500,-3337,-1510,-3334,-1519,-3330,-1529,-3327,-1538,-3324,-1548,-3321,-1557,-3317,-1567,-3314,-1576,-3311,-1585,-3308,-1595,-3304,-1604,-3301,-1614,-3298,-1623,-3295,-1633,-3291,-1642,-3288,-1652,-3285,-1661,-3281,-1670,-3277,-1679,-3271,-1687,-3262,-1693,-3253,-1697,-3244,-1700,-3235,-1704,-3225,-1708,-3216,-1712,-3207,-1716,-3198,-1719,-3188,-1723,-3179,-1727,-3170,-1732,-3161,-1736,-3152,-1740,-3143,-1745,-3134,-1749,-3125,-1754,-3117,-1758,-3108,-1762,-3099,-1767,-3090,-1771,-3081,-1776,-3072,-1780,-3063,-1785,-3054,-1789,-3045,-1793,-3036,-1798,-3027,-1802,-3018,-1807,-3009,-1811,-3001,-1817,-2992,-1822,-2984,-1828,-2976,-1833,-2967,-1838,-2958,-1843,-2949,-1847,-2940,-1851,-2930,-1854,-2920,-1856,-2910,-1857,-2900,-1858,-2891,-1858,-2881,-1859,-2871,-1859,-2861,-1859,-2851,-1859,-2841,-1858,-2831,-1858,-2821,-1857,-2811,-1857,-2801,-1857,-2791,-1856,-2781,-1856,-2771,-1855,-2761,-1855,-2751,-1855,-2741,-1856,-2731,-1856,-2721,-1856,-2711,-1856,-2701,-1856,-2691,-1857,-2681,-1857,-2671,-1858,-2661,-1858,-2651,-1859,-2641,-1860,-2631,-1860,-2621,-1861,-2611,-1862,-2601,-1863,-2591,-1864,-2581,-1865,-2571,-1866,-2561,-1867,-2551,-1868,-2541,-1867,-2532,-1864,-2523,-1859,-2514,-1855,-2505,-1851,-2496,-1847,-2486,-1843,-2476,-1843,-2466,-1844,-2457,-1846,-2447,-1848,-2437,-1849,-2427,-1851,-2417,-1853,-2407,-1855,-2397,-1856,-2388,-1858,-2378,-1860,-2368,-1861,-2358,-1863,-2348,-1865,-2338,-1866,-2328,-1866,-2319,-1863,-2311,-1857,-2304,-1849,-2298,-1842,-2291,-1835,-2282,-1829,-2273,-1826,-2263,-1822,-2254,-1820,-2244,-1819,-2234,-1821,-2225,-1824,-2216,-1829,-2208,-1835,-2201,-1843,-2195,-1850,-2189,-1858,-2183,-1866,-2177,-1874,-2171,-1882,-2165,-1890,-2160,-1899,-2155,-1907,-2150,-1916,-2144,-1924,-2138,-1932,-2130,-1939,-2122,-1944,-2113,-1949,-2106,-1956,-2101,-1964,-2097,-1974,-2094,-1983,-2092,-1993,-2089,-2002,-2086,-2012,-2082,-2021,-2078,-2030,-2076,-2040,-2076,-2050,-2075,-2060,-2074,-2070,-2071,-2079,-2065,-2087,-2057,-2094,-2050,-2101,-2043,-2108,-2036,-2115,-2028,-2121,-2020,-2127,-2011,-2132,-2002,-2137,-1993,-2140,-1984,-2144,-1975,-2148,-1966,-2153,-1957,-2158,-1950,-2164,-1942,-2171,-1934,-2176,-1924,-2179,-1914,-2179,-1904,-2179,-1894,-2179,-1884,-2178,-1874,-2178,-1864,-2178,-1854,-2178,-1844,-2178,-1834,-2177,-1824,-2177,-1814,-2177,-1804,-2177,-1794,-2176,-1784,-2176,-1774,-2176,-1764,-2176,-1754,-2175,-1744,-2175,-1734,-2175,-1724,-2175,-1714,-2174,-1704,-2174,-1694,-2174,-1684,-2174,-1674,-2173,-1664,-2173,-1654,-2173,-1644,-2173,-1634,-2172,-1624,-2172,-1614,-2172,-1604,-2171,-1594,-2171,-1584,-2172,-1575,-2175,-1567,-2182,-1563,-2191,-1562,-2201,-1563,-2211,-1563,-2221,-1564,-2231,-1565,-2241,-1565,-2251,-1566,-2261,-1566,-2271,-1567,-2281,-1567,-2291,-1567,-2301,-1568,-2311,-1568,-2321,-1568,-2331,-1568,-2341,-1568,-2351,-1567,-2361,-1567,-2371,-1566,-2381,-1566,-2391,-1565,-2401,-1564,-2410,-1564,-2420,-1563,-2430,-1563,-2440,-1562,-2450,-1562,-2460,-1562,-2470,-1561,-2480,-1561,-2490,-1561,-2500,-1561,-2510,-1561,-2520,-1560,-2530,-1560,-2540,-1560,-2550,-1560,-2560,-1560,-2570,-1560,-2580,-1559,-2590,-1559,-2600,-1559,-2610,-1559,-2620,-1559,-2630,-1558,-2640,-1558,-2650,-1558,-2660,-1558,-2670,-1558,-2680,-1557,-2690,-1557,-2700,-1557,-2710,-1557,-2720,-1557,-2730,-1556,-2740,-1556,-2750,-1556,-2760,-1555,-2770,-1555,-2780,-1555,-2790,-1554,-2800,-1554,-2810,-1553,-2820,-1553,-2830,-1553,-2840,-1552,-2850,-1552,-2860,-1551,-2870,-1551,-2880,-1551,-2890,-1550,-2900,-1550,-2910,-1550,-2920,-1549,-2930,-1549,-2940,-1549,-2950,-1548,-2960,-1548,-2970,-1548,-2980,-1547,-2990,-1547,-3000,-1547,-3010,-1546,-3020,-1546,-3030,-1546,-3040,-1545,-3050,-1545,-3060,-1545,-3070,-1544,-3080,-1544,-3090,-1544,-3100,-1543,-3110,-1543,-3120,-1543,-3130,-1542,-3140,-1542,-3150,-1542,-3160,-1541,-3170,-1541,-3180,-1541,-3190,-1540,-3200,-1540,-3210,-1540,-3220,-1539,-3230,-1539,-3240,-1539,-3250,-1539,-3260,-1538,-3270,-1538,-3280,-1538,-3290,-1537,-3300,-1537,-3310,-1536,-3320,-1534,-3329,-1528,-3338,-1521,-3344,-1512,-3349,-1503,-3353,-1494,-3358,-1485,-3362,-1476,-3366,-1467,-3371,-1458,-3375,-1449,-3379,-1440,-3384,-1431,-3388,-1422,-3392,-1413,-3396,-1404,-3401,-1395,-3405,-1386,-3409,-1377,-3414,-1368,-3418,-1359,-3422,-1349,-3426,-1340,-3429,-1331,-3433,-1321,-3436,-1312,-3439,-1302,-3441,-1292,-3443,-1282,-3445,-1273,-3447,-1263,-3450,-1253,-3452,-1243,-3454,-1234,-3456,-1224,-3458,-1214,-3460,-1204,-3463,-1195,-3465,-1185,-3467,-1175,-3469,-1165,-3472,-1156,-3474,-1146,-3477,-1136,-3479,-1127,-3482,-1117,-3484,-1107,-3487,-1098,-3489,-1088,-3492,-1078,-3494,-1069,-3497,-1059,-3499,-1049,-3502,-1040,-3504,-1030,-3506,-1020,-3509,-1010,-3511,-1001,-3513,-991,-3515,-981,-3517,-971,-3519,-961,-3520,-951,-3521,-941,-3522,-931,-3523,-921,-3524,-911,-3523,-902,-3522,-892,-3520,-882,-3518,-872,-3516,-862,-3514,-853,-3512,-843,-3510,-833,-3508,-823,-3506,-813,-3504,-804,-3502,-794,-3500,-784,-3498,-774,-3496,-764,-3494,-755,-3492,-745,-3490,-735,-3488,-725,-3486,-715,-3484,-706,-3483,-696,-3481,-686,-3479,-676,-3477,-666,-3475,-656,-3473,-647,-3471,-637,-3470,-627,-3468,-617,-3466,-607,-3464,-598,-3462,-588,-3460,-578,-3458,-568,-3457,-558,-3455,-548,-3453,-539,-3451,-529,-3449,-519,-3447,-509,-3445,-499,-3443,-490,-3441,-480,-3439,-470,-3438,-460,-3437,-450,-3436,-440,-3435,-430,-3434,-420,-3434,-410,-3435,-400,-3436,-390,-3437,-380,-3439,-371,-3441,-361,-3443,-351,-3445,-342,-3448,-332,-3452,-323,-3455,-313,-3458,-304,-3460,-294,-3462,-284,-3464,-274,-3466,-264,-3468,-254,-3470,-244,-3471,-235,-3472,-225,-3472,-215,-3472,-205,-3472,-195,-3471,-185,-3469,-175,-3467,-165,-3465,-156,-3462,-146,-3460,-136,-3457,-127,-3454,-117,-3451,-108,-3448,-98,-3445,-89,-3442,-79,-3439,-70,-3435,-60,-3432,-51,-3428,-42,-3424,-33,-3420,-24,-3416,-14,-3412,-5,-3408,4,-3404,13,-3400,22,-3396,31,-3393,41,-3389,50,-3385,59,-3381,69,-3378,78,-3374,87,-3370,96,-3365,104,-3360,113,-3354,121,-3349,129,-3343,137,-3337,146,-3332,154,-3326,162,-3321,171,-3315,179,-3309,187,-3304,195,-3298,204,-3293,212,-3287,220,-3281,228,-3276,237,-3270,245,-3265,253,-3259,262,-3253,270,-3248,278,-3242,287,-3237,295,-3232,304,-3227,313,-3222,321,-3217,330,-3212,339,-3207,347,-3202,356,-3197,365,-3192,373,-3187,382,-3182,391,-3177,399,-3172,408,-3167,417,-3162,425,-3157,434,-3152,443,-3147,451,-3142,460,-3138,469,-3133,477,-3128,486,-3123,495,-3117,503,-3112,511,-3106,519,-3101,528,-3095,536,-3090,544,-3084,553,-3078,561,-3073,569,-3067,577,-3061,585,-3055,593,-3049,600,-3042,608,-3035,615,-3029,623,-3023,631,-3016,639,-3010,647,-3004,654,-2998,662,-2992,670,-2985,678,-2979,686,-2973,694,-2967,702,-2961,710,-2955,718,-2949,725,-2943,733,-2936,741,-2930,749,-2924,757,-2918,765,-2911,772,-2905,780,-2899,788,-2892,795,-2886,803,-2879,810,-2873,818,-2866,826,-2860,833,-2853,841,-2847,848,-2840,856,-2834,863,-2827,871,-2821,879,-2814,886,-2808,894,-2801,902,-2795,910,-2789,918,-2784,927,-2779,936,-2774,945,-2770,954,-2765,963,-2761,972,-2758,982,-2755,992,-2752,1001,-2750,1011,-2747,1020,-2744,1030,-2742,1040,-2739,1049,-2736,1059,-2734,1069,-2732,1078,-2729,1088,-2727,1098,-2725,1108,-2723,1117,-2720,1127,-2718,1137,-2716,1147,-2714,1156,-2711],"water":[[[-4322,-3707,-4240,-3769,-3962,-3883,-3877,-3870,-3682,-3899,-3226,-3920,-2845,-3891,-2772,-3904,-2751,-3930,-2711,-3901,-2620,-3895,-2095,-3930,-2091,-3583,-2161,-3577,-2210,-3618,-2256,-3624,-2295,-3555,-2327,-3539,-2512,-3578,-3244,-3597,-3396,-3649,-3449,-3615,-3458,-3641,-3496,-3623,-3612,-3677,-3665,-3650,-3798,-3645,-3932,-3604,-4322,-3376],[-2240,-3757,-2223,-3743,-2202,-3761,-2216,-3772],[-2239,-3783,-2218,-3781,-2207,-3786,-2229,-3800],[-2416,-3745,-2465,-3738,-2381,-3716],[-4263,-3436,-4280,-3414,-4245,-3439]],[[-4322,1293,-4171,1297,-4128,1263,-4025,1089,-3950,1032,-3875,1016,-3713,1035,-3538,1131,-3414,1230,-3160,1265,-3084,1294,-2186,1957,-2113,1964,-2011,1904,-1973,1904,-1833,1946,-1718,1916,-1819,1953,-2007,1912,-2075,1965,-2104,1970,-2186,1960,-2676,1618,-3083,1299,-3457,1222,-3668,1066,-3766,1032,-3900,1026,-3975,1052,-4027,1104,-4135,1299,-4224,1324,-4322,1311]],[[-4171,2738,-4091,2551,-4044,2561,-4016,2539,-3812,2323,-3749,2344,-3773,2448,-3754,2480,-3794,2505,-3848,2601,-3882,2572,-3937,2597,-3931,2633,-3811,2717,-3788,2702,-3786,2661,-3676,2605,-3639,2816,-3658,2834,-3712,2819,-3727,2832,-3709,2864,-3929,2864,-3998,2799,-4059,2798,-4090,2768,-4112,2823]],[[-2095,-3930,-1742,-3939,-1548,-3988,-1144,-4119,-977,-4256,-828,-4312,-723,-4315,-722,-4264,-673,-4248,-634,-4259,-608,-4310,-452,-4281,-166,-4010,-137,-4014,-129,-3963,72,-3746,332,-3548,669,-3235,1139,-2914,1209,-2917,1246,-2869,1351,-2888,1586,-2830,1946,-2660,2150,-2460,2313,-2375,2336,-2346,2250,-2268,2325,-2185,2264,-2133,2006,-2387,1994,-2439,1918,-2510,1728,-2622,1679,-2624,1534,-2701,1379,-2712,1195,-2769,1096,-2764,985,-2799,887,-2898,514,-3166,108,-3398,19,-3499,-30,-3626,-93,-3678,-95,-3723,-142,-3724,-348,-3924,-563,-4028,-692,-4061,-751,-4030,-854,-4034,-879,-4016,-844,-4004,-853,-3981,-1047,-3891,-1396,-3685,-1817,-3570,-1944,-3547,-2078,-3572,-2091,-3583],[-996,-4192,-981,-4172,-977,-4173,-975,-4208],[-1797,-3912,-1888,-3906,-1851,-3880],[-1974,-3599,-1901,-3571,-1802,-3588,-1927,-3628],[-2075,-3577,-2000,-3578,-1988,-3602,-2023,-3614]],[[-2891,2120,-2868,2394,-2802,2473,-2748,2587,-2708,2864,-2765,2566,-2801,2490,-2888,2395,-2910,2127,-2934,2086,-3011,2038,-3014,2013,-2947,2045]],[[-3300,1448,-3413,1277,-3430,1231,-3303,1417,-3195,1710,-3215,1716]],[[2111,1785,2161,1717,2303,1708,2398,1660,2516,1651,2569,1591,2614,1649,2697,1628,2679,1502,2745,1534,2795,1640,2882,1673,2891,1705,2977,1757,3075,1779,3141,1756,3172,1795,3228,1811,3380,1779,3401,1736,3438,1775,3494,1766,3517,1668,3571,1635,3602,1565,3650,1595,3645,1545,3689,1504,3601,1232,3581,1017,3381,803,3348,799,3342,754,3297,725,3150,740,3073,767,3018,817,2970,821,2982,757,3027,698,3034,648,3009,624,3030,562,2956,533,2962,504,2923,466,2861,505,2845,481,2874,343,2855,279,2919,197,2908,160,2852,126,2840,41,2812,4,2866,-51,2853,-119,2793,-170,2772,-162,2790,-212,2838,-238,2776,-277,2754,-358,2662,-339,2694,-428,2791,-493,2844,-604,2780,-630,2732,-723,2762,-796,2813,-835,2788,-1073,2683,-1249,2668,-1440,2567,-1619,2464,-1688,2415,-1765,2271,-1736,2249,-1818,2334,-1927,2291,-2013,2227,-2036,2527,-2295,2548,-2134,2658,-1975,2971,-1632,3021,-1549,3094,-1338,3210,-1273,3399,-1328,3450,-1166,3436,-1121,3329,-1039,3355,-1003,3351,-929,3382,-900,3353,-824,3438,-854,3461,-816,3373,-607,3410,-625,3440,-589,3466,-650,3497,-664,3494,-553,3586,-592,3613,-634,3653,-636,3657,-579,3693,-605,3693,-473,3610,-486,3621,-445,3693,-394,3614,-398,3656,-354,3658,-320,3616,-337,3570,-322,3568,-382,3507,-420,3418,-367,3471,-257,3403,-234,3364,-250,3403,-157,3362,-133,3413,-39,3448,-44,3464,27,3504,-7,3534,73,3617,64,3624,110,3568,154,3537,229,3559,249,3641,228,3637,352,3693,385,3693,2008,3664,2069,3693,2141,3693,2375,3648,2370,3416,2254,3413,2209,3483,2146,3520,2012,3396,1982,3238,2004,3241,2122,3210,2157,2964,2056,2902,2072,2816,2135,2797,2017,2744,1998,2591,2048,2541,2149,2417,2227,2418,2187,2497,2117,2537,1916,2441,1869,2365,1864,2229,1924,2235,1851,2272,1811]]],"streets":[[-4322,-3756,-4250,-3608],[-4281,-3668,-4127,-3359,-4129,-3281],[-4315,-3998,-4316,-4375,-4299,-4418],[-4129,-3281,-4030,-3439,-4004,-3523,-3975,-3671],[-3987,-3610,-3871,-4210],[-3910,-4276,-4055,-4328],[-3861,-4258,-3821,-4424],[-4154,-4367,-4291,-4424],[-4299,-4418,-4180,-4372],[-4209,-4140,-4273,-4075,-4315,-3998],[-4071,-4321,-4209,-4140],[-4164,-3159,-3669,-3376],[-3730,-3349,-3398,-3493,-3137,-3500],[-4316,-2116,-4155,-2123],[-3368,-2178,-3694,-2155],[-3747,-2151,-3966,-2138],[-4225,-3189,-4129,-3281],[-4316,-55,-4322,-185],[-3930,-672,-3930,-277],[-3944,-1640,-4127,-1631],[-3967,-704,-4108,-702],[-4108,-702,-4322,-701],[-4127,-1631,-4322,-1623],[-3930,-277,-3933,-74],[-3737,-1648,-3944,-1640],[-3743,-706,-3896,-704],[-4190,-8,-3962,-6],[-3643,-705,-3682,-705,-3576,-705],[-3357,-1664,-3713,-1648],[-3774,1872,-3791,1742],[-3759,548,-3929,549],[-3623,1412,-3640,1400,-3557,1455],[-3931,827,-3868,823,-3813,844],[-3700,1608,-3621,1603,-3682,1607],[-3624,1318,-3651,1348,-3522,1205],[-3931,827,-4065,850],[-3791,1742,-3796,1614],[-3929,549,-4061,550],[-3896,1629,-4050,1711],[-4061,550,-4196,552],[-3759,548,-3650,548,-3692,548],[-3618,2728,-3708,2325],[-3618,2728,-3673,2495],[-3533,2864,-3610,2747],[-2051,-4276,-1740,-4239],[-1740,-4239,-1645,-4233,-1357,-4293,-1200,-4247,-1101,-4241,-902,-4334,-592,-4343],[-2768,-4312,-2494,-4281,-2376,-4326,-2295,-4334,-2051,-4276],[-3100,-4399,-2894,-4345],[-2231,-3126,-2005,-3117],[-2127,-3367,-2446,-3449],[-1774,-3294,-1990,-3360],[-3025,-2496,-3041,-2372,-3098,-2198],[-3025,-2496,-2812,-2488],[-1946,-2180,-1937,-2465],[-1937,-2465,-1932,-2755],[-2646,-3416,-2649,-3139],[-2446,-3449,-2646,-3416],[-2446,-3449,-2454,-3134],[-2649,-3139,-2454,-3134],[-2005,-3117,-1985,-3302],[-2568,-2482,-2340,-2476],[-2454,-3134,-2465,-2954],[-2454,-3134,-2231,-3126],[-1536,-3339,-1665,-3293,-1743,-3287],[-2983,-3459,-2912,-3442,-2541,-3524,-2238,-3488,-2180,-3463],[-3137,-3500,-2983,-3459],[-2961,-2977,-2465,-2954],[-2908,-3150,-2649,-3139],[-3368,-2178,-3355,-2016],[-3140,-2194,-3368,-2178],[-1707,-2750,-1932,-2755],[-1556,-2746,-1768,-2751],[-2340,-2476,-1937,-2465],[-1937,-2465,-1704,-2461],[-1766,-2462,-1562,-2458],[-2961,-2977,-2993,-2779],[-3261,-1731,-3275,-1688,-3112,-2157],[-2646,-3416,-2849,-3304,-2908,-3150],[-2812,-2488,-2568,-2482],[-2340,-2476,-2340,-2763],[-2465,-2954,-2581,-2771],[-2224,-3338,-2231,-3126],[-1932,-2755,-2340,-2763],[-2581,-2771,-2993,-2779],[-2340,-2763,-2581,-2771],[-2993,-2779,-3025,-2496],[-3537,-4,-3408,0],[-3351,-277,-3355,-46],[-2844,-705,-3081,-709],[-1816,-578,-1829,-687,-1930,-706],[-1809,-101,-1815,-464],[-2843,-582,-2844,-705],[-2721,-707,-2844,-705],[-2257,2,-2379,2],[-2407,-281,-2392,-117],[-1973,3,-2098,3],[-2134,3,-2257,2],[-2863,1,-2854,-171],[-3283,-1,-3154,-3],[-1805,264,-1805,69],[-3412,-709,-3576,-705],[-3416,-1084,-3368,-757],[-1969,-706,-2138,-706],[-3354,50,-3353,279],[-2489,-707,-2704,-707],[-3283,-1667,-3415,-1249,-3416,-1084],[-2424,-707,-2424,-579],[-2854,-171,-3038,-92],[-3018,1324,-3124,1264],[-2357,306,-2343,456],[-2019,2023,-1885,2002],[-2377,1657,-2428,1783],[-1993,506,-1859,502],[-3473,1168,-3384,1072],[-2335,519,-2134,511],[-1696,1891,-1726,1411],[-2766,762,-2796,599],[-1752,1975,-1886,1995],[-3352,710,-3351,854],[-2528,1708,-2628,1627],[-2492,524,-2335,519],[-2366,2008,-2205,2042],[-2970,1121,-2846,1106],[-1754,1124,-1735,1348],[-1688,2017,-1677,2188,-1679,2150],[-1773,852,-1755,1098],[-1661,1888,-1696,1891,-1572,1884,-1526,1863,-1430,1667,-1320,1575,-1171,1585],[-2526,1983,-2672,1984],[-2134,511,-1993,506],[-1676,2211,-1677,2188,-1663,2395],[-2328,615,-2314,844],[-2863,2223,-2866,2189,-2858,2293],[-2773,1675,-2651,1723],[-3345,854,-3346,725],[-2859,1993,-2731,1990],[-2563,1073,-2413,1077],[-2730,1201,-2714,1070],[-2050,1087,-1755,1098],[-2651,1723,-2511,1779],[-1790,610,-1778,734],[-1799,438,-1805,303],[-3456,2856,-3310,2581],[-2496,2842,-2377,2834],[-2920,2619,-2870,2500],[-1685,2222,-1677,2345],[-1970,2806,-1848,2800],[-1669,2467,-1661,2600],[-1848,2800,-1652,2791],[-1655,2529,-1657,2492,-1642,2732],[-1677,2345,-1669,2467],[-2415,2232,-2372,2457],[-3310,2581,-3251,2466],[-1653,2732,-1661,2600,-1649,2791],[-21,-4394,-155,-4324],[-537,-4337,-402,-4282,-96,-3987],[-146,-3659,-194,-3561,-206,-3473],[19,-3856,-113,-3704],[-155,-4324,-277,-4312],[236,-3654,648,-3283,1104,-2998,1230,-2952],[-277,-4312,-538,-4351],[-96,-3987,19,-3856],[19,-3856,210,-3688],[19,-3856,201,-4278],[-1556,-2746,-1536,-3339],[-1029,-2736,-1023,-2960],[-259,-3317,-304,-2994,-367,-2889],[-265,-3468,-408,-3434,-540,-3451],[-109,-2736,-121,-2757,-197,-2785,-169,-2945,-189,-3046],[-1029,-2608,-1029,-2736],[-1562,-2458,-1434,-2454],[-1257,-2740,-1556,-2746],[-1256,-2965,-1257,-2740],[-1033,-2736,-1257,-2740],[-1256,-2965,-1031,-2962],[-876,-3516,-1016,-3510],[-1386,-2454,-1031,-2451],[-1562,-2458,-1556,-2746],[-540,-3451,-756,-3492],[-926,-2446,-928,-2602,-1029,-2608],[-1245,-3454,-1256,-2965],[-1016,-3510,-1245,-3454],[-1245,-3454,-1323,-3436,-1536,-3339],[-1031,-2451,-1032,-2266],[-1031,-2451,-1029,-2608],[-1023,-2960,-1016,-3510],[243,-3266,92,-3368,-206,-3473],[856,-2834,578,-3061,182,-3307],[-265,-3468,-243,-3393,-259,-3317],[-1087,1873,-1265,1900],[-692,1772,-821,1828],[-1642,1967,-1312,1907],[-204,1459,-260,1534,-368,1605],[-129,1284,-192,1431],[-679,1673,-738,1667,-856,1565],[-1312,1907,-1639,1958],[-559,1705,-692,1772],[-821,1828,-1033,1864],[248,1248,112,1208],[394,1297,248,1248],[-396,1620,-548,1699],[-1207,666,-670,983],[-548,1699,-679,1673],[-881,1562,-1017,1550],[-608,1010,-142,1195],[1190,-2702,1318,-2664],[1858,-2266,1938,-2166],[1938,-2166,1984,-2083,2065,-2043,2080,-2011,2043,-1778],[1978,-1725,1978,-1708,1986,-1696,2056,-1633,2163,-1670],[2207,-1683,2373,-1695,2423,-1637,2514,-1592,2544,-1495,2472,-1428,2452,-1329,2473,-1258,2431,-1217,2429,-1154,2481,-1133,2658,-1166,2740,-1102,2762,-872,2713,-818,2702,-775,2627,-718,2688,-607,2733,-576,2734,-531,2700,-482,2620,-473,2600,-413,2614,-294,2708,-149],[1230,-2952,1605,-2886,1905,-2777,2152,-2654],[2180,-2559,2256,-2492,2293,-2469,2435,-2440,2492,-2398,2568,-2301,2611,-2098,2896,-1769],[2896,-1769,3047,-1581,3104,-1379,3148,-1335,3223,-1324,3402,-1399],[1318,-2664,1683,-2515,1694,-2470,1617,-2348,1625,-2301],[1166,-2709,964,-2760,856,-2834],[1625,-2301,1734,-2304,1858,-2266],[2188,1418,2098,1332,2068,1326,1972,1396,1907,1392,1860,1421,1767,1380,1681,1438,1518,1445,1387,1489,1311,1541],[2639,1157,2523,1196,2439,1281,2246,1412],[1286,1613,1321,1673,1380,1654],[1380,1654,1446,1580,1525,1593,1614,1572,1776,1656,1847,1669,2098,1830,2194,1838],[2196,1851,2167,2003,2206,2036],[2229,2029,2285,1949,2382,1898,2507,1919,2527,1948,2479,2108],[2460,2126,2396,2211,2387,2286,2409,2305,2439,2292,2469,2231,2581,2160],[2581,2160,2624,2075,2719,2076,2755,2124],[2756,2164,2759,2174,2775,2216,2781,2226,2811,2233,2870,2138],[2870,2138,2901,2116,2985,2113,3066,2156],[3066,2156,3126,2221,3225,2283,3270,2292,3351,2270,3410,2329,3526,2374,3571,2496,3693,2582],[1241,1540,1148,1472,878,1464,418,1304],[1286,1613,1308,1693,1372,1720,1441,1794,1541,1839,1578,1941,1672,1992,1721,2080,1700,2130],[1668,2154,1611,2212,1448,2345,1399,2411,1393,2480,1494,2595,1543,2589,1655,2516,1878,2604,1985,2591,1993,2627,1950,2766,1956,2864],[2764,214,2650,347,2656,462,2601,582],[3402,-1399,3491,-1132,3482,-1094,3436,-1074],[3497,-823,3500,-773,3591,-681,3693,-680],[2708,-149,2754,-57,2752,-14],[3382,-1004,3378,-938,3431,-897],[2752,-14,2757,141],[2665,932,2639,1157],[2617,700,2690,713,2789,770,2791,825,2768,878,2665,932],[2601,582,2564,662,2617,700]]}'),bg=JSON.parse('{"length":20440,"stops":[[0,"탄금호 조정경기장","중앙탑길"],[850,"중앙탑사적공원","충주박물관"],[2190,"청금로","남한강 물길"],[4860,"탄금교","강변 자전거길"],[6070,"탄금대교","아치교"],[8240,"서부순환대로","고가도로"],[11440,"오석리","김생로"],[16880,"조정지댐","댐 위의 길"]],"locations":[[127.86028,37.02493],[127.86453,37.01808],[127.86947,37.00746],[127.88602,36.98925],[127.89335,36.98709],[127.88349,36.99076],[127.88836,37.00703],[127.86787,37.04207]],"origin":[278000,491000],"path":[-1449,-1125,-1445,-1116,-1441,-1107,-1436,-1098,-1432,-1090,-1427,-1081,-1423,-1072,-1418,-1063,-1414,-1054,-1409,-1045,-1405,-1036,-1400,-1027,-1396,-1018,-1391,-1009,-1387,-1000,-1382,-991,-1378,-983,-1373,-974,-1368,-965,-1363,-956,-1359,-947,-1354,-938,-1349,-930,-1345,-921,-1340,-912,-1335,-903,-1330,-894,-1326,-886,-1321,-877,-1316,-868,-1311,-859,-1307,-850,-1302,-841,-1298,-833,-1293,-824,-1288,-815,-1284,-806,-1279,-797,-1275,-788,-1270,-779,-1266,-770,-1261,-761,-1257,-752,-1252,-743,-1248,-734,-1243,-725,-1239,-716,-1235,-707,-1231,-698,-1226,-689,-1222,-680,-1218,-671,-1213,-662,-1208,-654,-1204,-645,-1199,-636,-1195,-627,-1190,-618,-1185,-609,-1180,-600,-1175,-592,-1170,-584,-1165,-575,-1159,-566,-1154,-558,-1150,-549,-1145,-540,-1140,-531,-1135,-523,-1131,-514,-1126,-505,-1121,-496,-1117,-487,-1112,-478,-1107,-470,-1103,-461,-1098,-452,-1094,-443,-1089,-434,-1084,-425,-1080,-416,-1076,-407,-1073,-398,-1070,-388,-1067,-378,-1064,-369,-1062,-359,-1061,-349,-1059,-339,-1058,-329,-1057,-319,-1057,-309,-1056,-299,-1055,-289,-1054,-279,-1053,-269,-1053,-259,-1052,-250,-1051,-240,-1050,-230,-1049,-220,-1047,-210,-1045,-200,-1043,-190,-1040,-181,-1037,-171,-1034,-162,-1030,-152,-1026,-143,-1022,-134,-1017,-125,-1013,-116,-1008,-108,-1002,-99,-997,-91,-991,-83,-984,-76,-977,-68,-971,-61,-964,-54,-957,-47,-949,-40,-941,-34,-934,-27,-926,-21,-918,-15,-910,-9,-902,-2,-895,4,-887,10,-880,17,-873,25,-866,32,-860,40,-854,48,-848,56,-843,64,-837,73,-832,81,-829,91,-826,100,-823,110,-821,120,-819,130,-816,139,-814,149,-813,159,-813,169,-812,179,-812,189,-813,199,-813,209,-813,219,-813,229,-813,239,-813,249,-814,259,-814,269,-814,279,-814,289,-815,299,-815,309,-816,319,-816,329,-817,339,-817,349,-818,359,-818,369,-819,379,-819,389,-820,399,-820,409,-821,419,-821,429,-822,439,-822,449,-822,459,-822,469,-822,479,-822,489,-822,499,-822,509,-822,519,-821,529,-821,539,-819,549,-817,558,-814,568,-811,577,-808,587,-804,596,-801,606,-797,615,-793,624,-789,633,-785,642,-780,651,-775,660,-769,668,-764,676,-758,684,-751,692,-745,700,-739,707,-732,715,-725,722,-718,729,-710,736,-703,742,-695,749,-688,755,-680,761,-672,767,-664,773,-655,779,-647,784,-639,790,-630,795,-622,801,-613,806,-605,812,-597,817,-589,823,-581,829,-573,835,-565,841,-557,847,-549,853,-541,859,-533,865,-526,873,-520,880,-513,888,-506,895,-500,903,-493,910,-487,918,-481,926,-475,934,-469,942,-463,950,-457,958,-452,966,-446,974,-439,982,-432,990,-425,997,-418,1004,-411,1011,-404,1018,-397,1025,-390,1032,-383,1039,-375,1046,-368,1053,-361,1060,-354,1067,-347,1074,-340,1081,-333,1089,-326,1096,-319,1103,-312,1110,-305,1117,-298,1124,-291,1131,-284,1138,-277,1145,-270,1153,-264,1160,-257,1167,-250,1175,-243,1182,-236,1189,-229,1196,-223,1204,-217,1212,-212,1221,-208,1230,-204,1239,-202,1249,-199,1259,-197,1269,-196,1278,-194,1288,-192,1298,-191,1308,-189,1318,-188,1328,-186,1338,-185,1348,-184,1358,-183,1367,-182,1377,-181,1387,-181,1397,-182,1407,-183,1417,-185,1427,-188,1437,-190,1446,-193,1456,-195,1466,-197,1476,-199,1486,-201,1495,-203,1505,-204,1515,-205,1525,-205,1535,-205,1545,-204,1555,-203,1565,-200,1575,-197,1584,-193,1593,-189,1602,-184,1611,-180,1620,-175,1629,-171,1638,-166,1647,-162,1656,-157,1665,-154,1674,-150,1683,-146,1693,-143,1702,-140,1712,-137,1721,-134,1731,-131,1740,-128,1750,-124,1759,-121,1768,-117,1778,-112,1787,-108,1795,-102,1804,-96,1812,-90,1819,-83,1827,-77,1834,-70,1842,-63,1849,-56,1856,-49,1863,-42,1871,-35,1878,-28,1885,-22,1892,-15,1900,-8,1907,0,1913,8,1919,16,1925,25,1930,33,1936,42,1941,50,1945,59,1950,69,1954,78,1958,87,1961,97,1964,106,1967,116,1970,126,1972,135,1975,145,1978,154,1981,164,1984,172,1989,180,1995,187,2002,193,2011,197,2020,201,2029,203,2039,206,2048,209,2058,213,2067,219,2075,225,2083,233,2089,241,2095,249,2101,257,2107,265,2113,273,2119,281,2125,289,2131,297,2137,305,2144,312,2150,320,2156,327,2163,334,2171,341,2178,348,2185,354,2193,360,2201,366,2209,372,2217,378,2225,383,2233,388,2242,393,2251,399,2259,403,2268,408,2277,413,2286,418,2294,422,2303,427,2312,432,2321,438,2329,443,2337,449,2345,455,2353,462,2361,469,2368,476,2375,483,2382,491,2388,499,2395,506,2401,514,2408,522,2414,529,2420,537,2427,545,2433,553,2439,560,2445,568,2452,576,2458,584,2464,592,2469,601,2474,610,2480,618,2484,627,2489,636,2494,645,2499,654,2503,663,2508,671,2512,680,2517,689,2521,698,2526,707,2531,716,2536,724,2541,733,2546,741,2552,749,2557,757,2563,765,2569,773,2576,781,2582,789,2588,796,2594,804,2601,812,2607,820,2613,828,2619,836,2625,844,2631,851,2638,858,2646,863,2654,866,2664,867,2674,866,2684,866,2694,865,2704,865,2714,865,2724,866,2734,867,2744,868,2753,869,2763,871,2773,872,2783,874,2793,875,2803,878,2813,882,2822,886,2831,891,2840,896,2848,903,2855,911,2862,919,2867,928,2872,937,2877,946,2880,956,2883,966,2884,976,2885,986,2885,996,2886,1006,2886,1016,2886,1026,2887,1036,2887,1046,2887,1056,2888,1066,2888,1076,2888,1086,2888,1096,2889,1106,2889,1115,2889,1125,2890,1135,2890,1145,2890,1155,2891,1165,2891,1175,2891,1185,2892,1195,2892,1205,2892,1215,2893,1225,2893,1235,2893,1245,2894,1255,2894,1265,2895,1275,2895,1285,2895,1295,2896,1305,2896,1315,2896,1325,2897,1335,2897,1345,2897,1355,2898,1365,2898,1375,2899,1385,2899,1395,2900,1405,2900,1415,2901,1425,2901,1435,2902,1445,2902,1455,2903,1465,2903,1475,2903,1485,2904,1495,2904,1505,2905,1515,2906,1525,2908,1535,2909,1545,2912,1554,2914,1563,2918,1572,2924,1580,2930,1587,2937,1593,2945,1598,2953,1603,2962,1608,2971,1612,2980,1617,2988,1622,2997,1626,3006,1631,3015,1635,3024,1640,3033,1645,3042,1650,3050,1655,3059,1660,3067,1665,3076,1670,3085,1675,3093,1680,3102,1685,3111,1689,3120,1693,3129,1696,3139,1695,3149,1691,3158,1684,3164,1674,3166,1664,3165,1654,3162,1646,3157,1637,3152,1629,3147,1620,3141,1613,3135,1605,3129,1597,3122,1590,3115,1583,3108,1576,3101,1569,3094,1562,3087,1556,3079,1550,3071,1544,3063,1538,3055,1532,3046,1527,3038,1521,3030,1515,3022,1510,3014,1504,3005,1498,2997,1492,2989,1486,2981,1480,2973,1474,2965,1468,2957,1462,2950,1455,2942,1448,2935,1441,2928,1434,2921,1427,2914,1419,2908,1411,2901,1404,2895,1396,2889,1388,2882,1380,2877,1372,2871,1363,2865,1355,2860,1346,2854,1338,2850,1329,2845,1320,2840,1311,2836,1302,2832,1293,2828,1284,2824,1274,2820,1265,2816,1256,2813,1246,2809,1237,2806,1228,2802,1218,2799,1209,2795,1199,2792,1190,2789,1181,2785,1171,2781,1162,2778,1153,2774,1143,2771,1134,2767,1125,2764,1115,2760,1106,2756,1097,2753,1087,2749,1078,2746,1069,2742,1059,2739,1050,2736,1040,2732,1031,2729,1022,2725,1012,2722,1003,2718,993,2715,984,2711,975,2708,965,2704,956,2701,947,2697,937,2694,928,2690,919,2686,910,2682,900,2678,891,2674,882,2670,873,2666,864,2661,855,2657,847,2652,838,2646,830,2641,822,2635,814,2629,806,2623,798,2617,790,2611,782,2605,774,2599,766,2592,758,2586,750,2580,742,2574,734,2569,726,2563,717,2558,709,2552,700,2547,691,2542,683,2538,674,2533,665,2529,656,2525,647,2521,637,2516,628,2512,619,2508,610,2504,601,2501,591,2498,581,2497,572,2500,563,2505,556,2512,551,2521,546,2530,542,2539,537,2548,533,2556,528,2565,523,2574,517,2582,512,2591,507,2599,501,2607,495,2616,489,2623,483,2631,476,2639,470,2647,464,2655,458,2662,452,2670,447,2679,442,2688,438,2697,433,2706,429,2715,426,2724,422,2734,419,2743,416,2753,413,2762,411,2772,409,2782,407,2792,406,2801,405,2811,404,2821,403,2831,402,2841,401,2851,400,2861,399,2871,399,2881,398,2891,399,2901,401,2911,405,2920,408,2929,412,2939,416,2948,421,2957,426,2965,432,2973,440,2980,447,2986,455,2993,463,2998,472,3003,481,3007,491,3010,500,3013,510,3016,520,3018,530,3018,539,3015,547,3009,553,3001,556,2992,558,2982,560,2972,561,2962,562,2952,563,2942,564,2932,566,2922,567,2912,568,2902,569,2892,570,2883,572,2873,574,2863,576,2853,579,2844,582,2834,585,2824,587,2815,590,2805,593,2796,596,2786,600,2777,604,2768,608,2759,612,2749,616,2740,619,2731,620,2721,622,2711,624,2701,627,2692,631,2682,635,2673,640,2665,646,2656,651,2648,656,2639,662,2631,667,2623,673,2614,678,2606,684,2597,689,2589,695,2581,700,2572,705,2564,711,2555,716,2547,721,2539,727,2530,732,2522,738,2513,743,2505,748,2496,754,2488,759,2480,765,2471,770,2463,776,2455,781,2446,787,2438,792,2429,798,2421,803,2413,808,2404,814,2396,819,2387,824,2379,830,2370,835,2362,840,2354,846,2345,851,2337,856,2328,862,2320,867,2311,872,2303,878,2294,883,2286,888,2277,894,2269,899,2260,904,2252,910,2244,915,2235,920,2227,926,2218,931,2210,936,2201,942,2193,947,2184,952,2176,957,2167,963,2159,968,2150,973,2142,978,2133,984,2125,989,2116,995,2108,1000,2100,1006,2091,1011,2083,1017,2075,1022,2066,1028,2058,1033,2049,1038,2041,1044,2033,1049,2024,1055,2016,1060,2007,1066,1999,1071,1991,1076,1982,1082,1974,1087,1965,1093,1957,1098,1949,1103,1940,1109,1932,1114,1923,1120,1915,1125,1907,1130,1898,1136,1890,1141,1881,1147,1873,1152,1864,1157,1856,1163,1848,1168,1839,1174,1831,1179,1822,1184,1814,1190,1806,1195,1797,1201,1789,1206,1780,1211,1772,1217,1763,1222,1755,1227,1746,1233,1738,1239,1731,1246,1723,1253,1715,1259,1708,1266,1700,1272,1693,1279,1686,1286,1678,1292,1671,1299,1663,1306,1656,1313,1648,1320,1641,1327,1634,1334,1628,1341,1621,1349,1614,1356,1608,1364,1601,1372,1595,1379,1588,1387,1582,1395,1576,1403,1570,1411,1564,1419,1557,1427,1552,1435,1546,1444,1541,1452,1536,1461,1531,1470,1525,1478,1520,1487,1515,1495,1510,1504,1505,1513,1500,1521,1495,1530,1490,1539,1485,1547,1480,1556,1475,1565,1470,1573,1465,1582,1460,1591,1456,1600,1452,1609,1447,1618,1443,1627,1439,1636,1435,1646,1431,1655,1428,1664,1424,1674,1421,1683,1418,1693,1416,1703,1414,1713,1414,1723,1413,1733,1412,1743,1410,1753,1409,1762,1407,1772,1405,1782,1404,1792,1402,1802,1401,1812,1400,1822,1399,1832,1398,1842,1397,1852,1396,1862,1396,1872,1395,1882,1395,1892,1394,1902,1394,1912,1393,1922,1393,1932,1393,1942,1392,1952,1392,1962,1392,1972,1391,1982,1390,1991,1388,2000,1384,2007,1377,2012,1368,2014,1358,2014,1348,2014,1338,2013,1328,2012,1318,2012,1308,2011,1298,2010,1288,2008,1278,2005,1269,2000,1260,1992,1254,1983,1250,1973,1248,1963,1249,1954,1250,1944,1251,1934,1251,1924,1252,1914,1252,1904,1252,1894,1252,1884,1251,1874,1250,1864,1249,1854,1248,1844,1246,1834,1244,1824,1241,1815,1239,1805,1237,1795,1236,1785,1234,1775,1233,1765,1233,1755,1234,1745,1234,1735,1235,1725,1237,1716,1239,1706,1242,1696,1244,1687,1247,1677,1250,1668,1253,1658,1256,1649,1259,1639,1261,1629,1263,1619,1264,1609,1264,1599,1263,1589,1262,1579,1260,1570,1258,1560,1256,1550,1253,1541,1249,1532,1245,1523,1241,1514,1237,1504,1233,1495,1229,1486,1225,1477,1221,1468,1216,1459,1212,1450,1208,1441,1204,1432,1200,1423,1196,1413,1192,1404,1188,1394,1185,1386,1181,1378,1174,1373,1165,1368,1157,1363,1148,1358,1140,1352,1132,1345,1124,1338,1117,1331,1111,1323,1104,1316,1097,1308,1090,1301,1083,1294,1077,1286,1070,1279,1063,1271,1057,1264,1050,1256,1044,1249,1037,1241,1030,1234,1024,1226,1017,1219,1010,1212,1004,1204,997,1197,990,1189,983,1182,977,1175,970,1167,963,1160,956,1153,949,1147,941,1140,934,1134,926,1128,918,1122,910,1116,902,1111,893,1105,885,1099,877,1093,869,1088,860,1082,852,1075,845,1068,838,1060,833,1051,827,1042,823,1033,818,1024,814,1015,810,1006,805,997,801,988,796,979,792,970,788,961,783,952,779,943,775,934,770,925,766,916,762,907,757,898,753,889,749,880,744,871,740,862,736,853,731,844,727,835,723,826,718,817,714,809,709,800,704,792,697,785,691,777,684,770,677,764,669,758,661,753,653,748,644,744,635,739,626,734,618,730,608,726,599,722,590,718,581,713,572,708,564,701,556,694,549,686,543,678,538,669,534,660,529,650,525,641,522,632,518,623,514,613,510,604,507,595,503,585,499,576,496,567,492,558,488,548,484,539,481,530,477,520,473,511,470,502,466,493,462,483,459,474,455,465,452,455,448,445,446,436,444,426,442,416,442,406,443,396,445,386,447,377,450,367,453,357,456,348,459,338,462,329,465,319,468,310,471,300,473,290,476,281,478,271,479,261,479,251,478,241,477,231,475,221,473,211,471,202,469,192,467,182,464,173,461,163,458,154,454,145,450,136,446,127,440,119,435,111,429,104,422,97,414,91,406,86,398,81,389,77,380,73,371,69,362,66,352,62,343,59,333,55,324,52,315,48,305,44,296,41,287,36,278,32,269,28,260,24,251,19,242,15,233,11,224,6,215,2,206,-3,197,-7,188,-12,179,-17,170,-21,161,-26,152,-30,143,-35,135,-40,126,-44,117,-49,108,-53,99,-58,90,-63,81,-67,73,-72,64,-77,55,-81,46,-86,37,-91,28,-95,19,-100,11,-105,2,-109,-7,-114,-16,-118,-25,-122,-34,-125,-44,-129,-53,-134,-62,-138,-71,-142,-80,-146,-89,-149,-99,-153,-108,-156,-118,-159,-127,-162,-137,-165,-146,-168,-156,-171,-165,-174,-175,-177,-184,-181,-194,-184,-203,-187,-213,-190,-222,-193,-231,-197,-241,-200,-250,-203,-260,-206,-269,-209,-279,-212,-288,-215,-298,-218,-307,-221,-317,-224,-327,-226,-337,-226,-346,-226,-356,-223,-366,-219,-375,-215,-384,-210,-393,-205,-402,-200,-410,-195,-419,-190,-427,-185,-436,-180,-445,-175,-453,-170,-462,-165,-471,-160,-479,-155,-488,-150,-497,-146,-506,-143,-516,-141,-525,-140,-535,-139,-545,-140,-555,-141,-565,-142,-575,-143,-585,-144,-595,-145,-605,-145,-615,-146,-625,-145,-635,-145,-645,-145,-655,-143,-665,-142,-675,-139,-684,-137,-694,-134,-704,-131,-713,-129,-723,-126,-732,-123,-742,-120,-752,-117,-761,-114,-771,-112,-780,-109,-790,-107,-800,-105,-809,-102,-819,-100,-829,-97,-839,-95,-848,-92,-858,-90,-868,-87,-877,-85,-887,-82,-897,-79,-906,-76,-916,-73,-925,-70,-935,-67,-944,-64,-954,-61,-963,-58,-973,-55,-982,-52,-992,-49,-1001,-46,-1011,-43,-1020,-40,-1030,-36,-1039,-33,-1049,-30,-1059,-27,-1068,-24,-1078,-21,-1087,-18,-1097,-15,-1106,-12,-1116,-9,-1125,-6,-1135,-3,-1144,1,-1154,4,-1163,7,-1173,10,-1182,13,-1191,17,-1201,20,-1210,23,-1220,26,-1229,30,-1239,33,-1248,36,-1258,38,-1267,41,-1277,44,-1287,46,-1296,49,-1306,51,-1316,54,-1325,57,-1335,59,-1345,62,-1354,65,-1364,67,-1374,70,-1383,72,-1393,75,-1402,78,-1412,81,-1422,85,-1431,88,-1440,91,-1450,94,-1459,97,-1469,101,-1478,104,-1488,107,-1497,110,-1507,113,-1516,114,-1526,116,-1536,116,-1546,117,-1556,117,-1566,116,-1576,116,-1586,115,-1596,115,-1606,114,-1616,113,-1626,112,-1636,111,-1646,110,-1656,109,-1666,108,-1676,108,-1686,107,-1696,106,-1706,105,-1716,104,-1726,102,-1735,100,-1745,98,-1755,95,-1765,91,-1774,87,-1783,81,-1791,76,-1799,70,-1808,64,-1816,58,-1824,53,-1832,47,-1840,41,-1848,34,-1856,27,-1863,20,-1870,12,-1875,3,-1880,-6,-1884,-15,-1889,-24,-1893,-33,-1898,-42,-1903,-51,-1907,-60,-1912,-69,-1916,-77,-1921,-86,-1925,-95,-1930,-104,-1934,-113,-1939,-122,-1943,-131,-1948,-140,-1952,-149,-1957,-158,-1961,-167,-1966,-176,-1970,-185,-1975,-194,-1979,-203,-1983,-212,-1987,-222,-1990,-231,-1993,-241,-1995,-251,-1997,-261,-1999,-270,-2001,-280,-2002,-290,-2004,-300,-2006,-310,-2008,-320,-2009,-329,-2011,-339,-2013,-349,-2015,-359,-2017,-369,-2018,-379,-2020,-388,-2022,-398,-2024,-408,-2026,-418,-2028,-428,-2029,-438,-2031,-447,-2033,-457,-2035,-467,-2037,-477,-2039,-487,-2041,-496,-2044,-506,-2047,-515,-2050,-525,-2053,-534,-2056,-544,-2059,-553,-2062,-563,-2065,-572,-2069,-582,-2072,-591,-2075,-601,-2079,-610,-2082,-619,-2085,-629,-2088,-638,-2092,-648,-2096,-657,-2100,-665,-2105,-673,-2112,-680,-2118,-687,-2126,-694,-2133,-701,-2140,-708,-2147,-715,-2154,-722,-2161,-729,-2168,-736,-2175,-743,-2183,-750,-2190,-757,-2197,-765,-2204,-772,-2210,-780,-2216,-788,-2222,-796,-2228,-804,-2234,-813,-2240,-821,-2245,-829,-2251,-837,-2257,-846,-2262,-854,-2268,-862,-2274,-870,-2279,-879,-2285,-887,-2290,-895,-2296,-903,-2302,-911,-2308,-920,-2313,-928,-2319,-936,-2325,-944,-2331,-952,-2337,-959,-2344,-965,-2352,-970,-2360,-974,-2370,-976,-2379,-978,-2389,-979,-2399,-980,-2409,-980,-2419,-980,-2429,-978,-2439,-975,-2448,-969,-2457,-963,-2464,-956,-2472,-950,-2479,-943,-2487,-936,-2494,-930,-2502,-923,-2509,-917,-2517,-910,-2524,-903,-2532,-897,-2539,-890,-2546,-883,-2554,-876,-2561,-869,-2569,-863,-2576,-858,-2585,-853,-2593,-848,-2602,-844,-2612,-841,-2621,-838,-2630,-835,-2640,-832,-2650,-830,-2659,-827,-2669,-825,-2679,-822,-2688,-819,-2698,-817,-2708,-814,-2717,-812,-2727,-811,-2737,-810,-2747,-812,-2757,-814,-2766,-817,-2776,-821,-2785,-826,-2794,-830,-2803,-834,-2812,-837,-2822,-839,-2832,-840,-2842,-841,-2852,-841,-2862,-840,-2872,-839,-2881,-837,-2891,-834,-2901,-832,-2911,-829,-2920,-826,-2930,-823,-2939,-819,-2949,-816,-2958,-813,-2968,-810,-2977,-807,-2987,-804,-2996,-801,-3006,-797,-3015,-794,-3025,-791,-3034,-788,-3044,-783,-3052,-777,-3060,-771,-3068,-764,-3075,-757,-3083,-751,-3090,-744,-3098,-738,-3106,-735,-3115,-734,-3125,-736,-3135,-741,-3144,-747,-3152,-753,-3160,-760,-3167,-766,-3175,-773,-3182,-779,-3190,-785,-3198,-792,-3206,-798,-3213,-805,-3221,-811,-3229,-817,-3236,-824,-3244,-830,-3252,-837,-3259,-843,-3267,-849,-3275,-856,-3282,-862,-3290,-869,-3298,-875,-3305,-881,-3313,-888,-3321,-894,-3328,-900,-3336,-907,-3344,-913,-3352,-920,-3359,-926,-3367,-932,-3375,-939,-3382,-945,-3390,-951,-3398,-958,-3406,-964,-3413,-971,-3421,-977,-3429,-983,-3436,-990,-3444,-996,-3452,-1002,-3460,-1009,-3467,-1016,-3474,-1025,-3479,-1035,-3481,-1045,-3481,-1054,-3477,-1062,-3471,-1069,-3464,-1075,-3456,-1082,-3448,-1088,-3441,-1095,-3433,-1101,-3426,-1108,-3418,-1115,-3411,-1121,-3404,-1128,-3396,-1135,-3389,-1141,-3381,-1148,-3374,-1155,-3366,-1161,-3359,-1169,-3352,-1177,-3346,-1184,-3340,-1192,-3334,-1200,-3327,-1208,-3321,-1216,-3315,-1224,-3309,-1232,-3303,-1239,-3296,-1247,-3290,-1255,-3284,-1263,-3278,-1270,-3271,-1277,-3264,-1284,-3257,-1291,-3249,-1298,-3242,-1305,-3235,-1311,-3227,-1318,-3220,-1325,-3213,-1332,-3205,-1338,-3198,-1345,-3190,-1352,-3183,-1358,-3175,-1364,-3167,-1369,-3159,-1375,-3151,-1381,-3142,-1387,-3134,-1393,-3126,-1398,-3118,-1404,-3110,-1410,-3101,-1416,-3093,-1422,-3086,-1429,-3078,-1435,-3071,-1442,-3063,-1449,-3056,-1457,-3050,-1465,-3045,-1474,-3040,-1483,-3036,-1492,-3032,-1501,-3027,-1508,-3020,-1514,-3012,-1518,-3003,-1522,-2994,-1524,-2984,-1527,-2974,-1529,-2964,-1531,-2955,-1535,-2945,-1540,-2937,-1547,-2930,-1555,-2923,-1562,-2917,-1568,-2909,-1573,-2900,-1578,-2891,-1582,-2882,-1586,-2873,-1590,-2864,-1596,-2855,-1602,-2848,-1609,-2840,-1616,-2833,-1622,-2826,-1629,-2819,-1636,-2811,-1643,-2804,-1650,-2797,-1657,-2790,-1664,-2783,-1672,-2776,-1680,-2770,-1688,-2764,-1696,-2758,-1704,-2752,-1712,-2747,-1720,-2741,-1729,-2737,-1738,-2732,-1747,-2728,-1756,-2722,-1763,-2716,-1771,-2710,-1778,-2703,-1786,-2696,-1793,-2690,-1802,-2684,-1811,-2680,-1820,-2676,-1830,-2674,-1840,-2672,-1849,-2671,-1859,-2669,-1869,-2667,-1879,-2666,-1889,-2664,-1899,-2663,-1909,-2662,-1919,-2660,-1928,-2658,-1938,-2654,-1945,-2648,-1952,-2640,-1957,-2631,-1960,-2622,-1961,-2612,-1962,-2602,-1962,-2592,-1960,-2582,-1958,-2572,-1954,-2563,-1951,-2553,-1948,-2544,-1944,-2535,-1940,-2526,-1935,-2517,-1931,-2508,-1926,-2499,-1922,-2490,-1918,-2481,-1913,-2472,-1910,-2462,-1908,-2453,-1907,-2443,-1907,-2433,-1908,-2423,-1909,-2413,-1910,-2403,-1911,-2393,-1912,-2383,-1913,-2373,-1914,-2363,-1915,-2353,-1916,-2343,-1917,-2333,-1918,-2323,-1919,-2313,-1920,-2303,-1921,-2294,-1922,-2284,-1922,-2274,-1923,-2264,-1924,-2254,-1925,-2244,-1926,-2234,-1927,-2224,-1928,-2214,-1929,-2204,-1930,-2194,-1931,-2184,-1932,-2174,-1933,-2164,-1934,-2154,-1935,-2144,-1936,-2134,-1937,-2124,-1938,-2114,-1939,-2104,-1940,-2094,-1940,-2084,-1941,-2075,-1942,-2065,-1942,-2055,-1942,-2045,-1942,-2035,-1942,-2025,-1942,-2015,-1942,-2005,-1941,-1995,-1941,-1985,-1941,-1975,-1941,-1965,-1941,-1955,-1942,-1945,-1943,-1935,-1945,-1925,-1946,-1915,-1947,-1905,-1948,-1895,-1948,-1885,-1947,-1875,-1943,-1866,-1938,-1857,-1933,-1849,-1927,-1841,-1921,-1833,-1915,-1825,-1909,-1817,-1903,-1809,-1897,-1801,-1891,-1793,-1884,-1785,-1878,-1777,-1872,-1770,-1866,-1762,-1860,-1754,-1854,-1746,-1847,-1738,-1841,-1730,-1835,-1722,-1829,-1714,-1823,-1707,-1816,-1699,-1810,-1691,-1803,-1684,-1796,-1677,-1790,-1669,-1783,-1662,-1776,-1655,-1769,-1647,-1762,-1640,-1755,-1633,-1748,-1626,-1741,-1619,-1733,-1612,-1726,-1605,-1719,-1598,-1712,-1591,-1705,-1584,-1698,-1577,-1691,-1570,-1684,-1563,-1676,-1556,-1669,-1549,-1662,-1542,-1655,-1535,-1648,-1528,-1641,-1520,-1635,-1513,-1629,-1505,-1623,-1497,-1618,-1488,-1613,-1479,-1609,-1470,-1604,-1461,-1600,-1452,-1596,-1443,-1592,-1434,-1588,-1425,-1583,-1416,-1579,-1407,-1575,-1398,-1570,-1389,-1566,-1380,-1562,-1371,-1558,-1362,-1554,-1353,-1550,-1343,-1546,-1334,-1542,-1325,-1537,-1316,-1533,-1307,-1529,-1298,-1525,-1289,-1521,-1280,-1517,-1271,-1512,-1262,-1508,-1253,-1504,-1243,-1500,-1234,-1495,-1225,-1491,-1216,-1487,-1207,-1483,-1198,-1479,-1189,-1475,-1180,-1470,-1171,-1466,-1162,-1462,-1153,-1458,-1144,-1454,-1135],"water":[[[-2361,-1492,-2106,-1760,-1982,-1823,-1787,-1972,-1807,-2085,-1802,-2360,-1771,-2582,-1725,-2667,-1597,-2784,-1346,-3138,-1062,-3441,-1016,-3473,-980,-3465,-942,-3542,-887,-3546,-865,-3579,-730,-3657,-575,-3732,-464,-3744,-290,-3879,-204,-3892,-33,-3975,0,-4027,509,-4381,673,-4381,619,-4351,579,-4243,593,-4233,697,-4268,741,-4381,854,-4381,840,-4320,639,-4139,125,-3842,13,-3735,-54,-3750,-189,-3674,-435,-3505,-635,-3307,-689,-3280,-709,-3238,-791,-3174,-783,-3155,-820,-3110,-813,-3065,-998,-2864,-1097,-2800,-1152,-2733,-1339,-2414,-1351,-2356,-1370,-2240,-1343,-1934,-1133,-1694,-853,-1179,-824,-1154,-792,-1174,-779,-1078,-718,-1025,-585,-602,-523,-538,-273,-488,-244,-452,-236,-340,-159,-107,47,354,4,340,-8,261,-113,110,-340,-349,-404,-403,-460,-410,-476,-362,-240,379,-554,522,-632,339,-692,298,-706,323,-691,404,-704,398,-771,436,-809,440,-765,432,-715,382,-708,357,-749,317,-713,199,-778,40,-771,-40,-815,-252,-884,-433,-1090,-896,-1161,-915,-1252,-1029,-1422,-1160,-1388,-1032,-1744,-1792,-1800,-1781,-1838,-1718,-1838,-1603,-1941,-1360,-2100,-1404,-1981,-1360,-2002,-1247,-2044,-1193,-2176,-1210,-2219,-1257,-2268,-1415,-2160,-1422],[339,-4226,338,-4242,329,-4233],[287,-4168,266,-4180,265,-4161],[-436,-3542,-413,-3553,-420,-3571,-442,-3561],[-471,-3661,-508,-3610,-464,-3627]],[[-554,522,-240,379,-19,926,108,1160,489,1690,748,1923,862,1972,882,2051,957,2118,947,2182,973,2222,1229,2362,1604,2367,1693,2307,1887,2258,1963,2169,2094,2102,2335,1900,2688,1677,2825,1527,2913,1328,2876,1220,2837,1188,2826,1116,2915,909,2915,2040,2553,2458,2407,2748,2276,2704,2128,2700,1862,2869,1634,2841,1583,2808,1374,2838,1330,2872,944,2854,889,2720,892,2635,562,2419,457,2319,232,1884,-141,1424,-198,1215,-293,1097],[2002,2386,1555,2652,1566,2671,1699,2703,1877,2684,1935,2637,1788,2648,1776,2632,1987,2606,2103,2522,2084,2587,2150,2507,2160,2405],[2104,2351,2112,2378,2073,2380,2157,2382,2156,2352,2051,2340]],[[900,4066,1032,3680,1070,3468,968,3187,945,3052,888,3012,910,2906,994,2907,1001,2861,1330,2872,1339,2987,1535,3264,1563,3420,2007,3609,1960,3664,1569,3558,1533,3570,1495,3623,1456,3876,1385,3948,1379,4066]],[[1688,-69,1707,-34,1679,14,1603,22,1622,-53,1649,-77]],[[1871,3686,1891,3731,1961,3746,1970,3716,2046,3730,2231,3784,2233,3812,1832,3778,1838,3681]],[[1986,3655,2007,3609,2163,3676,2618,3807,2720,3858,2915,3891,2915,3909,2315,3762]],[[2075,3586,2140,3535,2236,3526,2171,3625]]],"streets":[[-2862,-3662,-2515,-4381],[-2543,-4381,-2862,-3729],[-1945,-2536,-1963,-2586,-1944,-2650,-1797,-2686,-1593,-2857],[-1944,-1930,-1903,-2454,-1945,-2536],[-1568,-2912,-1541,-2933,-1533,-2946,-1503,-3028,-1450,-3055,-1349,-3187,-1163,-3356,-1037,-3502],[-2060,-599,-2183,-675],[-1806,-436,-2060,-599],[-2177,-1772,-1995,-1845],[-2620,-1547,-2583,-1363],[-2504,-1225,-2430,-1443,-2177,-1772],[-2583,-1363,-2594,-1522],[-1816,-1698,-1947,-1871],[-2631,-1130,-2457,-880,-2259,-712],[-2330,-578,-2376,-522,-2425,-458,-2565,-260],[-2545,-274,-2295,-612],[-2360,1389,-2357,1288,-2365,1150,-2463,720,-2585,403,-2862,-130],[-2698,3602,-2729,3287],[-2728,3348,-2732,3183,-2727,3077,-2680,2737,-2417,1825,-2360,1389],[-1566,-1380,-1631,-1509,-1763,-1641],[-1219,-673,-1566,-1380],[-2638,-1157,-2718,-1268,-2862,-1381],[-2862,-111,-2657,280,-2527,595,-2423,1020,-2394,1355],[-2394,1355,-2398,1467,-2441,1831,-2704,2805,-2739,3075,-2745,3183,-2742,3310],[-2742,3310,-2742,3361,-2736,3430,-2710,3600],[-2190,-668,-2057,-586],[-2057,-586,-1815,-428],[-2620,-1547,-2777,-1765],[-2249,-719,-2450,-886,-2608,-1111],[-2549,-1238,-2583,-1363],[-2862,-1371,-2752,-1289,-2631,-1130],[-1587,-184,-1806,-436],[-1093,369,-1317,141,-1587,-184],[-1815,-428,-1576,-156],[-2862,287,-2779,71,-2579,-226],[-2565,-260,-2774,45,-2822,162],[-2639,3926,-2615,3808,-2584,3793,-2526,3821,-2509,3879,-2522,3922,-2651,4066],[-2613,4066,-2639,3926],[-2710,3600,-2677,3949,-2695,4066],[-2639,3926,-2698,3602],[-2710,3600,-2622,4066],[-2642,4066,-2526,3939,-2503,3864,-2524,3813,-2653,3712,-2698,3602],[-1037,-3502,-819,-3761,-707,-4015,-616,-4381],[-813,-2761,-839,-2884,-792,-3049,-727,-3123],[-901,-2538,-862,-2584,-833,-2662],[-727,-3123,-614,-3250,-553,-3356,-439,-3425,-353,-3449,-103,-3431,-22,-3451,64,-3555,97,-3678,144,-3756,332,-3842],[387,-3844,524,-3817,646,-3761,733,-3777],[-1037,-3502,-727,-3123],[109,-1665,94,-1760,25,-1864,-82,-1923],[-91,-891,113,-1512,113,-1631],[-199,-1982,-394,-2024],[-394,-2024,-627,-2088,-688,-2126],[-688,-2126,-785,-2220,-968,-2349,-984,-2446],[-152,-611,-146,-697,-91,-891],[-119,-24,-230,-351,-148,-528,-152,-611],[-757,709,-849,600],[-768,717,-425,1375],[-425,1375,-120,1985],[-1016,-301,-849,32],[375,450,281,478,203,469,114,431,63,353],[700,554,651,526,452,447,434,443,418,441],[-1088,389,-768,717],[63,353,18,239],[-814,571,-812,165,-827,96,-881,15,-1012,-114,-1042,-186,-1056,-303],[-1516,-80,-1315,160,-1122,357],[18,239,-119,-24],[-411,1379,-461,1280,-551,1099,-589,1020,-701,801],[-120,1960,-184,1835,-387,1425,-441,1318],[-849,600,-1093,369],[-183,1361,-223,1203,-535,862,-649,783],[402,2265,379,2226,361,2201,293,2134],[874,2794,855,2641,728,2543,584,2463,438,2330],[212,2065,174,1989,63,1952,-10,1906],[-120,1985,-8,2152,95,2253,234,2345,422,2431],[-73,1838,-113,1786,-196,1581,-193,1459],[430,2972,399,2872,441,2690],[441,2690,543,2536],[446,2428,340,2382,282,2356,243,2336,125,2263,16,2164,-83,2030],[571,2483,384,2401],[654,4066,581,3910],[1963,-2538,1965,-2928],[733,-3777,1088,-3923,1141,-4013,1251,-4069],[2204,-3135,2297,-3216,2287,-3207],[1288,-4092,1536,-3909,1716,-3827,1938,-3633,2028,-3603,2253,-3463,2296,-3455],[2204,-3135,1965,-2928],[1288,-4092,1314,-4121,1503,-4148,1653,-4219,1766,-4289,1811,-4361],[1962,-2297,1964,-2518],[1961,-2069,1962,-2297],[1796,-2059,1961,-2059],[2185,-2013,2360,-1943],[1958,-1524,1960,-1849],[1961,-2059,2062,-2051,2185,-2013],[2191,-2023,2064,-2062,1961,-2069],[1585,-2058,1796,-2059],[1961,-2069,1795,-2069],[2340,-1960,2191,-2023],[2516,-1893,2340,-1960],[1960,-1849,1961,-2059],[1795,-2069,1586,-2069],[2109,-603,1954,-770,1936,-851,1943,-964,1972,-1011,2028,-1042,2156,-1070,2274,-1153,2336,-1233],[2341,-388,2109,-603],[2352,-1252,2502,-1356,2635,-1412,2714,-1506],[2915,-68,2737,-245,2645,-311,2362,-377],[2391,1249,2352,1269,2570,1127,2748,929,2876,696,2915,521],[2915,273,2764,-395,2782,-659],[2908,-1380,2857,-1128,2792,-732,2773,-598],[2226,1306,2012,1321],[2226,1306,2352,1269,2330,1276],[1403,1311,1383,1188],[1385,1620,1424,1456,1403,1311],[1307,1088,1161,957,1074,842,785,692,700,554],[1704,1417,2096,1343],[2096,1343,2283,1304],[2019,1388,2162,1345],[1967,1356,1793,1384],[2253,1305,1967,1356],[2253,1305,2352,1269,2330,1278],[2377,1266,2585,1126,2728,971,2873,723,2915,574],[2915,239,2775,-400],[2238,1354,2120,1401,2065,1481],[2362,1297,2305,1319,2238,1354],[2773,925,2678,1109,2362,1297],[983,1230,1307,1088],[529,3257,536,2944,626,2705],[1993,3189,1723,3183],[612,2515,878,2675,1362,2870,1459,2954,1605,3136,1723,3197],[2126,3193,1993,3189],[529,3257,553,3034],[2065,1481,2011,1604,1884,1624,1831,1665],[1723,3183,1600,3118,1449,2928,1366,2860,882,2665,707,2545,571,2483],[1993,3203,2174,3201,2365,3148],[488,3046,513,3278],[1831,1665,1619,2022,1563,2072,1513,2085],[1723,3197,1993,3203],[534,3318,529,3258,581,3910],[2358,3138,2126,3193],[516,3257,519,3299,523,2956,562,2812,635,2665],[626,2705,1238,1743,1431,1557,1704,1417],[553,3034,572,2867,626,2705],[1332,2897,962,2884,910,2862],[1695,3246,1675,3277,1723,3197],[1704,1417,2019,1388],[1793,1384,1667,1415,1446,1530,1258,1705,635,2665],[521,3318,519,3299,551,3772,587,3995],[1451,2023,1419,1889,1423,1770,1385,1620],[635,2665,552,2808,498,2980],[1332,2897,1500,2904,1576,2926,1723,3183],[620,4066,581,3910],[1328,4066,1967,3895,2377,3862],[2377,3862,2615,3885,2915,3981],[2415,3857,1965,3890,1304,4066],[2915,3975,2611,3877,2522,3864,2430,3857,2354,3857],[2915,-3427,2820,-3610,2873,-3951,2834,-4007,2642,-4166,2629,-4381],[2369,-3457,2526,-3426,2742,-3317,2824,-3233,2915,-3190],[2390,-1932,2520,-1881],[2576,-937,2599,-1056,2743,-1402,2742,-1461,2714,-1506],[2915,-1736,2713,-1817],[2520,-1881,2712,-1806],[2874,-643,2647,-790],[2786,-623,2908,-1348],[2714,-1506,2737,-1592,2708,-1735,2712,-1806],[2712,-1806,2915,-1726],[2647,-790,2576,-937],[2713,-1817,2739,-1878,2866,-1902,2915,-1962],[2713,-1817,2516,-1893],[2506,3177,2648,3267,2602,3238],[2500,3186,2639,3274,2582,3238],[2693,3298,2648,3267,2758,3345],[2673,3298,2662,3290,2750,3356],[2858,3418,2758,3345],[2750,3356,2850,3432]]}'),Sg=JSON.parse('{"length":10380,"stops":[[0,"수안보 온천","온천 거리"],[450,"물탕공원","석문동천 방면"],[1060,"벚꽃길","수안보로"],[2850,"수회리 방면","하천과 산자락"],[4070,"중원대로","양봉교"],[5050,"수안보온천제2터널","산 아래 터널"],[5770,"수안보온천제1터널","음지교 너머"],[8580,"안보리","대안보교 방면"]],"locations":[[127.99413,36.8461],[127.99024,36.84867],[127.98618,36.85269],[127.97856,36.85944],[127.97348,36.86388],[127.97958,36.85654],[127.98373,36.85101],[128.00218,36.83616]],"origin":[288000,473000],"path":[669,606,661,599,653,593,646,587,638,580,630,574,622,568,615,561,607,555,599,549,591,542,584,536,576,530,568,523,560,517,553,511,545,505,537,498,529,492,522,485,514,479,506,473,498,466,491,460,483,454,475,448,467,441,459,435,452,429,444,423,436,416,428,410,420,404,413,398,405,392,397,385,389,379,381,373,373,367,365,360,358,354,350,348,342,342,334,336,326,330,318,324,310,318,302,312,294,306,286,300,277,295,269,289,261,283,254,276,247,269,241,261,237,252,233,243,229,233,226,224,222,215,219,205,215,196,211,187,207,178,202,169,198,160,193,151,188,143,183,134,178,125,173,117,168,108,163,99,159,90,155,81,152,71,149,62,147,52,144,42,142,33,139,23,137,13,134,4,130,-6,127,-15,122,-24,117,-32,111,-40,104,-48,97,-55,90,-62,82,-68,73,-73,65,-78,56,-82,46,-86,37,-90,28,-93,18,-97,9,-100,0,-104,-10,-107,-19,-110,-29,-113,-38,-116,-48,-119,-58,-122,-67,-124,-77,-126,-87,-128,-97,-129,-107,-129,-117,-129,-127,-128,-137,-127,-147,-126,-157,-125,-167,-123,-177,-122,-186,-120,-196,-119,-206,-117,-216,-116,-226,-114,-236,-113,-246,-111,-256,-110,-266,-108,-275,-107,-285,-105,-295,-104,-305,-102,-315,-100,-324,-97,-334,-95,-344,-93,-354,-90,-363,-87,-373,-84,-382,-82,-392,-78,-401,-75,-411,-72,-420,-69,-430,-65,-439,-62,-448,-58,-457,-54,-467,-50,-476,-46,-485,-42,-494,-38,-503,-34,-513,-30,-522,-27,-531,-23,-540,-19,-550,-15,-559,-12,-568,-8,-578,-5,-587,-2,-597,1,-607,3,-616,5,-626,6,-636,7,-646,7,-656,8,-666,8,-676,8,-686,8,-696,8,-706,7,-716,6,-726,4,-736,2,-745,-2,-754,-7,-762,-12,-771,-17,-779,-23,-787,-29,-795,-35,-803,-41,-810,-48,-817,-56,-822,-64,-828,-72,-833,-81,-838,-90,-842,-99,-846,-108,-851,-117,-855,-125,-860,-134,-864,-143,-869,-152,-874,-161,-878,-170,-883,-179,-887,-188,-892,-197,-896,-206,-901,-215,-906,-223,-910,-232,-915,-241,-920,-250,-925,-258,-930,-267,-934,-276,-937,-286,-939,-295,-939,-305,-938,-315,-936,-325,-933,-335,-930,-344,-926,-354,-923,-363,-919,-372,-915,-381,-910,-390,-905,-399,-900,-407,-894,-416,-888,-423,-880,-430,-872,-435,-863,-440,-854,-444,-844,-447,-835,-450,-825,-453,-816,-456,-806,-459,-797,-462,-787,-465,-778,-468,-769,-472,-760,-477,-751,-482,-743,-488,-735,-494,-728,-500,-721,-508,-714,-516,-709,-524,-703,-532,-698,-541,-694,-550,-689,-558,-684,-567,-681,-577,-677,-586,-674,-596,-671,-605,-669,-615,-667,-625,-667,-635,-666,-645,-666,-655,-666,-665,-667,-675,-670,-684,-673,-694,-677,-703,-681,-712,-685,-721,-690,-730,-694,-739,-699,-748,-703,-757,-708,-766,-712,-775,-716,-784,-720,-793,-722,-803,-725,-813,-727,-823,-729,-832,-731,-842,-733,-852,-735,-862,-738,-871,-741,-881,-744,-890,-748,-900,-752,-909,-756,-918,-760,-927,-764,-936,-769,-945,-773,-954,-777,-963,-782,-972,-786,-981,-791,-990,-795,-999,-800,-1007,-806,-1016,-811,-1024,-818,-1032,-825,-1039,-832,-1046,-840,-1052,-848,-1058,-856,-1064,-864,-1070,-872,-1075,-880,-1081,-888,-1087,-896,-1094,-903,-1101,-908,-1109,-914,-1118,-918,-1127,-923,-1136,-927,-1145,-932,-1153,-936,-1162,-941,-1172,-945,-1181,-949,-1189,-955,-1198,-961,-1205,-969,-1212,-977,-1218,-985,-1223,-994,-1228,-1003,-1232,-1012,-1236,-1022,-1240,-1031,-1244,-1040,-1248,-1049,-1253,-1057,-1258,-1066,-1264,-1074,-1269,-1082,-1274,-1091,-1280,-1099,-1286,-1107,-1291,-1115,-1297,-1123,-1304,-1130,-1311,-1137,-1318,-1144,-1326,-1150,-1333,-1156,-1341,-1163,-1349,-1169,-1356,-1175,-1364,-1181,-1372,-1187,-1380,-1193,-1389,-1198,-1397,-1203,-1405,-1209,-1414,-1214,-1422,-1219,-1431,-1225,-1439,-1230,-1448,-1236,-1456,-1241,-1464,-1246,-1473,-1249,-1483,-1251,-1492,-1253,-1502,-1254,-1512,-1255,-1522,-1256,-1532,-1257,-1542,-1259,-1552,-1263,-1561,-1268,-1570,-1276,-1576,-1285,-1579,-1295,-1578,-1305,-1574,-1311,-1566,-1313,-1557,-1311,-1547,-1307,-1538,-1303,-1529,-1298,-1520,-1294,-1511,-1289,-1502,-1284,-1493,-1280,-1484,-1275,-1476,-1270,-1467,-1265,-1458,-1260,-1450,-1254,-1441,-1249,-1433,-1244,-1424,-1238,-1416,-1233,-1408,-1227,-1399,-1221,-1391,-1216,-1383,-1210,-1375,-1204,-1366,-1199,-1358,-1193,-1350,-1188,-1341,-1183,-1333,-1177,-1325,-1171,-1316,-1166,-1308,-1160,-1300,-1154,-1292,-1148,-1284,-1142,-1276,-1136,-1268,-1131,-1259,-1125,-1251,-1119,-1243,-1114,-1235,-1108,-1226,-1103,-1218,-1097,-1210,-1092,-1201,-1086,-1193,-1080,-1185,-1075,-1176,-1069,-1168,-1064,-1160,-1058,-1151,-1053,-1143,-1047,-1135,-1041,-1127,-1035,-1119,-1028,-1112,-1022,-1104,-1015,-1096,-1009,-1088,-1004,-1080,-998,-1072,-992,-1063,-987,-1055,-981,-1047,-976,-1038,-970,-1030,-965,-1022,-959,-1014,-954,-1005,-948,-997,-943,-989,-937,-980,-931,-972,-926,-964,-920,-955,-915,-947,-909,-939,-904,-930,-898,-922,-893,-914,-887,-905,-882,-897,-876,-889,-870,-880,-865,-872,-859,-864,-854,-855,-848,-847,-843,-839,-837,-830,-832,-822,-826,-814,-821,-805,-815,-797,-809,-789,-804,-781,-798,-772,-793,-764,-787,-756,-781,-747,-776,-739,-770,-731,-765,-723,-759,-714,-754,-706,-748,-698,-743,-689,-737,-681,-732,-673,-726,-664,-720,-656,-715,-648,-709,-640,-703,-631,-698,-623,-692,-615,-687,-606,-681,-598,-675,-590,-670,-582,-664,-573,-658,-565,-653,-557,-647,-549,-641,-540,-636,-532,-630,-524,-624,-516,-618,-508,-613,-500,-607,-491,-601,-483,-595,-475,-589,-467,-583,-459,-577,-451,-571,-443,-565,-435,-559,-427,-554,-419,-549,-410,-544,-402,-538,-393,-533,-384,-528,-376,-523,-367,-517,-359,-512,-350,-507,-342,-502,-333,-497,-325,-491,-316,-486,-308,-481,-299,-476,-291,-470,-282,-465,-274,-460,-265,-455,-257,-450,-248,-444,-239,-439,-231,-434,-222,-429,-214,-423,-205,-418,-197,-413,-188,-408,-180,-403,-171,-397,-163,-392,-154,-386,-146,-380,-138,-374,-130,-369,-122,-363,-114,-357,-105,-351,-97,-346,-89,-340,-81,-334,-73,-328,-64,-323,-56,-317,-48,-311,-40,-306,-31,-301,-23,-296,-14,-291,-5,-287,4,-282,13,-278,22,-274,31,-271,40,-269,50,-267,60,-265,70,-262,79,-260,89,-258,99,-256,109,-254,119,-252,128,-251,138,-249,148,-247,158,-245,168,-243,178,-241,187,-240,197,-238,207,-237,217,-236,227,-236,237,-235,247,-234,257,-233,267,-232,277,-231,287,-230,297,-229,307,-228,317,-227,327,-226,337,-225,347,-224,356,-223,366,-222,376,-221,386,-220,396,-219,406,-218,416,-217,426,-216,436,-215,446,-214,456,-213,466,-212,476,-211,486,-210,496,-209,506,-208,516,-207,526,-207,536,-206,546,-205,556,-204,566,-203,575,-201,585,-199,595,-198,605,-196,615,-194,625,-192,634,-190,644,-188,654,-186,664,-185,674,-183,684,-182,694,-180,704,-179,713,-178,723,-176,733,-175,743,-174,753,-173,763,-171,773,-170,783,-169,793,-168,803,-166,813,-165,823,-163,832,-161,842,-160,852,-157,862,-155,871,-152,881,-149,891,-146,900,-144,910,-142,920,-140,930,-138,939,-136,949,-134,959,-131,969,-128,978,-125,988,-122,997,-120,1007,-117,1016,-113,1026,-110,1035,-106,1044,-101,1053,-96,1062,-90,1070,-84,1078,-78,1086,-72,1094,-65,1101,-58,1109,-52,1116,-44,1123,-37,1130,-30,1137,-22,1143,-15,1149,-6,1155,2,1161,10,1166,19,1171,28,1176,37,1181,45,1185,55,1189,64,1193,73,1197,82,1201,92,1204,101,1208,111,1211,120,1214,130,1217,139,1220,149,1223,158,1226,168,1228,178,1231,187,1234,197,1237,206,1240,216,1242,225,1245,235,1248,245,1251,254,1254,264,1257,273,1259,283,1262,293,1265,302,1268,312,1271,321,1274,331,1276,341,1279,350,1282,360,1285,369,1288,379,1290,389,1293,398,1296,408,1299,417,1302,427,1305,436,1308,446,1311,456,1313,465,1316,475,1319,484,1322,494,1325,504,1328,513,1330,523,1333,532,1336,542,1339,552,1342,561,1344,571,1347,580,1350,590,1353,600,1355,609,1358,619,1361,628,1364,638,1367,648,1369,657,1372,667,1375,676,1378,686,1381,696,1383,705,1386,715,1389,724,1392,734,1395,744,1398,753,1400,763,1403,772,1406,782,1409,792,1412,801,1415,811,1418,820,1420,830,1423,839,1426,849,1429,859,1432,868,1435,878,1437,887,1440,897,1443,907,1446,916,1449,926,1452,935,1455,945,1457,955,1460,964,1463,974,1466,983,1469,993,1472,1002,1474,1012,1477,1022,1480,1031,1483,1041,1486,1050,1489,1060,1491,1070,1494,1079,1497,1089,1500,1098,1504,1107,1508,1116,1512,1125,1517,1134,1521,1143,1526,1152,1531,1160,1536,1168,1542,1176,1548,1184,1554,1192,1561,1199,1567,1207,1574,1214,1581,1221,1588,1227,1596,1234,1603,1240,1611,1246,1619,1252,1627,1258,1635,1263,1644,1269,1652,1274,1661,1279,1669,1283,1678,1288,1687,1292,1696,1297,1705,1301,1714,1306,1723,1310,1732,1314,1741,1318,1750,1321,1760,1324,1769,1328,1778,1333,1787,1341,1794,1350,1795,1360,1791,1367,1785,1372,1776,1376,1767,1379,1757,1382,1748,1385,1738,1389,1729,1392,1719,1395,1710,1398,1701,1402,1691,1406,1682,1411,1673,1417,1665,1423,1658,1430,1651,1438,1644,1446,1638,1455,1633,1463,1628,1472,1623,1481,1618,1489,1613,1498,1608,1506,1602,1515,1597,1524,1592,1532,1587,1541,1582,1550,1577,1558,1572,1567,1567,1575,1562,1584,1556,1592,1550,1599,1544,1607,1537,1614,1530,1620,1522,1626,1514,1631,1505,1635,1497,1639,1487,1643,1478,1646,1468,1648,1459,1650,1449,1652,1439,1653,1429,1653,1419,1653,1409,1652,1399,1651,1389,1651,1379,1650,1369,1649,1359,1648,1349,1648,1339,1647,1329,1646,1319,1645,1309,1645,1299,1644,1289,1644,1279,1643,1269,1642,1259,1640,1250,1637,1240,1634,1231,1630,1222,1625,1213,1619,1205,1612,1197,1605,1191,1596,1185,1588,1180,1578,1176,1569,1173,1559,1171,1549,1170,1539,1169,1529,1171,1520,1172,1510,1173,1500,1174,1490,1176,1480,1178,1470,1180,1460,1182,1450,1183,1441,1184,1431,1185,1421,1184,1411,1182,1401,1178,1393,1174,1385,1167,1378,1160,1371,1153,1365,1145,1359,1137,1353,1129,1347,1121,1340,1113,1334,1106,1328,1098,1322,1090,1315,1082,1309,1075,1302,1067,1296,1059,1290,1052,1283,1044,1277,1036,1270,1029,1264,1021,1257,1014,1250,1007,1242,1001,1234,995,1225,990,1216,986,1206,983,1197,980,1187,977,1178,975,1168,972,1158,970,1148,968,1138,966,1129,965,1119,963,1109,960,1099,958,1090,956,1080,952,1071,949,1062,944,1054,938,1046,932,1039,925,1032,918,1025,910,1019,903,1012,896,1005,889,998,882,991,875,983,868,976,861,969,854,962,847,954,840,947,834,940,827,932,820,925,813,918,806,910,800,902,794,894,788,887,781,879,775,871,769,863,762,856,756,848,750,840,743,832,737,825,731,817,725,809,718,801,712,794,706,786,699,778,693,770,687,762,681,755,674,747,668,739,662,731,656,723,649,716,643,708,637,700,631,692,624,684,618,677,612],"water":[[[-354,892,-310,825,-11,802,158,734,190,683,195,599,110,393,118,360,178,344,229,296,198,353,126,394,215,611,186,732,58,802,-289,831,-336,866,-336,956,-290,1044,-179,1069,-66,1035,-64,1059,-211,1085,-304,1061,-349,970]]],"streets":[[-1368,-1721,-1476,-2064,-1513,-2124,-1615,-2224],[-1626,227,-1635,230,-1702,260,-1757,256,-1857,115,-1861,48,-1940,44,-1980,0,-2076,-44,-2053,-143,-2121,-237,-2062,-306,-2068,-420,-2089,-455,-2189,-496,-2213,-527],[-159,589,-321,591,-535,515,-680,516,-728,455,-765,307,-843,193,-921,173,-1010,204,-1093,202,-1300,58,-1523,72,-1539,133,-1491,184,-1492,219,-1519,238,-1580,228],[-1697,-2479,-1689,-2336,-1674,-2296,-1653,-2259],[-1615,-2210,-1527,-2128,-1484,-2059,-1322,-1573],[-917,-1123,-951,-1193,-965,-1210,-1118,-1299,-1178,-1367,-1245,-1471,-1261,-1561,-1281,-1582],[-690,-557,-668,-680,-748,-900,-817,-1032,-917,-1123],[-1020,-1117,-1169,-1328,-1272,-1490],[-560,-461,-1062,-1177],[-1281,-1582,-1317,-1602,-1368,-1721],[-1322,-1573,-1255,-1441,-1050,-1140],[-1050,-1140,-813,-784],[-1312,-1577,-1368,-1721],[-740,1,-823,-64,-930,-268,-940,-309,-924,-358],[-430,-66,-608,4,-740,1],[331,330,491,460],[-153,826,-247,39,-286,-53,-544,-437],[-127,975,-159,765],[-813,-784,-696,-572],[-813,-784,-279,32,-167,826],[-176,765,-167,828,-144,950],[176,123,246,273],[-159,589,-25,467,52,345],[176,123,107,-45,-19,-110,-134,-128,-430,-66],[-924,-358,-886,-426,-749,-483,-702,-534],[-34,862,131,884,300,832,352,819],[336,823,434,799,352,819],[52,345,129,146,176,123],[-167,978,-186,963,-182,857,-34,862],[402,1291,38,1175,-47,1111,-113,1014],[1322,1745,1251,1616,1097,1501,341,1273],[-34,862,-102,977],[-125,1008,-72,1094,22,1173,402,1297],[341,1279,1109,1512,1245,1618,1319,1755],[610,757,545,772,632,748],[632,748,724,648],[724,648,921,809,854,754],[546,503,681,612],[1627,1216,1648,1461],[1630,2695,1514,2398,1356,1871],[1644,1190,1950,1189],[1950,1189,2213,1176,2308,1137],[2336,1129,2410,1120,2553,1088],[1374,1772,1423,1658,1595,1548,1648,1461],[962,848,1063,945,1245,1002,1397,1177,1541,1169,1596,1185]]}'),Eg={length:6250,stops:[[0,"서충주도서관","원앙4길"],[540,"중앙탑중학교","통학로"],[1020,"기업도시로","산업단지 방면"],[2010,"기업도시2로","물류 시설과 녹지"],[3690,"생활체육공원","기업도시3로"],[4490,"기업도시3로","왕복 6차로"],[5470,"원앙길","상가 거리"],[5990,"원앙4길","아파트 단지"]],locations:[[127.82931,37.01683],[127.83289,37.01464],[127.83079,37.0111],[127.83258,37.00264],[127.81567,37.00483],[127.81525,37.01162],[127.8227,37.01737],[127.82695,37.01816]],origin:[273e3,49e4],path:[802,-1203,812,-1201,822,-1199,832,-1198,842,-1196,852,-1195,862,-1193,871,-1192,881,-1190,891,-1188,901,-1187,911,-1185,921,-1184,931,-1183,941,-1181,950,-1180,960,-1179,970,-1178,980,-1177,990,-1175,1e3,-1174,1010,-1173,1020,-1172,1030,-1170,1040,-1169,1050,-1168,1060,-1167,1069,-1166,1079,-1164,1089,-1163,1099,-1162,1109,-1161,1119,-1159,1129,-1157,1138,-1154,1146,-1148,1151,-1139,1152,-1129,1152,-1119,1151,-1109,1149,-1099,1148,-1090,1147,-1080,1146,-1070,1144,-1060,1143,-1050,1142,-1040,1140,-1030,1139,-1020,1137,-1010,1134,-1001,1132,-991,1130,-981,1127,-972,1123,-962,1120,-953,1116,-944,1112,-935,1108,-925,1104,-916,1099,-908,1093,-900,1086,-892,1080,-884,1074,-876,1068,-869,1062,-861,1056,-853,1049,-845,1043,-838,1036,-830,1030,-822,1023,-815,1017,-807,1010,-799,1004,-792,998,-784,991,-777,985,-769,978,-761,972,-754,965,-746,959,-738,952,-731,946,-723,940,-715,934,-707,927,-700,921,-692,915,-684,908,-677,903,-668,900,-659,901,-649,905,-639,909,-631,914,-622,919,-613,923,-604,928,-595,932,-586,936,-577,940,-568,944,-559,948,-549,951,-540,955,-531,959,-522,963,-512,966,-503,970,-494,973,-484,976,-475,979,-465,983,-456,986,-446,990,-437,993,-428,996,-418,1e3,-409,1003,-400,1007,-390,1010,-381,1013,-371,1017,-362,1020,-353,1024,-343,1027,-334,1030,-324,1034,-315,1037,-305,1039,-296,1041,-286,1044,-276,1046,-266,1048,-257,1050,-247,1053,-237,1055,-228,1057,-218,1059,-208,1062,-198,1064,-189,1066,-179,1068,-169,1071,-159,1073,-150,1075,-140,1077,-130,1080,-120,1082,-111,1084,-101,1086,-91,1088,-81,1090,-72,1091,-62,1091,-52,1091,-42,1091,-32,1091,-22,1090,-12,1090,-2,1088,8,1087,18,1086,28,1085,38,1083,48,1081,58,1079,67,1077,77,1074,87,1072,97,1070,106,1069,116,1068,126,1068,136,1067,146,1067,156,1068,166,1069,176,1070,186,1072,196,1074,206,1077,215,1080,225,1084,234,1088,243,1093,252,1098,261,1102,269,1107,278,1112,287,1117,296,1122,304,1126,313,1131,322,1134,332,1134,342,1130,351,1124,358,1116,364,1107,370,1099,375,1090,380,1082,386,1073,391,1065,396,1056,400,1047,405,1038,410,1029,415,1021,419,1011,424,1002,428,993,431,984,435,975,439,965,442,956,445,946,448,936,450,927,453,917,456,907,458,898,461,888,464,879,466,869,469,859,472,850,474,840,476,830,478,820,480,810,482,801,484,791,486,781,487,771,489,761,490,751,492,741,493,732,495,722,497,712,499,702,499,692,499,682,499,672,500,662,501,652,502,642,503,632,503,622,504,612,504,602,504,592,504,582,504,572,504,562,504,552,503,542,503,532,502,522,502,512,501,502,500,493,500,483,499,473,497,463,496,453,494,443,493,433,491,423,489,414,487,404,485,394,483,384,480,375,478,365,476,355,473,346,471,336,468,326,465,317,462,307,459,298,456,288,453,279,450,269,447,260,444,250,441,241,438,231,436,221,434,212,430,202,427,193,424,183,421,174,418,164,415,155,412,145,409,136,406,126,403,117,400,107,397,98,393,88,390,79,387,69,384,60,380,51,377,41,374,32,371,22,367,13,364,3,361,-6,358,-15,354,-25,351,-34,348,-44,345,-54,342,-63,340,-73,337,-83,334,-92,332,-102,329,-111,327,-121,324,-131,321,-140,319,-150,316,-160,313,-169,311,-179,308,-189,306,-198,303,-208,301,-218,298,-227,296,-237,293,-247,291,-256,289,-266,286,-276,284,-285,281,-295,279,-305,277,-315,275,-325,274,-335,272,-344,271,-354,270,-364,269,-374,268,-384,264,-391,258,-396,249,-399,240,-399,230,-400,220,-400,210,-400,200,-399,190,-399,180,-399,170,-400,160,-400,150,-400,140,-400,130,-401,120,-402,110,-402,100,-403,90,-404,80,-405,70,-406,60,-407,50,-408,40,-409,31,-411,21,-413,11,-415,1,-416,-9,-418,-19,-420,-28,-422,-38,-424,-48,-426,-58,-428,-68,-431,-77,-433,-87,-435,-97,-438,-106,-440,-116,-443,-126,-446,-135,-449,-145,-452,-154,-456,-163,-459,-173,-463,-182,-466,-192,-470,-201,-474,-210,-477,-219,-481,-229,-485,-238,-489,-247,-493,-256,-497,-265,-501,-274,-506,-283,-510,-292,-514,-301,-518,-310,-522,-320,-526,-329,-529,-339,-531,-348,-533,-358,-535,-368,-536,-378,-537,-388,-537,-398,-537,-408,-537,-418,-536,-428,-535,-438,-533,-447,-531,-457,-528,-467,-525,-476,-521,-486,-518,-495,-513,-504,-509,-513,-504,-522,-499,-530,-494,-539,-488,-547,-483,-555,-477,-564,-472,-572,-466,-580,-461,-589,-455,-597,-449,-605,-444,-613,-438,-621,-432,-630,-426,-638,-420,-646,-415,-654,-409,-662,-403,-670,-397,-678,-392,-687,-386,-695,-380,-703,-374,-711,-368,-719,-363,-727,-357,-735,-351,-744,-346,-752,-341,-761,-336,-769,-331,-778,-326,-787,-321,-795,-316,-804,-311,-812,-305,-821,-300,-830,-295,-838,-290,-847,-285,-856,-280,-864,-275,-873,-270,-881,-265,-890,-260,-899,-256,-908,-251,-916,-246,-925,-242,-934,-237,-943,-231,-951,-226,-959,-220,-968,-214,-976,-208,-984,-202,-991,-195,-999,-189,-1007,-182,-1014,-176,-1022,-168,-1029,-161,-1036,-154,-1042,-146,-1049,-139,-1055,-131,-1062,-123,-1068,-116,-1074,-108,-1080,-100,-1086,-91,-1092,-83,-1097,-74,-1102,-66,-1107,-57,-1112,-48,-1117,-39,-1122,-31,-1126,-22,-1131,-13,-1136,-4,-1141,5,-1145,13,-1150,22,-1155,31,-1160,39,-1166,47,-1172,55,-1177,63,-1183,71,-1189,79,-1196,86,-1203,93,-1210,100,-1217,107,-1224,114,-1231,120,-1239,127,-1247,133,-1255,139,-1262,146,-1270,153,-1277,162,-1282,172,-1283,181,-1280,190,-1275,197,-1269,205,-1263,214,-1257,222,-1251,229,-1245,237,-1238,244,-1231,252,-1225,259,-1218,267,-1212,275,-1206,284,-1202,294,-1201,304,-1204,312,-1209,319,-1216,325,-1224,332,-1232,339,-1239,345,-1246,352,-1254,358,-1261,365,-1269,371,-1277,378,-1284,385,-1292,391,-1299,397,-1307,403,-1315,408,-1324,414,-1332,419,-1340,425,-1349,431,-1357,436,-1365,443,-1373,450,-1380,457,-1387,464,-1394,471,-1401,478,-1408,487,-1413,496,-1416,506,-1416,515,-1412,523,-1406,531,-1400,539,-1393,546,-1387,554,-1380,561,-1374,569,-1367,577,-1361,584,-1354,592,-1348,599,-1341,607,-1335,614,-1328,622,-1322,630,-1315,637,-1309,645,-1302,653,-1296,660,-1290,668,-1283,675,-1277,683,-1270,691,-1264,698,-1257,706,-1251,713,-1244,721,-1238,729,-1232,737,-1226,746,-1220,754,-1216,763,-1212,773,-1209,783,-1207,793,-1205],water:[[[-1076,-268,-1071,-322,-1103,-392,-1159,-432,-1193,-491,-1200,-752,-1181,-784,-1072,-660,-884,-508,-910,-424,-898,-314,-774,-289,-605,-315,-595,-285,-613,-256,-862,-149,-909,-104,-1028,-104]]],streets:[[1334,-2080,990,-2316],[973,-2316,1306,-2089],[-735,8,-854,15],[-441,-626,-459,-598,-185,-1022,-89,-1102,59,-1187,162,-1300],[-498,-544,-540,-401,-531,-326,-491,-235],[-490,-265,-530,-398,-523,-461,-512,-492,-505,-506,-497,-521],[-438,-134,-490,-265],[-1140,369,-1271,792,-1267,913],[-928,26,-1055,133,-1163,430],[-440,-605,-450,-592,-175,-1013,69,-1178,151,-1267],[-475,-17,-570,22,-675,-3],[-637,904,-511,974],[-637,904,-485,626],[-444,522,-424,451,-413,403],[-1437,1076,-1340,949,-1267,913],[-882,1346,-637,904],[-882,1346,-776,1404],[-649,898,-895,1339],[-488,987,-184,1159],[-1267,913,-1254,1116,-1307,1404],[-433,442,-491,608,-649,898],[-408,272,-425,401],[1306,-2089,1396,-1999,1408,-1917,1505,-1831],[1443,-1884,1579,-1764],[199,-1325,422,-1568],[422,-1568,621,-1814,835,-2316],[1457,-2012,1431,-2022,1334,-2080],[1750,-1797,1581,-1970,1482,-2006],[1504,-1943,1422,-2013,1334,-2080],[1834,-1605,1656,-1803,1442,-1996],[1306,-2089,1452,-1977],[1452,-1977,1657,-1790,1820,-1604],[427,-1592,162,-1300],[812,-2316,585,-1779,368,-1531],[-187,302,146,402,1,359],[432,-1075,300,-1195],[885,-658,950,-526],[891,-663,432,-1075],[-189,314,-12,365],[-12,365,144,412],[195,-1270,294,-1188],[-427,-38,-404,121,-407,260],[634,-1312,500,-1428],[300,-1195,200,-1275],[526,-1185,634,-1312],[500,-1428,394,-1304],[196,418,146,402,468,491,704,491],[1164,408,1288,642,1329,681],[1141,340,1079,208,1073,-165,976,-480],[1220,491,1152,360],[969,-477,1063,-178,1076,25,1063,131,1080,239],[129,683,144,418],[294,-1188,425,-1067],[1156,-1155,802,-1203],[425,-1067,885,-658],[1026,403,1134,349],[976,-480,891,-663],[802,-1203,742,-1222,634,-1312],[163,418,144,412,472,501,705,500],[-395,272,-189,314],[1114,349,998,406],[1129,341,998,406],[-394,260,-415,-39],[-187,302,-394,260],[891,-663,1103,-914,1156,-1155],[1468,-1424,1445,-1414,1426,-1409,1343,-1397,1303,-1374,1268,-1334,1195,-1175,1156,-1155],[1329,681,1071,807],[1715,1404,1841,1188],[1527,707,1435,696,1378,688,1335,673],[1597,715,1466,699],[1329,681,1471,708],[1471,708,1596,723],[1231,1127,1415,1077,1521,1e3,1469,1041],[548,1026,509,892],[-31,1244,15,1155,58,1123,548,1026],[741,873,509,892],[891,1237,792,1404],[1231,1127,939,1197,891,1237],[927,435,704,491],[1071,807,940,852,741,873],[509,892,372,907,278,885,183,810,139,726],[705,500,931,444],[-184,1159,-31,1244],[1529,994,1576,921,1596,723],[1335,673,1220,491],[-120,1404,-31,1244],[1834,-1605,1776,-1702,1774,-1758],[1836,-1547,1768,-1508,1685,-1483,1552,-1503],[1774,-1758,1807,-1774,1840,-1762,1876,-1602],[2052,-1283,1882,-1544],[1552,-1503,1621,-1477,1700,-1481,1855,-1555],[1879,-1593,1879,-1609,1877,-1622,1854,-1694,1848,-1757,1750,-1797],[1597,-1745,1743,-1674,1816,-1604],[1850,-1566,2052,-1263],[1579,-1764,1560,-1701,1625,-1595],[1632,-1601,1631,-1611,1622,-1627,1567,-1696,1575,-1736,1597,-1745],[1991,591,2042,378],[2042,378,2052,250],[2033,394,2016,492,1974,629,1956,762],[2052,129,2033,394],[1962,766,1991,591],[1861,749,1735,732],[1733,741,1860,756],[1942,872,1915,1036,1841,1188],[1724,1404,1849,1192],[1735,732,1597,715],[1596,723,1733,741],[1849,1192,1921,1038,1962,766]]},Tg={lake:wg,river:bg,spa:Sg,west:Eg},Ag=[[950,0],[950,-175],[950,-265],[878,-400],[770,-470],[580,-510],[445,-645],[310,-835],[80,-930],[-130,-905],[-285,-810],[-395,-810],[-530,-955],[-715,-990],[-830,-870],[-780,-670],[-825,-545],[-940,-400],[-940,-160],[-940,150],[-940,450],[-940,720],[-940,1e3],[-940,1260],[-940,1380],[-815,1480],[-595,1350],[-450,1070],[-300,935],[-140,905],[25,980],[240,960],[405,790],[565,675],[715,615],[850,510],[915,390],[930,270],[950,150],[950,75]],Rg=[[0,10],[320,10],[780,15],[1320,9],[1630,13],[2230,65],[2850,20],[3670,20],[4250,40],[4610,31],[4960,34],[5610,10],[6e3,10]],Cg=[[690,400],[690,120],[685,-160],[640,-510],[560,-890],[395,-1190],[160,-1340],[-120,-1320],[-420,-1160],[-630,-875],[-715,-560],[-718,-240],[-700,90],[-620,460],[-475,760],[-250,1100],[0,1290],[265,1280],[489,1100],[630,800],[685,590]],Pg=[[0,5],[1310,5],[1730,12],[2070,7],[2430,16],[2850,9],[3670,9],[4030,5],[5080,5],[5570,14],[6e3,5]],Lg=[[970,255],[970,-5],[915,-182],[790,-302],[815,-488],[925,-675],[887,-854],[694,-915],[470,-835],[238,-860],[87,-1027],[-90,-1100],[-284,-1022],[-361,-858],[-501,-737],[-745,-738],[-953,-610],[-991,-395],[-865,-227],[-696,-145],[-660,30],[-775,183],[-859,365],[-807,578],[-661,723],[-436,731],[-295,639],[-139,704],[-19,899],[185,949],[385,836],[570,775],[764,791],[926,684],[966,496]],Dg=[[0,9],[550,9],[1010,13],[1460,21],[2030,79],[2380,104],[2870,58],[3250,84],[3670,64],[4250,39],[4580,30],[4980,37],[5470,9],[6e3,9]],Ig=[[798,0],[798,-210],[798,-446],[758,-633],[642,-738],[455,-765],[235,-765],[40,-766],[-165,-763],[-300,-795],[-541,-804],[-686,-724],[-748,-578],[-748,-310],[-748,-55],[-748,120],[-742,351],[-684,519],[-515,646],[-320,705],[-108,707],[109,746],[272,842],[478,871],[640,812],[757,689],[798,478],[798,263]],Ug=[[0,14],[2040,14],[2490,17],[3550,17],[4160,13],[4470,13],[4880,29],[5390,14],[6e3,14]],za={lake:[{start:0,name:"충주댐 입구",detail:"댐과 수문"},{start:680,name:"충주나루",detail:"선착장과 유람선"},{start:1800,name:"계명산 숲길",detail:"소나무와 굽잇길"},{start:2850,name:"충주호 횡단교",detail:"수평선 너머로"},{start:3670,name:"호반터널",detail:"터널 조명과 울림"},{start:4250,name:"심항산 전망대",detail:"호숫가 정자"},{start:4910,name:"종댕이길",detail:"숲속 출렁다리"},{start:5430,name:"충주 사과길",detail:"호반 사과밭"}],river:[{start:0,name:"중앙탑공원",detail:"탑평리 칠층석탑"},{start:680,name:"탄금호 조정장",detail:"수상 레인과 보트"},{start:1510,name:"남한강 물길",detail:"호숫가 굽잇길"},{start:2270,name:"창동리",detail:"강변 숲길"},{start:2850,name:"탄금호 강변교",detail:"수면 위 다리"},{start:3670,name:"하방 습지",detail:"낮은 물가"},{start:4450,name:"탄금공원",detail:"강변 산책로"},{start:5330,name:"탄금대 가는 길",detail:"강변을 따라"}],spa:[{start:0,name:"수안보 온천",detail:"온천천변길"},{start:680,name:"벚꽃길",detail:"분홍빛 가로수"},{start:1420,name:"석문천 계곡",detail:"산자락 오르막"},{start:2180,name:"포암산 자락",detail:"전망 굽잇길"},{start:2940,name:"송림 고갯길",detail:"숲속 연속 커브"},{start:3670,name:"월악터널",detail:"산 아래 터널"},{start:4430,name:"미륵리",detail:"미륵대원지 방면"},{start:5430,name:"물탕공원 앞",detail:"온천 마을"}],west:[{start:0,name:"서충주도서관",detail:"도서관 앞 대로"},{start:480,name:"원앙길",detail:"카페와 상가"},{start:1220,name:"용전리",detail:"아파트 단지"},{start:2100,name:"국민체육센터",detail:"공원 가로수길"},{start:2810,name:"기업도시로",detail:"도심 직선 구간"},{start:3570,name:"첨단산업단지",detail:"공장과 물류센터"},{start:4480,name:"신도시 외곽",detail:"들판과 낮은 언덕"},{start:5390,name:"서충주 주거지",detail:"단지와 가로등"}]},Ng={lake:[Ag,Rg],river:[Cg,Pg],spa:[Lg,Dg],west:[Ig,Ug]},{euclideanModulo:La,lerp:fa,smoothstep:fc}=Xn,xi=Tg,fn={lake:["충주호","호수와 산길","Chungju Lake"],river:["탄금호","완만한 강변길","Tangeum Lake"],spa:["수안보","굽이치는 산길","Suanbo"],west:["서충주","신도시 일주","West Chungju"]},Rh=s=>xi[s].length,Xr=s=>xi[s].stops.map(([t,e,n])=>({start:t,name:e,detail:n}));function Fg(s){const{path:t}=xi[s];return Array.from({length:t.length/2},(e,n)=>[t[2*n],t[2*n+1]])}const Ch={school:[3.05,.36,.14],city:[3.1,.44,.15],business:[3.35,.55,.25],park:[3.2,.61,.15],avenue:[3.3,.58,.35],valley:[3.2,.71,.1],lake:[3.15,.8,.1],mountain:[3.05,.5,.1],arterial:[3.5,1.3,.74],ramp:[3.25,.68,.1],village:[2.95,.44,.08],spring:[3,.42,.1],cherry:[3.1,.54,.1]},us=s=>["school","city","business","park","avenue","spring"].includes(s);function zg(s,t){const e=[],{sections:n}=s;let i=n.length-1;for(let r=0;r<t;r++){n[(i+1)%n.length][0]===r&&(i=(i+1)%n.length);const[a,o,l,c,h]=n[i],u=n[(i+1)%n.length],f=n[(i-1+n.length)%n.length],d=La(r-a,t),v=La(u[0]-r,t),p=d<v?f:u,[m,g,y]=Ch[h],[_,x,w]=Ch[p[4]],S=p[2]===l?21:Math.min(64,31+10*Math.abs(l-p[2])),A=.5*(1-fc(Math.min(d,v),0,S)),T=s.spans.find(([b,M])=>r>=b&&r<M);e.push({name:o,style:h,lanes:l,speed:c,median:fa(y,w,A),shoulder:fa(g,x,A),lane:fa(m,_,A),half:fa(y+m*l+g,w+_*p[2]+x,A),span:T,tunnel:T&&(T[2]==="tunnel"||T[2]==="pass")?fc(Math.min(r-T[0],T[1]-r),0,10):0})}return e}const Yn=s=>s.median+s.lane*.5,da=s=>Math.max(Yn(s),s.half-s.shoulder-s.lane*.5);function kg(s,t){const e=Yn(s);return Math.min(e+Math.max(0,Math.round((t-e)/s.lane))*s.lane,da(s))}class Og{constructor(t,e){this.key=t,this.pack=e;const{path:n,route:i}=e,r=this.length=n.length/3*5,a=Array.from({length:r/5},(l,c)=>new U().fromArray(n,c*3)),o=new Aa(a,!0);this.points=Array.from({length:r},(l,c)=>o.getPoint(c/r)),this.tangents=this.points.map((l,c)=>this.points[(c+2)%r].clone().sub(this.points[(c+r-2)%r]).normalize()),this.curvature=this.tangents.map((l,c)=>{const h=this.tangents[(c+3)%r],u=this.tangents[(c+r-3)%r];return((h.z-u.z)*l.x-(h.x-u.x)*l.z)/6}),this.profiles=zg(i,r);for(const[l,c]of i.ramps){const h=[];for(let d=0;d<c.length;d+=2){const v=this.points[(l+d/2*5)%r].clone();v.x+=c[d],v.z+=c[d+1],h.push(v)}const u=new Aa(h,!1),f=(h.length-1)*5;for(let d=0;d<=f;d++)this.counter.set(l+d,{point:u.getPoint(d/f),forward:d===0||d===f?this.tangents[l+d]:u.getTangent(d/f)})}this.cornerSpeed=Float32Array.from(this.curvature,l=>Math.min(50,Math.sqrt(7/Math.max(1e-4,Math.abs(l)))));for(let l=2*r-1;l>=0;l--){const c=l%r;this.cornerSpeed[c]=Math.min(this.cornerSpeed[c],Math.sqrt(this.cornerSpeed[(c+1)%r]**2+12))}}key;pack;length;points;tangents;curvature;profiles;counter=new Map;cornerSpeed;index(t){return Math.floor(La(t,this.length))}at(t){return this.profiles[this.index(t)]}}function Bg(s,t){const[e,n]=xi[s].locations[t];return{lat:n,lon:e,...Vg(n,e)}}function Vg(s,t,e){const i=Math.PI/180,r=6378137*t*i,a=6378137*Math.asinh(Math.tan(s*i));return{naver:e?"https://map.naver.com/p/search/"+encodeURIComponent("충주 "+e):`https://map.naver.com/p?c=${r.toFixed(2)},${a.toFixed(2)},17,0,0,0,dh`,google:"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(s+","+t)}}const Ki=6e3,Hg=[380,1190,2050,2750,3500,4400,5350];function Gg(s,t){const e=new Aa(s.map(([h,u])=>new U(h,0,u)),!0);e.arcLengthDivisions=Math.ceil(Ki*4/s.length)*s.length;const n=[0],i=[t[0][1]];let r=0;for(let h=1;h<=Ki;h++){h>t[r+1][0]&&r++;const[u,f]=t[r],[d,v]=t[r+1],p=fa(f,v,fc(h,u,d));n.push(n[h-1]+Math.sqrt(1-(p-i[h-1])**2)),i.push(p)}const a=n[Ki]/e.getLength(),o=h=>La(h,Ki),l=n.slice(0,Ki).map((h,u)=>e.getPointAt(h/n[Ki]).multiplyScalar(a).setY(i[u])),c=l.map((h,u)=>l[o(u+1)].clone().sub(l[o(u-1)]).normalize());return{points:l,tangents:c,curvature:c.map((h,u)=>{const f=c[o(u+10)],d=c[o(u-10)];return((f.z-d.z)*h.x-(f.x-d.x)*h.z)/20})}}const Wg={},ff=s=>Wg[s]??=Gg(...Ng[s]),qg=s=>ff(s).points.filter((t,e)=>e%10===0).map(({x:t,z:e})=>[t,e]);let Vs="lake",Qt,is=Ki,ns,fs=Xr("lake");function Ph(s,t){if(t){if(Qt?.pack===t)return;Qt=new Og(s,t),ns=Qt,is=Qt.length,fs=Xr(s)}else Qt=void 0,ns=ff(s),is=Ki,fs=za[s];Vs=s}const yi=s=>La(s,is);function Hs(s){const t=yi(s);for(let e=fs.length-1;e>0;e--)if(t>=fs[e].start)return e;return 0}function df(s){if(Qt)return Qt.at(s).tunnel>0;const t=yi(s);return(Vs==="lake"||Vs==="spa")&&t>=3670&&t<4250}function ke(s,t=!1){const e=yi(s),n=Math.floor(e),i=(n+1)%is,r=t?Qt?.counter.get(n):void 0,a=t?Qt?.counter.get(i):void 0,o=(r?.point??ns.points[n]).clone().lerp(a?.point??ns.points[i],e-n),l=(r?.forward??ns.tangents[n]).clone().lerp(a?.forward??ns.tangents[i],e-n).normalize();return{position:o,forward:l,right:new U(-l.z,0,l.x).normalize()}}const ll=s=>s==="normal"||s==="off"?s:"light",Lh=["taxi","porter","sedan","hatch","suv","bus","sedan","truck","suv","van","sedan","porter","suv"],Dh=[15002351,2369323,10002088,15526885,3817029,1845828,15790575,1382170,9118256,7238518,1987158],Xg=[2051994,15527662,2314118],Ih={west:0,lake:4,river:2,spa:7},Ri=4.44,sn=2.45;function Uh(s){const t=Math.max(0,Math.min(1,(38-Math.abs(s))/28));return t*t*(3-2*t)}class $g{constructor(t,e,n){this.length=t,this.density=e,this.map=n}length;density;map;vehicles=[];passing=0;clock=0;course;last=0;reset(){this.course=void 0,this.vehicles.length=0,this.passing=0,this.clock=0}setDensity(t){this.density!==t&&(this.density=t,this.reset())}populate(t,e){this.reset(),this.course=e;const{length:n,map:i}=this,r=Math.round((this.density==="normal"?36:18)*(i?n/6e3:1)),a=n/r,o=Ih[e]+Math.floor((t%n+n)%n/425);for(let l=0;l<r;l++)for(const c of[1,-1]){const h=l*2+ +(c<0),u=Lh[(o+h*5)%Lh.length],f=h*2.3,d=(c===1?35:48)+l*a+(l?a*.15*Math.sin(f):0),v=u==="taxi"?14514718:u==="truck"?2581680:u==="bus"?1476203:u==="porter"?Xg[h%3]:Dh[(h*3+Ih[e])%Dh.length];this.vehicles.push({kind:u,color:v,direction:c,phase:f,gap:d,distance:t+d,speed:i?i.at(t+d).speed/3.6:0,offset:c*Ri,braking:!1,passingLane:null,yaw:0})}}limitSpeed(t,e){const{map:n}=this;if(!n)return 1/0;let i=1/0;for(const r of this.vehicles){if(r.direction<0||r.gap<0||r.gap>180)continue;const a=n.at(t+r.gap),o=n.at(t+r.gap+52);if(da(a)-Yn(a)>sn&&da(o)-Yn(o)>sn&&Math.abs(e-r.offset)>sn)continue;const c=r.gap-(r.kind==="bus"||r.kind==="truck"?13:10);i=Math.min(i,Math.max(0,r.speed+Math.min(.63*c,Math.sqrt(Math.max(0,c)*12))))}return i}reverseSpeed(t){let e=10;for(const n of this.vehicles)n.direction>0&&n.gap<0&&n.gap>=-48&&Math.abs(t-n.offset)<=sn&&(e=Math.min(e,Math.max(0,(-n.gap-11)*.5)));return e}onRoad(t,e,n,i,r){const{length:a,vehicles:o}=this,l=o.length,c=t.at(e),h=c.median+1.13;for(let u=0;u<l;u++){const f=o[u],d=f.direction,v=t.at(f.distance),p=o[(u+2*d+l)%l],m=(d*(p.distance-f.distance)%a+a)%a,g=t.index(f.distance+d*13),y=Math.sqrt(4.5/Math.max(1e-4,Math.abs(t.curvature[g]))),_=Math.min(y,v.speed/3.6*(1.07+.09*Math.sin(f.phase+.066*this.clock)));let x=Math.min(_,Math.max(0,(m-12)*.65));const w=f.distance-e,S=w-a*Math.round(w/a),A=Uh(S),T=da(v),b=Yn(v);let M=T;if(d>0&&Math.abs(S)<70){const C=T-b>sn&&da(c)-Yn(c)>sn;S<0&&(!C||Math.abs(T-n)<sn)&&(C&&n-b>sn?M=T+(b-T)*A:x=Math.min(x,Math.max(0,(-S-12)*.77))),C&&Math.abs(S)<35?(f.passingLane??=S<0&&n-b>sn?1:0,M=f.passingLane?T+(b-T)*A:T,!r&&Math.abs(S)<12&&(n=f.passingLane?Math.max(n,Math.min(c.half-1.14,M+sn)):Math.min(n,Math.max(h,M-sn)))):f.passingLane=null}const R=f.speed;f.speed=Math.max(R-i*6,Math.min(x,R+i*2.1));let E=Math.min(f.speed*i,Math.max(0,m-11));d>0&&S<0&&Math.abs(M-n)<sn&&(E=Math.min(E,Math.max(0,-S-10))),f.distance+=d*E,f.braking=f.speed<R-i*1.5||f.speed<.35,f.gap=S+d*E;const P=M-f.offset*d;f.yaw=E?Math.atan(Math.max(-.14,Math.min(.14,P/E))):0,f.offset=d*M,Math.abs(f.gap)<40&&(this.passing=Math.max(this.passing,52/(52+f.gap**2+(f.offset-n)**2)))}return n}advance(t,e,n,i,r=!1){if(this.density==="off")return e;const a=this.course!==n||Math.abs(t-this.last)>30;if(a)this.populate(t,n);else if(i===0&&t===this.last)return e;if(this.last=t,this.clock+=i,this.passing=0,this.map)return this.onRoad(this.map,t,e,i,r);const o=n==="west"?13.4:17.2,{length:l}=this;for(const c of this.vehicles){const h=this.clock*.16+c.phase,u=(o+2.1*Math.sin(h))*i;c.distance+=c.direction*u;const f=c.distance-t;if(c.gap=f-l*Math.round(f/l),c.braking=Math.cos(h)<-.95,Math.abs(c.gap)>=38){c.passingLane=null,c.yaw=0,c.offset=c.direction*Ri;continue}const d=Uh(c.gap),v=e*c.direction;if(c.passingLane===null||r){const g=v>Ri-sn&&(r||!this.vehicles.some(y=>y.direction!==c.direction&&y.passingLane!==null&&y.passingLane<Ri));c.passingLane=g?Math.min(1.54,v-sn):Ri}const p=Ri+(c.passingLane-Ri)*d,m=p-c.offset*c.direction;c.yaw=u&&!a?Math.atan(Math.max(-.18,Math.min(.18,m/u))):0,c.offset=p*c.direction,r||(c.passingLane<Ri?e=c.direction*Math.max(v,-4.48+(4.48+c.passingLane+sn)*d):e=c.direction*Math.min(v,4.48-(4.48-Ri+sn)*d)),this.passing=Math.max(this.passing,52/(52+c.gap**2+(c.offset-e)**2))}return e}}const{clamp:dr,damp:pr}=Xn,Ys={coupe:{name:"스포츠 쿠페",note:"시원한 가속과 날렵한 코너링",top:180,power:1,turn:1,voice:1,hood:1.19,lift:0,soft:.7},hatch:{name:"해치백",note:"짧은 차체와 가벼운 핸들링",top:165,power:.91,turn:1.16,voice:1.24,hood:1.3,lift:.14,soft:1},sedan:{name:"세단",note:"부드러운 출발과 안정적인 순항",top:175,power:.84,turn:.88,voice:.89,hood:1.28,lift:.12,soft:1.1},suv:{name:"SUV",note:"높은 시야와 묵직한 움직임",top:155,power:.76,turn:.78,voice:.76,hood:1.52,lift:.38,soft:1.45}},yo=1.54,Nh=4.48,_o=[42,74,112,150,196],mr=820,Fh=6900;class pf{constructor(t="coupe",e="light"){this.model=t,this.traffic=new $g(is,e,Qt),Qt&&(this.offset=Yn(Qt.at(0)))}model;traffic;distance=0;odometer=0;speed=0;offset=yo;yaw=0;steer=0;gear=0;rpm=mr;braking=!1;throttle=0;signal=0;pitch=0;roll=0;push=0;lean=0;auto=!1;pitchRate=0;rollRate=0;shifting=0;reverseWait=0;impactRecovery=0;moveTo(t){this.distance=t,this.reset(),this.traffic.reset()}reset(){this.speed=this.yaw=this.steer=this.gear=this.pitch=this.roll=this.pitchRate=this.rollRate=0,this.push=this.lean=this.throttle=this.signal=0,this.offset=Qt?Yn(Qt.at(this.distance)):yo,this.rpm=mr,this.braking=!1,this.impactRecovery=this.reverseWait=this.shifting=0}pilot(){const t=Qt?Qt.at(this.distance).speed/3.6:19,e=Qt?Qt.cornerSpeed[Qt.index(this.distance+this.speed*.8)]*.8:30,n=Math.min(t,e,this.traffic.limitSpeed(this.distance,this.offset));return{up:this.speed<n-.25,down:this.speed>n+1.6&&this.speed>.5,left:!1,right:!1}}step(t,e){const n=this.auto?this.pilot():t,{top:i,power:r,turn:a,soft:o}=Ys[this.model],l=i/3.6,c=this.speed,h=Math.abs(c),u=ns.tangents[Math.floor(yi(this.distance))].y;if(this.braking=n.down&&c>=0||n.up&&c<0,(!n.down||n.up)&&(this.reverseWait=0),this.shifting=Math.max(0,this.shifting-e),this.throttle=pr(this.throttle,n.up&&c>=0?1:0,9,e),this.braking&&h>0||n.up&&n.down)this.speed=Math.sign(c)*Math.max(0,h-11.5*e);else if(n.up){const b=h/l,M=this.shifting>0?.25:1;this.speed=Math.min(l,h+(r*M*(7.9-4.1*b-1.3*b*b)-u*7)*e)}else if(n.down)this.reverseWait+=e,(this.reverseWait>=.35||c<0)&&(this.speed=-Math.min(10,h+5*e),this.braking=!1);else{const b=.85+h*.03+h*h*7e-4,M=h>.4?u*7*Math.sign(c):0;this.speed=Math.sign(c)*Math.max(0,h-(b+M)*e)}const f=Qt?.at(this.distance);if(Qt){const b=Math.min(Qt.cornerSpeed[Qt.index(this.distance)],this.traffic.limitSpeed(this.distance,this.offset));this.speed>b&&(this.speed=Math.max(b,h-10.5*e),this.braking=this.speed<h-.025),this.speed<0&&(this.speed=Math.max(this.speed,-this.traffic.reverseSpeed(this.offset)))}const d=n.steer??Number(n.right)-Number(n.left),v=ns.curvature[Math.floor(yi(this.distance))],p=Math.sign(this.speed);this.impactRecovery=Math.max(0,this.impactRecovery-e),this.steer=pr(this.steer,this.impactRecovery?0:d,7.5,e);const m=f?kg(f,this.offset):this.offset<0?-yo:yo,g=d?0:dr((m-this.offset)*.8,-1,1),y=dr(v*h*h*.052,-.85,.85),_=this.steer*a*(5.4/(13+h))+p*(g-y)/(5+h),x=dr(_,-.24,.24)*Math.min(h/5,1);this.impactRecovery||(this.yaw=pr(this.yaw,x,8,e)),this.signal=Math.abs(d)>.5&&f&&f.lanes>1&&h>6?Math.sign(d):0;const w=this.speed*e;if(this.odometer+=Math.abs(w),this.distance+=w*Math.cos(this.yaw)/(1-this.offset*v),this.offset+=w*Math.sin(this.yaw),Qt){const b=Qt.at(this.distance),M=dr(this.offset,b.median+1.13,b.half-1.14);M!==this.offset&&(this.offset=M,this.yaw*=Math.exp(-e*20))}else if(Math.abs(this.offset)>Nh){const b=Math.sign(this.offset);this.offset=b*Nh,this.speed*=.62,this.yaw=-b*p*.135,this.steer=0,this.impactRecovery=.24}this.offset=this.traffic.advance(this.distance,this.offset,Vs,e,this.speed===0),this.push=pr(this.push,dr((this.speed-c)/e,-12,9),14,e),this.lean=pr(this.lean,dr(this.speed*this.speed*v+this.speed*this.steer*.9*a,-8,8),10,e),this.pitchRate+=((this.push*.0036*o-this.pitch)*95-this.pitchRate*10.5)*e,this.pitch+=this.pitchRate*e,this.rollRate+=((-this.lean*.0062*o-this.roll)*80-this.rollRate*10)*e,this.roll+=this.rollRate*e;const S=this.speed*3.6;if(S<-.4)this.gear=-1;else if(S<.4)this.gear=0;else{const b=Math.max(1,this.gear);let M=b;b<_o.length&&S>_o[b-1]*(.72+.26*this.throttle)?M=b+1:b>1&&S<_o[b-2]*(.5+.22*this.throttle)&&(M=b-1),M!==this.gear&&(this.gear>0&&(this.shifting=.2),this.gear=M)}const A=this.gear<0?mr-105*S:this.gear?mr+(Fh-mr)*S/_o[this.gear-1]:mr,T=this.gear===1?this.throttle*900*(1-Math.min(1,S/24)):0;this.rpm=pr(this.rpm,Math.min(Fh,A+T),this.shifting?16:11,e)}}const a1=[0,2,5,7,9,12,14,17,19,21,24],Yg=146.83,zh=.46;function jg(s,t,e){const n=Math.min(4.2,2.2+220/t),i=new Float32Array(Math.floor(s*n)),r=s/t,a=Math.floor(r),o=new Float32Array(a+1);let l=0;for(let g=0;g<=a;g++)l+=(Math.random()*2-1-l)*e,o[g]=l;const c=Math.floor(a*.17),h=o.slice();for(let g=0;g<=a;g++)o[g]=h[g]-.7*h[(g+a-c)%a];const u=Math.pow(.001,1/(t*n*.92)),f=r-a;let d=0,v=0;for(let g=0;g<i.length;g++){const y=o[d],_=o[(d+1)%a],x=y+(_-y)*f;i[g]=x;const w=(x*.62+v*.38)*u;v=x,o[d]=w,d=(d+1)%a}let p=0;for(const g of i)p=Math.max(p,Math.abs(g));const m=s*.4;for(let g=0;g<i.length;g++)i[g]*=.8/p*Math.min(1,(i.length-g)/m);return i}class Zg{constructor(t,e){this.ctx=t,this.bus=new GainNode(t,{gain:0});const n=new DelayNode(t,{delayTime:.29}),i=new DelayNode(t,{delayTime:.41}),r=new BiquadFilterNode(t,{type:"lowpass",frequency:1900}),a=new GainNode(t,{gain:.3}),o=new GainNode(t,{gain:.36});this.bus.connect(e),this.bus.connect(a).connect(r),r.connect(n).connect(new StereoPannerNode(t,{pan:-.5})).connect(e),r.connect(i).connect(new StereoPannerNode(t,{pan:.5})).connect(e),n.connect(o).connect(r),i.connect(o)}ctx;strings=[];bus;timer=0;next=0;degree=5;bar=0;string(t){let e=this.strings[t];if(!e){const n=jg(this.ctx.sampleRate,Yg*2**(a1[t]/12),.42);e=this.ctx.createBuffer(1,n.length,this.ctx.sampleRate),e.copyToChannel(n,0),this.strings[t]=e}return e}play(t,e,n,i=!1){const r=new AudioBufferSourceNode(this.ctx,{buffer:this.string(t)}),a=new GainNode(this.ctx,{gain:n});if(i)for(let o=0;o<9;o++)r.playbackRate.setValueAtTime(1+(o%2?.011:-.007)*(1-o/10),e+.28+o*.085);r.connect(a).connect(new StereoPannerNode(this.ctx,{pan:(t/a1.length-.5)*.5})).connect(this.bus),r.start(e)}phrase(){const{ctx:t}=this,e=t.currentTime;for(this.next<e&&(this.next=e+.15);this.next<e+2.4;){const n=this.next,i=this.bar%8===7,r=this.bar%4===3&&Math.random()<.45;if(this.play(i?0:[0,3,1,2][Math.floor(this.bar/2)%4],n,.34),!r){const a=[0,2,3,5].filter(o=>o===0||Math.random()<.62);for(const o of a){const l=[-2,-1,-1,1,1,2,3,-3][Math.floor(Math.random()*8)];this.degree=Math.max(3,Math.min(a1.length-1,this.degree+l)),i&&o===a[a.length-1]&&(this.degree=5);const c=o*zh+(Math.random()-.5)*.02;this.play(this.degree,n+c,.3+Math.random()*.14,Math.random()<.3),Math.random()<.16&&this.play(Math.max(0,this.degree-1),n+c-.085,.16)}}this.bar++,this.next=n+zh*6}}set(t){this.bus.gain.setTargetAtTime(t,this.ctx.currentTime,.7),t>0&&!this.timer?(this.phrase(),this.timer=window.setInterval(()=>this.phrase(),700)):t===0&&this.timer&&(clearInterval(this.timer),this.timer=0)}}const Tr=()=>Math.random()*2-1;function Jg(s){const t=s.sampleRate,e=s.createBuffer(1,t*2,t),n=e.getChannelData(0),i=[1,.85,.32,.98,.4,.32,.88,.39];for(let r=0;r<320;r++){const a=Math.round(t*(r/160+.00115*(1+Tr()))),o=i[r%8]*(1+Tr()*.23),l=112+13*Tr();for(let c=0;c<t*.019;c++){const h=c/t;n[(a+c)%n.length]+=o*Math.exp(-245*h)*(Math.sin(2*Math.PI*l*h)+.34*Math.sin(2*Math.PI*262*h)+Tr()*.34)}}return e}function Kg(s,t){const e=s.sampleRate,n=8,i=s.createBuffer(2,e*n,e);for(let r=0;r<2;r++){const a=i.getChannelData(r),o=(l,c,h,u,f,d)=>{let v=0;for(let p=0;p<c*e;p++){const m=p/(c*e),g=h+(u-h)*m+Math.sin(m*d*6.283)*260;v+=g/e*6.283,a[(Math.floor(l*e)+p)%a.length]+=Math.sin(v)*Math.sin(Math.PI*m)**2*f}};if(t)for(let l=0;l<3;l++){const c=4100+l*430+Tr()*90;for(let h=l*.13;h<n;h+=.62+l*.1)for(let u=0;u<4;u++)o(h+u*.052,.034,c,c-60,.1,0)}else for(let l=0;l<11;l++){const c=Math.random()*n,h=2500+Math.random()*2600;for(let u=0;u<2+Math.random()*4;u++)o(c+u*.16,.06+Math.random()*.09,h,h*(.75+Math.random()*.5),.12+Math.random()*.1,Math.random()*3)}}return i}function Qg(s){const t=new GainNode(s,{gain:0}),e=new GainNode(s),n=new DynamicsCompressorNode(s,{threshold:-12,knee:6,ratio:5});e.connect(n).connect(t).connect(s.destination);const i=new AudioBufferSourceNode(s,{buffer:Jg(s),loop:!0,playbackRate:.34}),r=new BiquadFilterNode(s,{type:"lowpass",frequency:470,Q:-3}),a=new GainNode(s,{gain:.2});i.connect(new BiquadFilterNode(s,{type:"highpass",frequency:32})).connect(r).connect(a).connect(e),i.start();const o=s.createBuffer(2,s.sampleRate*3,s.sampleRate);for(let d=0;d<2;d++){const v=o.getChannelData(d);for(let p=0;p<v.length;p++)v[p]=Tr()}const l=(d,v)=>{const p=new AudioBufferSourceNode(s,{buffer:o,loop:!0}),m=new BiquadFilterNode(s,{type:"bandpass",frequency:d,Q:v}),g=new GainNode(s,{gain:0});return p.connect(m).connect(g).connect(e),p.start(0,Math.random()*o.duration),{level:g.gain,frequency:m.frequency}},c=[!1,!0].map(d=>{const v=new AudioBufferSourceNode(s,{buffer:Kg(s,d),loop:!0}),p=new GainNode(s,{gain:0});return v.connect(p).connect(e),v.start(),p.gain}),h=new GainNode(s,{gain:0}),u=new DelayNode(s,{delayTime:.104}),f=new BiquadFilterNode(s,{type:"lowpass",frequency:1350});return e.connect(h).connect(u).connect(f).connect(n),f.connect(new GainNode(s,{gain:.46})).connect(u),{ctx:s,master:t,engine:i,exhaust:r,motor:a,send:h,nature:c,music:new Zg(s,n),road:l(210,.5),wind:l(250,.55),tyre:l(1050,1.2),rain:l(2900,.4),passing:l(390,.65),bump:l(95,.8)}}class t6{graph;playing=!1;level=.5;musicOn=!1;gear=0;joint=0;prepare(){if(!(typeof AudioContext>"u"))try{this.graph??=Qg(new AudioContext),this.graph.ctx.state!=="running"&&this.graph.ctx.resume().catch(()=>{})}catch{this.playing=!1}}start(){this.prepare(),this.playing=!0,this.volume(this.level),this.music(this.musicOn)}volume(t){if(this.level=Math.max(0,Math.min(1,t)),!this.graph)return;const{master:e,ctx:n}=this.graph;e.gain.setTargetAtTime(this.playing?this.level:0,n.currentTime,.025)}music(t){this.musicOn=t,this.graph?.music.set(t&&this.playing?.5:0)}pause(){this.playing=!1,this.volume(this.level),this.graph?.music.set(0)}update(t,e){const{graph:n}=this;if(!n||!this.playing)return;const i=n.ctx.currentTime,r=(g,y,_)=>g.setTargetAtTime(y,i,_),a=Math.abs(t.speed),o=a/50,l=t.braking?0:t.throttle,c=t.braking?Math.min(1,a/9):Math.abs(t.steer)*.65,h=df(t.distance),u=e.weather==="rain",f=e.weather==="snow",d=e.season!=="winter"&&e.weather==="clear"&&!e.classic,v=e.time==="night";r(n.engine.playbackRate,Ys[t.model].voice*t.rpm/2400,.036),r(n.exhaust.frequency,320+260*l+t.rpm*.026,.06),r(n.motor.gain,.15+.16*l,.055),r(n.rain.level,u&&!h?.1+o*.08:0,.14),r(n.passing.level,(.19+o*.16)*t.traffic.passing,.05),r(n.wind.level,.3*o**2+.015,.12),r(n.wind.frequency,145+185*o,.15),r(n.road.level,Math.min(.2,o*.34)*(f?.55:u?1.35:1),.1),r(n.road.frequency,(u?520:170)+o*160,.12),r(n.tyre.level,o*(.03+.2*c*c)*(f?.3:1),.06),r(n.tyre.frequency,740+790*c,.05),r(n.send.gain,h?.48:0,.09);const p=d&&!h?Math.max(.1,1-o*2.2):0;r(n.nature[0],v||e.time==="sunset"?0:p*.2,.6),r(n.nature[1],v&&e.season!=="spring"?p*.16:0,.6);const m=Math.floor(t.distance/40);m!==this.joint&&a>5&&Math.abs(m-this.joint)===1&&this.thump(.09+o*.12),this.joint=m,t.gear!==this.gear&&t.gear>1&&this.thump(.07),this.gear=t.gear}thump(t){const{bump:e,ctx:n}=this.graph,i=n.currentTime;e.level.cancelScheduledValues(i),e.level.setTargetAtTime(t,i,.004),e.level.setTargetAtTime(0,i+.012,.05)}chime(){const{graph:t}=this;!t||!this.playing||[784,1175,1568].forEach((e,n)=>{const i=t.ctx.currentTime+n*.11,r=new OscillatorNode(t.ctx,{type:"sine",frequency:e}),a=new GainNode(t.ctx,{gain:0});a.gain.setValueAtTime(0,i),a.gain.linearRampToValueAtTime(.13,i+.012),a.gain.exponentialRampToValueAtTime(4e-4,i+.9),r.connect(a).connect(t.master),r.start(i),r.stop(i+1)})}shutter(){const{graph:t}=this;t&&(this.playing=!0,this.volume(this.level),this.thump(.5))}}function Xt(s,t){let e=Math.imul(s|0,668265261)^Math.imul(t|0,374761393);return e=Math.imul(e^e>>>15,2246822507),e=Math.imul(e^e>>>13,3266489909),((e^e>>>16)>>>0)/4294967296}function gn(s,t){const e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n,a=i*i*(3-2*i),o=r*r*(3-2*r),l=Xt(e,n),c=Xt(e+1,n),h=Xt(e,n+1),u=Xt(e+1,n+1);return l+(c-l)*a+(h-l)*o+(l-c-h+u)*a*o}function e6(s,t,e=4){let n=0,i=.5,r=0;for(let a=0;a<e;a++)n+=gn(s,t)*i,r+=i,i*=.5,s=s*2.03+17.3,t=t*2.03-9.1;return n/r}function mf(s){let t=s|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const de=(s,t,e)=>s<t?t:s>e?e:s,n6=(s,t,e)=>s+(t-s)*e,dc=(s,t,e)=>{const n=de((e-s)/(t-s),0,1);return n*n*(3-2*n)};var kh={},i6=(function(s,t,e,n,i){var r=new Worker(kh[t]||(kh[t]=URL.createObjectURL(new Blob([s+';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'],{type:"text/javascript"}))));return r.onmessage=function(a){var o=a.data,l=o.$e$;if(l){var c=new Error(l[0]);c.code=l[1],c.stack=l[2],i(c,null)}else i(null,o)},r.postMessage(e,n),r}),wn=Uint8Array,Us=Uint16Array,gf=Int32Array,n0=new wn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),i0=new wn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),vf=new wn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),xf=function(s,t){for(var e=new Us(31),n=0;n<31;++n)e[n]=t+=1<<s[n-1];for(var i=new gf(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)i[r]=r-e[n]<<5|n;return{b:e,r:i}},yf=xf(n0,2),s0=yf.b,s6=yf.r;s0[28]=258,s6[258]=28;var r6=xf(i0,0),_f=r6.b,$o=new Us(32768);for(var Pe=0;Pe<32768;++Pe){var Wi=(Pe&43690)>>1|(Pe&21845)<<1;Wi=(Wi&52428)>>2|(Wi&13107)<<2,Wi=(Wi&61680)>>4|(Wi&3855)<<4,$o[Pe]=((Wi&65280)>>8|(Wi&255)<<8)>>1}var Pr=(function(s,t,e){for(var n=s.length,i=0,r=new Us(t);i<n;++i)s[i]&&++r[s[i]-1];var a=new Us(t);for(i=1;i<t;++i)a[i]=a[i-1]+r[i-1]<<1;var o;if(e){o=new Us(1<<t);var l=15-t;for(i=0;i<n;++i)if(s[i])for(var c=i<<4|s[i],h=t-s[i],u=a[s[i]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[$o[u]>>l]=c}else for(o=new Us(n),i=0;i<n;++i)s[i]&&(o[i]=$o[a[s[i]-1]++]>>15-s[i]);return o}),ka=new wn(288);for(var Pe=0;Pe<144;++Pe)ka[Pe]=8;for(var Pe=144;Pe<256;++Pe)ka[Pe]=9;for(var Pe=256;Pe<280;++Pe)ka[Pe]=7;for(var Pe=280;Pe<288;++Pe)ka[Pe]=8;var Mf=new wn(32);for(var Pe=0;Pe<32;++Pe)Mf[Pe]=5;var wf=Pr(ka,9,1),bf=Pr(Mf,5,1),No=function(s){for(var t=s[0],e=1;e<s.length;++e)s[e]>t&&(t=s[e]);return t},Wn=function(s,t,e){var n=t/8|0;return(s[n]|s[n+1]<<8)>>(t&7)&e},Fo=function(s,t){var e=t/8|0;return(s[e]|s[e+1]<<8|s[e+2]<<16)>>(t&7)},Sf=function(s){return(s+7)/8|0},Ef=function(s,t,e){return(t==null||t<0)&&(t=0),(e==null||e>s.length)&&(e=s.length),new wn(s.subarray(t,e))},Tf=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Un=function(s,t,e){var n=new Error(t||Tf[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,Un),!e)throw n;return n},r0=function(s,t,e,n){var i=s.length,r=n?n.length:0;if(!i||t.f&&!t.l)return e||new wn(0);var a=!e,o=a||t.i!=2,l=t.i;a&&(e=new wn(i*3));var c=function(Ut){var te=e.length;if(Ut>te){var V=new wn(Math.max(te*2,Ut));V.set(e),e=V}},h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,v=t.d,p=t.m,m=t.n,g=i*8;do{if(!d){h=Wn(s,u,1);var y=Wn(s,u+1,3);if(u+=3,y)if(y==1)d=wf,v=bf,p=9,m=5;else if(y==2){var S=Wn(s,u,31)+257,A=Wn(s,u+10,15)+4,T=S+Wn(s,u+5,31)+1;u+=14;for(var b=new wn(T),M=new wn(19),R=0;R<A;++R)M[vf[R]]=Wn(s,u+R*3,7);u+=A*3;for(var E=No(M),P=(1<<E)-1,C=Pr(M,E,1),R=0;R<T;){var F=C[Wn(s,u,P)];u+=F&15;var _=F>>4;if(_<16)b[R++]=_;else{var D=0,O=0;for(_==16?(O=3+Wn(s,u,3),u+=2,D=b[R-1]):_==17?(O=3+Wn(s,u,7),u+=3):_==18&&(O=11+Wn(s,u,127),u+=7);O--;)b[R++]=D}}var k=b.subarray(0,S),X=b.subarray(S);p=No(k),m=No(X),d=Pr(k,p,1),v=Pr(X,m,1)}else Un(1);else{var _=Sf(u)+4,x=s[_-4]|s[_-3]<<8,w=_+x;if(w>i){l&&Un(0);break}o&&c(f+x),e.set(s.subarray(_,w),f),t.b=f+=x,t.p=u=w*8,t.f=h;continue}if(u>g){l&&Un(0);break}}o&&c(f+131072);for(var q=(1<<p)-1,it=(1<<m)-1,et=u;;et=u){var D=d[Fo(s,u)&q],lt=D>>4;if(u+=D&15,u>g){l&&Un(0);break}if(D||Un(2),lt<256)e[f++]=lt;else if(lt==256){et=u,d=null;break}else{var vt=lt-254;if(lt>264){var R=lt-257,ht=n0[R];vt=Wn(s,u,(1<<ht)-1)+s0[R],u+=ht}var j=v[Fo(s,u)&it],rt=j>>4;j||Un(3),u+=j&15;var X=_f[rt];if(rt>3){var ht=i0[rt];X+=Fo(s,u)&(1<<ht)-1,u+=ht}if(u>g){l&&Un(0);break}o&&c(f+131072);var pt=f+vt;if(f<X){var xt=r-X,bt=Math.min(X,pt);for(xt+f<0&&Un(3);f<bt;++f)e[f]=n[xt+f]}for(;f<pt;++f)e[f]=e[f-X]}}t.l=d,t.p=et,t.b=f,t.f=h,d&&(h=1,t.m=p,t.d=v,t.n=m)}while(!h);return f!=e.length&&a?Ef(e,0,f):e.subarray(0,f)},a6=new wn(0),o6=function(s,t){var e={};for(var n in s)e[n]=s[n];for(var n in t)e[n]=t[n];return e},Oh=function(s,t,e){for(var n=s(),i=s.toString(),r=i.slice(i.indexOf("[")+1,i.lastIndexOf("]")).replace(/\s+/g,"").split(","),a=0;a<n.length;++a){var o=n[a],l=r[a];if(typeof o=="function"){t+=";"+l+"=";var c=o.toString();if(o.prototype)if(c.indexOf("[native code]")!=-1){var h=c.indexOf(" ",8)+1;t+=c.slice(h,c.indexOf("(",h))}else{t+=c;for(var u in o.prototype)t+=";"+l+".prototype."+u+"="+o.prototype[u].toString()}else t+=c}else e[l]=o}return t},Mo=[],l6=function(s){var t=[];for(var e in s)s[e].buffer&&t.push((s[e]=new s[e].constructor(s[e])).buffer);return t},c6=function(s,t,e,n){if(!Mo[e]){for(var i="",r={},a=s.length-1,o=0;o<a;++o)i=Oh(s[o],i,r);Mo[e]={c:Oh(s[a],i,r),e:r}}var l=o6({},Mo[e].e);return i6(Mo[e].c+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];onmessage="+t.toString()+"}",e,l,l6(l),n)},h6=function(){return[wn,Us,gf,n0,i0,vf,s0,_f,wf,bf,$o,Tf,Pr,No,Wn,Fo,Sf,Ef,Un,r0,d6,Af,Rf]},u6=function(){return[Cf]},Af=function(s){return postMessage(s,[s.buffer])},Rf=function(s){return s&&{out:s.size&&new wn(s.size),dictionary:s.dictionary}},f6=function(s,t,e,n,i,r){var a=c6(e,n,i,function(o,l){a.terminate(),r(o,l)});return a.postMessage([s,t],t.consume?[s.buffer]:[]),function(){a.terminate()}},Cf=function(s,t){return((s[0]&15)!=8||s[0]>>4>7||(s[0]<<8|s[1])%31)&&Un(6,"invalid zlib data"),(s[1]>>5&1)==+!t&&Un(6,"invalid zlib data: "+(s[1]&32?"need":"unexpected")+" dictionary"),(s[1]>>3&4)+2};function d6(s,t){return r0(s,{i:2},t&&t.out,t&&t.dictionary)}function p6(s,t,e){return e||(e=t,t={}),typeof e!="function"&&Un(7),f6(s,t,[h6,u6,function(){return[Bh]}],function(n){return Af(Bh(n.data[0],Rf(n.data[1])))},5,e)}function Bh(s,t){return r0(s.subarray(Cf(s,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var m6=typeof TextDecoder<"u"&&new TextDecoder,g6=0;try{m6.decode(a6,{stream:!0}),g6=1}catch{}var ue=(s=>(s[s.Open=0]="Open",s[s.Broadleaf=1]="Broadleaf",s[s.Conifer=2]="Conifer",s[s.Field=3]="Field",s[s.Paddy=4]="Paddy",s[s.Built=5]="Built",s[s.Water=6]="Water",s[s.Orchard=7]="Orchard",s[s.Reed=8]="Reed",s[s.Lawn=9]="Lawn",s[s.Rock=10]="Rock",s))(ue||{}),le=(s=>(s[s.House=0]="House",s[s.Villa=1]="Villa",s[s.Apartment=2]="Apartment",s[s.Shop=3]="Shop",s[s.Office=4]="Office",s[s.Factory=5]="Factory",s[s.School=6]="School",s[s.Public=7]="Public",s[s.Hotel=8]="Hotel",s[s.Greenhouse=9]="Greenhouse",s[s.Barn=10]="Barn",s[s.Church=11]="Church",s[s.Shed=12]="Shed",s))(le||{});class ra{constructor(t){this.bytes=t}bytes;at=0;next(){let t=0,e=1,n;do n=this.bytes[this.at++],t+=(n&127)*e,e*=128;while(n>127);return t%2?-(t+1)/2:t/2}}function v6(s,t,e){const n=t*e,i=new Int32Array(n);for(let r=0,a=0;r<t;r++)for(let o=0;o<e;o++,a++){const l=s[a]|s[n+a]<<8,c=l>>1^-(l&1);i[a]=c+(o?i[a-1]:0)+(r?i[a-e]:0)-(r&&o?i[a-e-1]:0)}return i}const x6=s=>new Promise((t,e)=>p6(s,(n,i)=>n?e(n):t(i)));async function y6(s,t){const e=await fetch(s);if(!e.ok)throw new Error(`${s}: ${e.status}`);const n=Number(e.headers.get("content-length"))||0;if(!t||!n||!e.body)return new Uint8Array(await e.arrayBuffer());const i=e.body.getReader(),r=[];let a=0;for(;;){const{done:c,value:h}=await i.read();if(c)break;r.push(h),a+=h.length,t(Math.min(1,a/n))}const o=new Uint8Array(a);let l=0;for(const c of r)o.set(c,l),l+=c.length;return o}async function _6(s,t){const e=await x6(await y6(s,t)),n=new DataView(e.buffer,e.byteOffset);if(String.fromCharCode(...e.subarray(0,4))!=="CJ02")throw new Error("Unexpected world file");const i=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(e.subarray(8,8+i))),a=e.subarray(8+i),o=y=>{const{at:_,size:x}=r.sections[y];return a.subarray(_,_+x)},l=y=>{const{rows:_,cols:x,step:w}=r.sections[y];return{data:v6(o(y),_,x),rows:_,cols:x,step:w}},c=[];{const y=new ra(o("path"));let _=0,x=0,w=0;for(let S=0;S<r.sections.path.points;S++)_+=y.next(),x+=y.next(),w+=y.next(),c.push(_/100,x/100,w/100)}let h=0,u=0;const f=(y,_,x)=>{const w=new Float32Array(_*2);let S=h+=y.next(),A=u+=y.next();w[0]=S*x,w[1]=A*x;for(let T=1;T<_;T++)S+=y.next(),A+=y.next(),w[2*T]=S*x,w[2*T+1]=A*x;return w},d=[];{const y=new ra(o("houses"));for(let _=0;_<r.counts.buildings;_++){const x=y.next(),w=y.next()/10,S=y.next(),A=y.next(),T=f(y,y.next(),.1),b=P=>(((P&31)+.5)/32)**2*.42;let M=0,R=0,E=0;for(let P=0;P<T.length;P+=2)M+=2*T[P]/T.length,R+=2*T[P+1]/T.length;for(let P=0;P<T.length;P+=2)E=Math.max(E,Math.hypot(T[P]-M,T[P+1]-R));d.push({kind:x,height:w,tone:[b(S>>10),b(S>>5),b(S)],label:A?r.labels[A-1]:"",ring:T,x:M,z:R,radius:E})}}h=u=0;const v=[];{const y=new ra(o("roads"));for(let _=0;_<r.counts.roads;_++){const x=y.next(),w=y.next()/10,S=y.next(),A=r.roadNames[y.next()];v.push({kind:x,width:w,bridge:!!(S&1),tunnel:!!(S&2),name:A,points:f(y,y.next(),.2)})}}h=u=0;const p=[];{const y=new ra(o("patches"));for(let _=0;_<r.counts.patches;_++){const x=y.next();p.push({kind:x,ring:f(y,y.next(),.2)})}}h=u=0;const m=[];{const y=new ra(o("water"));for(let _=0;_<r.counts.water;_++){const x=y.next()/10,w=[];for(let S=y.next();S>0;S--)w.push(f(y,y.next(),1));m.push({level:x,rings:w})}}const g=l("far");return{key:r.key,origin:r.origin,box:r.box,levels:r.levels,scale:r.scale,path:c,route:r.route,ground:l("ground"),shore:l("shore"),body:o("body"),cover:o("cover"),coverCols:r.sections.cover.cols,coverRows:r.sections.cover.rows,far:{...g,step:r.far.step,x:r.far.x,z:r.far.z,size:r.far.size},houses:d,lanes:v,patches:p,water:m,places:r.places}}class M6{constructor(t){this.ground=t}ground;take="follow";age=0;length=0;side=1;count=0;fixed=new U;shot={eye:new U,target:new U,fov:40};fresh=!0;reset(){this.age=this.length=0}clear(t,e){const{ground:n}=this;for(let i=0;i<=9;i++){const r=i/10,a=t.x+(e.x-t.x)*r,o=t.z+(e.z-t.z)*r,l=t.y+(e.y-t.y)*r,c=n.cover(a,o),h=c===ue.Broadleaf||c===ue.Conifer?13:c===ue.Built?9:.8,u=n.passes(a,o)[0];if(l<n.height(a,o)+(u&&u.out<3.5?.7:h))return!1}return!0}choose(t){const e=["aerial","follow","roadside","lead","aerial","beside","follow","roadside"],n=Qt.at(t.distance).tunnel===0&&Qt.at(t.distance+60).tunnel===0;this.age=0,this.fresh=!0;for(let i=0;i<8;i++){const r=this.count++,a=n?e[r%e.length]:"lead",o=ke(t.distance);if(this.take=a,this.side=gn(r*3.7,1.2)>.5?1:-1,a==="roadside"){const l=ke(t.distance+Math.max(45,t.speed*3.4)),c=Qt.at(t.distance+60);if(this.fixed.copy(l.position).addScaledVector(l.right,this.side*(c.half+2.1)),this.fixed.y=Math.max(l.position.y+.9,this.ground.height(this.fixed.x,this.fixed.z)+1.1),this.length=6.5,!this.clear(this.fixed,o.position.clone().setY(o.position.y+1)))continue}else if(a==="aerial"){const l=95+70*gn(r,9.1);if(this.fixed.copy(o.right).multiplyScalar(this.side*l).addScaledVector(o.forward,60),this.fixed.y=l*.42,this.length=9,!this.clear(o.position.clone().add(this.fixed),o.position.clone().setY(o.position.y+2)))continue}else this.length=a==="follow"?8:6;return}this.take="follow",this.length=7}next(t,e){this.age+=e,this.fresh=!1;const n=ke(t.distance),i=n.position.clone().addScaledVector(n.right,t.offset),{shot:r}=this;(this.age>this.length||this.take==="roadside"&&this.fixed.clone().sub(i).dot(n.forward)<-26)&&this.choose(t);const a=this.age;if(this.take==="roadside")r.eye.copy(this.fixed),r.target.copy(i).setY(i.y+.8),r.fov=Math.max(11,Math.min(46,Math.atan(4.2/Math.max(6,r.eye.distanceTo(i)))*360/Math.PI));else if(this.take==="aerial"){const o=this.fixed.clone().applyAxisAngle(new U(0,1,0),a*.03*this.side);r.eye.copy(i).add(o),r.eye.y=Math.max(r.eye.y,this.ground.height(r.eye.x,r.eye.z)+24),r.target.copy(i).addScaledVector(n.forward,22),r.fov=34}else if(this.take==="lead")r.eye.copy(i).addScaledVector(n.forward,8.4).addScaledVector(n.right,this.side*(1.1+a*.12)-t.offset*.1),r.eye.y+=1.05,r.target.copy(i).setY(i.y+.85),r.fov=46;else if(this.take==="beside"){const o=Qt.at(t.distance),l=this.side>0?Math.min(5.4,o.half-t.offset+1.2):-5.8;r.eye.copy(i).addScaledVector(n.right,l).addScaledVector(n.forward,3.4-a*.7),r.eye.y=Math.max(i.y+.95,this.ground.height(r.eye.x,r.eye.z)+.7),r.target.copy(i).addScaledVector(n.forward,.3).setY(i.y+.8),r.fov=50}else{const o=ke(t.distance-15-a*.5);r.eye.copy(o.position).addScaledVector(o.right,t.offset*.6+Math.sin(a*.22)*1.6),r.eye.y=Math.max(r.eye.y,i.y)+(Qt.at(t.distance).tunnel?2.6:4.4+a*.25),r.target.copy(ke(t.distance+26).position).setY(i.y+1.2),r.fov=40}return r}}function Vh(s,t,e,n){const[i,r]=e.shift??[0,0],a=new U(t.x+i,0,t.z+r),o=(e.from+e.sweep*(n-.5))*Math.PI/180;a.y=s.height(a.x,a.z)+e.aim;const l=new U(a.x+Math.sin(o)*e.far,a.y-e.aim+e.up,a.z-Math.cos(o)*e.far);return l.y=Math.max(l.y,s.height(l.x,l.z)+2.5),{eye:l,target:a,fov:e.fov}}const vi=[{id:"cherry-road",course:"lake",name:"충주댐 벚꽃길",english:"Chungju Dam Cherry Blossom Road",kind:"꽃길",from:120,to:620,x:1560,z:-2566,lead:"댐으로 오르는 길을 따라 봄이 먼저 도착하는 곳",story:"4월이면 충주댐 아래 도로와 산책로가 벚꽃으로 뒤덮입니다. 예전부터 봄나들이 행사와 벚꽃 걷기가 열려 온 충주의 대표 봄 드라이브 코스입니다.",tip:"댐 아래 공원에 차를 세우고 순환 산책로를 걸어 보세요.",best:"봄 · 아침",search:"충주댐 벚꽃길",orbit:{far:62,up:17,from:292,sweep:30,aim:3,fov:46}},{id:"dam",course:"lake",name:"충주댐",english:"Chungju Dam",kind:"댐",from:1010,to:1560,x:2357,z:-2178,lead:"남한강을 막아 내륙의 바다를 만든 댐",story:"1985년에 완공된 높이 97.5m, 길이 447m의 콘크리트 중력댐입니다. 저수용량은 약 27억 5천만 ㎥로, 이 댐이 만든 충주호는 홍수를 막고 수도권에 물과 전기를 보냅니다.",tip:"댐 위쪽 물문화관 일대에서 호수와 댐을 함께 볼 수 있습니다.",best:"가을 · 노을",search:"충주댐",orbit:{far:520,up:95,from:292,sweep:40,aim:40,fov:38}},{id:"jongdaengi",course:"lake",name:"종댕이길",english:"Jongdaengi Lakeside Trail",kind:"숲길",from:5700,to:6180,x:2810,z:1203,lead:"심항산을 돌며 충주호 물가를 걷는 숲길",story:"마즈막재에서 출발해 심항산 둘레와 호숫가를 잇는 길입니다. 출렁다리와 조망대를 지나며, 심항산을 도는 핵심 구간은 3.8km 남짓이라 1시간 반 정도면 걸을 수 있습니다.",tip:"마즈막재 주차장에서 시작하는 사람이 많습니다. 숲 그늘이 깊어 여름에도 시원합니다.",best:"여름 · 아침",search:"종댕이길",orbit:{far:420,up:140,from:40,sweep:44,aim:6,fov:46,shift:[260,40]}},{id:"pass",course:"lake",name:"마즈막재",english:"Majeumakjae Pass",kind:"고개",from:7360,to:7760,x:1244,z:1521,lead:"도심과 호수를 가르는 고갯마루",story:"계명산과 남산 사이를 넘는 고개입니다. 이 고개를 경계로 한쪽에는 충주 시가지가, 다른 쪽에는 충주호가 펼쳐집니다. 종댕이길을 걷는 사람들이 신발 끈을 매는 출발점이기도 합니다.",tip:"호수 쪽 하늘이 밝아 오는 이른 아침 풍경이 좋습니다.",best:"가을 · 아침",search:"마즈막재",orbit:{far:330,up:130,from:262,sweep:40,aim:14,fov:48,shift:[160,-60]}},{id:"orchard",course:"lake",name:"충주사과 과수원",english:"Chungju Apple Orchards",kind:"과수원",from:16200,to:17500,x:-1790,z:-2e3,lead:"큰 일교차가 만드는 붉은 단맛",story:"충주에서는 100년 가까이 사과를 길러 왔습니다. 낮과 밤의 기온 차가 크고 햇볕이 좋아 색이 곱고 향이 진합니다. 1997년부터는 시내 도로변에도 사과나무를 심어 가을이면 가로수에 사과가 열립니다.",tip:"수확기인 가을에는 길가 농가 직판장에서 갓 딴 사과를 만날 수 있습니다.",best:"가을 · 낮",search:"충주사과",orbit:{far:30,up:6.5,from:262,sweep:40,aim:2.2,fov:50}},{id:"rowing",course:"river",name:"탄금호 국제조정경기장",english:"Tangeum Lake Rowing Center",kind:"레저",from:120,to:720,x:-1149,z:-802,lead:"세계의 노가 물살을 가른 잔잔한 물길",story:"2013년 세계조정선수권대회가 열린 곳으로, 73개국 2,000여 명이 이 물 위에서 겨뤘습니다. 물결이 잔잔해 지금도 조정과 수상 레저를 즐기기 좋습니다.",tip:"물안개가 피는 이른 아침, 연습하는 배를 볼 수 있습니다.",best:"봄 · 아침",search:"탄금호 국제조정경기장",orbit:{far:210,up:34,from:96,sweep:44,aim:8,fov:42,shift:[40,0]}},{id:"pagoda",course:"river",name:"중앙탑",english:"Seven-story Stone Pagoda in Tappyeong-ri",kind:"문화유산",from:980,to:1420,x:-874,z:-127,lead:"국보, 통일신라에서 가장 높은 석탑",story:"정식 이름은 충주 탑평리 칠층석탑, 높이 14.5m의 국보입니다. 통일신라 석탑 가운데 규모가 가장 크고, 나라의 한가운데에 섰다는 뜻에서 중앙탑이라 불립니다.",tip:"탑 주변은 사적공원입니다. 강변 잔디밭과 충주박물관을 함께 둘러보세요.",best:"가을 · 노을",search:"충주 탑평리 칠층석탑",orbit:{far:44,up:9,from:226,sweep:62,aim:8,fov:44}},{id:"rainbow",course:"river",name:"탄금호 무지개길",english:"Tangeum Lake Rainbow Walkway",kind:"호수",from:1500,to:2350,x:-540,z:430,lead:"물 위에 떠 있는 1.4km 산책로",story:"2013년 세계조정선수권대회를 중계하려고 호수 위에 놓은 길입니다. 대회가 끝난 뒤 산책로가 되었고, 2018년에 조명을 더해 이듬해부터 무지개길로 불립니다.",tip:"해가 진 뒤 색색의 불빛이 물에 비칠 때가 가장 아름답습니다.",best:"여름 · 밤",search:"탄금호 무지개길",orbit:{far:190,up:30,from:118,sweep:42,aim:2,fov:46}},{id:"tangeumdae",course:"river",name:"탄금대",english:"Tangeumdae",kind:"문화유산",from:5150,to:5950,x:2150,z:2770,lead:"우륵의 가야금 소리가 머물던 강 언덕",story:"가야의 악사 우륵이 신라에 온 뒤 이곳에서 가야금을 탔다고 해서 탄금대라 부릅니다. 1592년에는 신립 장군이 달천을 등지고 배수진을 쳤던 임진왜란의 격전지이며, 2008년 명승으로 지정되었습니다.",tip:"소나무 숲길 끝 강가 절벽에서 남한강과 달천이 만나는 모습을 볼 수 있습니다.",best:"가을 · 노을",search:"충주 탄금대",orbit:{far:420,up:90,from:296,sweep:40,aim:20,fov:42}},{id:"reregulation",course:"river",name:"조정지댐과 탄금호",english:"Re-regulation Dam and Tangeum Lake",kind:"댐",from:16980,to:17480,x:-897,z:-3330,lead:"탄금호의 고요함을 만드는 댐",story:"상류의 충주댐이 내보낸 물을 받아 고르게 흘려보내는 댐입니다. 두 댐 사이에 생긴 호수가 탄금호이며, 이름은 탄금대에서 따왔습니다.",tip:"코스가 이 댐 위를 지나갑니다. 창을 열고 천천히 건너 보세요.",best:"겨울 · 아침",search:"충주조정지댐",orbit:{far:260,up:52,from:330,sweep:48,aim:4,fov:46}},{id:"goguryeo",course:"river",name:"충주 고구려비",english:"Goguryeo Monument, Chungju",kind:"문화유산",from:19300,to:19850,x:-2490,z:-1444,lead:"한반도에 남은 단 하나의 고구려비",story:"1979년 마을 입구에 서 있던 돌에서 고구려의 글자가 발견되었습니다. 고구려가 남한강까지 내려왔음을 보여 주는 국보로, 한반도에서 확인된 고구려비는 이것뿐입니다.",tip:"비석은 전시관 안에 있습니다. 코스에서 차로 2분 거리입니다.",best:"사계절",search:"충주고구려비전시관",orbit:{far:21,up:5,from:160,sweep:60,aim:2.6,fov:48}},{id:"suanbo",course:"spa",name:"수안보온천",english:"Suanbo Hot Springs",kind:"온천",from:10120,to:10380,x:227,z:520,lead:"땅속에서 스스로 솟는 53℃ 온천",story:"데우지 않아도 약 53℃를 유지하는 약알칼리성 온천수가 솟습니다. 조선 시대 기록에도 병을 다스리는 곳으로 등장해 왕의 온천이라 불려 왔습니다.",tip:"온천욕 뒤에는 이 고장 별미인 꿩 요리를 맛보세요.",best:"겨울 · 밤",search:"수안보온천",orbit:{far:260,up:78,from:340,sweep:46,aim:14,fov:46}},{id:"footbath",course:"spa",name:"물탕공원 족욕길",english:"Multang Park Footbath",kind:"온천",from:380,to:720,x:243,z:354,lead:"개울 옆에 발을 담그는 온천 산책로",story:"석문천을 따라 온천수에 발을 담글 수 있는 족욕길이 약 360m 이어집니다. 누구나 무료로 즐길 수 있는 수안보의 사랑방입니다.",tip:"운영 시간은 계절마다 다르니 미리 확인하고, 수건을 챙겨 오세요.",best:"가을 · 노을",search:"수안보 물탕공원",orbit:{far:34,up:6.5,from:24,sweep:56,aim:2.4,fov:48}},{id:"suanbo-cherry",course:"spa",name:"수안보 벚꽃길",english:"Suanbo Cherry Blossom Road",kind:"꽃길",from:1080,to:2050,x:-300,z:-104,lead:"온천 마을 개울을 따라 걷는 꽃 터널",story:"석문천을 따라 늘어선 벚나무가 4월이면 꽃 터널을 만듭니다. 이 무렵 수안보온천제가 열려 온천과 벚꽃을 함께 즐길 수 있습니다.",tip:"산으로 둘러싸인 마을이라 시내보다 며칠 늦게 꽃이 핍니다.",best:"봄 · 낮",search:"수안보 벚꽃길",orbit:{far:50,up:11,from:84,sweep:34,aim:3,fov:48}},{id:"west-library",course:"west",name:"서충주도서관",english:"Seochungju Library",kind:"도시",from:20,to:330,x:892,z:-1121,lead:"새 도시의 책과 쉼이 모이는 곳",story:"학교와 공원 사이에 자리한 서충주신도시의 공공도서관입니다. 새로 생긴 동네의 하루가 이곳을 중심으로 오갑니다.",tip:"이용 시간은 충주시립도서관 누리집에서 확인하세요.",best:"봄 · 낮",search:"서충주도서관",orbit:{far:100,up:28,from:202,sweep:44,aim:7,fov:44}},{id:"new-town",course:"west",name:"서충주신도시",english:"Seochungju New Town",kind:"도시",from:5450,to:5950,x:365,z:-1144,lead:"일터와 집이 함께 자라는 충주의 새 도시",story:"충주기업도시와 첨단산업단지, 메가폴리스 세 산업단지를 품고 자라는 계획도시입니다. 넓은 길과 공원, 새 아파트가 들어서며 충주의 서쪽 풍경을 바꾸고 있습니다.",tip:"중앙탑과 탄금호까지 차로 가까워 함께 둘러보기 좋습니다.",best:"여름 · 노을",search:"서충주신도시",orbit:{far:360,up:120,from:140,sweep:44,aim:16,fov:46}}],w6=[{name:"활옥동굴",note:"1922년에 문을 연 활석 광산이 빛과 호수의 동굴로 바뀐 곳. 방문 전 운영 여부를 확인하세요.",search:"활옥동굴"},{name:"악어봉",note:"충주호에 악어 떼가 모여든 듯한 풍경을 내려다보는 봉우리. 2024년 탐방로가 열렸습니다.",search:"악어봉"},{name:"수주팔봉",note:"달천을 따라 솟은 여덟 봉우리와 출렁다리. 드라마 촬영지로도 알려져 있습니다.",search:"수주팔봉"},{name:"비내섬",note:"가을이면 억새가 섬을 뒤덮는 남한강의 섬. 국가 내륙습지보호지역입니다.",search:"비내섬"},{name:"관아공원",note:"조선 시대 충주목 관아가 있던 자리. 동헌 청녕헌이 남아 있습니다.",search:"충주 관아공원"}],Hh=new Map;function Yo(s){let t=Hh.get(s);return t||Hh.set(s,t=vi.filter(e=>e.course===s)),t}const cl=(s,t)=>Yo(s).find(e=>t>=e.from&&t<=e.to),Pf=s=>vi.find(t=>t.id===s),jo=[{name:"귤색",hex:16745993},{name:"진주색",hex:15199733},{name:"코발트 블루",hex:1204718},{name:"사과 레드",hex:14161712},{name:"청록색",hex:638632},{name:"흑연색",hex:3357258}],ds={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},ps={morning:"아침",day:"낮",sunset:"노을",night:"밤"},Zo={clear:"맑음",fog:"안개",rain:"비",snow:"눈"},Lf={course:"lake",departure:0,model:"coupe",paint:0,season:"autumn",time:"sunset",weather:"clear"};function b6(s){const t={...Lf};if(!s||typeof s!="object")return t;const e=s,n=(i,r)=>typeof e[i]=="string"&&Object.hasOwn(r,e[i]);return e.classic===!0&&(t.classic=!0),n("course",fn)&&(t.course=e.course),n("model",Ys)&&(t.model=e.model),n("season",ds)&&(t.season=e.season),n("time",ps)&&(t.time=e.time),n("weather",Zo)&&(t.weather=e.weather),typeof e.paint=="number"&&jo[e.paint]&&(t.paint=e.paint),typeof e.departure=="number"&&za[t.course][e.departure]&&(t.departure=e.departure),t}const Y=s=>document.getElementById(s);function Ss(s,t){const e=Y(s);e.textContent!==t&&(e.textContent=t)}const Gh=s=>new Promise(t=>setTimeout(t,s)),Jo=()=>new Promise(s=>requestAnimationFrame(s));function hl(s,t){try{localStorage.setItem(s,JSON.stringify(t))}catch{}}function ul(s){try{return JSON.parse(localStorage.getItem(s)??"null")}catch{return null}}const Wh="chungju.stamps";class S6{days;constructor(){const t=ul(Wh);this.days=t&&typeof t=="object"?Object.fromEntries(Object.entries(t).filter(([e,n])=>Pf(e)&&typeof n=="string")):{}}get found(){return new Set(Object.keys(this.days))}get count(){return Object.keys(this.days).length}get complete(){return this.count>=vi.length}day(t){return this.days[t]}add(t){if(this.days[t])return!1;const e=new Date;return this.days[t]=`${e.getFullYear()}.${String(e.getMonth()+1).padStart(2,"0")}.${String(e.getDate()).padStart(2,"0")}`,hl(Wh,this.days),!0}}const pc=s=>`./places/${s}.webp`,qh=s=>({naver:"https://map.naver.com/p/search/"+encodeURIComponent(s.startsWith("충주")?s:"충주 "+s),google:"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(s.startsWith("충주")?s:"충주 "+s)});function E6(s,t){const e=Y("guide-list"),n=Y("guide-detail");function i(a){e.hidden=Y("nearby").hidden=!0,n.hidden=!1;const o=Y("guide-image"),l=s.day(a.id),c=qh(a.search);o.src=pc(a.id),o.alt=a.name+" (게임 화면)",Y("guide-kind").textContent=`${fn[a.course][0]} 코스 · ${a.kind}${l?" · "+l+" 방문":""}`,Y("guide-name").textContent=a.name,Y("guide-english").textContent=a.english,Y("guide-story").textContent=a.story,Y("guide-tip").textContent=a.tip,Y("guide-best").textContent="추천 풍경: "+a.best,Y("guide-naver").href=c.naver,Y("guide-google").href=c.google,Y("guide-go").onclick=()=>t(a),Y("panel").scrollTop=0}Y("guide-back").onclick=()=>r();function r(a){if(Y("guide-note").innerHTML=s.complete?"<b>16곳을 모두 만났습니다!</b> 완주 인증서를 저장해 보세요.":`명소를 지나가면 도장이 찍힙니다. 지금까지 <b>${s.count}</b> / ${vi.length}`,Y("certificate").hidden=!s.complete,a){i(a);return}n.hidden=!0,e.hidden=Y("nearby").hidden=!1,e.replaceChildren(...Object.keys(fn).map(o=>{const l=document.createElement("section"),c=document.createElement("h3"),h=document.createElement("div");c.textContent=fn[o][0],h.className="cards";for(const u of vi.filter(f=>f.course===o)){const f=document.createElement("button"),d=new Image(320,180),v=s.day(u.id);d.loading="lazy",d.src=pc(u.id),d.alt="",f.append(d,Object.assign(document.createElement("b"),{textContent:u.name})),f.className=v?"found":"",v&&f.append(Object.assign(document.createElement("i"),{textContent:"방문",title:v})),f.onclick=()=>i(u),h.append(f)}return l.append(c,h),l})),Y("nearby").innerHTML="<h3>조금 더 가면</h3>"+w6.map(o=>`<p><a href="${qh(o.search).naver}" target="_blank" rel="noopener noreferrer">${o.name} ↗</a> ${o.note}</p>`).join("")}return{open:r,show:i}}const T6=!matchMedia("(pointer: coarse)").matches&&window.self===window.top;function mc(s,t){const e=document.createElement("a");e.href=URL.createObjectURL(s),e.download=t,e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),2e4)}const n7=mc;function Df(s,t){if(T6){mc(s,t);return}const e=Y("keepsake"),n=Y("keepsake-image"),i=URL.createObjectURL(s),r=new File([s],t,{type:s.type}),a=Y("keepsake-share");n.src=i,a.hidden=!(typeof navigator.canShare=="function"&&navigator.canShare({files:[r]})),a.onclick=()=>navigator.share({files:[r],title:"CHUNGJU DRIVE"}).catch(()=>{}),Y("keepsake-save").onclick=()=>mc(s,t),Y("keepsake-close").onclick=()=>e.close(),e.onclose=()=>{n.removeAttribute("src"),URL.revokeObjectURL(i)},e.showModal()}const Xh=[{name:"기본",tint:[1,1,1],contrast:1,saturation:1,vignette:.3,gain:1},{name:"맑은 날",tint:[.985,1,1.03],contrast:1.04,saturation:1.18,vignette:.12,gain:1.1},{name:"필름",tint:[1.06,1,.9],contrast:.94,saturation:.86,vignette:.5,gain:1.05},{name:"시네마",tint:[1.03,.99,1],contrast:1.16,saturation:.92,vignette:.62,gain:.92},{name:"새벽",tint:[.93,.99,1.1],contrast:1,saturation:.82,vignette:.4,gain:.98},{name:"흑백",tint:[1,1,1],contrast:1.12,saturation:0,vignette:.45,gain:1.02}],o1=[["화면",0],["16:9",16/9],["1:1",1],["4:5",4/5],["9:16",9/16]];function A6(s,t,e){const n=s.getContext("2d"),{width:i,height:r}=s,a=Math.min(i,r*1.5)/(i<r?70:100),o=n.createLinearGradient(0,r,0,r-a*26);o.addColorStop(0,"#040a14b8"),o.addColorStop(1,"#040a1400"),n.fillStyle=o,n.fillRect(0,r-a*26,i,a*26),n.fillStyle="#ffbf29",n.fillRect(a*4,r-a*11.4,a*.45,a*7.4),n.textBaseline="alphabetic",n.fillStyle="#fff",n.font=`800 ${a*4.3}px "Pretendard Variable", sans-serif`,n.fillText(t,a*5.8,r-a*7.6,i-a*12),n.font=`500 ${a*1.95}px "Pretendard Variable", sans-serif`,n.fillStyle="#e4ebf2",n.fillText(e,a*5.85,r-a*4.3,i-a*12),n.textAlign="right",n.font=`900 ${a*2.5}px "Barlow Condensed", sans-serif`,n.fillStyle="#ffffffd9",i>r*.95?n.fillText("CHUNGJU DRIVE",i-a*4,r-a*4.3):n.fillText("CHUNGJU DRIVE",i-a*4,a*6),n.textAlign="left"}const gc=(s,t="image/jpeg")=>new Promise((e,n)=>s.toBlob(i=>i?e(i):n(new Error("No image")),t,.93));function R6(s,t,e){let n,i=0,r=0,a=!0,o=!0,l=0,c=0,h=7,u=45,f=0;const d=new U,v=new Map,p=Xh.map((M,R)=>{const E=document.createElement("button");return E.textContent=M.name,E.onclick=()=>{i=R,w()},Y("films").append(E),E});function m(){const M=new U(Math.sin(l)*Math.cos(c),Math.sin(c),Math.cos(l)*Math.cos(c)).multiplyScalar(h).add(d),R=n.stage.world.ground.height(M.x,M.z);return M.y=Math.max(M.y,R+.45),{eye:M,target:d.clone(),fov:u,exact:!0}}const g=()=>({mode:"chase",look:0,intro:1,shot:m(),empty:!a,film:Xh[i]});function y(){f=0,n&&n.stage.draw(n.drive,0,g())}function _(){f||=requestAnimationFrame(y)}function x(){const M=s.clientWidth,R=s.clientHeight,E=o1[r][1]||M/R;return M/R>E?{w:R*E,h:R,aspect:E,zoom:1}:{w:M,h:M/E,aspect:E,zoom:M/R/E}}function w(){p.forEach((E,P)=>E.setAttribute("aria-pressed",String(P===i))),Y("photo-ratio").textContent=o1[r][0],Y("photo-car").setAttribute("aria-pressed",String(a)),Y("photo-text").setAttribute("aria-pressed",String(o));const M=x(),R=Y("photo-frame").querySelector("i");R.style.width=M.w+"px",R.style.height=M.h+"px",Y("photo-caption").textContent=n&&o?n.place:"",_()}const S=()=>`${ds[n.trip.season]} ${ps[n.trip.time]}, 충청북도 충주시`;function A(){const M=x(),R=n.stage.quality.tier==="low"?1600:2560,E=Math.round(M.aspect>=1?R:R*M.aspect),P=Math.round(M.aspect>=1?R/M.aspect:R),C=g();C.shot.fov=2*Math.atan(Math.tan(C.shot.fov*Math.PI/360)*M.zoom)*180/Math.PI,e();const F=n.stage.capture(n.drive,C,E,P);return o&&A6(F,n.place,S()),_(),F}const T=()=>`chungju-drive-${new Date().toISOString().slice(0,19).replace(/[T:]/g,"-")}.jpg`;Y("photo-ratio").onclick=()=>{r=(r+1)%o1.length,w()},Y("photo-car").onclick=()=>{a=!a,w()},Y("photo-text").onclick=()=>{o=!o,w()},Y("photo-save").onclick=async()=>Df(await gc(A()),T());const b=typeof navigator.canShare=="function"&&navigator.canShare({files:[new File([],"a.jpg",{type:"image/jpeg"})]});Y("photo-share").hidden=!b,Y("photo-share").onclick=async()=>{const M=new File([await gc(A())],T(),{type:"image/jpeg"});await navigator.share({files:[M],title:"CHUNGJU DRIVE",text:`${n.place} — ${S()}`}).catch(()=>{})},Y("photo-close").onclick=()=>t(),s.addEventListener("pointerdown",M=>{n&&(v.set(M.pointerId,{x:M.clientX,y:M.clientY}),s.setPointerCapture(M.pointerId))}),s.addEventListener("pointermove",M=>{const R=v.get(M.pointerId);if(!n||!R)return;const E=M.clientX-R.x,P=M.clientY-R.y,C=Math.min(s.clientHeight,900);if(v.size===2){const[F,D]=[...v.values()],O=Math.hypot(F.x-D.x,F.y-D.y);R.x=M.clientX,R.y=M.clientY;const[k,X]=[...v.values()];h=Xn.clamp(h*O/Math.max(20,Math.hypot(k.x-X.x,k.y-X.y)),2.4,90)}else{if(M.shiftKey||M.buttons===2||M.buttons===4){const F=new U(Math.cos(l),0,-Math.sin(l)),D=h*u/57/C;d.addScaledVector(F,-E*D),d.y+=P*D}else l-=E*3.2/C,c=Xn.clamp(c+P*2.4/C,-.35,1.45);R.x=M.clientX,R.y=M.clientY}_()});for(const M of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(M,R=>v.delete(R.pointerId));return s.addEventListener("contextmenu",M=>n&&M.preventDefault()),s.addEventListener("wheel",M=>{n&&(M.preventDefault(),M.shiftKey||M.ctrlKey?u=Xn.clamp(u*Math.exp(M.deltaY*.0012),12,82):h=Xn.clamp(h*Math.exp(M.deltaY*.0012),2.4,90),_())},{passive:!1}),{open(M){n=M;const{camera:R}=M.stage,{position:E,right:P}=ke(M.drive.distance);d.copy(E).addScaledVector(P,M.drive.offset),d.y+=.85;const C=R.position.clone().sub(d);h=Xn.clamp(C.length(),3,60),l=Math.atan2(C.x,C.z),c=Math.asin(Xn.clamp(C.y/C.length(),-.3,1)),u=Xn.clamp(R.fov,20,60),Y("photo").hidden=!1,w()},resize:()=>n&&w(),close(){n=void 0,v.clear(),Y("photo").hidden=!0}}}const C6=s=>new Promise(t=>{const e=new Image;e.onload=()=>t(e),e.onerror=()=>t(void 0),e.src=s});async function P6(s){const n=document.createElement("canvas"),i=n.getContext("2d"),r=await Promise.all(vi.map(u=>C6(pc(u.id)))),a=(u,f)=>`${f} ${u}px "Pretendard Variable", sans-serif`;n.width=1600,n.height=2200,i.fillStyle="#f7f3ea",i.fillRect(0,0,1600,2200),i.strokeStyle="#1f4a5c",i.lineWidth=6,i.strokeRect(48,48,1504,2104),i.lineWidth=1.5,i.strokeRect(64,64,1472,2072),i.textAlign="center",i.fillStyle="#c0392b",i.font='900 54px "Barlow Condensed", sans-serif',i.fillText("CHUNGJU DRIVE",1600/2,190),i.fillStyle="#17303c",i.font=a(118,800),i.fillText("충주 한 바퀴 완주",1600/2,330),i.font=a(38,500),i.fillStyle="#3f5661",i.fillText("충주호에서 탄금호, 수안보와 서충주까지",1600/2,410),i.fillText("네 갈래 길 위의 명소 열여섯 곳을 모두 만났습니다.",1600/2,462);const o=330,l=26,c=(1600-4*o-3*l)/2;vi.forEach((u,f)=>{const d=c+f%4*(o+l),v=540+Math.floor(f/4)*330,p=r[f];if(i.save(),i.beginPath(),i.roundRect(d,v,o,210,14),i.clip(),i.fillStyle="#c9d6d9",i.fillRect(d,v,o,210),p){const m=Math.max(o/p.width,210/p.height);i.drawImage(p,d+(o-p.width*m)/2,v+(210-p.height*m)/2,p.width*m,p.height*m)}i.restore(),i.fillStyle="#17303c",i.font=a(29,700),i.fillText(u.name,d+o/2,v+252,o),i.font=a(22,500),i.fillStyle="#6b7e86",i.fillText(s.day(u.id)??"",d+o/2,v+284)});const h=vi.map(u=>s.day(u.id)??"").sort().pop();i.fillStyle="#17303c",i.font=a(44,700),i.fillText(h??"",1600/2,1960),i.save(),i.translate(1270,1950),i.rotate(-.16),i.strokeStyle=i.fillStyle="#c0392b",i.lineWidth=9,i.beginPath(),i.arc(0,0,118,0,7),i.stroke(),i.lineWidth=3,i.beginPath(),i.arc(0,0,102,0,7),i.stroke(),i.font=a(62,800),i.fillText("충주",0,2),i.font=a(32,700),i.fillText("완주",0,50),i.restore(),i.fillStyle="#6b7e86",i.font=a(24,500),i.fillText("게임 CHUNGJU DRIVE의 기념 이미지이며 공식 증명서가 아닙니다.",1600/2,2090),Df(await gc(n,"image/png"),"chungju-drive-완주.png")}const wo={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",KeyW:"up",KeyS:"down",KeyA:"left",KeyD:"right"};function L6(s,t,e){const n={up:!1,down:!1,left:!1,right:!1},i=new Set,r=new Map,a=Array.from(s.querySelectorAll("[data-control]")),o=m=>m.dataset.control;let l,c=0,h=0;function u(){const m=new Set([...i,...r.values()]);for(const g of["up","down","left","right"])n[g]=m.has(g);for(const g of a)g.classList.toggle("held",n[o(g)])}function f(){l=void 0,h=0}function d(){f(),i.clear(),r.clear(),n.steer=void 0,u()}t.addEventListener("pointerdown",m=>{!e()||l!==void 0||m.button!==0||(l=m.pointerId,c=m.clientX,t.setPointerCapture(m.pointerId))}),t.addEventListener("pointermove",m=>{l===m.pointerId&&(h=Math.max(-2.6,Math.min(2.6,(m.clientX-c)*3/Math.min(t.clientWidth,900))))});for(const m of["lostpointercapture","pointerup","pointercancel"])t.addEventListener(m,g=>{l===g.pointerId&&f()});window.addEventListener("keydown",m=>{const g=wo[m.code]??wo[m.key];!g||m.metaKey||m.altKey||m.ctrlKey||!e()||(m.preventDefault(),m.repeat||(i.add(g),u()))}),window.addEventListener("keyup",m=>{const g=wo[m.code]??wo[m.key];g&&i.delete(g)&&u()}),s.addEventListener("contextmenu",m=>m.preventDefault());for(const m of a){m.addEventListener("pointerdown",g=>{!e()||g.button!==0||(g.preventDefault(),m.setPointerCapture(g.pointerId),r.set(g.pointerId,o(m)),u())}),m.addEventListener("pointermove",g=>{if(!e()||!r.has(g.pointerId)||!m.hasPointerCapture(g.pointerId))return;const y=a.find(x=>{if(x.parentElement!==m.parentElement)return!1;const w=x.getBoundingClientRect();return g.clientX>=w.left-5&&g.clientX<=w.right+5&&g.clientY>=w.top-12&&g.clientY<=w.bottom+12}),_=y?o(y):void 0;r.get(g.pointerId)!==_&&(r.set(g.pointerId,_),u())});for(const g of["lostpointercapture","pointerup","pointercancel"])m.addEventListener(g,y=>{r.delete(y.pointerId)&&u()})}let v=!1;function p(){const m=navigator.getGamepads?.().find(w=>w?.connected&&w.mapping==="standard");if(!m)return;const g=m.axes[0]??0,y=(m.buttons[7]?.value??0)>.15||!!m.buttons[0]?.pressed||!!m.buttons[12]?.pressed,_=(m.buttons[6]?.value??0)>.15||!!m.buttons[1]?.pressed||!!m.buttons[13]?.pressed,x=Math.abs(g)>.12?Math.sign(g)*((Math.abs(g)-.12)/.88)**1.4:0;if(!y&&!_&&!x){v&&(n.steer=void 0,u()),v=!1;return}v=!0,u(),n.up||=y,n.down||=_,n.steer=x||void 0}return{input:n,release:d,poll:p,lookAngle:()=>h,touched:()=>n.up||n.down||n.left||n.right||!!n.steer}}const $h="M7 12a5 5 0 1 1 10 0 5 5 0 1 1-10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1",D6={morning:"M2 17h20M5 21h14M6 17a6 6 0 1 1 12 0M12 7V2m-2 2 2-2 2 2M4 8l-2-2m18 2 2-2",day:$h,sunset:"M2 17h20M6 21h12M6 17a6 6 0 1 1 12 0M12 2v6m-2-2 2 2 2-2M4 9 2 7m18 2 2-2",night:"M21 15A10 10 0 0 1 9 3a9.5 9.5 0 1 0 12 12ZM18 3v6m-3-3h6",clear:$h,fog:"M4 6h14M2 10h9m4 0h7M5 14h15M2 18h5m4 0h7",rain:"M6 15a4 4 0 1 1 0-8 6 6 0 0 1 11.5 1 3.5 3.5 0 0 1 1 7M9 14l-2 6m7-6-2 6m6-3-1 4",snow:"M12 1v22M2 6l20 12M2 18 22 6M9 3l3 3 3-3M9 21l3-3 3 3M2 10l4-2-1-4m17 10-4 2 1 4M2 14l4 2-1 4M22 10l-4-2 1-4",spring:"M12 12a3 3 0 1 0 .01 0M12 9c-3-3-2-7 0-7s3 4 0 7m3 3c3-3 7-2 7 0s-4 3-7 0m-3 3c3 3 2 7 0 7s-3-4 0-7m-3-3c-3 3-7 2-7 0s4-3 7 0",summer:"M12 22V12m0 0C6 12 4 8 4 3c5 0 8 3 8 9Zm0 3c5 0 8-3 8-8-4 0-8 2-8 8",autumn:"M12 22v-7m0 0-6 2 1-4-5-3 4-1-1-4 4 1 3-5 3 5 4-1-1 4 4 1-5 3 1 4z",winter:"M12 2v20M4 7l16 10M4 17 20 7M12 6l-2-2m2 2 2-2m-2 14-2 2m2-2 2 2"};function I6(s){let t,e={...Lf},n=!1;function i(f,d,v,p){const m=Object.keys(d).map(g=>{const y=document.createElement("button");return y.dataset.option=g,y.innerHTML=(p?`<svg viewBox="0 0 24 24"><path d="${D6[g]}"/></svg>`:"")+d[g],y.onclick=()=>{v(g),h()},Y(f).append(y),y});return g=>m.forEach(y=>y.setAttribute("aria-pressed",String(y.dataset.option===g)))}const r=i("seasons",ds,f=>e.season=f,!0),a=i("times",ps,f=>e.time=f,!0),o=i("weathers",Zo,f=>e.weather=f,!0),l=i("models",{coupe:"쿠페",hatch:"해치백",sedan:"세단",suv:"SUV"},f=>e.model=f,!1),c=jo.map(({name:f,hex:d},v)=>{const p=document.createElement("button");return p.title=f,p.setAttribute("aria-label",f),p.style.setProperty("--paint","#"+d.toString(16).padStart(6,"0")),p.onclick=()=>{e.paint=v,h()},Y("paints").append(p),p});async function h(){r(e.season),a(e.time),o(e.weather),l(e.model),c.forEach((d,v)=>d.setAttribute("aria-pressed",String(v===e.paint)));const f=Ys[e.model];Y("handling").textContent=`${f.note}  ·  ${f.top} km/h`,Y("paint-name").textContent=jo[e.paint].name,Y("car-caption").textContent=`${f.name}   /   ${ds[e.season]} ${ps[e.time]} · ${Zo[e.weather]}`;try{t??=await(await Rc(async()=>{const{createShowroom:d}=await import("./showroom-DIwluXng.js");return{createShowroom:d}},[],import.meta.url)).createShowroom(Y("preview-scene")),n&&await t.show(e)}catch(d){console.warn(d),Y("preview-hint").textContent="3D 미리보기를 열 수 없습니다"}}function u(f){Y("car-panel").hidden=!f,Y("weather-panel").hidden=f,Y("car-tab").setAttribute("aria-pressed",String(f)),Y("weather-tab").setAttribute("aria-pressed",String(!f))}return Y("car-tab").onclick=()=>u(!0),Y("weather-tab").onclick=()=>u(!1),Y("save-trip").onclick=()=>s(e),{open(f,d,v){e={...f},n=!0,Y("save-trip").textContent=v?"적용하고 계속 주행":"선택 완료",Y("seasons").hidden=!!e.classic,u(d),h(),Y(d?"car-tab":"weather-tab").focus({preventScroll:!0})},close(){const f=n;return n=!1,t?.stop(),f&&!!t}}}const At=Y("map").getContext("2d"),aa=At.canvas.width/2,Ko=document.createElement("canvas");Ko.width=Ko.height=1024;const Te=Ko.getContext("2d");let vc=0,xc=0,Yh;function bo(s,t=2){Te.moveTo(s[0],s[t-1]);for(let e=t;e<s.length;e+=t)Te.lineTo(s[e],s[e+t-1])}function U6(s,t){if(!Qt||Yh===Qt&&Math.abs(vc-s)<145&&Math.abs(xc-t)<145)return;const{key:e,pack:n}=Qt,{water:i,streets:r}=xi[e];Yh=Qt,vc=s,xc=t,Te.setTransform(1,0,0,1,0,0),Te.clearRect(0,0,1024,1024),Te.translate(512-s,512-t),Te.fillStyle="#1b6985b0",Te.strokeStyle="#63dafa87",Te.lineWidth=2;for(const a of i){Te.beginPath();for(const o of a)bo(o),Te.closePath();Te.fill("evenodd"),Te.stroke()}Te.fillStyle="#ccdde636",Te.beginPath();for(const a of n.houses)Math.abs(a.x-s)>540||Math.abs(a.z-t)>540||(bo(a.ring),Te.closePath());Te.fill(),Te.beginPath();for(const a of r)bo(a);Te.lineWidth=6,Te.lineJoin="round",Te.strokeStyle="#acc8d75a",Te.stroke(),Te.beginPath(),bo(n.path,3),Te.closePath(),Te.lineWidth=11,Te.strokeStyle="#66c4e784",Te.stroke()}function N6(s){const t=Hs(s);return Vs==="spa"?t>1&&t<6?245:34:Vs==="river"?t===4?19:41:t===3?19:t===2||t===4?245:46+13*Math.sin(s/28)}function F6(s,t,e,n){const i=Math.min(1,157/Math.max(1,Math.hypot(s,t+50)));At.save(),At.translate(s*i,(t+50)*i-50),At.rotate(e),At.fillStyle="#0c192a",At.strokeStyle=n?"#ffcf5c":"#b2ffe4",At.lineWidth=5,At.beginPath(),At.moveTo(0,23),At.bezierCurveTo(-41,-24,-8,-32,0,-32),At.bezierCurveTo(8,-32,41,-24,0,23),At.fill(),At.stroke(),At.fillStyle=n?"#ffbf29":"#91f3d5",At.beginPath(),At.arc(0,-13,8,0,Math.PI*2),At.fill(),At.restore()}function z6(s,t){const{position:e,forward:n,right:i}=ke(s.distance),r=[];At.clearRect(0,0,420,420),At.save(),At.translate(aa,260),At.rotate(-s.yaw);for(let c=-280;c<=450;c+=6){const h=ke(s.distance+c).position.sub(e);r.push({x:h.dot(i)-s.offset,y:-h.dot(n),shore:Qt?0:N6(s.distance+c)})}if(Qt)U6(e.x,e.z),At.save(),At.translate(-s.offset,0),At.rotate(-Math.atan2(i.z,i.x)),At.drawImage(Ko,vc-e.x-512,xc-e.z-512),At.restore();else if(Vs==="west"){At.lineWidth=8,At.strokeStyle="#9ec4da4d",At.beginPath();for(const c of Hg){const h=ke(c),u=h.position.sub(e);if(!(u.length()>320))for(const f of[-1,1]){const d=u.dot(i)-s.offset+f*270*h.right.dot(i),v=-u.dot(n)-f*270*h.right.dot(n);f<0?At.moveTo(d,v):At.lineTo(d,v)}}At.stroke();for(const c of[-1,1]){At.beginPath();for(const h of r)At.lineTo(h.x+c*93,h.y);At.stroke()}}else{At.beginPath();for(const c of r)At.lineTo(c.x-c.shore,c.y);At.lineTo(-650,-650),At.lineTo(-650,650),At.closePath(),At.fillStyle="#1c637c99",At.fill(),At.lineWidth=2,At.strokeStyle="#6eeaff59",At.stroke()}At.beginPath();for(const c of r)At.lineTo(c.x,c.y);if(At.strokeStyle="#060e1d",At.lineWidth=24,At.stroke(),At.strokeStyle="#87e7ff",At.lineWidth=12,At.stroke(),Qt)for(const c of Yo(Qt.key)){const h=c.x-e.x,u=c.z-e.z;Math.hypot(h,u)>1500||F6(h*i.x+u*i.z-s.offset,-(h*n.x+u*n.z),s.yaw,t.has(c.id))}const a=(Hs(s.distance)+1)%fs.length,o=fs[a].start,l=(o-s.distance%is+is)%is;if(l<290&&l>40){const c=ke(o).position.sub(e);At.translate(c.dot(i)-s.offset,-c.dot(n)),At.rotate(s.yaw),At.globalAlpha=Math.min(1,(l-40)/35),At.beginPath(),At.arc(0,0,31,0,Math.PI*2),At.fillStyle="#ffbf29",At.fill(),At.lineWidth=5,At.strokeStyle="#111a2b",At.stroke(),At.font="800 42px Barlow,sans-serif",At.textAlign="center",At.fillStyle="#111a2b",At.fillText(String(a+1),0,15)}At.restore(),At.beginPath(),At.moveTo(aa,226),At.lineTo(aa+25,289),At.lineTo(aa,278),At.lineTo(aa-25,289),At.closePath(),At.strokeStyle="#182031",At.lineWidth=8,At.stroke(),At.fillStyle="#fff",At.fill()}for(let s=0;s<=56;s++){const t=s%4===0,e=document.createElementNS("http://www.w3.org/2000/svg","path");if(e.setAttribute("transform",`rotate(${140+s*(260/56)} 120 120)`),e.setAttribute("d",`M217 120h-${t?10:4}`),e.setAttribute("stroke",s>48?"#ff745c":t?"#fff":"#ffffff88"),e.setAttribute("stroke-width",t?"2.5":"1"),Y("ticks").append(e),s%8===0){const n=(140+s*260/56)*Math.PI/180,i=document.createElementNS("http://www.w3.org/2000/svg","text");i.textContent=String(s/8),i.setAttribute("x",String(120+78*Math.cos(n))),i.setAttribute("y",String(124+78*Math.sin(n))),Y("ticks").append(i)}}let jh=0;function k6(s,t,e,n=!1){Ss("speed",String(Math.round(Math.abs(s.speed)*3.6))),Ss("gear",s.gear<0?"R":s.gear?String(s.gear):"N"),Ss("section",fs[Hs(s.distance)].name);const i=Qt?.at(s.distance),r=i?.style==="ramp"&&Qt.counter.has(Qt.index(s.distance));Ss("road-name",i?(i.span?.[3]||i.name)+(r?" · 일방통행":` · 왕복 ${i.lanes*2}차로`):""),Y("limit").hidden=!i,i&&(Ss("limit",String(i.speed)),Y("limit").classList.toggle("over",s.speed*3.6>i.speed+10)),Ss("distance",(s.odometer/1e3).toFixed(2)),Y("revs").style.strokeDasharray=`${260*s.rpm/7e3} 360`,Y("hint").style.opacity=s.odometer>90?"0":"1",Y("sight").hidden=!t,t&&Ss("sight-label",t.name+" 둘러보기"),(n||(jh=(jh+1)%2)===0)&&z6(s,e)}class O6{constructor(t){this.ground=t,this.box.replaceChildren(),this.labels=t.pack.places.peaks.slice(0,60).map(([e,n,i,r])=>{const a=document.createElement("div");return a.innerHTML=`<b>${e}</b><span>${i.toLocaleString("ko")} m</span>`,a.hidden=!0,this.box.append(a),{name:e,at:new U(n,i,r),element:a}})}ground;labels;box=Y("peaks");turn=0;seen=new Set;clear(t,e){const n=Math.hypot(e.x-t.x,e.z-t.z);for(let i=180;i<n-500;i*=1.16){const r=i/n;if(this.ground.skyline(t.x+(e.x-t.x)*r,t.z+(e.z-t.z)*r)+9>t.y+(e.y-t.y)*r)return!1}return!0}update(t,e){if(this.box.hidden=!e,!e)return;if(this.turn++%12===0){this.seen.clear();const r=[];for(const a of this.labels){const o=a.at.distanceTo(t.position),l=a.at.clone().project(t);this.seen.size>=6||o<700||o>21e3||l.z>1||Math.abs(l.x)>.93||l.y>.93||l.y<-.4||r.some(c=>Math.abs(c-l.x)<.24)||!this.clear(t.position,a.at)||(r.push(l.x),this.seen.add(a))}}const n=this.box.clientWidth,i=this.box.clientHeight;for(const r of this.labels){const a=this.seen.has(r);if(r.element.hidden===a&&(r.element.hidden=!a),!a)continue;const o=r.at.clone().project(t);r.element.style.transform=`translate(${((o.x*.5+.5)*n).toFixed(1)}px,${((.5-o.y*.5)*i).toFixed(1)}px)`}}}function B6(s,t){const e=t?qg(s):Fg(s),n=y=>{const _=e.map(S=>S[y]),x=Math.min(..._),w=Math.max(..._);return{centre:(x+w)/2,size:w-x}},i=n(0),r=n(1),a=Math.min(191/i.size,231/r.size),o=y=>[120+(y[0]-i.centre)*a,140+(y[1]-r.centre)*a],l=y=>o(y).map(_=>_.toFixed(1)).join(" "),c="M"+e.map(l).join(" L")+" Z",h=xi[s],u=(y,_=2)=>{let x="";for(let w=0;w<y.length;w+=_)x+=(w?"L":"M")+l([y[w],y[w+_-1]]);return x},f=(t?za[s]:Xr(s)).map(({start:y})=>o(e[Math.round(y/10)%e.length])),d=f.map(y=>y.slice());for(let y=0;y<28;y++)d.forEach((_,x)=>{for(const w of d){if(w===_)continue;const S=_[0]-w[0],A=_[1]-w[1],T=Math.hypot(S,A)||.001;T<33&&(_[0]+=S*(33-T)*.47/T,_[1]+=A*(33-T)*.47/T)}for(const w of[0,1])_[w]=Math.max(14,Math.min(w?266:226,_[w]+.018*(f[x][w]-_[w])))});const v=t?"":`<g clip-path="url(#map-crop)">
    ${h.water.map(y=>`<path d="${y.map(_=>u(_)+"Z").join("")}" fill="#20597b" stroke="#3884a1" stroke-width=".7" fill-rule="evenodd"/>`).join("")}
    <path d="${h.streets.map(y=>u(y)).join("")}" fill="none" stroke="#7fa1b3" stroke-width=".85" opacity=".45"/>
    </g>`,p=d.map(([y,_],x)=>{const[w,S]=f[x];return`${Math.hypot(y-w,_-S)>9?`<path d="M${w} ${S}L${y} ${_}" stroke="#def5fa" stroke-width="1.2"/><circle cx="${w}" cy="${S}" r="2" fill="#ddffff"/>`:""}<g class="marker" transform="translate(${y} ${_})">
      <circle r="16" fill="transparent" stroke="none"/><circle r="11.5" stroke-width="1.5"/>
      <text y="4">${x+1}</text></g>`}).join(""),m=s==="spa"?"#2b625a":s==="west"?"#494d79":"#215376",g=s==="west"?"M104 155v-9h7v9h3v-12h8v12h3v-7h7v7":s==="spa"?"M100 155l9-10 9 10 10-14 12 14":"M104 149q4 -4 8 0t8 0t8 0t8 0m-32 5q4 -4 8 0t8 0t8 0t8 0";return`
    <defs>
      <clipPath id="map-crop"><rect width="240" height="280" rx="8"/></clipPath>
      <pattern width="16" height="16" patternUnits="userSpaceOnUse" id="grid"><path d="M16 0H0V16" stroke="#a0d2ed" stroke-width=".5" opacity=".18"/></pattern>
      <linearGradient id="lake" x1="0" y1="0" x2=".4" y2="1"><stop stop-color="${m}"/><stop offset="1" stop-color="#102937"/></linearGradient>
    </defs>
    <rect width="240" height="280" fill="url(#grid)" stroke="none"/>
    ${v}
    <path d="${c}" stroke="#6bd7f520" stroke-width="12" fill="${t?"url(#lake)":"none"}"/>
    <path d="${c}" fill="none" stroke="#87e7ff" stroke-width="2.8"/>
    <g class="map-label" opacity="${t?1:0}"><text x="120" y="139">${fn[s][0]}</text><path d="${g}" stroke="#6dd7ff88" stroke-width="1.4"/></g>
    ${p}`}function V6(s){const t=Y("path-map"),e=Y("stops"),n=document.querySelectorAll("[data-mode]");let i="lake",r=0,a=!1,o=!1,l="lake";n.forEach(u=>{u.onclick=()=>{o=u.dataset.mode==="classic",h(l)}});const c=Object.keys(fn).map(u=>{const f=document.createElement("button");return f.dataset.course=u,f.innerHTML=`<b>${fn[u][0]}</b><small>${fn[u][1]}</small>`,f.onclick=()=>h(u),Y("routes").append(f),f});function h(u){l=u,n.forEach(m=>m.setAttribute("aria-pressed",String(o===(m.dataset.mode==="classic"))));for(const m of c){const g=m.dataset.course;m.setAttribute("aria-pressed",String(g===u)),m.querySelector("small").textContent=o?fn[g][1]:(Rh(g)/1e3).toFixed(1)+" km"}Y("route-distance").textContent=o?"6.0":(Rh(u)/1e3).toFixed(1),Y("map-source").hidden=o,Y("route-caption").textContent=fn[u][2].toUpperCase(),t.innerHTML=B6(u,o);const f=Array.from(t.querySelectorAll(".marker")),d=i===u&&a===o;e.replaceChildren();const v=(o?za[u]:Xr(u)).map((m,g)=>{const y=document.createElement("button");return y.innerHTML=`<span>0${g+1}</span><b>${m.name}</b><small>${m.detail}</small>`,y.onclick=()=>s(u,g,o),f[g].onclick=()=>s(u,g,o),y.onfocus=y.onmouseenter=()=>p(g),f[g].onmouseenter=()=>p(g),y.setAttribute("aria-current",String(d&&g===r)),e.append(y),y});function p(m){v.forEach((g,y)=>{g.classList.toggle("highlight",y===m),f[y].classList.toggle("highlight",y===m)})}p(d?r:0)}return(u,f,d)=>{o=a=d,i=u,r=f,h(u),c.find(v=>v.dataset.course===u)?.focus({preventScroll:!0})}}const H6=`
  in vec3 position;
  out vec2 uv;
  void main(){ uv = position.xy*.5+.5; gl_Position = vec4(position.xy,0.,1.); }
`,G6=`
  precision highp float;
  in vec2 uv;
  out vec4 result;
  float noise(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
`,gr=(s,t,e={})=>new oc({glslVersion:Sa,vertexShader:H6,fragmentShader:G6+s,uniforms:t,defines:e,depthTest:!1,depthWrite:!1}),a0=`
  uniform sampler2D tDepth;
  uniform mat4 uUnproject;
  uniform vec2 uPlanes;
  float viewZ(vec2 p){ float d = textureLod(tDepth,p,0.).r; return uPlanes.x*uPlanes.y/(uPlanes.y-d*(uPlanes.y-uPlanes.x)); }
  vec3 viewAt(vec2 p){ float z = viewZ(p); vec4 r = uUnproject*vec4(p*2.-1.,1.,1.); return r.xyz/r.w*(z/uPlanes.y); }
`,W6=`
  ${a0}
  uniform vec2 uPixel;
  uniform float uScale;
  void main(){
    vec3 p = viewAt(uv);
    float z = -p.z;
    if (z>260.){ result = vec4(1.); return; }
    vec3 dx1 = viewAt(uv+vec2(uPixel.x,0.))-p, dx2 = p-viewAt(uv-vec2(uPixel.x,0.));
    vec3 dy1 = viewAt(uv+vec2(0.,uPixel.y))-p, dy2 = p-viewAt(uv-vec2(0.,uPixel.y));
    vec3 n = normalize(cross(abs(dx1.z)<abs(dx2.z)?dx1:dx2, abs(dy1.z)<abs(dy2.z)?dy1:dy2));
    float reach = 1.1+z*.018;
    float radius = clamp(reach*uScale/z,3.,64.);
    float turn = noise(gl_FragCoord.xy)*3.14159265;
    float jitter = noise(gl_FragCoord.yx+17.);
    float open = 0.;
    for (int i=0;i<3;i++){
      float a = turn+float(i)*1.0471976;
      vec2 dir = vec2(cos(a),sin(a));
      for (int s=0;s<2;s++){
        float best = 0.;
        vec2 step = dir*(s==0?1.:-1.)*radius/4.;
        for (int k=0;k<4;k++){
          vec3 d = viewAt(uv+step*(float(k)+.35+jitter*.65)*uPixel)-p;
          float l = length(d);
          float h = dot(n,d)/max(l,.0001)-.06;
          best = max(best,h*(1.-smoothstep(reach*.5,reach*1.35,l)));
        }
        open += 1.-best;
      }
    }
    result = vec4(mix(open/6.,1.,smoothstep(120.,260.,z)));
  }
`,q6=`
  ${a0}
  uniform sampler2D tMap;
  uniform vec2 uPixel;
  void main(){
    float z = viewZ(uv), sum = 0., weight = 0.;
    for (int y=-2;y<=1;y++) for (int x=-2;x<=1;x++){
      vec2 p = uv+(vec2(x,y)+.5)*uPixel;
      float w = exp(-abs(viewZ(p)-z)/(z*.02+.05));
      sum += textureLod(tMap,p,0.).r*w; weight += w;
    }
    result = vec4(weight>.001 ? sum/weight : 1.);
  }
`,X6=`
  uniform sampler2D tMap;
  uniform vec2 uPixel;
  uniform float uFirst;
  vec3 at(float x,float y){ return min(textureLod(tMap,uv+vec2(x,y)*uPixel,0.).rgb,vec3(60.)); }
  float w(vec3 c){ return uFirst>.5 ? 1./(1.+max(c.r,max(c.g,c.b))*.25) : 1.; }
  void main(){
    vec3 a=at(-2.,2.),b=at(0.,2.),c=at(2.,2.),d=at(-2.,0.),e=at(0.,0.),f=at(2.,0.),g=at(-2.,-2.),h=at(0.,-2.),i=at(2.,-2.);
    vec3 j=at(-1.,1.),k=at(1.,1.),l=at(-1.,-1.),m=at(1.,-1.);
    vec3 q0=(j+k+l+m)*.25,q1=(a+b+d+e)*.25,q2=(b+c+e+f)*.25,q3=(d+e+g+h)*.25,q4=(e+f+h+i)*.25;
    float w0=w(q0)*.5,w1=w(q1)*.125,w2=w(q2)*.125,w3=w(q3)*.125,w4=w(q4)*.125;
    result = vec4((q0*w0+q1*w1+q2*w2+q3*w3+q4*w4)/(w0+w1+w2+w3+w4),1.);
  }
`,$6=`
  uniform sampler2D tMap;
  uniform sampler2D tBase;
  uniform vec2 uPixel;
  uniform float uKeep;
  vec3 at(float x,float y){ return textureLod(tMap,uv+vec2(x,y)*uPixel,0.).rgb; }
  void main(){
    vec3 c = at(0.,0.)*4.+(at(-1.,0.)+at(1.,0.)+at(0.,-1.)+at(0.,1.))*2.+at(-1.,-1.)+at(1.,-1.)+at(-1.,1.)+at(1.,1.);
    result = vec4(mix(textureLod(tBase,uv,0.).rgb,c/16.,uKeep),1.);
  }
`,Y6=`
  ${a0}
  uniform sampler2D tMap;
  uniform sampler2D tBloom;
  uniform sampler2D tShade;
  uniform mat4 uWarp;
  uniform vec2 uSize;
  uniform float uExposure;
  uniform float uShutter;
  uniform float uTime;
  uniform vec4 uGrade;
  uniform vec3 uTint;
  uniform vec4 uRays;
  uniform vec3 uRayColor;

  // AgX view transform (Troy Sobotka), fitted by Benjamin Wrensch.
  vec3 curve(vec3 x){ vec3 a=x*x,b=a*a; return 15.5*b*a-40.14*b*x+31.96*b-6.868*a*x+.4298*a+.1191*x-.00232; }
  vec3 film(vec3 c){
    c = mat3(.842479062253094,.0784335999999992,.0792237451477643,.0423282422610123,.878468636469772,.0791661274605434,.0423756549057051,.0784336,.879142973793104)*c;
    c = clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.);
    c = curve(c);
    c = pow(max(c,0.),vec3(uGrade.x));
    float l = dot(c,vec3(.2126,.7152,.0722));
    c = l+(c-l)*uGrade.y;
    c = mat3(1.19687900512017,-.0980208811401368,-.0990297440797205,-.0528968517574562,1.15190312990417,-.0989611768448433,-.0529716355144438,-.0980434501171241,1.15107367264116)*c;
    return clamp(c,0.,1.);
  }
  void main(){
    vec4 here = textureLod(tMap,uv,0.);
    vec3 color = here.rgb;
    #ifdef MOTION
    if (uShutter>0. && here.a>.5){
      float d = textureLod(tDepth,uv,0.).r;
      vec4 before = uWarp*vec4(vec3(uv,d)*2.-1.,1.);
      vec2 v = (uv-(before.xy/before.w*.5+.5))*uShutter;
      float size = length(v*uSize);
      if (size>1.){
        v *= min(1.,38./size);
        float shift = noise(gl_FragCoord.xy+fract(uTime)*61.)-.5, total = 1.;
        for (int i=0;i<7;i++){
          vec2 p = uv-v*((float(i)+.5+shift)/7.-.5);
          vec4 s = textureLod(tMap,p,0.);
          float w = step(.5,s.a);
          color += s.rgb*w; total += w;
        }
        color /= total;
      }
    }
    #endif
    #ifdef SHADE
    float open = textureLod(tShade,uv,0.).r;
    // Sunlit surfaces barely notice their neighbours; shaded ones do.
    float lum = dot(color,vec3(.3,.59,.11))*uExposure;
    color *= mix(pow(open,1.55),1.,smoothstep(.25,2.6,lum)*.55);
    #endif
    #ifdef BLOOM
    vec3 glow = textureLod(tBloom,uv,0.).rgb;
    color = mix(color,glow,uGrade.z);
    if (uRays.z>0.){
      vec2 to = uRays.xy-uv; float fall = 1.; vec3 beam = vec3(0.);
      float shift = noise(gl_FragCoord.xy);
      for (int i=0;i<14;i++){
        vec2 p = uv+to*((float(i)+shift)/14.)*.92;
        beam += step(.99999,textureLod(tDepth,p,0.).r)*fall; fall *= .93;
      }
      float r = length(to*vec2(uSize.x/uSize.y,1.));
      color += uRayColor*beam/14.*uRays.z*exp(-r*2.6);
    }
    #endif
    color *= uExposure*uTint;
    vec2 q = uv-.5;
    color *= 1.-uGrade.w*smoothstep(.12,.78,dot(q,q)*2.);
    color = film(color);
    color = mix(color*12.92,1.055*pow(color,vec3(1./2.4))-.055,step(.0031308,color));
    float grain = noise(gl_FragCoord.xy+fract(uTime*7.31)*117.)-.5;
    color += grain*mix(.021,.006,sqrt(dot(color,vec3(.333))));
    result = vec4(color,1.);
  }
`,j6=`
  uniform sampler2D tMap;
  uniform vec2 uPixel;
  float l(vec2 p){ return dot(textureLod(tMap,uv+p*uPixel,0.).rgb,vec3(.299,.587,.114)); }
  void main(){
    float nw=l(vec2(-1.,1.)),ne=l(vec2(1.,1.)),sw=l(vec2(-1.,-1.)),se=l(vec2(1.,-1.)),m=l(vec2(0.));
    float lo=min(m,min(min(nw,ne),min(sw,se))),hi=max(m,max(max(nw,ne),max(sw,se)));
    if (hi-lo<max(.04,hi*.11)){ result = textureLod(tMap,uv,0.); return; }
    vec2 d = vec2(-((nw+ne)-(sw+se)),(nw+sw)-(ne+se));
    float r = max((nw+ne+sw+se)*.03125,.0078125);
    d = clamp(d/(min(abs(d.x),abs(d.y))+r),-8.,8.)*uPixel;
    vec3 a = .5*(textureLod(tMap,uv-d/6.,0.).rgb+textureLod(tMap,uv+d/6.,0.).rgb);
    vec3 b = a*.5+.25*(textureLod(tMap,uv-d*.5,0.).rgb+textureLod(tMap,uv+d*.5,0.).rgb);
    float v = dot(b,vec3(.299,.587,.114));
    result = vec4(v<lo||v>hi?a:b,1.);
  }
`;class Z6{constructor(t,e){this.renderer=t,this.quality=e;const n=new ye;n.setAttribute("position",new re([-1,-1,0,3,-1,0,-1,3,0],3)),this.triangle=new be(n),this.triangle.frustumCulled=!1;const i={tDepth:{value:null},uUnproject:{value:new ie},uPlanes:{value:new Mt}};this.occlusion=gr(W6,{...i,uPixel:{value:new Mt},uScale:{value:1}}),this.smooth=gr(q6,{...i,tMap:{value:null},uPixel:{value:new Mt}}),this.down=gr(X6,{tMap:{value:null},uPixel:{value:new Mt},uFirst:{value:0}}),this.up=gr($6,{tMap:{value:null},tBase:{value:null},uPixel:{value:new Mt},uKeep:{value:.6}}),this.edges=gr(j6,{tMap:{value:null},uPixel:{value:new Mt}});const r={};e.motion&&(r.MOTION=""),e.occlusion&&(r.SHADE=""),e.bloom&&(r.BLOOM=""),this.finish=gr(Y6,{...i,tMap:{value:null},tBloom:{value:null},tShade:{value:null},uWarp:{value:new ie},uSize:{value:new Mt},uExposure:{value:1},uShutter:{value:0},uTime:{value:0},uGrade:{value:[1,1,.05,.3]},uTint:{value:new U(1,1,1)},uRays:{value:[0,0,0,0]},uRayColor:{value:new U}},r),t.toneMapping=Di}renderer;quality;triangle;eye=new Hc;main;shade;shade2;graded;chain=[];rise=[];occlusion;smooth;down;up;finish;edges;previous=new ie;current=new ie;inverse=new ie;fresh=!0;size=new Mt;resize(t,e){this.release();const{quality:n}=this,i={type:Ui,minFilter:ge,magFilter:ge,depthBuffer:!1};this.size.set(t,e);const r=new Wc(t,e,cs);r.minFilter=r.magFilter=bn,this.main=new an(t,e,{type:Ui,minFilter:ge,magFilter:ge,samples:n.samples,depthTexture:r});const a=Math.max(1,t>>1),o=Math.max(1,e>>1);if(n.occlusion){const l={format:Gs,type:Sn,minFilter:ge,magFilter:ge,depthBuffer:!1};this.shade=new an(a,o,l),this.shade2=new an(a,o,l)}if(n.bloom)for(let l=0,c=a,h=o;l<6&&Math.min(c,h)>5;l++,c>>=1,h>>=1)this.chain.push(new an(c,h,i)),this.rise.push(new an(c,h,i));n.samples||(this.graded=new an(t,e,{minFilter:ge,magFilter:ge,depthBuffer:!1})),this.fresh=!0}cut(){this.fresh=!0}draw(t,e){this.triangle.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.triangle,this.eye)}render(t,e,n,i=null){const{renderer:r,main:a,size:o}=this;r.setRenderTarget(a),r.clear(),r.render(t,e);const l=r.shadowMap.autoUpdate;r.shadowMap.autoUpdate=!1,this.current.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.inverse.copy(this.current).invert();const c=a.depthTexture;for(const u of[this.occlusion,this.smooth,this.finish])u.uniforms.tDepth.value=c,u.uniforms.uUnproject.value.copy(e.projectionMatrixInverse),u.uniforms.uPlanes.value.set(e.near,e.far);if(this.shade&&this.shade2){const u=this.occlusion.uniforms;u.uPixel.value.set(1/this.shade.width,1/this.shade.height),u.uScale.value=e.projectionMatrix.elements[5]*this.shade.height/2,this.draw(this.occlusion,this.shade),this.smooth.uniforms.tMap.value=this.shade.texture,this.smooth.uniforms.uPixel.value.copy(u.uPixel.value),this.draw(this.smooth,this.shade2)}if(this.chain.length){let u=a.texture,f=o.x,d=o.y;this.chain.forEach((v,p)=>{const m=this.down.uniforms;m.tMap.value=u,m.uPixel.value.set(1/f,1/d),m.uFirst.value=p?0:1,this.draw(this.down,v),u=v.texture,f=v.width,d=v.height});for(let v=this.chain.length-2;v>=0;v--){const p=this.up.uniforms;p.tMap.value=u,p.tBase.value=this.chain[v].texture,p.uPixel.value.set(1/this.chain[v+1].width,1/this.chain[v+1].height),this.draw(this.up,this.rise[v]),u=this.rise[v].texture}this.finish.uniforms.tBloom.value=u}const h=this.finish.uniforms;h.tMap.value=a.texture,h.tShade.value=this.shade2?.texture??null,this.fresh&&this.previous.copy(this.current),h.uWarp.value.multiplyMatrices(this.previous,this.inverse),h.uSize.value.copy(o),h.uExposure.value=n.exposure,h.uShutter.value=this.fresh?0:n.shutter,h.uTime.value=n.time,h.uGrade.value=[n.contrast,n.saturation,.045,n.vignette],h.uTint.value.copy(n.tint),h.uRays.value=[n.rays.x,n.rays.y,n.rays.strength,0],h.uRayColor.value.copy(n.rays.color),this.draw(this.finish,this.graded??i),this.graded&&(this.edges.uniforms.tMap.value=this.graded.texture,this.edges.uniforms.uPixel.value.set(1/o.x,1/o.y),this.draw(this.edges,i)),this.previous.copy(this.current),this.fresh=!1,r.setRenderTarget(null),r.shadowMap.autoUpdate=l}release(){for(const t of[this.main,this.shade,this.shade2,this.graded,...this.chain,...this.rise])t?.depthTexture?.dispose(),t?.dispose();this.shade=this.shade2=this.graded=void 0,this.chain=[],this.rise=[]}dispose(){this.release(),this.triangle.geometry.dispose();for(const t of[this.occlusion,this.smooth,this.down,this.up,this.finish,this.edges])t.dispose()}}const J6={ultra:{tier:"ultra",megapixels:5.2,samples:4,cascades:3,shadowMap:2048,occlusion:!0,bloom:!0,motion:!0,mirror:.6,treeMesh:85,trees:2600,forest:1,buildings:3e3,grass:62,grassDensity:1,terrain:1,paint:1024,anisotropy:16},high:{tier:"high",megapixels:2.9,samples:4,cascades:3,shadowMap:2048,occlusion:!0,bloom:!0,motion:!0,mirror:.45,treeMesh:62,trees:2e3,forest:.8,buildings:2400,grass:46,grassDensity:.7,terrain:1,paint:512,anisotropy:8},medium:{tier:"medium",megapixels:1.7,samples:0,cascades:2,shadowMap:2048,occlusion:!0,bloom:!0,motion:!0,mirror:0,treeMesh:42,trees:1400,forest:.55,buildings:1700,grass:32,grassDensity:.45,terrain:1,paint:512,anisotropy:4},low:{tier:"low",megapixels:.9,samples:0,cascades:1,shadowMap:1024,occlusion:!1,bloom:!0,motion:!1,mirror:0,treeMesh:24,trees:850,forest:.32,buildings:1100,grass:16,grassDensity:.25,terrain:2,paint:256,anisotropy:2}},Zh=s=>{const t=new $s(new Uint8Array([s]),1,1,Gs);return t.needsUpdate=!0,t},Ht={uTime:{value:0},uSun:{value:new U(0,1,0)},uSunAngle:{value:0},uSkyTable:{value:null},uHorizon:{value:null},uSH:{value:Array.from({length:9},()=>new U)},uHaze:{value:new fe(4e-5,0,60,20)},uMist:{value:new U(1,1,1)},uAir:{value:new U(.62,1,1.9)},uShade:{value:Zh(255)},uShadeBox:{value:new fe(0,0,0,0)},uWeather:{value:new fe(0,0,1,60)},uInside:{value:0},uLocal:{value:Zh(0)},uLocalBox:{value:new fe(0,0,0,0)},uLamp:{value:new U},uTunnel:{value:new U(.9,.82,.68)},uBeamAt:{value:new U},uBeamTo:{value:new U(0,0,-1)},uBeam:{value:new U},uShadowFar:{value:220},uSparks:{value:Array.from({length:8},()=>new fe)}},ss=`
  varying vec3 vWorld;
  uniform float uTime;
  uniform vec3 uSun;
  uniform float uSunAngle;
  uniform sampler2D uHorizon;
  uniform vec3 uSH[9];
  uniform vec4 uHaze;
  uniform vec3 uMist;
  uniform vec3 uAir;
  uniform sampler2D uShade;
  uniform vec4 uShadeBox;
  uniform vec4 uWeather;
  uniform float uInside;
  uniform sampler2D uLocal;
  uniform vec4 uLocalBox;
  uniform vec3 uLamp;
  uniform vec3 uTunnel;
  uniform vec3 uBeamAt;
  uniform vec3 uBeamTo;
  uniform vec3 uBeam;
  uniform vec4 uSparks[8];
  uniform float uShadowFar;

  /** Street lamp light, shop light, tunnel cover around a point. */
  vec3 localLight(vec3 p){
    if (uLocalBox.z==0.) return vec3(0.);
    vec2 uv = (p.xz-uLocalBox.xy)*uLocalBox.z;
    vec2 e = abs(uv-.5);
    float fade = 1.-smoothstep(.44,.5,max(e.x,e.y));
    if (fade<=0.) return vec3(0.);
    vec4 m = texture2D(uLocal,uv);
    float above = p.y-(uLocalBox.w+m.a*127.5);
    #ifdef OUTDOORS
    m.b = 0.;
    #endif
    return vec3(m.r*m.r*2.*smoothstep(11.,4.,above),m.g*m.g*2.5*smoothstep(9.,2.,above),m.b*step(abs(above-3.),5.4))*fade;
  }
  /** Low beam: wide and even near the car, a bright core ahead, cut off above the horizon. */
  vec3 headlight(vec3 p){
    vec3 d = p-uBeamAt;
    float z = dot(d,uBeamTo);
    if (z<.4 || uBeam.x<=0.) return vec3(0.);
    vec3 side = normalize(cross(uBeamTo,vec3(0.,1.,0.)));
    vec2 q = vec2(dot(d,side),dot(d,cross(side,uBeamTo)))/z;
    float cut = smoothstep(.022,-.012,q.y-.035*smoothstep(-.02,.12,q.x));
    float wide = exp(-q.x*q.x*2.6)*smoothstep(-1.1,-.12,q.y);
    float core = exp(-q.x*q.x*42.-(q.y+.035)*(q.y+.035)*320.)*3.4;
    return uBeam*((wide+core)*cut+.012*exp(-dot(q,q)*3.))*600./(30.+z*z*.55)/20.;
  }

  vec3 skyIrradiance(vec3 n){
    vec3 e = .886227*uSH[0] + 1.023327*(uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x)
      + .858086*(uSH[4]*n.x*n.y+uSH[5]*n.y*n.z+uSH[7]*n.x*n.z)
      + .247708*uSH[6]*(3.*n.z*n.z-1.) + .429043*uSH[8]*(n.x*n.x-n.y*n.y);
    return max(e,vec3(0.));
  }
  // Mountains, valleys and passing clouds beyond the reach of the shadow maps.
  float landShade(vec3 p){
    vec2 uv = (p.xz-uShadeBox.xy)*uShadeBox.zw;
    if (uShadeBox.z==0. || uv.x<0. || uv.y<0. || uv.x>1. || uv.y>1.) return 1.;
    return texture2D(uShade,uv).r;
  }
  vec3 hazeColor(vec3 ray){
    vec3 c = texture2D(uHorizon,vec2(atan(ray.z,ray.x)*.15915494+.5/256.,.5)).rgb;
    float g = max(dot(ray,uSun),0.);
    return c*(1.+.35*pow(g,24.));
  }
  vec3 aerial(vec3 color, vec3 p){
    vec3 d = p-cameraPosition;
    float dist = length(d);
    vec3 ray = d/max(dist,.001);
    vec3 through = exp(-dist*uHaze.x*uAir);
    color = color*through + hazeColor(ray)*(1.-through);
    if (uHaze.y>0.){
      // Exponential ground mist, integrated along the ray.
      float a = exp(-max(cameraPosition.y-uHaze.z,0.)/uHaze.w), k = d.y/uHaze.w;
      float amount = uHaze.y*a*dist*(abs(k)>.001 ? (1.-exp(-clamp(k,-30.,30.)))/k : 1.);
      color = mix(uMist*(1.+.5*pow(max(dot(ray,uSun),0.),8.)),color,exp(-min(amount,40.)));
    }
    return color;
  }
  float gradientNoise(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
`,K6=`
  #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
  float tapShadow(sampler2D map, vec2 size, float radius, vec3 c, mat2 turn){
    vec2 t = radius/size;
    float s = texture2DCompare(map,c.xy,c.z);
    s += texture2DCompare(map,c.xy+turn*vec2(.35,.0)*t,c.z);
    s += texture2DCompare(map,c.xy+turn*vec2(-.39,.36)*t,c.z);
    s += texture2DCompare(map,c.xy+turn*vec2(.05,-.61)*t,c.z);
    s += texture2DCompare(map,c.xy+turn*vec2(.43,.56)*t,c.z);
    s += texture2DCompare(map,c.xy+turn*vec2(-.78,-.14)*t,c.z);
    s += texture2DCompare(map,c.xy+turn*vec2(.72,-.45)*t,c.z);
    s += texture2DCompare(map,c.xy+turn*vec2(-.24,.89)*t,c.z);
    s += texture2DCompare(map,c.xy+turn*vec2(-.46,-.85)*t,c.z);
    return s/9.;
  }
  bool within(vec3 c, float m){ return c.x>m && c.y>m && c.x<1.-m && c.y<1.-m && c.z<1.; }
  float cascades(){
    float a = gradientNoise(gl_FragCoord.xy)*6.2831853;
    mat2 turn = mat2(cos(a),sin(a),-sin(a),cos(a));
    vec3 c = vDirectionalShadowCoord[0].xyz/vDirectionalShadowCoord[0].w;
    c.z += directionalLightShadows[0].shadowBias;
    vec2 e = abs(c.xy-.5)*2.;
    #if NUM_DIR_LIGHT_SHADOWS == 1
    if (within(c,.004)) return mix(tapShadow(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,directionalLightShadows[0].shadowRadius,c,turn),1.,smoothstep(.7,1.,max(e.x,e.y)));
    #else
    if (within(c,.004)) return tapShadow(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,directionalLightShadows[0].shadowRadius,c,turn);
    c = vDirectionalShadowCoord[1].xyz/vDirectionalShadowCoord[1].w;
    c.z += directionalLightShadows[1].shadowBias;
    e = abs(c.xy-.5)*2.;
    #if NUM_DIR_LIGHT_SHADOWS == 2
    if (within(c,.004)) return mix(tapShadow(directionalShadowMap[1],directionalLightShadows[1].shadowMapSize,directionalLightShadows[1].shadowRadius,c,turn),1.,smoothstep(.6,1.,max(e.x,e.y)));
    #else
    if (within(c,.004)) return tapShadow(directionalShadowMap[1],directionalLightShadows[1].shadowMapSize,directionalLightShadows[1].shadowRadius,c,turn);
    c = vDirectionalShadowCoord[2].xyz/vDirectionalShadowCoord[2].w;
    c.z += directionalLightShadows[2].shadowBias;
    e = abs(c.xy-.5)*2.;
    if (within(c,.004)) return mix(tapShadow(directionalShadowMap[2],directionalLightShadows[2].shadowMapSize,directionalLightShadows[2].shadowRadius,c,turn),1.,smoothstep(.6,1.,max(e.x,e.y)));
    #endif
    #endif
    return 1.;
  }
  #endif
`,Q6=`
  vec3 geometryPosition = - vViewPosition;
  vec3 geometryNormal = normal;
  vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
  vec3 geometryClearcoatNormal = vec3( 0.0 );
  #ifdef USE_CLEARCOAT
    geometryClearcoatNormal = clearcoatNormal;
  #endif
  vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
  IncidentLight directLight;
  float sunlit = 1.;
  vec3 local = localLight( vWorld );
  skyOpen *= 1.-local.z*.96;
  #if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
  {
    getDirectionalLightInfo( directionalLights[0], directLight );
    sunlit = landShade( vWorld )*(1.-step(.5,local.z));
    #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
      // Seen from high above, shadows end softly instead of at the edge of the map.
      float away = smoothstep( .55, 1., length( vWorld - cameraPosition ) / uShadowFar );
      if ( receiveShadow && sunlit > .004 && away < 1. ) sunlit *= mix( cascades(), 1., away );
    #endif
    directLight.color *= sunlit;
    #ifdef LEAF
      // Light shining through thin leaves.
      float back = clamp( dot( -geometryNormal, directLight.direction ) * .75 + .25, 0., 1. );
      reflectedLight.directDiffuse += directLight.color * back * diffuseColor.rgb * vec3( .34, .40, .12 ) * LEAF * RECIPROCAL_PI;
    #endif
    RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
  }
  #endif
  #if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
  {
    SpotLight spotLight;
    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
      spotLight = spotLights[ i ];
      getSpotLightInfo( spotLight, geometryPosition, directLight );
      if ( directLight.visible ) RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
    }
    #pragma unroll_loop_end
  }
  #endif
  #if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
  {
    PointLight pointLight;
    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
      pointLight = pointLights[ i ];
      getPointLightInfo( pointLight, geometryPosition, directLight );
      RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
    }
    #pragma unroll_loop_end
  }
  #endif
  #if defined( RE_IndirectDiffuse )
    vec3 iblIrradiance = vec3( 0.0 );
    vec3 irradiance = ambientLightColor + skyIrradiance( worldNormal ) * skyOpen;
    irradiance += uLamp * ( local.x*vec3(1.,.86,.66) + local.y*vec3(.9,.88,.86) ) * ( .28 + .72*max( worldNormal.y, 0. ) );
    irradiance += uTunnel * local.z * ( .55 + .45*worldNormal.y*worldNormal.y );
  #endif
  #if defined( RE_Direct )
    vec3 beam = headlight( vWorld );
    if ( beam.x > 1e-5 ) {
      directLight.direction = normalize( ( viewMatrix * vec4( uBeamAt - vWorld, 0. ) ).xyz );
      directLight.color = beam;
      directLight.visible = true;
      RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
      #ifdef REFLECTIVE
        reflectedLight.directDiffuse += beam * diffuseColor.rgb * float( REFLECTIVE );
      #endif
    }
    #ifdef STANDARD
    if ( uWeather.x > 0. && uLamp.x > 0. )
      for ( int i = 0; i < 8; i ++ ) {
        vec4 spark = uSparks[ i ];
        if ( spark.w <= 0. ) continue;
        vec3 to = spark.xyz - vWorld;
        float far2 = dot( to, to );
        directLight.direction = normalize( ( viewMatrix * vec4( to, 0. ) ).xyz );
        float facing = saturate( dot( geometryNormal, directLight.direction ) );
        reflectedLight.directSpecular += facing * spark.w * vec3(1.,.86,.66) / ( 1. + far2*.03 ) * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
      }
    #endif
  #endif
  #if defined( RE_IndirectSpecular )
    vec3 radiance = vec3( 0.0 );
    vec3 clearcoatRadiance = vec3( 0.0 );
  #endif
`,t8=`
  #if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
    radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness ) * skyOpen;
    #ifdef USE_CLEARCOAT
      clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness ) * skyOpen;
    #endif
  #endif
`,e8=`
  vec4 worldAt = vec4( transformed, 1.0 );
  #ifdef USE_BATCHING
    worldAt = batchingMatrix * worldAt;
  #endif
  #ifdef USE_INSTANCING
    worldAt = instanceMatrix * worldAt;
  #endif
  vWorld = ( modelMatrix * worldAt ).xyz;
`;function Ke(s,t={}){const{leaf:e=0,porous:n=.6,sheltered:i=!1,reflective:r=0,outdoors:a=!1}=t;return s.onBeforeCompile=o=>{Object.assign(o.uniforms,Ht,t.uniforms);let l=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWorld;`).replace("#include <fog_vertex>",e8),c=o.fragmentShader.replace("#include <common>",`#include <common>
`+ss).replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+K6).replace("#include <lights_fragment_begin>",Q6).replace("#include <lights_fragment_maps>",t8).replace("#include <fog_fragment>","gl_FragColor.rgb = aerial( gl_FragColor.rgb, vWorld );").replace("void main() {",`float skyOpen = 1.;
float snowCover = 1.;
void main() {`);e&&(c=`#define LEAF ${e.toFixed(3)}
`+c),a&&(c=`#define OUTDOORS
`+c),r&&(c=`#define REFLECTIVE ${r.toFixed(3)}
`+c),i||(c=c.replace("#include <lights_physical_fragment>",`
        {
          float up = inverseTransformDirection( normal, viewMatrix ).y;
          float open = 1.-localLight( vWorld ).z;
          float wet = uWeather.x*open*smoothstep(.1,.8,up);
          diffuseColor.rgb *= 1.-wet*${n.toFixed(2)}*.55;
          roughnessFactor = mix(roughnessFactor,min(roughnessFactor,.32),wet*.8);
          float snow = uWeather.y*open*smoothstep(.45,.8,up)*snowCover;
          diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.66,.71,.78),snow);
          metalnessFactor *= 1.-snow;
          roughnessFactor = mix(roughnessFactor,.75,snow);
        }
        #include <lights_physical_fragment>`)),t.vertex&&(l=t.vertex(l)),t.fragment&&(c=t.fragment(c)),o.vertexShader=l,o.fragmentShader=c},s.customProgramCacheKey=()=>[t.id??"",e,n,i,r,a].join("|"),s}class n8{constructor(t,e,n,i){this.scene=t,this.far=n>=3?400:n===2?210:75,e.shadowMap.enabled=n>0,e.shadowMap.type=Pc,e.shadowMap.autoUpdate=!0;const r=n>=3?[{size:13,ahead:7,depth:150,every:1},{size:46,ahead:34,depth:260,every:2},{size:190,ahead:150,depth:620,every:7}]:n===2?[{size:18,ahead:11,depth:170,every:1},{size:95,ahead:74,depth:380,every:3}]:[{size:34,ahead:22,depth:200,every:1}];for(const a of r){const o=new af(16777215,1);if(n>0){o.castShadow=!0,o.shadow.mapSize.setScalar(i),o.shadow.autoUpdate=!1;const l=2*a.size/i;o.shadow.normalBias=l*3.4,o.shadow.bias=-(.012+l*1.1)/(a.depth*2),o.shadow.radius=Math.max(1.5,.028/l),Object.assign(o.shadow.camera,{left:-a.size,right:a.size,top:a.size,bottom:-a.size,near:.5,far:a.depth*2}),o.shadow.camera.updateProjectionMatrix()}if(o.layers.enableAll(),this.list.push({...a,light:o,since:1e9}),t.add(o,o.target),n===0)break}}scene;list=[];frame=0;far;side=new U;up=new U;centre=new U;set(t,e){for(const{light:n}of this.list)n.color.copy(t),n.intensity=e;this.refresh()}refresh(){for(const t of this.list)t.since=1e9}update(t,e,n){this.frame++,Ht.uShadowFar.value=this.far,this.side.set(n.z,0,-n.x).normalize(),this.up.crossVectors(n,this.side),this.list.forEach((i,r)=>{if(++i.since<i.every||i.since<1e8&&(this.frame+r)%i.every)return;i.since=0;const{light:a,size:o,ahead:l,depth:c}=i,h=2*o/a.shadow.mapSize.x,u=this.centre.copy(t).addScaledVector(e,l),f=Math.round(u.dot(this.side)/h)*h,d=Math.round(u.dot(this.up)/h)*h,v=u.dot(n);u.set(0,0,0).addScaledVector(this.side,f).addScaledVector(this.up,d).addScaledVector(n,v),a.target.position.copy(u),a.position.copy(u).addScaledVector(n,c),a.updateMatrixWorld(),a.target.updateMatrixWorld(),a.shadow.needsUpdate=!0})}dispose(){for(const{light:t}of this.list)t.dispose(),this.scene.remove(t,t.target)}}const In=6371e3,Ar=6471e3,So=36.99*Math.PI/180,zo=[5802e-9,13558e-9,331e-7],i8=[65e-8,1881e-9,85e-9],s8=[20,19.6,18.6],qn=64,_n=48,r8={spring:112,summer:206,autumn:304,winter:6};function a8(s,t){if(t==="night")return new U(.42,.62,.66).normalize();const e=.4091*Math.sin(2*Math.PI*(284+r8[s])/365);let n,i,r;t==="day"?(n=Math.asin(Math.sin(So)*Math.sin(e)+Math.cos(So)*Math.cos(e)*Math.cos(.52)),i=!0):(n=(t==="morning"?14:6.2)*Math.PI/180,i=t==="sunset"),r=Math.acos(de((Math.sin(e)-Math.sin(So)*Math.sin(n))/(Math.cos(So)*Math.cos(n)),-1,1));const a=Math.sin(r)*(i?-1:1);return new U(a*Math.cos(n),Math.sin(n),-Math.cos(r)*Math.cos(n))}function yc(s,t){return[Math.exp(-s/8e3),t*Math.exp(-s/1200),Math.max(0,1-Math.abs(s-25e3)/15e3)]}const _c=(s,t)=>zo[t]*s[0]+44e-7*s[1]+i8[t]*s[2];function o8(s,t,e){const n=In+s,i=n*n*(t*t-1)+In*In;if(t<0&&i>0)return[0,0,0];const r=-n*t+Math.sqrt(n*n*(t*t-1)+Ar*Ar),a=24,o=[0,0,0];let l=0;for(let c=0;c<a;c++){const h=r*((c+1)/a)**2,u=(h+l)/2,f=h-l,d=yc(Math.sqrt(n*n+u*u+2*n*t*u)-In,e);for(let v=0;v<3;v++)o[v]+=_c(d,v)*f;l=h}return[Math.exp(-o[0]),Math.exp(-o[1]),Math.exp(-o[2])]}const l8=s=>3/(16*Math.PI)*(1+s*s),c8=(s,t=.78)=>3/(8*Math.PI)*(1-t*t)*(1+s*s)/((2+t*t)*(1+t*t-2*t*s)**1.5),Jh=(s,t,e)=>{const n=new Uint16Array(s.length);for(let r=0;r<s.length;r++)n[r]=Ou.toHalfFloat(Math.min(s[r],6e4));const i=new $s(n,t,e,dn,Ui);return i.minFilter=i.magFilter=ge,i.wrapS=ls,i.wrapT=es,i.needsUpdate=!0,i},h8=s=>{const t=s*2-.35;return Math.sign(t)*t*t*Math.PI/2/1.65**2};function u8(s,t,e,n){const{haze:i}=t,r=s8.map(T=>T*e),a=32,o=24,l=[];for(let T=0;T<a;T++)for(let b=0;b<o;b++)l.push(o8(1e5*(T/(a-1))**2,n6(-.25,1,b/(o-1)),i));const c=(T,b,M)=>{const R=Math.sqrt(de(T/1e5,0,1))*(a-1),E=de((b+.25)/1.25,0,1)*(o-1),P=Math.min(Math.floor(R),a-2),C=Math.min(Math.floor(E),o-2),F=R-P,D=E-C;for(let O=0;O<3;O++)M[O]=(l[P*o+C][O]*(1-D)+l[P*o+C+1][O]*D)*(1-F)+(l[(P+1)*o+C][O]*(1-D)+l[(P+1)*o+C+1][O]*D)*F},h=[0,0,0];c(120,s.y,h);const u=[],f=[0,0,0];for(let T=0;T<12;T++){const b=6e4*(T/11)**2,M=[0,0,0],R=[0,0,0],E=24;for(let P=0;P<E;P++){const C=1-2*(P+.5)/E,F=P*2.399963,D=Math.sqrt(1-C*C),O=In+b,k=C<0&&O*O*(C*C-1)+In*In>0,X=k?-O*C-Math.sqrt(O*O*(C*C-1)+In*In):-O*C+Math.sqrt(O*O*(C*C-1)+Ar*Ar),q=[1,1,1],it=Math.cos(F)*D*Math.sqrt(1-s.y**2)+C*s.y;let et=0;for(let lt=0;lt<12;lt++){const vt=X*((lt+1)/12)**2,ht=(vt+et)/2,j=vt-et,rt=Math.sqrt(O*O+ht*ht+2*O*C*ht),pt=yc(rt-In,i);c(rt-In,de((O*s.y+ht*it)/rt,-1,1),f);for(let xt=0;xt<3;xt++){const bt=zo[xt]*pt[0]+3996e-9*pt[1],Ut=Math.exp(-_c(pt,xt)*j);M[xt]+=q[xt]*f[xt]*bt*j/(4*Math.PI)/E,R[xt]+=q[xt]*bt*j/E,q[xt]*=Ut}et=vt}if(k){c(0,s.y,f);for(let lt=0;lt<3;lt++)M[lt]+=q[lt]*f[lt]*Math.max(0,s.y)*n[lt]/Math.PI/E}}u.push(M.map((P,C)=>P/(1-Math.min(.92,R[C]))))}const d=(T,b)=>{const M=Math.sqrt(de(T/6e4,0,1))*11,R=Math.min(Math.floor(M),10);return u[R][b]+(u[R+1][b]-u[R][b])*(M-R)},v=_n*3,p=new Float32Array(qn*v*4),m=Math.hypot(s.x,s.z)||1;for(let T=0;T<_n;T++){const b=h8(T/(_n-1)),M=Math.sin(Math.max(b,.0015)),R=Math.cos(b);for(let E=0;E<qn;E++){const P=Math.cos(2*Math.PI*E/qn)*R*m+M*s.y,C=In+120,F=-C*M+Math.sqrt(C*C*(M*M-1)+Ar*Ar),D=[1,1,1];let O=0;for(let k=0;k<30;k++){const X=F*((k+1)/30)**2.4,q=(X+O)/2,it=X-O,et=Math.sqrt(C*C+q*q+2*C*M*q),lt=et-In,vt=yc(lt,i);c(lt,de((C*s.y+q*P)/et,-1,1),f);for(let ht=0;ht<3;ht++){const j=_c(vt,ht),rt=Math.exp(-j*it),pt=D[ht]*(1-rt)/Math.max(j,1e-12),xt=(T*qn+E)*4+ht;p[xt]+=pt*zo[ht]*vt[0]*f[ht]*r[ht],p[xt+_n*qn*4]+=pt*3996e-9*vt[1]*f[ht]*r[ht],p[xt+2*_n*qn*4]+=pt*(zo[ht]*vt[0]+3996e-9*vt[1])*d(lt,ht)*r[ht],D[ht]*=rt}O=X}}}const g=Math.atan2(s.z,s.x),y=(T,b,M)=>{const R=Math.asin(de(b,-1,1)),E=Math.sign(R)*Math.sqrt(Math.abs(R)*2*1.65**2/Math.PI),P=de((E+.35)/2,0,1)*(_n-1),C=((Math.atan2(M,T)-g)/(2*Math.PI)+2)%1*qn,F=Math.floor(C)%qn,D=(F+1)%qn,O=Math.min(Math.floor(P),_n-2),k=C-Math.floor(C),X=P-O,q=T*s.x+b*s.y+M*s.z,it=[0,0,0],et=[l8(q),c8(q),1];for(let lt=0;lt<3;lt++)for(let vt=0;vt<3;vt++){const ht=(j,rt)=>p[((rt+lt*_n)*qn+j)*4+vt];it[vt]+=et[lt]*((ht(F,O)*(1-k)+ht(D,O)*k)*(1-X)+(ht(F,O+1)*(1-k)+ht(D,O+1)*k)*X)}return it},_=new Float32Array(256*4);for(let T=0;T<256;T++){const b=2*Math.PI*T/256,M=y(Math.cos(b)*.9998,.018,Math.sin(b)*.9998),R=y(Math.cos(b)*.995,.1,Math.sin(b)*.995);for(let E=0;E<3;E++)_[4*T+E]=M[E]*.6+R[E]*.4;_[4*T+3]=1}const x=[0,0,0],w=Array.from({length:9},()=>new U),S=900;for(let T=0;T<S;T++){const b=1-2*(T+.5)/S;if(b<=0)break;const M=T*2.399963,R=Math.sqrt(1-b*b),E=y(Math.cos(M)*R,b,Math.sin(M)*R);for(let P=0;P<3;P++)x[P]+=E[P]*b*4*Math.PI/S}const A=[h[0]*r[0],h[1]*r[1],h[2]*r[2]];for(let T=0;T<S;T++){const b=1-2*(T+.5)/S,M=T*2.399963,R=Math.sqrt(1-b*b),E=Math.cos(M)*R,P=Math.sin(M)*R,C=b>0?y(E,b,P):[0,1,2].map(D=>n[D]*(x[D]+A[D]*Math.max(0,s.y))/Math.PI),F=[.282095,.488603*b,.488603*P,.488603*E,1.092548*E*b,1.092548*b*P,.315392*(3*P*P-1),1.092548*E*P,.546274*(E*E-b*b)];for(let D=0;D<9;D++){const O=F[D]*4*Math.PI/S;w[D].x+=C[0]*O,w[D].y+=C[1]*O,w[D].z+=C[2]*O}}return{sun:s.clone(),light:A,sh:w,ambient:x,table:Jh(p,qn,v),horizon:Jh(_,256,1),radiance:y}}const If=`
  vec3 clearSky(vec3 ray, vec3 sun){
    float el = asin(clamp(ray.y,-1.,1.));
    float k = sign(el)*sqrt(abs(el)*${(2*1.65**2/Math.PI).toFixed(6)});
    float v = clamp((k+.35)*.5,0.,1.)*${(_n-1).toFixed(1)}+.5;
    float u = (atan(ray.z,ray.x)-uSunAngle)*.15915494+.5/${qn.toFixed(1)};
    float c = dot(ray,sun);
    vec3 a = textureLod(uSkyTable,vec2(u,v/${(_n*3).toFixed(1)}),0.).rgb;
    vec3 b = textureLod(uSkyTable,vec2(u,(v+${_n.toFixed(1)})/${(_n*3).toFixed(1)}),0.).rgb;
    vec3 d = textureLod(uSkyTable,vec2(u,(v+${(_n*2).toFixed(1)})/${(_n*3).toFixed(1)}),0.).rgb;
    float m = .0596831*(1.+c*c);
    float g = .78;
    float h = .1193662*(1.-g*g)*(1.+c*c)/((2.+g*g)*pow(1.+g*g-2.*g*c,1.5));
    return a*m + b*h + d;
  }
`,f8={clear:{haze:1.9,fade:.05,veil:0,direct:1,mist:0,mistDepth:14,clouds:1},fog:{haze:4,fade:.32,veil:.72,direct:.3,mist:.0065,mistDepth:42,clouds:.4},rain:{haze:3,fade:.42,veil:1,direct:.05,mist:8e-4,mistDepth:70,clouds:1},snow:{haze:3,fade:.62,veil:1,direct:.1,mist:.0011,mistDepth:90,clouds:1}},d8=`
  varying vec3 vRay;
  void main(){
    vRay = position;
    gl_Position = (projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.)).xyww;
  }
`,p8=`
  varying vec3 vRay;
  uniform sampler2D uSkyTable;
  uniform sampler2D uClouds;
  uniform float uSunAngle;
  uniform float uTime;
  uniform vec3 uSun;
  uniform vec3 uLight;
  uniform vec3 uAmbient;
  uniform vec3 uVeil;
  uniform vec4 uMix;
  uniform vec3 uGround;
  uniform float uNight;
  uniform float uProbe;
  ${If}
  vec3 hash(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
  void main(){
    vec3 ray = normalize(vRay);
    vec3 up = vec3(ray.x,max(ray.y,.0),ray.z);
    vec3 color = clearSky(up,uSun);
    float cosSun = dot(ray,uSun);
    if (uNight>0.){
      vec3 cell = floor(ray*260.), h = hash(cell);
      vec3 at = (cell+.25+.5*h)/260.;
      float star = step(.982,h.z)*smoothstep(.0013,.0001,length(ray-normalize(at)))*(.05+h.x*h.x*h.x*.5);
      float hidden = texture2D(uClouds,vec2((atan(ray.z,ray.x)-uSunAngle)*.15915494+uTime*.000012,1.-(1.-pow(asin(clamp(ray.y,0.,1.))/1.5707963,.6666667)))).b;
      color += uNight*star*(1.-min(1.,hidden*1.6))*mix(vec3(1.,.85,.7),vec3(.75,.86,1.),h.y)*smoothstep(.02,.3,ray.y);
      // Glow of the town on the horizon.
      color += uNight*vec3(.020,.0135,.0085)*exp(-max(ray.y,0.)*9.);
    }
    // The moon has a face; the sun only needs to be blinding.
    float edge = uNight>0. ? smoothstep(.99984,.99988,cosSun) : smoothstep(.99990,.999955,cosSun);
    vec3 disc = uNight>0. ? vec3(1.,.96,.88)*uNight*(1.4+.5*sin(ray.x*900.)*sin(ray.y*700.)) : uLight*7.;
    color += disc*edge*(1.-uProbe);
    // Glare around the sun.
    if (uNight<=0.) color += uLight*(exp((cosSun-1.)*2600.)*1.5+exp((cosSun-1.)*260.)*.16)*(1.-uMix.y)*(1.-uProbe);

    float el = asin(clamp(ray.y,0.,1.));
    vec2 uv = vec2((atan(ray.z,ray.x)-uSunAngle)*.15915494+uTime*.000012,1.-(1.-pow(el/1.5707963,.6666667)));
    vec3 c = texture2D(uClouds,uv).rgb;
    float a = c.b*uMix.x;
    vec3 cloud = c.r*c.r*uLight*uMix.x + c.g*uAmbient*.36*uMix.x;
    color = color*(1.-a)+cloud;
    // Overcast: a softly lit deck, brighter towards the zenith and the hidden sun.
    float deck = (.62+.55*sqrt(max(ray.y,0.)))*(.72+.5*c.g*smoothstep(0.,.3,ray.y))*(1.+.35*pow(max(cosSun,0.),5.));
    color = mix(color,uVeil*deck,uMix.y);
    if (uProbe>.5){
      // What cars and windows mirror besides the sky: hills and road.
      float hills = .035+.03*sin(ray.x*7.+ray.z*3.)+.02*sin(ray.z*17.);
      color = mix(uGround,color,smoothstep(hills-.02,hills+.02,ray.y));
      color = mix(color,uGround*1.5,smoothstep(-.02,-.25,ray.y));
    }
    gl_FragColor = vec4(color,1.);
  }
`;class m8{constructor(t,e,n){this.renderer=t,this.scene=e,this.base=n;const i=new tn({vertexShader:d8,fragmentShader:p8,side:mn,depthWrite:!1,toneMapped:!1,uniforms:{uSkyTable:Ht.uSkyTable,uSunAngle:Ht.uSunAngle,uSun:Ht.uSun,uTime:Ht.uTime,uClouds:{value:null},uLight:{value:new U},uAmbient:{value:new U},uVeil:{value:new U},uMix:{value:[1,0,0,0]},uGround:{value:new U},uNight:{value:0},uProbe:{value:0}}});this.mesh=new be(new Fs(1,48,32),i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.mesh.name="sky",e.add(this.mesh),this.pmrem=new hc(t)}renderer;scene;base;mesh;light=new af(16777215,1);sky;exposure=1;veil=new U;moment;probe=new Go;pmrem;target;clouds=new Map;texture(t){let e=this.clouds.get(t);return e||(e=new Fa().loadAsync(`${this.base}${t}.webp`).then(n=>(n.colorSpace=$n,n.wrapS=ls,n.minFilter=ge,n.generateMipmaps=!1,n)),this.clouds.set(t,e)),e}async set(t,e){this.moment=t;const{season:n,time:i,weather:r}=t,a=f8[r],o=i==="night",l=a.haze*(i==="sunset"?1.5:i==="morning"?1.25:1),c=a8(n,i),h=u8(c,{haze:l},o?.0024:1,e),{value:u}=this.mesh.material.uniforms.uMix,f=this.mesh.material.uniforms,d=await this.texture(a.veil>.9?"overcast":o?"day":i);this.sky=h,Ht.uSun.value.copy(c),Ht.uSunAngle.value=Math.atan2(c.z,c.x),Ht.uSkyTable.value?.dispose(),Ht.uHorizon.value?.dispose(),Ht.uSkyTable.value=h.table;const v=h.ambient.map((M,R)=>M+h.light[R]*Math.max(c.y,.05)),p=(v[0]+v[1]+v[2])/3,m=v.map((M,R)=>(M*.2+p*.8)*[.9,.985,1.12][R]*(r==="snow"?.6:.36)/Math.PI);this.veil.fromArray(m),o&&this.veil.set(.0021,.0024,.0032).multiplyScalar(r==="snow"?2.6:1.5),f.uClouds.value=d,f.uLight.value.fromArray(h.light),f.uAmbient.value.fromArray(h.ambient),f.uVeil.value.copy(this.veil),f.uNight.value=o?1-a.veil:0,u[0]=a.clouds*(o?.7:1),u[1]=a.veil;const g=1-a.veil,y=this.veil.clone().multiplyScalar(.282095*4*Math.PI*.92),_=1+.16*a.clouds;Ht.uSH.value.forEach((M,R)=>{M.copy(h.sh[R]).multiplyScalar(g*_),R===0&&M.addScaledVector(y,a.veil*.72),R===1&&M.addScaledVector(this.veil,a.veil*1.25);const E=(M.x+M.y+M.z)/3;M.multiplyScalar(.72).addScalar(E*.28).multiplyScalar(1.32),o&&M.multiplyScalar(1.25)});const x=h.horizon.image.data,w=Ou;for(let M=0;M<x.length;M+=4)for(let R=0;R<3;R++){const E=this.veil.getComponent(R)*.8;x[M+R]=w.toHalfFloat(w.fromHalfFloat(x[M+R])*g*.94+E*a.veil+(o?[.0052,.0044,.0038][R]:0))}h.horizon.needsUpdate=!0,Ht.uHorizon.value=h.horizon,Ht.uHaze.value.set(a.fade*(i==="day"?.85:1.25)/1e3,0,0,a.mistDepth);const S=a.mist+(r==="clear"&&i==="morning"?.0011:0);Ht.uHaze.value.y=S,r==="clear"&&(Ht.uHaze.value.w=11);const A=h.ambient.map((M,R)=>(M*.85+h.light[R]*Math.max(c.y,0)*.3)/Math.PI);Ht.uMist.value.fromArray(A).multiplyScalar(g).addScaledVector(this.veil,a.veil*.9),o&&Ht.uMist.value.multiplyScalar(1.2),this.light.color=new Wt().fromArray(h.light),this.light.intensity=a.direct;const T=new U(...e.map((M,R)=>M*(h.ambient[R]*g+m[R]*Math.PI*a.veil+h.light[R]*c.y*a.direct)/Math.PI));o&&T.multiplyScalar(.5),f.uGround.value.copy(T);const b=(.3*1+.59+.11)*((h.light[1]*Math.max(c.y,.16)*a.direct+h.ambient[1]*g+m[1]*Math.PI*a.veil)/Math.PI);this.exposure=o?16:.62*Math.pow(Math.max(b,.05),-.78),this.reflect()}reflect(){const t=this.mesh.material.uniforms;t.uProbe.value=1,this.probe.add(this.mesh);const e=this.pmrem.fromScene(this.probe,0,.1,10,{size:256});this.target?.dispose(),this.target=e,this.scene.environment=e.texture,this.scene.environmentIntensity=1,t.uProbe.value=0,this.scene.add(this.mesh)}update(t,e){this.mesh.visible=e<.98}dispose(){this.target?.dispose(),this.pmrem.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose();for(const t of this.clouds.values())t.then(e=>e.dispose())}}const ze={Plain:0,Paint:1,Tail:2,Head:3,Turn:4,Reverse:5,Third:6,Plate:7,Sign:8,Art:9,Livery:10,Crate:11},rn=s=>{const t=new Wt(s);return[t.r,t.g,t.b]},Uf={paint:{tone:[1,1,1],look:[.4,.28,1,ze.Paint]},livery:{tone:[1,1,1],look:[.42,0,.8,ze.Livery]},white:{tone:rn(15330282),look:[.45,0,.5,ze.Plain]},cargo:{tone:rn(10129274),look:[.8,0,0,ze.Plain]},crate:{tone:rn(13214247),look:[.6,0,0,ze.Crate]},glass:{tone:rn(790547),look:[.045,0,.6,ze.Plain]},trim:{tone:rn(1777185),look:[.42,.15,0,ze.Plain]},black:{tone:rn(789774),look:[.72,0,0,ze.Plain]},rubber:{tone:rn(1513498),look:[.88,0,0,ze.Plain]},metal:{tone:rn(7173240),look:[.36,.75,0,ze.Plain]},chrome:{tone:rn(13225938),look:[.14,.96,0,ze.Plain]},lens:{tone:rn(5900808),look:[.1,0,1,ze.Plain]},tail:{tone:rn(12719116),look:[.2,0,1,ze.Tail]},core:{tone:rn(16734780),look:[.2,0,1,ze.Tail]},third:{tone:rn(5902091),look:[.25,0,0,ze.Third]},head:{tone:rn(15331058),look:[.12,0,1,ze.Head]},reverse:{tone:rn(12172992),look:[.2,0,1,ze.Reverse]},turn:{tone:rn(13068818),look:[.25,0,1,ze.Turn]},plate:{tone:[1,1,1],look:[.5,0,0,ze.Plate]},sign:{tone:[1,1,1],look:[.4,0,0,ze.Sign]},art:{tone:[1,1,1],look:[.45,0,.5,ze.Art]},halo:{tone:[0,0,0],look:[1,0,0,ze.Plain]}},Es={busSign:8,taxiSign:9,busArt:10,truckArt:11,playerPlate:7};function g8(){const s=document.createElement("canvas").getContext("2d");s.canvas.width=1024,s.canvas.height=512,s.fillStyle="#fff",s.fillRect(0,0,1024,512),s.textBaseline="middle",s.textAlign="center";const t=(a,o=800)=>`${o} ${a}px "Pretendard Variable", "Noto Sans KR", sans-serif`,e=(a,o,l,c,h)=>{s.beginPath(),s.roundRect(a,o,l,c,h)};["32가 4178","148마 2315","56하 8312","287러 5398","충북 70자 1088","충북 82아 4253","충북 81바 1482","충주 2026"].forEach((a,o)=>{const l=o%4*256,c=Math.floor(o/4)*64,h=o>3&&o<7;s.fillStyle=h?"#f3b41b":"#eceee9",s.fillRect(l,c,256,64),h||(s.fillStyle="#1f4687",s.fillRect(l+4,c+4,24,56),s.fillStyle="#fff",s.font=t(11),s.fillText("KOR",l+16,c+48)),s.strokeStyle="#23272b",s.lineWidth=2.5,e(l+3,c+3,250,58,7),s.stroke(),s.fillStyle="#15191e",s.font=t(h?37:46,700),s.fillText(a,l+(h?128:142),c+35,h?232:208)}),s.fillStyle="#0a0c0d",s.fillRect(0,128,512,64),s.fillStyle="#ffb43a",s.font=t(50,750),s.fillText("88",62,162),s.fillText("서충주 ↔ 충주",306,162,370),s.fillStyle="#0a0c0d99";for(let a=0;a<512;a+=4)s.fillRect(a,128,1.1,64);for(let a=0;a<64;a+=4)s.fillRect(0,128+a,512,1.1);s.fillStyle="#ffd24a",s.fillRect(512,128,256,64),s.fillStyle="#1b2330",s.font=t(46,850),s.fillText("TAXI",640,162),s.fillStyle="#f4f7f2",s.fillRect(0,192,1024,96),s.fillStyle="#0f6e5b",s.font=t(62,800),s.fillText("충주시내버스",330,242),s.fillStyle="#2d8fc4",s.font=t(34,650),s.fillText("호수와 온천의 도시",760,244);const n=s.createLinearGradient(0,288,0,512);n.addColorStop(0,"#fdf6df"),n.addColorStop(1,"#f7e3a8"),s.fillStyle=n,s.fillRect(0,288,1024,224),s.fillStyle="#b8c96a",s.beginPath(),s.moveTo(0,512);for(let a=0;a<=1024;a+=16)s.lineTo(a,470-22*Math.sin(a/130)-12*Math.sin(a/47));s.lineTo(1024,512),s.fill();const i=(a,o,l,c,h)=>{const u=s.createRadialGradient(a-l*.35,o-l*.4,l*.1,a,o,l*1.15);u.addColorStop(0,"#ffd9a8"),u.addColorStop(.25,c),u.addColorStop(1,h),s.fillStyle=u,s.beginPath(),s.moveTo(a,o-l*.72),s.bezierCurveTo(a+l*.7,o-l*1.15,a+l*1.25,o-l*.3,a+l*.98,o+l*.3),s.bezierCurveTo(a+l*.75,o+l*1,a+l*.3,o+l*1.02,a,o+l*.84),s.bezierCurveTo(a-l*.3,o+l*1.02,a-l*.75,o+l*1,a-l*.98,o+l*.3),s.bezierCurveTo(a-l*1.25,o-l*.3,a-l*.7,o-l*1.15,a,o-l*.72),s.fill(),s.strokeStyle="#5a3a1c",s.lineWidth=l*.09,s.beginPath(),s.moveTo(a,o-l*.68),s.quadraticCurveTo(a+l*.04,o-l*1.05,a+l*.2,o-l*1.18),s.stroke(),s.fillStyle="#5f9a34",s.beginPath(),s.ellipse(a+l*.42,o-l*1.02,l*.32,l*.13,-.45,0,7),s.fill()};i(118,408,62,"#e8402c","#9c1414"),i(226,428,46,"#ef5a34","#a81a16"),s.fillStyle="#b3201a",s.font=t(118,900),s.fillText("충주사과",590,396,560),s.fillStyle="#4a5a20",s.font=t(32,700),s.fillText("CHUNGJU APPLE",590,476),i(930,418,50,"#e8402c","#9c1414");const r=new Na(s.canvas);return r.colorSpace=Qe,r.anisotropy=4,r}const v8=`
  vec4 boardAt(float i){
    if (i<7.5) return vec4(mod(i,4.)*.25,1.-(floor(i*.25)+1.)*.125,.25,.125);
    if (i<8.5) return vec4(0.,.625,.5,.125);
    if (i<9.5) return vec4(.5,.625,.25,.125);
    if (i<10.5) return vec4(0.,.4375,1.,.1875);
    return vec4(0.,0.,1.,.4375);
  }
`;function Nf(){const s={value:1};return{material:Ke(new Lp({roughness:.5,metalness:0,clearcoat:1,clearcoatRoughness:.035,side:Ge,map:g8()}),{id:"vehicle",sheltered:!0,uniforms:{uGlow:s},vertex:e=>e.replace("#include <common>",`#include <common>
            attribute vec3 aTone; attribute vec4 aLook; attribute vec4 aWheel;
            attribute vec3 iTone; attribute vec4 iLight; attribute vec4 iBoard; attribute vec2 iMotion; attribute vec3 iBody;
            varying vec3 vTone; varying vec4 vLook; varying vec4 vLight; varying vec2 vBoard; varying vec3 vBody;
            vec3 wheelTurn(vec3 q){
              if (aWheel.w<.5) return q;
              float c = cos(iMotion.x), s = sin(iMotion.x);
              q.yz = vec2(c*q.y-s*q.z,s*q.y+c*q.z);
              if (aWheel.w>1.5){ c = cos(iMotion.y); s = sin(iMotion.y); q.xz = vec2(c*q.x+s*q.z,-s*q.x+c*q.z); }
              return q;
            }`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal = wheelTurn(objectNormal);`).replace("#include <begin_vertex>",`#include <begin_vertex>
            transformed = wheelTurn(transformed-aWheel.xyz)+aWheel.xyz;
            if (aWheel.w<.5){
              // The body rides on its springs: pitch, roll, heave.
              vec3 r = transformed-vec3(0.,.42,0.);
              transformed.y += iBody.z-iBody.x*r.z+iBody.y*r.x;
              transformed.z += iBody.x*r.y;
              transformed.x -= iBody.y*r.y;
            }
            vTone = aLook.w>.5&&aLook.w<1.5 ? iTone : aTone;
            if (aLook.w>9.5&&aLook.w<10.5) vTone = iTone;
            vLook = aLook; vLight = iLight; vBody = position;
            vBoard = vec2(aLook.w<7.5?iBoard.x:aLook.w<8.5?iBoard.y:iBoard.z,position.x);`),fragment:e=>e.replace("float skyOpen",`uniform float uGlow;
varying vec3 vTone; varying vec4 vLook; varying vec4 vLight; varying vec2 vBoard; varying vec3 vBody;
${v8}
vec3 lampGlow = vec3(0.);
float skyOpen`).replace("#include <map_fragment>",`
            {
              float part = floor(vLook.w+.5);
              vec3 c = vTone;
              if (part>6.5 && part<9.5){
                vec4 r = boardAt(vBoard.x);
                c = texture2D(map,r.xy+clamp(vMapUv,.004,.996)*r.zw).rgb;
                if (part==8.) lampGlow = c*c*(.5+vLight.x*.6)*.55;
                if (part==7.) lampGlow = c*vLight.x*.02;
              } else if (part==10.){
                // Town bus: pale body, a rising wave of colour along the skirt.
                float wave = .96+.17*sin(vBody.z*.55+.6)+.05*vBody.z*.2;
                c = vBody.y<wave ? vTone : vBody.y<wave+.09 ? mix(vTone,vec3(.75,.85,.9),.65) : vec3(.86,.88,.86);
              } else if (part==11.){
                vec2 q = fract(vBody.xz*vec2(9.,9.))-.5;
                float top = step(.6,abs(normalize(cross(dFdx(vWorld),dFdy(vWorld))).y));
                c = mix(vTone*(step(.18,fract(vBody.y*16.))*.35+.65),mix(vec3(.32,.012,.01),vec3(.55,.05,.02),smoothstep(.45,.1,length(q))),top);
              }
              diffuseColor.rgb = c;
              // Tail lamps, headlamps, indicators.
              float blink = step(.5,fract(uTime*1.45));
              if (part==2.) lampGlow = vTone*(.16+vLight.x*.85+vLight.y*3.2);
              else if (part==6.) lampGlow = vec3(1.,.06,.03)*vLight.y*3.4;
              else if (part==3.) lampGlow = vec3(1.,.97,.92)*(1.1+vLight.x*9.);
              else if (part==5.) lampGlow = vec3(1.)*vLight.w*2.6;
              else if (part==4.) lampGlow = vec3(1.,.36,.03)*step(.5,abs(vLight.z))*step(0.,vLight.z*vBoard.y)*blink*4.;
            }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vLook.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vLook.y;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.clearcoat *= vLook.z;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += lampGlow*uGlow;")}),setLight(e,n){s.value=e?.42:.75/Math.max(n,.12)}}}function x8(s,t=Math.PI/3){const e=Math.cos(t),n=(1+1e-10)*100,i=[new U,new U,new U],r=new U,a=new U,o=new U,l=new U;function c(p){const m=~~(p.x*n),g=~~(p.y*n),y=~~(p.z*n);return`${m},${g},${y}`}const h=s.index?s.toNonIndexed():s,u=h.attributes.position,f={};for(let p=0,m=u.count/3;p<m;p++){const g=3*p,y=i[0].fromBufferAttribute(u,g+0),_=i[1].fromBufferAttribute(u,g+1),x=i[2].fromBufferAttribute(u,g+2);r.subVectors(x,_),a.subVectors(y,_);const w=new U().crossVectors(r,a).normalize();for(let S=0;S<3;S++){const A=i[S],T=c(A);T in f||(f[T]=[]),f[T].push(w)}}const d=new Float32Array(u.count*3),v=new Kt(d,3,!1);for(let p=0,m=u.count/3;p<m;p++){const g=3*p,y=i[0].fromBufferAttribute(u,g+0),_=i[1].fromBufferAttribute(u,g+1),x=i[2].fromBufferAttribute(u,g+2);r.subVectors(x,_),a.subVectors(y,_),o.crossVectors(r,a).normalize();for(let w=0;w<3;w++){const S=i[w],A=c(S),T=f[A];l.set(0,0,0);for(let b=0,M=T.length;b<M;b++){const R=T[b];o.dot(R)>e&&l.add(R)}l.normalize(),v.setXYZ(g+w,l.x,l.y,l.z)}}return h.setAttribute("normal",v),h}const $e=[-1,1],Eo=2*Math.PI,i7=16777215,s7=new U(0,1,0);function y8(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new ye;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let v=0;v<d.count;++v)u.push(d.getX(v)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Kh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let p=0;p<a[h].length;++p)d.push(a[h][p][f]);const v=Kh(d);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(v)}}return l}function Kh(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Kt(a,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let v=0;v<e;v++){const p=h.getComponent(f,v);o.setComponent(f+u,v,p)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}function r7(s){s.removeFromParent();const t=new Set;s.traverse(e=>{if(e instanceof be||e instanceof Jd||e instanceof Qd){e instanceof hs&&t.add(e),t.add(e.geometry);for(const n of Array.isArray(e.material)?e.material:[e.material]){t.add(n);for(const i of Object.values(n))i instanceof Je&&t.add(i)}}});for(const e of t)e.dispose()}function a7(s){const t=s.getAttribute("normal");t?.array instanceof Float32Array&&s.setAttribute("normal",new Nd(Int8Array.from(t.array,n=>Math.round(n*127)),3,!0));const e=s.getAttribute("color");return e?.array instanceof Float32Array&&s.setAttribute("color",new Fd(Uint8Array.from(e.array,n=>Math.round(Math.min(1,Math.max(n,0))*255)),3,!0)),s}function o7(s){const t=document.createElement("canvas");return t.width=t.height=s,t.getContext("2d")}function l7(s){const t=new Na(s.canvas);return t.colorSpace=Qe,t.anisotropy=8,t}function c7(s){const t=new Na(s.canvas);return t.colorSpace=Qe,t.anisotropy=4,t}const{lerp:he,smoothstep:Ce}=Xn,oa=1.37,ei=-2.3,Oe=2.27;function l1(s){const t=(n,i)=>(s[n+1][i]-s[n][i])/(s[n+1][0]-s[n][0]);function e(n,i){if(!n)return t(n,i);if(n===s.length-1)return t(n-1,i);const r=t(n-1,i),a=t(n,i);return r*a>0?2*r*a/(r+a):0}return(n,i=1)=>{let r=0;for(;r<s.length-2&&s[r+1][0]<n;)r++;const a=s[r+1][0]-s[r][0],o=Xn.clamp((n-s[r][0])/a,0,1);return he(s[r][i],s[r+1][i],o*o*(3-2*o))+a*o*(o-1)*((o-1)*e(r,i)+o*e(r+1,i))}}class Mc{parts=new Map;constructor(t=1){this.detail=t}add(t,e){this.parts.has(t)||this.parts.set(t,[]),this.parts.get(t).push(e)}patch(t,e,n,i){const r=Math.max(1,Math.round(e*(e>3?this.detail:1))),a=Math.max(1,Math.round(n*(n>3?this.detail:1))),o=[],l=[],c=[];for(let u=0;u<=a;u++)for(let f=0;f<=r;f++){const d=i(f/r,u/a);o.push(d.x,d.y,d.z),l.push(f/r,u/a);const v=u*(r+1)+f;u&&f&&c.push(v-r-2,v-r-1,v,v-r-2,v,v-1)}const h=new ye;h.setAttribute("position",new re(o,3)),h.setAttribute("uv",new re(l,2)),h.setIndex(c),h.computeVertexNormals(),this.add(t,h)}trim(t,e,n,i=20){const r=Math.max(2,Math.round(i*this.detail)),a=Array.from({length:r+1},(o,l)=>n(l/r));this.add(t,new Jc(new Aa(a),r,e,this.detail<1?3:5))}box(t,e,n,i,r,a,o,l=0){this.add(t,new Xs(r,a,o).rotateZ(l).translate(e,n,i))}merge(){return new Map(Array.from(this.parts,([t,e])=>[t,y8(e)]))}}const _8={coupe:[[-1.07,.767,.725,.731],[-.81,.956,.697,.752],[-.38,1.225,.628,.772],[-.18,1.296,.608,.773],[.18,1.323,.604,.783],[.49,1.298,.6,.792],[.71,1.247,.592,.801],[1.14,1.082,.592,.813],[1.53,.939,.593,.817],[1.74,.887,.594,.819]],hatch:[[-1.24,.824,.755,.764],[-1.02,1.062,.736,.787],[-.51,1.429,.694,.82],[-.24,1.486,.691,.826],[.4,1.506,.684,.832],[1.13,1.48,.679,.842],[1.64,1.435,.658,.851],[1.84,1.368,.654,.856],[2.16,1.02,.708,.854],[2.2,.959,.722,.848]],sedan:[[-1.13,.791,.755,.757],[-.89,1.014,.726,.788],[-.37,1.365,.669,.811],[-.12,1.427,.653,.813],[.35,1.453,.651,.822],[.8,1.428,.657,.836],[1.05,1.372,.651,.842],[1.6,1.059,.66,.843],[1.79,.973,.675,.846],[1.87,.93,.682,.846]],suv:[[-1.19,.918,.784,.789],[-.95,1.176,.757,.832],[-.56,1.553,.72,.855],[-.31,1.64,.716,.86],[.33,1.672,.723,.861],[1.21,1.663,.726,.861],[1.73,1.635,.713,.858],[1.873,1.582,.716,.856],[2.135,1.117,.77,.838],[2.161,1.049,.784,.838]]};function M8(s="coupe",t=1){const e=s==="coupe",n=s==="hatch",i=s==="suv",r=s==="sedan",a=n||i,o=n?.929:r?.974:i?1.016:1,l=i?.071:0,c=i?.419:.395,h=i?.398:.36,u=h-l,f=n?-.125:r?.068:i?.057:0,d=n?-.172:r?.072:i?.055:0,v=N=>N+Math.sign(N)*(f*Ce(Math.abs(N),0,.9)+d*Ce(Math.abs(N),1.8,2.2)),p=new Mc(t),m="paint",g="glass",y="trim",_="black",x="metal",w="chrome",S="tail",A="core",T="lens",b="head",M="reverse",R="plate",E=l1([[ei,.865,.586,.592],[-2.2,.924,.633,.666],[-2,.963,.666,.73],[-1.72,.98,.701,.825],[-1.38,.982,.742,.864],[-1.04,.964,.765,.831],[-.72,.936,.783,.791],[-.2,.917,.808,.788],[.47,.931,.826,.818],[.84,.962,.845,.855],[1.36,.998,.87,.92],[1.79,.991,.885,.923],[2.1,.973,.918,.934],[Oe,.912,.932,.912]]),P=(N,G=1)=>{if(e)return E(N,G);if(G===1)return E(N)+(i?.026:.015)*(1-Ce(Math.abs(N),.55,1.33));const H=i?.164:r?.055:.068;return E(N,G)+H+(G===2&&N<-.9?.062*Ce(-N,.9,1.4):0)},C=[ei,-2.26,-2.21,-2.14,-2.05,-1.95,-1.84],F=N=>{for(let G=0;G<=24;G++)C.push(N*oa-c*Math.cos(Math.PI*G/24))};F(-1);for(let N=-9;N<=9;N++)C.push(N*.1);F(1),C.push(1.85,1.96,2.05,2.12,2.18,2.23,Oe);const D=N=>C[Math.round(N*(C.length-1))],O=(N,G)=>N-Math.sign(N)*Ce(Math.abs(N),1.84,2.27)*.147*(G/.92)**4,k=(N,G)=>{const H=P(N)*G,B=he(P(N,2),P(N,3),Ce(Math.abs(G),.43,.89))-.039*Ce(Math.abs(G),.9,1)-.014*G*G;return new U(H,B,O(N,H))};function X(N){const G=Math.abs(Math.abs(N)-oa);return G<=c?u+Math.sqrt(Math.max(0,c*c-G*G)):.156+.057*Ce(N,1.89,2.27)+(u-.156)*(1-Ce(G,c,c+.045))}function q(N,G,H){const B=k(N,G),W=Ce(Math.abs(N),.68,1.02),J=.038*(1-Ce(H,.18,.65))+.04*(1-W)*Ce(H,.18,.48)*(1-Ce(H,.48,.7));return B.x-=G*(J+.092*Ce(N,1.82,Oe)*(1-Ce(H,.204,.685))),B.y=H,B.z=O(N,B.x),B}const it=C.length-1;p.patch(m,it,28,(N,G)=>k(D(N),2*G-1));for(const N of $e){p.patch(m,it,8,(B,W)=>{const J=D(B);return q(J,N,he(X(J),k(J,N).y,W))});for(const B of $e){const W=J=>{const K=J*Math.PI;return q(oa*B-c*Math.cos(K),N,u+c*Math.sin(K))};p.patch(_,24,2,(J,K)=>{const nt=W(J);return nt.x-=N*K*.36,nt}),p.trim(y,i?.036:.011,W,24),p.trim(i?y:m,i?.032:.01,J=>{const K=W(J);return K.y+=.016,K},24),p.box(_,.654*N,.407,oa*B,.1,.618,.815)}p.box(y,.871*N,.148,0,.173,.066,2.025),p.patch(m,28,3,(B,W)=>{const J=he(-.95,.95,B),K=q(J,N,.171+W*(.043+.16*B**5));return K.x+=N*(.007+.058*(1-W)),K});const G=(B,W,J)=>p.trim(_,.004,K=>q(B+J*Math.sin(K*Math.PI),N,he(W,k(B,N).y,K))),H=B=>{const W=k(B,N).y-.079;p.trim(y,.016,J=>q(B+.147*J,N,W+.006*J),6),p.trim(r?w:x,.009,J=>q(B+.012+.123*J,N,W+.006*J+.005),6)};e?(p.trim(_,.004,B=>q(he(-.75,.71,B),N,.232+.094*B**6)),G(-.75,.232,-.055),G(.71,.326,.055),H(.44)):(p.trim(_,.004,B=>q(he(-.855,.883,B),N,.225+.087*B**5)),G(-.855,.225,-.042),G(.226,.228,-.029),p.trim(_,.004,B=>{const W=.883+.263*Ce(B,.38,.93);return q(W,N,he(.312,k(W,N).y,B))}),H(-.031),H(.871),i&&(p.box(y,N*.914,.2,0,.124,.132,1.98),p.box(w,N*.967,.185,0,.034,.026,1.947))),p.trim(m,.009,B=>q(-2.15+4.28*B,N,k(-2.15+4.28*B,N).y-.012),48),p.trim(m,.009,B=>k(-2.18+1.14*B,N*(.38+.22*B))),p.trim(_,.004,B=>k(-2.2+1.31*B,N*(.69+.09*B)))}p.box(_,0,.163,0,1.52,.047,4.3),p.patch(m,28,8,(N,G)=>{const H=he(.156,k(ei,2*N-1).y,G),B=q(ei,1,H).x*(2*N-1);return new U(B,H,O(ei,B))});const et=_8[s],lt=et[0][0],vt=et[et.length-1][0],ht=l1(et);function j(N,G){const H=Ce(N,lt,lt+.45)*(1-Ce(N,vt-(a?.29:.53),vt));return new U(ht(N,2)*G,ht(N)-H*(.025*G**2+.025*G**8),N)}function rt(N,G,H){const B=j(N,G),W=k(N,G*ht(N,3)/P(N));return W.y-=.017,B.lerp(W,H).add(new U(.018*G*Math.sin(H*Math.PI),0,0))}const pt=a?-.403:-.246,xt=n?1.627:i?1.706:r?.908:.56,bt=n?1.424:i?1.559:r?.833:.545,Ut=n?1.681:i?1.775:r?1.435:1.162,te=a?-1.032:-.897,V=n?y:m;p.patch(g,34,18,(N,G)=>j(he(lt,vt,N),2*G-1)),e||(p.patch(V,26,14,(N,G)=>{const H=j(he(pt,xt,N),2*G-1);return H.y+=.006,H}),n||p.patch(g,18,12,(N,G)=>{const H=j(he(pt+.095,xt-.19,N),1.79*G-.895);return H.y+=.011,H}));for(const N of $e){p.patch(m,40,7,(K,nt)=>rt(he(lt,vt,K),N,nt));const G=(K,nt)=>{const dt=rt(K,N,.12+.78*nt);return dt.x+=N*.009,dt};p.patch(g,32,5,(K,nt)=>G(he(he(pt,te,nt),he(bt,Ut,nt),K),nt));const H=r?w:y;p.trim(H,.012,K=>G(he(te,Ut,K),1));const B=(K,nt)=>{const dt=G(K+.116*nt,nt);return dt.x+=N*.009,dt};if(e?p.trim(y,.017,K=>B(.35,K),7):(p.patch(y,2,7,(K,nt)=>B(.084+.115*K,nt)),p.trim(H,.012,K=>G(he(pt,bt,K),0)),p.trim(H,.014,K=>G(he(bt,Ut,K),K)),a&&p.trim(y,.024,K=>B(.994,K),9)),p.trim(V,.016,K=>j(he(lt+.034,vt-.041,K),N),36),i){for(const K of[-.32,.71,1.564])p.box(y,N*.576,ht(K)+.023,K,.063,.086,.158);p.trim(y,.038,K=>j(he(-.39,1.64,K),N*.8).add(new U(0,.065,0))),p.trim(w,.012,K=>j(he(-.39,1.64,K),N*.8).add(new U(.031*N,.082,0)))}const W=i?.204:e?0:.101;p.trim(y,.026,K=>new U(N*(.752+.26*K),.871+W+.039*K,-.683+.06*K),6);const J=new Fs(1,16,10).scale(.137,.063,.086);p.add(n||i?y:m,J.translate(1.033*N,.932+W,-.604)),p.add(y,new Fs(1,16,8).scale(.142,.046,.073).translate(N*1.032,.916+W,-.591)),p.add(w,new Fs(1,16,8).scale(.112,.043,.018).translate(1.035*N,.932+W,-.534))}for(const N of[pt,xt,vt-(a?.04:.134)])p.trim(y,.009,G=>j(N,G*2-1),24);const ut=(N,G,H)=>new U(N,G,O(ei,N)-H);if(e){p.patch(_,24,3,(N,G)=>ut((2*N-1)*(.475-.1*G),.169+.24*G,.009)),p.patch(y,36,3,(N,G)=>ut((2*N-1)*.86,.114+.055*G,.075-.095*G));for(const N of $e){p.patch(_,7,3,(G,H)=>ut(N*(.52+.278*G),.218+.2*H,.012)),p.patch(g,14,4,(G,H)=>ut(N*(.41+.424*G+.025*H),.448+.039*G+.113*H,.014)),p.patch(g,8,2,(G,H)=>{const B=q(ei+.304*G,N,.502+.042*G+.076*H);return B.x+=N*.008,B});for(let G=0;G<4;G++)p.trim(y,.008,H=>ut(N*(.55+.221*H),.234+G*.047,.019),4);p.trim(b,.011,G=>ut(N*(.46+.354*G),.534+.04*G,.022),12),p.trim(b,.007,G=>ut(N*(.66+.156*G),.51+.027*G,.02),6)}}if(!e){const N=i?.284:.194,G=i?.716:r?.541:.434,H=(B,W,J)=>{const K=i?.503:r?.363+.174*W:.562-.118*W;return ut((2*B-1)*K,he(N,G,W),J)};if(p.patch(_,24,4,(B,W)=>H(B,W,.009)),i){for(let B=1;B<11;B++)p.trim(x,.017,W=>H(B/11,W,.029),5);p.box(w,0,.187,ei-.033,1.04,.066,.096)}else for(let B=1;B<8;B++)p.trim(r?x:y,.008,W=>H(W,B/8,.017),18);p.trim(r?w:y,.019,B=>H(B,1,.026)),n&&p.patch(y,28,3,(B,W)=>ut(1.084*(B-.5),.471+.071*W,.014)),p.patch(y,38,2,(B,W)=>ut((B*2-1)*.834,.134+.036*W,.049-.046*W));for(const B of $e){const W=(J,K,nt)=>{const dt=B*(.528+.292*J);return ut(dt,(i?.501:r?.459:.462)+(i?.014:.041)*J+(i?.18:.098)*K,nt)};p.patch(g,12,3,(J,K)=>W(J,K,.017)),p.patch(g,10,3,(J,K)=>{const nt=Math.max(0,(J-.3)/.7),dt=q(ei+.214*nt,B,W(1,K,0).y+.052*nt);return dt.x+=B*.006,dt.z-=.012*(1-nt),J<.3?W(1,K,.017).lerp(dt,J/.3):dt}),p.trim(b,.013,J=>W(J,.804,.031)),i?p.trim(b,.013,J=>W(.901,.808*J,.031),7):p.trim(b,.009,J=>W(.16+.52*J,.37,.032),7),p.patch(y,9,4,(J,K)=>ut(B*(.588+.216*J),N+.021+K*.18,.017)),p.trim(r?w:b,.009,J=>ut(B*(.614+.161*J),N+.103,.026),8)}}const ft=i?.427:r?.35:.302;p.box(_,0,ft,ei-.058,.544,.144,.026),p.add(R,new Ni(.508,.113).rotateY(Math.PI).translate(0,ft,ei-.073));const ot=(N,G,H)=>new U(N,G,O(Oe,N)+H),ct=l1([[.194,-.033],[.29,.009],[.387,.029],[.51,.062],[.599,.072],[.69,.053],[.758,.02],[.832,.018],[.866,.019],[.912,0]]),mt=(N,G,H=0)=>{const B=Math.min(1,Math.abs(N)/q(Oe,1,G).x);return ot(N,G,H+ct(G)*(1-B**5))};p.patch(m,56,16,(N,G)=>{const H=k(Oe,2*N-1).y,B=he(X(Oe),H,G),W=q(Oe,1,B).x*(2*N-1);return mt(W,B)});const yt="halo",_t="third";if(e){const N=B=>Ce(Math.abs(B),.644,.891),G=B=>.824+.012*B*B-.089*N(B);p.patch(y,54,3,(B,W)=>{const J=(2*B-1)*(.898+.014*W),K=he(.77-.084*N(J),.872+.008*J*J,W);return mt(J,K,.006)}),p.patch(T,54,5,(B,W)=>{const J=(2*B-1)*(.887+.021*W),K=he(.778-.086*N(J),.86+.006*J*J,W);return mt(J,K,.013+.008*Math.sin(W*Math.PI))});for(const B of $e){p.patch(T,6,3,(W,J)=>{const K=q(Oe-.176*W,B,.829+.032*J-.119*(1-J)*(1-W));return K.x+=B*.007,K.z+=(1-W)**4*.027,K}),p.trim(y,.003,W=>k(1.527+.742*W,B*(.627+.014*W)),14),p.trim(y,.004,W=>{const J=B*(.585-.123*Ce(W,.63,1)),K=he(.922,.678,W);return mt(J,K,.026-.015*Ce(W,.5,.79))},18),p.patch(y,9,4,(W,J)=>{const K=B*(.706+.072*W+.092*J);return mt(K,.425+.249*J+.038*W,.011)});for(let W=0;W<4;W++)p.trim(x,.006,J=>mt(B*(.743+.056*J+.012*W),.494+.028*J+W*.042,.014),4)}const H=(B,W,J)=>p.patch(B,72,3,(K,nt)=>{const dt=(2*K-1)*(.864+.013*nt),Ot=Ce(Math.abs(dt),.472,.71),Nt=G(dt)+W*(1+2*Ot)*(nt-.5);return mt(dt,Nt,J)});H(S,.032,.026),H(A,.012,.031),p.patch(yt,52,6,(B,W)=>{const J=(2*B-1)*.89;return mt(J,G(J)+(.19+.063*N(J))*(W-.5),.041)}),p.trim(y,.004,B=>mt(.928*(B-.5),.678,.006)),p.trim(m,.008,B=>mt(1.52*(B-.5),.593+.007*(2*B-1)**2),28)}if(!e){const N=(B,W,J,K,nt,dt)=>{p.patch(B,36,2,(Ot,Nt)=>mt(he(W,J,Ot),K+(Nt-.5)*nt,dt))},G=(B,W,J,K,nt,dt)=>{p.patch(B,36,3,(Ot,Nt)=>{const Ct=Eo*Ot,ee=K+nt*(Nt-.5);return mt(W+ee*Math.cos(Ct),J+ee*Math.sin(Ct),dt)})};if(n){N(g,-.88,.88,.776,.287,.008);for(const B of $e){for(const[W,J]of[[.723,.106],[.497,.073]])G(T,B*W,.779,J-.011,.074,.019),G(S,B*W,.779,J,.046,.024),G(A,B*W,.779,J,.015,.028),G(w,B*W,.779,J-.038,.008,.031);N(yt,B*.395,B*.842,.78,.285,.052)}}if(r){N(x,-.873,.873,.867,.146,.009),N(w,-.871,.871,.939,.016,.018);for(const B of $e){for(const W of[.825,.889])N(T,B*.267,B*.868,W,.058,.017),N(S,B*.276,B*.858,W,.035,.028),N(A,B*.283,B*.849,W,.012,.032);N(yt,B*.271,B*.864,.852,.215,.042),p.trim(w,.012,W=>mt(.815*B,.792-.162*W,.022)),p.trim(y,.004,W=>mt(B*(.539-.055*W),.791-.309*W,.014)),p.trim(x,.01,W=>mt(B*(.793-.442*W),.514,.013))}N(_t,-.291,.291,.951,.018,.016)}if(i){N(y,-.683,.683,.887,.118,.016);for(const B of $e){const W=(J,K,nt,dt)=>{p.patch(J,5,8,(Ot,Nt)=>mt(B*(K+nt*(Ot-.5)),.505+.465*Nt,dt))};W(y,.773,.217,.016),W(T,.777,.161,.025);for(const J of[.749,.814])W(S,J,.042,.031),W(A,J,.013,.038);N(S,.522*B,.827*B,.947,.042,.033),N(A,.534*B,.824*B,.947,.011,.038),p.patch(yt,18,6,(J,K)=>mt(B*(.772+.215*(K-.5)),.515+.444*J,.06)),p.trim(_,.006,J=>mt(B*(.624-.068*J),1-.618*J,.021))}}for(const B of $e)p.trim(w,.011,W=>mt(B*.084*W,(i?.86:n?.751:.826)+.054*W,.037),6),N(T,B*.608,B*.805,.392,.033,.021),p.patch(T,12,3,(W,J)=>{const K=Math.max(0,(W-.5)*2),nt=(i?.606:r?.793:.707)+.064*K+(i?.298:.125)*J*(1-.56*K),dt=q(Oe-.187*K,B,nt);return dt.x+=B*.006,W<.5&&(dt.x=he(B*(i?.847:.863),dt.x,W*2)),dt.z=O(Oe-.187*K,dt.x)+.022*(1-K),dt});if(p.box(y,0,.571,Oe+.074,.29,.025,.026),a){const B=ht(xt),W=i?2.072:2.095,J=(K,nt)=>{const dt=K*2-1;return new U(.746*dt,B+.031-.061*dt*dt-.035*nt,he(xt-.091,W,nt)-.062*dt*dt)};p.patch(y,27,5,J),p.patch(y,27,3,(K,nt)=>J(K,1).add(new U(0,-.046*nt,0))),p.patch(_,27,5,(K,nt)=>J(K,nt).add(new U(0,-.046,0))),p.trim(_t,.012,K=>J(.301+.398*K,1).add(new U(0,-.021,.002)),13),p.trim(y,.014,K=>j(vt-.059-.059*K,-.118+.802*K).add(new U(0,.013,.016))),p.trim(_,.008,K=>j(vt-.055-.065*K,.012+.757*K).add(new U(0,.013,.016)))}p.patch(y,38,4,(B,W)=>mt(.862*(B*2-1),.176+.162*W,.025));const H=(B,W,J,K,nt,dt)=>{p.add(B,new Os(K,K,nt,24).rotateX(Math.PI/2).translate(W,J,dt))};if(n)for(const B of $e)H(w,B*.085,.215,.075,.174,Oe+.006),H(_,B*.085,.215,.063,.06,Oe+.067);else if(i){p.patch(w,18,3,(B,W)=>mt((B*2-1)*(.507+.099*W),.141+.119*W,.046));for(let B=-2;B<=2;B++)N(y,B*.158-.05,B*.158+.05,.199,.039,.058)}else for(const B of $e)N(w,B*.461,B*.747,.255,.079,.042),N(_,B*.481,B*.729,.255,.059,.053)}for(const N of $e){const G=e?.601:.39;p.patch(M,8,2,(H,B)=>mt(N*(.476+.096*H),G+.026*B,.026))}p.patch(y,18,3,(N,G)=>{const H=(2*N-1)*(.314+.068*Math.sin(Math.PI*G));return mt(H,.32+.24*G,.012)}),p.box(_,0,.438,Oe+.064,.535,.146,.023),p.add(R,new Ni(.508,.113).translate(0,.438,Oe+.077));for(const N of $e)p.box(b,.205*N,.514,Oe+.082,.035,.006,.007);if(e){let N=function(H,B){const W=Ce(Math.abs(H),.701,.864);return mt(H,he(.131+.067*W,G(H),B),.078-.052*B-.074*W*(1-B))};p.patch(y,36,5,(H,B)=>{const W=1.394*(H-.5);return ot(W,.891+.086*B+.009*(W/.7)**6,-.105+.167*B)}),p.patch(y,36,4,(H,B)=>{const W=1.394*(H-.5);return ot(W,.91+.069*B+.009*(W/.7)**6,.004+.058*B)}),p.trim(y,.012,H=>ot(1.394*(H-.5),.977+.009*(2*H-1)**6,.062),32),p.trim(_t,.009,H=>ot(.466*(H-.5),.901,.015),8);const G=H=>.348+.072*Ce(Math.abs(H),.275,.402)-.177*Ce(Math.abs(H),.644,.854);p.patch(y,50,5,(H,B)=>N((H*2-1)*.855,B)),p.patch(_,28,2,(H,B)=>{const W=N((H*2-1)*.855,0);return W.z-=B*.31,W}),p.trim(x,.008,H=>N((H*2-1)*.843,1),40),p.trim(y,.024,H=>N((H*2-1)*.856,0),40);for(let H=-2;H<=2;H++)p.box(_,.163*H,.218,Oe+.049,.019,.192,.083,-.03*H);for(const H of $e){const B=.595*H;p.patch(_,8,3,(J,K)=>{const nt=N(H*(.335+.381*J),.066+.78*K);return nt.z+=.011,nt});const W=new Zc(.078,.009,8,24).scale(1.058,1,1);p.add(w,W.translate(B,.227,Oe+.088)),p.add(x,new Os(.085,.085,.14,26,1,!0).rotateX(Math.PI/2).scale(1.058,1,1).translate(B,.227,Oe+.017)),p.add(_,new qc(.078,24).scale(1.058,1,1).translate(B,.227,Oe+.077))}}const Gt=p.merge();if(!e)for(const N of Gt.values()){const G=N.getAttribute("position");for(let H=0;H<G.count;H++)G.setXYZ(H,G.getX(H)*o,G.getY(H)+l,v(G.getZ(H)));N.computeVertexNormals()}const qt=new Mc(t);function z(N,G,H=32){for(let B=1;B<G.length;B++){const[W,J]=G[B-1],[K,nt]=G[B];qt.patch(N,H,1,(dt,Ot)=>new U(he(W,K,Ot),Math.cos(Eo*dt)*he(J,nt,Ot),Math.sin(Eo*dt)*he(J,nt,Ot)))}}z(_,[[-.116,.264],[-.132,.326],[-.101,.36],[.101,.36],[.132,.326],[.136,.269]]),z(x,[[.136,.275],[.136,.256],[.061,.256],[.061,0]]),z(w,[[.138,.271],[.138,.266]]),z(y,[[.136,.264],[.073,.21],[.073,.086]]),z(y,[[.122,.056],[.122,0]]),z(w,[[.124,.034],[.124,.029]],16),qt.box(y,.085,.14,0,.034,.113,.067);const L=i?6:r?10:5;for(let N=0;N<L;N++){const G=N*Eo/L;for(const H of r||n?[0]:$e){const B=G+(i?.136:.27)*H+(n?.151:0),W=new U(.113,.038*Math.cos(G),.038*Math.sin(G)),J=new U(.13,.267*Math.cos(B),.267*Math.sin(B)),K=new Xs(.036,i?.046:n?.064:.026,W.distanceTo(J));K.lookAt(J.clone().sub(W));const nt=W.lerp(J,.5);qt.add(r||i?w:y,K.translate(nt.x,nt.y,nt.z)),qt.trim(n?w:x,n?.009:.004,dt=>new U(.133+.017*dt,he(.035*Math.cos(G),J.y,dt),he(.035*Math.sin(G),J.z,dt)),2)}}const tt=[];for(const N of $e)for(const G of $e)tt.push({x:N*.838*o,y:h,z:v(G*oa),side:N,scale:h/.36});return{body:Gt,wheel:qt.merge(),wheels:tt,radius:h}}function pi({outline:s,arches:t=[],width:e,bevel:n,tumble:i=[0,0,1],bow:r=[0,0],crease:a=.7,plain:o=!1}){const l=s.map(([_,x])=>new Mt(_,x)),c=s[0][1];for(const[_,x,w]of t.slice().sort((S,A)=>A[0]-S[0])){const S=Math.sqrt(Math.max(0,w*w-(x-c)**2)),A=Math.atan2(c-x,S),T=o?7:14;for(let b=0;b<=T;b++){const M=A+(Math.PI-2*A)*b/T;l.push(new Mt(_+Math.cos(M)*w,x+Math.sin(M)*w))}}const h=new jc(new Ku(l),{depth:e-2*n,steps:o?2:8,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelOffset:-n,bevelSegments:o?1:3,curveSegments:1}),u=h.getAttribute("position"),f=s.map(_=>_[0]),d=Math.min(...f),v=Math.max(...f),p=(d+v)/2,m=e/2;for(let _=0;_<u.count;_++){let x=u.getZ(_)-(e-2*n)/2;const w=u.getY(_);let S=u.getX(_);const A=Math.min(1,Math.max(0,(w-i[1])/Math.max(.001,i[2]-i[1])));x*=1-i[0]*A*A*(3-2*A);const T=1-(x/m)**2;S<p?S-=r[0]*T*Math.max(0,1-(S-d)/.6):S+=r[1]*T*Math.max(0,1-(v-S)/.6),u.setXYZ(_,x,w,S)}h.computeVertexNormals();const g=x8(h,a),y=g.getAttribute("position").count;return g.setIndex(Array.from({length:y},(_,x)=>x)),g.clearGroups(),g}const $r=s=>new Mc(s),Be=(s,t,e)=>new U(s,t,e);function hi(s,t,e,n,i,r,a,o,l=0){s.patch(t,1,3,(c,h)=>{const u=i+(r-i)*h;let f=n;if(typeof l=="number")f-=l*h;else{const d=Math.min(1,Math.max(0,(u-l[1])/(l[2]-l[1])));f*=1-l[0]*d*d*(3-2*d)}return Be(e*f,u,e>0?o+(a-o)*c:a+(o-a)*c)})}function Ae(s,t,e,n,i,r,a,o,l=0,c=0,h=1){s.patch(t,c?10:1,1,(u,f)=>{const d=e<0?o+(a-o)*u:a+(o-a)*u;return Be(d,i+(r-i)*f,n-e*l*f+e*c*(1-(d/h)**2))})}function ms(s,t,e,n,i=.52,r=.115){const a=new Ni(i,r);n<0&&a.rotateY(Math.PI),s.add("plate",a.translate(0,t,e))}function fl(s,t){const e=$r(s),n=(i,r,a=26)=>{for(let o=1;o<r.length;o++){const[l,c]=r[o-1],[h,u]=r[o];e.patch(i,a,1,(f,d)=>{const v=f*Math.PI*2,p=c+(u-c)*d;return Be(l+(h-l)*d,Math.cos(v)*p,Math.sin(v)*p)})}};if(n("rubber",[[-.12,.23],[-.13,.33],[-.1,.36],[.1,.36],[.13,.33],[.132,.235]]),t){n("metal",[[.13,.236],[.03,.2],[.02,.12],[.1,.1],[.1,0]]);for(let i=0;i<8;i++){const r=i/8*Math.PI*2;e.box("chrome",.04,Math.cos(r)*.15,Math.sin(r)*.15,.03,.026,.026)}}else{n("chrome",[[.132,.236],[.11,.215],[.06,.2]]),n("trim",[[.06,.2],[.07,0]]);for(let i=0;i<9;i++){const r=i/9*Math.PI*2;e.trim("metal",.022,a=>Be(.1,Math.cos(r)*(.04+.18*a),Math.sin(r)*(.04+.18*a)),3)}}return e.merge()}const dl=(s,t,e)=>e.flatMap(n=>[-1,1].map(i=>({x:i*s,y:t,z:n,side:i,scale:t/.36})));function Br(s,t,e,n,i,r,a,o){o<0?(Ae(s,"glass",-1,a,i-r/2,i+r/2,t*e-n/2,t*e+n/2),Ae(s,"head",-1,a-.012,i-r*.16,i+r*.26,t*e-n*.38,t*e+n*.38),Ae(s,"turn",-1,a-.012,i-r*.42,i-r*.26,t*e-n*.4,t*e+n*.4)):(Ae(s,"lens",1,a,i-r/2,i+r/2,t*e-n/2,t*e+n/2),Ae(s,"tail",1,a+.01,i+r*.06,i+r*.42,t*e-n*.36,t*e+n*.36),Ae(s,"turn",1,a+.01,i-r*.16,i+r*.02,t*e-n*.36,t*e+n*.36),Ae(s,"reverse",1,a+.01,i-r*.42,i-r*.22,t*e-n*.36,t*e+n*.36))}function Ff(s,t,e,n,i,r){s.trim("black",.022,a=>Be(t*(e+.16*a),n+.1,i+.02),2),s.box("black",t*(e+.2),n,i,.09,r,.17),Ae(s,"chrome",1,i+.088,n-r*.42,n+r*.42,t*(e+.2)-.035,t*(e+.2)+.035)}function w8(s){const t=$r(s),e=1.88,n=.345,i=-2.5,r=2.45,a=e/2;t.add("paint",pi({outline:[[i+.02,.3],[i,.62],[i+.08,.86],[i+.62,1.08],[i+1.5,1.78],[i+1.95,1.93],[i+2.6,1.985],[r-.45,1.975],[r-.12,1.88],[r-.02,1.1],[r,.62],[r-.03,.3]],arches:[[-1.56,n,.42],[1.5,n,.42]],width:e,bevel:.13,tumble:[.115,.95,1.98],bow:[.13,.05]}));const o=[.115,.95,1.98];for(const l of[-1,1]){hi(t,"glass",l,a+.008,1.13,1.71,-1.08,-.42,o),hi(t,"glass",l,a+.008,1.1,1.72,-.34,1.06,o),hi(t,"glass",l,a+.008,1.13,1.71,1.14,2.18,o),t.trim("trim",.014,c=>Be(l*(a-.012),1.075,-1.3+3.55*c),4);for(const c of[-.38,1.1])t.trim("black",.005,h=>Be(l*(a+.001-(h>.6?(h-.6)*.16:0)),.36+1.4*h,c),6);t.box("chrome",l*(a+.006),.96,-.6,.02,.028,.2),t.box("chrome",l*(a+.006),.96,.86,.02,.028,.2),t.box("trim",l*(a-.02),.3,0,.06,.1,2.1),Ff(t,l,a-.05,1.18,-1.28,.2),t.patch("head",8,1,(c,h)=>Be(l*(.1+.72*c),.79+.028*h,i-.105+.12*c*c+.02*h)),Ae(t,"glass",-1,i-.045,.5,.66,l*.66-.13,l*.66+.13),Ae(t,"head",-1,i-.056,.54,.62,l*.66-.09,l*.66+.09),Ae(t,"lens",1,r+.018,.86,1.52,l*.8-.055,l*.8+.055,.06),Ae(t,"tail",1,r+.026,.88,1.5,l*.8-.03,l*.8+.03,.06),Ae(t,"turn",1,r+.03,.5,.56,l*.7-.12,l*.7+.12)}return t.patch("glass",10,4,(l,c)=>{const h=(1-2*l)*(.8-.1*c);return Be(h,1.11+.66*c,i+.62+.875*c-.026-.12*(1-(h/a)**2)*(1-.35*c))}),t.patch("glass",8,2,(l,c)=>{const h=(2*l-1)*(.74-.05*c);return Be(h,1.12+.6*c,r+.045-.085*c-.05*(h/a)**2)}),Ae(t,"black",-1,i-.075,.34,.6,-.42,.42,0,.03,a),Ae(t,"third",1,r-.02,1.78,1.81,-.3,.3),ms(t,.44,i-.125,-1),ms(t,.66,r+.075,1),t.box("black",0,.26,0,e-.4,.1,4.4),{body:t.merge(),wheel:fl(s,!1),wheels:dl(a-.13,n,[-1.56,1.5]),radius:n,length:4.95,width:e}}function b8(s){const t=$r(s),e=2.36,n=.46,i=-4.6,r=4.6,a=e/2;t.add("livery",pi({outline:[[i+.03,.34],[i,.9],[i+.03,1.5],[i+.16,2.7],[i+.3,3.06],[i+.62,3.16],[r-.5,3.16],[r-.16,3.06],[r-.04,2.6],[r,.9],[r-.03,.34]],arches:[[-2.74,n,.56],[1.75,n,.56]],width:e,bevel:.14,tumble:[.035,1.2,3.1],bow:[.12,.04]}));const o=[.035,1.2,3.1];for(const l of[-1,1]){const c=a+.008;hi(t,"black",l,c,1.34,2.62,-4.28,4.22,o);for(let h=0;h<7;h++){const u=-4.2+h*1.2,f=l>0&&(h===0||h===3);if(hi(t,"glass",l,c+.01,f?.5:1.42,2.54,u+.05,u+1.12,o),f||hi(t,"trim",l,c+.016,2.18,2.2,u+.06,u+1.11,o),f){hi(t,"black",l,c+.004,.42,1.42,u,u+1.18,o);for(const d of[.05,.585,1.12])t.trim("trim",.018,v=>Be(l*(c+.012-.045*v),.46+2.1*v,u+d),2);t.trim("chrome",.012,d=>Be(l*(c+.03),.95+.8*d,u+.5),2)}}hi(t,"art",l,c+.004,.98,1.27,l>0?.75:-.6,l>0?3.55:2.2),t.box("trim",l*(a-.02),.36,0,.05,.1,8.9),Br(t,l,.92,.36,.86,.3,i-.06,-1),Br(t,l,1,.2,1.08,.72,r+.022,1),t.trim("black",.03,h=>Be(l*(a-.14+.34*h),2.72+.1*Math.sin(h*Math.PI),i+.06-.3*h),5),t.box("black",l*(a+.2),2.5,i-.24,.2,.44,.11);for(const h of[-3.6,-.6,2.9])t.box("turn",l*(a+.012),.62,h,.02,.05,.12)}t.patch("glass",14,3,(l,c)=>{const h=(1-2*l)*(1.07-.02*c);return Be(h,1.22+1.36*c,i-.025+.13*c-.12*(1-(h/a)**2))}),t.patch("sign",10,1,(l,c)=>{const h=(1-2*l)*.84;return Be(h,2.66+.27*c,i+.075+.075*c-.12*(1-(h/a)**2))}),Ae(t,"glass",1,r+.012,1.62,2.52,-.96,.96,.03,.04,a),Ae(t,"sign",1,r+.03,2.62,2.86,-.5,.5,.03,.02,a),Ae(t,"black",1,r+.012,.72,1.3,-.78,.78,0,.04,a);for(let l=0;l<6;l++)Ae(t,"trim",1,r+.018,.78+l*.085,.8+l*.085,-.74,.74,0,.04,a);Ae(t,"third",1,r+.03,2.94,2.98,-.35,.35),Ae(t,"black",-1,i-.01,.4,.62,-.7,.7,0,.1,a);for(const l of[-.5,.4])t.trim("black",.014,c=>Be(l+.62*c,1.24+.1*c,i-.16),2);return t.add("white",pi({outline:[[-1.5,3.14],[-1.3,3.36],[1.5,3.36],[1.72,3.14]],width:1.62,bevel:.05})),t.box("trim",0,3.2,3,.8,.09,.8),ms(t,.5,i-.125,-1,.44,.22),ms(t,.52,r+.055,1,.44,.22),t.box("black",0,.34,0,e-.36,.12,8.8),{body:t.merge(),wheel:fl(s,!0),wheels:dl(a-.17,n,[-2.74,1.75]),radius:n,length:9.2,width:e}}function zf(s,t,e,n,i,r){const a=n/2;s.add("paint",pi({outline:[[t+.03,r],[t,r+.42],[t+.05,r+.72],[t+.4,i-.18],[t+.56,i-.03],[t+.8,i],[t+e-.08,i-.02],[t+e,i-.12],[t+e,r]],width:n,bevel:.1,tumble:[.08,r+.7,i],bow:[.09,0]}));const o=r+.74,l=i-.16;s.patch("glass",10,3,(c,h)=>{const u=(1-2*c)*(a-.11-.05*h);return Be(u,o+(l-o)*h,t+.045+.335*h-.026-.09*(1-(u/a)**2)*(1-.5*h))});for(const c of[-1,1])hi(s,"glass",c,a+.008,o+.02,l+.02,t+.42,t+e-.32,[.08,r+.7,i]),s.box("black",c*(a+.006),o-.12,t+e-.42,.02,.035,.18),s.trim("black",.005,h=>Be(c*(a+.001),r+.08+(o-r)*h,t+e-.2),3),Ff(s,c,a-.03,o+.16,t+.3,.3)}function S8(s){const t=$r(s),e=1.74,n=.325,i=-2.55,r=2.55,a=e/2;zf(t,i,1.62,e,1.96,.42);for(const o of[-1,1]){Br(t,o,.66,.3,.78,.2,i-.04,-1),Br(t,o,.68,.3,.56,.14,r+.02,1),t.box("paint",o*(a-.02),.99,.86,.045,.38,3.36);for(let l=0;l<8;l++)t.box("trim",o*(a+.008),.99,-.7+l*.45,.02,.34,.03);t.trim("chrome",.018,l=>Be(o*(a-.05),1.18+.72*Math.min(1,l*2),-.85+.02*l),4)}t.trim("chrome",.02,o=>Be((a-.05)*(1-2*o),1.9,-.85),2),t.box("paint",0,.99,r-.03,e-.05,.38,.045),t.box("metal",0,.8,.86,e-.04,.07,3.4),t.box("black",0,.62,.3,.8,.2,4.6),t.box("black",0,.47,i-.02,e-.12,.2,.1),Ae(t,"black",-1,i-.075,.68,.84,-.44,.44,0,.03,a);for(let o=0;o<5;o++)for(let l=0;l<3;l++)for(let c=0;c<(o<3?2:1);c++)t.box("crate",(l-1)*.51,1+c*.33,-.42+o*.6,.47,.31,.55);return ms(t,.44,i-.085,-1),ms(t,.6,r+.03,1),{body:t.merge(),wheel:fl(s,!0),wheels:dl(a-.14,n,[-1.62,1.28]),radius:n,length:5.1,width:e}}function E8(s){const t=$r(s),e=2.1,n=.42,i=-3.3,r=3.3,a=e/2;zf(t,i,1.86,e-.12,2.36,.52),t.add("white",pi({outline:[[-1.36,1],[-1.36,3.12],[r,3.12],[r,1]],width:e+.06,bevel:.035})),t.add("paint",pi({outline:[[i+.75,2.35],[i+1.55,2.96],[i+1.74,2.98],[i+1.74,2.35]],width:1.7,bevel:.1,bow:[.1,0]}));for(const o of[-1,1]){hi(t,"art",o,a+.036,1.28,2.86,-1.05,3),t.box("chrome",o*(a+.03),1.02,.97,.03,.07,4.6),Br(t,o,.78,.3,.86,.26,i-.05,-1),Br(t,o,.78,.36,.72,.16,r+.02,1);for(const l of[1.3,2.05,2.8])t.box("chrome",o*.98,l,r+.03,.14,.08,.05);t.trim("chrome",.016,l=>Be(o*.16,1.15+1.8*l,r+.05),2),t.box("metal",o*(a-.08),.62,.55,.05,.3,2.3)}return Ae(t,"art",1,r+.012,2.1,2.8,-.9,.9),t.box("black",0,.75,.9,.9,.3,5),t.box("black",0,.5,i-.02,e-.2,.26,.12),Ae(t,"black",-1,i-.08,.98,1.2,-.7,.7,0,.03,a),t.box("metal",0,.55,r-.04,e-.2,.12,.08),ms(t,.5,i-.09,-1),ms(t,.75,r+.03,1),{body:t.merge(),wheel:fl(s,!0),wheels:dl(a-.17,n,[-2.28,1.95]),radius:n,length:6.6,width:e}}function T8(s,t){if(s==="van")return w8(t);if(s==="bus")return b8(t);if(s==="porter")return S8(t);if(s==="truck")return E8(t);const e=M8(s==="taxi"?"sedan":s,t);if(s==="taxi"){const n=$r(t);n.box("black",0,1.475,.1,.62,.05,.26),Ae(n,"sign",-1,-.03,1.5,1.66,-.29,.29),Ae(n,"sign",1,.23,1.5,1.66,-.29,.29),n.box("white",0,1.58,.1,.62,.165,.245);for(const[i,r]of n.merge())e.body.set(i,r)}return{...e,length:4.6,width:1.86}}function kf(s,t){let e=0,n=0;const i=[];for(const[p,m]of s.body)p!=="halo"&&i.push({name:p,g:m});for(const p of s.wheels)for(const[m,g]of s.wheel)i.push({name:m,g,wheel:p,front:p.z<0});for(const{g:p}of i){const m=p.getAttribute("position").count;e+=m,n+=p.index?p.index.count:m}const r=new Float32Array(e*3),a=new Float32Array(e*3),o=new Float32Array(e*2),l=new Float32Array(e*3),c=new Float32Array(e*4),h=new Float32Array(e*4),u=new Uint32Array(n);let f=0,d=0;for(const{name:p,g:m,wheel:g,front:y}of i){const _=m.getAttribute("position"),x=m.getAttribute("normal"),w=m.getAttribute("uv"),S=t[p],A=_.count,T=!!g&&g.side<0;for(let M=0;M<A;M++){const R=f+M;let E=_.getX(M),P=_.getY(M),C=_.getZ(M),F=x.getX(M);g&&(E=E*g.side*Math.min(1.2,g.scale)+g.x,P=P*g.scale+g.y,C=C*g.scale+g.z,F*=g.side,h.set([g.x,g.y,g.z,y?2:1],4*R)),r.set([E,P,C],3*R),a.set([F,x.getY(M),x.getZ(M)],3*R),w&&o.set([w.getX(M),w.getY(M)],2*R),l.set(S.tone,3*R),c.set(S.look,4*R)}const b=m.index?m.index.count:A;for(let M=0;M<b;M+=3){const R=m.index?m.index.getX(M):M,E=m.index?m.index.getX(M+1):M+1,P=m.index?m.index.getX(M+2):M+2;u[d++]=f+R,u[d++]=f+(T?P:E),u[d++]=f+(T?E:P)}f+=A}const v=new ye;return v.setAttribute("position",new re(r,3)),v.setAttribute("normal",new re(a,3)),v.setAttribute("uv",new re(o,2)),v.setAttribute("aTone",new re(l,3)),v.setAttribute("aLook",new re(c,4)),v.setAttribute("aWheel",new re(h,4)),v.setIndex(new Kt(e>65535?u:new Uint16Array(u),1)),v}const Qh=new U(0,1,0);class tu{mesh;model;tone;light;board;motion;body;count=0;constructor(t,e,n,i){this.model=T8(t,e);const r=kf(this.model,Uf);this.tone=new He(new Float32Array(i*3),3),this.light=new He(new Float32Array(i*4),4),this.board=new He(new Float32Array(i*4),4),this.motion=new He(new Float32Array(i*2),2),this.body=new He(new Float32Array(i*3),3);for(const[a,o]of[["iTone",this.tone],["iLight",this.light],["iBoard",this.board],["iMotion",this.motion],["iBody",this.body]])o.setUsage(Vo),r.setAttribute(a,o);this.mesh=new hs(r,n,i),this.mesh.instanceMatrix.setUsage(Vo),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.name="vehicle-"+t,this.mesh.count=0}put(t,e,n,i,r,a,o,l,c=0,h=0,u=0){const f=this.count++;f>=this.mesh.instanceMatrix.count||(this.mesh.setMatrixAt(f,t),this.tone.setXYZ(f,e.r,e.g,e.b),this.light.setXYZW(f,+n.on,+n.brake,n.turn,+n.reverse),this.board.setXYZW(f,i,r,a,0),this.motion.setXY(f,o,l),this.body.setXYZ(f,c,h,u))}flush(){this.mesh.count=Math.min(this.count,this.mesh.instanceMatrix.count),this.mesh.visible=this.mesh.count>0,this.count=0;for(const t of[this.mesh.instanceMatrix,this.tone,this.light,this.board,this.motion,this.body])t.needsUpdate=!0}dispose(){this.mesh.geometry.dispose(),this.mesh.dispose()}}class A8{shadow;pool;n=0;m=0;constructor(t){const e=(i,r,a)=>{const o=new tn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-12,uniforms:{...Ht},vertexShader:"varying vec2 q; varying vec3 vWorld; void main(){ q = uv*2.-1.; vec4 w = modelMatrix*instanceMatrix*vec4(position,1.); vWorld = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec2 q;
${ss}
void main(){ ${r} }`}),l=new hs(i,o,t);return a&&(o.blending=Oo),l.frustumCulled=!1,l.count=0,l.renderOrder=a?4:3,l},n=new Ni(1,1).rotateX(-Math.PI/2);this.shadow=e(n,"vec2 d = max(abs(q)-vec2(.62,.80),0.)/vec2(.38,.20); float a = 1.-smoothstep(0.,1.,length(d)); gl_FragColor = vec4(0.,0.,0.,.86*a*a);",!1),this.shadow.name="contact-shadow",this.pool=e(n.clone().translate(0,0,-.5),`float z = q.y*.5+.5, w = mix(.42,1.,z); float s = exp(-q.x*q.x/(w*w)*3.4);
      float f = smoothstep(0.,.08,z)*pow(1.-z,1.6); gl_FragColor = vec4(vec3(1.,.93,.80)*s*f*uBeam.x*.0032*exp(-length(vWorld-cameraPosition)*.004),1.);`,!0),this.pool.name="headlight-pool"}put(t,e,n,i){const r=new ie().copy(t),a=new U(e*1.42,1,n*1.18);r.multiply(new ie().makeTranslation(0,.02,0)).scale(a),this.shadow.setMatrixAt(this.n++,r),i&&(r.copy(t).multiply(new ie().makeTranslation(0,.03,-n/2-.4)).scale(new U(7.4,1,26)),this.pool.setMatrixAt(this.m++,r))}flush(){this.shadow.count=this.n,this.pool.count=this.m,this.n=this.m=0,this.shadow.instanceMatrix.needsUpdate=this.pool.instanceMatrix.needsUpdate=!0}dispose(){for(const t of[this.shadow,this.pool])t.geometry.dispose(),t.material.dispose(),t.dispose()}}const eu=26;class R8{constructor(t,e){this.scene=t,this.detail=e,t.add(this.decals.shadow,this.decals.pool)}scene;detail;finish=Nf();batches=new Map;decals=new A8(eu+2);hero;heroKind;heroTone=new Wt;roll=0;matrix=new ie;tones=new Map;rolls=new WeakMap;beams=[];setCar(t,e){this.heroTone.setHex(e),this.heroKind!==t&&(this.hero&&(this.scene.remove(this.hero.mesh),this.hero.dispose()),this.hero=new tu(t,Math.max(.62,this.detail*1.6),this.finish.material,1),this.heroKind=t,this.scene.add(this.hero.mesh))}setLight(t,e){this.finish.setLight(t,e)}warm(){for(const t of["taxi","porter","sedan","hatch","suv","bus","truck","van"])this.batch(t)}get size(){return this.hero.model}batch(t){let e=this.batches.get(t);return e||(this.batches.set(t,e=new tu(t,this.detail,this.finish.material,eu)),this.scene.add(e.mesh)),e}drive(t,e,n,i,r){const{hero:a}=this;a&&(this.roll-=e.speed*n/a.model.radius,r&&a.put(t,this.heroTone,{on:i,brake:e.braking,turn:e.signal??0,reverse:e.speed<0},Es.playerPlate,Es.busSign,Es.busArt,this.roll,-e.steer*.38,e.pitch,e.roll,(gn(e.distance*.35,3)-.5)*.012*Math.min(1,Math.abs(e.speed)/20)),a.flush(),r&&this.decals.put(t,a.model.width,a.model.length,!1))}traffic(t,e,n,i){this.beams.length=0;for(const r of t.traffic.vehicles){if(r.gap<-130||r.gap>620)continue;const a=r.kind,o=this.batch(a),{position:l,forward:c,right:h}=ke(r.distance,r.direction<0),u=c.multiplyScalar(r.direction).applyAxisAngle(Qh,-r.yaw),f=(this.rolls.get(r)??r.phase)-r.speed*e/o.model.radius,d=n||i||df(r.distance);this.rolls.set(r,f),l.addScaledVector(h,r.offset),this.matrix.lookAt(l,u.clone().add(l),Qh),this.matrix.setPosition(l);let v=this.tones.get(r.color);v||this.tones.set(r.color,v=new Wt(r.color));const p=a==="bus"||a==="taxi"||a==="truck";if(o.put(this.matrix,v,{on:d,brake:r.braking,turn:0,reverse:!1},p?a==="taxi"?5:a==="bus"?4:6:Math.floor(r.phase*1.7)%4,a==="taxi"?Es.taxiSign:Es.busSign,a==="truck"?Es.truckArt:Es.busArt,f,0,r.braking&&r.speed>1?-.013:0,0,(gn(r.distance*.3,r.phase)-.5)*.014),this.decals.put(this.matrix,o.model.width,o.model.length,n),d&&Math.abs(r.gap)<170){const m=r.direction<0==r.gap>0;this.beams.push({position:l.clone().addScaledVector(u,m?2.4:-2.4).setY(l.y+.75),front:m,gap:r.gap})}}}flush(){for(const t of this.batches.values())t.flush();this.decals.flush()}dispose(){for(const t of[...this.batches.values(),this.hero])t&&(this.scene.remove(t.mesh),t.dispose());this.scene.remove(this.decals.shadow,this.decals.pool),this.decals.dispose(),this.finish.material.map?.dispose(),this.finish.material.dispose()}}const It=256,nu=(s,t)=>(s+512)*1024+t+512;function wc(s){let t=1e9,e=1e9,n=-1e9,i=-1e9;for(let r=0;r<s.length;r+=2)t=Math.min(t,s[r]),n=Math.max(n,s[r]),e=Math.min(e,s[r+1]),i=Math.max(i,s[r+1]);return[t,e,n,i]}class C8{houses=new Map;lanes=new Map;patches=new Map;constructor(t){const e=(n,i,[r,a,o,l],c)=>{for(let h=Math.floor((r-c)/It);h<=Math.floor((o+c)/It);h++)for(let u=Math.floor((a-c)/It);u<=Math.floor((l+c)/It);u++){const f=nu(h,u),d=n.get(f);d?d.push(i):n.set(f,[i])}};for(const n of t.houses)e(this.houses,n,[n.x-n.radius,n.z-n.radius,n.x+n.radius,n.z+n.radius],4);for(const n of t.lanes)e(this.lanes,n,wc(n.points),n.width/2+2);for(const n of t.patches)e(this.patches,n,wc(n.ring),1)}at(t,e,n){return t.get(nu(Math.floor(e/It),Math.floor(n/It)))??[]}}const iu={0:["112,112,114",.92],1:["112,138,82",.9],2:["176,128,98",.9],3:["190,172,142",.55],4:["210,214,210",.4],5:["120,132,84",.4],6:["110,146,74",.75],7:["222,206,170",.95],8:["122,150,84",.55],9:["178,170,160",.9],10:["168,96,76",.9],11:["134,142,96",.4],12:["150,144,134",.7],13:["208,194,160",.8],14:["124,142,92",.25]},ji=(s,t,e)=>{s.beginPath(),s.moveTo(t[0],t[1]);for(let n=2;n<t.length;n+=2)s.lineTo(t[n],t[n+1]);e&&s.closePath()},Ls=It/2;function P8(s,t,e,n,i,r,a,o){const l=document.createElement("canvas");l.width=l.height=r;const c=l.getContext("2d"),h=document.createElement("canvas");h.width=h.height=Ls;const u=h.getContext("2d",{willReadFrequently:!0});for(const[x,w]of[[c,r],[u,Ls]])x.scale(w/It,w/It),x.translate(-n,-i),x.lineJoin=x.lineCap="round";const f=n+1,d=i+1,v=a==="winter",p=(x,w,S=!1)=>{ji(u,x,S),S&&u.fill(),w&&(u.lineWidth=w,u.stroke())};u.fillStyle=u.strokeStyle="#fff";for(const{kind:x,ring:w}of s.at(s.patches,f,d)){const[S,A]=iu[x]??iu[3];ji(c,w,!0),c.fillStyle=`rgba(${S},${A})`,c.fill(),(x===1||x===10)&&(c.strokeStyle="rgba(236,236,226,.75)",c.lineWidth=.55,c.stroke()),x!==5&&x!==14&&x!==8&&x!==11&&p(w,0,!0),x===0&&I8(c,w)}for(const x of s.at(s.houses,f,d)){const w=x.kind===le.Greenhouse?.4:x.kind===le.House||x.kind===le.Barn?2.4:5;ji(c,x.ring,!0),c.lineWidth=w*2,c.strokeStyle=x.kind===le.Factory?"rgba(142,140,136,.62)":"rgba(150,144,134,.6)",c.stroke(),c.lineWidth=1.5,c.strokeStyle="rgba(70,66,60,.55)",c.stroke(),p(x.ring,w*1.3,!0)}const m=s.at(s.lanes,f,d).filter(x=>!x.tunnel);for(const x of m)x.kind>9&&x.kind!==15||(ji(c,x.points,!1),c.lineWidth=x.width+(x.kind<6?2.6:1.7),c.strokeStyle=x.kind===15?"rgba(128,120,110,.95)":x.kind<6?"rgba(150,146,138,.8)":"rgba(140,130,110,.5)",c.stroke(),p(x.points,x.width+1.8));for(const x of m){ji(c,x.points,!1),c.lineWidth=x.width;const w=Math.round(Xt(x.points[0],x.points[1])*16);x.kind<9?c.strokeStyle=`rgb(${92+w},${93+w},${96+w})`:x.kind===9?c.strokeStyle=Xt(x.points[1],7)>.45?"rgba(178,172,160,.92)":"rgba(158,138,108,.85)":x.kind===12?c.strokeStyle="rgba(124,92,84,.95)":x.kind===15?(c.strokeStyle="rgba(92,82,74,1)",c.setLineDash([.35,.35]),c.lineCap="butt",c.lineWidth=2.6):c.strokeStyle="rgba(168,150,122,.8)",c.stroke(),c.setLineDash([]),c.lineCap="round",x.kind>8&&p(x.points,x.width+.6)}for(const x of m)if(!(x.kind>5||x.width<5.5)){if(ji(c,x.points,!1),c.lineCap="butt",c.lineWidth=.34,c.strokeStyle="rgba(214,170,62,.95)",c.stroke(),x.width>8){c.lineWidth=x.width-.8,c.strokeStyle="rgba(235,235,228,.8)",c.globalCompositeOperation="source-over";for(const w of[-1,1])D8(c,x.points,w*(x.width/2-.45),.28)}c.lineCap="round"}if(e.length)for(const[x,w]of L8(e,t.length)){const S=t.at(x);if(S.span)continue;const A=[];for(let b=x;b<=w;b+=4){const M=t.points[b%t.length];A.push(M.x,M.z)}if(A.length<4)continue;ji(c,A,!1);const T=us(S.style);c.lineWidth=2*S.half+(T?9:5.4),c.strokeStyle=T?"rgba(150,146,138,.7)":v?"rgba(150,138,116,.5)":"rgba(146,132,104,.5)",c.stroke(),p(A,2*S.half+(T?8.6:3.2))}const g=u.getImageData(0,0,Ls,Ls).data,y=new Uint8Array(Ls*Ls);for(let x=0;x<y.length;x++)y[x]=g[4*x+3]>40?0:1;const _=new Na(l);return _.premultiplyAlpha=!0,_.flipY=!1,_.minFilter=on,_.magFilter=ge,_.anisotropy=o,{texture:_,soil:y}}function L8(s,t){const e=[];for(const n of s){const i=e[e.length-1];i&&n-i[1]<=8&&n-i[0]<60?i[1]=n:e.push([i&&n-i[1]<=8?i[1]:n,n])}for(const n of e)n[1]=Math.min(n[1]+4,n[0]+t);return e}function D8(s,t,e,n){s.beginPath();for(let i=0;i<t.length;i+=2){const r=Math.max(0,i-2),a=Math.min(t.length-2,i+2),o=t[a]-t[r],l=t[a+1]-t[r+1],c=Math.hypot(o,l)||1;s.lineTo(t[i]-l/c*e,t[i+1]+o/c*e)}s.lineWidth=n,s.stroke()}function I8(s,t){let e=0,n=1,i=0;for(let f=0;f<t.length;f+=2){const d=(f+2)%t.length,v=t[d]-t[f],p=t[d+1]-t[f+1],m=Math.hypot(v,p);m>e&&(e=m,n=v/m,i=p/m)}const[r,a,o,l]=wc(t),c=(r+o)/2,h=(a+l)/2,u=Math.hypot(o-r,l-a)/2;s.save(),ji(s,t,!0),s.clip(),s.strokeStyle="rgba(232,232,224,.8)",s.lineWidth=.2,s.beginPath();for(let f=-u+3;f<u;f+=16)for(let d=-u;d<u;d+=2.5){const v=c+n*d-i*f,p=h+i*d+n*f;s.moveTo(v,p),s.lineTo(v-i*5,p+n*5)}s.stroke(),s.restore()}const _e=512,Cn=1.5;class U8{constructor(t,e,n,i){this.highway=t,this.ground=n,this.texture.minFilter=this.texture.magFilter=ge,this.texture.generateMipmaps=!1;for(const[a,o,l]of e.pack.route.spans)if(l==="tunnel"||l==="pass")for(let c=a+1;c<o;c+=3){const h=e.points[c%e.length];this.tunnels.push({x:h.x,y:h.y,z:h.z,reach:e.at(c).half+1.4,power:Math.min(1,.45+Math.min(c-a,o-c)/40),kind:0})}const r=new Set;for(let a=0;a<e.length;a+=60){const o=e.points[a];for(const l of[-60,60])for(const c of[-60,60])for(const h of i.at(i.houses,o.x+l,o.z+c))r.has(h)||Math.floor(h.x/It)!==Math.floor((o.x+l)/It)||(r.add(h),!(h.kind!==le.Shop&&h.kind!==le.Hotel&&h.kind!==le.Office)&&this.shops.push({x:h.x,y:0,z:h.z,reach:h.radius+11,power:1,kind:1}))}Ht.uLocal.value=this.texture}highway;ground;data=new Uint8Array(_e*_e*4);lamp=new Float32Array(_e*_e);shop=new Float32Array(_e*_e);cover=new Float32Array(_e*_e);level=new Float32Array(_e*_e);weight=new Float32Array(_e*_e);texture=new $s(this.data,_e,_e,dn,Sn);at=new U(1e9,0,0);shops=[];tunnels=[];lit=!1;set(t){this.lit=t,this.at.x=1e9}update(t,e){const n=t.x+e.x*130,i=t.z+e.z*130;Math.hypot(n-this.at.x,i-this.at.z)<60||(this.at.set(n,t.y,i),this.paint())}splat(t,e,n){const i=(t.x-e)/Cn-.5,r=(t.z-n)/Cn-.5,a=t.reach/Cn;if(i<-a||r<-a||i>_e+a||r>_e+a)return;const o=t.kind?this.shop:this.lamp,l=Math.max(0,Math.ceil(i-a)),c=Math.min(_e-1,Math.floor(i+a)),h=Math.max(0,Math.ceil(r-a)),u=Math.min(_e-1,Math.floor(r+a));for(let f=h;f<=u;f++)for(let d=l;d<=c;d++){const v=((d-i)**2+(f-r)**2)/(a*a);if(v>=1)continue;const p=f*_e+d,m=t.power*(1-v)**2/(1+5.5*v)**1.4;o[p]+=m,this.level[p]+=t.y*m,this.weight[p]+=m}}paint(){const{x:t,y:e,z:n}=this.at,i=Math.round((t-_e*Cn/2)/Cn)*Cn,r=Math.round((n-_e*Cn/2)/Cn)*Cn;for(const l of[this.lamp,this.shop,this.cover,this.level,this.weight])l.fill(0);if(this.lit){for(const l of this.highway.lamps)this.splat({x:l.x,y:l.y-9,z:l.z,reach:25,power:1,kind:0},i,r);for(const l of this.shops)Math.abs(l.x-t)>420||Math.abs(l.z-n)>420||(l.y||=this.ground.height(l.x,l.z),this.splat(l,i,r))}for(const l of this.tunnels){const c=(l.x-i)/Cn-.5,h=(l.z-r)/Cn-.5,u=l.reach/Cn;if(!(c<-u||h<-u||c>_e+u||h>_e+u))for(let f=Math.max(0,Math.ceil(h-u));f<=Math.min(_e-1,h+u);f++)for(let d=Math.max(0,Math.ceil(c-u));d<=Math.min(_e-1,c+u);d++){if((d-c)**2+(f-h)**2>u*u)continue;const v=f*_e+d;this.cover[v]||(this.level[v]=0,this.weight[v]=0,this.lamp[v]=0,this.shop[v]=0),this.cover[v]=Math.max(this.cover[v],l.power),this.level[v]+=l.y,this.weight[v]+=1}}const{data:a}=this,o=e-64;for(let l=0;l<_e*_e;l++)a[4*l]=Math.min(255,Math.sqrt(this.lamp[l]*.5)*255),a[4*l+1]=Math.min(255,Math.sqrt(this.shop[l]*.4)*255),a[4*l+2]=this.cover[l]*255,a[4*l+3]=this.weight[l]?Math.min(255,Math.max(0,(this.level[l]/this.weight[l]-o)*2)):128;this.texture.needsUpdate=!0,Ht.uLocalBox.value.set(i,r,1/(_e*Cn),o)}dispose(){this.texture.dispose(),Ht.uLocalBox.value.set(0,0,0,0)}}class N8{constructor(t,e){this.count=e;const n=new al,i=new Float32Array(e*4),r=mf(77);for(let a=0;a<i.length;a++)i[a]=r();n.setAttribute("position",new Kt(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute("seed",new He(i,4)),this.mesh=new be(n,new tn({transparent:!0,depthWrite:!1,uniforms:{...Ht,uDrift:{value:this.drift},uFall:{value:new U},uSnow:{value:0},uBox:{value:new U(26,14,26)},uStrength:{value:1}},vertexShader:`
          attribute vec4 seed;
          uniform vec3 uDrift, uFall, uBox;
          uniform float uSnow, uTime;
          varying vec2 q; varying vec3 vWorld; varying float vFade;
          void main(){
            q = vec2(position.x,position.y);
            vec3 p = seed.xyz*uBox+uDrift*(uSnow>.5?.75+.5*seed.w:.9+.2*seed.w);
            if (uSnow>.5) p += vec3(sin(uTime*(.7+seed.w)+seed.x*40.),0.,cos(uTime*(.6+seed.y)+seed.z*40.))*.32;
            p = mod(p-cameraPosition+uBox*.5,uBox)-uBox*.5+cameraPosition;
            vec3 toEye = normalize(cameraPosition-p);
            vec3 w;
            float near = length(cameraPosition-p);
            if (uSnow>.5){
              // Flakes smear into short dashes at speed.
              vec3 along = uFall*.010, s = normalize(cross(toEye,vec3(0.,1.,0.))), u = cross(s,toEye);
              float r = .008+.011*seed.w;
              w = p+s*position.x*r+(u*(position.y*2.-1.))*r+along*(position.y-.5);
            } else {
              vec3 along = uFall*.021;
              vec3 s = normalize(cross(along,toEye));
              w = p+s*position.x*.0022*(1.+near*.10)+along*(position.y-.5);
            }
            vFade = smoothstep(.5,1.5,near)*(1.-smoothstep(uBox.x*.36,uBox.x*.5,near));
            vWorld = w;
            gl_Position = projectionMatrix*viewMatrix*vec4(w,1.);
          }`,fragmentShader:`
          varying vec2 q; varying float vFade;
          uniform float uSnow, uStrength;
          ${ss}
          void main(){
            vec3 lit = uMist*(uSnow>.5?3.1:2.1)+uLamp*.10*localLight(vWorld).x+headlight(vWorld)*(uSnow>.5?.10:.045);
            float shape = uSnow>.5 ? smoothstep(1.,.15,length(vec2(q.x,q.y*2.-1.))) : (1.-q.x*q.x)*smoothstep(0.,.25,q.y)*smoothstep(1.,.6,q.y);
            gl_FragColor = vec4(lit,shape*vFade*uStrength*(1.-uInside));
          }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,this.mesh.name="precipitation",this.mesh.visible=!1,t.add(this.mesh)}count;mesh;drift=new U;velocity=new U;last=new U;seen=!1;set(t){const{uniforms:e}=this.mesh.material;this.mesh.visible=!!t,e.uSnow.value=t==="snow"?1:0,e.uStrength.value=t==="snow"?1:.42,e.uBox.value.set(...t==="snow"?[22,13,22]:[28,15,28]),this.mesh.geometry.instanceCount=t==="snow"?Math.round(this.count*.8):this.count,this.seen=!1}update(t,e){if(!this.mesh.visible)return;const n=this.mesh.material.uniforms.uSnow.value>.5,i=this.velocity.set(n?.9:1.6,n?-1.3:-9.2,n?.5:.7),r=new U;this.seen&&e>0&&r.copy(t.position).sub(this.last).divideScalar(e),r.length()>90&&r.set(0,0,0),this.last.copy(t.position),this.seen=!0,this.drift.addScaledVector(i,e),this.mesh.material.uniforms.uFall.value.copy(i).sub(r)}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}class bc{a=[];b=[];r=[];i=[];get empty(){return!this.i.length}add(t,e,n,i,r=8){let a=t;for(let o=1;o<=r;o++){const l=o/r,c=[t[0]+(e[0]-t[0])*l,t[1]+(e[1]-t[1])*l-4*n*l*(1-l),t[2]+(e[2]-t[2])*l],h=this.r.length/2;for(const[u,f]of[[0,-1],[0,1],[1,1],[1,-1]])this.a.push(...a,u),this.b.push(...c),this.r.push(i,f);this.i.push(h,h+1,h+2,h,h+2,h+3),a=c}}mesh(t){const e=new ye;e.setAttribute("position",new Kt(new Float32Array(this.a.filter((i,r)=>r%4!==3)),3)),e.setAttribute("aFrom",new Kt(new Float32Array(this.a),4)),e.setAttribute("aTo",new Kt(new Float32Array(this.b),3)),e.setAttribute("aSize",new Kt(new Float32Array(this.r),2)),e.setIndex(this.i),e.computeBoundingSphere();const n=new be(e,t);return n.renderOrder=4,n.name="wires",n.matrixAutoUpdate=!1,n}}const Of={value:new Mt(1280,720)},Bf=()=>new tn({transparent:!0,depthWrite:!1,uniforms:{...Ht,uScreen:Of},vertexShader:`
      attribute vec4 aFrom; attribute vec3 aTo; attribute vec2 aSize;
      uniform vec2 uScreen; varying float vAlpha; varying vec3 vWorld;
      void main(){
        vec4 a = projectionMatrix*viewMatrix*vec4(aFrom.xyz,1.), b = projectionMatrix*viewMatrix*vec4(aTo,1.);
        vec4 c = mix(a,b,aFrom.w);
        vec2 d = (b.xy/max(b.w,.01)-a.xy/max(a.w,.01))*uScreen;
        vec2 n = normalize(vec2(-d.y,d.x)+1e-5);
        float px = aSize.x*projectionMatrix[1][1]*uScreen.y/max(c.w,.1);
        float wide = max(px,1.15);
        vAlpha = clamp(px/wide,.0,1.)*.92;
        if (a.w<.1||b.w<.1) vAlpha = 0.;
        c.xy += n*aSize.y*wide/uScreen*c.w;
        vWorld = mix(aFrom.xyz,aTo,aFrom.w);
        gl_Position = c;
      }`,fragmentShader:`varying float vAlpha;
${ss}
void main(){ gl_FragColor = vec4(aerial(uMist*.05,vWorld),vAlpha); }`});var Qi=(s=>(s[s.Oak=0]="Oak",s[s.Ash=1]="Ash",s[s.Spruce=2]="Spruce",s[s.Aspen=3]="Aspen",s[s.RedPine=4]="RedPine",s[s.Blossom=5]="Blossom",s[s.CherryLeaf=6]="CherryLeaf",s[s.Willow=7]="Willow",s[s.Grass=8]="Grass",s[s.Twigs=9]="Twigs",s[s.SilverGrass=10]="SilverGrass",s[s.Flowers=11]="Flowers",s[s.PineBark=12]="PineBark",s[s.OakBark=13]="OakBark",s[s.Ginkgo=14]="Ginkgo",s[s.Apple=15]="Apple",s))(Qi||{});const li={redpine:{leaf:4,bark:12,form:"umbrella",width:.62,bole:.42,clumps:13,cards:22,spray:.17,trunk:.019,lean:.075,seed:11,evergreen:!0,barkTone:[1.25,.95,.8],height:[9,17]},redpine2:{leaf:4,bark:12,form:"umbrella",width:.5,bole:.5,clumps:11,cards:22,spray:.16,trunk:.017,lean:.11,seed:23,evergreen:!0,barkTone:[1.25,.95,.8],height:[10,19]},whitepine:{leaf:2,bark:13,form:"whorled",width:.44,bole:.1,clumps:17,cards:9,spray:.17,trunk:.017,lean:.01,seed:31,evergreen:!0,height:[9,18]},whitepine2:{leaf:2,bark:13,form:"whorled",width:.36,bole:.16,clumps:18,cards:8,spray:.15,trunk:.015,lean:.015,seed:37,evergreen:!0,height:[11,21]},oak:{leaf:0,bark:13,form:"spreading",width:.78,bole:.26,clumps:15,cards:24,spray:.2,trunk:.021,lean:.05,seed:41,height:[8,15]},oak2:{leaf:0,bark:13,form:"spreading",width:.6,bole:.34,clumps:13,cards:24,spray:.19,trunk:.018,lean:.07,seed:43,height:[9,17]},ash:{leaf:1,bark:13,form:"spreading",width:.62,bole:.3,clumps:14,cards:25,spray:.2,trunk:.017,lean:.06,seed:53,height:[9,18]},ash2:{leaf:3,bark:13,form:"spreading",width:.54,bole:.28,clumps:13,cards:27,spray:.2,trunk:.016,lean:.05,seed:59,height:[8,16]},cherry:{leaf:6,bark:13,form:"spreading",width:1.06,bole:.23,clumps:17,cards:26,spray:.22,trunk:.026,lean:.06,seed:61,barkTone:[.62,.5,.46],height:[6,9.5]},ginkgo:{leaf:14,bark:13,form:"cone",width:.46,bole:.2,clumps:16,cards:23,spray:.17,trunk:.019,lean:.01,seed:71,height:[8,14]},zelkova:{leaf:3,bark:13,form:"spreading",width:.88,bole:.27,clumps:17,cards:26,spray:.18,trunk:.022,lean:.02,seed:73,barkTone:[.95,.9,.86],height:[7.5,12]},willow:{leaf:7,bark:13,form:"weeping",width:.92,bole:.3,clumps:15,cards:20,spray:.4,trunk:.026,lean:.07,seed:83,height:[8,13]},apple:{leaf:15,bark:13,form:"spreading",width:.98,bole:.24,clumps:10,cards:21,spray:.27,trunk:.027,lean:.04,seed:97,height:[2.7,3.5]},bush:{leaf:1,bark:13,form:"shrub",width:1.35,bole:.02,clumps:7,cards:17,spray:.52,trunk:.02,lean:0,seed:101,height:[.9,1.9]}},Zi=Object.keys(li),Hn=(s,t,e=1)=>[s[0]+t[0]*e,s[1]+t[1]*e,s[2]+t[2]*e],Vf=s=>Math.hypot(s[0],s[1],s[2]),qi=s=>{const t=Vf(s)||1;return[s[0]/t,s[1]/t,s[2]/t]},la=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]];function F8(s,t,e,n=1){const i=li[s],r=mf(i.seed),a=(C,F)=>C+(F-C)*r(),o=[],l=[],c=[],h=[],u=[],f=t&&!i.evergreen,d=f?9:e??i.leaf,v=i.bole,p=[0,(1+v)/2,0],m=[i.width/2,(1-v)/2,i.width/2],g=(C,F,D,O,k,X,q,it,et)=>{o.push(...C),l.push(...F);const lt=k%4,vt=Math.floor(k/4),ht=.004;return c.push((lt+ht+D*(1-2*ht))/4,(vt+1-ht-O*(1-2*ht))/4),h.push(X,q?0:1,it,et),o.length/3-1},y=(C,F,D,O,k)=>{let X=-1;for(let q=0;q<C.length;q++){const it=C[Math.max(0,q-1)],et=C[Math.min(C.length-1,q+1)],lt=qi(Hn(et,it,-1));let vt=la(lt,[.3,.1,1]);Vf(vt)<.05&&(vt=la(lt,[1,0,0])),vt=qi(vt);const ht=la(lt,vt),j=q/(C.length-1),rt=F+(D-F)*Math.pow(j,.8),pt=o.length/3;for(let xt=0;xt<=O;xt++){const bt=xt/O*Math.PI*2,Ut=Hn([vt[0]*Math.cos(bt),vt[1]*Math.cos(bt),vt[2]*Math.cos(bt)],ht,Math.sin(bt));g(Hn(C[q],Ut,rt),Ut,xt/O*.96+.02,q%2?.98:.02,i.bark,k,!0,C[q][1]*.25,.5)}if(q)for(let xt=0;xt<O;xt++){const bt=X+xt,Ut=pt+xt;u.push(bt,Ut,bt+1,bt+1,Ut,Ut+1)}X=pt}},_=C=>{const F=[(C[0]-p[0])/m[0],(C[1]-p[1])/m[1]+.25,(C[2]-p[2])/m[2]];return qi(F)},x=C=>{const F=Math.hypot((C[0]-p[0])/m[0],(C[1]-p[1])/m[1],(C[2]-p[2])/m[2]);return Math.min(1,Math.max(0,(F-.25)/.7))},w=(C,F,D,O=0)=>{const k=qi([F[0],F[1]-O,F[2]]);let X=qi(la(k,[a(-1,1),a(-1,1),a(-1,1)]));isFinite(X[0])||(X=[1,0,0]);const q=r(),it=D*.5,et=Hn(C,k,D),lt=qi(la(X,k)),vt=Hn(et,lt,D*a(-.12,.12)),ht=(rt,pt,xt,bt,Ut)=>{const te=Hn(rt,X,pt*it),V=_(te),ut=qi([V[0]+k[0]*.35,V[1]+k[1]*.35+.12,V[2]+k[2]*.35]),ft=.34+.66*Math.pow(x(te),.8);return g(te,ut,xt,bt,d,ft*(.86+.14*Ut),!1,.55+.45*Ut,q)},j=ht(C,-1,0,0,0);ht(C,1,1,0,0),ht(vt,1,1,1,1),ht(vt,-1,0,1,1),u.push(j,j+1,j+2,j,j+2,j+3)},S=[],A=r()*6.283,T=i.form==="whorled"||i.form==="cone"?.97:v+(1-v)*.55,b=i.form==="umbrella"?9:7;for(let C=0;C<=b;C++){const F=C/b,D=i.lean*Math.sin(F*3.4+.4)*(.35+F);S.push([Math.cos(A)*D+a(-1,1)*i.lean*.12*F,F*T,Math.sin(A)*D+a(-1,1)*i.lean*.12*F])}S[0]=[0,-.05,0],i.form!=="shrub"&&y(S,i.trunk*1.12,i.trunk*(i.form==="whorled"?.12:.42),8,.86);const M=C=>{const F=Math.min(.999,Math.max(0,C/T))*b,D=Math.floor(F),O=F-D;return Hn([S[D][0]*(1-O),S[D][1]*(1-O),S[D][2]*(1-O)],S[D+1],O)};if(i.form==="whorled"){const C=Math.round(i.clumps*n);for(let F=0;F<C;F++){const D=F/(C-1),O=v+(.965-v)*Math.pow(D,.92),k=m[0]*(1-D*.93)*a(.86,1.08)*(D<.12?.72+D*2.3:1),X=Math.round(5+2*(1-D)),q=M(O),it=a(0,6.28);for(let et=0;et<X;et++){const lt=it+et/X*Math.PI*2+a(-.2,.2),vt=.12-.42*D,ht=[Math.cos(lt),-vt,Math.sin(lt)],j=Hn(q,ht,k);D<.85&&y([q,Hn(q,ht,k*.55),j],i.trunk*.22*(1-D*.7),.0012,4,.6);const rt=Math.max(2,Math.round(i.cards/3*(1-D*.45)));for(let pt=0;pt<rt;pt++){const xt=(pt+.55)/rt,bt=Hn(q,ht,k*xt*.86),Ut=(pt%2?1:-1)*a(.35,.95)*(1-xt*.6),te=[Math.cos(lt+Ut),-vt*.6+a(-.05,.28),Math.sin(lt+Ut)];w(bt,te,i.spray*(.72+.4*(1-D))*a(.85,1.15))}}}for(let F=0;F<5;F++)w(M(.9+F*.012),[a(-.4,.4),1,a(-.4,.4)],i.spray*.75)}else{const C=Math.round(i.clumps*(n<1?.8:1)),F=Math.round(i.cards*n);for(let D=0;D<C;D++){const O=(D+.5)/C,k=D*2.39996+a(-.3,.3);let X,q,it=1;if(i.form==="cone"){const et=v+.06+(.9-v)*O,lt=m[0]*(1.02-O*.86);X=[Math.cos(k)*lt*a(.45,.72),et,Math.sin(k)*lt*a(.45,.72)],q=.115*(1.2-O*.45)}else if(i.form==="umbrella"){const et=v+.05+(.93-v)*Math.pow(O,.8),lt=m[0]*Math.sin(Math.PI*(.22+.62*O))*a(.55,.95);X=[Math.cos(k)*lt,et,Math.sin(k)*lt],q=.125*a(.85,1.2),it=.5}else if(i.form==="shrub")X=[Math.cos(k)*m[0]*Math.sqrt(O)*.7,.3+a(0,.28),Math.sin(k)*m[0]*Math.sqrt(O)*.7],q=.24;else{const et=1-1.55*O,lt=Math.sqrt(Math.max(.05,1-et*et)),vt=a(.6,.8);X=[Math.cos(k)*m[0]*lt*vt,p[1]+m[1]*et*.78,Math.sin(k)*m[2]*lt*vt],q=(i.width*.19+.02)*a(.85,1.2)}if(i.form!=="shrub"){const et=M(i.form==="cone"?X[1]-.1:Math.min(T*.97,Math.max(v*.82,X[1]-a(.12,.3)))),lt=[et[0]*.45+X[0]*.55,(et[1]+X[1])/2-(i.form==="umbrella"?-.01:.02),et[2]*.45+X[2]*.55];y([et,lt,X],i.trunk*a(.34,.5),.003,5,.66)}for(let et=0;et<F;et++){const lt=1-2*(et+.5)/F,vt=et*2.39996+D,ht=Math.sqrt(1-lt*lt);let j=[Math.cos(vt)*ht,lt,Math.sin(vt)*ht];const rt=_(X);j=qi([j[0]+rt[0]*.55,j[1]*it+rt[1]*.3+(i.form==="weeping"?-.1:.22),j[2]+rt[2]*.55]);const pt=Hn(X,j,q*a(.05,.55));i.form==="weeping"?w(Hn(pt,[j[0],.4,j[2]],q*.7),[j[0]*.28,-1,j[2]*.28],i.spray*a(.7,1.15)):w(pt,j,i.spray*a(.78,1.16))}}}const R=new ye,E=new Int8Array(l.length/3*4),P=new Uint8Array(h.length);for(let C=0;C<l.length/3;C++)for(let F=0;F<3;F++)E[4*C+F]=l[3*C+F]*127;for(let C=0;C<h.length;C++)P[C]=Math.min(255,Math.max(0,h[C]*255));return R.setAttribute("position",new Kt(new Float32Array(o),3)),R.setAttribute("normal",new Kt(E,4,!0)),R.setAttribute("uv",new Kt(new Float32Array(c),2)),R.setAttribute("trait",new Kt(P,4,!0)),R.setIndex(u),R.boundingSphere=new ri(new U(0,.5,0),.5+i.width/2),R}const Li=8,To=8,Ao={spring:{any:[[.105,.17,.028,.85],[.13,.185,.03,.85],[.08,.14,.026,.85]],oak:[[.13,.16,.036,.85],[.155,.17,.045,.85]],cherry:[[1,1,1,0]],apple:[[1,1,1,0]]},summer:{any:[[.04,.082,.017,.8],[.051,.096,.02,.8],[.032,.068,.016,.8],[.06,.1,.022,.75]],apple:[[.05,.085,.022,.8]]},autumn:{any:[[.3,.13,.022,.9],[.36,.2,.026,.9],[.19,.15,.03,.85],[.11,.12,.028,.8]],oak:[[.23,.095,.026,.92],[.19,.11,.03,.9],[.29,.135,.028,.92],[.12,.115,.032,.85]],oak2:[[.32,.072,.02,.92],[.25,.115,.028,.92],[.15,.12,.03,.88]],ash:[[.38,.26,.03,.92],[.28,.21,.035,.9],[.16,.16,.032,.85]],cherry:[[.4,.095,.022,.92],[.36,.15,.024,.9],[.29,.058,.02,.92]],ginkgo:[[.56,.36,.024,.95],[.5,.33,.028,.95]],zelkova:[[.36,.14,.026,.92],[.3,.085,.022,.92],[.4,.23,.03,.92]],willow:[[.2,.19,.036,.8]],apple:[[1,1,1,0]],bush:[[.27,.085,.026,.9],[.18,.14,.034,.85],[.1,.105,.028,.8]]},winter:{any:[[1,1,1,0]]}},z8={},k8=s=>s.map(([t,e,n,i])=>{const r=.3*t+.59*e+.11*n,a=i?.2:0;return[(t+(r-t)*a)*.9,(e+(r-e)*a)*.9,(n+(r-n)*a)*.9,i]}),su=[[.03,.052,.018,.75],[.038,.06,.02,.75],[.026,.044,.017,.75]],ru=(s,t)=>t==="spring"&&(s==="cherry"||s==="apple")?Qi.Blossom:t!=="autumn"&&s==="apple"?Qi.CherryLeaf:void 0,O8=[.177,.157,.145,.358,.062,.611,.074,.114,.074,.08,.129,.143,.087,.085,.162,.07];let B8;function V8(s,t){return B8??=new Fa().loadAsync(s+"plants.webp").then(e=>(e.colorSpace=Qe,e.flipY=!1,e.minFilter=on,e.anisotropy=Math.min(4,t),e))}const au=`
  vec3 season(vec3 c, vec4 tint, float leaf, float luma){
    float l = dot(c,vec3(.3,.59,.11));
    return mix(c,tint.rgb*l/luma,tint.a*leaf);
  }
`;function H8(s,t,e,n,i,r){const o=new an(i*3,r*3,{count:2,type:Sn,minFilter:ge,magFilter:ge}),l=new an(i*Li,r*e.length,{count:2,type:Sn,minFilter:on,magFilter:ge,depthBuffer:!1}),c=new t0(-.5,.5,1,0,.01,6),h=new Go,u=new oc({glslVersion:Sa,side:Ge,blending:gi,uniforms:{map:{value:t},uBark:{value:new U(1,1,1)}},vertexShader:`
        in vec3 position; in vec3 normal; in vec2 uv; in vec4 trait;
        uniform mat4 projectionMatrix, viewMatrix;
        out vec2 vUv; out vec3 vN; out vec4 vTrait;
        void main(){ vUv=uv; vN=normal; vTrait=trait; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`
        precision highp float;
        in vec2 vUv; in vec3 vN; in vec4 vTrait;
        uniform sampler2D map; uniform vec3 uBark;
        layout(location=0) out vec4 color; layout(location=1) out vec4 bump;
        void main(){
          vec4 c = textureLod(map,vUv,1.);
          if (c.a<.4) discard;
          vec3 k = c.rgb*mix(uBark,vec3(1.),vTrait.g)*vTrait.r*(.82+.36*vTrait.a);
          color = vec4(pow(clamp(k,0.,1.),vec3(1./2.2)),1.);
          bump = vec4(normalize(vN)*.5+.5,vTrait.g);
        }`}),f=new oc({glslVersion:Sa,depthTest:!1,depthWrite:!1,blending:gi,uniforms:{a:{value:o.textures[0]},b:{value:o.textures[1]},px:{value:[1/(i*3),1/(r*3)]},fill:{value:new Wt}},vertexShader:"in vec3 position; out vec2 uv; void main(){ uv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`
        precision highp float;
        in vec2 uv; uniform sampler2D a, b; uniform vec2 px; uniform vec3 fill;
        layout(location=0) out vec4 color; layout(location=1) out vec4 bump;
        void main(){
          vec3 c=vec3(0.); vec4 n=vec4(0.); float w=0.;
          for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){
            vec2 p=uv+vec2(x,y)*px; vec4 s=textureLod(a,p,0.);
            c+=s.rgb*s.a; n+=textureLod(b,p,0.)*s.a; w+=s.a;
          }
          color = vec4(w>0.?c/w:fill,w/9.);
          bump = w>0.?n/w:vec4(.5,1.,.5,1.);
        }`}),d=new be(new ye().setAttribute("position",new re([-1,-1,0,3,-1,0,-1,3,0],3)),f),v=new be(void 0,u),p=new Go,m=s.getClearColor(new Wt),g=s.getClearAlpha();d.frustumCulled=v.frustumCulled=!1,h.add(v),p.add(d);for(const y of l.textures)y.generateMipmaps=!1;return s.setClearColor(0,0),e.forEach((y,_)=>{const x=Zi[_],{barkTone:w}=li[x],{x:S,y:A}=n[_];v.geometry=y,u.uniforms.uBark.value.set(...w??[1,1,1]),f.uniforms.fill.value.setRGB(.34,.4,.2),c.left=-S/2,c.right=S/2,c.bottom=0,c.top=A,c.updateProjectionMatrix();for(let T=0;T<Li;T++){const b=T/Li*Math.PI*2;if(c.position.set(Math.cos(b)*3,0,Math.sin(b)*3),c.lookAt(0,0,0),s.setRenderTarget(o),s.clear(),s.render(h,c),_===e.length-1&&T===Li-1)for(const M of l.textures)M.generateMipmaps=!0;l.viewport.set(T*i,_*r,i,r),l.scissor.copy(l.viewport),l.scissorTest=!0,s.setRenderTarget(l),s.render(p,c)}}),s.setRenderTarget(null),s.setClearColor(m,g),o.dispose(),u.dispose(),f.dispose(),d.geometry.dispose(),l}class G8{constructor(t,e,n,i,r,a,o){this.ground=n,this.route=i,this.terrain=r,this.season=a,this.quality=o,this.group.name="forest";const l=o.tier==="low"?.5:1;this.forms=Zi.map(x=>F8(x,a==="winter",ru(x,a),o.tier==="low"?.7:1));const c=this.forms.map(x=>{const w=x.getAttribute("position");let S=0,A=0;for(let T=0;T<w.count;T++)S=Math.max(S,Math.hypot(w.getX(T),w.getZ(T))),A=Math.max(A,w.getY(T));return new Mt(S*2+.02,A+.015)});this.portraits=H8(t,e,this.forms,c,192*l,256*l);const[h,u]=this.portraits.textures;h.colorSpace=u.colorSpace=$n;const f=Zi.length,d=Zi.map(x=>O8[ru(x,a)??li[x].leaf]),v=`
        attribute vec4 aTree;
        attribute vec4 aLook;
        attribute vec4 aTint;
        varying vec2 vCell;
        varying vec4 vFrame;
        varying vec4 vTint;
        varying vec2 vTurn;
        uniform vec4 uWeather;
        uniform vec3 uSun;
        uniform vec2 uFrame[${f}];
      `,p=`
        vec3 root = (modelMatrix*vec4(aTree.xyz,1.)).xyz;
        vec3 toEye = isOrthographic ? vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]) : cameraPosition-root;
        vec2 flat2 = normalize(toEye.xz+vec2(1e-5,0.));
        vec3 across = vec3(flat2.y,0.,-flat2.x);
        float gap = length(toEye);
        // Meshes take over close by; keep the shadow pass complete.
        float keep = isOrthographic ? 1. : step(uWeather.w,gap);
        vec2 frame = uFrame[int(aLook.x+.5)];
        // Seen from above, the crown leans back towards the eye so it keeps its volume.
        vec3 lean = vec3(0.,1.,0.);
        if (!isOrthographic){
          float steep = toEye.y/max(gap,1.);
          lean = normalize(mix(lean,normalize(cross(toEye,across)),smoothstep(.12,.7,steep)*.82));
        }
        vec3 transformed = aTree.xyz+(across*position.x*frame.x*aLook.z+vec3(0.,.55*frame.y,0.)+lean*(position.y-.55)*frame.y)*aTree.w*keep;
        float a = (atan(flat2.y,flat2.x)-aLook.y)/6.2831853*${Li.toFixed(1)};
        a = mod(a,${Li.toFixed(1)});
        float f0 = floor(a), f1 = mod(f0+1.,${Li.toFixed(1)});
        vCell = vec2(uv.x,(aLook.x+uv.y)/${f.toFixed(1)});
        vFrame = vec4(f0,f1,a-f0,aLook.w);
        vTint = aTint;
        vTurn = vec2(cos(aLook.y),sin(aLook.y));
      `,m=`
        vec2 s0 = vec2((clamp(vCell.x,.01,.99)+vFrame.x)/${Li.toFixed(1)},vCell.y), s1 = vec2((clamp(vCell.x,.01,.99)+vFrame.y)/${Li.toFixed(1)},vCell.y);
        vec4 c0 = texture2D(map,s0), c1 = texture2D(map,s1);
        float w = smoothstep(.25,.75,vFrame.z);
        vec4 face = mix(c0,c1,w);
        vec2 dx = dFdx(vCell)*vec2(${(192*l).toFixed(1)},${(256*l*f).toFixed(1)}), dy = dFdy(vCell)*vec2(${(192*l).toFixed(1)},${(256*l*f).toFixed(1)});
        float level = max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy))));
        // Distant foliage loses coverage in the mip chain; win it back. Bare crowns stay see-through.
        ${a==="winter"?`vec2 grain = floor(vCell*vec2(${(192*l).toFixed(1)},${(256*l*f).toFixed(1)})/exp2(floor(level+.5)));
        float solid = step(${Zi.map((x,w)=>li[x].evergreen?`abs(vCell.y*${f.toFixed(1)}-${(w+.5).toFixed(1)})<.5`:"").filter(Boolean).join("||")||"false"} ? .40 : mix(.34,1.02,fract(sin(dot(grain,vec2(12.9898,78.233)))*43758.5453)),face.a);`:"float solid = face.a*(1.+level*.42);"}
      `;this.far=Ke(new lc({map:h,side:Ge}),{id:"portrait"+l,leaf:.75,outdoors:!0,sheltered:!0,uniforms:{uBump:{value:u},uLuma:{value:d},uFrame:{value:c}},vertex:x=>x.replace("#include <common>",`#include <common>
`+v).replace("#include <begin_vertex>",p).replace("#include <shadowmap_vertex>",`#ifdef USE_SHADOWMAP
worldPosition.xyz += uSun*aTree.w*aLook.z*frame.x*.52;
#endif
#include <shadowmap_vertex>`),fragment:x=>x.replace("float skyOpen",`varying vec2 vCell;
varying vec4 vFrame;
varying vec4 vTint;
varying vec2 vTurn;
uniform sampler2D uBump;
uniform float uLuma[${f}];
${au}
float skyOpen`).replace("#include <map_fragment>",`
            ${m}
            if (solid<.42) discard;
            vec4 b = mix(texture2D(uBump,s0),texture2D(uBump,s1),w);
            vec3 leafColor = face.rgb*face.rgb*(face.rgb*.2+.8);
            float luma = uLuma[int(vCell.y*${f.toFixed(1)})]*.8;
            leafColor = season(leafColor,vTint,b.a,luma)*(.82+.36*vFrame.w);
            vec3 n0 = b.rgb*2.-1.;
            vec3 leafNormal = normalize(vec3(n0.x*vTurn.x-n0.z*vTurn.y,n0.y,n0.x*vTurn.y+n0.z*vTurn.x));
            float snowy = uWeather.y*smoothstep(.1,.75,leafNormal.y+.25*n0.x);
            leafColor = mix(leafColor,vec3(.75,.8,.86),snowy*.85);
            diffuseColor.rgb = leafColor;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize((viewMatrix*vec4(leafNormal,0.)).xyz);`)}),this.farDepth=new cc({depthPacking:ic,map:h,side:Ge}),this.farDepth.onBeforeCompile=x=>{x.uniforms.uWeather=Ht.uWeather,x.uniforms.uSun=Ht.uSun,x.uniforms.uFrame={value:c},x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
#define USE_CELL
`+v).replace("#include <begin_vertex>",p),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vCell;
varying vec4 vFrame;`).replace("#include <map_fragment>",m+`
if (solid<.42) discard;`)},this.farDepth.customProgramCacheKey=()=>"portraitDepth"+l;const g=`
        attribute vec4 trait;
        attribute vec4 aTint;
        attribute vec4 aLook;
        attribute vec4 aPrune;
        varying vec2 vOver;
        uniform float uTime;
        uniform vec4 uWeather;
      `,y=`#include <begin_vertex>
        {
          // How far this leaf reaches over the carriageway, and its height above the clearance.
          vec3 off = mat3(instanceMatrix)*position;
          vOver = trait.g>.5 ? vec2(dot(off.xz,aPrune.xy)-aPrune.z,off.y-aPrune.w) : vec2(-1.,1.);
        }
        {
          float phase = instanceMatrix[3].x*.13+instanceMatrix[3].z*.17;
          float gust = sin(uTime*1.1+phase)*.6+sin(uTime*2.7+phase*2.3)*.25;
          float flutter = sin(uTime*7.+position.x*31.+position.y*17.+phase)*.35;
          transformed.xz += vec2(.8,.5)*(gust*position.y*position.y*.011+flutter*trait.b*.0045)*uWeather.z;
        }`;this.near=Ke(new lc({map:e,side:Ge,alphaTest:.45,alphaToCoverage:o.samples>0}),{id:"tree",leaf:1,outdoors:!0,sheltered:!0,vertex:x=>x.replace("#include <common>",`#include <common>
`+g+`varying vec4 vTrait;
varying vec4 vTint;
varying vec4 vLook;`).replace("#include <begin_vertex>",y+`
vTrait=trait;
vTint=aTint;
vLook=aLook;`),fragment:x=>x.replace("float skyOpen",`varying vec4 vTrait;
varying vec4 vTint;
varying vec4 vLook;
varying vec2 vOver;
${au}
float skyOpen`).replace("#include <map_fragment>",`#include <map_fragment>
              // Pruned over the carriageway, and never in the lens.
              if ((vOver.x>0. && vOver.y<0.) || length(vViewPosition)<1.6+2.6*gradientNoise(gl_FragCoord.xy)) discard;
              {
                // Sprays seen edge-on would read as shards of paper.
                vec3 plane = normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));
                diffuseColor.a *= mix(1.,smoothstep(.06,.34,abs(dot(plane,normalize(vViewPosition)))),vTrait.g);
              }
              diffuseColor.rgb = season(diffuseColor.rgb,vTint,vTrait.g,vLook.x);
              diffuseColor.rgb *= mix(vLook.yzw,vec3(1.),vTrait.g)*vTrait.r*(.82+.36*vTrait.a);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
if (vTrait.g>.5) normal = normalize(vNormal);
diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.75,.8,.86),uWeather.y*.85*smoothstep(.15,.7,inverseTransformDirection(normal,viewMatrix).y));`)}),this.nearDepth=new cc({depthPacking:ic,map:e,alphaTest:.45,side:Ge}),this.nearDepth.onBeforeCompile=x=>{x.uniforms.uTime=Ht.uTime,x.uniforms.uWeather=Ht.uWeather,x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
`+g).replace("#include <begin_vertex>",y),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vOver;`).replace("#include <map_fragment>",`if (vOver.x>0. && vOver.y<0.) discard;
#include <map_fragment>`)},this.nearDepth.customProgramCacheKey=()=>"treeDepth";const _=o.tier==="low"?40:130;Zi.forEach((x,w)=>{const S=x==="apple"?_*2:_,A=this.forms[w];A.setAttribute("aTint",new He(new Uint8Array(S*4),4,!0));const T=new He(new Float32Array(S*4),4),[b,M,R]=li[x].barkTone??[1,1,1];for(let P=0;P<S;P++)T.setXYZW(P,d[w],b,M,R);A.setAttribute("aLook",T),A.setAttribute("aPrune",new He(new Float32Array(S*4),4));const E=new hs(A,this.near,S);E.count=0,E.castShadow=E.receiveShadow=!0,E.customDepthMaterial=this.nearDepth,E.frustumCulled=!1,E.name="tree-"+x,this.meshes.push(E),this.group.add(E)}),this.avenue()}ground;route;terrain;season;quality;group=new pn;groves=new Map;rows=new Map;forms;portraits;far;farDepth;near;nearDepth;meshes=[];quad=[new re([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3),new re([0,0,1,0,1,1,0,1],2)];last=new U(1e9,0,0);index=t=>Zi.indexOf(t);tintFor(t,e){const n=Zi[t];if(li[n].evergreen)return su[Math.floor(e*su.length)];const i=this.season==="autumn"?z8[n]??=k8(Ao.autumn[n]??Ao.autumn.any):Ao[this.season][n]??Ao[this.season].any;return i[Math.floor(e*i.length)]}avenue(){const{route:t,ground:e}=this,{stopsigns:n,branches:i}=t.pack.route,r=(l,c,h,u,f)=>{const d=Math.floor(l/It)+","+Math.floor(h/It),v=this.rows.get(d)??[];v.push({x:l,y:c,z:h,height:f,species:this.index(u)}),this.rows.set(d,v)},a=(l,c,h)=>i.some(([u,f,d,v])=>f===c&&Math.abs(u+d*t.at(u).half-l)<v/2+h)||n.some(([u,f])=>f===c&&Math.abs(u-l)<6);for(let l=4;l<t.length;l+=2){const c=t.at(l);if(c.span||t.counter.has(l))continue;const h=us(c.style),u=c.style==="cherry"||t.key==="lake"&&(c.style==="lake"||c.style==="valley")||c.style==="park",f=c.style==="cherry"?8:h||u?10:0;if(f)for(const d of[-1,1]){if((l+(d>0?0:f/2))%f!==0||a(l,d,4.5)||h&&(l%40===12||l%40===32))continue;const p=h?c.style==="business"?1.15:1.3:2.5,m=t.points[l],g=t.tangents[l],y=m.x-g.z*d*(c.half+p),_=m.z+g.x*d*(c.half+p),x=e.height(y,_);if(!h&&(x<m.y-2.2||x>m.y+2.4||Xt(l,d)>.86))continue;const w=u&&c.style!=="park"||c.style==="park"?"cherry":c.style==="avenue"||c.style==="business"?"ginkgo":"zelkova",[S,A]=li[w].height;r(y,h?m.y+.12:x-.05,_,w,S+(A-S)*Xt(l+5,d+9)*(h?.7:1))}}const{trees:o}=t.pack.places;for(let l=0;l<o.length;l+=2){const[c,h]=[o[l],o[l+1]],u=e.passes(c,h)[0];u&&u.out<2.4||r(c,e.height(c,h)-.05,h,Xt(c,h)>.4?"zelkova":"ginkgo",6+5*Xt(h,c))}}plant(t,e){const{ground:n,terrain:i,route:r,quality:a}=this,o=t*It,l=e*It,c=this.gap(t,e),h=(c<140?5.6:c<520?6.9:c<1150?9.5:14)/Math.sqrt(a.forest),u=h>12?1.75:h>8.5?1.4:1.08,f=[],d=[],v=(m,g,y,_,x,w)=>{const[S,A,T,b]=this.tintFor(x,Xt(Math.floor(m*7),Math.floor(y*11)));f.push(m,g,y,_,x,w*Math.PI*2,(.88+.26*Xt(y,m))*u,Xt(m+3,y)),d.push(Math.min(255,S*255),Math.min(255,A*255),Math.min(255,T*255),b*255)},p=Math.ceil(It/h);for(let m=0;m<p;m++)for(let g=0;g<p;g++){const y=t*1024+g,_=e*1024+m,x=o+(g+.5+(Xt(y,_)-.5)*.86)*h,w=l+(m+.5+(Xt(_,y+77)-.5)*.86)*h;if(x>=o+It||w>=l+It||!n.contains(x,w))continue;const S=n.cover(x,w),A=Xt(y+13,_+31),T=S===ue.Broadleaf||S===ue.Conifer;if(S===ue.Water)continue;const b=T?.93:S===ue.Orchard?0:S===ue.Reed?.05:S===ue.Built?.035:S===ue.Lawn?.06:S===ue.Paddy?.004:S===ue.Field?.012:.03;if(A>b||c<420&&!i.fertile(x,w))continue;let M=0;const R=n.passes(x,w)[0];let E=99;if(R){const k=R.profile.span?.[2];if(k==="tunnel"||k==="pass"){const[X,q]=R.profile.span;if(R.out<6&&Math.min(R.at-X,q-R.at)<9)continue}else if(k){if(R.out<3.5)continue}else{const X=us(R.profile.style)?5.6:4.3;if(R.out<X)continue;E=3+(R.out-X)*1.9}}if(n.shore(x,w)<3)continue;const P=gn(x*.011,w*.011),C=Xt(y+91,_+7);let F;S===ue.Conifer?F=P>.52?C>.5?"redpine":"redpine2":P>.3?C>.45?"whitepine":"whitepine2":C>.7?"whitepine":"redpine":T?F=C<.07?"redpine2":P>.5?C>.55?"oak":C>.28?"oak2":"ash":C>.62?"ash":C>.34?"ash2":"oak2":n.shore(x,w)<45?F="willow":F=C>.66?"zelkova":C>.42?"redpine":C>.3?"cherry":C>.12?"bush":"ginkgo";const[D,O]=li[F].height;M=(D+(O-D)*Xt(_+5,y+3))*(T?.86+.3*gn(x*.02+9,w*.02):.72),M>E&&(F="bush",M=de(E*.5,.8,2.2)),v(x,n.height(x,w)-M*.02,w,M*(h>12?1.25:h>8.5?1.12:1),this.index(F),A*9.7)}for(let m=0;m<It/5;m++)for(let g=0;g<It/4;g++){const y=o+g*4+2,_=l+m*5+2.5;if(n.cover(y,_)!==ue.Orchard||c>900)continue;const x=n.passes(y,_)[0];if(x&&x.out<4.5||c<420&&!i.fertile(y,_)||n.shore(y,_)<6)continue;const[w,S]=li.apple.height;v(y+(Xt(y,_)-.5)*.5,n.height(y,_)-.05,_,w+(S-w)*Xt(_,y),this.index("apple"),Xt(y,m))}for(const m of this.rows.get(t+","+e)??[])v(m.x,m.y,m.z,m.height,m.species,Xt(m.x*3,m.z*3));return{key:t+","+e,x:o,z:l,data:Float32Array.from(f),tint:Uint8Array.from(d),count:f.length/To}}gaps=new Map;gap(t,e){const n=t+","+e;let i=this.gaps.get(n);if(i===void 0){i=1e9;const r=t*It,a=e*It;for(let o=0;o<this.route.length;o+=32){const l=this.route.points[o];i=Math.min(i,Math.max(r-l.x,0,l.x-r-It)**2+Math.max(a-l.z,0,l.z-a-It)**2)}this.gaps.set(n,i=Math.sqrt(i))}return i}mount(t){if(!t.count)return;const e=new al,n=new Float32Array(t.count*4),i=new Float32Array(t.count*4);let r=1e9,a=-1e9;for(let l=0;l<t.count;l++){const c=l*To;n[4*l]=t.data[c]-t.x,n[4*l+1]=t.data[c+1],n[4*l+2]=t.data[c+2]-t.z,n[4*l+3]=t.data[c+3],i.set(t.data.subarray(c+4,c+8),4*l),r=Math.min(r,t.data[c+1]),a=Math.max(a,t.data[c+1]+t.data[c+3])}e.setAttribute("position",this.quad[0]),e.setAttribute("normal",this.quad[0]),e.setAttribute("uv",this.quad[1]),e.setIndex([0,1,2,0,2,3]),e.setAttribute("aTree",new He(n,4)),e.setAttribute("aLook",new He(i,4)),e.setAttribute("aTint",new He(t.tint,4,!0)),e.instanceCount=t.count,e.boundingSphere=new ri(new U(It/2,(r+a)/2,It/2),Math.hypot(It*.72,(a-r)/2+6));const o=t.mesh=new be(e,this.far);o.position.set(t.x,0,t.z),o.updateMatrix(),o.matrixAutoUpdate=!1,o.customDepthMaterial=this.farDepth,o.castShadow=this.gap(t.x/It,t.z/It)<260,o.receiveShadow=!0,o.name="grove",this.group.add(o)}update(t,e){const n=performance.now(),i=this.quality.trees,r=Math.floor(t.x/It),a=Math.floor(t.z/It),o=Math.ceil(i/It),l=[];for(let h=-o;h<=o;h++)for(let u=-o;u<=o;u++){const f=Math.hypot((r+u+.5)*It-t.x,(a+h+.5)*It-t.z);if(f>i)continue;const d=r+u+","+(a+h);this.groves.has(d)||this.ground.contains((r+u+.5)*It,(a+h+.5)*It)&&(f<700&&this.gap(r+u,a+h)<420&&!this.terrain.ready((r+u)*It,(a+h)*It)||l.push([f,r+u,a+h]))}l.sort((h,u)=>h[0]-u[0]);let c=l.length;for(const[,h,u]of l){const f=this.plant(h,u);if(this.groves.set(f.key,f),this.mount(f),this.last.x=1e9,c--,performance.now()-n>e)break}for(const[h,u]of this.groves)Math.hypot(u.x+It/2-t.x,u.z+It/2-t.z)>i+700&&(u.mesh&&(u.mesh.geometry.dispose(),this.group.remove(u.mesh)),this.groves.delete(h));return this.gather(t),c>0}radius=0;gather(t){if(this.last.distanceToSquared(t)<4)return;this.last.copy(t);const e=this.meshes.map(()=>[]),n=new Ne;let i=this.quality.treeMesh;for(const r of this.groves.values())if(!(r.x>t.x+i||r.x+It<t.x-i||r.z>t.z+i||r.z+It<t.z-i))for(let a=0;a<r.count;a++){const o=a*To,l=Math.hypot(r.data[o]-t.x,r.data[o+1]-t.y,r.data[o+2]-t.z);l<i+4&&e[r.data[o+4]].push({d:l,g:r,i:a})}e.forEach((r,a)=>{const o=this.meshes[a].instanceMatrix.count;r.length<=o||(r.sort((l,c)=>l.d-c.d),i=Math.min(i,r[o].d-4))}),this.radius=Ht.uWeather.value.w=Math.max(6,i),this.meshes.forEach((r,a)=>{const o=r.geometry.getAttribute("aTint"),l=r.geometry.getAttribute("aPrune");let c=0;for(const{d:h,g:u,i:f}of e[a]){if(h>i+4||c>=r.instanceMatrix.count)continue;const{data:d,tint:v}=u,p=f*To,m=d[p+3],g=d[p+6]*m,y=d[p],_=d[p+2],x=this.ground.passes(y,_)[0];if(n.position.set(y,d[p+1],_),n.rotation.y=-d[p+5],n.scale.set(g,m,g),n.updateMatrix(),r.setMatrixAt(c,n.matrix),o.setXYZW(c,v[4*f]/255,v[4*f+1]/255,v[4*f+2]/255,v[4*f+3]/255),x&&x.out>0&&x.out<8){const w=this.route.tangents[x.at],S=-Math.sign(x.side);l.setXYZW(c,-w.z*S,w.x*S,x.out-.5,x.y+4-d[p+1])}else l.setXYZW(c,0,0,1,0);c++}r.count=c,r.visible=c>0,r.instanceMatrix.needsUpdate=o.needsUpdate=l.needsUpdate=!0})}dispose(){this.group.removeFromParent();for(const t of this.groves.values())t.mesh?.geometry.dispose();for(const t of this.meshes)t.geometry.dispose(),t.dispose();this.portraits.dispose();for(const t of[this.far,this.farDepth,this.near,this.nearDepth])t.dispose()}}const xn=12,W8={spring:{live:[[.09,.15,.028],[.11,.165,.035]],dry:[[.3,.25,.13]],dryness:.4},summer:{live:[[.045,.085,.018],[.06,.105,.022],[.075,.11,.028]],dry:[[.2,.18,.08]],dryness:.08},autumn:{live:[[.1,.105,.03],[.14,.125,.04]],dry:[[.36,.28,.14],[.28,.21,.1]],dryness:.6},winter:{live:[[.2,.165,.09]],dry:[[.33,.27,.17],[.26,.21,.13]],dryness:1}};class q8{constructor(t,e,n,i,r){this.ground=e,this.terrain=n,this.season=i,this.quality=r,this.group.name="grass";const a=[],o=[],l=[],c=[];for(let u=0;u<2;u++){const f=u*Math.PI/2+.4,d=Math.cos(f)/2,v=Math.sin(f)/2;a.push(-d,0,-v,d,0,v,d,1,v,-d,1,-v),o.push(-d,1,-v,d,1,v,d,1.4,v,-d,1.4,-v),l.push(0,0,1,0,1,1,0,1),c.push(4*u,4*u+1,4*u+2,4*u,4*u+2,4*u+3)}this.base=new ye,this.base.setAttribute("position",new Kt(new Float32Array(a),3)),this.base.setAttribute("normal",new Kt(new Float32Array(o),3)),this.base.setAttribute("uv",new Kt(new Float32Array(l),2)),this.base.setIndex(c);const h=r.grass;this.material=Ke(new lc({map:t,side:Ge,alphaTest:.35,alphaToCoverage:r.samples>0}),{id:"grass",leaf:.8,sheltered:!0,uniforms:{uReach:{value:h}},vertex:u=>u.replace("#include <common>",`#include <common>
            attribute vec4 aAt;
            attribute vec4 aLook;
            attribute vec3 aTone;
            uniform float uTime;
            uniform float uReach;
            uniform vec4 uWeather;
            varying vec3 vTone;
            varying float vUp;`).replace("#include <uv_vertex>",`#include <uv_vertex>
            vMapUv = vec2((mod(aLook.x,4.)+.006+uv.x*.988)*.25,(floor(aLook.x/4.)+1.-.006-uv.y*.982)*.25);`).replace("#include <begin_vertex>",`float turn = aAt.w, size = aLook.y;
            vec3 rootWorld = (modelMatrix*vec4(aAt.xyz,1.)).xyz;
            // Tufts sink into the ground at the edge of the ring instead of popping.
            size *= 1.-smoothstep(uReach*.7,uReach,distance(rootWorld.xz,cameraPosition.xz));
            vec3 transformed = vec3(position.x*cos(turn)-position.z*sin(turn),position.y,position.x*sin(turn)+position.z*cos(turn));
            transformed *= vec3(size*aLook.z,size,size*aLook.z);
            float gust = sin(uTime*1.7+rootWorld.x*.35+rootWorld.z*.22)*.6+sin(uTime*4.3+rootWorld.x*1.7)*.25;
            transformed.xz += vec2(.8,.45)*gust*position.y*position.y*size*.12*uWeather.z;
            transformed += aAt.xyz;
            vTone = aTone; vUp = position.y;`),fragment:u=>u.replace("float skyOpen",`varying vec3 vTone;
varying float vUp;
float skyOpen`).replace("#include <map_fragment>",`#include <map_fragment>
            float l = dot(diffuseColor.rgb,vec3(.3,.59,.11));
            float pale = smoothstep(.16,.42,l);
            diffuseColor.rgb = mix(vTone*l*11.5,diffuseColor.rgb,pale*.85)*(.34+.78*vUp);
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.75,.8,.86),uWeather.y*smoothstep(.45,.95,vUp)*.8);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`)})}ground;terrain;season;quality;group=new pn;plots=new Map;material;base;grow(t,e){const{ground:n,terrain:i,quality:r}=this,a=t*xn,o=e*xn,l=W8[this.season],c=[],h=[],u=[],f=Math.round(230*r.grassDensity);let d=1e9,v=-1e9;for(let y=0;y<f;y++){const _=a+Xt(t*311+y,e*173)*xn,x=o+Xt(e*197+y,t*127+5)*xn,w=Xt(y+t*7,e*13+y*3),S=n.passes(_,x)[0],A=n.cover(_,x);if(A===ue.Water||S&&S.profile.span)continue;const T=S&&us(S.profile.style),b=S?S.out:99;if(b<(T?4.1:.85)||b>4&&!i.fertile(_,x))continue;const M=n.shore(_,x);if(M<.4)continue;const R=A===ue.Broadleaf||A===ue.Conifer,E=gn(_*.13,x*.13);let P=R||A===ue.Built?.3:A===ue.Rock?.18:A===ue.Field?.55:.92;b<4&&(P=Math.max(P,.62)*(b<1.6?.55:1));const C=A===ue.Lawn||n.mown(_,x);if(w>P*(.45+.9*E)||C&&w>.3)continue;const F=n.height(_,x);if(n.cutting(_,x)>.4&&w>.25)continue;const O=b<4?.55+b*.12:1,k=Xt(y*3+1,t+e*31),X=!C&&(M<30||E>.72)&&k>.5&&b>1.7;let q=Qi.Grass,it=(.3+.42*Xt(e+y,y))*O*(.75+.6*E);X?(q=Qi.SilverGrass,it=.95+.7*w):this.season!=="winter"&&k>.93&&!R&&(q=Qi.Flowers,it=.42+.2*w),C&&(it*=q===Qi.Flowers?.6:.32);const et=Xt(y,t*3+e)<l.dryness,lt=et?l.dry:l.live,vt=lt[Math.floor(Xt(y+9,e)*lt.length)],ht=.8+.45*Xt(t+y,3);c.push(_-a,F-.04,x-o,Xt(y,77)*6.283),h.push(q,it,q===Qi.SilverGrass?.95:1.5,0),u.push(Math.min(255,vt[0]*ht*255),Math.min(255,vt[1]*ht*255),Math.min(255,vt[2]*ht*255)),d=Math.min(d,F),v=Math.max(v,F)}const p=c.length/4;if(!p)return{};const m=new al;for(const y of["position","normal","uv"])m.setAttribute(y,this.base.getAttribute(y));m.setIndex(this.base.getIndex()),m.setAttribute("aAt",new He(new Float32Array(c),4)),m.setAttribute("aLook",new He(new Float32Array(h),4)),m.setAttribute("aTone",new He(new Uint8Array(u),3,!0)),m.instanceCount=p,m.boundingSphere=new ri(new U(xn/2,(d+v)/2+.5,xn/2),xn*.75+(v-d)/2+1);const g=new be(m,this.material);return g.position.set(a,0,o),g.updateMatrix(),g.matrixAutoUpdate=!1,g.receiveShadow=!0,g.name="grass",this.group.add(g),{mesh:g}}update(t,e){const n=performance.now(),i=this.quality.grass,r=Math.floor(t.x/xn),a=Math.floor(t.z/xn),o=Math.ceil(i/xn),l=[];for(let h=-o;h<=o;h++)for(let u=-o;u<=o;u++){const f=Math.hypot((r+u+.5)*xn-t.x,(a+h+.5)*xn-t.z);f<i+4&&!this.plots.has(r+u+","+(a+h))&&l.push([f,r+u,a+h])}l.sort((h,u)=>h[0]-u[0]);let c=l.length;for(const[,h,u]of l)if(this.plots.set(h+","+u,this.grow(h,u)),c--,performance.now()-n>e)break;for(const[h,u]of this.plots){const[f,d]=h.split(",").map(Number);Math.hypot((f+.5)*xn-t.x,(d+.5)*xn-t.z)>i+30&&(u.mesh&&(u.mesh.geometry.dispose(),this.group.remove(u.mesh)),this.plots.delete(h))}return c>0}dispose(){this.group.removeFromParent();for(const t of this.plots.values())t.mesh?.geometry.dispose();this.base.dispose(),this.material.dispose()}}const vr=32,xr=74,ou=(s,t)=>s*4096+t;class X8{constructor(t,e){this.pack=t,this.route=e,[this.x0,this.z0,this.x1,this.z1]=t.box;const{points:n,tangents:i,counter:r,length:a}=e,o=[],l=[];for(let h=0;h<a;h+=4)o.push(h),l.push(n[h].x,n[h].y,n[h].z,-i[h].z,i[h].x);for(const[h,{point:u,forward:f}]of r)h%4===0&&(o.push(h%a),l.push(u.x,u.y,u.z,-f.z,f.x));const c=o.length;this.at=Int32Array.from(o),this.xs=new Float32Array(c),this.ys=new Float32Array(c),this.zs=new Float32Array(c),this.rx=new Float32Array(c),this.rz=new Float32Array(c),this.inside=new Float32Array(c);for(let h=0;h<c;h++){this.xs[h]=l[5*h],this.ys[h]=l[5*h+1],this.zs[h]=l[5*h+2];const u=Math.hypot(l[5*h+3],l[5*h+4])||1;this.rx[h]=l[5*h+3]/u,this.rz[h]=l[5*h+4]/u;const f=e.profiles[o[h]].span;this.inside[h]=f?Math.min(o[h]-f[0],f[1]-o[h]):1e9;const d=Math.floor((this.xs[h]-xr)/vr),v=Math.floor((this.xs[h]+xr)/vr),p=Math.floor((this.zs[h]-xr)/vr),m=Math.floor((this.zs[h]+xr)/vr);for(let g=d;g<=v;g++)for(let y=p;y<=m;y++){const _=ou(g,y),x=this.cells.get(_);x?x.push(h):this.cells.set(_,[h])}}}pack;route;cells=new Map;xs;ys;zs;rx;rz;at;inside;x0;z0;x1;z1;contains(t,e){return t>=this.x0&&t<=this.x1&&e>=this.z0&&e<=this.z1}passes(t,e,n=[]){n.length=0;const i=this.cells.get(ou(Math.floor(t/vr),Math.floor(e/vr)));if(!i)return n;const{xs:r,zs:a,at:o,route:l}=this,c=[],h=[];for(const u of i){const f=(r[u]-t)**2+(a[u]-e)**2;if(f>xr*xr)continue;let d=0;for(;d<c.length;d++){const v=c[d],p=Math.abs(o[u]-o[v]);if(Math.min(p,l.length-p)<90&&u<l.length/4==v<l.length/4)break}d===c.length?(c.push(u),h.push(f)):f<h[d]&&(c[d]=u,h[d]=f)}for(const u of c){const f=t-r[u],d=e-a[u],v=f*this.rx[u]+d*this.rz[u],p=f*this.rz[u]-d*this.rx[u],m=Math.floor(o[u]+de(p,-6,6)+l.length)%l.length,g=l.profiles[m];n.push({at:m,side:v,out:Math.abs(v)-g.half,y:this.roadHeight(u,p),profile:g})}return n.length>1&&n.sort((u,f)=>u.out-f.out),n}roadHeight(t,e){const n=Math.ceil(this.route.length/4),i=t<n?(t+(e>0?1:n-1))%n:t,r=de(Math.abs(e)/4,0,1);return this.ys[t]+(this.ys[i]-this.ys[t])*r}survey(t,e){const{data:n,rows:i,cols:r,step:a}=this.pack.ground,o=de((t-this.x0)/a,0,r-1.001),l=de((e-this.z0)/a,0,i-1.001),c=Math.floor(o),h=Math.floor(l),u=o-c,f=l-h,d=(1-u)*(1-u)*(1-u)/6,v=(3*u*u*u-6*u*u+4)/6,p=u*u*u/6,m=1-d-v-p,g=[(1-f)*(1-f)*(1-f)/6,(3*f*f*f-6*f*f+4)/6,0,f*f*f/6];g[2]=1-g[0]-g[1]-g[3];const y=Math.max(c-1,0),_=Math.min(c+1,r-1),x=Math.min(c+2,r-1);let w=0;for(let S=0;S<4;S++){const A=de(h+S-1,0,i-1)*r;w+=g[S]*(n[A+y]*d+n[A+c]*v+n[A+_]*m+n[A+x]*p)}return w/10}skyline(t,e){if(this.contains(t,e))return this.survey(t,e);const{far:n}=this.pack,i=de(Math.round((t-n.x)/n.step),0,n.cols-1),r=de(Math.round((e-n.z)/n.step),0,n.rows-1);return n.data[r*n.cols+i]}shore(t,e){const{data:n,rows:i,cols:r,step:a}=this.pack.shore,o=de((t-this.x0)/a,0,r-1.001),l=de((e-this.z0)/a,0,i-1.001),c=Math.floor(o),h=Math.floor(l),u=o-c,f=l-h,d=h*r+c;return(n[d]*(1-u)+n[d+1]*u)*(1-f)+(n[d+r]*(1-u)+n[d+r+1]*u)*f-64}waterLevel(t,e){const{rows:n,cols:i,step:r}=this.pack.shore,a=de(Math.round((t-this.x0)/r),0,i-1),o=de(Math.round((e-this.z0)/r),0,n-1),l=this.pack.body[o*i+a];return l?this.pack.levels[l-1]:-1e4}cover(t,e){for(const[l,c,h]of this.clearings)if(Math.abs(t-l)<h&&Math.abs(e-c)<h)return ue.Built;const n=Math.floor((t-this.x0)/10),i=Math.floor((e-this.z0)/10),{cover:r,coverCols:a,coverRows:o}=this.pack;return r[de(i,0,o-1)*a+de(n,0,a-1)]}natural(t,e){let n=this.survey(t,e);const i=this.shore(t,e);if(i<59){const r=this.waterLevel(t,e);r>-1e3&&(n=i<0?r+Math.max(i*.19,-6):Math.max(n,r+Math.min(i*.17,3.2)))}return this.pack.key==="lake"&&t>2100&&t<2650&&e<-1900&&e>-2420?this.besideDam(t,e,n):n}besideDam(t,e,n){const i=t-2227,r=e+2036,a=i*.7569-r*.6535,o=-i*.6535-r*.7569;if(a<-34||a>425||o<-26||o>100)return n;const l=Math.max(0,-26-a,a-417)*3,c=a>34&&a<174,h=o<0?117-o*.6:o<8.6?138:c?o<20?100:o<71?60:58:o<58?134-(o-8.6)*1.62:1e4;return Math.min(n,h+l)}clearings=[];lawns=[];mown=(t,e)=>this.lawns.some(([n,i,r])=>(t-n)**2+(e-i)**2<r*r);scratch=[];height(t,e,n=!0){let i=this.natural(t,e);const r=this.cover(t,e);n&&(r===ue.Broadleaf||r===ue.Conifer||r===ue.Rock)&&(i+=(gn(t*.045,e*.045)-.5)*1.6+(gn(t*.16+40,e*.16)-.5)*.55);const a=this.passes(t,e,this.scratch);if(!a.length)return i;let o=-1e9,l=1e9;for(const{out:c,y:h,profile:u,at:f}of a){const d=u.span,v=d?.[2];if(v==="bridge"||v==="arch"||v==="dam"){const p=Math.min(f-d[0],d[1]-f);l=Math.min(l,h-1.9+Math.max(0,c-2)*.9),o=Math.max(o,h-.6-p*.62-Math.max(0,c-1.5)*.7)}else if(v==="tunnel"||v==="pass")o=Math.max(o,h+(v==="pass"?7:8.8)-Math.max(0,c-4)*.8);else{const p=us(u.style),m=Math.max(0,c-(p?4.6:3.1)),g=h-(p?.13:.44);o=Math.max(o,g-m*(p?.36:.56)),l=Math.min(l,g+m*(p?.42:.95))}}return i<o&&(i=o),i>l&&(i=l),i}cutting(t,e){const n=this.passes(t,e,this.scratch)[0];if(!n||n.out<3.1||n.profile.span||us(n.profile.style))return 0;const i=n.y-.44+(n.out-3.1)*.95;return de((this.natural(t,e)-i)/3,0,1)}}const lu=new Map;function xa(s){let t=lu.get(s);if(!t){const e=new Wt(s);lu.set(s,t=[e.r,e.g,e.b])}return t}const ts=(s,t)=>{const[e,n,i]=xa(s);return[e*t,n*t,i*t]};class Ye{constructor(t,e=!1){this.distance=t;const{position:n,forward:i,right:r}=ke(t,e);this.x=n.x,this.y=n.y,this.z=n.z,this.fx=i.x,this.fy=i.y,this.fz=i.z,this.rx=r.x,this.rz=r.z}distance;x;y;z;fx;fy;fz;rx;rz;at(t,e,n=0){return[this.x+this.rx*t+this.fx*n,this.y+e+this.fy*n,this.z+this.rz*t+this.fz*n]}}const Xi=(s,t)=>[s[0]-t[0],s[1]-t[1],s[2]-t[2]],$i=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],Ts=s=>{const t=Math.hypot(s[0],s[1],s[2])||1;return[s[0]/t,s[1]/t,s[2]/t]},$8=(s,t,e)=>[s[0]+(t[0]-s[0])*e,s[1]+(t[1]-s[1])*e,s[2]+(t[2]-s[2])*e];class Fn{p=[];n=[];c=[];t=[];i=[];get empty(){return!this.i.length}vertex(t,e,n,i=0,r=0){return this.p.push(t[0],t[1],t[2]),this.n.push(e[0],e[1],e[2]),this.c.push(n[0],n[1],n[2]),this.t.push(i,r),this.p.length/3-1}quad(t,e,n,i,r,a,o,l=1){let c=typeof r=="number"?xa(r):r;l!==1&&(c=[c[0]*l,c[1]*l,c[2]*l]);const h=o??Ts($i(Xi(e,t),Xi(i,t))),u=this.p.length/3;if(o){const f=$i(Xi(e,t),Xi(i,t));f[0]*h[0]+f[1]*h[1]+f[2]*h[2]<0&&([e,i]=[i,e],a&&(a=[a[0],a[1],a[6],a[7],a[4],a[5],a[2],a[3]]))}this.vertex(t,h,c,a?.[0]??0,a?.[1]??0),this.vertex(e,h,c,a?.[2]??1,a?.[3]??0),this.vertex(n,h,c,a?.[4]??1,a?.[5]??1),this.vertex(i,h,c,a?.[6]??0,a?.[7]??1),this.i.push(u,u+1,u+2,u,u+2,u+3)}board(t,e,n,i,[r,a,o,l],c=16777215){this.quad(t,e,n,i,c,[r,a,o,a,o,l,r,l])}tri(t,e,n,i){const r=typeof i=="number"?xa(i):i,a=Ts($i(Xi(e,t),Xi(n,t))),o=this.p.length/3;this.vertex(t,a,r),this.vertex(e,a,r),this.vertex(n,a,r),this.i.push(o,o+1,o+2)}beam(t,e,n,i,r,a=[0,1,0]){const o=Ts(Xi(e,t));let l=$i(a,o);Math.hypot(...l)<.001&&(l=$i([1,0,0],o)),l=Ts(l);const c=Ts($i(o,l)),h=n/2,u=i/2,f=(v,p,m)=>[v[0]+l[0]*h*p+c[0]*u*m,v[1]+l[1]*h*p+c[1]*u*m,v[2]+l[2]*h*p+c[2]*u*m],d=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let v=0;v<4;v++){const[p,m]=d[v],[g,y]=d[(v+1)%4];this.quad(f(e,p,m),f(e,g,y),f(t,g,y),f(t,p,m),r)}this.quad(f(t,-1,-1),f(t,-1,1),f(t,1,1),f(t,1,-1),r),this.quad(f(e,-1,-1),f(e,1,-1),f(e,1,1),f(e,-1,1),r)}tube(t,e,n,i,r,a=8,o=!1){const l=typeof r=="number"?xa(r):r,c=Ts(Xi(e,t));let h=$i([0,1,0],c);Math.hypot(...h)<.001&&(h=[1,0,0]),h=Ts(h);const u=$i(c,h),f=this.p.length/3,d=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]);for(let v=0;v<=a;v++){const p=v/a*Math.PI*2,m=[h[0]*Math.cos(p)+u[0]*Math.sin(p),h[1]*Math.cos(p)+u[1]*Math.sin(p),h[2]*Math.cos(p)+u[2]*Math.sin(p)];this.vertex([t[0]+m[0]*n,t[1]+m[1]*n,t[2]+m[2]*n],m,l,v/a,0),this.vertex([e[0]+m[0]*i,e[1]+m[1]*i,e[2]+m[2]*i],m,l,v/a,d),v&&this.i.push(f+2*v-2,f+2*v,f+2*v-1,f+2*v,f+2*v+1,f+2*v-1)}if(o){const v=this.vertex(e,c,l);for(let p=0;p<=a;p++){const m=p/a*Math.PI*2,g=this.vertex([e[0]+(h[0]*Math.cos(m)+u[0]*Math.sin(m))*i,e[1]+(h[1]*Math.cos(m)+u[1]*Math.sin(m))*i,e[2]+(h[2]*Math.cos(m)+u[2]*Math.sin(m))*i],c,l);p&&this.i.push(v,g-1,g)}}}wire(t,e,n,i,r,a=7){let o=t;for(let l=1;l<=a;l++){const c=l/a,h=$8(t,e,c);h[1]-=4*n*c*(1-c),this.tube(o,h,i,i,r,3),o=h}}box(t,e,n,i,r,a=0){const o=Math.cos(a),l=Math.sin(a),c=(d,v,p)=>[t[0]+d*o+p*l,t[1]+v,t[2]-d*l+p*o],h=e/2,u=n/2,f=i/2;this.quad(c(-h,-u,f),c(h,-u,f),c(h,u,f),c(-h,u,f),r),this.quad(c(h,-u,-f),c(-h,-u,-f),c(-h,u,-f),c(h,u,-f),r),this.quad(c(h,-u,f),c(h,-u,-f),c(h,u,-f),c(h,u,f),r),this.quad(c(-h,-u,-f),c(-h,-u,f),c(-h,u,f),c(-h,u,-f),r),this.quad(c(-h,u,f),c(h,u,f),c(h,u,-f),c(-h,u,-f),r),this.quad(c(-h,-u,-f),c(h,-u,-f),c(h,-u,f),c(-h,-u,f),r)}geometry(t){const e=this.p.length/3,n=new Float32Array(this.p.length),i=new Int8Array(e*4),r=new Uint16Array(e*4),a=new ye;for(let o=0;o<e;o++){n[3*o]=this.p[3*o]-t.x,n[3*o+1]=this.p[3*o+1]-t.y,n[3*o+2]=this.p[3*o+2]-t.z;for(let l=0;l<3;l++)i[4*o+l]=Math.round(this.n[3*o+l]*127),r[4*o+l]=Math.min(65535,Math.max(0,this.c[3*o+l])*65535);r[4*o+3]=65535}return a.setAttribute("position",new Kt(n,3)),a.setAttribute("normal",new Kt(i,4,!0)),a.setAttribute("color",new Kt(r,4,!0)),a.setAttribute("uv",new Kt(new Float32Array(this.t),2)),a.setIndex(e>65535?new Kt(new Uint32Array(this.i),1):new Kt(new Uint16Array(this.i),1)),a.computeBoundingSphere(),a}mesh(t,e,n=!0,i=!0){const r=new be(this.geometry(e),t);return r.position.copy(e),r.updateMatrix(),r.matrixAutoUpdate=!1,r.castShadow=n,r.receiveShadow=i,r}}const yn=[-1,1],cu=240,Y8=12831180,j8=5660002,je=13815750,yr=13223872,As=15987694,c1=15774250,Z8=12894131,hu=2105892,Sr=s=>s.span?.[2]==="tunnel"||s.span?.[2]==="pass",Rs=s=>!!s.span&&!Sr(s),Pn=s=>us(s.style)&&!s.span,J8=s=>s.style==="arterial"&&s.median>.52,uu={asphalt:3200,concrete:2600,steel:900,props:800,glow:1500,panel:700,paint:620,stencil:260,wire:700};class K8{constructor(t,e,n,i,r){this.route=t,this.ground=e,this.materials=n,this.sheet=i,this.quality=r,this.group.name="highway";const{length:a,pack:o}=t,l=o.route;for(let p=0;p<a;p+=cu){const m=Math.min(a,p+cu),g=t.points[Math.floor((p+m)/2)%a].clone();this.chunks.push({from:p,to:m,centre:g,radius:(m-p)/2+60})}const c=[];this.branches=l.branches.filter(([p,,,,,m])=>m>=21&&!t.at(p).span&&!t.counter.has(p)).map(([p,m,g,y])=>{const _=t.at(p),x=Pn(_)&&y>=5.5&&!c.some(w=>this.apart(w,p)<62);return x&&c.push(p),{at:p,side:m,skew:g,width:y,crossing:x,signals:x&&(y>=7||_.lanes>1)}}),this.stops=l.stopsigns.filter(([p])=>!t.at(p).span),l.stops.forEach(([p,m],g)=>this.signs.push({at:t.index(p+(g?-70:46)),name:m,kind:g<2?"place":"route"}));const h=new Set;for(const[p,m]of l.sections)!h.has(m)&&!this.signs.some(g=>this.apart(g.at,p)<143)&&!/진입로|진출로/.test(m)&&(h.add(m),this.signs.push({at:t.index(p-33),name:m,kind:"street"}));const u=Math.ceil(a/4),f=[new Uint8Array(u),new Uint8Array(u)],d=[new Uint8Array(u),new Uint8Array(u)];for(let p=0;p<u;p++){const m=Math.min(p*4,a-1),g=t.at(m);if(g.span||Pn(g))continue;const y=new Ye(m);yn.forEach((_,x)=>{const[w,,S]=y.at(_*(g.half+7),0);(e.natural(w,S)-y.y<-1.7||e.shore(w,S)<26)&&(f[x][p]=1);const[T,,b]=y.at(_*(g.half+5),0),M=e.natural(T,b)-y.y;d[x][p]=M>4.2?2:M>1.3?1:0})}const v=(p,m)=>p.map((g,y)=>{for(let _=-m;_<=m;_++)if(p[(y+_+u)%u])return 1;return 0});this.rail=new Uint8Array(2*u),this.bank=new Uint8Array(2*u),yn.forEach((p,m)=>{this.rail.set(v(v(f[m],5).map(g=>g),0),m*u),this.bank.set(d[m],m*u)});for(let p=12;p<a;p+=4)for(const m of yn)if(this.lampHere(p,m)){const g=t.at(p),y=new Ye(p),[_,x,w]=y.at(m*(this.postAt(g)-2.7),this.lampHeight(g)-.2);this.lamps.push({x:_,y:x,z:w})}}route;ground;materials;sheet;quality;group=new pn;lamps=[];cables=new bc;wire=Bf();chunks=[];branches;rail;bank;signs=[];stops;apart(t,e){const n=Math.abs(t-e)%this.route.length;return Math.min(n,this.route.length-n)}flag(t,e,n){const i=t.length/2;return t[(n>0?i:0)+Math.floor(e/4)%i]}mouth(t,e,n=2.8){return this.branches.some(i=>i.side===e&&this.apart(i.at+i.skew*this.route.at(i.at).half,t)<i.width/2+n)}lampHeight=t=>t.style==="spring"?6.2:t.lanes>1?9.6:8.4;postAt=t=>t.half+(Rs(t)?.55:Pn(t)?.52:1.05);lampHere(t,e){const n=this.route.at(t);if(Sr(n)||this.route.counter.has(t)||this.mouth(t,e,3))return!1;const i=Pn(n)?40:n.span?44:n.style==="mountain"?160:n.style==="lake"||n.style==="valley"?120:92;return t%i!==(e===1?12:i/2+(i%8?10:12))?!1:e===1||Pn(n)||!!n.span}update(t,e,n){const i=performance.now(),r=[];for(const a of this.chunks){const o=Math.hypot(a.centre.x-t,a.centre.z-e)-a.radius;if(!a.meshes){o<1900&&r.push([o,a]);continue}for(const l in a.meshes)a.meshes[l].visible=o<uu[l]}r.sort((a,o)=>a[0]-o[0]);for(const[,a]of r)if(this.build(a),performance.now()-i>n)return!0;return r.length>0}build(t){const{route:e}=this,n={};for(const _ in uu)_!=="wire"&&(n[_]=new Fn);const{from:i,to:r}=t,a=[i],o=new Set;for(const[_,x]of e.pack.route.spans)o.add(_).add(x);for(let _=i;_<r;){const x=Math.max(Math.abs(e.curvature[_]),Math.abs(e.curvature[(_+4)%e.length]));let w=_+(x>.0035||e.counter.has(_)?2:4);w-=w%2;for(let S=_+1;S<w;S++)o.has(S)&&(w=S);a.push(_=Math.min(w,r))}let l=new Ye(i);for(let _=1;_<a.length;_++){const x=a[_-1],w=new Ye(a[_]),S=e.at(x),A=e.at(a[_]);e.counter.has(x)&&e.counter.has(a[_])?this.slip(n,l,w,S,A):this.piece(n,l,w,S,A),l=w}this.cables=new bc;const c=_=>_>=i&&_<r;for(let _=i-i%4;_<r;_+=4)_>=i&&this.furniture(n,_);for(const _ of this.branches)c(_.at)&&this.junction(n,_);for(const _ of this.signs)c(_.at)&&this.guide(n,_.at,_.name,_.kind);for(const[_,x,w]of this.stops)c(_)&&this.shelter(n,_,x,w);for(const _ of e.pack.route.spans)(_[2]==="tunnel"||_[2]==="pass")&&(c(_[0])&&this.portal(n,_,!0),c(_[1])&&this.portal(n,_,!1));t.meshes={};const{asphalt:h,paint:u,concrete:f,steel:d,props:v,glow:p,panel:m,stencil:g}=this.materials,y={asphalt:h,paint:u,concrete:f,steel:d,props:v,glow:p,panel:m,stencil:g};for(const _ in n){const x=_;if(n[x].empty)continue;const w=n[x].mesh(y[x],t.centre,x==="concrete"||x==="steel"||x==="props"||x==="panel",x!=="glow");w.name="road-"+x,t.meshes[x]=w,this.group.add(w)}if(!this.cables.empty){const _=this.cables.mesh(this.wire);t.meshes.wire=_,this.group.add(_)}}slab(t,e,n,i,r,a,o,l,c,h=1){const u=y=>{const _=-y.rz*y.fy,x=y.rz*y.fx-y.rx*y.fz,w=y.rx*y.fy,S=Math.hypot(_,x,w)||1;return[_/S,x/S,w/S]},f=y=>[y.half/16,y.lane/8,y.median/4],d=u(e),v=u(n),p=f(i),m=f(r),g=t.vertex(e.at(a,0),d,p,a*h,e.distance);t.vertex(e.at(o,0),d,p,o*h,e.distance),t.vertex(n.at(c,0),v,m,c*h,n.distance),t.vertex(n.at(l,0),v,m,l*h,n.distance),t.i.push(g,g+1,g+2,g,g+2,g+3)}stripe(t,e,n,i,r,a,o){const c=[0,1,0];t.quad(e.at(i-a/2,.012),e.at(i+a/2,.012),n.at(r+a/2,.012),n.at(r-a/2,.012),o,void 0,c)}run(t,e,n,i,r,a,o,l,c,h,u,f=1){const d=e.at(a*(i.half+o),l),v=e.at(a*(i.half+c),h),p=n.at(a*(r.half+c),h),m=n.at(a*(r.half+o),l);a>0?t.quad(d,v,p,m,u,void 0,void 0,f):t.quad(v,d,m,p,u,void 0,void 0,f)}markings(t,e,n,i,r,a){const o=e.distance,{route:l}=this,c=Math.abs(l.curvature[l.index(o)]);if(a.length===2&&i.median<.13&&!Rs(i))(!(c<.0018&&i.style!=="school"&&Math.floor(o/160)%3===1)||o%12<6)&&this.stripe(t,e,n,0,0,.15,c1);else for(const h of a){const u=i.median>.52;this.stripe(t,e,n,h*Math.max(.14,i.median),h*Math.max(.14,r.median),.14,u&&i.style!=="arterial"?As:c1)}for(const h of a){if(o%12<5||Sr(i)||this.nearJunction(o,28))for(let u=1;u<4;u++){const f=i.median+i.lane*u,d=r.median+r.lane*u;f+.82<i.half-i.shoulder&&d+.82<r.half-r.shoulder&&this.stripe(t,e,n,h*f,h*d,.13,As)}this.mouth(o,h,.5)||this.stripe(t,e,n,h*(i.half-i.shoulder+.06),h*(r.half-r.shoulder+.06),.15,As)}if(i.style==="school"&&o%145<35)for(const h of a)t.quad(e.at(h*i.median,.006),e.at(h*(i.half-.05),.006),n.at(h*(r.half-.05),.006),n.at(h*r.median,.006),10242620,void 0,[0,1,0])}nearJunction(t,e){return this.branches.some(n=>n.crossing&&this.apart(n.at,t)<e)}piece(t,e,n,i,r){const a=e.distance,{concrete:o,steel:l,props:c,glow:h}=t;if(this.slab(t.asphalt,e,n,i,r,-i.half-.05,0,-r.half-.05,0),this.slab(t.asphalt,e,n,i,r,0,i.half+.05,0,r.half+.05),this.branches.some(u=>u.signals&&this.apart(u.at,a)<u.width/2+2)||this.markings(t.paint,e,n,i,r,yn),J8(i)){for(const u of yn)o.quad(e.at(u*.42,0),n.at(u*.42,0),n.at(u*.3,.26),e.at(u*.3,.26),je),o.quad(e.at(u*.3,.26),n.at(u*.3,.26),n.at(u*.12,.9),e.at(u*.12,.9),je);if(o.quad(e.at(-.12,.9),n.at(-.12,.9),n.at(.12,.9),e.at(.12,.9),je),a%16===0)for(const u of yn)h.box(e.at(u*.2,.7,.4),.06,.12,.1,11565584)}else if(Pn(i)&&i.lanes>1&&i.median>.13&&!this.nearJunction(a,24)){for(const u of[.32,.78])c.tube(e.at(0,u),n.at(0,u),.028,.028,u>.5?10133666:8028290,5);a%4===0&&(c.tube(e.at(0,0),e.at(0,.84),.036,.036,9080978,6),a%8===0&&h.box(e.at(0,.9),.09,.07,.05,10512912))}if(Sr(i)){this.tunnel(t,e,n,i,r);return}Rs(i)&&this.bridge(t,e,n,i,r);for(const u of yn){if(Rs(i))continue;const f=this.mouth(a,u)||this.mouth(n.distance,u);if(Pn(i)){if(f){this.run(o,e,n,i,r,u,0,-.01,.6,-.5,9078396);continue}this.pavement(t,e,n,i,r,u);continue}if(this.run(o,e,n,i,r,u,.02,-.006,.95,-.07,[.26,.24,.2]),this.run(o,e,n,i,r,u,.95,-.07,1.75,-.66,[.22,.2,.16]),f)continue;const d=this.flag(this.bank,a,u);if(d){if(this.run(o,e,n,i,r,u,1.02,.02,1.02+.12,.02,je),this.run(o,e,n,i,r,u,1.02,.02,1.02,-.3,je,.8),this.run(o,e,n,i,r,u,1.02+.12,.02,1.02+.12,-.38,je,.5),this.run(o,e,n,i,r,u,1.02+.12,-.38,1.02+.55,-.38,je,.45),this.run(o,e,n,i,r,u,1.02+.55,-.38,1.02+.55,.05,je,.62),this.run(o,e,n,i,r,u,1.02+.55,.05,1.02+.7,.05,je),d===2){const p=m=>1.15+.35*gn(m*.02,u*3+7);t.concrete.quad(e.at(u*(i.half+1.02+.7),-.2),n.at(u*(r.half+1.02+.7),-.2),n.at(u*(r.half+1.02+.92),p(n.distance)),e.at(u*(i.half+1.02+.92),p(a)),12960182,void 0,void 0,a%8<4?1:.96),t.concrete.quad(e.at(u*(i.half+1.02+.92),p(a)),n.at(u*(r.half+1.02+.92),p(n.distance)),n.at(u*(r.half+1.02+1.35),p(n.distance)-.02),e.at(u*(i.half+1.02+1.35),p(a)-.02),je)}}else this.flag(this.rail,a,u)&&this.guardRail(l,e,n,i,r,u,.52)}}guardRail(t,e,n,i,r,a,o,l=0){const c=[[.02,.4],[-.06,.45],[-.06,.5],[0,.56],[-.06,.62],[-.06,.67],[.02,.72]],h=xa(Y8),u=(f,d,[v,p])=>f.at(a*(d+o+v),p+l);for(let f=1;f<c.length;f++){const d=c[f-1],v=c[f],p=(v[0]-d[0])/Math.hypot(v[0]-d[0],v[1]-d[1]),m=(v[1]-d[1])/Math.hypot(v[0]-d[0],v[1]-d[1]),g=[-e.rx*a*m,p,-e.rz*a*m];t.quad(u(e,i.half,d),u(n,r.half,d),u(n,r.half,v),u(e,i.half,v),h,void 0,g)}}pavement(t,e,n,i,r,a){const o=e.distance,{concrete:l}=t,c=i.style==="business"?2.8:i.style==="spring"?2.4:3.6,h=o%2<1?1:.94;this.run(l,e,n,i,r,a,0,-.004,.34,0,12170925),this.run(l,e,n,i,r,a,.34,0,.37,.15,yr,.92),this.run(l,e,n,i,r,a,.37,.15,.55,.155,yr);const u=i.style==="park"||i.style==="spring",f=u?[.42,.3,.23]:[.38,.375,.36],d=.93+.14*Xt(Math.floor(o/4),a);this.run(l,e,n,i,r,a,.55,.15,1.5,.152,f.map(v=>v*d*h)),this.run(l,e,n,i,r,a,1.5,.156,1.8,.156,[.55,.36,.06]),this.run(l,e,n,i,r,a,1.8,.152,c,.155,f.map(v=>v*d*(u?1:1.12))),this.run(l,e,n,i,r,a,c,.155,c+.14,.16,yr),this.run(l,e,n,i,r,a,c+.14,.16,c+.16,-.5,yr,.7),o%24===4&&t.props.box(e.at(a*(i.half+.2),.006),.36,.02,.5,hu,Math.atan2(e.fx,e.fz))}bridge(t,e,n,i,r){const[a,o,l]=i.span,{concrete:c,steel:h,props:u}=t,f=e.distance,d=.95,v=l==="arch"?2.1:1.7;c.quad(e.at(-i.half-d,-v),n.at(-r.half-d,-v),n.at(r.half+d,-v),e.at(i.half+d,-v),10262671);for(const p of yn){this.run(c,e,n,i,r,p,.02,0,.3,.06,yr,.9),this.run(c,e,n,i,r,p,.3,.06,.42,.62,je),this.run(c,e,n,i,r,p,.42,.62,.8,.62,je),this.run(c,e,n,i,r,p,.8,.62,.95,-.32,je,.94),this.run(c,e,n,i,r,p,.95,-.32,d,-v,11841702,.9);const m=p*(i.half+.6),g=p*(r.half+.6);h.tube(e.at(m,1),n.at(g,1),.05,.05,12173508,7),h.tube(e.at(m,.82),n.at(g,.82),.034,.034,12173508,6),f%2===0&&Math.floor(f/2)%1===0&&h.beam(e.at(m,.6),e.at(m,1),.05,.09,11120820,[e.fx,e.fy,e.fz]),l==="dam"&&this.damFace(t,e,n,i,r,p,f)}if((f===a||Math.abs(f-a)<1||Math.abs(n.distance-o)<1)&&u.quad(e.at(-i.half,.008),e.at(i.half,.008),e.at(i.half,.008,.28),e.at(-i.half,.008,.28),hu,void 0,[0,1,0]),l==="arch"&&this.arch(t,e,n,i,a,o),l!=="dam"&&f>a+12&&f<o-12&&Math.floor(f/40)!==Math.floor(n.distance/40)){const p=(a+o)/2;if(l==="arch"&&Math.abs(f-p)<108)return;const m=i.half*.62;c.beam(n.at(-r.half-.2,-v-.7),n.at(r.half+.2,-v-.7),2.1,1.5,11183772);for(const g of i.half>7?[-m,m]:[0]){const[y,,_]=n.at(g,0),x=Math.min(this.ground.natural(y,_)-3,n.y-6);c.tube([y,x,_],n.at(g,-v-1.2),1.15,1.15,11183772,14)}}}arch(t,e,n,i,r,a){const o=(r+a)/2,l=112,c=31,h=p=>c*(1-((p-o)/l)**2),u=h(e.distance),f=h(n.distance);if(u<-.3&&f<-.3)return;const d=i.half+1.9,v=15330800;for(const p of yn)t.props.tube(e.at(p*d,u),n.at(p*d,f),.82,.82,v,14),e.distance%8===0&&u>1.5&&t.steel.tube(e.at(p*d,.3),e.at(p*d,u),.045,.045,14015198,5);e.distance%16===0&&u>9&&t.props.tube(e.at(-d,u),e.at(d,u),.36,.36,v,8)}damFace(t,e,n,i,r,a,o){const{concrete:l,props:c}=t,h=o%24;h<4?l.quad(e.at(a*(i.half+.95),-.3),n.at(a*(r.half+.95),-.3),n.at(a*(r.half+3.4),-13),e.at(a*(i.half+3.4),-13),11907495):c.quad(e.at(a*(i.half+.7),-1.7),n.at(a*(r.half+.7),-1.7),n.at(a*(r.half+1.5),-13),e.at(a*(i.half+1.5),-13),4157324),h===0&&a>0&&(l.box(e.at(i.half+3.4,.8,2),3.6,5,3.4,13289147,Math.atan2(e.rx,e.rz)+Math.PI/2),c.box(e.at(i.half+3.4,3.5,2),4.1,.34,3.9,4682636,Math.atan2(e.rx,e.rz)+Math.PI/2))}tunnel(t,e,n,i,r){const{concrete:a,glow:o,props:l}=t,[c,h,u]=i.span,f=u==="pass",d=e.distance,v=1.35,p=f?1:14,m=f?5.4:2.6,g=f?5.4:7.3,y=Math.min(d-c,h-d),_=(x,w)=>f?[(1-2*w)*(x+v),g]:[Math.cos(Math.PI*w)*(x+v),m+Math.sin(Math.PI*w)*(g-m)];for(let x=0;x<p;x++){const[w,S]=_(i.half,x/p),[A,T]=_(i.half,(x+1)/p),[b,M]=_(r.half,(x+1)/p),[R,E]=_(r.half,x/p);a.quad(e.at(w,S),e.at(A,T),n.at(b,M),n.at(R,E),f?10986392:x<2||x>p-3?12104872:9407360)}for(const x of yn){const w=i.half+v,S=r.half+v;a.quad(e.at(x*(i.half+.05),0),n.at(x*(r.half+.05),0),n.at(x*(r.half+.05),.3),e.at(x*(i.half+.05),.3),yr),a.quad(e.at(x*(i.half+.05),.3),n.at(x*(r.half+.05),.3),n.at(x*S,.3),e.at(x*w,.3),je),l.quad(e.at(x*w,.3),n.at(x*S,.3),n.at(x*S,f?1.4:2.6),e.at(x*w,f?1.4:2.6),14276815,void 0,void 0,d%8<4?1:.965),f&&a.quad(e.at(x*w,1.4),n.at(x*S,1.4),n.at(x*S,m),e.at(x*w,m),11841701),l.quad(e.at(x*(w-.01),1.02),n.at(x*(S-.01),1.02),n.at(x*(S-.01),1.17),e.at(x*(w-.01),1.17),3111506);const A=y<60?6:12;if(d%A===0&&y>2){const[T,b]=_(i.half,f?.5-x*.28:.5-x*.21);o.beam(e.at(T,b-.16),e.at(T,b-.16,1.5),.32,.1,ts(16773336,f?5:9)),l.beam(e.at(T,b-.06,-.1),e.at(T,b-.06,1.6),.46,.16,4869712)}!f&&d%50===0&&x>0&&y>20&&(o.box(e.at(w-.12,2.1),.7,.34,.7,[.05,.7,.2],Math.atan2(e.rx,e.rz)),l.box(e.at(w-.1,.95),.12,.9,.6,11871004,Math.atan2(e.rx,e.rz)+Math.PI/2)),d%12===0&&o.box(e.at(x*(i.half+.05),.36),.08,.05,.12,10514452)}if(!f&&d%120===60&&y>50)for(const x of[-1.6,1.6])l.tube(e.at(x,6.35,-1.6),e.at(x,6.35,1.6),.52,.52,9278358,14,!0)}portal(t,[e,n,i,r],a){const o=a?e:n,l=new Ye(o),c=this.route.at(a?e+1:n-1),h=i==="pass",u=c.half+1.35,f=h?5.4:7.3,d=h?5.4:2.6,v=a?-1:1,p=f+(h?1.5:2.1),m=u+(h?2:4.5),g=v*.6,{concrete:y,props:_}=t,x=h?13025975:13617336,w=16;for(let S=0;S<w;S++){const A=E=>h?[(1-2*E)*u,f]:[Math.cos(Math.PI*E)*u,d+Math.sin(Math.PI*E)*(f-d)],[T,b]=A(S/w),[M,R]=A((S+1)/w);y.quad(l.at(T,b,g),l.at(T,p,g),l.at(M,p,g),l.at(M,R,g),x),y.quad(l.at(T,b,g),l.at(M,R,g),l.at(M,R,-v*1.4),l.at(T,b,-v*1.4),11117977),h||y.quad(l.at(T*1,b,g*1.25),l.at(T*1.05,b*1.04+.1,g*1.25),l.at(M*1.05,R*1.04+.1,g*1.25),l.at(M,R,g*1.25),14999506)}for(const S of yn){y.quad(l.at(S*u,-1.5,g),l.at(S*m,-1.5,g),l.at(S*m,p,g),l.at(S*u,p,g),x),y.quad(l.at(S*u,-1.5,g),l.at(S*u,d,g),l.at(S*u,d,-v*1.4),l.at(S*u,-1.5,-v*1.4),11117977),y.quad(l.at(S*m,-1.5,g),l.at(S*(m+5),-1.5,v*7),l.at(S*(m+5),p*.42,v*7),l.at(S*m,p,g),x,void 0,void 0,.93);for(let A=0;A<4;A++)_.quad(l.at(S*(u+.05),.1+A*.32,g*1.02),l.at(S*(u+.55),.1+A*.32,g*1.02),l.at(S*(u+.55),.42+A*.32,g*1.02),l.at(S*(u+.05),.42+A*.32,g*1.02),A%2?1644825:15774748)}if(y.quad(l.at(-m,p,g*1.5),l.at(m,p,g*1.5),l.at(m,p,-v*1.2),l.at(-m,p,-v*1.2),14473162),y.quad(l.at(-m,p-.45,g*1.5),l.at(m,p-.45,g*1.5),l.at(m,p,g*1.5),l.at(-m,p,g*1.5),14473162),!h){const A=f+.42,T=a?-6.4/2:6.4/2;t.panel.board(l.at(T,A,g*1.35),l.at(-T,A,g*1.35),l.at(-T,A+1.5,g*1.35),l.at(T,A+1.5,g*1.35),this.sheet.guide(r,"tunnel"))}}slip(t,e,n,i,r){const a=new Ye(e.distance,!0),o=new Ye(n.distance,!0),l=Math.hypot(a.x-e.x,a.z-e.z);for(const c of yn){const h=c>0?e:a,u=c>0?n:o;if(this.slab(t.asphalt,h,u,i,r,c>0?-.35:-i.half,c>0?i.half:.35,c>0?-.35:-r.half,c>0?r.half:.35),this.markings(t.paint,h,u,i,r,[c]),this.run(t.concrete,h,u,i,r,c,.02,-.006,.95,-.07,[.26,.24,.2]),this.run(t.concrete,h,u,i,r,c,.95,-.07,1.75,-.66,[.22,.2,.16]),this.guardRail(t.steel,h,u,i,r,c,.52),h.distance%4===0&&this.railPost(t,h,i,c,.52),l>.9){const f=-c*.35;t.concrete.quad(h.at(f,0),u.at(f,0),u.at(f*1.2,.8),h.at(f*1.2,.8),je),t.concrete.quad(h.at(f*1.2,.8),u.at(f*1.2,.8),u.at(f*1.9,.8),h.at(f*1.9,.8),je),t.concrete.quad(h.at(f*1.9,.8),u.at(f*1.9,.8),u.at(f*2.3,-.7),h.at(f*2.3,-.7),je,void 0,void 0,.85)}}}railPost(t,e,n,i,r){const a=i*(n.half+r+.1);t.steel.tube(e.at(a,-.9),e.at(a,.8),.068,.068,11581112,7,!0),t.steel.beam(e.at(a-i*.02,.56),e.at(a-i*.1,.56),.12,.26,11054768),e.distance%12===0&&(t.props.box(e.at(a,.92),.05,.2,.11,15329762,Math.atan2(e.rx,e.rz)+Math.PI/2),t.glow.box(e.at(a,.94),.08,.08,.07,i<0?10115592:9079428,Math.atan2(e.fx,e.fz)))}furniture(t,e){const{route:n}=this,i=n.at(e);if(Sr(i)||n.counter.has(e))return;let r;const a=()=>r??=new Ye(e);for(const o of yn){this.lampHere(e,o)&&this.lamp(t,a(),i,o);const l=this.mouth(e,o,3.4);if(!(Rs(i)||l)){if(!Pn(i)){const c=this.flag(this.bank,e,o);if(this.flag(this.rail,e,o)&&!c)this.railPost(t,a(),i,o,.52);else if(e%40===0&&!c){const u=o*(i.half+.75);t.props.tube(a().at(u,-.3),a().at(u,.82),.045,.045,15856106,7,!0),t.glow.box(a().at(u,.7),.1,.1,.1,o<0?10115592:9079428)}if(e%20===0){const u=n.tangents[n.index(e+14)].x*a().rx+n.tangents[n.index(e+14)].z*a().rz;Math.abs(u)>.15&&o===-Math.sign(u)&&this.chevron(t,a(),i,o)}}o===1&&e%48===0&&n.key!=="west"&&["village","spring","cherry","valley","business","lake"].includes(i.style)&&this.pole(t,a(),i)}}if(!i.span){if(e%480===20&&!this.mouth(e,1,4)){const o=i.half+.78,l=a();t.steel.tube(l.at(o,-1),l.at(o,2.9),.045,.045,11975870,7),this.plate(t,l,o,2.25,.62,.62,this.sheet.speed(i.speed),-.06),this.stencil(t.stencil,e-12,Yn(i),1.7,4.6,String(i.speed))}if(i.style==="school"&&e%164===68&&this.stencil(t.stencil,e,Yn(i),2.4,7,"어린이 보호구역"),i.style==="mountain"&&e%488===172&&this.stencil(t.stencil,e,Yn(i),2.2,4.4,"천천히"),i.style==="mountain"&&e%720===340){const o=a(),l=i.half+.9;t.steel.tube(o.at(l,-1),o.at(l,2.9),.045,.045,11975870,7),this.plate(t,o,l,2.3,.9,.9,this.sheet.warning(e%1440<720?"curve":"fall"),-.06)}}}plate(t,e,n,i,r,a,o,l=0){const c=n-r/2,h=n+r/2;t.panel.board(e.at(c,i,l),e.at(h,i,l),e.at(h,i+a,l),e.at(c,i+a,l),o),t.steel.quad(e.at(h,i,l+.02),e.at(c,i,l+.02),e.at(c,i+a,l+.02),e.at(h,i+a,l+.02),10133666)}stencil(t,e,n,i,r,a){const[o,l,c,h]=this.sheet.paint(a);for(let u=0;u<r;u+=2){const f=Math.min(r,u+2),d=new Ye(e+u),v=new Ye(e+f),p=l+(h-l)*u/r,m=l+(h-l)*f/r;t.quad(d.at(n-i/2,.016),d.at(n+i/2,.016),v.at(n+i/2,.016),v.at(n-i/2,.016),As,[o,p,c,p,c,m,o,m],[0,1,0])}}lamp(t,e,n,i){const r=this.postAt(n),a=this.lampHeight(n),o=Rs(n)?.6:Pn(n)?.15:-.9,l=(v,p,m=0)=>e.at(i*(r-v),p,m),c=n.style==="spring"?3817274:n.style==="park"?4015690:11120818,{steel:h,props:u,glow:f}=t;h.tube(l(0,o),l(0,o+.5),.15,.12,c,10),h.tube(l(0,o+.5),l(0,a-.7),.095,.062,c,10);let d=l(0,a-.7);for(let v=1;v<=5;v++){const p=v/5,m=l(2.1*p*p*.6+2.1*p*.4,a-.7+.78*Math.sin(p*Math.PI/2));h.tube(d,m,.055,.05,c,7),d=m}u.beam(l(2,a+.07),l(2.95,a+.12),.3,.1,5396571),f.beam(l(2.2,a+.012),l(2.88,a+.05),.24,.02,ts(16771528,7)),Pn(n)&&e.distance%80===12&&u.box(l(0,1.6,.12),.34,.5,.05,3108764,Math.atan2(e.fx,e.fz))}chevron(t,e,n,i){const r=i*(n.half+1.02),a=.62,o=this.sheet.chevron(i<0);t.steel.tube(e.at(r,-.9),e.at(r,1.85),.045,.045,11975870,7),this.plate(t,e,r,.98,a,.82,o,-.06)}pole(t,e,n){const{route:i}=this,r=e.distance,a=(p,m,g,y)=>p.at(m.half+2.5+g,y),{concrete:o,props:l,steel:c,glow:h}=t,u=11.4;o.tube(a(e,n,0,-1.4),a(e,n,0,u),.19,.12,Z8,12,!0);for(let p=0;p<6;p++)l.tube(a(e,n,0,.5+p*.25),a(e,n,0,.75+p*.25),.2,.198,p%2?1907997:15840542,12);for(const p of[u-.45,u-1.75]){c.beam(a(e,n,-.95,p),a(e,n,.95,p),.09,.09,9278615);for(const m of[-.85,0,.85])(p>u-1||m)&&l.tube(a(e,n,m,p+.04),a(e,n,m,p+.26),.07,.045,14275268,7)}const f=Xt(r,3);f>.55&&(l.tube(a(e,n,.42,u-4),a(e,n,.42,u-2.9),.27,.27,10922664,12,!0),c.beam(a(e,n,0,u-3.4),a(e,n,.42,u-3.4),.08,.1,j8)),f<.25&&h.beam(a(e,n,-.9,6.1),a(e,n,-1.3,6.05),.16,.05,ts(16771528,5));const d=i.at(r+48);if(d.span||d.style!==n.style||Math.floor(r/48)%23===22)return;const v=new Ye(r+48);for(const[p,m]of[[-.85,u-.16],[0,u-.16],[.85,u-.16],[-.85,u-1.46],[.85,u-1.46]])this.cables.add(a(e,n,p,m),a(v,d,p,m),.75,.011,6);this.cables.add(a(e,n,.1,u-4.6),a(v,d,.1,u-4.6),.95,.026,6),this.cables.add(a(e,n,-.1,u-4.9),a(v,d,-.1,u-4.9),1.1,.019,6)}guide(t,e,n,i){const r=this.route.at(e),a=new Ye(e);if(Sr(r))return;const o=r.half+(Rs(r)?.62:1.15),l=this.route.tangents[this.route.index(e+56)],c=l.x*a.rx+l.z*a.rz,h=r.lanes>1,u=h?5.8:4.5,f=u*.28,d=h?5.6:5.2,v=h?r.half*.55:r.half-1.3,{steel:p}=t,m=d+f+.1;p.tube(a.at(o,-1),a.at(o,m),.13,.11,11844285,10,!0);for(const g of[d+f*.82,d+f*.18])p.tube(a.at(o,g),a.at(v-u*.46,g),.06,.05,11844285,7);p.beam(a.at(o,d-.9),a.at(o-1.5,d+.2),.07,.07,11186355),this.plate(t,a,v,d,u,f,this.sheet.guide(n,i,Math.abs(c)>.69?Math.sign(c):0),-.14)}shelter(t,e,n,i){const r=new Ye(e),a=this.route.at(e),o=a.half+(Pn(a)?2.2:2.3),l=Pn(a)?.15:-.1,c=(g,y,_)=>r.at(n*(o+g),y+l,_),{steel:h,props:u,concrete:f,panel:d,glow:v}=t;Pn(a)||f.quad(c(-1.4,-.02,-3),c(1.5,-.02,-3),c(1.5,-.02,3),c(-1.4,-.02,3),je);for(const g of[-2.2,2.2])for(const y of[.95,-.6])h.tube(c(y,0,g),c(y,2.55,g),.05,.05,4147019,8);u.beam(c(.15,2.62,-2.6),c(.15,2.62,2.6),2.15,.12,3104628),v.beam(c(.1,2.54,-1.6),c(.1,2.54,1.6),.1,.02,ts(16774368,2.4)),u.beam(c(.62,.46,-1.7),c(.62,.46,1.7),.42,.07,9264952);for(const g of[-1.5,1.5])h.beam(c(.62,0,g),c(.62,.44,g),.06,.3,4147019);u.quad(c(.95,.25,-2.15),c(.95,.25,2.15),c(.95,2.4,2.15),c(.95,2.4,-2.15),8298664);const p=this.sheet.guide(i,"bus");h.tube(c(-.75,0,-3.3),c(-.75,3.05,-3.3),.045,.045,4147019,8);const m=n*(o-.75);d.board(r.at(m-.62,2.45+l,-3.34),r.at(m+.62,2.45+l,-3.34),r.at(m+.62,2.8+l,-3.34),r.at(m-.62,2.8+l,-3.34),p)}junction(t,{at:e,side:n,skew:i,width:r,crossing:a,signals:o}){const l=new Ye(e),c=this.route.at(e),{ground:h}=this,{asphalt:u,paint:f,concrete:d}=t,v=c.half,p=M=>r/2+(M<6?2.6*(1-M/6)**2:0),m=(M,R)=>{const E=l.at(n*(v+M),0,i*(v+M)+R);if(M>.6){const P=h.height(E[0],E[2])+.05,C=Math.min(1,(M-.6)/7);E[1]=(l.y+this.slope(l,i*(v+M)+R))*(1-C)+P*C}else E[1]=l.y+this.slope(l,i*(v+M)+R)-.015;return E},g=[.99,.6,0],y=[-1.6,0,1.2,2.6,4.2,6,9,12.5,17];for(let M=1;M<y.length;M++){const R=y[M-1],E=y[M],[P,C]=[p(Math.max(0,R)),p(Math.max(0,E))],F=u.vertex(m(R,-P),[0,1,0],g,-P,R);u.vertex(m(R,P),[0,1,0],g,P,R),u.vertex(m(E,C),[0,1,0],g,C,E),u.vertex(m(E,-C),[0,1,0],g,-C,E),n>0?u.i.push(F,F+2,F+1,F,F+3,F+2):u.i.push(F,F+1,F+2,F,F+2,F+3);for(const D of yn){const O=m(R,D*P),k=m(E,D*C);d.quad(O,k,[k[0],k[1]-.9,k[2]],[O[0],O[1]-.9,O[2]],8222828)}}const _=M=>[M[0],M[1]+.02,M[2]],x=[0,1,0];if(r>=6)for(let M=7;M<15;M+=2)f.quad(_(m(M,-.07)),_(m(M,.07)),_(m(M+2,.07)),_(m(M+2,-.07)),c1,void 0,x);if(!a)return;for(let M=-r/2+.3;M<r/2-.4;M+=.9)f.quad(_(m(2.8,M)),_(m(2.8,M+.45)),_(m(6.4,M+.45)),_(m(6.4,M)),As,void 0,x);const w=e-r/2-7.4,S=new Ye(w),A=new Ye(w+3.8),T=Math.min(this.route.at(w).half,this.route.at(w+3.8).half)-.35;for(let M=-T;M<T-.4;M+=.92)f.quad(S.at(M,.014),S.at(M+.47,.014),A.at(M+.47,.014),A.at(M,.014),As,void 0,x);const b=new Ye(w-2.2);f.quad(b.at(c.median+.1,.014),b.at(T,.014),b.at(T,.014,.42),b.at(c.median+.1,.014,.42),As,void 0,x);for(let M=0;M<c.lanes;M++)this.stencil(t.stencil,w-20,Yn(c)+M*c.lane,1.1,5,M===0&&c.lanes>1?"left":"arrow");o&&this.signals(t,e,r,c)}slope(t,e){return t.fy/Math.max(.2,Math.hypot(t.fx,t.fz))*e}signals(t,e,n,i){const r=new Ye(e+n/2+4.5),a=this.route.at(e+n/2+4.5),o=a.half+.9,l=6,{steel:c,props:h,glow:u}=t;c.tube(r.at(o,-.5),r.at(o,l+.6),.15,.12,9410459,10,!0),c.tube(r.at(o,l),r.at(Math.max(i.median+.8,a.half*.3),l+.25),.095,.06,9410459,9);const f=a.half*.52,d=4,v=.36;h.beam(r.at(f-d*v*.5-.06,l-.32),r.at(f+d*v*.5+.06,l-.32),.3,.44,1513755);for(let m=0;m<d;m++){const g=r.at(f+(m-1.5)*v,l-.32,-.17),y=m===3,_=10,x=ts([16722458,16756768,2162544,1638304][m],y?6:.03);for(let w=0;w<_;w++){const S=A=>{const T=A/_*Math.PI*2;return[g[0]+r.rx*Math.cos(T)*.135,g[1]+Math.sin(T)*.135,g[2]+r.rz*Math.cos(T)*.135]};u.tri(g,S(w),S(w+1),x)}h.beam(r.at(f+(m-1.5)*v-.15,l-.16,-.16),r.at(f+(m-1.5)*v-.15+.3,l-.16,-.16),.02,.02,1513755),h.quad(r.at(f+(m-1.5)*v-.16,l-.18,-.16),r.at(f+(m-1.5)*v+.16,l-.18,-.16),r.at(f+(m-1.5)*v+.16,l-.22,-.4),r.at(f+(m-1.5)*v-.16,l-.22,-.4),1513755)}const p=r.at(o+1.1,.75);h.box(p,.7,1.3,.45,12172980,Math.atan2(r.fx,r.fz))}dispose(){this.group.removeFromParent();for(const t of this.chunks)for(const e in t.meshes)t.meshes[e].geometry.dispose();this.wire.dispose()}}class Q8{group=new pn;parts=[];wire=Bf();constructor(t,e){const{towers:n,lines:i}=t.pack.places,r=new Map,a=(c,h)=>{let u=-1,f=45;return n.forEach(([d,v],p)=>{const m=Math.hypot(d-c,v-h);m<f&&(f=m,u=p)}),u},o=(c,h)=>{let u=r.get(c);if(!u){const[f,d]=n[c];r.set(c,u={x:f,y:t.height(f,d),z:d,angle:h})}return u},l=new bc;this.group.name="power-grid";for(const c of i){const h=[];for(let u=0;u<c.length;u+=2){const f=a(c[u],c[u+1]);f>=0&&h[h.length-1]!==f&&h.push(f)}h.forEach((u,f)=>{const d=n[h[Math.max(0,f-1)]],v=n[h[Math.min(h.length-1,f+1)]];o(u,Math.atan2(v[1]-d[1],v[0]-d[0]))});for(let u=1;u<h.length;u++){const f=r.get(h[u-1]),d=r.get(h[u]),v=Math.hypot(f.x-d.x,f.z-d.z);if(!(v>620)){for(const[p,m]of Hf){const g=fu(f,p,m),y=fu(d,p,m);l.add(g,y,v*v*7e-5,.03,12)}l.add([f.x,f.y+46,f.z],[d.x,d.y+46,d.z],v*v*5e-5,.018,10)}}}for(const[c]of n.entries())r.has(c)||o(c,.4);if(!l.empty){const c=l.mesh(this.wire);c.frustumCulled=!1,this.group.add(c)}for(const c of r.values()){const h=new Fn,u=new U(c.x,c.y,c.z);tv(h,c);const f=h.mesh(e.props,u,!1,!0);f.name="tower",this.group.add(f),this.parts.push({mesh:f,x:c.x,z:c.z})}}update(t){for(const e of this.parts)e.mesh.visible=Math.hypot(e.x-t.x,e.z-t.z)<3200}dispose(){for(const t of this.group.children)t.geometry.dispose();this.wire.dispose(),this.group.removeFromParent()}}const Hf=[[-7.4,38.4],[7.4,38.4],[-8.6,31.6],[8.6,31.6],[-7.4,24.8],[7.4,24.8]],fu=(s,t,e)=>[s.x-Math.sin(s.angle)*t,s.y+e-2.6,s.z+Math.cos(s.angle)*t];function tv(s,t){const e=Math.cos(t.angle),n=Math.sin(t.angle),i=(l,c,h)=>[t.x+l*e-h*n,t.y+c,t.z+l*n+h*e],r=8226183,a=l=>l<22?4.4-l/22*2.9:1.5-(l-22)/24*1.1,o=[-2,5,11,16,20,23.5,27,30.5,34,37.5,41,46];for(let l=1;l<o.length;l++){const c=o[l-1],h=o[l],u=a(Math.max(0,c)),f=a(h),d=l<5?.2:.13;for(const[v,p]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.beam(i(v*u,c,p*u),i(v*f,h,p*f),d,d,r);for(let v=0;v<4;v++){const[p,m]=[[-1,-1],[1,-1],[1,1],[-1,1]][v],[g,y]=[[1,-1],[1,1],[-1,1],[-1,-1]][v];s.beam(i(p*u,c,m*u),i(g*f,h,y*f),.07,.07,r),s.beam(i(g*u,c,y*u),i(p*f,h,m*f),.07,.07,r),s.beam(i(p*f,h,m*f),i(g*f,h,y*f),.07,.07,r)}}for(const[l,c]of Hf){const h=a(c),u=Math.sign(l),f=i(0,c+.3,l);for(const d of[-1,1])s.beam(i(d*h,c-.2,u*h),f,.1,.1,r),s.beam(i(d*h,c+1.9,u*h),f,.09,.09,r);s.tube(f,i(0,c-2.6,l),.13,.13,8145456,6)}}async function Qo(s,t,e=1){const n=new Image;n.decoding="async",n.src=s,await n.decode();const i=Math.round(n.naturalHeight/n.naturalWidth),r=Math.round(n.naturalWidth/e),a=document.createElement("canvas");a.width=r,a.height=r*i;const o=a.getContext("2d",{willReadFrequently:!0});o.drawImage(n,0,0,r,r*i);const l=new Uint8Array(o.getImageData(0,0,r,r*i).data.buffer),c=new Oc(l,r,r,i);return c.format=dn,c.wrapS=c.wrapT=ls,c.minFilter=on,c.magFilter=ge,c.generateMipmaps=!0,c.anisotropy=t,c.needsUpdate=!0,c}let ev;const nv=(s,t)=>ev??=Promise.all([Qo(s+"ground.webp",t),Qo(s+"ground-normal.webp",t)]).then(([e,n])=>({ground:e,normal:n}));async function du(s,t=4){const e=await new Fa().loadAsync(s);return e.colorSpace=$n,e.flipY=!1,e.minFilter=on,e.anisotropy=t,e}const iv=`
  uniform sampler2D uNear;
  uniform sampler2D uFar;
  uniform sampler2D uSplat;
  uniform vec4 uNearBox;
  uniform vec4 uFarBox;
  uniform float uScale;
  uniform vec4 uSeason;
  uniform vec3 uGrassTone;
  varying vec3 vSlope;
  #ifndef FAR
  uniform highp sampler2DArray uGround;
  uniform highp sampler2DArray uGroundNormal;
  varying float vCut;
  #endif
  #ifdef PAINT
  uniform sampler2D uPaint;
  uniform vec3 uTile;
  #endif
  #ifdef PORTALS
  uniform vec4 uPortal[PORTALS];
  uniform vec4 uPortalSize[PORTALS];
  #endif
  vec3 landNormal = vec3(0.);
  float landRough = .92, farWater = 0.;
  vec3 satellite(vec2 p){
    vec2 a = (p-uNearBox.xy)*uNearBox.zw;
    vec2 e = min(a,1.-a)/max(uNearBox.zw,vec2(1e-6));
    float near = smoothstep(20.,320.,min(e.x,e.y));
    vec3 c = near<1. ? texture2D(uFar,(p-uFarBox.xy)*uFarBox.zw).rgb : vec3(0.);
    if (near>0.) c = mix(c,texture2D(uNear,a).rgb,near);
    return c*c*uScale;
  }
  float soft(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    vec4 h = fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1.,0.),vec2(127.1,311.7)),dot(i+vec2(0.,1.),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5453);
    return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y); }
  uniform vec4 uCrown[6];
  uniform float uTreeReach;
  /** Hillside forest seen from afar: single crowns with their own light, gaps and leaf colour. */
  vec3 canopy(vec2 p, float dist, float pine, vec3 seen, inout vec3 normal){
    vec2 g = p/8.2, i = floor(g), f = g-i;
    float best = 9., id = 0., tall = 0.; vec2 at = vec2(0.);
    for (int y=-1;y<=1;y++) for (int x=-1;x<=1;x++){
      vec2 o = vec2(float(x),float(y)), c = i+o;
      vec3 h = fract(sin(vec3(dot(c,vec2(127.1,311.7)),dot(c,vec2(269.5,183.3)),dot(c,vec2(113.5,271.9))))*43758.5453);
      vec2 d = o+.5+.62*(h.xy-.5)-f;
      float r = dot(d,d)*(.72+.6*h.z);
      if (r<best){ best = r; at = d; id = h.x; tall = h.z; }
    }
    vec2 px = fwidth(p);
    float fine = (1.-smoothstep(900.,2600.,dist))*(1.-smoothstep(1.6,5.5,max(px.x,px.y)));
    float stand = soft(p*.013)*.6+soft(p*.041)*.4;
    float k = fract(id*7.31+stand*.9)*3.999;
    vec4 leaf = pine>.5||fract(id*3.7+stand)<.16 ? uCrown[4+int(id*1.99)] : uCrown[int(k)];
    vec4 mean = (uCrown[0]+uCrown[1]+uCrown[2]+uCrown[3])*.25;
    vec3 c = mix(mix(mean.rgb,uCrown[4].rgb,pine*.8+.12),leaf.rgb*(.72+.6*tall),fine);
    float gap = smoothstep(.16,.62,best);
    c *= mix(.80,mix(1.12,.40,gap),fine);
    normal = normalize(normal+vec3(-at.x,0.,-at.y)*1.55*fine);
    // The satellite knows which slopes turned early and where the firebreaks run.
    float lum = dot(seen,vec3(.3,.59,.11)), own = dot(c,vec3(.3,.59,.11));
    return mix(c,seen*clamp(own/max(lum,.003),.5,2.6),.34)*mix(1.,clamp(lum/.045,.6,1.6),.35);
  }
  #ifndef FAR
  void lay(float layer, float w, vec2 p, inout vec3 color, inout vec3 bump, inout float total){
    if (w<.03) return;
    vec2 q = p*.36, r = mat2(.8,.6,-.6,.8)*p*.083, t = mat2(.6,-.8,.8,.6)*p*.27+3.7;
    float swap = smoothstep(.35,.65,soft(p*.19+layer*3.1));
    vec3 a = mix(texture(uGround,vec3(q,layer)).rgb,texture(uGround,vec3(t,layer)).rgb,swap), b = texture(uGround,vec3(r,layer)).rgb;
    a *= a; b *= b;
    float l = dot(b,vec3(.33));
    color += w*a*(.62+l*(layer>1.5&&layer<2.5?1.9:3.6));
    vec3 n = texture(uGroundNormal,vec3(q,layer)).rgb*2.-1.;
    bump += w*n;
    total += w;
  }
  #endif
`,sv=`
  #ifdef PORTALS
  for (int i=0;i<PORTALS;i++){
    vec3 d = vWorld-uPortal[i].xyz;
    float along = d.x*cos(uPortal[i].w)+d.z*sin(uPortal[i].w), across = -d.x*sin(uPortal[i].w)+d.z*cos(uPortal[i].w);
    if (abs(across)<uPortalSize[i].x && d.y<uPortalSize[i].y && abs(along)<uPortalSize[i].z) discard;
  }
  #endif
  {
    vec3 up = normalize(vSlope);
    vec2 p = vWorld.xz;
    float dist = length(vWorld-cameraPosition);
    vec3 sky = satellite(p);
    vec3 land = sky;
    landNormal = up;
    #ifndef FAR
    vec4 splat = texture2D(uSplat,(p-uNearBox.xy)*uNearBox.zw);
    float close = 1.-smoothstep(70.,260.,dist);
    if (close>0.){
      vec3 color = vec3(0.), bump = vec3(0.); float total = 0.;
      float patchy = soft(p*.11)*.6+soft(p*.43)*.4;
      float rocky = clamp(max(vCut,smoothstep(.74,.56,up.y))*1.3-patchy*.3,0.,1.);
      float forest = splat.r*(1.-rocky);
      float field = splat.g*(1.-rocky)*(1.-splat.r);
      float bare = splat.b*(1.-rocky)*(1.-splat.r);
      float green = clamp(1.-forest-field-bare-rocky,0.,1.);
      // How green the satellite saw this spot; weeds creep in wherever nobody drives or builds.
      float alive = smoothstep(.84,1.12,sky.g/max(sky.r,.002));
      float lush = uSeason.y;
      float weeds = clamp(smoothstep(.62-.35*alive-.25*lush,.86-.42*alive-.25*lush,patchy)+alive*.35,0.,1.);
      float dry = uSeason.x*(1.-.7*alive);
      // Vacant lots and yards: grass with worn, sandy spots rather than plain gravel.
      float lot = bare*(.35+.5*lush)*smoothstep(.30,.62,patchy+.25*alive);
      bare -= lot;
      green += lot;
      float cover = green*(.62+.38*weeds)+(field*.9+bare*.5)*weeds;
      float grass = cover*(1.-dry)+forest*.16*weeds;
      float straw = cover*dry;
      lay(0.,grass,p,color,bump,total);
      lay(1.,forest*(1.-.16*weeds),p,color,bump,total);
      lay(2.,field*(1.-.9*weeds)+green*.38*(1.-weeds)+bare*.5*(1.-weeds),p,color,bump,total);
      lay(4.,bare*(.5-.45*weeds),p,color,bump,total);
      lay(5.,straw,p,color,bump,total);
      if (rocky>.03){
        vec2 q = abs(up.x)>abs(up.z) ? vWorld.zy : vWorld.xy;
        lay(3.,rocky,q*.42,color,bump,total);
      }
      color /= max(total,.001);
      bump /= max(total,.001);
      color = mix(color,color*uGrassTone,clamp(grass+straw,0.,1.));
      // Keep the hue the satellite saw, with the structure of the material.
      float lum = dot(color,vec3(.3,.59,.11));
      float seen = dot(sky,vec3(.3,.59,.11));
      vec3 tinted = sky*clamp(lum/max(seen,.004),.35,2.6);
      float trust = mix(.42,.12,max(max(forest,rocky),grass*.75*lush));
      vec3 near = mix(color,tinted,trust)*mix(1.,clamp(seen/max(lum,.004),.6,1.5),.35);
      land = mix(land*mix(1.,.62,splat.r),near,close);
      float bumpy = close*(1.-smoothstep(14.,62.,dist));
      landNormal = normalize(up+(vec3(1.,0.,0.)*bump.x-vec3(0.,0.,1.)*bump.y)*1.15*bumpy);
      land *= mix(1.,clamp(.45+bump.z*.0+ (bump.z*.5+.5)*.78,.3,1.25),bumpy);
    } else land *= mix(1.,.62,splat.r);
    float hill = splat.r*smoothstep(uTreeReach*.66,uTreeReach*.94,dist);
    if (hill>.01) land = mix(land,canopy(p,dist,splat.a/max(splat.r,.01),sky,landNormal),min(1.,hill*1.25));
    #else
    {
      // Beyond the survey, dark and steep means wooded.
      float lum = dot(sky,vec3(.3,.59,.11)), wood = smoothstep(.105,.06,lum)*smoothstep(.995,.93,up.y);
      if (wood>.01 && dist<9000.) land = mix(land,canopy(p,dist,.3,sky,landNormal),wood);
      // Lakes past the edge of the survey still mirror the sky.
      farWater = smoothstep(.040,.022,sky.r+sky.b*.4)*smoothstep(.9990,.99985,up.y);
    }
    #endif
    #ifdef PAINT
    vec4 paint = texture2D(uPaint,(p-uTile.xy)*uTile.z);
    // Old lanes do not run up the face of a cutting.
    paint *= smoothstep(.70,.86,up.y);
    if (paint.a>.004){
      vec3 c = paint.rgb/paint.a; c = pow(c,vec3(2.2));
      float grit = soft(p*2.7)*.5+soft(p*9.)*.5;
      c *= .78+.44*grit;
      land = mix(land,c,paint.a);
      landNormal = normalize(mix(landNormal,up,paint.a*.8));
      landRough = mix(landRough,.86,paint.a);
    }
    #endif
    // Melting patches keep winter ground from looking flat.
    diffuseColor.rgb = land;
  }
`,pu={spring:.32,summer:0,autumn:.5,winter:1},rv={spring:.75,summer:1,autumn:.45,winter:.1},mu={spring:[1.06,1.12,.92],summer:[.94,1.06,.86],autumn:[1.16,.98,.84],winter:[1.04,.96,.88]},av={spring:[[.09,.125,.026],[.105,.14,.03],[.072,.108,.024],[.13,.135,.055],[.026,.042,.017],[.034,.052,.02]],summer:[[.034,.066,.015],[.044,.079,.018],[.028,.057,.014],[.05,.083,.02],[.022,.04,.015],[.028,.048,.017]],autumn:[[.2,.094,.026],[.24,.152,.034],[.145,.108,.03],[.195,.07,.026],[.034,.05,.019],[.044,.06,.022]],winter:[[.12,.096,.076],[.105,.086,.07],[.135,.112,.09],[.092,.078,.064],[.027,.043,.02],[.034,.05,.022]]};class ov{constructor(t,e,n,i,r,a,o){this.ground=t,this.features=e,this.quality=n,this.season=i,this.group.name="terrain",this.portals=o;const{x0:l,z0:c,pack:h}=t;this.uniforms={uNear:{value:r.near},uFar:{value:r.far},uSplat:{value:lv(t)},uNearBox:{value:new fe(l,c,1/(h.coverCols*10),1/(h.coverRows*10))},uFarBox:{value:new fe(h.far.x,h.far.z,1/h.far.size,1/h.far.size)},uScale:{value:r.scale},uSeason:{value:new fe(pu[i],rv[i],0,0)},uGrassTone:{value:new U(...mu[i])},uGround:{value:a.ground},uGroundNormal:{value:a.normal},uCrown:{value:av[i].map(u=>new fe(...u,1))},uTreeReach:{value:n.trees},uPortal:{value:o.map(u=>new fe(u.x,u.y,u.z,u.angle))},uPortalSize:{value:o.map(u=>new fe(u.half,u.height,u.depth,0))}},this.plain=this.material(""),this.distant=this.material("FAR"),this.plan(),this.horizon()}ground;features;quality;season;group=new pn;tiles=[];uniforms;plain;distant;index=new Map;soil=new Map;portals;setPictures(t,e){this.season=e,this.uniforms.uNear.value=t.near,this.uniforms.uFar.value=t.far,this.uniforms.uScale.value=t.scale,this.uniforms.uSeason.value.x=pu[e],this.uniforms.uGrassTone.value.fromArray(mu[e])}material(t,e={}){const n=new Nn({roughness:.94,metalness:0}),i=(t?`#define ${t}
`:"")+(this.portals.length&&t!=="FAR"?`#define PORTALS ${this.portals.length}
`:"");return Ke(n,{id:"land"+t+this.portals.length,porous:.75,outdoors:!0,uniforms:{...this.uniforms,...e},vertex:r=>r.replace("#include <common>",`#include <common>
varying vec3 vSlope;
${t==="FAR"?"":`attribute float cut;
varying float vCut;`}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSlope = objectNormal;
${t==="FAR"?"":"vCut = cut;"}`),fragment:r=>i+r.replace("float skyOpen",iv+`
float skyOpen`).replace("#include <map_fragment>",sv).replace("#include <roughnessmap_fragment>","float roughnessFactor = landRough;").replace("#include <opaque_fragment>",`outgoingLight = mix(outgoingLight,hazeColor(normalize(vWorld-cameraPosition))*.72,farWater);
#include <opaque_fragment>`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = normalize((viewMatrix*vec4(landNormal,0.)).xyz);`)})}plan(){const{x0:t,z0:e,x1:n,z1:i,route:r}=this.ground,a=r.points.filter((h,u)=>u%32===0),o=(h,u,f)=>{let d=1e9;for(const v of a){const p=Math.max(h-v.x,0,v.x-h-f),m=Math.max(u-v.z,0,v.z-u-f);d=Math.min(d,p*p+m*m)}return Math.sqrt(d)},l=this.quality.terrain,c=(h,u,f)=>{const d=o(h,u,f);if(f===1024&&d<1300||f===512&&d<620){const p=f/2;for(const[m,g]of[[0,0],[p,0],[0,p],[p,p]])c(h+m,u+g,p);return}const v=f===1024?64:f===512?32:d<24?4:d<230?8*l:16;this.tiles.push({x:h,z:u,size:f,step:v,gap:d})};for(let h=t;h<n;h+=1024)for(let u=e;u<i;u+=1024)c(h,u,1024)}indices(t){let e=this.index.get(t);if(!e){const n=t+1,i=[];for(let a=0;a<t;a++)for(let o=0;o<t;o++){const l=a*n+o;(a+o)%2?i.push(l,l+n,l+1,l+1,l+n,l+n+1):i.push(l,l+n,l+n+1,l,l+n+1,l+1)}const r=n*n;for(let a=0;a<t;a++){const o=[[a,a+1,0],[t*n+a+1,t*n+a,1],[(a+1)*n,a*n,2],[a*n+t,(a+1)*n+t,3]];for(const[l,c,h]of o){const u=h===1||h===2,f=r+h*n+(u?a+1:a),d=r+h*n+(u?a:a+1);i.push(l,c,f,c,d,f)}}this.index.set(t,e=Uint16Array.from(i))}return e}build(t){const{x:e,z:n,size:i,step:r}=t,{ground:a}=this,o=i/r,l=o+1,c=o+3,h=new Float32Array(c*c);let u=1e9,f=-1e9;for(let w=0;w<c;w++)for(let S=0;S<c;S++){const A=a.height(e+(S-1)*r,n+(w-1)*r,r<=16);h[w*c+S]=A,A<u&&(u=A),A>f&&(f=A)}const d=l*l+4*l,v=new Float32Array(d*3),p=new Int8Array(d*4),m=new Uint8Array(d),g=(w,S,A,T)=>{const b=(S+1)*c+A+1,M=h[b-1]-h[b+1],R=h[b-c]-h[b+c],E=127/Math.hypot(M,2*r,R);v[3*w]=A*r,v[3*w+1]=h[b]-T,v[3*w+2]=S*r,p[4*w]=M*E,p[4*w+1]=2*r*E,p[4*w+2]=R*E,r<=8&&(m[w]=a.cutting(e+A*r,n+S*r)*255)},y=r*.5+.6;for(let w=0,S=0;w<l;w++)for(let A=0;A<l;A++,S++)g(S,w,A,0);for(let w=0;w<l;w++)g(l*l+w,0,w,y),g(l*l+l+w,o,w,y),g(l*l+2*l+w,w,0,y),g(l*l+3*l+w,w,o,y);const _=new ye;_.setAttribute("position",new Kt(v,3)),_.setAttribute("normal",new Kt(p,4,!0)),_.setAttribute("cut",new Kt(m,1,!0)),_.setIndex(new Kt(this.indices(o),1)),_.boundingSphere=new ri(new U(i/2,(u+f)/2,i/2),Math.hypot(i*.7072,(f-u)/2+y));const x=t.mesh=new be(_,this.plain);x.position.set(e,0,n),x.updateMatrix(),x.matrixAutoUpdate=!1,x.receiveShadow=!0,x.castShadow=t.gap<260,this.group.add(x)}paint(t){const{route:e}=this.ground,n=[];if(t.gap<20)for(let i=0;i<e.length;i+=4){const r=e.points[i];r.x>t.x-24&&r.x<t.x+It+24&&r.z>t.z-24&&r.z<t.z+It+24&&n.push(i)}t.painted=P8(this.features,e,n,t.x,t.z,t.gap<40?this.quality.paint:256,this.season,this.quality.anisotropy),this.soil.set(t.x+","+t.z,t.painted),t.mesh.material=this.material("PAINT",{uPaint:{value:t.painted.texture},uTile:{value:new U(t.x,t.z,1/It)}})}unpaint(t){t.mesh.material.dispose(),t.mesh.material=this.plain,t.painted.texture.dispose(),t.painted=void 0,this.soil.delete(t.x+","+t.z)}ready(t,e){return this.soil.has(t+","+e)}fertile(t,e){const n=Math.floor(t/It)*It,i=Math.floor(e/It)*It,r=this.soil.get(n+","+i);return r?r.soil[Math.floor((e-i)/2)*Ls+Math.floor((t-n)/2)]===1:!0}update(t,e,n){const i=performance.now(),r=o=>Math.hypot(o.x+o.size/2-t,o.z+o.size/2-e)-o.size*.7,a=[];for(const o of this.tiles){const l=r(o);o.mesh?o.size===It&&(!o.painted&&o.gap<420&&l<720?a.push([l+60,o]):o.painted&&l>1050&&this.unpaint(o)):l<3600&&a.push([l+(o.size>256?300:0),o])}if(!a.length)return!1;a.sort((o,l)=>o[0]-l[0]);for(const[,o]of a)if(o.mesh?this.paint(o):this.build(o),performance.now()-i>n)return!0;return!0}horizon(){const{far:t,box:e}=this.ground.pack,{data:n,cols:i,step:r}=t,a=this.quality.terrain,o=Math.floor((i-1)/a),l=r*a,c=Math.ceil(o/8);for(let h=0;h<o;h+=c)for(let u=0;u<o;u+=c){const f=Math.min(c,o-h),d=Math.min(c,o-u),v=d+1,p=new Float32Array(v*(f+1)*3),m=new Int8Array(v*(f+1)*4),g=[],y=(w,S)=>n[de(w,0,o)*a*i+de(S,0,o)*a];for(let w=0,S=0;w<=f;w++)for(let A=0;A<=d;A++,S++){const T=t.x+(u+A)*l,b=t.z+(h+w)*l,M=Math.min(T-e[0],e[2]-T,b-e[1],e[3]-b),R=y(h+w,u+A-1)-y(h+w,u+A+1),E=y(h+w-1,u+A)-y(h+w+1,u+A),P=127/Math.hypot(R,2*l,E);p[3*S]=T,p[3*S+1]=y(h+w,u+A)-(M>-l?14:0)+(gn(T*.004,b*.004)-.5)*8,p[3*S+2]=b,m[4*S]=R*P,m[4*S+1]=2*l*P,m[4*S+2]=E*P,w<f&&A<d&&M<l*1.2&&g.push(S,S+v,S+1,S+1,S+v,S+v+1)}if(!g.length)continue;const _=new ye;_.setAttribute("position",new Kt(p,3)),_.setAttribute("normal",new Kt(m,4,!0)),_.setIndex(g),_.computeBoundingSphere();const x=new be(_,this.distant);x.matrixAutoUpdate=!1,x.name="horizon",this.group.add(x)}}dispose(){this.group.removeFromParent();for(const t of this.tiles)t.painted&&this.unpaint(t),t.mesh?.geometry.dispose();this.plain.dispose(),this.distant.dispose(),this.uniforms.uSplat.value.dispose()}}function lv(s){const{cover:t,coverCols:e,coverRows:n}=s.pack,i=new Uint8Array(t.length*4);for(let a=0;a<t.length;a++){const o=t[a];i[4*a]=o===ue.Broadleaf||o===ue.Conifer?255:o===ue.Orchard?60:0,i[4*a+1]=o===ue.Field?255:o===ue.Paddy?200:o===ue.Orchard?90:0,i[4*a+2]=o===ue.Built?255:o===ue.Rock?230:o===ue.Water?200:0,i[4*a+3]=o===ue.Conifer?255:0}const r=new $s(i,e,n,dn);return r.minFilter=on,r.magFilter=ge,r.generateMipmaps=!0,r.needsUpdate=!0,r}const Dt={AptFront:0,AptRear:4,Villa:6,Upstairs:10,Office:14,House:16,Door:18,Plaster:19,Panel:20,PanelWindow:21,Shutter:22,School:23,Front:24,Pilotis:32,Lobby:33,Film:34,Tile:35,Metal:36,Number:37},Gn=[1,1,1];class Gf{p=[];n=[];t=[];c=[];s=[];i=[];quad(t,e,n,i,r,a,o,l,c){const h=e[0]-t[0],u=e[1]-t[1],f=e[2]-t[2],d=i[0]-t[0],v=i[1]-t[1],p=i[2]-t[2];let m=u*p-f*v,g=f*d-h*p,y=h*v-u*d;const _=Math.hypot(m,g,y)||1;m/=_,g/=_,y/=_;const x=this.p.length/3;this.p.push(...t,...e,...n,...i),this.t.push(r[0],r[1],r[2],r[1],r[2],r[3],r[0],r[3]);for(let w=0;w<4;w++)this.n.push(m,g,y),this.c.push(...l),this.s.push(a,o,c);this.i.push(x,x+1,x+2,x,x+2,x+3)}tri(t,e,n,i,r,a,o){const l=this.p.length/3,c=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],h=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],u=[c[1]*h[2]-c[2]*h[1],c[2]*h[0]-c[0]*h[2],c[0]*h[1]-c[1]*h[0]],f=Math.hypot(...u)||1;this.p.push(...t,...e,...n),this.t.push(...i);for(let d=0;d<3;d++)this.n.push(u[0]/f,u[1]/f,u[2]/f),this.c.push(...a),this.s.push(r,1,o);this.i.push(l,l+1,l+2)}box(t,e,n,i,r,a,o,l,c=Dt.Plaster,h=4){const u=Math.cos(o),f=Math.sin(o),d=(g,y,_)=>[t+(g*i*u+_*a*f)/2,e+y*r,n+(-g*i*f+_*a*u)/2],v=i/h,p=r/h,m=a/h;this.quad(d(-1,0,1),d(1,0,1),d(1,1,1),d(-1,1,1),[0,0,v,p],c,1,l,1),this.quad(d(1,0,-1),d(-1,0,-1),d(-1,1,-1),d(1,1,-1),[0,0,v,p],c,1,l,1),this.quad(d(1,0,1),d(1,0,-1),d(1,1,-1),d(1,1,1),[0,0,m,p],c,1,l,1),this.quad(d(-1,0,-1),d(-1,0,1),d(-1,1,1),d(-1,1,-1),[0,0,m,p],c,1,l,1),this.quad(d(-1,1,1),d(1,1,1),d(1,1,-1),d(-1,1,-1),[0,0,v,m],Dt.Plaster,1,l,1)}geometry(t,e){const n=this.p.length/3,i=new Float32Array(this.p.length),r=new Int8Array(n*4),a=new Uint8Array(n*4),o=new Uint8Array(n*4),l=new ye;for(let c=0;c<n;c++){i[3*c]=this.p[3*c]-t,i[3*c+1]=this.p[3*c+1],i[3*c+2]=this.p[3*c+2]-e;for(let h=0;h<3;h++)r[4*c+h]=this.n[3*c+h]*127,a[4*c+h]=de(Math.sqrt(this.c[3*c+h])*170,0,255),o[4*c+h]=this.s[3*c+h]}return l.setAttribute("position",new Kt(i,3)),l.setAttribute("normal",new Kt(r,4,!0)),l.setAttribute("uv",new Kt(new Float32Array(this.t),2)),l.setAttribute("aTint",new Kt(a,4,!0)),l.setAttribute("aSkin",new Kt(o,4)),l.setIndex(n>65535?new Kt(new Uint32Array(this.i),1):new Kt(new Uint16Array(this.i),1)),l.computeBoundingSphere(),l}}let cv;const hv=(s,t,e)=>cv??=Promise.all([Qo(s+"facade.webp",t,e),Qo(s+"facade-relief.webp",t,e)]);class uv{material;night={value:new U(0,0,0)};constructor([t,e]){const n=new Nn({roughness:.86});Object.assign(n,{defines:{STANDARD:"",USE_UV:""}}),this.material=Ke(n,{id:"facade",porous:.35,outdoors:!0,uniforms:{uFacade:{value:t},uRelief:{value:e},uNight:this.night},vertex:i=>i.replace("#include <common>",`#include <common>
attribute vec4 aTint;
attribute vec4 aSkin;
varying vec3 vTint;
flat varying vec3 vSkin;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTint = aTint.rgb*aTint.rgb*2.25;
vSkin = aSkin.xyz;`),fragment:i=>i.replace("float skyOpen",`varying vec3 vTint;
flat varying vec3 vSkin;
uniform highp sampler2DArray uFacade;
uniform highp sampler2DArray uRelief;
uniform vec3 uNight;
            float dice(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*27183.17); }
            float glass = 0., lampOn = 0.;
vec3 relief = vec3(0.,0.,1.), signLight = vec3(0.);
float skyOpen`).replace("#include <map_fragment>",`
            {
              vec2 cell = floor(vUv), q = fract(vUv);
              q.y = 1.-q.y;
              float seed = vSkin.z, d = dice(cell+seed*3.7);
              float layer = floor(vSkin.x+.5)+floor(d*.999*floor(vSkin.y+.5));
              vec2 gx = dFdx(vUv)*vec2(1.,-1.), gy = dFdy(vUv)*vec2(1.,-1.);
              vec3 c = textureGrad(uFacade,vec3(q,layer),gx,gy).rgb;
              vec3 m = textureGrad(uRelief,vec3(q,layer),gx,gy).rgb;
              c *= c*(c*.25+.75);
              glass = smoothstep(.6,.9,m.b);
              float glow = smoothstep(.08,.4,m.b)*(1.-smoothstep(.45,.6,m.b));
              relief = vec3(m.xy*2.-1.,0.);
              float dist = length(vWorld-cameraPosition);
              // Weathering below roofs and along the ground.
              float dirt = dice(floor(vWorld.xz*.9+vWorld.y*.13))*.5+.5;
              diffuseColor.rgb = c*mix(vTint,vec3(1.),max(glass,glow))*mix(1.,.93+.09*dirt,1.-smoothstep(40.,160.,dist));
              float lit = step(dice(cell*1.7+seed+3.),uNight.x);
              vec3 warm = mix(vec3(1.,.72,.42),vec3(.86,.93,1.),step(.78,dice(cell+seed*9.1)));
              signLight = glass*lit*warm*(.35+2.4*c)*uNight.y+glow*c*uNight.z;
            }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(roughness,.07,glass);").replace("#include <normal_fragment_maps>",`
            {
              vec3 e0 = dFdx(-vViewPosition), e1 = dFdy(-vViewPosition);
              vec2 s0 = dFdx(vUv), s1 = dFdy(vUv);
              vec3 a1 = cross(e1,normal), a0 = cross(normal,e0);
              vec3 T = a1*s0.x+a0*s1.x, B = a1*s0.y+a0*s1.y;
              float k = max(dot(T,T),dot(B,B));
              if (k>0.) normal = normalize(normal+(T*relief.x+B*relief.y)*inversesqrt(k)*.9*(1.-smoothstep(60.,200.,length(vViewPosition))));
              // Panes are never perfectly aligned.
              if (glass>.5) normal = normalize(normal+(viewMatrix*vec4((dice(floor(vUv*4.)+vSkin.z)-.5)*.05,(dice(floor(vUv*4.)+7.)-.5)*.05,0.,0.)).xyz);
            }`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += signLight;")})}setLight(t){t==="night"?this.night.value.set(.36,.16,.075):t==="sunset"?this.night.value.set(.2,.42,.55):this.night.value.set(0,0,0)}}const h1=[[.07,.17,.34],[.42,.14,.06],[.13,.14,.15],[.2,.11,.075],[.09,.2,.13]],u1=[[.92,.9,.85],[.86,.8,.68],[.95,.94,.92],[.8,.72,.62],[.72,.76,.76],[.9,.82,.74]],gu=[[.45,.33,.25],[.33,.42,.55],[.5,.48,.44],[.36,.48,.4],[.62,.42,.3]];function Wf(s,t,e,n){const i=t.ring.length/2,r=Array.from({length:i},(E,P)=>new Mt(t.ring[2*P],t.ring[2*P+1]));di.area(r)>0&&r.reverse();const a=Math.floor(Xt(t.x*3.1,t.z*2.7)*251),o=E=>Xt(a+E*17,Math.floor(t.x)+E);let l=1e9,c=0;for(const E of r){const P=e.height(E.x,E.y);l=Math.min(l,P),c+=P}const h=l+de((c/i-l)*.6,0,1.6),u=l-.7,f=r.map((E,P)=>{const C=r[(P+1)%i],F=C.x-E.x,D=C.y-E.y,O=Math.hypot(F,D)||.001;return{a:E,b:C,length:O,nx:-D/O,nz:F/O}}),d=f.reduce((E,P)=>P.length>E.length?P:E),v=Math.atan2(-(d.b.y-d.a.y),d.b.x-d.a.x),p=(E,P,C,F,D,O,k,X,q=0)=>s.quad([E.a.x,P,E.a.y],[E.b.x,P,E.b.y],[E.b.x,C,E.b.y],[E.a.x,C,E.a.y],[0,q,O,q+k],F,D,X,a),m=(E,P)=>Math.max(1,Math.round(E/P)),g=E=>{for(const P of f)h-u>.05&&p(P,u,h,Dt.Plaster,1,P.length/4,.3,E)},y=(E,P,C=Dt.Plaster)=>{for(const[F,D,O]of di.triangulateShape(r,[])){const k=vt=>[vt.x,E,vt.y],X=[r[F],r[D],r[O]].flatMap(vt=>[vt.x/6,vt.y/6]),[q,it,et]=[r[F],r[D],r[O]];(it.x-q.x)*(et.y-q.y)-(it.y-q.y)*(et.x-q.x)<0?s.tri(k(q),k(it),k(et),X,C,P,a):s.tri(k(q),k(et),k(it),[X[0],X[1],X[4],X[5],X[2],X[3]],C,P,a)}},[_,x,w]=t.tone,S=()=>x>_*1.12||o(1)<.42?[.1+o(2)*.05,.24+o(3)*.07,.16]:o(2)<.75?[.36,.35,.33]:[.26,.16,.12],A=()=>{const E=w>_*1.12?h1[0]:_>w*1.7?h1[1]:h1[2+Math.floor(o(4)*3)],P=.8+o(5)*.5;return[E[0]*P,E[1]*P,E[2]*P]},T=(E,P,C=!0)=>{const F=E+1.05;for(const O of f)p(O,E,F,Dt.Plaster,1,O.length/4,.28,P);y(E+.12,S());const D=Math.abs(di.area(r));if(C&&D>55&&i<14){const O=t.x+Math.cos(v)*d.length*(o(6)-.5)*.3,k=t.z-Math.sin(v)*d.length*(o(6)-.5)*.3;if(s.box(O,E,k,3.4,2.7,3.2,v,P),n&&o(7)>.45){const X=Math.cos(v+1.2),q=Math.sin(v+1.2);s.box(O+X*3.4,E+.1,k-q*3.4,1.5,1.7,1.5,v+.4,o(8)>.5?[.78,.58,.08]:[.12,.3,.55])}if(n)for(let X=0;X<3;X++)o(20+X)>.5&&s.box(O+(o(23+X)-.5)*7,E+.12,k+(o(26+X)-.5)*7,.9,.75,.4,v,[.82,.83,.82])}},b=(E,P,C,F,D,O,k)=>{if(i!==4)return!1;const X=f[0].length+f[2].length>=f[1].length+f[3].length?0:1,q=[0,1,2,3].map(_t=>f[(_t+X)%4]),it=(q[1].length+q[3].length)/2,et=(q[0].length+q[2].length)/2;if(it<2.5||Math.abs(q[0].length-q[2].length)>et*.4)return!1;const lt=de(it*F,.6,7),vt=(_t,Gt,qt)=>[_t.x+(Gt.nx+qt.nx)*O,_t.y+(Gt.nz+qt.nz)*O],ht=vt(q[0].a,q[3],q[0]),j=vt(q[0].b,q[0],q[1]),rt=vt(q[2].a,q[1],q[2]),pt=vt(q[2].b,q[2],q[3]),xt=E-O*F*1.4,bt=(_t,Gt)=>[(_t[0]+Gt[0])/2,(_t[1]+Gt[1])/2],Ut=bt(pt,ht),te=bt(j,rt),V=D?Math.min(.45,it*.5/et)*D:0,ut=[Ut[0]+(te[0]-Ut[0])*V,E+lt,Ut[1]+(te[1]-Ut[1])*V],ft=[te[0]+(Ut[0]-te[0])*V,E+lt,te[1]+(Ut[1]-te[1])*V],ot=_t=>[_t[0],xt,_t[1]],ct=C===Dt.Tile?3:6,mt=Math.hypot(it/2+O,lt)/ct,yt=et/ct;if(s.quad(ot(ht),ot(j),ft,ut,[0,0,yt,mt],C,1,P,a),s.quad(ot(rt),ot(pt),ut,ft,[0,0,yt,mt],C,1,P,a),D)s.tri(ot(j),ot(rt),ft,[0,0,it/ct,0,it/ct/2,mt],C,P,a),s.tri(ot(pt),ot(ht),ut,[0,0,it/ct,0,it/ct/2,mt],C,P,a);else for(const[_t,Gt,qt]of[[q[1].a,q[1].b,ft],[q[3].a,q[3].b,ut]])s.tri([_t.x,E,_t.y],[Gt.x,E,Gt.y],[(_t.x+Gt.x)/2,qt[1]-.12,(_t.y+Gt.y)/2],[0,0,it/4,0,it/8,lt/4],k.layer,k.tint,a);return!0},M=h+t.height,R=u1[Math.floor(o(9)*u1.length)];switch(t.kind){case le.Apartment:{const E=Math.max(2,Math.round(t.height/2.85)),P=Math.floor(Xt(Math.floor(t.x/260),Math.floor(t.z/260))*97),C=u1[[0,2,5,2][P%4]],F=gu[P%gu.length],D=Math.min(3,E-1),O=E>8?2:1,k=h+D*2.85,X=h+(E-O)*2.85,q=h+E*2.85;g(F);for(const et of f){const lt=et.length>11,vt=et.nz>.25||Math.abs(et.nz)<=.25&&et.nx>0;if(et.length<1.2){p(et,h,q,Dt.Plaster,1,et.length/4,4,C);continue}if(lt&&vt){const ht=m(et.length,4.1);p(et,h,k,Dt.AptFront,4,ht,D,F.map(j=>j*1.25)),p(et,k,X,Dt.AptFront,4,ht,E-D-O,C,D),p(et,X,q,Dt.AptFront,4,ht,O,F.map(j=>.35+j*.8),E-O)}else if(lt){const ht=m(et.length,4.1);p(et,h,h+2.85,Dt.Lobby,1,Math.max(1,Math.round(ht/3)),1,F),p(et,h+2.85,X,Dt.AptRear,2,ht,E-1-O,C,1),p(et,X,q,Dt.AptRear,2,ht,O,F.map(j=>.35+j*.8),E-O)}else if(p(et,h,k,Dt.Plaster,1,1,1,F),p(et,k,q,Dt.Plaster,1,1,E/4,C),et.length>7.5&&E>7){const ht=Math.min(et.length*.72,8.5),j=(et.a.x+et.b.x)/2+et.nx*.06,rt=(et.a.y+et.b.y)/2+et.nz*.06,pt=(et.b.x-et.a.x)/et.length,xt=(et.b.y-et.a.y)/et.length,bt=q-ht-2.4;s.quad([j-pt*ht/2,bt,rt-xt*ht/2],[j+pt*ht/2,bt,rt+xt*ht/2],[j+pt*ht/2,bt+ht,rt+xt*ht/2],[j-pt*ht/2,bt+ht,rt-xt*ht/2],[.02,.02,.98,.98],Dt.Number+a%5,1,C,a)}}for(const et of f)p(et,q,q+1.3,Dt.Plaster,1,et.length/4,.3,F);y(q+.2,[.4,.39,.37]);const it=Math.max(1,Math.round(d.length/22));for(let et=0;et<it;et++){const lt=(et+.5)/it-.5;s.box(t.x+Math.cos(v)*d.length*lt,q,t.z-Math.sin(v)*d.length*lt,6.4,4.6,Math.min(6.5,t.radius),v,C),s.box(t.x+Math.cos(v)*d.length*lt,q+4.6,t.z-Math.sin(v)*d.length*lt,7.2,.35,Math.min(7.2,t.radius+.6),v,F)}return}case le.House:{const E=t.height>5,P=o(10)<.34,C=P?Dt.Villa+Math.floor(o(11)*4):Dt.House+(o(11)>.6?1:0),F=P?Gn:R;g([.5,.49,.46]);for(const O of f){const k=m(O.length,3.5),X=E?2:1;if(O===d&&k>1){const q=1/k,it=et=>new Mt(O.a.x+(O.b.x-O.a.x)*et,O.a.y+(O.b.y-O.a.y)*et);p({...O,b:it(q),length:O.length*q},h,h+t.height/X,Dt.Door,1,1,1,R),p({...O,a:it(q),length:O.length*(1-q)},h,h+t.height/X,C,1,k-1,1,F),E&&p(O,h+t.height/2,M,C,1,k,1,F,1)}else O.length>2.4?p(O,h,M,C,1,k,X,F):p(O,h,M,Dt.Plaster,1,O.length/4,t.height/4,P?[.5,.3,.22]:R)}const D=o(12)<.62;if(o(13)<.76&&b(M,A(),D?Dt.Tile:Dt.Metal,.26,o(14)>.5?1:0,.55,{layer:Dt.Plaster,tint:R}))return;T(M,R,E);return}case le.Villa:{const E=Math.max(2,Math.round(t.height/2.9)),P=Dt.Villa+Math.floor(o(11)*4),C=o(15)<.55,F=h+t.height/E;g([.45,.44,.41]);for(const D of f){if(D.length<2.2){p(D,h,M,P,1,.4,E,Gn);continue}p(D,h,F,C?Dt.Pilotis:Dt.Lobby,1,m(D.length,C?4.6:6),1,Gn),p(D,F,M,P,1,m(D.length,3.7),E-1,Gn,1)}T(M,[.62,.58,.52]);return}case le.Shop:case le.Hotel:case le.Office:case le.Public:{const E=Math.max(1,Math.round(t.height/3.5)),P=Math.min(t.height,3.9),C=h+P,F=t.kind===le.Shop,D=t.kind===le.Office||t.kind===le.Public,O=D?o(16)>.5?Dt.Office+1:Dt.Office:t.kind===le.Hotel?o(16)>.5?Dt.Villa+3:Dt.Villa+1:o(16)>.5?Dt.Villa+Math.floor(o(17)*4):Dt.House;g([.42,.41,.39]);for(const k of f){const X=k.length>5.2&&(k.length>d.length*.55||o(30+Math.round(k.nx*3))>.6);if(k.length<1.6){p(k,h,M,Dt.Plaster,1,.4,E,R);continue}if(F&&X?p(k,h,C,Dt.Front,8,m(k.length,5.4),1,Gn):p(k,h,C,X?Dt.Lobby:Dt.Plaster,1,m(k.length,X?7:5),1,X?Gn:R),M-C>1.5){const q=Math.max(1,E-1);F&&X&&n?p(k,C,M,Dt.Upstairs,4,m(k.length,5),q,Gn,1):p(k,C,M,O,1,m(k.length,D?3.4:3.8),q,D||O>=Dt.Villa&&O<Dt.Villa+4?Gn:R,1)}}if(T(M,D?[.55,.56,.55]:R),t.kind===le.Hotel){const k=Math.min(9,d.length*.6);s.box(t.x,M+1,t.z,k,2.6,.5,v,[.62,.16,.1])}return}case le.School:{const E=Math.max(1,Math.round(t.height/3.6));g([.5,.48,.45]);for(const P of f)P.length<4?p(P,h,M,Dt.Plaster,1,P.length/4,E,[.78,.56,.42]):p(P,h,M,Dt.School,1,m(P.length,4.5),E,Gn);T(M,[.86,.84,.79]);return}case le.Factory:case le.Barn:case le.Shed:{const E=w>_*1.1,P=E?[.1,.24,.46]:_>w*1.8?[.4,.15,.08]:[de(_*2.2,.2,.75),de(x*2.1,.2,.75),de(w*2.2,.2,.75)],C=t.kind===le.Factory?o(18)>.6?[.62,.7,.76]:[.9,.9,.88]:[.62,.6,.55],F=t.kind===le.Factory?6.4:4.4;g([.45,.44,.41]);for(const D of f){const O=m(D.length,F);if(t.height>6){const k=h+t.height*.56;p(D,h,k,D.length>14?Dt.PanelWindow:Dt.Panel,D.length>14?2:1,O,1,C),p(D,k,M,Dt.Panel,1,O,1,C,1)}else p(D,h,M,o(19)>.5&&D===d?Dt.Shutter:Dt.Panel,1,O,1,C)}if(b(M,P,Dt.Metal,t.kind===le.Factory?.1:.2,0,.4,{layer:Dt.Panel,tint:C}))return;for(const D of f)p(D,M,M+.9,Dt.Metal,1,D.length/6,.15,P);y(M+.3,P,Dt.Metal);return}case le.Greenhouse:{const E=Math.cos(v),P=-Math.sin(v);let C=1e9,F=-1e9,D=1e9,O=-1e9;for(const it of r){const et=(it.x-t.x)*E+(it.y-t.z)*P,lt=-(it.x-t.x)*P+(it.y-t.z)*E;C=Math.min(C,et),F=Math.max(F,et),D=Math.min(D,lt),O=Math.max(O,lt)}const k=Math.max(1,Math.round((O-D)/7.5)),X=(O-D)/k,q=(it,et,lt)=>[t.x+it*E-et*P,lt,t.z+it*P+et*E];for(let it=0;it<k;it++)for(let et=0;et<7;et++){const lt=pt=>[D+X*(it+.5-.5*Math.cos(pt/7*Math.PI)),l-.3+.9+Math.sin(pt/7*Math.PI)*Math.min(2.7,X*.42)],[vt,ht]=lt(et),[j,rt]=lt(et+1);s.quad(q(C,vt,ht),q(F,vt,ht),q(F,j,rt),q(C,j,rt),[0,et*.3,(F-C)/9,et*.3+.3],Dt.Film,1,[.95,.97,.96],a);for(const pt of[C,F])s.quad(q(pt,vt,l-.6),q(pt,j,l-.6),q(pt,j,rt),q(pt,vt,ht),[0,0,.2,.4],Dt.Film,1,[.86,.9,.88],a)}return}case le.Church:{g([.45,.42,.38]);for(const C of f)p(C,h,M,C.length<2?Dt.Plaster:Dt.Villa,1,m(C.length,4),Math.max(1,Math.round(t.height/4.5)),Gn);b(M,[.2,.12,.09],Dt.Tile,.42,0,.4,{layer:Dt.Villa,tint:Gn})||T(M,[.6,.42,.33],!1);const E=d.a.x*.85+t.x*.15,P=d.a.y*.85+t.z*.15;s.box(E,h,P,4,t.height+7,4,v,Gn,Dt.Villa,5);for(let C=0;C<5;C++)s.box(E,M+7+C*1.1,P,3.6-C*.72,1.12,3.6-C*.72,v,[.3,.32,.34],Dt.Metal);s.box(E,M+12.4,P,.28,3,.28,v,[1.6,.1,.06]),s.box(E,M+14,P,1.5,.28,.28,v,[1.6,.1,.06]);return}}}class fv{constructor(t,e,n,i){this.ground=t,this.index=e,this.facade=n,this.quality=i,this.group.name="town"}ground;index;facade;quality;group=new pn;tiles=new Map;build(t,e,n){const i=t*It,r=e*It,a=new Gf;for(const l of this.index.at(this.index.houses,i+1,r+1))Math.floor(l.x/It)!==t||Math.floor(l.z/It)!==e||Wf(a,l,this.ground,n<700);if(!a.i.length)return null;const o=new be(a.geometry(i,r),this.facade.material);return o.position.set(i,0,r),o.updateMatrix(),o.matrixAutoUpdate=!1,o.castShadow=o.receiveShadow=!0,o.name="town",this.group.add(o),o}update(t,e){const n=performance.now(),i=this.quality.buildings,r=Math.floor(t.x/It),a=Math.floor(t.z/It),o=Math.ceil(i/It),l=[];for(let h=-o;h<=o;h++)for(let u=-o;u<=o;u++){const f=Math.hypot((r+u+.5)*It-t.x,(a+h+.5)*It-t.z);f<i&&!this.tiles.has(r+u+","+(a+h))&&l.push([f,r+u,a+h])}l.sort((h,u)=>h[0]-u[0]);let c=l.length;for(const[h,u,f]of l)if(this.tiles.set(u+","+f,this.build(u,f,h)),c--,performance.now()-n>e)break;for(const[h,u]of this.tiles){const[f,d]=h.split(",").map(Number);Math.hypot((f+.5)*It-t.x,(d+.5)*It-t.z)>i+600&&(u&&(u.geometry.dispose(),this.group.remove(u)),this.tiles.delete(h))}return c>0}dispose(){this.group.removeFromParent();for(const t of this.tiles.values())t?.geometry.dispose()}}class Dn{constructor(t,e,n,i=0){this.x=t,this.y=e,this.z=n,this.angle=i,this.c=Math.cos(i),this.s=Math.sin(i)}x;y;z;angle;c;s;at=(t,e,n)=>[this.x+t*this.c+n*this.s,this.y+e,this.z-t*this.s+n*this.c];sub(t,e,n,i=0){const[r,a,o]=this.at(t,e,n);return new Dn(r,a,o,this.angle+i)}}class Yi{stone=new Fn;steel=new Fn;props=new Fn;glow=new Fn;panel=new Fn;walls=new Gf;box(t,e,n,i,r,a,o,l,c){const[h,u,f]=e.at(n,i+o/2,r);t.box([h,u,f],a,o,l,c,e.angle)}hall(t,e,n,i,r,a,o,l,c=0,h="fblr"){const u=[[-1,1,1,1],[1,1,1,-1],[1,-1,-1,-1],[-1,-1,-1,1]],f=Math.max(1,Math.round(n/o));"frbl".split("").forEach((d,v)=>{if(!h.includes(d))return;const[p,m,g,y]=u[v],_=v%2?i:e,x=Math.max(1,Math.round(_/a));this.walls.quad(t.at(p*e/2,c,m*i/2),t.at(g*e/2,c,y*i/2),t.at(g*e/2,c+n,y*i/2),t.at(p*e/2,c+n,m*i/2),[0,0,x,f],r,1,l,7)})}deck(t,e,n,i,r,a=.8){this.walls.box(...t.at(0,i-.25,0),e+.5,.4+a*.4,n+.5,t.angle,r)}giwa(t,e,n,i,r,a,o=[.115,.12,.125],l=.52){const c=e/2+a,h=n/2+a,u=Math.max(e*.12,c-h*.92),f=.32+a*.2,d=(A,T)=>i-a*.32+f*Math.max(Math.abs(A)/c,0)**4*Math.max(Math.abs(T)/h,0)**4,v=A=>r*(.62*A+.38*A*A),p=14,m=6,g=(A,T,b)=>{const M=(2*A-1)*(T<l?c+(u-c)*T/l:u),R=b*h*(1-T);return t.at(M,d(M,b*h)*(1-T)+i*T+v(T),R)},y=(A,T,b)=>{const M=T*l,R=(2*A-1)*h*(1-M),E=b*(c+(u-c)*M/l);return t.at(E,d(b*c,(2*A-1)*h)*(1-M)+i*M+v(M),R)},_=2.4;for(const A of[1,-1])for(let T=0;T<m;T++)for(let b=0;b<p;b++){const M=b/p,R=(b+1)/p,E=T/m,P=(T+1)/m,[C,F]=A>0?[M,R]:[R,M];if(this.walls.quad(g(C,E,A),g(F,E,A),g(F,P,A),g(C,P,A),[M*2*c/_,E*h*1.2/_,R*2*c/_,P*h*1.2/_],Dt.Tile,1,o,3),T<4&&b<8){const D=b/8,O=(b+1)/8,k=T/4,X=(T+1)/4,[q,it]=A>0?[O,D]:[D,O];this.walls.quad(y(q,k,A),y(it,k,A),y(it,X,A),y(q,X,A),[D*2*h/_,k*h/_,O*2*h/_,X*h/_],Dt.Tile,1,o,3)}}for(const A of[1,-1]){const T=y(0,1,A),b=y(1,1,A),M=t.at(A*u,i+v(1)-.1,0);A>0?this.walls.tri(b,T,M,[0,0,1,0,.5,.6],Dt.Plaster,[.62,.5,.4],3):this.walls.tri(T,b,M,[0,0,1,0,.5,.6],Dt.Plaster,[.62,.5,.4],3)}const x=3816768,w=(A,T,b)=>this.stone.beam([A[0],A[1]+b*.3,A[2]],[T[0],T[1]+b*.3,T[2]],b,b*1.2,x);w(t.at(-u-.25,i+v(1),0),t.at(u+.25,i+v(1),0),.42);for(const A of[-1,1])for(const T of[-1,1]){w(t.at(A*u,i+v(1),0),g(A>0?1:0,l,T),.3);let b=g(A>0?1:0,l,T);for(let M=3;M>=0;M--){const R=g(A>0?1:0,l*M/4,T);w(b,R,.28),b=R}}const S=(A,T)=>t.at(A,d(A,T)-.1,T);for(let A=0;A<6;A++){const T=-c+2*c*A/6,b=-c+2*c*(A+1)/6;this.props.quad(S(T,-h),S(b,-h),S(b,h),S(T,h),[.17,.075,.045])}}hanok(t,e,n,i,r={}){const{open:a=!1,base:o=.7,rise:l=n*.36+.6,wood:c=7220252}=r,h=Math.max(2,Math.round(e/3)),u=Math.max(2,Math.round(n/3)),f=o+i;this.box(this.stone,t,0,-1.2,0,e+2,1.2+o*.6,n+2,11775136),this.box(this.stone,t,0,o*.6,0,e+1.1,o*.4,n+1.1,12564909);const d=(v,p)=>this.props.tube(t.at(v,o,p),t.at(v,f,p),.19,.17,c,9);for(let v=0;v<=h;v++)for(const p of[-1,1])d(-e/2+e*v/h,p*n/2);for(let v=1;v<u;v++)for(const p of[-1,1])d(p*e/2,-n/2+n*v/u);for(const v of[-1,1])this.props.beam(t.at(-e/2-.3,f-.16,v*n/2),t.at(e/2+.3,f-.16,v*n/2),.26,.34,3103304),this.props.beam(t.at(-e/2-.4,f+.14,v*n/2),t.at(e/2+.4,f+.14,v*n/2),.4,.22,9189926);for(const v of[-1,1])this.props.beam(t.at(v*e/2,f-.16,-n/2),t.at(v*e/2,f-.16,n/2),.26,.34,3103304);if(a){for(const v of[-1,1])for(const p of[.35,.75])this.props.beam(t.at(-e/2,o+p,v*n/2),t.at(e/2,o+p,v*n/2),.07,.07,c);for(const v of[-1,1])for(const p of[.35,.75])this.props.beam(t.at(v*e/2,o+p,-n/2),t.at(v*e/2,o+p,n/2),.07,.07,c)}else{const v=(p,m,g,y,_)=>{const x=t.at(p,o,m),w=t.at(g,o,y),S=o+(_?.12:1.05),A=(E,P)=>[E[0],t.y+P,E[2]];this.walls.quad(x,w,A(w,f-.3),A(x,f-.3),[0,0,.6,.7],Dt.Plaster,1,_?[.75,.68,.52]:[.86,.82,.74],5);const T=Math.hypot(w[0]-x[0],w[2]-x[2]),b=(w[2]-x[2])/-T,M=(w[0]-x[0])/T,R=(E,P)=>[x[0]+(w[0]-x[0])*E+b*.05,t.y+P,x[2]+(w[2]-x[2])*E+M*.05];if(this.props.beam(R(0,S),R(1,S),.08,.14,c),_)for(let E=0;E<=8;E++)this.props.beam(R(.06+.88*E/8,S),R(.06+.88*E/8,f-.5),.045,.045,E%4?9067060:c);if(_)for(let E=1;E<5;E++)this.props.beam(R(.06,S+(f-.5-S)*E/5),R(.94,S+(f-.5-S)*E/5),.04,.04,9067060)};for(let p=0;p<h;p++){const m=-e/2+e*p/h,g=-e/2+e*(p+1)/h,y=p>0&&p<h-1;v(m,n/2,g,n/2,y||h<4),v(g,-n/2,m,-n/2,!1)}for(let p=0;p<u;p++){const m=-n/2+n*p/u,g=-n/2+n*(p+1)/u;v(e/2,g,e/2,m,!1),v(-e/2,m,-e/2,g,!1)}}this.giwa(t,e,n,f+.2,l,1.35)}board(t,e,n,i,r,a=!0){if(this.panel.board(t.at(-e/2,i,.06),t.at(e/2,i,.06),t.at(e/2,i+n,.06),t.at(-e/2,i+n,.06),r),this.box(this.props,t,0,i-.05,0,e+.1,n+.1,.09,5982776),a)for(const o of[-1,1])this.props.tube(t.at(o*e/2.4,-.8,-.02),t.at(o*e/2.4,i+.1,-.02),.07,.07,4930606,8)}build(t,e,n,i){const r=new pn,a=(o,l,c=!0)=>{if(o.empty)return;const h=o.mesh(l,n,c,c);h.name=i,r.add(h)};if(a(this.stone,t.concrete),a(this.steel,t.steel),a(this.props,t.props),a(this.panel,t.panel),a(this.glow,t.glow,!1),this.walls.i.length){const o=new be(this.walls.geometry(n.x,n.z),e.material);o.position.set(n.x,0,n.z),o.updateMatrix(),o.matrixAutoUpdate=!1,o.castShadow=o.receiveShadow=!0,o.name=i,r.add(o)}return r}}const Ro=11905948,oi=11118495,f1=[[-818,-228],[-761,-96],[-683,95],[-552,410],[-505,520],[-413,739],[-386,797],[-363,857],[-302,1002],[-272,1081]],dv={river:[[-874,-124,95],[-900,-260,130],[-1150,-780,150]],spa:[[243,354,62],[250,470,60]],lake:[[1715,-2375,110],[2790,-1960,70]],west:[[930,-1100,130],[-560,-80,110]]};class pv{constructor(t,e,n,i,r){this.ground=t,this.route=e,this.materials=n,this.facade=i,this.sheet=r,this.group.name="landmarks",t.lawns.push(...dv[e.pack.key]??[]);const{key:a,route:o}=e.pack;for(const[l,,c,h,u,f,d,v,p]of o.buildings)this.named(v,p,new Dn(l,t.height(l,c),c,h),u,f,d);a==="lake"?(this.dam(),this.lookouts()):a==="river"?(this.pagoda(),this.walkway(),this.rowing(),this.pavilion(),this.goguryeo()):a==="spa"&&this.spa(),this.vents.length&&this.addSteam()}ground;route;materials;facade;sheet;group=new pn;pieces=[];spill;rainbow;steam=[];vents=[];put(t,e,n,i,r=14){this.ground.clearings.push([e,n,r]);const a=t.build(this.materials,this.facade,new U(e,this.ground.height(e,n),n),"landmark");return this.group.add(a),this.pieces.push({group:a,x:e,z:n,reach:i}),a}named(t,e,n,i,r,a){const o=new Yi,l={school:le.School,hotel:le.Hotel,church:le.Church,library:le.Public,office:le.Office,market:le.Shop,house:le.House,sports:le.Public};if(!(t==="pagoda"||t==="spring")){if(t==="museum"&&e.includes("박물관"))o.hanok(n,i*.92,r*.52,4.6,{rise:4.8,base:1.1});else if(t==="museum")this.waterMuseum(o,n,i,r);else if(t==="factory"&&e.includes("발전소"))this.powerHouse(o,n,i,r,a);else if(t==="boathouse")this.boathouse(o,n,i,r,a);else if(t==="stop")this.booth(o,n,i,r);else if(l[t]!==void 0||t==="factory"){const c=new Float32Array([-1,-1,1,-1,1,1,-1,1].map((f,d)=>(d%2,0+f))),h=new Float32Array(8);for(let f=0;f<4;f++){const d=n.at(c[2*f]*i/2,0,c[2*f+1]*r/2);h[2*f]=d[0],h[2*f+1]=d[2]}const u={kind:l[t]??le.Factory,height:a,tone:[.3,.3,.3],ring:h,x:n.x,z:n.z,radius:Math.hypot(i,r)/2};Wf(o.walls,u,this.ground,!0),a>6&&t!=="house"&&o.board(n.sub(0,a+1.3,r/2),Math.min(i*.7,11),Math.min(i*.7,11)*.28,0,this.sheet.board(e),!1)}this.put(o,n.x,n.z,2600,Math.max(i,r)/2+5)}}booth(t,e,n,i){t.hall(e,n,3,i,Dt.Office,2.6,3,[.8,.8,.78]),t.deck(e,n,i,3.2,[.42,.3,.2],.3);const r=e.sub(n/2+2.2,0,i/2-.5);for(const a of[-1,1])for(const o of[-1,1])t.box(t.props,r,a*.44,0,o*.44,.1,2.35,.1,11540247);for(let a=0;a<5;a++)for(const o of[-1,1])t.box(t.props,r,0,.35+a*.42,o*.44,.86,.05,.05,11540247);for(let a=0;a<5;a++)t.box(t.props,r,-.44,.35+a*.42,0,.05,.05,.86,11540247);t.box(t.props,r,0,0,0,1.04,.3,1.04,10228756),t.box(t.props,r,0,2.35,0,1.06,.36,1.06,11540247),t.box(t.props,r,0,2.71,0,.7,.14,.7,11540247);for(let a=0;a<6;a++)this.bicycle(t,r.sub(2+a*.62,0,.3,.35),[14211286,3108784,14132510][a%3])}bicycle(t,e,n){const{props:i}=t;for(const a of[-.52,.52]){let o=e.at(0,.67,a);for(let l=1;l<=12;l++){const c=l/12*Math.PI*2,h=e.at(0,.34+Math.cos(c)*.33,a+Math.sin(c)*.33);i.beam(o,h,.035,.035,1513498),o=h}}const r=(a,o)=>i.beam(a,o,.035,.035,n);r(e.at(0,.34,.52),e.at(0,.82,.22)),r(e.at(0,.34,-.52),e.at(0,.98,-.36)),r(e.at(0,.8,.2),e.at(0,.84,-.4)),r(e.at(0,.36,.02),e.at(0,.8,-.4)),r(e.at(0,.36,.02),e.at(0,.84,.22)),i.beam(e.at(-.26,1,-.36),e.at(.26,1,-.36),.03,.03,2237478),i.beam(e.at(0,.9,.12),e.at(0,.9,.34),.13,.05,2237478)}dam(){const t=new Yi,{stone:e,steel:n,props:i,glow:r}=t,a=2227,o=-2036,l=2527,c=-2295,h=Math.hypot(l-a,c-o),u=(l-a)/h,f=(c-o)/h,d=f,v=-u,p=147.5,m=this.ground.waterLevel(a+u*200-d*80,o+f*200-v*80)||132,g=62,y=(E,P,C)=>[a+u*E+d*P,C,o+f*E+v*P],_=-30,x=421,w=[38,170],S=E=>E>=w[0]&&E<w[1],A=[[8.6,p],[8.6,p-2.2],[7.4,p-3.4],[7.4,p-9],[9.4,p-13],[24,108],[41,82],[54,g-6]];for(let E=_;E<x;E+=15){const P=Math.min(x,E+15);if(S(E+7))continue;const C=.94+.12*Xt(E,4);for(let F=1;F<A.length;F++){const[D,O]=A[F-1],[k,X]=A[F];e.quad(y(E,k,X),y(P,k,X),y(P,D,O),y(E,D,O),oi,void 0,void 0,C*(F>4?.93:1)),F>1&&e.beam(y(P,D+.02,O),y(P,k+.02,X),.16,.1,7302502)}for(let F=128;F>66;F-=12){const D=9.4+(134.5-F)/78.5*44.6;e.beam(y(E,D+.03,F),y(P,D+.03,F),.1,.12,8749947)}e.quad(y(P,0,p),y(E,0,p),y(E,0,m-14),y(P,0,m-14),oi,void 0,void 0,.86)}e.quad(y(_,8.6,p),y(x,8.6,p),y(x,0,p),y(_,0,p),9276550),e.beam(y(_,.2,p+.5),y(x,.2,p+.5),.3,1,12170924),e.beam(y(_,8.4,p+.5),y(x,8.4,p+.5),.3,1,12170924);for(let E=_+12;E<x;E+=26)n.tube(y(E,.6,p),y(E,.6,p+6.4),.09,.06,11449526,7),n.beam(y(E,.6,p+6.4),y(E,2.2,p+6.7),.1,.08,11449526),r.beam(y(E,1.6,p+6.6),y(E,2.3,p+6.7),.24,.05,ts(16771528,7));const T=(w[1]-w[0])/6,b=[[0,119],[2,122.4],[5,124],[9,123.4],[14,120],[22,111.5],[31,98],[40,83],[47,73.5],[54,68.6],[61,67.6],[68,69.6],[71,71.4]];for(let E=0;E<6;E++){const P=w[0]+E*T+2.1,C=w[0]+(E+1)*T-2.1,F=(P+C)/2,D=C-P;for(let X=1;X<b.length;X++){const[q,it]=b[X-1],[et,lt]=b[X];e.quad(y(P-2.1,et,lt),y(C+2.1,et,lt),y(C+2.1,q,it),y(P-2.1,q,it),10263185,void 0,void 0,.96-.05*(X%2))}e.quad(y(C+2.1,0,119),y(P-2.1,0,119),y(P-2.1,0,m-14),y(C+2.1,0,m-14),oi,void 0,void 0,.86);let O;for(let X=0;X<=9;X++){const q=-.5+X/9*1.02,it=17.5-Math.cos(q)*16.5,et=132+Math.sin(q)*16.5;O&&(i.quad(y(P,O[0]+.5,O[1]),y(C,O[0]+.5,O[1]),y(C,it+.5,et),y(P,it+.5,et),5207696,void 0,void 0,.9+.1*(X%2)),i.quad(y(C,O[0],O[1]),y(P,O[0],O[1]),y(P,it,et),y(C,it,et),4614786),X%2&&i.beam(y(P,it+.8,et),y(C,it+.8,et),.5,.5,4417407)),O=[it,et]}for(const X of[P+D*.16,C-D*.16])for(const q of[127,137])i.beam(y(X,2.6+Math.abs(q-132)*.14,q),y(X,17.5,132),.55,.7,4417407);const k=y(F,4.4,p);t.box(i,new Dn(k[0],k[1],k[2],Math.atan2(-f,u)),0,.02,0,D*.72,3.4,4.2,13224128)}for(let E=0;E<=6;E++){const P=w[0]+E*T,C=E===0||E===6?2.6:2.1,F=(D,O,k,X,q,it)=>{e.quad(y(P-C,k,it),y(P-C,D,q),y(P-C,D,O),y(P-C,k,X),oi),e.quad(y(P+C,D,q),y(P+C,k,it),y(P+C,k,X),y(P+C,D,O),oi,void 0,void 0,.94),e.quad(y(P+C,D,O),y(P+C,k,X),y(P-C,k,X),y(P-C,D,O),oi,void 0,void 0,1.06)};if(F(-5,p,20,p-1,104,104),F(20,p-1,26,121,98,98),E===0||E===6)for(let D=5;D<b.length;D++)F(b[D-1][0],b[D-1][1]+7.5,b[D][0],b[D][1]+7.5,b[D-1][1]-6,b[D][1]-6);else for(let D=6;D<9;D++)F(b[D-1][0],b[D-1][1]+9-D,b[D][0],b[D][1]+8-D,b[D-1][1]-3,b[D][1]-3);e.quad(y(P+C,26,98),y(P-C,26,98),y(P-C,26,121),y(P+C,26,121),oi),e.quad(y(P-C,-5,104),y(P+C,-5,104),y(P+C,-5,p),y(P-C,-5,p),oi,void 0,void 0,.9)}for(const E of[212,234,256,278]){let P=y(E,12,127);for(const[C,F]of[[23,111],[38,90],[52,74],[62,70]]){const D=y(E,C,F);n.tube(P,D,3.4,3.4,10465462,14),P=D}for(let C=0;C<5;C++)e.beam(y(E-4.2,14+C*9.5,124-C*12.8),y(E+4.2,14+C*9.5,124-C*12.8),1.2,7.4,oi)}this.put(t,a+u*h/2,o+f*h/2,6500,30);for(let E=_;E<=x;E+=30)for(const P of[-14,16,46])this.ground.clearings.push([y(E,P,0)[0],y(E,P,0)[2],20]);const M=new Fn;for(let E=1;E<5;E++){const P=w[0]+E*T+2.1,C=w[0]+(E+1)*T-2.1;for(let D=2;D<b.length;D++){const[O,k]=b[D-1],[X,q]=b[D];M.quad(y(P,X,q+.7),y(C,X,q+.7),y(C,O,k+.7),y(P,O,k+.7),16777215,[E,D*5,E+1,D*5,E+1,D*5-5,E,D*5-5])}let F=[71,72];for(let D=1;D<=9;D++){const O=D*.34,k=[71+21*O,72+10*O-4.9*O*O];M.quad(y(P-D*.5,k[0],Math.max(63.9,k[1])),y(C+D*.5,k[0],Math.max(63.9,k[1])),y(C+D*.5-.5,F[0],F[1]),y(P-D*.5+.5,F[0],F[1]),16777215,[E,70+D*5,E+1,70+D*5,E+1,65+D*5,E,65+D*5]),F=[k[0],Math.max(63.9,k[1])]}}const R=Ke(new Nn({color:16777215,roughness:.55,transparent:!0,depthWrite:!1,vertexColors:!1}),{id:"spill",sheltered:!0,fragment:E=>E.replace("#include <color_fragment>",`
          {
            vec2 q = vUv*vec2(6.,.34)+vec2(0.,-uTime*1.15);
            float a = 0., g = 1.; vec2 r = q;
            for (int i=0;i<4;i++){ vec2 c = floor(r), f = fract(r); f = f*f*(3.-2.*f);
              float n = mix(mix(fract(sin(dot(c,vec2(41.3,289.1)))*43758.5),fract(sin(dot(c+vec2(1.,0.),vec2(41.3,289.1)))*43758.5),f.x),mix(fract(sin(dot(c+vec2(0.,1.),vec2(41.3,289.1)))*43758.5),fract(sin(dot(c+1.,vec2(41.3,289.1)))*43758.5),f.x),f.y);
              a += n*g; g *= .5; r = r*2.1+7.; }
            a /= 1.875;
            float edge = smoothstep(0.,.06,fract(vUv.x))*smoothstep(1.,.94,fract(vUv.x));
            diffuseColor.rgb = mix(vec3(.60,.74,.77),vec3(.96),smoothstep(.35,.7,a));
            diffuseColor.a = edge*smoothstep(.16,.5,a+.12);
          }`)});Object.assign(R,{defines:{STANDARD:"",USE_UV:""}}),this.spill=M.mesh(R,new U(a+u*100,100,o+f*100),!1,!0),this.spill.renderOrder=5,this.spill.name="spill",this.group.add(this.spill)}powerHouse(t,e,n,i,r){t.hall(e,n,r,i,Dt.Plaster,6,6,[.72,.71,.67],-6),t.box(t.stone,e,0,-8,0,n+5,9,i+5,oi);for(const a of[-1,1])for(let o=0;o<14;o++){const l=-n/2+(o+.5)*n/14;t.walls.quad(e.at(l-1.7,2.4,a*(i/2+.06)),e.at(l+1.7,2.4,a*(i/2+.06)),e.at(l+1.7,r-7.6,a*(i/2+.06)),e.at(l-1.7,r-7.6,a*(i/2+.06)),a>0?[0,0,1,2]:[1,0,0,2],Dt.Office,1,[1,1,1],5),t.box(t.stone,e,l+n/28,-5,a*(i/2+.3),.9,r-1,.7,12236716)}t.deck(e,n,i,r-6,[.5,.49,.46],1.2);for(let a=0;a<4;a++)t.box(t.props,e,-n/2+12+a*19,r-5.6,0,5,1.6,5,9278614);t.board(e.sub(0,r-6.4,i/2+.4),24,5.2,-4.6,this.sheet.board("충주수력발전소"),!1);for(const a of[-9,9])for(const o of[i/2+5,i/2+15])t.steel.beam(e.at(a,0,o),e.at(a*.86,13,o),.8,.8,13212188);for(const a of[i/2+5,i/2+15])t.steel.beam(e.at(-9.6,13.4,a),e.at(9.6,13.4,a),1,1.4,13212188);t.box(t.props,e,2,13.6,i/2+10,5,2.6,11,13870890);for(let a=0;a<4;a++){const o=-30+a*18;t.box(t.props,e,o,.4,-i/2-11,6,4.4,4,7307140);for(let l=0;l<6;l++)t.box(t.props,e,o-3.4-.1+l*1.36,.7,-i/2-13.6,.5,3.4,1.2,6254195);for(const l of[-1.6,0,1.6])t.props.tube(e.at(o+l,4.8,-i/2-11),e.at(o+l*1.4,7.6,-i/2-11),.2,.12,8014380,7)}}waterMuseum(t,e,n,i){t.hall(e,n,9,i,Dt.Office,3.2,3.2,[1,1,1]),t.deck(e,n,i,9.2,[.86,.86,.83],1.2);let r=e.at(-n/2,0,i/2);for(let o=1;o<=12;o++){const l=o/12,c=e.at(-n/2+n*l,0,i/2+Math.sin(l*Math.PI)*6);t.walls.quad(r,c,[c[0],c[1]+7.4,c[2]],[r[0],r[1]+7.4,r[2]],[o-1,0,o,2],Dt.Office+1,1,[1,1,1],9),t.stone.quad([r[0],r[1]+7.4,r[2]],[c[0],c[1]+7.4,c[2]],e.at(-n/2+n*l,7.4,i/2-1),e.at(-n/2+n*(o-1)/12,7.4,i/2-1),14210767),r=c}const a=e.sub(n/2+7,0,-2);t.stone.tube(a.at(0,0,0),a.at(0,24,0),3,2.6,13816008,20),t.walls.box(...a.at(0,20,0),10,5,10,a.angle,[1,1,1],Dt.Office+1,3.3),t.stone.tube(a.at(0,25,0),a.at(0,25.7,0),6.6,6.2,15000282,24,!0),t.steel.tube(a.at(0,25.7,0),a.at(0,33,0),.12,.04,13159887,6),t.board(e.sub(0,0,i/2+9),7,1.9,.6,this.sheet.board("충주댐 물문화관"))}lookouts(){for(const[t,e,n]of[[2560,1,"충주호 전망"],[5960,1,"종댕이길"],[7620,-1,"마즈막재"]]){const i=this.route.points[t],r=this.route.tangents[t],a=this.route.at(t),o=i.x-r.z*e*(a.half+6.4),l=i.z+r.x*e*(a.half+6.4),c=new Yi,h=new Dn(o,Math.max(i.y-.2,this.ground.height(o,l)+.15),l,Math.atan2(r.z*e,-r.x*e)+Math.PI/2+(e>0,0));for(let u=0;u<22;u++)c.box(c.props,h,-4+u*.38,-.08,0,.35,.09,4.6,u%3?9136713:8216128);for(const u of[-3.9,0,3.9])for(const f of[-2.1,2.1])c.props.tube(h.at(u,-3.4,f),h.at(u,0,f),.1,.1,6112818,6);for(let u=0;u<=8;u++)c.props.tube(h.at(-4+u,0,-2.2),h.at(-4+u,1.1,-2.2),.045,.045,6967353,6);c.props.beam(h.at(-4.1,1.12,-2.2),h.at(4.1,1.12,-2.2),.13,.07,8216128);for(const u of[-2.4,1.6]){c.box(c.props,h,u,.42,-.9,1.7,.07,.42,10122832);for(const f of[-.7,.7])c.box(c.props,h,u+f,0,-.9,.09,.42,.36,3356218)}c.board(h.sub(0,0,2.5,Math.PI),3.4,.95,1.1,this.sheet.board(n)),this.put(c,o,l,900,7)}}pagoda(){const n=new Yi,{stone:i}=n,r=new Dn(-874,this.ground.height(-874,-124),-124,-.69),a=(u,f,d,v=Ro)=>n.box(i,r,0,u,0,f,d,f,v);for(const[u,f,d]of[[13.2,.5,0],[10.4,.9,.45],[7.6,.9,1.3]]){const v=u/2+1.1,p=u/2;for(let m=0;m<4;m++){const g=new Dn(r.x,r.y,r.z,r.angle+m*Math.PI/2);n.props.quad(g.at(-v,d,v),g.at(v,d,v),g.at(p,d+f,p),g.at(-p,d+f,p),6714428,void 0,void 0,.9+.1*Xt(m,u*10))}n.props.quad(r.at(-p,d+f,p),r.at(p,d+f,p),r.at(p,d+f,-p),r.at(-p,d+f,-p),7437636)}let o=2.2;a(o,7,.32,11050640),o+=.3;const l=(u,f,d,v=Ro)=>{a(o,u,f,v);for(let p=0;p<4;p++){const m=new Dn(r.x,r.y,r.z,r.angle+p*Math.PI/2);for(let g=0;g<=d+1;g++)n.box(i,m,-u/2+.16+(u-.32)*g/(d+1),o,u/2+.03,.3,f,.1,12629671)}o+=f};l(5.9,.95,3),a(o,6.5,.26,12498085),o+=.24,a(o,5.2,.14),o+=.12,l(4.7,1.5,2),a(o,5.35,.28,12498085),o+=.26,a(o,3.7,.16),o+=.14;const c=[[2.95,1.62],[2.68,.66],[2.42,.6],[2.16,.55],[1.92,.5],[1.68,.46],[1.44,.42]],h=[[4.7,.96],[4.3,.88],[3.92,.82],[3.54,.76],[3.16,.7],[2.78,.64],[2.4,.58]];c.forEach(([u,f],d)=>{l(u,f,0);const[v,p]=h[d],m=c[d+1]?.[0]??1.1;for(let x=0;x<5;x++)a(o+x*.075,u+.12+x*((v-u-.5)/5),.08);o+=.37;const g=v/2,y=.16,_=m/2+.12;for(let x=0;x<4;x++){const w=new Dn(r.x,r.y,r.z,r.angle+x*Math.PI/2);for(let S=0;S<6;S++){const A=-1+S/3,T=-1+(S+1)/3,b=D=>.17*Math.abs(D)**3,M=w.at(A*g,o+b(A),g),R=w.at(T*g,o+b(T),g),E=w.at(T*g,o+y+b(T),g),P=w.at(A*g,o+y+b(A),g),C=w.at(T*_,o+p-.37+.12,_),F=w.at(A*_,o+p-.37+.12,_);i.quad(M,R,E,P,12892843),i.quad(P,E,C,F,11182225),i.quad(R,M,w.at(A*(u/2+.3),o,u/2+.3),w.at(T*(u/2+.3),o,u/2+.3),Ro,void 0,void 0,.8)}}o+=p-.25}),a(o,1.15,.42),a(o+.42,1.32,.1,12892843),a(o+.52,.95,.38),a(o+.9,1.1,.09,12892843),o+=.99,i.tube(r.at(0,o,0),r.at(0,o+.32,0),.42,.3,Ro,14,!0),i.tube(r.at(0,o+.32,0),r.at(0,o+.6,0),.2,.44,12892843,14,!0);for(let u=0;u<4;u++){const f=new Dn(r.x,r.y,r.z,r.angle+u*Math.PI/2);for(let d=-4;d<=4;d++)n.box(i,f,d*2.1,0,9.6,.22,.85,.22,11577756);for(const d of[.35,.65])n.props.beam(f.at(-9.6,d,9.6),f.at(9.6,d,9.6),.06,.06,6117968)}n.board(r.sub(6,0,12.4),2.6,.73,1,this.sheet.board("충주 탑평리 칠층석탑")),this.put(n,-874,-124,2200)}walkway(){const t=new Yi,{stone:e,steel:n,props:i}=t,r=new Fn,a=new Fn,o=this.ground.waterLevel(-520,480)||63.7,l=o+1.5;let c=0;for(let d=1;d<f1.length;d++){const[v,p]=f1[d-1],[m,g]=f1[d],y=Math.hypot(m-v,g-p),_=(m-v)/y,x=(g-p)/y,w=(S,A,T)=>[v+_*S-x*A,T,p+x*S+_*A];e.quad(w(0,2.6,l),w(y,2.6,l),w(y,-2.6,l),w(0,-2.6,l),10787723);for(const S of[-1,1]){e.quad(w(S>0?y:0,S*2.6,l),w(S>0?0:y,S*2.6,l),w(S>0?0:y,S*2.6,l-.7),w(S>0?y:0,S*2.6,l-.7),9407104);for(const A of[.45,.8,1.12])n.beam(w(0,S*2.5,l+A),w(y,S*2.5,l+A),.05,.05,11450299)}for(let S=6-c%6;S<y;S+=6){const A=(c+S)%240/240,T=new Wt().setHSL(A,1,.5);for(const b of[-1,1])n.tube(w(S,b*2.5,l),w(S,b*2.5,l+1.15),.04,.04,11450299,6),r.beam(w(S-2.9,b*2.66,l-.25),w(S+2.9,b*2.66,l-.25),.06,.24,[T.r*.33,T.g*.33,T.b*.33]),a.quad(w(S+b*3,b*2.4,o+.05),w(S-b*3,b*2.4,o+.05),w(S-b*3,b*15,o+.05),w(S+b*3,b*15,o+.05),[T.r,T.g,T.b],[0,1,1,1,1,0,0,0]);if(Math.floor((c+S)/6)%3===0){for(const b of[-1,1])e.tube(w(S,b*1.7,l-.3),w(S,b*1.7,o-5),.34,.34,9210498,10);e.beam(w(S,-2.4,l-.75),w(S,2.4,l-.75),.7,.6,10262412)}if(Math.floor((c+S)/6)%12===0){let b=w(S,-2.5,l+1.1);for(let M=1;M<=14;M++){const R=M/14*Math.PI,E=w(S,-Math.cos(R)*2.5,l+1.1+Math.sin(R)*2.6);i.beam(b,E,.12,.12,14672868),r.beam([b[0],b[1]-.09,b[2]],[E[0],E[1]-.09,E[2]],.06,.04,[T.r*.33,T.g*.33,T.b*.33]),b=E}}}c+=y}this.put(t,-540,430,3200,0),this.rainbow=new tn({uniforms:{...Ht,uOn:{value:0}},vertexColors:!0,vertexShader:"varying vec3 vWorld; varying vec3 vTint; void main(){ vec4 w = modelMatrix*vec4(position,1.); vWorld = w.xyz; vTint = color.rgb; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vTint; uniform float uOn;
${ss}
void main(){
        float wave = .55+.45*sin(uTime*1.1-(vWorld.x+vWorld.z)*.035);
        gl_FragColor = vec4(aerial(mix(vec3(.12,.13,.14)*uMist*2.,vTint*3.*wave,step(.001,uOn))*max(uOn,.35*step(uOn,.001)),vWorld),1.); }`});const h=r.mesh(this.rainbow,new U(-540,o,430),!1,!1);h.name="rainbow",this.group.add(h);const u=new tn({transparent:!0,depthWrite:!1,blending:Oo,vertexColors:!0,side:Ge,uniforms:this.rainbow.uniforms,vertexShader:"varying vec3 vWorld; varying vec3 vTint; varying vec2 q; void main(){ q = uv; vec4 w = modelMatrix*vec4(position,1.); vWorld = w.xyz; vTint = color.rgb; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vTint; varying vec2 q; uniform float uOn;
${ss}
void main(){
        float ripple = .55+.45*sin(vWorld.x*3.1+sin(vWorld.z*2.3+uTime*1.3)*1.7+uTime);
        float wave = .55+.45*sin(uTime*1.1-(vWorld.x+vWorld.z)*.035);
        gl_FragColor = vec4(vTint*q.y*q.y*q.y*ripple*wave*uOn*.16,1.); }`}),f=a.mesh(u,new U(-540,o,430),!1,!1);f.name="rainbow",f.renderOrder=4,this.group.add(f)}rowing(){const n=this.ground.waterLevel(-520,480)||63.7,i=[],r=[];for(let o=0;o<=8;o++)for(let l=0;l<=1500;l+=12.5){const c=-745- -.385*l- -.923*(o*13.5)*-1,h=-560- -.923*l+-.385*(o*13.5)*-1;this.ground.shore(c,h)>-14||(i.push(new ie().makeTranslation(c,n+.06,h)),r.push(new Wt(l<250||o===0||o===8?14831646:15328466)))}if(!i.length)return;const a=new hs(new Fs(.24,9,7),Ke(new Nn({roughness:.5}),{sheltered:!0,id:"buoy"}),i.length);i.forEach((o,l)=>{a.setMatrixAt(l,o),a.setColorAt(l,r[l])}),a.computeBoundingSphere(),a.name="buoys",this.group.add(a),this.pieces.push({group:a,x:-600,z:0,reach:1500})}boathouse(t,e,n,i,r){const a=n>90,o=a?9.5:6.4,l=Math.cos(e.angle)*0+Math.sin(e.angle)*1>0?1:-1;t.hall(e,n,o,i*.72,Dt.Office+1,3.6,3.4,[1,1,1]);for(let f=0;f<Math.floor(n/9);f++)t.box(t.stone,e,-n/2+4.5+f*9,0,l*(i*.36+.5),.9,o,1.1,15131870);const c=22,h=(f,d,v=0)=>{const p=(f-.5)*(n+14),m=(d-.5)*(i+9),g=Math.sin(f*Math.PI*(a?3:2))*1.1;return e.at(p,o+1.2+g+(r-o)*.52*Math.sin(d*Math.PI*.86+.28)-v,m)};for(let f=0;f<c;f++)for(let d=0;d<6;d++){const v=f/c,p=(f+1)/c,m=d/6,g=(d+1)/6;t.props.quad(h(v,g),h(p,g),h(p,m),h(v,m),15790574),t.props.quad(h(v,m,.35),h(p,m,.35),h(p,g,.35),h(v,g,.35),13224904)}for(let f=0;f<=8;f++)for(const d of[.06,.94])t.steel.tube(e.at((f/8-.5)*(n+8),0,(d-.5)*(i+9)),h(.035+f/8*.93,d,.3),.2,.16,14015196,10);if(!a)return;const u=e.sub(n/2+16,0,l*4);t.hall(u,9,17,9,Dt.Office+1,3,3.4,[1,1,1]),t.deck(u,9,9,17.2,[.9,.9,.88],.8),t.steel.tube(u.at(0,17,0),u.at(0,25,0),.1,.05,13225680,6);for(let f=0;f<9;f++)t.box(t.stone,e,-8,-.4-f*.42,l*(i/2+7+f*1.05),n*.82,.45,1.1,f%2?12434097:11578788);t.board(e.sub(0,o-3,l*(i*.36+1.2),l>0?0:Math.PI),22,5.2,0,this.sheet.board("탄금호 국제조정경기장"),!1);for(const[f,d]of[13775914,2053800,15790318,2787918,15249948,2053800,13775914].entries()){const v=-30+f*10;t.steel.tube(e.at(v,0,l*(i/2+5)),e.at(v,10,l*(i/2+5)),.09,.05,14672868,7),t.props.quad(e.at(v,7.7,l*(i/2+5)),e.at(v+2.7,7.5,l*(i/2+5.4)),e.at(v+2.7,9.2,l*(i/2+5.4)),e.at(v,9.5,l*(i/2+5)),d)}}pavilion(){for(const[t,e,n,i,r]of[[2150,2712,8.4,5.6,.5],[2262,2822,6,6,.2]]){const a=new Yi;a.hanok(new Dn(t,this.ground.height(t,e),e,r),n,i,3.1,{open:!0,base:.9,rise:2.7}),this.put(a,t,e,2600)}}goguryeo(){const n=new Yi,i=new Dn(-2490,this.ground.height(-2490,-1444),-1444,.5);n.box(n.stone,i,0,0,0,3.4,.5,2.6,12235686),n.box(n.stone,i,0,.5,0,.62,2,.42,9209210),n.hanok(i.sub(0,0,0),6,5,3.6,{open:!0,base:.35,rise:2.4}),n.board(i.sub(5.4,0,3),2.8,.78,.9,this.sheet.board("충주 고구려비")),this.put(n,-2490,-1444,1400,25)}spa(){const n=new Yi,{stone:i,props:r}=n,a=new Dn(243,this.ground.height(243,354),354,2.55);for(let c=0;c<26;c++){const h=c/26*Math.PI*2,u=(c+1)/26*Math.PI*2,f=5.2;i.beam(a.at(Math.cos(h)*f,.3,Math.sin(h)*f),a.at(Math.cos(u)*f,.3,Math.sin(u)*f),.7,.62,c%2?12103327:10984847),r.tri(a.at(0,.42,0),a.at(Math.cos(u)*f,.42,Math.sin(u)*f),a.at(Math.cos(h)*f,.42,Math.sin(h)*f),6066060)}for(let c=0;c<16;c++){const h=c*2.4,u=.25+c/16*1.5,f=1.5-c*.055;n.box(i,a.sub(Math.cos(h)*u,.1,Math.sin(h)*u,c*.7),0,0,0,f,.8+(16-c)*.13,f*.86,ts(9077623,.8+.4*Xt(c,5)))}this.vents.push(a.at(0,1.6,0),a.at(2.4,.5,1),a.at(-2,.5,-1.8));const o=a.sub(0,0,12);n.box(i,o,0,0,0,30,.42,2.9,12169378),n.box(r,o,0,.43,0,29,.02,1.2,6594715);for(const c of[-1.05,1.05])n.box(r,o,0,.42,c,29.4,.09,.62,10122832);for(let c=0;c<=6;c++){const h=-13.5+c*4.5;for(const u of[-2,2])r.tube(o.at(h,0,u),o.at(h,2.9,u),.11,.1,7031344,8);r.beam(o.at(h,2.95,-2.5),o.at(h,2.95,2.5),.14,.2,8017464),c%2===0&&this.vents.push(o.at(h,.6,0))}for(let c=0;c<=9;c++)r.beam(o.at(-14,3.12,-2.4+c*.53),o.at(14,3.12,-2.4+c*.53),.09,.12,9069634);const l=a.sub(-13,0,-7,.3);n.box(i,l,0,0,0,5.6,.5,1.8,10327174);for(let c=0;c<5;c++)n.box(i,l,-1.8+c*.9,.4,0,1.05,1.7+.45*Math.sin(c*1.3+.6),.8,ts(9406328,.95+.06*c));n.panel.board(l.at(-2.1,.75,.42),l.at(2.1,.75,.42),l.at(2.1,1.92,.42),l.at(-2.1,1.92,.42),this.sheet.board("수안보온천")),n.hanok(a.sub(15,0,-6,-.4),5,5,2.9,{open:!0,base:.5,rise:2.2}),this.put(n,243,354,1500);for(const[c,,h,,,,u,f]of this.route.pack.route.buildings)f==="hotel"&&this.vents.push([c+3,this.ground.height(c,h)+u+2.4,h-2])}addSteam(){const e=this.vents.length*9,n=new al,i=new Ni(1,1),r=new Float32Array(e*3),a=new Float32Array(e*2);n.setIndex(i.index),n.setAttribute("position",i.getAttribute("position")),this.vents.forEach((l,c)=>{for(let h=0;h<9;h++)r.set(l,3*(c*9+h)),a.set([(h+Xt(c,h))/9,Xt(h,c+9)],2*(c*9+h))}),n.setAttribute("aAt",new He(r,3)),n.setAttribute("aSeed",new He(a,2));const o=new be(n,new tn({transparent:!0,depthWrite:!1,blending:Ns,uniforms:{...Ht,uDense:{value:.3}},vertexShader:`
          attribute vec3 aAt; attribute vec2 aSeed; uniform float uTime; varying vec2 q; varying float vAge; varying vec3 vWorld;
          void main(){
            float t = fract(uTime*(.075+.03*aSeed.y)+aSeed.x);
            vec3 p = aAt+vec3(t*t*3.2+sin(t*6.+aSeed.y*9.)*.35,t*6.4,t*1.5);
            vec4 v = viewMatrix*vec4(p,1.);
            v.xy += position.xy*(.8+t*4.6);
            q = position.xy*2.; vAge = t; vWorld = p;
            gl_Position = projectionMatrix*v;
          }`,fragmentShader:`varying vec2 q; varying float vAge; uniform float uDense;
${ss}
void main(){
          float a = smoothstep(1.,.1,length(q))*smoothstep(0.,.12,vAge)*(1.-vAge)*(1.-vAge)*uDense;
          vec3 c = uMist*1.5+uLamp*.12*localLight(vWorld).x;
          gl_FragColor = vec4(aerial(c,vWorld),a); }`}));o.frustumCulled=!1,o.renderOrder=5,o.name="steam",this.steam.push(o),this.group.add(o)}light({season:t,time:e,weather:n},i){this.spill&&(this.spill.visible=n==="rain"||t==="summer"),this.rainbow&&(this.rainbow.uniforms.uOn.value=e==="night"?.8:e==="sunset"?.7/Math.max(i,.3):0);for(const r of this.steam)r.material.uniforms.uDense.value={spring:.24,summer:.12,autumn:.3,winter:.5}[t]*(e==="day"?.7:1)}update(t){for(const e of this.pieces)e.group.visible=Math.hypot(e.x-t.x,e.z-t.z)<e.reach;this.steam[0]&&(this.steam[0].visible=this.vents.length>0&&Math.hypot(this.vents[0][0]-t.x,this.vents[0][2]-t.z)<1200)}dispose(){this.group.traverse(t=>{t instanceof be&&t.geometry.dispose()}),this.rainbow?.dispose(),this.spill?.material?.dispose();for(const t of this.steam)t.material.dispose();this.group.removeFromParent()}}const vu=new U(0,1,0);function mv(){const s=new Fn,t=15921644,e=[[-8.6,.04,.12],[-6,.2,.2],[-2,.29,.24],[2,.29,.24],[6,.2,.2],[8.6,.04,.12]],n=(i,r)=>{const[a,o,l]=e[i],c=r/6*Math.PI;return[Math.cos(c)*o,.16-Math.sin(c)*l,a]};for(let i=1;i<e.length;i++)for(let r=0;r<6;r++)s.quad(n(i-1,r),n(i,r),n(i,r+1),n(i-1,r+1),r<1||r>4?2053800:t);for(let i=1;i<e.length;i++)s.quad(n(i,0),n(i-1,0),n(i-1,6),n(i,6),14210765);for(let i=0;i<9;i++){const r=-5.2+i*1.24,a=i===8,o=a?2053800:13775914;if(s.tube([0,.22,r],[0,.74,r+(a?0:.1)],.17,.2,o,7,!0),s.tube([0,.78,r+.1],[0,1.02,r+.1],.1,.1,13081208,7,!0),s.tube([0,.95,r+.1],[0,1.06,r+.1],.11,.07,2237482,7,!0),a)continue;s.beam([-.12,.26,r-.1],[-.12,.3,r-.72],.13,.13,13081208),s.beam([.12,.26,r-.1],[.12,.3,r-.72],.13,.13,13081208),s.beam([.2,.62,r+.1],[.05,.5,r-.5],.08,.08,13081208),s.beam([-.2,.62,r+.1],[-.05,.5,r-.5],.08,.08,13081208);const l=i%2?1:-1;s.beam([l*.1,.5,r-.5],[l*3.1,.12,r-.15],.045,.045,2829875),s.beam([l*2.7,.16,r-.19],[l*3.25,.09,r-.13],.24,.03,13775914)}return s}function xu(){const s=new Fn,t=[[-13,.2,1.9],[-10.5,1.7,1.7],[-6,2.7,1.5],[6,2.8,1.45],[12,2.6,1.5]],e=(n,i,r)=>[i*t[n][1]*(r?1:.78),r?t[n][2]:-.5,t[n][0]];for(let n=1;n<t.length;n++){for(const i of[-1,1])s.quad(e(n-1,i,!1),e(n,i,!1),e(n,i,!0),e(n-1,i,!0),15987954);s.quad(e(n-1,-1,!0),e(n,-1,!0),e(n,1,!0),e(n-1,1,!0),10120519);for(const i of[-1,1])s.beam(e(n-1,i,!0),e(n,i,!0),.12,.28,1859491)}s.quad(e(4,-1,!1),e(4,1,!1),e(4,1,!0),e(4,-1,!0),15987954),s.box([0,2.75,1],4.4,2.4,17,16185076),s.box([0,2.95,1],4.46,1.1,16.2,1581867);for(let n=0;n<9;n++)s.box([0,2.95,-6.6+n*1.9],4.5,1.16,.16,16185076);s.box([0,4.05,1],4.9,.16,18,15132902),s.box([0,5,-4.6],3.4,1.9,3.6,16185076),s.box([0,5.2,-4.65],3.46,.9,3.64,1581867),s.box([0,6.05,-4.6],3.9,.16,4.2,1859491);for(let n=0;n<=8;n++)for(const i of[-2.35,2.35])s.tube([i,4.1,-2+n*1.45],[i,5.1,-2+n*1.45],.03,.03,14672868,5);for(const n of[-2.35,2.35])for(const i of[4.6,5.1])s.beam([n,i,-2],[n,i,9.6],.05,.05,14672868);for(let n=0;n<6;n++)s.box([0,4.4,.4+n*1.5],3.2,.42,.5,n%2?3110837:14711338);return s.tube([0,6.1,-4.6],[0,8.4,-4.6],.05,.03,14672868,5),s}function gv(s){const t=new Fn,e=Math.sin(s)*.26,n=13213052,i=[1,1,1];for(const r of[-1,1]){const a=e*r;t.tube([r*.09,.86,0],[r*.09,.45,a*.55],.085,.066,2830136,7),t.tube([r*.09,.45,a*.55],[r*.09,.05,a+.02],.064,.05,2830136,7),t.box([r*.09,.045,a-.05],.1,.09,.26,1776672),t.tube([r*.185,1.38,0],[r*.215,1.08,-a*.55],.055,.045,i,6),t.tube([r*.215,1.08,-a*.55],[r*.19,.84,-a*.9-.05],.042,.036,n,6)}return t.tube([0,.84,0],[0,1.2,0],.15,.165,i,9),t.tube([0,1.2,0],[0,1.44,0],.17,.13,i,9,!0),t.tube([0,1.42,0],[0,1.52,0],.052,.05,n,7),t.tube([0,1.5,-.01],[0,1.6,-.01],.075,.1,n,9),t.tube([0,1.6,-.01],[0,1.72,0],.103,.05,1907484,9,!0),t}const yu=[11876916,2903942,15263455,3816770,13081148,6192458,9071536,14256794,2575174,13225169];class vv{constructor(t,e,n,i){this.ground=t,this.route=e,this.few=i,this.group.name="life",this.paint=Ke(new Nn({vertexColors:!0,roughness:.8}),{sheltered:!0,id:"people"}),this.boatPaint=n.props,this.people=i?14:34;for(let a=0;a<4;a++){const o=new hs(gv(a/4*Math.PI*2).geometry(new U),this.paint,this.people);o.instanceMatrix.setUsage(Vo),o.setColorAt(0,new Wt(1,1,1)),o.frustumCulled=!1,o.castShadow=o.receiveShadow=!0,o.count=0,o.name="people",this.walkers.push(o),this.group.add(o)}const{key:r}=e.pack;r==="river"?(this.fleet(mv(),[[-700,-430,0],[-672,-300,1],[-640,-520,2],[-1010,-1300,3]].map(([a,o,l])=>[a,o,a+.385*900*(l===3?-.3:1),o+.923*900*(l===3?-.6:1),3.8+l*.5])),this.fleet(xu(),[[-300,-700,-160,300,2.4]])):r==="lake"&&this.fleet(xu(),[[2750,-1500,3300,200,3],[3500,900,3e3,2400,2.6]])}ground;route;few;group=new pn;boats=[];walkers=[];paint;boatPaint;matrix=new ie;turn=new Wr;people;wet=(t,e)=>this.ground.shore(t,e)<-12;fleet(t,e){const n=e.map(([r,a,o,l,c],h)=>{const f=Array.from({length:61},(m,g)=>this.wet(r+(o-r)*g/60,a+(l-a)*g/60));let d=[0,-1],v=-1;f.push(!1),f.forEach((m,g)=>{m&&v<0&&(v=g),!m&&v>=0&&(g-1-v>d[1]-d[0]&&(d=[v,g-1]),v=-1)});const p=m=>{const g=r+(o-r)*m/60,y=a+(l-a)*m/60;return new U(g,this.ground.waterLevel(g,y),y)};return{a:p(d[0]),b:p(d[1]),speed:c,phase:h*.37,long:d[1]-d[0]}}).filter(r=>r.long>6&&r.a.y>0);if(!n.length)return;const i=new hs(t.geometry(new U),this.boatPaint,n.length);i.frustumCulled=!1,i.castShadow=!1,i.name="boat",this.group.add(i),this.boats.push({mesh:i,path:n})}update(t,e,n,i){const r=this.matrix;for(const{mesh:h,path:u}of this.boats)u.forEach(({a:f,b:d,speed:v,phase:p},m)=>{const g=f.distanceTo(d),y=(n*v/g+p)%2,_=y>1,x=_?2-y:y,w=f.clone().lerp(d,x),S=_?f.clone().sub(d):d.clone().sub(f);w.y+=Math.sin(n*.9+m)*.03,this.turn.setFromAxisAngle(vu,Math.atan2(-S.x,-S.z)),h.setMatrixAt(m,r.compose(w,this.turn,new U(1,1,1)))}),h.instanceMatrix.needsUpdate=!0;const{route:a}=this,o=[0,0,0,0],l=new Wt,c=Math.floor(e/14);for(let h=0;i&&h<this.people;h++){const u=c+h-Math.floor(this.people*.25),f=Xt(u,3)>.5?1:-1;if(Xt(u,11)>(this.few?.5:.72))continue;const d=(Xt(u,5)>.5?1:-1)*(.9+.5*Xt(u,7)),v=a.index(u*14+n*d%14),p=a.at(v);if(!us(p.style)||p.span)continue;const m=a.points[v],g=a.tangents[v],y=f*(p.half+1.6+1.5*Xt(u,9)),_=m.x-g.z*y,x=m.z+g.x*y,w=Math.floor((n*1.9+Xt(u,13)*4)%4),S=o[w]++,A=.93+.12*Xt(u,15);this.turn.setFromAxisAngle(vu,Math.atan2(-g.x*d,-g.z*d)+(gn(u,n*.2)-.5)*.3),this.walkers[w].setMatrixAt(S,r.compose(new U(_,m.y+.15,x),this.turn,new U(A,A,A))),this.walkers[w].setColorAt(S,l.setHex(yu[Math.floor(Xt(u,17)*yu.length)]))}this.walkers.forEach((h,u)=>{h.count=o[u],h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0)})}dispose(){for(const t of this.group.children)t.geometry.dispose(),t.dispose();this.paint.dispose(),this.group.removeFromParent()}}const xv=[{body:[[-2.25,.24],[-2.3,.52],[-2.18,.74],[-1.1,.93],[1.6,.98],[2.25,.93],[2.3,.6],[2.24,.24]],cabin:[[-1.15,.92],[-.42,1.42],[.75,1.45],[1.72,.98]],width:1.84,high:1.45},{body:[[-2.2,.32],[-2.27,.66],[-2.14,.96],[-1.1,1.08],[2.1,1.12],[2.24,.96],[2.2,.32]],cabin:[[-1.15,1.06],[-.55,1.6],[1.7,1.66],[2.12,1.12]],width:1.88,high:1.66},{body:[[-1.78,.24],[-1.82,.56],[-1.68,.82],[-1,.95],[1.65,1],[1.8,.8],[1.76,.24]],cabin:[[-1.1,.93],[-.45,1.5],[1.3,1.5],[1.72,.98]],width:1.64,high:1.5}];function yv(s,t){const{body:e,cabin:n,width:i}=xv[s],r=Math.min(...e.map(_=>_[0])),a=Math.max(...e.map(_=>_[0])),o=Math.max(...n.map(_=>_[1])),l=new Map,c=.33,h=[r+.78,a-.76];l.set("paint",pi({outline:e,arches:h.map(_=>[_,c,c+.06]),width:i,bevel:.09,bow:[.1,.06],tumble:[.05,.6,1.1],plain:!0})),l.set("glass",pi({outline:n,width:i-.14,bevel:.05,tumble:[.17,.95,o],bow:[.05,.03],plain:!0}));const u=n.map(([_,x])=>[_,x]),f=pi({outline:[[u[1][0]-.02,o-.05],[u[1][0]+.1,o+.012],[u[2][0]-.05,o+.018],[u[2][0]+.12,o-.05]],width:(i-.14)*.86,bevel:.03,plain:!0});l.set("livery",f);const d=new Os(c,c,.2,9).rotateZ(Math.PI/2),v=new Os(c*.62,c*.62,.215,7).rotateZ(Math.PI/2),p=(_,x,w,S)=>pi({outline:[[_-.03,x-S/2],[_-.03,x+S/2],[_+.03,x+S/2],[_+.03,x-S/2]],width:w,bevel:.01,plain:!0});l.set("tail",p(a+.035,.74+(s===1?.12:0),i*.86,.09)),l.set("head",p(r-.05,.66+(s===1?.1:0),i*.82,.07));const m={body:l,wheel:new Map([["rubber",d],["metal",v]]),wheels:h.flatMap(_=>[-1,1].map(x=>({x:x*(i/2-.12),y:c,z:_,side:x,scale:1})))},g=kf(m,{...Uf,livery:{tone:[1,1,1],look:[.4,.28,1,1]}}),y=_=>new He(new Float32Array(t*_),_);return g.setAttribute("iTone",y(3)),g.setAttribute("iLight",y(4)),g.setAttribute("iBoard",y(4)),g.setAttribute("iMotion",y(2)),g.setAttribute("iBody",y(3)),g}const _u=[15265006,2369323,10133414,15855850,3817029,1382170,14080474,1847125,8003368,7238518,15265006,3093304],d1=420;function _v(s){let t=0,e=1,n=0,i=1e9,r=1e9,a=-1e9,o=-1e9;for(let l=0;l<s.length;l+=2){const c=(l+2)%s.length,h=s[c]-s[l],u=s[c+1]-s[l+1],f=Math.hypot(h,u);f>t&&([t,e,n]=[f,h/f,u/f]),i=Math.min(i,s[l]),a=Math.max(a,s[l]),r=Math.min(r,s[l+1]),o=Math.max(o,s[l+1])}return{ux:e,uz:n,cx:(i+a)/2,cz:(r+o)/2,reach:Math.hypot(a-i,o-r)/2}}const Co=(s,t,e)=>{let n=!1;for(let i=0,r=s.length-2;i<s.length;r=i,i+=2){const a=s[i+1],o=s[r+1];a>e!=o>e&&t<(s[r]-s[i])*(e-a)/(o-a)+s[i]&&(n=!n)}return n};class Mv{constructor(t,e,n){this.ground=t,this.index=e,this.reach=n,this.meshes=[0,1,2].map(i=>{const r=new hs(yv(i,d1),this.finish.material,d1);return r.instanceMatrix.setUsage(Vo),r.frustumCulled=!1,r.castShadow=r.receiveShadow=!0,r.count=0,r.name="parked",r})}ground;index;reach;meshes;finish=Nf();tiles=new Map;at={x:1e9,z:1e9};setLight(t,e){this.finish.setLight(t,e)}spots(t,e){const n=t+","+e;let i=this.tiles.get(n);if(i)return i;i=[];const r=t*It,a=e*It,o=(u,f)=>u>=r&&u<r+It&&f>=a&&f<a+It,l=this.index.at(this.index.houses,r+1,a+1),c=(u,f)=>!l.some(d=>Math.hypot(d.x-u,d.z-f)<d.radius+2&&Co(d.ring,u,f)),h=(u,f,d)=>{const v=this.ground.passes(u,f)[0];v&&v.out<3.4||i.push({x:u,y:this.ground.height(u,f,!1),z:f,angle:d,tone:_u[Math.floor(Xt(u*7,f*3)*_u.length)],shape:Math.floor(Xt(f*5,u*9)*3)})};for(const u of this.index.at(this.index.patches,r+1,a+1)){if(u.kind!==0)continue;const{ux:f,uz:d,cx:v,cz:p,reach:m}=_v(u.ring),g=.35+.5*Xt(v,p);for(let y=-m+3;y<m;y+=16)for(let _=-m;_<m;_+=2.5){const x=v+f*(_+1.25)-d*(y+2.5),w=p+d*(_+1.25)+f*(y+2.5);!o(x,w)||Xt(x*3,w*3)>g||!Co(u.ring,x,w)||!Co(u.ring,x-d*2.6,w+f*2.6)||!Co(u.ring,x+d*2.6,w-f*2.6)||!c(x,w)||h(x,w,Math.atan2(d,-f)+(Xt(w,x)>.5?Math.PI:0))}}for(const u of this.index.at(this.index.lanes,r+1,a+1)){if(u.tunnel||u.kind<5||u.kind>8||u.width<4.6)continue;const{points:f}=u;for(let d=2;d<f.length;d+=2){const v=f[d-2],p=f[d-1],m=f[d]-v,g=f[d+1]-p,y=Math.hypot(m,g);for(let _=9;_<y-9;_+=7.2){const x=v+m*_/y-g/y*(u.width/2-.75),w=p+g*_/y+m/y*(u.width/2-.75);!o(x,w)||Xt(x*3,w*11)>.34||!c(x,w)||l.length<6||h(x,w,Math.atan2(-m,-g))}}}return this.tiles.set(n,i),i}update(t){if(Math.hypot(t.x-this.at.x,t.z-this.at.z)<40)return;this.at={x:t.x,z:t.z};const e=Math.ceil(this.reach/It),n=Math.floor(t.x/It),i=Math.floor(t.z/It),r=[];for(let c=-e;c<=e;c++)for(let h=-e;h<=e;h++)for(const u of this.spots(n+h,i+c)){const f=Math.hypot(u.x-t.x,u.z-t.z);f<this.reach&&r.push([f,u])}r.sort((c,h)=>c[0]-h[0]);const a=[0,0,0],o=new ie,l=new Wt;for(const[,c]of r){const h=this.meshes[c.shape],u=a[c.shape];u>=d1||(a[c.shape]++,h.setMatrixAt(u,o.makeRotationY(c.angle).setPosition(c.x,c.y+.02,c.z)),l.setHex(c.tone),h.geometry.getAttribute("iTone").setXYZ(u,l.r,l.g,l.b))}this.meshes.forEach((c,h)=>{c.count=a[h],c.instanceMatrix.needsUpdate=!0,c.geometry.getAttribute("iTone").needsUpdate=!0})}dispose(){for(const t of this.meshes)t.removeFromParent(),t.geometry.dispose(),t.dispose();this.finish.material.map?.dispose(),this.finish.material.dispose()}}const _r=40;function wv(s,t,e,n){const{pack:i,x0:r,z0:a,x1:o,z1:l}=s,{far:c}=i,h=i.ground,u=Math.ceil((o-r)/_r),f=Math.ceil((l-a)/_r),d=new Uint8Array(u*f),v=Math.hypot(t.x,t.z)||1e-6,p=t.x/v,m=t.z/v,g=t.y/v,y=(w,S)=>{if(w>r&&S>a&&w<o&&S<l){const b=(w-r)/h.step,M=(S-a)/h.step,R=Math.min(Math.floor(b),h.cols-2),E=Math.min(Math.floor(M),h.rows-2),P=b-R,C=M-E,F=E*h.cols+R;return((h.data[F]*(1-P)+h.data[F+1]*P)*(1-C)+(h.data[F+h.cols]*(1-P)+h.data[F+h.cols+1]*P)*C)/10}const A=de(Math.round((w-c.x)/c.step),0,c.cols-1),T=de(Math.round((S-c.z)/c.step),0,c.rows-1);return c.data[T*c.cols+A]};for(let w=0,S=0;w<f;w++)for(let A=0;A<u;A++,S++){const T=r+(A+.5)*_r,b=a+(w+.5)*_r,M=y(T,b)+6;let R=-1;for(let P=50;P<9e3&&M+P*g<1150;P*=1.11){const C=(y(T+p*P,b+m*P)-M-P*g)/P;if(C>R&&(R=C),R>.03)break}let E=1-dc(-.012,.012,R);if(n&&e==="clear"&&E>0){const P=dc(.57,.68,e6(T*42e-5+3.7,b*42e-5+1.3,3));if(P>0){let F=s.passes(T,b)[0]?0:1;if(F)for(const[D,O]of[[160,0],[-160,0],[0,160],[0,-160]])s.passes(T+D,b+O).length&&(F=.35);E*=1-P*.62*F}}d[S]=E*255}const _=new $s(d,u,f,Gs);_.minFilter=_.magFilter=ge,_.unpackAlignment=1,_.needsUpdate=!0;const x=Ht.uShade.value;Ht.uShade.value=_,Ht.uShadeBox.value.set(r,a,1/(u*_r),1/(f*_r)),x.image?.width>1&&x.dispose()}const qf=1;let bv;const Sv=(s,t)=>bv??=new Fa().loadAsync(s+"water.webp").then(e=>(e.colorSpace=$n,e.wrapS=e.wrapT=ls,e.minFilter=on,e.anisotropy=t,e)),Ev=`
  varying vec3 vWorld;
  varying vec4 vScreen;
  void main(){
    vec4 w = modelMatrix*vec4(position,1.);
    vWorld = w.xyz;
    gl_Position = projectionMatrix*viewMatrix*w;
    vScreen = gl_Position;
  }
`,Tv=`
  ${ss}
  varying vec4 vScreen;
  uniform sampler2D uSkyTable;
  uniform sampler2D uRipples;
  uniform sampler2D uClouds;
  uniform sampler2D uShore;
  uniform vec4 uShoreBox;
  uniform sampler2D uMirror;
  uniform vec2 uMirrorOn;
  uniform vec3 uLight;
  uniform vec3 uAmbient;
  uniform vec3 uVeil;
  uniform vec4 uMix;
  uniform vec3 uBody;
  uniform vec3 uHills;
  uniform float uRain;
  ${If}
  vec3 mirrorSky(vec3 ray){
    ray.y = max(ray.y,.004);
    ray = normalize(ray);
    vec3 c = clearSky(ray,uSun);
    float el = asin(ray.y);
    vec2 uv = vec2((atan(ray.z,ray.x)-uSunAngle)*.15915494+uTime*.000012,pow(el/1.5707963,.6666667));
    vec3 k = textureLod(uClouds,uv,0.).rgb;
    float a = k.b*uMix.x;
    c = c*(1.-a)+k.r*k.r*uLight*uMix.x+k.g*uAmbient*.36*uMix.x;
    float deck = (.62+.55*sqrt(ray.y))*(.72+.5*k.g*smoothstep(0.,.3,ray.y));
    return mix(c,uVeil*deck,uMix.y);
  }
  void main(){
    vec3 d = vWorld-cameraPosition;
    float dist = length(d);
    vec3 view = d/dist;
    float shore = texture2D(uShore,(vWorld.xz-uShoreBox.xy)*uShoreBox.zw).r*255.-64.;
    float depth = max(-shore*.19,0.);
    vec2 p = vWorld.xz;
    float t = uTime;
    // Three drifting copies of the ripple map; the long ones survive into the distance.
    vec2 a = texture2D(uRipples,p*.043+vec2(.011,.006)*t).xy*2.-1.;
    vec2 b = texture2D(uRipples,mat2(.8,.6,-.6,.8)*p*.0131-vec2(.0031,.0052)*t).xy*2.-1.;
    vec2 c = texture2D(uRipples,mat2(.6,-.8,.8,.6)*p*.137+vec2(-.021,.017)*t).xy*2.-1.;
    // Cat's paws: patches of breeze on otherwise still water.
    float gust = texture2D(uRipples,p*.0011+vec2(.0009,.0004)*t).z;
    float breeze = smoothstep(.36,.68,gust)*uWeather.z;
    float calm = smoothstep(0.,14.,-shore);
    vec2 slope = (a*.36+b*.5)*mix(.13,.62,breeze)+c*.2*mix(.2,1.,breeze)*exp(-dist*.012);
    slope += uRain*c*.4*exp(-dist*.02);
    slope *= mix(.35,1.,calm)*(1.-smoothstep(300.,3200.,dist)*.55);
    vec3 n = normalize(vec3(slope.x*.42,1.,slope.y*.42));
    float cosine = max(dot(-view,n),.0);
    float fresnel = .02+.98*pow(1.-cosine,5.);
    vec3 r = reflect(view,n);
    r.y = abs(r.y);
    vec3 sky = mirrorSky(r);
    // Slopes across the water darken the lowest reflections when no mirror image exists.
    float rim = smoothstep(.115+.05*sin(atan(r.z,r.x)*5.)+.03*sin(atan(r.z,r.x)*13.),.02,r.y);
    vec3 mirror = mix(sky,uHills,rim*.72);
    if (uMirrorOn.x>.5 && abs(vWorld.y-uMirrorOn.y)<.5){
      vec2 q = vScreen.xy/vScreen.w*.5+.5;
      vec2 shift = slope*vec2(.05,.11)*min(1.,9./sqrt(dist+1.));
      vec4 seen = texture2D(uMirror,vec2(q.x,1.-q.y)+shift);
      mirror = mix(sky,seen.rgb,seen.a);
    }
    float sun = landShade(vWorld);
    vec3 down = uLight*max(uSun.y,0.)*sun*(1.-uMix.y)+uAmbient*(1.-uMix.y)+uVeil*3.*uMix.y;
    // Upwelling light: greenish in the depths, silty along the edge.
    vec3 body = mix(uBody*2.6+vec3(.03,.026,.014),uBody,smoothstep(.0,2.6,depth))*down*.3183;
    vec3 color = mix(body,mirror,fresnel);
    vec3 h = normalize(uSun-view);
    float spread = mix(.0011,.012,clamp(breeze+uRain,0.,1.))+.0006*smoothstep(100.,2500.,dist);
    float nh = max(dot(n,h),0.);
    float lobe = spread/(3.14159*pow(nh*nh*(spread-1.)+1.,2.));
    color += uLight*(1.-uMix.y)*sun*min(lobe*fresnel*.25,14.)*max(uSun.y+.12,0.);
    // A thin line of foam and wet sand where ripples run ashore.
    float lap = shore+.55*sin(t*.7+p.x*.35+p.y*.21)+a.x*1.4;
    float foam = smoothstep(-1.9,-.7,lap)*(.35+.65*smoothstep(.45,.62,texture2D(uRipples,p*.21+t*.01).z))*.42;
    color = mix(color,down*.19,foam);
    float alpha = clamp(1.-exp(-depth*1.5)+fresnel*.8*smoothstep(.02,.2,depth)+foam,0.,1.);
    if (alpha<.01) discard;
    gl_FragColor = vec4(aerial(color,vWorld),alpha);
  }
`;class Av{constructor(t,e,n){this.ground=t,this.quality=n,this.group.name="water";const{pack:i}=t,{data:r,rows:a,cols:o,step:l}=i.shore,c=new $s(Uint8Array.from(r),o,a,Gs);c.minFilter=c.magFilter=ge,c.unpackAlignment=1,c.needsUpdate=!0,this.uniforms={...Ht,uRipples:{value:e},uClouds:{value:null},uShore:{value:c},uShoreBox:{value:new fe(t.x0-l/2,t.z0-l/2,1/(o*l),1/(a*l))},uMirror:{value:null},uMirrorOn:{value:new Mt(0,0)},uLight:{value:new U},uAmbient:{value:new U},uVeil:{value:new U},uMix:{value:[1,0,0,0]},uBody:{value:new Wt(.006,.019,.017)},uHills:{value:new U},uRain:{value:0}},this.material=new tn({vertexShader:Ev,fragmentShader:Tv,uniforms:this.uniforms,transparent:!0,side:Ge});for(const{level:h,rings:u}of i.water){const f=u.map(g=>Array.from({length:g.length/2},(y,_)=>new Mt(g[2*_],g[2*_+1]))),d=di.triangulateShape(f[0],f.slice(1)),v=f.flat(),p=new ye;if(!d.length)continue;p.setAttribute("position",new re(v.flatMap(g=>[g.x,0,g.y]),3)),p.setIndex(d.flat()),p.computeBoundingSphere();const m=new be(p,this.material);m.position.y=h,m.updateMatrix(),m.matrixAutoUpdate=!1,m.renderOrder=5,m.name="lake",this.group.add(m),this.levels.includes(h)||this.levels.push(h)}n.mirror>0&&(this.mirror=new an(8,8,{type:Ui,minFilter:ge,magFilter:ge}))}ground;quality;group=new pn;levels=[];material;mirror;twin=new Mn;uniforms;plane=new Ji;light(t){const e=t.mesh.material.uniforms,n=this.uniforms;n.uClouds.value=e.uClouds.value,n.uLight.value.copy(e.uLight.value),n.uAmbient.value.copy(e.uAmbient.value),n.uVeil.value.copy(e.uVeil.value),n.uMix.value=e.uMix.value,n.uHills.value.copy(e.uGround.value).multiplyScalar(.8),n.uRain.value=t.moment.weather==="rain"?1:0}resize(t,e){this.mirror?.setSize(Math.max(8,Math.round(t*this.quality.mirror)),Math.max(8,Math.round(e*this.quality.mirror)))}reflect(t,e,n){const i=this.uniforms;if(i.uMirrorOn.value.x=0,!this.mirror)return;const r=n.position;let a=-1e9,o=1e9;for(let p=0;p<16;p++)for(const m of[25,80,220,500]){const g=r.x+Math.cos(p*Math.PI/8)*m,y=r.z+Math.sin(p*Math.PI/8)*m;m<o&&this.ground.contains(g,y)&&this.ground.shore(g,y)<0&&(o=m,a=this.ground.waterLevel(g,y))}if(a<-1e3||r.y<a+.2||r.y>a+160)return;const l=this.twin,c=new ie().set(1,0,0,0,0,-1,0,2*a,0,0,1,0,0,0,0,1);l.matrixAutoUpdate=!1,l.matrixWorld.copy(c).multiply(n.matrixWorld).multiply(new ie().makeScale(1,-1,1)),l.matrixWorldInverse.copy(l.matrixWorld).invert(),l.projectionMatrix.copy(n.projectionMatrix),l.near=n.near,l.far=n.far,l.position.setFromMatrixPosition(l.matrixWorld),l.layers.set(qf),this.plane.set(new U(0,1,0),-a+.05).applyMatrix4(l.matrixWorldInverse);const h=l.projectionMatrix.elements,u=new fe(this.plane.normal.x,this.plane.normal.y,this.plane.normal.z,this.plane.constant),f=new fe((Math.sign(u.x)+h[8])/h[0],(Math.sign(u.y)+h[9])/h[5],-1,(1+h[10])/h[14]);u.multiplyScalar(2/u.dot(f)),h[2]=u.x,h[6]=u.y,h[10]=u.z+1,h[14]=u.w,l.projectionMatrixInverse.copy(l.projectionMatrix).invert();const d=t.shadowMap.autoUpdate,v=t.getClearAlpha();t.shadowMap.autoUpdate=!1,t.setClearAlpha(0),t.setRenderTarget(this.mirror),t.clear(),l.matrixWorldAutoUpdate=!1,t.render(e,l),t.setRenderTarget(null),t.setClearAlpha(v),t.shadowMap.autoUpdate=d,i.uMirror.value=this.mirror.texture,i.uMirrorOn.value.set(1,a)}dispose(){this.group.removeFromParent();for(const t of this.group.children)t.geometry.dispose();this.material.dispose(),this.mirror?.dispose(),this.uniforms.uShore.value.dispose()}}let Rv;function Cv(s,t){const e=async n=>{const i=await new Fa().loadAsync(s+n+".webp");return i.wrapS=i.wrapT=ls,i.minFilter=on,i.anisotropy=t,i};return Rv??=Promise.all(["asphalt","asphalt-normal","concrete","concrete-normal"].map(e)).then(([n,i,r,a])=>({asphalt:n,asphaltNormal:i,concrete:r,concreteNormal:a}))}const p1=`
  float hash1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float soft(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash1(i),hash1(i+vec2(1.,0.)),f.x),mix(hash1(i+vec2(0.,1.)),hash1(i+1.),f.x),f.y); }
`,Pv=`
  {
    // uv holds metres across and along; the vertex colour carries the cross-section.
    float side = vUv.x, along = vUv.y;
    float edge = vColor.r*16.-abs(side), lane = max(vColor.g*8.,2.), median = vColor.b*4.;
    vec2 p = vWorld.xz;
    float dist = length(vWorld-cameraPosition);
    vec3 a = texture2D(uSurface,p*.33).rgb; a *= a;
    float far = texture2D(uSurface,p.yx*.041).g, mid = soft(p*.55), fine = soft(p*2.3);
    vec3 color = a*(.62+.95*far*far*2.);
    float s = (abs(side)-median)/lane, c = (fract(s)-.5)*lane;
    float driven = step(0.,s)*smoothstep(.0,.5,edge);
    // Polished wheel paths, oil along the middle, dust gathering at the edge.
    float track = exp(-pow((abs(c)-.80)/.30,2.))*driven;
    color *= 1.-track*(.10+.10*mid);
    color *= 1.-exp(-pow(c/.34,2.))*driven*(.10+.16*soft(vec2(along*.09,floor(s))))*(.6+.4*fine);
    // Repairs: rectangular patches of newer or older asphalt.
    vec2 cell = vec2(floor(s*2.+.3),floor(along/11.));
    float chance = hash1(cell+sign(side)*7.3);
    if (chance>.955){
      vec2 q = vec2(fract(s*2.+.3),fract(along/11.));
      float box = smoothstep(.04,.06,q.x)*smoothstep(.96,.94,q.x)*smoothstep(.06,.065,q.y)*smoothstep(.06+.8*hash1(cell+3.),.055+.8*hash1(cell+3.),q.y);
      color = mix(color,color*(chance>.98?.66:1.22),box*.8);
    }
    // Sealed cracks wander along the lane joints and across.
    float wander = (soft(vec2(along*.23,side*.1+4.))-.5)*.7+(soft(vec2(along*1.3,2.))-.5)*.16;
    float crack = smoothstep(.028,.008,abs(fract(s+wander/lane)-.02)*lane)*step(.52,soft(vec2(along*.035,floor(s)*5.)));
    float across = smoothstep(.022,.006,abs(fract((along+(soft(vec2(side*.7,floor(along/19.)))-.5)*2.4)/19.)-.5)*19.)*step(.45,hash1(vec2(floor(along/19.),1.)));
    color *= 1.-(max(crack,across)*.62)*(1.-smoothstep(25.,70.,dist));
    float dust = smoothstep(.55,.0,edge-mid*.35);
    color = mix(color,vec3(.21,.18,.14)*(.6+.7*fine),dust*.62);
    diffuseColor.rgb = color*uTone;
    roadRough = mix(.93-.10*track,.97,dust);
    // Puddles collect in the wheel paths and along the kerb.
    puddle = uWeather.x*(1.-localLight(vWorld).z)*smoothstep(.56,.80,soft(p*.21)*.5+soft(p*.9)*.22+track*.17+smoothstep(1.4,.2,edge)*.22);
    bumps = (1.-smoothstep(12.,55.,dist))*(1.-puddle);
    // Tyres keep two dark lines open; slush lies between them.
    snowCover = mix(.42+.5*mid,.05+.12*fine,clamp(track*1.35+exp(-pow(c/.55,2.))*.25*driven,0.,1.));
  }
`;class Lv{asphalt;paint;concrete;steel;props;glow;panel;stencil;tone={value:new Wt(1,1,1)};constructor(t,e){const n={side:Ge,vertexColors:!0},i=new Nn({...n,roughness:.92});Object.assign(i,{defines:{STANDARD:"",USE_UV:""}}),this.asphalt=Ke(i,{id:"asphalt",porous:.9,uniforms:{uSurface:{value:t.asphalt},uSurfaceNormal:{value:t.asphaltNormal},uTone:this.tone},fragment:r=>r.replace("float skyOpen",`uniform sampler2D uSurface;
uniform sampler2D uSurfaceNormal;
uniform vec3 uTone;
${p1}
float roadRough=.92, puddle=0., bumps=1.;
float skyOpen`).replace("#include <color_fragment>",Pv).replace("#include <roughnessmap_fragment>","float roughnessFactor = roadRough;").replace("#include <normal_fragment_maps>",`
            vec3 grain = texture2D(uSurfaceNormal,vWorld.xz*.33).rgb;
            vec3 flat3 = inverseTransformDirection(normal,viewMatrix);
            vec3 rough3 = normalize(flat3+vec3(grain.x*2.-1.,0.,-(grain.y*2.-1.))*.75*bumps);
            normal = normalize((viewMatrix*vec4(rough3,0.)).xyz);
            diffuseColor.rgb *= mix(1.,.55+grain.z*.62,bumps);`).replace("#include <lights_physical_fragment>",`roughnessFactor = mix(roughnessFactor,.045,puddle);
diffuseColor.rgb *= 1.-puddle*.45;
#include <lights_physical_fragment>`)}),this.paint=Ke(new Nn({...n,roughness:.72,polygonOffset:!0,polygonOffsetFactor:-1.5,polygonOffsetUnits:-6}),{id:"roadpaint",porous:.3,reflective:.9,fragment:r=>r.replace("float skyOpen",p1+`
float skyOpen`).replace("#include <color_fragment>",`#include <color_fragment>
            snowCover = .38;
            {
              float d = length(vWorld-cameraPosition), near = 1.-smoothstep(18.,60.,d);
              float wear = soft(vWorld.xz*13.)*.55+soft(vWorld.xz*37.)*.3+soft(vWorld.xz*.7)*.32;
              if (near>.01 && wear>1.02-.02*near) discard;
              diffuseColor.rgb *= mix(.86,1.-.5*smoothstep(.62,1.,wear),near)*(.86+.14*soft(vWorld.xz*.23));
            }`)}),this.concrete=Ke(new Nn({...n,roughness:.88}),{id:"concrete",uniforms:{uSurface:{value:t.concrete},uSurfaceNormal:{value:t.concreteNormal}},fragment:r=>r.replace("float skyOpen",`uniform sampler2D uSurface;
uniform sampler2D uSurfaceNormal;
${p1}
float skyOpen`).replace("#include <normal_fragment_maps>",`
            {
              vec3 w = inverseTransformDirection(normal,viewMatrix), q = abs(w);
              vec2 uv = q.y>.6 ? vWorld.xz : q.x>q.z ? vWorld.zy : vWorld.xy;
              vec3 a = texture2D(uSurface,uv*.27).rgb; a *= a;
              float big = soft(uv*.31)*.6+soft(uv*1.7)*.4;
              diffuseColor.rgb *= a*2.55*(.80+.36*big);
              // Rain streaks below edges.
              if (q.y<.6) diffuseColor.rgb *= 1.-.28*smoothstep(.55,.9,soft(vec2(uv.x*2.6,uv.y*.17)));
              vec3 g = texture2D(uSurfaceNormal,uv*.27).rgb*2.-1.;
              vec3 t = q.y>.6 ? vec3(1.,0.,0.) : q.x>q.z ? vec3(0.,0.,1.) : vec3(1.,0.,0.);
              vec3 b = cross(w,t);
              normal = normalize((viewMatrix*vec4(normalize(w+(t*g.x+b*g.y)*.6),0.)).xyz);
            }`)}),this.steel=Ke(new Nn({...n,metalness:.72,roughness:.46}),{porous:0}),this.props=Ke(new Nn({...n,metalness:.08,roughness:.55}),{porous:.1}),this.glow=Ke(new Vc({...n}),{id:"glow",sheltered:!0}),this.panel=Ke(new Nn({...n,map:e,emissiveMap:e,emissive:16777215,emissiveIntensity:.02,roughness:.42}),{id:"panel",porous:0,reflective:5}),this.stencil=Ke(new Nn({...n,map:e,alphaTest:.5,roughness:.72,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8}),{id:"stencil",porous:.3,reflective:.9})}setLight(t,e,n,i){this.glow.color.setScalar(t?1.1:e?2.2:.55/Math.max(i,.12)),this.panel.emissiveIntensity=t?.012:0,this.tone.value.setScalar(1+n*.35)}dispose(){for(const t of[this.asphalt,this.paint,this.concrete,this.steel,this.props,this.glow,this.panel,this.stencil])t.dispose()}}const m1='"Pretendard Variable", "Noto Sans CJK KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif',Dv={서충주도서관:"Seochungju Library",중앙탑중학교:"Jungangtap Middle School",기업도시로:"Gieopdosi-ro",기업도시2로:"Gieopdosi 2-ro",기업도시3로:"Gieopdosi 3-ro",원앙길:"Wonang-gil",원앙4길:"Wonang 4-gil",생활체육공원:"Sports Park","충주댐 인증센터":"Chungju Dam",충주댐:"Chungju Dam",충주호수로:"Chungjuhosu-ro","종민동 호반길":"Jongmin-dong","종댕이길 방면":"Jongdaengi-gil",마즈막재:"Majeumakjae",안림로:"Allim-ro",금봉대로:"Geumbong-daero",번영대로:"Beonyeong-daero",국원대로:"Gugwon-daero",연수로:"Yeonsu-ro",연원로:"Yeonwon-ro",충주산단5로:"Chungjusandan 5-ro","수안보 온천":"Suanbo Hot Springs",물탕공원:"Multang Park",벚꽃길:"Cherry Blossom Road",수안보로:"Suanbo-ro","수회리 방면":"Suhoe-ri",중원대로:"Jungwon-daero",안보리:"Anbo-ri",수안보온천제2터널:"Suanbo Oncheon 2 Tunnel",수안보온천제1터널:"Suanbo Oncheon 1 Tunnel","탄금호 조정경기장":"Tangeum Lake Rowing Center",중앙탑사적공원:"Jungangtap Park",중앙탑길:"Jungangtap-gil",청금로:"Cheonggeum-ro",탄금교:"Tangeumgyo Br.",탄금대로:"Tangeum-daero",탄금대교:"Tangeumdaegyo Br.",서부순환대로:"Seobusunhwan-daero",오석리:"Oseok-ri",김생로:"Gimsaeng-ro",조정지댐:"Regulation Dam"},Mr=2048,Iv=408,Mu=120;class Uv{cells=new Map;g;texture;constructor(){const t=document.createElement("canvas");t.width=t.height=Mr,this.g=t.getContext("2d"),this.texture=new Na(t),this.texture.colorSpace=Qe,this.texture.minFilter=on,this.texture.anisotropy=8}cell(t,e){const n=this.cells.get(t);if(n)return n;const i=this.cells.size,r=i%5*Iv+4,a=Math.floor(i/5)*Mu+4;if(a+Mu>Mr)return this.cells.values().next().value;const{g:o}=this;o.save(),o.translate(r,a),o.beginPath(),o.rect(0,0,400,112),o.clip(),o.textAlign="center",o.textBaseline="middle",e(o),o.restore(),this.texture.needsUpdate=!0;const l=[(r+1)/Mr,1-(a+111)/Mr,(r+399)/Mr,1-(a+1)/Mr];return this.cells.set(t,l),l}guide(t,e,n=0){return this.cell(`${e}:${t}:${n}`,i=>{i.fillStyle={route:"#00684a",place:"#6b3f26",street:"#1255a0",bus:"#14507a",tunnel:"#1d3f38"}[e],i.fillRect(0,0,400,112),i.strokeStyle=i.fillStyle="#fdfdf8",i.lineWidth=3,i.beginPath(),i.roundRect(5,5,390,102,10),i.stroke();const r=e==="route"||e==="place",a=Dv[t],o=r?234:200,l=r?278:360;r&&(i.save(),i.translate(50,56),n<0&&i.scale(-1,1),i.fill(new Path2D(n?"M-19 36 V-12 Q-19 -20 -10 -20 H8 V-34 L36 -12 L8 10 V-4 H-3 V36 Z":"M0 -40 L26 -8 H8 V38 H-8 V-8 H-26 Z")),i.restore()),i.font=`750 48px ${m1}`,i.fillText(t,o,a?42:58,l),a&&(i.font="600 25px Arial, sans-serif",i.fillText(a,o,84,l))})}board(t){return this.cell("board:"+t,e=>{e.fillStyle="#2a3a3f",e.fillRect(0,0,400,112),e.strokeStyle="#d9c9a4",e.lineWidth=2,e.strokeRect(6,6,388,100),e.fillStyle="#f6f1e4",e.font=`750 56px ${m1}`,e.fillText(t,200,59,364)})}speed(t){return this.cell("speed"+t,e=>{e.translate(200,56),e.scale(3.57,1),e.fillStyle="#fff",e.strokeStyle="#d0201a",e.lineWidth=10,e.beginPath(),e.arc(0,0,48,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="#10151f",e.font="800 54px Arial, sans-serif",e.fillText(String(t),0,4,72)})}chevron(t){return this.cell("chevron"+t,e=>{e.fillStyle="#f7b500",e.fillRect(0,0,400,112),t||(e.translate(400,0),e.scale(-1,1)),e.fillStyle="#141414",e.fill(new Path2D("M40 0 H204 L380 56 L204 112 H40 L214 56 Z"))})}warning(t){return this.cell("warning"+t,e=>{e.translate(200,56),e.scale(3.57,1),e.fillStyle="#f7c100",e.strokeStyle="#d0201a",e.lineJoin="round",e.lineWidth=9;const n=new Path2D("M0 -47 L50 42 H-50 Z");e.fill(n),e.stroke(n),e.strokeStyle=e.fillStyle="#121212",e.lineWidth=8,t==="curve"?e.stroke(new Path2D("M-9 32 V20 C-9 6 11 6 11 -8 V-14")):t==="fall"?e.fill(new Path2D("M-22 34 L-6 -14 L2 6 L10 34 Z M12 2 a6 6 0 1 0 .1 0 M20 18 a5 5 0 1 0 .1 0")):e.fill(new Path2D("M-5 -18 a7 7 0 1 0 10 0 Z M-14 34 L-4 6 L4 6 L16 34 L8 34 L0 16 L-7 34 Z"))})}paint(t){return this.cell("paint"+t,e=>{if(e.fillStyle="#fff",t==="arrow")e.fill(new Path2D("M200 2 L390 46 L240 38 V110 H160 V38 L10 46 Z"));else if(t==="left")e.fill(new Path2D("M20 40 L150 8 V28 H250 Q300 28 300 60 V110 H226 V62 Q226 54 214 54 H150 V74 Z"));else if(/^\d+$/.test(t))e.translate(200,58),e.scale(2.7,1),e.font="800 108px Arial, sans-serif",e.fillText(t,0,2,135);else{const n=t.split(" ");e.font=`800 ${n.length>1?46:60}px ${m1}`,n.forEach((i,r)=>e.fillText(i,200,56+(r-(n.length-1)/2)*52,380))}})}dispose(){this.texture.dispose()}}const Cs=s=>new URL(s,document.baseURI).href;class Nv{constructor(t,e,n,i,r){this.scene=t,this.renderer=e,this.pack=n,this.route=i,this.quality=r,this.group.name="world",this.ground=new X8(n,i),this.features=new C8(n),t.add(this.group)}scene;renderer;pack;route;quality;group=new pn;ground;terrain;highway;forest;water;grass;town;landmarks;grid;life;parked;facade;materials;sheet=new Uv;features;async build(t){const{season:e}=t,{key:n,scale:i}=this.pack,[r,a,o,l,c,h,u]=await Promise.all([du(Cs(`world/${n}/near-${e}.webp`),this.quality.anisotropy),du(Cs(`world/${n}/far-${e}.webp`)),nv(Cs("textures/"),this.quality.anisotropy),Cv(Cs("textures/"),this.quality.anisotropy),V8(Cs("textures/"),this.quality.anisotropy),Sv(Cs("textures/"),this.quality.anisotropy),hv(Cs("textures/"),this.quality.anisotropy,this.quality.tier==="low"?2:1),document.fonts?.load('750 48px "Pretendard Variable"',"충주호수로가나다")]);this.terrain=new ov(this.ground,this.features,this.quality,e,{near:r,far:a,scale:i[e]},o,this.portals()),this.materials=new Lv(l,this.sheet.texture),this.highway=new K8(this.route,this.ground,this.materials,this.sheet,this.quality),this.forest=new G8(this.renderer,c,this.ground,this.route,this.terrain,e,this.quality),this.facade=new uv(u),this.town=new fv(this.ground,this.features,this.facade,this.quality),this.landmarks=new pv(this.ground,this.route,this.materials,this.facade,this.sheet),this.grid=new Q8(this.ground,this.materials),this.life=new vv(this.ground,this.route,this.materials,this.quality.tier==="low"),this.parked=new Mv(this.ground,this.features,this.quality.tier==="low"?180:this.quality.tier==="medium"?280:420),this.grass=new q8(c,this.ground,this.terrain,e,this.quality),this.water=new Av(this.ground,h,this.quality),this.group.add(this.terrain.group,this.highway.group,this.forest.group,this.water.group,this.grass.group,this.town.group,this.landmarks.group,this.grid.group,this.life.group,...this.parked.meshes)}light(t){const{time:e,weather:n}=t.moment;wv(this.ground,Ht.uSun.value,n,e==="day"||e==="morning"),this.water.light(t),this.facade.setLight(e),this.landmarks.light(t.moment,t.exposure),this.parked.setLight(e==="night",t.exposure),this.materials.setLight(e==="night",e==="sunset",Ht.uWeather.value.y,t.exposure)}reflect(t){this.group.traverse(n=>{n.name!=="lake"&&!n.name.startsWith("tree-")&&n.name!=="grass"&&n.layers.enable(qf)});const e=Ht.uWeather.value.w;Ht.uWeather.value.w=0,this.water.reflect(this.renderer,this.scene,t),Ht.uWeather.value.w=e}portals(){const t=[];for(const[e,n,i]of this.pack.route.spans)if(!(i!=="tunnel"&&i!=="pass"))for(const r of[e,n]){const a=this.route.points[r%this.route.length],o=this.route.tangents[r%this.route.length];t.push({x:a.x,y:a.y,z:a.z,angle:Math.atan2(o.z,o.x),half:this.route.at(r).half+1.6,height:i==="pass"?6.4:7.6,depth:7})}return t}update(t,e=5){if(this.landmarks.update(t),this.grid.update(t),this.parked.update(t),this.highway.update(t.x,t.z,e))return;const n=this.terrain.update(t.x,t.z,e);this.grass.update(t,e*.4),this.town.update(t,n?0:e*.6),this.forest.update(t,n?0:e)}settle(t){const e=performance.now();for(;this.highway.update(t.x,t.z,200)&&performance.now()-e<9e3;);for(this.highway.update(t.x,t.z,0);this.terrain.update(t.x,t.z,200)&&performance.now()-e<9e3;);for(;this.forest.update(t,200)&&performance.now()-e<15e3;);for(;this.grass.update(t,200)&&performance.now()-e<16e3;);for(;this.town.update(t,200)&&performance.now()-e<19e3;);}dispose(){this.terrain?.dispose(),this.forest?.dispose(),this.grass?.dispose(),this.town?.dispose(),this.landmarks?.dispose(),this.grid?.dispose(),this.life?.dispose(),this.parked?.dispose(),this.facade?.material.dispose(),this.water?.dispose(),this.highway?.dispose(),this.materials?.dispose(),this.sheet.dispose(),this.group.removeFromParent()}}const{clamp:Fv,damp:wr,lerp:Ln,smoothstep:wu}=Xn,ca=new U(0,1,0),bu=s=>new URL(s,document.baseURI).href,g1={spring:[.085,.09,.05],summer:[.06,.08,.035],autumn:[.11,.09,.05],winter:[.13,.115,.09]};function zv({time:s,weather:t}){return s==="night"?{tint:[.95,.985,1.12],contrast:1.28,saturation:1.12,gain:.62}:t==="rain"?{tint:[.97,1,1.03],contrast:1.42,saturation:1.12,gain:.58}:t==="snow"?{tint:[.975,1,1.035],contrast:1.34,saturation:1.1,gain:.56}:t==="fog"?{tint:[1,1,1.01],contrast:1.26,saturation:1.1,gain:.66}:s==="sunset"?{tint:[1.035,1,.965],contrast:1.34,saturation:1.28,gain:.78}:s==="morning"?{tint:[1.02,1,.985],contrast:1.34,saturation:1.24,gain:.76}:{tint:[1.01,1,.985],contrast:1.4,saturation:1.28,gain:.75}}function kv(){const s=document.createElement("canvas").getContext("webgl2");if(!s)return"low";const t=s.getExtension("WEBGL_debug_renderer_info"),e=t?String(s.getParameter(t.UNMASKED_RENDERER_WEBGL)):"";return s.getExtension("WEBGL_lose_context")?.loseContext(),/swiftshader|llvmpipe|software|basic render/i.test(e)?"low":matchMedia("(pointer:coarse)").matches?/Apple GPU|Adreno \(TM\) [78]\d\d|Mali-G[67]\d\d|Immortalis|Xclipse/i.test(e)?"medium":"low":/RTX|GTX|NVIDIA|Radeon|Apple M|Apple GPU|Arc\b/i.test(e)?"high":/Intel.*(U?HD Graphics)|Mali|Adreno|PowerVR/i.test(e)?"low":"medium"}const Xf=()=>{const s=document.createElement("canvas").getContext("webgl2"),t=s?.getExtension("WEBGL_debug_renderer_info"),e=s&&t?String(s.getParameter(t.UNMASKED_RENDERER_WEBGL)):"";return s?.getExtension("WEBGL_lose_context")?.loseContext(),/swiftshader|llvmpipe|software/i.test(e)};class $f{constructor(t,e=()=>{}){this.container=t,this.renderer=new Mg({antialias:!1,powerPreference:"high-performance"}),this.renderer.info.autoReset=!1,this.renderer.domElement.addEventListener("webglcontextlost",()=>this.alive&&e()),t.replaceChildren(this.renderer.domElement),this.sky=new m8(this.renderer,this.scene,bu("sky/")),this.falling=new N8(this.scene,this.slow?1600:3600)}container;renderer;scene=new Go;camera=new Mn(54,1,.12,3e4);quality;world;sky;cascades;post;fleet;local;falling;packs=new Map;trip;slow=Xf();alive=!0;size={w:0,h:0,scale:1};look=0;sway=0;swayYaw=0;adapt=1;inside=0;bank=0;lastShot="";seen=!1;matrix=new ie;frames={sum:0,n:0,hold:0};vector=new U;busy=!1;stale=!1;pack(t,e){let n=this.packs.get(t);return n||(n=_6(bu(`world/${t}/base.bin`),e),this.packs.set(t,n),n.catch(()=>this.packs.delete(t))),n}needsBuild(t,e){return!this.world||!this.trip||!!t.classic||t.course!==this.trip.course||t.season!==this.trip.season||e!==this.quality.tier}async configure(t,e,n,i=()=>{}){this.busy=!0;try{const r=this.needsBuild(t,e),a=r||this.stale||t.time!==this.trip?.time||t.weather!==this.trip?.weather;if(r){const o=await this.pack(t.course,l=>i(l*.45));i(.46),this.clear(),this.quality={...J6[e]},this.slow&&Object.assign(this.quality,{samples:0,motion:!1,occlusion:!1,mirror:0}),Ph(t.course,o),await this.sky.set(t,g1[t.season]),i(.52),this.cascades=new n8(this.scene,this.renderer,this.quality.cascades,this.quality.shadowMap),this.world=new Nv(this.scene,this.renderer,o,Qt,this.quality),await this.world.build(t),i(.78),this.local=new U8(this.world.highway,Qt,this.world.ground,this.world.features),this.fleet=new R8(this.scene,e==="low"?.3:e==="medium"?.42:.55),this.post=new Z6(this.renderer,this.quality),this.size.w=0}else Ph(t.course,await this.pack(t.course)),a&&await this.sky.set(t,g1[t.season]);this.trip={...t},this.fleet.setCar(t.model,jo[t.paint].hex),a&&this.relight(),this.resize(),r&&(await new Promise(o=>setTimeout(o)),this.fleet.warm(),i(.82),this.settle(ke(n).position),i(.95),await this.renderer.compileAsync(this.scene,this.camera).catch(()=>{})),this.cut(),i(1)}finally{this.busy=!1}}settle(t){this.world?.settle(t.clone().add(new U(0,3,0))),this.cut()}cut(){this.bank=0,this.post?.cut(),this.cascades?.refresh(),this.seen=!1}relight(){const{sky:t,trip:e}=this,{time:n,weather:i}=e,r=n==="night",a=i!=="clear";this.cascades.set(t.light.color,t.light.intensity),Ht.uWeather.value.set(i==="rain"?1:0,i==="snow"?1:0,i==="rain"?1.5:1,this.world.forest.radius||this.quality.treeMesh),this.world.light(t),this.falling.set(i==="rain"||i==="snow"?i:void 0),this.local.set(r||n==="sunset"||a&&n!=="day"),Ht.uLamp.value.setScalar(r?.3:n==="sunset"?.42:a?.3:0),Ht.uTunnel.value.set(1.16,1,.76).multiplyScalar(1.75/(t.exposure*(r?.55:2.4))),this.fleet.setLight(r,t.exposure),this.adapt=1,this.stale=!1}resize(){const{container:t,size:e,quality:n,post:i}=this,r=t.clientWidth,a=t.clientHeight;if(!r||!a||!i)return;const o=(this.slow?.2:n.megapixels)*1e6*e.scale**2,l=Math.min(devicePixelRatio,Math.sqrt(o/(r*a))),c=Math.max(2,Math.round(r*l)),h=Math.max(2,Math.round(a*l));this.camera.aspect=r/a,!(c===e.w&&h===e.h)&&(e.w=c,e.h=h,this.renderer.setPixelRatio(1),this.renderer.setSize(c,h,!1),i.resize(c,h),Of.value.set(c,h),this.world?.water.resize(c,h))}pace(t){const e=this.frames;if(t<=0||t>.15||this.slow)return;if(e.hold>0){e.hold-=t;return}if(e.sum+=t,++e.n<90)return;const n=e.sum/e.n*1e3,{size:i}=this;e.sum=e.n=0;const r=n>24?Math.max(.55,i.scale*.88):n<17.4&&i.scale<1?Math.min(1,i.scale*1.06):i.scale;Math.abs(r-i.scale)>.01&&(i.scale=r,e.hold=r<i.scale?1.5:6,this.resize())}draw(t,e,n){const{world:i,cascades:r,post:a,sky:o,camera:l,trip:c}=this;if(!i||!r||!a||!c||!Qt)return;this.pace(e),Ht.uTime.value+=e;const{position:h,forward:u,right:f}=ke(t.distance),d=h.addScaledVector(f,t.offset),v=u.clone().applyAxisAngle(ca,-t.yaw),p=Qt.at(t.distance);this.aim(t,e,n,d,u,f,v);const m=l.position,g=!!n.shot,y=n.shot?[n.shot.eye.x,n.shot.eye.z].map(Math.round).join():"";(g!==(this.lastShot!=="")||g&&Math.hypot(m.x-this.vector.x,m.z-this.vector.z)>60)&&this.cut(),this.lastShot=y,this.vector.copy(m);const _=g?l.getWorldDirection(new U):v,x=g?m.clone().addScaledVector(_,4):d;_.y=0,_.normalize(),g&&(x.y=Math.min(m.y,i.ground.height(x.x,x.z)+2)),this.inside=g?0:p.tunnel,Ht.uInside.value=wr(Ht.uInside.value,this.inside,6,e||1);const w=i.ground.waterLevel(m.x,m.z),S=c.weather==="clear"?w>-1e3?w:this.bank:x.y-5;this.bank=e&&this.bank?wr(this.bank,S,.5,e):S||x.y-24,Ht.uHaze.value.z=this.bank;const{time:A,weather:T}=c,b=A==="night",M=T!=="clear",R=b||M||A==="sunset"||this.inside>0;this.local.update(x,_),Ht.uBeamAt.value.copy(d).addScaledVector(v,1.9),Ht.uBeamAt.value.y+=.72,Ht.uBeamTo.value.copy(v).setY(v.y-.012).normalize(),Ht.uBeam.value.set(1,.95,.86).multiplyScalar(n.empty||g&&!b?0:b?11:R?11*Math.min(1.4,1/o.exposure):0),this.matrix.lookAt(d,v.clone().add(d),ca).setPosition(d),this.fleet.drive(this.matrix,t,e,R,!(n.empty??!1)),this.fleet.traffic(t,e,b,M||A==="sunset"),this.fleet.flush(),T==="rain"&&this.sparkle(d),i.update(m,this.slow?60:e?5:60),i.life.update(m,t.distance,Ht.uTime.value,T!=="rain"&&A!=="night"),r.update(x,_,Ht.uSun.value),this.falling.update(l,e),o.update(l,this.inside),this.adapt=e?wr(this.adapt,Ln(1,b?.55:2.4,this.inside),this.inside>.5?2.4:3.6,e):Ln(1,b?.55:2.4,this.inside);const E=zv(c),{film:P}=n,C=this.vector2.copy(Ht.uSun.value).multiplyScalar(1e3).add(m).project(l),F=Ht.uSun.value.dot(l.getWorldDirection(new U)),D=Math.max(Math.abs(C.x),Math.abs(C.y)),O=b||M||this.inside>.5||F<.2?0:(1-dc(.9,1.5,D))*(A==="day"?.25:.62);i.reflect(l),a.render(this.scene,l,{exposure:o.exposure*E.gain*this.adapt*(P?.gain??1),shutter:g||!e||n.empty?0:Math.min(1,.012/e)*.5,time:Ht.uTime.value,tint:this.vector3.set(...E.tint).multiply(this.vector5.set(...P?.tint??[1,1,1])),contrast:E.contrast*(P?.contrast??1),saturation:E.saturation*(P?.saturation??1),vignette:P?.vignette??.3,rays:{x:C.x*.5+.5,y:C.y*.5+.5,strength:O,color:this.vector4.copy(Ht.uMist.value)}})}vector2=new U;vector3=new U;vector4=new U;vector5=new U;aim(t,e,n,i,r,a,o){const{camera:l}=this,c=Ys[t.model],h=Math.abs(t.speed)/50,u=1-wu(l.aspect,.5,1.05);if(l.up.copy(ca),n.shot){l.position.copy(n.shot.eye),l.up.applyAxisAngle(o,0),l.lookAt(n.shot.target),n.shot.roll&&l.rotateZ(n.shot.roll),l.fov=n.shot.fov*(l.aspect<1&&!n.shot.exact?Math.min(1.7,1/l.aspect**.75):1),l.view?.enabled&&l.clearViewOffset(),l.updateProjectionMatrix(),l.updateMatrixWorld();return}!e||!this.seen?(this.sway=t.offset,this.swayYaw=0,this.look=n.look,this.seen=!0):(this.sway=wr(this.sway,t.offset,6.5,e),this.swayYaw=wr(this.swayYaw,t.yaw,4.5,e),this.look=wr(this.look,n.look,12,e));const f=Ht.uTime.value,d=Math.min(1,h*1.1)**2*(n.mode==="hood"?.0022:.0011);if(n.mode==="hood"){l.position.copy(i).addScaledVector(o,.62),l.position.y+=c.hood+.03;const v=ke(t.distance+16+Math.abs(t.speed)*.75),p=v.position.addScaledVector(v.right,t.offset);p.y+=.55,p.lerp(l.position.clone().addScaledVector(o,24).setY(p.y),.55),l.lookAt(p),l.rotateX(-t.pitch*.6),l.rotateZ(t.roll*.9),l.fov=62+h*9+u*18}else{const v=n.mode==="high"?1:0,p=(1-wu(n.intro,0,1))*(1-u*.8),m=Ln(6.7,13.5,v)+h*.9-t.push*.045+Math.max(0,1.22-l.aspect)*2,g=r.clone().applyAxisAngle(ca,-p*.78-this.swayYaw*.6),y=Qt.at(t.distance);l.position.copy(i).addScaledVector(g,-m).addScaledVector(a,this.sway-t.offset);const _=l.position.clone().sub(i).dot(a)+t.offset,x=y.tunnel>0||y.style==="arterial"?y.median+.36:-(y.half-.52);l.position.addScaledVector(a,Fv(_,x,y.half-.52)-_);const w=ke(t.distance-m).position.y,S=y.tunnel>0?4.6:1e3;l.position.y=Ln(i.y,Math.max(i.y,w),.6)+c.lift+Math.min(S,Ln(Ln(2.25+u*.74,6.4,v),1.35,p));const A=Ln(13,22,v)+Math.abs(t.speed)*.35,T=ke(t.distance+A),b=T.position.addScaledVector(T.right,Ln(t.offset,this.sway,.5)),R=i.clone().addScaledVector(r,6).lerp(b,.42*(1-p));R.y=Ln(R.y,i.y,.35)+c.lift*.6+Ln(Ln(.95-u*.5,1.2,v),.86,p),l.lookAt(R),l.rotateZ(-this.swayYaw*.05+t.lean*.0016),l.fov=Ln(Ln(50,47,v)+h*11,40,p)+u*16,n.aside&&p>.01&&l.aspect>=1.2?l.setViewOffset(l.aspect,1,-.2*l.aspect*p,-.07*p,l.aspect,1):l.view?.enabled&&l.clearViewOffset()}n.mode==="hood"&&l.view?.enabled&&l.clearViewOffset(),l.rotateX((gn(f*11,1.5)-.5)*d),l.rotateZ((gn(f*9,7.5)-.5)*d*.7),l.rotateOnWorldAxis(ca,this.look),l.updateProjectionMatrix(),l.updateMatrixWorld()}sparkle(t){const e=this.world.highway.lamps.map(i=>({l:i,d:Math.hypot(i.x-t.x,i.z-t.z)})).filter(i=>i.d<160).sort((i,r)=>i.d-r.d).slice(0,5),n=this.fleet.beams.filter(i=>i.front).sort((i,r)=>Math.abs(i.gap)-Math.abs(r.gap)).slice(0,3);Ht.uSparks.value.forEach((i,r)=>{if(r<5)e[r]?i.set(e[r].l.x,e[r].l.y,e[r].l.z,2.6):i.set(0,0,0,0);else{const a=n[r-5];a?i.set(a.position.x,a.position.y,a.position.z,4):i.set(0,0,0,0)}})}capture(t,e,n,i){const{renderer:r,post:a,camera:o,size:l}=this,c=document.createElement("canvas"),{w:h,h:u}=l,f=o.aspect;if(c.width=n,c.height=i,!a)return c;r.setSize(n,i,!1),a.resize(n,i),this.world?.water.resize(n,i),o.aspect=n/i;for(let d=0;d<3;d++)this.cascades?.refresh(),this.draw(t,0,e);return c.getContext("2d").drawImage(r.domElement,0,0),r.setSize(h,u,!1),a.resize(h,u),this.world?.water.resize(h,u),o.aspect=f,c}restore(){this.stale&&!this.busy&&this.world&&this.trip&&this.sky.set(this.trip,g1[this.trip.season]).then(()=>this.relight())}get struggling(){return this.size.scale<=.56}clear(){this.local?.dispose(),this.fleet?.dispose(),this.world?.dispose(),this.cascades?.dispose(),this.post?.dispose(),this.local=this.fleet=this.world=this.cascades=this.post=void 0}dispose(){this.alive=!1,this.clear(),this.falling.dispose(),this.sky.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),this.renderer.domElement.remove()}}const un=Y("panel"),Da=Y("start"),mi=Y("volume"),zs=Y("traffic"),Vr=Y("quality"),tl=Y("music"),pl=Y("voice"),Yf=document.querySelectorAll("[data-density]"),jf=matchMedia("(prefers-reduced-motion: reduce)").matches,o0=matchMedia("(pointer: coarse)").matches,Fi=new t6,ks=new S6;function Ov(){const s=new URLSearchParams(location.search),t=ul("chungju.trip")??{},e=Pf(s.get("place")??""),n={};for(const i of["course","season","time","weather","model"])s.has(i)&&(n[i]=s.get(i));return s.has("stop")&&(n.departure=Number(s.get("stop"))),s.has("paint")&&(n.paint=Number(s.get("paint"))),e&&(n.course=e.course),Object.keys(n).length&&(n.classic=!1),{trip:b6({...t,...n}),place:e}}let{trip:Tt,place:rs}=Ov(),xe="menu",Rr="chase",Yt,Vt,zn,Sc,Le=!1,as=!1,kn=0,ii=0,Lr=0,Dr=1,jn=!1,Ze,Su,ya=0,Ia=new Set,el=0,ko=ul("chungju.tier")??kv();const ml=()=>Vr.value==="auto"?ko:Vr.value,Zf=s=>s.classic?za[s.course]:Xr(s.course),Hr=()=>rs&&rs.course===Tt.course&&!Tt.classic?Bv(rs.from-120):Zf(Tt)[Tt.departure].start,Bv=s=>{const{length:t}=xi[Tt.course];return(s%t+t)%t},Zn=s=>s instanceof $f,si=L6(Y("touch"),Y("scene"),()=>xe==="driving"&&!Ze),Vv=V6((s,t,e)=>{rs=void 0,_l({...Tt,course:s,departure:t,classic:e||void 0},!0)}),nl=I6(s=>_l(s,!1)),Hv=E6(ks,s=>{rs=s;const[t,e]=s.best.split(" · "),n=(i,r)=>Object.keys(i).find(a=>i[a]===r);_l({...Tt,course:s.course,classic:void 0,weather:"clear",season:n(ds,t)??Tt.season,time:n(ps,e)??Tt.time},!0)}),l0=R6(Y("scene"),d0,()=>Fi.shutter());function Ua(){const[s,t]=xi[Tt.course].locations[Tt.departure],e=i=>Math.floor(i)+"°"+String(Math.floor(i*60)%60).padStart(2,"0")+"′";Y("coordinates").textContent=Tt.classic?"6 KM   ·   THEME LOOP":`${e(t)} N   ${e(s)} E`,Y("identity").textContent=fn[Tt.course][2].toUpperCase();const n=Tt.classic?"":ds[Tt.season]+" ";Y("trip-title").textContent=`${fn[Tt.course][0]} ${n}${{morning:"아침",day:"한낮",sunset:"노을",night:"밤"}[Tt.time]} 드라이브`,Y("departure").textContent=rs&&!Tt.classic?rs.name:Zf(Tt)[Tt.departure].name,Y("vehicle-name").textContent=Ys[Tt.model].name,Y("climate-name").textContent=`${n}${ps[Tt.time]} · ${Zo[Tt.weather]}`,Y("stamp-count").textContent=`${ks.count} / ${vi.length}`}function Yr(){Vt?.traffic.setDensity(ll(zs.value));for(const t of Yf)t.setAttribute("aria-pressed",String(t.dataset.density===zs.value));const s=as||mi.valueAsNumber===0;Fi.volume(s?0:mi.valueAsNumber/100),Fi.music(tl.checked),Y("level").textContent=mi.value+"%",Jf("sound",s?"quiet":"speaker",s?"소리 켜기":"음소거"),hl("chungju.settings",{v:2,muted:as,volume:mi.valueAsNumber,quality:Vr.value,traffic:zs.value,music:tl.checked,voice:pl.checked})}function Jf(s,t,e){const n=Y(s);n.querySelector("use").setAttribute("href","#"+t),n.setAttribute("aria-label",e),n.title=e}{const s=ul("chungju.settings")??{};mi.value="55",Number.isFinite(s.volume)&&(mi.valueAsNumber=s.volume),s.v===2&&["auto","ultra","high","medium","low"].includes(s.quality)&&(Vr.value=s.quality),zs.value=ll(s.traffic),tl.checked=s.music!==!1,pl.checked=s.voice===!0,as=s.muted===!0}mi.oninput=()=>{as=!1,Yr()};for(const s of Yf)s.onclick=()=>{zs.value=ll(s.dataset.density),Yr()};zs.onchange=tl.onchange=pl.onchange=Yr;Vr.onchange=Yr;Y("sound").onclick=()=>{as=!as,mi.valueAsNumber===0&&(mi.value="55",as=!1),Yr()};const Ec=Y("fullscreen");Ec.hidden=!document.fullscreenEnabled;Ec.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Ec.hidden=!0}};document.addEventListener("fullscreenchange",()=>{const s=!!document.fullscreenElement;Jf("fullscreen",s?"small":"full",s?"전체 화면 종료":"전체 화면")});let Eu=Promise.resolve(),Tc=s=>{};function gl(s,t){const e=Eu.then(async()=>{if(s.classic){if(!Yt||Zn(Yt)){const{ClassicStage:n}=await Rc(async()=>{const{ClassicStage:i}=await import("./classic-D_h1heyK.js");return{ClassicStage:i}},[],import.meta.url);Yt?.dispose(),Yt=new n(Y("scene"))}}else Zn(Yt)||(Yt?.dispose(),Yt=new $f(Y("scene"),Wv));Zn(Yt)&&Yt.struggling&&Vr.value==="auto"&&(ko={ultra:"high",high:"medium",medium:"low",low:"low"}[ko],hl("chungju.tier",ko)),await Yt.configure(s,ml(),t,n=>Tc(n)),Zn(Yt)?(!zn||zn.ground!==Yt.world.ground)&&(zn=new M6(Yt.world.ground),Sc=new O6(Yt.world.ground)):zn=Sc=void 0});return Eu=e.catch(()=>{}),e}const Gv=[[.45,"실측 지형과 건물을 내려받는 중"],[.6,"하늘과 햇빛을 계산하는 중"],[.8,"숲과 거리를 심는 중"],[1,"도로를 까는 중"]];async function vl(s,t){const e=Y("loading"),n=vi.filter(a=>a.course===s.course),i=n[Math.floor(Math.random()*n.length)],r=a=>{Y("loading-bar").style.width=Math.round(a*100)+"%",Y("loading-step").textContent=Gv.find(([o])=>a<=o)?.[1]??""};Y("loading-title").textContent=fn[s.course][0]+(s.classic?" 테마 순환":` ${ds[s.season]} ${ps[s.time]}`),Y("loading-tip").textContent=s.classic?fn[s.course][1]:`${i.name} — ${i.lead}`,r(.02),e.hidden=!1,await Jo(),await Jo(),Tc=r;try{await gl(s,t)}finally{Tc=()=>{},e.hidden=!0}}function xl(s){console.error(s);const t=navigator.onLine?"3D 화면을 열 수 없습니다. 브라우저의 WebGL 2 및 그래픽 가속 설정을 확인하거나, 환경 설정에서 그래픽 품질을 낮춰 주세요.":"인터넷 연결이 끊어져 코스를 불러오지 못했습니다. 연결한 뒤 다시 시도해 주세요.";Y("error").textContent=Y("picker-error").textContent=t,Y("error").hidden=Y("picker-error").hidden=!1}function yl(){const s=Vt?.odometer??0;return Vt=new pf(Tt.model,ll(zs.value)),Vt.odometer=s,Vt.moveTo(Hr()),Vt}async function Wv(){if(Le)return;const s=xe,t=Vt?.distance??Hr();if(cancelAnimationFrame(kn),s==="photo"&&d0(),xe==="driving"&&Zr(),Yt?.dispose(),Yt=void 0,s!=="menu"){Le=!0,un.close();try{await vl(Tt,t),Yt.settle(ke(t).position),wl("그래픽 장치가 초기화되어 풍경을 다시 불러왔습니다.")}catch(e){xl(e)}finally{Le=!1,Mi("paused")}}}async function _l(s,t){if(Le)return;!t&&s.course!==Tt.course&&(t=!0);const e=Tt,n=xe==="menu"||t||!Vt?void 0:Vt.distance,i=Vt?.speed??0;if(Tt={...s},nl.close(),un.close(),hl("chungju.trip",Tt),Ua(),xe==="menu"){Da.focus({preventScroll:!0}),Kf=0,Yt&&Ml();return}Le=!0,Oa();try{const r=n??Hr();if(Yt.needsBuild(Tt,ml())?await vl(Tt,r):await gl(Tt,r),n===void 0||!Vt||!!e.classic!=!!Tt.classic)yl();else{const a=Vt;Vt=new pf(Tt.model,a.traffic.density),Object.assign(Vt,{distance:n,odometer:a.odometer,offset:a.offset,speed:Math.min(i,Ys[Tt.model].top/3.6)})}Yt.settle(ke(Vt.distance).position),Le=!1,jr()}catch(r){xl(r),Tt=e,Ua(),Mi("paused")}finally{Le=!1}}const qv=!o0&&!jf&&!navigator.connection?.saveData&&!Xf(),Ac=()=>qv&&!Tt.classic;let Kf=9e3;async function Ml(){if(cancelAnimationFrame(kn),Y("cover").classList.toggle("live",Ac()&&Y("cover").classList.contains("live")),xe!=="menu"||Le||!Ac())return;const s=Tt;try{await gl(s,Hr())}catch(t){console.warn(t);return}xe!=="menu"||Le||s!==Tt||(yl(),Vt.odometer=0,Vt.auto=!0,Vt.speed=12,zn?.reset(),ii=0,cancelAnimationFrame(kn),kn=requestAnimationFrame(Qf))}function Qf(s){if(xe!=="menu"||Le||!Yt||!Vt)return;if(kn=requestAnimationFrame(Qf),un.open||document.hidden){ii=0;return}const t=ii?Math.min((s-ii)/1e3,.08):0;ii=s;for(let n=t;n>0;n-=1/60)Vt.step(si.input,Math.min(n,1/60));const e=zn?.next(Vt,t);zn?.fresh&&js(),Yt.draw(Vt,t,{mode:"chase",look:0,intro:e?1:.2,shot:e,aside:!0}),s>Kf&&Y("cover").classList.add("live")}function js(){const s=Y("blink");s.classList.remove("go"),s.offsetWidth,s.classList.add("go")}async function c0(){if(!(xe!=="menu"||un.open||Le)){Le=!0,Fi.prepare(),Da.disabled=!0,Y("error").hidden=!0,cancelAnimationFrame(kn);try{!Yt||Yt.busy||Yt.needsBuild(Tt,ml())?await vl(Tt,Hr()):await gl(Tt,Hr()),yl(),Vt.odometer=0,Yt.settle(ke(Vt.distance).position),Dr=jf?1:0,Y("cover").classList.add("leaving"),Y("cover").inert=!0,Le=!1,jr(),document.hidden&&Zr()}catch(s){xl(s)}finally{Le=!1,Da.disabled=!1}}}function Xv(){xe="menu",document.body.classList.remove("driving"),Oa(),un.close();for(const s of["hud","view","pause-game","tour-toggle","photo-open"])Y(s).hidden=!0;Y("cover").inert=!1,Y("cover").classList.remove("leaving"),Ua(),Ml(),Da.focus({preventScroll:!0})}function jr(){!Yt||!Vt||(un.close(),xe="driving",document.body.classList.add("driving"),Y("hud").hidden=Y("view").hidden=Y("pause-game").hidden=!1,Y("tour-toggle").hidden=Y("photo-open").hidden=!!Tt.classic,ii=Lr=0,Fi.start(),cancelAnimationFrame(kn),kn=requestAnimationFrame(h0))}function Zr(){xe==="driving"&&(xe="paused",Ze=void 0,Y("peaks").hidden=!0,cancelAnimationFrame(kn),Fi.pause(),window.speechSynthesis?.cancel(),si.release(),Mi("paused"))}function $v(s){if(!pl.checked||as||typeof speechSynthesis>"u")return;const t=new SpeechSynthesisUtterance(`${s.name}. ${s.story}`);t.lang="ko-KR",t.rate=.98,t.voice=speechSynthesis.getVoices().find(e=>e.lang.startsWith("ko"))??null,speechSynthesis.cancel(),speechSynthesis.speak(t)}function Yv(s,t){const e=Y("place-card");if(s===Su){ya+=t,ya>(jn?30:13)&&e.classList.add("small");return}if(Su=s,ya=0,e.hidden=!s,!s)return;const n=ks.add(s.id);e.classList.remove("small"),e.classList.toggle("new",n),Y("place-kind").textContent=n?`새 명소 · ${s.kind}`:`${s.kind} · ${ks.day(s.id)} 방문`,Y("place-name").textContent=s.name,Y("place-english").textContent=s.english,Y("place-lead").textContent=s.lead,Y("place-story").textContent=s.story,Y("place-seal").textContent=s.name.slice(0,2),n&&(Fi.chime(),Ua(),ks.complete&&wl("명소 16곳을 모두 만났습니다! 명소 도감에서 완주 인증서를 받으세요.")),$v(s)}function h0(s){if(xe!=="driving"||!Yt||!Vt)return;kn=requestAnimationFrame(h0);const t=ii?Math.min(Math.max((s-ii)/1e3,0),.15):0;if(ii=s,Dr=Math.min(1,Dr+t/1.9),si.poll(),jn&&si.touched()&&Oa(),Ze)Ze.t+=t/13,Ze.t>=1&&f0();else for(Lr+=t;Lr>=1/120;Lr-=1/120)Vt.step(si.input,1/120);const e=Tt.classic?void 0:cl(Tt.course,yi(Vt.distance));Yv(e,t);const n={mode:Rr,look:si.lookAngle(),intro:Dr};if(Zn(Yt)){const{ground:i}=Yt.world;if(Ze)n.shot=Vh(i,Ze.place,Ze.place.orbit,Ze.t);else if(jn&&zn){if(e&&!Ia.has(e.id)&&ya>1.2){const r=(ya-1.2)/10;r<1?n.shot=Vh(i,e,e.orbit,r):(Ia.add(e.id),zn.reset(),el=0)}else(el+=t)>17&&!Le&&jv();n.shot??=zn.next(Vt,t),zn.fresh&&js()}}Yt.draw(Vt,t,n),Zn(Yt)&&Sc?.update(Yt.camera,!!Ze||jn&&!!n.shot&&n.shot.fov<47&&n.shot.eye.y>ke(Vt.distance).position.y+20),Fi.update(Vt,Tt),k6(Vt,Ze||jn?void 0:e,ks.found)}function t2(){Vt?.reset(),si.release(),ii=Lr=0,Dr=1,Yt?.cut()}function e2(){Oa(),Rr=Tt.classic?Rr==="hood"?"chase":"hood":{chase:"high",high:"hood",hood:"chase"}[Rr],Y("view").title=`시점 전환 (C) — ${{chase:"따라가기",high:"높은 곳에서",hood:"보닛"}[Rr]}`,Dr=1,Yt?.cut()}function u0(){if(!(xe!=="driving"||Tt.classic||!Vt)){if(jn)return Oa();jn=!0,el=0,Ia=new Set,Vt.auto=!0,zn?.reset(),Y("tour-toggle").setAttribute("aria-pressed","true"),Y("tour-note").hidden=!1,Y("hud").classList.add("touring"),js()}}async function jv(){if(!Vt||!Yt)return;const s=yi(Vt.distance),{length:t}=xi[Tt.course],e=r=>(r.from-s+t)%t,n=Yo(Tt.course).filter(r=>!Ia.has(r.id)).sort((r,a)=>e(r)-e(a))[0];if(el=0,n&&e(n)<420)return;Le=!0;const i=Y("blink");i.classList.remove("go"),i.style.opacity="1",await Jo(),await Jo();try{if(n)Vt.moveTo((n.from-130+t)%t);else{const r=Object.keys(xi),a=r[(r.indexOf(Tt.course)+1)%r.length],[o,l]=Yo(a)[0].best.split(" · "),c=(h,u)=>Object.keys(h).find(f=>h[f]===u);Tt={...Tt,course:a,departure:0,season:c(ds,o)??Tt.season,time:c(ps,l)??Tt.time},rs=void 0,cancelAnimationFrame(kn),await vl(Tt,0),yl(),Ia.clear()}Vt.auto=!0,Vt.speed=11,Yt.settle(ke(Vt.distance).position),zn?.reset(),ii=0,!n&&xe==="driving"&&(kn=requestAnimationFrame(h0))}catch(r){xl(r),Mi("paused")}finally{Le=!1,i.style.opacity="",js()}}function Oa(){jn&&(jn=!1,Vt&&(Vt.auto=!1),Y("tour-toggle").setAttribute("aria-pressed","false"),Y("tour-note").hidden=!0,Y("hud").classList.remove("touring"),js())}function n2(){if(xe!=="driving"||Ze)return f0();const s=Tt.classic||!Vt?void 0:cl(Tt.course,yi(Vt.distance));!s||!Zn(Yt)||(Ze={place:s,t:0},si.release(),Y("hud").classList.add("touring"),Y("place-card").classList.remove("small"),js())}function f0(){Ze&&(Ze=void 0,Lr=0,jn||Y("hud").classList.remove("touring"),js())}function i2(){if(xe!=="driving"||!Zn(Yt)||!Vt||Le)return;cancelAnimationFrame(kn),xe="photo",Y("peaks").hidden=!0,Fi.pause(),si.release(),Y("hud").hidden=!0,document.querySelector("nav").hidden=!0;const s=Ze?.place??cl(Tt.course,yi(Vt.distance));l0.open({stage:Yt,drive:Vt,trip:Tt,place:s?.name??`${fn[Tt.course][0]} ${fs[Hs(Vt.distance)].name}`})}function d0(){xe==="photo"&&(l0.close(),document.querySelector("nav").hidden=!1,Ze=void 0,jn||Y("hud").classList.remove("touring"),jr(),Yt?.cut())}let Tu=0;function wl(s){Y("toast").textContent=s,Y("toast").hidden=!1,clearTimeout(Tu),Tu=window.setTimeout(()=>Y("toast").hidden=!0,4200)}async function Zv(){const s=new URLSearchParams({course:Tt.course,season:Tt.season,time:Tt.time,weather:Tt.weather,model:Tt.model,paint:String(Tt.paint)}),t=Vt&&!Tt.classic?cl(Tt.course,yi(Vt.distance)):void 0;t?s.set("place",t.id):s.set("stop",String(Vt?Hs(Vt.distance):Tt.departure));const e=`${location.origin}${location.pathname}?${s}`;try{o0&&navigator.share?await navigator.share({title:"CHUNGJU DRIVE",url:e}):(await navigator.clipboard.writeText(e),wl("링크를 복사했습니다. 받은 사람도 같은 풍경에서 출발합니다."))}catch{prompt("이 주소를 복사하세요",e)}}const Jv={garage:"드라이브 맞춤",options:"환경 설정",paused:"일시정지",guide:"충주 명소 도감","departure-options":""};function Mi(s,t=!0){Y("picker-error").hidden=!0,nl.close()&&Zn(Yt)&&Yt.restore();for(const e of["options","paused","departure-options","garage","guide"])Y(e).hidden=e!==s;if(un.classList.toggle("showroom",s==="garage"),un.classList.toggle("select-stop",s==="departure-options"),un.classList.toggle("book",s==="guide"),Y("panel-title").textContent=Jv[s]||(xe==="menu"?"출발지 선택":"구간 이동"),un.open||un.showModal(),s==="options"){if(Y("reference-maps").hidden=!!Tt.classic,!Tt.classic){const e=xe==="menu"||!Vt?Tt.departure:Hs(Vt.distance),{lat:n,lon:i,naver:r,google:a}=Bg(Tt.course,e);Y("reference-name").textContent=Xr(Tt.course)[e].name,Y("reference-coordinates").textContent=`${n.toFixed(5)}° N  ·  ${i.toFixed(5)}° E`,Y("naver-map").setAttribute("href",r),Y("google-map").setAttribute("href",a)}mi.focus()}else s==="paused"?(Y("share-link").hidden=!!Tt.classic,Y("resume").focus()):s==="garage"?(Zn(Yt)&&(Yt.stale=!0),nl.open(Tt,t,xe==="paused")):s==="guide"?Hv.open():Vv(Tt.course,xe==="menu"||!Vt?Tt.departure:Hs(Vt.distance),!!Tt.classic);un.scrollTop=0}async function s2(){const s=nl.close(),t=!Y("options").hidden&&xe!=="menu"&&Zn(Yt)&&Yt.needsBuild(Tt,ml());s&&Zn(Yt)&&Yt.restore(),xe==="menu"?(un.close(),!Y("options").hidden&&Yt&&Ml()):Y("paused").hidden?t?await _l(Tt,!1):Mi("paused"):jr()}un.oncancel=s=>{s.preventDefault(),s2()};Y("vehicles").onclick=Y("edit-trip").onclick=()=>Le||Mi("garage");Y("climate").onclick=()=>Le||Mi("garage",!1);Y("choose").onclick=Y("jump").onclick=()=>Le||Mi("departure-options");Y("open-guide").onclick=Y("paused-guide").onclick=()=>Le||Mi("guide");Y("settings").onclick=Y("pause-options").onclick=()=>Le||Mi("options");Y("certificate").onclick=()=>P6(ks);Y("share-link").onclick=Zv;Y("map-data").onclick=async()=>(await Rc(async()=>{const{downloadMapData:s}=await import("./map-data-D_Bp3OiQ.js");return{downloadMapData:s}},[],import.meta.url)).downloadMapData(Tt.course).catch(()=>wl("지도 데이터를 받지 못했습니다. 잠시 뒤 다시 시도해 주세요."));Y("apply").onclick=Y("exit").onclick=s2;Y("resume").onclick=jr;Y("pause-game").onclick=Zr;Y("home").onclick=Xv;Y("reset").onclick=()=>{t2(),jr()};Y("view").onclick=e2;Y("sight").onclick=n2;Y("tour-toggle").onclick=u0;Y("photo-open").onclick=i2;Da.onclick=c0;window.addEventListener("resize",()=>{Yt?.resize(),l0.resize(),xe==="paused"&&Yt&&Vt&&!Le&&Yt.draw(Vt,0,{mode:Rr,look:0,intro:1})});window.addEventListener("orientationchange",si.release);window.addEventListener("keydown",s=>{if(!(un.open||Y("keepsake").open||s.ctrlKey||s.metaKey||s.altKey)){if(xe==="photo"&&s.key==="Escape"){s.preventDefault(),d0();return}xe==="menu"&&s.key==="Enter"&&!(s.target instanceof HTMLButtonElement)&&(s.preventDefault(),s.repeat||c0()),!(xe!=="driving"||s.repeat)&&(s.key==="Escape"?(s.preventDefault(),Ze?f0():Zr()):s.code==="KeyF"?n2():s.code==="KeyR"?t2():s.code==="KeyC"?e2():s.code==="KeyT"?u0():s.code==="KeyP"&&i2())}});window.addEventListener("blur",()=>{si.release(),jn||Zr()});document.addEventListener("visibilitychange",()=>{document.hidden&&Zr()});Yr();Ua();o0&&(Y("tour-note").innerHTML="<b>자동 투어</b> 핸들 버튼을 다시 누르면 직접 운전합니다");new URLSearchParams(location.search).get("tour")==="1"?Gh(300).then(c0).then(u0):Ac()&&Gh(500).then(()=>(window.requestIdleCallback??setTimeout)(()=>Ml()));export{T1 as $,Oo as A,ye as B,Wt as C,Ge as D,Qd as E,re as F,pn as G,Kd as H,sf as I,hs as J,Ku as K,Ki as L,Vc as M,jc as N,Ne as O,Ni as P,qc as Q,ls as R,$e as S,Eo as T,s7 as U,U as V,i7 as W,Xu as X,Fs as Y,mn as Z,Gs as _,Vs as a,al as a0,He as a1,Wu as a2,Zc as a3,Os as a4,Nn as a5,Jc as a6,Aa as a7,df as a8,Lf as a9,Mg as aa,Pc as ab,Go as ac,Mn as ad,t7 as ae,af,e7 as ag,Ph as ah,r7 as ai,jo as aj,Ys as ak,is as al,_6 as am,xi as an,n7 as ao,m8 as ap,n8 as aq,Z6 as ar,J6 as as,R8 as at,N8 as au,Ke as av,pf as aw,Ht as ax,be as b,o7 as c,lc as d,Qv as e,a7 as f,Kv as g,fn as h,Hg as i,Xn as j,Na as k,Qe as l,$s as m,ge as n,on as o,c7 as p,tn as q,ke as r,l7 as s,Bd as t,Pt as u,y8 as v,ie as w,Xs as x,Kt as y,Vo as z};
