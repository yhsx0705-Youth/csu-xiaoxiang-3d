(()=>{var gp=0,ff=1,xp=2;var df=1,tu=2,Nr=3,Zr=0,Wn=1,bn=2,ts=0,so=1,ns=2,pf=3,mf=4,yp=5,Cs=100,vp=101,_p=102,bp=103,Mp=104,Sp=200,wp=201,Tp=202,Ep=203,Ec=204,Ac=205,Ap=206,Cp=207,Rp=208,Ip=209,Pp=210,Lp=211,Dp=212,Up=213,kp=214,nu=0,iu=1,ru=2,oo=3,su=4,ou=5,au=6,lu=7,yl=0,Np=1,Fp=2,is=0,Bp=1,Op=2,zp=3,cu=4,Vp=5,Gp=6,Hp=7,Qh="attached",Wp="detached",gf=300,mo=301,go=302,uu=303,hu=304,vl=306,Cc=1e3,As=1001,Rc=1002,Bi=1003,Xp=1004;var _l=1005;var Gi=1006,fu=1007;var Us=1008;var Sr=1009,xf=1010,yf=1011,ha=1012,du=1013,ks=1014,sr=1015,Ns=1016,pu=1017,mu=1018,fa=1020,vf=35902,_f=1021,bf=1022,Ri=1023,sa=1026,da=1027,gu=1028,xu=1029,Mf=1030,yu=1031;var vu=1033,bl=33776,Ml=33777,Sl=33778,wl=33779,_u=35840,bu=35841,Mu=35842,Su=35843,wu=36196,Tu=37492,Eu=37496,Au=37808,Cu=37809,Ru=37810,Iu=37811,Pu=37812,Lu=37813,Du=37814,Uu=37815,ku=37816,Nu=37817,Fu=37818,Bu=37819,Ou=37820,zu=37821,Tl=36492,Vu=36494,Gu=36495,Sf=36283,Hu=36284,Wu=36285,Xu=36286;var Ya=2300,Ic=2301,Tc=2302,ef=2400,tf=2401,nf=2402;var qp=3200,$p=3201;var El=0,Yp=1,rs="",_n="srgb",Kr="srgb-linear",Za="linear",on="srgb";var ro=7680;var rf=519,Zp=512,Kp=513,Jp=514,wf=515,jp=516,Qp=517,e0=518,t0=519,sf=35044,pa=35048;var Tf="300 es",_r=2e3,Ka=2001;var Jr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nd=1234567,Wa=Math.PI/180,ao=180/Math.PI;function xo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(di[n&255]+di[n>>8&255]+di[n>>16&255]+di[n>>24&255]+"-"+di[e&255]+di[e>>8&255]+"-"+di[e>>16&15|64]+di[e>>24&255]+"-"+di[t&63|128]+di[t>>8&255]+"-"+di[t>>16&255]+di[t>>24&255]+di[i&255]+di[i>>8&255]+di[i>>16&255]+di[i>>24&255]).toLowerCase()}function zt(n,e,t){return Math.max(e,Math.min(t,n))}function Ef(n,e){return(n%e+e)%e}function A1(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function C1(n,e,t){return n!==e?(t-n)/(e-n):0}function Xa(n,e,t){return(1-t)*n+t*e}function R1(n,e,t,i){return Xa(n,e,1-Math.exp(-t*i))}function I1(n,e=1){return e-Math.abs(Ef(n,e*2)-e)}function P1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function L1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function D1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function U1(n,e){return n+Math.random()*(e-n)}function k1(n){return n*(.5-Math.random())}function N1(n){n!==void 0&&(Nd=n);let e=Nd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function F1(n){return n*Wa}function B1(n){return n*ao}function O1(n){return(n&n-1)===0&&n!==0}function z1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function V1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function G1(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),f=o((e+i)/2),u=s((e-i)/2),p=o((e-i)/2),d=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*f,c*u,c*p,a*l);break;case"YZY":n.set(c*p,a*f,c*u,a*l);break;case"ZXZ":n.set(c*u,c*p,a*f,a*l);break;case"XZX":n.set(a*f,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*f,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ia(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function wi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var cn={DEG2RAD:Wa,RAD2DEG:ao,generateUUID:xo,clamp:zt,euclideanModulo:Ef,mapLinear:A1,inverseLerp:C1,lerp:Xa,damp:R1,pingpong:I1,smoothstep:P1,smootherstep:L1,randInt:D1,randFloat:U1,randFloatSpread:k1,seededRandom:N1,degToRad:F1,radToDeg:B1,isPowerOfTwo:O1,ceilPowerOfTwo:z1,floorPowerOfTwo:V1,setQuaternionFromProperEuler:G1,normalize:wi,denormalize:ia},dt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(zt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(zt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],f=i[r+2],u=i[r+3],p=s[o+0],d=s[o+1],g=s[o+2],y=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u;return}if(a===1){e[t+0]=p,e[t+1]=d,e[t+2]=g,e[t+3]=y;return}if(u!==y||c!==p||l!==d||f!==g){let h=1-a,m=c*p+l*d+f*g+u*y,S=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){let M=Math.sqrt(w),v=Math.atan2(M,m*S);h=Math.sin(h*v)/M,a=Math.sin(a*v)/M}let x=a*S;if(c=c*h+p*x,l=l*h+d*x,f=f*h+g*x,u=u*h+y*x,h===1-a){let M=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=M,l*=M,f*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],f=i[r+3],u=s[o],p=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+f*u+c*d-l*p,e[t+1]=c*g+f*p+l*u-a*d,e[t+2]=l*g+f*d+a*p-c*u,e[t+3]=f*g-a*u-c*p-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(r/2),u=a(s/2),p=c(i/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=p*f*u+l*d*g,this._y=l*d*u-p*f*g,this._z=l*f*g+p*d*u,this._w=l*f*u-p*d*g;break;case"YXZ":this._x=p*f*u+l*d*g,this._y=l*d*u-p*f*g,this._z=l*f*g-p*d*u,this._w=l*f*u+p*d*g;break;case"ZXY":this._x=p*f*u-l*d*g,this._y=l*d*u+p*f*g,this._z=l*f*g+p*d*u,this._w=l*f*u-p*d*g;break;case"ZYX":this._x=p*f*u-l*d*g,this._y=l*d*u+p*f*g,this._z=l*f*g-p*d*u,this._w=l*f*u+p*d*g;break;case"YZX":this._x=p*f*u+l*d*g,this._y=l*d*u+p*f*g,this._z=l*f*g-p*d*u,this._w=l*f*u-p*d*g;break;case"XZY":this._x=p*f*u-l*d*g,this._y=l*d*u-p*f*g,this._z=l*f*g+p*d*u,this._w=l*f*u+p*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],f=t[6],u=t[10],p=i+a+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(f-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(f-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=i*f+o*a+r*l-s*c,this._y=r*f+o*c+s*a-i*l,this._z=s*f+o*l+i*c-r*a,this._w=o*f-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,a),u=Math.sin((1-t)*f)/l,p=Math.sin(t*f)/l;return this._w=o*u+this._w*p,this._x=i*u+this._x*p,this._y=r*u+this._y*p,this._z=s*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),f=2*(a*t-s*r),u=2*(s*i-o*t);return this.x=t+c*l+o*u-a*f,this.y=i+c*f+a*l-s*u,this.z=r+c*u+s*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(zt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Th.copy(this).projectOnVector(e),this.sub(Th)}reflect(e){return this.sub(Th.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(zt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Th=new X,Fd=new Bn,Ct=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],u=i[7],p=i[2],d=i[5],g=i[8],y=r[0],h=r[3],m=r[6],S=r[1],w=r[4],x=r[7],M=r[2],v=r[5],A=r[8];return s[0]=o*y+a*S+c*M,s[3]=o*h+a*w+c*v,s[6]=o*m+a*x+c*A,s[1]=l*y+f*S+u*M,s[4]=l*h+f*w+u*v,s[7]=l*m+f*x+u*A,s[2]=p*y+d*S+g*M,s[5]=p*h+d*w+g*v,s[8]=p*m+d*x+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*o*f-t*a*l-i*s*f+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=f*o-a*l,p=a*c-f*s,d=l*s-o*c,g=t*u+i*p+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(r*l-f*i)*y,e[2]=(a*i-r*o)*y,e[3]=p*y,e[4]=(f*t-r*c)*y,e[5]=(r*s-a*t)*y,e[6]=d*y,e[7]=(i*c-l*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Eh.makeScale(e,t)),this}rotate(e){return this.premultiply(Eh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Eh=new Ct;function Af(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ja(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function n0(){let n=Ja("canvas");return n.style.display="block",n}var Bd={};function lo(n){n in Bd||(Bd[n]=!0,console.warn(n))}function i0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Od=new Ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zd=new Ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function H1(){let n={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===on&&(r.r=Yr(r.r),r.g=Yr(r.g),r.b=Yr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===on&&(r.r=ra(r.r),r.g=ra(r.g),r.b=ra(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===rs?Za:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return lo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return lo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Kr]:{primaries:e,whitePoint:i,transfer:Za,toXYZ:Od,fromXYZ:zd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:e,whitePoint:i,transfer:on,toXYZ:Od,fromXYZ:zd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),n}var Zt=H1();function Yr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ra(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Wo,Pc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Wo===void 0&&(Wo=Ja("canvas")),Wo.width=e.width,Wo.height=e.height;let r=Wo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Wo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ja("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Yr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Yr(t[i]/255)*255):t[i]=Yr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},W1=0,oa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=xo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ah(r[o].image)):s.push(Ah(r[o]))}else s=Ah(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Ah(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Pc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var X1=0,Ch=new X,Ti=class n extends Jr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=As,r=As,s=Gi,o=Us,a=Ri,c=Sr,l=n.DEFAULT_ANISOTROPY,f=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=xo(),this.name="",this.source=new oa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ch).x}get height(){return this.source.getSize(Ch).y}get depth(){return this.source.getSize(Ch).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cc:e.x=e.x-Math.floor(e.x);break;case As:e.x=e.x<0?0:1;break;case Rc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cc:e.y=e.y-Math.floor(e.y);break;case As:e.y=e.y<0?0:1;break;case Rc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ti.DEFAULT_IMAGE=null;Ti.DEFAULT_MAPPING=gf;Ti.DEFAULT_ANISOTROPY=1;var $t=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],f=c[4],u=c[8],p=c[1],d=c[5],g=c[9],y=c[2],h=c[6],m=c[10];if(Math.abs(f-p)<.01&&Math.abs(u-y)<.01&&Math.abs(g-h)<.01){if(Math.abs(f+p)<.1&&Math.abs(u+y)<.1&&Math.abs(g+h)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,x=(d+1)/2,M=(m+1)/2,v=(f+p)/4,A=(u+y)/4,R=(g+h)/4;return w>x&&w>M?w<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(w),r=v/i,s=A/i):x>M?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=v/r,s=R/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=A/s,r=R/s),this.set(i,r,s,t),this}let S=Math.sqrt((h-g)*(h-g)+(u-y)*(u-y)+(p-f)*(p-f));return Math.abs(S)<.001&&(S=1),this.x=(h-g)/S,this.y=(u-y)/S,this.z=(p-f)/S,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this.w=zt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this.w=zt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(zt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lc=class extends Jr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Ti(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Gi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new oa(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nr=class extends Lc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ja=class extends Ti{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dc=class extends Ti{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oi=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=gr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gr):gr.fromBufferAttribute(s,o),gr.applyMatrix4(e.matrixWorld),this.expandByPoint(gr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),nc.copy(i.boundingBox)),nc.applyMatrix4(e.matrixWorld),this.union(nc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gr),gr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fa),ic.subVectors(this.max,Fa),Xo.subVectors(e.a,Fa),qo.subVectors(e.b,Fa),$o.subVectors(e.c,Fa),bs.subVectors(qo,Xo),Ms.subVectors($o,qo),eo.subVectors(Xo,$o);let t=[0,-bs.z,bs.y,0,-Ms.z,Ms.y,0,-eo.z,eo.y,bs.z,0,-bs.x,Ms.z,0,-Ms.x,eo.z,0,-eo.x,-bs.y,bs.x,0,-Ms.y,Ms.x,0,-eo.y,eo.x,0];return!Rh(t,Xo,qo,$o,ic)||(t=[1,0,0,0,1,0,0,0,1],!Rh(t,Xo,qo,$o,ic))?!1:(rc.crossVectors(bs,Ms),t=[rc.x,rc.y,rc.z],Rh(t,Xo,qo,$o,ic))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hr=[new X,new X,new X,new X,new X,new X,new X,new X],gr=new X,nc=new oi,Xo=new X,qo=new X,$o=new X,bs=new X,Ms=new X,eo=new X,Fa=new X,ic=new X,rc=new X,to=new X;function Rh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){to.fromArray(n,s);let a=r.x*Math.abs(to.x)+r.y*Math.abs(to.y)+r.z*Math.abs(to.z),c=e.dot(to),l=t.dot(to),f=i.dot(to);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var q1=new oi,Ba=new X,Ih=new X,Ei=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):q1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ba.subVectors(e,this.center);let t=Ba.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ba,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ih.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ba.copy(e.center).add(Ih)),this.expandByPoint(Ba.copy(e.center).sub(Ih))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wr=new X,Ph=new X,sc=new X,Ss=new X,Lh=new X,oc=new X,Dh=new X,jr=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wr.copy(this.origin).addScaledVector(this.direction,t),Wr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ph.copy(e).add(t).multiplyScalar(.5),sc.copy(t).sub(e).normalize(),Ss.copy(this.origin).sub(Ph);let s=e.distanceTo(t)*.5,o=-this.direction.dot(sc),a=Ss.dot(this.direction),c=-Ss.dot(sc),l=Ss.lengthSq(),f=Math.abs(1-o*o),u,p,d,g;if(f>0)if(u=o*c-a,p=o*a-c,g=s*f,u>=0)if(p>=-g)if(p<=g){let y=1/f;u*=y,p*=y,d=u*(u+o*p+2*a)+p*(o*u+p+2*c)+l}else p=s,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*c)+l;else p=-s,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*c)+l;else p<=-g?(u=Math.max(0,-(-o*s+a)),p=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+p*(p+2*c)+l):p<=g?(u=0,p=Math.min(Math.max(-s,-c),s),d=p*(p+2*c)+l):(u=Math.max(0,-(o*s+a)),p=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+p*(p+2*c)+l);else p=o>0?-s:s,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ph).addScaledVector(sc,p),d}intersectSphere(e,t){Wr.subVectors(e.center,this.origin);let i=Wr.dot(this.direction),r=Wr.dot(Wr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),f>=0?(s=(e.min.y-p.y)*f,o=(e.max.y-p.y)*f):(s=(e.max.y-p.y)*f,o=(e.min.y-p.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-p.z)*u,c=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,c=(e.min.z-p.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Wr)!==null}intersectTriangle(e,t,i,r,s){Lh.subVectors(t,e),oc.subVectors(i,e),Dh.crossVectors(Lh,oc);let o=this.direction.dot(Dh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ss.subVectors(this.origin,e);let c=a*this.direction.dot(oc.crossVectors(Ss,oc));if(c<0)return null;let l=a*this.direction.dot(Lh.cross(Ss));if(l<0||c+l>o)return null;let f=-a*Ss.dot(Dh);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},At=class n{constructor(e,t,i,r,s,o,a,c,l,f,u,p,d,g,y,h){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,f,u,p,d,g,y,h)}set(e,t,i,r,s,o,a,c,l,f,u,p,d,g,y,h){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=f,m[10]=u,m[14]=p,m[3]=d,m[7]=g,m[11]=y,m[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Yo.setFromMatrixColumn(e,0).length(),s=1/Yo.setFromMatrixColumn(e,1).length(),o=1/Yo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let p=o*f,d=o*u,g=a*f,y=a*u;t[0]=c*f,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=p-y*l,t[9]=-a*c,t[2]=y-p*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let p=c*f,d=c*u,g=l*f,y=l*u;t[0]=p+y*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=d*a-g,t[6]=y+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*f,d=c*u,g=l*f,y=l*u;t[0]=p-y*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*f,t[9]=y-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*f,d=o*u,g=a*f,y=a*u;t[0]=c*f,t[4]=g*l-d,t[8]=p*l+y,t[1]=c*u,t[5]=y*l+p,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,d=o*l,g=a*c,y=a*l;t[0]=c*f,t[4]=y-p*u,t[8]=g*u+d,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-l*f,t[6]=d*u+g,t[10]=p-y*u}else if(e.order==="XZY"){let p=o*c,d=o*l,g=a*c,y=a*l;t[0]=c*f,t[4]=-u,t[8]=l*f,t[1]=p*u+y,t[5]=o*f,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*f,t[10]=y*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($1,e,Y1)}lookAt(e,t,i){let r=this.elements;return zi.subVectors(e,t),zi.lengthSq()===0&&(zi.z=1),zi.normalize(),ws.crossVectors(i,zi),ws.lengthSq()===0&&(Math.abs(i.z)===1?zi.x+=1e-4:zi.z+=1e-4,zi.normalize(),ws.crossVectors(i,zi)),ws.normalize(),ac.crossVectors(zi,ws),r[0]=ws.x,r[4]=ac.x,r[8]=zi.x,r[1]=ws.y,r[5]=ac.y,r[9]=zi.y,r[2]=ws.z,r[6]=ac.z,r[10]=zi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],u=i[5],p=i[9],d=i[13],g=i[2],y=i[6],h=i[10],m=i[14],S=i[3],w=i[7],x=i[11],M=i[15],v=r[0],A=r[4],R=r[8],b=r[12],_=r[1],C=r[5],B=r[9],V=r[13],O=r[2],Y=r[6],T=r[10],k=r[14],U=r[3],Q=r[7],ie=r[11],Te=r[15];return s[0]=o*v+a*_+c*O+l*U,s[4]=o*A+a*C+c*Y+l*Q,s[8]=o*R+a*B+c*T+l*ie,s[12]=o*b+a*V+c*k+l*Te,s[1]=f*v+u*_+p*O+d*U,s[5]=f*A+u*C+p*Y+d*Q,s[9]=f*R+u*B+p*T+d*ie,s[13]=f*b+u*V+p*k+d*Te,s[2]=g*v+y*_+h*O+m*U,s[6]=g*A+y*C+h*Y+m*Q,s[10]=g*R+y*B+h*T+m*ie,s[14]=g*b+y*V+h*k+m*Te,s[3]=S*v+w*_+x*O+M*U,s[7]=S*A+w*C+x*Y+M*Q,s[11]=S*R+w*B+x*T+M*ie,s[15]=S*b+w*V+x*k+M*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],u=e[6],p=e[10],d=e[14],g=e[3],y=e[7],h=e[11],m=e[15];return g*(+s*c*u-r*l*u-s*a*p+i*l*p+r*a*d-i*c*d)+y*(+t*c*d-t*l*p+s*o*p-r*o*d+r*l*f-s*c*f)+h*(+t*l*u-t*a*d-s*o*u+i*o*d+s*a*f-i*l*f)+m*(-r*a*f-t*c*u+t*a*p+r*o*u-i*o*p+i*c*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=e[9],p=e[10],d=e[11],g=e[12],y=e[13],h=e[14],m=e[15],S=u*h*l-y*p*l+y*c*d-a*h*d-u*c*m+a*p*m,w=g*p*l-f*h*l-g*c*d+o*h*d+f*c*m-o*p*m,x=f*y*l-g*u*l+g*a*d-o*y*d-f*a*m+o*u*m,M=g*u*c-f*y*c-g*a*p+o*y*p+f*a*h-o*u*h,v=t*S+i*w+r*x+s*M;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/v;return e[0]=S*A,e[1]=(y*p*s-u*h*s-y*r*d+i*h*d+u*r*m-i*p*m)*A,e[2]=(a*h*s-y*c*s+y*r*l-i*h*l-a*r*m+i*c*m)*A,e[3]=(u*c*s-a*p*s-u*r*l+i*p*l+a*r*d-i*c*d)*A,e[4]=w*A,e[5]=(f*h*s-g*p*s+g*r*d-t*h*d-f*r*m+t*p*m)*A,e[6]=(g*c*s-o*h*s-g*r*l+t*h*l+o*r*m-t*c*m)*A,e[7]=(o*p*s-f*c*s+f*r*l-t*p*l-o*r*d+t*c*d)*A,e[8]=x*A,e[9]=(g*u*s-f*y*s-g*i*d+t*y*d+f*i*m-t*u*m)*A,e[10]=(o*y*s-g*a*s+g*i*l-t*y*l-o*i*m+t*a*m)*A,e[11]=(f*a*s-o*u*s-f*i*l+t*u*l+o*i*d-t*a*d)*A,e[12]=M*A,e[13]=(f*y*r-g*u*r+g*i*p-t*y*p-f*i*h+t*u*h)*A,e[14]=(g*a*r-o*y*r-g*i*c+t*y*c+o*i*h-t*a*h)*A,e[15]=(o*u*r-f*a*r+f*i*c-t*u*c-o*i*p+t*a*p)*A,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,f=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,f*a+i,f*c-r*o,0,l*c-r*a,f*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,f=o+o,u=a+a,p=s*l,d=s*f,g=s*u,y=o*f,h=o*u,m=a*u,S=c*l,w=c*f,x=c*u,M=i.x,v=i.y,A=i.z;return r[0]=(1-(y+m))*M,r[1]=(d+x)*M,r[2]=(g-w)*M,r[3]=0,r[4]=(d-x)*v,r[5]=(1-(p+m))*v,r[6]=(h+S)*v,r[7]=0,r[8]=(g+w)*A,r[9]=(h-S)*A,r[10]=(1-(p+y))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Yo.set(r[0],r[1],r[2]).length(),o=Yo.set(r[4],r[5],r[6]).length(),a=Yo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],xr.copy(this);let l=1/s,f=1/o,u=1/a;return xr.elements[0]*=l,xr.elements[1]*=l,xr.elements[2]*=l,xr.elements[4]*=f,xr.elements[5]*=f,xr.elements[6]*=f,xr.elements[8]*=u,xr.elements[9]*=u,xr.elements[10]*=u,t.setFromRotationMatrix(xr),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=_r,c=!1){let l=this.elements,f=2*s/(t-e),u=2*s/(i-r),p=(t+e)/(t-e),d=(i+r)/(i-r),g,y;if(c)g=s/(o-s),y=o*s/(o-s);else if(a===_r)g=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Ka)g=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=_r,c=!1){let l=this.elements,f=2/(t-e),u=2/(i-r),p=-(t+e)/(t-e),d=-(i+r)/(i-r),g,y;if(c)g=1/(o-s),y=o/(o-s);else if(a===_r)g=-2/(o-s),y=-(o+s)/(o-s);else if(a===Ka)g=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Yo=new X,xr=new At,$1=new X(0,0,0),Y1=new X(1,1,1),ws=new X,ac=new X,zi=new X,Vd=new At,Gd=new Bn,Gn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],f=r[9],u=r[2],p=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(zt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Vd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gd.setFromEuler(this),this.setFromQuaternion(Gd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var aa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Z1=0,Hd=new X,Zo=new Bn,Xr=new At,lc=new X,Oa=new X,K1=new X,J1=new Bn,Wd=new X(1,0,0),Xd=new X(0,1,0),qd=new X(0,0,1),$d={type:"added"},j1={type:"removed"},Ko={type:"childadded",child:null},Uh={type:"childremoved",child:null},hn=class n extends Jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Z1++}),this.uuid=xo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new X,t=new Gn,i=new Bn,r=new X(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new At},normalMatrix:{value:new Ct}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zo.setFromAxisAngle(e,t),this.quaternion.multiply(Zo),this}rotateOnWorldAxis(e,t){return Zo.setFromAxisAngle(e,t),this.quaternion.premultiply(Zo),this}rotateX(e){return this.rotateOnAxis(Wd,e)}rotateY(e){return this.rotateOnAxis(Xd,e)}rotateZ(e){return this.rotateOnAxis(qd,e)}translateOnAxis(e,t){return Hd.copy(e).applyQuaternion(this.quaternion),this.position.add(Hd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wd,e)}translateY(e){return this.translateOnAxis(Xd,e)}translateZ(e){return this.translateOnAxis(qd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?lc.copy(e):lc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xr.lookAt(Oa,lc,this.up):Xr.lookAt(lc,Oa,this.up),this.quaternion.setFromRotationMatrix(Xr),r&&(Xr.extractRotation(r.matrixWorld),Zo.setFromRotationMatrix(Xr),this.quaternion.premultiply(Zo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($d),Ko.child=e,this.dispatchEvent(Ko),Ko.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(j1),Uh.child=e,this.dispatchEvent(Uh),Uh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($d),Ko.child=e,this.dispatchEvent(Ko),Ko.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,e,K1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,J1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),u=o(e.shapes),p=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};hn.DEFAULT_UP=new X(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yr=new X,qr=new X,kh=new X,$r=new X,Jo=new X,jo=new X,Yd=new X,Nh=new X,Fh=new X,Bh=new X,Oh=new $t,zh=new $t,Vh=new $t,vr=class n{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),yr.subVectors(e,t),r.cross(yr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){yr.subVectors(r,t),qr.subVectors(i,t),kh.subVectors(e,t);let o=yr.dot(yr),a=yr.dot(qr),c=yr.dot(kh),l=qr.dot(qr),f=qr.dot(kh),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let p=1/u,d=(l*c-a*f)*p,g=(o*f-a*c)*p;return s.set(1-d-g,g,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,$r)===null?!1:$r.x>=0&&$r.y>=0&&$r.x+$r.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,$r)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,$r.x),c.addScaledVector(o,$r.y),c.addScaledVector(a,$r.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Oh.setScalar(0),zh.setScalar(0),Vh.setScalar(0),Oh.fromBufferAttribute(e,t),zh.fromBufferAttribute(e,i),Vh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Oh,s.x),o.addScaledVector(zh,s.y),o.addScaledVector(Vh,s.z),o}static isFrontFacing(e,t,i,r){return yr.subVectors(i,t),qr.subVectors(e,t),yr.cross(qr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yr.subVectors(this.c,this.b),qr.subVectors(this.a,this.b),yr.cross(qr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Jo.subVectors(r,i),jo.subVectors(s,i),Nh.subVectors(e,i);let c=Jo.dot(Nh),l=jo.dot(Nh);if(c<=0&&l<=0)return t.copy(i);Fh.subVectors(e,r);let f=Jo.dot(Fh),u=jo.dot(Fh);if(f>=0&&u<=f)return t.copy(r);let p=c*u-f*l;if(p<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(Jo,o);Bh.subVectors(e,s);let d=Jo.dot(Bh),g=jo.dot(Bh);if(g>=0&&d<=g)return t.copy(s);let y=d*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(jo,a);let h=f*g-d*u;if(h<=0&&u-f>=0&&d-g>=0)return Yd.subVectors(s,r),a=(u-f)/(u-f+(d-g)),t.copy(r).addScaledVector(Yd,a);let m=1/(h+y+p);return o=y*m,a=p*m,t.copy(i).addScaledVector(Jo,o).addScaledVector(jo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},r0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ts={h:0,s:0,l:0},cc={h:0,s:0,l:0};function Gh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var st=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Zt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Zt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Zt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Zt.workingColorSpace){if(e=Ef(e,1),t=zt(t,0,1),i=zt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Gh(o,s,e+1/3),this.g=Gh(o,s,e),this.b=Gh(o,s,e-1/3)}return Zt.colorSpaceToWorking(this,r),this}setStyle(e,t=_n){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){let i=r0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}copyLinearToSRGB(e){return this.r=ra(e.r),this.g=ra(e.g),this.b=ra(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return Zt.workingToColorSpace(pi.copy(this),e),Math.round(zt(pi.r*255,0,255))*65536+Math.round(zt(pi.g*255,0,255))*256+Math.round(zt(pi.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Zt.workingColorSpace){Zt.workingToColorSpace(pi.copy(this),t);let i=pi.r,r=pi.g,s=pi.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=f<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=Zt.workingColorSpace){return Zt.workingToColorSpace(pi.copy(this),t),e.r=pi.r,e.g=pi.g,e.b=pi.b,e}getStyle(e=_n){Zt.workingToColorSpace(pi.copy(this),e);let t=pi.r,i=pi.g,r=pi.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ts),this.setHSL(Ts.h+e,Ts.s+t,Ts.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ts),e.getHSL(cc);let i=Xa(Ts.h,cc.h,t),r=Xa(Ts.s,cc.s,t),s=Xa(Ts.l,cc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pi=new st;st.NAMES=r0;var Q1=0,br=class extends Jr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=xo(),this.name="",this.type="Material",this.blending=so,this.side=Zr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ec,this.blendDst=Ac,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ro,this.stencilZFail=ro,this.stencilZPass=ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==so&&(i.blending=this.blending),this.side!==Zr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ec&&(i.blendSrc=this.blendSrc),this.blendDst!==Ac&&(i.blendDst=this.blendDst),this.blendEquation!==Cs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==oo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ro&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ro&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ro&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Gt=class extends br{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Nn=new X,uc=new dt,e2=0,an=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:e2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=sf,this.updateRanges=[],this.gpuType=sr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)uc.fromBufferAttribute(this,t),uc.applyMatrix3(e),this.setXY(t,uc.x,uc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix3(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ia(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=wi(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ia(t,this.array)),t}setX(e,t){return this.normalized&&(t=wi(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ia(t,this.array)),t}setY(e,t){return this.normalized&&(t=wi(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ia(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wi(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ia(t,this.array)),t}setW(e,t){return this.normalized&&(t=wi(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=wi(t,this.array),i=wi(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=wi(t,this.array),i=wi(i,this.array),r=wi(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=wi(t,this.array),i=wi(i,this.array),r=wi(r,this.array),s=wi(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sf&&(e.usage=this.usage),e}};var co=class extends an{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Qa=class extends an{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var St=class extends an{constructor(e,t,i){super(new Float32Array(e),t,i)}},t2=0,er=new At,Hh=new hn,Qo=new X,Vi=new oi,za=new oi,jn=new X,Wt=class n extends Jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t2++}),this.uuid=xo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Af(e)?Qa:co)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ct().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return er.makeRotationFromQuaternion(e),this.applyMatrix4(er),this}rotateX(e){return er.makeRotationX(e),this.applyMatrix4(er),this}rotateY(e){return er.makeRotationY(e),this.applyMatrix4(er),this}rotateZ(e){return er.makeRotationZ(e),this.applyMatrix4(er),this}translate(e,t,i){return er.makeTranslation(e,t,i),this.applyMatrix4(er),this}scale(e,t,i){return er.makeScale(e,t,i),this.applyMatrix4(er),this}lookAt(e){return Hh.lookAt(e),Hh.updateMatrix(),this.applyMatrix4(Hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qo).negate(),this.translate(Qo.x,Qo.y,Qo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new St(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Vi.setFromBufferAttribute(s),this.morphTargetsRelative?(jn.addVectors(this.boundingBox.min,Vi.min),this.boundingBox.expandByPoint(jn),jn.addVectors(this.boundingBox.max,Vi.max),this.boundingBox.expandByPoint(jn)):(this.boundingBox.expandByPoint(Vi.min),this.boundingBox.expandByPoint(Vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let i=this.boundingSphere.center;if(Vi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];za.setFromBufferAttribute(a),this.morphTargetsRelative?(jn.addVectors(Vi.min,za.min),Vi.expandByPoint(jn),jn.addVectors(Vi.max,za.max),Vi.expandByPoint(jn)):(Vi.expandByPoint(za.min),Vi.expandByPoint(za.max))}Vi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)jn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(jn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)jn.fromBufferAttribute(a,l),c&&(Qo.fromBufferAttribute(e,l),jn.add(Qo)),r=Math.max(r,i.distanceToSquared(jn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new X,c[R]=new X;let l=new X,f=new X,u=new X,p=new dt,d=new dt,g=new dt,y=new X,h=new X;function m(R,b,_){l.fromBufferAttribute(i,R),f.fromBufferAttribute(i,b),u.fromBufferAttribute(i,_),p.fromBufferAttribute(s,R),d.fromBufferAttribute(s,b),g.fromBufferAttribute(s,_),f.sub(l),u.sub(l),d.sub(p),g.sub(p);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(y.copy(f).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),h.copy(u).multiplyScalar(d.x).addScaledVector(f,-g.x).multiplyScalar(C),a[R].add(y),a[b].add(y),a[_].add(y),c[R].add(h),c[b].add(h),c[_].add(h))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,b=S.length;R<b;++R){let _=S[R],C=_.start,B=_.count;for(let V=C,O=C+B;V<O;V+=3)m(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let w=new X,x=new X,M=new X,v=new X;function A(R){M.fromBufferAttribute(r,R),v.copy(M);let b=a[R];w.copy(b),w.sub(M.multiplyScalar(M.dot(b))).normalize(),x.crossVectors(v,b);let C=x.dot(c[R])<0?-1:1;o.setXYZW(R,w.x,w.y,w.z,C)}for(let R=0,b=S.length;R<b;++R){let _=S[R],C=_.start,B=_.count;for(let V=C,O=C+B;V<O;V+=3)A(e.getX(V+0)),A(e.getX(V+1)),A(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);let r=new X,s=new X,o=new X,a=new X,c=new X,l=new X,f=new X,u=new X;if(e)for(let p=0,d=e.count;p<d;p+=3){let g=e.getX(p+0),y=e.getX(p+1),h=e.getX(p+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,h),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,h),a.add(f),c.add(f),l.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(h,l.x,l.y,l.z)}else for(let p=0,d=t.count;p<d;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),i.setXYZ(p+0,f.x,f.y,f.z),i.setXYZ(p+1,f.x,f.y,f.z),i.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jn.fromBufferAttribute(e,t),jn.normalize(),e.setXYZ(t,jn.x,jn.y,jn.z)}toNonIndexed(){function e(a,c){let l=a.array,f=a.itemSize,u=a.normalized,p=new l.constructor(c.length*f),d=0,g=0;for(let y=0,h=c.length;y<h;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*f;for(let m=0;m<f;m++)p[g++]=l[d++]}return new an(p,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let f=0,u=l.length;f<u;f++){let p=l[f],d=e(p,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let u=0,p=l.length;u<p;u++){let d=l[u];f.push(d.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let f=r[l];this.setAttribute(l,f.clone(t))}let s=e.morphAttributes;for(let l in s){let f=[],u=s[l];for(let p=0,d=u.length;p<d;p++)f.push(u[p].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,f=o.length;l<f;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zd=new At,no=new jr,hc=new Ei,Kd=new X,fc=new X,dc=new X,pc=new X,Wh=new X,mc=new X,Jd=new X,gc=new X,pt=class extends hn{constructor(e=new Wt,t=new Gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){mc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let f=a[c],u=s[c];f!==0&&(Wh.fromBufferAttribute(u,e),o?mc.addScaledVector(Wh,f):mc.addScaledVector(Wh.sub(t),f))}t.add(mc)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hc.copy(i.boundingSphere),hc.applyMatrix4(s),no.copy(e.ray).recast(e.near),!(hc.containsPoint(no.origin)===!1&&(no.intersectSphere(hc,Kd)===null||no.origin.distanceToSquared(Kd)>(e.far-e.near)**2))&&(Zd.copy(s).invert(),no.copy(e.ray).applyMatrix4(Zd),!(i.boundingBox!==null&&no.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,no)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,p=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let h=p[g],m=o[h.materialIndex],S=Math.max(h.start,d.start),w=Math.min(a.count,Math.min(h.start+h.count,d.start+d.count));for(let x=S,M=w;x<M;x+=3){let v=a.getX(x),A=a.getX(x+1),R=a.getX(x+2);r=xc(this,m,e,i,l,f,u,v,A,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=h.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let h=g,m=y;h<m;h+=3){let S=a.getX(h),w=a.getX(h+1),x=a.getX(h+2);r=xc(this,o,e,i,l,f,u,S,w,x),r&&(r.faceIndex=Math.floor(h/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let h=p[g],m=o[h.materialIndex],S=Math.max(h.start,d.start),w=Math.min(c.count,Math.min(h.start+h.count,d.start+d.count));for(let x=S,M=w;x<M;x+=3){let v=x,A=x+1,R=x+2;r=xc(this,m,e,i,l,f,u,v,A,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=h.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let h=g,m=y;h<m;h+=3){let S=h,w=h+1,x=h+2;r=xc(this,o,e,i,l,f,u,S,w,x),r&&(r.faceIndex=Math.floor(h/3),t.push(r))}}}};function n2(n,e,t,i,r,s,o,a){let c;if(e.side===Wn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Zr,a),c===null)return null;gc.copy(a),gc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(gc);return l<t.near||l>t.far?null:{distance:l,point:gc.clone(),object:n}}function xc(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,fc),n.getVertexPosition(c,dc),n.getVertexPosition(l,pc);let f=n2(n,e,t,i,fc,dc,pc,Jd);if(f){let u=new X;vr.getBarycoord(Jd,fc,dc,pc,u),r&&(f.uv=vr.getInterpolatedAttribute(r,a,c,l,u,new dt)),s&&(f.uv1=vr.getInterpolatedAttribute(s,a,c,l,u,new dt)),o&&(f.normal=vr.getInterpolatedAttribute(o,a,c,l,u,new X),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new X,materialIndex:0};vr.getNormal(fc,dc,pc,p.normal),f.face=p,f.barycoord=u}return f}var en=class n extends Wt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],f=[],u=[],p=0,d=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(u,2));function g(y,h,m,S,w,x,M,v,A,R,b){let _=x/A,C=M/R,B=x/2,V=M/2,O=v/2,Y=A+1,T=R+1,k=0,U=0,Q=new X;for(let ie=0;ie<T;ie++){let Te=ie*C-V;for(let fe=0;fe<Y;fe++){let j=fe*_-B;Q[y]=j*S,Q[h]=Te*w,Q[m]=O,l.push(Q.x,Q.y,Q.z),Q[y]=0,Q[h]=0,Q[m]=v>0?1:-1,f.push(Q.x,Q.y,Q.z),u.push(fe/A),u.push(1-ie/R),k+=1}}for(let ie=0;ie<R;ie++)for(let Te=0;Te<A;Te++){let fe=p+Te+Y*ie,j=p+Te+Y*(ie+1),ae=p+(Te+1)+Y*(ie+1),K=p+(Te+1)+Y*ie;c.push(fe,j,K),c.push(j,ae,K),U+=6}a.addGroup(d,U,b),d+=U,p+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function yo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function xi(n){let e={};for(let t=0;t<n.length;t++){let i=yo(n[t]);for(let r in i)e[r]=i[r]}return e}function i2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Cf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Zt.workingColorSpace}var s0={clone:yo,merge:xi},r2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mi=class extends br{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r2,this.fragmentShader=s2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yo(e.uniforms),this.uniformsGroups=i2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},el=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=_r,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Es=new X,jd=new dt,Qd=new dt,Fn=class extends el{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ao*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ao*2*Math.atan(Math.tan(Wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Es.x,Es.y).multiplyScalar(-e/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Es.x,Es.y).multiplyScalar(-e/Es.z)}getViewSize(e,t){return this.getViewBounds(e,jd,Qd),t.subVectors(Qd,jd)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wa*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ea=-90,ta=1,Uc=class extends hn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Fn(ea,ta,e,t);r.layers=this.layers,this.add(r);let s=new Fn(ea,ta,e,t);s.layers=this.layers,this.add(s);let o=new Fn(ea,ta,e,t);o.layers=this.layers,this.add(o);let a=new Fn(ea,ta,e,t);a.layers=this.layers,this.add(a);let c=new Fn(ea,ta,e,t);c.layers=this.layers,this.add(c);let l=new Fn(ea,ta,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===_r)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ka)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,f]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(t,f),e.setRenderTarget(u,p,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},tl=class extends Ti{constructor(e=[],t=mo,i,r,s,o,a,c,l,f){super(e,t,i,r,s,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},kc=class extends nr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new tl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new en(5,5,5),s=new mi({name:"CubemapFromEquirect",uniforms:yo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wn,blending:ts});s.uniforms.tEquirect.value=t;let o=new pt(r,s),a=t.minFilter;return t.minFilter===Us&&(t.minFilter=Gi),new Uc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},kt=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},o2={type:"move"},la=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let h=t.getJointPose(y,i),m=this._getHandJoint(l,y);h!==null&&(m.matrix.fromArray(h.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=h.radius),m.visible=h!==null}let f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=f.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&p>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(o2)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},nl=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new st(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var il=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ep=new X,tp=new $t,np=new $t,a2=new X,ip=new At,yc=new X,Xh=new Ei,rp=new At,qh=new jr,rl=class extends pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qh,this.bindMatrix=new At,this.bindMatrixInverse=new At,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new oi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,yc),this.boundingBox.expandByPoint(yc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ei),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,yc),this.boundingSphere.expandByPoint(yc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xh.copy(this.boundingSphere),Xh.applyMatrix4(r),e.ray.intersectsSphere(Xh)!==!1&&(rp.copy(r).invert(),qh.copy(e.ray).applyMatrix4(rp),!(this.boundingBox!==null&&qh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,qh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new $t,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Qh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;tp.fromBufferAttribute(r.attributes.skinIndex,e),np.fromBufferAttribute(r.attributes.skinWeight,e),ep.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=np.getComponent(s);if(o!==0){let a=tp.getComponent(s);ip.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(a2.copy(ep).applyMatrix4(ip),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ca=class extends hn{constructor(){super(),this.isBone=!0,this.type="Bone"}},uo=class extends Ti{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Bi,f=Bi,u,p){super(null,o,a,c,l,f,r,s,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sp=new At,l2=new At,sl=class n{constructor(e=[],t=[]){this.uuid=xo(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new At)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new At;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:l2;sp.multiplyMatrices(a,t[s]),sp.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new uo(t,e,e,Ri,sr);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new ca),this.bones.push(o),this.boneInverses.push(new At().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=i[r];e.boneInverses.push(a.toArray())}return e}},Rs=class extends an{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},na=new At,op=new At,vc=[],ap=new oi,c2=new At,Va=new pt,Ga=new Ei,Mr=class extends pt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,c2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,na),ap.copy(e.boundingBox).applyMatrix4(na),this.boundingBox.union(ap)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,na),Ga.copy(e.boundingSphere).applyMatrix4(na),this.boundingSphere.union(Ga)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Va.geometry=this.geometry,Va.material=this.material,Va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ga.copy(this.boundingSphere),Ga.applyMatrix4(i),e.ray.intersectsSphere(Ga)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,na),op.multiplyMatrices(i,na),Va.matrixWorld=op,Va.raycast(e,vc);for(let o=0,a=vc.length;o<a;o++){let c=vc[o];c.instanceId=s,c.object=this,t.push(c)}vc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new uo(new Float32Array(r*this.count),r,this.count,gu,sr));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$h=new X,u2=new X,h2=new Ct,tr=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=$h.subVectors(i,t).cross(u2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta($h),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||h2.getNormalMatrix(e),r=this.coplanarPoint($h).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},io=new Ei,f2=new dt(.5,.5),_c=new X,ua=class{constructor(e=new tr,t=new tr,i=new tr,r=new tr,s=new tr,o=new tr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=_r,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],f=s[4],u=s[5],p=s[6],d=s[7],g=s[8],y=s[9],h=s[10],m=s[11],S=s[12],w=s[13],x=s[14],M=s[15];if(r[0].setComponents(l-o,d-f,m-g,M-S).normalize(),r[1].setComponents(l+o,d+f,m+g,M+S).normalize(),r[2].setComponents(l+a,d+u,m+y,M+w).normalize(),r[3].setComponents(l-a,d-u,m-y,M-w).normalize(),i)r[4].setComponents(c,p,h,x).normalize(),r[5].setComponents(l-c,d-p,m-h,M-x).normalize();else if(r[4].setComponents(l-c,d-p,m-h,M-x).normalize(),t===_r)r[5].setComponents(l+c,d+p,m+h,M+x).normalize();else if(t===Ka)r[5].setComponents(c,p,h,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),io.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),io.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(io)}intersectsSprite(e){io.center.set(0,0,0);let t=f2.distanceTo(e.center);return io.radius=.7071067811865476+t,io.applyMatrix4(e.matrixWorld),this.intersectsSphere(io)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(_c.x=r.normal.x>0?e.max.x:e.min.x,_c.y=r.normal.y>0?e.max.y:e.min.y,_c.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_c)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Is=class extends br{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lp=new At,of=new jr,bc=new Ei,Mc=new X,Qr=class extends hn{constructor(e=new Wt,t=new Is){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bc.copy(i.boundingSphere),bc.applyMatrix4(r),bc.radius+=s,e.ray.intersectsSphere(bc)===!1)return;lp.copy(r).invert(),of.copy(e.ray).applyMatrix4(lp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let p=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=p,y=d;g<y;g++){let h=l.getX(g);Mc.fromBufferAttribute(u,h),cp(Mc,h,c,r,e,t,this)}}else{let p=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=p,y=d;g<y;g++)Mc.fromBufferAttribute(u,g),cp(Mc,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function cp(n,e,t,i,r,s,o){let a=of.distanceSqToPoint(n);if(a<t){let c=new X;of.closestPointToPoint(n,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var gi=class extends Ti{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ol=class extends Ti{constructor(e,t,i=ks,r,s,o,a=Bi,c=Bi,l,f=sa,u=1){if(f!==sa&&f!==da)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,r,s,o,a,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new oa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var al=class n extends Wt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new X,f=new dt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let d=i+u/t*r;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[p]/e+1)/2,f.y=(o[p+1]/e+1)/2,c.push(f.x,f.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(a,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},wn=class n extends Wt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let f=[],u=[],p=[],d=[],g=0,y=[],h=i/2,m=0;S(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(f),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(p,3)),this.setAttribute("uv",new St(d,2));function S(){let x=new X,M=new X,v=0,A=(t-e)/i;for(let R=0;R<=s;R++){let b=[],_=R/s,C=_*(t-e)+e;for(let B=0;B<=r;B++){let V=B/r,O=V*c+a,Y=Math.sin(O),T=Math.cos(O);M.x=C*Y,M.y=-_*i+h,M.z=C*T,u.push(M.x,M.y,M.z),x.set(Y,A,T).normalize(),p.push(x.x,x.y,x.z),d.push(V,1-_),b.push(g++)}y.push(b)}for(let R=0;R<r;R++)for(let b=0;b<s;b++){let _=y[b][R],C=y[b+1][R],B=y[b+1][R+1],V=y[b][R+1];(e>0||b!==0)&&(f.push(_,C,V),v+=3),(t>0||b!==s-1)&&(f.push(C,B,V),v+=3)}l.addGroup(m,v,0),m+=v}function w(x){let M=g,v=new dt,A=new X,R=0,b=x===!0?e:t,_=x===!0?1:-1;for(let B=1;B<=r;B++)u.push(0,h*_,0),p.push(0,_,0),d.push(.5,.5),g++;let C=g;for(let B=0;B<=r;B++){let O=B/r*c+a,Y=Math.cos(O),T=Math.sin(O);A.x=b*T,A.y=h*_,A.z=b*Y,u.push(A.x,A.y,A.z),p.push(0,_,0),v.x=Y*.5+.5,v.y=T*.5*_+.5,d.push(v.x,v.y),g++}for(let B=0;B<r;B++){let V=M+B,O=C+B;x===!0?f.push(O,O+1,V):f.push(O+1,O,V),R+=3}l.addGroup(m,R,x===!0?1:2),m+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ho=class n extends wn{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ir=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let f=i[r],p=i[r+1]-f,d=(o-f)/p;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new dt:new X);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new X,r=[],s=[],o=[],a=new X,c=new At;for(let d=0;d<=e;d++){let g=d/e;r[d]=this.getTangentAt(g,new X)}s[0]=new X,o[0]=new X;let l=Number.MAX_VALUE,f=Math.abs(r[0].x),u=Math.abs(r[0].y),p=Math.abs(r[0].z);f<=l&&(l=f,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),p<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(zt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(zt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ll=class extends ir{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new dt){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*f-d*u+this.aX,l=p*u+d*f+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Nc=class extends ll{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Rf(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,f,u){let p=(o-s)/l-(a-s)/(l+f)+(a-o)/f,d=(a-o)/f-(c-o)/(f+u)+(c-a)/u;p*=f,d*=f,r(o,a,p,d)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var Sc=new X,Yh=new Rf,Zh=new Rf,Kh=new Rf,Ps=class extends ir{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new X){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,f;this.closed||a>0?l=r[(a-1)%s]:(Sc.subVectors(r[0],r[1]).add(r[0]),l=Sc);let u=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?f=r[(a+2)%s]:(Sc.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=Sc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(p),d),h=Math.pow(p.distanceToSquared(f),d);y<1e-4&&(y=1),g<1e-4&&(g=y),h<1e-4&&(h=y),Yh.initNonuniformCatmullRom(l.x,u.x,p.x,f.x,g,y,h),Zh.initNonuniformCatmullRom(l.y,u.y,p.y,f.y,g,y,h),Kh.initNonuniformCatmullRom(l.z,u.z,p.z,f.z,g,y,h)}else this.curveType==="catmullrom"&&(Yh.initCatmullRom(l.x,u.x,p.x,f.x,this.tension),Zh.initCatmullRom(l.y,u.y,p.y,f.y,this.tension),Kh.initCatmullRom(l.z,u.z,p.z,f.z,this.tension));return i.set(Yh.calc(c),Zh.calc(c),Kh.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new X().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function up(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function d2(n,e){let t=1-n;return t*t*e}function p2(n,e){return 2*(1-n)*n*e}function m2(n,e){return n*n*e}function qa(n,e,t,i){return d2(n,e)+p2(n,t)+m2(n,i)}function g2(n,e){let t=1-n;return t*t*t*e}function x2(n,e){let t=1-n;return 3*t*t*n*e}function y2(n,e){return 3*(1-n)*n*n*e}function v2(n,e){return n*n*n*e}function $a(n,e,t,i,r){return g2(n,e)+x2(n,t)+y2(n,i)+v2(n,r)}var Fc=class extends ir{constructor(e=new dt,t=new dt,i=new dt,r=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new dt){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set($a(e,r.x,s.x,o.x,a.x),$a(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bc=class extends ir{constructor(e=new X,t=new X,i=new X,r=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new X){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set($a(e,r.x,s.x,o.x,a.x),$a(e,r.y,s.y,o.y,a.y),$a(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oc=class extends ir{constructor(e=new dt,t=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new dt){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new dt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zc=class extends ir{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vc=class extends ir{constructor(e=new dt,t=new dt,i=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new dt){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(qa(e,r.x,s.x,o.x),qa(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends ir{constructor(e=new X,t=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new X){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(qa(e,r.x,s.x,o.x),qa(e,r.y,s.y,o.y),qa(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gc=class extends ir{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new dt){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],f=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(up(a,c.x,l.x,f.x,u.x),up(a,c.y,l.y,f.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new dt().fromArray(r))}return this}},_2=Object.freeze({__proto__:null,ArcCurve:Nc,CatmullRomCurve3:Ps,CubicBezierCurve:Fc,CubicBezierCurve3:Bc,EllipseCurve:ll,LineCurve:Oc,LineCurve3:zc,QuadraticBezierCurve:Vc,QuadraticBezierCurve3:cl,SplineCurve:Gc});var ul=class n extends Wt{constructor(e=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=zt(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],f=1/t,u=new X,p=new dt,d=new X,g=new X,y=new X,h=0,m=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:h=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,d.x=m*1,d.y=-h,d.z=m*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:h=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,d.x=m*1,d.y=-h,d.z=m*0,g.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(g)}for(let S=0;S<=t;S++){let w=i+S*f*r,x=Math.sin(w),M=Math.cos(w);for(let v=0;v<=e.length-1;v++){u.x=e[v].x*x,u.y=e[v].y,u.z=e[v].x*M,o.push(u.x,u.y,u.z),p.x=S/t,p.y=v/(e.length-1),a.push(p.x,p.y);let A=c[3*v+0]*x,R=c[3*v+1],b=c[3*v+0]*M;l.push(A,R,b)}}for(let S=0;S<t;S++)for(let w=0;w<e.length-1;w++){let x=w+S*e.length,M=x,v=x+e.length,A=x+e.length+1,R=x+1;s.push(M,v,R),s.push(A,R,v)}this.setIndex(s),this.setAttribute("position",new St(o,3)),this.setAttribute("uv",new St(a,2)),this.setAttribute("normal",new St(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Tn=class n extends Wt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,f=c+1,u=e/a,p=t/c,d=[],g=[],y=[],h=[];for(let m=0;m<f;m++){let S=m*p-o;for(let w=0;w<l;w++){let x=w*u-s;g.push(x,-S,0),y.push(0,0,1),h.push(w/a),h.push(1-m/c)}}for(let m=0;m<c;m++)for(let S=0;S<a;S++){let w=S+l*m,x=S+l*(m+1),M=S+1+l*(m+1),v=S+1+l*m;d.push(w,x,v),d.push(x,M,v)}this.setIndex(d),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(y,3)),this.setAttribute("uv",new St(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},hl=class n extends Wt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],c=[],l=[],f=[],u=e,p=(t-e)/r,d=new X,g=new dt;for(let y=0;y<=r;y++){for(let h=0;h<=i;h++){let m=s+h/i*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,f.push(g.x,g.y)}u+=p}for(let y=0;y<r;y++){let h=y*(i+1);for(let m=0;m<i;m++){let S=m+h,w=S,x=S+i+1,M=S+i+2,v=S+1;a.push(w,x,v),a.push(x,M,v)}}this.setIndex(a),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ai=class n extends Wt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,f=[],u=new X,p=new X,d=[],g=[],y=[],h=[];for(let m=0;m<=i;m++){let S=[],w=m/i,x=0;m===0&&o===0?x=.5/t:m===i&&c===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let v=M/t;u.x=-e*Math.cos(r+v*s)*Math.sin(o+w*a),u.y=e*Math.cos(o+w*a),u.z=e*Math.sin(r+v*s)*Math.sin(o+w*a),g.push(u.x,u.y,u.z),p.copy(u).normalize(),y.push(p.x,p.y,p.z),h.push(v+x,1-w),S.push(l++)}f.push(S)}for(let m=0;m<i;m++)for(let S=0;S<t;S++){let w=f[m][S+1],x=f[m][S],M=f[m+1][S],v=f[m+1][S+1];(m!==0||o>0)&&d.push(w,x,v),(m!==i-1||c<Math.PI)&&d.push(x,M,v)}this.setIndex(d),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(y,3)),this.setAttribute("uv",new St(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var rr=class n extends Wt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],c=[],l=[],f=new X,u=new X,p=new X;for(let d=0;d<=i;d++)for(let g=0;g<=r;g++){let y=g/r*s,h=d/i*Math.PI*2;u.x=(e+t*Math.cos(h))*Math.cos(y),u.y=(e+t*Math.cos(h))*Math.sin(y),u.z=t*Math.sin(h),a.push(u.x,u.y,u.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),p.subVectors(u,f).normalize(),c.push(p.x,p.y,p.z),l.push(g/r),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=r;g++){let y=(r+1)*d+g-1,h=(r+1)*(d-1)+g-1,m=(r+1)*(d-1)+g,S=(r+1)*d+g;o.push(y,h,S),o.push(h,m,S)}this.setIndex(o),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var fl=class n extends Wt{constructor(e=new cl(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new X,c=new X,l=new dt,f=new X,u=[],p=[],d=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(p,3)),this.setAttribute("uv",new St(d,2));function y(){for(let w=0;w<t;w++)h(w);h(s===!1?t:0),S(),m()}function h(w){f=e.getPointAt(w/t,f);let x=o.normals[w],M=o.binormals[w];for(let v=0;v<=r;v++){let A=v/r*Math.PI*2,R=Math.sin(A),b=-Math.cos(A);c.x=b*x.x+R*M.x,c.y=b*x.y+R*M.y,c.z=b*x.z+R*M.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=f.x+i*c.x,a.y=f.y+i*c.y,a.z=f.z+i*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let w=1;w<=t;w++)for(let x=1;x<=r;x++){let M=(r+1)*(w-1)+(x-1),v=(r+1)*w+(x-1),A=(r+1)*w+x,R=(r+1)*(w-1)+x;g.push(M,v,R),g.push(v,A,R)}}function S(){for(let w=0;w<=t;w++)for(let x=0;x<=r;x++)l.x=w/t,l.y=x/r,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new _2[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ln=class extends br{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Hn=class extends br{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new st(16777215),this.specular=new st(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ci=class extends br{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hc=class extends br{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wc=class extends br{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function b2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var fo=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xc=class extends fo{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ef,endingEnd:ef}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case tf:s=e,a=2*t-i;break;case nf:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case tf:o=e,c=2*i-t;break;case nf:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,f=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*f,this._offsetNext=o*f}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(i-t)/(r-t),y=g*g,h=y*g,m=-p*h+2*p*y-p*g,S=(1+p)*h+(-1.5-2*p)*y+(-.5+p)*g+1,w=(-1-d)*h+(1.5+d)*y+.5*g,x=d*h-d*y;for(let M=0;M!==a;++M)s[M]=m*o[f+M]+S*o[l+M]+w*o[c+M]+x*o[u+M];return s}},qc=class extends fo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=(i-t)/(r-t),u=1-f;for(let p=0;p!==a;++p)s[p]=o[l+p]*u+o[c+p]*f;return s}},$c=class extends fo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Hi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wc(t,this.TimeBufferType),this.values=wc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:wc(e.times,Array),values:wc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new $c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ya:t=this.InterpolantFactoryMethodDiscrete;break;case Ic:t=this.InterpolantFactoryMethodLinear;break;case Tc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ya;case this.InterpolantFactoryMethodLinear:return Ic;case this.InterpolantFactoryMethodSmooth:return Tc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&b2(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Tc,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],f=e[a+1];if(l!==f&&(a!==1||l!==e[0]))if(r)c=!0;else{let u=a*i,p=u-i,d=u+i;for(let g=0;g!==i;++g){let y=t[u+g];if(y!==t[p+g]||y!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,p=o*i;for(let d=0;d!==i;++d)t[p+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Hi.prototype.ValueTypeName="";Hi.prototype.TimeBufferType=Float32Array;Hi.prototype.ValueBufferType=Float32Array;Hi.prototype.DefaultInterpolation=Ic;var Ls=class extends Hi{constructor(e,t,i){super(e,t,i)}};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Ya;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Yc=class extends Hi{constructor(e,t,i,r){super(e,t,i,r)}};Yc.prototype.ValueTypeName="color";var Zc=class extends Hi{constructor(e,t,i,r){super(e,t,i,r)}};Zc.prototype.ValueTypeName="number";var Kc=class extends fo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let f=l+a;l!==f;l+=4)Bn.slerpFlat(s,0,o,l-a,o,l,c);return s}},dl=class extends Hi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Kc(this.times,this.values,this.getValueSize(),e)}};dl.prototype.ValueTypeName="quaternion";dl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends Hi{constructor(e,t,i){super(e,t,i)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Ya;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Jc=class extends Hi{constructor(e,t,i,r){super(e,t,i,r)}};Jc.prototype.ValueTypeName="vector";var jc=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(f){a++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,a),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){let u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,p=l.length;u<p;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},o0=new jc,Qc=class{constructor(e){this.manager=e!==void 0?e:o0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Qc.DEFAULT_MATERIAL_NAME="__DEFAULT";var po=class extends hn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},pl=class extends po{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Jh=new At,hp=new X,fp=new X,ml=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=Sr,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ua,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;hp.setFromMatrixPosition(e.matrixWorld),t.position.copy(hp),fp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fp),t.updateMatrixWorld(),Jh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Jh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},af=class extends ml{constructor(){super(new Fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=ao*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},gl=class extends po{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new af}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},dp=new At,Ha=new X,jh=new X,lf=class extends ml{constructor(){super(new Fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new dt(4,2),this._viewportCount=6,this._viewports=[new $t(2,1,1,1),new $t(0,1,1,1),new $t(3,1,1,1),new $t(1,1,1,1),new $t(3,0,1,1),new $t(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Ha.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ha),jh.copy(i.position),jh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(jh),i.updateMatrixWorld(),r.makeTranslation(-Ha.x,-Ha.y,-Ha.z),dp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dp,i.coordinateSystem,i.reversedDepth)}},Wi=class extends po{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new lf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},xl=class extends el{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cf=class extends ml{constructor(){super(new xl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kr=class extends po{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new cf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var eu=class extends Fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var If="\\[\\]\\.:\\/",M2=new RegExp("["+If+"]","g"),Pf="[^"+If+"]",S2="[^"+If.replace("\\.","")+"]",w2=/((?:WC+[\/:])*)/.source.replace("WC",Pf),T2=/(WCOD+)?/.source.replace("WCOD",S2),E2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pf),A2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pf),C2=new RegExp("^"+w2+T2+E2+A2+"$"),R2=["material","materials","bones","map"],uf=class{constructor(e,t,i){let r=i||vn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},vn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(M2,"")}static parseTrackName(e){let t=C2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);R2.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vn.Composite=uf;vn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vn.prototype.GetterByBindingType=[vn.prototype._getValue_direct,vn.prototype._getValue_array,vn.prototype._getValue_arrayElement,vn.prototype._getValue_toArray];vn.prototype.SetterByBindingTypeAndVersioning=[[vn.prototype._setValue_direct,vn.prototype._setValue_direct_setNeedsUpdate,vn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_array,vn.prototype._setValue_array_setNeedsUpdate,vn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_arrayElement,vn.prototype._setValue_arrayElement_setNeedsUpdate,vn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_fromArray,vn.prototype._setValue_fromArray_setNeedsUpdate,vn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K_=new Float32Array(1);var pp=new At,es=class{constructor(e,t,i=0,r=1/0){this.ray=new jr(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new aa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return pp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pp),this}intersectObject(e,t=!0,i=[]){return hf(e,this,i,t),i.sort(mp),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)hf(e[r],this,i,t);return i.sort(mp),i}};function mp(n,e){return n.distance-e.distance}function hf(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)hf(s[o],e,t,!0)}}function Lf(n,e,t,i){let r=I2(i);switch(t){case _f:return n*e;case gu:return n*e/r.components*r.byteLength;case xu:return n*e/r.components*r.byteLength;case Mf:return n*e*2/r.components*r.byteLength;case yu:return n*e*2/r.components*r.byteLength;case bf:return n*e*3/r.components*r.byteLength;case Ri:return n*e*4/r.components*r.byteLength;case vu:return n*e*4/r.components*r.byteLength;case bl:case Ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sl:case wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bu:case Su:return Math.max(n,16)*Math.max(e,8)/4;case _u:case Mu:return Math.max(n,8)*Math.max(e,8)/2;case wu:case Tu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Eu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Au:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ru:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Iu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Pu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Lu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Du:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Uu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ku:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Nu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Fu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Bu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ou:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case zu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Tl:case Vu:case Gu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Sf:case Hu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Wu:case Xu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function I2(n){switch(n){case Sr:case xf:return{byteLength:1,components:1};case ha:case yf:case Ns:return{byteLength:2,components:1};case pu:case mu:return{byteLength:2,components:4};case ks:case du:case sr:return{byteLength:4,components:1};case vf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179");function I0(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function F2(n){let e=new WeakMap;function t(a,c){let l=a.array,f=a.usage,u=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,f),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let f=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,f);else{u.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<u.length;d++){let g=u[p],y=u[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++p,u[p]=y)}u.length=p+1;for(let d=0,g=u.length;d<g;d++){let y=u[d];n.bufferSubData(l,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var B2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O2=`#ifdef USE_ALPHAHASH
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
#endif`,z2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,V2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,H2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,W2=`#ifdef USE_AOMAP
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
#endif`,X2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,q2=`#ifdef USE_BATCHING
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
#endif`,$2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Z2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,K2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J2=`#ifdef USE_IRIDESCENCE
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
#endif`,j2=`#ifdef USE_BUMPMAP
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
#endif`,Q2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ig=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,og=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ag=`#define PI 3.141592653589793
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
} // validated`,lg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cg=`vec3 transformedNormal = objectNormal;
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
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tg=`#ifdef USE_GRADIENTMAP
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
}`,Eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rg=`uniform bool receiveShadow;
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
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kg=`PhysicalMaterial material;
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
#endif`,Ng=`struct PhysicalMaterial {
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
}`,Fg=`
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Og=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$g=`#if defined( USE_POINTS_UV )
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
#endif`,Yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`#ifdef USE_MORPHTARGETS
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
#endif`,ex=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ox=`#ifdef USE_NORMALMAP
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
#endif`,ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ux=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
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
#endif`,_x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mx=`float getShadowMask() {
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
}`,Sx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wx=`#ifdef USE_SKINNING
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
#endif`,Tx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ex=`#ifdef USE_SKINNING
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
#endif`,Ax=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ix=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Px=`#ifdef USE_TRANSMISSION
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
#endif`,Lx=`#ifdef USE_TRANSMISSION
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bx=`uniform sampler2D t2D;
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`#include <common>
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
}`,Wx=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSEDEPTHBUF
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
}`,Xx=`#define DISTANCE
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
}`,qx=`#define DISTANCE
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zx=`uniform float scale;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,jx=`uniform vec3 diffuse;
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
}`,Qx=`#define LAMBERT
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
}`,ey=`#define LAMBERT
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
}`,ty=`#define MATCAP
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
}`,ny=`#define MATCAP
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
}`,iy=`#define NORMAL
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
}`,ry=`#define NORMAL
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
}`,sy=`#define PHONG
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
}`,oy=`#define PHONG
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
}`,ay=`#define STANDARD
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
}`,ly=`#define STANDARD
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
}`,cy=`#define TOON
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
}`,uy=`#define TOON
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
}`,hy=`uniform float size;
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
}`,fy=`uniform vec3 diffuse;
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
}`,dy=`#include <common>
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
}`,py=`uniform vec3 color;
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
}`,my=`uniform float rotation;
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
}`,gy=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:B2,alphahash_pars_fragment:O2,alphamap_fragment:z2,alphamap_pars_fragment:V2,alphatest_fragment:G2,alphatest_pars_fragment:H2,aomap_fragment:W2,aomap_pars_fragment:X2,batching_pars_vertex:q2,batching_vertex:$2,begin_vertex:Y2,beginnormal_vertex:Z2,bsdfs:K2,iridescence_fragment:J2,bumpmap_pars_fragment:j2,clipping_planes_fragment:Q2,clipping_planes_pars_fragment:eg,clipping_planes_pars_vertex:tg,clipping_planes_vertex:ng,color_fragment:ig,color_pars_fragment:rg,color_pars_vertex:sg,color_vertex:og,common:ag,cube_uv_reflection_fragment:lg,defaultnormal_vertex:cg,displacementmap_pars_vertex:ug,displacementmap_vertex:hg,emissivemap_fragment:fg,emissivemap_pars_fragment:dg,colorspace_fragment:pg,colorspace_pars_fragment:mg,envmap_fragment:gg,envmap_common_pars_fragment:xg,envmap_pars_fragment:yg,envmap_pars_vertex:vg,envmap_physical_pars_fragment:Ig,envmap_vertex:_g,fog_vertex:bg,fog_pars_vertex:Mg,fog_fragment:Sg,fog_pars_fragment:wg,gradientmap_pars_fragment:Tg,lightmap_pars_fragment:Eg,lights_lambert_fragment:Ag,lights_lambert_pars_fragment:Cg,lights_pars_begin:Rg,lights_toon_fragment:Pg,lights_toon_pars_fragment:Lg,lights_phong_fragment:Dg,lights_phong_pars_fragment:Ug,lights_physical_fragment:kg,lights_physical_pars_fragment:Ng,lights_fragment_begin:Fg,lights_fragment_maps:Bg,lights_fragment_end:Og,logdepthbuf_fragment:zg,logdepthbuf_pars_fragment:Vg,logdepthbuf_pars_vertex:Gg,logdepthbuf_vertex:Hg,map_fragment:Wg,map_pars_fragment:Xg,map_particle_fragment:qg,map_particle_pars_fragment:$g,metalnessmap_fragment:Yg,metalnessmap_pars_fragment:Zg,morphinstance_vertex:Kg,morphcolor_vertex:Jg,morphnormal_vertex:jg,morphtarget_pars_vertex:Qg,morphtarget_vertex:ex,normal_fragment_begin:tx,normal_fragment_maps:nx,normal_pars_fragment:ix,normal_pars_vertex:rx,normal_vertex:sx,normalmap_pars_fragment:ox,clearcoat_normal_fragment_begin:ax,clearcoat_normal_fragment_maps:lx,clearcoat_pars_fragment:cx,iridescence_pars_fragment:ux,opaque_fragment:hx,packing:fx,premultiplied_alpha_fragment:dx,project_vertex:px,dithering_fragment:mx,dithering_pars_fragment:gx,roughnessmap_fragment:xx,roughnessmap_pars_fragment:yx,shadowmap_pars_fragment:vx,shadowmap_pars_vertex:_x,shadowmap_vertex:bx,shadowmask_pars_fragment:Mx,skinbase_vertex:Sx,skinning_pars_vertex:wx,skinning_vertex:Tx,skinnormal_vertex:Ex,specularmap_fragment:Ax,specularmap_pars_fragment:Cx,tonemapping_fragment:Rx,tonemapping_pars_fragment:Ix,transmission_fragment:Px,transmission_pars_fragment:Lx,uv_pars_fragment:Dx,uv_pars_vertex:Ux,uv_vertex:kx,worldpos_vertex:Nx,background_vert:Fx,background_frag:Bx,backgroundCube_vert:Ox,backgroundCube_frag:zx,cube_vert:Vx,cube_frag:Gx,depth_vert:Hx,depth_frag:Wx,distanceRGBA_vert:Xx,distanceRGBA_frag:qx,equirect_vert:$x,equirect_frag:Yx,linedashed_vert:Zx,linedashed_frag:Kx,meshbasic_vert:Jx,meshbasic_frag:jx,meshlambert_vert:Qx,meshlambert_frag:ey,meshmatcap_vert:ty,meshmatcap_frag:ny,meshnormal_vert:iy,meshnormal_frag:ry,meshphong_vert:sy,meshphong_frag:oy,meshphysical_vert:ay,meshphysical_frag:ly,meshtoon_vert:cy,meshtoon_frag:uy,points_vert:hy,points_frag:fy,shadow_vert:dy,shadow_frag:py,sprite_vert:my,sprite_frag:gy},ot={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ct}},envmap:{envMap:{value:null},envMapRotation:{value:new Ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ct},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0},uvTransform:{value:new Ct}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}}},Fr={basic:{uniforms:xi([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:xi([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new st(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:xi([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:xi([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:xi([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new st(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:xi([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:xi([ot.points,ot.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:xi([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:xi([ot.common,ot.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:xi([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:xi([ot.sprite,ot.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ct}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:xi([ot.common,ot.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:xi([ot.lights,ot.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Fr.physical={uniforms:xi([Fr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ct},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ct},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ct},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ct},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ct},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ct}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};var qu={r:0,b:0,g:0},vo=new Gn,xy=new At;function yy(n,e,t,i,r,s,o){let a=new st(0),c=s===!0?0:1,l,f,u=null,p=0,d=null;function g(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?t:e).get(x)),x}function y(w){let x=!1,M=g(w);M===null?m(a,c):M&&M.isColor&&(m(M,1),x=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function h(w,x){let M=g(x);M&&(M.isCubeTexture||M.mapping===vl)?(f===void 0&&(f=new pt(new en(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:yo(Fr.backgroundCube.uniforms),vertexShader:Fr.backgroundCube.vertexShader,fragmentShader:Fr.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(v,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),vo.copy(x.backgroundRotation),vo.x*=-1,vo.y*=-1,vo.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(vo.y*=-1,vo.z*=-1),f.material.uniforms.envMap.value=M,f.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(xy.makeRotationFromEuler(vo)),f.material.toneMapped=Zt.getTransfer(M.colorSpace)!==on,(u!==M||p!==M.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,u=M,p=M.version,d=n.toneMapping),f.layers.enableAll(),w.unshift(f,f.geometry,f.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new pt(new Tn(2,2),new mi({name:"BackgroundMaterial",uniforms:yo(Fr.background.uniforms),vertexShader:Fr.background.vertexShader,fragmentShader:Fr.background.fragmentShader,side:Zr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(M.colorSpace)!==on,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||p!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,p=M.version,d=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,x){w.getRGB(qu,Cf(n)),i.buffers.color.setClear(qu.r,qu.g,qu.b,x,o)}function S(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,x=1){a.set(w),c=x,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,m(a,c)},render:y,addToRenderList:h,dispose:S}}function vy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=p(null),s=r,o=!1;function a(_,C,B,V,O){let Y=!1,T=u(V,B,C);s!==T&&(s=T,l(s.object)),Y=d(_,V,B,O),Y&&g(_,V,B,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,x(_,C,B,V),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function f(_){return n.deleteVertexArray(_)}function u(_,C,B){let V=B.wireframe===!0,O=i[_.id];O===void 0&&(O={},i[_.id]=O);let Y=O[C.id];Y===void 0&&(Y={},O[C.id]=Y);let T=Y[V];return T===void 0&&(T=p(c()),Y[V]=T),T}function p(_){let C=[],B=[],V=[];for(let O=0;O<t;O++)C[O]=0,B[O]=0,V[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:B,attributeDivisors:V,object:_,attributes:{},index:null}}function d(_,C,B,V){let O=s.attributes,Y=C.attributes,T=0,k=B.getAttributes();for(let U in k)if(k[U].location>=0){let ie=O[U],Te=Y[U];if(Te===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&(Te=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&(Te=_.instanceColor)),ie===void 0||ie.attribute!==Te||Te&&ie.data!==Te.data)return!0;T++}return s.attributesNum!==T||s.index!==V}function g(_,C,B,V){let O={},Y=C.attributes,T=0,k=B.getAttributes();for(let U in k)if(k[U].location>=0){let ie=Y[U];ie===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&(ie=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&(ie=_.instanceColor));let Te={};Te.attribute=ie,ie&&ie.data&&(Te.data=ie.data),O[U]=Te,T++}s.attributes=O,s.attributesNum=T,s.index=V}function y(){let _=s.newAttributes;for(let C=0,B=_.length;C<B;C++)_[C]=0}function h(_){m(_,0)}function m(_,C){let B=s.newAttributes,V=s.enabledAttributes,O=s.attributeDivisors;B[_]=1,V[_]===0&&(n.enableVertexAttribArray(_),V[_]=1),O[_]!==C&&(n.vertexAttribDivisor(_,C),O[_]=C)}function S(){let _=s.newAttributes,C=s.enabledAttributes;for(let B=0,V=C.length;B<V;B++)C[B]!==_[B]&&(n.disableVertexAttribArray(B),C[B]=0)}function w(_,C,B,V,O,Y,T){T===!0?n.vertexAttribIPointer(_,C,B,O,Y):n.vertexAttribPointer(_,C,B,V,O,Y)}function x(_,C,B,V){y();let O=V.attributes,Y=B.getAttributes(),T=C.defaultAttributeValues;for(let k in Y){let U=Y[k];if(U.location>=0){let Q=O[k];if(Q===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor)),Q!==void 0){let ie=Q.normalized,Te=Q.itemSize,fe=e.get(Q);if(fe===void 0)continue;let j=fe.buffer,ae=fe.type,K=fe.bytesPerElement,he=ae===n.INT||ae===n.UNSIGNED_INT||Q.gpuType===du;if(Q.isInterleavedBufferAttribute){let le=Q.data,H=le.stride,de=Q.offset;if(le.isInstancedInterleavedBuffer){for(let N=0;N<U.locationSize;N++)m(U.location+N,le.meshPerAttribute);_.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let N=0;N<U.locationSize;N++)h(U.location+N);n.bindBuffer(n.ARRAY_BUFFER,j);for(let N=0;N<U.locationSize;N++)w(U.location+N,Te/U.locationSize,ae,ie,H*K,(de+Te/U.locationSize*N)*K,he)}else{if(Q.isInstancedBufferAttribute){for(let le=0;le<U.locationSize;le++)m(U.location+le,Q.meshPerAttribute);_.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let le=0;le<U.locationSize;le++)h(U.location+le);n.bindBuffer(n.ARRAY_BUFFER,j);for(let le=0;le<U.locationSize;le++)w(U.location+le,Te/U.locationSize,ae,ie,Te*K,Te/U.locationSize*le*K,he)}}else if(T!==void 0){let ie=T[k];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(U.location,ie);break;case 3:n.vertexAttrib3fv(U.location,ie);break;case 4:n.vertexAttrib4fv(U.location,ie);break;default:n.vertexAttrib1fv(U.location,ie)}}}}S()}function M(){R();for(let _ in i){let C=i[_];for(let B in C){let V=C[B];for(let O in V)f(V[O].object),delete V[O];delete C[B]}delete i[_]}}function v(_){if(i[_.id]===void 0)return;let C=i[_.id];for(let B in C){let V=C[B];for(let O in V)f(V[O].object),delete V[O];delete C[B]}delete i[_.id]}function A(_){for(let C in i){let B=i[C];if(B[_.id]===void 0)continue;let V=B[_.id];for(let O in V)f(V[O].object),delete V[O];delete B[_.id]}}function R(){b(),o=!0,s!==r&&(s=r,l(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:v,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:h,disableUnusedAttributes:S}}function _y(n,e,t){let i;function r(l){i=l}function s(l,f){n.drawArrays(i,l,f),t.update(f,i,1)}function o(l,f,u){u!==0&&(n.drawArraysInstanced(i,l,f,u),t.update(f,i,u))}function a(l,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,u);let d=0;for(let g=0;g<u;g++)d+=f[g];t.update(d,i,1)}function c(l,f,u,p){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],f[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,f,0,p,0,u);let g=0;for(let y=0;y<u;y++)g+=f[y]*p[y];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function by(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==Ri&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===Ns&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Sr&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==sr&&!R)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let u=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),h=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,v=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:h,maxAttributes:m,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:x,vertexTextures:M,maxSamples:v}}function My(n){let e=this,t=null,i=0,r=!1,s=!1,o=new tr,a=new Ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||i!==0||r;return r=p,i=u.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,p){t=f(u,p,0)},this.setState=function(u,p,d){let g=u.clippingPlanes,y=u.clipIntersection,h=u.clipShadows,m=n.get(u);if(!r||g===null||g.length===0||s&&!h)s?f(null):l();else{let S=s?0:i,w=S*4,x=m.clippingState||null;c.value=x,x=f(g,p,w,d);for(let M=0;M!==w;++M)x[M]=t[M];m.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,p,d,g){let y=u!==null?u.length:0,h=null;if(y!==0){if(h=c.value,g!==!0||h===null){let m=d+y*4,S=p.matrixWorldInverse;a.getNormalMatrix(S),(h===null||h.length<m)&&(h=new Float32Array(m));for(let w=0,x=d;w!==y;++w,x+=4)o.copy(u[w]).applyMatrix4(S,a),o.normal.toArray(h,x),h[x+3]=o.constant}c.value=h,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,h}}function Sy(n){let e=new WeakMap;function t(o,a){return a===uu?o.mapping=mo:a===hu&&(o.mapping=go),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===uu||a===hu)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new kc(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var ga=4,a0=[.125,.215,.35,.446,.526,.582],Mo=20,Df=new xl,l0=new st,Uf=null,kf=0,Nf=0,Ff=!1,bo=(1+Math.sqrt(5))/2,ma=1/bo,c0=[new X(-bo,ma,0),new X(bo,ma,0),new X(-ma,0,bo),new X(ma,0,bo),new X(0,bo,-ma),new X(0,bo,ma),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],wy=new X,Zu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=wy}=s;Uf=this._renderer.getRenderTarget(),kf=this._renderer.getActiveCubeFace(),Nf=this._renderer.getActiveMipmapLevel(),Ff=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=f0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=h0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uf,kf,Nf),this._renderer.xr.enabled=Ff,e.scissorTest=!1,$u(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===mo||e.mapping===go?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uf=this._renderer.getRenderTarget(),kf=this._renderer.getActiveCubeFace(),Nf=this._renderer.getActiveMipmapLevel(),Ff=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Gi,minFilter:Gi,generateMipmaps:!1,type:Ns,format:Ri,colorSpace:Kr,depthBuffer:!1},r=u0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=u0(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ty(s)),this._blurMaterial=Ey(s,e,t)}return r}_compileMaterial(e){let t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,Df)}_sceneToCubeUV(e,t,i,r,s){let c=new Fn(90,1,t,i),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,d=u.toneMapping;u.getClearColor(l0),u.toneMapping=is,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let y=new Gt({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),h=new pt(new en,y),m=!1,S=e.background;S?S.isColor&&(y.color.copy(S),e.background=null,m=!0):(y.color.copy(l0),m=!0);for(let w=0;w<6;w++){let x=w%3;x===0?(c.up.set(0,l[w],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+f[w],s.y,s.z)):x===1?(c.up.set(0,0,l[w]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+f[w],s.z)):(c.up.set(0,l[w],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+f[w]));let M=this._cubeSize;$u(r,x*M,w>2?M:0,M,M),u.setRenderTarget(r),m&&u.render(h,c),u.render(e,c)}h.geometry.dispose(),h.material.dispose(),u.toneMapping=d,u.autoClear=p,e.background=S}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===mo||e.mapping===go;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=f0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=h0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new pt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;$u(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Df)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=c0[(r-s-1)%c0.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new pt(this._lodPlanes[r],l),p=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Mo-1),y=s/g,h=isFinite(s)?1+Math.floor(f*y):Mo;h>Mo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${Mo}`);let m=[],S=0;for(let A=0;A<Mo;++A){let R=A/y,b=Math.exp(-R*R/2);m.push(b),A===0?S+=b:A<h&&(S+=2*b)}for(let A=0;A<m.length;A++)m[A]=m[A]/S;p.envMap.value=e.texture,p.samples.value=h,p.weights.value=m,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:w}=this;p.dTheta.value=g,p.mipInt.value=w-i;let x=this._sizeLods[r],M=3*x*(r>w-ga?r-w+ga:0),v=4*(this._cubeSize-x);$u(t,M,v,3*x,2*x),c.setRenderTarget(t),c.render(u,Df)}};function Ty(n){let e=[],t=[],i=[],r=n,s=n-ga+1+a0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-ga?c=a0[o-n+ga-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),f=-l,u=1+l,p=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,g=6,y=3,h=2,m=1,S=new Float32Array(y*g*d),w=new Float32Array(h*g*d),x=new Float32Array(m*g*d);for(let v=0;v<d;v++){let A=v%3*2/3-1,R=v>2?0:-1,b=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];S.set(b,y*g*v),w.set(p,h*g*v);let _=[v,v,v,v,v,v];x.set(_,m*g*v)}let M=new Wt;M.setAttribute("position",new an(S,y)),M.setAttribute("uv",new an(w,h)),M.setAttribute("faceIndex",new an(x,m)),e.push(M),r>ga&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function u0(n,e,t){let i=new nr(n,e,t);return i.texture.mapping=vl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $u(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Ey(n,e,t){let i=new Float32Array(Mo),r=new X(0,1,0);return new mi({name:"SphericalGaussianBlur",defines:{n:Mo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:$f(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function h0(){return new mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$f(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function f0(){return new mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$f(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function $f(){return`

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
	`}function Ay(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===uu||c===hu,f=c===mo||c===go;if(l||f){let u=e.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Zu(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||f&&d&&r(d)?(t===null&&(t=new Zu(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Cy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&lo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Ry(n,e,t,i){let r={},s=new WeakMap;function o(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id];let d=s.get(p);d&&(e.remove(d),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(u,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,t.memory.geometries++),p}function c(u){let p=u.attributes;for(let d in p)e.update(p[d],n.ARRAY_BUFFER)}function l(u){let p=[],d=u.index,g=u.attributes.position,y=0;if(d!==null){let S=d.array;y=d.version;for(let w=0,x=S.length;w<x;w+=3){let M=S[w+0],v=S[w+1],A=S[w+2];p.push(M,v,v,A,A,M)}}else if(g!==void 0){let S=g.array;y=g.version;for(let w=0,x=S.length/3-1;w<x;w+=3){let M=w+0,v=w+1,A=w+2;p.push(M,v,v,A,A,M)}}else return;let h=new(Af(p)?Qa:co)(p,1);h.version=y;let m=s.get(u);m&&e.remove(m),s.set(u,h)}function f(u){let p=s.get(u);if(p){let d=u.index;d!==null&&p.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:f}}function Iy(n,e,t){let i;function r(p){i=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function c(p,d){n.drawElements(i,d,s,p*o),t.update(d,i,1)}function l(p,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,p*o,g),t.update(d,i,g))}function f(p,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,p,0,g);let h=0;for(let m=0;m<g;m++)h+=d[m];t.update(h,i,1)}function u(p,d,g,y){if(g===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<p.length;m++)l(p[m]/o,d[m],y[m]);else{h.multiDrawElementsInstancedWEBGL(i,d,0,s,p,0,y,0,g);let m=0;for(let S=0;S<g;S++)m+=d[S]*y[S];t.update(m,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function Py(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Ly(n,e,t){let i=new WeakMap,r=new $t;function s(o,a,c){let l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,p=i.get(a);if(p===void 0||p.count!==u){let b=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),y===!0&&(w=3);let x=a.attributes.position.count*w,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let v=new Float32Array(x*M*4*u),A=new ja(v,x,M,u);A.type=sr,A.needsUpdate=!0;let R=w*4;for(let _=0;_<u;_++){let C=h[_],B=m[_],V=S[_],O=x*M*4*_;for(let Y=0;Y<C.count;Y++){let T=Y*R;d===!0&&(r.fromBufferAttribute(C,Y),v[O+T+0]=r.x,v[O+T+1]=r.y,v[O+T+2]=r.z,v[O+T+3]=0),g===!0&&(r.fromBufferAttribute(B,Y),v[O+T+4]=r.x,v[O+T+5]=r.y,v[O+T+6]=r.z,v[O+T+7]=0),y===!0&&(r.fromBufferAttribute(V,Y),v[O+T+8]=r.x,v[O+T+9]=r.y,v[O+T+10]=r.z,v[O+T+11]=V.itemSize===4?r.w:1)}}p={count:u,texture:A,size:new dt(x,M)},i.set(a,p),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:s}}function Dy(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return u}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var P0=new Ti,d0=new ol(1,1),L0=new ja,D0=new Dc,U0=new tl,p0=[],m0=[],g0=new Float32Array(16),x0=new Float32Array(9),y0=new Float32Array(4);function ya(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=p0[r];if(s===void 0&&(s=new Float32Array(r),p0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Xn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function qn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ju(n,e){let t=m0[e];t===void 0&&(t=new Int32Array(e),m0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Uy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xn(t,e))return;n.uniform2fv(this.addr,e),qn(t,e)}}function Ny(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xn(t,e))return;n.uniform3fv(this.addr,e),qn(t,e)}}function Fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xn(t,e))return;n.uniform4fv(this.addr,e),qn(t,e)}}function By(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),qn(t,e)}else{if(Xn(t,i))return;y0.set(i),n.uniformMatrix2fv(this.addr,!1,y0),qn(t,i)}}function Oy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),qn(t,e)}else{if(Xn(t,i))return;x0.set(i),n.uniformMatrix3fv(this.addr,!1,x0),qn(t,i)}}function zy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),qn(t,e)}else{if(Xn(t,i))return;g0.set(i),n.uniformMatrix4fv(this.addr,!1,g0),qn(t,i)}}function Vy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xn(t,e))return;n.uniform2iv(this.addr,e),qn(t,e)}}function Hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xn(t,e))return;n.uniform3iv(this.addr,e),qn(t,e)}}function Wy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xn(t,e))return;n.uniform4iv(this.addr,e),qn(t,e)}}function Xy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xn(t,e))return;n.uniform2uiv(this.addr,e),qn(t,e)}}function $y(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xn(t,e))return;n.uniform3uiv(this.addr,e),qn(t,e)}}function Yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xn(t,e))return;n.uniform4uiv(this.addr,e),qn(t,e)}}function Zy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(d0.compareFunction=wf,s=d0):s=P0,t.setTexture2D(e||s,r)}function Ky(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||D0,r)}function Jy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||U0,r)}function jy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||L0,r)}function Qy(n){switch(n){case 5126:return Uy;case 35664:return ky;case 35665:return Ny;case 35666:return Fy;case 35674:return By;case 35675:return Oy;case 35676:return zy;case 5124:case 35670:return Vy;case 35667:case 35671:return Gy;case 35668:case 35672:return Hy;case 35669:case 35673:return Wy;case 5125:return Xy;case 36294:return qy;case 36295:return $y;case 36296:return Yy;case 35678:case 36198:case 36298:case 36306:case 35682:return Zy;case 35679:case 36299:case 36307:return Ky;case 35680:case 36300:case 36308:case 36293:return Jy;case 36289:case 36303:case 36311:case 36292:return jy}}function e3(n,e){n.uniform1fv(this.addr,e)}function t3(n,e){let t=ya(e,this.size,2);n.uniform2fv(this.addr,t)}function n3(n,e){let t=ya(e,this.size,3);n.uniform3fv(this.addr,t)}function i3(n,e){let t=ya(e,this.size,4);n.uniform4fv(this.addr,t)}function r3(n,e){let t=ya(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function s3(n,e){let t=ya(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function o3(n,e){let t=ya(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function a3(n,e){n.uniform1iv(this.addr,e)}function l3(n,e){n.uniform2iv(this.addr,e)}function c3(n,e){n.uniform3iv(this.addr,e)}function u3(n,e){n.uniform4iv(this.addr,e)}function h3(n,e){n.uniform1uiv(this.addr,e)}function f3(n,e){n.uniform2uiv(this.addr,e)}function d3(n,e){n.uniform3uiv(this.addr,e)}function p3(n,e){n.uniform4uiv(this.addr,e)}function m3(n,e,t){let i=this.cache,r=e.length,s=ju(t,r);Xn(i,s)||(n.uniform1iv(this.addr,s),qn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||P0,s[o])}function g3(n,e,t){let i=this.cache,r=e.length,s=ju(t,r);Xn(i,s)||(n.uniform1iv(this.addr,s),qn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||D0,s[o])}function x3(n,e,t){let i=this.cache,r=e.length,s=ju(t,r);Xn(i,s)||(n.uniform1iv(this.addr,s),qn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||U0,s[o])}function y3(n,e,t){let i=this.cache,r=e.length,s=ju(t,r);Xn(i,s)||(n.uniform1iv(this.addr,s),qn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||L0,s[o])}function v3(n){switch(n){case 5126:return e3;case 35664:return t3;case 35665:return n3;case 35666:return i3;case 35674:return r3;case 35675:return s3;case 35676:return o3;case 5124:case 35670:return a3;case 35667:case 35671:return l3;case 35668:case 35672:return c3;case 35669:case 35673:return u3;case 5125:return h3;case 36294:return f3;case 36295:return d3;case 36296:return p3;case 35678:case 36198:case 36298:case 36306:case 35682:return m3;case 35679:case 36299:case 36307:return g3;case 35680:case 36300:case 36308:case 36293:return x3;case 36289:case 36303:case 36311:case 36292:return y3}}var Of=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Qy(t.type)}},zf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=v3(t.type)}},Vf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Bf=/(\w+)(\])?(\[|\.)?/g;function v0(n,e){n.seq.push(e),n.map[e.id]=e}function _3(n,e,t){let i=n.name,r=i.length;for(Bf.lastIndex=0;;){let s=Bf.exec(i),o=Bf.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){v0(t,l===void 0?new Of(a,n,e):new zf(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Vf(a),v0(t,u)),t=u}}}var xa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);_3(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function _0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var b3=37297,M3=0;function S3(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var b0=new Ct;function w3(n){Zt._getMatrix(b0,Zt.workingColorSpace,n);let e=`mat3( ${b0.elements.map(t=>t.toFixed(4))} )`;switch(Zt.getTransfer(n)){case Za:return[e,"LinearTransferOETF"];case on:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function M0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+S3(n.getShaderSource(e),a)}else return s}function T3(n,e){let t=w3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function E3(n,e){let t;switch(e){case Bp:t="Linear";break;case Op:t="Reinhard";break;case zp:t="Cineon";break;case cu:t="ACESFilmic";break;case Gp:t="AgX";break;case Hp:t="Neutral";break;case Vp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yu=new X;function A3(){Zt.getLuminanceCoefficients(Yu);let n=Yu.x.toFixed(4),e=Yu.y.toFixed(4),t=Yu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Al).join(`
`)}function R3(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function I3(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Al(n){return n!==""}function S0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function w0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var P3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gf(n){return n.replace(P3,D3)}var L3=new Map;function D3(n,e){let t=Bt[e];if(t===void 0){let i=L3.get(e);if(i!==void 0)t=Bt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Gf(t)}var U3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function T0(n){return n.replace(U3,k3)}function k3(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function E0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function N3(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===df?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===tu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Nr&&(e="SHADOWMAP_TYPE_VSM"),e}function F3(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case mo:case go:e="ENVMAP_TYPE_CUBE";break;case vl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function B3(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case go:e="ENVMAP_MODE_REFRACTION";break}return e}function O3(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case yl:e="ENVMAP_BLENDING_MULTIPLY";break;case Np:e="ENVMAP_BLENDING_MIX";break;case Fp:e="ENVMAP_BLENDING_ADD";break}return e}function z3(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function V3(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=N3(t),l=F3(t),f=B3(t),u=O3(t),p=z3(t),d=C3(t),g=R3(s),y=r.createProgram(),h,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Al).join(`
`),h.length>0&&(h+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Al).join(`
`),m.length>0&&(m+=`
`)):(h=[E0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Al).join(`
`),m=[E0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==is?"#define TONE_MAPPING":"",t.toneMapping!==is?Bt.tonemapping_pars_fragment:"",t.toneMapping!==is?E3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,T3("linearToOutputTexel",t.outputColorSpace),A3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Al).join(`
`)),o=Gf(o),o=S0(o,t),o=w0(o,t),a=Gf(a),a=S0(a,t),a=w0(a,t),o=T0(o),a=T0(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,h=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,m=["#define varying in",t.glslVersion===Tf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=S+h+o,x=S+m+a,M=_0(r,r.VERTEX_SHADER,w),v=_0(r,r.FRAGMENT_SHADER,x);r.attachShader(y,M),r.attachShader(y,v),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function A(C){if(n.debug.checkShaderErrors){let B=r.getProgramInfoLog(y)||"",V=r.getShaderInfoLog(M)||"",O=r.getShaderInfoLog(v)||"",Y=B.trim(),T=V.trim(),k=O.trim(),U=!0,Q=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,M,v);else{let ie=M0(r,M,"vertex"),Te=M0(r,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+Y+`
`+ie+`
`+Te)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(T===""||k==="")&&(Q=!1);Q&&(C.diagnostics={runnable:U,programLog:Y,vertexShader:{log:T,prefix:h},fragmentShader:{log:k,prefix:m}})}r.deleteShader(M),r.deleteShader(v),R=new xa(r,y),b=I3(r,y)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(y,b3)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=M3++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=M,this.fragmentShader=v,this}var G3=0,Hf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Wf(e),t.set(e,i)),i}},Wf=class{constructor(e){this.id=G3++,this.code=e,this.usedTimes=0}};function H3(n,e,t,i,r,s,o){let a=new aa,c=new Hf,l=new Set,f=[],u=r.logarithmicDepthBuffer,p=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return l.add(b),b===0?"uv":`uv${b}`}function h(b,_,C,B,V){let O=B.fog,Y=V.geometry,T=b.isMeshStandardMaterial?B.environment:null,k=(b.isMeshStandardMaterial?t:e).get(b.envMap||T),U=k&&k.mapping===vl?k.image.height:null,Q=g[b.type];b.precision!==null&&(d=r.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let ie=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Te=ie!==void 0?ie.length:0,fe=0;Y.morphAttributes.position!==void 0&&(fe=1),Y.morphAttributes.normal!==void 0&&(fe=2),Y.morphAttributes.color!==void 0&&(fe=3);let j,ae,K,he;if(Q){let xt=Fr[Q];j=xt.vertexShader,ae=xt.fragmentShader}else j=b.vertexShader,ae=b.fragmentShader,c.update(b),K=c.getVertexShaderID(b),he=c.getFragmentShaderID(b);let le=n.getRenderTarget(),H=n.state.buffers.depth.getReversed(),de=V.isInstancedMesh===!0,N=V.isBatchedMesh===!0,Ke=!!b.map,ke=!!b.matcap,q=!!k,we=!!b.aoMap,ye=!!b.lightMap,Ee=!!b.bumpMap,oe=!!b.normalMap,Ae=!!b.displacementMap,pe=!!b.emissiveMap,Je=!!b.metalnessMap,lt=!!b.roughnessMap,Mt=b.anisotropy>0,G=b.clearcoat>0,L=b.dispersion>0,te=b.iridescence>0,Re=b.sheen>0,Pe=b.transmission>0,$=Mt&&!!b.anisotropyMap,$e=G&&!!b.clearcoatMap,Ue=G&&!!b.clearcoatNormalMap,Ye=G&&!!b.clearcoatRoughnessMap,He=te&&!!b.iridescenceMap,Ne=te&&!!b.iridescenceThicknessMap,je=Re&&!!b.sheenColorMap,ft=Re&&!!b.sheenRoughnessMap,it=!!b.specularMap,ze=!!b.specularColorMap,se=!!b.specularIntensityMap,z=Pe&&!!b.transmissionMap,be=Pe&&!!b.thicknessMap,Ce=!!b.gradientMap,Oe=!!b.alphaMap,Le=b.alphaTest>0,ge=!!b.alphaHash,Qe=!!b.extensions,Ve=is;b.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Ve=n.toneMapping);let ut={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:j,fragmentShader:ae,defines:b.defines,customVertexShaderID:K,customFragmentShaderID:he,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:N,batchingColor:N&&V._colorsTexture!==null,instancing:de,instancingColor:de&&V.instanceColor!==null,instancingMorph:de&&V.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:le===null?n.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Kr,alphaToCoverage:!!b.alphaToCoverage,map:Ke,matcap:ke,envMap:q,envMapMode:q&&k.mapping,envMapCubeUVHeight:U,aoMap:we,lightMap:ye,bumpMap:Ee,normalMap:oe,displacementMap:p&&Ae,emissiveMap:pe,normalMapObjectSpace:oe&&b.normalMapType===Yp,normalMapTangentSpace:oe&&b.normalMapType===El,metalnessMap:Je,roughnessMap:lt,anisotropy:Mt,anisotropyMap:$,clearcoat:G,clearcoatMap:$e,clearcoatNormalMap:Ue,clearcoatRoughnessMap:Ye,dispersion:L,iridescence:te,iridescenceMap:He,iridescenceThicknessMap:Ne,sheen:Re,sheenColorMap:je,sheenRoughnessMap:ft,specularMap:it,specularColorMap:ze,specularIntensityMap:se,transmission:Pe,transmissionMap:z,thicknessMap:be,gradientMap:Ce,opaque:b.transparent===!1&&b.blending===so&&b.alphaToCoverage===!1,alphaMap:Oe,alphaTest:Le,alphaHash:ge,combine:b.combine,mapUv:Ke&&y(b.map.channel),aoMapUv:we&&y(b.aoMap.channel),lightMapUv:ye&&y(b.lightMap.channel),bumpMapUv:Ee&&y(b.bumpMap.channel),normalMapUv:oe&&y(b.normalMap.channel),displacementMapUv:Ae&&y(b.displacementMap.channel),emissiveMapUv:pe&&y(b.emissiveMap.channel),metalnessMapUv:Je&&y(b.metalnessMap.channel),roughnessMapUv:lt&&y(b.roughnessMap.channel),anisotropyMapUv:$&&y(b.anisotropyMap.channel),clearcoatMapUv:$e&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:Ue&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ye&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:He&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:je&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:ft&&y(b.sheenRoughnessMap.channel),specularMapUv:it&&y(b.specularMap.channel),specularColorMapUv:ze&&y(b.specularColorMap.channel),specularIntensityMapUv:se&&y(b.specularIntensityMap.channel),transmissionMapUv:z&&y(b.transmissionMap.channel),thicknessMapUv:be&&y(b.thicknessMap.channel),alphaMapUv:Oe&&y(b.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(oe||Mt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Y.attributes.uv&&(Ke||Oe),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:H,skinning:V.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:fe,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ve,decodeVideoTexture:Ke&&b.map.isVideoTexture===!0&&Zt.getTransfer(b.map.colorSpace)===on,decodeVideoTextureEmissive:pe&&b.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(b.emissiveMap.colorSpace)===on,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===bn,flipSided:b.side===Wn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Qe&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&b.extensions.multiDraw===!0||N)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ut.vertexUv1s=l.has(1),ut.vertexUv2s=l.has(2),ut.vertexUv3s=l.has(3),l.clear(),ut}function m(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)_.push(C),_.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(S(_,b),w(_,b),_.push(n.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function S(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function w(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let _=g[b.type],C;if(_){let B=Fr[_];C=s0.clone(B.uniforms)}else C=b.uniforms;return C}function M(b,_){let C;for(let B=0,V=f.length;B<V;B++){let O=f[B];if(O.cacheKey===_){C=O,++C.usedTimes;break}}return C===void 0&&(C=new V3(n,_,b,s),f.push(C)),C}function v(b){if(--b.usedTimes===0){let _=f.indexOf(b);f[_]=f[f.length-1],f.pop(),b.destroy()}}function A(b){c.remove(b)}function R(){c.dispose()}return{getParameters:h,getProgramCacheKey:m,getUniforms:x,acquireProgram:M,releaseProgram:v,releaseShaderCache:A,programs:f,dispose:R}}function W3(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function X3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function A0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function C0(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u,p,d,g,y,h){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:p,material:d,groupOrder:g,renderOrder:u.renderOrder,z:y,group:h},n[e]=m):(m.id=u.id,m.object=u,m.geometry=p,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=y,m.group=h),e++,m}function a(u,p,d,g,y,h){let m=o(u,p,d,g,y,h);d.transmission>0?i.push(m):d.transparent===!0?r.push(m):t.push(m)}function c(u,p,d,g,y,h){let m=o(u,p,d,g,y,h);d.transmission>0?i.unshift(m):d.transparent===!0?r.unshift(m):t.unshift(m)}function l(u,p){t.length>1&&t.sort(u||X3),i.length>1&&i.sort(p||A0),r.length>1&&r.sort(p||A0)}function f(){for(let u=e,p=n.length;u<p;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:f,sort:l}}function q3(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new C0,n.set(i,[o])):r>=s.length?(o=new C0,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function $3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new st};break;case"SpotLight":t={position:new X,direction:new X,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function Y3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Z3=0;function K3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function J3(n){let e=new $3,t=Y3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new X);let r=new X,s=new At,o=new At;function a(l){let f=0,u=0,p=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,g=0,y=0,h=0,m=0,S=0,w=0,x=0,M=0,v=0,A=0;l.sort(K3);for(let b=0,_=l.length;b<_;b++){let C=l[b],B=C.color,V=C.intensity,O=C.distance,Y=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=B.r*V,u+=B.g*V,p+=B.b*V;else if(C.isLightProbe){for(let T=0;T<9;T++)i.probe[T].addScaledVector(C.sh.coefficients[T],V);A++}else if(C.isDirectionalLight){let T=e.get(C);if(T.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,U=t.get(C);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,i.directionalShadow[d]=U,i.directionalShadowMap[d]=Y,i.directionalShadowMatrix[d]=C.shadow.matrix,S++}i.directional[d]=T,d++}else if(C.isSpotLight){let T=e.get(C);T.position.setFromMatrixPosition(C.matrixWorld),T.color.copy(B).multiplyScalar(V),T.distance=O,T.coneCos=Math.cos(C.angle),T.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),T.decay=C.decay,i.spot[y]=T;let k=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,k.updateMatrices(C),C.castShadow&&v++),i.spotLightMatrix[y]=k.matrix,C.castShadow){let U=t.get(C);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,i.spotShadow[y]=U,i.spotShadowMap[y]=Y,x++}y++}else if(C.isRectAreaLight){let T=e.get(C);T.color.copy(B).multiplyScalar(V),T.halfWidth.set(C.width*.5,0,0),T.halfHeight.set(0,C.height*.5,0),i.rectArea[h]=T,h++}else if(C.isPointLight){let T=e.get(C);if(T.color.copy(C.color).multiplyScalar(C.intensity),T.distance=C.distance,T.decay=C.decay,C.castShadow){let k=C.shadow,U=t.get(C);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,U.shadowCameraNear=k.camera.near,U.shadowCameraFar=k.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=C.shadow.matrix,w++}i.point[g]=T,g++}else if(C.isHemisphereLight){let T=e.get(C);T.skyColor.copy(C.color).multiplyScalar(V),T.groundColor.copy(C.groundColor).multiplyScalar(V),i.hemi[m]=T,m++}}h>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ot.LTC_FLOAT_1,i.rectAreaLTC2=ot.LTC_FLOAT_2):(i.rectAreaLTC1=ot.LTC_HALF_1,i.rectAreaLTC2=ot.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=p;let R=i.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==h||R.hemiLength!==m||R.numDirectionalShadows!==S||R.numPointShadows!==w||R.numSpotShadows!==x||R.numSpotMaps!==M||R.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=y,i.rectArea.length=h,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=x+M-v,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=v,i.numLightProbes=A,R.directionalLength=d,R.pointLength=g,R.spotLength=y,R.rectAreaLength=h,R.hemiLength=m,R.numDirectionalShadows=S,R.numPointShadows=w,R.numSpotShadows=x,R.numSpotMaps=M,R.numLightProbes=A,i.version=Z3++)}function c(l,f){let u=0,p=0,d=0,g=0,y=0,h=f.matrixWorldInverse;for(let m=0,S=l.length;m<S;m++){let w=l[m];if(w.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(h),u++}else if(w.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(h),x.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(h),d++}else if(w.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(h),o.identity(),s.copy(w.matrixWorld),s.premultiply(h),o.extractRotation(s),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let x=i.point[p];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(h),p++}else if(w.isHemisphereLight){let x=i.hemi[y];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(h),y++}}}return{setup:a,setupView:c,state:i}}function R0(n){let e=new J3(n),t=[],i=[];function r(f){l.camera=f,t.length=0,i.length=0}function s(f){t.push(f)}function o(f){i.push(f)}function a(){e.setup(t)}function c(f){e.setupView(t,f)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function j3(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new R0(n),e.set(r,[a])):s>=o.length?(a=new R0(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Q3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ev=`uniform sampler2D shadow_pass;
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
}`;function tv(n,e,t){let i=new ua,r=new dt,s=new dt,o=new $t,a=new Hc({depthPacking:$p}),c=new Wc,l={},f=t.maxTextureSize,u={[Zr]:Wn,[Wn]:Zr,[bn]:bn},p=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:Q3,fragmentShader:ev}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new Wt;g.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new pt(g,p),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=df;let m=this.type;this.render=function(v,A,R){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||v.length===0)return;let b=n.getRenderTarget(),_=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),B=n.state;B.setBlending(ts),B.buffers.depth.getReversed()?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let V=m!==Nr&&this.type===Nr,O=m===Nr&&this.type!==Nr;for(let Y=0,T=v.length;Y<T;Y++){let k=v[Y],U=k.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let Q=U.getFrameExtents();if(r.multiply(Q),s.copy(U.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/Q.x),r.x=s.x*Q.x,U.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/Q.y),r.y=s.y*Q.y,U.mapSize.y=s.y)),U.map===null||V===!0||O===!0){let Te=this.type!==Nr?{minFilter:Bi,magFilter:Bi}:{};U.map!==null&&U.map.dispose(),U.map=new nr(r.x,r.y,Te),U.map.texture.name=k.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let ie=U.getViewportCount();for(let Te=0;Te<ie;Te++){let fe=U.getViewport(Te);o.set(s.x*fe.x,s.y*fe.y,s.x*fe.z,s.y*fe.w),B.viewport(o),U.updateMatrices(k,Te),i=U.getFrustum(),x(A,R,U.camera,k,this.type)}U.isPointLightShadow!==!0&&this.type===Nr&&S(U,R),U.needsUpdate=!1}m=this.type,h.needsUpdate=!1,n.setRenderTarget(b,_,C)};function S(v,A){let R=e.update(y);p.defines.VSM_SAMPLES!==v.blurSamples&&(p.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new nr(r.x,r.y)),p.uniforms.shadow_pass.value=v.map.texture,p.uniforms.resolution.value=v.mapSize,p.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(A,null,R,p,y,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(A,null,R,d,y,null)}function w(v,A,R,b){let _=null,C=R.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(C!==void 0)_=C;else if(_=R.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let B=_.uuid,V=A.uuid,O=l[B];O===void 0&&(O={},l[B]=O);let Y=O[V];Y===void 0&&(Y=_.clone(),O[V]=Y,A.addEventListener("dispose",M)),_=Y}if(_.visible=A.visible,_.wireframe=A.wireframe,b===Nr?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:u[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let B=n.properties.get(_);B.light=R}return _}function x(v,A,R,b,_){if(v.visible===!1)return;if(v.layers.test(A.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&_===Nr)&&(!v.frustumCulled||i.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,v.matrixWorld);let V=e.update(v),O=v.material;if(Array.isArray(O)){let Y=V.groups;for(let T=0,k=Y.length;T<k;T++){let U=Y[T],Q=O[U.materialIndex];if(Q&&Q.visible){let ie=w(v,Q,b,_);v.onBeforeShadow(n,v,A,R,V,ie,U),n.renderBufferDirect(R,null,V,ie,v,U),v.onAfterShadow(n,v,A,R,V,ie,U)}}}else if(O.visible){let Y=w(v,O,b,_);v.onBeforeShadow(n,v,A,R,V,Y,null),n.renderBufferDirect(R,null,V,Y,v,null),v.onAfterShadow(n,v,A,R,V,Y,null)}}let B=v.children;for(let V=0,O=B.length;V<O;V++)x(B[V],A,R,b,_)}function M(v){v.target.removeEventListener("dispose",M);for(let R in l){let b=l[R],_=v.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var nv={[nu]:iu,[ru]:au,[su]:lu,[oo]:ou,[iu]:nu,[au]:ru,[lu]:su,[ou]:oo};function iv(n,e){function t(){let z=!1,be=new $t,Ce=null,Oe=new $t(0,0,0,0);return{setMask:function(Le){Ce!==Le&&!z&&(n.colorMask(Le,Le,Le,Le),Ce=Le)},setLocked:function(Le){z=Le},setClear:function(Le,ge,Qe,Ve,ut){ut===!0&&(Le*=Ve,ge*=Ve,Qe*=Ve),be.set(Le,ge,Qe,Ve),Oe.equals(be)===!1&&(n.clearColor(Le,ge,Qe,Ve),Oe.copy(be))},reset:function(){z=!1,Ce=null,Oe.set(-1,0,0,0)}}}function i(){let z=!1,be=!1,Ce=null,Oe=null,Le=null;return{setReversed:function(ge){if(be!==ge){let Qe=e.get("EXT_clip_control");ge?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),be=ge;let Ve=Le;Le=null,this.setClear(Ve)}},getReversed:function(){return be},setTest:function(ge){ge?le(n.DEPTH_TEST):H(n.DEPTH_TEST)},setMask:function(ge){Ce!==ge&&!z&&(n.depthMask(ge),Ce=ge)},setFunc:function(ge){if(be&&(ge=nv[ge]),Oe!==ge){switch(ge){case nu:n.depthFunc(n.NEVER);break;case iu:n.depthFunc(n.ALWAYS);break;case ru:n.depthFunc(n.LESS);break;case oo:n.depthFunc(n.LEQUAL);break;case su:n.depthFunc(n.EQUAL);break;case ou:n.depthFunc(n.GEQUAL);break;case au:n.depthFunc(n.GREATER);break;case lu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Oe=ge}},setLocked:function(ge){z=ge},setClear:function(ge){Le!==ge&&(be&&(ge=1-ge),n.clearDepth(ge),Le=ge)},reset:function(){z=!1,Ce=null,Oe=null,Le=null,be=!1}}}function r(){let z=!1,be=null,Ce=null,Oe=null,Le=null,ge=null,Qe=null,Ve=null,ut=null;return{setTest:function(xt){z||(xt?le(n.STENCIL_TEST):H(n.STENCIL_TEST))},setMask:function(xt){be!==xt&&!z&&(n.stencilMask(xt),be=xt)},setFunc:function(xt,Lt,Qt){(Ce!==xt||Oe!==Lt||Le!==Qt)&&(n.stencilFunc(xt,Lt,Qt),Ce=xt,Oe=Lt,Le=Qt)},setOp:function(xt,Lt,Qt){(ge!==xt||Qe!==Lt||Ve!==Qt)&&(n.stencilOp(xt,Lt,Qt),ge=xt,Qe=Lt,Ve=Qt)},setLocked:function(xt){z=xt},setClear:function(xt){ut!==xt&&(n.clearStencil(xt),ut=xt)},reset:function(){z=!1,be=null,Ce=null,Oe=null,Le=null,ge=null,Qe=null,Ve=null,ut=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,f={},u={},p=new WeakMap,d=[],g=null,y=!1,h=null,m=null,S=null,w=null,x=null,M=null,v=null,A=new st(0,0,0),R=0,b=!1,_=null,C=null,B=null,V=null,O=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,k=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(U)[1]),T=k>=1):U.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),T=k>=2);let Q=null,ie={},Te=n.getParameter(n.SCISSOR_BOX),fe=n.getParameter(n.VIEWPORT),j=new $t().fromArray(Te),ae=new $t().fromArray(fe);function K(z,be,Ce,Oe){let Le=new Uint8Array(4),ge=n.createTexture();n.bindTexture(z,ge),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qe=0;Qe<Ce;Qe++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(be,0,n.RGBA,1,1,Oe,0,n.RGBA,n.UNSIGNED_BYTE,Le):n.texImage2D(be+Qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Le);return ge}let he={};he[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),he[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),he[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(n.DEPTH_TEST),o.setFunc(oo),Ee(!1),oe(ff),le(n.CULL_FACE),we(ts);function le(z){f[z]!==!0&&(n.enable(z),f[z]=!0)}function H(z){f[z]!==!1&&(n.disable(z),f[z]=!1)}function de(z,be){return u[z]!==be?(n.bindFramebuffer(z,be),u[z]=be,z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=be),z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=be),!0):!1}function N(z,be){let Ce=d,Oe=!1;if(z){Ce=p.get(be),Ce===void 0&&(Ce=[],p.set(be,Ce));let Le=z.textures;if(Ce.length!==Le.length||Ce[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,Qe=Le.length;ge<Qe;ge++)Ce[ge]=n.COLOR_ATTACHMENT0+ge;Ce.length=Le.length,Oe=!0}}else Ce[0]!==n.BACK&&(Ce[0]=n.BACK,Oe=!0);Oe&&n.drawBuffers(Ce)}function Ke(z){return g!==z?(n.useProgram(z),g=z,!0):!1}let ke={[Cs]:n.FUNC_ADD,[vp]:n.FUNC_SUBTRACT,[_p]:n.FUNC_REVERSE_SUBTRACT};ke[bp]=n.MIN,ke[Mp]=n.MAX;let q={[Sp]:n.ZERO,[wp]:n.ONE,[Tp]:n.SRC_COLOR,[Ec]:n.SRC_ALPHA,[Pp]:n.SRC_ALPHA_SATURATE,[Rp]:n.DST_COLOR,[Ap]:n.DST_ALPHA,[Ep]:n.ONE_MINUS_SRC_COLOR,[Ac]:n.ONE_MINUS_SRC_ALPHA,[Ip]:n.ONE_MINUS_DST_COLOR,[Cp]:n.ONE_MINUS_DST_ALPHA,[Lp]:n.CONSTANT_COLOR,[Dp]:n.ONE_MINUS_CONSTANT_COLOR,[Up]:n.CONSTANT_ALPHA,[kp]:n.ONE_MINUS_CONSTANT_ALPHA};function we(z,be,Ce,Oe,Le,ge,Qe,Ve,ut,xt){if(z===ts){y===!0&&(H(n.BLEND),y=!1);return}if(y===!1&&(le(n.BLEND),y=!0),z!==yp){if(z!==h||xt!==b){if((m!==Cs||x!==Cs)&&(n.blendEquation(n.FUNC_ADD),m=Cs,x=Cs),xt)switch(z){case so:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ns:n.blendFunc(n.ONE,n.ONE);break;case pf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case so:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case pf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}S=null,w=null,M=null,v=null,A.set(0,0,0),R=0,h=z,b=xt}return}Le=Le||be,ge=ge||Ce,Qe=Qe||Oe,(be!==m||Le!==x)&&(n.blendEquationSeparate(ke[be],ke[Le]),m=be,x=Le),(Ce!==S||Oe!==w||ge!==M||Qe!==v)&&(n.blendFuncSeparate(q[Ce],q[Oe],q[ge],q[Qe]),S=Ce,w=Oe,M=ge,v=Qe),(Ve.equals(A)===!1||ut!==R)&&(n.blendColor(Ve.r,Ve.g,Ve.b,ut),A.copy(Ve),R=ut),h=z,b=!1}function ye(z,be){z.side===bn?H(n.CULL_FACE):le(n.CULL_FACE);let Ce=z.side===Wn;be&&(Ce=!Ce),Ee(Ce),z.blending===so&&z.transparent===!1?we(ts):we(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);let Oe=z.stencilWrite;a.setTest(Oe),Oe&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),pe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?le(n.SAMPLE_ALPHA_TO_COVERAGE):H(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(z){_!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),_=z)}function oe(z){z!==gp?(le(n.CULL_FACE),z!==C&&(z===ff?n.cullFace(n.BACK):z===xp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):H(n.CULL_FACE),C=z}function Ae(z){z!==B&&(T&&n.lineWidth(z),B=z)}function pe(z,be,Ce){z?(le(n.POLYGON_OFFSET_FILL),(V!==be||O!==Ce)&&(n.polygonOffset(be,Ce),V=be,O=Ce)):H(n.POLYGON_OFFSET_FILL)}function Je(z){z?le(n.SCISSOR_TEST):H(n.SCISSOR_TEST)}function lt(z){z===void 0&&(z=n.TEXTURE0+Y-1),Q!==z&&(n.activeTexture(z),Q=z)}function Mt(z,be,Ce){Ce===void 0&&(Q===null?Ce=n.TEXTURE0+Y-1:Ce=Q);let Oe=ie[Ce];Oe===void 0&&(Oe={type:void 0,texture:void 0},ie[Ce]=Oe),(Oe.type!==z||Oe.texture!==be)&&(Q!==Ce&&(n.activeTexture(Ce),Q=Ce),n.bindTexture(z,be||he[z]),Oe.type=z,Oe.texture=be)}function G(){let z=ie[Q];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function L(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Re(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pe(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $e(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ue(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ye(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function He(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ne(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function je(z){j.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),j.copy(z))}function ft(z){ae.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),ae.copy(z))}function it(z,be){let Ce=l.get(be);Ce===void 0&&(Ce=new WeakMap,l.set(be,Ce));let Oe=Ce.get(z);Oe===void 0&&(Oe=n.getUniformBlockIndex(be,z.name),Ce.set(z,Oe))}function ze(z,be){let Oe=l.get(be).get(z);c.get(be)!==Oe&&(n.uniformBlockBinding(be,Oe,z.__bindingPointIndex),c.set(be,Oe))}function se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},Q=null,ie={},u={},p=new WeakMap,d=[],g=null,y=!1,h=null,m=null,S=null,w=null,x=null,M=null,v=null,A=new st(0,0,0),R=0,b=!1,_=null,C=null,B=null,V=null,O=null,j.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:le,disable:H,bindFramebuffer:de,drawBuffers:N,useProgram:Ke,setBlending:we,setMaterial:ye,setFlipSided:Ee,setCullFace:oe,setLineWidth:Ae,setPolygonOffset:pe,setScissorTest:Je,activeTexture:lt,bindTexture:Mt,unbindTexture:G,compressedTexImage2D:L,compressedTexImage3D:te,texImage2D:He,texImage3D:Ne,updateUBOMapping:it,uniformBlockBinding:ze,texStorage2D:Ue,texStorage3D:Ye,texSubImage2D:Re,texSubImage3D:Pe,compressedTexSubImage2D:$,compressedTexSubImage3D:$e,scissor:je,viewport:ft,reset:se}}function rv(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,f=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(G,L){return d?new OffscreenCanvas(G,L):Ja("canvas")}function y(G,L,te){let Re=1,Pe=Mt(G);if((Pe.width>te||Pe.height>te)&&(Re=te/Math.max(Pe.width,Pe.height)),Re<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let $=Math.floor(Re*Pe.width),$e=Math.floor(Re*Pe.height);u===void 0&&(u=g($,$e));let Ue=L?g($,$e):u;return Ue.width=$,Ue.height=$e,Ue.getContext("2d").drawImage(G,0,0,$,$e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Pe.width+"x"+Pe.height+") to ("+$+"x"+$e+")."),Ue}else return"data"in G&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Pe.width+"x"+Pe.height+")."),G;return G}function h(G){return G.generateMipmaps}function m(G){n.generateMipmap(G)}function S(G){return G.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?n.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(G,L,te,Re,Pe=!1){if(G!==null){if(n[G]!==void 0)return n[G];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let $=L;if(L===n.RED&&(te===n.FLOAT&&($=n.R32F),te===n.HALF_FLOAT&&($=n.R16F),te===n.UNSIGNED_BYTE&&($=n.R8)),L===n.RED_INTEGER&&(te===n.UNSIGNED_BYTE&&($=n.R8UI),te===n.UNSIGNED_SHORT&&($=n.R16UI),te===n.UNSIGNED_INT&&($=n.R32UI),te===n.BYTE&&($=n.R8I),te===n.SHORT&&($=n.R16I),te===n.INT&&($=n.R32I)),L===n.RG&&(te===n.FLOAT&&($=n.RG32F),te===n.HALF_FLOAT&&($=n.RG16F),te===n.UNSIGNED_BYTE&&($=n.RG8)),L===n.RG_INTEGER&&(te===n.UNSIGNED_BYTE&&($=n.RG8UI),te===n.UNSIGNED_SHORT&&($=n.RG16UI),te===n.UNSIGNED_INT&&($=n.RG32UI),te===n.BYTE&&($=n.RG8I),te===n.SHORT&&($=n.RG16I),te===n.INT&&($=n.RG32I)),L===n.RGB_INTEGER&&(te===n.UNSIGNED_BYTE&&($=n.RGB8UI),te===n.UNSIGNED_SHORT&&($=n.RGB16UI),te===n.UNSIGNED_INT&&($=n.RGB32UI),te===n.BYTE&&($=n.RGB8I),te===n.SHORT&&($=n.RGB16I),te===n.INT&&($=n.RGB32I)),L===n.RGBA_INTEGER&&(te===n.UNSIGNED_BYTE&&($=n.RGBA8UI),te===n.UNSIGNED_SHORT&&($=n.RGBA16UI),te===n.UNSIGNED_INT&&($=n.RGBA32UI),te===n.BYTE&&($=n.RGBA8I),te===n.SHORT&&($=n.RGBA16I),te===n.INT&&($=n.RGBA32I)),L===n.RGB&&te===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),L===n.RGBA){let $e=Pe?Za:Zt.getTransfer(Re);te===n.FLOAT&&($=n.RGBA32F),te===n.HALF_FLOAT&&($=n.RGBA16F),te===n.UNSIGNED_BYTE&&($=$e===on?n.SRGB8_ALPHA8:n.RGBA8),te===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),te===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function x(G,L){let te;return G?L===null||L===ks||L===fa?te=n.DEPTH24_STENCIL8:L===sr?te=n.DEPTH32F_STENCIL8:L===ha&&(te=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===ks||L===fa?te=n.DEPTH_COMPONENT24:L===sr?te=n.DEPTH_COMPONENT32F:L===ha&&(te=n.DEPTH_COMPONENT16),te}function M(G,L){return h(G)===!0||G.isFramebufferTexture&&G.minFilter!==Bi&&G.minFilter!==Gi?Math.log2(Math.max(L.width,L.height))+1:G.mipmaps!==void 0&&G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?L.mipmaps.length:1}function v(G){let L=G.target;L.removeEventListener("dispose",v),R(L),L.isVideoTexture&&f.delete(L)}function A(G){let L=G.target;L.removeEventListener("dispose",A),_(L)}function R(G){let L=i.get(G);if(L.__webglInit===void 0)return;let te=G.source,Re=p.get(te);if(Re){let Pe=Re[L.__cacheKey];Pe.usedTimes--,Pe.usedTimes===0&&b(G),Object.keys(Re).length===0&&p.delete(te)}i.remove(G)}function b(G){let L=i.get(G);n.deleteTexture(L.__webglTexture);let te=G.source,Re=p.get(te);delete Re[L.__cacheKey],o.memory.textures--}function _(G){let L=i.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),i.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let Re=0;Re<6;Re++){if(Array.isArray(L.__webglFramebuffer[Re]))for(let Pe=0;Pe<L.__webglFramebuffer[Re].length;Pe++)n.deleteFramebuffer(L.__webglFramebuffer[Re][Pe]);else n.deleteFramebuffer(L.__webglFramebuffer[Re]);L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer[Re])}else{if(Array.isArray(L.__webglFramebuffer))for(let Re=0;Re<L.__webglFramebuffer.length;Re++)n.deleteFramebuffer(L.__webglFramebuffer[Re]);else n.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&n.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let Re=0;Re<L.__webglColorRenderbuffer.length;Re++)L.__webglColorRenderbuffer[Re]&&n.deleteRenderbuffer(L.__webglColorRenderbuffer[Re]);L.__webglDepthRenderbuffer&&n.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let te=G.textures;for(let Re=0,Pe=te.length;Re<Pe;Re++){let $=i.get(te[Re]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(te[Re])}i.remove(G)}let C=0;function B(){C=0}function V(){let G=C;return G>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+G+" texture units while this GPU supports only "+r.maxTextures),C+=1,G}function O(G){let L=[];return L.push(G.wrapS),L.push(G.wrapT),L.push(G.wrapR||0),L.push(G.magFilter),L.push(G.minFilter),L.push(G.anisotropy),L.push(G.internalFormat),L.push(G.format),L.push(G.type),L.push(G.generateMipmaps),L.push(G.premultiplyAlpha),L.push(G.flipY),L.push(G.unpackAlignment),L.push(G.colorSpace),L.join()}function Y(G,L){let te=i.get(G);if(G.isVideoTexture&&Je(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&te.__version!==G.version){let Re=G.image;if(Re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{he(te,G,L);return}}else G.isExternalTexture&&(te.__webglTexture=G.sourceTexture?G.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,te.__webglTexture,n.TEXTURE0+L)}function T(G,L){let te=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&te.__version!==G.version){he(te,G,L);return}t.bindTexture(n.TEXTURE_2D_ARRAY,te.__webglTexture,n.TEXTURE0+L)}function k(G,L){let te=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&te.__version!==G.version){he(te,G,L);return}t.bindTexture(n.TEXTURE_3D,te.__webglTexture,n.TEXTURE0+L)}function U(G,L){let te=i.get(G);if(G.version>0&&te.__version!==G.version){le(te,G,L);return}t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture,n.TEXTURE0+L)}let Q={[Cc]:n.REPEAT,[As]:n.CLAMP_TO_EDGE,[Rc]:n.MIRRORED_REPEAT},ie={[Bi]:n.NEAREST,[Xp]:n.NEAREST_MIPMAP_NEAREST,[_l]:n.NEAREST_MIPMAP_LINEAR,[Gi]:n.LINEAR,[fu]:n.LINEAR_MIPMAP_NEAREST,[Us]:n.LINEAR_MIPMAP_LINEAR},Te={[Zp]:n.NEVER,[t0]:n.ALWAYS,[Kp]:n.LESS,[wf]:n.LEQUAL,[Jp]:n.EQUAL,[e0]:n.GEQUAL,[jp]:n.GREATER,[Qp]:n.NOTEQUAL};function fe(G,L){if(L.type===sr&&e.has("OES_texture_float_linear")===!1&&(L.magFilter===Gi||L.magFilter===fu||L.magFilter===_l||L.magFilter===Us||L.minFilter===Gi||L.minFilter===fu||L.minFilter===_l||L.minFilter===Us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(G,n.TEXTURE_WRAP_S,Q[L.wrapS]),n.texParameteri(G,n.TEXTURE_WRAP_T,Q[L.wrapT]),(G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY)&&n.texParameteri(G,n.TEXTURE_WRAP_R,Q[L.wrapR]),n.texParameteri(G,n.TEXTURE_MAG_FILTER,ie[L.magFilter]),n.texParameteri(G,n.TEXTURE_MIN_FILTER,ie[L.minFilter]),L.compareFunction&&(n.texParameteri(G,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(G,n.TEXTURE_COMPARE_FUNC,Te[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Bi||L.minFilter!==_l&&L.minFilter!==Us||L.type===sr&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||i.get(L).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");n.texParameterf(G,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,r.getMaxAnisotropy())),i.get(L).__currentAnisotropy=L.anisotropy}}}function j(G,L){let te=!1;G.__webglInit===void 0&&(G.__webglInit=!0,L.addEventListener("dispose",v));let Re=L.source,Pe=p.get(Re);Pe===void 0&&(Pe={},p.set(Re,Pe));let $=O(L);if($!==G.__cacheKey){Pe[$]===void 0&&(Pe[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,te=!0),Pe[$].usedTimes++;let $e=Pe[G.__cacheKey];$e!==void 0&&(Pe[G.__cacheKey].usedTimes--,$e.usedTimes===0&&b(L)),G.__cacheKey=$,G.__webglTexture=Pe[$].texture}return te}function ae(G,L,te){return Math.floor(Math.floor(G/te)/L)}function K(G,L,te,Re){let $=G.updateRanges;if($.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,L.width,L.height,te,Re,L.data);else{$.sort((Ne,je)=>Ne.start-je.start);let $e=0;for(let Ne=1;Ne<$.length;Ne++){let je=$[$e],ft=$[Ne],it=je.start+je.count,ze=ae(ft.start,L.width,4),se=ae(je.start,L.width,4);ft.start<=it+1&&ze===se&&ae(ft.start+ft.count-1,L.width,4)===ze?je.count=Math.max(je.count,ft.start+ft.count-je.start):(++$e,$[$e]=ft)}$.length=$e+1;let Ue=n.getParameter(n.UNPACK_ROW_LENGTH),Ye=n.getParameter(n.UNPACK_SKIP_PIXELS),He=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,L.width);for(let Ne=0,je=$.length;Ne<je;Ne++){let ft=$[Ne],it=Math.floor(ft.start/4),ze=Math.ceil(ft.count/4),se=it%L.width,z=Math.floor(it/L.width),be=ze,Ce=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,se),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),t.texSubImage2D(n.TEXTURE_2D,0,se,z,be,Ce,te,Re,L.data)}G.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Ue),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,He)}}function he(G,L,te){let Re=n.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(Re=n.TEXTURE_2D_ARRAY),L.isData3DTexture&&(Re=n.TEXTURE_3D);let Pe=j(G,L),$=L.source;t.bindTexture(Re,G.__webglTexture,n.TEXTURE0+te);let $e=i.get($);if($.version!==$e.__version||Pe===!0){t.activeTexture(n.TEXTURE0+te);let Ue=Zt.getPrimaries(Zt.workingColorSpace),Ye=L.colorSpace===rs?null:Zt.getPrimaries(L.colorSpace),He=L.colorSpace===rs||Ue===Ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let Ne=y(L.image,!1,r.maxTextureSize);Ne=lt(L,Ne);let je=s.convert(L.format,L.colorSpace),ft=s.convert(L.type),it=w(L.internalFormat,je,ft,L.colorSpace,L.isVideoTexture);fe(Re,L);let ze,se=L.mipmaps,z=L.isVideoTexture!==!0,be=$e.__version===void 0||Pe===!0,Ce=$.dataReady,Oe=M(L,Ne);if(L.isDepthTexture)it=x(L.format===da,L.type),be&&(z?t.texStorage2D(n.TEXTURE_2D,1,it,Ne.width,Ne.height):t.texImage2D(n.TEXTURE_2D,0,it,Ne.width,Ne.height,0,je,ft,null));else if(L.isDataTexture)if(se.length>0){z&&be&&t.texStorage2D(n.TEXTURE_2D,Oe,it,se[0].width,se[0].height);for(let Le=0,ge=se.length;Le<ge;Le++)ze=se[Le],z?Ce&&t.texSubImage2D(n.TEXTURE_2D,Le,0,0,ze.width,ze.height,je,ft,ze.data):t.texImage2D(n.TEXTURE_2D,Le,it,ze.width,ze.height,0,je,ft,ze.data);L.generateMipmaps=!1}else z?(be&&t.texStorage2D(n.TEXTURE_2D,Oe,it,Ne.width,Ne.height),Ce&&K(L,Ne,je,ft)):t.texImage2D(n.TEXTURE_2D,0,it,Ne.width,Ne.height,0,je,ft,Ne.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){z&&be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Oe,it,se[0].width,se[0].height,Ne.depth);for(let Le=0,ge=se.length;Le<ge;Le++)if(ze=se[Le],L.format!==Ri)if(je!==null)if(z){if(Ce)if(L.layerUpdates.size>0){let Qe=Lf(ze.width,ze.height,L.format,L.type);for(let Ve of L.layerUpdates){let ut=ze.data.subarray(Ve*Qe/ze.data.BYTES_PER_ELEMENT,(Ve+1)*Qe/ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Le,0,0,Ve,ze.width,ze.height,1,je,ut)}L.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Le,0,0,0,ze.width,ze.height,Ne.depth,je,ze.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Le,it,ze.width,ze.height,Ne.depth,0,ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Le,0,0,0,ze.width,ze.height,Ne.depth,je,ft,ze.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Le,it,ze.width,ze.height,Ne.depth,0,je,ft,ze.data)}else{z&&be&&t.texStorage2D(n.TEXTURE_2D,Oe,it,se[0].width,se[0].height);for(let Le=0,ge=se.length;Le<ge;Le++)ze=se[Le],L.format!==Ri?je!==null?z?Ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,Le,0,0,ze.width,ze.height,je,ze.data):t.compressedTexImage2D(n.TEXTURE_2D,Le,it,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Ce&&t.texSubImage2D(n.TEXTURE_2D,Le,0,0,ze.width,ze.height,je,ft,ze.data):t.texImage2D(n.TEXTURE_2D,Le,it,ze.width,ze.height,0,je,ft,ze.data)}else if(L.isDataArrayTexture)if(z){if(be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Oe,it,Ne.width,Ne.height,Ne.depth),Ce)if(L.layerUpdates.size>0){let Le=Lf(Ne.width,Ne.height,L.format,L.type);for(let ge of L.layerUpdates){let Qe=Ne.data.subarray(ge*Le/Ne.data.BYTES_PER_ELEMENT,(ge+1)*Le/Ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,Ne.width,Ne.height,1,je,ft,Qe)}L.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ne.width,Ne.height,Ne.depth,je,ft,Ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,it,Ne.width,Ne.height,Ne.depth,0,je,ft,Ne.data);else if(L.isData3DTexture)z?(be&&t.texStorage3D(n.TEXTURE_3D,Oe,it,Ne.width,Ne.height,Ne.depth),Ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ne.width,Ne.height,Ne.depth,je,ft,Ne.data)):t.texImage3D(n.TEXTURE_3D,0,it,Ne.width,Ne.height,Ne.depth,0,je,ft,Ne.data);else if(L.isFramebufferTexture){if(be)if(z)t.texStorage2D(n.TEXTURE_2D,Oe,it,Ne.width,Ne.height);else{let Le=Ne.width,ge=Ne.height;for(let Qe=0;Qe<Oe;Qe++)t.texImage2D(n.TEXTURE_2D,Qe,it,Le,ge,0,je,ft,null),Le>>=1,ge>>=1}}else if(se.length>0){if(z&&be){let Le=Mt(se[0]);t.texStorage2D(n.TEXTURE_2D,Oe,it,Le.width,Le.height)}for(let Le=0,ge=se.length;Le<ge;Le++)ze=se[Le],z?Ce&&t.texSubImage2D(n.TEXTURE_2D,Le,0,0,je,ft,ze):t.texImage2D(n.TEXTURE_2D,Le,it,je,ft,ze);L.generateMipmaps=!1}else if(z){if(be){let Le=Mt(Ne);t.texStorage2D(n.TEXTURE_2D,Oe,it,Le.width,Le.height)}Ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,je,ft,Ne)}else t.texImage2D(n.TEXTURE_2D,0,it,je,ft,Ne);h(L)&&m(Re),$e.__version=$.version,L.onUpdate&&L.onUpdate(L)}G.__version=L.version}function le(G,L,te){if(L.image.length!==6)return;let Re=j(G,L),Pe=L.source;t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+te);let $=i.get(Pe);if(Pe.version!==$.__version||Re===!0){t.activeTexture(n.TEXTURE0+te);let $e=Zt.getPrimaries(Zt.workingColorSpace),Ue=L.colorSpace===rs?null:Zt.getPrimaries(L.colorSpace),Ye=L.colorSpace===rs||$e===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let He=L.isCompressedTexture||L.image[0].isCompressedTexture,Ne=L.image[0]&&L.image[0].isDataTexture,je=[];for(let ge=0;ge<6;ge++)!He&&!Ne?je[ge]=y(L.image[ge],!0,r.maxCubemapSize):je[ge]=Ne?L.image[ge].image:L.image[ge],je[ge]=lt(L,je[ge]);let ft=je[0],it=s.convert(L.format,L.colorSpace),ze=s.convert(L.type),se=w(L.internalFormat,it,ze,L.colorSpace),z=L.isVideoTexture!==!0,be=$.__version===void 0||Re===!0,Ce=Pe.dataReady,Oe=M(L,ft);fe(n.TEXTURE_CUBE_MAP,L);let Le;if(He){z&&be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Oe,se,ft.width,ft.height);for(let ge=0;ge<6;ge++){Le=je[ge].mipmaps;for(let Qe=0;Qe<Le.length;Qe++){let Ve=Le[Qe];L.format!==Ri?it!==null?z?Ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe,0,0,Ve.width,Ve.height,it,Ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe,se,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe,0,0,Ve.width,Ve.height,it,ze,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe,se,Ve.width,Ve.height,0,it,ze,Ve.data)}}}else{if(Le=L.mipmaps,z&&be){Le.length>0&&Oe++;let ge=Mt(je[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Oe,se,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Ne){z?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,je[ge].width,je[ge].height,it,ze,je[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,se,je[ge].width,je[ge].height,0,it,ze,je[ge].data);for(let Qe=0;Qe<Le.length;Qe++){let ut=Le[Qe].image[ge].image;z?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe+1,0,0,ut.width,ut.height,it,ze,ut.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe+1,se,ut.width,ut.height,0,it,ze,ut.data)}}else{z?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,it,ze,je[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,se,it,ze,je[ge]);for(let Qe=0;Qe<Le.length;Qe++){let Ve=Le[Qe];z?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe+1,0,0,it,ze,Ve.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe+1,se,it,ze,Ve.image[ge])}}}h(L)&&m(n.TEXTURE_CUBE_MAP),$.__version=Pe.version,L.onUpdate&&L.onUpdate(L)}G.__version=L.version}function H(G,L,te,Re,Pe,$){let $e=s.convert(te.format,te.colorSpace),Ue=s.convert(te.type),Ye=w(te.internalFormat,$e,Ue,te.colorSpace),He=i.get(L),Ne=i.get(te);if(Ne.__renderTarget=L,!He.__hasExternalTextures){let je=Math.max(1,L.width>>$),ft=Math.max(1,L.height>>$);Pe===n.TEXTURE_3D||Pe===n.TEXTURE_2D_ARRAY?t.texImage3D(Pe,$,Ye,je,ft,L.depth,0,$e,Ue,null):t.texImage2D(Pe,$,Ye,je,ft,0,$e,Ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,G),pe(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Re,Pe,Ne.__webglTexture,0,Ae(L)):(Pe===n.TEXTURE_2D||Pe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Pe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Re,Pe,Ne.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(G,L,te){if(n.bindRenderbuffer(n.RENDERBUFFER,G),L.depthBuffer){let Re=L.depthTexture,Pe=Re&&Re.isDepthTexture?Re.type:null,$=x(L.stencilBuffer,Pe),$e=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=Ae(L);pe(L)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ue,$,L.width,L.height):te?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,$,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,$,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,$e,n.RENDERBUFFER,G)}else{let Re=L.textures;for(let Pe=0;Pe<Re.length;Pe++){let $=Re[Pe],$e=s.convert($.format,$.colorSpace),Ue=s.convert($.type),Ye=w($.internalFormat,$e,Ue,$.colorSpace),He=Ae(L);te&&pe(L)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,He,Ye,L.width,L.height):pe(L)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He,Ye,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,Ye,L.width,L.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function N(G,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,G),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Re=i.get(L.depthTexture);Re.__renderTarget=L,(!Re.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),Y(L.depthTexture,0);let Pe=Re.__webglTexture,$=Ae(L);if(L.depthTexture.format===sa)pe(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Pe,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Pe,0);else if(L.depthTexture.format===da)pe(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Pe,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Pe,0);else throw new Error("Unknown depthTexture format")}function Ke(G){let L=i.get(G),te=G.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==G.depthTexture){let Re=G.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),Re){let Pe=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,Re.removeEventListener("dispose",Pe)};Re.addEventListener("dispose",Pe),L.__depthDisposeCallback=Pe}L.__boundDepthTexture=Re}if(G.depthTexture&&!L.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");let Re=G.texture.mipmaps;Re&&Re.length>0?N(L.__webglFramebuffer[0],G):N(L.__webglFramebuffer,G)}else if(te){L.__webglDepthbuffer=[];for(let Re=0;Re<6;Re++)if(t.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[Re]),L.__webglDepthbuffer[Re]===void 0)L.__webglDepthbuffer[Re]=n.createRenderbuffer(),de(L.__webglDepthbuffer[Re],G,!1);else{let Pe=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=L.__webglDepthbuffer[Re];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,$)}}else{let Re=G.texture.mipmaps;if(Re&&Re.length>0?t.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=n.createRenderbuffer(),de(L.__webglDepthbuffer,G,!1);else{let Pe=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=L.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,$)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(G,L,te){let Re=i.get(G);L!==void 0&&H(Re.__webglFramebuffer,G,G.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),te!==void 0&&Ke(G)}function q(G){let L=G.texture,te=i.get(G),Re=i.get(L);G.addEventListener("dispose",A);let Pe=G.textures,$=G.isWebGLCubeRenderTarget===!0,$e=Pe.length>1;if($e||(Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture()),Re.__version=L.version,o.memory.textures++),$){te.__webglFramebuffer=[];for(let Ue=0;Ue<6;Ue++)if(L.mipmaps&&L.mipmaps.length>0){te.__webglFramebuffer[Ue]=[];for(let Ye=0;Ye<L.mipmaps.length;Ye++)te.__webglFramebuffer[Ue][Ye]=n.createFramebuffer()}else te.__webglFramebuffer[Ue]=n.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){te.__webglFramebuffer=[];for(let Ue=0;Ue<L.mipmaps.length;Ue++)te.__webglFramebuffer[Ue]=n.createFramebuffer()}else te.__webglFramebuffer=n.createFramebuffer();if($e)for(let Ue=0,Ye=Pe.length;Ue<Ye;Ue++){let He=i.get(Pe[Ue]);He.__webglTexture===void 0&&(He.__webglTexture=n.createTexture(),o.memory.textures++)}if(G.samples>0&&pe(G)===!1){te.__webglMultisampledFramebuffer=n.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let Ue=0;Ue<Pe.length;Ue++){let Ye=Pe[Ue];te.__webglColorRenderbuffer[Ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,te.__webglColorRenderbuffer[Ue]);let He=s.convert(Ye.format,Ye.colorSpace),Ne=s.convert(Ye.type),je=w(Ye.internalFormat,He,Ne,Ye.colorSpace,G.isXRRenderTarget===!0),ft=Ae(G);n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,je,G.width,G.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,te.__webglColorRenderbuffer[Ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),G.depthBuffer&&(te.__webglDepthRenderbuffer=n.createRenderbuffer(),de(te.__webglDepthRenderbuffer,G,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,Re.__webglTexture),fe(n.TEXTURE_CUBE_MAP,L);for(let Ue=0;Ue<6;Ue++)if(L.mipmaps&&L.mipmaps.length>0)for(let Ye=0;Ye<L.mipmaps.length;Ye++)H(te.__webglFramebuffer[Ue][Ye],G,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Ye);else H(te.__webglFramebuffer[Ue],G,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0);h(L)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if($e){for(let Ue=0,Ye=Pe.length;Ue<Ye;Ue++){let He=Pe[Ue],Ne=i.get(He),je=n.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(je=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(je,Ne.__webglTexture),fe(je,He),H(te.__webglFramebuffer,G,He,n.COLOR_ATTACHMENT0+Ue,je,0),h(He)&&m(je)}t.unbindTexture()}else{let Ue=n.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(Ue=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ue,Re.__webglTexture),fe(Ue,L),L.mipmaps&&L.mipmaps.length>0)for(let Ye=0;Ye<L.mipmaps.length;Ye++)H(te.__webglFramebuffer[Ye],G,L,n.COLOR_ATTACHMENT0,Ue,Ye);else H(te.__webglFramebuffer,G,L,n.COLOR_ATTACHMENT0,Ue,0);h(L)&&m(Ue),t.unbindTexture()}G.depthBuffer&&Ke(G)}function we(G){let L=G.textures;for(let te=0,Re=L.length;te<Re;te++){let Pe=L[te];if(h(Pe)){let $=S(G),$e=i.get(Pe).__webglTexture;t.bindTexture($,$e),m($),t.unbindTexture()}}}let ye=[],Ee=[];function oe(G){if(G.samples>0){if(pe(G)===!1){let L=G.textures,te=G.width,Re=G.height,Pe=n.COLOR_BUFFER_BIT,$=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$e=i.get(G),Ue=L.length>1;if(Ue)for(let He=0;He<L.length;He++)t.bindFramebuffer(n.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,$e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,$e.__webglMultisampledFramebuffer);let Ye=G.texture.mipmaps;Ye&&Ye.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let He=0;He<L.length;He++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(Pe|=n.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(Pe|=n.STENCIL_BUFFER_BIT)),Ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,$e.__webglColorRenderbuffer[He]);let Ne=i.get(L[He]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ne,0)}n.blitFramebuffer(0,0,te,Re,0,0,te,Re,Pe,n.NEAREST),c===!0&&(ye.length=0,Ee.length=0,ye.push(n.COLOR_ATTACHMENT0+He),G.depthBuffer&&G.resolveDepthBuffer===!1&&(ye.push($),Ee.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ee)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ye))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ue)for(let He=0;He<L.length;He++){t.bindFramebuffer(n.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.RENDERBUFFER,$e.__webglColorRenderbuffer[He]);let Ne=i.get(L[He]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,$e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.TEXTURE_2D,Ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$e.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.resolveDepthBuffer===!1&&c){let L=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[L])}}}function Ae(G){return Math.min(r.maxSamples,G.samples)}function pe(G){let L=i.get(G);return G.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Je(G){let L=o.render.frame;f.get(G)!==L&&(f.set(G,L),G.update())}function lt(G,L){let te=G.colorSpace,Re=G.format,Pe=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||te!==Kr&&te!==rs&&(Zt.getTransfer(te)===on?(Re!==Ri||Pe!==Sr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),L}function Mt(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(l.width=G.naturalWidth||G.width,l.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(l.width=G.displayWidth,l.height=G.displayHeight):(l.width=G.width,l.height=G.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=B,this.setTexture2D=Y,this.setTexture2DArray=T,this.setTexture3D=k,this.setTextureCube=U,this.rebindTextures=ke,this.setupRenderTarget=q,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=H,this.useMultisampledRTT=pe}function sv(n,e){function t(i,r=rs){let s,o=Zt.getTransfer(r);if(i===Sr)return n.UNSIGNED_BYTE;if(i===pu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===mu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xf)return n.BYTE;if(i===yf)return n.SHORT;if(i===ha)return n.UNSIGNED_SHORT;if(i===du)return n.INT;if(i===ks)return n.UNSIGNED_INT;if(i===sr)return n.FLOAT;if(i===Ns)return n.HALF_FLOAT;if(i===_f)return n.ALPHA;if(i===bf)return n.RGB;if(i===Ri)return n.RGBA;if(i===sa)return n.DEPTH_COMPONENT;if(i===da)return n.DEPTH_STENCIL;if(i===gu)return n.RED;if(i===xu)return n.RED_INTEGER;if(i===Mf)return n.RG;if(i===yu)return n.RG_INTEGER;if(i===vu)return n.RGBA_INTEGER;if(i===bl||i===Ml||i===Sl||i===wl)if(o===on)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===bl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ml)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===bl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ml)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_u||i===bu||i===Mu||i===Su)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===_u)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Su)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wu||i===Tu||i===Eu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===wu||i===Tu)return o===on?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Eu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Au||i===Cu||i===Ru||i===Iu||i===Pu||i===Lu||i===Du||i===Uu||i===ku||i===Nu||i===Fu||i===Bu||i===Ou||i===zu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Au)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ru)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Iu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Du)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ku)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ou)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Tl||i===Vu||i===Gu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Tl)return o===on?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sf||i===Hu||i===Wu||i===Xu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Tl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Hu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Ku=class extends Ti{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}},ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,av=`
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

}`,Xf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ku(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new mi({vertexShader:ov,fragmentShader:av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new Tn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qf=class extends Jr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,f=null,u=null,p=null,d=null,g=null,y=new Xf,h={},m=t.getContextAttributes(),S=null,w=null,x=[],M=[],v=new dt,A=null,R=new Fn;R.viewport=new $t;let b=new Fn;b.viewport=new $t;let _=[R,b],C=new eu,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let he=x[K];return he===void 0&&(he=new la,x[K]=he),he.getTargetRaySpace()},this.getControllerGrip=function(K){let he=x[K];return he===void 0&&(he=new la,x[K]=he),he.getGripSpace()},this.getHand=function(K){let he=x[K];return he===void 0&&(he=new la,x[K]=he),he.getHandSpace()};function O(K){let he=M.indexOf(K.inputSource);if(he===-1)return;let le=x[he];le!==void 0&&(le.update(K.inputSource,K.frame,l||o),le.dispatchEvent({type:K.type,data:K.inputSource}))}function Y(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",T);for(let K=0;K<x.length;K++){let he=M[K];he!==null&&(M[K]=null,x[K].disconnect(he))}B=null,V=null,y.reset();for(let K in h)delete h[K];e.setRenderTarget(S),d=null,p=null,u=null,r=null,w=null,ae.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(v.width,v.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",T),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(v),typeof XRWebGLBinding<"u"&&(u=new XRWebGLBinding(r,t)),u!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,H=null,de=null;m.depth&&(de=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=m.stencil?da:sa,H=m.stencil?fa:ks);let N={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};p=u.createProjectionLayer(N),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),w=new nr(p.textureWidth,p.textureHeight,{format:Ri,type:Sr,depthTexture:new ol(p.textureWidth,p.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let le={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,le),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new nr(d.framebufferWidth,d.framebufferHeight,{format:Ri,type:Sr,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),ae.setContext(r),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function T(K){for(let he=0;he<K.removed.length;he++){let le=K.removed[he],H=M.indexOf(le);H>=0&&(M[H]=null,x[H].disconnect(le))}for(let he=0;he<K.added.length;he++){let le=K.added[he],H=M.indexOf(le);if(H===-1){for(let N=0;N<x.length;N++)if(N>=M.length){M.push(le),H=N;break}else if(M[N]===null){M[N]=le,H=N;break}if(H===-1)break}let de=x[H];de&&de.connect(le)}}let k=new X,U=new X;function Q(K,he,le){k.setFromMatrixPosition(he.matrixWorld),U.setFromMatrixPosition(le.matrixWorld);let H=k.distanceTo(U),de=he.projectionMatrix.elements,N=le.projectionMatrix.elements,Ke=de[14]/(de[10]-1),ke=de[14]/(de[10]+1),q=(de[9]+1)/de[5],we=(de[9]-1)/de[5],ye=(de[8]-1)/de[0],Ee=(N[8]+1)/N[0],oe=Ke*ye,Ae=Ke*Ee,pe=H/(-ye+Ee),Je=pe*-ye;if(he.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Je),K.translateZ(pe),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),de[10]===-1)K.projectionMatrix.copy(he.projectionMatrix),K.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{let lt=Ke+pe,Mt=ke+pe,G=oe-Je,L=Ae+(H-Je),te=q*ke/Mt*lt,Re=we*ke/Mt*lt;K.projectionMatrix.makePerspective(G,L,te,Re,lt,Mt),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ie(K,he){he===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(he.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let he=K.near,le=K.far;y.texture!==null&&(y.depthNear>0&&(he=y.depthNear),y.depthFar>0&&(le=y.depthFar)),C.near=b.near=R.near=he,C.far=b.far=R.far=le,(B!==C.near||V!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),B=C.near,V=C.far),C.layers.mask=K.layers.mask|6,R.layers.mask=C.layers.mask&3,b.layers.mask=C.layers.mask&5;let H=K.parent,de=C.cameras;ie(C,H);for(let N=0;N<de.length;N++)ie(de[N],H);de.length===2?Q(C,R,b):C.projectionMatrix.copy(R.projectionMatrix),Te(K,C,H)};function Te(K,he,le){le===null?K.matrix.copy(he.matrixWorld):(K.matrix.copy(le.matrixWorld),K.matrix.invert(),K.matrix.multiply(he.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(he.projectionMatrix),K.projectionMatrixInverse.copy(he.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ao*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(K){c=K,p!==null&&(p.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(C)},this.getCameraTexture=function(K){return h[K]};let fe=null;function j(K,he){if(f=he.getViewerPose(l||o),g=he,f!==null){let le=f.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let H=!1;le.length!==C.cameras.length&&(C.cameras.length=0,H=!0);for(let ke=0;ke<le.length;ke++){let q=le[ke],we=null;if(d!==null)we=d.getViewport(q);else{let Ee=u.getViewSubImage(p,q);we=Ee.viewport,ke===0&&(e.setRenderTargetTextures(w,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(w))}let ye=_[ke];ye===void 0&&(ye=new Fn,ye.layers.enable(ke),ye.viewport=new $t,_[ke]=ye),ye.matrix.fromArray(q.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(q.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(we.x,we.y,we.width,we.height),ke===0&&(C.matrix.copy(ye.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),H===!0&&C.cameras.push(ye)}let de=r.enabledFeatures;if(de&&de.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){let ke=u.getDepthInformation(le[0]);ke&&ke.isValid&&ke.texture&&y.init(ke,r.renderState)}if(de&&de.includes("camera-access")&&(e.state.unbindTexture(),u))for(let ke=0;ke<le.length;ke++){let q=le[ke].camera;if(q){let we=h[q];we||(we=new Ku,h[q]=we);let ye=u.getCameraImage(q);we.sourceTexture=ye}}}for(let le=0;le<x.length;le++){let H=M[le],de=x[le];H!==null&&de!==void 0&&de.update(H,he,l||o)}fe&&fe(K,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),g=null}let ae=new I0;ae.setAnimationLoop(j),this.setAnimationLoop=function(K){fe=K},this.dispose=function(){}}},_o=new Gn,lv=new At;function cv(n,e){function t(h,m){h.matrixAutoUpdate===!0&&h.updateMatrix(),m.value.copy(h.matrix)}function i(h,m){m.color.getRGB(h.fogColor.value,Cf(n)),m.isFog?(h.fogNear.value=m.near,h.fogFar.value=m.far):m.isFogExp2&&(h.fogDensity.value=m.density)}function r(h,m,S,w,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(h,m):m.isMeshToonMaterial?(s(h,m),u(h,m)):m.isMeshPhongMaterial?(s(h,m),f(h,m)):m.isMeshStandardMaterial?(s(h,m),p(h,m),m.isMeshPhysicalMaterial&&d(h,m,x)):m.isMeshMatcapMaterial?(s(h,m),g(h,m)):m.isMeshDepthMaterial?s(h,m):m.isMeshDistanceMaterial?(s(h,m),y(h,m)):m.isMeshNormalMaterial?s(h,m):m.isLineBasicMaterial?(o(h,m),m.isLineDashedMaterial&&a(h,m)):m.isPointsMaterial?c(h,m,S,w):m.isSpriteMaterial?l(h,m):m.isShadowMaterial?(h.color.value.copy(m.color),h.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(h,m){h.opacity.value=m.opacity,m.color&&h.diffuse.value.copy(m.color),m.emissive&&h.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(h.map.value=m.map,t(m.map,h.mapTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,t(m.alphaMap,h.alphaMapTransform)),m.bumpMap&&(h.bumpMap.value=m.bumpMap,t(m.bumpMap,h.bumpMapTransform),h.bumpScale.value=m.bumpScale,m.side===Wn&&(h.bumpScale.value*=-1)),m.normalMap&&(h.normalMap.value=m.normalMap,t(m.normalMap,h.normalMapTransform),h.normalScale.value.copy(m.normalScale),m.side===Wn&&h.normalScale.value.negate()),m.displacementMap&&(h.displacementMap.value=m.displacementMap,t(m.displacementMap,h.displacementMapTransform),h.displacementScale.value=m.displacementScale,h.displacementBias.value=m.displacementBias),m.emissiveMap&&(h.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,h.emissiveMapTransform)),m.specularMap&&(h.specularMap.value=m.specularMap,t(m.specularMap,h.specularMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest);let S=e.get(m),w=S.envMap,x=S.envMapRotation;w&&(h.envMap.value=w,_o.copy(x),_o.x*=-1,_o.y*=-1,_o.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(_o.y*=-1,_o.z*=-1),h.envMapRotation.value.setFromMatrix4(lv.makeRotationFromEuler(_o)),h.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=m.reflectivity,h.ior.value=m.ior,h.refractionRatio.value=m.refractionRatio),m.lightMap&&(h.lightMap.value=m.lightMap,h.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,h.lightMapTransform)),m.aoMap&&(h.aoMap.value=m.aoMap,h.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,h.aoMapTransform))}function o(h,m){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,m.map&&(h.map.value=m.map,t(m.map,h.mapTransform))}function a(h,m){h.dashSize.value=m.dashSize,h.totalSize.value=m.dashSize+m.gapSize,h.scale.value=m.scale}function c(h,m,S,w){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,h.size.value=m.size*S,h.scale.value=w*.5,m.map&&(h.map.value=m.map,t(m.map,h.uvTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,t(m.alphaMap,h.alphaMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest)}function l(h,m){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,h.rotation.value=m.rotation,m.map&&(h.map.value=m.map,t(m.map,h.mapTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,t(m.alphaMap,h.alphaMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest)}function f(h,m){h.specular.value.copy(m.specular),h.shininess.value=Math.max(m.shininess,1e-4)}function u(h,m){m.gradientMap&&(h.gradientMap.value=m.gradientMap)}function p(h,m){h.metalness.value=m.metalness,m.metalnessMap&&(h.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,h.metalnessMapTransform)),h.roughness.value=m.roughness,m.roughnessMap&&(h.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,h.roughnessMapTransform)),m.envMap&&(h.envMapIntensity.value=m.envMapIntensity)}function d(h,m,S){h.ior.value=m.ior,m.sheen>0&&(h.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),h.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(h.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,h.sheenColorMapTransform)),m.sheenRoughnessMap&&(h.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,h.sheenRoughnessMapTransform))),m.clearcoat>0&&(h.clearcoat.value=m.clearcoat,h.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(h.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,h.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(h.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wn&&h.clearcoatNormalScale.value.negate())),m.dispersion>0&&(h.dispersion.value=m.dispersion),m.iridescence>0&&(h.iridescence.value=m.iridescence,h.iridescenceIOR.value=m.iridescenceIOR,h.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(h.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,h.iridescenceMapTransform)),m.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),m.transmission>0&&(h.transmission.value=m.transmission,h.transmissionSamplerMap.value=S.texture,h.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(h.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,h.transmissionMapTransform)),h.thickness.value=m.thickness,m.thicknessMap&&(h.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=m.attenuationDistance,h.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(h.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(h.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=m.specularIntensity,h.specularColor.value.copy(m.specularColor),m.specularColorMap&&(h.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,h.specularColorMapTransform)),m.specularIntensityMap&&(h.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,h.specularIntensityMapTransform))}function g(h,m){m.matcap&&(h.matcap.value=m.matcap)}function y(h,m){let S=e.get(m).light;h.referencePosition.value.setFromMatrixPosition(S.matrixWorld),h.nearDistance.value=S.shadow.camera.near,h.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function uv(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,w){let x=w.program;i.uniformBlockBinding(S,x)}function l(S,w){let x=r[S.id];x===void 0&&(g(S),x=f(S),r[S.id]=x,S.addEventListener("dispose",h));let M=w.program;i.updateUBOMapping(S,M);let v=e.render.frame;s[S.id]!==v&&(p(S),s[S.id]=v)}function f(S){let w=u();S.__bindingPointIndex=w;let x=n.createBuffer(),M=S.__size,v=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,M,v),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,x),x}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(S){let w=r[S.id],x=S.uniforms,M=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let v=0,A=x.length;v<A;v++){let R=Array.isArray(x[v])?x[v]:[x[v]];for(let b=0,_=R.length;b<_;b++){let C=R[b];if(d(C,v,b,M)===!0){let B=C.__offset,V=Array.isArray(C.value)?C.value:[C.value],O=0;for(let Y=0;Y<V.length;Y++){let T=V[Y],k=y(T);typeof T=="number"||typeof T=="boolean"?(C.__data[0]=T,n.bufferSubData(n.UNIFORM_BUFFER,B+O,C.__data)):T.isMatrix3?(C.__data[0]=T.elements[0],C.__data[1]=T.elements[1],C.__data[2]=T.elements[2],C.__data[3]=0,C.__data[4]=T.elements[3],C.__data[5]=T.elements[4],C.__data[6]=T.elements[5],C.__data[7]=0,C.__data[8]=T.elements[6],C.__data[9]=T.elements[7],C.__data[10]=T.elements[8],C.__data[11]=0):(T.toArray(C.__data,O),O+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(S,w,x,M){let v=S.value,A=w+"_"+x;if(M[A]===void 0)return typeof v=="number"||typeof v=="boolean"?M[A]=v:M[A]=v.clone(),!0;{let R=M[A];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return M[A]=v,!0}else if(R.equals(v)===!1)return R.copy(v),!0}return!1}function g(S){let w=S.uniforms,x=0,M=16;for(let A=0,R=w.length;A<R;A++){let b=Array.isArray(w[A])?w[A]:[w[A]];for(let _=0,C=b.length;_<C;_++){let B=b[_],V=Array.isArray(B.value)?B.value:[B.value];for(let O=0,Y=V.length;O<Y;O++){let T=V[O],k=y(T),U=x%M,Q=U%k.boundary,ie=U+Q;x+=Q,ie!==0&&M-ie<k.storage&&(x+=M-ie),B.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=k.storage}}}let v=x%M;return v>0&&(x+=M-v),S.__size=x,S.__cache={},this}function y(S){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=48,w.storage=48):S.isMatrix4?(w.boundary=64,w.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),w}function h(S){let w=S.target;w.removeEventListener("dispose",h);let x=o.indexOf(w.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function m(){for(let S in r)n.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:c,update:l,dispose:m}}var Ju=class{constructor(e={}){let{canvas:t=n0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),y=new Int32Array(4),h=null,m=null,S=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=is,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,M=!1;this._outputColorSpace=_n;let v=0,A=0,R=null,b=-1,_=null,C=new $t,B=new $t,V=null,O=new st(0),Y=0,T=t.width,k=t.height,U=1,Q=null,ie=null,Te=new $t(0,0,T,k),fe=new $t(0,0,T,k),j=!1,ae=new ua,K=!1,he=!1,le=new At,H=new X,de=new $t,N={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function ke(){return R===null?U:1}let q=i;function we(P,ee){return t.getContext(P,ee)}try{let P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"179"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Le,!1),q===null){let ee="webgl2";if(q=we(ee,P),q===null)throw we(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ye,Ee,oe,Ae,pe,Je,lt,Mt,G,L,te,Re,Pe,$,$e,Ue,Ye,He,Ne,je,ft,it,ze,se;function z(){ye=new Cy(q),ye.init(),it=new sv(q,ye),Ee=new by(q,ye,e,it),oe=new iv(q,ye),Ee.reversedDepthBuffer&&p&&oe.buffers.depth.setReversed(!0),Ae=new Py(q),pe=new W3,Je=new rv(q,ye,oe,pe,Ee,it,Ae),lt=new Sy(x),Mt=new Ay(x),G=new F2(q),ze=new vy(q,G),L=new Ry(q,G,Ae,ze),te=new Dy(q,L,G,Ae),Ne=new Ly(q,Ee,Je),Ue=new My(pe),Re=new H3(x,lt,Mt,ye,Ee,ze,Ue),Pe=new cv(x,pe),$=new q3,$e=new j3(ye),He=new yy(x,lt,Mt,oe,te,d,c),Ye=new tv(x,te,Ee),se=new uv(q,Ae,Ee,oe),je=new _y(q,ye,Ae),ft=new Iy(q,ye,Ae),Ae.programs=Re.programs,x.capabilities=Ee,x.extensions=ye,x.properties=pe,x.renderLists=$,x.shadowMap=Ye,x.state=oe,x.info=Ae}z();let be=new qf(x,q);this.xr=be,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let P=ye.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ye.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(P){P!==void 0&&(U=P,this.setSize(T,k,!1))},this.getSize=function(P){return P.set(T,k)},this.setSize=function(P,ee,ne=!0){if(be.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=P,k=ee,t.width=Math.floor(P*U),t.height=Math.floor(ee*U),ne===!0&&(t.style.width=P+"px",t.style.height=ee+"px"),this.setViewport(0,0,P,ee)},this.getDrawingBufferSize=function(P){return P.set(T*U,k*U).floor()},this.setDrawingBufferSize=function(P,ee,ne){T=P,k=ee,U=ne,t.width=Math.floor(P*ne),t.height=Math.floor(ee*ne),this.setViewport(0,0,P,ee)},this.getCurrentViewport=function(P){return P.copy(C)},this.getViewport=function(P){return P.copy(Te)},this.setViewport=function(P,ee,ne,re){P.isVector4?Te.set(P.x,P.y,P.z,P.w):Te.set(P,ee,ne,re),oe.viewport(C.copy(Te).multiplyScalar(U).round())},this.getScissor=function(P){return P.copy(fe)},this.setScissor=function(P,ee,ne,re){P.isVector4?fe.set(P.x,P.y,P.z,P.w):fe.set(P,ee,ne,re),oe.scissor(B.copy(fe).multiplyScalar(U).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(P){oe.setScissorTest(j=P)},this.setOpaqueSort=function(P){Q=P},this.setTransparentSort=function(P){ie=P},this.getClearColor=function(P){return P.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(P=!0,ee=!0,ne=!0){let re=0;if(P){let D=!1;if(R!==null){let ce=R.texture.format;D=ce===vu||ce===yu||ce===xu}if(D){let ce=R.texture.type,ve=ce===Sr||ce===ks||ce===ha||ce===fa||ce===pu||ce===mu,J=He.getClearColor(),xe=He.getClearAlpha(),W=J.r,me=J.g,Se=J.b;ve?(g[0]=W,g[1]=me,g[2]=Se,g[3]=xe,q.clearBufferuiv(q.COLOR,0,g)):(y[0]=W,y[1]=me,y[2]=Se,y[3]=xe,q.clearBufferiv(q.COLOR,0,y))}else re|=q.COLOR_BUFFER_BIT}ee&&(re|=q.DEPTH_BUFFER_BIT),ne&&(re|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),He.dispose(),$.dispose(),$e.dispose(),pe.dispose(),lt.dispose(),Mt.dispose(),te.dispose(),ze.dispose(),se.dispose(),Re.dispose(),be.dispose(),be.removeEventListener("sessionstart",Qt),be.removeEventListener("sessionend",yn),Tt.stop()};function Ce(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let P=Ae.autoReset,ee=Ye.enabled,ne=Ye.autoUpdate,re=Ye.needsUpdate,D=Ye.type;z(),Ae.autoReset=P,Ye.enabled=ee,Ye.autoUpdate=ne,Ye.needsUpdate=re,Ye.type=D}function Le(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ge(P){let ee=P.target;ee.removeEventListener("dispose",ge),Qe(ee)}function Qe(P){Ve(P),pe.remove(P)}function Ve(P){let ee=pe.get(P).programs;ee!==void 0&&(ee.forEach(function(ne){Re.releaseProgram(ne)}),P.isShaderMaterial&&Re.releaseShaderCache(P))}this.renderBufferDirect=function(P,ee,ne,re,D,ce){ee===null&&(ee=N);let ve=D.isMesh&&D.matrixWorld.determinant()<0,J=Be(P,ee,ne,re,D);oe.setMaterial(re,ve);let xe=ne.index,W=1;if(re.wireframe===!0){if(xe=L.getWireframeAttribute(ne),xe===void 0)return;W=2}let me=ne.drawRange,Se=ne.attributes.position,De=me.start*W,qe=(me.start+me.count)*W;ce!==null&&(De=Math.max(De,ce.start*W),qe=Math.min(qe,(ce.start+ce.count)*W)),xe!==null?(De=Math.max(De,0),qe=Math.min(qe,xe.count)):Se!=null&&(De=Math.max(De,0),qe=Math.min(qe,Se.count));let tt=qe-De;if(tt<0||tt===1/0)return;ze.setup(D,re,J,ne,xe);let yt,bt=je;if(xe!==null&&(yt=G.get(xe),bt=ft,bt.setIndex(yt)),D.isMesh)re.wireframe===!0?(oe.setLineWidth(re.wireframeLinewidth*ke()),bt.setMode(q.LINES)):bt.setMode(q.TRIANGLES);else if(D.isLine){let ht=re.linewidth;ht===void 0&&(ht=1),oe.setLineWidth(ht*ke()),D.isLineSegments?bt.setMode(q.LINES):D.isLineLoop?bt.setMode(q.LINE_LOOP):bt.setMode(q.LINE_STRIP)}else D.isPoints?bt.setMode(q.POINTS):D.isSprite&&bt.setMode(q.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)lo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(ye.get("WEBGL_multi_draw"))bt.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let ht=D._multiDrawStarts,qt=D._multiDrawCounts,Dt=D._multiDrawCount,Rn=xe?G.get(xe).bytesPerElement:1,mr=pe.get(re).currentProgram.getUniforms();for(let ii=0;ii<Dt;ii++)mr.setValue(q,"_gl_DrawID",ii),bt.render(ht[ii]/Rn,qt[ii])}else if(D.isInstancedMesh)bt.renderInstances(De,tt,D.count);else if(ne.isInstancedBufferGeometry){let ht=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,qt=Math.min(ne.instanceCount,ht);bt.renderInstances(De,tt,qt)}else bt.render(De,tt)};function ut(P,ee,ne){P.transparent===!0&&P.side===bn&&P.forceSinglePass===!1?(P.side=Wn,P.needsUpdate=!0,nn(P,ee,ne),P.side=Zr,P.needsUpdate=!0,nn(P,ee,ne),P.side=bn):nn(P,ee,ne)}this.compile=function(P,ee,ne=null){ne===null&&(ne=P),m=$e.get(ne),m.init(ee),w.push(m),ne.traverseVisible(function(D){D.isLight&&D.layers.test(ee.layers)&&(m.pushLight(D),D.castShadow&&m.pushShadow(D))}),P!==ne&&P.traverseVisible(function(D){D.isLight&&D.layers.test(ee.layers)&&(m.pushLight(D),D.castShadow&&m.pushShadow(D))}),m.setupLights();let re=new Set;return P.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let ce=D.material;if(ce)if(Array.isArray(ce))for(let ve=0;ve<ce.length;ve++){let J=ce[ve];ut(J,ne,D),re.add(J)}else ut(ce,ne,D),re.add(ce)}),m=w.pop(),re},this.compileAsync=function(P,ee,ne=null){let re=this.compile(P,ee,ne);return new Promise(D=>{function ce(){if(re.forEach(function(ve){pe.get(ve).currentProgram.isReady()&&re.delete(ve)}),re.size===0){D(P);return}setTimeout(ce,10)}ye.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let xt=null;function Lt(P){xt&&xt(P)}function Qt(){Tt.stop()}function yn(){Tt.start()}let Tt=new I0;Tt.setAnimationLoop(Lt),typeof self<"u"&&Tt.setContext(self),this.setAnimationLoop=function(P){xt=P,be.setAnimationLoop(P),P===null?Tt.stop():Tt.start()},be.addEventListener("sessionstart",Qt),be.addEventListener("sessionend",yn),this.render=function(P,ee){if(ee!==void 0&&ee.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(be.cameraAutoUpdate===!0&&be.updateCamera(ee),ee=be.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,ee,R),m=$e.get(P,w.length),m.init(ee),w.push(m),le.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),ae.setFromProjectionMatrix(le,_r,ee.reversedDepth),he=this.localClippingEnabled,K=Ue.init(this.clippingPlanes,he),h=$.get(P,S.length),h.init(),S.push(h),be.enabled===!0&&be.isPresenting===!0){let ce=x.xr.getDepthSensingMesh();ce!==null&&Jt(ce,ee,-1/0,x.sortObjects)}Jt(P,ee,0,x.sortObjects),h.finish(),x.sortObjects===!0&&h.sort(Q,ie),Ke=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,Ke&&He.addToRenderList(h,P),this.info.render.frame++,K===!0&&Ue.beginShadows();let ne=m.state.shadowsArray;Ye.render(ne,P,ee),K===!0&&Ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=h.opaque,D=h.transmissive;if(m.setupLights(),ee.isArrayCamera){let ce=ee.cameras;if(D.length>0)for(let ve=0,J=ce.length;ve<J;ve++){let xe=ce[ve];un(re,D,P,xe)}Ke&&He.render(P);for(let ve=0,J=ce.length;ve<J;ve++){let xe=ce[ve];Yt(h,P,xe,xe.viewport)}}else D.length>0&&un(re,D,P,ee),Ke&&He.render(P),Yt(h,P,ee);R!==null&&A===0&&(Je.updateMultisampleRenderTarget(R),Je.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(x,P,ee),ze.resetDefaultState(),b=-1,_=null,w.pop(),w.length>0?(m=w[w.length-1],K===!0&&Ue.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?h=S[S.length-1]:h=null};function Jt(P,ee,ne,re){if(P.visible===!1)return;if(P.layers.test(ee.layers)){if(P.isGroup)ne=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(ee);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ae.intersectsSprite(P)){re&&de.setFromMatrixPosition(P.matrixWorld).applyMatrix4(le);let ve=te.update(P),J=P.material;J.visible&&h.push(P,ve,J,ne,de.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ae.intersectsObject(P))){let ve=te.update(P),J=P.material;if(re&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),de.copy(P.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),de.copy(ve.boundingSphere.center)),de.applyMatrix4(P.matrixWorld).applyMatrix4(le)),Array.isArray(J)){let xe=ve.groups;for(let W=0,me=xe.length;W<me;W++){let Se=xe[W],De=J[Se.materialIndex];De&&De.visible&&h.push(P,ve,De,ne,de.z,Se)}}else J.visible&&h.push(P,ve,J,ne,de.z,null)}}let ce=P.children;for(let ve=0,J=ce.length;ve<J;ve++)Jt(ce[ve],ee,ne,re)}function Yt(P,ee,ne,re){let D=P.opaque,ce=P.transmissive,ve=P.transparent;m.setupLightsView(ne),K===!0&&Ue.setGlobalState(x.clippingPlanes,ne),re&&oe.viewport(C.copy(re)),D.length>0&&Sn(D,ee,ne),ce.length>0&&Sn(ce,ee,ne),ve.length>0&&Sn(ve,ee,ne),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function un(P,ee,ne,re){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[re.id]===void 0&&(m.state.transmissionRenderTarget[re.id]=new nr(1,1,{generateMipmaps:!0,type:ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float")?Ns:Sr,minFilter:Us,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));let ce=m.state.transmissionRenderTarget[re.id],ve=re.viewport||C;ce.setSize(ve.z*x.transmissionResolutionScale,ve.w*x.transmissionResolutionScale);let J=x.getRenderTarget(),xe=x.getActiveCubeFace(),W=x.getActiveMipmapLevel();x.setRenderTarget(ce),x.getClearColor(O),Y=x.getClearAlpha(),Y<1&&x.setClearColor(16777215,.5),x.clear(),Ke&&He.render(ne);let me=x.toneMapping;x.toneMapping=is;let Se=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),m.setupLightsView(re),K===!0&&Ue.setGlobalState(x.clippingPlanes,re),Sn(P,ne,re),Je.updateMultisampleRenderTarget(ce),Je.updateRenderTargetMipmap(ce),ye.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let qe=0,tt=ee.length;qe<tt;qe++){let yt=ee[qe],bt=yt.object,ht=yt.geometry,qt=yt.material,Dt=yt.group;if(qt.side===bn&&bt.layers.test(re.layers)){let Rn=qt.side;qt.side=Wn,qt.needsUpdate=!0,pr(bt,ne,re,ht,qt,Dt),qt.side=Rn,qt.needsUpdate=!0,De=!0}}De===!0&&(Je.updateMultisampleRenderTarget(ce),Je.updateRenderTargetMipmap(ce))}x.setRenderTarget(J,xe,W),x.setClearColor(O,Y),Se!==void 0&&(re.viewport=Se),x.toneMapping=me}function Sn(P,ee,ne){let re=ee.isScene===!0?ee.overrideMaterial:null;for(let D=0,ce=P.length;D<ce;D++){let ve=P[D],J=ve.object,xe=ve.geometry,W=ve.group,me=ve.material;me.allowOverride===!0&&re!==null&&(me=re),J.layers.test(ne.layers)&&pr(J,ee,ne,xe,me,W)}}function pr(P,ee,ne,re,D,ce){P.onBeforeRender(x,ee,ne,re,D,ce),P.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),D.onBeforeRender(x,ee,ne,re,P,ce),D.transparent===!0&&D.side===bn&&D.forceSinglePass===!1?(D.side=Wn,D.needsUpdate=!0,x.renderBufferDirect(ne,ee,re,D,P,ce),D.side=Zr,D.needsUpdate=!0,x.renderBufferDirect(ne,ee,re,D,P,ce),D.side=bn):x.renderBufferDirect(ne,ee,re,D,P,ce),P.onAfterRender(x,ee,ne,re,D,ce)}function nn(P,ee,ne){ee.isScene!==!0&&(ee=N);let re=pe.get(P),D=m.state.lights,ce=m.state.shadowsArray,ve=D.state.version,J=Re.getParameters(P,D.state,ce,ee,ne),xe=Re.getProgramCacheKey(J),W=re.programs;re.environment=P.isMeshStandardMaterial?ee.environment:null,re.fog=ee.fog,re.envMap=(P.isMeshStandardMaterial?Mt:lt).get(P.envMap||re.environment),re.envMapRotation=re.environment!==null&&P.envMap===null?ee.environmentRotation:P.envMapRotation,W===void 0&&(P.addEventListener("dispose",ge),W=new Map,re.programs=W);let me=W.get(xe);if(me!==void 0){if(re.currentProgram===me&&re.lightsStateVersion===ve)return Xe(P,J),me}else J.uniforms=Re.getUniforms(P),P.onBeforeCompile(J,x),me=Re.acquireProgram(J,xe),W.set(xe,me),re.uniforms=J.uniforms;let Se=re.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Se.clippingPlanes=Ue.uniform),Xe(P,J),re.needsLights=et(P),re.lightsStateVersion=ve,re.needsLights&&(Se.ambientLightColor.value=D.state.ambient,Se.lightProbe.value=D.state.probe,Se.directionalLights.value=D.state.directional,Se.directionalLightShadows.value=D.state.directionalShadow,Se.spotLights.value=D.state.spot,Se.spotLightShadows.value=D.state.spotShadow,Se.rectAreaLights.value=D.state.rectArea,Se.ltc_1.value=D.state.rectAreaLTC1,Se.ltc_2.value=D.state.rectAreaLTC2,Se.pointLights.value=D.state.point,Se.pointLightShadows.value=D.state.pointShadow,Se.hemisphereLights.value=D.state.hemi,Se.directionalShadowMap.value=D.state.directionalShadowMap,Se.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Se.spotShadowMap.value=D.state.spotShadowMap,Se.spotLightMatrix.value=D.state.spotLightMatrix,Se.spotLightMap.value=D.state.spotLightMap,Se.pointShadowMap.value=D.state.pointShadowMap,Se.pointShadowMatrix.value=D.state.pointShadowMatrix),re.currentProgram=me,re.uniformsList=null,me}function Fe(P){if(P.uniformsList===null){let ee=P.currentProgram.getUniforms();P.uniformsList=xa.seqWithValue(ee.seq,P.uniforms)}return P.uniformsList}function Xe(P,ee){let ne=pe.get(P);ne.outputColorSpace=ee.outputColorSpace,ne.batching=ee.batching,ne.batchingColor=ee.batchingColor,ne.instancing=ee.instancing,ne.instancingColor=ee.instancingColor,ne.instancingMorph=ee.instancingMorph,ne.skinning=ee.skinning,ne.morphTargets=ee.morphTargets,ne.morphNormals=ee.morphNormals,ne.morphColors=ee.morphColors,ne.morphTargetsCount=ee.morphTargetsCount,ne.numClippingPlanes=ee.numClippingPlanes,ne.numIntersection=ee.numClipIntersection,ne.vertexAlphas=ee.vertexAlphas,ne.vertexTangents=ee.vertexTangents,ne.toneMapping=ee.toneMapping}function Be(P,ee,ne,re,D){ee.isScene!==!0&&(ee=N),Je.resetTextureUnits();let ce=ee.fog,ve=re.isMeshStandardMaterial?ee.environment:null,J=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Kr,xe=(re.isMeshStandardMaterial?Mt:lt).get(re.envMap||ve),W=re.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,me=!!ne.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Se=!!ne.morphAttributes.position,De=!!ne.morphAttributes.normal,qe=!!ne.morphAttributes.color,tt=is;re.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(tt=x.toneMapping);let yt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,bt=yt!==void 0?yt.length:0,ht=pe.get(re),qt=m.state.lights;if(K===!0&&(he===!0||P!==_)){let Jn=P===_&&re.id===b;Ue.setState(re,P,Jn)}let Dt=!1;re.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==qt.state.version||ht.outputColorSpace!==J||D.isBatchedMesh&&ht.batching===!1||!D.isBatchedMesh&&ht.batching===!0||D.isBatchedMesh&&ht.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&ht.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&ht.instancing===!1||!D.isInstancedMesh&&ht.instancing===!0||D.isSkinnedMesh&&ht.skinning===!1||!D.isSkinnedMesh&&ht.skinning===!0||D.isInstancedMesh&&ht.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&ht.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&ht.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&ht.instancingMorph===!1&&D.morphTexture!==null||ht.envMap!==xe||re.fog===!0&&ht.fog!==ce||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==Ue.numPlanes||ht.numIntersection!==Ue.numIntersection)||ht.vertexAlphas!==W||ht.vertexTangents!==me||ht.morphTargets!==Se||ht.morphNormals!==De||ht.morphColors!==qe||ht.toneMapping!==tt||ht.morphTargetsCount!==bt)&&(Dt=!0):(Dt=!0,ht.__version=re.version);let Rn=ht.currentProgram;Dt===!0&&(Rn=nn(re,ee,D));let mr=!1,ii=!1,Qi=!1,dn=Rn.getUniforms(),ri=ht.uniforms;if(oe.useProgram(Rn.program)&&(mr=!0,ii=!0,Qi=!0),re.id!==b&&(b=re.id,ii=!0),mr||_!==P){oe.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),dn.setValue(q,"projectionMatrix",P.projectionMatrix),dn.setValue(q,"viewMatrix",P.matrixWorldInverse);let kn=dn.map.cameraPosition;kn!==void 0&&kn.setValue(q,H.setFromMatrixPosition(P.matrixWorld)),Ee.logarithmicDepthBuffer&&dn.setValue(q,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&dn.setValue(q,"isOrthographic",P.isOrthographicCamera===!0),_!==P&&(_=P,ii=!0,Qi=!0)}if(D.isSkinnedMesh){dn.setOptional(q,D,"bindMatrix"),dn.setOptional(q,D,"bindMatrixInverse");let Jn=D.skeleton;Jn&&(Jn.boneTexture===null&&Jn.computeBoneTexture(),dn.setValue(q,"boneTexture",Jn.boneTexture,Je))}D.isBatchedMesh&&(dn.setOptional(q,D,"batchingTexture"),dn.setValue(q,"batchingTexture",D._matricesTexture,Je),dn.setOptional(q,D,"batchingIdTexture"),dn.setValue(q,"batchingIdTexture",D._indirectTexture,Je),dn.setOptional(q,D,"batchingColorTexture"),D._colorsTexture!==null&&dn.setValue(q,"batchingColorTexture",D._colorsTexture,Je));let si=ne.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&Ne.update(D,ne,Rn),(ii||ht.receiveShadow!==D.receiveShadow)&&(ht.receiveShadow=D.receiveShadow,dn.setValue(q,"receiveShadow",D.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(ri.envMap.value=xe,ri.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&ee.environment!==null&&(ri.envMapIntensity.value=ee.environmentIntensity),ii&&(dn.setValue(q,"toneMappingExposure",x.toneMappingExposure),ht.needsLights&&We(ri,Qi),ce&&re.fog===!0&&Pe.refreshFogUniforms(ri,ce),Pe.refreshMaterialUniforms(ri,re,U,k,m.state.transmissionRenderTarget[P.id]),xa.upload(q,Fe(ht),ri,Je)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(xa.upload(q,Fe(ht),ri,Je),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&dn.setValue(q,"center",D.center),dn.setValue(q,"modelViewMatrix",D.modelViewMatrix),dn.setValue(q,"normalMatrix",D.normalMatrix),dn.setValue(q,"modelMatrix",D.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let Jn=re.uniformsGroups;for(let kn=0,Vr=Jn.length;kn<Vr;kn++){let Gr=Jn[kn];se.update(Gr,Rn),se.bind(Gr,Rn)}}return Rn}function We(P,ee){P.ambientLightColor.needsUpdate=ee,P.lightProbe.needsUpdate=ee,P.directionalLights.needsUpdate=ee,P.directionalLightShadows.needsUpdate=ee,P.pointLights.needsUpdate=ee,P.pointLightShadows.needsUpdate=ee,P.spotLights.needsUpdate=ee,P.spotLightShadows.needsUpdate=ee,P.rectAreaLights.needsUpdate=ee,P.hemisphereLights.needsUpdate=ee}function et(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,ee,ne){let re=pe.get(P);re.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),pe.get(P.texture).__webglTexture=ee,pe.get(P.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ne,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,ee){let ne=pe.get(P);ne.__webglFramebuffer=ee,ne.__useDefaultFramebuffer=ee===void 0};let rt=q.createFramebuffer();this.setRenderTarget=function(P,ee=0,ne=0){R=P,v=ee,A=ne;let re=!0,D=null,ce=!1,ve=!1;if(P){let xe=pe.get(P);if(xe.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(q.FRAMEBUFFER,null),re=!1;else if(xe.__webglFramebuffer===void 0)Je.setupRenderTarget(P);else if(xe.__hasExternalTextures)Je.rebindTextures(P,pe.get(P.texture).__webglTexture,pe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Se=P.depthTexture;if(xe.__boundDepthTexture!==Se){if(Se!==null&&pe.has(Se)&&(P.width!==Se.image.width||P.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(P)}}let W=P.texture;(W.isData3DTexture||W.isDataArrayTexture||W.isCompressedArrayTexture)&&(ve=!0);let me=pe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(me[ee])?D=me[ee][ne]:D=me[ee],ce=!0):P.samples>0&&Je.useMultisampledRTT(P)===!1?D=pe.get(P).__webglMultisampledFramebuffer:Array.isArray(me)?D=me[ne]:D=me,C.copy(P.viewport),B.copy(P.scissor),V=P.scissorTest}else C.copy(Te).multiplyScalar(U).floor(),B.copy(fe).multiplyScalar(U).floor(),V=j;if(ne!==0&&(D=rt),oe.bindFramebuffer(q.FRAMEBUFFER,D)&&re&&oe.drawBuffers(P,D),oe.viewport(C),oe.scissor(B),oe.setScissorTest(V),ce){let xe=pe.get(P.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe.__webglTexture,ne)}else if(ve){let xe=ee;for(let W=0;W<P.textures.length;W++){let me=pe.get(P.textures[W]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+W,me.__webglTexture,ne,xe)}}else if(P!==null&&ne!==0){let xe=pe.get(P.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,xe.__webglTexture,ne)}b=-1},this.readRenderTargetPixels=function(P,ee,ne,re,D,ce,ve,J=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=pe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ve!==void 0&&(xe=xe[ve]),xe){oe.bindFramebuffer(q.FRAMEBUFFER,xe);try{let W=P.textures[J],me=W.format,Se=W.type;if(!Ee.textureFormatReadable(me)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(Se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=P.width-re&&ne>=0&&ne<=P.height-D&&(P.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+J),q.readPixels(ee,ne,re,D,it.convert(me),it.convert(Se),ce))}finally{let W=R!==null?pe.get(R).__webglFramebuffer:null;oe.bindFramebuffer(q.FRAMEBUFFER,W)}}},this.readRenderTargetPixelsAsync=async function(P,ee,ne,re,D,ce,ve,J=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=pe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ve!==void 0&&(xe=xe[ve]),xe)if(ee>=0&&ee<=P.width-re&&ne>=0&&ne<=P.height-D){oe.bindFramebuffer(q.FRAMEBUFFER,xe);let W=P.textures[J],me=W.format,Se=W.type;if(!Ee.textureFormatReadable(me))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(Se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let De=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,De),q.bufferData(q.PIXEL_PACK_BUFFER,ce.byteLength,q.STREAM_READ),P.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+J),q.readPixels(ee,ne,re,D,it.convert(me),it.convert(Se),0);let qe=R!==null?pe.get(R).__webglFramebuffer:null;oe.bindFramebuffer(q.FRAMEBUFFER,qe);let tt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await i0(q,tt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,De),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,ce),q.deleteBuffer(De),q.deleteSync(tt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,ee=null,ne=0){let re=Math.pow(2,-ne),D=Math.floor(P.image.width*re),ce=Math.floor(P.image.height*re),ve=ee!==null?ee.x:0,J=ee!==null?ee.y:0;Je.setTexture2D(P,0),q.copyTexSubImage2D(q.TEXTURE_2D,ne,0,0,ve,J,D,ce),oe.unbindTexture()};let nt=q.createFramebuffer(),_e=q.createFramebuffer();this.copyTextureToTexture=function(P,ee,ne=null,re=null,D=0,ce=null){ce===null&&(D!==0?(lo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=D,D=0):ce=0);let ve,J,xe,W,me,Se,De,qe,tt,yt=P.isCompressedTexture?P.mipmaps[ce]:P.image;if(ne!==null)ve=ne.max.x-ne.min.x,J=ne.max.y-ne.min.y,xe=ne.isBox3?ne.max.z-ne.min.z:1,W=ne.min.x,me=ne.min.y,Se=ne.isBox3?ne.min.z:0;else{let si=Math.pow(2,-D);ve=Math.floor(yt.width*si),J=Math.floor(yt.height*si),P.isDataArrayTexture?xe=yt.depth:P.isData3DTexture?xe=Math.floor(yt.depth*si):xe=1,W=0,me=0,Se=0}re!==null?(De=re.x,qe=re.y,tt=re.z):(De=0,qe=0,tt=0);let bt=it.convert(ee.format),ht=it.convert(ee.type),qt;ee.isData3DTexture?(Je.setTexture3D(ee,0),qt=q.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(Je.setTexture2DArray(ee,0),qt=q.TEXTURE_2D_ARRAY):(Je.setTexture2D(ee,0),qt=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,ee.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,ee.unpackAlignment);let Dt=q.getParameter(q.UNPACK_ROW_LENGTH),Rn=q.getParameter(q.UNPACK_IMAGE_HEIGHT),mr=q.getParameter(q.UNPACK_SKIP_PIXELS),ii=q.getParameter(q.UNPACK_SKIP_ROWS),Qi=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,yt.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,yt.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,W),q.pixelStorei(q.UNPACK_SKIP_ROWS,me),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Se);let dn=P.isDataArrayTexture||P.isData3DTexture,ri=ee.isDataArrayTexture||ee.isData3DTexture;if(P.isDepthTexture){let si=pe.get(P),Jn=pe.get(ee),kn=pe.get(si.__renderTarget),Vr=pe.get(Jn.__renderTarget);oe.bindFramebuffer(q.READ_FRAMEBUFFER,kn.__webglFramebuffer),oe.bindFramebuffer(q.DRAW_FRAMEBUFFER,Vr.__webglFramebuffer);for(let Gr=0;Gr<xe;Gr++)dn&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,pe.get(P).__webglTexture,D,Se+Gr),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,pe.get(ee).__webglTexture,ce,tt+Gr)),q.blitFramebuffer(W,me,ve,J,De,qe,ve,J,q.DEPTH_BUFFER_BIT,q.NEAREST);oe.bindFramebuffer(q.READ_FRAMEBUFFER,null),oe.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(D!==0||P.isRenderTargetTexture||pe.has(P)){let si=pe.get(P),Jn=pe.get(ee);oe.bindFramebuffer(q.READ_FRAMEBUFFER,nt),oe.bindFramebuffer(q.DRAW_FRAMEBUFFER,_e);for(let kn=0;kn<xe;kn++)dn?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,si.__webglTexture,D,Se+kn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,si.__webglTexture,D),ri?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Jn.__webglTexture,ce,tt+kn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Jn.__webglTexture,ce),D!==0?q.blitFramebuffer(W,me,ve,J,De,qe,ve,J,q.COLOR_BUFFER_BIT,q.NEAREST):ri?q.copyTexSubImage3D(qt,ce,De,qe,tt+kn,W,me,ve,J):q.copyTexSubImage2D(qt,ce,De,qe,W,me,ve,J);oe.bindFramebuffer(q.READ_FRAMEBUFFER,null),oe.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else ri?P.isDataTexture||P.isData3DTexture?q.texSubImage3D(qt,ce,De,qe,tt,ve,J,xe,bt,ht,yt.data):ee.isCompressedArrayTexture?q.compressedTexSubImage3D(qt,ce,De,qe,tt,ve,J,xe,bt,yt.data):q.texSubImage3D(qt,ce,De,qe,tt,ve,J,xe,bt,ht,yt):P.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,ce,De,qe,ve,J,bt,ht,yt.data):P.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,ce,De,qe,yt.width,yt.height,bt,yt.data):q.texSubImage2D(q.TEXTURE_2D,ce,De,qe,ve,J,bt,ht,yt);q.pixelStorei(q.UNPACK_ROW_LENGTH,Dt),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Rn),q.pixelStorei(q.UNPACK_SKIP_PIXELS,mr),q.pixelStorei(q.UNPACK_SKIP_ROWS,ii),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Qi),ce===0&&ee.generateMipmaps&&q.generateMipmap(qt),oe.unbindTexture()},this.copyTextureToTexture3D=function(P,ee,ne=null,re=null,D=0){return lo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,ee,ne,re,D)},this.initRenderTarget=function(P){pe.get(P).__webglFramebuffer===void 0&&Je.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Je.setTextureCube(P,0):P.isData3DTexture?Je.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Je.setTexture2DArray(P,0):Je.setTexture2D(P,0),oe.unbindTexture()},this.resetState=function(){v=0,A=0,R=null,oe.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _r}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Zt._getUnpackColorSpace()}};function N0(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new Wt,l=0;for(let f=0;f<n.length;++f){let u=n[f],p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,f),l+=d}}if(t){let f=0,u=[];for(let p=0;p<n.length;++p){let d=n[p].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+f);f+=n[p].attributes.position.count}c.setIndex(u)}for(let f in s){let u=k0(s[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,u)}for(let f in o){let u=o[f][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let p=0;p<u;++p){let d=[];for(let y=0;y<o[f].length;++y)d.push(o[f][y][p]);let g=k0(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(g)}}return c}function k0(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){let f=n[l];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}let o=new e(s),a=new an(o,t,i),c=0;for(let l=0;l<n.length;++l){let f=n[l];if(f.isInterleavedBufferAttribute){let u=c/t;for(let p=0,d=f.count;p<d;p++)for(let g=0;g<t;g++){let y=f.getComponent(p,g);a.setComponent(p+u,g,y)}}else o.set(f.array,c);c+=f.count*t}return r!==void 0&&(a.gpuType=r),a}var Fs={yuelu:[-648.25,7,-1163.61],lunan:[0,0,0],xiaoxiang:[493,.1,1139]},hv=[["yuelu","lunan","麓山南路",[[-364.55,5.1,-445.61],[-364,5.11,-438.8],[-355.5,5.14,-437.8],[-339,5.17,-441.5],[-322.5,5.22,-443.4],[-312.47,5.27,-445.5],[-262.66,5.52,-456.51],[-237.23,5.63,-461.46],[-204.07,5.7,-468.9],[-185.15,5.75,-474.3],[-165.83,5.79,-481.49],[-81.56,5.44,-523.21],[-36.49,5.21,-543.03],[-14.92,5.13,-552.2],[9.1,5.04,-560.99],[29.87,4.98,-568.4],[39.9,4.96,-571.4],[42.1,4.85,-566.8],[42.6,4.77,-562.5]]],["lunan","xiaoxiang","清水路",[[-4.4,.12,379.6],[-6.4,.14,385],[-7.08,.18,389.5],[-8.82,.21,394.3],[-8.45,.22,398.1],[-4.19,.24,402.8],[13.14,.34,416.3],[34.31,.39,435],[60.85,.43,459],[96,.42,491.4],[110.17,.39,505],[126,.37,518.7],[139,.35,537],[148.46,.33,545.93],[157,.3,565],[159.25,.26,582],[155,.24,591],[143,.2,597],[138,.19,604],[137,.19,614]]]],So=hv.map(([n,e,t,i])=>{let r=new Ps(i.map(u=>new X(...u))),s=Math.ceil(r.getLength()/2),o=r.getSpacedPoints(s),a=r.getLength(),c=3.72,l=o.map((u,p)=>{let d=o[Math.min(p+1,s)].clone().sub(o[Math.max(0,p-1)]).normalize();return{c:u,dir:d,side:new X(d.z,0,-d.x).normalize(),t:p/s}});function f(u,p){let d=1/0,g,y,h;for(let m=0;m<s;m++){let S=o[m],w=o[m+1],x=w.x-S.x,M=w.z-S.z,v=u-S.x,A=p-S.z;if(Math.abs(v)>25||Math.abs(A)>25)continue;let R=cn.clamp((v*x+A*M)/(x*x+M*M),0,1),b=(v-R*x)**2+(A-R*M)**2;b<d&&(d=b,g=S.y+(w.y-S.y)*R,y=(m+R)/s,h=Math.sign(M*v-x*A))}return{d:Math.sqrt(d),h:g,t:y,side:h,w:c*(n==="lunan"?cn.smoothstep(y*a,18,32)*.53+.47:1)}}return{a:n,b:e,name:t,S:l,n:s,len:a,width:c,at:f}});function F0(n,e,t){let i=Fs[n];if(!i)return[e.slice(),t.slice()];let r=[],s=[],o=So.filter(c=>c.a===n||c.b===n);for(let c=0;c<e.length;c+=5){let l=i[0]+e[c]/10,f=i[2]+e[c+2]/10;for(let u of o){if(f<u.S[0].c.z-42&&f<u.S[u.n].c.z-42||f>u.S[0].c.z+42&&f>u.S[u.n].c.z+42)continue;let p=u.at(l,f);p.d<p.w+.3&&(e[c+1]=-3e4,e[c+3]=1)}}for(let c of So)if(c.a===n||c.b===n)for(let l=c.a==="lunan"?17:7;l<c.n-6;l++)for(let f of[-1,1]){let u=p=>c.S[l].c.clone().addScaledVector(c.S[l].side,f*p).sub(new X(...i));if(l%5===0){let p=u(5.55);r.push(Math.round(p.x*10),Math.round(p.y*50),Math.round(p.z*10),Math.round(740+83*Math.sin(l+f)),l%35===0?5:2)}if(l%10===1){let p=u(2.84);s.push(Math.round(p.x*10),Math.round((p.y+4.6)*50),Math.round(p.z*10))}}let a=(c,l)=>{let f=new Int16Array(c.length+l.length);return f.set(c),f.set(l,c.length),f};return[a(e,r),a(t,s)]}function fv(n){let{S:e,n:t,width:i}=n,r=new kt,s=[[],[]],o=4607572,a=13947066,c=1199687,l=4216413,f=(h,m=0,S=0)=>e[h].c.clone().addScaledVector(e[h].side,m*(n.a==="lunan"?cn.smoothstep(e[h].t*n.len,18,32)*.53+.47:1)).add(new X(0,S,0));function u(h,m,S=0){let w=new st(m),x=new Float32Array(h.attributes.position.count*3);for(let M=0;M<x.length;M+=3)w.toArray(x,M);h.setAttribute("color",new an(x,3)),h.deleteAttribute("uv"),s[S].push(h.index?h.toNonIndexed():h)}function p(h,m,S,w,x,M,v,A=0){let R=f(h,m,S),b=e[h].dir;u(new en(w,x,M).rotateY(Math.atan2(b.x,b.z)).translate(...R),v,A)}function d(h,m,S,w,x=0,M=t){let v=[],A=[];for(let b=x;b<=M;b++)if(v.push(...f(b,h,S),...f(b,m,S)),b!==M){let _=(b-x)*2;A.push(_,_+2,_+1,_+2,_+3,_+1)}let R=new Wt;R.setAttribute("position",new St(v,3)),R.setIndex(A),R.computeVertexNormals(),u(R,w)}d(-i,i,0,o);for(let h of[-1,1]){d(h*3.47,h*3.56,.016,a),d(h*3.72,h*5.6,.034,9865595,3,t-3),d(h*5.6,h*32,-.16,6518600,6,t-6);for(let m=4;m<t-3;m+=1)p(m,h*3.79,.025,.17,.14,2,a),!(n.a==="lunan"&&m<17)&&(m%10===1&&(p(m,h*3.96,2.35,.114,4.7,.114,l),p(m,h*3.37,4.7,1.29,.11,.18,l),p(m,h*2.84,4.6,.61,.1,.36,16773050,1)),m%3===0&&d(-.062,.062,.018,15846754,m,m+1))}for(let h=0;h<2;h++){let m=h?new Gt({vertexColors:!0}):new ln({vertexColors:!0,side:bn,roughness:.74}),S=new pt(N0(s[h]),m);S.receiveShadow=S.castShadow=!h,S.name=h?"道灯":"联络路 · 沥青",r.add(S)}function g(h,m,S){let w=document.createElement("canvas");w.width=1024,w.height=256;let x=w.getContext("2d");x.fillStyle="#0c4642",x.fillRect(0,0,1024,256),x.strokeStyle="#bde6cd",x.lineWidth=7,x.strokeRect(12,12,1e3,232),x.fillStyle="#ecfff5",x.textAlign="center",x.font="bold 92px Microsoft YaHei",x.fillText("↑  "+S,512,118),x.font="53px Microsoft YaHei",x.fillStyle="#a4e2ce",x.fillText(n.name+"    ·    步行 / 骑行",512,203);let M=new gi(w);M.colorSpace=_n;let v=new pt(new Tn(4.4,1.1),new Gt({map:M}));v.position.copy(f(h,0,4.47)).addScaledVector(e[h].dir,-m*.12),v.lookAt(f(h-m,0,4.47)),r.add(v)}let y={lunan:"麓南校区",yuelu:"岳麓山校区",xiaoxiang:"潇湘校区"};for(let h of[n.a==="lunan"?18:5,Math.round(t/2),t-5]){let m=new pt(new en(8,.15,.16),new ln({color:l}));m.position.copy(f(h,0,4.46)),m.rotation.y=Math.atan2(e[h].dir.x,e[h].dir.z),r.add(m);for(let S of[-1,1]){let w=new pt(new wn(.074,.12,4.5,9),m.material);w.position.copy(f(h,S*3.94,2.25)),r.add(w)}g(h,1,y[n.b]),g(h,-1,y[n.a])}return r}function B0(n,e,{load:t,zone:i,cross:r,toast:s}){let o=null,a="",c=0,l=null;function f(){c++,a="",l=null,o&&(n.remove(o.root),o.dispose(),o=null);for(let h of So)h.group&&(h.group.visible=!1);e.street=null}function u(h){let m=h.H.id,S=Fs[m];if(S){if(!h.base){h.base=h.ground;let w=So.filter(x=>x.a===m||x.b===m);h.ground=(x,M)=>{let[v,A,R]=S;for(let b of w){let _=b.at(x+v,M+R);if(_.d<_.w-.05)return _.h-A;if(_.d<_.w+1.15&&_.t>.025&&_.t<.975)return-999}return h.base(x,M)}}for(let w of So){if(w.a!==m&&w.b!==m){w.group&&(w.group.visible=!1);continue}w.group||(w.group=fv(w),n.add(w.group)),w.group.position.set(...S).multiplyScalar(-1)}}}function p(h){if(o?.H.id===h||a===h)return;let m=++c;a=h,t(h).then(S=>{if(m!==c){S.dispose();return}o&&(n.remove(o.root),o.dispose()),o=S,a="",o.root.visible=!1,n.add(o.root)}).catch(S=>{m===c&&(a="",s("校区读取失败，请检查离线资源")),console.error(S)})}function d(h){if(!Fs[e.id]||!Fs[h]||e.id===h)return null;let m=e.id==="lunan"?h:"lunan";return e.campuses.find(S=>S.id===e.id).places.find(S=>S.to===m)}function g(h,m){let S=d(h.id);return S?(l={row:h,index:m},e.nav=S,s("沿路前往 "+S.name+"　·　可步行或骑行"),!0):!1}function y(h,m,S,w,x){let M=e.id,v=Fs[M],A=!!v&&!e.room&&!e.sky&&!e.rush;e.street=null,o&&(o.root.visible=!1);let R=e.x+(v?.[0]||0),b=e.z+(v?.[2]||0);for(let _ of So){if(!_.group)continue;let C=A&&(_.a===M||_.b===M),B=_.a===M,V=B?0:_.n,O=_.S[V].c,Y=C?_.at(R,b):null,T=C&&Math.hypot(O.x-R,O.z-b)<135;if(_.group.visible=C&&(T||Y.d<21),!_.group.visible)continue;let k=B?_.b:_.a;if((T||Y.d<6)&&p(k),o?.H.id===k&&Y.d<12){let j=Fs[k].map((ae,K)=>ae-v[K]);o.root.position.set(...j),o.root.visible=!0,o.park.group.visible=!1,o.update(e.x-j[0],e.z-j[2],0,m,S,w,x)}if(Y.d>=Y.w+.25)continue;let U=B?Y.t:1-Y.t;if(Y.t>.016&&Y.t<.984){e.street=_.name;let j=l?d(l.row.id)?.to===k?B:!B:-Math.sin(e.yaw)*_.S[Math.round(Y.t*_.n)].dir.x-Math.cos(e.yaw)*_.S[Math.round(Y.t*_.n)].dir.z>=0,ae=j?_.b:_.a,K=Math.round((j?1-Y.t:Y.t)*_.len);e.roadText="沿 "+_.name+" 前往 "+e.campuses.find(he=>he.id===ae).name+"　·　"+K+" m"}if(U<.535||o?.H.id!==k)continue;let Q=Fs[k],ie=i(),Te=o,fe=v.map((j,ae)=>j-Q[ae]);ie.root.position.set(...fe),Te.root.position.set(0,0,0),Te.root.visible=!0,Te.park.group.visible=!0,o=ie,u(Te),r(Te,fe),l?k===l.row.id?(e.nav=l.row.places[l.index],l=null):e.nav=d(l.row.id):e.nav=null,s("进入 "+e.campus+"　·　"+_.name);break}}return{reset:f,attach:u,update:y,navigate:g,clear:()=>{l=null},paths:So,origins:Fs}}var Cl=Math.PI*2,va;function Ln(){return va=Math.imul(1664525,va)+1013904223>>>0,va/4294967296}function dv(){va=608;let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d");function t(r,s,o,a,c){let l=r+o*Math.cos(a),f=s+o*Math.sin(a);if(c>0&&(e.strokeStyle="#bdd594",e.lineWidth=.45+c*.29,e.beginPath(),e.moveTo(r,s),e.lineTo(l,f),e.stroke()),c>0){for(let u of[-1,1])t(l,f,o*(.62+.14*Ln()),a+u*(.15+Ln()*.8),c-1);c%2===0&&t(l,f,.73*o,a+.14*Ln(),c-1)}else for(let u=0;u<13;u++){let p=.69+Ln()*.31;e.fillStyle="rgb("+[236*p,255*p,211*p].join(",")+")",e.beginPath(),e.ellipse(l+Ln()*34-17,f+Ln()*32-16,3+5*Ln(),1.45+2.25*Ln(),a+2*Ln()-1,0,Cl),e.fill()}}for(let r=0;r<7;r++)t(128,137,33,Cl*r/7,3);let i=new gi(n);return i.anisotropy=2,i}var pv=[5534777,11877212,6522430,9085255,6916167,11290159,4745540];function mv(n,e,t=!1){va=987+n*120;let i=[],r=[],s=[],o=[],a=new st(pv[n]),c=new st(7361344),l=n<=1;function f(h,m,S,w,x=0,M=0){i.push(h,m,S),r.push(w.r,w.g,w.b),s.push(x,M)}function u(h,m,S,w,x){if(t)return;let M=m.clone().sub(h).normalize(),v=new X(.18,.14,1).cross(M).normalize(),A=v.clone().cross(M),R=e===0?7:4,b,_;for(let C=0;C<=R;C++){let B=v.clone().multiplyScalar(Math.cos(Cl*C/R)).addScaledVector(A,Math.sin(Cl*C/R)),V=h.clone().addScaledVector(B,S),O=m.clone().addScaledVector(B,w);if(C)for(let Y of[b,_,O,O,V,b])f(Y.x,Y.y,Y.z,x);b=V,_=O}}function p(h,m,S,w,x,M,v){if(o.push([i.length/3,h,m,S,w,x,M]),t){for(let _=0;_<5;_++){let C=_*2.4+h*32,B=.68+.83*Ln(),V=h+w*.73*Math.cos(C),O=S+M*.73*Math.sin(C),Y=m+x*(Ln()*.95-.32);for(let[T,k]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let U=T*Math.sin(C)+k*Math.cos(C)*Math.cos(B),Q=-T*Math.cos(C)+k*Math.sin(C)*Math.cos(B);f(V+U*w*.94,Y+k*x*1.06*Math.sin(B),O+Q*M*.94,v,(T+1)/2,(k+1)/2)}}o[o.length-1].push(i.length/3);return}let A=e>=2?5:6,R=e?3:4,b;for(let _=0;_<=R;_++){let C=Math.PI*(_/R-.5),B=[];for(let V=0;V<A;V++){let O=Cl*(V+.34*_)/A,Y=Math.sin(C),T=(.82+.42*Ln())*Math.cos(C),k=v.clone().multiplyScalar(.61+Y*.22+Ln()*.33);B.push([h+w*T*Math.cos(O),m+x*Y,S+M*T*Math.sin(O),k])}if(b)for(let V=0;V<A;V++){let O=(V+1)%A;if(_>1)for(let Y of[b[V],B[V],b[O]])f(...Y);if(_<R)for(let Y of[B[V],B[O],b[O]])f(...Y)}b=B}o[o.length-1].push(i.length/3)}let d=(h,m,S)=>new X(h,m,S);if(!l&&e!==3){let h=d(.002,.36,-.002);u(d(0,-.045,0),h,.024,.014,c),u(h,d(.015,.8,.008),.015,.005,c),e===0&&u(d(0,-.025,0),d(7e-4,.12,-7e-4),.025,.022,new st(13684160))}if(e===3){let h=n===4?.21:.43;l||u(d(0,-.045,0),d(.013,.44,0),.027,.012,c),p(.01,l?.48:.65,0,h,l?.48:.37,h,a)}let g=e===0?l?11:26:e===1?14:e===3?0:6;for(let h=0;h<g;h++){va=987+n*120+Math.imul(h,31943);let m=h/g,S=2.39996*h,w=(l?.35:n===4?.115:.265)*Math.sqrt(1-m)*(.6+Ln()*.65),x=Math.sin(S)*w,M=Math.cos(S)*w,v=(l?.297:n===3?.488:.526)+m*(l?.42:.36)+(Ln()-.5)*.105;e===0&&!l&&u(d(.003,.26+m*.4,0),d(x,v,M),.009,.002,c);let A=(l?.395:n===4?.133:.176)*(.89+Ln()*.39)*(e===2?1.38:1),R=n===3&&m<.44?.226:l?.32:n===4?.206:.168,b=a.clone().multiplyScalar((.64+m*.46+Ln()*.33)*(t?1.46:1));if(b.r*=.84+Ln()*.39,p(x,v,M,A,R,M?A*.96:A,b),n===3&&h<g*.55&&e===0&&!t)for(let _=0;_<12;_++){let C=x+Ln()*.17-.085,B=M+Ln()*.17-.085;u(d(C,v,B),d(C+.019,.1+.26*Ln(),B-.015),.0041,.0012,b)}}let y=new Wt;if(y.setAttribute("position",new St(i,3)),y.setAttribute("color",new St(r,3)),t&&y.setAttribute("uv",new St(s,2)),y.computeVertexNormals(),e!==3){let h=y.attributes.normal,m=new X;for(let[S,w,x,M,v,A,R,b]of o)for(let _=S;_<b;_++)m.set((i[3*_]-w)/v,(i[3*_+1]-x)/A+.18,(i[3*_+2]-M)/R).normalize(),h.setXYZ(_,m.x,m.y,m.z)}return y}function gv(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(let[i,r]of[[0,1],[.055,.87],[.12,.4],[.27,.137],[.59,.04],[1,0]])t.addColorStop(i,"rgba(255,255,255,"+r+")");return e.fillStyle=t,e.fillRect(0,0,128,128),new gi(n)}function O0(n,e){let t=new kt,i={value:0},r={value:.03},s={value:0},o=dv(),a=[!1,!0].map(v=>{let A=new Ci({vertexColors:!0,side:bn,map:v?o:null,alphaTest:v?.38:0});return A.onBeforeCompile=R=>{Object.assign(R.uniforms,{roamTime:i,wind:r,snow:s}),R.vertexShader=`uniform float roamTime,wind,snow;
`+R.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    float flex=smoothstep(.24,1.,position.y);
    transformed.x+=flex*wind*sin(2.4*roamTime+position.y*2.9+instanceMatrix[3].z);
    transformed.z+=flex*wind*.36*sin(1.78*roamTime+instanceMatrix[3].x);
    vColor.rgb=mix(vColor.rgb,vec3(.83,.91,.99),snow*flex*max(.0,normal.y*.8+.27));
   `)},A}),c=[],l=new hn,f=new st;for(let v=0;v<7;v++){let A=[154,210,385,113,[900,300,5200,600,1200,800,3600][v]];c[v]=A.map((R,b)=>{let _=new Mr(mv(v,b===3?0:b===4?3:b,b===3),a[b===3?1:0],R);_.frustumCulled=!1,_.count=0,_.castShadow=b<2,_.receiveShadow=!0;let C=new Rs(new Float32Array(R*3),3);return _.instanceColor=C,t.add(_),_})}let u=gv(),p=new Wt,d=[];for(let v=0;v<e.length;v+=3)d.push(e[v]/10,e[v+1]/50-.03,e[v+2]/10);p.setAttribute("position",new St(d,3));let g=new Qr(p,new Is({color:16764803,size:3.97,transparent:!0,depthWrite:!1,map:u,blending:ns}));t.add(g);let y=Array.from({length:4},()=>new Wi(16764041,0,15,1.85));y.forEach(v=>t.add(v));let h=9999,m=9999,S=-1,w=0,x=[];function M(v,A,R,b,_,C,B){i.value=b,r.value=B,s.value=C,g.visible=_>.025,g.material.opacity=_*.78;let V=t.userData.sky||0;if(Math.abs(v-h)+Math.abs(A-m)>(V?12:4)||R!==S||V!==w){h=v,m=A,S=R,w=V,c.forEach(k=>k.forEach(U=>U.count=0));let O=[.66,1,1.26][R],Y=[];for(let k=0;k<n.length;k+=5){let U=n[k]*.1,Q=n[k+2]*.1,ie=Math.hypot(v-U,A-Q)/O;ie<(n[k+3]<250?V?145:107:V?808:279)&&Y.push([ie,k,U,Q])}Y.sort((k,U)=>k[0]-U[0]);let T=k=>{k.count>=k.instanceMatrix.count||(k.setMatrixAt(k.count,l.matrix),k.setColorAt(k.count++,f))};for(let[k,U,Q,ie]of Y){let Te=n[U+3]/100,fe=n[U+4];l.position.set(Q,n[U+1]/50-.04,ie),l.scale.set(Te*(.93+.15*Math.sin(U)),Te,Te),l.rotation.y=U*8.19,l.updateMatrix(),f.setRGB(.8+.32*Math.sin(U*63),.89+.18*Math.sin(U),.82+.26*Math.cos(U*.4));let j=V?Math.hypot(k,V):k;T(c[fe][j<34?0:j<91?1:V&&j>147?4:2]),R&&j<65&&T(c[fe][3])}c.forEach(k=>k.forEach(U=>{U.visible=U.count>0,U.instanceMatrix.needsUpdate=!0,U.instanceColor.needsUpdate=!0})),x=[];for(let k=0;k<d.length;k+=3){let U=Math.abs(v-d[k])+Math.abs(A-d[k+2]);U<28&&d[k+1]<80&&x.push([U,k])}x.sort((k,U)=>k[0]-U[0]),x=x.slice(0,4)}y.forEach((O,Y)=>{let T=x[Y];if(O.intensity=T&&Y<R+2?_*48:0,T){let k=T[1];O.position.set(d[k],d[k+1]-.38,d[k+2])}})}return{group:t,update:M,dispose(){c.forEach(v=>v.forEach(A=>{A.geometry.dispose(),A.dispose()})),o.dispose(),a.forEach(v=>v.dispose()),u.dispose(),p.dispose(),g.material.dispose()}}}var z0=()=>new Promise(n=>requestAnimationFrame(n)),V0=Promise.resolve();function xv(n){let e=V0.then(()=>yv(n));return V0=e.catch(()=>{}),e}function yv(n){return new Promise((e,t)=>{let i=document.createElement("script"),r=()=>{i.remove(),delete window.ROAM_ZONE};window.ROAM_ZONE=(s,o)=>{if(r(),s!==n)return t(Error("校区数据错误"));let a=atob(o),c=new Uint8Array(a.length);for(let l=0;l<a.length;l++)c[l]=a.charCodeAt(l);e(new Response(new Blob([c]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer())},i.src="data/"+n+".js",i.onerror=()=>{r(),t(Error("找不到 "+i.src))},document.head.appendChild(i)})}async function Yf(n,e,t){let i=new kt,r=[];t(.08);let s=await xv(n);t(.26);let o=new DataView(s).getUint32(0,!0)+4,a=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,o-4))),{w:c,h:l,trees:f,lights:u,chunks:p,bounds:d,rate:g}=a,y=a.faceMaterials==="u16";if(y&&!Array.isArray(a.materials))throw Error("缺少校区材质表");let h=new Int16Array(s,o,c*l).slice();o+=c*l*2;let m=new Int16Array(s,o,f*5);o+=f*10;let S=new Int16Array(s,o,u*3);o+=u*6;function w(_,C){let B=Math.round((_-d[0])*g),V=Math.round((C-d[2])*g);return B<1||V<1||B>=c-1||V>=l-1?-999:h[B+V*c]/100}function x(_,C,B=.32,V=10){for(let O=0;O<V*26;O++){let Y=O*2.399963,T=O===0?0:Math.sqrt(O/26*V),k=_+Math.sin(Y)*T,U=C+Math.cos(Y)*T,Q=b.ground(k,U);if(!(Q<-200)&&[[B,0],[-B,0],[0,B],[0,-B]].every(([ie,Te])=>Math.abs(b.ground(k+ie,U+Te)-Q)<.48))return[k,U,Q]}return null}await z0();for(let _=0;_<p.length;_++){let[C,B,V,O,Y,T,k,U]=p[_],Q=new Uint16Array(s,o,C*9);o+=C*18;let ie=new Uint8Array(s,o,C*4);o+=C*4;let Te=y?new Uint16Array(s,o,C):null;if(y&&(o+=C*2),B===2&&C<5)continue;let fe=new Float32Array(C*9),j=new Uint8Array(C*12);for(let H=0,de=0,N=0;H<C;H++,N+=4)for(let Ke=0;Ke<3;Ke++){fe[de]=Q[de]*T+V,fe[de+1]=Q[de+1]*k+O,fe[de+2]=Q[de+2]*U+Y,de+=3;let ke=H*12+Ke*4;j[ke]=ie[N],j[ke+1]=ie[N+1],j[ke+2]=ie[N+2],j[ke+3]=ie[N+3]}let ae=new Wt;ae.setAttribute("position",new an(fe,3)),ae.setAttribute("tint",new an(j,4,!0)),Te&&(ae.userData.materialIds=Te.slice(),ae.userData.materialNames=a.materials),ae.boundingBox=new oi(new X(V,O,Y),new X(V+65535*T,O+65535*k,Y+65535*U)).expandByScalar(.004),ae.computeBoundingSphere();let K=new pt(ae,e);K.receiveShadow=!0,K.castShadow=B<2;let{center:he,radius:le}=ae.boundingSphere;i.add(K),r.push({mesh:K,x:he.x,z:he.z,radius:le,tier:B}),_%120===60&&(t(.3+.45*_/p.length),await z0())}if(o!==s.byteLength)throw Error("模型校验失败");t(.8);let M=O0(...F0(n,m,S)),v={time:0,wind:.03};M.group.traverse(_=>{_.isInstancedMesh&&(_.userData.parkTree=!0,_.userData.parkMotion=v)}),i.add(M.group);function A(_,C,B,V,O,Y,T){let k=[.64,1,1.42][B];for(let U=0;U<r.length;U++){let Q=r[U],ie=[408,156,55,129,490][Q.tier]*k+Q.radius;Q.mesh.visible=(Q.x-_)**2+(Q.z-C)**2<ie*ie}M.update(_,C,B,V,O,Y,T),v.time=V,v.wind=T}function R(){for(let _ of r)_.mesh.geometry.dispose();M.dispose(),i.clear()}let b={root:i,ground:w,near:x,update:A,dispose:R,tiles:r,park:M,grid:h,H:a};return b}var Qu=(...n)=>new X(...n),Z4=cn.clamp,H0=`
float rnd(vec2 p){ vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z); }
float noiz(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);return mix(mix(rnd(i),rnd(i+vec2(1,0)),f.x),mix(rnd(i+vec2(0,1)),rnd(i+1.),f.x),f.y); }
float fbm(vec2 p){
 mat2 r=mat2(1.6,-1.2,1.2,1.6); float v=.5*noiz(p);p=r*p;v+=.25*noiz(p);p=r*p;v+=.125*noiz(p);p=r*p;v+=.0625*noiz(p);return v; }
`,W0=`
uniform vec3 skyHigh, horizon, sunDir, sunTint;
uniform float track;
uniform float night, rain, snow, dusk, aurora, storm, glow, t;
vec3 horizonAt(vec3 rd){
 float u=clamp(rd.y,0.,1.);
 float s=max(0.,dot(rd,sunDir));
 vec3 col=mix(horizon,skyHigh,pow(smoothstep(-.015,.81,u),.42));
 return col+sunTint*glow*(.59*pow(s,8.)+.9*pow(s,83.)+3.5*pow(s,811.)+16.*smoothstep(.99982,.99991,s));
}
vec3 auroras(vec3 rd) {
 float x=atan(rd.x,rd.z);
 float arc=rd.y-.34-.128*sin(3.*x+.23*t)-.057*sin(9.*x+.3*t);
 float band=exp(-abs(arc)*6.)*smoothstep(-.062,.046,arc)*(.72+.28*sin(x*6.+.28*t));
 return vec3(.065,.88,.62)*band*(.48+.73*noiz(vec2(x*76.+t,.07*t))) + vec3(.27,.12,.49)*exp(-abs(arc-.21)*9.)*.55;
}
`,vv=`varying vec3 ray;
`+H0+W0+`
void main(){
 vec3 d=normalize(ray);
 vec3 col=horizonAt(d);
 float height=max(d.y,.018);
 vec2 co=d.xz/(height+.10);
 if(d.y>0.){
  float star=rnd(floor(co*135.));
  col+=night*(1.-rain)*smoothstep(.99945,1.,star)*pow(max(.0,sin(d.y*3.)),.6)*1.8;
  col+=aurora*auroras(d);
  vec2 w=co*1.48+vec2(.012*t*(1.+storm*5.),.005*t);
  float density=fbm(w*vec2(.73,1.15))+.09*fbm(w*4.);
  float cover=clamp(.21+rain*.61+snow*.62+storm*.2,0.,1.);
  float alpha=smoothstep(.61-cover*.48,.89-cover*.4,density);
  vec3 high=mix(vec3(1.32,1.4,1.45),vec3(1.55,.52,.23),dusk);
  high=mix(high,vec3(.134,.18,.26),rain);
  high=mix(high,vec3(.028,.04,.082),night);
  col=mix(col,high*(1.32-density*.67)+sunTint*glow*.14*max(dot(sunDir,d),0.),alpha*(1.-aurora*.78)*smoothstep(0.,.12,d.y));
 }
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
`;function _v(n){let e=new ln({side:bn,flatShading:!0,roughness:.8});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,n),t.vertexShader=`attribute vec4 tint; varying vec4 trace; varying vec3 posW;
`+t.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.0,1.0,0.0);").replace("#include <begin_vertex>",`
   #include <begin_vertex>
   trace=tint;posW=(modelMatrix*vec4(position,1.)).xyz;
  `),t.fragmentShader=`varying vec4 trace; varying vec3 posW; uniform sampler2D reflection;uniform mat4 projector;uniform float plane,reflecting;
`+H0+W0+t.fragmentShader,t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`
   int tag=int(trace.w*255.+.5);
   vec3 b=trace.rgb*trace.rgb;
   vec3 n=normalize(cross(dFdx(posW),dFdy(posW)));
   vec3 V=normalize(posW-cameraPosition);float dist=distance(posW,cameraPosition);
   float up=max(n.y,0.);float rnd1=noiz(posW.xz*.38);
   vec2 uv=abs(n.y)>.62?posW.xz:vec2(abs(n.z)>abs(n.x)?posW.x:posW.z,posW.y);
   float grain=noiz(uv*47.);
   float slope=0.;
   float wet=rain*smoothstep(.67,.95,up);
   if(tag==1||tag==9){
    b*=.46+.61*fbm(uv*.57)+grain*.45;
    b*=mix(vec3(.66,.8,.72),vec3(1.13,1.02,.9),noiz(uv*.13));
    wet*=.15;
   }else if(tag==3){b*=.69+.26*grain+.23*rnd1;}
   else if(tag==4||tag==7||tag==8){
    vec2 tile=uv*(tag==7?vec2(3.25,7.8):tag==4?vec2(1.37,2.06):vec2(.61,1.12));
    if(tag==7)tile.x+=.5*mod(floor(tile.y),2.);
    vec2 border=abs(fract(tile)-.5);
    vec2 aaf=max(fwidth(tile),vec2(.0001));
    float seam=max(smoothstep(.483-aaf.x,.499+aaf.x,border.x),smoothstep(.483-aaf.y,.499+aaf.y,border.y));
    b*=.88+.105*rnd(floor(tile))+.082*grain;
    b*=1.-.41*seam*(1.-smoothstep(.01,.15,max(aaf.x,aaf.y)));
   }else if(tag==10)b*=.65+.52*noiz(uv*vec2(2.,52.));
   float frost=snow*(.83+.35*rnd1)*smoothstep(.41,.93,up);
   if(tag==3||tag==11)frost*=.48;
   if(tag==2||tag==6||tag==5)frost=0.;
   b=mix(b,vec3(.83,.883,.92),clamp(frost,0.,1.));
   b*=1.-.32*wet;
   diffuseColor.rgb=b;
  `),t.fragmentShader=t.fragmentShader.replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    roughnessFactor=tag==2?.155:tag==5?.24:mix(.84,.15+.2*rnd1,wet);
  `),t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 R=reflect(V,n);
   vec3 refl=horizonAt(normalize(vec3(R.x,max(.0,R.y),R.z)));
   outgoingLight+=night*vec3(.017,.023,.041)*b*2.7; if(track>.02){
    vec2 field=abs(posW.xz+vec2(641.92,398.48));
    float amt=1.-smoothstep(60.,97.,length(vec2(field.x,max(field.y-42.,0.))));
    outgoingLight+=track*amt*b*vec3(.46,.57,.67)*(.46+.58*up);
   }
   if(tag==6)outgoingLight+=trace.g<.37?vec3(2.9,.06,.01):night*vec3(4.8,3.45,1.88)+vec3(.17);
   if(tag==5){
    float sideU=abs(n.x)>abs(n.z)?posW.z:posW.x;
    vec2 co=vec2(sideU*.344,(posW.y-.66)*.262);
    float cell=rnd(floor(co));
    float shade=1.-.16*step(.7,fract(co.y*5.));
    vec3 warm=mix(vec3(1.83,1.05,.48),vec3(1.33,1.5,1.74),smoothstep(.7,1.,cell));
    vec3 inside=warm*(.30+.56*cell)*shade*(.82+.21*sin(co.x*19.));
    float lit=smoothstep(.27,.32,cell);
    outgoingLight=outgoingLight*.55+refl*(.135+.53*pow(1.-abs(dot(n,V)),3.))+night*inside*lit;
   }
   if(tag==2||wet>.09){
    float wv=tag==2?.033:.005*wet;
    vec2 p=posW.xz;
    float dx=noiz(p*vec2(1.9,14.2)+vec2(t*.42,t*.77))-.5;
    float dz=noiz(p*vec2(7.5,1.3)+vec2(t*-.46,t*.56))-.5;
    R.xz+=wv*vec2(dx,dz)*6.;
    vec3 skyRefl=horizonAt(normalize(R))+aurora*auroras(normalize(R));
    vec4 view=projector*vec4(posW.x,plane,posW.z,1.);
    vec2 scr=view.xy/max(.001,view.w)*.5+.5+wv*vec2(dx,dz);
    vec3 mir=skyRefl;
    if(reflecting>.1&&min(scr.x,scr.y)>.006&&max(scr.x,scr.y)<.994&&abs(plane-posW.y)<.52)mir=texture2D(reflection,scr).rgb;
    float f=pow(1.-abs(dot(V,n)),3.);
    if(tag==2)outgoingLight=mix(vec3(.012,.083,.082)*mix(.85,.11,night),mir,.44+.49*f);
    else outgoingLight=mix(outgoingLight,mir,wet*min(.68,.108+.10*rnd1+.5*f));
   }
   #include <opaque_fragment>
  `)},e}function G0(){let n=new Float32Array(11400);for(let r=0;r<n.length;r++)n[r]=(Math.random()-.5)*[32,21,32][r%3];let e=new Wt;e.setAttribute("position",new an(n,3));let t=new mi({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},snow:{value:0},storm:{value:0},density:{value:1}},vertexShader:`
 uniform float t,snow,storm;varying float alpha;
 void main(){
  vec3 p=position; p-=cameraPosition;
  p.y-=t*mix(12.,1.43,snow);
  p.x+=t*(1.+storm*3.)+sin(t*1.7+p.y*.4)*snow*.6;
  p=mod(p+vec3(16.,10.5,16.),vec3(32.,21.,32.))-vec3(16.,10.5,16.);
  vec4 mv=viewMatrix*vec4(cameraPosition+p,1.);alpha=1.-smoothstep(7.,16.,length(p));
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp(130./max(.1,-mv.z),2.,37.)*mix(1.,.42,snow);
 }`,fragmentShader:`
 varying float alpha;uniform float snow,storm,density;
 void main(){
  vec2 v=gl_PointCoord-.5;
  float a=snow>.1?(1.-smoothstep(.08,.48,length(v)))*.935:(1.-smoothstep(.012,.054,abs(v.x-v.y*(.1+.26*storm))))*.43;
  gl_FragColor=vec4(.85,.93,1.,a*alpha*density);
 }`}),i=new Qr(e,t);return i.frustumCulled=!1,i.renderOrder=4,i}function X0(n,e,t){let i=new kr(16773071,3.25),r=new pl(14216703,9277838,1.42),s=new st,o=new st,a=new st,c=Qu(),l={track:0,skyHigh:s,horizon:o,sunTint:a,sunDir:c,night:0,rain:0,snow:0,dusk:0,aurora:0,storm:0,glow:1,t:0,projector:new At,plane:-1,reflecting:0,reflection:null},f=Object.fromEntries(Object.entries(l).map(([Y,T])=>[Y,{value:T}])),u=new pt(new Ai(1250,48,24),new mi({uniforms:f,side:Wn,depthWrite:!1,vertexShader:`
  varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:vv}));u.frustumCulled=!1,u.renderOrder=8;let p=G0(),d=G0();n.add(i,i.target,r,u,p,d),i.shadow.mapSize.set(2048,2048),i.shadow.bias=-29e-5,i.shadow.normalBias=.058,Object.assign(i.shadow.camera,{near:.4,far:240,left:-53,right:53,top:53,bottom:-53}),i.shadow.camera.updateProjectionMatrix();let g=new nl(13163755,.0029),y=_v(f),h=new gl(16773336,0,35,.39,.61,1.48);t.add(h,h.target),h.position.set(.14,-.1,-.18),h.target.position.set(0,0,-9);let m=new nr(780,438,{type:Ns}),S=new Fn,w=Qu(),x=Qu(),M=new tr(Qu(0,1,0),0),v=new $t,A=new $t,R=0;function b(Y,T,k){let U=t.position;if(f.reflecting.value=0,!(!T||U.y<Y+.08)){if(R++%(T===2?1:2)===0){let Q=T===2?960:600;m.setSize(Q,Math.floor(Q/t.aspect)),S.copy(t,!1),S.position.y=Y*2-U.y,t.getWorldDirection(x),x.y*=-1,S.up.copy(w.set(0,1,0).applyQuaternion(t.quaternion)),S.up.y*=-1,S.lookAt(x.add(S.position)),S.updateMatrixWorld(),f.projector.value.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),M.setComponents(0,1,0,-Y-.045).applyMatrix4(S.matrixWorldInverse),v.set(M.normal.x,M.normal.y,M.normal.z,M.constant);let ie=S.projectionMatrix.elements;A.set((Math.sign(v.x)+ie[8])/ie[0],(Math.sign(v.y)+ie[9])/ie[5],-1,(1+ie[10])/ie[14]),v.multiplyScalar(2/v.dot(A)),ie[2]=v.x,ie[6]=v.y,ie[10]=v.z+1,ie[14]=v.w,f.reflection.value=null,e.setRenderTarget(m),e.render(n,S),e.setRenderTarget(null),f.reflection.value=m.texture}f.reflecting.value=1,f.plane.value=Y}}let _,C,B,V=1;function O(Y,T,k){let{weather:U,quality:Q}=Y,ie=[Y.hour,+(U==="雨夜"||U==="雷暴"),+(U==="飘雪"),+(U==="雷暴"),+(U==="极光")];U!==_&&(C=B||ie,V=B?0:1,_=U),V=Math.min(1,V+k/1.28);let Te=V*V*(3-2*V);B=ie.map((oe,Ae)=>C[Ae]+Te*(oe-C[Ae]));let[fe,j,ae,K,he]=B,le=(fe-6.28)*Math.PI/12.41,H=Math.sin(le)*.85,de=1-cn.smoothstep(H,-.166,.14),N=1-cn.smoothstep(Math.abs(H),.027,.32),Ke=K*(Math.pow(Math.max(0,Math.cos(T*.813)),1160)+.54*Math.pow(Math.max(0,Math.cos(T*.813-.135)),980)),ke=(1-j)*(.99-.96*ae)*(1-de*.92),q=new st;s.set(4427476).lerp(q.set(4281990),N).lerp(q.set(7440023),j).lerp(q.set(10728131),ae).lerp(q.set(464176),de),o.set(14477551).lerp(q.set(16754793),N).lerp(q.set(10006207),j).lerp(q.set(14280170),ae).lerp(q.set(3491173),de).multiplyScalar(1+Ke*4),a.set(16772559).lerp(q.set(16750676),N*.88),c.set(Math.cos(le),H,.37+.33*Math.sin(le)).normalize();let we=!!Y.room;n.fog=we?null:g,g.color.copy(o),g.density=(.0028+de*.0014+j*.0051+ae*.0062)*[1.48,1,.8][Q],u.visible=!we,u.position.copy(t.position),i.visible=!we,i.castShadow=!we&&Q>0;let ye=Math.round(t.position.x),Ee=Math.round(t.position.z);i.target.position.set(ye,Math.round(t.position.y)-2,Ee),i.position.copy(i.target.position).addScaledVector(de>.65?w.set(-.67,.56,.42).normalize():c,110),i.intensity=(3.51*(1-.5*N)*(1-de)+.14*de)*(1-j*.94)*(1-ae*.74)+Ke*1.83,i.color.copy(a).lerp(q.set(9615103),de),r.color.set(14413311).lerp(q.set(9680114),de),r.groundColor.set(11248021).lerp(q.set(7433874),de),r.intensity=(1.36-.3*N+.3*ae)*(1-de*.56)*(1-.13*j)+Ke*2,we&&(r.color.set(16777215),r.groundColor.set(16774383),r.intensity=1.25),h.intensity=Y.flashlight?190:0,e.toneMappingExposure=we?1.12:1.07+de*.18;for(let[oe,Ae]of Object.entries({track:Y.id==="xiaoxiang"?de:0,night:Math.min(1,de+N*.31),rain:j,snow:ae,dusk:N,storm:K,aurora:he,glow:ke,t:T}))f[oe].value=Ae;for(let oe of[p,d]){let Ae=oe===p,pe=Ae?ae:j;oe.visible=!we&&pe>.001;let Je=oe.material.uniforms;Je.t.value=T,Je.snow.value=+Ae,Je.storm.value=K,Je.density.value=pe}return{night:f.night.value,wind:.012+.065*K+.011*j,snow:ae,rain:j}}return{update:O,reflect:b,material:y,U:f}}var Ii=[{id:"yuelu",name:"岳麓山校区",bounds:[-791,515,-554,733],places:[{name:"南校门",x:283.5,z:720,type:"gate",to:null,yaw:.17671,pitch:.136,door:[283,716]},{name:"和平楼",x:268,z:6,type:"class",to:null,yaw:.10674,pitch:.2,door:[267.5,2]},{name:"本部图书馆",x:211,z:197,type:"library",to:null,yaw:.02381,pitch:.235,door:[211,193]},{name:"荷花池",x:42,z:-141,type:"cafe",to:null,yaw:-.48251,pitch:.04,door:[45,-143.5]},{name:"升华大道",x:9,z:24,type:"landmark",to:null,yaw:-.07677,pitch:.085,door:[9.5,20]},{name:"观云池",x:248,z:401,type:"landmark",to:null,yaw:.15326,pitch:.03,door:[247.5,400.5]},{name:"运动场",x:-153,z:-29,type:"range",to:null,yaw:-.19469,pitch:.04,door:[-152,-33]},{name:"往麓南 · 麓山南路",x:283.5,z:715,type:"lunan",to:"lunan",yaw:3.07917,pitch:-.03,door:[283.5,719]}]},{id:"xiaoxiang",name:"潇湘校区",bounds:[-907,837,-1252,347],places:[{name:"东门",x:771,z:-172,type:"gate",to:null,yaw:2.0452,pitch:.096,door:[767.5,-170]},{name:"九孔桥",x:415,z:-86,type:"landmark",to:null,yaw:1.8483,pitch:.05,door:[411,-85]},{name:"图书馆",x:173,z:-38,type:"library",to:null,yaw:-1.43573,pitch:.303,door:[210.8,-43.3]},{name:"D 座",x:0,z:135,type:"studio",to:null,yaw:0,pitch:.107,door:[0,131]},{name:"滨水步道",x:99,z:134,type:"landmark",to:null,yaw:-.73997,pitch:.04,door:[101.5,131]},{name:"情人坡",x:113,z:112.5,type:"landmark",to:null,yaw:-.85844,pitch:.04,door:[116,110]},{name:"一食堂",x:-114,z:-30.5,type:"cafe",to:null,yaw:2.59673,pitch:.21,door:[-116,-27]},{name:"体育场",x:-605,z:-454,type:"range",to:null,yaw:1.74703,pitch:.057,door:[-609,-453.5]},{name:"宿舍建设区",x:-386,z:98,type:"landmark",to:null,yaw:-.33324,pitch:.14,door:[-383.5,94]},{name:"A 座",x:0,z:-109,type:"class",to:null,yaw:0,pitch:.17,door:[0,-117.85]},{name:"B 座",x:23,z:-46,type:"study",to:null,yaw:0,pitch:.2,door:[23,-50]},{name:"C 座",x:-12,z:-18,type:"gallery",to:null,yaw:-2.55359,pitch:.18,door:[-10,-14.5]},{name:"数学与统计学院",x:362,z:238.5,type:"math",to:null,yaw:-1.17471,pitch:.24,door:[365.5,237]},{name:"物理学院",x:349,z:207,type:"physics",to:null,yaw:-1.1842,pitch:.24,door:[352.5,205.5]},{name:"往麓南 · 清水路",x:-356,z:-517,type:"lunan",to:"lunan",yaw:0,pitch:-.035,door:[-356,-521]},{name:"建筑与艺术学院",x:352.5,z:88.5,type:"art",to:null,yaw:-1.19746,pitch:.22,door:[366.72,82.93]}]},{id:"lunan",name:"麓南校区",bounds:[-324,384,-577,505],places:[{name:"半月湖",x:172,z:-162.5,type:"landmark",to:null,yaw:.93737,pitch:.02,door:[169,-162.5]},{name:"文法楼",x:98,z:-145,type:"class",to:null,yaw:2.973,pitch:.095,door:[97.5,-141]},{name:"荷风亭",x:165,z:-222,type:"cafe",to:null,yaw:2.5346,pitch:.006,door:[162.5,-218.5]},{name:"升华园",x:-179,z:61,type:"landmark",to:null,yaw:-1.15257,pitch:.025,door:[-175.5,59.5]},{name:"楚怡路",x:91,z:-299,type:"library",to:null,yaw:-.4869,pitch:.095,door:[93,-302.5]},{name:"南校体育场",x:201,z:-45,type:"range",to:null,yaw:-.93911,pitch:.025,door:[204,-47.5]},{name:"往岳麓山 · 楚怡路",x:43,z:-557,type:"yuelu",to:"yuelu",yaw:.09967,pitch:-.03,door:[42.5,-561]},{name:"往潇湘 · 升华园南",x:0,z:373,type:"xiaoxiang",to:"xiaoxiang",yaw:2.45586,pitch:-.04,door:[-2.5,376]},{name:"第二教学楼",x:154,z:-285,type:"study",to:null,yaw:0,pitch:.18,door:[154,-289.5]}]}];var q0={map:"M3 5 9 3 15 6 21 4v15l-6 2-6-3-6 2ZM9 3v15m6-12v15",nav:"M20.6 3.4 3 10.7l7.3 3 3 7.3z",pin:"M19 9.6C19 15 12 21 12 21S5 15 5 9.6a7 7 0 1 1 14 0ZM14.5 9.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",cross:"M6 6l12 12M6 18 18 6",plus:"M5 12h14M12 5v14",minus:"M5 12h14",down:"m6 9 6 6 6-6",forward:"M4 12h15m-6-6 6 6-6 6",next:"m9 6 6 6-6 6",tick:"m4.5 12 5 5 10-10",ok:"M21 12a9 9 0 1 1-9-9q2.5 0 4 1M8 11l4 4 9-10",full:"M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5",exit:"M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5",locate:"M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM12 2v3m0 14v3M2 12h3m14 0h3m-7 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",sound:"M11 4 6 9H3v6h3l5 5ZM15 8q4 4 0 8M18 5q6.8 7 0 14",mute:"M11 4 6 9H3v6h3l5 5ZM15 10l5 5m-5 0 5-5",sun:"M16.4 12a4.4 4.4 0 1 1-8.8 0 4.4 4.4 0 0 1 8.8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",rain:"M5.3 14A4.4 4.4 0 0 1 6 5.6a6.5 6.5 0 0 1 12.2 2.8 3.2 3.2 0 0 1 .6 6.3M9 14l-1.5 5m6-5-2 7M17 16l-1 3",snow:"M12 2v20m-3-18 3 3 3-3M9 20l3-3 3 3M3 7l18 10M3 17 21 7M3 10l4-1-1-4M18 19l-1-4 4-1M3 14l4 1-1 4M18 5l-1 4 4 1",sunset:"M2 17h20M6 21h12M6 14a6 6 0 0 1 12 0M12 3v2M4 6l2 2m12 0 2-2M2 12l1.5.5M22 12l-1.5.5",moon:"M20.7 13.4A9.1 9.1 0 0 1 10.6 3.3a9 9 0 1 0 10.1 10.1ZM18 2v6m-3-3h6",storm:"M6 16H5a4.1 4.1 0 0 1 .7-8.2 6.5 6.5 0 0 1 12.5.2A4 4 0 0 1 19 16h-2m-4-6-4 6h5l-4 6",clock:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 6v6l4 2",tune:"M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm8 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z",view:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Zm13 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",mouse:"M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0ZM12 6v4",help:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9 9.5a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1-1.5 2.1m0 2.6v.2",key:"M2 5h20v14H2ZM5 9h.4m3 0h.4m3 0h.4m3 0h.4m3 0h.4m-14 3h.4m3 0h.4m3 0h.4m3 0h.4m3 0h.4M8 15h8",coin:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9 8l3 4 3-4M9 12h6m-6 3h6m-3-3v5",stamp:"M8 6.5a4 4 0 1 1 8 0c0 2-1.8 3.6-1.8 5.5H18q3 0 3 3v2H3v-2q0-3 3-3h3.8C9.8 10.1 8 8.5 8 6.5ZM5 21h14",target:"M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 9-9m-4 1v3h3",talk:"M20 13a5 5 0 0 1-5 5h-4l-6 3 .8-4A5 5 0 0 1 3 13V9a5 5 0 0 1 5-5h7a5 5 0 0 1 5 5ZM7.5 11h.3m3.6 0h.3m3.6 0h.3",bike:"M8 17a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM22 17a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM4 12h4l2 4h2q4 0 4-7L15 5h-3M4 8h5",scanner:"M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5M2 12h20",camera:"M3 7h4l2-3h6l2 3h4v13H3Zm13 6a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z",coffee:"M3 9h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6Zm14 1h1a3 3 0 1 1 0 6h-1M6 3v2m4-2v2m4-2v2",flash:"M7 3h10v4l-2 4v10H9V11L7 7Zm0 4h10m-5 6v2",book:"M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",gate:"M2 7h20M4 4h16M2 20h4V7H3v13m19 0h-4V7h3v13M7 7v4h10V7",art:"M2 8l10-5 10 5ZM4 11v7m5-7v7m6-7v7m5-7v7M2 21h20",leaf:"M5 17C1 7 12 8 20 3c2 11-3 20-13 16M3 21l12-10",home:"M3 11 12 3l9 8m-16-1v10h5v-6h4v6h5V10",flag:"M5 22V4q3-2 7 0t7 0v10q-3 2-7 0t-7 0"},Rt=(n,e=20)=>`<svg aria-hidden="true" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="${q0[n]||q0.pin}"/></svg>`,$0=`<svg class="r-logo" viewBox="0 0 52 52" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">
 <path d="M3 14L17 20 33 14 48 20V45L33 39 17 45 3 39ZM17 20v25m16-31v25" stroke="currentColor" stroke-width="2.25"/>
 <path d="M32 3a10 10 0 0 0-10 10c0 7 10 16 10 16s10-9 10-16A10 10 0 0 0 32 3Z" fill="var(--mint)"/><circle cx="32" cy="13" r="4.3" fill="#123445"/></svg>`,Zf={晴日:"sun",晚霞:"sunset",雨夜:"rain",飘雪:"snow",极光:"moon",雷暴:"storm"},Kf=["收起","扫描仪","AK47","运动手枪","相机","饮品"],Jf=["流畅","均衡","精致"],wr=n=>String(n??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),eh=n=>String(n).padStart(2,"0"),jf=n=>Math.round(n*60)%1440,Rl=n=>eh(Math.floor(n/60))+":"+eh(n%60),Oi=(n,e,t)=>Math.min(t,Math.max(e,n)),Qf=n=>n>999?(n/1e3).toFixed(1)+" km":Math.round(n)+" m";function Xt(n,e){e=String(e??""),n.textContent!==e&&(n.textContent=e)}function wo(n,e,t){n.classList.contains(e)!==!!t&&n.classList.toggle(e,!!t)}function Yn(n,e){n.hidden!==!!e&&(n.hidden=!!e)}function Bs(n,e){wo(n,"r-active",e),n.getAttribute("aria-pressed")!==String(!!e)&&n.setAttribute("aria-pressed",!!e)}var Kt=(n,e,t,i="")=>`<button type="button" data-cmd="${n}" class="${i}" aria-label="${wr(e)}" title="${wr(e)}">${t}</button>`,Xi=n=>`<kbd>${wr(n)}</kbd>`;function bv(n){let e={art:"手作",math:"建模",physics:"实验",studio:"排练",gallery:"展览",study:"自习",lunan:"通行",yuelu:"通行",xiaoxiang:"通行",class:"教室",library:"阅览室",range:"靶场",cafe:"咖啡店"}[n.type];return e?"<em>"+e+"</em>":""}function Mv(n){return{gate:"gate",class:"book",library:"book",range:"target",cafe:"coffee",park:"leaf",shop:"coffee",pond:"leaf",garden:"leaf",sport:"target",stadium:"target",home:"home"}[n?.type]||(/门/.test(n?.name)?"gate":/湖|塘|池|亭|山|坡|桥|滨水/.test(n?.name)?"leaf":"art")}var Il=(n,e,t)=>`<header class="r-titlebar"><span class="r-title-icon">${Rt(n,23)}</span><h2>${e}</h2><small>${t}</small>
  ${Kt("close","关闭 (Esc)",Xi("Esc")+Rt("cross"),"r-exit")}</header>`;function Sv(n){let e=["#489fdd","#855080","#243753","#738fa8","#202953","#28334a"][n],t=["#c4e9fc","#ff9c5e","#466789","#e2edf3","#5987ad","#8985a1"][n],i='<path d="M15 31q13-6 21-5c5-9 11-2 18-2 11 0 14 4 18 7M110 22q20-5 32-2l22 2" fill="white" opacity=".5"/>',r=n===3,s=n===2||n===5,o=Array.from({length:38},(a,c)=>{let l=(41*c+33+c*c*8)%164,f=(c*89+23)%76;return s?`<path d="M${l} ${f}l-4 9" stroke="#bfe8ff" stroke-width=".8"/>`:`<circle cx="${l}" cy="${f}" r="${r?c%3*.7+.5:.65}" fill="white"/>`}).join("");return`<svg class="r-sketch" viewBox="0 0 164 96" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><defs>
    <linearGradient id="shine${n}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${e}"/><stop offset=".6" stop-color="${t}"/></linearGradient>
    ${n===4?'<linearGradient id="curtain" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#6efde2" stop-opacity=".1"/><stop offset="1" stop-color="#60ffbb"/></linearGradient>':""}</defs>
    <rect width="164" height="96" fill="url(#shine${n})"/>
    ${n===0||n===1?`<circle cx="41" cy="${n?40:25}" r="12" fill="#fff5d8"/>${i}`:""}
    ${n===4?'<path d="M-10 38C50 73 80-33 169 39V-1H-10Z" fill="url(#curtain)" opacity=".88"/><path d="M-10 29C60 43 110 0 164 42V-1H-10Z" fill="url(#curtain)" opacity=".5"/>':""}
    ${n===5?'<path d="M60 0 35 32l12-2-10 23 21-29-14 2L63 0Z" fill="#eefbff"/>':""}
    <path d="M-1 36 18 38 40 52 63 44 86 50 118 27 129 32 143 25 165 32V97H0Z" fill="${r?"#91aac0":"#23415d"}" opacity=".58"/>
    <path d="M0 45Q30 60 50 59Q80 68 100 50Q130 42 165 46V96H0Z" fill="${r?"#b6cedb":"#1f3242"}"/>
    <g fill="${r?"#63778d":"#182a38"}">
      <path d="M87 58v-16l-6-2h41l-6 2v16h-3V42H90v16zM96 40v-8h11v8h-2v-5h-7v5z"/>
      <path d="M79 41q14 0 22.5-16 8.5 16 22.5 16l-1.5 1H79zM95 42h13v15H95z"/>
      <path d="M0 56Q35 72 68 59T165 55V96H0Z"/>
    </g>
    <path d="M88 56h27v2H88ZM78 40h47v1H78Z" fill="${r?"#fff":"#293f4a"}"/>
    <g opacity="${r?.96:.55}">${r||s||n===4?o:""}</g>
  </svg>`}function wv(){let n=Array.from({length:36},(e,t)=>`<path transform="rotate(${t*10} 48 48)" d="M48 5v${t%9===0?8:t%3===0?5:2}"/>`).join("");return`<div class="r-optics" hidden>
    <div class="r-thirds"><i></i><i></i><i></i><i></i></div>
    <div class="r-safe"><b></b><b></b><b></b><b></b></div>
    <div class="r-photo-head">
      <div class="r-body-name">${Rt("camera",21)}<strong>湘行</strong><span>PNG</span></div>
      <div class="r-photo-where">${Rt("pin",17)}<span></span><time></time></div>
    </div>
    <div class="r-exposure">
      <div class="r-focal" title="35 mm 等效焦距"><small>等效焦距</small><span><strong></strong> mm</span></div>
      <div class="r-shoot">
        <i></i><strong></strong><em>滚轮变焦</em><em>按住右键拉近</em>
      </div>
      <div class="r-fold">${Xi("C")}<span>隐藏</span>${Kt("fold","收起相机 (Q)",Xi("Q")+"收起")}</div>
    </div>
    <div class="r-snap" hidden>${Rt("tick",16)}已拍摄</div>
    <div class="r-curtain" hidden></div>
  </div>
  <div class="r-meter" hidden>
    <svg viewBox="0 0 96 96" fill="none" stroke="currentColor" aria-hidden="true">
      <circle cx="48" cy="48" r="37" stroke-width=".9" opacity=".35"/>
      <g stroke-width="1.25" opacity=".75">${n}</g>
      <g stroke-width="2.2" stroke-linecap="round" stroke="var(--signal)">
        <path d="M28 38V28h10m20 0h10v10m0 20v10H58m-20 0H28V58"/>
        <circle cx="48" cy="48" r="1.6" fill="var(--signal)" stroke-width="1"/>
      </g>
    </svg>
    <div class="r-surface">
      <div><i></i><span></span></div>
      <div><strong></strong><em>m</em><small></small></div>
    </div>
  </div>`}function Tv(n){let e=S=>n.querySelector(S),t=e(".r-hud"),i=e(".r-optics"),r=e(".r-focal strong"),s=e(".r-photo-where span"),o=e(".r-photo-where time"),a=e(".r-shoot strong"),c=e(".r-snap"),l=e(".r-curtain"),f=e(".r-meter"),u=e(".r-surface i"),p=e(".r-surface span"),d=e(".r-surface strong"),g=e(".r-surface small"),y=0,h=0,m="";return S=>{let w=S.item===4,x=S.item===1;if(Yn(i,!w),Yn(f,!x),wo(t,"r-camera",w),w){let M=Oi(Number(S.photoFov)||65,1,175),v=window.innerWidth/Math.max(1,window.innerHeight),A=Math.hypot(36,24)/(2*Math.tan(M*Math.PI/360)*Math.hypot(v,1));Xt(r,Math.round(A)),Xt(s,S.place?`${S.campus}　/　${S.place}`:S.campus),Xt(o,Rl(jf(S.hour))),Xt(a,S.locked?"左键快门":"左键快门 · 右键锁定"),wo(i,"r-ready",S.locked);let R=Oi(Number(S.shutter)||0,0,1);return y!==R&&(R>y&&(h=performance.now()+950),Yn(l,!R),l.style.opacity=String(.46*R),y=R),Yn(c,performance.now()>h),!0}if(x){let M=S.scan,v=!!M?.label&&Number.isFinite(M.distance)&&M.distance>=0;wo(f,"r-sampled",v);let A=v&&/^#[a-f0-9]{6}$/i.test(M.color)?M.color.toUpperCase():"";m!==A&&(u.style.backgroundColor=A,m=A),Xt(p,v?M.label:"未命中表面"),Xt(d,v?M.distance.toFixed(M.distance<10?2:M.distance<100?1:0):"—"),Xt(g,A)}return!1}}function Ev(){let n=[1,2,3,4,5].map(e=>Kt("item"+e,Kf[e]+" ("+e+")",Xi(e)+`<span>${Kf[e]}</span>`,"r-gear")).join("");return`<div class="r-hud">
    <div class="r-place">${$0}<div><div class="r-campus"><span id="r-campus"></span><i></i><span id="r-mode"></span></div><h1 id="r-place"></h1></div></div>
    <div class="r-objective" hidden>${Rt("flag",16)}<span></span></div>
    <div class="r-toolbar">
      ${Kt("settings","时间、天气与画质 (Tab)",'<span id="r-meteo"></span><span id="r-weather"></span><time></time>'+Rt("down",15),"r-square r-condition")}
      ${Kt("mute","切换声音",Rt("sound"),"r-square r-audio")}
      ${Kt("fullscreen","切换全屏",Rt("full"),"r-square r-full")}
      ${Kt("help","查看操作 (H)",Rt("help"),"r-square r-help")}
      ${Kt("playmenu","校园玩法 (P)",Rt("flag")+"<span>玩法</span>"+Xi("P"),"r-square r-mapbtn")}
      ${Kt("map","校园地图 (M)",Rt("map")+"<span>导航</span>"+Xi("M"),"r-square r-mapbtn")}
    </div>
    <div class="r-status"><div id="r-money">${Rt("coin",16)}<b></b></div><div id="r-count">${Rt("stamp",16)}<b></b></div></div>
    <div class="r-mark" hidden>${Rt("pin",20)}<span></span><small></small></div>
    <div class="r-combat" hidden>${Rt("target")}<span></span></div>
    <div class="r-reticle" hidden></div>${wv()}
    <div class="r-bottom">
      <div class="r-hint">${Rt("mouse",16)}<span id="r-how"></span><i></i><span id="r-move">WASD 移动</span><i></i>${Kt("view","切换人称 (V)","V 切换视角")}<i></i>${Kt("help","操作指南 (H)","H 操作")}</div>
      <div class="r-bar">${n}<i></i>${Kt("item0","收起道具 (Q)",Xi("Q")+"<span>收起</span>","r-gear")}
        <div class="r-light">${Xi("F")+Rt("flash",17)}<span>照明</span></div></div>
    </div>
    <div class="r-readout" hidden><span id="r-readout-title"></span><div><strong></strong><small></small></div></div>
    ${Kt("interact","互动 (E)",Xi("E")+"<span></span>","r-prompt")}
  </div>`}function Av(){let n=Array.from({length:18},(e,t)=>`<path d="M-50 ${255-t*8} C 259 ${585-t*16} 496 ${46-t*6} 1010 ${320-t*16} S1350 ${304-t*22} 1550 ${260-t*20}"/>`).join("");return`<div class="r-intro" hidden role="status">
    <svg class="r-contours" width="100%" height="100%" viewBox="0 0 1440 820" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#64e2cd">
      <g opacity=".11">${n}</g><g transform="translate(1440 820) rotate(180)" opacity=".14">${n}</g>
    </svg>
    <div class="r-wordmark">${$0}<b>湘行</b><strong>ROAM</strong><span>中南大学 · 三校区漫游</span></div>
    <div class="r-progress"><div><span></span><b></b></div><div><i></i></div>
    <p>${Xi("M")}校园地图 ${Xi("G")}叫车 ${Xi("H")}操作指南</p></div>
  </div>`}function Cv(){let n=[["玩法 / 空中沙盒","P","L"],["移动","W","A","S","D"],["奔跑","Shift"],["跳跃 / 骑行手刹","空格"],["互动 / 上下车","E"],["叫车 / 车铃","G","B"],["离开室内","X"],["潇湘体育场计时赛","J"],["切换第一、第三人称","V"],["切换照明","F"],["转向","移动鼠标"]],e=[["使用道具 / 拍照","左键"],["保存当前画面","K"],["瞄准 / 临时拉近","右键"],["扫描仪 / 相机 / 饮品","1","4","5"],["AK47 / 运动手枪","2","3"],["换弹 / 收起","R","Q"],["校园地图 / 设置","M","Tab"],["切换天气","N"],["昼夜循环","T"],["隐藏界面 / 操作指南","C","H"],["释放鼠标 / 关闭面板","Esc"]],t=(i,r,s)=>`<section><h3>${Rt(i)}${r}</h3>${s.map(([o,...a])=>`<div class="r-bind"><span>${wr(o)}</span>${a.map(Xi).join("")}</div>`).join("")}</section>`;return`${Il("key","操作指南","CONTROLS")}
    <div class="r-bindings">${t("bike","移动与骑行",n)}${t("scanner","道具与菜单",e)}</div>
    <div class="r-guide">
      <p>${Rt("map")}<span>点击画面锁定鼠标，移动鼠标转向。按 M 选地标导航或传送，下车后可进入室内。</span></p>
        <p>${Rt("camera")}<span>按 4 取景，滚轮变焦，左键保存无界面的 PNG 照片，按 Q 收起。</span></p>
      <p>${Rt("scanner")}<span>按 1 查看准心处的材质与距离，靠近地标后按左键收集印章。</span></p>
      <p>${Rt("target")}<span>AK47 和运动手枪仅有无伤特效，前往运动靶场可挑战计分。</span></p>
    </div>
    <div class="r-actions">${Kt("settings","漫游设置",Rt("tune",18)+"漫游设置","r-btn")}${Kt("map","校园地图",Rt("map",18)+"校园地图","r-btn r-primary")}</div>`}function Rv(){return`${Il("tune","漫游设置","SETTINGS")}
    <div class="r-controls">
      <h3>${Rt("sun",18)}天气</h3>
      <div class="r-cards">${Object.keys(Zf).map((n,e)=>Kt("weather"+e,n,Sv(e)+`<span>${n}</span><i>${Rt("tick",15)}</i>`,"r-card")).join("")}</div>
      <h3>${Rt("clock",18)}时间${Kt("cycle","切换时间流动 (T)","<i></i>昼夜循环","r-cycle")}<time></time></h3>
      <input id="r-hour" type="range" min="0" max="1439" step="1" aria-label="时刻">
      <div class="r-ticks"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div>
      <hr>
      <div class="r-choice"><h3>${Rt("view",18)}视角</h3><div>${["第一人称","第三人称"].map((n,e)=>Kt("view"+e,n,n)).join("")}</div></div>
      <div class="r-choice"><h3>${Rt("tune",18)}画质<small id="r-fps"></small></h3><div>${Jf.map((n,e)=>Kt("quality"+e,n,n)).join("")}</div></div>
      <div class="r-choice">${Kt("mute","切换声音",'<span class="r-vic"></span>音量<small id="r-volume-val"></small>',"r-mute")}
        <input id="r-volume" type="range" min="0" max="100" step="1" aria-label="音量">
      </div>
    </div>
    <div class="r-actions">${Kt("spawn","传送到当前校区的第一个地标",Rt("home",17)+"回到出生点","r-btn")}${Kt("help","操作指南",Rt("key",18)+"操作指南","r-btn")}</div>`}function Iv(){return`${Il("map","校园地图","CAMPUS MAP")}
    <div class="r-tabs" role="group" aria-label="选择校区"></div>
    <div class="r-map-layout">
      <div class="r-map-world">
        <div class="r-layer"><img class="r-campus-map" draggable="false" alt=""></div>
        <div class="r-player" hidden><i></i></div>
        <div class="r-markers"></div>
        <div class="r-compass"><b>N</b><svg width="20" height="24" viewBox="0 0 20 24" aria-hidden="true"><path d="M10 1 2 22l8-6Z" fill="#8ef5db"/><path d="M10 1 18 22l-8-6Z" fill="#e9fffa"/></svg></div>
        <div class="r-scale"><b></b><span></span></div>
        <div class="r-map-controls">
          ${Kt("locate","回到我的位置",Rt("locate",19))}
          ${Kt("fit","校区全览",Rt("full",19))}
          ${Kt("in","放大",Rt("plus",20))}
          ${Kt("out","缩小",Rt("minus",20))}
        </div>
        <div class="r-you"><i></i>我的位置</div>
          <small class="r-source">© OpenStreetMap contributors · ODbL 1.0</small>
      </div>
      <aside>
        <h3>地标<span id="r-sum"></span></h3>
        <div class="r-places"></div>
        <div class="r-destination"><strong></strong><span></span></div>
        <div class="r-actions">${Kt("nav","开始导航",Rt("nav",17)+"导航","r-btn")}${Kt("teleport","传送到选中地标","传送"+Rt("forward",18),"r-btn r-primary")}</div>
      </aside>
    </div>`}function Pv(n,e,t){let i=T=>n.querySelector(T),r=T=>[...n.querySelectorAll(T)],s=i(".r-map-world"),o=i(".r-campus-map"),a=i(".r-player"),c,l=-1,f=[],u=[],p=[],d=1,g=0,y=0,h=1,m=1,S=1,w=null,x=e().campuses,M=T=>T.bounds;function v(T,k){return[(T-g)*h+m/2,(k-y)*h+S/2]}function A(T,k,U){T.style.transform=`translate3d(${Math.round(k)}px,${Math.round(U)}px,0)`}function R(){if(!c)return;let T=e(),k=c.id===T.id;Yn(a,!k),Yn(i(".r-you"),!k),k&&(A(a,...v(T.x,T.z)),a.firstElementChild.style.transform=`rotate(${-T.yaw}rad)`);let U=c.places[l];U&&Xt(i(".r-destination span"),k?"距你 "+Qf(Math.hypot(T.x-U.x,T.z-U.z)):"跨校区")}function b(){if(!c)return;m=s.clientWidth,S=s.clientHeight;let[T,k,U,Q]=M(c),ie=k-T,Te=Q-U;if(h=Oi(Math.min((m-64)/ie,(S-66)/Te),.001,500)*d,m<=1||S<=1)return;g=ie*h<m*.67?(T+k)/2:Oi(g,T+m*.27/h,k-m*.27/h),y=Te*h<S*.67?(U+Q)/2:Oi(y,U+S*.27/h,Q-S*.27/h),o.style.width=ie*h+"px",o.style.height=Te*h+"px",A(i(".r-layer"),...v(T,U));let fe=c.places.map(H=>v(H.x,H.z)),j=fe.map(([H,de])=>[H,de]),ae=m>420?36:33,K=m>425?62:45;for(let H=0;H<20;H++){let de=!1;if(j.forEach((N,Ke)=>{d===1&&(N[0]=Oi(N[0],20,m-20),N[1]=Oi(N[1],20,S-20),N[1]>S-194&&N[0]>m-K-18&&(N[0]=m-K-18));for(let ke=Ke+1;ke<j.length;ke++){let q=j[ke],we=N[0]-q[0],ye=N[1]-q[1],Ee=Math.hypot(we,ye);if(Ee<ae-.01){let oe=(ae-Ee)/2,Ae=Ee?oe*we/Ee:oe,pe=Ee?oe*ye/Ee:0;N[0]+=Ae,N[1]+=pe,q[0]-=Ae,q[1]-=pe,de=!0}}}),!de)break}let he=(H,de,N,Ke,ke)=>j.some(([q,we],ye)=>ke!==ye&&q>H-17&&q<H+N+17&&we>de-17&&we<de+Ke+17);j.forEach(([H,de],N)=>{let Ke=f[N],ke=Ke.querySelector("em"),q=Ke.querySelector("span");A(Ke,H,de);let we=fe[N][0]-H,ye=fe[N][1]-de,Ee=Math.hypot(we,ye);Yn(ke,Ee<11),Ee>=11&&(ke.style.transform=`rotate(${Math.atan2(ye,we)}rad) scaleX(${Ee})`);let oe=c.places[N].name.length*14+28,Ae=30,pe=Oi(H-oe/2,5,Math.max(5,m-oe-5)),Je=[[pe,de-55],[pe,de+25],[H+25,de-15],[H-oe-25,de-15]],[lt,Mt]=Je.find(([G,L])=>L>2&&L+Ae<S-2&&G>2&&G+oe<m-2&&!he(G,L,oe,Ae,N)&&!(G+oe>m-K&&L>S-185))||Je[de<60?1:0];q.style.left=lt-H+13+oe/2+"px",q.style.top=Mt-de+13+"px"}),R();let le=[1,2,5,10,20,25,50,100,200,250,500,1e3,2e3].filter(H=>H*h<Math.min(110,m*.25)).pop()||1;i(".r-scale b").style.width=le*h+"px",Xt(i(".r-scale span"),Qf(le)),i('button[data-cmd="in"]').disabled=d>=6,i('button[data-cmd="out"]').disabled=d<=1}function _(T,k=m/2,U=S/2){let Q=Oi(d*T,1,6),ie=Q/d;g+=(k-m/2)/h*(1-1/ie),y+=(U-S/2)/h*(1-1/ie),d=Q,d<=1?C():b()}function C(){let[T,k,U,Q]=M(c);g=(T+k)/2,y=(U+Q)/2,d=1,b()}function B(T,k=!1){l=T;let U=c.places[T];if(!U)return;f.forEach((Te,fe)=>Bs(Te,fe===T)),u.forEach((Te,fe)=>Bs(Te,fe===T)),Xt(i(".r-destination strong"),U.name);let Q=i(".r-places"),ie=u[T];(ie.offsetTop<Q.scrollTop||ie.offsetTop+ie.offsetHeight>Q.scrollTop+Q.clientHeight)&&(Q.scrollTop=ie.offsetTop-Q.clientHeight/2+ie.offsetHeight/2),k&&d>1&&(g=U.x,y=U.z),b()}function V(T){let k=e(),U=x.findIndex(j=>j.id===T);c=x[Math.max(0,U)];let Q=c.id===k.id;p.forEach((j,ae)=>Bs(j,ae===U)),o.alt=c.name+"地形与建筑",o.src=`data/${encodeURIComponent(c.id)}.png`;let ie=c.places||[];Xt(i("#r-sum"),`已收集 ${ie.filter(j=>j.collected).length} / ${ie.length}`),i(".r-places").innerHTML=ie.map((j,ae)=>Kt("dest"+ae,j.name,Rt(Mv(j),17)+`<span>${wr(j.name)}</span>${bv(j)}`+(j.collected?Rt("ok",16):`<small>${eh(ae+1)}</small>`),"r-row"+(j.collected?" r-done":""))).join(""),i(".r-markers").innerHTML=ie.map((j,ae)=>Kt("dest"+ae,j.name,`<em></em><i>${j.collected?Rt("tick",15):eh(ae+1)}</i><span>${wr(j.name)}</span>`,"r-point"+(j.collected?" r-done":""))).join(""),u=r(".r-row"),f=r(".r-point"),l=-1,C();let Te=0,fe=1/0;Q&&ie.forEach((j,ae)=>{let K=Math.hypot(j.x-k.x,j.z-k.z);K<fe&&(Te=ae,fe=K)}),B(Te)}function O(T){let k=e();T.startsWith("zone")&&V(x[+T.slice(4)].id),T.startsWith("dest")&&B(+T.slice(4),!0),T==="in"&&_(1.45),T==="out"&&_(1/1.45),T==="fit"&&C(),T==="locate"&&(c.id!==k.id&&V(k.id),d=2.5,g=k.x,y=k.z,b()),(T==="teleport"||T==="nav")&&l>=0&&t(T,{campus:c.id,index:l})}i(".r-tabs").innerHTML=x.map((T,k)=>Kt("zone"+k,T.name,`${T.id===e().id?"<i></i>":""}<span>${wr(T.name)}</span>`)).join(""),p=r(".r-tabs button"),V(e().id),s.addEventListener("wheel",T=>{T.preventDefault(),T.stopPropagation();let k=s.getBoundingClientRect();_(Math.pow(1.22,-Math.sign(T.deltaY)),T.clientX-k.left,T.clientY-k.top)},{passive:!1}),s.addEventListener("pointerdown",T=>{T.target.closest("button")||T.button!==0||(s.setPointerCapture(T.pointerId),w=[T.clientX,T.clientY,g,y,T.pointerId],wo(s,"r-moving",!0))}),s.addEventListener("pointermove",T=>{!w||w[4]!==T.pointerId||(g=w[2]-(T.clientX-w[0])/h,y=w[3]-(T.clientY-w[1])/h,b())}),s.addEventListener("lostpointercapture",()=>{w=null,wo(s,"r-moving",!1)});let Y=new ResizeObserver(b);return Y.observe(s),{onCommand:O,dispose(){Y.disconnect()},current:R}}function Y0(n){let e=document.createElement("div");e.id="roam-ui",e.innerHTML=Ev()+`<div class="roam-panels" hidden><div class="r-panel" role="dialog" aria-modal="true" tabindex="-1"></div></div>
    <div class="r-toast" role="status" hidden>${Rt("ok",20)}<span></span></div>`+Av(),document.body.appendChild(e);let t=$=>e.querySelector($),i=t(".r-hud"),r=t(".roam-panels"),s=t(".r-panel"),o=t(".r-intro"),a=t(".r-toast"),c=Tv(e),l=t(".r-reticle"),f=t("#r-weather"),u=t("#r-meteo"),p=t(".r-toolbar time"),d=t(".r-audio"),g=t(".r-full"),y=t("#r-campus"),h=t("#r-mode"),m=t("#r-place"),S=t(".r-objective"),w=t(".r-objective span"),x=t(".r-mark"),M=t(".r-mark span"),v=t(".r-mark small"),A=t("#r-money b"),R=t("#r-count b"),b=t("#r-how"),_=t("#r-move"),C=[...e.querySelectorAll(".r-gear")],B=t(".r-light"),V=t(".r-prompt"),O=t(".r-prompt span"),Y=t(".r-combat"),T=t(".r-combat span"),k=t(".r-readout"),U=t("#r-readout-title"),Q=t(".r-readout strong"),ie=t(".r-readout small"),Te=t(".r-progress i"),fe=t(".r-progress span"),j=t(".r-progress b"),ae=Object.keys(Zf),K,he="",le=null,H=[],de,N=!0,Ke=!0,ke=0,q=-1,we=null,ye,Ee=-1,oe=!1;function Ae(){Yn(i,!!he||!N||!Ke),Yn(r,!he),Yn(o,Ke)}function pe(){he&&(le?.dispose(),le=null,H=[],he="",s.innerHTML="",r.className="roam-panels",Ae())}function Je($,$e){pe(),he=$,L(""),r.className="roam-panels r-"+$,s.innerHTML=$e,s.setAttribute("aria-label",s.querySelector("h2")?.textContent||""),Ae(),s.scrollTop=0,s.focus({preventScroll:!0}),s.animate([{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"translateY(0px)"}],{duration:155,easing:"ease-out"})}function lt(){let $=K,$e=jf($.hour);Xt(t(".r-controls time"),Rl($e)),Bs(t(".r-cycle"),$.cycle);let Ue=t("#r-hour"),Ye=t("#r-volume");+Ue.value!==$e&&(Ue.value=$e),Ue.setAttribute("aria-valuetext",Rl($e));let He=Oi(Math.round($.volume*100),0,100);+Ye.value!==He&&(Ye.value=He),Ye.style.setProperty("--volume",He+"%");let Ne=t(".r-vic");Ne.dataset.muted!==String(!He)&&(Ne.innerHTML=Rt(He?"sound":"mute",18),Ne.dataset.muted=String(!He)),Xt(t("#r-volume-val"),He+"%"),Xt(t("#r-fps"),$.fps?Math.round($.fps)+" FPS":""),e.querySelectorAll(".r-card").forEach((je,ft)=>Bs(je,ae[ft]===$.weather)),e.querySelectorAll("[data-cmd^=quality]").forEach((je,ft)=>Bs(je,$.quality===Jf[ft])),e.querySelectorAll(".r-controls [data-cmd^=view]").forEach((je,ft)=>Bs(je,$.first===(ft===0)))}function Mt($,$e=K){if(K=$e,!!$e)switch($){case"games":{let Ue=$e.flags.slope,Ye=Ue?.step??0,He=[["charge","bolt","最后一个插座","等到空位，或拔下满电车的插头，给自己的车充电。"],["traffic","bike","下课高峰","跟着车流穿过拥堵路口，骑回升华园。"],["story","leaf","晚风有信","和林遥的四次相遇　·　"+(Ue?.done?"已结局":"第 "+(Ye+1)+" 幕")+"　·　结局 "+(Ue?.ends?.length||0)+"/3"],["music","sound","草地音乐会","去 D 座排练，听辨旋律，解锁情人坡安可曲。"],["labs","book","开放日","A 座上课、解题、调试光路，或去看展。"],["hill","camera","情人坡小憩","上坡坐看晚霞。可切到第三人称拍合影。"],["route","nav","三校骑行","沿麓山南路、清水路直接跨校区。"],["sky","map","空中沙盒","拖动俯瞰校园，点选建筑飞近。按 L 随时降落。"]];Je($,Il("flag","校园玩法","CAMPUS LIFE")+'<div class="r-playlist">'+He.map(([Ne,je,ft,it],ze)=>Kt("play."+Ne,ft,"<i>"+Rt(je,21)+"</i><span><strong>"+ft+"</strong><small>"+wr(it)+"</small></span><b>0"+(ze+1)+"</b>","r-gamecard")).join("")+"</div>");break}case"map":Je($,Iv()),le=Pv(s,()=>K,n);break;case"settings":Je($,Rv()),lt();break;case"help":Je($,Cv());break}}function G($,$e,Ue=[]){let Ye=Array.isArray(Ue)&&Ue.length?Ue:[{label:"知道了"}];Je("dialog",Il("talk",wr($),"")+`<p class="r-line">${wr($e)}</p><div class="r-options">${Ye.map((He,Ne)=>Kt("do"+Ne,He.label,`<span>${wr(He.label)}</span>`+Rt("next",16),"r-btn")).join("")}</div>`),H=Ye}function L($){if(clearTimeout(de),!$||!N&&!he||K?.item===4&&!he){Yn(a,!0);return}Xt(a.lastElementChild,$),Yn(a,!1);let $e=Oi(String($).length*106,2150,5400);a.animate([{opacity:0,transform:"translate(-50%,8px)"},{opacity:1,transform:"translate(-50%,0)"}],{duration:140}),de=setTimeout(()=>Yn(a,!0),$e)}function te($,$e=0){Ke=!$,Ke||(L(""),pe(),Xt(fe,$),$e=Oi($e,0,1),Te.style.transform=`scaleX(${$e})`,Xt(j,Math.round($e*100)+"%")),Ae()}function Re($){N=!!$,N||L(""),Ae(),N&&K&&Pe(K)}function Pe($){if(K=$,!Ke)return;if(he){let Ne=performance.now();Ne>=ke+100&&(ke=Ne,he==="settings"&&lt(),he==="map"&&le.current());return}if(!N||c($))return;Xt(y,$.campus),Xt(h,$.seated?.outdoor?"观景中":$.ride?"骑行中":$.first?"第一人称":"第三人称"),Xt(m,$.place||"自由探索"),Xt(w,$.objective),Yn(S,!$.objective),$.weather!==ye&&(ye=$.weather,Xt(f,$.weather),u.innerHTML=Rt(Zf[$.weather]||"sun"));let $e=jf($.hour);Ee!==$e&&(Ee=$e,Xt(p,Rl($e))),we!==!$.volume&&(we=!$.volume,d.innerHTML=Rt($.volume?"sound":"mute"));let Ue=!!document.fullscreenElement;Ue!==oe&&(oe=Ue,g.innerHTML=Rt(Ue?"exit":"full")),Xt(A,$.coins),Xt(R,`${$.stamps} / ${$.total}`),Xt(_,$.item===1&&!$.room?"左键收集地标":$.ride?"WASD 骑行":"WASD 移动"),Xt(b,$.locked?"鼠标转向　·　Esc 释放":"点击画面锁定鼠标"),Xt(T,$.challenge),Yn(Y,!$.challenge),q!==$.item&&(q=$.item,C.forEach(Ne=>Bs(Ne,Ne.dataset.cmd==="item"+$.item))),wo(B,"r-active",$.flashlight);let Ye=$.item===2||$.item===3;Yn(l,!$.locked||$.ride||!Ye),Yn(k,!$.ride&&!Ye),k.hidden||(Xt(U,$.ride?"骑行速度":$.room==="range"?Kf[$.item]:"无伤特效　·　R 换弹"),Xt(Q,$.ride?Math.round(Math.abs($.speed)*3.6):$.ammo),Xt(ie,$.ride?"km/h":"/ "+$.reserve)),Yn(V,!$.prompt),Xt(O,$.prompt);let He=$.focus;if(Yn(x,!He),He){Xt(M,He.label),Xt(v,Qf(He.distance));let Ne=Oi(He.x,99,window.innerWidth-99),je=Oi(He.y,99,window.innerHeight-80),ft=`translate3d(${Math.round(Ne)}px,${Math.round(je)}px,0) translate(-50%,-130%)`;x.dataset.tr!==ft&&(x.style.transform=ft,x.dataset.tr=ft)}}e.addEventListener("input",$=>{if($.target.id==="r-hour"){let $e=+$.target.value;Xt(t(".r-controls time"),Rl($e)),n("hour",$e/60)}$.target.id==="r-volume"&&(Xt(t("#r-volume-val"),$.target.value+"%"),$.target.style.setProperty("--volume",$.target.value+"%"),n("volume",+$.target.value/100))}),e.addEventListener("click",$=>{if($.stopPropagation(),$.target===r){n("close");return}let $e=$.target.closest("button");if(!$e||$e.disabled)return;let Ue=$e.dataset.cmd;if(Ue==="settings"||Ue==="map"||Ue==="help")n("panel",Ue);else if(Ue==="playmenu")n("playmenu");else if(Ue.startsWith("play."))n("play",Ue.slice(5));else if(Ue==="cycle")n("cycle",!K.cycle);else if(Ue==="spawn")n("teleport",{campus:K.id,index:0});else if(Ue==="mute"||Ue==="fullscreen"||Ue==="close"||Ue==="interact"||Ue==="view")n(Ue);else if(Ue.startsWith("view"))K.first!==(Ue==="view0")&&n("view");else if(Ue.startsWith("do")){let Ye=H[+Ue.slice(2)]?.run;n("close"),Ye?.()}else Ue==="fold"?n("item",0):Ue.startsWith("item")?n("item",+Ue.slice(4)):Ue.startsWith("weather")?n("weather",ae[+Ue.slice(7)]):Ue.startsWith("quality")?n("quality",Jf[+Ue.slice(7)]):le?.onCommand(Ue);$e.isConnected&&!he&&$e.blur()});for(let $ of["mousedown","pointerdown","wheel"])e.addEventListener($,$e=>$e.stopPropagation());return{update:Pe,open:Mt,close:pe,dialog:G,toast:L,loading:te,visible:Re}}var Pl=new X;function or(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Pl.copy(e),Pl[i]=0,Pl.normalize();let l=.5*o/(o+a),f=1-Pl.angleTo(n)/c;return Math.sign(Pl[t])===1?f*l:a/(o+a)+l+l*(1-f)}var Os=class n extends en{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new X,l=new X,f=new X(e,t,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,y=new X,h=.5/o;for(let m=0,S=0;m<u.length;m+=3,S+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*h,l.y-=Math.sign(l.y)*h,l.z-=Math.sign(l.z)*h,l.normalize(),u[m+0]=f.x*Math.sign(c.x)+l.x*s,u[m+1]=f.y*Math.sign(c.y)+l.y*s,u[m+2]=f.z*Math.sign(c.z)+l.z*s,p[m+0]=l.x,p[m+1]=l.y,p[m+2]=l.z,Math.floor(m/g)){case 0:y.set(1,0,0),d[S+0]=or(y,l,"z","y",s,i),d[S+1]=1-or(y,l,"y","z",s,t);break;case 1:y.set(-1,0,0),d[S+0]=1-or(y,l,"z","y",s,i),d[S+1]=1-or(y,l,"y","z",s,t);break;case 2:y.set(0,1,0),d[S+0]=1-or(y,l,"x","z",s,e),d[S+1]=or(y,l,"z","x",s,i);break;case 3:y.set(0,-1,0),d[S+0]=1-or(y,l,"x","z",s,e),d[S+1]=1-or(y,l,"z","x",s,i);break;case 4:y.set(0,0,1),d[S+0]=1-or(y,l,"x","y",s,e),d[S+1]=1-or(y,l,"y","x",s,t);break;case 5:y.set(0,0,-1),d[S+0]=or(y,l,"x","y",s,e),d[S+1]=1-or(y,l,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var En=Math.PI,mn=En/2,To=2*En,Lv=cn.clamp,Z0=new X(0,1,0),Dv='"Microsoft YaHei UI","Microsoft YaHei","Noto Sans SC",sans-serif',fn=(n,e,t,i,r,s,o=600,a="left",c=Dv)=>{n.font=o+" "+r+"px "+c,n.textAlign=a,n.textBaseline="middle",n.fillStyle=s,n.fillText(e,t,i)},wt=(n,e,t,i,r,s)=>{n.fillStyle=s,n.fillRect(e,t,i,r)},qi=(n,e,t,i,r,s,o)=>{n.beginPath(),n.moveTo(e,t),n.lineTo(i,r),n.lineWidth=s,n.strokeStyle=o,n.stroke()},ss=(n,e,t,i,r)=>{n.beginPath(),n.arc(e,t,i,0,To),n.fillStyle=r,n.fill()},ed=(n,e,t,i=50,r=600)=>(s,o,a)=>{wt(s,0,0,o,a,e),fn(s,n,o*.5,a*.51,i,t,r,"center")};function zs(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t.getContext("2d")}function Vs(n){let e=new gi(n.canvas);return e.colorSpace=_n,e.anisotropy=4,e}function K0(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Uv(n){let e=zs(2048,768),t=e.createLinearGradient(0,0,0,610);t.addColorStop(0,"#77b0dc"),t.addColorStop(.55,"#e6f1f5"),t.addColorStop(.76,"#fdf0cd"),t.addColorStop(1,"#617a4d"),wt(e,0,0,2048,768,t);for(let s=0;s<3;s++){e.beginPath(),e.moveTo(0,760);for(let o=0;o<2064;o+=16)e.lineTo(o,320+32*s+24*Math.sin(o*.012+s)+15*Math.cos(o*.018+s)+8*n());e.lineTo(2048,760),e.fillStyle=["#d4e1e0","#b5c8c6","#98afa5"][s],e.fill()}for(let s=0;s<40;s++){let o=s*57-8,a=273+144*n(),c=46+150*n();wt(e,o,a,c,250,s%3?"#dac9b3":"#e0e3df"),wt(e,o+c-16,a,16,250,"#8d9c9f"),wt(e,o-3,a,c+8,5,"#fff8e7");for(let l=a+10;l<510;l+=15){wt(e,o,l,c-16,9,"#768695");for(let f=o+3;f<o+c-16;f+=9)wt(e,f,l,3,9,"#ded2c4");wt(e,o,l+9,c-16,2,"#fff2d9")}}wt(e,0,520,2048,248,"#adbb8d");let i=(s,o,a,c,l,f)=>{let u=a/180;qi(e,s,o,s+.02*a,o-a*.8,6*u,"#625548"),qi(e,s,o,s+.004*a,o-a*.18,7*u,"#dedbd3");for(let p=0;p<27;p++){let d=u*18,g=p*2.4,y=Math.sqrt(n())*a*.36,h=s+Math.cos(g)*y,m=o-a*.72+Math.sin(g)*y*.72;qi(e,s,o-a*.36,h,m,2*u,"#625548"),ss(e,h,m,d,c);for(let S=0;S<28;S++){let w=n()*To,x=n()*d*1.8,M=Math.cos(w)*x,v=Math.sin(w)*x;ss(e,h+M,m+v,d*(.11+.29*n()),v<-d*.3&&n()>.34?f:v<d*.58?l:c)}}};for(let s=0;s<18;s++)i(s*128+n()*26,522,100+102*n(),"#456653","#8ba15a","#c1be69");for(let s=0;s<11;s++)i(s*214+n()*38,602,164+172*n(),"#294c3d","#5c883f","#9ebc52");n=K0(1479);let r=e.createLinearGradient(0,606,0,768);r.addColorStop(0,"#779590"),r.addColorStop(.47,"#8dafaa"),r.addColorStop(1,"#c1d6d5"),wt(e,0,607,2048,161,r),e.save(),e.globalAlpha=.37;for(let s=0;s<133;s++)e.drawImage(e.canvas,0,604-s,2048,1,(n()-.5)*12,607+s,2048,1);e.restore();for(let s=0;s<1180;s++){let o=609+n()*130;wt(e,n()*2048,o,8+n()*41,.54+n()*.91,s%2?"#d5f1ec55":"#214a4640")}return wt(e,0,739,2048,29,"#b8c39a"),wt(e,0,737,2048,5,"#fdf9e9"),e.filter="blur(1.8px)",e.drawImage(e.canvas,0,0),e.filter="none",wt(e,0,0,2048,768,"#eef5fa73"),Vs(e)}function kv(n){let e=zs(512,128);wt(e,0,0,512,128,"#f3f1eb");for(let t=0;t<510;t++){let i=n()*132-2,r=n()*800-310;e.beginPath(),e.moveTo(r,i),e.bezierCurveTo(r+85,i-2,r+92,i+1,r+265,i-.3),e.lineWidth=.2+n()*1.2,e.strokeStyle=t%2?"#ffffff45":"#62290012",e.stroke()}return Vs(e)}var td=class{constructor(e,t){this.material=e,this.name=t,this.p=[],this.n=[],this.c=[],this.u=[],this.i=[],this.mat=new At,this.normal=new Ct,this.pos=new X,this.size=new X,this.v=new X,this.color=new st}add(e,t,i,r,s,o,a,c,l,f){let{p:u,n:p,c:d,u:g,i:y,mat:h,v:m,normal:S}=this,w=e.attributes,x=u.length/3;h.compose(this.pos.set(t,i,r),c,this.size.set(s,o,a)),S.getNormalMatrix(h);let M=this.color.set(l);for(let v=0;v<w.position.count;v++){m.fromBufferAttribute(w.position,v).applyMatrix4(h),u.push(m.x,m.y,m.z),m.fromBufferAttribute(w.normal,v).applyMatrix3(S).normalize(),p.push(m.x,m.y,m.z);let A=this.material.isMeshBasicMaterial?1:.9+.1*m.y;if(d.push(M.r*A,M.g*A,M.b*A),this.material.map){let R=w.uv.getX(v),b=w.uv.getY(v);g.push(f?f[0]+R*f[2]:R,f?f[1]+b*f[3]:b)}}if(e.index)for(let v=0;v<e.index.count;v++)y.push(x+e.index.getX(v));else for(let v=0;v<w.position.count;v++)y.push(x+v)}flush(e){if(!this.p.length)return;let t=new Wt;for(let[r,s,o]of[["position",this.p,3],["normal",this.n,3],["color",this.c,3],["uv",this.u,2]])s.length&&t.setAttribute(r,new St(s,o));t.setIndex(this.i);let i=new pt(t,this.material);i.name=this.name,e.add(i),this.p=this.c=this.u=this.i=this.n=null}};function J0(n="潇湘校区"){let e="library",u=new kt;u.name=n+" · 图书馆";let p=[-26.35,5.6,0],d=[-33+.22,33-.22,-30+.22,30-.22],g=[],y=[],h=[],m=[],S=[],w=[],x=K0(e.length*177+41),M=E=>E[Math.floor(x()*E.length)],v=[],A=[],R=(E,F)=>{E.vertexColors=!0;let Z=new td(E,F);return v.push(Z),Z},b=R(new Hn({shininess:28,specular:1710618}),"建筑与家具"),_=R(new Ci,"软装与绿植"),C=R(new Hn({map:kv(x),specular:2434081,shininess:19}),"木饰面"),B=R(new Hn({specular:9541273,shininess:70}),"金属"),V=R(new Hn({opacity:.18,transparent:!0,specular:16777215,shininess:45,depthWrite:!1}),"玻璃"),O=R(new Gt({toneMapped:!1}),"灯具"),Y=new en,T=new wn(1,1,1,16),k=new Ai(1,12,8),U=new wn(1,1,1,6),Q=new Ai(1,7,4),ie=new Tn,Te=new rr(1,.082,6,24),fe=new wn(1,.72,1,14),j=new Bn,ae=new Bn,K=new Gn,he=new X,le=(E=0,F=0,Z=0)=>E||F||Z?ae.setFromEuler(K.set(F,E,Z,"YXZ")):j;function H(E,F,Z,ue,Me,Ie,Ge,Ze=0,ct=b,gt=0,Et=0){ct.add(Y,E,F,Z,ue,Me,Ie,le(Ze,gt,Et),Ge)}function de(E,F,Z,ue,Me,Ie,Ge,Ze,ct=b,gt=0){ct.add(new Os(ue,Me,Ie,1,Ge),E,F,Z,1,1,1,le(gt),Ze)}function N(E,F,Z,ue,Me,Ie,Ge=b,Ze=T){Ge.add(Ze,E,F,Z,ue,Me,ue,j,Ie)}function Ke(E,F,Z,ue,Me,Ie=b){Ie.add(k,E,F,Z,ue,ue,ue,j,Me)}function ke(E,F,Z,ue,Me=b,Ie=U){he.set(F[0]-E[0],F[1]-E[1],F[2]-E[2]);let Ge=he.length();Ge<1e-4||(ae.setFromUnitVectors(Z0,he.normalize()),Me.add(Ie,(E[0]+F[0])/2,(E[1]+F[1])/2,(E[2]+F[2])/2,Z,Ge,Z,ae,ue))}function q(E,F,Z,ue,Me,Ie=b,Ge=0,Ze=0){Ie.add(Te,E,F,Z,ue,ue,ue,le(Ge,Ze),Me)}function we(E,F,Z,ue,Me,Ie){let Ge=new Wi(ue,Me,Ie,1.75);return Ge.position.set(E,F,Z),u.add(Ge),Ge}function ye(E,F,Z,ue,Me,Ie=0,Ge){let Ze={x:Z,z:ue,kind:E,label:F,r:Me,yaw:Ie};return Ge&&(Ze.seat=Ge),y.push(Ze),Ze}let Ee=(E,F,Z,ue=0,Me=!1)=>h.push({seed:E,x:F,z:Z,yaw:ue,sit:Me}),oe=(E,F,Z,ue)=>g.push([E-Z*.5,E+Z*.5,F-ue*.5,F+ue*.5]),Ae,pe,Je,lt,Mt;function G(E,F,Z,ue,Me,Ie,Ge,Ze,ct,gt=0){Je+Ge+4>2048&&(Je=4,lt+=Mt+8,Mt=0),(!pe||lt+Ze+4>2048)&&(pe=zs(2048,2048),Ae=R(new Gt({map:Vs(pe),toneMapped:!1,alphaTest:.26}),"室内标识"),Je=4,lt=4,Mt=0),pe.save(),pe.translate(Je,lt),pe.beginPath(),pe.rect(0,0,Ge,Ze),pe.clip(),ct(pe,Ge,Ze),pe.restore(),Ae.add(ie,E,F,Z,ue,Me,1,le(Ie,gt),16777215,[(Je+.5)/2048,1-(lt+Ze-.5)/2048,(Ge-1)/2048,(Ze-1)/2048]),Je+=Ge+8,Mt=Math.max(Mt,Ze)}let L=2048,te=zs(L,L);te.scale(L/66,L/60),te.translate(66/2,60/2);function Re(E,F,Z,ue,Me=.4,Ie=.19,Ge="8,13,16"){te.save(),te.shadowColor="rgba("+Ge+","+Me+")",te.shadowBlur=Ie*L/66,te.shadowOffsetX=L*2,wt(te,E-Z/2-132,F-ue/2,Z,ue,"#000"),te.restore()}function Pe(E,F,Z,ue,Me){te.save(),te.translate(E,F),te.scale(Z,ue);let Ie=te.createRadialGradient(0,0,.01,0,0,1);Ie.addColorStop(0,Me),Ie.addColorStop(1,"#ffffff00"),wt(te,-1,-1,2,2,Ie),te.restore()}let $=3490633,$e=1646887,Ue=13539666,Ye=11975871,He=16772548;function Ne(E,F,Z=1,ue=0,Me=14472902,Ie=!0){N(E,ue+.215*Z,F,.226*Z,.43*Z,Me,_,fe),N(E,ue+.426*Z,F,.233*Z,.05*Z,Me,b),N(E,ue+.455*Z,F,.204*Z,.009*Z,4273185,_);for(let Ge=0;Ge<23;Ge++){let Ze=2.39*Ge,ct=.64+x()*.93,gt=.08+(1.63-ct)*.34,Et=Math.sin(Ze)*Z*gt,Ft=Math.cos(Ze)*Z*gt,sn=[E,ue+.41*Z,F],Ht=[E+Et*.5,ue+Z*(ct-.094),F+Ft*.5],Ot=[E+Et,ue+Z*ct,F+Ft];ke(sn,Ot,.006*Z,5793592,_);let hi=he.set(Ot[0]-Ht[0],Ot[1]-Ht[1],Ot[2]-Ht[2]);ae.setFromUnitVectors(Z0,hi.normalize()),_.add(Q,...Ot,Z*.076,Z*(.16+x()*.13),Z*.026,ae,M([3503437,3892767,8562506,6323764]))}ue===0&&(Re(E,F,Z*.44,Z*.44,.6,.2),Ie&&oe(E,F,Z*.53,Z*.53))}function je(E,F,Z,ue,Me,Ie,Ge){H(E,F+Ie*.5,Z,ue-.008,Ie-.005,Me-.007,15391940);for(let Ze of[.002,Ie-.002])H(E,F+Ze,Z,ue,.004,Me,Ge);H(E-ue/2+.003,F+Ie/2,Z,.007,Ie,Me,Ge)}function ft(E,F,Z,ue=$){H(E,F+.01,Z,.34,.018,.231,ue,0,B),H(E,F+.02,Z-.032,.31,.005,.112,$e);for(let Me=0;Me<5;Me++)H(E,F+.023,Z-.072+Me*.021,.31,.002,.003,ue);H(E,F+.022,Z+.063,.124,.003,.074,8620428),H(E,F+.128,Z-.134,.34,.217,.015,ue,0,B,-.226),H(E,F+.128,Z-.124,.315,.188,.004,3297121,0,O,-.226);for(let Me=0;Me<5;Me++)H(E-.017,F+.162-.021*Me,Z-.127+Me*.0047,.19-Me%2*.055,.007,.003,Me%2?15248755:8961740,0,O,-.226)}function it(E,F,Z,ue){N(E,F+.109,Z,.036,.218,ue,b),N(E,F+.213,Z,.038,.009,Ye,B),N(E,F+.233,Z,.037,.034,$e),N(E,F+.255,Z,.016,.01,$e)}let ze=16777215,se=16184559,z=13882318,be=11709859,Ce=10856614,Oe=6178358,Le=12488016,ge=R(new Ci,"白石幕墙"),Qe=R(new Gt({toneMapped:!1}),"柔光与灯槽"),Ve=new wn(1,1,1,72),ut=new Gt({map:Uv(x),toneMapped:!1}),xt=R(ut,"山景 · 仅游戏"),Lt=3.95,Qt=[-15,-9,-3,3,9,15,21,27],yn=[16579835,16775921,16777210],Tt=[7358522,12412460,3428187,7900550,3702912,11967350,15721164,9124645,7431253,3882564,15656923,14727798,15068405,16643820,11576985];wt(te,-33,-30,66,60,"#a3a4a0");for(let E=-33;E<33;E+=1.2)for(let F=-30;F<30;F+=1.2)wt(te,E+.008,F+.009,1.185,1.184,M(["#deded9","#e3e2dd","#dbdcd9","#e0e0db","#e4e5e1"]));for(let E=0;E<53e3;E++)wt(te,x()*66-33,x()*60-30,.015+x()*.05,.024,x()>.5?"#63625c23":"#fbf6f04d");for(let E=-29;E<29;E+=3)Pe(-31,E,11,2.9,"#fffefea0");te.save(),te.translate(-33,-30),te.transform(1,-.293,0,1,0,0);let Jt=te.createLinearGradient(0,0,14.39,0);Jt.addColorStop(0,"#6c737a52"),Jt.addColorStop(.77,"#807e7339"),Jt.addColorStop(1,"#a29d9300");for(let E=0;E<=40;E++){let F=E%4?.123:.66;wt(te,0,E*1.5-F*.5,14.4,F,Jt)}te.restore();for(let E=-14;E<34;E+=6)Pe(E,2,5,8,"#fffaf19f");function Yt(E,F,Z,ue,Me=.42){oe(E,F,Z,ue),Re(E,F,Z+.03,ue+.03,Me,.24),Re(E,F,Z+.07,ue+.07,Me*.5,.69)}function un(E,F,Z=Lt,ue=.82,Me=.82){H(E,Z/2,F,ue,Z,Me,ze,0,ge),H(E,.063,F,ue+.014,.126,Me+.014,be,0,B),H(E,.135,F,ue+.017,.01,Me+.017,9469286,0,B),Yt(E,F,ue,Me)}function Sn(E,F,Z=Lt){H(E,Z-.009,F,1.3,.026,.43,9342344);for(let ue=-4;ue<=4;ue++)H(E,Z-.027,F+ue*.043,1.28,.018,.027,z);N(E+1.35,Z-.035,F,.095,.069,z),N(E+1.35,Z-.076,F,.075,.026,se),N(E+1.35,Z-.095,F,.029,.016,12671563)}function pr(E,F,Z,ue){H(E,F+.55,Z,.031,1.1,ue,13166061,0,V),H(E,F+1.13,Z,.067,.06,ue+.04,Ce,0,B),H(E,F+.054,Z,.112,.106,ue,Ye,0,B);for(let Me=0;Me<=ue;Me+=1.5)H(E,F+.55,Z-ue/2+Me,.053,1.11,.042,Ce,0,B),H(E,F+.29,Z-ue/2+Me,.084,.52,.07,Ye,0,B)}let nn=zs(128,128);for(let E=0;E<7;E++){let F=59+Math.cos(E*2.4)*(E?38:0),Z=66+Math.sin(E*2.4)*(E?41:0);qi(nn,68,120,F,Z,2,"#9a9780"),nn.save(),nn.translate(F,Z),nn.rotate(E*2.4+.34);let ue=nn.createLinearGradient(-24,0,22,0);ue.addColorStop(0,"#9a9e8a"),ue.addColorStop(.48,"#c4c7ba"),ue.addColorStop(.51,"#eef1e8"),ue.addColorStop(1,"#dadcc6"),nn.beginPath(),nn.moveTo(0,-30),nn.bezierCurveTo(22,-13,20,15,0,27),nn.bezierCurveTo(-21,14,-21,-18,0,-30),nn.fillStyle=ue,nn.fill(),nn.restore()}let Fe=R(new Ci({map:Vs(nn),side:bn,alphaTest:.36}),"绿植 · 细枝叶");function Xe(E,F,Z,ue=.52){let Me=[E,ue,F],Ie=Z;for(let Ge=0;Ge<8;Ge++){let Ze=Ge*2.4,ct=[E+Math.cos(Ze)*Ie*.24,ue+Ie*(.26+.19*x()),F+Math.sin(Ze)*Ie*.24],gt=[E+Math.cos(Ze)*Ie*(.9+x()*.37),ue+Ie*(1.34+x()*.57),F+Math.sin(Ze)*Ie*(.9+x()*.37)],Et=ct.map((Ft,sn)=>Ft+(gt[sn]-Ft)*.54+(sn===1?.09:.27)*Ie*(x()-.5));ke(Me,ct,.031*Ie,6706244,C),ke(ct,Et,.021*Ie,5851969,C),ke(Et,gt,.011*Ie,5391157,_);for(let Ft=0;Ft<8;Ft++){let sn=x()*To,Ht=.22+x()*.36,Ot=[gt[0]+Math.cos(sn)*Ie*Ht,gt[1]+Ie*(x()-.41)*.89,gt[2]+Math.sin(sn)*Ie*Ht];ke(Ft%3?gt:Et,Ot,.005*Ie,6378040,_);for(let hi=0;hi<47;hi++){let fi=x()*To,Ur=Ie*.27*Math.sqrt(x()),vs=Ot[0]+Ur*Math.sin(fi),Qs=Ot[1]+Ie*(x()-.5)*.31,_s=Ot[2]+Ur*Math.cos(fi),Ho=M([3498058,3895352,5800768,6782774,9218635,3163688,5006639,6918983,9875307]);Fe.add(ie,vs,Qs,_s,Ie*(.117+x()*.055),Ie*(.127+x()*.051),1,le(fi,(x()-.5)*En,.5-x()),Ho)}}}}_.material.side=bn,H(-26.5,8.6+.1,0,13.3,.2,60,ze,0,ge),H(-4.5,8.6+.1,0,31,.2,60,se,0,ge),H(16.5,8.6+.1,13,11,.2,34,se,0,ge),H(27.5,8.6+.1,0,11,.2,60,se,0,ge),H(-26.5,8.6/2,30.13,13,8.6,.26,se,0,ge),H(0,4.3,-30.12,66,8.6,.24,se,0,ge),H(33.12,4.3,0,.24,8.6,60,ze,0,ge),H(6.5,4.3,30.12,53,8.6,.24,ze,0,ge);let Be=(E,F,Z,ue)=>{H(E,4.12,F,Z,.34,ue,se,0,ge),H(E,4.31,F,Z,.04,ue,z)};Be(-4.5,0,31,60),Be(16.5,13,11,34),Be(27.5,0,11,60),H(-20.06,4.18,0,.17,.79,60,ze,0,ge),pr(-20.08,4.44,0,60);for(let E=-27;E<30;E+=6){un(-19.49,E,8.6,.97,.98),H(-32.67,4.3,E,.65,8.6,.74,15658730,0,ge),Yt(-32.67,E,.65,.74);for(let F=0;F<4;F++){let Z=E-2.25+F*1.5;for(let ue of[2.07,6.4])ue<4&&Z>-3&&Z<3||(H(-32.95,ue,Z,.043,4.18,1.49,13492974,0,V),H(-32.92,ue,Z-.75,.127,4.18,.072,7892834,0,B),H(-32.88,ue+.81,Z,.086,.052,1.51,Ce,0,B))}H(-32.84,4.29,E,.31,.41,6,14079440,0,B),E!==0&&H(-32.83,.09,E,.26,.18,6,Ye,0,B),H(-14.4,7.06,E,.41,2.79,5.37,6911611);for(let F=0;F<6;F++)H(-14.66,7.06,E-2.5+F,.083,2.82,.067,Ye,0,B);H(-15,5.04,E,1.67,1.52,6,13682618,0,C),H(-17.3,8.55,E,.12,.06,5.32,ze,0,O)}for(let E=0;E<2;E++)xt.add(ie,-33.88,5.48,-15+30*E,30,14.85,1,le(mn),ze);for(let E of[-2.49,2.49]){H(-32.79,1.56,E,.044,3.09,.97,13036284,0,V);for(let F of[-.5,.5])H(-32.79,1.56,E+F,.11,3.12,.058,Ye,0,B);H(-32.74,1.27,E,.02,.093,.94,14477289)}H(-32.72,3.61,0,.34,1.16,5.7,14539991),G(-32.54,3.49,0,3.65,.42,mn,688,82,ed("出  口     EXIT     ｜     返回校园","#3d574e","#fcfef8",42)),ye("exit","离开图书馆",-32,0,1.72,mn);for(let E of[-7.5,-6.28,-5.06,-3.84,3.84,5.06,6.28,7.5])de(-30.1,.45,E,1.64,.9,.21,.064,Ye,B),H(-30.1,.17,E,1.55,.25,.217,8752014,0,B),H(-30.1,.905,E,1.46,.02,.175,3686467,0,B),H(-30.1+.52,1.02,E,.063,.28,.15,$e,0,B,0,.19),H(-30.1+.554,1.02,E,.011,.24,.125,10012633,0,O,0,.19),H(-30.1+.827,.62,E,.025,.074,.098,2418076,0,O),H(-30.1-.69,.917,E,.16,.012,.14,7591598,0,O),Yt(-30.1,E,1.64,.21);H(-26.5,4.25,-19.24,12.2,8.5,.34,ze,0,ge),Yt(-26.5,-19.24,12.45,.34);for(let E=0;E<6;E++){let F=-31.25+1.9*E;H(F,8.6-.034,6.37,.145,.08,46.63,14802646),H(F,8.6-.081,6.37,.104,.026,46.63,ze,0,O),H(F,3.19,-18.99,.101,6.39,.032,ze,0,O)}for(let E=0;E<20;E++){let F=(E+.5)*mn/20,Z=6.48+2.12*Math.cos(F),ue=-16.945-2.12*Math.sin(F);H(-26.48,Z+.039,ue,12.51,.111,.174,ze,0,ge,-F);for(let Me=0;Me<6;Me++)H(-31.25+1.9*Me,Z-.067*Math.cos(F),ue+.067*Math.sin(F),.103,.045,.167,ze,0,O,-F)}H(-26.5,3.56,-18.87,6.8,7.12,.2,14201217,0,C),G(-26.5,3.58,-18.752,6.72,7.01,0,608,652,(E,F,Z)=>{let ue=E.createLinearGradient(0,0,0,Z);ue.addColorStop(0,"#dfb57c"),ue.addColorStop(.33,"#fae4c2"),ue.addColorStop(1,"#a67d55"),wt(E,0,0,F,Z,ue);for(let Me=5;Me<F;Me+=7)for(let Ie=5;Ie<Z;Ie+=7)ss(E,Me,Ie,1.45+Math.cos(.017*Me+.01*Ie),"#866640");for(let Me=0;Me<F;Me+=76)qi(E,Me,0,Me,Z,.9,"#ac8767")}),N(-26.5,.19,-15.2,2.54,.38,z,b,Ve),N(-26.5,.435,-15.2,2.66,.132,ze,b,Ve),N(-26.5,.509,-15.2,2.16,.02,5457195,b,Ve);for(let E=0;E<120;E++){let F=E*2.4,Z=1+1.03*x();_.add(Q,-26.5+Z*Math.sin(F),.543,-15.2+Z*Math.cos(F),.22,.11,.19,j,M([4353848,6386998,4412212]))}Xe(-26.5,-15.2,2.51),oe(-26.5,-15.2,4.84,4.84),Pe(-26.5,-15.2,3.86,3.86,"#221f14ea"),ye("sit","树下静坐",-26.5,-11.99,1.65,En,[-26.5,-12.74,En]),Ee(18,-12.38,9.31,0),Ee(109,-24.1,-15.06,-mn,!0);let We=zs(2048,1024),et=["中国建筑史","结构力学","古典园林","列车设计","论语","河流地理","湖湘文库","算法","唐诗三百首","长沙志","沉积岩","医学新论","桥梁工程","计算机视觉","材料科学","文学读本","中南大学学报","城市空间","哲学","山水画集"];for(let E=0;E<16;E++){let F=E%4*512,Z=Math.floor(E/4)*256;wt(We,F,Z,512,256,"#37271d");let ue=F+6;for(;ue<F+491&&(x()>.96&&(ue+=23),!(ue>=F+491));){let Ie=Math.min(13+Math.floor(x()*23),F+510-ue),Ge=159+Math.floor(x()*77),Ze=Z+251-Ge,ct=new st(M(Tt)),gt=ct.r>.48?"#473b2a":"#f2dec3";wt(We,ue,Ze,Ie-1,Ge,"#"+ct.getHexString()),wt(We,ue+2,Ze+1,1,Ge-2,"#fffffb40"),wt(We,ue+Ie-3,Ze+1,2,Ge-1,"#18110c45");let Et=0;for(let Ft of M(et))fn(We,Ft,ue+Ie/2,Ze+17+16*Et++,Math.min(Ie-3,14),gt,500,"center");wt(We,ue+1,Z+214,Ie-3,22,"#eee4d5");for(let Ft=0;Ft<3;Ft++)wt(We,ue+4,Z+217+Ft*5,Ie-9,1.8,"#334444");wt(We,ue+4,Z+239,Ie-9,3,gt),ue+=Ie}let Me=We.createLinearGradient(F,Z,F,Z+256);Me.addColorStop(0,"#120907dd"),Me.addColorStop(.32,"#140b0614"),Me.addColorStop(.77,"#ffffff00"),Me.addColorStop(1,"#18100644"),wt(We,F,Z,512,256,Me)}let rt=R(new Ci({map:Vs(We)}),"中外文藏书");function nt(E,F,Z,ue=4,Me=6,Ie=0,Ge=!0,Ze=!0){let gt=.27+.357*Me,Et=ue*.865+.055,Ft=Math.cos(Z),sn=Math.sin(Z),Ht=(Ot,hi,fi,Ur,vs,Qs,_s,Ho=C)=>H(E+Ft*Ot+sn*fi,Ie+hi,F-sn*Ot+Ft*fi,Ur,vs,Qs,_s,Z,Ho);Ht(0,gt/2,0,Et,gt,.049,5980719),Ht(0,.083,0,Et,.166,.575,6900014);for(let Ot=0;Ot<=ue;Ot++)Ht((Ot-ue/2)*.865,gt/2,0,.055,gt,.693,9069118);for(let Ot=0;Ot<=Me;Ot++)Ht(0,.177+.357*Ot,0,Et,.045,.665,9792844);Ht(0,gt-.02,0,Et,.081,.72,6898477);for(let Ot=0;Ot<Me;Ot++)for(let hi=0;hi<ue;hi++)for(let fi of Ze?[1,-1]:[1]){let Ur=Math.floor(x()*16),vs=(hi-ue*.5+.5)*.865,Qs=.36+.357*Ot,_s=fi*(.238+x()*.066);if(rt.add(ie,E+Ft*vs+sn*_s,Ie+Qs,F-sn*vs+Ft*_s,.819,.324,1,le(Z+(fi===-1?En:0)),ze,[(Ur%4*512+2)/2048,1-(Math.floor(Ur/4)*256+254)/1024,508/2048,252/1024]),x()>.71){let Ho=vs+(x()-.5)*.7;Ht(Ho,Qs-.022,_s,.04,.266,.046,M(Tt),b),Ht(Ho,Qs-.11,_s+.021*fi,.039,.028,.005,se,b)}}for(let Ot of[-1,1]){let hi=Ot*(Et/2+.003);Ht(hi,gt*.67,0,.015,.45,.57,13875858),G(E+Ft*(hi+.011*Ot),Ie+gt*.67,F-sn*(hi+.011*Ot),.48,.35,Z+Ot*mn,128,94,(fi,Ur,vs)=>{fn(fi,"阅 读",Ur/2,20,23,"#563e2c",600,"center"),qi(fi,8,39,120,39,2,"#766046"),fn(fi,M(["文学","人文","科技","自然","艺术","地理"]),Ur/2,64,29,"#503b27",500,"center")})}if(!Ie&&(Yt(E,F,Math.abs(Ft)*Et+Math.abs(sn)*.7,Math.abs(sn)*Et+Math.abs(Ft)*.7),Ge))for(let Ot of Ze?[1,-1]:[1])ye("read","翻阅馆藏",E+Ot*sn,F+Ot*Ft,Math.max(1.48,Et*.46),Z+(Ot<0?En:0))}for(let E of[-24,-12,-6,6,12,18,24]){nt(-19.49,E,-mn,5,10,0,!0,!1),H(-19.04,1.966,E,.17,3.93,5,6178101,0,C),oe(-19.04,E,.17,5);for(let F of[.24,3.84])H(-19.855,F,E,.01,.035,4.31,16770222,0,O)}for(let E of[-19,0,29])for(let F of[-24,-28])Ne(F,E===-19?-18.18:E===0?28.84:11.4,.94);G(-26.55,3.8,29.962,8.38,2.25,En,890,238,(E,F,Z)=>{fn(E,"中 南 大 学 图 书 馆",F/2,91,94,"#574632",500,"center","KaiTi,serif"),fn(E,"CENTRAL SOUTH UNIVERSITY LIBRARY",F/2,186,31,"#957251",500,"center","Georgia,serif")});for(let E=0;E<8;E++){let F=-16.3+E*6.43;for(let Z of[-3.3,3.3])H(F,Lt-.065,2+Z,6.39,.167,.36,se,0,ge),H(F,Lt-.086,2+Z-Math.sign(Z)*.264,6.18,.02,.125,ze,0,O);for(let Z of[-3.11,3.11])H(F+Z,Lt-.067,2,.212,.159,6.42,se,0,ge),H(F+Z-Math.sign(Z)*.183,Lt-.082,2,.094,.024,6.027,ze,0,O);Sn(F+.87,.17);for(let Z of[-2.68,2.68])for(let ue of[-2.6,2.6])N(F+ue,Lt-.061,2+Z,.069,.045,He,O)}let _e=["信仰","理想","志向","笃学","青春","创新","求真","报国","阅读","明德","厚积","博雅","修身","传承","探索","求知"],P=new Wt;P.setAttribute("position",new St([-.5,0,0,.5,0,0,.5,1,0,-.5,.4,0],3)),P.setIndex([0,1,2,2,3,0]),P.computeVertexNormals();let ee=["中南大学","博学","慎思","明辨","笃行","天下","独立","求索","自由","梦想","以人为本","经世致用","认识","知行合一","创新","自强不息","时代","传承","求真","求实","前行"];for(let E=0;E<7;E++)for(let F of[-1,1]){let Z=-14.7+E*6.45,ue=2+F*3.52,Me=F===1?En:0,Ie=E*2+(F>0?1:0);un(Z,ue,Lt,.92,.83);let Ge=ue-F*.65;de(Z,1.43,Ge,.962,2.84,.53,.046,16316659);for(let Ze of[-1,1])G(Z+.485*Ze,1.47,Ge,.514,2.7,Ze*mn,74,371,(ct,gt,Et)=>{wt(ct,0,0,gt,Et,"#fff7e6"),fn(ct,String(Ie+1).padStart(2,"0"),gt/2,64,32,"#967a51",400,"center","Georgia, serif");for(let Ft=0;Ft<2;Ft++)fn(ct,_e[Ie][Ft],gt/2,119+Ft*26,24,"#aa976e",500,"center");qi(ct,37,168,37,322,.9,"#d9ccac")});if(G(Z,1.468,Ge-F*.268,.932,2.73,Me,195,566,(Ze,ct,gt)=>{let Et=Ze.createLinearGradient(0,0,ct,gt);Et.addColorStop(0,"#fff4db"),Et.addColorStop(.45,"#fffcf7"),Et.addColorStop(1,"#fff0d7"),wt(Ze,0,0,ct,gt,Et);for(let Ft=0;Ft<215;Ft++){let sn=x()*ct,Ht=x()*gt;Ht>116&&Ht<264||fn(Ze,M(ee),sn,Ht,8+x()*8,M(["#b8a99896","#b7b1a360","#9e897b75"]),500,"center")}fn(Ze,_e[Ie],ct/2,178,57,"#81643c",500,"center","SimSun,serif"),fn(Ze,"中 南 大 学 图 书 馆",ct/2,238,13,"#b18d5f",500,"center")}),ge.add(P,Z,.012,Ge-F*.282,.966,1.109,1,le(Me),15132388),Yt(Z,Ge,.97,.59),(E%2===1||F<0)&&Ne(Z+.984,Ge,1.14,0,ze),Pe(Z,Ge-.42*F,1.71,2.2,"#fff4dc84"),E%2===0&&E<6){let Ze=Z+3.05;H(Ze,.366,ue,2.07,.732,.64,ze),H(Ze,.876,ue,2.044,.311,.601,12049132,0,V);for(let ct=0;ct<3;ct++)je(Ze-.62+ct*.62,.741,ue,.33,.412,.056,M(Tt));for(let ct of[-1,1])for(let gt of[-.297,.297])H(Ze+ct,.876,ue+gt,.016,.331,.016,Ye,0,B);Yt(Ze,ue,2.08,.64)}}G(32.936,1.972,2,5.9,3.19,-mn,830,456,(E,F,Z)=>{wt(E,0,0,F,Z,"#f7f6ed"),fn(E,"L1",54,133,115,"#243f3e",500),fn(E,"潇湘校区图书馆",56,242,27,"#37514c",600),fn(E,"楼层索引",56,296,31,"#b99565",500),fn(E,"FLOOR DIRECTORY",57,336,16,"#957a55",500);let ue=["流通借还、咨询、自助服务","自然科学图书  TP – Z","自然科学图书  N – TN","社会科学图书  I – K","读者自习区、研讨间","社会科学图书  F – H","社会科学图书  A – E、外文图书"];for(let Me=0;Me<7;Me++)qi(E,302,65+54*Me,792,65+54*Me,1,"#b2b4ad"),fn(E,"L"+(7-Me),305,91+54*Me,24,"#a98758",600),fn(E,ue[6-Me],383,91+54*Me,23,"#274542",500)});for(let E of[-.5,4.5])Ne(31.9,E,1.45,0,ze);function ne(E,F,Z,ue){H(E,3.15,F,3.81,.513,.087,6839114,Z);for(let Me of[-1,1])N(E+1.42*Me*Math.cos(Z),3.65,F-1.42*Me*Math.sin(Z),.009,.57,Ye,B);for(let Me of[-1,1])G(E+Me*.046*Math.sin(Z),3.159,F+Me*.046*Math.cos(Z),3.76,.459,Z+(Me<0?En:0),482,58,ed(ue,"#455551","#f7f4e9",24,500))}ne(-18.27,1.34,-mn,"咨询 · 借还     /     自助服务     /     书庭"),ne(16.68,-3.56,0,"书庭     ·     READING COURT"),ne(2.23,-5,0,"阅览空间     ·     READING ROOM");let re=-12.8,D=8.43;de(re,.482,D,7.76,.934,1.06,.154,16118764),de(re,.946,D,7.86,.098,1.14,.046,14139808,C);for(let E=0;E<128;E++)H(re-3.47+E*.0545,.487,D-.548,.026,.664,.039,14272686,0,C);H(re,.175,D-.576,7.061,.027,.017,16768925,0,O),G(re,.56,D-.578,3.4,.38,En,525,61,ed("借  还  ·  咨  询      INFORMATION","#a58259","#fff7e5",28)),Yt(re,D,7.81,1.11),oe(-12.38,9.31,.46,.5),ye("read","办理借阅",re,D-1.07,2.09,En);for(let E of[-15.15,-12.8,-10.42])H(E,1.015,D,.27,.031,.197,$),N(E,1.136,D,.031,.27,Ce,B),H(E,1.29,D,.526,.334,.057,$),H(E,1.298,D+.031,.497,.29,.011,7913682,0,O),H(E,1.007,D+.292,.427,.028,.158,$e),je(E-.625,.997,D-.174,.214,.271,.035,M(Tt)),H(E+.457,1.024,D-.32,.198,.069,.196,$),H(E+.457,1.062,D-.32,.146,.011,.158,12116929,0,O);for(let E of[-16.24,-9.37])Ne(E,D,.37,1,ze,!1);function ce(E,F,Z){let ue=Math.sin(Z),Me=Math.cos(Z);de(E,.052,F,.757,.104,.527,.04,Ce,B,Z),H(E,.553,F,.568,1,.295,ze,Z),de(E,1.32,F,.762,.776,.186,.059,z,b,Z),G(E+ue*.099,1.372,F+Me*.099,.662,.546,Z,220,182,(Ie,Ge,Ze)=>{wt(Ie,0,0,Ge,Ze,"#194f51"),fn(Ie,"中南大学图书馆",14,27,16,"#d8e8e5"),fn(Ie,"自助借还",14,72,31,"#faf7eb"),wt(Ie,15,122,188,39,"#d6c49e"),fn(Ie,"请刷校园卡",110,141,19,"#204740",600,"center")}),H(E+.19*ue,.973,F+.19*Me,.823,.063,.515,ze,Z),H(E+.23*ue,1.012,F+.23*Me,.262,.018,.202,$,Z),H(E+.23*ue,1.024,F+.23*Me,.19,.009,.133,9625005,Z,O),Yt(E,F,.841,.663),ye("read","自助借阅",E+ue,F+Me,1.32,Z)}ce(-21.46,9.42,-mn),ce(-21.46,10.83,-mn),ce(-21.46,12.24,-mn),ce(-21.46,-4.83,-mn),ce(-21.46,-6.24,-mn);function ve(E,F,Z){let ue=(Me,Ie,Ge,Ze)=>{ss(E,Me+Ge*.33,Ie+Ge*.5,Ge*1.05,"#102d23a5");for(let ct=0;ct<28;ct++){let gt=To*x(),Et=Ge*Math.sqrt(x()),Ft=Ie+Et*Math.cos(gt),sn=Me+Et*Math.sin(gt),Ht=Ge*(.12+x()*.21);ss(E,sn,Ft,Ht,Ze),ss(E,sn-Ht*.23,Ft-Ht*.32,Ht*.77,M(["#82ad5088","#4a892f82","#c0d2646a"]));for(let Ot=0;Ot<7;Ot++)ss(E,sn+Ht*x(),Ft-Ht*x(),Ht*.24,M(["#b0b94f66","#46652480","#d7d4796f"]))}};wt(E,0,0,F,Z,"#28432b"),wt(E,0,Z*.2,F,Z*.57,"#b1bfa1"),wt(E,0,Z*.37,F,Z*.24,"#747e79"),qi(E,0,Z*.486,F,Z*.486,2,"#ffe092"),qi(E,0,Z*.503,F,Z*.503,2,"#ffe092");for(let Me=0;Me<34;Me++)for(let Ie of[0,1])qi(E,Me*38,Z*(.421+Ie*.133),Me*38+17,Z*(.421+Ie*.133),1.5,"#f5f7ed");for(let Me=0;Me<15;Me++){let Ie=F*x(),Ge=Z*(.407+.15*(Me%2));wt(E,Ie+2,Ge+3,24,12,"#424d47"),wt(E,Ie,Ge,24,12,M(["#edf2e3","#b7997d","#ca6444","#49535c"])),wt(E,Ie+4,Ge+1,4,10,"#364242"),wt(E,Ie+16,Ge+1,4,10,"#364242")}for(let Me of[0,1])for(let Ie=0;Ie<45;Ie++){let Ge=Z*(.23+.52*Me)+x()*25-12;ue(F*Ie/44,Ge,22+x()*16,M(["#346926","#419029","#718f2a","#509233"])),ue(F*Ie/44,Z*(.11+.77*Me)+x()*28-14,43+x()*17,M(["#224531","#256428","#528425","#2a7235"]))}wt(E,0,0,F,Z,"#10343125"),fn(E,"麓 山 之 夏",F*.048,Z*.18,Z*.091,"#faf8e9",600),fn(E,"A  L A N E  I N  S U M M E R",F*.05,Z*.278,Z*.029,"#f9f3df",500)}let J=-6.13;H(J,1.935,29.871,15.08,3.87,.19,16316663),H(J,2.047,29.744,8.44,3.14,.087,7494726),G(J,2.046,29.684,8.31,3.017,En,1178,425,ve);for(let E of[-12.17,.01])Ne(E,28.44,1.51,0,ze);for(let E of[-16.66,4.31])for(let F of[15.07,20.67,26.27])nt(E,F,E<0?mn:-mn,5,9);function xe(E,F){for(let ue of[.067,.392])H(E,ue,F,.691,.095,.483,16579835);for(let ue of[-.29,.29])H(E+ue,.233,F,.091,.278,.483,16579835);H(E,.019,F,.635,.038,.433,Ce),Yt(E,F,.699,.494,.64)}for(let E=0;E<5;E++)for(let F=0;F<8;F++){let Z=J+(F-3.5)*1.256+(F>3?.44:-.44),ue=16.48+E*1.85;xe(Z,ue),E===2&&F===6||E===3&&F===4?Ee(39+F,Z,ue,En,!0):(F===3||F===4||F===0||F===7)&&ye("sit","在展区坐下",Z,ue-.659,1.08,En,[Z,ue,En])}for(let E of[15.7,20.51,25.55])H(-14.23,1.19,E,.332,2.377,1.576,15986922),H(-14.23,.104,E,.791,.21,1.737,z),Yt(-14.23,E,.78,1.751),G(-14.056,1.32,E,1.38,1.863,mn,214,307,(F,Z,ue)=>{let Me=E<18?0:E<22?1:2;wt(F,0,0,Z,ue,["#36554c","#9f5734","#355461"][Me]),fn(F,"0"+(Me+1),17,64,74,"#eadcbb",400,"left","Georgia,serif"),fn(F,["山水之间","书香校园","湖畔四时"][Me],18,145,34,"#fdfffe",500),qi(F,17,176,196,176,1,"#e8f2ea"),fn(F,"中南大学  ·  主题摄影展",18,203,15,"#fff3d0",400),fn(F,"潇湘校区图书馆",18,268,13,"#fff3d0",400)});function W(E,F,Z,ue=!1){let Me=ue?8871999:11041099;for(let Ge of[-.186,.186])for(let Ze of[-.191,.191])ke([E+Ge*1.12,.029,F+Ze*1.12],[E+Ge,.45,F+Ze],.019,ue?$:Ce,B);H(E,.426,F,.487,.066,.486,Me,0,C);let Ie=F+Z*.211;for(let Ge of[-.202,.202])ke([E+Ge,.418,Ie],[E+Ge,.852,Ie+Z*.074],.018,$,B);if(ue)for(let Ge=0;Ge<4;Ge++)H(E,.59+Ge*.087,Ie+Z*(.02+.014*Ge),.462,.063,.032,Me,0,C,.15*Z);else H(E,.731,Ie+Z*.059,.482,.251,.044,10714198,0,C,.17*Z);Yt(E,F,.486,.555,.31)}function me(E,F,Z){H(E,.726,F,4.42,.084,1.51,13213291,0,C),H(E,.669,F,4.42-.11,.044,1.51-.104,7494199,0,C);for(let Ie of[-1.989,0,1.989])for(let Ge of[-.57,.57])H(E+Ie,.33,F+Ge,.083,.66,.078,7758675,0,B);H(E,1.029,F,4.42-.13,.47,.064,13024423),H(E,1.273,F,4.42-.116,.043,.092,10390899);for(let Ie of[-1.96,1.96])N(E+Ie,1.258,F,.023,.93,$,B),N(E+Ie,.798,F,.084,.04,$,B);H(E,1.718,F,4.174,.09,.253,10519646,0,B),H(E,1.67,F,4.123,.01,.22,16770723,0,O),Yt(E,F,4.42,1.51);for(let Ie=-1;Ie<=1;Ie++)for(let Ge of[-1,1]){let Ze=E+Ie*1.418,ct=F+Ge*1.166,gt=Ge>0?0:En;W(Ze,ct,Ge),Ie===0&&Ge===1&&Z%2===0?Ee(28+Z,Ze,ct,gt,!0):Ie!==0&&ye("sit","落座自习",Ze,ct+Ge*.76,1.076,gt,[Ze,ct,gt]),Ie===0&&Ge===1?ft(Ze,.77,F+.471):(je(Ze,.77,F+Ge*.405,.215,.293,.042,M(Tt)),x()>.61&&je(Ze+.23,.77,F+Ge*.394,.215,.292,.044,M(Tt)),H(Ze-.237,.779,F+Ge*.49,.015,.015,.174,$)),x()>.73&&it(Ze+.506,.77,F+Ge*.19,M([1787451,16447723,5848111,6594492])),H(Ze,1.01,F+Ge*.042,.142,.059,.013,ze)}}let Se=0;for(let E of[-9.7,-16,-22.3])for(let F of[-13.73,-6.93,.19,7.27])me(F,E,Se++);for(let E of[-26,-13.74,-6.95,.19,7.28,27.47])nt(E,-28.872,0,6,8,0,!0,!1);for(let E of[-10.2,-3.26,3.77])for(let F of[-12.82,-19.13,-25.44])un(E,F);for(let E of[8.93,15.57,22.25,28.99])for(let F of[13.27,19.79,26.32])nt(E,F,mn,5,6);for(let E of[-9.44,-17.2,-25.14])me(27.6,E,Se++);for(let E of[-7,-13,-19,-25,7,14,21,28])E!==-7&&H(-6.24,Lt-.031,E,24.84,.066,.113,ze,0,O),H(27.5,Lt-.031,E,10.86,.066,.113,ze,0,O);for(let E=-17.72;E<32;E+=2.72){H(E,Lt-.024,18.12,.078,.049,22.784,16776952,0,O),(E<10.56||E>22.11)&&H(E,Lt-.024,-16.79,.076,.049,25.32,16775660,0,O);for(let F of[12.4,22.78,27.35])N(E+.48,Lt-.069,F,.113,.138,se),N(E+.48,Lt-.144,F,.072,.025,16771783,O)}for(let E of[-14,-7,0,7,15,22,29])for(let F of[12.11,26.55])Sn(E,F);for(let E of[-14,-7,0,7,27])for(let F of[-8.1,-20.18])Sn(E,F);let De=R(new Gt({toneMapped:!1}),"天光 · 仅游戏");H(16.5,18.03,-17,11.32,.1,26.31,15858687,0,De);let qe=zs(1024,2048);qe.scale(1024/11,2048/26),wt(qe,0,0,11,26,"#403025");for(let E=0;E<55;E++)for(let F=-1;F<5;F++){let Z=.2*E,ue=F*5.2+E%3*1.7;wt(qe,Z+.003,ue,.193,5.189,M(["#87624d","#8b6453","#765139","#8f6a52","#7a5a49","#835f4b"]));for(let Me=0;Me<21;Me++){let Ie=Z+.007+x()*.178,Ge=ue+x()*5;qi(qe,Ie,Ge,Ie+.008,Ge+.15+x()*.81,.009,Me%3?"#52381a1c":"#f1e8bc1e")}ss(qe,Z+.043,ue+.068,.012,"#443528"),ss(qe,Z+.164,ue+.068,.012,"#443528")}function tt(E,F,Z,ue,Me){qe.save(),qe.translate(E-11,F+30),qe.scale(Z,ue);let Ie=qe.createRadialGradient(0,0,0,0,0,1);Ie.addColorStop(0,"rgba(27,19,14,"+Me+")"),Ie.addColorStop(.42,"rgba(27,19,14,"+Me*.6+")"),Ie.addColorStop(1,"rgba(17,12,8,0)"),wt(qe,-1,-1,2,2,Ie),qe.restore()}for(let E of[11.2,21.8])tt(E,-17,1.3,19,.69);let yt=new pt(new Tn(11,26),new Hn({map:Vs(qe),specular:3420980,shininess:39}));yt.rotation.x=-mn,yt.position.set(16.5,.016,-17),yt.name="书庭 · 木地板",u.add(yt);function bt(E,F,Z,ue,Me){let Ie=Math.cos(Z),Ge=Math.sin(Z),Ze=(gt,Et,Ft,sn,Ht,Ot,hi,fi=ge)=>H(E+Ie*gt+Ge*Ft,Et,F-Ge*gt+Ie*Ft,sn,Ht,Ot,hi,Z,fi),ct=(ue===10?11:26)/ue;for(let gt=0;gt<ue;gt++){let Et=(gt-(ue-1)/2)*ct;Me&&Math.abs(Et)<2.19||(Ze(Et,1.976,0,ct,3.932,.042,11916510,V),Ze(Et,.125,0,ct,.25,.177,be),Ze(Et,1.966,-ct*.012,.072,3.94,.165,$,B),Ze(Et,3.219,0,ct,.083,.13,$,B));for(let sn=0;sn<3;sn++){let Ht=4+sn*4.31;Ze(Et,Ht+.93,0,ct-.016,1.839,.174,se),Ze(Et,Ht+3.09,-.098,ct-.005,2.439,.037,M([5004900,6979720,6517627,5334643]),B),Ze(Et-ct/2,Ht+3.093,-.039,.055,2.461,.094,$,B),Ze(Et,Ht+3.763,-.039,ct,.061,.083,$,B),Ze(Et,Ht+4.309,.073,ct,.142,.35,14802648),Ze(Et,Ht+4.122,.031,ct-.021,.033,.032,16768932,O),(gt+2*sn)%6===0&&Ze(Et,Ht+3.974,-.055,.7,.046,.036,16772026,O)}Ze(Et,17.421,.018,ct-.016,.826,.227,ze)}if(Me)for(let gt of[-1,1])Ze(gt*2.284,1.947,.022,.177,3.893,.24,Ye,B),Ze(gt*2.993,1.913,.139,1.42,3.79,.04,13756397,V);Ze(0,3.857,0,ue*ct,.174,.39,z),Ze(0,17.877,0,ue*ct,.093,.57,Ce)}bt(11,-17,mn,20,!1),bt(22,-17,-mn,20,!1),bt(16.5,-30,0,10,!1),bt(16.5,-4,En,10,!0),oe(11,-17,.29,26),oe(22,-17,.29,26);for(let E of[12.648,20.352])oe(E,-4,3.296,.39);function ht(E,F,Z,ue){tt(E,F,1.641,2.388,.66),tt(E+.64,F-.3,2,1.89,Z?.58:.16);for(let Ze of[-.56,.56])for(let ct of[-.46,.46])tt(E+Ze,F+ct,.146,.171,.64);for(let Ze of[-1,1])for(let ct of[-.206,.206])for(let gt of[-.22,.22])tt(E+ct,F+Ze*.953+gt,.095,.14,.78);H(E,.743,F,1.33,.039,1.12,$,0,B);for(let Ze=0;Ze<9;Ze++)H(E,.773,F-.51+Ze*.127,1.388,.053,.121,10778451,0,C);for(let Ze of[-.55,.55])for(let ct of[-.451,.451])H(E+Ze,.378,F+ct,.047,.75,.047,$,0,B);if(Yt(E,F,1.386,1.148),W(E,F-.953,-1,!0),W(E,F+.953,1,!0),ye("sit","坐在书庭",E+ue*.848,F+.986,1.23,0,[E,F+.953,0]),je(E-.33,.804,F+.26,.221,.271,.031,3232586),it(E+.36,.804,F+.26,15197918),!Z)return;N(E,1.436,F,.035,2.89,10977621,C),N(E,.06,F,.294,.095,$,B);let Me=1.975,Ie=new ho(Me,.696,10,1,!0),Ge=16445915;_.add(Ie,E,2.626,F,1,1,1,j,Ge);for(let Ze=0;Ze<10;Ze++){let ct=Ze*To/10,gt=Math.sin(ct)*Me,Et=Math.cos(ct)*Me;ke([E,2.921,F],[E+gt,2.257,F+Et],.014,10651488,C),ke([E,2.24,F],[E+.49*gt,2.568,F+.49*Et],.011,8218696,C),H(E+Math.sin(ct+En/10)*Me*.951,2.215,F+Math.cos(ct+En/10)*Me*.951,1.224,.134,.012,Ge,ct+En/10,_)}N(E,2.994,F,.053,.105,12161382,C)}for(let E of[-1,1]){let F=16.5+E*3.13;ht(F,-8.03,E<0,-E),ht(F,-12.14,E>0,-E),ht(F,-17.19,E<0,-E),ht(F,-23.25,E>0,-E);for(let Z of[-6,-14.66,-20.23,-26.69]){let ue=16.5+E*4.45;H(ue,.377,Z,1.041,.684,1.705,6045993,0,C);for(let Me=0;Me<5;Me++)H(ue,.121+.128*Me,Z,1.086,.108,1.746,9068601,0,C);H(ue,.736,Z,1.08,.046,1.79,12820344,0,C),H(ue,.764,Z,.937,.026,1.623,4207137);for(let Me=0;Me<22;Me++){let Ie=x()*To,Ge=x()*.47,Ze=ue+Math.cos(Ie)*Ge,ct=Z+Math.sin(Ie)*Ge*1.48;for(let gt=-1;gt<=1;gt++)Fe.add(ie,Ze,.906,ct,.342,.48,1,le(Ie+gt*.5,.8*x(),gt*.6),M([9482585,5274945,5281091]));Me%2===0&&_.add(Q,Ze,1.18,ct,.061,.043,.059,j,M([15779278,16768225,16775927]))}(Z===-20.23||Z===-6&&E>0)&&Xe(ue-E*.18,Z,.912,.78),oe(ue,Z,1.08,1.79),tt(ue,Z,1.36,2,.88)}}let qt=[];for(let E=0;E<7;E++){let F=[11,4.92,-5-E*3.33];for(let Z=1;Z<=19;Z++){let ue=Z/19,Me=11+ue*11,Ie=4.92-1.52*Math.sin(ue*En),Ge=-5-E*3.33-ue*2.25;ke(F,[Me,Ie,Ge],.01,3223338),N(Me,Ie-.063,Ge,.018,.13,$),Ke(Me,Ie-.166,Ge,.047,16768903,O),qt.push(Me,Ie-.166,Ge),F=[Me,Ie,Ge]}}Ee(48,13.37,-9,En,!0),Ee(74,19.63,-13.093,En,!0),Ee(59,-28.92,4.93,mn),Ee(32,-21.41,18.75,-mn),Ee(96,6.68,18.42,-mn);for(let E of h)E.x>11&&E.x<22&&E.z<-4?tt(E.x,E.z,.93,1.18,.68):Pe(E.x,E.z,.727,.826,"#1f151088");H(16.5,2.04,-29.78,6.62,3.54,.26,11703150,0,C);for(let E=0;E<58;E++)H(13.28+E*.113,2.041,-29.58,.038,3.46,.135,7885108,0,C);H(16.5,1.882,-29.456,3.273,1.224,.125,3430732),G(16.5,1.88,-29.389,3.24,1.204,0,424,157,(E,F,Z)=>{wt(E,0,0,F,Z,"#355548"),fn(E,"书   庭",F/2,59,58,"#fffce6",500,"center","KaiTi,serif"),fn(E,"R  E  A  D  I  N  G      C  O  U  R  T",F/2,118,14,"#e8cd96",500,"center")}),oe(16.5,-29.72,6.64,.68);for(let E of[13.83,19.17])Ne(E,-28.81,1.594,0,ze);let Dt=new kr(16775405,1.78);Dt.position.set(-4,7.3,2.6),u.add(Dt);let Rn=new kr(14807039,.93);Rn.position.set(6,3,-5),u.add(Rn),we(-25.9,6.83,-9.46,16768953,37,14.74),we(-29,5.75,3.1,16317951,64,19.84),we(-9,3.21,10,16768935,22,10);let mr=we(15.47,5.03,-12.6,16767915,43,18.51),ii=zs(96,96),Qi=ii.createRadialGradient(48,48,0,48,48,48);Qi.addColorStop(0,"#fffffaff"),Qi.addColorStop(.1,"#ffffecca"),Qi.addColorStop(.27,"#ffcc7047"),Qi.addColorStop(.63,"#ffb04712"),Qi.addColorStop(1,"#ffaf4400"),wt(ii,0,0,96,96,Qi);let dn=new Wt;dn.setAttribute("position",new St(qt,3));let ri=new Is({map:Vs(ii),size:1.1,toneMapped:!1,transparent:!0,depthWrite:!1,blending:ns}),si=new Qr(dn,ri);si.name="庭院灯晕 · 仅游戏",si.userData.hallPreview=!0,si.renderOrder=3,u.add(si),A.push(dn,ri,ri.map);let Jn={value:1};function kn(E){E.uniforms.xxDay=Jn,E.vertexShader=`varying vec3 xxRoomPos;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
xxRoomPos=position;`),E.fragmentShader=`varying vec3 xxRoomPos; uniform float xxDay;
`+E.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 p=xxRoomPos;
      float high=1.0 - smoothstep(-20.5,-19.9,p.x);
      float terrace=step(10.7,p.x)*step(p.x,22.3)*step(p.z,-3.85);
      float ceiling=mix(3.95,8.6,high);
      float edge=min(32.98-abs(p.x),29.89-abs(p.z));
      float threshold=smoothstep(.02,.64,p.y);
      float head=smoothstep(.0,.91,abs(p.y-ceiling));
      float shade=(.61+.39*threshold)*(.74+.26*smoothstep(.0,.93,edge));
      float gallery=1.-.14*(1.-head)*(1.-step(ceiling-.06,p.y));
      float band=abs(fract((p.x+31.25)/1.9+.5)-.5);
      float bright=mix(.16,.87,high)*(1.-smoothstep(.0,.24,band));
      float bounce=step(ceiling-.06,p.y)*step(p.y,ceiling+.14)*(.31+bright);
      float grad=sin(p.z*.93)*.038+sin(p.x*1.11)*.041;
      outgoingLight*=shade*gallery*(.92+grad+bounce);
      outgoingLight*=mix(vec3(1.),vec3(1.04,1.012,.96),1.-high);
      outgoingLight*=mix(vec3(1.),mix(vec3(.66,.47,.31),vec3(.091,.15,.3),smoothstep(1.,9.,p.y)),terrace*(1.-xxDay));
      #include <opaque_fragment>
    `)}ge.material.onBeforeCompile=kn,b.material.onBeforeCompile=kn,C.material.onBeforeCompile=kn,B.material.onBeforeCompile=kn,_.material.onBeforeCompile=kn;for(let E of v)E.flush(u);let Vr=new kt;Vr.name="地坪反射 · 仅游戏",Vr.scale.y=-1,Vr.userData.hallPreview=!0;let Gr=[ge,O,Qe,b,C,xt,rt,_,B,Fe];for(let E of u.children){if(!E.isMesh||((E.material===ut||E.material===De.material)&&(E.userData.hallPreview=!0),!Gr.some(ue=>ue.material===E.material)&&E.name!=="室内标识"))continue;let F=new Gt({map:E.material.map,vertexColors:!0,toneMapped:!1,side:E.material.side,alphaTest:E.material.alphaTest});E.material===ut&&(F.color=ut.color),E.material===ge.material&&F.color.setRGB(.55,.56,.57);let Z=new pt(E.geometry,F);Z.name="反射 · "+E.name,Vr.add(Z)}u.add(Vr);let Dd=new Hn({map:Vs(te),specular:3420979,shininess:60,opacity:.798,transparent:!0,depthWrite:!1});Dd.color.setRGB(.854,.854,.854);let Na=new pt(new Tn(66,60),Dd);Na.rotation.x=-mn,Na.name="水磨石 · 通体地砖",Na.renderOrder=-2,Na.userData.hallFloor=!0,u.add(Na);let Ud={light:-1};S.push(E=>{let F=Lv(Math.min(E-5.55,19.76-E)*.75,0,1);Math.abs(F-Ud.light)<.003||(Ud.light=F,Jn.value=F,mr.intensity=25+27*F,ri.opacity=1-.69*F,yt.material.color.setRGB(.49+.51*F,.36+.64*F,.31+.69*F),Dt.intensity=1.39+.39*F,Rn.intensity=.59+.34*F,ut.color.setRGB(.029+1.21*F,.047+1.208*F,.099+1.179*F),De.material.color.setRGB(.012+1.11*F,.037+1.1*F,.118+1.07*F))});let Go=new Set(A);u.traverse(E=>{E.isMesh&&(Go.add(E.geometry),Go.add(E.material),E.material.map&&Go.add(E.material.map))});for(let E of v)Go.has(E.material)||(E.material.map&&E.material.map.dispose(),E.material.dispose());function kd(E=0,F=0,Z=15){for(let ue of S)ue(Z);for(let ue of w)ue(E,F)}function E1(){u.removeFromParent();for(let E of Go)E.dispose();Go.clear()}return kd(),{group:u,spawn:p,bounds:d,boxes:g,spots:y,people:h,targets:m,update:kd,dispose:E1,cameraCeiling:(E,F)=>E<-22.5?8.2:E>13&&E<20&&F<-6?8:3.68}}var id={stone:"石材",concrete:"混凝土",asphalt:"沥青路面",brick:"砌筑砖",soil:"泥土",wood:"木材",metal:"金属",glass:"玻璃",ceramic:"陶瓷",water:"水面",grass:"草地",plant:"绿植",plastic:"塑料",fabric:"织物",paper:"纸张",light:"灯具",rubber:"橡胶",paint:"涂装面",target:"运动靶"},j0=["","grass","water","asphalt","stone","glass","light","brick","concrete","grass","wood","paint"],Q0={XX_stone_pale:["stone","浅色石材"],XX_glass_dark:["glass","深色玻璃"],XX_metal_aluminium:["metal","铝合金"],XX_metal_alu:["metal","铝合金"],XX_metal_nickel:["metal","镍色金属"],XX_metal_silver:["metal","银色金属"],XX_metal_gold:["metal","金色金属"],XX_wood_cedar:["wood","杉木"],XX_glass_frost:["glass","磨砂玻璃"],XX_glass_ice:["glass","浅色玻璃"],XX_glass_mirror:["glass","镜面玻璃"],XX_glass_blue:["glass","蓝色玻璃"],XX_glass_pane:["glass","平板玻璃"],XX_stone_slate:["stone","板岩"],XX_stone_base:["stone","基座石"],XX_stone_step:["stone","石阶"],XX_stone_buff:["stone","米黄石材"],XX_stone_grey:["stone","灰色石材"],XX_concrete_joint:["concrete","混凝土接缝"],XX_paint_verm:["paint","朱红漆"],XX_paint_jade:["paint","青绿漆"],XX_paint_indigo:["paint","靛蓝漆"],XX_paint_label:["paint","印刷标识"],XX_plant_leaves:["plant","枝叶"],XX_light_led:["light","发光二极管"],XX_light_night:["light","夜景照明"],asphalt:["asphalt"],bank:["stone","驳岸石"],bark:["wood","树皮"],brick:["brick"],concrete:["concrete"],grass:["grass"],d_grass:["grass","草坡"],park:["grass"],greenroof:["grass","屋顶绿化"],meadow:["grass","草甸"],hedge:["plant","绿篱"],forest:["plant","林木"],gravel:["stone","砾石"],marble:["stone","大理石"],mud:["soil"],water:["water"],wood:["wood"],metal:["metal"],rail:["metal","金属栏杆"],tin:["metal","金属板"],steel:["metal","钢材"],d_zinc:["metal","锌板"],tile:["ceramic","面砖"],stone:["stone"],mark:["paint","路面标线"],yellow:["paint","道路标线"],walk:["stone","步道铺装"],paving:["stone","铺路石"],plaza:["stone","广场铺装"],cs_buff:["stone","浅色饰面石"],cs_weathered:["concrete","风化墙面"],cs_red:["brick","红砖"],ln_porcelain:["ceramic","瓷砖"],ln_library_stone:["stone","石材饰面"],ln_ochre:["paint","赭色涂层"],wall:["concrete","墙体"],ivory:["stone","浅色石材"],trim:["stone","装饰线脚"],roof:["concrete","屋面"],white:["metal","白色涂层金属"],dark:["paint","深色饰面"],cs_net:["fabric","围网"],clear_dining:["glass","玻璃幕墙"],clear_stair:["glass","楼梯间玻璃"],auto_glass:["glass","车窗玻璃"],river_granite:["stone","花岗岩"],river_seat:["stone","石凳"],river_coping:["stone","压顶石"],river_rubber:["rubber","塑胶跑道"],river_gilt:["metal","鎏金饰面"],river_pier:["concrete","桥墩"],river_tiles:["ceramic","陶瓦"],river_blue:["paint","蓝色彩绘"],river_red:["paint","朱红漆"],river_paint:["paint","涂装面"],river_oxide:["paint","氧化铁红漆"],river_stone:["stone","石料"],river_wood:["wood","木构件"],石缝木色:["wood","木饰面"],餐桌:["wood","餐桌面"],软椅:["fabric","坐垫"],瓷缝:["ceramic","瓷砖接缝"],金墨:["paint","金色题字"],分区黄管:["metal","黄漆管道"],止步带:["rubber","止步带"],"基坑 · 红壤与石屑":["soil","红壤与石屑"],砖红织物:["fabric","砖红织物"],"书庭 · 木地板":["wood","木地板"],建筑与家具:["paint","室内饰面"],室内标识:["paint","印刷标识"],柔光与灯槽:["light","灯槽"],白石幕墙:["stone","白石幕墙"],"水磨石 · 通体地砖":["stone","水磨石地砖"]},Nv=[[/灯|^glow_|^lit_/i,"light","照明灯具"],[/glass|window|mirr|玻|釉背板/i,"glass","建筑玻璃"],[/花岗石|花岗岩/,"stone","花岗岩"],[/白砂石/,"stone","白砂石"],[/石|磨光/,"stone","石材饰面"],[/timber|木/i,"wood","木饰面"],[/brick|砖/i,"brick","墙砖"],[/黄铜/,"metal","黄铜"],[/铝/,"metal","铝合金"],[/钢|锌|金属|车架|支架/,"metal","金属构件"],[/leaf_|绿植|枝叶|^hill/i,"plant","植物"],[/混凝土/,"concrete"],[/藏书|纸张/,"paper","书刊"],[/密目网|帘|织物|布/,"fabric"],[/红壤/,"soil","红壤"],[/瓦|瓷/,"ceramic"],[/^#|^东门|shadow/,"paint","装饰面"]];function Fv(n,e,t,i,r){let s=n.userData;if(s.parkTree)return!e.alphaTest&&r.r>r.g*1.2&&r.g>r.b*1.12&&r.r<.32?["wood","树干"]:["plant","枝叶"];if(s.lane||s.hit||/^运动靶 \d/.test(n.name))return["target","运动靶"];let o=(t||e.name||n.name||"").replace(/\.\d{3}$/,""),a=s.surfaceType||e.userData?.surfaceType||o.match(/^XX_([a-z]+)(?:_|$)/)?.[1];if(Object.hasOwn(Q0,o))return Q0[o];if(a&&Object.hasOwn(id,a))return[a];if(o==="软装与绿植")return r.g>r.r*1.04&&r.g>r.b*1.1?["plant","绿植"]:["fabric","软装织物"];if(o.startsWith("地坪")){let c=n.parent?.name||"";return c.includes("靶场")?["rubber","橡胶地坪"]:c.includes("咖啡")?["wood","木地板"]:["ceramic","地砖"]}for(let[c,l,f]of Nv)if(c.test(o))return[l,f];return Object.hasOwn(id,o)?[o]:j0[i]?[j0[i]]:e.isMeshPhysicalMaterial&&e.transmission>0?["glass"]:e.metalness>.46?["metal"]:e.isMeshBasicMaterial&&e.toneMapped===!1?["light"]:["concrete","建筑表面"]}var Gs=192,em=new WeakMap,tm=new WeakMap;function Bv(n){let e=n.attributes.position,t=n.index,i=t?t.count:e.count;if(i<=Gs*2||e.isInterleavedBufferAttribute||e.normalized)return null;let r=em.get(n);if(r&&r.version===e.version&&r.indices===t?.version)return r.boxes;let s=e.array,o=t?.array,a=new Float32Array(Math.ceil(i/Gs)*6);for(let c=0,l=0;c<i;c+=Gs,l+=6){let f=1/0,u=f,p=f,d=-f,g=d,y=d;for(let h=c,m=Math.min(i,c+Gs);h<m;h++){let S=(o?o[h]:h)*3,w=s[S],x=s[S+1],M=s[S+2];w<f&&(f=w),w>d&&(d=w),x<u&&(u=x),x>g&&(g=x),M<p&&(p=M),M>y&&(y=M)}a[l]=f,a[l+1]=u,a[l+2]=p,a[l+3]=d,a[l+4]=g,a[l+5]=y}return em.set(n,{version:e.version,indices:t?.version,boxes:a}),a}var th=new dt,nh=new st,Eo=new st;function Ov(n){let e=n.image;if(!e?.width||!e?.height)return null;let t=tm.get(n);if(t&&t.version===n.version)return t.pixels;let i=null;if(e.data?.length===e.width*e.height*4&&e.data.BYTES_PER_ELEMENT===1)i=e;else if(typeof document<"u"&&!e.data)try{let r=document.createElement("canvas"),s=Math.min(1,768/Math.max(e.width,e.height));r.width=Math.max(1,Math.round(e.width*s)),r.height=Math.max(1,Math.round(e.height*s));let o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(e,0,0,r.width,r.height),i=o.getImageData(0,0,r.width,r.height)}catch{}return tm.set(n,{version:n.version,pixels:i}),i}function Ll(n,e,t,i,r,s){return n.getComponent(e,s)*r.x+n.getComponent(t,s)*r.y+n.getComponent(i,s)*r.z}function zv(n,e,t,i,r,s,o,a){let c=e.attributes;if(c.tint){let f=c.tint,u=f.normalized||f.array.BYTES_PER_ELEMENT>1?1:1/255;Eo.setRGB((u*f.getX(t))**2,(u*f.getY(t))**2,(u*f.getZ(t))**2)}else n.color?Eo.copy(n.color):Eo.setRGB(1,1,1),n.vertexColors&&c.color&&Eo.multiply(nh.setRGB(Ll(c.color,t,i,r,s,0),Ll(c.color,t,i,r,s,1),Ll(c.color,t,i,r,s,2))),o&&o.instanceColor&&(o.getColorAt(a,nh),Eo.multiply(nh));let l=n.map;if(l&&c.uv){let f=Ov(l);if(f){th.set(Ll(c.uv,t,i,r,s,0),Ll(c.uv,t,i,r,s,1)),l.matrixAutoUpdate&&l.updateMatrix(),l.transformUv(th);let u=cn.clamp(Math.floor(th.x*f.width),0,f.width-1),p=cn.clamp(Math.floor(th.y*f.height),0,f.height-1),d=(u+p*f.width)*4,g=f.data,y=g[d+3]/255*n.opacity;if(y<n.alphaTest||n.transparent&&y<.015)return!1;Eo.multiply(nh.setRGB(g[d]/255,g[d+1]/255,g[d+2]/255,l.colorSpace||Kr))}}return!0}var Qn=new es,Vv=new dt,Sa=new oi,_a=new Ei,Gv=new At,nd=new At,wa=new At,Ao=new At,nm=new Ct,ih=new X,rh=new X,Dl=new X,ba=new X,Ma=new X,im=new X,os=new jr,Hv=/反射 ·|远景 ·|仅游戏|人群|行人|前景道具|短时光效|回收壳|粒子|(?:^|[ _])(?:hud|npc|actor|avatar|particle|proxy|skybox|player)(?:[ _]|$)/i;function Wv(n){let e=n.userData;return!n.visible||n.isSkinnedMesh||e.noTrace||e.hallPreview||e.shotPose||e.eyeHeight||e.isNPC||e.hud||e.particle||Hv.test(n.name)}function rm(n){return!n||!n.visible||n.opacity<=0||!n.colorWrite||n.blending===ns}function sm(n,e){if(!Wv(n)){if(n.isMesh&&n.layers.test(Qn.layers)&&n.geometry?.attributes.position){let t=n.geometry;if(n.isInstancedMesh){t.boundingSphere||t.computeBoundingSphere();let i=1.064*Math.abs(n.userData.parkMotion?.wind||0);for(let r=0;r<n.count;r++)if(n.getMatrixAt(r,wa),Ao.multiplyMatrices(n.matrixWorld,wa),_a.copy(t.boundingSphere),_a.radius+=i,_a.applyMatrix4(Ao),Qn.ray.intersectsSphere(_a)){let s=Qn.ray.origin.distanceTo(_a.center)-_a.radius;s<=Qn.far&&e.push({o:n,i:r,d:s})}}else{t.boundingBox||t.computeBoundingBox();let i=n.matrixWorld.equals(Gv)?t.boundingBox:Sa.copy(t.boundingBox).applyMatrix4(n.matrixWorld),r=i.containsPoint(Qn.ray.origin)?0:Qn.ray.intersectBox(i,rh)?rh.distanceTo(Qn.ray.origin):1/0;Number.isFinite(r)&&r<=Qn.far&&e.push({o:n,i:-1,d:r})}}if(!n.userData.hit)for(let t of n.children)sm(t,e)}}function Xv(n,e){let{o:t,i}=n,r=t.geometry,s=r.attributes.position,o=r.index;if(!Array.isArray(t.material)&&rm(t.material))return;i>=0?(t.getMatrixAt(i,wa),Ao.multiplyMatrices(t.matrixWorld,wa)):Ao.copy(t.matrixWorld),nd.copy(Ao).invert(),os.origin.copy(Qn.ray.origin).applyMatrix4(nd),os.direction.copy(Qn.ray.direction).applyMatrix3(nm.setFromMatrix4(nd));let a=os.direction.length();if(!a)return;os.direction.multiplyScalar(1/a);let c=Bv(r),l=o?o.count:s.count,f=Qn.near*a,u=Math.max(0,r.drawRange.start),p=Math.min(l,u+r.drawRange.count),d=e.depth*a,g=t.userData.parkMotion,y=g?.wind||0,h=y?2.4*g.time+wa.elements[14]:0,m=y?.36*Math.sin(1.78*g.time+wa.elements[12]):0;function S(x){let M=y*cn.smoothstep(x.y,.24,1);x.x+=M*Math.sin(h+2.9*x.y),x.z+=M*m}function w(x,M,v){if(rm(v))return;let A=v.side===Wn,R=v.side!==bn;for(let b=x-x%Gs;b<M;b+=Gs){if(c){let _=b*6/Gs;if(Sa.min.fromArray(c,_),Sa.max.fromArray(c,_+3),y&&Sa.expandByScalar(Math.abs(y)),!Sa.containsPoint(os.origin)&&(!os.intersectBox(Sa,rh)||rh.distanceToSquared(os.origin)>d*d))continue}for(let _=Math.max(x,b),C=Math.min(M,b+Gs);_+2<C;_+=3){let B=o?o.getX(_):_,V=o?o.getX(_+1):_+1,O=o?o.getX(_+2):_+2;if(Dl.fromBufferAttribute(s,B),ba.fromBufferAttribute(s,V),Ma.fromBufferAttribute(s,O),y&&(S(Dl),S(ba),S(Ma)),!os.intersectTriangle(Dl,A?Ma:ba,A?ba:Ma,R,ih))continue;let Y=ih.distanceTo(os.origin);if(Y<f||Y>d)continue;let T=r.userData.materialNames?.[r.userData.materialIds?.[Math.floor(_/3)]];if(T==="雨 · 斜向雨幕"||T==="雪 · 随风飘落"||!vr.getBarycoord(ih,Dl,ba,Ma,im)||!zv(v,r,B,V,O,im,i>=0?t:null,i))continue;d=Y,e.depth=Y/a,e.point.copy(ih).applyMatrix4(Ao),vr.getNormal(Dl,ba,Ma,e.normal).applyNormalMatrix(nm.getNormalMatrix(Ao)),e.normal.dot(Qn.ray.direction)>0&&e.normal.negate(),e.source=T;let k=r.attributes.tint;e.tag=k?Math.round(k.getW(B)*(k.normalized?255:1)):0,e.material=v,e.mesh=t,e.color.copy(Eo)}}}if(Array.isArray(t.material))for(let x of r.groups)w(Math.max(u,x.start),Math.min(p,x.start+x.count),t.material[x.materialIndex]);else w(u,p,t.material)}function om(n,e,t){if(!n||!e)return null;n.updateWorldMatrix(!0,!1),e.updateWorldMatrix(!0,!0),Qn.layers.mask=n.layers.mask,Qn.near=Math.max(.001,n.near||0),Qn.far=n.far||1/0,Qn.setFromCamera(Vv,n);let i=[];sm(e,i),i.sort((l,f)=>l.d-f.d);let r={point:new X,normal:new X,depth:Qn.far,color:new st};for(let l of i){if(l.d>r.depth)break;Xv(l,r)}if(!r.mesh)return null;let[s,o]=Fv(r.mesh,r.material,r.source,r.tag,r.color),{point:a,normal:c}=r;return{point:a,normal:c,distance:a.distanceTo(t||Qn.ray.origin),type:s,label:o||id[s],color:"#"+r.color.getHexString()}}function am(n,e,t){let{shell:i,windows:r,door:s,strip:o,wallClock:a,plant:c,box:l,post:f,rod:u,ring:p,panel:d,fill:g,text:y,line:h,disk:m,spot:S,person:w,block:x,shadow:M,laptop:v,tumbler:A,wood:R,shine:b,glow:_,volume:C}=e,{s:B,dialog:V,play:O,save:Y,toast:T}=t,[k,U,Q]={art:["模型工作室","ARCHITECTURE   /   STUDIO",7029040],math:["数学建模工坊","MATHEMATICAL MODELLING",1395016],physics:["光学实验室","OPTICS   /   LIGHT & COLOUR",1980500],study:["静读室","STUDY HALL",6508865],studio:["排练室","REHEARSAL   /   玉带草地音乐会",4533819],gallery:["四季来信","CAMPUS PHOTO EXHIBITION",2506318]}[n],ie=2635585,Te=13805433,fe=11187895,j=15328731,ae=16186098,K=n==="studio",he=n==="gallery",le=n==="study",H=(we,ye)=>({label:we,run:ye});function de(we,ye){let Ee="club."+we,oe=!B.flags[Ee];B.flags[Ee]=!0,oe&&(B.coins+=20),Y(),O("scan"),T(ye+(oe?"　+20 校园币":"　·　已完成"))}let N=(we,ye,Ee,oe,Ae=1.86)=>Object.assign(S("event",we,ye,Ee,Ae),{run:oe});i(K?11439224:he?14802385:j,16119023,ie),r(j,ie,5,.91,3.5,.54),s(Te,ie);for(let we=-2;we<3;we++)for(let ye=-1;ye<2;ye++)o(4*ye,we*2.7,3.72,2.84,.16,ie,K||le?16769196:15925240);a(6.2,2.9,-7.21,0,.37),c(-5.93,-6.07,1.4),c(5.9,6.15,1.25);for(let we of[-1,1]){for(let ye=0;ye<19;ye++)l(we*(4.24+ye*.14),2.04,-7.4,.091,4.04,.132,Te,0,R);l(we*5.4,2.93,-7.26,.5,.83,.32,ie);for(let ye of[2.78,3.12])p(we*5.4,ye,-7.085,.102,fe,b,0,Math.PI/2)}l(0,2.27,-7.43,8.13,3.02,.14,ie),d(0,2.27,-7.335,7.98,2.87,0,1530,550,(we,ye,Ee)=>{g(we,0,0,ye,Ee,"#"+Q.toString(16));for(let oe=0;oe<50;oe++)h(we,30*oe,0,30*oe,Ee,1,"#ffffff0e"),h(we,0,30*oe,ye,30*oe,1,"#ffffff0e");if(y(we,U,62,88,32,"#a3e4d8"),y(we,k,57,212,87,"#fff8e4"),y(we,{art:"为湖边的小亭挑一款屋面。",physics:"改变入射角，观察光路。",math:"寻找环线上的最短路。",study:"慢一点，读完这一页。",studio:"记住旋律，接上最后一小节。",gallery:"同一条河，四种不同的天气。"}[n],62,330,37,"#eff5f1",400),y(we,"CENTRAL SOUTH UNIVERSITY     /     "+B.nearest.name,62,481,24,"#f1ce9d"),n==="physics")we.beginPath(),we.moveTo(1080,80),we.lineTo(895,430),we.lineTo(1265,430),we.closePath(),we.lineWidth=4,we.strokeStyle="#c9f8ff",we.stroke(),h(we,728,325,979,271,7,"white"),["#fa7658","#ffb15a","#fff183","#59ebab","#83cbff","#bb8fed"].forEach((oe,Ae)=>{h(we,979,271,1173,255+Ae*8,5,oe),h(we,1173,255+Ae*8,1472,291+Ae*33,7,oe)});else if(K){for(let oe=0;oe<5;oe++)h(we,869,202+oe*28,1450,202+oe*28,2,"#edd4b2");[4,3,2,4,1,3].forEach((oe,Ae)=>{let pe=910+Ae*98,Je=202+oe*28;m(we,pe,Je,14,"#ffd38d"),h(we,pe+13,Je,pe+13,Je-106,4,"#ffd38d")})}else if(n==="math"){let oe=[[894,289],[1165,109],[1190,412],[1435,260]];for(let[Ae,pe,Je]of[[0,1,3],[0,2,8],[1,2,2],[1,3,9],[2,3,4]]){let[lt,Mt]=oe[Ae],[G,L]=oe[pe];h(we,lt,Mt,G,L,4,"#acceca"),y(we,Je,(lt+G)/2+13,(Mt+L)/2-8,35,"#f3c992")}oe.forEach(([Ae,pe],Je)=>{m(we,Ae,pe,35,"#b9e6cb"),y(we,"ABCD"[Je],Ae-14,pe+12,36,"#144646")})}else for(let oe=0;oe<32;oe++){let Ae=58+Math.sin(oe*17)*43+Math.sin(oe*.18)*57;g(we,865+oe*18,340-Ae,14,Ae,"#c3e8de"),g(we,865+oe*18,349,14,Ae*.47,"#81a4ad")}});function Ke(we,ye,Ee,oe,Ae=Te){l(we,.766,ye,Ee,.073,oe,Ae,0,R),x(we,ye,Ee,oe);for(let pe of[-1,1])for(let Je of[-1,1])l(we+pe*(Ee*.5-.14),.38,ye+Je*(oe*.5-.12),.068,.76,.068,ie);M(we,ye,Ee+.42,oe+.31,.36)}function ke(we,ye){l(we,.449,ye,.51,.07,.48,ie),l(we,.71,ye+.223,.5,.48,.053,Q,0,R);for(let Ee of[-1,1])for(let oe of[-1,1])l(we+Ee*.187,.213,ye+oe*.176,.037,.43,.037,fe,0,b);x(we,ye,.46,.46),M(we,ye,.69,.66)}function q(we,ye,Ee,oe,Ae){V(we,ye,Ee.map((pe,Je)=>H(pe,()=>Je===oe?de(n,Ae):V("再试一次",n==="physics"?"角度以镜面的法线为基准，两侧对称。":"沿线相加。经过更多节点，也可能比直达更快。",[H("继续",()=>q(we,ye,Ee,oe,Ae)),H("回到室内")]))))}if(n==="art"){Ke(0,.69,4.21,2.96),l(0,.83,.69,4,.061,2.76,ae),l(0,.87,.69,3.79,.029,2.54,8697532);for(let Ae=0;Ae<3;Ae++)l(0,.91+Ae*.064,.69,1.68-.12*Ae,.084,1.42-.12*Ae,15126428);for(let Ae=0;Ae<6;Ae++){let pe=Ae*Math.PI/3;f(.57*Math.sin(pe),1.382,.69+.57*Math.cos(pe),.033,.68,9124645)}let we=[["青瓦",3425876],["朱漆",10830125],["鎏金",15117635]],ye=new kt,Ee=new Hn({color:we[B.flags.roof||0][1],shininess:48});for(let Ae=0;Ae<8;Ae++){let pe=new pt(new wn(.89*(7-Ae)/8,.93*(8-Ae)/8,.083,6),Ee);pe.position.y=1.718+.026*Ae+.005*Ae*Ae,ye.add(pe)}ye.position.z=.69,e.group.add(ye);for(let Ae=0;Ae<16;Ae++){let pe=Ae*2.399,Je=Math.cos(pe)*1.43,lt=.69+Math.sin(pe)*.93;lt>1.52||(f(Je,1,lt,.018,.27,Te),f(Je,1.21,lt,.093+.016*Math.sin(Ae),.27,6719333))}for(let Ae of[-1,1]){Ke(4.61*Ae,-3,2.66,1.58,j),v(4.61*Ae,.803,-3),ke(4.61*Ae,-1.85),c(5.58*Ae,3.96,1.03);for(let pe=0;pe<6;pe++)l(4.61*Ae-.85,.82+pe*.038,-3,.53,.036,.38,pe%2?j:Te,pe*.08);for(let pe=0;pe<4;pe++){let Je=Ae*(1.1+pe*.84);l(Je,.098,-5.41,.73,.187,1.13,ae),l(Je,.234,-5.41,.59,.096,.76,Te);for(let lt=0;lt<3+pe;lt++)l(Je,.36+lt*.166,-5.41,.54,.158,.58,ae,lt*(pe+1)*.118)}}w(1,-4.61,-1.85,0,!0),N("改造湖心亭 · 选材",0,3.19,()=>V("玉带河 · 湖心亭","选一种屋面，看它在自然光下的颜色。当前作品会保存在本机。",we.map(([Ae,pe],Je)=>H(Ae,()=>{B.flags.roof=Je,Ee.color.setHex(pe),de("art","试作完成 · "+Ae)}))),2.42),N("阅读设计手册",0,-4.52,()=>V("纸上造楼","用同样的一叠方形卡片，逐层转过不同的角度。试着从侧面看这四座白模，哪一座的轮廓最接近螺旋线？",[H("到另一侧看看")]))}else if(K){let we=function(){let ye=[[0,2,4,2],[4,2,0,2],[2,0,2,4]],Ee=ye[Math.floor(Math.random()*3)];function oe(){Ee.forEach((pe,Je)=>setTimeout(()=>O("note",{index:pe}),350*Je)),V("草地音乐会 · 合奏","听四个音，弹回同一句旋律。低音是 1，中音是 3，高音是 5。",[H("听一遍示范音阶",()=>{[0,2,4].forEach((pe,Je)=>setTimeout(()=>O("note",{index:pe}),300*Je)),V("示范音阶","低、中、高分别对应 1、3、5。准备好之后，再听一次要弹的旋律。",[H("重听旋律",oe),H("开始弹奏",()=>Ae(0,[]))])}),H("开始弹奏",()=>Ae(0,[])),H("重听",oe)])}function Ae(pe,Je){V("合奏　"+(pe+1)+" / 4","琴键　"+Je.concat(Array(4-pe).fill("—")).join("   "),[0,2,4].map((lt,Mt)=>H(["1　低音","3　中音","5　高音"][Mt],()=>{O("note",{index:lt});let G=Je.concat(lt+1);if(pe<3)return Ae(pe+1,G);G.every((L,te)=>L===Ee[te]+1)?de("studio","排练成功 · 情人坡解锁安可曲"):V("错过了半拍","原曲　"+Ee.map(L=>L+1).join("   ")+`
演奏　`+G.join("   "),[H("再来一次",oe),H("稍后再试")])})))}oe()};Ke(0,-3.41,3.38,.85,ie),l(0,.858,-3.42,3.2,.15,.78,1645340);for(let ye=0;ye<36;ye++){let Ee=-1.493+ye*.0855;l(Ee,.958,-3.31,.081,.052,.52,ae),![2,6].includes(ye%7)&&ye<35&&l(Ee+.043,.999,-3.397,.048,.062,.339,1644825)}for(let ye of[-1,1]){for(let Ee=0;Ee<3;Ee++){let oe=ye*(2.92+Ee*.78),Ae=-.44+Ee*.46;f(oe,.57,Ae,.024,1.14,ie),f(oe,.036,Ae,.24,.062,ie),l(oe,1.26,Ae,.62,.37,.044,ie,0,void 0,-.37),l(oe,1.27,Ae+.025,.49,.3,.015,j,0,void 0,-.37),ke(oe,Ae+.88)}for(let Ee=0;Ee<7;Ee++)l(6.93,2,-6+Ee*1.84,.1,2.99,1.61,Ee%2?7423035:8475719,0,R)}w(1,-2.92,.44,0,!0),w(2,3.7,.9,0,!0),N("弹奏 · 草地音乐会",0,-2.24,we,2.65),N("打开乐谱",0,4.75,()=>V("缺一名键盘手","我们要去情人坡演出。到电子琴前试弹四个音，演奏成功就能在坡上听到安可曲。",[H("去试试")]))}else if(he){let we=[["朝雾","有人等一班早车，有人在等第一束光。",11324103],["午后","连廊下的风，把笔记翻到了下一章。",6270426],["晚霞","桥上的人停下来，水面也跟着静了。",15832672],["夜雨","最后一间亮灯的教室，倒映在路面上。",3359592]];for(let ye=0;ye<4;ye++){let Je=function(lt){return(1+Math.sin(lt*474.42))*.5},[Ee,oe,Ae]=we[ye],pe=4.92-ye*3.37;l(3.86,1.7,pe,.38,3.4,2.94,ie),x(3.86,pe,.38,2.94),d(3.652,1.96,pe,2.59,1.66,-Math.PI/2,804,510,(lt,Mt,G)=>{let L=lt.createLinearGradient(0,0,0,G);L.addColorStop(0,"#"+Ae.toString(16)),L.addColorStop(.6,ye===3?"#566787":"#ffe2bf"),L.addColorStop(.61,"#718c91"),L.addColorStop(1,"#273948"),g(lt,0,0,Mt,G,L),m(lt,178+ye*134,152+ye*29,42,"#fff1cb");for(let te=0;te<17;te++){let Re=Je(te*ye+3+te)*65+12;g(lt,te*50,303-Re,47,Re,"#243841"),g(lt,te*50,315,43,Re*.86,"#415563")}for(let te=0;te<155;te++)g(lt,Je(te*.546)*Mt,315+Je(te)*189,83,2,"#ffefcc44");y(lt,Ee,40,69,44,"white")}),N("赏画 · "+Ee,2.32,pe,()=>{B.flags["gallery"+ye]=!0,Y();let lt=we.filter((Mt,G)=>B.flags["gallery"+G]).length;V(Ee+"　"+lt+" / 4",oe,[H(lt===4?"集齐四季明信片":"收好明信片",()=>{lt===4&&de(n,"四季来信")})])},1.57),ye%2&&(l(-2.32,.25,pe,1.33,.5,2.91,Te,0,R),x(-2.32,pe,1.33,2.91),S("sit","坐下赏画",-1.1,pe,1.19,0,[-1.95,pe,-Math.PI/2]))}w(1,2,-4,-Math.PI/2)}else{for(let we=0;we<3;we++)for(let ye of[-1,1]){let Ee=ye*3.26,oe=3.5-we*3.63;Ke(Ee,oe,4,1.39,n==="physics"?12111051:Te);for(let Ae of[-1,1])ke(Ee+Ae*.91,oe+1.13);if(we===1&&w(1,Ee+.91,oe+1.13,0,!0),n==="physics"){l(Ee,.834,oe,3.62,.056,.39,ie);for(let Ae=0;Ae<4;Ae++){let pe=Ee-1.38+Ae*.94;f(pe,1.086,oe,.03,.44,fe,b),l(pe,.904,oe,.266,.103,.356,fe),Ae===0?l(pe,1.342,oe,.39,.18,.23,11949623):Ae===3?l(pe,1.33,oe,.043,.65,.61,ae):p(pe,1.34,oe,.213,ie,b,Math.PI/2)}l(Ee,1.34,oe,2.91,.011,.011,16734283,0,_)}else{v(Ee+.91,.803,oe+.12),A(Ee+.45,.803,oe-.18,6001278);for(let Ae=0;Ae<4;Ae++)l(Ee-.97,.829+Ae*.049,oe,.44,.047,.31,[6585732,14733486,10042421,j][Ae],Ae*.033);le&&(f(Ee,1.114,oe,.024,.61,fe),l(Ee,1.428,oe,2.61,.088,.14,ie),l(Ee,1.376,oe,2.51,.024,.113,16773571,0,_))}S("sit","坐下自习",Ee-.94,oe+1.72,.94,0,[Ee-.91,oe+1.13,0])}n==="math"&&N("推演 · 最短路",0,4.95,()=>q("给骑手指路","下课前从 A 送到 D。路线用时依次为 AB 3 分、AC 8 分、BC 2 分、BD 9 分、CD 4 分。选哪条最快？",["A → B → D","A → B → C → D","A → C → D"],1,"最快只用 9 分钟")),n==="physics"&&N("调试 · 反射镜",0,4.95,()=>q("光路偏转","入射光与镜面夹角为 30°，请按相对法线的角度设置反射接收器。",["30°","45°","60°"],2,"接收器对准了反射光")),le&&S("read","翻阅桌上的笔记",0,4.95,1.6);for(let we=0;we<4;we++){let ye=-5+we*3.15;l(6.73,1.13,ye,.47,2.26,2.66,ie),x(6.73,ye,.47,2.66);for(let Ee=0;Ee<5;Ee++)for(let oe=0;oe<18;oe++)l(6.49,.24+.42*Ee,ye-1.16+.135*oe,.105,.3+.071*Math.sin(oe*Ee),.12,[13282176,9808035,15261642,7114395][(Ee+oe)%4])}}}var yi=Math.PI,tn=yi/2,Co=2*yi,lm=cn.clamp,cm=new X(0,1,0),qv='"Microsoft YaHei UI","Microsoft YaHei","Noto Sans SC",sans-serif',It=(n,e,t,i,r,s,o=600,a="left",c=qv)=>{n.font=o+" "+r+"px "+c,n.textAlign=a,n.textBaseline="middle",n.fillStyle=s,n.fillText(e,t,i)},Nt=(n,e,t,i,r,s)=>{n.fillStyle=s,n.fillRect(e,t,i,r)},In=(n,e,t,i,r,s,o)=>{n.beginPath(),n.moveTo(e,t),n.lineTo(i,r),n.lineWidth=s,n.strokeStyle=o,n.stroke()},Pi=(n,e,t,i,r)=>{n.beginPath(),n.arc(e,t,i,0,Co),n.fillStyle=r,n.fill()},as=(n,e,t,i=50,r=600)=>(s,o,a)=>{Nt(s,0,0,o,a,e),It(s,n,o*.5,a*.51,i,t,r,"center")};function Ta(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t.getContext("2d")}function Ea(n){let e=new gi(n.canvas);return e.colorSpace=_n,e.anisotropy=4,e}function $v(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Yv(n){let e=Ta(2048,768),t=e.createLinearGradient(0,0,0,610);t.addColorStop(0,"#77b0dc"),t.addColorStop(.55,"#e6f1f5"),t.addColorStop(.76,"#fdf0cd"),t.addColorStop(1,"#617a4d"),Nt(e,0,0,2048,768,t);for(let r=0;r<3;r++){e.beginPath(),e.moveTo(0,760);for(let s=0;s<2064;s+=16)e.lineTo(s,320+32*r+24*Math.sin(s*.012+r)+15*Math.cos(s*.018+r)+8*n());e.lineTo(2048,760),e.fillStyle=["#d4e1e0","#b5c8c6","#98afa5"][r],e.fill()}for(let r=0;r<40;r++){let s=r*57-8,o=273+144*n(),a=46+150*n();Nt(e,s,o,a,250,r%3?"#dac9b3":"#e0e3df"),Nt(e,s+a-16,o,16,250,"#8d9c9f"),Nt(e,s-3,o,a+8,5,"#fff8e7");for(let c=o+10;c<510;c+=15){Nt(e,s,c,a-16,9,"#768695");for(let l=s+3;l<s+a-16;l+=9)Nt(e,l,c,3,9,"#ded2c4");Nt(e,s,c+9,a-16,2,"#fff2d9")}}Nt(e,0,520,2048,248,"#adbb8d");let i=(r,s,o,a,c,l)=>{let f=o/180;In(e,r,s,r+.02*o,s-o*.8,6*f,"#625548"),In(e,r,s,r+.004*o,s-o*.18,7*f,"#dedbd3");for(let u=0;u<27;u++){let p=f*18,d=u*2.4,g=Math.sqrt(n())*o*.36,y=r+Math.cos(d)*g,h=s-o*.72+Math.sin(d)*g*.72;In(e,r,s-o*.36,y,h,2*f,"#625548"),Pi(e,y,h,p,a);for(let m=0;m<28;m++){let S=n()*Co,w=n()*p*1.8,x=Math.cos(S)*w,M=Math.sin(S)*w;Pi(e,y+x,h+M,p*(.11+.29*n()),M<-p*.3&&n()>.34?l:M<p*.58?c:a)}}};for(let r=0;r<18;r++)i(r*128+n()*26,522,100+102*n(),"#456653","#8ba15a","#c1be69");for(let r=0;r<11;r++)i(r*214+n()*38,602,164+172*n(),"#294c3d","#5c883f","#9ebc52");return Ea(e)}function Zv(n){let e=Ta(512,128);Nt(e,0,0,512,128,"#f3f1eb");for(let t=0;t<510;t++){let i=n()*132-2,r=n()*800-310;e.beginPath(),e.moveTo(r,i),e.bezierCurveTo(r+85,i-2,r+92,i+1,r+265,i-.3),e.lineWidth=.2+n()*1.2,e.strokeStyle=t%2?"#ffffff45":"#62290012",e.stroke()}return Ea(e)}var rd=class{constructor(e,t){this.material=e,this.name=t,this.p=[],this.n=[],this.c=[],this.u=[],this.i=[],this.mat=new At,this.normal=new Ct,this.pos=new X,this.size=new X,this.v=new X,this.color=new st}add(e,t,i,r,s,o,a,c,l,f){let{p:u,n:p,c:d,u:g,i:y,mat:h,v:m,normal:S}=this,w=e.attributes,x=u.length/3;h.compose(this.pos.set(t,i,r),c,this.size.set(s,o,a)),S.getNormalMatrix(h);let M=this.color.set(l);for(let v=0;v<w.position.count;v++){m.fromBufferAttribute(w.position,v).applyMatrix4(h),u.push(m.x,m.y,m.z),m.fromBufferAttribute(w.normal,v).applyMatrix3(S).normalize(),p.push(m.x,m.y,m.z);let A=this.material.isMeshBasicMaterial?1:.9+.1*m.y;if(d.push(M.r*A,M.g*A,M.b*A),this.material.map){let R=w.uv.getX(v),b=w.uv.getY(v);g.push(f?f[0]+R*f[2]:R,f?f[1]+b*f[3]:b)}}if(e.index)for(let v=0;v<e.index.count;v++)y.push(x+e.index.getX(v));else for(let v=0;v<w.position.count;v++)y.push(x+v)}flush(e){if(!this.p.length)return;let t=new Wt;for(let[r,s,o]of[["position",this.p,3],["normal",this.n,3],["color",this.c,3],["uv",this.u,2]])s.length&&t.setAttribute(r,new St(s,o));t.setIndex(this.i);let i=new pt(t,this.material);i.name=this.name,e.add(i),this.p=this.c=this.u=this.i=this.n=null}};function um(n,e="中南大学",t){let i={...Object.fromEntries(["art","studio","math","physics","gallery","study"].map(Fe=>[Fe,[14,15,4.2,0,5.25]])),class:[13.2,15.6,4.1,0,5.42],cafe:[11.6,13.4,4.2,0,4.13],library:[16,18,7.05,0,6.55],range:[14,27,5.25,0,9.35]};if(!Object.hasOwn(i,n))throw new Error("Unknown room "+n);let[r,s,o,a,c]=i[n],l=-r/2,f=r/2,u=-s/2,p=s/2,d=new kt;d.name=e+" · "+{class:"教室",library:"图书馆",range:"运动靶场",cafe:"麓隅咖啡"}[n];let g=[a,c,0],y=[l+.22,f-.22,u+.22,p-.22],h=[],m=[],S=[],w=[],x=[],M=[],v=$v(n.length*177+41),A=Fe=>Fe[Math.floor(v()*Fe.length)],R=[],b=[],_=(Fe,Xe)=>{Fe.vertexColors=!0;let Be=new rd(Fe,Xe);return R.push(Be),Be},C=_(new Hn({shininess:28,specular:1710618}),"建筑与家具"),B=_(new Ci,"软装与绿植"),V=_(new Hn({map:Zv(v),specular:2434081,shininess:19}),"木饰面"),O=_(new Hn({specular:9541273,shininess:70}),"金属"),Y=_(new Hn({opacity:.18,transparent:!0,specular:16777215,shininess:45,depthWrite:!1}),"玻璃"),T=_(new Gt({toneMapped:!1}),"灯具"),k=new en,U=new wn(1,1,1,16),Q=new Ai(1,12,8),ie=new wn(1,1,1,6),Te=new Ai(1,7,4),fe=new Tn,j=new rr(1,.082,6,24),ae=new wn(1,.72,1,14),K=new Bn,he=new Bn,le=new Gn,H=new X,de=(Fe=0,Xe=0,Be=0)=>Fe||Xe||Be?he.setFromEuler(le.set(Xe,Fe,Be,"YXZ")):K;function N(Fe,Xe,Be,We,et,rt,nt,_e=0,P=C,ee=0,ne=0){P.add(k,Fe,Xe,Be,We,et,rt,de(_e,ee,ne),nt)}function Ke(Fe,Xe,Be,We,et,rt,nt,_e,P=C,ee=0){P.add(new Os(We,et,rt,1,nt),Fe,Xe,Be,1,1,1,de(ee),_e)}function ke(Fe,Xe,Be,We,et,rt,nt=C,_e=U){nt.add(_e,Fe,Xe,Be,We,et,We,K,rt)}function q(Fe,Xe,Be,We,et,rt=C){rt.add(Q,Fe,Xe,Be,We,We,We,K,et)}function we(Fe,Xe,Be,We,et=C,rt=ie){H.set(Xe[0]-Fe[0],Xe[1]-Fe[1],Xe[2]-Fe[2]);let nt=H.length();nt<1e-4||(he.setFromUnitVectors(cm,H.normalize()),et.add(rt,(Fe[0]+Xe[0])/2,(Fe[1]+Xe[1])/2,(Fe[2]+Xe[2])/2,Be,nt,Be,he,We))}function ye(Fe,Xe,Be,We,et,rt=C,nt=0,_e=0){rt.add(j,Fe,Xe,Be,We,We,We,de(nt,_e),et)}function Ee(Fe,Xe,Be,We,et,rt){let nt=new Wi(We,et,rt,1.75);return nt.position.set(Fe,Xe,Be),d.add(nt),nt}function oe(Fe,Xe,Be,We,et,rt=0,nt){let _e={x:Be,z:We,kind:Fe,label:Xe,r:et,yaw:rt};return nt&&(_e.seat=nt),m.push(_e),_e}let Ae=(Fe,Xe,Be,We=0,et=!1)=>S.push({seed:Fe,x:Xe,z:Be,yaw:We,sit:et}),pe=(Fe,Xe,Be,We)=>h.push([Fe-Be*.5,Fe+Be*.5,Xe-We*.5,Xe+We*.5]),Je,lt,Mt,G,L;function te(Fe,Xe,Be,We,et,rt,nt,_e,P,ee=0){Mt+nt+4>2048&&(Mt=4,G+=L+8,L=0),(!lt||G+_e+4>2048)&&(lt=Ta(2048,2048),Je=_(new Gt({map:Ea(lt),toneMapped:!1,alphaTest:.26}),"室内标识"),Mt=4,G=4,L=0),lt.save(),lt.translate(Mt,G),lt.beginPath(),lt.rect(0,0,nt,_e),lt.clip(),P(lt,nt,_e),lt.restore(),Je.add(fe,Fe,Xe,Be,We,et,1,de(rt,ee),16777215,[(Mt+.5)/2048,1-(G+_e-.5)/2048,(nt-1)/2048,(_e-1)/2048]),Mt+=nt+8,L=Math.max(L,_e)}let Re=1536,Pe=Ta(Re,Re);Pe.scale(Re/r,Re/s),Pe.translate(r/2,s/2);function $(Fe,Xe,Be,We,et=.4,rt=.19,nt="8,13,16"){Pe.save(),Pe.shadowColor="rgba("+nt+","+et+")",Pe.shadowBlur=rt*Re/r,Pe.shadowOffsetX=Re*2,Nt(Pe,Fe-Be/2-2*r,Xe-We/2,Be,We,"#000"),Pe.restore()}function $e(Fe,Xe,Be,We,et){Pe.save(),Pe.translate(Fe,Xe),Pe.scale(Be,We);let rt=Pe.createRadialGradient(0,0,.01,0,0,1);rt.addColorStop(0,et),rt.addColorStop(1,"#ffffff00"),Nt(Pe,-1,-1,2,2,rt),Pe.restore()}function Ue(){let Fe=n==="cafe"?[1.9,.17,"#877564",["#aa805b","#b99169","#b0845f","#b8906e"]]:n==="library"?[.92,.92,"#918878",["#c0b6a4","#bfb6a3","#c5bba9","#c2bbac"]]:n!=="range"?[.82,.82,"#aaa99f",["#c9c8be","#c4c4bf","#c1c5bd","#c7c6bf"]]:[1.2,1.2,"#171d23",["#303b41","#313d42","#354045"]],[Xe,Be,We,et]=Fe;Nt(Pe,l,u,r,s,We);for(let rt=u;rt<p;rt+=Be)for(let nt=l-(n==="cafe"?v()*Xe:0);nt<f;nt+=Xe)if(Nt(Pe,nt,rt,Xe-.007,Be-.007,A(et)),n==="cafe")for(let _e=0;_e<10;_e++)Nt(Pe,nt+v()*.78,rt+v()*.16,v(),.006,A(["#521e000d","#ffffff08"]));for(let rt=0;rt<24e3;rt++)Nt(Pe,v()*r+l,v()*s+u,.013,.012,rt%2?"#26150014":"#ffffff18");for(let rt of[-1,1])$(0,rt*p,r,.3,.72,.5),$(rt*f,0,.3,s,.7,.45)}Ue();let Ye=3490633,He=1646887,Ne=13539666,je=11975871,ft=16772548;function it(Fe,Xe,Be,We,et,rt,nt,_e=0,P=C){N(Fe,Xe,Be,We,et,rt,nt,_e,P)}function ze(Fe,Xe,Be){it(0,o/2,p+.1,r,o,.2,Fe,0,B),it(0,o/2,u-.1,r,o,.2,Fe,0,B),it(f+.1,o/2,0,.2,o,s,Fe,0,B),it(0,o+.08,0,r,.16,s,Xe,0,B),n==="range"&&it(l-.1,o/2,0,.2,o,s,Fe);for(let We of[-1,1])N(0,.065,We*(p-.023),r,.13,.048,Be),N(We*(f-.023),.065,0,.048,.13,s,Be),N(We*(f-.052),o-.12,0,.108,.24,s,Be);N(0,o-.1,p-.046,r,.2,.093,Be)}function se(Fe,Xe){N(0,1.315,p-.058,2.42,2.63,.128,Xe);for(let Be of[-1,1]){N(Be*.545,1.25,p-.141,1.07,2.5,.07,Fe,0,V),N(Be*.56,1.67,p-.182,.68,1.19,.018,Xe),N(Be*.56,1.67,p-.2,.61,1.125,.025,6847872),N(Be*.56,1.87,p-.218,.61,.035,.01,je),N(Be*.56,1.48,p-.218,.61,.035,.01,je),we([Be*.126,.77,p-.254],[Be*.126,1.36,p-.254],.021,je,O,U);for(let We of[.81,1.32])N(Be*.126,We,p-.221,.03,.03,.066,je,0,O);N(Be*.547,.163,p-.186,1.062,.3,.017,Xe)}N(0,2.86,p-.085,1.01,.297,.17,Xe),te(0,2.86,p-.172,.94,.235,yi,408,105,as("↖  出 口  EXIT","#0b6951","#ddfff2",51)),N(0,1.77,p-.219,.843,.289,.027,Xe),te(0,1.77,p-.236,.8,.26,yi,480,152,as("回到校园","#143536","#f0f5e6",61)),$(0,p-.27,2.5,.3,.45,.28),oe("exit","返回校园",0,p-.65,1.46,yi)}function z(Fe,Xe,Be=1,We=0,et=14472902,rt=!0){ke(Fe,We+.215*Be,Xe,.226*Be,.43*Be,et,B,ae),ke(Fe,We+.426*Be,Xe,.233*Be,.05*Be,et,C),ke(Fe,We+.455*Be,Xe,.204*Be,.009*Be,4273185,B);for(let nt=0;nt<23;nt++){let _e=2.39*nt,P=.64+v()*.93,ee=.08+(1.63-P)*.34,ne=Math.sin(_e)*Be*ee,re=Math.cos(_e)*Be*ee,D=[Fe,We+.41*Be,Xe],ce=[Fe+ne*.5,We+Be*(P-.094),Xe+re*.5],ve=[Fe+ne,We+Be*P,Xe+re];we(D,ve,.006*Be,5793592,B);let J=H.set(ve[0]-ce[0],ve[1]-ce[1],ve[2]-ce[2]);he.setFromUnitVectors(cm,J.normalize()),B.add(Te,...ve,Be*.076,Be*(.16+v()*.13),Be*.026,he,A([3503437,3892767,8562506,6323764]))}We===0&&($(Fe,Xe,Be*.44,Be*.44,.6,.2),rt&&pe(Fe,Xe,Be*.53,Be*.53))}function be(Fe,Xe,Be,We,et,rt,nt){N(Fe,Xe+rt*.5,Be,We-.008,rt-.005,et-.007,15391940);for(let _e of[.002,rt-.002])N(Fe,Xe+_e,Be,We,.004,et,nt);N(Fe-We/2+.003,Xe+rt/2,Be,.007,rt,et,nt)}function Ce(Fe,Xe,Be,We=Ye){N(Fe,Xe+.01,Be,.34,.018,.231,We,0,O),N(Fe,Xe+.02,Be-.032,.31,.005,.112,He);for(let et=0;et<5;et++)N(Fe,Xe+.023,Be-.072+et*.021,.31,.002,.003,We);N(Fe,Xe+.022,Be+.063,.124,.003,.074,8620428),N(Fe,Xe+.128,Be-.134,.34,.217,.015,We,0,O,-.226),N(Fe,Xe+.128,Be-.124,.315,.188,.004,3297121,0,T,-.226);for(let et=0;et<5;et++)N(Fe-.017,Xe+.162-.021*et,Be-.127+et*.0047,.19-et%2*.055,.007,.003,et%2?15248755:8961740,0,T,-.226)}function Oe(Fe,Xe,Be,We){ke(Fe,Xe+.109,Be,.036,.218,We,C),ke(Fe,Xe+.213,Be,.038,.009,je,O),ke(Fe,Xe+.233,Be,.037,.034,He),ke(Fe,Xe+.255,Be,.016,.01,He)}function Le(Fe,Xe,Be,We,et,rt){it(l-.1,We*.5,0,.2,We,s,Fe),it(l-.1,(o+et)*.5,0,.2,o-et,s,Fe);let nt=s-.9,_e=nt/Be,P=et-We,ee=new Gt({map:Yv(v),toneMapped:!1}),ne={value:0};ee.customProgramCacheKey=()=>"roam-window-lights",ee.onBeforeCompile=me=>{me.uniforms.duskWindows=ne,me.fragmentShader=`uniform float duskWindows;
`+me.fragmentShader.replace("#include <map_fragment>",`
        #include <map_fragment>
        vec2 roomCell=floor(vMapUv*vec2(126.,52.));
        float useLight=step(.48,fract(sin(dot(roomCell,vec2(5.871,11.121)))*4649.5));
        float windowMask=1.-smoothstep(.028,.065,length(sampledDiffuseColor.rgb-vec3(.181,.238,.301)));
        diffuseColor.rgb+=vec3(.96,.637,.23)*windowMask*useLight*duskWindows;`)};let re=new pt(new Tn(s*4.8,12),ee);re.name="远景 · 校园",re.rotation.y=tn,re.position.set(l-3.4,2.18,0),d.add(re);for(let me=0;me<=Be;me++){let Se=-nt*.5+me*_e,De=me===0||me===Be,qe=De?.92:.28;N(l-.025,(et+We)*.5,Se,.25,P,qe,Fe),!De&&N(l+.113,(et+We)*.5,Se,.043,P,.12,Xe)}let D=et-P*.23;for(let me=0;me<Be;me++){let Se=(me+.5-Be/2)*_e;N(l+.053,D,Se,.093,.084,_e,Xe),N(l+.055,We+.026,Se,.09,.052,_e,Xe),N(l-.002,We+P*.5,Se,.012,P,_e-.12,13032676,0,Y);for(let De=-2;De<=2;De++){let qe=Se+De*(_e-.23)/4;N(l+.055,We+P*.5,qe,.098,P,De===0?.088:.038,Xe),Math.abs(De)===1&&(N(l+.115,We+.64,qe+.038,.04,.114,.027,Ye,0,O),N(l+.143,We+.68,qe+.01,.017,.025,.08,He,0,O))}if(rt){let De=rt+v()*.25;for(let qe=0;qe<Math.floor(De/.068);qe++)N(l+.167,et-.08-qe*.068,Se,.078,.025,_e-.17,15591901,0,C,0,.59);for(let qe of[-.31,.31])N(l+.205,et-De/2,Se+_e*qe,.009,De,.013,13026742)}}N(l+.089,We-.027,0,.4,.07,s,Xe),N(l+.093,et,0,.31,.14,s,Fe),n==="library"&&N(l+.06,3.7,0,.2,.28,s,Xe);let ce=Ee(l+.87,Math.min(3.3,o-.52),.3,16772561,31,11),ve=new kr(16771273,.67);ve.position.set(-4,5,-3),d.add(ve);let J=new st(2373473),xe=new st(16757637),W=new st(16777215);x.push(me=>{let Se=Math.cos((me-12.4)*yi/12),De=lm((Se+.16)*3,0,1),qe=lm(1-Math.abs(Se)*3,0,1);ne.value=1-De,ee.color.copy(J).lerp(W,De).lerp(xe,qe*.58),ce.intensity=(n==="cafe"?3:4)+De*17,ce.color.copy(W).lerp(xe,.32+qe*.65),yn.value=De*1.33,ve.intensity=.16+De*.37,ve.color.set(16773089).lerp(xe,qe*.7)})}function ge(Fe,Xe,Be,We,et){let rt=new X(Fe,Xe,Be),nt=new X(Math.sin(We),0,Math.cos(We));C.add(U,Fe,Xe,Be,et,.088,et,de(We,tn),He),rt.addScaledVector(nt,.048),te(...rt,et*1.93,et*1.93,We,256,256,(ee,ne,re)=>{Pi(ee,128,128,127,"#fbf8f0");for(let D=0;D<60;D++){let ce=D*Co/60,ve=D%5?119:109;In(ee,128+ve*Math.cos(ce),128+ve*Math.sin(ce),128+124*Math.cos(ce),128+124*Math.sin(ce),D%5?1:3,"#213539"),D%5===0&&It(ee,String(D/5||12),128+89*Math.sin(ce),128-89*Math.cos(ce),25,"#233237",650,"center")}});let _e=new kt;_e.position.copy(rt),_e.rotation.y=We,d.add(_e);let P=[.42,.72].map((ee,ne)=>{let re=new en(.053*et,ee*et,.01);re.translate(0,ee*et/2,0);let D=new pt(re,new Gt({color:ne?13192498:1057576}));return D.position.z=.011+ne*.012,_e.add(D),D});x.push(ee=>{P[0].rotation.z=-ee*Co/12,P[1].rotation.z=-ee*Co})}function Qe(Fe,Xe,Be,We,et,rt=Ye,nt=ft){for(let _e of[-1,1])N(Fe+We*.4*_e,(o+Be)*.5,Xe+et*.3*_e,.015,o-Be,.015,rt);N(Fe,Be,Xe,We,.084,et,rt),N(Fe,Be-.044,Xe,We-.055,.013,et-.048,nt,0,T)}function Ve(Fe,Xe,Be,We){N(Fe,o-.049,Xe,Be,.098,We,15132379),N(Fe,o-.1,Xe,Be-.11,.028,We-.11,3226682),N(Fe,o-.117,Xe,Be-.32,.02,We-.32,14079949);for(let et=0;et<6;et++)N(Fe,o-.128,Xe-.09+et*.036,Be-.45,.009,.011,11121068)}function ut(){ze(15460833,15132641,7634816),Le(15460833,6515563,4,.91,3.62,.44),se(12618585,Ye);for(let _e=0;_e<8;_e++)N(0,o-.012,u+_e*2,r,.031,.02,12895935);for(let _e of[-5.35,-2.04,1.41,4.71])for(let P of[-4.26,0,4.26])Qe(P,_e,3.52,2.46,.23,12699071,16776948);Qe(0,u+.77,3.55,7.7,.14,5662309);for(let _e of[-2.11,2.11])for(let P of[-3.51,3.13])Ve(_e,P,1.08,1.08);N(0,1.925,u+.093,10.38,2.47,.173,Ye),N(0,1.92,u+.191,10.21,2.34,.035,1393725);for(let _e of[.749,3.101])N(0,_e,u+.214,10.37,.059,.069,je,0,O);N(0,.722,u+.287,10.45,.045,.174,je,0,O);for(let _e of[-1,1]){let P=_e*3.86;N(P,1.93,u+.232,.028,2.28,.013,5272681),N(P,.78,u+.298,.22,.071,.08,12434584);for(let ee of[0,1,2])N(P+_e*(.31+ee*.08),.76,u+.312,.067,.021,.019,ee?16249823:16768145,ee*.62,B);N(_e*5.56,2.66,u+.22,.371,.731,.36,Ye);for(let ee of[2.53,2.84])C.add(U,_e*5.56,ee,u+.409,.13,.035,.13,de(0,tn),He),ye(_e*5.56,ee,u+.438,.106,6711398)}te(-3.845,1.91,u+.263,2.265,2.051,0,520,474,(_e,P,ee)=>{let ne="#c1d2b5",re="#f7d895";_e.rotate(-.022),It(_e,"01   空 气 阻 力",15,54,35,re),In(_e,15,84,325,84,2,re),It(_e,"Fᴅ  =   ½ ρ v² Cᴅ A",31,153,43,ne,400,"left","Georgia"),It(_e,"若速度提高 20% …",31,237,29,ne,400),It(_e,"F₂ / F₁ = 1.2² = 1.44",31,314,36,ne,400,"left","Georgia"),It(_e,"∴  阻力增加 44%",31,398,33,re)}),te(3.872,1.91,u+.263,2.228,2.051,0,516,474,(_e,P,ee)=>{let ne="#c1d2b5",re="#f7d895";It(_e,"02   阻力与速度",24,54,33,re),In(_e,47,102,47,386,2,ne),In(_e,47,386,434,386,2,ne),It(_e,"F",21,114,31,ne),It(_e,"v",445,384,31,ne),_e.beginPath(),_e.moveTo(47,386),_e.quadraticCurveTo(248,385,398,115),_e.strokeStyle=re,_e.lineWidth=3,_e.stroke(),_e.setLineDash([6,8]),In(_e,47,240,312,240,1,ne),In(_e,312,240,312,386,1,ne),Pi(_e,312,240,5,re),It(_e,"F ∝ v²",139,151,37,ne,500)}),N(0,2.038,u+.305,5.099,2.745,.084,2240310),N(0,3.46,u+.315,5.17,.12,.146,je),te(0,2.046,u+.351,4.98,2.63,0,1080,576,(_e,P,ee)=>{let ne=_e.createLinearGradient(0,0,P,ee);ne.addColorStop(0,"#0f2c47"),ne.addColorStop(1,"#16596b"),Nt(_e,0,0,P,ee,ne);for(let re=0;re<42;re++)In(_e,0,re*23,P,re*23,1,"#b0e1ec10");for(let re=0;re<48;re++)In(_e,re*23,0,re*23,ee,1,"#b0e1ec10");It(_e,"轨道交通工程     /     公开课",58,59,25,"#87d8e5",400),It(_e,"高速列车与空气动力学",54,143,66,"#fffcf1",700),It(_e,"AERODYNAMICS  OF  HIGH-SPEED  TRAINS",59,205,21,"#9ddbdc",500),It(_e,"01",1012,61,28,"#eba968",600,"right"),In(_e,62,248,137,248,5,"#ffc274");for(let re=0;re<9;re++)_e.beginPath(),_e.moveTo(49,304+re*20),_e.bezierCurveTo(514,304+re*20,481,249+re*7,1057,259+re*9),_e.strokeStyle=re%3?"#73cbc5":"#f6b663",_e.lineWidth=2,_e.stroke();_e.beginPath(),_e.moveTo(P,351),_e.lineTo(875,351),_e.bezierCurveTo(760,351,736,359,604,429),_e.bezierCurveTo(500,489,487,500,571,506),_e.lineTo(P,506),_e.closePath(),_e.fillStyle="#eaf0ea",_e.fill(),_e.beginPath(),_e.moveTo(629,423),_e.lineTo(739,374),_e.lineTo(789,374),_e.lineTo(734,423),_e.closePath(),_e.fillStyle="#1e374a",_e.fill(),Nt(_e,848,378,232,45,"#24384a");for(let re=0;re<4;re++)Nt(_e,896+48*re,378,6,45,"#ebefea");Nt(_e,608,448,472,7,"#cc4c37"),In(_e,451,521,P,521,5,"#a2bcc7"),It(_e,"中 南 大 学    ·    "+e,56,525,23,"#f0f5df",500)}),ge(4.238,3.592,u+.134,0,.272),ke(0,3.78,-3.19,.044,.62,Ye),Ke(0,3.403,-3.19,.55,.155,.411,.031,15198435),C.add(U,.11,3.406,-3.41,.06,.052,.06,de(0,tn),He),T.add(U,.11,3.406,-3.44,.042,.022,.042,de(0,tn),11460607);for(let _e=0;_e<10;_e++)N(-.198+.039*_e,3.391,-2.982,.018,.059,.01,6385779);let et=-1.89,rt=-5.69;pe(et,rt,1.88,.787),$(et,rt,1.98,.84,.64,.21),N(et,.51,rt,1.72,1.02,.696,Ye),N(et,.531,rt+.36,1.61,.844,.059,13343591,0,V),N(et,1.04,rt,1.91,.081,.804,8016180,0,V),te(et,.57,rt+.393,1.17,.33,0,460,122,as("中 南 大 学","#82532c","#ffe6ae",57)),N(et-.38,1.18,rt,.065,.231,.062,He),N(et-.38,1.391,rt,.622,.347,.045,He,0,C,-.2),we([et+.51,1.072,rt+.04],[et+.51,1.408,rt-.09],.014,He),we([et+.51,1.408,rt-.09],[et+.51,1.453,rt-.232],.025,He),be(et+.182,1.083,rt,.226,.3,.032,2250613),Ae(19,-1.37,-6.449,yi),z(-5.684,-6.29,1.244),z(5.629,-6.91,1.513);let nt=0;for(let _e=0;_e<6;_e++){let P=-3.436+_e*1.47;for(let ee of[-1,1])for(let ne=0;ne<2;ne++){let re=ee*(1.935+ne*2.481),D=1.937;pe(re,P+.206,D,1.078),$(re,P+.197,D,1.013,.29,.288),N(re,.751,P,D,.057,.486,14923128,0,V),N(re,.569,P-.194,D-.049,.259,.029,13411945,0,V),N(re,.582,P,D-.13,.024,.288,7634816);for(let ce of[-1,1]){let ve=re+ce*.468,J=re+ce*.838;N(J,.385,P,.056,.725,.09,7634816),N(J,.031,P+.191,.077,.056,.952,7634816),N(J,.229,P+.456,.054,.432,.071,7634816),N(ve,.434,P+.484,.752,.05,.411,13211482,0,V),N(ve,.746,P+.68,.758,.289,.05,14397046,0,V,-.134);for(let W of[-1,1])N(ve+.265*W,.566,P+.641,.028,.494,.034,7634816,0,C,-.134);(_e+ne+(ce===-1?1:0)+(ee===1?2:0))%4===0&&!(_e===5&&ne===0)?(Ae(2+nt++,ve,P+.476,0,!0),v()<.31?Ce(ve,.781,P,7634816):be(ve,.781,P,.224,.299,.018,15000791),Oe(ve+.32,.781,P-.069,A([5869210,13421755,8738122]))):v()>.84&&be(ve-.116,.781,P-.039,.17,.244,.024,A([1393725,7040653,10048328]))}}}for(let _e=0;_e<3;_e++){let P=-3.41+_e*3.46;N(f-.052,2.46,P,.095,1.48,1.076,8741696);let ee=["列车风","微压波","减 阻"][_e];te(f-.104,2.46,P,1.006,1.399,-tn,279,383,(ne,re,D)=>{Nt(ne,0,0,re,D,"#e4e3ce"),It(ne,"RAIL    /    0"+(_e+1),21,36,17,"#5c6a6e"),It(ne,ee,20,99,51,"#21495b");for(let ce=0;ce<21;ce++)ne.beginPath(),ne.moveTo(0,198+ce*7),ne.bezierCurveTo(127,153+ce*9,121,308+ce*4,re,158+ce*6),ne.strokeStyle=ce%4?"#32808f":"#e49746",ne.lineWidth=3,ne.stroke()})}oe("lesson","听课 · 高速列车与空气动力学",0,-4.75,1.93),oe("lesson","听课 · 高速列车与空气动力学",0,.1,1.78),oe("lesson","听课 · 高速列车与空气动力学",0,4.24,1.94),oe("sit","入座自习",2.89,4.981,1.41,0,[2.4,4.393,0]),Ee(-2.1,3.2,-4.033,16775147,22,10),Ee(3.12,3.2,1.63,16776698,30,11),Ee(0,3.17,5.14,16775916,21,9),$e(0,-5.3,4,1.9,"#ffffe441")}function xt(){let nt="#f8cd8e",_e="#16382f",P="#f6edda";ze(14140582,9796452,8410172),Le(14799289,4144432,4,.69,3.74,.31),se(8410172,4471601);function ee(J,xe,W,me=1,Se=!0){let De=me;ke(J,xe+.006*De,W,.104*De,.01*De,15787475,C),ke(J,xe+.061*De,W,.066*De,.104*De,15787475,C,ae),ke(J,xe+.114*De,W,.059*De,.004*De,8999725),Se&&ye(J+.068*De,xe+.064*De,W,.029*De,15787475);for(let qe=-1;qe<=1;qe++)C.add(Te,J+qe*.017*De,xe+.116*De,W,.012*De,.002*De,.025*De,de(qe*-.56),16311491)}function ne(J,xe,W,me=.168){ke(J,o-.066,xe,me*.43,.127,Ye),ke(J,(W+o)*.5,xe,.009,o-W,He),ke(J,W+me*.93,xe,me*.38,me*.41,Ne,O),q(J,W,xe,me,16768418,T),ye(J,W-.023,xe,me*.996,Ne,O,0,tn)}for(let J=-11;J<=11;J++)N(J*.488,o-.157,0,.113,.31,s,7160358,0,V);for(let J of[-4.14,3.99])for(let xe of[-.35,2.31,4.8])ne(J,xe,2.471,.167);for(let J=-2;J<=2;J++)ne(J*1.59,-3.35,J%2?3.368:3.572,.157);N(0,1.9,u+.067,r-.18,3.8,.142,8542009,0,V),N(0,1.291,u+.202,10.8,1.293,.154,3429961);for(let J=-30;J<=30;J++)N(J*.174,1.385,u+.301,.008,1.052,.021,8231302);for(let J=0;J<7;J++)N(0,.926+J*.163,u+.305,10.73,.006,.013,8231302);N(0,.466,u+.564,10.64,.932,.979,8410172,0,V),N(0,.954,u+.58,10.78,.094,1.04,15129284),pe(0,u+.558,10.76,1.11);for(let J=-6;J<=6;J++)N(J*.8,.47,u+1.062,.778,.746,.041,8541490,0,V),N(J*.8,.71,u+1.103,.22,.026,.056,Ne,0,O);let re=(J,xe,W)=>{Nt(J,0,0,xe,W,_e),J.strokeStyle=nt,J.lineWidth=4,J.beginPath(),J.arc(xe*.5,W*.325,W*.2,yi*.96,2.04*yi),J.stroke(),J.beginPath();for(let[me,Se]of[[.293,.355],[.408,.251],[.47,.336],[.547,.181],[.63,.307],[.73,.349]])J.lineTo(xe*me,W*Se);J.stroke();for(let me=0;me<3;me++)J.beginPath(),J.moveTo(xe*.31,W*(.37+.027*me)),J.bezierCurveTo(xe*.47,W*(.298+.04*me),xe*.59,W*(.465+.017*me),xe*.69,W*(.356+.029*me)),J.stroke();It(J,"麓   隅",xe*.5,W*.614,W*.24,nt,500,"center",'"STSong","SimSun",serif'),It(J,"L U Y U    C O F F E E",xe*.5,W*.823,W*.059,P,600,"center")};N(0,2.67,u+.283,2.486,2.198,.183,Ne,0,O),te(0,2.67,u+.381,2.433,2.146,0,630,550,re);for(let J of[-1,1]){let xe=J*3.44;N(xe,2.524,u+.178,3.875,2.089,.13,4204832,0,V);for(let W of[1.58,2.208,2.844,3.472])N(xe,W,u+.452,3.96,.071,.474,12686177,0,V),N(xe,W-.042,u+.593,3.831,.025,.055,16767879,0,T);for(let W=0;W<3;W++)for(let me=-6;me<=6;me++){let Se=xe+me*.27,De=1.619+.632*W,qe=u+.429;if((me+W+1)%3===0)for(let tt=0;tt<3;tt++)ke(Se,De+tt*.096+.056,qe,.079,.109,tt%2?15129284:15787987,C,ae);else{let tt=.271+v()*.128;N(Se,De+tt*.5,qe,.189,tt,.112,A([14729626,5400921,10118992,14996915,9195828])),N(Se,De+tt-.022,qe,.204,.027,.131,10584654),N(Se,De+tt*.516,qe+.058,.113,.116,.013,15129284),N(Se,De+tt*.569,qe+.068,.077,.019,.01,5454373)}}}for(let J=-2;J<=2;J++)ke(-1.11+.149*J,1.193,u+.669,.063,.386,7619372);let D=-3.491;pe(0,D,7.93,1.042),$(0,D,8.16,1.22,.81,.29),Ke(0,.504,D,7.7,.973,.917,.113,2247748),Ke(0,1.032,D,7.95,.116,1.032,.057,15787475),N(0,.103,D+.457,7.53,.109,.022,Ne,0,O);for(let J=-52;J<=52;J++)ke(J*.071,.521,D+.464,.024,.79,J%3===0?9132345:9987908,V,ie);N(0,.952,D+.493,7.47,.032,.018,16767379,0,T),N(.01,.571,D+.51,2.42,.671,.072,2247748),te(.01,.571,D+.551,2.367,.628,0,746,199,(J,xe,W)=>{Nt(J,0,0,xe,W,_e),It(J,"麓 隅",41,94,99,nt,500),In(J,317,37,317,155,3,nt),It(J,"L U Y U    C O F F E E",358,74,29,P),It(J,"中 南 大 学   /   "+e,358,128,26,nt,500)});let ce=-2.252;Ke(ce,1.382,D-.097,1.204,.587,.597,.061,2247748),N(ce,1.279,D+.222,1.161,.314,.057,He),N(ce,1.127,D+.3,1.143,.074,.303,je,0,O),N(ce,1.594,D+.214,1.157,.046,.03,Ne,0,O);for(let J=0;J<3;J++){let xe=ce+(J-1)*.347;ke(xe,1.394,D+.308,.067,.105,je,O),we([xe,1.357,D+.307],[xe+.069,1.371,D+.468],.023,He),ee(xe,1.164,D+.319,.82);for(let W=0;W<3;W++)ke(xe,1.727+W*.062,D-.079,.065,.09,15787475,C,ae);N(xe,1.524,D+.223,.092,.035,.008,16770711,0,T)}ke(ce-.906,1.295,D,.132,.411,He),ke(ce-.906,1.64,D,.145,.281,5453350,C,ae),ke(ce-.906,1.797,D,.156,.037,je,O);for(let J=0;J<4;J++)ee(-1.331+J*.216,1.093,D+.167,.965);N(.364,1.204,D,.045,.229,.048,Ye),N(.364,1.401,D,.472,.328,.044,He,0,C,-.29),te(.364,1.411,D+.027,.425,.265,0,309,181,(J,xe,W)=>{Nt(J,0,0,xe,W,_e),It(J,"在 这 里 点 单",24,54,31,P),Nt(J,23,97,264,2,nt),It(J,"ORDER   HERE",25,133,21,nt)},-.29);let ve=2.485;for(let J of[1.125,1.423,1.736])N(ve,J,D,2.05,.041,.753,Ne,0,O);for(let J of[-1,1]){for(let xe of[-1,1])ke(ve+J,1.429,D+xe*.355,.018,.611,Ne,O);N(ve,1.432,D+.361*J,1.974,.591,.009,14612218,0,Y)}for(let J=0;J<2;J++)for(let xe=0;xe<6;xe++){let W=ve-.785+xe*.314,me=1.15+J*.293,Se=D+.069;if(ke(W,me,Se,.131,.014,15129284),J===0)ke(W,me+.063,Se,.083,.102,11164716),ke(W,me+.114,Se,.087,.027,15787475),q(W,me+.148,Se,.024,13127982);else for(let De=-2;De<=2;De++){let qe=1-Math.abs(De)*.21;B.add(Q,W+De*.043,me+.039,Se+.012*De*De,.035,.059*qe,.098*qe,de(-De*.12),De%2?16757317:14125364)}}for(let J of[-1,1]){let xe=J*2.854;for(let W of[-1,1])ke(xe+.955*W,3.718,-4.889,.012,.976,He);N(xe,2.724,-4.889,2.589,1.141,.082,Ne,0,O),te(xe,2.724,-4.842,2.523,1.074,0,674,287,(W,me,Se)=>{Nt(W,0,0,me,Se,_e),J===1?(It(W,"咖  啡  与  抹  茶",31,42,28,nt),It(W,"MENU",me-28,43,26,nt,600,"right"),In(W,30,73,642,73,2,"#7f8a68"),[["冰拿铁","Iced latte","12"],["美式","Americano","9"],["抹茶","Matcha","15"]].forEach(([De,qe,tt],yt)=>{let bt=112+yt*63;It(W,De,29,bt,37,P),It(W,qe,203,bt+1,26,P,400),It(W,"¥ "+tt,638,bt,37,nt,700,"right")})):(It(W,"每日手作",28,42,30,nt),It(W,"FRESHLY  BREWED",640,43,22,nt,600,"right"),In(W,30,73,642,73,2,"#7f8a68"),It(W,"今天也要好好喝咖啡",26,141,44,P,500),It(W,"豆香  /  坚果   ·   可可   ·   蜂蜜",28,225,30,nt,500))})}Ae(4,-.271,-4.337,yi),oe("buy","麓隅咖啡 · 点单",0,-2.329,2.14),N(l+.556,.764,.983,.786,.09,8.964,12686177,0,V),pe(l+.556,.974,.846,8.977),N(l+.41,.378,.983,.215,.757,8.463,2247748);for(let J=0;J<6;J++){let xe=l+1.355,W=-2.742+J*1.411;ke(xe,.417,W,.231,.079,8865065,V),ye(xe,.194,W,.191,Ne,O,0,tn);for(let me=0;me<4;me++){let Se=(me+.5)*tn,De=Math.sin(Se),qe=Math.cos(Se);we([xe+.214*De,.013,W+.214*qe],[xe+.162*De,.391,W+.162*qe],.021,4469034)}$(xe,W,.421,.409,.47,.196),pe(xe,W,.406,.406),J%2?ee(xe-.681,.81,W):z(xe-.881,W+.236,.381,.81,15129284)}Ke(f-.481,.252,.886,.885,.441,8.371,.072,4810841),Ke(f-.123,.931,.886,.243,.912,8.489,.095,2247748),N(f-.197,1.418,.886,.417,.065,8.508,8410172,0,V);for(let J=0;J<38;J++)N(f-.255,1.002,-3.266+J*.223,.024,.687,.015,3695188);pe(f-.484,.858,.934,8.412);for(let J=0;J<3;J++){let W=-1.441+J*2.462,me=3.882-.951;ke(3.882,.021,W,.349,.041,Ye),ke(3.882,.4,W,.051,.76,Ne,O),ke(3.882,.756,W,.62,.067,15787475),ke(3.882,.719,W,.612,.025,8410172,V),pe(3.882,W,1.156,1.14),$(3.882,W,1.187,1.153,.416,.27),ee(3.882+.269,.794,W-.159),J===0?(be(3.882-.168,.791,W,.22,.304,.042,2247748),be(3.882-.232,.835,W,.179,.239,.024,11756600)):ee(3.882-.28,.793,W+.023),z(3.882,.38+W-.09,.21,.794,2247748,!1),Ke(me,.411,W,.623,.128,.62,.06,12088395),Ke(me-.25,.732,W,.138,.567,.62,.061,12353367);for(let Se of[-1,1])for(let De of[-1,1])we([me+Se*.262,.01,W+De*.27],[me+Se*.22,.401,W+De*.211],.023,8410172);pe(me,W,.601,.637),$(me,W,.613,.677,.55,.189),J===1&&Ae(6,5.033,W,tn,!0),J===2&&Ae(14,me,W,-tn,!0),te(f-.024,2.721,W,1.626,1.977,-tn,376,464,(Se,De,qe)=>{Nt(Se,0,0,De,qe,"#f1ddaf"),Pi(Se,181,184,151,["#155549","#aa5132","#db9549"][J]),Pi(Se,181,191,89,_e),Pi(Se,181,191,78,"#ecd5a2"),Pi(Se,181,191,66,J===0?"#bc7347":J===1?"#533125":"#87974a"),It(Se,["冰拿铁","美式","抹茶"][J],27,374,42,_e),It(Se,["ICED LATTE","AMERICANO","MATCHA"][J],29,427,22,_e)})}oe("sit","坐下 · 临窗座",-3.764,1.478,1.21,tn,[l+1.355,1.491,tn]),oe("sit","坐下 · 双人桌",2.017,-1.43,1.159,-tn,[2.931,-1.441,-tn]),z(-4.39,5.913,1.29),z(4.479,5.882,1.43),z(-4.815,-4.712,1.428);for(let J of[-2.03,1.584,4.328])$e(3.342,J,1.32,1.46,"#ffe2a628");$(f-.63,.887,.921,8.54,.57,.283),$(l+.53,.9,.997,8.911,.44,.317),ge(-2.289,2.409,p-.072,yi,.478),Ee(0,2.78,-4.391,16764815,30,9),Ee(3.171,2.469,.234,16758883,16,8),Ee(-2.362,2.712,3.243,16768157,15,8)}function Lt(){ze(4543841,2238513,1647403),se(4543841,He);let nt=7.42;y[2]=nt+.37,$(0,nt,13.5,.91,.74,.33);for(let W=0;W<24;W++){let me=u+.47+W*.901;for(let Se of[-1,1]){let De=(f-.14)*Se;N(De,2.384,me,.264,4.77,.869,W%2?2570309:3162698,0,B),N(De-Se*.164,.53,me,.093,.075,.863,W%3===1?8122082:15770444,0,T),N(De-Se*.164,3.12,me,.093,.025,.863,8122082,0,T);for(let qe=0;qe<4;qe++)N(De-Se*.157,1.934,me+.172*qe-.28,.054,2.178,.057,1647403,0,B)}W%2===0&&(N(0,o-.37,me,r-.36,.681,.66,W%4===0?1647403:3490636,0,B,.31),W%4===0&&N(0,o-.73,me-.074,r-.62,.032,.132,14679039,0,T))}for(let W=0;W<28;W++)N(-6.75+W*.5,2.404,u+.185,.477,4.79,.352,W%2?1647403:1120542);for(let W of[-1,1])N(0,W===-1?.32:3.85,u+.396,r-.384,.062,.055,9232088,0,T),N(W*6.29,2.06,u+.419,.079,3.77,.083,15770444,0,T);let _e=[-4.869,-2.419,0,2.419,4.869];for(let W of[-6.102,-3.648,-1.209,1.209,3.648,6.102]){N(W,.046,-2.98,.099,.093,20.77,4543841),N(W,.099,-2.98,.037,.013,20.77,7912373,0,T);for(let me=0;me<15;me++)N(W,.111,6.649-me*1.39,.072,.015,.229,11862005,0,T)}for(let W=0;W<9;W++)Nt(Pe,-6.279,6-W*2,12.56,.038,W%2?"#69747a":"#a5aea9");for(let W of[-1,1])N(0,4.382+.236*W,-3,r-.5,.083,.095,1647403);function P(W,me){let Se="#fff3df",De="#111b27",qe="#72ffff";Pi(W,256,256,256,Se),Pi(W,256,256,245,me?qe:De),Pi(W,256,256,235,Se);for(let tt=9;tt>=1;tt--){let yt=tt*24;Pi(W,256,256,yt,tt>6?De:Se),Pi(W,256,256,yt-2.2,tt>6?Se:tt>3?De:me?"#1ea599":"#e94e2e")}for(let tt=1;tt<=9;tt++){let yt=tt*24-11;if(tt!==1)for(let bt of[-1,1])It(W,String(11-tt),256+bt*yt,256,13,tt>6?De:Se,700,"center")}if(me)In(W,193,263,240,306,17,Se),In(W,229,307,334,189,17,Se);else{Pi(W,256,256,9,Se);for(let tt=0;tt<4;tt++){let yt=Math.cos(tt*tn),bt=Math.sin(tt*tn);In(W,256+yt*240,256+bt*240,256+yt*198,256+bt*198,10,De)}}}function ee(W){let me=Ta(512,512);return P(me,W),new Gt({map:Ea(me),toneMapped:!1})}let ne=ee(!1),re=ee(!0),D=new al(1,56);D.attributes.position.setXY(0,.175,.049),D.attributes.uv.setXY(0,.5875,.5245);let ce=new en(1,1,1),ve=new Hn({color:4543841,shininess:72}),J=new Gt({color:8122082,toneMapped:!1}),xe=new rr(1,.016,8,48);_e.forEach((W,me)=>{let Se=[-1.391,-4.66,-9.874,-4.66,-1.391][me],De=[.679,.79,.98,.79,.679][me],qe=3.718;N(W,qe+.042,Se,2.29,.141,.17,10005178),N(W,qe,Se+.103,2.199,.071,.07,1647403);for(let qt of[-1,1])N(W+.711*qt,4.127,Se,.051,.819,.072,4543841);N(W,qe-.069,Se+.072,2.013,.037,.061,me===2?15770444:8122082,0,T),N(W,qe+.358,Se+.152,.833,.52,.131,1120542),te(W,qe+.358,Se+.229,.774,.459,0,178,108,as("0"+(me+1),"#101b23",me===2?"#ffb64f":"#a6fff4",76,700));let tt=new pt(D,ne);tt.name="运动靶 0"+(me+1),tt.scale.setScalar(De),tt.userData.lane=me+1,tt.userData.radius=De,d.add(tt),w.push(tt);let yt=new pt(ce,ve);d.add(yt);let bt=new pt(xe,J);bt.visible=!1,tt.add(bt);let ht=0;tt.userData.hit=()=>{ht=.43,tt.material=re,bt.visible=!0,bt.scale.setScalar(1.031)},M.push((qt,Dt)=>{let Rn=(me===2?1.65:1.563)+(.135+.051*(me%2))*Math.cos(.78*qt+me*2.51),mr=W+(me===2?.154:.383)*Math.sin(qt*(1.006+me*.123)+me*1.691);tt.position.set(mr,Rn,Se+.208),yt.scale.set(.093,qe-Rn,.069),yt.position.set(mr,(Rn+qe)*.5,Se+.095),ht>0&&(ht=Math.max(0,ht-Math.max(Dt,0)),bt.scale.setScalar(1.027+.257*(1-ht/.43)),ht===0&&(tt.material=ne,bt.visible=!1))}),$e(W,Se,.916,1.753,me===2?"#e197615e":"#34c8ce60"),N(W,.437,nt,2.342,.856,.309,1647403),N(W,.922,nt,2.365,.085,.637,10005178),N(W,.978,nt,2.231,.029,.566,1120542),N(W,.836,nt+.169,2.094,.024,.024,me===2?15770444:8122082,0,T),N(W-1.139,.319,nt+.125,.076,.619,.119,4543841),te(W,.521,nt+.172,.827,.293,0,282,102,as("LANE   0"+(me+1),"#182831","#cfe9e4",48,600)),ke(W+.93,1.028,nt,.061,.069,Ye),ke(W+.93,1.071,nt,.045,.037,me===2?15770444:8122082,T)});for(let W of[-1,1]){let me=W*6.511;Ke(me,1.341,10.921,.803,2.662,3.742,.072,1647403),pe(me,10.921,.823,3.756);for(let Se=0;Se<6;Se++)for(let De=0;De<2;De++){let qe=9.392+Se*.614,tt=.731+1.241*De;N(me-W*.433,tt,qe,.081,1.194,.577,4543841),N(me-W*.498,tt,qe+.186,.056,.251,.041,Ye),N(me-W*.481,tt+.466,qe,.012,.061,.414,He);for(let yt=0;yt<3;yt++)N(me-W*.477,tt-.44+yt*.051,qe,.017,.031,.32,1647403)}te(me-W*.485,3.18,10.932,3.612,.796,-W*tn,646,146,as("装 备 柜    /    LOCKERS","#142832","#b6f2ed",44));for(let Se=0;Se<14;Se++){let De=W*(1.399+Se*.355);N(De,1.85,p-.057,.322,3.67,.097,Se%2?Ye:1647403)}}te(0,3.674,p-.146,6.301,.795,yi,978,126,as("运 动 射 击    /    VIRTUAL  RANGE","#0e1d25","#b5ece8",52)),te(-3.901,1.926,p-.122,3.308,1.853,yi,571,326,(W,me,Se)=>{Nt(W,0,0,me,Se,"#0b1d28"),It(W,"计时挑战",32,59,44,"#ffd29c"),In(W,32,105,537,105,4,"#70ccc0"),It(W,"站在射击台前，瞄准移动圆靶。",32,164,32,"#eef9f1",500),It(W,"击中后靶心会亮起绿光。",32,218,32,"#eef9f1",500),It(W,"S P O R T    ·    0 1   —   0 5",32,288,20,"#70ccc0")});for(let W of[-3.744,0,3.744])Qe(W,10.61,4.365,3.45,.21,1647403,11857646);for(let W of[-4.049,4.049])N(W,o-.319,10.87,.102,.201,4.612,15770444,0,O),Ee(W,3.206,9.448,12447743,19,9);Ee(0,3.273,-5.338,13297663,42,14),Ee(0,3.033,3.529,16765857,29,12),Nt(Pe,-6.72,8.14,13.44,.082,"#eeb668"),Nt(Pe,-6.72,8.33,13.44,.024,"#d9ba79");for(let W=-14;W<=14;W++)In(Pe,.449*W,7.816,.449*W+.29,8.128,.157,"#e2a14e");for(let W of[-1,1])Nt(Pe,W*1.185,8.398,.044,2.776,"#59b1ac");oe("shoot","开始打靶挑战",0,9.26,1.921),b.push(ne,re,ne.map,re.map)}function Qt(){let nt=[9396309,3498341,8009266,5204054,13679753,11830849,14930856,5797254,4804708,9915190,10843474];ze(14800055,7491645,6306340),Le(15655370,6306340,5,.953,6.629,0),se(7554353,3352863);for(let D=-10;D<=10;D++)N(D*.759,o-.121,0,.125,.241,s,5124125,0,V),D%4===0&&N(D*.759,o-.248,0,.055,.02,s-.1,16768149,0,T);let _e=Ta(976,572);Nt(_e,0,0,976,572,"#241817");for(let D=0;D<6;D++){let ce=0;for(;ce<970;){let ve=5+v()*12,J=53+v()*32,xe=(D+1)*95;Nt(_e,ce,xe-J,ve-1,J,"#"+A(nt).toString(16)),Nt(_e,ce+1,xe-13,ve-3,6,"#d6bc8a"),Nt(_e,ce+1,xe-J+5,ve-3,3,"#c5b692"),ce+=ve}}let P=_(new Ci({map:Ea(_e)}),"夹层 · 藏书");function ee(D,ce,ve,J,xe,W=2.04){let me=Math.sign(D),Se=ve;N(D,1.34,ce,W,2.65,.518,6306340,Se,V),N(D-me*.281,1.329,ce,W-.107,2.47,.083,3481880,Se);for(let De=0;De<=6;De++){let qe=.122+.367*De;if(N(D-me*.322,qe,ce,W,.043,.584,12224080,Se,V),De===6)continue;let tt=-W*.5+.075;for(;tt<W*.5-.091;){let yt=.031+v()*.047,bt=.172+v()*.143,ht=.178+v()*.057,qt=ce+(tt+yt*.5),Dt=qe+.023,Rn=D-me*(.328+.5*ht);N(Rn,Dt+bt*.5,qt,yt-.003,bt,ht,A(nt),Se,B),N(D-me*(.33+ht),Dt+.045,qt,yt-.005,.033,.008,v()>.19?14010022:11241795,Se,B),v()>.56&&N(D-me*(.33+ht),Dt+bt-.026,qt,yt-.009,.009,.006,13014612,Se),tt+=yt}}for(let De of[-1,1])N(D-me*.295,1.239,ce+De*(W*.5-.027),.058,2.46,.599,12224080,Se,V);N(D-me*.282,2.488,ce,W,.309,.645,6306340,Se,V),N(D-me*.612,2.354,ce,W-.02,.023,.043,16767894,Se,T),te(D-me*.611,2.523,ce,W-.18,.212,Se,433,57,as("0"+xe+"   /   "+J,"#462d1e","#f9dd9e",35)),pe(D-me*.118,ce,.97,W),$(D-me*.199,ce,1.211,W,.789,.282)}for(let D of[-1,1]){let ce=D*6.695;N(ce,3.249,0,2.61,.22,s,12224080,0,V),N(D*5.424,3.275,0,.204,.36,s,6306340,0,V),N(D*5.422,3.086,0,.069,.029,s-.382,16771004,0,T),N(D*5.451,4.37,0,.097,.115,s,12224080,0,V);for(let ve=0;ve<=60;ve++)N(D*5.457,3.823,-8.928+ve*.296,.028,1.04,.029,Ne,0,O);for(let ve=0;ve<4;ve++){let J=-6.32+ve*4.069;if(ke(D*5.987,1.627,J,.182,3.254,6306340,V),ke(D*5.987,.153,J,.245,.306,13014612),ke(D*5.987,3.041,J,.264,.176,13014612),pe(D*5.987,J,.42,.42),$(D*5.987,J,.523,.539,.67,.31),D===1||ve%2===0){let xe=D*7.65;N(xe,4.694,J,.516,2.635,2.95,6306340,0,V),P.add(fe,xe-D*.262,4.686,J,2.821,2.439,1,de(-D*tn),15658990);for(let W=0;W<=6;W++)N(xe-D*.392,3.476+.403*W,J,.349,.055,2.946,12224080,0,V);for(let W of[-1,1])N(xe-D*.283,4.702,J+1.443*W,.47,2.64,.077,12224080,0,V)}}for(let ve=0;ve<3;ve++){let J=-4.674+ve*4.141,xe=D===1?["建 筑 与 工 程","医 学 与 健 康","交 通 运 输"][ve]:["文 学 与 艺 术","历 史 与 地 理","自 然 科 学"][ve];ee(D*7.462,J,-D*tn,xe,D===1?ve+4:ve+1,2.416),Qe(D*6.674,J,2.936,.137,2.28,13014612,16770220)}}N(0,3.211,p-.73,10.868,.275,1.46,12224080,0,V),N(0,3.213,p-1.464,10.86,.328,.109,6306340,0,V),N(0,3.046,p-1.464,10.706,.017,.045,16771500,0,T),N(0,4.354,p-1.417,10.816,.106,.104,12224080,0,V);for(let D=0;D<37;D++)N(-5.38+D*.298,3.839,p-1.421,.032,1.003,.034,Ne);for(let D of[-1,1])for(let ce=0;ce<2;ce++){let ve=D*(1.31+2.71*ce);P.add(fe,ve,4.779,p-.125,2.56,2.489,1,de(yi),16379095);for(let J=0;J<7;J++)N(ve,3.53+.413*J,p-.206,2.691,.067,.383,12224080,0,V);N(ve+D*1.301,4.772,p-.205,.075,2.543,.361,6306340,0,V)}N(0,3.299,u+.091,10.892,6.597,.18,6306340,0,V);for(let D=-30;D<=30;D++)N(D*.17,3.241,u+.209,.054,6.4,.07,8540984,0,V);N(0,2.76,u+.342,6.19,5.519,.213,13014612,0,O),te(0,2.798,u+.459,6.063,5.323,0,903,793,(D,ce,ve)=>{Nt(D,0,0,ce,ve,"#12352f"),D.strokeStyle="#b79661",D.lineWidth=3,D.beginPath(),D.arc(ce/2,261,210,yi,Co),D.stroke();for(let J=0;J<4;J++){let xe=108+J*23;D.beginPath(),D.moveTo(ce/2-98,xe+51),D.quadraticCurveTo(ce/2-31,xe+39,ce/2,xe+82),D.quadraticCurveTo(ce/2+31,xe+39,ce/2+98,xe+51),D.stroke()}It(D,"中 南 大 学 图 书 馆",ce/2,337,68,"#f3d3a2",600,"center",'"STSong","SimSun",serif'),It(D,"CENTRAL SOUTH UNIVERSITY  ·  LIBRARY",ce/2,405,24,"#e1c498",500,"center"),In(D,259,460,644,460,2,"#bc9c70"),It(D,"知 行 合 一      经 世 致 用",ce/2,529,36,"#efdaac",500,"center");for(let J=0;J<13;J++)D.strokeStyle="#386252",D.lineWidth=2,D.beginPath(),D.moveTo(0,611+14*J),D.bezierCurveTo(155,511+18*J,241,789+6*J,496,641+13*J),D.bezierCurveTo(688,543+16*J,777,682+11*J,903,594+11*J),D.stroke()});for(let D of[-1,1]){for(let ce=0;ce<3;ce++)N(D*(3.766+.462*ce),3.232,u+.294,.059,5.877,.073,13014612,0,O);z(D*4.326,u+1.626,1.828,0,12032109)}ge(0,6.056,u+.366,0,.419);let ne=-6.061;Ke(0,.509,ne,5.83,.991,.967,.103,6306340,V),Ke(0,1.056,ne,6.014,.117,1.091,.054,15655370),N(0,.129,ne+.491,5.624,.034,.034,13014612,0,O),N(0,.934,ne+.494,5.636,.038,.027,16768920,0,T),te(0,.541,ne+.499,3.06,.546,0,699,125,as("借 阅 服 务    /    LOANS","#462f20","#f6d59c",53)),pe(0,ne,6.09,1.112),$(0,ne,6.173,1.253,.82,.209);for(let D of[-1,1]){let ce=1.833*D;N(ce,1.302,ne,.071,.371,.074,He),N(ce,1.497,ne,.623,.395,.054,Ye,0,C,-.125),te(ce,1.506,ne+.029,.581,.335,0,255,149,(ve,J,xe)=>{Nt(ve,0,0,J,xe,"#0c413d"),It(ve,"图书检索",19,34,28,"#f2d39b"),Nt(ve,18,66,212,23,"#d7e3dd"),It(ve,"书名  /  作者  /  索书号",19,114,15,"#a7ccc4",400)},-.125);for(let ve=0;ve<4;ve++)be((1.211+ve*.009)*D,1.116+.043*ve,ne+.178,.247,.341,.041,A(nt));z(2.55*D,ne,.321,1.114,1588536)}Ae(13,0,ne-.919,yi),oe("read","借阅图书",0,ne+1.267,2.249);function re(D,ce){ke(D,.808,ce,.121,.027,13014612,O),ke(D,.999,ce,.021,.381,13014612,O),we([D,1.195,ce-.159],[D,1.195,ce+.159],.013,13014612,O,U);for(let ve of[-1,1])we([D,1.18,ce+ve*.159],[D,1.296,ce+ve*.159],.013,13014612,O);Ke(D,1.312,ce,.197,.135,.324,.064,2384198),N(D,1.241,ce,.163,.016,.29,16768928,0,T),ye(D,1.24,ce+.174,.02,13014612,O)}for(let D of[-1,1])for(let ce of[0,1]){let ve=3.02*D,J=-1.868+ce*5.066;N(ve,.739,J,1.482,.099,3.952,13080668,0,V),N(ve,.629,J,1.329,.158,3.882,6306340,0,V),pe(ve,J,1.482,3.96),$(ve,J,1.742,4.21,.399,.41);for(let xe of[-1,1])for(let W of[-1,1])N(ve+.606*xe,.327,J+1.779*W,.122,.652,.117,6306340,0,V);for(let xe=-1;xe<=1;xe++){let W=J+xe*1.278;re(ve,W);for(let me of[-1,1]){let Se=ve+me*1.019;N(Se,.394,W,.531,.079,.531,6306340,0,V),Ke(Se,.445,W,.534,.072,.532,.035,3629394),N(Se+me*.207,.751,W,.076,.51,.571,6306340,0,V),Ke(Se+me*.18,.852,W,.131,.248,.537,.043,3496787);for(let qe of[-1,1])for(let tt of[-1,1])N(Se+.197*qe,.192,W+tt*.208,.047,.384,.048,6306340);pe(Se,W,.518,.561),$(Se,W,.587,.573,.38,.19);let De=me===D&&xe===0||me!==D&&xe===(ce?1:-1)&&D===1;if(De&&Ae(8+Math.floor(7*v()),Se,W,me*tn,!0),De||v()>.52){let qe=ve+.419*me;be(qe,.79,W,.281,.231,.041,A(nt)),De&&(be(qe,.834,W-.031,.239,.18,.018,16050897),Oe(qe+.066,.79,W+.338,A([1588536,13014612,9935258])))}}}Qe(ve,J,3.65,.197,3.76,6306340,16774359),D===-1&&oe("sit","入座阅读",-1.104,J,1.045,tn,[-2.004,J,tn])}for(let D of[-3.241,2.926])for(let ve of[1.19,.97]){let J=4.769+(ve-1)*1.73;ye(0,J,D,ve,13014612,O,0,tn),ye(0,J-.069,D,ve*.981,16772029,T,0,tn);for(let xe=0;xe<5;xe++){let W=xe*Co/5;ke(Math.cos(W)*ve,(J+o)/2,D+Math.sin(W)*ve,.012,o-J,Ne,O)}}for(let D of[-3.188,2.877])Ee(0,4.262,D,16768939,53,12);Ee(0,3.723,-6.948,16763772,31,8);for(let D of[-1,1])Ee(D*5.233,2.793,.038,16768427,13,7.63);for(let D of[-1.241,1.241])Nt(Pe,D-.013,-5.335,.026,13.911,"#9e7f4b");oe("read","翻阅书架",5.947,-.539,1.445,-tn),oe("read","翻阅书架",-5.947,-.539,1.445,tn),oe("read","翻阅书架",5.947,3.624,1.445,-tn),oe("read","翻阅书架",-5.947,3.624,1.445,tn)}let yn={value:0},Tt={class:ut,cafe:xt,library:Qt,range:Lt}[n];Tt?Tt():am(n,{group:d,shell:ze,windows:Le,door:se,strip:Qe,wallClock:ge,plant:z,box:N,post:ke,rod:we,ring:ye,panel:te,fill:Nt,text:It,line:In,disk:Pi,spot:oe,person:Ae,block:pe,shadow:$,laptop:Ce,tumbler:Oe,wood:V,shine:O,glow:T,volume:be},t);let Jt=new Tn(r,s),Yt=new Hn({map:Ea(Pe),specular:n==="range"?2633008:4670781,shininess:31}),un=new pt(Jt,Yt);un.rotation.x=-tn,un.name="地坪 · 静态阴影",d.add(un);for(let Fe of R)Fe.flush(d);if(n!=="range"){let Fe=Kv(d,r,s,o,yn);b.push(Fe)}let Sn=new Set(b);d.traverse(Fe=>{Fe.isMesh&&(Sn.add(Fe.geometry),Sn.add(Fe.material),Fe.material.map&&Sn.add(Fe.material.map))});for(let Fe of R)Sn.has(Fe.material)||(Fe.material.map&&Fe.material.map.dispose(),Fe.material.dispose());function pr(Fe=0,Xe=0,Be=15){for(let We of x)We(Be);for(let We of M)We(Fe,Xe)}function nn(){d.removeFromParent();for(let Fe of Sn)Fe.dispose();Sn.clear()}return pr(),{group:d,spawn:g,bounds:y,boxes:h,spots:m,people:S,targets:w,update:pr,dispose:nn}}function Kv(n,e,t,i,r){let o=new Uint8Array(4194304),a=1024/e,c=1024/t,l=255/i,f=new Float32Array(3),u=new Float32Array(3),p=new Float32Array(3),d=1.86,g=.66;function y(x,M,v,A,R){let b=f,_=u,C=p,B=x[3*M+1],V=x[3*v+1],O=x[3*A+1];if(!R&&Math.min(B,V,O)>2.732)return;C[0]=B*l,C[1]=V*l,C[2]=O*l,b[0]=(x[3*M]+R*B*d)*a+1024*.5,b[1]=(x[3*v]+R*V*d)*a+1024*.5,b[2]=(x[3*A]+R*O*d)*a+1024*.5,_[0]=(x[3*M+2]+R*B*g)*c+1024*.5,_[1]=(x[3*v+2]+R*V*g)*c+1024*.5,_[2]=(x[3*A+2]+R*O*g)*c+1024*.5;let Y=b[1]-b[0],T=b[2]-b[0],k=_[1]-_[0],U=_[2]-_[0],Q=Y*U-T*k;if(Math.abs(Q)<.01)return;let ie=Math.max(0,Math.floor(Math.min(b[0],b[1],b[2]))),Te=Math.min(1023,Math.ceil(Math.max(b[0],b[1],b[2]))),fe=Math.max(0,Math.floor(Math.min(_[0],_[1],_[2]))),j=Math.min(1023,Math.ceil(Math.max(_[0],_[1],_[2]))),ae=U/Q,K=-T/Q,he=-k/Q,le=Y/Q;for(let H=fe;H<=j;H++){let de=ie+.5-b[0],N=H+.5-_[0],Ke=ae*de+K*N,ke=he*de+le*N,q=(H*1024+ie)*4+R;for(let we=ie;we<=Te;we++,Ke+=ae,ke+=he,q+=4){if(Ke<0||ke<0||Ke+ke>1)continue;let ye=C[0]+Ke*(C[1]-C[0])+ke*(C[2]-C[0]);ye>o[q]&&(o[q]=Math.min(255,ye+.5))}}}let h=new uo(o,1024,1024,Ri);h.minFilter=h.magFilter=Gi,h.needsUpdate=!0;let m={value:new X(e,i,t)};for(let x of n.children)if(!(!x.isMesh||x.material.transparent||x.material.isMeshBasicMaterial)){if(x.geometry.isBufferGeometry&&x.geometry.attributes.color){let M=x.geometry.attributes.position.array,v=x.geometry.index.array;for(let A=0;A<v.length;A+=3)y(M,v[A],v[A+1],v[A+2],0),y(M,v[A],v[A+1],v[A+2],1)}x.material.customProgramCacheKey=()=>"roam-interior-v2",x.material.onBeforeCompile=M=>{M.uniforms.roomDepth={value:h},M.uniforms.roomSize=m,M.uniforms.roomSun=r;let v=`varying vec3 pRoom; varying vec3 nRoom;
`;M.vertexShader=v+M.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        pRoom=(modelMatrix*vec4(transformed,1.0)).xyz;
        nRoom=mat3(modelMatrix)*normal;`),M.fragmentShader=v+`
        uniform sampler2D roomDepth;
        uniform vec3 roomSize;
        uniform float roomSun;
        float roomContact(vec2 coord,float height){
          float diff=texture2D(roomDepth,coord).r*roomSize.y-height;
          return smoothstep(.025,.105,diff)*(1.-.54*smoothstep(.38,1.9,diff));
        }
        float roomLight(vec2 coord,float height){
          return 1.-smoothstep(.062,.105,texture2D(roomDepth,coord).g*roomSize.y-height);
        }
      `+M.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 nr=normalize(nRoom);
        vec3 p=pRoom+nr*.022;
        vec2 uvR=p.xz/roomSize.xz+.5;
        vec2 da=vec2(.028,.016)/roomSize.xz;
        vec2 db=vec2(-.019,.03)/roomSize.xz;
        float high=roomContact(uvR,p.y);
        float occ=high*.32+.17*(roomContact(uvR+da,p.y)+roomContact(uvR-da,p.y)+roomContact(uvR+db,p.y)+roomContact(uvR-db,p.y));
        occ*=.13+.57*max(nr.y,0.);
        if(pRoom.y<.01)occ=dot(texture2D(roomDepth,uvR).ba,vec2(.64,.29));
        vec2 rayPixel=(p.xz+p.y*vec2(1.86,.66))/roomSize.xz+.5;
        vec2 a1=vec2(.012,.009)/roomSize.xz;
        vec2 a2=vec2(-.009,.012)/roomSize.xz;
        float lit=.25*(roomLight(rayPixel+a1,p.y)+roomLight(rayPixel-a1,p.y)
                        +roomLight(rayPixel+a2,p.y)+roomLight(rayPixel-a2,p.y));
        lit*=1.-smoothstep(.97,1.,max(rayPixel.x,rayPixel.y));
        float incidence=max(0.,dot(nr,normalize(vec3(-1.86,1.,-.66))));
        float vgn=1.-.22*exp(-max(0.,p.y)*4.)-.13*exp(-max(0.,roomSize.y-p.y)*4.);
        outgoingLight*=vgn*(.836-.476*occ);
        outgoingLight+=vec3(1.,.833,.539)*roomSun*lit*incidence*diffuseColor.rgb;
        #include <opaque_fragment>`)}}let S=new Uint8Array(1024*1024);for(let x=0;x<o.length;x+=4)o[x+2]=Math.min(o[x]*11,255),o[x+3]=Math.min(o[x]*24,255);function w(x,M){let v=1/(M*2+1);for(let A=0;A<1024;A++){let R=0,b=A*1024;for(let _=0;_<M;_++)R+=o[4*(b+_)+x];for(let _=0;_<1024;_++)_+M<1024&&(R+=o[4*(b+_+M)+x]),_>M&&(R-=o[4*(b+_-M-1)+x]),S[b+_]=R*v+.5}for(let A=0;A<1024;A++){let R=0;for(let b=0;b<M;b++)R+=S[A+b*1024];for(let b=0;b<1024;b++)b+M<1024&&(R+=S[A+(b+M)*1024]),b>M&&(R-=S[A+(b-M-1)*1024]),o[4*(A+b*1024)+x]=R*v+.5}}return w(2,10),w(2,7),w(3,3),h}var Ws=Math.PI,Ca=Ws*.5,qs=Ws*2,rn=Math.sin,Dn=Math.cos,ar=cn.clamp,Aa=(n,e,t)=>n+(e-n)*t,On=(n=0,e=0,t=0)=>new X(n,e,t),pn=1713715,Nl=989474,$i=1581099,Mn=3722939,Em=16278329,cs=15591900,_t=[.83,.02,0],vt=[.3,.49,.008],Pt=[.28,.2,.012],mt=[.75,.06,.008],us=[.13,.34,.03],Yi=[.47,.06,.1],Zn=[.21,.06,1.22],oh=[.19,.08,2.6],Jv=On(0,1,0),hm=On(0,-1,0),sd=new Map;function Am(n){return typeof n!="number"?n:(sd.has(n)||sd.set(n,new st(n)),sd.get(n))}var gn=(n,e)=>Am(n).clone().multiplyScalar(e);function Cm(n=!1){let e=new ln({vertexColors:!0,roughness:1,metalness:0});return e.name=n?"前景道具 · 拉丝与漆面":"行旅 · 校园装备",e.customProgramCacheKey=()=>n?"roam_foreground_v2":"roam_outfit_v2",e.onBeforeCompile=t=>{t.vertexShader=`attribute vec3 finish; varying vec3 finishV;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
finishV = finish;`),n&&(t.uniforms.propFit=ah,t.vertexShader=`uniform float propFit; varying vec3 propCoord;
`+t.vertexShader.replace("#include <project_vertex>",`
    #include <project_vertex>
    propCoord = position;
    gl_Position.xy*=propFit;
    gl_Position.z=mix(-gl_Position.w,gl_Position.z,.12);`),t.fragmentShader=`varying vec3 propCoord;
`+t.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    if (abs(finishV.y-.183)<.001) {
      float d=propCoord.y+sin(19.*propCoord.z+propCoord.x*9.)*.0018+propCoord.x*.135;
      float t=d*1575.+1.27*sin(35.*propCoord.z)+sin(d*3227.);
      float contrast=1.-smoothstep(.7,3.,fwidth(d)*1575.);
      diffuseColor.rgb*=.91+.08*sin(d*290.)+contrast*(.075*sin(t)+.061*cos(.7*t));
    }`).replace("#include <opaque_fragment>",`
    vec3 rayV=normalize(vViewPosition);
    vec3 skyV=reflect(-rayV,normal);
    float edge=pow(clamp(1.-dot(rayV,normal),0.,1.),3.);
    float polish=(1.-finishV.x)*(1.-finishV.x);
    float glow=smoothstep(.02,.62,skyV.y)*.029+.105*pow(max(0.,dot(skyV,vec3(-.81,.48,.335))),16.);
    outgoingLight+=vec3(.53,.78,1.)*(polish*glow+edge*(.022+.105*polish));
    outgoingLight+=diffuseColor.rgb*.058;
    #include <opaque_fragment>`)),t.fragmentShader=`varying vec3 finishV;
`+t.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=finishV.x;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=finishV.y; totalEmissiveRadiance+=diffuseColor.rgb*finishV.z;`)},e}var ah={value:1},Rm=Cm(),jv=Cm(!0),od=new Map,ad=new Map;function kl(n,e){return od.has(n)||od.set(n,e()),od.get(n)}var Qv=kl("box",()=>new en(1,1,1)),zn=[Ca,0,0],Xs=[0,0,Ca],at=[0,0,0],fm=[1,1,1],cd=class{constructor(){this.xyz=[],this.rgb=[],this.nrm=[],this.idx=[],this.fin=[],this.rig=[],this.org=On(),this.joint=-1}anchor(e,t){this.joint=e.indexOf(t),t.updateWorldMatrix(!0,!1),this.org.setFromMatrixPosition(t.matrixWorld)}point(e,t,i,r,s,o,a,c){this.xyz.push(e+this.org.x,t+this.org.y,i+this.org.z),this.nrm.push(r,s,o),a=Am(a),this.rgb.push(a.r,a.g,a.b),this.fin.push(c[0],c[1],c[2]),this.joint>=0&&this.rig.push(this.joint,0,0,0)}add(e,t,i,r,s=_t,o=at){let a=o.isQuaternion?o:new Bn().setFromEuler(new Gn(...o)),c=e.attributes.position,l=e.attributes.normal,f=On(),u=On(),p=this.xyz.length/3;for(let d=0;d<c.count;d++)f.set(c.getX(d)*i[0],c.getY(d)*i[1],c.getZ(d)*i[2]).applyQuaternion(a),u.set(l.getX(d)/i[0],l.getY(d)/i[1],l.getZ(d)/i[2]).normalize().applyQuaternion(a),this.point(t[0]+f.x,t[1]+f.y,t[2]+f.z,u.x,u.y,u.z,r,s);if(e.index)for(let d of e.index.array)this.idx.push(d+p);else for(let d=0;d<c.count;d++)this.idx.push(d+p)}box(e,t,i,r=_t,s=at,o=0){if(o>0){let a=kl("box"+[t,o].join(","),()=>new Os(...t,1,o));this.add(a,e,fm,i,r,s)}else this.add(Qv,e,t,i,r,s)}ball(e,t,i,r=_t,s=at,o=8){let a=kl("sphere"+o,()=>new Ai(1,o,Math.max(4,Math.round(o*.56))));this.add(a,e,t,i,r,s)}cyl(e,t,i,r,s=_t,o=at,a=14,c=1){let l=kl("cyl"+a+"-"+c,()=>new wn(c,1,1,a));this.add(l,e,[t,i,t],r,s,o)}ring(e,t,i,r,s=vt,o=at,a=24,c=6,l=qs){let f=kl("ring"+[t,i,a,c,l].join(","),()=>new rr(t,i,c,a,l));this.add(f,e,fm,r,s,o)}rod(e,t,i,r,s=_t,o=8,a=1){let c=On(...t).sub(On(...e)),l=c.length();if(l<1e-6)return;let f=c.multiplyScalar(.5).add(On(...e));this.cyl(f.toArray(),i,l,r,s,new Bn().setFromUnitVectors(Jv,c.sub(On(...e)).normalize()),o,a)}line(e,t,i,r=_t,s=6){for(let o=1;o<e.length;o++)this.rod(e[o-1],e[o],t,i,r,s)}loft(e,t,i=_t,r=12){let s=this.xyz.length/3;for(let a=0;a<e.length;a++){let c=e[a],l=e[Math.max(a-1,0)],f=e[Math.min(a+1,e.length-1)];for(let u=0;u<r;u++){let p=u*qs/r,d=rn(p),g=Dn(p),y=On(d/c[1],0,g/c[2]);if(y.y=-(y.x*((f[1]-l[1])*d+(f[5]||0)-(l[5]||0))+y.z*((f[2]-l[2])*g+(f[3]||0)-(l[3]||0)))/Math.max(1e-4,f[0]-l[0]),y.normalize(),this.point((c[5]||0)+c[1]*d,c[0],(c[3]||0)+c[2]*g,y.x,y.y,y.z,gn(t,c[4]??1),i),a>0){let h=s+(a-1)*r+u,m=s+(a-1)*r+(u+1)%r;this.idx.push(h,m,h+r,m,m+r,h+r)}}}let o=s+(e.length-1)*r;for(let a=1;a<r-1;a++)this.idx.push(s,s+a+1,s+a,o,o+a,o+a+1)}bake(){let e=new Wt;for(let[t,i]of[["position",this.xyz],["normal",this.nrm],["color",this.rgb],["finish",this.fin]])e.setAttribute(t,new St(i,3));if(e.setIndex(this.idx),this.rig.length){let t=new Float32Array(this.rig.length);for(let i=0;i<t.length;i+=4)t[i]=1;e.setAttribute("skinIndex",new co(this.rig,4)),e.setAttribute("skinWeight",new an(t,4))}return e.computeBoundingSphere(),e}};function ud(n,e){if(!ad.has(n)){let t=new cd;e(t),ad.set(n,t.bake())}return ad.get(n)}function Tr(n,e,t=!1){let i=new pt(ud(n,e),t?jv:Rm);return i.castShadow=i.receiveShadow=!t,t&&(i.renderOrder=39,i.frustumCulled=!1),i.name=n,i}function Di(n,e,t=0,i=0,r=0){return e.position.set(t,i,r),n.add(e),e}function ch(n){let e=new kt;return e.name=n,e}var e_=[[1595747,1583931,1516854,Mn,2505035],[15128761,2572901,2563888,15167060,9983815],[8791871,2106936,2892320,15981468,3555415],[2570078,5591109,2629164,13757679,3420474],[10338761,3160913,3679796,16315611,3495015],[7570771,2107705,2826540,15123296,1977386],[14722432,3750218,5321510,10107961,15457734],[15789803,4018802,2104616,3372423,3162201],[3229020,12293487,3287089,14053985,8607545],[4613468,3224384,4732209,9165508,1649453],[12305108,3295579,2368564,3231872,10051390],[14257463,1848904,2169123,3826040,2699579],[3229846,3356229,3744554,16242348,2568774]];function t_(n){let[e,t,i,r,s]=e_[n],o=[15578768,15182467,13798757,15710871,15844518][n%5],a=[1,3,4,6,9,11].includes(n);return{top:e,pants:t,hair:i,trim:r,bag:s,skin:o,s:n,woman:a,cap:n%5===0,pack:n%4!==2,hood:n%4===1}}function n_(n,e){let{skin:t,hair:i,s:r,cap:s,trim:o,woman:a}=e;n.loft([[-.005,.043,.044,-.023,.71],[.019,.079,.078,-.021,.92],[.092,.106,.098,-.016],[.151,.105,.109,-.009],[.208,.072,.08],[.218,.025,.027]],t,mt,14);let c=gn(i,.6);for(let l of[-1,1])n.ball([l*.102,.088,-.002],[.015,.025,.017],t,_t,at,6),n.ball([l*.042,.103,-.105],[.014,.018,.006],c,mt,[0,-l*.4,0],8),n.ball([l*.04,.109,-.112],[.004,.004,.002],cs,Yi,at,5),n.rod([l*.024,.134,-.115],[l*.061,.134,-.097],.0045,i,_t,5,.75),a&&n.ball([l*.055,.076,-.099],[.021,.008,.004],15308675,_t,[0,-l*.5,0],6),r%4===3&&n.ring([l*.044,.099,-.118],.035,.0036,pn,Pt,[0,-l*.14,0],12,4);r%4===3&&n.box([0,.101,-.12],[.023,.005,.006],pn,vt),n.ball([0,.08,-.111],[.012,.014,.012],gn(t,.87),_t,at,6);for(let l of[-1,1])n.rod([0,.047,-.109],[l*.023,.05,-.106],.0034,9128002,_t,5,.7);n.ball([0,.16,.011],[.116,.094,.123],i,_t,at,12),n.ball([0,.103,.06],[.107,.095,.075],i,_t,at,10);for(let l=-1;l<2;l++)n.ball([.059*l,.184-l*.013,-.089],[.065,.047,.044],gn(i,1+l*.12),_t,[.11,-l*.44,-.31],8);a&&r%3!==1?n.loft([[-.073,.104,.074,.07,.58],[-.059,.124,.08,.06],[.06,.127,.109,.035],[.166,.112,.1,.028]],i,_t,10):a&&(n.ball([0,.201,.125],[.074,.068,.06],i,_t,at,10),n.ball([0,.104,.15],[.046,.121,.048],gn(i,.94),_t,[-.24,0,-.22]),n.ball([0,.184,.143],[.056,.025,.04],o,_t));for(let l of[-1,1])n.ball([.098*l,.14,-.023],[.02,a?.091:.058,.067],gn(i,.86),_t,[0,l*.17,0],8);s&&(n.loft([[.159,.126,.126,.004,.72],[.176,.132,.14,0],[.216,.12,.128],[.25,.082,.081],[.264,.025,.029]],e.bag,_t),n.ball([0,.168,-.12],[.12,.012,.091],e.bag,_t,[-.1,0,0],12),n.ball([0,.266,0],[.012,.01,.012],o,Pt),n.box([0,.206,-.136],[.035,.029,.006],o,Yi,[-.27,0,.78]))}function i_(n,e,t,i){let{s:r,skin:s,hair:o,top:a,pants:c,trim:l,bag:f,woman:u,pack:p,hood:d}=e;if(n.ball([0,.545,0],[.066,.099,.069],gn(s,.82),mt),n.loft([[-.012,.181,.117,0,.58],[.043,.192,.13],[.083,.187,.119],[.179,u?.148:.166,.101,0,.88],[.343,.187,.125,-.009],[.443,.215,.116],[.486,.204,.101],[.52,.124,.084],[.532,.075,.071]],a),n.loft([[-.01,.193,.124,0,.74],[.037,.197,.132,0,.72]],a,_t),n.cyl([0,.515,0],.107,.044,gn(a,.62),_t,at,14,.9),n.cyl([0,.541,0],.084,.013,l,_t,at,14),d){n.ball([0,.493,.08],[.189,.084,.119],gn(a,.78),_t);for(let g of[-1,1])n.line([[g*.03,.524,-.09],[g*.032,.459,-.125],[g*.046,.334,-.135]],.0055,cs,_t,5),n.cyl([g*.046,.33,-.135],.0068,.022,l,Pt,at,6)}else n.line([[0,.037,-.124],[0,.179,-.106],[0,.343,-.137],[0,.45,-.121],[0,.529,-.1]],.0046,gn(a,.48),mt,5),n.box([0,.395,-.137],[.008,.034,.007],l,Pt),r%3===2&&n.box([0,.353,-.131],[.22,.051,.009],l,_t);if(n.box([.075,.39,-.123],[.037,.037,.006],l,_t,[0,-.27,.785]),!!p){n.anchor(t,i),n.box([0,.264,.147],[.286,.409,.14],f,_t,at,.042),n.box([0,.215,.219],[.245,.235,.075],gn(f,1.32),mt,at,.025),n.box([0,.289,.26],[.203,.01,.009],gn(f,.48),mt),n.box([.071,.28,.267],[.009,.032,.008],l,Pt,[0,0,-.14]),n.box([0,.382,.22],[.07,.04,.008],l,_t,at,.004),n.box([-.016,.382,.225],[.016,.016,.004],f,_t,[0,0,.785]);for(let g=0;g<3;g++)n.box([.011,.371+g*.009,.225],[.027,.004,.004],f,_t);if(n.box([0,.19,.259],[.219,.017,.008],gn(f,.64),mt),r===0){for(let g of[-1,1])n.box([g*.081,.19,.265],[.034,.009,.005],Mn,Yi),n.rod([g*.121,.121,.238],[g*.121,.314,.238],.003,5466233,mt);n.box([-.076,.239,.261],[.044,.029,.007],14190420,mt,[0,0,.131],.003),n.box([-.076,.239,.266],[.032,.005,.004],cs,Yi,[0,0,.131])}for(let g of[-1,1])n.line([[g*.087,.423,.16],[g*.12,.515,.05],[g*.12,.505,-.063],[g*.125,.367,-.105],[g*.157,.157,-.059],[g*.139,.094,.116]],.022,gn(f,.91),_t,6),n.box([g*.14,.252,-.085],[.047,.035,.042],l,mt,[.16,-g*.3,g*.12])}}function r_(n,e,t){let{skin:i,pants:r,trim:s,top:o,s:a}=e,c=a===0?15589324:o,l=f=>n.anchor(t.bones,f);l(t.leg),n.loft([[-.45,.054,.06,0,.7],[-.423,.072,.075],[-.274,.075,.08],[.031,.095,.109],[.064,.062,.061,0,.74]],r,_t,9),l(t.calf),n.loft([[-.37,.046,.052,0,.76],[-.329,.054,.057],[-.192,.069,.074,.01],[-.025,.068,.072],[.03,.063,.063,0,.88]],r,_t,9),n.cyl([0,-.379,0],.045,.093,cs,_t,at,8),n.cyl([0,-.368,0],.047,.012,s,_t,at,8),a%3===0&&(n.rod([t.a*.065,-.056,0],[t.a*.055,-.318,0],.008,gn(r,2.1),_t,5),n.rod([t.a*.064,-.039,.023],[t.a*.055,-.322,.02],.008,gn(r,2.1),_t,5)),l(t.foot),n.loft([[-.082,.056,.126,-.052,.81],[-.072,.061,.133,-.054],[-.053,.061,.136,-.054]],cs,mt,10),n.loft([[-.052,.06,.135,-.055,.79],[-.016,.056,.116,-.047],[.018,.049,.062,0],[.029,.046,.055,0,.76]],a%2===0?gn(r,1.4):cs,_t,10),n.rod([t.a*.054,-.043,-.074],[t.a*.051,-.013,-.022],.009,s,_t,6),n.rod([-.033,.003,-.09],[.033,.003,-.09],.007,cs,_t,5),l(t.arm),n.loft([[-.319,.052,.052,0,.8],[-.276,.067,.066],[-.075,.077,.076],[.009,.074,.07],[.05,.05,.052],[.068,.019,.025]],c,_t,9),n.cyl([0,-.132,0],.078,.047,s,_t,at,9),a===0&&n.cyl([0,-.17,0],.077,.018,o,_t,at,9),l(t.fore),n.loft([[-.267,.048,.046,0,.84],[-.22,.058,.057],[-.165,.061,.061],[-.024,.064,.064],[.02,.053,.052]],c,_t,9),n.cyl([0,-.249,0],.056,.042,gn(o,.74),_t,at,9),l(t.hand),n.ball([0,-.045,0],[.038,.076,.041],a===0?$i:i,mt,at,8),n.ball([-t.a*.02,-.04,-.032],[.021,.039,.018],a===0?pn:i,mt,[-.21,0,0],6)}var Ro=On(),dm=On(),ld=On(),pm=On(),s_=new Bn,mm=new Bn,Li=On();function gm(n,e,t,i,r,s,o){Ro.copy(i).sub(n.position);let a=ar(Ro.length(),Math.abs(s-o)+.001,s+o-1e-4);Ro.normalize(),dm.copy(r).addScaledVector(Ro,-r.dot(Ro)).normalize();let c=(s*s+a*a-o*o)/(2*a);ld.copy(Ro).multiplyScalar(c).addScaledVector(dm,Math.sqrt(Math.max(0,s*s-c*c))),pm.copy(Ro).multiplyScalar(a).sub(ld).normalize(),n.quaternion.setFromUnitVectors(hm,ld.normalize()),e.quaternion.setFromUnitVectors(hm,pm),t.quaternion.copy(e.quaternion).invert(),e.quaternion.premultiply(s_.copy(n.quaternion).invert())}var o_=On(0,0,-1);function a_(n,e){let t=-e*.27,i=.285*n;return[Dn(t)*i+.105*rn(t),1.057,-.56+.105*Dn(t)-rn(t)*i]}var xm={1:[[.111,.347,-.357],[.18,.305,-.324]],2:[[-.002,.427,-.519],[.156,.38,-.249]],3:[[.038,.399,-.492],[.105,.412,-.492]],4:[[-.077,.512,-.344],[.111,.515,-.34]],5:[[.024,.326,-.29],[.159,.339,-.275]]};function l_(n,e,t,i){switch(e){case 1:n.position.set(.159,.337,-.357),n.rotation.set(-.09,-.17,.06);break;case 2:n.position.set(.122,.43,-.343),n.rotation.set(-.13+t*.16,.39,-.06);break;case 3:n.position.set(.084,.446,-.508),n.rotation.set(-.06+t*.24,.1,.02);break;case 4:n.position.set(.009,.487+i*.075,-.347),n.rotation.set(-.11,0,0);break;case 5:n.position.set(.095,.319+i*.226,-.285+i*.1),n.rotation.set(.035+i*.77,0,0);break}}var ym=.423,vm=.414,_m=.294,bm=.27;function Br(n=0){let e=n===0?0:1+(Math.abs(Math.trunc(n))-1)%12,t=t_(e),i=ch(e===0?"行者 · 玩家":"同学 "+n),r=[];function s(w,x,M=0,v=0,A=0){let R=new ca;return r.push(R),R.name=w,x&&Di(x,R,M,v,A),R}let o=s("骨盆"),a=s("肩背",o),c=s("颈",a,0,.566,-.007),l=s("行囊",a),f=[-1,1].map(w=>{let x=w<0?"左":"右",M=s(x+"髋",o,.089*w),v=s(x+"膝",M,0,-ym),A=s(x+"足",v,0,-vm),R=s(x+"肩",a,.21*w,.456,0),b=s(x+"肘",R,0,-_m),_=s(x+"腕",b,0,-bm);return{a:w,leg:M,calf:v,foot:A,arm:R,fore:b,hand:_,bones:r,pole:On(w*.37,0,1)}}),u=ud("student"+e,w=>{w.anchor(r,o),w.ball([0,.032,0],[.181,.103,.106],t.pants),w.anchor(r,a),i_(w,t,r,l),w.anchor(r,c),n_(w,t);for(let x of f)r_(w,t,x)}),p=Di(i,new rl(u,Rm));p.add(o),p.castShadow=!0,p.receiveShadow=!0,p.bind(new sl(r)),p.boundingSphere=new Ei(On(0,.86,0),1.24);let d=e===0?1:(t.woman?.949:1.004)+.026*rn(n*31.17),g=e===0?0:n*2.4,y=0,h=null,m={};function S(w={}){let{time:x=0,speed:M=0,dt:v=0,turn:A=0,ride:R=!1,sit:b=!1,jump:_=!1,chat:C=!1,kick:B=0,aim:V=0}=w,O=!R&&e===0&&w.item||0;O!==y&&(h&&(h.visible=!1),xm[O]?(h=m[O]||=Di(a,Lm(O)),h.visible=!0):h=null,y=O),h&&l_(h,O,B,V);let Y=R?1:d;p.scale.set(Y,Y,Y),l.scale.setScalar(b?.001:1);let T=x+n*1.974,k=.005*rn(T*2.7),U=w.run?1:ar((Math.abs(M)-2.48)/2,0,1),Q=R||b||_?0:ar(Math.abs(M)*.84,0,1),ie=.286+U*.145;g=(g+ar(v,0,.12)*qs*ar(M/(ie*4),-2.46,2.46))%qs;let Te=rn(g),fe=Dn(g*2),j=Q*(.012+.024*U),ae=R?.807:b?.45/Y+.067:_?.913:.903-Q*(.029+.064*U)+fe*j+U*Q*.043*Te**6;o.position.set(Q*.022*Dn(g),ae,R?.105:0),a.rotation.set(R?-.129:b?-.02:-.032-Q*(.02+.127*U)+k,R?-.21*A:-Te*Q*.098,R?A*.085:.016*Q*Dn(g)),mm.copy(a.quaternion).invert(),c.rotation.set((R?.12:.032)+(C?.127*rn(8.9*T):k),R?-.37*A:C?.105*rn(3*T):.147*rn(.96*T)+Te*.086*Q,.03*Dn(2*T));for(let K of f){let he=K.a,le=g+(he===1?0:Ws),H=rn(le),de=Math.max(0,-Dn(le));R?Li.set(.114*he,.284,-.128).sub(o.position):b?Li.set(.104*he,.087,-.46).sub(o.position):_?Li.set(.12*he,-.61+he*.055,.185-he*.152):Li.set(.103*he,.083+de*(.162+.124*U)*Q,-.018+H*ie*Q).sub(o.position),gm(K.leg,K.calf,K.foot,Li,o_,ym,vm),K.foot.rotation.x+=_?-.28:R?.035:-.26*de*Q,R?(Li.set(...a_(he,A)).sub(o.position).applyQuaternion(mm),Li.y+=.045):h?(Li.set(...xm[O][he<0?0:1]),Li.y+=O===4?V*.075:O===5?V*.22:0,O===5&&(Li.z+=V*.1)):b?Li.set(.138*he,.16,-.327):_?Li.set(.513*he,.318,.216*he):C&&he===1?Li.set(.331,.324+.066*rn(5.1*T),-.317):Li.set(he*(.242+.009*Dn(T)),-.09+.158*U*Q+Q*.062*H*H+k,-.044-H*Q*(.227+.091*U)-Q*.148*U),R||h||b||C?K.pole.set(he*.42,-.95,.49):K.pole.set(he*.37,0,1),gm(K.arm,K.fore,K.hand,Li,K.pole,_m,bm)}}return i.userData.animate=S,i.userData.shotPose=(w,x)=>h&&Dm(h,y,w,x),i.userData.eyeHeight=d*1.583,i.userData.dispose=()=>p.skeleton.dispose(),S(),i}var Er=10267315,lr=3688018,lh=15199454,Mm=[2528129,13653826,3827863,15321463,15854817,5465975,3368531];function Sm(n){let e=[0,Ca,0];n.ring(at,.165,.053,1515046,mt,e,24,9),n.cyl(at,.127,.057,lr,Pt,Xs,24);for(let t of[-1,1]){n.ring([t*.038,0,0],.131,.009,Er,vt,e),n.ring([t*.049,0,0],.168,.004,3688019,mt,e),n.cyl([t*.034,0,0],.064,.025,Er,vt,Xs,16),n.cyl([t*.044,0,0],.026,.019,pn,vt,Xs,12);for(let i=0;i<7;i++){let r=qs*i/7;n.rod([t*.028,.064*rn(r),.064*Dn(r)],[t*.03,.124*rn(r+.22),.124*Dn(r+.22)],.014,pn,Pt,6)}}for(let t=0;t<28;t++){let i=qs*t/28;n.box([0,.213*Dn(i),.213*rn(i)],[.062,.011,.01],2106666,mt,[i,.11*(-1)**t,0])}}function c_(n,e){n.loft([[.25,.098,.165,.197,.55],[.344,.125,.201,.231,.66],[.493,.153,.337,.242],[.604,.161,.355,.251],[.661,.14,.331,.247]],e,Pt,20),n.loft([[.584,.164,.346,.258],[.613,.166,.35,.258],[.63,.163,.342,.258]],gn(e,.66),Pt,18),n.loft([[.633,.145,.311,.227],[.671,.155,.317,.223],[.728,.144,.311,.221],[.749,.113,.272,.218]],2435893,mt,18),n.loft([[.69,.151,.318,.223],[.699,.152,.317,.223]],7890514,mt,18),n.box([0,.623,.31],[.039,.057,.538],gn(Nl,.9),mt),n.box([0,.487,.552],[.156,.065,.18],Nl,mt,[.22,0,0],.019),n.box([0,.449,.68],[.175,.117,.015],12310719,mt,[.22,0,0],.009);for(let t of[-1,1])n.rod([t*.086,.213,.48],[t*.084,.51,.18],.032,lr,Pt),n.rod([t*.079,.224,.479],[t*.112,.553,.448],.019,Er,vt),n.rod([t*.096,.33,.449],[t*.111,.55,.448],.027,pn,Pt),n.cyl([t*.082,.22,.48],.029,.038,Er,vt,Xs,10),n.box([t*.151,.544,.199],[.006,.024,.164],cs,Pt,[-.176,0,0]),n.box([t*.151,.529,.298],[.008,.025,.02],Mn,Yi,[-.176,0,0]),n.line([[t*.109,.635,.416],[t*.16,.72,.469],[t*.144,.709,.626],[0,.71,.64]],.014,lr,Pt,8),n.box([t*.083,.46,.686],[.034,.021,.014],16760365,Zn);n.box([0,.549,.612],[.17,.067,.041],9639698,Pt,at,.017),n.box([0,.555,.635],[.142,.022,.008],15414817,Zn,at,.004),n.box([0,.162,-.164],[.326,.077,.564],pn,mt,at,.036),n.box([0,.174,-.164],[.337,.039,.546],e,Pt,at,.017);for(let t=-4;t<=4;t++)n.box([.03*t,.201,-.181],[.012,.007,.38],lr,mt);n.loft([[.156,.101,.056,-.346],[.228,.16,.086,-.356],[.389,.163,.096,-.432],[.601,.176,.104,-.533],[.72,.159,.118,-.562],[.786,.143,.088,-.556],[.803,.103,.065,-.55]],e,Pt,18),n.box([0,.664,-.664],[.066,.072,.021],gn(e,.56),Pt,[-.07,0,0],.014),n.box([0,.663,-.676],[.035,.035,.006],lh,Yi,[-.07,0,.785]);for(let t of[-1,1])n.rod([t*.112,.546,-.603],[t*.104,.719,-.655],.016,lh,Zn,7,.61),n.rod([t*.137,.682,-.62],[t*.127,.726,-.62],.016,16224550,Zn)}function u_(n,e){for(let t of[-1,1])n.rod([t*.071,.218,0],[t*.071,.632,.021],.018,Er,vt),n.rod([t*.071,.224,0],[t*.071,.377,.013],.026,lr,vt),n.cyl([t*.072,.218,0],.025,.039,Er,vt,Xs,8);n.ball([0,.449,-.021],[.093,.043,.199],e,Pt,[.1,0,0],14),n.rod([0,.698,0],[0,1.026,.08],.031,lr,Pt),n.cyl([0,.979,.016],.113,.118,pn,Pt,zn,20),n.cyl([0,.979,-.05],.105,.03,Er,vt,zn,20),n.cyl([0,.979,-.067],.093,.013,11988219,us,zn,20),n.ring([0,.979,-.076],.08,.008,lh,oh),n.cyl([0,.979,-.079],.041,.009,16774360,oh,zn,16),n.box([0,1.05,.118],[.18,.083,.119],Nl,mt,[-.28,0,0],.025),n.box([0,1.084,.129],[.147,.021,.088],$i,us,[-.28,0,0],.01);for(let t=0;t<6;t++)n.box([(t-2.5)*.017,1.098,.135],[.013,.003,.025],Mn,Zn,[-.28,0,0]);for(let t of[-1,1])n.line([[0,1.021,.08],[t*.171,1.057,.083],[t*.344,1.057,.112]],.016,Er,vt),n.rod([t*.214,1.057,.095],[t*.35,1.057,.113],.023,$i,mt,10),n.box([t*.202,1.057,.092],[.041,.059,.056],pn,Pt,at,.006),n.rod([t*.182,1.061,.069],[t*.324,1.046,.043],.007,Er,vt),n.line([[t*.18,1.077,.085],[t*.202,1.2,.051],[t*.272,1.243,.043]],.009,lr,vt),n.ball([t*.292,1.249,.043],[.069,.047,.02],gn(e,.66),Pt,[0,t*.2,t*.31],10),n.ball([t*.292,1.25,.051],[.066,.043,.019],10270400,us,[0,t*.2,t*.31],10)}function Bl(n=0){let e=ch("校园电驴 "+n),t=Mm[Math.abs(Math.trunc(n))%Mm.length],i=Di(e,Tr("电瓶车 · "+t,a=>c_(a,t))),r=Di(e,Tr("方向柱 · "+t,a=>u_(a,t)),0,0,-.56),s=Di(e,Tr("电机轮",Sm),0,.218,.48),o=Di(r,Tr("电机轮",Sm),0,.218);return e.userData.animate=({time:a=0,dt:c=0,speed:l=0,turn:f=0}={})=>{o.rotation.x=s.rotation.x=(s.rotation.x-l*c/.218)%qs,r.rotation.y=-f*.27,i.position.y=.004*rn(a*18)*Math.min(1,Math.abs(l)*.16)},e}var vi=2239800,ei=3424588,Fl=8491935,sh=12018230,Hs=1054755,Io=16547637;function Im(n,e,t,i=.0043){n.cyl(e,i,.0027,Fl,vt,Xs,8),n.cyl([e[0]+t*.0016,e[1],e[2]],i*.47,.0013,Hs,mt,Xs,6)}function Ul(n,e,t,i,r=0){n.box(e,t,i,[.405,.183,.08],[r,0,0],Math.min(t[0],t[1])*.24);let[s,o,a]=e,[c,l,f]=t;for(let u=0;u<6;u++){let p=(u/5-.5)*.47*l,d=f*(.32+.57*(rn(u*3.64)+1)*.5),g=(f-d)*.33*Dn(u*8.87);for(let y of[-1,1])n.box([s+y*(c*.5+8e-5),o+p*Dn(r)-g*rn(r),a+p*rn(r)+g*Dn(r)],[37e-5,72e-5+38e-5*Dn(u*2.31),d],gn(i,.78+.24*rn(u*5.36)),Pt,[r+.0055*Dn(u),0,0])}}function h_(n){n.cyl([0,.011,-.388],.011,.275,vi,vt,zn,20),n.cyl([0,.011,-.543],.015,.048,Io,Pt,zn,20),n.cyl([0,.011,-.511],.016,.02,Nl,mt,zn,20),n.cyl([0,.011,-.473],.017,.033,ei,vt,zn,20),n.box([0,.03,-.471],[.019,.049,.037],vi,vt,at,.004);for(let t of[-1,1])n.rod([t*.007,.047,-.47],[t*.015,.071,-.47],.005,Hs,vt,9),n.rod([t*.015,.07,-.47],[t*.012,.084,-.47],.0048,Hs,vt,9);n.cyl([0,.063,-.47],.0028,.024,ei,vt,at,9),n.ball([0,.076,-.47],[.0029,.0029,.003],Io,Zn),n.cyl([0,.035,-.304],.0097,.104,vi,vt,zn,18),n.rod([0,.017,-.367],[0,.035,-.34],.013,ei,vt,10),n.box([0,.011,-.289],[.055,.066,.027],ei,vt,at,.008),Ul(n,[0,-.006,-.215],[.063,.048,.159],sh),Ul(n,[0,.028,-.209],[.057,.038,.153],gn(sh,.92));for(let t of[-1,1]){n.box([t*.0314,.01,-.219],[.004,.008,.131],Hs,mt,at,.002);for(let i=0;i<4;i++)n.box([t*.0319,.014,-.26+i*.03],[.004,.012,.013],vi,Pt,at,.0019)}n.box([0,.003,-.124],[.069,.081,.029],vi,vt,at,.007),n.box([0,-.013,.012],[.062,.073,.253],vi,vt,at,.006),n.cyl([0,.022,.017],.033,.235,ei,vt,zn,28),n.box([0,.049,-.083],[.051,.021,.092],vi,vt,at,.004),n.box([0,.061,-.06],[.039,.008,.071],ei,vt,[.096,0,0],.002),n.box([0,.064,-.029],[.041,.015,.013],Hs,vt,at,.002),n.box([0,.069,-.029],[.011,.009,.018],ei,mt,at,.001);for(let t of[-1,1]){n.box([t*.014,.068,-.022],[.007,.003,.003],cs,Yi),n.box([t*.032,.002,.024],[.004,.009,.208],ei,vt,at,.001),n.box([t*.033,-.015,-.049],[.003,.019,.088],Hs,vt,at,.001),n.box([t*.034,-.017,-.049],[.003,.013,.074],vi,mt,at,.001);for(let[i,r]of[[-.023,-.1],[.013,-.1],[-.033,.001],[-.024,.072],[-.017,.117],[.018,.115]])Im(n,[t*.033,i,r],t);n.box([t*.033,-.014,.043],[.003,.006,.029],gn(Fl,.54),Yi);for(let i=0;i<8;i++)n.box([t*.033,-.022,.03+i*.0036],[.003,.003,.002],i%2?ei:Fl,mt)}for(let t of[-.015,.041,.093])n.ring([0,.022,t],.032,.0026,vi,vt,at,20,5,Ws);n.cyl([0,.022,.123],.034,.025,vi,vt,zn,20),n.box([0,.032,.141],[.023,.015,.018],ei,vt,at,.005);let e=[0,-.037,-.059];for(let t=1;t<=7;t++){let i=.65*t/7,r=.65*(t-.5)/7,s=[0,-.037-.29*rn(i),-.059-.29*(1-Dn(i))],o=s.map((a,c)=>(a+e[c])*.5);n.box(o,[.047,.033,.075],vi,vt,[r,0,0],.003);for(let a of[-1,1])for(let c of[-1,0,1])n.box([a*.024,o[1]-rn(r)*.017*c,o[2]+Dn(r)*.017*c],[.004,.031,.007],ei,vt,[r,0,0],.0016);e=s}n.box(e,[.053,.019,.081],ei,vt,[.65,0,0],.003),n.box([0,-.067,.021],[.014,.043,.015],Hs,vt,[.25,0,0],.004),n.line([[0,-.034,-.009],[0,-.091,-.005],[0,-.093,.056],[0,-.055,.077]],.0064,ei,vt),Ul(n,[0,-.104,.087],[.044,.126,.053],7616798,0),Ul(n,[0,-.015,.251],[.058,.075,.245],sh,.153),Ul(n,[0,-.041,.372],[.061,.109,.092],gn(sh,.9)),n.box([0,-.041,.419],[.061,.112,.015],$i,mt,at,.007),n.box([0,-.004,.177],[.063,.079,.014],Mn,mt,[.153,0,0],.006),n.box([0,-.004,.161],[.062,.078,.018],pn,mt,[.153,0,0],.004)}function f_(n){n.box([0,-.056,.041],[.046,.13,.052],$i,mt,[-.17,0,0],.011),n.box([0,-.11,.051],[.05,.021,.057],ei,vt,at,.006),n.box([0,-.111,.051],[.051,.007,.058],Mn,Pt,at,.003),n.box([0,-.003,-.024],[.052,.038,.196],pn,Pt,at,.008),n.box([0,.026,-.025],[.049,.039,.204],ei,vt,at,.007),n.box([0,.029,-.125],[.048,.032,.011],Io,Pt,at,.004),n.line([[0,-.016,-.054],[0,-.058,-.046],[0,-.057,.019]],.006,vi,vt,8),n.box([0,.045,-.092],[.012,.017,.013],vi,vt,at,.001),n.box([0,.053,-.091],[.005,.005,.014],Io,Zn);for(let e of[-1,1]){n.box([e*.014,.05,.053],[.017,.014,.017],Hs,Pt,at,.003),n.ball([e*.014,.051,.062],[.003,.003,.002],Mn,Zn);for(let t=0;t<8;t++)n.box([e*.024,.024,.004+t*.008],[.004,.028,.004],vi,vt,[-.3,0,0]);n.box([e*.025,.024,-.052],[.002,.004,.059],Mn,Yi),Im(n,[e*.026,-.005,.035],e)}}function d_(n){n.box([0,-.042,.021],[.063,.133,.053],pn,mt,[-.15,0,0],.014),n.box([0,.016,-.019],[.119,.125,.151],3758178,Pt,[.061,0,0],.017),n.box([0,.014,-.067],[.127,.117,.045],14214367,Pt,at,.019),n.cyl([0,.032,-.124],.043,.106,pn,vt,zn,24),n.cyl([0,.032,-.161],.046,.019,Mn,Zn,zn,24),n.cyl([0,.032,-.176],.047,.019,pn,mt,zn,24);for(let e of[-1,1])n.box([e*.06,.022,-.001],[.008,.097,.014],Mn,Pt,at,.003),n.cyl([e*.061,.026,.023],.012,.009,pn,vt,Xs);n.box([0,.028,.052],[.129,.104,.039],$i,mt,[-.11,0,0],.009),n.box([0,.03,.072],[.111,.083,.005],799036,us,[-.11,0,0],.002);for(let e=1;e<4;e++)n.ring([-.012,.031,.076],e*.011,87e-5,3775885,Zn,[-.11,0,0]);for(let e of[-1,1])n.box([-.012,.031,.077],[.076,.001,.001],Mn,Zn,[-.11,0,e*Ws*.25]),n.box([e*.047,.063,.073],[.009,.004,.003],e===1?Mn:Io,Zn);for(let e=0;e<6;e++)n.box([.041,.007+.0068*e,.079-6e-4*e],[.013,.0041,.002],e<4?Mn:4810616,e<4?Zn:mt);n.cyl([.035,.088,.011],.019,.018,Io,Pt),n.rod([-.036,.051,-.017],[-.036,.134,-.047],.008,pn,mt,10,.75),n.ball([-.036,.133,-.047],[.008,.008,.008],Mn,Zn)}function p_(n){n.box([0,0,0],[.168,.099,.06],$i,mt,at,.011),n.box([0,.032,0],[.171,.028,.061],Fl,vt,at,.005),n.box([.073,-.005,-.017],[.042,.091,.082],8603436,mt,at,.012),n.box([-.006,.048,.002],[.058,.036,.058],ei,vt,at,.004),n.box([-.006,.051,.032],[.049,.031,.02],pn,mt,at,.006),n.box([-.006,.051,.043],[.032,.019,.007],2373206,us),n.box([-.017,-.006,.034],[.126,.082,.018],pn,Pt,at,.006),n.box([-.017,-.006,.044],[.115,.071,.003],1458513,us);for(let e of[-1,1])n.box([e*.019-.017,-.006,.046],[77e-5,.068,.001],7048084,Yi),n.box([-.017,e*.012-.006,.046],[.112,77e-5,.001],7048084,Yi),n.cyl([e*.058,.052,-.002],.017,.015,lr,vt,at,24),n.cyl([e*.058,.059,-.002],.012,.005,Fl,vt,at,24);for(let e=0;e<4;e++)n.box([-.017+.012*rn(e*Ca),-.006+.012*Dn(e*Ca),.047],[.024,.001,.001],Mn,Zn,[0,0,e*Ca]);n.cyl([.071,.043,-.043],.011,.008,Io,Pt);for(let e=0;e<4;e++)n.cyl([.062,.019-e*.017,.031],.006,.007,ei,vt,zn);n.cyl([-.009,0,-.082],.051,.112,vi,mt,zn,32);for(let e=0;e<8;e++)n.cyl([-.009,0,-.05-e*.011],.053,.006,e===4?Mn:ei,Pt,zn,32);n.cyl([-.009,0,-.138],.044,.005,2374747,us,zn,32)}function m_(n){n.loft([[-.086,.035,.035,0,.81],[-.077,.04,.04],[.067,.052,.052],[.07,.052,.052]],16379354,_t,32),n.cyl([0,-.007,0],.046,.072,1408624,mt,at,32,1.091),n.cyl([0,.028,0],.051,.004,Mn,_t,at,32),n.cyl([0,.071,0],.056,.01,4337450,Pt,at,32),n.cyl([0,.083,0],.055,.016,5650483,mt,at,32,.9),n.ring([0,.09,0],.042,.006,5255978,Pt,zn,32),n.box([0,.094,.039],[.02,.005,.008],Nl,Pt,at,.002);for(let e of[-1,1])n.box([0,-.003,e*.05],[.029,.029,.004],lh,_t,[-e*.08,0,.785]),n.box([0,-.002,e*.052],[.012,.012,.004],Mn,Yi,[-e*.08,0,.785])}var Pm=["","扫描仪","训练器 · AK47","运动手枪","相机","咖啡"],g_=[null,d_,h_,f_,p_,m_];function Lm(n,e=!1){return Tr(Pm[n],g_[n],e)}function Dm(n,e,t,i,r){if(e!==2&&e!==3)return!1;e===2?(t.set(0,.011,-.578),i.set(.035,.024,-.029)):(t.set(0,.028,-.139),i.set(.024,.037,-.017)),n.updateWorldMatrix(!0,!1);for(let s of[t,i])s.applyMatrix4(n.matrixWorld),r?.isCamera&&(s.applyMatrix4(r.matrixWorldInverse),s.x*=ah.value,s.y*=ah.value,s.applyMatrix4(r.matrixWorld));return!0}function ls(n,e,t,i=1,r=0){let s=i,o=On(...e),a=On(...t),c=a.clone().sub(o).normalize(),l=(g,y,h)=>[e[0]+g*s,e[1]+y,e[2]+h],f=g=>o.clone().addScaledVector(c,g).toArray(),u=o.distanceTo(a),p=2508371,d=2502718;if(n.rod(f(.077),t,.057,p,_t,22,1.62),n.rod(f(u*.57),f(u*.67),.082,Mn,_t,22),n.rod(f(.047),f(.116),.064,d,mt,22,1.09),n.rod(f(.101),f(.119),.07,Mn,Pt,22),n.rod(f(.036),f(.073),.062,$i,mt,20),n.ball(f(.002),[.056,.054,.064],$i,mt,at,14),n.ball(l(.018,.004,-.016),[.048,.053,.056],pn,mt,[0,.15*s,.12],14),n.ball(l(.048,.008,-.017),[.022,.039,.042],2701639,mt,[0,-s*.11,0],12),n.box(l(.063,.008,-.021),[.006,.03,.005],4485487,Pt,[.35,-s*.11,0],.002),r===1){for(let g=0;g<4;g++){let y=-.047+g*.023;n.ball(l(-.013,-.027,y),[.058,.022,.014],g%2?pn:$i,mt,[0,0,s*.19],10),n.ball(l(-.052,-.018,y),[.022,.027,.014],pn,mt,at,9)}n.ball(l(.022,.047,-.03),[.024,.026,.046],lr,mt,[.36,.16*s,0],12),n.ball(l(.023,.059,-.054),[.022,.024,.028],pn,mt,at,10)}else if(r===2){n.ball(l(0,.016,-.039),[.07,.042,.046],$i,mt,at,14);for(let g=0;g<4;g++)n.ball(l((g-1.5)*.026,-.004,-.067),[.014,.043,.028],pn,mt,[.47,0,0],10);n.ball(l(-.048,-.023,-.023),[.025,.021,.043],lr,mt,at,10)}else{for(let g=0;g<4;g++){let y=.034-g*.021;n.ball(l(-.015,y,-.049),[.052,.013,.023],pn,mt,[0,.31*s,0],10),n.ball(l(-.044,y,-.032),[.017,.013,.028],$i,mt,[0,.58*s,0],10)}n.ball(l(-.037,.031,.008),[.022,.021,.051],lr,mt,[.36,-.44*s,0],12)}}function x_(n){n.rod([-.33,0,0],[.33,0,0],.018,Er,vt,16);for(let e of[-1,1])n.rod([.225*e,0,0],[.351*e,0,0],.027,pn,mt,14),n.box([.194*e,.001,.004],[.067,.071,.072],$i,Pt,at,.014),n.box([.191*e,.007,.04],[.027,.019,.009],e===1?Em:Mn,Pt,at,.005),n.line([[.187*e,.028,-.016],[.267*e,.129,-.049],[.327*e,.137,-.072]],.008,vi,vt,12),n.ball([.344*e,.14,-.073],[.082,.053,.023],pn,mt,[.01,-e*.18,e*.14],16),n.ball([.344*e,.14,-.067],[.073,.047,.025],7245982,us,[.01,-e*.18,e*.14],16),n.rod([.173*e,.021,-.031],[.325*e,.023,-.078],.009,Er,vt,12),ls(n,[e*.285,.013,.035],[e*.463,-.31,.41],e,2);n.cyl([0,-.099,-.008],.045,.17,lr,Pt),n.box([0,.019,0],[.306,.183,.111],2319197,Pt,[-.37,0,0],.042),n.box([0,.021,.014],[.283,.164,.11],pn,mt,[-.37,0,0],.037),n.box([0,.041,.071],[.235,.129,.011],795700,us,[-.37,0,0],.005),n.box([-.075,.069,.072],[.024,.024,.004],Mn,Zn,[-.37,0,.785]);for(let e=0;e<6;e++)n.box([.034+e*.011,.067,.073],[.008,.018,.003],Mn,Zn,[-.37,0,0]);for(let e=0;e<15;e++)n.box([-.084+.012*e,.011,.092],[.008,.017,.003],e<12?6650761:11826518,Yi,[-.37,0,0])}function y_(n,e){switch(e){case 1:ls(n,[.038,-.064,.041],[.153,-.324,.29]);break;case 2:ls(n,[-.044,-.058,-.201],[-.361,-.385,.16],-1,1),ls(n,[.049,-.094,.111],[.228,-.304,.426]);break;case 3:ls(n,[.042,-.057,.052],[.224,-.301,.355]),ls(n,[-.035,-.088,.022],[-.24,-.36,.223],-1);break;case 4:ls(n,[.109,-.029,.021],[.222,-.253,.27]),ls(n,[-.111,-.043,.019],[-.254,-.27,.29],-1);break;case 5:ls(n,[.071,-.037,.009],[.232,-.321,.229]);break}}var wm=[null,[.228,-.152,-.429,.107,-.198,-.063,.118,-.124,-.388,.11,-.07,-.035],[.23,-.136,-.44,.048,-.079,-.009,0,-.081,-.4,.002,0,0],[.217,-.153,-.446,.132,.101,-.097,0,-.056,-.421,.002,0,0],[.214,-.167,-.416,.121,-.198,-.03,0,-.116,-.296,.065,0,0],[.177,-.144,-.358,.094,-.109,-.049,.017,-.104,-.158,.84,.04,.03],[0,-.293,-.622,.092,0,0,0,-.293,-.622,.092,0,0]];function Tm(n,e){let t=[[0,1,1],[1,.5,0],[1,-.5,0],[0,-1,1],[-1,-.5,0],[-1,.5,0],[0,0,1]],i=[63,6,91,79,102,109,125,7,127,111][e];t.forEach(([r,s,o],a)=>{n.box([.01*r,.018*s,0],[o?.017:.004,o?.004:.013,.001],i&1<<a?12910573:1124147,i&1<<a?Zn:mt)})}function v_(n){let e=ch(n===6?"仪表":Pm[n]);if(n===6){Di(e,Tr("驾驶",x_,!0));let t=Di(e,Tr("速度",s=>{for(let o=0;o<15;o++)s.box([.006+o*.012,0,0],[.009,.017,.003],o<12?Mn:Em,Zn,[-.37,0,0])},!0),-.09,.011,.094);e.userData.bars=t;let i=Array.from({length:10},(s,o)=>ud("速度码 "+o,a=>Tm(a,o))),r=[-.028,.004].map(s=>Di(e,Tr("速度码 0",o=>Tm(o,0),!0),s,.063,.079));r.forEach(s=>s.rotation.x=-.37),e.userData.kph=s=>{r[0].geometry=i[Math.floor(s*.1)],r[1].geometry=i[s%10]}}else if(Di(e,Lm(n,!0)),Di(e,Tr("手套 "+n,t=>y_(t,n),!0)),n===1){let t=Di(e,Tr("周波",r=>r.rod([0,0,0],[0,.032,0],.0014,Mn,oh,7,.5),!0),-.012,.031,.08),i=Di(e,Tr("回声",r=>r.cyl([0,0,0],.003,.002,16508060,oh,zn,9),!0),-.027,.021,.085);e.userData.pin=t,e.userData.stub=i}return e}function Um(){let n=ch("近景 · 双手"),e={},t=-1,i=null,r=1,s=0;return n.userData.shotPose=(o,a)=>i&&Dm(i,t,o,a,n.parent),n.userData.animate=({time:o=0,dt:a=0,speed:c=0,turn:l=0,ride:f=!1,run:u=!1,item:p=0,kick:d=0,aim:g=0,reload:y=0,jump:h=!1,fov:m=66}={})=>{ah.value=Math.pow(Math.tan(ar(m,24,120)*Ws/360)/Math.tan(Ws*66/360),.78);let S=f?6:wm[p]?+p:0;if(t!==S&&(r=t<0||f||d>0?1:0,i&&(i.visible=!1),t=S,i=S?e[S]||=Di(n,v_(S)):null,i&&(i.visible=!0)),!i)return;r=d>0?1:Math.min(1,r+Math.min(.08,a)*6.5);let w=wm[S],x=f?0:ar(g,0,1),M=ar(d,0,1),v=S===2||S===3?M*(S===3?1.05:.8)*(1-x*.42):0,A=rn(Ws*ar(y,0,1)),R=(1-x*.92)*(f?.13:1),b=ar(Math.abs(c)*.39,0,1)*R,_=u&&!f?(1-x)*b:0,C=(1-r)**2;s=(s+Math.min(.08,a)*Math.min(13.7,Math.abs(c)*5.32))%qs;let B=rn(s)*b*.011+rn(o*1.96)*R*.0025,V=Dn(2*s)*b*.008+rn(o*2.7)*R*.0025;i.position.set(Aa(w[0],w[6],x)+B-.066*A+.034*C,Aa(w[1],w[7],x)+V-.21*C-.043*_-.075*A+.009*v-(h?.014:0),Aa(w[2],w[8],x)+.044*v-.039*A-.032*C),i.rotation.set(Aa(w[3],w[9],x)+.127*v-.32*C+.28*A-.09*_+.004*R*rn(2.7*o),Aa(w[4],w[10],x)+.17*_+.36*A+(f?-.11*l:0)+.012*v*rn(o*38),Aa(w[5],w[11],x)+.014*b*rn(s)-.15*C-.12*_-.64*A+(f?l*.16:0)-.034*v,"YXZ"),S===6&&(i.userData.kph(ar(Math.round(Math.abs(c)*3.6),0,99)),i.userData.bars.geometry.setDrawRange(0,36*ar(Math.round(Math.abs(c)*15/11),0,15))),S===1&&(i.userData.pin.rotation.set(-.11,0,-o*3.1,"XYZ"),i.userData.stub.scale.setScalar(1+.3*rn(o*5)+M*.4))},n}var Po=Math.sin,Lo=Math.cos,__=Math.PI,xn=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),b_=["陈同学","小宇","杜学姐","周同学","阿梧","叶子","蒋学长","林老师","小齐","白同学","阿祺","姚同学","夏学姐","顾同学","季同学","彭同学","邵同学","罗同学"];function km(n){let e=new kt;n.add(e);let t=Array.from({length:5},(u,p)=>{let d=Bl(p);return e.add(d),{mesh:d,x:0,y:0,z:0,yaw:0,active:!1,owner:null}}),i=(u,p,d)=>u.id==="xiaoxiang"&&p>=202.58&&p<=219.1&&d<-26.65&&d>-59.98,r=Array.from({length:18},(u,p)=>{let d=Br(p+1);return e.add(d),{mesh:d,key:p,name:b_[p],active:!1}}),s=null;function o(u,p,d,g){let y=u.key<4,h=u.key===0||u.key===4,m=p.id==="yuelu"&&p.nearest?.name==="南校门",S=p.yaw+(m&&h?u.key===0?.66:-.78:(Math.random()>.5?1:-1)*(.45+Math.random()*3.8)),w=g?27+Math.random()*14:m&&h?u.key===4?2.85:5.6:h?6.5+Math.random()*12:9+Math.random()*32,x=d.near(p.x-Po(S)*w,p.z-Lo(S)*w,.35,6);if(x&&y&&i(p,x[0],x[1])&&(x=d.near(196-u.key*1.8,x[1],.35,5)),u.active=!!x,!x)return;let[M,v,A]=x,R=u.key===0?p.yaw+Math.PI:Math.random()*2*__;Object.assign(u,{x:M,y:A,z:v,yaw:R,angle:R,bike:y&&!u.lost?t[u.key+1]:null,wait:u.key===0?3.5:u.key===4?5:Math.random()*2,next:2+Math.random()*6,vel:0,chat:!1,sit:!1}),u.bike&&Object.assign(u.bike,{owner:u,active:!0,x:M,y:A,z:v,yaw:R})}function a(u,p){s=null,t.forEach(d=>{d.active=!1,d.owner=null,d.mesh.visible=!1});for(let d of r)d.lost=!1,o(d,u,p,!1);if(u.id==="xiaoxiang"&&u.nearest?.name==="体育场")for(let d of r)d.bike&&(d.bike.active=!1,d.bike.owner=null,d.bike=null,d.lost=!0)}function c(u,p,d){if(!d){d=t[0];let y=p.near(u.x,u.z,.34,3);if(!y)return;Object.assign(d,{active:!0,x:y[0],z:y[1],y:y[2],yaw:u.yaw})}let g=d.owner;if(g){g.bike=null,g.lost=!0,g.wait=4,g.angle=u.yaw,g.yaw=u.yaw,g.vel=0;let y=p.near(d.x+1.2*Lo(d.yaw),d.z-1.2*Po(d.yaw),.28,3);y&&(g.x=y[0],g.z=y[1],g.y=y[2]),d.owner=null}return g&&(d.yaw=u.yaw),Object.assign(u,{x:d.x,z:d.z,y:d.y,yaw:d.yaw,ride:!0,vehicle:d,drive:d.yaw,speed:0,velocity:0,item:0}),g}function l(u,p){let d=u.vehicle;if(!d)return;Object.assign(d,{x:u.x,z:u.z,y:u.y,yaw:u.drive});let g=p.near(d.x+1.18*Lo(d.yaw),d.z-1.18*Po(d.yaw),.35,4);g&&([u.x,u.z,u.y]=g),Object.assign(u,{vehicle:null,ride:!1,speed:0,velocity:0})}function f(u,p,d,g,y){s=y;for(let h of r){let m=h.key;if(s){let _=s.people[m];if(h.mesh.visible=!!_,!_)continue;h.mesh.position.set(_.x,0,_.z),h.mesh.rotation.y=_.yaw,h.mesh.userData.animate({time:d+m,dt:p,sit:_.sit,chat:m===0||u.talk===h});continue}if((!h.active||xn(u,h)>62)&&o(h,u,g,!0),h.mesh.visible=h.active,!h.active)continue;let S=!!h.bike;h.wait-=p,h.next-=p,h.next<0&&(h.angle+=Math.random()*3.3-1.65,h.next=3+Math.random()*6,!S&&Math.random()<.36&&(h.wait=2+Math.random()*5)),xn(u,h)<(S?2.1:1.48)&&h.wait<0&&(h.wait=.45,h.angle=Math.atan2(u.x-h.x,u.z-h.z)),u.talk===h&&(h.yaw=h.angle=Math.atan2(h.x-u.x,h.z-u.z)),h.yaw+=Math.atan2(Po(h.angle-h.yaw),Lo(h.angle-h.yaw))*Math.min(1,p*5);let x=h.wait>0||u.talk===h?0:S?3.65+m*.31:u.id==="xiaoxiang"&&u.nearest?.name==="体育场"?2.86:m%3===0?1.59:1.07;h.vel+=(x-h.vel)*Math.min(1,p*8);let M=h.x-Po(h.yaw)*h.vel*p,v=h.z-Lo(h.yaw)*h.vel*p,A=g.ground(M,v),R=g.ground(M-Po(h.yaw)*.46,v-Lo(h.yaw)*.46);!(S&&i(u,M-Po(h.yaw)*.9,v-Lo(h.yaw)*.9))&&Math.abs(h.y-A)<.43&&Math.abs(h.y-R)<.54?(h.x=M,h.z=v,h.y=A):h.wait<0&&(h.angle=h.yaw+2.61+Math.random()*.86,h.wait=.52,h.vel=0),S&&Object.assign(h.bike,{x:h.x,y:h.y,z:h.z,yaw:h.yaw}),h.mesh.position.set(h.x,h.y,h.z),h.mesh.rotation.y=h.yaw,h.mesh.userData.animate({time:d+m*.58,dt:p,ride:S,speed:h.vel,chat:u.talk===h||h.lost&&h.wait>0})}for(let h of t){let m=h===u.vehicle;m&&Object.assign(h,{x:u.x,z:u.z,y:u.y,yaw:u.drive}),h.mesh.visible=!s&&h.active&&(!m||!u.first),h.mesh.visible&&(h.mesh.position.set(h.x,h.y,h.z),h.mesh.rotation.y=h.yaw,h.mesh.userData.animate({time:d,dt:p,speed:m?u.velocity:h.owner?.vel||0,turn:m?u.turn:0}))}}return{list:r,bikes:t,update:f,reset:a,mount:c,stop:l,group:e}}var ai=()=>new X,Fm=Math.random,Vn=(n,e)=>n+(e-n)*Fm(),Nm={stone:[14797998,16761966],concrete:[13288885,16764034],asphalt:[10063746,16757861],brick:[13011035,16165493],soil:[10716773,14068341],wood:[12092756,16767889],metal:[11385020,16757579],glass:[12118783,15138815],ceramic:[16248031,16762495],water:[12709375,15204351],grass:[8689236,13092728],plant:[4752982,11719282],plastic:[13484984,16444605],fabric:[11246469,14737357],paper:[14735549,16774111],light:[16185037,16777164],rubber:[7435644,11250864],paint:[14474186,16772272],target:[10944485,16764520]},hd=new Map,M_=n=>(hd.has(n)||hd.set(n,new st(n)),hd.get(n)),S_=`
attribute vec4 shade;
attribute vec2 detail;
varying vec4 rgba;
varying vec2 coord;
varying vec2 info;
void main(){
 rgba=shade; coord=uv; info=detail;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 if(detail.x>3.5&&detail.x<4.5) gl_Position.z=mix(-gl_Position.w,gl_Position.z,.088);
}`,w_=`
varying vec4 rgba;
varying vec2 coord;
varying vec2 info;
void main(){
 vec2 p=coord;
 float d=length(p),phase=info.y;
 vec3 col=rgba.rgb;
 float a=rgba.a;
 if(info.x>.5&&info.x<1.5){
   float cloud=sin(7.*p.x+phase)*sin(5.*p.y-phase)+.5*cos(15.*p.x-8.*p.y+phase);
   a*=1.-smoothstep(.03,1.,d+.095*cloud);
 }else if(info.x>1.5&&info.x<2.5){
   a*=1.-smoothstep(.016,.127,abs(d-.8));
 }else if(info.x>2.5&&info.x<3.5){
   a*=smoothstep(-1.,-.7,p.x)*(1.-smoothstep(.25,1.,p.x))*(1.-smoothstep(.15,1.,abs(p.y)));
 }else if(info.x>=3.5){
   float ang=atan(p.y,p.x)+phase;
   float spikes=pow(max(0.,cos(5.*ang)),10.)*.33+pow(max(0.,sin(9.*ang+1.2)),7.)*.17;
   float core=1.-smoothstep(.09,.38+spikes,d);
   col=mix(vec3(1.,.18,.025),vec3(1.,.87,.45),core);
   a*=min(1.,.75*core+.47*(1.-smoothstep(.25+spikes,.9,d)));
 }else{
   a*=1.-smoothstep(.45,.95,d);
 }
 if(a<.009)discard;
 gl_FragColor=vec4(col,a);
 #include <colorspace_fragment>
}`;function T_(n){let t=new Wt,i=[],r=[];function s(g,y){let h=new an(new Float32Array(1360*y),y).setUsage(pa);return t.setAttribute(g,h),h}let o=s("position",3),a=s("shade",4),c=s("detail",2);for(let g=0;g<340*4;g+=4)i.push(g,g+1,g+2,g,g+2,g+3),r.push(-1,-1,1,-1,1,1,-1,1);t.setIndex(i),t.setAttribute("uv",new St(r,2));let l=new mi({vertexShader:S_,fragmentShader:w_,side:bn,transparent:!0,depthWrite:!1,toneMapped:!1});l.forceSinglePass=!0;let f=new pt(t,l);f.name="短时光效 · 尘、火光、波纹",f.frustumCulled=!1,f.renderOrder=43,f.visible=!1,n.add(f);let u=0;function p(g,y,h,m,S,w,x,M,v=0){if(u>=340||x<.006)return;let A=M_(w);for(let R=0;R<4;R++){let b=u*4+R,_=R===0||R===3?-m:m,C=R<2?-S:S;o.setXYZ(b,g.x+_*y.x+C*h.x,g.y+_*y.y+C*h.y,g.z+_*y.z+C*h.z),a.setXYZW(b,A.r,A.g,A.b,x),c.setXY(b,M,v)}u++}function d(g){if(f.visible=u>0&&g,f.visible){t.setDrawRange(0,u*6);for(let y of[o,a,c])y.clearUpdateRanges(),y.addUpdateRange(0,u*4*y.itemSize),y.needsUpdate=!0}u=0}return{add:p,submit:d}}function Bm(n,{scene:e,camera:t,hands:i,hero:r}){if(!e||!t)return{emit(){},frame(){},clear(){}};let s=T_(e),o=new Wi(16757603,0,3.2,1.5);o.name="训练器 · 暖色脉冲",e.add(o);let a=new ln({color:15445589,emissive:5255945,metalness:.41,roughness:.3}),c=new ul([[0,-.0205],[.0079,-.0205],[.0081,-.0192],[.0066,-.0187],[.0066,-.0175],[.0078,-.0167],[.0073,.0125],[.0058,.0159],[.0058,.0205],[.0048,.0205],[.0048,.0125],[0,.01]].map(([ae,K])=>new dt(ae,K)),12),l=new Mr(c,a,16);l.name="回收壳",l.count=0,l.frustumCulled=!1,l.instanceMatrix.setUsage(pa),e.add(l);let f=Array.from({length:260},()=>({pos:ai(),vel:ai(),dir:ai(),age:1,life:0})),u=ai().set(0,1,0),p=ai(),d=ai(),g=ai(),y=ai(),h=ai(),m=ai(),S=ai(),w=ai(),x=ai(),M=ai(),v=ai(),A=ai(),R=new hn,b=0,_,C=1,B=0,V=0,O=!1,Y=ai(),T=!1;function k(ae,K,he,le,H,de=0){let N=f[b++%f.length];return N.pos.copy(K),N.dir.copy(u),N.vel.set(0,0,0),Object.assign(N,{kind:ae,age:0,life:le,size:H,color:he,gravity:de,turn:Vn(-9,9),alpha:1,floor:n.y+.012,bounced:!1}),N}function U(ae){let K=ae.type||"concrete",[he,le]=Nm[K]||Nm.concrete,H=K==="water",de=/plant|grass|fabric|paper|soil|rubber/.test(K),N=/metal|glass|light|ceramic|target/.test(K);ae.normal?.isVector3?S.copy(ae.normal).normalize():S.copy(g).negate(),S.dot(g)>0&&S.negate(),H&&S.copy(u);let Ke=cn.clamp((ae.distance||1)*.038+.73,.47,2.8);m.copy(ae.point).addScaledVector(S,.018*Ke);let ke=n.quality==="流畅"||n.quality===0?8:N?21:14;for(let we=0;we<ke;we++){let ye=k(!de&&(N||we<4)?3:0,m,we%3===0?he:le,Vn(.15,.41),Vn(.014,.039)*Ke,H?10:6.5);ye.vel.set(Vn(-1,1),Vn(-1,1),Vn(-1,1)).normalize(),ye.vel.addScaledVector(S,Math.abs(S.dot(ye.vel))*1.25+.33).multiplyScalar(Vn(.54,N?3.68:2.26)*Ke),H&&(ye.vel.y=Vn(.74,2.79)),ye.alpha=de?.84:1}for(let we=0;we<(H?2:4);we++){let ye=k(1,m,he,Vn(.28,.68),Vn(.14,.28)*Ke);ye.vel.copy(S).multiplyScalar(Vn(.25,.73)),ye.vel.y+=.23,ye.vel.x+=Vn(-.26,.26),ye.alpha=N?.22:.4}let q=k(2,m,H?le:he,H?.68:.21,Ke*(H?.57:.196));q.dir.copy(S),q.alpha=H?.77:.54}function Q(ae,K){_={n:ae,hit:K?.point?.isVector3&&Number.isFinite(K.point.x)?{type:K.type,point:K.point.clone(),normal:K.normal?.clone?.(),distance:K.distance}:null}}function ie(){(O?i:r)?.userData.shotPose?.(y,h)||(y.copy(t.position).addScaledVector(g,.7).addScaledVector(d,-.13).addScaledVector(p,.19),h.copy(y).addScaledVector(g,-.24))}function Te(){let{n:ae,hit:K}=_;_=null,V=ae,C=0,O=!!n.first,B=Fm()*6,ie(),T=!!K,K&&(Y.copy(K.point),U(K));for(let le=0;le<3;le++){let H=k(1,y,12961732,Vn(.22,.48),Vn(.074,.12));H.vel.copy(g).multiplyScalar(Vn(.26,.75)).addScaledVector(p,Vn(-.13,.18)),H.vel.y+=Vn(.17,.54),H.alpha=.19}let he=k(5,h,16777215,1.01,1,8.9);he.vel.copy(p).multiplyScalar(Vn(.73,1.21)).addScaledVector(g,Vn(.44,.84)),he.vel.y+=Vn(1.04,1.49)}function fe(){for(let ae of f)ae.life=0;_=null,C=1,o.intensity=0,l.count=0,s.submit(!1)}function j(ae,K=!1){t.getWorldDirection(g),p.setFromMatrixColumn(t.matrixWorld,0),d.setFromMatrixColumn(t.matrixWorld,1),_&&Te(),l.count=0;for(let he=0;he<f.length;he++){let le=f[(b+he)%f.length];if(le.age>=le.life)continue;let H=le.age/le.life,de=1-H,N=le.alpha*de*de,Ke=le.size;if(le.kind===5){if(l.count<16){R.position.copy(le.pos),R.scale.setScalar(Math.min(1,de*4));let ke=le.bounced?Math.PI/2:le.age*17+le.turn;R.rotation.set(le.bounced?0:le.age*23,le.turn+le.age*8,ke),R.updateMatrix(),l.setMatrixAt(l.count++,R.matrix)}}else le.kind===3?(v.copy(le.vel).normalize(),A.crossVectors(v,g).normalize(),s.add(le.pos,v,A,Ke*3,Ke*.38,le.color,de,3)):le.kind===2?(x.crossVectors(le.dir,Math.abs(le.dir.y)>.89?p:u).normalize(),M.crossVectors(le.dir,x).normalize(),Ke*=.18+H,s.add(le.pos,x,M,Ke,Ke,le.color,N,2)):(Ke*=le.kind===1?.25+1.48*H:1-.5*H,s.add(le.pos,p,d,Ke,Ke,le.color,N,le.kind,le.turn+H*1.8));le.vel.y-=ae*le.gravity,le.pos.addScaledVector(le.vel,ae),le.age+=ae,le.kind===5&&le.pos.y<le.floor&&(le.pos.y=le.floor,le.vel.multiplyScalar(.54),le.vel.y=le.bounced?0:-le.vel.y*.46,le.bounced=!0)}if(l.count&&(l.instanceMatrix.needsUpdate=!0),l.visible=!K&&l.count>0,o.intensity=0,C<.094&&O===!!n.first&&V===n.item&&!K){ie();let he=1-C/.094,le=he*he,H=(V===2?.166:.103)*(.86+.07*Math.sin(B))*(1-.35*n.aim);if(o.position.copy(y).addScaledVector(g,.106).addScaledVector(d,.048),o.intensity=le*(n.room?.64:.86),T&&C<.064&&Y.distanceToSquared(y)>.58){v.subVectors(Y,y);let de=Math.min(v.length(),32);v.normalize(),A.subVectors(t.position,y).cross(v).normalize(),w.copy(y).addScaledVector(v,de*.5),s.add(w,v,A,de*.5,.0075,16767113,.54*le,3)}s.add(y,p,d,H,H,16762483,Math.min(1,he*1.2),O?4:5,B+C*22)}C+=ae,s.submit(!K)}return{emit:Q,frame:j,clear:fe}}var hs={art:"模型工作室",math:"数学建模工坊",physics:"光学实验室",study:"自习室",studio:"音乐排练室",gallery:"影像展厅",class:"多媒体教室",library:"阅览室",cafe:"麓隅咖啡",range:"运动靶场"},E_=[["光影与建筑","当太阳贴近山脊，墙面的小起伏会拖出很长的影子。傍晚回到南校门，让石柱遮住半个太阳，试试低机位。"],["列车与风","列车提速后，空气阻力在总阻力中往往更显著。若空气密度、阻力系数与迎风面积不变，阻力与速度的平方成正比。"],["半月湖散记","在半月湖边停下来听一听。水面收住了风，荷风亭的红柱在倒影里接成了两排。沿着曲桥走，几步就换了一个画框。"],["夜航手记","夜幕降临时，桥面最先藏进蓝色。等到图书馆的第一扇窗亮起，岸线就有了另一条轮廓。"]],A_={yuelu:"去和平楼看看吧，刚过蓝调时刻，入口的三扇拱窗很漂亮。",xiaoxiang:"从 D 座走到情人坡，沿红色步道就能找到临水栈道和亭子。",lunan:"在半月湖边顺着红栏杆找荷风亭。雪天过桥时不妨放慢一点。",tianxin:"从铁路园看蒸汽机车，再去世纪楼下，抬头看楼顶的线条。",xinglin:"从文化长廊到福庆楼，我最喜欢雨夜里灯光映在水上的那一段。",kaifu:"沿湘雅路到老校门，走进林荫道，记得回头看看红砖和树影。"},uh=n=>n===2||n===3;function Om(n,e){let{open:t,toast:i,play:r,save:s,travel:o,enter:a,leave:c,seat:l,stop:f,ride:u,still:p}=e,d=(j,ae=()=>{})=>({label:j,run:ae}),g=0,y=0,h=0,m=0,S=Bm(n,e),w=[0,0,30,12],x=[0,0,120,72];function M(j,ae){n.coins=Math.min(99999,n.coins+j),s(),r("scan"),i(ae+"　+"+j+" 校园币")}function v(j,ae,K){n.flags[j]?i(K):(n.flags[j]=!0,M(ae,K))}function A(j){if(n.quest&&n.quest.kind===j)return n.quest=null,M(24,"委托完成"),!0}function R(j){if(!j||xn(n,j)>25)return i("靠近地标 25 米以内再扫描");if(j.collected){i("已收录 · "+j.name),r("hit");return}j.collected=!0,n.stamps++,M(8,"已盖章　"+j.name+"　"+n.stamps+" / "+n.total),n.stamps===n.total&&M(188,"六校区全收集 · 校园行者"),A("scan")}function b(){r("bell"),t("高速列车与空气动力学",`同样的迎风面积、空气密度和阻力系数下，空气阻力和速度的平方成正比。

一列车的速度从 250 km/h 提到 300 km/h，空气阻力大约增加多少？`,[d("增加 20%",()=>t("再算一次","先求速度的比值，再把比值平方。",[d("重新作答",b)])),d("增加 44%",()=>{v("lesson"+n.id,26,"课堂测验通过"),A("lesson"),t("回答正确",`300 ÷ 250 = 1.2，平方后是 1.44。原来的 100% 之外多出 44%。

你已修完这节课。`,[d("下课")])}),d("增加 80%",()=>t("提示","如果速度翻倍，阻力会变为四倍。这次的速度比为 1.2。",[d("重新作答",b)]))])}function _(){t("麓隅咖啡",`欢迎光临。带上饮品后，按 5 拿出，单击左键品尝。喝完可获得 90 秒奔跑加速。

余额　`+n.coins+" 校园币",[["冰拿铁",12],["美式",9],["抹茶",15]].map(([j,ae])=>d(j+"  ·  "+ae,()=>{if(n.coins<ae)return i("余额不足。扫描新地标或听课可以赚取校园币");n.coins-=ae,n.drinks.push(j),n.item=5,r("bell"),s(),i(j+" 已取餐　·　左键品尝"),A("buy")})))}function C(){t("馆藏书架","挑一本书带走。阅读笔记会保留在本机，每本初读可获得 10 校园币。",E_.map(([j,ae],K)=>d("《"+j+"》"+(n.flags["book"+K]?"　已读":""),()=>t(j,ae,[d("记入阅读笔记",()=>{v("book"+K,10,"已读 · "+j),A("read")})]))))}function B(j){let ae=[["lesson","去教室完成一次测验"],["read","去图书馆写一条阅读笔记"],["scan","用扫描仪收集一枚新地标印章"],["buy","在麓隅咖啡买杯饮品"],["range","完成一轮靶场挑战并至少命中一次"]][j.key%5],K=n.stamps===n.total&&ae[0]==="scan"?["lesson","去教室参加测验"]:ae;n.talk=j;let he=n.quest?"委托进行中　"+n.quest.text:"帮个忙吧　"+K[1]+"，奖励 24 校园币。";t(j.name,(j.lost?"刚才那辆车是我的！横穿校园，别忘了减速。":A_[n.id])+`

`+he,[d(n.quest?"放弃委托":"接受委托",()=>{n.quest=n.quest?null:{kind:K[0],text:K[1]},s(),i(n.quest?"已接受 · "+K[1]:"委托已取消")}),d("校园小贴士",()=>t("路过的建议",`按 M 找到各校区地标。点传送快速到达，或选导航沿路探索。

运动场可以体验室内靶场，图书馆和教室也有互动。按 G 可以随时叫车。`,[d("谢谢")])),d("再见")])}function V(j){if(n.ride)return i("请先按 E 下车");if(j===5&&!n.drinks.length)return i("去咖啡店买一杯饮品吧");n.item=j,h=0,n.aim=0,n.kick=0,r("switch"),uh(j)&&n.room!=="range"&&i((j===2?"按住左键连发":"单击左键点射")+"　·　右键瞄准　·　R 换弹　·　无伤特效"),j===1&&i("对附近地标按左键收集印章"),j===4&&i("滚轮变焦　·　左键按快门")}function O(){n.round||(n.item=2,w[2]=30,w[3]=12,x[2]=120,x[3]=72,h=0,n.round={t:30,score:0,hits:0,shots:0,streak:0},r("bell"),i("30 秒挑战　·　击中移动靶，越靠近靶心分数越高"))}function Y(){let j=n.round;n.round=null,n.challenge="";let ae=Math.max(n.best,j.score);n.best=ae,s(),j.hits&&(M(Math.min(46,Math.ceil(j.score/7)),"挑战结算"),A("range")),t("运动靶场　/　"+j.score+" 分","命中 "+j.hits+" 次　·　命中率 "+Math.round(100*j.hits/Math.max(1,j.shots))+"%　·　个人最佳 "+ae+" 分",[d("再来一轮",O),d("结束训练")])}function T(){if(!(!uh(n.item)||h)&&w[n.item]!==(n.item===2?30:12)){if(x[n.item]<=0){if(n.round){m||(m=1.55,i("弹匣已用完，可切换另一把训练器材"));return}x[n.item]=n.item===2?120:72}h=1.22,r("reload")}}let k=new es;function U(j=!1){if(n.ride){j||r("bell");return}let ae=n.item;if(j&&ae!==2||g>0||h>0)return;if(!ae){!j&&!n.lap&&e.interact();return}if(ae===1){!n.room&&xn(n,n.nearest)<=25?R(n.nearest):n.scan?i(n.scan.label+"　·　"+n.scan.distance.toFixed(2)+" m"):i("对准表面读取材质"),n.kick=1;return}if(ae===4){p(),r("snap");return}if(ae===5){if(n.drinks.length&&y<=0){let H=n.drinks.shift();y=1.13,n.boost=90,r("drink"),s(),i("喝下"+H+"　·　奔跑加速 90 秒")}return}if(!uh(ae))return;if(w[ae]<1){T();return}g=ae===2?.128:.214,w[ae]--,n.kick=1,n.ammo=w[ae],n.reserve=x[ae];let K=n.room==="range"&&n.z>=7.7,he=null;K&&(n.round&&n.round.shots++,k.setFromCamera({x:0,y:0},e.camera),he=k.intersectObjects(e.inside().targets,!1)[0]);let le=he?{point:he.point,normal:k.ray.direction.clone().negate(),distance:he.distance,type:"target"}:e.trace?.();if(S.emit(ae,le),r("shot",{pistol:ae===3,inside:!!n.room,material:le?.type,distance:le?.distance}),!!K)if(he){let H=he.object,de=H.userData;de.hit(),r("hit");let N=H.getWorldPosition(new X),Ke=Math.max(1,10-Math.floor(10*N.distanceTo(he.point)/(de.radius||.72)));n.round?(n.round.hits++,n.round.score+=Ke+Math.min(4,Math.floor(n.round.streak++/3))):i("第 "+de.lane+" 靶　·　"+Ke+" 环")}else n.round&&(n.round.streak=0)}function Q(j){if(j.run){j.run();return}switch(j.kind){case"exit":c();break;case"lesson":b();break;case"sit":l(j.seat);break;case"read":C();break;case"buy":_();break;case"shoot":O();break}}function ie(){if(n.seated){l(null);return}if(n.ride){f();return}let j=n.target;if(!j){i("靠近同学、车辆或地图地标后互动");return}switch(j.kind){case"special":j.p.run();break;case"walk":R(j.p);break;case"building":a(j.p);break;case"person":B(j.p);break;case"bike":u(j.p);break;default:Q(j.p)}}function Te(j){if(g=Math.max(0,g-j),n.kick=Math.max(0,n.kick-j*7.8),m=Math.max(0,m-j),n.boost=Math.max(0,n.boost-j),y>0&&(y-=j,y<=0&&n.item===5&&!n.drinks.length&&(n.item=0)),n.drinking=y>0?Math.sin(Math.PI*y/1.13):0,h>0&&(h=Math.max(0,h-j),!h&&uh(n.item))){let ae=n.item,K=Math.min(x[ae],(ae===2?30:12)-w[ae]);w[ae]+=K,x[ae]-=K}if(n.reload=h/1.22,n.ammo=w[n.item]||0,n.reserve=x[n.item]||0,n.round){let ae=n.round;ae.t=Math.max(0,ae.t-j),n.challenge=Math.ceil(ae.t)+"s　"+ae.score+" 分　·　"+ae.hits+" 中",ae.t<=0&&Y()}else n.challenge=n.room==="range"?"自由练习　·　最佳 "+n.best+" 分":""}function fe(){h=g=0,n.kick=n.reload=0,S.clear()}return{use:U,action:ie,choose:V,reload:T,update:Te,begin:O,stamp:R,talk:B,spot:Q,finish:Y,frameFX:S.frame,clearFX:fe}}var ds=Math.PI,$s=41.37,fs=42.195,zm=4*fs+ds*2*$s;function fd(n,e=0){let t=$s+e,i=n*zm,r,s,o;return i<=fs?(r=t,s=-i,o=0):(i-=fs)<=ds*$s?(o=i/$s,r=t*Math.cos(o),s=-fs-t*Math.sin(o)):(i-=ds*$s)<=2*fs?(r=-t,s=-fs+i,o=ds):(i-=2*fs)<=ds*$s?(o=ds+i/$s,r=t*Math.cos(o),s=fs-t*Math.sin(o)):(r=t,s=fs-(i-ds*$s),o=2*ds),{x:r-641.92,z:s-398.48,yaw:o}}function Vm(n,e,{play:t,toast:i,save:r,stop:s,ride:o,dialog:a}){let c=document.createElement("canvas");c.width=896,c.height=376;let l=new gi(c);l.colorSpace=_n;let f=c.getContext("2d"),u=new kt,p=new Tn(17.36,7.25),d=new Gt({map:l,toneMapped:!1});n.add(u),u.visible=!1;for(let b of[-1,1]){let _=new pt(p,d);_.position.set(-641.92,15.11,-398.48+103.49*b),_.rotation.y=b<0?0:ds,u.add(_)}let g="";function y(){if(u.visible=e.id==="xiaoxiang"&&!e.room&&Math.hypot(e.x+641.92,e.z+398.48)<255,!u.visible)return;let b=e.lap,_=b?Math.max(0,b.elapsed).toFixed(1)+" s":"C S U",C=b?"CHECKPOINT    "+String(b.count).padStart(2,"0")+"   /   24":"中  南  大  学    ·    校  园  田  径",B=Math.floor(e.hour*60);_+C+B!==g&&(g=_+C+B,f.fillStyle="#0c2027",f.fillRect(0,0,896,376),f.fillStyle="#82f8cf",f.fillRect(39,86,818,4),f.font="bold 35px Arial",f.textAlign="left",f.fillText("ROAM     /     TRACK & FIELD",39,61),f.textAlign="right",f.fillText(String(Math.floor(B/60)).padStart(2,"0")+":"+String(B%60).padStart(2,"0"),854,61),f.textAlign="center",f.fillStyle="#ffc579",f.font="bold 150px Arial",f.fillText(_,448,244),f.font="bold 42px Microsoft YaHei",f.fillStyle="#c5fffb",f.fillText(C,448,329),l.needsUpdate=!0)}let h=new kt;n.add(h),h.visible=!1;let m=[],S=null;function w(){let b=new rr(2.78,.075,7,56),_=new Gt({color:5304274}),C=new Gt({color:16764006}),B=new Gt({color:6401469,transparent:!0,opacity:.29,depthWrite:!1});for(let V=0;V<24;V++){let O=fd((V+1)/24),Y=new pt(b,_);Y.position.set(O.x,.32,O.z),Y.rotation.y=O.yaw,h.add(Y),m.push({mesh:Y,p:O,a:_,b:C,c:B})}S=Array.from({length:3},(V,O)=>{let Y=Br(1+O*3);return h.add(Y),Y})}function x(){return!e.room&&e.id==="xiaoxiang"&&Math.hypot(e.x+641.92,e.z+398.48)<108}function M(b){e.lap&&!b&&i("已结束计时"),e.lap=null,h.visible=!1,e.challenge=""}function v(b){S||w(),e.ride&&s();let _=fd(0);Object.assign(e,_,{pitch:-.02,y:.17,item:0,jump:0,vy:0,speed:0,velocity:0,nav:null}),b&&o(),e.lap={bike:b,count:0,elapsed:-2.96,tick:0},h.visible=!0}function A(){if(e.lap){M();return}if(!x())return i("先在地图前往潇湘校区 · 体育场");let b=_=>_?_.toFixed(2)+" 秒":"暂无纪录";a("环场计时赛",`沿跑道逆时针穿过 24 道光门。按 J 可中止。赛前会自动对齐起点。

跑步个人最佳　`+b(e.flags.runBest)+`
骑行个人最佳　`+b(e.flags.bikeBest),[{label:"跑步　·　Shift 冲刺",run:()=>v(!1)},{label:"骑行　·　A / D 转弯",run:()=>v(!0)}])}function R(b,_){y();let C=e.lap;if(!C)return;if(C.bike!==e.ride||!x()){M();return}let B=C.elapsed+=b;if(B<0){let Y=Math.ceil(-B);C.tick!==Y&&(C.tick=Y,t("click")),e.challenge="准备　"+Y}else C.tick!==0&&(t("bell"),C.tick=0),e.challenge=(C.bike?"骑行":"跑步")+"　"+B.toFixed(2)+" 秒　·　"+C.count+" / 24";S.forEach((Y,T)=>{let k=C.bike?5.63-T*.44:5.23+T*.42,U=fd(Math.max(0,B*k/zm)%1,[-3.08,-1.65,2.75][T]);Y.position.set(U.x,.17,U.z),Y.rotation.y=U.yaw,Y.userData.animate({time:_+T*.31,dt:b,run:B>0,speed:B<0?0:k})});let V=m[C.count].p,O=Math.hypot(e.x-V.x,e.z-V.z);if(B>=0&&O<3.35&&(C.count++,t("hit"),C.count===24)){let Y=C.bike?"bikeBest":"runBest",T=!e.flags[Y]||B<e.flags[Y];T&&(e.flags[Y]=B);let k=T?64:32;e.coins+=k,r(),M(!0),e.ride&&s(),t("scan"),a("冲线　·　"+B.toFixed(2)+" 秒",(T?"刷新个人纪录！":"完成一整圈！")+`

穿过全部 24 道光门，获得 `+k+" 校园币。",[{label:"再来一次",run:()=>v(C.bike)},{label:"休息一下",run:()=>{}}]);return}for(let Y=0;Y<24;Y++){let{mesh:T,a:k,b:U,c:Q}=m[Y];T.visible=Y>=C.count&&Y<C.count+5,T.material=Y===C.count?Y===23?U:k:Q}}return{ask:A,valid:x,update:R,cancel:M}}var Gm={yuelu:[["采矿楼",42.4,417.6,26.4,98,34],["文法楼",105.7,396.2,34.8,47,30],["物理楼",92.6,349.2,30.7,71,23],["管理楼",83.7,280,31.6,69,33],["甘棠1栋",310.7,383.6,19.1,23,39],["高家坪18栋",330.1,340.1,21.7,25,18],["机械楼",-2.8,285.9,28.2,66,24],["特冶楼",-17.1,232,28.3,103,33],["地信学院",92.6,231.5,28.3,93,58],["冶金馆",29.9,177,24.9,117,36],["化学楼",-80,91.4,28,81,30],["一办",105.6,68.3,24.1,64,23],["力学馆",-76.7,134.7,23.1,80,22],["理学楼",15.9,78.2,28.1,84,30],["升华北楼",-1.6,-54,28.6,81,30],["饮食文化城",-38.4,-322.6,32.5,95,84],["学生3舍",-31.2,-256.8,31,80,37],["学生2舍",-21,-201.3,28.8,81,37],["教工1舍",160.3,-252.7,35.6,70,24],["教工4舍",116.7,-206,30,76,28],["教工2舍",118.1,-178.7,29,80,28],["教工3舍",96.2,-115.3,29,89,36],["三办",169.3,-126.8,24.6,45,21],["计算机楼",178.9,-47.7,24.7,46,22],["生物楼",284.5,23.6,28.2,69,71],["九食堂",305.4,281.7,14.9,37,47],["三一研究院大楼",-301.6,-38.1,32.5,63,85],["米塔尔金属工业研究院",-320.2,25.3,27.2,127,45],["电力科场",-464.7,22.1,11.6,39,18],["新研究生公寓",-97.8,-419.9,43.8,101,32],["学生14舍",-137.7,-470.5,46.6,43,61],["桃花学生公寓A",-250.5,-487.7,45.2,97,34],["桃花学生公寓B",-239.5,-527.3,49.9,80,33],["桃花学生公寓C",-312.2,-517.4,45.6,61,30],["学生13舍",-195,-448.1,42.1,51,34],["学生15舍",-326.9,-213,34.5,61,33],["玉兰餐厅遗址",-371.1,-229.6,16.1,27,24],["学生10舍",-248.7,-237.7,30.2,77,28],["科技楼",134.2,308.5,32.4,29,88],["职工医院",271.4,-157.2,29.9,58,24],["云麓山庄",194.9,-200.6,32.2,59,52],["国际报告厅",-76.9,-25.5,20.1,36,34],["科教北楼",-104,-92.7,30.9,76,33],["科教南楼",-89.7,9.4,32.5,78,51],["宿舍楼",-150.3,459.9,20.6,42,17],["建设新村13栋",-412.5,83.8,23.5,44,18],["胜利1村3栋",386.7,572.6,20.4,30,14],["甘棠9栋",380.9,441.1,20.3,45,20],["学生5舍",-136.7,-372.1,32.2,70,32],["学生4舍",-45.9,-390.2,43.2,69,30],["汽车队",155.8,449.6,6.8,73,64],["学生11舍",-335.7,-256.7,28.8,55,23],["学生6舍",-133.3,-337.8,32.8,76,25],["院落附楼 · 9715",-314.6,-148.3,16.6,51,31],["逸夫楼",-112,-44.2,28.6,46,79],["静宜园 1 栋",199.2,654,23.7,58,22],["静宜园7栋",193.9,625,23.7,57,21],["静宜园2栋",247.6,638.4,21.4,24,23],["静宜园3栋",241.3,601.8,21.4,26,25],["湖南省工程研究中心",-367.6,-12.7,25.6,51,21],["湖南省工程研究中心 · 2",-368,-39.1,25.9,48,22],["湖南省工程研究中心 · 3",-368.9,-63.4,25.9,46,23],["后勤保障部能源管理中心",-454.1,-27.6,22.5,72,33],["静宜园8栋",189.9,596.3,23.7,57,21],["静宜园4栋",235.8,564.4,21.4,26,25],["静宜园9栋",190.3,565.5,23.7,57,21],["静宜园5栋",230.6,525.4,21.4,26,25],["静宜园10栋",188.4,533.7,23.7,53,21],["静宜园11栋",196.8,497.7,25.8,60,20],["静宜园12栋",154.9,492.6,24.2,26,27],["出版社",288.1,148.4,21.5,39,42],["高坪6栋",325.5,129.9,27.9,37,16],["高坪5栋",321.7,103.9,29.2,37,16],["高家坪17栋",366.4,99,33,46,17],["高家坪16栋",381.1,120.3,32.9,54,20],["高家坪15栋",400.9,144.2,32.8,31,17],["高家坪14栋",411.1,169.5,31.9,43,18],["高坪7栋",343.9,155,29.2,70,28],["高坪8栋",365.1,179.4,29.5,35,16],["高家坪20栋",368.4,202.1,29.1,42,17],["高家坪12栋",372.6,226.9,29,42,17],["甘棠2栋",303.9,332.2,19.3,23,39],["高坪10栋",313,208.8,25.2,69,25],["高坪9栋",310.1,185.5,25.1,69,25],["高坪11栋",316.3,236.4,25.3,69,25],["高家坪11栋",361.3,253.6,28.3,72,23],["高家坪10栋",365.9,276.3,28.1,72,23],["高家坪9栋",366.7,301.9,27.5,66,24],["高家坪8栋",379.8,326.2,27.4,54,24],["高家坪7栋",368,361.6,25.6,93,28],["高家坪6栋",372.6,385.7,25,93,26],["高家坪1栋",441,404.1,25.8,79,23],["高家坪2栋",461.2,352.2,29.2,81,29],["高家坪3栋",460.4,327.5,30.6,88,28],["高家坪4栋",462.1,301.3,31.6,96,30],["高家坪5栋",458.9,276.3,32,96,30],["高家坪19栋",442.1,255.6,31.4,69,25],["甘棠8栋",449,377.9,24.2,45,20],["甘棠6栋",429.3,459.6,20.1,27,15],["甘棠7栋",425.7,435.3,21,27,15],["甘棠3栋",464.7,428.9,21.9,36,17],["甘棠4栋",469.6,455.7,20.7,38,18],["甘棠5栋",434.8,483.6,18.7,61,23],["院落附楼 · 1124",-96.1,-268.4,23.2,18,15],["胜利3村3栋",376.8,483.2,18.1,30,15],["胜利3村2栋",382.8,514.5,17.4,39,20],["胜利3村1栋",386,545.2,18.3,39,18],["胜利4村9栋",304.3,469.2,21.8,75,23],["胜利4村10栋",318.9,501.2,18.7,54,19],["胜利1村2栋",389.6,595.2,20.4,30,15],["胜利1村1栋",393.6,616.3,20.1,31,15],["胜利1村4栋",425.7,589.2,20.1,31,15],["幼儿园综合楼",418.8,564.6,8.4,25,15],["胜利1村6栋",457.1,562.4,20.4,41,15],["老年活动中心",48.1,457.8,23.1,47,34],["职工医院 · 2",272.6,-110.9,22.5,44,16],["学生7舍",-263.3,-356.9,27.2,75,28],["学生8舍",-258.6,-310.7,29.6,79,29],["学生9舍",-247.5,-273.5,29.3,68,26],["宏远楼",-142.2,417.7,10.5,17,14],["教学楼",-182.4,389.8,15.5,82,28],["院落附楼 · 1398",-186.6,430.8,8.8,29,12],["院落附楼 · 1399",-198.6,313,19.1,91,26],["建设新村11栋",-155,160.4,26.6,54,22],["建设新村1栋",-185.6,86.9,30.8,43,19],["建设新村6栋",-182.2,115,29.6,43,19],["建设新村2栋",-262.1,96.8,30.6,43,19],["建设新村7栋",-259.3,125.1,28.9,42,18],["建设新村3栋",-311.5,104.4,29.3,42,17],["建设新村4栋",-361.4,109.7,26.7,42,18],["建设新村5栋",-404.9,115.1,23.1,32,19],["建设新村8栋",-308.8,132.2,26,42,16],["建设新村9栋",-358.8,138.8,26.1,42,19],["建设新村10栋",-217.2,151.1,27.7,56,21],["建设新村12栋",-360.2,168.5,26,32,19],["建设新村14栋",-313.4,164.9,27.3,46,15],["建设新村15栋",-267.9,159.1,27.2,32,15],["桃花村4栋",-615.9,117.7,20.1,57,18],["桃花村3栋",-619.1,146.3,19.7,57,17],["桃花村2栋",-630,175.4,19.3,38,16],["桃花村1栋",-632,202.9,19.6,44,20],["桃花村6栋",-562.6,195.5,20.8,83,26],["桃花村7栋",-561.9,167.5,20,75,22],["桃花村8栋",-555.3,140.1,20.4,58,19],["桃花村9栋",-553.6,110.8,20.8,45,18],["研究生公寓北楼",-197.3,-394.2,37.2,49,38],["研究生公寓南楼",-197.7,-365.4,37.2,39,23],["学生12舍北",-322.9,-305.3,30.8,33,26],["学生12舍南",-339.5,-282.5,30.8,38,24],["商业街",15.3,-305.3,26.5,19,127],["商业街 · 2",30.5,-286.1,29.4,12,30],["中南MALL",-90.6,-225.4,25.5,25,74],["能源楼",-31.2,423.2,23,50,34],["院落附楼 · 3169",-42.5,451,14.6,25,12],["院落附楼 · 3179",-513.4,185.1,9.8,11,22],["院落附楼 · 3180",-498.4,146.8,15,20,31],["院落附楼 · 3181",-465.2,120.7,7.5,32,19],["资源循环研究院",-188.3,236.6,20.9,47,20],["和平村1栋",221.4,-86.5,31.9,30,14],["和平村2栋",212.8,-141.5,34.5,30,14],["院落附楼 · 2039",305.8,-103.8,18.6,19,35],["院落附楼 · 2040",305.5,-132,18.6,11,23],["院落附楼 · 2041",301.3,-63.4,26.1,30,36],["院落附楼 · 2042",294.1,-82.8,16.4,13,12],["院落附楼 · 2043",275.7,-207.7,34.7,39,53],["院落附楼 · 5502",-437.4,9,19,57,30],["院落附楼 · 5503",-354.6,-191.4,23.5,117,60],["院落附楼 · 5504",-387.1,-212,18.4,22,13],["院落附楼 · 5505",-304.7,-118.6,25.4,56,44],["院落附楼 · 5506",-368.8,-102.3,23.5,47,33],["院落附楼 · 5507",-375,-134.8,25.5,45,19],["科技园 1 栋",-729.9,38.2,22.2,60,57],["院落附楼 · 4321",98.8,-250,27.1,34,22],["院落附楼 · 4322",51.5,-246.1,34.5,36,27],["院落附楼 · 4323",76.2,-243,27.1,17,12],["院落附楼 · 1235",110.7,311.3,15,33,20],["幼儿园",439.3,520.3,13.7,64,51],["科技园 7 栋",-710.9,252.4,17.6,37,55],["科技园 6 栋",-700.6,187.9,19.9,40,35],["科技园 5 栋",-689.4,130.5,19.9,40,34],["科技园 4 栋",-736,142.2,17.6,36,45],["院落附楼 · 2552",-717,134.3,13.9,30,34],["院落附楼 · 2553",-692,158.3,16.2,14,28],["院落附楼 · 2554",-705.1,214.5,16.2,13,24],["院落附楼 · 2228",-12.3,-426.6,46.4,58,14],["院落附楼 · 2229",-30.6,-453.7,40.3,15,32],["院落附楼 · 2230",-9.4,-444,41.3,24,13],["院落附楼 · 2231",-35.1,-413.9,39,11,14],["南校门",282.3,694.8,7.5,22,44],["本部图书馆",208.9,148.9,49.6,80,98],["民主楼",109.4,-13.3,23.6,102,75],["和平楼",263.4,-35.3,23.6,102,75],["第二办公楼",194.8,52.2,32.2,88,45],["升华楼",4.2,-15.2,28.7,86,64],["科教楼",-93.3,37.9,36.8,22,14],["老体育馆",-103.7,337.1,21.3,57,73],["室外游泳池",-93,416.4,7.4,73,98],["交叉学科大楼（在建）",346,628.6,15.7,45,54],["观云池",229.6,359.7,24.2,76,169],["荷花池",27.8,-156.4,20.8,79,88],["憩园亭",-153.6,-222.2,23.2,7,14],["西门",-637.7,81.2,3,6,15],["运动场",-187.9,-40.7,27.2,107,180],["南运动场",-201.1,279.1,10.6,81,49],["升华大道",81,13,10,140,16]],xiaoxiang:[["图书馆",241.3,-44,33.1,57,64],["中南讲堂",235.6,9.4,15.9,56,47],["图书馆北翼",215.8,-84.8,22.5,40,51],["九孔桥",376.5,-72.1,3,173,63],["副田径场",-757.5,-746.6,15.2,110,148],["体育场",-646.7,-398.5,37.4,173,222],["综合体育馆",-446.1,-519.6,29.1,107,161],["游泳馆与羽毛球馆",-534.8,-558.7,18.2,79,89],["网球场",-729.7,-657.4,12.1,122,33],["室外篮排球场",-698.2,-593,12.3,156,84],["南岸东院",165,237.8,23.7,84,55],["南岸中院",-110.4,198.9,27.7,100,128],["南岸西院",-202.3,192.5,23.7,104,140],["综合实验楼",-138,-90.6,23.7,65,79],["西北院楼",-246.1,-99.9,27.7,104,73],["西侧临水楼",-217.4,20.5,23.7,64,56],["桥北院楼",475.3,-168,19.7,68,68],["东门南院",589.2,-93.7,27.7,108,41],["东门展厅",604.5,-142.1,15.7,144,92],["北端院楼",-843.8,-1116.5,27.7,90,82],["北端科研辅楼",-833.8,-933.8,27.7,100,242],["西侧场馆",-688.9,-99.7,17.2,157,169],["西侧服务亭",-369.1,37.6,11.7,41,83],["一食堂",-138,20.5,24.1,53,59],["新宿舍 · 01",-554,125.1,28.6,56,21],["新宿舍 · 02",-493,123,32.2,56,17],["新宿舍 · 03",-430,125.1,32.1,56,21],["新宿舍 · 04",-568,82,28.5,54,17],["新宿舍 · 05",-579,45.1,32.2,56,22],["新宿舍 · 06",-583,3.6,28.5,56,18],["新宿舍 · 07",-507,6.1,28.7,55,21],["新宿舍 · 08",-507,45,32.1,55,17],["新宿舍 · 09",-438,4,32.2,55,17],["新宿舍 · 10",-438,47.1,28.6,55,21],["新宿舍 · 11",-441,85,28.1,54,17],["六角亭",149.2,75.3,7,7,8],["东门",729.9,-151.8,7.8,22,40],["数学与统计学院",396.2,229.9,28,70,41],["物理学院",379.7,189.1,28,70,41],["建筑与艺术学院",386,60,23,86,93],["院系配楼 · 北",438,119,20,32,42],["院系配楼 · 南",454,257,20,20,44],["A 座",2,-131,23,146,43],["B 座",1,-71,26,181,49],["C 座",1,1,29,191,19],["D 座",0,72,21,179,99],["情人坡",105,100,3,22,16],["滨水步道",122,137,3,47,18]],lunan:[["文法楼",91.5,-82.5,19.2,108,63],["马克思主义学院",-53.2,-69.8,25.3,54,33],["第二教学楼",154.8,-315.8,18.8,103,35],["二食堂",-67.3,120.6,18,81,65],["七食堂",144.9,135.9,18,52,62],["八食堂",91.8,338.8,18,87,41],["超微结构与超快过程研究所",149,-259,13.6,39,21],["综合实验楼",4,-79.9,20.8,60,23],["教学附房",-32.6,24.6,11.8,53,26],["鸿业楼",28.5,-266.9,18.9,49,20],["南校区29栋",-69,-141.7,11.8,29,25],["研究生1舍",351.4,-167.1,22.5,38,51],["后勤保障部修建服务中心",109,-452.1,14.6,47,31],["唱克音乐吧",33.6,-299.4,12.2,36,53],["南校礼堂",127,-363.9,19.1,69,37],["楚怡路北口",50.1,-543,9.3,26,8],["升华公寓 24栋",19.4,100.3,25.6,56,23],["升华公寓 21栋",12.4,137.4,25.6,58,24],["升华公寓 7栋",-33.8,315.5,25.6,49,21],["升华公寓 8栋",78.5,302.3,25.6,29,25],["升华公寓 32栋",-245.8,-38.3,26.6,76,31],["升华公寓 14栋",-121.1,193.3,25.4,92,55],["升华公寓 13栋",-59.8,249.8,25.6,77,22],["升华公寓 28栋南",-230.7,42,23.1,78,31],["升华公寓 6栋",-7.1,351.4,25.6,30,25],["升华公寓 28栋北",-236.2,3.1,23.2,78,32],["升华公寓 29栋",-112.4,26.5,22.4,37,22],["升华公寓 12栋",-57.9,283.7,25.6,79,21],["升华公寓 15栋",-156.8,157,25.4,95,44],["升华公寓 20栋",12.9,175.6,25.6,56,22],["升华公寓 1栋南",141.8,472.1,25.6,53,23],["升华公寓 11栋",5.9,272.5,25.6,29,25],["升华公寓 1栋北",144.3,433,25.6,64,23],["升华公寓 33栋",-253,-77.5,26.8,76,30],["升华公寓 26栋",-94.8,65.1,22.4,38,23],["升华公寓 5栋",34.4,368.3,25.6,29,25],["升华公寓 17栋",49.4,254.2,15.9,29,25],["升华公寓 2栋",132.6,395,25.6,53,23],["升华公寓 31栋",-125.6,-48.8,25.6,71,23],["升华公寓 18栋",12.7,234.9,25.6,29,25],["升华公寓 9栋",117.1,303.3,25.6,29,25],["升华公寓 16栋",-182.9,118.4,25.4,98,42],["升华公寓 30栋",-121.9,-11,25.6,56,22],["升华公寓 27栋",-216.6,80.8,22.8,76,31],["升华公寓 10栋",21,307.5,25.6,30,26],["升华公寓 25栋",-39.6,67,22.4,56,23],["升华公寓 42栋",197.7,98.4,19.2,47,26],["升华公寓 36栋",-252.4,-119.1,20.3,74,31],["升华公寓 34栋",-131.1,-92.8,19.2,72,24],["升华公寓 35栋",-144.1,-135.3,19.2,72,23],["升华公寓 39栋",-179.6,-208.8,19.2,65,23],["升华公寓 38栋",-184.4,-169.4,19.2,41,23],["升华公寓 37栋",-130.2,-170.2,19.2,57,24],["升华公寓 44栋",254.8,119.5,19.2,51,27],["升华公寓 43栋",202,139.4,19.2,47,26],["升华公寓 4栋",81.2,391.3,23.6,42,31],["升华公寓 19栋",-44.6,207.2,23.6,42,31],["升华公寓 3栋",88.7,436,23.6,44,31],["南校区19栋",255.5,-255.5,22.4,60,21],["南校区25栋",252.4,-224.3,22.4,49,20],["南校区18栋",253.6,-284.1,22.3,63,25],["南校区27栋",254.8,-315.4,22.8,50,24],["南校区26栋",256.7,-194.1,22.6,51,20],["留学生公寓1栋",-258.3,-156.1,27.4,74,30],["留学生公寓2栋",-265.4,-198.6,27.6,73,30],["南校区6舍",261.5,76.8,22.1,64,29],["南校区5舍",259.8,36.2,22.1,76,29],["南校区2舍",195.6,56.4,22.1,44,22],["南校区1舍",193.3,24.1,22.1,43,22],["南校区1栋",99.9,-547.5,27,39,20],["南校区2栋",102,-523,26.3,39,18],["南校区4栋",153,-552.9,27.1,39,19],["南校区5栋",155.3,-528,26.4,39,18],["南校区28栋",104.2,-488.5,26.1,49,22],["南校区20栋",112.5,-427.5,21.2,50,17],["南校区6栋",159.2,-505.6,22.3,36,15],["南校区7栋",162.6,-473.4,21.8,36,15],["南校区21栋",167.6,-434.1,21.4,50,18],["云麓园社区公共服务中心",215.2,-435.5,14.7,37,25],["南校区10栋",208.8,-458.1,18.3,36,16],["南校区9栋",206.4,-476.9,21.9,37,16],["教工之家",238.6,-406.1,24.2,34,29],["南校区15栋",182.7,-406.3,17.1,57,16],["南校区11栋",121.2,-398.5,17.2,61,18],["南校区8舍",215.4,183.4,22.1,70,25],["南校区14栋",249.6,-341.4,16.4,33,15],["南校区13栋",246.5,-361.8,16.8,34,15],["南校区12栋",244.7,-381.4,17.1,34,15],["24栋",188.7,-376.5,23.7,55,23],["南校区8栋",164.9,-452.4,21.5,35,15],["南校区17栋",3.9,-240.1,22.6,30,19],["南校区16栋",37.1,-240.2,22.1,33,20],["南校区31栋",30.6,-206,22.3,53,18],["南校区30栋",-60.5,-173.5,22.1,33,19],["升华服务部",-100.1,100.3,6.8,14,15],["附房 · 396",87.3,-457.1,9.7,12,18],["附房 · 398",119.2,-462,7.7,9,9],["附房 · 399",107.4,-471.5,13.2,33,15],["南校区23栋",278.4,-352,23.4,31,21],["南校区22栋",274.7,-383.9,24.5,32,20],["南校区32栋",-30.4,-211.9,14.8,20,20],["附房 · 403",-4.7,-144.8,10.1,37,14],["附房 · 144",-31.4,-6.7,15,62,14],["附房 · 145",-37.8,-33.4,11.9,32,13],["附房 · 146",8,-49.8,12,47,14],["附房 · 948",-192.8,-188.9,12.3,14,13],["附房 · 953",185.3,119.6,12.3,14,24],["公共教学楼（在建）",76.1,33.1,23,144,112],["南校体育场",261,-72.9,18.6,98,177],["升华园",-143,46,12,125,109],["半月湖",169,-192,3,76,62],["荷风亭",143,-189,8,9,9],["楚怡路",89,-302,4,26,110]],tianxin:[["春华秋实",-72.9,-117,10,17,11],["西大门广场",-328.4,-91.7,24.2,68,70],["西大门",-385,-92,3.9,7,39],["华表",288,-362.2,14.1,19,19],["詹天佑铜像",357.3,-361.8,5.4,5,3],["办公楼",305.3,-424,18.5,84,17],["北侧附房",320,-448,10.2,25,30],["荷花村西侧住宅",25.2,-358.3,26.1,38,17],["1栋",153.3,-343.5,25.5,49,16],["2栋",98.7,-356.4,25.5,23,14],["建工楼",217.8,-325.8,18,43,21],["球场北侧附楼",77.8,-311.9,10.5,27,12],["六食堂",360.2,-270.2,14.3,68,46],["铁三舍",267.7,-228.6,26.1,78,21],["新四舍",184.6,-228.3,26.1,72,19],["铁一舍",271.6,-186.8,22.8,70,16],["铁二舍",186.2,-184.4,22.8,75,19],["铁十一舍",186.2,-147.4,19.5,43,14],["铁十舍",185.7,-111.9,19.5,44,18],["青年路生活服务楼",345.8,-219.9,18,41,18],["东侧商业街",330.7,-196.8,10.5,10,33],["电子楼",-182.8,-158.2,25.5,92,24],["新五舍 · 北翼",259.9,-144.4,26.1,55,22],["新五舍 · 南翼",260.7,-108,26.1,57,18],["生活服务 · 西北",132,-127.3,10.5,9,14],["生活服务 · 西南",130.4,-100.3,10.5,10,13],["生活服务 · 东南",142.6,-99,10.5,15,8],["第二综合楼",-207.7,-23.5,25.5,72,33],["梅岭路东侧建筑",242.6,-59.9,22.8,44,53],["新1舍",64.2,-9.8,26.1,92,22],["创业路餐饮服务",142.1,3.2,10.5,22,21],["职工医院 · 南楼",178.4,4.7,18,43,16],["职工医院配套",166.6,-18.9,10.5,8,23],["科研配楼 · 北",-149.6,8.4,18,30,21],["新舍附楼",94.7,9,22.8,17,18],["新型动力楼",10.2,23.8,14.3,26,20],["新2舍",70.8,29.2,26.1,79,23],["四食堂北楼",177.4,36.1,14.3,41,19],["科研配楼 · 南",-153.2,43.4,18,32,19],["高速列车研究中心南楼",-63.9,56.8,21.8,70,16],["四食堂",159.5,60.4,14.3,41,21],["新3舍",71.8,64.1,26.1,79,23],["攀登路东侧实验楼",10,69.3,18,27,34],["结构实验室",75.8,95.7,14.3,84,25],["结构实验室南配楼",73.2,124.9,10.5,30,18],["能源中心",2.8,186.1,10.5,28,15],["高铁片区 · 北侧实验楼",-58.3,196.9,18,41,20],["桩基检测培训基地",2,206.2,10.5,27,13],["积雪结冰风洞实验室",.3,228.5,10.5,24,20],["高铁3号楼",-61.7,228.5,18,67,24],["高铁7号楼",3.8,261.4,14.3,32,27],["高铁8号楼",35.3,380.2,14.3,72,40],["高铁9号楼",52,409.9,14.3,58,34],["高铁9号楼辅助建筑",72.5,416.1,6.8,28,19],["铁道学科发展大楼 · 南塔",53.6,-124.6,55.3,94,21],["铁道学科发展大楼 · 北塔",53.2,-170.1,60,94,21],["荷花村",36.6,-335.6,17.6,71,62],["创业路服务中心",143,-118,8.4,14,31],["职工医院北楼",179.6,-31.7,12.2,43,24],["梅岭路围合庭院",231.3,-2.5,17.8,43,45],["高速列车研究中心北楼",-64.4,21.9,24.5,63,26],["高铁2号楼",-63.2,268,19.7,67,42],["高铁1号楼",-48,329.4,18.4,36,50],["高铁6号楼",25.8,293.5,15.6,76,34],["高铁5号楼",28.6,337.8,16.2,80,34],["世纪楼",-73.8,-143.6,75.2,53,32],["第一综合楼",-187,-76,26.5,83,34],["图书馆",-74.7,-59,27.2,107,44],["攀登楼",34.2,-55.8,22.4,35,40],["交通楼",-185.3,-205.7,21.1,89,28],["礼堂",358.6,-325.7,14.9,57,43],["体育馆",86.7,-257.4,14.9,28,53],["复兴号车头展示",-237.8,-259.6,4.1,9,32],["建设 JS1953",87.5,-58.1,5.2,24,4],["东风4",151.1,-71.4,4.8,20,12],["韶山3",145.4,-36.2,5.7,16,17],["铁路园",99.2,-58.3,5.7,67,39],["田径场",-310,-270.9,18.4,94,175],["东田径场",-63.2,-272.4,17.9,92,170],["梧桐路",8,-93,4,116,14]],xinglin:[["湘雅图书馆",-63.8,-75.9,24.8,93,50],["体育馆",-147.8,170.1,21.6,43,72],["福庆楼 · 西翼",42.4,33.1,24.2,42,61],["福庆楼 · 东翼",214,31.8,24.2,41,59],["留学生公寓",-177.3,-58.9,24.6,96,26],["国际教育学院",-154.8,-23.5,21.2,48,17],["学生食堂与后勤院",-91.3,-152.5,14.4,49,49],["孝骞楼",128,-18.1,34.9,202,51],["福庆楼",127.7,24.7,23.5,145,51],["田径场",-56.4,123.6,18.7,96,178],["药学与生命科学大楼",53.4,130.1,30.1,75,86],["护理与公共卫生大楼",202.6,130,30.1,75,91],["南门",171.6,196.7,4.5,120,8],["湘雅四贤",-7.1,-104.8,5.2,31,7],["文化长廊",73.7,57.6,3.8,17,11],["杏林学生公寓（在建）",-184.6,183.4,52.9,24,64],["湘雅学生公寓4号楼",-207.4,-161.7,26.1,41,19],["湘雅学生公寓-5号楼",-210.4,-128.5,26.1,48,19],["校舍 · 11",58.2,-181.1,21.8,59,20],["医学形态楼",118.3,-195.3,21.8,39,17],["校舍 · 13",55.5,-152.8,21.8,50,23],["病理学楼",121.8,-159,21.8,46,20],["校舍 · 15",56.9,-119.2,18,49,16],["实验动物楼",119,-106.5,21.8,41,29],["校舍 · 17",70,-95.1,18,26,18],["北院服务用房",-20.7,-161.4,21.8,54,45],["湘雅学生公寓-1号楼",-92.9,-198.1,26.1,64,19],["湘雅学生宿舍2号楼",-150.2,-195.9,26.1,45,18],["湘雅学生宿舍3号楼",-201,-196.1,26.1,45,19],["校舍 · 30",-23.3,-205,18,63,12],["校舍 · 31",88,-116.5,8.4,8,14],["实验动物学部",166.4,-146,25.5,23,73],["校舍 · 37",4.6,-117,18,19,20],["西区宿舍",-211.6,-91.4,26.1,48,19],["饮食中心-十二食堂",-154.8,-92.5,18,50,31]],kaifu:[["湘雅校门",-53.5,200.7,9.9,39,6],["孝骞楼",71.3,71.6,12.9,45,30],["福庆礼堂",119.1,73.8,14,49,22],["湘雅学术楼",-12.7,188.1,54.5,40,29],["校舍 · 00",-44.1,-113.8,22.8,54,24],["校舍 · 01",-25.1,-174.5,25.6,49,19],["校舍 · 02",28.9,-208.3,22.7,72,29],["校舍 · 03",32.1,-181.8,22.8,55,23],["校舍 · 04",-197.4,168.8,26.1,53,21],["校舍 · 05",-249.4,164.2,22.8,38,21],["校舍 · 06",-126,44,22.4,71,13],["校舍 · 07",-186.6,43,22.2,43,12],["校舍 · 10",-243.2,118.7,26.1,39,17],["校舍 · 11",-191.3,123.1,26.1,58,18],["校舍 · 12",-187,95.4,22.8,49,16],["校舍 · 19",147.5,169.6,22.4,58,21],["校舍 · 22",162.9,96,25.5,48,30],["校舍 · 26",186,65,21.8,46,21],["校舍 · 18",173.8,205.6,18,16,34],["校舍 · 20",148.4,155.2,10.5,18,14],["院区楼群 · 01",-172,-2.7,26,53,16],["院区楼群 · 02",-225,-7.1,22.8,34,19],["院区楼群 · 03",-235,32,25.5,18,38],["院区楼群 · 04",-131,93.5,26.6,46,18],["院区楼群 · 05",-131,121.4,26.1,45,19],["院区楼群 · 06",-129,162.5,29.3,39,18],["院区楼群 · 07",-88,176.6,25.5,31,18],["院区楼群 · 08",-76,94.8,23,20,25],["院区楼群 · 09",-121,20.6,22.8,48,14],["院区楼群 · 10",-131,-27.7,23.3,44,19],["院区楼群 · 11",-74,-18,26.1,49,20],["院区楼群 · 12",-49,-59,22.8,37,25],["院区楼群 · 13",-39,-89,22.8,40,22],["院区楼群 · 14",-30,-146,22.8,41,20],["院区楼群 · 15",22,-146,22.2,41,22],["院区楼群 · 16",17,-91.9,19.5,38,19],["院区楼群 · 17",8,-52.9,25.5,36,20],["院区楼群 · 18",4,-24.9,21.8,43,17],["院区楼群 · 19",0,-3,17.7,47,18],["院区楼群 · 20",-2,42.3,21.8,40,18],["院区楼群 · 21",-6,66.6,21.8,42,18],["院区楼群 · 22",91,-141,22.8,42,30],["院区楼群 · 23",115,-112,26.1,79,47],["院区楼群 · 24",119,-81,26.1,74,41],["院区楼群 · 25",124,-42,21.8,65,25],["院区楼群 · 26",107,-12,21.8,50,22],["院区楼群 · 27",88,20,21.8,44,20],["院区楼群 · 28",152,26,21.8,42,22],["院区楼群 · 29",155,-2.9,21.8,21,19],["院区楼群 · 30",234,-35,25.5,67,28],["院区楼群 · 31",233,-67,21.8,40,31],["院区楼群 · 32",62,117.1,18,42,17],["院区楼群 · 33",102,129.6,21.8,29,17],["院区楼群 · 34",79,47.4,18,25,16],["院区楼群 · 35",-82,136,21.8,16,45],["临街医疗楼 · 近邻",73,304,33,110,39],["南院 · 东翼",129.5,358.3,40.5,39,109],["医院西侧 · 科研楼",-61,397,48,50,68],["临街红砖教学楼",58.2,193.7,19.2,67,26],["教学区南翼",53.8,159.5,22.9,80,23],["口腔医学教学楼",-24.4,152.8,19.2,46,18],["教学区横楼",11.3,95.4,22.9,96,24],["东南侧实验楼",129.2,209.2,22.9,61,21],["东侧科研楼",157.9,127.1,22.9,70,30],["湘雅红楼",30.4,391.5,26.9,106,45],["湘雅路",-56,220,4,116,19],["林荫道",-54,130,3,17,97]]};var Hm={yuelu:{南校门:"粉色门楼横跨入口，抬头可见门楣和校名。沿中轴向北飞，山麓与观云池渐渐展开。",和平楼:"灰瓦屋面、三联拱窗和开阔前庭组成临街主立面。向西望去，可以找到与它相呼应的民主楼。",民主楼:"双翼围合起前庭，中央连续的拱窗把视线引向入口。试试从和平楼沿轴线飞过来。",升华楼:"两片弧形翼楼以空中连桥相接。沿升华大道掠过时，楼体弧线格外清晰。",升华大道:"沿路展开的是本部老建筑与林荫庭院。把镜头朝东，和平楼就在这条轴线上。",本部图书馆:"位于观云池以北，正面朝向开阔中轴。从池畔慢慢升高，可以看清屋顶与山坡之间的层次。",观云池:"水面向北衔接图书馆前的中轴广场。试着在晚霞中沿池边向南回望校门。",荷花池:"曲桥串起两座临水小亭。拉低视角时，可以在树林之间寻找桥面折转的路线。",第二办公楼:"入口的一排连拱托起红瓦屋面。转到正面，可以数一数五个相邻的拱口。",老体育馆:"弧面钢屋盖跨过比赛空间，向南是室外泳池。俯拍最容易辨认这组相邻的体育设施。",运动场:"跑道围合中央草坪，西侧校舍沿着坡地展开。切换至步行，可以进入场地周围探索。"},xiaoxiang:{东门:"双侧门厅与弧形柱列围出入口。沿道路向西，九孔桥和图书馆依次出现在视野里。",图书馆:"西侧台阶通往正门，雨棚上方是细密的竖向遮阳格栅。落地后可进入大厅和阅览区。风景模式下不妨绕到东面看幕墙。",图书馆北翼:"北翼贴着主楼展开，垂直遮阳构件与主楼呼应。沿西侧广场向南可以到达主入口。",中南讲堂:"位于图书馆南侧，柱廊、金色题字和转角挑台是辨认讲堂的线索。",九孔桥:"九跨桥拱连接两岸。贴着水面侧看，可以分辨桥腹、连续栏板和岸边的林荫路。","A 座":"综合教学楼最北面的一排。北入口的菱形格栅罩着玻璃雨篷，南侧经连廊通往 B 座。走进多媒体教室，坐下听课，再试一次随堂测验。","B 座":"南门高廊把东西两个院落连在一起，中庭上方是采光顶。去自习室找一盏亮着的桌灯，翻翻桌上的笔记。","C 座":"两翼间嵌着一座圆厅，棋盘状采光顶从空中就能认出。走进「四季来信」影像展，收集玉带河的四张明信片。","D 座":"弧形外廊和放射梁在湖边展开，像一把打开的折扇。到排练室听一段旋律，接对最后一小节，去情人坡听安可曲。",一食堂:"浅色石框围出临水幕墙，北侧入口藏在架空层下。傍晚从露台方向看暖光亮起，也可以落地买杯饮料。",情人坡:"D 座东侧的开阔草坡。落地后向西北走上草坡，靠近长椅按 E 坐下，等晚霞映上玉带河。",滨水步道:"红色慢行道旁是一段亲水木栈道。顺着水岸向北，能走到垂柳、拱桥和六角亭。",六角亭:"青石台基托着朱柱与攒尖屋顶，两座小拱桥串联起亭边小径。看夕阳时，试试把亭檐留在画面一角。",体育场:"环形看台包围足球场和跑道，西看台上方悬着月牙形大挑檐。俯瞰时可以看到屋面的放射状桁架。",综合体育馆:"连续折线屋脊覆盖室内场地。转到玻璃门廊一侧，可以看到主馆和副馆的错位关系。",游泳馆与羽毛球馆:"主馆旁较低的场馆组，沿斜向轴线展开。南侧踏步通往场馆外的开放空间。",副田径场:"主场以北的训练场地。跑道围着中央草地，边缘排列着球门和高杆灯。",数学与统计学院:"数理楼南院。西侧石墙上的竖排院名引向玻璃门厅，升高后能看到连廊和三角天井。建模工坊有一道路线题，替骑手算算哪条路最快。",物理学院:"数理楼北院与南侧数统院共用一条中脊。三层玻璃门厅旁排着细长的深窗，内院留出球场。进入光学实验室，试着把接收器对准反射光。",建筑与艺术学院:"沿东南岸向北飞，折线屋面和长廊围出院落。绕到西侧可见悬挑雨棚和异形窗，模型工作室就在这一站。"},lunan:{半月湖:"水岸向内弯成弧线，岸边有曲桥和绿瓦亭。把视角转向南，便是文法楼的北立面。",荷风亭:"重檐攒尖，亭下设月洞门。沿曲桥从水面一侧看，绿瓦顶和红栏杆会重叠在一起。",文法楼:"北侧主入口面向半月湖方向。贴着外廊飞过，再慢慢升高，就能看清第一教学楼的平面轮廓。",第二教学楼:"教学楼沿楚怡路东侧横向展开，北面就是南校礼堂。课间来这里自习，可以坐下读几页书。",马克思主义学院:"第三教学楼位于文法楼西侧，立面上成排的窗格形成有规律的节奏。",升华园:"楼栋之间留出步道、水景与生活空间。沿屋顶正上方的编号，可以找到每一栋学生公寓。",南校体育场:"田径跑道和足球场占据开阔空间。紧邻的围网内，可以分辨小球场与集中的运动设施。",楚怡路:"顺着路口向北看，第二教学楼和南校礼堂依次展开。这里连接教学片区与北侧出入口。","公共教学楼（在建）":"新教学组团的两翼之间预留连廊。模型保留施工期的结构层和外部防护。"},tianxin:{铁路园:"三段展线分别陈列蒸汽、内燃和电力机车。拉近后，轨枕与道床的变化也值得看看。","建设 JS1953":"在木枕展线上寻找大直径动轮、锅炉和煤水车。这是铁路园蒸汽机车一侧。",东风4:"内燃机车所在的混凝土轨枕展线。靠近车头可对比驾驶室与相邻蒸汽机车的轮廓。",韶山3:"电力机车停在无砟道床上。转到上方，观察车顶和身旁两条展线的不同。",世纪楼:"主塔高出左右两翼的阶梯教室。转到楼前广场，试试把“春华秋实”雕塑收入画面。",西大门:"花岗石校名墙与传达室守在校区西侧。入口正前方是广场地球仪和东西向的林荫道。",图书馆:"原馆、新馆与阅览连廊组成一组相连的建筑。向北看，世纪楼的高塔是清晰的方向标。",梧桐路:"平行于教学组团的树荫路。由这里向东，可以转到铁路园观赏机车展线。",攀登楼:"两端的八角形楼体在俯视下格外清楚。沿着侧翼飞一圈，再去看旁边的铁路园。"},xinglin:{南门:"伸缩门、校名墙和入口前庭组成校区南侧界面。顺着中轴，可以看到福庆楼的门廊。",福庆楼:"折线弧墙在两翼之间展开，中间是玻璃抱厦和桁架门廊。在正面减速，观察高低不同的塔翼。",孝骞楼:"转向北面能看到圆角玻璃楼梯。拉高视点，孝骞楼和福庆楼共同围出教学区的中庭。",文化长廊:"院训长廊位于福庆楼前庭一侧，沿着短廊可以转向田径场。",湘雅图书馆:"阅览空间上方有架空天幕与采光锥。从屋面俯瞰，再滑向侧面，可以对照天幕和主楼的高度。",湘雅四贤:"浮雕石墙与阶前铜像构成一处纪念空间。靠近地面，从正面观察人物与背景的层次。",田径场:"跑道两侧设有看台，体育馆在场地西南。高空适合俯拍两翼看台的布局。"},kaifu:{湘雅校门:"三开间石牌坊面朝湘雅路，校训石碑分列内侧。通过中门，便进入树荫道。",孝骞楼:"红砖墙、橘瓦屋脊与通长回廊围出入口前庭。向东看，福庆礼堂就在不远处。",福庆礼堂:"山花与长窗构成礼堂正面，屋面边角轻轻扬起。从孝骞楼方向望来，两者尺度接近。",湘雅红楼:"位于湘雅路另一侧，中央主楼与左右双翼对称展开。晚霞下，红色墙面的明暗变化尤为清楚。",湘雅路:"牌坊与南院之间的道路。飞向南侧可以找到湘雅红楼，朝北则是林荫道。",林荫道:"两侧树列和木条座椅一路相伴，沿路向南可以回到校门和校训石。",湘雅学术楼:"高出周边街区的学术楼靠近校门，弧形转角和连续带窗是它的识别点。"}};function Wm(n){return/宿舍|公寓|舍|住宅|\d栋|\d村|荷花村/.test(n.name)?"居住":/体育|场$|游泳/.test(n.name)&&!n.name.includes("广场")?"运动":/门$|池$|亭$|园$|大道|湖$|坡$|道$|路$|桥$|铜像|四贤|车头|春华秋实|长廊|JS1953|东风4|韶山3|华表/.test(n.name)?"景观":/医院|医疗|食堂|服务|后勤|商业|餐饮|MALL|院区/.test(n.name)?"生活":"校舍"}function Xm(n,e){if(n.note)return n.note;let t=c=>Math.hypot(c.x-n.x,c.z-n.z),i=e.filter(c=>c!==n&&c.note&&t(c)>12).sort((c,l)=>t(c)-t(l))[0],s=["东","东南","南","西南","西","西北","北","东北"][(Math.round(Math.atan2(i.z-n.z,i.x-n.x)*4/Math.PI)+8)%8],o=n.w>1.6*n.d?"东西向展开":n.d>1.6*n.w?"南北向延伸":"平面较为方整";return(/校舍 ·|附楼 ·|附房 ·|院区楼群 ·|新宿舍 ·/.test(n.name)?"编号仅用于在模型内区分楼栋。":/在建/.test(n.name)?"此处展示的是施工阶段的体量。":/升华公寓/.test(n.name)?"升华园学生生活区的一栋公寓。":/食堂/.test(n.name)?"校园里的餐饮去处。":"")+"从空中看，建筑"+o+"。朝"+s+"约 "+Math.round(t(i))+" 米是"+i.name+"。"}var qm=`
#roam-ui .r-square.r-airbtn{width:auto;padding:0 12px;color:#bcffee}
#roam-ui .r-airbtn kbd{height:20px;min-width:20px;font-size:11px}
#roam-ui .sky-active.sky-clean~.r-toast{display:none!important}
#roam-ui .sky-active>.r-toolbar{z-index:4}
#roam-ui .sky-active>:not(.r-toolbar):not(.sky-layer){display:none!important}
#roam-ui .sky-active .r-airbtn{background:#8bf5db;color:#0e2b33;border-color:#82fadf}
#roam-ui .sky-active .r-airbtn kbd{color:#0e2b33;border-color:#102a3652}
#roam-ui .sky-active.sky-clean>:is(.r-toolbar,.sky-layer){display:none!important}
.sky-layer{position:absolute;inset:0;pointer-events:none;font-size:clamp(13px,.85vw,17px);--sk-glass:linear-gradient(120deg,#081d2cf2,#0e2a39e0);--sk-hair:#d8fff02e}
.sky-layer svg{width:1.35em;height:1.35em}
.sky-upper,.sky-lower{position:absolute;left:var(--edge);display:flex;align-items:center;gap:10px}
.sky-upper{top:var(--inset);z-index:3}
.sky-lower{bottom:var(--inset);max-width:calc(100vw - var(--edge)*2)}
.sky-layer :is(.sky-box,.sky-options),#roam-ui .sky-layer button.sky-box{display:flex;align-items:center;gap:10px;background:var(--sk-glass);padding:0 15px;height:clamp(39px,2.85vw,55px);border-radius:10px;border:1px solid var(--sk-hair);box-shadow:var(--small-shadow)}
.sky-name svg,.sky-box svg{color:var(--mint)}
.sky-name strong{font-size:1.11em;letter-spacing:.07em}
.sky-name span{border-left:1px solid var(--sk-hair);padding-left:11px;font-weight:400;color:#aeeedc;letter-spacing:.14em}
#roam-ui .sky-layer .sky-box:hover,#roam-ui .sky-layer button.sky-box[aria-pressed=true]{background:#103947;color:var(--mint);border-color:#95f2df87}
.sky-labels{position:absolute;inset:0;z-index:0;overflow:hidden}
#roam-ui .sky-labels button{position:absolute;top:0;left:0;background:#112936e6;box-shadow:0 1px 4px #081f3845;border:1px solid #d8eaf935;gap:6px;padding:5px 10px;font-size:1em;line-height:1.25;font-weight:550;letter-spacing:.02em;color:white;border-radius:6px;max-width:260px;will-change:transform}
#roam-ui .sky-labels button::before{content:"";position:absolute;background:linear-gradient(#fcfffd9e,#f8fffe);height:12px;width:1px;top:100%;left:50%}
#roam-ui .sky-labels button::after{content:"";position:absolute;background:white;box-shadow:0 0 0 1px #05131a50,0 1px 5px #07192880;width:5px;height:5px;border-radius:50%;top:calc(100% + 11px);left:calc(50% - 2px)}
#roam-ui .sky-labels button.sky-pin{border-color:#82efcf78;background:#0a303de8}
#roam-ui .sky-labels button.sky-pin i{width:6px;height:6px;border-radius:50%;background:var(--mint)}
#roam-ui .sky-labels button:is(:hover,:focus-visible,.sky-sel){background:#89f5da;color:#08232b;z-index:2;border-color:white}
#roam-ui .sky-labels button:is(:hover,:focus-visible,.sky-sel) i{background:#0e5d60}
#roam-ui .sky-labels button.sky-spot{height:10px;width:10px;border-radius:100%;background:#d3fff6;border:2px solid #1a4151;color:transparent;padding:0;overflow:hidden}
#roam-ui .sky-labels button.sky-spot:hover{color:#093344;width:auto;border-radius:5px;overflow:visible;height:auto;padding:4px 10px;z-index:3}
#roam-ui .sky-labels button.sky-spot:not(:hover) i{display:none}
.sky-layer .sky-box.sky-meter{height:36px;color:#cce4eb;font-size:.96em}
.sky-meter b{min-width:3ch;text-align:right;color:#fff;font:600 1.2em var(--mono)}
.sky-meter i{width:1px;background:var(--sk-hair);height:15px}
.sky-compass{color:var(--mint)}
.sky-options{pointer-events:auto}
.sky-layer .sky-hints{font-weight:500;text-shadow:0 1px 3px #00162d,0 0 9px #011025;letter-spacing:.04em;color:white;margin-left:6px}
.sky-layer .sky-hints strong{font-weight:700;color:#d7fff5}
.sky-layer .sky-panel{position:absolute;bottom:calc(var(--inset) + 59px);left:var(--edge);overflow:hidden;width:min(348px,calc(100vw - 2*var(--edge)));background:var(--sk-glass);border:1px solid var(--sk-hair);box-shadow:0 8px 30px #0018274a;border-radius:16px;pointer-events:auto;line-height:1.72;backdrop-filter:blur(15px)}
.sky-layer .sky-card{padding:18px 20px}
.sky-card small{display:flex;align-items:center;gap:8px;color:#a9eadc;font-size:.9em;letter-spacing:.1em}
.sky-card small::before{content:'';background:var(--mint);width:7px;height:7px;border-radius:100%}
.sky-card h2{font-size:1.59em;line-height:1.24;letter-spacing:.036em;padding:8px 0}
.sky-card p{font-size:1.01em;color:#deedf0;text-wrap:pretty}
#roam-ui .sky-layer .sky-enter{display:flex;width:100%;justify-content:flex-start;text-align:left;margin-top:12px;padding:8px 12px;border:1px solid #a1f5e456;border-radius:8px;color:var(--mint);background:#9af6e419;font-size:.98em}
#roam-ui .sky-layer .sky-enter::after{content:"›";margin-left:auto;font-size:1.4em;line-height:1}
#roam-ui .sky-layer .sky-enter:hover{background:#b2ffee39;border-color:var(--mint)}
#roam-ui .sky-layer .sky-filter{position:absolute;top:14px;right:50px;font-size:.85em;border:1px solid #affee443;color:#bdffef;padding:3px 10px;border-radius:7px}
#roam-ui .sky-layer .sky-filter:hover,#roam-ui .sky-layer .sky-filter[aria-pressed=true]{color:#092633;background:var(--mint)}
.sky-card footer{display:flex;align-items:center;gap:8px;margin-top:15px}
#roam-ui .sky-layer .sky-action{border-radius:8px;height:36px;font-weight:550;padding:0 13px;background:var(--mint);color:#092633;flex:1}
#roam-ui .sky-layer .sky-action:hover{background:#c2fff1}
#roam-ui .sky-layer .sky-secondary{background:#ddfff21a;color:white}
#roam-ui .sky-layer .sky-secondary:hover,#roam-ui .sky-layer .sky-secondary[aria-pressed=true]{background:#ddfff235;color:var(--mint)}
#roam-ui .sky-layer .sky-x{position:absolute;right:11px;top:10px;width:32px;height:32px;border-radius:8px;color:#c0d3d8}
#roam-ui .sky-layer .sky-x:hover{background:#ffffff22;color:white}
.sky-layer .sky-panel.sky-list{width:min(307px,calc(100vw - 2*var(--edge)));top:calc(var(--inset) + clamp(49px,3.7vw,71px));max-height:600px;display:flex;flex-direction:column;border-radius:12px;z-index:3}
.sky-list h2{padding:15px 18px 11px;font-size:1.11em}
.sky-list label{background:#ccfff211;margin:0 14px 10px;padding:6px 10px;border-radius:8px;display:flex;gap:8px;color:var(--mint);align-items:center;border:1px solid #ffffff25}
#roam-ui .sky-list input{min-width:0;width:100%;color:white;cursor:text}
#roam-ui .sky-list input:focus{outline:none}
#roam-ui .sky-list label:focus-within{border-color:var(--mint)}
#roam-ui .sky-list input::placeholder{color:#abc2cc}
.sky-list section{overflow:auto;padding:0 8px 10px;scrollbar-gutter:stable}
#roam-ui .sky-list section button{width:100%;padding:8px 11px;display:flex;text-align:left;white-space:normal;justify-content:space-between;border-radius:6px;line-height:1.4}
#roam-ui .sky-list section button small{color:#98c6ca;white-space:nowrap}
#roam-ui .sky-list section button:hover,#roam-ui .sky-list section button:focus-visible{background:#90ffd723;color:var(--mint)}
#roam-ui .sky-list section p{padding:5px 12px 14px;color:#cce6e8}
@media(max-width:1470px){#roam-ui .r-airbtn kbd,.sky-layer .sky-hints em{display:none}}
@media(max-width:1280px){#roam-ui .r-square.r-airbtn{padding:0 10px}#roam-ui .r-airbtn span{display:none}}
@media(max-width:1100px){.sky-layer .sky-hints{font-size:12px}.sky-layer .sky-box.sky-meter{display:none}}
@media(max-width:960px){.sky-name span{display:none}.sky-layer .sky-hints{display:none}#roam-ui .r-airbtn span{display:none}}
@media(max-width:800px){#roam-ui .r-square.r-airbtn{padding:0 8px}.sky-upper{top:calc(var(--inset) + 41px)}.sky-layer .sky-panel.sky-list{top:calc(var(--inset) + 85px)}}
@media(max-width:620px){.sky-layer .sky-box,#roam-ui .sky-layer button.sky-box{height:33px;padding:0 9px;gap:6px;font-size:12px}.sky-layer .sky-panel{bottom:calc(var(--inset) + 44px)}.sky-layer .sky-card{padding:13px}.sky-layer .sky-card p{font-size:12px}.sky-layer .sky-card h2{font-size:18px}}
@media(max-height:520px){.sky-layer .sky-panel{max-height:53vh;overflow:auto}.sky-layer .sky-card{padding:11px 13px}.sky-card footer{margin-top:8px}.sky-card h2{font-size:1.28em}}
`;var C_={air:"M22 2 13 22 10 14 2 11Z M10 14 22 2",shoe:"M8 4v5l-3 7m3-7 5 4 2 8M8 9l5-1 3 3h4M8 9 5 10l-2 3 M11 3a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0",home:"M3 9 12 4 21 9 12 14Z M3 13 12 18 21 13 M3 17 12 22 21 17",list:"M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11",search:"M20 20l-5-5 M3 10a7 7 0 1 0 14 0 7 7 0 1 0-14 0",pin:"M4 10a8 8 0 1 1 16 0c0 5-8 12-8 12s-8-7-8-12 M9 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0",north:"M12 2 20 21 12 17 4 21Z M12 2V17",close:"M6 6l12 12 M6 18 18 6",orbit:"M6 6 7 10 3 11 M4 10a9 5 0 1 1 0 5 M11 12h2",door:"M10 3h10v18H10 M3 12h12 M10 7l5 5-5 5",height:"M8 6 12 2 16 6 M12 2V17M4 21H20"},Zi=n=>'<svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+C_[n]+'"/></svg>',{sin:Ui,cos:_i,hypot:Do,atan2:Ol,max:An,min:ki,abs:li,round:cr}=Math,ci=cn.clamp,$m=n=>Ol(Ui(n),_i(n)),Ra=n=>n.replace(/[\s·（）]/g,"").toLowerCase(),R_={图书馆:-1.64,东门:1.33,九孔桥:.32,一食堂:-.3,孝骞楼:0,文法楼:Math.PI,南校门:.12,物理学院:-1.04,数学与统计学院:-1.25,建筑与艺术学院:-1.16,中南讲堂:-1.13,情人坡:-1.01,六角亭:-.85,"D 座":.23,荷风亭:.52,体育场:1.25,和平楼:-.22,民主楼:.15,世纪楼:.26,湘雅校门:.18,湘雅红楼:Math.PI+.25},Ym={数学与统计学院:"数统院 数学学院",物理学院:"物理与电子学院 物院",建筑与艺术学院:"建艺院 建筑学院","A 座":"教学楼A座","B 座":"教学楼B座","C 座":"教学楼C座","D 座":"教学楼D座"},Zm={yuelu:[-45,32,670],xiaoxiang:[-30,-271,843],lunan:[20,-21,500],kaifu:[-5,95,348],tianxin:[0,0,476],xinglin:[0,0,262]},dd=new WeakMap;function I_(n){if(dd.has(n))return dd.get(n);let[e,t,i,r]=n.H.bounds,s=10,o=e-215,a=i-215,c=Math.ceil((t-o+215)/s),l=Math.ceil((r-a+215)/s),f=new Float32Array(c*l);for(let{tier:p,mesh:d}of n.tiles){if(p!==0)continue;let g=d.geometry.attributes.position.array;for(let y=0;y<g.length;y+=3){let h=g[y+1];if(h<7)continue;let m=cr((g[y]-o)/s),S=cr((g[y+2]-a)/s);if(m<0||S<0||m>=c||S>=l)continue;let w=m+S*c;f[w]<h&&(f[w]=h)}}function u(p,d){let g=(p-o)/s,y=(d-a)/s,h=An(0,cr(g)-5),m=ki(c-1,cr(g)+5),S=An(0,cr(y)-5),w=ki(l-1,cr(y)+5),x=0;for(let M=S;M<=w;M++)for(let v=h;v<=m;v++){let A=f[M*c+v];A+9>x&&(x=An(x,A+9-.62*s*Math.sqrt((v-g)**2+(M-y)**2)))}return x}return dd.set(n,u),u}function Km({s:n,camera:e,scene:t,canvas:i,keys:r,zone:s,command:o,land:a}){let c=document.querySelector(".r-hud"),l=c.querySelector(".r-toolbar"),f=document.createElement("style");f.textContent=qm,document.head.append(f);let u=document.createElement("button");u.type="button",u.className="r-square r-airbtn",u.dataset.cmd="sky",l.insertBefore(u,l.querySelector(".r-mapbtn")),u.addEventListener("click",se=>{se.stopPropagation(),o("sky"),u.blur()});let p=document.createElement("div");p.hidden=!0,p.className="sky-layer",p.innerHTML=`
 <div class="sky-labels"></div>
 <div class="sky-upper">
  <button class="sky-box sky-name" data-sky="list" title="浏览或搜索本校区所有建筑">${Zi("list")}<strong></strong><span>空中沙盒</span></button>
  <div class="sky-box sky-meter">${Zi("height")}<b></b> m<i></i><div class="sky-compass">${Zi("north")}</div>N</div>
 </div>
 <div class="sky-lower">
  <button class="sky-box" data-sky="home" title="全校区俯瞰">${Zi("home")}全景</button>
  <button class="sky-box" data-sky="pins" aria-pressed="true" title="显示或隐藏楼名 (B)">${Zi("pin")}楼名</button>
  <button class="sky-box" data-sky="search" title="所有建筑与景观">${Zi("search")}找楼</button>
  <div class="sky-hints">拖拽转向　滚轮推拉　<strong>WASD</strong> 飞行　<strong>Q / E</strong> 降升　<strong>L</strong> 步行<em style="font-style:normal">　<strong>C</strong> 纯净画面</em></div>
 </div>
 <article class="sky-panel sky-card" hidden>
  <button class="sky-x" data-sky="close" title="关闭介绍">${Zi("close")}</button>
  <small></small><h2></h2><p></p>
  <button class="sky-enter" data-sky="room" hidden>${Zi("door")}<span></span></button>
  <footer>
   <button class="sky-action sky-secondary" data-sky="orbit" aria-pressed="false">${Zi("orbit")}<span>环绕</span></button>
   <button class="sky-action" data-sky="walk">${Zi("shoe")}在此步行</button>
  </footer>
 </article>
 <aside class="sky-panel sky-list" hidden>
  <button class="sky-x" data-sky="dismiss" title="收起目录">${Zi("close")}</button>
  <h2></h2>
  <button class="sky-filter" data-sky="filter" aria-pressed="false">可进入</button>
  <label>${Zi("search")}<input placeholder="输入楼名或类别" aria-label="搜索建筑" maxlength="40" autocomplete="off" spellcheck="false"></label>
  <section></section>
 </aside>`,c.append(p);let d=se=>p.querySelector(se),g=d(".sky-card"),y=d(".sky-list"),h=d("input"),m=d(".sky-labels"),S=d(".sky-meter b"),w=d(".sky-compass"),x=d('[data-sky="pins"]'),M=d('[data-sky="orbit"]'),v=d(".sky-enter"),A=d(".sky-filter"),R=new X,b=new X,_=new es,C=t.children.find(se=>se.isMesh&&se.geometry?.type==="SphereGeometry"&&se.material.isShaderMaterial&&se.renderOrder===8),B=null;function V(){if(!B){let se=new Tn(11e3,11e3).rotateX(-Math.PI/2),z=new Uint8Array(se.attributes.position.count*4);for(let be=0;be<z.length;be+=4)z.set([91,113,71,1],be);se.setAttribute("tint",new an(z,4,!0)),B=new pt(se,s().tiles[0].mesh.material),B.position.y=-28,B.renderOrder=1,t.add(B)}B.visible=!0}let O=[],Y=null,T=!0,k=null,U=null,Q=null,ie=null,Te=0,fe=0,j=0,ae=0,K=!1,he=0,le=0,H=0,de=0,N=0,Ke="",ke=null,q=!0;function we(se){let z=se?"步行":"沙盒";u.innerHTML=Zi(se?"shoe":"air")+"<span>"+z+"</span><kbd>L</kbd>",u.title=(se?"落地步行":"空中沙盒")+" (L)",u.setAttribute("aria-label",u.title),u.setAttribute("aria-pressed",String(se))}we(!1);function ye(){m.replaceChildren();let se=n.campuses.find(z=>z.id===n.id).places;O=Gm[n.id].map(([z,be,Ce,Oe,Le,ge],Qe)=>{let Ve=Hm[n.id][z],ut=se.find(Yt=>Ra(z)===Ra(Yt.name)||Ym[z]?.split(" ").some(un=>Ra(un)===Ra(Yt.name))),xt=s().near(be,Ce,.44,28)?.[2]||0,Lt=new oi(new X(be-Le*.45,ki(xt,Oe-1),Ce-ge*.45),new X(be+Le*.45,Oe,Ce+ge*.45)),Qt=ut?0:Ve?1:/^校舍 ·|^院区楼群|^院落附楼|附房|新宿舍|升华公寓|村|\d栋/.test(z)?3:2,yn=document.createElement("button");yn.dataset.site=Qe,yn.type="button",yn.title="飞向"+z,yn.hidden=!0,yn.setAttribute("aria-label",z);let Tt=z.length>13?z.slice(0,12)+"…":z;yn.innerHTML=(Qt<2?"<i></i>":"")+Tt,m.append(yn);let Jt={id:Qe,name:z,x:be,z:Ce,top:Oe,w:Le,d:ge,hub:ut,room:hs[ut?.type],base:xt,rank:Qt,note:Ve,box:Lt,btn:yn,wide:[...Tt].reduce((Yt,un)=>Yt+(un.charCodeAt(0)>255?1:.58),0)};return Jt.category=Wm(Jt),Jt}),O.sort((z,be)=>z.rank-be.rank||z.name.localeCompare(be.name,"zh-CN",{numeric:!0})),O.forEach((z,be)=>{z.id=be,z.btn.dataset.site=be}),d(".sky-name strong").textContent=n.campus,d(".sky-list h2").textContent="建筑与景观 · "+O.length,A.textContent="可进入 "+O.filter(z=>z.room).length,A.setAttribute("aria-pressed","false")}function Ee(se){y.hidden=!se,se?(h.value="",oe(),h.focus({preventScroll:!0}),r.clear(),g.hidden=!0):(h.blur(),g.hidden=!Y),q=!0}function oe(){let se=Ra(h.value),z=d(".sky-list section"),be=A.getAttribute("aria-pressed")==="true";z.innerHTML=O.filter(Ce=>(!be||Ce.room)&&Ra(Ce.name+" "+Ce.category+" "+(Ym[Ce.name]||"")+" "+(Ce.room||"")).includes(se)).map(Ce=>'<button data-site="'+Ce.id+'">'+Ce.name+"<small>"+(Ce.room||Ce.category)+"</small></button>").join("")||"<p>没有匹配地点。试试更短的楼名，或关闭「可进入」筛选。</p>",z.scrollTop=0}function Ae(){U=null,M.setAttribute("aria-pressed","false"),M.querySelector("span").textContent="环绕"}function pe(){Y=null,g.hidden=!0,Ae(),q=!0}function Je(se){Y=se,Ee(!1),Ae(),d(".sky-card small").textContent=n.campus+"　/　"+se.category,d(".sky-card h2").textContent=se.name,d(".sky-card p").textContent=Xm(se,O),v.hidden=!se.room,v.querySelector("span").textContent=se.room?"进入"+se.room:"",g.hidden=!1,matchMedia("(prefers-reduced-motion:reduce)").matches||g.animate([{opacity:0,transform:"translateY(7px)"},{opacity:1,transform:"none"}],{duration:215,easing:"ease-out"});let z=(n.id!=="xiaoxiang"&&se.name==="图书馆"?Math.PI+.28:n.id==="xinglin"&&se.name==="孝骞楼"?Math.PI:R_[se.name])??.38;Mt(lt(se,z))}function lt(se,z,be,Ce){let Oe=An(0,se.top-se.base),Le=li(_i(z))*se.w+li(Ui(z))*se.d,ge=li(Ui(z))*se.w+li(_i(z))*se.d,Qe=be||ci(An(Le/An(1,e.aspect*1.12)+ge*.43,Oe*1.35)*1.46,36,228),Ve=se.x+Ui(z)*Qe,ut=se.z+_i(z)*Qe,xt=An(Ce||se.top+.33*Qe,$(Ve,ut));return{x:Ve,y:xt,z:ut,yaw:z,pitch:-Ol(xt-se.base-.45*Oe,Qe)}}function Mt(se){let{x:z,y:be,z:Ce,yaw:Oe,pitch:Le}=n,ge=Do(se.x-z,se.y-be,se.z-Ce);Te=fe=j=ae=0,k={x:z,y:be,z:Ce,yaw:Oe,pitch:Le,goal:se,age:0,duration:matchMedia("(prefers-reduced-motion:reduce)").matches?.001:ci(.69+ge/690,.81,2.06)}}function G(){Ee(!1),pe();let se=O.map(ge=>ge.x),z=O.map(ge=>ge.z),be=(ki(...se)+An(...se))*.5,Ce=(ki(...z)+An(...z))*.5,Oe=An((An(...se)-ki(...se))/(.91*e.aspect),(An(...z)-ki(...z))/.74),Le=ki(2280,Oe+54);Mt({x:be,y:Le,z:Ce+.006*Le,yaw:0,pitch:-1.546})}function L(){T=!T,m.hidden=!T,x.setAttribute("aria-pressed",String(T)),q=!0}function te(){K=!K,c.classList.toggle("sky-clean",K),q=!0}function Re(){if(n.sky||!s())return;ie={x:n.x,y:n.y,z:n.z,yaw:n.yaw,pitch:n.pitch,place:n.place,nearest:n.nearest,nav:n.nav,flashlight:n.flashlight,near:e.near,far:e.far,fov:e.fov},e.near=.62,e.far=4480,e.fov=56,C?.scale.setScalar(3.46),V();let se=c.parentElement.querySelector(".r-toast");se&&(se.hidden=!0),Object.assign(n,{sky:!0,nav:null,focus:null,flashlight:!1,prompt:"",target:null}),p.hidden=!1,c.classList.add("sky-active"),we(!0),T=!0,m.hidden=!1,x.setAttribute("aria-pressed","true"),ye();let[z,be]=Zm[n.id],Ce=Ol(n.x-z,n.z-be),Oe=-1.04,Le=ki(254,Zm[n.id][2]*.49),ge=n.x+Ui(Ce)*Le*.35,Qe=n.z+_i(Ce)*Le*.35;n.y=An(n.y+11,$(n.x,n.z)),Mt({x:ge,z:Qe,y:n.y+Le,yaw:Ce,pitch:Oe}),i.focus({preventScroll:!0})}function Pe(){if(!n.sky)return;K&&te(),pe(),Ee(!1),we(!1),c.classList.remove("sky-active"),p.hidden=!0,m.replaceChildren(),d(".sky-list section").replaceChildren(),O=[],Q=k=null,Te=fe=j=ae=0,r.clear();let{near:se,far:z,fov:be,...Ce}=ie;Object.assign(e,{near:se,far:z,fov:be}),e.updateProjectionMatrix(),C?.scale.setScalar(1),B&&(B.visible=!1),Object.assign(n,Ce,{sky:!1}),s()?.park&&(s().park.group.userData.sky=0),i.style.cursor=""}function $(se,z){let be=An(15,s().ground(se,z)+10,I_(s())(se,z));for(let Ce of O){let Oe=li(Ce.x-se)-Ce.w*.52,Le=li(Ce.z-z)-Ce.d*.52;Oe>80||Le>80||(be=An(be,Ce.top+7-An(0,Oe,Le)*.75))}return be}function $e(se,z){let be=s().ground,Ce=be(se,z);if(Ce<-200)return!1;for(let Oe of[.224,.55,1.1])for(let[Le,ge]of[[Oe,0],[-Oe,0],[0,Oe],[0,-Oe],[Oe,Oe],[-Oe,-Oe],[Oe,-Oe],[-Oe,Oe]])if(li(be(se+Le,z+ge)-Ce)>.44)return!1;return!0}function Ue(se=Y){let z=s().ground;if(se?.hub){let{x:Tt,z:Jt,pitch:Yt,yaw:un}=se.hub;if($e(Tt,Jt))return{x:Tt,y:z(Tt,Jt),z:Jt,pitch:Yt,yaw:un}}let[be,Ce,Oe,Le]=s().H.bounds,ge=se?0:ci((n.y-2)/Math.tan(-n.pitch),0,155),Qe=ci(se?.x??n.x-Ui(n.yaw)*ge,be+2,Ce-2),Ve=ci(se?.z??n.z-_i(n.yaw)*ge,Oe+2,Le-2);for(let Tt=0;Tt<3900;Tt++){let Jt=n.yaw+Tt*2.399963,Yt=Tt===0?0:Tt<40?5+Tt*.6:Math.sqrt(Tt-40)*2.15,un=Qe+Yt*Ui(Jt),Sn=Ve+Yt*_i(Jt);if(!(se&&li(un-se.x)<se.w*.46&&li(Sn-se.z)<se.d*.46)&&$e(un,Sn))return{x:un,y:z(un,Sn),z:Sn,yaw:se?Ol(un-se.x,Sn-se.z):n.yaw,pitch:se?.11:0}}let ut=[...n.campuses.find(Tt=>Tt.id===n.id).places].sort((Tt,Jt)=>Do(Tt.x-Qe,Tt.z-Ve)-Do(Jt.x-Qe,Jt.z-Ve)).find(Tt=>$e(Tt.x,Tt.z)),{x:xt,z:Lt,yaw:Qt,pitch:yn}=ut||ie;return{x:xt,y:z(xt,Lt),z:Lt,yaw:Qt,pitch:yn}}function Ye(){if(!n.sky)return;let se=Ue(),z=Y?.name;Pe(),Object.assign(n,se,{nav:null,place:z||n.place,nearest:null,drive:se.yaw}),a(),i.focus({preventScroll:!0})}let He=(...se)=>se.some(z=>r.has(z));function Ne(se){if(!n.sky)return;let[z,be,Ce,Oe]=s().H.bounds;if(se){let Le=+He("KeyW","ArrowUp")-He("KeyS","ArrowDown"),ge=+He("KeyD","ArrowRight")-He("KeyA","ArrowLeft"),Qe=+He("KeyE","Space")-He("KeyQ","ControlLeft","ControlRight");if((Le||ge||Qe||li(Te)>.02)&&(k=null,pe()),k){let Ve=k,ut=Ve.goal,xt=ki(1,(Ve.age+=se)/Ve.duration),Lt=xt*xt*(3-2*xt);for(let Qt of["x","z","y","pitch"])n[Qt]=Ve[Qt]+(ut[Qt]-Ve[Qt])*Lt;n.yaw=Ve.yaw+$m(ut.yaw-Ve.yaw)*Lt,n.y+=ki(92,.12*Do(ut.x-Ve.x,ut.z-Ve.z))*Ui(Math.PI*Lt),xt===1&&(k=null)}else if(U&&Y)U.yaw+=se*.27,Object.assign(n,lt(Y,U.yaw,U.r,U.y));else{let Ve=ci(.42*n.y,18,139)*(He("ShiftLeft","ShiftRight")?2.45:1),ut=Ve/An(1,Do(Le,ge)),xt=1-Math.exp(-10*se),Lt=Te*xt;fe+=((ge*_i(n.yaw)-Le*Ui(n.yaw))*ut-fe)*xt,ae+=((-ge*Ui(n.yaw)-Le*_i(n.yaw))*ut-ae)*xt,j+=(Qe*Ve*.81-j)*xt,n.x+=fe*se-Ui(n.yaw)*_i(n.pitch)*Lt,n.y+=j*se+Ui(n.pitch)*Lt,n.z+=ae*se-_i(n.yaw)*_i(n.pitch)*Lt,Te-=Lt,n.yaw=$m(n.yaw)}n.x=ci(n.x,z-180,be+180),n.z=ci(n.z,Ce-180,Oe+180),n.y=ci(n.y,$(n.x,n.z),2280),n.pitch=ci(n.pitch,-1.549,-.045)}e.position.set(n.x,n.y,n.z),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),e.updateProjectionMatrix(),e.updateMatrixWorld(),s().park.group.userData.sky=ci(cr(n.y/25)*25,24,168),!n.panel&&!K&&je()}function je(){let se=innerWidth,z=innerHeight,be=se+"-"+z;if(!q&&Y===ke&&be===Ke&&li(he-n.x)+li(le-n.z)+li(N-n.y)<.012&&li(H-n.pitch)+li(de-n.yaw)<7e-5||(he=n.x,le=n.z,N=n.y,H=n.pitch,de=n.yaw,Ke=be,ke=Y,q=!1,S.textContent=cr(n.y),w.style.transform="rotate("+n.yaw+"rad)",!T))return;let Ce=[],Oe=[],Le=ci(se*.0085,13,17),ge=ci(se*.032,22,84),Qe=ci(z*.045,18,68);g.hidden||Oe.push([ge-12,ge+364,z-Qe-385,z]),y.hidden||Oe.push([0,ge+325,0,z]);for(let Ve of O){let{x:ut,z:xt,top:Lt}=Ve,Qt=R.set(ut,Lt+1.8,xt).project(e),yn=cr((Qt.x+1)*se*.5),Tt=cr((1-Qt.y)*z*.5),Jt=Do(ut-n.x,xt-n.z);if(!(Qt.z>0&&Qt.z<1&&yn>14&&yn<se-14&&Tt>(se<801?129:Qe+84)&&Tt<z-Qe-56&&Jt<An(410,n.y*2.24)&&(!Y||Y===Ve||Jt<An(275,n.y*2.15)))){Ve.btn.hidden=!0;continue}Ve.u=yn,Ve.v=Tt,Ve.dist=Jt,Ve.score=(Ve===Y?-1:Ve.rank)*1400+Jt,Ce.push(Ve)}Ce.sort((Ve,ut)=>Ve.score-ut.score);for(let Ve of Ce){let ut=Ve.u,xt=Ve.v,Lt=ki(260,Le*Ve.wide+26+(Ve.rank<2?12:0)),Qt=Lt*.5,yn=ut-Qt,Tt=ut+Qt,Jt=xt+2,Yt=xt-Le*1.25-32,un=yn<5||Tt>se-5||Oe.some(nn=>yn<nn[1]&&Tt>nn[0]&&Yt<nn[3]&&Jt>nn[2]);if(un&&Oe.some(nn=>ut>nn[0]-4&&ut<nn[1]+4&&xt>nn[2]-5&&xt<nn[3]+5)){Ve.btn.hidden=!0;continue}un||Oe.push([yn-6,Tt+6,Yt-4,Jt+3]);let Sn=(Ve===Y?"sky-sel ":"")+(Ve.rank<2?"sky-pin ":"")+(un?"sky-spot":""),pr="translate3d("+ut+"px,"+(xt-(un?0:13))+"px,0) translate(-50%,"+(un?"-50%":"-100%")+")";Ve.btn.className!==Sn&&(Ve.btn.className=Sn),Ve.last!==pr&&(Ve.btn.style.transform=pr,Ve.last=pr),Ve.btn.hidden=!1}}function ft(se){let z=s(),be=n.y;t.fog&&(t.fog.density=ki(.00278,t.fog.density*.75)/(1+be*.0054));let Ce=[.73,1,1.16][se],Oe=An(440,ki(1830,(362+be*1.74)*Ce)),Le=ki(.48*Oe,An(0,(be-14)*_i(n.pitch))),ge=n.x-Ui(n.yaw)*Le,Qe=n.z-_i(n.yaw)*Le;for(let Ve of z.tiles){let ut=[Oe,be<360?An(131,Oe*.46):0,be<126?80:-1,be<131?87:-1,Oe][Ve.tier];Ve.mesh.visible=ut>0&&(Ve.x-ge)**2+(Ve.z-Qe)**2<(ut+Ve.radius)**2}for(let Ve of t.children)if(Ve.isDirectionalLight&&Ve.castShadow){let ut=Ve.target.position;Ve.position.sub(ut),Y?ut.set(Y.x,Y.base,Y.z):ut.set(cr(ge),An(0,z.ground(ge,Qe)),cr(Qe)),Ve.position.add(ut)}}let it=()=>!!n.sky&&!n.panel;function ze(){Q=null,n.sky&&(i.style.cursor="grab")}return i.addEventListener("pointerdown",se=>{if(it()){if(i.focus({preventScroll:!0}),!y.hidden){Ee(!1);return}Q={x:se.clientX,y:se.clientY,button:se.button,dragged:!1},i.setPointerCapture?.(se.pointerId),i.style.cursor="grabbing"}}),i.addEventListener("pointermove",se=>{if(!it()||!Q)return;let z=se.clientX-Q.x,be=se.clientY-Q.y;if(!(!Q.dragged&&li(z)+li(be)<3))if(Q.dragged=!0,Q.x=se.clientX,Q.y=se.clientY,k=null,Ae(),Q.button===0)n.yaw-=z*.004,n.pitch=ci(n.pitch-be*.0037,-1.549,-.045);else{pe();let Ce=An(10,n.y)/innerHeight;n.x-=Ce*(z*_i(n.yaw)+be*Ui(n.yaw)),n.z-=Ce*(be*_i(n.yaw)-z*Ui(n.yaw))}}),i.addEventListener("pointerup",se=>{if(it()&&Q&&!Q.dragged&&Q.button===0&&!K){_.setFromCamera({x:se.clientX/innerWidth*2-1,y:1-2*se.clientY/innerHeight},e);let z=null,be=1/0;for(let Ce of O){if(!_.ray.intersectBox(Ce.box,b))continue;let Oe=b.distanceTo(e.position);Oe<be&&(be=Oe,z=Ce)}z?Je(z):pe()}ze()}),addEventListener("blur",ze),i.addEventListener("pointercancel",ze),i.addEventListener("wheel",se=>{it()&&(se.preventDefault(),k=null,Ae(),Te=ci(Te-ci(se.deltaY*(se.deltaMode?14:1),-196,196)*n.y*.00155,-585,585))},{passive:!1}),h.addEventListener("input",oe),addEventListener("keydown",se=>{if(it()){if(se.target===h){if(se.stopImmediatePropagation(),se.isComposing)return;se.code==="Escape"&&(se.preventDefault(),Ee(!1)),se.code==="Enter"&&(se.preventDefault(),d(".sky-list section button")?.click());return}se.repeat||(se.code==="Escape"&&(K||Y||!y.hidden)&&(se.stopImmediatePropagation(),K?te():y.hidden?(k=null,pe()):Ee(!1)),se.code==="KeyB"&&L(),se.code==="KeyC"&&te(),se.code==="Home"&&G())}},!0),p.addEventListener("click",se=>{se.stopPropagation();let z=se.target.closest("button");if(!(!z||!it())){if(z.blur(),z.dataset.site!==void 0){Je(O[+z.dataset.site]);return}switch(z.dataset.sky){case"search":case"list":Ee(y.hidden);break;case"filter":A.setAttribute("aria-pressed",String(A.getAttribute("aria-pressed")!=="true")),oe();break;case"dismiss":Ee(!1);break;case"close":k=null,pe();break;case"home":G();break;case"pins":L();break;case"walk":Ye();break;case"room":Y?.room&&(Ye(),o("interact"));break;case"orbit":if(U)Ae();else if(Y){let{x:be,z:Ce,y:Oe}=k?.goal||n,Le=be-Y.x,ge=Ce-Y.z;U={yaw:Ol(Le,ge),r:Do(Le,ge),y:Oe},M.setAttribute("aria-pressed","true"),M.querySelector("span").textContent="暂停"}break}}}),{start:Re,cancel:Pe,land:Ye,update:Ne,prepare:ft,overview:G,landing:Ue,choose:Je,get sites(){return O},get selected(){return Y}}}var pd=Math.PI,md=pd/2,Ia=7993045,ur=1388096,Uo=14870758,fh={x:-68,z:8.3,ground:.046,step:2.06,depth:5.2},zl=new hn;function Ar(n,e,t,i,r=!0){let s=new Mr(e,t,i);return s.castShadow=r,s.receiveShadow=r,s.frustumCulled=!1,s.instanceMatrix.setUsage(pa),s.count=0,n.add(s),s}function ti(n,e,t,i,r=0,s=1,o=1,a=1,c,l=0){zl.position.set(e,t,i),zl.rotation.set(l,r,0,"YXZ"),zl.scale.set(s,o,a),zl.updateMatrix(),n.setMatrixAt(n.count,zl.matrix),c!=null&&n.setColorAt(n.count,new st(c)),++n.count}function gd(n){n.visible=!!n.count,n.visible&&(n.instanceMatrix.needsUpdate=!0)}function xd(n,e){let t=document.createElement("canvas");t.width=n,t.height=e;let i=new gi(t);return i.colorSpace=_n,i.anisotropy=4,{mat:new Gt({map:i,toneMapped:!1}),ctx:t.getContext("2d"),map:i}}function Jm(n,e,t,i,r,s,o,a=0,c=null){let l=new Tn(s,o);if(c){let u=l.attributes.uv;for(let p=0;p<4;p++)u.setXY(p,c[0]+c[2]*u.getX(p),c[1]+c[3]*u.getY(p))}let f=new pt(l,e);return f.position.set(t,i,r),f.rotation.y=a,n.add(f),f}function Vl(n,e,t,i,r,s="#f4fafb",o="center",a=700){n.fillStyle=s,n.font=a+" "+r+'px "Microsoft YaHei", sans-serif',n.textBaseline="middle",n.textAlign=o,n.fillText(e,t,i)}function jm(n){let e=new kt;e.name="下课潮 · 行人和车流",n.add(e);let t=new Map,i=[],r=[],s=xd(64,64),o=s.ctx.createRadialGradient(32,32,0,32,32,32);o.addColorStop(0,"rgba(10,15,23,.46)"),o.addColorStop(.6,"rgba(12,19,27,.22)"),o.addColorStop(1,"rgba(13,20,28,0)"),s.ctx.fillStyle=o,s.ctx.fillRect(0,0,64,64),Object.assign(s.mat,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});let a=Ar(e,new Tn,s.mat,512,!1);r.push(a);let c=Bl(0).children[2],l=Ar(e,c.geometry,c.material,512);r.push(l);let f=Array.from({length:7},(g,y)=>{let[h,m]=Bl(y).children,S=Ar(e,h.geometry,h.material,96),w=Ar(e,m.geometry,m.material,96);return r.push(S,w),{frame:S,fork:w}}),u=0;function p(g,y,h,m,S,w,x,M,v,A=!1){let R=t.get(g);R||(R=i.pop()||Br(g),t.set(g,R),R.parent||e.add(R)),R.userData.tick=u,R.visible=!0,R.position.set(y,h,m),R.rotation.y=S,R.userData.animate({time:M+g*.123,dt:v,speed:w,ride:x,chat:A}),x||ti(a,y,h+.012,m,S,.944,1.01,1,null,-md)}function d(g,y,h,m,S,w=0){let{frame:x,fork:M}=f[g%7];ti(x,y,h,m,S),ti(a,y,h+.012,m,S,.96,2.2,1,null,-md);let v=Math.sin(S),A=Math.cos(S);ti(M,y-.56*v,h,m-.56*A,S);for(let R of[-.56,.48])ti(l,y+R*v,h+.218,m+R*A,S,1,1,1,null,w)}return{group:e,body:p,bike:d,begin(){u++;for(let g of r)g.count=0},end(){for(let[g,y]of t)y.userData.tick!==u&&(y.visible=!1,i.push(y),t.delete(g));for(let g of r)gd(g)}}}function Qm(n){let{x:e,z:t,step:i,depth:r}=fh,s=new kt;s.name="升华园 · 夜航充电棚",n.add(s);let o=new en,a=new ln({roughness:.59,metalness:.15}),c=Ar(s,o,a,700),l=Ar(s,o,new Gt({toneMapped:!1}),100,!1),f=new fl(new Ps([[0,1.34,0],[.04,1.19,.13],[.14,.57,.18],[.2,.34,.46],[.23,.39,.68],[.24,.53,1.13],[.155,.54,1.27]].map(M=>new X(...M))),14,.018,6,!1),u=Ar(s,f,new ln({color:2766394}),20),p=(M,v,A,R,b,_,C,B=0,V=0)=>ti(c,e+M,v,t+A,B,R,b,_,C,V),d=(M,v,A,R,b,_,C)=>ti(l,e+M,v,t+A,0,R,b,_,C);p(0,.005,0,27,.08,14.5,7831429);for(let M=-1;M<=1;M++)p(M*8,.048,0,.022,.006,14.4,4477788);for(let M of[-1,1]){p(0,.05,3.94*M,20.6,.01,3.11,4810088),p(0,.061,3.53*M,20.6,.014,.063,Uo),p(0,.065,M*6.68,20.6,.25,.44,9871266),p(0,.04,2.38*M,20.6,.025,.049,15064236),p(0,.068,M*7.03,26,.062,.16,Uo);for(let v=-5;v<=5;v++){let A=v*i;p(A,.062,M*5.08,.06,.018,3.1,Uo),v%2&&(p(A,.31,M*6.73,.36,.56,.38,16759127),p(A,.36,M*6.73,.37,.12,.39,ur),p(A,1.78,M*6.73,.165,2.82,.21,Uo),p(A,2.79,M*5.21,.14,.14,3.45,ur,0,M*.123),p(A,2.53,M*6.13,.117,.1,1.35,ur,0,M*.683))}p(0,1.18,M*6.72,20.5,1.99,.07,2971996),p(0,2.636,M*3.52,20.81,.13,.175,ur),p(0,2.826,M*5.246,20.97,.097,3.96,12569299,0,M*.126);for(let v=0;v<39;v++)p((v-19)*.547,2.91,M*5.246,.044,.126,3.97,9018019,0,M*.126);if(p(0,2.102,M*6.401,20.72,.257,.17,ur),d(0,2.55,M*3.52,20.66,.045,.12,16381672),d(0,2.08,M*6.289,20.6,.059,.046,Ia),M===1)for(let v=-5;v<=5;v++)p(v*1.81,.064,0,.74,.012,.063,Uo);for(let v of[-1,1])for(let A of[-1,1])p(v*11.67,.052,M*1.38+A*.13,.62,.018,.077,Uo,-M*A*.51)}let g=[];for(let M of[-8.24,0,8.24]){for(let A of[-1,1])p(M,2.888,A*3.422,.114,.72,.123,ur),p(M,2.977,A*3.023,.087,.074,1.155,ur,0,-A*.478);p(M,3.24,0,.151,.122,6.965,ur),p(M,3.136,0,.427,.107,1.64,7306115),d(M,3.07,0,.393,.033,1.574,16772824);let v=new Wi(16771785,18,10,1.8);v.position.set(e+M,3.01,t),s.add(v),g.push(v)}let{mat:y,ctx:h,map:m}=xd(1024,640),S=Ar(s,o,new Gt({toneMapped:!1}),80,!1),w=[];for(let M=0;M<20;M++){let v=M<10?-1:1,A=v<0?0:pd,R=(M%10-4.5)*i;p(R,1.062,v*6.58,.16,1.707,.241,ur),p(R,1.28,v*6.411,.49,.72,.253,Uo),p(R,1.39,v*6.274,.389,.321,.04,ur),p(R,1.09,v*6.26,.238,.177,.062,2375252),d(R,1.483,v*6.235,.28,.05,.028,Ia),p(R,2.215,v*3.597,1.94,.738,.119,ur),Jm(s,y,e+R,2.185,t+v*3.531,1.865,.632,A,[M%4*.25,.8-.2*Math.floor(M/4),.25,.2]),w.push({x:e+R,z:t+v*r,yaw:A,side:v,sign:(v<0?"A":"B")+String(M%10+1).padStart(2,"0")})}function x(M,v){let A=1-cn.smoothstep(Math.sin((v-6)*pd/12),-.15,.15);for(let b of g)b.intensity=1.2+24*A;let R=!1;S.count=u.count=0,M.forEach((b,_)=>{let{x:C,z:B,side:V,sign:O,yaw:Y}=w[_],T=b.state,k={free:"#7df6c1",full:"#73d6ff",busy:"#ffb871",leave:"#b4c5d2",arrive:"#f7c3b6",mine:"#9cfcab"}[T],U={free:"空闲",full:"已满",busy:"充电",leave:"驶离",arrive:"入位",mine:"我的车"}[T],Q=Math.min(100,Math.floor(b.battery)),ie=T==="full"||T==="busy"||T==="mine";ie&&ti(u,C,.01,t+V*6.25,Y),ti(S,C,1.34,t+V*6.235,0,.197,.088,.042,k),ti(S,C,1.85,t+V*3.484,0,1.865,.049,.018,k),(T==="free"||T==="mine")&&(ti(S,C,.075,t+V*3.82,0,1.66,.02,.19,k),ti(S,C,2.905,t+V*3.51,0,.42,.45,.187,k));let Te=T+(ie?Q:"");w[_].key!==Te&&(R=!0,w[_].key=Te,h.save(),h.translate(_%4*256,Math.floor(_/4)*128),h.fillStyle="#0b1e2a",h.fillRect(0,0,256,128),h.fillStyle=k,h.fillRect(11,12,4,100),Vl(h,O,27,37,39,"#ecf2f7","left"),Vl(h,U,242,38,T==="mine"?31:39,k,"right"),ie?(h.fillStyle="#284255",h.fillRect(25,85,116,15),h.fillStyle=k,h.fillRect(25,85,1.16*Q,15),Vl(h,Q+"%",240,93,31,k,"right")):Vl(h,T==="free"?"可接入":"请让行",135,92,31,k),h.restore())}),R&&(m.needsUpdate=!0),gd(S),S.instanceColor.needsUpdate=!0,gd(u)}return{group:s,cells:w,show:x}}var hh=[[8,-125.4],[2,-123.6],[-8,-120.6],[-18,-117.9],[-32,-115.8],[-48,-114],[-69,-113.25],[-99,-114.6],[-120,-115.3],[-134,-115],[-162,-113.6],[-180,-111.7],[-194,-110]];function Ni(n){let e=1;for(;e<hh.length-1&&n<hh[e][0];)e++;let[t,i]=hh[e-1],[r,s]=hh[e];return i+(s-i)*(n-t)/(r-t)}var bi=-162;function e1(n){let e=new kt;e.name="升华公寓 · 导行灯",n.add(e);let{mat:t,ctx:i}=xd(768,128);i.fillStyle="#103746",i.fillRect(0,0,768,128),i.fillStyle="#88f1cd",i.fillRect(12,12,9,104),Vl(i,"升华公寓    34 栋",384,66,78),Jm(e,t,bi,3.96,Ni(bi),6.7,1.12,md);let r=new en,s=Ar(e,r,new ln({color:ur}),6),o=Ar(e,r,new Gt({toneMapped:!1}),128,!1);ti(s,bi-.11,3.96,Ni(bi),0,.18,1.3,7.16);for(let l of[-1,1])ti(s,bi,1.87,Ni(bi)+l*3.59,0,.19,3.76,.19),ti(o,bi+.11,1.87,Ni(bi)+l*3.59,0,.035,3.76,.119,Ia),l===1&&ti(o,bi,3.28,Ni(bi),0,.156,.053,7.16,Ia);for(let l=0;l<14;l++)ti(o,bi,.092,Ni(bi)-3.24+.5*l,0,1,.03,.25,Ia);let a=[[-30,-2.22],[-60,1.82],[-90,-2.22],[-120,1.92]],c=a.map(([l,f])=>{let u=Ar(e,r,new Gt({toneMapped:!1}),16,!1);for(let p of[-1,1])for(let d=0;d<3;d++){let g=l+d*.92;ti(u,g,.092,Ni(g)+f+p*.53,p*.533,.25,.034,1.25,Ia)}return u});return{group:e,markers:a,show(l,f){c.forEach((u,p)=>{u.visible=p>=l,u.material.color.setScalar(l===p?.87+.13*Math.sin(6*f):.65)})}}}var Cr=Math.PI/2,Gl=Math.sin,dh=Math.cos,ph=(n,e,t)=>Math.max(e,Math.min(n,t)),Hl=(n,e,t)=>n+(e-n)*t,yd=n=>n*n*(3-2*n),{x:ps,z:Rr,ground:P_}=fh,Wl={charge:["最后一个插座",50,`升华园的车棚几乎满了。W 前行，A / D 或鼠标转向，空格刹车。靠近一侧的桩，看清编号按 E。

绿灯可直接接入。蓝灯表示已经充满，按 E 拔下插头，等车主挪开，再按 E 接上自己的车。橙灯还在充，不要拔。

50 秒内让电量恢复到 20%。同学也会抢空位，听到铃声留意两侧。`],traffic:["下课高峰",64,`从三教旁的路口向西骑，64 秒内穿过车流，到升华公寓 34 栋的绿色终点。

W 加速，空格刹车，鼠标或 A / D 转向。人多时按 B 打铃，请前方同学让出空隙。

路上有四组薄荷绿箭头，骑过一组多得 6 枚校园币。没赶上也能回宿舍。`]};function L_(n){let e=Math.floor(Math.random()*10);return n.cells.map((t,i)=>{let r=(i*7+e)%20,s=r===0?"free":r===1||r===12?"full":"busy",o=s==="free"?3.6:s==="full"?4.2+i%3:1.3+r*1.14;return{...t,i,state:s,timer:o,battery:s==="full"?100:s==="free"?0:100-o*3.7,id:1+(i+e)%6,priority:0}})}function D_(){let n=[];for(let e=0;e<5;e++){let t=[1.53,3.07,2.21,3.83,1.26][e],i=-69*t-11-Math.random()*3;for(;i<198;){i>-4&&i<2.6&&(i=2.6+Math.random()*2.1);let r=e>0&&e<4;n.push({id:n.length+1,lane:e,ride:r,u:i,speed:t,v:(e-2)*1.36}),i+=r?2.72+Math.random()*2.54:1.66+Math.random()*2.39}}return n}function t1(n,e,{play:t,toast:i,dialog:r,save:s,ride:o,stop:a,crowd:c,travel:l,zone:f,ground:u}){let p,d,g,y=T=>e.flags["rush_"+T],h=T=>y(T)?"最快 "+y(T).toFixed(1)+" 秒":"尚未通关",m=(T,k)=>f().ground(T,k);function S(T){if(!Wl[T])return;let[k,,U]=Wl[T];r(k,U+`

`+h(T)+"　·　X 退出挑战",[{label:"开始挑战",run:()=>w(T)},{label:"先逛逛",run:()=>{}}])}async function w(T){let k=e.campuses.find(ae=>ae.id==="lunan");if(!k||!Wl[T])return;let U=k.places.findIndex(ae=>ae.name==="升华园");if((e.id!==k.id||e.room||e.lap||e.seated||e.rush||e.item||e.jump||e.ride||Math.hypot(e.x+65,e.z+64)>250)&&await l(k,U<0?0:U),e.id!==k.id||e.room||e.lap||e.seated)return;e.rush&&x(!0),e.ride&&a(),p||=jm(n),p.group.visible=!0;let Q=T==="charge",ie=Q?ps+11.76:1.2,Te=Q?Rr:Ni(ie),fe=Q?Cr:Cr+.287;if(Object.assign(e,{x:ie,z:Te,y:m(ie,Te),yaw:fe,drive:fe,pitch:-.02,turn:0,speed:0,velocity:0,jump:0,vy:0,item:0,nav:null,focus:null,target:null,prompt:""}),c.reset(e,f()),u(e.y),o(),!e.ride){p.group.visible=!1,i("请重新进入升华园后重试");return}let j=e.rush={kind:T,t:0,limit:Wl[T][1],actors:[],warn:0,nextBell:0,tip:"",tipEnd:0};Q?(d||=Qm(n),d.group.visible=!0,j.slots=L_(d),j.departures=[],j.prefer=null,j.walkers=Array.from({length:14},(ae,K)=>({x:ps+(K%2?1:-1)*(K*1.95-13.65),side:K%2?1:-1,v:1.47})),e.pitch=-.07,i("靠向左排或右排　·　E 接线　·　空格刹车")):(g||=e1(n),g.group.visible=!0,Object.assign(j,{flow:D_(),next:0,bonuses:0,split:2,yieldUntil:-1}),e.pitch=-.105,i("沿路西行至绿色终点　·　B 打铃请人让路")),t("bell"),Y(0,0)}function x(T=!1){let k=e.rush;if(k){if(e.rush=null,p.group.visible=!1,d&&(d.group.visible=!1),g&&(g.group.visible=!1),k.dock&&!e.ride){let U=k.dock.slot;Object.assign(c.bikes[0],{active:!0,owner:null,x:U.x,y:m(U.x,U.z),z:U.z,yaw:U.yaw})}e.y=m(e.x,e.z),u(e.y),Object.assign(e,{challenge:"",prompt:"",target:null,objective:"",speed:0,velocity:0,turn:0}),T||i("挑战已结束，继续自由探索")}}function M(T){let k=e.rush,U=k.kind,Q=T&&(!y(U)||k.t<y(U)),ie=T?32+(Q?18:0)+6*(k.bonuses||0):0;T&&(e.coins+=ie,Q&&(e.flags["rush_"+U]=k.t),e.flags["rush_"+U+"_wins"]=(e.flags["rush_"+U+"_wins"]||0)+1,s());let Te=U==="charge"?T?k.dock.slot.sign+" 号桩已接通，你的电瓶车恢复到 20% 电量。":"先看蓝灯。已满的车可以挪走，空位会为你短暂保留。":T?"顺利回到升华公寓 34 栋。通过 "+k.bonuses+" / 4 组奖励箭头。":"距离宿舍还剩 "+Math.ceil(Math.max(0,e.x-bi))+" 米。下次早点按 B，顺着空隙穿过去。";x(!0),t(T?"scan":"switch"),i(""),r(T?U==="charge"?"充上电了！":"到宿舍了！":"时间到了",Te+`

`+(T?"用时 "+k.t.toFixed(1)+" 秒　·　+"+ie+` 校园币
`:"")+(Q?"刷新纪录！　":"")+h(U),[{label:"再试一次",run:()=>w(U)},{label:U==="charge"?"挑战下课高峰":"挑战充电桩",run:()=>S(U==="charge"?"traffic":"charge")},{label:"继续逛校园",run:()=>{}}])}function v(T,k=2.1){let U=e.rush;U.tip=T,U.tipEnd=U.t+k}function A(){let T=e.rush;if(!T||T.kind!=="traffic"||T.nextBell>T.t)return;let k=e.z-Ni(e.x);T.split=ph(Math.round(k/1.1+2.5),1,4),T.yieldUntil=T.t+3.2,T.nextBell=T.t+5.8;let U=(T.split-2.5)*1.1-k;v("同学正在让行　·　"+(Math.abs(U)<.32?"沿空隙通过":U<0?"向右靠一点":"向左靠一点"),2.4)}function R(T,k){let U=e.rush;if(!U)return!0;if(U.kind==="charge"){if(U.dock||Math.abs(T-ps)>12.87||Math.abs(k-Rr)>2.04)return!1}else if(T>4.4||Math.abs(k-Ni(T))>3.35)return!1;for(let Q of U.actors){let ie=Math.abs(T-Q.x),Te=k-Q.z,fe=Q.ride?1.47:.92,j=Q.ride?.692:.625;if(ie>fe||Math.abs(Te)>j)continue;let ae=(ie/fe)**2+(Te/j)**2;if(ae<1&&ae<((e.x-Q.x)/fe)**2+((e.z-Q.z)/j)**2)return U.warn=U.t+.67,!1}return!0}function b(T,k){let U=e.rush;T.state="leave",T.timer=1.18,T.priority=k?5.6:0,k&&(v("等车主移开，再按 E 接线"),t("switch"),U.prefer=T)}function _(T){let k=e.z-Rr,U=Math.abs(k)>.48?Math.sign(k):Math.abs(dh(e.yaw))>.29?-Math.sign(dh(e.yaw)):0,Q=Math.round((e.x-ps)/fh.step+4.5);return Q<0||Q>9||!U?null:T.slots[(U>0?10:0)+Q]}function C(){let T=e.rush;if(!T||e.panel)return;if(T.kind==="traffic"){v("先骑回宿舍　·　按 X 可退出");return}if(T.dock)return;let k=_(T);if(!k){v("靠向一侧，停在有编号的桩旁");return}if(k.state==="full"){b(k,!0);return}if(k.state!=="free"){v({busy:"还在充电，看看别的桩吧",arrive:"同学抢先一步，换个桩试试",leave:"正在挪车，等绿灯再按 E"}[k.state],1.8),t("click");return}t("switch");let U=Math.min(12.6+k.side*(k.x-ps),4.4*k.timer);T.departures.push({x:k.x-k.side*U,z:Rr+k.side*2.85,id:k.id,side:k.side,i:k.i}),k.state="mine",k.battery=3,k.id=0,T.dock={x:e.x,z:e.z,yaw:e.yaw,slot:k,at:T.t},T.tipEnd=0,e.velocity=e.speed=e.turn=0}function B(T){let k=T.dock,U=k.slot,Q=ph((T.t-k.at)/.88,0,1);if(Q<1){let ie=yd(Q),Te=U.yaw-k.yaw;e.x=Hl(k.x,U.x,ie),e.z=Hl(k.z,U.z,ie),e.yaw=e.drive=k.yaw+ie*Math.atan2(Gl(Te),dh(Te)),e.velocity=e.speed=e.turn=0}else e.ride&&(e.vehicle.active=!1,e.vehicle.mesh.visible=!1,Object.assign(e,{x:U.x,z:Rr+U.side*1.21,vehicle:null,ride:!1,pitch:-.061,yaw:U.yaw,velocity:0,speed:0,turn:0}),t("bell")),U.battery=ph(3+(T.t-k.at-.88)*7,3,20);e.objective=U.sign+" 接入中　·　电量 "+Math.floor(U.battery)+" / 20%"}function V(T,k,U){T.dock&&B(T);let Q=0,ie=0,Te=P_+.015;for(let fe of T.slots){let{x:j,z:ae,yaw:K,side:he}=fe;if(fe.timer-=k,fe.priority=Math.max(0,fe.priority-k),fe.state==="busy"?(fe.battery=Math.min(100,fe.battery+3.7*k),(fe.battery>=100||fe.timer<=0)&&(fe.state="full",fe.battery=100,fe.timer=2.1+Math.random()*3.3)):fe.state==="full"?fe.timer<0&&b(fe,!1):fe.state==="leave"?fe.timer<=0&&(T.departures.push({x:j,z:Rr+he*2.85,id:fe.id,side:he,i:fe.i}),fe.state="free",fe.timer=Math.max(fe.priority,1.1+Math.random()*2.8),Math.abs(j-e.x)<7&&!T.dock&&t("bell")):fe.state==="free"?fe.timer<=0&&(fe.id=1+(fe.id+Math.floor(Math.random()*5))%6,fe.state="arrive",fe.timer=.88,fe.battery=8+Math.random()*24):fe.state==="arrive"&&fe.timer<=0&&(fe.state="busy",fe.timer=(100-fe.battery)/3.7),fe.state==="full"&&ie++,fe.state==="free"){Q++;let le=Math.min(12.6+he*(j-ps),4.4*fe.timer),H=j-he*le;p.bike(fe.id,H,Te,Rr+he*2.85,-he*Cr,-le/.218),p.body(101+fe.i,H,Te,Rr+he*2.85,-he*Cr,le<4.4*fe.timer?0:4.4,!0,U,k)}else if(fe.state==="leave"||fe.state==="arrive"){let le=fe.state==="leave"?yd(1-fe.timer/1.18):yd(fe.timer/.88),H=Hl(ae,Rr+he*2.85,le),de=K+le*Cr;p.bike(fe.id,j,Te,H,de,le*6),p.body(101+fe.i,j,Te,H,de,1.9,!0,U,k)}else(fe.state!=="mine"||!e.ride)&&(p.bike(fe.id,j,Te,ae,K),fe.state!=="mine"&&(fe.i%3===0||fe.state==="full")&&p.body(101+fe.i,j+.688,Te,ae+he*.274,Cr-.21*he,0,!1,U,k,!0))}for(let fe=T.departures.length-1;fe>=0;fe--){let j=T.departures[fe];if(j.x+=j.side*4.4*k,Math.abs(j.x-ps)>13){T.departures.splice(fe,1);continue}p.bike(j.id,j.x,Te,j.z,-j.side*Cr,-T.t*19.85),p.body(j.i+157,j.x,Te,j.z,-j.side*Cr,4.4,!0,U,k)}for(let fe=0;fe<T.walkers.length;fe++){let j=T.walkers[fe],ae=j.side,K=(e.x-j.x)*ae,he=(e.z-Rr)*ae,le=K>-1.5&&K<3.7&&he>.49,H=he<1.4?2.13:.63,de=le?H:1.47+.09*Gl(fe+.94*U);j.v=Hl(j.v,de,1-Math.exp(-k*4.6));let N=1.14+fe%2*.24;K>.02&&K<1.12&&Math.abs(j.v-he)<.71&&(N=0),j.x+=ae*N*k,(j.x-ps)*ae>13.55&&(j.x=ps-13.55*ae);let Ke=j.x,ke=Rr+ae*j.v;T.actors.push({x:Ke,z:ke,ride:!1}),p.body(fe+32,Ke,Te,ke,-ae*Cr,N,!1,U,k)}if(d.show(T.slots,e.hour),!T.dock){let fe=_(T),j=T.prefer?.priority>0?T.prefer.sign+" 留位 "+T.prefer.priority.toFixed(1)+" 秒":"绿灯 "+Q+"　·　蓝灯 "+ie;if(e.objective=j+"　·　靠边按 E　·　X 退出",fe){let ae={free:"接上我的车",busy:"充电中 "+Math.floor(fe.battery)+"%",full:"已满，拔下插头",arrive:"有人入位",leave:"等待挪车"}[fe.state];e.prompt=fe.sign+"　"+ae}}}function O(T,k,U){let Q=-e.x,ie=e.z-Ni(e.x),Te=T.yieldUntil>T.t,fe=e.quality==="流畅"?30:e.quality==="精致"?58:41,j=Gl(e.yaw),ae=j>.59?-10:-fe,K=j<-.59?10:fe;for(let de of T.flow){let N=de.u-Q,Ke=de.lane,ke=T.flow[de.id];if(N>K+6||N<ae-6){let lt=ke?.lane===Ke?ke.u-(de.ride?2.09:1.28):1/0;de.u+=Math.max(0,Math.min(k*de.speed,lt-de.u));continue}let q=Te&&N<22&&N>-3,we=.083*Gl(U*1.85+de.id),ye=q?(Ke-2)*1.08+(Ke<T.split?-.58:.58):(Ke-2)*1.36+we,Ee=de.speed*(1+.24*Gl(T.t*1.33+Ke*1.38));if(ke?.lane===Ke&&(Ee=Math.min(Ee,Math.max(0,(ke.u-de.u-(de.ride?2.09:1.28))*3.2))),N<=0&&Math.abs(de.v-ie)<.79&&(Ee=Math.min(Ee,Math.max(0,(-N-(de.ride?1.69:1.15))*4))),de.u+=Ee*k,N<ae||N>K||de.u<-5.6)continue;Math.abs(N)<1.48&&Math.abs(ye-ie)<.74&&(ye=ie+(de.v>=ie?.76:-.76)),de.v=Hl(de.v,ye,1-Math.exp(-k*6.5));let oe=-de.u,Ae=Ni(oe)+de.v,pe=m(oe,Ae);if(pe<-1||de.u>184)continue;let Je=Cr+Math.atan((Ni(oe-.6)-Ni(oe+.6))/1.2);Math.abs(N)<4&&T.actors.push({x:oe,z:Ae,ride:de.ride}),p.body(de.id+210,oe,pe,Ae,Je,Ee,de.ride,U,k),de.ride&&p.bike((de.id*5+Ke)%7,oe,pe,Ae,Je,-de.u/.218)}let he=g.markers[T.next];he&&e.x<=he[0]&&(Math.abs(ie-he[1])<1.27&&(T.bonuses++,t("hit"),v("顺路奖励　+6 校园币",1.37)),T.next++),g.show(T.next,U);let le=Math.ceil(e.x-bi),H=T.nextBell-T.t;e.objective="34 栋 "+Math.max(0,le)+" m　·　奖励 "+T.bonuses+"/4　·　"+(H>0?"车铃 "+H.toFixed(1)+"s":"B 打铃")+"　·　X 退出",dh(e.yaw-Cr)<0?e.objective="方向反了，掉头向西":T.warn>T.t?e.objective="先刹车，轻转向找空隙　·　"+(H>0?"车铃 "+H.toFixed(1)+"s":"按 B 打铃"):he&&e.x-he[0]<17&&(e.objective+=he[1]>0?"　← 左侧奖励":"　右侧奖励 →")}function Y(T,k){let U=e.rush;if(!U)return;if(e.room||e.id!=="lunan"||!e.ride&&!U.dock){x(!0);return}for(let ie of c.list)ie.mesh.visible=!1;for(let ie of c.bikes)ie!==e.vehicle&&(ie.mesh.visible=!1);U.t+=T,U.actors.length=0;let Q=U.kind==="charge";e.velocity=ph(e.velocity,-2.45,Q?2.75:6.2),e.place=Wl[U.kind][0],e.focus=null,e.prompt="",e.target=null,p.begin(),Q?V(U,T,k):O(U,T,k),p.end(),U.tipEnd>U.t&&(e.objective=U.tip),e.challenge=Math.max(0,U.limit-U.t).toFixed(1)+" s",T>0&&((Q?U.dock?.slot.battery>=20:e.x<=bi)?M(!0):U.t>=U.limit&&M(!1))}return{ask:S,begin:w,cancel:x,pass:R,interact:C,bell:A,update:Y}}var Ys=[[9,"课间的后排",`林遥把一张乐谱翻过来，背面是刚才的受力图。
“最后那步我没跟上，你待会儿赶时间吗？”`,[["“你先说说卡在哪儿？”",2,"她把笔递过来。“就是这根箭头，刚才一直画反了。”你们在纸上给列车添了两只翅膀。"],["把笔记留给她，晚点再聊。",1,"“那我先拍下来，谢啦。晚上我在图书馆还你。”"],["“这么简单都不会？”",-2,"她合上笔记。“没事，我再听一遍回放。”"]]],[2,"借书单",`图书馆西门，林遥抱着两本厚书，压低声音说，
“草地音乐会想让我弹开场曲。我有点怕，能陪我练一次吗？”`,[["“我替你报了名，大家都等着呢。”",-2,"“我只是想先试一试。”她收起借书单，没再接话。"],["“我在门外等你。练哪段、弹多久都听你的。”",2,"“那就四个音吧，别笑我。”她哼了一小段，你在借书单上画了四颗星。"],["“今晚有事，明天一起去 D 座？”",1,"“好，那我把谱子留一份给你。”她把时间写在书签上。"]]],[6,"午餐高峰",`一食堂门口的雨越下越大。林遥收到一条消息，排练室临时被占了。
“今天想一个人静一会儿。”`,[["追着问清每件事。",-2,"她退到屋檐下。“我说了，想先自己待会儿。”"],["把伞留下，发消息说随时能找你。",2,"傍晚，一段四小节的录音发了过来。最后一个音落下，你听见了雨。"],["“好，等你有空再联系。”",1,"雨小了。手机亮了一下，是一枚小小的音符。"]]],[4,"散场以后",`玉带河畔，最后一首曲子刚刚结束。
“我好像弹错了一个音，但刚才真的很开心。”`,[["“我把失误那段发到大群了。”",-3,"她请求你撤回那段录音。人群散去，她也离开了。"],["“开心就好。要不要一起去坡上看晚霞？”",2,"她低头看着水里的灯。风吹起乐谱的一角。"],["“下次演出见，我先去还琴。”",0,"你们相互挥了挥手，朝不同的方向走去。"]]]],vd=["各自的路","下一首歌","同一片晚霞"],Mi=(n,e)=>({label:n,run:e}),Un={x:105,z:100,yaw:-1.06};function Xl(n,e){let t=((n-Un.x)/10.6)**2+((e-Un.z)/8.2)**2;return t>=1?0:2.12*(1-cn.smoothstep(t,.03,1))}function U_(){let n=new kt,e=new Tn(21.2,16.4,75,60).rotateX(-Math.PI/2),t=e.attributes.position,i=[],r=new st;for(let d=0;d<t.count;d++){let g=t.getX(d),y=t.getZ(d),h=Xl(Un.x+g,Un.z+y);t.setY(d,h-.016),r.setHex(7377724).multiplyScalar(.8+.23*Math.sin(g*1.4)*Math.cos(1.55*y)+.09*Math.sin(d*119)),i.push(...r)}e.setAttribute("color",new St(i,3)),e.computeVertexNormals();let s=new pt(e,new ln({vertexColors:!0}));s.receiveShadow=!0,s.name="坡地 · 草坪",n.add(s);let o=new kt;o.rotation.y=Un.yaw,n.add(o);let a=new en(1,1,1),c=new ln({color:7751982}),l=new ln({color:2505538});function f(d,g,y,h,m,S,w){let x=new pt(a,w);x.position.set(d,g+2.12,y),x.scale.set(h,m,S),x.castShadow=x.receiveShadow=!0,o.add(x)}for(let d=0;d<5;d++)f(0,.42,-.23+d*.114,2.44,.072,.104,c);for(let d=0;d<2;d++)f(0,.565+.147*d,.247,2.44,.117,.063,c);for(let d of[-1,1])f(d*1.03,.15,0,.102,.57,.46,l),f(d*1.03,.334,.29,.065,.92,.08,l);let u=new Mr(new ho(.035,.21,4),new Ci({color:7510086}),2e3),p=new hn;for(let d=0;d<2e3;d++){let g=d*2.39996,y=Math.sqrt((d+1)/2e3)*.72+.2,h=10.57*y*Math.sin(g),m=8.18*y*Math.cos(g);p.position.set(h,Xl(h+Un.x,m+Un.z)+.024,m),p.rotation.set(.29*Math.cos(d),g,.65*Math.sin(g)),p.scale.set(1,.44+.36*Math.sin(d*3.13),1),p.updateMatrix(),u.setMatrixAt(d,p.matrix)}return n.add(u),n.position.set(Un.x,0,Un.z),n}function n1(n,e,{travel:t,toast:i,play:r,dialog:s,save:o,seat:a,zone:c,ground:l}){let f=e.campuses.find(T=>T.id==="xiaoxiang"),u=e.flags.slope??={step:0,score:0,done:!1,active:!1,ends:[],path:[]},p=Br(3),d=U_();p.visible=d.visible=!1,n.add(p,d);let g=new X,y=T=>[Un.x+T*Math.cos(Un.yaw),Un.z-T*Math.sin(Un.yaw),Un.yaw],h=!1,m=0,S=-1;function w(T){if(T.H.id!=="xiaoxiang"||T.hill)return;T.hill=!0;let k=T.ground;T.ground=(U,Q)=>{let ie=Xl(U,Q);return ie>0?ie:k(U,Q)}}function x(){h=!1,S=-1,p.visible=!1,e.storyText=""}function M(T=!1){if(e.ride)return i("先停车，再到长椅旁坐下");h=T,e.item=0,e.first=!1,e.cycle=!1,e.weather="晚霞",e.hour=18.28,a(y(T?-.45:0)),e.y=Xl(e.x,e.z),e.seated.outdoor=!0,l(e.y),e.pitch=-.056,e.yaw+=.33,m=0,S=0,r("bell"),o(),i(T?"林遥把借书单折成一只小船。　·　E 起身":"坐看晚霞　·　移动鼠标环顾　·　E 起身")}function v(){let T=u.ends.includes(2);s("情人坡","长椅面朝玉带河。坐下后可以转动视角，按 V 切换人称。"+(e.flags["club.studio"]?`
已解锁音乐会安可曲。`:""),[Mi("坐下来等晚霞",()=>M()),...T?[Mi("邀请林遥一起看风景",()=>M(!0))]:[],Mi("继续走走")])}function A(){if(e.seated&&a(null),e.id==="xiaoxiang"&&!e.room&&!e.ride&&!e.lap&&xn(e,Un)<14)return v();t(f,5).then(()=>{e.id==="xiaoxiang"&&(e.nav={name:"坡顶长椅",...Un},e.yaw=Math.atan2(e.x-Un.x,e.z-Un.z),e.pitch=.074,i("沿草坡走到长椅，按 E 坐下"))})}function R(T){u.done=!0,u.active=!1,u.result=T,u.ends.includes(T)||(u.ends.push(T),e.coins+=[6,18,36][T]),o(),x();let k=["林遥在走廊把伞还给你。你们后来仍在同一间教室上课，但那张乐谱没有再翻到背面。","“下次我们和乐队一起去吧。”第二周，你收到了印着四颗星的节目单。你们成了会互相留座的朋友。","“好。那四个音，我其实是写给你的。”她收起谱子，牵着你的手往坡上走。"][T];s("晚风有信 · "+vd[T],k+`

已解锁 `+u.ends.length+" / 3 个结局。",[...T===2?[Mi("一起坐下看晚霞",b)]:[],Mi("重读故事",B),Mi("回到校园")])}async function b(){await t(f,5),e.id==="xiaoxiang"&&M(!0)}function _(){if(!u.active||u.done||!Ys[u.step]||e.ride)return;let T=u.step,[k,U,Q,ie]=Ys[T];e.storyDialog=g.clone(),s("林遥　·　"+U,Q,ie.map(([Te,fe,j],ae)=>Mi(Te,()=>{if(u.step!==T)return;if(u.score+=fe,u.path.push(ae),u.step++,r("note",{index:fe>0?5:1}),u.step===4){let he=u.score>=5&&ae===1?2:u.score<=0||ae===0?0:1;return R(he)}o();let K=f.places[Ys[u.step][0]];e.nav=K,s(U,j+`

下一幕　`+K.name+" · "+Ys[u.step][1],[Mi("前往"+K.name,C),Mi("沿导航自己走")])})))}async function C(){let T=u.step,k=Ys[T];k&&(await t(f,k[0]),!(e.id!=="xiaoxiang"||u.step!==T)&&(e.weather=["晴日","晴日","雷暴","晚霞"][T],e.hour=[9.2,15.52,12.75,17.83][T],e.cycle=!1,e.first=!0,e.pitch=-.065,e.yaw+=.03,o(),i("靠近林遥，按 E 交谈　·　已自动保存")))}function B(){Object.assign(u,{step:0,active:!0,done:!1,path:[],score:0}),o(),C()}function V(T){if(T==="hill")return A();let k=u.ends.length?`
已收集　`+u.ends.map(U=>vd[U]).join(" / "):"";s("晚风有信",`四次相遇，从 A 座的最后一排开始。听一听同学林遥说的话，你的选择会改变最后的邀请。

`+(u.done?"上次结局　"+vd[u.result]:u.active?"进度　"+(u.step+1)+" / 4　·　"+Ys[u.step][1]:"故事中的人物和事件均为虚构。")+k,[...u.active?[Mi("继续 · "+f.places[Ys[u.step][0]].name,C),Mi("暂停故事，保留进度",()=>{u.active=!1,e.nav=null,o(),x()})]:!u.done&&u.step?[Mi("继续上次进度",()=>{u.active=!0,o(),C()})]:[],...u.ends.includes(2)?[Mi("重温双人晚霞",b)]:[],Mi(u.step?"从头重玩，保留结局":"开始故事",()=>u.step&&!u.done?s("重读故事","清除本次选择，保留所有已收集的结局。",[Mi("确认重读",B),Mi("返回",()=>V("story"))]):B())])}function O(T){if(e.id!=="xiaoxiang")return;xn(e,Un)<4.5&&T("special",{run:v},"情人坡 · 坐看晚霞",-1),p.visible&&!h&&xn(e,g)<4.4&&T("special",{run:_},"和林遥交谈",-2)}function Y(T,k){if(e.storyText="",p.visible=!1,d.visible=e.id==="xiaoxiang"&&!e.room&&(!e.sky||xn(e,Un)<400),!d.visible||e.sky||e.lap||e.rush)return;let U=e.seated?.outdoor;if(U){if(S>=0){m+=T;let fe=e.flags["club.studio"]?[0,2,4,2,1,3,5,4,2,4,5,7,5,2,1,0]:[0,2,4,2];m>=S*.51+.48&&S<fe.length&&r("note",{index:fe[S++]})}if(!h)return;let[Q,ie,Te]=y(.45);p.position.set(Q,Xl(Q,ie),ie),p.rotation.y=Te+.12*Math.sin(k*.8),e.storyText="晚风有信　·　同一片晚霞"}else{if(!u.active||u.done)return;let Q=f.places[Ys[u.step][0]];if(e.storyText="晚风有信　"+(u.step+1)+" / 4　·　"+Q.name+" 找林遥　"+Math.round(xn(e,Q))+" m",xn(e,Q)>58)return;let ie=c().near(Q.x-2.07*Math.sin(Q.yaw+.34),Q.z-2.07*Math.cos(Q.yaw+.34),.29,4);if(!ie)return;g.set(ie[0],ie[2],ie[1]),p.position.copy(g),p.rotation.y=Math.atan2(g.x-e.x,g.z-e.z)}p.visible=!0,p.userData.animate({time:k,dt:T,sit:!!U,chat:e.panel==="dialog"})}return{menu:V,target:O,update:Y,attach:w,stop:x,hill:Un}}function i1(){let n,e,t=.65,i,r,s,o,a,c,l=0,f=0,u=2,p=0,d=0;function g(){if(n){n.state==="suspended"&&n.resume().catch(()=>{});return}if(!window.AudioContext)return;n=new AudioContext,e=n.createGain(),e.gain.value=t*.62,e.connect(n.destination),o=n.createBuffer(1,n.sampleRate*4,n.sampleRate);let x=o.getChannelData(0);for(let v=0;v<x.length;v++)x[v]=Math.random()*2-1;function M(v,A){let R=n.createBufferSource(),b=n.createGain(),_=n.createBiquadFilter();return R.buffer=o,R.loop=!0,b.gain.value=0,_.type=v,_.frequency.value=A,R.connect(_).connect(b).connect(e),R.start(),b}i=M("lowpass",440),r=M("highpass",690),s=n.createOscillator(),a=n.createGain(),a.gain.value=0,s.connect(a).connect(e),s.start()}function y(x,M=.22,v=.15,A=x,R=0,b="sine"){if(!n)return;let _=n.createOscillator(),C=n.createGain(),B=n.currentTime+R;_.type=b,_.frequency.value=x,_.frequency.exponentialRampToValueAtTime(A,B+M),C.gain.setValueAtTime(0,B),C.gain.linearRampToValueAtTime(v,B+Math.min(.024,M*.08)),C.gain.exponentialRampToValueAtTime(1e-4,B+M),_.connect(C).connect(e),_.start(B),_.stop(B+M+.03)}function h(x,M,v,A=0,R=0){if(!n)return;let b=n.createBufferSource(),_=n.createBiquadFilter(),C=n.createGain(),B=n.currentTime+A;if(b.buffer=o,_.type="lowpass",_.frequency.value=x,C.gain.setValueAtTime(v,B),C.gain.exponentialRampToValueAtTime(1e-4,B+M),b.connect(_).connect(C),R&&n.createStereoPanner){let V=n.createStereoPanner();V.pan.value=R,C.connect(V).connect(e)}else C.connect(e);b.start(B,Math.random()*1.21),b.stop(B+M+.04)}function m({pistol:x=!1,inside:M=!1,material:v,distance:A=0}={}){if(!n)return;let R=.93+Math.random()*.14,b=x?.79:1;if(h((x?6200:4380)*R,.104,.61,0,.12),y((x?208:142)*R,x?.155:.21,.279*b,43,0,"triangle"),h(795,.206,.49*b,.017),h(3110,.06,.137,.033,.37),y(1270*R,.065,.048,911*R,.035),h(1555,M?.197:.29,M?.181:.128,M?.042:.09,-.47),h(930,M?.286:.45,M?.137:.105,M?.073:.14,.36),M||v==="asphalt"||v==="concrete"){let B=.665+Math.random()*.061;h(6800,.059,.052,B,.59),y(2810*R,.076,.012,2490*R,B)}if(!v||v==="target")return;let _=.013+Math.min(.16,A*.003),C=1/(1+.033*Math.max(0,A));v==="water"?(h(2290,.27,.227*C,_),y(326*R,.129,.118*C,654*R,_+.051)):/metal|glass|ceramic|light/.test(v)?(h(6210,.091,.184*C,_),y(2130*R,.23,.066*C,1848*R,_),y(3380*R,.135,.032*C,3400*R,_+.022)):/plant|grass|paper|fabric|soil/.test(v)?(h(2460,.32,.147*C,_),h(3280,.159,.097*C,_+.028,-.15)):(h(1750,.173,.259*C,_),y((v==="wood"?406:296)*R,.126,.075*C,124,_,"triangle"))}function S(x,M){switch(x){case"note":{let v=[293.66,329.63,392,440,493.88,587.33,659.25,783.99][M.index];y(v,.94,.125),y(v*2,.46,.033),y(v*.5,1.14,.045);break}case"snap":h(3700,.069,.44),h(2e3,.08,.29,.083);break;case"shot":m(M);break;case"hit":y(930,.22,.14),y(1480,.31,.105,1480,.035);break;case"scan":for(let v=0;v<4;v++)y(392*[1,1.5,2,2.5][v],.8,.13,392*[1,1.5,2,2.5][v],v*.082);break;case"bell":y(987,.46,.12),y(1244,.51,.1,1244,.154);break;case"switch":h(1340,.075,.15),y(470,.168,.09,685);break;case"step":h(590,.136,.23),y(88,.064,.058,41);break;case"drink":h(920,.29,.15),y(517,.106,.05,741,.32);break;case"reload":h(4e3,.12,.22),h(3200,.17,.36,.45),h(2800,.144,.22,.87);break;default:y(627,.108,.068,565)}}function w(x,M,v){if(!n)return;let A=n.currentTime,R=!x.room&&!x.panel,b=["雷暴","雨夜"].includes(x.weather);if(x.volume!==t&&(t=x.volume,e.gain.setTargetAtTime(t*.62,A,.035)),i.gain.setTargetAtTime(R?.082+x.speed*.015:.011,A,.16),r.gain.setTargetAtTime(b?x.room?.015:x.weather==="雷暴"?.16:.096:0,A,.25),s.frequency.setTargetAtTime(66+x.speed*14,A,.05),a.gain.setTargetAtTime(x.ride?.027+x.speed*.004:0,A,.16),R&&x.weather==="雷暴"&&Math.cos(v*.813-.36)>.993&&A>d&&(d=A+4,h(133,2.4,.8),h(175,1.65,.58,.4)),A>p&&x.speed>.62&&!x.ride&&!x.jump&&!x.panel&&(S("step"),p=A+(x.speed>4?.284:.45)),A>u&&R&&!b&&x.hour<18.6&&x.hour>5.4&&(u=A+4+Math.random()*5,y(1920,.184,.021,3190),y(2792,.25,.022,1906,.195)),A>f&&!x.round){let _=[62,69,76,78,74,69,64,0,59,66,73,74,78,76,66,0,55,62,69,71,74,69,62,0,57,64,71,73,76,71,64,0],C=_[l],B=440*Math.pow(2,(C-69)/12);C&&(y(B,1.44,.032),y(2*B,.5,.006),l%8===0&&y(B*.5,3.6,.051)),f=A+.51+(l===31?3:0),l=(l+1)%_.length}}return{start:g,play:S,update:w}}var r1="csu.openworld.gta.v2";function s1(n,{toast:e,play:t}){let i={};try{i=JSON.parse(localStorage.getItem(r1)||"{}")}catch{}n.gtaMode=i.gtaMode==="gta"?"gta":"campus",n.helmet=!!i.helmet,n.wanted=0,n.wantedEscape=0,n.kmh=0,n.signalState=null,n.lawAlert="";function r(){try{localStorage.setItem(r1,JSON.stringify({gtaMode:n.gtaMode,helmet:n.helmet}))}catch{}}function s(){n.gtaMode=n.gtaMode==="gta"?"campus":"gta",n.gtaMode==="campus"?(n.wanted=0,n.wantedEscape=0,n.lawAlert="",e("已切换：校园模式（限速 25 km/h · 保安文明劝导）")):e("已切换：GTA 模式（解禁 45 km/h · Shift 加速 · 追击星级）"),t("switch"),r()}function o(){n.helmet=!n.helmet,e(n.helmet?"已佩戴安全头盔（出校上主干道可免查）":"已摘下安全头盔"),t("click"),r()}function a(u=1,p=""){if(n.gtaMode!=="gta")return;let d=n.wanted;n.wanted=Math.min(3,Math.max(0,n.wanted+u)),n.wantedEscape=18,n.wanted>d&&p&&(e(`★${n.wanted} 保卫处追击：${p}`),t("bell"))}function c(u=""){n.wanted=0,n.wantedEscape=0,n.lawAlert="",u&&e(u)}function l(u=!1){return n.gtaMode==="gta"?u?14.2:12.5:6.94}function f(u,p){return p?u?3.2:1.9:u?n.boost>0?5.6:4.8:1.9}return{toggleMode:s,toggleHelmet:o,addWanted:a,clearWanted:c,maxBikeSpeed:l,walkRate:f}}var o1=[14870768,3900150,1096065,16096779,6583435,15680580],k_={yuelu:[[280,680],[260,405],[220,200],[255,16],[52,-120],[15,28],[130,210],[235,420]],xiaoxiang:[[735,-165],[420,-88],[210,-48],[18,-108],[-110,-28],[4,126],[115,118],[350,92],[360,225],[430,-40]],lunan:[[168,-162],[100,-146],[92,-296],[154,-282],[198,-48],[12,330],[-165,60],[38,-220]]};function N_(n){let e=new kt,t=new ln({color:n,roughness:.45,metalness:.18}),i=new ln({color:1976635,roughness:.7}),r=new ln({color:9741240,roughness:.2,metalness:.3}),s=new Gt({color:16707722}),o=new Gt({color:16007006}),a=new pt(new en(1.78,.62,3.85),t);a.position.y=.52,a.castShadow=!0,a.receiveShadow=!0,e.add(a);let c=new pt(new en(1.52,.56,1.95),r);c.position.set(0,1.05,-.15),c.castShadow=!0,e.add(c);let l=new wn(.32,.32,.22,12);l.rotateZ(Math.PI/2);for(let[f,u]of[[-.86,1.18],[.86,1.18],[-.86,-1.18],[.86,-1.18]]){let p=new pt(l,i);p.position.set(f,.32,u),e.add(p)}for(let f of[-.58,.58]){let u=new pt(new en(.28,.14,.08),s);u.position.set(f,.56,1.94),e.add(u);let p=new pt(new en(.3,.14,.08),o);p.position.set(f,.56,-1.94),e.add(p)}return e}function a1(n,e,{onCollision:t}){let i=new kt;n.add(i);let r=[],s="",o=0,a=0;function c(u){let p=[],d=u.length;for(let g=0;g<d;g++){let y=u[g],h=u[(g+1)%d],m=Math.hypot(h[0]-y[0],h[1]-y[1]),S=Math.max(4,Math.ceil(m/18));for(let w=0;w<S;w++){let x=w/S;p.push([y[0]+(h[0]-y[0])*x,y[1]+(h[1]-y[1])*x])}}return p}function l(u,p){for(let h of r)i.remove(h.mesh);r=[],s=u;let d=k_[u];if(!d||!p)return;let g=c(d),y=6;for(let h=0;h<y;h++){let m=Math.floor(h/y*g.length),[S,w]=g[m],[x,M]=g[(m+1)%g.length],v=N_(o1[h%o1.length]),A=p.ground(S,w),R=Math.atan2(x-S,M-w);v.position.set(S,A,w),v.rotation.y=R,i.add(v),r.push({mesh:v,path:g,idx:m,t:0,x:S,y:A,z:w,yaw:R,maxSpeed:8.6+h%3*.9,speed:5.5})}}function f(u,p,d,g){if(i.visible=!d&&!e.sky,!(d||e.sky||!p||u<=0)){e.id!==s&&l(e.id,p),o=Math.max(0,o-u),a=Math.max(0,a-u);for(let y=0;y<r.length;y++){let h=r[y],m=h.path[h.idx],S=h.path[(h.idx+1)%h.path.length],w=S[0]-m[0],x=S[1]-m[1],M=Math.max(1,Math.hypot(w,x)),v=w/M,A=x/M,R=h.maxSpeed;for(let fe=0;fe<r.length;fe++){if(y===fe)continue;let j=r[fe],ae=j.x-h.x,K=j.z-h.z,he=ae*v+K*A,le=Math.abs(ae*A-K*v);he>0&&he<13&&le<2.2&&(R=Math.min(R,he<6.5?0:h.maxSpeed*((he-6.5)/6.5)))}let b=e.x-h.x,_=e.z-h.z,C=b*v+_*A,B=Math.abs(b*A-_*v);C>.5&&C<11.5&&B<2.3&&(R=Math.min(R,C<5.2?0:R*.35));let V=R<h.speed?12:3.2;for(h.speed+=(R-h.speed)*Math.min(1,u*V),h.t+=h.speed*u/M;h.t>=1;)h.t-=1,h.idx=(h.idx+1)%h.path.length;let O=h.path[h.idx],Y=h.path[(h.idx+1)%h.path.length];h.x=O[0]+(Y[0]-O[0])*h.t,h.z=O[1]+(Y[1]-O[1])*h.t;let T=p.ground(h.x,h.z);h.y+=(T-h.y)*Math.min(1,u*10);let k=Math.atan2(Y[0]-O[0],Y[1]-O[1]),U=Math.atan2(Math.sin(k-h.yaw),Math.cos(k-h.yaw));h.yaw+=U*Math.min(1,u*6),h.mesh.position.set(h.x,h.y,h.z),h.mesh.rotation.y=h.yaw;let Q=e.x-h.x,ie=e.z-h.z,Te=Math.hypot(Q,ie);if(Te<2.05&&Te>.01){let fe=2.08-Te,j=Q/Te,ae=ie/Te;e.x+=j*fe,e.z+=ae*fe,e.ride&&(e.velocity*=-.32),a<=0&&(e.speed>2.2||h.speed>2.2)&&(a=2.2,t?.({kind:"car",speed:Math.max(e.speed,h.speed)}))}}if(g?.list&&(e.ride||e.speed>2.8))for(let y of g.list){if(!y.active)continue;let h=e.x-y.x,m=e.z-y.z,S=Math.hypot(h,m),w=e.ride?1.05:.72;if(S>.01&&S<w){let x=h/S,M=m/S,v=w-S;if(e.x+=x*v*.55,e.z+=M*v*.55,y.x-=x*v*.9,y.z-=M*v*.9,y.wait=Math.max(y.wait||0,1.8),e.ride){let A=Math.abs(e.velocity);e.velocity*=.25,o<=0&&A>3.5&&(o=2.6,t?.({kind:"pedestrian",name:y.name,speed:A}))}}}}}return{reset:l,update:f,group:i}}function F_(){let n=new kt,e=new ln({color:1981023,roughness:.7}),t=new ln({color:10741301,emissive:4153874,emissiveIntensity:.35,roughness:.45}),i=new ln({color:15843995,roughness:.75}),r=new ln({color:988970,roughness:.5}),s=new pt(new wn(.18,.2,.85,8),e);s.position.y=.42,n.add(s);let o=new pt(new en(.46,.58,.28),t);o.position.y=1.12,o.castShadow=!0,n.add(o);let a=new pt(new Ai(.16,12,10),i);a.position.y=1.56,n.add(a);let c=new pt(new wn(.17,.17,.1,12),r);c.position.y=1.71,n.add(c);let l=new pt(new hl(.55,.75,24),new Gt({color:15680580,side:bn,transparent:!0,opacity:.75}));return l.rotation.x=-Math.PI/2,l.position.y=.06,l.visible=!1,n.add(l),n.userData.ring=l,n}function l1(n,e,t,{toast:i,play:r,save:s}){let o=new kt;n.add(o);let a=Array.from({length:3},()=>{let m=F_();return m.visible=!1,o.add(m),{mesh:m,x:0,y:0,z:0,active:!1}}),c=0,l=0,f=0,u=0;function p(m,S){e.coins=Math.max(0,(e.coins||0)-m),s?.(),r("bell"),i(`${S}：校园卡扣款 ¥${m}（余额 ¥${e.coins}）`)}function d({kind:m,name:S,speed:w}){if(e.gtaMode==="gta")t.addWanted(m==="pedestrian"?2:1,m==="pedestrian"?`撞倒${S||"行人"}`:"撞击校内车辆"),g();else if(l<=0){l=5;let x=m==="pedestrian"?`校内碰撞${S||"行人"}，保卫处现场处置`:"校内车辆刮蹭，保卫处现场处置";p(20,x),e.lawAlert="保卫处已现场登记（¥20）"}}function g(){let m=Math.min(3,Math.max(1,e.wanted));for(let S=0;S<a.length;S++){let w=a[S];if(S<m&&!w.active){let x=e.yaw+(S-1)*.9+Math.PI;w.x=e.x-Math.sin(x)*(16+S*5),w.z=e.z-Math.cos(x)*(16+S*5),w.y=e.y,w.active=!0,w.mesh.visible=!0}}}function y(){for(let m of a)m.active=!1,m.mesh.visible=!1;c=0,e.lawAlert="",e.signalState=null}function h(m,S,w){if(w||e.sky||!S||m<=0){o.visible=!1,e.signalState=null;return}if(o.visible=!0,l=Math.max(0,l-m),u=Math.max(0,u-m),e.street){f=(f+m)%26;let x=f<14?"green":f<16?"yellow":"red",M=Math.ceil(x==="green"?14-f:x==="yellow"?16-f:26-f);if(e.signalState={color:x,left:M,street:e.street},x==="red"&&e.ride&&Math.abs(e.velocity)>4.2&&u<=0&&(u=8,e.gtaMode==="gta"?(t.addWanted(1,`${e.street}闯红灯`),g()):p(20,`${e.street}路口闯红灯`)),e.ride&&!e.helmet&&Math.abs(e.velocity)>1.2){c+=m;let v=Math.max(0,3.5-c);e.lawAlert=`市政路交警执勤：请按 U 戴头盔（${v.toFixed(1)}s）`,c>=3.5&&l<=0&&(c=0,l=7,e.gtaMode==="gta"?(t.addWanted(1,"市政路未戴头盔逃逸"),g()):p(20,`${e.street}未戴头盔`))}else c=0,e.lawAlert.startsWith("市政路交警")&&(e.lawAlert="")}else e.signalState=null,c=0,e.lawAlert.startsWith("市政路交警")&&(e.lawAlert="");if(e.gtaMode==="gta"&&e.wanted>0){g();let x=1/0;for(let M=0;M<a.length;M++){let v=a[M];if(v.active=M<e.wanted,v.mesh.visible=v.active,!v.active)continue;let A=e.x-v.x,R=e.z-v.z,b=Math.hypot(A,R);if(x=Math.min(x,b),b>58){let _=e.yaw+Math.PI+(M-1)*.7;v.x=e.x-Math.sin(_)*34,v.z=e.z-Math.cos(_)*34}else if(b>1.35){let _=4.6+e.wanted*.75;v.x+=A/b*_*m,v.z+=R/b*_*m}if(v.y=S.ground(v.x,v.z),v.mesh.position.set(v.x,v.y,v.z),v.mesh.rotation.y=Math.atan2(A,R),v.mesh.userData.ring.visible=!0,b<1.65&&Math.abs(e.velocity)<5.5&&l<=0){l=5,p(20*e.wanted,"被保卫处保安拦停"),t.clearWanted("已接受保卫处处理，通缉解除");break}}e.wanted>0&&(x>24?(e.wantedEscape=Math.max(0,e.wantedEscape-m),e.lawAlert=`脱逃倒计时 ${Math.ceil(e.wantedEscape)}s`,e.wantedEscape<=0&&t.clearWanted("已甩脱保卫处视线，通缉解除！")):(e.wantedEscape=18,e.lawAlert=`保卫处追击中（最近 ${Math.round(x)}m）`))}else for(let x of a)x.active=!1,x.mesh.visible=!1}return{onCollision:d,update:h,reset:y}}var c1="csu.openworld.story.v2",ko=[{ch:1,title:"岳麓初逢",campus:"yuelu",place:0,reward:15,brief:"在岳麓山南校门报到，开启三校区开放世界之旅。"},{ch:2,title:"红砖早八",campus:"yuelu",place:1,reward:18,brief:"前往红砖建筑和平楼完成第一节专业课打卡。"},{ch:3,title:"墨香书海",campus:"yuelu",place:2,reward:18,brief:"去本部图书馆查阅中南校史与课程资料。"},{ch:4,title:"荷塘午歇",campus:"yuelu",place:3,reward:20,brief:"在荷花池畔小憩，与学长敲定跨校区骑行路线。"},{ch:5,title:"南下麓山",campus:"yuelu",place:7,reward:22,brief:"按 U 戴好安全头盔，经麓山南路出口南下前往麓南。"},{ch:6,title:"半月湖风",campus:"lunan",place:0,reward:22,brief:"抵达麓南校区，打卡风景宜人的半月湖。"},{ch:7,title:"升华之约",campus:"lunan",place:3,reward:24,brief:"前往升华园给宿舍队友送去竞赛调试配件。"},{ch:8,title:"清水穿行",campus:"lunan",place:7,reward:26,brief:"从升华园南经清水路通道直奔潇湘校区。"},{ch:9,title:"九孔映月",campus:"xiaoxiang",place:1,reward:26,brief:"骑行穿过潇湘九孔桥，俯瞰新校区中轴线。"},{ch:10,title:"书山冲刺",campus:"xiaoxiang",place:2,reward:28,brief:"抵达潇湘图书馆提交项目答辩终稿。"},{ch:11,title:"一食夜宵",campus:"xiaoxiang",place:6,reward:30,brief:"直奔潇湘一食堂和队友举杯庆功。"},{ch:12,title:"湘行终章",campus:"xiaoxiang",place:5,reward:50,brief:"傍晚登上情人坡看晚霞，完成大中南三校区漫游。"}];function u1(n,{campuses:e,travel:t,toast:i,play:r,save:s}){let o=0;try{let d=JSON.parse(localStorage.getItem(c1)||"{}");Number.isInteger(d.step)&&d.step>=0&&d.step<=ko.length&&(o=d.step)}catch{}function a(){try{localStorage.setItem(c1,JSON.stringify({step:o}))}catch{}}function c(){return o<ko.length?ko[o]:null}function l(d){let g=e.find(y=>y.id===d.campus);return g?{row:g,place:g.places[d.place]}:null}function f(d=o,g=!0){let y=ko[d];if(!y)return;let h=l(y);h?.place&&(n.id===y.campus?(n.nav=h.place,i(`第 ${y.ch} 章「${y.title}」：已导航至 ${h.place.name}`),r("click")):g?(t(h.row,0,y.place),i(`已前往 ${h.row.name}，导航至 ${h.place.name}`)):i(`目标在 ${h.row.name} · ${h.place.name}，可骑车跨校或点击一键前往`))}function u(){o=0,a(),i("已重置 12 章主线剧情进度")}function p(){let d=c();if(!d||n.room||n.sky||n.id!==d.campus)return;let g=l(d);if(!g?.place)return;if(Math.hypot(n.x-g.place.x,n.z-g.place.z)<8.5)if(n.coins=(n.coins||0)+d.reward,o++,a(),s?.(),r("bell"),o>=ko.length)n.nav=null,i(`🎉 恭喜通关全部 12 章主线剧情！奖励 ¥${d.reward}`);else{let h=ko[o],m=l(h);h.campus===n.id&&m?.place?n.nav=m.place:n.nav=null,i(`✅ 第 ${d.ch} 章「${d.title}」完成（+¥${d.reward}）→ 下一章：${h.title}`)}}return{chapters:ko,getStep:()=>o,current:c,guideTo:f,reset:u,update:p}}var h1="csu.openworld.life.v2",f1=[{id:"chayan",name:"茶颜悦色 · 幽兰拿铁",price:16,boost:45},{id:"bawang",name:"霸王茶姬 · 伯牙绝弦",price:18,boost:55},{id:"tangyou",name:"麓山南路糖油粑粑",price:8,boost:25},{id:"canteen",name:"校园食堂两荤一素",price:14,boost:40}],B_={yuelu:1,lunan:1,xiaoxiang:9},O_={yuelu:3,lunan:2,xiaoxiang:6};function d1(n,{campuses:e,toast:t,play:i,save:r}){let s={deliveriesDone:0,earlyDone:0};try{s={...s,...JSON.parse(localStorage.getItem(h1)||"{}")}}catch{}let o=null;function a(){try{localStorage.setItem(h1,JSON.stringify(s))}catch{}}function c(){let p=e.find(m=>m.id===n.id);if(!p)return;let d=O_[n.id]??0,g=p.places.map((m,S)=>({p:m,i:S})).filter(m=>m.i!==d&&!m.p.to),y=g[Math.floor(Math.random()*g.length)]||{p:p.places[0],i:0},h=16+Math.floor(Math.random()*13);o={kind:"delivery",campus:n.id,targetIdx:y.i,targetName:y.p.name,reward:h,label:`外卖跑腿 → ${y.p.name} (+¥${h})`},n.nav=y.p,i("click"),t(`已接单：送往 ${p.name} · ${y.p.name}，送达奖励 ¥${h}`)}function l(){let p=e.find(y=>y.id===n.id);if(!p)return;let d=B_[n.id]??0,g=p.places[d];g&&(o={kind:"early",campus:n.id,targetIdx:d,targetName:g.name,reward:15,label:`早八签到 → ${g.name} (+¥15)`},n.nav=g,i("click"),t(`早八签到开启：请火速赶往 ${g.name}！`))}function f(p){let d=f1.find(g=>g.id===p);if(d){if((n.coins||0)<d.price){t(`校园卡余额不足（需 ¥${d.price}，可接外卖或跑主线赚取）`);return}n.coins-=d.price,n.boost=Math.max(n.boost||0,d.boost),r?.(),i("bell"),t(`已消费 ${d.name}（-¥${d.price}），获得活力加速 ${d.boost}s！`)}}function u(){if(!o||n.room||n.sky||n.id!==o.campus)return;let d=e.find(g=>g.id===o.campus)?.places[o.targetIdx];if(d&&Math.hypot(n.x-d.x,n.z-d.z)<8){n.coins=(n.coins||0)+o.reward,o.kind==="delivery"?s.deliveriesDone++:s.earlyDone++;let g=o;o=null,n.nav=null,a(),r?.(),i("bell"),t(`✅ ${g.kind==="delivery"?"外卖送达":"早八签到成功"}（${g.targetName}），校园卡 +¥${g.reward}`)}}return{shops:f1,getOrder:()=>o,getStats:()=>s,startDelivery:c,startEarlyClass:l,buyShop:f,update:u}}var z_=`
#csu-gta-bar {
  position: fixed; top: 14px; left: 50%; transform: translateX(-50%); z-index: 42;
  display: flex; align-items: center; gap: 6px; padding: 5px 8px;
  border-radius: 999px; background: rgba(12, 32, 43, 0.78);
  border: 1px solid rgba(137, 240, 203, 0.24); backdrop-filter: blur(14px);
  color: #e6f6f2; font: 600 12px/1 "Microsoft YaHei UI", system-ui, sans-serif;
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.28); pointer-events: auto;
  max-width: calc(100vw - 24px); flex-wrap: wrap; justify-content: center;
}
#csu-gta-bar.is-hidden,
.cg-wanted[hidden],
.cg-signal[hidden],
#csu-gta-alert[hidden] { display: none !important; }
.cg-pill {
  display: inline-flex; align-items: center; gap: 5px; height: 28px; padding: 0 10px;
  border-radius: 999px; border: 1px solid rgba(255,255,255,0.14);
  background: rgba(255,255,255,0.06); color: #e6f6f2; cursor: pointer;
  font: inherit; transition: background .15s, border-color .15s, transform .12s;
  white-space: nowrap;
}
.cg-pill:hover { background: rgba(137, 240, 203, 0.16); border-color: rgba(137, 240, 203, 0.45); transform: translateY(-1px); }
.cg-pill kbd {
  font: 700 10px/1 Consolas, monospace; padding: 2px 4px; border-radius: 4px;
  background: rgba(255,255,255,0.12); color: #89f0cb;
}
.cg-pill.is-gta { background: rgba(244, 63, 94, 0.24); border-color: rgba(251, 113, 133, 0.65); color: #fecdd3; }
.cg-pill.is-gta kbd { background: rgba(244, 63, 94, 0.4); color: #fff; }
.cg-pill.is-helmet-on { border-color: rgba(52, 211, 153, 0.55); color: #a7f3d0; }
.cg-pill.is-warn { background: rgba(239, 68, 68, 0.32); border-color: #f87171; color: #fff; }
.cg-speed { font: 800 12.5px/1 Consolas, monospace; color: #89f0cb; padding: 0 6px; min-width: 62px; text-align: center; }
.cg-wanted {
  display: inline-flex; align-items: center; gap: 4px; height: 28px; padding: 0 10px;
  border-radius: 999px; background: rgba(220, 38, 38, 0.85); color: #fef08a; font-weight: 800;
}
.cg-signal {
  display: inline-flex; align-items: center; gap: 5px; height: 28px; padding: 0 10px;
  border-radius: 999px; background: rgba(15, 23, 42, 0.88); border: 1px solid rgba(255,255,255,0.2);
}
.cg-dot { width: 9px; height: 9px; border-radius: 50%; display: inline-block; }
.cg-dot.green { background: #22c55e; box-shadow: 0 0 8px #22c55e; }
.cg-dot.yellow { background: #eab308; box-shadow: 0 0 8px #eab308; }
.cg-dot.red { background: #ef4444; box-shadow: 0 0 8px #ef4444; }
#csu-gta-alert {
  position: fixed; top: 58px; left: 50%; transform: translateX(-50%); z-index: 41;
  padding: 6px 14px; border-radius: 999px; background: rgba(185, 28, 28, 0.88);
  color: #fff; font: 700 12.5px/1.3 "Microsoft YaHei UI", sans-serif;
  box-shadow: 0 6px 18px rgba(0,0,0,0.3); pointer-events: none;
}
#csu-gta-modal {
  position: fixed; inset: 0; z-index: 90; display: grid; place-items: center;
  background: rgba(6, 16, 22, 0.62); backdrop-filter: blur(8px);
}
#csu-gta-modal[hidden] { display: none; }
.cg-card {
  width: min(640px, calc(100vw - 28px)); max-height: min(82vh, 680px);
  display: flex; flex-direction: column; border-radius: 18px; overflow: hidden;
  background: #0d222d; border: 1px solid rgba(137, 240, 203, 0.25);
  color: #e6f6f2; box-shadow: 0 28px 64px rgba(0, 0, 0, 0.55);
}
.cg-card-head {
  display: flex; align-items: center; justify-content: space-between; padding: 15px 20px;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}
.cg-card-head h3 { margin: 0; font-size: 16px; font-weight: 800; color: #fff; }
.cg-card-body { padding: 14px 20px 18px; overflow-y: auto; display: grid; gap: 10px; }
.cg-row {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 11px 13px; border-radius: 12px; background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.09);
}
.cg-row.is-active { border-color: rgba(137, 240, 203, 0.65); background: rgba(137, 240, 203, 0.11); }
.cg-row.is-done { opacity: 0.58; }
.cg-row-info { display: grid; gap: 3px; min-width: 0; }
.cg-row-info strong { font-size: 13.5px; color: #fff; }
.cg-row-info span { font-size: 12px; color: #9cc4be; }
.cg-btn {
  height: 30px; padding: 0 12px; border-radius: 8px; border: 0; cursor: pointer;
  background: #89f0cb; color: #09202b; font: 700 12px/1 "Microsoft YaHei UI", sans-serif;
  white-space: nowrap; flex-shrink: 0;
}
.cg-btn.is-ghost { background: rgba(255,255,255,0.1); color: #e6f6f2; }
.cg-btn:hover { filter: brightness(1.08); }
`,Pa=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function p1(n,{gta:e,story:t,life:i,release:r}){let s=document.createElement("style");s.textContent=z_,document.head.appendChild(s);let o=document.createElement("div");o.id="csu-gta-bar",o.innerHTML=`
    <button type="button" class="cg-pill" data-cg="mode"><kbd>Z</kbd><span data-cg-mode>校园 25</span></button>
    <span class="cg-speed" data-cg-speed>0 km/h</span>
    <button type="button" class="cg-pill" data-cg="helmet"><kbd>U</kbd><span data-cg-helmet>头盔:关</span></button>
    <button type="button" class="cg-pill" data-cg="story"><kbd>O</kbd><span data-cg-story>剧情 1/12</span></button>
    <button type="button" class="cg-pill" data-cg="life"><kbd>I</kbd><span data-cg-life>¥55 日常</span></button>
    <span class="cg-wanted" data-cg-wanted hidden></span>
    <span class="cg-signal" data-cg-signal hidden></span>
  `,document.body.appendChild(o);let a=document.createElement("div");a.id="csu-gta-alert",a.hidden=!0,document.body.appendChild(a);let c=document.createElement("div");c.id="csu-gta-modal",c.hidden=!0,c.innerHTML='<div class="cg-card"><div class="cg-card-head"><h3 data-cg-title></h3><button type="button" class="cg-btn is-ghost" data-cg-close>关闭 Esc</button></div><div class="cg-card-body" data-cg-body></div></div>',document.body.appendChild(c);let l="";function f(){l="",c.hidden=!0}function u(){if(!l)return;let A=c.querySelector("[data-cg-title]"),R=c.querySelector("[data-cg-body]");if(l==="story"){let b=t.getStep();A.textContent=`12 章三校区主线剧情（${Math.min(b,12)}/12）`,R.innerHTML=t.chapters.map((_,C)=>{let B=C<b,V=C===b,O={yuelu:"岳麓山",lunan:"麓南",xiaoxiang:"潇湘"}[_.campus];return`<div class="cg-row${V?" is-active":""}${B?" is-done":""}">
          <div class="cg-row-info">
            <strong>第 ${_.ch} 章 · ${Pa(_.title)}（${O} · +¥${_.reward}）</strong>
            <span>${Pa(_.brief)}</span>
          </div>
          ${B?'<span class="cg-btn is-ghost">已完成</span>':`<button type="button" class="cg-btn" data-cg-go-story="${C}">${V?"前往导航":"直达"}</button>`}
        </div>`}).join("")+'<div style="display:flex;justify-content:flex-end;margin-top:4px"><button type="button" class="cg-btn is-ghost" data-cg-reset-story>重置进度</button></div>'}else if(l==="life"){let b=i.getOrder(),_=i.getStats();A.textContent=`校园日常与钱包（余额 ¥${n.coins||0}）`,R.innerHTML=`
        <div class="cg-row is-active">
          <div class="cg-row-info">
            <strong>${b?Pa(b.label):"外卖跑腿 · 校园勤工俭学"}</strong>
            <span>累计完成外卖 ${_.deliveriesDone} 单 · 早八签到 ${_.earlyDone} 次</span>
          </div>
          <div style="display:flex;gap:6px">
            <button type="button" class="cg-btn" data-cg-delivery>接外卖单</button>
            <button type="button" class="cg-btn is-ghost" data-cg-early>早八签到</button>
          </div>
        </div>
        ${i.shops.map(C=>`<div class="cg-row">
          <div class="cg-row-info">
            <strong>${Pa(C.name)}</strong>
            <span>¥${C.price} · 活力加速 ${C.boost}s</span>
          </div>
          <button type="button" class="cg-btn" data-cg-buy="${Pa(C.id)}">购买 ¥${C.price}</button>
        </div>`).join("")}
      `}}function p(A){if(l===A){f();return}r?.(),l=A,c.hidden=!1,u()}o.addEventListener("click",A=>{let R=A.target.closest("[data-cg]");if(!R)return;let b=R.dataset.cg;b==="mode"?e.toggleMode():b==="helmet"?e.toggleHelmet():b==="story"?p("story"):b==="life"&&p("life")}),c.addEventListener("click",A=>{if(A.target===c||A.target.closest("[data-cg-close]")){f();return}let R=A.target.closest("[data-cg-go-story]");if(R){t.guideTo(Number(R.dataset.cgGoStory),!0),f();return}if(A.target.closest("[data-cg-reset-story]")){t.reset(),u();return}if(A.target.closest("[data-cg-delivery]")){i.startDelivery(),f();return}if(A.target.closest("[data-cg-early]")){i.startEarlyClass(),f();return}let b=A.target.closest("[data-cg-buy]");b&&(i.buyShop(b.dataset.cgBuy),u())});let d=o.querySelector('[data-cg="mode"]'),g=o.querySelector("[data-cg-mode]"),y=o.querySelector("[data-cg-speed]"),h=o.querySelector('[data-cg="helmet"]'),m=o.querySelector("[data-cg-helmet]"),S=o.querySelector("[data-cg-story]"),w=o.querySelector("[data-cg-life]"),x=o.querySelector("[data-cg-wanted]"),M=o.querySelector("[data-cg-signal]");function v(){o.classList.toggle("is-hidden",!n.visible||!!n.panel);let A=n.gtaMode==="gta";d.classList.toggle("is-gta",A),g.textContent=A?"GTA 45":"校园 25",y.textContent=`${Math.round(n.kmh||0)} km/h`,h.classList.toggle("is-helmet-on",!!n.helmet),h.classList.toggle("is-warn",!!(n.street&&n.ride&&!n.helmet)),m.textContent=n.helmet?"头盔:开":"头盔:关";let R=t.getStep();S.textContent=R>=12?"剧情通关":`剧情 ${R+1}/12`,w.textContent=`¥${n.coins||0} 日常`,n.wanted>0?(x.hidden=!1,x.textContent="★".repeat(n.wanted)):x.hidden=!0,n.signalState?(M.hidden=!1,M.innerHTML=`<i class="cg-dot ${n.signalState.color}"></i><span>${Pa(n.signalState.street)} ${n.signalState.left}s</span>`):M.hidden=!0,n.lawAlert&&n.visible&&!n.panel?(a.hidden=!1,a.textContent=n.lawAlert):a.hidden=!0}return{openModal:p,closeModal:f,isOpen:()=>!!l,update:v}}var Dr=document.getElementById("game"),Ir=Math.sin,hr=Math.cos,vh=cn.clamp,Ji=new Ju({canvas:Dr,antialias:!0,powerPreference:"high-performance",alpha:!1});Ji.outputColorSpace=_n;Ji.toneMapping=cu;Ji.shadowMap.enabled=!0;Ji.shadowMap.type=tu;var Kn=new il,jt=new Fn(66,innerWidth/innerHeight,.035,2e3);Kn.background=new st(11388635);Kn.add(jt);var Zs=X0(Kn,Ji,jt),Da=i1(),xs=Br(0),No=Um(),dr=km(Kn);Kn.add(xs);jt.add(No);var ka=new Set,v1={晴日:15.75,晚霞:18.09,雨夜:21.2,飘雪:13.05,极光:22.25,雷暴:17.38},_1="xiangxing.save.1",V_=["流畅","均衡","精致"],I={campuses:Ii,campus:"岳麓山校区",id:"yuelu",place:"南校门",speed:0,x:0,y:0,z:0,yaw:0,pitch:0,jump:0,vy:0,turn:0,ride:!1,first:!0,vehicle:null,drive:0,velocity:0,room:"",prompt:"",panel:"",nearest:null,objective:"",challenge:"",focus:null,locked:!1,flashlight:!1,volume:.59,weather:"晴日",hour:16.47,quality:"均衡",fps:0,boost:0,ammo:0,reserve:0,drink:0,reload:0,kick:0,item:0,aim:0,coins:55,stamps:0,total:Ii.reduce((n,e)=>n+e.places.length,0),drinks:[],flags:{},best:0,quest:null,round:null,nav:null,visible:!0,cycle:!1},Ut=null,Vt=null,Ki=Ii[0],fr=!0,_h=null,b1=!1,$l=!1,Jl=!1,m1=.59,Fo=!1,Yl=0,Bo={};try{Bo=JSON.parse(localStorage.getItem(_1)||"{}");for(let n of["coins","flags","volume","best","quality","quest","drinks","hour","weather","first","cycle"])Bo[n]!=null&&(I[n]=Bo[n]);for(let n of Ii)n.places.forEach((e,t)=>{e.collected=!!Bo.stamps?.includes(n.id+t),e.collected&&I.stamps++})}catch{}function Fi(){let n={id:I.id,index:Yl,stamps:[]};for(let e of["coins","flags","volume","best","quality","quest","drinks","hour","weather","first","cycle"])n[e]=I[e];for(let e of Ii)e.places.forEach((t,i)=>{t.collected&&n.stamps.push(e.id+i)});try{localStorage.setItem(_1,JSON.stringify(n))}catch{}}var ni=Y0(Oo);document.getElementById("init").style.display="none";var Cn=n=>ni.toast(n),Pn=(...n)=>Da.play(...n),yh=49,xh=0,Td=()=>om(jt,Vt?.group||Ut.root,new X(I.x,ji+(I.seated?1.17:1.64)+I.jump,I.z)),Si=Om(I,{open:zo,toast:Cn,play:Pn,save:Fi,travel:Lr,enter:Id,leave:Vo,seat:Pd,stop:tc,ride:ec,still:w1,interact:()=>I.rush?Pr.interact():Si.action(),camera:jt,scene:Kn,hero:xs,hands:No,trace:Td,inside:()=>Vt}),bh=Vm(Kn,I,{play:Pn,toast:Cn,save:Fi,stop:tc,ride:ec,dialog:zo}),Or=Km({s:I,camera:jt,scene:Kn,canvas:Dr,keys:ka,zone:()=>Ut,command:Oo,land:()=>{I.nearest=Ki.places.reduce((n,e)=>xn(I,n)<xn(I,e)?n:e),Yl=Ki.places.indexOf(I.nearest),ji=I.y,dr.reset(I,Ut),js(),ni.visible(I.visible),Fi()}}),Pr=t1(Kn,I,{play:Pn,toast:Cn,dialog:zo,save:Fi,ride:ec,stop:tc,crowd:dr,travel:Lr,zone:()=>Ut,ground:n=>ji=n}),zr=n1(Kn,I,{play:Pn,toast:Cn,dialog:zo,save:Fi,travel:Lr,seat:Pd,zone:()=>Ut,ground:n=>ji=n}),ys=B0(Kn,I,{load:n=>Yf(n,Zs.material,()=>{}),zone:()=>Ut,toast:Cn,cross(n,[e,t,i]){Ut=n,Ki=Ii.find(r=>r.id===n.H.id),Yl=Ki.places.findIndex(r=>r.to===I.id);for(let r of[I,...dr.list,...dr.bikes])r.x+=e,r.y+=t,r.z+=i;ji+=t,I.id=Ki.id,I.campus=Ki.name,I.nearest=Ki.places[Yl],I.place=I.nearest.name,Si.clearFX(),zr.attach(Ut),Mh.reset(I.id,Ut),jl.reset(),Fi()}}),Js=s1(I,{toast:Cn,play:Pn}),jl=l1(Kn,I,Js,{toast:Cn,play:Pn,save:Fi}),Mh=a1(Kn,I,{onCollision:n=>jl.onCollision(n)}),Ed=u1(I,{campuses:Ii,travel:Lr,toast:Cn,play:Pn,save:Fi}),Ad=d1(I,{campuses:Ii,toast:Cn,play:Pn,save:Fi}),gs=p1(I,{gta:Js,story:Ed,life:Ad,release:Ql});function M1(){if(I.sky){Or.land();return}I.panel&&Ua(),Vt&&Vo(),I.ride&&tc(),I.seated&&Pd(null),Ql(),Sh(),ys.clear(),I.nav=null,ni.visible(!0),Or.start()}function G_(n){if(I.panel&&Ua(),n==="sky")return M1();if(I.sky&&Or.land(),n==="charge"||n==="traffic")return Pr.ask(n);let e=Ii.find(t=>t.id==="xiaoxiang");if(n==="music")return Lr(e,3).then(()=>{!fr&&I.id===e.id&&Id(e.places[3])});if(n==="labs"){zo("开放日","走近建筑按 E 进入，X 可随时返回校园。",[9,10,11,12,13,15].map(t=>({label:e.places[t].name+"　·　"+hs[e.places[t].type],run:()=>Lr(e,t)})));return}if(n==="route"){zo("三校骑行",`选择一段路，把方向标放到本校出口。按 G 叫车。沿指示牌通过校界，全程保留天气、车速和视角。

校外街景经过简化，仅供游戏探索。`,Ii.flatMap(t=>t.places.flatMap((i,r)=>i.to?[{label:t.name+"　→　"+i.name.slice(1),run:()=>{let s=Ii.find(c=>c.id===i.to),o=s.id==="lunan"?0:s.id==="xiaoxiang"?2:1,a=()=>{ys.navigate(s,o)};I.id===t.id?(Vt&&Vo(),a()):Lr(t,r).then(a)}}]:[])));return}zr.menu(n)}var Cd=()=>Math.max(0,V_.indexOf(I.quality)),Ks=1,Rd=!0;function Zl(){Rd=!0}function H_(){Rd=!1;let n=Cd(),e=[1180,1680,2560][n],t=Math.min(devicePixelRatio,e/innerWidth,Math.sqrt(e*e*9/(16*innerWidth*innerHeight)));Ji.setDrawingBufferSize(innerWidth,innerHeight,Math.max(.32,t*Ks)),jt.aspect=innerWidth/innerHeight,jt.updateProjectionMatrix()}addEventListener("resize",Zl);Zl();function js(){$l=Jl=!1,ka.clear()}function Ql(){js(),document.pointerLockElement===Dr&&document.exitPointerLock()}function Ua(){I.panel="",I.talk=null,I.storyDialog=null,ni.close(),js(),Dr.focus({preventScroll:!0})}function Sd(n){if(I.panel===n)return Ua();Ql(),I.storyDialog=null,I.panel=n,ni.open(n,n==="map"&&Vt?{...I,..._h}:I),Pn("click")}function zo(n,e,t){Ql(),I.panel="dialog",ni.dialog(n,e,t)}function Oo(n,e){if(!fr){if(Da.start(),n==="close"){Ua();return}if(n==="panel"){Sd(e);return}if(n==="playmenu"||n==="play"||n==="sky"){if(I.rush)return Cn("按 X 结束当前挑战后切换");n==="playmenu"?Sd("games"):n==="sky"?M1():G_(e);return}if(I.rush&&["teleport","nav","item","interact"].includes(n)){n==="interact"?Pr.interact():Cn("按 X 结束挑战后再操作");return}if(!(I.sky&&["item","interact","view"].includes(n))){if(n==="teleport"||n==="nav"){let t=Ii.find(i=>i.id===e.campus);if(!t?.places[e.index])return;if(Ua(),ys.clear(),n==="teleport"){let i=I.sky;Lr(t,e.index).then(()=>{i&&!fr&&!I.room&&I.id===t.id&&(ni.visible(!0),Or.start())})}else I.id!==e.campus?(I.sky&&Or.land(),Vt&&Vo(),ys.navigate(t,e.index)||Lr(t,0,e.index)):(I.sky&&Or.land(),Vt&&Vo(),I.nav=t.places[e.index],Cn("导航至 "+I.nav.name));return}if(n==="interact"){I.lap||(wh(),Si.action());return}if(n==="item"){Si.choose(e);return}n==="mute"&&(I.volume>.001?(m1=I.volume,I.volume=0):I.volume=m1),n==="volume"&&(I.volume=vh(e,0,1)),n==="hour"&&(I.hour=e),n==="cycle"&&(I.cycle=!!e,Pn("switch")),n==="quality"&&(I.quality=e,Ks=1,Zl()),n==="view"&&(I.first=!I.first,Pn("click")),n==="weather"&&(I.weather=e,I.hour=v1[e],Pn("switch")),n==="fullscreen"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>Cn("请使用 F11 全屏"))),Fi(),ni.update(I)}}}function Sh(){I.rush&&Pr.cancel(!0),zr.stop(),Si.clearFX(),I.scan=null,xh=0,Fo=!1,I.shutter=0,I.lap&&bh.cancel(!0),Object.assign(I,{speed:0,turn:0,jump:0,vy:0,velocity:0,ride:!1,seated:null,vehicle:null,round:null,item:0,challenge:"",kick:0,aim:0,talk:null,target:null}),js()}function S1(){Vt&&(Kn.remove(Vt.group),Vt.dispose(),Vt=null,I.room="",Ut.root.visible=!0)}var mh=()=>new Promise(n=>requestAnimationFrame(n));async function Lr(n,e,t=-1){if(!n||!n.places[e]||fr&&Ut)return;I.sky&&(Or.cancel(),ni.visible(I.visible)),ys.reset(),fr=!0,Ql();let i=n.places[e],r=n.name+"　·　"+i.name;ni.loading(r,.01),await mh();try{S1(),Sh(),(!Ut||Ut.H.id!==n.id)&&(Ut&&(Kn.remove(Ut.root),Ut.dispose(),Ut=null,Ji.renderLists.dispose()),Ut=await Yf(n.id,Zs.material,s=>ni.loading(r,s)),Kn.add(Ut.root)),Ki=n,Yl=e,ys.attach(Ut),zr.attach(Ut),Object.assign(I,{id:n.id,campus:n.name,place:i.name,x:i.x,z:i.z,y:Ut.ground(i.x,i.z),pitch:i.pitch,yaw:i.yaw,nearest:i,nav:n.places[t]||null,focus:null}),ji=I.y,dr.reset(I,Ut),Mh.reset(I.id,Ut),jl.reset(),ni.loading(r,.94),await mh(),Ld(.016,!0),await mh(),ni.loading(r,1),await mh(),fr=!1,ni.loading("",0),Pn("bell"),Fi(),Cn(t>=0?I.nav?"导航至 "+I.nav.name:"已到达 "+i.name:hs[i.type]?"按 E 进入"+hs[i.type]:"按 1 扫描地标　·　G 叫车　·　M 地图")}catch(s){console.error(s),ni.loading("读取校区失败，请检查 data 目录",0),showError(s.message)}}function ec(n=null){if(Vt||I.seated||I.jump>.15)return Cn("请先回到室外平地");if(I.ride){tc();return}let e=dr.mount(I,Ut,n);Pn("bell"),I.ride&&(I.pitch=-.065,e?(I.gtaMode==="gta"&&Js.addWanted(1,"强行征用路过电瓶车"),Cn("已抢到电瓶车　·　"+e.name+" 正朝你喊话")):Cn("W 加速　S 倒车　A/D 转向　空格刹车　Z 切换 25/45km/h　U 头盔　E 下车"))}function tc(){dr.stop(I,Ut),Pn("switch"),Cn("车辆已停放　·　靠近按 E 可继续骑行")}function Id(n){I.ride||Vt||I.lap||!hs[n.type]||(_h={x:I.x,z:I.z,y:I.y,yaw:I.yaw,pitch:I.pitch},Vt=I.id==="xiaoxiang"&&n.type==="library"?J0(Ki.name):um(n.type,Ki.name,{s:I,dialog:zo,play:Pn,save:Fi,toast:Cn}),Ut.root.visible=!1,Kn.add(Vt.group),Sh(),I.room=n.type,[I.x,I.z,I.yaw]=Vt.spawn,I.y=0,I.pitch=I.room==="range"?-.003:-.04,I.place=hs[I.room],ji=0,I.room==="range"&&Si.choose(2),Pn("switch"),Cn(I.room==="range"?"按 E 开始计分　·　2 / 3 切换器材　·　X 离开":"沿房间走动，靠近设施按 E　·　X 返回校园"))}function Vo(){Vt&&(S1(),Sh(),Object.assign(I,_h),ji=I.y,I.place=I.nearest.name,Pn("switch"))}function Pd(n){n?(I.seated={x:I.x,y:I.y,z:I.z,yaw:I.yaw,pitch:I.pitch},[I.x,I.z,I.yaw]=n,I.pitch=-.08,I.jump=I.vy=I.speed=0):I.seated&&(Object.assign(I,I.seated),I.seated=null,ji=I.y,zr.stop())}function w1(){Fo=!0}function g1(){let n=document.createElement("a");n.download="湘行_"+I.campus+"_"+I.place+"_"+Date.now()+".png",n.href=Dr.toDataURL("image/png"),document.body.appendChild(n),n.click(),n.remove(),I.shutter=1,Fo=!1}function Kl(n,e,t=.224){if(Vt){let[r,s,o,a]=Vt.bounds;if(n<r||n>s||e<o||e>a)return!1;for(let[c,l,f,u]of Vt.boxes)if(n>c-t&&n<l+t&&e>f-t&&e<u+t)return!1;return!0}let i=r=>Math.abs(r-I.y)<.455+Math.min(.29,I.jump*.53);return i(Ut.ground(n,e))&&i(Ut.ground(n+t,e))&&i(Ut.ground(n-t,e))&&i(Ut.ground(n,e+t))&&i(Ut.ground(n,e-t))}var ms=(...n)=>n.some(e=>ka.has(e)),ql=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),W_=n=>Math.atan2(Ir(n),hr(n)),ji=0,T1=0;function X_(n){if(I.seated||I.lap?.elapsed<0)return;let e=(ms("KeyW","ArrowUp")?1:0)-(ms("KeyS","ArrowDown")?1:0),t=(ms("KeyD","ArrowRight")?1:0)-(ms("KeyA","ArrowLeft")?1:0),i=0,r=0;if(I.turn=ql(I.turn,t,8,n),I.ride){let l=Js.maxBikeSpeed(ms("ShiftLeft","ShiftRight"));I.velocity=ql(I.velocity,ms("Space")?0:e*(e>0?l:4.1),ms("Space")?10:e?1.55:2.15,n);let f=I.turn*(I.velocity<-.1?1:-1)*n*(1.37+.78/(1+Math.abs(I.velocity)));I.yaw+=f,I.drive=I.yaw,i=-Ir(I.drive)*I.velocity,r=-hr(I.drive)*I.velocity}else{let l=ms("ShiftLeft","ShiftRight"),f=Js.walkRate(l,Vt),u=(Jl?.52:1)*f/Math.max(1,Math.hypot(e,t));i=(-Ir(I.yaw)*e+hr(I.yaw)*t)*u,r=(-hr(I.yaw)*e-Ir(I.yaw)*t)*u,I.vy-=16.3*n,I.jump+=I.vy*n,I.jump<0&&(I.jump=I.vy=0)}let s=Math.max(1,Math.ceil(Math.hypot(i,r)*n/.165)),o=I.x,a=I.z;for(let l=0;l<s;l++){let f=I.x+i*n/s,u=I.z+r*n/s;(!I.rush||Pr.pass(f,I.z))&&Kl(f,I.z,I.ride?.31:.209)&&(I.x=f),(!I.rush||Pr.pass(I.x,u))&&Kl(I.x,u,I.ride?.31:.209)&&(I.z=u),I.y=Vt?0:Ut.ground(I.x,I.z)}let c=Math.hypot(I.x-o,I.z-a);I.ride&&c<Math.abs(I.velocity)*n*.38&&(I.velocity*=.62),I.speed=ql(I.speed,c/Math.max(.001,n),17,n),I.kmh=(I.ride?Math.abs(I.velocity):I.speed)*3.6,T1+=n*I.speed*2.85,ji=ql(ji,I.y,18,n)}function q_(n){I.aim=ql(I.aim,Jl&&!I.ride&&I.item>0?1:0,16,n);let e=I.seated?1.17:I.ride?1.51:1.64,t=ji+e+I.jump,i=vh(I.pitch+I.kick*.018,-1.33,1.33),r=I.first&&!I.ride&&I.jump===0?.023*Ir(T1)*Math.min(1,I.speed*.3):0;if(jt.position.set(I.x,t+r,I.z),jt.rotation.set(i,I.yaw,I.ride?-I.turn*I.speed*.003:0,"YXZ"),!I.first&&I.item!==4){let o=(Vt?2.22:I.ride?4.76:I.seated?.outdoor?3.15:3.63)-I.aim*.98,a=I.yaw,c=.16;for(;c<o;c+=.115){let l=I.x+Ir(a)*c*hr(i),f=I.z+hr(a)*c*hr(i);if(!I.seated?.outdoor&&!Kl(l,f,.126))break}if(c=Math.max(.14,c-.14),Vt&&(c=Math.min(c,Math.max(.18,(({class:3.88,cafe:3.98,library:Vt.cameraCeiling?.(I.x,I.z)??6.7,range:5.01}[I.room]??4)-t)/Math.max(.01,.27-Ir(i))))),jt.position.x+=Ir(a)*c*hr(i),jt.position.y+=c*(.27-Ir(i)),jt.position.z+=hr(a)*c*hr(i),jt.position.y=Math.max(jt.position.y,I.y+.37),I.seated?.outdoor&&(jt.position.y+=.34),jt.rotation.x=i-(I.room==="range"&&(I.item===2||I.item===3)?Math.atan2(.27*c,19+c):.169),(I.item===2||I.item===3)&&I.room!=="range"&&c>.65){let l=.455*Math.min(1,c/1.65),f=jt.position.x+hr(a)*l,u=jt.position.z-Ir(a)*l;Kl(f,u,.177)&&(jt.position.x=f,jt.position.z=u)}xs.visible=c>.53}else xs.visible=!1;if(jt.fov=I.item===4?I.photoFov=yh*(1-.46*I.aim):66+I.speed*(I.ride?.68:.29)-I.aim*22,I.seated?.outdoor&&!I.first&&I.item!==4&&(jt.fov=58),I.storyDialog&&I.panel==="dialog"){let s=I.storyDialog.x-I.x,o=I.storyDialog.z-I.z;jt.rotation.set(-.33,Math.atan2(-s,-o)-.3,0,"YXZ"),jt.fov=53}jt.updateProjectionMatrix(),jt.updateMatrixWorld()}function wh(){I.nav&&xn(I,I.nav)<(I.nav.to?2:4.3)&&!Vt&&(Cn("到达 "+I.nav.name),I.nav=null,Pn("bell"));let n=1/0,e=null,t=(i,r,s,o)=>{o<n&&(n=o,e={kind:i,p:r,label:s})};if(I.seated)t("up",null,I.seated.outdoor?"起身　·　K 留影":"起身",0);else if(I.ride)t("down",null,"停车下车",0);else if(Vt)for(let i of Vt.spots){let r=xn(I,i);r>i.r||i.kind==="shoot"&&I.round||t("indoor",i,i.label,r+(i.kind==="exit"?.48:0))}else{let i=Ki.places[0],r=1/0;for(let u of Ki.places){let p=xn(I,u);p<r&&(i=u,r=p)}I.nearest=i,I.place=i.name;let[s,o]=i.door,a=Math.hypot(I.x-s,I.z-o),c=I.id==="xiaoxiang"&&i.type==="library",l=c?"图书馆西门":hs[i.type];l&&(a<(c?7.2:5.7)||r<5.5)?t("building",i,"进入"+l,r<1.49?-.1:2.66):r<18&&!i.collected&&t("walk",i,"收集地标印章",3.1),zr.target(t);let f=u=>((I.x-u.x)*Ir(I.yaw)+(I.z-u.z)*hr(I.yaw))/Math.max(.001,xn(I,u));for(let u of dr.bikes)u.active&&xn(I,u)<(u.owner?3.9:3.15)&&f(u)>-.62&&t("bike",u,u.owner?"抢下电瓶车":"骑电瓶车",xn(I,u)*.51+.52*(1-f(u)));for(let u of dr.list)u.active&&!u.bike&&xn(I,u)<3.1&&f(u)>.35&&t("person",u,"和"+u.name+"交谈",xn(I,u)*.75+.41*(1-f(u)))}if(I.ride){let i=Ki.places.reduce((r,s)=>xn(I,r)<xn(I,s)?r:s);I.nearest=i,I.place=i.name}if(I.target=e,I.prompt=e?.label||"",I.lap&&(I.prompt="",I.target=null),I.objective=bh.valid()?I.lap?"按 J 结束计时赛":"按 J 参加环场计时赛":I.quest?I.quest.text:I.boost>0?"活力加速　"+Math.ceil(I.boost)+" s":"",I.street&&(I.place=I.street,I.objective=I.roadText),I.storyText&&!I.lap&&!I.street&&(I.objective=I.storyText),I.focus=null,I.nav&&!I.street&&!Vt){let i=I.nav,r=xn(I,i),s=new X(i.x,Ut.ground(i.x,i.z)+2.8,i.z).project(jt);(s.z>1||s.z<0)&&(s.x=W_(Math.atan2(I.x-i.x,I.z-i.z)-I.yaw)>0?-1:1,s.y=0),I.focus={x:innerWidth*(1+s.x)/2,y:innerHeight*(1-s.y)/2,label:i.name,distance:r}}}function $_(n){if(fr||n.ctrlKey||n.metaKey||n.altKey)return;let e=n.code;if((e==="Tab"||e==="Space"||e.startsWith("Arrow"))&&n.preventDefault(),!n.repeat){if(Da.start(),e==="Escape"){if(js(),gs.isOpen()){gs.closeModal();return}I.panel&&Ua();return}if(e==="KeyZ"&&!I.panel&&!gs.isOpen()){Js.toggleMode();return}if(e==="KeyU"&&!I.panel&&!gs.isOpen()){Js.toggleHelmet();return}if(e==="KeyO"&&!I.panel){gs.openModal("story");return}if(e==="KeyI"&&!I.panel){gs.openModal("life");return}if(!gs.isOpen()){if(e==="KeyH"||e==="Tab"||e==="KeyM"){Sd(e==="KeyH"?"help":e==="Tab"?"settings":"map");return}if(!I.panel){if(e==="KeyP"){Oo("playmenu");return}if(e==="KeyL"){Oo("sky");return}if(ka.add(e),e==="KeyK"){w1(),Pn("snap");return}if(!(I.sky&&!["KeyN","KeyT"].includes(e))&&!(I.rush&&(e==="KeyE"&&Pr.interact(),e==="KeyX"&&Pr.cancel(),e==="KeyB"&&(Pr.bell(),Pn("bell")),!["KeyF","KeyN","KeyV","KeyT","KeyC"].includes(e)))&&(e==="Space"&&!I.ride&&!I.jump&&!I.seated&&(I.vy=5.65,I.jump=.01),e==="KeyJ"&&bh.ask(),e==="KeyE"&&!I.lap&&(wh(),Si.action()),e==="KeyG"&&!I.lap&&ec(),e==="KeyF"&&(I.flashlight=!I.flashlight,Pn("click")),e==="KeyV"&&Oo("view"),e==="KeyC"&&(I.visible=!I.visible,ni.visible(I.visible)),e==="KeyX"&&Vt&&Vo(),(e==="KeyQ"||e==="Digit0")&&Si.choose(0),/^Digit[1-5]$/.test(e)&&Si.choose(+e.slice(-1)),e==="KeyR"&&Si.reload(),e==="KeyB"&&I.ride&&Pn("bell"),e==="KeyT"&&(I.cycle=!I.cycle,Cn(I.cycle?"时间流动　·　10 分钟一昼夜":"已定格时刻"),Fi()),e==="KeyN")){let t=Object.keys(v1);Oo("weather",t[(t.indexOf(I.weather)+1)%t.length]),Cn(I.weather)}}}}}addEventListener("keydown",$_);addEventListener("keyup",n=>ka.delete(n.code));addEventListener("blur",js);document.addEventListener("visibilitychange",()=>{b1=document.hidden,js()});document.addEventListener("pointerlockchange",()=>{I.locked=document.pointerLockElement===Dr,I.locked||js()});Dr.addEventListener("contextmenu",n=>n.preventDefault());Dr.addEventListener("wheel",n=>{fr||I.item!==4||I.panel||(n.preventDefault(),yh=vh(yh*Math.exp(n.deltaY*(n.deltaMode===1?.027:.0014)),13,79))},{passive:!1});Dr.addEventListener("mousedown",n=>{if(!(I.sky||I.panel||fr)){if(Da.start(),!I.locked){Dr.requestPointerLock?.()?.catch(()=>{}),n.button===0&&[1,2,3,4].includes(I.item)&&($l=!0,Si.use());return}n.button===2&&(Jl=!0),n.button===0&&!I.ride&&($l=!0,Si.use())}});addEventListener("mouseup",n=>{n.button===0&&($l=!1),n.button===2&&(Jl=!1)});document.addEventListener("mousemove",n=>{if(I.sky||I.panel||fr||!I.locked&&!(I.ride&&n.buttons&1))return;let e=.00214*(1-.49*I.aim)*(I.item===4?yh/66:1);I.yaw-=n.movementX*e,I.ride&&(I.drive=I.yaw,ms("KeyA","KeyD","ArrowLeft","ArrowRight")||(I.turn=0)),I.pitch=vh(I.pitch-n.movementY*e,-1.39,1.39)});var x1=[0,0,0],_d=0,bd=0,Md=0,ui=0,La=0,gh=0;function Ld(n,e=!1){if(!Ut)return;Rd&&H_();let t=Cd(),i=I.panel?0:n;if(I.cycle&&i&&(I.hour=(I.hour+i*.04)%24),I.sky){ui+=i,Or.update(i);let{night:l,wind:f,snow:u}=Zs.update({...I,quality:t},ui,n);Ut.update(I.x,I.z,t,ui,l,u,f),ys.update(t,ui,l,u,f),zr.update(0,ui),Or.prepare(t),Zs.U.reflecting.value=0,xs.visible=No.visible=!1,Ji.shadowMap.needsUpdate=La%4===0,Ji.render(Kn,jt),Fo&&(g1(),I.shutter=0,Cn("已保存航拍画面")),ni.update(I),Da.update(I,n,ui),La++;return}e||(ui+=i,Si.update(i),i&&(X_(i),Mh.update(i,Ut,Vt,dr),jl.update(i,Ut,Vt),Ed.update(),Ad.update())),ys.update(t,ui,...x1),zr.update(i,ui),q_(n),$l&&i&&Si.use(!0);let{night:r,wind:s,snow:o,rain:a}=Zs.update({...I,quality:t},ui,n);x1=[r,o,s],Vt?Vt.update(ui,i,I.hour):Ut.update(I.x,I.z,t,ui,r,o,s),dr.update(I,i,ui,Ut,Vt),bh.update(i,ui),wh(),I.rush&&Pr.update(i,ui);let c={time:ui,dt:i,speed:I.speed,ride:I.ride,run:I.speed>4,turn:I.turn,item:I.item,kick:I.kick,aim:Math.max(I.aim,I.drinking||0),reload:I.reload,sit:!!I.seated,jump:I.jump>.04,fov:jt.fov};if(xs.position.set(I.x,ji+I.jump,I.z),xs.rotation.y=I.ride?I.drive:I.seated?.outdoor?zr.hill.yaw:I.yaw,xs.userData.animate(c),No.userData.animate(c),No.visible=!1,!Vt&&t){let l={yuelu:I.z<0?11.6:1.87,lunan:-.51,tianxin:-.3,xinglin:-.2,xiaoxiang:-1.2}[I.id],f=l!=null&&Math.abs(I.y-l)<2.45;a||f?Zs.reflect(a?I.y:l,t,Ut):Zs.U.reflecting.value=0}else Zs.U.reflecting.value=0;No.visible=I.first&&!Fo&&I.item!==4,Si.frameFX(i,Fo),I.shutter=Math.max(0,(I.shutter||0)-n*3.6),I.item!==1?(I.scan=null,xh=0):(xh-=n)<=0&&(I.scan=Td(),xh=.065),Ji.shadowMap.needsUpdate=e||!!Vt||La%(t===2?2:4)===0,Ji.render(Kn,jt),Fo&&g1(),ni.update(I.panel==="map"&&Vt?{...I,..._h}:I),gs.update(),Da.update(I,n,ui),La++}function wd(n){if(window.verify?.manual){Md=n,requestAnimationFrame(wd);return}let e=Math.min(.064,(n-Md)*.001||.016);Md=n,!fr&&!b1&&(!I.panel||La%3===0||I.panel==="settings"?(Ld(e),_d++):La++,n-bd>1400&&(I.fps=Math.round(_d*1e3/(n-bd)),bd=n,_d=0,!I.panel&&Cd()===1&&(I.fps<37?gh++:gh=0,gh>=2&&Ks>.7&&(Ks=Math.max(.69,Ks-.105),gh=0,Zl()),I.fps>58&&Ks<1&&(Ks=Math.min(1,Ks+.043),Zl())))),requestAnimationFrame(wd)}Ji.shadowMap.autoUpdate=!1;addEventListener("pagehide",Fi);Dr.addEventListener("webglcontextlost",n=>{n.preventDefault(),Fi(),showError("显卡上下文丢失，请按 Ctrl+R 重载后切换至流畅画质。")});Y_()&&(window.verify={s:I,sky:Or,links:ys,rush:Pr,stroll:zr,trace:Td,keys:ka,command:Oo,act:Si,crowd:dr,camera:jt,hero:xs,hands:No,renderer:Ji,controls:wh,pass:Kl,draw:Ld,travel:Lr,leave:Vo,ride:ec,enter:Id,inside:()=>Vt,zone:()=>Ut,ready:()=>!fr,gta:Js,gtaTraffic:Mh,gtaLaw:jl,gtaStory:Ed,gtaLife:Ad,gtaHud:gs});function Y_(){return new URLSearchParams(window.location.search).has("verify")}var y1=Ii.find(n=>n.id===Bo.id)||Ii[0];Lr(y1,y1.places[Bo.index]?Bo.index:0).then(()=>requestAnimationFrame(wd));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
