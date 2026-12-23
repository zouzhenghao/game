(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();const Jr="180",ph=0,Ao=1,mh=2,oc=1,lc=2,Sn=3,Vn=0,Wt=1,Ot=2,zn=0,Ri=1,rn=2,Co=3,Ro=4,gh=5,ti=100,vh=101,_h=102,yh=103,xh=104,Mh=200,bh=201,Sh=202,wh=203,ar=204,rr=205,Eh=206,Th=207,Ah=208,Ch=209,Rh=210,Ph=211,Lh=212,Ih=213,Dh=214,or=0,lr=1,cr=2,Ii=3,hr=4,dr=5,ur=6,fr=7,cc=0,kh=1,Nh=2,Hn=0,Uh=1,Fh=2,Oh=3,hc=4,Bh=5,zh=6,Hh=7,dc=300,Di=301,ki=302,pr=303,mr=304,aa=306,ss=1e3,ii=1001,gr=1002,ln=1003,Vh=1004,_s=1005,un=1006,ga=1007,si=1008,gn=1009,uc=1010,fc=1011,as=1012,Qr=1013,ri=1014,wn=1015,us=1016,eo=1017,to=1018,rs=1020,pc=35902,mc=35899,gc=1021,vc=1022,on=1023,os=1026,ls=1027,_c=1028,no=1029,yc=1030,io=1031,so=1033,Xs=33776,qs=33777,$s=33778,Ys=33779,vr=35840,_r=35841,yr=35842,xr=35843,Mr=36196,br=37492,Sr=37496,wr=37808,Er=37809,Tr=37810,Ar=37811,Cr=37812,Rr=37813,Pr=37814,Lr=37815,Ir=37816,Dr=37817,kr=37818,Nr=37819,Ur=37820,Fr=37821,Or=36492,Br=36494,zr=36495,Hr=36283,Vr=36284,Gr=36285,Wr=36286,Gh=3200,Wh=3201,xc=0,Xh=1,On="",Dt="srgb",Ni="srgb-linear",Js="linear",dt="srgb",di=7680,Po=519,qh=512,$h=513,Yh=514,Mc=515,Kh=516,jh=517,Zh=518,Jh=519,Lo=35044,Io="300 es",fn=2e3,Qs=2001;class Oi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Do=1234567;const Zi=Math.PI/180,cs=180/Math.PI;function Bi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function ao(i,e){return(i%e+e)%e}function Qh(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ed(i,e,t){return i!==e?(t-i)/(e-i):0}function Ji(i,e,t){return(1-t)*i+t*e}function td(i,e,t,n){return Ji(i,e,1-Math.exp(-t*n))}function nd(i,e=1){return e-Math.abs(ao(i,e*2)-e)}function id(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function sd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ad(i,e){return i+Math.floor(Math.random()*(e-i+1))}function rd(i,e){return i+Math.random()*(e-i)}function od(i){return i*(.5-Math.random())}function ld(i){i!==void 0&&(Do=i);let e=Do+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cd(i){return i*Zi}function hd(i){return i*cs}function dd(i){return(i&i-1)===0&&i!==0}function ud(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function fd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function pd(i,e,t,n,s){const a=Math.cos,r=Math.sin,o=a(t/2),c=r(t/2),l=a((e+n)/2),h=r((e+n)/2),f=a((e-n)/2),d=r((e-n)/2),u=a((n-e)/2),g=r((n-e)/2);switch(s){case"XYX":i.set(o*h,c*f,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*f,o*l);break;case"ZXZ":i.set(c*f,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*u,o*l);break;case"YXY":i.set(c*u,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*u,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ti(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function zt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Qi={DEG2RAD:Zi,RAD2DEG:cs,generateUUID:Bi,clamp:je,euclideanModulo:ao,mapLinear:Qh,inverseLerp:ed,lerp:Ji,damp:td,pingpong:nd,smoothstep:id,smootherstep:sd,randInt:ad,randFloat:rd,randFloatSpread:od,seededRandom:ld,degToRad:cd,radToDeg:hd,isPowerOfTwo:dd,ceilPowerOfTwo:ud,floorPowerOfTwo:fd,setQuaternionFromProperEuler:pd,normalize:zt,denormalize:Ti};class De{constructor(e=0,t=0){De.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3];const d=a[r+0],u=a[r+1],g=a[r+2],v=a[r+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=d,e[t+1]=u,e[t+2]=g,e[t+3]=v;return}if(f!==v||c!==d||l!==u||h!==g){let p=1-o;const m=c*d+l*u+h*g+f*v,b=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){const P=Math.sqrt(S),_=Math.atan2(P,m*b);p=Math.sin(p*_)/P,o=Math.sin(o*_)/P}const x=o*b;if(c=c*p+d*x,l=l*p+u*x,h=h*p+g*x,f=f*p+v*x,p===1-o){const P=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=P,l*=P,h*=P,f*=P}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,a,r){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=a[r],d=a[r+1],u=a[r+2],g=a[r+3];return e[t]=o*g+h*f+c*u-l*d,e[t+1]=c*g+h*d+l*f-o*u,e[t+2]=l*g+h*u+o*d-c*f,e[t+3]=h*g-o*f-c*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(a/2),d=c(n/2),u=c(s/2),g=c(a/2);switch(r){case"XYZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"YZX":this._x=d*h*f+l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f-d*u*g;break;case"XZY":this._x=d*h*f-l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],d=n+o+f;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(a-l)*u,this._z=(r-s)*u}else if(n>o&&n>f){const u=2*Math.sqrt(1+n-o-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+r)/u,this._z=(a+l)/u}else if(o>f){const u=2*Math.sqrt(1+o-n-f);this._w=(a-l)/u,this._x=(s+r)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+f-n-o);this._w=(r-s)/u,this._x=(a+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+r*o+s*l-a*c,this._y=s*h+r*c+a*o-n*l,this._z=a*h+r*l+n*c-s*o,this._w=r*h-n*o-s*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,a=this._z,r=this._w;let o=r*e._w+n*e._x+s*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=s,this._z=a,this;const c=1-o*o;if(c<=Number.EPSILON){const u=1-t;return this._w=u*r+t*this._w,this._x=u*n+t*this._x,this._y=u*s+t*this._y,this._z=u*a+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=r*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=a*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(e=0,t=0,n=0){A.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ko.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ko.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,c=e.w,l=2*(r*s-o*n),h=2*(o*t-a*s),f=2*(a*n-r*t);return this.x=t+c*l+r*f-o*h,this.y=n+c*h+o*l-a*f,this.z=s+c*f+a*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,c=t.z;return this.x=s*c-a*o,this.y=a*r-n*c,this.z=n*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return va.copy(this).projectOnVector(e),this.sub(va)}reflect(e){return this.sub(va.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const va=new A,ko=new zi;class $e{constructor(e,t,n,s,a,r,o,c,l){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,c,l)}set(e,t,n,s,a,r,o,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=a,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],u=n[5],g=n[8],v=s[0],p=s[3],m=s[6],b=s[1],S=s[4],x=s[7],P=s[2],_=s[5],C=s[8];return a[0]=r*v+o*b+c*P,a[3]=r*p+o*S+c*_,a[6]=r*m+o*x+c*C,a[1]=l*v+h*b+f*P,a[4]=l*p+h*S+f*_,a[7]=l*m+h*x+f*C,a[2]=d*v+u*b+g*P,a[5]=d*p+u*S+g*_,a[8]=d*m+u*x+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*r*h-t*o*l-n*a*h+n*o*c+s*a*l-s*r*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*r-o*l,d=o*c-h*a,u=l*a-r*c,g=t*f+n*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=f*v,e[1]=(s*l-h*n)*v,e[2]=(o*n-s*r)*v,e[3]=d*v,e[4]=(h*t-s*c)*v,e[5]=(s*a-o*t)*v,e[6]=u*v,e[7]=(n*c-l*t)*v,e[8]=(r*t-n*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*r+l*o)+r+e,-s*l,s*c,-s*(-l*r+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(_a.makeScale(e,t)),this}rotate(e){return this.premultiply(_a.makeRotation(-e)),this}translate(e,t){return this.premultiply(_a.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const _a=new $e;function bc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function md(){const i=ea("canvas");return i.style.display="block",i}const No={};function hs(i){i in No||(No[i]=!0,console.warn(i))}function gd(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const Uo=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fo=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vd(){const i={enabled:!0,workingColorSpace:Ni,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===dt&&(s.r=Tn(s.r),s.g=Tn(s.g),s.b=Tn(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===dt&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===On?Js:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return hs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return hs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ni]:{primaries:e,whitePoint:n,transfer:Js,toXYZ:Uo,fromXYZ:Fo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:Uo,fromXYZ:Fo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),i}const st=vd();function Tn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ui;class _d{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ui===void 0&&(ui=ea("canvas")),ui.width=e.width,ui.height=e.height;const s=ui.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ui}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ea("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Tn(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Tn(t[n]/255)*255):t[n]=Tn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let yd=0;class ro{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(ya(s[r].image)):a.push(ya(s[r]))}else a=ya(s);n.url=a}return t||(e.images[this.uuid]=n),n}}function ya(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_d.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let xd=0;const xa=new A;class Vt extends Oi{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,n=ii,s=ii,a=un,r=si,o=on,c=gn,l=Vt.DEFAULT_ANISOTROPY,h=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Bi(),this.name="",this.source=new ro(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xa).x}get height(){return this.source.getSize(xa).y}get depth(){return this.source.getSize(xa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ss:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case gr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ss:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case gr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=dc;Vt.DEFAULT_ANISOTROPY=1;class ut{constructor(e=0,t=0,n=0,s=1){ut.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a;const c=e.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(l+1)/2,x=(u+1)/2,P=(m+1)/2,_=(h+d)/4,C=(f+v)/4,I=(g+p)/4;return S>x&&S>P?S<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(S),s=_/n,a=C/n):x>P?x<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(x),n=_/s,a=I/s):P<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(P),n=C/a,s=I/a),this.set(n,s,a,t),this}let b=Math.sqrt((p-g)*(p-g)+(f-v)*(f-v)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(f-v)/b,this.z=(d-h)/b,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Md extends Oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);const s={width:e,height:t,depth:n.depth},a=new Vt(s);this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new ro(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class oi extends Md{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Sc extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class bd extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fs{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,tn):tn.fromBufferAttribute(a,r),tn.applyMatrix4(e.matrixWorld),this.expandByPoint(tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ys.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ys.copy(n.boundingBox)),ys.applyMatrix4(e.matrixWorld),this.union(ys)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,tn),tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gi),xs.subVectors(this.max,Gi),fi.subVectors(e.a,Gi),pi.subVectors(e.b,Gi),mi.subVectors(e.c,Gi),Rn.subVectors(pi,fi),Pn.subVectors(mi,pi),qn.subVectors(fi,mi);let t=[0,-Rn.z,Rn.y,0,-Pn.z,Pn.y,0,-qn.z,qn.y,Rn.z,0,-Rn.x,Pn.z,0,-Pn.x,qn.z,0,-qn.x,-Rn.y,Rn.x,0,-Pn.y,Pn.x,0,-qn.y,qn.x,0];return!Ma(t,fi,pi,mi,xs)||(t=[1,0,0,0,1,0,0,0,1],!Ma(t,fi,pi,mi,xs))?!1:(Ms.crossVectors(Rn,Pn),t=[Ms.x,Ms.y,Ms.z],Ma(t,fi,pi,mi,xs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const _n=[new A,new A,new A,new A,new A,new A,new A,new A],tn=new A,ys=new fs,fi=new A,pi=new A,mi=new A,Rn=new A,Pn=new A,qn=new A,Gi=new A,xs=new A,Ms=new A,$n=new A;function Ma(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){$n.fromArray(i,a);const o=s.x*Math.abs($n.x)+s.y*Math.abs($n.y)+s.z*Math.abs($n.z),c=e.dot($n),l=t.dot($n),h=n.dot($n);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Sd=new fs,Wi=new A,ba=new A;class ps{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Sd.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wi.subVectors(e,this.center);const t=Wi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Wi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ba.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wi.copy(e.center).add(ba)),this.expandByPoint(Wi.copy(e.center).sub(ba))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const yn=new A,Sa=new A,bs=new A,Ln=new A,wa=new A,Ss=new A,Ea=new A;class ra{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yn.copy(this.origin).addScaledVector(this.direction,t),yn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Sa.copy(e).add(t).multiplyScalar(.5),bs.copy(t).sub(e).normalize(),Ln.copy(this.origin).sub(Sa);const a=e.distanceTo(t)*.5,r=-this.direction.dot(bs),o=Ln.dot(this.direction),c=-Ln.dot(bs),l=Ln.lengthSq(),h=Math.abs(1-r*r);let f,d,u,g;if(h>0)if(f=r*c-o,d=r*o-c,g=a*h,f>=0)if(d>=-g)if(d<=g){const v=1/h;f*=v,d*=v,u=f*(f+r*d+2*o)+d*(r*f+d+2*c)+l}else d=a,f=Math.max(0,-(r*d+o)),u=-f*f+d*(d+2*c)+l;else d=-a,f=Math.max(0,-(r*d+o)),u=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-r*a+o)),d=f>0?-a:Math.min(Math.max(-a,-c),a),u=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-a,-c),a),u=d*(d+2*c)+l):(f=Math.max(0,-(r*a+o)),d=f>0?a:Math.min(Math.max(-a,-c),a),u=-f*f+d*(d+2*c)+l);else d=r>0?-a:a,f=Math.max(0,-(r*d+o)),u=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Sa).addScaledVector(bs,d),u}intersectSphere(e,t){yn.subVectors(e.center,this.origin);const n=yn.dot(this.direction),s=yn.dot(yn)-n*n,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(a=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),f>=0?(o=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,yn)!==null}intersectTriangle(e,t,n,s,a){wa.subVectors(t,e),Ss.subVectors(n,e),Ea.crossVectors(wa,Ss);let r=this.direction.dot(Ea),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Ln.subVectors(this.origin,e);const c=o*this.direction.dot(Ss.crossVectors(Ln,Ss));if(c<0)return null;const l=o*this.direction.dot(wa.cross(Ln));if(l<0||c+l>r)return null;const h=-o*Ln.dot(Ea);return h<0?null:this.at(h/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pt{constructor(e,t,n,s,a,r,o,c,l,h,f,d,u,g,v,p){pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,c,l,h,f,d,u,g,v,p)}set(e,t,n,s,a,r,o,c,l,h,f,d,u,g,v,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=a,m[5]=r,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/gi.setFromMatrixColumn(e,0).length(),a=1/gi.setFromMatrixColumn(e,1).length(),r=1/gi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(a),f=Math.sin(a);if(e.order==="XYZ"){const d=r*h,u=r*f,g=o*h,v=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=u+g*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=g+u*l,t[10]=r*c}else if(e.order==="YXZ"){const d=c*h,u=c*f,g=l*h,v=l*f;t[0]=d+v*o,t[4]=g*o-u,t[8]=r*l,t[1]=r*f,t[5]=r*h,t[9]=-o,t[2]=u*o-g,t[6]=v+d*o,t[10]=r*c}else if(e.order==="ZXY"){const d=c*h,u=c*f,g=l*h,v=l*f;t[0]=d-v*o,t[4]=-r*f,t[8]=g+u*o,t[1]=u+g*o,t[5]=r*h,t[9]=v-d*o,t[2]=-r*l,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){const d=r*h,u=r*f,g=o*h,v=o*f;t[0]=c*h,t[4]=g*l-u,t[8]=d*l+v,t[1]=c*f,t[5]=v*l+d,t[9]=u*l-g,t[2]=-l,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){const d=r*c,u=r*l,g=o*c,v=o*l;t[0]=c*h,t[4]=v-d*f,t[8]=g*f+u,t[1]=f,t[5]=r*h,t[9]=-o*h,t[2]=-l*h,t[6]=u*f+g,t[10]=d-v*f}else if(e.order==="XZY"){const d=r*c,u=r*l,g=o*c,v=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=d*f+v,t[5]=r*h,t[9]=u*f-g,t[2]=g*f-u,t[6]=o*h,t[10]=v*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wd,e,Ed)}lookAt(e,t,n){const s=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),In.crossVectors(n,$t),In.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),In.crossVectors(n,$t)),In.normalize(),ws.crossVectors($t,In),s[0]=In.x,s[4]=ws.x,s[8]=$t.x,s[1]=In.y,s[5]=ws.y,s[9]=$t.y,s[2]=In.z,s[6]=ws.z,s[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],u=n[13],g=n[2],v=n[6],p=n[10],m=n[14],b=n[3],S=n[7],x=n[11],P=n[15],_=s[0],C=s[4],I=s[8],M=s[12],E=s[1],D=s[5],O=s[9],z=s[13],j=s[2],$=s[6],Y=s[10],te=s[14],W=s[3],pe=s[7],ge=s[11],Re=s[15];return a[0]=r*_+o*E+c*j+l*W,a[4]=r*C+o*D+c*$+l*pe,a[8]=r*I+o*O+c*Y+l*ge,a[12]=r*M+o*z+c*te+l*Re,a[1]=h*_+f*E+d*j+u*W,a[5]=h*C+f*D+d*$+u*pe,a[9]=h*I+f*O+d*Y+u*ge,a[13]=h*M+f*z+d*te+u*Re,a[2]=g*_+v*E+p*j+m*W,a[6]=g*C+v*D+p*$+m*pe,a[10]=g*I+v*O+p*Y+m*ge,a[14]=g*M+v*z+p*te+m*Re,a[3]=b*_+S*E+x*j+P*W,a[7]=b*C+S*D+x*$+P*pe,a[11]=b*I+S*O+x*Y+P*ge,a[15]=b*M+S*z+x*te+P*Re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],d=e[10],u=e[14],g=e[3],v=e[7],p=e[11],m=e[15];return g*(+a*c*f-s*l*f-a*o*d+n*l*d+s*o*u-n*c*u)+v*(+t*c*u-t*l*d+a*r*d-s*r*u+s*l*h-a*c*h)+p*(+t*l*f-t*o*u-a*r*f+n*r*u+a*o*h-n*l*h)+m*(-s*o*h-t*c*f+t*o*d+s*r*f-n*r*d+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],d=e[10],u=e[11],g=e[12],v=e[13],p=e[14],m=e[15],b=f*p*l-v*d*l+v*c*u-o*p*u-f*c*m+o*d*m,S=g*d*l-h*p*l-g*c*u+r*p*u+h*c*m-r*d*m,x=h*v*l-g*f*l+g*o*u-r*v*u-h*o*m+r*f*m,P=g*f*c-h*v*c-g*o*d+r*v*d+h*o*p-r*f*p,_=t*b+n*S+s*x+a*P;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/_;return e[0]=b*C,e[1]=(v*d*a-f*p*a-v*s*u+n*p*u+f*s*m-n*d*m)*C,e[2]=(o*p*a-v*c*a+v*s*l-n*p*l-o*s*m+n*c*m)*C,e[3]=(f*c*a-o*d*a-f*s*l+n*d*l+o*s*u-n*c*u)*C,e[4]=S*C,e[5]=(h*p*a-g*d*a+g*s*u-t*p*u-h*s*m+t*d*m)*C,e[6]=(g*c*a-r*p*a-g*s*l+t*p*l+r*s*m-t*c*m)*C,e[7]=(r*d*a-h*c*a+h*s*l-t*d*l-r*s*u+t*c*u)*C,e[8]=x*C,e[9]=(g*f*a-h*v*a-g*n*u+t*v*u+h*n*m-t*f*m)*C,e[10]=(r*v*a-g*o*a+g*n*l-t*v*l-r*n*m+t*o*m)*C,e[11]=(h*o*a-r*f*a-h*n*l+t*f*l+r*n*u-t*o*u)*C,e[12]=P*C,e[13]=(h*v*s-g*f*s+g*n*d-t*v*d-h*n*p+t*f*p)*C,e[14]=(g*o*s-r*v*s-g*n*c+t*v*c+r*n*p-t*o*p)*C,e[15]=(r*f*s-h*o*s+h*n*c-t*f*c-r*n*d+t*o*d)*C,this}scale(e){const t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,c=e.z,l=a*r,h=a*o;return this.set(l*r+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*r,0,l*c-s*o,h*c+s*r,a*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,a=t._x,r=t._y,o=t._z,c=t._w,l=a+a,h=r+r,f=o+o,d=a*l,u=a*h,g=a*f,v=r*h,p=r*f,m=o*f,b=c*l,S=c*h,x=c*f,P=n.x,_=n.y,C=n.z;return s[0]=(1-(v+m))*P,s[1]=(u+x)*P,s[2]=(g-S)*P,s[3]=0,s[4]=(u-x)*_,s[5]=(1-(d+m))*_,s[6]=(p+b)*_,s[7]=0,s[8]=(g+S)*C,s[9]=(p-b)*C,s[10]=(1-(d+v))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let a=gi.set(s[0],s[1],s[2]).length();const r=gi.set(s[4],s[5],s[6]).length(),o=gi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],nn.copy(this);const l=1/a,h=1/r,f=1/o;return nn.elements[0]*=l,nn.elements[1]*=l,nn.elements[2]*=l,nn.elements[4]*=h,nn.elements[5]*=h,nn.elements[6]*=h,nn.elements[8]*=f,nn.elements[9]*=f,nn.elements[10]*=f,t.setFromRotationMatrix(nn),n.x=a,n.y=r,n.z=o,this}makePerspective(e,t,n,s,a,r,o=fn,c=!1){const l=this.elements,h=2*a/(t-e),f=2*a/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s);let g,v;if(c)g=a/(r-a),v=r*a/(r-a);else if(o===fn)g=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===Qs)g=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=fn,c=!1){const l=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s);let g,v;if(c)g=1/(r-a),v=r/(r-a);else if(o===fn)g=-2/(r-a),v=-(r+a)/(r-a);else if(o===Qs)g=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const gi=new A,nn=new pt,wd=new A(0,0,0),Ed=new A(1,1,1),In=new A,ws=new A,$t=new A,Oo=new pt,Bo=new zi;class cn{constructor(e=0,t=0,n=0,s=cn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-je(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Oo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Oo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bo.setFromEuler(this),this.setFromQuaternion(Bo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cn.DEFAULT_ORDER="XYZ";class oo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Td=0;const zo=new A,vi=new zi,xn=new pt,Es=new A,Xi=new A,Ad=new A,Cd=new zi,Ho=new A(1,0,0),Vo=new A(0,1,0),Go=new A(0,0,1),Wo={type:"added"},Rd={type:"removed"},_i={type:"childadded",child:null},Ta={type:"childremoved",child:null};class At extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=At.DEFAULT_UP.clone();const e=new A,t=new cn,n=new zi,s=new A(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new $e}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=At.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vi.setFromAxisAngle(e,t),this.quaternion.multiply(vi),this}rotateOnWorldAxis(e,t){return vi.setFromAxisAngle(e,t),this.quaternion.premultiply(vi),this}rotateX(e){return this.rotateOnAxis(Ho,e)}rotateY(e){return this.rotateOnAxis(Vo,e)}rotateZ(e){return this.rotateOnAxis(Go,e)}translateOnAxis(e,t){return zo.copy(e).applyQuaternion(this.quaternion),this.position.add(zo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ho,e)}translateY(e){return this.translateOnAxis(Vo,e)}translateZ(e){return this.translateOnAxis(Go,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Es.copy(e):Es.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Xi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(Xi,Es,this.up):xn.lookAt(Es,Xi,this.up),this.quaternion.setFromRotationMatrix(xn),s&&(xn.extractRotation(s.matrixWorld),vi.setFromRotationMatrix(xn),this.quaternion.premultiply(vi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wo),_i.child=e,this.dispatchEvent(_i),_i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rd),Ta.child=e,this.dispatchEvent(Ta),Ta.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wo),_i.child=e,this.dispatchEvent(_i),_i.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,e,Ad),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,Cd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];a(e.shapes,f)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(a(e.animations,c))}}if(t){const o=r(e.geometries),c=r(e.materials),l=r(e.textures),h=r(e.images),f=r(e.shapes),d=r(e.skeletons),u=r(e.animations),g=r(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}At.DEFAULT_UP=new A(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const sn=new A,Mn=new A,Aa=new A,bn=new A,yi=new A,xi=new A,Xo=new A,Ca=new A,Ra=new A,Pa=new A,La=new ut,Ia=new ut,Da=new ut;class an{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),sn.subVectors(e,t),s.cross(sn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){sn.subVectors(s,t),Mn.subVectors(n,t),Aa.subVectors(e,t);const r=sn.dot(sn),o=sn.dot(Mn),c=sn.dot(Aa),l=Mn.dot(Mn),h=Mn.dot(Aa),f=r*l-o*o;if(f===0)return a.set(0,0,0),null;const d=1/f,u=(l*c-o*h)*d,g=(r*h-o*c)*d;return a.set(1-u-g,g,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,bn)===null?!1:bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getInterpolation(e,t,n,s,a,r,o,c){return this.getBarycoord(e,t,n,s,bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,bn.x),c.addScaledVector(r,bn.y),c.addScaledVector(o,bn.z),c)}static getInterpolatedAttribute(e,t,n,s,a,r){return La.setScalar(0),Ia.setScalar(0),Da.setScalar(0),La.fromBufferAttribute(e,t),Ia.fromBufferAttribute(e,n),Da.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(La,a.x),r.addScaledVector(Ia,a.y),r.addScaledVector(Da,a.z),r}static isFrontFacing(e,t,n,s){return sn.subVectors(n,t),Mn.subVectors(e,t),sn.cross(Mn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sn.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),sn.cross(Mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return an.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return an.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return an.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return an.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return an.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,a=this.c;let r,o;yi.subVectors(s,n),xi.subVectors(a,n),Ca.subVectors(e,n);const c=yi.dot(Ca),l=xi.dot(Ca);if(c<=0&&l<=0)return t.copy(n);Ra.subVectors(e,s);const h=yi.dot(Ra),f=xi.dot(Ra);if(h>=0&&f<=h)return t.copy(s);const d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return r=c/(c-h),t.copy(n).addScaledVector(yi,r);Pa.subVectors(e,a);const u=yi.dot(Pa),g=xi.dot(Pa);if(g>=0&&u<=g)return t.copy(a);const v=u*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(xi,o);const p=h*g-u*f;if(p<=0&&f-h>=0&&u-g>=0)return Xo.subVectors(a,s),o=(f-h)/(f-h+(u-g)),t.copy(s).addScaledVector(Xo,o);const m=1/(p+v+d);return r=v*m,o=d*m,t.copy(n).addScaledVector(yi,r).addScaledVector(xi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const wc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},Ts={h:0,s:0,l:0};function ka(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ke{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=ao(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=ka(r,a,e+1/3),this.g=ka(r,a,e),this.b=ka(r,a,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Dt){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){const n=wc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}copyLinearToSRGB(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return st.workingToColorSpace(Nt.copy(this),e),Math.round(je(Nt.r*255,0,255))*65536+Math.round(je(Nt.g*255,0,255))*256+Math.round(je(Nt.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Nt.copy(this),t);const n=Nt.r,s=Nt.g,a=Nt.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let c,l;const h=(o+r)/2;if(o===r)c=0,l=0;else{const f=r-o;switch(l=h<=.5?f/(r+o):f/(2-r-o),r){case n:c=(s-a)/f+(s<a?6:0);break;case s:c=(a-n)/f+2;break;case a:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=Dt){st.workingToColorSpace(Nt.copy(this),e);const t=Nt.r,n=Nt.g,s=Nt.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Dn),this.setHSL(Dn.h+e,Dn.s+t,Dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Dn),e.getHSL(Ts);const n=Ji(Dn.h,Ts.h,t),s=Ji(Dn.s,Ts.s,t),a=Ji(Dn.l,Ts.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nt=new Ke;Ke.NAMES=wc;let Pd=0;class ci extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=Ri,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ar,this.blendDst=rr,this.blendEquation=ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=Ii,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Po,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=di,this.stencilZFail=di,this.stencilZPass=di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==Vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ar&&(n.blendSrc=this.blendSrc),this.blendDst!==rr&&(n.blendDst=this.blendDst),this.blendEquation!==ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ii&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Po&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Je extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Et=new A,As=new De;let Ld=0;class jt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ld++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lo,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)As.fromBufferAttribute(this,t),As.applyMatrix3(e),this.setXY(t,As.x,As.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=zt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),s=zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),s=zt(s,this.array),a=zt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lo&&(e.usage=this.usage),e}}class Ec extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Tc extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ct extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Id=0;const en=new pt,Na=new At,Mi=new A,Yt=new fs,qi=new fs,Pt=new A;class wt extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bc(e)?Tc:Ec)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new $e().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return en.makeRotationFromQuaternion(e),this.applyMatrix4(en),this}rotateX(e){return en.makeRotationX(e),this.applyMatrix4(en),this}rotateY(e){return en.makeRotationY(e),this.applyMatrix4(en),this}rotateZ(e){return en.makeRotationZ(e),this.applyMatrix4(en),this}translate(e,t,n){return en.makeTranslation(e,t,n),this.applyMatrix4(en),this}scale(e,t,n){return en.makeScale(e,t,n),this.applyMatrix4(en),this}lookAt(e){return Na.lookAt(e),Na.updateMatrix(),this.applyMatrix4(Na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mi).negate(),this.translate(Mi.x,Mi.y,Mi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ct(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const a=t[n];Yt.setFromBufferAttribute(a),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,Yt.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){const n=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];qi.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors(Yt.min,qi.min),Yt.expandByPoint(Pt),Pt.addVectors(Yt.max,qi.max),Yt.expandByPoint(Pt)):(Yt.expandByPoint(qi.min),Yt.expandByPoint(qi.max))}Yt.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)Pt.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(Pt));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Pt.fromBufferAttribute(o,l),c&&(Mi.fromBufferAttribute(e,l),Pt.add(Mi)),s=Math.max(s,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<n.count;I++)o[I]=new A,c[I]=new A;const l=new A,h=new A,f=new A,d=new De,u=new De,g=new De,v=new A,p=new A;function m(I,M,E){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,M),f.fromBufferAttribute(n,E),d.fromBufferAttribute(a,I),u.fromBufferAttribute(a,M),g.fromBufferAttribute(a,E),h.sub(l),f.sub(l),u.sub(d),g.sub(d);const D=1/(u.x*g.y-g.x*u.y);isFinite(D)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(D),p.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(D),o[I].add(v),o[M].add(v),o[E].add(v),c[I].add(p),c[M].add(p),c[E].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,M=b.length;I<M;++I){const E=b[I],D=E.start,O=E.count;for(let z=D,j=D+O;z<j;z+=3)m(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const S=new A,x=new A,P=new A,_=new A;function C(I){P.fromBufferAttribute(s,I),_.copy(P);const M=o[I];S.copy(M),S.sub(P.multiplyScalar(P.dot(M))).normalize(),x.crossVectors(_,M);const D=x.dot(c[I])<0?-1:1;r.setXYZW(I,S.x,S.y,S.z,D)}for(let I=0,M=b.length;I<M;++I){const E=b[I],D=E.start,O=E.count;for(let z=D,j=D+O;z<j;z+=3)C(e.getX(z+0)),C(e.getX(z+1)),C(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);const s=new A,a=new A,r=new A,o=new A,c=new A,l=new A,h=new A,f=new A;if(e)for(let d=0,u=e.count;d<u;d+=3){const g=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,v),r.fromBufferAttribute(t,p),h.subVectors(r,a),f.subVectors(s,a),h.cross(f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,a),f.subVectors(s,a),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,f=o.normalized,d=new l.constructor(c.length*h);let u=0,g=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?u=c[v]*o.data.stride+o.offset:u=c[v]*h;for(let m=0;m<h;m++)d[g++]=l[u++]}return new jt(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new wt,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let h=0,f=l.length;h<f;h++){const d=l[h],u=e(d,n);c.push(u)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){const u=l[f];h.push(u.toJSON(e.data))}h.length>0&&(s[c]=h,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const a=e.morphAttributes;for(const l in a){const h=[],f=a[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let l=0,h=r.length;l<h;l++){const f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qo=new pt,Yn=new ra,Cs=new ps,$o=new A,Rs=new A,Ps=new A,Ls=new A,Ua=new A,Is=new A,Yo=new A,Ds=new A;class ee extends At{constructor(e=new wt,t=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(a&&o){Is.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const h=o[c],f=a[c];h!==0&&(Ua.fromBufferAttribute(f,e),r?Is.addScaledVector(Ua,h):Is.addScaledVector(Ua.sub(t),h))}t.add(Is)}return t}raycast(e,t){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(a),Yn.copy(e.ray).recast(e.near),!(Cs.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(Cs,$o)===null||Yn.origin.distanceToSquared($o)>(e.far-e.near)**2))&&(qo.copy(a).invert(),Yn.copy(e.ray).applyMatrix4(qo),!(n.boundingBox!==null&&Yn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yn)))}_computeIntersections(e,t,n){let s;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,f=a.attributes.normal,d=a.groups,u=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=r[p.materialIndex],b=Math.max(p.start,u.start),S=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let x=b,P=S;x<P;x+=3){const _=o.getX(x),C=o.getX(x+1),I=o.getX(x+2);s=ks(this,m,e,n,l,h,f,_,C,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let p=g,m=v;p<m;p+=3){const b=o.getX(p),S=o.getX(p+1),x=o.getX(p+2);s=ks(this,r,e,n,l,h,f,b,S,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=r[p.materialIndex],b=Math.max(p.start,u.start),S=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let x=b,P=S;x<P;x+=3){const _=x,C=x+1,I=x+2;s=ks(this,m,e,n,l,h,f,_,C,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,u.start),v=Math.min(c.count,u.start+u.count);for(let p=g,m=v;p<m;p+=3){const b=p,S=p+1,x=p+2;s=ks(this,r,e,n,l,h,f,b,S,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function Dd(i,e,t,n,s,a,r,o){let c;if(e.side===Wt?c=n.intersectTriangle(r,a,s,!0,o):c=n.intersectTriangle(s,a,r,e.side===Vn,o),c===null)return null;Ds.copy(o),Ds.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ds);return l<t.near||l>t.far?null:{distance:l,point:Ds.clone(),object:i}}function ks(i,e,t,n,s,a,r,o,c,l){i.getVertexPosition(o,Rs),i.getVertexPosition(c,Ps),i.getVertexPosition(l,Ls);const h=Dd(i,e,t,n,Rs,Ps,Ls,Yo);if(h){const f=new A;an.getBarycoord(Yo,Rs,Ps,Ls,f),s&&(h.uv=an.getInterpolatedAttribute(s,o,c,l,f,new De)),a&&(h.uv1=an.getInterpolatedAttribute(a,o,c,l,f,new De)),r&&(h.normal=an.getInterpolatedAttribute(r,o,c,l,f,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new A,materialIndex:0};an.getNormal(Rs,Ps,Ls,d.normal),h.face=d,h.barycoord=f}return h}class mn extends wt{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],h=[],f=[];let d=0,u=0;g("z","y","x",-1,-1,n,t,e,r,a,0),g("z","y","x",1,-1,n,t,-e,r,a,1),g("x","z","y",1,1,e,n,t,s,r,2),g("x","z","y",1,-1,e,n,-t,s,r,3),g("x","y","z",1,-1,e,t,n,s,a,4),g("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(c),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(f,2));function g(v,p,m,b,S,x,P,_,C,I,M){const E=x/C,D=P/I,O=x/2,z=P/2,j=_/2,$=C+1,Y=I+1;let te=0,W=0;const pe=new A;for(let ge=0;ge<Y;ge++){const Re=ge*D-z;for(let Xe=0;Xe<$;Xe++){const tt=Xe*E-O;pe[v]=tt*b,pe[p]=Re*S,pe[m]=j,l.push(pe.x,pe.y,pe.z),pe[v]=0,pe[p]=0,pe[m]=_>0?1:-1,h.push(pe.x,pe.y,pe.z),f.push(Xe/C),f.push(1-ge/I),te+=1}}for(let ge=0;ge<I;ge++)for(let Re=0;Re<C;Re++){const Xe=d+Re+$*ge,tt=d+Re+$*(ge+1),mt=d+(Re+1)+$*(ge+1),at=d+(Re+1)+$*ge;c.push(Xe,tt,at),c.push(tt,mt,at),W+=6}o.addGroup(u,W,M),u+=W,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ui(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ht(i){const e={};for(let t=0;t<i.length;t++){const n=Ui(i[t]);for(const s in n)e[s]=n[s]}return e}function kd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ac(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const Nd={clone:Ui,merge:Ht};var Ud=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gn extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ud,this.fragmentShader=Fd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ui(e.uniforms),this.uniformsGroups=kd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Cc extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const kn=new A,Ko=new De,jo=new De;class Kt extends Cc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Zi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cs*2*Math.atan(Math.tan(Zi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(kn.x,kn.y).multiplyScalar(-e/kn.z),kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(kn.x,kn.y).multiplyScalar(-e/kn.z)}getViewSize(e,t){return this.getViewBounds(e,Ko,jo),t.subVectors(jo,Ko)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Zi*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*s/c,t-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const bi=-90,Si=1;class Od extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Kt(bi,Si,e,t);s.layers=this.layers,this.add(s);const a=new Kt(bi,Si,e,t);a.layers=this.layers,this.add(a);const r=new Kt(bi,Si,e,t);r.layers=this.layers,this.add(r);const o=new Kt(bi,Si,e,t);o.layers=this.layers,this.add(o);const c=new Kt(bi,Si,e,t);c.layers=this.layers,this.add(c);const l=new Kt(bi,Si,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,c]=t;for(const l of t)this.remove(l);if(e===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,a),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Rc extends Vt{constructor(e=[],t=Di,n,s,a,r,o,c,l,h){super(e,t,n,s,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Bd extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Rc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mn(5,5,5),a=new Gn({name:"CubemapFromEquirect",uniforms:Ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:zn});a.uniforms.tEquirect.value=t;const r=new ee(s,a),o=t.minFilter;return t.minFilter===si&&(t.minFilter=un),new Od(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}}class lt extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zd={type:"move"};class Fa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;l.inputState.pinching&&d>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class oa{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ke(e),this.near=t,this.far=n}clone(){return new oa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Hd extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Oa=new A,Vd=new A,Gd=new $e;class Qn{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Oa.subVectors(n,t).cross(Vd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Oa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Gd.getNormalMatrix(e),s=this.coplanarPoint(Oa).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Kn=new ps,Wd=new De(.5,.5),Ns=new A;class lo{constructor(e=new Qn,t=new Qn,n=new Qn,s=new Qn,a=new Qn,r=new Qn){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fn,n=!1){const s=this.planes,a=e.elements,r=a[0],o=a[1],c=a[2],l=a[3],h=a[4],f=a[5],d=a[6],u=a[7],g=a[8],v=a[9],p=a[10],m=a[11],b=a[12],S=a[13],x=a[14],P=a[15];if(s[0].setComponents(l-r,u-h,m-g,P-b).normalize(),s[1].setComponents(l+r,u+h,m+g,P+b).normalize(),s[2].setComponents(l+o,u+f,m+v,P+S).normalize(),s[3].setComponents(l-o,u-f,m-v,P-S).normalize(),n)s[4].setComponents(c,d,p,x).normalize(),s[5].setComponents(l-c,u-d,m-p,P-x).normalize();else if(s[4].setComponents(l-c,u-d,m-p,P-x).normalize(),t===fn)s[5].setComponents(l+c,u+d,m+p,P+x).normalize();else if(t===Qs)s[5].setComponents(c,d,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Kn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Kn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Kn)}intersectsSprite(e){Kn.center.set(0,0,0);const t=Wd.distanceTo(e.center);return Kn.radius=.7071067811865476+t,Kn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Kn)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ns.x=s.normal.x>0?e.max.x:e.min.x,Ns.y=s.normal.y>0?e.max.y:e.min.y,Ns.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ns)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class es extends ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ta=new A,na=new A,Zo=new pt,$i=new ra,Us=new ps,Ba=new A,Jo=new A;class Ks extends At{constructor(e=new wt,t=new es){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)ta.fromBufferAttribute(t,s-1),na.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ta.distanceTo(na);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Us.copy(n.boundingSphere),Us.applyMatrix4(s),Us.radius+=a,e.ray.intersectsSphere(Us)===!1)return;Zo.copy(s).invert(),$i.copy(e.ray).applyMatrix4(Zo);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const u=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let v=u,p=g-1;v<p;v+=l){const m=h.getX(v),b=h.getX(v+1),S=Fs(this,e,$i,c,m,b,v);S&&t.push(S)}if(this.isLineLoop){const v=h.getX(g-1),p=h.getX(u),m=Fs(this,e,$i,c,v,p,g-1);m&&t.push(m)}}else{const u=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let v=u,p=g-1;v<p;v+=l){const m=Fs(this,e,$i,c,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){const v=Fs(this,e,$i,c,g-1,u,g-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Fs(i,e,t,n,s,a,r){const o=i.geometry.attributes.position;if(ta.fromBufferAttribute(o,s),na.fromBufferAttribute(o,a),t.distanceSqToSegment(ta,na,Ba,Jo)>n)return;Ba.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ba);if(!(l<e.near||l>e.far))return{distance:l,point:Jo.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const Qo=new A,el=new A;class Xd extends Ks{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,a=t.count;s<a;s+=2)Qo.fromBufferAttribute(t,s),el.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Qo.distanceTo(el);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Pc extends ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const tl=new pt,Xr=new ra,Os=new ps,Bs=new A;class qd extends At{constructor(e=new wt,t=new Pc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Os.copy(n.boundingSphere),Os.applyMatrix4(s),Os.radius+=a,e.ray.intersectsSphere(Os)===!1)return;tl.copy(s).invert(),Xr.copy(e.ray).applyMatrix4(tl);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){const d=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let g=d,v=u;g<v;g++){const p=l.getX(g);Bs.fromBufferAttribute(f,p),nl(Bs,p,c,s,e,t,this)}}else{const d=Math.max(0,r.start),u=Math.min(f.count,r.start+r.count);for(let g=d,v=u;g<v;g++)Bs.fromBufferAttribute(f,g),nl(Bs,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function nl(i,e,t,n,s,a,r){const o=Xr.distanceSqToPoint(i);if(o<t){const c=new A;Xr.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class la extends Vt{constructor(e,t,n,s,a,r,o,c,l){super(e,t,n,s,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Lc extends Vt{constructor(e,t,n=ri,s,a,r,o=ln,c=ln,l,h=os,f=1){if(h!==os&&h!==ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,s,a,r,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ro(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ic extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class En extends wt{constructor(e=1,t=1,n=1,s=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),a=Math.floor(a);const h=[],f=[],d=[],u=[];let g=0;const v=[],p=n/2;let m=0;b(),r===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ct(f,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(u,2));function b(){const x=new A,P=new A;let _=0;const C=(t-e)/n;for(let I=0;I<=a;I++){const M=[],E=I/a,D=E*(t-e)+e;for(let O=0;O<=s;O++){const z=O/s,j=z*c+o,$=Math.sin(j),Y=Math.cos(j);P.x=D*$,P.y=-E*n+p,P.z=D*Y,f.push(P.x,P.y,P.z),x.set($,C,Y).normalize(),d.push(x.x,x.y,x.z),u.push(z,1-E),M.push(g++)}v.push(M)}for(let I=0;I<s;I++)for(let M=0;M<a;M++){const E=v[M][I],D=v[M+1][I],O=v[M+1][I+1],z=v[M][I+1];(e>0||M!==0)&&(h.push(E,D,z),_+=3),(t>0||M!==a-1)&&(h.push(D,O,z),_+=3)}l.addGroup(m,_,0),m+=_}function S(x){const P=g,_=new De,C=new A;let I=0;const M=x===!0?e:t,E=x===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,p*E,0),d.push(0,E,0),u.push(.5,.5),g++;const D=g;for(let O=0;O<=s;O++){const j=O/s*c+o,$=Math.cos(j),Y=Math.sin(j);C.x=M*Y,C.y=p*E,C.z=M*$,f.push(C.x,C.y,C.z),d.push(0,E,0),_.x=$*.5+.5,_.y=Y*.5*E+.5,u.push(_.x,_.y),g++}for(let O=0;O<s;O++){const z=P+O,j=D+O;x===!0?h.push(j,j+1,z):h.push(j+1,j,z),I+=3}l.addGroup(m,I,x===!0?1:2),m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new En(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ms extends En{constructor(e=1,t=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new ms(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ca extends wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const a=[],r=[];o(s),l(n),h(),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(a.slice(),3)),this.setAttribute("uv",new ct(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const S=new A,x=new A,P=new A;for(let _=0;_<t.length;_+=3)u(t[_+0],S),u(t[_+1],x),u(t[_+2],P),c(S,x,P,b)}function c(b,S,x,P){const _=P+1,C=[];for(let I=0;I<=_;I++){C[I]=[];const M=b.clone().lerp(x,I/_),E=S.clone().lerp(x,I/_),D=_-I;for(let O=0;O<=D;O++)O===0&&I===_?C[I][O]=M:C[I][O]=M.clone().lerp(E,O/D)}for(let I=0;I<_;I++)for(let M=0;M<2*(_-I)-1;M++){const E=Math.floor(M/2);M%2===0?(d(C[I][E+1]),d(C[I+1][E]),d(C[I][E])):(d(C[I][E+1]),d(C[I+1][E+1]),d(C[I+1][E]))}}function l(b){const S=new A;for(let x=0;x<a.length;x+=3)S.x=a[x+0],S.y=a[x+1],S.z=a[x+2],S.normalize().multiplyScalar(b),a[x+0]=S.x,a[x+1]=S.y,a[x+2]=S.z}function h(){const b=new A;for(let S=0;S<a.length;S+=3){b.x=a[S+0],b.y=a[S+1],b.z=a[S+2];const x=p(b)/2/Math.PI+.5,P=m(b)/Math.PI+.5;r.push(x,1-P)}g(),f()}function f(){for(let b=0;b<r.length;b+=6){const S=r[b+0],x=r[b+2],P=r[b+4],_=Math.max(S,x,P),C=Math.min(S,x,P);_>.9&&C<.1&&(S<.2&&(r[b+0]+=1),x<.2&&(r[b+2]+=1),P<.2&&(r[b+4]+=1))}}function d(b){a.push(b.x,b.y,b.z)}function u(b,S){const x=b*3;S.x=e[x+0],S.y=e[x+1],S.z=e[x+2]}function g(){const b=new A,S=new A,x=new A,P=new A,_=new De,C=new De,I=new De;for(let M=0,E=0;M<a.length;M+=9,E+=6){b.set(a[M+0],a[M+1],a[M+2]),S.set(a[M+3],a[M+4],a[M+5]),x.set(a[M+6],a[M+7],a[M+8]),_.set(r[E+0],r[E+1]),C.set(r[E+2],r[E+3]),I.set(r[E+4],r[E+5]),P.copy(b).add(S).add(x).divideScalar(3);const D=p(P);v(_,E+0,b,D),v(C,E+2,S,D),v(I,E+4,x,D)}}function v(b,S,x,P){P<0&&b.x===1&&(r[S]=b.x-1),x.x===0&&x.z===0&&(r[S]=P/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ca(e.vertices,e.indices,e.radius,e.details)}}class Cn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(s),t.push(a),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const a=n.length;let r;t?r=t:r=e*n[a-1];let o=0,c=a-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-r,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(a-1);const h=n[s],d=n[s+1]-h,u=(r-h)/d;return(s+u)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),c=t||(r.isVector2?new De:new A);return c.copy(o).sub(r).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new A,s=[],a=[],r=[],o=new A,c=new pt;for(let u=0;u<=e;u++){const g=u/e;s[u]=this.getTangentAt(g,new A)}a[0]=new A,r[0]=new A;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let u=1;u<=e;u++){if(a[u]=a[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(je(s[u-1].dot(s[u]),-1,1));a[u].applyMatrix4(c.makeRotationAxis(o,g))}r[u].crossVectors(s[u],a[u])}if(t===!0){let u=Math.acos(je(a[0].dot(a[e]),-1,1));u/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(u=-u);for(let g=1;g<=e;g++)a[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),r[g].crossVectors(s[g],a[g])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Dc extends Cn{constructor(e=0,t=0,n=1,s=1,a=0,r=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new De){const n=t,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+e*a;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class $d extends Dc{constructor(e,t,n,s,a,r){super(e,t,n,n,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function co(){let i=0,e=0,t=0,n=0;function s(a,r,o,c){i=a,e=o,t=-3*a+3*r-2*o-c,n=2*a-2*r+o+c}return{initCatmullRom:function(a,r,o,c,l){s(r,o,l*(o-a),l*(c-r))},initNonuniformCatmullRom:function(a,r,o,c,l,h,f){let d=(r-a)/l-(o-a)/(l+h)+(o-r)/h,u=(o-r)/h-(c-r)/(h+f)+(c-o)/f;d*=h,u*=h,s(r,o,d,u)},calc:function(a){const r=a*a,o=r*a;return i+e*a+t*r+n*o}}}const zs=new A,za=new co,Ha=new co,Va=new co;class kc extends Cn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new A){const n=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e;let o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%a]:(zs.subVectors(s[0],s[1]).add(s[0]),l=zs);const f=s[o%a],d=s[(o+1)%a];if(this.closed||o+2<a?h=s[(o+2)%a]:(zs.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=zs),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),u),v=Math.pow(f.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(h),u);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),za.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,g,v,p),Ha.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,g,v,p),Va.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(za.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Ha.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Va.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(za.calc(c),Ha.calc(c),Va.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new A().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function il(i,e,t,n,s){const a=(n-e)*.5,r=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+a+r)*c+(-3*t+3*n-2*a-r)*o+a*i+t}function Yd(i,e){const t=1-i;return t*t*e}function Kd(i,e){return 2*(1-i)*i*e}function jd(i,e){return i*i*e}function ts(i,e,t,n){return Yd(i,e)+Kd(i,t)+jd(i,n)}function Zd(i,e){const t=1-i;return t*t*t*e}function Jd(i,e){const t=1-i;return 3*t*t*i*e}function Qd(i,e){return 3*(1-i)*i*i*e}function eu(i,e){return i*i*i*e}function ns(i,e,t,n,s){return Zd(i,e)+Jd(i,t)+Qd(i,n)+eu(i,s)}class tu extends Cn{constructor(e=new De,t=new De,n=new De,s=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new De){const n=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(ns(e,s.x,a.x,r.x,o.x),ns(e,s.y,a.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class nu extends Cn{constructor(e=new A,t=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new A){const n=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(ns(e,s.x,a.x,r.x,o.x),ns(e,s.y,a.y,r.y,o.y),ns(e,s.z,a.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class iu extends Cn{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class su extends Cn{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class au extends Cn{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){const n=t,s=this.v0,a=this.v1,r=this.v2;return n.set(ts(e,s.x,a.x,r.x),ts(e,s.y,a.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Nc extends Cn{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){const n=t,s=this.v0,a=this.v1,r=this.v2;return n.set(ts(e,s.x,a.x,r.x),ts(e,s.y,a.y,r.y),ts(e,s.z,a.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ru extends Cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){const n=t,s=this.points,a=(s.length-1)*e,r=Math.floor(a),o=a-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return n.set(il(o,c.x,l.x,h.x,f.x),il(o,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new De().fromArray(s))}return this}}var ou=Object.freeze({__proto__:null,ArcCurve:$d,CatmullRomCurve3:kc,CubicBezierCurve:tu,CubicBezierCurve3:nu,EllipseCurve:Dc,LineCurve:iu,LineCurve3:su,QuadraticBezierCurve:au,QuadraticBezierCurve3:Nc,SplineCurve:ru});class ha extends ca{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ha(e.radius,e.detail)}}class pn extends ca{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new pn(e.radius,e.detail)}}class An extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=e/o,d=t/c,u=[],g=[],v=[],p=[];for(let m=0;m<h;m++){const b=m*d-r;for(let S=0;S<l;S++){const x=S*f-a;g.push(x,-b,0),v.push(0,0,1),p.push(S/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let b=0;b<o;b++){const S=b+l*m,x=b+l*(m+1),P=b+1+l*(m+1),_=b+1+l*m;u.push(S,x,_),u.push(x,P,_)}this.setIndex(u),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.width,e.height,e.widthSegments,e.heightSegments)}}class ho extends wt{constructor(e=.5,t=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let f=e;const d=(t-e)/s,u=new A,g=new De;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){const m=a+p/n*r;u.x=f*Math.cos(m),u.y=f*Math.sin(m),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,h.push(g.x,g.y)}f+=d}for(let v=0;v<s;v++){const p=v*(n+1);for(let m=0;m<n;m++){const b=m+p,S=b,x=b+n+1,P=b+n+2,_=b+1;o.push(S,x,_),o.push(x,P,_)}}this.setIndex(o),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ho(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Fi extends wt{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(r+o,Math.PI);let l=0;const h=[],f=new A,d=new A,u=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const b=[],S=m/n;let x=0;m===0&&r===0?x=.5/t:m===n&&c===Math.PI&&(x=-.5/t);for(let P=0;P<=t;P++){const _=P/t;f.x=-e*Math.cos(s+_*a)*Math.sin(r+S*o),f.y=e*Math.cos(r+S*o),f.z=e*Math.sin(s+_*a)*Math.sin(r+S*o),g.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),p.push(_+x,1-S),b.push(l++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){const S=h[m][b+1],x=h[m][b],P=h[m+1][b],_=h[m+1][b+1];(m!==0||r>0)&&u.push(S,x,_),(m!==n-1||c<Math.PI)&&u.push(x,P,_)}this.setIndex(u),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Bn extends wt{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a},n=Math.floor(n),s=Math.floor(s);const r=[],o=[],c=[],l=[],h=new A,f=new A,d=new A;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){const v=g/s*a,p=u/n*Math.PI*2;f.x=(e+t*Math.cos(p))*Math.cos(v),f.y=(e+t*Math.cos(p))*Math.sin(v),f.z=t*Math.sin(p),o.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){const v=(s+1)*u+g-1,p=(s+1)*(u-1)+g-1,m=(s+1)*(u-1)+g,b=(s+1)*u+g;r.push(v,p,b),r.push(p,m,b)}this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class uo extends wt{constructor(e=new Nc(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:a};const r=e.computeFrenetFrames(t,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new A,c=new A,l=new De;let h=new A;const f=[],d=[],u=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new ct(f,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(u,2));function v(){for(let S=0;S<t;S++)p(S);p(a===!1?t:0),b(),m()}function p(S){h=e.getPointAt(S/t,h);const x=r.normals[S],P=r.binormals[S];for(let _=0;_<=s;_++){const C=_/s*Math.PI*2,I=Math.sin(C),M=-Math.cos(C);c.x=M*x.x+I*P.x,c.y=M*x.y+I*P.y,c.z=M*x.z+I*P.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,f.push(o.x,o.y,o.z)}}function m(){for(let S=1;S<=t;S++)for(let x=1;x<=s;x++){const P=(s+1)*(S-1)+(x-1),_=(s+1)*S+(x-1),C=(s+1)*S+x,I=(s+1)*(S-1)+x;g.push(P,_,I),g.push(_,C,I)}}function b(){for(let S=0;S<=t;S++)for(let x=0;x<=s;x++)l.x=S/t,l.y=x/s,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new uo(new ou[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class It extends ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xc,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class lu extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class cu extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class fo extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class hu extends fo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ga=new pt,sl=new A,al=new A;class Uc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lo,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;sl.setFromMatrixPosition(e.matrixWorld),t.position.copy(sl),al.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(al),t.updateMatrixWorld(),Ga.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ga,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ga)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const rl=new pt,Yi=new A,Wa=new A;class du extends Uc{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new De(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),Yi.setFromMatrixPosition(e.matrixWorld),n.position.copy(Yi),Wa.copy(n.position),Wa.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Wa),n.updateMatrixWorld(),s.makeTranslation(-Yi.x,-Yi.y,-Yi.z),rl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rl,n.coordinateSystem,n.reversedDepth)}}class is extends fo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new du}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Fc extends Cc{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class uu extends Uc{constructor(){super(new Fc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fu extends fo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new uu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class pu extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class mu{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const ol=new pt;class ll{constructor(e,t,n=0,s=1/0){this.ray=new ra(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new oo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ol.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ol),this}intersectObject(e,t=!0,n=[]){return qr(e,this,n,t),n.sort(cl),n}intersectObjects(e,t=!0,n=[]){for(let s=0,a=e.length;s<a;s++)qr(e[s],this,n,t);return n.sort(cl),n}}function cl(i,e){return i.distance-e.distance}function qr(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const a=i.children;for(let r=0,o=a.length;r<o;r++)qr(a[r],e,t,!0)}}class gu extends Xd{constructor(e=10,t=10,n=4473924,s=8947848){n=new Ke(n),s=new Ke(s);const a=t/2,r=e/t,o=e/2,c=[],l=[];for(let d=0,u=0,g=-o;d<=t;d++,g+=r){c.push(-o,0,g,o,0,g),c.push(g,0,-o,g,0,o);const v=d===a?n:s;v.toArray(l,u),u+=3,v.toArray(l,u),u+=3,v.toArray(l,u),u+=3,v.toArray(l,u),u+=3}const h=new wt;h.setAttribute("position",new ct(c,3)),h.setAttribute("color",new ct(l,3));const f=new es({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function hl(i,e,t,n){const s=vu(n);switch(t){case gc:return i*e;case _c:return i*e/s.components*s.byteLength;case no:return i*e/s.components*s.byteLength;case yc:return i*e*2/s.components*s.byteLength;case io:return i*e*2/s.components*s.byteLength;case vc:return i*e*3/s.components*s.byteLength;case on:return i*e*4/s.components*s.byteLength;case so:return i*e*4/s.components*s.byteLength;case Xs:case qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $s:case Ys:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _r:case xr:return Math.max(i,16)*Math.max(e,8)/4;case vr:case yr:return Math.max(i,8)*Math.max(e,8)/2;case Mr:case br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Er:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tr:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ar:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Cr:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Rr:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Pr:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Lr:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ir:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Dr:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case kr:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Nr:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ur:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fr:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Or:case Br:case zr:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Hr:case Vr:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Gr:case Wr:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vu(i){switch(i){case gn:case uc:return{byteLength:1,components:1};case as:case fc:case us:return{byteLength:2,components:1};case eo:case to:return{byteLength:2,components:4};case ri:case Qr:case wn:return{byteLength:4,components:1};case pc:case mc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jr);function Oc(){let i=null,e=!1,t=null,n=null;function s(a,r){t(a,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function _u(i){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){const h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<f.length;u++){const g=f[d],v=f[u];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,f[d]=v)}f.length=d+1;for(let u=0,g=f.length;u<g;u++){const v=f[u];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:a,update:r}}var yu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xu=`#ifdef USE_ALPHAHASH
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
#endif`,Mu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Su=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Eu=`#ifdef USE_AOMAP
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
#endif`,Tu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Au=`#ifdef USE_BATCHING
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
#endif`,Cu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ru=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Iu=`#ifdef USE_IRIDESCENCE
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
#endif`,Du=`#ifdef USE_BUMPMAP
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
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ou=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vu=`#define PI 3.141592653589793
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
} // validated`,Gu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wu=`vec3 transformedNormal = objectNormal;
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
#endif`,Xu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$u=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ku="gl_FragColor = linearToOutputTexel( gl_FragColor );",ju=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zu=`#ifdef USE_ENVMAP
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
#endif`,Ju=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qu=`#ifdef USE_ENVMAP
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
#endif`,ef=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tf=`#ifdef USE_ENVMAP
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
#endif`,nf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,af=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,of=`#ifdef USE_GRADIENTMAP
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
}`,lf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,df=`uniform bool receiveShadow;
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
#endif`,uf=`#ifdef USE_ENVMAP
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
#endif`,ff=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vf=`PhysicalMaterial material;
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
#endif`,_f=`struct PhysicalMaterial {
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
}`,yf=`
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
#endif`,xf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ef=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Af=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rf=`#if defined( USE_POINTS_UV )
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
#endif`,Pf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,If=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Df=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nf=`#ifdef USE_MORPHTARGETS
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
#endif`,Uf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ff=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Of=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vf=`#ifdef USE_NORMALMAP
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
#endif`,Gf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$f=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ep=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ip=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sp=`float getShadowMask() {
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
}`,ap=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rp=`#ifdef USE_SKINNING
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
#endif`,op=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lp=`#ifdef USE_SKINNING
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
#endif`,cp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,up=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fp=`#ifdef USE_TRANSMISSION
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
#endif`,pp=`#ifdef USE_TRANSMISSION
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
#endif`,mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_p=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xp=`uniform sampler2D t2D;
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ep=`#include <common>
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
}`,Tp=`#if DEPTH_PACKING == 3200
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
}`,Ap=`#define DISTANCE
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
}`,Cp=`#define DISTANCE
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
}`,Rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lp=`uniform float scale;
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Dp=`#include <common>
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
}`,kp=`uniform vec3 diffuse;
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
}`,Np=`#define LAMBERT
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
}`,Up=`#define LAMBERT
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
}`,Fp=`#define MATCAP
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
}`,Op=`#define MATCAP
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
}`,Bp=`#define NORMAL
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
}`,zp=`#define NORMAL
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
}`,Hp=`#define PHONG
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
}`,Vp=`#define PHONG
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
}`,Gp=`#define STANDARD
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
}`,Wp=`#define STANDARD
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
}`,Xp=`#define TOON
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
}`,qp=`#define TOON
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
}`,$p=`uniform float size;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,Kp=`#include <common>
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
}`,jp=`uniform vec3 color;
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
}`,Zp=`uniform float rotation;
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:yu,alphahash_pars_fragment:xu,alphamap_fragment:Mu,alphamap_pars_fragment:bu,alphatest_fragment:Su,alphatest_pars_fragment:wu,aomap_fragment:Eu,aomap_pars_fragment:Tu,batching_pars_vertex:Au,batching_vertex:Cu,begin_vertex:Ru,beginnormal_vertex:Pu,bsdfs:Lu,iridescence_fragment:Iu,bumpmap_pars_fragment:Du,clipping_planes_fragment:ku,clipping_planes_pars_fragment:Nu,clipping_planes_pars_vertex:Uu,clipping_planes_vertex:Fu,color_fragment:Ou,color_pars_fragment:Bu,color_pars_vertex:zu,color_vertex:Hu,common:Vu,cube_uv_reflection_fragment:Gu,defaultnormal_vertex:Wu,displacementmap_pars_vertex:Xu,displacementmap_vertex:qu,emissivemap_fragment:$u,emissivemap_pars_fragment:Yu,colorspace_fragment:Ku,colorspace_pars_fragment:ju,envmap_fragment:Zu,envmap_common_pars_fragment:Ju,envmap_pars_fragment:Qu,envmap_pars_vertex:ef,envmap_physical_pars_fragment:uf,envmap_vertex:tf,fog_vertex:nf,fog_pars_vertex:sf,fog_fragment:af,fog_pars_fragment:rf,gradientmap_pars_fragment:of,lightmap_pars_fragment:lf,lights_lambert_fragment:cf,lights_lambert_pars_fragment:hf,lights_pars_begin:df,lights_toon_fragment:ff,lights_toon_pars_fragment:pf,lights_phong_fragment:mf,lights_phong_pars_fragment:gf,lights_physical_fragment:vf,lights_physical_pars_fragment:_f,lights_fragment_begin:yf,lights_fragment_maps:xf,lights_fragment_end:Mf,logdepthbuf_fragment:bf,logdepthbuf_pars_fragment:Sf,logdepthbuf_pars_vertex:wf,logdepthbuf_vertex:Ef,map_fragment:Tf,map_pars_fragment:Af,map_particle_fragment:Cf,map_particle_pars_fragment:Rf,metalnessmap_fragment:Pf,metalnessmap_pars_fragment:Lf,morphinstance_vertex:If,morphcolor_vertex:Df,morphnormal_vertex:kf,morphtarget_pars_vertex:Nf,morphtarget_vertex:Uf,normal_fragment_begin:Ff,normal_fragment_maps:Of,normal_pars_fragment:Bf,normal_pars_vertex:zf,normal_vertex:Hf,normalmap_pars_fragment:Vf,clearcoat_normal_fragment_begin:Gf,clearcoat_normal_fragment_maps:Wf,clearcoat_pars_fragment:Xf,iridescence_pars_fragment:qf,opaque_fragment:$f,packing:Yf,premultiplied_alpha_fragment:Kf,project_vertex:jf,dithering_fragment:Zf,dithering_pars_fragment:Jf,roughnessmap_fragment:Qf,roughnessmap_pars_fragment:ep,shadowmap_pars_fragment:tp,shadowmap_pars_vertex:np,shadowmap_vertex:ip,shadowmask_pars_fragment:sp,skinbase_vertex:ap,skinning_pars_vertex:rp,skinning_vertex:op,skinnormal_vertex:lp,specularmap_fragment:cp,specularmap_pars_fragment:hp,tonemapping_fragment:dp,tonemapping_pars_fragment:up,transmission_fragment:fp,transmission_pars_fragment:pp,uv_pars_fragment:mp,uv_pars_vertex:gp,uv_vertex:vp,worldpos_vertex:_p,background_vert:yp,background_frag:xp,backgroundCube_vert:Mp,backgroundCube_frag:bp,cube_vert:Sp,cube_frag:wp,depth_vert:Ep,depth_frag:Tp,distanceRGBA_vert:Ap,distanceRGBA_frag:Cp,equirect_vert:Rp,equirect_frag:Pp,linedashed_vert:Lp,linedashed_frag:Ip,meshbasic_vert:Dp,meshbasic_frag:kp,meshlambert_vert:Np,meshlambert_frag:Up,meshmatcap_vert:Fp,meshmatcap_frag:Op,meshnormal_vert:Bp,meshnormal_frag:zp,meshphong_vert:Hp,meshphong_frag:Vp,meshphysical_vert:Gp,meshphysical_frag:Wp,meshtoon_vert:Xp,meshtoon_frag:qp,points_vert:$p,points_frag:Yp,shadow_vert:Kp,shadow_frag:jp,sprite_vert:Zp,sprite_frag:Jp},me={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},dn={basic:{uniforms:Ht([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Ht([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Ht([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Ht([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Ht([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Ht([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Ht([me.points,me.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Ht([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Ht([me.common,me.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Ht([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Ht([me.sprite,me.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Ht([me.common,me.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Ht([me.lights,me.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};dn.physical={uniforms:Ht([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const Hs={r:0,b:0,g:0},jn=new cn,Qp=new pt;function em(i,e,t,n,s,a,r){const o=new Ke(0);let c=a===!0?0:1,l,h,f=null,d=0,u=null;function g(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?t:e).get(x)),x}function v(S){let x=!1;const P=g(S);P===null?m(o,c):P&&P.isColor&&(m(P,1),x=!0);const _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(S,x){const P=g(x);P&&(P.isCubeTexture||P.mapping===aa)?(h===void 0&&(h=new ee(new mn(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:Ui(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),jn.copy(x.backgroundRotation),jn.x*=-1,jn.y*=-1,jn.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(jn.y*=-1,jn.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Qp.makeRotationFromEuler(jn)),h.material.toneMapped=st.getTransfer(P.colorSpace)!==dt,(f!==P||d!==P.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=P,d=P.version,u=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new ee(new An(2,2),new Gn({name:"BackgroundMaterial",uniforms:Ui(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=st.getTransfer(P.colorSpace)!==dt,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(f!==P||d!==P.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=P,d=P.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,x){S.getRGB(Hs,Ac(i)),n.buffers.color.setClear(Hs.r,Hs.g,Hs.b,x,r)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,x=1){o.set(S),c=x,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,m(o,c)},render:v,addToRenderList:p,dispose:b}}function tm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let a=s,r=!1;function o(E,D,O,z,j){let $=!1;const Y=f(z,O,D);a!==Y&&(a=Y,l(a.object)),$=u(E,z,O,j),$&&g(E,z,O,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),($||r)&&(r=!1,x(E,D,O,z),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function c(){return i.createVertexArray()}function l(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function f(E,D,O){const z=O.wireframe===!0;let j=n[E.id];j===void 0&&(j={},n[E.id]=j);let $=j[D.id];$===void 0&&($={},j[D.id]=$);let Y=$[z];return Y===void 0&&(Y=d(c()),$[z]=Y),Y}function d(E){const D=[],O=[],z=[];for(let j=0;j<t;j++)D[j]=0,O[j]=0,z[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:z,object:E,attributes:{},index:null}}function u(E,D,O,z){const j=a.attributes,$=D.attributes;let Y=0;const te=O.getAttributes();for(const W in te)if(te[W].location>=0){const ge=j[W];let Re=$[W];if(Re===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(Re=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(Re=E.instanceColor)),ge===void 0||ge.attribute!==Re||Re&&ge.data!==Re.data)return!0;Y++}return a.attributesNum!==Y||a.index!==z}function g(E,D,O,z){const j={},$=D.attributes;let Y=0;const te=O.getAttributes();for(const W in te)if(te[W].location>=0){let ge=$[W];ge===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(ge=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(ge=E.instanceColor));const Re={};Re.attribute=ge,ge&&ge.data&&(Re.data=ge.data),j[W]=Re,Y++}a.attributes=j,a.attributesNum=Y,a.index=z}function v(){const E=a.newAttributes;for(let D=0,O=E.length;D<O;D++)E[D]=0}function p(E){m(E,0)}function m(E,D){const O=a.newAttributes,z=a.enabledAttributes,j=a.attributeDivisors;O[E]=1,z[E]===0&&(i.enableVertexAttribArray(E),z[E]=1),j[E]!==D&&(i.vertexAttribDivisor(E,D),j[E]=D)}function b(){const E=a.newAttributes,D=a.enabledAttributes;for(let O=0,z=D.length;O<z;O++)D[O]!==E[O]&&(i.disableVertexAttribArray(O),D[O]=0)}function S(E,D,O,z,j,$,Y){Y===!0?i.vertexAttribIPointer(E,D,O,j,$):i.vertexAttribPointer(E,D,O,z,j,$)}function x(E,D,O,z){v();const j=z.attributes,$=O.getAttributes(),Y=D.defaultAttributeValues;for(const te in $){const W=$[te];if(W.location>=0){let pe=j[te];if(pe===void 0&&(te==="instanceMatrix"&&E.instanceMatrix&&(pe=E.instanceMatrix),te==="instanceColor"&&E.instanceColor&&(pe=E.instanceColor)),pe!==void 0){const ge=pe.normalized,Re=pe.itemSize,Xe=e.get(pe);if(Xe===void 0)continue;const tt=Xe.buffer,mt=Xe.type,at=Xe.bytesPerElement,Z=mt===i.INT||mt===i.UNSIGNED_INT||pe.gpuType===Qr;if(pe.isInterleavedBufferAttribute){const ie=pe.data,Me=ie.stride,Oe=pe.offset;if(ie.isInstancedInterleavedBuffer){for(let Ae=0;Ae<W.locationSize;Ae++)m(W.location+Ae,ie.meshPerAttribute);E.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ae=0;Ae<W.locationSize;Ae++)p(W.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Ae=0;Ae<W.locationSize;Ae++)S(W.location+Ae,Re/W.locationSize,mt,ge,Me*at,(Oe+Re/W.locationSize*Ae)*at,Z)}else{if(pe.isInstancedBufferAttribute){for(let ie=0;ie<W.locationSize;ie++)m(W.location+ie,pe.meshPerAttribute);E.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let ie=0;ie<W.locationSize;ie++)p(W.location+ie);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let ie=0;ie<W.locationSize;ie++)S(W.location+ie,Re/W.locationSize,mt,ge,Re*at,Re/W.locationSize*ie*at,Z)}}else if(Y!==void 0){const ge=Y[te];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(W.location,ge);break;case 3:i.vertexAttrib3fv(W.location,ge);break;case 4:i.vertexAttrib4fv(W.location,ge);break;default:i.vertexAttrib1fv(W.location,ge)}}}}b()}function P(){I();for(const E in n){const D=n[E];for(const O in D){const z=D[O];for(const j in z)h(z[j].object),delete z[j];delete D[O]}delete n[E]}}function _(E){if(n[E.id]===void 0)return;const D=n[E.id];for(const O in D){const z=D[O];for(const j in z)h(z[j].object),delete z[j];delete D[O]}delete n[E.id]}function C(E){for(const D in n){const O=n[D];if(O[E.id]===void 0)continue;const z=O[E.id];for(const j in z)h(z[j].object),delete z[j];delete O[E.id]}}function I(){M(),r=!0,a!==s&&(a=s,l(a.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:_,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:p,disableUnusedAttributes:b}}function nm(i,e,t){let n;function s(l){n=l}function a(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function r(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function o(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];t.update(u,n,1)}function c(l,h,f,d){if(f===0)return;const u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)r(l[g],h[g],d[g]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,f);let g=0;for(let v=0;v<f;v++)g+=h[v]*d[v];t.update(g,n,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function im(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==on&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const I=C===us&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==gn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==wn&&!I)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,_=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:P,maxSamples:_}}function sm(i){const e=this;let t=null,n=0,s=!1,a=!1;const r=new Qn,o=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){const g=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||a&&!p)a?h(null):l();else{const b=a?0:n,S=b*4;let x=m.clippingState||null;c.value=x,x=h(g,d,S,u);for(let P=0;P!==S;++P)x[P]=t[P];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,u,g){const v=f!==null?f.length:0;let p=null;if(v!==0){if(p=c.value,g!==!0||p===null){const m=u+v*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,x=u;S!==v;++S,x+=4)r.copy(f[S]).applyMatrix4(b,o),r.normal.toArray(p,x),p[x+3]=r.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function am(i){let e=new WeakMap;function t(r,o){return o===pr?r.mapping=Di:o===mr&&(r.mapping=ki),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===pr||o===mr)if(e.has(r)){const c=e.get(r).texture;return t(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Bd(c.height);return l.fromEquirectangularTexture(i,r),e.set(r,l),r.addEventListener("dispose",s),t(l.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}const Ai=4,dl=[.125,.215,.35,.446,.526,.582],ni=20,Xa=new Fc,ul=new Ke;let qa=null,$a=0,Ya=0,Ka=!1;const ei=(1+Math.sqrt(5))/2,wi=1/ei,fl=[new A(-ei,wi,0),new A(ei,wi,0),new A(-wi,0,ei),new A(wi,0,ei),new A(0,ei,-wi),new A(0,ei,wi),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],rm=new A;class pl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,a={}){const{size:r=256,position:o=rm}=a;qa=this._renderer.getRenderTarget(),$a=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),Ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qa,$a,Ya),this._renderer.xr.enabled=Ka,e.scissorTest=!1,Vs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Di||e.mapping===ki?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qa=this._renderer.getRenderTarget(),$a=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),Ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:us,format:on,colorSpace:Ni,depthBuffer:!1},s=ml(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ml(e,t,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=om(a)),this._blurMaterial=lm(a,e,t)}return s}_compileMaterial(e){const t=new ee(this._lodPlanes[0],e);this._renderer.compile(t,Xa)}_sceneToCubeUV(e,t,n,s,a){const c=new Kt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(ul),f.toneMapping=Hn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const v=new Je({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),p=new ee(new mn,v);let m=!1;const b=e.background;b?b.isColor&&(v.color.copy(b),e.background=null,m=!0):(v.color.copy(ul),m=!0);for(let S=0;S<6;S++){const x=S%3;x===0?(c.up.set(0,l[S],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x+h[S],a.y,a.z)):x===1?(c.up.set(0,0,l[S]),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y+h[S],a.z)):(c.up.set(0,l[S],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y,a.z+h[S]));const P=this._cubeSize;Vs(s,x*P,S>2?P:0,P,P),f.setRenderTarget(s),m&&f.render(p,c),f.render(e,c)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=u,f.autoClear=d,e.background=b}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Di||e.mapping===ki;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gl());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new ee(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;const c=this._cubeSize;Vs(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(r,Xa)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=fl[(s-a-1)%fl.length];this._blur(e,a-1,a,r,o)}t.autoClear=n}_blur(e,t,n,s,a){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",a),this._halfBlur(r,e,n,n,s,"longitudinal",a)}_halfBlur(e,t,n,s,a,r,o){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new ee(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*u):2*Math.PI/(2*ni-1),v=a/g,p=isFinite(a)?1+Math.floor(h*v):ni;p>ni&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ni}`);const m=[];let b=0;for(let C=0;C<ni;++C){const I=C/v,M=Math.exp(-I*I/2);m.push(M),C===0?b+=M:C<p&&(b+=2*M)}for(let C=0;C<m.length;C++)m[C]=m[C]/b;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;const x=this._sizeLods[s],P=3*x*(s>S-Ai?s-S+Ai:0),_=4*(this._cubeSize-x);Vs(t,P,_,3*x,2*x),c.setRenderTarget(t),c.render(f,Xa)}}function om(i){const e=[],t=[],n=[];let s=i;const a=i-Ai+1+dl.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);t.push(o);let c=1/o;r>i-Ai?c=dl[r-i+Ai-1]:r===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,v=3,p=2,m=1,b=new Float32Array(v*g*u),S=new Float32Array(p*g*u),x=new Float32Array(m*g*u);for(let _=0;_<u;_++){const C=_%3*2/3-1,I=_>2?0:-1,M=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];b.set(M,v*g*_),S.set(d,p*g*_);const E=[_,_,_,_,_,_];x.set(E,m*g*_)}const P=new wt;P.setAttribute("position",new jt(b,v)),P.setAttribute("uv",new jt(S,p)),P.setAttribute("faceIndex",new jt(x,m)),e.push(P),s>Ai&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ml(i,e,t){const n=new oi(i,e,t);return n.texture.mapping=aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function lm(i,e,t){const n=new Float32Array(ni),s=new A(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:ni,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:po(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function gl(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:po(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function vl(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:po(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function po(){return`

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
	`}function cm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===pr||c===mr,h=c===Di||c===ki;if(l||h){let f=e.get(o);const d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new pl(i)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{const u=o.image;return l&&u&&u.height>0||h&&u&&s(u)?(t===null&&(t=new pl(i)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",a),f.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function a(o){const c=o.target;c.removeEventListener("dispose",a);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function hm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&hs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function dm(i,e,t,n){const s={},a=new WeakMap;function r(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete s[d.id];const u=a.get(d);u&&(e.remove(u),a.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,t.memory.geometries++),d}function c(f){const d=f.attributes;for(const u in d)e.update(d[u],i.ARRAY_BUFFER)}function l(f){const d=[],u=f.index,g=f.attributes.position;let v=0;if(u!==null){const b=u.array;v=u.version;for(let S=0,x=b.length;S<x;S+=3){const P=b[S+0],_=b[S+1],C=b[S+2];d.push(P,_,_,C,C,P)}}else if(g!==void 0){const b=g.array;v=g.version;for(let S=0,x=b.length/3-1;S<x;S+=3){const P=S+0,_=S+1,C=S+2;d.push(P,_,_,C,C,P)}}else return;const p=new(bc(d)?Tc:Ec)(d,1);p.version=v;const m=a.get(f);m&&e.remove(m),a.set(f,p)}function h(f){const d=a.get(f);if(d){const u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return a.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function um(i,e,t){let n;function s(d){n=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function c(d,u){i.drawElements(n,u,a,d*r),t.update(u,n,1)}function l(d,u,g){g!==0&&(i.drawElementsInstanced(n,u,a,d*r,g),t.update(u,n,g))}function h(d,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,a,d,0,g);let p=0;for(let m=0;m<g;m++)p+=u[m];t.update(p,n,1)}function f(d,u,g,v){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/r,u[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,u,0,a,d,0,v,0,g);let m=0;for(let b=0;b<g;b++)m+=u[b]*v[b];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function fm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function pm(i,e,t){const n=new WeakMap,s=new ut;function a(r,o,c){const l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==f){let E=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",E)};var u=E;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),p===!0&&(x=3);let P=o.attributes.position.count*x,_=1;P>e.maxTextureSize&&(_=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const C=new Float32Array(P*_*4*f),I=new Sc(C,P,_,f);I.type=wn,I.needsUpdate=!0;const M=x*4;for(let D=0;D<f;D++){const O=m[D],z=b[D],j=S[D],$=P*_*4*D;for(let Y=0;Y<O.count;Y++){const te=Y*M;g===!0&&(s.fromBufferAttribute(O,Y),C[$+te+0]=s.x,C[$+te+1]=s.y,C[$+te+2]=s.z,C[$+te+3]=0),v===!0&&(s.fromBufferAttribute(z,Y),C[$+te+4]=s.x,C[$+te+5]=s.y,C[$+te+6]=s.z,C[$+te+7]=0),p===!0&&(s.fromBufferAttribute(j,Y),C[$+te+8]=s.x,C[$+te+9]=s.y,C[$+te+10]=s.z,C[$+te+11]=j.itemSize===4?s.w:1)}}d={count:f,texture:I,size:new De(P,_)},n.set(o,d),o.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const v=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function mm(i,e,t,n){let s=new WeakMap;function a(c){const l=n.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function r(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:r}}const Bc=new Vt,_l=new Lc(1,1),zc=new Sc,Hc=new bd,Vc=new Rc,yl=[],xl=[],Ml=new Float32Array(16),bl=new Float32Array(9),Sl=new Float32Array(4);function Hi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let a=yl[s];if(a===void 0&&(a=new Float32Array(s),yl[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function Ct(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Rt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function da(i,e){let t=xl[e];t===void 0&&(t=new Int32Array(e),xl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function gm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2fv(this.addr,e),Rt(t,e)}}function _m(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;i.uniform3fv(this.addr,e),Rt(t,e)}}function ym(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4fv(this.addr,e),Rt(t,e)}}function xm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;Sl.set(n),i.uniformMatrix2fv(this.addr,!1,Sl),Rt(t,n)}}function Mm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;bl.set(n),i.uniformMatrix3fv(this.addr,!1,bl),Rt(t,n)}}function bm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;Ml.set(n),i.uniformMatrix4fv(this.addr,!1,Ml),Rt(t,n)}}function Sm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function wm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2iv(this.addr,e),Rt(t,e)}}function Em(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3iv(this.addr,e),Rt(t,e)}}function Tm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4iv(this.addr,e),Rt(t,e)}}function Am(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Cm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2uiv(this.addr,e),Rt(t,e)}}function Rm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3uiv(this.addr,e),Rt(t,e)}}function Pm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4uiv(this.addr,e),Rt(t,e)}}function Lm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(_l.compareFunction=Mc,a=_l):a=Bc,t.setTexture2D(e||a,s)}function Im(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Hc,s)}function Dm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Vc,s)}function km(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zc,s)}function Nm(i){switch(i){case 5126:return gm;case 35664:return vm;case 35665:return _m;case 35666:return ym;case 35674:return xm;case 35675:return Mm;case 35676:return bm;case 5124:case 35670:return Sm;case 35667:case 35671:return wm;case 35668:case 35672:return Em;case 35669:case 35673:return Tm;case 5125:return Am;case 36294:return Cm;case 36295:return Rm;case 36296:return Pm;case 35678:case 36198:case 36298:case 36306:case 35682:return Lm;case 35679:case 36299:case 36307:return Im;case 35680:case 36300:case 36308:case 36293:return Dm;case 36289:case 36303:case 36311:case 36292:return km}}function Um(i,e){i.uniform1fv(this.addr,e)}function Fm(i,e){const t=Hi(e,this.size,2);i.uniform2fv(this.addr,t)}function Om(i,e){const t=Hi(e,this.size,3);i.uniform3fv(this.addr,t)}function Bm(i,e){const t=Hi(e,this.size,4);i.uniform4fv(this.addr,t)}function zm(i,e){const t=Hi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Hm(i,e){const t=Hi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Vm(i,e){const t=Hi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Gm(i,e){i.uniform1iv(this.addr,e)}function Wm(i,e){i.uniform2iv(this.addr,e)}function Xm(i,e){i.uniform3iv(this.addr,e)}function qm(i,e){i.uniform4iv(this.addr,e)}function $m(i,e){i.uniform1uiv(this.addr,e)}function Ym(i,e){i.uniform2uiv(this.addr,e)}function Km(i,e){i.uniform3uiv(this.addr,e)}function jm(i,e){i.uniform4uiv(this.addr,e)}function Zm(i,e,t){const n=this.cache,s=e.length,a=da(t,s);Ct(n,a)||(i.uniform1iv(this.addr,a),Rt(n,a));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||Bc,a[r])}function Jm(i,e,t){const n=this.cache,s=e.length,a=da(t,s);Ct(n,a)||(i.uniform1iv(this.addr,a),Rt(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Hc,a[r])}function Qm(i,e,t){const n=this.cache,s=e.length,a=da(t,s);Ct(n,a)||(i.uniform1iv(this.addr,a),Rt(n,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Vc,a[r])}function e0(i,e,t){const n=this.cache,s=e.length,a=da(t,s);Ct(n,a)||(i.uniform1iv(this.addr,a),Rt(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||zc,a[r])}function t0(i){switch(i){case 5126:return Um;case 35664:return Fm;case 35665:return Om;case 35666:return Bm;case 35674:return zm;case 35675:return Hm;case 35676:return Vm;case 5124:case 35670:return Gm;case 35667:case 35671:return Wm;case 35668:case 35672:return Xm;case 35669:case 35673:return qm;case 5125:return $m;case 36294:return Ym;case 36295:return Km;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return Zm;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return Qm;case 36289:case 36303:case 36311:case 36292:return e0}}class n0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Nm(t.type)}}class i0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t0(t.type)}}class s0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],n)}}}const ja=/(\w+)(\])?(\[|\.)?/g;function wl(i,e){i.seq.push(e),i.map[e.id]=e}function a0(i,e,t){const n=i.name,s=n.length;for(ja.lastIndex=0;;){const a=ja.exec(n),r=ja.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===s){wl(t,l===void 0?new n0(o,i,e):new i0(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new s0(o),wl(t,f)),t=f}}}class js{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=e.getActiveUniform(t,s),r=e.getUniformLocation(t,a.name);a0(a,r,this)}}setValue(e,t,n,s){const a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function El(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const r0=37297;let o0=0;function l0(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const Tl=new $e;function c0(i){st._getMatrix(Tl,st.workingColorSpace,i);const e=`mat3( ${Tl.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case Js:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Al(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+l0(i.getShaderSource(e),o)}else return a}function h0(i,e){const t=c0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function d0(i,e){let t;switch(e){case Uh:t="Linear";break;case Fh:t="Reinhard";break;case Oh:t="Cineon";break;case hc:t="ACESFilmic";break;case zh:t="AgX";break;case Hh:t="Neutral";break;case Bh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Gs=new A;function u0(){st.getLuminanceCoefficients(Gs);const i=Gs.x.toFixed(4),e=Gs.y.toFixed(4),t=Gs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ki).join(`
`)}function p0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function m0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(e,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function Ki(i){return i!==""}function Cl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const g0=/^[ \t]*#include +<([\w\d./]+)>/gm;function $r(i){return i.replace(g0,_0)}const v0=new Map;function _0(i,e){let t=Ye[e];if(t===void 0){const n=v0.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return $r(t)}const y0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pl(i){return i.replace(y0,x0)}function x0(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Ll(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function M0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===oc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===lc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Sn&&(e="SHADOWMAP_TYPE_VSM"),e}function b0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Di:case ki:e="ENVMAP_TYPE_CUBE";break;case aa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function S0(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ki&&(e="ENVMAP_MODE_REFRACTION"),e}function w0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case cc:e="ENVMAP_BLENDING_MULTIPLY";break;case kh:e="ENVMAP_BLENDING_MIX";break;case Nh:e="ENVMAP_BLENDING_ADD";break}return e}function E0(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function T0(i,e,t,n){const s=i.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const c=M0(t),l=b0(t),h=S0(t),f=w0(t),d=E0(t),u=f0(t),g=p0(a),v=s.createProgram();let p,m,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ki).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ki).join(`
`),m.length>0&&(m+=`
`)):(p=[Ll(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ki).join(`
`),m=[Ll(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hn?"#define TONE_MAPPING":"",t.toneMapping!==Hn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Hn?d0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,h0("linearToOutputTexel",t.outputColorSpace),u0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ki).join(`
`)),r=$r(r),r=Cl(r,t),r=Rl(r,t),o=$r(o),o=Cl(o,t),o=Rl(o,t),r=Pl(r),o=Pl(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Io?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Io?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=b+p+r,x=b+m+o,P=El(s,s.VERTEX_SHADER,S),_=El(s,s.FRAGMENT_SHADER,x);s.attachShader(v,P),s.attachShader(v,_),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(D){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(v)||"",z=s.getShaderInfoLog(P)||"",j=s.getShaderInfoLog(_)||"",$=O.trim(),Y=z.trim(),te=j.trim();let W=!0,pe=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,_);else{const ge=Al(s,P,"vertex"),Re=Al(s,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+$+`
`+ge+`
`+Re)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(Y===""||te==="")&&(pe=!1);pe&&(D.diagnostics={runnable:W,programLog:$,vertexShader:{log:Y,prefix:p},fragmentShader:{log:te,prefix:m}})}s.deleteShader(P),s.deleteShader(_),I=new js(s,v),M=m0(s,v)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(v,r0)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=o0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=_,this}let A0=0;class C0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new R0(e),t.set(e,n)),n}}class R0{constructor(e){this.id=A0++,this.code=e,this.usedTimes=0}}function P0(i,e,t,n,s,a,r){const o=new oo,c=new C0,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures;let u=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,E,D,O,z){const j=O.fog,$=z.geometry,Y=M.isMeshStandardMaterial?O.environment:null,te=(M.isMeshStandardMaterial?t:e).get(M.envMap||Y),W=te&&te.mapping===aa?te.image.height:null,pe=g[M.type];M.precision!==null&&(u=s.getMaxPrecision(M.precision),u!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",u,"instead."));const ge=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Re=ge!==void 0?ge.length:0;let Xe=0;$.morphAttributes.position!==void 0&&(Xe=1),$.morphAttributes.normal!==void 0&&(Xe=2),$.morphAttributes.color!==void 0&&(Xe=3);let tt,mt,at,Z;if(pe){const ot=dn[pe];tt=ot.vertexShader,mt=ot.fragmentShader}else tt=M.vertexShader,mt=M.fragmentShader,c.update(M),at=c.getVertexShaderID(M),Z=c.getFragmentShaderID(M);const ie=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Oe=z.isInstancedMesh===!0,Ae=z.isBatchedMesh===!0,Ze=!!M.map,X=!!M.matcap,T=!!te,de=!!M.aoMap,ne=!!M.lightMap,Q=!!M.bumpMap,se=!!M.normalMap,be=!!M.displacementMap,re=!!M.emissiveMap,Te=!!M.metalnessMap,We=!!M.roughnessMap,rt=M.anisotropy>0,R=M.clearcoat>0,y=M.dispersion>0,B=M.iridescence>0,K=M.sheen>0,ae=M.transmission>0,q=rt&&!!M.anisotropyMap,Ie=R&&!!M.clearcoatMap,ue=R&&!!M.clearcoatNormalMap,Ce=R&&!!M.clearcoatRoughnessMap,Pe=B&&!!M.iridescenceMap,ce=B&&!!M.iridescenceThicknessMap,ye=K&&!!M.sheenColorMap,He=K&&!!M.sheenRoughnessMap,Le=!!M.specularMap,ve=!!M.specularColorMap,qe=!!M.specularIntensityMap,N=ae&&!!M.transmissionMap,he=ae&&!!M.thicknessMap,fe=!!M.gradientMap,Se=!!M.alphaMap,oe=M.alphaTest>0,J=!!M.alphaHash,Ee=!!M.extensions;let Ge=Hn;M.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ge=i.toneMapping);const gt={shaderID:pe,shaderType:M.type,shaderName:M.name,vertexShader:tt,fragmentShader:mt,defines:M.defines,customVertexShaderID:at,customFragmentShaderID:Z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:u,batching:Ae,batchingColor:Ae&&z._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&z.instanceColor!==null,instancingMorph:Oe&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Ni,alphaToCoverage:!!M.alphaToCoverage,map:Ze,matcap:X,envMap:T,envMapMode:T&&te.mapping,envMapCubeUVHeight:W,aoMap:de,lightMap:ne,bumpMap:Q,normalMap:se,displacementMap:d&&be,emissiveMap:re,normalMapObjectSpace:se&&M.normalMapType===Xh,normalMapTangentSpace:se&&M.normalMapType===xc,metalnessMap:Te,roughnessMap:We,anisotropy:rt,anisotropyMap:q,clearcoat:R,clearcoatMap:Ie,clearcoatNormalMap:ue,clearcoatRoughnessMap:Ce,dispersion:y,iridescence:B,iridescenceMap:Pe,iridescenceThicknessMap:ce,sheen:K,sheenColorMap:ye,sheenRoughnessMap:He,specularMap:Le,specularColorMap:ve,specularIntensityMap:qe,transmission:ae,transmissionMap:N,thicknessMap:he,gradientMap:fe,opaque:M.transparent===!1&&M.blending===Ri&&M.alphaToCoverage===!1,alphaMap:Se,alphaTest:oe,alphaHash:J,combine:M.combine,mapUv:Ze&&v(M.map.channel),aoMapUv:de&&v(M.aoMap.channel),lightMapUv:ne&&v(M.lightMap.channel),bumpMapUv:Q&&v(M.bumpMap.channel),normalMapUv:se&&v(M.normalMap.channel),displacementMapUv:be&&v(M.displacementMap.channel),emissiveMapUv:re&&v(M.emissiveMap.channel),metalnessMapUv:Te&&v(M.metalnessMap.channel),roughnessMapUv:We&&v(M.roughnessMap.channel),anisotropyMapUv:q&&v(M.anisotropyMap.channel),clearcoatMapUv:Ie&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:ue&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:He&&v(M.sheenRoughnessMap.channel),specularMapUv:Le&&v(M.specularMap.channel),specularColorMapUv:ve&&v(M.specularColorMap.channel),specularIntensityMapUv:qe&&v(M.specularIntensityMap.channel),transmissionMapUv:N&&v(M.transmissionMap.channel),thicknessMapUv:he&&v(M.thicknessMap.channel),alphaMapUv:Se&&v(M.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(se||rt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!$.attributes.uv&&(Ze||Se),fog:!!j,useFog:M.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Me,skinning:z.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:Xe,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ge,decodeVideoTexture:Ze&&M.map.isVideoTexture===!0&&st.getTransfer(M.map.colorSpace)===dt,decodeVideoTextureEmissive:re&&M.emissiveMap.isVideoTexture===!0&&st.getTransfer(M.emissiveMap.colorSpace)===dt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ot,flipSided:M.side===Wt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ee&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&M.extensions.multiDraw===!0||Ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function m(M){const E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(const D in M.defines)E.push(D),E.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(b(E,M),S(E,M),E.push(i.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function b(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function S(M,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),E.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){const E=g[M.type];let D;if(E){const O=dn[E];D=Nd.clone(O.uniforms)}else D=M.uniforms;return D}function P(M,E){let D;for(let O=0,z=h.length;O<z;O++){const j=h[O];if(j.cacheKey===E){D=j,++D.usedTimes;break}}return D===void 0&&(D=new T0(i,E,M,a),h.push(D)),D}function _(M){if(--M.usedTimes===0){const E=h.indexOf(M);h[E]=h[h.length-1],h.pop(),M.destroy()}}function C(M){c.remove(M)}function I(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:P,releaseProgram:_,releaseShaderCache:C,programs:h,dispose:I}}function L0(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,c){i.get(r)[o]=c}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function I0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Il(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Dl(){const i=[];let e=0;const t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(f,d,u,g,v,p){let m=i[e];return m===void 0?(m={id:f.id,object:f,geometry:d,material:u,groupOrder:g,renderOrder:f.renderOrder,z:v,group:p},i[e]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=u,m.groupOrder=g,m.renderOrder=f.renderOrder,m.z=v,m.group=p),e++,m}function o(f,d,u,g,v,p){const m=r(f,d,u,g,v,p);u.transmission>0?n.push(m):u.transparent===!0?s.push(m):t.push(m)}function c(f,d,u,g,v,p){const m=r(f,d,u,g,v,p);u.transmission>0?n.unshift(m):u.transparent===!0?s.unshift(m):t.unshift(m)}function l(f,d){t.length>1&&t.sort(f||I0),n.length>1&&n.sort(d||Il),s.length>1&&s.sort(d||Il)}function h(){for(let f=e,d=i.length;f<d;f++){const u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:o,unshift:c,finish:h,sort:l}}function D0(){let i=new WeakMap;function e(n,s){const a=i.get(n);let r;return a===void 0?(r=new Dl,i.set(n,[r])):s>=a.length?(r=new Dl,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function k0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new Ke};break;case"SpotLight":t={position:new A,direction:new A,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new A,halfWidth:new A,halfHeight:new A};break}return i[e.id]=t,t}}}function N0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let U0=0;function F0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function O0(i){const e=new k0,t=N0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new A);const s=new A,a=new pt,r=new pt;function o(l){let h=0,f=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let u=0,g=0,v=0,p=0,m=0,b=0,S=0,x=0,P=0,_=0,C=0;l.sort(F0);for(let M=0,E=l.length;M<E;M++){const D=l[M],O=D.color,z=D.intensity,j=D.distance,$=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=O.r*z,f+=O.g*z,d+=O.b*z;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(D.sh.coefficients[Y],z);C++}else if(D.isDirectionalLight){const Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const te=D.shadow,W=t.get(D);W.shadowIntensity=te.intensity,W.shadowBias=te.bias,W.shadowNormalBias=te.normalBias,W.shadowRadius=te.radius,W.shadowMapSize=te.mapSize,n.directionalShadow[u]=W,n.directionalShadowMap[u]=$,n.directionalShadowMatrix[u]=D.shadow.matrix,b++}n.directional[u]=Y,u++}else if(D.isSpotLight){const Y=e.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(O).multiplyScalar(z),Y.distance=j,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,n.spot[v]=Y;const te=D.shadow;if(D.map&&(n.spotLightMap[P]=D.map,P++,te.updateMatrices(D),D.castShadow&&_++),n.spotLightMatrix[v]=te.matrix,D.castShadow){const W=t.get(D);W.shadowIntensity=te.intensity,W.shadowBias=te.bias,W.shadowNormalBias=te.normalBias,W.shadowRadius=te.radius,W.shadowMapSize=te.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=$,x++}v++}else if(D.isRectAreaLight){const Y=e.get(D);Y.color.copy(O).multiplyScalar(z),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),n.rectArea[p]=Y,p++}else if(D.isPointLight){const Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){const te=D.shadow,W=t.get(D);W.shadowIntensity=te.intensity,W.shadowBias=te.bias,W.shadowNormalBias=te.normalBias,W.shadowRadius=te.radius,W.shadowMapSize=te.mapSize,W.shadowCameraNear=te.camera.near,W.shadowCameraFar=te.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=D.shadow.matrix,S++}n.point[g]=Y,g++}else if(D.isHemisphereLight){const Y=e.get(D);Y.skyColor.copy(D.color).multiplyScalar(z),Y.groundColor.copy(D.groundColor).multiplyScalar(z),n.hemi[m]=Y,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==u||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==p||I.hemiLength!==m||I.numDirectionalShadows!==b||I.numPointShadows!==S||I.numSpotShadows!==x||I.numSpotMaps!==P||I.numLightProbes!==C)&&(n.directional.length=u,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+P-_,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=C,I.directionalLength=u,I.pointLength=g,I.spotLength=v,I.rectAreaLength=p,I.hemiLength=m,I.numDirectionalShadows=b,I.numPointShadows=S,I.numSpotShadows=x,I.numSpotMaps=P,I.numLightProbes=C,n.version=U0++)}function c(l,h){let f=0,d=0,u=0,g=0,v=0;const p=h.matrixWorldInverse;for(let m=0,b=l.length;m<b;m++){const S=l[m];if(S.isDirectionalLight){const x=n.directional[f];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),f++}else if(S.isSpotLight){const x=n.spot[u];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),u++}else if(S.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(p),r.identity(),a.copy(S.matrixWorld),a.premultiply(p),r.extractRotation(a),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),g++}else if(S.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(p),v++}}}return{setup:o,setupView:c,state:n}}function kl(i){const e=new O0(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function a(h){t.push(h)}function r(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:r}}function B0(i){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new kl(i),e.set(s,[o])):a>=r.length?(o=new kl(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const z0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H0=`uniform sampler2D shadow_pass;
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
}`;function V0(i,e,t){let n=new lo;const s=new De,a=new De,r=new ut,o=new lu({depthPacking:Wh}),c=new cu,l={},h=t.maxTextureSize,f={[Vn]:Wt,[Wt]:Vn,[Ot]:Ot},d=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:z0,fragmentShader:H0}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const g=new wt;g.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ee(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oc;let m=this.type;this.render=function(_,C,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||_.length===0)return;const M=i.getRenderTarget(),E=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(zn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const z=m!==Sn&&this.type===Sn,j=m===Sn&&this.type!==Sn;for(let $=0,Y=_.length;$<Y;$++){const te=_[$],W=te.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const pe=W.getFrameExtents();if(s.multiply(pe),a.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/pe.x),s.x=a.x*pe.x,W.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/pe.y),s.y=a.y*pe.y,W.mapSize.y=a.y)),W.map===null||z===!0||j===!0){const Re=this.type!==Sn?{minFilter:ln,magFilter:ln}:{};W.map!==null&&W.map.dispose(),W.map=new oi(s.x,s.y,Re),W.map.texture.name=te.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const ge=W.getViewportCount();for(let Re=0;Re<ge;Re++){const Xe=W.getViewport(Re);r.set(a.x*Xe.x,a.y*Xe.y,a.x*Xe.z,a.y*Xe.w),O.viewport(r),W.updateMatrices(te,Re),n=W.getFrustum(),x(C,I,W.camera,te,this.type)}W.isPointLightShadow!==!0&&this.type===Sn&&b(W,I),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(M,E,D)};function b(_,C){const I=e.update(v);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,u.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new oi(s.x,s.y)),d.uniforms.shadow_pass.value=_.map.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(C,null,I,d,v,null),u.uniforms.shadow_pass.value=_.mapPass.texture,u.uniforms.resolution.value=_.mapSize,u.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(C,null,I,u,v,null)}function S(_,C,I,M){let E=null;const D=I.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(D!==void 0)E=D;else if(E=I.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const O=E.uuid,z=C.uuid;let j=l[O];j===void 0&&(j={},l[O]=j);let $=j[z];$===void 0&&($=E.clone(),j[z]=$,C.addEventListener("dispose",P)),E=$}if(E.visible=C.visible,E.wireframe=C.wireframe,M===Sn?E.side=C.shadowSide!==null?C.shadowSide:C.side:E.side=C.shadowSide!==null?C.shadowSide:f[C.side],E.alphaMap=C.alphaMap,E.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,E.map=C.map,E.clipShadows=C.clipShadows,E.clippingPlanes=C.clippingPlanes,E.clipIntersection=C.clipIntersection,E.displacementMap=C.displacementMap,E.displacementScale=C.displacementScale,E.displacementBias=C.displacementBias,E.wireframeLinewidth=C.wireframeLinewidth,E.linewidth=C.linewidth,I.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const O=i.properties.get(E);O.light=I}return E}function x(_,C,I,M,E){if(_.visible===!1)return;if(_.layers.test(C.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&E===Sn)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,_.matrixWorld);const z=e.update(_),j=_.material;if(Array.isArray(j)){const $=z.groups;for(let Y=0,te=$.length;Y<te;Y++){const W=$[Y],pe=j[W.materialIndex];if(pe&&pe.visible){const ge=S(_,pe,M,E);_.onBeforeShadow(i,_,C,I,z,ge,W),i.renderBufferDirect(I,null,z,ge,_,W),_.onAfterShadow(i,_,C,I,z,ge,W)}}}else if(j.visible){const $=S(_,j,M,E);_.onBeforeShadow(i,_,C,I,z,$,null),i.renderBufferDirect(I,null,z,$,_,null),_.onAfterShadow(i,_,C,I,z,$,null)}}const O=_.children;for(let z=0,j=O.length;z<j;z++)x(O[z],C,I,M,E)}function P(_){_.target.removeEventListener("dispose",P);for(const I in l){const M=l[I],E=_.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}const G0={[or]:lr,[cr]:ur,[hr]:fr,[Ii]:dr,[lr]:or,[ur]:cr,[fr]:hr,[dr]:Ii};function W0(i,e){function t(){let N=!1;const he=new ut;let fe=null;const Se=new ut(0,0,0,0);return{setMask:function(oe){fe!==oe&&!N&&(i.colorMask(oe,oe,oe,oe),fe=oe)},setLocked:function(oe){N=oe},setClear:function(oe,J,Ee,Ge,gt){gt===!0&&(oe*=Ge,J*=Ge,Ee*=Ge),he.set(oe,J,Ee,Ge),Se.equals(he)===!1&&(i.clearColor(oe,J,Ee,Ge),Se.copy(he))},reset:function(){N=!1,fe=null,Se.set(-1,0,0,0)}}}function n(){let N=!1,he=!1,fe=null,Se=null,oe=null;return{setReversed:function(J){if(he!==J){const Ee=e.get("EXT_clip_control");J?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),he=J;const Ge=oe;oe=null,this.setClear(Ge)}},getReversed:function(){return he},setTest:function(J){J?ie(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(J){fe!==J&&!N&&(i.depthMask(J),fe=J)},setFunc:function(J){if(he&&(J=G0[J]),Se!==J){switch(J){case or:i.depthFunc(i.NEVER);break;case lr:i.depthFunc(i.ALWAYS);break;case cr:i.depthFunc(i.LESS);break;case Ii:i.depthFunc(i.LEQUAL);break;case hr:i.depthFunc(i.EQUAL);break;case dr:i.depthFunc(i.GEQUAL);break;case ur:i.depthFunc(i.GREATER);break;case fr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=J}},setLocked:function(J){N=J},setClear:function(J){oe!==J&&(he&&(J=1-J),i.clearDepth(J),oe=J)},reset:function(){N=!1,fe=null,Se=null,oe=null,he=!1}}}function s(){let N=!1,he=null,fe=null,Se=null,oe=null,J=null,Ee=null,Ge=null,gt=null;return{setTest:function(ot){N||(ot?ie(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(ot){he!==ot&&!N&&(i.stencilMask(ot),he=ot)},setFunc:function(ot,vn,hn){(fe!==ot||Se!==vn||oe!==hn)&&(i.stencilFunc(ot,vn,hn),fe=ot,Se=vn,oe=hn)},setOp:function(ot,vn,hn){(J!==ot||Ee!==vn||Ge!==hn)&&(i.stencilOp(ot,vn,hn),J=ot,Ee=vn,Ge=hn)},setLocked:function(ot){N=ot},setClear:function(ot){gt!==ot&&(i.clearStencil(ot),gt=ot)},reset:function(){N=!1,he=null,fe=null,Se=null,oe=null,J=null,Ee=null,Ge=null,gt=null}}}const a=new t,r=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},f={},d=new WeakMap,u=[],g=null,v=!1,p=null,m=null,b=null,S=null,x=null,P=null,_=null,C=new Ke(0,0,0),I=0,M=!1,E=null,D=null,O=null,z=null,j=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,te=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(W)[1]),Y=te>=1):W.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Y=te>=2);let pe=null,ge={};const Re=i.getParameter(i.SCISSOR_BOX),Xe=i.getParameter(i.VIEWPORT),tt=new ut().fromArray(Re),mt=new ut().fromArray(Xe);function at(N,he,fe,Se){const oe=new Uint8Array(4),J=i.createTexture();i.bindTexture(N,J),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<fe;Ee++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,oe):i.texImage2D(he+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,oe);return J}const Z={};Z[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),r.setFunc(Ii),Q(!1),se(Ao),ie(i.CULL_FACE),de(zn);function ie(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Me(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Oe(N,he){return f[N]!==he?(i.bindFramebuffer(N,he),f[N]=he,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=he),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=he),!0):!1}function Ae(N,he){let fe=u,Se=!1;if(N){fe=d.get(he),fe===void 0&&(fe=[],d.set(he,fe));const oe=N.textures;if(fe.length!==oe.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let J=0,Ee=oe.length;J<Ee;J++)fe[J]=i.COLOR_ATTACHMENT0+J;fe.length=oe.length,Se=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,Se=!0);Se&&i.drawBuffers(fe)}function Ze(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const X={[ti]:i.FUNC_ADD,[vh]:i.FUNC_SUBTRACT,[_h]:i.FUNC_REVERSE_SUBTRACT};X[yh]=i.MIN,X[xh]=i.MAX;const T={[Mh]:i.ZERO,[bh]:i.ONE,[Sh]:i.SRC_COLOR,[ar]:i.SRC_ALPHA,[Rh]:i.SRC_ALPHA_SATURATE,[Ah]:i.DST_COLOR,[Eh]:i.DST_ALPHA,[wh]:i.ONE_MINUS_SRC_COLOR,[rr]:i.ONE_MINUS_SRC_ALPHA,[Ch]:i.ONE_MINUS_DST_COLOR,[Th]:i.ONE_MINUS_DST_ALPHA,[Ph]:i.CONSTANT_COLOR,[Lh]:i.ONE_MINUS_CONSTANT_COLOR,[Ih]:i.CONSTANT_ALPHA,[Dh]:i.ONE_MINUS_CONSTANT_ALPHA};function de(N,he,fe,Se,oe,J,Ee,Ge,gt,ot){if(N===zn){v===!0&&(Me(i.BLEND),v=!1);return}if(v===!1&&(ie(i.BLEND),v=!0),N!==gh){if(N!==p||ot!==M){if((m!==ti||x!==ti)&&(i.blendEquation(i.FUNC_ADD),m=ti,x=ti),ot)switch(N){case Ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rn:i.blendFunc(i.ONE,i.ONE);break;case Co:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ro:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Co:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ro:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,S=null,P=null,_=null,C.set(0,0,0),I=0,p=N,M=ot}return}oe=oe||he,J=J||fe,Ee=Ee||Se,(he!==m||oe!==x)&&(i.blendEquationSeparate(X[he],X[oe]),m=he,x=oe),(fe!==b||Se!==S||J!==P||Ee!==_)&&(i.blendFuncSeparate(T[fe],T[Se],T[J],T[Ee]),b=fe,S=Se,P=J,_=Ee),(Ge.equals(C)===!1||gt!==I)&&(i.blendColor(Ge.r,Ge.g,Ge.b,gt),C.copy(Ge),I=gt),p=N,M=!1}function ne(N,he){N.side===Ot?Me(i.CULL_FACE):ie(i.CULL_FACE);let fe=N.side===Wt;he&&(fe=!fe),Q(fe),N.blending===Ri&&N.transparent===!1?de(zn):de(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),a.setMask(N.colorWrite);const Se=N.stencilWrite;o.setTest(Se),Se&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),re(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(N){E!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),E=N)}function se(N){N!==ph?(ie(i.CULL_FACE),N!==D&&(N===Ao?i.cullFace(i.BACK):N===mh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),D=N}function be(N){N!==O&&(Y&&i.lineWidth(N),O=N)}function re(N,he,fe){N?(ie(i.POLYGON_OFFSET_FILL),(z!==he||j!==fe)&&(i.polygonOffset(he,fe),z=he,j=fe)):Me(i.POLYGON_OFFSET_FILL)}function Te(N){N?ie(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function We(N){N===void 0&&(N=i.TEXTURE0+$-1),pe!==N&&(i.activeTexture(N),pe=N)}function rt(N,he,fe){fe===void 0&&(pe===null?fe=i.TEXTURE0+$-1:fe=pe);let Se=ge[fe];Se===void 0&&(Se={type:void 0,texture:void 0},ge[fe]=Se),(Se.type!==N||Se.texture!==he)&&(pe!==fe&&(i.activeTexture(fe),pe=fe),i.bindTexture(N,he||Z[N]),Se.type=N,Se.texture=he)}function R(){const N=ge[pe];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ue(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ce(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pe(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ce(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ye(N){tt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),tt.copy(N))}function He(N){mt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),mt.copy(N))}function Le(N,he){let fe=l.get(he);fe===void 0&&(fe=new WeakMap,l.set(he,fe));let Se=fe.get(N);Se===void 0&&(Se=i.getUniformBlockIndex(he,N.name),fe.set(N,Se))}function ve(N,he){const Se=l.get(he).get(N);c.get(he)!==Se&&(i.uniformBlockBinding(he,Se,N.__bindingPointIndex),c.set(he,Se))}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},pe=null,ge={},f={},d=new WeakMap,u=[],g=null,v=!1,p=null,m=null,b=null,S=null,x=null,P=null,_=null,C=new Ke(0,0,0),I=0,M=!1,E=null,D=null,O=null,z=null,j=null,tt.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ie,disable:Me,bindFramebuffer:Oe,drawBuffers:Ae,useProgram:Ze,setBlending:de,setMaterial:ne,setFlipSided:Q,setCullFace:se,setLineWidth:be,setPolygonOffset:re,setScissorTest:Te,activeTexture:We,bindTexture:rt,unbindTexture:R,compressedTexImage2D:y,compressedTexImage3D:B,texImage2D:Pe,texImage3D:ce,updateUBOMapping:Le,uniformBlockBinding:ve,texStorage2D:ue,texStorage3D:Ce,texSubImage2D:K,texSubImage3D:ae,compressedTexSubImage2D:q,compressedTexSubImage3D:Ie,scissor:ye,viewport:He,reset:qe}}function X0(i,e,t,n,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new De,h=new WeakMap;let f;const d=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,y){return u?new OffscreenCanvas(R,y):ea("canvas")}function v(R,y,B){let K=1;const ae=rt(R);if((ae.width>B||ae.height>B)&&(K=B/Math.max(ae.width,ae.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const q=Math.floor(K*ae.width),Ie=Math.floor(K*ae.height);f===void 0&&(f=g(q,Ie));const ue=y?g(q,Ie):f;return ue.width=q,ue.height=Ie,ue.getContext("2d").drawImage(R,0,0,q,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+q+"x"+Ie+")."),ue}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),R;return R}function p(R){return R.generateMipmaps}function m(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,y,B,K,ae=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let q=y;if(y===i.RED&&(B===i.FLOAT&&(q=i.R32F),B===i.HALF_FLOAT&&(q=i.R16F),B===i.UNSIGNED_BYTE&&(q=i.R8)),y===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.R8UI),B===i.UNSIGNED_SHORT&&(q=i.R16UI),B===i.UNSIGNED_INT&&(q=i.R32UI),B===i.BYTE&&(q=i.R8I),B===i.SHORT&&(q=i.R16I),B===i.INT&&(q=i.R32I)),y===i.RG&&(B===i.FLOAT&&(q=i.RG32F),B===i.HALF_FLOAT&&(q=i.RG16F),B===i.UNSIGNED_BYTE&&(q=i.RG8)),y===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RG8UI),B===i.UNSIGNED_SHORT&&(q=i.RG16UI),B===i.UNSIGNED_INT&&(q=i.RG32UI),B===i.BYTE&&(q=i.RG8I),B===i.SHORT&&(q=i.RG16I),B===i.INT&&(q=i.RG32I)),y===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RGB8UI),B===i.UNSIGNED_SHORT&&(q=i.RGB16UI),B===i.UNSIGNED_INT&&(q=i.RGB32UI),B===i.BYTE&&(q=i.RGB8I),B===i.SHORT&&(q=i.RGB16I),B===i.INT&&(q=i.RGB32I)),y===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),B===i.UNSIGNED_INT&&(q=i.RGBA32UI),B===i.BYTE&&(q=i.RGBA8I),B===i.SHORT&&(q=i.RGBA16I),B===i.INT&&(q=i.RGBA32I)),y===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),y===i.RGBA){const Ie=ae?Js:st.getTransfer(K);B===i.FLOAT&&(q=i.RGBA32F),B===i.HALF_FLOAT&&(q=i.RGBA16F),B===i.UNSIGNED_BYTE&&(q=Ie===dt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function x(R,y){let B;return R?y===null||y===ri||y===rs?B=i.DEPTH24_STENCIL8:y===wn?B=i.DEPTH32F_STENCIL8:y===as&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ri||y===rs?B=i.DEPTH_COMPONENT24:y===wn?B=i.DEPTH_COMPONENT32F:y===as&&(B=i.DEPTH_COMPONENT16),B}function P(R,y){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==ln&&R.minFilter!==un?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function _(R){const y=R.target;y.removeEventListener("dispose",_),I(y),y.isVideoTexture&&h.delete(y)}function C(R){const y=R.target;y.removeEventListener("dispose",C),E(y)}function I(R){const y=n.get(R);if(y.__webglInit===void 0)return;const B=R.source,K=d.get(B);if(K){const ae=K[y.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&M(R),Object.keys(K).length===0&&d.delete(B)}n.remove(R)}function M(R){const y=n.get(R);i.deleteTexture(y.__webglTexture);const B=R.source,K=d.get(B);delete K[y.__cacheKey],r.memory.textures--}function E(R){const y=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let ae=0;ae<y.__webglFramebuffer[K].length;ae++)i.deleteFramebuffer(y.__webglFramebuffer[K][ae]);else i.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)i.deleteFramebuffer(y.__webglFramebuffer[K]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const B=R.textures;for(let K=0,ae=B.length;K<ae;K++){const q=n.get(B[K]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),r.memory.textures--),n.remove(B[K])}n.remove(R)}let D=0;function O(){D=0}function z(){const R=D;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),D+=1,R}function j(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function $(R,y){const B=n.get(R);if(R.isVideoTexture&&Te(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){const K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(B,R,y);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+y)}function Y(R,y){const B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){Z(B,R,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+y)}function te(R,y){const B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){Z(B,R,y);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+y)}function W(R,y){const B=n.get(R);if(R.version>0&&B.__version!==R.version){ie(B,R,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+y)}const pe={[ss]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[gr]:i.MIRRORED_REPEAT},ge={[ln]:i.NEAREST,[Vh]:i.NEAREST_MIPMAP_NEAREST,[_s]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[ga]:i.LINEAR_MIPMAP_NEAREST,[si]:i.LINEAR_MIPMAP_LINEAR},Re={[qh]:i.NEVER,[Jh]:i.ALWAYS,[$h]:i.LESS,[Mc]:i.LEQUAL,[Yh]:i.EQUAL,[Zh]:i.GEQUAL,[Kh]:i.GREATER,[jh]:i.NOTEQUAL};function Xe(R,y){if(y.type===wn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===un||y.magFilter===ga||y.magFilter===_s||y.magFilter===si||y.minFilter===un||y.minFilter===ga||y.minFilter===_s||y.minFilter===si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,pe[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,pe[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,pe[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ge[y.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ge[y.minFilter]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Re[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ln||y.minFilter!==_s&&y.minFilter!==si||y.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function tt(R,y){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",_));const K=y.source;let ae=d.get(K);ae===void 0&&(ae={},d.set(K,ae));const q=j(y);if(q!==R.__cacheKey){ae[q]===void 0&&(ae[q]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,B=!0),ae[q].usedTimes++;const Ie=ae[R.__cacheKey];Ie!==void 0&&(ae[R.__cacheKey].usedTimes--,Ie.usedTimes===0&&M(y)),R.__cacheKey=q,R.__webglTexture=ae[q].texture}return B}function mt(R,y,B){return Math.floor(Math.floor(R/B)/y)}function at(R,y,B,K){const q=R.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,B,K,y.data);else{q.sort((ce,ye)=>ce.start-ye.start);let Ie=0;for(let ce=1;ce<q.length;ce++){const ye=q[Ie],He=q[ce],Le=ye.start+ye.count,ve=mt(He.start,y.width,4),qe=mt(ye.start,y.width,4);He.start<=Le+1&&ve===qe&&mt(He.start+He.count-1,y.width,4)===ve?ye.count=Math.max(ye.count,He.start+He.count-ye.start):(++Ie,q[Ie]=He)}q.length=Ie+1;const ue=i.getParameter(i.UNPACK_ROW_LENGTH),Ce=i.getParameter(i.UNPACK_SKIP_PIXELS),Pe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let ce=0,ye=q.length;ce<ye;ce++){const He=q[ce],Le=Math.floor(He.start/4),ve=Math.ceil(He.count/4),qe=Le%y.width,N=Math.floor(Le/y.width),he=ve,fe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,qe,N,he,fe,B,K,y.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ue),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pe)}}function Z(R,y,B){let K=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=i.TEXTURE_3D);const ae=tt(R,y),q=y.source;t.bindTexture(K,R.__webglTexture,i.TEXTURE0+B);const Ie=n.get(q);if(q.version!==Ie.__version||ae===!0){t.activeTexture(i.TEXTURE0+B);const ue=st.getPrimaries(st.workingColorSpace),Ce=y.colorSpace===On?null:st.getPrimaries(y.colorSpace),Pe=y.colorSpace===On||ue===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ce=v(y.image,!1,s.maxTextureSize);ce=We(y,ce);const ye=a.convert(y.format,y.colorSpace),He=a.convert(y.type);let Le=S(y.internalFormat,ye,He,y.colorSpace,y.isVideoTexture);Xe(K,y);let ve;const qe=y.mipmaps,N=y.isVideoTexture!==!0,he=Ie.__version===void 0||ae===!0,fe=q.dataReady,Se=P(y,ce);if(y.isDepthTexture)Le=x(y.format===ls,y.type),he&&(N?t.texStorage2D(i.TEXTURE_2D,1,Le,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Le,ce.width,ce.height,0,ye,He,null));else if(y.isDataTexture)if(qe.length>0){N&&he&&t.texStorage2D(i.TEXTURE_2D,Se,Le,qe[0].width,qe[0].height);for(let oe=0,J=qe.length;oe<J;oe++)ve=qe[oe],N?fe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,ve.width,ve.height,ye,He,ve.data):t.texImage2D(i.TEXTURE_2D,oe,Le,ve.width,ve.height,0,ye,He,ve.data);y.generateMipmaps=!1}else N?(he&&t.texStorage2D(i.TEXTURE_2D,Se,Le,ce.width,ce.height),fe&&at(y,ce,ye,He)):t.texImage2D(i.TEXTURE_2D,0,Le,ce.width,ce.height,0,ye,He,ce.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){N&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,Le,qe[0].width,qe[0].height,ce.depth);for(let oe=0,J=qe.length;oe<J;oe++)if(ve=qe[oe],y.format!==on)if(ye!==null)if(N){if(fe)if(y.layerUpdates.size>0){const Ee=hl(ve.width,ve.height,y.format,y.type);for(const Ge of y.layerUpdates){const gt=ve.data.subarray(Ge*Ee/ve.data.BYTES_PER_ELEMENT,(Ge+1)*Ee/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Ge,ve.width,ve.height,1,ye,gt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,ve.width,ve.height,ce.depth,ye,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,Le,ve.width,ve.height,ce.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,ve.width,ve.height,ce.depth,ye,He,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,Le,ve.width,ve.height,ce.depth,0,ye,He,ve.data)}else{N&&he&&t.texStorage2D(i.TEXTURE_2D,Se,Le,qe[0].width,qe[0].height);for(let oe=0,J=qe.length;oe<J;oe++)ve=qe[oe],y.format!==on?ye!==null?N?fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,ve.width,ve.height,ye,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,Le,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?fe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,ve.width,ve.height,ye,He,ve.data):t.texImage2D(i.TEXTURE_2D,oe,Le,ve.width,ve.height,0,ye,He,ve.data)}else if(y.isDataArrayTexture)if(N){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,Le,ce.width,ce.height,ce.depth),fe)if(y.layerUpdates.size>0){const oe=hl(ce.width,ce.height,y.format,y.type);for(const J of y.layerUpdates){const Ee=ce.data.subarray(J*oe/ce.data.BYTES_PER_ELEMENT,(J+1)*oe/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,ce.width,ce.height,1,ye,He,Ee)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,ye,He,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Le,ce.width,ce.height,ce.depth,0,ye,He,ce.data);else if(y.isData3DTexture)N?(he&&t.texStorage3D(i.TEXTURE_3D,Se,Le,ce.width,ce.height,ce.depth),fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,ye,He,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Le,ce.width,ce.height,ce.depth,0,ye,He,ce.data);else if(y.isFramebufferTexture){if(he)if(N)t.texStorage2D(i.TEXTURE_2D,Se,Le,ce.width,ce.height);else{let oe=ce.width,J=ce.height;for(let Ee=0;Ee<Se;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,Le,oe,J,0,ye,He,null),oe>>=1,J>>=1}}else if(qe.length>0){if(N&&he){const oe=rt(qe[0]);t.texStorage2D(i.TEXTURE_2D,Se,Le,oe.width,oe.height)}for(let oe=0,J=qe.length;oe<J;oe++)ve=qe[oe],N?fe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,ye,He,ve):t.texImage2D(i.TEXTURE_2D,oe,Le,ye,He,ve);y.generateMipmaps=!1}else if(N){if(he){const oe=rt(ce);t.texStorage2D(i.TEXTURE_2D,Se,Le,oe.width,oe.height)}fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,He,ce)}else t.texImage2D(i.TEXTURE_2D,0,Le,ye,He,ce);p(y)&&m(K),Ie.__version=q.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function ie(R,y,B){if(y.image.length!==6)return;const K=tt(R,y),ae=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+B);const q=n.get(ae);if(ae.version!==q.__version||K===!0){t.activeTexture(i.TEXTURE0+B);const Ie=st.getPrimaries(st.workingColorSpace),ue=y.colorSpace===On?null:st.getPrimaries(y.colorSpace),Ce=y.colorSpace===On||Ie===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const Pe=y.isCompressedTexture||y.image[0].isCompressedTexture,ce=y.image[0]&&y.image[0].isDataTexture,ye=[];for(let J=0;J<6;J++)!Pe&&!ce?ye[J]=v(y.image[J],!0,s.maxCubemapSize):ye[J]=ce?y.image[J].image:y.image[J],ye[J]=We(y,ye[J]);const He=ye[0],Le=a.convert(y.format,y.colorSpace),ve=a.convert(y.type),qe=S(y.internalFormat,Le,ve,y.colorSpace),N=y.isVideoTexture!==!0,he=q.__version===void 0||K===!0,fe=ae.dataReady;let Se=P(y,He);Xe(i.TEXTURE_CUBE_MAP,y);let oe;if(Pe){N&&he&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,qe,He.width,He.height);for(let J=0;J<6;J++){oe=ye[J].mipmaps;for(let Ee=0;Ee<oe.length;Ee++){const Ge=oe[Ee];y.format!==on?Le!==null?N?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee,0,0,Ge.width,Ge.height,Le,Ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee,qe,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee,0,0,Ge.width,Ge.height,Le,ve,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee,qe,Ge.width,Ge.height,0,Le,ve,Ge.data)}}}else{if(oe=y.mipmaps,N&&he){oe.length>0&&Se++;const J=rt(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,qe,J.width,J.height)}for(let J=0;J<6;J++)if(ce){N?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ye[J].width,ye[J].height,Le,ve,ye[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qe,ye[J].width,ye[J].height,0,Le,ve,ye[J].data);for(let Ee=0;Ee<oe.length;Ee++){const gt=oe[Ee].image[J].image;N?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee+1,0,0,gt.width,gt.height,Le,ve,gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee+1,qe,gt.width,gt.height,0,Le,ve,gt.data)}}else{N?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Le,ve,ye[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qe,Le,ve,ye[J]);for(let Ee=0;Ee<oe.length;Ee++){const Ge=oe[Ee];N?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee+1,0,0,Le,ve,Ge.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee+1,qe,Le,ve,Ge.image[J])}}}p(y)&&m(i.TEXTURE_CUBE_MAP),q.__version=ae.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Me(R,y,B,K,ae,q){const Ie=a.convert(B.format,B.colorSpace),ue=a.convert(B.type),Ce=S(B.internalFormat,Ie,ue,B.colorSpace),Pe=n.get(y),ce=n.get(B);if(ce.__renderTarget=y,!Pe.__hasExternalTextures){const ye=Math.max(1,y.width>>q),He=Math.max(1,y.height>>q);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,q,Ce,ye,He,y.depth,0,Ie,ue,null):t.texImage2D(ae,q,Ce,ye,He,0,Ie,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),re(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ae,ce.__webglTexture,0,be(y)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ae,ce.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(R,y,B){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){const K=y.depthTexture,ae=K&&K.isDepthTexture?K.type:null,q=x(y.stencilBuffer,ae),Ie=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=be(y);re(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,q,y.width,y.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,q,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,q,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,R)}else{const K=y.textures;for(let ae=0;ae<K.length;ae++){const q=K[ae],Ie=a.convert(q.format,q.colorSpace),ue=a.convert(q.type),Ce=S(q.internalFormat,Ie,ue,q.colorSpace),Pe=be(y);B&&re(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,Ce,y.width,y.height):re(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe,Ce,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(y.depthTexture);K.__renderTarget=y,(!K.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),$(y.depthTexture,0);const ae=K.__webglTexture,q=be(y);if(y.depthTexture.format===os)re(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(y.depthTexture.format===ls)re(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Ze(R){const y=n.get(R),B=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const K=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),K){const ae=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",ae)};K.addEventListener("dispose",ae),y.__depthDisposeCallback=ae}y.__boundDepthTexture=K}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const K=R.texture.mipmaps;K&&K.length>0?Ae(y.__webglFramebuffer[0],R):Ae(y.__webglFramebuffer,R)}else if(B){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=i.createRenderbuffer(),Oe(y.__webglDepthbuffer[K],R,!1);else{const ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=y.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,q)}}else{const K=R.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Oe(y.__webglDepthbuffer,R,!1);else{const ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function X(R,y,B){const K=n.get(R);y!==void 0&&Me(K.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ze(R)}function T(R){const y=R.texture,B=n.get(R),K=n.get(y);R.addEventListener("dispose",C);const ae=R.textures,q=R.isWebGLCubeRenderTarget===!0,Ie=ae.length>1;if(Ie||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=y.version,r.memory.textures++),q){B.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer[ue]=[];for(let Ce=0;Ce<y.mipmaps.length;Ce++)B.__webglFramebuffer[ue][Ce]=i.createFramebuffer()}else B.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer=[];for(let ue=0;ue<y.mipmaps.length;ue++)B.__webglFramebuffer[ue]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let ue=0,Ce=ae.length;ue<Ce;ue++){const Pe=n.get(ae[ue]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),r.memory.textures++)}if(R.samples>0&&re(R)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ue=0;ue<ae.length;ue++){const Ce=ae[ue];B.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[ue]);const Pe=a.convert(Ce.format,Ce.colorSpace),ce=a.convert(Ce.type),ye=S(Ce.internalFormat,Pe,ce,Ce.colorSpace,R.isXRRenderTarget===!0),He=be(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,ye,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,B.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Oe(B.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,y);for(let ue=0;ue<6;ue++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ce=0;Ce<y.mipmaps.length;Ce++)Me(B.__webglFramebuffer[ue][Ce],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce);else Me(B.__webglFramebuffer[ue],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);p(y)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let ue=0,Ce=ae.length;ue<Ce;ue++){const Pe=ae[ue],ce=n.get(Pe);let ye=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ye=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,ce.__webglTexture),Xe(ye,Pe),Me(B.__webglFramebuffer,R,Pe,i.COLOR_ATTACHMENT0+ue,ye,0),p(Pe)&&m(ye)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ue=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,K.__webglTexture),Xe(ue,y),y.mipmaps&&y.mipmaps.length>0)for(let Ce=0;Ce<y.mipmaps.length;Ce++)Me(B.__webglFramebuffer[Ce],R,y,i.COLOR_ATTACHMENT0,ue,Ce);else Me(B.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,ue,0);p(y)&&m(ue),t.unbindTexture()}R.depthBuffer&&Ze(R)}function de(R){const y=R.textures;for(let B=0,K=y.length;B<K;B++){const ae=y[B];if(p(ae)){const q=b(R),Ie=n.get(ae).__webglTexture;t.bindTexture(q,Ie),m(q),t.unbindTexture()}}}const ne=[],Q=[];function se(R){if(R.samples>0){if(re(R)===!1){const y=R.textures,B=R.width,K=R.height;let ae=i.COLOR_BUFFER_BIT;const q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(R),ue=y.length>1;if(ue)for(let Pe=0;Pe<y.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);const Ce=R.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Pe=0;Pe<y.length;Pe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Pe]);const ce=n.get(y[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,B,K,0,0,B,K,ae,i.NEAREST),c===!0&&(ne.length=0,Q.length=0,ne.push(i.COLOR_ATTACHMENT0+Pe),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ne.push(q),Q.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Pe=0;Pe<y.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Pe]);const ce=n.get(y[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function be(R){return Math.min(s.maxSamples,R.samples)}function re(R){const y=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Te(R){const y=r.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function We(R,y){const B=R.colorSpace,K=R.format,ae=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==Ni&&B!==On&&(st.getTransfer(B)===dt?(K!==on||ae!==gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),y}function rt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=O,this.setTexture2D=$,this.setTexture2DArray=Y,this.setTexture3D=te,this.setTextureCube=W,this.rebindTextures=X,this.setupRenderTarget=T,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=re}function q0(i,e){function t(n,s=On){let a;const r=st.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===eo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===to)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uc)return i.BYTE;if(n===fc)return i.SHORT;if(n===as)return i.UNSIGNED_SHORT;if(n===Qr)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===us)return i.HALF_FLOAT;if(n===gc)return i.ALPHA;if(n===vc)return i.RGB;if(n===on)return i.RGBA;if(n===os)return i.DEPTH_COMPONENT;if(n===ls)return i.DEPTH_STENCIL;if(n===_c)return i.RED;if(n===no)return i.RED_INTEGER;if(n===yc)return i.RG;if(n===io)return i.RG_INTEGER;if(n===so)return i.RGBA_INTEGER;if(n===Xs||n===qs||n===$s||n===Ys)if(r===dt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Xs)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$s)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ys)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Xs)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qs)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$s)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ys)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vr||n===_r||n===yr||n===xr)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===vr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_r)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mr||n===br||n===Sr)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Mr||n===br)return r===dt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Sr)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wr||n===Er||n===Tr||n===Ar||n===Cr||n===Rr||n===Pr||n===Lr||n===Ir||n===Dr||n===kr||n===Nr||n===Ur||n===Fr)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===wr)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Er)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tr)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ar)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cr)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rr)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pr)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lr)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ir)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dr)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kr)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nr)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ur)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fr)return r===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Or||n===Br||n===zr)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Or)return r===dt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Br)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hr||n===Vr||n===Gr||n===Wr)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Hr)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Vr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const $0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y0=`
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

}`;class K0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Ic(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Gn({vertexShader:$0,fragmentShader:Y0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ee(new An(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class j0 extends Oi{constructor(e,t){super();const n=this;let s=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,g=null;const v=typeof XRWebGLBinding<"u",p=new K0,m={},b=t.getContextAttributes();let S=null,x=null;const P=[],_=[],C=new De;let I=null;const M=new Kt;M.viewport=new ut;const E=new Kt;E.viewport=new ut;const D=[M,E],O=new pu;let z=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ie=P[Z];return ie===void 0&&(ie=new Fa,P[Z]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Z){let ie=P[Z];return ie===void 0&&(ie=new Fa,P[Z]=ie),ie.getGripSpace()},this.getHand=function(Z){let ie=P[Z];return ie===void 0&&(ie=new Fa,P[Z]=ie),ie.getHandSpace()};function $(Z){const ie=_.indexOf(Z.inputSource);if(ie===-1)return;const Me=P[ie];Me!==void 0&&(Me.update(Z.inputSource,Z.frame,l||r),Me.dispatchEvent({type:Z.type,data:Z.inputSource}))}function Y(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",te);for(let Z=0;Z<P.length;Z++){const ie=_[Z];ie!==null&&(_[Z]=null,P[Z].disconnect(ie))}z=null,j=null,p.reset();for(const Z in m)delete m[Z];e.setRenderTarget(S),u=null,d=null,f=null,s=null,x=null,at.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",te),b.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Oe=null,Ae=null;b.depth&&(Ae=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=b.stencil?ls:os,Oe=b.stencil?rs:ri);const Ze={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:a};f=this.getBinding(),d=f.createProjectionLayer(Ze),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new oi(d.textureWidth,d.textureHeight,{format:on,type:gn,depthTexture:new Lc(d.textureWidth,d.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Me={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new oi(u.framebufferWidth,u.framebufferHeight,{format:on,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(o),at.setContext(s),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function te(Z){for(let ie=0;ie<Z.removed.length;ie++){const Me=Z.removed[ie],Oe=_.indexOf(Me);Oe>=0&&(_[Oe]=null,P[Oe].disconnect(Me))}for(let ie=0;ie<Z.added.length;ie++){const Me=Z.added[ie];let Oe=_.indexOf(Me);if(Oe===-1){for(let Ze=0;Ze<P.length;Ze++)if(Ze>=_.length){_.push(Me),Oe=Ze;break}else if(_[Ze]===null){_[Ze]=Me,Oe=Ze;break}if(Oe===-1)break}const Ae=P[Oe];Ae&&Ae.connect(Me)}}const W=new A,pe=new A;function ge(Z,ie,Me){W.setFromMatrixPosition(ie.matrixWorld),pe.setFromMatrixPosition(Me.matrixWorld);const Oe=W.distanceTo(pe),Ae=ie.projectionMatrix.elements,Ze=Me.projectionMatrix.elements,X=Ae[14]/(Ae[10]-1),T=Ae[14]/(Ae[10]+1),de=(Ae[9]+1)/Ae[5],ne=(Ae[9]-1)/Ae[5],Q=(Ae[8]-1)/Ae[0],se=(Ze[8]+1)/Ze[0],be=X*Q,re=X*se,Te=Oe/(-Q+se),We=Te*-Q;if(ie.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(We),Z.translateZ(Te),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ae[10]===-1)Z.projectionMatrix.copy(ie.projectionMatrix),Z.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const rt=X+Te,R=T+Te,y=be-We,B=re+(Oe-We),K=de*T/R*rt,ae=ne*T/R*rt;Z.projectionMatrix.makePerspective(y,B,K,ae,rt,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Re(Z,ie){ie===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ie.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ie=Z.near,Me=Z.far;p.texture!==null&&(p.depthNear>0&&(ie=p.depthNear),p.depthFar>0&&(Me=p.depthFar)),O.near=E.near=M.near=ie,O.far=E.far=M.far=Me,(z!==O.near||j!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),z=O.near,j=O.far),O.layers.mask=Z.layers.mask|6,M.layers.mask=O.layers.mask&3,E.layers.mask=O.layers.mask&5;const Oe=Z.parent,Ae=O.cameras;Re(O,Oe);for(let Ze=0;Ze<Ae.length;Ze++)Re(Ae[Ze],Oe);Ae.length===2?ge(O,M,E):O.projectionMatrix.copy(M.projectionMatrix),Xe(Z,O,Oe)};function Xe(Z,ie,Me){Me===null?Z.matrix.copy(ie.matrixWorld):(Z.matrix.copy(Me.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ie.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ie.projectionMatrix),Z.projectionMatrixInverse.copy(ie.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=cs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(Z){return m[Z]};let tt=null;function mt(Z,ie){if(h=ie.getViewerPose(l||r),g=ie,h!==null){const Me=h.views;u!==null&&(e.setRenderTargetFramebuffer(x,u.framebuffer),e.setRenderTarget(x));let Oe=!1;Me.length!==O.cameras.length&&(O.cameras.length=0,Oe=!0);for(let T=0;T<Me.length;T++){const de=Me[T];let ne=null;if(u!==null)ne=u.getViewport(de);else{const se=f.getViewSubImage(d,de);ne=se.viewport,T===0&&(e.setRenderTargetTextures(x,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(x))}let Q=D[T];Q===void 0&&(Q=new Kt,Q.layers.enable(T),Q.viewport=new ut,D[T]=Q),Q.matrix.fromArray(de.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(de.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ne.x,ne.y,ne.width,ne.height),T===0&&(O.matrix.copy(Q.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Oe===!0&&O.cameras.push(Q)}const Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const T=f.getDepthInformation(Me[0]);T&&T.isValid&&T.texture&&p.init(T,s.renderState)}if(Ae&&Ae.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let T=0;T<Me.length;T++){const de=Me[T].camera;if(de){let ne=m[de];ne||(ne=new Ic,m[de]=ne);const Q=f.getCameraImage(de);ne.sourceTexture=Q}}}}for(let Me=0;Me<P.length;Me++){const Oe=_[Me],Ae=P[Me];Oe!==null&&Ae!==void 0&&Ae.update(Oe,ie,l||r)}tt&&tt(Z,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}const at=new Oc;at.setAnimationLoop(mt),this.setAnimationLoop=function(Z){tt=Z},this.dispose=function(){}}}const Zn=new cn,Z0=new pt;function J0(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Ac(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,b,S,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?a(p,m):m.isMeshToonMaterial?(a(p,m),f(p,m)):m.isMeshPhongMaterial?(a(p,m),h(p,m)):m.isMeshStandardMaterial?(a(p,m),d(p,m),m.isMeshPhysicalMaterial&&u(p,m,x)):m.isMeshMatcapMaterial?(a(p,m),g(p,m)):m.isMeshDepthMaterial?a(p,m):m.isMeshDistanceMaterial?(a(p,m),v(p,m)):m.isMeshNormalMaterial?a(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,b,S):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Wt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Wt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const b=e.get(m),S=b.envMap,x=b.envMapRotation;S&&(p.envMap.value=S,Zn.copy(x),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),p.envMapRotation.value.setFromMatrix4(Z0.makeRotationFromEuler(Zn)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,b,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=S*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,b){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const b=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Q0(i,e,t,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,S){const x=S.program;n.uniformBlockBinding(b,x)}function l(b,S){let x=s[b.id];x===void 0&&(g(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",p));const P=S.program;n.updateUBOMapping(b,P);const _=e.render.frame;a[b.id]!==_&&(d(b),a[b.id]=_)}function h(b){const S=f();b.__bindingPointIndex=S;const x=i.createBuffer(),P=b.__size,_=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,P,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,x),x}function f(){for(let b=0;b<o;b++)if(r.indexOf(b)===-1)return r.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const S=s[b.id],x=b.uniforms,P=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let _=0,C=x.length;_<C;_++){const I=Array.isArray(x[_])?x[_]:[x[_]];for(let M=0,E=I.length;M<E;M++){const D=I[M];if(u(D,_,M,P)===!0){const O=D.__offset,z=Array.isArray(D.value)?D.value:[D.value];let j=0;for(let $=0;$<z.length;$++){const Y=z[$],te=v(Y);typeof Y=="number"||typeof Y=="boolean"?(D.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,O+j,D.__data)):Y.isMatrix3?(D.__data[0]=Y.elements[0],D.__data[1]=Y.elements[1],D.__data[2]=Y.elements[2],D.__data[3]=0,D.__data[4]=Y.elements[3],D.__data[5]=Y.elements[4],D.__data[6]=Y.elements[5],D.__data[7]=0,D.__data[8]=Y.elements[6],D.__data[9]=Y.elements[7],D.__data[10]=Y.elements[8],D.__data[11]=0):(Y.toArray(D.__data,j),j+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,S,x,P){const _=b.value,C=S+"_"+x;if(P[C]===void 0)return typeof _=="number"||typeof _=="boolean"?P[C]=_:P[C]=_.clone(),!0;{const I=P[C];if(typeof _=="number"||typeof _=="boolean"){if(I!==_)return P[C]=_,!0}else if(I.equals(_)===!1)return I.copy(_),!0}return!1}function g(b){const S=b.uniforms;let x=0;const P=16;for(let C=0,I=S.length;C<I;C++){const M=Array.isArray(S[C])?S[C]:[S[C]];for(let E=0,D=M.length;E<D;E++){const O=M[E],z=Array.isArray(O.value)?O.value:[O.value];for(let j=0,$=z.length;j<$;j++){const Y=z[j],te=v(Y),W=x%P,pe=W%te.boundary,ge=W+pe;x+=pe,ge!==0&&P-ge<te.storage&&(x+=P-ge),O.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=te.storage}}}const _=x%P;return _>0&&(x+=P-_),b.__size=x,b.__cache={},this}function v(b){const S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function p(b){const S=b.target;S.removeEventListener("dispose",p);const x=r.indexOf(S.__bindingPointIndex);r.splice(x,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete a[S.id]}function m(){for(const b in s)i.deleteBuffer(s[b]);r=[],s={},a={}}return{bind:c,update:l,dispose:m}}class eg{constructor(e={}){const{canvas:t=md(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,m=null;const b=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let P=!1;this._outputColorSpace=Dt;let _=0,C=0,I=null,M=-1,E=null;const D=new ut,O=new ut;let z=null;const j=new Ke(0);let $=0,Y=t.width,te=t.height,W=1,pe=null,ge=null;const Re=new ut(0,0,Y,te),Xe=new ut(0,0,Y,te);let tt=!1;const mt=new lo;let at=!1,Z=!1;const ie=new pt,Me=new A,Oe=new ut,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ze=!1;function X(){return I===null?W:1}let T=n;function de(w,U){return t.getContext(w,U)}try{const w={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Jr}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",oe,!1),T===null){const U="webgl2";if(T=de(U,w),T===null)throw de(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ne,Q,se,be,re,Te,We,rt,R,y,B,K,ae,q,Ie,ue,Ce,Pe,ce,ye,He,Le,ve,qe;function N(){ne=new hm(T),ne.init(),Le=new q0(T,ne),Q=new im(T,ne,e,Le),se=new W0(T,ne),Q.reversedDepthBuffer&&d&&se.buffers.depth.setReversed(!0),be=new fm(T),re=new L0,Te=new X0(T,ne,se,re,Q,Le,be),We=new am(x),rt=new cm(x),R=new _u(T),ve=new tm(T,R),y=new dm(T,R,be,ve),B=new mm(T,y,R,be),ce=new pm(T,Q,Te),ue=new sm(re),K=new P0(x,We,rt,ne,Q,ve,ue),ae=new J0(x,re),q=new D0,Ie=new B0(ne),Pe=new em(x,We,rt,se,B,u,c),Ce=new V0(x,B,Q),qe=new Q0(T,be,Q,se),ye=new nm(T,ne,be),He=new um(T,ne,be),be.programs=K.programs,x.capabilities=Q,x.extensions=ne,x.properties=re,x.renderLists=q,x.shadowMap=Ce,x.state=se,x.info=be}N();const he=new j0(x,T);this.xr=he,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const w=ne.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ne.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(Y,te,!1))},this.getSize=function(w){return w.set(Y,te)},this.setSize=function(w,U,V=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=w,te=U,t.width=Math.floor(w*W),t.height=Math.floor(U*W),V===!0&&(t.style.width=w+"px",t.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(Y*W,te*W).floor()},this.setDrawingBufferSize=function(w,U,V){Y=w,te=U,W=V,t.width=Math.floor(w*V),t.height=Math.floor(U*V),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(Re)},this.setViewport=function(w,U,V,G){w.isVector4?Re.set(w.x,w.y,w.z,w.w):Re.set(w,U,V,G),se.viewport(D.copy(Re).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(Xe)},this.setScissor=function(w,U,V,G){w.isVector4?Xe.set(w.x,w.y,w.z,w.w):Xe.set(w,U,V,G),se.scissor(O.copy(Xe).multiplyScalar(W).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(w){se.setScissorTest(tt=w)},this.setOpaqueSort=function(w){pe=w},this.setTransparentSort=function(w){ge=w},this.getClearColor=function(w){return w.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,V=!0){let G=0;if(w){let F=!1;if(I!==null){const le=I.texture.format;F=le===so||le===io||le===no}if(F){const le=I.texture.type,_e=le===gn||le===ri||le===as||le===rs||le===eo||le===to,we=Pe.getClearColor(),xe=Pe.getClearAlpha(),ze=we.r,Ve=we.g,ke=we.b;_e?(g[0]=ze,g[1]=Ve,g[2]=ke,g[3]=xe,T.clearBufferuiv(T.COLOR,0,g)):(v[0]=ze,v[1]=Ve,v[2]=ke,v[3]=xe,T.clearBufferiv(T.COLOR,0,v))}else G|=T.COLOR_BUFFER_BIT}U&&(G|=T.DEPTH_BUFFER_BIT),V&&(G|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),Pe.dispose(),q.dispose(),Ie.dispose(),re.dispose(),We.dispose(),rt.dispose(),B.dispose(),ve.dispose(),qe.dispose(),K.dispose(),he.dispose(),he.removeEventListener("sessionstart",hn),he.removeEventListener("sessionend",Mo),Wn.stop()};function fe(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const w=be.autoReset,U=Ce.enabled,V=Ce.autoUpdate,G=Ce.needsUpdate,F=Ce.type;N(),be.autoReset=w,Ce.enabled=U,Ce.autoUpdate=V,Ce.needsUpdate=G,Ce.type=F}function oe(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function J(w){const U=w.target;U.removeEventListener("dispose",J),Ee(U)}function Ee(w){Ge(w),re.remove(w)}function Ge(w){const U=re.get(w).programs;U!==void 0&&(U.forEach(function(V){K.releaseProgram(V)}),w.isShaderMaterial&&K.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,V,G,F,le){U===null&&(U=Ae);const _e=F.isMesh&&F.matrixWorld.determinant()<0,we=lh(w,U,V,G,F);se.setMaterial(G,_e);let xe=V.index,ze=1;if(G.wireframe===!0){if(xe=y.getWireframeAttribute(V),xe===void 0)return;ze=2}const Ve=V.drawRange,ke=V.attributes.position;let Qe=Ve.start*ze,ht=(Ve.start+Ve.count)*ze;le!==null&&(Qe=Math.max(Qe,le.start*ze),ht=Math.min(ht,(le.start+le.count)*ze)),xe!==null?(Qe=Math.max(Qe,0),ht=Math.min(ht,xe.count)):ke!=null&&(Qe=Math.max(Qe,0),ht=Math.min(ht,ke.count));const bt=ht-Qe;if(bt<0||bt===1/0)return;ve.setup(F,G,we,V,xe);let _t,ft=ye;if(xe!==null&&(_t=R.get(xe),ft=He,ft.setIndex(_t)),F.isMesh)G.wireframe===!0?(se.setLineWidth(G.wireframeLinewidth*X()),ft.setMode(T.LINES)):ft.setMode(T.TRIANGLES);else if(F.isLine){let Fe=G.linewidth;Fe===void 0&&(Fe=1),se.setLineWidth(Fe*X()),F.isLineSegments?ft.setMode(T.LINES):F.isLineLoop?ft.setMode(T.LINE_LOOP):ft.setMode(T.LINE_STRIP)}else F.isPoints?ft.setMode(T.POINTS):F.isSprite&&ft.setMode(T.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)hs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ft.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))ft.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Fe=F._multiDrawStarts,yt=F._multiDrawCounts,it=F._multiDrawCount,Xt=xe?R.get(xe).bytesPerElement:1,hi=re.get(G).currentProgram.getUniforms();for(let qt=0;qt<it;qt++)hi.setValue(T,"_gl_DrawID",qt),ft.render(Fe[qt]/Xt,yt[qt])}else if(F.isInstancedMesh)ft.renderInstances(Qe,bt,F.count);else if(V.isInstancedBufferGeometry){const Fe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,yt=Math.min(V.instanceCount,Fe);ft.renderInstances(Qe,bt,yt)}else ft.render(Qe,bt)};function gt(w,U,V){w.transparent===!0&&w.side===Ot&&w.forceSinglePass===!1?(w.side=Wt,w.needsUpdate=!0,vs(w,U,V),w.side=Vn,w.needsUpdate=!0,vs(w,U,V),w.side=Ot):vs(w,U,V)}this.compile=function(w,U,V=null){V===null&&(V=w),m=Ie.get(V),m.init(U),S.push(m),V.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),w!==V&&w.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights();const G=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const le=F.material;if(le)if(Array.isArray(le))for(let _e=0;_e<le.length;_e++){const we=le[_e];gt(we,V,F),G.add(we)}else gt(le,V,F),G.add(le)}),m=S.pop(),G},this.compileAsync=function(w,U,V=null){const G=this.compile(w,U,V);return new Promise(F=>{function le(){if(G.forEach(function(_e){re.get(_e).currentProgram.isReady()&&G.delete(_e)}),G.size===0){F(w);return}setTimeout(le,10)}ne.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let ot=null;function vn(w){ot&&ot(w)}function hn(){Wn.stop()}function Mo(){Wn.start()}const Wn=new Oc;Wn.setAnimationLoop(vn),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(w){ot=w,he.setAnimationLoop(w),w===null?Wn.stop():Wn.start()},he.addEventListener("sessionstart",hn),he.addEventListener("sessionend",Mo),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(U),U=he.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,U,I),m=Ie.get(w,S.length),m.init(U),S.push(m),ie.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),mt.setFromProjectionMatrix(ie,fn,U.reversedDepth),Z=this.localClippingEnabled,at=ue.init(this.clippingPlanes,Z),p=q.get(w,b.length),p.init(),b.push(p),he.enabled===!0&&he.isPresenting===!0){const le=x.xr.getDepthSensingMesh();le!==null&&pa(le,U,-1/0,x.sortObjects)}pa(w,U,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(pe,ge),Ze=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Ze&&Pe.addToRenderList(p,w),this.info.render.frame++,at===!0&&ue.beginShadows();const V=m.state.shadowsArray;Ce.render(V,w,U),at===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=p.opaque,F=p.transmissive;if(m.setupLights(),U.isArrayCamera){const le=U.cameras;if(F.length>0)for(let _e=0,we=le.length;_e<we;_e++){const xe=le[_e];So(G,F,w,xe)}Ze&&Pe.render(w);for(let _e=0,we=le.length;_e<we;_e++){const xe=le[_e];bo(p,w,xe,xe.viewport)}}else F.length>0&&So(G,F,w,U),Ze&&Pe.render(w),bo(p,w,U);I!==null&&C===0&&(Te.updateMultisampleRenderTarget(I),Te.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(x,w,U),ve.resetDefaultState(),M=-1,E=null,S.pop(),S.length>0?(m=S[S.length-1],at===!0&&ue.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function pa(w,U,V,G){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||mt.intersectsSprite(w)){G&&Oe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ie);const _e=B.update(w),we=w.material;we.visible&&p.push(w,_e,we,V,Oe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||mt.intersectsObject(w))){const _e=B.update(w),we=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Oe.copy(w.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Oe.copy(_e.boundingSphere.center)),Oe.applyMatrix4(w.matrixWorld).applyMatrix4(ie)),Array.isArray(we)){const xe=_e.groups;for(let ze=0,Ve=xe.length;ze<Ve;ze++){const ke=xe[ze],Qe=we[ke.materialIndex];Qe&&Qe.visible&&p.push(w,_e,Qe,V,Oe.z,ke)}}else we.visible&&p.push(w,_e,we,V,Oe.z,null)}}const le=w.children;for(let _e=0,we=le.length;_e<we;_e++)pa(le[_e],U,V,G)}function bo(w,U,V,G){const F=w.opaque,le=w.transmissive,_e=w.transparent;m.setupLightsView(V),at===!0&&ue.setGlobalState(x.clippingPlanes,V),G&&se.viewport(D.copy(G)),F.length>0&&gs(F,U,V),le.length>0&&gs(le,U,V),_e.length>0&&gs(_e,U,V),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function So(w,U,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[G.id]===void 0&&(m.state.transmissionRenderTarget[G.id]=new oi(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?us:gn,minFilter:si,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const le=m.state.transmissionRenderTarget[G.id],_e=G.viewport||D;le.setSize(_e.z*x.transmissionResolutionScale,_e.w*x.transmissionResolutionScale);const we=x.getRenderTarget(),xe=x.getActiveCubeFace(),ze=x.getActiveMipmapLevel();x.setRenderTarget(le),x.getClearColor(j),$=x.getClearAlpha(),$<1&&x.setClearColor(16777215,.5),x.clear(),Ze&&Pe.render(V);const Ve=x.toneMapping;x.toneMapping=Hn;const ke=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),m.setupLightsView(G),at===!0&&ue.setGlobalState(x.clippingPlanes,G),gs(w,V,G),Te.updateMultisampleRenderTarget(le),Te.updateRenderTargetMipmap(le),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let ht=0,bt=U.length;ht<bt;ht++){const _t=U[ht],ft=_t.object,Fe=_t.geometry,yt=_t.material,it=_t.group;if(yt.side===Ot&&ft.layers.test(G.layers)){const Xt=yt.side;yt.side=Wt,yt.needsUpdate=!0,wo(ft,V,G,Fe,yt,it),yt.side=Xt,yt.needsUpdate=!0,Qe=!0}}Qe===!0&&(Te.updateMultisampleRenderTarget(le),Te.updateRenderTargetMipmap(le))}x.setRenderTarget(we,xe,ze),x.setClearColor(j,$),ke!==void 0&&(G.viewport=ke),x.toneMapping=Ve}function gs(w,U,V){const G=U.isScene===!0?U.overrideMaterial:null;for(let F=0,le=w.length;F<le;F++){const _e=w[F],we=_e.object,xe=_e.geometry,ze=_e.group;let Ve=_e.material;Ve.allowOverride===!0&&G!==null&&(Ve=G),we.layers.test(V.layers)&&wo(we,U,V,xe,Ve,ze)}}function wo(w,U,V,G,F,le){w.onBeforeRender(x,U,V,G,F,le),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(x,U,V,G,w,le),F.transparent===!0&&F.side===Ot&&F.forceSinglePass===!1?(F.side=Wt,F.needsUpdate=!0,x.renderBufferDirect(V,U,G,F,w,le),F.side=Vn,F.needsUpdate=!0,x.renderBufferDirect(V,U,G,F,w,le),F.side=Ot):x.renderBufferDirect(V,U,G,F,w,le),w.onAfterRender(x,U,V,G,F,le)}function vs(w,U,V){U.isScene!==!0&&(U=Ae);const G=re.get(w),F=m.state.lights,le=m.state.shadowsArray,_e=F.state.version,we=K.getParameters(w,F.state,le,U,V),xe=K.getProgramCacheKey(we);let ze=G.programs;G.environment=w.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(w.isMeshStandardMaterial?rt:We).get(w.envMap||G.environment),G.envMapRotation=G.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,ze===void 0&&(w.addEventListener("dispose",J),ze=new Map,G.programs=ze);let Ve=ze.get(xe);if(Ve!==void 0){if(G.currentProgram===Ve&&G.lightsStateVersion===_e)return To(w,we),Ve}else we.uniforms=K.getUniforms(w),w.onBeforeCompile(we,x),Ve=K.acquireProgram(we,xe),ze.set(xe,Ve),G.uniforms=we.uniforms;const ke=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ke.clippingPlanes=ue.uniform),To(w,we),G.needsLights=hh(w),G.lightsStateVersion=_e,G.needsLights&&(ke.ambientLightColor.value=F.state.ambient,ke.lightProbe.value=F.state.probe,ke.directionalLights.value=F.state.directional,ke.directionalLightShadows.value=F.state.directionalShadow,ke.spotLights.value=F.state.spot,ke.spotLightShadows.value=F.state.spotShadow,ke.rectAreaLights.value=F.state.rectArea,ke.ltc_1.value=F.state.rectAreaLTC1,ke.ltc_2.value=F.state.rectAreaLTC2,ke.pointLights.value=F.state.point,ke.pointLightShadows.value=F.state.pointShadow,ke.hemisphereLights.value=F.state.hemi,ke.directionalShadowMap.value=F.state.directionalShadowMap,ke.directionalShadowMatrix.value=F.state.directionalShadowMatrix,ke.spotShadowMap.value=F.state.spotShadowMap,ke.spotLightMatrix.value=F.state.spotLightMatrix,ke.spotLightMap.value=F.state.spotLightMap,ke.pointShadowMap.value=F.state.pointShadowMap,ke.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=Ve,G.uniformsList=null,Ve}function Eo(w){if(w.uniformsList===null){const U=w.currentProgram.getUniforms();w.uniformsList=js.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function To(w,U){const V=re.get(w);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function lh(w,U,V,G,F){U.isScene!==!0&&(U=Ae),Te.resetTextureUnits();const le=U.fog,_e=G.isMeshStandardMaterial?U.environment:null,we=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ni,xe=(G.isMeshStandardMaterial?rt:We).get(G.envMap||_e),ze=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ve=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),ke=!!V.morphAttributes.position,Qe=!!V.morphAttributes.normal,ht=!!V.morphAttributes.color;let bt=Hn;G.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(bt=x.toneMapping);const _t=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ft=_t!==void 0?_t.length:0,Fe=re.get(G),yt=m.state.lights;if(at===!0&&(Z===!0||w!==E)){const Bt=w===E&&G.id===M;ue.setState(G,w,Bt)}let it=!1;G.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==yt.state.version||Fe.outputColorSpace!==we||F.isBatchedMesh&&Fe.batching===!1||!F.isBatchedMesh&&Fe.batching===!0||F.isBatchedMesh&&Fe.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Fe.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Fe.instancing===!1||!F.isInstancedMesh&&Fe.instancing===!0||F.isSkinnedMesh&&Fe.skinning===!1||!F.isSkinnedMesh&&Fe.skinning===!0||F.isInstancedMesh&&Fe.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Fe.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Fe.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Fe.instancingMorph===!1&&F.morphTexture!==null||Fe.envMap!==xe||G.fog===!0&&Fe.fog!==le||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==ue.numPlanes||Fe.numIntersection!==ue.numIntersection)||Fe.vertexAlphas!==ze||Fe.vertexTangents!==Ve||Fe.morphTargets!==ke||Fe.morphNormals!==Qe||Fe.morphColors!==ht||Fe.toneMapping!==bt||Fe.morphTargetsCount!==ft)&&(it=!0):(it=!0,Fe.__version=G.version);let Xt=Fe.currentProgram;it===!0&&(Xt=vs(G,U,F));let hi=!1,qt=!1,Vi=!1;const xt=Xt.getUniforms(),Jt=Fe.uniforms;if(se.useProgram(Xt.program)&&(hi=!0,qt=!0,Vi=!0),G.id!==M&&(M=G.id,qt=!0),hi||E!==w){se.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),xt.setValue(T,"projectionMatrix",w.projectionMatrix),xt.setValue(T,"viewMatrix",w.matrixWorldInverse);const Gt=xt.map.cameraPosition;Gt!==void 0&&Gt.setValue(T,Me.setFromMatrixPosition(w.matrixWorld)),Q.logarithmicDepthBuffer&&xt.setValue(T,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&xt.setValue(T,"isOrthographic",w.isOrthographicCamera===!0),E!==w&&(E=w,qt=!0,Vi=!0)}if(F.isSkinnedMesh){xt.setOptional(T,F,"bindMatrix"),xt.setOptional(T,F,"bindMatrixInverse");const Bt=F.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),xt.setValue(T,"boneTexture",Bt.boneTexture,Te))}F.isBatchedMesh&&(xt.setOptional(T,F,"batchingTexture"),xt.setValue(T,"batchingTexture",F._matricesTexture,Te),xt.setOptional(T,F,"batchingIdTexture"),xt.setValue(T,"batchingIdTexture",F._indirectTexture,Te),xt.setOptional(T,F,"batchingColorTexture"),F._colorsTexture!==null&&xt.setValue(T,"batchingColorTexture",F._colorsTexture,Te));const Qt=V.morphAttributes;if((Qt.position!==void 0||Qt.normal!==void 0||Qt.color!==void 0)&&ce.update(F,V,Xt),(qt||Fe.receiveShadow!==F.receiveShadow)&&(Fe.receiveShadow=F.receiveShadow,xt.setValue(T,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Jt.envMap.value=xe,Jt.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(Jt.envMapIntensity.value=U.environmentIntensity),qt&&(xt.setValue(T,"toneMappingExposure",x.toneMappingExposure),Fe.needsLights&&ch(Jt,Vi),le&&G.fog===!0&&ae.refreshFogUniforms(Jt,le),ae.refreshMaterialUniforms(Jt,G,W,te,m.state.transmissionRenderTarget[w.id]),js.upload(T,Eo(Fe),Jt,Te)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(js.upload(T,Eo(Fe),Jt,Te),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&xt.setValue(T,"center",F.center),xt.setValue(T,"modelViewMatrix",F.modelViewMatrix),xt.setValue(T,"normalMatrix",F.normalMatrix),xt.setValue(T,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Bt=G.uniformsGroups;for(let Gt=0,ma=Bt.length;Gt<ma;Gt++){const Xn=Bt[Gt];qe.update(Xn,Xt),qe.bind(Xn,Xt)}}return Xt}function ch(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function hh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,U,V){const G=re.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),re.get(w.texture).__webglTexture=U,re.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){const V=re.get(w);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0};const dh=T.createFramebuffer();this.setRenderTarget=function(w,U=0,V=0){I=w,_=U,C=V;let G=!0,F=null,le=!1,_e=!1;if(w){const xe=re.get(w);if(xe.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(T.FRAMEBUFFER,null),G=!1;else if(xe.__webglFramebuffer===void 0)Te.setupRenderTarget(w);else if(xe.__hasExternalTextures)Te.rebindTextures(w,re.get(w.texture).__webglTexture,re.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const ke=w.depthTexture;if(xe.__boundDepthTexture!==ke){if(ke!==null&&re.has(ke)&&(w.width!==ke.image.width||w.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Te.setupDepthRenderbuffer(w)}}const ze=w.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(_e=!0);const Ve=re.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ve[U])?F=Ve[U][V]:F=Ve[U],le=!0):w.samples>0&&Te.useMultisampledRTT(w)===!1?F=re.get(w).__webglMultisampledFramebuffer:Array.isArray(Ve)?F=Ve[V]:F=Ve,D.copy(w.viewport),O.copy(w.scissor),z=w.scissorTest}else D.copy(Re).multiplyScalar(W).floor(),O.copy(Xe).multiplyScalar(W).floor(),z=tt;if(V!==0&&(F=dh),se.bindFramebuffer(T.FRAMEBUFFER,F)&&G&&se.drawBuffers(w,F),se.viewport(D),se.scissor(O),se.setScissorTest(z),le){const xe=re.get(w.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+U,xe.__webglTexture,V)}else if(_e){const xe=U;for(let ze=0;ze<w.textures.length;ze++){const Ve=re.get(w.textures[ze]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+ze,Ve.__webglTexture,V,xe)}}else if(w!==null&&V!==0){const xe=re.get(w.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,xe.__webglTexture,V)}M=-1},this.readRenderTargetPixels=function(w,U,V,G,F,le,_e,we=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_e!==void 0&&(xe=xe[_e]),xe){se.bindFramebuffer(T.FRAMEBUFFER,xe);try{const ze=w.textures[we],Ve=ze.format,ke=ze.type;if(!Q.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-G&&V>=0&&V<=w.height-F&&(w.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+we),T.readPixels(U,V,G,F,Le.convert(Ve),Le.convert(ke),le))}finally{const ze=I!==null?re.get(I).__webglFramebuffer:null;se.bindFramebuffer(T.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(w,U,V,G,F,le,_e,we=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_e!==void 0&&(xe=xe[_e]),xe)if(U>=0&&U<=w.width-G&&V>=0&&V<=w.height-F){se.bindFramebuffer(T.FRAMEBUFFER,xe);const ze=w.textures[we],Ve=ze.format,ke=ze.type;if(!Q.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Qe),T.bufferData(T.PIXEL_PACK_BUFFER,le.byteLength,T.STREAM_READ),w.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+we),T.readPixels(U,V,G,F,Le.convert(Ve),Le.convert(ke),0);const ht=I!==null?re.get(I).__webglFramebuffer:null;se.bindFramebuffer(T.FRAMEBUFFER,ht);const bt=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await gd(T,bt,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Qe),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,le),T.deleteBuffer(Qe),T.deleteSync(bt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,V=0){const G=Math.pow(2,-V),F=Math.floor(w.image.width*G),le=Math.floor(w.image.height*G),_e=U!==null?U.x:0,we=U!==null?U.y:0;Te.setTexture2D(w,0),T.copyTexSubImage2D(T.TEXTURE_2D,V,0,0,_e,we,F,le),se.unbindTexture()};const uh=T.createFramebuffer(),fh=T.createFramebuffer();this.copyTextureToTexture=function(w,U,V=null,G=null,F=0,le=null){le===null&&(F!==0?(hs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=F,F=0):le=0);let _e,we,xe,ze,Ve,ke,Qe,ht,bt;const _t=w.isCompressedTexture?w.mipmaps[le]:w.image;if(V!==null)_e=V.max.x-V.min.x,we=V.max.y-V.min.y,xe=V.isBox3?V.max.z-V.min.z:1,ze=V.min.x,Ve=V.min.y,ke=V.isBox3?V.min.z:0;else{const Qt=Math.pow(2,-F);_e=Math.floor(_t.width*Qt),we=Math.floor(_t.height*Qt),w.isDataArrayTexture?xe=_t.depth:w.isData3DTexture?xe=Math.floor(_t.depth*Qt):xe=1,ze=0,Ve=0,ke=0}G!==null?(Qe=G.x,ht=G.y,bt=G.z):(Qe=0,ht=0,bt=0);const ft=Le.convert(U.format),Fe=Le.convert(U.type);let yt;U.isData3DTexture?(Te.setTexture3D(U,0),yt=T.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Te.setTexture2DArray(U,0),yt=T.TEXTURE_2D_ARRAY):(Te.setTexture2D(U,0),yt=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,U.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,U.unpackAlignment);const it=T.getParameter(T.UNPACK_ROW_LENGTH),Xt=T.getParameter(T.UNPACK_IMAGE_HEIGHT),hi=T.getParameter(T.UNPACK_SKIP_PIXELS),qt=T.getParameter(T.UNPACK_SKIP_ROWS),Vi=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,_t.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,_t.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,ze),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ve),T.pixelStorei(T.UNPACK_SKIP_IMAGES,ke);const xt=w.isDataArrayTexture||w.isData3DTexture,Jt=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){const Qt=re.get(w),Bt=re.get(U),Gt=re.get(Qt.__renderTarget),ma=re.get(Bt.__renderTarget);se.bindFramebuffer(T.READ_FRAMEBUFFER,Gt.__webglFramebuffer),se.bindFramebuffer(T.DRAW_FRAMEBUFFER,ma.__webglFramebuffer);for(let Xn=0;Xn<xe;Xn++)xt&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,re.get(w).__webglTexture,F,ke+Xn),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,re.get(U).__webglTexture,le,bt+Xn)),T.blitFramebuffer(ze,Ve,_e,we,Qe,ht,_e,we,T.DEPTH_BUFFER_BIT,T.NEAREST);se.bindFramebuffer(T.READ_FRAMEBUFFER,null),se.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(F!==0||w.isRenderTargetTexture||re.has(w)){const Qt=re.get(w),Bt=re.get(U);se.bindFramebuffer(T.READ_FRAMEBUFFER,uh),se.bindFramebuffer(T.DRAW_FRAMEBUFFER,fh);for(let Gt=0;Gt<xe;Gt++)xt?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Qt.__webglTexture,F,ke+Gt):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Qt.__webglTexture,F),Jt?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Bt.__webglTexture,le,bt+Gt):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Bt.__webglTexture,le),F!==0?T.blitFramebuffer(ze,Ve,_e,we,Qe,ht,_e,we,T.COLOR_BUFFER_BIT,T.NEAREST):Jt?T.copyTexSubImage3D(yt,le,Qe,ht,bt+Gt,ze,Ve,_e,we):T.copyTexSubImage2D(yt,le,Qe,ht,ze,Ve,_e,we);se.bindFramebuffer(T.READ_FRAMEBUFFER,null),se.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Jt?w.isDataTexture||w.isData3DTexture?T.texSubImage3D(yt,le,Qe,ht,bt,_e,we,xe,ft,Fe,_t.data):U.isCompressedArrayTexture?T.compressedTexSubImage3D(yt,le,Qe,ht,bt,_e,we,xe,ft,_t.data):T.texSubImage3D(yt,le,Qe,ht,bt,_e,we,xe,ft,Fe,_t):w.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,le,Qe,ht,_e,we,ft,Fe,_t.data):w.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,le,Qe,ht,_t.width,_t.height,ft,_t.data):T.texSubImage2D(T.TEXTURE_2D,le,Qe,ht,_e,we,ft,Fe,_t);T.pixelStorei(T.UNPACK_ROW_LENGTH,it),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Xt),T.pixelStorei(T.UNPACK_SKIP_PIXELS,hi),T.pixelStorei(T.UNPACK_SKIP_ROWS,qt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Vi),le===0&&U.generateMipmaps&&T.generateMipmap(yt),se.unbindTexture()},this.initRenderTarget=function(w){re.get(w).__webglFramebuffer===void 0&&Te.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Te.setTextureCube(w,0):w.isData3DTexture?Te.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Te.setTexture2DArray(w,0):Te.setTexture2D(w,0),se.unbindTexture()},this.resetState=function(){_=0,C=0,I=null,se.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}const Nl={shotgun:{attack:.42,attackFilter:950,bodyF:105,bodyEnd:42,bodyV:.25,bodyType:"sawtooth",tailF:68,tailEnd:30,tailV:.16,tailNoise:.18,tailFilter:700},rail:{attack:.2,attackFilter:3e3,bodyF:1250,bodyEnd:85,bodyV:.18,bodyType:"sawtooth",tailF:90,tailEnd:35,tailV:.22,tailNoise:.1,tailFilter:900},arc:{attack:.12,attackFilter:4200,bodyF:920,bodyEnd:230,bodyV:.13,bodyType:"square",tailF:210,tailEnd:80,tailV:.1,tailNoise:.08,tailFilter:1600},rocket:{attack:.32,attackFilter:1300,bodyF:150,bodyEnd:55,bodyV:.2,bodyType:"sawtooth",tailF:70,tailEnd:28,tailV:.18,tailNoise:.24,tailFilter:600},default:{attack:.18,attackFilter:1900,bodyF:190,bodyEnd:70,bodyV:.12,bodyType:"square",tailF:95,tailEnd:40,tailV:.09,tailNoise:.06,tailFilter:1100}},Ul={light:{noiseDur:.045,noiseV:.035,noiseFilter:3200,toneF:900,toneEnd:520,toneV:.02,toneDur:.035},heavy:{noiseDur:.11,noiseV:.06,noiseFilter:420,toneF:90,toneEnd:45,toneV:.045,toneDur:.12},hover:{noiseDur:.14,noiseV:.015,noiseFilter:900,toneF:160,toneEnd:220,toneV:.025,toneDur:.18}};class tg{constructor(){this.enabled=!0,this.context=null,this.master=null,this.noiseBuffer=null,this.volume=1,this.v2=!1,this.cueIntensity=1}init(){if(this.context){this.context.state==="suspended"&&this.context.resume();return}const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.context=new e,this.master=this.context.createGain(),this.master.gain.value=.28*this.volume,this.master.connect(this.context.destination);const t=this.context.sampleRate;this.noiseBuffer=this.context.createBuffer(1,t,this.context.sampleRate);const n=this.noiseBuffer.getChannelData(0);for(let s=0;s<t;s++)n[s]=Math.random()*2-1}toggle(){return this.enabled=!this.enabled,this.enabled&&this.init(),this.enabled}setVolume(e){const t=Number(e);this.volume=Number.isFinite(t)?Math.min(1,Math.max(0,t/100)):1,this.master&&(this.master.gain.value=.28*this.volume)}setAudioV2(e){this.v2=!!e}setCueIntensity(e){const t=Number(e);this.cueIntensity=Number.isFinite(t)?Math.min(1.5,Math.max(0,t/100)):1}tone(e,t,n=.15,s="sine",a=e,r=0,o=!1){const c=n*(o?this.cueIntensity:1);if(!this.enabled||c<=1e-5||(this.init(),!this.context))return;const l=this.context.currentTime+r,h=this.context.createOscillator(),f=this.context.createGain();h.type=s,h.frequency.setValueAtTime(e,l),h.frequency.exponentialRampToValueAtTime(Math.max(20,a),l+t),f.gain.setValueAtTime(c,l),f.gain.exponentialRampToValueAtTime(1e-4,l+t),h.connect(f),f.connect(this.master),h.start(l),h.stop(l+t)}noise(e,t=.15,n=1200,s=0,a=!1){const r=t*(a?this.cueIntensity:1);if(!this.enabled||r<=1e-5||(this.init(),!this.context))return;const o=this.context.currentTime+s,c=this.context.createBufferSource(),l=this.context.createBiquadFilter(),h=this.context.createGain();c.buffer=this.noiseBuffer,l.type="lowpass",l.frequency.value=n,h.gain.setValueAtTime(r,o),h.gain.exponentialRampToValueAtTime(1e-4,o+e),c.connect(l),l.connect(h),h.connect(this.master),c.start(o),c.stop(o+e)}shot(e){if(this.v2){this.shotV2(e);return}e==="shotgun"?(this.noise(.22,.42,950),this.tone(105,.18,.25,"sawtooth",42)):e==="rail"?(this.tone(1250,.28,.18,"sawtooth",85),this.tone(90,.35,.22,"sine",35),this.noise(.16,.2,3e3)):e==="arc"?(this.tone(920,.12,.13,"square",230),this.tone(1560,.09,.08,"sine",440),this.noise(.09,.12,4200)):e==="rocket"?(this.noise(.2,.32,1300),this.tone(150,.32,.2,"sawtooth",55),this.tone(420,.12,.1,"sine",180,.05)):(this.noise(.075,.18,1900),this.tone(190,.07,.12,"square",70))}shotV2(e){const t=Nl[e]||Nl.default;this.noise(.012,t.attack,t.attackFilter),this.tone(t.bodyF,.078,t.bodyV,t.bodyType,t.bodyEnd,.012),this.tone(t.tailF,.13,t.tailV,"sine",t.tailEnd,.09),t.tailNoise&&this.noise(.11,t.tailNoise,t.tailFilter,.09)}footstep(e){const t=Ul[e]||Ul.hover;this.noise(t.noiseDur,t.noiseV,t.noiseFilter,0,!0),this.tone(t.toneF,t.toneDur,t.toneV,"sine",t.toneEnd,0,!0)}hit(){this.tone(1250,.035,.055,"square",800,0,!0)}kill(){this.tone(320,.1,.08,"sine",680,0,!0),this.tone(740,.12,.06,"sine",980,.05,!0)}critHit(){this.tone(1760,.07,.09,"triangle",880,0,!0),this.tone(2200,.1,.06,"sine",1320,.03,!0),this.noise(.05,.04,6e3,0,!0)}elementHit(){this.tone(620,.16,.07,"sine",980,0,!0),this.noise(.11,.05,5200,0,!0)}pickup(){this.tone(540,.08,.09,"sine",860,0,!0),this.tone(850,.13,.07,"sine",1200,.07,!0)}warning(){this.tone(780,.12,.09,"square",520,0,!0),this.tone(780,.12,.09,"square",520,.2,!0)}enemyShot(){this.tone(260,.14,.07,"sawtooth",90)}damage(){this.noise(.16,.2,450),this.tone(70,.2,.12,"sawtooth",35)}reload(){this.noise(.035,.08,2300),this.tone(430,.04,.04,"square",330,.12)}empty(){this.tone(180,.035,.05,"square",150)}ui(){this.tone(620,.04,.035,"sine",760)}dash(){this.noise(.2,.13,1400),this.tone(160,.2,.12,"sine",640)}pulse(){this.tone(85,.65,.22,"sine",30),this.tone(340,.35,.12,"sawtooth",70)}explosion(){this.noise(.48,.4,600),this.tone(90,.4,.2,"sine",25)}wave(){[220,330,440].forEach((e,t)=>this.tone(e,.22,.07,"sine",e*1.02,t*.1))}upgrade(){[380,570,760].forEach((e,t)=>this.tone(e,.25,.08,"triangle",e*1.1,t*.08))}gameOver(){this.tone(210,.8,.15,"sawtooth",45)}victory(){[262,330,392,523].forEach((e,t)=>this.tone(e,.5,.09,"triangle",e,t*.13))}overdrive(){[330,440,660,880].forEach((e,t)=>this.tone(e,.45,.1,"sawtooth",e*1.35,t*.06)),this.tone(70,.6,.18,"sine",40)}achievement(){[660,880,1320].forEach((e,t)=>this.tone(e,.15,.07,"triangle",e,t*.07))}perfectDodge(){this.tone(900,.18,.12,"sine",1700),this.tone(1500,.12,.08,"triangle",2400,.05),this.noise(.12,.1,5e3)}glitch(){this.tone(60,.12,.16,"square",140),this.noise(.1,.14,2600)}break(){this.tone(140,.5,.22,"sawtooth",60),this.noise(.3,.32,900),this.tone(1200,.18,.12,"square",320)}staggerHit(){this.tone(520,.05,.05,"square",360)}}const k=(i,e,t)=>new mn(i,e,t),Be=(i,e,t,n=10)=>new En(i,e,t,n),Ft=(i,e=10,t=8)=>new Fi(i,e,t),Un=(i,e,t=8)=>new ms(i,e,t),nt=(i,e,t=6,n=20)=>new Bn(i,e,t,n),Ei=(i,e=0)=>new pn(i,e),Ci=(i,e=0)=>new ha(i,e),ng=(i=[0,0,0],e=[0,0,0],t=[1,1,1])=>new pt().compose(new A(...i),new zi().setFromEuler(new cn(...e)),new A(...t));function ig(i,e){const t=i.index?i.toNonIndexed():i.clone();e&&t.applyMatrix4(e);for(const n of Object.keys(t.attributes))n!=="position"&&n!=="normal"&&t.deleteAttribute(n);return t.attributes.normal||t.computeVertexNormals(),t}function Fl(i){let e=0;for(const r of i)e+=r.attributes.position.count;const t=new Float32Array(e*3),n=new Float32Array(e*3);let s=0;for(const r of i)t.set(r.attributes.position.array,s*3),n.set(r.attributes.normal.array,s*3),s+=r.attributes.position.count,r.dispose();const a=new wt;return a.setAttribute("position",new jt(t,3)),a.setAttribute("normal",new jt(n,3)),a.computeBoundingSphere(),a}class Fn{constructor(){this.map=new Map}add(e,t,n,s,a){const r=ig(t,ng(n,s,a));return this.map.has(e)||this.map.set(e,[]),this.map.get(e).push(r),t.dispose(),this}build(e,t={}){const n=new lt;for(const[s,a]of this.map){const r=new ee(Fl(a),e[s]);r.castShadow=!!t.castShadow,r.receiveShadow=!!t.receiveShadow,n.add(r)}return n}meshes(e,t={}){const n=[];for(const[s,a]of this.map){const r=new ee(Fl(a),e[s]);r.castShadow=!!t.castShadow,n.push({key:s,mesh:r})}return n}}const Gc=[{metal:3096894,dark:857624,accent:7246217,glow:5568466},{metal:3944744,dark:1314829,accent:10123348,glow:16753485},{metal:2834254,dark:594198,accent:8103106,glow:6930431},{metal:2374979,dark:528917,accent:7780800,glow:8251647},{metal:3812384,dark:1314056,accent:12159570,glow:16742973},{metal:2373700,dark:529176,accent:8372182,glow:9431295},{metal:3160636,dark:857110,accent:9086624,glow:16766044},{metal:3812412,dark:1314068,accent:11040936,glow:16743122},{metal:2763312,dark:789520,accent:10132136,glow:15132415},{metal:2966584,dark:792080,accent:8367750,glow:8257436},{metal:4471842,dark:1446666,accent:11575378,glow:16769357},{metal:4205355,dark:1444876,accent:11563120,glow:16739162},{metal:2503744,dark:528922,accent:7247032,glow:10475775},{metal:2895690,dark:658458,accent:9081032,glow:11577599},{metal:4863008,dark:1708040,accent:13673564,glow:16761421},{metal:2898514,dark:725280,accent:9417983,glow:12100863},{metal:2375740,dark:595990,accent:6477508,glow:5570544},{metal:3942980,dark:1182232,accent:11827408,glow:14721279}];function sg(i){const e=Gc[i],t=n=>new It({color:n,emissive:n,emissiveIntensity:.03,metalness:.72,roughness:.42});return{metal:t(e.metal),dark:t(e.dark),accent:t(e.accent),glow:new Je({color:e.glow,toneMapped:!1}),glass:new Je({color:e.glow,transparent:!0,opacity:.28,toneMapped:!1,side:Ot})}}function ag(i,e){const t=i.add.bind(i);t("dark",k(.115,.28,.14),[0,-.205,.075],[-.2,0,0]),t("metal",k(.125,.055,.16),[0,-.325,.09]),t("accent",k(.018,.075,.02),[0,-.12,-.045]),t("dark",k(.012,.075,.012),[-.045,-.115,-.045]),t("dark",k(.012,.075,.012),[.045,-.115,-.045]),t("dark",k(.1,.012,.012),[0,-.15,-.045]),t("glow",k(.008,.038,.008),[0,-.117,-.049]),t("metal",k(.075,.075,.34),[0,-.045,.28]),t("metal",k(.075,.075,.34),[0,-.205,.28]),t("metal",k(.075,.18,.06),[0,-.125,.44]),t("dark",k(.13,.19,.055),[0,-.12,.47]),t("accent",k(.11,.02,.2),[0,-.02,.3]);for(const n of[-1,1]){t("accent",k(.012,.115,.24),[n*.098,.006,.03]);for(let s=0;s<3;s++)t("dark",Be(.012,.012,.02,6),[n*.106,.03,-.04+s*.075],[0,0,Math.PI/2])}if(t("glow",k(.052,.012,.012),[0,.078,-.02]),e!==1){for(let n=0;n<9;n++)t("dark",k(.075,.017,.026),[0,.115,-.44+n*.062]);t("metal",k(.055,.02,.58),[0,.1,-.2])}}function rg(i,e){const t=new lt;let n=null,s=null;if(i==="reddot"){const a=new ee(k(.12,.05,.18),e.dark),r=new ee(k(.085,.085,.022),e.metal),o=new ee(k(.07,.07,.006),new Je({color:3135743,transparent:!0,opacity:.18,depthWrite:!1,side:Ot,toneMapped:!1}));o.position.z=-.012,n=new ee(Ft(.012,8,6),new Je({color:16724816,toneMapped:!1})),n.position.set(0,0,-.02),t.add(a,r,o,n),t.position.set(0,.15,-.14)}else{const a=i==="sniper"?.5:i==="scope5"?.34:.26,r=i==="sniper"?.06:.05,o=new ee(Be(r,r,a,14),e.dark);o.rotation.x=Math.PI/2;const c=new ee(Be(r*.92,r*.92,.04,14),new Je({color:529432,toneMapped:!1}));c.rotation.x=Math.PI/2,c.position.z=-a/2;const l=new ee(Be(r*.92,r*.92,.04,14),new Je({color:3135743,transparent:!0,opacity:.22,depthWrite:!1,toneMapped:!1}));l.rotation.x=Math.PI/2,l.position.z=a/2;const h=new ee(nt(r,.01,5,16),e.accent);h.position.z=-a/2;const f=new ee(k(.003,r*1.35,.002),new Je({color:16731501,toneMapped:!1})),d=new ee(k(r*1.35,.003,.002),new Je({color:16731501,toneMapped:!1}));if(f.position.z=-a/2+.012,d.position.z=-a/2+.012,s=new lt,s.add(f,d),t.add(o,c,l,h,s),i==="sniper"){const u=new ee(nt(r*1.06,.014,6,18),e.accent);u.rotation.x=Math.PI/2,t.add(u)}t.position.set(0,.17,-.14)}return{group:t,redDot:n,reticle:s}}const og=["scope3","reddot","sniper","reddot","reddot","scope3","reddot","reddot","reddot","scope3","reddot","scope5","sniper","sniper","sniper","scope3","reddot","sniper"];function lg(i){const t=[0,1,2,3,4,5,6,6,6,9,9,9,12,12,12,15,16,17][i]??0,n=sg(i),s=new Fn,a=(_,C,I,M,E)=>s.add(_,C,I,M,E);if(t===0){a("metal",k(.19,.185,.62),[0,0,-.1]),a("metal",k(.155,.055,.54),[0,.113,-.1]),a("dark",k(.205,.045,.2),[0,.145,-.02]),a("dark",k(.15,.09,.15),[.11,.01,-.16]),a("accent",k(.16,.055,.34),[0,.02,-.46]);for(let _=0;_<6;_++)a("dark",k(.165,.013,.022),[0,.052,-.6+_*.052]),a("glow",k(.012,.055,.3),[.098,.012,-.46]);a("glow",k(.014,.02,.34),[-.098,.045,-.44]),a("metal",Be(.036,.036,.44,10),[0,.012,-.84],[Math.PI/2,0,0]),a("dark",Be(.055,.045,.16,10),[0,.012,-1.08],[Math.PI/2,0,0]);for(let _=0;_<4;_++)a("dark",k(.014,.07,.09),[Math.cos(_/4*Math.PI*2)*.05,.012+Math.sin(_/4*Math.PI*2)*.05,-1.1]);a("accent",k(.03,.075,.03),[0,.15,-.72]),a("glow",k(.008,.025,.008),[0,.19,-.72]),a("dark",k(.095,.03,.15),[0,.15,-.06]),a("metal",k(.085,.085,.022),[0,.2,-.12]),a("metal",k(.085,.085,.022),[0,.2,.01]),a("metal",k(.012,.09,.14),[-.044,.2,-.055]),a("metal",k(.012,.09,.14),[.044,.2,-.055]),a("glass",k(.07,.07,.006),[0,.2,-.055]),a("glow",k(.035,.004,.004),[0,.2,-.058]),a("glow",k(.004,.035,.004),[0,.2,-.058]),a("dark",Be(.032,.032,.12,8),[.12,-.045,-.42],[Math.PI/2,0,0]),a("glass",Be(.028,.028,.006,8),[.12,-.045,-.485],[Math.PI/2,0,0])}else if(t===1){a("metal",k(.23,.205,.66),[0,0,-.08]),a("accent",k(.24,.045,.4),[0,.12,-.16]),a("dark",k(.19,.075,.19),[.13,.02,-.1]);for(const _ of[-1,1])a("dark",Be(.048,.048,.72,10),[_*.058,.025,-.73],[Math.PI/2,0,0]),a("accent",Be(.058,.058,.075,10),[_*.058,.025,-1.08],[Math.PI/2,0,0]),a("dark",Be(.04,.04,.012,10),[_*.058,.025,-1.121],[Math.PI/2,0,0]),a("glow",k(.012,.02,.42),[_*.12,.055,-.36]);a("metal",Be(.032,.032,.62,8),[0,-.085,-.65],[Math.PI/2,0,0]);for(let _=0;_<5;_++)a("glow",nt(.036,.008,4,10),[0,-.085,-.9+_*.11],[0,Math.PI/2,0]);a("dark",k(.26,.09,.28),[0,-.02,-.5]);for(let _=0;_<7;_++)a("dark",k(.265,.012,.018),[0,.035,-.62+_*.04]);a("metal",nt(.075,.014,6,18),[0,.16,-.86]),a("glow",k(.01,.03,.01),[0,.16,-.86]),a("dark",k(.1,.045,.16),[0,.13,.02]),a("accent",k(.036,.012,.2),[0,.14,-.3])}else if(t===2){a("metal",k(.18,.2,.9),[0,0,-.2]),a("accent",k(.19,.045,.8),[0,.12,-.22]),a("dark",k(.2,.11,.3),[0,-.09,.02]);for(const _ of[-1,1]){a("glow",k(.032,.075,.82),[_*.105,.02,-.44]),a("metal",k(.055,.09,.86),[_*.135,.02,-.44]);for(let C=0;C<5;C++)a("accent",nt(.082,.014,5,12),[_*.105,.02,-.78+C*.17],[0,Math.PI/2,0]);a("dark",k(.075,.085,.2),[_*.13,-.09,.05]),a("glow",k(.045,.012,.16),[_*.13,-.04,.05])}a("dark",Be(.035,.035,.72,10),[0,.015,-.98],[Math.PI/2,0,0]),a("accent",Be(.062,.048,.19,10),[0,.015,-1.32],[Math.PI/2,0,0]),a("glow",Be(.03,.03,.012,10),[0,.015,-1.42],[Math.PI/2,0,0]);for(let _=0;_<6;_++)a("dark",k(.2,.014,.025),[0,.155,-.62+_*.09])}else if(t===3){a("metal",k(.205,.2,.62),[0,0,-.12]),a("accent",k(.215,.045,.5),[0,.12,-.14]),a("dark",k(.16,.11,.24),[0,-.075,.02]);for(const _ of[-1,1]){a("metal",k(.075,.13,.5),[_*.155,.03,-.34]),a("glow",k(.012,.075,.42),[_*.196,.03,-.34]);for(let C=0;C<4;C++)a("accent",k(.09,.02,.03),[_*.155,.1,-.52+C*.11])}a("dark",Be(.058,.058,.5,10),[0,.015,-.72],[Math.PI/2,0,0]);for(let _=0;_<5;_++)a("glow",nt(.085-_*.005,.016,6,16),[0,.015,-.56-_*.1],[0,Math.PI/2,0]),a("accent",nt(.098,.012,5,12),[0,.015,-.56-_*.1],[0,Math.PI/2,0]);a("dark",Be(.075,.06,.14,10),[0,.015,-1.13],[Math.PI/2,0,0]),a("glass",Ft(.062,12,10),[0,.015,-1.2]),a("glow",nt(.105,.012,6,20),[0,.015,-1.21]),a("metal",nt(.085,.018,6,18),[0,.175,-.18]),a("glow",nt(.065,.006,4,16),[0,.175,-.18]),a("metal",k(.05,.075,.05),[0,.115,-.18]),a("glow",k(.014,.014,.014),[0,.175,-.18])}else if(t===4){a("metal",k(.24,.26,.52),[0,0,-.1]),a("dark",k(.28,.32,.34),[0,-.04,.06]),a("accent",k(.22,.05,.5),[0,.13,-.12]);for(let _=0;_<2;_++)for(let C=0;C<3;C++){const I=(C-1)*.072,M=_?-.062:.062;a("dark",Be(.034,.034,.66,8),[I,M,-.64],[Math.PI/2,0,0]),a("accent",nt(.036,.009,4,12),[I,M,-.34],[Math.PI/2,0,0]),a("glow",Be(.024,.024,.02,8),[I,M,-.97],[Math.PI/2,0,0])}a("dark",k(.13,.13,.24),[0,.19,-.04]),a("glass",Ft(.055,10,8),[0,.19,-.2]),a("glow",nt(.058,.008,4,14),[0,.19,-.21]),a("dark",k(.1,.22,.12),[0,-.24,.08]),a("accent",k(.15,.02,.2),[0,-.12,-.02]);for(let _=0;_<3;_++)a("dark",k(.012,.18,.04),[-.12+_*.12,-.02,-.28])}else if(t===6){a("metal",k(.135,.14,.36),[0,.015,-.1]),a("dark",k(.12,.05,.3),[0,.1,-.12]),a("accent",k(.1,.045,.26),[0,.1,-.12]),a("dark",Be(.032,.032,.12,10),[0,0,-.32],[Math.PI/2,0,0]),a("glow",Be(.024,.024,.02,10),[0,0,-.38],[Math.PI/2,0,0]),a("metal",k(.105,.24,.12),[0,-.18,.06],[-.22,0,0]),a("dark",k(.11,.03,.13),[0,-.3,.075]);for(let _=0;_<4;_++)a("dark",k(.075,.016,.022),[0,.1,-.22+_*.055]);a("accent",k(.02,.06,.02),[.075,.06,.04]),a("glow",k(.03,.012,.012),[0,.075,-.2])}else if(t===9){a("metal",k(.2,.19,.66),[0,0,-.12]),a("accent",k(.17,.05,.5),[0,.115,-.14]),a("dark",k(.17,.11,.42),[0,-.02,-.52]);for(let _=0;_<6;_++)a("glow",k(.012,.045,.02),[.088,-.01,-.72+_*.075]);a("dark",Be(.042,.042,.52,10),[0,.015,-.92],[Math.PI/2,0,0]),a("glow",nt(.05,.01,4,14),[0,.015,-1.16],[Math.PI/2,0,0]),a("dark",k(.09,.2,.11),[0,-.2,-.4]),a("accent",k(.14,.02,.24),[0,-.1,-.42]),a("metal",k(.09,.19,.12),[.14,-.14,.02])}else if(t===12){a("metal",k(.17,.17,.7),[0,0,-.08]),a("accent",k(.19,.04,.6),[0,.1,-.12]),a("dark",Be(.036,.042,1.1,12),[0,.01,-.95],[Math.PI/2,0,0]),a("glow",Be(.062,.062,.1,12),[0,.01,-1.48],[Math.PI/2,0,0]);for(let _=0;_<3;_++)a("dark",k(.11,.012,.03),[0,.01,-1.28+_*.1]);for(const _ of[-1,1])a("dark",k(.02,.36,.02),[_*.11,-.24,-.86],[0,0,_*.25])}else if(t===15){a("metal",k(.19,.19,.78),[0,0,-.14]),a("accent",k(.21,.045,.68),[0,.115,-.16]),a("dark",k(.16,.09,.24),[0,-.08,.04]);for(const _ of[-1,1])a("glow",k(.016,.03,.72),[_*.105,.03,-.4]),a("metal",k(.035,.07,.66),[_*.135,.015,-.4]);a("dark",Be(.042,.048,.6,10),[0,.015,-.82],[Math.PI/2,0,0]);for(let _=0;_<3;_++)a("glass",new pn(.078,0),[0,.015,-.66-_*.22]),a("glow",nt(.095,.012,5,16),[0,.015,-.66-_*.22],[0,Math.PI/2,0]);a("accent",Be(.066,.052,.14,10),[0,.015,-1.24],[Math.PI/2,0,0]),a("glow",new pn(.045,0),[0,.015,-1.3])}else if(t===16){a("metal",k(.22,.2,.62),[0,0,-.08]),a("accent",k(.24,.05,.44),[0,.12,-.1]),a("dark",k(.19,.1,.2),[0,-.09,.02]),a("dark",Be(.048,.048,.58,10),[0,.02,-.66],[Math.PI/2,0,0]);for(let _=0;_<4;_++)a("glow",nt(.088,.014,5,16),[0,.02,-.48-_*.14],[0,Math.PI/2,0]);for(const _ of[-1,1])a("dark",Be(.075,.075,.32,12),[_*.165,-.02,-.05],[0,0,Math.PI/2]),a("glow",Be(.04,.04,.14,10),[_*.165,-.02,-.05],[0,0,Math.PI/2]),a("accent",k(.03,.05,.38),[_*.12,.04,-.55]);for(let _=-1;_<=1;_++)a("glow",k(.018,.018,.16),[_*.055,.02+(_===0?.02:-.02),-1.04])}else if(t===17){a("metal",k(.18,.18,.82),[0,0,-.18]),a("accent",k(.2,.045,.74),[0,.11,-.2]),a("dark",k(.16,.1,.26),[0,-.09,.04]),a("dark",Be(.035,.04,1.2,12),[0,.015,-1.02],[Math.PI/2,0,0]);for(let _=0;_<3;_++)a("glow",nt(.11,.015,6,20),[0,.015,-.72-_*.26],[0,Math.PI/2,0]),a("metal",nt(.14,.022,6,20),[0,.015,-.72-_*.26],[0,Math.PI/2,0]);for(let _=0;_<5;_++)a("accent",k(.012,.14,.045),[-.1+_*.05,0,-.36]);a("glass",Ci(.075,0),[0,.015,-1.56]),a("glow",Ci(.045,0),[0,.015,-1.56])}else{a("metal",k(.18,.2,.5),[0,0,-.12]),a("accent",k(.2,.045,.42),[0,.11,-.1]),a("dark",k(.155,.1,.22),[0,-.07,.02]),a("dark",Be(.045,.05,.78,10),[0,.015,-.74],[Math.PI/2,0,0]),a("glass",new pn(.085,0),[0,.015,-1.16]),a("glow",new pn(.05,0),[0,.015,-1.16]),a("glow",nt(.075,.01,4,16),[0,.015,-1.12],[Math.PI/2,0,0]),a("dark",Be(.07,.07,.34,12),[.16,-.02,0],[0,0,Math.PI/2]),a("accent",Be(.05,.05,.12,12),[.16,-.02,-.2],[0,0,Math.PI/2]),a("glow",Be(.025,.025,.18,10),[.16,-.02,.06],[0,0,Math.PI/2]);for(let _=0;_<4;_++)a("metal",k(.01,.16,.05),[-.1+_*.066,0,-.34]);a("metal",k(.05,.07,.18),[0,.14,-.18]),a("glow",k(.014,.014,.014),[0,.14,-.18])}ag(s,t);const r=new lt,o=s.build(n);r.add(o);const c=new lt,l=new ee(k(.105,.24,.115),n.dark),h=new ee(k(.115,.03,.12),n.accent);h.position.y=.12;const f=new ee(k(.012,.14,.012),n.glow);f.position.set(.056,0,.06),c.add(l,h,f),c.position.set(0,-.19,t===1?-.16:-.03),(t===1||t===6)&&(c.visible=!1),r.add(c);const d=new ee(k(.055,.04,.085),n.accent);d.position.set(.105,.035,-.16),r.add(d);const u=new lt,g=new ee(Un(.085,.26,7),new Je({color:Gc[i].glow,transparent:!0,opacity:.9,toneMapped:!1,blending:rn,depthWrite:!1}));g.rotation.x=-Math.PI/2;const v=new ee(nt(.1,.018,5,14),new Je({color:16777215,transparent:!0,opacity:.8,toneMapped:!1,blending:rn,depthWrite:!1}));u.add(g,v);const p=t===17?-1.58:t===15?-1.3:t===16?-1.1:t===12?-1.62:t===9?-1.24:t===6?-.62:t===5?-1.14:t===4?-1.02:t===2?-1.44:t===1?-1.14:t===3?-1.22:-1.12;u.position.set(0,.015,p-.1),u.visible=!1,r.add(u);const m=og[i]||"reddot",b=rg(m,n),S=b.group,x=b.redDot;r.add(S);const P=new lt;if(t===3){for(let _=0;_<3;_++){const C=new ee(nt(.12+_*.025,.01,5,18),n.glow);C.position.set(0,.015,-.55-_*.16),C.rotation.y=_*.5,P.add(C)}r.add(P)}return r.traverse(_=>{_.frustumCulled=!1,_.renderOrder=10}),{group:r,magazine:c,bolt:d,flash:u,coils:P,muzzleZ:p,materials:n,optics:S,redDot:x,scopeType:m,reticle:b.reticle}}function cg(i,e){const t=new Fn,n=(d,u,g,v,p)=>t.add(d,u,g,v,p),s={legs:[],rotors:[],shards:[],rings:[],turrets:[],core:null,wings:[]},a=[],r=[];let o=2.2,c=0;const l=(d,u,g,v)=>{const p=new ee(d,u);return p.position.set(...g||[0,0,0]),p},h=(d,u,g,v)=>{const p=l(d,e.glow,u);return p.userData.critical=!0,a.push(p),r.push(p),p};if(i==="runner"){o=2.25,n("body",k(.76,.86,.5),[0,1.18,0]),n("accent",k(.62,.34,.535),[0,1.42,-.02]),n("dark",k(.5,.08,.55),[0,1.24,-.01]),n("dark",k(.44,.3,.42),[0,.78,0]),n("accent",k(.16,.16,.1),[0,1.06,-.28]);for(let d=0;d<3;d++)n("glow",k(.035,.13,.02),[-.09+d*.09,.82,-.23]);n("dark",Be(.11,.13,.18,8),[0,1.7,0]),n("body",Ei(.34,0),[0,1.92,0]),n("accent",k(.36,.11,.14),[0,1.88,-.28]),n("dark",k(.28,.09,.1),[0,2.03,-.24]),n("accent",Un(.07,.26,5),[0,2.18,.06]);for(const d of[-1,1]){n("accent",k(.3,.24,.42),[d*.53,1.52,0]),n("dark",k(.19,.6,.21),[d*.57,1.12,0]),n("body",k(.14,.36,.16),[d*.57,.78,-.05]);for(let u=0;u<3;u++)n("glow",k(.04,.03,.1),[d*.57,1.32-u*.1,-.16]);n("accent",k(.22,.1,.3),[d*.26,.66,0]),n("dark",k(.1,.1,.1),[d*.26,.48,0])}for(let d=0;d<4;d++)n("accent",Un(.075,.3,5),[0,1.65-d*.22,.28],[.5,0,0]);n("glow",k(.26,.02,.03),[0,1.55,.27]),h(Ft(.16,10,8),[0,1.92,-.3]);for(const d of[-1,1]){const u=new lt;u.position.set(d*.25,.56,0);const g=new ee(k(.2,.5,.24),e.body);g.position.y=-.22;const v=new ee(k(.16,.42,.2),e.dark);v.position.y=-.58;const p=new ee(k(.24,.12,.38),e.accent);p.position.set(0,-.8,-.07);const m=new ee(k(.19,.1,.25),e.glow);m.position.y=-.45,u.add(g,v,p,m),s.legs.push(u),r.push(u)}s.core=h(Ft(.12,10,8),[0,1.06,-.32])}else if(i==="drone"){o=2.6,c=.35,n("body",Ft(.56,14,10),[0,1.85,0]);for(let d=0;d<6;d++){const u=d/6*Math.PI*2;n("accent",k(.3,.28,.08),[Math.cos(u)*.52,1.85+Math.sin(u)*.35,-.3],[0,0,u])}n("dark",nt(.6,.06,6,24),[0,1.85,0],[Math.PI/2,0,0]),n("dark",nt(.62,.05,6,24),[0,1.85,0],[0,0,0]),n("glow",k(.5,.035,.05),[0,2.3,-.3]);for(const d of[-1,1])n("body",k(.72,.1,.3),[d*.82,1.85,0]),n("accent",k(.6,.045,.12),[d*.86,1.9,-.1]),n("dark",Be(.055,.07,.5,8),[d*.9,1.62,-.28],[Math.PI/2,0,0]),n("glow",Be(.035,.035,.02,8),[d*.9,1.62,-.54],[Math.PI/2,0,0]),n("dark",Be(.09,.09,.22,8),[d*.45,1.35,.1]),n("glow",Be(.06,.06,.02,8),[d*.45,1.23,.1]);n("dark",k(.3,.14,.22),[0,1.36,-.4]),h(Ei(.31,0),[0,1.85,-.5]);for(const d of[-1,1]){const u=new lt;u.position.set(d*1.18,1.88,0);const g=new ee(nt(.34,.035,6,20),e.accent);g.rotation.x=Math.PI/2;const v=new ee(k(.6,.025,.09),e.glow),p=new ee(k(.09,.025,.6),e.glow);u.add(g,v,p),s.rotors.push(u),r.push(u)}}else if(i==="tank"){o=2.9,n("body",k(1.5,1.4,1.1),[0,1.28,0]),n("accent",k(1.24,.5,1.14),[0,1.72,-.02]),n("accent",k(1.1,.3,1.16),[0,.78,-.02]),n("dark",k(1.3,.09,1.14),[0,1.43,-.02]);for(let d=0;d<5;d++)n("glow",k(.09,.1,.03),[-.42+d*.21,1.02,-.58]);n("dark",k(.78,.52,.66),[0,2.18,0]),n("accent",k(.86,.14,.7),[0,2.44,0]),n("dark",k(.6,.12,.1),[0,2.2,-.38]);for(const d of[-1,1]){n("accent",k(.56,.55,.86),[d*1.02,1.56,0]),n("body",k(.44,.9,.7),[d*1.02,.95,0]),n("dark",Be(.115,.15,1.2,8),[d*1.02,1.5,-.72],[Math.PI/2,0,0]),n("glow",Be(.09,.09,.03,8),[d*1.02,1.5,-1.33],[Math.PI/2,0,0]),n("accent",k(.2,.42,.2),[d*.55,.32,0]),n("dark",k(.42,.18,.62),[d*.55,.12,-.08]),n("dark",k(.3,.55,.3),[d*.62,2,.42]);for(let u=0;u<3;u++)n("glow",k(.24,.03,.02),[d*.62,1.82+u*.14,.58]);n("body",k(.28,.28,.9),[d*.82,.7,0])}n("warning",k(.1,.06,.06),[0,2.5,-.36]),h(k(.5,.1,.08),[0,2.2,-.42]),s.core=h(Ci(.2,0),[0,1.28,-.6])}else if(i==="phantom"){o=2.25,c=.25,n("body",Ei(.52,0),[0,1.4,0]),n("accent",Ei(.36,0),[0,1.4,.06],[0,Math.PI/4,0]),n("dark",k(.6,.06,.6),[0,1.4,0],[Math.PI/4,0,0]);for(const u of[-1,1])n("accent",k(.1,1.05,.3),[u*.52,1.28,0],[0,0,u*.36]),n("glow",k(.025,.72,.05),[u*.58,1.28,-.17],[0,0,u*.36]),n("dark",Un(.12,.6,5),[u*.3,.55,0],[Math.PI,0,u*.2]);n("dark",Un(.22,.95,6),[0,.52,0],[Math.PI,0,0]),n("glow",nt(.46,.02,5,22),[0,1.4,0]),h(Ei(.23,0),[0,1.4,-.45]);for(let u=0;u<6;u++){const g=new ee(Ei(.12+u%2*.05,0),u%2?e.glow:e.accent),v=u/6*Math.PI*2;g.position.set(Math.cos(v)*.85,1.4+Math.sin(v*2)*.28,Math.sin(v)*.55),g.userData.angle=v,g.userData.baseY=g.position.y,s.shards.push(g),r.push(g)}const d=new ee(nt(.72,.022,5,26),e.glow);d.position.y=1.4,d.rotation.x=Math.PI/2.6,s.rings.push(d),r.push(d)}else if(i==="bomber"){o=2.15,c=.3,n("body",Ft(.54,14,10),[0,1.3,0]);for(let d=0;d<8;d++){const u=d/8*Math.PI*2;n("accent",k(.26,.24,.07),[Math.cos(u)*.46,1.3,Math.sin(u)*.46],[0,-u,0])}n("dark",nt(.62,.075,6,22),[0,1.3,0],[Math.PI/2,0,0]),n("warning",nt(.64,.02,5,22),[0,1.56,0],[Math.PI/2,0,0]);for(let d=0;d<4;d++){const u=d/4*Math.PI*2;n("dark",Be(.08,.08,.28,7),[Math.cos(u)*.36,.86,Math.sin(u)*.36]),n("glow",Be(.055,.055,.02,7),[Math.cos(u)*.36,.7,Math.sin(u)*.36]),n("warning",k(.07,.05,.03),[Math.cos(u+.5)*.52,1.52,Math.sin(u+.5)*.52])}n("dark",Un(.22,.5,6),[0,.62,0],[Math.PI,0,0]),h(Ci(.3,0),[0,1.3,-.5]);for(let d=0;d<4;d++){const u=new lt,g=d/4*Math.PI*2;u.position.set(Math.cos(g)*.42,1.3,Math.sin(g)*.42),u.rotation.y=-g;const v=new ee(k(.34,.06,.2),e.accent);v.position.x=.2;const p=new ee(k(.1,.02,.14),e.glow);p.position.x=.4,u.add(v,p),s.wings.push(u),r.push(u)}}else if(i==="medic"){o=2.4,c=1.25,n("body",Ft(.5,14,10),[0,1.3,0]),n("dark",k(.9,.12,.9),[0,.92,0]),n("accent",k(.66,.05,.66),[0,.86,0]),n("dark",nt(.56,.05,6,22),[0,1,0],[Math.PI/2,0,0]),n("accent",k(.52,.17,.06),[0,1.3,-.47]),n("accent",k(.17,.52,.06),[0,1.3,-.47]),n("glow",k(.14,.14,.1),[0,1.3,-.51]);for(const u of[-1,1])n("body",k(.14,.5,.14),[u*.52,1.08,0]);n("accent",k(.2,.04,.2),[0,1.62,0]),h(Ft(.17,10,8),[0,1.3,-.5]);const d=new ee(nt(.72,.03,5,26),e.glow);d.position.y=1.3,d.rotation.x=Math.PI/2,s.rings.push(d),r.push(d),s.core=h(Ft(.12,10,8),[0,1.62,0])}else if(i==="turret"){o=2.3,c=0,n("body",Be(.86,1.02,.7,14),[0,.35,0]),n("dark",Be(.96,.96,.16,14),[0,.72,0]),n("accent",nt(.9,.05,6,30),[0,.82,0],[Math.PI/2,0,0]);for(let b=0;b<12;b++){const S=b/12*Math.PI*2;n("dark",k(.26,.02,.06),[Math.cos(S)*.97,.74,Math.sin(S)*.97],[0,-S,0])}for(const b of[-1,1])n("dark",k(.18,.55,.18),[b*.66,.2,0]);const d=new lt;d.position.y=1.18;const u=new ee(Ft(.55,16,12),e.dark),g=new ee(k(.42,.2,.12),e.warning);g.position.set(0,.02,-.5);const v=new ee(k(.2,.2,.9),e.body);v.position.set(0,.02,-.62);const p=new ee(k(.13,.13,.06),e.glow);p.position.set(0,.02,-1.08);const m=new ee(nt(.5,.03,5,22),e.glow);m.position.y=.02,m.rotation.x=Math.PI/2,d.add(u,g,v,p,m),r.push(d),n("accent",Be(.13,.13,.42,8),[0,1.72,0]),h(Ci(.16,0),[0,1.18,-.5]),n("warning",Ft(.1,8,6),[0,1.98,0])}else if(i==="falcon"){o=1.9,c=1.35,n("body",new ms(.32,1.5,10),[0,1.2,0],[Math.PI/2,0,0]),n("dark",k(.34,.3,.7),[0,1.2,.1]),n("accent",k(.3,.06,.5),[0,1.32,.05]),h(Ft(.13,10,8),[0,1.2,-.4]),n("glow",new pn(.1,0),[0,1.2,-.55]),n("warning",k(.16,.12,.06),[0,1.26,.62]);for(const d of[-1,1]){const u=new lt;u.position.set(d*.22,1.18,-.05);const g=new ee(k(.9,.05,.34),e.accent);g.position.set(d*.45,0,-.1),g.rotation.y=d*.5;const v=new ee(k(.16,.03,.2),e.glow);v.position.set(d*.92,0,-.22),v.rotation.y=d*.5,u.add(g,v),s.wings.push(u),r.push(u)}n("dark",k(.04,.4,.28),[0,1.42,-.5]),n("glow",k(.02,.22,.16),[0,1.4,-.52])}else{o=5.6,c=.4,n("body",Ft(1.68,20,14),[0,3.2,0]);for(let d=0;d<10;d++){const u=d/10*Math.PI*2;n("accent",k(.62,.66,.16),[Math.cos(u)*1.5,3.2+Math.sin(u)*.9,-.55],[0,0,u])}n("dark",nt(1.74,.12,8,40),[0,3.2,0]),n("dark",nt(1.5,.09,8,40),[0,3.2,0],[0,Math.PI/2,0]),n("glow",k(2.4,.06,.08),[0,4.1,-.9]),n("accent",Un(.5,1.1,6),[0,5.05,0]),n("warning",Un(.24,.6,6),[0,5.5,0]);for(const d of[-1,1]){n("body",k(.85,2.9,.85),[d*2.15,2.75,0]),n("accent",k(.95,.5,.95),[d*2.15,4.1,0]),n("dark",Be(.2,.27,1.7,10),[d*2.15,2.9,-1.05],[Math.PI/2,0,0]),n("warning",Be(.14,.14,.03,10),[d*2.15,2.9,-1.92],[Math.PI/2,0,0]),n("body",k(.5,.9,1.5),[d*1.1,1.35,0]),n("accent",k(.7,.25,1.7),[d*1.1,.85,0]);for(let u=0;u<3;u++)n("glow",k(.06,.5,.06),[d*2.55,3.4-u*.5,-.4]);for(let u=0;u<3;u++)n("dark",Be(.16,.2,.5,8),[d*(1.2+u*.65),1,.7]),n("glow",Be(.12,.12,.02,8),[d*(1.2+u*.65),.74,.7])}n("dark",k(1.2,.5,.8),[0,1.4,.9]),h(Ci(.88,1),[0,3.2,-1.35]),s.core=h(Ft(.35,12,10),[0,3.2,-1.62]);for(let d=0;d<3;d++){const u=new ee(nt(2.02+d*.27,.1,8,44),d===1?e.glow:e.accent);u.position.y=3.2,u.rotation.x=Math.PI/2+d*.45,u.userData.spin=(d%2?-1:1)*(.4+d*.15),s.rings.push(u),r.push(u)}for(const d of[-1,1]){const u=new lt;u.position.set(d*2.15,4.35,0);const g=new ee(Ft(.34,12,8),e.dark),v=new ee(k(.16,.16,.62),e.body);v.position.z=-.4;const p=new ee(k(.1,.1,.05),e.glow);p.position.z=-.73,u.add(g,v,p),s.turrets.push(u),r.push(u)}}const f=t.meshes(e,{castShadow:!1}).map(({mesh:d})=>d);return{staticMeshes:f,dynamic:s,weakpoints:a,extraMeshes:r,height:o,baseY:c,allMeshes:[...f,...r]}}function hg(i,e,t="#54f7d2"){const n=document.createElement("canvas");n.width=512,n.height=256;const s=n.getContext("2d");s.fillStyle="#050d10",s.fillRect(0,0,512,256),s.strokeStyle=t,s.lineWidth=5,s.strokeRect(14,14,484,228),s.globalAlpha=.12,s.fillStyle=t;for(let r=24;r<236;r+=12)s.fillRect(20,r,472,2);s.globalAlpha=1,s.textAlign="center",s.shadowColor=t,s.shadowBlur=26,s.fillStyle="#e9fffa",s.font='bold 68px "Barlow Condensed", sans-serif',s.fillText(i,256,122),s.shadowBlur=12,s.fillStyle=t,s.font='bold 30px "Share Tech Mono", monospace',s.fillText(e,256,180),s.shadowBlur=0,s.fillStyle=t,s.fillRect(60,206,392,3);const a=new la(n);return a.colorSpace=Dt,a.anisotropy=4,a}function dg(){const i=document.createElement("canvas");i.width=128,i.height=256;const e=i.getContext("2d");e.fillStyle="#070f13",e.fillRect(0,0,128,256);let t=999331;const n=()=>(t=t*16807%2147483647,(t-1)/2147483646);for(let a=6;a<250;a+=14)for(let r=6;r<122;r+=16){const o=n();o>.58?(e.fillStyle=o>.9?"#ffb35c":o>.78?"#b45cff":"#4ce0c4",e.globalAlpha=.35+n()*.55,e.fillRect(r,a,9,7)):(e.fillStyle="#12242a",e.globalAlpha=.8,e.fillRect(r,a,9,7))}e.globalAlpha=1;const s=new la(i);return s.colorSpace=Dt,s.wrapS=s.wrapT=ss,s}function ug(){const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");e.fillStyle="#0c181b",e.fillRect(0,0,256,256),e.strokeStyle="#1c3a37",e.lineWidth=3,e.strokeRect(6,6,244,244),e.strokeStyle="#142b2a",e.lineWidth=1;for(let n=1;n<4;n++)e.beginPath(),e.moveTo(n*64,8),e.lineTo(n*64,248),e.stroke(),e.beginPath(),e.moveTo(8,n*64),e.lineTo(248,n*64),e.stroke();e.fillStyle="#2a5b52";for(const[n,s]of[[16,16],[240,16],[16,240],[240,240]])e.beginPath(),e.arc(n,s,5,0,Math.PI*2),e.fill();e.globalAlpha=.08,e.fillStyle="#7fd8c4";for(let n=0;n<220;n++){const s=n*71%256,a=n*137%256;e.fillRect(s,a,2,2)}e.globalAlpha=1;const t=new la(i);return t.colorSpace=Dt,t.wrapS=t.wrapT=ss,t.repeat.set(18,18),t.anisotropy=8,t}function fg(){const i=document.createElement("canvas");i.width=16,i.height=256;const e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,"rgba(4,10,14,0)"),t.addColorStop(.55,"rgba(15,64,64,0.32)"),t.addColorStop(.82,"rgba(40,150,135,0.42)"),t.addColorStop(1,"rgba(6,18,22,0.05)"),e.fillStyle=t,e.fillRect(0,0,16,256);const n=new la(i);return n.colorSpace=Dt,n}const et=(i,e,t)=>new mn(i,e,t),Ut=(i,e,t,n=10)=>new En(i,e,t,n),Nn=(i,e,t=6,n=24)=>new Bn(i,e,t,n),Za=(i,e,t=8)=>new ms(i,e,t),pg=(i,e=10,t=8)=>new Fi(i,e,t),Ja=(i,e)=>i+Math.random()*(e-i);function mg(i){const e=i.scene,t=new lt;e.add(t),i.world=t;const n=!!i.lowPower;e.background=new Ke(198667),e.fog=new oa(463640,30,128),e.add(new hu(9357774,264716,2.15));const s=new fu(11069154,2.25);s.position.set(-25,42,18),s.castShadow=!i.isTouch&&!n,s.shadow.mapSize.set(1024,1024),s.shadow.camera.left=-55,s.shadow.camera.right=55,s.shadow.camera.top=55,s.shadow.camera.bottom=-55,e.add(s);const a=new is(2424784,48,50,2);a.position.set(0,6,0),e.add(a);const r=new is(12666367,26,40,2);r.position.set(-30,6,-25),e.add(r);const o=new is(16754784,14,32,2);o.position.set(32,5,26),e.add(o);const c=new It({color:9414821,map:ug(),roughness:.72,metalness:.42}),l=new It({color:1385257,roughness:.46,metalness:.82}),h=new It({color:528404,roughness:.38,metalness:.9}),f=new It({color:3560015,roughness:.34,metalness:.88,emissive:730144,emissiveIntensity:.3}),d=new Je({color:5240272,toneMapped:!1}),u=new Je({color:1867120,toneMapped:!1}),g=new Je({color:10768870,toneMapped:!1}),v=new Je({color:16753226,toneMapped:!1}),p={darkMetal:l,blackMetal:h,accentMetal:f,cyanGlow:d,dimGlow:u,purpleGlow:g,amberGlow:v},m=new Fn,b=(X,T,de,ne,Q)=>m.add(X,T,de,ne,Q),S=new ee(new An(150,150),c);S.rotation.x=-Math.PI/2,S.receiveShadow=!0,t.add(S),i.groundMesh=S;const x=new gu(150,75,3121292,1454125);x.material.transparent=!0,x.material.opacity=.17,x.position.y=.014,t.add(x);for(let X=0;X<4;X++){const T=new ee(Nn(6+X*1.7,X%2?.035:.06,5,64),X%2?u:d);T.rotation.x=-Math.PI/2,T.position.y=.03,t.add(T)}for(let X=0;X<24;X++){const T=X/24*Math.PI*2;b("cyanGlow",et(.06,.012,.5),[Math.cos(T)*11.2,.035,Math.sin(T)*11.2],[0,-T,0])}for(let X=0;X<8;X++){const T=X/8*Math.PI*2;b("amberGlow",et(.22,.012,.9),[Math.cos(T)*7.6,.035,Math.sin(T)*7.6],[0,-T,0])}for(let X=0;X<4;X++){const T=Math.PI/4+X*Math.PI/2;for(let de=13;de<54;de+=4.2)b("dimGlow",et(.1,.012,2.4),[Math.cos(T)*de,.028,Math.sin(T)*de],[0,-T,0])}const P=new lt,_=new ee(Ut(4.6,5.2,.65,16),l);_.position.y=.32,_.receiveShadow=!0,P.add(_);const C=new Fn;C.add("accentMetal",Ut(4.15,4.15,.12,16),[0,.7,0]),C.add("cyanGlow",Nn(4.35,.09,6,48),[0,.77,0],[-Math.PI/2,0,0]);for(let X=0;X<16;X++){const T=X/16*Math.PI*2;C.add(X%2?"amberGlow":"blackMetal",et(.42,.02,.9),[Math.cos(T)*4.6,.67,Math.sin(T)*4.6],[0,-T,0])}const I=new ee(Ut(.65,.9,5.5,14),new It({color:1194548,emissive:1693101,emissiveIntensity:1.35,metalness:.7,roughness:.18}));I.position.y=3.1,P.add(I);const M=new ee(Ut(1.25,1.45,5.4,14),new Je({color:2818016,transparent:!0,opacity:.11,side:Ot,depthWrite:!1,toneMapped:!1,blending:rn}));M.position.y=3.1,P.add(M);const E=new ee(Ut(.22,.55,28,10),new Je({color:3538905,transparent:!0,opacity:.055,depthWrite:!1,toneMapped:!1,blending:rn}));E.position.y=17,P.add(E);const D=new ee(new pn(.75,0),new Je({color:10354672,toneMapped:!1}));D.position.y=6.6,P.add(D),i.animatedWorld.push({mesh:D,update:(X,T)=>{D.rotation.y+=X*.6,D.rotation.x+=X*.25,D.position.y=6.6+Math.sin(T*1.1)*.22}});for(let X=0;X<3;X++){const T=new ee(Nn(2.25+X*.48,.06,8,64),X===1?g:d);T.position.y=2.1+X*.92,T.rotation.x=Math.PI/2+(X-1)*.26,P.add(T),i.animatedWorld.push({mesh:T,speed:(X%2?-1:1)*(.18+X*.08),axis:"z"})}for(let X=0;X<6;X++){const T=X/6*Math.PI*2;C.add("darkMetal",et(.36,4.2,.36),[Math.cos(T)*3.4,2.2,Math.sin(T)*3.4],[Math.sin(T)*.2,0,Math.cos(T)*-.2]),C.add("accentMetal",et(.14,2.4,.14),[Math.cos(T)*2.55,1.35,Math.sin(T)*2.55],[-Math.sin(T)*.55,0,Math.cos(T)*.55]),C.add(X%2?"cyanGlow":"purpleGlow",et(.2,.42,.06),[Math.cos(T)*3.4,3.4,Math.sin(T)*3.4-.2],[0,-T,0])}C.add("accentMetal",Nn(3.5,.11,6,48),[0,4.35,0],[-Math.PI/2,0,0]),t.add(C.build(p)),t.add(P),i.obstacles.push({minX:-4.4,maxX:4.4,minZ:-4.4,maxZ:4.4}),i.worldColliders.push(_,I);const O=[[-12,-10,4,1.3,1.7],[12,10,4,1.3,1.7],[-14,14,1.4,5,2.1],[14,-14,1.4,5,2.1],[-28,1,5,1.4,1.4],[28,-1,5,1.4,1.4],[1,29,1.4,5,1.8],[-1,-29,1.4,5,1.8],[-30,-24,3,3,2.7],[30,24,3,3,2.7],[26,-29,4,2,1.5],[-26,29,4,2,1.5],[-8,35,2,2,2.4],[8,-35,2,2,2.4],[37,10,2,4,2.2],[-37,-10,2,4,2.2]],z=new Fn;O.forEach(([X,T,de,ne,Q],se)=>{const be=new lt,re=new ee(et(de,Q,ne),se%3===0?h:l);re.position.y=Q/2,re.castShadow=!n,re.receiveShadow=!0,be.add(re);const Te=new ee(et(de+.14,.12,ne+.14),f);Te.position.y=Q+.04,be.add(Te);for(const We of[.16,Q*.72,Q-.1])z.add(se%4===0?"purpleGlow":"dimGlow",et(de+.03,.045,ne+.03),[X,We,T]);z.add("accentMetal",et(de*.62,Q*.52,.06),[X,Q*.5,T-ne/2-.035]);for(let We=0;We<4;We++)z.add("blackMetal",et(de*.5,.035,.02),[X,Q*.34+We*Q*.1,T-ne/2-.075]);for(const We of[-1,1])z.add(se%4===0?"amberGlow":"cyanGlow",Ut(.05,.05,.03,6),[X+We*de*.4,Q*.5,T-ne/2-.07],[Math.PI/2,0,0]),z.add("accentMetal",et(.1,Q,.1),[X+We*(de/2-.05),Q/2,T-ne/2+.05]);z.add(se%3===0?"amberGlow":"cyanGlow",et(de*.2,.05,.02),[X,Q*.86,T-ne/2-.07]),be.position.set(X,0,T),t.add(be),i.obstacles.push({minX:X-de/2,maxX:X+de/2,minZ:T-ne/2,maxZ:T+ne/2}),i.worldColliders.push(re,Te)}),t.add(z.build(p));const j=[[-20,8],[20,-8],[-8,-20],[8,20],[-25,25],[25,-25],[16,16],[-16,-16]],$=new It({color:6965788,metalness:.7,roughness:.5,emissive:16742957,emissiveIntensity:.5}),Y=new It({color:1314826,metalness:.6,roughness:.6}),te=new Je({color:16757322,toneMapped:!1});j.forEach(([X,T])=>{const de=new lt,ne=$.clone(),Q=new ee(Ut(.62,.62,1.5,14),ne);Q.position.y=.75,Q.castShadow=!n;const se=new ee(Ut(.66,.62,.12,14),Y);se.position.y=1.5;const be=new ee(Ut(.64,.64,.3,14),Y);be.position.y=.78;const re=new ee(pg(.1,8,6),te);re.position.y=1.62,de.add(Q,se,be,re),de.position.set(X,0,T),t.add(de);const Te={minX:X-.62,maxX:X+.62,minZ:T-.62,maxZ:T+.62},We={group:de,mesh:Q,bodyMaterial:ne,health:60,maxHealth:60,position:de.position,dead:!1,flash:0,box:Te};Q.userData.barrel=We,i.barrels.push(We),i.barrelMeshes.push(Q),i.obstacles.push(Te),i.barrelBoxes.add(Te)});const W=new It({color:726297,metalness:.78,roughness:.48});[[0,-70,142,2],[0,70,142,2],[-70,0,2,142],[70,0,2,142]].forEach(([X,T,de,ne])=>{const Q=new ee(et(de,5,ne),W);Q.position.set(X,2.5,T),t.add(Q),i.worldColliders.push(Q);const se=new ee(et(de+.05,.09,ne+.05),u);se.position.set(X,4.25,T),t.add(se);const be=Math.floor(de>ne?de/6:ne/6);for(let re=0;re<be;re++){const Te=-70+re*(140/be);b("accentMetal",et((de>ne,.28),4.2,de>ne?.3:.28),[de>ne?Te:X,2.2,de>ne?T:Te])}});const pe=[];for(let X=0;X<12;X++){const T=X/12*Math.PI*2;pe.push([Math.cos(T)*45,Math.sin(T)*45,T])}pe.forEach(([X,T,de],ne)=>{b("darkMetal",Ut(.16,.24,6.4,8),[X,3.2,T]),b("accentMetal",Ut(.36,.36,.22,8),[X,.16,T]),b("accentMetal",et(.5,.18,.5),[X,6.45,T]),b(ne%3===0?"purpleGlow":"cyanGlow",et(.36,.5,.36),[X,6.05,T]),b("dimGlow",Nn(1.1,.035,5,22),[X,.04,T],[-Math.PI/2,0,0]),b("amberGlow",et(.1,.1,.06),[X,4.6,T],[0,-de,0]);for(const Q of[-1,1])b("accentMetal",et(.09,1.6,.09),[X+Q*.38,1,T],[0,0,Q*.42])});for(let X=0;X<6;X++){const T=X/6*Math.PI*2+.35,de=Math.cos(T)*33,ne=Math.sin(T)*33,Q=7.5+X%2*2.4;b("darkMetal",Ut(3.1,2.7,.45,8),[de,Q,ne]),b("accentMetal",Ut(3.3,3.3,.1,8),[de,Q+.26,ne]),b(X%2?"purpleGlow":"cyanGlow",Nn(3,.055,5,28),[de,Q-.2,ne],[-Math.PI/2,0,0]);for(let be=0;be<8;be++){const re=be/8*Math.PI*2;b("dimGlow",et(.08,.02,.6),[de+Math.cos(re)*2.5,Q+.32,ne+Math.sin(re)*2.5],[0,-re,0])}const se=new ee(Za(2.8,7,10),new Je({color:X%2?10768870:3532996,transparent:!0,opacity:.045,depthWrite:!1,side:Ot,toneMapped:!1,blending:rn}));se.position.set(de,Q-3.8,ne),se.rotation.x=Math.PI,t.add(se)}for(let X=0;X<4;X++){const T=X<2?-1:1,de=X%2?-58:58,ne=[];for(let be=0;be<=12;be++){const re=be/12;ne.push(new A(-52+re*104,4.2+Math.sin(re*Math.PI*2+X)*.8,de+T*Math.sin(re*Math.PI)*3))}const Q=new kc(ne),se=new ee(new uo(Q,48,.16,7,!1),X%2?f:l);t.add(se);for(let be=0;be<=6;be++){const re=Q.getPoint(be/6);b("accentMetal",et(.12,Math.max(.4,re.y-.2),.12),[re.x,re.y/2,re.z])}}const ge=new Fn,Re=new Fn;let Xe=7147;const tt=()=>(Xe=Xe*16807%2147483647,(Xe-1)/2147483646);for(let X=0;X<78;X++){const T=tt()*Math.PI*2,de=80+tt()*60,ne=5+tt()*10,Q=5+tt()*10,se=14+tt()*66,be=Math.cos(T)*de,re=Math.sin(T)*de;ge.add("body",et(ne,se,Q),[be,se/2-1,re]),ge.add("windows",et(ne+.06,se*.86,Q+.06),[be,se/2-1,re]),ge.add("cap",et(ne+.4,.22,Q+.4),[be,se-.8,re]),X%2===0&&Re.add("glow",et(ne+.1,.16+tt()*.16,Q+.1),[be,se*(.35+tt()*.45),re]),X%5===0&&ge.add("antenna",Ut(.07,.07,9,5),[be,se+3.5,re]),X%6===0&&ge.add("spire",Za(.5,6,5),[be,se+2,re])}const mt={body:new It({color:1320492,roughness:.78,metalness:.48}),windows:new Je({color:10475728,map:dg(),toneMapped:!1}),cap:l,antenna:u,spire:g,glow:u};t.add(ge.build(mt)),t.add(Re.build({glow:g})),[["NEXUS","SECTOR 07","#54f7d2",-58,10,-20,.6],["NX-07","TACTICAL LINK","#7de8ff",58,12,18,-.6],["霓虹余烬","NEON ASHES","#ff9a55",-20,14,-60,0],["WARDEN","APEX SIGNAL","#ff5c62",22,16,60,Math.PI],["零界突击","STRIKE PROTOCOL","#b06bff",-62,9,26,1.15],["SYS.ONLINE","DEFENSE GRID","#54f7d2",62,10,-30,-1.15]].forEach(([X,T,de,ne,Q,se,be])=>{const re=hg(X,T,de),Te=new ee(new An(9.6,4.8),new Je({map:re,side:Ot,toneMapped:!1}));Te.position.set(ne,Q,se),Te.rotation.y=be,t.add(Te);const We=new ee(et(10,5.2,.16),l);We.position.set(ne,Q,se),We.rotation.y=be,We.translateZ(-.12),t.add(We);const rt=new ee(Ut(.12,.16,Q-2,8),l);rt.position.set(ne,(Q-2)/2,se),t.add(rt)});const Z=new Je({map:fg(),transparent:!0,opacity:.75,side:Ot,depthWrite:!1,toneMapped:!1});[[0,-145,0],[-145,0,Math.PI/2],[0,145,Math.PI],[145,0,-Math.PI/2]].forEach(([X,T,de])=>{const ne=new ee(new An(300,42),Z);ne.position.set(X,19,T),ne.rotation.y=de,t.add(ne)}),t.add(m.build(p)),i.spawnPoints=[new A(-48,0,-48),new A(48,0,-48),new A(-48,0,48),new A(48,0,48),new A(0,0,-54),new A(0,0,54),new A(-54,0,0),new A(54,0,0)],i.spawnPoints.forEach((X,T)=>{const de=new lt,ne=new ee(Nn(2.15,.1,8,40),T%2?g:d);ne.position.y=2.3,de.add(ne);const Q=new ee(Nn(1.85,.035,6,36),u);Q.position.y=2.3,de.add(Q);const se=new Fn;for(const be of[-1,1])se.add("darkMetal",et(.26,4.8,.4),[be*2.15,2.2,0]),se.add(T%2?"purpleGlow":"cyanGlow",et(.1,1.2,.1),[be*2.15,2.5,-.24]),se.add("accentMetal",et(.6,.2,.6),[be*2.15,.1,0]);se.add("accentMetal",et(4.6,.3,.45),[0,4.6,0]),de.add(se.build(p)),de.position.copy(X),de.lookAt(0,2,0),t.add(de),i.animatedWorld.push({mesh:Q,speed:-.22,axis:"z"}),i.animatedWorld.push({mesh:ne,speed:T%2?-.3:.3,axis:"z"})});for(let X=0;X<2;X++){const T=new lt,de=new ee(et(5.5,.8,1.6),l),ne=new ee(Za(.85,1.8,6),f);ne.rotation.z=-Math.PI/2,ne.position.x=3.4;const Q=new ee(et(1.5,.16,5.4),f);for(const Te of[-1,1]){const We=new ee(Ut(.32,.32,1.1,8),l);We.rotation.x=Math.PI/2,We.position.set(-1.6,-.1,Te*2.2);const rt=new ee(et(.1,.1,.1),g);rt.position.set(-1.6,-.1,Te*2.8),T.add(We,rt)}const se=new ee(et(4.6,.06,.1),d);se.position.set(0,.44,0),T.add(de,ne,Q,se),T.scale.setScalar(1.2),t.add(T);const be=62+X*12,re=X*Math.PI;i.animatedWorld.push({mesh:T,update:(Te,We)=>{const rt=We*.06+re;T.position.set(Math.cos(rt)*be,24+Math.sin(We*.5+re)*1.5,Math.sin(rt)*be),T.rotation.y=-rt+Math.PI/2}})}const Me=n?260:i.isTouch?380:900,Oe=new Float32Array(Me*3);for(let X=0;X<Me;X++)Oe[X*3]=Ja(-75,75),Oe[X*3+1]=Ja(.2,28),Oe[X*3+2]=Ja(-75,75);const Ae=new wt;Ae.setAttribute("position",new jt(Oe,3));const Ze=new qd(Ae,new Pc({color:7653818,size:n?.055:.045,transparent:!0,opacity:.5,depthWrite:!1}));t.add(Ze),i.dust=Ze}const Wc="nexus-settings-v1",li=Object.freeze({language:"zh-CN",mouseSensitivity:1,touchSensitivity:1,fireLook:!0,fireLookSensitivity:.85,invertY:!1,aimAssist:100,volume:100,feedback:100,showFps:!1,feelV2:!0,feelVisualRecoil:100,feelControlRecoil:100,feelMuzzle:100,feelRecoilRecover:100,feedbackV2:!0,audioV2:!0,audioCueIntensity:100,rogueliteV2:!1,economyV2:!1,affixV2:!1,adaptiveResolution:!1,enemyV2:!0}),gg={mouseSensitivity:[.3,2.5],touchSensitivity:[.3,2.5],fireLookSensitivity:[.3,1.6],aimAssist:[0,150],volume:[0,100],feedback:[0,150],feelVisualRecoil:[0,200],feelControlRecoil:[0,200],feelMuzzle:[0,200],feelRecoilRecover:[25,300],audioCueIntensity:[0,150]};function Xc(i,e){const t=li[i];if(typeof t=="boolean")return typeof e=="boolean"?e:t;if(typeof t=="string")return i==="language"&&(e==="zh-CN"||e==="en")?e:t;const n=Number(e);if(!Number.isFinite(n))return t;const[s,a]=gg[i]||[0,150];return Math.min(a,Math.max(s,n))}function vg(){let i={};try{i=JSON.parse(localStorage.getItem(Wc)||"{}")||{}}catch{}const e={};for(const t of Object.keys(li))e[t]=Object.prototype.hasOwnProperty.call(i,t)?Xc(t,i[t]):li[t];return e}const Ne=vg();function qc(){try{localStorage.setItem(Wc,JSON.stringify(Ne))}catch{}}function $c(i,e){i in li&&(Ne[i]=Xc(i,e),qc())}function Yc(){for(const i of Object.keys(li))Ne[i]=li[i];qc()}function Ol(){return Ne.aimAssist/100}function _g(){return Ne.feedback/100}const Bl={AR:["precision","sustain"],SG:["burst","control"],RAIL:["precision","element"],SMG:["mobility","burst"],LMG:["sustain","control"],PISTOL:["precision","mobility"]},Qa=[{id:"law-weakpoint",text:"弱点协议：弱点命中额外 +12% 能量获取",rewardTag:"precision",effect:{energyGainMul:1.12}},{id:"law-chain",text:"连锁协议：连续命中 6 次后脉冲 +1 跳",rewardTag:"element",effect:{chainBonus:1}},{id:"law-aegis",text:"护盾协议：格挡窗口内受击 -15% 伤害",rewardTag:"survival",effect:{blockDamageMul:.85}},{id:"law-blitz",text:"机动协议：冲刺冷却 -20%",rewardTag:"mobility",effect:{dashCdMul:.8}},{id:"law-overextend",text:"压制协议：满弹匣时移速 +6%",rewardTag:"burst",effect:{fullMagSpeedMul:1.06}}],ji=[{id:"burstFire",label:"点射核心",tags:["burst"],weight:1,desc:"全自动 → 3 连点射（节奏化）",modify:i=>{i.auto=!1,i.burst=3}},{id:"heavyFirst",label:"首发重力",tags:["precision"],weight:.9,desc:"首发 ×1.8 伤害，但弹匣 −40%",modify:i=>{i.firstShotMul=1.8,i.magMul*=.6}},{id:"quickCycle",label:"快循环",tags:["mobility"],weight:1,desc:"换弹 ×0.7，但 spread ×1.2",modify:i=>{i.reloadMul*=.7,i.spreadMul*=1.2}},{id:"steady",label:"稳流",tags:["sustain"],weight:1,desc:"持续命中时后坐恢复 ×1.25",modify:i=>{i.recoilRecoverMul*=1.25}},{id:"cryoRound",label:"寒霜弹",tags:["element"],weight:.8,desc:"命中附加 0.4s 减速（节奏型控制）",modify:i=>{i.frostOnHit=!0,i.frostDur=.4}}],yg=[{id:"resonance-3",tier:1,threshold:3,effect:{pickupRadiusAdd:.3},name:"三阶共鸣",desc:"任意标签达 3 层：拾取范围 +0.3"},{id:"resonance-5",tier:2,threshold:5,effect:{energyMaxAdd:25},name:"五阶共鸣",desc:"任意标签达 5 层：超载能量上限 +25"},{id:"resonance-7",tier:3,threshold:7,effect:{reloadMul:.92},name:"七阶共鸣",desc:"任意标签达 7 层：换弹 ×0.92（全局）"}],Ws={skipCredit:40,optionBonusPerSkip:1,optionCap:4},zl={preLockTag:{id:"preLockTag",desc:"开局锁定 1 个标签",default:!1},fourChooseOne:{id:"fourChooseOne",desc:"三选一变为四选一",default:!1},freeReroll:{id:"freeReroll",desc:"每局免费刷新 1 次",default:!1}},Kc=["pickupRadiusAdd","energyMaxAdd","chainBonus"],jc=["reloadMul","energyGainMul","blockDamageMul","dashCdMul","fullMagSpeedMul"];function Yr(){const i={};for(const e of Kc)i[e]=0;for(const e of jc)i[e]=1;return i}function Hl(i,e){if(!e)return i;for(const t of Kc)typeof e[t]=="number"&&(i[t]+=e[t]);for(const t of jc)typeof e[t]=="number"&&(i[t]*=e[t]);return i}function xg(i){const e={};if(!i)return e;for(const t of i)if(t)for(const n of t)e[n]=(e[n]||0)+1;return e}function Mg(i){return Bl[i]?Bl[i].slice():[]}function bg(i){const e=ji.find(t=>t.id===i);return e?e.tags.slice():[]}function Sg(i){const e=Object.values(i||{});return e.length?Math.max(...e):0}function wg(i,e){return(i&&i[e]||0)>0}function Eg(i=Math.random){const e=ji.reduce((n,s)=>n+(s.weight||0),0);if(e<=0)return null;let t=i()*e;for(const n of ji)if(t-=n.weight||0,t<=0)return n;return ji[ji.length-1]}function Tg(i=Math.random){return Qa.length?Qa[Math.floor(i()*Qa.length)]:null}function Ag(i,e=null){const t=Yr();for(const n of yg)Sg(i)>=n.threshold&&Hl(t,n.effect);return e&&wg(i,e.rewardTag)&&Hl(t,e.effect),t}const Zc={volatile:{id:"volatile",name:"易碎装甲",short:"V",color:16735330,desc:"仅暴击可击穿护甲，普通命中仅造成 35% 伤害",nonCritMult:.35},aegis:{id:"aegis",name:"周期护盾",short:"A",color:5810943,desc:"周期展开护盾，护盾存续时吸收全部伤害，需抓窗口强攻",cycle:6,up:2.6,down:3.4,shieldHp:160},link:{id:"link",name:"医护链接",short:"L",color:10317055,desc:"附近存在维生单位时减伤 45%，清除医护以断链",linkRange:14,mult:.55}},Vl=Object.keys(Zc);function Cg(i,e=Math.random){const t=Vl[Math.floor(e()*Vl.length)],n=Zc[t];return i.affix=t,i.affixDef=n,i.affixColor=n.color,t==="aegis"?(i.aegisPhase="down",i.aegisTimer=n.cycle*.5,i.shieldHp=0,i.shieldActive=!1):t==="link"&&(i.linkActive=!1),t}function Rg(i,e,t={}){const n=i.affixDef;if(!n)return e;if(n.id==="volatile")return t.critical||t.critRoll?e:e*n.nonCritMult;if(n.id==="aegis"){if(i.shieldActive&&i.shieldHp>0){const s=Math.min(i.shieldHp,e);return i.shieldHp-=s,e-s}return e}return n.id==="link"&&i.linkActive?e*n.mult:e}function Pg(i,e,t){const n=i.affixDef;n&&(n.id==="aegis"?(i.aegisTimer-=e,i.aegisPhase==="down"&&i.aegisTimer<=0?(i.aegisPhase="up",i.shieldActive=!0,i.shieldHp=n.shieldHp,i.aegisTimer=n.up):i.aegisPhase==="up"&&i.aegisTimer<=0&&(i.aegisPhase="down",i.shieldActive=!1,i.aegisTimer=n.down)):n.id==="link"&&(i.linkActive=t.enemies.some(s=>s!==i&&!s.dead&&s.type==="medic"&&s.group.position.distanceTo(i.group.position)<n.linkRange)))}const mo={swarm:{id:"swarm",name:"蜂群",desc:"高速单位成群突进，优先清群",pool:["runner","phantom","falcon"],counters:"control"},fortress:{id:"fortress",name:"要塞",desc:"炮台 + 维生固守，点杀核心",pool:["turret","medic","tank"],counters:"mobility"},blitz:{id:"blitz",name:"突袭",desc:"高速走位突击，保持距离",pool:["falcon","phantom","bomber"],counters:"survival"},armored:{id:"armored",name:"重甲",desc:"重甲护卫缓步推进",pool:["tank","turret","bomber"],counters:"precision"},mixed:{id:"mixed",name:"混编",desc:"均衡编组，无显著弱点",pool:["runner","drone","phantom","tank","turret","medic","bomber","falcon"],counters:null}},Lg=Object.keys(mo);function Ig(i){const e=Lg,t=typeof i.getBuildTags=="function"?i.getBuildTags():[],n=e.map(r=>{if(!t||!t.length)return 1;const o=mo[r].counters;return o?1+t.filter(l=>l===o).length*1.6:1.25}),s=n.reduce((r,o)=>r+o,0);let a=Math.random()*s;for(let r=0;r<e.length;r++)if(a-=n[r],a<=0)return e[r];return"mixed"}function Dg(i,e,t,n=Math.random){const s=mo[i],a=[];for(let r=0;r<t;r++){const o=[];for(const c of e)o.push(c),s.pool.includes(c)&&o.push(c);a.push(o[Math.floor(n()*o.length)])}return a}const Jc="zh-CN",kg=[{id:"zh-CN",label:"中文",short:"中"},{id:"en",label:"ENGLISH",short:"EN"}],Kr={"nav.briefing":"作战简报","nav.armory":"武器库","nav.controls":"操作指南","nav.career":"生涯档案","top.serverStatus":"本地作战系统在线","top.settings":"系统设置","top.audio":"切换音效","hero.eyebrow.prefix":"NX-07","hero.eyebrow.mid":"神经链接已建立","hero.version":"V2.1.0 正式版","hero.title.line1":"零界","hero.title.line2":"突击","hero.title.dot":".","hero.desc":'城市防线已经失守。接入战术外骨骼，深入数据废墟，<br class="desktop-only" />18 把武器、战后补给站与章节战役，在合围完成前撕开最后一道缺口。',"mode.campaign.name":"核心行动","mode.campaign.desc":"按难度 10–25 波 · 最终首领","mode.endless.name":"无尽裂隙","mode.endless.desc":"持续增压 · 挑战极限","mode.gauntlet.name":"限时歼灭","mode.gauntlet.desc":"击杀续时 · 节奏拉满","loadout.label":"起始武器","startweapon.px1":"PX-1","startweapon.px1.desc":"手枪 · 高暴击","startweapon.vx9":"VX-9","startweapon.vx9.desc":"步枪 · 均衡","startweapon.sr2":"SR-2","startweapon.sr2.desc":"狙击 · 高伤","difficulty.label":"威胁校准","difficulty.recruit":"新兵","difficulty.recruit.desc":"10 波 · 轻松上手","difficulty.standard":"标准","difficulty.standard.desc":"15 波 · 推荐体验","difficulty.nightmare":"噩梦","difficulty.nightmare.desc":"20 波 · 高压挑战","difficulty.apex":"极限","difficulty.apex.desc":"25 波 · 通关解锁","device.label":"设备适配","device.auto":"自动","device.auto.desc":"智能识别","device.desktop":"键鼠","device.desktop.desc":"电脑","device.mobile":"触屏","device.mobile.desc":"手机","device.board":"白板大屏","device.board.desc":"希沃 / 教学一体机","device.badge.desktop":"设备 / 电脑","device.badge.mobile":"设备 / 手机","device.badge.board":"设备 / 希沃白板","action.start":"开始行动","action.enter":"ENTER","action.training":"模拟训练","action.resume":"继续行动","action.esc":"ESC","action.restart":"重新开始","action.quit":"撤离至主菜单","quick.move":"移动","quick.aim":"瞄准","quick.fire":"射击","quick.overdrive":"核心超载","mission.area":"当前作战区域","mission.sector":"战区 07","mission.sectorCode":"N-35","mission.lockdown":"封锁区","mission.unknown":"信号未知","mission.opLabel":"行动代号","mission.opName":"霓虹余烬","mission.opSub":"余烬行动","mission.threat":"威胁等级","mission.threatVal":"极高 / 05","mission.timeLabel":"作战时间","mission.timeVal":"夜间 02:17","mission.objectiveLabel":"主要目标","mission.objective":"清除区域内所有合成体单位<br />摧毁「守望者」核心","mission.scan":"区域扫描完成","mission.coord":"35.6895° N","footer.record":"个人最佳纪录","footer.pts":"积分","footer.build":"BUILD 2.1.0","footer.webgl":"WEBGL // 在线","footer.bestWave":"最高波次 00","footer.device":"设备 / 自动","footer.standby":"系统待命","hud.unitTag":"NX","hud.unitRole":"作战单位","hud.unitName":"幽灵 // 07","hud.hp":"生命","hud.shield":"护盾","hud.wave":"波次","hud.scoreLabel":"作战积分","hud.combo":"× 1.0","hud.credits":"0 信用","hud.bossName":"守望者 // 首领","hud.bossTag":"首领单位","hud.objectiveLabel":"当前目标","hud.objectiveTitle":"清除区域内敌人","hud.objectiveSub":"保持移动，注意侧翼","hud.comboLabel":"连击","hud.weaponClass":"突击步枪 // 自动","hud.reloadHint":"按 R 装填弹药","hud.reloadHintIng":"正在装填…","hud.ability.dash":"相位冲刺","hud.ability.pulse":"电磁脉冲","hud.ability.ready":"就绪","hud.overdriveLabel":"核心超载","hud.overdriveReady":"就绪 · 按 F 释放","hud.overdrivePct":"充能 {pct}%","hud.overdriveActive":"超载 {sec}s","hud.boardBadge":"SEEWO 白板 // 课堂模式","hud.boardDemoManual":"手动操作","hud.boardDemoAuto":"课堂演示","hud.fps":"-- FPS","hud.enemyCount":"{n} 个敌对信号","hud.enemySafe":"区域暂时安全","hud.vendorNearby":"按 G 与流动商人交易 · 可购买武器与补给","hud.achievement":"成就解锁","hud.moveLabel":"移动","hud.fireLabel":"开火","hud.scope":"狙击镜倍率","hud.jump":"跳跃","hud.slide":"滑铲","hud.aim":"精确瞄准","action.pause":"暂停","modal.close":"关闭","hud.gauntletTimer":"剩余 {sec}s · 击杀续时","cheat.eyebrow":"越界协议 / OVERBOUND","cheat.title":"作弊码清单","cheat.lead":"单机训练用外挂。游戏中直接敲字母触发（大小写均可），或按 <kbd>`</kbd> / ↑↑↓↓←→←→BA 打开本清单。","cheat.disclaimer":"⚠ 越界协议声明：启用外挂将影响正常游戏体验，本局成绩与成就不计入个人最佳纪录。","cheat.lockon":"锁头 // 按距离近→远选靶，统一瞄头线，跳过墙后目标","cheat.autofire":"自动射击 // 锁定目标后持续开火（含半自动武器）","cheat.godmode":"无敌 // 免疫一切伤害","cheat.infinity":"无限弹药 // 不消耗、不换弹","cheat.xray":"透视 // 仅开启时敌人才穿墙显示，关闭即恢复遮挡","cheat.timeslip":"子弹时间 // 敌人弹体减速 60%","cheat.purge":"清场 // 秒杀当前全部敌人","cheat.arsenal":"军械 // 解锁全部 15 把武器","cheat.recharge":"回满 // 生命/护盾/能量/弹药全满","cheat.overbound":"协议全开 // 一键开启以上全部外挂","cheat.standdown":"解除 // 关闭全部外挂","cheat.help":"再次展开本清单","cheat.btnHint":"手机 / 鼠标可直接点按下方按钮开启外挂（无需键盘）","cheat.close":"关闭清单","cheat.foot":"提示：再次输入同一密语可关闭对应外挂；OVERBOUND / STANDDOWN 为总开关。","pause.eyebrow":"战术链接 // 已冻结","pause.title":"行动暂停","pause.desc":"神经链接保持中，战场时间已冻结。","pause.settings":"系统设置 · 灵敏度 / 辅助瞄准","pause.tip":"提示：冲刺期间可免疫所有伤害；能量满后按 F 释放超载","upgrade.eyebrow":"战力适配 // 可用","upgrade.title":"战后补给站","upgrade.desc":"波次清除。先领取一项免费基础强化，再进入补给商店采购，最后确认整备出击。","upgrade.stepFree":"① 免费强化","upgrade.stepShop":"② 补给商店","upgrade.freeSub":"免费基础强化 · 三选一 ","upgrade.freeNote":"不消耗信用点","upgrade.rerollFree":"刷新选项","upgrade.toShop":"前往补给商店","upgrade.shopHead":"NX 补给网络 // 货架","upgrade.rerollShop":"刷新货架","upgrade.deploy":"确认整备 · 出击","upgrade.hint":"阶段一：按 1—3 领取一项免费强化（可花钱刷新选项，但每波仅能领一次）· 阶段二：可锁定货架项、刷新后保留 · 按 Enter 出击","upgrade.pick":"领取 ↗","upgrade.done":"已领取 ✓","shop.eyebrow":"流动补给 // FLOW SUPPLY","shop.title":"战场商人","shop.lead":"流动补给站。信用点可购买武器与补给，交易完成后返回战场。","shop.creditsLabel":"当前信用点","shop.back":"返回战场","shop.activeSkill":"主动技能","shop.passiveSkill":"被动技能","shop.supply":"战场补给","shop.weaponCat":"武器","shop.lock":"锁定","shop.unlock":"解锁","shop.sold":"已购入","shop.refreshCost":"刷新货架 · {cost} 信用","shop.rerollFreeCost":"刷新选项 · {cost} 信用","end.eyebrow":"信号中断 // 行动失败","end.title":"连接中断","end.desc":"你的作战信号已消失，但裂隙仍在扩张。","end.score":"最终积分","end.wave":"抵达波次","end.kills":"消灭单位","end.accuracy":"命中率","end.newRecord":"新纪录 // NEW RECORD","end.retry":"再次出击","end.quit":"返回主菜单","end.careerPrefix":"生涯累计 // 出击 {runs} 次 · 击毁 {kills} · 通关 {wins} · 徽章 {badges} · {difficulty}难度",rotate:"旋转设备以获得更佳作战体验","modal.briefing.eyebrow":"行动代号 // 霓虹余烬","modal.briefing.title":"作战简报","modal.briefing.lead":"02:17，第七区战术网络遭到不明机械军团入侵。你是最后一名仍可链接的「幽灵」作战员。以下为作战流程。","modal.briefing.01h":"自定装备","modal.briefing.01p":"开局从手枪 / 步枪 / 狙击三选一，武器库共 15 把，按 1–6 切换已持有武器。","modal.briefing.02h":"战后补给","modal.briefing.02p":"首波结束即开放补给站：用信用点购买武器与补给，再从肉鸽模块中三选一强化。","modal.briefing.03h":"战术任务","modal.briefing.03p":"每波随机任务与章节剧情推进；第 3 / 6 / 9 波出现流动商人，靠近按 G 交易。","modal.briefing.04h":"摧毁核心","modal.briefing.04p":"难度决定通关波数（10 / 15 / 20 / 25 波），最终波迎战守望者；通关后解锁极限难度与战场事件。","modal.briefing.intel":["红色敌人擅长突袭","紫色敌人远程攻击","橙色重装移动缓慢","青色幽影会相位隐形","黄色蜂群贴近后自毁","绿色单元会修复友军","琥珀炮台定点轰炸","青柠游隼高速俯冲","油桶可被引爆"],"modal.armory.eyebrow":"战术配装 // NX 系列","modal.armory.title":"武器库","modal.armory.lead":"六把武器均在行动中按波次自动解锁。按 1–6 或滚轮快速切换。","modal.armory.v1":"制式装备","modal.armory.v2":"V2.0 新增","modal.armory.unlockAt":"第 {n} 波解锁","modal.armory.initial":"初始装备","modal.controls.eyebrow":"神经接口 // 操作手册","modal.controls.title":"操作指南","modal.controls.mouseTitle":"键鼠操作","modal.controls.touchTitle":"触屏操作","modal.controls.fire":"按住连续射击 · 同指滑动可边打边转向","modal.controls.touchNote":"手机端自带轻度辅助瞄准；按住 FIRE 的那根手指直接滑动即可边开火边转向，左摇杆与右滑屏可多指同时操作。","modal.controls.v110h":"操作与设置","modal.controls.v110p":"首页右上角齿轮或暂停界面「系统设置」可调整 键鼠 / 触屏灵敏度、按住开火滑视角（含独立倍率）、Y 轴反转、辅助瞄准强度、主音量、打击反馈、帧率显示；所有改动即时生效并保存在本机。波次三选一新增「连击稳定器 / 相位电容 / 反冲装甲 / 弱点标定 / 战术记录仪」等低数值强化，连击达到 10 / 25 / 50 / 100 时会有里程碑播报。","modal.controls.diffNote":"首页「威胁校准」共四档：新兵 10 波、标准 15 波、噩梦 20 波，通关任意战役后解锁「极限」25 波。难度同时影响敌人强度、掉落率、积分倍率与通关波数。","modal.controls.boardH":"希沃白板 / 教学一体机","modal.controls.boardP":"首页「设备适配」选择「白板大屏」：左下角「移动」高对比圆形摇杆常显（含方向箭头与中心十字），右侧滑动转向，右下 开火 开火，底部技能排含跳跃 / 滑铲 / 冲刺 / 脉冲 / 超载 / 切枪 / 瞄准 / 演示。全部按钮 ≥64px，支持红外多点触控，弹药打空自动装填，无需键盘鼠标。点 演示 开启课堂演示（自动锁敌开火）； 瞄准 为精确瞄准。","modal.controls.overboundH":"越界协议 // OVERBOUND 作弊码","modal.controls.overboundP":"单机训练用外挂。游戏中直接敲字母触发（大小写均可）：LOCKON 锁头、AUTOFIRE 自动射击、GODMODE 无敌、INFINITY 无限弹药、XRAY 透视、TIMESLIP 子弹时间、PURGE 清场、ARSENAL 全武器、RECHARGE 回满、OVERBOUND 全开、STANDDOWN 全关。按 ` 或 ↑↑↓↓←→←→BA 展开作弊清单。","modal.career.eyebrow":"作战档案 // 档案库","modal.career.title":"生涯档案","modal.career.lead":"战绩仅保存在本机浏览器，不会上传。挑战噩梦难度，解锁全部战术徽章。","modal.career.runs":"出击次数","modal.career.kills":"累计击毁","modal.career.wins":"通关次数","modal.career.bestCombo":"最高连击","modal.career.badges":"战术徽章 · {n} / {total}","modal.settings.eyebrow":"系统配置 // 神经接口","modal.settings.title":"系统设置","modal.settings.lead":"所有调整<strong>即时生效</strong>并保存在本机。键鼠与触屏灵敏度分开记忆；游戏中按 <kbd>ESC</kbd> 暂停后也能随时打开本页微调手感。","modal.settings.grpAim":"⌖ 瞄准 / 视角","modal.settings.mouseSens":"键鼠灵敏度","modal.settings.mouseSensHint":"鼠标移动 → 视角转动速度","modal.settings.touchSens":"触屏灵敏度","modal.settings.touchSensHint":"右侧滑动 / 白板转向速度","modal.settings.fireLook":"按住开火键滑视角","modal.settings.fireLookHint":"手指按住开火时滑动也能转向，边打边瞄（主流 FPS 手感）","modal.settings.fireLookSens":"开火滑视角倍率","modal.settings.fireLookSensHint":"相对触屏灵敏度的倍率，建议略低","modal.settings.invertY":"纵向反转","modal.settings.invertYHint":"上下视角方向反转","modal.settings.grpAssist":"◎ 战斗辅助","modal.settings.aimAssist":"辅助瞄准强度","modal.settings.aimAssistHint":"0% 关闭 · 100% 标准 · 150% 增强","modal.settings.aimAssistNote":"触屏 / 白板自带轻度辅助瞄准；键鼠端需先在波次三选一领取「战术辅助瞄具」才生效，强化等级叠加在此之上。设为 0% 时全部关闭。仅影响吸附范围，<b>不增加任何伤害</b>。","modal.settings.feedback":"打击反馈强度","modal.settings.feedbackHint":"命中 / 爆炸时的镜头震动幅度，晕动敏感可下调","modal.settings.grpAV":"◈ 画面 / 声音","modal.settings.volume":"主音量","modal.settings.volumeHint":"音效总音量","modal.settings.cueIntensity":"音频提示强度","modal.settings.cueIntensityHint":"0% 静音提示 · 100% 标准 · 150% 增强","modal.settings.audioV2":"音频分层（V2.0）","modal.settings.audioV2Hint":"三段式枪声 + 敌人脚步差异化；关闭后回到 1.1.0 原音色","modal.settings.cueNote":"音频提示强度<b>只作用于脚步 / 命中 / 警告 / 拾取</b>；枪声与 UI 确认音保持原音量，避免削掉操作反馈。关闭「音频分层」即完整回滚到旧音色。","modal.settings.audioEnabled":"音效开关","modal.settings.audioEnabledHint":"关闭后完全静音","modal.settings.showFps":"显示帧率","modal.settings.showFpsHint":"在画面左侧显示实时 FPS，便于判断性能","modal.settings.language":"界面语言","modal.settings.languageHint":"中文 / 英文 · 立即切换全站文案","modal.settings.reset":"恢复默认","modal.settings.footer":"设置仅保存在本机浏览器 · 不会上传 · 改动立即生效","pause.reason.blur":"窗口失焦 · 已自动暂停","pause.reason.visibility":"页面隐藏 · 已自动暂停","pause.reason.pagehide":"页面离开 · 已自动暂停","pause.reason.close":"应用关闭前 · 已自动暂停","ann.connected.title":"神经链接建立","ann.connected.desc":"准备迎击第一波敌对单位 · {difficulty}难度","ann.connected.tag":"战术链接 // 已连接","ann.training.title":"模拟训练","ann.training.desc":"敌方伤害已关闭 · 熟悉你的武器 · {difficulty}难度","ann.training.tag":"战术链接 // 训练","ann.bossWarden.title":"守望者降临","ann.bossWarden.desc":"摧毁核心装甲 · 注意范围攻击与自毁单位","ann.bossWarden.tag":"警告 // 首领信号","ann.wave.title":"第 {wave} 波 · {tpl}","ann.wave.descFirst":"敌对信号接近 · 清除所有单位","ann.wave.descLater":"{desc}","ann.wave.tag":"敌对信号 // {tpl}","ann.waveLegacy.title":"第 {wave} 波","ann.waveLegacy.descFirst":"敌对信号接近 · 清除所有单位","ann.waveLegacy.descLater":"威胁等级上升 · 保持移动","ann.waveLegacy.tag":"敌对信号已侦测","ann.elite.title":"精英单位 // {name}","ann.elite.desc":"{desc}","ann.elite.tag":"精英 // {short}","ann.wardenPhase.title":"守望者 · P{phase} // {label}","ann.wardenPhase.desc":"{desc}","ann.wardenPhase.tag":"首领阶段","ann.reinforce.title":"核心过载","ann.reinforce.desc":"守望者召唤维生单元支援","ann.reinforce.tag":"警告 // 增援","ann.overdrive.title":"核心超载","ann.overdrive.desc":"射速与伤害大幅提升 · 弹药无限","ann.overdrive.tag":"超载 // 已激活","ann.combo.title":"{n} 连击","ann.combo.desc":"火力链条稳定 · 保持压制","ann.combo.tag":"连击链条","ann.skill.emp.title":"电磁过载","ann.skill.emp.desc":"范围冲击 · 伤害与瘫痪","ann.skill.emp.tag":"电磁 // 释放","ann.skill.nano.title":"纳米修复立场","ann.skill.nano.desc":"生命 +55 · 护盾 +40","ann.skill.nano.tag":"医疗 // 部署","ann.skill.med.title":"应急医疗舱","ann.skill.med.desc":"生命 +50 · 持续恢复","ann.skill.med.tag":"医疗 // 部署","ann.skill.ammo.title":"弹药空投","ann.skill.ammo.desc":"全武器弹药与备弹补满","ann.skill.ammo.tag":"补给 // 抵达","ann.skill.barrier.title":"力场护壁","ann.skill.barrier.desc":"3 秒无敌护盾立场","ann.skill.barrier.tag":"护盾 // 展开","ann.skill.time.title":"时间稀释","ann.skill.time.desc":"6 秒内敌人大幅减速","ann.skill.time.tag":"控场 // 激活","ann.skill.overload.title":"相位超载","ann.skill.overload.desc":"4 秒伤害翻倍 · 射速提升","ann.skill.overload.tag":"超载 // 激活","ann.skill.storm.title":"磁暴","ann.skill.storm.desc":"连锁电弧打击 8 个目标","ann.skill.storm.tag":"磁暴 // 触发","ann.skill.freeze.title":"绝对零度","ann.skill.freeze.desc":"极寒冲击 · 伤害并瘫痪 2 秒","ann.skill.freeze.tag":"极寒 // 释放","ann.deploy.title":"整备完成","ann.deploy.desc":"下一波即将到来","ann.deploy.tag":"出击 // 就绪","skill.emp.title":"电磁过载","skill.emp.desc":"范围冲击 · 敌人瘫痪","skill.emp.tag":"技能 // 电磁","skill.nano.title":"纳米修复立场","skill.nano.desc":"生命 +55 · 护盾 +40","skill.nano.tag":"技能 // 纳米","skill.med.title":"应急医疗舱","skill.med.desc":"立即 +50 · 4 秒持续恢复","skill.med.tag":"技能 // 医疗","skill.ammo.title":"弹药空投","skill.ammo.desc":"全武器弹药已补满","skill.ammo.tag":"技能 // 弹药","skill.barrier.title":"力场护壁","skill.barrier.desc":"3 秒无敌护盾","skill.barrier.tag":"技能 // 护壁","skill.time.title":"时间稀释","skill.time.desc":"敌人行动减缓 6 秒","skill.time.tag":"技能 // 稀释","skill.overload.title":"相位超载","skill.overload.desc":"伤害 ×2 · 射速 +50% · 4 秒","skill.overload.tag":"技能 // 超载","skill.storm.title":"磁暴","skill.storm.desc":"连锁电弧打击 8 个目标","skill.storm.tag":"技能 // 磁暴","tpl.swarm":"虫群","tpl.swarm.desc":"高速突袭编队 · 压制走位","tpl.fortress":"要塞","tpl.fortress.desc":"重装炮台编队 · 压制机动","tpl.blitz":"闪击","tpl.blitz.desc":"空袭自毁编队 · 压制续航","tpl.armored":"装甲","tpl.armored.desc":"重型破甲编队 · 压制精准","tpl.mixed":"合成","tpl.mixed.desc":"混合编队 · 无明确克制","mode.label.campaign":"核心行动","mode.label.endless":"无尽裂隙","mode.label.gauntlet":"限时歼灭","mode.label.training":"模拟训练","weapon.cat.pistol":"手枪","weapon.cat.rifle":"步枪","weapon.cat.sniper":"狙击","weapon.cat.special":"特殊","weapon.class.auto":"自动","weapon.class.pump":"泵动","weapon.class.semi":"半自动","weapon.class.chain":"链式","weapon.class.homing":"制导","weapon.class.cryo":"低温","weapon.class.sidearm":"副武器","weapon.class.dual":"双持","weapon.class.handcannon":"手炮","weapon.class.smg":"冲锋枪","weapon.class.heavy":"重枪","weapon.class.dmr":"精确射手","weapon.class.antimat":"反器材","weapon.class.railgun":"轨道炮","affix.volatile.name":"易碎装甲","affix.volatile.short":"易碎","affix.volatile.desc":"仅暴击可击穿 · 普通命中仅 35% 伤害","affix.aegis.name":"力场护盾","affix.aegis.short":"护盾","affix.aegis.desc":"周期展开 160 点护盾吸收伤害","affix.link.name":"链能链接","affix.link.short":"链能","affix.link.desc":"附近维生单元在 14m 内时承受 55% 伤害","elite.short.volatile":"易碎","elite.short.aegis":"护盾","elite.short.link":"链能","enemy.runner":"猎犬突击体","enemy.drone":"蜂群射手","enemy.tank":"重装碾压者","enemy.phantom":"相位幽影","enemy.falcon":"游隼突袭者","enemy.bomber":"自毁蜂群","enemy.medic":"维生单元","enemy.turret":"定点炮台","enemy.boss":"守望者核心","item.damage":"超载弹药","item.damage.desc":"所有武器伤害提高 22%。","item.firerate":"高速枪机","item.firerate.desc":"射击间隔缩短 15%，装填速度提高 10%。","item.health":"纳米修复","item.health.desc":"最大生命值提高 30，并立即恢复全部生命。","item.shield":"电容护盾","item.shield.desc":"最大护盾提高 25，护盾恢复速度提高 30%。","item.speed":"动力肌腱","item.speed.desc":"移动速度提高 12%，相位冲刺冷却缩短 20%。","item.magnet":"磁场牵引","item.magnet.desc":"拾取范围扩大 1 倍，补给效果提高 35%。","mission.first-blood":"首次接触","mission.combo-master":"连锁反应","mission.flawless":"无损作战","mission.crit-10":"精准打击","mission.overdrive":"核心超载","mission.defuser":"拆弹专家","mission.arc-chain":"雷霆万钧","mission.victory":"黎明已至","mission.nightmare":"噩梦终结","mission.hive":"蜂群覆盖","mission.medic-down":"断援","mission.barrel":"连环爆破","mission.frostbite":"冰封猎场","mission.falconer":"隼猎者","story.ch2":"第二章 // 铁潮","story.ch2.text":"机械军团开始成建制推进，前哨站接连失守，补给线被压缩到极限。","story.ch4":"第四章 // 深潜","story.ch4.text":"常规补给断绝，流动商人成了唯一的装备来源。","demo.on":"课堂演示模式已开启 · 自动锁定并开火","demo.off":"课堂演示模式已关闭","vendor.arrived":"流动商人已抵达 // 靠近按 G 交易","vendor.elite":"军需官已抵达 // 精英补给 · 靠近按 G 交易","vendor.airdrop":"补给空投 // +260 信用","vendor.discount":"工程师折扣 // 商店 8 折","achievement.unlock":"成就解锁","toast.weaponUnlocked":"武器已解锁 // {name} · 按 {key} 切换","toast.boardClass":"白板课堂模式 // 左下角「移动 / MOVE」圆形摇杆移动 · 右侧滑动瞄准 · 右下 FIRE 开火 · 可开启 AUTO 自动演示","pickup.health":"纳米修复 +{hp} HP","pickup.shield":"护盾能量 +{sh} SH","pickup.ammo":"备用弹药已补充","toast.offline":"离线作战 · 本地运行不受影响","toast.online":"网络已恢复 · 神经链接稳定","toast.scope":"狙击镜倍率 // {zoom}×","toast.missionDone":"战术任务完成 // {text} · +{reward} CR","toast.fieldEvent":"战场事件 // {text}","toast.vendorFar":"距离商人过远 // 靠近后按 G 交易","toast.firstClear":"基础战役通关 // 解锁「极限」难度 · 军需官 · 战场事件 · 隐藏内容","toast.campaignClear":"战役通关 // 进度已同步","event.airdrop":"补给空投 // +260 CR","event.intel":"情报官接入 // 本局任务奖励翻倍","event.discount":"工程师折扣 // 商店 8 折","event.elite":"精英信号 // 下一波额外增援","shop.mod":"武器附件","objective.done":"任务完成","objective.active":"战术任务","objective.reward":"奖励已发放 · +{reward} CR","objective.progress":"进度 {progress} / {target} · 奖励 {reward} CR","hud.creditsValue":"{n} 信用","controls.kbd.move":"移动","controls.kbd.look":"观察 / 瞄准","controls.kbd.fire":"射击 / 精确瞄准","controls.kbd.sprint":"疾跑（武器下沉）","controls.kbd.jump":"跳跃","controls.kbd.slide":"滑铲","controls.kbd.dash":"冲刺 / 电磁脉冲","controls.kbd.overdrive":"核心超载（能量满时）","controls.kbd.trade":"靠近 NPC 商人时交易","controls.kbd.reload":"装填 / 切换已持有武器","controls.kbd.pause":"暂停","controls.touch.overdrive":"核心超载","controls.touch.reload":"装填 / 切换武器","controls.v110.title":"1.1.0 正式版 · 操作与设置","unlock.cleared.title":"◆ 基础战役已通关","unlock.cleared.desc":"已解锁「极限」难度 · 军需官 · 战场事件 · 隐藏内容","unlock.locked.title":"◇ 战役进度","unlock.locked.desc":"通关 ≥ 10 波后解锁极限难度、军需官与战场事件","build.head":"当前作战配置","build.empty":"尚未安装战术模块","build.damage":"伤害","build.crit":"暴击","build.kills":"击毁","build.wave":"波次","armory.v1":"制式装备","armory.v2":"V1.0 新增","armory.v21":"V2.1 新增","armory.stat.line":"伤害 {damage}　·　射速 {rate}/s　·　弹匣 {mag}","armory.count":"{n} 把","banner.perfect.small":"PERFECT DODGE","banner.perfect.title":"极限闪避","banner.perfect.desc":"完美时机 · 时停反击窗口","killfeed.clear":"目标清除","settings.resetDone":"设置已恢复默认","end.victoryTitle":"黎明已至","end.defeatTitle":"连接中断","end.victoryDesc":"守望者核心已摧毁。第七区的天空，再次属于人类。","end.defeatDesc":"你的作战信号已消失，但裂隙仍在扩张。","story.log":"剧情 // STORY LOG","cheat.btn.lockon":"锁头","cheat.btn.autofire":"自动射击","cheat.btn.godmode":"无敌","cheat.btn.infinity":"无限弹药","cheat.btn.xray":"透视","cheat.btn.timeslip":"子弹时间","cheat.btn.purge":"清场","cheat.btn.arsenal":"全武器","cheat.btn.recharge":"回满","cheat.btn.overbound":"协议全开","cheat.btn.standdown":"解除全部"},Ng={"nav.briefing":"Briefing","nav.armory":"Armory","nav.controls":"Controls","nav.career":"Career","top.serverStatus":"Local Combat System Online","top.settings":"Settings","top.audio":"Toggle Audio","hero.eyebrow.prefix":"NX-07","hero.eyebrow.mid":"Neural Link Established","hero.version":"V2.1.0","hero.title.line1":"ZERO","hero.title.line2":"BOUNDARY","hero.title.dot":".","hero.desc":`The city's defenses have fallen. Jack into the tactical exoskeleton, plunge into the data ruins,<br class="desktop-only" />18 weapons, post-battle supply stations and chapter campaign — tear open the last breach before the encirclement closes.`,"mode.campaign.name":"Core Operation","mode.campaign.desc":"10–25 waves by difficulty · Final Boss","mode.endless.name":"Endless Rift","mode.endless.desc":"Relentless pressure · Push your limit","mode.gauntlet.name":"Time Hunt","mode.gauntlet.desc":"Kills extend the clock · Max tempo","loadout.label":"Starting Weapon","startweapon.px1":"PX-1","startweapon.px1.desc":"Pistol · High Crit","startweapon.vx9":"VX-9","startweapon.vx9.desc":"Rifle · Balanced","startweapon.sr2":"SR-2","startweapon.sr2.desc":"Sniper · High DMG","difficulty.label":"Threat Calibration","difficulty.recruit":"Recruit","difficulty.recruit.desc":"10 waves · Easy start","difficulty.standard":"Standard","difficulty.standard.desc":"15 waves · Recommended","difficulty.nightmare":"Nightmare","difficulty.nightmare.desc":"20 waves · High pressure","difficulty.apex":"Apex","difficulty.apex.desc":"25 waves · Unlock after clear","device.label":"Device","device.auto":"Auto","device.auto.desc":"Smart detect","device.desktop":"Keyboard","device.desktop.desc":"PC","device.mobile":"Touch","device.mobile.desc":"Phone","device.board":"Big Board","device.board.desc":"Seewo / IWB","device.badge.desktop":"DEVICE / DESKTOP","device.badge.mobile":"DEVICE / MOBILE","device.badge.board":"DEVICE / SEEWO BOARD","action.start":"Deploy","action.enter":"ENTER","action.training":"Training Sim","action.resume":"Resume","action.esc":"ESC","action.restart":"Restart","action.quit":"Abort to Menu","quick.move":"Move","quick.aim":"Aim","quick.fire":"Fire","quick.overdrive":"Overdrive","mission.area":"Current Zone","mission.sector":"SECTOR 07","mission.sectorCode":"N-35","mission.lockdown":"Lockdown","mission.unknown":"Signal Unknown","mission.opLabel":"OPERATION","mission.opName":"Neon Ashes","mission.opSub":"NEON ASHES","mission.threat":"Threat","mission.threatVal":"Extreme / 05","mission.timeLabel":"Op Time","mission.timeVal":"Night 02:17","mission.objectiveLabel":"Primary Objective","mission.objective":"Clear all synthetic units in the zone<br />Destroy the Warden Core","mission.objective2":"Destroy the Warden Core","mission.scan":"Area scan complete","mission.coord":"35.6895° N","footer.record":"Personal Best","footer.pts":"PTS","footer.build":"BUILD 2.1.0","footer.webgl":"WEBGL // ONLINE","footer.bestWave":"Best Wave 00","footer.device":"DEVICE / AUTO","footer.standby":"System Standing By","hud.unitTag":"NX","hud.unitRole":"Operator","hud.unitName":"Ghost // 07","hud.hp":"HP","hud.shield":"SH","hud.wave":"WAVE","hud.scoreLabel":"Score","hud.combo":"× 1.0","hud.credits":"0 CR","hud.bossName":"WARDEN // Boss","hud.bossTag":"Boss Unit","hud.objectiveLabel":"Objective","hud.objectiveTitle":"Clear enemies in zone","hud.objectiveSub":"Keep moving · watch flanks","hud.comboLabel":"Combo","hud.weaponClass":"Assault Rifle // AUTO","hud.reloadHint":"Press R to reload","hud.reloadHintIng":"Reloading…","hud.ability.dash":"Phase Dash","hud.ability.pulse":"EMP Pulse","hud.ability.ready":"Ready","hud.overdriveLabel":"Overdrive","hud.overdriveReady":"Ready · Press F","hud.overdrivePct":"Charge {pct}%","hud.overdriveActive":"OVER {sec}s","hud.boardBadge":"SEEWO BOARD // Class Mode","hud.boardDemoManual":"Manual","hud.boardDemoAuto":"Auto Demo","hud.fps":"-- FPS","hud.enemyCount":"{n} hostiles","hud.enemySafe":"Zone secure","hud.vendorNearby":"Press G to trade with the vendor","hud.achievement":"ACHIEVEMENT UNLOCKED","hud.moveLabel":"MOVE","hud.fireLabel":"FIRE","hud.scope":"Scope","hud.jump":"Jump","hud.slide":"Slide","hud.aim":"Precision Aim","action.pause":"Pause","modal.close":"Close","hud.gauntletTimer":"{sec}s left · kills extend","cheat.eyebrow":"OVERBOUND PROTOCOL","cheat.title":"Cheat Codes","cheat.lead":"Single-player training cheats. Type the letters in-game (case-insensitive), or press <kbd>`</kbd> / ↑↑↓↓←→←→BA to open this list.","cheat.disclaimer":"⚠ OVERBOUND notice: enabling cheats affects normal play; this run and its achievements do not count toward personal best.","cheat.lockon":"Lockon // nearest→farthest target, head-on, skip behind-wall","cheat.autofire":"Autofire // keeps firing locked target (incl. semi-auto)","cheat.godmode":"Godmode // immune to all damage","cheat.infinity":"Infinity // no ammo use, no reload","cheat.xray":"Xray // enemies x-ray only while on; walls restore when off","cheat.timeslip":"Timeslip // enemy projectiles -60% speed","cheat.purge":"Purge // instakill all current enemies","cheat.arsenal":"Arsenal // unlock all 15 weapons","cheat.recharge":"Recharge // full HP/shield/energy/ammo","cheat.overbound":"Overbound // enable all cheats above","cheat.standdown":"Standdown // disable all cheats","cheat.help":"Re-open this list","cheat.btnHint":"Phone / mouse can tap the buttons below to enable cheats (no keyboard needed)","cheat.close":"Close List","cheat.foot":"Tip: type the same phrase again to toggle it off; OVERBOUND / STANDDOWN are master switches.","pause.eyebrow":"TACTICAL LINK / SUSPENDED","pause.title":"Paused","pause.desc":"Neural link held; battlefield time frozen.","pause.settings":"Settings · Sensitivity / Aim Assist","pause.tip":"Tip: dashing grants damage immunity; press F at full energy to Overdrive","upgrade.eyebrow":"COMBAT ADAPTATION / AVAILABLE","upgrade.title":"Post-Battle Supply","upgrade.desc":"Wave cleared. Pick one free base upgrade, then visit the supply shop, then deploy.","upgrade.stepFree":"① Free Upgrade","upgrade.stepShop":"② Supply Shop","upgrade.freeSub":"Free base upgrade · Pick 1 of 3 ","upgrade.freeNote":"No credits spent","upgrade.rerollFree":"Reroll Options","upgrade.toShop":"Go to Supply Shop","upgrade.shopHead":"NX Supply Net // Shelf","upgrade.rerollShop":"Reroll Shelf","upgrade.deploy":"Confirm & Deploy","upgrade.hint":"Phase 1: press 1–3 to take one free upgrade (reroll costs credits, once per wave) · Phase 2: lock shelf items to keep on reroll · Enter to deploy","upgrade.pick":"Take ↗","upgrade.done":"Taken ✓","shop.eyebrow":"FIELD VENDOR // FLOW SUPPLY","shop.title":"Field Vendor","shop.lead":"Mobile supply post. Spend credits on weapons and supplies, then return to battle.","shop.creditsLabel":"Credits","shop.back":"Back to Battle","shop.activeSkill":"Active Skill","shop.passiveSkill":"Passive Skill","shop.supply":"Battle Supply","shop.weaponCat":"Weapon","shop.lock":"Lock","shop.unlock":"Unlock","shop.sold":"Purchased","shop.refreshCost":"Reroll Shelf · {cost} CR","shop.rerollFreeCost":"Reroll Options · {cost} CR","end.eyebrow":"SIGNAL LOST / OPERATION FAILED","end.title":"Connection Lost","end.desc":"Your combat signal has faded, but the rift keeps expanding.","end.score":"Final Score","end.wave":"Wave Reached","end.kills":"Units Killed","end.accuracy":"Accuracy","end.newRecord":"NEW PERSONAL RECORD","end.retry":"Deploy Again","end.quit":"Back to Menu","end.careerPrefix":"Career // {runs} deploys · {kills} kills · {wins} clears · {badges} badges · {difficulty}",rotate:"Rotate your device for a better experience","modal.briefing.eyebrow":"OPERATION / NEON ASHES","modal.briefing.title":"Briefing","modal.briefing.lead":'02:17, Sector 7 tactical net is invaded by an unknown machine legion. You are the last linkable "Ghost" operator. Flow below.',"modal.briefing.01h":"Custom Loadout","modal.briefing.01p":"Start by picking pistol / rifle / sniper; 15 weapons total, switch owned with 1–6.","modal.briefing.02h":"Post-Battle Supply","modal.briefing.02p":"Supply station opens after wave 1: buy weapons/supplies with credits, then pick 1 of 3 roguelite modules.","modal.briefing.03h":"Tactical Missions","modal.briefing.03p":"Random missions + story each wave; field vendors appear on waves 3/6/9, press G nearby to trade.","modal.briefing.04h":"Destroy the Core","modal.briefing.04p":"Difficulty sets clear wave count (10/15/20/25); final wave is the Warden. Clearing unlocks Apex + events.","modal.briefing.intel":["Red: rush attackers","Purple: ranged fire","Orange: slow heavy","Cyan: phase-cloak","Yellow: proximity self-destruct","Green: heals allies","Amber: fixed artillery","Lime: fast divers","Barrels are volatile"],"modal.armory.eyebrow":"TACTICAL LOADOUT / NX SERIES","modal.armory.title":"Armory","modal.armory.lead":"Six weapons auto-unlock by wave. Switch quickly with 1–6 or scroll.","modal.armory.v1":"Standard Issue","modal.armory.v2":"V2.0 New","modal.armory.unlockAt":"Unlocks wave {n}","modal.armory.initial":"Starting Gear","modal.controls.eyebrow":"NEURAL INTERFACE / MANUAL","modal.controls.title":"Controls","modal.controls.mouseTitle":"Keyboard & Mouse","modal.controls.touchTitle":"Touch","modal.controls.fire":"Hold to auto-fire · same finger can swipe to aim while firing","modal.controls.touchNote":"Touch/board get light aim-assist by default; swipe with the firing finger to aim mid-burst; left stick and right swipe support multi-touch.","modal.controls.v110h":"Controls & Settings","modal.controls.v110p":"Gear icon (top-right) or pause → Settings adjusts mouse/touch sensitivity, fire-look (with separate multiplier), Y-invert, aim-assist, master volume, hit feedback, FPS display; all instant & local. Wave 1-of-3 adds low-value modules (combo stabilizer / phase capacitor / recoil armor / weakpoint mark / tactical recorder); milestone banners at combo 10/25/50/100.","modal.controls.diffNote":"Threat Calibration has four tiers: Recruit 10, Standard 15, Nightmare 20; clearing any campaign unlocks Apex 25. Difficulty scales enemy strength, drop rate, score and clear waves.","modal.controls.boardH":"Seewo Board / IWB","modal.controls.boardP":"Home → Device → Big Board: high-contrast circular move stick (bottom-left, always on, with arrows + crosshair), right-swipe to turn, FIRE bottom-right, bottom skill bar has jump/slide/dash/pulse/overdrive/swap/aim/demo. All buttons ≥64px, IR multi-touch, auto-reload when empty, no keyboard. Tap AUTO for class demo (auto lock+fire); ◎ is precision aim.","modal.controls.overboundH":"OVERBOUND Cheat Codes","modal.controls.overboundP":"Single-player training cheats. Type in-game (case-insensitive): LOCKON, AUTOFIRE, GODMODE, INFINITY, XRAY, TIMESLIP, PURGE, ARSENAL, RECHARGE, OVERBOUND, STANDDOWN. Press ` or ↑↑↓↓←→←→BA to open the list.","modal.career.eyebrow":"OPERATIVE RECORD / ARCHIVE","modal.career.title":"Career","modal.career.lead":"Records are stored locally only, never uploaded. Beat Nightmare to unlock all tactical badges.","modal.career.runs":"Deploys","modal.career.kills":"Kills","modal.career.wins":"Clears","modal.career.bestCombo":"Best Combo","modal.career.badges":"Badges · {n} / {total}","modal.settings.eyebrow":"SYSTEM CONFIG / NEURAL INTERFACE","modal.settings.title":"Settings","modal.settings.lead":"All changes apply <strong>instantly</strong> and save locally. Mouse and touch sensitivity are remembered separately; open this page from pause (ESC) to fine-tune feel.","modal.settings.grpAim":"⌖ Aim / View","modal.settings.mouseSens":"Mouse Sensitivity","modal.settings.mouseSensHint":"Mouse move → view rotation speed","modal.settings.touchSens":"Touch Sensitivity","modal.settings.touchSensHint":"Right-swipe / board turn speed","modal.settings.fireLook":"Fire-Look on hold","modal.settings.fireLookHint":"Swipe while holding fire to aim — shoot and turn (mainstream FPS feel)","modal.settings.fireLookSens":"Fire-Look Multiplier","modal.settings.fireLookSensHint":"Relative to touch sensitivity; slightly lower advised","modal.settings.invertY":"Invert Y","modal.settings.invertYHint":"Reverse up/down view","modal.settings.grpAssist":"◎ Combat Assist","modal.settings.aimAssist":"Aim Assist","modal.settings.aimAssistHint":"0% off · 100% standard · 150% enhanced","modal.settings.aimAssistNote":'Touch/board get light aim-assist; mouse needs the "Tactical Aim Module" wave upgrade to engage, stacking on top. 0% disables all. Affects snap range only — <b>no damage bonus</b>.',"modal.settings.feedback":"Hit Feedback","modal.settings.feedbackHint":"Camera shake on hit/explosion; lower if motion-sensitive","modal.settings.grpAV":"◈ Video / Audio","modal.settings.volume":"Master Volume","modal.settings.volumeHint":"Overall SFX volume","modal.settings.cueIntensity":"Audio Cue Intensity","modal.settings.cueIntensityHint":"0% mute cues · 100% standard · 150% enhanced","modal.settings.audioV2":"Layered Audio (V2.0)","modal.settings.audioV2Hint":"3-stage gunshot + differentiated enemy steps; off = 1.1.0 tone","modal.settings.cueNote":"Cue intensity affects <b>only steps / hits / warnings / pickups</b>; gunshots and UI confirm stay at base volume. Turning off Layered Audio fully reverts to old tone.","modal.settings.audioEnabled":"Audio On/Off","modal.settings.audioEnabledHint":"Fully mute when off","modal.settings.showFps":"Show FPS","modal.settings.showFpsHint":"Live FPS on the left; helps gauge performance","modal.settings.language":"Interface Language","modal.settings.languageHint":"中文 / English · switches all text instantly","modal.settings.reset":"Reset Defaults","modal.settings.footer":"Settings are stored locally only · never uploaded · instant","pause.reason.blur":"Window blurred · auto-paused","pause.reason.visibility":"Page hidden · auto-paused","pause.reason.pagehide":"Page leaving · auto-paused","pause.reason.close":"Before close · auto-paused","ann.connected.title":"Neural Link Established","ann.connected.desc":"Ready for first hostile wave · {difficulty} difficulty","ann.connected.tag":"TACTICAL LINK / CONNECTED","ann.training.title":"Training Sim","ann.training.desc":"Enemy damage disabled · learn your weapons · {difficulty} difficulty","ann.training.tag":"TACTICAL LINK / TRAINING","ann.bossWarden.title":"Warden Descends","ann.bossWarden.desc":"Destroy the core armor · mind AoE and self-destruct units","ann.bossWarden.tag":"WARNING / APEX SIGNAL","ann.wave.title":"Wave {wave} · {tpl}","ann.wave.descFirst":"Hostile signals approaching · clear all units","ann.wave.descLater":"{desc}","ann.wave.tag":"HOSTILE // {tpl}","ann.waveLegacy.title":"Wave {wave}","ann.waveLegacy.descFirst":"Hostile signals approaching · clear all units","ann.waveLegacy.descLater":"Threat rising · keep moving","ann.waveLegacy.tag":"HOSTILE SIGNALS DETECTED","ann.elite.title":"Elite Unit // {name}","ann.elite.desc":"{desc}","ann.elite.tag":"ELITE // {short}","ann.wardenPhase.title":"Warden · P{phase} // {label}","ann.wardenPhase.desc":"{desc}","ann.wardenPhase.tag":"WARDEN PHASE","ann.reinforce.title":"Core Surge","ann.reinforce.desc":"Warden summons sustain units","ann.reinforce.tag":"WARNING / REINFORCEMENTS","ann.overdrive.title":"Overdrive","ann.overdrive.desc":"Fire rate & damage up · unlimited ammo","ann.overdrive.tag":"OVERDRIVE / ENGAGED","ann.combo.title":"{n} HIT COMBO","ann.combo.desc":"Fire chain stable · keep the pressure","ann.combo.tag":"COMBO CHAIN","ann.skill.emp.title":"EMP Overload","ann.skill.emp.desc":"AoE blast · damage & stun","ann.skill.emp.tag":"EMP / FIRED","ann.skill.nano.title":"Nano Repair Field","ann.skill.nano.desc":"+55 HP · +40 shield","ann.skill.nano.tag":"MEDIC / DEPLOYED","ann.skill.med.title":"Emergency Med-Bay","ann.skill.med.desc":"+50 HP · regen over time","ann.skill.med.tag":"MEDIC / DEPLOYED","ann.skill.ammo.title":"Ammo Drop","ann.skill.ammo.desc":"All ammo & reserve refilled","ann.skill.ammo.tag":"SUPPLY / ARRIVED","ann.skill.barrier.title":"Force Barrier","ann.skill.barrier.desc":"3s invulnerable barrier","ann.skill.barrier.tag":"SHIELD / ACTIVE","ann.skill.time.title":"Time Dilation","ann.skill.time.desc":"Enemies slowed for 6s","ann.skill.time.tag":"CONTROL / ACTIVE","ann.skill.overload.title":"Phase Overload","ann.skill.overload.desc":"4s: 2x dmg, +50% fire rate","ann.skill.overload.tag":"OVERLOAD / ACTIVE","ann.skill.storm.title":"Magnetic Storm","ann.skill.storm.desc":"Chain arc hits nearest 8 foes","ann.skill.storm.tag":"STORM / FIRED","ann.skill.freeze.title":"Absolute Zero","ann.skill.freeze.desc":"Cryo blast · damage & 2s stun","ann.skill.freeze.tag":"CRYO / FIRED","ann.deploy.title":"Deployment Ready","ann.deploy.desc":"Next wave incoming","ann.deploy.tag":"DEPLOY / READY","skill.emp.title":"EMP Burst","skill.emp.desc":"AoE shock · stun enemies","skill.emp.tag":"SKILL // EMP","skill.nano.title":"Nano Repair Field","skill.nano.desc":"HP +55 · Shield +40","skill.nano.tag":"SKILL // NANO","skill.med.title":"Emergency Med-Bay","skill.med.desc":"+50 now · 4s regen","skill.med.tag":"SKILL // MED","skill.ammo.title":"Ammo Drop","skill.ammo.desc":"All weapons refilled","skill.ammo.tag":"SKILL // AMMO","skill.barrier.title":"Force Barrier","skill.barrier.desc":"3s invulnerable shield","skill.barrier.tag":"SKILL // BARRIER","skill.time.title":"Time Dilation","skill.time.desc":"Enemies slowed 6s","skill.time.tag":"SKILL // DILATION","skill.overload.title":"Phase Overload","skill.overload.desc":"DMG ×2 · Fire +50% · 4s","skill.overload.tag":"SKILL // OVERLOAD","skill.storm.title":"Magnetic Storm","skill.storm.desc":"Chain arc hits 8 targets","skill.storm.tag":"SKILL // STORM","tpl.swarm":"Swarm","tpl.swarm.desc":"Fast rush squad · denies positioning","tpl.fortress":"Fortress","tpl.fortress.desc":"Heavy turret squad · denies mobility","tpl.blitz":"Blitz","tpl.blitz.desc":"Air/strike suicide squad · denies sustain","tpl.armored":"Armored","tpl.armored.desc":"Heavy armor-break squad · denies precision","tpl.mixed":"Mixed","tpl.mixed.desc":"Combined squad · no clear counter","mode.label.campaign":"Core Operation","mode.label.endless":"Endless Rift","mode.label.gauntlet":"Time Hunt","mode.label.training":"Training Sim","weapon.cat.pistol":"Pistol","weapon.cat.rifle":"Rifle","weapon.cat.sniper":"Sniper","weapon.cat.special":"Special","weapon.class.auto":"AUTO","weapon.class.pump":"PUMP","weapon.class.semi":"SEMI","weapon.class.chain":"CHAIN","weapon.class.homing":"HOMING","weapon.class.cryo":"CRYO","weapon.class.sidearm":"SIDEARM","weapon.class.dual":"DUAL","weapon.class.handcannon":"HANDCANNON","weapon.class.smg":"SMG","weapon.class.heavy":"HEAVY","weapon.class.dmr":"DMR","weapon.class.antimat":"ANTI-MATERIEL","weapon.class.railgun":"RAILGUN","affix.volatile.name":"Volatile Armor","affix.volatile.short":"VOLATILE","affix.volatile.desc":"Only crits pierce · non-crit deals 35%","affix.aegis.name":"Aegis Shield","affix.aegis.short":"AEGIS","affix.aegis.desc":"Cyclic 160-pt shield absorbs damage","affix.link.name":"Linked Power","affix.link.short":"LINK","affix.link.desc":"55% damage taken when medic within 14m","elite.short.volatile":"VOL","elite.short.aegis":"AEG","elite.short.link":"LNK","enemy.runner":"Hound","enemy.drone":"Drone","enemy.tank":"Juggernaut","enemy.phantom":"Phantom","enemy.falcon":"Falcon","enemy.bomber":"Bomber","enemy.medic":"Medic","enemy.turret":"Turret","enemy.boss":"Warden Core","item.damage":"Overcharge Rounds","item.damage.desc":"All weapons +22% damage.","item.firerate":"High-Speed Bolt","item.firerate.desc":"Fire interval -15%, reload +10%.","item.health":"Nano Repair","item.health.desc":"+30 max HP, full heal now.","item.shield":"Capacitor Shield","item.shield.desc":"+25 max shield, +30% shield regen.","item.speed":"Power Tendon","item.speed.desc":"+12% move speed, -20% dash cooldown.","item.magnet":"Magnetic Tractor","item.magnet.desc":"+1 pickup radius, +35% supply power.","mission.first-blood":"First Contact","mission.combo-master":"Chain Reaction","mission.flawless":"Flawless","mission.crit-10":"Precision Strike","mission.overdrive":"Overdrive","mission.defuser":"Defuser","mission.arc-chain":"Thunderclap","mission.victory":"Dawn Arrives","mission.nightmare":"Nightmare End","mission.hive":"Hive Cover","mission.medic-down":"Cut Supply","mission.barrel":"Chain Blast","mission.frostbite":"Frozen Hunt","mission.falconer":"Falconer","story.ch2":"Chapter 2 // Iron Tide","story.ch2.text":"The machine legion advances in formation; outposts fall and supply lines are compressed to the limit.","story.ch4":"Chapter 4 // Deep Dive","story.ch4.text":"Regular supply cut; the field vendor becomes the only gear source.","demo.on":"Class demo ON · auto lock & fire","demo.off":"Class demo OFF","vendor.arrived":"Field vendor arrived // press G","vendor.elite":"Quartermaster arrived // elite supply · press G","vendor.airdrop":"Supply drop // +260 CR","vendor.discount":"Engineer discount // shop 20% off","achievement.unlock":"ACHIEVEMENT UNLOCKED","w.rifle.name":"VX-9 Pulse","w.rifle.desc":"Stable full-auto pulse rifle; ideal for sustained mid-range suppression.","w.shotgun.name":"SG-12 Shatter","w.shotgun.desc":"Eight high-energy pellets per shot; devastating at close range.","w.rail.name":"R-01 Railgun","w.rail.desc":"High-precision rail beam that pierces a line of enemies.","w.arc.name":"ARC-7 Arc","w.arc.desc":"Chain lightning that arcs to nearby foes (up to 3).","w.rocket.name":"WN-5 Hive","w.rocket.desc":"Six-round homing launcher; locks nearest foe, AoE on hit, chains barrels.","w.frost.name":"LN-3 Frost","w.frost.desc":"Cryo rifle; hits slow enemies 50% — the core crowd-control tool.","w.sentinel.name":"PX-1 Sentinel","w.sentinel.desc":"High-damage semi-auto pistol; small mag, huge crit payoff.","w.twins.name":"PX-2 Twins","w.twins.desc":"Dual-wield full-auto; blistering rate, great vs. light & falcon.","w.judgement.name":"PX-3 Judgement","w.judgement.desc":"Large-caliber hand cannon; one shot tears open heavy armor.","w.dawn.name":"AR-4 Dawn","w.dawn.desc":"Balanced full-auto rifle; better damage & stability than stock.","w.hornet.name":"AR-8 Hornet","w.hornet.desc":"Hyper-ROF carbine; bullet-hell pressure, great with weakpoint.","w.maul.name":"AR-9 Maul","w.maul.desc":"Heavy battle rifle; slow but high per-shot, long-range poke.","w.hush.name":"SR-2 Hush","w.hush.desc":"High-precision semi-auto sniper; roomier mag, more forgiving.","w.piercer.name":"SR-6 Piercer","w.piercer.desc":"Faster piercing sniper; one shot through a whole column.","w.tribunal.name":"SR-9 Tribunal","w.tribunal.desc":"Anti-materiel railgun; extreme single-shot, boss/heavy ender.","w.prism.name":"PR-5 Prism","w.prism.desc":"Precision beam rifle; pierces a whole column with high crit bonus.","w.vortex.name":"VX-14 Vortex","w.vortex.desc":"Four-stage chain arc cannon; clears crowds far faster than ARC-7.","w.eclipse.name":"SR-12 Eclipse","w.eclipse.desc":"Antimatter rail sniper; pierces and chills the entire line.","u.damage.name":"Overcharge Rounds","u.damage.desc":"All weapons +22% damage. Every hit bites harder.","u.firerate.name":"High-Speed Bolt","u.firerate.desc":"Fire interval -15%, reload +10%.","u.health.name":"Nano Repair","u.health.desc":"Max HP +30, full heal now.","u.shield.name":"Capacitor Shield","u.shield.desc":"Max shield +25, shield regen +30%.","u.speed.name":"Power Tendon","u.speed.desc":"Move speed +12%, dash cooldown -20%.","u.pulse.name":"Pulse Amp","u.pulse.desc":"EMP radius +25%, damage +35%, cooldown -15%.","u.ammo.name":"Battle Salvage","u.ammo.desc":"Refill all reserve now; pickup amount +50%.","u.leech.name":"Hunter Protocol","u.leech.desc":"Heal 4 HP & 3 shield per kill.","u.crit.name":"Weakpoint Analysis","u.crit.desc":"Crit chance +12%, crit damage +30%.","u.execute.name":"Execute Protocol","u.execute.desc":"+50% damage to enemies below 35% HP.","u.overcharge.name":"Core Resonance","u.overcharge.desc":"Overdrive gain +40%, overdrive +2.5s.","u.chain.name":"Arc Split","u.chain.desc":"Arc jumps +1 target, chain damage +25%.","u.magnet.name":"Magnetic Tractor","u.magnet.desc":"Pickup radius x2, supply power +35%.","u.dashwave.name":"Dash Shockwave","u.dashwave.desc":"Dash end releases a shockwave: 55 dmg to nearby foes.","u.regen.name":"Adaptive Circuit","u.regen.desc":"Shield delay -2s, shield regen +45%.","u.cryo.name":"Cryo Boost","u.cryo.desc":"Frost slow +60%, slow strength to 65%.","u.frostfield.name":"Frost Pulse","u.frostfield.desc":"EMP-region enemies slowed 60% for 2.5s.","b.b-health.name":"Reinforced Frame","b.b-health.desc":"Max HP +20.","b.b-shield.name":"Capacitor Matrix","b.b-shield.desc":"Max shield +15.","b.b-damage.name":"Overheated Rifling","b.b-damage.desc":"All weapons +7% damage.","b.b-firerate.name":"High-Speed Cycle","b.b-firerate.desc":"Fire rate +7%.","b.b-speed.name":"Servo Legs","b.b-speed.desc":"Move speed +5%.","b.b-crit.name":"Weakpoint Analysis","b.b-crit.desc":"Crit chance +4%.","b.b-critdmg.name":"Crit Circuit","b.b-critdmg.desc":"Crit damage +12%.","b.b-ammo.name":"Extended Mag","b.b-ammo.desc":"Ammo capacity +10%.","b.b-reload.name":"Rapid Reload","b.b-reload.desc":"Reload speed +8%.","b.b-pulse.name":"Pulse Core","b.b-pulse.desc":"Pulse damage +10 / radius +1.","b.b-execute.name":"Execute Protocol","b.b-execute.desc":"Execute bonus +8%.","b.b-pickup.name":"Pickup Field","b.b-pickup.desc":"Pickup radius +0.2.","b.b-aimassist.name":"Tactical Aim Sight","b.b-aimassist.desc":"Light aim-assist: soft target snap, steadier hits (front cone only). No lock, no auto-fire. Stacks to 3.","b.b-combo.name":"Combo Stabilizer","b.b-combo.desc":"Combo hold +1.2s; easier to build high combos.","b.b-dash.name":"Phase Capacitor","b.b-dash.desc":"Dash cooldown -12%.","b.b-thorns.name":"Ricochet Armor","b.b-thorns.desc":"Reflect 18 dmg to nearby foes when hit.","b.b-weakpoint.name":"Weakpoint Mark","b.b-weakpoint.desc":"Weakpoint/crit hit damage +10%.","b.b-score.name":"Tactical Recorder","b.b-score.desc":"Score gain +8% (record only, no combat effect).","b.b-killshield.name":"Shield Siphon","b.b-killshield.desc":"Restore 2 shield per kill.","b.b-energy.name":"Overdrive Capacitor","b.b-energy.desc":"Overdrive energy gain +15%.","b.b-dashwave.name":"Shock Dash","b.b-dashwave.desc":"Dash shockwave damage +20.","b.b-pickupPower.name":"Supply Amp","b.b-pickupPower.desc":"Supply effectiveness +15%.","m.m-mag.name":"Extended Mag","m.m-mag.desc":"All weapons +15% ammo capacity.","m.m-grip.name":"Stable Grip","m.m-grip.desc":"Fire rate +10%.","m.m-spring.name":"High-Speed Spring","m.m-spring.desc":"Reload speed +18%.","m.m-composite.name":"Composite Mag","m.m-composite.desc":"Ammo capacity +12%.","m.m-sight.name":"Red-Dot Calib","m.m-sight.desc":"All weapons +5% damage.","m.m-barrel.name":"Precision Barrel","m.m-barrel.desc":"All weapons +12% damage.","m.m-ammo.name":"AP Rounds","m.m-ammo.desc":"Crit chance +6%.","m.m-laser.name":"Laser Sight","m.m-laser.desc":"Crit chance +4%.","m.m-aegis.name":"Armor Module","m.m-aegis.desc":"Max shield +14.","m.m-kinetic.name":"Kinetic Module","m.m-kinetic.desc":"Move speed +4%.","m.m-over.name":"Overcharged Rifling","m.m-over.desc":"Damage +25% (fire rate -5%).","m.m-capacitor.name":"Capacitor Module","m.m-capacitor.desc":"Pulse damage +15, radius +0.5.","m.m-vamp.name":"Hunter Module","m.m-vamp.desc":"Kill heal +3.","m.m-holo.name":"Holo Sight","m.m-holo.desc":"Crit damage +18%.","m.m-thorns.name":"Ricochet Coating","m.m-thorns.desc":"Reflect 12 dmg to nearby foes when hit.","m.m-energy.name":"Overdrive Capacitor","m.m-energy.desc":"Overdrive energy gain +18%.","m.m-killshield.name":"Shield Siphon Mod","m.m-killshield.desc":"Kill shield restore +4.","s.s-repair.name":"Nano Repair Kit","s.s-repair.desc":"Full HP & shield now.","s.s-ammo.name":"Ammo Crate","s.s-ammo.desc":"Refill all reserve.","s.s-medkit.name":"Med Kit","s.s-medkit.desc":"Restore 45 HP now.","s.s-shield.name":"Capacitor Cell","s.s-shield.desc":"Restore 40 shield now.","s.s-energy.name":"Energy Cell","s.s-energy.desc":"Overdrive energy +40.","s.s-dmg.name":"Firepower Chip","s.s-dmg.desc":"All weapons +5% damage.","s.s-firerate.name":"Rapid Chip","s.s-firerate.desc":"Fire rate +6%.","s.s-reload.name":"Reload Chip","s.s-reload.desc":"Reload speed +10%.","s.s-speed.name":"Servo Chip","s.s-speed.desc":"Move speed +4%.","s.s-health.name":"Reinforced Frame","s.s-health.desc":"Max HP +18.","s.s-shieldc.name":"Shield Matrix","s.s-shieldc.desc":"Max shield +14.","s.s-pickup.name":"Pickup Chip","s.s-pickup.desc":"Pickup radius +0.2.","s.s-crit.name":"Weakpoint Chip","s.s-crit.desc":"Crit chance +3%.","s.s-pulse.name":"Pulse Chip","s.s-pulse.desc":"Pulse damage +12.","s.s-execute.name":"Execute Chip","s.s-execute.desc":"Execute bonus +6%.","s.s-leech.name":"Leech Chip","s.s-leech.desc":"Kill heal +3.","s.s-frost.name":"Cryo Chip","s.s-frost.desc":"Slow duration +30%.","s.s-magnet.name":"Magnet Chip","s.s-magnet.desc":"Pickup radius +0.4, supply +20%.","s.s-aegis.name":"Shield Cell","s.s-aegis.desc":"Max shield +20.","s.s-kinetic.name":"Mobility Chip","s.s-kinetic.desc":"Move +3%, reload +6%.","s.s-critdmg.name":"Crit Chip","s.s-critdmg.desc":"Crit damage +15%.","s.s-chain.name":"Arc Chip","s.s-chain.desc":"Arc jump +1.","s.s-overdrive.name":"Core Chip","s.s-overdrive.desc":"Overdrive gain +20%.","s.s-vamp.name":"Sustain Chip","s.s-vamp.desc":"Kill heal shield +3.","s.s-dash.name":"Phase Cell","s.s-dash.desc":"Phase dash cooldown -15%.","s.s-thorns.name":"Ricochet Cell","s.s-thorns.desc":"Reflect damage +10.","s.s-combo.name":"Combo Cell","s.s-combo.desc":"Combo hold +1.5s.","k.sk-emp.name":"EMP Overload","k.sk-emp.desc":"AoE blast: 130 dmg & stun 1s.","k.sk-nano.name":"Nano Repair Field","k.sk-nano.desc":"Restore 55 HP & 40 shield (medic).","k.sk-med.name":"Emergency Med-Bay","k.sk-med.desc":"+50 HP now, regen over 4s (medic).","k.sk-ammo.name":"Ammo Drop","k.sk-ammo.desc":"Refill all ammo & reserve (supply).","k.sk-barrier.name":"Force Barrier","k.sk-barrier.desc":"3s invulnerable shield.","k.sk-time.name":"Time Dilation","k.sk-time.desc":"Slow all enemies 6s.","k.sk-overload.name":"Phase Overload","k.sk-overload.desc":"4s: dmg x2, fire +50%.","k.sk-storm.name":"Magnetic Storm","k.sk-storm.desc":"Chain arc hits nearest 8 foes.","k.sk-adaptive.name":"Adaptive Armor","k.sk-adaptive.desc":"Below 30% HP: -40% damage taken.","k.sk-siphon.name":"Energy Siphon","k.sk-siphon.desc":"Each kill: pulse cooldown -1.2s.","k.sk-protocol.name":"Crit Protocol","k.sk-protocol.desc":"Every 7th shot is guaranteed crit.","k.sk-nanite.name":"Self-Repair Nanites","k.sk-nanite.desc":"Auto-regain 2.5 HP per second.","k.sk-adrenaline.name":"Adrenaline","k.sk-adrenaline.desc":"Below 40% HP: fire rate +30%.","k.sk-freeze.name":"Absolute Zero","k.sk-freeze.desc":"Cryo blast: 90 dmg & stun 2s within radius 20.","k.sk-executioner.name":"Execute Protocol II","k.sk-executioner.desc":"Execute bonus +25%.","mt.flawless":"Clear a full wave without taking damage","mt.crit":"Land 5 critical hits","mt.headshot":"Hit weakpoints 6 times","mt.combo":"Reach an 8-combo","mt.barrel":"Kill 2 enemies with barrels","mt.kills":"Destroy 12 enemies this wave","mt.overdrive":"Trigger Overdrive once this wave","mt.skill":"Cast 2 active tactical skills this wave","ch.0.title":"Chapter 1 // Neon Ashes","ch.0.text":'02:17, Sector 7 goes dark. You are the last "Ghost" still on the tactical net.',"ch.1.title":"Chapter 2 // Iron Tide","ch.1.text":"The machine legion advances in formation; outposts fall, supply lines compressed.","ch.2.title":"Chapter 3 // Anomaly Band","ch.2.text":"The tactical net intercepts an encrypted echo from deep inside the rift — its frequency matches your neural link.","ch.3.title":"Chapter 4 // Rift Echo","ch.3.text":"A same-source signal echoes from the rift — the Warden is recalling all its remnants.","ch.4.title":"Chapter 5 // Deep Dive","ch.4.text":"Regular supply cut; the field vendor becomes the only gear source.","ch.5.title":"Chapter 6 // Critical","ch.5.text":"The enemy core begins to overload; the physics of the battlefield are being rewritten.","ch.6.title":"Chapter 7 // Eve of Dawn","ch.6.text":"The outer shell of the Warden begins to collapse; the city grid flickers in one final pulse. Little time remains.","ch.7.title":"Finale // Dawn Protocol","ch.7.text":"The last line of defense. Destroy the Warden, end this endless night.","ach.first-blood.name":"First Contact","ach.first-blood.desc":"Destroy the first hostile unit","ach.combo-master.name":"Chain Reaction","ach.combo-master.desc":"Reach a 2.5x combo multiplier","ach.flawless.name":"Flawless Operation","ach.flawless.desc":"Clear a full wave without taking damage","ach.crit-10.name":"Precision Strike","ach.crit-10.desc":"Land 10 critical hits in one run","ach.overdrive.name":"Core Overdrive","ach.overdrive.desc":"Trigger Overdrive for the first time","ach.defuser.name":"Defuser","ach.defuser.desc":"Destroy a self-destruct bomber before it detonates","ach.arc-chain.name":"Thunderous Arc","ach.arc-chain.desc":"Chain-arc 3+ targets at once","ach.victory.name":"Dawn Arrives","ach.victory.desc":"Complete the Core Operation","ach.nightmare.name":"Nightmare Ended","ach.nightmare.desc":"Clear on Nightmare difficulty","ach.hive.name":"Swarm Suppression","ach.hive.desc":"Destroy at least one target with a homing missile","ach.medic-down.name":"Support Cut","ach.medic-down.desc":"Destroy a sustain unit","ach.barrel.name":"Chain Detonation","ach.barrel.desc":"Clear multiple targets with one barrel blast","ach.frostbite.name":"Frozen Hunting Ground","ach.frostbite.desc":"Destroy 15 slowed enemies total","ach.falconer.name":"Falcon Hunter","ach.falconer.desc":"Destroy 8 falcon raiders in one run","ach.wave-10.name":"Deep Diver","ach.wave-10.desc":"Reach wave 10","ach.combo-15.name":"Combo Storm","ach.combo-15.desc":"Reach a 15-hit combo in one run","ach.apex-clear.name":"Apex Dawn","ach.apex-clear.desc":"Clear on Apex difficulty","toast.weaponUnlocked":"Weapon unlocked // {name} · press {key}","toast.boardClass":"Class mode // MOVE stick (bottom-left) to move · swipe right to aim · FIRE (bottom-right) · tap AUTO for auto demo","pickup.health":"Nano Repair +{hp} HP","pickup.shield":"Shield Energy +{sh} SH","pickup.ammo":"Reserve ammo restocked","boss.p1.label":"Linear Barrage","boss.p2.label":"Call Reinforcements","boss.p3.label":"Static Tank · Mobile Glass","boss.p2.desc":"Core overload — summons sustain units","boss.p3.desc":"Takes less damage when still, more when moving — force it to move","toast.offline":"Offline // local play unaffected","toast.online":"Back online // neural link stable","toast.scope":"Scope // {zoom}×","toast.missionDone":"Mission complete // {text} · +{reward} CR","toast.fieldEvent":"Field event // {text}","toast.vendorFar":"Too far from vendor // approach & press G","toast.firstClear":"Campaign cleared // unlocks Apex · Quartermaster · events · secrets","toast.campaignClear":"Campaign cleared // progress synced","event.airdrop":"Supply drop // +260 CR","event.intel":"Intel officer // mission rewards x2 this run","event.discount":"Engineer discount // shop 20% off","event.elite":"Elite signal // extra reinforcements next wave","shop.mod":"Weapon Mod","objective.done":"Mission Complete","objective.active":"Tactical Mission","objective.reward":"Reward granted · +{reward} CR","objective.progress":"Progress {progress} / {target} · {reward} CR","hud.creditsValue":"{n} CR","controls.kbd.move":"Move","controls.kbd.look":"Look / Aim","controls.kbd.fire":"Fire / ADS","controls.kbd.sprint":"Sprint","controls.kbd.jump":"Jump","controls.kbd.slide":"Slide","controls.kbd.dash":"Dash / EMP","controls.kbd.overdrive":"Overdrive","controls.kbd.trade":"Trade near vendor","controls.kbd.reload":"Reload / Swap","controls.kbd.pause":"Pause","controls.touch.overdrive":"Overdrive","controls.touch.reload":"Reload / Swap","controls.v110.title":"1.1.0 Release · Controls & Settings","unlock.cleared.title":"◆ Core Campaign Cleared","unlock.cleared.desc":"Unlocked Apex · Quartermaster · events · secrets","unlock.locked.title":"◇ Campaign Progress","unlock.locked.desc":"Clear ≥10 waves to unlock Apex · Quartermaster · events","build.head":"Current Loadout","build.empty":"No modules installed","build.damage":"DMG","build.crit":"Crit","build.kills":"Kills","build.wave":"Wave","armory.v1":"Standard Issue","armory.v2":"V1.0 New","armory.v21":"V2.1 New","armory.stat.line":"DMG {damage} · ROF {rate}/s · MAG {mag}","armory.count":"{n} weapons","banner.perfect.small":"PERFECT DODGE","banner.perfect.title":"Perfect Dodge","banner.perfect.desc":"Perfect timing · slow-mo counter window","killfeed.clear":"Target Down","settings.resetDone":"Settings reset to defaults","end.victoryTitle":"Dawn Arrives","end.defeatTitle":"Connection Lost","end.victoryDesc":"The Warden core is destroyed. Sector 7's sky belongs to humanity once more.","end.defeatDesc":"Your combat signal has faded, but the rift keeps expanding.","story.log":"STORY LOG","cheat.btn.lockon":"Lockon","cheat.btn.autofire":"Autofire","cheat.btn.godmode":"Godmode","cheat.btn.infinity":"Infinity","cheat.btn.xray":"Xray","cheat.btn.timeslip":"Timeslip","cheat.btn.purge":"Purge","cheat.btn.arsenal":"Arsenal","cheat.btn.recharge":"Recharge","cheat.btn.overbound":"Overbound","cheat.btn.standdown":"Standdown"},go={"zh-CN":Kr,en:Ng};let ds=Jc;const jr=new Set,Qc=()=>ds;function Mt(i,e){if(ds==="en"){const t=go.en[i];if(t!=null)return t}return e}function L(i,e){let n=(go[ds]||Kr)[i];return n==null&&(n=Kr[i]),n==null?i:(e&&typeof n=="string"&&(n=n.replace(/\{(\w+)\}/g,(s,a)=>e[a]!=null?String(e[a]):`{${a}}`)),n)}function eh(i){const e=go[i]?i:Jc;return e===ds?!1:(ds=e,jr.forEach(t=>{try{t(e)}catch{}}),!0)}function Ug(i){return jr.add(i),()=>jr.delete(i)}function th(i=document){const e=i||document;e.querySelectorAll("[data-i18n]").forEach(t=>{const n=L(t.getAttribute("data-i18n"));n!=null&&(t.textContent=n)}),e.querySelectorAll("[data-i18n-html]").forEach(t=>{const n=L(t.getAttribute("data-i18n-html"));n!=null&&(t.innerHTML=n)}),e.querySelectorAll("[data-i18n-attr]").forEach(t=>{(t.getAttribute("data-i18n-attr")||"").split("|").forEach(n=>{const[s,a]=n.split(":"),r=L(a);r!=null&&t.setAttribute(s.trim(),r)})})}const Tt=Qi.clamp,Lt=Qi.lerp,Fg={normal:9437168,critical:16766044,kill:16739179,element:10479871},Gl={normal:0,element:1,critical:2,kill:3},St=(i,e)=>i+Math.random()*(e-i),Wl={lockon:"lock",autofire:"auto",godmode:"god",infinity:"ammo",xray:"wall",timeslip:"slow",purge:"purge",arsenal:"arsenal",recharge:"recharge",overbound:"overbound",standdown:"standdown",help:"help"},Jn={lock:"锁头 // LOCK-ON",auto:"自动射击 // AUTO-FIRE",god:"无敌 // GOD-MODE",ammo:"无限弹药 // INFINITY",wall:"透视 // X-RAY",slow:"子弹时间 // TIME-SLIP",purge:"清场 // PURGE",arsenal:"全武器解锁 // ARSENAL",recharge:"能量回满 // RECHARGE",overbound:"越界协议全开 // OVERBOUND",standdown:"协议解除 // STAND-DOWN",help:"作弊码清单 // HELP"},Og={god:"无敌",ammo:"无限弹",lock:"锁头",auto:"自动射",wall:"透视",slow:"时停"},Xl=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","KeyB","KeyA"];function nh(){let i=null;try{i=localStorage.getItem("nexus-device")}catch{}const e=new URLSearchParams(location.search).get("device");if(["desktop","mobile","board"].includes(e))return e;if(["desktop","mobile","board"].includes(i))return i;const t=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0,n=Math.max(innerWidth,innerHeight),s=innerWidth>innerHeight;return t&&s&&(n>=1e3||navigator.maxTouchPoints>=5)?"board":t?"mobile":"desktop"}const vt=[{id:"rifle",name:"VX-9 脉冲",label:"VX-9 <span>脉冲</span>",className:"突击步枪",classCode:"auto",category:"rifle",price:380,desc:"稳定的全自动脉冲步枪，适合中距离持续压制。",damage:24,fireRate:9,magazine:30,reserve:180,reload:1.45,spread:.009,pellets:1,auto:!0,range:90},{id:"shotgun",name:"SG-12 裂解",label:"SG-12 <span>裂解</span>",className:"战术霰弹枪",classCode:"pump",category:"special",price:420,desc:"八枚高能弹丸同时释放，近距离可造成毁灭性伤害。",damage:14,fireRate:1.2,magazine:6,reserve:42,reload:1.8,spread:.065,pellets:8,auto:!1,range:42},{id:"rail",name:"R-01 磁轨",label:"R-01 <span>磁轨</span>",className:"磁轨精确步枪",classCode:"semi",category:"sniper",price:640,desc:"高精度磁轨射线，贯穿一条直线上的所有敌人。",damage:135,fireRate:.8,magazine:5,reserve:25,reload:2.1,spread:.001,pellets:1,auto:!1,range:130,pierce:!0},{id:"arc",name:"ARC-7 弧光",label:"ARC-7 <span>弧光</span>",className:"链式电弧",classCode:"chain",category:"special",price:660,desc:"发射链式电弧，命中后自动跳跃到附近敌人。",damage:46,fireRate:3.4,magazine:24,reserve:120,reload:1.7,spread:.014,pellets:1,auto:!0,range:62,chain:3},{id:"rocket",name:"WN-5 蜂巢",label:"WN-5 <span>蜂巢</span>",className:"制导导弹",classCode:"homing",category:"special",price:780,desc:"六管制导发射器，导弹自动锁定敌人并产生范围爆炸。",damage:120,fireRate:1.1,magazine:4,reserve:16,reload:2.2,spread:0,pellets:1,auto:!1,range:130,rocket:!0,aoe:6},{id:"frost",name:"LN-3 寒霜",label:"LN-3 <span>寒霜</span>",className:"低温步枪",classCode:"cryo",category:"rifle",price:600,desc:"低温步枪，命中使敌人减速 50%，是控场核心手段。",damage:30,fireRate:4.2,magazine:22,reserve:110,reload:1.6,spread:.012,pellets:1,auto:!0,range:95,frost:!0,slowDuration:2.2,slowStrength:.5},{id:"sentinel",name:"PX-1 哨兵",label:"PX-1 <span>哨兵</span>",className:"战术手枪",classCode:"sidearm",category:"pistol",price:240,desc:"高单发伤害的半自动手枪，弹匣小但暴击收益极高。",damage:42,fireRate:3.2,magazine:12,reserve:96,reload:1.2,spread:.006,pellets:1,auto:!1,range:55,critBonus:.16},{id:"twins",name:"PX-2 双生",label:"PX-2 <span>双生</span>",className:"双持连发",classCode:"dual",category:"pistol",price:320,desc:"双持全自动机匣，射速极快，适合清理脆皮与游隼。",damage:24,fireRate:6.5,magazine:20,reserve:160,reload:1.5,spread:.018,pellets:1,auto:!0,range:48},{id:"judgement",name:"PX-3 审判",label:"PX-3 <span>审判</span>",className:"重型手炮",classCode:"handcannon",category:"pistol",price:420,desc:"大口径手炮，近距离一发可撕开重装单位装甲。",damage:95,fireRate:1.1,magazine:6,reserve:48,reload:1.9,spread:.002,pellets:1,auto:!1,range:70},{id:"dawn",name:"AR-4 破晓",label:"AR-4 <span>破晓</span>",className:"模块化突击步枪",classCode:"auto",category:"rifle",price:460,desc:"均衡型全自动步枪，伤害与稳定性都优于制式装备。",damage:28,fireRate:8,magazine:32,reserve:192,reload:1.5,spread:.008,pellets:1,auto:!0,range:95},{id:"hornet",name:"AR-8 蜂刺",label:"AR-8 <span>蜂刺</span>",className:"高射速卡宾",classCode:"smg",category:"rifle",price:520,desc:"超高射速低后坐，靠弹幕压制，配合弱点解析收益极高。",damage:16,fireRate:13,magazine:45,reserve:270,reload:1.7,spread:.016,pellets:1,auto:!0,range:70},{id:"maul",name:"AR-9 重锤",label:"AR-9 <span>重锤</span>",className:"重型战斗步枪",classCode:"heavy",category:"rifle",price:560,desc:"高单发伤害的慢射速步枪，中远距离点杀效率出色。",damage:62,fireRate:3.6,magazine:20,reserve:120,reload:2,spread:.011,pellets:1,auto:!0,range:100},{id:"hush",name:"SR-2 静默",label:"SR-2 <span>静默</span>",className:"半自动狙击",classCode:"dmr",category:"sniper",price:620,desc:"高精度半自动狙击，弹匣容量更宽裕，容错更高。",damage:190,fireRate:.9,magazine:5,reserve:30,reload:2.2,spread:6e-4,pellets:1,auto:!1,range:150,pierce:!0},{id:"piercer",name:"SR-6 穿云",label:"SR-6 <span>穿云</span>",className:"贯穿狙击",classCode:"antimat",category:"sniper",price:700,desc:"射速更快的贯穿狙击，一发可洞穿整列敌人。",damage:150,fireRate:1.4,magazine:8,reserve:48,reload:2,spread:.001,pellets:1,auto:!1,range:160,pierce:!0},{id:"tribunal",name:"SR-9 天罚",label:"SR-9 <span>天罚</span>",className:"反器材轨道炮",classCode:"railgun",category:"sniper",price:860,desc:"单发毁伤极高的轨道炮，首领与重装的终结者。",damage:320,fireRate:.55,magazine:3,reserve:18,reload:2.8,spread:0,pellets:1,auto:!1,range:180,pierce:!0},{id:"prism",name:"PR-5 棱镜",label:"PR-5 <span>棱镜</span>",className:"棱镜光束步枪",classCode:"beam",category:"rifle",price:900,desc:"高精度光束步枪，穿透整列目标并附带高额暴击加成。",damage:52,fireRate:4.6,magazine:24,reserve:144,reload:1.75,spread:.0035,pellets:1,auto:!0,range:120,pierce:!0,critBonus:.14},{id:"vortex",name:"VX-14 涡流",label:"VX-14 <span>涡流</span>",className:"级联电弧炮",classCode:"cascade",category:"special",price:920,desc:"四段链式电弧发射器，清群效率远超制式弧光武器。",damage:40,fireRate:4.8,magazine:28,reserve:140,reload:1.85,spread:.012,pellets:1,auto:!0,range:72,chain:4},{id:"eclipse",name:"SR-12 蚀日",label:"SR-12 <span>蚀日</span>",className:"反物质狙击",classCode:"antimatter",category:"sniper",price:980,desc:"贯穿弹道叠加低温场，一发洞穿并重创整条战线。",damage:240,fireRate:.75,magazine:4,reserve:20,reload:2.4,spread:5e-4,pellets:1,auto:!1,range:170,pierce:!0,frost:!0,slowDuration:2,slowStrength:.4}],ql={runner:{name:"猎犬突击体",health:65,speed:4.7,damage:13,score:120,radius:.55,color:16729688},drone:{name:"蜂群射手",health:90,speed:2.7,damage:10,score:180,radius:.65,color:11757567},tank:{name:"重装碾压者",health:310,speed:1.35,damage:16,score:420,radius:.95,color:16747069},phantom:{name:"相位幽影",health:58,speed:5.6,damage:12,score:240,radius:.5,color:6087167},falcon:{name:"游隼突袭者",health:44,speed:5.8,damage:9,score:160,radius:.5,color:13041469},bomber:{name:"自毁蜂群",health:46,speed:5.5,damage:28,score:210,radius:.52,color:16761421},medic:{name:"维生单元",health:75,speed:2.3,damage:0,score:200,radius:.6,color:4710560},turret:{name:"定点炮台",health:240,speed:0,damage:14,score:300,radius:.9,color:16757325},boss:{name:"守望者核心",health:2600,speed:1.45,damage:18,score:5e3,radius:2.1,color:16734525}},er={recruit:{id:"recruit",label:"新兵",waves:10,hp:.78,damage:.68,score:.85,drop:1.35,spawn:.85},standard:{id:"standard",label:"标准",waves:15,hp:1,damage:1,score:1,drop:1,spawn:1},nightmare:{id:"nightmare",label:"噩梦",waves:20,hp:1.4,damage:1.45,score:1.5,drop:.82,spawn:1.18},apex:{id:"apex",label:"极限",waves:25,hp:1.85,damage:1.8,score:2.1,drop:.7,spawn:1.35}},$l=[{id:"flawless",text:"本波不受到任何伤害",reward:200,target:1},{id:"crit",text:"造成 5 次暴击",reward:170,target:5},{id:"headshot",text:"命中敌人弱点 6 次",reward:160,target:6},{id:"combo",text:"达成 8 连击",reward:180,target:8},{id:"barrel",text:"用油桶击毁 2 个敌人",reward:220,target:2},{id:"kills",text:"本波击毁 12 个敌人",reward:150,target:12},{id:"overdrive",text:"本波释放 1 次核心超载",reward:210,target:1},{id:"skill",text:"本波释放 2 次主动战术技能",reward:190,target:2}],tr=[{at:0,title:"第一章 // 霓虹余烬",text:"02:17，第七区断联。你是唯一还能接入战术网络的「幽灵」。"},{at:.14,title:"第二章 // 铁潮",text:"机械军团开始成建制推进，前哨站接连失守，补给线被压缩到极限。"},{at:.28,title:"第三章 // 异常频段",text:"战术网络截获到一段来自裂隙深处的加密回波，频率与你的神经链接完全同源。"},{at:.42,title:"第四章 // 裂隙回声",text:"裂隙深处传来同源信号——守望者正在召回所有残部。"},{at:.56,title:"第五章 // 深潜",text:"常规补给断绝，流动商人成了唯一的装备来源。"},{at:.7,title:"第六章 // 临界",text:"敌方核心开始超载，战场的物理规则正在被改写。"},{at:.84,title:"第七章 // 黎明前夜",text:"守望者外层护罩开始坍缩，全城电网在最后一次脉冲中明灭。留给你的时间不多了。"},{at:.96,title:"终章 // 黎明协议",text:"最后一道防线。摧毁守望者，结束这场没有尽头的夜。"}],ia=[{id:"first-blood",name:"首次接触",desc:"击毁第一个敌对单位"},{id:"combo-master",name:"连锁反应",desc:"连击倍率达到 2.5"},{id:"flawless",name:"无损作战",desc:"无伤清除一整波敌人"},{id:"crit-10",name:"精准打击",desc:"单局造成 10 次暴击"},{id:"overdrive",name:"核心超载",desc:"首次释放超载模式"},{id:"defuser",name:"拆弹专家",desc:"在自毁蜂群引爆前将其击毁"},{id:"arc-chain",name:"雷霆万钧",desc:"弧光一次连锁 3 个以上目标"},{id:"victory",name:"黎明已至",desc:"完成核心行动"},{id:"nightmare",name:"噩梦终结",desc:"在噩梦难度下通关"},{id:"hive",name:"蜂群覆盖",desc:"使用制导导弹击毁至少一个目标"},{id:"medic-down",name:"断援",desc:"击毁一台维生单元"},{id:"barrel",name:"连环爆破",desc:"用爆炸油桶一次清除多个目标"},{id:"frostbite",name:"冰封猎场",desc:"累计击毁 15 个处于减速状态的敌人"},{id:"falconer",name:"隼猎者",desc:"单局击毁 8 只游隼突袭者"},{id:"wave-10",name:"深潜者",desc:"抵达第 10 波"},{id:"combo-15",name:"连锁风暴",desc:"单局达成 15 连击"},{id:"apex-clear",name:"极限破晓",desc:"在极限难度下通关"}],Yl=[{id:"b-health",tags:["survival"],icon:"✚",name:"强化骨架",desc:"最大生命 +20。",apply:i=>{i.player.maxHealth+=20,i.player.health+=20}},{id:"b-shield",tags:["survival"],icon:"◇",name:"电容矩阵",desc:"最大护盾 +15。",apply:i=>{i.player.maxShield+=15,i.player.shield+=15}},{id:"b-damage",tags:["burst"],icon:"↟",name:"过热膛线",desc:"全武器伤害 +7%。",apply:i=>{i.player.damageMultiplier*=1.07}},{id:"b-firerate",tags:["burst"],icon:"≫",name:"高速循环",desc:"射速 +7%。",apply:i=>{i.player.fireRateMultiplier*=1.07}},{id:"b-speed",tags:["mobility"],icon:"⌁",name:"伺服腿组",desc:"移动速度 +5%。",apply:i=>{i.player.speedMultiplier*=1.05}},{id:"b-crit",tags:["precision"],icon:"✦",name:"弱点解析",desc:"暴击率 +4%。",apply:i=>{i.player.critChance+=.04}},{id:"b-critdmg",tags:["precision"],icon:"✷",name:"暴击回路",desc:"暴击伤害 +12%。",apply:i=>{i.player.critMultiplier+=.12}},{id:"b-ammo",tags:["sustain"],icon:"▤",name:"扩容弹匣",desc:"弹药容量 +10%。",apply:i=>{i.player.ammoMultiplier*=1.1}},{id:"b-reload",tags:["sustain"],icon:"↻",name:"急速装填",desc:"装填速度 +8%。",apply:i=>{i.player.reloadMultiplier*=1.08}},{id:"b-pulse",tags:["element"],icon:"◎",name:"脉冲核心",desc:"脉冲伤害 +10 / 半径 +1。",apply:i=>{i.player.pulseDamage+=10,i.player.pulseRadius+=1}},{id:"b-execute",tags:["precision"],icon:"⌖",name:"处决协议",desc:"处决加成 +8%。",apply:i=>{i.player.executeBonus+=.08}},{id:"b-pickup",tags:["sustain"],icon:"⊙",name:"拾取场",desc:"拾取范围 +0.2。",apply:i=>{i.player.pickupRadius+=.2}},{id:"b-aimassist",tags:["precision"],icon:"⌖",name:"战术辅助瞄具",desc:"开启轻度辅助瞄准：准星柔和吸附最近敌人、子弹命中更稳（仅前方锥形范围）。不瞬锁、不自动开火，公平但顺手。可叠加至 3 级。",apply:i=>{i.player.aimAssistLevel=Math.min(3,(i.player.aimAssistLevel||0)+1)},levelOf:i=>i.player.aimAssistLevel||0},{id:"b-combo",tags:["control"],icon:"⛓",name:"连击稳定器",desc:"连击保持时间延长 1.2 秒，更容易滚起高连击倍率。",apply:i=>{i.player.comboHold=(i.player.comboHold||0)+1.2},levelOf:i=>Math.round((i.player.comboHold||0)/1.2)},{id:"b-dash",tags:["mobility"],icon:"↯",name:"相位电容",desc:"相位冲刺冷却缩短 12%。",apply:i=>{i.player.dashMax*=.88}},{id:"b-thorns",tags:["survival"],icon:"✵",name:"反冲装甲",desc:"受击时对周围敌人反弹 18 点伤害。",apply:i=>{i.player.thorns+=18},levelOf:i=>Math.round((i.player.thorns||0)/18)},{id:"b-weakpoint",tags:["precision"],icon:"◎",name:"弱点标定",desc:"弱点 / 暴击命中伤害提高 10%。",apply:i=>{i.player.weakpointBonus=(i.player.weakpointBonus||0)+.1},levelOf:i=>Math.round((i.player.weakpointBonus||0)*10)},{id:"b-score",tags:[],icon:"◆",name:"战术记录仪",desc:"作战积分获取提高 8%（纯记录加成，不影响战斗强度）。",apply:i=>{i.player.scoreBonus=(i.player.scoreBonus||0)+.08},levelOf:i=>Math.round((i.player.scoreBonus||0)/.08)},{id:"b-killshield",tags:["survival"],icon:"⟁",name:"护盾虹吸",desc:"每次击毁敌人恢复 2 点护盾。",apply:i=>{i.player.killShield=(i.player.killShield||0)+2},levelOf:i=>Math.round((i.player.killShield||0)/2)},{id:"b-energy",tags:["element"],icon:"ϟ",name:"超载电容",desc:"超载能量获取提高 15%。",apply:i=>{i.player.energyGain*=1.15}},{id:"b-dashwave",tags:["mobility"],icon:"↝",name:"震荡冲刺",desc:"冲刺冲击波伤害提高 20 点。",apply:i=>{i.player.dashWave+=20},levelOf:i=>Math.round((i.player.dashWave||0)/20)},{id:"b-pickupPower",tags:["sustain"],icon:"⊙",name:"补给增幅",desc:"战场补给效果提高 15%。",apply:i=>{i.player.pickupPower*=1.15}}],Kl=[{id:"m-mag",tags:["sustain"],icon:"▤",name:"扩容弹匣",rarity:1,price:140,desc:"全武器弹药容量 +15%。",apply:i=>{i.player.ammoMultiplier*=1.15}},{id:"m-grip",tags:["burst"],icon:"≫",name:"稳定握把",rarity:1,price:160,desc:"射速 +10%。",apply:i=>{i.player.fireRateMultiplier*=1.1}},{id:"m-spring",tags:["sustain"],icon:"↻",name:"高速弹簧",rarity:1,price:150,desc:"装填速度 +18%。",apply:i=>{i.player.reloadMultiplier*=1.18}},{id:"m-composite",tags:["sustain"],icon:"◈",name:"复合弹仓",rarity:1,price:150,desc:"弹药容量 +12%。",apply:i=>{i.player.ammoMultiplier*=1.12}},{id:"m-sight",tags:["precision"],icon:"⌖",name:"红点校准",rarity:1,price:130,desc:"全武器伤害 +5%。",apply:i=>{i.player.damageMultiplier*=1.05}},{id:"m-barrel",tags:["precision"],icon:"↟",name:"精密枪管",rarity:2,price:190,desc:"全武器伤害 +12%。",apply:i=>{i.player.damageMultiplier*=1.12}},{id:"m-ammo",tags:["precision"],icon:"✦",name:"穿甲弹头",rarity:2,price:210,desc:"暴击率 +6%。",apply:i=>{i.player.critChance+=.06}},{id:"m-laser",tags:["precision"],icon:"✷",name:"激光指示",rarity:2,price:180,desc:"暴击率 +4%。",apply:i=>{i.player.critChance+=.04}},{id:"m-aegis",tags:["survival"],icon:"◇",name:"装甲模块",rarity:2,price:160,desc:"最大护盾 +14。",apply:i=>{i.player.maxShield+=14,i.player.shield+=14}},{id:"m-kinetic",tags:["mobility"],icon:"⌁",name:"动力模块",rarity:2,price:170,desc:"移动速度 +4%。",apply:i=>{i.player.speedMultiplier*=1.04}},{id:"m-over",tags:["burst"],icon:"ϟ",name:"过载膛线",rarity:3,price:280,desc:"伤害 +25%（射速 -5%）。",apply:i=>{i.player.damageMultiplier*=1.25,i.player.fireRateMultiplier*=.95}},{id:"m-capacitor",tags:["element"],icon:"◎",name:"电容模组",rarity:3,price:240,desc:"脉冲伤害 +15%、半径 +0.5。",apply:i=>{i.player.pulseDamage+=15,i.player.pulseRadius+=.5}},{id:"m-vamp",tags:["survival"],icon:"⟁",name:"猎手模块",rarity:3,price:210,desc:"击杀回血 +3。",apply:i=>{i.player.killHeal+=3}},{id:"m-holo",tags:["precision"],icon:"✷",name:"全息瞄具",rarity:3,price:230,desc:"暴击伤害 +18%。",apply:i=>{i.player.critMultiplier+=.18}},{id:"m-thorns",tags:["survival"],icon:"✵",name:"反冲涂层",rarity:2,price:180,desc:"受击时对周围敌人反弹 12 点伤害。",apply:i=>{i.player.thorns+=12}},{id:"m-energy",tags:["element"],icon:"ϟ",name:"超载电容模组",rarity:2,price:190,desc:"超载能量获取 +18%。",apply:i=>{i.player.energyGain*=1.18}},{id:"m-killshield",tags:["survival"],icon:"⟁",name:"护盾虹吸模组",rarity:3,price:240,desc:"击杀回护盾 +4。",apply:i=>{i.player.killShield+=4}}],jl=[{id:"s-repair",tags:["survival"],icon:"✚",name:"纳米修复包",rarity:1,price:130,desc:"立即回满生命与护盾。",apply:i=>{i.player.health=i.player.maxHealth,i.player.shield=i.player.maxShield}},{id:"s-ammo",tags:["sustain"],icon:"▤",name:"弹药补给箱",rarity:1,price:95,desc:"全部武器补满备用弹药。",apply:i=>{i.weaponState.forEach((e,t)=>{e.ammo=i.magSize(t),e.reserve=vt[t].reserve,e.firstShotUsed=!1})}},{id:"s-medkit",tags:["survival"],icon:"✚",name:"战场医疗包",rarity:1,price:80,desc:"立即恢复 45 点生命。",apply:i=>{i.player.health=Math.min(i.player.maxHealth,i.player.health+45)}},{id:"s-shield",tags:["survival"],icon:"◇",name:"电容电芯",rarity:1,price:85,desc:"立即恢复 40 点护盾。",apply:i=>{i.player.shield=Math.min(i.player.maxShield,i.player.shield+40)}},{id:"s-energy",tags:["element"],icon:"ϟ",name:"能量电芯",rarity:1,price:90,desc:"超载能量 +40。",apply:i=>{i.player.energy=Math.min(i.player.energyMax,i.player.energy+40)}},{id:"s-dmg",tags:["precision"],icon:"↟",name:"火力芯片",rarity:1,price:150,desc:"全武器伤害 +5%。",apply:i=>{i.player.damageMultiplier*=1.05}},{id:"s-firerate",tags:["burst"],icon:"≫",name:"速射芯片",rarity:1,price:140,desc:"射速 +6%。",apply:i=>{i.player.fireRateMultiplier*=1.06}},{id:"s-reload",tags:["sustain"],icon:"↻",name:"装填芯片",rarity:1,price:130,desc:"装填速度 +10%。",apply:i=>{i.player.reloadMultiplier*=1.1}},{id:"s-speed",tags:["mobility"],icon:"⌁",name:"伺服芯片",rarity:1,price:120,desc:"移动速度 +4%。",apply:i=>{i.player.speedMultiplier*=1.04}},{id:"s-health",tags:["survival"],icon:"✚",name:"强化骨架",rarity:1,price:140,desc:"最大生命 +18。",apply:i=>{i.player.maxHealth+=18,i.player.health+=18}},{id:"s-shieldc",tags:["survival"],icon:"◇",name:"护盾矩阵",rarity:1,price:130,desc:"最大护盾 +14。",apply:i=>{i.player.maxShield+=14,i.player.shield+=14}},{id:"s-pickup",tags:["mobility"],icon:"⊙",name:"拾取芯片",rarity:1,price:110,desc:"拾取范围 +0.2。",apply:i=>{i.player.pickupRadius+=.2}},{id:"s-crit",tags:["precision"],icon:"✦",name:"弱点芯片",rarity:2,price:170,desc:"暴击率 +3%。",apply:i=>{i.player.critChance+=.03}},{id:"s-pulse",tags:["element"],icon:"◎",name:"脉冲芯片",rarity:2,price:160,desc:"脉冲伤害 +12。",apply:i=>{i.player.pulseDamage+=12}},{id:"s-execute",tags:["precision"],icon:"⌖",name:"处决芯片",rarity:2,price:150,desc:"处决加成 +6%。",apply:i=>{i.player.executeBonus+=.06}},{id:"s-leech",tags:["survival"],icon:"⟁",name:"吸血芯片",rarity:2,price:160,desc:"击杀回血 +3。",apply:i=>{i.player.killHeal+=3}},{id:"s-frost",tags:["element"],icon:"❄",name:"极寒芯片",rarity:2,price:150,desc:"减速时间 +30%。",apply:i=>{i.player.frostDuration=(i.player.frostDuration||1)*1.3}},{id:"s-magnet",tags:["mobility"],icon:"⊙",name:"磁场芯片",rarity:2,price:170,desc:"拾取范围 +0.4、补给 +20%。",apply:i=>{i.player.pickupRadius+=.4,i.player.pickupPower=(i.player.pickupPower||1)*1.2}},{id:"s-aegis",tags:["survival"],icon:"◇",name:"护盾电芯",rarity:2,price:160,desc:"最大护盾 +20。",apply:i=>{i.player.maxShield+=20,i.player.shield+=20}},{id:"s-kinetic",tags:["mobility"],icon:"⌁",name:"机动芯片",rarity:2,price:150,desc:"移速 +3%、装填 +6%。",apply:i=>{i.player.speedMultiplier*=1.03,i.player.reloadMultiplier*=1.06}},{id:"s-critdmg",tags:["precision"],icon:"✷",name:"暴击芯片",rarity:3,price:230,desc:"暴击伤害 +15%。",apply:i=>{i.player.critMultiplier+=.15}},{id:"s-chain",tags:["element"],icon:"≈",name:"电弧芯片",rarity:3,price:220,desc:"电弧额外跳跃 +1。",apply:i=>{i.player.chainBonus+=1}},{id:"s-overdrive",tags:["element"],icon:"ϟ",name:"核心芯片",rarity:3,price:210,desc:"超载能量获取 +20%。",apply:i=>{i.player.energyGain*=1.2}},{id:"s-vamp",tags:["survival"],icon:"⟁",name:"维生芯片",rarity:3,price:200,desc:"击杀回护盾 +3。",apply:i=>{i.player.killShield=(i.player.killShield||0)+3}},{id:"s-dash",tags:["mobility"],icon:"↯",name:"相位电芯",rarity:2,price:140,desc:"相位冲刺冷却缩短 15%。",apply:i=>{i.player.dashMax*=.85}},{id:"s-thorns",tags:["survival"],icon:"✵",name:"反冲电芯",rarity:2,price:150,desc:"受击反弹伤害 +10。",apply:i=>{i.player.thorns+=10}},{id:"s-combo",tags:["control"],icon:"⛓",name:"连击电芯",rarity:2,price:160,desc:"连击保持时间 +1.5 秒。",apply:i=>{i.player.comboHold=(i.player.comboHold||0)+1.5}}],Zl=[{id:"sk-emp",tags:["element"],kind:"active",icon:"✺",name:"电磁过载",rarity:2,price:200,cooldown:18,desc:"释放范围冲击，造成 130 伤害并瘫痪敌人 1 秒。"},{id:"sk-nano",tags:["survival"],kind:"active",icon:"✚",name:"纳米修复立场",rarity:1,price:150,cooldown:16,desc:"立即恢复 55 生命与 40 护盾（医疗）。"},{id:"sk-med",tags:["survival"],kind:"active",icon:"⚕",name:"应急医疗舱",rarity:2,price:190,cooldown:20,desc:"立即 +50 生命，并在 4 秒内持续恢复（医疗）。"},{id:"sk-ammo",tags:["sustain"],kind:"active",icon:"▤",name:"弹药空投",rarity:1,price:140,cooldown:20,desc:"补满全部武器弹药与备弹（补给）。"},{id:"sk-barrier",tags:["survival"],kind:"active",icon:"◇",name:"力场护壁",rarity:3,price:260,cooldown:26,desc:"展开 3 秒无敌护盾立场。"},{id:"sk-time",tags:["control"],kind:"active",icon:"⏳",name:"时间稀释",rarity:3,price:240,cooldown:24,desc:"6 秒内大幅减缓所有敌人行动。"},{id:"sk-overload",tags:["burst"],kind:"active",icon:"ϟ",name:"相位超载",rarity:3,price:250,cooldown:22,desc:"4 秒内伤害 ×2、射速 +50%。"},{id:"sk-storm",tags:["element"],kind:"active",icon:"↯",name:"磁暴",rarity:2,price:210,cooldown:18,desc:"连锁电弧打击最近的 8 个敌人。"},{id:"sk-adaptive",tags:["survival"],kind:"passive",icon:"🛡",name:"自适应装甲",rarity:2,price:200,desc:"生命低于 30% 时受到伤害 -40%。",apply:i=>{i.player.adaptiveArmor=!0}},{id:"sk-siphon",tags:["element"],kind:"passive",icon:"⟲",name:"能量虹吸",rarity:1,price:150,desc:"每次击杀使脉冲冷却 -1.2 秒。",apply:i=>{i.player.siphon=!0}},{id:"sk-protocol",tags:["precision"],kind:"passive",icon:"✦",name:"暴击协议",rarity:2,price:190,desc:"每第 7 次射击必定暴击。",apply:i=>{i.player.critProtocol=!0}},{id:"sk-nanite",tags:["survival"],kind:"passive",icon:"❖",name:"自修复纳米",rarity:2,price:180,desc:"每秒自动恢复 2.5 生命。",apply:i=>{i.player.nanite=2.5}},{id:"sk-adrenaline",tags:["burst"],kind:"passive",icon:"⌁",name:"肾上腺素",rarity:1,price:160,desc:"生命低于 40% 时射速 +30%。",apply:i=>{i.player.adrenaline=!0}},{id:"sk-freeze",tags:["element"],kind:"active",icon:"❄",name:"绝对零度",rarity:3,price:260,cooldown:26,desc:"释放极寒冲击，对半径 20 内敌人造成 90 伤害并瘫痪 2 秒。"},{id:"sk-executioner",tags:["precision"],kind:"passive",icon:"⌖",name:"处决协议·改",rarity:2,price:210,desc:"处决加成 +25%。",apply:i=>{i.player.executeBonus+=.25}}],Bg={"sk-emp":i=>{i.castAoe(i.player.position.clone(),16,130,5568466,1),i.callbacks.onAnnounce(L("ann.skill.emp.title"),L("ann.skill.emp.desc"),L("ann.skill.emp.tag"),1500)},"sk-nano":i=>{const e=i.player;e.health=Math.min(e.maxHealth,e.health+55),e.shield=Math.min(e.maxShield,e.shield+40),i.createPulseEffect(e.position.clone(),7143376,8),i.callbacks.onAnnounce(L("ann.skill.nano.title"),L("ann.skill.nano.desc"),L("ann.skill.nano.tag"),1500)},"sk-med":i=>{const e=i.player;e.health=Math.min(e.maxHealth,e.health+50),e.medTime=4,e.medRate=4,i.createPulseEffect(e.position.clone(),8257456,9),i.callbacks.onAnnounce(L("ann.skill.med.title"),L("ann.skill.med.desc"),L("ann.skill.med.tag"),1500)},"sk-ammo":i=>{i.weaponState.forEach((e,t)=>{e.ammo=i.magSize(t),e.reserve=vt[t].reserve,e.firstShotUsed=!1}),i.callbacks.onAnnounce(L("ann.skill.ammo.title"),L("ann.skill.ammo.desc"),L("ann.skill.ammo.tag"),1500)},"sk-barrier":i=>{const e=i.player;e.invulnerable=Math.max(e.invulnerable,3),i.createPulseEffect(e.position.clone(),10194175,9),i.callbacks.onAnnounce(L("ann.skill.barrier.title"),L("ann.skill.barrier.desc"),L("ann.skill.barrier.tag"),1500)},"sk-time":i=>{i.enemySlow=6,i.callbacks.onAnnounce(L("ann.skill.time.title"),L("ann.skill.time.desc"),L("ann.skill.time.tag"),1500)},"sk-overload":i=>{const e=i.player;e.skillBuff=4,e.skillDmg=2,e.skillFire=1.5,i.createPulseEffect(e.position.clone(),16766044,12),i.callbacks.onAnnounce(L("ann.skill.overload.title"),L("ann.skill.overload.desc"),L("ann.skill.overload.tag"),1500)},"sk-storm":i=>{const e=i.player,t=e.position.clone(),n=i.enemies.filter(s=>!s.dead&&!s.phased&&s.spawnTime<=0).map(s=>({e:s,d:s.group.position.distanceTo(t)})).sort((s,a)=>s.d-a.d).slice(0,8);i.createPulseEffect(t,8251647,14);for(const{e:s}of n)i.damageEnemy(s,45*e.damageMultiplier,s.group.position.clone().sub(t).setY(0).normalize()),i.createTracer(t.clone().add(new A(0,1.6,0)),s.group.position.clone().add(new A(0,1.2,0)),8251647,.25),s.stun=Math.max(s.stun||0,.4);i.audio.pulse(),i.callbacks.onAnnounce(L("ann.skill.storm.title"),L("ann.skill.storm.desc"),L("ann.skill.storm.tag"),1500)},"sk-freeze":i=>{i.castAoe(i.player.position.clone(),20,90,10479871,2),i.callbacks.onAnnounce(L("ann.skill.freeze.title"),L("ann.skill.freeze.desc"),L("ann.skill.freeze.tag"),1500)}},nr={1:0,2:2,3:4,4:8};class zg{constructor(e,t,n){this.canvas=e,this.radar=t,this.radarContext=t.getContext("2d"),this.callbacks=n,this.audio=new tg,this.profile=nh(),this.isBoard=this.profile==="board",this.isTouch=this.profile!=="desktop",this.lowPower=this.isBoard,this.maxParticles=this.isBoard?16:this.isTouch?25:80,this.demoMode=!1,this.scene=new Hd,this.scene.background=new Ke(198667),this.scene.fog=new oa(463125,24,112),this.camera=new Kt(72,innerWidth/innerHeight,.05,220),this.camera.rotation.order="YXZ",this.renderer=new eg({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(innerWidth,innerHeight),this.applyQuality(),this.renderer.outputColorSpace=Dt,this.renderer.toneMapping=hc,this.renderer.toneMappingExposure=1.55,this.renderer.shadowMap.enabled=!this.isTouch&&!this.lowPower,this.renderer.shadowMap.type=lc,this.clock=new mu,this.raycaster=new ll,this.losRay=new ll,this.missStreak=0,this.state="menu",this.mode="campaign",this.keys={},this.firing=!1,this.aiming=!1,this.shotThisHold=!1,this.yaw=0,this.pitch=0,this.cheats={god:!1,ammo:!1,lock:!1,auto:!1,wall:!1,slow:!1},this.cheated=!1,this.enemySlow=0,this.aimTarget=null,this.aimHoldTimer=0,this.hitStop=0,this.cheatBuffer="",this.konami=[],this.cheatToastTimer=0,this.menuTime=0,this.elapsed=0,this.enemies=[],this.enemyHitMeshes=[],this.projectiles=[],this.pickups=[],this.particles=[],this.tracers=[],this.effects=[],this._particlePool=[],this.obstacles=[],this.barrels=[],this.barrelMeshes=[],this.barrelBoxes=new Set,this.worldColliders=[],this.animatedWorld=[],this.spawnQueue=[],this.waveClearPending=!1,this.hudTimer=0,this.radarTimer=0,this.shake=0,this.weaponRecoil=0,this.muzzleTimer=0,this.currentUpgradeChoices=[],this.freePickIndex=-1,this.difficulty=er.standard,this.clearedContent=localStorage.getItem("nexus-cleared")==="1",this.mission=null,this.missionBonus=1,this.shopDiscount=1,this.fieldVendor=null,this.waveTimeLeft=0,this.fieldEvent=null,this.appliedUpgrades=[],this.runAchievements=new Set,this.critCount=0,this.comboPeak=1,this.waveDamageTaken=0,this.dashActive=!1,this.sharedParticleGeometry=new mn(.055,.055,.055),this.sharedProjectileGeometry=new Fi(.11,8,8),this.createWorld(),this.createViewModel(),this.bindEvents(),this.resetPlayer(),this.animate=this.animate.bind(this),this.animate()}createWorld(){mg(this)}applyQuality(){const e=this.isBoard?innerWidth>2200?.7:1:this.isTouch?1.25:1.65;this._basePixelRatio=Math.min(devicePixelRatio||1,e),this._curPixelRatio=this._basePixelRatio,this._slowFrames=0,this._fastFrames=0,this.renderer.setPixelRatio(this._curPixelRatio)}_adaptiveResolution(e){if(!Ne.adaptiveResolution)return;const t=1/30,n=1/50,s=.5,a=this._basePixelRatio;e>t?(this._slowFrames++,this._fastFrames=0):e<n?(this._fastFrames++,this._slowFrames=0):(this._slowFrames=0,this._fastFrames=0),this._slowFrames>=12&&this._curPixelRatio>s?(this._curPixelRatio=Math.max(s,+(this._curPixelRatio-.15).toFixed(2)),this.renderer.setPixelRatio(this._curPixelRatio),this._slowFrames=0,this._fastFrames=0):this._fastFrames>=60&&this._curPixelRatio<a-1e-6&&(this._curPixelRatio=Math.min(a,+(this._curPixelRatio+.1).toFixed(2)),this.renderer.setPixelRatio(this._curPixelRatio),this._slowFrames=0,this._fastFrames=0)}createViewModel(){this.weaponRoot=new lt,this.camera.add(this.weaponRoot),this.scene.add(this.camera),this.weaponRoot.position.set(.36,-.31,-.62),this.applyWeaponScale();const e=new lt,t=new It({color:1583407,metalness:.55,roughness:.62}),n=new It({color:2902856,metalness:.82,roughness:.34,emissive:928550,emissiveIntensity:.5}),s=new ee(new En(.075,.105,.52,8),t);s.rotation.set(Math.PI/2.45,0,-.25),s.position.set(.19,-.3,.16);const a=new ee(new En(.11,.11,.09,8),n);a.rotation.copy(s.rotation),a.position.set(.23,-.21,.02);const r=new ee(new En(.07,.09,.38,8),t);r.rotation.set(Math.PI/2.2,0,.42),r.position.set(-.16,-.26,-.3);const o=new ee(new mn(.13,.05,.19),n);o.position.set(-.13,-.16,-.36),e.add(s,a,r,o),e.traverse(l=>{l.renderOrder=10,l.frustumCulled=!1}),this.weaponRoot.add(e),this.viewHands=e;const c=new is(11070172,1.35,3.6);c.position.set(.2,.25,.25),this.camera.add(c),this.muzzleLight=new is(7536602,0,3),this.weaponRoot.add(this.muzzleLight),this.buildWeaponModel(0)}applyWeaponScale(){if(!this.weaponRoot)return;const e=this.isTouch&&innerHeight>innerWidth;this.weaponRoot.scale.setScalar(this.isBoard?.92:e?.68:.8)}buildWeaponModel(e){this.weaponModel&&this.weaponRoot.remove(this.weaponModel);const t=lg(e);this.weaponRoot.add(t.group),this.weaponModel=t.group,this.weaponParts=t,this.currentScopeType=t.scopeType||"reddot",this.scopeReticle=t.reticle||null,this.muzzleLight.position.set(0,.02,t.muzzleZ+.12)}updateWeaponParts(e){const t=this.weaponParts;if(!t)return;const n=this.reloadTimer>0,s=n?1-this.reloadTimer/Math.max(.001,vt[this.weaponIndex].reload/this.player.reloadMultiplier):0,a=n?Math.sin(s*Math.PI):0;if(t.magazine.position.y=Lt(t.magazine.position.y,(this.weaponIndex===1,-.19-a*.22),1-Math.exp(-e*16)),t.magazine.rotation.x=Lt(t.magazine.rotation.x,a*.55,1-Math.exp(-e*14)),t.bolt.position.z=Lt(t.bolt.position.z,-.16+this.weaponRecoil*.085,1-Math.exp(-e*22)),t.flash.visible=this.muzzleTimer>0,t.flash.visible){const r=this.muzzleTimer/.055;t.flash.scale.setScalar(.65+r*.7),t.flash.rotation.z+=e*18}t.coils&&t.coils.children.forEach((r,o)=>{r.rotation.z+=e*(o%2?-2.2:2.2)}),t.optics&&(t.optics.position.y=Lt(t.optics.position.y,(t.redDot?.15:.17)-(this.aimBlend||0)*.035,1-Math.exp(-e*10))),t.redDot&&(t.redDot.scale.setScalar(.8+(this.aimBlend||0)*.8),t.redDot.material.color.setHex(this.aimBlend>.45?16719928:11023172)),this.scopeReticle&&(this.scopeReticle.visible=this.aimBlend>.25)}resetPlayer(){this.player={position:new A(0,1.7,22),velocity:new A,health:100,maxHealth:100,shield:50,maxShield:50,damageMultiplier:1,fireRateMultiplier:1,reloadMultiplier:1,speedMultiplier:1,ammoMultiplier:1,dashCooldown:0,dashMax:5,dashTime:0,dashDuration:.19,perfectWindow:.13,_perfectUsed:!1,invulnerable:0,pulseCooldown:0,pulseMax:12,pulseRadius:12,pulseDamage:75,shieldRegen:9,shieldDelay:4.5,lastDamage:0,killHeal:0,killShield:0,jumpY:0,jumpVel:0,grounded:!0,slideTime:0,slideCooldown:0,slideDir:null,critChance:.08,critMultiplier:1.75,executeBonus:1,executeThreshold:.35,energy:0,energyMax:100,energyGain:1,overdrive:0,overdriveMax:8,chainBonus:0,chainDamage:1,pickupRadius:1.45,pickupPower:1,dashWave:0,skills:[],skillDmg:1,skillFire:1,skillBuff:0,critProtocol:!1,adaptiveArmor:!1,siphon:!1,nanite:0,adrenaline:!1,thorns:0,medTime:0,medRate:0,aimAssistLevel:0,comboHold:0,weakpointBonus:0,scoreBonus:0},this.weaponState=vt.map(e=>({ammo:e.magazine,reserve:e.reserve,auto:!0,burst:0,firstShotMul:1,magMul:1,reloadMul:1,spreadMul:1,recoilRecoverMul:1,frostOnHit:!1,frostDur:0,firstShotUsed:!1,affixId:null})),this.loadout=[0],this.credits=0,this.currentShop=[],this.shopPhase="free",this.weaponIndex=0,this.unlockedWeapon=0,this.weaponCooldown=0,this.reloadTimer=0,this.switchTimer=0,this.score=0,this.kills=0,this.falconKills=0,this.frostKills=0,this.shotsFired=0,this.shotsHit=0,this.combo=1,this.comboTimer=0,this.wave=0,this.currentChapter=-1,this.elapsed=0,this.nextWaveTimer=0,this.spawnTimer=0,this.waveClearPending=!1,this.intermission=!1,this.yaw=0,this.pitch=0,this.appliedUpgrades=[],this.runAchievements=new Set,this.critCount=0,this.comboPeak=1,this.waveDamageTaken=0,this.dashActive=!1,this.aimBlend=0,this.sniperZoom=6,this.scopeLevels=[3,6,10],this.sprintBlend=0,this.slideBlend=0,this.landKick=0,this.hitCombo=0,this.hitComboTimer=0,this.hitStop=0,this.slowmo=0,this.mission=null,this.missionBonus=1,this.shopDiscount=1,this.waveTimeLeft=0,this.fieldEvent=null,this.acquiredIds=[],this.law=null,this.metaUnlocks=this.loadMetaUnlocks(),this.startingTags=[],this.buildBonus=Yr(),this.buildTagCounts={},this._appliedBuild=null,this.freeSkipped=!1,this.nextWaveOptions=0,this.freeRerolls=0}clearDynamicObjects(){[...this.enemies,...this.projectiles,...this.pickups,...this.particles,...this.tracers,...this.effects].forEach(t=>{const n=t.group||t.mesh||t.line;n&&this.scene.remove(n)}),this.enemies=[],this.enemyHitMeshes=[],this.xrayState=!1,this.aimTarget=null,this.missStreak=0,this.projectiles=[],this.pickups=[];for(const t of this.particles)this._particlePool.push(t.mesh);this.particles=[],this.tracers=[],this.effects=[],this.spawnQueue=[],this.fieldVendor&&(this.fieldVendor.group.removeFromParent(),this.fieldVendor=null);const e=document.getElementById("interact-toast");e&&e.classList.remove("show"),this.obstacles=this.obstacles.filter(t=>!this.barrelBoxes.has(t)),this.barrelMeshes=[],this.barrels.forEach(t=>{t.dead=!1,t.health=t.maxHealth,t.flash=0,t.bodyMaterial&&(t.bodyMaterial.emissiveIntensity=.5),t.group&&!t.group.parent&&this.world.add(t.group),this.barrelMeshes.push(t.mesh),this.obstacles.push(t.box)})}start(e="campaign",t="standard",n=0){this.audio.init(),this.runId=(this.runId||0)+1,this.clearDynamicObjects(),this.resetPlayer();const s=Number.isInteger(n)&&n>=0&&n<vt.length?n:0;this.loadout=[s],this.weaponIndex=s,this.unlockedWeapon=s,Ne.rogueliteV2?(this.law=Tg(),this.freeRerolls=this.metaUnlocks.freeReroll?1:0,this.startingTags=this.metaUnlocks.preLockTag&&this.law?[this.law.rewardTag]:[]):(this.law=null,this.freeRerolls=0,this.startingTags=[]),this.rollAffixForWeapon(this.weaponIndex),this.recomputeBuild(),this.mode=e,this.difficulty=er[t]||er.standard,this.waveTimeLeft=e==="gauntlet"?45:0,this.firing=!1,this.aiming=!1,this.touchMove={x:0,y:0},this.state="playing",this.weaponRoot.visible=!0,this.buildWeaponModel(this.weaponIndex),this.camera.position.copy(this.player.position),this.camera.rotation.set(0,0,0),this.callbacks.onState("playing"),this.callbacks.onAnnounce(L(e==="training"?"ann.training.title":"ann.connected.title"),e==="training"?L("ann.training.desc",{difficulty:L("difficulty."+this.difficulty.id)}):L("ann.connected.desc",{difficulty:L("difficulty."+this.difficulty.id)}),L("ann.connected.tag"),2400),this.nextWaveTimer=2.2,this.intermission=!0,this.requestLock(),this.updateHUD(!0),this.isBoard&&this.callbacks.onToast?.(L("toast.boardClass"),5200)}quit(){this.state="menu",this.firing=!1,this.clearDynamicObjects(),this.weaponRoot.visible=!1,this.callbacks.onState("menu")}pause(e=""){this.state==="playing"&&(this.state="paused",this.firing=!1,this.aiming=!1,this.shotThisHold=!1,this.keys={},this.touchMove={x:0,y:0},this.resetTouchState?.(),document.exitPointerLock?.(),this.callbacks.onBuild?.({difficulty:L("difficulty."+this.difficulty.id),upgrades:this.appliedUpgrades,damage:Math.round((this.player.damageMultiplier-1)*100),crit:Math.round(this.player.critChance*100),kills:this.kills,wave:this.wave,law:this.law?{id:this.law.id,text:this.law.text,rewardTag:this.law.rewardTag}:null,buildBonus:this.buildBonus,buildTags:Object.entries(this.buildTagCounts||{}).sort((t,n)=>n[1]-t[1]).slice(0,3).map(([t,n])=>({id:t,n}))}),this.callbacks.onState("paused",{pauseReason:e}))}resume(){this.state==="paused"&&(document.hidden||(this.state="playing",this.callbacks.onState("playing"),this.requestLock(),this.clock.getDelta()))}requestLock(){if(!this.isTouch&&this.state==="playing"&&document.pointerLockElement!==this.canvas)try{const e=this.canvas.requestPointerLock?.();e?.catch&&e.catch(()=>{})}catch{}}bindEvents(){window.addEventListener("resize",()=>this.resize()),document.addEventListener("keydown",t=>{if(document.getElementById("modal-backdrop")?.classList.contains("active"))return;this.keys[t.code]=!0,t.code==="KeyR"&&this.reload(),t.code==="KeyQ"&&this.dash(),t.code==="KeyE"&&this.pulse(),t.code==="Space"&&(t.preventDefault?.(),this.jump()),(t.code==="ControlLeft"||t.code==="ControlRight"||t.code==="KeyC")&&this.slide(),t.code==="KeyF"&&this.activateOverdrive();const n=/^Digit([1-6])$/.exec(t.code);if(n){const a=this.loadout[Number(n[1])-1];a!==void 0&&this.switchWeapon(a)}const s=/^Key([ZXVB])$/.exec(t.code);s&&this.activateSkill({Z:0,X:1,V:2,B:3}[s[1]]),t.code==="KeyG"&&this.openFieldShop(),(t.code==="KeyP"||t.code==="Escape"&&!document.pointerLockElement)&&(this.state==="playing"?this.pause():this.state==="paused"&&this.resume()),this.handleCheatInput(t)}),document.addEventListener("keyup",t=>{this.keys[t.code]=!1}),document.addEventListener("mousemove",t=>{if(this.state!=="playing"||!this.isTouch&&document.pointerLockElement!==this.canvas)return;const n=Ne.mouseSensitivity,s=Ne.invertY?-1:1;this.yaw-=t.movementX*.0021*n,this.pitch=Tt(this.pitch-t.movementY*.0019*n*s,-1.45,1.45)}),this.canvas.addEventListener("mousedown",t=>{this.state==="playing"&&(this.requestLock(),t.button===0&&(this.firing=!0,this.shotThisHold=!1),t.button===2&&(this.aiming=!0))}),document.addEventListener("mouseup",t=>{t.button===0&&(this.firing=!1,this.shotThisHold=!1),t.button===2&&(this.aiming=!1)}),this.canvas.addEventListener("contextmenu",t=>t.preventDefault()),this.canvas.addEventListener("wheel",t=>{if(this.state!=="playing")return;if(this.aiming&&this.currentScopeType==="sniper"){this.cycleScope();return}const n=t.deltaY>0?1:-1,s=this.loadout.length;if(s<2)return;const a=Math.max(0,this.loadout.indexOf(this.weaponIndex));this.switchWeapon(this.loadout[(a+n+s)%s])},{passive:!0}),document.addEventListener("pointerlockchange",()=>{!this.isTouch&&this.state==="playing"&&document.pointerLockElement!==this.canvas&&this.elapsed>.6&&this.pause()});const e=t=>{this.state==="playing"&&this.pause(t)};document.addEventListener("visibilitychange",()=>{document.hidden&&e("visibility")}),window.addEventListener("blur",()=>e("blur")),window.addEventListener("pagehide",()=>e("pagehide")),window.addEventListener("offline",()=>{this.callbacks.onToast?.(L("toast.offline"),2600)}),window.addEventListener("online",()=>{this.callbacks.onToast?.(L("toast.online"),2e3)}),this.bindTouchControls()}bindTouchControls(){const e=(p,m)=>{try{p.setPointerCapture?.(m)}catch{}},t=document.getElementById("move-stick"),n=t.querySelector("i");let s=null;const a=p=>{const m=t.getBoundingClientRect();let b=p.clientX-(m.left+m.width/2),S=p.clientY-(m.top+m.height/2);const x=Math.hypot(b,S),P=m.width*.34;x>P&&(b*=P/x,S*=P/x),n.style.transform=`translate(${b}px, ${S}px)`,this.touchMove={x:b/P,y:S/P}};t.addEventListener("pointerdown",p=>{p.preventDefault(),e(t,p.pointerId),s=p.pointerId,t.classList.add("engaged"),a(p)},{passive:!1}),document.addEventListener("pointermove",p=>{p.pointerId===s&&(p.preventDefault(),a(p))},{passive:!1});const r=p=>{p.pointerId===s&&(s=null,this.touchMove={x:0,y:0},n.style.transform="",t.classList.remove("engaged"))};document.addEventListener("pointerup",r),document.addEventListener("pointercancel",r);const o=document.getElementById("look-zone"),c=new Map;o.addEventListener("pointerdown",p=>{p.preventDefault(),e(o,p.pointerId),c.set(p.pointerId,{x:p.clientX,y:p.clientY})},{passive:!1});const l=()=>({yaw:(this.isBoard?.0026:.0042)*Ne.touchSensitivity,pitch:(this.isBoard?.0024:.0037)*Ne.touchSensitivity,dirY:Ne.invertY?-1:1}),h=(p,m,b=1)=>{const S=l();this.yaw-=p*S.yaw*b,this.pitch=Tt(this.pitch-m*S.pitch*b*S.dirY,-1.4,1.4)};document.addEventListener("pointermove",p=>{const m=c.get(p.pointerId);!m||this.state!=="playing"||(p.preventDefault(),h(p.clientX-m.x,p.clientY-m.y),c.set(p.pointerId,{x:p.clientX,y:p.clientY}))},{passive:!1});const f=p=>c.delete(p.pointerId);document.addEventListener("pointerup",f),document.addEventListener("pointercancel",f);const d=document.getElementById("mobile-fire"),u=new Map;d.addEventListener("pointerdown",p=>{p.preventDefault(),e(d,p.pointerId),u.set(p.pointerId,{x:p.clientX,y:p.clientY,moved:0}),this.firing=!0,this.shotThisHold=!1,d.classList.add("firing")},{passive:!1}),document.addEventListener("pointermove",p=>{const m=u.get(p.pointerId);if(!m||!Ne.fireLook||this.state!=="playing")return;p.preventDefault();const b=p.clientX-m.x,S=p.clientY-m.y;m.moved+=Math.abs(b)+Math.abs(S),!(m.moved<1.2)&&(h(b,S,Ne.fireLookSensitivity),u.set(p.pointerId,{x:p.clientX,y:p.clientY,moved:0}))},{passive:!1});const g=p=>{u.has(p.pointerId)&&(p.preventDefault(),u.delete(p.pointerId),u.size===0&&(this.firing=!1,this.shotThisHold=!1,d.classList.remove("firing")))};document.addEventListener("pointerup",g),document.addEventListener("pointercancel",g);const v=(p,m)=>{const b=document.getElementById(p);b&&(b.addEventListener("pointerdown",S=>{S.preventDefault(),m()},{passive:!1}),b.addEventListener("contextmenu",S=>S.preventDefault()))};v("mobile-reload",()=>this.reload()),v("mobile-dash",()=>this.dash()),v("mobile-pulse",()=>this.pulse()),v("mobile-switch",()=>{const p=this.loadout.length,m=Math.max(0,this.loadout.indexOf(this.weaponIndex));this.switchWeapon(this.loadout[(m+1)%p])}),v("mobile-jump",()=>this.jump()),v("mobile-slide",()=>this.slide()),v("mobile-overdrive",()=>this.activateOverdrive()),v("mobile-aim",()=>{this.aiming=!this.aiming,document.getElementById("mobile-aim")?.classList.toggle("active",this.aiming)}),v("mobile-scope",()=>this.cycleScope()),v("mobile-cheat",()=>this.toggleCheatConsole()),v("mobile-demo",()=>this.setDemoMode(!this.demoMode)),this.resetTouchState=()=>{s=null,c.clear(),u.clear(),this.touchMove={x:0,y:0},n.style.transform="",t.classList.remove("engaged"),d.classList.remove("firing"),document.getElementById("mobile-aim")?.classList.remove("active")}}setDemoMode(e){this.demoMode=!!e,document.getElementById("mobile-demo")?.classList.toggle("active",this.demoMode),this.callbacks.onToast?.(this.demoMode?L("demo.on"):L("demo.off"),2200),this.callbacks.onDemo?.(this.demoMode)}resize(){this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(innerWidth,innerHeight),this.applyQuality(),this.applyWeaponScale()}startWave(){this.wave+=1,this.intermission=!1,this.waveClearPending=!1,this.waveDamageTaken=0,this.spawnQueue=[],this.assignMission(),this.mode==="gauntlet"&&(this.waveTimeLeft=45);const e=this.mode==="campaign"||this.mode==="gauntlet"?this.difficulty.waves:0;let t=-1;if(e>0?t=tr.reduce((r,o,c)=>this.wave>=Math.ceil(o.at*e)?c:r,-1):this.mode==="endless"?t=Math.min(tr.length-1,Math.floor((this.wave-1)/5)):this.wave===1&&(t=0),t>=0&&t!==this.currentChapter){this.currentChapter=t;const r=tr[t];this.callbacks.onStory?.({title:Mt("ch."+t+".title",r.title),text:Mt("ch."+t+".text",r.text)})}(this.wave===3||this.wave===6||this.wave===9||this.clearedContent&&this.wave%5===0)&&this.spawnFieldVendor();const n=this.difficulty,s=(this.mode==="campaign"||this.mode==="gauntlet")&&this.wave===this.difficulty.waves,a=this.mode==="endless"&&this.wave%5===0;if(s||a){this.spawnQueue.push("boss");const r=Math.min(10,Math.ceil((2+Math.floor(this.wave/2))*n.spawn)),o=["runner","drone","phantom","bomber","tank","turret","medic"];for(let c=0;c<r;c++)this.spawnQueue.push(o[Math.floor(Math.random()*o.length)]);this.callbacks.onAnnounce(L("ann.bossWarden.title"),L("ann.bossWarden.desc"),L("ann.bossWarden.tag"),3200)}else{const r=this.mode==="training"?Math.min(10,4+this.wave):Math.min(30,4+this.wave*2),o=Math.max(3,Math.round(r*n.spawn)),c=this.eliteWave||0;this.eliteWave=0;const l=["runner"];if(this.wave>=2&&l.push("drone","drone"),this.wave>=3&&l.push("phantom"),this.wave>=4&&l.push("tank","turret"),this.wave>=5&&l.push("bomber","medic"),this.wave>=6&&l.push("falcon","falcon"),Ne.enemyV2){const h=Ig(this);this.spawnQueue.push(...Dg(h,l,o));for(let d=0;d<c;d++)this.spawnQueue.push({elite:!0,type:l[Math.floor(Math.random()*l.length)]});const f=L("tpl."+h);this.callbacks.onAnnounce(L("ann.wave.title",{wave:String(this.wave).padStart(2,"0"),tpl:f}),this.wave===1?L("ann.wave.descFirst"):L("tpl."+h+".desc"),L("ann.wave.tag",{tpl:f}),2400)}else{for(let h=0;h<o;h++)this.spawnQueue.push(l[Math.floor(Math.random()*l.length)]);for(let h=0;h<c;h++)this.spawnQueue.push(l[Math.floor(Math.random()*l.length)]);this.callbacks.onAnnounce(L("ann.waveLegacy.title",{wave:String(this.wave).padStart(2,"0")}),this.wave===1?L("ann.waveLegacy.descFirst"):L("ann.waveLegacy.descLater"),L("ann.waveLegacy.tag"),2400)}}if(this.wave>=2&&this.wave%2===0&&this.loadout.length<6){const r=vt.findIndex((o,c)=>!this.loadout.includes(c));r>=0&&this.unlockWeapon(r)}this.spawnTimer=.4,this.audio.wave()}unlockWeapon(e){this.loadout.includes(e)||this.loadout.push(e),this.loadout.sort((t,n)=>t-n),this.unlockedWeapon=Math.max(this.unlockedWeapon,e),this.rollAffixForWeapon(e),this.callbacks.onToast(L("toast.weaponUnlocked",{name:Mt("w."+vt[e].id+".name",vt[e].name),key:this.loadout.indexOf(e)+1}),3500)}spawnEnemy(e){const t=typeof e=="string"?e:e&&e.type||"runner",n=!!(e&&typeof e=="object"&&e.elite),s=ql[t];let a=this.spawnPoints[Math.floor(Math.random()*this.spawnPoints.length)].clone();for(let M=0;M<6&&a.distanceTo(this.player.position)<20;M++)a=this.spawnPoints[Math.floor(Math.random()*this.spawnPoints.length)].clone();a.x+=St(-2.5,2.5),a.z+=St(-2.5,2.5);const r=new lt;r.position.copy(a);const o=t==="phantom",c=new It({color:t==="boss"?3810332:2372152,emissive:s.color,emissiveIntensity:.8,metalness:.8,roughness:.34,transparent:o,opacity:1}),l=new Je({color:s.color,toneMapped:!1,transparent:o,opacity:1}),h=new It({color:791576,metalness:.9,roughness:.28,transparent:o,opacity:1}),f=new It({color:2833216,emissive:s.color,emissiveIntensity:.16,metalness:.86,roughness:.3,transparent:o,opacity:1}),d=new Je({color:16761421,toneMapped:!1,transparent:o,opacity:1}),g=cg(t,{body:c,dark:h,glow:l,accent:f,warning:d}),v=this.difficulty,p={type:t,group:r,material:c,fadeMaterials:[c,l,h,f,d],health:s.health*(1+Math.max(0,this.wave-1)*(t==="boss"?.12:.085))*v.hp,maxHealth:0,speed:s.speed*(1+Math.min(.45,this.wave*.018)),damage:s.damage*(1+this.wave*.026)*v.damage,score:Math.round(s.score*v.score),radius:s.radius,name:s.name,attackCooldown:St(.4,1.3),spawnTime:.85,dead:!1,deathTimer:0,strafe:Math.random()>.5?1:-1,phase:Math.random()*Math.PI*2,hitTimer:0,healthBar:null,barFill:null,phased:!1,phaseTimer:St(1.4,2.8),fuse:0,chargeTimer:0,healTimer:0,slow:0,parts:g.dynamic,height:g.height,baseY:g.baseY,weakpoints:g.weakpoints};p.maxHealth=p.health,t==="boss"&&(p.bossPhase=1,p.p3Timer=0,p.p3Stationary=!1);const m=M=>{M.userData.enemy=p,M.isMesh&&(M.castShadow=!this.isTouch&&!this.lowPower,this.enemyHitMeshes.push(M)),M.children.forEach(m)};g.allMeshes.forEach(M=>{r.add(M),m(M)});const b=new lt,S=t==="boss"?3.2:1.35,x=new ee(new An(S,.085),new Je({color:1054744,transparent:!0,opacity:.85,depthTest:!0})),P=new ee(new An(S,.055),new Je({color:s.color,depthTest:!0}));P.position.z=.005,b.add(x,P),b.position.y=p.height+.35,b.visible=t==="boss",r.add(b),p.healthBar=b,p.barFill=P,p.barHalf=S/2;const _=new Je({color:s.color,transparent:!0,opacity:.46,toneMapped:!1,depthWrite:!1}),C=new ee(new Bn(p.radius*1.2,.026,5,24),_);C.rotation.x=-Math.PI/2,C.position.y=.06;const I=new ee(new Bn(.2+p.height*.15,.016,5,20),_.clone());I.position.y=p.height*.84,I.rotation.x=Math.PI/2.6,r.add(C,I),p.crown=I,p.halo=C,n&&Ne.enemyV2&&(Cg(p),p.halo.material.color.setHex(p.affixColor),p.halo.material.opacity=.72,p.crown.material.color.setHex(p.affixColor),p.crown.material.opacity=.85,this.callbacks.onAnnounce(L("ann.elite.title",{name:L("affix."+p.affixDef.id+".name")}),L("affix."+p.affixDef.id+".desc"),L("ann.elite.tag",{short:L("affix."+p.affixDef.id+".short")}),2600)),r.scale.setScalar(.02),this.scene.add(r),this.enemies.push(p),this.spawnParticles(a.clone().add(new A(0,1.4,0)),s.color,t==="boss"?35:12,3.5)}playFootsteps(e){if(e.stun>0||e.spawnTime>0||!this.audio.enabled||e.group.position.distanceTo(this.player.position)>18)return;const t=["runner","phantom","falcon"].includes(e.type)?"light":["tank","turret","bomber","boss"].includes(e.type)?"heavy":"hover";this._footstepAt=this._footstepAt||{};const n=this.elapsed;n-(this._footstepAt[t]??-1)<.35||(this._footstepAt[t]=n,this.audio.footstep(t))}updateEnemies(e){const t=new A(this.player.position.x,0,this.player.position.z);this.enemySlow=Math.max(0,this.enemySlow-e);const n=this.enemySlow>0?.35:1;for(const s of this.enemies){if(s.crown&&(s.crown.rotation.z+=e*1.3),s.dead){s.deathTimer-=e,s.group.rotation.z+=e*2.4,s.group.scale.multiplyScalar(Math.max(.01,1-e*5)),s.group.position.y-=e*.8,s.deathTimer<=0&&(this.scene.remove(s.group),s.remove=!0);continue}Ne.enemyV2&&s.affixDef&&Pg(s,e,this),s.phase+=e,s.hitTimer-=e,s.stun>0&&(s.stun-=e),s.material.emissiveIntensity=s.hitTimer>0?3.2:s.type==="boss"?1:.8,s.group.children.forEach(l=>{l.userData.spin&&(l.rotation.z+=l.userData.spin*e)});const a=s.parts;if(a&&(a.legs?.forEach((l,h)=>{l.rotation.x=Math.sin(s.phase*7+(h%2?Math.PI:0))*.34}),a.rotors?.forEach((l,h)=>{l.rotation.y+=e*(5+h*1.5)}),a.rings?.forEach((l,h)=>{l.userData.spin||(l.rotation.z+=e*(h%2?-.55:.55))}),a.shards?.forEach((l,h)=>{const f=l.userData.angle+s.phase*.65;l.position.x=Math.cos(f)*.85,l.position.z=Math.sin(f)*.55,l.position.y=l.userData.baseY+Math.sin(s.phase*2+h)*.12,l.rotation.y+=e*1.6}),a.wings?.forEach((l,h)=>{l.rotation.z=Math.sin(s.phase*5+h)*.22}),a.turrets?.forEach(l=>{l.rotation.y=Math.sin(s.phase*.8)*.32}),a.core&&a.core.scale.setScalar(1+Math.sin(s.phase*4.5)*.09)),s.spawnTime>0){s.spawnTime-=e;const l=Tt(1-s.spawnTime/.85,.02,1);s.group.scale.setScalar(l);continue}if(s.group.scale.setScalar(1),s.type==="boss"&&Ne.enemyV2){const l=s.health/s.maxHealth>.66?1:s.health/s.maxHealth>.33?2:3;if(l!==s.bossPhase){s.bossPhase=l;const h={1:Mt("boss.p1.label","直线弹幕"),2:Mt("boss.p2.label","召唤增援"),3:Mt("boss.p3.label","静滞减伤 · 机动增伤")}[l],f=l===3?Mt("boss.p3.desc","静止时减伤、移动时增伤——逼使其机动"):Mt("boss.p2.desc","核心过载，召唤维生单元支援");this.callbacks.onAnnounce(L("ann.wardenPhase.title",{phase:l,label:h}),L("ann.wardenPhase.desc",{desc:f}),L("ann.wardenPhase.tag"),2600)}s.bossPhase===3&&(s.p3Timer-=e,s.p3Timer<=0&&(s.p3Stationary=!s.p3Stationary,s.p3Timer=s.p3Stationary?3.2:2.4))}if(s.type==="phantom"&&(s.phaseTimer-=e,s.phaseTimer<=0&&(s.phased=!s.phased,s.phaseTimer=s.phased?1.05:2.5,s.fadeMaterials.forEach(l=>{l.opacity=s.phased?.16:1}),this.spawnParticles(s.group.position.clone().add(new A(0,1.2,0)),6087167,this.isTouch?4:9,2))),s.type==="bomber"&&s.fuse>0&&(s.fuse-=e,s.material.emissiveIntensity=1.4+Math.sin(s.phase*36)*1.4,Math.random()>.65&&this.spawnParticles(s.group.position.clone().add(new A(0,1.1,0)),16761421,2,1.4),s.fuse<=0)){this.detonateBomber(s);continue}const r=t.clone().sub(new A(s.group.position.x,0,s.group.position.z)),o=r.length();r.normalize(),s.group.rotation.y=Math.atan2(r.x,r.z)+Math.PI,s.attackCooldown-=e;let c=new A;if(s.type==="runner"||s.type==="phantom"||s.type==="falcon")o>1.45&&c.copy(r),o<1.85&&s.attackCooldown<=0&&(this.damagePlayer(s.damage,s.group.position),s.attackCooldown=s.type==="phantom"?.85:s.type==="falcon"?1.1:1,s.group.position.addScaledVector(r,.3));else if(s.type==="bomber")s.fuse<=0&&(o>2.7?c.copy(r):(s.fuse=1.2,this.audio.warning(),this.createPulseEffect(s.group.position.clone(),16757575,4.5)));else if(s.type==="turret")s.chargeTimer>0?(s.chargeTimer-=e,s.material.emissiveIntensity=2+Math.sin(s.phase*30)*1.4,s.chargeTimer<=0&&([-.05,.05].forEach(l=>this.fireEnemyProjectile(s,l,24,s.damage)),s.attackCooldown=2.4,this.audio.enemyShot())):o<46&&s.attackCooldown<=0&&(s.chargeTimer=.65);else if(s.type==="medic"){s.healTimer-=e;const l=15;o>l+4?c.copy(r):o<l-4&&c.copy(r).multiplyScalar(-.7);const h=new A(-r.z,0,r.x).multiplyScalar(s.strafe*.5);if(c.add(h),s.healTimer<=0){let f=null,d=6;for(const u of this.enemies){if(u===s||u.dead||u.type==="medic"||u.spawnTime>0||u.group.position.distanceTo(s.group.position)>11)continue;const g=u.maxHealth-u.health;u.health>u.maxHealth*.7||g>d&&(d=g,f=u)}if(f){if(f.health=Math.min(f.maxHealth,f.health+14),f.barFill&&f.healthBar.visible){const u=Tt(f.health/f.maxHealth,0,1);f.barFill.scale.x=u,f.barFill.position.x=-(1-u)*(f.barHalf||.6)}this.createHealBeam(s.group.position.clone().add(new A(0,1.4,0)),f.group.position.clone().add(new A(0,(f.height||2)*.55,0))),s.healTimer=.9}}}else{const l=s.type==="drone"?13:s.type==="tank"?17:20;o>l+3?c.copy(r):o<l-3&&c.copy(r).multiplyScalar(-.7);const h=new A(-r.z,0,r.x).multiplyScalar(s.strafe*(s.type==="boss"?.45:.75));if(c.add(h),o<(s.type==="boss"?48:36)&&s.attackCooldown<=0)if(s.type==="boss"){const f=s.health<s.maxHealth*.5;f&&!s.enragedSpawned&&(s.enragedSpawned=!0,this.spawnEnemy("medic"),this.spawnEnemy("medic"),this.callbacks.onAnnounce(L("ann.reinforce.title"),L("ann.reinforce.desc"),L("ann.reinforce.tag"),2200));for(let d=-2;d<=2;d++)this.fireEnemyProjectile(s,d*.105,17,s.damage);if(f||Math.random()>.45)for(let d=0;d<10;d++)this.fireEnemyProjectile(s,d/10*Math.PI*2,10,s.damage*.65,!0);s.attackCooldown=f?1.35:2.1}else s.type==="tank"?([-.08,0,.08].forEach(f=>this.fireEnemyProjectile(s,f,13,s.damage)),s.attackCooldown=2.25):(this.fireEnemyProjectile(s,St(-.035,.035),16,s.damage),s.attackCooldown=St(1.3,1.8))}if(Ne.enemyV2&&s.type==="boss"&&s.bossPhase===3&&s.p3Stationary&&c.multiplyScalar(.12),s.stun>0)s.velocity&&s.velocity.multiplyScalar(.6);else if(c.lengthSq()>0){const l=s.slow>0?s.slowMul||.5:1;c.normalize().multiplyScalar(s.speed*l*e*n),this.moveEnemy(s,c),s.velocity||(s.velocity=new A),s.velocity.copy(c).multiplyScalar(1/Math.max(e,.001)),Ne.audioV2&&this.playFootsteps(s)}else s.velocity&&s.velocity.multiplyScalar(.8);s.slow>0&&(s.slow-=e,s.material.emissiveIntensity=Math.max(s.material.emissiveIntensity||0,1.1)),s.baseY&&(s.group.position.y=s.baseY+Math.sin(s.phase*2.1)*.18),s.healthBar.quaternion.copy(this.camera.quaternion)}this._compact(this.enemies)}detonateBomber(e){const t=e.group.position.clone();e.dead=!0,e.deathTimer=.02,e.healthBar.visible=!1,this.enemyHitMeshes=this.enemyHitMeshes.filter(s=>s.userData.enemy!==e),this.spawnParticles(t.clone().add(new A(0,1,0)),16757575,this.isTouch?14:28,6),this.createPulseEffect(t,16752957,6),this.audio.explosion(),this.shake=Math.min(1.3,this.shake+.45);const n=t.distanceTo(this.player.position);n<5.5&&this.damagePlayer(e.damage*(1-n/5.5*.55),t)}addEnergy(e){const t=this.player;t.overdrive>0||(t.energy=Math.min(t.energyMax,t.energy+e*t.energyGain))}activateOverdrive(){const e=this.player;this.state!=="playing"||e.energy<e.energyMax||e.overdrive>0||(e.energy=0,e.overdrive=e.overdriveMax,e.pulseCooldown=Math.min(e.pulseCooldown,2),this.audio.overdrive(),this.createPulseEffect(e.position.clone(),16766044,15),this.callbacks.onAnnounce(L("ann.overdrive.title"),L("ann.overdrive.desc"),L("ann.overdrive.tag"),2200),this.unlockAchievement("overdrive"),this.mission?.id==="overdrive"&&this.addMissionProgress(1))}unlockAchievement(e){if(this.runAchievements.has(e))return;this.runAchievements.add(e);const t=ia.find(n=>n.id===e);t&&(this.audio.achievement(),this.callbacks.onAchievement?.(t))}emitDashWave(){const e=this.player;if(e.dashWave<=0)return;const t=e.position.clone();this.createPulseEffect(t,5568466,5.5),this.audio.pulse();for(const n of this.enemies)n.dead||n.phased||n.group.position.distanceTo(t)<5.5&&this.blastReaches(t,n)&&this.damageEnemy(n,e.dashWave*e.damageMultiplier,n.group.position.clone().sub(t).setY(0).normalize());for(const n of this.barrels)!n.dead&&n.group.position.distanceTo(t)<5.5&&this.damageBarrel(n,60,new A)}castAoe(e,t,n,s,a=0){const r=this.player;this.createPulseEffect(e.clone(),s,t),this.audio.pulse();for(const o of this.enemies)o.dead||o.phased||o.spawnTime>0||o.group.position.distanceTo(e)<=t&&this.blastReaches(e,o)&&(this.damageEnemy(o,n*r.damageMultiplier,o.group.position.clone().sub(e).setY(0).normalize()),a>0&&(o.stun=Math.max(o.stun||0,a)))}activateSkill(e){if(this.state!=="playing")return;const t=this.player.skills[e];if(!t||t.cooldown>0){this.audio.empty?.();return}const n=Bg[t.id];n&&(n(this),t.cooldown=t.max,this.audio.upgrade(),this.mission?.id==="skill"&&this.addMissionProgress(1))}moveEnemy(e,t){const n=e.group.position,s=Tt(n.x+t.x,-65,65);this.collides(s,n.z,e.radius*.7)?e.strafe*=-1:n.x=s;const a=Tt(n.z+t.z,-65,65);this.collides(n.x,a,e.radius*.7)?e.strafe*=-1:n.z=a}fireEnemyProjectile(e,t,n,s,a=!1){const r=e.group.position.clone().add(new A(0,e.type==="boss"?3.1:e.type==="drone"?1.85:1.6,0));let o;a?o=new A(Math.sin(t),0,Math.cos(t)):(o=this.player.position.clone().sub(r).normalize(),o.applyAxisAngle(new A(0,1,0),t));const c=new Je({color:e.type==="drone"?12872703:16738381,toneMapped:!1}),l=new ee(this.sharedProjectileGeometry,c);l.scale.setScalar(e.type==="boss"?1.8:1),l.position.copy(r),this.scene.add(l),this.projectiles.push({mesh:l,velocity:o.multiplyScalar(n),damage:s,life:5,source:e.group.position}),this.audio.enemyShot()}updateProjectiles(e){for(const t of this.projectiles){if(t.life-=e,t.homing){let r=null,o=46;for(const d of this.enemies){if(d.dead||d.phased||d.spawnTime>0)continue;const u=d.group.position.distanceTo(t.mesh.position);u<o&&(o=u,r=d)}if(r){const d=r.group.position.clone().add(new A(0,(r.height||2)*.5,0)).sub(t.mesh.position).normalize().multiplyScalar(t.velocity.length());t.velocity.lerp(d,Math.min(1,e*3.4))}const c=t.mesh.position.clone();t.mesh.position.addScaledVector(t.velocity,e),t.mesh.rotation.x+=e*14;const l=this.segmentBlocked(c,t.mesh.position);l&&t.mesh.position.copy(c);let h=null;for(const d of this.enemies)if(!(d.dead||d.phased)&&d.group.position.distanceTo(t.mesh.position)<d.radius+.9){h=d;break}const f=l||this.collides(t.mesh.position.x,t.mesh.position.z,.2)||Math.abs(t.mesh.position.x)>70||Math.abs(t.mesh.position.z)>70;(h||f||t.life<=0)&&(this.explodeRocket(t),t.life=0),t.life<=0&&(this.scene.remove(t.mesh),t.remove=!0);continue}const n=t.mesh.position.clone();t.mesh.position.addScaledVector(t.velocity,e),t.mesh.rotation.x+=e*8;const s=t.mesh.position,a=this.segmentBlocked(n,s);a&&(s.copy(n),t.life=0),!a&&s.distanceTo(this.player.position)<.65&&(this.damagePlayer(t.damage,t.source),t.life=0),(this.collides(s.x,s.z,.05)||Math.abs(s.x)>70||Math.abs(s.z)>70)&&(t.life=0),t.life<=0&&(this.spawnParticles(s,16737877,4,1.5),this.scene.remove(t.mesh),t.remove=!0)}this._compact(this.projectiles)}updatePlayer(e){const t=this.player;t.dashCooldown=Math.max(0,t.dashCooldown-e),t.pulseCooldown=Math.max(0,t.pulseCooldown-e),t.invulnerable=Math.max(0,t.invulnerable-e),t.overdrive=Math.max(0,t.overdrive-e);for(const z of t.skills)z.cooldown=Math.max(0,z.cooldown-e);t.nanite>0&&(t.health=Math.min(t.maxHealth,t.health+t.nanite*e)),t.medTime>0&&(t.medTime-=e,t.health=Math.min(t.maxHealth,t.health+t.medRate*e)),t.skillBuff>0&&(t.skillBuff-=e,t.skillBuff<=0&&(t.skillDmg=1,t.skillFire=1)),t.lastDamage+=e,t.lastDamage>t.shieldDelay&&t.shield<t.maxShield&&(t.shield=Math.min(t.maxShield,t.shield+t.shieldRegen*e)),this.weaponCooldown=Math.max(0,this.weaponCooldown-e),this.switchTimer=Math.max(0,this.switchTimer-e),this.muzzleTimer=Math.max(0,this.muzzleTimer-e),this.muzzleLight.intensity=this.muzzleTimer>0?5:0,this.reloadTimer>0&&(this.reloadTimer-=e,this.reloadTimer<=0&&this.finishReload());const n=(this.keys.KeyW?1:0)-(this.keys.KeyS?1:0)-(this.touchMove?.y||0),s=(this.keys.KeyD?1:0)-(this.keys.KeyA?1:0)+(this.touchMove?.x||0),a=new A(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),r=new A(Math.cos(this.yaw),0,-Math.sin(this.yaw)),o=a.multiplyScalar(n).add(r.multiplyScalar(s));o.lengthSq()>1&&o.normalize();const c=(this.keys.ShiftLeft||this.keys.ShiftRight)&&n>0,l=t;l.grounded||(l.jumpVel-=21*e,l.jumpY+=l.jumpVel*e,l.jumpY<=0&&(l.jumpY=0,l.jumpVel=0,l.grounded=!0,this.landKick=.45)),this.landKick=Math.max(0,this.landKick-e*2.2),l.slideTime>0&&(l.slideTime-=e),l.slideCooldown=Math.max(0,l.slideCooldown-e);const h=l.slideTime>0;this.sprintBlend=Lt(this.sprintBlend,c?1:0,1-Math.exp(-e*8)),this.slideBlend=Lt(this.slideBlend,h?1:0,1-Math.exp(-e*12)),this.aimBlend=Lt(this.aimBlend,this.aiming?1:0,1-Math.exp(-e*11)),this.hitComboTimer>0&&(this.hitComboTimer-=e,this.hitComboTimer<=0&&(this.hitCombo=0));let f=6.6*t.speedMultiplier*(1+this.sprintBlend*.5)*(1-this.aimBlend*.28)*(t.overdrive>0?1.2:1)*(h?1.35:1);h&&l.slideDir&&o.copy(l.slideDir),t.dashTime>0&&(t.dashTime-=e,f=25,o.lengthSq()===0&&o.copy(new A(-Math.sin(this.yaw),0,-Math.cos(this.yaw))),Math.random()>.4&&this.spawnParticles(t.position.clone().add(new A(0,-.7,0)),5568466,1,.7)),this.dashActive&&t.dashTime<=0&&this.emitDashWave(),this.dashActive=t.dashTime>0;const d=o.multiplyScalar(f);t.velocity.lerp(d,1-Math.exp(-e*(t.dashTime>0?25:12))),this.movePlayer(t.velocity.x*e,t.velocity.z*e);const u=t.velocity.length()>.4,g=u?Math.sin(this.elapsed*(c?14:10))*(.025+this.sprintBlend*.02)*(1-this.slideBlend*.6):0,v=1.7+l.jumpY-this.slideBlend*.72-this.landKick*.12;if(this.camera.position.set(t.position.x,v+g,t.position.z),this.shake>0){this.shake=Math.max(0,this.shake-e*2.5);const z=.08*_g();this.camera.position.x+=St(-1,1)*this.shake*z,this.camera.position.y+=St(-1,1)*this.shake*z}this.updateAimAssist(e),this.camera.rotation.set(this.pitch,this.yaw,0);const p=72+this.sprintBlend*6+this.slideBlend*8,m=this.currentScopeType==="sniper"?this.sniperZoom:this.currentScopeType==="scope5"?5:this.currentScopeType==="scope3"?3:1.25,b=Lt(p,Math.max(16,p/m),this.aimBlend);this.camera.fov=Lt(this.camera.fov,b,1-Math.exp(-e*10)),this.camera.updateProjectionMatrix();const S=13*(Ne.feelV2?Ne.feelRecoilRecover/100:1)*(this.weaponState[this.weaponIndex].recoilRecoverMul||1);this.weaponRecoil=Lt(this.weaponRecoil,0,1-Math.exp(-e*S)),this.updateWeaponParts(e),this.isBoard&&this.weaponState[this.weaponIndex].ammo===0&&!t.overdrive&&this.reloadTimer<=0&&this.reload(),this.updateDemoAim(e);const x=this.isTouch&&innerHeight>innerWidth,P=Lt(x?.17:.36,0,this.aimBlend),_=Lt(x?-.28:-.31,-.2,this.aimBlend),C=this.elapsed*(6+this.sprintBlend*3),I=u?Math.sin(C)*(.012+this.sprintBlend*.024)*(1-this.aimBlend):0,M=u?Math.abs(Math.cos(C))*(.008+this.sprintBlend*.02)*(1-this.aimBlend):0,E=this.sprintBlend*.11*(1-this.aimBlend),D=this.slideBlend*.16;this.weaponRoot.position.x=Lt(this.weaponRoot.position.x,P+I,1-Math.exp(-e*12)),this.weaponRoot.position.y=Lt(this.weaponRoot.position.y,_+g*.6-E-D+M,1-Math.exp(-e*12)),this.weaponRoot.position.z=-.62+this.weaponRecoil*.13+this.aimBlend*.08,this.weaponRoot.rotation.x=this.weaponRecoil*.1+(this.reloadTimer>0?Math.sin(this.reloadTimer*4)*.35:0)+this.sprintBlend*.2*(1-this.aimBlend)+this.slideBlend*.3,this.weaponRoot.rotation.y=this.slideBlend*.12,this.weaponRoot.rotation.z=(u?Math.sin(this.elapsed*5)*.012:0)+this.sprintBlend*.05+this.slideBlend*.16;const O=document.getElementById("red-dot");O&&(O.style.opacity=String(this.aimBlend)),this.viewHands&&(this.viewHands.position.y=Lt(this.viewHands.position.y,-this.slideBlend*.1-this.sprintBlend*.04,1-Math.exp(-e*10))),this.firing&&(vt[this.weaponIndex].auto||this.cheats.auto||!this.shotThisHold)&&this.fireWeapon(),this.comboTimer>0?this.comboTimer-=e:this.combo=Lt(this.combo,1,e*3)}pickDemoTarget(e){let t=null,n=1/0;const s=new A;for(const a of this.enemies){if(a.dead||a.phased||(this.getAimPoint(a,s),!this.hasLineOfSight(e,s)))continue;const r=s.distanceTo(e);r<n&&(n=r,t=s.clone())}return t}updateDemoAim(e){if(!this.demoMode||this.state!=="playing")return;const t=this.camera.getWorldPosition(new A),n=this.pickDemoTarget(t);if(!n){this.firing=!1;return}const s=n.x-t.x,a=n.z-t.z;let o=Math.atan2(-s,-a)-this.yaw;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;this.yaw+=o*Math.min(1,e*3.4);const c=Math.hypot(s,a);this.pitch=Lt(this.pitch,Math.atan2(n.y-t.y,c),Math.min(1,e*3)),this.firing=!0}handleCheatInput(e){if(e.code==="Backquote"){e.preventDefault?.(),this.toggleCheatConsole();return}const t=e.key;if(t&&t.length===1&&/[a-zA-Z]/.test(t)){this.cheatBuffer=(this.cheatBuffer+t.toLowerCase()).slice(-26);for(const n in Wl)if(this.cheatBuffer.endsWith(n)){this.applyCheat(n),this.cheatBuffer="";break}}this.konami.push(e.code),this.konami.length>12&&this.konami.shift(),this.konami.slice(-Xl.length).join(",")===Xl.join(",")&&(this.konami=[],this.toggleCheatConsole(!0),this.cheatToast("作弊码清单已展开 // ↑↑↓↓←→←→BA 或输入 HELP"))}markCheated(){this.cheated=!0,this.refreshCheatBadge()}applyCheat(e){const t=Wl[e];if(!t)return;if(t==="help"){this.toggleCheatConsole(!0),this.cheatToast(Jn.help);return}if(t==="purge"){this.cheatPurge(),this.cheatToast(Jn.purge+" 已执行"),this.markCheated();return}if(t==="arsenal"){this.loadout=vt.map((s,a)=>a),this.unlockedWeapon=vt.length-1,this.updateHUD(!0),this.cheatToast(Jn.arsenal),this.markCheated();return}if(t==="recharge"){this.cheatRecharge(),this.cheatToast(Jn.recharge),this.markCheated();return}if(t==="overbound"){Object.keys(this.cheats).forEach(s=>{this.cheats[s]=!0}),this.cheatToast(Jn.overbound),this.refreshCheatBadge(),this.refreshCheatButtons(),this.markCheated();return}if(t==="standdown"){Object.keys(this.cheats).forEach(s=>{this.cheats[s]=!1}),this.firing=!1,this.aimTarget=null,this.updateLockReticle(null),this.cheatToast(Jn.standdown),this.refreshCheatBadge(),this.refreshCheatButtons();return}const n=this.cheats[t];this.cheats[t]=!n,t==="auto"&&n&&(this.firing=!1),t==="lock"&&n&&(this.aimTarget=null,this.updateLockReticle(null)),this.cheats[t]&&this.markCheated(),this.cheatToast((this.cheats[t]?"已激活 // ":"已解除 // ")+Jn[t]),this.refreshCheatBadge(),this.refreshCheatButtons()}getAimPoint(e,t=new A){const n=e.weakpoints&&e.weakpoints[0];if(n&&e.spawnTime<=0&&e.group.scale.x>.9)return n.updateWorldMatrix(!0,!1),n.getWorldPosition(t);const s=e.height||2.2,a=e.baseY||0,r=e.group.position;return t.set(r.x,r.y+Math.max(a+.45,s*.7),r.z)}hasLineOfSight(e,t,n=.4){const s=t.clone().sub(e),a=s.length();return a<=n?!0:(s.normalize(),this.losRay.set(e,s),this.losRay.far=a-n,this.losRay.intersectObjects(this.worldColliders,!1).length===0)}blastReaches(e,t){const n=e.clone();return n.y=Math.max(.9,n.y+.6),this.hasLineOfSight(n,this.getAimPoint(t),.9)}segmentBlocked(e,t,n=.12){const s=t.clone().sub(e),a=s.length();return a<=n?!1:(s.normalize(),this.losRay.set(e,s),this.losRay.far=a,this.losRay.intersectObjects(this.worldColliders,!1).length>0)}findTolerantHit(e,t,n){let s=null,a=1/0;const r=new A,o=new A;for(const c of this.enemies){if(c.dead||c.phased||c.spawnTime>0)continue;this.getAimPoint(c,r),o.copy(r).sub(e);const l=o.dot(t);if(l<=0||l>n)continue;const h=o.addScaledVector(t,-l).length(),f=(c.radius||.6)*.45+.07;h>f||this.hasLineOfSight(e,r)&&l<a&&(a=l,s=c)}return s}applyXray(){const e=!!this.cheats.wall;if(this.xrayState!==e){this.xrayState=e;for(const t of this.enemies)t.fadeMaterials.forEach(n=>{n.depthTest=!e,n.needsUpdate=!0}),t.healthBar&&(t.healthBar.children.forEach(n=>{n.material.depthTest=!e,n.material.needsUpdate=!0}),t.healthBar.renderOrder=e?999:0)}for(const t of this.enemies)t.dead||!t.healthBar||(t.healthBar.visible=e||t.health<t.maxHealth)}updateAimAssist(e){const t=this.player.aimAssistLevel,n=Ol();if(!t||n<=0||this.cheats.lock||this.cheats.auto||this.demoMode)return;const s=this.camera.getWorldPosition(new A),a=this.camera.getWorldDirection(new A),r=Qi.degToRad(10+3*(t-1))*n,o=(34+6*(t-1))*(.5+n*.5);let c=null,l=1/0;const h=new A;for(const x of this.enemies){if(x.dead||x.phased||x.spawnTime>0||(this.getAimPoint(x,h),!this.hasLineOfSight(s,h)))continue;const P=h.clone().sub(s);if(P.length()>o)continue;P.normalize();const C=Math.acos(Tt(a.dot(P),-1,1));C<r&&C<l&&(l=C,c=h.clone())}if(!c)return;const f=c.x-s.x,d=c.y-s.y,u=c.z-s.z,g=Math.atan2(-f,-u),v=Math.atan2(d,Math.hypot(f,u));let p=g-this.yaw;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;const m=v-this.pitch,b=1-Math.exp(-e*6),S=Qi.degToRad(14)*e;this.yaw+=Tt(p*b,-S,S),this.pitch+=Tt(m*b,-S,S)}updateCheats(e){const t=this.cheats;if(this.applyXray(),t.lock||t.auto){const n=this.camera.getWorldPosition(new A),s=this.camera.getWorldDirection(new A),a=this.pickCheatTarget(n,s);if(this.aimTarget=a,a){const r=this.getAimPoint(a),o=r.x-n.x,c=r.y-n.y,l=r.z-n.z;let f=Math.atan2(-o,-l)-this.yaw;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;const d=Math.abs(f),u=9+Math.min(12,d*4);this.yaw+=f*(1-Math.exp(-e*u));const g=Math.hypot(o,l),p=Math.atan2(c,g)-this.pitch,m=9+Math.min(12,Math.abs(p)*4);if(this.pitch+=p*(1-Math.exp(-e*m)),this.camera.rotation.set(this.pitch,this.yaw,0),this.camera.updateMatrixWorld(!0),t.auto){const b=this.camera.getWorldDirection(new A),S=r.clone().sub(n).normalize(),x=Math.acos(Tt(b.dot(S),-1,1))<Qi.degToRad(3);this.firing=x&&this.hasLineOfSight(n,r)}}else t.auto&&(this.firing=!1);this.updateLockReticle(a)}else this.aimTarget=null,this.updateLockReticle(null);if(this.cheatToastTimer>0&&(this.cheatToastTimer-=e,this.cheatToastTimer<=0)){const n=document.getElementById("cheat-toast");n&&n.classList.remove("show")}}pickCheatTarget(e,t=null){const n=[],s=t?t.clone().normalize():null;for(const r of this.enemies){if(r.dead||r.phased)continue;const o=this.getAimPoint(r),c=o.distanceTo(e);if(c>95||!this.hasLineOfSight(e,o))continue;let l=0;if(s){const u=o.clone().sub(e).normalize();l=Math.acos(Tt(s.dot(u),-1,1))}const h=l<Math.PI*.5,f=r.health/r.maxHealth,d=l*6+c*.12+(r.spawnTime>0?6:0)-(1-f)*5+(h?0:40);n.push({enemy:r,dist:c,score:d})}if(!n.length)return null;n.sort((r,o)=>r.score-o.score);const a=this.aimTarget;if(a&&!a.dead&&!a.phased){const r=n.find(o=>o.enemy===a);if(r&&r.score<=n[0].score+5)return a}return n[0].enemy}updateLockReticle(e){const t=document.getElementById("lock-reticle");if(!t)return;if(!e){t.classList.remove("show");return}const n=this.getAimPoint(e).project(this.camera);if(n.z>1){t.classList.remove("show");return}t.style.left=`${(n.x*.5+.5)*innerWidth}px`,t.style.top=`${(-n.y*.5+.5)*innerHeight}px`,t.classList.add("show")}cheatPurge(){for(const e of this.enemies)e.dead||this.damageEnemy(e,99999,new A(0,1,0),{critical:!0,critRoll:!0});this.spawnParticles(this.camera.getWorldPosition(new A),16731501,26,5),this.audio.explosion(),this.shake=Math.min(1.3,this.shake+.5)}cheatRecharge(){this.player.health=this.player.maxHealth,this.player.shield=this.player.maxShield,this.player.energy=this.player.energyMax;for(let e=0;e<vt.length;e++)this.weaponState[e].ammo=this.magSize(e),this.weaponState[e].reserve=vt[e].reserve,this.weaponState[e].firstShotUsed=!1;this.updateHUD(!0)}refreshCheatBadge(){const e=document.getElementById("cheat-badge");if(!e)return;const t=Object.keys(this.cheats).filter(s=>this.cheats[s]);if(t.length===0){e.classList.remove("show");return}const n=this.cheated?' <em class="unranked">非正规对局 // UNRANKED</em>':"";e.innerHTML="<b>越界协议 // OVERBOUND</b>"+n+t.map(s=>`<span>${Og[s]}</span>`).join(""),e.classList.add("show")}toggleCheatConsole(e){const t=document.getElementById("cheat-console");if(!t)return;const n=e!==void 0?e:!t.classList.contains("active");t.classList.toggle("active",n),n&&this.refreshCheatButtons()}refreshCheatButtons(){const e=document.getElementById("cheat-buttons");e&&e.querySelectorAll("[data-cheat-key]").forEach(t=>{const n=t.dataset.cheatKey;t.classList.toggle("active",!!this.cheats[n])})}cheatToast(e){this.cheatToastTimer=2.4;const t=document.getElementById("cheat-toast");t&&(t.textContent=e,t.classList.add("show"))}movePlayer(e,t){const n=this.player.position,s=Tt(n.x+e,-66.5,66.5);this.collides(s,n.z,.48)||(n.x=s);const a=Tt(n.z+t,-66.5,66.5);this.collides(n.x,a,.48)||(n.z=a)}collides(e,t,n){return this.obstacles.some(s=>e+n>s.minX&&e-n<s.maxX&&t+n>s.minZ&&t-n<s.maxZ)}visualKickFor(e){return e.id==="shotgun"?1:e.id==="rail"?1.25:e.id==="arc"?.45:.32}controlPitchFor(e){return e.id==="shotgun"?.025:e.id==="rail"?.018:.004}applyVisualRecoil(e){const t=this.visualKickFor(e)*(Ne.feelVisualRecoil/100);this.weaponRecoil=Math.min(1.5,this.weaponRecoil+t)}applyControlRecoil(e){const t=this.controlPitchFor(e)*(Ne.feelControlRecoil/100);this.pitch=Tt(this.pitch+t,-1.45,1.45)}fireWeapon(){if(this.state!=="playing"||this.weaponCooldown>0||this.reloadTimer>0||this.switchTimer>0||this.player.dashTime>0)return;const e=vt[this.weaponIndex],t=this.weaponState[this.weaponIndex],n=this.player,s=n.overdrive>0,a=this.camera.getWorldPosition(new A),r=this.camera.getWorldDirection(new A),o=s||this.cheats.ammo;if(t.ammo<=0&&!o){this.audio.empty(),this.weaponCooldown=.25,this.shotThisHold=!0,this.reload();return}o||(t.ammo-=1),this.shotsFired+=1,this.shotThisHold=!0;let c=n.fireRateMultiplier*(s?1.6:1);if(n.adrenaline&&n.health<n.maxHealth*.4&&(c*=1.3),this.weaponCooldown=1/(e.fireRate*c*n.skillFire),Ne.affixV2&&t.burst>0&&(this._shotInBurst=(this._shotInBurst||0)+1,this._shotInBurst>=t.burst&&(this.weaponCooldown=Math.max(this.weaponCooldown,.16),this._shotInBurst=0)),Ne.feelV2?(this.applyVisualRecoil(e),this.applyControlRecoil(e)):(this.weaponRecoil=Math.min(1.5,this.weaponRecoil+this.visualKickFor(e)),this.pitch=Tt(this.pitch+this.controlPitchFor(e),-1.45,1.45)),e.rocket){this.audio.shot("rocket"),this.fireRocket(r,e.damage*this.player.damageMultiplier*(s?1.5:1));return}if(this.muzzleTimer=.055*(Ne.feelV2?Ne.feelMuzzle/100:1),this.audio.shot(e.id),this.isTouch){const u=this.getAimAssist(a,r);u&&r.copy(u)}else if(this.player.aimAssistLevel>0){const u=this.getAimAssist(a,r,this.player.aimAssistLevel);u&&r.copy(u)}let l=!1,h=!1,f="normal";const d=Ne.affixV2&&t.firstShotMul&&t.firstShotMul!==1&&!t.firstShotUsed;d&&(t.firstShotUsed=!0);for(let u=0;u<e.pellets;u++){const g=r.clone(),v=e.spread*(this.aiming?.45:1)*(t.spreadMul||1);g.x+=St(-v,v),g.y+=St(-v,v),g.z+=St(-v,v),g.normalize(),this.raycaster.set(a,g),this.raycaster.far=e.range;const p=this.raycaster.intersectObjects(this.worldColliders,!1),m=p.length?p[0].distance:e.range;let b=this.raycaster.intersectObjects(this.enemyHitMeshes,!1).filter(C=>{const I=C.object.userData.enemy;return I&&!I.dead&&!I.phased&&C.distance<m});if(!b.length&&!e.rocket){const C=this.findTolerantHit(a,g,m);if(C){const I=this.getAimPoint(C).clone();b=[{object:{userData:{enemy:C,critical:!!C.weakpoints?.length}},point:I,distance:a.distanceTo(I),tolerant:!0}]}}const S=this.raycaster.intersectObjects(this.barrelMeshes,!1).filter(C=>{const I=C.object.userData.barrel;return I&&!I.dead&&C.distance<m}),x=b.length?b[0].distance:1/0,P=S.length?S[0].distance:1/0;let _=a.clone().addScaledVector(g,m);if(p.length&&(_=p[0].point),P<m&&P<=x)_=S[0].point,this.damageBarrel(S[0].object.userData.barrel,e.damage*this.player.damageMultiplier*(s?1.5:1),g),this.spawnParticles(_,16753226,3,1.3);else if(b.length){l=!0;const C=[];for(const I of b){const M=I.object.userData.enemy;if(C.includes(M))continue;C.push(M);const E=I.object.userData.critical;let D=Math.random()<n.critChance+(e.critBonus||0);n.critProtocol&&this.shotsFired>0&&this.shotsFired%7===0&&(D=!0);const O=d?t.firstShotMul:1,z=e.damage*n.damageMultiplier*(s?1.5:1)*n.skillDmg*(E?1.65*(1+(n.weakpointBonus||0)):1)*(D?n.critMultiplier:1)*O;this.mission?.id==="headshot"&&I.object.userData.critical&&this.addMissionProgress();const j=!!(e.frost||e.chain),$=this.damageEnemy(M,z,g,{critical:!!(E||D),critRoll:D,element:j}),Y=$?"kill":j?"element":E||D?"critical":"normal";if(Gl[Y]>Gl[f]&&(f=Y),e.chain&&this.chainLightning(M,I.point,z,e.chain+n.chainBonus,new Set(C)),e.frost?(M.slow=Math.max(M.slow||0,e.slowDuration*(n.frostDuration||1)),M.slowMul=Math.max(.2,e.slowStrength*(n.frostSlow||1)),this.spawnParticles(I.point,10479871,5,1.6)):Ne.affixV2&&t.frostOnHit&&(M.slow=Math.max(M.slow||0,t.frostDur||.4),M.slowMul=Math.max(.2,.5),this.spawnParticles(I.point,10479871,5,1.6)),h=h||$,!e.pierce){_=I.point;break}}this.spawnParticles(_,Ne.feedbackV2?Fg[f]:9437168,e.id==="rail"?10:4,2.2)}else p.length&&this.spawnParticles(_,7055e3,3,1.3);(u===0||e.id==="shotgun")&&this.createTracer(a,_,e.id==="rail"?7523071:e.id==="shotgun"?16757860:e.id==="arc"?8251647:7471067,e.id==="rail"?.22:.07)}l?(this.missStreak=0,this.shotsHit+=1,this.addEnergy(1.4),Ne.feedbackV2?f==="critical"?this.audio.critHit():f==="element"?this.audio.elementHit():f!=="kill"&&this.audio.hit():this.audio.hit(),this.callbacks.onHit(Ne.feedbackV2?{kill:h,kind:f,critical:f==="critical",element:f==="element"}:h)):this.missStreak=Math.min(9,this.missStreak+1)}fireRocket(e,t){const n=this.camera.getWorldPosition(new A).addScaledVector(e,1),s=new ee(this.sharedProjectileGeometry,new Je({color:16747069,toneMapped:!1}));s.scale.setScalar(1.9),s.position.copy(n),this.scene.add(s),this.projectiles.push({mesh:s,velocity:e.clone().multiplyScalar(36),damage:t,aoe:vt[4].aoe,life:4.5,homing:!0,rocket:!0,source:n.clone()})}explodeRocket(e){const t=e.mesh.position.clone();this.scene.remove(e.mesh);const n=e.aoe;this.spawnParticles(t,16742973,this.isTouch?16:30,6),this.createPulseEffect(t,16747069,n),this.audio.explosion(),this.shake=Math.min(1.3,this.shake+.4);let s=0;for(const a of this.enemies){if(a.dead||a.phased)continue;const r=a.group.position.distanceTo(t);r<n+a.radius&&this.blastReaches(t,a)&&this.damageEnemy(a,e.damage*(1-r/(n+a.radius)*.4),t.clone().sub(a.group.position).setY(0).normalize())&&(s+=1)}for(const a of this.barrels)!a.dead&&a.group.position.distanceTo(t)<n+1&&this.damageBarrel(a,999,new A);s>0&&this.unlockAchievement("hive")}damageBarrel(e,t,n){if(!e.dead){if(e.health-=t,e.health<=0){this.explodeBarrel(e);return}e.flash=.12,e.bodyMaterial&&(e.bodyMaterial.emissiveIntensity=2.4)}}explodeBarrel(e){if(e.dead)return;e.dead=!0;const t=e.group.position.clone();e.group.removeFromParent(),this.barrelMeshes=this.barrelMeshes.filter(a=>a.userData.barrel!==e),this.obstacles=this.obstacles.filter(a=>a!==e.box),this.spawnParticles(t.clone().add(new A(0,.8,0)),16753226,this.isTouch?18:34,7),this.createPulseEffect(t,16742973,6),this.audio.explosion(),this.shake=Math.min(1.4,this.shake+.5);const n=5.5;let s=0;for(const a of this.enemies){if(a.dead)continue;const r=a.group.position.distanceTo(t);r<n+a.radius&&this.blastReaches(t,a)&&this.damageEnemy(a,120*(1-r/(n+a.radius)*.5),t.clone().sub(a.group.position).setY(0).normalize())&&(s+=1)}t.distanceTo(this.player.position)<4.5&&this.damagePlayer(34*(1-t.distanceTo(this.player.position)/4.5*.6),t);for(const a of this.barrels)!a.dead&&a!==e&&a.group.position.distanceTo(t)<4.5&&this.damageBarrel(a,999,new A);this.mission?.id==="barrel"&&s>0&&this.addMissionProgress(s),s>=2&&this.unlockAchievement("barrel")}createHealBeam(e,t){const n=new wt().setFromPoints([e,t]),s=new es({color:7077808,transparent:!0,opacity:1,blending:rn,depthWrite:!1,toneMapped:!1}),a=new Ks(n,s);this.scene.add(a),this.tracers.push({line:a,life:.25,maxLife:.25})}updateBarrels(e){for(const t of this.barrels)t.dead||t.flash<=0||(t.flash-=e,t.flash<=0&&t.bodyMaterial&&(t.bodyMaterial.emissiveIntensity=.5))}chainLightning(e,t,n,s,a){if(s<=0)return 0;let r=t.clone(),o=0;for(let c=0;c<s;c++){let l=null,h=11;for(const d of this.enemies){if(d.dead||d.phased||a.has(d))continue;const u=d.group.position.distanceTo(r);u>=h||!this.hasLineOfSight(r,this.getAimPoint(d),.7)||(h=u,l=d)}if(!l)break;a.add(l);const f=l.group.position.clone().add(new A(0,l.height*.5,0));this.createArc(r,f,8251647),this.damageEnemy(l,n*Math.pow(.72,c+1)*this.player.chainDamage,f.clone().sub(r).normalize()),r=f,o+=1}return o>=3&&this.unlockAchievement("arc-chain"),o}createArc(e,t,n){const s=[];for(let l=0;l<=6;l++){const h=e.clone().lerp(t,l/6);l>0&&l<6&&h.add(new A(St(-.35,.35),St(-.35,.35),St(-.35,.35))),s.push(h)}const r=new wt().setFromPoints(s),o=new es({color:n,transparent:!0,opacity:1,blending:rn,depthWrite:!1,toneMapped:!1}),c=new Ks(r,o);this.scene.add(c),this.tracers.push({line:c,life:.18,maxLife:.18})}getAimAssist(e,t,n=0){const s=Ol();if(s<=0)return null;const r=((this.isBoard?.13:.08)+n*.02)*s,c=((this.isBoard?46:32)+n*6)*(.5+s*.5);let l=null,h=r;for(const f of this.enemies){if(f.dead||f.spawnTime>0||f.phased)continue;const d=this.getAimPoint(f);if(!this.hasLineOfSight(e,d))continue;const u=d.sub(e);if(u.length()>c)continue;u.normalize();const v=Math.acos(Tt(t.dot(u),-1,1));v<h&&(h=v,l=u)}return l}damageEnemy(e,t,n,s={}){if(e.dead)return!1;let a=t;this.player.executeBonus>1&&e.health/e.maxHealth<this.player.executeThreshold&&(a*=this.player.executeBonus),s.critRoll&&(this.critCount+=1,this.critCount>=10&&this.unlockAchievement("crit-10")),this.mission?.id==="crit"&&s.critRoll&&this.addMissionProgress(),this.mission?.id==="combo"&&this.hitCombo>=this.mission.target&&this.addMissionProgress(this.mission.target),Ne.enemyV2&&e.affixDef&&(a=Rg(e,a,s)),Ne.enemyV2&&e.type==="boss"&&e.bossPhase===3&&(a*=e.p3Stationary?.6:1.4),e.health-=a,this.hitCombo=(this.hitCombo||0)+1,this.hitComboTimer=3.2+(this.player.comboHold||0),this.hitCombo>=15&&this.unlockAchievement("combo-15"),[10,25,50,100].includes(this.hitCombo)&&(this.callbacks.onAnnounce?.(L("ann.combo.title",{n:this.hitCombo}),L("ann.combo.desc"),L("ann.combo.tag"),1500),this.audio.achievement()),this.hitStop=Math.max(this.hitStop||0,s.critical?.05:.022),this.shake=Math.min(1.2,this.shake+(s.critical?.2:.07)),e.hitTimer=.07;const r=e.health<e.maxHealth;e.healthBar.visible=e.type==="boss"||r;const o=Tt(e.health/e.maxHealth,0,1);e.barFill.scale.x=o,e.barFill.position.x=-(1-o)*(e.barHalf||.6);const c=e.health<=0,l=Ne.feedbackV2?c?"kill":s.element?"element":s.critical?"critical":"normal":"normal";return this.showDamageNumber(e,a,!!s.critical,c,l),c?(this.killEnemy(e,n),!0):!1}showDamageNumber(e,t,n,s,a="normal"){const r=this.callbacks.onDamageNumber;if(!r)return;const o=e.group.position.clone().add(new A(St(-.3,.3),e.height*.6,0));o.project(this.camera),!(o.z<-1||o.z>1)&&r({amount:Math.round(t),x:(o.x*.5+.5)*innerWidth,y:(-o.y*.5+.5)*innerHeight,critical:n,kill:s,kind:a,combo:this.hitCombo||0})}killEnemy(e,t=new A){if(e.dead)return;e.dead=!0,e.deathTimer=e.type==="boss"?1.4:.5,e.healthBar.visible=!1,this.enemyHitMeshes=this.enemyHitMeshes.filter(o=>o.userData.enemy!==e),this.kills+=1,this.combo=Math.min(4,this.combo+(e.type==="boss"?1:.2)),this.comboTimer=4+(this.player.comboHold||0),this.comboPeak=Math.max(this.comboPeak,this.combo),this.addEnergy(6),this.unlockAchievement("first-blood"),this.combo>=2.5&&this.unlockAchievement("combo-master"),e.type==="bomber"&&this.unlockAchievement("defuser"),e.type==="medic"&&this.unlockAchievement("medic-down"),e.type==="falcon"&&(this.falconKills=(this.falconKills||0)+1,this.falconKills>=8&&this.unlockAchievement("falconer")),e.slow>0&&(this.frostKills=(this.frostKills||0)+1,this.frostKills>=15&&this.unlockAchievement("frostbite"));const n=Math.floor(e.score*this.combo*(1+(this.player.scoreBonus||0)));this.score+=n,this.credits+=Math.round(e.score*.12),this.mode==="gauntlet"&&(this.waveTimeLeft=Math.min(90,this.waveTimeLeft+2.5)),this.mission?.id==="kills"&&this.addMissionProgress(),this.player.health=Math.min(this.player.maxHealth,this.player.health+this.player.killHeal),this.player.shield=Math.min(this.player.maxShield,this.player.shield+this.player.killHeal*.75+this.player.killShield),this.player.siphon&&(this.player.pulseCooldown=Math.max(0,this.player.pulseCooldown-1.2));const s=e.group.position.clone().add(new A(0,e.type==="boss"?3:1.1,0));this.spawnParticles(s,ql[e.type].color,e.type==="boss"?70:20,e.type==="boss"?8:4.5),e.type==="boss"?(this.audio.explosion(),this.shake=2,this.createPulseEffect(s,16742229,16)):this.audio.kill(),this.callbacks.onKill(e.name,n);const a=this.weaponState.reduce((o,c)=>o+c.ammo+c.reserve,0),r=(this.mode==="training"?.35:.24)*this.difficulty.drop;if(e.type!=="boss"&&(Math.random()<r||a<25)){const o=Math.random();let c=this.player.health<this.player.maxHealth*.55&&o<.5||o<.34?"health":o<.67?"shield":"ammo";a<25&&(c="ammo"),this.spawnPickup(e.group.position,c)}}magSize(e){const t=vt[e],n=this.weaponState[e];return Math.round(t.magazine*(n&&n.magMul?n.magMul:1))}rollAffixForWeapon(e){const t=this.weaponState[e];if(t){if(Ne.affixV2){if(!t.affixId){const n=Eg();t.affixId=n?n.id:null,n&&n.modify&&n.modify(t)}}else t.affixId=null,t.auto=!0,t.burst=0,t.firstShotMul=1,t.magMul=1,t.reloadMul=1,t.spreadMul=1,t.recoilRecoverMul=1,t.frostOnHit=!1,t.frostDur=0;t.ammo=this.magSize(e),t.reserve=vt[e].reserve,t.firstShotUsed=!1}}reload(){if(this.state!=="playing"||this.reloadTimer>0||this.switchTimer>0)return;const e=vt[this.weaponIndex],t=this.weaponState[this.weaponIndex];t.ammo>=this.magSize(this.weaponIndex)||t.reserve<=0||(this.reloadTimer=e.reload*(t.reloadMul||1)/this.player.reloadMultiplier,this.firing=!1,this._shotInBurst=0,this.audio.reload())}finishReload(){vt[this.weaponIndex];const e=this.weaponState[this.weaponIndex],t=this.magSize(this.weaponIndex)-e.ammo,n=Math.min(t,e.reserve);e.ammo+=n,e.reserve-=n,e.firstShotUsed=!1,this.audio.reload()}switchWeapon(e){this.state!=="playing"||e===this.weaponIndex||!this.loadout.includes(e)||(this.weaponIndex=e,this.reloadTimer=0,this.switchTimer=.32,this.weaponRecoil=.8,this.buildWeaponModel(e),this._shotInBurst=0,this.rollAffixForWeapon(e),this.recomputeBuild(),this.audio.ui())}jump(){const e=this.player;this.state!=="playing"||!e.grounded||e.slideTime>0||e.dashTime>0||(e.jumpVel=7.1,e.grounded=!1,this.audio.dash?.())}slide(){const e=this.player;if(this.state!=="playing"||e.slideTime>0||e.slideCooldown>0||!e.grounded)return;const t=this.touchMove&&Math.hypot(this.touchMove.x,this.touchMove.y)>.2;(this.keys.KeyW||this.keys.KeyA||this.keys.KeyS||this.keys.KeyD||t)&&(e.slideTime=.62,e.slideCooldown=1.5,e.slideDir=e.velocity.lengthSq()>.4?e.velocity.clone().setY(0).normalize():new A(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),this.spawnParticles(e.position.clone().add(new A(0,-1.5,0)),5568466,8,2.2),this.audio.dash?.())}dash(){this.state!=="playing"||this.player.dashCooldown>0||this.player.dashTime>0||(this.player.dashCooldown=this.player.dashMax,this.player.dashTime=.19,this.player.dashDuration=.19,this.player._perfectUsed=!1,this.player.invulnerable=.28,this.audio.dash())}triggerPerfectDodge(e){this.triggerSlowmo(1.15),this.audio.perfectDodge?.(),this.callbacks.onPerfect?.({}),this.callbacks.onGlitch?.("light"),this.addEnergy(10),this.spawnParticles(this.player.position.clone().add(new A(0,-.6,0)),5568466,16,3)}triggerSlowmo(e){const t=this.slowmo>0;this.slowmo=Math.max(this.slowmo,e),t||this.callbacks.onSlowmo?.(!0)}cycleScope(){if(this.currentScopeType!=="sniper")return;const e=(this.scopeLevels.indexOf(this.sniperZoom)+1)%this.scopeLevels.length;this.sniperZoom=this.scopeLevels[e],this.callbacks.onToast?.(L("toast.scope",{zoom:this.sniperZoom}),1200),this.audio.ui()}pulse(){if(this.state!=="playing"||this.player.pulseCooldown>0)return;this.player.pulseCooldown=this.player.pulseMax*(this.player.overdrive>0?.5:1);const e=this.player.position.clone();this.createPulseEffect(e,5568466,this.player.pulseRadius),this.audio.pulse(),this.shake=.65;for(const t of this.enemies){if(t.dead)continue;const n=t.group.position.distanceTo(e);if(n<=this.player.pulseRadius&&this.blastReaches(e,t)){const s=t.group.position.clone().sub(e).setY(0).normalize();this.damageEnemy(t,this.player.pulseDamage*this.player.damageMultiplier*(1-n/this.player.pulseRadius*.35),s),t.dead||(t.group.position.addScaledVector(s,t.type==="boss"?.4:1.4),this.player.frostPulse&&(t.slow=Math.max(t.slow||0,2.5),t.slowMul=Math.max(.2,.4)))}}}createPulseEffect(e,t,n){const s=new ee(new ho(.85,1,64),new Je({color:t,transparent:!0,opacity:.85,side:Ot,blending:rn,depthWrite:!1,toneMapped:!1}));s.rotation.x=-Math.PI/2,s.position.copy(e),s.position.y=.12,this.scene.add(s),this.effects.push({mesh:s,life:.65,maxLife:.65,radius:n})}createTracer(e,t,n,s){const a=this.weaponRoot.localToWorld(new A(0,0,-.8)),r=new wt().setFromPoints([a,t]),o=new es({color:n,transparent:!0,opacity:.9,blending:rn,depthWrite:!1,toneMapped:!1}),c=new Ks(r,o);this.scene.add(c),this.tracers.push({line:c,life:s,maxLife:s})}spawnParticles(e,t,n=8,s=2){const a=Math.min(n,this.maxParticles);for(let r=0;r<a;r++){let o=this._particlePool.pop();o||(o=new ee(this.sharedParticleGeometry,new Je({transparent:!0,toneMapped:!1}))),o.visible=!0,o.material.color.setHex(t),o.material.opacity=1,o.position.copy(e),o.scale.setScalar(St(.5,1.8)),this.scene.add(o);const c=new A(St(-1,1),St(-.25,1.4),St(-1,1)).normalize().multiplyScalar(St(s*.35,s));this.particles.push({mesh:o,velocity:c,life:St(.25,.65),maxLife:.65})}}_compact(e){let t=0;for(let n=0;n<e.length;n++)e[n].remove||(e[t++]=e[n]);e.length=t}updateEffects(e){for(const t of this.particles)t.life-=e,t.velocity.y-=5*e,t.mesh.position.addScaledVector(t.velocity,e),t.mesh.material.opacity=Tt(t.life/t.maxLife,0,1),t.life<=0&&(this.scene.remove(t.mesh),this._particlePool.push(t.mesh),t.remove=!0);this._compact(this.particles);for(const t of this.tracers)t.life-=e,t.line.material.opacity=Tt(t.life/t.maxLife,0,1),t.life<=0&&(this.scene.remove(t.line),t.line.geometry.dispose(),t.line.material.dispose(),t.remove=!0);this._compact(this.tracers);for(const t of this.effects){t.life-=e;const n=1-t.life/t.maxLife;t.mesh.scale.setScalar(1+n*t.radius),t.mesh.material.opacity=(1-n)*.8,t.life<=0&&(this.scene.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose(),t.remove=!0)}this._compact(this.effects)}spawnPickup(e,t){const n={health:5568466,shield:5810943,ammo:16762460},s=new lt,a=new ee(new pn(.3,0),new Je({color:n[t],toneMapped:!1})),r=new ee(new Bn(.48,.025,6,24),new Je({color:n[t],transparent:!0,opacity:.65,toneMapped:!1}));r.rotation.x=Math.PI/2,s.add(a,r),s.position.copy(e).setY(.7),this.scene.add(s),this.pickups.push({group:s,type:t,life:18,phase:Math.random()*6})}updatePickups(e){for(const t of this.pickups){if(t.life-=e,t.phase+=e,t.group.rotation.y+=e*1.8,t.group.position.y=.7+Math.sin(t.phase*2.5)*.12,t.group.position.distanceTo(this.player.position)<this.player.pickupRadius){const n=this.player.pickupPower;t.type==="health"&&(this.player.health=Math.min(this.player.maxHealth,this.player.health+30*n)),t.type==="shield"&&(this.player.shield=Math.min(this.player.maxShield,this.player.shield+25*n)),t.type==="ammo"&&this.weaponState.forEach((s,a)=>{s.reserve+=Math.ceil(vt[a].magazine*1.5*this.player.ammoMultiplier*n)}),this.callbacks.onToast({health:L("pickup.health",{hp:Math.round(30*n)}),shield:L("pickup.shield",{sh:Math.round(25*n)}),ammo:L("pickup.ammo")}[t.type]),this.audio.pickup(),t.life=0}t.life<=0&&(this.scene.remove(t.group),t.remove=!0)}this._compact(this.pickups)}damagePlayer(e,t){if(this.state!=="playing"||this.mode==="training")return;if(this.player.dashTime>0&&this.player.dashTime>this.player.dashDuration-this.player.perfectWindow&&!this.player._perfectUsed){this.player._perfectUsed=!0,this.triggerPerfectDodge(t);return}if(this.player.invulnerable>0||this.cheats.god)return;this.player.lastDamage=0,this.player.adaptiveArmor&&this.player.health<this.player.maxHealth*.3&&(e*=.6),this.player.thorns>0&&this.castAoe(this.player.position.clone(),6.5,this.player.thorns,16733559,0),this.waveDamageTaken+=e,this.addEnergy(8);let n=e;if(this.player.shield>0){const r=Math.min(this.player.shield,n);this.player.shield-=r,n-=r}this.player.health-=n,this.shake=Math.min(1.3,this.shake+.5),this.audio.damage();const s=t.clone().sub(this.player.position),a=Math.atan2(s.x,s.z);this.callbacks.onDamage(a-this.yaw),this.player.health<=0&&this.end(!1)}checkWave(e){if(this.intermission){this.nextWaveTimer-=e,this.nextWaveTimer<=0&&this.startWave();return}if(this.mode==="gauntlet"&&this.waveTimeLeft>0&&(this.waveTimeLeft-=e,this.waveTimeLeft<=0)){this.waveTimeLeft=0,this.end(!1);return}if(this.spawnQueue.length&&(this.spawnTimer-=e,this.spawnTimer<=0)){const n=this.spawnQueue.shift();this.spawnEnemy(n),this.spawnTimer=Math.max(.28,.9-this.wave*.035)}const t=this.enemies.some(n=>!n.dead);if(!this.spawnQueue.length&&!t&&!this.waveClearPending){this.waveClearPending=!0,this.wave>0&&this.waveDamageTaken===0&&this.unlockAchievement("flawless"),this.mission?.id==="flawless"&&this.waveDamageTaken===0&&this.addMissionProgress(1),this.clearedContent&&this.rollFieldEvent();const n=this.runId;(this.mode==="campaign"||this.mode==="gauntlet")&&this.wave>=this.difficulty.waves?setTimeout(()=>{this.runId===n&&this.state==="playing"&&!document.hidden&&this.end(!0)},1200):setTimeout(()=>{this.runId===n&&this.state==="playing"&&this.waveClearPending&&!document.hidden&&this.offerUpgrades()},900)}}assignMission(){const e=$l[Math.floor(Math.random()*$l.length)];this.mission={...e,progress:0,done:!1},this.wave>=10&&this.unlockAchievement("wave-10")}addMissionProgress(e=1){const t=this.mission;if(!t||t.done||(t.progress+=e,t.progress<t.target))return;t.done=!0;const n=Math.round(t.reward*(this.missionBonus||1));this.credits+=n,this.callbacks.onToast?.(L("toast.missionDone",{text:Mt("mt."+t.id,t.text),reward:n}),3400),this.audio.upgrade()}spawnFieldVendor(){if(this.fieldVendor)return;const e=new lt,t=new ee(new En(.55,.75,1.3,8),new It({color:1784371,emissive:3135656,emissiveIntensity:.5,metalness:.8,roughness:.3}));t.position.y=1.5;const n=new ee(new ha(.42,1),new It({color:861216,emissive:5568466,emissiveIntensity:.9,metalness:.7,roughness:.25}));n.position.y=2.5;const s=new ee(new Bn(1.05,.05,6,28),new Je({color:this.clearedContent?16747218:16766044,toneMapped:!1}));s.rotation.x=Math.PI/2,s.position.y=1.2;const a=new ee(new Fi(.13,8,6),new Je({color:16770442,toneMapped:!1}));a.position.y=3.2;const r=new ee(new mn(.9,.5,.7),new It({color:2374454,emissive:1727050,emissiveIntensity:.4,metalness:.7}));r.position.set(1.1,.25,0),e.add(t,n,s,a,r);const o=St(-.5,.5);e.position.set(Math.sin(o)*14,0,12+Math.cos(o)*3),this.scene.add(e),this.fieldVendor={group:e,ring:s,beacon:a},this.callbacks.onToast?.(this.clearedContent?L("vendor.elite"):L("vendor.arrived"),4200)}updateFieldVendor(e){if(!this.fieldVendor)return;this.fieldVendor.group.rotation.y+=e*.55,this.fieldVendor.ring.rotation.z+=e*1.3,this.fieldVendor.beacon.position.y=3.2+Math.sin(this.elapsed*3)*.12;const t=this.fieldVendor.group.position.distanceTo(this.player.position),n=document.getElementById("interact-toast");if(n){const s=t<7&&this.state==="playing";n.textContent=s?"按 G 与流动商人交易":"",n.classList.toggle("show",s)}}rollFieldEvent(){const e=[{id:"airdrop",text:"补给空投 // +260 CR",apply:n=>{n.credits+=260}},{id:"intel",text:"情报官接入 // 本局任务奖励翻倍",apply:n=>{n.missionBonus=2}},{id:"discount",text:"工程师折扣 // 商店 8 折",apply:n=>{n.shopDiscount=.8}},{id:"elite",text:"精英信号 // 下一波额外增援",apply:n=>{n.eliteWave=3}}],t=e[Math.floor(Math.random()*e.length)];t.apply(this),this.fieldEvent=t.text,this.callbacks.onToast?.(L("toast.fieldEvent",{text:Mt("event."+t.id,t.text)}),3600)}offerUpgrades(){this.state="upgrade",this.firing=!1,document.exitPointerLock?.(),this.shopPhase="free",this.currentFreeChoices=this.rollFreeChoices(),this.freePicked=!1,this.freePickIndex=-1,this.freeSkipped=!1,this.credits+=110+this.wave*22,this.rerollCount=0,this.rerollCost=20+this.wave*5,this.currentShop=this.generateShop(),this.callbacks.onUpgrades(this.prepPayload()),this.callbacks.onState("upgrade")}rollFreeChoices(){let e=3;Ne.rogueliteV2&&this.metaUnlocks&&this.metaUnlocks.fourChooseOne&&(e=4),Ne.economyV2&&(e=Math.min(Ws.optionCap,e+(this.nextWaveOptions||0)));const t=[...Yl],n=[];for(;n.length<e&&t.length;)n.push(t.splice(Math.floor(Math.random()*t.length),1)[0]);return n}prepPayload(){const e=Object.entries(this.buildTagCounts||{}).sort((n,s)=>s[1]-n[1]).slice(0,3).map(([n,s])=>({id:n,n:s}));let t=0;for(const n of[3,5,7])Math.max(0,...Object.values(this.buildTagCounts||{}))>=n&&(t=n);return{freeChoices:this.currentFreeChoices,shop:this.currentShop,credits:this.credits,wave:this.wave,rerollCost:this.rerollCost,freePicked:this.freePicked,freePickIndex:this.freePickIndex,shopPhase:this.shopPhase,law:this.law?{id:this.law.id,text:this.law.text,rewardTag:this.law.rewardTag}:null,buildBonus:this.buildBonus,buildTags:e,resonanceTier:t,freeSkipped:this.freeSkipped,skipCredit:Ne.economyV2?Ws.skipCredit:0,canSkip:Ne.economyV2&&!this.freePicked&&!this.freeSkipped&&this.shopPhase==="free",nextWaveOptions:this.nextWaveOptions||0}}_lookupBuildEntry(e){return Yl.find(t=>t.id===e)||Kl.find(t=>t.id===e)||jl.find(t=>t.id===e)||Zl.find(t=>t.id===e)||null}recomputeBuild(){if(!Ne.rogueliteV2){this._revertBuild(),this.buildBonus=Yr(),this.buildTagCounts={};return}const e=[];for(const r of this.acquiredIds){const o=this._lookupBuildEntry(r);o&&o.tags&&e.push(o.tags)}e.push(Mg(vt[this.weaponIndex].category));const t=this.weaponState[this.weaponIndex],n=t&&t.affixId;n&&e.push(bg(n)),this.startingTags&&this.startingTags.length&&e.push(this.startingTags);const s=xg(e),a=Ag(s,this.law);this.buildTagCounts=s,this.buildBonus=a,this._applyBuild(a)}getBuildTags(){const e=this.buildTagCounts||{};return Object.entries(e).filter(([,t])=>t>0).sort((t,n)=>n[1]-t[1]).slice(0,4).map(([t])=>t)}_applyBuild(e){this._revertBuild();const t=this.player;t.pickupRadius+=e.pickupRadiusAdd,t.energyMax+=e.energyMaxAdd,e.reloadMul&&(t.reloadMultiplier*=1/e.reloadMul),t.dashMax*=e.dashCdMul,t.energyGain*=e.energyGainMul,t.chainBonus+=e.chainBonus,this._appliedBuild={...e}}_revertBuild(){const e=this._appliedBuild;if(!e)return;const t=this.player;t.pickupRadius-=e.pickupRadiusAdd,t.energyMax-=e.energyMaxAdd,e.reloadMul&&(t.reloadMultiplier*=e.reloadMul),t.dashMax/=e.dashCdMul,t.energyGain/=e.energyGainMul,t.chainBonus-=e.chainBonus,this._appliedBuild=null}loadMetaUnlocks(){let e={};try{e=JSON.parse(localStorage.getItem("nexus-meta-v2")||"{}")||{}}catch{}const t={};for(const n of Object.keys(zl))t[n]=!!e[n];return t}setMetaUnlock(e,t){if(!(e in zl))return;const n=this.loadMetaUnlocks();n[e]=!!t;try{localStorage.setItem("nexus-meta-v2",JSON.stringify(n))}catch{}this.metaUnlocks=n}generateShop(e){const t=new Set(this.loadout),n=vt.map((h,f)=>({type:"weapon",weaponIndex:f,name:h.name,category:h.category,price:Math.round(h.price*(this.shopDiscount||1)),desc:h.desc})).filter(h=>!t.has(h.weaponIndex)),s=jl.filter(h=>this.wave>=(nr[h.rarity]||0)),a=Kl.filter(h=>this.wave>=(nr[h.rarity]||0)),r=Zl.filter(h=>this.wave>=(nr[h.rarity]||0)),o=(h,f)=>{const d=[],u=[...h];for(;d.length<f&&u.length;)d.push(u.splice(Math.floor(Math.random()*u.length),1)[0]);return d},c=[];o(n,3).forEach(h=>c.push(h)),o(s,2).forEach(h=>c.push({type:"supply",id:h.id,icon:h.icon,name:h.name,category:"supply",rarity:h.rarity,price:Math.round(h.price*(this.shopDiscount||1)),desc:h.desc,apply:h.apply})),o(a,2).forEach(h=>c.push({type:"mod",modId:h.id,icon:h.icon,name:h.name,category:"mod",rarity:h.rarity,price:Math.round(h.price*(this.shopDiscount||1)),desc:h.desc,apply:h.apply})),o(r,3).forEach(h=>c.push({type:"skill",skillId:h.id,kind:h.kind,icon:h.icon,name:h.name,category:"skill",rarity:h.rarity,price:Math.round(h.price*(this.shopDiscount||1)),desc:h.desc,apply:h.apply,cooldown:h.cooldown}));const l=c.map(h=>({...h,sold:!1,locked:!1}));return e&&e.forEach((h,f)=>{h.locked&&!h.sold&&l[f]&&(l[f]=h)}),l}buyShopItem(e){const t=this.currentShop?.[e];return!t||t.sold||this.credits<t.price||t.locked?!1:(this.credits-=t.price,t.sold=!0,t.type==="weapon"?this.unlockWeapon(t.weaponIndex):t.type==="skill"?(t.kind==="active"?this.player.skills.push({id:t.skillId,name:t.name,icon:t.icon,desc:t.desc,cooldown:0,max:t.cooldown,kind:"active"}):t.apply&&t.apply(this),this.acquiredIds.push(t.skillId)):t.apply&&(t.apply(this),this.acquiredIds.push(t.type==="mod"?t.modId:t.id)),this.audio.upgrade(),this.recomputeBuild(),this.state==="upgrade"?this.callbacks.onUpgrades?.(this.prepPayload()):this.callbacks.onShop?.({shop:this.currentShop,credits:this.credits,standalone:this.state==="shop"}),!0)}lockShopItem(e){const t=this.currentShop?.[e];!t||t.sold||(t.locked=!t.locked,this.state==="upgrade"?this.callbacks.onUpgrades?.(this.prepPayload()):this.state==="shop"&&this.callbacks.onShop?.({shop:this.currentShop,credits:this.credits,standalone:!0}))}rerollFree(){if(this.state!=="upgrade"||this.freePicked||this.credits<this.rerollCost){this.audio.empty?.();return}this.credits-=this.rerollCost,this.rerollCount+=1,this.rerollCost+=10+Math.floor(this.wave*.5)*5,this.currentFreeChoices=this.rollFreeChoices(),this.audio.upgrade(),this.callbacks.onUpgrades?.(this.prepPayload())}rerollShop(){if(this.state!=="upgrade"||this.credits<this.rerollCost){this.audio.empty?.();return}this.credits-=this.rerollCost,this.rerollCount+=1,this.rerollCost+=10+Math.floor(this.wave*.5)*5,this.currentShop=this.generateShop(this.currentShop),this.audio.upgrade(),this.callbacks.onUpgrades?.(this.prepPayload())}gotoShop(){this.state==="upgrade"&&(this.shopPhase="shop",this.callbacks.onUpgrades?.(this.prepPayload()))}chooseFreeUpgrade(e){this.state!=="upgrade"||this.freePicked||!this.currentFreeChoices[e]||(this.currentFreeChoices[e].apply(this),this.freePicked=!0,this.freePickIndex=e,this.acquiredIds.push(this.currentFreeChoices[e].id),this.appliedUpgrades.push({id:this.currentFreeChoices[e].id,name:this.currentFreeChoices[e].name,icon:this.currentFreeChoices[e].icon}),this.audio.upgrade(),this.recomputeBuild(),this.callbacks.onUpgrades?.(this.prepPayload()))}skipFreeUpgrade(){if(this.state!=="upgrade"||this.shopPhase!=="free"||this.freePicked||this.freeSkipped){this.audio.empty?.();return}if(!Ne.economyV2){this.audio.empty?.();return}this.freeSkipped=!0,this.credits+=Ws.skipCredit,this.nextWaveOptions=(this.nextWaveOptions||0)+Ws.optionBonusPerSkip,this.audio.upgrade(),this.callbacks.onUpgrades?.(this.prepPayload())}deploy(){const e=this.freePicked||Ne.economyV2&&this.freeSkipped;if(this.state!=="upgrade"||!e){this.audio.empty?.();return}this.state="playing",this.waveClearPending=!1,this.intermission=!0,this.nextWaveTimer=2.1,this.callbacks.onState("playing"),this.callbacks.onAnnounce(L("ann.deploy.title"),L("ann.deploy.desc"),L("ann.deploy.tag"),1900),this.requestLock()}openFieldShop(){if(!(this.state!=="playing"||!this.fieldVendor)){if(this.fieldVendor.group.position.distanceTo(this.player.position)>7){this.callbacks.onToast?.(L("toast.vendorFar"),1800);return}this.openShopStandalone()}}openShopStandalone(){this.state==="playing"&&(this.currentShop?.length||(this.currentShop=this.generateShop()),this.state="shop",this.firing=!1,document.exitPointerLock?.(),this.callbacks.onShop?.({shop:this.currentShop,credits:this.credits,standalone:!0}),this.callbacks.onState?.("shop"))}closeShopStandalone(){this.state==="shop"&&(this.state="playing",this.callbacks.onState?.("playing"),this.requestLock())}chooseUpgrade(e){this.chooseFreeUpgrade(e)}end(e){if(this.state==="ended")return;this.state="ended",this.firing=!1,document.exitPointerLock?.();const t=Number(localStorage.getItem("nexus-best-score")||0),n=Number(localStorage.getItem("nexus-best-wave")||0),s=this.score>t;if(s&&localStorage.setItem("nexus-best-score",String(Math.floor(this.score))),this.wave>n&&localStorage.setItem("nexus-best-wave",String(this.wave)),e&&(this.unlockAchievement("victory"),this.difficulty.id==="nightmare"&&this.unlockAchievement("nightmare"),this.difficulty.id==="apex"&&this.unlockAchievement("apex-clear")),e&&this.wave>=10){const r=!this.clearedContent;try{localStorage.setItem("nexus-cleared","1")}catch{}this.clearedContent=!0,this.callbacks.onToast?.(L(r?"toast.firstClear":"toast.campaignClear"),6e3)}const a=this.saveCareer(e);e?this.audio.victory():this.audio.gameOver(),this.callbacks.onState("ended",{victory:e,score:this.score,wave:this.wave,kills:this.kills,accuracy:this.shotsFired?this.shotsHit/this.shotsFired*100:0,newRecord:s,career:a,difficulty:L("difficulty."+this.difficulty.id),difficultyId:this.difficulty.id,achievements:[...this.runAchievements]})}saveCareer(e){if(this.cheated){let n={runs:0,kills:0,wins:0,bestCombo:1,achievements:[]};try{n={...n,...JSON.parse(localStorage.getItem("nexus-career")||"{}")}}catch{}return n}let t={runs:0,kills:0,wins:0,bestCombo:1,achievements:[]};try{t={...t,...JSON.parse(localStorage.getItem("nexus-career")||"{}")}}catch{}t.runs+=1,t.kills+=this.kills,e&&(t.wins+=1),t.bestCombo=Math.max(Number(t.bestCombo)||1,this.comboPeak),t.achievements=[...new Set([...t.achievements||[],...this.runAchievements])];try{localStorage.setItem("nexus-career",JSON.stringify(t))}catch{}return t}updateHUD(e=!1){if(!e&&this.hudTimer>0)return;this.hudTimer=.07;const t=this.enemies.find(n=>n.type==="boss"&&!n.dead);this.callbacks.onHUD({health:this.player.health,maxHealth:this.player.maxHealth,shield:this.player.shield,maxShield:this.player.maxShield,wave:this.wave,mode:this.mode,enemies:this.enemies.filter(n=>!n.dead).length+this.spawnQueue.length,score:this.score,combo:this.combo,comboCount:this.hitCombo||0,weapon:vt[this.weaponIndex],weaponIndex:this.weaponIndex,scopeType:this.currentScopeType,sniperZoom:this.sniperZoom,aiming:this.aiming,ammo:this.weaponState[this.weaponIndex].ammo,reserve:this.weaponState[this.weaponIndex].reserve,reloading:this.reloadTimer>0,unlockedWeapon:this.unlockedWeapon,dashCooldown:this.player.dashCooldown,skills:this.player.skills.map(n=>({id:n.id,name:n.name,icon:n.icon,cooldown:n.cooldown,max:n.max,kind:n.kind})),skillBuff:this.player.skillBuff,dashMax:this.player.dashMax,pulseMax:this.player.pulseMax*(this.player.overdrive>0?.5:1),pulseCooldown:this.player.pulseCooldown,boss:t?{health:t.health,maxHealth:t.maxHealth}:null,energy:this.player.energy,energyMax:this.player.energyMax,overdrive:this.player.overdrive,difficulty:L("difficulty."+this.difficulty.id),critChance:this.player.critChance,intermission:this.intermission,elapsed:this.elapsed,loadout:this.loadout,credits:this.credits,weaponSlot:this.loadout.indexOf(this.weaponIndex),waveTotal:this.difficulty.waves,waveTimeLeft:this.waveTimeLeft,mission:this.mission,clearedContent:this.clearedContent,fieldEvent:this.fieldEvent,vendorNearby:!!(this.fieldVendor&&this.fieldVendor.group.position.distanceTo(this.player.position)<7),profile:this.profile,demo:this.demoMode,board:this.isBoard})}drawRadar(){const e=this.radarContext,t=this.radar.width,n=t/2,s=t/90;e.clearRect(0,0,t,t),e.save(),e.beginPath(),e.arc(n,n,n-2,0,Math.PI*2),e.clip(),e.strokeStyle="rgba(84,247,210,.13)",e.lineWidth=1,[.33,.66,1].forEach(r=>{e.beginPath(),e.arc(n,n,n*r,0,Math.PI*2),e.stroke()}),e.beginPath(),e.moveTo(n,0),e.lineTo(n,t),e.moveTo(0,n),e.lineTo(t,n),e.stroke();const a=(r,o,c)=>{const l=r.x-this.player.position.x,h=r.z-this.player.position.z,f=Math.cos(-this.yaw),d=Math.sin(-this.yaw),u=l*f-h*d,g=l*d+h*f;Math.hypot(u,g)>43||(e.fillStyle=o,e.beginPath(),e.arc(n+u*s,n+g*s,c,0,Math.PI*2),e.fill())};this.enemies.forEach(r=>{!r.dead&&(!r.phased||this.cheats.wall)&&a(r.group.position,r.type==="boss"?"#ff9a55":r.type==="turret"?"#ffb24d":r.type==="medic"?"#47e0a0":r.type==="bomber"?"#ffc24d":r.type==="phantom"?"#5ce1ff":r.type==="falcon"?"#c6ff3d":"#ff5362",r.type==="boss"?4:2.2)}),this.pickups.forEach(r=>a(r.group.position,"#54f7d2",1.5)),e.restore(),e.fillStyle="#a9fff0",e.beginPath(),e.moveTo(n,n-6),e.lineTo(n-4,n+4),e.lineTo(n+4,n+4),e.closePath(),e.fill()}updateMenu(e){this.menuTime+=e;const t=this.menuTime*.055;this.camera.position.set(Math.sin(t)*30+8,7+Math.sin(t*2)*1.2,Math.cos(t)*30+4),this.camera.lookAt(0,2.7,0),this.camera.fov=Lt(this.camera.fov,58,e*2),this.camera.updateProjectionMatrix(),this.weaponRoot.visible=!1}animate(){requestAnimationFrame(this.animate);const e=Math.min(this.clock.getDelta(),.05);this.state==="playing"&&this._adaptiveResolution(e),this.hitStop>0&&(this.hitStop=Math.max(0,this.hitStop-e));let t=this.hitStop>0?e*.22:e;if(this.slowmo>0&&(this.slowmo=Math.max(0,this.slowmo-e),t*=.34,this.slowmo===0&&this.callbacks.onSlowmo?.(!1)),this.animatedWorld.forEach(({mesh:n,speed:s,axis:a,update:r})=>{r?r(e,this.menuTime+this.elapsed):a&&(n.rotation[a]+=s*e)}),this.dust&&(this.dust.rotation.y+=e*.003),this.state==="playing"){this.elapsed+=t,this.hudTimer-=e,this.radarTimer-=e,this.updateCheats(t);const n=(this.cheats.slow?.4:1)*t;this.updatePlayer(t),this.updateEnemies(n),this.updateProjectiles(n),this.updatePickups(n),this.updateEffects(n),this.updateBarrels(n),this.updateFieldVendor(t),this.checkWave(e),this.updateHUD(),this.radarTimer<=0&&(this.radarTimer=.09,this.drawRadar())}else this.state==="menu"&&(this.updateMenu(e),this.updateEffects(e));this.renderer.render(this.scene,this.camera)}}const H=i=>document.querySelector(i),Zt=i=>[...document.querySelectorAll(i)],ai=(i,e=2)=>String(Math.max(0,Math.floor(i))).padStart(e,"0"),Hg=i=>Math.floor(i).toLocaleString("en-US").replaceAll(",",","),vo=nh();document.documentElement.dataset.device=vo;const Vg={desktop:L("device.badge.desktop"),mobile:L("device.badge.mobile"),board:L("device.badge.board")};H("#device-badge").textContent=Vg[vo];let ih="campaign",sh="standard",ah=0,_o="campaign",Ue,Jl,Ql,ec,tc,nc=0;const Gg={briefing:`
    <div class="eyebrow">${L("modal.briefing.eyebrow")}</div><h2 id="modal-title">${L("modal.briefing.title")}<span>.</span></h2>
    <p class="modal-lead">${L("modal.briefing.lead")}</p>
    <div class="briefing-grid"><div><b>01</b><strong>${L("modal.briefing.01h")}</strong><p>${L("modal.briefing.01p")}</p></div><div><b>02</b><strong>${L("modal.briefing.02h")}</strong><p>${L("modal.briefing.02p")}</p></div><div><b>03</b><strong>${L("modal.briefing.03h")}</strong><p>${L("modal.briefing.03p")}</p></div><div><b>04</b><strong>${L("modal.briefing.04h")}</strong><p>${L("modal.briefing.04p")}</p></div></div>
    <div class="intel-row v2">${L("modal.briefing.intel").map(i=>`<span>${i}</span>`).join("")}</div>`,armory:`
    <div class="eyebrow">TACTICAL LOADOUT / NX SERIES</div><h2 id="modal-title">武器库<span>.</span></h2><p class="modal-lead">六把武器均在行动中按波次自动解锁。按 1–6 或滚轮快速切换。</p>
    <div class="armory-list"><article><div class="weapon-silhouette rifle">VX-9</div><div><small>01 / 初始装备</small><h3>VX-9 脉冲</h3><p>稳定的全自动脉冲步枪，适合中距离持续压制。</p><span>伤害 24　·　射速 9/s　·　弹匣 30</span></div></article><article><div class="weapon-silhouette shotgun">SG-12</div><div><small>02 / 第 2 波解锁</small><h3>SG-12 裂解</h3><p>八枚高能弹丸同时释放，近距离可造成毁灭性伤害。</p><span>伤害 14×8　·　射速 1.2/s　·　弹匣 6</span></div></article><article><div class="weapon-silhouette rail">R-01</div><div><small>03 / 第 4 波解锁</small><h3>R-01 磁轨</h3><p>高精度磁轨射线，贯穿一条直线上的所有敌人。</p><span>伤害 135　·　射速 0.8/s　·　弹匣 5</span></div></article><article class="v2"><div class="weapon-silhouette rail">ARC-7</div><div><small>04 / 第 6 波解锁</small><h3>ARC-7 弧光</h3><p>发射链式电弧，命中后自动跳跃到附近敌人，最多连锁 3 个目标。</p><span>伤害 46　·　射速 3.4/s　·　弹匣 24</span></div></article><article class="v2"><div class="weapon-silhouette rocket">WN-5</div><div><small>05 / 第 8 波解锁</small><h3>WN-5 蜂巢</h3><p>六管制导发射器，导弹自动锁定最近敌人，命中后产生范围爆炸，可连爆油桶。</p><span>伤害 120　·　射速 1.1/s　·　弹匣 4</span></div></article><article class="v2"><div class="weapon-silhouette frost">LN-3</div><div><small>06 / 第 9 波解锁</small><h3>LN-3 寒霜</h3><p>低温步枪，命中使敌人减速 50%，是控场与切断冲锋的核心手段。</p><span>伤害 30　·　射速 4.2/s　·　弹匣 22</span></div></article></div>`,controls:`
    <div class="eyebrow">${L("modal.controls.eyebrow")}</div><h2 id="modal-title">${L("modal.controls.title")}<span>.</span></h2>
    <div class="controls-grid"><div><h3>${L("modal.controls.mouseTitle")}</h3><p><kbd>W A S D</kbd><span>${L("controls.kbd.move")}</span></p><p><kbd>鼠标</kbd><span>${L("controls.kbd.look")}</span></p><p><kbd>左键 / 右键</kbd><span>${L("controls.kbd.fire")}</span></p><p><kbd>Shift</kbd><span>${L("controls.kbd.sprint")}</span></p><p><kbd>Space</kbd><span>${L("controls.kbd.jump")}</span></p><p><kbd>Ctrl / C</kbd><span>${L("controls.kbd.slide")}</span></p><p><kbd>Q / E</kbd><span>${L("controls.kbd.dash")}</span></p><p><kbd>F</kbd><span>${L("controls.kbd.overdrive")}</span></p><p><kbd>G</kbd><span>${L("controls.kbd.trade")}</span></p><p><kbd>R / 1–6</kbd><span>${L("controls.kbd.reload")}</span></p><p><kbd>ESC / P</kbd><span>${L("controls.kbd.pause")}</span></p></div><div><h3>${L("modal.controls.touchTitle")}</h3><p><kbd>左侧摇杆</kbd><span>${L("controls.kbd.move")}</span></p><p><kbd>右侧滑动</kbd><span>${L("controls.kbd.look")}</span></p><p><kbd>FIRE</kbd><span>${L("modal.controls.fire")}</span></p><p><kbd>Q / E</kbd><span>${L("controls.kbd.dash")}</span></p><p><kbd>F</kbd><span>${L("controls.touch.overdrive")}</span></p><p><kbd>R / ⇄</kbd><span>${L("controls.touch.reload")}</span></p><p><kbd>Ⅱ</kbd><span>${L("controls.kbd.pause")}</span></p><small>${L("modal.controls.touchNote")}</small></div></div>
    <div class="board-note v110"><h3>${L("controls.v110.title")}</h3><p>${L("modal.controls.v110p")}</p></div>
    <p class="modal-lead" style="margin-top:16px">${L("modal.controls.diffNote")}</p>
    <div class="board-note"><h3>${L("modal.controls.boardH")}</h3><p>${L("modal.controls.boardP")}</p></div>
    <div class="board-note" style="border-color:#ff4d6d44"><h3>${L("modal.controls.overboundH")}</h3><p>${L("modal.controls.overboundP")}</p></div>`};function Wg(){const i=["pistol","rifle","sniper","special"].map(e=>{const t=vt.map((s,a)=>({...s,i:a})).filter(s=>s.category===e),n=t.map(s=>{const a=s.i>=15?L("armory.v21"):s.i>=6?L("armory.v2"):L("armory.v1");return`<article class="${s.i>=6?"v2":""}"><div class="weapon-silhouette ${e}">${Mt("w."+s.id+".name",s.name).split(" ")[0]}</div><div><small>${a} · ${s.price} CR</small><h3>${Mt("w."+s.id+".name",s.name)}</h3><p>${Mt("w."+s.id+".desc",s.desc)}</p><span>${L("armory.stat.line",{damage:s.damage,rate:s.fireRate,mag:s.magazine})}</span></div></article>`}).join("");return`<div class="armory-group"><h3>${L("weapon.cat."+e)}<small>${L("armory.count",{n:t.length})}</small></h3><div class="armory-list">${n}</div></div>`}).join("");return`<div class="eyebrow">${L("modal.armory.eyebrow")}</div><h2 id="modal-title">${L("modal.armory.title")}<span>.</span></h2><p class="modal-lead">${L("modal.armory.lead")}</p>${i}`}function Xg(){let i={runs:0,kills:0,wins:0,bestCombo:1,achievements:[]};try{i={...i,...JSON.parse(localStorage.getItem("nexus-career")||"{}")}}catch{}const e=new Set(i.achievements||[]);return`
    <div class="eyebrow">${L("modal.career.eyebrow")}</div><h2 id="modal-title">${L("modal.career.title")}<span>.</span></h2>
    <p class="modal-lead">${L("modal.career.lead")}</p>
    <div class="career-grid"><div><small>${L("modal.career.runs")}</small><strong>${i.runs}</strong></div><div><small>${L("modal.career.kills")}</small><strong>${i.kills}</strong></div><div><small>${L("modal.career.wins")}</small><strong>${i.wins}</strong></div><div><small>${L("modal.career.bestCombo")}</small><strong>×${Number(i.bestCombo||1).toFixed(1)}</strong></div></div>
    <div class="eyebrow">${L("modal.career.badges",{n:e.size,total:ia.length})}</div>
    <div class="achievement-list">${ia.map(t=>`<div class="achievement-item ${e.has(t.id)?"unlocked":""}"><i>${e.has(t.id)?"◆":"◇"}</i><div><strong>${Mt("ach."+t.id+".name",t.name)}</strong><small>${Mt("ach."+t.id+".desc",t.desc)}</small></div></div>`).join("")}</div>`}function qg(){const i=(n,s,a,r,o,c)=>`
    <label class="setting-row">
      <span>${s}<small>${a}</small></span>
      <input type="range" data-setting="${n}" min="${r}" max="${o}" step="${c}">
      <b class="setting-value" data-value-for="${n}"></b>
    </label>`,e=(n,s,a)=>`
    <label class="setting-row switch-row">
      <span>${s}<small>${a}</small></span>
      <input type="checkbox" data-setting="${n}"><i class="switch-ui"></i>
    </label>`,t=kg.map(n=>`<button type="button" class="lang-btn${Qc()===n.id?" active":""}" data-lang="${n.id}">${n.label}</button>`).join("");return`
    <div class="eyebrow">${L("modal.settings.eyebrow")}</div>
    <h2 id="modal-title">${L("modal.settings.title")}<span>.</span></h2>
    <p class="modal-lead">${L("modal.settings.lead")}</p>
    <div class="settings-grid">
      <section class="settings-group">
        <h3>${L("modal.settings.grpAim")}</h3>
        ${i("mouseSensitivity",L("modal.settings.mouseSens"),L("modal.settings.mouseSensHint"),.3,2.5,.05)}
        ${i("touchSensitivity",L("modal.settings.touchSens"),L("modal.settings.touchSensHint"),.3,2.5,.05)}
        ${e("fireLook",L("modal.settings.fireLook"),L("modal.settings.fireLookHint"))}
        ${i("fireLookSensitivity",L("modal.settings.fireLookSens"),L("modal.settings.fireLookSensHint"),.3,1.6,.05)}
        ${e("invertY",L("modal.settings.invertY"),L("modal.settings.invertYHint"))}
      </section>
      <section class="settings-group">
        <h3>${L("modal.settings.grpAssist")}</h3>
        ${i("aimAssist",L("modal.settings.aimAssist"),L("modal.settings.aimAssistHint"),0,150,5)}
        <p class="setting-note">${L("modal.settings.aimAssistNote")}</p>
        ${i("feedback",L("modal.settings.feedback"),L("modal.settings.feedbackHint"),0,150,5)}
      </section>
      <section class="settings-group">
        <h3>${L("modal.settings.grpAV")}</h3>
        ${i("volume",L("modal.settings.volume"),L("modal.settings.volumeHint"),0,100,5)}
        ${i("audioCueIntensity",L("modal.settings.cueIntensity"),L("modal.settings.cueIntensityHint"),0,150,5)}
        ${e("audioV2",L("modal.settings.audioV2"),L("modal.settings.audioV2Hint"))}
        <p class="setting-note">${L("modal.settings.cueNote")}</p>
        <label class="setting-row switch-row">
          <span>${L("modal.settings.audioEnabled")}<small>${L("modal.settings.audioEnabledHint")}</small></span>
          <input type="checkbox" id="setting-audio-enabled"><i class="switch-ui"></i>
        </label>
        ${e("showFps",L("modal.settings.showFps"),L("modal.settings.showFpsHint"))}
      </section>
      <section class="settings-group">
        <h3>${L("modal.settings.language")}</h3>
        <div class="lang-switch">${t}</div>
        <p class="setting-note">${L("modal.settings.languageHint")}</p>
      </section>
    </div>
    <div class="settings-footer"><button id="settings-reset" class="secondary-button">${L("modal.settings.reset")}</button><span>${L("modal.settings.footer")}</span></div>`}function $g(i,e){return["aimAssist","volume","feedback","audioCueIntensity"].includes(i)?`${Math.round(e)}%`:["mouseSensitivity","touchSensitivity","fireLookSensitivity"].includes(i)?`${Number(e).toFixed(2)}×`:String(e)}function Li(){Ue?.audio?.setVolume(Ne.volume),Ue?.audio?.setAudioV2?.(Ne.audioV2),Ue?.audio?.setCueIntensity?.(Ne.audioCueIntensity),H("#fps-counter")?.classList.toggle("visible",Ne.showFps),H("#audio-toggle")?.classList.toggle("muted",!Ue?.audio?.enabled||Ne.volume===0)}function Yg(){const i=H("#modal-content"),e=()=>{i.querySelectorAll("[data-setting]").forEach(n=>{const s=n.dataset.setting,a=Ne[s];n.type==="checkbox"?n.checked=!!a:n.value=String(a);const r=i.querySelector(`[data-value-for="${s}"]`);r&&(r.textContent=$g(s,a))});const t=i.querySelector("#setting-audio-enabled");t&&(t.checked=!!Ue?.audio?.enabled)};i.querySelectorAll("[data-setting]").forEach(t=>{t.addEventListener("input",()=>{$c(t.dataset.setting,t.type==="checkbox"?t.checked:Number(t.value)),Li(),e()})}),i.querySelector("#setting-audio-enabled")?.addEventListener("change",t=>{if(Ue?.audio){Ue.audio.enabled=t.target.checked,Ue.audio.enabled&&Ue.audio.init();try{localStorage.setItem("nexus-audio",Ue.audio.enabled?"1":"0")}catch{}Li(),e()}}),i.querySelector("#settings-reset")?.addEventListener("click",()=>{Yc(),Ue?.audio&&(Ue.audio.enabled=!0,Ue.audio.init());try{localStorage.setItem("nexus-audio","1")}catch{}Li(),e(),yo(L("settings.resetDone"),1800)}),i.querySelectorAll("[data-lang]").forEach(t=>t.addEventListener("click",()=>{if(eh(t.dataset.lang))try{localStorage.setItem("nexus-lang",t.dataset.lang)}catch{}})),e()}let sa=null;function rh(i){H("#modal-content").innerHTML=i==="career"?Xg():i==="armory"?Wg():i==="settings"?qg():Gg[i],H("#modal-backdrop").classList.add("active"),sa=i,i==="settings"&&Yg()}function ua(){H("#modal-backdrop").classList.remove("active"),sa=null}Zt("[data-modal]").forEach(i=>i.addEventListener("click",()=>rh(i.dataset.modal)));H("#modal-close").addEventListener("click",ua);H("#modal-backdrop").addEventListener("click",i=>{i.target===H("#modal-backdrop")&&ua()});Zt(".mode-card").forEach(i=>i.addEventListener("click",()=>{Zt(".mode-card").forEach(e=>e.classList.remove("selected")),i.classList.add("selected"),ih=i.dataset.mode,Ue?.audio.ui()}));Zt(".difficulty-chip").forEach(i=>i.addEventListener("click",()=>{if(i.dataset.difficulty==="apex"&&localStorage.getItem("nexus-cleared")!=="1"){yo("「极限」难度需先通关核心行动（≥ 10 波）",3200),i.classList.add("locked-chip");return}Zt(".difficulty-chip").forEach(e=>e.classList.remove("selected")),i.classList.add("selected"),sh=i.dataset.difficulty,Ue?.audio.ui()}));function Kg(){const i=localStorage.getItem("nexus-cleared")==="1";H("#unlock-banner").innerHTML=i?`<b>${L("unlock.cleared.title")}</b><span>${L("unlock.cleared.desc")}</span>`:`<b>${L("unlock.locked.title")}</b><span>${L("unlock.locked.desc")}</span>`,H(".locked-chip")?.classList.toggle("unlocked",i)}Zt(".start-weapon-chip").forEach(i=>i.addEventListener("click",()=>{Zt(".start-weapon-chip").forEach(e=>e.classList.remove("selected")),i.classList.add("selected"),ah=Number(i.dataset.start),Ue?.audio.ui()}));let Zr=null;try{Zr=localStorage.getItem("nexus-device")}catch{}const ic=new URLSearchParams(location.search).get("device"),jg=["desktop","mobile","board"].includes(ic)?ic:null,Zg=jg||(["desktop","mobile","board"].includes(Zr)?Zr:"auto");Zt(".device-chip").forEach(i=>{i.classList.toggle("selected",i.dataset.device===Zg),i.addEventListener("click",()=>{const e=i.dataset.device;try{e==="auto"?localStorage.removeItem("nexus-device"):localStorage.setItem("nexus-device",e)}catch{}Ue?.audio.ui(),setTimeout(()=>location.reload(),140)})});function Jg(i,e={}){const t=H("#pause-reason");if(t){const n=i==="paused"&&e.pauseReason?L("pause.reason."+e.pauseReason):"";t.textContent=n,t.classList.toggle("active",!!n)}H("#menu-screen").classList.toggle("active",i==="menu"),H("#hud").classList.toggle("active",["playing","paused","upgrade","shop"].includes(i)),H("#pause-screen").classList.toggle("active",i==="paused"),H("#upgrade-screen").classList.toggle("active",i==="upgrade"),H("#shop-screen").classList.toggle("active",i==="shop"),H("#end-screen").classList.toggle("active",i==="ended"),H("#hud")?.classList.toggle("paused",i==="paused"),H("#hud-feedback")?.classList.toggle("hidden",i!=="playing"),i==="menu"&&(xo(),document.exitPointerLock?.()),i==="ended"&&uv(e)}function Qg(i){H("#health-fill").style.width=`${Math.max(0,i.health/i.maxHealth*100)}%`,H("#health-value").textContent=Math.ceil(Math.max(0,i.health)),H("#shield-fill").style.width=`${Math.max(0,i.shield/i.maxShield*100)}%`,H("#shield-value").textContent=Math.ceil(Math.max(0,i.shield)),H("#wave-value").textContent=ai(i.wave),H("#wave-total").textContent=i.mode==="endless"?"/ ∞":`/ ${i.waveTotal||15}`,H("#mode-label").textContent=L("mode.label."+i.mode)||"核心行动";const e=H("#gauntlet-timer");e.textContent=i.mode==="gauntlet"?L("hud.gauntletTimer",{sec:Math.ceil(i.waveTimeLeft||0)}):"",e.classList.toggle("urgent",i.mode==="gauntlet"&&i.waveTimeLeft<12),H("#difficulty-label").textContent=i.difficulty,H("#enemy-count").textContent=i.intermission?L("hud.enemySafe"):L("hud.enemyCount",{n:i.enemies}),H("#score-value").textContent=ai(i.score,6),H("#combo-value").textContent=`× ${i.combo.toFixed(1)}`;const t=H("#combo-display");if(t){const l=i.comboCount||0;Number(t.dataset.prev||0)<l&&(t.classList.remove("pulse"),t.offsetWidth,t.classList.add("pulse")),t.dataset.prev=l,H("#combo-count").textContent=l,H("#combo-mult").textContent=`× ${i.combo.toFixed(1)}`,t.classList.toggle("hot",l>=10),t.classList.toggle("active",l>=2)}H("#weapon-name").innerHTML=i.weapon.label,H("#weapon-class").textContent=i.weapon.className;const n=H("#scope-readout");n&&(i.aiming&&i.scopeType==="sniper"?(n.textContent=`${i.sniperZoom}×`,n.classList.add("visible")):n.classList.remove("visible")),H("#ammo-value").textContent=ai(i.ammo),H("#reserve-value").textContent=i.reserve,H("#reload-hint").classList.toggle("visible",i.ammo===0||i.reloading),H("#reload-hint").textContent=i.reloading?L("hud.reloadHintIng"):L("hud.reloadHint"),H("#crosshair").classList.toggle("reloading",i.reloading);const s=H(".weapon-slots"),a=i.loadout||[0],r=a.join(",");s.dataset.signature!==r&&(s.dataset.signature=r,s.innerHTML=a.slice(0,6).map((l,h)=>`<span data-slot="${l}">${h+1}</span>`).join("")),Zt(".weapon-slots span").forEach(l=>l.classList.toggle("active",Number(l.dataset.slot)===i.weaponIndex)),H("#credits-value").textContent=L("hud.creditsValue",{n:Math.floor(i.credits||0)}),sc("#ability-dash",i.dashCooldown,i.dashMax),sc("#ability-pulse",i.pulseCooldown,i.pulseMax),ev(i.skills,i.skillBuff);const o=i.overdrive>0?100:i.energy/i.energyMax*100;H("#energy-fill").style.width=`${Math.max(0,Math.min(100,o))}%`;const c=i.energy>=i.energyMax&&i.overdrive<=0;H("#energy-block").classList.toggle("ready",c),H("#energy-block").classList.toggle("active",i.overdrive>0),H("#overdrive-status").textContent=i.overdrive>0?L("hud.overdriveActive",{sec:i.overdrive.toFixed(1)}):c?L("hud.overdriveReady"):L("hud.overdrivePct",{pct:Math.floor(o)}),H("#mobile-overdrive")?.classList.toggle("ready",c),H("#boss-hud").classList.toggle("active",!!i.boss),i.boss&&(H("#boss-fill").style.width=`${Math.max(0,i.boss.health/i.boss.maxHealth*100)}%`),i.mission&&(H("#objective-label").textContent=i.mission.done?L("objective.done"):L("objective.active"),H("#objective-title").textContent=Mt("mt."+i.mission.id,i.mission.text),H("#objective-sub").textContent=i.mission.done?L("objective.reward",{reward:Math.round(i.mission.reward*(i.missionBonus||1))}):L("objective.progress",{progress:Math.min(i.mission.progress,i.mission.target),target:i.mission.target,reward:i.mission.reward}),H("#objective").classList.toggle("mission-done",i.mission.done)),H("#objective").classList.toggle("hidden",!i.mission&&(i.wave>1||i.elapsed>12)),i.vendorNearby&&(H("#objective-sub").textContent=L("hud.vendorNearby")),i.board&&(H("#board-badge").classList.toggle("demo",!!i.demo),H("#board-demo-state").textContent=i.demo?L("hud.boardDemoAuto"):L("hud.boardDemoManual"))}function sc(i,e,t){const n=H(i),s=e<=0;n.classList.toggle("cooldown",!s),n.querySelector(".ability-status").textContent=s?"就绪":`${e.toFixed(1)}s`,n.querySelector(".ability span i").style.width=`${100-Math.min(100,e/Math.max(.1,t)*100)}%`}let ac="";function ev(i,e){const t=H("#skill-bar"),n=H("#mobile-skills");if(!t||!n)return;const s=i||[],a=s.map(o=>o.id).join(","),r=Ue&&Ue.isTouch;if(a!==ac){ac=a;const o=["Z","X","V","B"];t.innerHTML=s.map((c,l)=>`<button class="skill-slot" data-skill="${l}"><kbd>${o[l]||""}</kbd><div class="skill-ic">${c.icon}</div><span class="skill-cd"></span></button>`).join(""),n.innerHTML=s.map((c,l)=>`<button class="mobile-skill" data-skill="${l}">${c.icon}</button>`).join(""),t.style.display=!r&&s.length?"flex":"none",n.style.display=r&&s.length?"flex":"none"}s.forEach((o,c)=>{const l=o.cooldown<=0,h=t.children[c];h&&(h.classList.toggle("cooldown",!l),h.querySelector(".skill-cd").textContent=l?"":o.cooldown.toFixed(1),h.style.setProperty("--p",l?"100%":`${100-Math.min(100,o.cooldown/Math.max(.1,o.max)*100)}%`));const f=n.children[c];f&&f.classList.toggle("cooldown",!l)})}function tv(i,e="",t="COMBAT UPDATE",n=2200){clearTimeout(Jl);const s=H("#announcer");s.querySelector("small").textContent=t,s.querySelector("strong").textContent=i,s.querySelector("p").textContent=e,s.classList.add("active"),Jl=setTimeout(()=>s.classList.remove("active"),n)}function yo(i,e=1800){clearTimeout(Ql),H("#interact-toast").textContent=i,H("#interact-toast").classList.add("active"),Ql=setTimeout(()=>H("#interact-toast").classList.remove("active"),e)}function nv(i){clearTimeout(tc);const e=H("#story-banner");!e||!i||(e.querySelector("small").textContent=L("story.log"),e.querySelector("strong").textContent=i.title,e.querySelector("p").textContent=i.text,e.classList.remove("active"),e.offsetWidth,e.classList.add("active"),tc=setTimeout(()=>e.classList.remove("active"),6500))}function iv(i,e,t,n){const s=H("#combat-banner");s.className=`combat-banner ${i}`,s.querySelector("small").textContent=e,s.querySelector("strong").textContent=t,s.querySelector("p").textContent=n,s.offsetWidth,s.classList.add("show")}function sv(i="light"){Ue?.audio?.glitch?.(i);const e=H("#glitch-flash");e.className="glitch-flash",e.offsetWidth,e.classList.add(i)}function av(i){H("#slowmo-vignette").classList.toggle("active",i)}function rv(i){const e=H("#achievement-toast");e.querySelector("strong").textContent=Mt("ach."+i.id+".name",i.name),e.querySelector("p").textContent=Mt("ach."+i.id+".desc",i.desc),e.classList.remove("active"),e.offsetWidth,e.classList.add("active"),clearTimeout(ec),ec=setTimeout(()=>e.classList.remove("active"),3e3)}function ov({amount:i,x:e,y:t,critical:n,kill:s,combo:a,kind:r="normal"}){const o=H("#damage-numbers"),c=performance.now();if(o.querySelectorAll(".damage-number").length>18||c-nc<18)return;nc=c;const l=document.createElement("div");if(l.className=`damage-number${s?" kill":n?" critical":""}${r==="element"?" element":""}`,l.textContent=i,r==="kill"){const h=document.createElement("i");h.className="kill-tag",h.textContent="ELIMINATED",l.appendChild(h)}if(l.style.left=`${e}px`,l.style.top=`${t}px`,o.appendChild(l),setTimeout(()=>l.remove(),820),a>=2){const h=document.createElement("div");h.className=`combo-popup${a>=10?" hot":""}`,h.innerHTML=`<b>${a}</b><span>HIT</span>`,h.style.left=`${e}px`,h.style.top=`${t-48}px`,o.appendChild(h),setTimeout(()=>h.remove(),900)}}function lv(i){const e=i.upgrades.length?i.upgrades.map(t=>`<span>${t.icon} ${Mt("b."+t.id+".name",t.name)}</span>`).join(""):`<span class="pause-build-empty">${L("build.empty")}</span>`;H("#pause-build").innerHTML=`
    <div class="pause-build-head"><span>${L("build.head")}</span><span>${i.difficulty}难度</span></div>
    <div class="pause-build-stats"><span>${L("build.damage")} +${i.damage}%</span><span>${L("build.crit")} ${i.crit}%</span><span>${L("build.kills")} ${i.kills}</span><span>${L("build.wave")} ${ai(i.wave)}</span></div>
    <div class="pause-build-modules">${e}</div>`}function cv(i,e){const t=document.createElement("div");for(t.innerHTML=`<span>${L("killfeed.clear")}</span><strong>${i}</strong><b>+${e}</b>`,H("#kill-feed").prepend(t),setTimeout(()=>t.remove(),3500);H("#kill-feed").children.length>4;)H("#kill-feed").lastChild.remove()}function hv(i=!1){const e=typeof i=="boolean"?{kill:i,kind:i?"kill":"normal"}:i||{},t=H("#hitmarker");t.classList.remove("active","kill","critical","element"),t.offsetWidth,t.classList.add("active");const n=e.kind||(e.kill?"kill":"normal");n!=="normal"&&t.classList.add(n)}function Zs(i,e,t,n){const s=H(t);!s||!i||(H(n)&&(H(n).textContent=`${Math.floor(e)} CR`),s.innerHTML=i.map((a,r)=>{const o=a.sold||e<a.price;let c;a.type==="weapon"?c=L("weapon.cat."+a.category):a.type==="mod"?c=L("shop.mod"):a.type==="supply"?c=L("shop.supply"):a.type==="skill"?c=a.kind==="active"?L("shop.activeSkill"):L("shop.passiveSkill"):c=L("weapon.cat."+a.category);let l,h;if(a.type==="weapon"){const v=(vt[a.weaponIndex]||{}).id||"rifle";l="w."+v+".name",h="w."+v+".desc"}else if(a.type==="supply")l="s."+a.id+".name",h="s."+a.id+".desc";else if(a.type==="mod")l="m."+a.modId+".name",h="m."+a.modId+".desc";else if(a.type==="skill")l="k."+a.skillId+".name",h="k."+a.skillId+".desc";else{const v=(vt[a.weaponIndex]||{}).id||"rifle";l="w."+v+".name",h="w."+v+".desc"}const f=Mt(l,a.name),d=Mt(h,a.desc),u=a.rarity?`<span class="rarity-badge rarity-${a.rarity}">${"◆".repeat(a.rarity)} R${a.rarity}</span>`:"",g=a.sold?"":`<button class="lock-btn${a.locked?" locked":""}" data-lock="${r}" title="锁定后刷新不替换">${a.locked?"🔒":"🔓"}</button>`;return`<div class="shop-cell">
      <button class="shop-item${a.sold?" sold":""}${a.locked?" locked":""}" data-shop="${r}" ${o?"disabled":""}>
        <small>${c}${u}</small>
        <strong>${f}</strong><p>${d}</p><b>${a.sold?L("shop.sold"):`${a.price} CR`}</b>
      </button>${g}
    </div>`}).join(""),s.querySelectorAll("[data-shop]").forEach(a=>a.addEventListener("click",()=>Ue.buyShopItem(Number(a.dataset.shop)))),s.querySelectorAll("[data-lock]").forEach(a=>a.addEventListener("click",r=>{r.stopPropagation(),Ue.lockShopItem(Number(a.dataset.lock))})))}function dv(i){const{freeChoices:e,shop:t,credits:n,rerollCost:s,freePicked:a,freePickIndex:r,shopPhase:o}=i,c=o==="shop",l=H("#free-phase"),h=H("#shop-phase");l&&(l.style.display=c?"none":""),h&&(h.style.display=c?"":"none"),Zt(".upgrade-step").forEach(g=>g.classList.toggle("active",g.dataset.step===(c?"shop":"free"))),H("#free-choices").innerHTML=e.map((g,v)=>{const p=a&&r===v,m=a&&r!==v,b=g.levelOf?g.levelOf(Ue):0;return`<button class="free-card${p?" picked":""}${m?" dimmed":""}" data-free="${v}" ${a&&!p?"disabled":""}>
      <span class="free-num">0${v+1}</span>
      <div class="free-icon">${g.icon}</div>
      <h3>${Mt("b."+g.id+".name",g.name)}</h3>
      <p>${Mt("b."+g.id+".desc",g.desc)}</p>
      ${b>0?`<small class="free-owned">当前 Lv.${b} · 可叠加</small>`:""}
      ${p?'<b class="free-done">已领取 ✓</b>':'<b class="free-pick">领取 ↗</b>'}
    </button>`}).join(""),Zt("[data-free]").forEach(g=>g.addEventListener("click",()=>Ue.chooseFreeUpgrade(Number(g.dataset.free)))),Zs(t,n,"#shop-panel","#shop-credits");const f=H("#reroll-free-button");f&&(H("#reroll-free-label").textContent=L("shop.rerollFreeCost",{cost:Math.floor(s)}),f.disabled=a||n<s);const d=H("#reroll-shop-button");d&&(H("#reroll-label").textContent=L("shop.refreshCost",{cost:Math.floor(s)}),d.disabled=n<s);const u=H("#deploy-button");u&&(u.disabled=!a)}function uv(i){const e=i.victory;H("#end-eyebrow").textContent=e?"CORE DESTROYED / OPERATION COMPLETE":"SIGNAL LOST / OPERATION FAILED",H("#end-title").innerHTML=e?`${L("end.victoryTitle")}<span>.</span>`:`${L("end.defeatTitle")}<span>.</span>`,H("#end-desc").textContent=L(e?"end.victoryDesc":"end.defeatDesc"),H("#end-score").textContent=Hg(i.score),H("#end-wave").textContent=ai(i.wave),H("#end-kills").textContent=i.kills,H("#end-accuracy").textContent=`${Math.round(i.accuracy)}%`,H("#new-record").classList.toggle("active",i.newRecord),H("#end-career").textContent=i.career?L("end.careerPrefix",{runs:i.career.runs,kills:i.career.kills,wins:i.career.wins,badges:`${i.career.achievements.length}/${ia.length}`,difficulty:i.difficulty}):"",xo()}function xo(){const i=Number(localStorage.getItem("nexus-best-score")||0),e=Number(localStorage.getItem("nexus-best-wave")||0);H("#best-score").textContent=ai(i,6).replace(/\B(?=(\d{3})+(?!\d))/g,","),H("#best-wave").textContent=`最高波次 ${ai(e)}`,Kg()}function fv(i){H("#damage-vignette").classList.remove("active"),H("#damage-vignette").offsetWidth,H("#damage-vignette").classList.add("active"),Number.isFinite(i)&&(H("#damage-direction").style.transform=`translate(-50%, -50%) rotate(${i}rad)`,H("#damage-direction").classList.remove("active"),H("#damage-direction").offsetWidth,H("#damage-direction").classList.add("active"))}function fa(i){_o=i,ua(),Ue.start(i,sh,ah),H("#mobile-demo")?.classList.toggle("active",Ue.demoMode),H("#mobile-aim")?.classList.toggle("active",Ue.aiming)}Ue=new zg(H("#game-canvas"),H("#radar"),{onState:Jg,onHUD:Qg,onAnnounce:tv,onToast:yo,onKill:cv,onHit:hv,onUpgrades:dv,onShop:i=>{i.standalone||Zs(i.shop,i.credits,"#shop-panel","#shop-credits"),Zs(i.shop,i.credits,"#shop-options","#field-shop-credits")},onDamage:fv,onBuild:lv,onAchievement:rv,onDamageNumber:ov,onPerfect:()=>iv("perfect",L("banner.perfect.small"),L("banner.perfect.title"),L("banner.perfect.desc")),onGlitch:i=>sv(i),onSlowmo:i=>av(i),onStory:i=>nv(i),onDemo:i=>{H("#board-badge").classList.toggle("demo",i),H("#board-demo-state").textContent=L(i?"hud.boardDemoAuto":"hud.boardDemoManual")}});window.game=Ue;window.__game=Ue;window.nexusGame=Ue;H("#cheat-close").addEventListener("click",()=>Ue.toggleCheatConsole(!1));H("#shop-close").addEventListener("click",()=>Ue.closeShopStandalone());H("#reroll-free-button")&&H("#reroll-free-button").addEventListener("click",()=>Ue.rerollFree());H("#reroll-shop-button")&&H("#reroll-shop-button").addEventListener("click",()=>Ue.rerollShop());H("#to-shop-button")&&H("#to-shop-button").addEventListener("click",()=>Ue.gotoShop());H("#deploy-button")&&H("#deploy-button").addEventListener("click",()=>Ue.deploy());Zt(".upgrade-step").forEach(i=>i.addEventListener("click",()=>{if(i.dataset.step==="shop")Ue.gotoShop();else{const e=H("#free-phase"),t=H("#shop-phase");e&&(e.style.display=""),t&&(t.style.display="none"),Zt(".upgrade-step").forEach(n=>n.classList.toggle("active",n.dataset.step==="free"))}}));H("#cheat-console").addEventListener("click",i=>{i.target===H("#cheat-console")&&Ue.toggleCheatConsole(!1)});const rc=H("#mobile-pause");rc&&rc.addEventListener("click",()=>{Ue.state==="playing"&&Ue.pause()});H("#skill-bar")?.addEventListener("click",i=>{const e=i.target.closest("[data-skill]");e&&Ue.activateSkill(Number(e.dataset.skill))});H("#mobile-skills")?.addEventListener("click",i=>{const e=i.target.closest("[data-skill]");e&&Ue.activateSkill(Number(e.dataset.skill))});function pv(){const i=document.getElementById("cheat-buttons");if(!i)return;const e=[{code:"lockon",key:"lock",label:"锁头",desc:"LOCKON"},{code:"autofire",key:"auto",label:"自动射击",desc:"AUTOFIRE"},{code:"godmode",key:"god",label:"无敌",desc:"GODMODE"},{code:"infinity",key:"ammo",label:"无限弹药",desc:"INFINITY"},{code:"xray",key:"wall",label:"透视",desc:"XRAY"},{code:"timeslip",key:"slow",label:"子弹时间",desc:"TIMESLIP"}],t=[{code:"purge",label:"清场",desc:"PURGE"},{code:"arsenal",label:"全武器",desc:"ARSENAL"},{code:"recharge",label:"回满",desc:"RECHARGE"},{code:"overbound",label:"协议全开",desc:"OVERBOUND"},{code:"standdown",label:"解除全部",desc:"STANDDOWN"}];i.innerHTML='<div class="cheat-btn-group"><span class="cheat-btn-label">切换类 // TOGGLE</span><div class="cheat-btn-grid">'+e.map(n=>`<button class="cheat-btn" data-cheat="${n.code}" data-cheat-key="${n.key}"><b>${L("cheat.btn."+n.code)}</b><small>${n.desc}</small></button>`).join("")+'</div></div><div class="cheat-btn-group"><span class="cheat-btn-label">指令类 // ACTION</span><div class="cheat-btn-grid">'+t.map(n=>`<button class="cheat-btn action" data-cheat="${n.code}"><b>${L("cheat.btn."+n.code)}</b><small>${n.desc}</small></button>`).join("")+"</div></div>",i.querySelectorAll("[data-cheat]").forEach(n=>{n.addEventListener("click",()=>Ue.applyCheat(n.dataset.cheat))})}pv();H("#start-button").addEventListener("click",()=>fa(ih));H("#training-button").addEventListener("click",()=>fa("training"));H("#resume-button").addEventListener("click",()=>Ue.resume());H("#pause-button").addEventListener("click",()=>Ue.pause());H("#restart-button").addEventListener("click",()=>fa(_o));H("#retry-button").addEventListener("click",()=>fa(_o));H("#quit-button").addEventListener("click",()=>Ue.quit());H("#end-quit-button").addEventListener("click",()=>Ue.quit());H("#audio-toggle").addEventListener("click",()=>{const i=Ue.audio.toggle();localStorage.setItem("nexus-audio",i?"1":"0"),Li()});localStorage.getItem("nexus-audio")==="0"&&(Ue.audio.enabled=!1);Li();window.nexusSettings=Ne;window.nexusSettingsApi={setSetting:$c,resetSettings:Yc,defaults:li,applySettings:Li};let ir=0,sr=performance.now();function oh(i){if(ir+=1,i-sr>=1e3){const e=Math.round(ir*1e3/(i-sr));if(Ne.showFps){const t=H("#fps-counter");t&&(t.textContent=`${e} FPS`)}ir=0,sr=i}requestAnimationFrame(oh)}requestAnimationFrame(oh);document.addEventListener("keydown",i=>{i.code==="Escape"&&H("#modal-backdrop").classList.contains("active")&&ua(),H("#upgrade-screen").classList.contains("active")&&(["Digit1","Digit2","Digit3"].includes(i.code)?Ue.chooseFreeUpgrade(Number(i.code.slice(-1))-1):i.code==="Enter"&&Ue.deploy())});function mv(){th();const i=H("#device-badge");i&&(i.textContent=L("device.badge."+vo)),sa&&rh(sa)}Ug(mv);try{const i=localStorage.getItem("nexus-lang");i&&i!==Qc()&&eh(i)}catch{}th();xo();
