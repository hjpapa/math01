(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Rc="180",of=0,_l=1,af=2,Cc=1,cf=2,Zn=3,ui=0,Ze=1,De=2,li=0,hs=1,Pa=2,vl=3,xl=4,lf=5,wi=100,hf=101,uf=102,ff=103,df=104,pf=200,mf=201,gf=202,_f=203,La=204,Da=205,vf=206,xf=207,Mf=208,yf=209,Sf=210,Ef=211,bf=212,wf=213,Tf=214,Ia=0,Ua=1,Na=2,ps=3,Fa=4,Oa=5,Ba=6,za=7,Ro=0,Af=1,Rf=2,hi=0,Cf=1,Pf=2,Lf=3,Df=4,If=5,Uf=6,Nf=7,kh=300,ms=301,gs=302,uo=303,ka=304,Co=306,Zs=1e3,Ri=1001,Ha=1002,an=1003,Ff=1004,vr=1005,An=1006,Go=1007,Ci=1008,kn=1009,Hh=1010,Vh=1011,$s=1012,Pc=1013,Ui=1014,Un=1015,lr=1016,Lc=1017,Dc=1018,Ks=1020,Gh=35902,Wh=35899,Xh=1021,qh=1022,Rn=1023,js=1026,Qs=1027,Po=1028,Ic=1029,Yh=1030,Uc=1031,Nc=1033,eo=33776,no=33777,io=33778,so=33779,Va=35840,Ga=35841,Wa=35842,Xa=35843,qa=36196,Ya=37492,Ja=37496,Za=37808,$a=37809,Ka=37810,ja=37811,Qa=37812,tc=37813,ec=37814,nc=37815,ic=37816,sc=37817,rc=37818,oc=37819,ac=37820,cc=37821,lc=36492,hc=36494,uc=36495,fc=36283,dc=36284,pc=36285,mc=36286,Of=3200,Bf=3201,Lo=0,zf=1,ai="",Pe="srgb",_s="srgb-linear",fo="linear",le="srgb",Wi=7680,Ml=519,kf=512,Hf=513,Vf=514,Jh=515,Gf=516,Wf=517,Xf=518,qf=519,yl=35044,Yf=35048,Sl="300 es",Nn=2e3,po=2001;class bs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let El=1234567;const Gs=Math.PI/180,vs=180/Math.PI;function Oi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function Fc(i,t){return(i%t+t)%t}function Jf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Zf(i,t,e){return i!==t?(e-i)/(t-i):0}function Ws(i,t,e){return(1-e)*i+e*t}function $f(i,t,e,n){return Ws(i,t,1-Math.exp(-e*n))}function Kf(i,t=1){return t-Math.abs(Fc(i,t*2)-t)}function jf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Qf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function td(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ed(i,t){return i+Math.random()*(t-i)}function nd(i){return i*(.5-Math.random())}function id(i){i!==void 0&&(El=i);let t=El+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sd(i){return i*Gs}function rd(i){return i*vs}function od(i){return(i&i-1)===0&&i!==0}function ad(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function cd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ld(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function rs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ge={DEG2RAD:Gs,RAD2DEG:vs,generateUUID:Oi,clamp:Zt,euclideanModulo:Fc,mapLinear:Jf,inverseLerp:Zf,lerp:Ws,damp:$f,pingpong:Kf,smoothstep:jf,smootherstep:Qf,randInt:td,randFloat:ed,randFloatSpread:nd,seededRandom:id,degToRad:sd,radToDeg:rd,isPowerOfTwo:od,ceilPowerOfTwo:ad,floorPowerOfTwo:cd,setQuaternionFromProperEuler:ld,normalize:Ye,denormalize:rs};class Mt{constructor(t=0,e=0){Mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class hr{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==d||l!==p||h!==g){let f=1-a;const m=c*d+l*p+h*g+u*_,S=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const w=Math.sqrt(x),A=Math.atan2(w,m*S);f=Math.sin(f*A)/w,a=Math.sin(a*A)/w}const v=a*S;if(c=c*f+d*v,l=l*f+p*v,h=h*f+g*v,u=u*f+_*v,f===1-a){const w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*p-l*d,t[e+1]=c*g+h*d+l*u-a*p,t[e+2]=l*g+h*p+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){const p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){const p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wo.copy(this).projectOnVector(t),this.sub(Wo)}reflect(t){return this.sub(Wo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wo=new N,bl=new hr;class Yt{constructor(t,e,n,s,r,o,a,c,l){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],_=s[0],f=s[3],m=s[6],S=s[1],x=s[4],v=s[7],w=s[2],A=s[5],P=s[8];return r[0]=o*_+a*S+c*w,r[3]=o*f+a*x+c*A,r[6]=o*m+a*v+c*P,r[1]=l*_+h*S+u*w,r[4]=l*f+h*x+u*A,r[7]=l*m+h*v+u*P,r[2]=d*_+p*S+g*w,r[5]=d*f+p*x+g*A,r[8]=d*m+p*v+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Xo.makeScale(t,e)),this}rotate(t){return this.premultiply(Xo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Xo=new Yt;function Zh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function mo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hd(){const i=mo("canvas");return i.style.display="block",i}const wl={};function tr(i){i in wl||(wl[i]=!0,console.warn(i))}function ud(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Tl=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Al=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fd(){const i={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===le&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===le&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return tr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return tr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_s]:{primaries:t,whitePoint:n,transfer:fo,toXYZ:Tl,fromXYZ:Al,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:n,transfer:le,toXYZ:Tl,fromXYZ:Al,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),i}const oe=fd();function Kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Xi;class dd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Xi===void 0&&(Xi=mo("canvas")),Xi.width=t.width,Xi.height=t.height;const s=Xi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Xi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=mo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Kn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Kn(e[n]/255)*255):e[n]=Kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let pd=0;class Oc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qo(s[o].image)):r.push(qo(s[o]))}else r=qo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let md=0;const Yo=new N;class ke extends bs{constructor(t=ke.DEFAULT_IMAGE,e=ke.DEFAULT_MAPPING,n=Ri,s=Ri,r=An,o=Ci,a=Rn,c=kn,l=ke.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Oi(),this.name="",this.source=new Oc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Yo).x}get height(){return this.source.getSize(Yo).y}get depth(){return this.source.getSize(Yo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zs:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case Ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zs:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case Ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=kh;ke.DEFAULT_ANISOTROPY=1;class be{constructor(t=0,e=0,n=0,s=1){be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],_=c[2],f=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+f)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,v=(p+1)/2,w=(m+1)/2,A=(h+d)/4,P=(u+_)/4,T=(g+f)/4;return x>v&&x>w?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=A/n,r=P/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=T/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=P/r,s=T/r),this.set(n,s,r,e),this}let S=Math.sqrt((f-g)*(f-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(f-g)/S,this.y=(u-_)/S,this.z=(d-h)/S,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gd extends bs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new ke(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Oc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ni extends gd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class $h extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class _d extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bi{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xr.copy(n.boundingBox)),xr.applyMatrix4(t.matrixWorld),this.union(xr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cs),Mr.subVectors(this.max,Cs),qi.subVectors(t.a,Cs),Yi.subVectors(t.b,Cs),Ji.subVectors(t.c,Cs),ti.subVectors(Yi,qi),ei.subVectors(Ji,Yi),_i.subVectors(qi,Ji);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-_i.z,_i.y,ti.z,0,-ti.x,ei.z,0,-ei.x,_i.z,0,-_i.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-_i.y,_i.x,0];return!Jo(e,qi,Yi,Ji,Mr)||(e=[1,0,0,0,1,0,0,0,1],!Jo(e,qi,Yi,Ji,Mr))?!1:(yr.crossVectors(ti,ei),e=[yr.x,yr.y,yr.z],Jo(e,qi,Yi,Ji,Mr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Wn=[new N,new N,new N,new N,new N,new N,new N,new N],vn=new N,xr=new Bi,qi=new N,Yi=new N,Ji=new N,ti=new N,ei=new N,_i=new N,Cs=new N,Mr=new N,yr=new N,vi=new N;function Jo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){vi.fromArray(i,r);const a=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),c=t.dot(vi),l=e.dot(vi),h=n.dot(vi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const vd=new Bi,Ps=new N,Zo=new N;class zi{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):vd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ps.subVectors(t,this.center);const e=Ps.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ps,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ps.copy(t.center).add(Zo)),this.expandByPoint(Ps.copy(t.center).sub(Zo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Xn=new N,$o=new N,Sr=new N,ni=new N,Ko=new N,Er=new N,jo=new N;class Bc{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$o.copy(t).add(e).multiplyScalar(.5),Sr.copy(e).sub(t).normalize(),ni.copy(this.origin).sub($o);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Sr),a=ni.dot(this.direction),c=-ni.dot(Sr),l=ni.lengthSq(),h=Math.abs(1-o*o);let u,d,p,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($o).addScaledVector(Sr,d),p}intersectSphere(t,e){Xn.subVectors(t.center,this.origin);const n=Xn.dot(this.direction),s=Xn.dot(Xn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,n,s,r){Ko.subVectors(e,t),Er.subVectors(n,t),jo.crossVectors(Ko,Er);let o=this.direction.dot(jo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ni.subVectors(this.origin,t);const c=a*this.direction.dot(Er.crossVectors(ni,Er));if(c<0)return null;const l=a*this.direction.dot(Ko.cross(ni));if(l<0||c+l>o)return null;const h=-a*ni.dot(jo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ie{constructor(t,e,n,s,r,o,a,c,l,h,u,d,p,g,_,f){ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,p,g,_,f)}set(t,e,n,s,r,o,a,c,l,h,u,d,p,g,_,f){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=g,m[11]=_,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ie().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Zi.setFromMatrixColumn(t,0).length(),r=1/Zi.setFromMatrixColumn(t,1).length(),o=1/Zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,p=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,p=c*u,g=l*h,_=l*u;e[0]=d+_*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,p=c*u,g=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,p=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-p,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,p=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*c,p=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xd,t,Md)}lookAt(t,e,n){const s=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ii.crossVectors(n,nn),ii.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ii.crossVectors(n,nn)),ii.normalize(),br.crossVectors(nn,ii),s[0]=ii.x,s[4]=br.x,s[8]=nn.x,s[1]=ii.y,s[5]=br.y,s[9]=nn.y,s[2]=ii.z,s[6]=br.z,s[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],_=n[6],f=n[10],m=n[14],S=n[3],x=n[7],v=n[11],w=n[15],A=s[0],P=s[4],T=s[8],E=s[12],y=s[1],C=s[5],B=s[9],H=s[13],J=s[2],q=s[6],Y=s[10],it=s[14],j=s[3],ut=s[7],vt=s[11],_t=s[15];return r[0]=o*A+a*y+c*J+l*j,r[4]=o*P+a*C+c*q+l*ut,r[8]=o*T+a*B+c*Y+l*vt,r[12]=o*E+a*H+c*it+l*_t,r[1]=h*A+u*y+d*J+p*j,r[5]=h*P+u*C+d*q+p*ut,r[9]=h*T+u*B+d*Y+p*vt,r[13]=h*E+u*H+d*it+p*_t,r[2]=g*A+_*y+f*J+m*j,r[6]=g*P+_*C+f*q+m*ut,r[10]=g*T+_*B+f*Y+m*vt,r[14]=g*E+_*H+f*it+m*_t,r[3]=S*A+x*y+v*J+w*j,r[7]=S*P+x*C+v*q+w*ut,r[11]=S*T+x*B+v*Y+w*vt,r[15]=S*E+x*H+v*it+w*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],_=t[7],f=t[11],m=t[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*p-n*c*p)+_*(+e*c*p-e*l*d+r*o*d-s*o*p+s*l*h-r*c*h)+f*(+e*l*u-e*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+m*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],_=t[13],f=t[14],m=t[15],S=u*f*l-_*d*l+_*c*p-a*f*p-u*c*m+a*d*m,x=g*d*l-h*f*l-g*c*p+o*f*p+h*c*m-o*d*m,v=h*_*l-g*u*l+g*a*p-o*_*p-h*a*m+o*u*m,w=g*u*c-h*_*c-g*a*d+o*_*d+h*a*f-o*u*f,A=e*S+n*x+s*v+r*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/A;return t[0]=S*P,t[1]=(_*d*r-u*f*r-_*s*p+n*f*p+u*s*m-n*d*m)*P,t[2]=(a*f*r-_*c*r+_*s*l-n*f*l-a*s*m+n*c*m)*P,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*p-n*c*p)*P,t[4]=x*P,t[5]=(h*f*r-g*d*r+g*s*p-e*f*p-h*s*m+e*d*m)*P,t[6]=(g*c*r-o*f*r-g*s*l+e*f*l+o*s*m-e*c*m)*P,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*p+e*c*p)*P,t[8]=v*P,t[9]=(g*u*r-h*_*r-g*n*p+e*_*p+h*n*m-e*u*m)*P,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*m+e*a*m)*P,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*p-e*a*p)*P,t[12]=w*P,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*f+e*u*f)*P,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*f-e*a*f)*P,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,g=r*u,_=o*h,f=o*u,m=a*u,S=c*l,x=c*h,v=c*u,w=n.x,A=n.y,P=n.z;return s[0]=(1-(_+m))*w,s[1]=(p+v)*w,s[2]=(g-x)*w,s[3]=0,s[4]=(p-v)*A,s[5]=(1-(d+m))*A,s[6]=(f+S)*A,s[7]=0,s[8]=(g+x)*P,s[9]=(f-S)*P,s[10]=(1-(d+_))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Zi.set(s[0],s[1],s[2]).length();const o=Zi.set(s[4],s[5],s[6]).length(),a=Zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xn.copy(this);const l=1/r,h=1/o,u=1/a;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,e.setFromRotationMatrix(xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Nn,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Nn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===po)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Nn,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Nn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===po)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Zi=new N,xn=new ie,xd=new N(0,0,0),Md=new N(1,1,1),ii=new N,br=new N,nn=new N,Rl=new ie,Cl=new hr;class mn{constructor(t=0,e=0,n=0,s=mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cl.setFromEuler(this),this.setFromQuaternion(Cl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mn.DEFAULT_ORDER="XYZ";class Kh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let yd=0;const Pl=new N,$i=new hr,qn=new ie,wr=new N,Ls=new N,Sd=new N,Ed=new hr,Ll=new N(1,0,0),Dl=new N(0,1,0),Il=new N(0,0,1),Ul={type:"added"},bd={type:"removed"},Ki={type:"childadded",child:null},Qo={type:"childremoved",child:null};class fe extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fe.DEFAULT_UP.clone();const t=new N,e=new mn,n=new hr,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new Yt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.multiply($i),this}rotateOnWorldAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.premultiply($i),this}rotateX(t){return this.rotateOnAxis(Ll,t)}rotateY(t){return this.rotateOnAxis(Dl,t)}rotateZ(t){return this.rotateOnAxis(Il,t)}translateOnAxis(t,e){return Pl.copy(t).applyQuaternion(this.quaternion),this.position.add(Pl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ll,t)}translateY(t){return this.translateOnAxis(Dl,t)}translateZ(t){return this.translateOnAxis(Il,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wr.copy(t):wr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Ls,wr,this.up):qn.lookAt(wr,Ls,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(qn),this.quaternion.premultiply($i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ul),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bd),Qo.child=t,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ul),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,t,Sd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,Ed,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}fe.DEFAULT_UP=new N(0,1,0);fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mn=new N,Yn=new N,ta=new N,Jn=new N,ji=new N,Qi=new N,Nl=new N,ea=new N,na=new N,ia=new N,sa=new be,ra=new be,oa=new be;class bn{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Mn.subVectors(t,e),s.cross(Mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Mn.subVectors(s,e),Yn.subVectors(n,e),ta.subVectors(t,e);const o=Mn.dot(Mn),a=Mn.dot(Yn),c=Mn.dot(ta),l=Yn.dot(Yn),h=Yn.dot(ta),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Jn.x),c.addScaledVector(o,Jn.y),c.addScaledVector(a,Jn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return sa.setScalar(0),ra.setScalar(0),oa.setScalar(0),sa.fromBufferAttribute(t,e),ra.fromBufferAttribute(t,n),oa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(sa,r.x),o.addScaledVector(ra,r.y),o.addScaledVector(oa,r.z),o}static isFrontFacing(t,e,n,s){return Mn.subVectors(n,e),Yn.subVectors(t,e),Mn.cross(Yn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Mn.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return bn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;ji.subVectors(s,n),Qi.subVectors(r,n),ea.subVectors(t,n);const c=ji.dot(ea),l=Qi.dot(ea);if(c<=0&&l<=0)return e.copy(n);na.subVectors(t,s);const h=ji.dot(na),u=Qi.dot(na);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ji,o);ia.subVectors(t,r);const p=ji.dot(ia),g=Qi.dot(ia);if(g>=0&&p<=g)return e.copy(r);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Qi,a);const f=h*g-p*u;if(f<=0&&u-h>=0&&p-g>=0)return Nl.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Nl,a);const m=1/(f+_+d);return o=_*m,a=d*m,e.copy(n).addScaledVector(ji,o).addScaledVector(Qi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Tr={h:0,s:0,l:0};function aa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Pt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Fc(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=aa(o,r,t+1/3),this.g=aa(o,r,t),this.b=aa(o,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){const n=jh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return oe.workingToColorSpace(Ve.copy(this),t),Math.round(Zt(Ve.r*255,0,255))*65536+Math.round(Zt(Ve.g*255,0,255))*256+Math.round(Zt(Ve.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Ve.copy(this),e);const n=Ve.r,s=Ve.g,r=Ve.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=Pe){oe.workingToColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,s=Ve.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(Tr);const n=Ws(si.h,Tr.h,e),s=Ws(si.s,Tr.s,e),r=Ws(si.l,Tr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new Pt;Pt.NAMES=jh;let wd=0;class Qn extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=hs,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=La,this.blendDst=Da,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ml,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==La&&(n.blendSrc=this.blendSrc),this.blendDst!==Da&&(n.blendDst=this.blendDst),this.blendEquation!==wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ml&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Be extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new N,Ar=new Mt;let Td=0;class cn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Td++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yl,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ar.fromBufferAttribute(this,e),Ar.applyMatrix3(t),this.setXY(e,Ar.x,Ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=rs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=rs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=rs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=rs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=rs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array),r=Ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yl&&(t.usage=this.usage),t}}class Qh extends cn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class tu extends cn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Gt extends cn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ad=0;const un=new ie,ca=new fe,ts=new N,sn=new Bi,Ds=new Bi,Ne=new N;class de extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zh(t)?tu:Qh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return ca.lookAt(t),ca.updateMatrix(),this.applyMatrix4(ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Gt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ds.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(sn.min,Ds.min),sn.expandByPoint(Ne),Ne.addVectors(sn.max,Ds.max),sn.expandByPoint(Ne)):(sn.expandByPoint(Ds.min),sn.expandByPoint(Ds.max))}sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ne.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ne));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ne.fromBufferAttribute(a,l),c&&(ts.fromBufferAttribute(t,l),Ne.add(ts)),s=Math.max(s,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new N,c[T]=new N;const l=new N,h=new N,u=new N,d=new Mt,p=new Mt,g=new Mt,_=new N,f=new N;function m(T,E,y){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),p.sub(d),g.sub(d);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),a[T].add(_),a[E].add(_),a[y].add(_),c[T].add(f),c[E].add(f),c[y].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let T=0,E=S.length;T<E;++T){const y=S[T],C=y.start,B=y.count;for(let H=C,J=C+B;H<J;H+=3)m(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const x=new N,v=new N,w=new N,A=new N;function P(T){w.fromBufferAttribute(s,T),A.copy(w);const E=a[T];x.copy(E),x.sub(w.multiplyScalar(w.dot(E))).normalize(),v.crossVectors(A,E);const C=v.dot(c[T])<0?-1:1;o.setXYZW(T,x.x,x.y,x.z,C)}for(let T=0,E=S.length;T<E;++T){const y=S[T],C=y.start,B=y.count;for(let H=C,J=C+B;H<J;H+=3)P(t.getX(H+0)),P(t.getX(H+1)),P(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new cn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,u=new N;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),_=t.getX(d+1),f=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,f),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,f),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let p=0,g=0;for(let _=0,f=c.length;_<f;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*h;for(let m=0;m<h;m++)d[g++]=l[p++]}return new cn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new de,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fl=new ie,xi=new Bc,Rr=new zi,Ol=new N,Cr=new N,Pr=new N,Lr=new N,la=new N,Dr=new N,Bl=new N,Ir=new N;class Qt extends fe{constructor(t=new de,e=new Be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Dr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(la.fromBufferAttribute(u,t),o?Dr.addScaledVector(la,h):Dr.addScaledVector(la.sub(e),h))}e.add(Dr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(r),xi.copy(t.ray).recast(t.near),!(Rr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(Rr,Ol)===null||xi.origin.distanceToSquared(Ol)>(t.far-t.near)**2))&&(Fl.copy(r).invert(),xi.copy(t.ray).applyMatrix4(Fl),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const f=d[g],m=o[f.materialIndex],S=Math.max(f.start,p.start),x=Math.min(a.count,Math.min(f.start+f.count,p.start+p.count));for(let v=S,w=x;v<w;v+=3){const A=a.getX(v),P=a.getX(v+1),T=a.getX(v+2);s=Ur(this,m,t,n,l,h,u,A,P,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let f=g,m=_;f<m;f+=3){const S=a.getX(f),x=a.getX(f+1),v=a.getX(f+2);s=Ur(this,o,t,n,l,h,u,S,x,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const f=d[g],m=o[f.materialIndex],S=Math.max(f.start,p.start),x=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));for(let v=S,w=x;v<w;v+=3){const A=v,P=v+1,T=v+2;s=Ur(this,m,t,n,l,h,u,A,P,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let f=g,m=_;f<m;f+=3){const S=f,x=f+1,v=f+2;s=Ur(this,o,t,n,l,h,u,S,x,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}}function Rd(i,t,e,n,s,r,o,a){let c;if(t.side===Ze?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ui,a),c===null)return null;Ir.copy(a),Ir.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ir);return l<e.near||l>e.far?null:{distance:l,point:Ir.clone(),object:i}}function Ur(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Cr),i.getVertexPosition(c,Pr),i.getVertexPosition(l,Lr);const h=Rd(i,t,e,n,Cr,Pr,Lr,Bl);if(h){const u=new N;bn.getBarycoord(Bl,Cr,Pr,Lr,u),s&&(h.uv=bn.getInterpolatedAttribute(s,a,c,l,u,new Mt)),r&&(h.uv1=bn.getInterpolatedAttribute(r,a,c,l,u,new Mt)),o&&(h.normal=bn.getInterpolatedAttribute(o,a,c,l,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new N,materialIndex:0};bn.getNormal(Cr,Pr,Lr,d.normal),h.face=d,h.barycoord=u}return h}class gn extends de{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(u,2));function g(_,f,m,S,x,v,w,A,P,T,E){const y=v/P,C=w/T,B=v/2,H=w/2,J=A/2,q=P+1,Y=T+1;let it=0,j=0;const ut=new N;for(let vt=0;vt<Y;vt++){const _t=vt*C-H;for(let zt=0;zt<q;zt++){const Ft=zt*y-B;ut[_]=Ft*S,ut[f]=_t*x,ut[m]=J,l.push(ut.x,ut.y,ut.z),ut[_]=0,ut[f]=0,ut[m]=A>0?1:-1,h.push(ut.x,ut.y,ut.z),u.push(zt/P),u.push(1-vt/T),it+=1}}for(let vt=0;vt<T;vt++)for(let _t=0;_t<P;_t++){const zt=d+_t+q*vt,Ft=d+_t+q*(vt+1),te=d+(_t+1)+q*(vt+1),qt=d+(_t+1)+q*vt;c.push(zt,Ft,qt),c.push(Ft,te,qt),j+=6}a.addGroup(p,j,E),p+=j,d+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function xs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Je(i){const t={};for(let e=0;e<i.length;e++){const n=xs(i[e]);for(const s in n)t[s]=n[s]}return t}function Cd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function eu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const zc={clone:xs,merge:Je};var Pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qe extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pd,this.fragmentShader=Ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=Cd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class nu extends fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ri=new N,zl=new Mt,kl=new Mt;class je extends nu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Gs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(Gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,zl,kl),e.subVectors(kl,zl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Gs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const es=-90,ns=1;class Dd extends fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new je(es,ns,t,e);s.layers=this.layers,this.add(s);const r=new je(es,ns,t,e);r.layers=this.layers,this.add(r);const o=new je(es,ns,t,e);o.layers=this.layers,this.add(o);const a=new je(es,ns,t,e);a.layers=this.layers,this.add(a);const c=new je(es,ns,t,e);c.layers=this.layers,this.add(c);const l=new je(es,ns,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===po)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class iu extends ke{constructor(t=[],e=ms,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Id extends Ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new iu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gn(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:li});r.uniforms.tEquirect.value=e;const o=new Qt(s,r),a=e.minFilter;return e.minFilter===Ci&&(e.minFilter=An),new Dd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class _e extends fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ud={type:"move"};class ha{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const f=e.getJointPose(_,n),m=this._getHandJoint(l,_);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ud)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new _e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class er{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pt(t),this.density=e}clone(){return new er(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class gc extends fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Nr=new N,Hl=new N;class ki extends fe{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let n=0,s=e.length;n<s;n++){const r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);const s=this.levels;let r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){const e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){const s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Nr.setFromMatrixPosition(this.matrixWorld);const s=t.ray.origin.distanceTo(Nr);this.getObjectForDistance(s).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){Nr.setFromMatrixPosition(t.matrixWorld),Hl.setFromMatrixPosition(this.matrixWorld);const n=Nr.distanceTo(Hl)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let o=e[s].distance;if(e[s].object.visible&&(o-=o*e[s].hysteresis),n>=o)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){const e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];const n=this.levels;for(let s=0,r=n.length;s<r;s++){const o=n[s];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}}class su extends ke{constructor(t=null,e=1,n=1,s,r,o,a,c,l=an,h=an,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _c extends cn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const is=new ie,Vl=new ie,Fr=[],Gl=new Bi,Nd=new ie,Is=new Qt,Us=new zi;class di extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _c(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Nd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,is),Gl.copy(t.boundingBox).applyMatrix4(is),this.boundingBox.union(Gl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,is),Us.copy(t.boundingSphere).applyMatrix4(is),this.boundingSphere.union(Us)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Is.geometry=this.geometry,Is.material=this.material,Is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Us.copy(this.boundingSphere),Us.applyMatrix4(n),t.ray.intersectsSphere(Us)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,is),Vl.multiplyMatrices(n,is),Is.matrixWorld=Vl,Is.raycast(t,Fr);for(let o=0,a=Fr.length;o<a;o++){const c=Fr[o];c.instanceId=r,c.object=this,e.push(c)}Fr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new _c(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new su(new Float32Array(s*this.count),s,this.count,Po,Un));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ua=new N,Fd=new N,Od=new Yt;class Ei{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ua.subVectors(n,e).cross(Fd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ua),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Od.getNormalMatrix(t),s=this.coplanarPoint(ua).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mi=new zi,Bd=new Mt(.5,.5),Or=new N;class kc{constructor(t=new Ei,e=new Ei,n=new Ei,s=new Ei,r=new Ei,o=new Ei){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],_=r[9],f=r[10],m=r[11],S=r[12],x=r[13],v=r[14],w=r[15];if(s[0].setComponents(l-o,p-h,m-g,w-S).normalize(),s[1].setComponents(l+o,p+h,m+g,w+S).normalize(),s[2].setComponents(l+a,p+u,m+_,w+x).normalize(),s[3].setComponents(l-a,p-u,m-_,w-x).normalize(),n)s[4].setComponents(c,d,f,v).normalize(),s[5].setComponents(l-c,p-d,m-f,w-v).normalize();else if(s[4].setComponents(l-c,p-d,m-f,w-v).normalize(),e===Nn)s[5].setComponents(l+c,p+d,m+f,w+v).normalize();else if(e===po)s[5].setComponents(c,d,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){Mi.center.set(0,0,0);const e=Bd.distanceTo(t.center);return Mi.radius=.7071067811865476+e,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Or.x=s.normal.x>0?t.max.x:t.min.x,Or.y=s.normal.y>0?t.max.y:t.min.y,Or.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Or)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class zd extends Qn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const go=new N,_o=new N,Wl=new ie,Ns=new Bc,Br=new zi,fa=new N,Xl=new N;class kd extends fe{constructor(t=new de,e=new zd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)go.fromBufferAttribute(e,s-1),_o.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=go.distanceTo(_o);t.setAttribute("lineDistance",new Gt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(s),Br.radius+=r,t.ray.intersectsSphere(Br)===!1)return;Wl.copy(s).invert(),Ns.copy(t.ray).applyMatrix4(Wl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=p,f=g-1;_<f;_+=l){const m=h.getX(_),S=h.getX(_+1),x=zr(this,t,Ns,c,m,S,_);x&&e.push(x)}if(this.isLineLoop){const _=h.getX(g-1),f=h.getX(p),m=zr(this,t,Ns,c,_,f,g-1);m&&e.push(m)}}else{const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=p,f=g-1;_<f;_+=l){const m=zr(this,t,Ns,c,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){const _=zr(this,t,Ns,c,g-1,p,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function zr(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(go.fromBufferAttribute(a,s),_o.fromBufferAttribute(a,r),e.distanceSqToSegment(go,_o,fa,Xl)>n)return;fa.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(fa);if(!(l<t.near||l>t.far))return{distance:l,point:Xl.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}class ru extends Qn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ql=new ie,vc=new Bc,kr=new zi,Hr=new N;class ou extends fe{constructor(t=new de,e=new ru){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(s),kr.radius+=r,t.ray.intersectsSphere(kr)===!1)return;ql.copy(s).invert(),vc.copy(t.ray).applyMatrix4(ql);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=d,_=p;g<_;g++){const f=l.getX(g);Hr.fromBufferAttribute(u,f),Yl(Hr,f,c,s,t,e,this)}}else{const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,_=p;g<_;g++)Hr.fromBufferAttribute(u,g),Yl(Hr,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Yl(i,t,e,n,s,r,o){const a=vc.distanceSqToPoint(i);if(a<e){const c=new N;vc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class _n extends ke{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class au extends ke{constructor(t,e,n=Ui,s,r,o,a=an,c=an,l,h=js,u=1){if(h!==js&&h!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Oc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class cu extends ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Do extends de{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new N,h=new Mt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=n+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Gt(o,3)),this.setAttribute("normal",new Gt(a,3)),this.setAttribute("uv",new Gt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Do(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ms extends de{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],p=[];let g=0;const _=[],f=n/2;let m=0;S(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(d,3)),this.setAttribute("uv",new Gt(p,2));function S(){const v=new N,w=new N;let A=0;const P=(e-t)/n;for(let T=0;T<=r;T++){const E=[],y=T/r,C=y*(e-t)+t;for(let B=0;B<=s;B++){const H=B/s,J=H*c+a,q=Math.sin(J),Y=Math.cos(J);w.x=C*q,w.y=-y*n+f,w.z=C*Y,u.push(w.x,w.y,w.z),v.set(q,P,Y).normalize(),d.push(v.x,v.y,v.z),p.push(H,1-y),E.push(g++)}_.push(E)}for(let T=0;T<s;T++)for(let E=0;E<r;E++){const y=_[E][T],C=_[E+1][T],B=_[E+1][T+1],H=_[E][T+1];(t>0||E!==0)&&(h.push(y,C,H),A+=3),(e>0||E!==r-1)&&(h.push(C,B,H),A+=3)}l.addGroup(m,A,0),m+=A}function x(v){const w=g,A=new Mt,P=new N;let T=0;const E=v===!0?t:e,y=v===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,f*y,0),d.push(0,y,0),p.push(.5,.5),g++;const C=g;for(let B=0;B<=s;B++){const J=B/s*c+a,q=Math.cos(J),Y=Math.sin(J);P.x=E*Y,P.y=f*y,P.z=E*q,u.push(P.x,P.y,P.z),d.push(0,y,0),A.x=q*.5+.5,A.y=Y*.5*y+.5,p.push(A.x,A.y),g++}for(let B=0;B<s;B++){const H=w+B,J=C+B;v===!0?h.push(J,J+1,H):h.push(J+1,J,H),T+=3}l.addGroup(m,T,v===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ms(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Hc extends Ms{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Hc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vc extends de{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(r.slice(),3)),this.setAttribute("uv",new Gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const x=new N,v=new N,w=new N;for(let A=0;A<e.length;A+=3)p(e[A+0],x),p(e[A+1],v),p(e[A+2],w),c(x,v,w,S)}function c(S,x,v,w){const A=w+1,P=[];for(let T=0;T<=A;T++){P[T]=[];const E=S.clone().lerp(v,T/A),y=x.clone().lerp(v,T/A),C=A-T;for(let B=0;B<=C;B++)B===0&&T===A?P[T][B]=E:P[T][B]=E.clone().lerp(y,B/C)}for(let T=0;T<A;T++)for(let E=0;E<2*(A-T)-1;E++){const y=Math.floor(E/2);E%2===0?(d(P[T][y+1]),d(P[T+1][y]),d(P[T][y])):(d(P[T][y+1]),d(P[T+1][y+1]),d(P[T+1][y]))}}function l(S){const x=new N;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(S),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){const S=new N;for(let x=0;x<r.length;x+=3){S.x=r[x+0],S.y=r[x+1],S.z=r[x+2];const v=f(S)/2/Math.PI+.5,w=m(S)/Math.PI+.5;o.push(v,1-w)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){const x=o[S+0],v=o[S+2],w=o[S+4],A=Math.max(x,v,w),P=Math.min(x,v,w);A>.9&&P<.1&&(x<.2&&(o[S+0]+=1),v<.2&&(o[S+2]+=1),w<.2&&(o[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function p(S,x){const v=S*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function g(){const S=new N,x=new N,v=new N,w=new N,A=new Mt,P=new Mt,T=new Mt;for(let E=0,y=0;E<r.length;E+=9,y+=6){S.set(r[E+0],r[E+1],r[E+2]),x.set(r[E+3],r[E+4],r[E+5]),v.set(r[E+6],r[E+7],r[E+8]),A.set(o[y+0],o[y+1]),P.set(o[y+2],o[y+3]),T.set(o[y+4],o[y+5]),w.copy(S).add(x).add(v).divideScalar(3);const C=f(w);_(A,y+0,S,C),_(P,y+2,x,C),_(T,y+4,v,C)}}function _(S,x,v,w){w<0&&S.x===1&&(o[x]=S.x-1),v.x===0&&v.z===0&&(o[x]=w/2/Math.PI+.5)}function f(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vc(t.vertices,t.indices,t.radius,t.details)}}class Vn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Mt:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new N,s=[],r=[],o=[],a=new N,c=new ie;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Zt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Zt(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Gc extends Vn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Mt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Hd extends Gc{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Wc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Vr=new N,da=new Wc,pa=new Wc,ma=new Wc;class Xc extends Vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Vr.subVectors(s[0],s[1]).add(s[0]),l=Vr);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Vr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Vr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),f<1e-4&&(f=_),da.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,f),pa.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,f),ma.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,f)}else this.curveType==="catmullrom"&&(da.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),pa.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),ma.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(da.calc(c),pa.calc(c),ma.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Jl(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Vd(i,t){const e=1-i;return e*e*t}function Gd(i,t){return 2*(1-i)*i*t}function Wd(i,t){return i*i*t}function Xs(i,t,e,n){return Vd(i,t)+Gd(i,e)+Wd(i,n)}function Xd(i,t){const e=1-i;return e*e*e*t}function qd(i,t){const e=1-i;return 3*e*e*i*t}function Yd(i,t){return 3*(1-i)*i*i*t}function Jd(i,t){return i*i*i*t}function qs(i,t,e,n,s){return Xd(i,t)+qd(i,e)+Yd(i,n)+Jd(i,s)}class lu extends Vn{constructor(t=new Mt,e=new Mt,n=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Mt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qs(t,s.x,r.x,o.x,a.x),qs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zd extends Vn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qs(t,s.x,r.x,o.x,a.x),qs(t,s.y,r.y,o.y,a.y),qs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class hu extends Vn{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $d extends Vn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class uu extends Vn{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Xs(t,s.x,r.x,o.x),Xs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fu extends Vn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Xs(t,s.x,r.x,o.x),Xs(t,s.y,r.y,o.y),Xs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class du extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Jl(a,c.x,l.x,h.x,u.x),Jl(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}}var vo=Object.freeze({__proto__:null,ArcCurve:Hd,CatmullRomCurve3:Xc,CubicBezierCurve:lu,CubicBezierCurve3:Zd,EllipseCurve:Gc,LineCurve:hu,LineCurve3:$d,QuadraticBezierCurve:uu,QuadraticBezierCurve3:fu,SplineCurve:du});class Kd extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new vo[s.type]().fromJSON(s))}return this}}class Zl extends Kd{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new hu(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new uu(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new lu(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s),new Mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new du(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new Gc(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class pu extends Zl{constructor(t){super(t),this.uuid=Oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Zl().fromJSON(s))}return this}}function jd(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=mu(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=ip(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){const p=i[d],g=i[d+1];p<a&&(a=p),g<c&&(c=g),p>h&&(h=p),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return nr(r,o,e,a,c,l,0),o}function mu(i,t,e,n,s){let r;if(s===pp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=$l(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=$l(o/n|0,i[o],i[o+1],r);return r&&ys(r,r.next)&&(sr(r),r=r.next),r}function Fi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ys(e,e.next)||Me(e.prev,e,e.next)===0)){if(sr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function nr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&cp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?tp(i,n,s,r):Qd(i)){t.push(c.i,i.i,l.i),sr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=ep(Fi(i),t),nr(i,t,e,n,s,r,2)):o===2&&np(i,t,e,n,s,r):nr(Fi(i),t,e,n,s,r,1);break}}}function Qd(i){const t=i.prev,e=i,n=i.next;if(Me(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),p=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&ks(s,a,r,c,o,l,g.x,g.y)&&Me(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function tp(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Me(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,p=Math.min(a,c,l),g=Math.min(h,u,d),_=Math.max(a,c,l),f=Math.max(h,u,d),m=xc(p,g,t,e,n),S=xc(_,f,t,e,n);let x=i.prevZ,v=i.nextZ;for(;x&&x.z>=m&&v&&v.z<=S;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=f&&x!==s&&x!==o&&ks(a,h,c,u,l,d,x.x,x.y)&&Me(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=p&&v.x<=_&&v.y>=g&&v.y<=f&&v!==s&&v!==o&&ks(a,h,c,u,l,d,v.x,v.y)&&Me(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=m;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=f&&x!==s&&x!==o&&ks(a,h,c,u,l,d,x.x,x.y)&&Me(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=S;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=f&&v!==s&&v!==o&&ks(a,h,c,u,l,d,v.x,v.y)&&Me(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ep(i,t){let e=i;do{const n=e.prev,s=e.next.next;!ys(n,s)&&_u(n,e,e.next,s)&&ir(n,s)&&ir(s,n)&&(t.push(n.i,e.i,s.i),sr(e),sr(e.next),e=i=s),e=e.next}while(e!==i);return Fi(e)}function np(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&up(o,a)){let c=vu(o,a);o=Fi(o,o.next),c=Fi(c,c.next),nr(o,t,e,n,s,r,0),nr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ip(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=mu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(hp(l))}s.sort(sp);for(let r=0;r<s.length;r++)e=rp(s[r],e);return e}function sp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function rp(i,t){const e=op(i,t);if(!e)return t;const n=vu(e,i);return Fi(n,n.next),Fi(e,e.next)}function op(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(ys(i,e))return e;do{if(ys(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&gu(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);ir(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&ap(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function ap(i,t){return Me(i.prev,i,t.prev)<0&&Me(t.next,i,i.next)<0}function cp(i,t,e,n){let s=i;do s.z===0&&(s.z=xc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,lp(s)}function lp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function xc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function hp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function gu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ks(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&gu(i,t,e,n,s,r,o,a)}function up(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!fp(i,t)&&(ir(i,t)&&ir(t,i)&&dp(i,t)&&(Me(i.prev,i,t.prev)||Me(i,t.prev,t))||ys(i,t)&&Me(i.prev,i,i.next)>0&&Me(t.prev,t,t.next)>0)}function Me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ys(i,t){return i.x===t.x&&i.y===t.y}function _u(i,t,e,n){const s=Wr(Me(i,t,e)),r=Wr(Me(i,t,n)),o=Wr(Me(e,n,i)),a=Wr(Me(e,n,t));return!!(s!==r&&o!==a||s===0&&Gr(i,e,t)||r===0&&Gr(i,n,t)||o===0&&Gr(e,i,n)||a===0&&Gr(e,t,n))}function Gr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Wr(i){return i>0?1:i<0?-1:0}function fp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&_u(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ir(i,t){return Me(i.prev,i,i.next)<0?Me(i,t,i.next)>=0&&Me(i,i.prev,t)>=0:Me(i,t,i.prev)<0||Me(i,i.next,t)<0}function dp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function vu(i,t){const e=Mc(i.i,i.x,i.y),n=Mc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function $l(i,t,e,n){const s=Mc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function sr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class mp{static triangulate(t,e,n=2){return jd(t,e,n)}}class os{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return os.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Kl(t),jl(n,t);let o=t.length;e.forEach(Kl);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,jl(n,e[c]);const a=mp.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Kl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function jl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class qc extends de{constructor(t=new pu([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Gt(s,3)),this.setAttribute("uv",new Gt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:gp;let x,v=!1,w,A,P,T;m&&(x=m.getSpacedPoints(h),v=!0,d=!1,w=m.computeFrenetFrames(h,!1),A=new N,P=new N,T=new N),d||(f=0,p=0,g=0,_=0);const E=a.extractPoints(l);let y=E.shape;const C=E.holes;if(!os.isClockWise(y)){y=y.reverse();for(let lt=0,ot=C.length;lt<ot;lt++){const st=C[lt];os.isClockWise(st)&&(C[lt]=st.reverse())}}function H(lt){const st=10000000000000001e-36;let Q=lt[0];for(let mt=1;mt<=lt.length;mt++){const ht=mt%lt.length,xt=lt[ht],Tt=xt.x-Q.x,kt=xt.y-Q.y,R=Tt*Tt+kt*kt,M=Math.max(Math.abs(xt.x),Math.abs(xt.y),Math.abs(Q.x),Math.abs(Q.y)),G=st*M*M;if(R<=G){lt.splice(ht,1),mt--;continue}Q=xt}}H(y),C.forEach(H);const J=C.length,q=y;for(let lt=0;lt<J;lt++){const ot=C[lt];y=y.concat(ot)}function Y(lt,ot,st){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(ot,st)}const it=y.length;function j(lt,ot,st){let Q,mt,ht;const xt=lt.x-ot.x,Tt=lt.y-ot.y,kt=st.x-lt.x,R=st.y-lt.y,M=xt*xt+Tt*Tt,G=xt*R-Tt*kt;if(Math.abs(G)>Number.EPSILON){const K=Math.sqrt(M),ct=Math.sqrt(kt*kt+R*R),tt=ot.x-Tt/K,It=ot.y+xt/K,gt=st.x-R/ct,Lt=st.y+kt/ct,I=((gt-tt)*R-(Lt-It)*kt)/(xt*R-Tt*kt);Q=tt+xt*I-lt.x,mt=It+Tt*I-lt.y;const F=Q*Q+mt*mt;if(F<=2)return new Mt(Q,mt);ht=Math.sqrt(F/2)}else{let K=!1;xt>Number.EPSILON?kt>Number.EPSILON&&(K=!0):xt<-Number.EPSILON?kt<-Number.EPSILON&&(K=!0):Math.sign(Tt)===Math.sign(R)&&(K=!0),K?(Q=-Tt,mt=xt,ht=Math.sqrt(M)):(Q=xt,mt=Tt,ht=Math.sqrt(M/2))}return new Mt(Q/ht,mt/ht)}const ut=[];for(let lt=0,ot=q.length,st=ot-1,Q=lt+1;lt<ot;lt++,st++,Q++)st===ot&&(st=0),Q===ot&&(Q=0),ut[lt]=j(q[lt],q[st],q[Q]);const vt=[];let _t,zt=ut.concat();for(let lt=0,ot=J;lt<ot;lt++){const st=C[lt];_t=[];for(let Q=0,mt=st.length,ht=mt-1,xt=Q+1;Q<mt;Q++,ht++,xt++)ht===mt&&(ht=0),xt===mt&&(xt=0),_t[Q]=j(st[Q],st[ht],st[xt]);vt.push(_t),zt=zt.concat(_t)}let Ft;if(f===0)Ft=os.triangulateShape(q,C);else{const lt=[],ot=[];for(let st=0;st<f;st++){const Q=st/f,mt=p*Math.cos(Q*Math.PI/2),ht=g*Math.sin(Q*Math.PI/2)+_;for(let xt=0,Tt=q.length;xt<Tt;xt++){const kt=Y(q[xt],ut[xt],ht);wt(kt.x,kt.y,-mt),Q===0&&lt.push(kt)}for(let xt=0,Tt=J;xt<Tt;xt++){const kt=C[xt];_t=vt[xt];const R=[];for(let M=0,G=kt.length;M<G;M++){const K=Y(kt[M],_t[M],ht);wt(K.x,K.y,-mt),Q===0&&R.push(K)}Q===0&&ot.push(R)}}Ft=os.triangulateShape(lt,ot)}const te=Ft.length,qt=g+_;for(let lt=0;lt<it;lt++){const ot=d?Y(y[lt],zt[lt],qt):y[lt];v?(P.copy(w.normals[0]).multiplyScalar(ot.x),A.copy(w.binormals[0]).multiplyScalar(ot.y),T.copy(x[0]).add(P).add(A),wt(T.x,T.y,T.z)):wt(ot.x,ot.y,0)}for(let lt=1;lt<=h;lt++)for(let ot=0;ot<it;ot++){const st=d?Y(y[ot],zt[ot],qt):y[ot];v?(P.copy(w.normals[lt]).multiplyScalar(st.x),A.copy(w.binormals[lt]).multiplyScalar(st.y),T.copy(x[lt]).add(P).add(A),wt(T.x,T.y,T.z)):wt(st.x,st.y,u/h*lt)}for(let lt=f-1;lt>=0;lt--){const ot=lt/f,st=p*Math.cos(ot*Math.PI/2),Q=g*Math.sin(ot*Math.PI/2)+_;for(let mt=0,ht=q.length;mt<ht;mt++){const xt=Y(q[mt],ut[mt],Q);wt(xt.x,xt.y,u+st)}for(let mt=0,ht=C.length;mt<ht;mt++){const xt=C[mt];_t=vt[mt];for(let Tt=0,kt=xt.length;Tt<kt;Tt++){const R=Y(xt[Tt],_t[Tt],Q);v?wt(R.x,R.y+x[h-1].y,x[h-1].x+st):wt(R.x,R.y,u+st)}}}nt(),rt();function nt(){const lt=s.length/3;if(d){let ot=0,st=it*ot;for(let Q=0;Q<te;Q++){const mt=Ft[Q];At(mt[2]+st,mt[1]+st,mt[0]+st)}ot=h+f*2,st=it*ot;for(let Q=0;Q<te;Q++){const mt=Ft[Q];At(mt[0]+st,mt[1]+st,mt[2]+st)}}else{for(let ot=0;ot<te;ot++){const st=Ft[ot];At(st[2],st[1],st[0])}for(let ot=0;ot<te;ot++){const st=Ft[ot];At(st[0]+it*h,st[1]+it*h,st[2]+it*h)}}n.addGroup(lt,s.length/3-lt,0)}function rt(){const lt=s.length/3;let ot=0;St(q,ot),ot+=q.length;for(let st=0,Q=C.length;st<Q;st++){const mt=C[st];St(mt,ot),ot+=mt.length}n.addGroup(lt,s.length/3-lt,1)}function St(lt,ot){let st=lt.length;for(;--st>=0;){const Q=st;let mt=st-1;mt<0&&(mt=lt.length-1);for(let ht=0,xt=h+f*2;ht<xt;ht++){const Tt=it*ht,kt=it*(ht+1),R=ot+Q+Tt,M=ot+mt+Tt,G=ot+mt+kt,K=ot+Q+kt;Wt(R,M,G,K)}}}function wt(lt,ot,st){c.push(lt),c.push(ot),c.push(st)}function At(lt,ot,st){$t(lt),$t(ot),$t(st);const Q=s.length/3,mt=S.generateTopUV(n,s,Q-3,Q-2,Q-1);U(mt[0]),U(mt[1]),U(mt[2])}function Wt(lt,ot,st,Q){$t(lt),$t(ot),$t(Q),$t(ot),$t(st),$t(Q);const mt=s.length/3,ht=S.generateSideWallUV(n,s,mt-6,mt-3,mt-2,mt-1);U(ht[0]),U(ht[1]),U(ht[3]),U(ht[1]),U(ht[2]),U(ht[3])}function $t(lt){s.push(c[lt*3+0]),s.push(c[lt*3+1]),s.push(c[lt*3+2])}function U(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return _p(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new vo[s.type]().fromJSON(s)),new qc(n,t.options)}}const gp={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new Mt(r,o),new Mt(a,c),new Mt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],g=t[s*3+2],_=t[r*3],f=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Mt(o,1-c),new Mt(l,1-u),new Mt(d,1-g),new Mt(_,1-m)]:[new Mt(a,1-c),new Mt(h,1-u),new Mt(p,1-g),new Mt(f,1-m)]}};function _p(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class fi extends Vc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fi(t.radius,t.detail)}}class ze extends de{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,p=[],g=[],_=[],f=[];for(let m=0;m<h;m++){const S=m*d-o;for(let x=0;x<l;x++){const v=x*u-r;g.push(v,-S,0),_.push(0,0,1),f.push(x/a),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let S=0;S<a;S++){const x=S+l*m,v=S+l*(m+1),w=S+1+l*(m+1),A=S+1+l*m;p.push(x,v,A),p.push(v,w,A)}this.setIndex(p),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(_,3)),this.setAttribute("uv",new Gt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ze(t.width,t.height,t.widthSegments,t.heightSegments)}}class Yc extends de{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const d=(e-t)/s,p=new N,g=new Mt;for(let _=0;_<=s;_++){for(let f=0;f<=n;f++){const m=r+f/n*o;p.x=u*Math.cos(m),p.y=u*Math.sin(m),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){const f=_*(n+1);for(let m=0;m<n;m++){const S=m+f,x=S,v=S+n+1,w=S+n+2,A=S+1;a.push(x,v,A),a.push(v,w,A)}}this.setIndex(a),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(l,3)),this.setAttribute("uv",new Gt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class fs extends de{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new N,d=new N,p=[],g=[],_=[],f=[];for(let m=0;m<=n;m++){const S=[],x=m/n;let v=0;m===0&&o===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){const A=w/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),f.push(A+v,1-x),S.push(l++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<e;S++){const x=h[m][S+1],v=h[m][S],w=h[m+1][S],A=h[m+1][S+1];(m!==0||o>0)&&p.push(x,v,A),(m!==n-1||c<Math.PI)&&p.push(v,w,A)}this.setIndex(p),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(_,3)),this.setAttribute("uv",new Gt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Jc extends de{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new N,u=new N,d=new N;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){const _=g/s*r,f=p/n*Math.PI*2;u.x=(t+e*Math.cos(f))*Math.cos(_),u.y=(t+e*Math.cos(f))*Math.sin(_),u.z=e*Math.sin(f),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){const _=(s+1)*p+g-1,f=(s+1)*(p-1)+g-1,m=(s+1)*(p-1)+g,S=(s+1)*p+g;o.push(_,f,S),o.push(f,m,S)}this.setIndex(o),this.setAttribute("position",new Gt(a,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Zc extends de{constructor(t=new fu(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new N,c=new N,l=new Mt;let h=new N;const u=[],d=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(d,3)),this.setAttribute("uv",new Gt(p,2));function _(){for(let x=0;x<e;x++)f(x);f(r===!1?e:0),S(),m()}function f(x){h=t.getPointAt(x/e,h);const v=o.normals[x],w=o.binormals[x];for(let A=0;A<=s;A++){const P=A/s*Math.PI*2,T=Math.sin(P),E=-Math.cos(P);c.x=E*v.x+T*w.x,c.y=E*v.y+T*w.y,c.z=E*v.z+T*w.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=e;x++)for(let v=1;v<=s;v++){const w=(s+1)*(x-1)+(v-1),A=(s+1)*x+(v-1),P=(s+1)*x+v,T=(s+1)*(x-1)+v;g.push(w,A,T),g.push(A,P,T)}}function S(){for(let x=0;x<=e;x++)for(let v=0;v<=s;v++)l.x=x/e,l.y=v/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Zc(new vo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class vp extends Qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $c extends Qn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Pt(16777215),this.specular=new Pt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xe extends Qn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class xp extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Mp extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Kc extends fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class xu extends Kc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ga=new ie,Ql=new N,th=new N;class Mu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kc,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ql.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ql),th.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(th),e.updateMatrixWorld(),ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ga,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ga)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class yp extends Mu{constructor(){super(new je(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=vs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Sp extends Kc{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new yp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class yu extends nu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ep extends Mu{constructor(){super(new yu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ro extends Kc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.shadow=new Ep}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class bp extends de{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class wp extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function eh(i,t,e,n){const s=Tp(n);switch(e){case Xh:return i*t;case Po:return i*t/s.components*s.byteLength;case Ic:return i*t/s.components*s.byteLength;case Yh:return i*t*2/s.components*s.byteLength;case Uc:return i*t*2/s.components*s.byteLength;case qh:return i*t*3/s.components*s.byteLength;case Rn:return i*t*4/s.components*s.byteLength;case Nc:return i*t*4/s.components*s.byteLength;case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case io:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:case Xa:return Math.max(i,16)*Math.max(t,8)/4;case Va:case Wa:return Math.max(i,8)*Math.max(t,8)/2;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case tc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case lc:case hc:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fc:case dc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case pc:case mc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tp(i){switch(i){case kn:case Hh:return{byteLength:1,components:1};case $s:case Vh:case lr:return{byteLength:2,components:1};case Lc:case Dc:return{byteLength:2,components:4};case Ui:case Pc:case Un:return{byteLength:4,components:1};case Gh:case Wh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Rc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Rc);function Su(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ap(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Rp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cp=`#ifdef USE_ALPHAHASH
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
#endif`,Pp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Up=`#ifdef USE_AOMAP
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
#endif`,Np=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fp=`#ifdef USE_BATCHING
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
#endif`,Op=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hp=`#ifdef USE_IRIDESCENCE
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
#endif`,Vp=`#ifdef USE_BUMPMAP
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
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kp=`#define PI 3.141592653589793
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
} // validated`,jp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qp=`vec3 transformedNormal = objectNormal;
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
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s0="gl_FragColor = linearToOutputTexel( gl_FragColor );",r0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m0=`#ifdef USE_GRADIENTMAP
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
}`,g0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x0=`uniform bool receiveShadow;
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
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w0=`PhysicalMaterial material;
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
#endif`,T0=`struct PhysicalMaterial {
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
}`,A0=`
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
#endif`,R0=`#if defined( RE_IndirectDiffuse )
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,O0=`#if defined( USE_POINTS_UV )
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
#endif`,B0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,V0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`#ifdef USE_MORPHTARGETS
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
#endif`,W0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$0=`#ifdef USE_NORMALMAP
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
#endif`,K0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fm=`float getShadowMask() {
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
}`,dm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pm=`#ifdef USE_SKINNING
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
#endif`,mm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gm=`#ifdef USE_SKINNING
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
#endif`,_m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ym=`#ifdef USE_TRANSMISSION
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
#endif`,Sm=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rm=`uniform sampler2D t2D;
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Im=`#include <common>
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
}`,Um=`#if DEPTH_PACKING == 3200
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
}`,Nm=`#define DISTANCE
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
}`,Fm=`#define DISTANCE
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`uniform float scale;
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
}`,km=`uniform vec3 diffuse;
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
}`,Hm=`#include <common>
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Gm=`#define LAMBERT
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
}`,Wm=`#define LAMBERT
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
}`,Xm=`#define MATCAP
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
}`,qm=`#define MATCAP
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
}`,Ym=`#define NORMAL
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
}`,Jm=`#define NORMAL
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
}`,Zm=`#define PHONG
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
}`,$m=`#define PHONG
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
}`,Km=`#define STANDARD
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
}`,jm=`#define STANDARD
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
}`,Qm=`#define TOON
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
}`,tg=`#define TOON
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
}`,eg=`uniform float size;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,sg=`uniform vec3 color;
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
}`,rg=`uniform float rotation;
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
}`,og=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Rp,alphahash_pars_fragment:Cp,alphamap_fragment:Pp,alphamap_pars_fragment:Lp,alphatest_fragment:Dp,alphatest_pars_fragment:Ip,aomap_fragment:Up,aomap_pars_fragment:Np,batching_pars_vertex:Fp,batching_vertex:Op,begin_vertex:Bp,beginnormal_vertex:zp,bsdfs:kp,iridescence_fragment:Hp,bumpmap_pars_fragment:Vp,clipping_planes_fragment:Gp,clipping_planes_pars_fragment:Wp,clipping_planes_pars_vertex:Xp,clipping_planes_vertex:qp,color_fragment:Yp,color_pars_fragment:Jp,color_pars_vertex:Zp,color_vertex:$p,common:Kp,cube_uv_reflection_fragment:jp,defaultnormal_vertex:Qp,displacementmap_pars_vertex:t0,displacementmap_vertex:e0,emissivemap_fragment:n0,emissivemap_pars_fragment:i0,colorspace_fragment:s0,colorspace_pars_fragment:r0,envmap_fragment:o0,envmap_common_pars_fragment:a0,envmap_pars_fragment:c0,envmap_pars_vertex:l0,envmap_physical_pars_fragment:M0,envmap_vertex:h0,fog_vertex:u0,fog_pars_vertex:f0,fog_fragment:d0,fog_pars_fragment:p0,gradientmap_pars_fragment:m0,lightmap_pars_fragment:g0,lights_lambert_fragment:_0,lights_lambert_pars_fragment:v0,lights_pars_begin:x0,lights_toon_fragment:y0,lights_toon_pars_fragment:S0,lights_phong_fragment:E0,lights_phong_pars_fragment:b0,lights_physical_fragment:w0,lights_physical_pars_fragment:T0,lights_fragment_begin:A0,lights_fragment_maps:R0,lights_fragment_end:C0,logdepthbuf_fragment:P0,logdepthbuf_pars_fragment:L0,logdepthbuf_pars_vertex:D0,logdepthbuf_vertex:I0,map_fragment:U0,map_pars_fragment:N0,map_particle_fragment:F0,map_particle_pars_fragment:O0,metalnessmap_fragment:B0,metalnessmap_pars_fragment:z0,morphinstance_vertex:k0,morphcolor_vertex:H0,morphnormal_vertex:V0,morphtarget_pars_vertex:G0,morphtarget_vertex:W0,normal_fragment_begin:X0,normal_fragment_maps:q0,normal_pars_fragment:Y0,normal_pars_vertex:J0,normal_vertex:Z0,normalmap_pars_fragment:$0,clearcoat_normal_fragment_begin:K0,clearcoat_normal_fragment_maps:j0,clearcoat_pars_fragment:Q0,iridescence_pars_fragment:tm,opaque_fragment:em,packing:nm,premultiplied_alpha_fragment:im,project_vertex:sm,dithering_fragment:rm,dithering_pars_fragment:om,roughnessmap_fragment:am,roughnessmap_pars_fragment:cm,shadowmap_pars_fragment:lm,shadowmap_pars_vertex:hm,shadowmap_vertex:um,shadowmask_pars_fragment:fm,skinbase_vertex:dm,skinning_pars_vertex:pm,skinning_vertex:mm,skinnormal_vertex:gm,specularmap_fragment:_m,specularmap_pars_fragment:vm,tonemapping_fragment:xm,tonemapping_pars_fragment:Mm,transmission_fragment:ym,transmission_pars_fragment:Sm,uv_pars_fragment:Em,uv_pars_vertex:bm,uv_vertex:wm,worldpos_vertex:Tm,background_vert:Am,background_frag:Rm,backgroundCube_vert:Cm,backgroundCube_frag:Pm,cube_vert:Lm,cube_frag:Dm,depth_vert:Im,depth_frag:Um,distanceRGBA_vert:Nm,distanceRGBA_frag:Fm,equirect_vert:Om,equirect_frag:Bm,linedashed_vert:zm,linedashed_frag:km,meshbasic_vert:Hm,meshbasic_frag:Vm,meshlambert_vert:Gm,meshlambert_frag:Wm,meshmatcap_vert:Xm,meshmatcap_frag:qm,meshnormal_vert:Ym,meshnormal_frag:Jm,meshphong_vert:Zm,meshphong_frag:$m,meshphysical_vert:Km,meshphysical_frag:jm,meshtoon_vert:Qm,meshtoon_frag:tg,points_vert:eg,points_frag:ng,shadow_vert:ig,shadow_frag:sg,sprite_vert:rg,sprite_frag:og},yt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Dn={basic:{uniforms:Je([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Je([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Je([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Je([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Je([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Je([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Je([yt.points,yt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Je([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Je([yt.common,yt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Je([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Je([yt.sprite,yt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Je([yt.common,yt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Je([yt.lights,yt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Dn.physical={uniforms:Je([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const Xr={r:0,b:0,g:0},yi=new mn,ag=new ie;function cg(i,t,e,n,s,r,o){const a=new Pt(0);let c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1;const w=g(x);w===null?m(a,c):w&&w.isColor&&(m(w,1),v=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(x,v){const w=g(v);w&&(w.isCubeTexture||w.mapping===Co)?(h===void 0&&(h=new Qt(new gn(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:xs(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,P,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),yi.copy(v.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ag.makeRotationFromEuler(yi)),h.material.toneMapped=oe.getTransfer(w.colorSpace)!==le,(u!==w||d!==w.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,p=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Qt(new ze(2,2),new Qe({name:"BackgroundMaterial",uniforms:xs(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=oe.getTransfer(w.colorSpace)!==le,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,d=w.version,p=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,v){x.getRGB(Xr,eu(i)),n.buffers.color.setClear(Xr.r,Xr.g,Xr.b,v,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),c=v,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(a,c)},render:_,addToRenderList:f,dispose:S}}function lg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(y,C,B,H,J){let q=!1;const Y=u(H,B,C);r!==Y&&(r=Y,l(r.object)),q=p(y,H,B,J),q&&g(y,H,B,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(y,C,B,H),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,C,B){const H=B.wireframe===!0;let J=n[y.id];J===void 0&&(J={},n[y.id]=J);let q=J[C.id];q===void 0&&(q={},J[C.id]=q);let Y=q[H];return Y===void 0&&(Y=d(c()),q[H]=Y),Y}function d(y){const C=[],B=[],H=[];for(let J=0;J<e;J++)C[J]=0,B[J]=0,H[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:B,attributeDivisors:H,object:y,attributes:{},index:null}}function p(y,C,B,H){const J=r.attributes,q=C.attributes;let Y=0;const it=B.getAttributes();for(const j in it)if(it[j].location>=0){const vt=J[j];let _t=q[j];if(_t===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(_t=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(_t=y.instanceColor)),vt===void 0||vt.attribute!==_t||_t&&vt.data!==_t.data)return!0;Y++}return r.attributesNum!==Y||r.index!==H}function g(y,C,B,H){const J={},q=C.attributes;let Y=0;const it=B.getAttributes();for(const j in it)if(it[j].location>=0){let vt=q[j];vt===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(vt=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(vt=y.instanceColor));const _t={};_t.attribute=vt,vt&&vt.data&&(_t.data=vt.data),J[j]=_t,Y++}r.attributes=J,r.attributesNum=Y,r.index=H}function _(){const y=r.newAttributes;for(let C=0,B=y.length;C<B;C++)y[C]=0}function f(y){m(y,0)}function m(y,C){const B=r.newAttributes,H=r.enabledAttributes,J=r.attributeDivisors;B[y]=1,H[y]===0&&(i.enableVertexAttribArray(y),H[y]=1),J[y]!==C&&(i.vertexAttribDivisor(y,C),J[y]=C)}function S(){const y=r.newAttributes,C=r.enabledAttributes;for(let B=0,H=C.length;B<H;B++)C[B]!==y[B]&&(i.disableVertexAttribArray(B),C[B]=0)}function x(y,C,B,H,J,q,Y){Y===!0?i.vertexAttribIPointer(y,C,B,J,q):i.vertexAttribPointer(y,C,B,H,J,q)}function v(y,C,B,H){_();const J=H.attributes,q=B.getAttributes(),Y=C.defaultAttributeValues;for(const it in q){const j=q[it];if(j.location>=0){let ut=J[it];if(ut===void 0&&(it==="instanceMatrix"&&y.instanceMatrix&&(ut=y.instanceMatrix),it==="instanceColor"&&y.instanceColor&&(ut=y.instanceColor)),ut!==void 0){const vt=ut.normalized,_t=ut.itemSize,zt=t.get(ut);if(zt===void 0)continue;const Ft=zt.buffer,te=zt.type,qt=zt.bytesPerElement,nt=te===i.INT||te===i.UNSIGNED_INT||ut.gpuType===Pc;if(ut.isInterleavedBufferAttribute){const rt=ut.data,St=rt.stride,wt=ut.offset;if(rt.isInstancedInterleavedBuffer){for(let At=0;At<j.locationSize;At++)m(j.location+At,rt.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let At=0;At<j.locationSize;At++)f(j.location+At);i.bindBuffer(i.ARRAY_BUFFER,Ft);for(let At=0;At<j.locationSize;At++)x(j.location+At,_t/j.locationSize,te,vt,St*qt,(wt+_t/j.locationSize*At)*qt,nt)}else{if(ut.isInstancedBufferAttribute){for(let rt=0;rt<j.locationSize;rt++)m(j.location+rt,ut.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let rt=0;rt<j.locationSize;rt++)f(j.location+rt);i.bindBuffer(i.ARRAY_BUFFER,Ft);for(let rt=0;rt<j.locationSize;rt++)x(j.location+rt,_t/j.locationSize,te,vt,_t*qt,_t/j.locationSize*rt*qt,nt)}}else if(Y!==void 0){const vt=Y[it];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(j.location,vt);break;case 3:i.vertexAttrib3fv(j.location,vt);break;case 4:i.vertexAttrib4fv(j.location,vt);break;default:i.vertexAttrib1fv(j.location,vt)}}}}S()}function w(){T();for(const y in n){const C=n[y];for(const B in C){const H=C[B];for(const J in H)h(H[J].object),delete H[J];delete C[B]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;const C=n[y.id];for(const B in C){const H=C[B];for(const J in H)h(H[J].object),delete H[J];delete C[B]}delete n[y.id]}function P(y){for(const C in n){const B=n[C];if(B[y.id]===void 0)continue;const H=B[y.id];for(const J in H)h(H[J].object),delete H[J];delete B[y.id]}}function T(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:f,disableUnusedAttributes:S}}function hg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function c(l,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ug(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Rn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const T=P===lr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==kn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Un&&!T)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:S,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:w,maxSamples:A}}function fg(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Ei,a=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,_=u.clipIntersection,f=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!f)r?h(null):l();else{const S=r?0:n,x=S*4;let v=m.clippingState||null;c.value=v,v=h(g,d,x,p);for(let w=0;w!==x;++w)v[w]=e[w];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){const _=u!==null?u.length:0;let f=null;if(_!==0){if(f=c.value,g!==!0||f===null){const m=p+_*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(f===null||f.length<m)&&(f=new Float32Array(m));for(let x=0,v=p;x!==_;++x,v+=4)o.copy(u[x]).applyMatrix4(S,a),o.normal.toArray(f,v),f[v+3]=o.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}function dg(i){let t=new WeakMap;function e(o,a){return a===uo?o.mapping=ms:a===ka&&(o.mapping=gs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===uo||a===ka)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Id(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const as=4,nh=[.125,.215,.35,.446,.526,.582],Ti=20,_a=new yu,ih=new Pt;let va=null,xa=0,Ma=0,ya=!1;const bi=(1+Math.sqrt(5))/2,ss=1/bi,sh=[new N(-bi,ss,0),new N(bi,ss,0),new N(-ss,0,bi),new N(ss,0,bi),new N(0,bi,-ss),new N(0,bi,ss),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],pg=new N;class rh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=pg}=r;va=this._renderer.getRenderTarget(),xa=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ch(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(va,xa,Ma),this._renderer.xr.enabled=ya,t.scissorTest=!1,qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ms||t.mapping===gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),va=this._renderer.getRenderTarget(),xa=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:lr,format:Rn,colorSpace:_s,depthBuffer:!1},s=oh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=oh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mg(r)),this._blurMaterial=gg(r,t,e)}return s}_compileMaterial(t){const e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,_a)}_sceneToCubeUV(t,e,n,s,r){const c=new je(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(ih),u.toneMapping=hi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new Be({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),f=new Qt(new gn,_);let m=!1;const S=t.background;S?S.isColor&&(_.color.copy(S),t.background=null,m=!0):(_.color.copy(ih),m=!0);for(let x=0;x<6;x++){const v=x%3;v===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[x],r.y,r.z)):v===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[x]));const w=this._cubeSize;qr(s,v*w,x>2?w:0,w,w),u.setRenderTarget(s),m&&u.render(f,c),u.render(t,c)}f.geometry.dispose(),f.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=S}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ms||t.mapping===gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ch()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ah());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;qr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,_a)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=sh[(s-r-1)%sh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Qt(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ti-1),_=r/g,f=isFinite(r)?1+Math.floor(h*_):Ti;f>Ti&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Ti}`);const m=[];let S=0;for(let P=0;P<Ti;++P){const T=P/_,E=Math.exp(-T*T/2);m.push(E),P===0?S+=E:P<f&&(S+=2*E)}for(let P=0;P<m.length;P++)m[P]=m[P]/S;d.envMap.value=t.texture,d.samples.value=f,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const v=this._sizeLods[s],w=3*v*(s>x-as?s-x+as:0),A=4*(this._cubeSize-v);qr(e,w,A,3*v,2*v),c.setRenderTarget(e),c.render(u,_a)}}function mg(i){const t=[],e=[],n=[];let s=i;const r=i-as+1+nh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-as?c=nh[o-i+as-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,f=2,m=1,S=new Float32Array(_*g*p),x=new Float32Array(f*g*p),v=new Float32Array(m*g*p);for(let A=0;A<p;A++){const P=A%3*2/3-1,T=A>2?0:-1,E=[P,T,0,P+2/3,T,0,P+2/3,T+1,0,P,T,0,P+2/3,T+1,0,P,T+1,0];S.set(E,_*g*A),x.set(d,f*g*A);const y=[A,A,A,A,A,A];v.set(y,m*g*A)}const w=new de;w.setAttribute("position",new cn(S,_)),w.setAttribute("uv",new cn(x,f)),w.setAttribute("faceIndex",new cn(v,m)),t.push(w),s>as&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function oh(i,t,e){const n=new Ni(i,t,e);return n.texture.mapping=Co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function gg(i,t,e){const n=new Float32Array(Ti),s=new N(0,1,0);return new Qe({name:"SphericalGaussianBlur",defines:{n:Ti,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function ah(){return new Qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function ch(){return new Qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function jc(){return`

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
	`}function _g(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===uo||c===ka,h=c===ms||c===gs;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new rh(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new rh(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function vg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&tr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function xg(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const p in d)t.update(d[p],i.ARRAY_BUFFER)}function l(u){const d=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const S=p.array;_=p.version;for(let x=0,v=S.length;x<v;x+=3){const w=S[x+0],A=S[x+1],P=S[x+2];d.push(w,A,A,P,P,w)}}else if(g!==void 0){const S=g.array;_=g.version;for(let x=0,v=S.length/3-1;x<v;x+=3){const w=x+0,A=x+1,P=x+2;d.push(w,A,A,P,P,w)}}else return;const f=new(Zh(d)?tu:Qh)(d,1);f.version=_;const m=r.get(u);m&&t.remove(m),r.set(u,f)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Mg(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let f=0;for(let m=0;m<g;m++)f+=p[m];e.update(f,n,1)}function u(d,p,g,_){if(g===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<d.length;m++)l(d[m]/o,p[m],_[m]);else{f.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,g);let m=0;for(let S=0;S<g;S++)m+=p[S]*_[S];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function yg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sg(i,t,e){const n=new WeakMap,s=new be;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let y=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var p=y;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),f===!0&&(v=3);let w=a.attributes.position.count*v,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const P=new Float32Array(w*A*4*u),T=new $h(P,w,A,u);T.type=Un,T.needsUpdate=!0;const E=v*4;for(let C=0;C<u;C++){const B=m[C],H=S[C],J=x[C],q=w*A*4*C;for(let Y=0;Y<B.count;Y++){const it=Y*E;g===!0&&(s.fromBufferAttribute(B,Y),P[q+it+0]=s.x,P[q+it+1]=s.y,P[q+it+2]=s.z,P[q+it+3]=0),_===!0&&(s.fromBufferAttribute(H,Y),P[q+it+4]=s.x,P[q+it+5]=s.y,P[q+it+6]=s.z,P[q+it+7]=0),f===!0&&(s.fromBufferAttribute(J,Y),P[q+it+8]=s.x,P[q+it+9]=s.y,P[q+it+10]=s.z,P[q+it+11]=J.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new Mt(w,A)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let f=0;f<l.length;f++)g+=l[f];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Eg(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Eu=new ke,lh=new au(1,1),bu=new $h,wu=new _d,Tu=new iu,hh=[],uh=[],fh=new Float32Array(16),dh=new Float32Array(9),ph=new Float32Array(4);function ws(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=hh[s];if(r===void 0&&(r=new Float32Array(s),hh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ie(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Io(i,t){let e=uh[t];e===void 0&&(e=new Int32Array(t),uh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function bg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function Tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function Ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function Rg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Ie(e,n))return;ph.set(n),i.uniformMatrix2fv(this.addr,!1,ph),Ue(e,n)}}function Cg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Ie(e,n))return;dh.set(n),i.uniformMatrix3fv(this.addr,!1,dh),Ue(e,n)}}function Pg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Ie(e,n))return;fh.set(n),i.uniformMatrix4fv(this.addr,!1,fh),Ue(e,n)}}function Lg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function Ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function Ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function Ng(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function Og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function Bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function zg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(lh.compareFunction=Jh,r=lh):r=Eu,e.setTexture2D(t||r,s)}function kg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||wu,s)}function Hg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Tu,s)}function Vg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||bu,s)}function Gg(i){switch(i){case 5126:return bg;case 35664:return wg;case 35665:return Tg;case 35666:return Ag;case 35674:return Rg;case 35675:return Cg;case 35676:return Pg;case 5124:case 35670:return Lg;case 35667:case 35671:return Dg;case 35668:case 35672:return Ig;case 35669:case 35673:return Ug;case 5125:return Ng;case 36294:return Fg;case 36295:return Og;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return kg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Vg}}function Wg(i,t){i.uniform1fv(this.addr,t)}function Xg(i,t){const e=ws(t,this.size,2);i.uniform2fv(this.addr,e)}function qg(i,t){const e=ws(t,this.size,3);i.uniform3fv(this.addr,e)}function Yg(i,t){const e=ws(t,this.size,4);i.uniform4fv(this.addr,e)}function Jg(i,t){const e=ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Zg(i,t){const e=ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $g(i,t){const e=ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Kg(i,t){i.uniform1iv(this.addr,t)}function jg(i,t){i.uniform2iv(this.addr,t)}function Qg(i,t){i.uniform3iv(this.addr,t)}function t1(i,t){i.uniform4iv(this.addr,t)}function e1(i,t){i.uniform1uiv(this.addr,t)}function n1(i,t){i.uniform2uiv(this.addr,t)}function i1(i,t){i.uniform3uiv(this.addr,t)}function s1(i,t){i.uniform4uiv(this.addr,t)}function r1(i,t,e){const n=this.cache,s=t.length,r=Io(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Eu,r[o])}function o1(i,t,e){const n=this.cache,s=t.length,r=Io(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||wu,r[o])}function a1(i,t,e){const n=this.cache,s=t.length,r=Io(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Tu,r[o])}function c1(i,t,e){const n=this.cache,s=t.length,r=Io(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||bu,r[o])}function l1(i){switch(i){case 5126:return Wg;case 35664:return Xg;case 35665:return qg;case 35666:return Yg;case 35674:return Jg;case 35675:return Zg;case 35676:return $g;case 5124:case 35670:return Kg;case 35667:case 35671:return jg;case 35668:case 35672:return Qg;case 35669:case 35673:return t1;case 5125:return e1;case 36294:return n1;case 36295:return i1;case 36296:return s1;case 35678:case 36198:case 36298:case 36306:case 35682:return r1;case 35679:case 36299:case 36307:return o1;case 35680:case 36300:case 36308:case 36293:return a1;case 36289:case 36303:case 36311:case 36292:return c1}}class h1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gg(e.type)}}class u1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=l1(e.type)}}class f1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Sa=/(\w+)(\])?(\[|\.)?/g;function mh(i,t){i.seq.push(t),i.map[t.id]=t}function d1(i,t,e){const n=i.name,s=n.length;for(Sa.lastIndex=0;;){const r=Sa.exec(n),o=Sa.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){mh(e,l===void 0?new h1(a,i,t):new u1(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new f1(a),mh(e,u)),e=u}}}class oo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);d1(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function gh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const p1=37297;let m1=0;function g1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const _h=new Yt;function _1(i){oe._getMatrix(_h,oe.workingColorSpace,i);const t=`mat3( ${_h.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case fo:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function vh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+g1(i.getShaderSource(t),a)}else return r}function v1(i,t){const e=_1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function x1(i,t){let e;switch(t){case Cf:e="Linear";break;case Pf:e="Reinhard";break;case Lf:e="Cineon";break;case Df:e="ACESFilmic";break;case Uf:e="AgX";break;case Nf:e="Neutral";break;case If:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Yr=new N;function M1(){oe.getLuminanceCoefficients(Yr);const i=Yr.x.toFixed(4),t=Yr.y.toFixed(4),e=Yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function S1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function E1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Hs(i){return i!==""}function xh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const b1=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(i){return i.replace(b1,T1)}const w1=new Map;function T1(i,t){let e=Jt[t];if(e===void 0){const n=w1.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return yc(e)}const A1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yh(i){return i.replace(A1,R1)}function R1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sh(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function C1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===cf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zn&&(t="SHADOWMAP_TYPE_VSM"),t}function P1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ms:case gs:t="ENVMAP_TYPE_CUBE";break;case Co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function L1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===gs&&(t="ENVMAP_MODE_REFRACTION"),t}function D1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ro:t="ENVMAP_BLENDING_MULTIPLY";break;case Af:t="ENVMAP_BLENDING_MIX";break;case Rf:t="ENVMAP_BLENDING_ADD";break}return t}function I1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function U1(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=C1(e),l=P1(e),h=L1(e),u=D1(e),d=I1(e),p=y1(e),g=S1(r),_=s.createProgram();let f,m,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Hs).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Hs).join(`
`),m.length>0&&(m+=`
`)):(f=[Sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),m=[Sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==hi?x1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,v1("linearToOutputTexel",e.outputColorSpace),M1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hs).join(`
`)),o=yc(o),o=xh(o,e),o=Mh(o,e),a=yc(a),a=xh(a,e),a=Mh(a,e),o=yh(o),a=yh(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",e.glslVersion===Sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=S+f+o,v=S+m+a,w=gh(s,s.VERTEX_SHADER,x),A=gh(s,s.FRAGMENT_SHADER,v);s.attachShader(_,w),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(C){if(i.debug.checkShaderErrors){const B=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(w)||"",J=s.getShaderInfoLog(A)||"",q=B.trim(),Y=H.trim(),it=J.trim();let j=!0,ut=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,A);else{const vt=vh(s,w,"vertex"),_t=vh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+q+`
`+vt+`
`+_t)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(Y===""||it==="")&&(ut=!1);ut&&(C.diagnostics={runnable:j,programLog:q,vertexShader:{log:Y,prefix:f},fragmentShader:{log:it,prefix:m}})}s.deleteShader(w),s.deleteShader(A),T=new oo(s,_),E=E1(s,_)}let T;this.getUniforms=function(){return T===void 0&&P(this),T};let E;this.getAttributes=function(){return E===void 0&&P(this),E};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,p1)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=m1++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}let N1=0;class F1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new O1(t),e.set(t,n)),n}}class O1{constructor(t){this.id=N1++,this.code=t,this.usedTimes=0}}function B1(i,t,e,n,s,r,o){const a=new Kh,c=new F1,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return l.add(E),E===0?"uv":`uv${E}`}function f(E,y,C,B,H){const J=B.fog,q=H.geometry,Y=E.isMeshStandardMaterial?B.environment:null,it=(E.isMeshStandardMaterial?e:t).get(E.envMap||Y),j=it&&it.mapping===Co?it.image.height:null,ut=g[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const vt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,_t=vt!==void 0?vt.length:0;let zt=0;q.morphAttributes.position!==void 0&&(zt=1),q.morphAttributes.normal!==void 0&&(zt=2),q.morphAttributes.color!==void 0&&(zt=3);let Ft,te,qt,nt;if(ut){const ae=Dn[ut];Ft=ae.vertexShader,te=ae.fragmentShader}else Ft=E.vertexShader,te=E.fragmentShader,c.update(E),qt=c.getVertexShaderID(E),nt=c.getFragmentShaderID(E);const rt=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),wt=H.isInstancedMesh===!0,At=H.isBatchedMesh===!0,Wt=!!E.map,$t=!!E.matcap,U=!!it,lt=!!E.aoMap,ot=!!E.lightMap,st=!!E.bumpMap,Q=!!E.normalMap,mt=!!E.displacementMap,ht=!!E.emissiveMap,xt=!!E.metalnessMap,Tt=!!E.roughnessMap,kt=E.anisotropy>0,R=E.clearcoat>0,M=E.dispersion>0,G=E.iridescence>0,K=E.sheen>0,ct=E.transmission>0,tt=kt&&!!E.anisotropyMap,It=R&&!!E.clearcoatMap,gt=R&&!!E.clearcoatNormalMap,Lt=R&&!!E.clearcoatRoughnessMap,I=G&&!!E.iridescenceMap,F=G&&!!E.iridescenceThicknessMap,z=K&&!!E.sheenColorMap,L=K&&!!E.sheenRoughnessMap,O=!!E.specularMap,k=!!E.specularColorMap,X=!!E.specularIntensityMap,D=ct&&!!E.transmissionMap,et=ct&&!!E.thicknessMap,dt=!!E.gradientMap,bt=!!E.alphaMap,ft=E.alphaTest>0,at=!!E.alphaHash,Nt=!!E.extensions;let Xt=hi;E.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Xt=i.toneMapping);const ue={shaderID:ut,shaderType:E.type,shaderName:E.name,vertexShader:Ft,fragmentShader:te,defines:E.defines,customVertexShaderID:qt,customFragmentShaderID:nt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:At,batchingColor:At&&H._colorsTexture!==null,instancing:wt,instancingColor:wt&&H.instanceColor!==null,instancingMorph:wt&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:_s,alphaToCoverage:!!E.alphaToCoverage,map:Wt,matcap:$t,envMap:U,envMapMode:U&&it.mapping,envMapCubeUVHeight:j,aoMap:lt,lightMap:ot,bumpMap:st,normalMap:Q,displacementMap:d&&mt,emissiveMap:ht,normalMapObjectSpace:Q&&E.normalMapType===zf,normalMapTangentSpace:Q&&E.normalMapType===Lo,metalnessMap:xt,roughnessMap:Tt,anisotropy:kt,anisotropyMap:tt,clearcoat:R,clearcoatMap:It,clearcoatNormalMap:gt,clearcoatRoughnessMap:Lt,dispersion:M,iridescence:G,iridescenceMap:I,iridescenceThicknessMap:F,sheen:K,sheenColorMap:z,sheenRoughnessMap:L,specularMap:O,specularColorMap:k,specularIntensityMap:X,transmission:ct,transmissionMap:D,thicknessMap:et,gradientMap:dt,opaque:E.transparent===!1&&E.blending===hs&&E.alphaToCoverage===!1,alphaMap:bt,alphaTest:ft,alphaHash:at,combine:E.combine,mapUv:Wt&&_(E.map.channel),aoMapUv:lt&&_(E.aoMap.channel),lightMapUv:ot&&_(E.lightMap.channel),bumpMapUv:st&&_(E.bumpMap.channel),normalMapUv:Q&&_(E.normalMap.channel),displacementMapUv:mt&&_(E.displacementMap.channel),emissiveMapUv:ht&&_(E.emissiveMap.channel),metalnessMapUv:xt&&_(E.metalnessMap.channel),roughnessMapUv:Tt&&_(E.roughnessMap.channel),anisotropyMapUv:tt&&_(E.anisotropyMap.channel),clearcoatMapUv:It&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:gt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:I&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:F&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:z&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:L&&_(E.sheenRoughnessMap.channel),specularMapUv:O&&_(E.specularMap.channel),specularColorMapUv:k&&_(E.specularColorMap.channel),specularIntensityMapUv:X&&_(E.specularIntensityMap.channel),transmissionMapUv:D&&_(E.transmissionMap.channel),thicknessMapUv:et&&_(E.thicknessMap.channel),alphaMapUv:bt&&_(E.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Q||kt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!q.attributes.uv&&(Wt||bt),fog:!!J,useFog:E.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:H.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:zt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xt,decodeVideoTexture:Wt&&E.map.isVideoTexture===!0&&oe.getTransfer(E.map.colorSpace)===le,decodeVideoTextureEmissive:ht&&E.emissiveMap.isVideoTexture===!0&&oe.getTransfer(E.emissiveMap.colorSpace)===le,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===De,flipSided:E.side===Ze,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Nt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&E.extensions.multiDraw===!0||At)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function m(E){const y=[];if(E.shaderID?y.push(E.shaderID):(y.push(E.customVertexShaderID),y.push(E.customFragmentShaderID)),E.defines!==void 0)for(const C in E.defines)y.push(C),y.push(E.defines[C]);return E.isRawShaderMaterial===!1&&(S(y,E),x(y,E),y.push(i.outputColorSpace)),y.push(E.customProgramCacheKey),y.join()}function S(E,y){E.push(y.precision),E.push(y.outputColorSpace),E.push(y.envMapMode),E.push(y.envMapCubeUVHeight),E.push(y.mapUv),E.push(y.alphaMapUv),E.push(y.lightMapUv),E.push(y.aoMapUv),E.push(y.bumpMapUv),E.push(y.normalMapUv),E.push(y.displacementMapUv),E.push(y.emissiveMapUv),E.push(y.metalnessMapUv),E.push(y.roughnessMapUv),E.push(y.anisotropyMapUv),E.push(y.clearcoatMapUv),E.push(y.clearcoatNormalMapUv),E.push(y.clearcoatRoughnessMapUv),E.push(y.iridescenceMapUv),E.push(y.iridescenceThicknessMapUv),E.push(y.sheenColorMapUv),E.push(y.sheenRoughnessMapUv),E.push(y.specularMapUv),E.push(y.specularColorMapUv),E.push(y.specularIntensityMapUv),E.push(y.transmissionMapUv),E.push(y.thicknessMapUv),E.push(y.combine),E.push(y.fogExp2),E.push(y.sizeAttenuation),E.push(y.morphTargetsCount),E.push(y.morphAttributeCount),E.push(y.numDirLights),E.push(y.numPointLights),E.push(y.numSpotLights),E.push(y.numSpotLightMaps),E.push(y.numHemiLights),E.push(y.numRectAreaLights),E.push(y.numDirLightShadows),E.push(y.numPointLightShadows),E.push(y.numSpotLightShadows),E.push(y.numSpotLightShadowsWithMaps),E.push(y.numLightProbes),E.push(y.shadowMapType),E.push(y.toneMapping),E.push(y.numClippingPlanes),E.push(y.numClipIntersection),E.push(y.depthPacking)}function x(E,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),E.push(a.mask)}function v(E){const y=g[E.type];let C;if(y){const B=Dn[y];C=zc.clone(B.uniforms)}else C=E.uniforms;return C}function w(E,y){let C;for(let B=0,H=h.length;B<H;B++){const J=h[B];if(J.cacheKey===y){C=J,++C.usedTimes;break}}return C===void 0&&(C=new U1(i,y,E,r),h.push(C)),C}function A(E){if(--E.usedTimes===0){const y=h.indexOf(E);h[y]=h[h.length-1],h.pop(),E.destroy()}}function P(E){c.remove(E)}function T(){c.dispose()}return{getParameters:f,getProgramCacheKey:m,getUniforms:v,acquireProgram:w,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:T}}function z1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function k1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Eh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function bh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,p,g,_,f){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:f},i[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=f),t++,m}function a(u,d,p,g,_,f){const m=o(u,d,p,g,_,f);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):e.push(m)}function c(u,d,p,g,_,f){const m=o(u,d,p,g,_,f);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,d){e.length>1&&e.sort(u||k1),n.length>1&&n.sort(d||Eh),s.length>1&&s.sort(d||Eh)}function h(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function H1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new bh,i.set(n,[o])):s>=r.length?(o=new bh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function V1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Pt};break;case"SpotLight":e={position:new N,direction:new N,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function G1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let W1=0;function X1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function q1(i){const t=new V1,e=G1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const s=new N,r=new ie,o=new ie;function a(l){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,g=0,_=0,f=0,m=0,S=0,x=0,v=0,w=0,A=0,P=0;l.sort(X1);for(let E=0,y=l.length;E<y;E++){const C=l[E],B=C.color,H=C.intensity,J=C.distance,q=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=B.r*H,u+=B.g*H,d+=B.b*H;else if(C.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(C.sh.coefficients[Y],H);P++}else if(C.isDirectionalLight){const Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const it=C.shadow,j=e.get(C);j.shadowIntensity=it.intensity,j.shadowBias=it.bias,j.shadowNormalBias=it.normalBias,j.shadowRadius=it.radius,j.shadowMapSize=it.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=C.shadow.matrix,S++}n.directional[p]=Y,p++}else if(C.isSpotLight){const Y=t.get(C);Y.position.setFromMatrixPosition(C.matrixWorld),Y.color.copy(B).multiplyScalar(H),Y.distance=J,Y.coneCos=Math.cos(C.angle),Y.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Y.decay=C.decay,n.spot[_]=Y;const it=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,it.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[_]=it.matrix,C.castShadow){const j=e.get(C);j.shadowIntensity=it.intensity,j.shadowBias=it.bias,j.shadowNormalBias=it.normalBias,j.shadowRadius=it.radius,j.shadowMapSize=it.mapSize,n.spotShadow[_]=j,n.spotShadowMap[_]=q,v++}_++}else if(C.isRectAreaLight){const Y=t.get(C);Y.color.copy(B).multiplyScalar(H),Y.halfWidth.set(C.width*.5,0,0),Y.halfHeight.set(0,C.height*.5,0),n.rectArea[f]=Y,f++}else if(C.isPointLight){const Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),Y.distance=C.distance,Y.decay=C.decay,C.castShadow){const it=C.shadow,j=e.get(C);j.shadowIntensity=it.intensity,j.shadowBias=it.bias,j.shadowNormalBias=it.normalBias,j.shadowRadius=it.radius,j.shadowMapSize=it.mapSize,j.shadowCameraNear=it.camera.near,j.shadowCameraFar=it.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=C.shadow.matrix,x++}n.point[g]=Y,g++}else if(C.isHemisphereLight){const Y=t.get(C);Y.skyColor.copy(C.color).multiplyScalar(H),Y.groundColor.copy(C.groundColor).multiplyScalar(H),n.hemi[m]=Y,m++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const T=n.hash;(T.directionalLength!==p||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==f||T.hemiLength!==m||T.numDirectionalShadows!==S||T.numPointShadows!==x||T.numSpotShadows!==v||T.numSpotMaps!==w||T.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=f,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=P,T.directionalLength=p,T.pointLength=g,T.spotLength=_,T.rectAreaLength=f,T.hemiLength=m,T.numDirectionalShadows=S,T.numPointShadows=x,T.numSpotShadows=v,T.numSpotMaps=w,T.numLightProbes=P,n.version=W1++)}function c(l,h){let u=0,d=0,p=0,g=0,_=0;const f=h.matrixWorldInverse;for(let m=0,S=l.length;m<S;m++){const x=l[m];if(x.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(f),u++}else if(x.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(f),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(f),p++}else if(x.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(f),o.identity(),r.copy(x.matrixWorld),r.premultiply(f),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(f),d++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(f),_++}}}return{setup:a,setupView:c,state:n}}function wh(i){const t=new q1(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Y1(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new wh(i),t.set(s,[a])):r>=o.length?(a=new wh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const J1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z1=`uniform sampler2D shadow_pass;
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
}`;function $1(i,t,e){let n=new kc;const s=new Mt,r=new Mt,o=new be,a=new xp({depthPacking:Bf}),c=new Mp,l={},h=e.maxTextureSize,u={[ui]:Ze,[Ze]:ui,[De]:De},d=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:J1,fragmentShader:Z1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new de;g.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Qt(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cc;let m=this.type;this.render=function(A,P,T){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;const E=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),B=i.state;B.setBlending(li),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const H=m!==Zn&&this.type===Zn,J=m===Zn&&this.type!==Zn;for(let q=0,Y=A.length;q<Y;q++){const it=A[q],j=it.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);const ut=j.getFrameExtents();if(s.multiply(ut),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ut.x),s.x=r.x*ut.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ut.y),s.y=r.y*ut.y,j.mapSize.y=r.y)),j.map===null||H===!0||J===!0){const _t=this.type!==Zn?{minFilter:an,magFilter:an}:{};j.map!==null&&j.map.dispose(),j.map=new Ni(s.x,s.y,_t),j.map.texture.name=it.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();const vt=j.getViewportCount();for(let _t=0;_t<vt;_t++){const zt=j.getViewport(_t);o.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),B.viewport(o),j.updateMatrices(it,_t),n=j.getFrustum(),v(P,T,j.camera,it,this.type)}j.isPointLightShadow!==!0&&this.type===Zn&&S(j,T),j.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(E,y,C)};function S(A,P){const T=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ni(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(P,null,T,d,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(P,null,T,p,_,null)}function x(A,P,T,E){let y=null;const C=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)y=C;else if(y=T.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const B=y.uuid,H=P.uuid;let J=l[B];J===void 0&&(J={},l[B]=J);let q=J[H];q===void 0&&(q=y.clone(),J[H]=q,P.addEventListener("dispose",w)),y=q}if(y.visible=P.visible,y.wireframe=P.wireframe,E===Zn?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:u[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,T.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const B=i.properties.get(y);B.light=T}return y}function v(A,P,T,E,y){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Zn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);const H=t.update(A),J=A.material;if(Array.isArray(J)){const q=H.groups;for(let Y=0,it=q.length;Y<it;Y++){const j=q[Y],ut=J[j.materialIndex];if(ut&&ut.visible){const vt=x(A,ut,E,y);A.onBeforeShadow(i,A,P,T,H,vt,j),i.renderBufferDirect(T,null,H,vt,A,j),A.onAfterShadow(i,A,P,T,H,vt,j)}}}else if(J.visible){const q=x(A,J,E,y);A.onBeforeShadow(i,A,P,T,H,q,null),i.renderBufferDirect(T,null,H,q,A,null),A.onAfterShadow(i,A,P,T,H,q,null)}}const B=A.children;for(let H=0,J=B.length;H<J;H++)v(B[H],P,T,E,y)}function w(A){A.target.removeEventListener("dispose",w);for(const T in l){const E=l[T],y=A.target.uuid;y in E&&(E[y].dispose(),delete E[y])}}}const K1={[Ia]:Ua,[Na]:Ba,[Fa]:za,[ps]:Oa,[Ua]:Ia,[Ba]:Na,[za]:Fa,[Oa]:ps};function j1(i,t){function e(){let D=!1;const et=new be;let dt=null;const bt=new be(0,0,0,0);return{setMask:function(ft){dt!==ft&&!D&&(i.colorMask(ft,ft,ft,ft),dt=ft)},setLocked:function(ft){D=ft},setClear:function(ft,at,Nt,Xt,ue){ue===!0&&(ft*=Xt,at*=Xt,Nt*=Xt),et.set(ft,at,Nt,Xt),bt.equals(et)===!1&&(i.clearColor(ft,at,Nt,Xt),bt.copy(et))},reset:function(){D=!1,dt=null,bt.set(-1,0,0,0)}}}function n(){let D=!1,et=!1,dt=null,bt=null,ft=null;return{setReversed:function(at){if(et!==at){const Nt=t.get("EXT_clip_control");at?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),et=at;const Xt=ft;ft=null,this.setClear(Xt)}},getReversed:function(){return et},setTest:function(at){at?rt(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(at){dt!==at&&!D&&(i.depthMask(at),dt=at)},setFunc:function(at){if(et&&(at=K1[at]),bt!==at){switch(at){case Ia:i.depthFunc(i.NEVER);break;case Ua:i.depthFunc(i.ALWAYS);break;case Na:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case Fa:i.depthFunc(i.EQUAL);break;case Oa:i.depthFunc(i.GEQUAL);break;case Ba:i.depthFunc(i.GREATER);break;case za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=at}},setLocked:function(at){D=at},setClear:function(at){ft!==at&&(et&&(at=1-at),i.clearDepth(at),ft=at)},reset:function(){D=!1,dt=null,bt=null,ft=null,et=!1}}}function s(){let D=!1,et=null,dt=null,bt=null,ft=null,at=null,Nt=null,Xt=null,ue=null;return{setTest:function(ae){D||(ae?rt(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(ae){et!==ae&&!D&&(i.stencilMask(ae),et=ae)},setFunc:function(ae,Gn,Pn){(dt!==ae||bt!==Gn||ft!==Pn)&&(i.stencilFunc(ae,Gn,Pn),dt=ae,bt=Gn,ft=Pn)},setOp:function(ae,Gn,Pn){(at!==ae||Nt!==Gn||Xt!==Pn)&&(i.stencilOp(ae,Gn,Pn),at=ae,Nt=Gn,Xt=Pn)},setLocked:function(ae){D=ae},setClear:function(ae){ue!==ae&&(i.clearStencil(ae),ue=ae)},reset:function(){D=!1,et=null,dt=null,bt=null,ft=null,at=null,Nt=null,Xt=null,ue=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,_=!1,f=null,m=null,S=null,x=null,v=null,w=null,A=null,P=new Pt(0,0,0),T=0,E=!1,y=null,C=null,B=null,H=null,J=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,it=0;const j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(j)[1]),Y=it>=1):j.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Y=it>=2);let ut=null,vt={};const _t=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),Ft=new be().fromArray(_t),te=new be().fromArray(zt);function qt(D,et,dt,bt){const ft=new Uint8Array(4),at=i.createTexture();i.bindTexture(D,at),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<dt;Nt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(et+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return at}const nt={};nt[i.TEXTURE_2D]=qt(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),o.setFunc(ps),st(!1),Q(_l),rt(i.CULL_FACE),lt(li);function rt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function St(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function wt(D,et){return u[D]!==et?(i.bindFramebuffer(D,et),u[D]=et,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=et),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=et),!0):!1}function At(D,et){let dt=p,bt=!1;if(D){dt=d.get(et),dt===void 0&&(dt=[],d.set(et,dt));const ft=D.textures;if(dt.length!==ft.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let at=0,Nt=ft.length;at<Nt;at++)dt[at]=i.COLOR_ATTACHMENT0+at;dt.length=ft.length,bt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,bt=!0);bt&&i.drawBuffers(dt)}function Wt(D){return g!==D?(i.useProgram(D),g=D,!0):!1}const $t={[wi]:i.FUNC_ADD,[hf]:i.FUNC_SUBTRACT,[uf]:i.FUNC_REVERSE_SUBTRACT};$t[ff]=i.MIN,$t[df]=i.MAX;const U={[pf]:i.ZERO,[mf]:i.ONE,[gf]:i.SRC_COLOR,[La]:i.SRC_ALPHA,[Sf]:i.SRC_ALPHA_SATURATE,[Mf]:i.DST_COLOR,[vf]:i.DST_ALPHA,[_f]:i.ONE_MINUS_SRC_COLOR,[Da]:i.ONE_MINUS_SRC_ALPHA,[yf]:i.ONE_MINUS_DST_COLOR,[xf]:i.ONE_MINUS_DST_ALPHA,[Ef]:i.CONSTANT_COLOR,[bf]:i.ONE_MINUS_CONSTANT_COLOR,[wf]:i.CONSTANT_ALPHA,[Tf]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(D,et,dt,bt,ft,at,Nt,Xt,ue,ae){if(D===li){_===!0&&(St(i.BLEND),_=!1);return}if(_===!1&&(rt(i.BLEND),_=!0),D!==lf){if(D!==f||ae!==E){if((m!==wi||v!==wi)&&(i.blendEquation(i.FUNC_ADD),m=wi,v=wi),ae)switch(D){case hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pa:i.blendFunc(i.ONE,i.ONE);break;case vl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}S=null,x=null,w=null,A=null,P.set(0,0,0),T=0,f=D,E=ae}return}ft=ft||et,at=at||dt,Nt=Nt||bt,(et!==m||ft!==v)&&(i.blendEquationSeparate($t[et],$t[ft]),m=et,v=ft),(dt!==S||bt!==x||at!==w||Nt!==A)&&(i.blendFuncSeparate(U[dt],U[bt],U[at],U[Nt]),S=dt,x=bt,w=at,A=Nt),(Xt.equals(P)===!1||ue!==T)&&(i.blendColor(Xt.r,Xt.g,Xt.b,ue),P.copy(Xt),T=ue),f=D,E=!1}function ot(D,et){D.side===De?St(i.CULL_FACE):rt(i.CULL_FACE);let dt=D.side===Ze;et&&(dt=!dt),st(dt),D.blending===hs&&D.transparent===!1?lt(li):lt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);const bt=D.stencilWrite;a.setTest(bt),bt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ht(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(D){y!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),y=D)}function Q(D){D!==of?(rt(i.CULL_FACE),D!==C&&(D===_l?i.cullFace(i.BACK):D===af?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),C=D}function mt(D){D!==B&&(Y&&i.lineWidth(D),B=D)}function ht(D,et,dt){D?(rt(i.POLYGON_OFFSET_FILL),(H!==et||J!==dt)&&(i.polygonOffset(et,dt),H=et,J=dt)):St(i.POLYGON_OFFSET_FILL)}function xt(D){D?rt(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function Tt(D){D===void 0&&(D=i.TEXTURE0+q-1),ut!==D&&(i.activeTexture(D),ut=D)}function kt(D,et,dt){dt===void 0&&(ut===null?dt=i.TEXTURE0+q-1:dt=ut);let bt=vt[dt];bt===void 0&&(bt={type:void 0,texture:void 0},vt[dt]=bt),(bt.type!==D||bt.texture!==et)&&(ut!==dt&&(i.activeTexture(dt),ut=dt),i.bindTexture(D,et||nt[D]),bt.type=D,bt.texture=et)}function R(){const D=vt[ut];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ct(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function It(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function gt(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Lt(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function I(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function F(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function z(D){Ft.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Ft.copy(D))}function L(D){te.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),te.copy(D))}function O(D,et){let dt=l.get(et);dt===void 0&&(dt=new WeakMap,l.set(et,dt));let bt=dt.get(D);bt===void 0&&(bt=i.getUniformBlockIndex(et,D.name),dt.set(D,bt))}function k(D,et){const bt=l.get(et).get(D);c.get(et)!==bt&&(i.uniformBlockBinding(et,bt,D.__bindingPointIndex),c.set(et,bt))}function X(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ut=null,vt={},u={},d=new WeakMap,p=[],g=null,_=!1,f=null,m=null,S=null,x=null,v=null,w=null,A=null,P=new Pt(0,0,0),T=0,E=!1,y=null,C=null,B=null,H=null,J=null,Ft.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:St,bindFramebuffer:wt,drawBuffers:At,useProgram:Wt,setBlending:lt,setMaterial:ot,setFlipSided:st,setCullFace:Q,setLineWidth:mt,setPolygonOffset:ht,setScissorTest:xt,activeTexture:Tt,bindTexture:kt,unbindTexture:R,compressedTexImage2D:M,compressedTexImage3D:G,texImage2D:I,texImage3D:F,updateUBOMapping:O,uniformBlockBinding:k,texStorage2D:gt,texStorage3D:Lt,texSubImage2D:K,texSubImage3D:ct,compressedTexSubImage2D:tt,compressedTexSubImage3D:It,scissor:z,viewport:L,reset:X}}function Q1(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Mt,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return p?new OffscreenCanvas(R,M):mo("canvas")}function _(R,M,G){let K=1;const ct=kt(R);if((ct.width>G||ct.height>G)&&(K=G/Math.max(ct.width,ct.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const tt=Math.floor(K*ct.width),It=Math.floor(K*ct.height);u===void 0&&(u=g(tt,It));const gt=M?g(tt,It):u;return gt.width=tt,gt.height=It,gt.getContext("2d").drawImage(R,0,0,tt,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+tt+"x"+It+")."),gt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),R;return R}function f(R){return R.generateMipmaps}function m(R){i.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(R,M,G,K,ct=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let tt=M;if(M===i.RED&&(G===i.FLOAT&&(tt=i.R32F),G===i.HALF_FLOAT&&(tt=i.R16F),G===i.UNSIGNED_BYTE&&(tt=i.R8)),M===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.R8UI),G===i.UNSIGNED_SHORT&&(tt=i.R16UI),G===i.UNSIGNED_INT&&(tt=i.R32UI),G===i.BYTE&&(tt=i.R8I),G===i.SHORT&&(tt=i.R16I),G===i.INT&&(tt=i.R32I)),M===i.RG&&(G===i.FLOAT&&(tt=i.RG32F),G===i.HALF_FLOAT&&(tt=i.RG16F),G===i.UNSIGNED_BYTE&&(tt=i.RG8)),M===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RG8UI),G===i.UNSIGNED_SHORT&&(tt=i.RG16UI),G===i.UNSIGNED_INT&&(tt=i.RG32UI),G===i.BYTE&&(tt=i.RG8I),G===i.SHORT&&(tt=i.RG16I),G===i.INT&&(tt=i.RG32I)),M===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),G===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),G===i.UNSIGNED_INT&&(tt=i.RGB32UI),G===i.BYTE&&(tt=i.RGB8I),G===i.SHORT&&(tt=i.RGB16I),G===i.INT&&(tt=i.RGB32I)),M===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),G===i.UNSIGNED_INT&&(tt=i.RGBA32UI),G===i.BYTE&&(tt=i.RGBA8I),G===i.SHORT&&(tt=i.RGBA16I),G===i.INT&&(tt=i.RGBA32I)),M===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),M===i.RGBA){const It=ct?fo:oe.getTransfer(K);G===i.FLOAT&&(tt=i.RGBA32F),G===i.HALF_FLOAT&&(tt=i.RGBA16F),G===i.UNSIGNED_BYTE&&(tt=It===le?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function v(R,M){let G;return R?M===null||M===Ui||M===Ks?G=i.DEPTH24_STENCIL8:M===Un?G=i.DEPTH32F_STENCIL8:M===$s&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ui||M===Ks?G=i.DEPTH_COMPONENT24:M===Un?G=i.DEPTH_COMPONENT32F:M===$s&&(G=i.DEPTH_COMPONENT16),G}function w(R,M){return f(R)===!0||R.isFramebufferTexture&&R.minFilter!==an&&R.minFilter!==An?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function A(R){const M=R.target;M.removeEventListener("dispose",A),T(M),M.isVideoTexture&&h.delete(M)}function P(R){const M=R.target;M.removeEventListener("dispose",P),y(M)}function T(R){const M=n.get(R);if(M.__webglInit===void 0)return;const G=R.source,K=d.get(G);if(K){const ct=K[M.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&E(R),Object.keys(K).length===0&&d.delete(G)}n.remove(R)}function E(R){const M=n.get(R);i.deleteTexture(M.__webglTexture);const G=R.source,K=d.get(G);delete K[M.__cacheKey],o.memory.textures--}function y(R){const M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let ct=0;ct<M.__webglFramebuffer[K].length;ct++)i.deleteFramebuffer(M.__webglFramebuffer[K][ct]);else i.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)i.deleteFramebuffer(M.__webglFramebuffer[K]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const G=R.textures;for(let K=0,ct=G.length;K<ct;K++){const tt=n.get(G[K]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(G[K])}n.remove(R)}let C=0;function B(){C=0}function H(){const R=C;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function J(R){const M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function q(R,M){const G=n.get(R);if(R.isVideoTexture&&xt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){const K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(G,R,M);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+M)}function Y(R,M){const G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){nt(G,R,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+M)}function it(R,M){const G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){nt(G,R,M);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+M)}function j(R,M){const G=n.get(R);if(R.version>0&&G.__version!==R.version){rt(G,R,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+M)}const ut={[Zs]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[Ha]:i.MIRRORED_REPEAT},vt={[an]:i.NEAREST,[Ff]:i.NEAREST_MIPMAP_NEAREST,[vr]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[Go]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},_t={[kf]:i.NEVER,[qf]:i.ALWAYS,[Hf]:i.LESS,[Jh]:i.LEQUAL,[Vf]:i.EQUAL,[Xf]:i.GEQUAL,[Gf]:i.GREATER,[Wf]:i.NOTEQUAL};function zt(R,M){if(M.type===Un&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===An||M.magFilter===Go||M.magFilter===vr||M.magFilter===Ci||M.minFilter===An||M.minFilter===Go||M.minFilter===vr||M.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,ut[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ut[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ut[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,vt[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,vt[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,_t[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===an||M.minFilter!==vr&&M.minFilter!==Ci||M.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ft(R,M){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",A));const K=M.source;let ct=d.get(K);ct===void 0&&(ct={},d.set(K,ct));const tt=J(M);if(tt!==R.__cacheKey){ct[tt]===void 0&&(ct[tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ct[tt].usedTimes++;const It=ct[R.__cacheKey];It!==void 0&&(ct[R.__cacheKey].usedTimes--,It.usedTimes===0&&E(M)),R.__cacheKey=tt,R.__webglTexture=ct[tt].texture}return G}function te(R,M,G){return Math.floor(Math.floor(R/G)/M)}function qt(R,M,G,K){const tt=R.updateRanges;if(tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,G,K,M.data);else{tt.sort((F,z)=>F.start-z.start);let It=0;for(let F=1;F<tt.length;F++){const z=tt[It],L=tt[F],O=z.start+z.count,k=te(L.start,M.width,4),X=te(z.start,M.width,4);L.start<=O+1&&k===X&&te(L.start+L.count-1,M.width,4)===k?z.count=Math.max(z.count,L.start+L.count-z.start):(++It,tt[It]=L)}tt.length=It+1;const gt=i.getParameter(i.UNPACK_ROW_LENGTH),Lt=i.getParameter(i.UNPACK_SKIP_PIXELS),I=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let F=0,z=tt.length;F<z;F++){const L=tt[F],O=Math.floor(L.start/4),k=Math.ceil(L.count/4),X=O%M.width,D=Math.floor(O/M.width),et=k,dt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,X),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),e.texSubImage2D(i.TEXTURE_2D,0,X,D,et,dt,G,K,M.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,gt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,I)}}function nt(R,M,G){let K=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(K=i.TEXTURE_3D);const ct=Ft(R,M),tt=M.source;e.bindTexture(K,R.__webglTexture,i.TEXTURE0+G);const It=n.get(tt);if(tt.version!==It.__version||ct===!0){e.activeTexture(i.TEXTURE0+G);const gt=oe.getPrimaries(oe.workingColorSpace),Lt=M.colorSpace===ai?null:oe.getPrimaries(M.colorSpace),I=M.colorSpace===ai||gt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,I);let F=_(M.image,!1,s.maxTextureSize);F=Tt(M,F);const z=r.convert(M.format,M.colorSpace),L=r.convert(M.type);let O=x(M.internalFormat,z,L,M.colorSpace,M.isVideoTexture);zt(K,M);let k;const X=M.mipmaps,D=M.isVideoTexture!==!0,et=It.__version===void 0||ct===!0,dt=tt.dataReady,bt=w(M,F);if(M.isDepthTexture)O=v(M.format===Qs,M.type),et&&(D?e.texStorage2D(i.TEXTURE_2D,1,O,F.width,F.height):e.texImage2D(i.TEXTURE_2D,0,O,F.width,F.height,0,z,L,null));else if(M.isDataTexture)if(X.length>0){D&&et&&e.texStorage2D(i.TEXTURE_2D,bt,O,X[0].width,X[0].height);for(let ft=0,at=X.length;ft<at;ft++)k=X[ft],D?dt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,k.width,k.height,z,L,k.data):e.texImage2D(i.TEXTURE_2D,ft,O,k.width,k.height,0,z,L,k.data);M.generateMipmaps=!1}else D?(et&&e.texStorage2D(i.TEXTURE_2D,bt,O,F.width,F.height),dt&&qt(M,F,z,L)):e.texImage2D(i.TEXTURE_2D,0,O,F.width,F.height,0,z,L,F.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){D&&et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,O,X[0].width,X[0].height,F.depth);for(let ft=0,at=X.length;ft<at;ft++)if(k=X[ft],M.format!==Rn)if(z!==null)if(D){if(dt)if(M.layerUpdates.size>0){const Nt=eh(k.width,k.height,M.format,M.type);for(const Xt of M.layerUpdates){const ue=k.data.subarray(Xt*Nt/k.data.BYTES_PER_ELEMENT,(Xt+1)*Nt/k.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Xt,k.width,k.height,1,z,ue)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,k.width,k.height,F.depth,z,k.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,O,k.width,k.height,F.depth,0,k.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,k.width,k.height,F.depth,z,L,k.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,O,k.width,k.height,F.depth,0,z,L,k.data)}else{D&&et&&e.texStorage2D(i.TEXTURE_2D,bt,O,X[0].width,X[0].height);for(let ft=0,at=X.length;ft<at;ft++)k=X[ft],M.format!==Rn?z!==null?D?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,k.width,k.height,z,k.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,O,k.width,k.height,0,k.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?dt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,k.width,k.height,z,L,k.data):e.texImage2D(i.TEXTURE_2D,ft,O,k.width,k.height,0,z,L,k.data)}else if(M.isDataArrayTexture)if(D){if(et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,O,F.width,F.height,F.depth),dt)if(M.layerUpdates.size>0){const ft=eh(F.width,F.height,M.format,M.type);for(const at of M.layerUpdates){const Nt=F.data.subarray(at*ft/F.data.BYTES_PER_ELEMENT,(at+1)*ft/F.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,F.width,F.height,1,z,L,Nt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,z,L,F.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,O,F.width,F.height,F.depth,0,z,L,F.data);else if(M.isData3DTexture)D?(et&&e.texStorage3D(i.TEXTURE_3D,bt,O,F.width,F.height,F.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,z,L,F.data)):e.texImage3D(i.TEXTURE_3D,0,O,F.width,F.height,F.depth,0,z,L,F.data);else if(M.isFramebufferTexture){if(et)if(D)e.texStorage2D(i.TEXTURE_2D,bt,O,F.width,F.height);else{let ft=F.width,at=F.height;for(let Nt=0;Nt<bt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,O,ft,at,0,z,L,null),ft>>=1,at>>=1}}else if(X.length>0){if(D&&et){const ft=kt(X[0]);e.texStorage2D(i.TEXTURE_2D,bt,O,ft.width,ft.height)}for(let ft=0,at=X.length;ft<at;ft++)k=X[ft],D?dt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,z,L,k):e.texImage2D(i.TEXTURE_2D,ft,O,z,L,k);M.generateMipmaps=!1}else if(D){if(et){const ft=kt(F);e.texStorage2D(i.TEXTURE_2D,bt,O,ft.width,ft.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,z,L,F)}else e.texImage2D(i.TEXTURE_2D,0,O,z,L,F);f(M)&&m(K),It.__version=tt.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function rt(R,M,G){if(M.image.length!==6)return;const K=Ft(R,M),ct=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);const tt=n.get(ct);if(ct.version!==tt.__version||K===!0){e.activeTexture(i.TEXTURE0+G);const It=oe.getPrimaries(oe.workingColorSpace),gt=M.colorSpace===ai?null:oe.getPrimaries(M.colorSpace),Lt=M.colorSpace===ai||It===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);const I=M.isCompressedTexture||M.image[0].isCompressedTexture,F=M.image[0]&&M.image[0].isDataTexture,z=[];for(let at=0;at<6;at++)!I&&!F?z[at]=_(M.image[at],!0,s.maxCubemapSize):z[at]=F?M.image[at].image:M.image[at],z[at]=Tt(M,z[at]);const L=z[0],O=r.convert(M.format,M.colorSpace),k=r.convert(M.type),X=x(M.internalFormat,O,k,M.colorSpace),D=M.isVideoTexture!==!0,et=tt.__version===void 0||K===!0,dt=ct.dataReady;let bt=w(M,L);zt(i.TEXTURE_CUBE_MAP,M);let ft;if(I){D&&et&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,X,L.width,L.height);for(let at=0;at<6;at++){ft=z[at].mipmaps;for(let Nt=0;Nt<ft.length;Nt++){const Xt=ft[Nt];M.format!==Rn?O!==null?D?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Nt,0,0,Xt.width,Xt.height,O,Xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Nt,X,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Nt,0,0,Xt.width,Xt.height,O,k,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Nt,X,Xt.width,Xt.height,0,O,k,Xt.data)}}}else{if(ft=M.mipmaps,D&&et){ft.length>0&&bt++;const at=kt(z[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,X,at.width,at.height)}for(let at=0;at<6;at++)if(F){D?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,z[at].width,z[at].height,O,k,z[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,X,z[at].width,z[at].height,0,O,k,z[at].data);for(let Nt=0;Nt<ft.length;Nt++){const ue=ft[Nt].image[at].image;D?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Nt+1,0,0,ue.width,ue.height,O,k,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Nt+1,X,ue.width,ue.height,0,O,k,ue.data)}}else{D?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,O,k,z[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,X,O,k,z[at]);for(let Nt=0;Nt<ft.length;Nt++){const Xt=ft[Nt];D?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Nt+1,0,0,O,k,Xt.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Nt+1,X,O,k,Xt.image[at])}}}f(M)&&m(i.TEXTURE_CUBE_MAP),tt.__version=ct.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function St(R,M,G,K,ct,tt){const It=r.convert(G.format,G.colorSpace),gt=r.convert(G.type),Lt=x(G.internalFormat,It,gt,G.colorSpace),I=n.get(M),F=n.get(G);if(F.__renderTarget=M,!I.__hasExternalTextures){const z=Math.max(1,M.width>>tt),L=Math.max(1,M.height>>tt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,tt,Lt,z,L,M.depth,0,It,gt,null):e.texImage2D(ct,tt,Lt,z,L,0,It,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ht(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ct,F.__webglTexture,0,mt(M)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ct,F.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(R,M,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){const K=M.depthTexture,ct=K&&K.isDepthTexture?K.type:null,tt=v(M.stencilBuffer,ct),It=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=mt(M);ht(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,tt,M.width,M.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,tt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,tt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,R)}else{const K=M.textures;for(let ct=0;ct<K.length;ct++){const tt=K[ct],It=r.convert(tt.format,tt.colorSpace),gt=r.convert(tt.type),Lt=x(tt.internalFormat,It,gt,tt.colorSpace),I=mt(M);G&&ht(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,I,Lt,M.width,M.height):ht(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I,Lt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(M.depthTexture);K.__renderTarget=M,(!K.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),q(M.depthTexture,0);const ct=K.__webglTexture,tt=mt(M);if(M.depthTexture.format===js)ht(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(M.depthTexture.format===Qs)ht(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function Wt(R){const M=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){const K=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),K){const ct=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,K.removeEventListener("dispose",ct)};K.addEventListener("dispose",ct),M.__depthDisposeCallback=ct}M.__boundDepthTexture=K}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const K=R.texture.mipmaps;K&&K.length>0?At(M.__webglFramebuffer[0],R):At(M.__webglFramebuffer,R)}else if(G){M.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[K]),M.__webglDepthbuffer[K]===void 0)M.__webglDepthbuffer[K]=i.createRenderbuffer(),wt(M.__webglDepthbuffer[K],R,!1);else{const ct=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=M.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,tt)}}else{const K=R.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),wt(M.__webglDepthbuffer,R,!1);else{const ct=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,tt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(R,M,G){const K=n.get(R);M!==void 0&&St(K.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Wt(R)}function U(R){const M=R.texture,G=n.get(R),K=n.get(M);R.addEventListener("dispose",P);const ct=R.textures,tt=R.isWebGLCubeRenderTarget===!0,It=ct.length>1;if(It||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=M.version,o.memory.textures++),tt){G.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer[gt]=[];for(let Lt=0;Lt<M.mipmaps.length;Lt++)G.__webglFramebuffer[gt][Lt]=i.createFramebuffer()}else G.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer=[];for(let gt=0;gt<M.mipmaps.length;gt++)G.__webglFramebuffer[gt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(It)for(let gt=0,Lt=ct.length;gt<Lt;gt++){const I=n.get(ct[gt]);I.__webglTexture===void 0&&(I.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ht(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let gt=0;gt<ct.length;gt++){const Lt=ct[gt];G.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[gt]);const I=r.convert(Lt.format,Lt.colorSpace),F=r.convert(Lt.type),z=x(Lt.internalFormat,I,F,Lt.colorSpace,R.isXRRenderTarget===!0),L=mt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,L,z,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,G.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),wt(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),zt(i.TEXTURE_CUBE_MAP,M);for(let gt=0;gt<6;gt++)if(M.mipmaps&&M.mipmaps.length>0)for(let Lt=0;Lt<M.mipmaps.length;Lt++)St(G.__webglFramebuffer[gt][Lt],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Lt);else St(G.__webglFramebuffer[gt],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);f(M)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let gt=0,Lt=ct.length;gt<Lt;gt++){const I=ct[gt],F=n.get(I);let z=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(z=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,F.__webglTexture),zt(z,I),St(G.__webglFramebuffer,R,I,i.COLOR_ATTACHMENT0+gt,z,0),f(I)&&m(z)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(gt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,K.__webglTexture),zt(gt,M),M.mipmaps&&M.mipmaps.length>0)for(let Lt=0;Lt<M.mipmaps.length;Lt++)St(G.__webglFramebuffer[Lt],R,M,i.COLOR_ATTACHMENT0,gt,Lt);else St(G.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,gt,0);f(M)&&m(gt),e.unbindTexture()}R.depthBuffer&&Wt(R)}function lt(R){const M=R.textures;for(let G=0,K=M.length;G<K;G++){const ct=M[G];if(f(ct)){const tt=S(R),It=n.get(ct).__webglTexture;e.bindTexture(tt,It),m(tt),e.unbindTexture()}}}const ot=[],st=[];function Q(R){if(R.samples>0){if(ht(R)===!1){const M=R.textures,G=R.width,K=R.height;let ct=i.COLOR_BUFFER_BIT;const tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(R),gt=M.length>1;if(gt)for(let I=0;I<M.length;I++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);const Lt=R.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let I=0;I<M.length;I++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[I]);const F=n.get(M[I]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,G,K,0,0,G,K,ct,i.NEAREST),c===!0&&(ot.length=0,st.length=0,ot.push(i.COLOR_ATTACHMENT0+I),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ot.push(tt),st.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,st)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let I=0;I<M.length;I++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.RENDERBUFFER,It.__webglColorRenderbuffer[I]);const F=n.get(M[I]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.TEXTURE_2D,F,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function mt(R){return Math.min(s.maxSamples,R.samples)}function ht(R){const M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function xt(R){const M=o.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Tt(R,M){const G=R.colorSpace,K=R.format,ct=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==_s&&G!==ai&&(oe.getTransfer(G)===le?(K!==Rn||ct!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),M}function kt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=B,this.setTexture2D=q,this.setTexture2DArray=Y,this.setTexture3D=it,this.setTextureCube=j,this.rebindTextures=$t,this.setupRenderTarget=U,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=ht}function t_(i,t){function e(n,s=ai){let r;const o=oe.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===Lc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hh)return i.BYTE;if(n===Vh)return i.SHORT;if(n===$s)return i.UNSIGNED_SHORT;if(n===Pc)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===lr)return i.HALF_FLOAT;if(n===Xh)return i.ALPHA;if(n===qh)return i.RGB;if(n===Rn)return i.RGBA;if(n===js)return i.DEPTH_COMPONENT;if(n===Qs)return i.DEPTH_STENCIL;if(n===Po)return i.RED;if(n===Ic)return i.RED_INTEGER;if(n===Yh)return i.RG;if(n===Uc)return i.RG_INTEGER;if(n===Nc)return i.RGBA_INTEGER;if(n===eo||n===no||n===io||n===so)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Va||n===Ga||n===Wa||n===Xa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qa||n===Ya||n===Ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qa||n===Ya)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ja)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Za||n===$a||n===Ka||n===ja||n===Qa||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Za)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$a)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ka)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ja)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ec)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ic)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ac)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lc||n===hc||n===uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===lc)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fc||n===dc||n===pc||n===mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const e_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n_=`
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

}`;class i_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new cu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Qe({vertexShader:e_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class s_ extends bs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",f=new i_,m={},S=e.getContextAttributes();let x=null,v=null;const w=[],A=[],P=new Mt;let T=null;const E=new je;E.viewport=new be;const y=new je;y.viewport=new be;const C=[E,y],B=new wp;let H=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let rt=w[nt];return rt===void 0&&(rt=new ha,w[nt]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(nt){let rt=w[nt];return rt===void 0&&(rt=new ha,w[nt]=rt),rt.getGripSpace()},this.getHand=function(nt){let rt=w[nt];return rt===void 0&&(rt=new ha,w[nt]=rt),rt.getHandSpace()};function q(nt){const rt=A.indexOf(nt.inputSource);if(rt===-1)return;const St=w[rt];St!==void 0&&(St.update(nt.inputSource,nt.frame,l||o),St.dispatchEvent({type:nt.type,data:nt.inputSource}))}function Y(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",it);for(let nt=0;nt<w.length;nt++){const rt=A[nt];rt!==null&&(A[nt]=null,w[nt].disconnect(rt))}H=null,J=null,f.reset();for(const nt in m)delete m[nt];t.setRenderTarget(x),p=null,d=null,u=null,s=null,v=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(nt){l=nt},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",it),S.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(P),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,wt=null,At=null;S.depth&&(At=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=S.stencil?Qs:js,wt=S.stencil?Ks:Ui);const Wt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Wt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Ni(d.textureWidth,d.textureHeight,{format:Rn,type:kn,depthTexture:new au(d.textureWidth,d.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const St={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Ni(p.framebufferWidth,p.framebufferHeight,{format:Rn,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function it(nt){for(let rt=0;rt<nt.removed.length;rt++){const St=nt.removed[rt],wt=A.indexOf(St);wt>=0&&(A[wt]=null,w[wt].disconnect(St))}for(let rt=0;rt<nt.added.length;rt++){const St=nt.added[rt];let wt=A.indexOf(St);if(wt===-1){for(let Wt=0;Wt<w.length;Wt++)if(Wt>=A.length){A.push(St),wt=Wt;break}else if(A[Wt]===null){A[Wt]=St,wt=Wt;break}if(wt===-1)break}const At=w[wt];At&&At.connect(St)}}const j=new N,ut=new N;function vt(nt,rt,St){j.setFromMatrixPosition(rt.matrixWorld),ut.setFromMatrixPosition(St.matrixWorld);const wt=j.distanceTo(ut),At=rt.projectionMatrix.elements,Wt=St.projectionMatrix.elements,$t=At[14]/(At[10]-1),U=At[14]/(At[10]+1),lt=(At[9]+1)/At[5],ot=(At[9]-1)/At[5],st=(At[8]-1)/At[0],Q=(Wt[8]+1)/Wt[0],mt=$t*st,ht=$t*Q,xt=wt/(-st+Q),Tt=xt*-st;if(rt.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Tt),nt.translateZ(xt),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),At[10]===-1)nt.projectionMatrix.copy(rt.projectionMatrix),nt.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const kt=$t+xt,R=U+xt,M=mt-Tt,G=ht+(wt-Tt),K=lt*U/R*kt,ct=ot*U/R*kt;nt.projectionMatrix.makePerspective(M,G,K,ct,kt,R),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function _t(nt,rt){rt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(rt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let rt=nt.near,St=nt.far;f.texture!==null&&(f.depthNear>0&&(rt=f.depthNear),f.depthFar>0&&(St=f.depthFar)),B.near=y.near=E.near=rt,B.far=y.far=E.far=St,(H!==B.near||J!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),H=B.near,J=B.far),B.layers.mask=nt.layers.mask|6,E.layers.mask=B.layers.mask&3,y.layers.mask=B.layers.mask&5;const wt=nt.parent,At=B.cameras;_t(B,wt);for(let Wt=0;Wt<At.length;Wt++)_t(At[Wt],wt);At.length===2?vt(B,E,y):B.projectionMatrix.copy(E.projectionMatrix),zt(nt,B,wt)};function zt(nt,rt,St){St===null?nt.matrix.copy(rt.matrixWorld):(nt.matrix.copy(St.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(rt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(rt.projectionMatrix),nt.projectionMatrixInverse.copy(rt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=vs*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(nt){c=nt,d!==null&&(d.fixedFoveation=nt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=nt)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(B)},this.getCameraTexture=function(nt){return m[nt]};let Ft=null;function te(nt,rt){if(h=rt.getViewerPose(l||o),g=rt,h!==null){const St=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let wt=!1;St.length!==B.cameras.length&&(B.cameras.length=0,wt=!0);for(let U=0;U<St.length;U++){const lt=St[U];let ot=null;if(p!==null)ot=p.getViewport(lt);else{const Q=u.getViewSubImage(d,lt);ot=Q.viewport,U===0&&(t.setRenderTargetTextures(v,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(v))}let st=C[U];st===void 0&&(st=new je,st.layers.enable(U),st.viewport=new be,C[U]=st),st.matrix.fromArray(lt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(lt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(ot.x,ot.y,ot.width,ot.height),U===0&&(B.matrix.copy(st.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),wt===!0&&B.cameras.push(st)}const At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const U=u.getDepthInformation(St[0]);U&&U.isValid&&U.texture&&f.init(U,s.renderState)}if(At&&At.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let U=0;U<St.length;U++){const lt=St[U].camera;if(lt){let ot=m[lt];ot||(ot=new cu,m[lt]=ot);const st=u.getCameraImage(lt);ot.sourceTexture=st}}}}for(let St=0;St<w.length;St++){const wt=A[St],At=w[St];wt!==null&&At!==void 0&&At.update(wt,rt,l||o)}Ft&&Ft(nt,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}const qt=new Su;qt.setAnimationLoop(te),this.setAnimationLoop=function(nt){Ft=nt},this.dispose=function(){}}}const Si=new mn,r_=new ie;function o_(i,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,eu(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,S,x,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(f,m):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,v)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),_(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?c(f,m,S,x):m.isSpriteMaterial?l(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Ze&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Ze&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const S=t.get(m),x=S.envMap,v=S.envMapRotation;x&&(f.envMap.value=x,Si.copy(v),Si.x*=-1,Si.y*=-1,Si.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),f.envMapRotation.value.setFromMatrix4(r_.makeRotationFromEuler(Si)),f.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function c(f,m,S,x){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*S,f.scale.value=x*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function l(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,S){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ze&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=S.texture,f.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function _(f,m){const S=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(S.matrixWorld),f.nearDistance.value=S.shadow.camera.near,f.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function a_(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,x){const v=x.program;n.uniformBlockBinding(S,v)}function l(S,x){let v=s[S.id];v===void 0&&(g(S),v=h(S),s[S.id]=v,S.addEventListener("dispose",f));const w=x.program;n.updateUBOMapping(S,w);const A=t.render.frame;r[S.id]!==A&&(d(S),r[S.id]=A)}function h(S){const x=u();S.__bindingPointIndex=x;const v=i.createBuffer(),w=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const x=s[S.id],v=S.uniforms,w=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let A=0,P=v.length;A<P;A++){const T=Array.isArray(v[A])?v[A]:[v[A]];for(let E=0,y=T.length;E<y;E++){const C=T[E];if(p(C,A,E,w)===!0){const B=C.__offset,H=Array.isArray(C.value)?C.value:[C.value];let J=0;for(let q=0;q<H.length;q++){const Y=H[q],it=_(Y);typeof Y=="number"||typeof Y=="boolean"?(C.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,B+J,C.__data)):Y.isMatrix3?(C.__data[0]=Y.elements[0],C.__data[1]=Y.elements[1],C.__data[2]=Y.elements[2],C.__data[3]=0,C.__data[4]=Y.elements[3],C.__data[5]=Y.elements[4],C.__data[6]=Y.elements[5],C.__data[7]=0,C.__data[8]=Y.elements[6],C.__data[9]=Y.elements[7],C.__data[10]=Y.elements[8],C.__data[11]=0):(Y.toArray(C.__data,J),J+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,x,v,w){const A=S.value,P=x+"_"+v;if(w[P]===void 0)return typeof A=="number"||typeof A=="boolean"?w[P]=A:w[P]=A.clone(),!0;{const T=w[P];if(typeof A=="number"||typeof A=="boolean"){if(T!==A)return w[P]=A,!0}else if(T.equals(A)===!1)return T.copy(A),!0}return!1}function g(S){const x=S.uniforms;let v=0;const w=16;for(let P=0,T=x.length;P<T;P++){const E=Array.isArray(x[P])?x[P]:[x[P]];for(let y=0,C=E.length;y<C;y++){const B=E[y],H=Array.isArray(B.value)?B.value:[B.value];for(let J=0,q=H.length;J<q;J++){const Y=H[J],it=_(Y),j=v%w,ut=j%it.boundary,vt=j+ut;v+=ut,vt!==0&&w-vt<it.storage&&(v+=w-vt),B.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=it.storage}}}const A=v%w;return A>0&&(v+=w-A),S.__size=v,S.__cache={},this}function _(S){const x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=48,x.storage=48):S.isMatrix4?(x.boundary=64,x.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),x}function f(S){const x=S.target;x.removeEventListener("dispose",f);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(const S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class Au{constructor(t={}){const{canvas:e=hd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),_=new Int32Array(4);let f=null,m=null;const S=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let w=!1;this._outputColorSpace=Pe;let A=0,P=0,T=null,E=-1,y=null;const C=new be,B=new be;let H=null;const J=new Pt(0);let q=0,Y=e.width,it=e.height,j=1,ut=null,vt=null;const _t=new be(0,0,Y,it),zt=new be(0,0,Y,it);let Ft=!1;const te=new kc;let qt=!1,nt=!1;const rt=new ie,St=new N,wt=new be,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function $t(){return T===null?j:1}let U=n;function lt(b,V){return e.getContext(b,V)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Rc}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),U===null){const V="webgl2";if(U=lt(V,b),U===null)throw lt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ot,st,Q,mt,ht,xt,Tt,kt,R,M,G,K,ct,tt,It,gt,Lt,I,F,z,L,O,k,X;function D(){ot=new vg(U),ot.init(),O=new t_(U,ot),st=new ug(U,ot,t,O),Q=new j1(U,ot),st.reversedDepthBuffer&&d&&Q.buffers.depth.setReversed(!0),mt=new yg(U),ht=new z1,xt=new Q1(U,ot,Q,ht,st,O,mt),Tt=new dg(v),kt=new _g(v),R=new Ap(U),k=new lg(U,R),M=new xg(U,R,mt,k),G=new Eg(U,M,R,mt),F=new Sg(U,st,xt),gt=new fg(ht),K=new B1(v,Tt,kt,ot,st,k,gt),ct=new o_(v,ht),tt=new H1,It=new Y1(ot),I=new cg(v,Tt,kt,Q,G,p,c),Lt=new $1(v,G,st),X=new a_(U,mt,st,Q),z=new hg(U,ot,mt),L=new Mg(U,ot,mt),mt.programs=K.programs,v.capabilities=st,v.extensions=ot,v.properties=ht,v.renderLists=tt,v.shadowMap=Lt,v.state=Q,v.info=mt}D();const et=new s_(v,U);this.xr=et,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const b=ot.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ot.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(b){b!==void 0&&(j=b,this.setSize(Y,it,!1))},this.getSize=function(b){return b.set(Y,it)},this.setSize=function(b,V,Z=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=b,it=V,e.width=Math.floor(b*j),e.height=Math.floor(V*j),Z===!0&&(e.style.width=b+"px",e.style.height=V+"px"),this.setViewport(0,0,b,V)},this.getDrawingBufferSize=function(b){return b.set(Y*j,it*j).floor()},this.setDrawingBufferSize=function(b,V,Z){Y=b,it=V,j=Z,e.width=Math.floor(b*Z),e.height=Math.floor(V*Z),this.setViewport(0,0,b,V)},this.getCurrentViewport=function(b){return b.copy(C)},this.getViewport=function(b){return b.copy(_t)},this.setViewport=function(b,V,Z,$){b.isVector4?_t.set(b.x,b.y,b.z,b.w):_t.set(b,V,Z,$),Q.viewport(C.copy(_t).multiplyScalar(j).round())},this.getScissor=function(b){return b.copy(zt)},this.setScissor=function(b,V,Z,$){b.isVector4?zt.set(b.x,b.y,b.z,b.w):zt.set(b,V,Z,$),Q.scissor(B.copy(zt).multiplyScalar(j).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(b){Q.setScissorTest(Ft=b)},this.setOpaqueSort=function(b){ut=b},this.setTransparentSort=function(b){vt=b},this.getClearColor=function(b){return b.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(b=!0,V=!0,Z=!0){let $=0;if(b){let W=!1;if(T!==null){const pt=T.texture.format;W=pt===Nc||pt===Uc||pt===Ic}if(W){const pt=T.texture.type,Et=pt===kn||pt===Ui||pt===$s||pt===Ks||pt===Lc||pt===Dc,Ut=I.getClearColor(),Rt=I.getClearAlpha(),Ht=Ut.r,Vt=Ut.g,Ot=Ut.b;Et?(g[0]=Ht,g[1]=Vt,g[2]=Ot,g[3]=Rt,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=Ht,_[1]=Vt,_[2]=Ot,_[3]=Rt,U.clearBufferiv(U.COLOR,0,_))}else $|=U.COLOR_BUFFER_BIT}V&&($|=U.DEPTH_BUFFER_BIT),Z&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),I.dispose(),tt.dispose(),It.dispose(),ht.dispose(),Tt.dispose(),kt.dispose(),G.dispose(),k.dispose(),X.dispose(),K.dispose(),et.dispose(),et.removeEventListener("sessionstart",Pn),et.removeEventListener("sessionend",ul),mi.stop()};function dt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const b=mt.autoReset,V=Lt.enabled,Z=Lt.autoUpdate,$=Lt.needsUpdate,W=Lt.type;D(),mt.autoReset=b,Lt.enabled=V,Lt.autoUpdate=Z,Lt.needsUpdate=$,Lt.type=W}function ft(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function at(b){const V=b.target;V.removeEventListener("dispose",at),Nt(V)}function Nt(b){Xt(b),ht.remove(b)}function Xt(b){const V=ht.get(b).programs;V!==void 0&&(V.forEach(function(Z){K.releaseProgram(Z)}),b.isShaderMaterial&&K.releaseShaderCache(b))}this.renderBufferDirect=function(b,V,Z,$,W,pt){V===null&&(V=At);const Et=W.isMesh&&W.matrixWorld.determinant()<0,Ut=Qu(b,V,Z,$,W);Q.setMaterial($,Et);let Rt=Z.index,Ht=1;if($.wireframe===!0){if(Rt=M.getWireframeAttribute(Z),Rt===void 0)return;Ht=2}const Vt=Z.drawRange,Ot=Z.attributes.position;let Kt=Vt.start*Ht,ce=(Vt.start+Vt.count)*Ht;pt!==null&&(Kt=Math.max(Kt,pt.start*Ht),ce=Math.min(ce,(pt.start+pt.count)*Ht)),Rt!==null?(Kt=Math.max(Kt,0),ce=Math.min(ce,Rt.count)):Ot!=null&&(Kt=Math.max(Kt,0),ce=Math.min(ce,Ot.count));const Ee=ce-Kt;if(Ee<0||Ee===1/0)return;k.setup(W,$,Ut,Z,Rt);let pe,he=z;if(Rt!==null&&(pe=R.get(Rt),he=L,he.setIndex(pe)),W.isMesh)$.wireframe===!0?(Q.setLineWidth($.wireframeLinewidth*$t()),he.setMode(U.LINES)):he.setMode(U.TRIANGLES);else if(W.isLine){let Bt=$.linewidth;Bt===void 0&&(Bt=1),Q.setLineWidth(Bt*$t()),W.isLineSegments?he.setMode(U.LINES):W.isLineLoop?he.setMode(U.LINE_LOOP):he.setMode(U.LINE_STRIP)}else W.isPoints?he.setMode(U.POINTS):W.isSprite&&he.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)tr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),he.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))he.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Bt=W._multiDrawStarts,ve=W._multiDrawCounts,re=W._multiDrawCount,tn=Rt?R.get(Rt).bytesPerElement:1,Gi=ht.get($).currentProgram.getUniforms();for(let en=0;en<re;en++)Gi.setValue(U,"_gl_DrawID",en),he.render(Bt[en]/tn,ve[en])}else if(W.isInstancedMesh)he.renderInstances(Kt,Ee,W.count);else if(Z.isInstancedBufferGeometry){const Bt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,ve=Math.min(Z.instanceCount,Bt);he.renderInstances(Kt,Ee,ve)}else he.render(Kt,Ee)};function ue(b,V,Z){b.transparent===!0&&b.side===De&&b.forceSinglePass===!1?(b.side=Ze,b.needsUpdate=!0,_r(b,V,Z),b.side=ui,b.needsUpdate=!0,_r(b,V,Z),b.side=De):_r(b,V,Z)}this.compile=function(b,V,Z=null){Z===null&&(Z=b),m=It.get(Z),m.init(V),x.push(m),Z.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),b!==Z&&b.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights();const $=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const pt=W.material;if(pt)if(Array.isArray(pt))for(let Et=0;Et<pt.length;Et++){const Ut=pt[Et];ue(Ut,Z,W),$.add(Ut)}else ue(pt,Z,W),$.add(pt)}),m=x.pop(),$},this.compileAsync=function(b,V,Z=null){const $=this.compile(b,V,Z);return new Promise(W=>{function pt(){if($.forEach(function(Et){ht.get(Et).currentProgram.isReady()&&$.delete(Et)}),$.size===0){W(b);return}setTimeout(pt,10)}ot.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let ae=null;function Gn(b){ae&&ae(b)}function Pn(){mi.stop()}function ul(){mi.start()}const mi=new Su;mi.setAnimationLoop(Gn),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(b){ae=b,et.setAnimationLoop(b),b===null?mi.stop():mi.start()},et.addEventListener("sessionstart",Pn),et.addEventListener("sessionend",ul),this.render=function(b,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(V),V=et.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,V,T),m=It.get(b,x.length),m.init(V),x.push(m),rt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),te.setFromProjectionMatrix(rt,Nn,V.reversedDepth),nt=this.localClippingEnabled,qt=gt.init(this.clippingPlanes,nt),f=tt.get(b,S.length),f.init(),S.push(f),et.enabled===!0&&et.isPresenting===!0){const pt=v.xr.getDepthSensingMesh();pt!==null&&Ho(pt,V,-1/0,v.sortObjects)}Ho(b,V,0,v.sortObjects),f.finish(),v.sortObjects===!0&&f.sort(ut,vt),Wt=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Wt&&I.addToRenderList(f,b),this.info.render.frame++,qt===!0&&gt.beginShadows();const Z=m.state.shadowsArray;Lt.render(Z,b,V),qt===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=f.opaque,W=f.transmissive;if(m.setupLights(),V.isArrayCamera){const pt=V.cameras;if(W.length>0)for(let Et=0,Ut=pt.length;Et<Ut;Et++){const Rt=pt[Et];dl($,W,b,Rt)}Wt&&I.render(b);for(let Et=0,Ut=pt.length;Et<Ut;Et++){const Rt=pt[Et];fl(f,b,Rt,Rt.viewport)}}else W.length>0&&dl($,W,b,V),Wt&&I.render(b),fl(f,b,V);T!==null&&P===0&&(xt.updateMultisampleRenderTarget(T),xt.updateRenderTargetMipmap(T)),b.isScene===!0&&b.onAfterRender(v,b,V),k.resetDefaultState(),E=-1,y=null,x.pop(),x.length>0?(m=x[x.length-1],qt===!0&&gt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?f=S[S.length-1]:f=null};function Ho(b,V,Z,$){if(b.visible===!1)return;if(b.layers.test(V.layers)){if(b.isGroup)Z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(V);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||te.intersectsSprite(b)){$&&wt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(rt);const Et=G.update(b),Ut=b.material;Ut.visible&&f.push(b,Et,Ut,Z,wt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||te.intersectsObject(b))){const Et=G.update(b),Ut=b.material;if($&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),wt.copy(b.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),wt.copy(Et.boundingSphere.center)),wt.applyMatrix4(b.matrixWorld).applyMatrix4(rt)),Array.isArray(Ut)){const Rt=Et.groups;for(let Ht=0,Vt=Rt.length;Ht<Vt;Ht++){const Ot=Rt[Ht],Kt=Ut[Ot.materialIndex];Kt&&Kt.visible&&f.push(b,Et,Kt,Z,wt.z,Ot)}}else Ut.visible&&f.push(b,Et,Ut,Z,wt.z,null)}}const pt=b.children;for(let Et=0,Ut=pt.length;Et<Ut;Et++)Ho(pt[Et],V,Z,$)}function fl(b,V,Z,$){const W=b.opaque,pt=b.transmissive,Et=b.transparent;m.setupLightsView(Z),qt===!0&&gt.setGlobalState(v.clippingPlanes,Z),$&&Q.viewport(C.copy($)),W.length>0&&gr(W,V,Z),pt.length>0&&gr(pt,V,Z),Et.length>0&&gr(Et,V,Z),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function dl(b,V,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new Ni(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?lr:kn,minFilter:Ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const pt=m.state.transmissionRenderTarget[$.id],Et=$.viewport||C;pt.setSize(Et.z*v.transmissionResolutionScale,Et.w*v.transmissionResolutionScale);const Ut=v.getRenderTarget(),Rt=v.getActiveCubeFace(),Ht=v.getActiveMipmapLevel();v.setRenderTarget(pt),v.getClearColor(J),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),Wt&&I.render(Z);const Vt=v.toneMapping;v.toneMapping=hi;const Ot=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),qt===!0&&gt.setGlobalState(v.clippingPlanes,$),gr(b,Z,$),xt.updateMultisampleRenderTarget(pt),xt.updateRenderTargetMipmap(pt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let ce=0,Ee=V.length;ce<Ee;ce++){const pe=V[ce],he=pe.object,Bt=pe.geometry,ve=pe.material,re=pe.group;if(ve.side===De&&he.layers.test($.layers)){const tn=ve.side;ve.side=Ze,ve.needsUpdate=!0,pl(he,Z,$,Bt,ve,re),ve.side=tn,ve.needsUpdate=!0,Kt=!0}}Kt===!0&&(xt.updateMultisampleRenderTarget(pt),xt.updateRenderTargetMipmap(pt))}v.setRenderTarget(Ut,Rt,Ht),v.setClearColor(J,q),Ot!==void 0&&($.viewport=Ot),v.toneMapping=Vt}function gr(b,V,Z){const $=V.isScene===!0?V.overrideMaterial:null;for(let W=0,pt=b.length;W<pt;W++){const Et=b[W],Ut=Et.object,Rt=Et.geometry,Ht=Et.group;let Vt=Et.material;Vt.allowOverride===!0&&$!==null&&(Vt=$),Ut.layers.test(Z.layers)&&pl(Ut,V,Z,Rt,Vt,Ht)}}function pl(b,V,Z,$,W,pt){b.onBeforeRender(v,V,Z,$,W,pt),b.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(v,V,Z,$,b,pt),W.transparent===!0&&W.side===De&&W.forceSinglePass===!1?(W.side=Ze,W.needsUpdate=!0,v.renderBufferDirect(Z,V,$,W,b,pt),W.side=ui,W.needsUpdate=!0,v.renderBufferDirect(Z,V,$,W,b,pt),W.side=De):v.renderBufferDirect(Z,V,$,W,b,pt),b.onAfterRender(v,V,Z,$,W,pt)}function _r(b,V,Z){V.isScene!==!0&&(V=At);const $=ht.get(b),W=m.state.lights,pt=m.state.shadowsArray,Et=W.state.version,Ut=K.getParameters(b,W.state,pt,V,Z),Rt=K.getProgramCacheKey(Ut);let Ht=$.programs;$.environment=b.isMeshStandardMaterial?V.environment:null,$.fog=V.fog,$.envMap=(b.isMeshStandardMaterial?kt:Tt).get(b.envMap||$.environment),$.envMapRotation=$.environment!==null&&b.envMap===null?V.environmentRotation:b.envMapRotation,Ht===void 0&&(b.addEventListener("dispose",at),Ht=new Map,$.programs=Ht);let Vt=Ht.get(Rt);if(Vt!==void 0){if($.currentProgram===Vt&&$.lightsStateVersion===Et)return gl(b,Ut),Vt}else Ut.uniforms=K.getUniforms(b),b.onBeforeCompile(Ut,v),Vt=K.acquireProgram(Ut,Rt),Ht.set(Rt,Vt),$.uniforms=Ut.uniforms;const Ot=$.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ot.clippingPlanes=gt.uniform),gl(b,Ut),$.needsLights=ef(b),$.lightsStateVersion=Et,$.needsLights&&(Ot.ambientLightColor.value=W.state.ambient,Ot.lightProbe.value=W.state.probe,Ot.directionalLights.value=W.state.directional,Ot.directionalLightShadows.value=W.state.directionalShadow,Ot.spotLights.value=W.state.spot,Ot.spotLightShadows.value=W.state.spotShadow,Ot.rectAreaLights.value=W.state.rectArea,Ot.ltc_1.value=W.state.rectAreaLTC1,Ot.ltc_2.value=W.state.rectAreaLTC2,Ot.pointLights.value=W.state.point,Ot.pointLightShadows.value=W.state.pointShadow,Ot.hemisphereLights.value=W.state.hemi,Ot.directionalShadowMap.value=W.state.directionalShadowMap,Ot.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ot.spotShadowMap.value=W.state.spotShadowMap,Ot.spotLightMatrix.value=W.state.spotLightMatrix,Ot.spotLightMap.value=W.state.spotLightMap,Ot.pointShadowMap.value=W.state.pointShadowMap,Ot.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=Vt,$.uniformsList=null,Vt}function ml(b){if(b.uniformsList===null){const V=b.currentProgram.getUniforms();b.uniformsList=oo.seqWithValue(V.seq,b.uniforms)}return b.uniformsList}function gl(b,V){const Z=ht.get(b);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function Qu(b,V,Z,$,W){V.isScene!==!0&&(V=At),xt.resetTextureUnits();const pt=V.fog,Et=$.isMeshStandardMaterial?V.environment:null,Ut=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:_s,Rt=($.isMeshStandardMaterial?kt:Tt).get($.envMap||Et),Ht=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Vt=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ot=!!Z.morphAttributes.position,Kt=!!Z.morphAttributes.normal,ce=!!Z.morphAttributes.color;let Ee=hi;$.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ee=v.toneMapping);const pe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,he=pe!==void 0?pe.length:0,Bt=ht.get($),ve=m.state.lights;if(qt===!0&&(nt===!0||b!==y)){const qe=b===y&&$.id===E;gt.setState($,b,qe)}let re=!1;$.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==ve.state.version||Bt.outputColorSpace!==Ut||W.isBatchedMesh&&Bt.batching===!1||!W.isBatchedMesh&&Bt.batching===!0||W.isBatchedMesh&&Bt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Bt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Bt.instancing===!1||!W.isInstancedMesh&&Bt.instancing===!0||W.isSkinnedMesh&&Bt.skinning===!1||!W.isSkinnedMesh&&Bt.skinning===!0||W.isInstancedMesh&&Bt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Bt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Bt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Bt.instancingMorph===!1&&W.morphTexture!==null||Bt.envMap!==Rt||$.fog===!0&&Bt.fog!==pt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==gt.numPlanes||Bt.numIntersection!==gt.numIntersection)||Bt.vertexAlphas!==Ht||Bt.vertexTangents!==Vt||Bt.morphTargets!==Ot||Bt.morphNormals!==Kt||Bt.morphColors!==ce||Bt.toneMapping!==Ee||Bt.morphTargetsCount!==he)&&(re=!0):(re=!0,Bt.__version=$.version);let tn=Bt.currentProgram;re===!0&&(tn=_r($,V,W));let Gi=!1,en=!1,Rs=!1;const xe=tn.getUniforms(),ln=Bt.uniforms;if(Q.useProgram(tn.program)&&(Gi=!0,en=!0,Rs=!0),$.id!==E&&(E=$.id,en=!0),Gi||y!==b){Q.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),xe.setValue(U,"projectionMatrix",b.projectionMatrix),xe.setValue(U,"viewMatrix",b.matrixWorldInverse);const Ke=xe.map.cameraPosition;Ke!==void 0&&Ke.setValue(U,St.setFromMatrixPosition(b.matrixWorld)),st.logarithmicDepthBuffer&&xe.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&xe.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,en=!0,Rs=!0)}if(W.isSkinnedMesh){xe.setOptional(U,W,"bindMatrix"),xe.setOptional(U,W,"bindMatrixInverse");const qe=W.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),xe.setValue(U,"boneTexture",qe.boneTexture,xt))}W.isBatchedMesh&&(xe.setOptional(U,W,"batchingTexture"),xe.setValue(U,"batchingTexture",W._matricesTexture,xt),xe.setOptional(U,W,"batchingIdTexture"),xe.setValue(U,"batchingIdTexture",W._indirectTexture,xt),xe.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&xe.setValue(U,"batchingColorTexture",W._colorsTexture,xt));const hn=Z.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&F.update(W,Z,tn),(en||Bt.receiveShadow!==W.receiveShadow)&&(Bt.receiveShadow=W.receiveShadow,xe.setValue(U,"receiveShadow",W.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(ln.envMap.value=Rt,ln.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&V.environment!==null&&(ln.envMapIntensity.value=V.environmentIntensity),en&&(xe.setValue(U,"toneMappingExposure",v.toneMappingExposure),Bt.needsLights&&tf(ln,Rs),pt&&$.fog===!0&&ct.refreshFogUniforms(ln,pt),ct.refreshMaterialUniforms(ln,$,j,it,m.state.transmissionRenderTarget[b.id]),oo.upload(U,ml(Bt),ln,xt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(oo.upload(U,ml(Bt),ln,xt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&xe.setValue(U,"center",W.center),xe.setValue(U,"modelViewMatrix",W.modelViewMatrix),xe.setValue(U,"normalMatrix",W.normalMatrix),xe.setValue(U,"modelMatrix",W.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const qe=$.uniformsGroups;for(let Ke=0,Vo=qe.length;Ke<Vo;Ke++){const gi=qe[Ke];X.update(gi,tn),X.bind(gi,tn)}}return tn}function tf(b,V){b.ambientLightColor.needsUpdate=V,b.lightProbe.needsUpdate=V,b.directionalLights.needsUpdate=V,b.directionalLightShadows.needsUpdate=V,b.pointLights.needsUpdate=V,b.pointLightShadows.needsUpdate=V,b.spotLights.needsUpdate=V,b.spotLightShadows.needsUpdate=V,b.rectAreaLights.needsUpdate=V,b.hemisphereLights.needsUpdate=V}function ef(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(b,V,Z){const $=ht.get(b);$.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ht.get(b.texture).__webglTexture=V,ht.get(b.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Z,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,V){const Z=ht.get(b);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};const nf=U.createFramebuffer();this.setRenderTarget=function(b,V=0,Z=0){T=b,A=V,P=Z;let $=!0,W=null,pt=!1,Et=!1;if(b){const Rt=ht.get(b);if(Rt.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(U.FRAMEBUFFER,null),$=!1;else if(Rt.__webglFramebuffer===void 0)xt.setupRenderTarget(b);else if(Rt.__hasExternalTextures)xt.rebindTextures(b,ht.get(b.texture).__webglTexture,ht.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ot=b.depthTexture;if(Rt.__boundDepthTexture!==Ot){if(Ot!==null&&ht.has(Ot)&&(b.width!==Ot.image.width||b.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xt.setupDepthRenderbuffer(b)}}const Ht=b.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Et=!0);const Vt=ht.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Vt[V])?W=Vt[V][Z]:W=Vt[V],pt=!0):b.samples>0&&xt.useMultisampledRTT(b)===!1?W=ht.get(b).__webglMultisampledFramebuffer:Array.isArray(Vt)?W=Vt[Z]:W=Vt,C.copy(b.viewport),B.copy(b.scissor),H=b.scissorTest}else C.copy(_t).multiplyScalar(j).floor(),B.copy(zt).multiplyScalar(j).floor(),H=Ft;if(Z!==0&&(W=nf),Q.bindFramebuffer(U.FRAMEBUFFER,W)&&$&&Q.drawBuffers(b,W),Q.viewport(C),Q.scissor(B),Q.setScissorTest(H),pt){const Rt=ht.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+V,Rt.__webglTexture,Z)}else if(Et){const Rt=V;for(let Ht=0;Ht<b.textures.length;Ht++){const Vt=ht.get(b.textures[Ht]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ht,Vt.__webglTexture,Z,Rt)}}else if(b!==null&&Z!==0){const Rt=ht.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Rt.__webglTexture,Z)}E=-1},this.readRenderTargetPixels=function(b,V,Z,$,W,pt,Et,Ut=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=ht.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Et!==void 0&&(Rt=Rt[Et]),Rt){Q.bindFramebuffer(U.FRAMEBUFFER,Rt);try{const Ht=b.textures[Ut],Vt=Ht.format,Ot=Ht.type;if(!st.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=b.width-$&&Z>=0&&Z<=b.height-W&&(b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ut),U.readPixels(V,Z,$,W,O.convert(Vt),O.convert(Ot),pt))}finally{const Ht=T!==null?ht.get(T).__webglFramebuffer:null;Q.bindFramebuffer(U.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(b,V,Z,$,W,pt,Et,Ut=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=ht.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Et!==void 0&&(Rt=Rt[Et]),Rt)if(V>=0&&V<=b.width-$&&Z>=0&&Z<=b.height-W){Q.bindFramebuffer(U.FRAMEBUFFER,Rt);const Ht=b.textures[Ut],Vt=Ht.format,Ot=Ht.type;if(!st.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Kt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Kt),U.bufferData(U.PIXEL_PACK_BUFFER,pt.byteLength,U.STREAM_READ),b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ut),U.readPixels(V,Z,$,W,O.convert(Vt),O.convert(Ot),0);const ce=T!==null?ht.get(T).__webglFramebuffer:null;Q.bindFramebuffer(U.FRAMEBUFFER,ce);const Ee=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await ud(U,Ee,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Kt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pt),U.deleteBuffer(Kt),U.deleteSync(Ee),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,V=null,Z=0){const $=Math.pow(2,-Z),W=Math.floor(b.image.width*$),pt=Math.floor(b.image.height*$),Et=V!==null?V.x:0,Ut=V!==null?V.y:0;xt.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,Et,Ut,W,pt),Q.unbindTexture()};const sf=U.createFramebuffer(),rf=U.createFramebuffer();this.copyTextureToTexture=function(b,V,Z=null,$=null,W=0,pt=null){pt===null&&(W!==0?(tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=W,W=0):pt=0);let Et,Ut,Rt,Ht,Vt,Ot,Kt,ce,Ee;const pe=b.isCompressedTexture?b.mipmaps[pt]:b.image;if(Z!==null)Et=Z.max.x-Z.min.x,Ut=Z.max.y-Z.min.y,Rt=Z.isBox3?Z.max.z-Z.min.z:1,Ht=Z.min.x,Vt=Z.min.y,Ot=Z.isBox3?Z.min.z:0;else{const hn=Math.pow(2,-W);Et=Math.floor(pe.width*hn),Ut=Math.floor(pe.height*hn),b.isDataArrayTexture?Rt=pe.depth:b.isData3DTexture?Rt=Math.floor(pe.depth*hn):Rt=1,Ht=0,Vt=0,Ot=0}$!==null?(Kt=$.x,ce=$.y,Ee=$.z):(Kt=0,ce=0,Ee=0);const he=O.convert(V.format),Bt=O.convert(V.type);let ve;V.isData3DTexture?(xt.setTexture3D(V,0),ve=U.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(xt.setTexture2DArray(V,0),ve=U.TEXTURE_2D_ARRAY):(xt.setTexture2D(V,0),ve=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,V.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,V.unpackAlignment);const re=U.getParameter(U.UNPACK_ROW_LENGTH),tn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Gi=U.getParameter(U.UNPACK_SKIP_PIXELS),en=U.getParameter(U.UNPACK_SKIP_ROWS),Rs=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,pe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ht),U.pixelStorei(U.UNPACK_SKIP_ROWS,Vt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ot);const xe=b.isDataArrayTexture||b.isData3DTexture,ln=V.isDataArrayTexture||V.isData3DTexture;if(b.isDepthTexture){const hn=ht.get(b),qe=ht.get(V),Ke=ht.get(hn.__renderTarget),Vo=ht.get(qe.__renderTarget);Q.bindFramebuffer(U.READ_FRAMEBUFFER,Ke.__webglFramebuffer),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,Vo.__webglFramebuffer);for(let gi=0;gi<Rt;gi++)xe&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ht.get(b).__webglTexture,W,Ot+gi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ht.get(V).__webglTexture,pt,Ee+gi)),U.blitFramebuffer(Ht,Vt,Et,Ut,Kt,ce,Et,Ut,U.DEPTH_BUFFER_BIT,U.NEAREST);Q.bindFramebuffer(U.READ_FRAMEBUFFER,null),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||ht.has(b)){const hn=ht.get(b),qe=ht.get(V);Q.bindFramebuffer(U.READ_FRAMEBUFFER,sf),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,rf);for(let Ke=0;Ke<Rt;Ke++)xe?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,hn.__webglTexture,W,Ot+Ke):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,hn.__webglTexture,W),ln?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qe.__webglTexture,pt,Ee+Ke):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,qe.__webglTexture,pt),W!==0?U.blitFramebuffer(Ht,Vt,Et,Ut,Kt,ce,Et,Ut,U.COLOR_BUFFER_BIT,U.NEAREST):ln?U.copyTexSubImage3D(ve,pt,Kt,ce,Ee+Ke,Ht,Vt,Et,Ut):U.copyTexSubImage2D(ve,pt,Kt,ce,Ht,Vt,Et,Ut);Q.bindFramebuffer(U.READ_FRAMEBUFFER,null),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ln?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(ve,pt,Kt,ce,Ee,Et,Ut,Rt,he,Bt,pe.data):V.isCompressedArrayTexture?U.compressedTexSubImage3D(ve,pt,Kt,ce,Ee,Et,Ut,Rt,he,pe.data):U.texSubImage3D(ve,pt,Kt,ce,Ee,Et,Ut,Rt,he,Bt,pe):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,pt,Kt,ce,Et,Ut,he,Bt,pe.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,pt,Kt,ce,pe.width,pe.height,he,pe.data):U.texSubImage2D(U.TEXTURE_2D,pt,Kt,ce,Et,Ut,he,Bt,pe);U.pixelStorei(U.UNPACK_ROW_LENGTH,re),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,tn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Gi),U.pixelStorei(U.UNPACK_SKIP_ROWS,en),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Rs),pt===0&&V.generateMipmaps&&U.generateMipmap(ve),Q.unbindTexture()},this.initRenderTarget=function(b){ht.get(b).__webglFramebuffer===void 0&&xt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?xt.setTextureCube(b,0):b.isData3DTexture?xt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?xt.setTexture2DArray(b,0):xt.setTexture2D(b,0),Q.unbindTexture()},this.resetState=function(){A=0,P=0,T=null,Q.reset(),k.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}function c_(i){const e=new Float32Array(18800);let n=1028;for(let c=0;c<e.length;c++)n=1664525*n+1013904223>>>0,e[c]=n/4294967296;const s=new bp;s.setAttribute("position",new Gt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]),s.setAttribute("seed",new _c(e,4)),s.instanceCount=4700;const r={seconds:{value:0},snow:{value:!1},alpha:{value:0}},o=new Qe({transparent:!0,depthWrite:!1,uniforms:r,vertexShader:`
      attribute vec4 seed;
      uniform float seconds;
      uniform bool snow;
      uniform float alpha;
      varying float opacity;
      varying vec2 local;
      void main(){
        const vec3 size=vec3(38.,20.,38.);
        vec3 center=seed.xyz*size;
        float fall=seconds*(.78+seed.w*.4);
        if(snow){
          center += vec3(fall*.36+sin(fall*1.4+seed.x*55.)*.5,-fall*1.85,cos(fall+seed.y*67.)*.44);
        } else {
          center += vec3(fall*2.6,-fall*19.,-fall*.9);
        }
        vec3 relative=mod(center-cameraPosition+size*.5,size)-size*.5;
        vec3 p=mat3(viewMatrix)*relative;
        float dist=length(relative);
        opacity = alpha*smoothstep(.7,3.8,dist)*(1.-smoothstep(12.,19.,dist))*(.62+.38*seed.w);
        local=position.xy;
        if(snow){
          p.xy += local*(.014+.026*seed.w+dist*.00125);
        } else {
          p.xy += local*vec2(.006+dist*.00065,.13+seed.w*.115);
          p.x -= local.y*(.03*viewMatrix[0].x-.01*viewMatrix[2].x);
        }
        gl_Position=projectionMatrix*vec4(p,1.);
      }
    `,fragmentShader:`
      uniform bool snow;
      varying float opacity;
      varying vec2 local;
      void main(){
        if(snow) {
          gl_FragColor=vec4(.92,.96,1.,opacity*(1.-smoothstep(.14,1.,dot(local,local))));
        } else {
          gl_FragColor=vec4(.78,.87,1.,opacity*(1.-abs(local.x))*(.7-.3*local.y));
        }
      }
    `}),a=new Qt(s,o);return a.frustumCulled=!1,a.renderOrder=20,a.visible=!1,i.add(a),(c,l,h,u)=>{const d=l==="snow";a.visible=h<1&&(d||l==="rain"),a.visible&&(r.seconds.value=c,r.snow.value=d,r.alpha.value=(d?.93:.57)*(1-h)*(u?.75:1))}}const xo=new N(-.49,.173,-1).normalize(),Uo={morning:{direction:new N(-.32,.126,-1).normalize(),sun:16768939,strength:2.35,sky:16774117,ground:11259111,ambient:1.66,env:1,fog:10402249,density:.0022,layers:[3691894,6585757,9412273,14330530],glow:16759956,haze:16764605},day:{direction:new N(-.54,.38,-1).normalize(),sun:16775922,strength:2.6,sky:14939647,ground:13226971,ambient:1.72,env:1.05,fog:9943764,density:.00105,layers:[3101282,4484743,6723758,9418954],glow:9751789,haze:11853549},sunset:{direction:xo,sun:16764040,strength:2.5,sky:16772590,ground:13218507,ambient:1.5,env:1,fog:8480377,density:.00128,layers:[3553616,6312555,9660024,12550012],glow:16684638,haze:14787474},night:{direction:new N(-.38,.226,-1).normalize(),sun:8891903,strength:.68,sky:10667775,ground:6911893,ambient:.63,env:.22,fog:1781838,density:.00178,layers:[1054764,1516866,1913172,3097707],glow:4482963,haze:3491175}},rr={clear:{direct:1,sky:1,env:1,density:0,haze:0,tint:new Pt(16777215)},fog:{direct:.43,sky:1,env:.83,density:.009,haze:.86,tint:new Pt(14148074)},rain:{direct:.26,sky:.81,env:.76,density:.0043,haze:.78,tint:new Pt(8623530)},snow:{direct:.48,sky:1.12,env:.9,density:.0062,haze:.81,tint:new Pt(14280179)}};function Qc(i,t,e){const n=rr[e];return i.setHex(Uo[t].fog).lerp(n.tint,n.haze*(t==="night"?.036:.7))}function Ru(i,t,e,n,s,r,o){const a=Uo[n],c=rr[s];t.position.copy(t.target.position).addScaledVector(a.direction,72),t.position.y+=11,t.color.setHex(a.sun),t.intensity=a.strength*c.direct*(1-r),e.color.setHex(a.sky),e.groundColor.setHex(a.ground),e.intensity=ge.lerp(a.ambient*c.sky,1.24+.25*o,r),i.environmentIntensity=ge.lerp(a.env*c.env,.35+.15*o,r),i.fog instanceof er||(i.fog=new er(a.fog,a.density)),Qc(i.fog.color,n,s),i.fog.density=ge.lerp(c.density||a.density,a.density,r)}function l_(i){const t=Uint8Array.from({length:65536},()=>i()*255),e=new su(t,256,256,Po);return e.magFilter=e.minFilter=An,e.wrapS=e.wrapT=Zs,e.needsUpdate=!0,e}const Th=`
  varying vec3 vWorld;
  void main() {
    vWorld = (modelMatrix * vec4(position, 1.)).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.);
  }
`,h_=`
  varying vec3 vWorld;
  uniform sampler2D grain;
  uniform vec3 sun;
  uniform float time;
  uniform int phase;
  uniform vec3 mist;
  uniform float veil;
  float n(vec2 p) {return texture2D(grain, p * .00390625).r;}
  float billow(vec2 p){
    return n(p)*.47 + n(p*2.17)*.23 + n(p*4.54)*.17 + n(p*9.25)*.08 + n(p*21.)*.05;
  }
  float stars(vec3 ray){
    // Stereographic projection keeps the constellation fixed when the car turns.
    vec2 cell=ray.xz/max(.1,1.+ray.y)*114.;
    vec2 idx=floor(cell);
    vec3 h=fract(idx.xyx*vec3(.1031,.1030,.0973));
    h+=dot(h,h.yzx+33.33);
    vec3 r=fract((h.xxy+h.yzz)*h.zyx);
    float d=length(fract(cell)-.2-.6*r.xy);
    return smoothstep(.78,.98,r.z)*(1.-smoothstep(.01,.12,d));
  }
  void main() {
    vec3 ray = normalize(vWorld-cameraPosition);
    float y=max(.0,ray.y);
    float dist=length(ray-sun);
    float light=exp(-dist*2.25);
    vec2 p=(ray.xz/(y+.055))*vec2(1.75,4.0);
    p.x+=time*(.011+veil*.035);
    p+=billow(p*.51)*1.65;
    float noise=billow(p);
    float clouds=smoothstep(.42-.12*veil,.72,noise)*smoothstep(.045,.24,y);
    vec3 sky;
    if (phase==0) {
      sky=mix(vec3(1.,.67,.47),vec3(.68,.47,.56),smoothstep(.03,.25,y));
      sky=mix(sky,vec3(.21,.31,.54),smoothstep(.12,.55,y));
      sky=mix(sky,vec3(.06,.15,.32),smoothstep(.4,1.,y));
      sky+=vec3(.42,.23,.04)*light;
      sky=mix(sky,mix(vec3(1.,.53,.39)+light*.33,vec3(.57,.47,.63),smoothstep(.17,.59,y)),clouds*.8);
      sky+=vec3(.18,.13,.07)*clouds*light;
      sky+=vec3(.6,.28,.07)*exp(-dist*10.);
      sky+=vec3(.6,.55,.36)*exp(-dist*29.);
      sky+=vec3(.65,.73,.59)*(1.-smoothstep(.022,.024,dist));
    } else if (phase==3) {
      sky=mix(vec3(.15,.25,.41),vec3(.036,.075,.184),smoothstep(.01,.32,y));
      sky=mix(sky,vec3(.006,.018,.068),smoothstep(.19,.9,y));
      sky+=vec3(.75,.82,1.)*stars(ray)*smoothstep(.06,.24,y);
      sky=mix(sky,vec3(.15,.19,.31),clouds*.64);
      sky+=vec3(.19,.3,.48)*(exp(-dist*12.)+.6*exp(-dist*45.));
      float moon=1.-smoothstep(.025,.027,dist);
      sky=mix(sky,vec3(.92,.96,1.)*(.82+.3*billow(ray.xy*133.)),moon);
    } else {
      bool dawn=phase==1;
      vec3 horizon=dawn?vec3(1.,.82,.72):vec3(.78,.9,.97);
      vec3 mid=dawn?vec3(.42,.68,.84):vec3(.25,.62,.91);
      sky=mix(horizon,mid,smoothstep(.025,.38,y));
      sky=mix(sky,vec3(.12,.34,.72),smoothstep(.25,.94,y));
      sky+=light*(dawn?vec3(.32,.14,.03):vec3(.12,.12,.11));
      vec3 cloud=dawn?mix(vec3(.99,.78,.74),vec3(.87,.93,.98),y):vec3(.97,.99,1.);
      sky=mix(sky,cloud,clouds*.88);
      sky+=vec3(.54,.48,.34)*exp(-dist*15.);
      sky+=vec3(.95,.94,.8)*(1.-smoothstep(.022,.024,dist));
    }
    // Pull the skyline and overcast cloud deck into the same atmospheric fog.
    float altitude=smoothstep(.01,.39,y);
    vec3 overcast=mist*(1.+altitude*((noise-.48)*.74-.21));
    sky=mix(sky,overcast,veil*(1.-.18*altitude));
    gl_FragColor=vec4(sky,1.);
  }
`,u_=`
  varying vec3 vWorld;
  uniform sampler2D grain;
  uniform vec3 sun;
  uniform float time;
  uniform int phase;
  uniform vec3 mist;
  uniform float veil;
  uniform float density;
  void main(){
    vec3 d = vWorld-cameraPosition;
    vec3 ray=normalize(d);
    vec2 uv=vec2(dot(d.xz, vec2(sun.z,-sun.x)),dot(d.xz,sun.xz));
    vec2 p=(uv+vec2(cameraPosition.x*0.2,cameraPosition.z))*.003;
    float wave=texture2D(grain, p*vec2(.45,2.) + vec2(0.,.008*time)).r;
    wave+=texture2D(grain, p*vec2(1.,5.)-vec2(.003,.013)*time).r*.55;
    float h=max(dot(normalize(ray.xz),normalize(sun.xz)),0.);
    float depth=exp(-abs(ray.y)*7.);
    vec3 color=mix(vec3(.12,.20,.28),vec3(.60,.47,.54),depth);
    vec3 haze=vec3(.86,.61,.52);
    vec3 glow=vec3(1.,.57,.31);
    vec3 glint=vec3(1.,.8,.36);
    if(phase==1){
      color=mix(vec3(.14,.29,.38),vec3(.59,.68,.75),depth);
      haze=vec3(.98,.83,.75); glow=vec3(1.,.72,.46); glint=vec3(1.,.95,.77);
    } else if(phase==2){
      color=mix(vec3(.08,.27,.37),vec3(.43,.68,.82),depth);
      haze=vec3(.61,.8,.9); glow=vec3(.47,.74,.9); glint=vec3(.74,.91,1.);
    } else if(phase==3){
      color=mix(vec3(.012,.03,.062),vec3(.09,.15,.27),depth);
      haze=vec3(.21,.28,.42); glow=vec3(.12,.22,.34); glint=vec3(.4,.56,.75);
    }
    color=mix(color,glow,pow(h,9.)*.7*(1.-veil));
    color+=(phase==3 ? .05 : .12)*(wave-.75);
    color+=glint*pow(h,128.)*smoothstep(.76,1.17,wave)*(1.-veil);
    color=mix(color,haze,smoothstep(400.,2500.,length(d))*.58);
    if(veil>0.){
      float fogDist=length(d)*density;
      color=mix(color,mist*(.58+.24*depth),veil*.46);
      color=mix(color,mist,1.-exp(-fogDist*fogDist));
    }
    gl_FragColor=vec4(color,1.);
  }
`;function f_(i,t){const n=[1500,2060,2750,3440],s=new Be({vertexColors:!0,side:De,fog:!1}),r=n.map((o,a)=>{const c=[],l=[],h=[],u=new Float32Array(1024);for(let g=128;g>=1;g/=2){const _=Array.from({length:1024/g},()=>(t()-.5)*Math.pow(g*2,.78));for(let f=0;f<1024;f++){const m=Math.floor(f/g);u[f]+=ge.lerp(_[m],_[(m+1)%_.length],f%g/g)}}for(let g=0;g<=1024;g++){const _=g*2*Math.PI/1024,f=Math.cos(_),m=Math.sin(_),S=Math.pow(Math.max(0,f*xo.x+m*xo.z),4),x=Math.max(45,128+u[g%1024]*1.6)*(1+a*.9)*(1-.52*S);if(l.push(S),c.push(f*o,-15,m*o,f*o,x,m*o),g<1024){const v=2*g;h.push(v,v+1,v+2,v+2,v+1,v+3)}}const d=new de;d.setAttribute("position",new Gt(c,3));const p=new Gt(new Float32Array(1025*6),3);return d.setAttribute("color",p),d.setIndex(h),i.add(new Qt(d,s)),{sunFacing:l,colors:p}});return(o,a)=>{const c=Uo[o],l=new Pt(c.glow),h=new Pt(c.haze),u=Qc(new Pt,o,a),d=new Pt;r.forEach(({colors:p,sunFacing:g},_)=>{for(let f=0;f<=1024;f++){const m=g[f]*(.13+_*.16),S=rr[a].haze*(.8+.115*_);d.setHex(c.layers[_]).lerp(l,m).lerp(u,S),p.setXYZ(f*2+1,d.r,d.g,d.b),d.lerp(h,.29*(1-S)),p.setXYZ(f*2,d.r,d.g,d.b)}p.needsUpdate=!0})}}function d_(i){const t=document.createElement("canvas").getContext("2d");t.canvas.width=1024,t.canvas.height=512;const e=t.createLinearGradient(0,0,0,512);for(const[s,r]of[[0,"#5266a7"],[.3,"#c7ccee"],[.415,"#ffae85"],[.468,"#fff7cb"],[.47,"#66485b"],[.5,"#171927"],[.56,"#73616b"],[1,"#131422"]])e.addColorStop(s,r);t.fillStyle=e,t.fillRect(0,0,1024,512);for(let s=0;s<1024;s++)t.fillStyle="#242337",t.fillRect(s,251,1,-18-13*Math.sin(s*.029)-i()*7);t.fillStyle="#fff0cd",t.fillRect(0,257,1024,4),t.fillStyle="#28303b",t.fillRect(0,263,1024,12);const n=new _n(t.canvas);return n.mapping=uo,n.colorSpace=Pe,n}function p_(i){let t=!0,e,n;return i.addEventListener("childadded",()=>{t=!0}),(s,r)=>{if(!t&&e===s&&n===r)return;const o=new Pt(s==="night"?7375049:s==="morning"?16774377:16777215);r==="rain"&&o.multiplyScalar(.78),r==="snow"&&o.multiplyScalar(1.45),i.traverse(a=>{a instanceof di&&a.geometry instanceof ze&&a.material instanceof Be&&a.material.alphaTest>0&&a.material.color.copy(o)}),t=!1,e=s,n=r}}function Cu(i,t){const e={sun:{value:xo},grain:{value:l_(t)},time:{value:0},phase:{value:0},veil:{value:0},density:{value:0},mist:{value:new Pt}},n=new Qt(new fs(5e3,48,24),new Qe({uniforms:e,vertexShader:Th,fragmentShader:h_,side:Ze,depthWrite:!1}));n.frustumCulled=!1,n.renderOrder=10;const s=new Qt(new ze(7200,7200),new Qe({uniforms:e,vertexShader:Th,fragmentShader:u_}));s.rotation.x=-Math.PI/2,s.renderOrder=9,i.add(n,s);const r=f_(i,t);i.environment=d_(t);const o=c_(i),a=p_(i);let c,l;const h={sunset:0,morning:1,day:2,night:3};return(u,d,p="sunset",g="clear",_=0)=>{n.position.copy(u.position),e.time.value=d,(p!==c||g!==l)&&(e.phase.value=h[p],e.sun.value=Uo[p].direction,e.veil.value=rr[g].haze,e.density.value=rr[g].density,Qc(e.mist.value,p,g).convertLinearToSRGB(),r(p,g),c=p,l=g),a(p,g),o(d,g,_,p==="night")}}function Pu(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new de;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const p=i[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Ah(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const p=[];for(let _=0;_<o[h].length;++_)p.push(o[h][_][d]);const g=Ah(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Ah(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new cn(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<e;g++){const _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Le=N,{lerp:jt,smoothstep:me}=ge,Fs=1.37,yn=-2.3,Te=2.27,Fe=[-1,1],Jr=2*Math.PI;function Ea(i){const t=(n,s)=>(i[n+1][s]-i[n][s])/(i[n+1][0]-i[n][0]);function e(n,s){if(!n)return t(n,s);if(n===i.length-1)return t(n-1,s);const r=t(n-1,s),o=t(n,s);return r*o>0?2*r*o/(r+o):0}return(n,s=1)=>{let r=0;for(;r<i.length-2&&i[r+1][0]<n;)r++;const o=i[r+1][0]-i[r][0],a=ge.clamp((n-i[r][0])/o,0,1);return jt(i[r][s],i[r+1][s],a*a*(3-2*a))+o*a*(a-1)*((a-1)*e(r,s)+a*e(r+1,s))}}class Rh{parts=new Map;add(t,e){this.parts.has(t)||this.parts.set(t,[]),this.parts.get(t).push(e)}patch(t,e,n,s){const r=[],o=[],a=[];for(let l=0;l<=n;l++)for(let h=0;h<=e;h++){const u=s(h/e,l/n);r.push(u.x,u.y,u.z),o.push(h/e,l/n);const d=l*(e+1)+h;l&&h&&a.push(d-e-2,d-e-1,d,d-e-2,d,d-1)}const c=new de;c.setAttribute("position",new Gt(r,3)),c.setAttribute("uv",new Gt(o,2)),c.setIndex(a),c.computeVertexNormals(),this.add(t,c)}trim(t,e,n,s=20){const r=Array.from({length:s+1},(o,a)=>n(a/s));this.add(t,new Zc(new Xc(r),s,e,5))}box(t,e,n,s,r,o,a,c=0){this.add(t,new gn(r,o,a).rotateZ(c).translate(e,n,s))}build(t){this.parts.forEach((e,n)=>{const s=new Qt(Pu(e),n);s.castShadow=!n.transparent,t.add(s)})}}function m_(){const i=document.createElement("canvas");i.width=512,i.height=114;const t=i.getContext("2d");t.fillStyle="#dfe4e1",t.fillRect(0,0,512,114),t.fillStyle="#143777",t.fillRect(0,0,37,114),t.fillStyle="#fff",t.font="bold 17px sans-serif",t.fillText("KOR",0,102),t.strokeStyle="#252829",t.lineWidth=3,t.strokeRect(5,5,502,104),t.fillStyle="#13181e",t.font="bold 91px sans-serif",t.textAlign="center",t.fillText("CHUNGJU",272,91,403);for(const n of[54,486])t.fillRect(n,53,7,7);const e=new _n(i);return e.colorSpace=Pe,e.anisotropy=4,new Be({map:e,color:14210258})}const g_={coupe:[[-1.07,.767,.725,.731],[-.81,.956,.697,.752],[-.38,1.225,.628,.772],[-.18,1.296,.608,.773],[.18,1.323,.604,.783],[.49,1.298,.6,.792],[.71,1.247,.592,.801],[1.14,1.082,.592,.813],[1.53,.939,.593,.817],[1.74,.887,.594,.819]],hatch:[[-1.24,.824,.755,.764],[-1.02,1.062,.736,.787],[-.51,1.429,.694,.82],[-.24,1.486,.691,.826],[.4,1.506,.684,.832],[1.13,1.48,.679,.842],[1.64,1.435,.658,.851],[1.84,1.368,.654,.856],[2.16,1.02,.708,.854],[2.2,.959,.722,.848]],sedan:[[-1.13,.791,.755,.757],[-.89,1.014,.726,.788],[-.37,1.365,.669,.811],[-.12,1.427,.653,.813],[.35,1.453,.651,.822],[.8,1.428,.657,.836],[1.05,1.372,.651,.842],[1.6,1.059,.66,.843],[1.79,.973,.675,.846],[1.87,.93,.682,.846]],suv:[[-1.19,.918,.784,.789],[-.95,1.176,.757,.832],[-.56,1.553,.72,.855],[-.31,1.64,.716,.86],[.33,1.672,.723,.861],[1.21,1.663,.726,.861],[1.73,1.635,.713,.858],[1.873,1.582,.716,.856],[2.135,1.117,.77,.838],[2.161,1.049,.784,.838]]};function Lu(i="coupe",t=16745993){const e=i==="coupe",n=i==="hatch",s=i==="suv",r=i==="sedan",o=n||s,a=n?.929:r?.974:s?1.016:1,c=s?.071:0,l=s?.419:.395,h=s?.398:.36,u=h-c,d=n?-.125:r?.068:s?.057:0,p=n?-.172:r?.072:s?.055:0,g=I=>I+Math.sign(I)*(d*me(Math.abs(I),0,.9)+p*me(Math.abs(I),1.8,2.2)),_=new _e,f=new Rh,m=(I,F,z)=>new vp({color:I,roughness:F,metalness:z,side:De}),S=I=>new Be({color:I,side:De,toneMapped:!1}),x=m(t,.19,.49),v=m(1054759,.085,.75),w=m(1579297,.38,.4),A=m(460554,.7,.05),P=m(4210761,.28,.72),T=m(12436691,.21,.82),E=S(16126500),y=S(16760176),C=m(10159380,.18,.28),B=S(16773842),H=S(5724775),J=m_(),q=Ea([[yn,.865,.586,.592],[-2.2,.924,.633,.666],[-2,.963,.666,.73],[-1.72,.98,.701,.825],[-1.38,.982,.742,.864],[-1.04,.964,.765,.831],[-.72,.936,.783,.791],[-.2,.917,.808,.788],[.47,.931,.826,.818],[.84,.962,.845,.855],[1.36,.998,.87,.92],[1.79,.991,.885,.923],[2.1,.973,.918,.934],[Te,.912,.932,.912]]),Y=(I,F=1)=>{if(e)return q(I,F);if(F===1)return q(I)+(s?.026:.015)*(1-me(Math.abs(I),.55,1.33));const z=s?.164:r?.055:.068;return q(I,F)+z+(F===2&&I<-.9?.062*me(-I,.9,1.4):0)},it=[yn,-2.26,-2.21,-2.14,-2.05,-1.95,-1.84],j=I=>{for(let F=0;F<=24;F++)it.push(I*Fs-l*Math.cos(Math.PI*F/24))};j(-1);for(let I=-9;I<=9;I++)it.push(I*.1);j(1),it.push(1.85,1.96,2.05,2.12,2.18,2.23,Te);const ut=I=>it[Math.round(I*(it.length-1))],vt=(I,F)=>I-Math.sign(I)*me(Math.abs(I),1.84,2.27)*.147*(F/.92)**4,_t=(I,F)=>{const z=Y(I)*F,L=jt(Y(I,2),Y(I,3),me(Math.abs(F),.43,.89))-.039*me(Math.abs(F),.9,1)-.014*F*F;return new Le(z,L,vt(I,z))};function zt(I){const F=Math.abs(Math.abs(I)-Fs);return F<=l?u+Math.sqrt(Math.max(0,l*l-F*F)):.156+.057*me(I,1.89,2.27)+(u-.156)*(1-me(F,l,l+.045))}function Ft(I,F,z){const L=_t(I,F),O=me(Math.abs(I),.68,1.02),k=.038*(1-me(z,.18,.65))+.04*(1-O)*me(z,.18,.48)*(1-me(z,.48,.7));return L.x-=F*(k+.092*me(I,1.82,Te)*(1-me(z,.204,.685))),L.y=z,L.z=vt(I,L.x),L}const te=it.length-1;f.patch(x,te,28,(I,F)=>_t(ut(I),2*F-1));for(const I of Fe){f.patch(x,te,8,(L,O)=>{const k=ut(L);return Ft(k,I,jt(zt(k),_t(k,I).y,O))});for(const L of Fe){const O=k=>{const X=k*Math.PI;return Ft(Fs*L-l*Math.cos(X),I,u+l*Math.sin(X))};f.patch(A,24,2,(k,X)=>{const D=O(k);return D.x-=I*X*.36,D}),f.trim(w,s?.036:.011,O,24),f.trim(s?w:x,s?.032:.01,k=>{const X=O(k);return X.y+=.016,X},24),f.box(A,.654*I,.407,Fs*L,.1,.618,.815)}f.box(w,.871*I,.148,0,.173,.066,2.025),f.patch(x,28,3,(L,O)=>{const k=jt(-.95,.95,L),X=Ft(k,I,.171+O*(.043+.16*L**5));return X.x+=I*(.007+.058*(1-O)),X});const F=(L,O,k)=>f.trim(A,.004,X=>Ft(L+k*Math.sin(X*Math.PI),I,jt(O,_t(L,I).y,X))),z=L=>{const O=_t(L,I).y-.079;f.trim(w,.016,k=>Ft(L+.147*k,I,O+.006*k),6),f.trim(r?T:P,.009,k=>Ft(L+.012+.123*k,I,O+.006*k+.005),6)};e?(f.trim(A,.004,L=>Ft(jt(-.75,.71,L),I,.232+.094*L**6)),F(-.75,.232,-.055),F(.71,.326,.055),z(.44)):(f.trim(A,.004,L=>Ft(jt(-.855,.883,L),I,.225+.087*L**5)),F(-.855,.225,-.042),F(.226,.228,-.029),f.trim(A,.004,L=>{const O=.883+.263*me(L,.38,.93);return Ft(O,I,jt(.312,_t(O,I).y,L))}),z(-.031),z(.871),s&&(f.box(w,I*.914,.2,0,.124,.132,1.98),f.box(T,I*.967,.185,0,.034,.026,1.947))),f.trim(x,.009,L=>Ft(-2.15+4.28*L,I,_t(-2.15+4.28*L,I).y-.012),48),f.trim(x,.009,L=>_t(-2.18+1.14*L,I*(.38+.22*L))),f.trim(A,.004,L=>_t(-2.2+1.31*L,I*(.69+.09*L)))}f.box(A,0,.163,0,1.52,.047,4.3),f.patch(x,28,8,(I,F)=>{const z=jt(.156,_t(yn,2*I-1).y,F),L=Ft(yn,1,z).x*(2*I-1);return new Le(L,z,vt(yn,L))});const qt=g_[i],nt=qt[0][0],rt=qt[qt.length-1][0],St=Ea(qt);function wt(I,F){const z=me(I,nt,nt+.45)*(1-me(I,rt-(o?.29:.53),rt));return new Le(St(I,2)*F,St(I)-z*(.025*F**2+.025*F**8),I)}function At(I,F,z){const L=wt(I,F),O=_t(I,F*St(I,3)/Y(I));return O.y-=.017,L.lerp(O,z).add(new Le(.018*F*Math.sin(z*Math.PI),0,0))}const Wt=o?-.403:-.246,$t=n?1.627:s?1.706:r?.908:.56,U=n?1.424:s?1.559:r?.833:.545,lt=n?1.681:s?1.775:r?1.435:1.162,ot=o?-1.032:-.897,st=n?w:x;f.patch(v,34,18,(I,F)=>wt(jt(nt,rt,I),2*F-1)),e||(f.patch(st,26,14,(I,F)=>{const z=wt(jt(Wt,$t,I),2*F-1);return z.y+=.006,z}),n||f.patch(v,18,12,(I,F)=>{const z=wt(jt(Wt+.095,$t-.19,I),1.79*F-.895);return z.y+=.011,z}));for(const I of Fe){f.patch(x,40,7,(X,D)=>At(jt(nt,rt,X),I,D));const F=(X,D)=>{const et=At(X,I,.12+.78*D);return et.x+=I*.009,et};f.patch(v,32,5,(X,D)=>F(jt(jt(Wt,ot,D),jt(U,lt,D),X),D));const z=r?T:w;f.trim(z,.012,X=>F(jt(ot,lt,X),1));const L=(X,D)=>{const et=F(X+.116*D,D);return et.x+=I*.009,et};if(e?f.trim(w,.017,X=>L(.35,X),7):(f.patch(w,2,7,(X,D)=>L(.084+.115*X,D)),f.trim(z,.012,X=>F(jt(Wt,U,X),0)),f.trim(z,.014,X=>F(jt(U,lt,X),X)),o&&f.trim(w,.024,X=>L(.994,X),9)),f.trim(st,.016,X=>wt(jt(nt+.034,rt-.041,X),I),36),s){for(const X of[-.32,.71,1.564])f.box(w,I*.576,St(X)+.023,X,.063,.086,.158);f.trim(w,.038,X=>wt(jt(-.39,1.64,X),I*.8).add(new Le(0,.065,0))),f.trim(T,.012,X=>wt(jt(-.39,1.64,X),I*.8).add(new Le(.031*I,.082,0)))}const O=s?.204:e?0:.101;f.trim(w,.026,X=>new Le(I*(.752+.26*X),.871+O+.039*X,-.683+.06*X),6);const k=new fs(1,16,10).scale(.137,.063,.086);f.add(n||s?w:x,k.translate(1.033*I,.932+O,-.604)),f.add(w,new fs(1,16,8).scale(.142,.046,.073).translate(I*1.032,.916+O,-.591)),f.add(T,new fs(1,16,8).scale(.112,.043,.018).translate(1.035*I,.932+O,-.534))}for(const I of[Wt,$t,rt-(o?.04:.134)])f.trim(w,.009,F=>wt(I,F*2-1),24);const Q=(I,F,z)=>new Le(I,F,vt(yn,I)-z);if(e){f.patch(A,24,3,(I,F)=>Q((2*I-1)*(.475-.1*F),.169+.24*F,.009)),f.patch(w,36,3,(I,F)=>Q((2*I-1)*.86,.114+.055*F,.075-.095*F));for(const I of Fe){f.patch(A,7,3,(F,z)=>Q(I*(.52+.278*F),.218+.2*z,.012)),f.patch(v,14,4,(F,z)=>Q(I*(.41+.424*F+.025*z),.448+.039*F+.113*z,.014)),f.patch(v,8,2,(F,z)=>{const L=Ft(yn+.304*F,I,.502+.042*F+.076*z);return L.x+=I*.008,L});for(let F=0;F<4;F++)f.trim(w,.008,z=>Q(I*(.55+.221*z),.234+F*.047,.019),4);f.trim(B,.011,F=>Q(I*(.46+.354*F),.534+.04*F,.022),12),f.trim(B,.007,F=>Q(I*(.66+.156*F),.51+.027*F,.02),6)}}if(!e){const I=s?.284:.194,F=s?.716:r?.541:.434,z=(L,O,k)=>{const X=s?.503:r?.363+.174*O:.562-.118*O;return Q((2*L-1)*X,jt(I,F,O),k)};if(f.patch(A,24,4,(L,O)=>z(L,O,.009)),s){for(let L=1;L<11;L++)f.trim(P,.017,O=>z(L/11,O,.029),5);f.box(T,0,.187,yn-.033,1.04,.066,.096)}else for(let L=1;L<8;L++)f.trim(r?P:w,.008,O=>z(O,L/8,.017),18);f.trim(r?T:w,.019,L=>z(L,1,.026)),n&&f.patch(w,28,3,(L,O)=>Q(1.084*(L-.5),.471+.071*O,.014)),f.patch(w,38,2,(L,O)=>Q((L*2-1)*.834,.134+.036*O,.049-.046*O));for(const L of Fe){const O=(k,X,D)=>{const et=L*(.528+.292*k);return Q(et,(s?.501:r?.459:.462)+(s?.014:.041)*k+(s?.18:.098)*X,D)};f.patch(v,12,3,(k,X)=>O(k,X,.017)),f.patch(v,10,3,(k,X)=>{const D=Math.max(0,(k-.3)/.7),et=Ft(yn+.214*D,L,O(1,X,0).y+.052*D);return et.x+=L*.006,et.z-=.012*(1-D),k<.3?O(1,X,.017).lerp(et,k/.3):et}),f.trim(B,.013,k=>O(k,.804,.031)),s?f.trim(B,.013,k=>O(.901,.808*k,.031),7):f.trim(B,.009,k=>O(.16+.52*k,.37,.032),7),f.patch(w,9,4,(k,X)=>Q(L*(.588+.216*k),I+.021+X*.18,.017)),f.trim(r?T:B,.009,k=>Q(L*(.614+.161*k),I+.103,.026),8)}}const mt=s?.427:r?.35:.302;f.box(A,0,mt,yn-.058,.544,.144,.026),f.add(J,new ze(.508,.113).rotateY(Math.PI).translate(0,mt,yn-.073));const ht=(I,F,z)=>new Le(I,F,vt(Te,I)+z),xt=Ea([[.194,-.033],[.29,.009],[.387,.029],[.51,.062],[.599,.072],[.69,.053],[.758,.02],[.832,.018],[.866,.019],[.912,0]]),Tt=(I,F,z=0)=>{const L=Math.min(1,Math.abs(I)/Ft(Te,1,F).x);return ht(I,F,z+xt(F)*(1-L**5))};f.patch(x,56,16,(I,F)=>{const z=_t(Te,2*I-1).y,L=jt(zt(Te),z,F),O=Ft(Te,1,L).x*(2*I-1);return Tt(O,L)});const kt=document.createElement("canvas");kt.width=kt.height=64;const R=kt.getContext("2d"),M=R.createLinearGradient(0,0,0,64);M.addColorStop(0,"#ff180000"),M.addColorStop(.38,"#ff18008a"),M.addColorStop(.5,"#ff1800ff"),M.addColorStop(.62,"#ff18008a"),M.addColorStop(1,"#ff180000"),R.fillStyle=M,R.fillRect(0,0,64,64);const G=new Be({map:new _n(kt),transparent:!0,opacity:.37,toneMapped:!1,depthWrite:!1,blending:Pa}),K=S(5638166);if(e){const I=L=>me(Math.abs(L),.644,.891),F=L=>.824+.012*L*L-.089*I(L);f.patch(w,54,3,(L,O)=>{const k=(2*L-1)*(.898+.014*O),X=jt(.77-.084*I(k),.872+.008*k*k,O);return Tt(k,X,.006)}),f.patch(C,54,5,(L,O)=>{const k=(2*L-1)*(.887+.021*O),X=jt(.778-.086*I(k),.86+.006*k*k,O);return Tt(k,X,.013+.008*Math.sin(O*Math.PI))});for(const L of Fe){f.patch(C,6,3,(O,k)=>{const X=Ft(Te-.176*O,L,.829+.032*k-.119*(1-k)*(1-O));return X.x+=L*.007,X.z+=(1-O)**4*.027,X}),f.trim(w,.003,O=>_t(1.527+.742*O,L*(.627+.014*O)),14),f.trim(w,.004,O=>{const k=L*(.585-.123*me(O,.63,1)),X=jt(.922,.678,O);return Tt(k,X,.026-.015*me(O,.5,.79))},18),f.patch(w,9,4,(O,k)=>{const X=L*(.706+.072*O+.092*k);return Tt(X,.425+.249*k+.038*O,.011)});for(let O=0;O<4;O++)f.trim(P,.006,k=>Tt(L*(.743+.056*k+.012*O),.494+.028*k+O*.042,.014),4)}const z=(L,O,k)=>f.patch(L,72,3,(X,D)=>{const et=(2*X-1)*(.864+.013*D),dt=me(Math.abs(et),.472,.71),bt=F(et)+O*(1+2*dt)*(D-.5);return Tt(et,bt,k)});z(E,.032,.026),z(y,.012,.031),f.patch(G,52,6,(L,O)=>{const k=(2*L-1)*.89;return Tt(k,F(k)+(.19+.063*I(k))*(O-.5),.041)}),f.trim(w,.004,L=>Tt(.928*(L-.5),.678,.006)),f.trim(x,.008,L=>Tt(1.52*(L-.5),.593+.007*(2*L-1)**2),28)}if(!e){const I=(L,O,k,X,D,et)=>{f.patch(L,36,2,(dt,bt)=>Tt(jt(O,k,dt),X+(bt-.5)*D,et))},F=(L,O,k,X,D,et)=>{f.patch(L,36,3,(dt,bt)=>{const ft=Jr*dt,at=X+D*(bt-.5);return Tt(O+at*Math.cos(ft),k+at*Math.sin(ft),et)})};if(n){I(v,-.88,.88,.776,.287,.008);for(const L of Fe){for(const[O,k]of[[.723,.106],[.497,.073]])F(C,L*O,.779,k-.011,.074,.019),F(E,L*O,.779,k,.046,.024),F(y,L*O,.779,k,.015,.028),F(T,L*O,.779,k-.038,.008,.031);I(G,L*.395,L*.842,.78,.285,.052)}}if(r){I(P,-.873,.873,.867,.146,.009),I(T,-.871,.871,.939,.016,.018);for(const L of Fe){for(const O of[.825,.889])I(C,L*.267,L*.868,O,.058,.017),I(E,L*.276,L*.858,O,.035,.028),I(y,L*.283,L*.849,O,.012,.032);I(G,L*.271,L*.864,.852,.215,.042),f.trim(T,.012,O=>Tt(.815*L,.792-.162*O,.022)),f.trim(w,.004,O=>Tt(L*(.539-.055*O),.791-.309*O,.014)),f.trim(P,.01,O=>Tt(L*(.793-.442*O),.514,.013))}I(K,-.291,.291,.951,.018,.016)}if(s){I(w,-.683,.683,.887,.118,.016);for(const L of Fe){const O=(k,X,D,et)=>{f.patch(k,5,8,(dt,bt)=>Tt(L*(X+D*(dt-.5)),.505+.465*bt,et))};O(w,.773,.217,.016),O(C,.777,.161,.025);for(const k of[.749,.814])O(E,k,.042,.031),O(y,k,.013,.038);I(E,.522*L,.827*L,.947,.042,.033),I(y,.534*L,.824*L,.947,.011,.038),f.patch(G,18,6,(k,X)=>Tt(L*(.772+.215*(X-.5)),.515+.444*k,.06)),f.trim(A,.006,k=>Tt(L*(.624-.068*k),1-.618*k,.021))}}for(const L of Fe)f.trim(T,.011,O=>Tt(L*.084*O,(s?.86:n?.751:.826)+.054*O,.037),6),I(C,L*.608,L*.805,.392,.033,.021),f.patch(C,12,3,(O,k)=>{const X=Math.max(0,(O-.5)*2),D=(s?.606:r?.793:.707)+.064*X+(s?.298:.125)*k*(1-.56*X),et=Ft(Te-.187*X,L,D);return et.x+=L*.006,O<.5&&(et.x=jt(L*(s?.847:.863),et.x,O*2)),et.z=vt(Te-.187*X,et.x)+.022*(1-X),et});if(f.box(w,0,.571,Te+.074,.29,.025,.026),o){const L=St($t),O=s?2.072:2.095,k=(X,D)=>{const et=X*2-1;return new Le(.746*et,L+.031-.061*et*et-.035*D,jt($t-.091,O,D)-.062*et*et)};f.patch(w,27,5,k),f.patch(w,27,3,(X,D)=>k(X,1).add(new Le(0,-.046*D,0))),f.patch(A,27,5,(X,D)=>k(X,D).add(new Le(0,-.046,0))),f.trim(K,.012,X=>k(.301+.398*X,1).add(new Le(0,-.021,.002)),13),f.trim(w,.014,X=>wt(rt-.059-.059*X,-.118+.802*X).add(new Le(0,.013,.016))),f.trim(A,.008,X=>wt(rt-.055-.065*X,.012+.757*X).add(new Le(0,.013,.016)))}f.patch(w,38,4,(L,O)=>Tt(.862*(L*2-1),.176+.162*O,.025));const z=(L,O,k,X,D,et)=>{f.add(L,new Ms(X,X,D,24).rotateX(Math.PI/2).translate(O,k,et))};if(n)for(const L of Fe)z(T,L*.085,.215,.075,.174,Te+.006),z(A,L*.085,.215,.063,.06,Te+.067);else if(s){f.patch(T,18,3,(L,O)=>Tt((L*2-1)*(.507+.099*O),.141+.119*O,.046));for(let L=-2;L<=2;L++)I(w,L*.158-.05,L*.158+.05,.199,.039,.058)}else for(const L of Fe)I(T,L*.461,L*.747,.255,.079,.042),I(A,L*.481,L*.729,.255,.059,.053)}for(const I of Fe){const F=e?.601:.39;f.patch(H,8,2,(z,L)=>Tt(I*(.476+.096*z),F+.026*L,.026))}f.patch(w,18,3,(I,F)=>{const z=(2*I-1)*(.314+.068*Math.sin(Math.PI*F));return Tt(z,.32+.24*F,.012)}),f.box(A,0,.438,Te+.064,.535,.146,.023),f.add(J,new ze(.508,.113).translate(0,.438,Te+.077));for(const I of Fe)f.box(B,.205*I,.514,Te+.082,.035,.006,.007);if(e){let I=function(z,L){const O=me(Math.abs(z),.701,.864);return Tt(z,jt(.131+.067*O,F(z),L),.078-.052*L-.074*O*(1-L))};f.patch(w,36,5,(z,L)=>{const O=1.394*(z-.5);return ht(O,.891+.086*L+.009*(O/.7)**6,-.105+.167*L)}),f.patch(w,36,4,(z,L)=>{const O=1.394*(z-.5);return ht(O,.91+.069*L+.009*(O/.7)**6,.004+.058*L)}),f.trim(w,.012,z=>ht(1.394*(z-.5),.977+.009*(2*z-1)**6,.062),32),f.trim(K,.009,z=>ht(.466*(z-.5),.901,.015),8);const F=z=>.348+.072*me(Math.abs(z),.275,.402)-.177*me(Math.abs(z),.644,.854);f.patch(w,50,5,(z,L)=>I((z*2-1)*.855,L)),f.patch(A,28,2,(z,L)=>{const O=I((z*2-1)*.855,0);return O.z-=L*.31,O}),f.trim(P,.008,z=>I((z*2-1)*.843,1),40),f.trim(w,.024,z=>I((z*2-1)*.856,0),40);for(let z=-2;z<=2;z++)f.box(A,.163*z,.218,Te+.049,.019,.192,.083,-.03*z);for(const z of Fe){const L=.595*z;f.patch(A,8,3,(k,X)=>{const D=I(z*(.335+.381*k),.066+.78*X);return D.z+=.011,D});const O=new Jc(.078,.009,8,24).scale(1.058,1,1);f.add(T,O.translate(L,.227,Te+.088)),f.add(P,new Ms(.085,.085,.14,26,1,!0).rotateX(Math.PI/2).scale(1.058,1,1).translate(L,.227,Te+.017)),f.add(A,new Do(.078,24).scale(1.058,1,1).translate(L,.227,Te+.077))}}if(f.build(_),!e)for(const I of _.children){const F=I.geometry,z=F.getAttribute("position");for(let L=0;L<z.count;L++)z.setXYZ(L,z.getX(L)*a,z.getY(L)+c,g(z.getZ(L)));F.computeVertexNormals()}const ct=new Rh;function tt(I,F,z=32){for(let L=1;L<F.length;L++){const[O,k]=F[L-1],[X,D]=F[L];ct.patch(I,z,1,(et,dt)=>new Le(jt(O,X,dt),Math.cos(Jr*et)*jt(k,D,dt),Math.sin(Jr*et)*jt(k,D,dt)))}}tt(A,[[-.116,.264],[-.132,.326],[-.101,.36],[.101,.36],[.132,.326],[.136,.269]]),tt(P,[[.136,.275],[.136,.256],[.061,.256],[.061,0]]),tt(T,[[.138,.271],[.138,.266]]),tt(w,[[.136,.264],[.073,.21],[.073,.086]]),tt(w,[[.122,.056],[.122,0]]),tt(T,[[.124,.034],[.124,.029]],16),ct.box(w,.085,.14,0,.034,.113,.067);const It=s?6:r?10:5;for(let I=0;I<It;I++){const F=I*Jr/It;for(const z of r||n?[0]:Fe){const L=F+(s?.136:.27)*z+(n?.151:0),O=new Le(.113,.038*Math.cos(F),.038*Math.sin(F)),k=new Le(.13,.267*Math.cos(L),.267*Math.sin(L)),X=new gn(.036,s?.046:n?.064:.026,O.distanceTo(k));X.lookAt(k.clone().sub(O));const D=O.lerp(k,.5);ct.add(r||s?T:w,X.translate(D.x,D.y,D.z)),ct.trim(n?T:P,n?.009:.004,et=>new Le(.133+.017*et,jt(.035*Math.cos(F),k.y,et),jt(.035*Math.sin(F),k.z,et)),2)}}const gt=new _e;ct.build(gt);const Lt=[];for(const I of Fe)for(const F of Fe){const z=new _e;z.position.set(I*.838*a,h,g(F*Fs));const L=gt.clone();L.scale.set(I*a,h/.36,h/.36),z.add(L),_.add(z),Lt.push(L)}return{group:_,setColor(I){x.color.setHex(I)},update(I,F,z,L){for(const O of Lt){O.rotation.x-=I*L/h;const k=O.parent;k.position.z<0&&(k.rotation.y=-F*.38)}H.color.setHex(I<0?15792383:5724775),G.opacity=z?.98:.37,E.color.setHex(z?16724787:16126500),y.color.setHex(z?16773092:16757348),K.color.setHex(z?16728371:5638166)}}}const We=6e3,Fn={lake:["충주호","호수와 산길","Chungju Lake"],river:["탄금호","완만한 강변길","Tangeum Lake"],spa:["수안보","굽이치는 산길","Suanbo"]},ur={lake:[{start:0,name:"충주댐 입구",detail:"댐과 수문"},{start:680,name:"충주나루",detail:"선착장과 유람선"},{start:1800,name:"계명산 숲길",detail:"소나무와 굽잇길"},{start:2850,name:"충주호 횡단교",detail:"수평선 너머로"},{start:3670,name:"호반터널",detail:"터널 조명과 울림"},{start:4250,name:"심항산 전망대",detail:"호숫가 정자"},{start:4910,name:"종댕이길",detail:"숲속 출렁다리"},{start:5430,name:"충주 사과길",detail:"호반 사과밭"}],river:[{start:0,name:"중앙탑공원",detail:"탑평리 칠층석탑"},{start:680,name:"탄금호 조정장",detail:"수상 레인과 보트"},{start:1510,name:"남한강 물길",detail:"호숫가 굽잇길"},{start:2270,name:"창동리",detail:"강변 숲길"},{start:2850,name:"탄금호 강변교",detail:"수면 위 다리"},{start:3670,name:"하방 습지",detail:"낮은 물가"},{start:4450,name:"탄금공원",detail:"강변 산책로"},{start:5330,name:"탄금대 가는 길",detail:"강변을 따라"}],spa:[{start:0,name:"수안보 온천",detail:"온천천변길"},{start:680,name:"벚꽃길",detail:"분홍빛 가로수"},{start:1420,name:"석문천 계곡",detail:"산자락 오르막"},{start:2180,name:"포암산 자락",detail:"전망 굽잇길"},{start:2940,name:"송림 고갯길",detail:"숲속 연속 커브"},{start:3670,name:"월악터널",detail:"산 아래 터널"},{start:4430,name:"미륵리",detail:"미륵대원지 방면"},{start:5430,name:"물탕공원 앞",detail:"온천 마을"}]};let se="lake",Cn=ur[se];const ci=i=>ge.euclideanModulo(i,We);function Mo(i){const t=ci(i);for(let e=Cn.length-1;e>0;e--)if(t>=Cn[e].start)return e;return 0}const __=[[950,0],[950,-175],[950,-265],[878,-400],[770,-470],[580,-510],[445,-645],[310,-835],[80,-930],[-130,-905],[-285,-810],[-395,-810],[-530,-955],[-715,-990],[-830,-870],[-780,-670],[-825,-545],[-940,-400],[-940,-160],[-940,150],[-940,450],[-940,720],[-940,1e3],[-940,1260],[-940,1380],[-815,1480],[-595,1350],[-450,1070],[-300,935],[-140,905],[25,980],[240,960],[405,790],[565,675],[715,615],[850,510],[915,390],[930,270],[950,150],[950,75]],v_=[[0,10],[320,10],[780,15],[1320,9],[1630,13],[2230,65],[2850,20],[3670,20],[4250,40],[4610,31],[4960,34],[5610,10],[We,10]],x_=[[690,400],[690,120],[685,-160],[640,-510],[560,-890],[395,-1190],[160,-1340],[-120,-1320],[-420,-1160],[-630,-875],[-715,-560],[-718,-240],[-700,90],[-620,460],[-475,760],[-250,1100],[0,1290],[265,1280],[489,1100],[630,800],[685,590]],M_=[[970,255],[970,-5],[915,-182],[790,-302],[815,-488],[925,-675],[887,-854],[694,-915],[470,-835],[238,-860],[87,-1027],[-90,-1100],[-284,-1022],[-361,-858],[-501,-737],[-745,-738],[-953,-610],[-991,-395],[-865,-227],[-696,-145],[-660,30],[-775,183],[-859,365],[-807,578],[-661,723],[-436,731],[-295,639],[-139,704],[-19,899],[185,949],[385,836],[570,775],[764,791],[926,684],[966,496]],y_=[[0,5],[1310,5],[1730,12],[2070,7],[2430,16],[2850,9],[3670,9],[4030,5],[5080,5],[5570,14],[6e3,5]],S_=[[0,9],[550,9],[1010,13],[1460,21],[2030,79],[2380,104],[2870,58],[3250,84],[3670,64],[4250,39],[4580,30],[4980,37],[5470,9],[6e3,9]];function ba(i,t){const e=new Xc(i.map(([h,u])=>new N(h,0,u)),!0);e.arcLengthDivisions=Math.ceil(We*4/i.length)*i.length;const n=[0],s=[t[0][1]];let r=0;for(let h=1;h<=We;h++){h>t[r+1][0]&&r++;const[u,d]=t[r],[p,g]=t[r+1],_=ge.lerp(d,g,ge.smoothstep(h,u,p));n.push(n[h-1]+Math.sqrt(1-(_-s[h-1])**2)),s.push(_)}const o=n[We]/e.getLength(),a=n.slice(0,We).map((h,u)=>e.getPointAt(h/n[We]).multiplyScalar(o).setY(s[u])),c=a.map((h,u)=>a[ci(u+1)].clone().sub(a[ci(u-1)]).normalize()),l=c.map((h,u)=>{const d=c[ci(u+10)],p=c[ci(u-10)];return((d.z-p.z)*h.x-(d.x-p.x)*h.z)/20});return{points:a,tangents:c,curvature:l}}const tl={lake:ba(__,v_),river:ba(x_,y_),spa:ba(M_,S_)};let cs=tl.lake;function yo(i){se=i,cs=tl[i],Cn=ur[i]}function E_(i){return tl[i].points.filter((t,e)=>e%10===0).map(({x:t,z:e})=>[t,e])}function Ch(i){const t=ci(i);return se!=="river"&&t>=3670&&t<4250}function we(i){const t=ci(i),e=Math.floor(t),n=(e+1)%We,s=cs.points[e].clone().lerp(cs.points[n],t-e),r=cs.tangents[e].clone().lerp(cs.tangents[n],t-e).normalize(),o=new N(-r.z,0,r.x).normalize();return{position:s,forward:r,right:o}}const pi={coupe:{name:"스포츠 쿠페",note:"시원한 가속과 날렵한 코너링",top:180,power:1,turn:1,voice:1,hood:1.19,lift:0},hatch:{name:"해치백",note:"짧은 차체와 가벼운 핸들링",top:165,power:.91,turn:1.16,voice:1.24,hood:1.3,lift:.14},sedan:{name:"세단",note:"부드러운 출발과 안정적인 순항",top:175,power:.84,turn:.88,voice:.89,hood:1.28,lift:.12},suv:{name:"SUV",note:"높은 시야와 묵직한 움직임",top:155,power:.76,turn:.78,voice:.76,hood:1.52,lift:.38}},Zr=2.2,Ph=4.48,Lh=[52,86,124,158,192];class No{model;constructor(t="coupe"){this.model=t}distance=0;odometer=0;speed=0;offset=Zr;yaw=0;steer=0;gear=0;rpm=900;braking=!1;reverseWait=0;impactRecovery=0;reset(){this.speed=this.yaw=this.steer=this.gear=0,this.offset=Zr,this.rpm=900,this.braking=!1,this.impactRecovery=this.reverseWait=0}step(t,e){const{top:n,power:s,turn:r}=pi[this.model],o=n/3.6,a=Math.abs(this.speed);if(this.braking=t.down&&this.speed>=0||t.up&&this.speed<0,(!t.down||t.up)&&(this.reverseWait=0),this.braking&&a>0||t.up&&t.down)this.speed=Math.sign(this.speed)*Math.max(0,a-13*e);else if(t.up){const x=a/o;this.speed=Math.min(o,a+s*(8.8-4.5*x-1.5*x**2)*e)}else if(t.down)this.reverseWait+=e,(this.reverseWait>=.35||this.speed<0)&&(this.speed=-Math.min(10,a+5*e),this.braking=!1);else{const x=1.15+a*.045+a**2*8e-4;this.speed=Math.sign(this.speed)*Math.max(0,a-x*e)}const c=Number(t.right)-Number(t.left),l=cs.curvature[Math.floor(ci(this.distance))],h=Math.sign(this.speed);this.impactRecovery=Math.max(0,this.impactRecovery-e),this.steer=ge.damp(this.steer,this.impactRecovery?0:c,10,e);const u=this.offset<0?-Zr:Zr,d=c?0:ge.clamp((u-this.offset)*.8,-1,1),p=ge.clamp(l*a*a*.075,-1.25,1.25),g=this.steer*r*(5.4/(13+a))+h*(d-p)/(5+a),_=ge.clamp(g,-.24,.24)*Math.min(a/5,1);this.impactRecovery||(this.yaw=ge.damp(this.yaw,_,9,e));const f=this.speed*e;if(this.odometer+=Math.abs(f),this.distance+=f*Math.cos(this.yaw)/(1-this.offset*l),this.offset+=f*Math.sin(this.yaw),Math.abs(this.offset)>Ph){const x=Math.sign(this.offset);this.offset=x*Ph,this.speed*=.62,this.yaw=-x*h*.135,this.steer=0,this.impactRecovery=.24}const m=this.speed*3.6;this.gear=m<0?-1:m===0?0:Lh.findIndex(x=>m<x)+1;const S=this.gear<0?900-105*m:900+6100*m/(Lh[this.gear-1]??52);this.rpm=ge.damp(this.rpm,S,12,e)}}function ao(i){i.removeFromParent();const t=new Set;i.traverse(e=>{if(e instanceof Qt||e instanceof kd||e instanceof ou){e instanceof di&&t.add(e),t.add(e.geometry);for(const n of Array.isArray(e.material)?e.material:[e.material]){t.add(n);for(const s of Object.values(n))s instanceof ke&&t.add(s)}}});for(const e of t)e.dispose()}const or=[{name:"귤색",hex:16745993},{name:"진주색",hex:15199733},{name:"코발트 블루",hex:1204718},{name:"사과 레드",hex:14161712},{name:"청록색",hex:638632},{name:"흑연색",hex:3357258}],So={morning:"아침",day:"낮",sunset:"노을",night:"밤"},Eo={clear:"맑음",fog:"안개",rain:"비",snow:"눈"},In={course:"lake",departure:0,model:"coupe",paint:0,time:"sunset",weather:"clear"};function b_(i){const t={...In};if(!i||typeof i!="object")return t;const e=i;return typeof e.course=="string"&&Object.hasOwn(Fn,e.course)&&(t.course=e.course),typeof e.model=="string"&&Object.hasOwn(pi,e.model)&&(t.model=e.model),typeof e.time=="string"&&Object.hasOwn(So,e.time)&&(t.time=e.time),typeof e.weather=="string"&&Object.hasOwn(Eo,e.weather)&&(t.weather=e.weather),typeof e.paint=="number"&&or[e.paint]&&(t.paint=e.paint),typeof e.departure=="number"&&ur[t.course][e.departure]&&(t.departure=e.departure),t}const Oe=i=>document.getElementById(i);function w_(){const i=Oe("preview-scene"),t=new Au({antialias:!0}),e=new gc,n=new je(25,1,.1,5200),s=new ro,r=new xu;let o=1139;const a=Cu(e,()=>ge.seededRandom(o++)),c=new ro(16768979,1.85);c.position.set(-5,5,2);const l=new ro(13887487,1.5);l.position.set(4,3,-4);const h=new Qt(new Ms(4.8,5,.28,80),new $c({color:2503747,specular:2571082,shininess:24}));h.position.y=.86;const u=new Qt(new Yc(3.32,3.34,96),new Be({color:7853044,side:De}));u.rotation.x=-Math.PI/2,u.position.y=1.007;const d=new Qt(new ze(3.6,6.5),new Qe({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p; void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){vec2 d=max(abs(p)-vec2(.32,.56),0.);gl_FragColor=vec4(.005,.009,.02,.88*(1.-smoothstep(.06,.44,length(d))));}"}));d.rotation.x=-Math.PI/2,d.position.y=.014;const p=new _e;p.position.y=1,p.add(d),e.add(p,s,s.target,r,c,l,h,u);const g=t.domElement;i.replaceChildren(g);let _,f,m=.88,S,x=0,v=In,w=0,A=0;const P=matchMedia("(prefers-reduced-motion:no-preference)");function T(){if(Oe("garage").hidden||!Oe("panel").hasAttribute("open"))return;const C=i.clientWidth,B=i.clientHeight;if(!C||!B)return;const H=C/B;(n.aspect!==H||Number(g.dataset.width)!==C)&&(t.setPixelRatio(Math.min(1.65,devicePixelRatio,Math.sqrt(39e4/(C*B)))),t.setSize(C,B,!1),g.dataset.width=String(C),n.aspect=H,n.updateProjectionMatrix());const J=Math.max(v.model==="suv"?7.25:6.62,13.9/H);n.position.set(0,2.82,J),n.lookAt(0,1.8+pi[v.model].lift*.36,0),p.rotation.y=m,Ru(e,s,r,v.time,v.weather,0,0),a(n,performance.now()/1e3,v.time,v.weather),t.render(e,n)}function E(C){!P.matches||!["rain","snow"].includes(v.weather)||(C-A>=50&&(T(),A=C),w=requestAnimationFrame(E))}function y(){cancelAnimationFrame(w),S=void 0}return g.onpointerdown=C=>{S===void 0&&(S=C.pointerId,x=m-C.clientX*.013,g.setPointerCapture(C.pointerId))},g.onpointermove=C=>{C.pointerId===S&&(m=x+C.clientX*.013,T())},g.onpointerup=g.onlostpointercapture=g.onpointercancel=C=>{C.pointerId===S&&(S=void 0)},new ResizeObserver(T).observe(i),{stop:y,show(C){y(),v=C;const B=or[C.paint].hex;!_||f!==C.model?(_&&ao(_.group),_=Lu(C.model,B),f=C.model,p.add(_.group)):_.setColor(B),T(),w=requestAnimationFrame(E)}}}const T_={morning:"M2 17h20M5 21h14M6 17a6 6 0 1 1 12 0M12 7V2m-2 2 2-2 2 2M4 8l-2-2m18 2 2-2",day:"M7 12a5 5 0 1 1 10 0 5 5 0 1 1-10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1",sunset:"M2 17h20M6 21h12M6 17a6 6 0 1 1 12 0M12 2v6m-2-2 2 2 2-2M4 9 2 7m18 2 2-2",night:"M21 15A10 10 0 0 1 9 3a9.5 9.5 0 1 0 12 12ZM18 3v6m-3-3h6",clear:"M7 12a5 5 0 1 1 10 0 5 5 0 1 1-10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1",fog:"M4 6h14M2 10h9m4 0h7M5 14h15M2 18h5m4 0h7",rain:"M6 15a4 4 0 1 1 0-8 6 6 0 0 1 11.5 1 3.5 3.5 0 0 1 1 7M9 14l-2 6m7-6-2 6m6-3-1 4",snow:"M12 1v22M2 6l20 12M2 18 22 6M9 3l3 3 3-3M9 21l3-3 3 3M2 10l4-2-1-4m17 10-4 2 1 4M2 14l4 2-1 4M22 10l-4-2 1-4"};function A_(i){let t,e={...In};function n(h,u,d,p){const g=Object.keys(u).map(_=>{const f=document.createElement("button");f.dataset.option=_;const m=T_[_];return f.innerHTML=(p?'<svg viewBox="0 0 24 24"><path d="'+m+'"/></svg>':"")+u[_],f.onclick=()=>{d(_),c()},Oe(h).append(f),f});return _=>g.forEach(f=>f.setAttribute("aria-pressed",String(f.dataset.option===_)))}const s=n("times",So,h=>e.time=h,!0),r=n("weathers",Eo,h=>e.weather=h,!0),o=n("models",{coupe:"쿠페",hatch:"해치백",sedan:"세단",suv:"SUV"},h=>e.model=h,!1),a=or.map(({name:h,hex:u},d)=>{const p=document.createElement("button");return p.title=h,p.setAttribute("aria-label",h),p.style.setProperty("--paint","#"+u.toString(16).padStart(6,"0")),p.onclick=()=>{e.paint=d,c()},Oe("paints").append(p),p});function c(){s(e.time),r(e.weather),o(e.model),a.forEach((u,d)=>u.setAttribute("aria-pressed",String(d===e.paint)));const h=pi[e.model];Oe("handling").textContent=h.note+"  ·  "+h.top+" km/h",Oe("paint-name").textContent=or[e.paint].name,Oe("car-caption").textContent=h.name+"   /   "+So[e.time]+" · "+Eo[e.weather];try{t??=w_(),t.show(e)}catch(u){console.warn(u),Oe("preview-hint").textContent="3D 미리보기를 열 수 없습니다"}}function l(h){Oe("car-panel").hidden=!h,Oe("weather-panel").hidden=h,Oe("car-tab").setAttribute("aria-pressed",String(h)),Oe("weather-tab").setAttribute("aria-pressed",String(!h))}return Oe("car-tab").onclick=()=>l(!0),Oe("weather-tab").onclick=()=>l(!1),Oe("save-trip").onclick=()=>i(e),{open(h,u,d){e={...h},Oe("save-trip").textContent=d?"적용하고 계속 주행":"선택 완료",l(u),c(),Oe(u?"car-tab":"weather-tab").focus({preventScroll:!0})},close(){t?.stop()}}}const Dh=new Map([["ArrowUp","up"],["ArrowDown","down"],["ArrowLeft","left"],["ArrowRight","right"]]);function R_(i,t,e){const n={up:!1,down:!1,left:!1,right:!1};let s,r=0,o=0;t.onpointerdown=g=>{!e()||s!==void 0||g.button!==0||(s=g.pointerId,r=g.clientX,t.setPointerCapture(g.pointerId))},t.onpointermove=g=>{s===g.pointerId&&(o=Math.max(-1.42,Math.min(1.42,(g.clientX-r)*3/Math.min(t.clientWidth,900))))};function a(){s=void 0,o=0}t.onlostpointercapture=t.onpointerup=t.onpointercancel=g=>{s===g.pointerId&&a()};const c=new Set,l=new Map,h=Array.from(i.querySelectorAll("[data-control]")),u=g=>g.dataset.control;function d(){const g=new Set([...c,...l.values()]);for(const _ of h){const f=u(_);n[f]=g.has(f),_.classList.toggle("held",n[f])}}function p(){a(),c.clear(),l.clear(),d()}window.addEventListener("keydown",g=>{const _=Dh.get(g.key);!_||g.metaKey||g.altKey||g.ctrlKey||!e()||(g.preventDefault(),g.repeat||(c.add(_),d()))}),window.addEventListener("keyup",g=>{const _=Dh.get(g.key);_&&c.delete(_)&&d()}),i.addEventListener("contextmenu",g=>g.preventDefault());for(const g of h)g.onpointerdown=_=>{!e()||_.button!==0||(_.preventDefault(),g.setPointerCapture(_.pointerId),l.set(_.pointerId,u(g)),d())},g.onpointermove=_=>{if(!e()||!l.has(_.pointerId)||!g.hasPointerCapture(_.pointerId))return;const f=h.find(S=>{if(S.parentElement!==g.parentElement)return!1;const x=S.getBoundingClientRect();return _.clientX>=x.left-5&&_.clientX<=x.right+5&&_.clientY>=x.top-12&&_.clientY<=x.bottom+12}),m=f?u(f):void 0;l.get(_.pointerId)!==m&&(l.set(_.pointerId,m),d())},g.onlostpointercapture=g.onpointerup=g.onpointercancel=_=>{l.delete(_.pointerId)&&d()};return{input:n,release:p,lookAngle:()=>o}}const $r=i=>document.getElementById(i);function C_(i){const t=E_(i),e=c=>{const l=t.map(d=>d[c]),h=Math.min(...l),u=Math.max(...l);return{center:(h+u)/2,size:u-h}},n=e(0),s=e(1),r=Math.min(191/n.size,231/s.size),o=([c,l])=>[120+(c-n.center)*r,140+(l-s.center)*r].join(" "),a="M"+t.map(o).join(" L")+" Z";return`
    <defs>
      <pattern width="16" height="16" patternUnits="userSpaceOnUse" id="grid">
        <path d="M16 0H0V16" stroke="#a0d2ed" stroke-width=".5" opacity=".18"/>
      </pattern>
      <linearGradient id="lake" x1="0" y1="0" x2=".4" y2="1">
        <stop stop-color="${i==="spa"?"#2b625a":"#215376"}"/><stop offset="1" stop-color="#102937"/>
      </linearGradient>
    </defs>
    <rect width="240" height="280" fill="url(#grid)" stroke="none"/>
    <path d="${a}" stroke="#6bd7f520" stroke-width="12" fill="url(#lake)"/>
    <path d="${a}" stroke="#87e7ff" stroke-width="2.2"/>
    <g class="map-label"><text x="120" y="139">${Fn[i][0]}</text>
    <path d="${i==="spa"?"M100 155l9-10 9 10 10-14 12 14":"M104 149q4 -4 8 0t8 0t8 0t8 0m-32 5q4 -4 8 0t8 0t8 0t8 0"}" stroke="#6dd7ff88" stroke-width="1.4"/></g>
    `+ur[i].map(({start:c},l)=>`<g class="marker" transform="translate(${o(t[c/10])})">
      <circle r="20" fill="transparent" stroke="none"/><circle r="10.5" stroke-width="1.5"/>
      <text y="4">${l+1}</text></g>`).join("")}function P_(i){const t=$r("path-map"),e=$r("stops");let n="lake",s=0;const r=Object.keys(Fn).map(a=>{const c=document.createElement("button");return c.dataset.course=a,c.innerHTML=`<b>${Fn[a][0]}</b><small>${Fn[a][1]}</small>`,c.onclick=()=>o(a),$r("routes").append(c),c});function o(a){r.forEach(d=>d.setAttribute("aria-pressed",String(a===d.dataset.course))),$r("route-caption").textContent=Fn[a][2].toUpperCase(),t.innerHTML=C_(a);const c=Array.from(t.querySelectorAll(".marker"));e.replaceChildren();const l=n===a?s:0,h=ur[a].map((d,p)=>{const g=document.createElement("button");return g.innerHTML=`<span>0${p+1}</span><b>${d.name}</b><small>${d.detail}</small>`,g.onclick=c[p].onclick=()=>i(a,p),g.onfocus=g.onmouseenter=c[p].onmouseenter=()=>u(p),g.setAttribute("aria-current",String(n===a&&p===s)),e.append(g),g});function u(d){h.forEach((p,g)=>{p.classList.toggle("highlight",g===d),c[g].classList.toggle("highlight",g===d)})}u(l)}return(a,c)=>{n=a,s=c,o(n),r.find(l=>l.dataset.course===n)?.focus({preventScroll:!0})}}const Ss=i=>document.getElementById(i),Ct=Ss("map").getContext("2d"),Os=Ct.canvas.width/2,Bs=[];function L_(i){const{position:t,forward:e,right:n}=we(i.distance);Ct.clearRect(0,0,420,420),Ct.save(),Ct.translate(Os,260),Ct.rotate(-i.yaw),Bs.length=0;for(let a=-280;a<=450;a+=6){const c=i.distance+a,l=we(c).position.sub(t),h=Mo(c),u=se==="spa"?h>1&&h<6?245:34:se==="river"?h===4?19:41:h===3?19:h===2||h===4?245:46+13*Math.sin(c/28);Bs.push({x:l.dot(n)-i.offset,y:-l.dot(e),coast:u})}Ct.beginPath();for(const a of Bs)Ct.lineTo(a.x-a.coast,a.y);Ct.lineTo(-650,-650),Ct.lineTo(-650,650),Ct.closePath(),Ct.fillStyle="#1c637c99",Ct.fill(),Ct.lineWidth=2,Ct.strokeStyle="#6eeaff59",Ct.stroke();for(let a=0;a<5;a++){Ct.beginPath();for(const c of Bs)Ct.lineTo(c.x+27+a*37+8*Math.cos(c.y/42+a),c.y);Ct.strokeStyle="rgba(184,213,218,.17)",Ct.stroke()}Ct.beginPath();for(const a of Bs)Ct.lineTo(a.x,a.y);Ct.shadowColor="#0fb5ed",Ct.shadowBlur=9,Ct.strokeStyle="#060e1d",Ct.lineWidth=24,Ct.stroke(),Ct.shadowBlur=0,Ct.strokeStyle="#87e7ff",Ct.lineWidth=12,Ct.stroke();const s=(Mo(i.distance)+1)%Cn.length,r=Cn[s].start,o=(r-i.distance%We+We)%We;if(o<290&&o>40){const a=we(r).position.sub(t);Ct.translate(a.dot(n)-i.offset,-a.dot(e)),Ct.rotate(i.yaw),Ct.globalAlpha=Math.min(1,(o-40)/35),Ct.beginPath(),Ct.arc(0,0,31,0,Math.PI*2),Ct.fillStyle="#ffbf29",Ct.fill(),Ct.lineWidth=5,Ct.strokeStyle="#111a2b",Ct.stroke(),Ct.font="800 42px Barlow,sans-serif",Ct.textAlign="center",Ct.fillStyle="#111a2b",Ct.fillText(String(s+1),0,15)}Ct.restore(),Ct.lineWidth=1,Ct.strokeStyle="#caedff22",Ct.beginPath();for(let a=0;a<=420;a+=60)Ct.moveTo(0,a),Ct.lineTo(420,a),Ct.moveTo(a,0),Ct.lineTo(a,420);Ct.stroke(),Ct.beginPath(),Ct.moveTo(Os,226),Ct.lineTo(Os+25,289),Ct.lineTo(Os,278),Ct.lineTo(Os-25,289),Ct.closePath(),Ct.strokeStyle="#182031",Ct.lineWidth=8,Ct.stroke(),Ct.fillStyle="#fff",Ct.fill()}for(let i=0;i<=56;i++){const t=i%4===0,e=document.createElementNS("http://www.w3.org/2000/svg","path");if(e.setAttribute("transform","rotate("+(140+i*(260/56))+" 120 120)"),e.setAttribute("d","M217 120h-"+(t?10:4)),e.setAttribute("stroke",i>48?"#ff745c":t?"#fff":"#ffffff88"),e.setAttribute("stroke-width",t?"2.5":"1"),Ss("ticks").append(e),i%8===0){const n=(140+i*260/56)*Math.PI/180,s=document.createElementNS("http://www.w3.org/2000/svg","text");s.textContent=String(i/8),s.setAttribute("x",String(120+78*Math.cos(n))),s.setAttribute("y",String(124+78*Math.sin(n))),Ss("ticks").append(s)}}function Kr(i,t){const e=Ss(i);e.textContent!==t&&(e.textContent=t)}function el(i){Kr("speed",String(Math.round(Math.abs(i.speed)*3.6))),Kr("gear",i.gear<0?"R":i.gear?String(i.gear):"N"),Kr("section",Cn[Mo(i.distance)].name),Kr("distance",(i.odometer/1e3).toFixed(2)),Ss("revs").style.strokeDasharray=260*i.rpm/7e3+" 360",Ss("hint").style.opacity=i.odometer>55?"0":"1",L_(i)}const Vs=()=>Math.random()*2-1;function D_(i){const t=i.sampleRate,e=i.createBuffer(1,t*2,t),n=e.getChannelData(0),s=[1,.85,.32,.98,.4,.32,.88,.39];for(let r=0;r<320;r++){const o=Math.round(t*(r/160+.00115*(1+Vs()))),a=s[r%8]*(1+Vs()*.23),c=112+13*Vs();for(let l=0;l<t*.019;l++){const h=l/t,u=Math.sin(2*Math.PI*c*h)+.34*Math.sin(2*Math.PI*262*h);n[(o+l)%n.length]+=a*Math.exp(-245*h)*(u+Vs()*.34)}}return e}function I_(i){const t=new GainNode(i,{gain:0}),e=new GainNode(i),n=new DynamicsCompressorNode(i,{threshold:-12,knee:6,ratio:5});e.connect(n).connect(t).connect(i.destination);const s=new AudioBufferSourceNode(i,{buffer:D_(i),loop:!0,playbackRate:900/2400}),r=new BiquadFilterNode(i,{type:"lowpass",frequency:470,Q:-3}),o=new GainNode(i,{gain:.22});s.connect(new BiquadFilterNode(i,{type:"highpass",frequency:32})).connect(r).connect(o).connect(e),s.start();const a=i.createBuffer(2,i.sampleRate*3,i.sampleRate);for(let f=0;f<2;f++){const m=a.getChannelData(f);for(let S=0;S<m.length;S++)m[S]=Vs()}const c=(f,m)=>{const S=new AudioBufferSourceNode(i,{buffer:a,loop:!0}),x=new BiquadFilterNode(i,{type:"bandpass",frequency:f,Q:m}),v=new GainNode(i,{gain:0});return S.connect(x).connect(v).connect(e),S.start(0,Math.random()*a.duration),{level:v.gain,frequency:x.frequency}},l=c(250,.55),h=c(1050,1.2),u=c(2900,.4),d=c(160,.7),p=new GainNode(i,{gain:0}),g=new DelayNode(i,{delayTime:.104}),_=new BiquadFilterNode(i,{type:"lowpass",frequency:1350});return e.connect(p).connect(g).connect(_),_.connect(n),_.connect(new GainNode(i,{gain:.46})).connect(g),{ctx:i,master:t,engine:s,exhaust:r,motor:o,wind:l,tyre:h,rain:u,thud:d,send:p}}class U_{mix;playing=!1;level=.5;previousSpeed=0;prepare(){if(!(typeof AudioContext>"u"))try{this.mix??=I_(new AudioContext);const{ctx:t}=this.mix;t.state!=="running"&&t.resume().catch(()=>{})}catch{this.playing=!1}}start(){this.prepare(),this.previousSpeed=0,this.playing=!0,this.volume(this.level)}volume(t){if(this.level=Math.max(0,Math.min(1,t)),!this.mix)return;const{master:e,ctx:n}=this.mix;e.gain.setTargetAtTime(this.playing?this.level:0,n.currentTime,.025)}pause(){this.playing=!1,this.volume(this.level)}update(t,e,n="clear"){if(!this.mix||!this.playing)return;const{ctx:s,engine:r,exhaust:o,motor:a,wind:c,tyre:l,rain:h,thud:u,send:d}=this.mix,p=s.currentTime,g=Math.abs(t.speed),_=g/50,f=e&&!t.braking?1:0,m=t.braking?1:Math.abs(t.steer)*.65;r.playbackRate.setTargetAtTime(pi[t.model].voice*t.rpm/2400,p,.036),o.frequency.setTargetAtTime(340+245*f+t.rpm*.028,p,.06),a.gain.setTargetAtTime(.19+.14*f,p,.055),h.level.setTargetAtTime(n==="rain"&&!Ch(t.distance)?.1+_*.07:0,p,.14),c.level.setTargetAtTime(.045*f+.3*_**2,p,.12),c.frequency.setTargetAtTime(145+185*_,p,.15),l.level.setTargetAtTime(_*(.06+.19*m),p,.06),l.frequency.setTargetAtTime(740+790*m,p,.05),d.gain.setTargetAtTime(Ch(t.distance)?.48:0,p,.09),Math.abs(t.offset)>3.1&&g<this.previousSpeed*.8&&g>1&&(u.level.cancelScheduledValues(p),u.level.setTargetAtTime(.8+_,p,.004),u.level.setTargetAtTime(0,p+.012,.06)),this.previousSpeed=g}}const co=5481,N_=new N(0,1,0);function Du(i,t){const e=(1-ge.smoothstep(Math.abs(i-co),6,11))*(1-ge.smoothstep(t,17,25));return-.12+Math.max(0,t-7)*.23*(1-e)}function F_(){const i=document.createElement("canvas").getContext("2d");i.canvas.width=768,i.canvas.height=180,i.fillStyle="#c92524",i.fillRect(0,0,768,180),i.strokeStyle=i.fillStyle="#fff8e4",i.lineWidth=5,i.strokeRect(9,9,750,162);for(const e of[75,113])i.beginPath(),i.ellipse(e,103,37,46,e<90?-.4:.4,0,Math.PI*2),i.fill();i.font='900 126px "Pretendard Variable","Noto Sans CJK KR",sans-serif',i.textAlign="center",i.fillText("충주 사과",447,136,530),i.fillStyle="#bad961",i.beginPath(),i.ellipse(110,41,24,10,-.55,0,Math.PI*2),i.fill();const t=new _n(i.canvas);return t.colorSpace=Pe,new Qt(new ze(5.5,1.29),new Be({map:t}))}function O_(i){const t=new ki;t.position.copy(we(5575).position);const e=new _e;t.addLevel(e,0),t.addLevel(new _e,580,.1),i.add(t);const n=new fe,s=new fe,r=[],o=[],a=[];function c(v,w,A=0){const{position:P,forward:T,right:E}=we(v);n.position.copy(P).sub(t.position).addScaledVector(E,w),n.position.y+=Du(v,w),n.quaternion.setFromRotationMatrix(new ie().lookAt(P,P.clone().add(T.setY(0)),N_)),n.rotateY(A),n.updateMatrix()}function l(v,w,A,P,T,E,y,C,B=0){s.position.set(w,A,P),s.scale.set(T,E,y),s.rotation.x=B,s.updateMatrix(),v.push({matrix:n.matrix.clone().multiply(s.matrix),color:C})}let h=305;const u=()=>ge.seededRandom(h++),d=(v,w,A,P)=>l(o,v,w,A,P,P*.95,P,u()<.66?16724765:15471896);for(let v=0;v<4;v++){const w=10+v*5.3;for(let A=5437+v*2;A<5720;A+=5.8){if(v<2&&A>co-19&&A<co+8)continue;c(A,w,u()*.5);const P=1.94+u()*.48;l(r,0,.85,0,.28,2.55,.26,4859673);for(let T=0;T<4;T++){const E=T*1.57+.41,y=.94*Math.cos(E),C=.94*Math.sin(E);if(l(a,y,P,C,1.22,1+u()*.3,1.2,u()>.5?5401141:4087081),v<2)for(let B=0;B<3;B++){const H=E+(B-1)*.92;d(y+Math.cos(H)*1.07,P-.55+u()*.78,C+Math.sin(H)*1.07,.125)}}l(a,0,P+.87,0,1.37,1.04,1.53,7176252)}}c(co,12.5,-.64);const p=16771256,g=13248543;l(r,0,-.1,0,6,1.2,4.6,7561553),l(r,0,1.96,-.61,5.5,3.16,2.7,8145204),l(r,0,2,.78,4.93,2.35,.18,2627597),l(r,0,3.68,0,6,.25,4.5,g),l(r,0,4.33,1.91,5.63,1.4,.15,p);const _=F_();_.position.set(0,4.33,2),_.applyMatrix4(n.matrix),e.add(_);for(const v of[-2.53,2.53])l(r,v,1.8,2,.13,3.25,.13,p);for(let v=0;v<13;v++){const w=v%2?p:g;l(r,(v-6)*.46,3.39,1.78,.46,.14,2.35,w,.31),l(r,(v-6)*.46,2.91,2.88,.46,.3,.1,w)}l(r,0,.95,1.64,4.9,.97,1.16,11954744);for(let v=-2;v<=2;v++){l(r,v*.91,1.59,1.69,.85,.38,.92,15972706,.25);for(let w=-2;w<=2;w++)for(let A=-1;A<=1;A++)d(v*.91+w*.155,1.85-.05*A,1.73+A*.21,.093)}const f=new Xe({flatShading:!0}),m=document.createElement("canvas").getContext("2d");m.canvas.width=m.canvas.height=128,m.fillStyle="#a9a9a9",m.fillRect(0,0,128,128);for(let v=0;v<3500;v++){const w=75+Math.round(u()*180);m.fillStyle="rgb("+[w,w,w]+")",m.fillRect(u()*128,u()*128,u()*6,u()*4)}const S=new _n(m.canvas),x=new Xe({map:S});for(const[v,w]of[[r,new gn],[a,new fi(1,1)],[o,new fi(1,0)]]){const A=new di(w,v===a?x:f,v.length);v.forEach(({matrix:P,color:T},E)=>{A.setMatrixAt(E,P),A.setColorAt(E,new Pt(T))}),A.castShadow=!0,e.add(A)}}const{sin:rn,cos:ar}=Math,{smoothstep:Ln,lerp:nl}=ge,B_=new N(0,1,0);function Ih(i,t){const e=document.createElement("canvas").getContext("2d");if(e.canvas.width=384,e.canvas.height=512,e.fillStyle="#2d2424",e.beginPath(),e.moveTo(183,512),e.lineTo(191,10),e.lineTo(201,512),e.fill(),t)for(let s=0;s<95;s++){const r=390-4*s,o=(.5+i()*.5)*(1.4+120*Math.pow(r/390,1.05)),a=s%2?-1:1,c=o*(.15+i()*.54);e.strokeStyle="#292524",e.lineWidth=2,e.beginPath(),e.moveTo(192,r),e.lineTo(192+a*o,r+c),e.stroke();for(let l=0;l<56;l++){const h=i(),u=192+a*(o*h+i()*16),d=r+c*h+i()*14,p=Math.floor(12+i()*19+h*10+15*s/95);e.fillStyle="rgb("+p+","+(p+13)+","+(p+6)+")",e.beginPath(),e.moveTo(u,d-4),e.lineTo(u+a*(i()*16+4),d+12+i()*28),e.lineTo(u-a*(i()*13),d+12),e.fill()}}else for(let s=0;s<80;s++){const r=i()*Math.PI*2,o=i()**.55,a=192+ar(r)*137*o,c=210+rn(r)*148*o;e.strokeStyle="#34272a",e.lineWidth=5,e.beginPath(),e.moveTo(192,430-i()*90),e.lineTo(a,c),e.stroke();for(let l=0;l<320;l++){const h=i()*6.28,u=i()**.59*50,d=Math.round(22+i()*22+(230-c)*.095+(l%3===0?19:0));e.fillStyle="rgb("+d+","+(d+10)+","+(Math.floor(d*.64)+5)+")",e.fillRect(a+ar(h)*u,c+rn(h)*u,3+i()*7,3+i()*6)}}const n=new _n(e.canvas);return n.colorSpace=Pe,new Be({map:n,alphaTest:.38,side:De})}function Iu(i){const t=document.createElement("canvas").getContext("2d");t.canvas.width=t.canvas.height=512,t.fillStyle="#756d60",t.fillRect(0,0,512,512);for(let n=0;n<5e4;n++){const s=Math.floor(i()*100+105),r=i()*(n<4e3?35:4);t.fillStyle="rgba("+s+","+s+","+s+",.45)",t.fillRect(i()*512,i()*512,r,r*.6)}const e=new _n(t.canvas);return e.wrapS=e.wrapT=Zs,e}function Uu(i){return i<=405||i>=5460&&i<=5880||i>=4480&&i<=4630||i>=680&&i<=1320}function Nu(i,t,e){const n=Math.abs(t);if(n<6.3)return e-.12;const s=Ln(n,6.3,12),r=Math.min(Ln(i,1500,1880),1-Ln(i,2580,2850));if(se==="spa"&&Uu(i)&&t>0&&t<=31)return e-.13;if(se==="river"&&t>0)return e-.17+(n-6.3)*(.15+.09*rn(i*.04))+s*rn(i*.16);if(t<0){if(se==="spa"&&n<=34){const h=Ln(i,1280,1580)*(1-Ln(i,4170,4460));return e-.18+s*(h*(.49*(n-7)+3.5*rn(i*.046))-.17*(n-7))}const l=Ln(n,6.3,36);return e-.15-l*(e+4)+s*(r*7+1.7*rn(i*.11))}const o=.52+.14*rn(i*.06)+.24*rn(i*.019)+.08*ar(n*.3),a=e-.17+(n-6.3)*(o+r*.7)+s*(1.4*rn(i*.22)+.5*ar(i*.53+n*.5));if(se!=="lake")return a;const c=Ln(i,5390,5430)*(1-Ln(i,5720,5770));return nl(a,e+Du(i,n),c)}function Fu(){return se==="spa"?[3670,4250]:se==="river"?[2850,3670]:[2850,4250]}function z_(i,t){const[e,n]=Fu(),s=new Xe({map:Iu(t),vertexColors:!0,side:De}),r=[-44,-34,-27,-20,-13,-9,-6.3,-5.8,5.8,6.3,8,11,16,22,31,43,54,64];for(let o=0;o<We;o+=250){const a=[],c=[],l=[],h=[];for(let p=o;p<=o+250;p+=5){const g=we(p);for(let _=0;_<r.length;_++){const f=r[_],m=g.position.clone().addScaledVector(g.right,f);if(m.y=f===64?-4:Nu(p,f,m.y),p>e-80&&p<=e||p>=n&&p<n+80){const v=Math.min(1,Math.abs(p-(p<=e?e:n))/80);f>6.3&&(m.y=nl(g.position.y-(f-6.3)*1.3,m.y,v))}const S=a.length/3;if(p>o&&_>0&&_!==8&&(p<=e||p>n)){const v=S-r.length;h.push(v-1,v,S,S,S-1,v-1)}const x=new Pt(Math.abs(f)<7?10327168:f<0||f>16?3360301:4474673);x.multiplyScalar(.7+t()*.5),a.push(m.x,m.y,m.z),l.push(x.r,x.g,x.b),c.push(f/9,p/10)}}if(!h.length)continue;const u=new de;u.setAttribute("position",new Gt(a,3)),u.setAttribute("uv",new Gt(c,2)),u.setAttribute("color",new Gt(l,3)),u.setIndex(h),u.computeVertexNormals();const d=new Qt(u,s);d.receiveShadow=!0,i.add(d)}}function k_(i,t){const[e,n]=Fu(),s=Ih(t,!0),r=Ih(t,!1),o=new Xe({color:5524036,flatShading:!0}),a=new fi(1,0),c=new ze(1,1).translate(0,.5,0),l=new fe;for(let h=0;h<We;h+=200){const u=we(h+100).position,d=new ki;d.position.copy(u);const p=new _e,g=[[],[],[]];for(let _=h;_<h+200;_+=2.5){if(_>=e-40&&_<=n+40||se==="spa"&&Uu(_))continue;const f=we(_),m=se==="spa"?_>1320&&_<3670:se==="lake"&&_>1720&&_<2810,S=rn(_*.042)+rn(_*.021)<-1.3;for(let x=0;x<6;x++){if(x===4&&!m&&(!S||_<300||_>4300||_>670&&_<1220)||se==="river"&&x===4||se==="river"&&x!==3&&t()<.6||se==="lake"&&_>=5430&&_<=5725&&x!==3)continue;const v=[7.3+t()*2.6,10+t()*6,16+t()*11,28+t()*13,-9-t()*6,8+t()*2][x],w=Nu(_,v,f.position.y);if(w<1)continue;const A=f.position.clone().addScaledVector(f.right,v).sub(u);if(A.y=w-u.y,l.position.copy(A),x===0){if(t()<.45)continue;const y=.21+t()*.72;l.scale.set(.85,y,1.05),l.rotation.set(t(),t(),t()),l.updateMatrix(),g[2].push(l.matrix.clone());continue}if(x===1&&t()>.39)continue;const P=x===5,T=P?1:t()<(m?.9:.56)?0:1,E=P?1.8+t()*2.1:5+t()*8+(m?4:0);l.position.y-=P?.77:1.4,l.scale.set(E*(P?1.42:T?.85:.72),E,1),l.rotation.set(0,t()*Math.PI,0);for(let y=0;y<2;y++)l.rotation.y+=Math.PI/2,l.updateMatrix(),g[T].push(l.matrix.clone())}}g.forEach((_,f)=>{if(!_.length)return;const m=new di(f===2?a:c,[s,r,o][f],_.length);_.forEach((S,x)=>{m.setMatrixAt(x,S),m.setColorAt(x,new Pt().setScalar(.69+.52*t()))}),m.castShadow=!0,p.add(m)}),d.addLevel(p,0),d.addLevel(new _e,820,.08),i.add(d)}}function H_(i,t){const e=[],n=[],s=[],r=[],o=[-64,-50,-41,-33,-27,-21,-15,-11,-9,-7,-5,-3,0,3,5,7,9,11,15,21,27,33,41,50,64],a=(h,u,d,p)=>{const{position:g,right:_}=we(h);g.addScaledVector(_,u),e.push(g.x,g.y+d,g.z),s.push(u/9,(h-d)/10);const f=new Pt(p?5393218:3227182).multiplyScalar(.72+t()*.47);r.push(...f.toArray())},c=h=>Math.abs(h)<9?2.5+7.65*Math.sqrt(1-(h/9)**2):Math.abs(h)===9?1.6:-Math.min(50,(Math.abs(h)-9)*2.6);for(let h=3670;h<=4250;h+=4){const u=Math.min(Ln(h,3670,3720),1-Ln(h,4200,4250));for(let d=0;d<o.length;d++){const p=o[d],g=nl(c(p),49-.033*p*p+5*rn(h*.06+p*.2)+t()*4,u),_=e.length/3,f=_-o.length;h>3670&&d>0&&n.push(f-1,f,_,_,_-1,f-1),a(h,p,g,u<.32||Math.abs(p)>36)}}for(const h of[3670,4250])for(const u of[-1,1]){const d=e.length/3;a(h,u*8.9,2.5,!0),a(h,u*8.9,-45,!0),a(h,u*25,-45,!0),n.push(d,d+1,d+2)}const l=new de;l.setAttribute("position",new Gt(e,3)),l.setAttribute("uv",new Gt(s,2)),l.setAttribute("color",new Gt(r,3)),l.setIndex(n),l.computeVertexNormals(),i.add(new Qt(l,new Xe({map:Iu(t),vertexColors:!0,side:De,flatShading:!0})))}function V_(i){const t=new fi(1,3),e=t.getAttribute("position");for(let s=0;s<e.count;s++)e.setY(s,e.getY(s)*(.88+.11*rn(17*e.getX(s))+.07*ar(13*e.getZ(s))));t.computeVertexNormals();const n=new Xe({color:3359813,flatShading:!0});for(const[s,r,o,a,c]of[[250,-216,150,93,61],[-150,389,270,99,55],[116,80,121,69,21],[-385,-115,173,120,74],[-960,705,118,234,68]]){const l=new Qt(t,n);l.scale.set(o,c,a),l.rotateOnAxis(B_,s),l.position.set(s,-c*.26,r),i.add(l)}}function G_(i,t){z_(i,t),k_(i,t),se!=="river"&&H_(i,t),se==="lake"&&(V_(i),O_(i))}const Ce=16119277,On=1862823,bo=2308176,wn=5660526,wa=13557484,lo=16747305;function il(i){const t=[],e=[];function n(r,o,a,c,l,h,u,d=0,p=0){t.push(new ie().set(l,0,0,o,d,h,0,a,0,-p,u,c,0,0,0,1)),e.push(new Pt(r))}function s(){const r=new di(new gn,new Xe,t.length);t.forEach((o,a)=>{r.setMatrixAt(a,o),r.setColorAt(a,e[a])}),i.add(r)}return{block:n,build:s}}function Ou(i,t,e,n,s,r,o){const a=document.createElement("canvas").getContext("2d");a.canvas.width=768,a.canvas.height=228;const c=a.createLinearGradient(0,0,0,228);c.addColorStop(0,"#075688"),c.addColorStop(1,"#073d76"),a.fillStyle=c,a.fillRect(0,0,768,228),a.fillStyle="#088dc0",a.beginPath(),a.moveTo(0,168),a.bezierCurveTo(312,82,500,274,768,135),a.lineTo(768,228),a.lineTo(0,228),a.fill(),a.strokeStyle="#b2d7ef",a.lineWidth=5,a.strokeRect(5,5,758,218),a.fillStyle="#fff",a.textAlign="center",a.font='900 138px "Noto Sans CJK KR", sans-serif',a.fillText(t,384,139,688),a.font="bold 43px sans-serif",a.fillText(e,384,201);const l=new _n(a.canvas);l.colorSpace=Pe,l.anisotropy=4;const h=new Qt(new ze(o,o*228/768),new Be({map:l}));h.position.set(n,s,r),i.add(h)}function W_(i,t){const e=t.map(s=>{const r=new ze(1,1,1,14),o=r.getAttribute("position");for(let a=0;a<o.count;a++){const c=.5-o.getY(a),l=Math.min(1,c*1.4);o.setXYZ(a,s+o.getX(a)*(15.7+5*c**6),.12+16.5*(1-l)**1.15,6+23*l+18*c**7)}return r}),n=new Qe({transparent:!0,depthWrite:!1,fog:!0,uniforms:{...zc.clone(yt.fog),time:{value:0}},vertexShader:`
      #include <fog_pars_vertex>
      varying vec2 p;
      void main() {
        p = vec2(uv.x, 1.-uv.y);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,fragmentShader:`
      #include <fog_pars_fragment>
      uniform float time;
      varying vec2 p;
      float noise(vec2 q){
        vec3 r=fract(vec3(q.xyx)*vec3(.1031,.11369,.13787));
        r+=dot(r,r.yzx+19.19);
        return fract((r.x+r.y)*r.z);
      }
      void main() {
        vec2 q = vec2(p.x*40., p.y*11.-time*5.);
        float flow = mix(noise(floor(q)), noise(floor(q)+vec2(0.,1.)), fract(q.y));
        float foam = smoothstep(.41,.78,p.y+flow*.2);
        vec3 color = mix(vec3(.40,.61,.81),vec3(1.,.95,.94),flow*.53+foam*.48);
        float fade = (1.-smoothstep(.75,1.,p.y)) * (1.-smoothstep(.36,.51,abs(p.x-.5)));
        gl_FragColor = vec4(color, fade * (.72+.25*flow));
        #include <fog_fragment>
      }
    `});return i.add(new Qt(Pu(e),n)),n.uniforms.time}function X_(i){const t=new _e;t.position.set(558,0,-224);const{block:e,build:n}=il(t);e(10195594,-50,7,-3,421,21,12),e(11840418,157,4,0,21,10,15),e(11840418,153,9,0,15,13,15);for(let o=-25;o<15;o++){if(o>=-6&&o<6)continue;const a=5+o*10,c=[11511453,12103590,11511711,11314590][Math.abs(o)%4];e(c,a,10,11,9.95,24,19,0,25),e(9274493,a,3.3,22.5,9.95,7.4,10,0,7.7),e(7893357,a+4.83,10,20.63,.29,23,.72,0,24),e(13551037,a+4.54,10,20.63,.32,23,.76,0,24),e(5524295,a,1,30.1,9.92,2.5,2.5,0,2.6)}for(let o=-3;o<=3;o++){const a=o*20;e(11183516,a,9,15,4.1,23,13.6,0,28),e(14538184,a,14.7,0,4.5,30,15),e(15326159,a,27.6,1,7.8,6,14),e(wn,a,25.3,1,7.9,.5,14.5),e(bo,a,28.2,1,8,1.9,14.3);for(const c of[-3.7,-1.28,1.28,3.7])e(wa,a+c,28.2,8.2,.32,2,.4);for(const c of[-1,1])e(On,a+2.27*c,31,1,4.6,1,15.6,-1.55*c);if(e(Ce,a,30,1,9.3,.42,15.8),o!==3){e(2172467,a+10,18,-.3,16,8,6),e(3438496,a+10,14,2,15.6,12,6);for(let c=0;c<5;c++)e(2246495,a+10,10+c*2.3,5.2,15.6,.48,1);e(8550768,a+10,7.4,14.8,16,18,5,0,25.8)}}const s=W_(t,[-30,-10,30]);e(9537151,-48,21.65,0,396,1.8,14),e(wa,-48,22.6,0,396,.41,14.5);for(const o of[-6.8,6.8]){e(On,-48,24,o,396,.37,.45);for(let a=-246;a<=150;a+=6)e(wn,a,23.3,o,.26,1.35,.26)}for(let o=-229;o<149;o+=20)e(wn,o,25.4,6.4,.26,5.4,.26),e(16769700,o,28,6.4,1.15,.53,.89);e(15394267,134,27,0,18,10,15),e(bo,134,30,0,19,4,15.5),e(On,134,32.5,0,21,1.3,17.5);for(let o=0;o<=6;o++)e(Ce,125+3*o,30,7.9,.42,4,.42);e(wn,138,37,0,.52,9,.52),e(lo,138,41.5,0,.78,.9,.78),e(8551541,96,14.6,16,53,15.9,19),e(wa,96,22.6,16,53.5,.44,19.5);for(const o of[69.7,122.3])e(13090739,o,13,20,1.2,18,15);Ou(t,"충 주 댐","CHUNGJU DAM",96,14.8,26,50),e(14209223,154,15.7,1,14,.7,14),e(On,154,17.3,8,14,.42,.36);for(let o=0;o<=6;o++)e(wn,147+2.25*o,16.5,8,.27,1.48,.27),e(11116433,149+2.4*o,5.9,14,2.39,11-o,14);n();const r=new ki;return r.position.copy(t.position),t.position.set(0,0,0),r.addLevel(t,0).addLevel(new _e,1500),i.add(r),s}function q_(){const i=new _e,{block:t,build:e}=il(i),n=new pu;n.moveTo(-4.7,16),n.lineTo(-4.7,-8),n.quadraticCurveTo(-4.7,-15,0,-19),n.quadraticCurveTo(4.7,-15,4.7,-8),n.lineTo(4.7,16),n.closePath();for(const[r,o,a]of[[-1,2,On],[1,1.48,Ce]]){const c=new qc(n,{depth:o,bevelEnabled:!1,curveSegments:6});c.rotateX(-Math.PI/2).translate(0,r,0),i.add(new Qt(c,new Xe({color:a})))}for(let r=0;r<2;r++){const o=25-r*5,a=3.82+r*2.85,c=8.2-r*.85;t(Ce,0,a,-1,c,2.91,o),t(bo,0,a+.26,-1,c+.21,1.24,o+.11);for(let l=0;l<=o;l+=2.5)t(Ce,0,a+.26,l-1-o/2,c+.28,1.34,.28);t(On,0,a+1.22,-1,c+.95,.4,o+1.43),t(Ce,0,a+1.52,-1,c+1,.21,o+1.51)}for(const r of[-4.56,4.56]){t(Ce,r,3.49,-2,.13,.14,27);for(let o=-15;o<12;o+=2)t(Ce,r,3,o,.14,1,.14);t(lo,r,5.66,-5,.85,.71,5),t(wn,r,1.9,-12,.52,1.38,.55)}t(On,0,9.2,-6,2.6,2,3),t(lo,0,10.4,-6,2.71,.68,3.11),t(Ce,0,10.3,4,.22,4.7,.22),t(Ce,0,11.2,4,3.1,.3,.42),t(lo,0,12,3,.24,1.05,2),e();const s=new Qt(new Do(1,24),new Be({transparent:!0,color:1578794,opacity:.45,depthWrite:!1}));return s.geometry.rotateX(-Math.PI/2).scale(6.2,1,21.2),s.position.y=.14,i.add(s),i}function Y_(i){const t=we(962),e=new ki;e.position.set(t.position.x,0,t.position.z),e.rotation.y=Math.atan2(-t.right.z,t.right.x);const n=new _e;e.addLevel(n,0).addLevel(new _e,1050),i.add(e);const{block:s,build:r}=il(n),o=t.position.y;s(8550768,-18,o-5,0,16,9,22),s(15458769,-18,o+1.95,0,14,5.1,19),s(bo,-18,o+2.6,0,14.3,2.66,19.3);for(let h=0;h<5;h++)s(Ce,-24.9+3.45*h,o+2.6,0,.24,2.8,19.6);s(On,-18,o+4.75,0,16,.95,21),s(Ce,-18,o+5.4,0,16.2,.42,21.2),s(wn,-18,o+7.5,8.5,11.9,3.9,2.6),Ou(n,"충주나루","CHUNGJU NARU",-18,o+7.5,9.92,11.8);for(let h=0;h<=6;h++){const u=9.42-h*3.14;s(Ce,-18,o+2.56,u,14.6,3.05,.22),s(16037751,-18,o+3.69,u-.72,14.45,.09,1.16)}for(const h of[-23.1,-19.7,-16.25,-12.8])s(15388836,h,o+3.75,9.75,2.77,.16,.13),s(Ce,h,o+3.11,9.75,3.41,.085,.12);s(8479815,-18,o+.69,9.54,14.25,.78,.62),s(Ce,-18,o+1.16,9.55,14.46,.15,.86),s(Ce,-18,o-.28,10.41,16,.49,2.73),s(10786437,-8.46,o-.31,9.84,3.14,.57,3.87);for(const h of[-24.7,-11.25])s(wn,h,o+2.06,10.87,.27,4.65,.27);s(On,-18,o+4.57,10.68,16,.38,1.86);for(let h=0;h<=8;h++)s(9072213,-25+h*1.75,o+4.14,10.31,.19,.39,2),h<5&&s(wn,-25.6+h*1.8,o+.52,11.59,.14,1.07,.14);s(Ce,-22,o+1.1,11.59,7.2,.12,.13),s(12562591,-18,o-4.92,11.08,16.1,.46,.58),s(9930363,-40,(o+1.1)/2,0,31,.54,4.2,o-2.1);for(const h of[-2,2]){s(Ce,-40,(o+3.4)/2,h,31,.21,.21,o-2.1);for(let u=0;u<=10;u++)s(wn,-55.5+3.1*u,2.14+u*(o-2.1)/10,h,.16,1.24,.16)}s(8612692,-56,.69,0,7.4,1.9,50),s(On,-56,.49,0,7.8,.67,50.3);for(let h=-24;h<=24;h+=4)s(wn,-59.8,1.15,h,1.2,1.7,.98),s(Ce,-52.58,2.24,h,.2,1.41,.2);for(const h of[-13.5,13.5])s(Ce,-52.6,2.9,h,.17,.17,21);r();const a=q_();a.position.set(-66,0,-2);const c=a.clone(),l=new Qt(new ze(21,53),new Qe({transparent:!0,depthWrite:!1,fog:!0,uniforms:zc.clone(yt.fog),vertexShader:`
      #include <fog_pars_vertex>
      varying vec2 p;
      void main() {
        p = uv;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,fragmentShader:`
      #include <fog_pars_fragment>
      varying vec2 p;
      void main() {
        float edge = abs(p.x-.5);
        float wave = edge - .44 + p.y*.27 + .014 * sin(89.*p.y);
        float fade = exp(-abs(wave)*31.)*p.y*smoothstep(0.,.23,1.-p.y);
        gl_FragColor=vec4(.95,.86,.77, .77*fade);
        #include <fog_fragment>
      }
    `}));return l.geometry.rotateX(-Math.PI/2),l.position.set(0,.17,-12),c.add(l),n.add(a,c),h=>{const u=h*.055+.42;a.position.y=Math.sin(h*1.71)*.09,c.position.set(-166+55*Math.cos(u),.1*Math.sin(h*1.26),92*Math.sin(u)),c.rotation.y=Math.atan2(-55*Math.sin(u),92*Math.cos(u))}}function J_(i){const t=X_(i),e=Y_(i);return n=>{t.value=n,e(n)}}const Fo=new N(0,1,0),wo=[-1,1],dn=9457721,ds=13269058,Sc=1529671,Uh=12532e3,En=(i,t)=>i.clone().addScaledVector(Fo,t),Z_=(i,t)=>new N(i.z-t.z,0,t.x-i.x).normalize();function To(i,t,e=0){const{position:n,right:s}=we(i);return n.addScaledVector(s,-t).addScaledVector(Fo,e)}function Ec(i,t){const e=t.clone().setY(0).normalize(),n=e.clone().cross(Fo);return(s,r,o)=>En(i,r).addScaledVector(n,s).addScaledVector(e,o)}class Bu{group=new _e;parts=[];beam(t,e,n,s,r){const o=new ie().lookAt(t,e,t.x===e.x&&t.z===e.z?new N(0,0,1):Fo);o.scale(new N(n,s,t.distanceTo(e))).setPosition(t.clone().lerp(e,.5)),this.parts.push({transform:o,color:new Pt(r)})}post(t,e,n,s,r){this.beam(En(t,e),En(t,n),s,s,r)}sign(t,e,n,s){const r=document.createElement("canvas");r.width=768,r.height=192;const o=r.getContext("2d");o.fillStyle="#382219",o.fillRect(0,0,768,192),o.strokeStyle="#d59a4b",o.lineWidth=6,o.strokeRect(10,10,748,172),o.textAlign="center",o.textBaseline="middle",o.font='bold 124px "Noto Serif CJK KR", serif',o.fillStyle="#fff0b4",o.fillText(n,384,106,690);const a=new _n(r);a.colorSpace=Pe;const c=new Qt(new ze(s,s/4),new Be({map:a}));c.position.copy(t),c.lookAt(e.clone().setY(t.y)),this.group.add(c)}install(t,e,n){const s=new di(new gn,new Xe,this.parts.length);this.parts.forEach(({transform:o,color:a},c)=>{s.setMatrixAt(c,o),s.setColorAt(c,a)}),s.castShadow=s.receiveShadow=!0,this.group.add(s);const r=new ki;r.position.copy(e),this.group.position.copy(e).negate(),r.addLevel(this.group,0),r.addLevel(new _e,n,.1),t.add(r)}}function bc(i,t,e,n){const s=Z_(t,e),r=Math.ceil(t.distanceTo(e)/3.4);i.beam(t,e,n,.35,dn);for(const o of wo){const a=t.clone().addScaledVector(s,(n/2-.1)*o),c=e.clone().addScaledVector(s,(n/2-.1)*o);for(const l of[.58,1.28])i.beam(En(a,l),En(c,l),.12,.12,ds);for(let l=0;l<=r;l++)i.post(a.clone().lerp(c,l/r),-.4,1.34,.16,dn)}}function $_(i,t){const e=[],n=[],s=[],r=(c,l,h)=>{const u=5.7+3.2*h*h+.96*(l*(1-h))**4,d=6.4*l*(1-h),p=6.4*(1-h);return[t(d,u,p),t(p,u,-d),t(-d,u,-p),t(-p,u,d)][c]};for(let c=0;c<4;c++)for(let l=0;l<36;l++){const h=l/18-1,u=(l+1)/18-1,d=r(c,h,0),p=r(c,u,0);i.beam(d,p,.23,.26,3619144),i.beam(En(d,-.23),En(p,-.23),.18,.17,Sc),l%2===0&&i.beam(En(d,-.29),En(r(c,h,.34),-.59),.19,.19,ds);for(let g=0;g<7;g++){const _=g/7,f=(g+1)/7,m=e.length/3,S=new Pt(l%2?4344154:3224641);for(const x of[r(c,h,_),r(c,u,_),r(c,u,f),r(c,h,f)])e.push(...x.toArray()),n.push(...S.toArray());s.push(m,m+1,m+2),f<1&&s.push(m,m+2,m+3),l===0&&i.beam(En(r(c,h,_),.1),En(r(c,h,f),.1),.33,.35,6053996)}}const o=new de;o.setAttribute("position",new Gt(e,3)),o.setAttribute("color",new Gt(n,3)),o.setIndex(s),o.computeVertexNormals();const a=new Qt(o,new Xe({vertexColors:!0,side:De}));a.castShadow=!0,i.group.add(a),i.post(t(0,0,0),8.65,9.65,.46,4539986),i.post(t(0,0,0),9.65,9.93,.29,16763756)}function K_(i){const t=new Bu,e=To(4550,14.6,.75),n=Ec(e,we(4550).forward);t.beam(n(0,-.22,-7),n(0,-.22,7),14,.55,dn);for(const s of wo){for(const a of[-5.8,0,5.8])t.post(n(a,0,5.8*s),-19,-.3,.52,6639947),t.beam(n(a,-4,5.8*s),n(a,-.4,2.6*s),.28,.35,dn);for(const a of[-4.35,0,4.35]){const c=n(a,0,s*4.35);t.post(c,0,.46,.86,13878445),t.post(c,.46,4.64,.52,Uh),t.post(c,4.22,4.69,.77,Sc),t.post(c,4.36,4.49,.83,16498006)}for(const[a,c,l]of[[4.72,.45,Sc],[5,.16,16363077],[5.25,.39,Uh]]){const h=5+(a-4.72);t.beam(n(-h,a,s*4.4),n(h,a,s*4.4),.48,c,l),t.beam(n(s*4.4,a,-h),n(s*4.4,a,h),.48,c,l)}for(let a=-6;a<=4;a+=2)t.post(n(a,0,s*6.7),0,1.22,.21,dn),t.post(n(s*6.7,0,a),0,1.22,.21,dn);for(const a of[.5,1.05])t.beam(n(-6.7,a,s*6.7),n(4.3,a,s*6.7),.14,.15,ds),t.beam(n(s*6.7,a,-6.7),n(s*6.7,a,6.7),.14,.15,ds);const r=s*2.5;for(const a of[-.95,.95])t.post(n(2.6,0,r+a),0,.59,.29,dn);t.beam(n(2.6,.63,r-1.4),n(2.6,.63,r+1.4),.64,.14,ds);const o=n(2.24*s,0,-4.4);t.post(o,3.08,4.55,.075,3417639),t.post(o,3.21,3.9,.4,16762203),t.post(o,3.12,3.22,.45,7022370),t.post(o,3.9,4.04,.56,7022370),bc(t,n(5.5,-.1,6.8*s),To(4550+s*37,9.2,.4),2.5)}$_(t,n),t.sign(n(0,4.59,-4.68),n(0,4.59,-7),"심항산",3.95),t.install(i,e,430)}function j_(i,t,e){const n=t(0,-26,e+66),s=new Qt(new fi(1,3),new Xe({color:5720645,flatShading:!0}));s.position.copy(n),s.scale.set(65,32.6,65),i.add(s);const r=305,o=new di(new Hc(1,1,6),new Xe,r),a=new fe;for(let c=0;c<r;c++){const l=63*Math.sqrt((c+1)/r),h=c*2.39996,u=7+4*Math.sin(c*23);a.position.copy(n),a.position.x+=l*Math.cos(h),a.position.z+=l*Math.sin(h),a.position.y+=32.6*Math.sqrt(1-(l/65)**2)+u*.15,a.position.distanceTo(t(0,-1,e+27))<6&&(a.position.x+=8),a.scale.set(3.4,u,3.4),a.updateMatrix(),o.setMatrixAt(c,a.matrix),o.setColorAt(c,new Pt(c%2===0?2308405:3622198))}i.add(o)}function Q_(i){const t=new Bu,e=To(5230,42,.95),n=new N(273,e.y,369),s=n.distanceTo(e),r=Ec(e,n.clone().sub(e)),o=16731429,a=12767446,c=g=>-7.2*g*(1-g),l=g=>23-78*g*(1-g),h=48;for(let g=0;g<h;g++){const _=g/h,f=(g+1)/h,m=(S,x,v)=>r(S,c(v)+x,s*v);t.beam(m(0,0,_),m(0,0,f),3.7,.46,ds),t.beam(m(-2.65,-.32,_),m(2.65,-.32,_),.27,.31,o);for(const S of wo){const x=2.42*S;t.beam(r(x,l(_),s*_),r(x,l(f),s*f),.43,.43,a),t.beam(m(x,-.25,_),r(x,l(_),s*_),.16,.16,a),t.beam(m(1.8*S,0,_),m(1.8*S,1.42,_),.12,.13,o);for(const v of[.45,1.32])t.beam(m(1.8*S,v,_),m(1.8*S,v,f),.18,.2,o)}}for(const g of[0,1]){const _=g*s,f=g?1:-1;t.beam(r(-6.2,-1.1,_),r(6.2,-1.1,_),6,1.7,11906728);for(const m of wo){const S=4.6*m;t.post(r(S,0,_),-31,-1,2.65,11245451),t.beam(r(S,-.4,_),r(2.4*m,23.8,_),1.65,1.8,o),t.beam(r(S,14.8,_),r(S,21,_),.31,.31,a),t.beam(r(S,21,_),r(2.4*m,21,_),.28,.28,a),t.beam(r(2.4*m,23,_),r(4.5*m,0,_+f*25),.41,.41,a),t.post(r(4.5*m,0,_+f*25),-16,.64,1.24,11906728)}t.beam(r(-3.1,22,_),r(3.1,22,_),1.4,2,o),t.beam(r(-3.65,13,_),r(3.65,13,_),1.44,1.22,o),t.beam(r(-4.45,14.8,_),r(4.45,14.8,_),.42,.65,16563284),bc(t,r(0,0,_),r(0,0,_+f*29),3.7)}const u=r(0,0,-29),d=To(5200,8.5,.36);bc(t,u,d,2.9);const p=Ec(d,u.clone().sub(d));for(const g of[-2.9,2.9])t.post(p(g,0,15),-16,5.2,.42,dn),t.post(r(g*.55,0,-9),-31,.2,.52,dn),t.post(r(g*.55,0,-19),-21,.2,.52,dn),t.post(r(g*.55,0,-29),-14,.2,.52,dn);t.beam(p(-3.45,5.64,15),p(3.45,5.64,15),.8,.21,dn),t.sign(p(0,4.82,14.75),d,"종댕이길 출렁다리",6.4),j_(t.group,r,s),t.install(i,e.clone().lerp(n,.5),840)}function tv(i){K_(i),Q_(i)}const zu=new N(0,1,0),Hn=[-1,1],Nh=2850,Tn=3670,Ta=4250,ls=6.2,sl=16777215,wc='"Pretendard Variable", "Noto Sans CJK KR", sans-serif';function Sn(i){const{position:t,forward:e,right:n}=we(i);return{at:(r,o,a=0)=>t.clone().addScaledVector(n,r).addScaledVector(zu,o).addScaledVector(e,a),right:n,forward:e,distance:i}}class jr{points=[];colors=[];indices=[];tex=[];color=new Pt;quad(t,e,n,s,r,o,a){const c=this.points.length/3,l=this.color.set(r);for(const h of[t,e,n,s])h===n&&a!==void 0&&l.set(a),this.points.push(h.x,h.y,h.z),this.colors.push(l.r,l.g,l.b);this.indices.push(c,c+1,c+2,c,c+2,c+3),o&&this.tex.push(o[0],o[1],o[2],o[1],o[2],o[3],o[0],o[3])}beam(t,e,n,s,r,o=zu){const a=e.clone().sub(t).normalize(),c=o.clone().cross(a);c.lengthSq()<1e-4&&c.set(1,0,0).cross(a),c.normalize();const l=a.clone().cross(c).multiplyScalar(s/2);c.multiplyScalar(n/2);const h=p=>[p.clone().sub(c).sub(l),p.clone().add(c).sub(l),p.clone().add(c).add(l),p.clone().sub(c).add(l)],u=h(t),d=h(e);for(let p=0;p<4;p++){const g=(p+1)%4;this.quad(u[p],u[g],d[g],d[p],r)}this.quad(u[3],u[2],u[1],u[0],r),this.quad(d[0],d[1],d[2],d[3],r)}mesh(t,e){const n=new de;return n.setAttribute("position",new Gt(this.points,3)),n.setAttribute("color",new Gt(this.colors,3)),this.tex.length&&n.setAttribute("uv",new Gt(this.tex,2)),n.setIndex(this.indices),(t instanceof Xe||t instanceof $c)&&n.computeVertexNormals(),n.translate(-e.x,-e.y,-e.z),new Qt(n,t)}}function ku(i){const t=document.createElement("canvas");return t.width=t.height=i,t.getContext("2d")}function Hu(i){const t=new _n(i.canvas);return t.colorSpace=Pe,t.anisotropy=8,t}const Oo=new Map;for(const i of[12,744,1800,2856,3504,4332,5136])Oo.set(i,1);for(const i of[144,1080,1392,2076,2484,3612,4608,5436])Oo.set(i,2);for(const i of[48,636,1740,2796,3228,3588,4380,5040,5676])Oo.set(i,3);function ev(i){const t=i%12,e=Oo.get(i-t)??0,n=e%2/2,s=.5-Math.floor(e/2)/2+t/24;return[n,s,n+.5,s+2/24]}function nv(){const t=ku(1664),e=t.createImageData(832,832);let n=31415926;const s=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296;for(let o=0;o<832;o++){const a=Math.abs((o+.5)/832*2-1)*ls,c=a>.075&&a<.22,l=Math.abs(a-5.3)<.095,h=Math.exp(-8*(Math.abs(a-2.42)-.94)**2),u=Math.sin(o*.08)+Math.cos(o*.212)*.7+s()*2,d=Math.min(1,(ls-a)*1.65+.44);for(let p=0;p<832;p++){const g=(p*832+o)*4,_=(s()+s()-1)*42,f=83-11*h+u*2+_+Math.sin((o+p*.35)*.23)*2+Math.cos(p*Math.PI/64+o*.018)*3,m=(c||l)&&s()>.016;e.data[g]=m?252+_:d*f,e.data[g+1]=m?(c?190:249)+_:d*(f+2),e.data[g+2]=m?(c?30:244)+_:d*(f+8),e.data[g+3]=255}}for(let o=0;o<4;o++){const a=o%2*832,c=Math.floor(o/2)*832;if(t.putImageData(e,a,c),!!o)for(const l of o===3?Hn:[1]){if(t.save(),t.translate(a+832*.5,c+832*.5),t.scale(l*832/12.4,l*832/12),t.translate(2.65,0),t.fillStyle="rgba(255, 254, 239, .86)",t.textAlign="center",t.textBaseline="middle",o===1)t.scale(.026,.062),t.font="bold 100px Arial, sans-serif",t.fillText("60",0,2);else if(o===2){t.scale(.021,.034),t.font="800 100px "+wc;const h="천천히";for(let u=0;u<h.length;u++)t.fillText(h[u],0,(u-1)*98)}else t.fill(new Path2D("M0 -3.6 L1 -.5 L.23 -1 L.23 3.6 H-.23 V-1 L-1 -.5 Z"));t.restore()}}return Hu(t)}const iv={lake:[[28,"충주댐","Chungju Dam","dam"],[630,"충주나루","Chungju Ferry","ferry"],[1730,"계명산","Gyemyeongsan","peaks"],[2790,"산척","Sancheok"],[3580,"호반터널","Hoban Tunnel"],[4360,"충주호 전망대","Lake Observatory"],[5032,"종댕이길","Jongdaengi-gil","peaks"],[5670,"충주댐","Chungju Dam","dam"]],river:[[28,"중앙탑공원","Jungangtap Park"],[630,"탄금호 조정장","Rowing Center"],[1440,"남한강","Namhangang River"],[2210,"창동리","Changdong-ri"],[2790,"탄금호 강변교","Riverside Bridge"],[3610,"하방 습지","Habang Wetland"],[4360,"탄금공원","Tangeum Park"],[5280,"탄금대","Tangeumdae"]],spa:[[28,"수안보온천","Suanbo Hot Springs"],[630,"벚꽃길","Cherry Blossom Rd."],[1370,"석문천","Seokmuncheon"],[2110,"포암산","Poamsan","peaks"],[2890,"송림 고갯길","Pine Pass"],[3580,"월악터널","Worak Tunnel"],[4360,"미륵대원지","Mireukdaewonji"],[5370,"물탕공원","Multang Park"]]};function sv(i,t){if(i.save(),i.translate(886,192),i.strokeStyle="#fffdeb",i.fillStyle="#133e80",i.lineWidth=7,i.beginPath(),i.arc(0,0,87,0,Math.PI*2),i.fill(),i.stroke(),i.fillStyle=i.strokeStyle,t==="peaks")i.fill(new Path2D("M-67 33 L-24 -42 L21 33 Z M5 -13 L25 -48 L68 33 H32 Z")),i.fillStyle="#133e80",i.fill(new Path2D("M-44 -2 L-24 -28 L-4 -1 L-23 -11 Z"));else{if(t==="dam"){i.fillRect(-56,-38,112,11);for(const e of[-44,-15,15,44])i.fillRect(e-7,-34,14,48)}else i.fill(new Path2D("M-62 -7 H61 L42 17 H-44 Z M-35 -35 H25 L44 -15 H-35 Z")),i.fillRect(-27,-53,19,19);for(const e of[27,42]){i.beginPath(),i.moveTo(-49,e);for(let n=-49;n<49;n+=24)i.quadraticCurveTo(n+12,e+10,n+24,e);i.stroke()}}i.restore()}function rv(i){const t=ku(2048),e=(l,h,u,d)=>[l/2048,1-(h+d)/2048,(l+u)/2048,1-h/2048],n=i.map(([,l,h,u],d)=>{const p=d%2*1024,g=Math.floor(d/2)*384;t.save(),t.translate(p,g);const _=t.createLinearGradient(0,0,0,384);_.addColorStop(0,"#007c54"),_.addColorStop(1,"#005c49"),t.fillStyle=_,t.beginPath(),t.roundRect(8,8,1008,368,22),t.fill(),t.strokeStyle="#fffde9",t.lineWidth=10,t.beginPath(),t.roundRect(21,21,982,342,16),t.stroke(),t.fillStyle="#fffdeb",t.textAlign="center";const f=u?501:605,m=u?539:722;return t.font="750 164px "+wc,t.fillText(l,f,200,m),t.font="bold 70px sans-serif",t.fillText(h,f,304,m),t.fillRect(119,127,39,186),t.fill(new Path2D("M139 62 L222 186 L139 148 L56 186 Z")),u&&sv(t,u),t.restore(),e(p,g,1024,384)}),s=Hn.map((l,h)=>{const u=h*256;return t.save(),t.translate(u+128,1792),t.scale(l,1),t.fillStyle="#ffcb22",t.fillRect(-112,-190,224,380),t.fillStyle="#181a22",t.fill(new Path2D("M-112 -190 H-13 L112 -14 V14 L-13 190 H-112 L20 0 Z")),t.restore(),e(u+16,1602,224,380)});t.fillStyle="#fffaf4",t.strokeStyle="#e33829",t.lineWidth=40,t.beginPath(),t.arc(768,1792,213,0,2*Math.PI),t.fill(),t.stroke(),t.textAlign="center",t.font="bold 280px sans-serif",t.fillStyle="#15161c",t.fillText("60",768,1887),t.save(),t.translate(1280,1792),t.fillStyle="#ffcb23",t.strokeStyle="#cd3028",t.lineJoin="round",t.lineWidth=43;const r=new Path2D("M0 -200 L215 174 H-215 Z");t.fill(r),t.stroke(r),t.strokeStyle="#161823",t.lineWidth=32,t.stroke(new Path2D("M-42 125 V112 C-42 77 42 73 42 46 C42 11 -22 16 -22 -21")),t.fillStyle=t.strokeStyle,t.fill(new Path2D("M-22 -82 L-62 -5 H18 Z")),t.restore();const o=(l,h,u,d)=>(t.fillStyle=u,t.fillRect(1544,l,496,h),t.lineWidth=5,t.strokeStyle="#fffde7",t.strokeRect(1552,l+8,480,h-16),t.fillStyle=t.strokeStyle,t.font="700 110px "+wc,t.fillText(d,1792,l+120,445),e(1544,l,496,h)),a=o(1546,225,"#834528",Fn[se][0]);t.font="bold 50px sans-serif",t.fillText(Fn[se][2],1792,1743,440);const c=o(1820,154,"#363c42",se==="spa"?"월악터널":"호반터널");return{map:Hu(t),boards:n,chevrons:s,attraction:a,portalName:c,limit:e(512,1536,512,512),bends:e(1024,1536,512,512)}}function ov(i,t,e,n){const{at:s,forward:r}=i,o=11974329;t.beam(s(6.54,-.9),s(6.54,7.95),.32,.32,o,r),t.beam(s(6.54,3.95),s(4.9,5.73),.17,.17,o);for(const a of[5.71,7.62])t.beam(s(-1.45,a),s(6.58,a),.19,.19,o);t.beam(s(-1.56,6.63,-.15),s(5.96,6.63,-.15),.09,2.8,7371129),e.quad(s(-1.64,5.19,-.21),s(6.04,5.19,-.21),s(6.04,8.07,-.21),s(-1.64,8.07,-.21),sl,n)}function Qr(i,t,e,n,s,r,o){const a=6.55*t,c=e>2?2.15:1.24;r.beam(i.at(a,-1),i.at(a,c+n*.45),.085,.085,11515582,i.forward);const l=(h,u)=>i.at(a+h,c+u,-.1+h*.19*t);o.quad(l(-e/2,0),l(e/2,0),l(e/2,n),l(-e/2,n),sl,s)}function Fh(i,t,e,n){const s=(o,a)=>i.at(t*o,a);e.beam(s(6.44,-1.2),s(6.44,.64),.33,.33,8949917,i.forward),e.beam(s(6.44,.5),s(6.44,7.2),.155,.155,8949917,i.forward),e.beam(s(6.46,7.15),s(5.86,8.04),.13,.13,8949917),e.beam(s(5.91,8.02),s(3.58,8.53),.12,.12,8949917),e.beam(s(4.12,8.46),s(2.99,8.52),.44,.17,4737361),n.beam(s(4.02,8.355),s(3.08,8.415),.38,.067,16772538)}function av(i,t){const{at:e}=i;for(const n of Hn)t.quad(e(-.064,0,n*.112),e(.064,0,n*.112),e(.064,.037,n*.048),e(-.064,.037,n*.048),16764514);t.quad(e(-.064,.037,-.048),e(.064,.037,-.048),e(.064,.037,.048),e(-.064,.037,.048),12034946)}function cv(i,t){const e=i.at;t.beam(e(6.9,-1.6),e(6.9,10),.21,.21,7827304,i.forward);for(let s=0;s<6;s++){const r=.25+s*.22;t.beam(e(6.9,r),e(6.9,r+.22),.24,.24,s%2?16758302:2894117,i.forward)}t.beam(e(5.6,9.3),e(8.2,9.3),.16,.14,4801608);const n=Sn(i.distance+40);for(const s of[5.8,7.95]){if(t.beam(e(s,9.25),e(s,9.61),.13,.13,3486522,i.forward),i.distance===1640||i.distance===5440)continue;const r=e(s,9.62),o=n.at(s,9.62);let a=r;for(let c=1;c<=6;c++){const l=c/6,h=r.clone().lerp(o,l);h.y-=3.6*l*(1-l),t.beam(a,h,.032,.032,2959154),a=h}}}function lv(i,t,e){const n=Sn(e),s=16117468;for(const r of Hn){const o=(a,c)=>n.at(r*a,c);i.beam(o(7.72,-2.3),o(7.72,11),2.6,1.53,s,n.right),i.beam(o(7.72,10.5),o(1.87,53),2.53,1.44,s,n.right),t.beam(o(1.87,53),o(1.87,53.42),.28,.28,16724e3);for(const a of Hn)for(let c=0;c<11;c++){const l=23+c*2.69,h=o(7.72-(l-10.5)*5.85/42.5,l),u=Sn(e+a*(23+c*10)).at(6.67*r,0);i.beam(h,u,.15,.15,s)}}i.beam(n.at(-8.5,-1.8),n.at(8.5,-1.8),3.25,2.05,11578540),i.beam(n.at(-6.89,17),n.at(6.89,17),2.4,1.46,s),i.beam(n.at(-2.47,50.5),n.at(2.47,50.5),2.46,2,s)}function Re(i,t,e,n,s,r,o,a,c){i.quad(t.at(n,s),t.at(r,o),e.at(r,o),e.at(n,s),a,void 0,c)}function hv(i,t,e,n,s){const r=6.1*e;s?(Re(n,i,t,r,-.1,r,.46,11775915),Re(n,i,t,r,.46,r+.52*e,.46,15656157),Re(n,i,t,r,.77,r,.85,11384518),Re(n,i,t,r,1.15,r,1.3,12798512),Re(n,i,t,r,1.3,r+.17*e,1.3,16747341),Re(n,i,t,6.88*e,0,6.88*e,-1.76,8885928),Re(n,i,t,r,0,6.88*e,0,13552068)):(Re(n,i,t,r,.41,r-.07*e,.51,9934235),Re(n,i,t,r-.07*e,.51,r+.023*e,.62,14145497),Re(n,i,t,r+.023*e,.62,r-.06*e,.72,12369098),Re(n,i,t,r-.06*e,.72,r+.12*e,.76,15131606),Re(n,i,t,r+.12*e,0,r+.12*e,-1.2,6381158))}function Ai(i,t=7.8,e=6.7){return[Math.cos(Math.PI*i)*t,2.5+Math.sin(Math.PI*i)*e]}function uv(i,t,e,n,s){const r=Sn(i.distance+(i.distance===Tn?-1.35:1.35)),o=(a,c)=>r.at(...Ai(a,7.8+c,6.7+c));if(i.distance===Tn){const a=(c,l)=>r.at(c,l,-.06);n.quad(a(-2,9.32),a(2,9.32),a(2,10.56),a(-2,10.56),sl,s)}for(let a=0;a<20;a++){const c=a/20,l=(a+1)/20;t.quad(o(c,0),o(l,0),o(l,1.7),o(c,1.7),11052712),t.quad(o(c,1.7),o(l,1.7),i.at(...Ai(l,9.5,8.4)),i.at(...Ai(c,9.5,8.4)),7697527),t.quad(o(c,0),o(l,0),i.at(...Ai(l)),i.at(...Ai(c)),5461606),e.quad(o(c,0),o(l,0),o(l,-.14),o(c,-.14),16761974)}for(const a of Hn){t.beam(r.at(8.65*a,-1.5),r.at(8.65*a,2.5),1.7,2,11052712,r.right);for(let c=0;c<5;c++){const l=(6.46+c*.265)*a;e.beam(r.at(l,.1),r.at(l+.21*a,1.2),.28,.28,c%2?1973284:16758318)}}}function fv(i,t,e){const n=a=>.92+.24*Math.cos((a-Tn-3)*Math.PI/6),s=n(i.distance),r=n(t.distance);function o(a,c,l,h,u){Re(e,i,t,a,c,l,h,new Pt(u).multiplyScalar(s),new Pt(u).multiplyScalar(r))}for(let a=0;a<16;a++){const[c,l]=Ai(a/16),[h,u]=Ai((a+1)/16),d=Math.min(a,15-a),p=[10791340,8882833,4539473,5328466,4276555,2434097,3025717,3355196][d];o(c,l,h,u,p)}for(const a of Hn){const c=7.8*a;if(Re(e,i,t,6.15*a,-.05,6.15*a,.42,5790308),Re(e,i,t,6.15*a,.42,c,.42,8750739),o(c,.42,c,1.2,5462630),o(c,1.2,c,1.58,2515583),Re(e,i,t,c,1.58,c,1.66,10278890),o(c,1.66,c,2.5,11907756),(i.distance-Tn)%6===0){const l=c-.018*a;e.quad(i.at(l,.42),i.at(l,2.5),i.at(l,2.5,.05),i.at(l,.42,.05),6842484)}if((i.distance-Tn)%60===30){const l=(h,u)=>i.at((7.8-u)*a,h);e.beam(l(.47,.14),l(1.75,.14),.27,.8,11223097,i.forward),e.beam(l(1.56,.15),l(1.7,.15),.3,.74,16747106,i.forward),e.beam(l(2.22,.71),l(2.61,.71),1.42,.08,561012,i.forward),e.beam(l(2.39,.89),l(2.45,.89),.59,.1,15400942,i.forward);for(const h of Hn)e.beam(l(2.42,.33),l(2.42+.12*h,.58),.11,.06,15400942)}Re(e,i,t,6*a,7,5.42*a,7.24,2696496),(i.distance-Tn)%12<6&&(Re(e,i,t,5.96*a,6.97,5.48*a,7.15,16761464),Re(e,i,t,5.89*a,6.95,5.55*a,7.08,16775899),Re(e,i,t,6.14*a,.33,6.14*a,.38,16759625))}}function dv(i){const t=iv[se],e=rv(t),n={vertexColors:!0,side:De},s=new $c({...n,map:nv(),specular:526344,shininess:22}),r=new Xe(n),o=new Be(n),a=new Be({...n,map:e.map,alphaTest:.4}),c=new _e;c.name="Chungju lakeside highway",i.add(c);const l=[0,Nh,Tn,Ta,We];for(let h=250;h<We;h+=250)l.includes(h)||l.push(h);l.sort((h,u)=>h-u);for(let h=1;h<l.length;h++){const u=l[h-1],d=l[h],p=se!=="spa"&&u>=Nh&&u<Tn,g=se!=="river"&&u>=Tn&&u<Ta,_=new jr,f=new jr,m=new jr,S=new jr,x=T=>T>=u&&T<d;let v=Sn(u);for(let T=u;T<d;T+=2){const E=Sn(T+2),y=.99+Math.sin(T*.19)*.016,C=B=>g?new Pt(14212590).multiplyScalar(1+.15*Math.cos((B-Tn-3)*Math.PI/6)):new Pt().setScalar(y);if(_.quad(v.at(-ls,0),v.at(ls,0),E.at(ls,0),E.at(-ls,0),C(T),ev(T),C(T+2)),T%12===6&&av(v,m),g)fv(v,E,m);else{for(const B of Hn){if(hv(v,E,B,f,p),T%4===0){const H=6.22*B;f.beam(v.at(H,p?.4:-.25),v.at(H,p?1.27:.7),.14,.15,8948370,v.forward)}if(T%12===0){const H=6.065*B,J=p?.84:.71;m.quad(v.at(H-.072,J),v.at(H+.072,J),v.at(H+.072,J+.14),v.at(H-.072,J+.14),B<0?16759616:16775401)}}if(p){if(T%64===0&&f.beam(v.at(0,-22),v.at(0,-1.2),7.5,2.2,11249573,v.forward),T%40===0)for(const B of Hn)Fh(v,B,f,m)}else{if(T%40===0&&(T>=800&&T<=1640||T>=4760&&T<=5440)&&cv(v,f),T%20===0){const B=we(T+18).forward.dot(we(T-18).right);Math.abs(B)>.114&&Qr(v,-Math.sign(B),.82,1.35,e.chevrons[B>0?1:0],f,S)}(T===20||T>24&&T%48===24&&(T<720||T>5480||T%96===24))&&Fh(v,1,f,m)}}v=E}for(const T of[15,748,1812,2860,3510,4340,5130])x(T)&&Qr(Sn(T),1,1.08,1.08,e.limit,f,S);for(const T of[163,1102,1410,2106,2498,4624,5450])x(T)&&Qr(Sn(T),1,1.36,1.36,e.bends,f,S);for(const T of[106,1150,4568])x(T)&&Qr(Sn(T),T===1150?-1:1,2.96,1.34,e.attraction,f,S);t.forEach(([T],E)=>{x(T)&&ov(Sn(T),f,S,e.boards[E])});for(const T of[3090,3420])se==="lake"&&x(T)&&lv(f,m,T);for(const T of[Tn,Ta])se!=="river"&&x(T)&&uv(Sn(T),f,m,S,e.portalName);const w=new ki;w.name="Road "+u+"–"+d,w.position.copy(we((u+d)/2).position);const A=new _e,P=_.mesh(s,w.position);if(P.receiveShadow=!0,A.add(P),f.points.length){const T=f.mesh(r,w.position);T.castShadow=!0,A.add(T)}m.points.length&&A.add(m.mesh(o,w.position)),S.points.length&&A.add(S.mesh(a,w.position)),w.addLevel(A,0),w.addLevel(new _e,p?1700:990,.05),c.add(w)}return s}const cr=new N(0,1,0),jn=[-1,1],rl=16305542,Ge=12038051,oi=14866884,$n=5591386,Oh=2444857,fn=(i,t)=>i.clone().addScaledVector(cr,t),ee=(i,t,e=0)=>{const{position:n,right:s}=we(i);return n.addScaledVector(s,t).addScaledVector(cr,e)};function zn(i,t,e=0){const{position:n,forward:s,right:r}=we(i),o=n.addScaledVector(r,t);r.applyAxisAngle(cr,e);const a=s.setY(0).normalize().negate().applyAxisAngle(cr,e);return(c,l,h)=>fn(o,l).addScaledVector(r,c).addScaledVector(a,h)}function ol(i){const t=new _n(i.canvas);return t.colorSpace=Pe,t.anisotropy=4,t}class Hi{group=new _e;boxes=[];spheres=[];trees=[];windows=[];beam(t,e,n,s,r){const o=new ie().lookAt(t,e,t.x===e.x&&t.z===e.z?new N(0,0,1):cr);o.scale(new N(n,s,t.distanceTo(e))).setPosition(t.clone().lerp(e,.5)),(r===rl?this.windows:this.boxes).push({transform:o,tint:r})}box(t,e,n,s,r,o,a,c){this.beam(t(e,n,s-a/2),t(e,n,s+a/2),r,o,c)}sphere(t,e,n,s,r){this.spheres.push({transform:new ie().makeScale(e,n,s).setPosition(t),tint:r})}tree(t,e,n){for(let s=0;s<3;s++){const r=new ie().makeRotationY(s*1.0472+t.x).scale(new N(1.45*e,e,1)).setPosition(fn(t,.5*e));this.trees.push({transform:r,tint:n})}}sign(t,e,n,s,r,o,a,c=!1){const l=document.createElement("canvas").getContext("2d");l.canvas.width=640,l.canvas.height=208,l.fillStyle=a,l.fillRect(0,0,640,208),l.strokeStyle=l.fillStyle=o,l.lineWidth=4,l.strokeRect(9,9,622,190);const h=c?383:320;if(c){l.lineWidth=9,l.lineCap="round",l.beginPath(),l.ellipse(95,126,54,23,0,-.56,3.72);for(const d of[72,95,118])l.moveTo(d,56),l.bezierCurveTo(d-23,81,d+23,95,d,119);l.stroke()}l.font='800 98px "Pretendard Variable","Noto Sans CJK KR",sans-serif',l.textAlign="center",l.fillText(s,h,116,c?422:555),l.font="bold 33px sans-serif",l.fillText(r,h,165,c?422:555);const u=new Qt(new ze(n,n*208/640),new Be({map:ol(l)}));u.position.copy(t),u.lookAt(e.clone().setY(t.y)),this.group.add(u)}install(t,e,n,s){const r=new Xe({flatShading:!0});function o(c,l,h){const u=new di(l,h,c.length);return c.forEach(({transform:d,tint:p},g)=>{u.setMatrixAt(g,d),u.setColorAt(g,new Pt(p))}),u.receiveShadow=u.castShadow=!0,u}this.boxes.length&&this.group.add(o(this.boxes,new gn,r)),this.windows.length&&this.group.add(o(this.windows,new gn,new Be)),this.spheres.length&&this.group.add(o(this.spheres,new fi(1,1),r)),this.trees.length&&s&&this.group.add(o(this.trees,new ze,s));const a=new ki;a.position.copy(we(e).position),this.group.position.copy(a.position).negate(),a.addLevel(this.group,0),a.addLevel(new _e,n,.08),t.add(a)}}function pv(){const i=document.createElement("canvas").getContext("2d");i.canvas.width=512,i.canvas.height=384;let t=1250;const e=()=>ge.seededRandom(t++);i.strokeStyle="#594848";const n=(s,r,o,a,c)=>{i.beginPath(),i.lineWidth=c,i.moveTo(s,r),i.lineTo(o,a),i.stroke()};n(256,387,245,234,18);for(let s=0;s<23;s++){const r=e()*Math.PI*2,o=251+Math.cos(r)*e()*164,a=130+Math.sin(r)*e()*78,c=216+o/7;n(248,266+e()*39,c,219,9),n(c,219,o,a,4)}for(let s=0;s<128;s++){const r=s*2.4,o=e()**.55,a=256+Math.cos(r)*o*190,c=139+Math.sin(r)*o*93;for(let l=0;l<241;l++){const h=e()*6.28,u=e()**.69*52,d=Math.min(255,Math.floor(241-.41*c+e()*80));i.fillStyle="rgb("+[d,d,d]+")",i.beginPath(),i.arc(a+Math.cos(h)*u,c+Math.sin(h)*u*.84,e()*3+1.3,0,Math.PI*2),i.fill()}}return new Xe({map:ol(i),alphaTest:.42,side:De})}function Vu(i,t,e,n){function s(o,a,c,l){i.box(t,0,o+c/2,0,a,c,a,l)}s(n,9,.54,Ge),s(n+.54,8.35,.5,oi),s(n+1.04,7.58,1.3,Ge),s(n+2.34,8.35,.4,oi);let r=n+2.74;for(let o=0;o<e;o++){const a=1-o*.092,c=4.54*a,l=(o?.98:2.15)*a;s(r,c,l,Ge);for(const h of jn)for(const u of jn)i.box(t,h*(c/2-.085),r+l/2,u*(c/2-.085),.31*a,l,.31*a,oi);r+=l;for(let h=0;h<4;h++)s(r,(5.03+.46*h)*a,.128*a,h===3?oi:$n),r+=.128*a;for(let h=0;h<4;h++)s(r,(7.3-.73*h)*a,.155*a,h%2===0?Ge:oi),r+=.155*a}s(r,1.65,.4,oi),s(r+.4,1.21,.75,Ge),s(r+1.15,1.54,.24,oi),i.sphere(t(0,r+1.8,0),.58,.6,.58,Ge)}function mv(i,t){const e=new Hi,n=zn(87,-19,.24);e.sphere(n(0,-5,0),15,8,23,7441219),e.box(n,0,-4.68,0,17,14,18,5663803),Vu(e,n,7,2.45);for(let r=0;r<12;r++)e.box(n,0,2.34-r*.2,9+r*.4,4.4,.42,.43,Ge);for(let r=0;r<23;r++){const o=43+r*5;e.beam(ee(o,-19,-5),ee(o+5.2,-19,-5),23,10.2,5465656);const a=ee(o,-9,.28);e.beam(a,ee(o+5.2,-9,.28),2.8,.22,13018759),e.sphere(ee(o,-11,.44),.92,.96,1.18,r%3?5009457:7702067),r%2===1&&e.tree(ee(o,-26,.1),6+r%4,6649140)}for(const r of[45,128,147])e.tree(ee(r,-13,.2),7,10265167);const s=zn(68,-13.8,.39);e.box(s,0,1.98,0,7.35,2.6,.55,6575186),e.sign(s(0,1.98,.29),s(0,1.98,1),7.15,"중앙탑공원","JUNGANGTAP PARK","#fff4d1","#53372c"),e.box(s,0,.44,0,7.74,.61,1.2,Ge),e.install(i,87,735,t)}function gv(i){const t=new Hi,e=zn(779,-16.6,.26);t.box(e,0,-6,0,14,13,16,Ge),t.box(e,0,5.55,0,7.2,10.1,7.8,3574438);for(let n=0;n<4;n++){const s=8.4+n*1.2;t.box(e,0,1.1+n*3.2,0,s,.48,9.8,15331579),t.box(e,0,2.69+n*3.2,0,s-.84,2.75,8.47,2050139);for(let r=-2;r<=2;r++)t.box(e,r*s/6,2.69+n*3.2,0,.16,2.75,8.63,13097958)}t.box(e,0,13.74,0,14,.74,11,15790300),t.sign(e(0,9.7,5.2),e(0,9.7,6),11,"탄금호 국제조정경기장","TANGEUM LAKE  •  ROWING","#ffffff","#145989");for(let n=-2;n<=2;n++)t.box(e,n*2.28,16.45,0,.13,5.6,.13,Ge),t.box(e,n*2.28+.87,18.34,0,1.7,1.27,.08,[16750159,6740714,16777215,16016453,4230847][n+2]);for(let n=0;n<=5;n++){const s=-40-n*11;for(let r=690;r<1180;r+=8)t.sphere(ee(r,s).setY(.11),.36,.35,.36,r%32===18?16777215:16741682)}for(const[n,s,r]of[[769,-45,16760624],[838,-54,16413750],[943,-46,8058623],[1013,-65,16497701]]){const o=(a,c,l)=>ee(n+c,s+a).setY(l);t.beam(o(0,-7,.32),o(0,7,.32),1,.48,r);for(const a of[-4,-1.3,1.3,4]){t.sphere(o(0,a,.87),.34,.57,.34,3301519),t.sphere(o(0,a,1.57),.23,.22,.23,16762789);for(const c of jn)t.beam(o(0,a,.89),o(c*3,a+1,.2),.11,.09,4473427),t.beam(o(c*3,a+1,.21),o(c*3.75,a+1.22,.12),.44,.16,r)}}t.install(i,919,720)}function _v(i,t){const e=new Hi,n=13081169;for(let s=0;s<68;s++){const r=3740+s*6,o=(l,h,u=0)=>ee(l,-16-3*Math.sin(l*.052)+u).setY(h),a=o(r,3.74),c=o(r+6,3.74);e.beam(a,c,3.76,.41,10646601);for(const l of jn){const h=o(r,4.87,l*1.7);e.beam(o(r,.1,l*1.7),h,.17,.17,7755069),e.beam(h,o(r+6,4.87,l*1.7),.12,.12,11962708)}if(!(Math.sin(s*.42)<-.32)){e.sphere(o(r,.05,-13),9.6,1.6,8.15,7373117),s%6===0&&e.tree(o(r,1,-15),7,7506503);for(let l=0;l<17;l++){const h=o(r+l*.37,.95,-8+Math.cos(s*l)),u=fn(h,2.15+1.02*Math.sin(s+l)).addScaledVector(we(r).right,-.55);e.beam(h,u,.14,.15,9076793),e.beam(u,fn(u,.84),.28,.28,n)}}}e.install(i,3940,720,t)}function vv(i,t){const e=new Hi;for(let s=0;s<90;s++){const r=4500+5*s,o=(a,c,l,h,u)=>e.beam(ee(r,a,c),ee(r+5.2,a,c),l,h,u);o(-16,-6.8,17,13.6,6587194),o(-10,.14,4,.27,11884361),o(-10,.29,.12,.02,16764756),s%2===0&&e.tree(ee(r,-20),6.6+.6*Math.sin(s),s%3?7114300:9602621),s%3===0&&e.sphere(ee(r,-13,.5),1.2,1,1.35,4743981);for(let a=0;a<6;a++){const c=ee(r+a*.82,-23+Math.cos(r+a)),l=fn(c,1.56+.6*Math.sin(r*a)).addScaledVector(we(r).right,-.31);e.beam(c,l,.09,.09,10063943),e.beam(l,fn(l,.6),.16,.16,14136164)}}const n=zn(4560,-15.7,.35);e.box(n,0,.69,0,8,1.55,7,Ge);for(const s of jn){const r=o=>n(s*(2.5*Math.cos(o)+1.68),6+4.8*Math.sin(o),s*1.5*Math.sin(2*o));for(let o=0;o<36;o++)e.beam(r(o*Math.PI/18),r((o+1)*Math.PI/18),.55,.64,s<0?15287588:4365748)}e.sign(n(0,1.7,3.6),n(0,1.7,5),7.3,"탄금공원","TANGEUM PARK","#fffbe2","#215c48"),e.install(i,4720,670,t)}const ho=[16760277,16764633,16755395,16768989];function xv(i,t){const e=new Hi;for(const n of jn)for(let s=0;s<58;s++){const r=698+s*10.6+n*3;e.tree(ee(r,n*(8.6+.6*Math.sin(s*3)),n<0?-.64:-.28),9.5+1.3*Math.sin(s),ho[s%4]);const o=ee(r,n*9);e.beam(o,ee(r+11,n*9),3,.19,12957087),e.sphere(ee(r+5,n*8.8,.32),.9,.71,2.8,6452277)}e.install(i,1e3,720,t)}function Mv(i,t){const e=document.createElement("canvas").getContext("2d");e.canvas.width=e.canvas.height=64;const n=e.createRadialGradient(32,32,1,32,32,32);n.addColorStop(0,"#ffffffff"),n.addColorStop(.45,"#ffffff9a"),n.addColorStop(1,"#ffffff00"),e.fillStyle=n,e.fillRect(0,0,64,64);const s=new de,r=new cn(new Float32Array(270),3);r.setUsage(Yf),s.setAttribute("position",r);const o=new ou(s,new ru({map:ol(e),size:5.4,transparent:!0,depthWrite:!1,opacity:.124,color:16773864}));return o.position.copy(t(0,1.67,0)),o.frustumCulled=!1,i.group.add(o),a=>{if(i.group.visible){for(let c=0;c<r.count;c++){const l=(c*.381966+a*.13)%1,h=c*1.73+l*1.1,u=1.3+Math.cos(c)+l*2.1;r.setXYZ(c,u*Math.cos(h)+l*2,8*l*l,u*Math.sin(h))}r.needsUpdate=!0}}}function yv(i,t,e,n,s){const r=zn(t,19,-.065),o=e*3.55,a=[15390129,11366754,13880254][n],c=[8736058,14989696,3303292][n];i.box(r,0,o/2-.8,0,16,o+1.6,20,a),i.box(r,0,o+.26,0,16.55,.58,20.55,c),i.box(r,2,o+1.35,-1,7,2.44,8,a),i.box(r,2,o+2.63,-1,7.35,.34,8.35,$n);for(let l=0;l<e;l++){const h=l*3.55+1.95;for(let u=0;u<5;u++){const d=(l*23+u*3+n)%7===0?rl:2573137,p=(u-2)*2.96,g=(u-2)*3.86;i.box(r,p,h,10.08,2.1,2.07,.18,d),i.box(r,p,h,10.22,.085,2.12,.21,a),i.box(r,-8.12,h,g,.22,2.13,2.73,d),i.box(r,-8.28,h-.88,g,.54,.19,3.06,c),i.box(r,-8.26,h,g,.09,2.2,.1,a)}i.box(r,-8.1,h+1.54,0,.45,.29,20.1,c),i.box(r,0,h+1.54,10.15,16.3,.23,.4,c)}i.box(r,-9.38,3.22,.26,3.21,.29,7.42,c);for(const l of jn)i.box(r,-10.68,1.4,l*3.12,.29,3.42,.29,c);s&&(i.box(r,-1.2,o-1.6,10.62,12.9,4.38,.58,$n),i.sign(r(-1.2,o-1.6,10.95),r(-1.2,o-1.6,12),12.7,s,"SUANBO  •  HOT SPRINGS","#fff9e4",n===0?"#99201b":"#225269",!0))}function Bh(i,t,e){const n=new Hi,s=e===0;for(let l=0;l<14;l++){const h=e+44+23*l;l%4===3?(n.tree(ee(h,13,-.17),10,ho[l%3]),n.tree(ee(h-6,21,-.25),9.4,7505981)):yv(n,h,3+(l+1)%4,l%3,l===0?s?"온천호텔":"가족온천":l===8?"온천탕":void 0),n.beam(ee(h-12,9,-.39),ee(h+12,9,-.39),3.4,.91,13809564),l>0&&n.tree(ee(h+11,8.92),6.26,ho[l%4])}for(let l=0;l<46;l++){const h=e+20+l*8;n.beam(ee(h,-13,-3.31),ee(h+8.2,-13,-3.31),11.5,6.81,8228684),n.beam(ee(h,-9,.19),ee(h+8.2,-9,.19),3.39,.26,14139301),(l>10||l===0)&&(n.tree(ee(h,-13),7.83+1.04*Math.sin(l),ho[l%4]),n.sphere(ee(h+3,-12,.55),1.36,.86,2.73,4743982))}const r=zn(e+44,19,-.065);n.box(r,0,1.35,10.51,5.44,2.75,.46,$n),n.box(r,0,1.34,10.8,4.46,2.57,.14,3429989),n.box(r,0,1.34,10.91,.18,2.62,.11,oi),n.box(r,0,3.12,11.7,8.61,.61,3.91,8926499),n.box(r,0,.11,11.8,8.87,.43,4.2,Ge);for(const l of jn)n.box(r,l*3.87,1.44,13.3,.34,3.22,.34,$n),n.box(r,l*2.83,2.75,13.3,1.47,.16,.17,rl),n.tree(ee(e+24,19+l*6),5.65,l===1?8496724:6850370);const o=zn(e+68,-15,.31);n.box(o,0,.31,0,11,.56,11,Ge),n.box(o,0,.92,0,10,.72,10,$n),n.box(o,0,1.31,0,9.2,.14,9.2,6665665);for(let l=0;l<19;l++){const h=l*2*Math.PI/19;n.sphere(o(4.8*Math.sin(h),1.38,4.8*Math.cos(h)),1.13,.86,1.11,l%2?Ge:$n)}const a=Mv(n,o),c=zn(e+51,-14.8,.41);for(const l of jn){n.box(c,4.26*l,3,0,.59,5.77,.59,10171686),n.box(c,4.26*l,.77,0,1.04,1.51,1.04,Ge),n.box(c,4.26*l,5.55,0,1.03,.69,.86,Oh);for(let h=0;h<5;h++){const u=d=>c(l*d*1.35,6.9+.028*d**2,0);n.beam(u(h),u(h+1),4.15,.45,$n),n.beam(fn(u(h),-.26),fn(u(h+1),-.26),3.88,.24,Oh),n.beam(fn(u(h),.25),fn(u(h+1),.25),2.73,.42,3684423),n.beam(fn(u(h),.51),fn(u(h+1),.51),1.29,.27,$n)}}return n.box(c,0,6.11,0,11,.99,1.87,10171686),n.sign(c(0,5.29,1.09),c(0,5.29,2),7.85,s?"수안보":"물탕공원",s?"SUANBO":"MULTANG PARK","#ffefcf","#8b2726",!0),n.install(i,e+184,709,t),a}function Sv(i,t){const e=new Hi,n=zn(4528,19,-.3);e.box(n,0,-1.31,0,16,4.45,20,6715204),Vu(e,n,5,.96);const s=zn(4514,14,-.36);e.box(s,0,1.53,0,8.71,3.6,.74,Ge),e.sign(s(0,1.77,.39),s(0,1.77,1),8.61,"미륵대원지","MIREUKDAEWON TEMPLE SITE","#fff3d6","#6f4128");for(let r=0;r<14;r++){const o=4500+r*8;e.tree(ee(o,-11,-1.1),8.13+.94*Math.sin(r),8819527),e.tree(ee(o,28,-.16),9.2,5467193),r>4&&e.sphere(ee(o,11,.39),1.81,1.86,3.17,6254646)}e.install(i,4550,510,t)}function Ev(i,t){const e=pv();if(t==="river")return mv(i,e),gv(i),_v(i,e),vv(i,e),s=>{};xv(i,e),Sv(i,e);const n=[Bh(i,e,0),Bh(i,e,5460)];return s=>{for(const r of n)r(s)}}const{damp:Aa,smoothstep:to,lerp:Ra}=ge,zs=new N(0,1,0);function bv(){const i=document.createElement("canvas").getContext("2d");i.canvas.width=i.canvas.height=128;const t=i.createRadialGradient(64,64,10,64,64,64);t.addColorStop(0,"#030306ff"),t.addColorStop(.65,"#010102fa"),t.addColorStop(1,"#01010300"),i.fillStyle=t,i.fillRect(0,0,128,128);const e=new Qt(new ze(3.7,7.4),new Be({map:new _n(i.canvas),transparent:!0,depthWrite:!1}));return e.rotation.x=-Math.PI/2,e.position.set(.1,.02,.19),e}function al(i,t={...In,course:se}){const e=document.createElement("canvas").getContext("webgl2");if(!e)throw new Error("WebGL 2 unavailable");const n=e.getExtension("WEBGL_debug_renderer_info"),s=n&&/swiftshader|llvmpipe/i.test(e.getParameter(n.UNMASKED_RENDERER_WEBGL));e.getExtension("WEBGL_lose_context")?.loseContext();const r=matchMedia("(pointer:coarse)").matches,o=new Au({antialias:!s&&!r,powerPreference:"high-performance"});o.shadowMap.type=Cc;const a=new gc,c=new je(54,1,.08,5200);a.fog=new er(8480377,.00128);const l=new xu(16772590,13218507,1.5),h=new ro(16764040,2.5);h.castShadow=!0,Object.assign(h.shadow.camera,{left:-28,right:28,bottom:-28,top:28,near:1,far:165}),h.shadow.camera.updateProjectionMatrix(),h.shadow.mapSize.set(1024,1024),h.shadow.normalBias=.045,h.shadow.bias=-3e-4,a.add(l,h,h.target);const u=new Sp(16774358,0,60,.59,.76,1.16);a.add(u,u.target);let d=1187;const p=()=>ge.seededRandom(d++),g=Cu(a,p);let _,f,m,S,x;function v(H){if(!_||H.course!==x.course){const q=se,Y=new gc;yo(H.course),d=4107;try{const it=dv(Y);G_(Y,p);const j=se==="lake"?J_(Y):Ev(Y,se);se==="lake"&&tv(Y),_&&ao(_),a.add(Y),_=Y,f=j,m=it}catch(it){throw ao(Y),yo(q),it}}const J=or[H.paint].hex;if(!S||H.model!==x.model){const q=Lu(H.model,J);q.group.traverse(Y=>{Y instanceof Qt&&!Y.material.transparent&&(Y.castShadow=!0)}),q.group.add(bv()),S&&ao(S.group),S=q,a.add(q.group)}else S.setColor(J);x={...H}}v(t),i.replaceChildren(o.domElement);let w=!0,A=!1;function P(H){w=H;const J=i.clientWidth,q=i.clientHeight;if(!J||!q)return;c.aspect=J/q,o.shadowMap.enabled=H&&!s;let Y=H?275e4:84e4;r&&(Y=H?125e4:55e4),s&&(Y=H?82e4:36e4,A&&(Y=H?29e4:158e3)),o.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt(Y/(J*q)))),o.setSize(J,q,!1),c.updateProjectionMatrix()}let T=0,E=2.2,y=0,C=0;function B(H,J,q,Y=1,it=!1,j=0){s&&(A?H.speed===0:Math.abs(H.speed)>1)&&(A=!A,P(w)),T+=J;const{position:ut,forward:vt,right:_t}=we(H.distance);ut.addScaledVector(_t,H.offset);const zt=vt.clone().applyAxisAngle(zs,-H.yaw);S.group.position.copy(ut),S.group.position.y+=.008,S.group.quaternion.setFromRotationMatrix(new ie().lookAt(ut,ut.clone().add(zt),zs)),S.update(H.speed,H.steer,H.braking,J);const{lift:Ft,hood:te}=pi[x.model],qt=Math.abs(H.speed)/50,nt=1-to(c.aspect,.5,1.05),rt=(1-to(q,0,1))*(1-nt*.85);J===0&&(E=H.offset,C=0),E=Aa(E,H.offset,8,J),C=Aa(C,H.yaw,5,J);const St=7.12+.4*qt+Math.max(0,1.22-c.aspect)*2,wt=vt.clone().applyAxisAngle(zs,-rt*Y*.75-C*.6);c.position.copy(ut).addScaledVector(wt,-St).addScaledVector(_t,E-H.offset);const At=c.position.clone().sub(ut).dot(_t)+H.offset;c.position.addScaledVector(_t,ge.clamp(At,-5.1,5.1)-At),c.position.y+=Ft+Ra(2.46+nt*.74,1.55,rt);const Wt=ut.clone().addScaledVector(vt,(1-rt)*6).addScaledVector(_t,Math.min(1,Math.abs(C)*3)*Math.sign(C));if(Wt.y+=Ft*.68+Ra(.81-nt*.56,.94,rt),c.lookAt(Wt),c.fov=Ra(53+qt*10,40,rt)+nt*16,it){c.position.copy(ut).addScaledVector(zt,.92),c.position.y+=te;const ht=c.position.clone().addScaledVector(vt.clone().applyAxisAngle(zs,-C*.85),12);ht.y-=.96,c.lookAt(ht),c.fov=64+qt*9+nt*18}y=J?Aa(y,j,12,J):0,c.rotateOnWorldAxis(zs,y),!it&&rt&&c.aspect>=1.2?c.setViewOffset(c.aspect,1,-.201*c.aspect*rt,-.091*rt,c.aspect,1):c.view?.enabled&&c.clearViewOffset(),c.updateProjectionMatrix();const $t=ge.euclideanModulo(H.distance,We),U=se==="river"?0:Math.min(to($t,3668,3682),1-to($t,4238,4252)),lt=Math.cos($t*Math.PI/6),{time:ot,weather:st}=x;h.target.position.copy(ut),Ru(a,h,l,ot,st,U,lt),u.position.copy(ut).addScaledVector(zt,2.35),u.position.y+=.92,u.target.position.copy(ut).addScaledVector(zt,18),u.intensity=Math.max(29*U,ot==="night"?82:st!=="clear"?39:0);const Q=st==="rain"?1-U:0,mt=st==="snow"?1-U:0;m.color.setRGB(1-.28*Q+.33*mt,1-.25*Q+.46*mt,1-.14*Q+.65*mt),m.specular.setScalar(.006+.36*Q),m.shininess=24+Q*45,g(c,T,ot,st,U),f(T),o.render(a,c)}return{resize:P,draw:B,configure:v}}const Dt=i=>document.getElementById(i),on=Dt("panel"),Bn=Dt("volume"),Vi=Dt("quality"),Pi=Dt("start"),fr=new U_;let Se="menu",ne={...In};try{ne=b_(JSON.parse(localStorage.getItem("chungju.trip")??"null"))}catch{}yo(ne.course);let Li=!1;const{input:Ca,release:Bo,lookAngle:wv}=R_(Dt("touch"),Dt("scene"),()=>Se==="driving"||$e),Tv=P_((i,t)=>Wu({...ne,course:i,departure:t},!0)),Ao=A_(i=>Wu(i,!1));function Gu(){Dt("identity").textContent=Fn[ne.course][2].toUpperCase();const i={morning:"아침",day:"한낮",sunset:"선셋",night:"나이트"};Dt("trip-title").textContent=Fn[ne.course][0]+" "+i[ne.time]+" 드라이브",Dt("departure").textContent=Cn[ne.departure].name,Dt("vehicle-name").textContent=pi[ne.model].name,Dt("climate-name").textContent=So[ne.time]+" · "+Eo[ne.weather]}Gu();function Wu(i,t){if(!$e){try{pn?.configure(i)}catch(e){console.error(e),Dt("picker-error").hidden=!1;return}Ao.close(),yo(i.course),ne={...i};try{localStorage.setItem("chungju.trip",JSON.stringify(ne))}catch{}Gu(),ye.model=ne.model,Se==="menu"||t?(hl(),ye.distance=Cn[ne.departure].start):ye.speed=Math.min(ye.speed,pi[ne.model].top/3.6),Se==="menu"?(on.close(),dr(),Pi.focus({preventScroll:!0})):(el(ye),pr())}}let pn,ye=new No(ne.model),cl=0,Ys=0,Es=0,Js=0,Di=!1,$e=!1,Xu=0,zo=0,Tc=0,Ii=1;const qu=matchMedia("(min-aspect-ratio:6/5) and (prefers-reduced-motion:no-preference)");let zh=0;function dr(){if(cancelAnimationFrame(zh),Se!=="menu"||$e)return;if(!(ne.model!==In.model||ne.paint!==In.paint||ne.course!==In.course||ne.weather!==In.weather||ne.time!==In.time)){Dt("cover").classList.remove("personal");return}zh=requestAnimationFrame(()=>{if(!(Se!=="menu"||$e||Dt("cover").classList.contains("tour")))try{pn??=al(Dt("scene"),ne),pn.resize(Vi.value==="high"),ye=new No(ne.model),ye.distance=Cn[ne.departure].start,pn.draw(ye,0,0,1),Dt("cover").classList.add("personal")}catch{Dt("cover").classList.remove("personal")}})}dr();function Ts(){clearTimeout(Tc),Tc=window.setTimeout(()=>{if(!(Se!=="menu"||$e||document.hidden)){if(on.open||!qu.matches||!document.hasFocus()||matchMedia("(pointer:coarse)").matches){Ts();return}try{pn??=al(Dt("scene"),ne),pn.resize(Vi.value==="high"),ye=new No(ne.model),ye.distance=Cn[ne.departure].start,Xu=performance.now(),zo=requestAnimationFrame(Yu)}catch{}}},3e4)}function Yu(i){const t=(i-Xu)/1e3;if(!(Se!=="menu"||$e)){if(t>14||!qu.matches||document.hidden){Dt("cover").classList.remove("tour"),Ii=1,dr(),Ts();return}Ii=.78+.32*Math.cos(t*.36),pn.draw(ye,1/30,0,Ii),Dt("cover").classList.toggle("tour",t<12),zo=requestAnimationFrame(Yu)}}Ts();document.addEventListener("visibilitychange",()=>{!document.hidden&&Se==="menu"&&!$e&&!Dt("cover").classList.contains("tour")&&Ts()});function Ju(i,t,e){const n=Dt(i);n.querySelector("use").setAttribute("href","#"+t),n.setAttribute("aria-label",e),n.title=e}function ko(){const i=Di||Bn.valueAsNumber===0;fr.volume(i?0:Bn.valueAsNumber/100),Dt("level").textContent=Bn.value+"%",Ju("sound",i?"quiet":"speaker",i?"소리 켜기":"음소거");try{localStorage.setItem("chungju.settings",JSON.stringify({muted:Di,volume:Bn.valueAsNumber,quality:Vi.value}))}catch{}}Bn.value="55";matchMedia("(pointer:coarse)").matches&&(Vi.value="low");try{const i=JSON.parse(localStorage.getItem("chungju.settings")??"{}");Number.isFinite(i?.volume)&&(Bn.valueAsNumber=i.volume),(i?.quality==="low"||i?.quality==="high")&&(Vi.value=i.quality),Di=i?.muted===!0}catch{}ko();Bn.oninput=()=>{Di=!1,ko()};Vi.onchange=()=>{ko(),ll()};Dt("sound").onclick=()=>{Di=!Di,Bn.valueAsNumber===0&&(Bn.value="55",Di=!1),ko()};const Ac=Dt("fullscreen");Ac.hidden=!document.fullscreenEnabled;Ac.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Ac.hidden=!0}};document.addEventListener("fullscreenchange",()=>{const i=!!document.fullscreenElement;Ju("fullscreen",i?"small":"full",i?"전체 화면 종료":"전체 화면")});function ll(){if(Se==="menu"&&!$e){dr();return}pn?.resize(Vi.value==="high"),Se==="paused"&&pn?.draw(ye,0,1,Ii,Li)}window.addEventListener("resize",ll);window.addEventListener("orientationchange",Bo);function hl(){ye.reset(),Bo(),Ys=Js=0,Es=2}function Zu(){Li=!Li;const i=Li?"추적 시점으로 전환":"보닛 시점으로 전환";Dt("view").title=i+" (C)",Dt("view").setAttribute("aria-label",i),Dt("view").setAttribute("aria-pressed",String(Li)),Es=2}Dt("view").onclick=Zu;Dt("reset").onclick=()=>{hl(),pr()};function $u(i){if(Se!=="driving")return;const t=Ys===0?0:Math.min(Math.max((i-Ys)/1e3,0),.18);Ys=i,Es+=t,Js+=t;const e=1/120;for(;Js>=e;)ye.step(Ca,e),Js-=e;pn.draw(ye,t,Es/1.65,Ii,Li,wv()),fr.update(ye,Ca.up||ye.speed<0&&Ca.down,ne.weather),el(ye),cl=requestAnimationFrame($u)}function pr(){on.close(),Se="driving",Dt("pause-game").hidden=Dt("view").hidden=!1,Dt("hud").hidden=!1,Ys=0,fr.start(),cl=requestAnimationFrame($u)}function Ku(){Se!=="menu"||on.open||$e||(clearTimeout(Tc),cancelAnimationFrame(zo),$e=!0,fr.prepare(),Pi.disabled=!0,Pi.querySelector("span").textContent="코스 준비 중…",Dt("error").hidden=!0,requestAnimationFrame(()=>requestAnimationFrame(()=>{try{pn??=al(Dt("scene"),ne),ll(),Es=matchMedia("(prefers-reduced-motion: reduce)").matches?2:0,Js=0,ye=new No(ne.model),ye.distance=Cn[ne.departure].start,pn.draw(ye,0,Es,Ii,Li),el(ye),Dt("cover").classList.add("leaving"),Dt("cover").inert=!0,pr(),document.hidden&&mr()}catch(i){console.error(i),Dt("error").textContent="3D 화면을 열 수 없습니다. 브라우저의 WebGL 2 및 그래픽 가속 설정을 확인해 주세요.",Dt("error").hidden=!1}finally{$e=!1,Pi.disabled=!1,Pi.querySelector("span").textContent="드라이브 시작"}})))}Pi.onclick=Ku;function As(i,t=!0){Dt("picker-error").hidden=!0,Se==="menu"&&Dt("cover").classList.contains("tour")&&(cancelAnimationFrame(zo),Dt("cover").classList.remove("tour"),Ts()),Ao.close(),on.classList.toggle("showroom",i==="garage");for(const e of["options","paused","departure-options","garage"])Dt(e).hidden=e!==i;on.classList.toggle("select-stop",i==="departure-options"),Dt("panel-title").textContent=i==="garage"?"드라이브 맞춤":i==="options"?"환경 설정":i==="paused"?"일시정지":Se==="menu"?"출발지 선택":"구간 이동",on.open||on.showModal(),i==="options"?Bn.focus():i==="paused"?Dt("resume").focus():i==="garage"?Ao.open(ne,t,Se==="paused"):Tv(ne.course,Se==="menu"?ne.departure:Mo(ye.distance)),on.scrollTop=0}Dt("vehicles").onclick=Dt("edit-trip").onclick=()=>{$e||As("garage")};Dt("climate").onclick=()=>{$e||As("garage",!1)};Dt("choose").onclick=Dt("jump").onclick=()=>{$e||As("departure-options")};function mr(){Se==="driving"&&(Se="paused",cancelAnimationFrame(cl),fr.pause(),Bo(),As("paused"))}function ju(){Ao.close(),Se==="menu"?on.close():Dt("paused").hidden?As("paused"):pr()}on.oncancel=i=>{i.preventDefault(),ju()};Dt("pause-game").onclick=mr;Dt("settings").onclick=Dt("pause-options").onclick=()=>{$e||As("options")};Dt("apply").onclick=Dt("exit").onclick=ju;Dt("resume").onclick=pr;Dt("home").onclick=()=>{Se="menu",on.close(),Dt("hud").hidden=Dt("view").hidden=Dt("pause-game").hidden=!0,Dt("cover").inert=!1,Dt("cover").classList.remove("leaving","tour"),Ii=1,dr(),Ts(),Pi.focus({preventScroll:!0})};window.addEventListener("keydown",i=>{on.open||i.ctrlKey||i.metaKey||i.altKey||(Se==="menu"&&i.key==="Enter"&&!(i.target instanceof HTMLButtonElement)&&(i.preventDefault(),i.repeat||Ku()),!(Se!=="driving"||i.repeat)&&(i.key==="Escape"?(i.preventDefault(),mr()):i.code==="KeyR"?hl():i.code==="KeyC"&&Zu()))});window.addEventListener("blur",()=>{Bo(),mr()});document.addEventListener("visibilitychange",()=>{document.hidden&&mr()});
