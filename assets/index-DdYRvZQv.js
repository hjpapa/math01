(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();function Ki(i){return i==="normal"||i==="off"?i:"light"}const Ea=["taxi","bus","sedan","hatch","suv","van","sedan","truck","suv","sedan","van"],nh=[15002095,3164780,10002088,3355711,10170942,14934490,1987158,9406854],ih={west:0,lake:4,river:2,spa:7},Jn=4.44,Wr=2.45;function Wf(i){const t=Math.max(0,Math.min(1,(38-Math.abs(i))/28));return t*t*(3-2*t)}class Xf{vehicles=[];density;passing=0;length;clock=0;route;lastPosition=0;constructor(t,e){this.length=t,this.density=e}reset(){this.route=void 0,this.vehicles.length=0,this.passing=0,this.clock=0}setDensity(t){this.density!==t&&(this.density=t,this.reset())}populate(t,e){this.reset(),this.route=e;const n=this.density==="normal"?36:18,s=this.length/n,r=ih[e]+Math.floor((t%this.length+this.length)%this.length/425);for(let o=0;o<n;o++)for(const a of[1,-1]){const c=o*2+ +(a<0),l=Ea[(r+c+Ea.length)%Ea.length],h=l==="taxi"?16038179:l==="truck"?2581680:l==="bus"?40591:nh[(c*3+ih[e])%nh.length],u=c*2.3,f=(a===1?35:48)+o*s+(o?s*.15*Math.sin(u):0);this.vehicles.push({kind:l,color:h,direction:a,phase:u,gap:f,distance:t+f,offset:a*Jn,braking:!1,passingLane:null,yaw:0})}}advance(t,e,n,s,r=!1){if(this.density==="off")return e;const o=this.route!==n||Math.abs(t-this.lastPosition)>30;if(o)this.populate(t,n);else if(s===0&&t===this.lastPosition)return e;this.lastPosition=t,this.clock+=s,this.passing=0;const a=n==="west"?13.4:17.2,c=this.length;for(const l of this.vehicles){const h=this.clock*.16+l.phase,u=(a+2.1*Math.sin(h))*s;l.distance+=l.direction*u;const f=l.distance-t;if(l.gap=f-c*Math.round(f/c),l.braking=Math.cos(h)<-.95,Math.abs(l.gap)>=38){l.passingLane=null,l.yaw=0,l.offset=l.direction*Jn;continue}const d=Wf(l.gap),g=e*l.direction;if(l.passingLane===null||r){const y=g>Jn-Wr&&(r||!this.vehicles.some(x=>x.direction!==l.direction&&x.passingLane!==null&&x.passingLane<Jn));l.passingLane=y?Math.min(1.54,g-Wr):Jn}const _=Jn+(l.passingLane-Jn)*d,p=_-l.offset*l.direction;if(l.yaw=u&&!o?Math.atan(Math.max(-.18,Math.min(.18,p/u))):0,l.offset=_*l.direction,!r&&l.passingLane<Jn){const y=-4.48+(4.48+l.passingLane+Wr)*d;e=l.direction*Math.max(g,y)}else if(!r){const y=4.48-(4.48-Jn+Wr)*d;e=l.direction*Math.min(g,y)}const m=l.offset-e;this.passing=Math.max(this.passing,52/(52+l.gap**2+m**2))}return e}}const dl="180",qf=0,sh=1,Yf=2,pl=1,$f=2,ni=3,Ei=0,Ke=1,Ie=2,Si=0,Rs=1,vr=2,rh=3,oh=4,jf=5,Bi=100,Jf=101,Zf=102,Kf=103,Qf=104,td=200,ed=201,nd=202,id=203,pc=204,mc=205,sd=206,rd=207,od=208,ad=209,cd=210,ld=211,hd=212,ud=213,fd=214,gc=0,_c=1,vc=2,Ds=3,xc=4,Mc=5,yc=6,Sc=7,aa=0,dd=1,pd=2,bi=0,md=1,gd=2,_d=3,vd=4,xd=5,Md=6,yd=7,Ru=300,Is=301,Us=302,Vo=303,bc=304,ca=306,xr=1e3,Vi=1001,Ec=1002,un=1003,Sd=1004,Xr=1005,yn=1006,wa=1007,xi=1008,Yn=1009,Cu=1010,Pu=1011,Mr=1012,ml=1013,ji=1014,kn=1015,Ur=1016,gl=1017,_l=1018,yr=1020,Lu=35902,Du=35899,Iu=1021,Uu=1022,Un=1023,Sr=1026,br=1027,la=1028,vl=1029,Nu=1030,xl=1031,Ml=1033,Lo=33776,Do=33777,Io=33778,Uo=33779,wc=35840,Tc=35841,Ac=35842,Rc=35843,Cc=36196,Pc=37492,Lc=37496,Dc=37808,Ic=37809,Uc=37810,Nc=37811,Fc=37812,Oc=37813,Bc=37814,zc=37815,kc=37816,Vc=37817,Hc=37818,Gc=37819,Wc=37820,Xc=37821,qc=36492,Yc=36494,$c=36495,jc=36283,Jc=36284,Zc=36285,Kc=36286,bd=3200,Ed=3201,ha=0,wd=1,_i="",Ae="srgb",Ns="srgb-linear",Ho="linear",fe="srgb",rs=7680,ah=519,Td=512,Ad=513,Rd=514,Fu=515,Cd=516,Pd=517,Ld=518,Dd=519,ch=35044,Id=35048,lh="300 es",Vn=2e3,Go=2001;class Hs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hh=1234567;const ur=Math.PI/180,Fs=180/Math.PI;function Qi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function yl(i,t){return(i%t+t)%t}function Ud(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Nd(i,t,e){return i!==t?(e-i)/(t-i):0}function fr(i,t,e){return(1-e)*i+e*t}function Fd(i,t,e,n){return fr(i,t,1-Math.exp(-e*n))}function Od(i,t=1){return t-Math.abs(yl(i,t*2)-t)}function Bd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function zd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function kd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Vd(i,t){return i+Math.random()*(t-i)}function Hd(i){return i*(.5-Math.random())}function Gd(i){i!==void 0&&(hh=i);let t=hh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wd(i){return i*ur}function Xd(i){return i*Fs}function qd(i){return(i&i-1)===0&&i!==0}function Yd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $d(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function jd(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ss(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ie={DEG2RAD:ur,RAD2DEG:Fs,generateUUID:Qi,clamp:Kt,euclideanModulo:yl,mapLinear:Ud,inverseLerp:Nd,lerp:fr,damp:Fd,pingpong:Od,smoothstep:Bd,smootherstep:zd,randInt:kd,randFloat:Vd,randFloatSpread:Hd,seededRandom:Gd,degToRad:Wd,radToDeg:Xd,isPowerOfTwo:qd,ceilPowerOfTwo:Yd,floorPowerOfTwo:$d,setQuaternionFromProperEuler:jd,normalize:Je,denormalize:Ss};class Mt{constructor(t=0,e=0){Mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nr{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==f||l!==d||h!==g){let p=1-a;const m=c*f+l*d+h*g+u*_,y=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const E=Math.sqrt(x),w=Math.atan2(E,m*y);p=Math.sin(p*w)/E,a=Math.sin(a*w)/E}const v=a*y;if(c=c*p+f*v,l=l*p+d*v,h=h*p+g*v,u=u*p+_*v,p===1-a){const E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ta.copy(this).projectOnVector(t),this.sub(Ta)}reflect(t){return this.sub(Ta.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ta=new N,uh=new Nr;class Jt{constructor(t,e,n,s,r,o,a,c,l){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],p=s[3],m=s[6],y=s[1],x=s[4],v=s[7],E=s[2],w=s[5],A=s[8];return r[0]=o*_+a*y+c*E,r[3]=o*p+a*x+c*w,r[6]=o*m+a*v+c*A,r[1]=l*_+h*y+u*E,r[4]=l*p+h*x+u*w,r[7]=l*m+h*v+u*A,r[2]=f*_+d*y+g*E,r[5]=f*p+d*x+g*w,r[8]=f*m+d*v+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Aa.makeScale(t,e)),this}rotate(t){return this.premultiply(Aa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Aa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Aa=new Jt;function Ou(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jd(){const i=Wo("canvas");return i.style.display="block",i}const fh={};function Er(i){i in fh||(fh[i]=!0,console.warn(i))}function Zd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const dh=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ph=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kd(){const i={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fe&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?Ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Er("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Er("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ns]:{primaries:t,whitePoint:n,transfer:Ho,toXYZ:dh,fromXYZ:ph,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ae},outputColorSpaceConfig:{drawingBufferColorSpace:Ae}},[Ae]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:dh,fromXYZ:ph,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ae}}}),i}const ae=Kd();function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let os;class Qd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{os===void 0&&(os=Wo("canvas")),os.width=t.width,os.height=t.height;const s=os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Wo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=oi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(oi(e[n]/255)*255):e[n]=oi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let tp=0;class Sl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Qi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ra(s[o].image)):r.push(Ra(s[o]))}else r=Ra(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ra(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ep=0;const Ca=new N;class We extends Hs{constructor(t=We.DEFAULT_IMAGE,e=We.DEFAULT_MAPPING,n=Vi,s=Vi,r=yn,o=xi,a=Un,c=Yn,l=We.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Qi(),this.name="",this.source=new Sl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ca).x}get height(){return this.source.getSize(Ca).y}get depth(){return this.source.getSize(Ca).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ru)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xr:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case Ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xr:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case Ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=Ru;We.DEFAULT_ANISOTROPY=1;class Re{constructor(t=0,e=0,n=0,s=1){Re.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,v=(d+1)/2,E=(m+1)/2,w=(h+f)/4,A=(u+_)/4,C=(g+p)/4;return x>v&&x>E?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=w/n,r=A/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=C/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=A/r,s=C/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class np extends Hs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new We(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ji extends np{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Bu extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ip extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ts{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,En):En.fromBufferAttribute(r,o),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qr.copy(n.boundingBox)),qr.applyMatrix4(t.matrixWorld),this.union(qr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ys),Yr.subVectors(this.max,Ys),as.subVectors(t.a,Ys),cs.subVectors(t.b,Ys),ls.subVectors(t.c,Ys),hi.subVectors(cs,as),ui.subVectors(ls,cs),Pi.subVectors(as,ls);let e=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Pi.z,Pi.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Pi.z,0,-Pi.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Pi.y,Pi.x,0];return!Pa(e,as,cs,ls,Yr)||(e=[1,0,0,0,1,0,0,0,1],!Pa(e,as,cs,ls,Yr))?!1:($r.crossVectors(hi,ui),e=[$r.x,$r.y,$r.z],Pa(e,as,cs,ls,Yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Zn=[new N,new N,new N,new N,new N,new N,new N,new N],En=new N,qr=new ts,as=new N,cs=new N,ls=new N,hi=new N,ui=new N,Pi=new N,Ys=new N,Yr=new N,$r=new N,Li=new N;function Pa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Li.fromArray(i,r);const a=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),c=t.dot(Li),l=e.dot(Li),h=n.dot(Li);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const sp=new ts,$s=new N,La=new N;class es{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):sp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);const e=$s.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(La.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(La)),this.expandByPoint($s.copy(t.center).sub(La))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Kn=new N,Da=new N,jr=new N,fi=new N,Ia=new N,Jr=new N,Ua=new N;class bl{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Da.copy(t).add(e).multiplyScalar(.5),jr.copy(e).sub(t).normalize(),fi.copy(this.origin).sub(Da);const r=t.distanceTo(e)*.5,o=-this.direction.dot(jr),a=fi.dot(this.direction),c=-fi.dot(jr),l=fi.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Da).addScaledVector(jr,f),d}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);const n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,s,r){Ia.subVectors(e,t),Jr.subVectors(n,t),Ua.crossVectors(Ia,Jr);let o=this.direction.dot(Ua),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fi.subVectors(this.origin,t);const c=a*this.direction.dot(Jr.crossVectors(fi,Jr));if(c<0)return null;const l=a*this.direction.dot(Ia.cross(fi));if(l<0||c+l>o)return null;const h=-a*fi.dot(Ua);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class se{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,g,_,p){se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,_,p)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),o=1/hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,_=l*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,_=l*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rp,t,op)}lookAt(t,e,n){const s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),di.crossVectors(n,an),di.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),di.crossVectors(n,an)),di.normalize(),Zr.crossVectors(an,di),s[0]=di.x,s[4]=Zr.x,s[8]=an.x,s[1]=di.y,s[5]=Zr.y,s[9]=an.y,s[2]=di.z,s[6]=Zr.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],p=n[10],m=n[14],y=n[3],x=n[7],v=n[11],E=n[15],w=s[0],A=s[4],C=s[8],b=s[12],M=s[1],P=s[5],z=s[9],O=s[13],$=s[2],k=s[6],H=s[10],J=s[14],G=s[3],dt=s[7],at=s[11],st=s[15];return r[0]=o*w+a*M+c*$+l*G,r[4]=o*A+a*P+c*k+l*dt,r[8]=o*C+a*z+c*H+l*at,r[12]=o*b+a*O+c*J+l*st,r[1]=h*w+u*M+f*$+d*G,r[5]=h*A+u*P+f*k+d*dt,r[9]=h*C+u*z+f*H+d*at,r[13]=h*b+u*O+f*J+d*st,r[2]=g*w+_*M+p*$+m*G,r[6]=g*A+_*P+p*k+m*dt,r[10]=g*C+_*z+p*H+m*at,r[14]=g*b+_*O+p*J+m*st,r[3]=y*w+x*M+v*$+E*G,r[7]=y*A+x*P+v*k+E*dt,r[11]=y*C+x*z+v*H+E*at,r[15]=y*b+x*O+v*J+E*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+_*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+p*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+m*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],p=t[14],m=t[15],y=u*p*l-_*f*l+_*c*d-a*p*d-u*c*m+a*f*m,x=g*f*l-h*p*l-g*c*d+o*p*d+h*c*m-o*f*m,v=h*_*l-g*u*l+g*a*d-o*_*d-h*a*m+o*u*m,E=g*u*c-h*_*c-g*a*f+o*_*f+h*a*p-o*u*p,w=e*y+n*x+s*v+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return t[0]=y*A,t[1]=(_*f*r-u*p*r-_*s*d+n*p*d+u*s*m-n*f*m)*A,t[2]=(a*p*r-_*c*r+_*s*l-n*p*l-a*s*m+n*c*m)*A,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*A,t[4]=x*A,t[5]=(h*p*r-g*f*r+g*s*d-e*p*d-h*s*m+e*f*m)*A,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*A,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*A,t[8]=v*A,t[9]=(g*u*r-h*_*r-g*n*d+e*_*d+h*n*m-e*u*m)*A,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*m+e*a*m)*A,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*A,t[12]=E*A,t[13]=(h*_*s-g*u*s+g*n*f-e*_*f-h*n*p+e*u*p)*A,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*p-e*a*p)*A,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,_=o*h,p=o*u,m=a*u,y=c*l,x=c*h,v=c*u,E=n.x,w=n.y,A=n.z;return s[0]=(1-(_+m))*E,s[1]=(d+v)*E,s[2]=(g-x)*E,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(f+m))*w,s[6]=(p+y)*w,s[7]=0,s[8]=(g+x)*A,s[9]=(p-y)*A,s[10]=(1-(f+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=hs.set(s[0],s[1],s[2]).length();const o=hs.set(s[4],s[5],s[6]).length(),a=hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],wn.copy(this);const l=1/r,h=1/o,u=1/a;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,e.setFromRotationMatrix(wn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Vn,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Vn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Go)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Vn,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Vn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Go)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const hs=new N,wn=new se,rp=new N(0,0,0),op=new N(1,1,1),di=new N,Zr=new N,an=new N,mh=new se,gh=new Nr;class bn{constructor(t=0,e=0,n=0,s=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gh.setFromEuler(this),this.setFromQuaternion(gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class zu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ap=0;const _h=new N,us=new Nr,Qn=new se,Kr=new N,js=new N,cp=new N,lp=new Nr,vh=new N(1,0,0),xh=new N(0,1,0),Mh=new N(0,0,1),yh={type:"added"},hp={type:"removed"},fs={type:"childadded",child:null},Na={type:"childremoved",child:null};class ve extends Hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ve.DEFAULT_UP.clone();const t=new N,e=new bn,n=new Nr,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Jt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.multiply(us),this}rotateOnWorldAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.premultiply(us),this}rotateX(t){return this.rotateOnAxis(vh,t)}rotateY(t){return this.rotateOnAxis(xh,t)}rotateZ(t){return this.rotateOnAxis(Mh,t)}translateOnAxis(t,e){return _h.copy(t).applyQuaternion(this.quaternion),this.position.add(_h.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vh,t)}translateY(t){return this.translateOnAxis(xh,t)}translateZ(t){return this.translateOnAxis(Mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Kr.copy(t):Kr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(js,Kr,this.up):Qn.lookAt(Kr,js,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),us.setFromRotationMatrix(Qn),this.quaternion.premultiply(us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yh),fs.child=t,this.dispatchEvent(fs),fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hp),Na.child=t,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yh),fs.child=t,this.dispatchEvent(fs),fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,cp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,lp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ve.DEFAULT_UP=new N(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Tn=new N,ti=new N,Fa=new N,ei=new N,ds=new N,ps=new N,Sh=new N,Oa=new N,Ba=new N,za=new N,ka=new Re,Va=new Re,Ha=new Re;class Pn{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Tn.subVectors(t,e),s.cross(Tn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Tn.subVectors(s,e),ti.subVectors(n,e),Fa.subVectors(t,e);const o=Tn.dot(Tn),a=Tn.dot(ti),c=Tn.dot(Fa),l=ti.dot(ti),h=ti.dot(Fa),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ei.x),c.addScaledVector(o,ei.y),c.addScaledVector(a,ei.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ka.setScalar(0),Va.setScalar(0),Ha.setScalar(0),ka.fromBufferAttribute(t,e),Va.fromBufferAttribute(t,n),Ha.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ka,r.x),o.addScaledVector(Va,r.y),o.addScaledVector(Ha,r.z),o}static isFrontFacing(t,e,n,s){return Tn.subVectors(n,e),ti.subVectors(t,e),Tn.cross(ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Tn.cross(ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Pn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;ds.subVectors(s,n),ps.subVectors(r,n),Oa.subVectors(t,n);const c=ds.dot(Oa),l=ps.dot(Oa);if(c<=0&&l<=0)return e.copy(n);Ba.subVectors(t,s);const h=ds.dot(Ba),u=ps.dot(Ba);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ds,o);za.subVectors(t,r);const d=ds.dot(za),g=ps.dot(za);if(g>=0&&d<=g)return e.copy(r);const _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ps,a);const p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Sh.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Sh,a);const m=1/(p+_+f);return o=_*m,a=f*m,e.copy(n).addScaledVector(ds,o).addScaledVector(ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function Ga(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ct{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=yl(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ga(o,r,t+1/3),this.g=Ga(o,r,t),this.b=Ga(o,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Ae){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){const n=ku[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return ae.workingToColorSpace(qe.copy(this),t),Math.round(Kt(qe.r*255,0,255))*65536+Math.round(Kt(qe.g*255,0,255))*256+Math.round(Kt(qe.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(qe.copy(this),e);const n=qe.r,s=qe.g,r=qe.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=Ae){ae.workingToColorSpace(qe.copy(this),t);const e=qe.r,n=qe.g,s=qe.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(Qr);const n=fr(pi.h,Qr.h,e),s=fr(pi.s,Qr.s,e),r=fr(pi.l,Qr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qe=new Ct;Ct.NAMES=ku;let up=0;class li extends Hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=Rs,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pc,this.blendDst=mc,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pc&&(n.blendSrc=this.blendSrc),this.blendDst!==mc&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ah&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ce extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Le=new N,to=new Mt;let fp=0;class fn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ch,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)to.fromBufferAttribute(this,e),to.applyMatrix3(t),this.setXY(e,to.x,to.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ss(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ss(e,this.array)),e}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ss(e,this.array)),e}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ss(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ss(e,this.array)),e}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array),r=Je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ch&&(t.usage=this.usage),t}}class Vu extends fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Hu extends fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Bt extends fn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let dp=0;const _n=new se,Wa=new ve,ms=new N,cn=new ts,Js=new ts,ke=new N;class he extends Hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ou(t)?Hu:Vu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return Wa.lookAt(t),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Js.setFromBufferAttribute(a),this.morphTargetsRelative?(ke.addVectors(cn.min,Js.min),cn.expandByPoint(ke),ke.addVectors(cn.max,Js.max),cn.expandByPoint(ke)):(cn.expandByPoint(Js.min),cn.expandByPoint(Js.max))}cn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ke.fromBufferAttribute(a,l),c&&(ms.fromBufferAttribute(t,l),ke.add(ms)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new N,c[C]=new N;const l=new N,h=new N,u=new N,f=new Mt,d=new Mt,g=new Mt,_=new N,p=new N;function m(C,b,M){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),a[C].add(_),a[b].add(_),a[M].add(_),c[C].add(p),c[b].add(p),c[M].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,b=y.length;C<b;++C){const M=y[C],P=M.start,z=M.count;for(let O=P,$=P+z;O<$;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const x=new N,v=new N,E=new N,w=new N;function A(C){E.fromBufferAttribute(s,C),w.copy(E);const b=a[C];x.copy(b),x.sub(E.multiplyScalar(E.dot(b))).normalize(),v.crossVectors(w,b);const P=v.dot(c[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,P)}for(let C=0,b=y.length;C<b;++C){const M=y[C],P=M.start,z=M.count;for(let O=P,$=P+z;O<$;O+=3)A(t.getX(O+0)),A(t.getX(O+1)),A(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let m=0;m<h;m++)f[g++]=l[d++]}return new fn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new he,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bh=new se,Di=new bl,eo=new es,Eh=new N,no=new N,io=new N,so=new N,Xa=new N,ro=new N,wh=new N,oo=new N;class $t extends ve{constructor(t=new he,e=new Ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){ro.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Xa.fromBufferAttribute(u,t),o?ro.addScaledVector(Xa,h):ro.addScaledVector(Xa.sub(e),h))}e.add(ro)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!(eo.containsPoint(Di.origin)===!1&&(Di.intersectSphere(eo,Eh)===null||Di.origin.distanceToSquared(Eh)>(t.far-t.near)**2))&&(bh.copy(r).invert(),Di.copy(t.ray).applyMatrix4(bh),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const p=f[g],m=o[p.materialIndex],y=Math.max(p.start,d.start),x=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let v=y,E=x;v<E;v+=3){const w=a.getX(v),A=a.getX(v+1),C=a.getX(v+2);s=ao(this,m,t,n,l,h,u,w,A,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){const y=a.getX(p),x=a.getX(p+1),v=a.getX(p+2);s=ao(this,o,t,n,l,h,u,y,x,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const p=f[g],m=o[p.materialIndex],y=Math.max(p.start,d.start),x=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let v=y,E=x;v<E;v+=3){const w=v,A=v+1,C=v+2;s=ao(this,m,t,n,l,h,u,w,A,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){const y=p,x=p+1,v=p+2;s=ao(this,o,t,n,l,h,u,y,x,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function pp(i,t,e,n,s,r,o,a){let c;if(t.side===Ke?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ei,a),c===null)return null;oo.copy(a),oo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(oo);return l<e.near||l>e.far?null:{distance:l,point:oo.clone(),object:i}}function ao(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,no),i.getVertexPosition(c,io),i.getVertexPosition(l,so);const h=pp(i,t,e,n,no,io,so,wh);if(h){const u=new N;Pn.getBarycoord(wh,no,io,so,u),s&&(h.uv=Pn.getInterpolatedAttribute(s,a,c,l,u,new Mt)),r&&(h.uv1=Pn.getInterpolatedAttribute(r,a,c,l,u,new Mt)),o&&(h.normal=Pn.getInterpolatedAttribute(o,a,c,l,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new N,materialIndex:0};Pn.getNormal(no,io,so,f.normal),h.face=f,h.barycoord=u}return h}class dn extends he{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function g(_,p,m,y,x,v,E,w,A,C,b){const M=v/A,P=E/C,z=v/2,O=E/2,$=w/2,k=A+1,H=C+1;let J=0,G=0;const dt=new N;for(let at=0;at<H;at++){const st=at*P-O;for(let Pt=0;Pt<k;Pt++){const Rt=Pt*M-z;dt[_]=Rt*y,dt[p]=st*x,dt[m]=$,l.push(dt.x,dt.y,dt.z),dt[_]=0,dt[p]=0,dt[m]=w>0?1:-1,h.push(dt.x,dt.y,dt.z),u.push(Pt/A),u.push(1-at/C),J+=1}}for(let at=0;at<C;at++)for(let st=0;st<A;st++){const Pt=f+st+k*at,Rt=f+st+k*(at+1),Wt=f+(st+1)+k*(at+1),qt=f+(st+1)+k*at;c.push(Pt,Rt,qt),c.push(Rt,Wt,qt),G+=6}a.addGroup(d,G,b),d+=G,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Os(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ze(i){const t={};for(let e=0;e<i.length;e++){const n=Os(i[e]);for(const s in n)t[s]=n[s]}return t}function mp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Gu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const El={clone:Os,merge:Ze};var gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class sn extends li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gp,this.fragmentShader=_p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Wu extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const mi=new N,Th=new Mt,Ah=new Mt;class nn extends Wu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Fs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,Th,Ah),e.subVectors(Ah,Th)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ur*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const gs=-90,_s=1;class vp extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new nn(gs,_s,t,e);s.layers=this.layers,this.add(s);const r=new nn(gs,_s,t,e);r.layers=this.layers,this.add(r);const o=new nn(gs,_s,t,e);o.layers=this.layers,this.add(o);const a=new nn(gs,_s,t,e);a.layers=this.layers,this.add(a);const c=new nn(gs,_s,t,e);c.layers=this.layers,this.add(c);const l=new nn(gs,_s,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Go)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Xu extends We{constructor(t=[],e=Is,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class xp extends Ji{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dn(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:Si});r.uniforms.tEquirect.value=e;const o=new $t(s,r),a=e.minFilter;return e.minFilter===xi&&(e.minFilter=yn),new vp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class me extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mp={type:"move"};class qa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class wr{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ct(t),this.density=e}clone(){return new wr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Qc extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const co=new N,Rh=new N;class Ti extends ve{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let n=0,s=e.length;n<s;n++){const r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);const s=this.levels;let r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){const e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){const s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){co.setFromMatrixPosition(this.matrixWorld);const s=t.ray.origin.distanceTo(co);this.getObjectForDistance(s).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){co.setFromMatrixPosition(t.matrixWorld),Rh.setFromMatrixPosition(this.matrixWorld);const n=co.distanceTo(Rh)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let o=e[s].distance;if(e[s].object.visible&&(o-=o*e[s].hysteresis),n>=o)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){const e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];const n=this.levels;for(let s=0,r=n.length;s<r;s++){const o=n[s];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}}class wl extends We{constructor(t=null,e=1,n=1,s,r,o,a,c,l=un,h=un,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tl extends fn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const vs=new se,Ch=new se,lo=[],Ph=new ts,yp=new se,Zs=new $t,Ks=new es;class ai extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new tl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ts),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vs),Ph.copy(t.boundingBox).applyMatrix4(vs),this.boundingBox.union(Ph)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new es),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vs),Ks.copy(t.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(Ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Zs.geometry=this.geometry,Zs.material=this.material,Zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),t.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vs),Ch.multiplyMatrices(n,vs),Zs.matrixWorld=Ch,Zs.raycast(t,lo);for(let o=0,a=lo.length;o<a;o++){const c=lo[o];c.instanceId=r,c.object=this,e.push(c)}lo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new tl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new wl(new Float32Array(s*this.count),s,this.count,la,kn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ya=new N,Sp=new N,bp=new Jt;class Fi{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ya.subVectors(n,e).cross(Sp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ya),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||bp.getNormalMatrix(t),s=this.coplanarPoint(Ya).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ii=new es,Ep=new Mt(.5,.5),ho=new N;class Tl{constructor(t=new Fi,e=new Fi,n=new Fi,s=new Fi,r=new Fi,o=new Fi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],_=r[9],p=r[10],m=r[11],y=r[12],x=r[13],v=r[14],E=r[15];if(s[0].setComponents(l-o,d-h,m-g,E-y).normalize(),s[1].setComponents(l+o,d+h,m+g,E+y).normalize(),s[2].setComponents(l+a,d+u,m+_,E+x).normalize(),s[3].setComponents(l-a,d-u,m-_,E-x).normalize(),n)s[4].setComponents(c,f,p,v).normalize(),s[5].setComponents(l-c,d-f,m-p,E-v).normalize();else if(s[4].setComponents(l-c,d-f,m-p,E-v).normalize(),e===Vn)s[5].setComponents(l+c,d+f,m+p,E+v).normalize();else if(e===Go)s[5].setComponents(c,f,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){Ii.center.set(0,0,0);const e=Ep.distanceTo(t.center);return Ii.radius=.7071067811865476+e,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ho.x=s.normal.x>0?t.max.x:t.min.x,ho.y=s.normal.y>0?t.max.y:t.min.y,ho.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ho)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class wp extends li{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Xo=new N,qo=new N,Lh=new se,Qs=new bl,uo=new es,$a=new N,Dh=new N;class Tp extends ve{constructor(t=new he,e=new wp){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Xo.fromBufferAttribute(e,s-1),qo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Xo.distanceTo(qo);t.setAttribute("lineDistance",new Bt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(s),uo.radius+=r,t.ray.intersectsSphere(uo)===!1)return;Lh.copy(s).invert(),Qs.copy(t.ray).applyMatrix4(Lh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=d,p=g-1;_<p;_+=l){const m=h.getX(_),y=h.getX(_+1),x=fo(this,t,Qs,c,m,y,_);x&&e.push(x)}if(this.isLineLoop){const _=h.getX(g-1),p=h.getX(d),m=fo(this,t,Qs,c,_,p,g-1);m&&e.push(m)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=d,p=g-1;_<p;_+=l){const m=fo(this,t,Qs,c,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){const _=fo(this,t,Qs,c,g-1,d,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function fo(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(Xo.fromBufferAttribute(a,s),qo.fromBufferAttribute(a,r),e.distanceSqToSegment(Xo,qo,$a,Dh)>n)return;$a.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo($a);if(!(l<t.near||l>t.far))return{distance:l,point:Dh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}class qu extends li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ih=new se,el=new bl,po=new es,mo=new N;class Yu extends ve{constructor(t=new he,e=new qu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(s),po.radius+=r,t.ray.intersectsSphere(po)===!1)return;Ih.copy(s).invert(),el.copy(t.ray).applyMatrix4(Ih);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,_=d;g<_;g++){const p=l.getX(g);mo.fromBufferAttribute(u,p),Uh(mo,p,c,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,_=d;g<_;g++)mo.fromBufferAttribute(u,g),Uh(mo,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Uh(i,t,e,n,s,r,o){const a=el.distanceSqToPoint(i);if(a<e){const c=new N;el.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class pn extends We{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $u extends We{constructor(t,e,n=ji,s,r,o,a=un,c=un,l,h=Sr,u=1){if(h!==Sr&&h!==br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ju extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ua extends he{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new N,h=new Mt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(a,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ua(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Bs extends he{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const _=[],p=n/2;let m=0;y(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(d,2));function y(){const v=new N,E=new N;let w=0;const A=(e-t)/n;for(let C=0;C<=r;C++){const b=[],M=C/r,P=M*(e-t)+t;for(let z=0;z<=s;z++){const O=z/s,$=O*c+a,k=Math.sin($),H=Math.cos($);E.x=P*k,E.y=-M*n+p,E.z=P*H,u.push(E.x,E.y,E.z),v.set(k,A,H).normalize(),f.push(v.x,v.y,v.z),d.push(O,1-M),b.push(g++)}_.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){const M=_[b][C],P=_[b+1][C],z=_[b+1][C+1],O=_[b][C+1];(t>0||b!==0)&&(h.push(M,P,O),w+=3),(e>0||b!==r-1)&&(h.push(P,z,O),w+=3)}l.addGroup(m,w,0),m+=w}function x(v){const E=g,w=new Mt,A=new N;let C=0;const b=v===!0?t:e,M=v===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,p*M,0),f.push(0,M,0),d.push(.5,.5),g++;const P=g;for(let z=0;z<=s;z++){const $=z/s*c+a,k=Math.cos($),H=Math.sin($);A.x=b*H,A.y=p*M,A.z=b*k,u.push(A.x,A.y,A.z),f.push(0,M,0),w.x=k*.5+.5,w.y=H*.5*M+.5,d.push(w.x,w.y),g++}for(let z=0;z<s;z++){const O=E+z,$=P+z;v===!0?h.push($,$+1,O):h.push($+1,$,O),C+=3}l.addGroup(m,C,v===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Al extends Bs{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Al(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Rl extends he{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const x=new N,v=new N,E=new N;for(let w=0;w<e.length;w+=3)d(e[w+0],x),d(e[w+1],v),d(e[w+2],E),c(x,v,E,y)}function c(y,x,v,E){const w=E+1,A=[];for(let C=0;C<=w;C++){A[C]=[];const b=y.clone().lerp(v,C/w),M=x.clone().lerp(v,C/w),P=w-C;for(let z=0;z<=P;z++)z===0&&C===w?A[C][z]=b:A[C][z]=b.clone().lerp(M,z/P)}for(let C=0;C<w;C++)for(let b=0;b<2*(w-C)-1;b++){const M=Math.floor(b/2);b%2===0?(f(A[C][M+1]),f(A[C+1][M]),f(A[C][M])):(f(A[C][M+1]),f(A[C+1][M+1]),f(A[C+1][M]))}}function l(y){const x=new N;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(y),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){const y=new N;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const v=p(y)/2/Math.PI+.5,E=m(y)/Math.PI+.5;o.push(v,1-E)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){const x=o[y+0],v=o[y+2],E=o[y+4],w=Math.max(x,v,E),A=Math.min(x,v,E);w>.9&&A<.1&&(x<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,x){const v=y*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function g(){const y=new N,x=new N,v=new N,E=new N,w=new Mt,A=new Mt,C=new Mt;for(let b=0,M=0;b<r.length;b+=9,M+=6){y.set(r[b+0],r[b+1],r[b+2]),x.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),w.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),E.copy(y).add(x).add(v).divideScalar(3);const P=p(E);_(w,M+0,y,P),_(A,M+2,x,P),_(C,M+4,v,P)}}function _(y,x,v,E){E<0&&y.x===1&&(o[x]=y.x-1),v.x===0&&v.z===0&&(o[x]=E/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rl(t.vertices,t.indices,t.radius,t.details)}}class $n{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Mt:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new N,s=[],r=[],o=[],a=new N,c=new se;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Kt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Kt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Cl extends $n{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Mt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ap extends Cl{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Pl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const go=new N,ja=new Pl,Ja=new Pl,Za=new Pl;class Ll extends $n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(go.subVectors(s[0],s[1]).add(s[0]),l=go);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(go.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=go),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),ja.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,_,p),Ja.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,_,p),Za.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(ja.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Ja.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Za.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ja.calc(c),Ja.calc(c),Za.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Nh(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Rp(i,t){const e=1-i;return e*e*t}function Cp(i,t){return 2*(1-i)*i*t}function Pp(i,t){return i*i*t}function dr(i,t,e,n){return Rp(i,t)+Cp(i,e)+Pp(i,n)}function Lp(i,t){const e=1-i;return e*e*e*t}function Dp(i,t){const e=1-i;return 3*e*e*i*t}function Ip(i,t){return 3*(1-i)*i*i*t}function Up(i,t){return i*i*i*t}function pr(i,t,e,n,s){return Lp(i,t)+Dp(i,e)+Ip(i,n)+Up(i,s)}class Ju extends $n{constructor(t=new Mt,e=new Mt,n=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Mt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pr(t,s.x,r.x,o.x,a.x),pr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Np extends $n{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pr(t,s.x,r.x,o.x,a.x),pr(t,s.y,r.y,o.y,a.y),pr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zu extends $n{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fp extends $n{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ku extends $n{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(dr(t,s.x,r.x,o.x),dr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qu extends $n{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(dr(t,s.x,r.x,o.x),dr(t,s.y,r.y,o.y),dr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tf extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Nh(a,c.x,l.x,h.x,u.x),Nh(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}}var Yo=Object.freeze({__proto__:null,ArcCurve:Ap,CatmullRomCurve3:Ll,CubicBezierCurve:Ju,CubicBezierCurve3:Np,EllipseCurve:Cl,LineCurve:Zu,LineCurve3:Fp,QuadraticBezierCurve:Ku,QuadraticBezierCurve3:Qu,SplineCurve:tf});class Op extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Yo[s.type]().fromJSON(s))}return this}}class Fh extends Op{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Zu(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Ku(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Ju(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s),new Mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new tf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new Cl(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ef extends Fh{constructor(t){super(t),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Fh().fromJSON(s))}return this}}function Bp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=nf(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Gp(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Tr(r,o,e,a,c,l,0),o}function nf(i,t,e,n,s){let r;if(s===t0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Oh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Oh(o/n|0,i[o],i[o+1],r);return r&&zs(r,r.next)&&(Rr(r),r=r.next),r}function Zi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(zs(e,e.next)||Ee(e.prev,e,e.next)===0)){if(Rr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Tr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&$p(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?kp(i,n,s,r):zp(i)){t.push(c.i,i.i,l.i),Rr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Vp(Zi(i),t),Tr(i,t,e,n,s,r,2)):o===2&&Hp(i,t,e,n,s,r):Tr(Zi(i),t,e,n,s,r,1);break}}}function zp(i){const t=i.prev,e=i,n=i.next;if(Ee(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&rr(s,a,r,c,o,l,g.x,g.y)&&Ee(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function kp(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Ee(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),_=Math.max(a,c,l),p=Math.max(h,u,f),m=nl(d,g,t,e,n),y=nl(_,p,t,e,n);let x=i.prevZ,v=i.nextZ;for(;x&&x.z>=m&&v&&v.z<=y;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&rr(a,h,c,u,l,f,x.x,x.y)&&Ee(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=d&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&rr(a,h,c,u,l,f,v.x,v.y)&&Ee(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&rr(a,h,c,u,l,f,x.x,x.y)&&Ee(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&rr(a,h,c,u,l,f,v.x,v.y)&&Ee(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Vp(i,t){let e=i;do{const n=e.prev,s=e.next.next;!zs(n,s)&&rf(n,e,e.next,s)&&Ar(n,s)&&Ar(s,n)&&(t.push(n.i,e.i,s.i),Rr(e),Rr(e.next),e=i=s),e=e.next}while(e!==i);return Zi(e)}function Hp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Zp(o,a)){let c=of(o,a);o=Zi(o,o.next),c=Zi(c,c.next),Tr(o,t,e,n,s,r,0),Tr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Gp(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=nf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Jp(l))}s.sort(Wp);for(let r=0;r<s.length;r++)e=Xp(s[r],e);return e}function Wp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Xp(i,t){const e=qp(i,t);if(!e)return t;const n=of(e,i);return Zi(n,n.next),Zi(e,e.next)}function qp(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(zs(i,e))return e;do{if(zs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&sf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);Ar(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Yp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Yp(i,t){return Ee(i.prev,i,t.prev)<0&&Ee(t.next,i,i.next)<0}function $p(i,t,e,n){let s=i;do s.z===0&&(s.z=nl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,jp(s)}function jp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function nl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Jp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function sf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function rr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&sf(i,t,e,n,s,r,o,a)}function Zp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Kp(i,t)&&(Ar(i,t)&&Ar(t,i)&&Qp(i,t)&&(Ee(i.prev,i,t.prev)||Ee(i,t.prev,t))||zs(i,t)&&Ee(i.prev,i,i.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function zs(i,t){return i.x===t.x&&i.y===t.y}function rf(i,t,e,n){const s=vo(Ee(i,t,e)),r=vo(Ee(i,t,n)),o=vo(Ee(e,n,i)),a=vo(Ee(e,n,t));return!!(s!==r&&o!==a||s===0&&_o(i,e,t)||r===0&&_o(i,n,t)||o===0&&_o(e,i,n)||a===0&&_o(e,t,n))}function _o(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function vo(i){return i>0?1:i<0?-1:0}function Kp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&rf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ar(i,t){return Ee(i.prev,i,i.next)<0?Ee(i,t,i.next)>=0&&Ee(i,i.prev,t)>=0:Ee(i,t,i.prev)<0||Ee(i,i.next,t)<0}function Qp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function of(i,t){const e=il(i.i,i.x,i.y),n=il(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Oh(i,t,e,n){const s=il(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Rr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function il(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function t0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class e0{static triangulate(t,e,n=2){return Bp(t,e,n)}}class bs{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return bs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Bh(t),zh(n,t);let o=t.length;e.forEach(Bh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,zh(n,e[c]);const a=e0.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Bh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function zh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Dl extends he{constructor(t=new ef([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Bt(s,3)),this.setAttribute("uv",new Bt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:n0;let x,v=!1,E,w,A,C;m&&(x=m.getSpacedPoints(h),v=!0,f=!1,E=m.computeFrenetFrames(h,!1),w=new N,A=new N,C=new N),f||(p=0,d=0,g=0,_=0);const b=a.extractPoints(l);let M=b.shape;const P=b.holes;if(!bs.isClockWise(M)){M=M.reverse();for(let ht=0,rt=P.length;ht<rt;ht++){const ot=P[ht];bs.isClockWise(ot)&&(P[ht]=ot.reverse())}}function O(ht){const ot=10000000000000001e-36;let tt=ht[0];for(let gt=1;gt<=ht.length;gt++){const ft=gt%ht.length,xt=ht[ft],Tt=xt.x-tt.x,Ht=xt.y-tt.y,R=Tt*Tt+Ht*Ht,S=Math.max(Math.abs(xt.x),Math.abs(xt.y),Math.abs(tt.x),Math.abs(tt.y)),q=ot*S*S;if(R<=q){ht.splice(ft,1),gt--;continue}tt=xt}}O(M),P.forEach(O);const $=P.length,k=M;for(let ht=0;ht<$;ht++){const rt=P[ht];M=M.concat(rt)}function H(ht,rt,ot){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(rt,ot)}const J=M.length;function G(ht,rt,ot){let tt,gt,ft;const xt=ht.x-rt.x,Tt=ht.y-rt.y,Ht=ot.x-ht.x,R=ot.y-ht.y,S=xt*xt+Tt*Tt,q=xt*R-Tt*Ht;if(Math.abs(q)>Number.EPSILON){const Q=Math.sqrt(S),ut=Math.sqrt(Ht*Ht+R*R),et=rt.x-Tt/Q,Nt=rt.y+xt/Q,vt=ot.x-R/ut,Ut=ot.y+Ht/ut,I=((vt-et)*R-(Ut-Nt)*Ht)/(xt*R-Tt*Ht);tt=et+xt*I-ht.x,gt=Nt+Tt*I-ht.y;const F=tt*tt+gt*gt;if(F<=2)return new Mt(tt,gt);ft=Math.sqrt(F/2)}else{let Q=!1;xt>Number.EPSILON?Ht>Number.EPSILON&&(Q=!0):xt<-Number.EPSILON?Ht<-Number.EPSILON&&(Q=!0):Math.sign(Tt)===Math.sign(R)&&(Q=!0),Q?(tt=-Tt,gt=xt,ft=Math.sqrt(S)):(tt=xt,gt=Tt,ft=Math.sqrt(S/2))}return new Mt(tt/ft,gt/ft)}const dt=[];for(let ht=0,rt=k.length,ot=rt-1,tt=ht+1;ht<rt;ht++,ot++,tt++)ot===rt&&(ot=0),tt===rt&&(tt=0),dt[ht]=G(k[ht],k[ot],k[tt]);const at=[];let st,Pt=dt.concat();for(let ht=0,rt=$;ht<rt;ht++){const ot=P[ht];st=[];for(let tt=0,gt=ot.length,ft=gt-1,xt=tt+1;tt<gt;tt++,ft++,xt++)ft===gt&&(ft=0),xt===gt&&(xt=0),st[tt]=G(ot[tt],ot[ft],ot[xt]);at.push(st),Pt=Pt.concat(st)}let Rt;if(p===0)Rt=bs.triangulateShape(k,P);else{const ht=[],rt=[];for(let ot=0;ot<p;ot++){const tt=ot/p,gt=d*Math.cos(tt*Math.PI/2),ft=g*Math.sin(tt*Math.PI/2)+_;for(let xt=0,Tt=k.length;xt<Tt;xt++){const Ht=H(k[xt],dt[xt],ft);bt(Ht.x,Ht.y,-gt),tt===0&&ht.push(Ht)}for(let xt=0,Tt=$;xt<Tt;xt++){const Ht=P[xt];st=at[xt];const R=[];for(let S=0,q=Ht.length;S<q;S++){const Q=H(Ht[S],st[S],ft);bt(Q.x,Q.y,-gt),tt===0&&R.push(Q)}tt===0&&rt.push(R)}}Rt=bs.triangulateShape(ht,rt)}const Wt=Rt.length,qt=g+_;for(let ht=0;ht<J;ht++){const rt=f?H(M[ht],Pt[ht],qt):M[ht];v?(A.copy(E.normals[0]).multiplyScalar(rt.x),w.copy(E.binormals[0]).multiplyScalar(rt.y),C.copy(x[0]).add(A).add(w),bt(C.x,C.y,C.z)):bt(rt.x,rt.y,0)}for(let ht=1;ht<=h;ht++)for(let rt=0;rt<J;rt++){const ot=f?H(M[rt],Pt[rt],qt):M[rt];v?(A.copy(E.normals[ht]).multiplyScalar(ot.x),w.copy(E.binormals[ht]).multiplyScalar(ot.y),C.copy(x[ht]).add(A).add(w),bt(C.x,C.y,C.z)):bt(ot.x,ot.y,u/h*ht)}for(let ht=p-1;ht>=0;ht--){const rt=ht/p,ot=d*Math.cos(rt*Math.PI/2),tt=g*Math.sin(rt*Math.PI/2)+_;for(let gt=0,ft=k.length;gt<ft;gt++){const xt=H(k[gt],dt[gt],tt);bt(xt.x,xt.y,u+ot)}for(let gt=0,ft=P.length;gt<ft;gt++){const xt=P[gt];st=at[gt];for(let Tt=0,Ht=xt.length;Tt<Ht;Tt++){const R=H(xt[Tt],st[Tt],tt);v?bt(R.x,R.y+x[h-1].y,x[h-1].x+ot):bt(R.x,R.y,u+ot)}}}it(),ct();function it(){const ht=s.length/3;if(f){let rt=0,ot=J*rt;for(let tt=0;tt<Wt;tt++){const gt=Rt[tt];Lt(gt[2]+ot,gt[1]+ot,gt[0]+ot)}rt=h+p*2,ot=J*rt;for(let tt=0;tt<Wt;tt++){const gt=Rt[tt];Lt(gt[0]+ot,gt[1]+ot,gt[2]+ot)}}else{for(let rt=0;rt<Wt;rt++){const ot=Rt[rt];Lt(ot[2],ot[1],ot[0])}for(let rt=0;rt<Wt;rt++){const ot=Rt[rt];Lt(ot[0]+J*h,ot[1]+J*h,ot[2]+J*h)}}n.addGroup(ht,s.length/3-ht,0)}function ct(){const ht=s.length/3;let rt=0;St(k,rt),rt+=k.length;for(let ot=0,tt=P.length;ot<tt;ot++){const gt=P[ot];St(gt,rt),rt+=gt.length}n.addGroup(ht,s.length/3-ht,1)}function St(ht,rt){let ot=ht.length;for(;--ot>=0;){const tt=ot;let gt=ot-1;gt<0&&(gt=ht.length-1);for(let ft=0,xt=h+p*2;ft<xt;ft++){const Tt=J*ft,Ht=J*(ft+1),R=rt+tt+Tt,S=rt+gt+Tt,q=rt+gt+Ht,Q=rt+tt+Ht;Yt(R,S,q,Q)}}}function bt(ht,rt,ot){c.push(ht),c.push(rt),c.push(ot)}function Lt(ht,rt,ot){ne(ht),ne(rt),ne(ot);const tt=s.length/3,gt=y.generateTopUV(n,s,tt-3,tt-2,tt-1);U(gt[0]),U(gt[1]),U(gt[2])}function Yt(ht,rt,ot,tt){ne(ht),ne(rt),ne(tt),ne(rt),ne(ot),ne(tt);const gt=s.length/3,ft=y.generateSideWallUV(n,s,gt-6,gt-3,gt-2,gt-1);U(ft[0]),U(ft[1]),U(ft[3]),U(ft[1]),U(ft[2]),U(ft[3])}function ne(ht){s.push(c[ht*3+0]),s.push(c[ht*3+1]),s.push(c[ht*3+2])}function U(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return i0(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Yo[s.type]().fromJSON(s)),new Dl(n,t.options)}}const n0={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new Mt(r,o),new Mt(a,c),new Mt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Mt(o,1-c),new Mt(l,1-u),new Mt(f,1-g),new Mt(_,1-m)]:[new Mt(a,1-c),new Mt(h,1-u),new Mt(d,1-g),new Mt(p,1-m)]}};function i0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class wi extends Rl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new wi(t.radius,t.detail)}}class Oe extends he{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],_=[],p=[];for(let m=0;m<h;m++){const y=m*f-o;for(let x=0;x<l;x++){const v=x*u-r;g.push(v,-y,0),_.push(0,0,1),p.push(x/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){const x=y+l*m,v=y+l*(m+1),E=y+1+l*(m+1),w=y+1+l*m;d.push(x,v,w),d.push(v,E,w)}this.setIndex(d),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(_,3)),this.setAttribute("uv",new Bt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oe(t.width,t.height,t.widthSegments,t.heightSegments)}}class Il extends he{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,d=new N,g=new Mt;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){const m=r+p/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){const p=_*(n+1);for(let m=0;m<n;m++){const y=m+p,x=y,v=y+n+1,E=y+n+2,w=y+1;a.push(x,v,w),a.push(v,E,w)}}this.setIndex(a),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Il(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ps extends he{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new N,f=new N,d=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){const y=[],x=m/n;let v=0;m===0&&o===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){const w=E/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(w+v,1-x),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const x=h[m][y+1],v=h[m][y],E=h[m+1][y],w=h[m+1][y+1];(m!==0||o>0)&&d.push(x,v,w),(m!==n-1||c<Math.PI)&&d.push(v,E,w)}this.setIndex(d),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(_,3)),this.setAttribute("uv",new Bt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ps(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ul extends he{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new N,u=new N,f=new N;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const _=g/s*r,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(_),u.y=(t+e*Math.cos(p))*Math.sin(_),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const _=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,y=(s+1)*d+g;o.push(_,p,y),o.push(p,m,y)}this.setIndex(o),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ul(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Nl extends he{constructor(t=new Qu(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new N,c=new N,l=new Mt;let h=new N;const u=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(d,2));function _(){for(let x=0;x<e;x++)p(x);p(r===!1?e:0),y(),m()}function p(x){h=t.getPointAt(x/e,h);const v=o.normals[x],E=o.binormals[x];for(let w=0;w<=s;w++){const A=w/s*Math.PI*2,C=Math.sin(A),b=-Math.cos(A);c.x=b*v.x+C*E.x,c.y=b*v.y+C*E.y,c.z=b*v.z+C*E.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=e;x++)for(let v=1;v<=s;v++){const E=(s+1)*(x-1)+(v-1),w=(s+1)*x+(v-1),A=(s+1)*x+v,C=(s+1)*(x-1)+v;g.push(E,w,C),g.push(w,A,C)}}function y(){for(let x=0;x<=e;x++)for(let v=0;v<=s;v++)l.x=x/e,l.y=v/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Nl(new Yo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class s0 extends li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Cr extends li{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ct(16777215),this.specular=new Ct(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ne extends li{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class r0 extends li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class o0 extends li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Fl extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class af extends Fl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ka=new se,kh=new N,Vh=new N;class cf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tl,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;kh.setFromMatrixPosition(t.matrixWorld),e.position.copy(kh),Vh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vh),e.updateMatrixWorld(),Ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ka,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class a0 extends cf{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Fs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class c0 extends Fl{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new a0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class lf extends Wu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class l0 extends cf{constructor(){super(new lf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class No extends Fl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new l0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class h0 extends he{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class u0 extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Hh(i,t,e,n){const s=f0(n);switch(e){case Iu:return i*t;case la:return i*t/s.components*s.byteLength;case vl:return i*t/s.components*s.byteLength;case Nu:return i*t*2/s.components*s.byteLength;case xl:return i*t*2/s.components*s.byteLength;case Uu:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case Ml:return i*t*4/s.components*s.byteLength;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Io:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:case Rc:return Math.max(i,16)*Math.max(t,8)/4;case wc:case Ac:return Math.max(i,8)*Math.max(t,8)/2;case Cc:case Pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case qc:case Yc:case $c:return Math.ceil(i/4)*Math.ceil(t/4)*16;case jc:case Jc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Zc:case Kc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function f0(i){switch(i){case Yn:case Cu:return{byteLength:1,components:1};case Mr:case Pu:case Ur:return{byteLength:2,components:1};case gl:case _l:return{byteLength:2,components:4};case ji:case ml:case kn:return{byteLength:4,components:1};case Lu:case Du:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dl);function hf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function d0(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M0=`#ifdef USE_AOMAP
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
#endif`,y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S0=`#ifdef USE_BATCHING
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
#endif`,b0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A0=`#ifdef USE_IRIDESCENCE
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
#endif`,R0=`#ifdef USE_BUMPMAP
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,O0=`#define PI 3.141592653589793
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
} // validated`,B0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,z0=`vec3 transformedNormal = objectNormal;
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
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W0="gl_FragColor = linearToOutputTexel( gl_FragColor );",X0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,q0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,em=`#ifdef USE_GRADIENTMAP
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
}`,nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rm=`uniform bool receiveShadow;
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
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,um=`PhysicalMaterial material;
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
#endif`,fm=`struct PhysicalMaterial {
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
}`,dm=`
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bm=`#if defined( USE_POINTS_UV )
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
#endif`,Em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Am=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cm=`#ifdef USE_MORPHTARGETS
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
#endif`,Pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fm=`#ifdef USE_NORMALMAP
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
#endif`,Om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Km=`float getShadowMask() {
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
}`,Qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t1=`#ifdef USE_SKINNING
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
#endif`,e1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n1=`#ifdef USE_SKINNING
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
#endif`,i1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a1=`#ifdef USE_TRANSMISSION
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
#endif`,c1=`#ifdef USE_TRANSMISSION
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
#endif`,l1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const d1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p1=`uniform sampler2D t2D;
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
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x1=`#include <common>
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
}`,M1=`#if DEPTH_PACKING == 3200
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
}`,y1=`#define DISTANCE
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
}`,S1=`#define DISTANCE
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
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w1=`uniform float scale;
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
}`,T1=`uniform vec3 diffuse;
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
}`,A1=`#include <common>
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
}`,R1=`uniform vec3 diffuse;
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
}`,C1=`#define LAMBERT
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
}`,P1=`#define LAMBERT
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
}`,L1=`#define MATCAP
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
}`,D1=`#define MATCAP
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
}`,I1=`#define NORMAL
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
}`,U1=`#define NORMAL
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
}`,N1=`#define PHONG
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
}`,F1=`#define PHONG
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
}`,O1=`#define STANDARD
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
}`,B1=`#define STANDARD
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
}`,z1=`#define TOON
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
}`,k1=`#define TOON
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
}`,V1=`uniform float size;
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
}`,H1=`uniform vec3 diffuse;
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
}`,G1=`#include <common>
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
}`,W1=`uniform vec3 color;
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
}`,X1=`uniform float rotation;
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
}`,q1=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:_0,alphatest_fragment:v0,alphatest_pars_fragment:x0,aomap_fragment:M0,aomap_pars_fragment:y0,batching_pars_vertex:S0,batching_vertex:b0,begin_vertex:E0,beginnormal_vertex:w0,bsdfs:T0,iridescence_fragment:A0,bumpmap_pars_fragment:R0,clipping_planes_fragment:C0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:L0,clipping_planes_vertex:D0,color_fragment:I0,color_pars_fragment:U0,color_pars_vertex:N0,color_vertex:F0,common:O0,cube_uv_reflection_fragment:B0,defaultnormal_vertex:z0,displacementmap_pars_vertex:k0,displacementmap_vertex:V0,emissivemap_fragment:H0,emissivemap_pars_fragment:G0,colorspace_fragment:W0,colorspace_pars_fragment:X0,envmap_fragment:q0,envmap_common_pars_fragment:Y0,envmap_pars_fragment:$0,envmap_pars_vertex:j0,envmap_physical_pars_fragment:om,envmap_vertex:J0,fog_vertex:Z0,fog_pars_vertex:K0,fog_fragment:Q0,fog_pars_fragment:tm,gradientmap_pars_fragment:em,lightmap_pars_fragment:nm,lights_lambert_fragment:im,lights_lambert_pars_fragment:sm,lights_pars_begin:rm,lights_toon_fragment:am,lights_toon_pars_fragment:cm,lights_phong_fragment:lm,lights_phong_pars_fragment:hm,lights_physical_fragment:um,lights_physical_pars_fragment:fm,lights_fragment_begin:dm,lights_fragment_maps:pm,lights_fragment_end:mm,logdepthbuf_fragment:gm,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:vm,logdepthbuf_vertex:xm,map_fragment:Mm,map_pars_fragment:ym,map_particle_fragment:Sm,map_particle_pars_fragment:bm,metalnessmap_fragment:Em,metalnessmap_pars_fragment:wm,morphinstance_vertex:Tm,morphcolor_vertex:Am,morphnormal_vertex:Rm,morphtarget_pars_vertex:Cm,morphtarget_vertex:Pm,normal_fragment_begin:Lm,normal_fragment_maps:Dm,normal_pars_fragment:Im,normal_pars_vertex:Um,normal_vertex:Nm,normalmap_pars_fragment:Fm,clearcoat_normal_fragment_begin:Om,clearcoat_normal_fragment_maps:Bm,clearcoat_pars_fragment:zm,iridescence_pars_fragment:km,opaque_fragment:Vm,packing:Hm,premultiplied_alpha_fragment:Gm,project_vertex:Wm,dithering_fragment:Xm,dithering_pars_fragment:qm,roughnessmap_fragment:Ym,roughnessmap_pars_fragment:$m,shadowmap_pars_fragment:jm,shadowmap_pars_vertex:Jm,shadowmap_vertex:Zm,shadowmask_pars_fragment:Km,skinbase_vertex:Qm,skinning_pars_vertex:t1,skinning_vertex:e1,skinnormal_vertex:n1,specularmap_fragment:i1,specularmap_pars_fragment:s1,tonemapping_fragment:r1,tonemapping_pars_fragment:o1,transmission_fragment:a1,transmission_pars_fragment:c1,uv_pars_fragment:l1,uv_pars_vertex:h1,uv_vertex:u1,worldpos_vertex:f1,background_vert:d1,background_frag:p1,backgroundCube_vert:m1,backgroundCube_frag:g1,cube_vert:_1,cube_frag:v1,depth_vert:x1,depth_frag:M1,distanceRGBA_vert:y1,distanceRGBA_frag:S1,equirect_vert:b1,equirect_frag:E1,linedashed_vert:w1,linedashed_frag:T1,meshbasic_vert:A1,meshbasic_frag:R1,meshlambert_vert:C1,meshlambert_frag:P1,meshmatcap_vert:L1,meshmatcap_frag:D1,meshnormal_vert:I1,meshnormal_frag:U1,meshphong_vert:N1,meshphong_frag:F1,meshphysical_vert:O1,meshphysical_frag:B1,meshtoon_vert:z1,meshtoon_frag:k1,points_vert:V1,points_frag:H1,shadow_vert:G1,shadow_frag:W1,sprite_vert:X1,sprite_frag:q1},yt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Bn={basic:{uniforms:Ze([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Ze([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Ze([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Ze([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Ze([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Ze([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Ze([yt.points,yt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Ze([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Ze([yt.common,yt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Ze([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Ze([yt.sprite,yt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Ze([yt.common,yt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Ze([yt.lights,yt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Bn.physical={uniforms:Ze([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const xo={r:0,b:0,g:0},Ui=new bn,Y1=new se;function $1(i,t,e,n,s,r,o){const a=new Ct(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1;const E=g(x);E===null?m(a,c):E&&E.isColor&&(m(E,1),v=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(x,v){const E=g(v);E&&(E.isCubeTexture||E.mapping===ca)?(h===void 0&&(h=new $t(new dn(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Os(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ui.copy(v.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Y1.makeRotationFromEuler(Ui)),h.material.toneMapped=ae.getTransfer(E.colorSpace)!==fe,(u!==E||f!==E.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new $t(new Oe(2,2),new sn({name:"BackgroundMaterial",uniforms:Os(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ae.getTransfer(E.colorSpace)!==fe,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,v){x.getRGB(xo,Gu(i)),n.buffers.color.setClear(xo.r,xo.g,xo.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),c=v,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(a,c)},render:_,addToRenderList:p,dispose:y}}function j1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(M,P,z,O,$){let k=!1;const H=u(O,z,P);r!==H&&(r=H,l(r.object)),k=d(M,O,z,$),k&&g(M,O,z,$),$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,v(M,P,z,O),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,P,z){const O=z.wireframe===!0;let $=n[M.id];$===void 0&&($={},n[M.id]=$);let k=$[P.id];k===void 0&&(k={},$[P.id]=k);let H=k[O];return H===void 0&&(H=f(c()),k[O]=H),H}function f(M){const P=[],z=[],O=[];for(let $=0;$<e;$++)P[$]=0,z[$]=0,O[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:O,object:M,attributes:{},index:null}}function d(M,P,z,O){const $=r.attributes,k=P.attributes;let H=0;const J=z.getAttributes();for(const G in J)if(J[G].location>=0){const at=$[G];let st=k[G];if(st===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(st=M.instanceColor)),at===void 0||at.attribute!==st||st&&at.data!==st.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function g(M,P,z,O){const $={},k=P.attributes;let H=0;const J=z.getAttributes();for(const G in J)if(J[G].location>=0){let at=k[G];at===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(at=M.instanceColor));const st={};st.attribute=at,at&&at.data&&(st.data=at.data),$[G]=st,H++}r.attributes=$,r.attributesNum=H,r.index=O}function _(){const M=r.newAttributes;for(let P=0,z=M.length;P<z;P++)M[P]=0}function p(M){m(M,0)}function m(M,P){const z=r.newAttributes,O=r.enabledAttributes,$=r.attributeDivisors;z[M]=1,O[M]===0&&(i.enableVertexAttribArray(M),O[M]=1),$[M]!==P&&(i.vertexAttribDivisor(M,P),$[M]=P)}function y(){const M=r.newAttributes,P=r.enabledAttributes;for(let z=0,O=P.length;z<O;z++)P[z]!==M[z]&&(i.disableVertexAttribArray(z),P[z]=0)}function x(M,P,z,O,$,k,H){H===!0?i.vertexAttribIPointer(M,P,z,$,k):i.vertexAttribPointer(M,P,z,O,$,k)}function v(M,P,z,O){_();const $=O.attributes,k=z.getAttributes(),H=P.defaultAttributeValues;for(const J in k){const G=k[J];if(G.location>=0){let dt=$[J];if(dt===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor)),dt!==void 0){const at=dt.normalized,st=dt.itemSize,Pt=t.get(dt);if(Pt===void 0)continue;const Rt=Pt.buffer,Wt=Pt.type,qt=Pt.bytesPerElement,it=Wt===i.INT||Wt===i.UNSIGNED_INT||dt.gpuType===ml;if(dt.isInterleavedBufferAttribute){const ct=dt.data,St=ct.stride,bt=dt.offset;if(ct.isInstancedInterleavedBuffer){for(let Lt=0;Lt<G.locationSize;Lt++)m(G.location+Lt,ct.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Lt=0;Lt<G.locationSize;Lt++)p(G.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let Lt=0;Lt<G.locationSize;Lt++)x(G.location+Lt,st/G.locationSize,Wt,at,St*qt,(bt+st/G.locationSize*Lt)*qt,it)}else{if(dt.isInstancedBufferAttribute){for(let ct=0;ct<G.locationSize;ct++)m(G.location+ct,dt.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let ct=0;ct<G.locationSize;ct++)p(G.location+ct);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let ct=0;ct<G.locationSize;ct++)x(G.location+ct,st/G.locationSize,Wt,at,st*qt,st/G.locationSize*ct*qt,it)}}else if(H!==void 0){const at=H[J];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(G.location,at);break;case 3:i.vertexAttrib3fv(G.location,at);break;case 4:i.vertexAttrib4fv(G.location,at);break;default:i.vertexAttrib1fv(G.location,at)}}}}y()}function E(){C();for(const M in n){const P=n[M];for(const z in P){const O=P[z];for(const $ in O)h(O[$].object),delete O[$];delete P[z]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const z in P){const O=P[z];for(const $ in O)h(O[$].object),delete O[$];delete P[z]}delete n[M.id]}function A(M){for(const P in n){const z=n[P];if(z[M.id]===void 0)continue;const O=z[M.id];for(const $ in O)h(O[$].object),delete O[$];delete z[M.id]}}function C(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function J1(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Z1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Un&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const C=A===Ur&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Yn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==kn&&!C)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:E,maxSamples:w}}function K1(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Fi,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{const y=r?0:n,x=y*4;let v=m.clippingState||null;c.value=v,v=h(g,f,x,d);for(let E=0;E!==x;++E)v[E]=e[E];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const _=u!==null?u.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const m=d+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,v=d;x!==_;++x,v+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(p,v),p[v+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function Q1(i){let t=new WeakMap;function e(o,a){return a===Vo?o.mapping=Is:a===bc&&(o.mapping=Us),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Vo||a===bc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new xp(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Es=4,Gh=[.125,.215,.35,.446,.526,.582],zi=20,Qa=new lf,Wh=new Ct;let tc=null,ec=0,nc=0,ic=!1;const Oi=(1+Math.sqrt(5))/2,xs=1/Oi,Xh=[new N(-Oi,xs,0),new N(Oi,xs,0),new N(-xs,0,Oi),new N(xs,0,Oi),new N(0,Oi,-xs),new N(0,Oi,xs),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],tg=new N;class qh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=tg}=r;tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$h(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(tc,ec,nc),this._renderer.xr.enabled=ic,t.scissorTest=!1,Mo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Is||t.mapping===Us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Ur,format:Un,colorSpace:Ns,depthBuffer:!1},s=Yh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eg(r)),this._blurMaterial=ng(r,t,e)}return s}_compileMaterial(t){const e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,Qa)}_sceneToCubeUV(t,e,n,s,r){const c=new nn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Wh),u.toneMapping=bi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new Ce({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),p=new $t(new dn,_);let m=!1;const y=t.background;y?y.isColor&&(_.color.copy(y),t.background=null,m=!0):(_.color.copy(Wh),m=!0);for(let x=0;x<6;x++){const v=x%3;v===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[x],r.y,r.z)):v===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[x]));const E=this._cubeSize;Mo(s,v*E,x>2?E:0,E,E),u.setRenderTarget(s),m&&u.render(p,c),u.render(t,c)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Is||t.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$h());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Mo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Qa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Xh[(s-r-1)%Xh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new $t(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*zi-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):zi;p>zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${zi}`);const m=[];let y=0;for(let A=0;A<zi;++A){const C=A/_,b=Math.exp(-C*C/2);m.push(b),A===0?y+=b:A<p&&(y+=2*b)}for(let A=0;A<m.length;A++)m[A]=m[A]/y;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;const v=this._sizeLods[s],E=3*v*(s>x-Es?s-x+Es:0),w=4*(this._cubeSize-v);Mo(e,E,w,3*v,2*v),c.setRenderTarget(e),c.render(u,Qa)}}function eg(i){const t=[],e=[],n=[];let s=i;const r=i-Es+1+Gh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Es?c=Gh[o-i+Es-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,p=2,m=1,y=new Float32Array(_*g*d),x=new Float32Array(p*g*d),v=new Float32Array(m*g*d);for(let w=0;w<d;w++){const A=w%3*2/3-1,C=w>2?0:-1,b=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];y.set(b,_*g*w),x.set(f,p*g*w);const M=[w,w,w,w,w,w];v.set(M,m*g*w)}const E=new he;E.setAttribute("position",new fn(y,_)),E.setAttribute("uv",new fn(x,p)),E.setAttribute("faceIndex",new fn(v,m)),t.push(E),s>Es&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Yh(i,t,e){const n=new Ji(i,t,e);return n.texture.mapping=ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ng(i,t,e){const n=new Float32Array(zi),s=new N(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function $h(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function jh(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Ol(){return`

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
	`}function ig(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Vo||c===bc,h=c===Is||c===Us;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new qh(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new qh(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function sg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Er("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function rg(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const y=d.array;_=d.version;for(let x=0,v=y.length;x<v;x+=3){const E=y[x+0],w=y[x+1],A=y[x+2];f.push(E,w,w,A,A,E)}}else if(g!==void 0){const y=g.array;_=g.version;for(let x=0,v=y.length/3-1;x<v;x+=3){const E=x+0,w=x+1,A=x+2;f.push(E,w,w,A,A,E)}}else return;const p=new(Ou(f)?Hu:Vu)(f,1);p.version=_;const m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function og(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function u(f,d,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let m=0;for(let y=0;y<g;y++)m+=d[y]*_[y];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ag(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cg(i,t,e){const n=new WeakMap,s=new Re;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let M=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var d=M;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),p===!0&&(v=3);let E=a.attributes.position.count*v,w=1;E>t.maxTextureSize&&(w=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const A=new Float32Array(E*w*4*u),C=new Bu(A,E,w,u);C.type=kn,C.needsUpdate=!0;const b=v*4;for(let P=0;P<u;P++){const z=m[P],O=y[P],$=x[P],k=E*w*4*P;for(let H=0;H<z.count;H++){const J=H*b;g===!0&&(s.fromBufferAttribute(z,H),A[k+J+0]=s.x,A[k+J+1]=s.y,A[k+J+2]=s.z,A[k+J+3]=0),_===!0&&(s.fromBufferAttribute(O,H),A[k+J+4]=s.x,A[k+J+5]=s.y,A[k+J+6]=s.z,A[k+J+7]=0),p===!0&&(s.fromBufferAttribute($,H),A[k+J+8]=s.x,A[k+J+9]=s.y,A[k+J+10]=s.z,A[k+J+11]=$.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new Mt(E,w)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function lg(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const uf=new We,Jh=new $u(1,1),ff=new Bu,df=new ip,pf=new Xu,Zh=[],Kh=[],Qh=new Float32Array(16),tu=new Float32Array(9),eu=new Float32Array(4);function Gs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Zh[s];if(r===void 0&&(r=new Float32Array(s),Zh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fa(i,t){let e=Kh[t];e===void 0&&(e=new Int32Array(t),Kh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function hg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function pg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;eu.set(n),i.uniformMatrix2fv(this.addr,!1,eu),ze(e,n)}}function mg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;tu.set(n),i.uniformMatrix3fv(this.addr,!1,tu),ze(e,n)}}function gg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;Qh.set(n),i.uniformMatrix4fv(this.addr,!1,Qh),ze(e,n)}}function _g(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function Mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function yg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function Eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function wg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Jh.compareFunction=Fu,r=Jh):r=uf,e.setTexture2D(t||r,s)}function Tg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||df,s)}function Ag(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||pf,s)}function Rg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ff,s)}function Cg(i){switch(i){case 5126:return hg;case 35664:return ug;case 35665:return fg;case 35666:return dg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return _g;case 35667:case 35671:return vg;case 35668:case 35672:return xg;case 35669:case 35673:return Mg;case 5125:return yg;case 36294:return Sg;case 36295:return bg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return Rg}}function Pg(i,t){i.uniform1fv(this.addr,t)}function Lg(i,t){const e=Gs(t,this.size,2);i.uniform2fv(this.addr,e)}function Dg(i,t){const e=Gs(t,this.size,3);i.uniform3fv(this.addr,e)}function Ig(i,t){const e=Gs(t,this.size,4);i.uniform4fv(this.addr,e)}function Ug(i,t){const e=Gs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ng(i,t){const e=Gs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Fg(i,t){const e=Gs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Og(i,t){i.uniform1iv(this.addr,t)}function Bg(i,t){i.uniform2iv(this.addr,t)}function zg(i,t){i.uniform3iv(this.addr,t)}function kg(i,t){i.uniform4iv(this.addr,t)}function Vg(i,t){i.uniform1uiv(this.addr,t)}function Hg(i,t){i.uniform2uiv(this.addr,t)}function Gg(i,t){i.uniform3uiv(this.addr,t)}function Wg(i,t){i.uniform4uiv(this.addr,t)}function Xg(i,t,e){const n=this.cache,s=t.length,r=fa(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||uf,r[o])}function qg(i,t,e){const n=this.cache,s=t.length,r=fa(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||df,r[o])}function Yg(i,t,e){const n=this.cache,s=t.length,r=fa(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||pf,r[o])}function $g(i,t,e){const n=this.cache,s=t.length,r=fa(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ff,r[o])}function jg(i){switch(i){case 5126:return Pg;case 35664:return Lg;case 35665:return Dg;case 35666:return Ig;case 35674:return Ug;case 35675:return Ng;case 35676:return Fg;case 5124:case 35670:return Og;case 35667:case 35671:return Bg;case 35668:case 35672:return zg;case 35669:case 35673:return kg;case 5125:return Vg;case 36294:return Hg;case 36295:return Gg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return $g}}class Jg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Cg(e.type)}}class Zg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jg(e.type)}}class Kg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const sc=/(\w+)(\])?(\[|\.)?/g;function nu(i,t){i.seq.push(t),i.map[t.id]=t}function Qg(i,t,e){const n=i.name,s=n.length;for(sc.lastIndex=0;;){const r=sc.exec(n),o=sc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){nu(e,l===void 0?new Jg(a,i,t):new Zg(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Kg(a),nu(e,u)),e=u}}}class Fo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Qg(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function iu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const t_=37297;let e_=0;function n_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const su=new Jt;function i_(i){ae._getMatrix(su,ae.workingColorSpace,i);const t=`mat3( ${su.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Ho:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ru(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+n_(i.getShaderSource(t),a)}else return r}function s_(i,t){const e=i_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function r_(i,t){let e;switch(t){case md:e="Linear";break;case gd:e="Reinhard";break;case _d:e="Cineon";break;case vd:e="ACESFilmic";break;case Md:e="AgX";break;case yd:e="Neutral";break;case xd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const yo=new N;function o_(){ae.getLuminanceCoefficients(yo);const i=yo.x.toFixed(4),t=yo.y.toFixed(4),e=yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function c_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function l_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function or(i){return i!==""}function ou(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function au(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const h_=/^[ \t]*#include +<([\w\d./]+)>/gm;function sl(i){return i.replace(h_,f_)}const u_=new Map;function f_(i,t){let e=Zt[t];if(e===void 0){const n=u_.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return sl(e)}const d_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cu(i){return i.replace(d_,p_)}function p_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function m_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===$f?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ni&&(t="SHADOWMAP_TYPE_VSM"),t}function g_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Is:case Us:t="ENVMAP_TYPE_CUBE";break;case ca:t="ENVMAP_TYPE_CUBE_UV";break}return t}function __(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Us&&(t="ENVMAP_MODE_REFRACTION"),t}function v_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case aa:t="ENVMAP_BLENDING_MULTIPLY";break;case dd:t="ENVMAP_BLENDING_MIX";break;case pd:t="ENVMAP_BLENDING_ADD";break}return t}function x_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function M_(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=m_(e),l=g_(e),h=__(e),u=v_(e),f=x_(e),d=a_(e),g=c_(r),_=s.createProgram();let p,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(or).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(or).join(`
`),m.length>0&&(m+=`
`)):(p=[lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),m=[lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==bi?r_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,s_("linearToOutputTexel",e.outputColorSpace),o_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(or).join(`
`)),o=sl(o),o=ou(o,e),o=au(o,e),a=sl(a),a=ou(a,e),a=au(a,e),o=cu(o),a=cu(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=y+p+o,v=y+m+a,E=iu(s,s.VERTEX_SHADER,x),w=iu(s,s.FRAGMENT_SHADER,v);s.attachShader(_,E),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(P){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(E)||"",$=s.getShaderInfoLog(w)||"",k=z.trim(),H=O.trim(),J=$.trim();let G=!0,dt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,w);else{const at=ru(s,E,"vertex"),st=ru(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+at+`
`+st)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(H===""||J==="")&&(dt=!1);dt&&(P.diagnostics={runnable:G,programLog:k,vertexShader:{log:H,prefix:p},fragmentShader:{log:J,prefix:m}})}s.deleteShader(E),s.deleteShader(w),C=new Fo(s,_),b=l_(s,_)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,t_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=w,this}let y_=0;class S_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new b_(t),e.set(t,n)),n}}class b_{constructor(t){this.id=y_++,this.code=t,this.usedTimes=0}}function E_(i,t,e,n,s,r,o){const a=new zu,c=new S_,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,M,P,z,O){const $=z.fog,k=O.geometry,H=b.isMeshStandardMaterial?z.environment:null,J=(b.isMeshStandardMaterial?e:t).get(b.envMap||H),G=J&&J.mapping===ca?J.image.height:null,dt=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const at=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,st=at!==void 0?at.length:0;let Pt=0;k.morphAttributes.position!==void 0&&(Pt=1),k.morphAttributes.normal!==void 0&&(Pt=2),k.morphAttributes.color!==void 0&&(Pt=3);let Rt,Wt,qt,it;if(dt){const ce=Bn[dt];Rt=ce.vertexShader,Wt=ce.fragmentShader}else Rt=b.vertexShader,Wt=b.fragmentShader,c.update(b),qt=c.getVertexShaderID(b),it=c.getFragmentShaderID(b);const ct=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),bt=O.isInstancedMesh===!0,Lt=O.isBatchedMesh===!0,Yt=!!b.map,ne=!!b.matcap,U=!!J,ht=!!b.aoMap,rt=!!b.lightMap,ot=!!b.bumpMap,tt=!!b.normalMap,gt=!!b.displacementMap,ft=!!b.emissiveMap,xt=!!b.metalnessMap,Tt=!!b.roughnessMap,Ht=b.anisotropy>0,R=b.clearcoat>0,S=b.dispersion>0,q=b.iridescence>0,Q=b.sheen>0,ut=b.transmission>0,et=Ht&&!!b.anisotropyMap,Nt=R&&!!b.clearcoatMap,vt=R&&!!b.clearcoatNormalMap,Ut=R&&!!b.clearcoatRoughnessMap,I=q&&!!b.iridescenceMap,F=q&&!!b.iridescenceThicknessMap,V=Q&&!!b.sheenColorMap,L=Q&&!!b.sheenRoughnessMap,B=!!b.specularMap,W=!!b.specularColorMap,j=!!b.specularIntensityMap,D=ut&&!!b.transmissionMap,nt=ut&&!!b.thicknessMap,mt=!!b.gradientMap,At=!!b.alphaMap,pt=b.alphaTest>0,lt=!!b.alphaHash,Ot=!!b.extensions;let jt=bi;b.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(jt=i.toneMapping);const ge={shaderID:dt,shaderType:b.type,shaderName:b.name,vertexShader:Rt,fragmentShader:Wt,defines:b.defines,customVertexShaderID:qt,customFragmentShaderID:it,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Lt,batchingColor:Lt&&O._colorsTexture!==null,instancing:bt,instancingColor:bt&&O.instanceColor!==null,instancingMorph:bt&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Ns,alphaToCoverage:!!b.alphaToCoverage,map:Yt,matcap:ne,envMap:U,envMapMode:U&&J.mapping,envMapCubeUVHeight:G,aoMap:ht,lightMap:rt,bumpMap:ot,normalMap:tt,displacementMap:f&&gt,emissiveMap:ft,normalMapObjectSpace:tt&&b.normalMapType===wd,normalMapTangentSpace:tt&&b.normalMapType===ha,metalnessMap:xt,roughnessMap:Tt,anisotropy:Ht,anisotropyMap:et,clearcoat:R,clearcoatMap:Nt,clearcoatNormalMap:vt,clearcoatRoughnessMap:Ut,dispersion:S,iridescence:q,iridescenceMap:I,iridescenceThicknessMap:F,sheen:Q,sheenColorMap:V,sheenRoughnessMap:L,specularMap:B,specularColorMap:W,specularIntensityMap:j,transmission:ut,transmissionMap:D,thicknessMap:nt,gradientMap:mt,opaque:b.transparent===!1&&b.blending===Rs&&b.alphaToCoverage===!1,alphaMap:At,alphaTest:pt,alphaHash:lt,combine:b.combine,mapUv:Yt&&_(b.map.channel),aoMapUv:ht&&_(b.aoMap.channel),lightMapUv:rt&&_(b.lightMap.channel),bumpMapUv:ot&&_(b.bumpMap.channel),normalMapUv:tt&&_(b.normalMap.channel),displacementMapUv:gt&&_(b.displacementMap.channel),emissiveMapUv:ft&&_(b.emissiveMap.channel),metalnessMapUv:xt&&_(b.metalnessMap.channel),roughnessMapUv:Tt&&_(b.roughnessMap.channel),anisotropyMapUv:et&&_(b.anisotropyMap.channel),clearcoatMapUv:Nt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:vt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:I&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:F&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:V&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:L&&_(b.sheenRoughnessMap.channel),specularMapUv:B&&_(b.specularMap.channel),specularColorMapUv:W&&_(b.specularColorMap.channel),specularIntensityMapUv:j&&_(b.specularIntensityMap.channel),transmissionMapUv:D&&_(b.transmissionMap.channel),thicknessMapUv:nt&&_(b.thicknessMap.channel),alphaMapUv:At&&_(b.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(tt||Ht),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!k.attributes.uv&&(Yt||At),fog:!!$,useFog:b.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:O.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:Pt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:jt,decodeVideoTexture:Yt&&b.map.isVideoTexture===!0&&ae.getTransfer(b.map.colorSpace)===fe,decodeVideoTextureEmissive:ft&&b.emissiveMap.isVideoTexture===!0&&ae.getTransfer(b.emissiveMap.colorSpace)===fe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ie,flipSided:b.side===Ke,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ot&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&b.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ge.vertexUv1s=l.has(1),ge.vertexUv2s=l.has(2),ge.vertexUv3s=l.has(3),l.clear(),ge}function m(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(y(M,b),x(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const M=g[b.type];let P;if(M){const z=Bn[M];P=El.clone(z.uniforms)}else P=b.uniforms;return P}function E(b,M){let P;for(let z=0,O=h.length;z<O;z++){const $=h[z];if($.cacheKey===M){P=$,++P.usedTimes;break}}return P===void 0&&(P=new M_(i,M,b,r),h.push(P)),P}function w(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function A(b){c.remove(b)}function C(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:E,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:C}}function w_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function T_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function hu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function uu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,_,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=p),t++,m}function a(u,f,d,g,_,p){const m=o(u,f,d,g,_,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(u,f,d,g,_,p){const m=o(u,f,d,g,_,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,f){e.length>1&&e.sort(u||T_),n.length>1&&n.sort(f||hu),s.length>1&&s.sort(f||hu)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function A_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new uu,i.set(n,[o])):s>=r.length?(o=new uu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function R_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Ct};break;case"SpotLight":e={position:new N,direction:new N,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function C_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let P_=0;function L_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function D_(i){const t=new R_,e=C_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const s=new N,r=new se,o=new se;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,_=0,p=0,m=0,y=0,x=0,v=0,E=0,w=0,A=0;l.sort(L_);for(let b=0,M=l.length;b<M;b++){const P=l[b],z=P.color,O=P.intensity,$=P.distance,k=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=z.r*O,u+=z.g*O,f+=z.b*O;else if(P.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(P.sh.coefficients[H],O);A++}else if(P.isDirectionalLight){const H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const J=P.shadow,G=e.get(P);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=P.shadow.matrix,y++}n.directional[d]=H,d++}else if(P.isSpotLight){const H=t.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(z).multiplyScalar(O),H.distance=$,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,n.spot[_]=H;const J=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,J.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[_]=J.matrix,P.castShadow){const G=e.get(P);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=k,v++}_++}else if(P.isRectAreaLight){const H=t.get(P);H.color.copy(z).multiplyScalar(O),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=H,p++}else if(P.isPointLight){const H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){const J=P.shadow,G=e.get(P);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,G.shadowCameraNear=J.camera.near,G.shadowCameraFar=J.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=P.shadow.matrix,x++}n.point[g]=H,g++}else if(P.isHemisphereLight){const H=t.get(P);H.skyColor.copy(P.color).multiplyScalar(O),H.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[m]=H,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==y||C.numPointShadows!==x||C.numSpotShadows!==v||C.numSpotMaps!==E||C.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,C.directionalLength=d,C.pointLength=g,C.spotLength=_,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=y,C.numPointShadows=x,C.numSpotShadows=v,C.numSpotMaps=E,C.numLightProbes=A,n.version=P_++)}function c(l,h){let u=0,f=0,d=0,g=0,_=0;const p=h.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){const x=l[m];if(x.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),u++}else if(x.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),d++}else if(x.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(x.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:n}}function fu(i){const t=new D_(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function I_(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new fu(i),t.set(s,[a])):r>=o.length?(a=new fu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const U_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N_=`uniform sampler2D shadow_pass;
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
}`;function F_(i,t,e){let n=new Tl;const s=new Mt,r=new Mt,o=new Re,a=new r0({depthPacking:Ed}),c=new o0,l={},h=e.maxTextureSize,u={[Ei]:Ke,[Ke]:Ei,[Ie]:Ie},f=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:U_,fragmentShader:N_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new he;g.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new $t(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pl;let m=this.type;this.render=function(w,A,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;const b=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Si),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const O=m!==ni&&this.type===ni,$=m===ni&&this.type!==ni;for(let k=0,H=w.length;k<H;k++){const J=w[k],G=J.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const dt=G.getFrameExtents();if(s.multiply(dt),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/dt.x),s.x=r.x*dt.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/dt.y),s.y=r.y*dt.y,G.mapSize.y=r.y)),G.map===null||O===!0||$===!0){const st=this.type!==ni?{minFilter:un,magFilter:un}:{};G.map!==null&&G.map.dispose(),G.map=new Ji(s.x,s.y,st),G.map.texture.name=J.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const at=G.getViewportCount();for(let st=0;st<at;st++){const Pt=G.getViewport(st);o.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),z.viewport(o),G.updateMatrices(J,st),n=G.getFrustum(),v(A,C,G.camera,J,this.type)}G.isPointLightShadow!==!0&&this.type===ni&&y(G,C),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(b,M,P)};function y(w,A){const C=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ji(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,C,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,C,d,_,null)}function x(w,A,C,b){let M=null;const P=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)M=P;else if(M=C.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const z=M.uuid,O=A.uuid;let $=l[z];$===void 0&&($={},l[z]=$);let k=$[O];k===void 0&&(k=M.clone(),$[O]=k,A.addEventListener("dispose",E)),M=k}if(M.visible=A.visible,M.wireframe=A.wireframe,b===ni?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const z=i.properties.get(M);z.light=C}return M}function v(w,A,C,b,M){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===ni)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const O=t.update(w),$=w.material;if(Array.isArray($)){const k=O.groups;for(let H=0,J=k.length;H<J;H++){const G=k[H],dt=$[G.materialIndex];if(dt&&dt.visible){const at=x(w,dt,b,M);w.onBeforeShadow(i,w,A,C,O,at,G),i.renderBufferDirect(C,null,O,at,w,G),w.onAfterShadow(i,w,A,C,O,at,G)}}}else if($.visible){const k=x(w,$,b,M);w.onBeforeShadow(i,w,A,C,O,k,null),i.renderBufferDirect(C,null,O,k,w,null),w.onAfterShadow(i,w,A,C,O,k,null)}}const z=w.children;for(let O=0,$=z.length;O<$;O++)v(z[O],A,C,b,M)}function E(w){w.target.removeEventListener("dispose",E);for(const C in l){const b=l[C],M=w.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const O_={[gc]:_c,[vc]:yc,[xc]:Sc,[Ds]:Mc,[_c]:gc,[yc]:vc,[Sc]:xc,[Mc]:Ds};function B_(i,t){function e(){let D=!1;const nt=new Re;let mt=null;const At=new Re(0,0,0,0);return{setMask:function(pt){mt!==pt&&!D&&(i.colorMask(pt,pt,pt,pt),mt=pt)},setLocked:function(pt){D=pt},setClear:function(pt,lt,Ot,jt,ge){ge===!0&&(pt*=jt,lt*=jt,Ot*=jt),nt.set(pt,lt,Ot,jt),At.equals(nt)===!1&&(i.clearColor(pt,lt,Ot,jt),At.copy(nt))},reset:function(){D=!1,mt=null,At.set(-1,0,0,0)}}}function n(){let D=!1,nt=!1,mt=null,At=null,pt=null;return{setReversed:function(lt){if(nt!==lt){const Ot=t.get("EXT_clip_control");lt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),nt=lt;const jt=pt;pt=null,this.setClear(jt)}},getReversed:function(){return nt},setTest:function(lt){lt?ct(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(lt){mt!==lt&&!D&&(i.depthMask(lt),mt=lt)},setFunc:function(lt){if(nt&&(lt=O_[lt]),At!==lt){switch(lt){case gc:i.depthFunc(i.NEVER);break;case _c:i.depthFunc(i.ALWAYS);break;case vc:i.depthFunc(i.LESS);break;case Ds:i.depthFunc(i.LEQUAL);break;case xc:i.depthFunc(i.EQUAL);break;case Mc:i.depthFunc(i.GEQUAL);break;case yc:i.depthFunc(i.GREATER);break;case Sc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=lt}},setLocked:function(lt){D=lt},setClear:function(lt){pt!==lt&&(nt&&(lt=1-lt),i.clearDepth(lt),pt=lt)},reset:function(){D=!1,mt=null,At=null,pt=null,nt=!1}}}function s(){let D=!1,nt=null,mt=null,At=null,pt=null,lt=null,Ot=null,jt=null,ge=null;return{setTest:function(ce){D||(ce?ct(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(ce){nt!==ce&&!D&&(i.stencilMask(ce),nt=ce)},setFunc:function(ce,jn,On){(mt!==ce||At!==jn||pt!==On)&&(i.stencilFunc(ce,jn,On),mt=ce,At=jn,pt=On)},setOp:function(ce,jn,On){(lt!==ce||Ot!==jn||jt!==On)&&(i.stencilOp(ce,jn,On),lt=ce,Ot=jn,jt=On)},setLocked:function(ce){D=ce},setClear:function(ce){ge!==ce&&(i.clearStencil(ce),ge=ce)},reset:function(){D=!1,nt=null,mt=null,At=null,pt=null,lt=null,Ot=null,jt=null,ge=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,_=!1,p=null,m=null,y=null,x=null,v=null,E=null,w=null,A=new Ct(0,0,0),C=0,b=!1,M=null,P=null,z=null,O=null,$=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,J=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=J>=1):G.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=J>=2);let dt=null,at={};const st=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),Rt=new Re().fromArray(st),Wt=new Re().fromArray(Pt);function qt(D,nt,mt,At){const pt=new Uint8Array(4),lt=i.createTexture();i.bindTexture(D,lt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<mt;Ot++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(nt+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return lt}const it={};it[i.TEXTURE_2D]=qt(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(i.DEPTH_TEST),o.setFunc(Ds),ot(!1),tt(sh),ct(i.CULL_FACE),ht(Si);function ct(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function St(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function bt(D,nt){return u[D]!==nt?(i.bindFramebuffer(D,nt),u[D]=nt,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=nt),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function Lt(D,nt){let mt=d,At=!1;if(D){mt=f.get(nt),mt===void 0&&(mt=[],f.set(nt,mt));const pt=D.textures;if(mt.length!==pt.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,Ot=pt.length;lt<Ot;lt++)mt[lt]=i.COLOR_ATTACHMENT0+lt;mt.length=pt.length,At=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,At=!0);At&&i.drawBuffers(mt)}function Yt(D){return g!==D?(i.useProgram(D),g=D,!0):!1}const ne={[Bi]:i.FUNC_ADD,[Jf]:i.FUNC_SUBTRACT,[Zf]:i.FUNC_REVERSE_SUBTRACT};ne[Kf]=i.MIN,ne[Qf]=i.MAX;const U={[td]:i.ZERO,[ed]:i.ONE,[nd]:i.SRC_COLOR,[pc]:i.SRC_ALPHA,[cd]:i.SRC_ALPHA_SATURATE,[od]:i.DST_COLOR,[sd]:i.DST_ALPHA,[id]:i.ONE_MINUS_SRC_COLOR,[mc]:i.ONE_MINUS_SRC_ALPHA,[ad]:i.ONE_MINUS_DST_COLOR,[rd]:i.ONE_MINUS_DST_ALPHA,[ld]:i.CONSTANT_COLOR,[hd]:i.ONE_MINUS_CONSTANT_COLOR,[ud]:i.CONSTANT_ALPHA,[fd]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(D,nt,mt,At,pt,lt,Ot,jt,ge,ce){if(D===Si){_===!0&&(St(i.BLEND),_=!1);return}if(_===!1&&(ct(i.BLEND),_=!0),D!==jf){if(D!==p||ce!==b){if((m!==Bi||v!==Bi)&&(i.blendEquation(i.FUNC_ADD),m=Bi,v=Bi),ce)switch(D){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vr:i.blendFunc(i.ONE,i.ONE);break;case rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,x=null,E=null,w=null,A.set(0,0,0),C=0,p=D,b=ce}return}pt=pt||nt,lt=lt||mt,Ot=Ot||At,(nt!==m||pt!==v)&&(i.blendEquationSeparate(ne[nt],ne[pt]),m=nt,v=pt),(mt!==y||At!==x||lt!==E||Ot!==w)&&(i.blendFuncSeparate(U[mt],U[At],U[lt],U[Ot]),y=mt,x=At,E=lt,w=Ot),(jt.equals(A)===!1||ge!==C)&&(i.blendColor(jt.r,jt.g,jt.b,ge),A.copy(jt),C=ge),p=D,b=!1}function rt(D,nt){D.side===Ie?St(i.CULL_FACE):ct(i.CULL_FACE);let mt=D.side===Ke;nt&&(mt=!mt),ot(mt),D.blending===Rs&&D.transparent===!1?ht(Si):ht(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);const At=D.stencilWrite;a.setTest(At),At&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ft(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(D){M!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),M=D)}function tt(D){D!==qf?(ct(i.CULL_FACE),D!==P&&(D===sh?i.cullFace(i.BACK):D===Yf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),P=D}function gt(D){D!==z&&(H&&i.lineWidth(D),z=D)}function ft(D,nt,mt){D?(ct(i.POLYGON_OFFSET_FILL),(O!==nt||$!==mt)&&(i.polygonOffset(nt,mt),O=nt,$=mt)):St(i.POLYGON_OFFSET_FILL)}function xt(D){D?ct(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function Tt(D){D===void 0&&(D=i.TEXTURE0+k-1),dt!==D&&(i.activeTexture(D),dt=D)}function Ht(D,nt,mt){mt===void 0&&(dt===null?mt=i.TEXTURE0+k-1:mt=dt);let At=at[mt];At===void 0&&(At={type:void 0,texture:void 0},at[mt]=At),(At.type!==D||At.texture!==nt)&&(dt!==mt&&(i.activeTexture(mt),dt=mt),i.bindTexture(D,nt||it[D]),At.type=D,At.texture=nt)}function R(){const D=at[dt];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ut(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function et(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function vt(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ut(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function I(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function F(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function V(D){Rt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Rt.copy(D))}function L(D){Wt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Wt.copy(D))}function B(D,nt){let mt=l.get(nt);mt===void 0&&(mt=new WeakMap,l.set(nt,mt));let At=mt.get(D);At===void 0&&(At=i.getUniformBlockIndex(nt,D.name),mt.set(D,At))}function W(D,nt){const At=l.get(nt).get(D);c.get(nt)!==At&&(i.uniformBlockBinding(nt,At,D.__bindingPointIndex),c.set(nt,At))}function j(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},dt=null,at={},u={},f=new WeakMap,d=[],g=null,_=!1,p=null,m=null,y=null,x=null,v=null,E=null,w=null,A=new Ct(0,0,0),C=0,b=!1,M=null,P=null,z=null,O=null,$=null,Rt.set(0,0,i.canvas.width,i.canvas.height),Wt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:St,bindFramebuffer:bt,drawBuffers:Lt,useProgram:Yt,setBlending:ht,setMaterial:rt,setFlipSided:ot,setCullFace:tt,setLineWidth:gt,setPolygonOffset:ft,setScissorTest:xt,activeTexture:Tt,bindTexture:Ht,unbindTexture:R,compressedTexImage2D:S,compressedTexImage3D:q,texImage2D:I,texImage3D:F,updateUBOMapping:B,uniformBlockBinding:W,texStorage2D:vt,texStorage3D:Ut,texSubImage2D:Q,texSubImage3D:ut,compressedTexSubImage2D:et,compressedTexSubImage3D:Nt,scissor:V,viewport:L,reset:j}}function z_(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Mt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return d?new OffscreenCanvas(R,S):Wo("canvas")}function _(R,S,q){let Q=1;const ut=Ht(R);if((ut.width>q||ut.height>q)&&(Q=q/Math.max(ut.width,ut.height)),Q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const et=Math.floor(Q*ut.width),Nt=Math.floor(Q*ut.height);u===void 0&&(u=g(et,Nt));const vt=S?g(et,Nt):u;return vt.width=et,vt.height=Nt,vt.getContext("2d").drawImage(R,0,0,et,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+et+"x"+Nt+")."),vt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),R;return R}function p(R){return R.generateMipmaps}function m(R){i.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(R,S,q,Q,ut=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let et=S;if(S===i.RED&&(q===i.FLOAT&&(et=i.R32F),q===i.HALF_FLOAT&&(et=i.R16F),q===i.UNSIGNED_BYTE&&(et=i.R8)),S===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.R8UI),q===i.UNSIGNED_SHORT&&(et=i.R16UI),q===i.UNSIGNED_INT&&(et=i.R32UI),q===i.BYTE&&(et=i.R8I),q===i.SHORT&&(et=i.R16I),q===i.INT&&(et=i.R32I)),S===i.RG&&(q===i.FLOAT&&(et=i.RG32F),q===i.HALF_FLOAT&&(et=i.RG16F),q===i.UNSIGNED_BYTE&&(et=i.RG8)),S===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RG8UI),q===i.UNSIGNED_SHORT&&(et=i.RG16UI),q===i.UNSIGNED_INT&&(et=i.RG32UI),q===i.BYTE&&(et=i.RG8I),q===i.SHORT&&(et=i.RG16I),q===i.INT&&(et=i.RG32I)),S===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RGB8UI),q===i.UNSIGNED_SHORT&&(et=i.RGB16UI),q===i.UNSIGNED_INT&&(et=i.RGB32UI),q===i.BYTE&&(et=i.RGB8I),q===i.SHORT&&(et=i.RGB16I),q===i.INT&&(et=i.RGB32I)),S===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),q===i.UNSIGNED_INT&&(et=i.RGBA32UI),q===i.BYTE&&(et=i.RGBA8I),q===i.SHORT&&(et=i.RGBA16I),q===i.INT&&(et=i.RGBA32I)),S===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),S===i.RGBA){const Nt=ut?Ho:ae.getTransfer(Q);q===i.FLOAT&&(et=i.RGBA32F),q===i.HALF_FLOAT&&(et=i.RGBA16F),q===i.UNSIGNED_BYTE&&(et=Nt===fe?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(R,S){let q;return R?S===null||S===ji||S===yr?q=i.DEPTH24_STENCIL8:S===kn?q=i.DEPTH32F_STENCIL8:S===Mr&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ji||S===yr?q=i.DEPTH_COMPONENT24:S===kn?q=i.DEPTH_COMPONENT32F:S===Mr&&(q=i.DEPTH_COMPONENT16),q}function E(R,S){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==un&&R.minFilter!==yn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function w(R){const S=R.target;S.removeEventListener("dispose",w),C(S),S.isVideoTexture&&h.delete(S)}function A(R){const S=R.target;S.removeEventListener("dispose",A),M(S)}function C(R){const S=n.get(R);if(S.__webglInit===void 0)return;const q=R.source,Q=f.get(q);if(Q){const ut=Q[S.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&b(R),Object.keys(Q).length===0&&f.delete(q)}n.remove(R)}function b(R){const S=n.get(R);i.deleteTexture(S.__webglTexture);const q=R.source,Q=f.get(q);delete Q[S.__cacheKey],o.memory.textures--}function M(R){const S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let ut=0;ut<S.__webglFramebuffer[Q].length;ut++)i.deleteFramebuffer(S.__webglFramebuffer[Q][ut]);else i.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[Q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const q=R.textures;for(let Q=0,ut=q.length;Q<ut;Q++){const et=n.get(q[Q]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(q[Q])}n.remove(R)}let P=0;function z(){P=0}function O(){const R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function $(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function k(R,S){const q=n.get(R);if(R.isVideoTexture&&xt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){const Q=R.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(q,R,S);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+S)}function H(R,S){const q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){it(q,R,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+S)}function J(R,S){const q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){it(q,R,S);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+S)}function G(R,S){const q=n.get(R);if(R.version>0&&q.__version!==R.version){ct(q,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+S)}const dt={[xr]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[Ec]:i.MIRRORED_REPEAT},at={[un]:i.NEAREST,[Sd]:i.NEAREST_MIPMAP_NEAREST,[Xr]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[wa]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},st={[Td]:i.NEVER,[Dd]:i.ALWAYS,[Ad]:i.LESS,[Fu]:i.LEQUAL,[Rd]:i.EQUAL,[Ld]:i.GEQUAL,[Cd]:i.GREATER,[Pd]:i.NOTEQUAL};function Pt(R,S){if(S.type===kn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===yn||S.magFilter===wa||S.magFilter===Xr||S.magFilter===xi||S.minFilter===yn||S.minFilter===wa||S.minFilter===Xr||S.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,dt[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,dt[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,dt[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,at[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,at[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,st[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===un||S.minFilter!==Xr&&S.minFilter!==xi||S.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Rt(R,S){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",w));const Q=S.source;let ut=f.get(Q);ut===void 0&&(ut={},f.set(Q,ut));const et=$(S);if(et!==R.__cacheKey){ut[et]===void 0&&(ut[et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ut[et].usedTimes++;const Nt=ut[R.__cacheKey];Nt!==void 0&&(ut[R.__cacheKey].usedTimes--,Nt.usedTimes===0&&b(S)),R.__cacheKey=et,R.__webglTexture=ut[et].texture}return q}function Wt(R,S,q){return Math.floor(Math.floor(R/q)/S)}function qt(R,S,q,Q){const et=R.updateRanges;if(et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,q,Q,S.data);else{et.sort((F,V)=>F.start-V.start);let Nt=0;for(let F=1;F<et.length;F++){const V=et[Nt],L=et[F],B=V.start+V.count,W=Wt(L.start,S.width,4),j=Wt(V.start,S.width,4);L.start<=B+1&&W===j&&Wt(L.start+L.count-1,S.width,4)===W?V.count=Math.max(V.count,L.start+L.count-V.start):(++Nt,et[Nt]=L)}et.length=Nt+1;const vt=i.getParameter(i.UNPACK_ROW_LENGTH),Ut=i.getParameter(i.UNPACK_SKIP_PIXELS),I=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let F=0,V=et.length;F<V;F++){const L=et[F],B=Math.floor(L.start/4),W=Math.ceil(L.count/4),j=B%S.width,D=Math.floor(B/S.width),nt=W,mt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,j),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),e.texSubImage2D(i.TEXTURE_2D,0,j,D,nt,mt,q,Q,S.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,vt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),i.pixelStorei(i.UNPACK_SKIP_ROWS,I)}}function it(R,S,q){let Q=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Q=i.TEXTURE_3D);const ut=Rt(R,S),et=S.source;e.bindTexture(Q,R.__webglTexture,i.TEXTURE0+q);const Nt=n.get(et);if(et.version!==Nt.__version||ut===!0){e.activeTexture(i.TEXTURE0+q);const vt=ae.getPrimaries(ae.workingColorSpace),Ut=S.colorSpace===_i?null:ae.getPrimaries(S.colorSpace),I=S.colorSpace===_i||vt===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,I);let F=_(S.image,!1,s.maxTextureSize);F=Tt(S,F);const V=r.convert(S.format,S.colorSpace),L=r.convert(S.type);let B=x(S.internalFormat,V,L,S.colorSpace,S.isVideoTexture);Pt(Q,S);let W;const j=S.mipmaps,D=S.isVideoTexture!==!0,nt=Nt.__version===void 0||ut===!0,mt=et.dataReady,At=E(S,F);if(S.isDepthTexture)B=v(S.format===br,S.type),nt&&(D?e.texStorage2D(i.TEXTURE_2D,1,B,F.width,F.height):e.texImage2D(i.TEXTURE_2D,0,B,F.width,F.height,0,V,L,null));else if(S.isDataTexture)if(j.length>0){D&&nt&&e.texStorage2D(i.TEXTURE_2D,At,B,j[0].width,j[0].height);for(let pt=0,lt=j.length;pt<lt;pt++)W=j[pt],D?mt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,W.width,W.height,V,L,W.data):e.texImage2D(i.TEXTURE_2D,pt,B,W.width,W.height,0,V,L,W.data);S.generateMipmaps=!1}else D?(nt&&e.texStorage2D(i.TEXTURE_2D,At,B,F.width,F.height),mt&&qt(S,F,V,L)):e.texImage2D(i.TEXTURE_2D,0,B,F.width,F.height,0,V,L,F.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){D&&nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,B,j[0].width,j[0].height,F.depth);for(let pt=0,lt=j.length;pt<lt;pt++)if(W=j[pt],S.format!==Un)if(V!==null)if(D){if(mt)if(S.layerUpdates.size>0){const Ot=Hh(W.width,W.height,S.format,S.type);for(const jt of S.layerUpdates){const ge=W.data.subarray(jt*Ot/W.data.BYTES_PER_ELEMENT,(jt+1)*Ot/W.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,jt,W.width,W.height,1,V,ge)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,W.width,W.height,F.depth,V,W.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,B,W.width,W.height,F.depth,0,W.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,W.width,W.height,F.depth,V,L,W.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,B,W.width,W.height,F.depth,0,V,L,W.data)}else{D&&nt&&e.texStorage2D(i.TEXTURE_2D,At,B,j[0].width,j[0].height);for(let pt=0,lt=j.length;pt<lt;pt++)W=j[pt],S.format!==Un?V!==null?D?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,W.width,W.height,V,W.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,B,W.width,W.height,0,W.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?mt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,W.width,W.height,V,L,W.data):e.texImage2D(i.TEXTURE_2D,pt,B,W.width,W.height,0,V,L,W.data)}else if(S.isDataArrayTexture)if(D){if(nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,B,F.width,F.height,F.depth),mt)if(S.layerUpdates.size>0){const pt=Hh(F.width,F.height,S.format,S.type);for(const lt of S.layerUpdates){const Ot=F.data.subarray(lt*pt/F.data.BYTES_PER_ELEMENT,(lt+1)*pt/F.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,F.width,F.height,1,V,L,Ot)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,V,L,F.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,F.width,F.height,F.depth,0,V,L,F.data);else if(S.isData3DTexture)D?(nt&&e.texStorage3D(i.TEXTURE_3D,At,B,F.width,F.height,F.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,V,L,F.data)):e.texImage3D(i.TEXTURE_3D,0,B,F.width,F.height,F.depth,0,V,L,F.data);else if(S.isFramebufferTexture){if(nt)if(D)e.texStorage2D(i.TEXTURE_2D,At,B,F.width,F.height);else{let pt=F.width,lt=F.height;for(let Ot=0;Ot<At;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,B,pt,lt,0,V,L,null),pt>>=1,lt>>=1}}else if(j.length>0){if(D&&nt){const pt=Ht(j[0]);e.texStorage2D(i.TEXTURE_2D,At,B,pt.width,pt.height)}for(let pt=0,lt=j.length;pt<lt;pt++)W=j[pt],D?mt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,V,L,W):e.texImage2D(i.TEXTURE_2D,pt,B,V,L,W);S.generateMipmaps=!1}else if(D){if(nt){const pt=Ht(F);e.texStorage2D(i.TEXTURE_2D,At,B,pt.width,pt.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,V,L,F)}else e.texImage2D(i.TEXTURE_2D,0,B,V,L,F);p(S)&&m(Q),Nt.__version=et.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ct(R,S,q){if(S.image.length!==6)return;const Q=Rt(R,S),ut=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+q);const et=n.get(ut);if(ut.version!==et.__version||Q===!0){e.activeTexture(i.TEXTURE0+q);const Nt=ae.getPrimaries(ae.workingColorSpace),vt=S.colorSpace===_i?null:ae.getPrimaries(S.colorSpace),Ut=S.colorSpace===_i||Nt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);const I=S.isCompressedTexture||S.image[0].isCompressedTexture,F=S.image[0]&&S.image[0].isDataTexture,V=[];for(let lt=0;lt<6;lt++)!I&&!F?V[lt]=_(S.image[lt],!0,s.maxCubemapSize):V[lt]=F?S.image[lt].image:S.image[lt],V[lt]=Tt(S,V[lt]);const L=V[0],B=r.convert(S.format,S.colorSpace),W=r.convert(S.type),j=x(S.internalFormat,B,W,S.colorSpace),D=S.isVideoTexture!==!0,nt=et.__version===void 0||Q===!0,mt=ut.dataReady;let At=E(S,L);Pt(i.TEXTURE_CUBE_MAP,S);let pt;if(I){D&&nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,j,L.width,L.height);for(let lt=0;lt<6;lt++){pt=V[lt].mipmaps;for(let Ot=0;Ot<pt.length;Ot++){const jt=pt[Ot];S.format!==Un?B!==null?D?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot,0,0,jt.width,jt.height,B,jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot,j,jt.width,jt.height,0,jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot,0,0,jt.width,jt.height,B,W,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot,j,jt.width,jt.height,0,B,W,jt.data)}}}else{if(pt=S.mipmaps,D&&nt){pt.length>0&&At++;const lt=Ht(V[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,j,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(F){D?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,V[lt].width,V[lt].height,B,W,V[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,j,V[lt].width,V[lt].height,0,B,W,V[lt].data);for(let Ot=0;Ot<pt.length;Ot++){const ge=pt[Ot].image[lt].image;D?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot+1,0,0,ge.width,ge.height,B,W,ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot+1,j,ge.width,ge.height,0,B,W,ge.data)}}else{D?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,B,W,V[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,j,B,W,V[lt]);for(let Ot=0;Ot<pt.length;Ot++){const jt=pt[Ot];D?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot+1,0,0,B,W,jt.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot+1,j,B,W,jt.image[lt])}}}p(S)&&m(i.TEXTURE_CUBE_MAP),et.__version=ut.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function St(R,S,q,Q,ut,et){const Nt=r.convert(q.format,q.colorSpace),vt=r.convert(q.type),Ut=x(q.internalFormat,Nt,vt,q.colorSpace),I=n.get(S),F=n.get(q);if(F.__renderTarget=S,!I.__hasExternalTextures){const V=Math.max(1,S.width>>et),L=Math.max(1,S.height>>et);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,et,Ut,V,L,S.depth,0,Nt,vt,null):e.texImage2D(ut,et,Ut,V,L,0,Nt,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ft(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,ut,F.__webglTexture,0,gt(S)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,ut,F.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(R,S,q){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){const Q=S.depthTexture,ut=Q&&Q.isDepthTexture?Q.type:null,et=v(S.stencilBuffer,ut),Nt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=gt(S);ft(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,et,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,et,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,et,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,R)}else{const Q=S.textures;for(let ut=0;ut<Q.length;ut++){const et=Q[ut],Nt=r.convert(et.format,et.colorSpace),vt=r.convert(et.type),Ut=x(et.internalFormat,Nt,vt,et.colorSpace),I=gt(S);q&&ft(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,I,Ut,S.width,S.height):ft(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I,Ut,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ut,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(S.depthTexture);Q.__renderTarget=S,(!Q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),k(S.depthTexture,0);const ut=Q.__webglTexture,et=gt(S);if(S.depthTexture.format===Sr)ft(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0);else if(S.depthTexture.format===br)ft(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function Yt(R){const S=n.get(R),q=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const Q=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Q){const ut=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Q.removeEventListener("dispose",ut)};Q.addEventListener("dispose",ut),S.__depthDisposeCallback=ut}S.__boundDepthTexture=Q}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const Q=R.texture.mipmaps;Q&&Q.length>0?Lt(S.__webglFramebuffer[0],R):Lt(S.__webglFramebuffer,R)}else if(q){S.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Q]),S.__webglDepthbuffer[Q]===void 0)S.__webglDepthbuffer[Q]=i.createRenderbuffer(),bt(S.__webglDepthbuffer[Q],R,!1);else{const ut=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=S.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,et)}}else{const Q=R.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),bt(S.__webglDepthbuffer,R,!1);else{const ut=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,et)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(R,S,q){const Q=n.get(R);S!==void 0&&St(Q.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Yt(R)}function U(R){const S=R.texture,q=n.get(R),Q=n.get(S);R.addEventListener("dispose",A);const ut=R.textures,et=R.isWebGLCubeRenderTarget===!0,Nt=ut.length>1;if(Nt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=S.version,o.memory.textures++),et){q.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer[vt]=[];for(let Ut=0;Ut<S.mipmaps.length;Ut++)q.__webglFramebuffer[vt][Ut]=i.createFramebuffer()}else q.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer=[];for(let vt=0;vt<S.mipmaps.length;vt++)q.__webglFramebuffer[vt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let vt=0,Ut=ut.length;vt<Ut;vt++){const I=n.get(ut[vt]);I.__webglTexture===void 0&&(I.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ft(R)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let vt=0;vt<ut.length;vt++){const Ut=ut[vt];q.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[vt]);const I=r.convert(Ut.format,Ut.colorSpace),F=r.convert(Ut.type),V=x(Ut.internalFormat,I,F,Ut.colorSpace,R.isXRRenderTarget===!0),L=gt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,L,V,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,q.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),bt(q.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,S);for(let vt=0;vt<6;vt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ut=0;Ut<S.mipmaps.length;Ut++)St(q.__webglFramebuffer[vt][Ut],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ut);else St(q.__webglFramebuffer[vt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);p(S)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let vt=0,Ut=ut.length;vt<Ut;vt++){const I=ut[vt],F=n.get(I);let V=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(V=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(V,F.__webglTexture),Pt(V,I),St(q.__webglFramebuffer,R,I,i.COLOR_ATTACHMENT0+vt,V,0),p(I)&&m(V)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(vt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,Q.__webglTexture),Pt(vt,S),S.mipmaps&&S.mipmaps.length>0)for(let Ut=0;Ut<S.mipmaps.length;Ut++)St(q.__webglFramebuffer[Ut],R,S,i.COLOR_ATTACHMENT0,vt,Ut);else St(q.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,vt,0);p(S)&&m(vt),e.unbindTexture()}R.depthBuffer&&Yt(R)}function ht(R){const S=R.textures;for(let q=0,Q=S.length;q<Q;q++){const ut=S[q];if(p(ut)){const et=y(R),Nt=n.get(ut).__webglTexture;e.bindTexture(et,Nt),m(et),e.unbindTexture()}}}const rt=[],ot=[];function tt(R){if(R.samples>0){if(ft(R)===!1){const S=R.textures,q=R.width,Q=R.height;let ut=i.COLOR_BUFFER_BIT;const et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(R),vt=S.length>1;if(vt)for(let I=0;I<S.length;I++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);const Ut=R.texture.mipmaps;Ut&&Ut.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let I=0;I<S.length;I++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[I]);const F=n.get(S[I]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,q,Q,0,0,q,Q,ut,i.NEAREST),c===!0&&(rt.length=0,ot.length=0,rt.push(i.COLOR_ATTACHMENT0+I),R.depthBuffer&&R.resolveDepthBuffer===!1&&(rt.push(et),ot.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ot)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let I=0;I<S.length;I++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[I]);const F=n.get(S[I]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.TEXTURE_2D,F,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function gt(R){return Math.min(s.maxSamples,R.samples)}function ft(R){const S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function xt(R){const S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Tt(R,S){const q=R.colorSpace,Q=R.format,ut=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==Ns&&q!==_i&&(ae.getTransfer(q)===fe?(Q!==Un||ut!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),S}function Ht(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=z,this.setTexture2D=k,this.setTexture2DArray=H,this.setTexture3D=J,this.setTextureCube=G,this.rebindTextures=ne,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=ft}function k_(i,t){function e(n,s=_i){let r;const o=ae.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Du)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cu)return i.BYTE;if(n===Pu)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===ml)return i.INT;if(n===ji)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===Ur)return i.HALF_FLOAT;if(n===Iu)return i.ALPHA;if(n===Uu)return i.RGB;if(n===Un)return i.RGBA;if(n===Sr)return i.DEPTH_COMPONENT;if(n===br)return i.DEPTH_STENCIL;if(n===la)return i.RED;if(n===vl)return i.RED_INTEGER;if(n===Nu)return i.RG;if(n===xl)return i.RG_INTEGER;if(n===Ml)return i.RGBA_INTEGER;if(n===Lo||n===Do||n===Io||n===Uo)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wc||n===Tc||n===Ac||n===Rc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cc||n===Pc||n===Lc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cc||n===Pc)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dc||n===Ic||n===Uc||n===Nc||n===Fc||n===Oc||n===Bc||n===zc||n===kc||n===Vc||n===Hc||n===Gc||n===Wc||n===Xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ic)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qc||n===Yc||n===$c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qc)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jc||n===Jc||n===Zc||n===Kc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const V_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H_=`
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

}`;class G_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new ju(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new sn({vertexShader:V_,fragmentShader:H_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new Oe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class W_ extends Hs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",p=new G_,m={},y=e.getContextAttributes();let x=null,v=null;const E=[],w=[],A=new Mt;let C=null;const b=new nn;b.viewport=new Re;const M=new nn;M.viewport=new Re;const P=[b,M],z=new u0;let O=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let ct=E[it];return ct===void 0&&(ct=new qa,E[it]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(it){let ct=E[it];return ct===void 0&&(ct=new qa,E[it]=ct),ct.getGripSpace()},this.getHand=function(it){let ct=E[it];return ct===void 0&&(ct=new qa,E[it]=ct),ct.getHandSpace()};function k(it){const ct=w.indexOf(it.inputSource);if(ct===-1)return;const St=E[ct];St!==void 0&&(St.update(it.inputSource,it.frame,l||o),St.dispatchEvent({type:it.type,data:it.inputSource}))}function H(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",J);for(let it=0;it<E.length;it++){const ct=w[it];ct!==null&&(w[it]=null,E[it].disconnect(ct))}O=null,$=null,p.reset();for(const it in m)delete m[it];t.setRenderTarget(x),d=null,f=null,u=null,s=null,v=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(it){l=it},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",H),s.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,bt=null,Lt=null;y.depth&&(Lt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=y.stencil?br:Sr,bt=y.stencil?yr:ji);const Yt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Ji(f.textureWidth,f.textureHeight,{format:Un,type:Yn,depthTexture:new $u(f.textureWidth,f.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const St={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Ji(d.framebufferWidth,d.framebufferHeight,{format:Un,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(it){for(let ct=0;ct<it.removed.length;ct++){const St=it.removed[ct],bt=w.indexOf(St);bt>=0&&(w[bt]=null,E[bt].disconnect(St))}for(let ct=0;ct<it.added.length;ct++){const St=it.added[ct];let bt=w.indexOf(St);if(bt===-1){for(let Yt=0;Yt<E.length;Yt++)if(Yt>=w.length){w.push(St),bt=Yt;break}else if(w[Yt]===null){w[Yt]=St,bt=Yt;break}if(bt===-1)break}const Lt=E[bt];Lt&&Lt.connect(St)}}const G=new N,dt=new N;function at(it,ct,St){G.setFromMatrixPosition(ct.matrixWorld),dt.setFromMatrixPosition(St.matrixWorld);const bt=G.distanceTo(dt),Lt=ct.projectionMatrix.elements,Yt=St.projectionMatrix.elements,ne=Lt[14]/(Lt[10]-1),U=Lt[14]/(Lt[10]+1),ht=(Lt[9]+1)/Lt[5],rt=(Lt[9]-1)/Lt[5],ot=(Lt[8]-1)/Lt[0],tt=(Yt[8]+1)/Yt[0],gt=ne*ot,ft=ne*tt,xt=bt/(-ot+tt),Tt=xt*-ot;if(ct.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(Tt),it.translateZ(xt),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),Lt[10]===-1)it.projectionMatrix.copy(ct.projectionMatrix),it.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{const Ht=ne+xt,R=U+xt,S=gt-Tt,q=ft+(bt-Tt),Q=ht*U/R*Ht,ut=rt*U/R*Ht;it.projectionMatrix.makePerspective(S,q,Q,ut,Ht,R),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function st(it,ct){ct===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(ct.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let ct=it.near,St=it.far;p.texture!==null&&(p.depthNear>0&&(ct=p.depthNear),p.depthFar>0&&(St=p.depthFar)),z.near=M.near=b.near=ct,z.far=M.far=b.far=St,(O!==z.near||$!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),O=z.near,$=z.far),z.layers.mask=it.layers.mask|6,b.layers.mask=z.layers.mask&3,M.layers.mask=z.layers.mask&5;const bt=it.parent,Lt=z.cameras;st(z,bt);for(let Yt=0;Yt<Lt.length;Yt++)st(Lt[Yt],bt);Lt.length===2?at(z,b,M):z.projectionMatrix.copy(b.projectionMatrix),Pt(it,z,bt)};function Pt(it,ct,St){St===null?it.matrix.copy(ct.matrixWorld):(it.matrix.copy(St.matrixWorld),it.matrix.invert(),it.matrix.multiply(ct.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(ct.projectionMatrix),it.projectionMatrixInverse.copy(ct.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=Fs*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(it){c=it,f!==null&&(f.fixedFoveation=it),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=it)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(z)},this.getCameraTexture=function(it){return m[it]};let Rt=null;function Wt(it,ct){if(h=ct.getViewerPose(l||o),g=ct,h!==null){const St=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let bt=!1;St.length!==z.cameras.length&&(z.cameras.length=0,bt=!0);for(let U=0;U<St.length;U++){const ht=St[U];let rt=null;if(d!==null)rt=d.getViewport(ht);else{const tt=u.getViewSubImage(f,ht);rt=tt.viewport,U===0&&(t.setRenderTargetTextures(v,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(v))}let ot=P[U];ot===void 0&&(ot=new nn,ot.layers.enable(U),ot.viewport=new Re,P[U]=ot),ot.matrix.fromArray(ht.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(ht.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(rt.x,rt.y,rt.width,rt.height),U===0&&(z.matrix.copy(ot.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),bt===!0&&z.cameras.push(ot)}const Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const U=u.getDepthInformation(St[0]);U&&U.isValid&&U.texture&&p.init(U,s.renderState)}if(Lt&&Lt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let U=0;U<St.length;U++){const ht=St[U].camera;if(ht){let rt=m[ht];rt||(rt=new ju,m[ht]=rt);const ot=u.getCameraImage(ht);rt.sourceTexture=ot}}}}for(let St=0;St<E.length;St++){const bt=w[St],Lt=E[St];bt!==null&&Lt!==void 0&&Lt.update(bt,ct,l||o)}Rt&&Rt(it,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),g=null}const qt=new hf;qt.setAnimationLoop(Wt),this.setAnimationLoop=function(it){Rt=it},this.dispose=function(){}}}const Ni=new bn,X_=new se;function q_(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Gu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,x,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,y,x):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ke&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ke&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=t.get(m),x=y.envMap,v=y.envMapRotation;x&&(p.envMap.value=x,Ni.copy(v),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),p.envMapRotation.value.setFromMatrix4(X_.makeRotationFromEuler(Ni)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=x*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ke&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Y_(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){const v=x.program;n.uniformBlockBinding(y,v)}function l(y,x){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",p));const E=x.program;n.updateUBOMapping(y,E);const w=t.render.frame;r[y.id]!==w&&(f(y),r[y.id]=w)}function h(y){const x=u();y.__bindingPointIndex=x;const v=i.createBuffer(),E=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const x=s[y.id],v=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let w=0,A=v.length;w<A;w++){const C=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,M=C.length;b<M;b++){const P=C[b];if(d(P,w,b,E)===!0){const z=P.__offset,O=Array.isArray(P.value)?P.value:[P.value];let $=0;for(let k=0;k<O.length;k++){const H=O[k],J=_(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,z+$,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,$),$+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,x,v,E){const w=y.value,A=x+"_"+v;if(E[A]===void 0)return typeof w=="number"||typeof w=="boolean"?E[A]=w:E[A]=w.clone(),!0;{const C=E[A];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return E[A]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(y){const x=y.uniforms;let v=0;const E=16;for(let A=0,C=x.length;A<C;A++){const b=Array.isArray(x[A])?x[A]:[x[A]];for(let M=0,P=b.length;M<P;M++){const z=b[M],O=Array.isArray(z.value)?z.value:[z.value];for(let $=0,k=O.length;$<k;$++){const H=O[$],J=_(H),G=v%E,dt=G%J.boundary,at=G+dt;v+=dt,at!==0&&E-at<J.storage&&(v+=E-at),z.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=J.storage}}}const w=v%E;return w>0&&(v+=E-w),y.__size=v,y.__cache={},this}function _(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function p(y){const x=y.target;x.removeEventListener("dispose",p);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class mf{constructor(t={}){const{canvas:e=Jd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,m=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let E=!1;this._outputColorSpace=Ae;let w=0,A=0,C=null,b=-1,M=null;const P=new Re,z=new Re;let O=null;const $=new Ct(0);let k=0,H=e.width,J=e.height,G=1,dt=null,at=null;const st=new Re(0,0,H,J),Pt=new Re(0,0,H,J);let Rt=!1;const Wt=new Tl;let qt=!1,it=!1;const ct=new se,St=new N,bt=new Re,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function ne(){return C===null?G:1}let U=n;function ht(T,X){return e.getContext(T,X)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${dl}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",pt,!1),U===null){const X="webgl2";if(U=ht(X,T),U===null)throw ht(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let rt,ot,tt,gt,ft,xt,Tt,Ht,R,S,q,Q,ut,et,Nt,vt,Ut,I,F,V,L,B,W,j;function D(){rt=new sg(U),rt.init(),B=new k_(U,rt),ot=new Z1(U,rt,t,B),tt=new B_(U,rt),ot.reversedDepthBuffer&&f&&tt.buffers.depth.setReversed(!0),gt=new ag(U),ft=new w_,xt=new z_(U,rt,tt,ft,ot,B,gt),Tt=new Q1(v),Ht=new ig(v),R=new d0(U),W=new j1(U,R),S=new rg(U,R,gt,W),q=new lg(U,S,R,gt),F=new cg(U,ot,xt),vt=new K1(ft),Q=new E_(v,Tt,Ht,rt,ot,W,vt),ut=new q_(v,ft),et=new A_,Nt=new I_(rt),I=new $1(v,Tt,Ht,tt,q,d,c),Ut=new F_(v,q,ot),j=new Y_(U,gt,ot,tt),V=new J1(U,rt,gt),L=new og(U,rt,gt),gt.programs=Q.programs,v.capabilities=ot,v.extensions=rt,v.properties=ft,v.renderLists=et,v.shadowMap=Ut,v.state=tt,v.info=gt}D();const nt=new W_(v,U);this.xr=nt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const T=rt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=rt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T!==void 0&&(G=T,this.setSize(H,J,!1))},this.getSize=function(T){return T.set(H,J)},this.setSize=function(T,X,Z=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=T,J=X,e.width=Math.floor(T*G),e.height=Math.floor(X*G),Z===!0&&(e.style.width=T+"px",e.style.height=X+"px"),this.setViewport(0,0,T,X)},this.getDrawingBufferSize=function(T){return T.set(H*G,J*G).floor()},this.setDrawingBufferSize=function(T,X,Z){H=T,J=X,G=Z,e.width=Math.floor(T*Z),e.height=Math.floor(X*Z),this.setViewport(0,0,T,X)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(st)},this.setViewport=function(T,X,Z,K){T.isVector4?st.set(T.x,T.y,T.z,T.w):st.set(T,X,Z,K),tt.viewport(P.copy(st).multiplyScalar(G).round())},this.getScissor=function(T){return T.copy(Pt)},this.setScissor=function(T,X,Z,K){T.isVector4?Pt.set(T.x,T.y,T.z,T.w):Pt.set(T,X,Z,K),tt.scissor(z.copy(Pt).multiplyScalar(G).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(T){tt.setScissorTest(Rt=T)},this.setOpaqueSort=function(T){dt=T},this.setTransparentSort=function(T){at=T},this.getClearColor=function(T){return T.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(T=!0,X=!0,Z=!0){let K=0;if(T){let Y=!1;if(C!==null){const _t=C.texture.format;Y=_t===Ml||_t===xl||_t===vl}if(Y){const _t=C.texture.type,wt=_t===Yn||_t===ji||_t===Mr||_t===yr||_t===gl||_t===_l,Ft=I.getClearColor(),Dt=I.getClearAlpha(),Gt=Ft.r,Xt=Ft.g,kt=Ft.b;wt?(g[0]=Gt,g[1]=Xt,g[2]=kt,g[3]=Dt,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=Gt,_[1]=Xt,_[2]=kt,_[3]=Dt,U.clearBufferiv(U.COLOR,0,_))}else K|=U.COLOR_BUFFER_BIT}X&&(K|=U.DEPTH_BUFFER_BIT),Z&&(K|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),I.dispose(),et.dispose(),Nt.dispose(),ft.dispose(),Tt.dispose(),Ht.dispose(),q.dispose(),W.dispose(),j.dispose(),Q.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",On),nt.removeEventListener("sessionend",Jl),Ri.stop()};function mt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const T=gt.autoReset,X=Ut.enabled,Z=Ut.autoUpdate,K=Ut.needsUpdate,Y=Ut.type;D(),gt.autoReset=T,Ut.enabled=X,Ut.autoUpdate=Z,Ut.needsUpdate=K,Ut.type=Y}function pt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function lt(T){const X=T.target;X.removeEventListener("dispose",lt),Ot(X)}function Ot(T){jt(T),ft.remove(T)}function jt(T){const X=ft.get(T).programs;X!==void 0&&(X.forEach(function(Z){Q.releaseProgram(Z)}),T.isShaderMaterial&&Q.releaseShaderCache(T))}this.renderBufferDirect=function(T,X,Z,K,Y,_t){X===null&&(X=Lt);const wt=Y.isMesh&&Y.matrixWorld.determinant()<0,Ft=Bf(T,X,Z,K,Y);tt.setMaterial(K,wt);let Dt=Z.index,Gt=1;if(K.wireframe===!0){if(Dt=S.getWireframeAttribute(Z),Dt===void 0)return;Gt=2}const Xt=Z.drawRange,kt=Z.attributes.position;let Qt=Xt.start*Gt,ue=(Xt.start+Xt.count)*Gt;_t!==null&&(Qt=Math.max(Qt,_t.start*Gt),ue=Math.min(ue,(_t.start+_t.count)*Gt)),Dt!==null?(Qt=Math.max(Qt,0),ue=Math.min(ue,Dt.count)):kt!=null&&(Qt=Math.max(Qt,0),ue=Math.min(ue,kt.count));const Te=ue-Qt;if(Te<0||Te===1/0)return;W.setup(Y,K,Ft,Z,Dt);let xe,pe=V;if(Dt!==null&&(xe=R.get(Dt),pe=L,pe.setIndex(xe)),Y.isMesh)K.wireframe===!0?(tt.setLineWidth(K.wireframeLinewidth*ne()),pe.setMode(U.LINES)):pe.setMode(U.TRIANGLES);else if(Y.isLine){let Vt=K.linewidth;Vt===void 0&&(Vt=1),tt.setLineWidth(Vt*ne()),Y.isLineSegments?pe.setMode(U.LINES):Y.isLineLoop?pe.setMode(U.LINE_LOOP):pe.setMode(U.LINE_STRIP)}else Y.isPoints?pe.setMode(U.POINTS):Y.isSprite&&pe.setMode(U.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))pe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Vt=Y._multiDrawStarts,Se=Y._multiDrawCounts,oe=Y._multiDrawCount,rn=Dt?R.get(Dt).bytesPerElement:1,ss=ft.get(K).currentProgram.getUniforms();for(let on=0;on<oe;on++)ss.setValue(U,"_gl_DrawID",on),pe.render(Vt[on]/rn,Se[on])}else if(Y.isInstancedMesh)pe.renderInstances(Qt,Te,Y.count);else if(Z.isInstancedBufferGeometry){const Vt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Se=Math.min(Z.instanceCount,Vt);pe.renderInstances(Qt,Te,Se)}else pe.render(Qt,Te)};function ge(T,X,Z){T.transparent===!0&&T.side===Ie&&T.forceSinglePass===!1?(T.side=Ke,T.needsUpdate=!0,Gr(T,X,Z),T.side=Ei,T.needsUpdate=!0,Gr(T,X,Z),T.side=Ie):Gr(T,X,Z)}this.compile=function(T,X,Z=null){Z===null&&(Z=T),m=Nt.get(Z),m.init(X),x.push(m),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),T!==Z&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights();const K=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const _t=Y.material;if(_t)if(Array.isArray(_t))for(let wt=0;wt<_t.length;wt++){const Ft=_t[wt];ge(Ft,Z,Y),K.add(Ft)}else ge(_t,Z,Y),K.add(_t)}),m=x.pop(),K},this.compileAsync=function(T,X,Z=null){const K=this.compile(T,X,Z);return new Promise(Y=>{function _t(){if(K.forEach(function(wt){ft.get(wt).currentProgram.isReady()&&K.delete(wt)}),K.size===0){Y(T);return}setTimeout(_t,10)}rt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let ce=null;function jn(T){ce&&ce(T)}function On(){Ri.stop()}function Jl(){Ri.start()}const Ri=new hf;Ri.setAnimationLoop(jn),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(T){ce=T,nt.setAnimationLoop(T),T===null?Ri.stop():Ri.start()},nt.addEventListener("sessionstart",On),nt.addEventListener("sessionend",Jl),this.render=function(T,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(X),X=nt.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,X,C),m=Nt.get(T,x.length),m.init(X),x.push(m),ct.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Wt.setFromProjectionMatrix(ct,Vn,X.reversedDepth),it=this.localClippingEnabled,qt=vt.init(this.clippingPlanes,it),p=et.get(T,y.length),p.init(),y.push(p),nt.enabled===!0&&nt.isPresenting===!0){const _t=v.xr.getDepthSensingMesh();_t!==null&&Sa(_t,X,-1/0,v.sortObjects)}Sa(T,X,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(dt,at),Yt=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Yt&&I.addToRenderList(p,T),this.info.render.frame++,qt===!0&&vt.beginShadows();const Z=m.state.shadowsArray;Ut.render(Z,T,X),qt===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=p.opaque,Y=p.transmissive;if(m.setupLights(),X.isArrayCamera){const _t=X.cameras;if(Y.length>0)for(let wt=0,Ft=_t.length;wt<Ft;wt++){const Dt=_t[wt];Kl(K,Y,T,Dt)}Yt&&I.render(T);for(let wt=0,Ft=_t.length;wt<Ft;wt++){const Dt=_t[wt];Zl(p,T,Dt,Dt.viewport)}}else Y.length>0&&Kl(K,Y,T,X),Yt&&I.render(T),Zl(p,T,X);C!==null&&A===0&&(xt.updateMultisampleRenderTarget(C),xt.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(v,T,X),W.resetDefaultState(),b=-1,M=null,x.pop(),x.length>0?(m=x[x.length-1],qt===!0&&vt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Sa(T,X,Z,K){if(T.visible===!1)return;if(T.layers.test(X.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(X);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Wt.intersectsSprite(T)){K&&bt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ct);const wt=q.update(T),Ft=T.material;Ft.visible&&p.push(T,wt,Ft,Z,bt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Wt.intersectsObject(T))){const wt=q.update(T),Ft=T.material;if(K&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),bt.copy(T.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),bt.copy(wt.boundingSphere.center)),bt.applyMatrix4(T.matrixWorld).applyMatrix4(ct)),Array.isArray(Ft)){const Dt=wt.groups;for(let Gt=0,Xt=Dt.length;Gt<Xt;Gt++){const kt=Dt[Gt],Qt=Ft[kt.materialIndex];Qt&&Qt.visible&&p.push(T,wt,Qt,Z,bt.z,kt)}}else Ft.visible&&p.push(T,wt,Ft,Z,bt.z,null)}}const _t=T.children;for(let wt=0,Ft=_t.length;wt<Ft;wt++)Sa(_t[wt],X,Z,K)}function Zl(T,X,Z,K){const Y=T.opaque,_t=T.transmissive,wt=T.transparent;m.setupLightsView(Z),qt===!0&&vt.setGlobalState(v.clippingPlanes,Z),K&&tt.viewport(P.copy(K)),Y.length>0&&Hr(Y,X,Z),_t.length>0&&Hr(_t,X,Z),wt.length>0&&Hr(wt,X,Z),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function Kl(T,X,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[K.id]===void 0&&(m.state.transmissionRenderTarget[K.id]=new Ji(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Ur:Yn,minFilter:xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const _t=m.state.transmissionRenderTarget[K.id],wt=K.viewport||P;_t.setSize(wt.z*v.transmissionResolutionScale,wt.w*v.transmissionResolutionScale);const Ft=v.getRenderTarget(),Dt=v.getActiveCubeFace(),Gt=v.getActiveMipmapLevel();v.setRenderTarget(_t),v.getClearColor($),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear(),Yt&&I.render(Z);const Xt=v.toneMapping;v.toneMapping=bi;const kt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),m.setupLightsView(K),qt===!0&&vt.setGlobalState(v.clippingPlanes,K),Hr(T,Z,K),xt.updateMultisampleRenderTarget(_t),xt.updateRenderTargetMipmap(_t),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let ue=0,Te=X.length;ue<Te;ue++){const xe=X[ue],pe=xe.object,Vt=xe.geometry,Se=xe.material,oe=xe.group;if(Se.side===Ie&&pe.layers.test(K.layers)){const rn=Se.side;Se.side=Ke,Se.needsUpdate=!0,Ql(pe,Z,K,Vt,Se,oe),Se.side=rn,Se.needsUpdate=!0,Qt=!0}}Qt===!0&&(xt.updateMultisampleRenderTarget(_t),xt.updateRenderTargetMipmap(_t))}v.setRenderTarget(Ft,Dt,Gt),v.setClearColor($,k),kt!==void 0&&(K.viewport=kt),v.toneMapping=Xt}function Hr(T,X,Z){const K=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,_t=T.length;Y<_t;Y++){const wt=T[Y],Ft=wt.object,Dt=wt.geometry,Gt=wt.group;let Xt=wt.material;Xt.allowOverride===!0&&K!==null&&(Xt=K),Ft.layers.test(Z.layers)&&Ql(Ft,X,Z,Dt,Xt,Gt)}}function Ql(T,X,Z,K,Y,_t){T.onBeforeRender(v,X,Z,K,Y,_t),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(v,X,Z,K,T,_t),Y.transparent===!0&&Y.side===Ie&&Y.forceSinglePass===!1?(Y.side=Ke,Y.needsUpdate=!0,v.renderBufferDirect(Z,X,K,Y,T,_t),Y.side=Ei,Y.needsUpdate=!0,v.renderBufferDirect(Z,X,K,Y,T,_t),Y.side=Ie):v.renderBufferDirect(Z,X,K,Y,T,_t),T.onAfterRender(v,X,Z,K,Y,_t)}function Gr(T,X,Z){X.isScene!==!0&&(X=Lt);const K=ft.get(T),Y=m.state.lights,_t=m.state.shadowsArray,wt=Y.state.version,Ft=Q.getParameters(T,Y.state,_t,X,Z),Dt=Q.getProgramCacheKey(Ft);let Gt=K.programs;K.environment=T.isMeshStandardMaterial?X.environment:null,K.fog=X.fog,K.envMap=(T.isMeshStandardMaterial?Ht:Tt).get(T.envMap||K.environment),K.envMapRotation=K.environment!==null&&T.envMap===null?X.environmentRotation:T.envMapRotation,Gt===void 0&&(T.addEventListener("dispose",lt),Gt=new Map,K.programs=Gt);let Xt=Gt.get(Dt);if(Xt!==void 0){if(K.currentProgram===Xt&&K.lightsStateVersion===wt)return eh(T,Ft),Xt}else Ft.uniforms=Q.getUniforms(T),T.onBeforeCompile(Ft,v),Xt=Q.acquireProgram(Ft,Dt),Gt.set(Dt,Xt),K.uniforms=Ft.uniforms;const kt=K.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(kt.clippingPlanes=vt.uniform),eh(T,Ft),K.needsLights=kf(T),K.lightsStateVersion=wt,K.needsLights&&(kt.ambientLightColor.value=Y.state.ambient,kt.lightProbe.value=Y.state.probe,kt.directionalLights.value=Y.state.directional,kt.directionalLightShadows.value=Y.state.directionalShadow,kt.spotLights.value=Y.state.spot,kt.spotLightShadows.value=Y.state.spotShadow,kt.rectAreaLights.value=Y.state.rectArea,kt.ltc_1.value=Y.state.rectAreaLTC1,kt.ltc_2.value=Y.state.rectAreaLTC2,kt.pointLights.value=Y.state.point,kt.pointLightShadows.value=Y.state.pointShadow,kt.hemisphereLights.value=Y.state.hemi,kt.directionalShadowMap.value=Y.state.directionalShadowMap,kt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,kt.spotShadowMap.value=Y.state.spotShadowMap,kt.spotLightMatrix.value=Y.state.spotLightMatrix,kt.spotLightMap.value=Y.state.spotLightMap,kt.pointShadowMap.value=Y.state.pointShadowMap,kt.pointShadowMatrix.value=Y.state.pointShadowMatrix),K.currentProgram=Xt,K.uniformsList=null,Xt}function th(T){if(T.uniformsList===null){const X=T.currentProgram.getUniforms();T.uniformsList=Fo.seqWithValue(X.seq,T.uniforms)}return T.uniformsList}function eh(T,X){const Z=ft.get(T);Z.outputColorSpace=X.outputColorSpace,Z.batching=X.batching,Z.batchingColor=X.batchingColor,Z.instancing=X.instancing,Z.instancingColor=X.instancingColor,Z.instancingMorph=X.instancingMorph,Z.skinning=X.skinning,Z.morphTargets=X.morphTargets,Z.morphNormals=X.morphNormals,Z.morphColors=X.morphColors,Z.morphTargetsCount=X.morphTargetsCount,Z.numClippingPlanes=X.numClippingPlanes,Z.numIntersection=X.numClipIntersection,Z.vertexAlphas=X.vertexAlphas,Z.vertexTangents=X.vertexTangents,Z.toneMapping=X.toneMapping}function Bf(T,X,Z,K,Y){X.isScene!==!0&&(X=Lt),xt.resetTextureUnits();const _t=X.fog,wt=K.isMeshStandardMaterial?X.environment:null,Ft=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ns,Dt=(K.isMeshStandardMaterial?Ht:Tt).get(K.envMap||wt),Gt=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Xt=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),kt=!!Z.morphAttributes.position,Qt=!!Z.morphAttributes.normal,ue=!!Z.morphAttributes.color;let Te=bi;K.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Te=v.toneMapping);const xe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,pe=xe!==void 0?xe.length:0,Vt=ft.get(K),Se=m.state.lights;if(qt===!0&&(it===!0||T!==M)){const je=T===M&&K.id===b;vt.setState(K,T,je)}let oe=!1;K.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Se.state.version||Vt.outputColorSpace!==Ft||Y.isBatchedMesh&&Vt.batching===!1||!Y.isBatchedMesh&&Vt.batching===!0||Y.isBatchedMesh&&Vt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Vt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Vt.instancing===!1||!Y.isInstancedMesh&&Vt.instancing===!0||Y.isSkinnedMesh&&Vt.skinning===!1||!Y.isSkinnedMesh&&Vt.skinning===!0||Y.isInstancedMesh&&Vt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Vt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Vt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Vt.instancingMorph===!1&&Y.morphTexture!==null||Vt.envMap!==Dt||K.fog===!0&&Vt.fog!==_t||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==vt.numPlanes||Vt.numIntersection!==vt.numIntersection)||Vt.vertexAlphas!==Gt||Vt.vertexTangents!==Xt||Vt.morphTargets!==kt||Vt.morphNormals!==Qt||Vt.morphColors!==ue||Vt.toneMapping!==Te||Vt.morphTargetsCount!==pe)&&(oe=!0):(oe=!0,Vt.__version=K.version);let rn=Vt.currentProgram;oe===!0&&(rn=Gr(K,X,Y));let ss=!1,on=!1,qs=!1;const be=rn.getUniforms(),mn=Vt.uniforms;if(tt.useProgram(rn.program)&&(ss=!0,on=!0,qs=!0),K.id!==b&&(b=K.id,on=!0),ss||M!==T){tt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),be.setValue(U,"projectionMatrix",T.projectionMatrix),be.setValue(U,"viewMatrix",T.matrixWorldInverse);const tn=be.map.cameraPosition;tn!==void 0&&tn.setValue(U,St.setFromMatrixPosition(T.matrixWorld)),ot.logarithmicDepthBuffer&&be.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&be.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,on=!0,qs=!0)}if(Y.isSkinnedMesh){be.setOptional(U,Y,"bindMatrix"),be.setOptional(U,Y,"bindMatrixInverse");const je=Y.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),be.setValue(U,"boneTexture",je.boneTexture,xt))}Y.isBatchedMesh&&(be.setOptional(U,Y,"batchingTexture"),be.setValue(U,"batchingTexture",Y._matricesTexture,xt),be.setOptional(U,Y,"batchingIdTexture"),be.setValue(U,"batchingIdTexture",Y._indirectTexture,xt),be.setOptional(U,Y,"batchingColorTexture"),Y._colorsTexture!==null&&be.setValue(U,"batchingColorTexture",Y._colorsTexture,xt));const gn=Z.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&F.update(Y,Z,rn),(on||Vt.receiveShadow!==Y.receiveShadow)&&(Vt.receiveShadow=Y.receiveShadow,be.setValue(U,"receiveShadow",Y.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(mn.envMap.value=Dt,mn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&X.environment!==null&&(mn.envMapIntensity.value=X.environmentIntensity),on&&(be.setValue(U,"toneMappingExposure",v.toneMappingExposure),Vt.needsLights&&zf(mn,qs),_t&&K.fog===!0&&ut.refreshFogUniforms(mn,_t),ut.refreshMaterialUniforms(mn,K,G,J,m.state.transmissionRenderTarget[T.id]),Fo.upload(U,th(Vt),mn,xt)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Fo.upload(U,th(Vt),mn,xt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&be.setValue(U,"center",Y.center),be.setValue(U,"modelViewMatrix",Y.modelViewMatrix),be.setValue(U,"normalMatrix",Y.normalMatrix),be.setValue(U,"modelMatrix",Y.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const je=K.uniformsGroups;for(let tn=0,ba=je.length;tn<ba;tn++){const Ci=je[tn];j.update(Ci,rn),j.bind(Ci,rn)}}return rn}function zf(T,X){T.ambientLightColor.needsUpdate=X,T.lightProbe.needsUpdate=X,T.directionalLights.needsUpdate=X,T.directionalLightShadows.needsUpdate=X,T.pointLights.needsUpdate=X,T.pointLightShadows.needsUpdate=X,T.spotLights.needsUpdate=X,T.spotLightShadows.needsUpdate=X,T.rectAreaLights.needsUpdate=X,T.hemisphereLights.needsUpdate=X}function kf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,X,Z){const K=ft.get(T);K.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ft.get(T.texture).__webglTexture=X,ft.get(T.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Z,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,X){const Z=ft.get(T);Z.__webglFramebuffer=X,Z.__useDefaultFramebuffer=X===void 0};const Vf=U.createFramebuffer();this.setRenderTarget=function(T,X=0,Z=0){C=T,w=X,A=Z;let K=!0,Y=null,_t=!1,wt=!1;if(T){const Dt=ft.get(T);if(Dt.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(U.FRAMEBUFFER,null),K=!1;else if(Dt.__webglFramebuffer===void 0)xt.setupRenderTarget(T);else if(Dt.__hasExternalTextures)xt.rebindTextures(T,ft.get(T.texture).__webglTexture,ft.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const kt=T.depthTexture;if(Dt.__boundDepthTexture!==kt){if(kt!==null&&ft.has(kt)&&(T.width!==kt.image.width||T.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xt.setupDepthRenderbuffer(T)}}const Gt=T.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(wt=!0);const Xt=ft.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xt[X])?Y=Xt[X][Z]:Y=Xt[X],_t=!0):T.samples>0&&xt.useMultisampledRTT(T)===!1?Y=ft.get(T).__webglMultisampledFramebuffer:Array.isArray(Xt)?Y=Xt[Z]:Y=Xt,P.copy(T.viewport),z.copy(T.scissor),O=T.scissorTest}else P.copy(st).multiplyScalar(G).floor(),z.copy(Pt).multiplyScalar(G).floor(),O=Rt;if(Z!==0&&(Y=Vf),tt.bindFramebuffer(U.FRAMEBUFFER,Y)&&K&&tt.drawBuffers(T,Y),tt.viewport(P),tt.scissor(z),tt.setScissorTest(O),_t){const Dt=ft.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+X,Dt.__webglTexture,Z)}else if(wt){const Dt=X;for(let Gt=0;Gt<T.textures.length;Gt++){const Xt=ft.get(T.textures[Gt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Gt,Xt.__webglTexture,Z,Dt)}}else if(T!==null&&Z!==0){const Dt=ft.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Dt.__webglTexture,Z)}b=-1},this.readRenderTargetPixels=function(T,X,Z,K,Y,_t,wt,Ft=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){tt.bindFramebuffer(U.FRAMEBUFFER,Dt);try{const Gt=T.textures[Ft],Xt=Gt.format,kt=Gt.type;if(!ot.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=T.width-K&&Z>=0&&Z<=T.height-Y&&(T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ft),U.readPixels(X,Z,K,Y,B.convert(Xt),B.convert(kt),_t))}finally{const Gt=C!==null?ft.get(C).__webglFramebuffer:null;tt.bindFramebuffer(U.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(T,X,Z,K,Y,_t,wt,Ft=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt)if(X>=0&&X<=T.width-K&&Z>=0&&Z<=T.height-Y){tt.bindFramebuffer(U.FRAMEBUFFER,Dt);const Gt=T.textures[Ft],Xt=Gt.format,kt=Gt.type;if(!ot.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Qt),U.bufferData(U.PIXEL_PACK_BUFFER,_t.byteLength,U.STREAM_READ),T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ft),U.readPixels(X,Z,K,Y,B.convert(Xt),B.convert(kt),0);const ue=C!==null?ft.get(C).__webglFramebuffer:null;tt.bindFramebuffer(U.FRAMEBUFFER,ue);const Te=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Zd(U,Te,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Qt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,_t),U.deleteBuffer(Qt),U.deleteSync(Te),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,X=null,Z=0){const K=Math.pow(2,-Z),Y=Math.floor(T.image.width*K),_t=Math.floor(T.image.height*K),wt=X!==null?X.x:0,Ft=X!==null?X.y:0;xt.setTexture2D(T,0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,wt,Ft,Y,_t),tt.unbindTexture()};const Hf=U.createFramebuffer(),Gf=U.createFramebuffer();this.copyTextureToTexture=function(T,X,Z=null,K=null,Y=0,_t=null){_t===null&&(Y!==0?(Er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=Y,Y=0):_t=0);let wt,Ft,Dt,Gt,Xt,kt,Qt,ue,Te;const xe=T.isCompressedTexture?T.mipmaps[_t]:T.image;if(Z!==null)wt=Z.max.x-Z.min.x,Ft=Z.max.y-Z.min.y,Dt=Z.isBox3?Z.max.z-Z.min.z:1,Gt=Z.min.x,Xt=Z.min.y,kt=Z.isBox3?Z.min.z:0;else{const gn=Math.pow(2,-Y);wt=Math.floor(xe.width*gn),Ft=Math.floor(xe.height*gn),T.isDataArrayTexture?Dt=xe.depth:T.isData3DTexture?Dt=Math.floor(xe.depth*gn):Dt=1,Gt=0,Xt=0,kt=0}K!==null?(Qt=K.x,ue=K.y,Te=K.z):(Qt=0,ue=0,Te=0);const pe=B.convert(X.format),Vt=B.convert(X.type);let Se;X.isData3DTexture?(xt.setTexture3D(X,0),Se=U.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(xt.setTexture2DArray(X,0),Se=U.TEXTURE_2D_ARRAY):(xt.setTexture2D(X,0),Se=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,X.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,X.unpackAlignment);const oe=U.getParameter(U.UNPACK_ROW_LENGTH),rn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ss=U.getParameter(U.UNPACK_SKIP_PIXELS),on=U.getParameter(U.UNPACK_SKIP_ROWS),qs=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,xe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Gt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Xt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,kt);const be=T.isDataArrayTexture||T.isData3DTexture,mn=X.isDataArrayTexture||X.isData3DTexture;if(T.isDepthTexture){const gn=ft.get(T),je=ft.get(X),tn=ft.get(gn.__renderTarget),ba=ft.get(je.__renderTarget);tt.bindFramebuffer(U.READ_FRAMEBUFFER,tn.__webglFramebuffer),tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,ba.__webglFramebuffer);for(let Ci=0;Ci<Dt;Ci++)be&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ft.get(T).__webglTexture,Y,kt+Ci),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ft.get(X).__webglTexture,_t,Te+Ci)),U.blitFramebuffer(Gt,Xt,wt,Ft,Qt,ue,wt,Ft,U.DEPTH_BUFFER_BIT,U.NEAREST);tt.bindFramebuffer(U.READ_FRAMEBUFFER,null),tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||ft.has(T)){const gn=ft.get(T),je=ft.get(X);tt.bindFramebuffer(U.READ_FRAMEBUFFER,Hf),tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Gf);for(let tn=0;tn<Dt;tn++)be?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gn.__webglTexture,Y,kt+tn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gn.__webglTexture,Y),mn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,je.__webglTexture,_t,Te+tn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,je.__webglTexture,_t),Y!==0?U.blitFramebuffer(Gt,Xt,wt,Ft,Qt,ue,wt,Ft,U.COLOR_BUFFER_BIT,U.NEAREST):mn?U.copyTexSubImage3D(Se,_t,Qt,ue,Te+tn,Gt,Xt,wt,Ft):U.copyTexSubImage2D(Se,_t,Qt,ue,Gt,Xt,wt,Ft);tt.bindFramebuffer(U.READ_FRAMEBUFFER,null),tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else mn?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Se,_t,Qt,ue,Te,wt,Ft,Dt,pe,Vt,xe.data):X.isCompressedArrayTexture?U.compressedTexSubImage3D(Se,_t,Qt,ue,Te,wt,Ft,Dt,pe,xe.data):U.texSubImage3D(Se,_t,Qt,ue,Te,wt,Ft,Dt,pe,Vt,xe):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,_t,Qt,ue,wt,Ft,pe,Vt,xe.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,_t,Qt,ue,xe.width,xe.height,pe,xe.data):U.texSubImage2D(U.TEXTURE_2D,_t,Qt,ue,wt,Ft,pe,Vt,xe);U.pixelStorei(U.UNPACK_ROW_LENGTH,oe),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,rn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ss),U.pixelStorei(U.UNPACK_SKIP_ROWS,on),U.pixelStorei(U.UNPACK_SKIP_IMAGES,qs),_t===0&&X.generateMipmaps&&U.generateMipmap(Se),tt.unbindTexture()},this.initRenderTarget=function(T){ft.get(T).__webglFramebuffer===void 0&&xt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?xt.setTextureCube(T,0):T.isData3DTexture?xt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?xt.setTexture2DArray(T,0):xt.setTexture2D(T,0),tt.unbindTexture()},this.resetState=function(){w=0,A=0,C=null,tt.reset(),W.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}function $_(i){const e=new Float32Array(18800);let n=1028;for(let c=0;c<e.length;c++)n=1664525*n+1013904223>>>0,e[c]=n/4294967296;const s=new h0;s.setAttribute("position",new Bt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]),s.setAttribute("seed",new tl(e,4)),s.instanceCount=4700;const r={seconds:{value:0},snow:{value:!1},alpha:{value:0}},o=new sn({transparent:!0,depthWrite:!1,uniforms:r,vertexShader:`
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
    `}),a=new $t(s,o);return a.frustumCulled=!1,a.renderOrder=20,a.visible=!1,i.add(a),(c,l,h,u)=>{const f=l==="snow";a.visible=h<1&&(f||l==="rain"),a.visible&&(r.seconds.value=c,r.snow.value=f,r.alpha.value=(f?.93:.57)*(1-h)*(u?.75:1))}}const $o=new N(-.49,.173,-1).normalize(),da={morning:{direction:new N(-.32,.126,-1).normalize(),sun:16768939,strength:2.35,sky:16774117,ground:11259111,ambient:1.66,env:1,fog:10402249,density:.0022,layers:[3691894,6585757,9412273,14330530],glow:16759956,haze:16764605},day:{direction:new N(-.54,.38,-1).normalize(),sun:16775922,strength:2.6,sky:14939647,ground:13226971,ambient:1.72,env:1.05,fog:9943764,density:.00105,layers:[3101282,4484743,6723758,9418954],glow:9751789,haze:11853549},sunset:{direction:$o,sun:16764040,strength:2.5,sky:16772590,ground:13218507,ambient:1.5,env:1,fog:8480377,density:.00128,layers:[3553616,6312555,9660024,12550012],glow:16684638,haze:14787474},night:{direction:new N(-.38,.226,-1).normalize(),sun:8891903,strength:.68,sky:10667775,ground:6911893,ambient:.63,env:.22,fog:1781838,density:.00178,layers:[1054764,1516866,1913172,3097707],glow:4482963,haze:3491175}},Pr={clear:{direct:1,sky:1,env:1,density:0,haze:0,tint:new Ct(16777215)},fog:{direct:.43,sky:1,env:.83,density:.009,haze:.86,tint:new Ct(14148074)},rain:{direct:.26,sky:.81,env:.76,density:.0043,haze:.78,tint:new Ct(8623530)},snow:{direct:.48,sky:1.12,env:.9,density:.0062,haze:.81,tint:new Ct(14280179)}};function Bl(i,t,e){const n=Pr[e];return i.setHex(da[t].fog).lerp(n.tint,n.haze*(t==="night"?.036:.7))}function gf(i,t,e,n,s,r,o){const a=da[n],c=Pr[s];t.position.copy(t.target.position).addScaledVector(a.direction,72),t.position.y+=11,t.color.setHex(a.sun),t.intensity=a.strength*c.direct*(1-r),e.color.setHex(a.sky),e.groundColor.setHex(a.ground),e.intensity=ie.lerp(a.ambient*c.sky,1.24+.25*o,r),i.environmentIntensity=ie.lerp(a.env*c.env,.35+.15*o,r),i.fog instanceof wr||(i.fog=new wr(a.fog,a.density)),Bl(i.fog.color,n,s),i.fog.density=ie.lerp(c.density||a.density,a.density,r)}function j_(i){const t=Uint8Array.from({length:65536},()=>i()*255),e=new wl(t,256,256,la);return e.magFilter=e.minFilter=yn,e.wrapS=e.wrapT=xr,e.needsUpdate=!0,e}const du=`
  varying vec3 vWorld;
  void main() {
    vWorld = (modelMatrix * vec4(position, 1.)).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.);
  }
`,J_=`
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
`,Z_=`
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
`;function K_(i,t){const n=[1500,2060,2750,3440],s=new Ce({vertexColors:!0,side:Ie,fog:!1}),r=n.map((o,a)=>{const c=[],l=[],h=[],u=new Float32Array(1024);for(let g=128;g>=1;g/=2){const _=Array.from({length:1024/g},()=>(t()-.5)*Math.pow(g*2,.78));for(let p=0;p<1024;p++){const m=Math.floor(p/g);u[p]+=ie.lerp(_[m],_[(m+1)%_.length],p%g/g)}}for(let g=0;g<=1024;g++){const _=g*2*Math.PI/1024,p=Math.cos(_),m=Math.sin(_),y=Math.pow(Math.max(0,p*$o.x+m*$o.z),4),x=Math.max(45,128+u[g%1024]*1.6)*(1+a*.9)*(1-.52*y);if(l.push(y),c.push(p*o,-15,m*o,p*o,x,m*o),g<1024){const v=2*g;h.push(v,v+1,v+2,v+2,v+1,v+3)}}const f=new he;f.setAttribute("position",new Bt(c,3));const d=new Bt(new Float32Array(1025*6),3);return f.setAttribute("color",d),f.setIndex(h),i.add(new $t(f,s)),{sunFacing:l,colors:d}});return(o,a)=>{const c=da[o],l=new Ct(c.glow),h=new Ct(c.haze),u=Bl(new Ct,o,a),f=new Ct;r.forEach(({colors:d,sunFacing:g},_)=>{for(let p=0;p<=1024;p++){const m=g[p]*(.13+_*.16),y=Pr[a].haze*(.8+.115*_);f.setHex(c.layers[_]).lerp(l,m).lerp(u,y),d.setXYZ(p*2+1,f.r,f.g,f.b),f.lerp(h,.29*(1-y)),d.setXYZ(p*2,f.r,f.g,f.b)}d.needsUpdate=!0})}}function Q_(i){const t=document.createElement("canvas").getContext("2d");t.canvas.width=1024,t.canvas.height=512;const e=t.createLinearGradient(0,0,0,512);for(const[s,r]of[[0,"#5266a7"],[.3,"#c7ccee"],[.415,"#ffae85"],[.468,"#fff7cb"],[.47,"#66485b"],[.5,"#171927"],[.56,"#73616b"],[1,"#131422"]])e.addColorStop(s,r);t.fillStyle=e,t.fillRect(0,0,1024,512);for(let s=0;s<1024;s++)t.fillStyle="#242337",t.fillRect(s,251,1,-18-13*Math.sin(s*.029)-i()*7);t.fillStyle="#fff0cd",t.fillRect(0,257,1024,4),t.fillStyle="#28303b",t.fillRect(0,263,1024,12);const n=new pn(t.canvas);return n.mapping=Vo,n.colorSpace=Ae,n}function tv(i){let t=!0,e,n;return i.addEventListener("childadded",()=>{t=!0}),(s,r)=>{if(!t&&e===s&&n===r)return;const o=new Ct(s==="night"?7375049:s==="morning"?16774377:16777215);r==="rain"&&o.multiplyScalar(.78),r==="snow"&&o.multiplyScalar(1.45),i.traverse(a=>{a instanceof ai&&a.geometry instanceof Oe&&a.material instanceof Ce&&a.material.alphaTest>0&&a.material.color.copy(o)}),t=!1,e=s,n=r}}function _f(i,t){const e={sun:{value:$o},grain:{value:j_(t)},time:{value:0},phase:{value:0},veil:{value:0},density:{value:0},mist:{value:new Ct}},n=new $t(new Ps(5e3,48,24),new sn({uniforms:e,vertexShader:du,fragmentShader:J_,side:Ke,depthWrite:!1}));n.frustumCulled=!1,n.renderOrder=10;const s=new $t(new Oe(7200,7200),new sn({uniforms:e,vertexShader:du,fragmentShader:Z_}));s.rotation.x=-Math.PI/2,s.renderOrder=9,i.add(n,s);const r=K_(i,t);i.environment=Q_(t);const o=$_(i),a=tv(i);let c,l;const h={sunset:0,morning:1,day:2,night:3};return(u,f,d="sunset",g="clear",_=0)=>{n.position.copy(u.position),e.time.value=f,(d!==c||g!==l)&&(e.phase.value=h[d],e.sun.value=da[d].direction,e.veil.value=Pr[g].haze,e.density.value=Pr[g].density,Bl(e.mist.value,d,g).convertLinearToSRGB(),r(d,g),c=d,l=g),a(d,g),o(f,g,_,d==="night")}}function vf(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new he;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=pu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);const g=pu(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function pu(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new fn(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Fe=N,{lerp:te,smoothstep:Me}=ie,tr=1.37,An=-2.3,Pe=2.27,Ve=[-1,1],So=2*Math.PI;function rc(i){const t=(n,s)=>(i[n+1][s]-i[n][s])/(i[n+1][0]-i[n][0]);function e(n,s){if(!n)return t(n,s);if(n===i.length-1)return t(n-1,s);const r=t(n-1,s),o=t(n,s);return r*o>0?2*r*o/(r+o):0}return(n,s=1)=>{let r=0;for(;r<i.length-2&&i[r+1][0]<n;)r++;const o=i[r+1][0]-i[r][0],a=ie.clamp((n-i[r][0])/o,0,1);return te(i[r][s],i[r+1][s],a*a*(3-2*a))+o*a*(a-1)*((a-1)*e(r,s)+a*e(r+1,s))}}class mu{parts=new Map;add(t,e){this.parts.has(t)||this.parts.set(t,[]),this.parts.get(t).push(e)}patch(t,e,n,s){const r=[],o=[],a=[];for(let l=0;l<=n;l++)for(let h=0;h<=e;h++){const u=s(h/e,l/n);r.push(u.x,u.y,u.z),o.push(h/e,l/n);const f=l*(e+1)+h;l&&h&&a.push(f-e-2,f-e-1,f,f-e-2,f,f-1)}const c=new he;c.setAttribute("position",new Bt(r,3)),c.setAttribute("uv",new Bt(o,2)),c.setIndex(a),c.computeVertexNormals(),this.add(t,c)}trim(t,e,n,s=20){const r=Array.from({length:s+1},(o,a)=>n(a/s));this.add(t,new Nl(new Ll(r),s,e,5))}box(t,e,n,s,r,o,a,c=0){this.add(t,new dn(r,o,a).rotateZ(c).translate(e,n,s))}build(t){this.parts.forEach((e,n)=>{const s=new $t(vf(e),n);s.castShadow=!n.transparent,t.add(s)})}}function ev(){const i=document.createElement("canvas");i.width=512,i.height=114;const t=i.getContext("2d");t.fillStyle="#dfe4e1",t.fillRect(0,0,512,114),t.fillStyle="#143777",t.fillRect(0,0,37,114),t.fillStyle="#fff",t.font="bold 17px sans-serif",t.fillText("KOR",0,102),t.strokeStyle="#252829",t.lineWidth=3,t.strokeRect(5,5,502,104),t.fillStyle="#13181e",t.font="bold 91px sans-serif",t.textAlign="center",t.fillText("CHUNGJU",272,91,403);for(const n of[54,486])t.fillRect(n,53,7,7);const e=new pn(i);return e.colorSpace=Ae,e.anisotropy=4,new Ce({map:e,color:14210258})}const nv={coupe:[[-1.07,.767,.725,.731],[-.81,.956,.697,.752],[-.38,1.225,.628,.772],[-.18,1.296,.608,.773],[.18,1.323,.604,.783],[.49,1.298,.6,.792],[.71,1.247,.592,.801],[1.14,1.082,.592,.813],[1.53,.939,.593,.817],[1.74,.887,.594,.819]],hatch:[[-1.24,.824,.755,.764],[-1.02,1.062,.736,.787],[-.51,1.429,.694,.82],[-.24,1.486,.691,.826],[.4,1.506,.684,.832],[1.13,1.48,.679,.842],[1.64,1.435,.658,.851],[1.84,1.368,.654,.856],[2.16,1.02,.708,.854],[2.2,.959,.722,.848]],sedan:[[-1.13,.791,.755,.757],[-.89,1.014,.726,.788],[-.37,1.365,.669,.811],[-.12,1.427,.653,.813],[.35,1.453,.651,.822],[.8,1.428,.657,.836],[1.05,1.372,.651,.842],[1.6,1.059,.66,.843],[1.79,.973,.675,.846],[1.87,.93,.682,.846]],suv:[[-1.19,.918,.784,.789],[-.95,1.176,.757,.832],[-.56,1.553,.72,.855],[-.31,1.64,.716,.86],[.33,1.672,.723,.861],[1.21,1.663,.726,.861],[1.73,1.635,.713,.858],[1.873,1.582,.716,.856],[2.135,1.117,.77,.838],[2.161,1.049,.784,.838]]};function xf(i="coupe",t=16745993){const e=i==="coupe",n=i==="hatch",s=i==="suv",r=i==="sedan",o=n||s,a=n?.929:r?.974:s?1.016:1,c=s?.071:0,l=s?.419:.395,h=s?.398:.36,u=h-c,f=n?-.125:r?.068:s?.057:0,d=n?-.172:r?.072:s?.055:0,g=I=>I+Math.sign(I)*(f*Me(Math.abs(I),0,.9)+d*Me(Math.abs(I),1.8,2.2)),_=new me,p=new mu,m=(I,F,V)=>new s0({color:I,roughness:F,metalness:V,side:Ie}),y=I=>new Ce({color:I,side:Ie,toneMapped:!1}),x=m(t,.19,.49),v=m(1054759,.085,.75),E=m(1579297,.38,.4),w=m(460554,.7,.05),A=m(4210761,.28,.72),C=m(12436691,.21,.82),b=y(16126500),M=y(16760176),P=m(10159380,.18,.28),z=y(16773842),O=y(5724775),$=ev(),k=rc([[An,.865,.586,.592],[-2.2,.924,.633,.666],[-2,.963,.666,.73],[-1.72,.98,.701,.825],[-1.38,.982,.742,.864],[-1.04,.964,.765,.831],[-.72,.936,.783,.791],[-.2,.917,.808,.788],[.47,.931,.826,.818],[.84,.962,.845,.855],[1.36,.998,.87,.92],[1.79,.991,.885,.923],[2.1,.973,.918,.934],[Pe,.912,.932,.912]]),H=(I,F=1)=>{if(e)return k(I,F);if(F===1)return k(I)+(s?.026:.015)*(1-Me(Math.abs(I),.55,1.33));const V=s?.164:r?.055:.068;return k(I,F)+V+(F===2&&I<-.9?.062*Me(-I,.9,1.4):0)},J=[An,-2.26,-2.21,-2.14,-2.05,-1.95,-1.84],G=I=>{for(let F=0;F<=24;F++)J.push(I*tr-l*Math.cos(Math.PI*F/24))};G(-1);for(let I=-9;I<=9;I++)J.push(I*.1);G(1),J.push(1.85,1.96,2.05,2.12,2.18,2.23,Pe);const dt=I=>J[Math.round(I*(J.length-1))],at=(I,F)=>I-Math.sign(I)*Me(Math.abs(I),1.84,2.27)*.147*(F/.92)**4,st=(I,F)=>{const V=H(I)*F,L=te(H(I,2),H(I,3),Me(Math.abs(F),.43,.89))-.039*Me(Math.abs(F),.9,1)-.014*F*F;return new Fe(V,L,at(I,V))};function Pt(I){const F=Math.abs(Math.abs(I)-tr);return F<=l?u+Math.sqrt(Math.max(0,l*l-F*F)):.156+.057*Me(I,1.89,2.27)+(u-.156)*(1-Me(F,l,l+.045))}function Rt(I,F,V){const L=st(I,F),B=Me(Math.abs(I),.68,1.02),W=.038*(1-Me(V,.18,.65))+.04*(1-B)*Me(V,.18,.48)*(1-Me(V,.48,.7));return L.x-=F*(W+.092*Me(I,1.82,Pe)*(1-Me(V,.204,.685))),L.y=V,L.z=at(I,L.x),L}const Wt=J.length-1;p.patch(x,Wt,28,(I,F)=>st(dt(I),2*F-1));for(const I of Ve){p.patch(x,Wt,8,(L,B)=>{const W=dt(L);return Rt(W,I,te(Pt(W),st(W,I).y,B))});for(const L of Ve){const B=W=>{const j=W*Math.PI;return Rt(tr*L-l*Math.cos(j),I,u+l*Math.sin(j))};p.patch(w,24,2,(W,j)=>{const D=B(W);return D.x-=I*j*.36,D}),p.trim(E,s?.036:.011,B,24),p.trim(s?E:x,s?.032:.01,W=>{const j=B(W);return j.y+=.016,j},24),p.box(w,.654*I,.407,tr*L,.1,.618,.815)}p.box(E,.871*I,.148,0,.173,.066,2.025),p.patch(x,28,3,(L,B)=>{const W=te(-.95,.95,L),j=Rt(W,I,.171+B*(.043+.16*L**5));return j.x+=I*(.007+.058*(1-B)),j});const F=(L,B,W)=>p.trim(w,.004,j=>Rt(L+W*Math.sin(j*Math.PI),I,te(B,st(L,I).y,j))),V=L=>{const B=st(L,I).y-.079;p.trim(E,.016,W=>Rt(L+.147*W,I,B+.006*W),6),p.trim(r?C:A,.009,W=>Rt(L+.012+.123*W,I,B+.006*W+.005),6)};e?(p.trim(w,.004,L=>Rt(te(-.75,.71,L),I,.232+.094*L**6)),F(-.75,.232,-.055),F(.71,.326,.055),V(.44)):(p.trim(w,.004,L=>Rt(te(-.855,.883,L),I,.225+.087*L**5)),F(-.855,.225,-.042),F(.226,.228,-.029),p.trim(w,.004,L=>{const B=.883+.263*Me(L,.38,.93);return Rt(B,I,te(.312,st(B,I).y,L))}),V(-.031),V(.871),s&&(p.box(E,I*.914,.2,0,.124,.132,1.98),p.box(C,I*.967,.185,0,.034,.026,1.947))),p.trim(x,.009,L=>Rt(-2.15+4.28*L,I,st(-2.15+4.28*L,I).y-.012),48),p.trim(x,.009,L=>st(-2.18+1.14*L,I*(.38+.22*L))),p.trim(w,.004,L=>st(-2.2+1.31*L,I*(.69+.09*L)))}p.box(w,0,.163,0,1.52,.047,4.3),p.patch(x,28,8,(I,F)=>{const V=te(.156,st(An,2*I-1).y,F),L=Rt(An,1,V).x*(2*I-1);return new Fe(L,V,at(An,L))});const qt=nv[i],it=qt[0][0],ct=qt[qt.length-1][0],St=rc(qt);function bt(I,F){const V=Me(I,it,it+.45)*(1-Me(I,ct-(o?.29:.53),ct));return new Fe(St(I,2)*F,St(I)-V*(.025*F**2+.025*F**8),I)}function Lt(I,F,V){const L=bt(I,F),B=st(I,F*St(I,3)/H(I));return B.y-=.017,L.lerp(B,V).add(new Fe(.018*F*Math.sin(V*Math.PI),0,0))}const Yt=o?-.403:-.246,ne=n?1.627:s?1.706:r?.908:.56,U=n?1.424:s?1.559:r?.833:.545,ht=n?1.681:s?1.775:r?1.435:1.162,rt=o?-1.032:-.897,ot=n?E:x;p.patch(v,34,18,(I,F)=>bt(te(it,ct,I),2*F-1)),e||(p.patch(ot,26,14,(I,F)=>{const V=bt(te(Yt,ne,I),2*F-1);return V.y+=.006,V}),n||p.patch(v,18,12,(I,F)=>{const V=bt(te(Yt+.095,ne-.19,I),1.79*F-.895);return V.y+=.011,V}));for(const I of Ve){p.patch(x,40,7,(j,D)=>Lt(te(it,ct,j),I,D));const F=(j,D)=>{const nt=Lt(j,I,.12+.78*D);return nt.x+=I*.009,nt};p.patch(v,32,5,(j,D)=>F(te(te(Yt,rt,D),te(U,ht,D),j),D));const V=r?C:E;p.trim(V,.012,j=>F(te(rt,ht,j),1));const L=(j,D)=>{const nt=F(j+.116*D,D);return nt.x+=I*.009,nt};if(e?p.trim(E,.017,j=>L(.35,j),7):(p.patch(E,2,7,(j,D)=>L(.084+.115*j,D)),p.trim(V,.012,j=>F(te(Yt,U,j),0)),p.trim(V,.014,j=>F(te(U,ht,j),j)),o&&p.trim(E,.024,j=>L(.994,j),9)),p.trim(ot,.016,j=>bt(te(it+.034,ct-.041,j),I),36),s){for(const j of[-.32,.71,1.564])p.box(E,I*.576,St(j)+.023,j,.063,.086,.158);p.trim(E,.038,j=>bt(te(-.39,1.64,j),I*.8).add(new Fe(0,.065,0))),p.trim(C,.012,j=>bt(te(-.39,1.64,j),I*.8).add(new Fe(.031*I,.082,0)))}const B=s?.204:e?0:.101;p.trim(E,.026,j=>new Fe(I*(.752+.26*j),.871+B+.039*j,-.683+.06*j),6);const W=new Ps(1,16,10).scale(.137,.063,.086);p.add(n||s?E:x,W.translate(1.033*I,.932+B,-.604)),p.add(E,new Ps(1,16,8).scale(.142,.046,.073).translate(I*1.032,.916+B,-.591)),p.add(C,new Ps(1,16,8).scale(.112,.043,.018).translate(1.035*I,.932+B,-.534))}for(const I of[Yt,ne,ct-(o?.04:.134)])p.trim(E,.009,F=>bt(I,F*2-1),24);const tt=(I,F,V)=>new Fe(I,F,at(An,I)-V);if(e){p.patch(w,24,3,(I,F)=>tt((2*I-1)*(.475-.1*F),.169+.24*F,.009)),p.patch(E,36,3,(I,F)=>tt((2*I-1)*.86,.114+.055*F,.075-.095*F));for(const I of Ve){p.patch(w,7,3,(F,V)=>tt(I*(.52+.278*F),.218+.2*V,.012)),p.patch(v,14,4,(F,V)=>tt(I*(.41+.424*F+.025*V),.448+.039*F+.113*V,.014)),p.patch(v,8,2,(F,V)=>{const L=Rt(An+.304*F,I,.502+.042*F+.076*V);return L.x+=I*.008,L});for(let F=0;F<4;F++)p.trim(E,.008,V=>tt(I*(.55+.221*V),.234+F*.047,.019),4);p.trim(z,.011,F=>tt(I*(.46+.354*F),.534+.04*F,.022),12),p.trim(z,.007,F=>tt(I*(.66+.156*F),.51+.027*F,.02),6)}}if(!e){const I=s?.284:.194,F=s?.716:r?.541:.434,V=(L,B,W)=>{const j=s?.503:r?.363+.174*B:.562-.118*B;return tt((2*L-1)*j,te(I,F,B),W)};if(p.patch(w,24,4,(L,B)=>V(L,B,.009)),s){for(let L=1;L<11;L++)p.trim(A,.017,B=>V(L/11,B,.029),5);p.box(C,0,.187,An-.033,1.04,.066,.096)}else for(let L=1;L<8;L++)p.trim(r?A:E,.008,B=>V(B,L/8,.017),18);p.trim(r?C:E,.019,L=>V(L,1,.026)),n&&p.patch(E,28,3,(L,B)=>tt(1.084*(L-.5),.471+.071*B,.014)),p.patch(E,38,2,(L,B)=>tt((L*2-1)*.834,.134+.036*B,.049-.046*B));for(const L of Ve){const B=(W,j,D)=>{const nt=L*(.528+.292*W);return tt(nt,(s?.501:r?.459:.462)+(s?.014:.041)*W+(s?.18:.098)*j,D)};p.patch(v,12,3,(W,j)=>B(W,j,.017)),p.patch(v,10,3,(W,j)=>{const D=Math.max(0,(W-.3)/.7),nt=Rt(An+.214*D,L,B(1,j,0).y+.052*D);return nt.x+=L*.006,nt.z-=.012*(1-D),W<.3?B(1,j,.017).lerp(nt,W/.3):nt}),p.trim(z,.013,W=>B(W,.804,.031)),s?p.trim(z,.013,W=>B(.901,.808*W,.031),7):p.trim(z,.009,W=>B(.16+.52*W,.37,.032),7),p.patch(E,9,4,(W,j)=>tt(L*(.588+.216*W),I+.021+j*.18,.017)),p.trim(r?C:z,.009,W=>tt(L*(.614+.161*W),I+.103,.026),8)}}const gt=s?.427:r?.35:.302;p.box(w,0,gt,An-.058,.544,.144,.026),p.add($,new Oe(.508,.113).rotateY(Math.PI).translate(0,gt,An-.073));const ft=(I,F,V)=>new Fe(I,F,at(Pe,I)+V),xt=rc([[.194,-.033],[.29,.009],[.387,.029],[.51,.062],[.599,.072],[.69,.053],[.758,.02],[.832,.018],[.866,.019],[.912,0]]),Tt=(I,F,V=0)=>{const L=Math.min(1,Math.abs(I)/Rt(Pe,1,F).x);return ft(I,F,V+xt(F)*(1-L**5))};p.patch(x,56,16,(I,F)=>{const V=st(Pe,2*I-1).y,L=te(Pt(Pe),V,F),B=Rt(Pe,1,L).x*(2*I-1);return Tt(B,L)});const Ht=document.createElement("canvas");Ht.width=Ht.height=64;const R=Ht.getContext("2d"),S=R.createLinearGradient(0,0,0,64);S.addColorStop(0,"#ff180000"),S.addColorStop(.38,"#ff18008a"),S.addColorStop(.5,"#ff1800ff"),S.addColorStop(.62,"#ff18008a"),S.addColorStop(1,"#ff180000"),R.fillStyle=S,R.fillRect(0,0,64,64);const q=new Ce({map:new pn(Ht),transparent:!0,opacity:.37,toneMapped:!1,depthWrite:!1,blending:vr}),Q=y(5638166);if(e){const I=L=>Me(Math.abs(L),.644,.891),F=L=>.824+.012*L*L-.089*I(L);p.patch(E,54,3,(L,B)=>{const W=(2*L-1)*(.898+.014*B),j=te(.77-.084*I(W),.872+.008*W*W,B);return Tt(W,j,.006)}),p.patch(P,54,5,(L,B)=>{const W=(2*L-1)*(.887+.021*B),j=te(.778-.086*I(W),.86+.006*W*W,B);return Tt(W,j,.013+.008*Math.sin(B*Math.PI))});for(const L of Ve){p.patch(P,6,3,(B,W)=>{const j=Rt(Pe-.176*B,L,.829+.032*W-.119*(1-W)*(1-B));return j.x+=L*.007,j.z+=(1-B)**4*.027,j}),p.trim(E,.003,B=>st(1.527+.742*B,L*(.627+.014*B)),14),p.trim(E,.004,B=>{const W=L*(.585-.123*Me(B,.63,1)),j=te(.922,.678,B);return Tt(W,j,.026-.015*Me(B,.5,.79))},18),p.patch(E,9,4,(B,W)=>{const j=L*(.706+.072*B+.092*W);return Tt(j,.425+.249*W+.038*B,.011)});for(let B=0;B<4;B++)p.trim(A,.006,W=>Tt(L*(.743+.056*W+.012*B),.494+.028*W+B*.042,.014),4)}const V=(L,B,W)=>p.patch(L,72,3,(j,D)=>{const nt=(2*j-1)*(.864+.013*D),mt=Me(Math.abs(nt),.472,.71),At=F(nt)+B*(1+2*mt)*(D-.5);return Tt(nt,At,W)});V(b,.032,.026),V(M,.012,.031),p.patch(q,52,6,(L,B)=>{const W=(2*L-1)*.89;return Tt(W,F(W)+(.19+.063*I(W))*(B-.5),.041)}),p.trim(E,.004,L=>Tt(.928*(L-.5),.678,.006)),p.trim(x,.008,L=>Tt(1.52*(L-.5),.593+.007*(2*L-1)**2),28)}if(!e){const I=(L,B,W,j,D,nt)=>{p.patch(L,36,2,(mt,At)=>Tt(te(B,W,mt),j+(At-.5)*D,nt))},F=(L,B,W,j,D,nt)=>{p.patch(L,36,3,(mt,At)=>{const pt=So*mt,lt=j+D*(At-.5);return Tt(B+lt*Math.cos(pt),W+lt*Math.sin(pt),nt)})};if(n){I(v,-.88,.88,.776,.287,.008);for(const L of Ve){for(const[B,W]of[[.723,.106],[.497,.073]])F(P,L*B,.779,W-.011,.074,.019),F(b,L*B,.779,W,.046,.024),F(M,L*B,.779,W,.015,.028),F(C,L*B,.779,W-.038,.008,.031);I(q,L*.395,L*.842,.78,.285,.052)}}if(r){I(A,-.873,.873,.867,.146,.009),I(C,-.871,.871,.939,.016,.018);for(const L of Ve){for(const B of[.825,.889])I(P,L*.267,L*.868,B,.058,.017),I(b,L*.276,L*.858,B,.035,.028),I(M,L*.283,L*.849,B,.012,.032);I(q,L*.271,L*.864,.852,.215,.042),p.trim(C,.012,B=>Tt(.815*L,.792-.162*B,.022)),p.trim(E,.004,B=>Tt(L*(.539-.055*B),.791-.309*B,.014)),p.trim(A,.01,B=>Tt(L*(.793-.442*B),.514,.013))}I(Q,-.291,.291,.951,.018,.016)}if(s){I(E,-.683,.683,.887,.118,.016);for(const L of Ve){const B=(W,j,D,nt)=>{p.patch(W,5,8,(mt,At)=>Tt(L*(j+D*(mt-.5)),.505+.465*At,nt))};B(E,.773,.217,.016),B(P,.777,.161,.025);for(const W of[.749,.814])B(b,W,.042,.031),B(M,W,.013,.038);I(b,.522*L,.827*L,.947,.042,.033),I(M,.534*L,.824*L,.947,.011,.038),p.patch(q,18,6,(W,j)=>Tt(L*(.772+.215*(j-.5)),.515+.444*W,.06)),p.trim(w,.006,W=>Tt(L*(.624-.068*W),1-.618*W,.021))}}for(const L of Ve)p.trim(C,.011,B=>Tt(L*.084*B,(s?.86:n?.751:.826)+.054*B,.037),6),I(P,L*.608,L*.805,.392,.033,.021),p.patch(P,12,3,(B,W)=>{const j=Math.max(0,(B-.5)*2),D=(s?.606:r?.793:.707)+.064*j+(s?.298:.125)*W*(1-.56*j),nt=Rt(Pe-.187*j,L,D);return nt.x+=L*.006,B<.5&&(nt.x=te(L*(s?.847:.863),nt.x,B*2)),nt.z=at(Pe-.187*j,nt.x)+.022*(1-j),nt});if(p.box(E,0,.571,Pe+.074,.29,.025,.026),o){const L=St(ne),B=s?2.072:2.095,W=(j,D)=>{const nt=j*2-1;return new Fe(.746*nt,L+.031-.061*nt*nt-.035*D,te(ne-.091,B,D)-.062*nt*nt)};p.patch(E,27,5,W),p.patch(E,27,3,(j,D)=>W(j,1).add(new Fe(0,-.046*D,0))),p.patch(w,27,5,(j,D)=>W(j,D).add(new Fe(0,-.046,0))),p.trim(Q,.012,j=>W(.301+.398*j,1).add(new Fe(0,-.021,.002)),13),p.trim(E,.014,j=>bt(ct-.059-.059*j,-.118+.802*j).add(new Fe(0,.013,.016))),p.trim(w,.008,j=>bt(ct-.055-.065*j,.012+.757*j).add(new Fe(0,.013,.016)))}p.patch(E,38,4,(L,B)=>Tt(.862*(L*2-1),.176+.162*B,.025));const V=(L,B,W,j,D,nt)=>{p.add(L,new Bs(j,j,D,24).rotateX(Math.PI/2).translate(B,W,nt))};if(n)for(const L of Ve)V(C,L*.085,.215,.075,.174,Pe+.006),V(w,L*.085,.215,.063,.06,Pe+.067);else if(s){p.patch(C,18,3,(L,B)=>Tt((L*2-1)*(.507+.099*B),.141+.119*B,.046));for(let L=-2;L<=2;L++)I(E,L*.158-.05,L*.158+.05,.199,.039,.058)}else for(const L of Ve)I(C,L*.461,L*.747,.255,.079,.042),I(w,L*.481,L*.729,.255,.059,.053)}for(const I of Ve){const F=e?.601:.39;p.patch(O,8,2,(V,L)=>Tt(I*(.476+.096*V),F+.026*L,.026))}p.patch(E,18,3,(I,F)=>{const V=(2*I-1)*(.314+.068*Math.sin(Math.PI*F));return Tt(V,.32+.24*F,.012)}),p.box(w,0,.438,Pe+.064,.535,.146,.023),p.add($,new Oe(.508,.113).translate(0,.438,Pe+.077));for(const I of Ve)p.box(z,.205*I,.514,Pe+.082,.035,.006,.007);if(e){let I=function(V,L){const B=Me(Math.abs(V),.701,.864);return Tt(V,te(.131+.067*B,F(V),L),.078-.052*L-.074*B*(1-L))};p.patch(E,36,5,(V,L)=>{const B=1.394*(V-.5);return ft(B,.891+.086*L+.009*(B/.7)**6,-.105+.167*L)}),p.patch(E,36,4,(V,L)=>{const B=1.394*(V-.5);return ft(B,.91+.069*L+.009*(B/.7)**6,.004+.058*L)}),p.trim(E,.012,V=>ft(1.394*(V-.5),.977+.009*(2*V-1)**6,.062),32),p.trim(Q,.009,V=>ft(.466*(V-.5),.901,.015),8);const F=V=>.348+.072*Me(Math.abs(V),.275,.402)-.177*Me(Math.abs(V),.644,.854);p.patch(E,50,5,(V,L)=>I((V*2-1)*.855,L)),p.patch(w,28,2,(V,L)=>{const B=I((V*2-1)*.855,0);return B.z-=L*.31,B}),p.trim(A,.008,V=>I((V*2-1)*.843,1),40),p.trim(E,.024,V=>I((V*2-1)*.856,0),40);for(let V=-2;V<=2;V++)p.box(w,.163*V,.218,Pe+.049,.019,.192,.083,-.03*V);for(const V of Ve){const L=.595*V;p.patch(w,8,3,(W,j)=>{const D=I(V*(.335+.381*W),.066+.78*j);return D.z+=.011,D});const B=new Ul(.078,.009,8,24).scale(1.058,1,1);p.add(C,B.translate(L,.227,Pe+.088)),p.add(A,new Bs(.085,.085,.14,26,1,!0).rotateX(Math.PI/2).scale(1.058,1,1).translate(L,.227,Pe+.017)),p.add(w,new ua(.078,24).scale(1.058,1,1).translate(L,.227,Pe+.077))}}if(p.build(_),!e)for(const I of _.children){const F=I.geometry,V=F.getAttribute("position");for(let L=0;L<V.count;L++)V.setXYZ(L,V.getX(L)*a,V.getY(L)+c,g(V.getZ(L)));F.computeVertexNormals()}const ut=new mu;function et(I,F,V=32){for(let L=1;L<F.length;L++){const[B,W]=F[L-1],[j,D]=F[L];ut.patch(I,V,1,(nt,mt)=>new Fe(te(B,j,mt),Math.cos(So*nt)*te(W,D,mt),Math.sin(So*nt)*te(W,D,mt)))}}et(w,[[-.116,.264],[-.132,.326],[-.101,.36],[.101,.36],[.132,.326],[.136,.269]]),et(A,[[.136,.275],[.136,.256],[.061,.256],[.061,0]]),et(C,[[.138,.271],[.138,.266]]),et(E,[[.136,.264],[.073,.21],[.073,.086]]),et(E,[[.122,.056],[.122,0]]),et(C,[[.124,.034],[.124,.029]],16),ut.box(E,.085,.14,0,.034,.113,.067);const Nt=s?6:r?10:5;for(let I=0;I<Nt;I++){const F=I*So/Nt;for(const V of r||n?[0]:Ve){const L=F+(s?.136:.27)*V+(n?.151:0),B=new Fe(.113,.038*Math.cos(F),.038*Math.sin(F)),W=new Fe(.13,.267*Math.cos(L),.267*Math.sin(L)),j=new dn(.036,s?.046:n?.064:.026,B.distanceTo(W));j.lookAt(W.clone().sub(B));const D=B.lerp(W,.5);ut.add(r||s?C:E,j.translate(D.x,D.y,D.z)),ut.trim(n?C:A,n?.009:.004,nt=>new Fe(.133+.017*nt,te(.035*Math.cos(F),W.y,nt),te(.035*Math.sin(F),W.z,nt)),2)}}const vt=new me;ut.build(vt);const Ut=[];for(const I of Ve)for(const F of Ve){const V=new me;V.position.set(I*.838*a,h,g(F*tr));const L=vt.clone();L.scale.set(I*a,h/.36,h/.36),V.add(L),_.add(V),Ut.push(L)}return{group:_,setColor(I){x.color.setHex(I)},update(I,F,V,L){for(const B of Ut){B.rotation.x-=I*L/h;const W=B.parent;W.position.z<0&&(W.rotation.y=-F*.38)}O.color.setHex(I<0?15792383:5724775),q.opacity=V?.98:.37,b.color.setHex(V?16724787:16126500),M.color.setHex(V?16773092:16757348),Q.color.setHex(V?16728371:5638166)}}}const Ue=6e3,Hn={lake:["충주호","호수와 산길","Chungju Lake"],river:["탄금호","완만한 강변길","Tangeum Lake"],spa:["수안보","굽이치는 산길","Suanbo"],west:["서충주","신도시 일주","West Chungju"]},Fr={lake:[{start:0,name:"충주댐 입구",detail:"댐과 수문"},{start:680,name:"충주나루",detail:"선착장과 유람선"},{start:1800,name:"계명산 숲길",detail:"소나무와 굽잇길"},{start:2850,name:"충주호 횡단교",detail:"수평선 너머로"},{start:3670,name:"호반터널",detail:"터널 조명과 울림"},{start:4250,name:"심항산 전망대",detail:"호숫가 정자"},{start:4910,name:"종댕이길",detail:"숲속 출렁다리"},{start:5430,name:"충주 사과길",detail:"호반 사과밭"}],river:[{start:0,name:"중앙탑공원",detail:"탑평리 칠층석탑"},{start:680,name:"탄금호 조정장",detail:"수상 레인과 보트"},{start:1510,name:"남한강 물길",detail:"호숫가 굽잇길"},{start:2270,name:"창동리",detail:"강변 숲길"},{start:2850,name:"탄금호 강변교",detail:"수면 위 다리"},{start:3670,name:"하방 습지",detail:"낮은 물가"},{start:4450,name:"탄금공원",detail:"강변 산책로"},{start:5330,name:"탄금대 가는 길",detail:"강변을 따라"}],spa:[{start:0,name:"수안보 온천",detail:"온천천변길"},{start:680,name:"벚꽃길",detail:"분홍빛 가로수"},{start:1420,name:"석문천 계곡",detail:"산자락 오르막"},{start:2180,name:"포암산 자락",detail:"전망 굽잇길"},{start:2940,name:"송림 고갯길",detail:"숲속 연속 커브"},{start:3670,name:"월악터널",detail:"산 아래 터널"},{start:4430,name:"미륵리",detail:"미륵대원지 방면"},{start:5430,name:"물탕공원 앞",detail:"온천 마을"}],west:[{start:0,name:"서충주도서관",detail:"도서관 앞 대로"},{start:480,name:"원앙길",detail:"카페와 상가"},{start:1220,name:"용전리",detail:"아파트 단지"},{start:2100,name:"국민체육센터",detail:"공원 가로수길"},{start:2810,name:"기업도시로",detail:"도심 직선 구간"},{start:3570,name:"첨단산업단지",detail:"공장과 물류센터"},{start:4480,name:"신도시 외곽",detail:"들판과 낮은 언덕"},{start:5390,name:"서충주 주거지",detail:"단지와 가로등"}]},pa=[380,1190,2050,2750,3500,4400,5350];let zt="lake",Nn=Fr[zt];const Mi=i=>ie.euclideanModulo(i,Ue);function jo(i){const t=Mi(i);for(let e=Nn.length-1;e>0;e--)if(t>=Nn[e].start)return e;return 0}const iv=[[950,0],[950,-175],[950,-265],[878,-400],[770,-470],[580,-510],[445,-645],[310,-835],[80,-930],[-130,-905],[-285,-810],[-395,-810],[-530,-955],[-715,-990],[-830,-870],[-780,-670],[-825,-545],[-940,-400],[-940,-160],[-940,150],[-940,450],[-940,720],[-940,1e3],[-940,1260],[-940,1380],[-815,1480],[-595,1350],[-450,1070],[-300,935],[-140,905],[25,980],[240,960],[405,790],[565,675],[715,615],[850,510],[915,390],[930,270],[950,150],[950,75]],sv=[[0,10],[320,10],[780,15],[1320,9],[1630,13],[2230,65],[2850,20],[3670,20],[4250,40],[4610,31],[4960,34],[5610,10],[Ue,10]],rv=[[690,400],[690,120],[685,-160],[640,-510],[560,-890],[395,-1190],[160,-1340],[-120,-1320],[-420,-1160],[-630,-875],[-715,-560],[-718,-240],[-700,90],[-620,460],[-475,760],[-250,1100],[0,1290],[265,1280],[489,1100],[630,800],[685,590]],ov=[[970,255],[970,-5],[915,-182],[790,-302],[815,-488],[925,-675],[887,-854],[694,-915],[470,-835],[238,-860],[87,-1027],[-90,-1100],[-284,-1022],[-361,-858],[-501,-737],[-745,-738],[-953,-610],[-991,-395],[-865,-227],[-696,-145],[-660,30],[-775,183],[-859,365],[-807,578],[-661,723],[-436,731],[-295,639],[-139,704],[-19,899],[185,949],[385,836],[570,775],[764,791],[926,684],[966,496]],av=[[0,5],[1310,5],[1730,12],[2070,7],[2430,16],[2850,9],[3670,9],[4030,5],[5080,5],[5570,14],[6e3,5]],cv=[[0,9],[550,9],[1010,13],[1460,21],[2030,79],[2380,104],[2870,58],[3250,84],[3670,64],[4250,39],[4580,30],[4980,37],[5470,9],[6e3,9]];function bo(i,t){const e=new Ll(i.map(([h,u])=>new N(h,0,u)),!0);e.arcLengthDivisions=Math.ceil(Ue*4/i.length)*i.length;const n=[0],s=[t[0][1]];let r=0;for(let h=1;h<=Ue;h++){h>t[r+1][0]&&r++;const[u,f]=t[r],[d,g]=t[r+1],_=ie.lerp(f,g,ie.smoothstep(h,u,d));n.push(n[h-1]+Math.sqrt(1-(_-s[h-1])**2)),s.push(_)}const o=n[Ue]/e.getLength(),a=n.slice(0,Ue).map((h,u)=>e.getPointAt(h/n[Ue]).multiplyScalar(o).setY(s[u])),c=a.map((h,u)=>a[Mi(u+1)].clone().sub(a[Mi(u-1)]).normalize()),l=c.map((h,u)=>{const f=c[Mi(u+10)],d=c[Mi(u-10)];return((f.z-d.z)*h.x-(f.x-d.x)*h.z)/20});return{points:a,tangents:c,curvature:l}}const lv=[[798,0],[798,-210],[798,-446],[758,-633],[642,-738],[455,-765],[235,-765],[40,-766],[-165,-763],[-300,-795],[-541,-804],[-686,-724],[-748,-578],[-748,-310],[-748,-55],[-748,120],[-742,351],[-684,519],[-515,646],[-320,705],[-108,707],[109,746],[272,842],[478,871],[640,812],[757,689],[798,478],[798,263]],hv=[[0,14],[2040,14],[2490,17],[3550,17],[4160,13],[4470,13],[4880,29],[5390,14],[Ue,14]],zl={west:bo(lv,hv),lake:bo(iv,sv),river:bo(rv,av),spa:bo(ov,cv)};let ws=zl.lake;function Jo(i){zt=i,ws=zl[i],Nn=Fr[i]}function uv(i){return zl[i].points.filter((t,e)=>e%10===0).map(({x:t,z:e})=>[t,e])}function rl(i){const t=Mi(i);return(zt==="lake"||zt==="spa")&&t>=3670&&t<4250}function _e(i){const t=Mi(i),e=Math.floor(t),n=(e+1)%Ue,s=ws.points[e].clone().lerp(ws.points[n],t-e),r=ws.tangents[e].clone().lerp(ws.tangents[n],t-e).normalize(),o=new N(-r.z,0,r.x).normalize();return{position:s,forward:r,right:o}}const Ai={coupe:{name:"스포츠 쿠페",note:"시원한 가속과 날렵한 코너링",top:180,power:1,turn:1,voice:1,hood:1.19,lift:0},hatch:{name:"해치백",note:"짧은 차체와 가벼운 핸들링",top:165,power:.91,turn:1.16,voice:1.24,hood:1.3,lift:.14},sedan:{name:"세단",note:"부드러운 출발과 안정적인 순항",top:175,power:.84,turn:.88,voice:.89,hood:1.28,lift:.12},suv:{name:"SUV",note:"높은 시야와 묵직한 움직임",top:155,power:.76,turn:.78,voice:.76,hood:1.52,lift:.38}},Eo=1.54,gu=4.48,_u=[52,86,124,158,192];class ma{model;traffic;constructor(t="coupe",e="light"){this.traffic=new Xf(Ue,e),this.model=t}distance=0;odometer=0;speed=0;offset=Eo;yaw=0;steer=0;gear=0;rpm=900;braking=!1;reverseWait=0;impactRecovery=0;reset(){this.speed=this.yaw=this.steer=this.gear=0,this.offset=Eo,this.rpm=900,this.braking=!1,this.impactRecovery=this.reverseWait=0}step(t,e){const{top:n,power:s,turn:r}=Ai[this.model],o=n/3.6,a=Math.abs(this.speed);if(this.braking=t.down&&this.speed>=0||t.up&&this.speed<0,(!t.down||t.up)&&(this.reverseWait=0),this.braking&&a>0||t.up&&t.down)this.speed=Math.sign(this.speed)*Math.max(0,a-13*e);else if(t.up){const x=a/o;this.speed=Math.min(o,a+s*(8.8-4.5*x-1.5*x**2)*e)}else if(t.down)this.reverseWait+=e,(this.reverseWait>=.35||this.speed<0)&&(this.speed=-Math.min(10,a+5*e),this.braking=!1);else{const x=1.15+a*.045+a**2*8e-4;this.speed=Math.sign(this.speed)*Math.max(0,a-x*e)}const c=Number(t.right)-Number(t.left),l=ws.curvature[Math.floor(Mi(this.distance))],h=Math.sign(this.speed);this.impactRecovery=Math.max(0,this.impactRecovery-e),this.steer=ie.damp(this.steer,this.impactRecovery?0:c,10,e);const u=this.offset<0?-Eo:Eo,f=c?0:ie.clamp((u-this.offset)*.8,-1,1),d=ie.clamp(l*a*a*.052,-.85,.85),g=this.steer*r*(5.4/(13+a))+h*(f-d)/(5+a),_=ie.clamp(g,-.24,.24)*Math.min(a/5,1);this.impactRecovery||(this.yaw=ie.damp(this.yaw,_,9,e));const p=this.speed*e;if(this.odometer+=Math.abs(p),this.distance+=p*Math.cos(this.yaw)/(1-this.offset*l),this.offset+=p*Math.sin(this.yaw),Math.abs(this.offset)>gu){const x=Math.sign(this.offset);this.offset=x*gu,this.speed*=.62,this.yaw=-x*h*.135,this.steer=0,this.impactRecovery=.24}this.offset=this.traffic.advance(this.distance,this.offset,zt,e,this.speed===0);const m=this.speed*3.6;this.gear=m<0?-1:m===0?0:_u.findIndex(x=>m<x)+1;const y=this.gear<0?900-105*m:900+6100*m/(_u[this.gear-1]??52);this.rpm=ie.damp(this.rpm,y,12,e)}}function Oo(i){i.removeFromParent();const t=new Set;i.traverse(e=>{if(e instanceof $t||e instanceof Tp||e instanceof Yu){e instanceof ai&&t.add(e),t.add(e.geometry);for(const n of Array.isArray(e.material)?e.material:[e.material]){t.add(n);for(const s of Object.values(n))s instanceof We&&t.add(s)}}});for(const e of t)e.dispose()}const Lr=[{name:"귤색",hex:16745993},{name:"진주색",hex:15199733},{name:"코발트 블루",hex:1204718},{name:"사과 레드",hex:14161712},{name:"청록색",hex:638632},{name:"흑연색",hex:3357258}],Zo={morning:"아침",day:"낮",sunset:"노을",night:"밤"},Ko={clear:"맑음",fog:"안개",rain:"비",snow:"눈"},zn={course:"lake",departure:0,model:"coupe",paint:0,time:"sunset",weather:"clear"};function fv(i){const t={...zn};if(!i||typeof i!="object")return t;const e=i;return typeof e.course=="string"&&Object.hasOwn(Hn,e.course)&&(t.course=e.course),typeof e.model=="string"&&Object.hasOwn(Ai,e.model)&&(t.model=e.model),typeof e.time=="string"&&Object.hasOwn(Zo,e.time)&&(t.time=e.time),typeof e.weather=="string"&&Object.hasOwn(Ko,e.weather)&&(t.weather=e.weather),typeof e.paint=="number"&&Lr[e.paint]&&(t.paint=e.paint),typeof e.departure=="number"&&Fr[t.course][e.departure]&&(t.departure=e.departure),t}const He=i=>document.getElementById(i);function dv(){const i=He("preview-scene"),t=new mf({antialias:!0}),e=new Qc,n=new nn(25,1,.1,5200),s=new No,r=new af;let o=1139;const a=_f(e,()=>ie.seededRandom(o++)),c=new No(16768979,1.85);c.position.set(-5,5,2);const l=new No(13887487,1.5);l.position.set(4,3,-4);const h=new $t(new Bs(4.8,5,.28,80),new Cr({color:2503747,specular:2571082,shininess:24}));h.position.y=.86;const u=new $t(new Il(3.32,3.34,96),new Ce({color:7853044,side:Ie}));u.rotation.x=-Math.PI/2,u.position.y=1.007;const f=new $t(new Oe(3.6,6.5),new sn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p; void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){vec2 d=max(abs(p)-vec2(.32,.56),0.);gl_FragColor=vec4(.005,.009,.02,.88*(1.-smoothstep(.06,.44,length(d))));}"}));f.rotation.x=-Math.PI/2,f.position.y=.014;const d=new me;d.position.y=1,d.add(f),e.add(d,s,s.target,r,c,l,h,u);const g=t.domElement;i.replaceChildren(g);let _,p,m=.88,y,x=0,v=zn,E=0,w=0;const A=matchMedia("(prefers-reduced-motion:no-preference)");function C(){if(He("garage").hidden||!He("panel").hasAttribute("open"))return;const P=i.clientWidth,z=i.clientHeight;if(!P||!z)return;const O=P/z;(n.aspect!==O||Number(g.dataset.width)!==P)&&(t.setPixelRatio(Math.min(1.65,devicePixelRatio,Math.sqrt(39e4/(P*z)))),t.setSize(P,z,!1),g.dataset.width=String(P),n.aspect=O,n.updateProjectionMatrix());const $=Math.max(v.model==="suv"?7.25:6.62,13.9/O);n.position.set(0,2.82,$),n.lookAt(0,1.8+Ai[v.model].lift*.36,0),d.rotation.y=m,gf(e,s,r,v.time,v.weather,0,0),a(n,performance.now()/1e3,v.time,v.weather),t.render(e,n)}function b(P){!A.matches||!["rain","snow"].includes(v.weather)||(P-w>=50&&(C(),w=P),E=requestAnimationFrame(b))}function M(){cancelAnimationFrame(E),y=void 0}return g.onpointerdown=P=>{y===void 0&&(y=P.pointerId,x=m-P.clientX*.013,g.setPointerCapture(P.pointerId))},g.onpointermove=P=>{P.pointerId===y&&(m=x+P.clientX*.013,C())},g.onpointerup=g.onlostpointercapture=g.onpointercancel=P=>{P.pointerId===y&&(y=void 0)},new ResizeObserver(C).observe(i),{stop:M,show(P){M(),v=P;const z=Lr[P.paint].hex;!_||p!==P.model?(_&&Oo(_.group),_=xf(P.model,z),p=P.model,d.add(_.group)):_.setColor(z),C(),E=requestAnimationFrame(b)}}}const pv={morning:"M2 17h20M5 21h14M6 17a6 6 0 1 1 12 0M12 7V2m-2 2 2-2 2 2M4 8l-2-2m18 2 2-2",day:"M7 12a5 5 0 1 1 10 0 5 5 0 1 1-10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1",sunset:"M2 17h20M6 21h12M6 17a6 6 0 1 1 12 0M12 2v6m-2-2 2 2 2-2M4 9 2 7m18 2 2-2",night:"M21 15A10 10 0 0 1 9 3a9.5 9.5 0 1 0 12 12ZM18 3v6m-3-3h6",clear:"M7 12a5 5 0 1 1 10 0 5 5 0 1 1-10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1",fog:"M4 6h14M2 10h9m4 0h7M5 14h15M2 18h5m4 0h7",rain:"M6 15a4 4 0 1 1 0-8 6 6 0 0 1 11.5 1 3.5 3.5 0 0 1 1 7M9 14l-2 6m7-6-2 6m6-3-1 4",snow:"M12 1v22M2 6l20 12M2 18 22 6M9 3l3 3 3-3M9 21l3-3 3 3M2 10l4-2-1-4m17 10-4 2 1 4M2 14l4 2-1 4M22 10l-4-2 1-4"};function mv(i){let t,e={...zn};function n(h,u,f,d){const g=Object.keys(u).map(_=>{const p=document.createElement("button");p.dataset.option=_;const m=pv[_];return p.innerHTML=(d?'<svg viewBox="0 0 24 24"><path d="'+m+'"/></svg>':"")+u[_],p.onclick=()=>{f(_),c()},He(h).append(p),p});return _=>g.forEach(p=>p.setAttribute("aria-pressed",String(p.dataset.option===_)))}const s=n("times",Zo,h=>e.time=h,!0),r=n("weathers",Ko,h=>e.weather=h,!0),o=n("models",{coupe:"쿠페",hatch:"해치백",sedan:"세단",suv:"SUV"},h=>e.model=h,!1),a=Lr.map(({name:h,hex:u},f)=>{const d=document.createElement("button");return d.title=h,d.setAttribute("aria-label",h),d.style.setProperty("--paint","#"+u.toString(16).padStart(6,"0")),d.onclick=()=>{e.paint=f,c()},He("paints").append(d),d});function c(){s(e.time),r(e.weather),o(e.model),a.forEach((u,f)=>u.setAttribute("aria-pressed",String(f===e.paint)));const h=Ai[e.model];He("handling").textContent=h.note+"  ·  "+h.top+" km/h",He("paint-name").textContent=Lr[e.paint].name,He("car-caption").textContent=h.name+"   /   "+Zo[e.time]+" · "+Ko[e.weather];try{t??=dv(),t.show(e)}catch(u){console.warn(u),He("preview-hint").textContent="3D 미리보기를 열 수 없습니다"}}function l(h){He("car-panel").hidden=!h,He("weather-panel").hidden=h,He("car-tab").setAttribute("aria-pressed",String(h)),He("weather-tab").setAttribute("aria-pressed",String(!h))}return He("car-tab").onclick=()=>l(!0),He("weather-tab").onclick=()=>l(!1),He("save-trip").onclick=()=>i(e),{open(h,u,f){e={...h},He("save-trip").textContent=f?"적용하고 계속 주행":"선택 완료",l(u),c(),He(u?"car-tab":"weather-tab").focus({preventScroll:!0})},close(){t?.stop()}}}const vu=new Map([["ArrowUp","up"],["ArrowDown","down"],["ArrowLeft","left"],["ArrowRight","right"]]);function gv(i,t,e){const n={up:!1,down:!1,left:!1,right:!1};let s,r=0,o=0;t.onpointerdown=g=>{!e()||s!==void 0||g.button!==0||(s=g.pointerId,r=g.clientX,t.setPointerCapture(g.pointerId))},t.onpointermove=g=>{s===g.pointerId&&(o=Math.max(-1.42,Math.min(1.42,(g.clientX-r)*3/Math.min(t.clientWidth,900))))};function a(){s=void 0,o=0}t.onlostpointercapture=t.onpointerup=t.onpointercancel=g=>{s===g.pointerId&&a()};const c=new Set,l=new Map,h=Array.from(i.querySelectorAll("[data-control]")),u=g=>g.dataset.control;function f(){const g=new Set([...c,...l.values()]);for(const _ of h){const p=u(_);n[p]=g.has(p),_.classList.toggle("held",n[p])}}function d(){a(),c.clear(),l.clear(),f()}window.addEventListener("keydown",g=>{const _=vu.get(g.key);!_||g.metaKey||g.altKey||g.ctrlKey||!e()||(g.preventDefault(),g.repeat||(c.add(_),f()))}),window.addEventListener("keyup",g=>{const _=vu.get(g.key);_&&c.delete(_)&&f()}),i.addEventListener("contextmenu",g=>g.preventDefault());for(const g of h)g.onpointerdown=_=>{!e()||_.button!==0||(_.preventDefault(),g.setPointerCapture(_.pointerId),l.set(_.pointerId,u(g)),f())},g.onpointermove=_=>{if(!e()||!l.has(_.pointerId)||!g.hasPointerCapture(_.pointerId))return;const p=h.find(y=>{if(y.parentElement!==g.parentElement)return!1;const x=y.getBoundingClientRect();return _.clientX>=x.left-5&&_.clientX<=x.right+5&&_.clientY>=x.top-12&&_.clientY<=x.bottom+12}),m=p?u(p):void 0;l.get(_.pointerId)!==m&&(l.set(_.pointerId,m),f())},g.onlostpointercapture=g.onpointerup=g.onpointercancel=_=>{l.delete(_.pointerId)&&f()};return{input:n,release:d,lookAngle:()=>o}}const wo=i=>document.getElementById(i);function _v(i){const t=uv(i),e=c=>{const l=t.map(f=>f[c]),h=Math.min(...l),u=Math.max(...l);return{center:(h+u)/2,size:u-h}},n=e(0),s=e(1),r=Math.min(191/n.size,231/s.size),o=([c,l])=>[120+(c-n.center)*r,140+(l-s.center)*r].join(" "),a="M"+t.map(o).join(" L")+" Z";return`
    <defs>
      <pattern width="16" height="16" patternUnits="userSpaceOnUse" id="grid">
        <path d="M16 0H0V16" stroke="#a0d2ed" stroke-width=".5" opacity=".18"/>
      </pattern>
      <linearGradient id="lake" x1="0" y1="0" x2=".4" y2="1">
        <stop stop-color="${i==="spa"?"#2b625a":i==="west"?"#494d79":"#215376"}"/><stop offset="1" stop-color="#102937"/>
      </linearGradient>
    </defs>
    <rect width="240" height="280" fill="url(#grid)" stroke="none"/>
    <path d="${a}" stroke="#6bd7f520" stroke-width="12" fill="url(#lake)"/>
    <path d="${a}" stroke="#87e7ff" stroke-width="2.2"/>
    <g class="map-label"><text x="120" y="139">${Hn[i][0]}</text>
    <path d="${i==="west"?"M104 155v-9h7v9h3v-12h8v12h3v-7h7v7":i==="spa"?"M100 155l9-10 9 10 10-14 12 14":"M104 149q4 -4 8 0t8 0t8 0t8 0m-32 5q4 -4 8 0t8 0t8 0t8 0"}" stroke="#6dd7ff88" stroke-width="1.4"/></g>
    `+Fr[i].map(({start:c},l)=>`<g class="marker" transform="translate(${o(t[c/10])})">
      <circle r="20" fill="transparent" stroke="none"/><circle r="10.5" stroke-width="1.5"/>
      <text y="4">${l+1}</text></g>`).join("")}function vv(i){const t=wo("path-map"),e=wo("stops");let n="lake",s=0;const r=Object.keys(Hn).map(a=>{const c=document.createElement("button");return c.dataset.course=a,c.innerHTML=`<b>${Hn[a][0]}</b><small>${Hn[a][1]}</small>`,c.onclick=()=>o(a),wo("routes").append(c),c});function o(a){r.forEach(f=>f.setAttribute("aria-pressed",String(a===f.dataset.course))),wo("route-caption").textContent=Hn[a][2].toUpperCase(),t.innerHTML=_v(a);const c=Array.from(t.querySelectorAll(".marker"));e.replaceChildren();const l=n===a?s:0,h=Fr[a].map((f,d)=>{const g=document.createElement("button");return g.innerHTML=`<span>0${d+1}</span><b>${f.name}</b><small>${f.detail}</small>`,g.onclick=c[d].onclick=()=>i(a,d),g.onfocus=g.onmouseenter=c[d].onmouseenter=()=>u(d),g.setAttribute("aria-current",String(n===a&&d===s)),e.append(g),g});function u(f){h.forEach((d,g)=>{d.classList.toggle("highlight",g===f),c[g].classList.toggle("highlight",g===f)})}u(l)}return(a,c)=>{n=a,s=c,o(n),r.find(l=>l.dataset.course===n)?.focus({preventScroll:!0})}}const ks=i=>document.getElementById(i),Et=ks("map").getContext("2d"),er=Et.canvas.width/2,Ms=[];function xv(i){const{position:t,forward:e,right:n}=_e(i.distance);Et.clearRect(0,0,420,420),Et.save(),Et.translate(er,260),Et.rotate(-i.yaw),Ms.length=0;for(let a=-280;a<=450;a+=6){const c=i.distance+a,l=_e(c).position.sub(t),h=jo(c),u=zt==="spa"?h>1&&h<6?245:34:zt==="river"?h===4?19:41:h===3?19:h===2||h===4?245:46+13*Math.sin(c/28);Ms.push({x:l.dot(n)-i.offset,y:-l.dot(e),coast:u})}if(zt==="west"){Et.lineWidth=8,Et.strokeStyle="#9ec4da4d",Et.beginPath();for(const a of pa){const c=_e(a),l=c.position.sub(t);if(!(l.length()>320))for(const h of[-1,1]){const u=l.dot(n)-i.offset+h*270*c.right.dot(n),f=-l.dot(e)-h*270*c.right.dot(e);h<0?Et.moveTo(u,f):Et.lineTo(u,f)}}Et.stroke();for(const a of[-1,1]){Et.beginPath();for(const c of Ms)Et.lineTo(c.x+a*93,c.y);Et.stroke()}}else{Et.beginPath();for(const a of Ms)Et.lineTo(a.x-a.coast,a.y);Et.lineTo(-650,-650),Et.lineTo(-650,650),Et.closePath(),Et.fillStyle="#1c637c99",Et.fill(),Et.lineWidth=2,Et.strokeStyle="#6eeaff59",Et.stroke();for(let a=0;a<5;a++){Et.beginPath();for(const c of Ms)Et.lineTo(c.x+27+a*37+8*Math.cos(c.y/42+a),c.y);Et.strokeStyle="rgba(184,213,218,.17)",Et.stroke()}}Et.beginPath();for(const a of Ms)Et.lineTo(a.x,a.y);Et.shadowColor="#0fb5ed",Et.shadowBlur=9,Et.strokeStyle="#060e1d",Et.lineWidth=24,Et.stroke(),Et.shadowBlur=0,Et.strokeStyle="#87e7ff",Et.lineWidth=12,Et.stroke();const s=(jo(i.distance)+1)%Nn.length,r=Nn[s].start,o=(r-i.distance%Ue+Ue)%Ue;if(o<290&&o>40){const a=_e(r).position.sub(t);Et.translate(a.dot(n)-i.offset,-a.dot(e)),Et.rotate(i.yaw),Et.globalAlpha=Math.min(1,(o-40)/35),Et.beginPath(),Et.arc(0,0,31,0,Math.PI*2),Et.fillStyle="#ffbf29",Et.fill(),Et.lineWidth=5,Et.strokeStyle="#111a2b",Et.stroke(),Et.font="800 42px Barlow,sans-serif",Et.textAlign="center",Et.fillStyle="#111a2b",Et.fillText(String(s+1),0,15)}Et.restore(),Et.lineWidth=1,Et.strokeStyle="#caedff22",Et.beginPath();for(let a=0;a<=420;a+=60)Et.moveTo(0,a),Et.lineTo(420,a),Et.moveTo(a,0),Et.lineTo(a,420);Et.stroke(),Et.beginPath(),Et.moveTo(er,226),Et.lineTo(er+25,289),Et.lineTo(er,278),Et.lineTo(er-25,289),Et.closePath(),Et.strokeStyle="#182031",Et.lineWidth=8,Et.stroke(),Et.fillStyle="#fff",Et.fill()}for(let i=0;i<=56;i++){const t=i%4===0,e=document.createElementNS("http://www.w3.org/2000/svg","path");if(e.setAttribute("transform","rotate("+(140+i*(260/56))+" 120 120)"),e.setAttribute("d","M217 120h-"+(t?10:4)),e.setAttribute("stroke",i>48?"#ff745c":t?"#fff":"#ffffff88"),e.setAttribute("stroke-width",t?"2.5":"1"),ks("ticks").append(e),i%8===0){const n=(140+i*260/56)*Math.PI/180,s=document.createElementNS("http://www.w3.org/2000/svg","text");s.textContent=String(i/8),s.setAttribute("x",String(120+78*Math.cos(n))),s.setAttribute("y",String(124+78*Math.sin(n))),ks("ticks").append(s)}}function To(i,t){const e=ks(i);e.textContent!==t&&(e.textContent=t)}function kl(i){To("speed",String(Math.round(Math.abs(i.speed)*3.6))),To("gear",i.gear<0?"R":i.gear?String(i.gear):"N"),To("section",Nn[jo(i.distance)].name),To("distance",(i.odometer/1e3).toFixed(2)),ks("revs").style.strokeDasharray=260*i.rpm/7e3+" 360",ks("hint").style.opacity=i.odometer>55?"0":"1",xv(i)}const ar=()=>Math.random()*2-1;function Mv(i){const t=i.sampleRate,e=i.createBuffer(1,t*2,t),n=e.getChannelData(0),s=[1,.85,.32,.98,.4,.32,.88,.39];for(let r=0;r<320;r++){const o=Math.round(t*(r/160+.00115*(1+ar()))),a=s[r%8]*(1+ar()*.23),c=112+13*ar();for(let l=0;l<t*.019;l++){const h=l/t,u=Math.sin(2*Math.PI*c*h)+.34*Math.sin(2*Math.PI*262*h);n[(o+l)%n.length]+=a*Math.exp(-245*h)*(u+ar()*.34)}}return e}function yv(i){const t=new GainNode(i,{gain:0}),e=new GainNode(i),n=new DynamicsCompressorNode(i,{threshold:-12,knee:6,ratio:5});e.connect(n).connect(t).connect(i.destination);const s=new AudioBufferSourceNode(i,{buffer:Mv(i),loop:!0,playbackRate:900/2400}),r=new BiquadFilterNode(i,{type:"lowpass",frequency:470,Q:-3}),o=new GainNode(i,{gain:.22});s.connect(new BiquadFilterNode(i,{type:"highpass",frequency:32})).connect(r).connect(o).connect(e),s.start();const a=i.createBuffer(2,i.sampleRate*3,i.sampleRate);for(let m=0;m<2;m++){const y=a.getChannelData(m);for(let x=0;x<y.length;x++)y[x]=ar()}const c=(m,y)=>{const x=new AudioBufferSourceNode(i,{buffer:a,loop:!0}),v=new BiquadFilterNode(i,{type:"bandpass",frequency:m,Q:y}),E=new GainNode(i,{gain:0});return x.connect(v).connect(E).connect(e),x.start(0,Math.random()*a.duration),{level:E.gain,frequency:v.frequency}},l=c(390,.65),h=c(250,.55),u=c(1050,1.2),f=c(2900,.4),d=c(160,.7),g=new GainNode(i,{gain:0}),_=new DelayNode(i,{delayTime:.104}),p=new BiquadFilterNode(i,{type:"lowpass",frequency:1350});return e.connect(g).connect(_).connect(p),p.connect(n),p.connect(new GainNode(i,{gain:.46})).connect(_),{ctx:i,master:t,engine:s,exhaust:r,motor:o,wind:h,tyre:u,rain:f,thud:d,passing:l,send:g}}class Sv{mix;playing=!1;level=.5;previousSpeed=0;prepare(){if(!(typeof AudioContext>"u"))try{this.mix??=yv(new AudioContext);const{ctx:t}=this.mix;t.state!=="running"&&t.resume().catch(()=>{})}catch{this.playing=!1}}start(){this.prepare(),this.previousSpeed=0,this.playing=!0,this.volume(this.level)}volume(t){if(this.level=Math.max(0,Math.min(1,t)),!this.mix)return;const{master:e,ctx:n}=this.mix;e.gain.setTargetAtTime(this.playing?this.level:0,n.currentTime,.025)}pause(){this.playing=!1,this.volume(this.level)}update(t,e,n="clear"){if(!this.mix||!this.playing)return;const{ctx:s,engine:r,exhaust:o,motor:a,wind:c,tyre:l,rain:h,thud:u,passing:f,send:d}=this.mix,g=s.currentTime,_=Math.abs(t.speed),p=_/50,m=e&&!t.braking?1:0,y=t.braking?1:Math.abs(t.steer)*.65;r.playbackRate.setTargetAtTime(Ai[t.model].voice*t.rpm/2400,g,.036),o.frequency.setTargetAtTime(340+245*m+t.rpm*.028,g,.06),a.gain.setTargetAtTime(.19+.14*m,g,.055),h.level.setTargetAtTime(n==="rain"&&!rl(t.distance)?.1+p*.07:0,g,.14),f.level.setTargetAtTime((.19+p*.16)*t.traffic.passing,g,.05),c.level.setTargetAtTime(.045*m+.3*p**2,g,.12),c.frequency.setTargetAtTime(145+185*p,g,.15),l.level.setTargetAtTime(p*(.06+.19*y),g,.06),l.frequency.setTargetAtTime(740+790*y,g,.05),d.gain.setTargetAtTime(rl(t.distance)?.48:0,g,.09),Math.abs(t.offset)>3.1&&_<this.previousSpeed*.8&&_>1&&(u.level.cancelScheduledValues(g),u.level.setTargetAtTime(.8+p,g,.004),u.level.setTargetAtTime(0,g+.012,.06)),this.previousSpeed=_}}const Ln=[-1,1],ye=1053723,Ye=11385030,Qo=1780027,Ge=16777215,bv=["sedan","hatch","suv","van","bus","truck","taxi"];let ys;function oc(){if(ys)return ys;const i=document.createElement("canvas").getContext("2d");i.canvas.width=512,i.canvas.height=512,i.fillStyle="#fff",i.fillRect(0,0,512,512),i.textAlign="center",i.textBaseline="middle";const t=(n,s,r,o,a=44)=>{const c=n%2*256,l=Math.floor(n/2)*64;i.fillStyle=s,i.fillRect(c,l,256,64),i.fillStyle=r,i.font="900 "+a+'px "Pretendard Variable", "Noto Sans CJK KR", sans-serif',i.fillText(o,c+128,l+33,218)};["32가 4178","14마 2315","56하 8312","87러 5398","충북 70자 1088","충북 82아 4253","충북 31바 1482"].forEach((n,s)=>{t(s,s<4?"#f2f1e7":"#ffbc2c","#1c2635",n),s<4&&(i.fillStyle="#214984",i.fillRect(s%2*256,Math.floor(s/2)*64,13,64))}),t(7,"#13191f","#ffbb37","88  서충주",47),t(8,"#064269","#ffffff","충주 ↔ 서충주",39),t(9,"#fff8e4","#bd302b","충 주 사 과",44),t(10,"#ffd03a","#151721","TAXI",52),t(11,"#11445b","#fffde9","충주 시내버스",37),i.save(),i.scale(4,1);const e=i.createRadialGradient(32,416,0,32,416,30);return e.addColorStop(0,"#ffffff"),e.addColorStop(.18,"#ffffff85"),e.addColorStop(.45,"#ffffff30"),e.addColorStop(1,"#ffffff00"),i.clearRect(0,384,64,64),i.fillStyle=e,i.fillRect(0,384,64,64),i.restore(),ys=new pn(i.canvas),ys.colorSpace=Ae,ys.anisotropy=4,ys}let cr=class{position=[];indices=[];color=[];uv=[];quad(t,e,n,s,r=Ge,o=r,a=-1){const c=this.position.length/3;this.position.push(...t,...e,...n,...s),this.indices.push(c,c+1,c+2,c,c+2,c+3);const l=new Ct(r),h=o===r?l:new Ct(o);if(this.color.push(l.r,l.g,l.b,l.r,l.g,l.b,h.r,h.g,h.b,h.r,h.g,h.b),a<0)for(let u=0;u<4;u++)this.uv.push(.75,.06);else{const u=a%2*.5,f=1-Math.floor(a/2)*.125;this.uv.push(u+.006,f-.119,u+.494,f-.119,u+.494,f-.006,u+.006,f-.006)}}end(t,e,n,s,r,o=Ge,a=-1){const c=Math.sign(n)*s/2;this.quad([t-c,e-r/2,n],[t+c,e-r/2,n],[t+c,e+r/2,n],[t-c,e+r/2,n],o,o,a)}side(t,e,n,s,r,o=Ge,a=-1){const c=Math.sign(t)*s/2;this.quad([t,e-r/2,n+c],[t,e-r/2,n-c],[t,e+r/2,n-c],[t,e+r/2,n+c],o,o,a)}box(t,e,n,s,r,o,a=Ge){const c=l=>[[t-s/2,l,n-o/2],[t+s/2,l,n-o/2],[t+s/2,l,n+o/2],[t-s/2,l,n+o/2]];this.join(c(e-r/2),c(e+r/2),a),this.quad(...c(e+r/2),a),this.quad(...c(e-r/2),a)}join(t,e,n=Ge,s=n){for(let r=0;r<t.length;r++){const o=(r+1)%t.length;this.quad(t[r],t[o],e[o],e[r],n,s)}}geometry(){const t=new he;return t.setAttribute("position",new Bt(this.position,3)),t.setAttribute("color",new Bt(this.color,3)),t.setAttribute("uv",new Bt(this.uv,2)),t.setIndex(this.indices),t.computeVertexNormals(),t}};class Ev{paint=new cr;detail=new cr;headlights=new cr;tails=new cr;wheels(t,e,n,s){const r=this.detail;for(const o of Ln)for(const a of[n,s]){const c=(l,h,u)=>{const f=l*Math.PI/8;return[o*(t+u),e+Math.sin(f)*e*h,a+Math.cos(f)*e*h]};for(let l=0;l<16;l++){const h=(u,f,d,g,_)=>{r.quad(c(l,u,f),c(l+1,u,f),c(l+1,d,g),c(l,d,g),_)};l<8&&(h(1.02,.019,1.109,.019,1251100),h(1.109,.019,1.176,.009,3422790)),h(1,-.185,1,.016,1052693),h(1,.016,.88,.043,1513502),h(.88,.043,.66,.043,ye),h(.66,.043,.59,.048,Ye),h(.59,.048,.2,.05,l%2?3356999:9410979),h(.2,.05,0,.05,4475995)}}}plate(t,e,n){this.detail.end(0,e,n,.525,.135,Ge,bv.indexOf(t))}mirrors(t,e,n){for(const s of Ln)this.detail.box(s*t,e-.045,n,.21,.055,.067,ye),this.paint.box(s*(t+.107),e,n,.17,.119,.117),this.detail.end(s*(t+.107),e,n+.061,.14,.084,Qo)}}function wv(i,t){const{paint:e,detail:n,headlights:s,tails:r}=i,o=t==="van",a=t==="suv",c=t==="sedan"||t==="taxi",l=o?.972:a?.95:t==="hatch"?.861:.9,h=o?2.47:2.22,u=o?1.08:a?1.03:c?.882:.93,f=o?1.985:a?1.76:c?1.458:1.538,d=o?.378:a?.39:.334,g=(O,$,k,H)=>[[-$+H,O,-k],[$-H,O,-k],[$,O,-k+H],[$,O,k-H],[$-H,O,k],[-$+H,O,k],[-$,O,k-H],[-$,O,-k+H]],_=g(.19,l-.08,h-.055,.125),p=g(.31,l-.014,h,.13),m=g(u-.105,l,h,.134),y=g(u,l-.057,h-.09,.174);n.join(_,p,a||o?ye:3158331),e.join(p,m,12171968,Ge),e.join(m,y),e.quad(y[0],y[1],y[2],y[7]),e.quad(y[2],y[3],y[6],y[7]),e.quad(y[3],y[4],y[5],y[6]);const x=o?-1.96:a?-1.27:-1.12,v=o?-1.37:-.44,E=o?2.22:a?1.76:c?.888:1.65,w=o?2.37:c?1.71:2.07,A=l-.105,C=l-(o?.179:.253),b=(O,$,k,H)=>[[-$,O,k],[$,O,k],[$,O,H],[-$,O,H]],M=b(u,A,x,w),P=b(f-.058,C,v,E),z=b(f,C-.09,v+.087,E-.089);n.join(M,P,1120545,4545139);for(const O of Ln){const $=O<0?x:w,k=O<0?v:E,H=(J,G)=>[J*ie.lerp(A,C,G),ie.lerp(u,f-.058,G),ie.lerp($,k,G)+O*.011];for(const J of Ln)e.quad(H(J,0),H(J*.919,0),H(J*.919,1),H(J,1));if(n.quad(H(-.92,.879),H(.92,.879),H(.92,1),H(-.92,1),1384753,1120547),n.quad(H(-.92,0),H(.92,0),H(.92,.066),H(-.92,.066),ye),O>0){const G=ie.lerp($,k,.086)+.019;r.end(0,ie.lerp(u,f-.058,.086),G,.339,.024)}}e.join(P,z),e.quad(z[0],z[1],z[2],z[3]);for(const O of Ln){const $=O*(l+.004),k=c?.229:.05,H=(st,Pt,Rt,Wt)=>{(Wt===Ge?e:n).quad([O*(A+.008),u,st],[O*(A+.008),u,st+Rt],[O*(C+.008),f-.05,Pt+Rt],[O*(C+.008),f-.05,Pt],Wt)};H(x,v,.064,Ge),H(k,k+.055,.1,ye),H(w-(c?.195:.15),E-.15,.15,Ge),c||H(E-.42,E-.41,.083,ye),n.box(O*A,u+.013,(w+x)/2,.03,.024,w-x,a?Ye:ye),n.side($,u-.175,k,.018,u-.42,4475223);for(const st of[k-.22,c?1.08:1.28])n.side($,u-.175,st,.182,.039,Ye);n.side($,.34,0,2,.041,a?Ye:3554632),(a||o)&&n.box(O*(C-.08),f+.024,(v+E)/2,.056,.054,E-v-.12,3619911);const J=u-.211;n.side($,.29,0,1.83,.095,ye);const G=O*(l-.328);n.end(G,J,-h-.01,.39,.136,ye),s.end(G,J+.017,-h-.015,.36,.066,15529727),s.end(G+O*.166,J-.021,-h-.018,.026,.085),n.end(O*(l-.245),.417,-h-.012,.17,.113,ye),s.end(O*(l-.245),.417,-h-.015,.111,.035);const dt=u-.207,at=O*(l-.309);n.end(at,dt,h+.008,.35,.162,3610655),r.end(at,dt+.024,h+.013,.327,.069),r.end(at+O*.13,dt-.023,h+.014,.052,a?.17:.094),n.end(O*(l-.231),.334,h+.01,.16,.033,15415086),c||r.side($,dt-.039,h-.228,.132,.19);for(const st of Ln){const Pt=st>0?r:s,Rt=st>0?dt+.024:J+.017,Wt=(qt,it)=>[O*(l-.13+qt*.134),it,st*(h+.004-.134*qt)];Pt.quad(Wt(0,Rt-.025),Wt(1,Rt-.025),Wt(1,Rt+.025),Wt(0,Rt+.025))}c&&(n.end(O*.535,.251,h-.022,.182,.071,Ye),n.end(O*.535,.246,h-.017,.155,.042,ye))}c||e.box(0,f-.048,E+.02,C*2+.075,.071,.153),n.end(0,.5,-h-.006,.934,.305,ye),n.end(0,.479,h+.012,.574,.179,3620167),n.end(0,.34,h+.013,.986,.019,a?Ye:ye);for(let O=0;O<4;O++)n.end(0,.379+.085*O,-h-.011,.871,.017,6582916);if(c?r.end(0,u-.18,h+.012,1.11,.025):n.end(0,u-.24,h+.013,.641,.038,Ye),i.plate(t,.512,-h-.02),i.plate(t,.479,h+.017),i.mirrors(l,u+.07,x+.23),i.wheels(l,d,o?-1.6:-1.375,o?1.604:1.4),t==="taxi"){n.box(0,f+.082,.11,.546,.156,.242,16759338);for(const O of Ln)s.end(0,f+.082,.11+O*.124,.496,.126,Ge,10),n.side(O*(l+.009),u-.314,0,1.91,.074,16756248)}}function Tv(i){const{paint:t,detail:e,headlights:n,tails:s}=i,r=1.107;e.box(0,1.68,0,2.214,2.855,8.94,14411757),t.box(0,.783,0,2.221,.997,8.948),e.box(0,3.182,.51,1.67,.18,4.84,Ye),e.end(0,2.108,-4.476,2.129,1.702,ye),e.end(0,1.964,-4.48,2.045,1.287,2373712),n.end(0,2.773,-4.484,1.788,.343,Ge,7),e.end(0,2.31,4.477,2.048,1.194,Qo),s.end(0,2.989,4.477,.82,.045),n.end(0,2.383,4.481,1.465,.391,Ge,7);for(const o of Ln){const a=o*(r+.01);for(let c=0;c<7;c++){const l=-3.744+1.248*c,h=o===1&&(c===0||c===3);e.side(a,h?1.61:2.121,l,1.236,h?2.47:1.36,ye),e.side(a+.004*o,2.121,l,1.151,1.161,1847628),h?(e.side(a+.005*o,.964,l,1.133,.974,Qo),e.side(a+.008*o,1.61,l,.098,2.47,ye)):e.side(a+.008*o,2.478,l,1.158,.025,6716564)}e.side(a,1.318,-1.87,2.46,.116,1090213),e.side(a,1.318,2.492,3.69,.116,1090213),e.side(a,1.05,-1.859,2.3,.439,Ge,8),e.side(a,1.05,2.387,2.197,.439,Ge,11),e.box(o*.936,.766,-4.478,.29,.391,.04,ye),n.end(o*.936,.793,-4.5,.254,.165),n.end(o*.936,.646,-4.5,.254,.038),e.end(o*.975,.85,4.479,.2,.847,ye),s.end(o*.975,.954,4.487,.122,.561),e.box(o*1.108,2.264,-4.176,.123,.473,.228,ye);for(const c of[-4.18,-1.195,1.716,4.18])n.side(a+.005*o,.488,c,.128,.062,16747031)}for(let o=0;o<6;o++)e.end(0,.886+o*.107,4.477,1.508,.062,3751495);e.end(0,.712,-4.478,1.261,.15,Ye),e.end(0,1.244,-4.485,2.084,.042,Ye);for(const o of[-.45,.45])e.quad([o-.42,1.428,-4.49],[o-.417,1.394,-4.49],[o+.347,1.51,-4.49],[o+.35,1.544,-4.49],ye);e.end(0,.294,4.482,2.209,.088,3619906),e.end(0,.294,-4.482,2.209,.088,3619906),i.plate("bus",.444,4.484),i.plate("bus",.514,-4.482),i.wheels(r,.46,-2.802,2.509)}function Av(i){const{paint:t,detail:e,headlights:n,tails:s}=i;t.box(0,1.3,-2.11,1.925,2.005,2.111),e.box(0,.461,.476,1.637,.387,5.149,ye),e.box(0,1.923,1.112,2.168,2.287,4.071,15264492),e.quad([-.928,1.351,-3.169],[.928,1.351,-3.169],[.928,2.18,-3.169],[-.928,2.18,-3.169],1517363,4610158);for(const r of Ln){const o=.875*r;t.quad([o,2.292,-2.78],[o,2.292,-1.071],[o,3.015,-1.071],[o,2.671,-2.287])}t.quad([-.875,2.292,-2.78],[.875,2.292,-2.78],[.875,2.671,-2.287],[-.875,2.671,-2.287]),t.quad([-.875,2.671,-2.287],[.875,2.671,-2.287],[.875,3.015,-1.071],[-.875,3.015,-1.071]),e.end(0,.786,-3.174,1.179,.4,ye);for(let r=0;r<3;r++)e.end(0,.655+r*.121,-3.178,1.122,.032,Ye);e.box(0,.411,-3.106,1.972,.29,.149,Ye),e.end(0,1.94,3.152,2.13,2.104,Ye);for(const r of Ln){e.side(r*.969,1.774,-2.192,1.76,.789,Qo),e.side(r*.97,1.187,-1.556,.233,.057,ye),e.end(r*.777,.799,-3.179,.331,.261,ye),n.end(r*.777,.841,-3.185,.268,.135),e.end(r*.524,1.953,3.157,.98,2.03,14213351),e.box(r*.268,1.925,3.173,.049,2.109,.046,5265767);for(const o of[1.11,1.875,2.678])e.end(r*.979,o,3.166,.147,.081,5858161),e.side(r*1.091,o,2.974,.295,.076,Ye);e.end(r*.524,1.017,3.165,.88,.082,14040358),e.end(r*.706,.579,3.159,.641,.204,ye),s.end(r*.706,.579,3.167,.512,.122);for(const o of[-.881,3.096])e.side(r*1.089,1.921,o,.081,2.279,Ye);for(const o of[.834,3.023])e.side(r*1.087,o,1.116,4.038,.079,Ye);e.side(r*1.088,1.935,1.116,2.968,.769,Ge,9),e.side(r*1.09,1.372,1.116,3.945,.11,4426592),e.side(r*1.088,1.247,1.116,3.945,.066,13971751)}e.end(0,2.424,3.197,1.742,.385,Ge,9),i.mirrors(.97,1.83,-2.921),i.plate("truck",.447,-3.192),i.plate("truck",.561,3.168),i.wheels(1.056,.411,-2.246,1.899)}function Rv(i){const t=new Ev;i==="bus"?Tv(t):i==="truck"?Av(t):wv(t,i);const e=i==="bus"?9:i==="truck"?6.4:i==="van"?5:4.5,n=new cr,s=e/2+.032,r=i==="bus"||i==="truck",o=i==="bus"?.936:r?.777:.6,a=r||i==="suv"||i==="van"?.81:.69;for(const u of Ln){n.end(u*o,a,-s,1.68,1.42,16774364,12),n.end(u*o,.83,s,1.17,1.02,12326411,12);const f=u*o;n.quad([f-1.5,.033,-s],[f+1.5,.033,-s],[f+2.1,.037,-s-9],[f-2.1,.037,-s-9],7630162,5328710,12)}const c=new Oe(i==="bus"||i==="truck"?2.32:2.06,e,6,8);c.rotateX(-Math.PI/2),c.translate(0,.022,0);const l=[],h=c.getAttribute("uv");for(let u=0;u<h.count;u++){const f=Math.min(1,(.5-Math.abs(h.getX(u)-.5))*5,(.5-Math.abs(h.getY(u)-.5))*6);l.push(0,0,0,.72*f)}return c.setAttribute("color",new Bt(l,4)),{paint:t.paint.geometry(),trim:t.detail.geometry(),front:t.headlights.geometry(),rear:t.tails.geometry(),shadow:c,halos:n.geometry()}}const xu=new Map;function Cv(i,t){const e=xu.get(i)??Rv(i);xu.set(i,e);const n=new me;n.name="traffic-"+i;const s={side:Ie,vertexColors:!0},r=new $t(e.paint,new Cr({...s,color:t,specular:9343129,shininess:62})),o=new $t(e.trim,new Cr({...s,map:oc(),specular:3619396,shininess:41}));r.castShadow=o.castShadow=!0;const a=new Ce({...s,map:oc()}),c=new Ce(s),l=new Ce({vertexColors:!0,transparent:!0,depthWrite:!1}),h=new $t(e.halos,new Ce({map:oc(),vertexColors:!0,opacity:.65,transparent:!0,fog:!1,depthWrite:!1,blending:vr}));n.add(h,r,o,new $t(e.front,a),new $t(e.rear,c),new $t(e.shadow,l));function u(f,d,g=!0){h.visible=f&&g,a.color.setHex(f?16775911:14212321),c.color.setHex(d?16726568:f?15603992:11147035)}return u(!1,!1),{group:n,update:u}}function Pv(i){const t=new Map,e=new N(0,1,0),n=new se;return(s,r,o)=>{const a=s.traffic;a.advance(s.distance,s.offset,zt,0);for(const c of t.values())for(const{group:l}of c)l.visible=!1;for(const c of a.vehicles){if(c.gap<-90||c.gap>485)continue;const l=c.kind+c.color,h=t.get(l)??[];let u=h.find(p=>!p.group.visible);u||(u=Cv(c.kind,c.color),h.push(u),t.set(l,h),i.add(u.group));const{group:f}=u,{position:d,forward:g,right:_}=_e(c.distance);f.visible=!0,f.position.copy(d).addScaledVector(_,c.offset),f.position.y+=.01,f.quaternion.setFromRotationMatrix(n.lookAt(d,g.multiplyScalar(c.direction).applyAxisAngle(e,-c.yaw).add(d),e)),u.update(r==="night"||o!=="clear"||rl(c.distance),c.braking,Math.abs(c.gap)<125)}}}const ac=new N(0,1,0),Vl=[-1,1],vn=2048,Hi=16777215,Xi=14407627,ri=4804956,qi=9212046,Mu=3162965;function lr(i,t,e=0){const{position:n,forward:s,right:r}=_e(i);n.addScaledVector(r,t);const o=s.setY(0).normalize().negate().applyAxisAngle(ac,e);return r.applyAxisAngle(ac,e),(a,c,l)=>n.clone().addScaledVector(r,a).addScaledVector(o,l).addScaledVector(ac,c)}const Lv=[["서충주도서관","S E O C H U N G J U    L I B R A R Y","#153751","#fff5db"],["서충주국민체육센터","SPORTS   &   AQUATICS   CENTER","#204251","#fffefd"],["숲이랑 서점","BOOKS  ·  STATIONERY","#f4e6cd","#335052"],["원앙베이커리","B A K E R Y    &    C A F É","#663225","#fff3c9"],["열린약국","P H A R M A C Y","#f7f5df","#037653"],["늘봄꽃집","F L O W E R    S T U D I O","#435e52","#fffad7"],["고운식탁","한식  ㆍ  가정식  ㆍ  쌈밥","#ece1cc","#3a2620"],["온유커피","C O F F E E   R O A S T E R S","#223336","#f3eee3"],["우리동네 마트","신선식품  ㆍ  정육  ㆍ  과일","#085783","#fff4da"],["수선화 미용실","H A I R    S T U D I O","#e2bfb4","#402a25"],["우리들치과","DENTAL    CLINIC","#eff4ef","#13698e"],["한결공인중개사","아파트  ㆍ  상가  ㆍ  임대","#e89527","#241f1a"],["서충주 물류센터","C H U N G J U    L O G I S T I C S","#123f64","#fff3d6"],["첨단산업단지","INDUSTRIAL    COMPLEX","#f3f3ef","#205575"],["용전마을","Y O N G J E O N","#e2e1dc","#33445a"],["가온빌딩","G A O N   P L A Z A","#303437","#edc489"]];function Dv(){function i(h){const u=document.createElement("canvas").getContext("2d");return u.canvas.width=u.canvas.height=h,u.scale(h/vn,h/vn),u}const t=i(vn),e=i(vn/2);let n=584;const s=()=>ie.seededRandom(n++);function r(h,u,f,d,g,_){h.fillStyle=u,h.fillRect(f,d,g,_)}function o(h,u,f,d,g){r(t,h,u,f,d,g)}function a(h,u,f,d,g=!1,_=!1){const p=s(),m=t.createLinearGradient(h,u,h+f*.36,u+d);m.addColorStop(0,p>.62?"#879ea8":"#597485"),m.addColorStop(.64,p>.25?"#3c5669":"#253b4d"),m.addColorStop(1,"#26313c"),o("#192531",h-2,u-2,f+4,d+5),o(m,h,u,f,d),s()<.58&&r(e,["#ffc276","#f3bd91","#ffdeae","#ffd097","#d7ddde"][Math.floor(s()*5)],h,u,f,d);for(let y=0;y<7;y++)o("#14213853",h+f*y/7,u+d*(.52+s()*.3),f/7+1,d*.48);if(s()<.58&&!_&&o("#e6ded069",h,u,f,d*s()*.85),_){for(let y=0;y<3;y++){for(let x=0;x<12;x++)o(["#be9769","#a8523b","#e7e1d4","#b2b491"][Math.floor(s()*4)],h+x*f/12,u+d*(.52+y*.15),f/15,d*.1);o("#161f25",h,u+d*(.62+y*.15),f,4)}o("#2739486b",h,u,f,d),o("#ffecab",h+4,u+12,f-8,4),r(e,"#ffdaa0",h+4,u+12,f-8,4)}for(const y of[t,e]){const x=y===t?"#c1c0ba":"#000";if(r(y,x,h+f*.49,u,2,d),r(y,x,h,u+d*.68,f,1),g){r(y,y===t?"#1b2f4198":"#191517",h,u+d*.76,f,d*.24),r(y,x,h,u+d*.76,f,2);for(let v=1;v<7;v++)r(y,x,h+v*f/7,u+d*.76,1,d*.24)}}}o("#ffffff",0,0,vn,vn),r(e,"black",0,0,vn,vn);for(let h=0;h<4;h++){const u=h*512;o(["#c7c5bd","#dfded9","#d1c8bc","#adb6bf"][h],u,0,512,512);for(let f=0;f<8;f++){const d=f*64;o("#5f686c",u,d,512,2),o("#41434337",u,d+2,512,5);for(let g=0;g<6;g++){const _=u+85*g+2;if(h===3)a(_+3,d+5,80,54),o("#1d313c",_,d,3,64);else if(g===2||g===5){o(h===2?"#7f6555":"#9c9f9d",_+11,d,16,64),a(_+37,d+13,34,29),o("#dce0de",_+37,d+48,32,11);for(let p=0;p<4;p++)o("#64737c",_+39,d+49+p*2,28,1)}else a(_+5,d+8,75,48,!0),o("#fff8ef",_,d+56,84,3)}}}for(let h=0;h<4;h++){const u=h*512;if(o(["#b59c89","#d0c9bb","#2c4654","#adb7bd"][h],u,512,512,512),h<2){for(let f=0;f<3;f++){const d=512+f*107;o("#5c6368",u,d,512,5),o("#ffffff40",u,d+6,512,3);for(let g=0;g<5;g++)a(u+9+100*g,d+20,91,68)}for(let f=0;f<5;f++)a(u+6+f*101,857,94,155,!1,!0);o("#101b2570",u,845,512,47)}else if(h===2)for(let f=0;f<4;f++)for(let d=0;d<8;d++){const g=u+4+64*d,_=516+128*f;a(g,_,56,118),o("#f1b475",g+1,_+10,53,3)}else{for(let f=0;f<512;f+=8)o("#4e56622b",u+f,512,3,512);for(let f=530;f<=980;f+=80)o("#2a303145",u,f,512,2);o("#366080",u,563,512,25);for(let f=u+12;f<u+510;f+=63)a(f,627,49,52);for(let f=u+21;f<u+512;f+=164){o("#222b32",f,793,141,230),o("#7f8889",f+8,804,125,209);for(let d=0;d<19;d++)o("#272f3e",f+8,813+d*11,125,2);o("#29303a",f+25,850,94,22)}}}for(let h=0;h<53e3;h++)o(h%2?"#0d0a0911":"#ffffff14",s()*2048,s()*1024,1+s()*8,1+s()*3);function c(h,u,f,d,g,_){h.fillStyle=_,h.textAlign="center",h.font='800 74px "Pretendard Variable","Noto Sans CJK KR",sans-serif',h.fillText(d,u+256,f+81,460),h.font="600 20px sans-serif",h.fillText(g,u+256,f+111,460)}Lv.forEach(([h,u,f,d],g)=>{const _=g%4*512,p=1024+Math.floor(g/4)*128;o(f,_,p,512,128),c(t,_,p,h,u,d),r(e,f,_,p,512,128),c(e,_,p,h,u,d)});for(let h=0;h<8;h++){const u=h*256;o("#d4d1c8",u,1536,256,256),t.fillStyle=["#836852","#536479","#5e7874"][h%3],t.fillRect(u+28,1554,200,8),t.font='700 32px "Pretendard Variable",sans-serif',t.textAlign="center",t.fillText("서충주",u+128,1612),t.font="800 100px sans-serif",t.fillText(String(h+101),u+128,1724)}o("#ffedca",0,1792,512,256),r(e,"#fff1ce",0,1792,512,256);const l=h=>{const u=new pn(h.canvas);return u.colorSpace=Ae,u.anisotropy=4,u};return new Ne({map:l(t),emissiveMap:l(e),emissive:16777215,emissiveIntensity:.1,vertexColors:!0})}const Iv=[1650,1870,110,110],ta=[100,1870,110,110],si=i=>[i%4*512,Math.floor(i/4)*512,512,512],vi=i=>[i%4*512,1024+128*Math.floor(i/4),512,128],Uv=i=>[i%8*256,1536,256,256];class Nv{positions=[];colors=[];uv=[];indices=[];center;constructor(t){this.center=_e(t).position}face(t,e,n,s,r,o=Iv){const a=this.positions.length/3,c=new Ct(r);for(const m of[t,e,n,s])this.positions.push(m.x-this.center.x,m.y-this.center.y,m.z-this.center.z),this.colors.push(c.r,c.g,c.b);const[l,h,u,f]=o,d=(l+4)/vn,g=(l+u-4)/vn,_=1-(h+f-4)/vn,p=1-(h+4)/vn;this.uv.push(d,_,g,_,g,p,d,p),this.indices.push(a,a+1,a+2,a,a+2,a+3)}box(t,e,n,s,r,o,a,c,l,h){const u=e-r*.5,f=e+r*.5,d=n-o*.5,g=n+o*.5,_=s-a*.5,p=s+a*.5;this.face(t(u,d,p),t(f,d,p),t(f,g,p),t(u,g,p),l?Hi:c,l),this.face(t(f,d,_),t(u,d,_),t(u,g,_),t(f,g,_),l?Hi:c,l),this.face(t(f,d,p),t(f,d,_),t(f,g,_),t(f,g,p),h?Hi:c,h),this.face(t(u,d,_),t(u,d,p),t(u,g,p),t(u,g,_),h?Hi:c,h),this.face(t(u,g,p),t(f,g,p),t(f,g,_),t(u,g,_),c),d>.03&&this.face(t(u,d,_),t(f,d,_),t(f,d,p),t(u,d,p),c)}mount(t,e,n){if(!this.indices.length)return;const s=new he;s.setAttribute("position",new Bt(this.positions,3)),s.setAttribute("color",new Bt(this.colors,3)),s.setAttribute("uv",new Bt(this.uv,2)),s.setIndex(this.indices),s.computeVertexNormals();const r=new $t(s,e);r.castShadow=r.receiveShadow=!0;const o=new Ti;o.position.copy(this.center),o.addLevel(r,0),o.addLevel(new me,n,.06),t.add(o)}}function yu(i,t,e){const n=lr(t,e?-23:26,e?.11:-.05),s=e?22:28,r=e?39:50,o=r/2,a=e?1:-1,c=e?10378551:5214894;i.box(n,0,-.25,0,s+3,1.2,r+4,qi),i.box(n,0,5,0,s,9.6,r,Mu,si(6),si(6)),i.box(n,0,7.2,-5,s-1.4,14.5,r-10,Mu,si(6),si(6)),i.box(n,0,14.68,-5,s+.9,.62,r-8,Xi);for(let l=-s*.5+1;l<s*.5;l+=3.4)i.box(n,l,5.1,o+.19,.4,9.8,.49,Xi);for(let l=-o+1;l<o;l+=1.4)i.box(n,a*(s*.5+.05),7,l,.5,5.2,.32,c);for(let l=-o+1;l<o;l+=4.2)i.box(n,a*(s*.5+.1),2.1,l,.48,4.4,.39,qi);i.box(n,0,10,0,s+1,.49,r+1,15328474),i.box(n,0,4.6,o+.94,s+.4,.33,2.65,c),i.box(n,0,4.35,o+1.85,s-.1,.1,.18,Hi,ta),i.box(n,0,7.5,o+.55,s*.85,4.1,.45,ri,vi(e?0:1)),i.box(n,0,2.26,o+.75,5.9,4.12,.5,ri,si(6)),i.box(n,a*(s*.5+.5),4.52,0,1.6,.32,r+1,Xi),i.box(n,a*(s*.5+.68),7.25,0,.42,3.64,16,ri,void 0,vi(e?0:1));for(let l=0;l<3;l++)i.box(n,0,.25-l*.1,o+1+l*.45,10,.35,.9,qi);if(e)for(let l=0;l<28;l++){const h=4.3-Math.sin(l*.91)*.84,u=[c,14594391,2706779,6129557,7814950][l%5];i.box(n,-10+l*.75,10+h*.5,o-8.9,.65,h,.46,u)}else for(let l=0;l<13;l++){const h=l*2-12;i.box(n,h,14.8,-4,2.13,1+Math.sqrt(196-h*h)*.55,r-6,8427432)}}function Su(i,t,e,n,s=!1){const r=n?3:2,o=r*22,a=s?21:25,c=s?18:14,l=[9400919,4742512,7376014,6645112][e%4];i.box(t,0,.12,0,a+3,2.35,c+2,7173495);for(let u=0;u<r;u++){const f=si(s?3:(e+u)%3);i.box(t,0,12.1+u*22,0,a,22,c,Xi,f,s?f:void 0)}const h=o+1.1;if(!s)for(const u of Vl){for(const f of[-12.25,-4.6,3.75,11.98])i.box(t,f,h*.5,u*(c/2+.1),.63,h,.64,Xi);i.box(t,u*(a*.5+.1),h*.5,-4,.46,h,3.55,l),i.box(t,u*(a*.5+.1),h*.5,4,.33,h,1.2,15789280),i.box(t,u*(a*.5+.36),h*.74,.83,.12,5.8,5.6,qi,void 0,Uv(e))}i.box(t,0,h+.4,0,a+.7,.85,c+.7,15066334),i.box(t,-4,h+2.26,0,7.5,4.5,6.7,Xi),i.box(t,7,h+.93,0,5.4,2.6,5,10462890),i.box(t,-4,h+4.6,0,8.1,.35,7.1,l),i.box(t,-2,h+5.04,0,.3,.7,.3,Hi,ta,ta)}function Fv(i,t,e){const r=13.8+e%3*1.65,o=si(4+e%2),a=[9850422,14340803,4351098,6117201][e%4],c=2+e%10,l=2+(e+1)%10;i.box(t,0,-.4,0,21,1.2,15+2.8,qi),i.box(t,0,r*.5,0,19,r,15,Xi,o,o),i.box(t,0,r+.08,0,19+.6,.45,15+.45,a),i.box(t,3,r+.95,0,5.5,1.8,4,qi);for(const h of[-9.38,0,9.38])i.box(t,h,r*.5,7.57,.4,r,.38,a);i.box(t,0,r*.37,7.77,19.4,.19,.69,ri);for(const h of Vl){const u=h<0?c:l;i.box(t,h*4.7,r*.295,7.87,9.23,2.18,.43,ri,vi(u)),i.box(t,h*4.7,r*.295-1.16,8.25,9.23,.18,1.25,a),i.box(t,h*9.6,r*.295,0,.43,2.18,10.5,ri,void 0,vi(u)),i.box(t,h*9.65,r*.56,6,.31,1.7,6.7,a,void 0,vi(10+e%2))}i.box(t,-5,r*.42,9.3,.38,1.51,3.65,ri,void 0,vi(c)),e%3===0&&i.box(t,2,r*.788,7.79,13,2.25,.46,a,vi(15))}function Ov(i,t,e){const r=13+e%5,o=e%2?2053235:12016949;i.box(t,0,r/2-.6,0,47,r+1,27,qi,si(7),si(7)),i.box(t,0,r,0,48,.7,28,o),i.box(t,0,r-1.5,0,47+.28,.5,27+.28,o),i.box(t,0,r*.71,13.78,17,3.55,.65,ri,vi(12+e%2)),i.box(t,0,r*.48,14.75,47,.25,3,o);for(let a=-2;a<=2;a++)i.box(t,a*9,r+.5,0,3,1.6,5,ri);for(let a=-2;a<=2;a++)i.box(t,a*9,r*.465,15.4,2.4,.17,.28,Hi,ta)}function Bv(i){const t=Dv(),e=new Map;function n(o){const a=Math.floor(o/240)*240;return e.has(a)||e.set(a,new Nv(a+120)),e.get(a)}yu(n(65),65,!0),yu(n(2200),2200,!1);let s=0;for(const o of Vl){for(const[a,c]of[[o===1?35:120,333],[435,1148],[2805,3050]])for(let l=a;l<=c;l+=23){if(l>485&&l<1120&&s%8===0){s++;continue}Fv(n(l),lr(l,o*20.85,-o*Math.PI/2),s++)}for(const[a,c]of[[1245,1990],[o<0?2175:2400,2670],[3110,3440],[5410,5940]])for(let l=a;l<=c;l+=64){const h=l>3e3&&l<3460;Su(n(l),lr(l,o*(32+s%4*2.15),-o*(s%3===0?1.06:.52)),s,s%3!==0,h),s++}for(const[a,c]of[[3585,4330],[4620,5220]])for(let l=a;l<c;l+=74)l>4400&&s++%4!==0||Ov(n(l),lr(l,o*30,-o*Math.PI/2),s++);for(let a=115;a<2980;a+=138)[380,1190,2050,2750].some(c=>Math.abs(c-a)<38)||Su(n(a),lr(a,o*61,.35),s++,!0)}for(const o of e.values())o.mount(i,t,1050);let r;return(o,a)=>{o!==r&&(r=o,t.emissiveIntensity={day:.038,morning:.18,sunset:.46,night:.96}[o])}}const Bo=5481,zv=new N(0,1,0);function Mf(i,t){const e=(1-ie.smoothstep(Math.abs(i-Bo),6,11))*(1-ie.smoothstep(t,17,25));return-.12+Math.max(0,t-7)*.23*(1-e)}function kv(){const i=document.createElement("canvas").getContext("2d");i.canvas.width=768,i.canvas.height=180,i.fillStyle="#c92524",i.fillRect(0,0,768,180),i.strokeStyle=i.fillStyle="#fff8e4",i.lineWidth=5,i.strokeRect(9,9,750,162);for(const e of[75,113])i.beginPath(),i.ellipse(e,103,37,46,e<90?-.4:.4,0,Math.PI*2),i.fill();i.font='900 126px "Pretendard Variable","Noto Sans CJK KR",sans-serif',i.textAlign="center",i.fillText("충주 사과",447,136,530),i.fillStyle="#bad961",i.beginPath(),i.ellipse(110,41,24,10,-.55,0,Math.PI*2),i.fill();const t=new pn(i.canvas);return t.colorSpace=Ae,new $t(new Oe(5.5,1.29),new Ce({map:t}))}function Vv(i){const t=new Ti;t.position.copy(_e(5575).position);const e=new me;t.addLevel(e,0),t.addLevel(new me,580,.1),i.add(t);const n=new ve,s=new ve,r=[],o=[],a=[];function c(v,E,w=0){const{position:A,forward:C,right:b}=_e(v);n.position.copy(A).sub(t.position).addScaledVector(b,E),n.position.y+=Mf(v,E),n.quaternion.setFromRotationMatrix(new se().lookAt(A,A.clone().add(C.setY(0)),zv)),n.rotateY(w),n.updateMatrix()}function l(v,E,w,A,C,b,M,P,z=0){s.position.set(E,w,A),s.scale.set(C,b,M),s.rotation.x=z,s.updateMatrix(),v.push({matrix:n.matrix.clone().multiply(s.matrix),color:P})}let h=305;const u=()=>ie.seededRandom(h++),f=(v,E,w,A)=>l(o,v,E,w,A,A*.95,A,u()<.66?16724765:15471896);for(let v=0;v<4;v++){const E=10+v*5.3;for(let w=5437+v*2;w<5720;w+=5.8){if(v<2&&w>Bo-19&&w<Bo+8)continue;c(w,E,u()*.5);const A=1.94+u()*.48;l(r,0,.85,0,.28,2.55,.26,4859673);for(let C=0;C<4;C++){const b=C*1.57+.41,M=.94*Math.cos(b),P=.94*Math.sin(b);if(l(a,M,A,P,1.22,1+u()*.3,1.2,u()>.5?5401141:4087081),v<2)for(let z=0;z<3;z++){const O=b+(z-1)*.92;f(M+Math.cos(O)*1.07,A-.55+u()*.78,P+Math.sin(O)*1.07,.125)}}l(a,0,A+.87,0,1.37,1.04,1.53,7176252)}}c(Bo,12.5,-.64);const d=16771256,g=13248543;l(r,0,-.1,0,6,1.2,4.6,7561553),l(r,0,1.96,-.61,5.5,3.16,2.7,8145204),l(r,0,2,.78,4.93,2.35,.18,2627597),l(r,0,3.68,0,6,.25,4.5,g),l(r,0,4.33,1.91,5.63,1.4,.15,d);const _=kv();_.position.set(0,4.33,2),_.applyMatrix4(n.matrix),e.add(_);for(const v of[-2.53,2.53])l(r,v,1.8,2,.13,3.25,.13,d);for(let v=0;v<13;v++){const E=v%2?d:g;l(r,(v-6)*.46,3.39,1.78,.46,.14,2.35,E,.31),l(r,(v-6)*.46,2.91,2.88,.46,.3,.1,E)}l(r,0,.95,1.64,4.9,.97,1.16,11954744);for(let v=-2;v<=2;v++){l(r,v*.91,1.59,1.69,.85,.38,.92,15972706,.25);for(let E=-2;E<=2;E++)for(let w=-1;w<=1;w++)f(v*.91+E*.155,1.85-.05*w,1.73+w*.21,.093)}const p=new Ne({flatShading:!0}),m=document.createElement("canvas").getContext("2d");m.canvas.width=m.canvas.height=128,m.fillStyle="#a9a9a9",m.fillRect(0,0,128,128);for(let v=0;v<3500;v++){const E=75+Math.round(u()*180);m.fillStyle="rgb("+[E,E,E]+")",m.fillRect(u()*128,u()*128,u()*6,u()*4)}const y=new pn(m.canvas),x=new Ne({map:y});for(const[v,E]of[[r,new dn],[a,new wi(1,1)],[o,new wi(1,0)]]){const w=new ai(E,v===a?x:p,v.length);v.forEach(({matrix:A,color:C},b)=>{w.setMatrixAt(b,A),w.setColorAt(b,new Ct(C))}),w.castShadow=!0,e.add(w)}}const{PI:hr,sin:Ts,cos:As}=Math,mr=2*hr;let cc;function Hv(){if(cc)return cc;const i=document.createElement("canvas").getContext("2d");i.canvas.width=i.canvas.height=1024;let t=712;const e=()=>ie.seededRandom(t++),n=(r,o,a,c)=>{i.fillStyle="rgb("+[Math.floor(c*r),Math.floor(c*o),Math.floor(c*a)]+")"},s=(r,o,a,c,l)=>{i.strokeStyle=i.fillStyle,i.lineWidth=l,i.beginPath(),i.moveTo(r,o),i.lineTo(a,c),i.stroke()};for(let r=0;r<285;r++){const o=e()*mr,a=Math.sqrt(e())*190,c=254+a*As(o),l=252+a*Ts(o),h=.63+e()*.76+.39*(1-l/260);n(53,38,25,.93),s(252,420,c,l,1.5);for(let u=0;u<145;u++){const f=e()*mr,d=56*e()**.71,g=c+d*As(f),_=l+d*Ts(f),p=h*(.44+e()*.92+.38*(l-_)/56);n(75,102,40,p),i.beginPath(),i.ellipse(g,_,2+e()*3,2+e()*8,f,0,mr),i.fill()}}for(let r=0;r<98;r++){const o=r/98,a=768+(e()-.5)*450*o,c=40+330*o+e()*36,l=.74+e()*.72;n(54,38,32,1),s(768,Math.max(20,c-102),a,c,3);for(let h=0;h<120;h++){const u=e(),f=768+u*(a-768)+(e()-.5)*48,d=c-94*(1-u)+e()*34,g=16+e()*35;n(53,78,52,l*(.42+e()*.85+.32*u)),s(f,d,f+(f<768?-1:1)*g*.6,d+g,e()*3+1)}}for(let r=0;r<1550;r++){const o=40+e()*938,a=881+e()*140,c=40+e()**2*297,l=(e()-.5)*c*.54;n(132,142,66,.26+e()*.86),i.beginPath(),i.moveTo(o,a),i.quadraticCurveTo(o+l*.22,a-c*.82,o+l,a-c),i.lineTo(o+6,a),i.fill(),c>265&&e()>.65&&(n(228,199,114,.62+e()*.46),s(o+l,a-c,o+l*1.15,a-c-25,6))}return i.fillStyle="#fff",i.fillRect(964,516,56,56),cc=i.canvas}function nr(i,t,e=!1){const n=[],s=[],r=[],o=[],a=(f,d,g,_)=>{n.push(f.x,f.y,f.z),s.push(g,1-_),r.push(d.r,d.g,d.b)};function c(f,d,g,_){const p=g<.01||e?3:5;for(let m=0;m<p;m++){const y=mr*m/p,x=mr*(m+1)/p,v=n.length/3,E=new Ct(5849138).multiplyScalar(m%2?.85:1.2);for(const[w,A,C]of[[f,g,y],[f,g,x],[d,_,x],[d,_,y]])a(w.clone().add(new N(As(C)*A,0,Ts(C)*A)),E,.968,.532);o.push(v,v+3,v+2,v,v+2,v+1)}}function l(f,d,g,_,p){const m=n.length/3,y=new N(As(_),0,Ts(_)).multiplyScalar(d*.5),x=new N(-Ts(_),0,As(_)).multiplyScalar((i()-.5)*d*.55);for(const[v,E]of[[0,0],[1,0],[1,1],[0,1]]){const w=f.clone().addScaledVector(y,v*2-1).addScaledVector(x,E);w.y+=E*g;const A=new Ct().setScalar((E?1.35:.62)*p);a(w,A,t==="grass"?.02+v*.89:(t==="pine"?.5:0)+.003+v*.494,t==="grass"?.998-E*.454:.497-E*.494)}o.push(m,m+1,m+2,m+2,m+3,m)}const h=new N;if(e){const f=t==="pine",d=t==="bush";d||c(h,new N(0,.58,0),.019,.007);const g=new N(0,d?0:f?.13:.31,0);for(let _=0;_<3;_++)l(g,d?1.3:f?.49:.86,1.04-g.y,_*hr/3,1)}else if(t==="grass")for(let f=0;f<3;f++)l(h,1,1,f*hr/3,1.2);else if(t==="pine"){c(h,new N(0,.94,0),.015,.003);for(let f=0;f<5;f++){const d=f/4,g=new N(0,.14+d*.55,0);for(let _=0;_<2;_++)l(g,.45-.23*d,.39-.06*d,f*1.32+_*hr/2,.68+d*.64)}}else{const f=t==="bush",d=new N(.013,f?.09:.33,-.012);f||c(h,d,.021,.015);const g=f?5:10;for(let _=0;_<g;_++){const p=_/(g-1),m=_*2.4,y=(f?.27:.2)*(1-p*p)+i()*.023,x=new N(As(m)*y,(f?0:.32)+p*(f?.25:.34)+i()*.055,Ts(m)*y);f||c(d,x.clone().add(new N(0,.16,0)),.008,.003);for(let v=0;v<2;v++){const E=(f?.78:.37)*(.82+i()*.33);l(x,E*(f?.9:1.22),E,m+v*hr/2,.65+.62*p+i()*.21)}}}const u=new he;return u.setAttribute("position",new Bt(n,3)),u.setAttribute("uv",new Bt(s,2)),u.setAttribute("color",new Bt(r,3)),u.setIndex(o),u.computeVertexNormals(),u}function Gv(i){const t=new pn(Hv());t.colorSpace=Ae;const e=new Ne({map:t,vertexColors:!0,alphaTest:.32,side:Ie}),n=[nr(i,"pine"),nr(i,"tree"),nr(i,"bush"),nr(i,"grass")],s=["pine","tree","bush"].map(r=>nr(()=>.5,r,!0));return{material:e,geo:n,distant:s}}let Ao;function Wv(){if(!Ao){let e=1782;const n=()=>ie.seededRandom(e++),s=new Float32Array(256*256);for(let r=4;r<=256;r*=2){const o=Float32Array.from({length:r**2},()=>n()-.5),a=(c,l)=>o[c%r+l%r*r];for(let c=0;c<256;c++)for(let l=0;l<256;l++){const h=l*r/256,u=c*r/256,f=Math.floor(h),d=Math.floor(u),{lerp:g}=ie,_=g(g(a(f,d),a(f+1,d),h-f),g(a(f,d+1),a(f+1,d+1),h-f),u-d);s[l+c*256]+=_*39}}Ao=new Uint8Array(256*256*4);for(let r=0;r<s.length;r++){const o=ie.clamp(164+s[r]+(n()-.5)*120,36,251);Ao.set([o,o,Math.floor(o*.96),255],r*4)}}const t=new wl(Ao,256,256);return t.wrapS=t.wrapT=xr,t.magFilter=yn,t.minFilter=xi,t.generateMipmaps=!0,t.needsUpdate=!0,t}const{sin:en,cos:Dr,PI:Ro}=Math,{smoothstep:Rn,lerp:Hl}=ie,Xv=new N(0,1,0);function yf(i){return i<=405||i>=5460&&i<=5880||i>=4480&&i<=4630||i>=680&&i<=1320}function ol(i,t,e){const n=Math.abs(t);if(zt==="west")return e-.12+Rn(n,49,76)*(1.8+1.25*en(.063*i));if(n<6.3)return e-.12;const s=Rn(n,6.3,12),r=Math.min(Rn(i,1500,1880),1-Rn(i,2580,2850));if(zt==="spa"&&yf(i)&&t>0&&t<=31)return e-.13;if(zt==="river"&&t>0)return e-.17+(n-6.3)*(.15+.09*en(i*.04))+s*en(i*.16);if(t<0){if(zt==="spa"&&n<=34){const h=Rn(i,1280,1580)*(1-Rn(i,4170,4460));return e-.18+s*(h*(.49*(n-7)+3.5*en(i*.046))-.17*(n-7))}const l=Rn(n,6.3,36);return e-.15-l*(e+4)+s*(r*7+1.7*en(i*.11))}const o=.52+.14*en(i*.06)+.24*en(i*.019)+.08*Dr(n*.3),a=e-.17+(n-6.3)*(o+r*.7)+s*(1.4*en(i*.22)+.5*Dr(i*.53+n*.5));if(zt!=="lake")return a;const c=Rn(i,5390,5430)*(1-Rn(i,5720,5770));return Hl(a,e+Mf(i,n),c)}function Sf(){return zt==="west"?[Ue+200,Ue+200]:zt==="spa"?[3670,4250]:zt==="river"?[2850,3670]:[2850,4250]}function qv(i,t,e){const[n,s]=Sf(),r=new Ne({map:e,vertexColors:!0,side:Ie}),o=[-44,-34,-27,-20,-13,-9,-6.3,-5.8,5.8,6.3,8,11,16,22,31,43,54,64];if(zt==="west"){o.unshift(-97,-74,-53,-48),o.splice(o.indexOf(54),0,48),o.push(74,97);const a=new $t(new Oe(5300,5300),new Ne({map:r.map,color:5005110}));a.geometry.rotateX(-Math.PI/2);const c=a.geometry.getAttribute("uv");for(let l=0;l<c.count;l++)c.setXY(l,c.getX(l)*122,c.getY(l)*122);a.position.y=.5,i.add(a)}for(let a=0;a<Ue;a+=250){const c=[],l=[],h=[],u=[];for(let g=a;g<=a+250;g+=5){const _=_e(g);for(let p=0;p<o.length;p++){const m=o[p],y=_.position.clone().addScaledVector(_.right,m);if(y.y=zt==="west"?Math.abs(m)===97?.22:ol(g,m,y.y):m===64?-4:ol(g,m,y.y),g>n-80&&g<=n||g>=s&&g<s+80){const w=Math.min(1,Math.abs(g-(g<=n?n:s))/80);m>6.3&&(y.y=Hl(_.position.y-(m-6.3)*1.3,y.y,w))}const x=c.length/3;if(g>a&&p>0&&o[p]!==5.8&&(g<=n||g>s)){const w=x-o.length;u.push(w-1,w,x,x,x-1,w-1)}const v=zt==="west"&&g>=4500&&g<5300&&Math.abs(m)>15,E=new Ct(v?Math.floor(g/70)%2?8753979:10586700:Math.abs(m)<7?10327168:m<0||m>16?4743985:5855796);E.multiplyScalar(.7+t()*.5),c.push(y.x,y.y,y.z),h.push(E.r,E.g,E.b),l.push(m/9,g/10)}}if(!u.length)continue;const f=new he;f.setAttribute("position",new Bt(c,3)),f.setAttribute("uv",new Bt(l,2)),f.setAttribute("color",new Bt(h,3)),f.setIndex(u),f.computeVertexNormals();const d=new $t(f,r);d.receiveShadow=!0,i.add(d)}}function Yv(i,t,e){const[n,s]=Sf(),{material:r,geo:o,distant:a}=Gv(t),c=new wi(1,1),l=c.getAttribute("position");for(let p=0;p<l.count;p++){const m=new N().fromBufferAttribute(l,p);m.multiplyScalar(.84+.13*en(8*m.x+2*m.z)*Dr(m.y*6)+.055*Dr(15*m.z)),l.setXYZ(p,m.x,m.y,m.z)}c.computeVertexNormals();const h=new Ne({color:8746602,map:e,flatShading:!0}),u=new Ne({color:4275508});o.push(c,new dn(1,1,1));const f=[r,r,r,r,h,u],d=new ve,g=zt==="west",_=new Ct;for(let p=0;p<Ue;p+=200){let m=function(A,C,b,M,P,z,O,$,k,H=0){d.position.set(C,b,M),d.rotation.set(H,$,0),d.scale.set(P,z,O),d.updateMatrix(),w[A].push({matrix:d.matrix.clone(),tint:_.setHex(k).multiplyScalar(.7+t()*.67).clone()})};const y=_e(p+100).position,x=new Ti;x.position.copy(y);const v=new me,E=new me,w=o.map(()=>[]);for(let A=p;A<p+200;A+=2.5){let C=function(G){const dt=b.position.clone().addScaledVector(b.right,G).sub(y);return dt.y=ol(A,G,b.position.y)-y.y,dt};if(A>=n-40&&A<=s+40||zt==="spa"&&yf(A))continue;const b=_e(A),M=zt==="spa"?A>1320&&A<3670:zt==="lake"&&A>1720&&A<2810,P=zt==="lake"&&A>=5430&&A<=5725,z=g&&A>=2270&&A<=2700,O=g&&A>=4500&&A<=5300,$=g&&pa.some(G=>Math.abs(A-G)<16),H=t()>.85?16768400:A%10===0?13891071:16777215;if(g){for(const G of[-1,1]){const dt=G<0&&A<110||A>2100&&A<2270||A>485&&A<1165;if(!$&&!dt&&A%20===5){const at=C(8.2*G),st=5.8+t()*1.75;m(1,at.x,at.y+.2,at.z,st*.72,st,st*.72,A*1.13,H),m(5,at.x,at.y+.249,at.z,1.14,.052,1.14,Math.atan2(-b.right.z,b.right.x),16777215)}if(!$&&(z||O)&&A%5===0){const at=C(G*(z?12+t()*4:48+t()*4)),st=5+t()*5;if(m(z?1:0,at.x,at.y-.2,at.z,st*.84,st,st*.84,t()*6,H),z){const Pt=C(G*(11+t()*4));m(2,Pt.x,Pt.y-.2,Pt.z,2.2,1.35,2.2,t()*6,H)}}if(O&&A%70>5){const at=Math.floor(A/70)%2?12907165:16764519;for(const st of[12.4,14.8,17.2,19.6]){const Pt=C(G*st);m(3,Pt.x,Pt.y-.11,Pt.z,2.55,.74+t()*.22,2.55,t()*Ro,at)}}if(A%5===0){const at=C(G*(53+t()*19)),st=7+t()*10;m(t()<.5?0:1,at.x,at.y-1,at.z,st,st,st,t()*Ro,H)}}continue}const J=en(A*.042)+en(A*.021)<-1.3;for(let G=0;G<7;G++){if(G===4&&(!M&&(!J||A<300||A>4300||A>670&&A<1220)||zt==="river")||P&&G!==3||G===1&&t()>.43||zt==="river"&&G!==3&&G!==6&&t()<.65)continue;const dt=[8.4+t()*2.5,11+t()*5,16+t()*11,28+t()*13,-11-t()*4,8.5+t()*2.8,7.6+t()*.85][G],at=C(dt);if(!(at.y+y.y<.8))if(G===0){if(t()<.33)continue;const st=.39+t()*(M?1.9:1.15);m(4,at.x,at.y-.17,at.z,st*1.38,st,st*1.19,t()*Ro,16777215,t()*.5)}else if(G===6)m(3,at.x,at.y-.25,at.z,2.65,.49+t()*.54,2.65,t()*Ro,H);else{const st=G===5,Pt=st?2:t()<(M?.84:.37)?0:1,Rt=st?1.05+t()*1.8:6+t()*9+(M?3:0),Wt=Rt*(st?1.32:Pt?.88:1.12);m(Pt,at.x,at.y-(st?.65:1.22),at.z,Wt,Rt,Wt,t()*6,H)}}}w.forEach((A,C)=>{if(!A.length)return;const b=new ai(o[C],f[C],A.length);if(A.forEach((M,P)=>{b.setMatrixAt(P,M.matrix),b.setColorAt(P,M.tint)}),b.castShadow=C!==3,b.receiveShadow=C>=4,v.add(b),a[C]){const M=new ai(a[C],r,0);M.count=b.count,M.instanceMatrix=b.instanceMatrix,M.instanceColor=b.instanceColor,E.add(M)}}),x.addLevel(v,0),x.addLevel(E,275,.07),x.addLevel(new me,g?585:710,.07),i.add(x)}}function $v(i,t,e){const n=[],s=[],r=[],o=[],a=[-64,-50,-41,-33,-27,-21,-15,-11,-9,-7,-5,-3,0,3,5,7,9,11,15,21,27,33,41,50,64],c=(u,f,d,g)=>{const{position:_,right:p}=_e(u);_.addScaledVector(p,f),n.push(_.x,_.y+d,_.z),r.push(f/9,(u-d)/10);const m=new Ct(g?5393218:3227182).multiplyScalar(.72+t()*.47);o.push(...m.toArray())},l=u=>Math.abs(u)<9?2.5+7.65*Math.sqrt(1-(u/9)**2):Math.abs(u)===9?1.6:-Math.min(50,(Math.abs(u)-9)*2.6);for(let u=3670;u<=4250;u+=4){const f=Math.min(Rn(u,3670,3720),1-Rn(u,4200,4250));for(let d=0;d<a.length;d++){const g=a[d],_=Hl(l(g),49-.033*g*g+5*en(u*.06+g*.2)+t()*4,f),p=n.length/3,m=p-a.length;u>3670&&d>0&&s.push(m-1,m,p,p,p-1,m-1),c(u,g,_,f<.32||Math.abs(g)>36)}}for(const u of[3670,4250])for(const f of[-1,1]){const d=n.length/3;c(u,f*8.9,2.5,!0),c(u,f*8.9,-45,!0),c(u,f*25,-45,!0),s.push(d,d+1,d+2)}const h=new he;h.setAttribute("position",new Bt(n,3)),h.setAttribute("uv",new Bt(r,2)),h.setAttribute("color",new Bt(o,3)),h.setIndex(s),h.computeVertexNormals(),i.add(new $t(h,new Ne({map:e,vertexColors:!0,side:Ie,flatShading:!0})))}function jv(i,t){const e=new wi(1,3),n=e.getAttribute("position");for(let r=0;r<n.count;r++){const o=n.getX(r),a=n.getZ(r),c=.81+.12*en(8*o+3*a)+.13*Dr(7*a-o)+.05*en(38*o+12*a);n.setY(r,n.getY(r)*c),e.getAttribute("uv").setXY(r,o*6,a*6)}e.computeVertexNormals();const s=new Ne({color:4743236,map:t});for(const[r,o,a,c,l]of[[250,-216,150,93,61],[-150,389,270,99,55],[116,80,121,69,21],[-385,-115,173,120,74],[-960,705,118,234,68]]){const h=new $t(e,s);h.scale.set(a,l,c),h.rotateOnAxis(Xv,r),h.position.set(r,-l*.26,o),i.add(h)}}function Jv(i,t){const e=Wv();qv(i,t,e),Yv(i,t,e),zt!=="river"&&zt!=="west"&&$v(i,t,e),zt==="lake"&&(jv(i,e),Vv(i))}const De=16119277,Gn=1862823,ea=2308176,Dn=5660526,lc=13557484,zo=16747305;function Gl(i){const t=[],e=[];function n(r,o,a,c,l,h,u,f=0,d=0){t.push(new se().set(l,0,0,o,f,h,0,a,0,-d,u,c,0,0,0,1)),e.push(new Ct(r))}function s(){const r=new ai(new dn,new Ne,t.length);t.forEach((o,a)=>{r.setMatrixAt(a,o),r.setColorAt(a,e[a])}),i.add(r)}return{block:n,build:s}}function bf(i,t,e,n,s,r,o){const a=document.createElement("canvas").getContext("2d");a.canvas.width=768,a.canvas.height=228;const c=a.createLinearGradient(0,0,0,228);c.addColorStop(0,"#075688"),c.addColorStop(1,"#073d76"),a.fillStyle=c,a.fillRect(0,0,768,228),a.fillStyle="#088dc0",a.beginPath(),a.moveTo(0,168),a.bezierCurveTo(312,82,500,274,768,135),a.lineTo(768,228),a.lineTo(0,228),a.fill(),a.strokeStyle="#b2d7ef",a.lineWidth=5,a.strokeRect(5,5,758,218),a.fillStyle="#fff",a.textAlign="center",a.font='900 138px "Noto Sans CJK KR", sans-serif',a.fillText(t,384,139,688),a.font="bold 43px sans-serif",a.fillText(e,384,201);const l=new pn(a.canvas);l.colorSpace=Ae,l.anisotropy=4;const h=new $t(new Oe(o,o*228/768),new Ce({map:l}));h.position.set(n,s,r),i.add(h)}function Zv(i,t){const e=t.map(s=>{const r=new Oe(1,1,1,14),o=r.getAttribute("position");for(let a=0;a<o.count;a++){const c=.5-o.getY(a),l=Math.min(1,c*1.4);o.setXYZ(a,s+o.getX(a)*(15.7+5*c**6),.12+16.5*(1-l)**1.15,6+23*l+18*c**7)}return r}),n=new sn({transparent:!0,depthWrite:!1,fog:!0,uniforms:{...El.clone(yt.fog),time:{value:0}},vertexShader:`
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
    `});return i.add(new $t(vf(e),n)),n.uniforms.time}function Kv(i){const t=new me;t.position.set(558,0,-224);const{block:e,build:n}=Gl(t);e(10195594,-50,7,-3,421,21,12),e(11840418,157,4,0,21,10,15),e(11840418,153,9,0,15,13,15);for(let o=-25;o<15;o++){if(o>=-6&&o<6)continue;const a=5+o*10,c=[11511453,12103590,11511711,11314590][Math.abs(o)%4];e(c,a,10,11,9.95,24,19,0,25),e(9274493,a,3.3,22.5,9.95,7.4,10,0,7.7),e(7893357,a+4.83,10,20.63,.29,23,.72,0,24),e(13551037,a+4.54,10,20.63,.32,23,.76,0,24),e(5524295,a,1,30.1,9.92,2.5,2.5,0,2.6)}for(let o=-3;o<=3;o++){const a=o*20;e(11183516,a,9,15,4.1,23,13.6,0,28),e(14538184,a,14.7,0,4.5,30,15),e(15326159,a,27.6,1,7.8,6,14),e(Dn,a,25.3,1,7.9,.5,14.5),e(ea,a,28.2,1,8,1.9,14.3);for(const c of[-3.7,-1.28,1.28,3.7])e(lc,a+c,28.2,8.2,.32,2,.4);for(const c of[-1,1])e(Gn,a+2.27*c,31,1,4.6,1,15.6,-1.55*c);if(e(De,a,30,1,9.3,.42,15.8),o!==3){e(2172467,a+10,18,-.3,16,8,6),e(3438496,a+10,14,2,15.6,12,6);for(let c=0;c<5;c++)e(2246495,a+10,10+c*2.3,5.2,15.6,.48,1);e(8550768,a+10,7.4,14.8,16,18,5,0,25.8)}}const s=Zv(t,[-30,-10,30]);e(9537151,-48,21.65,0,396,1.8,14),e(lc,-48,22.6,0,396,.41,14.5);for(const o of[-6.8,6.8]){e(Gn,-48,24,o,396,.37,.45);for(let a=-246;a<=150;a+=6)e(Dn,a,23.3,o,.26,1.35,.26)}for(let o=-229;o<149;o+=20)e(Dn,o,25.4,6.4,.26,5.4,.26),e(16769700,o,28,6.4,1.15,.53,.89);e(15394267,134,27,0,18,10,15),e(ea,134,30,0,19,4,15.5),e(Gn,134,32.5,0,21,1.3,17.5);for(let o=0;o<=6;o++)e(De,125+3*o,30,7.9,.42,4,.42);e(Dn,138,37,0,.52,9,.52),e(zo,138,41.5,0,.78,.9,.78),e(8551541,96,14.6,16,53,15.9,19),e(lc,96,22.6,16,53.5,.44,19.5);for(const o of[69.7,122.3])e(13090739,o,13,20,1.2,18,15);bf(t,"충 주 댐","CHUNGJU DAM",96,14.8,26,50),e(14209223,154,15.7,1,14,.7,14),e(Gn,154,17.3,8,14,.42,.36);for(let o=0;o<=6;o++)e(Dn,147+2.25*o,16.5,8,.27,1.48,.27),e(11116433,149+2.4*o,5.9,14,2.39,11-o,14);n();const r=new Ti;return r.position.copy(t.position),t.position.set(0,0,0),r.addLevel(t,0).addLevel(new me,1500),i.add(r),s}function Qv(){const i=new me,{block:t,build:e}=Gl(i),n=new ef;n.moveTo(-4.7,16),n.lineTo(-4.7,-8),n.quadraticCurveTo(-4.7,-15,0,-19),n.quadraticCurveTo(4.7,-15,4.7,-8),n.lineTo(4.7,16),n.closePath();for(const[r,o,a]of[[-1,2,Gn],[1,1.48,De]]){const c=new Dl(n,{depth:o,bevelEnabled:!1,curveSegments:6});c.rotateX(-Math.PI/2).translate(0,r,0),i.add(new $t(c,new Ne({color:a})))}for(let r=0;r<2;r++){const o=25-r*5,a=3.82+r*2.85,c=8.2-r*.85;t(De,0,a,-1,c,2.91,o),t(ea,0,a+.26,-1,c+.21,1.24,o+.11);for(let l=0;l<=o;l+=2.5)t(De,0,a+.26,l-1-o/2,c+.28,1.34,.28);t(Gn,0,a+1.22,-1,c+.95,.4,o+1.43),t(De,0,a+1.52,-1,c+1,.21,o+1.51)}for(const r of[-4.56,4.56]){t(De,r,3.49,-2,.13,.14,27);for(let o=-15;o<12;o+=2)t(De,r,3,o,.14,1,.14);t(zo,r,5.66,-5,.85,.71,5),t(Dn,r,1.9,-12,.52,1.38,.55)}t(Gn,0,9.2,-6,2.6,2,3),t(zo,0,10.4,-6,2.71,.68,3.11),t(De,0,10.3,4,.22,4.7,.22),t(De,0,11.2,4,3.1,.3,.42),t(zo,0,12,3,.24,1.05,2),e();const s=new $t(new ua(1,24),new Ce({transparent:!0,color:1578794,opacity:.45,depthWrite:!1}));return s.geometry.rotateX(-Math.PI/2).scale(6.2,1,21.2),s.position.y=.14,i.add(s),i}function t2(i){const t=_e(962),e=new Ti;e.position.set(t.position.x,0,t.position.z),e.rotation.y=Math.atan2(-t.right.z,t.right.x);const n=new me;e.addLevel(n,0).addLevel(new me,1050),i.add(e);const{block:s,build:r}=Gl(n),o=t.position.y;s(8550768,-18,o-5,0,16,9,22),s(15458769,-18,o+1.95,0,14,5.1,19),s(ea,-18,o+2.6,0,14.3,2.66,19.3);for(let h=0;h<5;h++)s(De,-24.9+3.45*h,o+2.6,0,.24,2.8,19.6);s(Gn,-18,o+4.75,0,16,.95,21),s(De,-18,o+5.4,0,16.2,.42,21.2),s(Dn,-18,o+7.5,8.5,11.9,3.9,2.6),bf(n,"충주나루","CHUNGJU NARU",-18,o+7.5,9.92,11.8);for(let h=0;h<=6;h++){const u=9.42-h*3.14;s(De,-18,o+2.56,u,14.6,3.05,.22),s(16037751,-18,o+3.69,u-.72,14.45,.09,1.16)}for(const h of[-23.1,-19.7,-16.25,-12.8])s(15388836,h,o+3.75,9.75,2.77,.16,.13),s(De,h,o+3.11,9.75,3.41,.085,.12);s(8479815,-18,o+.69,9.54,14.25,.78,.62),s(De,-18,o+1.16,9.55,14.46,.15,.86),s(De,-18,o-.28,10.41,16,.49,2.73),s(10786437,-8.46,o-.31,9.84,3.14,.57,3.87);for(const h of[-24.7,-11.25])s(Dn,h,o+2.06,10.87,.27,4.65,.27);s(Gn,-18,o+4.57,10.68,16,.38,1.86);for(let h=0;h<=8;h++)s(9072213,-25+h*1.75,o+4.14,10.31,.19,.39,2),h<5&&s(Dn,-25.6+h*1.8,o+.52,11.59,.14,1.07,.14);s(De,-22,o+1.1,11.59,7.2,.12,.13),s(12562591,-18,o-4.92,11.08,16.1,.46,.58),s(9930363,-40,(o+1.1)/2,0,31,.54,4.2,o-2.1);for(const h of[-2,2]){s(De,-40,(o+3.4)/2,h,31,.21,.21,o-2.1);for(let u=0;u<=10;u++)s(Dn,-55.5+3.1*u,2.14+u*(o-2.1)/10,h,.16,1.24,.16)}s(8612692,-56,.69,0,7.4,1.9,50),s(Gn,-56,.49,0,7.8,.67,50.3);for(let h=-24;h<=24;h+=4)s(Dn,-59.8,1.15,h,1.2,1.7,.98),s(De,-52.58,2.24,h,.2,1.41,.2);for(const h of[-13.5,13.5])s(De,-52.6,2.9,h,.17,.17,21);r();const a=Qv();a.position.set(-66,0,-2);const c=a.clone(),l=new $t(new Oe(21,53),new sn({transparent:!0,depthWrite:!1,fog:!0,uniforms:El.clone(yt.fog),vertexShader:`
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
    `}));return l.geometry.rotateX(-Math.PI/2),l.position.set(0,.17,-12),c.add(l),n.add(a,c),h=>{const u=h*.055+.42;a.position.y=Math.sin(h*1.71)*.09,c.position.set(-166+55*Math.cos(u),.1*Math.sin(h*1.26),92*Math.sin(u)),c.rotation.y=Math.atan2(-55*Math.sin(u),92*Math.cos(u))}}function e2(i){const t=Kv(i),e=t2(i);return n=>{t.value=n,e(n)}}const ga=new N(0,1,0),na=[-1,1],Mn=9457721,Ls=13269058,al=1529671,bu=12532e3,Cn=(i,t)=>i.clone().addScaledVector(ga,t),n2=(i,t)=>new N(i.z-t.z,0,t.x-i.x).normalize();function ia(i,t,e=0){const{position:n,right:s}=_e(i);return n.addScaledVector(s,-t).addScaledVector(ga,e)}function cl(i,t){const e=t.clone().setY(0).normalize(),n=e.clone().cross(ga);return(s,r,o)=>Cn(i,r).addScaledVector(n,s).addScaledVector(e,o)}class Ef{group=new me;parts=[];beam(t,e,n,s,r){const o=new se().lookAt(t,e,t.x===e.x&&t.z===e.z?new N(0,0,1):ga);o.scale(new N(n,s,t.distanceTo(e))).setPosition(t.clone().lerp(e,.5)),this.parts.push({transform:o,color:new Ct(r)})}post(t,e,n,s,r){this.beam(Cn(t,e),Cn(t,n),s,s,r)}sign(t,e,n,s){const r=document.createElement("canvas");r.width=768,r.height=192;const o=r.getContext("2d");o.fillStyle="#382219",o.fillRect(0,0,768,192),o.strokeStyle="#d59a4b",o.lineWidth=6,o.strokeRect(10,10,748,172),o.textAlign="center",o.textBaseline="middle",o.font='bold 124px "Noto Serif CJK KR", serif',o.fillStyle="#fff0b4",o.fillText(n,384,106,690);const a=new pn(r);a.colorSpace=Ae;const c=new $t(new Oe(s,s/4),new Ce({map:a}));c.position.copy(t),c.lookAt(e.clone().setY(t.y)),this.group.add(c)}install(t,e,n){const s=new ai(new dn,new Ne,this.parts.length);this.parts.forEach(({transform:o,color:a},c)=>{s.setMatrixAt(c,o),s.setColorAt(c,a)}),s.castShadow=s.receiveShadow=!0,this.group.add(s);const r=new Ti;r.position.copy(e),this.group.position.copy(e).negate(),r.addLevel(this.group,0),r.addLevel(new me,n,.1),t.add(r)}}function ll(i,t,e,n){const s=n2(t,e),r=Math.ceil(t.distanceTo(e)/3.4);i.beam(t,e,n,.35,Mn);for(const o of na){const a=t.clone().addScaledVector(s,(n/2-.1)*o),c=e.clone().addScaledVector(s,(n/2-.1)*o);for(const l of[.58,1.28])i.beam(Cn(a,l),Cn(c,l),.12,.12,Ls);for(let l=0;l<=r;l++)i.post(a.clone().lerp(c,l/r),-.4,1.34,.16,Mn)}}function i2(i,t){const e=[],n=[],s=[],r=(c,l,h)=>{const u=5.7+3.2*h*h+.96*(l*(1-h))**4,f=6.4*l*(1-h),d=6.4*(1-h);return[t(f,u,d),t(d,u,-f),t(-f,u,-d),t(-d,u,f)][c]};for(let c=0;c<4;c++)for(let l=0;l<36;l++){const h=l/18-1,u=(l+1)/18-1,f=r(c,h,0),d=r(c,u,0);i.beam(f,d,.23,.26,3619144),i.beam(Cn(f,-.23),Cn(d,-.23),.18,.17,al),l%2===0&&i.beam(Cn(f,-.29),Cn(r(c,h,.34),-.59),.19,.19,Ls);for(let g=0;g<7;g++){const _=g/7,p=(g+1)/7,m=e.length/3,y=new Ct(l%2?4344154:3224641);for(const x of[r(c,h,_),r(c,u,_),r(c,u,p),r(c,h,p)])e.push(...x.toArray()),n.push(...y.toArray());s.push(m,m+1,m+2),p<1&&s.push(m,m+2,m+3),l===0&&i.beam(Cn(r(c,h,_),.1),Cn(r(c,h,p),.1),.33,.35,6053996)}}const o=new he;o.setAttribute("position",new Bt(e,3)),o.setAttribute("color",new Bt(n,3)),o.setIndex(s),o.computeVertexNormals();const a=new $t(o,new Ne({vertexColors:!0,side:Ie}));a.castShadow=!0,i.group.add(a),i.post(t(0,0,0),8.65,9.65,.46,4539986),i.post(t(0,0,0),9.65,9.93,.29,16763756)}function s2(i){const t=new Ef,e=ia(4550,14.6,.75),n=cl(e,_e(4550).forward);t.beam(n(0,-.22,-7),n(0,-.22,7),14,.55,Mn);for(const s of na){for(const a of[-5.8,0,5.8])t.post(n(a,0,5.8*s),-19,-.3,.52,6639947),t.beam(n(a,-4,5.8*s),n(a,-.4,2.6*s),.28,.35,Mn);for(const a of[-4.35,0,4.35]){const c=n(a,0,s*4.35);t.post(c,0,.46,.86,13878445),t.post(c,.46,4.64,.52,bu),t.post(c,4.22,4.69,.77,al),t.post(c,4.36,4.49,.83,16498006)}for(const[a,c,l]of[[4.72,.45,al],[5,.16,16363077],[5.25,.39,bu]]){const h=5+(a-4.72);t.beam(n(-h,a,s*4.4),n(h,a,s*4.4),.48,c,l),t.beam(n(s*4.4,a,-h),n(s*4.4,a,h),.48,c,l)}for(let a=-6;a<=4;a+=2)t.post(n(a,0,s*6.7),0,1.22,.21,Mn),t.post(n(s*6.7,0,a),0,1.22,.21,Mn);for(const a of[.5,1.05])t.beam(n(-6.7,a,s*6.7),n(4.3,a,s*6.7),.14,.15,Ls),t.beam(n(s*6.7,a,-6.7),n(s*6.7,a,6.7),.14,.15,Ls);const r=s*2.5;for(const a of[-.95,.95])t.post(n(2.6,0,r+a),0,.59,.29,Mn);t.beam(n(2.6,.63,r-1.4),n(2.6,.63,r+1.4),.64,.14,Ls);const o=n(2.24*s,0,-4.4);t.post(o,3.08,4.55,.075,3417639),t.post(o,3.21,3.9,.4,16762203),t.post(o,3.12,3.22,.45,7022370),t.post(o,3.9,4.04,.56,7022370),ll(t,n(5.5,-.1,6.8*s),ia(4550+s*37,9.2,.4),2.5)}i2(t,n),t.sign(n(0,4.59,-4.68),n(0,4.59,-7),"심항산",3.95),t.install(i,e,430)}function r2(i,t,e){const n=t(0,-26,e+66),s=new $t(new wi(1,3),new Ne({color:5720645,flatShading:!0}));s.position.copy(n),s.scale.set(65,32.6,65),i.add(s);const r=305,o=new ai(new Al(1,1,6),new Ne,r),a=new ve;for(let c=0;c<r;c++){const l=63*Math.sqrt((c+1)/r),h=c*2.39996,u=7+4*Math.sin(c*23);a.position.copy(n),a.position.x+=l*Math.cos(h),a.position.z+=l*Math.sin(h),a.position.y+=32.6*Math.sqrt(1-(l/65)**2)+u*.15,a.position.distanceTo(t(0,-1,e+27))<6&&(a.position.x+=8),a.scale.set(3.4,u,3.4),a.updateMatrix(),o.setMatrixAt(c,a.matrix),o.setColorAt(c,new Ct(c%2===0?2308405:3622198))}i.add(o)}function o2(i){const t=new Ef,e=ia(5230,42,.95),n=new N(273,e.y,369),s=n.distanceTo(e),r=cl(e,n.clone().sub(e)),o=16731429,a=12767446,c=g=>-7.2*g*(1-g),l=g=>23-78*g*(1-g),h=48;for(let g=0;g<h;g++){const _=g/h,p=(g+1)/h,m=(y,x,v)=>r(y,c(v)+x,s*v);t.beam(m(0,0,_),m(0,0,p),3.7,.46,Ls),t.beam(m(-2.65,-.32,_),m(2.65,-.32,_),.27,.31,o);for(const y of na){const x=2.42*y;t.beam(r(x,l(_),s*_),r(x,l(p),s*p),.43,.43,a),t.beam(m(x,-.25,_),r(x,l(_),s*_),.16,.16,a),t.beam(m(1.8*y,0,_),m(1.8*y,1.42,_),.12,.13,o);for(const v of[.45,1.32])t.beam(m(1.8*y,v,_),m(1.8*y,v,p),.18,.2,o)}}for(const g of[0,1]){const _=g*s,p=g?1:-1;t.beam(r(-6.2,-1.1,_),r(6.2,-1.1,_),6,1.7,11906728);for(const m of na){const y=4.6*m;t.post(r(y,0,_),-31,-1,2.65,11245451),t.beam(r(y,-.4,_),r(2.4*m,23.8,_),1.65,1.8,o),t.beam(r(y,14.8,_),r(y,21,_),.31,.31,a),t.beam(r(y,21,_),r(2.4*m,21,_),.28,.28,a),t.beam(r(2.4*m,23,_),r(4.5*m,0,_+p*25),.41,.41,a),t.post(r(4.5*m,0,_+p*25),-16,.64,1.24,11906728)}t.beam(r(-3.1,22,_),r(3.1,22,_),1.4,2,o),t.beam(r(-3.65,13,_),r(3.65,13,_),1.44,1.22,o),t.beam(r(-4.45,14.8,_),r(4.45,14.8,_),.42,.65,16563284),ll(t,r(0,0,_),r(0,0,_+p*29),3.7)}const u=r(0,0,-29),f=ia(5200,8.5,.36);ll(t,u,f,2.9);const d=cl(f,u.clone().sub(f));for(const g of[-2.9,2.9])t.post(d(g,0,15),-16,5.2,.42,Mn),t.post(r(g*.55,0,-9),-31,.2,.52,Mn),t.post(r(g*.55,0,-19),-21,.2,.52,Mn),t.post(r(g*.55,0,-29),-14,.2,.52,Mn);t.beam(d(-3.45,5.64,15),d(3.45,5.64,15),.8,.21,Mn),t.sign(d(0,4.82,14.75),f,"종댕이길 출렁다리",6.4),r2(t.group,r,s),t.install(i,e.clone().lerp(n,.5),840)}function a2(i){s2(i),o2(i)}const wf=new N(0,1,0),Fn=[-1,1],Eu=2850,In=3670,hc=4250,yi=6.2,_a=16777215,hl='"Pretendard Variable", "Noto Sans CJK KR", sans-serif';function ln(i){const{position:t,forward:e,right:n}=_e(i);return{at:(r,o,a=0)=>t.clone().addScaledVector(n,r).addScaledVector(wf,o).addScaledVector(e,a),right:n,forward:e,distance:i}}class ir{points=[];colors=[];indices=[];tex=[];color=new Ct;quad(t,e,n,s,r,o,a){const c=this.points.length/3,l=this.color.set(r);for(const h of[t,e,n,s])h===n&&a!==void 0&&l.set(a),this.points.push(h.x,h.y,h.z),this.colors.push(l.r,l.g,l.b);this.indices.push(c,c+1,c+2,c,c+2,c+3),o&&this.tex.push(o[0],o[1],o[2],o[1],o[2],o[3],o[0],o[3])}beam(t,e,n,s,r,o=wf){const a=e.clone().sub(t).normalize(),c=o.clone().cross(a);c.lengthSq()<1e-4&&c.set(1,0,0).cross(a),c.normalize();const l=a.clone().cross(c).multiplyScalar(s/2);c.multiplyScalar(n/2);const h=d=>[d.clone().sub(c).sub(l),d.clone().add(c).sub(l),d.clone().add(c).add(l),d.clone().sub(c).add(l)],u=h(t),f=h(e);for(let d=0;d<4;d++){const g=(d+1)%4;this.quad(u[d],u[g],f[g],f[d],r)}this.quad(u[3],u[2],u[1],u[0],r),this.quad(f[0],f[1],f[2],f[3],r)}mesh(t,e){const n=new he;return n.setAttribute("position",new Bt(this.points,3)),n.setAttribute("color",new Bt(this.colors,3)),this.tex.length&&n.setAttribute("uv",new Bt(this.tex,2)),n.setIndex(this.indices),(t instanceof Ne||t instanceof Cr)&&n.computeVertexNormals(),n.translate(-e.x,-e.y,-e.z),new $t(n,t)}}function sa(i){const t=document.createElement("canvas");return t.width=t.height=i,t.getContext("2d")}function Wl(i){const t=new pn(i.canvas);return t.colorSpace=Ae,t.anisotropy=8,t}const va=new Map;for(const i of[12,744,1800,2856,3504,4332,5136])va.set(i,1);for(const i of[144,1080,1392,2076,2484,3612,4608,5436])va.set(i,2);for(const i of[48,636,1740,2796,3228,3588,4380,5040,5676])va.set(i,3);function c2(i){const t=i%12,e=va.get(i-t)??0,n=e%2/2,s=.5-Math.floor(e/2)/2+t/24;return[n,s,n+.5,s+2/24]}function l2(){const t=sa(1664),e=t.createImageData(832,832);let n=31415926;const s=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296;for(let a=0;a<832;a++){const c=Math.abs((a+.5)/832*2-1)*yi,l=c>.075&&c<.22,h=Math.abs(c-5.87)<.075,u=Math.abs(c-3.03)<.072,f=Math.exp(-8*(Math.abs(c%2.93-1.51)-.83)**2),d=Math.sin(a*.08)+Math.cos(a*.212)*.7+s()*2,g=Math.min(1,(yi-c)*1.65+.44);for(let _=0;_<832;_++){const p=(_*832+a)*4,m=(s()+s()-1)*42,y=83-11*f+d*2+m+Math.sin((a+_*.35)*.23)*2+Math.cos(_*Math.PI/64+a*.018)*3,x=(l||h||u&&_>=832*.29&&_<832*.71)&&s()>.036;e.data[p]=x?252+m:g*y,e.data[p+1]=x?(l?190:249)+m:g*(y+2),e.data[p+2]=x?(l?30:244)+m:g*(y+8),e.data[p+3]=255}}const r=sa(832);r.putImageData(e,0,0);for(let a=0;a<39e3;a++){const c=s()*832,l=s()*832,h=s()*2.4+.3;r.fillStyle=s()>.44?"rgba(221,211,191,.12)":"rgba(22,19,16,.19)",r.fillRect(c,l,h,h*(.32+.48*s()))}for(let a=0;a<10;a++){let c=s()*832,l=s()*832;r.strokeStyle="rgba(9,9,12,.45)",r.lineWidth=s()*2+.6,r.beginPath(),r.moveTo(c,l);for(let h=0;h<7;h++)c+=s()*10-4,l+=s()*12,r.lineTo(c,l);r.stroke()}for(let a=0;a<4;a++){const c=a%2*832,l=Math.floor(a/2)*832;if(t.drawImage(r.canvas,c,l),!!a)for(const h of a===3?Fn:[1]){if(t.save(),t.translate(c+832*.5,l+832*.5),t.scale(h*832/12.4,h*832/12),t.translate(1.58,0),t.fillStyle="rgba(255, 254, 239, .86)",t.textAlign="center",t.textBaseline="middle",a===1)t.scale(.019,.048),t.font="bold 100px Arial, sans-serif",t.fillText(zt==="west"?"50":"60",0,2);else if(a===2){t.scale(.017,.034),t.font="800 100px "+hl;const u="천천히";for(let f=0;f<u.length;f++)t.fillText(u[f],0,(f-1)*98)}else t.fill(new Path2D("M0 -3.6 L1 -.5 L.23 -1 L.23 3.6 H-.23 V-1 L-1 -.5 Z"));t.restore()}}return Wl(t)}const h2={west:[[32,"서충주도서관","West Chungju Library"],[462,"원앙길","Wonang-gil"],[1120,"용전리","Yongjeon-ri"],[2134,"국민체육센터","Sports Center"],[2840,"기업도시로","Gieopdosi-ro"],[3600,"첨단산업단지","High-tech Complex"],[4510,"주덕","Judeok"],[5420,"서충주신도시","West Chungju"]],lake:[[28,"충주댐","Chungju Dam","dam"],[630,"충주나루","Chungju Ferry","ferry"],[1730,"계명산","Gyemyeongsan","peaks"],[2790,"산척","Sancheok"],[3580,"호반터널","Hoban Tunnel"],[4360,"충주호 전망대","Lake Observatory"],[5032,"종댕이길","Jongdaengi-gil","peaks"],[5670,"충주댐","Chungju Dam","dam"]],river:[[28,"중앙탑공원","Jungangtap Park"],[630,"탄금호 조정장","Rowing Center"],[1440,"남한강","Namhangang River"],[2210,"창동리","Changdong-ri"],[2790,"탄금호 강변교","Riverside Bridge"],[3610,"하방 습지","Habang Wetland"],[4360,"탄금공원","Tangeum Park"],[5280,"탄금대","Tangeumdae"]],spa:[[28,"수안보온천","Suanbo Hot Springs"],[630,"벚꽃길","Cherry Blossom Rd."],[1370,"석문천","Seokmuncheon"],[2110,"포암산","Poamsan","peaks"],[2890,"송림 고갯길","Pine Pass"],[3580,"월악터널","Worak Tunnel"],[4360,"미륵대원지","Mireukdaewonji"],[5370,"물탕공원","Multang Park"]]};function u2(i,t){if(i.save(),i.translate(886,192),i.strokeStyle="#fffdeb",i.fillStyle="#133e80",i.lineWidth=7,i.beginPath(),i.arc(0,0,87,0,Math.PI*2),i.fill(),i.stroke(),i.fillStyle=i.strokeStyle,t==="peaks")i.fill(new Path2D("M-67 33 L-24 -42 L21 33 Z M5 -13 L25 -48 L68 33 H32 Z")),i.fillStyle="#133e80",i.fill(new Path2D("M-44 -2 L-24 -28 L-4 -1 L-23 -11 Z"));else{if(t==="dam"){i.fillRect(-56,-38,112,11);for(const e of[-44,-15,15,44])i.fillRect(e-7,-34,14,48)}else i.fill(new Path2D("M-62 -7 H61 L42 17 H-44 Z M-35 -35 H25 L44 -15 H-35 Z")),i.fillRect(-27,-53,19,19);for(const e of[27,42]){i.beginPath(),i.moveTo(-49,e);for(let n=-49;n<49;n+=24)i.quadraticCurveTo(n+12,e+10,n+24,e);i.stroke()}}i.restore()}function f2(i){const t=sa(2048),e=(l,h,u,f)=>[l/2048,1-(h+f)/2048,(l+u)/2048,1-h/2048],n=i.map(([,l,h,u],f)=>{const d=f%2*1024,g=Math.floor(f/2)*384;t.save(),t.translate(d,g);const _=t.createLinearGradient(0,0,0,384);_.addColorStop(0,"#007c54"),_.addColorStop(1,"#005c49"),t.fillStyle=_,t.beginPath(),t.roundRect(8,8,1008,368,22),t.fill(),t.strokeStyle="#fffde9",t.lineWidth=10,t.beginPath(),t.roundRect(21,21,982,342,16),t.stroke(),t.fillStyle="#fffdeb",t.textAlign="center";const p=u?501:605,m=u?539:722;return t.font="750 164px "+hl,t.fillText(l,p,200,m),t.font="bold 70px sans-serif",t.fillText(h,p,304,m),t.fillRect(119,127,39,186),t.fill(new Path2D("M139 62 L222 186 L139 148 L56 186 Z")),u&&u2(t,u),t.restore(),e(d,g,1024,384)}),s=Fn.map((l,h)=>{const u=h*256;return t.save(),t.translate(u+128,1792),t.scale(l,1),t.fillStyle="#ffcb22",t.fillRect(-112,-190,224,380),t.fillStyle="#181a22",t.fill(new Path2D("M-112 -190 H-13 L112 -14 V14 L-13 190 H-112 L20 0 Z")),t.restore(),e(u+16,1602,224,380)});t.fillStyle="#fffaf4",t.strokeStyle="#e33829",t.lineWidth=40,t.beginPath(),t.arc(768,1792,213,0,2*Math.PI),t.fill(),t.stroke(),t.textAlign="center",t.font="bold 280px sans-serif",t.fillStyle="#15161c",t.fillText(zt==="west"?"50":"60",768,1887),t.save(),t.translate(1280,1792),t.fillStyle="#ffcb23",t.strokeStyle="#cd3028",t.lineJoin="round",t.lineWidth=43;const r=new Path2D("M0 -200 L215 174 H-215 Z");t.fill(r),t.stroke(r),t.strokeStyle="#161823",t.lineWidth=32,t.stroke(new Path2D("M-42 125 V112 C-42 77 42 73 42 46 C42 11 -22 16 -22 -21")),t.fillStyle=t.strokeStyle,t.fill(new Path2D("M-22 -82 L-62 -5 H18 Z")),t.restore();const o=(l,h,u,f)=>(t.fillStyle=u,t.fillRect(1544,l,496,h),t.lineWidth=5,t.strokeStyle="#fffde7",t.strokeRect(1552,l+8,480,h-16),t.fillStyle=t.strokeStyle,t.font="700 110px "+hl,t.fillText(f,1792,l+120,445),e(1544,l,496,h)),a=o(1546,225,"#834528",Hn[zt][0]);t.font="bold 50px sans-serif",t.fillText(Hn[zt][2],1792,1743,440);const c=o(1820,154,"#363c42",zt==="spa"?"월악터널":"호반터널");return{map:Wl(t),boards:n,chevrons:s,attraction:a,portalName:c,limit:e(512,1536,512,512),bends:e(1024,1536,512,512)}}function d2(i,t,e,n){const{at:s,forward:r}=i,o=11974329;t.beam(s(6.54,-.9),s(6.54,7.95),.32,.32,o,r),t.beam(s(6.54,3.95),s(4.9,5.73),.17,.17,o);for(const a of[5.71,7.62])t.beam(s(-1.45,a),s(6.58,a),.19,.19,o);t.beam(s(-1.56,6.63,-.15),s(5.96,6.63,-.15),.09,2.8,7371129),e.quad(s(-1.64,5.19,-.21),s(6.04,5.19,-.21),s(6.04,8.07,-.21),s(-1.64,8.07,-.21),_a,n)}function Co(i,t,e,n,s,r,o){const a=6.55*t,c=e>2?2.15:1.24;r.beam(i.at(a,-1),i.at(a,c+n*.45),.085,.085,11515582,i.forward);const l=(h,u)=>i.at(a+h,c+u,-.1+h*.19*t);o.quad(l(-e/2,0),l(e/2,0),l(e/2,n),l(-e/2,n),_a,s)}function p2(){const i=sa(128),t=i.createRadialGradient(64,64,0,64,64,63);t.addColorStop(0,"#ffdfabed"),t.addColorStop(.14,"#ffdaaadd"),t.addColorStop(.36,"#ffcf90a5"),t.addColorStop(.62,"#ffbd7546"),t.addColorStop(.84,"#ffb67110"),t.addColorStop(1,"#ffb67100"),i.fillStyle=t,i.fillRect(0,0,128,128);const e=Wl(i);return e.anisotropy=2,new Ce({map:e,transparent:!0,opacity:0,depthWrite:!1,blending:vr,polygonOffset:!0,polygonOffsetFactor:-.15,polygonOffsetUnits:-1})}function m2(i,t,e){const s=o=>.5+(o-t*3.55)/15;let r=ln(i.distance-14);for(let o=-14;o<14;o+=2){const a=ln(i.distance+o+2),c=.5+o/28,l=(u,f,d)=>{e.quad(r.at(u,d),r.at(f,d),a.at(f,d),a.at(u,d),_a,[s(u),c,s(f),c+1/14])};l(-yi,yi,0);const h=pa.some(u=>r.distance>=u-6&&r.distance<u+6);zt==="west"&&!h&&(t>0?l(6.4,10.39,.11):l(-10.39,-6.4,.11)),r=a}}function ra(i,t,e,n,s){m2(i,t,s);const r=(a,c)=>i.at(t*a,c),o=8949917;e.beam(r(6.44,-1.2),r(6.44,.64),.33,.33,o,i.forward),e.beam(r(6.44,.5),r(6.44,7.2),.155,.155,o,i.forward),e.beam(r(6.46,7.15),r(5.86,8.04),.13,.13,o),e.beam(r(5.91,8.02),r(3.58,8.53),.12,.12,o),e.beam(r(4.12,8.46),r(2.99,8.52),.44,.17,4737361),n.beam(r(4.02,8.355),r(3.08,8.415),.38,.067,16772538)}function g2(i,t){const{at:e}=i;for(const n of Fn)t.quad(e(-.064,0,n*.112),e(.064,0,n*.112),e(.064,.037,n*.048),e(-.064,.037,n*.048),16764514);t.quad(e(-.064,.037,-.048),e(.064,.037,-.048),e(.064,.037,.048),e(-.064,.037,.048),12034946)}function _2(i,t){const e=i.at;t.beam(e(6.9,-1.6),e(6.9,10),.21,.21,7827304,i.forward);for(let s=0;s<6;s++){const r=.25+s*.22;t.beam(e(6.9,r),e(6.9,r+.22),.24,.24,s%2?16758302:2894117,i.forward)}t.beam(e(5.6,9.3),e(8.2,9.3),.16,.14,4801608);const n=ln(i.distance+40);for(const s of[5.8,7.95]){if(t.beam(e(s,9.25),e(s,9.61),.13,.13,3486522,i.forward),i.distance===1640||i.distance===5440)continue;const r=e(s,9.62),o=n.at(s,9.62);let a=r;for(let c=1;c<=6;c++){const l=c/6,h=r.clone().lerp(o,l);h.y-=3.6*l*(1-l),t.beam(a,h,.032,.032,2959154),a=h}}}function v2(i,t,e){const n=ln(e),s=16117468;for(const r of Fn){const o=(a,c)=>n.at(r*a,c);i.beam(o(7.72,-2.3),o(7.72,11),2.6,1.53,s,n.right),i.beam(o(7.72,10.5),o(1.87,53),2.53,1.44,s,n.right),t.beam(o(1.87,53),o(1.87,53.42),.28,.28,16724e3);for(const a of Fn)for(let c=0;c<11;c++){const l=23+c*2.69,h=o(7.72-(l-10.5)*5.85/42.5,l),u=ln(e+a*(23+c*10)).at(6.67*r,0);i.beam(h,u,.15,.15,s)}}i.beam(n.at(-8.5,-1.8),n.at(8.5,-1.8),3.25,2.05,11578540),i.beam(n.at(-6.89,17),n.at(6.89,17),2.4,1.46,s),i.beam(n.at(-2.47,50.5),n.at(2.47,50.5),2.46,2,s)}function le(i,t,e,n,s,r,o,a,c){i.quad(t.at(n,s),t.at(r,o),e.at(r,o),e.at(n,s),a,void 0,c)}function x2(i,t,e,n,s){const r=6.1*e;s?(le(n,i,t,r,-.1,r,.46,11775915),le(n,i,t,r,.46,r+.52*e,.46,15656157),le(n,i,t,r,.77,r,.85,11384518),le(n,i,t,r,1.15,r,1.3,12798512),le(n,i,t,r,1.3,r+.17*e,1.3,16747341),le(n,i,t,6.88*e,0,6.88*e,-1.76,8885928),le(n,i,t,r,0,6.88*e,0,13552068)):(le(n,i,t,r,.41,r-.07*e,.51,9934235),le(n,i,t,r-.07*e,.51,r+.023*e,.62,14145497),le(n,i,t,r+.023*e,.62,r-.06*e,.72,12369098),le(n,i,t,r-.06*e,.72,r+.12*e,.76,15131606),le(n,i,t,r+.12*e,0,r+.12*e,-1.2,6381158))}function ki(i,t=7.8,e=6.7){return[Math.cos(Math.PI*i)*t,2.5+Math.sin(Math.PI*i)*e]}function M2(i,t,e,n,s){const r=ln(i.distance+(i.distance===In?-1.35:1.35)),o=(a,c)=>r.at(...ki(a,7.8+c,6.7+c));if(i.distance===In){const a=(c,l)=>r.at(c,l,-.06);n.quad(a(-2,9.32),a(2,9.32),a(2,10.56),a(-2,10.56),_a,s)}for(let a=0;a<20;a++){const c=a/20,l=(a+1)/20;t.quad(o(c,0),o(l,0),o(l,1.7),o(c,1.7),11052712),t.quad(o(c,1.7),o(l,1.7),i.at(...ki(l,9.5,8.4)),i.at(...ki(c,9.5,8.4)),7697527),t.quad(o(c,0),o(l,0),i.at(...ki(l)),i.at(...ki(c)),5461606),e.quad(o(c,0),o(l,0),o(l,-.14),o(c,-.14),16761974)}for(const a of Fn){t.beam(r.at(8.65*a,-1.5),r.at(8.65*a,2.5),1.7,2,11052712,r.right);for(let c=0;c<5;c++){const l=(6.46+c*.265)*a;e.beam(r.at(l,.1),r.at(l+.21*a,1.2),.28,.28,c%2?1973284:16758318)}}}function y2(i,t,e){const n=a=>.92+.24*Math.cos((a-In-3)*Math.PI/6),s=n(i.distance),r=n(t.distance);function o(a,c,l,h,u){le(e,i,t,a,c,l,h,new Ct(u).multiplyScalar(s),new Ct(u).multiplyScalar(r))}for(let a=0;a<16;a++){const[c,l]=ki(a/16),[h,u]=ki((a+1)/16),f=Math.min(a,15-a),d=[10791340,8882833,4539473,5328466,4276555,2434097,3025717,3355196][f];o(c,l,h,u,d)}for(const a of Fn){const c=7.8*a;if(le(e,i,t,6.15*a,-.05,6.15*a,.42,5790308),le(e,i,t,6.15*a,.42,c,.42,8750739),o(c,.42,c,1.2,5462630),o(c,1.2,c,1.58,2515583),le(e,i,t,c,1.58,c,1.66,10278890),o(c,1.66,c,2.5,11907756),(i.distance-In)%6===0){const l=c-.018*a;e.quad(i.at(l,.42),i.at(l,2.5),i.at(l,2.5,.05),i.at(l,.42,.05),6842484)}if((i.distance-In)%60===30){const l=(h,u)=>i.at((7.8-u)*a,h);e.beam(l(.47,.14),l(1.75,.14),.27,.8,11223097,i.forward),e.beam(l(1.56,.15),l(1.7,.15),.3,.74,16747106,i.forward),e.beam(l(2.22,.71),l(2.61,.71),1.42,.08,561012,i.forward),e.beam(l(2.39,.89),l(2.45,.89),.59,.1,15400942,i.forward);for(const h of Fn)e.beam(l(2.42,.33),l(2.42+.12*h,.58),.11,.06,15400942)}le(e,i,t,6*a,7,5.42*a,7.24,2696496),(i.distance-In)%12<6&&(le(e,i,t,5.96*a,6.97,5.48*a,7.15,16761464),le(e,i,t,5.89*a,6.95,5.55*a,7.08,16775899),le(e,i,t,6.14*a,.33,6.14*a,.38,16759625))}}function S2(i,t,e,n,s){const r=i.distance,o=pa.find(c=>Math.abs(r-c)<=14),a=o!==void 0&&r>=o-6&&r<o+6;for(const c of Fn){if(a){if(le(e,i,t,c*6.2,0,c*43,0,5593448),r===o){const l=(h,u)=>i.at(c*h,.015,u);e.quad(l(6.26,0),l(40,0),l(40,.14),l(6.26,.14),16766042)}(r===o-6||r===o+4)&&le(e,i,t,c*6.3,.007,c*40,.007,7829630)}else if(le(e,i,t,c*6.2,-.12,c*6.2,.115,8358289),le(e,i,t,c*6.2,.115,c*6.4,.115,13158852),le(e,i,t,c*6.4,.11,c*8.8,.11,r%4?11250342:11711150),le(e,i,t,c*8.8,.112,c*9.1,.112,14200651),le(e,i,t,c*9.1,.11,c*10.39,.11,r%4?10000536:10658466),le(e,i,t,c*10.39,.11,c*10.39,-.15,6777710),r%20===4){const l=(h,u)=>i.at(h*c,.016,u);e.quad(l(5.98,0),l(6.19,0),l(6.19,.68),l(5.98,.68),2106155)}if(o!==void 0&&(r===o+8||r===o-12))for(let l=0;l<2;l++){const h=c*(6.58+l*1.83);e.beam(i.at(h,.1),i.at(h,.85),.14,.14,3556176),n.beam(i.at(h,.65),i.at(h,.74),.16,.16,16761395)}}if(o!==void 0){if([6,8,-10,-8].includes(r-o))for(let c=-6;c<=6;c++){const l=c*.9;le(e,i,t,l-.23,.025,l+.23,.025,14737110)}if(r===o-12){const c=(l,h)=>i.at(l,.025,h);e.quad(c(.25,.5),c(5.95,.5),c(5.95,.88),c(.25,.88),16052702)}if(r===o+6){e.beam(i.at(6.68,0),i.at(6.68,7.3),.21,.21,8685451),e.beam(i.at(6.68,6.68),i.at(.6,6.68),.17,.17,9475743),e.beam(i.at(6.68,5.51),i.at(5.26,6.68),.16,.16,8423307);for(const l of[1.55,4.47]){e.beam(i.at(l-.7,6.23),i.at(l+.7,6.23),.32,.52,1383203),e.beam(i.at(l-.76,6.5,-.11),i.at(l+.76,6.5,-.11),.56,.06,2370355);for(let h=-1;h<=1;h++){const u=f=>i.at(l+h*.44+Math.cos(f)*.173,6.22+Math.sin(f)*.173,-.18);for(let f=0;f<6;f++)n.quad(u(f*Math.PI/6),u((f+1)*Math.PI/6),u(-(f+1)*Math.PI/6),u(-f*Math.PI/6),h===1?3538861:h===0?3749679:4072229)}}}}else r%40===16&&(ra(i,1,e,n,s),r%80===16&&ra(i,-1,e,n,s))}function b2(i){const t=h2[zt],e=f2(t),n={vertexColors:!0,side:Ie},s=new Cr({...n,map:l2(),specular:526344,shininess:22}),r=p2(),o=new Ne(n),a=new Ce(n),c=new Ce({...n,map:e.map,alphaTest:.4}),l=new me;l.name="Chungju lakeside highway",i.add(l);const h=[0,Eu,In,hc,Ue];for(let u=250;u<Ue;u+=250)h.includes(u)||h.push(u);h.sort((u,f)=>u-f);for(let u=1;u<h.length;u++){const f=h[u-1],d=h[u],g=(zt==="river"||zt==="lake")&&f>=Eu&&f<In,_=(zt==="spa"||zt==="lake")&&f>=In&&f<hc,p=new ir,m=new ir,y=new ir,x=new ir,v=new ir,E=M=>M>=f&&M<d;let w=ln(f);for(let M=f;M<d;M+=2){const P=ln(M+2),z=.99+Math.sin(M*.19)*.016,O=$=>_?new Ct(14212590).multiplyScalar(1+.15*Math.cos(($-In-3)*Math.PI/6)):new Ct().setScalar(z);if(p.quad(w.at(-yi,0),w.at(yi,0),P.at(yi,0),P.at(-yi,0),O(M),c2(M),O(M+2)),M%12===6&&g2(w,y),zt==="west")S2(w,P,m,y,x);else if(_)y2(w,P,y);else{for(const $ of Fn){if(x2(w,P,$,m,g),M%4===0){const k=6.22*$;m.beam(w.at(k,g?.4:-.25),w.at(k,g?1.27:.7),.14,.15,8948370,w.forward)}if(M%12===0){const k=6.065*$,H=g?.84:.71;y.quad(w.at(k-.072,H),w.at(k+.072,H),w.at(k+.072,H+.14),w.at(k-.072,H+.14),$<0?16759616:16775401)}}if(g){if(M%64===0&&m.beam(w.at(0,-22),w.at(0,-1.2),7.5,2.2,11249573,w.forward),M%40===0)for(const $ of Fn)ra(w,$,m,y,x)}else{if(M%40===0&&(M>=800&&M<=1640||M>=4760&&M<=5440)&&_2(w,m),M%20===0){const $=_e(M+18).forward.dot(_e(M-18).right);Math.abs($)>.114&&Co(w,-Math.sign($),.82,1.35,e.chevrons[$>0?1:0],m,v)}(M===20||M>24&&M%48===24&&(M<720||M>5480||M%96===24))&&ra(w,1,m,y,x)}}w=P}for(const M of[15,748,1812,2860,3510,4340,5130])E(M)&&Co(ln(M),1,1.08,1.08,e.limit,m,v);for(const M of[163,1102,1410,2106,2498,4624,5450])zt!=="west"&&E(M)&&Co(ln(M),1,1.36,1.36,e.bends,m,v);for(const M of[106,1150,4568])zt!=="west"&&E(M)&&Co(ln(M),M===1150?-1:1,2.96,1.34,e.attraction,m,v);t.forEach(([M],P)=>{E(M)&&d2(ln(M),m,v,e.boards[P])});for(const M of[3090,3420])zt==="lake"&&E(M)&&v2(m,y,M);for(const M of[In,hc])(zt==="lake"||zt==="spa")&&E(M)&&M2(ln(M),m,y,v,e.portalName);const A=new Ti;A.name="Road "+f+"–"+d,A.position.copy(_e((f+d)/2).position);const C=new me,b=p.mesh(s,A.position);if(b.receiveShadow=!0,C.add(b),m.points.length){const M=m.mesh(o,A.position);M.castShadow=!0,C.add(M)}if(y.points.length&&C.add(y.mesh(a,A.position)),x.points.length){const M=x.mesh(r,A.position);M.renderOrder=-1,C.add(M)}v.points.length&&C.add(v.mesh(c,A.position)),A.addLevel(C,0),A.addLevel(new me,g?1700:990,.05),l.add(A)}return{asphalt:s,lampPools:r}}const Ir=new N(0,1,0),ci=[-1,1],Xl=16305542,$e=12038051,gi=14866884,ii=5591386,wu=2444857,xn=(i,t)=>i.clone().addScaledVector(Ir,t),re=(i,t,e=0)=>{const{position:n,right:s}=_e(i);return n.addScaledVector(s,t).addScaledVector(Ir,e)};function Xn(i,t,e=0){const{position:n,forward:s,right:r}=_e(i),o=n.addScaledVector(r,t);r.applyAxisAngle(Ir,e);const a=s.setY(0).normalize().negate().applyAxisAngle(Ir,e);return(c,l,h)=>xn(o,l).addScaledVector(r,c).addScaledVector(a,h)}function ql(i){const t=new pn(i.canvas);return t.colorSpace=Ae,t.anisotropy=4,t}class ns{group=new me;boxes=[];spheres=[];trees=[];windows=[];beam(t,e,n,s,r){const o=new se().lookAt(t,e,t.x===e.x&&t.z===e.z?new N(0,0,1):Ir);o.scale(new N(n,s,t.distanceTo(e))).setPosition(t.clone().lerp(e,.5)),(r===Xl?this.windows:this.boxes).push({transform:o,tint:r})}box(t,e,n,s,r,o,a,c){this.beam(t(e,n,s-a/2),t(e,n,s+a/2),r,o,c)}sphere(t,e,n,s,r){this.spheres.push({transform:new se().makeScale(e,n,s).setPosition(t),tint:r})}tree(t,e,n){for(let s=0;s<3;s++){const r=new se().makeRotationY(s*1.0472+t.x).scale(new N(1.45*e,e,1)).setPosition(xn(t,.5*e));this.trees.push({transform:r,tint:n})}}sign(t,e,n,s,r,o,a,c=!1){const l=document.createElement("canvas").getContext("2d");l.canvas.width=640,l.canvas.height=208,l.fillStyle=a,l.fillRect(0,0,640,208),l.strokeStyle=l.fillStyle=o,l.lineWidth=4,l.strokeRect(9,9,622,190);const h=c?383:320;if(c){l.lineWidth=9,l.lineCap="round",l.beginPath(),l.ellipse(95,126,54,23,0,-.56,3.72);for(const f of[72,95,118])l.moveTo(f,56),l.bezierCurveTo(f-23,81,f+23,95,f,119);l.stroke()}l.font='800 98px "Pretendard Variable","Noto Sans CJK KR",sans-serif',l.textAlign="center",l.fillText(s,h,116,c?422:555),l.font="bold 33px sans-serif",l.fillText(r,h,165,c?422:555);const u=new $t(new Oe(n,n*208/640),new Ce({map:ql(l)}));u.position.copy(t),u.lookAt(e.clone().setY(t.y)),this.group.add(u)}install(t,e,n,s){const r=new Ne({flatShading:!0});function o(c,l,h){const u=new ai(l,h,c.length);return c.forEach(({transform:f,tint:d},g)=>{u.setMatrixAt(g,f),u.setColorAt(g,new Ct(d))}),u.receiveShadow=u.castShadow=!0,u}this.boxes.length&&this.group.add(o(this.boxes,new dn,r)),this.windows.length&&this.group.add(o(this.windows,new dn,new Ce)),this.spheres.length&&this.group.add(o(this.spheres,new wi(1,1),r)),this.trees.length&&s&&this.group.add(o(this.trees,new Oe,s));const a=new Ti;a.position.copy(_e(e).position),this.group.position.copy(a.position).negate(),a.addLevel(this.group,0),a.addLevel(new me,n,.08),t.add(a)}}function E2(){const i=document.createElement("canvas").getContext("2d");i.canvas.width=512,i.canvas.height=384;let t=1250;const e=()=>ie.seededRandom(t++);i.strokeStyle="#594848";const n=(s,r,o,a,c)=>{i.beginPath(),i.lineWidth=c,i.moveTo(s,r),i.lineTo(o,a),i.stroke()};n(256,387,245,234,18);for(let s=0;s<23;s++){const r=e()*Math.PI*2,o=251+Math.cos(r)*e()*164,a=130+Math.sin(r)*e()*78,c=216+o/7;n(248,266+e()*39,c,219,9),n(c,219,o,a,4)}for(let s=0;s<128;s++){const r=s*2.4,o=e()**.55,a=256+Math.cos(r)*o*190,c=139+Math.sin(r)*o*93;for(let l=0;l<241;l++){const h=e()*6.28,u=e()**.69*52,f=Math.min(255,Math.floor(241-.41*c+e()*80));i.fillStyle="rgb("+[f,f,f]+")",i.beginPath(),i.arc(a+Math.cos(h)*u,c+Math.sin(h)*u*.84,e()*3+1.3,0,Math.PI*2),i.fill()}}return new Ne({map:ql(i),alphaTest:.42,side:Ie})}function Tf(i,t,e,n){function s(o,a,c,l){i.box(t,0,o+c/2,0,a,c,a,l)}s(n,9,.54,$e),s(n+.54,8.35,.5,gi),s(n+1.04,7.58,1.3,$e),s(n+2.34,8.35,.4,gi);let r=n+2.74;for(let o=0;o<e;o++){const a=1-o*.092,c=4.54*a,l=(o?.98:2.15)*a;s(r,c,l,$e);for(const h of ci)for(const u of ci)i.box(t,h*(c/2-.085),r+l/2,u*(c/2-.085),.31*a,l,.31*a,gi);r+=l;for(let h=0;h<4;h++)s(r,(5.03+.46*h)*a,.128*a,h===3?gi:ii),r+=.128*a;for(let h=0;h<4;h++)s(r,(7.3-.73*h)*a,.155*a,h%2===0?$e:gi),r+=.155*a}s(r,1.65,.4,gi),s(r+.4,1.21,.75,$e),s(r+1.15,1.54,.24,gi),i.sphere(t(0,r+1.8,0),.58,.6,.58,$e)}function w2(i,t){const e=new ns,n=Xn(87,-19,.24);e.sphere(n(0,-5,0),15,8,23,7441219),e.box(n,0,-4.68,0,17,14,18,5663803),Tf(e,n,7,2.45);for(let r=0;r<12;r++)e.box(n,0,2.34-r*.2,9+r*.4,4.4,.42,.43,$e);for(let r=0;r<23;r++){const o=43+r*5;e.beam(re(o,-19,-5),re(o+5.2,-19,-5),23,10.2,5465656);const a=re(o,-9,.28);e.beam(a,re(o+5.2,-9,.28),2.8,.22,13018759),e.sphere(re(o,-11,.44),.92,.96,1.18,r%3?5009457:7702067),r%2===1&&e.tree(re(o,-26,.1),6+r%4,6649140)}for(const r of[45,128,147])e.tree(re(r,-13,.2),7,10265167);const s=Xn(68,-13.8,.39);e.box(s,0,1.98,0,7.35,2.6,.55,6575186),e.sign(s(0,1.98,.29),s(0,1.98,1),7.15,"중앙탑공원","JUNGANGTAP PARK","#fff4d1","#53372c"),e.box(s,0,.44,0,7.74,.61,1.2,$e),e.install(i,87,735,t)}function T2(i){const t=new ns,e=Xn(779,-16.6,.26);t.box(e,0,-6,0,14,13,16,$e),t.box(e,0,5.55,0,7.2,10.1,7.8,3574438);for(let n=0;n<4;n++){const s=8.4+n*1.2;t.box(e,0,1.1+n*3.2,0,s,.48,9.8,15331579),t.box(e,0,2.69+n*3.2,0,s-.84,2.75,8.47,2050139);for(let r=-2;r<=2;r++)t.box(e,r*s/6,2.69+n*3.2,0,.16,2.75,8.63,13097958)}t.box(e,0,13.74,0,14,.74,11,15790300),t.sign(e(0,9.7,5.2),e(0,9.7,6),11,"탄금호 국제조정경기장","TANGEUM LAKE  •  ROWING","#ffffff","#145989");for(let n=-2;n<=2;n++)t.box(e,n*2.28,16.45,0,.13,5.6,.13,$e),t.box(e,n*2.28+.87,18.34,0,1.7,1.27,.08,[16750159,6740714,16777215,16016453,4230847][n+2]);for(let n=0;n<=5;n++){const s=-40-n*11;for(let r=690;r<1180;r+=8)t.sphere(re(r,s).setY(.11),.36,.35,.36,r%32===18?16777215:16741682)}for(const[n,s,r]of[[769,-45,16760624],[838,-54,16413750],[943,-46,8058623],[1013,-65,16497701]]){const o=(a,c,l)=>re(n+c,s+a).setY(l);t.beam(o(0,-7,.32),o(0,7,.32),1,.48,r);for(const a of[-4,-1.3,1.3,4]){t.sphere(o(0,a,.87),.34,.57,.34,3301519),t.sphere(o(0,a,1.57),.23,.22,.23,16762789);for(const c of ci)t.beam(o(0,a,.89),o(c*3,a+1,.2),.11,.09,4473427),t.beam(o(c*3,a+1,.21),o(c*3.75,a+1.22,.12),.44,.16,r)}}t.install(i,919,720)}function A2(i,t){const e=new ns,n=13081169;for(let s=0;s<68;s++){const r=3740+s*6,o=(l,h,u=0)=>re(l,-16-3*Math.sin(l*.052)+u).setY(h),a=o(r,3.74),c=o(r+6,3.74);e.beam(a,c,3.76,.41,10646601);for(const l of ci){const h=o(r,4.87,l*1.7);e.beam(o(r,.1,l*1.7),h,.17,.17,7755069),e.beam(h,o(r+6,4.87,l*1.7),.12,.12,11962708)}if(!(Math.sin(s*.42)<-.32)){e.sphere(o(r,.05,-13),9.6,1.6,8.15,7373117),s%6===0&&e.tree(o(r,1,-15),7,7506503);for(let l=0;l<17;l++){const h=o(r+l*.37,.95,-8+Math.cos(s*l)),u=xn(h,2.15+1.02*Math.sin(s+l)).addScaledVector(_e(r).right,-.55);e.beam(h,u,.14,.15,9076793),e.beam(u,xn(u,.84),.28,.28,n)}}}e.install(i,3940,720,t)}function R2(i,t){const e=new ns;for(let s=0;s<90;s++){const r=4500+5*s,o=(a,c,l,h,u)=>e.beam(re(r,a,c),re(r+5.2,a,c),l,h,u);o(-16,-6.8,17,13.6,6587194),o(-10,.14,4,.27,11884361),o(-10,.29,.12,.02,16764756),s%2===0&&e.tree(re(r,-20),6.6+.6*Math.sin(s),s%3?7114300:9602621),s%3===0&&e.sphere(re(r,-13,.5),1.2,1,1.35,4743981);for(let a=0;a<6;a++){const c=re(r+a*.82,-23+Math.cos(r+a)),l=xn(c,1.56+.6*Math.sin(r*a)).addScaledVector(_e(r).right,-.31);e.beam(c,l,.09,.09,10063943),e.beam(l,xn(l,.6),.16,.16,14136164)}}const n=Xn(4560,-15.7,.35);e.box(n,0,.69,0,8,1.55,7,$e);for(const s of ci){const r=o=>n(s*(2.5*Math.cos(o)+1.68),6+4.8*Math.sin(o),s*1.5*Math.sin(2*o));for(let o=0;o<36;o++)e.beam(r(o*Math.PI/18),r((o+1)*Math.PI/18),.55,.64,s<0?15287588:4365748)}e.sign(n(0,1.7,3.6),n(0,1.7,5),7.3,"탄금공원","TANGEUM PARK","#fffbe2","#215c48"),e.install(i,4720,670,t)}const ko=[16760277,16764633,16755395,16768989];function C2(i,t){const e=new ns;for(const n of ci)for(let s=0;s<58;s++){const r=698+s*10.6+n*3;e.tree(re(r,n*(8.6+.6*Math.sin(s*3)),n<0?-.64:-.28),9.5+1.3*Math.sin(s),ko[s%4]);const o=re(r,n*9);e.beam(o,re(r+11,n*9),3,.19,12957087),e.sphere(re(r+5,n*8.8,.32),.9,.71,2.8,6452277)}e.install(i,1e3,720,t)}function P2(i,t){const e=document.createElement("canvas").getContext("2d");e.canvas.width=e.canvas.height=64;const n=e.createRadialGradient(32,32,1,32,32,32);n.addColorStop(0,"#ffffffff"),n.addColorStop(.45,"#ffffff9a"),n.addColorStop(1,"#ffffff00"),e.fillStyle=n,e.fillRect(0,0,64,64);const s=new he,r=new fn(new Float32Array(270),3);r.setUsage(Id),s.setAttribute("position",r);const o=new Yu(s,new qu({map:ql(e),size:5.4,transparent:!0,depthWrite:!1,opacity:.124,color:16773864}));return o.position.copy(t(0,1.67,0)),o.frustumCulled=!1,i.group.add(o),a=>{if(i.group.visible){for(let c=0;c<r.count;c++){const l=(c*.381966+a*.13)%1,h=c*1.73+l*1.1,u=1.3+Math.cos(c)+l*2.1;r.setXYZ(c,u*Math.cos(h)+l*2,8*l*l,u*Math.sin(h))}r.needsUpdate=!0}}}function L2(i,t,e,n,s){const r=Xn(t,19,-.065),o=e*3.55,a=[15390129,11366754,13880254][n],c=[8736058,14989696,3303292][n];i.box(r,0,o/2-.8,0,16,o+1.6,20,a),i.box(r,0,o+.26,0,16.55,.58,20.55,c),i.box(r,2,o+1.35,-1,7,2.44,8,a),i.box(r,2,o+2.63,-1,7.35,.34,8.35,ii);for(let l=0;l<e;l++){const h=l*3.55+1.95;for(let u=0;u<5;u++){const f=(l*23+u*3+n)%7===0?Xl:2573137,d=(u-2)*2.96,g=(u-2)*3.86;i.box(r,d,h,10.08,2.1,2.07,.18,f),i.box(r,d,h,10.22,.085,2.12,.21,a),i.box(r,-8.12,h,g,.22,2.13,2.73,f),i.box(r,-8.28,h-.88,g,.54,.19,3.06,c),i.box(r,-8.26,h,g,.09,2.2,.1,a)}i.box(r,-8.1,h+1.54,0,.45,.29,20.1,c),i.box(r,0,h+1.54,10.15,16.3,.23,.4,c)}i.box(r,-9.38,3.22,.26,3.21,.29,7.42,c);for(const l of ci)i.box(r,-10.68,1.4,l*3.12,.29,3.42,.29,c);s&&(i.box(r,-1.2,o-1.6,10.62,12.9,4.38,.58,ii),i.sign(r(-1.2,o-1.6,10.95),r(-1.2,o-1.6,12),12.7,s,"SUANBO  •  HOT SPRINGS","#fff9e4",n===0?"#99201b":"#225269",!0))}function Tu(i,t,e){const n=new ns,s=e===0;for(let l=0;l<14;l++){const h=e+44+23*l;l%4===3?(n.tree(re(h,13,-.17),10,ko[l%3]),n.tree(re(h-6,21,-.25),9.4,7505981)):L2(n,h,3+(l+1)%4,l%3,l===0?s?"온천호텔":"가족온천":l===8?"온천탕":void 0),n.beam(re(h-12,9,-.39),re(h+12,9,-.39),3.4,.91,13809564),l>0&&n.tree(re(h+11,8.92),6.26,ko[l%4])}for(let l=0;l<46;l++){const h=e+20+l*8;n.beam(re(h,-13,-3.31),re(h+8.2,-13,-3.31),11.5,6.81,8228684),n.beam(re(h,-9,.19),re(h+8.2,-9,.19),3.39,.26,14139301),(l>10||l===0)&&(n.tree(re(h,-13),7.83+1.04*Math.sin(l),ko[l%4]),n.sphere(re(h+3,-12,.55),1.36,.86,2.73,4743982))}const r=Xn(e+44,19,-.065);n.box(r,0,1.35,10.51,5.44,2.75,.46,ii),n.box(r,0,1.34,10.8,4.46,2.57,.14,3429989),n.box(r,0,1.34,10.91,.18,2.62,.11,gi),n.box(r,0,3.12,11.7,8.61,.61,3.91,8926499),n.box(r,0,.11,11.8,8.87,.43,4.2,$e);for(const l of ci)n.box(r,l*3.87,1.44,13.3,.34,3.22,.34,ii),n.box(r,l*2.83,2.75,13.3,1.47,.16,.17,Xl),n.tree(re(e+24,19+l*6),5.65,l===1?8496724:6850370);const o=Xn(e+68,-15,.31);n.box(o,0,.31,0,11,.56,11,$e),n.box(o,0,.92,0,10,.72,10,ii),n.box(o,0,1.31,0,9.2,.14,9.2,6665665);for(let l=0;l<19;l++){const h=l*2*Math.PI/19;n.sphere(o(4.8*Math.sin(h),1.38,4.8*Math.cos(h)),1.13,.86,1.11,l%2?$e:ii)}const a=P2(n,o),c=Xn(e+51,-14.8,.41);for(const l of ci){n.box(c,4.26*l,3,0,.59,5.77,.59,10171686),n.box(c,4.26*l,.77,0,1.04,1.51,1.04,$e),n.box(c,4.26*l,5.55,0,1.03,.69,.86,wu);for(let h=0;h<5;h++){const u=f=>c(l*f*1.35,6.9+.028*f**2,0);n.beam(u(h),u(h+1),4.15,.45,ii),n.beam(xn(u(h),-.26),xn(u(h+1),-.26),3.88,.24,wu),n.beam(xn(u(h),.25),xn(u(h+1),.25),2.73,.42,3684423),n.beam(xn(u(h),.51),xn(u(h+1),.51),1.29,.27,ii)}}return n.box(c,0,6.11,0,11,.99,1.87,10171686),n.sign(c(0,5.29,1.09),c(0,5.29,2),7.85,s?"수안보":"물탕공원",s?"SUANBO":"MULTANG PARK","#ffefcf","#8b2726",!0),n.install(i,e+184,709,t),a}function D2(i,t){const e=new ns,n=Xn(4528,19,-.3);e.box(n,0,-1.31,0,16,4.45,20,6715204),Tf(e,n,5,.96);const s=Xn(4514,14,-.36);e.box(s,0,1.53,0,8.71,3.6,.74,$e),e.sign(s(0,1.77,.39),s(0,1.77,1),8.61,"미륵대원지","MIREUKDAEWON TEMPLE SITE","#fff3d6","#6f4128");for(let r=0;r<14;r++){const o=4500+r*8;e.tree(re(o,-11,-1.1),8.13+.94*Math.sin(r),8819527),e.tree(re(o,28,-.16),9.2,5467193),r>4&&e.sphere(re(o,11,.39),1.81,1.86,3.17,6254646)}e.install(i,4550,510,t)}function I2(i,t){const e=E2();if(t==="river")return w2(i,e),T2(i),A2(i,e),R2(i,e),s=>{};C2(i,e),D2(i,e);const n=[Tu(i,e,0),Tu(i,e,5460)];return s=>{for(const r of n)r(s)}}const{damp:uc,smoothstep:Po,lerp:fc}=ie,sr=new N(0,1,0);function U2(){const i=document.createElement("canvas").getContext("2d");i.canvas.width=i.canvas.height=128;const t=i.createRadialGradient(64,64,10,64,64,64);t.addColorStop(0,"#030306ff"),t.addColorStop(.65,"#010102fa"),t.addColorStop(1,"#01010300"),i.fillStyle=t,i.fillRect(0,0,128,128);const e=new $t(new Oe(3.7,7.4),new Ce({map:new pn(i.canvas),transparent:!0,depthWrite:!1}));return e.rotation.x=-Math.PI/2,e.position.set(.1,.02,.19),e}function Yl(i,t={...zn,course:zt}){const e=document.createElement("canvas").getContext("webgl2");if(!e)throw new Error("WebGL 2 unavailable");const n=e.getExtension("WEBGL_debug_renderer_info"),s=n&&/swiftshader|llvmpipe/i.test(e.getParameter(n.UNMASKED_RENDERER_WEBGL));e.getExtension("WEBGL_lose_context")?.loseContext();const r=matchMedia("(pointer:coarse)").matches,o=new mf({antialias:!s&&!r,powerPreference:"high-performance"});o.shadowMap.type=pl;const a=new Qc,c=new nn(54,1,.08,5200);a.fog=new wr(8480377,.00128);const l=new af(16772590,13218507,1.5),h=new No(16764040,2.5);h.castShadow=!0,Object.assign(h.shadow.camera,{left:-28,right:28,bottom:-28,top:28,near:1,far:165}),h.shadow.camera.updateProjectionMatrix(),h.shadow.mapSize.set(1024,1024),h.shadow.normalBias=.045,h.shadow.bias=-3e-4,a.add(l,h,h.target);const u=new c0(16774358,0,60,.59,.76,1.16);a.add(u,u.target);let f=1187;const d=()=>ie.seededRandom(f++),g=_f(a,d),_=Pv(a);let p,m,y,x,v;function E(k){const H=Bv(k);return J=>H(v.time)}function w(k){if(!p||k.course!==v.course){const J=zt,G=new Qc;Jo(k.course),f=4107;try{const dt=b2(G);Jv(G,d);const at=zt==="west"?E(G):zt==="lake"?e2(G):I2(G,zt);zt==="lake"&&a2(G),p&&Oo(p),a.add(G),p=G,m=at,y=dt}catch(dt){throw Oo(G),Jo(J),dt}}const H=Lr[k.paint].hex;if(!x||k.model!==v.model){const J=xf(k.model,H);J.group.traverse(G=>{G instanceof $t&&!G.material.transparent&&(G.castShadow=!0)}),J.group.add(U2()),x&&Oo(x.group),x=J,a.add(J.group)}else x.setColor(H);v={...k}}w(t),i.replaceChildren(o.domElement);let A=!0,C=!1;function b(k){A=k;const H=i.clientWidth,J=i.clientHeight;if(!H||!J)return;c.aspect=H/J,o.shadowMap.enabled=k&&!s;let G=k?275e4:84e4;r&&(G=k?125e4:55e4),s&&(G=k?82e4:36e4,C&&(G=k?29e4:158e3)),o.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt(G/(H*J)))),o.setSize(H,J,!1),c.updateProjectionMatrix()}let M=0,P=0,z=0,O=0;function $(k,H,J,G=1,dt=!1,at=0){s&&(C?k.speed===0:Math.abs(k.speed)>1)&&(C=!C,b(A)),M+=H;const{position:st,forward:Pt,right:Rt}=_e(k.distance);st.addScaledVector(Rt,k.offset);const Wt=Pt.clone().applyAxisAngle(sr,-k.yaw);x.group.position.copy(st),x.group.position.y+=.008,x.group.quaternion.setFromRotationMatrix(new se().lookAt(st,st.clone().add(Wt),sr)),x.update(k.speed,k.steer,k.braking,H);const{lift:qt,hood:it}=Ai[v.model],ct=Math.abs(k.speed)/50,St=1-Po(c.aspect,.5,1.05),bt=(1-Po(J,0,1))*(1-St*.85);H===0&&(P=k.offset,O=0),P=uc(P,k.offset,8,H),O=uc(O,k.yaw,5,H);const Lt=7.12+.4*ct+Math.max(0,1.22-c.aspect)*2,Yt=Pt.clone().applyAxisAngle(sr,-bt*G*.75-O*.6);c.position.copy(st).addScaledVector(Yt,-Lt).addScaledVector(Rt,P-k.offset);const ne=c.position.clone().sub(st).dot(Rt)+k.offset;c.position.addScaledVector(Rt,ie.clamp(ne,-5.1,5.1)-ne),c.position.y+=qt+fc(2.46+St*.74,1.55,bt);const U=st.clone().addScaledVector(Pt,(1-bt)*6).addScaledVector(Rt,Math.min(1,Math.abs(O)*3)*Math.sign(O));if(U.y+=qt*.68+fc(.81-St*.56,.94,bt),c.lookAt(U),c.fov=fc(53+ct*10,40,bt)+St*16,dt){c.position.copy(st).addScaledVector(Wt,.92),c.position.y+=it;const Tt=c.position.clone().addScaledVector(Pt.clone().applyAxisAngle(sr,-O*.85),12);Tt.y-=.96,c.lookAt(Tt),c.fov=64+ct*9+St*18}z=H?uc(z,at,12,H):0,c.rotateOnWorldAxis(sr,z),!dt&&bt&&c.aspect>=1.2?c.setViewOffset(c.aspect,1,-.201*c.aspect*bt,-.091*bt,c.aspect,1):c.view?.enabled&&c.clearViewOffset(),c.updateProjectionMatrix();const ht=ie.euclideanModulo(k.distance,Ue),rt=zt==="river"||zt==="west"?0:Math.min(Po(ht,3668,3682),1-Po(ht,4238,4252)),ot=Math.cos(ht*Math.PI/6),{time:tt,weather:gt}=v;h.target.position.copy(st),gf(a,h,l,tt,gt,rt,ot),u.position.copy(st).addScaledVector(Wt,2.35),u.position.y+=.92,u.target.position.copy(st).addScaledVector(Wt,18),u.intensity=Math.max(29*rt,tt==="night"?82:gt!=="clear"?39:0);const ft=gt==="rain"?1-rt:0,xt=gt==="snow"?1-rt:0;y.asphalt.color.setRGB(1-.28*ft+.33*xt,1-.25*ft+.46*xt,1-.14*ft+.65*xt),y.asphalt.specular.setScalar(.006+.36*ft),y.asphalt.shininess=24+ft*45,y.lampPools.opacity=tt==="night"?ft?.34:.25:tt==="sunset"?.075:tt==="morning"?.035:0,y.lampPools.visible=y.lampPools.opacity>0,g(c,M,tt,gt,rt),m(M),_(k,tt,gt),o.render(a,c)}return{resize:b,draw:$,configure:w}}const It=i=>document.getElementById(i),hn=It("panel"),Wn=It("volume"),qn=It("traffic"),Af=document.querySelectorAll("[data-density]"),is=It("quality"),Gi=It("start"),Or=new Sv;let we="menu",ee={...zn};try{ee=fv(JSON.parse(localStorage.getItem("chungju.trip")??"null"))}catch{}Jo(ee.course);let Wi=!1;const{input:dc,release:xa,lookAngle:N2}=gv(It("touch"),It("scene"),()=>we==="driving"||Qe),F2=vv((i,t)=>Cf({...ee,course:i,departure:t},!0)),oa=mv(i=>Cf(i,!1));function Rf(){It("coordinates").textContent=ee.course==="west"?"37°01′ N   127°50′ E":"36°59′ N   127°59′ E",It("identity").textContent=Hn[ee.course][2].toUpperCase();const i={morning:"아침",day:"한낮",sunset:"선셋",night:"나이트"};It("trip-title").textContent=Hn[ee.course][0]+" "+i[ee.time]+" 드라이브",It("departure").textContent=Nn[ee.departure].name,It("vehicle-name").textContent=Ai[ee.model].name,It("climate-name").textContent=Zo[ee.time]+" · "+Ko[ee.weather]}Rf();function Cf(i,t){if(!Qe){try{Sn?.configure(i)}catch(e){console.error(e),It("picker-error").hidden=!1;return}oa.close(),Jo(i.course),ee={...i};try{localStorage.setItem("chungju.trip",JSON.stringify(ee))}catch{}Rf(),de.model=ee.model,we==="menu"||t?(jl(),de.traffic.reset(),de.distance=Nn[ee.departure].start):de.speed=Math.min(de.speed,Ai[ee.model].top/3.6),we==="menu"?(hn.close(),Br(),Gi.focus({preventScroll:!0})):(kl(de),kr())}}let Sn,de=new ma(ee.model,Ki(qn.value)),$l=0,gr=0,Vs=0,_r=0,Yi=!1,Qe=!1,Pf=0,Ma=0,ul=0,$i=1;const Lf=matchMedia("(min-aspect-ratio:6/5) and (prefers-reduced-motion:no-preference)");let Au=0;function Br(){if(cancelAnimationFrame(Au),we!=="menu"||Qe)return;if(!(ee.model!==zn.model||ee.paint!==zn.paint||ee.course!==zn.course||ee.weather!==zn.weather||ee.time!==zn.time)){It("cover").classList.remove("personal");return}Au=requestAnimationFrame(()=>{if(!(we!=="menu"||Qe||It("cover").classList.contains("tour")))try{Sn??=Yl(It("scene"),ee),Sn.resize(is.value==="high"),de=new ma(ee.model,Ki(qn.value)),de.distance=Nn[ee.departure].start,Sn.draw(de,0,0,1),It("cover").classList.add("personal")}catch{It("cover").classList.remove("personal")}})}Br();function Ws(){clearTimeout(ul),ul=window.setTimeout(()=>{if(!(we!=="menu"||Qe||document.hidden)){if(hn.open||!Lf.matches||!document.hasFocus()||matchMedia("(pointer:coarse)").matches){Ws();return}try{Sn??=Yl(It("scene"),ee),Sn.resize(is.value==="high"),de=new ma(ee.model,Ki(qn.value)),de.distance=Nn[ee.departure].start,Pf=performance.now(),Ma=requestAnimationFrame(Df)}catch{}}},3e4)}function Df(i){const t=(i-Pf)/1e3;if(!(we!=="menu"||Qe)){if(t>14||!Lf.matches||document.hidden){It("cover").classList.remove("tour"),$i=1,Br(),Ws();return}$i=.78+.32*Math.cos(t*.36),de.traffic.advance(de.distance,de.offset,ee.course,1/30),Sn.draw(de,1/30,0,$i),It("cover").classList.toggle("tour",t<12),Ma=requestAnimationFrame(Df)}}Ws();document.addEventListener("visibilitychange",()=>{!document.hidden&&we==="menu"&&!Qe&&!It("cover").classList.contains("tour")&&Ws()});function If(i,t,e){const n=It(i);n.querySelector("use").setAttribute("href","#"+t),n.setAttribute("aria-label",e),n.title=e}function zr(){de.traffic.setDensity(Ki(qn.value));for(const t of Af)t.setAttribute("aria-pressed",String(t.dataset.density===qn.value));const i=Yi||Wn.valueAsNumber===0;Or.volume(i?0:Wn.valueAsNumber/100),It("level").textContent=Wn.value+"%",If("sound",i?"quiet":"speaker",i?"소리 켜기":"음소거");try{localStorage.setItem("chungju.settings",JSON.stringify({muted:Yi,volume:Wn.valueAsNumber,quality:is.value,traffic:qn.value}))}catch{}}Wn.value="55";matchMedia("(pointer:coarse)").matches&&(is.value="low");try{const i=JSON.parse(localStorage.getItem("chungju.settings")??"{}");Number.isFinite(i?.volume)&&(Wn.valueAsNumber=i.volume),(i?.quality==="low"||i?.quality==="high")&&(is.value=i.quality),qn.value=Ki(i?.traffic),Yi=i?.muted===!0}catch{}zr();Wn.oninput=()=>{Yi=!1,zr()};for(const i of Af)i.onclick=()=>{qn.value=Ki(i.dataset.density),zr(),ya()};qn.onchange=is.onchange=()=>{zr(),ya()};It("sound").onclick=()=>{Yi=!Yi,Wn.valueAsNumber===0&&(Wn.value="55",Yi=!1),zr()};const fl=It("fullscreen");fl.hidden=!document.fullscreenEnabled;fl.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{fl.hidden=!0}};document.addEventListener("fullscreenchange",()=>{const i=!!document.fullscreenElement;If("fullscreen",i?"small":"full",i?"전체 화면 종료":"전체 화면")});function ya(){if(we==="menu"&&!Qe){Br();return}Sn?.resize(is.value==="high"),we==="paused"&&Sn?.draw(de,0,1,$i,Wi)}window.addEventListener("resize",ya);window.addEventListener("orientationchange",xa);function jl(){de.reset(),xa(),gr=_r=0,Vs=2}function Uf(){Wi=!Wi;const i=Wi?"추적 시점으로 전환":"보닛 시점으로 전환";It("view").title=i+" (C)",It("view").setAttribute("aria-label",i),It("view").setAttribute("aria-pressed",String(Wi)),Vs=2}It("view").onclick=Uf;It("reset").onclick=()=>{jl(),kr()};function Nf(i){if(we!=="driving")return;const t=gr===0?0:Math.min(Math.max((i-gr)/1e3,0),.18);gr=i,Vs+=t,_r+=t;const e=1/120;for(;_r>=e;)de.step(dc,e),_r-=e;Sn.draw(de,t,Vs/1.65,$i,Wi,N2()),Or.update(de,dc.up||de.speed<0&&dc.down,ee.weather),kl(de),$l=requestAnimationFrame(Nf)}function kr(){hn.close(),we="driving",It("pause-game").hidden=It("view").hidden=!1,It("hud").hidden=!1,gr=0,Or.start(),$l=requestAnimationFrame(Nf)}function Ff(){we!=="menu"||hn.open||Qe||(clearTimeout(ul),cancelAnimationFrame(Ma),Qe=!0,Or.prepare(),Gi.disabled=!0,Gi.querySelector("span").textContent="코스 준비 중…",It("error").hidden=!0,requestAnimationFrame(()=>requestAnimationFrame(()=>{try{Sn??=Yl(It("scene"),ee),ya(),Vs=matchMedia("(prefers-reduced-motion: reduce)").matches?2:0,_r=0,de=new ma(ee.model,Ki(qn.value)),de.distance=Nn[ee.departure].start,Sn.draw(de,0,Vs,$i,Wi),kl(de),It("cover").classList.add("leaving"),It("cover").inert=!0,kr(),document.hidden&&Vr()}catch(i){console.error(i),It("error").textContent="3D 화면을 열 수 없습니다. 브라우저의 WebGL 2 및 그래픽 가속 설정을 확인해 주세요.",It("error").hidden=!1}finally{Qe=!1,Gi.disabled=!1,Gi.querySelector("span").textContent="드라이브 시작"}})))}Gi.onclick=Ff;function Xs(i,t=!0){It("picker-error").hidden=!0,we==="menu"&&It("cover").classList.contains("tour")&&(cancelAnimationFrame(Ma),It("cover").classList.remove("tour"),Ws()),oa.close(),hn.classList.toggle("showroom",i==="garage");for(const e of["options","paused","departure-options","garage"])It(e).hidden=e!==i;hn.classList.toggle("select-stop",i==="departure-options"),It("panel-title").textContent=i==="garage"?"드라이브 맞춤":i==="options"?"환경 설정":i==="paused"?"일시정지":we==="menu"?"출발지 선택":"구간 이동",hn.open||hn.showModal(),i==="options"?Wn.focus():i==="paused"?It("resume").focus():i==="garage"?oa.open(ee,t,we==="paused"):F2(ee.course,we==="menu"?ee.departure:jo(de.distance)),hn.scrollTop=0}It("vehicles").onclick=It("edit-trip").onclick=()=>{Qe||Xs("garage")};It("climate").onclick=()=>{Qe||Xs("garage",!1)};It("choose").onclick=It("jump").onclick=()=>{Qe||Xs("departure-options")};function Vr(){we==="driving"&&(we="paused",cancelAnimationFrame($l),Or.pause(),xa(),Xs("paused"))}function Of(){oa.close(),we==="menu"?hn.close():It("paused").hidden?Xs("paused"):kr()}hn.oncancel=i=>{i.preventDefault(),Of()};It("pause-game").onclick=Vr;It("settings").onclick=It("pause-options").onclick=()=>{Qe||Xs("options")};It("apply").onclick=It("exit").onclick=Of;It("resume").onclick=kr;It("home").onclick=()=>{we="menu",hn.close(),It("hud").hidden=It("view").hidden=It("pause-game").hidden=!0,It("cover").inert=!1,It("cover").classList.remove("leaving","tour"),$i=1,Br(),Ws(),Gi.focus({preventScroll:!0})};window.addEventListener("keydown",i=>{hn.open||i.ctrlKey||i.metaKey||i.altKey||(we==="menu"&&i.key==="Enter"&&!(i.target instanceof HTMLButtonElement)&&(i.preventDefault(),i.repeat||Ff()),!(we!=="driving"||i.repeat)&&(i.key==="Escape"?(i.preventDefault(),Vr()):i.code==="KeyR"?jl():i.code==="KeyC"&&Uf()))});window.addEventListener("blur",()=>{xa(),Vr()});document.addEventListener("visibilitychange",()=>{document.hidden&&Vr()});
